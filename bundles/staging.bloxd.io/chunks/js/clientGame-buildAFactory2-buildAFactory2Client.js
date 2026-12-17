export const id = 13;
export const ids = [13];
export const modules = {
  38963: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO,
      g: () => HO
    });
    const TO = new Map;

    function SO(OO) {
      var DO;
      return null === OO ? null : null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : null
    }

    function HO(OO, DO) {
      return TO.set(OO, DO), () => {
        TO.get(OO) === DO && TO.delete(OO)
      }
    }
  },
  66618: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(46434);
    const SO = [0, 0, 0];
    class HO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO;
        this.pool = OO, this.origin = DO, this.count = 0, this.free = []
      }
      take() {
        var OO;
        const DO = null !== (OO = this.free.pop()) && void 0 !== OO ? OO : this.count++;
        return DO >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, DO + 1)), this.hide(DO), DO
      }
      release(OO) {
        this.hide(OO), this.free.push(OO)
      }
      write(OO, DO, MO, SO) {
        const {
          records: HO
        } = this.pool, {
          origin: IO
        } = this, uO = OO * TO.e;
        HO[uO] = DO - IO[0], HO[uO + 1] = MO - IO[1], HO[uO + 2] = SO - IO[2], HO[uO + TO.f] = 0, this.pool.markDirty(OO)
      }
      hide(OO) {
        this.pool.records[OO * TO.e + TO.f] = 1, this.pool.markDirty(OO)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class IO {
      constructor(OO, DO, MO) {
        this.api = OO, this.model = DO, this.initialCapacity = MO, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(OO) {
        let DO = this.kinds.get(OO);
        if (void 0 === DO) {
          const MO = this.api.createInstancePool({
            ...this.model,
            item: OO
          }, this.initialCapacity);
          null === MO || void 0 === MO || MO.setOrigin(this.origin[0], this.origin[1], this.origin[2]), DO = MO && new HO(MO, this.origin), this.kinds.set(OO, DO)
        }
        return DO
      }
      follow(OO) {
        const {
          origin: DO
        } = this;
        if (Math.abs(OO[0] - DO[0]) <= 512 && Math.abs(OO[1] - DO[1]) <= 512 && Math.abs(OO[2] - DO[2]) <= 512) return !1;
        DO[0] = Math.floor(OO[0]), DO[1] = Math.floor(OO[1]), DO[2] = Math.floor(OO[2]);
        for (const MO of this.kinds.values()) null === MO || void 0 === MO || MO.pool.setOrigin(DO[0], DO[1], DO[2]);
        return !0
      }
      commit() {
        for (const OO of this.kinds.values()) null === OO || void 0 === OO || OO.commit()
      }
      dispose() {
        for (const OO of this.kinds.values()) null === OO || void 0 === OO || OO.dispose();
        this.kinds.clear()
      }
    }
  },
  66596: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => JX
    });
    var TO = MO(63);
    const SO = [{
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
      HO = 10;
    let IO = !0;

    function uO() {
      return IO
    }

    function kO(OO) {
      IO = OO
    }
    const aO = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function QO() {
      return IO ? SO.length : HO
    }

    function LO(OO) {
      var DO, MO;
      return null !== (DO = null === (MO = SO[OO - 1]) || void 0 === MO ? void 0 : MO.reactorTier) && void 0 !== DO ? DO : 0
    }

    function gO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LO(OO) > 0;
      return MO && !IO ? "hidden" : OO <= DO ? "open" : MO ? DO < 5 ? "hidden" : DO < HO ? "teaser" : "locked" : "locked"
    }

    function zO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: TO,
        n: SO
      } = xO(OO);
      return {
        key: DO[TO],
        params: {
          [TO]: MO ? String(SO) : SO
        }
      }
    }
    const EO = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function PO(OO, DO) {
      return LO(OO) > 0 && DO < HO
    }

    function xO(OO) {
      const DO = LO(OO);
      if (DO > 0) return {
        kind: "atomic",
        n: DO,
        short: `A${DO}`
      };
      const MO = function(OO) {
        return OO >= 6 && OO <= 10 ? OO - 6 + 1 : 0
      }(OO);
      return MO > 0 ? {
        kind: "stage",
        n: MO,
        short: `S${MO}`
      } : {
        kind: "tier",
        n: OO,
        short: String(OO)
      }
    }

    function XO(OO) {
      return SO[Math.max(1, Math.min(OO, SO.length)) - 1]
    }

    function pO(OO, DO) {
      return OO < DO ? function(OO) {
        var DO;
        return null !== (DO = SO[OO]) && void 0 !== DO ? DO : null
      }(OO) : null
    }
    const wO = "baf2CoreRequest";

    function CO(OO) {
      var DO;
      return null !== (DO = OO.baf2CoreOpen) && void 0 !== DO ? DO : HO
    }
    const ZO = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function KO(OO) {
      return ZO.includes(OO)
    }
    const UO = (OO, DO) => DO.map((DO => [DO, [OO]])),
      sO = Object.fromEntries([...UO("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...UO("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...UO("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...UO("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...UO("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...UO("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...UO("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...UO("Parts Bench", ["Focus Lens"]), ...UO("Machine Bench", ["Laser", "Collider"]), ...UO("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...UO("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...UO("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...UO("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...UO("Tool Bench", ["Mob Cage"]), ...UO("Tool Bench", ["Pocket Terminal"]), ...UO("Tool Bench", ["Comet Beacon"]), ...UO("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function AO(OO) {
      var DO;
      return null !== (DO = sO[OO]) && void 0 !== DO ? DO : ["Workbench"]
    }

    function RO(OO) {
      return AO(OO)[0]
    }
    SO.slice(1).map(((OO, DO) => `Core Tier ${DO+2}`));
    var jO = MO(9579);
    const eO = ["on", "hud", "off"];

    function yO(OO) {
      return "on" === OO
    }
    const iO = "baf2RxRequest";

    function YO(OO, DO) {
      for (var MO = arguments.length, TO = new Array(MO > 2 ? MO - 2 : 0), SO = 2; SO < MO; SO++) TO[SO - 2] = arguments[SO];
      return {
        baf2RxAt: [OO[0], OO[1], OO[2]],
        baf2RxVerb: DO,
        baf2RxArgs: TO
      }
    }
    const WO = 2,
      fO = 4,
      NO = 8,
      lO = 16,
      dO = 32,
      qO = 64,
      hO = 128,
      rO = 256,
      cO = 512;
    var JO = MO(390);
    const BO = "Mob Farm",
      mO = {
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
      FO = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      tO = {
        1: 20,
        2: 60,
        3: 120
      },
      oO = "Caged ",
      vO = " Spawner Block";

    function VO(OO) {
      return `lifeform:${(0,JO.Qd)(OO)}`
    }

    function bO(OO) {
      if (!OO) return null;
      if (OO.startsWith(oO)) {
        const DO = OO.slice(6);
        return FO.includes(DO) ? DO : null
      }
      if (OO.endsWith(vO)) {
        const DO = OO.slice(0, -14);
        return void 0 !== mO[DO] ? DO : null
      }
      return null
    }

    function GO(OO) {
      return !0 === OO.mobFarm
    }

    function nO(OO, DO) {
      return tO[mO[DO]] * OO.opMs / 1e3
    }
    const OD = new Map;
    const DD = "baf2IslandsRequest",
      MD = "baf2CoopRequest";

    function TD(OO) {
      const DO = SO.findIndex((DO => DO.unlocks.includes(OO)));
      return DO < 0 ? 1 : DO + 1
    }

    function SD(OO) {
      return Math.floor(OO).toLocaleString("en-US")
    }
    var HD = MO(45603);
    const ID = "baf2TerminalRequest";

    function uD(OO, DO) {
      const MO = "number" === typeof OO ? OO : "one" === OO ? 1 : "stack" === OO ? 99 : DO;
      return Math.min(DO, MO)
    }
    const kD = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function aD(OO) {
      return [0, 1, 2, 3].map((DO => 0 !== (OO & 1 << DO)))
    }

    function QD(OO) {
      const DO = [];
      for (let MO = 8; MO + 2 < OO.length; MO += 3) DO.push([OO[MO], OO[MO + 1], OO[MO + 2]]);
      return {
        focus: [OO[0], OO[1], OO[2]],
        lasers: aD(OO[3]),
        open: aD(OO[4]),
        live: aD(OO[5]),
        on: 1 === OO[6],
        state: kD[OO[7]],
        blockers: DO
      }
    }
    const LD = "baf2ColRequest",
      gD = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      zD = [{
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
    const ED = "Biomass",
      PD = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function xD(OO) {
      return {
        input: ED,
        inputAmount: 1,
        output: OO,
        outputAmount: 1
      }
    }
    const XD = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      pD = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      wD = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      CD = function(OO, DO) {
        return {
          input: OO,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: DO,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      ZD = function(OO, DO) {
        return {
          ...CD(OO, DO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      KD = pD.map((OO => ZD(OO, "Biomass", 2))),
      UD = {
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
          recipes: [CD("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), CD("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), CD("Raw Gold", "Gold Grit", 2), CD("Messy Stone", "Sand"), CD("Gravel", "Sand"), CD("Raw Voltite", "Voltite Dust", 2), CD("Moonstone", "Moonstone Dust", 4), CD("Wheat Seeds", "Fertiliser"), CD("Raw Uranium", "Uranium Grit", 2), ZD("Mossy Messy Stone", "Sand"), ...KD],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [CD("Iron Grit", "Iron Bar"), CD("Copper Grit", "Copper Bar"), CD("Gold Grit", "Gold Bar"), CD("Raw Iron", "Iron Bar"), CD("Raw Copper", "Copper Bar"), CD("Raw Gold", "Gold Bar"), CD("Sand", "Glass"), CD("Messy Stone", "Stone"), ...JO._c.map((OO => CD(OO, "Charcoal", 1, 4))), CD("Wheat", "Bread", 1, 2), ...pD.map(((OO, DO) => ZD(OO, wD[DO])))],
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
          recipes: [CD("Iron Bar", "Iron Plate"), CD("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [CD("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [CD("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [CD("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), CD("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), CD("Raw Gold", "Gold Grit", 3), CD("Raw Voltite", "Voltite Dust", 3), CD("Messy Stone", "Sand", 2), CD("Gravel", "Sand", 2), CD("Moonstone", "Moonstone Dust", 6), CD("Raw Uranium", "Uranium Grit", 3), ZD("Mossy Messy Stone", "Sand", 2), ...KD],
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
          table: gD
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [CD("Coal", "Diamond", 1, 24), CD("Voltite Dust", "Moonstone", 1, 12)],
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
        ...HD.h
      },
      sD = {
        Crusher: [CD("Spent Pellet", "Glow Dust"), CD("Wheat Seeds", "Biomass"), CD("Wheat", "Biomass"), CD("Dead Bush", "Biomass"), CD("Dusk Moss", "Biomass"), CD("Rotten Flesh", "Biomass"), CD("Bone", "Biomass", 2)],
        "Shatter Mill": [CD("Spent Pellet", "Glow Dust"), CD("Wheat Seeds", "Biomass"), CD("Wheat", "Biomass"), CD("Dead Bush", "Biomass"), CD("Dusk Moss", "Biomass"), CD("Rotten Flesh", "Biomass"), CD("Bone", "Biomass", 2), ...JO._c.map((OO => CD(OO, "Biomass")))],
        Smelter: [CD("Biomass", "Fertiliser", 2)],
        Press: [CD("Coal", "Graphite", 1, 4)]
      },
      AD = "Power Coupler",
      RD = "Advanced Coupler",
      jD = "Nova Coupler",
      eD = [{
        item: AD,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: RD,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: jD,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const yD = new Map;

    function iD(OO) {
      var DO, MO;
      return null !== (DO = null !== (MO = OO.fuelSlot) && void 0 !== MO ? MO : OO.couplerSlot) && void 0 !== DO ? DO : null
    }

    function YD(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!OO.couplable) throw new Error(`${OO.kind} takes no Power Coupler`);
      let MO = yD.get(OO);
      MO || (MO = [], yD.set(OO, MO));
      let TO = MO[DO];
      if (!TO) {
        var SO;
        const {
          divisor: HO,
          powerPerS: IO
        } = eD[DO - 1], uO = OO.opMs / HO, kO = void 0 !== OO.fluidMade || void 0 !== OO.cryoMade ? OO.powerPerOp : IO * uO / 1e3;
        TO = {
          ...OO,
          fuelSlot: null,
          couplerSlot: null !== (SO = iD(OO)) && void 0 !== SO ? SO : void 0,
          opMs: uO,
          powerPerOp: kO,
          coupled: !0
        }, DO > 1 && (TO = {
          ...TO,
          couplerLevel: DO
        }), MO[DO] = TO
      }
      return TO
    }
    const WD = new Map;
    const fD = new Map;

    function ND(OO, DO) {
      if (null === DO || (MO = DO, !PD.includes(MO))) return OO;
      var MO;
      let TO = fD.get(DO);
      return TO || (TO = {
        ...OO,
        recipes: [xD(DO)]
      }, fD.set(DO, TO)), TO
    }

    function lD(OO) {
      return !0 === OO.synth
    }
    const dD = (OO, DO, MO, TO) => ({
        output: OO,
        outputAmount: DO,
        tier: MO,
        inputs: TO.map((OO => {
          let [DO, MO] = OO;
          return {
            item: DO,
            amount: MO
          }
        }))
      }),
      qD = Object.fromEntries([dD("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), dD("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), dD("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), dD("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), dD("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), dD("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), dD("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), dD("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), dD("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), dD("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), dD("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), dD("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), dD("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), dD("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), dD("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), dD("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), dD("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), dD("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), dD("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), dD("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), dD("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), dD("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), dD("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), dD("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), dD("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), dD("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), dD("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), dD("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), dD("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), dD("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((OO => [OO.output, OO]))),
      hD = new Map;

    function rD(OO, DO) {
      let MO = UD[OO];
      if (DO.atomic && (MO = function(OO) {
          const DO = sD[OO.kind];
          if (!DO) return OO;
          let MO = WD.get(OO.kind);
          if (!MO) {
            const TO = new Set(DO.map((OO => OO.input))),
              SO = OO.recipes.filter((OO => !TO.has(OO.input)));
            MO = {
              ...OO,
              recipes: [...SO, ...DO]
            }, WD.set(OO.kind, MO)
          }
          return MO
        }(MO)), MO.synth) return ND(MO, DO.taught);
      if (DO.coupled && MO.couplable) return YD(MO, DO.level);
      const TO = MO.inputSlots && null !== DO.taught ? qD[DO.taught] : void 0;
      if (!TO) return MO;
      const SO = `${OO}|${TO.output}`;
      let HO = hD.get(SO);
      return HO || (HO = {
        ...MO,
        bench: TO
      }, hD.set(SO, HO)), HO
    }
    const cD = ["Diamond", "Moonstone"];

    function JD(OO) {
      return new Set(OO.flatMap((OO => OO.bonus ? [OO.output, OO.bonus.item] : [OO.output])).filter((OO => !cD.includes(OO))))
    }
    const BD = Object.values(UD).flatMap((OO => OO.recipes));
    JD(BD.filter((OO => !0 !== OO.nuclear))), JD([...BD.filter((OO => !0 === OO.nuclear)), ...Object.values(sD).flat()]);

    function mD(OO) {
      return null === OO.inputSlot && void 0 === OO.inputSlots && void 0 === OO.powerMade && void 0 === OO.fluidMade && !OO.treeCutter && void 0 === OO.table
    }

    function FD(OO) {
      return !0 === OO.treeCutter
    }
    const tD = ["Voltite Cell"];

    function oD(OO) {
      var DO, MO;
      return null !== (DO = null === (MO = OO.fuels) || void 0 === MO ? void 0 : MO.some((OO => tD.includes(OO)))) && void 0 !== DO && DO
    }
    const vD = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(JO._c.map((OO => [OO, 8e3]))),
        ...Object.fromEntries(JO.kd.map((OO => [OO, 2e3]))),
        "Voltite Cell": 12e4
      },
      VD = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      bD = {
        "Uranium Deposit": 4e3
      };

    function GD(OO) {
      var DO;
      return null !== (DO = Object.keys(VD).find((DO => VD[DO] === OO))) && void 0 !== DO ? DO : null
    }

    function nD(OO) {
      return XD.includes(OO)
    }

    function OM(OO) {
      return !0 !== OO.nuclear || uO()
    }
    var DM = MO(383);
    var MM = MO(9661),
      TM = MO(9595),
      SM = MO(9671),
      HM = MO(9656);
    const IM = "Reactor Controller",
      uM = "Reactor Port",
      kM = "Battery Cell",
      aM = ["fuel", "water", "waste"],
      QM = {
        fuel: uM,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      LM = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      gM = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      zM = "Reactor Frame",
      EM = "Reactor Glass",
      PM = {
        edge: [zM],
        cap: [EM, uM],
        wall: [EM, uM],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [IM]
      },
      xM = {
        edge: [kM],
        cap: [kM],
        wall: [kM],
        inside: [kM],
        ctrl: [kM]
      },
      XM = ["edge", "cap", "wall", "inside"],
      pM = ["Reactor Slag"];

    function wM(OO) {
      return pM.includes(CM(OO))
    }

    function CM(OO) {
      const DO = OO.indexOf("|");
      return DO < 0 ? OO : OO.slice(0, DO)
    }

    function ZM(OO) {
      return CM(OO) === IM ? "reactor" : null
    }

    function KM(OO) {
      return CM(OO) !== uM ? null : OO.endsWith("|Water") ? "water" : OO.endsWith("|Waste") ? "waste" : "fuel"
    }

    function UM(OO) {
      const DO = KM(OO);
      return null === DO ? null : RM(QM[aM[(aM.indexOf(DO) + 1) % aM.length]], function(OO) {
        return OO.includes(sM)
      }(OO))
    }
    const sM = "|meta|rot1|Formed",
      AM = new Set([zM, EM, uM]);

    function RM(OO, DO) {
      var MO;
      const TO = CM(OO);
      if (!AM.has(TO)) return OO;
      if (TO !== uM) return DO ? TO + sM : TO;
      const SO = null !== (MO = KM(OO)) && void 0 !== MO ? MO : "fuel";
      return DO ? "fuel" === SO ? TO + sM : `${TO}${sM}|${"water"===SO?"Water":"Waste"}` : QM[SO]
    }

    function jM(OO, DO) {
      const MO = tM(OO, DO);
      if ("Air" === MO) return !1;
      const TO = "reactor" === OO ? PM : xM;
      return XM.some((OO => TO[OO].includes(MO))) || "reactor" === OO && pM.includes(MO)
    }

    function eM(OO) {
      return gM[OO]
    }

    function yM(OO) {
      var DO;
      return null !== (DO = LM[OO]) && void 0 !== DO ? DO : LM[1]
    }

    function iM(OO) {
      const [DO, , MO] = yM(OO);
      return [MO, 0, -DO]
    }

    function YM(OO, DO, MO, TO, SO, HO) {
      return {
        ctrl: [OO[0], OO[1], OO[2]],
        rot: LM[DO] ? DO : 1,
        w: MO,
        h: TO,
        d: SO,
        cu: HO[0],
        cv: HO[1]
      }
    }

    function WM(OO, DO) {
      return "reactor" === OO ? [Math.floor((DO - 1) / 2), 0] : [0, 0]
    }

    function fM(OO, DO, MO, TO, SO) {
      let HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : OO.rot;
      if (MO === OO.w && TO === OO.h && SO === OO.d && HO === OO.rot) return OO;
      const [IO] = WM(DO, OO.w);
      if (OO.cu === IO && OO.cv <= 1) return YM(OO.ctrl, HO, MO, TO, SO, WM(DO, MO));
      const uO = (OO, DO) => Math.max(1, Math.min(DO, OO));
      return YM(OO.ctrl, HO, MO, TO, SO, [uO(OO.cu, MO - 2), 0 === OO.cv ? 0 : uO(OO.cv, TO - 2)])
    }
    const NM = 11,
      lM = 2 * NM + 1;
    new Uint8Array(lM * lM * lM);

    function dM(OO) {
      return OO.w * OO.h * OO.d
    }

    function qM(OO) {
      const DO = iM(OO.rot);
      return [OO.ctrl[0] - DO[0] * OO.cu, OO.ctrl[1] - OO.cv, OO.ctrl[2] - DO[2] * OO.cu]
    }

    function hM(OO) {
      return OO.cv * OO.d * OO.w + OO.cu
    }

    function rM(OO, DO) {
      const MO = DO % OO.w,
        TO = Math.floor(DO / OO.w) % OO.d;
      return [MO, Math.floor(DO / (OO.w * OO.d)), TO]
    }

    function cM(OO, DO) {
      const [MO, TO, SO] = rM(OO, DO), HO = qM(OO), IO = yM(OO.rot), uO = iM(OO.rot);
      return [HO[0] + uO[0] * MO - IO[0] * SO, HO[1] + TO, HO[2] + uO[2] * MO - IO[2] * SO]
    }

    function JM(OO, DO) {
      const MO = qM(OO),
        TO = yM(OO.rot),
        SO = iM(OO.rot),
        HO = DO[0] - MO[0],
        IO = DO[2] - MO[2],
        uO = HO * SO[0] + IO * SO[2],
        kO = -(HO * TO[0] + IO * TO[2]),
        aO = DO[1] - MO[1];
      return uO < 0 || uO >= OO.w || aO < 0 || aO >= OO.h || kO < 0 || kO >= OO.d ? -1 : (aO * OO.d + kO) * OO.w + uO
    }

    function BM(OO, DO) {
      if (DO === hM(OO)) return "ctrl";
      const [MO, TO, SO] = rM(OO, DO), HO = 0 === TO || TO === OO.h - 1, IO = Number(0 === MO || MO === OO.w - 1) + Number(HO) + Number(0 === SO || SO === OO.d - 1);
      return IO >= 2 ? "edge" : 1 === IO ? HO ? "cap" : "wall" : "inside"
    }

    function mM(OO, DO) {
      const [MO, TO, SO] = rM(OO, DO);
      return 0 === MO || MO === OO.w - 1 || 0 === TO || TO === OO.h - 1 || 0 === SO || SO === OO.d - 1 ? -1 : ((TO - 1) * (OO.d - 2) + (SO - 1)) * (OO.w - 2) + (MO - 1)
    }

    function FM(OO, DO) {
      const MO = OO.w - 2,
        TO = OO.d - 2,
        SO = DO % MO + 1,
        HO = Math.floor(DO / MO) % TO + 1;
      return ((Math.floor(DO / (MO * TO)) + 1) * OO.d + HO) * OO.w + SO
    }

    function tM(OO, DO) {
      const MO = CM(DO);
      return "reactor" === OO && MO === IM ? zM : MO
    }

    function oM(OO, DO, MO) {
      const TO = "ctrl" === DO ? CM(MO) : tM(OO, MO);
      return ("reactor" === OO ? PM : xM)[DO].includes(TO) ? "ok" : "Air" === TO ? "missing" : jM(OO, MO) ? "wrong" : "blocked"
    }

    function vM(OO, DO) {
      return "battery" === OO ? kM : "inside" === DO ? null : function(OO, DO) {
        if ("inside" === DO || "ctrl" === DO || "battery" === OO) return null;
        return "edge" === DO ? zM : EM
      }(OO, DO)
    }
    const VM = {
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
      bM = "Collider",
      GM = "Laser",
      nM = "Star Alloy",
      OT = "Glow Dust",
      DT = [bM, "_Collider Focus"];

    function MT(OO) {
      return DT.indexOf(CM(OO))
    }

    function TT(OO) {
      return CM(OO) === GM
    }

    function ST(OO) {
      return [
        [OO[0], OO[1], OO[2]],
        [OO[0], OO[1] + 1, OO[2]]
      ]
    }
    const HT = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function IT(OO, DO, MO) {
      const TO = HT[DO];
      return [OO[0] + TO[0] * MO, OO[1], OO[2] + TO[2] * MO]
    }

    function uT(OO, DO) {
      if (DO[1] !== OO[1]) return null;
      const MO = DO[0] - OO[0],
        TO = DO[2] - OO[2];
      if (0 !== MO === (0 !== TO)) return null;
      const SO = Math.abs(MO + TO);
      if (SO > VM.LASER_D) return null;
      return {
        dir: TO < 0 ? 0 : MO > 0 ? 1 : TO > 0 ? 2 : 3,
        KQ: SO
      }
    }

    function kT(OO, DO, MO) {
      const TO = DO => Math.abs(OO[0] - DO[0]) <= 1 && Math.abs(OO[1] - DO[1]) <= 1;
      return TO(DO) || TO(MO)
    }

    function aT(OO, DO) {
      return function(OO, DO, MO, TO) {
        return [0, 1, 2, 3].map((SO => {
          for (let HO = 1; HO <= VM.LASER_D; HO++) {
            const IO = IT(OO, SO, HO);
            if (kT([IO[0], IO[2]], DO, MO) || !TO(IO)) return !1
          }
          return !0
        }))
      }(ST(OO)[1], DO.spawnXZ, DO.coreXZ, (OO => OO[1] >= MM.l && OO[1] < MM.l + MM.m && OO[0] >= DO.minXZ[0] && OO[0] <= DO.maxXZ[0] && OO[2] >= DO.minXZ[1] && OO[2] <= DO.maxXZ[1]))
    }
    const QT = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function LT(OO) {
      return Math.max(48 + 16 * OO, XO(OO).machineAllowance)
    }
    const gT = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function zT(OO) {
      const DO = OO.split("|")[0];
      return gT.includes(DO) ? "Solar Panel" : DO === SM.d ? "Fluid Pipe" : MT(DO) >= 0 ? "Collider" : (MO = DO, QT.includes(MO) ? DO : null);
      var MO
    }
    const ET = "buildAFactory2Game:solarPanelDescription";
    const PT = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function xT(OO, DO) {
      var MO;
      return null !== (MO = PT.find((MO => {
        var TO;
        return (null !== (TO = OO.level(MO)) && void 0 !== TO ? TO : 0) >= DO
      }))) && void 0 !== MO ? MO : null
    }
    const XT = "buildAFactory2Game:";
    let pT = null;
    const wT = {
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
      CT = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      ZT = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      KT = {
        "Loot Chest": `${XT}lookRuinChestName`
      };

    function UT(OO, DO) {
      var MO, TO, SO;
      let HO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DO;
      if ("Solar Panel" === zT(DO)) return {
        name: (0, JO.Wd)(OO.displayName("Solar Panel")),
        detail: ET,
        detailItem: null
      };
      const IO = DO.endsWith(" Ore"),
        kO = (pT ??= new Set([...Object.keys((0, TM.j)()), ...Object.keys((0, SM.q)())].map((OO => OO.split("|")[0]))), pT).has(DO),
        aO = IO || kO ? null : function(OO) {
          var DO;
          return OO.endsWith(" Log") && !OO.startsWith("Barkless ") ? "lookLog" : OO.endsWith(" Sapling") ? "lookSapling" : OO.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (DO = wT[OO]) && void 0 !== DO ? DO : null
        }(DO);
      if (!OO.isBlock(DO) || !IO && !kO && null === aO) return null;
      const QO = null !== (MO = KT[DO]) && void 0 !== MO ? MO : (0, JO.Yb)(DO, null !== (TO = OO.displayName(HO)) && void 0 !== TO ? TO : OO.displayName(DO));
      if (null !== aO) return {
        name: QO,
        detail: `${XT}${aO}`,
        detailItem: null
      };
      const LO = null !== (SO = CT[DO]) && void 0 !== SO ? SO : uO() ? ZT[DO] : void 0;
      if (kO && void 0 !== LO) return {
        name: QO,
        detail: `${XT}${LO}`,
        detailItem: null
      };
      const gO = VD[DO];
      if (void 0 !== gO) return {
        name: QO,
        detail: `${XT}lookDeposit`,
        detailItem: (0, JO.Yb)(gO, OO.displayName(gO))
      };
      const zO = OO.harvestLevel(DO);
      if (IO && "rock" === OO.harvestType(DO) && 0 !== zO) {
        const DO = xT(OO, null !== zO && void 0 !== zO ? zO : 0);
        if (DO === PT[0]) return {
          name: QO,
          detail: `${XT}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== DO) return {
          name: QO,
          detail: `${XT}lookPickaxe`,
          detailItem: (0, JO.Yb)(DO, OO.displayName(DO))
        }
      }
      return {
        name: QO,
        detail: (0, JO.Wd)(OO.description(DO)),
        detailItem: null
      }
    }

    function sT(OO) {
      return OO < MM.l - 24
    }
    const AT = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const RT = "Wrench",
      jT = "Nova Wrench";

    function eT(OO) {
      return OO === RT || OO === jT
    }
    const yT = [...MM.F, "Belt Lift", "Belt Drop"];
    const iT = ["Belt Lift", "Belt Drop"],
      YT = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function WT(OO) {
      return OO.split("|")[0]
    }

    function fT(OO) {
      const DO = /\|rot(\d)/.exec(OO);
      return DO ? Number(DO[1]) : 1
    }

    function NT(OO) {
      return OO % 4 + 1
    }

    function lT(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === DO && "" === MO ? OO : `${OO}|meta|rot${DO}${MO}`
    }

    function dT(OO) {
      return WT(OO) === MM.t ? (0, MM.L)(OO) ? "gateRight" : "gateLeft" : (0, MM.Q)(OO)
    }

    function qT(OO) {
      const DO = WT(OO),
        MO = fT(OO);
      if (MM.F.includes(DO)) return (0, MM.G)(DO, NT(MO), null);
      if (DO === MM.f) return (0, MM.V)(NT(MO), (0, MM.P)(OO));
      if (DO === MM.w) {
        const TO = YT[(0, MM.Q)(OO)];
        return null === TO ? lT(DO, NT(MO)) : lT(DO, MO, MM.A[TO])
      }
      return DO === MM.t ? (0, MM.L)(OO) ? lT(DO, NT(MO)) : lT(DO, MO, MM.k) : HM.b.includes(DO) && !iT.includes(DO) || nD(DO) ? lT(DO, NT(MO)) : null
    }

    function hT(OO) {
      return HM.b.includes(OO) || nD(OO) || null !== zT(OO)
    }

    function rT(OO) {
      return "Solar Panel" === zT(OO)
    }
    const cT = "buildAFactory2Game:",
      JT = {
        leftFront: `${cT}lookSplitDetail_leftFront`,
        frontRight: `${cT}lookSplitDetail_frontRight`,
        gateRight: `${cT}lookGateDetail_gateRight`
      };

    function BT(OO, DO) {
      var MO;
      let TO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const SO = dT(OO),
        HO = null === SO ? null : `${cT}${SO.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${SO}`,
        IO = null === SO ? null : null !== (MO = JT[SO]) && void 0 !== MO ? MO : null;
      if (eT(DO) && TO) {
        const MO = WT(OO);
        return DO === jT && uO() && function(OO) {
          return yT.includes(WT(OO))
        }(OO) ? {
          mode: HO,
          detail: IO,
          next: `${cT}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: HO,
          detail: IO,
          next: hT(MO) && !rT(MO) ? `${cT}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const kO = eT(DO) ? qT(OO) : null;
      if (null === kO) return {
        mode: HO,
        detail: IO,
        next: null,
        nextState: null
      };
      const aO = dT(kO);
      return null === aO || fT(kO) !== fT(OO) ? {
        mode: HO,
        detail: IO,
        next: `${cT}lookWrenchTurn`,
        nextState: null
      } : {
        mode: HO,
        detail: IO,
        next: `${cT}lookWrenchNext`,
        nextState: `${cT}lookWrenchState_${aO}`
      }
    }
    const mT = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const FT = "Arc Caster",
      tT = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      oT = (Object.values(tT), "Jet Chestplate"),
      vT = "Nova Jet Chestplate",
      VT = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      bT = Object.values(VT);

    function GT(OO, DO, MO) {
      return Math.min(function(OO) {
        return uO() && LO(OO) >= 5 ? 20 : 10
      }(MO), Math.floor(function(OO, DO) {
        return Math.max(0, OO) + (uO() ? Math.max(0, DO) : 0)
      }(OO, DO) / 5))
    }

    function nT(OO, DO, MO) {
      const TO = GT(DO, MO, OO),
        SO = LO(OO),
        HO = (SO >= 3 ? 55 : SO >= 1 ? 50 : OO >= 8 ? 45 : 30) + TO,
        IO = Math.max(100 + TO, 2 * HO);
      return {
        arcDamage: HO,
        arcPierce: OO >= 7 ? 2 : 1,
        arcChain: OO >= 10,
        barrierMax: (SO >= 4 ? 100 : SO >= 2 ? 90 : OO >= 9 ? 80 : OO >= 6 ? 60 : 40) + 5 * TO,
        barrierRegenPerS: SO >= 5 ? 20 : OO >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * TO,
        novaShieldRegenPerS: 32,
        bladeDamage: IO,
        bladePunch: Math.round(.5 * IO),
        forgeRank: TO
      }
    }
    const OS = {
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
    var DS = MO(38963),
      MS = MO(4269),
      TS = MO(4260),
      SS = MO(13),
      HS = MO(2146),
      IS = MO(1357),
      uS = MO(1372),
      kS = MO(1348),
      aS = MO.n(kS);

    function QS(OO) {
      return !0 === OO.field
    }
    const LS = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function gS(OO) {
      return LS.has(OO) ? `buildAFactory2Game:itemPlural_${(0,JO.Qd)(OO)}` : null
    }
    var zS = MO(1489),
      ES = MO(1844),
      PS = MO(2743),
      xS = MO(2558),
      XS = MO(1864),
      pS = MO(42201),
      wS = MO(18),
      CS = MO(42199),
      ZS = MO(46444);
    const KS = "baf2QuestView",
      US = "baf2PlayerY",
      sS = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class AS {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = OO, this.view = {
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
      set(OO, DO) {
        var MO, TO, SO, HO, IO, uO, kO, aO;
        const QO = JSON.stringify(OO.baf2QuestName) === JSON.stringify(this.view.name),
          LO = new Set(this.view.rows.filter((OO => OO.done)).map((OO => OO.id))),
          gO = new Set(this.view.rows.filter((OO => OO.justFinished)).map((OO => OO.id))),
          zO = OO.baf2QuestSide,
          EO = null !== zO && !0 === OO.baf2QuestSideFocus;
        let PO = !1,
          xO = 0;
        const XO = OO.baf2QuestSteps.map((OO => {
            const DO = fS(OO, sS.has(OO[0]) ? OO[0] : "" + xO++),
              MO = QO && DO.done && !LO.has(DO.id);
            return DO.justFinished = MO || QO && DO.done && gO.has(DO.id), PO ||= MO, DO
          })),
          pO = WS(XO);
        pO >= 0 && !EO && (XO[pO].current = !0);
        const wO = !QO && null !== OO.baf2QuestName,
          CO = JSON.stringify(zO && [zO[0], zO[1]]),
          ZO = CO === JSON.stringify(null !== (MO = null === (TO = this.view.side) || void 0 === TO ? void 0 : TO.name) && void 0 !== MO ? MO : null),
          KO = null !== zO && !this.sidesSeen.has(CO);
        KO && this.sidesSeen.add(CO), this.serverTutorial = null !== (SO = OO.baf2QuestTutorial) && void 0 !== SO ? SO : "on", (null !== (HO = OO.baf2QuestTutorialSeq) && void 0 !== HO ? HO : 0) >= this.pickSeq && this.endPick();
        const UO = !QO || !ZO || OO.baf2QuestTier !== this.view.tier;
        this.view = {
          name: OO.baf2QuestName,
          rows: XO,
          reward: OO.baf2QuestReward,
          goal: OO.baf2QuestGoal,
          pulse: this.view.pulse + (PO || wO ? 1 : 0),
          itemNames: DO,
          side: zO && {
            name: [zO[0], zO[1]],
            row: {
              ...fS(zO[2], "side"),
              current: EO
            },
            goal: null !== (IO = zO[3]) && void 0 !== IO ? IO : null
          },
          sideCameUpAt: KO ? Date.now() : this.view.sideCameUpAt,
          tier: OO.baf2QuestTier,
          core: OO.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (uO = OO.baf2QuestAlso) && void 0 !== uO ? uO : [],
          depth: null !== (kO = OO.baf2QuestDepth) && void 0 !== kO ? kO : null,
          tutorial: null !== (aO = this.pickedTutorial) && void 0 !== aO ? aO : this.serverTutorial,
          tutorialKnown: !0
        }, this.kL(), PO && this.scheduleClear(), UO && this.requestBook()
      }
      setTutorial(OO) {
        return this.endPick(), this.pickedTutorial = OO, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.kL()
        }), ZS.d), this.view = {
          ...this.view,
          tutorial: OO
        }, this.kL(), this.pickSeq
      }
      onPlayerY(OO) {
        const DO = Math.floor(OO);
        DO !== this.playerY && (this.playerY = DO, this.view.depth && wS.k.kL(US, DO))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(OO) {
        this.view = {
          ...this.view,
          chapters: OO.baf2BookChapters
        }, this.kL()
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
            rows: this.view.rows.map((OO => OO.justFinished ? {
              ...OO,
              justFinished: !1
            } : OO))
          }, this.kL()
        }), 2400)
      }
      kL() {
        wS.k.kL(KS, this.view, !0)
      }
    }

    function RS(OO, DO) {
      return OO.sideCameUpAt > 0 && DO - OO.sideCameUpAt < 2400
    }

    function jS(OO) {
      return (null === OO.name || eS(OO)) && null === OO.side && null !== OO.chapters
    }

    function eS(OO) {
      var DO;
      return "quest_forgeOngoing" === (null === (DO = OO.name) || void 0 === DO ? void 0 : DO[0])
    }

    function yS(OO) {
      return OO.filter((OO => !sS.has(OO.key)))
    }

    function iS(OO) {
      return OO.key.startsWith("stepCraft")
    }

    function YS(OO, DO) {
      const MO = new Set,
        TO = OO.side ? [...OO.rows, OO.side.row] : OO.rows;
      for (const HO of TO)
        if (!HO.done) {
          !HO.item || DO && !iS(HO) || MO.add(HO.item);
          for (const [OO, DO, TO] of null !== (SO = HO.chips) && void 0 !== SO ? SO : []) {
            var SO;
            DO < TO && MO.add(OO)
          }
        } return MO
    }

    function WS(OO) {
      const DO = OO.findIndex((OO => !OO.done && !OO.away));
      return DO >= 0 ? DO : OO.findIndex((OO => !OO.done))
    }

    function fS(OO, DO) {
      let [MO, TO, SO, HO, IO, uO, kO, aO, QO, LO] = OO;
      return {
        id: DO,
        key: MO,
        params: TO,
        item: SO,
        amount: HO,
        total: IO,
        done: uO,
        chips: null !== kO && void 0 !== kO ? kO : null,
        current: !1,
        away: !0 === aO,
        madeFor: null !== QO && void 0 !== QO ? QO : [],
        also: null !== LO && void 0 !== LO ? LO : [],
        justFinished: !1
      }
    }
    const NS = "baf2QuestItems",
      lS = new Set;
    let dS = new Set,
      qS = null;

    function hS(OO) {
      var DO;
      const MO = yO(OO.tutorial),
        TO = MO ? YS(OO, !0) : lS;
      "inventory" === (null === (DO = IS.i.topDialog()) || void 0 === DO ? void 0 : DO.menu) ? (qS = null, (0, CS.v)(TO)) : qS = TO;
      const SO = MO ? YS(OO, !1) : lS;
      (0, pS.d)(SO, dS) || (dS = SO, wS.k.kL(NS, dS))
    }

    function rS() {
      const OO = wS.k.subscribe(KS, hS),
        DO = wS.k.subscribe("appManagerUpdated|menuStack", (OO => {
          "inventory" === (0, uS.p)(OO) && (() => {
            if (qS) {
              const OO = qS;
              qS = null, (0, CS.v)(OO)
            }
          })()
        }));
      return () => {
        wS.k.unsubscribe(OO), wS.k.unsubscribe(DO)
      }
    }

    function cS() {
      return (0, XS.c)(NS, (() => dS))
    }
    var JS = MO(66599);
    const BS = [{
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

    function mS(OO, DO) {
      return [`Deposit Seed (${OO})`, {
        item: VD[`${OO} Deposit`],
        amount: DO
      }]
    }
    const FS = Object.fromEntries([mS("Coal", 8), mS("Iron", 8), mS("Copper", 8), mS("Gold", 6), mS("Voltite", 4), mS("Uranium", 4)]),
      tS = "Relay Coil",
      oS = new Map;

    function vS(OO) {
      let DO = oS.get(OO);
      if (!DO) {
        const MO = Math.max(1, OO);
        DO = BS.filter((OO => {
          var DO;
          return MO >= OO.fromTier && MO <= (null !== (DO = OO.untilTier) && void 0 !== DO ? DO : 1 / 0)
        })).map((OO => OO.later && MO >= OO.later.tier ? {
          ...OO,
          weight: OO.later.weight
        } : OO)), oS.set(OO, DO)
      }
      return DO
    }

    function VS(OO) {
      return vS(OO).some((OO => {
        let {
          item: DO
        } = OO;
        return DO === tS
      }))
    }

    function bS(OO, DO) {
      var MO, TO;
      const SO = null !== (MO = null === (TO = BS.find((DO => DO.item === OO))) || void 0 === TO ? void 0 : TO.amount) && void 0 !== MO ? MO : 1;
      return DO && OO === tS ? 2 * SO : SO
    }

    function GS(OO) {
      return OO.startsWith("Deposit Seed (")
    }

    function nS(OO, DO) {
      const MO = vS(OO);
      return DO ? MO.filter((OO => DO(OO.item))) : MO
    }

    function OH(OO) {
      return OO.reduce(((OO, DO) => OO + DO.weight), 0)
    }

    function DH(OO, DO) {
      const MO = nS(OO, DO),
        TO = OH(MO);
      return MO.map((OO => ({
        find: OO,
        chance: OO.weight / TO
      })))
    }
    const MH = 6e4,
      TH = new Intl.NumberFormat("en-US");

    function SH(OO, DO) {
      const MO = OO >= 10 ? Math.round(OO) : Math.round(10 * OO) / 10;
      return 0 === MO ? "0" : `${DO}${TH.format(MO)}`
    }

    function HH(OO) {
      return OO < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? TH.format(OO) : OO < 1e6 ? `${OO<1e5?Math.floor(OO/100)/10:Math.floor(OO/1e3)}k` : Math.floor(OO / 1e5) / 10 + "M"
    }

    function IH(OO) {
      return OO < 0 ? "\u2212" + -OO : String(OO)
    }

    function uH(OO, DO) {
      const MO = Math.max(1, Math.round(DO));
      if (MO < 60) return OO("buildAFactory2Game:durationSeconds", {
        seconds: String(MO)
      });
      const TO = Math.round(MO / 60);
      if (TO < 60) return OO("buildAFactory2Game:durationMinutes", {
        minutes: String(TO)
      });
      const SO = String(Math.floor(TO / 60));
      return TO % 60 === 0 ? OO("buildAFactory2Game:durationWholeHours", {
        hours: SO
      }) : OO("buildAFactory2Game:durationHours", {
        hours: SO,
        minutes: String(TO % 60)
      })
    }
    var kH = MO(66602),
      aH = MO(1386);

    function QH(OO, DO) {
      return null !== OO && OO > DO + 1
    }

    function LH(OO) {
      const DO = 100 * OO;
      return String(DO <= 0 || DO >= 1 ? Math.round(DO) : Math.max(.1, Math.round(10 * DO) / 10))
    }

    function gH(OO) {
      let {
        item: DO,
        amount: MO
      } = OO;
      return (0, aH.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, aH.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, aH.jsx)(PS.e, {
            itemName: DO,
            amount: 0
          })
        }), MO > 1 && (0, aH.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", MO]
        })]
      })
    }

    function zH(OO) {
      let {
        label: DO,
        names: MO
      } = OO;
      const [SO, HO] = (0, TO.useState)(!1), IO = MO.join(" / ");
      return (0, aH.jsxs)(aH.Fragment, {
        children: [(0, aH.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: IO,
          "aria-expanded": SO,
          onClick: () => {
            HO(!SO)
          },
          children: DO
        }), SO && (0, aH.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: IO
        })]
      })
    }

    function EH(OO) {
      let {
        tier: DO
      } = OO;
      const {
        t: MO
      } = (0, zS.E)(), {
        key: TO,
        params: SO
      } = zO(DO, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), HO = MO(`buildAFactory2Game:${TO}`, SO);
      return (0, aH.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, aH.jsx)(ES.b, {
          name: "lock"
        }), HO]
      })
    }
    const PH = (0, TO.createContext)(null);

    function xH() {
      const {
        t: OO
      } = (0, zS.E)(), DO = (0, TO.useContext)(PH);
      return (0, TO.useEffect)((() => null === DO || void 0 === DO ? void 0 : DO()), [DO]), (0, aH.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: OO("buildAFactory2Game:recipeForQuest"),
        "aria-label": OO("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function XH(OO) {
      let {
        title: DO,
        count: MO,
        children: SO,
        startOpen: HO = !0
      } = OO;
      const {
        t: IO
      } = (0, zS.E)(), [uO, kO] = (0, TO.useState)((() => HO && !(0, kH.b)())), [aO, QO] = (0, TO.useState)(0), LO = (0, TO.useCallback)((() => (QO((OO => OO + 1)), () => {
        QO((OO => OO - 1))
      })), []);
      return (0, aH.jsxs)("div", {
        className: aS()("Baf2Recipes", {
          Open: uO
        }),
        children: [(0, aH.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            kO(!uO)
          },
          "aria-expanded": uO,
          children: [IO("buildAFactory2Game:recipesToggle", {
            title: DO,
            count: String(MO)
          }), (0, aH.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: uO ? "\u25be" : "\u25b8"
          })]
        }), uO && (0, aH.jsxs)(PH.Provider, {
          value: LO,
          children: [(0, aH.jsx)("ul", {
            className: "Baf2RecipeList",
            children: SO
          }), aO > 0 && (0, aH.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, aH.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), IO("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const pH = "buildAFactory2Game:",
      wH = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const CH = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      ZH = {
        "Uranium Grit": HO,
        "Raw Uranium": HO
      };

    function KH(OO) {
      var DO;
      return null !== (DO = ZH[OO]) && void 0 !== DO ? DO : Math.max(TD(OO), CH[OO] ? TD(CH[OO]) : 1, function(OO) {
        const DO = SO.findIndex((DO => DO.cost.some((DO => DO.item === OO))));
        return DO > HO ? DO : 1
      }(OO))
    }

    function UH(OO, DO) {
      return sH(DO) ? KH(DO) : function(OO) {
        if (wH.has(OO)) return 1;
        const DO = SO.findIndex((DO => DO.newDeposits.some((DO => {
          let {
            block: MO
          } = DO;
          return MO === OO
        }))));
        return DO < 0 ? 1 : DO + 1
      }(OO)
    }

    function sH(OO) {
      return OO in ZH || LO(KH(OO)) > 0
    }

    function AH(OO, DO) {
      return rD(OO, {
        coupled: !1,
        taught: null,
        atomic: uO() && DO >= 11
      }).recipes
    }

    function RH(OO, DO) {
      const MO = gO(OO, DO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LO(OO) > 0);
      return "open" === MO || "locked" === MO
    }

    function jH(OO, DO) {
      return OO.map(((OO, MO) => ({
        value: OO,
        idx: MO,
        tier: DO(OO)
      }))).sort(((OO, DO) => OO.tier - DO.tier || OO.idx - DO.idx)).map((OO => {
        let {
          value: DO
        } = OO;
        return DO
      }))
    }

    function eH(OO, DO, MO) {
      const TO = gO(OO, DO);
      if ("hidden" === TO || "open" === TO) return null;
      if ("teaser" === TO) return {
        tag: {
          translationKey: `${pH}${MO?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${pH}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const SO = zO(OO, {
          tier: MO ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        HO = zO(OO, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${pH}${SO.key}`,
          params: SO.params
        },
        reason: {
          translationKey: `${pH}${HO.key}`,
          params: HO.params
        }
      }
    }

    function yH(OO) {
      return !GS(OO)
    }

    function iH(OO) {
      let {
        seconds: DO
      } = OO;
      const {
        t: MO
      } = (0, zS.E)();
      return (0, aH.jsx)(XH, {
        title: MO("buildAFactory2Game:recipesCuts", {
          seconds: DO
        }),
        count: 1,
        children: (0, aH.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, aH.jsx)(gH, {
            item: "Maple Sapling",
            amount: 1
          }), (0, aH.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, aH.jsx)(gH, {
            item: "Maple Log",
            amount: 1
          }), (0, aH.jsx)("span", {
            className: "Baf2RecipeName",
            children: MO("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function YH(OO) {
      let {
        fertilised: DO
      } = OO;
      const {
        t: MO
      } = (0, zS.E)();
      return (0, aH.jsxs)(XH, {
        title: MO("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, aH.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, aH.jsx)(gH, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, aH.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, aH.jsx)(gH, {
            item: "Wheat",
            amount: 1
          }), (0, aH.jsx)(gH, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, aH.jsx)("span", {
            className: "Baf2RecipeName",
            children: MO("buildAFactory2Game:recipeField")
          })]
        }), (0, aH.jsxs)("li", {
          className: aS()("Baf2Recipe", {
            InUse: DO
          }),
          children: [(0, aH.jsx)(gH, {
            item: "Fertiliser",
            amount: 1
          }), (0, aH.jsx)("span", {
            className: "Baf2RecipeName",
            children: MO("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function WH(OO) {
      let {
        tier: DO,
        seconds: MO
      } = OO;
      const {
        t: TO
      } = (0, zS.E)(), SO = function(OO) {
        return OO >= 5 ? zD : gD
      }(DO);
      return (0, aH.jsx)(XH, {
        title: TO("buildAFactory2Game:recipesBringsUp", {
          seconds: MO
        }),
        count: SO.length,
        children: SO.map((OO => {
          let {
            item: DO,
            chance: MO
          } = OO;
          return (0, aH.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, aH.jsx)(gH, {
              item: DO,
              amount: 1
            }), (0, aH.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, JS.f)(TO, DO)
            }), (0, aH.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: TO("buildAFactory2Game:recipeChance", {
                percent: LH(MO)
              })
            })]
          }, DO)
        }))
      })
    }

    function fH(OO) {
      let {
        tier: DO,
        seconds: MO,
        noSeeds: TO,
        doubleRelay: SO
      } = OO;
      const {
        t: HO
      } = (0, zS.E)(), IO = cS(), uO = DH(DO, TO ? yH : void 0), kO = TO && DH(DO).length > uO.length, aO = VS(DO);
      return (0, aH.jsxs)(XH, {
        title: HO("buildAFactory2Game:recipesRecycles", {
          seconds: MO
        }),
        count: uO.length,
        children: [uO.map((OO => {
          let {
            find: DO,
            chance: MO
          } = OO;
          return (0, aH.jsxs)("li", {
            className: "Baf2Recipe",
            children: [IO.has(DO.item) && (0, aH.jsx)(xH, {}), (0, aH.jsx)(gH, {
              item: DO.item,
              amount: bS(DO.item, SO)
            }), (0, aH.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, JS.f)(HO, DO.item)
            }), (0, aH.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: HO("buildAFactory2Game:recipeChance", {
                percent: LH(MO)
              })
            })]
          }, DO.item)
        })), kO && (0, aH.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, aH.jsx)("span", {
            className: "Baf2RecipeName",
            children: HO("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), aO && (0, aH.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, aH.jsx)("span", {
            className: "Baf2RecipeName",
            children: HO("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function NH(OO) {
      let {
        tier: DO,
        seconds: MO
      } = OO;
      const {
        t: TO
      } = (0, zS.E)(), SO = Object.entries(FS).filter((OO => {
        let [, {
          item: MO
        }] = OO;
        return RH(KH(MO), DO, sH(MO))
      }));
      return (0, aH.jsx)(XH, {
        title: TO("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: MO
        }),
        count: SO.length,
        children: SO.map((OO => {
          let [DO, {
            item: MO,
            amount: SO
          }] = OO;
          return (0, aH.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, aH.jsx)(gH, {
              item: DO,
              amount: 1
            }), (0, aH.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, aH.jsx)(gH, {
              item: MO,
              amount: SO
            }), (0, aH.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, JS.f)(TO, MO)
            })]
          }, DO)
        }))
      })
    }

    function lH(OO) {
      let {
        tier: DO,
        seconds: MO
      } = OO;
      const {
        t: TO
      } = (0, zS.E)(), SO = cS(), HO = jH(Object.entries(VD).filter((OO => {
        let [MO, TO] = OO;
        return RH(UH(MO, TO), DO, sH(TO))
      })), (OO => {
        let [DO, MO] = OO;
        return UH(DO, MO)
      }));
      return (0, aH.jsx)(XH, {
        title: TO("buildAFactory2Game:recipesDigs", {
          seconds: MO
        }),
        count: HO.length,
        children: HO.map((OO => {
          let [MO, HO] = OO;
          const IO = UH(MO, HO),
            uO = IO > DO ? IO : null,
            kO = bD[MO],
            aO = null === uO && SO.has(HO);
          return (0, aH.jsxs)("li", {
            className: aS()("Baf2Recipe", {
              Locked: null !== uO,
              Far: QH(uO, DO)
            }),
            children: [aO && (0, aH.jsx)(xH, {}), (0, aH.jsx)(gH, {
              item: MO,
              amount: 1
            }), (0, aH.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, aH.jsx)(gH, {
              item: HO,
              amount: 1
            }), (0, aH.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, JS.f)(TO, HO)
            }), void 0 !== kO && (0, aH.jsx)("span", {
              className: "Baf2RecipeMore",
              children: TO("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / kO)
              })
            }), null !== uO && (0, aH.jsx)(EH, {
              tier: uO
            })]
          }, MO)
        }))
      })
    }

    function dH(OO) {
      var DO;
      let {
        def: MO,
        seconds: TO
      } = OO;
      const {
        t: SO
      } = (0, zS.E)();
      return (0, aH.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, aH.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (DO = MO.fuels) && void 0 !== DO ? DO : []).map((OO => (0, aH.jsx)(gH, {
            item: OO,
            amount: 1
          }, OO))), (0, aH.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, aH.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, aH.jsx)(ES.b, {
              name: "bolt"
            }), SO("buildAFactory2Game:recipePower", {
              power: SD(MO.powerMade),
              seconds: TO
            })]
          })]
        })
      })
    }

    function qH(OO) {
      let {
        def: DO
      } = OO;
      const {
        t: MO
      } = (0, zS.E)();
      return (0, aH.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, aH.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, aH.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, aH.jsx)(ES.b, {
              name: "bolt"
            }), MO("buildAFactory2Game:recipeMixer", {
              cryo: SH((0, HD.F)(DO, DO.cryoMade), "")
            })]
          })
        })
      })
    }

    function hH(OO) {
      let {
        def: DO
      } = OO;
      const {
        t: MO
      } = (0, zS.E)();
      return (0, aH.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, aH.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, aH.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, aH.jsx)(ES.b, {
              name: "bolt"
            }), MO("buildAFactory2Game:recipeCondenser", {
              power: SH((0, HD.F)(DO, DO.powerPerOp), ""),
              water: SH((0, HD.F)(DO, DO.fluidMade), "")
            })]
          })
        })
      })
    }

    function rH(OO) {
      let {
        kind: DO,
        def: MO,
        input: TO,
        tier: SO,
        noSeeds: HO = !1,
        doubleRelay: IO = !1
      } = OO;
      const uO = String(MO.opMs / 1e3);
      return FD(MO) ? (0, aH.jsx)(iH, {
        seconds: uO
      }) : MO.field ? (0, aH.jsx)(YH, {
        fertilised: null !== TO
      }) : MO.table ? (0, aH.jsx)(WH, {
        tier: SO,
        seconds: uO
      }) : MO.recycles ? (0, aH.jsxs)(aH.Fragment, {
        children: [(0, aH.jsx)(fH, {
          tier: SO,
          seconds: uO,
          noSeeds: HO,
          doubleRelay: IO
        }), (0, aH.jsx)(NH, {
          tier: SO,
          seconds: uO
        })]
      }) : mD(MO) ? (0, aH.jsx)(lH, {
        tier: SO,
        seconds: uO
      }) : void 0 !== MO.fluidMade ? (0, aH.jsx)(hH, {
        def: MO
      }) : void 0 !== MO.cryoMade ? (0, aH.jsx)(qH, {
        def: MO
      }) : void 0 !== MO.powerMade ? (0, aH.jsx)(dH, {
        def: MO,
        seconds: uO
      }) : (0, aH.jsx)(cH, {
        kind: DO,
        input: TO,
        tier: SO,
        seconds: uO
      })
    }

    function cH(OO) {
      let {
        kind: DO,
        input: MO,
        tier: TO,
        seconds: SO
      } = OO;
      const {
        t: HO
      } = (0, zS.E)(), IO = cS(), uO = jH(function(OO) {
        const DO = new Map;
        for (const SO of OO) {
          var MO, TO;
          const OO = [SO.output, SO.outputAmount, SO.inputAmount, null === (MO = SO.bonus) || void 0 === MO ? void 0 : MO.item, null === (TO = SO.bonus) || void 0 === TO ? void 0 : TO.chance].join("|"),
            HO = DO.get(OO);
          HO ? HO.inputs.push(SO.input) : DO.set(OO, {
            inputs: [SO.input],
            inputAmount: SO.inputAmount,
            output: SO.output,
            outputAmount: SO.outputAmount,
            bonus: SO.bonus
          })
        }
        return [...DO.values()]
      }(AH(DO, TO).filter(OM)), (OO => KH(OO.output))).filter((OO => RH(KH(OO.output), TO, sH(OO.output))));
      return (0, aH.jsx)(XH, {
        title: HO("buildAFactory2Game:recipesEach", {
          seconds: SO
        }),
        count: uO.length,
        children: uO.map((OO => {
          const DO = null !== MO && OO.inputs.includes(MO),
            SO = OO.inputs.length > 3 ? [DO ? MO : OO.inputs[0]] : OO.inputs,
            uO = KH(OO.output) > TO ? KH(OO.output) : null,
            kO = null === uO && IO.has(OO.output);
          return (0, aH.jsxs)("li", {
            className: aS()("Baf2Recipe", {
              InUse: DO,
              Locked: null !== uO,
              Far: QH(uO, TO)
            }),
            children: [kO && (0, aH.jsx)(xH, {}), SO.map(((DO, MO) => (0, aH.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [MO > 0 && (0, aH.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, aH.jsx)(gH, {
                item: DO,
                amount: OO.inputAmount
              })]
            }, DO))), SO.length < OO.inputs.length && (0, aH.jsx)(zH, {
              label: HO("buildAFactory2Game:recipeMore", {
                count: String(OO.inputs.length - SO.length)
              }),
              names: OO.inputs.filter((OO => !SO.includes(OO))).map((OO => (0, JS.f)(HO, OO)))
            }), (0, aH.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, aH.jsx)(gH, {
              item: OO.output,
              amount: OO.outputAmount
            }), (0, aH.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, JS.f)(HO, OO.output)
            }), OO.bonus && (0, aH.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [HO("buildAFactory2Game:recipeBonus", {
                percent: LH(OO.bonus.chance)
              }), (0, aH.jsx)(gH, {
                item: OO.bonus.item,
                amount: 1
              })]
            }), null !== uO && (0, aH.jsx)(EH, {
              tier: uO
            })]
          }, `${OO.output}|${OO.inputs[0]}`)
        }))
      })
    }

    function JH(OO) {
      let {
        taught: DO,
        tier: MO
      } = OO;
      const {
        t: TO
      } = (0, zS.E)(), SO = cS(), HO = jH(Object.values(qD), (OO => OO.tier)).filter((OO => RH(OO.tier, MO)));
      return (0, aH.jsx)(XH, {
        title: TO("buildAFactory2Game:benchCanMake"),
        count: HO.length,
        startOpen: !1,
        children: HO.map((OO => {
          const HO = OO.tier > MO,
            IO = !HO && SO.has(OO.output);
          return (0, aH.jsxs)("li", {
            className: aS()("Baf2Recipe", {
              InUse: OO.output === DO,
              Locked: HO,
              Far: QH(HO ? OO.tier : null, MO)
            }),
            children: [IO && (0, aH.jsx)(xH, {}), (0, aH.jsx)(gH, {
              item: OO.output,
              amount: OO.outputAmount
            }), (0, aH.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, JS.f)(TO, OO.output)
            }), (0, aH.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), OO.inputs.map((OO => (0, aH.jsx)(gH, {
              item: OO.item,
              amount: OO.amount
            }, OO.item))), HO && (0, aH.jsx)(EH, {
              tier: OO.tier
            })]
          }, OO.output)
        }))
      })
    }
    var BH, mH, FH, tH, oH;
    const vH = UD.Generator,
      VH = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      bH = 1e3 * (null !== (BH = vH.powerMade) && void 0 !== BH ? BH : 0) / vH.opMs,
      GH = Math.min(...(null !== (mH = vH.fuels) && void 0 !== mH ? mH : []).map((OO => vD[OO]))) / 1e3,
      nH = UD["Volt Engine"],
      OI = 1e3 * (null !== (FH = nH.powerMade) && void 0 !== FH ? FH : 0) / nH.opMs,
      DI = vD[null !== (tH = null === (oH = nH.fuels) || void 0 === oH ? void 0 : oH[0]) && void 0 !== tH ? tH : ""] / 1e3;

    function MI(OO) {
      let {
        item: DO,
        label: MO,
        value: TO,
        note: SO,
        dim: HO
      } = OO;
      return (0, aH.jsxs)("li", {
        className: aS()("Baf2PowerRow", {
          Dim: HO
        }),
        children: [(0, aH.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, aH.jsx)(PS.e, {
            itemName: DO,
            amount: 0
          })
        }), (0, aH.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, aH.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: MO
          }), SO && (0, aH.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: SO
          })]
        }), (0, aH.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: TO
        })]
      })
    }

    function TI(OO, DO, MO, TO) {
      var SO;
      const HO = void 0 === TO ? UD[OO] : function(OO, DO) {
          if (null === DO) return OO;
          let MO = OD.get(DO);
          return MO || (MO = {
            ...OO,
            powerPerOp: nO(OO, DO),
            farmMob: DO
          }, OD.set(DO, MO)), MO
        }(UD[OO], TO),
        IO = DO && HO.couplable ? YD(HO, MO) : HO;
      return 1e3 * (null !== (SO = IO.powerPerOp) && void 0 !== SO ? SO : 0) / IO.opMs
    }

    function SI(OO) {
      var DO, MO, TO, SO, HO, IO, uO, kO;
      let {
        message: aO
      } = OO;
      const {
        t: QO
      } = (0, zS.E)(), LO = (OO, DO) => QO("buildAFactory2Game:powerPerSecond", {
        rate: SH(OO, DO)
      }), [gO, zO] = aO.baf2PowerGenerators, EO = aO.baf2PowerGeneratorFuel, PO = aO.baf2PowerSunPanels, xO = null !== (DO = aO.baf2PowerSunShare) && void 0 !== DO ? DO : 1, XO = aO.baf2PowerVaults, pO = aO.baf2PowerUsers, [wO, CO] = null !== (MO = aO.baf2PowerEngines) && void 0 !== MO ? MO : [0, 0], ZO = null !== (TO = aO.baf2PowerEngineCells) && void 0 !== TO ? TO : 0, KO = null !== (SO = aO.baf2PowerPads) && void 0 !== SO ? SO : 0, UO = null !== (HO = aO.baf2PowerCharge) && void 0 !== HO ? HO : 0, [sO, AO] = null !== (IO = aO.baf2PowerReactors) && void 0 !== IO ? IO : [0, 0], [RO, jO] = null !== (uO = aO.baf2PowerBatteries) && void 0 !== uO ? uO : [0, 0];
      let eO = QO("buildAFactory2Game:powerEngineCells", {
        amount: String(ZO)
      });
      ZO > 0 && CO > 0 && (eO = QO("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(ZO),
        time: uH(QO, ZO * DI / CO)
      }));
      let yO = QO("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(EO)
      });
      EO > 0 && zO > 0 && (yO = QO("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(EO),
        time: uH(QO, EO * GH / zO)
      }));
      const iO = gO + wO + PO + sO;
      return (0, aH.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, aH.jsxs)("section", {
          children: [(0, aH.jsxs)("h3", {
            children: [QO("buildAFactory2Game:powerMaking"), (0, aH.jsx)("span", {
              children: LO(aO.baf2PowerMadePerS, "+")
            })]
          }), (0, aH.jsxs)("ul", {
            children: [0 === iO && (0, aH.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: QO("buildAFactory2Game:powerNoMakers")
            }), gO > 0 && (0, aH.jsx)(MI, {
              item: "Generator",
              label: `${(0,JS.f)(QO,"Generator")} \xd7${gO}`,
              note: `${QO("buildAFactory2Game:powerRunning",{amount:String(zO)})} \xb7 ${yO}`,
              value: LO(zO * bH, "+"),
              dim: 0 === zO
            }), wO > 0 && (0, aH.jsx)(MI, {
              item: "Volt Engine",
              label: `${(0,JS.f)(QO,"Volt Engine")} \xd7${wO}`,
              note: `${QO("buildAFactory2Game:powerRunning",{amount:String(CO)})} \xb7 ${eO}`,
              value: LO(CO * OI, "+"),
              dim: 0 === CO
            }), PO > 0 && (0, aH.jsx)(MI, {
              item: "Solar Panel",
              label: `${(0,JS.f)(QO,"Solar Panel")} \xd7${PO}`,
              note: QO(xO < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: LO(4 * PO * xO, "+")
            }), sO > 0 && (0, aH.jsx)(MI, {
              item: "Reactor Frame",
              label: `${QO("buildAFactory2Game:powerReactors")} \xd7${sO}`,
              note: QO("buildAFactory2Game:powerRunning", {
                amount: String(AO)
              }),
              value: LO(null !== (kO = aO.baf2PowerReactorPerS) && void 0 !== kO ? kO : 0, "+"),
              dim: 0 === AO
            })]
          })]
        }), (0, aH.jsxs)("section", {
          children: [(0, aH.jsxs)("h3", {
            children: [QO("buildAFactory2Game:powerStorage"), (0, aH.jsx)("span", {
              children: SD(aO.baf2PowerCap)
            })]
          }), (XO > 0 || RO > 0) && (0, aH.jsxs)("ul", {
            children: [XO > 0 && (0, aH.jsx)(MI, {
              item: "Charge Vault",
              label: `${(0,JS.f)(QO,"Charge Vault")} \xd7${XO}`,
              value: `+${SD(8e3*XO)}`
            }), RO > 0 && (0, aH.jsx)(MI, {
              item: "Battery Cell",
              label: `${QO("buildAFactory2Game:powerBatteries")} \xd7${RO}`,
              value: `+${SD(jO)}`
            })]
          })]
        }), (0, aH.jsxs)("section", {
          children: [(0, aH.jsxs)("h3", {
            children: [QO("buildAFactory2Game:powerUsing"), (0, aH.jsx)("span", {
              children: LO(aO.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, aH.jsxs)("ul", {
            children: [0 === pO.length && 0 === KO && 0 === UO && (0, aH.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: QO("buildAFactory2Game:powerNoUsers")
            }), pO.map((OO => {
              let [DO, MO, TO, SO, HO = 1, IO] = OO, uO = MO ? QO(VH[HO - 1], {
                name: (0, JS.f)(QO, DO)
              }) : (0, JS.f)(QO, DO);
              return void 0 !== IO && (uO = QO("buildAFactory2Game:powerFarmName", {
                name: uO,
                mob: QO(VO(IO))
              })), (0, aH.jsx)(MI, {
                item: DO,
                label: `${uO} \xd7${TO}`,
                note: QO("buildAFactory2Game:powerRunning", {
                  amount: String(SO)
                }),
                value: SO > 0 ? LO(SO * TI(DO, MO, HO, IO), "\u2212") : QO("buildAFactory2Game:powerIdle"),
                dim: 0 === SO
              }, `${DO}|${MO}|${HO}|${IO}`)
            })), KO > 0 && (0, aH.jsx)(MI, {
              item: "Charging Pad",
              label: `${(0,JS.f)(QO,"Charging Pad")} \xd7${KO}`,
              value: QO("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), UO > 0 && (0, aH.jsx)(MI, {
              item: "Homestead Core",
              label: QO("buildAFactory2Game:powerCharge"),
              value: LO(UO, "\u2212")
            }), aO.baf2PowerStarved > 0 && (0, aH.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, aH.jsx)(ES.b, {
                name: "triangle-exclamation"
              }), QO("buildAFactory2Game:powerStarved", {
                amount: String(aO.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var HI = MO(6974),
      II = MO(1940),
      uI = MO(6643);
    class kI extends uI.e {}

    function aI(OO, DO) {
      const MO = () => {
          const MO = OO.get();
          if (!MO || !DO) return MO;
          const [TO, SO, HO] = MO.baf2PowerAt;
          return TO === DO[0] && SO === DO[1] && HO === DO[2] ? MO : null
        },
        [SO, HO] = (0, TO.useState)(MO);
      return (0, TO.useEffect)((() => (HO(MO()), OO.subscribe((() => {
        HO(MO())
      })))), [OO, ...null !== DO && void 0 !== DO ? DO : []]), SO
    }

    function QI(OO) {
      return {
        stored: OO.baf2PowerStored,
        cap: OO.baf2PowerCap,
        madePerS: OO.baf2PowerMadePerS,
        usedPerS: OO.baf2PowerUsedPerS
      }
    }

    function LI(OO) {
      let {
        stored: DO,
        cap: MO
      } = OO;
      return (0, aH.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, aH.jsx)("div", {
          style: {
            width: `${Math.min(100,100*DO/Math.max(1,MO))}%`
          }
        })
      })
    }

    function gI(OO) {
      let {
        figures: DO,
        labelled: MO = !1
      } = OO;
      const {
        t: TO
      } = (0, zS.E)(), SO = DO.madePerS - DO.usedPerS, {
        text: HO,
        draining: IO
      } = function(OO, DO) {
        let {
          stored: MO,
          cap: TO,
          madePerS: SO,
          usedPerS: HO
        } = DO;
        const IO = SO - HO;
        return MO >= TO ? {
          text: OO("buildAFactory2Game:powerFull"),
          draining: !1
        } : IO > .05 ? {
          text: OO("buildAFactory2Game:powerFullIn", {
            time: uH(OO, (TO - MO) / IO)
          }),
          draining: !1
        } : IO < -.05 ? {
          text: OO("buildAFactory2Game:powerEmptyIn", {
            time: uH(OO, MO / -IO)
          }),
          draining: !0
        } : {
          text: OO("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(TO, DO);
      return (0, aH.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, aH.jsx)(LI, {
          stored: DO.stored,
          cap: DO.cap
        }), (0, aH.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, aH.jsx)("span", {
            children: TO(MO ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: SD(DO.stored),
              cap: SD(DO.cap)
            })
          }), (0, aH.jsxs)("span", {
            className: aS()("Baf2PowerNet", {
              Draining: IO
            }),
            children: [TO("buildAFactory2Game:powerPerSecond", {
              rate: SH(Math.abs(SO), SO < 0 ? "\u2212" : "+")
            }), " \xb7 ", HO]
          })]
        })]
      })
    }

    function zI(OO) {
      let {
        stored: DO,
        cap: MO,
        rates: TO
      } = OO;
      const {
        t: SO
      } = (0, zS.E)();
      return TO ? (0, aH.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, aH.jsx)(gI, {
          figures: {
            stored: DO,
            cap: MO,
            madePerS: TO[0],
            usedPerS: TO[1]
          },
          labelled: !0
        })
      }) : (0, aH.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, aH.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, aH.jsx)(LI, {
            stored: DO,
            cap: MO
          }), (0, aH.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, aH.jsx)("span", {
              children: SO("buildAFactory2Game:powerStoredLabelled", {
                stored: SD(DO),
                cap: SD(MO)
              })
            })
          })]
        })
      })
    }

    function EI(OO) {
      let {
        store: DO,
        close: MO
      } = OO;
      const {
        t: TO
      } = (0, zS.E)(), SO = aI(DO);
      return (0, aH.jsx)(HI.b, {
        close: MO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, aH.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, aH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aH.jsxs)("div", {
              children: [(0, aH.jsx)("h2", {
                id: "baf2PowerTitle",
                children: TO("buildAFactory2Game:powerTitle")
              }), (0, aH.jsx)("p", {
                children: TO("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, aH.jsx)(II.k, {
              onClick: MO
            })]
          }), SO && (0, aH.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, aH.jsx)(gI, {
              figures: QI(SO)
            }), (0, aH.jsx)(SI, {
              message: SO
            })]
          })]
        })
      })
    }

    function PI(OO) {
      var DO;
      let {
        kind: MO,
        def: SO,
        WM: HO,
        power: IO,
        stored: uO,
        cap: kO
      } = OO;
      const {
        t: aO
      } = (0, zS.E)(), QO = aI(IO, HO), [LO, gO] = (0, TO.useState)(!1);
      return (0, aH.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, aH.jsx)(rH, {
          kind: MO,
          def: SO,
          input: null,
          tier: null !== (DO = null === QO || void 0 === QO ? void 0 : QO.baf2PowerTier) && void 0 !== DO ? DO : 1
        }), (0, aH.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: aO("buildAFactory2Game:powerTitle")
        }), QO && (0, aH.jsx)(gI, {
          figures: QI(QO)
        }), !QO && (0, aH.jsx)(zI, {
          stored: uO,
          cap: kO,
          rates: null
        }), QO && (0, aH.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            gO(!LO)
          },
          "aria-expanded": LO,
          children: aO(LO ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), QO && LO && (0, aH.jsx)(SI, {
          message: QO
        })]
      })
    }
    class xI {
      constructor(OO) {
        this.sendMessageToServer = OO, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(OO, DO) {
        this.sendMessageToServer(OO, DO)
      }
      sendIslandEdit(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = MO, this.send(OO, DO), this.islandEdits.count
      }
      syncIslandEdits(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: MO
        } = this, TO = DO - MO.lastAtMs < ZS.d;
        MO.count = TO ? Math.max(MO.count, OO) : OO
      }
    }
    const XI = (0, TO.createContext)(null);

    function pI() {
      const OO = (0, TO.useContext)(XI);
      if (!OO) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return OO
    }

    function wI(OO, DO) {
      return null !== DO && void 0 !== DO ? DO : 1 === OO
    }

    function CI(OO, DO) {
      return OO.every((OO => {
        var MO;
        let [TO, , SO] = OO;
        return !wI(SO, null === (MO = DO.get(TO)) || void 0 === MO ? void 0 : MO.LL)
      }))
    }

    function ZI(OO, DO, MO) {
      if (0 === OO.size) return OO;
      const TO = new Map(OO);
      for (const [SO, HO] of OO) {
        const OO = DO.find((OO => {
          let [DO] = OO;
          return DO === SO
        }));
        (!OO || HO.LL === (1 === OO[2]) || HO.atMs < MO) && TO.delete(SO)
      }
      return TO
    }

    function KI(OO) {
      var DO;
      let {
        WM: MO,
        input: SO,
        drops: HO,
        seconds: IO
      } = OO;
      const {
        t: uO
      } = (0, zS.E)(), kO = pI(), [aO, QO] = (0, TO.useState)(new Map);
      (0, TO.useEffect)((() => {
        HO && QO((OO => ZI(OO, HO, Date.now() - ZS.d)))
      }), [HO]), (0, TO.useEffect)((() => {
        const OO = function(OO, DO) {
          let MO = null;
          for (const {
              atMs: TO
            }
            of OO.values()) MO = null === MO ? TO : Math.min(MO, TO);
          return null === MO ? null : MO + DO
        }(aO, ZS.d);
        if (null === OO || !HO) return;
        const DO = setTimeout((() => {
          QO((OO => ZI(OO, HO, Date.now() - ZS.d)))
        }), Math.max(0, OO - Date.now()) + 1);
        return () => {
          clearTimeout(DO)
        }
      }), [aO, HO]);
      const LO = bO(SO),
        gO = null !== LO && null !== HO && CI(HO, aO),
        zO = function(OO, DO, MO) {
          return null === OO || null === DO || CI(DO, MO) ? 0 : tO[mO[OO]]
        }(LO, HO, aO);
      return (0, aH.jsxs)(XH, {
        title: uO("buildAFactory2Game:farmDropsTitle", {
          seconds: IO
        }),
        count: null !== (DO = null === HO || void 0 === HO ? void 0 : HO.length) && void 0 !== DO ? DO : 0,
        children: [zO > 0 && (0, aH.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: uO("buildAFactory2Game:farmDropsPower", {
            power: String(zO)
          })
        }), (null === LO || !HO) && (0, aH.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: uO("buildAFactory2Game:farmDropsEmpty")
        }), gO && (0, aH.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: uO("buildAFactory2Game:farmDropsAllVoided")
        }), null !== LO && (null === HO || void 0 === HO ? void 0 : HO.map((OO => {
          var DO;
          let [TO, SO, HO] = OO;
          const IO = SO < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            LO = wI(HO, null === (DO = aO.get(TO)) || void 0 === DO ? void 0 : DO.LL);
          return (0, aH.jsxs)("li", {
            className: aS()("Baf2Recipe Baf2FarmDrop", {
              Voided: !LO
            }),
            children: [(0, aH.jsx)(gH, {
              item: TO,
              amount: 1
            }), (0, aH.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, JS.f)(uO, TO)
            }), (0, aH.jsx)("span", {
              className: "Baf2FarmRate",
              children: uO(IO, {
                amount: String(SO)
              })
            }), (0, aH.jsx)("button", {
              type: "button",
              className: aS()("Baf2FarmToggle SmallTextBold", {
                Kept: LO
              }),
              "aria-pressed": LO,
              onClick: () => {
                QO(new Map(aO).set(TO, {
                  LL: !LO,
                  atMs: Date.now()
                })), kO.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [MO[0], MO[1], MO[2]],
                  baf2FarmVoidItem: TO
                })
              },
              children: uO(LO ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, TO)
        })))]
      })
    }
    var UI;
    const sI = String(null !== (UI = UD.Synthesizer.waterPerOp) && void 0 !== UI ? UI : 0);

    function AI(OO) {
      let {
        WM: DO,
        taught: MO
      } = OO;
      const {
        t: SO
      } = (0, zS.E)(), HO = pI(), [IO, uO] = (0, TO.useState)(null);
      (0, TO.useEffect)((() => {
        null !== IO && MO === IO && uO(null)
      }), [IO, MO]);
      const kO = null !== IO && void 0 !== IO ? IO : MO;
      let aO = SO("buildAFactory2Game:synthPick");
      return null !== kO && (aO = SO("buildAFactory2Game:synthGrows", {
        name: (0, JS.f)(SO, kO),
        input: (0, JS.f)(SO, ED),
        water: sI
      })), (0, aH.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, aH.jsx)("div", {
          className: aS()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === kO
          }),
          children: aO
        }), (0, aH.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: PD.map(((OO, MO) => {
            const TO = (0, JS.f)(SO, OO),
              IO = OO === kO;
            return (0, aH.jsx)("li", {
              children: (0, aH.jsx)("button", {
                type: "button",
                className: aS()("Baf2SynthTile", {
                  Selected: IO
                }),
                title: TO,
                "aria-label": TO,
                "aria-pressed": IO,
                onClick: () => {
                  IO || (uO(OO), HO.send("baf2Synth", {
                    baf2SynthAt: [DO[0], DO[1], DO[2]],
                    baf2SynthChoice: MO
                  }))
                },
                children: (0, aH.jsx)(PS.e, {
                  itemName: OO,
                  amount: 0
                })
              })
            }, OO)
          }))
        })]
      })
    }
    const RI = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function jI(OO) {
      let {
        kind: DO,
        tier: MO,
        coupled: TO,
        level: SO,
        slot: HO
      } = OO;
      const {
        t: IO
      } = (0, zS.E)(), kO = TD(AD);
      if (!TO && null !== MO && MO < kO) return (0, aH.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, aH.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, aH.jsx)(ES.b, {
            name: "lock"
          })
        }), (0, aH.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: IO("buildAFactory2Game:upgradeLocked")
        }), (0, aH.jsx)("span", {
          className: "Baf2TierTag",
          children: IO("buildAFactory2Game:tierTag", {
            tier: String(kO)
          })
        })]
      });
      const aO = function(OO, DO) {
          if (uO() && "Crusher" !== OO && null !== DO) {
            if (eI(jD, DO)) return {
              item: jD,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (eI(RD, DO)) return {
              item: RD,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: AD,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(DO, MO),
        QO = IO(TO ? RI[SO - 1] : aO.emptyKey),
        LO = null !== MO ? function(OO, DO, MO, TO) {
          if (!uO() || !MO || "Crusher" === OO || DO < 10) return null;
          const SO = TD(jD);
          if (TO < 3 && SO > 1 && (2 === TO || DO >= SO)) return {
            tier: SO,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const HO = TD(RD);
          if (1 === TO && HO > 1) return {
            tier: HO,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(DO, MO, TO, SO) : null;
      return (0, aH.jsxs)("div", {
        className: aS()("Baf2UpgradeSocket", {
          Fitted: TO
        }),
        children: [(0, aH.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [TO && HO, !TO && (0, aH.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, aH.jsx)(PS.e, {
              itemName: aO.item,
              amount: 0
            })
          })]
        }), (0, aH.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, aH.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: IO("buildAFactory2Game:upgradeTitle")
          }), (0, aH.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: QO
          }), TO && SO >= 2 && "Crusher" === DO && (0, aH.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: IO("buildAFactory2Game:couplerCrusherHint")
          }), LO && null !== MO && MO < LO.tier && (0, aH.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, aH.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, aH.jsx)(ES.b, {
                name: "lock"
              })
            }), IO(LO.lockedKey), (0, aH.jsx)("span", {
              className: "Baf2TierTag",
              children: IO("buildAFactory2Game:tierTag", {
                tier: String(LO.tier)
              })
            })]
          }), LO && null !== MO && MO >= LO.tier && (0, aH.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: IO(LO.nextKey)
          })]
        })]
      })
    }

    function eI(OO, DO) {
      const MO = TD(OO);
      return MO > 1 && DO >= MO
    }
    var yI = MO(9572);
    const iI = (0, HD.F)(UD.Condenser, UD.Condenser.fluidMade),
      YI = .05;
    class WI extends uI.e {}

    function fI(OO) {
      return SH(OO, "")
    }

    function NI(OO, DO, MO) {
      return OO(DO ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: MO
      })
    }

    function lI(OO, DO, MO, TO) {
      return MO <= YI && TO <= YI ? null : TO <= YI || MO <= YI ? NI(OO, DO, TO <= YI ? SH(MO, "+") : SH(TO, "\u2212")) : OO(DO ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: fI(MO),
        used: fI(TO)
      })
    }

    function dI(OO, DO) {
      return Math.min(100, 100 * OO / Math.max(1, DO))
    }

    function qI(OO) {
      let {
        stored: DO,
        cap: MO,
        netPerS: TO,
        rates: SO,
        cryo: HO
      } = OO;
      const {
        t: IO
      } = (0, zS.E)(), uO = function(OO, DO, MO, TO) {
        return MO <= 0 ? OO("buildAFactory2Game:waterNoStorage") : DO >= MO ? OO("buildAFactory2Game:powerFull") : TO > YI ? OO("buildAFactory2Game:powerFullIn", {
          time: uH(OO, (MO - DO) / TO)
        }) : TO < -.05 ? DO <= 0 ? OO("buildAFactory2Game:waterEmpty") : OO("buildAFactory2Game:powerEmptyIn", {
          time: uH(OO, DO / -TO)
        }) : OO("buildAFactory2Game:powerSteady")
      }(IO, DO, MO, TO), kO = MO > 0 && DO < MO && Math.abs(TO) <= YI, aO = IO(HO ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), QO = null !== SO ? `${SO} \xb7 ${uO}` : kO ? aO : `${aO} \xb7 ${uO}`;
      return (0, aH.jsxs)(aH.Fragment, {
        children: [(0, aH.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, aH.jsx)("div", {
            style: {
              width: `${dI(DO,MO)}%`
            }
          })
        }), (0, aH.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, aH.jsx)("span", {
            children: MO > 0 && IO("buildAFactory2Game:powerStored", {
              stored: (0, HD.Q)(DO),
              cap: (0, HD.Q)(MO)
            })
          }), (0, aH.jsx)("span", {
            className: aS()("Baf2WaterNet", {
              Draining: TO < -.05
            }),
            children: QO
          })]
        })]
      })
    }

    function hI(OO) {
      let {
        water: DO,
        at: MO,
        side: TO = null
      } = OO;
      const {
        t: SO
      } = (0, zS.E)(), HO = pI(), [IO, uO, kO] = DO;
      return (0, aH.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, aH.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, aH.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: SO(null === TO ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${TO}`)
          }), (0, aH.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              HO.send(HD.D, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [MO[0], MO[1], MO[2]],
                baf2WaterOpenCryo: "cryoOut" === TO
              })
            },
            children: SO("buildAFactory2Game:waterDetails")
          })]
        }), (0, aH.jsx)(qI, {
          stored: IO,
          cap: uO,
          netPerS: kO,
          rates: NI(SO, "cryoOut" === TO, SH(Math.abs(kO), kO < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === TO
        })]
      })
    }

    function rI(OO, DO) {
      var MO, TO, SO;
      const HO = !0 === DO.baf2WaterCryo,
        IO = null !== (MO = null === (TO = DO.baf2WaterMakers.find((OO => OO[0] === (HO ? HD.c : "Condenser")))) || void 0 === TO ? void 0 : TO[1]) && void 0 !== MO ? MO : 0,
        uO = [],
        kO = (DO, MO, TO) => {
          DO > 0 && uO.push(OO(1 === DO ? MO : TO, {
            count: String(DO)
          }))
        };
      return HO ? kO(IO, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : kO(IO, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), kO(null !== (SO = DO.baf2WaterPipes) && void 0 !== SO ? SO : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), kO(DO.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), uO.join(" \xb7 ")
    }

    function cI(OO, DO) {
      if (!0 === DO.baf2WaterCryo) return function(OO, DO) {
        const MO = UD[HD.c];
        switch (DO.baf2WaterThis) {
          case "pipe":
            return {
              text: OO("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: OO("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: OO("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: OO("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: OO("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: OO("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: OO("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var TO;
            const [SO, HO] = null !== (TO = DO.baf2WaterThisRates) && void 0 !== TO ? TO : [(0, HD.F)(MO, MO.cryoMade), (0, HD.F)(MO, MO.powerPerOp)];
            return !0 === DO.baf2WaterDriven ? {
              text: OO("buildAFactory2Game:cryoThisMixerDriven", {
                rate: fI(SO)
              }),
              bad: !1
            } : {
              text: OO("buildAFactory2Game:cryoThisMixer", {
                rate: fI(SO),
                power: fI(HO)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: OO("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(OO, DO);
      const MO = !0 === DO.baf2WaterDriven,
        TO = UD.Condenser;
      switch (DO.baf2WaterThis) {
        case "pipe":
          return {
            text: OO("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: OO("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: OO("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: OO("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: OO("buildAFactory2Game:waterThisTank", {
              tank: (0, HD.Q)(HD.s),
              cap: (0, HD.Q)(DO.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var SO;
          const [HO, IO] = null !== (SO = DO.baf2WaterThisRates) && void 0 !== SO ? SO : [iI, (0, HD.F)(TO, TO.powerPerOp)];
          return MO ? {
            text: OO("buildAFactory2Game:waterThisCondenserDriven", {
              rate: fI(HO)
            }),
            bad: !1
          } : {
            text: OO("buildAFactory2Game:waterThisCondenser", {
              rate: fI(HO),
              power: fI(IO)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: OO("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function JI(OO, DO) {
      const MO = DO.baf2WaterMakers.some((OO => !0 === OO[5]));
      if (!0 === DO.baf2WaterCryo) {
        const TO = DO.baf2WaterUsedPerS - DO.baf2WaterMadePerS,
          SO = MO || TO <= YI ? 0 : (0, HD.E)(TO);
        return 0 === SO ? null : SO > 1 ? OO("buildAFactory2Game:cryoNextMixers", {
          mixers: String(SO)
        }) : OO("buildAFactory2Game:cryoNextOne")
      }
      const TO = MO ? null : function(OO, DO) {
        const MO = DO - OO;
        return MO <= YI ? null : Math.ceil(MO / iI)
      }(DO.baf2WaterMadePerS, DO.baf2WaterUsedPerS);
      return null === TO ? null : TO > 1 ? OO("buildAFactory2Game:waterNextCondensers", {
        condensers: String(TO)
      }) : OO("buildAFactory2Game:waterNextOne")
    }

    function BI(OO) {
      let {
        item: DO,
        label: MO,
        note: TO,
        value: SO,
        dim: HO,
        bad: IO
      } = OO;
      return (0, aH.jsxs)("li", {
        className: aS()("Baf2WaterRow", {
          Dim: HO,
          Bad: IO
        }),
        children: [(0, aH.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, aH.jsx)(PS.e, {
            itemName: DO,
            amount: 0
          })
        }), (0, aH.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, aH.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: MO
          }), TO && (0, aH.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: TO
          })]
        }), (0, aH.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: SO
        })]
      })
    }

    function mI(OO) {
      return yI.l[OO] ? OO : "Reactor Port"
    }

    function FI(OO) {
      let {
        message: DO
      } = OO;
      const {
        t: MO
      } = (0, zS.E)(), TO = !0 === DO.baf2WaterCryo, SO = (OO, DO) => NI(MO, TO, SH(OO, DO));
      return (0, aH.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, aH.jsxs)("section", {
          children: [(0, aH.jsxs)("h3", {
            children: [MO("buildAFactory2Game:waterMakes"), (0, aH.jsx)("span", {
              children: SO(DO.baf2WaterMadePerS, "+")
            })]
          }), (0, aH.jsxs)("ul", {
            children: [0 === DO.baf2WaterMakers.length && (0, aH.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: MO(TO ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), DO.baf2WaterMakers.map((OO => {
              let [DO, TO, HO, IO, uO, kO] = OO;
              const aO = MO("buildAFactory2Game:powerRunning", {
                amount: String(HO)
              });
              let QO = uO > 0 ? MO("buildAFactory2Game:waterMakerPower", {
                running: aO,
                power: fI(uO)
              }) : aO;
              return kO && (QO = MO(0 === HO && IO <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, aH.jsx)(BI, {
                item: DO,
                label: `${(0,JS.f)(MO,DO)} \xd7${TO}`,
                note: QO,
                value: HO > 0 || kO && IO > 0 ? SO(IO, "+") : MO("buildAFactory2Game:powerIdle"),
                dim: 0 === HO && !kO,
                bad: kO
              }, DO)
            }))]
          })]
        }), (0, aH.jsxs)("section", {
          children: [(0, aH.jsxs)("h3", {
            children: [MO("buildAFactory2Game:waterUses"), (0, aH.jsx)("span", {
              children: SO(DO.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, aH.jsxs)("ul", {
            children: [0 === DO.baf2WaterUsers.length && (0, aH.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: MO(TO ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), DO.baf2WaterUsers.map((OO => {
              let [DO, TO, HO, IO] = OO;
              const uO = yI.l[DO] ? (0, JS.f)(MO, DO) : DO;
              return (0, aH.jsx)(BI, {
                item: mI(DO),
                label: TO > 1 ? `${uO} \xd7${TO}` : uO,
                note: IO ? MO("buildAFactory2Game:waterPortFirst") : void 0,
                value: HO > 0 ? SO(HO, "\u2212") : MO("buildAFactory2Game:powerIdle"),
                dim: 0 === HO
              }, DO)
            }))]
          })]
        })]
      })
    }

    function tI(OO) {
      var DO, MO, TO, SO, HO;
      let {
        store: IO,
        close: uO
      } = OO;
      const {
        t: kO
      } = (0, zS.E)(), aO = (0, uI.i)(IO), QO = null !== (DO = null === aO || void 0 === aO ? void 0 : aO.baf2WaterStored) && void 0 !== DO ? DO : 0, LO = null !== (MO = null === aO || void 0 === aO ? void 0 : aO.baf2WaterCap) && void 0 !== MO ? MO : 0, gO = null !== (TO = null === aO || void 0 === aO ? void 0 : aO.baf2WaterMadePerS) && void 0 !== TO ? TO : 0, zO = null !== (SO = null === aO || void 0 === aO ? void 0 : aO.baf2WaterUsedPerS) && void 0 !== SO ? SO : 0, EO = null !== (HO = null === aO || void 0 === aO ? void 0 : aO.baf2WaterNetPerS) && void 0 !== HO ? HO : gO - zO, PO = aO && cI(kO, aO), xO = aO && JI(kO, aO), XO = !0 === (null === aO || void 0 === aO ? void 0 : aO.baf2WaterCryo);
      return (0, aH.jsx)(HI.b, {
        close: uO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, aH.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, aH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aH.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== aO && LO <= 0 ? (0, aH.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, aH.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, aH.jsx)(PS.e, {
                  itemName: XO ? SM.g : HD.l,
                  amount: 0
                })
              }), (0, aH.jsxs)("div", {
                children: [(0, aH.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: kO(XO ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), aO && (0, aH.jsx)("p", {
                  children: rI(kO, aO)
                })]
              })]
            }), (0, aH.jsx)(II.k, {
              onClick: uO
            })]
          }), aO && PO && (0, aH.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, aH.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, aH.jsx)(qI, {
                stored: QO,
                cap: LO,
                netPerS: EO,
                cryo: XO,
                rates: lI(kO, XO, gO, zO)
              })
            }), (0, aH.jsx)("div", {
              className: aS()("Baf2WaterThis", {
                Bad: PO.bad
              }),
              children: PO.text
            }), aO.baf2WaterDriven && (0, aH.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, aH.jsx)(ES.b, {
                name: "bolt"
              }), kO(XO ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), xO && (0, aH.jsx)("p", {
              className: "Baf2WaterNext",
              children: xO
            }), (0, aH.jsx)(FI, {
              message: aO
            })]
          })]
        })
      })
    }

    function oI(OO) {
      let {
        requests: DO,
        children: MO
      } = OO;
      return (0, aH.jsx)(XI.Provider, {
        value: DO,
        children: (0, aH.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: OO => {
            OO.repeat && "Enter" === OO.key && (OO.preventDefault(), OO.stopPropagation())
          },
          children: MO
        })
      })
    }
    class vI {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(OO, DO) {
        const MO = this.get(OO);
        MO && null === DO.opLeftMs && null === DO.fuelLeftMs && DO.status === MO.status ? DO = {
          ...DO,
          opLeftMs: MO.opLeftMs,
          fuelLeftMs: MO.fuelLeftMs,
          burning: MO.burning
        } : this.updates++, this.pos = OO, this.view = DO;
        for (const TO of this.listeners) TO()
      }
      get(OO) {
        return null !== this.pos && this.pos[0] === OO[0] && this.pos[1] === OO[1] && this.pos[2] === OO[2] ? this.view : null
      }
      forget(OO) {
        null !== this.get(OO) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    }

    function VI(OO, DO, MO, TO) {
      return "noFuel" === DO && TO && !oD(UD[OO]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === DO && !0 === (null === MO || void 0 === MO ? void 0 : MO.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === DO && !0 === (null === MO || void 0 === MO ? void 0 : MO.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === DO && !0 === (null === MO || void 0 === MO ? void 0 : MO.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === DO && !0 === (null === MO || void 0 === MO ? void 0 : MO.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : bI(DO, MO) ? "buildAFactory2Game:machineStatus_noInputShort" : function(OO, DO) {
        const MO = UD[OO];
        if ("noFuel" === DO && void 0 !== MO.fuels) return oD(MO) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (MO.mobFarm && ("noInput" === DO || "badInput" === DO)) return `buildAFactory2Game:machineStatus_${DO}MobFarm`;
        if ("outputFull" === DO && (void 0 !== MO.table || MO.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === DO && lD(MO)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== MO.cryoMade && ("noInput" === DO || "noOutlet" === DO || "fluidFull" === DO)) return `buildAFactory2Game:machineStatus_${DO}Mixer`;
        return `buildAFactory2Game:machineStatus_${DO}`
      }(OO, DO)
    }

    function bI(OO, DO) {
      return "noInput" === OO && null !== DO && void 0 !== DO && DO.input && DO.inputShort ? {
        input: DO.input,
        short: DO.inputShort
      } : null
    }

    function GI(OO) {
      return QS(OO) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== OO.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function nI(OO) {
      const DO = (0, JO.Qd)(OO);
      return `Baf2Pane Baf2Pane${DO.charAt(0).toUpperCase()}${DO.slice(1)}`
    }

    function Ou(OO, DO) {
      const [MO, SO] = (0, TO.useState)((() => OO.get(DO)));
      return (0, TO.useEffect)((() => {
        SO(OO.get(DO));
        const MO = OO.subscribe((() => {
          SO(OO.get(DO))
        }));
        return () => {
          MO(), OO.forget(DO)
        }
      }), [OO, ...DO]), MO
    }

    function Du(OO, DO, MO, TO) {
      const SO = UD[OO],
        HO = DO && SO.couplable ? YD(SO, MO) : SO,
        IO = null !== TO && mD(HO) ? function(OO, DO) {
          var MO;
          return null !== (MO = null !== DO && mD(OO) ? bD[DO] : void 0) && void 0 !== MO ? MO : OO.opMs
        }(HO, GD(TO)) : HO.opMs;
      return IO === HO.opMs ? HO : {
        ...HO,
        opMs: IO
      }
    }

    function Mu(OO) {
      let {
        running: DO,
        opMs: MO,
        opLeftMs: TO,
        updateCount: SO
      } = OO;
      return (0, aH.jsx)("div", {
        className: aS()("Baf2MachineProgress", {
          Running: DO
        }),
        children: (0, aH.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: MO / 1e3 + "s",
            animationDelay: null === TO ? void 0 : (TO - MO) / 1e3 + "s"
          }
        }, SO)
      })
    }

    function Tu(OO) {
      let {
        running: DO,
        leftMs: MO,
        periodMs: TO,
        updateCount: SO
      } = OO;
      const {
        t: HO
      } = (0, zS.E)(), IO = Math.min(Math.max(null !== MO && void 0 !== MO ? MO : 0, 0), TO), uO = DO && IO > 0, kO = HO("buildAFactory2Game:machineBarFuel");
      return (0, aH.jsx)("div", {
        className: aS()("Baf2FuelBurn", {
          Draining: uO
        }),
        role: "img",
        title: kO,
        "aria-label": kO,
        children: (0, aH.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: uO ? {
            animationDuration: TO / 1e3 + "s",
            animationDelay: (IO - TO) / 1e3 + "s"
          } : {
            transform: `scaleY(${IO/TO})`
          }
        }, SO)
      })
    }

    function Su(OO, DO, MO) {
      let [TO, SO] = MO;
      const HO = 1 !== TO ? gS(DO) : null;
      return {
        amount: TO,
        have: SO,
        item: OO(HO || (0, JS.c)(DO))
      }
    }

    function Hu(OO) {
      return mD(OO) ? "buildAFactory2Game:machineBarMining" : FD(OO) ? "buildAFactory2Game:machineBarCutting" : void 0 !== OO.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Iu(OO) {
      var DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO, gO, zO, EO, PO, xO, XO, pO, wO;
      let {
        kind: CO,
        WM: ZO,
        store: KO,
        power: UO,
        renderSlot: sO
      } = OO;
      const {
        t: AO
      } = (0, zS.E)(), RO = Ou(KO, ZO), jO = UD[CO], eO = null !== (DO = null === RO || void 0 === RO ? void 0 : RO.coupled) && void 0 !== DO && DO, yO = null !== (MO = null === RO || void 0 === RO ? void 0 : RO.couplerLevel) && void 0 !== MO ? MO : 1, iO = Du(CO, eO, yO, null !== (TO = null === RO || void 0 === RO || null === (SO = RO.dug) || void 0 === SO ? void 0 : SO.item) && void 0 !== TO ? TO : null), YO = null !== (HO = null === RO || void 0 === RO ? void 0 : RO.status) && void 0 !== HO ? HO : null, WO = null !== (IO = null === RO || void 0 === RO ? void 0 : RO.power) && void 0 !== IO ? IO : null, fO = null !== (uO = null === RO || void 0 === RO ? void 0 : RO.opLeftMs) && void 0 !== uO ? uO : null, NO = null !== (kO = null === RO || void 0 === RO ? void 0 : RO.dug) && void 0 !== kO ? kO : null, lO = null !== NO && mD(jO) ? bD[null !== (aO = GD(NO.item)) && void 0 !== aO ? aO : ""] : void 0, dO = void 0 === lO ? null : 6e4 / lO, qO = null !== (QO = null === RO || void 0 === RO ? void 0 : RO.powerCap) && void 0 !== QO ? QO : 4e3, hO = null !== (LO = null === RO || void 0 === RO ? void 0 : RO.tier) && void 0 !== LO ? LO : null, rO = void 0 !== iO.powerMade, cO = null !== jO.fuelSlot ? sO(jO.fuelSlot) : null, JO = iD(jO), BO = !eO && !0 === (null === RO || void 0 === RO ? void 0 : RO.fuelFed), mO = !eO && !0 === (null === RO || void 0 === RO ? void 0 : RO.fuelFeeds), FO = null !== jO.fuelSlot && !eO, tO = null !== (gO = null === RO || void 0 === RO ? void 0 : RO.fuelLeftMs) && void 0 !== gO ? gO : null, oO = function(OO, DO, MO) {
        var TO;
        const SO = null === DO ? void 0 : vD[DO];
        return Math.max(null !== (TO = null !== SO && void 0 !== SO ? SO : MO) && void 0 !== TO ? TO : 0, OO.opMs)
      }(iO, null !== (zO = null === RO || void 0 === RO ? void 0 : RO.burning) && void 0 !== zO ? zO : null, tO), vO = null !== (EO = null === RO || void 0 === RO ? void 0 : RO.fuelKeep) && void 0 !== EO ? EO : null, VO = null === YO ? null : VI(CO, YO, RO, BO), bO = null === YO ? null : bI(YO, RO);
      return (0, aH.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, aH.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, aH.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: AO((0, JS.c)(CO))
          }), NO && (0, aH.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [AO("Tree Cutter" === CO ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, aH.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, aH.jsx)(PS.e, {
                itemName: NO.item,
                amount: 0
              })
            }), (0, aH.jsx)(xS.d, {
              text: NO.name
            })]
          }), null !== dO && (0, aH.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: AO("buildAFactory2Game:machineDigsFixed", {
              perMin: String(dO)
            })
          }), (null === RO || void 0 === RO ? void 0 : RO.field) && (0, aH.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, aH.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, aH.jsx)(PS.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), AO("buildAFactory2Game:machineField", {
              planted: String(RO.field[0]),
              ripe: String(RO.field[1])
            })]
          }), (0, aH.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, aH.jsxs)("div", {
              className: aS()("Baf2MachineColumn", {
                Baf2Burns: FO
              }),
              children: [null !== iO.inputSlot && (0, aH.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, aH.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: AO(GI(iO))
                }), sO(iO.inputSlot)]
              }), null !== jO.fuelSlot && !eO && (0, aH.jsxs)("div", {
                className: aS()("Baf2MachineSlot", {
                  Baf2FuelFed: BO
                }),
                children: [(0, aH.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [BO && (0, aH.jsx)(ES.b, {
                    name: "fire"
                  }), AO("buildAFactory2Game:machineFuel")]
                }), (0, aH.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, aH.jsx)(Tu, {
                    running: "running" === YO,
                    leftMs: tO,
                    periodMs: oO,
                    updateCount: KO.updateCount
                  }), cO]
                })]
              }), null !== jO.fuelSlot && eO && (0, aH.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, aH.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: AO("buildAFactory2Game:machineFuel")
                }), (0, aH.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: AO("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": AO("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, aH.jsx)(ES.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, aH.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, aH.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: AO(Hu(iO))
              }), (0, aH.jsx)(Mu, {
                running: "running" === YO,
                opMs: iO.opMs,
                opLeftMs: fO,
                updateCount: KO.updateCount
              })]
            }), iO.outputSlots.length > 0 && (0, aH.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, aH.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: AO("buildAFactory2Game:machineOutput")
              }), (0, aH.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: iO.outputSlots.map((OO => (0, aH.jsx)("div", {
                  children: sO(OO)
                }, OO)))
              })]
            }), null !== WO && rO && (0, aH.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, aH.jsx)("div", {
                style: {
                  height: 100 * WO / qO + "%"
                }
              })
            })]
          }), FO && null !== vO && (0, aH.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, aH.jsx)(ES.b, {
              name: "arrows-rotate"
            }), AO(FD(iO) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(vO)
            })]
          }), (BO || mO) && (0, aH.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, aH.jsx)(ES.b, {
              name: "fire"
            }), AO(BO ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), jO.couplable && (0, aH.jsx)(jI, {
            kind: CO,
            tier: hO,
            coupled: eO,
            level: yO,
            slot: JO === jO.fuelSlot ? cO : null !== JO ? sO(JO) : null
          }), null !== WO && !rO && !0 === (null === RO || void 0 === RO ? void 0 : RO.reactorPowered) && (0, aH.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: AO("buildAFactory2Game:machineReactorPowered")
          }), null !== WO && !rO && !0 !== (null === RO || void 0 === RO ? void 0 : RO.reactorPowered) && (0, aH.jsx)(zI, {
            stored: WO,
            cap: qO,
            rates: null !== (PO = null === RO || void 0 === RO ? void 0 : RO.powerRates) && void 0 !== PO ? PO : null
          }), (null === RO || void 0 === RO ? void 0 : RO.water) && (0, aH.jsx)(hI, {
            water: RO.water,
            at: ZO,
            side: RO.cryo ? "waterIn" : null
          }), (null === RO || void 0 === RO ? void 0 : RO.cryo) && (0, aH.jsx)(hI, {
            water: RO.cryo,
            at: ZO,
            side: "cryoOut"
          }), null !== RO && void 0 !== RO && RO.inertCoupler ? (0, aH.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: AO("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, JS.f)(AO, RO.inertCoupler)
            })
          }) : null !== VO && (0, aH.jsx)("div", {
            className: aS()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== YO
            }),
            children: AO(VO, bO ? Su(AO, bO.input, bO.short) : void 0)
          })]
        }), (0, aH.jsxs)("div", {
          className: aS()("Baf2MachineSide", {
            Baf2SynthSide: lD(jO)
          }),
          children: [lD(jO) && (0, aH.jsx)(AI, {
            WM: ZO,
            taught: null !== (xO = null === RO || void 0 === RO ? void 0 : RO.taught) && void 0 !== xO ? xO : null
          }, ZO.join(",")), rO && (0, aH.jsx)(PI, {
            kind: CO,
            def: iO,
            WM: ZO,
            power: UO,
            stored: null !== WO && void 0 !== WO ? WO : 0,
            cap: qO
          }), GO(jO) && (0, aH.jsx)(KI, {
            WM: ZO,
            input: null !== (XO = null === RO || void 0 === RO ? void 0 : RO.input) && void 0 !== XO ? XO : null,
            drops: null !== (pO = null === RO || void 0 === RO ? void 0 : RO.farm) && void 0 !== pO ? pO : null,
            seconds: String(iO.opMs / 1e3)
          }), !rO && !GO(jO) && !lD(jO) && (0, aH.jsx)(rH, {
            kind: CO,
            def: iO,
            input: null !== (wO = null === RO || void 0 === RO ? void 0 : RO.input) && void 0 !== wO ? wO : null,
            tier: null !== hO && void 0 !== hO ? hO : 1,
            noSeeds: !0 === (null === RO || void 0 === RO ? void 0 : RO.noSeeds),
            doubleRelay: !0 === (null === RO || void 0 === RO ? void 0 : RO.doubleRelay)
          })]
        })]
      })
    }

    function uu(OO, DO, MO, TO) {
      var SO;
      const HO = UD[OO],
        IO = [HO.inputSlot, HO.fuelSlot, ...null !== (SO = HO.inputSlots) && void 0 !== SO ? SO : []].filter((OO => null !== OO));
      return {
        render: SO => {
          let {
            WM: HO,
            renderSlot: IO
          } = SO;
          return (0, aH.jsx)(oI, {
            requests: TO,
            children: (0, aH.jsx)(Iu, {
              kind: OO,
              WM: HO,
              store: DO,
              power: MO,
              renderSlot: IO
            })
          })
        },
        quickMoveRange: IO.length > 0 ? [Math.min(...IO), Math.max(...IO) + 1] : [0, 0],
        className: nI(OO)
      }
    }
    const ku = "Assembler";

    function au(OO) {
      var DO, MO, TO, SO, HO, IO, uO, kO, aO;
      let {
        WM: QO,
        store: LO,
        renderSlot: gO
      } = OO;
      const {
        t: zO
      } = (0, zS.E)(), EO = Ou(LO, QO), PO = null !== (DO = null === EO || void 0 === EO ? void 0 : EO.tier) && void 0 !== DO ? DO : 1, xO = null !== (MO = null === EO || void 0 === EO ? void 0 : EO.taught) && void 0 !== MO ? MO : null, XO = rD(ku, {
        coupled: !1,
        taught: xO
      }), pO = null !== (TO = XO.bench) && void 0 !== TO ? TO : null, wO = null !== (SO = null === EO || void 0 === EO ? void 0 : EO.status) && void 0 !== SO ? SO : null, CO = null !== (HO = null === EO || void 0 === EO ? void 0 : EO.power) && void 0 !== HO ? HO : null, ZO = null !== (IO = null === EO || void 0 === EO ? void 0 : EO.powerCap) && void 0 !== IO ? IO : 4e3;
      return (0, aH.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, aH.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, aH.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: zO((0, JS.c)(ku))
          }), pO && (0, aH.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [zO("buildAFactory2Game:benchMakes"), (0, aH.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, aH.jsx)(PS.e, {
                itemName: pO.output,
                amount: 0
              })
            }), (null === EO || void 0 === EO ? void 0 : EO.taughtName) && (0, aH.jsx)(xS.d, {
              text: EO.taughtName
            }), pO.outputAmount > 1 && (0, aH.jsxs)("span", {
              children: ["\xd7", pO.outputAmount]
            })]
          }), !pO && (0, aH.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: zO("buildAFactory2Game:benchTeachHint")
          }), (0, aH.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, aH.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (uO = XO.inputSlots) && void 0 !== uO ? uO : []).map(((OO, DO) => {
                const MO = null === pO || void 0 === pO ? void 0 : pO.inputs[DO];
                return (0, aH.jsxs)("div", {
                  className: aS()("Baf2BenchInput", {
                    Spare: !MO
                  }),
                  children: [(0, aH.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [gO(OO), MO && (0, aH.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, aH.jsx)(PS.e, {
                        itemName: MO.item,
                        amount: 0
                      })
                    })]
                  }), (0, aH.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: MO ? `\xd7${MO.amount}` : "\xa0"
                  })]
                }, OO)
              }))
            }), (0, aH.jsx)(Mu, {
              running: "running" === wO,
              opMs: XO.opMs,
              opLeftMs: null !== (kO = null === EO || void 0 === EO ? void 0 : EO.opLeftMs) && void 0 !== kO ? kO : null,
              updateCount: LO.updateCount
            }), (0, aH.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, aH.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: zO("buildAFactory2Game:machineOutput")
              }), (0, aH.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: XO.outputSlots.map((OO => (0, aH.jsx)("div", {
                  children: gO(OO)
                }, OO)))
              })]
            })]
          }), null !== CO && (0, aH.jsx)(zI, {
            stored: CO,
            cap: ZO,
            rates: null !== (aO = null === EO || void 0 === EO ? void 0 : EO.powerRates) && void 0 !== aO ? aO : null
          }), null !== wO && (0, aH.jsx)("div", {
            className: aS()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== wO
            }),
            children: zO(VI(ku, wO, EO, !1))
          }), pO && pO.inputs.length > 1 && (0, aH.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: zO("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, aH.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, aH.jsx)(JH, {
            taught: xO,
            tier: PO
          }), pO && (0, aH.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: zO("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function Qu(OO) {
      var DO;
      const MO = null !== (DO = UD[ku].inputSlots) && void 0 !== DO ? DO : [];
      return {
        render: DO => {
          let {
            WM: MO,
            renderSlot: TO
          } = DO;
          return (0, aH.jsx)(au, {
            WM: MO,
            store: OO,
            renderSlot: TO
          })
        },
        quickMoveRange: [Math.min(...MO), Math.max(...MO) + 1],
        className: nI(ku)
      }
    }
    var Lu = MO(96),
      gu = MO(1410),
      zu = MO(3911);
    const Eu = 600,
      Pu = .5,
      xu = 4,
      Xu = 1200,
      pu = 140,
      wu = 100,
      Cu = 32,
      Zu = 16,
      Ku = 100.5,
      Uu = 90,
      su = 1.5,
      Au = 50;

    function Ru(OO) {
      switch (CM(OO)) {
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
    const ju = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function eu(OO) {
      const DO = Math.ceil(60 * OO / wu);
      return {
        fuel: Math.max(Cu, DO),
        waste: Math.max(Zu, DO)
      }
    }

    function yu(OO, DO, MO) {
      const [TO, SO, HO] = [OO - 2, DO - 2, MO - 2];
      return 2 * (TO * SO + SO * HO + HO * TO) * pu
    }

    function iu(OO, DO, MO) {
      return Math.max(0, OO - 2) * Math.max(0, DO - 2) * Math.max(0, MO - 2)
    }

    function Yu(OO, DO) {
      const [MO, TO, SO] = OO, HO = MO * TO * SO, IO = new Float32Array(HO);
      let uO = 0,
        kO = 0,
        aO = 0,
        QO = 0,
        LO = 0;
      const gO = (OO, HO, IO) => OO < 0 || OO >= MO || HO < 0 || HO >= TO || IO < 0 || IO >= SO ? 0 : DO[(HO * SO + IO) * MO + OO];
      for (let xO = 0; xO < TO; xO++)
        for (let OO = 0; OO < SO; OO++)
          for (let TO = 0; TO < MO; TO++) {
            const HO = (xO * SO + OO) * MO + TO,
              zO = DO[HO];
            if (1 === zO) {
              uO++;
              let DO = 0;
              for (const [MO, SO, HO] of ju) {
                const IO = gO(TO + MO, xO + SO, OO + HO);
                1 !== IO && 2 !== IO || DO++
              }
              IO[HO] = Eu * (1 + Pu * Math.min(DO, xu)), QO += IO[HO]
            } else if (2 === zO) kO++;
            else if (3 === zO) {
              aO++;
              ju.some((DO => {
                let [MO, SO, HO] = DO;
                return 1 === gO(TO + MO, xO + SO, OO + HO)
              })) && (LO += Xu)
            }
          }
      const zO = yu(MO + 2, TO + 2, SO + 2),
        EO = Math.min(QO, LO, zO),
        PO = uO > 0 ? QO * wu / uO : 0;
      return {
        rods: uO,
        graphite: kO,
        channels: aO,
        fuelHeat: QO,
        cooling: LO,
        size: zO,
        max: EO,
        vol: HO,
        powerPerUnit: PO,
        pelletsPerMin: PO > 0 ? EO / PO * 60 : 0,
        waterPerS: EO * HD.q,
        rodHeat: IO
      }
    }
    const Wu = 0,
      fu = 1,
      Nu = 6,
      lu = 7,
      du = 8;

    function qu(OO, DO) {
      const [MO, TO, SO] = OO, HO = new Uint8Array(MO * TO * SO), IO = (OO, HO, IO) => OO < 0 || OO >= MO || HO < 0 || HO >= TO || IO < 0 || IO >= SO ? 0 : DO[(HO * SO + IO) * MO + OO];
      for (let uO = 0; uO < TO; uO++)
        for (let OO = 0; OO < SO; OO++)
          for (let TO = 0; TO < MO; TO++) {
            const kO = (uO * SO + OO) * MO + TO,
              aO = DO[kO];
            if (1 === aO) {
              let DO = 0;
              for (const [MO, SO, HO] of ju) {
                const kO = IO(TO + MO, uO + SO, OO + HO);
                DO += 1 === kO || 2 === kO ? 1 : 0
              }
              HO[kO] = fu + Math.min(DO, xu)
            } else if (3 === aO) {
              const DO = ju.some((DO => {
                let [MO, SO, HO] = DO;
                return 1 === IO(TO + MO, uO + SO, OO + HO)
              }));
              HO[kO] = DO ? Nu : lu
            } else 2 === aO && (HO[kO] = du)
          }
      return HO
    }

    function hu(OO) {
      return OO.fuelHeat <= OO.cooling && OO.fuelHeat <= OO.size ? "fuel" : OO.cooling <= OO.size ? "cooling" : "size"
    }
    const ru = Uu;

    function cu(OO, DO, MO) {
      return Math.round(OO * DO * MO * 25e3 * (1 + .25 * (Math.min(OO, DO, MO) - 2)))
    }

    function Ju(OO) {
      return Math.max(0, Math.min(HD.e, OO))
    }

    function Bu(OO, DO, MO) {
      const TO = DO * Ju(MO);
      return OO <= 0 ? 0 : TO > 0 ? Math.min(200, 100 * OO / TO) : 200
    }

    function mu(OO, DO) {
      const MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? su : 1;
      return Math.min(OO.fuelHeat * MO, OO.cooling * Ju(DO), OO.size * MO)
    }

    function Fu(OO) {
      return 2 + OO / 10
    }
    const tu = "buildAFactory2Game:";

    function ou(OO) {
      var DO;
      return null !== (DO = OO.baf2RxMood) && void 0 !== DO ? DO : function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const MO = [
          ["calm", 50],
          ["warm", ru],
          ["hot", Ku]
        ];
        for (const [TO, SO] of MO)
          if (OO < SO + (TO === DO ? 3 : 0)) return TO;
        return "alarm"
      }(OO.baf2RxHeat)
    }
    const vu = 120;

    function Vu(OO) {
      const DO = OO.baf2RxState;
      if ("running" === DO && OO.baf2RxHeat > Ku) return {
        label: `${tu}rxState_tooHot`,
        tone: "bad",
        fix: `${tu}rxFix_tooHot`
      };
      switch (DO) {
        case "running":
          return {
            label: `${tu}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${tu}rxState_idle`, tone: "off", fix: `${tu}rxFix_idle`
          };
        case "scram":
          return {
            label: `${tu}rxState_scram`, tone: "off", fix: OO.baf2RxHeat < Au ? `${tu}rxFix_scramCool` : `${tu}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${tu}rxState_${DO}`, tone: "off", fix: `${tu}rxFix_${DO}`
          };
        case "melted":
          return {
            label: `${tu}rxState_melted`, tone: "bad", fix: `${tu}rxFix_melted`
          };
        default:
          return {
            label: `${tu}rxState_${DO}`, tone: "warn", fix: `${tu}rxFix_${DO}`
          }
      }
    }

    function bu(OO) {
      const [DO, MO, TO] = OO.baf2RxStats;
      return {
        fuelHeat: DO,
        cooling: MO * (OO.baf2RxCryo ? Math.max(1, Ju(OO.baf2RxWater / 100)) : 1),
        size: TO
      }
    }

    function Gu(OO) {
      var DO;
      const MO = "idle" === OO.baf2RxState || "running" === OO.baf2RxState && OO.baf2RxHeat <= Ku || "scram" === OO.baf2RxState && OO.baf2RxHeat < Au;
      if (0 === (OO.baf2RxFlags & cO) || !OO.baf2RxFormed || !MO) return null;
      const {
        fuelHeat: TO,
        cooling: SO,
        size: HO
      } = bu(OO), IO = Math.min(TO, SO, HO), uO = hu({
        fuelHeat: TO,
        cooling: SO,
        size: HO
      }), kO = "cooling" === uO && !0 === OO.baf2RxCryoOpen && !OO.baf2RxCryo, aO = null !== (DO = OO.baf2RxCells) && void 0 !== DO ? DO : "", QO = ("fuel" === uO || "cooling" === uO && !0 === OO.baf2RxCryo) && aO.length > 0 && !aO.includes(String(0)), LO = kO ? "Cryo" : "scram" === OO.baf2RxState ? "Off" : "";
      return IO < 12e3 ? {
        key: `${tu}rxGrow_${QO?"full":uO}${LO}`,
        amount: IO
      } : null
    }

    function nu(OO, DO) {
      return OO[0] === DO[0] && OO[1] === DO[1] && OO[2] === DO[2]
    }

    function Ok(OO) {
      return [...OO].sort(((OO, DO) => Number(DO[2] < DO[1]) - Number(OO[2] < OO[1])))
    }

    function Dk(OO, DO) {
      return DO.some((DO => {
        let [MO, TO] = DO;
        return !(TO <= 0) && ["edge", "cap", "wall", "inside"].some((DO => MO === vM(OO, DO)))
      }))
    }

    function Mk(OO, DO, MO) {
      const TO = OO.baf2RxFuel - OO.baf2RxPu > 0 ? MO : 0;
      return {
        full: OO.baf2RxWaste > DO - 3,
        fullInS: TO > 0 ? Math.max(0, DO - OO.baf2RxWaste) / TO : null
      }
    }
    const Tk = {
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

    function Sk(OO) {
      return Hk[OO]
    }
    const Hk = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function Ik(OO) {
      let [DO, MO, TO] = OO;
      return Math.ceil(yu(DO, MO, TO) * HD.q)
    }

    function uk(OO, DO) {
      return "battery" === OO ? DO[0] * DO[1] * DO[2] : function(OO) {
        let [DO, MO, TO] = OO;
        return DO * MO * TO - Math.max(0, DO - 2) * Math.max(0, MO - 2) * Math.max(0, TO - 2)
      }(DO) - 1
    }

    function kk(OO) {
      const DO = Math.max(0, OO);
      if (DO < 10) return String(Math.round(10 * DO) / 10);
      if (DO < 1e4) return Math.round(DO).toLocaleString("en-US");
      if (DO < 1e6) return `${DO<1e5?(Math.floor(DO/100)/10).toFixed(1):Math.floor(DO/1e3)}k`;
      const MO = DO / 1e6;
      return `${MO<10?(Math.floor(100*MO)/100).toFixed(2):MO<100?(Math.floor(10*MO)/10).toFixed(1):Math.floor(MO)}M`
    }

    function ak(OO) {
      return OO <= 0 ? "0" : OO >= 10 ? String(Math.round(OO)) : OO.toFixed(OO >= 1 ? 1 : 2)
    }

    function Qk(OO) {
      const DO = cM(OO, 0),
        MO = cM(OO, dM(OO) - 1);
      return {
        lo: [Math.min(DO[0], MO[0]), Math.min(DO[1], MO[1]), Math.min(DO[2], MO[2])],
        hi: [Math.max(DO[0], MO[0]) + 1, Math.max(DO[1], MO[1]) + 1, Math.max(DO[2], MO[2]) + 1]
      }
    }
    const Lk = "buildAFactory2Game:",
      gk = [`${Lk}colNorth`, `${Lk}colEast`, `${Lk}colSouth`, `${Lk}colWest`];

    function zk(OO) {
      return function(OO) {
        if (!Number.isFinite(OO)) return "";
        const DO = Math.max(1, Math.round(OO));
        if (DO < 60) return `${DO}s`;
        const MO = DO % 60;
        return 0 === MO ? DO / 60 + "m" : `${Math.floor(DO/60)}m ${MO}s`
      }(function(OO) {
        const DO = VM.FOCUS_BY_LASERS[Math.max(0, Math.min(4, OO))];
        return DO > 0 ? VM.NOVA_FOCUS / DO : 1 / 0
      }(OO))
    }

    function Ek(OO) {
      const DO = Math.abs(Math.round(OO));
      return DO < 1e3 ? Math.round(OO).toLocaleString("en-US") : DO < 1e6 ? `${DO<1e5?(OO/1e3).toFixed(1).replace(/\.0$/,""):Math.round(OO/1e3)}k` : `${(OO/1e6).toFixed(DO<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Pk(OO, DO, MO) {
      if (MT(DO) >= 0) {
        const DO = function(OO, DO) {
          return OO.find((OO => {
            let {
              focus: MO
            } = OO;
            return MO[0] === DO[0] && MO[2] === DO[2] && (DO[1] === MO[1] || DO[1] === MO[1] - 1)
          }))
        }(OO, MO);
        if (!DO) return null;
        const SO = function(OO) {
          let DO = 0,
            MO = 0;
          for (let TO = 0; TO < 4; TO++) DO += OO.laser[TO] ? 1 : 0, MO += OO.live[TO] ? 1 : 0;
          return {
            lasers: DO,
            live: MO,
            focusPerS: VM.FOCUS_BY_LASERS[MO],
            drawPerS: VM.LASER_DRAW * MO
          }
        }({
          laser: DO.lasers,
          live: DO.live
        });
        if (0 === SO.lasers || "noLasers" === DO.state) return {
          key: `${Lk}lookColNoLasers`
        };
        if (0 === SO.live) return {
          key: `${Lk}lookColOff_blocked`
        };
        if (!(DO.on && SO.live > 0) && ("running" !== (TO = DO.state) && "slowed" !== TO)) return {
          key: `${Lk}lookColOff_${DO.state}`
        };
        if (SO.live < SO.lasers) return {
          key: `${Lk}lookColLasersSome`,
          params: {
            lasers: String(SO.lasers),
            live: String(SO.live)
          }
        };
        const HO = DO.open.filter(Boolean).length;
        return HO < 4 ? {
          key: `${Lk}lookColLasersSpots`,
          params: {
            live: String(SO.live),
            spots: String(HO),
            time: zk(SO.live)
          }
        } : {
          key: `${Lk}lookColLasers`,
          params: {
            live: String(SO.live),
            time: zk(SO.live)
          }
        }
      }
      var TO;
      if (!TT(DO)) return null;
      const SO = function(OO, DO) {
        for (const MO of OO) {
          const OO = uT(MO.focus, [DO[0], DO[1], DO[2]]);
          if (OO && OO.KQ === VM.LASER_D && MO.lasers[OO.dir]) return {
            entry: MO,
            dir: OO.dir
          }
        }
        return null
      }(OO, MO);
      if (!SO) return {
        key: `${Lk}lookLaserNoCollider`
      };
      const {
        entry: HO,
        dir: IO
      } = SO;
      return HO.open[IO] ? HO.live[IO] ? {
        key: HO.on ? `${Lk}lookLaserFiring` : `${Lk}lookLaserReady`
      } : {
        key: `${Lk}lookLaserBlocked`
      } : {
        key: `${Lk}lookLaserClosed`
      }
    }

    function xk(OO, DO) {
      const MO = [];
      for (let TO = 1; TO < VM.LASER_D; TO++) OO & 1 << DO * (VM.LASER_D - 1) + TO - 1 && MO.push(TO);
      return MO
    }
    const Xk = {
      firing: `${Lk}colSlotFiring`,
      ready: `${Lk}colSlotReady`,
      blocked: `${Lk}colSlotBlocked`,
      empty: `${Lk}colSlotEmpty`,
      closed: `${Lk}colSlotClosed`
    };

    function pk(OO, DO, MO, TO) {
      let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const HO = aD(OO),
        IO = aD(DO),
        uO = aD(MO),
        kO = uO.filter(Boolean).length,
        aO = HO.filter(Boolean).length,
        QO = [0, 1, 2, 3].map((OO => IO[OO] ? HO[OO] ? uO[OO] ? TO ? "firing" : "ready" : "blocked" : (OO => xk(SO, OO).length > 0)(OO) ? "blocked" : "empty" : "closed")),
        LO = QO.indexOf("blocked"),
        gO = LO < 0 && aO > 0 ? QO.indexOf("empty") : -1;
      return QO.map(((OO, DO) => {
        const MO = DO === LO ? {
          key: `${Lk}colSlotClear`
        } : DO === gO ? {
          key: `${Lk}colSlotAdd`,
          params: {
            time: zk(Math.min(4, kO + 1))
          }
        } : null;
        return {
          dir: DO,
          tone: OO,
          title: {
            key: "blocked" !== OO || HO[DO] ? Xk[OO] : `${Lk}colSlotGap`,
            keys: {
              dir: gk[DO]
            }
          },
          hint: MO
        }
      }))
    }

    function wk(OO) {
      var DO;
      return "noPower" === OO.baf2ColState && OO.baf2ColRxState ? Vu({
        baf2RxState: OO.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (DO = OO.baf2ColRxHeat) && void 0 !== DO ? DO : 0
      }) : null
    }

    function Ck(OO) {
      const DO = aD(OO.baf2ColSpots).filter(Boolean).length,
        MO = aD(OO.baf2ColLive);
      let TO = 0,
        SO = 0;
      return aD(OO.baf2ColLasers).forEach(((OO, DO) => {
        OO && (TO++, SO += MO[DO] ? 0 : 1)
      })), SO > 0 ? {
        key: `${Lk}colSubSome`,
        params: {
          blocked: String(SO),
          lasers: String(TO)
        }
      } : DO < 4 ? {
        key: `${Lk}colSubSpots`,
        params: {
          lasers: String(TO),
          spots: String(DO)
        }
      } : {
        key: `${Lk}colSub`,
        params: {
          lasers: String(TO)
        }
      }
    }

    function Zk(OO) {
      const DO = wk(OO);
      if ("idle" === OO.baf2ColRxState && DO) return {
        key: `${Lk}colState_noPowerIdle`
      };
      if (DO) return {
        key: `${Lk}colState_noPowerReactor`,
        keys: {
          state: DO.label
        }
      };
      if ("noInput" !== OO.baf2ColState) return {
        key: `${Lk}colState_${OO.baf2ColState}`
      };
      const MO = String(Math.max(0, VM.NOVA_SA - OO.baf2ColSa)),
        TO = String(Math.max(0, VM.NOVA_GD - OO.baf2ColGd));
      return "0" !== MO && "0" !== TO ? {
        key: `${Lk}colState_noInput`,
        params: {
          sa: MO,
          gd: TO
        }
      } : "0" !== MO ? {
        key: `${Lk}colState_noStarAlloy`,
        params: {
          sa: MO
        }
      } : "0" !== TO ? {
        key: `${Lk}colState_noGlowDust`,
        params: {
          gd: TO
        }
      } : {
        key: `${Lk}colState_running`
      }
    }

    function Kk(OO) {
      return OO.baf2ColP < 0 ? `${Lk}colNext` : function(OO) {
        const DO = OO.baf2ColState;
        return OO.baf2ColP >= 0 && ("blocked" === DO || "noLasers" === DO || "noPower" === DO)
      }(OO) ? `${Lk}colStalled` : null === Uk(OO) ? `${Lk}colMaking` : `${Lk}colNovaIn`
    }

    function Uk(OO) {
      if (OO.baf2ColP < 0 || OO.baf2ColWant <= 0) return null;
      const DO = OO.baf2ColFocusPerS * Math.min(1, OO.baf2ColDraw / OO.baf2ColWant);
      return DO > 0 ? Math.max(0, VM.NOVA_FOCUS - OO.baf2ColP) / DO : null
    }

    function sk(OO, DO) {
      const MO = [];
      for (let TO = 1; TO <= 3; TO++) {
        const SO = [OO[0], OO[1] - TO, OO[2]];
        if (!DO(SO)) return MO;
        MO.push(SO)
      }
      return []
    }

    function Ak(OO, DO) {
      const MO = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let TO = 0; TO < 4; TO++) {
        const SO = TO,
          HO = IT(OO.focus, SO, VM.LASER_D);
        if (OO.lasers[TO] || !OO.open[TO] || !DO(HO)) continue;
        const IO = [];
        for (let MO = 1; MO < VM.LASER_D; MO++) {
          const TO = IT(OO.focus, SO, MO);
          DO(TO) || IO.push(TO)
        }
        MO.supports.push(...sk(HO, DO)), 0 === IO.length ? MO.free.push(HO) : (MO.blocked.push(HO), MO.gaps.push(...IO))
      }
      return MO
    }
    const Rk = VM.LASER_D - .25,
      jk = 4,
      ek = 2,
      yk = 16;
    const ik = {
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
        blendMode: zu.h.Standard,
        soft: !0
      },
      Yk = {
        green: ik,
        pink: {
          ...ik,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function Wk(OO, DO) {
      const MO = {
        ...DO.params
      };
      for (const [SO, HO] of Object.entries(null !== (TO = DO.keys) && void 0 !== TO ? TO : {})) {
        var TO;
        MO[SO] = OO(HO)
      }
      return MO
    }
    const fk = "buildAFactory2Game:",
      Nk = 2 * VM.LASER_D + 1,
      lk = VM.LASER_D;

    function dk(OO) {
      return OO(`${fk}colFocusTip`, {
        need: Ek(VM.NOVA_FOCUS)
      })
    }

    function qk(OO, DO) {
      return OO(DO.key, Wk(OO, DO))
    }

    function hk(OO) {
      const DO = OO.getStatus();
      return {
        status: DO,
        entry: DO ? OO.entryAtRoot(DO.baf2ColAt) : void 0
      }
    }

    function rk(OO, DO) {
      return {
        left: 100 * (lk + OO) / Nk + "%",
        top: 100 * (lk + DO) / Nk + "%"
      }
    }

    function ck(OO) {
      let {
        status: DO,
        entry: MO
      } = OO;
      const TO = aD(DO.baf2ColLasers),
        SO = aD(DO.baf2ColSpots),
        HO = aD(DO.baf2ColLive),
        IO = !0 === (null === MO || void 0 === MO ? void 0 : MO.on),
        uO = VM.LASER_D,
        kO = [];
      for (let zO = 0; zO < 4; zO++) {
        const [OO, , DO] = HT[zO];
        if (HO[zO]) {
          const MO = 100 * (uO - 1) / Nk,
            TO = OO + DO > 0 ? 100 * (lk + 1) / Nk : 100 * (lk - (uO - 1)) / Nk,
            SO = 100 * (lk + .35) / Nk,
            HO = 30 / Nk,
            aO = 0 !== OO ? {
              left: `${TO}%`,
              width: `${MO}%`,
              top: `${SO}%`,
              height: `${HO}%`
            } : {
              top: `${TO}%`,
              height: `${MO}%`,
              left: `${SO}%`,
              width: `${HO}%`
            };
          kO.push((0, aH.jsx)("i", {
            className: aS()("Baf2ColDiagramBeam", {
              Off: !IO
            }),
            style: aO
          }, `beam${zO}`))
        }
        const MO = TO[zO] ? "Baf2ColDiagramLaser" : SO[zO] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        kO.push((0, aH.jsx)("i", {
          className: MO,
          style: rk(OO * uO, DO * uO)
        }, `spot${zO}`))
      }
      for (let zO = 0; zO < 4; zO++) {
        if (TO[zO] || !SO[zO]) continue;
        const [OO, , MO] = HT[zO];
        for (const TO of xk(null !== (aO = DO.baf2ColGaps) && void 0 !== aO ? aO : 0, zO)) {
          var aO;
          kO.push((0, aH.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: rk(OO * TO, MO * TO)
          }, `gap${zO},${TO}`))
        }
      }
      for (const [zO, , EO] of null !== (QO = null === MO || void 0 === MO ? void 0 : MO.blockers) && void 0 !== QO ? QO : []) {
        var QO, LO, gO;
        const OO = zO - (null !== (LO = null === MO || void 0 === MO ? void 0 : MO.focus[0]) && void 0 !== LO ? LO : 0),
          DO = EO - (null !== (gO = null === MO || void 0 === MO ? void 0 : MO.focus[2]) && void 0 !== gO ? gO : 0);
        kO.push((0, aH.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: rk(OO, DO)
        }, `block${OO},${DO}`))
      }
      return (0, aH.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [kO, (0, aH.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function Jk(OO) {
      let {
        status: DO
      } = OO;
      const {
        t: MO
      } = (0, zS.E)(), TO = aD(DO.baf2ColLive).filter(Boolean).length;
      return (0, aH.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, aH.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: dk(MO),
          children: MO(`${fk}colLadder`)
        }), (0, aH.jsx)("ul", {
          children: [1, 2, 3, 4].map((OO => (0, aH.jsx)("li", {
            className: aS()({
              On: OO === TO
            }),
            children: MO(`${fk}colLadderChip`, {
              lasers: String(OO),
              time: zk(OO)
            })
          }, OO)))
        })]
      })
    }

    function Bk(OO) {
      let {
        item: DO,
        held: MO,
        need: TO,
        cap: SO
      } = OO;
      const {
        t: HO
      } = (0, zS.E)(), IO = Math.min(MO, TO);
      return (0, aH.jsxs)("li", {
        className: aS()("Baf2ColTile", {
          Short: MO < TO
        }),
        children: [(0, aH.jsx)(mk, {
          item: DO
        }), (0, aH.jsx)("b", {
          className: "Baf2ColTileValue",
          children: HO(`${fk}colOutOf`, {
            amount: String(IO),
            cap: String(TO)
          })
        }), (0, aH.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, aH.jsx)("i", {
            style: {
              width: 100 * IO / TO + "%"
            }
          })
        }), MO > TO && (0, aH.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: HO(`${fk}colIntakeHeld`, {
            amount: String(MO),
            cap: String(SO)
          })
        })]
      })
    }

    function mk(OO) {
      let {
        item: DO
      } = OO;
      const {
        t: MO
      } = (0, zS.E)();
      return (0, aH.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, aH.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, aH.jsx)(PS.e, {
            itemName: DO,
            amount: 0
          })
        }), (0, aH.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, JS.f)(MO, DO)
        })]
      })
    }

    function Fk(OO) {
      switch (OO.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function tk(OO) {
      var DO, MO, SO;
      let {
        store: HO,
        close: IO
      } = OO;
      const {
        t: uO
      } = (0, zS.E)(), kO = pI(), {
        status: aO,
        entry: QO
      } = function(OO) {
        const [DO, MO] = (0, TO.useState)((() => hk(OO)));
        return (0, TO.useEffect)((() => (MO(hk(OO)), OO.subscribe((() => {
          MO(hk(OO))
        })))), [OO]), DO
      }(HO), [LO, gO] = (0, TO.useState)(null), zO = null === aO || void 0 === aO ? void 0 : aO.baf2ColHold;
      (0, TO.useEffect)((() => {
        gO(null)
      }), [zO]);
      const EO = (0, TO.useRef)({
          p: -1,
          n: 0
        }),
        PO = null !== (DO = null === aO || void 0 === aO ? void 0 : aO.baf2ColP) && void 0 !== DO ? DO : -1;
      PO < EO.current.p && EO.current.n++, EO.current.p = PO;
      const xO = (0, TO.useRef)(null),
        [XO] = (0, TO.useState)((() => {
          return (OO = HO.heldAtOpen()) === nM || OO === OT ? {
            key: `${Lk}colBeltItIn`,
            item: OO
          } : null;
          var OO
        }));
      if (!aO) return null;
      const pO = aO.baf2ColMember,
        wO = aO.baf2ColP >= 0,
        CO = function(OO, DO) {
          if (OO.baf2ColP >= 0 && OO.baf2ColDraw > 0) {
            const DO = OO.baf2ColWant > 0 ? Math.min(1, OO.baf2ColDraw / OO.baf2ColWant) : 0;
            return {
              focus: OO.baf2ColFocusPerS * DO,
              draw: OO.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === OO.baf2ColState && DO && DO.draw > 0 ? {
            ...DO,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(aO, xO.current);
      xO.current = CO.draw > 0 ? CO : null;
      const ZO = "slowed" === aO.baf2ColState || "noPower" === aO.baf2ColState,
        KO = Uk(aO),
        UO = null !== LO && void 0 !== LO ? LO : aO.baf2ColHold,
        sO = function(OO) {
          var DO, MO;
          return "idle" === OO.baf2ColRxState ? null : null !== (DO = null === (MO = wk(OO)) || void 0 === MO ? void 0 : MO.fix) && void 0 !== DO ? DO : null
        }(aO),
        AO = null === sO && null === XO ? function(OO) {
          var DO;
          const MO = OO.baf2ColSentTo;
          if (!MO) return null;
          const TO = null !== (DO = OO.baf2ColSentHeld) && void 0 !== DO ? DO : null;
          return {
            key: null === TO ? `${Lk}colNovaSentToMachine` : `${Lk}colNovaSentTo`,
            target: MO,
            held: TO
          }
        }(aO) : null,
        RO = wO ? uO(`${fk}colFocusOf`, {
          focus: Ek(aO.baf2ColP),
          need: Ek(VM.NOVA_FOCUS)
        }) : null;
      return (0, aH.jsx)(HI.b, {
        close: IO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, aH.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, aH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aH.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, aH.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, aH.jsx)(PS.e, {
                  itemName: bM,
                  amount: 0
                })
              }), (0, aH.jsxs)("div", {
                children: [(0, aH.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, JS.f)(uO, bM)
                }), (0, aH.jsx)("p", {
                  children: qk(uO, Ck(aO))
                })]
              })]
            }), (0, aH.jsx)(II.k, {
              onClick: IO
            })]
          }), (0, aH.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, aH.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, aH.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, aH.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: uO(Kk(aO), {
                    time: null === KO ? "" : uH(uO, KO)
                  })
                }), (0, aH.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, aH.jsx)("i", {
                    style: {
                      width: (wO ? 100 * aO.baf2ColP / VM.NOVA_FOCUS : 0) + "%"
                    }
                  }, EO.current.n)
                }), (0, aH.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, aH.jsxs)("span", {
                    title: dk(uO),
                    children: [(0, aH.jsx)("b", {
                      children: Ek(CO.focus)
                    }), " ", uO(`${fk}colFocusPerS`)]
                  }), (0, aH.jsxs)("span", {
                    className: aS()("Baf2ColDraw", {
                      Short: ZO
                    }),
                    children: [(0, aH.jsx)(ES.b, {
                      name: "bolt"
                    }), ZO ? uO(`${fk}colDrawOf`, {
                      draw: Ek(aO.baf2ColDraw),
                      want: Ek(aO.baf2ColWant)
                    }) : uO(`${fk}colPowerPerS`, {
                      rate: Ek(CO.draw)
                    })]
                  }), null !== RO && (0, aH.jsx)("span", {
                    className: "Soft",
                    children: RO
                  })]
                })]
              }), (0, aH.jsx)("p", {
                className: aS()("Baf2ColState", Fk(aO)),
                children: qk(uO, Zk(aO))
              }), null !== sO && (0, aH.jsx)("p", {
                className: "Baf2ColStateFix",
                children: uO(sO)
              }), null === sO && null !== XO && (0, aH.jsx)("p", {
                className: "Baf2ColStateFix",
                children: uO(XO.key, {
                  item: (0, JS.f)(uO, XO.item)
                })
              }), AO && (0, aH.jsx)("p", {
                className: "Baf2ColStateFix",
                children: uO(AO.key, {
                  target: (0, JS.f)(uO, AO.target),
                  amount: String(null !== (MO = AO.held) && void 0 !== MO ? MO : 0)
                })
              }), (0, aH.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, aH.jsx)(Bk, {
                  item: nM,
                  held: aO.baf2ColSa,
                  need: VM.NOVA_SA,
                  cap: VM.SA_CAP
                }), (0, aH.jsx)(Bk, {
                  item: OT,
                  held: aO.baf2ColGd,
                  need: VM.NOVA_GD,
                  cap: VM.GD_CAP
                }), (0, aH.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, aH.jsx)(mk, {
                    item: "Nova Matter"
                  }), (0, aH.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: uO(`${fk}colNovaHeld`, {
                      amount: String(aO.baf2ColOut),
                      cap: String(VM.OUT_CAP)
                    })
                  }), pO && (0, aH.jsx)(II.m, {
                    className: "Baf2ColTake",
                    disabled: 0 === aO.baf2ColOut,
                    onClick: () => {
                      kO.send(LD, {
                        baf2ColAt: aO.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: uO(`${fk}colTake`)
                  })]
                })]
              }), pO && (0, aH.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": UO,
                className: aS()("Baf2ColHold", {
                  On: UO
                }),
                onClick: OO => {
                  OO.detail > 0 && OO.currentTarget.blur(), gO(!UO), kO.send(LD, {
                    baf2ColAt: aO.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !UO
                  })
                },
                children: [(0, aH.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, aH.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, aH.jsx)("b", {
                    children: uO(`${fk}colHold`)
                  }), (0, aH.jsx)("span", {
                    children: uO(`${fk}colHoldNote`)
                  })]
                })]
              })]
            }), (0, aH.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, aH.jsx)(ck, {
                status: aO,
                entry: QO
              }), (0, aH.jsx)("ul", {
                className: "Baf2ColSlots",
                children: pk(aO.baf2ColLasers, aO.baf2ColSpots, aO.baf2ColLive, CO.beamsOn, null !== (SO = aO.baf2ColGaps) && void 0 !== SO ? SO : 0).map((OO => (0, aH.jsxs)("li", {
                  className: OO.tone,
                  children: [(0, aH.jsx)("b", {
                    children: qk(uO, OO.title)
                  }), null !== OO.hint && (0, aH.jsx)("span", {
                    children: qk(uO, OO.hint)
                  })]
                }, OO.dir)))
              }), (0, aH.jsx)(Jk, {
                status: aO
              })]
            })]
          })]
        })
      })
    }
    const vk = "buildAFactory2Game:",
      Vk = 36e5,
      bk = 864e5;

    function Gk(OO, DO, MO) {
      return Math.max(0, Math.ceil((OO + DO - Math.max(MO, OO)) / 1e3))
    }

    function nk(OO) {
      return OO.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function Oa(OO) {
      return "Homestead" === OO
    }

    function Da(OO) {
      return function(OO) {
        let DO = 0;
        for (const MO of OO) {
          const OO = /^Island ([1-9]\d{0,5})$/.exec(MO);
          OO && (DO = Math.max(DO, Number(OO[1])))
        }
        return `Island ${DO+1}`
      }(OO.map((OO => OO.baf2IslandName)))
    }

    function Ma(OO, DO) {
      return function(OO) {
        return `${vk}islandsBlocked${OO[0].toUpperCase()}${OO.slice(1)}`
      }("degraded" === OO && 0 === DO ? "stuck" : OO)
    }

    function Ta(OO) {
      return OO.filter((OO => {
        var DO;
        return !OO.baf2IslandActive && void 0 === OO.baf2IslandUnreadable && void 0 === (null === (DO = OO.baf2IslandCoop) || void 0 === DO ? void 0 : DO.baf2CoopState)
      })).length
    }

    function Sa(OO) {
      return "coopMoving" === OO || "coopUnreachable" === OO
    }

    function Ha(OO, DO) {
      const MO = DO > 0;
      return {
        change: null === OO && !MO,
        switch: (null === OO || "degraded" === OO || Sa(OO)) && !MO,
        rename: "loading" !== OO && "degraded" !== OO && "stuck" !== OO
      }
    }

    function Ia(OO, DO) {
      return void 0 === OO || "corrupt" === OO && DO
    }
    const ua = ZS.d + 15e3;

    function ka(OO, DO, MO) {
      if (null !== OO && void 0 !== OO && OO.untilGone) {
        var TO;
        return !("dismiss" === OO.untilGone && void 0 === (null === (TO = DO.baf2IslandCoop) || void 0 === TO ? void 0 : TO.baf2CoopState)) && MO - OO.atMs < ua
      }
      return void 0 !== OO && MO - OO.atMs < ZS.d && DO.baf2IslandName === OO.from
    }

    function aa(OO) {
      return "core" === (null === OO || void 0 === OO ? void 0 : OO.kind) ? OO.core : "islands" === (null === OO || void 0 === OO ? void 0 : OO.kind) ? OO.backToCore : void 0
    }

    function Qa(OO) {
      return `\0${OO}\0`
    }

    function La(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const TO = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const HO of Object.keys(MO)) TO[HO] = Qa(HO);
      let SO = Object.keys(TO).length > 0 ? OO(DO, TO) : OO(DO);
      for (const [HO, IO] of Object.entries(MO)) SO = SO.split(Qa(HO)).join(IO);
      return SO
    }

    function ga(OO, DO) {
      return OO ? DO ? "enabled" : "disabled" : "hidden"
    }
    const za = {
      removed: `${vk}islandsCoopRemoved`,
      deleted: `${vk}islandsCoopDeleted`,
      notReady: `${vk}islandsCoopNotReady`,
      gone: `${vk}islandsCoopGone`
    };

    function Ea(OO) {
      var DO;
      return "member" !== (null === (DO = OO.baf2IslandCoop) || void 0 === DO ? void 0 : DO.baf2CoopRole) && "newer" !== OO.baf2IslandUnreadable
    }

    function Pa(OO, DO, MO, TO, SO, HO) {
      const IO = OO.baf2IslandActive,
        uO = OO.baf2IslandUnreadable,
        kO = OO.baf2IslandCoop,
        aO = function(OO, DO, MO) {
          return {
            switch: OO.switch && void 0 === DO,
            delete: OO.change && Ia(DO, MO)
          }
        }(DO, uO, TO),
        QO = IO && void 0 !== kO && void 0 === kO.baf2CoopState && "coopUnreachable" === HO,
        LO = {
          switch: ga((!IO || QO) && void 0 === uO, QO || aO.switch),
          switchLabel: QO ? "tryAgain" : "switch",
          rename: ga(!0, DO.rename),
          delete: ga(!IO, aO.delete),
          deleteWaits: !IO && Ia(uO, TO),
          people: ga(void 0 !== OO.baf2IslandInvitable || SO && IO && void 0 === uO && void 0 === kO, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        gO = !IO && aO.delete;
      if (void 0 === kO) return MO ? {
        ...LO,
        delete: ga(!IO, !1),
        deleteWaits: !1,
        note: gO ? {
          key: `${vk}islandsCoopKeepOwn`
        } : null
      } : LO;
      const zO = kO.baf2CoopState,
        EO = kO.baf2CoopMembers.length > 1,
        PO = {
          ...LO,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== zO && "member" === kO.baf2CoopRole) return {
        ...PO,
        dismiss: ga(!0, DO.rename),
        note: {
          key: za[zO],
          names: {
            owner: kO.baf2CoopOwner
          }
        }
      };
      if (void 0 !== zO) {
        let OO = {
          key: `${vk}islandsCoopOwnLost`
        };
        return gO && EO ? OO = {
          key: `${vk}islandsCoopDeleteMembers`
        } : gO && MO && (OO = {
          key: `${vk}islandsCoopKeepOwn`
        }), {
          ...PO,
          delete: ga(!IO, aO.delete && !EO && !MO),
          deleteWaits: LO.deleteWaits && !EO && !MO,
          note: OO
        }
      }
      if ("member" === kO.baf2CoopRole) return {
        ...LO,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: ga(!0, IO ? DO.switch : DO.rename)
      };
      const xO = kO.baf2CoopManageHere;
      let XO = null;
      var pO;
      xO || IO ? gO && EO ? XO = {
        key: `${vk}islandsCoopDeleteMembers`
      } : gO && MO && (XO = {
        key: `${vk}islandsCoopKeepOwn`
      }) : XO = {
        key: null !== (pO = kO.baf2CoopLeft) && void 0 !== pO && pO.length ? `${vk}islandsCoopManageThereClaim` : `${vk}islandsCoopManageThere`
      };
      return {
        ...LO,
        rename: ga(!0, DO.rename && xO),
        delete: ga(!IO, aO.delete && !EO && !MO),
        deleteWaits: LO.deleteWaits && !EO && !MO,
        people: "enabled",
        peopleLabel: "players",
        unshare: ga(xO && IO && !EO, DO.change),
        remove: xO,
        note: XO
      }
    }

    function xa(OO) {
      var DO;
      const MO = OO.baf2IslandCoop;
      if ("owner" !== (null === MO || void 0 === MO ? void 0 : MO.baf2CoopRole) || void 0 !== MO.baf2CoopState || null === (DO = MO.baf2CoopLeft) || void 0 === DO || !DO.length) return null;
      const TO = OO.baf2IslandActive && MO.baf2CoopManageHere;
      return {
        left: MO.baf2CoopLeft,
        claim: TO,
        goThere: !TO && MO.baf2CoopManageHere
      }
    }

    function Xa(OO) {
      return OO.baf2CoopMembers.length >= OO.baf2CoopMax
    }

    function pa(OO, DO, MO) {
      return void 0 !== OO && DO < OO.answer && MO - OO.atMs < ZS.d
    }
    const wa = "buildAFactory2Game:";

    function Ca(OO, DO) {
      return {
        onKeyDown: MO => {
          MO.stopPropagation(), MO.nativeEvent.isComposing || 229 === MO.nativeEvent.keyCode || ("Enter" === MO.key ? (MO.preventDefault(), OO()) : "Escape" === MO.key && (MO.preventDefault(), DO()))
        }
      }
    }

    function Za(OO) {
      return {
        onKeyDown: DO => {
          "Escape" !== DO.key || DO.nativeEvent.isComposing || (DO.preventDefault(), DO.stopPropagation(), OO())
        }
      }
    }

    function Ka(OO) {
      OO.currentTarget.select()
    }

    function Ua(OO, DO) {
      (0, TO.useEffect)((() => {
        var MO;
        OO && (null === (MO = DO.current) || void 0 === MO || MO.scrollIntoView({
          block: "nearest"
        }))
      }), [OO, DO])
    }

    function sa(OO) {
      const [DO, MO] = (0, TO.useState)(null);
      return (0, TO.useEffect)((() => {
        const DO = document.querySelector(".UiRequests"),
          TO = OO.current;
        if (!DO || !TO || "undefined" === typeof ResizeObserver) return;
        const SO = () => {
          const OO = DO.getBoundingClientRect(),
            SO = TO.getBoundingClientRect(),
            HO = TO.parentElement,
            IO = HO && parseFloat(getComputedStyle(HO).paddingTop) || 0,
            uO = function(OO, DO, MO, TO) {
              if (!OO || OO.height <= 0 || OO.right <= DO.left || OO.left >= DO.right) return null;
              const SO = Math.max(TO, OO.bottom + 8);
              return {
                marginTop: Math.round(SO - TO),
                maxHeight: Math.max(0, Math.floor(MO - SO - TO))
              }
            }(OO, SO, window.innerHeight, IO);
          MO((OO => (null === OO || void 0 === OO ? void 0 : OO.marginTop) === (null === uO || void 0 === uO ? void 0 : uO.marginTop) && (null === OO || void 0 === OO ? void 0 : OO.maxHeight) === (null === uO || void 0 === uO ? void 0 : uO.maxHeight) ? OO : uO))
        };
        SO();
        const HO = new ResizeObserver(SO);
        return HO.observe(DO), window.addEventListener("resize", SO), () => {
          HO.disconnect(), window.removeEventListener("resize", SO)
        }
      }), [OO]), DO
    }

    function Aa() {
      (0, TO.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Ra(OO) {
      (0, TO.useEffect)((() => {
        var DO;
        null === (DO = OO.current) || void 0 === DO || DO.focus()
      }), [OO])
    }

    function ja(OO) {
      const [DO, MO] = (0, TO.useState)(Date.now);
      return (0, TO.useEffect)((() => {
        const DO = window.setInterval((() => {
          MO(Date.now())
        }), OO);
        return () => {
          window.clearInterval(DO)
        }
      }), [OO]), DO
    }

    function ea(OO) {
      let {
        tier: DO,
        t: MO
      } = OO;
      const {
        kind: TO,
        short: SO
      } = xO(DO), HO = zO(DO, EO), IO = MO(`${wa}${HO.key}`, {
        ...HO.params,
        name: MO(`${wa}${XO(DO).nameKey}`)
      });
      return (0, aH.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, aH.jsx)("span", {
          className: aS()("Baf2IslandTierPip", {
            Stage: "tier" !== TO
          }),
          "aria-hidden": "true",
          children: SO
        }), IO]
      })
    }

    function ya(OO) {
      let {
        note: DO,
        className: MO,
        t: TO
      } = OO;
      return (0, aH.jsx)("p", {
        className: aS()("Baf2IslandNote", MO),
        children: La(TO, DO.key, DO.names, DO.params)
      })
    }
    const ia = "buildAFactory2Game:";

    function Ya(OO) {
      let {
        message: DO,
        arrivedAtMs: MO,
        close: SO,
        leave: HO
      } = OO;
      const IO = pI(),
        {
          t: uO
        } = (0, zS.E)(),
        kO = ja(1e3),
        aO = (0, TO.useRef)(null);
      Aa(), (0, TO.useEffect)((() => {
        var OO;
        null === (OO = aO.current) || void 0 === OO || OO.focus()
      }), []);
      const QO = Gk(MO, DO.baf2TransferInMs, kO),
        LO = MO + DO.baf2TransferInMs - 1e3,
        [gO, zO] = (0, TO.useState)(null);
      (0, TO.useEffect)((() => {
        const OO = window.setTimeout((() => {
          zO(LO)
        }), Math.max(0, LO - Date.now()));
        return () => {
          window.clearTimeout(OO)
        }
      }), [LO]);
      const EO = gO === LO || kO >= LO,
        PO = DO.baf2TransferIsland,
        xO = DO.baf2TransferOwner;
      return (0, aH.jsx)(HI.b, {
        close: SO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, aH.jsxs)("section", {
          ref: aO,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, aH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aH.jsxs)("div", {
              children: [(0, aH.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === xO ? La(uO, `${ia}islandsTransferOwn`, {
                  island: PO
                }) : La(uO, `${ia}islandsTransfer`, {
                  island: PO,
                  owner: xO
                })
              }), (0, aH.jsx)("p", {
                children: EO ? uO(`${ia}islandsTransferNow`) : uO(`${ia}islandsTransferIn`, {
                  time: uH(uO, QO)
                })
              })]
            }), (0, aH.jsx)(II.k, {
              ariaLabel: uO(`${ia}islandsClose`),
              onClick: SO
            })]
          }), !EO && (0, aH.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, aH.jsx)("p", {
              className: "Baf2TransferNote",
              children: uO(`${ia}islandsTransferNote`)
            }), (0, aH.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, aH.jsx)(II.f, {
                onClick: () => {
                  IO.send(MD, {
                    baf2CoopAction: "stay"
                  }), HO()
                },
                children: uO(`${ia}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Wa = MO(1926),
      fa = MO(1421),
      Na = MO.n(fa);
    const la = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const da = "buildAFactory2Game:",
      qa = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function ha(OO, DO, MO) {
      return void 0 === DO ? MO : "string" === typeof DO ? DO : Array.isArray(DO) ? DO.map((DO => "string" === typeof DO ? DO : "translationKey" in DO ? OO(DO.translationKey) : "")).join("") : OO(DO.translationKey)
    }

    function ra(OO) {
      const DO = {};
      for (const [MO, TO] of Object.entries(null !== OO && void 0 !== OO ? OO : {})) DO[MO] = TO < 0 ? IH(TO) : TO.toLocaleString("en-US");
      return DO
    }

    function ca(OO, DO) {
      const MO = DO ? "touch" : "mouse";
      return {
        use: OO(`${da}lookUse_${MO}`),
        Use: OO(`${da}lookUseStart_${MO}`)
      }
    }
    const Ja = (0, TO.memo)((function(OO) {
      let {
        item: DO
      } = OO;
      return (0, aH.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, aH.jsx)(PS.e, {
          itemName: DO,
          amount: 0
        })
      })
    }));

    function Ba(OO) {
      let {
        label: DO,
        percent: MO,
        progress: TO
      } = OO;
      return (0, aH.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, aH.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${DO}: ${TO}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": MO,
          children: (0, aH.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${MO}%`
            }
          })
        }), (0, aH.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: TO
        })]
      })
    }

    function ma(OO) {
      let {
        chips: DO
      } = OO;
      return (0, aH.jsx)("span", {
        className: "Baf2QuestChips",
        children: DO.map((OO => {
          let [DO, MO, TO] = OO;
          const SO = MO >= TO;
          return (0, aH.jsxs)("span", {
            className: aS()("Baf2QuestChip", {
              Met: SO
            }),
            children: [(0, aH.jsx)(Ja, {
              item: DO
            }), (0, aH.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: SO ? `\u2713${TO}` : `${MO}/${TO}`
            })]
          }, DO)
        }))
      })
    }

    function Fa(OO, DO) {
      const {
        key: MO,
        params: TO
      } = zO(DO, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return OO(`${da}${MO}`, {
        ...TO,
        name: OO(`${da}${XO(DO).nameKey}`)
      })
    }

    function ta(OO) {
      let {
        core: DO,
        t: MO
      } = OO;
      const [TO, SO] = DO, HO = SO > 0 ? Math.floor(100 * TO / SO) : 100;
      return (0, aH.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": MO(`${da}questCoreLabel`, {
          have: String(TO),
          need: String(SO)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": HO,
        children: [(0, aH.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: MO(`${da}questCore`, {
            percent: String(HO)
          })
        }), (0, aH.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, aH.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${HO}%`
            }
          })
        })]
      })
    }

    function oa(OO) {
      let {
        rows: DO,
        t: MO
      } = OO;
      const TO = DO.filter((OO => OO.done)).length;
      return (0, aH.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": MO(`${da}questStepsProgress`, {
          done: String(TO),
          total: String(DO.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": DO.length,
        "aria-valuenow": TO,
        children: DO.map((OO => (0, aH.jsx)("span", {
          className: aS()("Baf2QuestSegment", {
            Done: OO.done,
            Current: OO.current
          })
        }, OO.id)))
      })
    }
    const va = (0, TO.memo)(ba, Va);

    function Va(OO, DO) {
      const MO = MO => OO.view.itemNames[MO] === DO.view.itemNames[MO];
      return OO.t === DO.t && OO.extra === DO.extra && (null === OO.row.item || MO(OO.row.item)) && OO.row.madeFor.every(MO) && OO.row.also.every(MO) && Na()(OO.row, DO.row)
    }

    function ba(OO) {
      let {
        row: DO,
        view: MO,
        t: TO,
        extra: SO
      } = OO;
      const {
        isTouchScreen: HO
      } = (0, SS.n)(["isTouchScreen"]), IO = DO.item ? function(OO, DO, MO) {
        return 1 !== MO && la.has(OO) ? gS(DO) : null
      }(DO.key, DO.item, DO.total) : null, uO = IO ? TO(IO) : DO.item ? ha(TO, MO.itemNames[DO.item], DO.item) : "", kO = DO.also.map((OO => ha(TO, MO.itemNames[OO], OO))), aO = kO.join(", "), QO = function(OO, DO) {
        var MO;
        return DO.length < 2 ? null !== (MO = DO[0]) && void 0 !== MO ? MO : "" : OO(`${da}listAnd`, {
          rest: DO.slice(0, -1).join(OO(`${da}listComma`)),
          last: DO[DO.length - 1]
        })
      }(TO, [uO, ...kO]), LO = TO(`${da}${DO.key}`, {
        ...ca(TO, HO),
        ...ra(DO.params),
        item: uO,
        also: aO,
        itemList: QO,
        total: String(DO.total)
      }), [gO, ...zO] = LO.split("\n"), EO = DO.total > 1 && !DO.done && !DO.away;
      return (0, aH.jsxs)("li", {
        className: aS()("Baf2QuestStep", {
          Done: DO.done,
          Current: DO.current,
          JustFinished: DO.justFinished,
          Away: DO.away
        }),
        children: [!DO.done && null !== DO.item && (0, aH.jsx)(Ja, {
          item: DO.item
        }), (DO.done || null === DO.item) && (0, aH.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: DO.done ? "\u2713" : "\u25cb"
        }), (0, aH.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, aH.jsx)("strong", {
            children: gO
          }), zO.length > 0 && (0, aH.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: zO.join(" ")
          }), !DO.done && DO.madeFor.length > 0 && (0, aH.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: TO("buildAFactory2Game:questRowFor", {
              items: DO.madeFor.map((OO => ha(TO, MO.itemNames[OO], OO))).join(" \u2192 ")
            })
          }), EO && (0, aH.jsx)(Ba, {
            label: gO,
            percent: Math.round(100 * DO.amount / DO.total),
            progress: `${DO.amount.toLocaleString("en-US")}/${DO.total.toLocaleString("en-US")}`
          }), !DO.done && !DO.away && DO.chips && DO.chips.length > 0 && (0, aH.jsx)(ma, {
            chips: DO.chips
          }), SO]
        })]
      })
    }
    const Ga = "buildAFactory2Game:",
      na = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      OQ = {
        on: `${Ga}tutorialButtonOn`,
        hud: `${Ga}tutorialButtonHud`,
        off: `${Ga}tutorialButtonOff`
      },
      DQ = {
        on: `${Ga}tutorialPickedOn`,
        hud: `${Ga}tutorialPickedHud`,
        off: `${Ga}tutorialPickedOff`
      };
    class MQ {
      constructor(OO, DO, MO) {
        this.requests = OO, this.quests = DO, this.toasts = MO
      }
      next() {
        const OO = function(OO) {
            return eO[(eO.indexOf(OO) + 1) % eO.length]
          }(this.quests.get().tutorial),
          DO = this.quests.setTutorial(OO);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: OO,
          baf2TutorialSeq: DO
        }), this.toasts.show({
          baf2ToastText: [(0, JO.xd)({
            translationKey: DQ[OO]
          }, JO.H.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function TQ(OO, DO) {
      let [MO, TO] = DO;
      return OO(`${da}${MO}`, ra(TO))
    }

    function SQ(OO) {
      let [DO, MO] = OO;
      return DO + JSON.stringify(MO)
    }

    function HQ(OO) {
      let {
        goal: DO,
        t: MO
      } = OO;
      return DO ? (0, aH.jsx)("span", {
        className: "Baf2BookGoal",
        children: MO(`${da}${DO}`)
      }) : null
    }

    function IQ(OO) {
      let {
        view: DO,
        t: MO
      } = OO;
      if (!DO.name) return null;
      const TO = yS(DO.rows);
      return (0, aH.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, aH.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: MO(`${da}currentQuest`)
        }), (0, aH.jsx)("strong", {
          className: "Baf2BookTitle",
          children: TQ(MO, DO.name)
        }), (0, aH.jsx)(HQ, {
          goal: DO.goal,
          t: MO
        }), TO.length > 1 && (0, aH.jsx)(oa, {
          rows: TO,
          t: MO
        }), (0, aH.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: DO.rows.map((OO => (0, aH.jsx)(va, {
            row: OO,
            view: DO,
            t: MO
          }, OO.id)))
        }), DO.reward && (0, aH.jsxs)("span", {
          className: "Baf2BookReward",
          children: [MO(`${da}questReward`), (0, aH.jsx)(Ja, {
            item: DO.reward
          }), ha(MO, DO.itemNames[DO.reward], DO.reward)]
        })]
      })
    }

    function uQ(OO) {
      let {
        quest: DO,
        upcoming: MO,
        t: TO
      } = OO;
      return (0, aH.jsxs)("li", {
        className: aS()("Baf2BookQuest", {
          Done: DO[3],
          Upcoming: MO
        }),
        children: [(0, aH.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: DO[3] ? "\u2713" : "\u25cb"
        }), (0, aH.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, aH.jsx)("strong", {
            className: "Baf2BookTitle",
            children: TQ(TO, DO)
          }), (0, aH.jsx)(HQ, {
            goal: DO[2],
            t: TO
          })]
        })]
      })
    }

    function kQ(OO) {
      let {
        done: DO,
        total: MO,
        t: TO
      } = OO;
      const SO = MO > 0 ? Math.round(100 * DO / MO) : 0,
        HO = TO(`${da}questBookChapterProgress`, {
          done: String(DO),
          total: String(MO)
        });
      return (0, aH.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, aH.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": HO,
          "aria-valuemin": 0,
          "aria-valuemax": MO,
          "aria-valuenow": DO,
          children: (0, aH.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${SO}%`
            }
          })
        }), (0, aH.jsx)("span", {
          className: "Baf2BookProgressText",
          children: HO
        })]
      })
    }

    function aQ(OO) {
      let {
        view: DO,
        tier: MO,
        quests: TO,
        t: SO
      } = OO;
      const HO = MO === DO.tier,
        IO = (null !== TO && void 0 !== TO ? TO : []).filter((OO => !OO[4])),
        uO = (null !== TO && void 0 !== TO ? TO : []).filter((OO => OO[4])),
        kO = IO.filter((OO => OO[3])).length,
        aO = HO && DO.name ? SQ(DO.name) : null,
        QO = IO.findIndex((OO => !OO[3] && SQ(OO) === aO));
      return (0, aH.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, aH.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, aH.jsx)("h3", {
            children: Fa(SO, MO)
          }), IO.length > 0 && (0, aH.jsx)(kQ, {
            done: kO,
            total: IO.length,
            t: SO
          }), HO && DO.core && (0, aH.jsx)(ta, {
            core: DO.core,
            t: SO
          })]
        }), (0, aH.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === TO && HO && (0, aH.jsx)(IQ, {
            view: DO,
            t: SO
          }), IO.map(((OO, MO) => MO === QO ? (0, aH.jsx)(IQ, {
            view: DO,
            t: SO
          }, SQ(OO)) : (0, aH.jsx)(uQ, {
            quest: OO,
            upcoming: !OO[3],
            t: SO
          }, SQ(OO))))]
        }), HO && DO.side && (0, aH.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, aH.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: SO(`${da}questSide`)
          }), (0, aH.jsx)("strong", {
            className: "Baf2BookTitle",
            children: TQ(SO, DO.side.name)
          }), (0, aH.jsx)(HQ, {
            goal: DO.side.goal,
            t: SO
          }), (0, aH.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, aH.jsx)(va, {
              row: DO.side.row,
              view: DO,
              t: SO
            })
          })]
        }), uO.length > 0 && (0, aH.jsxs)(aH.Fragment, {
          children: [(0, aH.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: SO(`${da}questBookSidesDone`)
          }), (0, aH.jsx)("ol", {
            className: "Baf2BookQuests",
            children: uO.map((OO => (0, aH.jsx)(uQ, {
              quest: OO,
              upcoming: !1,
              t: SO
            }, SQ(OO))))
          })]
        })]
      })
    }

    function QQ(OO) {
      var DO, MO, HO;
      let {
        store: IO,
        tutorial: uO,
        close: kO
      } = OO;
      const {
        t: aO
      } = (0, zS.E)(), LO = (0, Wa.g)(KS, IO.get()), gO = null !== (DO = LO.tier) && void 0 !== DO ? DO : 1, [zO, EO] = (0, TO.useState)(null), XO = (null === zO || void 0 === zO ? void 0 : zO.at) === gO ? zO.tier : gO, pO = (0, TO.useRef)(null), wO = null !== LO.chapters;
      (0, TO.useEffect)((() => {
        var OO;
        pO.current && (pO.current.scrollTop = 0);
        const DO = null === (OO = pO.current) || void 0 === OO ? void 0 : OO.querySelector(".Baf2BookQuest.Current");
        if (pO.current && DO) {
          const OO = DO.getBoundingClientRect().bottom - pO.current.getBoundingClientRect().bottom;
          OO > 0 && (pO.current.scrollTop += Math.min(OO, DO.getBoundingClientRect().top - pO.current.getBoundingClientRect().top))
        }
      }), [XO, wO]);
      const CO = null === (MO = LO.chapters) || void 0 === MO ? void 0 : MO.find((OO => {
        let [DO] = OO;
        return DO === XO
      }));
      return (0, aH.jsx)(HI.b, {
        close: kO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, aH.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: qa,
          children: [(0, aH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aH.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: aO(`${da}questBookTitle`)
            }), (0, aH.jsx)(II.m, {
              className: "Baf2BookTutorialButton",
              disabled: !LO.tutorialKnown,
              ariaLabel: aO(OQ[LO.tutorial]),
              title: aO(OQ[LO.tutorial]),
              onClick: () => {
                uO.next()
              },
              children: (0, aH.jsx)(ES.b, {
                name: na[LO.tutorial]
              })
            }), (0, aH.jsx)(II.k, {
              onClick: kO
            })]
          }), (0, aH.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": aO(`${da}questBookChapters`),
            "data-pad-initial-area": !0,
            children: SO.slice(0, QO()).map(((OO, DO) => {
              const MO = DO + 1,
                {
                  kind: TO,
                  short: SO
                } = xO(MO),
                HO = PO(MO, gO),
                IO = HO ? aO(`${da}coreAtomicHidden`) : Fa(aO, MO);
              return (0, aH.jsx)("li", {
                children: (0, aH.jsx)("button", {
                  type: "button",
                  className: aS()({
                    Stage: "tier" !== TO,
                    Atomic: "atomic" === TO,
                    Current: MO === gO,
                    Selected: MO === XO
                  }),
                  disabled: MO > gO,
                  "aria-pressed": MO === XO,
                  "aria-label": IO,
                  title: HO ? void 0 : IO,
                  onClick: () => {
                    EO({
                      tier: MO,
                      at: gO
                    })
                  },
                  children: HO ? "?" : SO
                })
              }, OO.nameKey)
            }))
          }), (0, aH.jsxs)("div", {
            ref: pO,
            className: "Baf2BookBody",
            children: [jS(LO) && XO === gO && (0, aH.jsx)("p", {
              className: "Baf2BookEmpty",
              children: aO(`${da}questBookAllDone`)
            }), (0, aH.jsx)(aQ, {
              view: LO,
              tier: XO,
              quests: null !== (HO = null === CO || void 0 === CO ? void 0 : CO[1]) && void 0 !== HO ? HO : null,
              t: aO
            })]
          })]
        })
      })
    }
    const LQ = "buildAFactory2Game:";

    function gQ(OO) {
      let {
        tiers: DO,
        from: MO,
        tier: TO,
        shown: SO,
        bg: HO
      } = OO;
      const {
        t: IO
      } = (0, zS.E)(), uO = DO.map(((OO, DO) => {
        const uO = MO + DO,
          {
            kind: kO,
            short: aO
          } = xO(uO),
          QO = PO(uO, TO);
        return (0, aH.jsx)("li", {
          children: (0, aH.jsx)("button", {
            type: "button",
            className: aS()({
              Stage: "tier" !== kO,
              Silhouette: QO,
              Reached: uO <= TO,
              Current: uO === TO,
              Next: uO === TO + 1,
              Selected: uO === SO
            }),
            disabled: QO,
            "aria-pressed": uO === SO,
            "aria-label": QO ? IO(`${LQ}coreAtomicHidden`) : void 0,
            title: QO ? void 0 : IO(`${LQ}${OO.nameKey}`),
            onClick: () => {
              HO(uO)
            },
            children: QO ? "?" : aO
          })
        }, OO.nameKey)
      }));
      return (0, aH.jsx)(aH.Fragment, {
        children: uO
      })
    }

    function zQ(OO) {
      let {
        id: DO,
        label: MO,
        tiers: TO,
        from: SO,
        ...HO
      } = OO;
      return (0, aH.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, aH.jsx)("span", {
          id: DO,
          className: "Baf2CoreLadderLabel",
          children: MO
        }), (0, aH.jsx)("ol", {
          "aria-labelledby": DO,
          children: (0, aH.jsx)(gQ, {
            ...HO,
            tiers: TO,
            from: SO
          })
        })]
      })
    }

    function EQ(OO) {
      const {
        t: DO
      } = (0, zS.E)(), MO = SO.findIndex((OO => void 0 !== OO.stage)), TO = SO.findIndex((OO => void 0 !== OO.reactorTier)), HO = MO < 0 ? SO : SO.slice(0, MO), IO = MO < 0 ? [] : SO.slice(MO, TO < 0 ? void 0 : TO), kO = TO < 0 || !uO() ? [] : SO.slice(TO);
      return (0, aH.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, aH.jsx)(zQ, {
          ...OO,
          id: "baf2CoreTiersLabel",
          label: DO(`${LQ}coreTiersLabel`),
          tiers: HO,
          from: 1
        }), IO.length > 0 && (0, aH.jsx)(zQ, {
          ...OO,
          id: "baf2CoreStagesLabel",
          label: DO(`${LQ}coreStagesLabel`),
          tiers: IO,
          from: MO + 1
        }), kO.length > 0 && (0, aH.jsx)(zQ, {
          ...OO,
          id: "baf2CoreAtomicLabel",
          label: DO(`${LQ}coreAtomicLabel`),
          tiers: kO,
          from: TO + 1
        })]
      })
    }
    const PQ = "buildAFactory2Game:";

    function xQ(OO) {
      let {
        item: DO,
        itemNames: MO,
        children: TO
      } = OO;
      return (0, aH.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, aH.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, aH.jsx)(PS.e, {
            itemName: DO,
            amount: 0
          })
        }), (0, aH.jsx)(xS.d, {
          text: MO[DO]
        }), TO]
      })
    }

    function XQ(OO) {
      const DO = new Map;
      for (const {
          block: TO
        }
        of OO.newDeposits) {
        var MO;
        DO.set(TO, (null !== (MO = DO.get(TO)) && void 0 !== MO ? MO : 0) + 1)
      }
      return [...DO]
    }

    function pQ(OO) {
      let {
        value: DO,
        label: MO,
        more: TO
      } = OO;
      return (0, aH.jsxs)("li", {
        children: [(0, aH.jsx)("strong", {
          children: DO
        }), (0, aH.jsx)("span", {
          children: MO
        }), TO > 0 && (0, aH.jsxs)("em", {
          children: ["+", TO]
        })]
      })
    }

    function wQ(OO) {
      let {
        items: DO,
        itemNames: MO
      } = OO;
      const {
        t: SO
      } = (0, zS.E)(), [HO, IO] = (0, TO.useState)(null), uO = null !== HO && DO.includes(HO) ? HO : null;
      return (0, aH.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, aH.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: SO(`${PQ}coreRewardUnlocks`)
        }), (0, aH.jsx)("ul", {
          children: DO.map((OO => (0, aH.jsx)("li", {
            children: (0, aH.jsx)("button", {
              type: "button",
              className: aS()("Baf2PanelIcon", {
                Picked: OO === uO
              }),
              title: (0, JS.f)(SO, OO),
              "aria-label": (0, JS.f)(SO, OO),
              "aria-pressed": OO === uO,
              onClick: () => {
                IO(OO === uO ? null : OO)
              },
              children: (0, aH.jsx)(PS.e, {
                itemName: OO,
                amount: 0
              })
            })
          }, OO)))
        }), (0, aH.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== uO && (0, aH.jsxs)(aH.Fragment, {
            children: [(0, aH.jsx)(xS.d, {
              text: MO[uO]
            }), " \xb7 ", (0, aH.jsx)(xS.d, {
              text: MO[RO(uO)]
            })]
          }), null === uO && SO(`${PQ}coreRecipeTap`)]
        })]
      })
    }

    function CQ(OO) {
      var DO, MO;
      let {
        def: TO,
        tier: SO,
        itemNames: HO
      } = OO;
      const {
        t: IO
      } = (0, zS.E)(), uO = SO > 1 ? XO(SO - 1) : void 0, kO = Math.round(2 * TO.islandRadius), aO = uO ? Math.round(2 * uO.islandRadius) : kO, QO = SO >= 3 ? LT(SO) : null;
      return (0, aH.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, aH.jsxs)("ul", {
          className: aS()("Baf2CoreStats", {
            Four: null !== QO
          }),
          children: [(0, aH.jsx)(pQ, {
            value: `${kO}\xd7${kO}`,
            label: IO(`${PQ}coreStatIsland`),
            more: kO - aO
          }), (0, aH.jsx)(pQ, {
            value: String(TO.machineAllowance),
            label: IO(`${PQ}coreStatMachines`),
            more: TO.machineAllowance - (null !== (DO = null === uO || void 0 === uO ? void 0 : uO.machineAllowance) && void 0 !== DO ? DO : TO.machineAllowance)
          }), (0, aH.jsx)(pQ, {
            value: String(TO.beltAllowance),
            label: IO(`${PQ}coreStatBelts`),
            more: TO.beltAllowance - (null !== (MO = null === uO || void 0 === uO ? void 0 : uO.beltAllowance) && void 0 !== MO ? MO : TO.beltAllowance)
          }), null !== QO && (0, aH.jsx)(pQ, {
            value: String(QO),
            label: IO(`${PQ}coreStatStorage`),
            more: QO - (uO ? LT(SO - 1) : QO)
          })]
        }), TO.reward && (0, aH.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, aH.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: IO(`${PQ}coreRewardItem`)
          }), (0, aH.jsx)(xQ, {
            item: TO.reward,
            itemNames: HO
          })]
        }), TO.newDeposits.length > 0 && (0, aH.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, aH.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: IO(TO.newDeposits.length > 1 ? `${PQ}coreRewardDeposits` : `${PQ}coreRewardDeposit`)
          }), XQ(TO).map((OO => {
            let [DO, MO] = OO;
            return (0, aH.jsx)(xQ, {
              item: DO,
              itemNames: HO,
              children: MO > 1 && ` \xd7${MO}`
            }, DO)
          }))]
        }), TO.unlocks.length > 0 && (0, aH.jsx)(wQ, {
          items: TO.unlocks,
          itemNames: HO
        }), (0, aH.jsx)(ZQ, {
          tier: SO
        })]
      })
    }

    function ZQ(OO) {
      let {
        tier: DO
      } = OO;
      const {
        t: MO
      } = (0, zS.E)(), TO = OS[DO];
      if (!TO) return null;
      const SO = nT(DO, 0, 0).barrierMax !== nT(DO - 1, 0, 0).barrierMax;
      return (0, aH.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, aH.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, aH.jsx)(PS.e, {
            itemName: SO ? tT.Chestplate : FT,
            amount: 0
          })
        }), MO(`${PQ}gearPerkLine`, {
          perk: MO(`${PQ}${TO}`)
        })]
      })
    }

    function KQ(OO, DO) {
      return null === OO ? DO : OO.value
    }

    function UQ(OO, DO, MO, TO) {
      return null === OO || MO - OO.atMs >= TO ? null : Object.is(OO.value, DO) ? OO.armed ? null : OO : OO.armed ? OO : {
        ...OO,
        armed: !0
      }
    }

    function sQ(OO, DO) {
      const MO = DO.filter((DO => {
        var MO;
        return !1 !== (null === (MO = OO.get(DO)) || void 0 === MO ? void 0 : MO.value)
      }));
      for (const [TO, SO] of OO) SO.value && !DO.includes(TO) && MO.push(TO);
      return MO
    }

    function AQ(OO, DO) {
      const [MO, SO] = (0, TO.useState)((() => new Map)), HO = () => {
        SO((DO => function(OO, DO, MO, TO) {
          var SO;
          let HO = null;
          for (const [IO, uO] of OO) {
            const SO = UQ(uO, DO(IO), MO, TO);
            SO !== uO && (HO ??= new Map(OO), null === SO ? HO.delete(IO) : HO.set(IO, SO))
          }
          return null !== (SO = HO) && void 0 !== SO ? SO : OO
        }(DO, OO, Date.now(), ZS.d)))
      };
      (0, TO.useEffect)((() => {
        HO()
      }), [DO]), (0, TO.useEffect)((() => {
        if (0 === MO.size) return;
        const OO = Math.min(...[...MO.values()].map((OO => OO.atMs))),
          DO = setTimeout(HO, Math.max(0, OO + ZS.d - Date.now()) + 1);
        return () => {
          clearTimeout(DO)
        }
      }), [MO, DO]);
      return [MO, (DO, MO) => {
        SO((TO => {
          const SO = new Map(TO);
          return SO.set(DO, function(OO, DO, MO) {
            return {
              value: OO,
              atMs: MO,
              armed: !Object.is(OO, DO)
            }
          }(MO, OO(DO), Date.now())), SO
        }))
      }]
    }
    const RQ = "buildAFactory2Game:";

    function jQ(OO) {
      let {
        message: DO,
        itemNames: MO
      } = OO;
      const SO = pI(),
        {
          t: HO
        } = (0, zS.E)(),
        [IO, uO] = (0, TO.useState)(!1),
        [kO, aO] = function(OO) {
          const [DO, MO] = AQ((DO => OO.includes(DO)), OO);
          return [sQ(DO, OO), MO]
        }(DO.baf2CoreBankPaused),
        QO = new Set(kO),
        LO = [...DO.baf2CoreBanked];
      for (const TO of QO) LO.some((OO => {
        let [DO] = OO;
        return DO === TO
      })) || LO.push([TO, 0]);
      return 0 === LO.length ? null : (0, aH.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, aH.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": IO,
          onClick: () => {
            uO(!IO)
          },
          children: [(0, aH.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: HO(`${RQ}coreBankedLater`)
          }), (0, aH.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: LO.map((OO => {
              let [DO, MO] = OO;
              const TO = QO.has(DO);
              return (0, aH.jsxs)("span", {
                className: aS()({
                  Paused: TO
                }),
                title: TO ? HO(`${RQ}coreBankPausedTag`) : void 0,
                children: [(0, aH.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, aH.jsx)(PS.e, {
                    itemName: DO,
                    amount: 0
                  })
                }), MO, TO && (0, aH.jsx)(ES.b, {
                  name: "pause"
                })]
              }, DO)
            }))
          }), (0, aH.jsx)(ES.b, {
            name: IO ? "angle-up" : "angle-down"
          })]
        }), IO && (0, aH.jsxs)(aH.Fragment, {
          children: [(0, aH.jsx)("ul", {
            children: LO.map((OO => {
              let [DO, TO] = OO;
              const IO = QO.has(DO);
              return (0, aH.jsxs)("li", {
                children: [(0, aH.jsxs)(xQ, {
                  item: DO,
                  itemNames: MO,
                  children: [(0, aH.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: TO
                  }), IO && (0, aH.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: HO(`${RQ}coreBankPausedTag`)
                  })]
                }), (0, aH.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, aH.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === TO,
                    onClick: () => {
                      SO.send(wO, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: DO,
                        baf2CoreAmount: TO
                      })
                    },
                    children: HO(`${RQ}coreTake`)
                  }), (0, aH.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      SO.send(wO, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: DO
                      }), aO(DO, !IO)
                    },
                    children: HO(IO ? `${RQ}coreBankResume` : `${RQ}coreBankStop`)
                  })]
                })]
              }, DO)
            }))
          }), (0, aH.jsx)("p", {
            className: "Baf2CoreHint",
            children: HO(`${RQ}coreBankNote`)
          })]
        })]
      })
    }
    const eQ = "buildAFactory2Game:";

    function yQ(OO) {
      const DO = Math.max(0, Math.floor(OO));
      return `${Math.floor(DO/60)}:${String(DO%60).padStart(2,"0")}`
    }

    function iQ(OO) {
      let {
        item: DO
      } = OO;
      return (0, aH.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, aH.jsx)(PS.e, {
          itemName: DO,
          amount: 0
        })
      })
    }

    function YQ() {
      return (0, aH.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, aH.jsx)(ES.b, {
          name: "bolt"
        })
      })
    }

    function WQ(OO) {
      let {
        charge: DO,
        hint: MO,
        itemNames: TO
      } = OO;
      const SO = pI(),
        {
          t: HO
        } = (0, zS.E)(),
        [IO, uO, kO, aO, QO, LO, gO] = DO,
        [zO, EO] = function(OO) {
          var DO;
          const [MO, TO] = AQ((() => OO), OO);
          return [KQ(null !== (DO = MO.get("")) && void 0 !== DO ? DO : null, OO), OO => {
            TO("", OO)
          }]
        }(gO),
        PO = zO === gO ? LO : !zO,
        xO = aO >= QO,
        XO = IO.find((OO => {
          let [, DO, MO] = OO;
          return MO < .9 * DO
        }));
      let pO = `${eQ}coreChargeWaiting`,
        CO = {};
      return xO ? pO = `${eQ}coreChargeDone` : zO ? pO = `${eQ}coreChargeStopped` : PO && MO ? (pO = `${eQ}${MO[0]}`, CO = {
        item: (0, JS.f)(HO, MO[1])
      }) : PO && XO ? (pO = `${eQ}coreChargeShort`, CO = {
        item: (0, JS.f)(HO, XO[0])
      }) : PO && uO > 0 && !kO ? pO = `${eQ}coreChargePower` : PO && (pO = `${eQ}coreChargeRunning`), (0, aH.jsxs)("div", {
        className: aS()("Baf2CoreCharge", {
          Waiting: !PO && !xO,
          Done: xO
        }),
        children: [(0, aH.jsxs)("h4", {
          children: [HO(`${eQ}coreChargeTitle`), (0, aH.jsx)("span", {
            children: HO(`${eQ}coreChargeProgress`, {
              done: yQ(aO),
              need: yQ(QO)
            })
          })]
        }), (0, aH.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, aH.jsx)("div", {
            style: {
              width: 100 * Math.min(aO, QO) / QO + "%"
            }
          })
        }), (0, aH.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [IO.map((OO => {
            var DO;
            let [MO, SO, IO] = OO;
            const uO = IO >= .9 * SO;
            return (0, aH.jsxs)("li", {
              className: aS()({
                Done: uO,
                Short: PO && !uO
              }),
              children: [(0, aH.jsx)(iQ, {
                item: MO
              }), (0, aH.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, aH.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, aH.jsx)(xS.d, {
                    text: null !== (DO = TO[MO]) && void 0 !== DO ? DO : MO
                  }), (0, aH.jsx)("span", {
                    children: HO(`${eQ}coreChargeItem`, {
                      now: String(IO),
                      need: String(SO)
                    })
                  })]
                }), (0, aH.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, aH.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*IO/SO)}%`
                    }
                  })
                })]
              })]
            }, MO)
          })), uO > 0 && (0, aH.jsxs)("li", {
            className: aS()("Baf2CoreChargePower", {
              Short: PO && !kO
            }),
            children: [(0, aH.jsx)(YQ, {}), (0, aH.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, aH.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, aH.jsx)("span", {
                  children: HO(`${eQ}coreChargePowerRow`, {
                    power: SD(uO)
                  })
                })
              })
            })]
          })]
        }), (0, aH.jsx)("p", {
          className: "Baf2CoreHint",
          children: HO(pO, CO)
        }), !xO && (PO || zO) && (0, aH.jsx)("button", {
          type: "button",
          className: aS()("Baf2CoreChargeToggle", {
            Stopped: zO
          }),
          onClick: () => {
            SO.send(wO, {
              baf2CoreAction: "chargePause"
            }), EO(!zO)
          },
          children: HO(zO ? `${eQ}coreChargeRestart` : `${eQ}coreChargeStop`)
        })]
      })
    }

    function fQ(OO) {
      let {
        charge: DO,
        reached: MO,
        itemNames: TO
      } = OO;
      const {
        t: SO
      } = (0, zS.E)();
      return (0, aH.jsxs)("div", {
        className: aS()("Baf2CoreCharge", {
          Done: MO
        }),
        children: [(0, aH.jsxs)("h4", {
          children: [SO(`${eQ}coreChargeTitle`), (0, aH.jsx)("span", {
            children: SO(`${eQ}coreChargeSpecTime`, {
              time: yQ(DO.seconds)
            })
          })]
        }), (0, aH.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [DO.items.map((OO => {
            var DO;
            let {
              item: HO,
              amount: IO
            } = OO;
            return (0, aH.jsxs)("li", {
              className: aS()({
                Done: MO
              }),
              children: [(0, aH.jsx)(iQ, {
                item: HO
              }), (0, aH.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, aH.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, aH.jsx)(xS.d, {
                    text: null !== (DO = TO[HO]) && void 0 !== DO ? DO : HO
                  }), (0, aH.jsx)("span", {
                    children: SO(`${eQ}coreChargeSpecItem`, {
                      need: String(IO)
                    })
                  })]
                })
              })]
            }, HO)
          })), DO.powerPerS > 0 && (0, aH.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, aH.jsx)(YQ, {}), (0, aH.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, aH.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, aH.jsx)("span", {
                  children: SO(`${eQ}coreChargePowerRow`, {
                    power: SD(DO.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const NQ = "buildAFactory2Game:";

    function lQ(OO) {
      let {
        def: DO,
        reached: MO,
        banked: TO,
        itemNames: SO
      } = OO;
      const {
        t: HO
      } = (0, zS.E)();
      return (0, aH.jsx)("ul", {
        className: "Baf2CoreCost",
        children: DO.cost.map((OO => {
          let {
            item: DO,
            amount: IO
          } = OO;
          const uO = MO ? 0 : TO(DO);
          return (0, aH.jsx)("li", {
            children: (0, aH.jsx)(xQ, {
              item: DO,
              itemNames: SO,
              children: (0, aH.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: uO > 0 ? HO(`${NQ}coreBankedFor`, {
                  amount: String(uO),
                  total: String(IO)
                }) : `\xd7${IO}`
              })
            })
          }, DO)
        }))
      })
    }

    function dQ(OO, DO) {
      if (DO >= QO()) return OO(`${NQ}coreMaxTier`);
      const MO = aO[DO + 1];
      return MO && !MO.startsWith("upgradeCore") ? OO(`${NQ}coreGateQuest`, {
        quest: OO(`${NQ}quest_${MO}`)
      }) : OO(`${NQ}coreGateClosed`)
    }

    function qQ() {
      const {
        t: OO
      } = (0, zS.E)(), DO = pI(), MO = (0, TO.useRef)(null), SO = (0, TO.useRef)(Date.now());
      return Ua(!0, MO), (0, aH.jsx)("div", {
        ref: MO,
        className: "Baf2CoreGrow",
        children: (0, aH.jsx)(II.m, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - SO.current >= 600 && DO.send(wO, {
              baf2CoreAction: "submit"
            })
          },
          children: OO(`${NQ}coreGrow`)
        })
      })
    }

    function hQ(OO) {
      let {
        message: DO,
        itemNames: MO,
        next: TO
      } = OO;
      const SO = pI(),
        {
          t: HO
        } = (0, zS.E)(),
        IO = DO.baf2CoreTier,
        uO = DO.baf2CoreReady,
        kO = DO.baf2CoreNeeds.filter((OO => {
          let [, DO, MO, TO] = OO;
          return TO > 0 && DO < MO
        })),
        aO = DO.baf2CoreNeeds.every((OO => {
          let [, DO, MO] = OO;
          return DO >= MO
        })),
        QO = DO.baf2CoreKeep;
      return (0, aH.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, aH.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [uO && (0, aH.jsx)(qQ, {}), (0, aH.jsx)("h3", {
            children: HO(`${NQ}coreBring`)
          }), (0, aH.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: DO.baf2CoreNeeds.map((OO => {
              let [DO, TO, IO, uO] = OO;
              return (0, aH.jsxs)("li", {
                className: aS()({
                  Done: TO >= IO
                }),
                children: [(0, aH.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, aH.jsx)(PS.e, {
                    itemName: DO,
                    amount: 0
                  })
                }), (0, aH.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, aH.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, aH.jsx)(xS.d, {
                      text: MO[DO]
                    }), (0, aH.jsxs)("span", {
                      children: [TO, "/", IO]
                    })]
                  }), (0, aH.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, aH.jsx)("div", {
                      style: {
                        width: 100 * TO / IO + "%"
                      }
                    }), uO > 0 && (0, aH.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * uO / IO + "%"
                      }
                    })]
                  })]
                }), uO > 0 && TO < IO && (0, aH.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    SO.send(wO, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: DO
                    })
                  },
                  children: HO(`${NQ}coreDeposit`, {
                    amount: String(uO)
                  })
                })]
              }, DO)
            }))
          }), DO.baf2CoreCharge && (0, aH.jsx)(WQ, {
            charge: DO.baf2CoreCharge,
            hint: DO.baf2CoreChargeHint,
            itemNames: MO
          }), !uO && kO.length > 1 && (0, aH.jsx)(II.m, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              SO.send(wO, {
                baf2CoreAction: "submit"
              })
            },
            children: HO(`${NQ}coreHandOver`)
          }), !uO && void 0 !== QO && (0, aH.jsx)("p", {
            className: "Baf2CoreHint",
            children: HO(`${NQ}coreKeepRest`, {
              item: (0, JS.f)(HO, QO)
            })
          }), !uO && !aO && 0 === kO.length && void 0 === QO && (0, aH.jsx)("p", {
            className: "Baf2CoreHint",
            children: HO(`${NQ}coreNothingHeld`)
          }), (0, aH.jsx)(jQ, {
            message: DO,
            itemNames: MO
          })]
        }), (0, aH.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, aH.jsx)("h3", {
            children: HO(`${NQ}coreRewards`)
          }), (0, aH.jsx)(CQ, {
            def: TO,
            tier: IO + 1,
            itemNames: MO
          })]
        })]
      })
    }

    function rQ(OO) {
      let {
        message: DO,
        itemNames: MO,
        shown: TO
      } = OO;
      const {
        t: SO
      } = (0, zS.E)(), HO = DO.baf2CoreTier, IO = XO(TO), uO = TO <= HO, kO = new Map(DO.baf2CoreBanked), aO = !pO(HO, CO(DO)) && TO === HO;
      return (0, aH.jsxs)("div", {
        className: aS()("Baf2CoreBody", {
          Locked: !uO
        }),
        children: [(0, aH.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, aH.jsx)("h3", {
            children: SO(uO ? `${NQ}coreItTook` : `${NQ}coreItNeeds`)
          }), 0 === IO.cost.length && (0, aH.jsx)("p", {
            className: "Baf2CoreHint",
            children: SO(`${NQ}coreTierStart`)
          }), IO.cost.length > 0 && (0, aH.jsx)(lQ, {
            def: IO,
            reached: uO,
            banked: OO => {
              var DO;
              return function(OO, DO, MO, TO) {
                let SO = OO;
                for (let IO = DO + 2; IO <= MO; IO++) {
                  var HO;
                  const OO = XO(IO).cost.find((OO => OO.item === TO)),
                    DO = Math.min(SO, null !== (HO = null === OO || void 0 === OO ? void 0 : OO.amount) && void 0 !== HO ? HO : 0);
                  if (IO === MO) return DO;
                  SO -= DO
                }
                return 0
              }(null !== (DO = kO.get(OO)) && void 0 !== DO ? DO : 0, HO, TO, OO)
            },
            itemNames: MO
          }), IO.charge && (0, aH.jsx)(fQ, {
            charge: IO.charge,
            reached: uO,
            itemNames: MO
          }), aO && (0, aH.jsxs)(aH.Fragment, {
            children: [(0, aH.jsx)("p", {
              className: "Baf2CoreHint",
              children: dQ(SO, HO)
            }), (0, aH.jsx)(jQ, {
              message: DO,
              itemNames: MO
            })]
          })]
        }), (0, aH.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, aH.jsx)("h3", {
            children: SO(uO ? `${NQ}coreGave` : `${NQ}coreLockedRewards`)
          }), (0, aH.jsx)(CQ, {
            def: IO,
            tier: TO,
            itemNames: MO
          })]
        })]
      })
    }

    function cQ(OO, DO) {
      const {
        key: MO,
        params: TO
      } = zO(DO - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return OO(`${NQ}${MO}`, TO)
    }
    const JQ = "buildAFactory2Game:",
      BQ = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      mQ = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function FQ(OO) {
      let {
        view: DO,
        close: MO,
        askIslands: SO
      } = OO;
      const {
        t: HO
      } = (0, zS.E)(), [IO, uO] = (0, TO.useState)(!1);
      (0, TO.useEffect)((() => {
        if (!IO) return;
        const OO = window.setTimeout((() => {
          uO(!1)
        }), ZS.d);
        return () => {
          window.clearTimeout(OO)
        }
      }), [IO]);
      const {
        message: kO,
        itemNames: aO
      } = DO, QO = kO.baf2CoreTier, LO = XO(QO), gO = pO(QO, CO(kO)), [PO, xO] = kO.baf2CoreMachines, [wO, ZO] = kO.baf2CoreBelts, KO = kO.baf2CoreStorage, UO = kO.baf2CoreReady, [sO, AO] = (0, TO.useState)(null), RO = (null === sO || void 0 === sO ? void 0 : sO.at) === QO && sO.ready === UO ? sO.tier : gO ? QO + 1 : QO;
      let jO = "coreTierLocked";
      RO <= QO ? jO = "coreTierReached" : RO === QO + 1 && (jO = "coreTierNext");
      const eO = HO(`${JQ}${XO(RO).nameKey}`),
        yO = RO === QO + 1 ? gO : null,
        iO = zO(RO, {
          tier: jO,
          stage: BQ[jO],
          atomic: mQ[jO]
        }),
        YO = HO(`${JQ}${iO.key}`, {
          ...iO.params,
          name: eO
        }),
        WO = zO(QO, EO),
        fO = HO(`${JQ}${WO.key}`, {
          ...WO.params,
          name: HO(`${JQ}${LO.nameKey}`)
        });
      return (0, aH.jsx)(HI.b, {
        close: MO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, aH.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, aH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aH.jsxs)("div", {
              children: [(0, aH.jsx)("h2", {
                id: "baf2CoreTitle",
                children: HO(`${JQ}coreTitle`)
              }), void 0 !== kO.baf2CoreIslandName && (0, aH.jsx)("p", {
                className: "Baf2CoreIsland",
                children: kO.baf2CoreIslandName
              }), (0, aH.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, aH.jsx)("span", {
                  children: fO
                }), (0, aH.jsx)("span", {
                  className: aS()({
                    Full: PO >= xO
                  }),
                  children: HO(`${JQ}coreMachineCount`, {
                    amount: String(PO),
                    total: String(xO)
                  })
                }), (0, aH.jsx)("span", {
                  className: aS()({
                    Full: wO >= ZO
                  }),
                  children: HO(`${JQ}coreBeltCount`, {
                    amount: String(wO),
                    total: String(ZO)
                  })
                }), void 0 !== KO && (0, aH.jsx)("span", {
                  className: aS()({
                    Full: KO[0] >= KO[1]
                  }),
                  children: HO(`${JQ}coreStorageCount`, {
                    amount: String(KO[0]),
                    total: String(KO[1])
                  })
                })]
              })]
            }), (0, aH.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [kO.baf2CoreIslands && (0, aH.jsx)(II.f, {
                className: "Baf2CoreIslandsButton",
                disabled: IO,
                onClick: () => {
                  uO(!0), SO()
                },
                children: HO(`${JQ}islandsOpenButton`)
              }), (0, aH.jsx)(II.k, {
                onClick: MO
              })]
            })]
          }), (0, aH.jsx)(EQ, {
            tier: QO,
            shown: RO,
            bg: OO => {
              AO({
                tier: OO,
                at: QO,
                ready: UO
              })
            }
          }), (0, aH.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [YO, RO > QO + 1 && (0, aH.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: cQ(HO, RO)
            })]
          }), 6 === RO && RO > QO && (0, aH.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: HO(`${JQ}coreStagesNote`)
          }), 11 === RO && RO > QO && (0, aH.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: HO(`${JQ}coreAtomicNote`)
          }), yO && (0, aH.jsx)(hQ, {
            message: kO,
            itemNames: aO,
            next: yO
          }), !yO && (0, aH.jsx)(rQ, {
            message: kO,
            itemNames: aO,
            shown: RO
          })]
        })
      })
    }
    const tQ = {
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
    const oQ = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: tS,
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

    function vQ(OO) {
      return OO.baf2DropCometOreOnly ? "dropCometOre" : OO.baf2DropCometIsotope ? "seed" === OO.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function VQ(OO) {
      let {
        message: DO,
        quests: MO,
        close: SO,
        leave: HO
      } = OO;
      const IO = pI(),
        {
          t: uO
        } = (0, zS.E)(),
        kO = (0, Wa.g)(KS, MO.get()),
        aO = function(OO) {
          var DO;
          if (!yO(OO.tutorial)) return null;
          const MO = OO.rows.find((OO => OO.current)),
            TO = MO ? tQ[MO.key] : void 0;
          return null !== (DO = null !== TO && void 0 !== TO ? TO : OO.side ? tQ[OO.side.row.key] : void 0) && void 0 !== DO ? DO : null
        }(kO),
        QO = null === kO.tier || VS(kO.tier),
        LO = QO ? oQ : oQ.filter((OO => {
          let {
            item: DO
          } = OO;
          return DO !== tS
        })),
        [gO, zO] = (0, TO.useState)(null),
        EO = null !== gO && void 0 !== gO ? gO : !DO.baf2DropFoundSalvage && QO,
        PO = DO.baf2DropRuinDistance,
        xO = DO.baf2DropComet,
        XO = DO.baf2DropOldWorks,
        pO = DO.baf2DropGrove,
        wO = function(OO) {
          return 2 + Number(void 0 !== OO.baf2DropComet) + Number(!!OO.baf2DropOwedComet || void 0 !== OO.baf2DropOwedWaitMinutes) + Number(void 0 !== OO.baf2DropDigDistance) + Number(void 0 !== OO.baf2DropOldWorks) + Number(void 0 !== OO.baf2DropGrove)
        }(DO),
        CO = OO => {
          IO.send("baf2Drop", {
            baf2DropTo: OO
          }), HO()
        };
      let ZO = uO("buildAFactory2Game:dropRuinNone");
      if (null !== PO) {
        let OO = DO.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        DO.baf2DropRuinOldWorks && (OO = "dropRuinOldWorks");
        const MO = void 0 === DO.baf2DropRuinCluster ? uO("buildAFactory2Game:dropRuinOpen") : uO("buildAFactory2Game:dropRuinCluster", {
          count: String(DO.baf2DropRuinCluster)
        });
        ZO = `${uO(`buildAFactory2Game:${OO}`,{distance:String(PO)})} ${MO}`
      }
      let KO = uO("buildAFactory2Game:dropBelowDescription");
      void 0 !== DO.baf2DropBelowLook && (KO = uO("buildAFactory2Game:dropBelowLook", {
        look: uO(DO.baf2DropBelowLook)
      }));
      const UO = "buildAFactory2Game:wildsRegion_survivorGrove" === DO.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        sO = uH(uO, 60 * function(OO) {
          const [DO, MO] = (0, TO.useState)((() => Date.now())), [SO, HO] = (0, TO.useState)(DO);
          return (0, TO.useEffect)((() => {
            const OO = Date.now();
            MO(OO), HO(OO)
          }), [OO]), (0, TO.useEffect)((() => {
            const OO = window.setInterval((() => {
              HO(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(OO)
            }
          }), []), Math.max(1, OO.baf2DropRenewMinutes - Math.floor((SO - DO) / 6e4))
        }(DO)),
        AO = function(OO, DO, MO) {
          return "ruin" === OO && !MO || "owed" === OO && !DO.baf2DropOwedComet ? null : OO
        }(aO, DO, null !== PO),
        RO = function(OO) {
          for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
          return aS()("Baf2DropTile", ...MO, {
            Wanted: AO === OO
          })
        };
      return (0, aH.jsx)(HI.b, {
        close: SO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, aH.jsxs)("section", {
          className: aS()("Baf2Panel Baf2DropMap", {
            Many: wO >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, aH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aH.jsxs)("div", {
              children: [(0, aH.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: uO("buildAFactory2Game:dropMapTitle")
              }), (0, aH.jsx)("p", {
                children: uO("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, aH.jsx)(II.k, {
              onClick: SO
            })]
          }), (0, aH.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== xO && (0, aH.jsxs)(II.A, {
              className: RO("comet", "Baf2DropComet"),
              onClick: () => {
                CO("comet")
              },
              children: [(0, aH.jsx)("strong", {
                children: uO("buildAFactory2Game:dropComet")
              }), (0, aH.jsx)("span", {
                children: uO(`buildAFactory2Game:${vQ(DO)}`, {
                  distance: String(xO)
                })
              })]
            }), DO.baf2DropOwedComet && (0, aH.jsxs)(II.A, {
              className: RO("owed", "Baf2DropComet"),
              onClick: () => {
                CO("owed")
              },
              children: [(0, aH.jsx)("strong", {
                children: uO("buildAFactory2Game:dropOwedComet")
              }), (0, aH.jsx)("span", {
                children: DO.baf2DropOwedIsotope ? uO("buildAFactory2Game:dropOwedIsotopeDescription") : uO("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== DO.baf2DropOwedWaitMinutes && (0, aH.jsxs)(II.A, {
              className: RO("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, aH.jsx)("strong", {
                children: uO("buildAFactory2Game:dropOwedComet")
              }), (0, aH.jsx)("span", {
                children: uO("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(DO.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, aH.jsxs)(II.f, {
              className: RO("below"),
              onClick: () => {
                CO("below")
              },
              children: [(0, aH.jsx)("strong", {
                children: uO("buildAFactory2Game:dropBelow")
              }), (0, aH.jsx)("span", {
                children: KO
              })]
            }), void 0 !== DO.baf2DropDigDistance && (0, aH.jsxs)(II.r, {
              className: RO("dig"),
              onClick: () => {
                CO("dig")
              },
              children: [(0, aH.jsx)("strong", {
                children: uO("buildAFactory2Game:dropDig")
              }), (0, aH.jsx)("span", {
                children: uO("buildAFactory2Game:dropDigDescription", {
                  distance: String(DO.baf2DropDigDistance),
                  y: IH(DO.baf2DropDigY)
                })
              })]
            }), void 0 !== pO && (0, aH.jsxs)(II.r, {
              className: RO("grove", "Baf2DropGrove"),
              onClick: () => {
                CO("grove")
              },
              children: [(0, aH.jsx)("strong", {
                children: uO("buildAFactory2Game:dropGrove")
              }), (0, aH.jsx)("span", {
                children: uO(`buildAFactory2Game:${UO}`, {
                  distance: String(pO)
                })
              })]
            }), (0, aH.jsxs)(II.m, {
              className: RO("ruin"),
              disabled: null === PO,
              onClick: () => {
                CO("ruin")
              },
              children: [(0, aH.jsx)("strong", {
                children: uO("buildAFactory2Game:dropRuin")
              }), (0, aH.jsx)("span", {
                children: ZO
              })]
            }), void 0 !== XO && (0, aH.jsxs)(II.R, {
              className: RO("works"),
              onClick: () => {
                CO("works")
              },
              children: [(0, aH.jsx)("strong", {
                children: uO("buildAFactory2Game:dropOldWorks")
              }), (0, aH.jsx)("span", {
                children: uO("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(XO)
                })
              })]
            })]
          }), (0, aH.jsx)("p", {
            className: "Baf2DropRenew",
            children: uO("buildAFactory2Game:dropRenew", {
              time: sO
            })
          }), (0, aH.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: EO,
            onToggle: OO => {
              OO.currentTarget.open !== EO && zO(OO.currentTarget.open)
            },
            children: [(0, aH.jsx)("summary", {
              children: uO("buildAFactory2Game:dropSalvageWhat")
            }), (0, aH.jsx)("p", {
              children: uO("buildAFactory2Game:dropSalvageIntro")
            }), (0, aH.jsx)("ul", {
              children: LO.map((OO => {
                let {
                  item: DO,
                  nameKey: MO,
                  useKey: TO,
                  params: SO
                } = OO;
                return (0, aH.jsxs)("li", {
                  children: [(0, aH.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, aH.jsx)(PS.e, {
                      itemName: DO,
                      amount: 0
                    })
                  }), (0, aH.jsxs)("span", {
                    children: [(0, aH.jsx)("strong", {
                      children: uO(MO)
                    }), ": ", uO(TO, SO)]
                  })]
                }, DO)
              }))
            })]
          })]
        })
      })
    }
    const bQ = "buildAFactory2Game:";

    function GQ(OO, DO) {
      return OO.sendIslandEdit(MD, {
        baf2CoopAction: "leave",
        baf2IslandId: DO.baf2IslandId
      })
    }

    function nQ(OO) {
      let {
        card: DO,
        canRename: MO,
        done: SO,
        t: HO
      } = OO;
      const IO = pI(),
        [uO, kO] = (0, TO.useState)(DO.baf2IslandName),
        aO = nk(uO),
        QO = "" === aO || Oa(aO),
        LO = () => {
          !QO && MO && (aO !== DO.baf2IslandName ? SO(IO.sendIslandEdit(DD, {
            baf2IslandsAction: "rename",
            baf2IslandId: DO.baf2IslandId,
            baf2IslandName: aO
          })) : SO(null))
        },
        gO = () => {
          SO(null)
        };
      return (0, aH.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Za(gO),
        children: [(0, aH.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [HO(`${bQ}islandsRenameLabel`), (0, aH.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: uO,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Ka,
            onChange: OO => {
              kO(OO.target.value)
            },
            ...Ca(LO, gO)
          })]
        }), "" === aO && (0, aH.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: HO(`${bQ}islandsRenameEmpty`)
        }), Oa(aO) && (0, aH.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: HO(`${bQ}islandsNameReserved`)
        }), (0, aH.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, aH.jsx)(II.r, {
            disabled: QO || !MO,
            onClick: LO,
            children: HO(`${bQ}islandsRenameSave`)
          }), (0, aH.jsx)(II.f, {
            onClick: gO,
            children: HO(`${bQ}islandsCancel`)
          })]
        })]
      })
    }

    function OL(OO) {
      let {
        card: DO,
        canDelete: MO,
        done: SO,
        t: HO
      } = OO;
      const IO = pI(),
        [uO, kO] = (0, TO.useState)(""),
        aO = function(OO, DO) {
          return nk(OO).toLowerCase() === nk(DO).toLowerCase()
        }(uO, DO.baf2IslandName),
        QO = () => {
          aO && MO && SO(IO.sendIslandEdit(DD, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: DO.baf2IslandId
          }))
        },
        LO = () => {
          SO(null)
        },
        gO = Qa("name"),
        [zO, EO = ""] = HO(`${bQ}islandsDeleteConfirm`, {
          name: gO
        }).split(gO);
      return (0, aH.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Za(LO),
        children: [(0, aH.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, aH.jsxs)("span", {
            children: [zO, (0, aH.jsx)("strong", {
              children: DO.baf2IslandName
            }), EO]
          }), (0, aH.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: uO,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Ka,
            onChange: OO => {
              kO(OO.target.value)
            },
            ...Ca(QO, LO)
          })]
        }), xa(DO) && (0, aH.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: HO(`${bQ}islandsDeleteLeftBack`)
        }), (0, aH.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, aH.jsx)(II.R, {
            disabled: !aO || !MO,
            onClick: QO,
            children: HO(`${bQ}islandsDeleteForGood`)
          }), (0, aH.jsx)(II.f, {
            onClick: LO,
            children: HO(`${bQ}islandsCancel`)
          })]
        })]
      })
    }

    function DL(OO) {
      let {
        members: DO,
        t: MO
      } = OO;
      const TO = DO.length;
      return (0, aH.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, aH.jsxs)("span", {
          children: [1 === TO ? MO(`${bQ}islandsPlayersOne`) : MO(`${bQ}islandsPlayers`, {
            count: String(TO)
          }), " "]
        }), DO.map(((OO, DO) => (0, aH.jsxs)("span", {
          className: aS()("Baf2IslandMember", {
            Here: OO.baf2MemberHere
          }),
          title: OO.baf2MemberHere ? MO(`${bQ}islandsPlayerHere`) : void 0,
          children: [OO.baf2MemberName, DO < TO - 1 ? ", " : ""]
        }, OO.baf2MemberKey)))]
      })
    }

    function ML(OO) {
      let {
        card: DO,
        answered: MO,
        nowMs: SO,
        t: HO
      } = OO;
      const IO = pI(),
        [uO, kO] = (0, TO.useState)(new Map),
        aO = xa(DO);
      if (!aO) return null;
      return (0, aH.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, aH.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: HO(`${bQ}islandsLeftTitle`)
        }), (0, aH.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: aO.left.map((OO => {
            const TO = OO.baf2LeftKey,
              QO = pa(uO.get(TO), MO, SO),
              LO = function(OO) {
                return 1 === OO ? [`${vk}islandsLeftItemsOne`] : [`${vk}islandsLeftItems`, {
                  count: String(OO)
                }]
              }(OO.baf2LeftItems);
            return (0, aH.jsx)("li", {
              className: aS()("Baf2IslandPerson", {
                Pending: QO
              }),
              children: (0, aH.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, aH.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: OO.baf2LeftName
                }), (0, aH.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: HO(LO[0], LO[1])
                }), aO.claim && (0, aH.jsx)(II.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: QO,
                  onClick: () => {
                    (OO => {
                      const MO = IO.sendIslandEdit(MD, {
                        baf2CoopAction: "claim",
                        baf2IslandId: DO.baf2IslandId,
                        baf2LeftKey: OO
                      });
                      kO((DO => new Map(DO).set(OO, {
                        atMs: Date.now(),
                        answer: MO
                      })))
                    })(TO)
                  },
                  children: HO(`${bQ}islandsClaim`)
                })]
              })
            }, TO)
          }))
        }), aO.goThere && (0, aH.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: HO(`${bQ}islandsClaimGoThere`)
        })]
      })
    }

    function TL(OO) {
      let {
        card: DO,
        view: MO,
        blocked: SO,
        maxIslands: HO,
        answered: IO,
        nowMs: uO,
        done: kO,
        openSocial: aO,
        t: QO
      } = OO;
      const LO = pI(),
        [gO, zO] = (0, TO.useState)(new Map),
        [EO, PO] = (0, TO.useState)(new Map),
        [xO, XO] = (0, TO.useState)(null),
        pO = (0, TO.useRef)(null);
      Ra(pO);
      const wO = DO.baf2IslandId,
        CO = DO.baf2IslandCoop,
        ZO = null !== CO && void 0 !== CO && CO.baf2CoopMembers.some((OO => OO.baf2MemberKey === xO)) ? xO : null,
        KO = function(OO, DO) {
          const MO = OO.baf2IslandCoop;
          return MO && Xa(MO) || null !== DO ? void 0 : OO.baf2IslandInvitable
        }(DO, SO),
        UO = function(OO, DO) {
          const MO = OO.baf2IslandCoop;
          return MO && Xa(MO) ? {
            key: `${vk}islandsCoopFull`,
            params: {
              max: String(MO.baf2CoopMax)
            }
          } : void 0 !== OO.baf2IslandInvitable && null === DO || MO && !MO.baf2CoopManageHere ? null : "degraded" === DO || "stuck" === DO ? {
            key: `${vk}islandsInviteNotLoaded`
          } : null === DO || function(OO) {
            return "notHome" === OO || "wilds" === OO || "visiting" === OO
          }(DO) || Sa(DO) ? {
            key: `${vk}islandsInviteGoThere`
          } : {
            key: `${vk}islandsInviteBusy`
          }
        }(DO, SO),
        sO = () => {
          var OO;
          XO(null), null === (OO = pO.current) || void 0 === OO || OO.focus()
        };
      return (0, aH.jsxs)("div", {
        ref: pO,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Za(null === ZO ? kO : sO),
        children: [CO && (0, aH.jsxs)(aH.Fragment, {
          children: [(0, aH.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: QO(`${bQ}islandsPlayersTitle`, {
              count: String(CO.baf2CoopMembers.length),
              max: String(CO.baf2CoopMax)
            })
          }), (0, aH.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: CO.baf2CoopMembers.map(((OO, DO) => {
              const TO = OO.baf2MemberKey,
                SO = pa(gO.get(TO), IO, uO);
              return (0, aH.jsxs)("li", {
                className: aS()("Baf2IslandPerson", {
                  Pending: SO
                }),
                children: [(0, aH.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, aH.jsx)("span", {
                    className: aS()("Baf2IslandPersonName", {
                      Here: OO.baf2MemberHere
                    }),
                    children: OO.baf2MemberName
                  }), OO.baf2MemberHere && (0, aH.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: QO(`${bQ}islandsPlayerHere`)
                  }), 0 === DO && (0, aH.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: QO(`${bQ}islandsPlayerOwner`)
                  }), MO.remove && DO > 0 && !SO && ZO !== TO && (0, aH.jsx)(II.U, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var OO;
                      XO(TO), null === (OO = pO.current) || void 0 === OO || OO.focus()
                    },
                    children: QO(`${bQ}islandsRemove`)
                  })]
                }), ZO === TO && (0, aH.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, aH.jsx)("p", {
                    children: La(QO, `${bQ}islandsRemoveConfirm`, {
                      player: OO.baf2MemberName
                    })
                  }), (0, aH.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, aH.jsx)(II.R, {
                      onClick: () => {
                        (OO => {
                          const DO = LO.sendIslandEdit(MD, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: wO,
                            baf2MemberKey: OO.baf2MemberKey
                          });
                          zO((MO => new Map(MO).set(OO.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: DO
                          }))), sO()
                        })(OO)
                      },
                      children: QO(`${bQ}islandsRemoveYes`)
                    }), (0, aH.jsx)(II.f, {
                      onClick: sO,
                      children: QO(`${bQ}islandsCancel`)
                    })]
                  })]
                })]
              }, TO)
            }))
          })]
        }), (void 0 !== KO || null !== UO) && (0, aH.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: QO(`${bQ}islandsInviteTitle`)
        }), !CO && (void 0 !== KO || null !== UO) && (0, aH.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: QO(`${bQ}islandsInviteShareNote`)
        }), 0 === (null === KO || void 0 === KO ? void 0 : KO.length) && (0, aH.jsx)(SL, {
          openSocial: aO,
          t: QO
        }), void 0 !== KO && KO.length > 0 && (0, aH.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: KO.map((OO => {
            const DO = !0 === OO.baf2InvitableSent || pa(EO.get(OO.baf2InvitableId), IO, uO);
            return (0, aH.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, aH.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, aH.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: OO.baf2InvitableName
                }), OO.baf2InvitableFull && !DO && (0, aH.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: QO(`${bQ}islandsInviteTheirFull`, {
                    max: String(HO)
                  })
                }), (DO || !OO.baf2InvitableFull) && (0, aH.jsx)(II.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: DO,
                  onClick: () => {
                    (OO => {
                      const DO = LO.sendIslandEdit(MD, {
                        baf2CoopAction: "invite",
                        baf2IslandId: wO,
                        baf2InvitableId: OO
                      });
                      PO((MO => new Map(MO).set(OO, {
                        atMs: Date.now(),
                        answer: DO
                      })))
                    })(OO.baf2InvitableId)
                  },
                  children: QO(DO ? `${bQ}islandsInvited` : `${bQ}islandsInvite`)
                })]
              })
            }, OO.baf2InvitableId)
          }))
        }), UO && (0, aH.jsx)(ya, {
          note: UO,
          t: QO
        }), (0, aH.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, aH.jsx)(II.f, {
            onClick: kO,
            children: QO(`${bQ}islandsDone`)
          })
        })]
      })
    }

    function SL(OO) {
      let {
        openSocial: DO,
        t: MO
      } = OO;
      return (0, aH.jsxs)(aH.Fragment, {
        children: [(0, aH.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: MO(DO ? `${bQ}islandsInviteNobody` : `${bQ}islandsInviteNobodyGuest`)
        }), DO && (0, aH.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, aH.jsx)(II.f, {
            onClick: DO,
            children: MO("socialBar:social")
          })
        })]
      })
    }

    function HL(OO) {
      let {
        className: DO,
        text: MO,
        ConfirmButton: SO,
        confirmLabel: HO,
        canConfirm: IO,
        send: uO,
        done: kO,
        t: aO
      } = OO;
      const QO = (0, TO.useRef)(null);
      Ra(QO);
      const LO = () => {
        kO(null)
      };
      return (0, aH.jsxs)("div", {
        ref: QO,
        tabIndex: -1,
        className: aS()("Baf2IslandForm", DO),
        ...Za(LO),
        children: [(0, aH.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: MO
        }), (0, aH.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, aH.jsx)(SO, {
            disabled: !IO,
            onClick: () => {
              IO && kO(uO())
            },
            children: HO
          }), (0, aH.jsx)(II.f, {
            onClick: LO,
            children: aO(`${bQ}islandsCancel`)
          })]
        })]
      })
    }

    function IL(OO) {
      return "hidden" !== OO
    }

    function uL(OO) {
      var DO, MO;
      let {
        card: SO,
        keepOwn: HO,
        blocked: IO,
        maxIslands: uO,
        serverNowMs: kO,
        nowMs: aO,
        actions: QO,
        full: LO,
        waits: gO,
        answered: zO,
        mode: EO,
        setMode: PO,
        pending: xO,
        onSent: XO,
        switchTo: pO,
        leave: wO,
        coopOn: CO,
        openSocial: ZO,
        t: KO
      } = OO;
      const UO = pI(),
        sO = SO.baf2IslandActive,
        AO = sO ? null : function(OO, DO) {
          if (OO <= 0) return null;
          const MO = DO - OO;
          if (MO < MH) return [`${vk}islandsPlayedJustNow`];
          if (MO < Vk) return [`${vk}islandsPlayedMinutes`, {
            minutes: String(Math.floor(MO / MH))
          }];
          if (MO < bk) return [`${vk}islandsPlayedHours`, {
            hours: String(Math.floor(MO / Vk))
          }];
          const TO = Math.floor(MO / bk);
          return 1 === TO ? [`${vk}islandsPlayedDay`] : [`${vk}islandsPlayedDays`, {
            days: String(TO)
          }]
        }(SO.baf2IslandLastPlayedMs, kO),
        RO = void 0 === (jO = SO.baf2IslandItems) ? null : 0 === jO ? [`${vk}islandsItemsNone`] : 1 === jO ? [`${vk}islandsItemsOne`] : [`${vk}islandsItems`, {
          count: String(jO)
        }];
      var jO;
      const eO = function(OO) {
          return OO ? 1 === OO ? [`${vk}islandsWaitingOne`] : [`${vk}islandsWaiting`, {
            count: String(OO)
          }] : null
        }(SO.baf2IslandWaiting),
        yO = SO.baf2IslandUnreadable,
        iO = SO.baf2IslandCoop,
        YO = Pa(SO, QO, HO, LO, CO, IO),
        WO = (0, TO.useRef)(null);
      Ua(null !== EO, WO);
      const fO = () => {
          var OO;
          PO(null), null === (OO = WO.current) || void 0 === OO || OO.focus()
        },
        NO = (OO, DO) => {
          fO(), null !== OO && XO(OO, DO)
        },
        lO = (OO, DO) => KO(`${bQ}${OO}`, {
          time: uH(KO, DO)
        });
      return (0, aH.jsxs)("li", {
        ref: WO,
        tabIndex: -1,
        className: aS()("Baf2IslandCard", {
          Active: sO,
          Pending: xO,
          Shared: void 0 !== iO
        }),
        children: [(0, aH.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, aH.jsx)("strong", {
            className: "Baf2IslandName",
            children: SO.baf2IslandName
          }), sO && (0, aH.jsx)("span", {
            className: "Baf2IslandBadge",
            children: KO(`${bQ}islandsOnThis`)
          }), iO && (0, aH.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: KO(`${bQ}islandsShared`)
          })]
        }), "member" === (null === iO || void 0 === iO ? void 0 : iO.baf2CoopRole) && (0, aH.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: La(KO, `${bQ}islandsSharedBy`, {
            owner: iO.baf2CoopOwner
          })
        }), void 0 !== yO && (0, aH.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: KO("newer" === yO ? `${bQ}islandsUnreadable` : `${bQ}islandsDamaged`)
        }), "corrupt" === yO && LO && (0, aH.jsx)("p", {
          className: "Baf2IslandStats",
          children: KO(`${bQ}islandsDamagedFull`)
        }), void 0 === yO && (0, aH.jsxs)(aH.Fragment, {
          children: [(0, aH.jsx)(ea, {
            tier: SO.baf2IslandTier,
            t: KO
          }), (0, aH.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, aH.jsx)("span", {
              children: 1 === SO.baf2IslandQuestsDone ? KO(`${bQ}islandsQuestsDoneOne`) : KO(`${bQ}islandsQuestsDone`, {
                count: String(SO.baf2IslandQuestsDone)
              })
            }), (0, aH.jsx)("span", {
              children: 1 === SO.baf2IslandMachines ? KO(`${bQ}islandsMachinesOne`) : KO(`${bQ}islandsMachines`, {
                count: String(SO.baf2IslandMachines)
              })
            }), RO && (0, aH.jsx)("span", {
              children: KO(RO[0], RO[1])
            }), eO && (0, aH.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: KO(eO[0], eO[1])
            }), AO && (0, aH.jsx)("span", {
              children: KO(AO[0], AO[1])
            })]
          })]
        }), iO && void 0 === iO.baf2CoopState && "people" !== EO && (0, aH.jsx)(DL, {
          members: iO.baf2CoopMembers,
          t: KO
        }), null === EO && (0, aH.jsx)(ML, {
          card: SO,
          answered: zO,
          nowMs: aO,
          t: KO
        }), YO.note && (0, aH.jsx)(ya, {
          note: YO.note,
          className: aS()({
            Unreachable: void 0 !== (null === iO || void 0 === iO ? void 0 : iO.baf2CoopState)
          }),
          t: KO
        }), "rename" === EO && (0, aH.jsx)(nQ, {
          card: SO,
          canRename: "enabled" === YO.rename,
          done: NO,
          t: KO
        }), "delete" === EO && (0, aH.jsx)(OL, {
          card: SO,
          canDelete: "enabled" === YO.delete,
          done: OO => {
            NO(OO, iO ? "delete" : void 0)
          },
          t: KO
        }), "people" === EO && (0, aH.jsx)(TL, {
          card: SO,
          view: YO,
          blocked: IO,
          maxIslands: uO,
          answered: zO,
          nowMs: aO,
          done: fO,
          openSocial: ZO,
          t: KO
        }), "leave" === EO && (0, aH.jsx)(HL, {
          className: "Leave",
          text: La(KO, `${bQ}islandsLeaveConfirm`, {
            island: SO.baf2IslandName,
            owner: null !== (DO = null === (MO = SO.baf2IslandCoop) || void 0 === MO ? void 0 : MO.baf2CoopOwner) && void 0 !== DO ? DO : ""
          }),
          ConfirmButton: II.R,
          confirmLabel: KO(`${bQ}islandsLeaveYes`),
          canConfirm: "enabled" === YO.leave,
          send: () => GQ(UO, SO),
          done: OO => {
            NO(OO, "leave"), null !== OO && sO && wO()
          },
          t: KO
        }), "unshare" === EO && (0, aH.jsx)(HL, {
          className: "Unshare",
          text: La(KO, `${bQ}islandsStopSharingConfirm`, {
            island: SO.baf2IslandName
          }),
          ConfirmButton: II.r,
          confirmLabel: KO(`${bQ}islandsStopSharing`),
          canConfirm: "enabled" === YO.unshare,
          send: () => UO.sendIslandEdit(MD, {
            baf2CoopAction: "unshare",
            baf2IslandId: SO.baf2IslandId
          }),
          done: OO => {
            NO(OO), null !== OO && wO()
          },
          t: KO
        }), null === EO && !xO && (0, aH.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": SO.baf2IslandName,
          children: [IL(YO.switch) && (0, aH.jsx)(II.r, {
            disabled: "enabled" !== YO.switch,
            onClick: pO,
            children: "tryAgain" === YO.switchLabel ? KO(`${bQ}islandsTryAgain`) : gO.switch > 0 ? lO("islandsSwitchIn", gO.switch) : KO(`${bQ}islandsSwitch`)
          }), IL(YO.rename) && (0, aH.jsx)(II.f, {
            disabled: "enabled" !== YO.rename,
            onClick: () => {
              PO("rename")
            },
            children: KO(`${bQ}islandsRename`)
          }), IL(YO.people) && (0, aH.jsx)(II.f, {
            disabled: "enabled" !== YO.people,
            onClick: () => {
              PO("people")
            },
            children: KO("players" === YO.peopleLabel ? `${bQ}islandsPlayersButton` : `${bQ}islandsInviteButton`)
          }), IL(YO.unshare) && (0, aH.jsx)(II.f, {
            disabled: "enabled" !== YO.unshare,
            onClick: () => {
              PO("unshare")
            },
            children: KO(`${bQ}islandsStopSharing`)
          }), IL(YO.dismiss) && (0, aH.jsx)(II.f, {
            disabled: "enabled" !== YO.dismiss,
            onClick: () => {
              XO(GQ(UO, SO), "dismiss"), sO && wO()
            },
            children: KO(`${bQ}islandsDismiss`)
          }), IL(YO.leave) && (0, aH.jsx)(II.U, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== YO.leave,
            onClick: () => {
              PO("leave")
            },
            children: sO && gO.switch > 0 ? lO("islandsLeaveIn", gO.switch) : KO(`${bQ}islandsLeave`)
          }), IL(YO.delete) && (0, aH.jsx)(II.U, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== YO.delete,
            onClick: () => {
              PO("delete")
            },
            children: gO.change > 0 && YO.deleteWaits ? lO("islandsDeleteIn", gO.change) : KO(`${bQ}islandsDelete`)
          })]
        })]
      })
    }
    const kL = "buildAFactory2Game:";

    function aL(OO) {
      let {
        invite: DO,
        actions: MO,
        full: SO,
        maxIslands: HO,
        waitSeconds: IO,
        focus: uO,
        focused: kO,
        join: aO,
        decline: QO,
        t: LO
      } = OO;
      const [gO, zO] = (0, TO.useState)(!1), EO = (0, TO.useRef)(null);
      Ua(gO, EO), (0, TO.useEffect)((() => {
        var OO;
        uO && (zO(!0), null === (OO = EO.current) || void 0 === OO || OO.focus(), kO())
      }), [uO, kO]);
      const PO = function(OO, DO, MO, TO, SO) {
          return MO ? {
            join: !1,
            note: {
              key: `${vk}islandsJoinTooMany`,
              params: {
                max: String(TO)
              }
            }
          } : OO.baf2InvitePlayers >= SO ? {
            join: !1,
            note: {
              key: `${vk}islandsJoinFull`
            }
          } : {
            join: DO.switch,
            note: null
          }
        }(DO, MO, SO, HO, 10),
        xO = DO.baf2InviteIsland,
        XO = DO.baf2InvitePlayers,
        pO = () => {
          var OO;
          zO(!1), null === (OO = EO.current) || void 0 === OO || OO.focus()
        },
        wO = IO > 0 && null === PO.note ? LO(`${kL}islandsJoinIn`, {
          time: uH(LO, IO)
        }) : LO(`${kL}islandsJoin`);
      return (0, aH.jsxs)("li", {
        ref: EO,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...gO ? Za(pO) : {},
        children: [(0, aH.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, aH.jsx)("strong", {
            className: "Baf2IslandName",
            children: xO
          })
        }), (0, aH.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: La(LO, `${kL}islandsInvitedBy`, {
            owner: DO.baf2InviteOwner
          })
        }), (0, aH.jsx)(ea, {
          tier: DO.baf2InviteTier,
          t: LO
        }), (0, aH.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, aH.jsx)("span", {
            children: 1 === XO ? LO(`${kL}islandsPlayersCountOne`) : LO(`${kL}islandsPlayersCount`, {
              count: String(XO)
            })
          })
        }), PO.note && (0, aH.jsx)(ya, {
          note: PO.note,
          t: LO
        }), gO && (0, aH.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: La(LO, `${kL}islandsJoinConfirm`, {
            island: xO
          })
        }), !gO && (0, aH.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": xO,
          children: [(0, aH.jsx)(II.r, {
            disabled: !PO.join,
            onClick: () => {
              var OO;
              zO(!0), null === (OO = EO.current) || void 0 === OO || OO.focus()
            },
            children: wO
          }), (0, aH.jsx)(II.f, {
            onClick: QO,
            children: LO(`${kL}islandsDecline`)
          })]
        }), gO && (0, aH.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, aH.jsx)(II.r, {
            disabled: !PO.join,
            onClick: aO,
            children: LO(`${kL}islandsJoinYes`)
          }), (0, aH.jsx)(II.f, {
            onClick: pO,
            children: LO(`${kL}islandsCancel`)
          })]
        })]
      })
    }

    function QL(OO) {
      let {
        invites: DO,
        actions: MO,
        full: TO,
        maxIslands: SO,
        waitSeconds: HO,
        focus: IO,
        focused: uO,
        leave: kO,
        declined: aO,
        t: QO
      } = OO;
      const LO = pI();
      return (0, aH.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, aH.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: QO(`${kL}islandsInvitesTitle`)
        }), (0, aH.jsx)("ul", {
          className: "Baf2IslandCards",
          children: DO.map((OO => {
            const DO = OO.baf2InviteId;
            return (0, aH.jsx)(aL, {
              invite: OO,
              actions: MO,
              full: TO,
              maxIslands: SO,
              waitSeconds: HO,
              focus: IO === DO,
              focused: uO,
              join: () => {
                LO.send(MD, {
                  baf2CoopAction: "accept",
                  baf2InviteId: DO
                }), kO()
              },
              decline: () => {
                LO.send(MD, {
                  baf2CoopAction: "decline",
                  baf2InviteId: DO
                }), aO(DO)
              },
              t: QO
            }, DO)
          }))
        })]
      })
    }
    const LL = "buildAFactory2Game:";

    function gL(OO) {
      let {
        cards: DO,
        activeName: MO,
        canStart: SO,
        waitSeconds: HO,
        leave: IO,
        t: uO
      } = OO;
      const kO = pI(),
        [aO, QO] = (0, TO.useState)(!1),
        [LO, gO] = (0, TO.useState)(""),
        zO = (0, TO.useRef)(null);
      Ua(aO, zO), (0, TO.useEffect)((() => {
        var OO;
        aO && (null === (OO = zO.current) || void 0 === OO || OO.focus())
      }), [aO]);
      const EO = Da(DO),
        PO = nk(LO),
        xO = Oa(PO),
        XO = () => {
          SO && !xO && (kO.send(DD, {
            baf2IslandsAction: "new",
            baf2IslandName: PO === EO ? "" : PO
          }), IO())
        },
        pO = () => {
          var OO;
          QO(!1), null === (OO = zO.current) || void 0 === OO || OO.focus()
        };
      return (0, aH.jsxs)("li", {
        ref: zO,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...aO ? Za(pO) : {},
        children: [(0, aH.jsx)("strong", {
          className: "Baf2IslandName",
          children: uO(`${LL}islandsNewTitle`)
        }), !aO && (0, aH.jsx)("p", {
          className: "Baf2IslandStats",
          children: uO(`${LL}islandsNewNote`)
        }), aO && (0, aH.jsxs)(aH.Fragment, {
          children: [(0, aH.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: La(uO, `${LL}islandsNewConfirm`, {
              name: MO
            })
          }), (0, aH.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [uO(`${LL}islandsNewNameLabel`), (0, aH.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: LO,
              placeholder: EO,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Ka,
              onChange: OO => {
                gO(OO.target.value)
              },
              ...Ca(XO, pO)
            })]
          }), xO && (0, aH.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: uO(`${LL}islandsNameReserved`)
          })]
        }), (0, aH.jsxs)("div", {
          className: aS()("Baf2IslandButtons", {
            Stacked: aO
          }),
          children: [(0, aH.jsx)(II.r, {
            disabled: !SO || aO && xO,
            onClick: () => {
              if (!aO) return gO(EO), void QO(!0);
              XO()
            },
            children: HO > 0 ? uO(`${LL}islandsNewIn`, {
              time: uH(uO, HO)
            }) : uO(aO ? `${LL}islandsNewConfirmButton` : `${LL}islandsNew`)
          }), aO && (0, aH.jsx)(II.f, {
            onClick: pO,
            children: uO(`${LL}islandsCancel`)
          })]
        })]
      })
    }

    function zL(OO) {
      var DO, MO;
      let {
        message: SO,
        arrivedAtMs: HO,
        close: IO,
        leave: uO,
        openSocial: kO
      } = OO;
      const aO = pI(),
        {
          t: QO
        } = (0, zS.E)(),
        LO = ja(1e3),
        [gO, zO] = (0, TO.useState)(null),
        [EO, PO] = (0, TO.useState)(new Map),
        [xO, XO] = (0, TO.useState)(new Set),
        pO = SO.baf2IslandCards,
        wO = function(OO, DO, MO, TO) {
          return (null !== OO && void 0 !== OO ? OO : []).filter((OO => DO + OO.baf2InviteLeftMs > MO && !TO.has(OO.baf2InviteId)))
        }(SO.baf2IslandsInvites, HO, LO, xO),
        CO = wO.map((OO => OO.baf2InviteId)).join(" "),
        ZO = (0, TO.useRef)(null),
        KO = sa(ZO);
      Aa(), (0, TO.useEffect)((() => {
        var OO, DO;
        null !== (OO = ZO.current) && void 0 !== OO && OO.contains(document.activeElement) || (null === (DO = ZO.current) || void 0 === DO || DO.focus())
      }), [SO, CO]), (0, TO.useEffect)((() => {
        PO((OO => function(OO, DO, MO, TO) {
          const SO = new Map;
          for (const HO of DO) {
            const DO = OO.get(HO.baf2IslandId);
            DO && (void 0 !== DO.untilGone || TO < DO.answer) && ka(DO, HO, MO) && SO.set(HO.baf2IslandId, DO)
          }
          return SO.size === OO.size ? OO : SO
        }(OO, SO.baf2IslandCards, Date.now(), SO.baf2IslandsAnswered)))
      }), [SO]);
      const UO = Gk(HO, SO.baf2IslandsWaitMs, LO),
        sO = SO.baf2IslandsBlocked,
        AO = Ha(sO, UO),
        RO = function(OO, DO) {
          const MO = Ha(OO, 0);
          return {
            switch: MO.switch ? DO : 0,
            change: MO.change ? DO : 0
          }
        }(sO, UO),
        jO = pO.length >= SO.baf2IslandsMax,
        eO = pO.length > 0,
        yO = function(OO, DO, MO) {
          return OO + Math.max(0, MO - DO)
        }(SO.baf2IslandsNowMs, HO, LO),
        iO = null !== (DO = null === (MO = pO.find((OO => OO.baf2IslandActive))) || void 0 === MO ? void 0 : MO.baf2IslandName) && void 0 !== DO ? DO : "",
        YO = function(OO) {
          const DO = OO.filter(Ea).length;
          return DO <= 1 && DO < OO.length
        }(pO),
        WO = !0 === SO.baf2IslandsCoop,
        fO = function(OO, DO) {
          const MO = OO.find((OO => OO.baf2IslandActive)),
            TO = null === MO || void 0 === MO ? void 0 : MO.baf2IslandCoop;
          return MO && "member" === (null === TO || void 0 === TO ? void 0 : TO.baf2CoopRole) ? {
            key: `${vk}islandsKeepOwnMember`,
            names: {
              owner: TO.baf2CoopOwner,
              island: MO.baf2IslandName
            }
          } : {
            key: DO ? `${vk}islandsKeepOwn` : `${vk}islandsKeepOwnSolo`
          }
        }(pO, WO),
        [NO, lO] = (0, TO.useState)(null);
      (0, TO.useEffect)((() => {
        void 0 !== SO.baf2IslandsFocusInvite && lO(SO.baf2IslandsFocusInvite)
      }), [SO]);
      const dO = (0, TO.useCallback)((() => {
          lO(null)
        }), []),
        qO = gO ? pO.find((OO => OO.baf2IslandId === gO.id)) : void 0,
        hO = gO && qO && "hidden" !== Pa(qO, AO, YO, jO, WO, sO)[gO.mode] ? gO : null;
      return (0, aH.jsx)(HI.b, {
        close: IO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, aH.jsxs)("section", {
          ref: ZO,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: KO ? {
            marginTop: `${KO.marginTop}px`,
            maxHeight: `${KO.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, aH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aH.jsxs)("div", {
              children: [(0, aH.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: QO(`${LL}islandsTitle`)
              }), eO && (0, aH.jsx)("p", {
                children: QO(`${LL}islandsSubtitle`, {
                  count: String(pO.length),
                  max: String(SO.baf2IslandsMax)
                })
              })]
            }), (0, aH.jsx)(II.k, {
              ariaLabel: QO(`${LL}islandsClose`),
              onClick: IO
            })]
          }), (0, aH.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== sO && (0, aH.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: La(QO, Ma(sO, Ta(pO)), {
                island: iO
              })
            }), eO && wO.length > 0 && (0, aH.jsx)(QL, {
              invites: wO,
              actions: AO,
              full: jO,
              maxIslands: SO.baf2IslandsMax,
              waitSeconds: RO.switch,
              focus: NO,
              focused: dO,
              leave: uO,
              declined: OO => {
                XO((DO => new Set(DO).add(OO)))
              },
              t: QO
            }), eO && (0, aH.jsxs)(aH.Fragment, {
              children: [jO && (0, aH.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: QO(`${LL}islandsFull`, {
                  max: String(SO.baf2IslandsMax)
                })
              }), (0, aH.jsx)("p", {
                className: "Baf2IslandsNote",
                children: La(QO, fO.key, fO.names)
              }), (0, aH.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [pO.map((OO => {
                  const DO = OO.baf2IslandId;
                  return (0, aH.jsx)(uL, {
                    card: OO,
                    keepOwn: YO,
                    coopOn: WO,
                    openSocial: kO,
                    blocked: sO,
                    maxIslands: SO.baf2IslandsMax,
                    serverNowMs: yO,
                    nowMs: LO,
                    actions: AO,
                    full: jO,
                    waits: RO,
                    answered: SO.baf2IslandsAnswered,
                    mode: (null === hO || void 0 === hO ? void 0 : hO.id) === DO ? hO.mode : null,
                    setMode: OO => {
                      zO(null === OO ? null : {
                        id: DO,
                        mode: OO
                      })
                    },
                    pending: ka(EO.get(DO), OO, LO),
                    onSent: (MO, TO) => {
                      PO((SO => {
                        const HO = {
                          atMs: Date.now(),
                          from: OO.baf2IslandName,
                          answer: MO
                        };
                        return new Map(SO).set(DO, TO ? {
                          ...HO,
                          untilGone: TO
                        } : HO)
                      }))
                    },
                    leave: uO,
                    switchTo: () => {
                      aO.send(DD, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: DO
                      }), uO()
                    },
                    t: QO
                  }, DO)
                })), !jO && (0, aH.jsx)(gL, {
                  cards: pO,
                  activeName: iO,
                  canStart: AO.change,
                  waitSeconds: RO.change,
                  leave: uO,
                  t: QO
                })]
              })]
            })]
          })]
        })
      })
    }
    var EL = MO(4987);
    const PL = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        VS: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      xL = Object.keys(PL),
      XL = new Set([...Object.keys(qD), ...[...UD.Press.recipes, ...UD["Wire Mill"].recipes].map((OO => OO.output))]),
      pL = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      wL = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      CL = / Bar$|Alloy$/,
      ZL = /Porkchop|Beef|Mutton|Venison|Steak/,
      KL = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const UL = (0, TO.memo)((function(OO) {
      let {
        item: DO,
        name: MO,
        amount: TO,
        selected: SO,
        small: HO,
        onPick: IO
      } = OO;
      return (0, aH.jsxs)("button", {
        type: "button",
        className: aS()("Baf2TermTile", {
          On: SO,
          Small: HO
        }),
        "aria-label": `${MO}: ${TO}`,
        "aria-pressed": SO,
        onClick: () => {
          IO(DO)
        },
        children: [(0, aH.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, aH.jsx)(PS.e, {
            itemName: DO,
            amount: 0
          })
        }), (0, aH.jsx)("span", {
          className: "Baf2TermCount",
          children: HH(TO, 1e4)
        }), !HO && (0, aH.jsx)("span", {
          className: "Baf2TermName",
          children: MO
        })]
      })
    }));

    function sL(OO) {
      let {
        store: DO,
        close: MO,
        send: SO
      } = OO;
      const {
        t: HO
      } = (0, zS.E)(), {
        isTouchScreen: IO
      } = (0, SS.n)(["isTouchScreen"]);
      ! function(OO) {
        const [DO, MO] = (0, TO.useState)(OO.version);
        (0, TO.useEffect)((() => (MO(OO.version), OO.subscribe((() => {
          MO(OO.version)
        })))), [OO])
      }(DO);
      const [uO, kO] = (0, TO.useState)("all"), [aO, QO] = (0, TO.useState)(!1), [LO, gO] = (0, TO.useState)(""), [zO, EO] = (0, TO.useState)(""), [PO, xO] = (0, TO.useState)(null), [XO, pO] = (0, TO.useState)(!1), [wO, CO, ZO] = function() {
        const OO = (0, TO.useRef)(null),
          [DO, MO] = (0, TO.useState)(!1),
          SO = () => {
            const DO = OO.current;
            MO(null !== DO && DO.scrollLeft + DO.clientWidth < DO.scrollWidth - 1)
          };
        return (0, TO.useEffect)(SO), (0, TO.useEffect)((() => {
          const DO = OO.current;
          if (!DO) return;
          const MO = new ResizeObserver(SO);
          return MO.observe(DO), () => {
            MO.disconnect()
          }
        }), []), [OO, DO, SO]
      }(), KO = (0, TO.useMemo)((() => new Map), [HO]), UO = OO => {
        let DO = KO.get(OO);
        return void 0 === DO && (DO = function(OO, DO) {
          const MO = /^(.+) \((.+)\)$/.exec(OO);
          return MO ? DO(MO[2], MO[1]) : OO
        }((0, JS.f)(HO, OO), ((OO, DO) => HO("buildAFactory2Game:terminalTileKind", {
          kind: OO,
          base: DO
        }))), KO.set(OO, DO)), DO
      }, sO = DO.isReadOnly(), AO = XO && !sO, RO = DO.recent(), jO = DO.items(), eO = zO.trim().toLowerCase(), yO = AO ? DO.heldItems(PO) : ("recent" === uO ? RO : jO).filter((OO => {
        const DO = UO(OO);
        return ("all" === uO || "recent" === uO || function(OO) {
          return GS(OO) ? "farm" : pL.test(OO) ? "nuclear" : CL.test(OO) ? "bars" : ZL.test(OO) ? "farm" : wL.test(OO) ? "VS" : XL.has(OO) ? "parts" : KL.test(OO) ? "farm" : "other"
        }(OO) === uO) && ("" === eO || DO.toLowerCase().includes(eO)) && ("" === LO || DO.toUpperCase().startsWith(LO))
      })), iO = new Set(jO.map((OO => UO(OO).charAt(0).toUpperCase()))), YO = OO => AO ? DO.heldAmount(OO) : DO.amount(OO), WO = !AO && "recent" !== uO && RO.length > 0, fO = function(OO, DO) {
        return null !== OO && DO.includes(OO) ? OO : null
      }(PO, WO ? [...yO, ...RO] : yO), NO = null === fO ? 0 : DO.amount(fO), lO = null === fO ? 0 : YO(fO), dO = (0, TO.useCallback)((OO => {
        xO((DO => DO === OO ? null : OO))
      }), []), qO = OO => lO > 0 || AO && null === fO && "fill" === OO && yO.length > 0, hO = AO ? [
        ["one", HO("buildAFactory2Game:terminalStoreOne")],
        ["stack", HO("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", HO(null === fO ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", HO("buildAFactory2Game:terminalTakeOne")],
        ["stack", HO("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", HO("buildAFactory2Game:terminalFill")]
      ], rO = AO ? HO("buildAFactory2Game:terminalStoreEmpty") : "" !== LO ? HO("buildAFactory2Game:terminalEmptyLetter", {
        letter: LO
      }) : "" !== eO ? HO("buildAFactory2Game:terminalEmptySearch", {
        query: zO
      }) : HO("buildAFactory2Game:terminalEmpty");
      return (0, aH.jsx)(HI.b, {
        close: MO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, aH.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, aH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aH.jsxs)("div", {
              children: [(0, aH.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: HO(DO.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, aH.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, aH.jsx)("span", {
                  className: aS()({
                    Off: AO
                  }),
                  children: HO("buildAFactory2Game:terminalSubtitle", {
                    count: String(DO.siloCount())
                  })
                }), !sO && (0, aH.jsx)("span", {
                  className: aS()({
                    Off: !AO
                  }),
                  children: HO("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !sO && (0, aH.jsx)(EL.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: HO("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: HO("buildAFactory2Game:terminalModeStore")
              }],
              value: AO ? "store" : "take",
              onChange: OO => {
                pO("store" === OO), xO(null)
              },
              ariaLabel: HO("buildAFactory2Game:terminalModes")
            }), (0, aH.jsx)(II.k, {
              onClick: MO
            })]
          }), (0, aH.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, aH.jsxs)("div", {
              className: aS()("Baf2TermTools", {
                Hidden: AO
              }),
              children: [(0, aH.jsx)("div", {
                ref: wO,
                className: aS()("Baf2TermChips", {
                  MoreRight: CO
                }),
                onScroll: ZO,
                children: aO ? (0, aH.jsxs)(aH.Fragment, {
                  children: [(0, aH.jsx)("button", {
                    type: "button",
                    "aria-label": HO("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      QO(!1), gO("")
                    },
                    children: "\u2190"
                  }), [...iO].sort().map((OO => (0, aH.jsx)("button", {
                    type: "button",
                    className: aS()({
                      On: LO === OO
                    }),
                    onClick: () => {
                      gO(LO === OO ? "" : OO)
                    },
                    children: OO
                  }, OO)))]
                }) : (0, aH.jsxs)(aH.Fragment, {
                  children: [(0, aH.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      QO(!0)
                    },
                    children: HO("buildAFactory2Game:terminalLetters")
                  }), xL.map((OO => (0, aH.jsx)("button", {
                    type: "button",
                    className: aS()({
                      On: uO === OO
                    }),
                    onClick: () => {
                      kO(OO)
                    },
                    children: HO(PL[OO])
                  }, OO)))]
                })
              }), !IO && (0, aH.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: zO,
                placeholder: HO("buildAFactory2Game:terminalSearch"),
                "aria-label": HO("buildAFactory2Game:terminalSearch"),
                onChange: OO => {
                  EO(OO.target.value)
                },
                onKeyDown: OO => {
                  OO.stopPropagation()
                }
              }), (0, aH.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": HO("buildAFactory2Game:terminalResort"),
                title: HO("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  DO.resort()
                },
                children: "\u21c5"
              })]
            }), WO && (0, aH.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, aH.jsx)("span", {
                children: HO(PL.recent)
              }), RO.map((OO => (0, aH.jsx)(UL, {
                item: OO,
                name: UO(OO),
                amount: DO.amount(OO),
                selected: fO === OO,
                small: !0,
                onPick: dO
              }, OO)))]
            }), (0, aH.jsx)("div", {
              className: "Baf2TermTiles",
              children: yO.length > 0 ? yO.map((OO => (0, aH.jsx)(UL, {
                item: OO,
                name: UO(OO),
                amount: YO(OO),
                selected: fO === OO,
                onPick: dO
              }, OO))) : (0, aH.jsx)("p", {
                className: "Baf2TermEmpty",
                children: rO
              })
            }), (0, aH.jsxs)("div", {
              className: aS()("Baf2TermActions", {
                Hidden: AO && 0 === yO.length
              }),
              children: [(0, aH.jsx)("span", {
                className: "Baf2TermPicked",
                children: sO ? (0, aH.jsxs)(aH.Fragment, {
                  children: [null !== fO && NO > 0 ? UO(fO) : HO("buildAFactory2Game:terminalVisiting"), (0, aH.jsx)("small", {
                    children: HO("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== fO ? (0, aH.jsxs)(aH.Fragment, {
                  children: [UO(fO), (0, aH.jsx)("small", {
                    children: HO("buildAFactory2Game:terminalStored", {
                      amount: NO.toLocaleString()
                    })
                  })]
                }) : HO(AO ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !sO && hO.map((OO => {
                let [MO, TO] = OO;
                const HO = "fill" === MO ? II.m : II.f;
                return (0, aH.jsx)(HO, {
                  className: "Baf2TermTake",
                  disabled: !qO(MO),
                  onClick: () => {
                    (OO => {
                      qO(OO) && SO(null === fO ? DO.putAll() : AO ? DO.put(OO, fO) : DO.take(OO, fO))
                    })(MO)
                  },
                  children: TO
                }, MO)
              }))]
            })]
          })]
        })
      })
    }

    function AL(OO) {
      let {
        kind: DO,
        icon: MO,
        label: TO,
        number: SO,
        preview: HO,
        note: IO,
        tone: uO = null,
        share: kO,
        onExplain: aO
      } = OO;
      return (0, aH.jsxs)("button", {
        type: "button",
        className: aS()("NxLane", DO, {
          Warn: "warn" === uO,
          Danger: "danger" === uO
        }),
        onClick: aO,
        children: [(0, aH.jsxs)("span", {
          className: "NxLaneHead",
          children: [MO, (0, aH.jsx)("span", {
            className: "NxLaneLabel",
            children: TO
          })]
        }), (0, aH.jsxs)("span", {
          className: "NxLaneNum",
          children: [SO, HO && (0, aH.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", HO]
          })]
        }), (0, aH.jsx)("span", {
          className: "NxLaneNote",
          children: IO
        }), void 0 !== kO && (0, aH.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, kO)) + "%"
          }
        })]
      })
    }

    function RL(OO) {
      let {
        kind: DO,
        step: MO,
        short: TO,
        planned: SO
      } = OO;
      return (0, aH.jsx)("i", {
        className: aS()("NxPipe", DO, `Step${MO}`, {
          Short: TO,
          Planned: SO
        }),
        "aria-hidden": "true"
      })
    }

    function jL(OO) {
      let {
        max: DO,
        bands: MO,
        ticks: TO,
        now: SO,
        settle: HO,
        settleTone: IO,
        onExplain: uO
      } = OO;
      const kO = OO => Math.max(0, Math.min(DO, OO)) / DO * 100 + "%";
      let aO = 0;
      return (0, aH.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: uO,
        children: [(0, aH.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [MO.map((OO => {
            const DO = {
              bottom: kO(aO),
              height: `calc(${kO(OO.upTo)} - ${kO(aO)})`
            };
            return aO = OO.upTo, (0, aH.jsx)("i", {
              className: aS()("NxGaugeBand", OO.kind),
              style: DO
            }, OO.kind)
          })), null !== SO && (0, aH.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: kO(SO)
            }
          }), void 0 !== HO && null !== HO && (0, aH.jsx)("i", {
            className: aS()("NxGaugeSettle", {
              Bad: "bad" === IO
            }),
            style: {
              bottom: kO(HO)
            }
          })]
        }), (0, aH.jsx)("span", {
          className: "NxGaugeTicks",
          children: TO.map((OO => (0, aH.jsx)("small", {
            style: {
              bottom: kO(OO)
            },
            children: OO
          }, OO)))
        })]
      })
    }

    function eL(OO) {
      const [DO, MO] = (0, TO.useState)(null), [SO, HO] = (0, TO.useState)((() => {
        try {
          return null === window.localStorage.getItem(OO)
        } catch {
          return !1
        }
      })), IO = (0, TO.useRef)(null);
      (0, TO.useEffect)((() => () => {
        null !== IO.current && clearTimeout(IO.current)
      }), []);
      const uO = (0, TO.useCallback)((DO => {
          MO(DO), HO(!1);
          try {
            window.localStorage.setItem(OO, "1")
          } catch {}
          null !== IO.current && clearTimeout(IO.current), IO.current = setTimeout((() => {
            IO.current = null, MO(null)
          }), 5e3)
        }), [OO]),
        kO = (0, TO.useCallback)(((DO, MO) => {
          const TO = `${OO}:${DO}`;
          try {
            if (null !== window.localStorage.getItem(TO)) return;
            window.localStorage.setItem(TO, "1")
          } catch {
            return
          }
          uO(MO)
        }), [uO, OO]);
      return {
        explained: DO,
        hinting: SO,
        explain: uO,
        explainOnce: kO
      }
    }

    function yL(OO) {
      let {
        text: DO,
        tone: MO,
        explained: TO
      } = OO;
      return (0, aH.jsxs)("p", {
        className: aS()("NxStatus", null === TO ? MO : "Explain"),
        "aria-live": "polite",
        children: [null !== TO && (0, aH.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== TO && void 0 !== TO ? TO : DO]
      })
    }
    const iL = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function YL(OO, DO) {
      const MO = Number(OO[DO]);
      return 1 === MO || 2 === MO || 3 === MO ? MO : 0
    }

    function WL(OO) {
      return !!Dk("reactor", OO.baf2RxNeed) || void 0 !== OO.baf2RxLayout && OO.baf2RxNeed.some((OO => {
        let [DO, MO] = OO;
        return MO > 0 && iL.includes(DO)
      }))
    }
    const fL = "buildAFactory2Game:";

    function NL(OO) {
      let {
        status: DO,
        store: MO,
        busy: TO
      } = OO;
      const {
        t: SO
      } = (0, zS.E)();
      return function(OO) {
        return 0 !== (OO.baf2RxFlags & lO) && (!OO.baf2RxFormed || void 0 !== OO.baf2RxLayout)
      }(DO) ? (0, aH.jsx)(II.m, {
        disabled: !WL(DO) || TO,
        onClick: () => {
          MO.tap("fill", (() => {
            MO.send("fill")
          }))
        },
        children: SO(void 0 !== DO.baf2RxLayout ? `${fL}rxFillLayout` : `${fL}rxFill`)
      }) : null
    }

    function lL(OO) {
      let {
        status: DO,
        store: MO,
        readOnly: SO,
        bare: HO = !1
      } = OO;
      const {
        t: IO
      } = (0, zS.E)(), uO = DO.baf2RxLayout, [kO, aO, QO] = DO.baf2RxDims, LO = (0, TO.useMemo)((() => {
        if (void 0 === uO) return 0;
        const OO = Uint8Array.from(uO, ((OO, DO) => YL(uO, DO)));
        return Yu([kO - 2, aO - 2, QO - 2], OO).max
      }), [uO, kO, aO, QO]);
      return void 0 === uO ? null : (0, aH.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!HO && (0, aH.jsx)("span", {
          className: "Baf2RxHint",
          children: IO(`${fL}rxLayoutLine`, {
            amount: kk(LO)
          })
        }), !SO && (0, aH.jsx)(II.f, {
          onClick: () => {
            MO.send("layout", 0)
          },
          children: IO(`${fL}rxLayoutHide`)
        })]
      })
    }
    const dL = "buildAFactory2Game:",
      qL = {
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

    function hL(OO) {
      let {
        id: DO,
        title: MO,
        body: TO,
        bodyParams: SO,
        yes: HO,
        cancel: IO,
        confirm: uO
      } = OO;
      const {
        t: kO
      } = (0, zS.E)();
      return (0, aH.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": DO,
        children: [(0, aH.jsx)("h3", {
          id: DO,
          children: kO(MO)
        }), (0, aH.jsx)("p", {
          children: kO(TO, SO)
        }), (0, aH.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, aH.jsx)(II.i, {
            onClick: IO,
            children: kO(`${dL}rxCancel`)
          }), (0, aH.jsx)(II.R, {
            onClick: uO,
            children: kO(HO)
          })]
        })]
      })
    }

    function rL(OO) {
      const [DO, MO] = (0, TO.useState)((() => OO.get()));
      return (0, TO.useEffect)((() => (MO(OO.get()), OO.subscribe((() => {
        MO(OO.get())
      })))), [OO]), DO
    }

    function cL(OO) {
      let {
        kind: DO,
        cap: MO,
        busy: SO = !1,
        whyNot: HO = null,
        apart: IO
      } = OO;
      const {
        t: uO
      } = (0, zS.E)(), [kO, aO] = (0, TO.useState)(!1), QO = null !== HO, LO = (0, TO.useRef)(null);
      if ((0, TO.useEffect)((() => {
          QO && aO(!1)
        }), [QO]), (0, TO.useLayoutEffect)((() => {
          var OO;
          const DO = null === (OO = LO.current) || void 0 === OO ? void 0 : OO.firstElementChild;
          QO ? null === DO || void 0 === DO || DO.setAttribute("aria-disabled", "true") : SO || null === DO || void 0 === DO || DO.removeAttribute("aria-disabled")
        })), !kO || QO) return (0, aH.jsx)("span", {
        ref: LO,
        className: "Baf2RxApartWrap",
        children: (0, aH.jsx)(II.i, {
          disabled: SO,
          className: aS()({
            Baf2RxNotYet: QO
          }),
          onClick: () => {
            HO ? HO() : aO(!0)
          },
          children: uO(`${dL}rxApart`)
        })
      });
      const gO = "battery" === DO,
        zO = void 0 === MO ? `${dL}batApartConfirmBodyPlan` : `${dL}batApartConfirmBody`;
      return (0, aH.jsx)(hL, {
        id: `baf2ApartTitle_${DO}`,
        title: gO ? `${dL}batApartConfirmTitle` : `${dL}rxApartConfirmTitle`,
        body: gO ? zO : `${dL}rxApartConfirmBody`,
        bodyParams: void 0 === MO ? void 0 : {
          cap: MO
        },
        yes: `${dL}rxApart`,
        cancel: () => {
          aO(!1)
        },
        confirm: () => {
          aO(!1), IO()
        }
      })
    }

    function JL(OO) {
      let {
        mood: DO,
        big: MO
      } = OO;
      const TO = qL[DO],
        SO = [];
      return TO.rows.forEach(((OO, DO) => {
        for (let MO = 0; MO < OO.length; MO++) "." !== OO[MO] && SO.push((0, aH.jsx)("rect", {
          x: MO + 1,
          y: DO + 1,
          width: 1,
          height: 1,
          fill: "w" === OO[MO] ? "#8fd3ff" : TO.colour
        }, `${MO},${DO}`))
      })), (0, aH.jsxs)("svg", {
        className: aS()("Baf2RxFace", {
          Big: MO,
          Alarm: "alarm" === DO
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, aH.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, aH.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), SO]
      })
    }

    function BL(OO) {
      return SH(OO, "+").replace("+", "")
    }

    function mL(OO) {
      let {
        kind: DO,
        dims: MO,
        cap: TO,
        disabled: SO,
        compact: HO,
        resize: IO
      } = OO;
      const {
        t: uO
      } = (0, zS.E)(), {
        min: kO,
        max: aO
      } = eM(DO), QO = Math.min(TO, aO), LO = [`${dL}rxWide`, `${dL}rxTall`, `${dL}rxDeep`], gO = {
        w: String(MO[0]),
        h: String(MO[1]),
        d: String(MO[2]),
        blocks: String(uk(DO, MO))
      };
      return (0, aH.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, aH.jsx)("div", {
          className: "Baf2RxSteppers",
          children: MO.map(((OO, DO) => {
            const HO = TO => {
                const SO = [MO[0], MO[1], MO[2]];
                SO[DO] = OO + TO, IO(SO)
              },
              gO = OO >= QO;
            return (0, aH.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, aH.jsx)("button", {
                type: "button",
                "aria-label": uO(`${dL}rxSmaller`),
                disabled: SO || OO <= kO,
                onClick: () => {
                  HO(-1)
                },
                children: "\u2212"
              }), (0, aH.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [OO, (0, aH.jsx)("small", {
                  children: uO(LO[DO])
                })]
              }), (0, aH.jsx)("button", {
                type: "button",
                "aria-label": uO(`${dL}rxBigger`),
                disabled: SO || gO,
                onClick: () => {
                  HO(1)
                },
                children: gO && TO < aO ? "\ud83d\udd12" : "+"
              })]
            }, LO[DO])
          }))
        }), !HO && (0, aH.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === DO ? uO(`${dL}rxSizeLine`, {
            ...gO,
            water: String(Ik(MO))
          }) : uO(`${dL}batSizeLine`, gO)
        })]
      })
    }

    function FL(OO) {
      let {
        on: DO,
        label: MO,
        disabled: TO,
        locked: SO,
        pending: HO,
        toggle: IO
      } = OO;
      return (0, aH.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": DO,
        disabled: TO,
        "aria-disabled": SO || void 0,
        className: aS()("Baf2RxSwitch", {
          On: DO,
          Locked: SO,
          Pending: HO
        }),
        onClick: IO,
        children: [(0, aH.jsx)("span", {
          className: "Baf2RxKnob"
        }), MO]
      })
    }
    const tL = "buildAFactory2Game:",
      oL = .95;

    function vL(OO, DO) {
      return 0 !== (OO.baf2RxFlags & DO)
    }

    function VL(OO) {
      return "cryo" === OO ? HD.o : HD.q
    }

    function bL(OO) {
      var DO, MO, TO, SO, HO, IO, uO, kO, aO;
      return OO.baf2RxCryo ? {
        bL: "cryo",
        usePerS: null !== (SO = OO.baf2RxCryoUse) && void 0 !== SO ? SO : 0,
        needPerS: null !== (HO = OO.baf2RxCryoNeed) && void 0 !== HO ? HO : 0,
        inPerS: null !== (IO = OO.baf2RxCryoIn) && void 0 !== IO ? IO : 0,
        stored: null !== (uO = OO.baf2RxCryoStored) && void 0 !== uO ? uO : 0,
        makersShort: null !== (kO = OO.baf2RxMixersShort) && void 0 !== kO ? kO : 0,
        waterBeside: null !== (aO = OO.baf2RxWaterUse) && void 0 !== aO ? aO : 0,
        pct: OO.baf2RxWater
      } : {
        bL: "water",
        usePerS: null !== (DO = OO.baf2RxWaterUse) && void 0 !== DO ? DO : 0,
        needPerS: null !== (MO = OO.baf2RxWaterNeed) && void 0 !== MO ? MO : 0,
        inPerS: OO.baf2RxWaterIn,
        stored: OO.baf2RxWaterStored,
        makersShort: null !== (TO = OO.baf2RxCondensersShort) && void 0 !== TO ? TO : 0,
        waterBeside: 0,
        pct: OO.baf2RxWater
      }
    }

    function GL(OO) {
      const DO = "running" === OO.baf2RxState || "idle" === OO.baf2RxState;
      return OO.baf2RxFormed && OO.baf2RxTarget !== OO.baf2RxThrottle && DO ? nL(OO, OO.baf2RxTarget) : null
    }

    function nL(OO, DO) {
      const [MO, TO, SO, , , , HO, , IO] = OO.baf2RxStats, uO = vL(OO, fO), kO = bL(OO), aO = kO.pct / 100, {
        gen: QO,
        out: LO,
        load: gO
      } = function(OO, DO, MO, TO) {
        const SO = MO ? su : 1,
          HO = Math.min(OO.fuelHeat * SO * Math.max(0, Math.min(1, DO)), OO.size * SO);
        return {
          gen: HO,
          out: HO,
          load: Bu(HO, OO.cooling, TO)
        }
      }({
        fuelHeat: MO,
        cooling: TO,
        size: SO
      }, DO / 100, uO, aO), zO = Fu(HO || iu(...OO.baf2RxDims)), EO = OO.baf2RxHeat, PO = Math.abs(gO - EO), xO = function(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : HD.q;
        const HO = MO ? su : 1,
          IO = Math.min(OO.fuelHeat * HO * DO / 100, OO.size * HO),
          uO = IO,
          kO = OO.fuelHeat * HO,
          aO = OO.cooling * Ju(TO.pct / 100),
          QO = kO > 0 && aO < OO.size * HO ? Math.floor(100 * aO / kO) : 100,
          LO = IO * SO - TO.inPerS;
        return {
          out: uO,
          hotAbove: QO >= 100 ? null : Math.max(0, QO),
          waterSecs: TO.pct >= 100 && LO > 1e-6 ? Math.max(0, TO.stored) / LO : null
        }
      }({
        fuelHeat: MO,
        cooling: TO,
        size: SO
      }, DO, uO, {
        pct: kO.pct,
        inPerS: kO.inPerS,
        stored: kO.stored
      }, VL(kO.bL));
      return {
        pct: DO,
        out: LO,
        coolPerS: QO * VL(kO.bL),
        pelletsPerMin: IO > 0 ? LO / IO * 60 : 0,
        settle: gO,
        settleS: PO > 2 ? zO * Math.log(PO / 2) : 0,
        overheatS: gO > 100 && EO < 100 ? zO * Math.log((gO - EO) / (gO - 100)) : null,
        hotAbove: xO.hotAbove,
        coolantSecs: xO.waterSecs
      }
    }

    function Og(OO) {
      return OO.baf2RxThrottle <= 0 && "running" !== OO.baf2RxState ? 0 : nL(OO, OO.baf2RxTarget).pelletsPerMin / 60
    }

    function Dg(OO, DO) {
      if (OO <= 0 || DO <= 0) return 0;
      const MO = OO / DO;
      return MO < .25 ? 1 : MO < .5 ? 2 : MO < .8 ? 3 : 4
    }

    function Mg(OO, DO) {
      const MO = {};
      for (const [TO, SO] of Object.entries(DO.params)) MO[TO] = "time" === TO ? uH(OO, SO) : "amount" === TO ? kk(SO) : String(Math.round(SO));
      return OO(DO.key, MO)
    }

    function Tg(OO, DO) {
      return {
        key: `${tL}${OO}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: DO
      }
    }

    function Sg(OO) {
      var DO;
      const MO = vL(OO, fO),
        TO = "running" === OO.baf2RxState,
        SO = Vu(OO),
        HO = OO.baf2RxHeat;
      var IO;
      if (TO && HO > Ku) return {
        key: null !== (IO = SO.fix) && void 0 !== IO ? IO : `${tL}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const uO = TO ? nL(OO, OO.baf2RxTarget).coolantSecs : null,
        kO = "cryo" === bL(OO).bL;
      if (null !== uO && uO >= 1 && uO <= 30) return Tg(kO ? "rxWarnCryo" : "rxWarnWater", "bad");
      const aO = eu(iu(...OO.baf2RxDims)).waste,
        QO = TO ? Mk(OO, aO, Og(OO)).fullInS : null;
      if (null !== QO && QO <= 120 && OO.baf2RxWaste >= .5 * aO) return Tg("rxWarnWaste", "warn");
      if (null !== uO && uO >= 1) return Tg(kO ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: uO
      });
      const LO = "noWater" === OO.baf2RxState && HO > Ku;
      if (OO.baf2RxDamage >= 1 && !LO) return Tg("rxDamagedHeals", "warn", {
        pct: OO.baf2RxDamage
      });
      if (OO.baf2RxCryoCut) return Tg("rxFix_cryoCut", "warn");
      const gO = bL(OO);
      if ("noWater" === OO.baf2RxState && "cryo" === gO.bL) return Tg("noWater" === OO.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const zO = SO.fix === `${tL}rxFix_scramCool` || "idle" === OO.baf2RxState && OO.baf2RxTarget <= 0;
      if (zO && OO.baf2RxFuel <= 0) return Tg("rxFix_noFuel", "warn");
      if (zO && OO.baf2RxWaterIn <= 0 && (null !== (DO = OO.baf2RxCryoIn) && void 0 !== DO ? DO : 0) <= 0) return Tg("rxFix_noWater", "warn");
      const EO = SO.fix === `${tL}rxFix_scramCool` ? Gu(OO) : null;
      if (null !== EO) return {
        key: EO.key,
        params: {
          amount: EO.amount
        },
        tone: "info"
      };
      if ("running" !== OO.baf2RxState && "idle" !== OO.baf2RxState && null !== SO.fix) return {
        key: SO.fix,
        params: {},
        tone: "scram" === OO.baf2RxState ? "info" : LO ? "bad" : "warn"
      };
      var PO;
      if ("idle" === OO.baf2RxState && OO.baf2RxTarget <= 0) return {
        key: null !== (PO = SO.fix) && void 0 !== PO ? PO : `${tL}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const xO = OO.baf2RxCryoStarved;
      if ("cryo" === gO.bL && xO && gO.needPerS > 0 && gO.usePerS < oL * gO.needPerS) return Tg("noWater" === xO ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const XO = "cryo" === gO.bL,
        pO = gO.needPerS > 0 && gO.usePerS < oL * gO.needPerS;
      if (XO ? pO || gO.makersShort > 0 && gO.pct < 100 : gO.pct < 100) {
        const DO = XO && pO ? Math.floor(100 * gO.usePerS / gO.needPerS) : Math.min(100, gO.pct);
        if (gO.makersShort > 0) {
          return Tg(`${XO?"rxCryoShortLine":"rxWaterShortLine"}${1===gO.makersShort?"One":""}${!XO&&OO.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: DO,
            count: gO.makersShort
          })
        }
        return Tg(XO ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: DO
        })
      }
      const wO = function(OO) {
        const [DO, MO, TO] = OO.baf2RxStats, SO = bL(OO), HO = mu({
          fuelHeat: DO,
          cooling: MO,
          size: TO
        }, "cryo" === SO.bL ? HD.e : 1, !0);
        return Math.max(0, HO * VL(SO.bL) - SO.inPerS)
      }(OO);
      if (MO && wO > 0) return Tg("cryo" === gO.bL ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(wO)
      });
      if (HO >= ru) return Tg("rxHotLine", "warn");
      const CO = nL(OO, OO.baf2RxTarget);
      var ZO;
      if (null !== CO.overheatS) return Tg("rxWillOverheat", "bad", {
        pct: OO.baf2RxTarget,
        time: CO.overheatS,
        safe: null !== (ZO = CO.hotAbove) && void 0 !== ZO ? ZO : 100
      });
      if (Math.abs(CO.settle - HO) >= 3) return Tg("rxSettling", "info", {
        pct: OO.baf2RxTarget,
        heat: Math.round(CO.settle),
        time: CO.settleS
      });
      const KO = Gu(OO);
      if (null !== KO) return {
        key: KO.key,
        params: {
          amount: KO.amount
        },
        tone: "info"
      };
      const UO = function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== DO && ("running" !== DO || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === OO.rods ? `${tu}rxLimitNoRods` : `${tu}rxLimit_${hu(OO)}`
      }({
        rods: OO.baf2RxStats[3],
        ...bu(OO)
      }, OO.baf2RxState, OO.baf2RxOut >= oL * OO.baf2RxMaxNow, !1);
      if (UO === `${tL}rxLimit_size`) {
        const [DO, , MO, TO] = OO.baf2RxStats, SO = TO > 0 && DO > 0 ? Math.ceil(MO / (DO / TO) - 1e-9) : TO, HO = OO.baf2RxDims.every((OO => OO >= eM("reactor").max));
        if (SO < TO) return Tg(HO ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: SO,
          have: TO
        });
        if (HO) return Tg("rxLimit_sizeMax", "info")
      }
      return null !== UO ? {
        key: UO,
        params: {},
        tone: "info"
      } : Tg("rxSteady", "ok", {
        pct: OO.baf2RxTarget
      })
    }

    function Hg(OO) {
      var DO;
      if (OO.melted) return Tg("rxMeltedBody", "bad");
      if (-1 === OO.bad) return Tg("rxFix_noRoom", "warn");
      if (OO.bad > 0) return Tg(1 === OO.bad ? "rxBadOne" : "rxBad", "warn", {
        count: OO.bad
      });
      if (OO.left > 0) {
        const DO = 1 === OO.left ? "One" : "";
        return Tg(OO.canFill ? `rxPlanLeft${DO}` : `rxPlanLeftNoFill${DO}`, "info", {
          count: OO.left
        })
      }
      if (0 === OO.rods) return Tg("rxLimitNoRods", "warn");
      const MO = null !== (DO = OO.idle) && void 0 !== DO ? DO : 0;
      return MO > 0 ? Tg(1 === MO ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: MO
      }) : Tg("rxPlanReady", "ok")
    }

    function Ig(OO) {
      return Math.floor(Math.max(0, OO[1] - 1) / 2)
    }

    function ug(OO) {
      if (OO >= fu && OO < Nu) {
        const DO = OO - fu;
        return {
          key: 0 === DO ? `${tL}rxWhy_rodAlone` : 1 === DO ? `${tL}rxWhy_rodOne` : `${tL}rxWhy_rod`,
          params: {
            count: String(DO),
            heat: String(Eu * (1 + Pu * DO))
          }
        }
      }
      return OO === Nu ? {
        key: `${tL}rxWhy_channel`,
        params: {
          amount: String(Xu)
        }
      } : OO === lu ? {
        key: `${tL}rxWhy_deadChannel`,
        params: {}
      } : OO === du ? {
        key: `${tL}rxWhy_graphite`,
        params: {}
      } : {
        key: `${tL}rxWhy_core`,
        params: {}
      }
    }
    const kg = "buildAFactory2Game:";

    function ag(OO, DO) {
      return 0 !== (OO.baf2RxFlags & DO)
    }

    function Qg(OO) {
      let {
        status: DO,
        pending: MO,
        store: TO,
        explain: SO
      } = OO;
      const {
        t: HO
      } = (0, zS.E)(), IO = ag(DO, WO), uO = DO.baf2RxTarget, kO = DO.baf2RxThrottle, aO = function(OO) {
        return {
          press: () => {
            OO.throttlePress()
          },
          drag: DO => {
            OO.throttleDrag(DO)
          },
          release: () => {
            OO.throttleRelease()
          }
        }
      }(TO), QO = null === (LO = nL(DO, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, LO - 10),
        red: LO
      };
      var LO;
      return (0, aH.jsxs)("div", {
        className: aS()("Baf2RxThrottle", {
          Off: IO
        }),
        onClick: () => {
          IO && SO(`${kg}rxWhy_startFirst`)
        },
        children: [(0, aH.jsx)("span", {
          className: "HideNarrow",
          children: HO(`${kg}rxThrottle`)
        }), (0, aH.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, aH.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: uO,
            disabled: IO,
            style: IO ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": HO(`${kg}rxThrottle`),
            onPointerDown: () => {
              aO.press();
              const OO = () => {
                window.removeEventListener("pointerup", OO), window.removeEventListener("pointercancel", OO), aO.release()
              };
              window.addEventListener("pointerup", OO), window.addEventListener("pointercancel", OO)
            },
            onKeyUp: aO.release,
            onChange: OO => {
              aO.drag(Number(OO.target.value))
            }
          }), (0, aH.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${QO.amber}%, #ffb020 ${QO.amber}% ${QO.red}%, #ff3b30 ${QO.red}%)`
            },
            "aria-hidden": "true"
          }), (0, aH.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${kO}% + ${8*(1-kO/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, aH.jsxs)("b", {
          children: [`${uO}%`, (0, aH.jsx)("i", {
            className: aS()("Baf2RxPendingDot", {
              On: MO
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function Lg(OO) {
      let {
        status: DO
      } = OO;
      const {
        t: MO
      } = (0, zS.E)(), TO = nL(DO, DO.baf2RxTarget), SO = bL(DO).bL, HO = MO("cryo" === SO ? `${kg}rxRateCryo` : `${kg}rxRateWater`, {
        rate: BL(TO.coolPerS)
      }), IO = MO(`${kg}rxChain`, {
        pct: String(DO.baf2RxTarget),
        out: kk(TO.out),
        heat: String(Math.round(TO.settle)),
        coolant: HO
      }), uO = null !== TO.coolantSecs ? TO.coolantSecs >= 1 ? MO("cryo" === SO ? `${kg}rxThrottleCryoOut` : `${kg}rxThrottleWaterOut`, {
        time: uH(MO, TO.coolantSecs)
      }) : MO("cryo" === SO ? `${kg}rxThrottleCryoDry` : `${kg}rxThrottleWaterDry`) : null;
      return (0, aH.jsxs)("p", {
        className: "Baf2RxChain",
        children: [IO, null !== uO ? (0, aH.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", uO]
        }) : (0, aH.jsxs)("span", {
          children: [" \xb7 ", MO(`${kg}rxChainPellets`, {
            amount: ak(TO.pelletsPerMin)
          })]
        })]
      })
    }

    function gg(OO) {
      let {
        view: DO,
        store: MO,
        explain: SO,
        explainOnce: HO
      } = OO;
      const {
        t: IO
      } = (0, zS.E)(), {
        status: uO
      } = DO, [kO, aO] = (0, TO.useState)(!1), QO = ag(uO, WO), gO = ag(uO, fO), zO = !ag(uO, dO), EO = uO.baf2RxHeat > 100;
      return (0, aH.jsxs)(aH.Fragment, {
        children: [(0, aH.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, aH.jsx)(Qg, {
            status: uO,
            pending: DO.throttlePending,
            store: MO,
            explain: SO
          }), (0, aH.jsx)(FL, {
            on: gO,
            label: gO ? IO(`${kg}rxOdLeft`, {
              time: uH(IO, uO.baf2RxOdLeft)
            }) : IO(`${kg}rxOverdrive`),
            locked: zO,
            pending: 0 !== (DO.pendingFlags & fO),
            toggle: () => {
              zO ? SO(`${kg}rxOverdriveTier`, {
                amount: String(LO(13))
              }) : gO ? MO.setFlag(fO, !1) : DO.odConfirmed ? MO.setFlag(fO, !0) : aO(!0)
            }
          }), QO || DO.startGuard ? (0, aH.jsx)(II.r, {
            disabled: DO.busy.has("start") || DO.startGuard,
            onClick: () => {
              MO.tap("start", (() => {
                MO.setFlag(WO, !1)
              }))
            },
            children: IO(DO.startGuard ? `${kg}rxStarting` : `${kg}rxStart`)
          }) : (0, aH.jsx)("span", {
            className: aS()("Baf2RxScram", {
              Pulse: EO
            }),
            children: (0, aH.jsx)(II.R, {
              onClick: () => {
                MO.shutDown()
              },
              children: IO(`${kg}rxScram`)
            })
          })]
        }), (0, aH.jsx)(Lg, {
          status: uO
        }), kO && (0, aH.jsx)(hL, {
          id: "baf2RxOdTitle",
          title: `${kg}rxOdConfirmTitle`,
          body: `${kg}rxOdConfirmBody`,
          yes: `${kg}rxOdConfirm`,
          cancel: () => {
            aO(!1)
          },
          confirm: () => {
            aO(!1), MO.tap("odConfirm", (() => {
              MO.confirmOverdrive(), MO.setFlag(fO, !0)
            })), HO(`${kg}rxWhy_overdrive`)
          }
        })]
      })
    }

    function zg(OO) {
      let {
        view: DO,
        store: MO,
        keepSize: TO
      } = OO;
      const {
        t: SO
      } = (0, zS.E)(), {
        status: HO
      } = DO;
      return (0, aH.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, aH.jsx)(mL, {
          kind: "reactor",
          dims: DO.dims,
          cap: HO.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: OO => {
            MO.resize(OO)
          }
        }), TO ? (0, aH.jsx)(II.i, {
          onClick: TO,
          children: SO(`${kg}rxKeepSize`)
        }) : (0, aH.jsxs)(aH.Fragment, {
          children: [(0, aH.jsx)(FL, {
            on: DO.guide,
            label: SO(`${kg}rxGuide`),
            toggle: () => {
              MO.toggleGuide()
            }
          }), ag(HO, hO) && (0, aH.jsx)(FL, {
            on: DO.starter,
            label: SO(`${kg}rxStarter`),
            toggle: () => {
              MO.toggleStarter()
            }
          }), (0, aH.jsx)(NL, {
            status: HO,
            store: MO,
            busy: DO.busy.has("fill")
          })]
        })]
      })
    }

    function Eg(OO) {
      let {
        need: DO,
        kind: MO = "reactor",
        explain: TO
      } = OO;
      const {
        t: SO
      } = (0, zS.E)(), HO = DO.length <= 3, IO = DO.reduce(((OO, DO) => {
        let [, MO] = DO;
        return OO + MO
      }), 0);
      return (0, aH.jsxs)("div", {
        className: aS()("Baf2RxParts", {
          Compact: !HO
        }),
        onClick: () => {
          TO("battery" === MO ? `${kg}batWhy_store` : `${kg}rxShellHint`)
        },
        children: [IO > 0 && (0, aH.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === IO ? SO(`${kg}rxBlocksOne`) : SO(`${kg}rxBlocks`, {
            blocks: String(IO)
          })
        }), 0 === DO.length ? (0, aH.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: SO("battery" === MO ? `${kg}batPartsDone` : `${kg}rxShellDone`)
        }) : Ok(DO).map((OO => {
          let [DO, MO, TO] = OO;
          const IO = function(OO) {
            const DO = Hk[OO];
            if (void 0 === DO) return null;
            const [MO, TO, SO] = Tk[DO].colour.map((OO => Math.round(255 * OO)));
            return `rgb(${MO}, ${TO}, ${SO})`
          }(DO);
          return (0, aH.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, JS.f)(SO, DO),
            children: [(0, aH.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === IO ? {
                visibility: "hidden"
              } : {
                background: IO
              },
              title: SO(`${kg}rxShopGhost`)
            }), (0, aH.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, aH.jsx)(PS.e, {
                itemName: DO,
                amount: 0
              })
            }), (0, aH.jsx)("span", {
              className: "Baf2RxChipName",
              children: HO ? `${MO} ${uO=(0,JS.f)(SO,DO),uO.replace(/^(Reactor|Battery) (?=\S)/,"")}` : MO
            }), TO >= MO ? (0, aH.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, aH.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: HO ? SO(`${kg}rxShopShort`, {
                count: String(MO - TO)
              }) : "\u2212" + (MO - TO)
            })]
          }, DO);
          var uO
        }))]
      })
    }
    const Pg = "buildAFactory2Game:";

    function xg(OO) {
      var DO, MO, SO, HO, IO, uO, kO;
      let {
        store: aO,
        close: QO
      } = OO;
      const {
        t: LO
      } = (0, zS.E)(), gO = pI(), zO = rL(aO), {
        explained: EO,
        explain: PO
      } = eL("baf2RxExplained"), xO = (0, TO.useCallback)(((OO, DO) => {
        PO(LO(OO, DO))
      }), [PO, LO]), XO = null === zO || void 0 === zO ? void 0 : zO.status, pO = !0 === (null === XO || void 0 === XO ? void 0 : XO.baf2BatReadOnly), wO = OO => {
        XO && gO.send(iO, YO(XO.baf2BatAt, OO))
      }, [CO, ZO, KO] = null !== (DO = null === zO || void 0 === zO ? void 0 : zO.dims) && void 0 !== DO ? DO : [0, 0, 0], UO = kk(null !== (MO = null === zO || void 0 === zO ? void 0 : zO.capacity) && void 0 !== MO ? MO : 0), sO = !0 === (null === XO || void 0 === XO ? void 0 : XO.baf2BatFormed), AO = null !== (SO = null === XO || void 0 === XO ? void 0 : XO.baf2BatStored) && void 0 !== SO ? SO : 0, RO = Math.max(1, null !== (HO = null === XO || void 0 === XO ? void 0 : XO.baf2BatIslandCap) && void 0 !== HO ? HO : 1), jO = Math.min(100, 100 * AO / RO), eO = null === XO || void 0 === XO ? void 0 : XO.baf2BatNetPerS, yO = function(OO, DO, MO) {
        return MO > 0 && DO >= MO ? "full" : void 0 !== OO && OO >= .05 ? "charging" : void 0 !== OO && OO <= -.05 && DO > 0 ? "draining" : "steady"
      }(eO, AO, null !== (IO = null === XO || void 0 === XO ? void 0 : XO.baf2BatIslandCap) && void 0 !== IO ? IO : 0), WO = null !== (uO = null === XO || void 0 === XO ? void 0 : XO.baf2BatMadePerS) && void 0 !== uO ? uO : 0, fO = null !== (kO = null === XO || void 0 === XO ? void 0 : XO.baf2BatUsedPerS) && void 0 !== kO ? kO : 0;
      let NO, lO = {},
        dO = "info";
      if (XO)
        if (sO) "charging" === yO ? (NO = `${Pg}batLine_charging`, lO = {
          time: uH(LO, (RO - AO) / Math.max(.05, null !== eO && void 0 !== eO ? eO : 0))
        }, dO = "ok") : "draining" === yO ? (NO = `${Pg}batLine_draining`, lO = {
          time: uH(LO, AO / Math.max(.05, -(null !== eO && void 0 !== eO ? eO : 0)))
        }, dO = "warn") : NO = "full" === yO ? `${Pg}batLine_full` : AO <= 0 && fO > 0 ? `${Pg}batLine_empty` : `${Pg}batLine_steady`;
        else {
          var qO;
          const OO = Hg({
            left: XO.baf2BatNeed.reduce(((OO, DO) => {
              let [, MO] = DO;
              return OO + MO
            }), 0),
            bad: XO.baf2BatBad,
            rods: 1,
            canFill: !0 === XO.baf2BatCanFill,
            melted: !1
          });
          NO = OO.key, lO = {
            count: String(null !== (qO = OO.params.count) && void 0 !== qO ? qO : 0)
          }, dO = OO.tone
        }
      else NO = `${Pg}batLine_steady`;
      const hO = Math.max(WO, fO, 1);
      return (0, aH.jsx)(HI.b, {
        close: QO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, aH.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, aH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aH.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, aH.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, aH.jsx)(PS.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, aH.jsxs)("div", {
                children: [(0, aH.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: LO(`${Pg}batTitle`)
                }), XO && (0, aH.jsxs)("p", {
                  className: aS()("Baf2RxSubtitle", {
                    good: sO && "charging" === yO,
                    warn: sO && "draining" === yO
                  }),
                  children: [CO, "\xd7", ZO, "\xd7", KO, " \xb7 ", LO(sO ? `${Pg}batState_${yO}` : `${Pg}rxSubPlanShort`)]
                })]
              })]
            }), (0, aH.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [XO && !pO && (0, aH.jsx)(cL, {
                kind: "battery",
                cap: sO ? UO : void 0,
                busy: null === zO || void 0 === zO ? void 0 : zO.busy.has("apart"),
                apart: () => {
                  aO.tap("apart", (() => {
                    wO("apart")
                  }))
                }
              }), (0, aH.jsx)(II.k, {
                onClick: QO
              })]
            })]
          }), zO && XO && (0, aH.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, aH.jsxs)("div", {
              className: aS()("Baf2RxFlow Baf2BatFlow", {
                Plan: !sO
              }),
              children: [(0, aH.jsx)(AL, {
                kind: "Power",
                label: LO(`${Pg}batMade`),
                number: sO ? `\u26a1 ${kk(WO)}/s` : "\u2014",
                note: LO(`${Pg}batMadeNote`),
                share: sO ? WO / hO : void 0,
                onExplain: () => {
                  xO(`${Pg}batWhy_made`)
                }
              }), (0, aH.jsx)(RL, {
                kind: "Power",
                step: sO ? Dg(WO, hO) : 0,
                planned: !sO
              }), (0, aH.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  xO(`${Pg}batWhy_store`)
                },
                children: [(0, aH.jsx)(jL, {
                  max: 100,
                  bands: [{
                    upTo: sO ? jO : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, aH.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, aH.jsx)("b", {
                    className: "Baf2BatStored",
                    children: sO ? LO(`${Pg}batStoredOf`, {
                      amount: kk(AO),
                      cap: kk(XO.baf2BatIslandCap)
                    }) : LO(`${Pg}batWillHold`, {
                      cap: UO
                    })
                  }), (0, aH.jsx)("span", {
                    children: LO(`${Pg}batAdds`, {
                      cap: UO
                    })
                  }), sO && (0, aH.jsx)("small", {
                    children: LO(`${Pg}batBreakNote`, {
                      cap: UO
                    })
                  })]
                })]
              }), (0, aH.jsx)(RL, {
                kind: "Power",
                step: sO ? Dg(fO, hO) : 0,
                planned: !sO
              }), (0, aH.jsx)(AL, {
                kind: "Power",
                label: LO(`${Pg}batUsed`),
                number: sO ? `\u26a1 ${kk(fO)}/s` : "\u2014",
                note: LO(`${Pg}batUsedNote`),
                share: sO ? fO / hO : void 0,
                onExplain: () => {
                  xO(`${Pg}batWhy_used`)
                }
              })]
            }), (0, aH.jsx)(yL, {
              text: LO(NO, lO),
              tone: dO,
              explained: EO
            }), pO ? (0, aH.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: LO(`${Pg}rxNotYours`)
            }) : !sO && (0, aH.jsxs)(aH.Fragment, {
              children: [(0, aH.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, aH.jsx)(mL, {
                  kind: "battery",
                  dims: zO.dims,
                  cap: XO.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: OO => {
                    aO.resize(OO)
                  }
                }), (0, aH.jsx)(FL, {
                  on: zO.guide,
                  label: LO(`${Pg}rxGuide`),
                  toggle: () => {
                    aO.toggleGuide()
                  }
                }), XO.baf2BatCanFill && (0, aH.jsx)(II.m, {
                  disabled: !Dk("battery", XO.baf2BatNeed) || zO.busy.has("fill"),
                  onClick: () => {
                    aO.tap("fill", (() => {
                      wO("fill")
                    }))
                  },
                  children: LO(`${Pg}rxFill`)
                })]
              }), (0, aH.jsx)(Eg, {
                need: XO.baf2BatNeed,
                kind: "battery",
                explain: xO
              })]
            })]
          })]
        })
      })
    }
    const Xg = "buildAFactory2Game:",
      pg = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function wg(OO, DO) {
      return OO === Wu ? null : DO ? "#4a4440" : OO < Nu ? pg[OO - fu] : OO === Nu ? "#3fd0f0" : OO === lu ? "#2c3e4c" : "#55585e"
    }

    function Cg(OO) {
      let {
        inner: DO,
        looks: MO,
        layer: TO,
        setLayer: SO,
        glow: HO,
        melted: IO,
        explain: uO
      } = OO;
      const {
        t: kO
      } = (0, zS.E)(), [aO, QO, LO] = DO, gO = Math.max(0, Math.min(QO - 1, TO)), zO = [];
      for (let PO = 0; PO < LO; PO++)
        for (let OO = 0; OO < aO; OO++) {
          var EO;
          const DO = null !== (EO = MO[(gO * LO + PO) * aO + OO]) && void 0 !== EO ? EO : Wu,
            TO = wg(DO, IO),
            SO = DO >= fu && DO < Nu;
          zO.push(null === TO ? (0, aH.jsx)("circle", {
            cx: OO + .5,
            cy: PO + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${OO},${PO}`) : (0, aH.jsx)("rect", {
            x: OO + .06,
            y: PO + .06,
            width: .88,
            height: .88,
            fill: TO,
            opacity: SO && !IO ? .5 + .5 * HO : 1,
            onClick: OO => {
              OO.stopPropagation();
              const MO = ug(DO);
              uO(MO.key, MO.params)
            }
          }, `${OO},${PO}`))
        }
      return (0, aH.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, aH.jsx)("svg", {
          className: aS()("Baf2RxMapGrid", {
            Melted: IO
          }),
          viewBox: `0 0 ${Math.max(1,aO)} ${Math.max(1,LO)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": kO(`${Xg}rxWhy_core`),
          onClick: () => {
            uO(`${Xg}rxWhy_core`, {})
          },
          children: zO
        }), QO > 1 && (0, aH.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, aH.jsx)("button", {
            type: "button",
            "aria-label": kO(`${Xg}rxLayerDown`),
            disabled: gO <= 0,
            onClick: () => {
              SO(gO - 1)
            },
            children: "\u25bc"
          }), (0, aH.jsxs)("span", {
            children: [(0, aH.jsx)("span", {
              className: "HideNarrow",
              children: kO(`${Xg}rxLayer`, {
                n: String(gO + 1),
                of: String(QO)
              })
            }), (0, aH.jsx)("span", {
              className: "ShowNarrow",
              children: kO(`${Xg}rxLayerShort`, {
                n: String(gO + 1),
                of: String(QO)
              })
            })]
          }), (0, aH.jsx)("button", {
            type: "button",
            "aria-label": kO(`${Xg}rxLayerUp`),
            disabled: gO >= QO - 1,
            onClick: () => {
              SO(gO + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Zg = "buildAFactory2Game:",
      Kg = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: Uu,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: vu,
        kind: "red"
      }],
      Ug = [50, Uu, 100];

    function sg(OO) {
      let {
        stats: DO,
        t: MO,
        explain: TO
      } = OO;
      const SO = hu(DO),
        HO = Math.max(1, DO.fuelHeat, DO.cooling, DO.size),
        IO = [
          ["fuel", `${Zg}rxBarRods`, DO.fuelHeat],
          ["cooling", `${Zg}rxBarCooling`, DO.cooling],
          ["size", `${Zg}rxBarSize`, DO.size]
        ];
      return (0, aH.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          TO(`${Zg}rxWhy_bars`)
        },
        children: [(0, aH.jsx)("span", {
          className: "Baf2RxMostLine",
          children: MO(`${Zg}rxMost`, {
            amount: kk(Math.min(DO.fuelHeat, DO.cooling, DO.size))
          })
        }), (0, aH.jsx)("span", {
          className: "Baf2RxMostBars",
          children: IO.map((OO => {
            let [DO, TO, IO] = OO;
            return (0, aH.jsxs)("span", {
              className: aS()("Baf2RxMostBar", DO, {
                Low: DO === SO
              }),
              children: [(0, aH.jsx)("small", {
                children: MO(TO)
              }), (0, aH.jsx)("i", {
                children: (0, aH.jsx)("b", {
                  style: {
                    width: 100 * IO / HO + "%"
                  }
                })
              })]
            }, DO)
          }))
        })]
      })
    }

    function Ag(OO) {
      var DO;
      let {
        view: MO,
        heat: SO,
        settle: HO,
        settleLine: IO,
        settleBad: uO,
        explain: kO
      } = OO;
      const {
        t: aO
      } = (0, zS.E)(), {
        status: QO
      } = MO, LO = QO.baf2RxAt.join(","), [gO, zO] = (0, TO.useState)((() => Ig(MO.inner)));
      (0, TO.useEffect)((() => {
        zO(Ig(MO.inner))
      }), [LO, MO.inner[1]]);
      const EO = null !== (DO = MO.plan) && void 0 !== DO ? DO : bu(QO),
        PO = MO.plan ? MO.plan.powerPerUnit : QO.baf2RxStats[8],
        xO = null === SO ? null : "alarm" === (XO = ou(QO)) ? "red" : "hot" === XO ? "hot" : "warm" === XO ? "warm" : "cold";
      var XO;
      const pO = !QO.baf2RxFormed && function(OO, DO) {
          return 0 !== (OO.baf2RxFlags & DO)
        }(QO, NO),
        wO = QO.baf2RxDamage,
        CO = QO.baf2RxDamageTrend;
      return (0, aH.jsxs)("div", {
        className: aS()("Baf2RxCore", null !== xO && void 0 !== xO ? xO : "plan"),
        children: [(0, aH.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, aH.jsx)(Cg, {
            inner: MO.inner,
            looks: MO.looks,
            layer: gO,
            setLayer: zO,
            glow: QO.baf2RxFormed ? QO.baf2RxThrottle / 100 : 1,
            melted: pO,
            explain: kO
          }), (0, aH.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              kO(`${Zg}rxWhy_heat`)
            },
            children: [null !== SO ? (0, aH.jsxs)(aH.Fragment, {
              children: [(0, aH.jsx)("b", {
                children: aO(`${Zg}rxHeatPct`, {
                  pct: String(SO)
                })
              }), (0, aH.jsx)("span", {
                className: aS()("Baf2RxBand", xO),
                children: aO(`${Zg}rxBand_${xO}`)
              })]
            }) : (0, aH.jsx)("b", {
              children: aO(`${Zg}rxHeat`)
            }), null !== IO && (0, aH.jsx)("span", {
              className: aS()("Baf2RxSettle", {
                Bad: uO
              }),
              children: IO
            }), wO >= 1 && (0, aH.jsxs)("span", {
              className: aS()("Baf2RxDamage", CO),
              children: [aO(`${Zg}rxDamageLine`, {
                pct: String(wO)
              }), " \xb7 ", aO(`${Zg}rxDamage_${CO}`), (0, aH.jsx)("i", {
                children: (0, aH.jsx)("b", {
                  style: {
                    width: `${Math.min(100,wO)}%`
                  }
                })
              })]
            })]
          }), (0, aH.jsx)(jL, {
            max: vu,
            bands: Kg,
            ticks: Ug,
            now: SO,
            settle: HO,
            settleTone: uO ? "bad" : null,
            onExplain: () => {
              kO(`${Zg}rxWhy_heat`)
            }
          })]
        }), (0, aH.jsx)(sg, {
          stats: EO,
          t: aO,
          explain: kO
        }), PO > 0 && (0, aH.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            kO(`${Zg}rxWhy_perPellet`)
          },
          children: aO(`${Zg}rxPerPellet`, {
            amount: kk(PO)
          })
        })]
      })
    }

    function Rg(OO, DO) {
      var MO;
      if (!OO.baf2RxStore) return {
        note: DO(`${Zg}rxUpTo`, {
          amount: kk(OO.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [TO, SO] = OO.baf2RxStore, HO = SO > 0 ? TO / SO : 0, IO = String(Math.floor(100 * HO)), uO = null !== (MO = OO.baf2RxStoreNetPerS) && void 0 !== MO ? MO : 0, kO = function(OO) {
        var DO, MO;
        const [TO, SO] = null !== (DO = OO.baf2RxStore) && void 0 !== DO ? DO : [0, 0], HO = null !== (MO = OO.baf2RxStoreNetPerS) && void 0 !== MO ? MO : 0;
        return SO > 0 && TO >= SO - 1 ? "running" === OO.baf2RxState ? `${tL}rxStoreFull` : `${tL}rxStoreFullOnly` : HO > .05 ? `${tL}rxStoreLine` : HO < -.05 ? "running" === OO.baf2RxState ? `${tL}rxStoreUsesMore` : `${tL}rxStoreDraining` : `${tL}rxStorePct`
      }(OO);
      return {
        note: DO(kO, kO === `${Zg}rxStoreLine` ? {
          pct: IO,
          time: uH(DO, (SO - TO) / uO)
        } : {
          pct: IO
        }),
        share: HO
      }
    }

    function jg(OO) {
      let {
        view: DO,
        explain: MO,
        preview: TO
      } = OO;
      const {
        t: SO
      } = (0, zS.E)(), {
        status: HO
      } = DO, IO = eu(iu(...DO.dims)), uO = Og(HO), kO = Math.min(Math.round(HO.baf2RxFuel), IO.fuel), aO = "running" === HO.baf2RxState, QO = aO ? Dg(HO.baf2RxOut, HO.baf2RxMaxNow) : 0, LO = function(OO, DO, MO) {
        const TO = bL(OO),
          SO = "cryo" === TO.bL,
          HO = MO ? MO.coolantSecs : TO.pct >= 100 && OO.baf2RxOut >= 1 ? nL(OO, OO.baf2RxThrottle).coolantSecs : null;
        let IO, uO = !1;
        if (TO.pct < 100) {
          const MO = 1 === TO.makersShort,
            HO = !SO && OO.baf2RxCryoOpen ? "OrCryo" : "";
          IO = TO.makersShort > 0 ? DO(SO ? `${Zg}rxCryoAddMixer${MO?"":"s"}` : `${Zg}rxWaterAddCondenser${MO?"":"s"}${HO}`, {
            count: String(TO.makersShort)
          }) : DO(`${Zg}rxWaterNeeds`, {
            rate: BL(TO.needPerS)
          })
        } else if (null !== HO) IO = DO(`${Zg}rxWaterRunsOut`, {
          time: uH(DO, HO)
        });
        else if (TO.waterBeside > 0) IO = DO(`${Zg}rxCryoPlusWater`, {
          rate: BL(TO.waterBeside)
        });
        else {
          const OO = function(OO) {
            return OO.inPerS <= 0 ? "rxWaterNoSupply" : OO.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(TO);
          uO = "rxWaterNoSupply" === OO, IO = DO(`${Zg}${OO}`, {
            amount: kk(TO.stored)
          })
        }
        return {
          kind: SO ? "Cryo" : "Water",
          label: DO(SO ? `${Zg}rxCryo` : `${Zg}rxWater`),
          number: `${BL(TO.usePerS)}/s`,
          preview: MO ? `${BL(MO.coolPerS)}/s` : null,
          note: IO,
          tone: "noWater" === OO.baf2RxState ? "danger" : uO ? "warn" : (kO = TO.pct, aO = HO, kO < 100 ? "danger" : null === aO ? null : aO < 300 ? "danger" : "warn"),
          share: TO.pct / 100,
          why: SO ? `${Zg}rxWhy_cryo` : `${Zg}rxWhy_water`,
          short: TO.pct < 100
        };
        var kO, aO
      }(HO, SO, TO), gO = Mk(HO, IO.waste, uO), zO = Rg(HO, SO), EO = nL(HO, HO.baf2RxTarget), PO = aO && Math.abs(EO.settle - HO.baf2RxHeat) >= 3, xO = TO ? TO.pelletsPerMin / 60 : null;
      return (0, aH.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, aH.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, aH.jsx)(AL, {
            kind: "Fuel",
            label: SO(`${Zg}rxFuel`),
            number: String(kO),
            preview: null !== xO && xO > 0 && HO.baf2RxFuel > 0 ? uH(SO, HO.baf2RxFuel / xO) : null,
            note: HO.baf2RxFuel <= 0 ? SO(`${Zg}rxFuelEmpty`) : uO > 0 ? SO(`${Zg}rxFuelLeft`, {
              time: uH(SO, HO.baf2RxFuel / uO)
            }) : SO(1 === kO ? `${Zg}rxFuelPellet` : `${Zg}rxFuelPellets`),
            tone: "noFuel" === HO.baf2RxState ? "danger" : HO.baf2RxFuel < 2 ? "warn" : null,
            share: HO.baf2RxFuel / IO.fuel,
            onExplain: () => {
              MO(`${Zg}rxWhy_fuel`)
            }
          }), (0, aH.jsx)(AL, {
            kind: LO.kind,
            label: LO.label,
            number: LO.number,
            preview: LO.preview,
            note: LO.note,
            tone: LO.tone,
            share: LO.share,
            onExplain: () => {
              MO(LO.why)
            }
          })]
        }), (0, aH.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, aH.jsx)(RL, {
            kind: "Fuel",
            step: QO,
            short: "noFuel" === HO.baf2RxState
          }), (0, aH.jsx)(RL, {
            kind: LO.kind,
            step: QO,
            short: LO.short || "noWater" === HO.baf2RxState
          })]
        }), (0, aH.jsx)(Ag, {
          view: DO,
          heat: HO.baf2RxHeat,
          settle: Math.min(vu, EO.settle),
          settleLine: PO ? SO(`${Zg}rxHeatSettles`, {
            pct: String(Math.round(EO.settle)),
            time: uH(SO, EO.settleS)
          }) : null,
          settleBad: EO.settle > 100,
          explain: MO
        }), (0, aH.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, aH.jsx)(RL, {
            kind: "Power",
            step: QO
          }), (0, aH.jsx)(RL, {
            kind: "Waste",
            step: aO && HO.baf2RxFuel - HO.baf2RxPu > 0 ? QO : 0,
            short: gO.full
          })]
        }), (0, aH.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, aH.jsx)(AL, {
            kind: "Power",
            label: SO(`${Zg}rxPowerOut`),
            number: `\u26a1 ${kk(HO.baf2RxOut)}/s`,
            preview: TO ? kk(TO.out) : null,
            note: zO.note,
            share: zO.share,
            onExplain: () => {
              MO(`${Zg}rxWhy_power`)
            }
          }), (0, aH.jsx)(AL, {
            kind: "Waste",
            label: SO(`${Zg}rxWaste`),
            number: `${Math.floor(HO.baf2RxWaste)}/${IO.waste}`,
            note: gO.full ? SO(`${Zg}rxWasteFull`) : null !== gO.fullInS ? SO(`${Zg}rxWasteFullIn`, {
              time: uH(SO, gO.fullInS)
            }) : SO(`${Zg}rxWasteSpent`),
            tone: "wasteFull" === HO.baf2RxState ? "danger" : gO.full ? "warn" : null,
            share: HO.baf2RxWaste / IO.waste,
            onExplain: () => {
              MO(`${Zg}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function eg(OO) {
      let {
        view: DO,
        explain: MO
      } = OO;
      const {
        t: TO
      } = (0, zS.E)(), SO = DO.plan;
      if (!SO) return null;
      const HO = SO.fuelHeat <= 0 ? null : SO.cooling > 0 ? Math.min(vu, 100 * SO.fuelHeat / SO.cooling) : vu,
        IO = TO(`${Zg}rxPlanAtFull`);
      return (0, aH.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, aH.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, aH.jsx)(AL, {
            kind: "Fuel",
            label: TO(`${Zg}rxFuel`),
            number: TO(`${Zg}rxPlanPerMin`, {
              amount: ak(SO.pelletsPerMin)
            }),
            note: TO(`${Zg}rxPlanPellets`),
            onExplain: () => {
              MO(`${Zg}rxWhy_fuel`)
            }
          }), (0, aH.jsx)(AL, {
            kind: "Water",
            label: TO(`${Zg}rxWater`),
            number: `${BL(SO.waterPerS)}/s`,
            note: DO.status.baf2RxCryoOpen && SO.waterPerS > 0 ? TO(`${Zg}rxPlanOrCryo`, {
              rate: BL(mu(SO, HD.e) * HD.o)
            }) : IO,
            onExplain: () => {
              MO(`${Zg}rxWhy_water`)
            }
          })]
        }), (0, aH.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, aH.jsx)(RL, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, aH.jsx)(RL, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, aH.jsx)(Ag, {
          view: DO,
          heat: null,
          settle: HO,
          settleLine: null === HO ? null : TO(`${Zg}rxPlanHeat`, {
            pct: String(Math.round(HO))
          }),
          settleBad: null !== HO && HO > 100,
          explain: MO
        }), (0, aH.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, aH.jsx)(RL, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, aH.jsx)(RL, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, aH.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, aH.jsx)(AL, {
            kind: "Power",
            label: TO(`${Zg}rxPowerOut`),
            number: `\u26a1 ${kk(SO.max)}/s`,
            note: IO,
            onExplain: () => {
              MO(`${Zg}rxWhy_power`)
            }
          }), (0, aH.jsx)(AL, {
            kind: "Waste",
            label: TO(`${Zg}rxWaste`),
            number: TO(`${Zg}rxPlanPerMin`, {
              amount: ak(SO.pelletsPerMin)
            }),
            note: TO(`${Zg}rxWasteSpent`),
            onExplain: () => {
              MO(`${Zg}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const yg = "buildAFactory2Game:";

    function ig(OO, DO) {
      return 0 !== (OO.baf2RxFlags & DO)
    }

    function Yg(OO) {
      var DO, MO;
      let {
        store: SO,
        close: HO
      } = OO;
      const {
        t: IO
      } = (0, zS.E)(), uO = rL(SO), {
        explained: kO,
        hinting: aO,
        explain: QO,
        explainOnce: LO
      } = eL("baf2RxExplained"), gO = (0, TO.useCallback)(((OO, DO) => {
        QO(IO(OO, DO))
      }), [QO, IO]), zO = (0, TO.useCallback)(((OO, DO) => {
        LO(OO, IO(OO, DO))
      }), [LO, IO]), [EO, PO] = (0, TO.useState)(!1), [xO, XO] = (0, TO.useState)(!1), pO = null === uO || void 0 === uO ? void 0 : uO.status, wO = null === pO || void 0 === pO ? void 0 : pO.baf2RxAt.join(","), CO = !0 === (null === pO || void 0 === pO ? void 0 : pO.baf2RxFormed);
      (0, TO.useEffect)((() => {
        XO(!1), PO(!1)
      }), [wO, CO]), (0, TO.useEffect)((() => () => {
        SO.closed()
      }), [SO]);
      const ZO = void 0 !== pO && ig(pO, qO),
        KO = pO ? CO ? ou(pO) : null !== uO && void 0 !== uO && uO.plan ? function(OO, DO) {
          if (OO <= 0) return "off";
          if (DO <= 0) return "alarm";
          const MO = 100 * OO / DO;
          return MO < 50 ? "calm" : MO < ru ? "warm" : MO <= 100 ? "hot" : "alarm"
        }(uO.plan.fuelHeat, uO.plan.cooling) : "off" : "off",
        UO = pO ? Vu(pO) : null,
        sO = uO ? CO ? Sg(uO.status) : function(OO) {
          var DO, MO;
          const {
            status: TO
          } = OO;
          return Hg({
            left: TO.baf2RxNeed.reduce(((OO, DO) => {
              let [, MO] = DO;
              return OO + MO
            }), 0),
            bad: TO.baf2RxBad,
            rods: null !== (DO = null === (MO = OO.plan) || void 0 === MO ? void 0 : MO.rods) && void 0 !== DO ? DO : 0,
            canFill: ig(TO, lO),
            melted: ig(TO, NO),
            idle: OO.looks.reduce(((OO, DO) => OO + (DO === lu ? 1 : 0)), 0)
          })
        }(uO) : null,
        AO = aO && null !== sO && ("ok" === sO.tone || "info" === sO.tone),
        RO = pO ? function(OO) {
          const DO = 0 !== (OO.baf2RxFlags & WO),
            MO = OO.baf2RxHeat < Au;
          return 0 !== (OO.baf2RxFlags & NO) || MO && (DO || !OO.baf2RxFormed) ? null : OO.baf2RxFormed && !DO ? {
            key: `${tu}rxApartScram`,
            params: {}
          } : {
            key: `${tu}rxApartCooling`,
            params: {
              pct: String(Au)
            }
          }
        }(pO) : null,
        [jO, eO, yO] = null !== (DO = null === uO || void 0 === uO ? void 0 : uO.dims) && void 0 !== DO ? DO : [0, 0, 0],
        iO = `${jO}\xd7${eO}\xd7${yO}`;
      return (0, aH.jsx)(HI.b, {
        close: HO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, aH.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, aH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aH.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, aH.jsx)(JL, {
                mood: KO
              }), (0, aH.jsxs)("div", {
                children: [(0, aH.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: IO(`${yg}rxTitle`)
                }), uO && (0, aH.jsxs)("p", {
                  className: aS()("Baf2RxSubtitle", CO && (null === UO || void 0 === UO ? void 0 : UO.tone)),
                  children: [CO && !ZO ? (0, aH.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": IO(`${yg}rxChangeSize`),
                    onClick: () => {
                      if (!pO) return;
                      const OO = ig(pO, WO);
                      var DO;
                      (DO = {
                        scram: OO,
                        heat: pO.baf2RxHeat
                      }).scram && DO.heat < Au ? PO(!0) : gO(OO ? `${yg}rxResizeCooling` : `${yg}rxResizeHot`, {
                        pct: String(Au)
                      })
                    },
                    children: [iO, " \u270e"]
                  }) : iO, " \xb7 ", IO(CO ? null !== (MO = null === UO || void 0 === UO ? void 0 : UO.label) && void 0 !== MO ? MO : `${yg}rxState_running` : `${yg}rxSubPlanShort`)]
                })]
              })]
            }), (0, aH.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [uO && !ZO && (0, aH.jsx)(cL, {
                kind: "reactor",
                busy: uO.busy.has("apart"),
                whyNot: RO ? () => {
                  gO(RO.key, RO.params)
                } : null,
                apart: () => {
                  SO.tap("apart", (() => {
                    SO.send("apart")
                  }))
                }
              }), (0, aH.jsx)(II.k, {
                onClick: HO
              })]
            })]
          }), uO && sO && (0, aH.jsxs)("div", {
            className: "Baf2RxBody",
            children: [CO ? (0, aH.jsx)(jg, {
              view: uO,
              explain: gO,
              preview: GL(uO.status)
            }) : (0, aH.jsx)(eg, {
              view: uO,
              explain: gO
            }), (0, aH.jsx)(yL, {
              text: AO ? `${Mg(IO,sO)} ${IO(`${yg}rxTapHint`)}` : Mg(IO, sO),
              tone: sO.tone,
              explained: kO
            }), ZO ? (0, aH.jsxs)(aH.Fragment, {
              children: [(0, aH.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: IO(`${yg}rxNotYours`)
              }), (0, aH.jsx)(lL, {
                status: uO.status,
                store: SO,
                readOnly: !0
              })]
            }) : CO && !xO ? (0, aH.jsxs)(aH.Fragment, {
              children: [(0, aH.jsx)(gg, {
                view: uO,
                store: SO,
                explain: gO,
                explainOnce: zO
              }), void 0 !== uO.status.baf2RxLayout && WL(uO.status) && (0, aH.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, aH.jsx)(lL, {
                  status: uO.status,
                  store: SO,
                  readOnly: !1,
                  bare: !0
                }), (0, aH.jsx)(NL, {
                  status: uO.status,
                  store: SO,
                  busy: uO.busy.has("fill")
                })]
              })]
            }) : (0, aH.jsxs)(aH.Fragment, {
              children: [(0, aH.jsx)(zg, {
                view: uO,
                store: SO,
                keepSize: CO ? () => {
                  XO(!1)
                } : void 0
              }), nu(uO.dims, uO.status.baf2RxDims) && (0, aH.jsx)(Eg, {
                need: uO.status.baf2RxNeed,
                explain: gO
              }), (0, aH.jsx)(lL, {
                status: uO.status,
                store: SO,
                readOnly: !1
              })]
            }), EO && (0, aH.jsx)(hL, {
              id: "baf2ResizeTitle",
              title: `${yg}rxResizeConfirmTitle`,
              body: `${yg}rxResizeConfirmBody`,
              yes: `${yg}rxChangeSize`,
              cancel: () => {
                PO(!1)
              },
              confirm: () => {
                PO(!1), XO(!0)
              }
            })]
          })]
        })
      })
    }
    class Wg {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(OO) {
        this.view = OO;
        for (const DO of this.listeners) DO()
      }
      get() {
        return this.view
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    }

    function fg(OO) {
      let {
        requests: DO,
        store: MO,
        power: SO,
        water: HO,
        reactor: IO,
        battery: uO,
        collider: kO,
        terminal: aO,
        quests: QO,
        tutorial: LO,
        close: gO,
        leave: zO,
        askIslands: EO,
        showCore: PO,
        openSocial: xO
      } = OO;
      const {
        userContext: XO
      } = (0, gu.d)(), pO = Lu.featureFlags.useSocialFeatures && XO.isLoggedIn(), [wO, CO] = (0, TO.useState)((() => MO.get()));
      (0, TO.useEffect)((() => MO.subscribe((() => {
        CO(MO.get())
      }))), [MO]);
      const ZO = "islands" === (null === wO || void 0 === wO ? void 0 : wO.kind) ? wO.backToCore : void 0;
      return (0, aH.jsxs)(oI, {
        requests: DO,
        children: ["core" === (null === wO || void 0 === wO ? void 0 : wO.kind) && (0, aH.jsx)(FQ, {
          view: wO.core,
          close: gO,
          askIslands: EO
        }), "dropMap" === (null === wO || void 0 === wO ? void 0 : wO.kind) && (0, aH.jsx)(VQ, {
          message: wO.dropMap,
          quests: QO,
          close: gO,
          leave: zO
        }), "islands" === (null === wO || void 0 === wO ? void 0 : wO.kind) && (0, aH.jsx)(zL, {
          message: wO.islands,
          arrivedAtMs: wO.arrivedAtMs,
          close: ZO ? () => {
            PO(ZO)
          } : gO,
          leave: zO,
          openSocial: pO ? xO : null
        }), "quests" === (null === wO || void 0 === wO ? void 0 : wO.kind) && (0, aH.jsx)(QQ, {
          store: QO,
          tutorial: LO,
          close: gO
        }), "transfer" === (null === wO || void 0 === wO ? void 0 : wO.kind) && (0, aH.jsx)(Ya, {
          message: wO.transfer,
          arrivedAtMs: wO.arrivedAtMs,
          close: gO,
          leave: zO
        }), "power" === (null === wO || void 0 === wO ? void 0 : wO.kind) && (0, aH.jsx)(EI, {
          store: SO,
          close: gO
        }), "water" === (null === wO || void 0 === wO ? void 0 : wO.kind) && (0, aH.jsx)(tI, {
          store: HO,
          close: gO
        }), "reactor" === (null === wO || void 0 === wO ? void 0 : wO.kind) && (0, aH.jsx)(Yg, {
          store: IO,
          close: gO
        }), "battery" === (null === wO || void 0 === wO ? void 0 : wO.kind) && (0, aH.jsx)(xg, {
          store: uO,
          close: gO
        }), "collider" === (null === wO || void 0 === wO ? void 0 : wO.kind) && (0, aH.jsx)(tk, {
          store: kO,
          close: gO
        }), "terminal" === (null === wO || void 0 === wO ? void 0 : wO.kind) && (0, aH.jsx)(sL, {
          store: aO,
          close: gO,
          send: OO => {
            DO.send(ID, OO)
          }
        })]
      })
    }
    var Ng = MO(66611);

    function lg(OO, DO) {
      return OO.distSq - DO.distSq
    }
    class dg {
      constructor() {
        this.list = [], this.pool = []
      }
      add(OO, DO, MO, TO) {
        let SO = this.pool[this.list.length];
        SO || (SO = {
          x: 0,
          y: 0,
          distSq: 0,
          element: DO,
          liftRem: MO,
          dot: TO
        }, this.pool.push(SO)), SO.x = OO.x, SO.y = OO.y, SO.distSq = OO.distSq, SO.element = DO, SO.liftRem = MO, SO.dot = TO, this.list.push(SO)
      }
    }
    class qg {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = OO, this.sizes = new WeakMap, this.observer = new ResizeObserver((OO => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const DO of OO) {
            const OO = DO.borderBoxSize[0];
            "dot" !== DO.target.dataset.crowded && 0 !== OO.inlineSize && 0 !== OO.blockSize && this.sizes.set(DO.target, {
              width: OO.inlineSize,
              height: OO.blockSize
            })
          }
        })), this.remPx = 16, this.LL = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.Mw = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.Mw)
      }
      observe(OO) {
        this.observer.observe(OO)
      }
      unobserve(OO) {
        this.observer.unobserve(OO)
      }
      run(OO) {
        const DO = OO.list;
        DO.sort(lg);
        const MO = this.pxPerVw,
          TO = this.pxPerVh;
        this.LL.length = 0, this.hud && this.LL.push(...this.hud.boxes(performance.now()));
        for (const HO of DO) {
          var SO;
          const OO = this.sizes.get(HO.element);
          let DO = "no";
          if (OO && OO.width > 0) {
            const SO = HO.x * MO,
              IO = HO.y * TO - HO.liftRem * this.remPx;
            this.fit(SO, IO, OO.width, OO.height) || (DO = HO.dot && this.fit(SO, IO, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (SO = HO.element.dataset.crowded) && void 0 !== SO ? SO : "no") !== DO && ("no" === DO ? delete HO.element.dataset.crowded : HO.element.dataset.crowded = DO), "hidden" !== DO && (0, Ng.d)(HO.element, HO.x, HO.y)
        }
        DO.length = 0
      }
      fit(OO, DO, MO, TO) {
        const SO = OO - MO / 2,
          HO = OO + MO / 2,
          IO = DO - TO,
          uO = this.LL;
        for (let kO = 0; kO < uO.length; kO += 4)
          if (SO < uO[kO + 1] - 2 && HO > uO[kO] + 2 && IO < uO[kO + 3] - 2 && DO > uO[kO + 2] + 2) return !1;
        return uO.push(SO, HO, IO, DO), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.Mw)
      }
    }
    const hg = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class rg {
      constructor() {
        this.cards = hg.map((OO => document.getElementsByClassName(OO))), this.watched = hg.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(OO) {
        OO - this.refreshedAt > 1e3 && (this.refreshedAt = OO, this.stale = !0);
        for (let MO = 0; MO < this.cards.length; MO++) {
          var DO;
          const OO = null !== (DO = this.cards[MO][0]) && void 0 !== DO ? DO : null;
          OO !== this.watched[MO] && this.watch(MO, OO)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let OO = 0; OO < this.watched.length; OO++) this.watch(OO, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const OO = this.list;
        OO.length = 0;
        for (const DO of this.watched) {
          if (!DO || DO.closest(".NoRoom")) continue;
          const MO = DO.getBoundingClientRect();
          let TO = MO.top,
            SO = MO.bottom;
          if (DO === this.watched[0] && this.hud) {
            const OO = this.hud.getBoundingClientRect();
            TO = Math.max(TO, OO.top), SO = Math.min(SO, OO.bottom)
          }
          MO.width > 0 && SO > TO && OO.push(MO.left, MO.right, TO, SO)
        }
      }
      watch(OO, DO) {
        const MO = this.watched[OO];
        var TO, SO;
        (MO && this.sizes.unobserve(MO), this.watched[OO] = DO, this.stale = !0, DO && this.sizes.observe(DO), 0 === OO) && (null === (TO = this.hud) || void 0 === TO || TO.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (SO = null === DO || void 0 === DO ? void 0 : DO.closest(".Baf2QuestHud")) && void 0 !== SO ? SO : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var cg = MO(66613);
    class Jg {
      constructor(OO) {
        this.onElement = OO, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(OO) {
        const DO = [];
        for (let MO = 0; MO + 4 < OO.length; MO += 5) {
          const TO = [OO[MO], OO[MO + 1], OO[MO + 2]];
          DO.push({
            key: TO.join(","),
            pos: TO,
            status: mT[OO[MO + 3]],
            kind: XD[OO[MO + 4]]
          })
        }
        this.markers = DO, this.keys = new Set(DO.map((OO => {
          let {
            key: DO
          } = OO;
          return DO
        }))), this.notify()
      }
      covers(OO) {
        return this.keys.has(OO)
      }
      get() {
        return this.markers
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      bind(OO) {
        let DO = this.refs.get(OO);
        return DO || (DO = DO => {
          const MO = this.elements.get(OO);
          var TO, SO;
          MO && (null === (TO = this.onElement) || void 0 === TO || TO.call(this, MO, !1));
          DO ? (this.elements.set(OO, DO), null === (SO = this.onElement) || void 0 === SO || SO.call(this, DO, !0)) : (this.elements.delete(OO), this.refs.delete(OO))
        }, this.refs.set(OO, DO)), DO
      }
      onAfterRender(OO, DO, MO) {
        for (const TO of this.markers) {
          const SO = this.elements.get(TO.key);
          if (!SO) continue;
          const HO = (0, cg.c)(SO, OO, DO, TO.pos, 1.05, 24);
          HO && MO.add(HO, SO, .45, !0)
        }
      }
      notify() {
        for (const OO of this.listeners) OO()
      }
    }
    const Bg = {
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
    const mg = (0, TO.memo)((function(OO) {
        let {
          status: DO,
          kind: MO,
          bindRef: TO
        } = OO;
        const {
          t: SO
        } = (0, zS.E)(), HO = function(OO, DO) {
          var MO;
          if ("noFuel" === OO) {
            var TO, SO;
            const OO = null === (TO = UD[DO]) || void 0 === TO || null === (SO = TO.fuels) || void 0 === SO ? void 0 : SO.find((OO => tD.includes(OO)));
            return null !== OO && void 0 !== OO ? OO : Bg.noFuel
          }
          return void 0 !== (null === (MO = UD[DO]) || void 0 === MO ? void 0 : MO.cryoMade) ? "noOutlet" === OO ? "Fluid Pipe" : "noInput" === OO ? "Biomass" : Bg[OO] : Bg[OO]
        }(DO, MO);
        return (0, aH.jsxs)("div", {
          className: aS()("Baf2StallMarker", DO),
          ref: TO,
          hidden: !0,
          children: [HO && (0, aH.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, aH.jsx)(PS.e, {
              itemName: HO,
              amount: 0
            })
          }), (0, aH.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === DO ? "?" : "!"
          }), (0, aH.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: SO(`buildAFactory2Game:stallTag_${DO}`)
          })]
        })
      })),
      Fg = (0, TO.memo)((function(OO) {
        let {
          controller: DO
        } = OO;
        const [MO, SO] = (0, TO.useState)((() => DO.get()));
        return (0, TO.useEffect)((() => (SO(DO.get()), DO.subscribe((() => {
          SO(DO.get())
        })))), [DO]), (0, aH.jsx)("div", {
          className: "Baf2StallMarkers",
          children: MO.map((OO => (0, aH.jsx)(mg, {
            status: OO.status,
            kind: OO.kind,
            bindRef: DO.bind(OO.key)
          }, OO.key)))
        })
      })),
      tg = HM.l + 150;
    class og {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(OO, DO) {
        const MO = DO - OO;
        null === this.offset || MO < this.offset ? this.offset = MO : this.offset = Math.min(MO, this.offset + .02 * (DO - this.sampledAt)), this.sampledAt = DO
      }
      toLocal(OO) {
        var DO;
        return OO + (null !== (DO = this.offset) && void 0 !== DO ? DO : 0) + tg
      }
    }
    var vg = MO(66618);
    const Vg = 15 * Math.PI / 180,
      bg = Math.SQRT2,
      Gg = [4, 2];

    function ng(OO, DO) {
      const MO = [1 / 0, 1 / 0, 1 / 0],
        TO = [-1 / 0, -1 / 0, -1 / 0];
      for (const kO of OO)
        for (let OO = 0; OO < 3; OO++) MO[OO] = Math.min(MO[OO], kO[OO]), TO[OO] = Math.max(TO[OO], kO[OO]);
      const SO = (MO[0] + TO[0]) / 2,
        HO = (MO[1] + TO[1]) / 2,
        IO = (MO[2] + TO[2]) / 2;
      let uO = 0;
      for (const kO of OO) uO = Math.max(uO, Math.hypot(kO[0] - SO, kO[1] - HO, kO[2] - IO));
      return {
        x: SO,
        y: HO,
        z: IO,
        r: uO + DO
      }
    }

    function Oz(OO, DO, MO) {
      const TO = DO.x - OO.x,
        SO = DO.y - OO.y,
        HO = DO.z - OO.z,
        IO = Math.sqrt(TO * TO + SO * SO + HO * HO);
      if (IO <= DO.r + 8) return 1;
      const uO = DO.r / IO,
        kO = Math.sqrt(1 - uO * uO),
        aO = kO < -OO.cosHalf,
        QO = (TO * OO.dx + SO * OO.dy + HO * OO.dz) / IO;
      if (!aO && QO < OO.cosHalf * kO - OO.sinHalf * uO) return 0;
      const LO = MO * bg * OO.frameMs * OO.pxPerBlock / (IO - DO.r);
      for (let gO = 0; gO < Gg.length; gO++)
        if (LO * Gg[gO] <= 1) return Gg[gO];
      return 1
    }

    function Dz(OO, DO) {
      return {
        name: OO,
        at: DO,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const Mz = [0, 0, 0];

    function Tz(OO, DO, MO) {
      let [, TO, SO, HO, IO, uO] = DO;
      const kO = HM.e * (null !== IO && void 0 !== IO ? IO : 1),
        aO = [];
      for (let zO = 0; zO < TO.length; zO += 3) aO.push([TO[zO] + .5, TO[zO + 1] + .65, TO[zO + 2] + .5]);
      const QO = [];
      for (let zO = 0; zO < aO.length - 1; zO++) {
        const [OO, DO] = [aO[zO], aO[zO + 1]];
        QO.push([(OO[0] + DO[0]) / 2, (OO[1] + DO[1]) / 2, (OO[2] + DO[2]) / 2])
      }
      const LO = aO.slice(1, -1),
        gO = new Uint8Array(LO.length);
      for (const zO of null !== uO && void 0 !== uO ? uO : []) gO[zO >> 1] |= 1 & zO ? 2 : 1;
      return {
        island: OO,
        length: LO.length,
        loop: HO,
        cellsPerMs: kO,
        edges: QO,
        Qz: LO,
        bounds: ng([...QO, ...LO], .3),
        changed: !0,
        culled: !1,
        hide: gO,
        items: SO.map((OO => {
          let [DO, TO] = OO;
          return Dz(DO, (0, HM.H)(DO, TO, MO, kO).at)
        }))
      }
    }

    function Sz(OO, DO) {
      const {
        items: MO
      } = OO;
      if (0 === MO.length) return;
      const TO = OO.length / OO.cellsPerMs,
        SO = Math.floor((DO - MO[0].at) / TO) - 1;
      if (SO > 0)
        for (const HO of MO) HO.at += SO * TO
    }

    function Hz(OO, DO) {
      const MO = Math.min(Math.floor(DO), OO.length - 1),
        TO = OO.hide[MO];
      return 0 !== TO && 0 !== (TO & (DO - MO < .5 ? 1 : 2))
    }

    function Iz(OO, DO) {
      const MO = Math.min(Math.floor(DO), OO.length - 1),
        TO = DO - MO,
        SO = TO < .5,
        HO = SO ? OO.edges[MO] : OO.Qz[MO],
        IO = SO ? OO.Qz[MO] : OO.edges[MO + 1],
        uO = SO ? 2 * TO : 2 * TO - 1;
      Mz[0] = HO[0] + (IO[0] - HO[0]) * uO, Mz[1] = HO[1] + (IO[1] - HO[1]) * uO, Mz[2] = HO[2] + (IO[2] - HO[2]) * uO
    }
    const uz = Math.PI / 4;
    class kz {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new og, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.Mw = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(OO) {
        const DO = performance.now();
        this.clock.sample(OO.baf2BeltLinesAt, DO), this.queue(OO.baf2BeltLinesAt, OO, 0, null, null, 0), this.applyDue(DO)
      }
      onMoves(OO) {
        const DO = performance.now(),
          MO = OO.baf2BeltMovesAt;
        this.clock.sample(MO, DO);
        for (const [TO, SO, HO, IO] of OO.baf2BeltMoveList) null === SO ? this.queue(MO - HO, null, TO, null, null, null !== IO && void 0 !== IO ? IO : 0) : this.queue(MO - HO, null, TO, SO, null !== IO && void 0 !== IO ? IO : null, 0);
        this.applyDue(DO)
      }
      start(OO) {
        this.pool = new vg.e(OO, {
          scale: .3,
          yaw: uz
        }, 64), this.Mw(), window.addEventListener("resize", this.Mw)
      }
      onAfterRender(OO) {
        const {
          pool: DO
        } = this;
        if (!DO) return;
        const MO = performance.now(),
          TO = MO - this.lastRenderAt;
        this.lastRenderAt = MO, TO < 100 && (this.frameMs += .1 * (TO - this.frameMs));
        const SO = MO + this.frameMs;
        this.applyDue(SO);
        const HO = OO.cameraPosition,
          IO = DO.follow(HO);
        this.setView(OO, HO);
        const uO = this.frame++;
        for (let kO = 0; kO < this.shown.length; kO++) {
          const OO = this.shown[kO],
            MO = Oz(this.view, OO.bounds, OO.cellsPerMs),
            TO = OO.culled && 0 !== MO;
          if (OO.culled = 0 === MO, !IO && !OO.changed && !TO && (0 === MO || (uO + kO) % MO !== 0)) continue;
          OO.changed = !1, OO.loop && (Sz(OO, SO), (0, HM.A)(OO.items, OO.length, SO, OO.cellsPerMs));
          let HO = OO.length;
          for (let uO = 0; uO < OO.items.length; uO++) {
            const MO = OO.items[uO],
              TO = (0, HM.K)(MO.at, HO, SO, OO.cellsPerMs);
            if (HO = TO - HM.s, Hz(OO, TO)) {
              null === MO.kind || MO.hidden || (MO.kind.hide(MO.slot), MO.hidden = !0);
              continue
            }
            let kO = MO.kind;
            if (null === kO) {
              if (kO = DO.kindOf(MO.name), null === kO) continue;
              MO.kind = kO, MO.slot = kO.take(), MO.hidden = !0, MO.drawn = NaN
            } else if (TO === MO.drawn && !MO.hidden && !IO) continue;
            Iz(OO, TO), kO.write(MO.slot, Mz[0], Mz[1], Mz[2]), MO.hidden = !1, MO.drawn = TO
          }
        }
        DO.commit()
      }
      dispose() {
        var OO;
        window.removeEventListener("resize", this.Mw), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (OO = this.pool) || void 0 === OO || OO.dispose(), this.pool = null
      }
      setView(OO, DO) {
        const {
          cameraDir: MO,
          lastDir: TO
        } = this, SO = OO.cameraDirection;
        for (let QO = 0; QO < 3; QO++) TO[QO] = MO[QO], MO[QO] = SO[QO];
        const HO = MO[0] * TO[0] + MO[1] * TO[1] + MO[2] * TO[2],
          IO = Number.isNaN(HO) ? 0 : Math.acos(Math.min(1, Math.max(-1, HO))),
          {
            width: uO,
            height: kO
          } = this,
          aO = OO.tanHalfFovX;
        ! function(OO, DO, MO, TO, SO, HO, IO) {
          let uO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          OO.x = DO[0], OO.y = DO[1], OO.z = DO[2], OO.dx = MO[0], OO.dy = MO[1], OO.dz = MO[2];
          const kO = Math.min(Math.PI, Math.atan(Math.sqrt(TO * TO + SO * SO)) + Vg + uO);
          OO.cosHalf = Math.cos(kO), OO.sinHalf = Math.sin(kO), OO.pxPerBlock = HO / (2 * SO), OO.frameMs = IO
        }(this.view, DO, MO, aO, aO * kO / uO, kO * window.devicePixelRatio, this.frameMs, IO)
      }
      queue(OO, DO, MO, TO, SO, HO) {
        const IO = Math.max(this.clock.toLocal(OO), this.lastPendingAt);
        this.lastPendingAt = IO, this.pending.push({
          at: IO,
          lines: DO,
          line: MO,
          name: TO,
          pos: SO,
          idx: HO
        })
      }
      applyDue(OO) {
        const {
          pending: DO
        } = this;
        for (; this.pendingHead < DO.length && DO[this.pendingHead].at <= OO;) {
          const OO = DO[this.pendingHead++];
          if (OO.lines) this.applyLines(OO.lines, OO.at), OO.lines = null;
          else {
            const DO = this.lines.get(OO.line);
            DO && this.applyMove(DO, OO, OO.at)
          }
        }
        this.pendingHead === DO.length ? (DO.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > DO.length && (DO.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(OO, DO) {
        this.clearIsland(OO.baf2BeltIsland);
        for (const MO of OO.baf2BeltLineList) this.lines.set(MO[0], Tz(OO.baf2BeltIsland, MO, DO));
        this.shown = [...this.lines.values()]
      }
      applyMove(OO, DO, MO) {
        let {
          name: TO,
          pos: SO,
          idx: HO
        } = DO;
        OO.changed = !0, OO.loop && (Sz(OO, MO), (0, HM.A)(OO.items, OO.length, MO, OO.cellsPerMs)), null !== TO && null !== SO ? (0, HM.D)(OO.items, OO.length, Dz(TO, MO), SO, MO, OO.cellsPerMs) : null !== TO ? OO.items.push(Dz(TO, MO)) : OO.items.length > HO && this.release((0, HM.L)(OO.items, OO.length, MO, OO.cellsPerMs, HO))
      }
      clearIsland(OO) {
        for (const [DO, MO] of this.lines)
          if (MO.island === OO) {
            for (const OO of MO.items) this.release(OO);
            this.lines.delete(DO)
          }
      }
      release(OO) {
        null !== OO.kind && (OO.kind.release(OO.slot), OO.kind = null, OO.slot = -1, OO.hidden = !0, OO.drawn = NaN)
      }
    }
    var az = MO(42057),
      Qz = MO(66627);

    function Lz(OO) {
      let {
        depth: DO,
        store: MO,
        t: SO
      } = OO;
      const HO = function(OO) {
        const [DO, MO] = (0, TO.useState)(OO.lastPlayerY());
        return (0, Wa.f)(US, MO), (0, TO.useEffect)((() => {
          MO(OO.lastPlayerY())
        }), [OO]), DO
      }(MO);
      if (null === HO) return null;
      const [IO, uO] = DO, kO = HO > IO ? IO : null !== uO && HO < uO ? uO : null, aO = {
        y: IH(HO),
        target: null === kO ? "" : IH(kO)
      };
      return (0, aH.jsx)("span", {
        className: aS()("Baf2QuestDepth", {
          Reached: null === kO
        }),
        children: SO(`${da}${null===kO?"questDepthReached":"questDepth"}`, aO)
      })
    }

    function gz(OO) {
      let {
        also: DO,
        view: MO,
        t: TO
      } = OO;
      return (0, aH.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, aH.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, aH.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, aH.jsx)("strong", {
            children: TO(`${da}questAlsoDownHere`)
          }), (0, aH.jsx)("span", {
            className: "Baf2QuestChips",
            children: DO.map((OO => {
              let [DO, SO, HO, IO] = OO;
              return (0, aH.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": TO(`${da}questAlsoItem`, {
                  item: ha(TO, MO.itemNames[DO], DO),
                  have: String(SO),
                  need: String(HO)
                }),
                children: [(0, aH.jsx)(Ja, {
                  item: DO
                }), (0, aH.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${SO}/${HO}`
                }), null !== IO && (0, aH.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: TO(`${da}questAlsoDepth`, {
                    y: IH(IO)
                  })
                })]
              }, DO)
            }))
          })]
        })]
      })
    }

    function zz(OO) {
      const DO = OO.firstElementChild,
        MO = DO ? DO.scrollHeight - DO.clientHeight : 0;
      return OO.getBoundingClientRect().height + Math.max(0, MO)
    }

    function Ez(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (DO.every((DO => DO.bottom <= OO))) return OO;
      let TO = 0;
      for (const {
          bottom: SO
        }
        of DO) {
        if (SO > OO + MO || SO <= TO) continue;
        DO.some((OO => OO.top < SO - .5 && OO.bottom > SO + .5)) || (TO = SO)
      }
      return TO > 0 ? TO : OO
    }

    function Pz(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
      const MO = OO.getBoundingClientRect().top,
        TO = [],
        SO = document.createTreeWalker(DO, NodeFilter.SHOW_TEXT),
        HO = document.createRange(),
        IO = OO => {
          OO.height > 0 && TO.push({
            top: OO.top - MO,
            bottom: OO.bottom - MO
          })
        };
      for (let aO = SO.nextNode(); aO; aO = SO.nextNode()) {
        var uO, kO;
        if (null !== (uO = aO.textContent) && void 0 !== uO && uO.trim() && (null === (kO = aO.parentElement) || void 0 === kO || !kO.closest(".Baf2QuestStepMark"))) {
          HO.selectNodeContents(aO);
          for (const OO of HO.getClientRects()) IO(OO)
        }
      }
      for (const aO of DO.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) IO(aO.getBoundingClientRect());
      return TO
    }
    var xz = MO(6329);

    function Xz(OO) {
      let {
        expanded: DO,
        inventoryOpen: MO,
        children: SO
      } = OO;
      const HO = (0, TO.useRef)(null);
      return (0, TO.useEffect)((() => {
        const OO = HO.current,
          TO = null === OO || void 0 === OO ? void 0 : OO.closest(".RightElements"),
          SO = null === OO || void 0 === OO ? void 0 : OO.firstElementChild;
        if (!OO || !TO || !SO) return;
        return (0, Qz.d)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [TO, SO], (() => {
          const HO = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === HO.length) return;
          const IO = Math.max(...HO.map((OO => OO.getBoundingClientRect().bottom))),
            uO = TO.getBoundingClientRect(),
            kO = MO ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (kO) {
            const DO = parseFloat(getComputedStyle(SO).marginLeft) + parseFloat(getComputedStyle(SO).marginRight),
              MO = uO.right - kO.getBoundingClientRect().right - 8 - DO;
            OO.style.setProperty("--baf2-quest-room", `${MO}px`), OO.classList.toggle("NoRoom", MO < 150)
          } else OO.style.removeProperty("--baf2-quest-room"), OO.classList.remove("NoRoom");
          const aO = IO - uO.top + 8,
            QO = function(OO, DO, MO) {
              const TO = DO.getBoundingClientRect(),
                SO = OO.getBoundingClientRect(),
                HO = (0, xz.o)(SO.left, SO.right, TO.top + MO);
              if (null !== HO && HO < TO.bottom) return HO - TO.top;
              return TO.height - (parseFloat(getComputedStyle(DO).paddingBottom) || 0)
            }(OO, TO, aO) - 8,
            LO = window.innerHeight / 2 - uO.top;
          OO.classList.remove("Tight");
          const gO = zz(SO),
            {
              top: zO,
              maxHeight: EO
            } = function(OO, DO, MO, TO, SO) {
              const HO = Math.min(MO, Math.max(0, DO - OO)),
                IO = SO ? OO : Math.max(OO, Math.min(TO - HO / 2, DO - HO));
              return {
                top: IO,
                maxHeight: Math.max(0, DO - IO)
              }
            }(aO, QO, gO, LO, (0, kH.b)());
          let PO = EO;
          if (!DO && gO > EO) {
            PO = gO <= EO + 8 ? gO : Ez(EO, Pz(SO), 8);
            const DO = SO.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (DO && Pz(SO, DO).some((OO => OO.bottom > PO))) {
              OO.classList.add("Tight");
              const DO = zz(SO);
              PO = DO <= EO + 8 ? DO : Ez(EO, Pz(SO), 8)
            }
          }
          OO.style.top = `${zO}px`, OO.style.maxHeight = `${PO}px`
        }))
      }), [MO, DO]), (0, aH.jsx)("div", {
        ref: HO,
        className: aS()("Baf2QuestHud", {
          Expanded: DO
        }),
        children: SO
      })
    }

    function pz(OO) {
      let {
        amount: DO,
        t: MO
      } = OO;
      return (0, aH.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, aH.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, aH.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: MO(`${da}questStepsDone`, {
            amount: String(DO)
          })
        })]
      })
    }

    function wz(OO) {
      let {
        pulse: DO
      } = OO;
      return 0 === DO ? null : (0, aH.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, DO)
    }

    function Cz(OO) {
      var DO;
      let {
        store: MO
      } = OO;
      const SO = (0, Wa.g)(KS, MO.get()),
        [HO, IO] = (0, TO.useState)(!1),
        {
          t: uO
        } = (0, zS.E)(),
        kO = (0, kH.f)(),
        aO = (0, IS.n)(),
        QO = "inventory" === (0, uS.p)(aO),
        LO = aO.length > 0 && !QO;
      if (! function(OO) {
          return null !== OO.name || null !== OO.side
        }(SO) || LO || "off" === SO.tutorial) return null;
      const gO = yS(SO.rows),
        zO = gO.filter((OO => OO.done)).length,
        EO = function(OO, DO) {
          const MO = WS(OO);
          let TO = 0;
          return OO.filter(((OO, SO) => !!OO.justFinished || !(OO.done || SO < MO || TO > DO) && (TO++, !0)))
        }(SO.rows, kO ? 0 : 2),
        PO = kO ? EO : function(OO, DO) {
          const MO = DO.filter((OO => !OO.justFinished));
          if (MO.length < 2) return [...DO];
          const TO = OO.indexOf(MO[0]),
            SO = OO.indexOf(MO[MO.length - 1]),
            HO = new Set(yS(OO));
          return OO.filter(((OO, MO) => DO.includes(OO) || OO.done && HO.has(OO) && MO > TO && MO < SO))
        }(SO.rows, EO),
        xO = HO ? SO.rows : PO,
        XO = HO || kO ? [] : function(OO, DO) {
          const MO = new Array(DO.length + 1).fill(0),
            TO = new Set(yS(OO));
          let SO = 0;
          for (const HO of OO) SO < DO.length && HO === DO[SO] ? SO++ : HO.done && TO.has(HO) && MO[SO]++;
          return MO
        }(SO.rows, PO),
        pO = HO || PO.length < SO.rows.length || null !== SO.reward,
        wO = eS(SO),
        CO = wO ? uO(`${da}questLineComplete`) : SO.tier ? Fa(uO, SO.tier) : uO(`${da}currentQuest`),
        ZO = function(OO) {
          var DO, MO;
          if (eS(OO)) return null;
          const TO = null === (DO = OO.chapters) || void 0 === DO ? void 0 : DO.find((DO => {
            let [MO] = DO;
            return MO === OO.tier
          }));
          if (!TO) return null;
          const SO = TO[1].filter((OO => !OO[4]));
          if (0 === SO.length) return null;
          const HO = null === (MO = OO.name) || void 0 === MO ? void 0 : MO[0],
            IO = OO => SO.findIndex((DO => DO[0] === HO && (!OO || !DO[3]))),
            uO = IO(!0),
            kO = uO >= 0 ? uO : IO(!1);
          if (kO >= 0) return [kO + 1, SO.length];
          const aO = SO.filter((OO => OO[3])).length;
          return [Math.min(aO + 1, SO.length), SO.length]
        }(SO);
      return (0, aH.jsx)(az.h, {
        placement: "topRight",
        children: (0, aH.jsx)(Xz, {
          expanded: HO,
          inventoryOpen: QO,
          children: (0, aH.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: qa,
            children: [null !== SO.name && (0, aH.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, aH.jsx)(wz, {
                pulse: SO.pulse
              }), (0, aH.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, aH.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [CO, ZO && (0, aH.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": uO(`${da}questPlaceLabel`, {
                      n: String(ZO[0]),
                      total: String(ZO[1])
                    }),
                    children: uO(`${da}questPlace`, {
                      n: String(ZO[0]),
                      total: String(ZO[1])
                    })
                  }), SO.tier && SO.core && !wO && (0, aH.jsx)(ta, {
                    core: SO.core,
                    t: uO
                  })]
                })
              }), (0, aH.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: uO(`${da}${SO.name[0]}`, ra(SO.name[1]))
              }), (gO.length > 1 || pO) && (0, aH.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [gO.length > 1 && (0, aH.jsx)(oa, {
                  rows: gO,
                  t: uO
                }), pO && (0, aH.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": HO,
                  onClick: () => {
                    IO(!HO)
                  },
                  children: [(0, aH.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: uO(`${da}questStepsToggle`, {
                      done: String(zO),
                      total: String(gO.length)
                    })
                  }), (0, aH.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: HO ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, aH.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [xO.map(((OO, DO) => {
                  var HO;
                  const IO = OO.current && SO.depth;
                  return (0, aH.jsxs)(TO.Fragment, {
                    children: [(null !== (HO = XO[DO]) && void 0 !== HO ? HO : 0) > 0 && (0, aH.jsx)(pz, {
                      amount: XO[DO],
                      t: uO
                    }), (0, aH.jsx)(va, {
                      row: OO,
                      view: SO,
                      t: uO,
                      extra: IO && (0, aH.jsx)(Lz, {
                        depth: IO,
                        store: MO,
                        t: uO
                      })
                    })]
                  }, OO.id)
                })), (null !== (DO = XO[xO.length]) && void 0 !== DO ? DO : 0) > 0 && (0, aH.jsx)(pz, {
                  amount: XO[xO.length],
                  t: uO
                }), SO.also.length > 0 && (0, aH.jsx)(gz, {
                  also: SO.also,
                  view: SO,
                  t: uO
                })]
              }), HO && SO.reward && (0, aH.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [uO(`${da}questReward`), (0, aH.jsx)(Ja, {
                  item: SO.reward
                }), ha(uO, SO.itemNames[SO.reward], SO.reward)]
              })]
            }), SO.side && (0, aH.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [RS(SO, Date.now()) && (0, aH.jsx)(wz, {
                pulse: SO.sideCameUpAt
              }), (0, aH.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: uO(`${da}questSide`)
              }), (0, aH.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: uO(`${da}${SO.side.name[0]}`, ra(SO.side.name[1]))
              }), (0, aH.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, aH.jsx)(va, {
                  row: SO.side.row,
                  view: SO,
                  t: uO
                })
              })]
            })]
          })
        })
      })
    }
    const Zz = "baf2ToastView";
    class Kz {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = OO, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: OO,
          holdMs: DO
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const OO = this.dropCovered();
          OO && this.show(OO.message, OO.holdMs)
        }), 250));
        const MO = this.dropCovered();
        null !== MO && (MO.holdMs > 0 || "baf2ToastCelebrate" === MO.message.baf2ToastStyle) && "baf2ToastCelebrate" !== OO.baf2ToastStyle && this.show(MO.message, MO.holdMs);
        const TO = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== OO.baf2ToastStyle && TO > 0) return this.pending = {
          message: OO,
          holdMs: DO
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const OO = this.pending;
          this.pending = null, OO && this.present(OO.message, OO.holdMs)
        }), TO));
        this.present(OO, DO)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(OO, DO) {
        this.clearTimers(), this.pending = null;
        const MO = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: OO.baf2ToastText,
          style: OO.baf2ToastStyle,
          swapped: MO,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === OO.baf2ToastStyle ? 1500 : DO), this.kL();
        const TO = Math.min(8e3, Math.max(1e3, OO.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), TO)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.kL(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.kL()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const OO = this.covering;
        return this.covering = null, OO
      }
      kL() {
        wS.k.kL(Zz, this.view, !0)
      }
    }
    var Uz = MO(80);
    const sz = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function Az(OO) {
      let {
        store: DO
      } = OO;
      const MO = (0, Wa.g)(Zz, DO.get()),
        TO = null !== (0, IS.u)(),
        SO = MO && (0, aH.jsxs)("div", {
          className: aS()("Baf2Toast", sz[MO.style], {
            Swapped: MO.swapped,
            Leaving: MO.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === MO.style && (0, aH.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, aH.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, aH.jsx)(xS.d, {
              text: MO.text
            })
          })]
        }, MO.id);
      return TO ? (0, Uz.createPortal)((0, aH.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: SO
      }), document.body) : (0, aH.jsx)(az.h, {
        children: SO
      })
    }
    const Rz = "baf2AreaView";
    class jz {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(OO, DO) {
        DO && function(OO) {
          return "home" === OO.baf2AreaPlace && void 0 !== OO.baf2AreaNameText
        }(OO) ? this.held = OO : this.show(OO)
      }
      release() {
        const OO = this.held;
        null !== OO && this.show(OO)
      }
      show(OO) {
        this.clearTimer(), this.held = null;
        const DO = void 0 === OO.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: OO,
          ms: DO
        }, this.kL(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.kL()
        }), DO)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      kL() {
        wS.k.kL(Rz, this.view, !0)
      }
    }

    function ez(OO) {
      var DO;
      let {
        store: MO
      } = OO;
      const {
        t: TO
      } = (0, zS.E)(), SO = (0, Wa.g)(Rz, MO.get());
      if (!SO) return null;
      const {
        area: HO
      } = SO, IO = HO.baf2AreaResetMinutes;
      return (0, aH.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": HO.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${SO.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, aH.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), HO.baf2AreaHeading && (0, aH.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: TO(HO.baf2AreaHeading)
        }), (0, aH.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (DO = HO.baf2AreaNameText) && void 0 !== DO ? DO : TO(HO.baf2AreaName)
        }), HO.baf2AreaNote && (0, aH.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: TO(HO.baf2AreaNote)
        }), void 0 !== IO && (0, aH.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: TO("buildAFactory2Game:areaWildsReset", {
            time: uH(TO, 60 * IO)
          })
        })]
      }, SO.id)
    }
    const yz = "baf2GearGauge";
    class iz {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      GL(OO) {
        var DO;
        if (this.clearLinger(), null === OO.gearPowerKind) return void this.set(null);
        const MO = "jetpack" === OO.gearPowerKind && (TO = OO.gearChargeState, SO = OO.gearCharge, "flying" === TO || "charging" === TO || "outOfCharge" === TO || "ceiling" === TO || "offPlot" === TO || "noPower" === TO && SO <= 0);
        var TO, SO;
        const HO = !0 === (null === (DO = this.view) || void 0 === DO ? void 0 : DO.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          IO = MO || "jetpack" === OO.gearPowerKind && HO;
        this.set({
          gauge: OO,
          jetShown: IO
        }), IO && !MO && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(OO) {
        this.view = OO, wS.k.kL(yz, OO, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const Yz = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function Wz(OO) {
      let {
        store: DO
      } = OO;
      const MO = (0, Wa.g)(yz, DO.get());
      return MO ? "jetpack" === MO.gauge.gearPowerKind ? (0, aH.jsx)(fz, {
        view: MO
      }) : (0, aH.jsx)(Nz, {
        gauge: MO.gauge
      }) : null
    }

    function fz(OO) {
      let {
        view: DO
      } = OO;
      const {
        t: MO
      } = (0, zS.E)(), {
        gauge: TO
      } = DO, SO = TO.gearChargeMax > 0 ? Math.max(0, Math.min(1, TO.gearCharge / TO.gearChargeMax)) : 0, HO = Yz[TO.gearChargeState], IO = HO ? MO(HO) : null;
      return (0, aH.jsxs)("div", {
        className: aS()("Baf2JetArc", {
          Shown: DO.jetShown,
          Low: SO < .2,
          Warm: SO >= .2 && SO < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - SO)
        },
        "aria-hidden": !DO.jetShown,
        children: [(0, aH.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, aH.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: lz,
            pathLength: 100
          }), (0, aH.jsx)("path", {
            className: "Baf2JetArcFill",
            d: lz,
            pathLength: 100
          })]
        }), (0, aH.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * SO), "%"]
        }), IO && (0, aH.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: IO
        })]
      })
    }

    function Nz(OO) {
      let {
        gauge: DO
      } = OO;
      const {
        t: MO
      } = (0, zS.E)(), TO = function(OO, DO) {
        switch (DO.gearPowerKind) {
          case "skyPack":
            return OO("buildAFactory2Game:gearSkyPack", {
              charge: DO.gearCharge,
              max: DO.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return OO("buildAFactory2Game:gearIslandDraw", {
              power: SD(DO.gearIslandPower),
              cost: SD(DO.gearCostPerUse)
            });
          case "barrier":
            return OO("buildAFactory2Game:gearBarrier", {
              shield: Math.round(DO.gearCharge),
              max: DO.gearChargeMax,
              power: SD(DO.gearIslandPower)
            });
          default:
            return null
        }
      }(MO, DO);
      return null === TO ? null : (0, aH.jsx)(az.h, {
        children: (0, aH.jsx)("div", {
          className: aS()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === DO.gearChargeState || "outOfCharge" === DO.gearChargeState
          }),
          role: "status",
          children: TO
        })
      })
    }
    const lz = (() => {
      const OO = OO => {
        const DO = OO * Math.PI / 180;
        return `${(40*Math.cos(DO)).toFixed(2)} ${(40*Math.sin(DO)).toFixed(2)}`
      };
      return `M ${OO(160)} A 40 40 0 1 1 ${OO(380)}`
    })();
    class dz {
      constructor(OO) {
        this.onElement = OO, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      GL(OO) {
        let DO = OO.baf2LabelsReset || OO.baf2LabelsIsland !== this.island;
        DO && (this.labels.clear(), this.island = OO.baf2LabelsIsland);
        for (const [MO, TO, SO, HO, IO] of OO.baf2LabelsList) {
          const OO = `${MO},${TO},${SO}`,
            uO = this.labels.get(OO);
          null === HO ? DO = this.labels.delete(OO) || DO : uO && uO.item === HO && (uO.count === IO || uO.count >= 0 && IO >= 0) ? uO.count !== IO && (uO.count = IO, this.writeCount(OO, IO)) : (this.labels.set(OO, {
            key: OO,
            pos: [MO, TO, SO],
            item: HO,
            count: IO
          }), this.writeCount(OO, IO), DO = !0)
        }
        if (this.changes++, DO) {
          this.snapshot = [...this.labels.values()];
          for (const OO of this.listeners) OO()
        }
      }
      bindCount(OO) {
        const DO = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${OO}`;
        let MO = this.countRefs.get(DO);
        return MO || (MO = MO => {
          var TO, SO;
          MO ? (this.countElements.set(DO, MO), this.writeCount(OO, null !== (TO = null === (SO = this.labels.get(OO)) || void 0 === SO ? void 0 : SO.count) && void 0 !== TO ? TO : -1)) : (this.countElements.delete(DO), this.countRefs.delete(DO))
        }, this.countRefs.set(DO, MO)), MO
      }
      setCountWords(OO) {
        this.countWords = OO;
        for (const [DO, MO] of this.labels) this.writePart(`words|${DO}`, OO(MO.count), MO.count)
      }
      writeCount(OO, DO) {
        this.writePart(`bare|${OO}`, HH(DO), DO), this.countElements.has(`words|${OO}`) && this.writePart(`words|${OO}`, this.countWords(DO), DO)
      }
      writePart(OO, DO, MO) {
        const TO = this.countElements.get(OO);
        if (!TO || MO < 0) return;
        const SO = TO.firstChild;
        SO && 3 === SO.nodeType && !SO.nextSibling ? SO.nodeValue !== DO && (SO.nodeValue = DO) : TO.textContent !== DO && (TO.textContent = DO)
      }
      list() {
        return this.snapshot
      }
      at(OO) {
        return this.labels.get(`${OO[0]},${OO[1]},${OO[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      bind(OO) {
        let DO = this.refs.get(OO);
        return DO || (DO = DO => {
          const MO = this.elements.get(OO);
          var TO, SO;
          MO && (null === (TO = this.onElement) || void 0 === TO || TO.call(this, MO, !1));
          DO ? (this.elements.set(OO, DO), null === (SO = this.onElement) || void 0 === SO || SO.call(this, DO, !0)) : (this.elements.delete(OO), this.refs.delete(OO))
        }, this.refs.set(OO, DO)), DO
      }
      onAfterRender(OO, DO, MO, TO) {
        for (const SO of this.snapshot) {
          const HO = this.elements.get(SO.key);
          if (!HO) continue;
          if (TO(SO.key)) {
            (0, Ng.g)(HO, !0);
            continue
          }
          const IO = (0, cg.c)(HO, OO, DO, SO.pos, 1.1, 24);
          IO && MO.add(IO, HO, 0, !1)
        }
      }
    }
    const qz = (0, TO.memo)((function(OO) {
        let {
          item: DO
        } = OO;
        return (0, aH.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, aH.jsx)(PS.e, {
            itemName: DO,
            amount: 0
          })
        })
      })),
      hz = (0, TO.memo)((function(OO) {
        let {
          label: DO,
          bindRef: MO,
          countRef: TO,
          wordsRef: SO
        } = OO;
        return (0, aH.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: MO,
          hidden: !0,
          children: [(0, aH.jsx)(qz, {
            item: DO.item
          }), DO.count >= 0 && (0, aH.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, aH.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: SO
            }), (0, aH.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: TO
            })]
          })]
        })
      })),
      rz = (0, TO.memo)((function(OO) {
        let {
          store: DO
        } = OO;
        const {
          t: MO
        } = (0, zS.E)(), [SO, HO] = (0, TO.useState)((() => DO.list()));
        return (0, TO.useEffect)((() => (HO(DO.list()), DO.subscribe((() => {
          HO(DO.list())
        })))), [DO]), (0, TO.useEffect)((() => {
          DO.setCountWords((OO => MO("buildAFactory2Game:labelSiloCount", {
            count: HH(OO)
          })))
        }), [DO, MO]), (0, aH.jsx)("div", {
          className: "Baf2IslandLabels",
          children: SO.map((OO => -2 === OO.count ? null : (0, aH.jsx)(hz, {
            label: OO,
            bindRef: DO.bind(OO.key),
            countRef: DO.bindCount(OO.key),
            wordsRef: DO.bindCount(OO.key, "words")
          }, OO.key)))
        })
      })),
      cz = {
        read: () => !0,
        write: () => {}
      };

    function Jz(OO) {
      return `${OO[0]},${OO[1]},${OO[2]}`
    }

    function Bz(OO) {
      let [DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO, gO] = OO;
      const zO = void 0 === LO || void 0 === gO ? function(OO) {
        return [Math.floor((OO - 1) / 2), 0]
      }(HO) : [LO, gO];
      return {
        kind: 0 === kO ? "reactor" : "battery",
        box: YM([DO, MO, TO], SO, HO, IO, uO, zO),
        formed: 1 === aO,
        level: QO
      }
    }
    class mz {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cz;
        this.guideSetting = OO, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = OO.read()
      }
      GL(OO) {
        var DO;
        const MO = new Map;
        for (const TO of OO.baf2RxPlanList) {
          const OO = Bz(TO);
          MO.set(Jz(OO.box.ctrl), OO)
        }
        this.plans = MO, this.layouts = new Map((null !== (DO = OO.baf2RxLayouts) && void 0 !== DO ? DO : []).map((OO => {
          let [DO, MO, TO, SO] = OO;
          return [Jz([DO, MO, TO]), SO]
        }))), this.predicted.clear(), OO.baf2RxFormedAt && (this.formed = {
          ctrl: OO.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const TO of [...this.startersOff]) {
          const OO = MO.get(TO);
          OO && !OO.formed || this.startersOff.delete(TO)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((OO => this.planByKey(OO)))
      }
      planAt(OO) {
        return this.planByKey(Jz(OO))
      }
      predictSize(OO, DO) {
        this.predicted.set(Jz(OO), DO), this.changed()
      }
      unpredict(OO) {
        this.predicted.delete(Jz(OO)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(OO) {
        var DO;
        const MO = Jz(OO);
        return this.predicted.has(MO) ? null : null !== (DO = this.layouts.get(MO)) && void 0 !== DO ? DO : null
      }
      showsStarter(OO) {
        return !this.startersOff.has(Jz(OO))
      }
      setStarter(OO, DO) {
        const MO = Jz(OO);
        DO ? this.startersOff.delete(MO) : this.startersOff.add(MO), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(OO) {
        this.guide = OO, this.guideSetting.write(OO), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(OO) {
        const DO = this.plans.get(OO);
        if (!DO) return null;
        const MO = this.predicted.get(OO);
        return MO ? {
          ...DO,
          box: fM(DO.box, DO.kind, MO[0], MO[1], MO[2])
        } : DO
      }
      changed() {
        this.version++;
        for (const OO of this.listeners) OO()
      }
    }
    var Fz = MO(861),
      tz = MO(66441);

    function oz(OO, DO) {
      const MO = OO.w - 2,
        TO = OO.d - 2;
      return 1 === function(OO, DO, MO, TO) {
        const [SO, HO, IO] = OO;
        if (Number(SO <= 2) + Number(HO <= 2) + Number(IO <= 2) >= 2) return function(OO, DO, MO) {
          return (OO + DO + MO) % 2 === 0 ? 1 : 3
        }(DO, MO, TO);
        const [uO, kO] = SO >= HO && SO >= IO ? [MO, TO] : HO >= IO ? [DO, TO] : [DO, MO];
        return uO % 2 === 0 && kO % 2 === 0 ? 1 : 3
      }([MO, OO.h - 2, TO], DO % MO, Math.floor(DO / (MO * TO)), Math.floor(DO / MO) % TO) ? "rod" : "channel"
    }

    function vz(OO, DO, MO) {
      if ("reactor" !== OO.kind || OO.formed || !DO) return !1;
      const TO = dM(OO.box);
      for (let SO = 0; SO < TO; SO++) {
        const OO = MO(SO);
        if (null !== OO && wM(OO)) return !1
      }
      return !0
    }

    function Vz(OO, DO, MO, TO, SO) {
      var HO;
      let IO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const uO = BM(OO.box, DO),
        kO = oM(OO.kind, uO, MO);
      if ("wrong" === kO || "blocked" === kO) return "wrong";
      if (!SO) return null;
      if ("inside" === uO && "reactor" === OO.kind && "Air" === CM(MO)) {
        if (null !== IO) {
          var aO;
          const MO = iL[YL(IO, mM(OO.box, DO))];
          return MO && null !== (aO = Sk(MO)) && void 0 !== aO ? aO : null
        }
        if (TO) return oz(OO.box, mM(OO.box, DO))
      }
      if ("missing" !== kO) return null;
      const QO = vM(OO.kind, uO);
      return null === QO ? null : null !== (HO = Sk(QO)) && void 0 !== HO ? HO : null
    }
    const bz = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Gz(OO, DO, MO) {
      const TO = MO => {
        const TO = DO(cM(OO.box, MO));
        return null !== TO && function(OO, DO) {
          return "reactor" !== OO.kind || DO !== hM(OO.box) && "inside" !== BM(OO.box, DO)
        }(OO, MO) && "ok" !== oM(OO.kind, BM(OO.box, MO), TO)
      };
      if (MO) {
        const HO = JM(OO.box, [Math.floor(MO[0]), Math.floor(MO[1]), Math.floor(MO[2])]);
        if (HO >= 0 && (TO(HO) || (SO = HO, "reactor" === OO.kind && "inside" === BM(OO.box, SO) && "Air" === DO(cM(OO.box, SO))))) return HO
      }
      var SO;
      const HO = dM(OO.box);
      for (let IO = 0; IO < HO; IO++)
        if (TO(IO)) return IO;
      return -1
    }

    function nz(OO, DO) {
      return Math.floor(DO / (OO.w * OO.d))
    }

    function OE(OO, DO, MO) {
      return MO >= 0 && nz(OO, DO) > nz(OO, MO)
    }

    function DE(OO, DO) {
      return DO >= 0 && OO.h >= 3 && nz(OO, DO) === OO.h - 1
    }

    function ME(OO) {
      const DO = CM(OO);
      return DO === kM || "Collider" === DO || "Laser" === DO || DO.startsWith("_Collider ")
    }

    function TE(OO, DO, MO, TO) {
      if (TO(OO)) return null;
      if (!bz.every((DO => {
          let [TO, SO, HO] = DO;
          const IO = MO([OO[0] + TO, OO[1] + SO, OO[2] + HO]);
          return null !== IO && !jM("reactor", IO) && "reactor" !== ZM(IO)
        }))) return null;
      const SO = eM("reactor").min,
        HO = YM([OO[0], OO[1], OO[2]], function(OO, DO) {
          const MO = DO[0] - (OO[0] + .5),
            TO = DO[2] - (OO[2] + .5);
          return Math.abs(MO) >= Math.abs(TO) ? MO >= 0 ? 2 : 4 : TO >= 0 ? 1 : 3
        }(OO, DO), SO, SO, SO, WM("reactor", SO)),
        IO = hM(HO);
      let uO = !0;
      for (let kO = 0; kO < dM(HO) && uO; kO++) {
        if (kO === IO) continue;
        const OO = cM(HO, kO),
          DO = MO(OO);
        uO = !TO(OO) && (null === DO || !ME(DO))
      }
      return {
        box: HO,
        fits: uO
      }
    }
    const SE = Tk,
      HE = "baf2Goal",
      IE = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      uE = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      kE = .4;

    function aE(OO, DO) {
      let [MO, TO, SO] = OO;
      const HO = (0, tz.p)([MO - .02, TO - .02, SO - .02], [MO + 1.02, TO + 1.02, SO + 1.02], .07);
      return DO && (HO.push([
        [MO + .5, TO + 1 + .7, SO + .5],
        [.08, 1.4, .08]
      ]), HO.push([
        [MO + .5, TO + 1 + 1.4 + .2, SO + .5],
        [kE, kE, kE]
      ])), HO
    }

    function QE(OO, DO) {
      let [MO, TO, SO] = DO;
      return OO.isBlockInLoadedChunk(MO, TO, SO) ? OO.blockIdToBlockName(OO.getBlockId(MO, TO, SO)) : null
    }
    let LE = null;
    const gE = new Set;
    let zE = null;

    function EE(OO) {
      LE = OO;
      for (const DO of gE) DO(OO)
    }
    class PE {
      constructor(OO) {
        var DO;
        this.plans = OO, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (DO = OO => {
          var DO, MO;
          this.setGoal(null !== (DO = null === OO || void 0 === OO ? void 0 : OO.goal) && void 0 !== DO ? DO : null, null !== (MO = null === OO || void 0 === OO ? void 0 : OO.startsBattery) && void 0 !== MO && MO)
        }, zE ??= [wS.k.subscribe("setDirectionArrow", (OO => {
          let {
            id: DO,
            position: MO,
            text: TO
          } = OO;
          DO === HE && EE({
            goal: [Math.floor(MO[0]), Math.floor(MO[1]), Math.floor(MO[2])],
            startsBattery: JSON.stringify(null !== TO && void 0 !== TO ? TO : null).includes("arrowStartBattery")
          })
        })), wS.k.subscribe("clearDirectionArrow", (OO => {
          let {
            id: DO
          } = OO;
          null !== DO && DO !== HE || EE(null)
        }))], gE.add(DO), DO(LE), () => {
          gE.delete(DO)
        })
      }
      onAfterRender(OO, DO) {
        const MO = performance.now();
        if (this.cues.length > 0) {
          const DO = .55 + .45 * Math.sin(MO / 1100 * Math.PI * 2);
          for (const MO of this.cues) OO.setGameMesh(MO, {
            visibility: DO
          })
        }
        if (MO - this.lastCheckMs < 150) return;
        this.lastCheckMs = MO;
        const TO = this.plans.all().filter((OO => {
            const [MO, TO, SO] = OO.box.ctrl;
            return (!OO.formed || null !== this.plans.layoutOf(OO.box.ctrl)) && (MO - DO[0]) ** 2 + (TO - DO[1]) ** 2 + (SO - DO[2]) ** 2 <= 2304
          })),
          SO = function(OO, DO) {
            const MO = Fz.g.UL,
              TO = new Map;
            for (const HO of DO) {
              const DO = cM(HO.box, 0),
                IO = cM(HO.box, dM(HO.box) - 1),
                uO = [Math.min(DO[0], IO[0]), Math.min(DO[1], IO[1]), Math.min(DO[2], IO[2])].map((OO => Math.floor(OO / MO))),
                kO = [Math.max(DO[0], IO[0]), Math.max(DO[1], IO[1]), Math.max(DO[2], IO[2])].map((OO => Math.floor(OO / MO)));
              for (let MO = uO[0]; MO <= kO[0]; MO++)
                for (let DO = uO[1]; DO <= kO[1]; DO++)
                  for (let HO = uO[2]; HO <= kO[2]; HO++) {
                    var SO;
                    TO.set(`${MO},${DO},${HO}`, null !== (SO = OO.getChunkVersion(MO, DO, HO)) && void 0 !== SO ? SO : -1)
                  }
            }
            return TO
          }(OO, TO);
        this.plans.getVersion() === this.storeVersion && (function(OO, DO) {
          if (OO.size !== DO.size) return !1;
          for (const [MO, TO] of OO)
            if (DO.get(MO) !== TO) return !1;
          return !0
        }(SO, this.chunkVersions) || MO - this.lastRescanMs < 600) || (this.lastRescanMs = MO, this.storeVersion = this.plans.getVersion(), this.chunkVersions = SO, this.redraw(OO, TO))
      }
      dispose(OO) {
        this.unwatch(), LE = null, this.clearMeshes(OO), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(OO, DO) {
        var MO;
        (null === OO || void 0 === OO ? void 0 : OO.join()) === (null === (MO = this.goal) || void 0 === MO ? void 0 : MO.join()) && DO === this.startsBattery || (this.goal = OO, this.startsBattery = DO, this.storeVersion = -1)
      }
      redraw(OO, DO) {
        const MO = DO => QE(OO, DO),
          TO = new Map,
          SO = [],
          HO = this.plans.guideOn();
        for (const aO of DO) {
          const OO = HO && vz(aO, this.plans.showsStarter(aO.box.ctrl), (OO => MO(cM(aO.box, OO)))),
            DO = "reactor" === aO.kind ? this.plans.layoutOf(aO.box.ctrl) : null,
            IO = HO && !aO.formed ? Gz(aO, MO, this.goal) : -1;
          IO >= 0 && SO.push([cM(aO.box, IO), DE(aO.box, IO)]);
          const uO = dM(aO.box);
          for (let SO = 0; SO < uO; SO++) {
            const uO = cM(aO.box, SO),
              kO = MO(uO),
              QO = null === kO ? null : Vz(aO, SO, kO, OO, HO, DO);
            if (null !== QO) {
              const OO = "wrong" !== QO && OE(aO.box, SO, IO),
                DO = OO ? `${QO}Dim` : QO;
              let MO = TO.get(DO);
              MO || (MO = {
                draw: {
                  ghost: QO,
                  dim: OO
                },
                list: []
              }, TO.set(DO, MO)), MO.list.push(uO)
            }
          }
        }
        if (HO && this.startsBattery && this.goal) {
          const [OO, DO, SO] = this.goal, HO = [];
          for (const [TO, IO, uO] of IE) {
            const kO = [OO + TO, DO + IO, SO + uO];
            "Air" === MO(kO) && HO.push(kO)
          }
          if (HO.length > 0) {
            var IO;
            const OO = null !== (IO = TO.get("cell")) && void 0 !== IO ? IO : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            OO.list.push(...HO), TO.set("cell", OO)
          }
        }
        const uO = [...TO.keys()].sort(),
          kO = [...uO.map((OO => `${OO}:${TO.get(OO).list.join(";")}`)), `cue:${SO.join(";")}`].join("|");
        if (kO !== this.shownKey) {
          this.shownKey = kO, this.clearMeshes(OO);
          for (const DO of uO) {
            const {
              draw: MO,
              list: SO
            } = TO.get(DO);
            this.meshes.push(this.build(OO, MO, SO))
          }
          for (const [DO, MO] of SO) this.cues.push((0, tz.m)(OO, aE(DO, MO), uE))
        }
      }
      build(OO, DO, MO) {
        let {
          ghost: TO,
          dim: SO
        } = DO;
        const {
          size: HO,
          colour: IO,
          alpha: uO
        } = SE[TO], kO = MO[0], aO = [], QO = [];
        for (const [LO, gO, zO] of MO)(0, tz.i)(aO, QO, [LO - kO[0] + .5, gO - kO[1] + .5, zO - kO[2] + .5], [HO, HO, HO]);
        return OO.createGameMesh({
          positions: aO,
          indices: QO
        }, {
          rgb: IO,
          alpha: uO * (SO ? .3 : 1)
        }, kO)
      }
      clearMeshes(OO) {
        for (const DO of [...this.meshes, ...this.cues]) OO.disposeGameMesh(DO);
        this.meshes = [], this.cues = []
      }
    }
    const xE = [.56, .83, 1],
      XE = [1, .3, .25];
    class pE {
      constructor(OO) {
        this.plans = OO, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(OO, DO, MO) {
        var TO;
        const SO = performance.now();
        if (SO - this.lastCheckMs < 150) return;
        this.lastCheckMs = SO;
        const HO = DO => QE(OO, DO),
          IO = null === (TO = OO.lN(DO)) || void 0 === TO ? void 0 : TO.name,
          uO = IO && "Reactor Frame" === CM(IO) ? OO.getTargetedBlock() : null,
          kO = uO ? [uO.Ez[0], uO.Ez[1], uO.Ez[2]] : null,
          aO = null !== kO && "Air" === HO(kO) && kO.every(((OO, DO) => Math.abs(OO + .5 - MO[DO]) <= 8)) ? TE(kO, MO, HO, (OO => this.inPlan(OO))) : null,
          QO = aO ? `${aO.box.ctrl.join()}|${aO.box.rot}|${aO.fits}` : "";
        QO !== this.shownKey && this.show(OO, QO, aO)
      }
      dispose(OO) {
        this.clear(OO), this.shownKey = ""
      }
      inPlan(OO) {
        return this.plans.all().some((DO => JM(DO.box, OO) >= 0))
      }
      show(OO, DO, MO) {
        if (this.clear(OO), this.shownKey = DO, !MO) return;
        const {
          box: TO,
          fits: SO
        } = MO, HO = SO ? xE : XE, {
          lo: IO,
          hi: uO
        } = Qk(TO);
        this.meshes.push((0, tz.m)(OO, (0, tz.p)(IO, uO, .05), {
          rgb: HO,
          alpha: 1
        }));
        const kO = [],
          aO = cM(TO, 0)[1];
        for (let QO = 0; QO < TO.w * TO.d; QO++) {
          const [OO, , DO] = cM(TO, QO);
          kO.push([
            [OO + .5, aO + .02 + .01, DO + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, tz.m)(OO, kO, {
          rgb: HO,
          alpha: .25
        }))
      }
      clear(OO) {
        for (const DO of this.meshes) OO.disposeGameMesh(DO);
        this.meshes = []
      }
    }
    const wE = "buildAFactory2Game:";

    function CE(OO, DO, MO) {
      const TO = OO => {
          const [MO, TO, SO] = OO.box.ctrl;
          return MO === DO[0] && TO === DO[1] && SO === DO[2]
        },
        SO = OO.find((OO => TO(OO) || JM(OO.box, DO) >= 0));
      if (!SO) return null;
      const HO = function(OO, DO, MO) {
        const {
          w: TO,
          h: SO,
          d: HO
        } = OO.box, IO = "reactor" === OO.kind ? `${wE}rxTitle` : `${wE}batTitle`;
        if (OO.formed) return {
          key: `${wE}lookPlanFormed`,
          kindKey: IO,
          w: TO,
          h: SO,
          d: HO,
          count: 0
        };
        let uO = 0,
          kO = 0;
        for (let QO = 0; QO < dM(OO.box); QO++) {
          const DO = MO(cM(OO.box, QO)),
            TO = null === DO ? "ok" : oM(OO.kind, BM(OO.box, QO), DO);
          uO += "missing" === TO ? 1 : 0, kO += "wrong" === TO || "blocked" === TO ? 1 : 0
        }
        const aO = function(OO, DO, MO) {
          if (DO < 0 || null === MO) return;
          const TO = BM(OO.box, DO),
            SO = oM(OO.kind, TO, MO);
          return "blocked" === SO ? `${wE}lookWhy_blocked` : "wrong" === SO ? "ctrl" === TO ? `${wE}lookWhy_ctrl` : `${wE}lookWhy_reactor_${TO}` : void 0
        }(OO, JM(OO.box, DO), MO([DO[0], DO[1], DO[2]]));
        if (uO > 0) return {
          key: `${wE}lookPlanToBuild`,
          kindKey: IO,
          w: TO,
          h: SO,
          d: HO,
          count: uO,
          why: aO
        };
        if (kO > 0) return {
          key: `${wE}lookPlanTakeOut`,
          kindKey: IO,
          w: TO,
          h: SO,
          d: HO,
          count: kO,
          why: aO
        };
        return {
          key: "reactor" === OO.kind ? `${wE}lookPlanNoRods` : `${wE}lookPlanDone`,
          kindKey: IO,
          w: TO,
          h: SO,
          d: HO,
          count: 0
        }
      }(SO, DO, MO);
      return "reactor" === SO.kind && TO(SO) ? {
        ...HO,
        ctrl: !0
      } : HO
    }

    function ZE(OO, DO) {
      return OO === DO || null !== OO && null !== DO && OO.key === DO.key && OO.kindKey === DO.kindKey && OO.w === DO.w && OO.h === DO.h && OO.d === DO.d && OO.count === DO.count && OO.why === DO.why && OO.ctrl === DO.ctrl
    }

    function KE() {
      return performance.now()
    }
    class UE {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KE;
        this.now = OO, this.sentAt = void 0, this.sentAt = OO()
      }
      answered() {
        return this.age() > ZS.d
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class sE {
      constructor() {
        this.echoes = []
      }
      add(OO) {
        this.echoes = this.echoes.filter((OO => !OO.answered())), this.echoes.push(OO)
      }
      answered() {
        var OO, DO;
        return null === (OO = null === (DO = this.echoes.at(-1)) || void 0 === DO ? void 0 : DO.answered()) || void 0 === OO || OO
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((OO => OO.answered()))
      }
      age() {
        var OO, DO;
        return null !== (OO = null === (DO = this.echoes.at(-1)) || void 0 === DO ? void 0 : DO.age()) && void 0 !== OO ? OO : null
      }
      clear() {
        this.echoes = []
      }
    }
    class AE {
      constructor(OO) {
        this.send = OO, this.value = null, this.sent = null, this.echoes = new sE, this.down = !1, this.timer = null
      }
      shown(OO) {
        return null === this.value ? OO : this.down || this.value !== this.sent ? this.value : OO === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), OO) : this.value
      }
      pendingFor(OO) {
        return null !== this.value && this.value === this.sent && OO !== this.value ? this.echoes.age() : null
      }
      assume(OO, DO) {
        this.disarm(), this.down = !1, this.value = OO, this.sent = OO, this.echoes.clear(), this.echoes.add(DO)
      }
      press() {
        this.down = !0
      }
      drag(OO) {
        this.value = OO, this.arm(this.down ? 1e3 : 400)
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
      arm(OO) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), OO)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class RE {
      constructor() {
        this.pending = new Map
      }
      set(OO, DO, MO) {
        var TO;
        const SO = null !== (TO = this.pending.get(OO)) && void 0 !== TO ? TO : {
          on: DO,
          echoes: new sE
        };
        SO.on = DO, SO.echoes.add(MO), this.pending.set(OO, SO)
      }
      shown(OO) {
        let DO = OO;
        for (const [MO, {
            on: TO,
            echoes: SO
          }] of this.pending) 0 !== (OO & MO) === TO && SO.agreeCounts() || SO.answered() ? this.pending.delete(MO) : DO = TO ? DO | MO : DO & ~MO;
        return DO
      }
      pendingMask() {
        let OO = 0;
        for (const DO of this.pending.keys()) OO |= DO;
        return OO
      }
      pendingFor(OO) {
        let DO = null;
        for (const [TO, {
            on: SO,
            echoes: HO
          }] of this.pending) {
          if (void 0 !== OO && 0 !== (OO & TO) === SO) continue;
          const IO = HO.age();
          var MO;
          if (null !== IO) DO = Math.max(null !== (MO = DO) && void 0 !== MO ? MO : 0, IO)
        }
        return DO
      }
      clear() {
        this.pending.clear()
      }
    }
    class jE {
      constructor() {
        this.dims = null, this.echoes = new sE, this.unmet = null
      }
      shown(OO) {
        var DO;
        return this.dims && (eE(this.dims, OO) && this.echoes.agreeCounts() || this.echoes.answered()) && (eE(this.dims, OO) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (DO = this.dims) && void 0 !== DO ? DO : OO
      }
      takeUnmet() {
        const OO = this.unmet;
        return this.unmet = null, OO
      }
      set(OO, DO) {
        this.dims = OO, this.echoes.add(DO)
      }
      pendingFor(OO) {
        return null === this.dims || OO && eE(this.dims, OO) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function eE(OO, DO) {
      return OO[0] === DO[0] && OO[1] === DO[1] && OO[2] === DO[2]
    }
    class yE {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KE;
        this.now = OO, this.taps = new Map
      }
      tap(OO, DO, MO) {
        return !this.busy(OO) && (this.taps.set(OO, {
          at: this.now(),
          done: DO
        }), MO(), !0)
      }
      settle(OO) {
        for (const [DO, MO] of [...this.taps]) MO.done(OO) && this.taps.delete(DO)
      }
      busy(OO) {
        const DO = this.taps.get(OO);
        return !!DO && (!(this.now() - DO.at >= ZS.d) || (this.taps.delete(OO), !1))
      }
      busyIds() {
        const OO = new Set;
        for (const DO of [...this.taps.keys()]) this.busy(DO) && OO.add(DO);
        return OO
      }
      clear() {
        this.taps.clear()
      }
    }

    function iE() {
      return performance.now()
    }

    function YE(OO) {
      const DO = OO.baf2RxNeed.map((OO => {
        let [DO, MO] = OO;
        return [DO, MO]
      }));
      return JSON.stringify([OO.baf2RxFormed, DO, OO.baf2RxBad, OO.baf2RxCells])
    }

    function WE(OO, DO) {
      const MO = 0 !== (DO & WO),
        TO = 0 !== (OO.baf2RxFlags & WO);
      return !MO || TO || "running" !== OO.baf2RxState && "idle" !== OO.baf2RxState ? !MO && TO && "scram" === OO.baf2RxState && OO.baf2RxFuel > 0 ? "idle" : OO.baf2RxState : "scram"
    }

    function fE(OO) {
      return JSON.stringify([OO.baf2BatFormed, OO.baf2BatNeed, OO.baf2BatBad])
    }

    function NE(OO) {
      return OO.join(",")
    }
    class lE {
      constructor() {
        this.listeners = new Set
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      notify() {
        for (const OO of this.listeners) OO()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class dE {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(OO, DO) {
        this.lastAt = OO, this.lastUntil = OO + DO
      }
      answered(OO) {
        return this.lastAt >= OO || OO < this.lastUntil
      }
    }
    class qE {
      constructor(OO, DO) {
        this.send = OO, this.now = DO, this.hold = new jE, this.picked = null, this.notTaken = null
      }
      shown(OO) {
        const DO = this.hold.shown(OO);
        if (this.hold.takeUnmet() && this.picked) {
          var MO;
          const {
            plans: DO,
            ctrl: TO,
            at: SO
          } = this.picked;
          this.picked = null, DO.unpredict(TO), null === (MO = this.notTaken) || void 0 === MO || MO.call(this, OO, SO)
        }
        return DO
      }
      pendingFor(OO) {
        return this.hold.pendingFor(OO)
      }
      bg(OO, DO, MO) {
        OO.predictSize(DO, MO), this.picked = {
          plans: OO,
          ctrl: DO,
          at: this.now()
        }, this.send(YO(DO, "plan", ...MO)), this.hold.set(MO, new UE(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class hE {
      constructor(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iE;
        this.plans = OO, this.readInterior = DO, this.sendRequest = MO, this.now = TO, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new RE, this.throttle = void 0, this.oneShots = void 0, this.listeners = new lE, this.redraw = null, this.size = new qE(MO, TO), this.oneShots = new yE(TO), this.throttle = new AE((OO => this.sendEchoed("throttle", OO)))
      }
      set(OO) {
        !OO.baf2RxOpen && this.raw && NE(this.raw.baf2RxAt) === NE(OO.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(OO), this.kL(OO)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(OO) {
        this.size.notTaken = OO
      }
      resize(OO) {
        this.raw && (this.size.bg(this.plans, this.raw.baf2RxAt, OO), this.kL(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const OO = this.raw.baf2RxAt;
        this.plans.setStarter(OO, !this.plans.showsStarter(OO)), this.kL(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.kL(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.kL(this.raw)
      }
      send(OO) {
        if (this.raw) {
          for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
          this.sendRequest(YO(this.raw.baf2RxAt, OO, ...MO))
        }
      }
      tap(OO, DO) {
        this.raw && this.oneShots.tap(OO, function(OO, DO) {
          if ("start" === OO) return OO => 0 === (OO.baf2RxFlags & WO);
          if ("odConfirm" === OO) return OO => 0 !== (OO.baf2RxFlags & fO);
          const MO = YE(DO);
          return OO => YE(OO) !== MO
        }(OO, this.raw), DO) && ("start" === OO && (this.startedAt = this.now()), this.kL(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(WO, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(OO, DO) {
        if (!this.raw) return;
        const MO = OO === WO ? this.sendEchoed(DO ? "scram" : "start") : this.sendEchoed("od", DO ? 1 : 0);
        this.flags.set(OO, DO, MO), DO && OO === WO && this.throttle.assume(0, MO), this.kL(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(OO) {
        this.throttle.drag(OO), this.raw && this.kL(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.kL(this.raw)
      }
      subscribe(OO) {
        return this.listeners.subscribe(OO)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(OO) {
        for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
        return this.sendRequest(YO(this.raw.baf2RxAt, OO, ...MO)), new UE(this.now)
      }
      kL(OO) {
        var DO;
        this.raw = OO;
        const MO = this.flags.shown(OO.baf2RxFlags),
          TO = {
            ...OO,
            baf2RxFlags: MO,
            baf2RxTarget: this.throttle.shown(OO.baf2RxTarget),
            baf2RxState: WE(OO, MO)
          },
          SO = this.size.shown(TO.baf2RxDims),
          HO = this.throttle.pendingFor(),
          IO = [this.throttle.pendingFor(OO.baf2RxTarget), this.flags.pendingFor(OO.baf2RxFlags), this.size.pendingFor(OO.baf2RxDims)].some((OO => null !== OO)),
          uO = this.oneShots.busyIds(),
          kO = TO.baf2RxAt;
        let aO, QO, LO = null,
          gO = [Math.max(0, SO[0] - 2), Math.max(0, SO[1] - 2), Math.max(0, SO[2] - 2)];
        if (TO.baf2RxFormed) {
          const [OO, DO, MO] = TO.baf2RxDims;
          gO = [Math.max(0, OO - 2), Math.max(0, DO - 2), Math.max(0, MO - 2)], aO = Array.from(TO.baf2RxCells, Number), QO = `${gO.join(",")}:${TO.baf2RxCells}`
        } else {
          var zO;
          const OO = null === (zO = this.plans.planAt(kO)) || void 0 === zO ? void 0 : zO.box,
            DO = OO ? fM(OO, "reactor", ...SO) : YM(kO, 1, ...SO, WM("reactor", SO[0])),
            MO = this.readInterior(DO);
          LO = Yu(gO, MO), aO = MO, QO = `${gO.join(",")}:${MO.join("")}`
        }(null === (DO = this.looksOf) || void 0 === DO ? void 0 : DO.key) !== QO && (this.looksOf = {
          key: QO,
          looks: qu(gO, aO)
        }), this.view = {
          status: TO,
          dims: SO,
          plan: LO,
          inner: gO,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(kO),
          odConfirmed: this.odConfirmed || 0 !== (TO.baf2RxFlags & rO),
          guide: this.plans.guideOn(),
          throttlePending: null !== HO,
          pendingFlags: this.flags.pendingMask(),
          busy: uO,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (IO || uO.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.kL(this.raw)
        }), 250))
      }
    }
    class rE {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iE;
        this.plans = OO, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new lE, this.redraw = null, this.size = new qE(DO, MO), this.oneShots = new yE(MO)
      }
      set(OO) {
        !OO.baf2BatOpen && this.view && NE(this.view.status.baf2BatAt) === NE(OO.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(OO), this.kL(OO)
      }
      tap(OO, DO) {
        if (!this.view) return;
        const MO = fE(this.view.status);
        this.oneShots.tap(OO, (OO => fE(OO) !== MO), DO) && this.kL(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(OO) {
        this.size.notTaken = OO
      }
      resize(OO) {
        this.view && (this.size.bg(this.plans, this.view.status.baf2BatAt, OO), this.kL(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.kL(this.view.status)
      }
      subscribe(OO) {
        return this.listeners.subscribe(OO)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      kL(OO) {
        const DO = this.size.shown(OO.baf2BatDims),
          MO = this.oneShots.busyIds();
        this.view = {
          status: OO,
          dims: DO,
          capacity: nu(DO, OO.baf2BatDims) ? OO.baf2BatCapacity : cu(...DO),
          guide: this.plans.guideOn(),
          busy: MO
        }, this.listeners.notify(), MO.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.kL(this.view.status)
        }), 250))
      }
    }
    const cE = "buildAFactory2Game:";

    function JE() {
      var OO;
      const DO = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!DO) return null;
      const MO = DO.querySelector(".ExitButton");
      return function(OO, DO) {
        const MO = DO ? DO.left - 8 : OO.right;
        return {
          left: OO.left,
          top: OO.top,
          width: Math.max(0, MO - OO.left),
          height: OO.height
        }
      }(DO.getBoundingClientRect(), null !== (OO = null === MO || void 0 === MO ? void 0 : MO.getBoundingClientRect()) && void 0 !== OO ? OO : null)
    }
    const BE = (0, TO.memo)((function(OO) {
      let {
        store: DO
      } = OO;
      const {
        t: MO
      } = (0, zS.E)(), [SO, HO] = (0, TO.useState)((() => DO.get())), [IO, uO] = (0, TO.useState)((() => performance.now()));
      (0, TO.useEffect)((() => (HO(DO.get()), DO.subscribe((() => {
        HO(DO.get()), uO(performance.now())
      })))), [DO]);
      const {
        alarm: kO,
        boomAt: aO
      } = SO, QO = null !== kO && null !== kO.secs, [LO, gO] = (0, TO.useState)(null);
      (0, TO.useEffect)((() => {
        if (!QO) return;
        gO(JE());
        const OO = setInterval((() => {
          uO(performance.now()), gO(JE())
        }), 250);
        return () => {
          clearInterval(OO)
        }
      }), [QO]);
      const [zO, EO] = (0, TO.useState)(!1);
      return (0, TO.useEffect)((() => {
        if (aO === -1 / 0) return;
        EO(!0);
        const OO = setTimeout((() => {
          EO(!1)
        }), 1300);
        return () => {
          clearTimeout(OO)
        }
      }), [aO]), (0, aH.jsxs)(aH.Fragment, {
        children: [null !== kO && (0, aH.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: MO(kO.hot ? `${cE}rxAlarmSiren` : `${cE}rxAlarmDamaged`, {
            amount: String(kO.damage)
          })
        }), null !== kO && null !== kO.secs && (0, aH.jsx)("div", {
          className: LO ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== LO && void 0 !== LO ? LO : void 0,
          "aria-live": "assertive",
          children: MO(`${cE}rxAlarmCountdown`, {
            amount: String((PO = kO.secs, xO = IO - kO.receivedAt, Math.max(1, Math.ceil(PO - xO / 1e3))))
          })
        }), zO && (0, aH.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var PO, xO
    }));
    class mE {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      GL(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const MO = OO.baf2RxAlarmAt.join(",");
        let TO = this.snapshot.boomAt;
        if (OO.baf2RxAlarmBoom) this.byReactor.delete(MO), TO = DO;
        else if (OO.baf2RxAlarmDamage <= 0) this.byReactor.delete(MO);
        else {
          var SO;
          this.byReactor.set(MO, {
            damage: OO.baf2RxAlarmDamage,
            secs: null !== (SO = OO.baf2RxAlarmSecs) && void 0 !== SO ? SO : null,
            hot: !0 === OO.baf2RxAlarmHot,
            receivedAt: DO
          })
        }
        this.kL(TO)
      }
      retain(OO) {
        let DO = !1;
        for (const MO of [...this.byReactor.keys()]) OO.has(MO) || (this.byReactor.delete(MO), DO = !0);
        DO && this.kL(this.snapshot.boomAt)
      }
      has(OO) {
        return this.byReactor.has(OO)
      }
      get() {
        return this.snapshot
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      kL(OO) {
        let DO = null;
        for (const MO of this.byReactor.values())(!DO || MO.damage > DO.damage) && (DO = MO);
        this.snapshot = {
          alarm: DO,
          boomAt: OO
        };
        for (const MO of this.listeners) MO()
      }
    }
    const FE = {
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

    function tE(OO) {
      return [OO[0], OO[1], OO[2]]
    }

    function oE(OO) {
      return `${OO[0]},${OO[1]},${OO[2]}`
    }
    class vE {
      constructor(OO) {
        if (this.plans = OO, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var OO;
            return {
              active: this.glows.flatMap((OO => {
                let {
                  record: DO
                } = OO;
                return DO ? [DO] : []
              })),
              log: [...null !== (OO = this.devLog) && void 0 !== OO ? OO : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var OO;
        return null !== (OO = this.devLog) && void 0 !== OO ? OO : []
      }
      check(OO, DO, MO) {
        const TO = new Set(DO.map((OO => oE(OO.box.ctrl))));
        for (const IO of function(OO, DO) {
            const MO = [],
              TO = new Map(OO);
            OO.clear();
            for (const SO of DO) {
              const DO = Jz(SO.box.ctrl),
                HO = SO.formed ? SO.level : 0;
              OO.set(DO, HO), HO > 0 && 0 === TO.get(DO) && MO.push(SO)
            }
            return MO
          }(this.levels, this.plans.all())) TO.has(oE(IO.box.ctrl)) && this.show(OO, IO, "on", MO);
        const SO = this.plans.lastFormed();
        if (null === SO || SO.receivedAt <= this.flashedAt) return null;
        this.flashedAt = SO.receivedAt;
        const HO = function(OO, DO) {
          var MO;
          const TO = Jz(OO);
          return null !== (MO = DO.find((OO => Jz(OO.box.ctrl) === TO))) && void 0 !== MO ? MO : null
        }(SO.ctrl, DO);
        return HO && this.show(OO, HO, "formed", MO), HO
      }
      fade(OO, DO) {
        0 !== this.glows.length && (this.glows = this.glows.filter((MO => {
          let {
            mesh: TO,
            glow: SO,
            startMs: HO,
            record: IO
          } = MO;
          const uO = (DO - HO) / FE[SO].ms;
          return uO >= 1 ? (OO.disposeGameMesh(TO), IO && (IO.endMs = DO), !1) : (OO.setGameMesh(TO, {
            visibility: "formed" === SO ? 1 - uO : Math.sin(Math.PI * uO)
          }), !0)
        })))
      }
      dispose(OO) {
        for (const {
            mesh: MO
          }
          of this.glows) OO.disposeGameMesh(MO);
        this.glows = [], this.levels.clear();
        const DO = "undefined" !== typeof window ? window : null;
        (null === DO || void 0 === DO ? void 0 : DO.baf2Glows) === this.devAccessor && delete DO.baf2Glows
      }
      show(OO, DO, MO, TO) {
        const {
          lo: SO,
          hi: HO
        } = Qk(DO.box);
        let IO = null;
        this.devLog && (IO = {
          glow: MO,
          ctrl: tE(DO.box.ctrl),
          lo: tE(SO),
          hi: tE(HO),
          startMs: TO,
          endMs: null
        }, this.devLog.push(IO), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(OO, MO, (0, tz.p)(SO, HO, FE[MO].thick)),
          glow: MO,
          startMs: TO,
          record: IO
        })
      }
      build(OO, DO, MO) {
        const TO = (0, tz.m)(OO, MO, {
          rgb: FE[DO].colour,
          alpha: 1
        });
        return OO.setGameMesh(TO, {
          visibility: 0
        }), TO
      }
    }
    const VE = 1 / .6,
      bE = {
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
        blendMode: zu.h.Standard,
        soft: !0
      },
      GE = {
        ...bE,
        size: [.25, .4],
        count: 2
      };

    function nE(OO) {
      return {
        colours: [OO, OO],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: zu.h.Add,
        soft: !1
      }
    }
    const OP = nE([150, 225, 255]),
      DP = nE([185, 145, 255]),
      MP = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function TP(OO) {
      const DO = UD[OO];
      return null === DO.fuelSlot || oD(DO) ? MP.includes(OO) ? DP : OP : bE
    }
    const SP = {
        kind: "smokePuff"
      },
      HP = [.2, .025, .2];

    function IP(OO, DO) {
      const [
        [MO, TO, SO],
        [HO, IO, uO]
      ] = OO.colours;
      return {
        texture: OO.soft ? SP : "square_particle",
        capacity: DO,
        minLifeTime: OO.life[0] / VE,
        maxLifeTime: OO.life[1] / VE,
        minEmitPower: OO.power[0] * VE,
        maxEmitPower: OO.power[1] * VE,
        minSize: OO.size[0],
        maxSize: OO.size[1],
        emitRate: 0,
        gravity: [0, OO.lift * VE * VE, 0],
        dir1: [-OO.spread, 1, -OO.spread],
        dir2: [OO.spread, 1, OO.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [MO, TO, SO, OO.alpha],
          maxColor: [HO, IO, uO, OO.alpha]
        }, {
          timeFraction: 1,
          minColor: [MO, TO, SO, 0],
          maxColor: [HO, IO, uO, 0]
        }],
        blendMode: OO.blendMode
      }
    }
    class uP {
      constructor(OO) {
        this.fixed = OO, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(OO, DO, MO) {
        var TO;
        if (MO === this.lastFrame) return !1;
        this.lastFrame = MO;
        const SO = this.at;
        SO[0] = DO[0] + .5, SO[1] = DO[1] + 1.025, SO[2] = DO[2] + .5;
        const HO = null !== (TO = this.fixed) && void 0 !== TO ? TO : uO() ? GE : bE;
        let IO = this.particles.get(HO);
        return IO || (IO = OO.createParticles(function(OO) {
          return IP(OO, Math.ceil(12 * OO.count * OO.life[1]) + OO.count)
        }(HO), {
          pos: SO,
          half: HP
        }), this.particles.set(HO, IO)), IO.moveTo(SO), IO.emit(HO.count), !0
      }
      dispose() {
        for (const OO of this.particles.values()) OO.stop();
        this.particles.clear()
      }
    }
    class kP {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(OO) {
        this.indexed = !0;
        for (const DO of XD) {
          const MO = TP(DO);
          for (let TO = 1; TO <= 4; TO++) {
            const SO = OO.blockNameToBlockId(`${DO}|meta|rot${TO}|Running`, !0);
            if (null === SO) continue;
            let HO = this.pufferIndexByStyle.get(MO);
            void 0 === HO && (HO = this.pufferList.push(new uP(MO === bE ? null : MO)) - 1, this.pufferIndexByStyle.set(MO, HO)), this.pufferIndexById[SO] = HO + 1
          }
        }
      }
      onAfterRender(OO, DO) {
        this.indexed || this.index(OO);
        const MO = performance.now(),
          TO = 0 === this.lastMs ? 0 : Math.min(MO - this.lastMs, 250) / 1e3;
        this.lastMs = MO, this.frame++, OO.particlesEnabled() ? (this.scan(OO, DO), this.puff(OO, TO)) : this.sources = []
      }
      dispose() {
        for (const OO of this.pufferList) OO.dispose();
        this.sources = [], this.found = []
      }
      scan(OO, DO) {
        0 === this.scanRow && (this.origin = [Math.floor(DO[0]) - 12, Math.floor(DO[1]) - 6, Math.floor(DO[2]) - 12]);
        const MO = Math.min(this.scanRow + 16, 325),
          [TO, SO, HO] = this.origin,
          IO = this.hits;
        IO.length = 0;
        for (let uO = this.scanRow; uO < MO; uO++) {
          const DO = TO + uO % 25,
            MO = SO + Math.floor(uO / 25);
          OO.scanBlocks(DO, MO, HO, DO + 1, MO + 1, HO + 25, this.pufferIndexById, IO)
        }
        for (let uO = 0; uO < IO.length; uO += 4) {
          const OO = IO[uO + 3];
          this.found.push({
            pos: [IO[uO], IO[uO + 1], IO[uO + 2]],
            dQ: OO,
            puffer: this.pufferList[this.pufferIndexById[OO] - 1]
          })
        }
        this.scanRow = MO, 325 === MO && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(OO, DO) {
        const MO = this.sources.length;
        if (0 !== MO) {
          this.budget = Math.min(this.budget + Math.min(MO / 1.2, 12) * DO, 2);
          for (let DO = 0; DO < MO && this.budget >= 1; DO++) {
            const DO = this.sources[this.cursor % MO];
            this.cursor = (this.cursor + 1) % MO, OO.getBlockId(DO.pos[0], DO.pos[1], DO.pos[2]) === DO.dQ && (DO.puffer.puff(OO, DO.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const aP = {
        ...nE([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      QP = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function LP(OO) {
      return 0 === OO.spots.length ? 0 : Math.min(1 * OO.level, 4)
    }

    function gP(OO) {
      return 0 === OO.glass.length ? 0 : Math.min(.75 * OO.level, 3)
    }

    function zP(OO) {
      return `${OO.ctrl.join(",")}:${OO.rot}:${OO.cu},${OO.cv}:${OO.w},${OO.h},${OO.d}`
    }

    function EP(OO, DO) {
      const MO = DO.w - 2,
        TO = DO.h - 2,
        SO = DO.d - 2,
        HO = [];
      for (let IO = 0; IO < MO * TO * SO; IO++) {
        const uO = IO % MO,
          kO = Math.floor(IO / MO) % SO,
          aO = Math.floor(IO / (MO * SO));
        if (uO > 0 && uO < MO - 1 && kO > 0 && kO < SO - 1 && aO > 0 && aO < TO - 1) continue;
        const QO = cM(DO, FM(DO, IO)),
          LO = QE(OO, QO);
        if (null !== LO && "Fuel Rod" === CM(LO))
          for (const DO of QP) {
            const MO = [QO[0] + DO[0], QO[1] + DO[1], QO[2] + DO[2]];
            xP(OO, MO) && HO.push(XP(MO, DO))
          }
      }
      return HO
    }

    function PP(OO, DO) {
      const {
        lo: MO,
        hi: TO
      } = Qk(DO), SO = [];
      for (let HO = MO[0]; HO < TO[0]; HO++)
        for (let DO = MO[1]; DO < TO[1]; DO++) {
          const IO = HO === MO[0] || HO === TO[0] - 1 || DO === MO[1] || DO === TO[1] - 1 ? 1 : Math.max(1, TO[2] - 1 - MO[2]);
          for (let uO = MO[2]; uO < TO[2]; uO += IO) {
            const IO = [HO, DO, uO];
            if (!xP(OO, IO)) continue;
            const kO = HO === MO[0] ? QP[1] : HO === TO[0] - 1 ? QP[0] : uO === MO[2] ? QP[5] : uO === TO[2] - 1 ? QP[4] : DO === MO[1] ? QP[3] : QP[2];
            SO.push(XP(IO, kO))
          }
        }
      return SO
    }

    function xP(OO, DO) {
      const MO = QE(OO, DO);
      return null !== MO && "Reactor Glass" === CM(MO)
    }

    function XP(OO, DO) {
      return [
        [OO[0] + .5 + .55 * DO[0], OO[1] + .5 + .55 * DO[1], OO[2] + .5 + .55 * DO[2]],
        [0 === DO[0] ? .4 : .02, 0 === DO[1] ? .4 : .02, 0 === DO[2] ? .4 : .02]
      ]
    }
    class pP {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(OO, DO, MO, TO) {
        const SO = [],
          HO = new Set;
        for (const aO of DO) {
          var IO, uO, kO;
          const {
            box: DO
          } = aO;
          if ("reactor" !== aO.kind || aO.level <= 0 || (DO.ctrl[0] - MO[0]) ** 2 + (DO.ctrl[1] - MO[1]) ** 2 + (DO.ctrl[2] - MO[2]) ** 2 > 576) continue;
          const QO = zP(DO);
          HO.add(QO);
          let LO = this.spots.get(QO);
          if ((!LO || TO - LO.at > 3e3) && (LO = {
              at: TO,
              spots: EP(OO, DO),
              glass: PP(OO, DO)
            }, this.spots.set(QO, LO)), 0 === LO.spots.length && 0 === LO.glass.length) continue;
          const gO = this.sparking.find((OO => OO.key === QO));
          SO.push({
            key: QO,
            level: aO.level,
            spots: LO.spots,
            glass: LO.glass,
            budget: null !== (IO = null === gO || void 0 === gO ? void 0 : gO.budget) && void 0 !== IO ? IO : 0,
            cursor: null !== (uO = null === gO || void 0 === gO ? void 0 : gO.cursor) && void 0 !== uO ? uO : 0,
            glassBudget: null !== (kO = null === gO || void 0 === gO ? void 0 : gO.glassBudget) && void 0 !== kO ? kO : 0
          })
        }
        for (const aO of this.spots.keys()) HO.has(aO) || this.spots.delete(aO);
        this.sparking = SO
      }
      emit(OO, DO, MO) {
        var TO;
        if (0 === this.sparking.length || !OO.particlesEnabled() || MO === this.lastFrame) return;
        this.lastFrame = MO;
        let SO = 0,
          HO = 0;
        for (const EO of this.sparking) SO += LP(EO), HO += gP(EO);
        const IO = SO > 8 ? 8 / SO : 1,
          uO = HO > 6 ? 6 / HO : 1;
        let kO, aO = null,
          QO = null;
        for (const EO of this.sparking) EO.budget = Math.min(EO.budget + LP(EO) * IO * DO, 2), EO.budget >= 1 && (!aO || EO.budget > aO.budget) && (aO = EO), EO.glassBudget = Math.min(EO.glassBudget + gP(EO) * uO * DO, 2), EO.glassBudget >= 1 && (!QO || EO.glassBudget > QO.glassBudget) && (QO = EO);
        if (aO) aO.budget--, kO = aO.spots[aO.cursor++ % aO.spots.length];
        else {
          if (!QO) return;
          QO.glassBudget--, kO = QO.glass[Math.floor(Math.random() * QO.glass.length)]
        }
        const [LO, gO] = kO, zO = null !== (TO = this.emitter) && void 0 !== TO ? TO : this.create(OO, LO, gO);
        zO.moveTo(LO, gO), zO.emit(aP.count)
      }
      dispose() {
        var OO;
        null === (OO = this.emitter) || void 0 === OO || OO.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(OO, DO, MO) {
        const TO = Math.ceil(14 * aP.count * aP.life[1]) + aP.count;
        return this.emitter = OO.createParticles(IP(aP, TO), {
          pos: DO,
          half: MO
        }), this.emitter
      }
    }
    const wP = [2, 3.2],
      CP = 1 / 3,
      ZP = 1 / .6,
      KP = {
        texture: SP,
        capacity: Math.ceil(18 * wP[1]) + 4,
        minLifeTime: wP[0] / ZP,
        maxLifeTime: wP[1] / ZP,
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
        blendMode: zu.h.Standard
      };
    class UP {
      constructor(OO) {
        this.plans = OO, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new pP, this.frame = 0, this.outline = new vE(OO)
      }
      onAfterRender(OO, DO, MO) {
        const TO = performance.now(),
          SO = 0 === this.lastMs ? 0 : Math.min(TO - this.lastMs, 250) / 1e3;
        if (this.lastMs = TO, this.outline.fade(OO, TO), this.puff(OO, SO, MO), this.sparks.emit(OO, SO, this.frame++), TO - this.lastCheckMs < 150) return;
        this.lastCheckMs = TO;
        const HO = this.plans.all().filter((OO => OO.formed && sP(OO.box.ctrl, MO) <= 4096));
        this.plumes = HO.filter((OO => "reactor" === OO.kind && OO.level > 0)).map((OO => ({
          box: OO.box,
          level: OO.level
        }))), this.updateHums(OO, DO, HO, MO), this.sparks.update(OO, HO, MO, TO), this.chimeFormed(OO, DO, HO, TO)
      }
      dispose(OO) {
        var DO;
        this.outline.dispose(OO), null === (DO = this.steam) || void 0 === DO || DO.dispose(), this.steam = null, this.sparks.dispose();
        for (const MO of this.hums.values()) MO.stop();
        this.hums.clear()
      }
      chimeFormed(OO, DO, MO, TO) {
        const SO = this.outline.check(OO, MO, TO);
        SO && OO.playSound(DO, "exp_levelup", .6, 1, {
          mD: [SO.box.ctrl[0] + .5, SO.box.ctrl[1], SO.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(OO, DO, MO) {
        const TO = this.plumes;
        if (0 === TO.length || !OO.particlesEnabled()) return void(this.plumeBudget = 0);
        const SO = TO.reduce(((OO, DO) => OO + 3 * DO.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + SO * DO, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let HO = this.plumeCursor % (SO / 3);
        this.plumeCursor++;
        let IO = TO[0];
        for (const LO of TO) {
          if (HO < LO.level) {
            IO = LO;
            break
          }
          HO -= LO.level
        }
        const {
          lo: uO,
          hi: kO
        } = Qk(IO.box);
        if (function(OO, DO, MO) {
            const TO = Math.max(OO[0] - MO[0], 0, MO[0] - DO[0]),
              SO = Math.max(OO[2] - MO[2], 0, MO[2] - DO[2]);
            return Math.hypot(TO, MO[1] - DO[1], SO)
          }(uO, kO, MO) < 6 && Math.random() > CP) return;
        const aO = [(uO[0] + kO[0]) / 2, kO[1] + .05, (uO[2] + kO[2]) / 2],
          QO = [(kO[0] - uO[0]) / 2 - .5, .05, (kO[2] - uO[2]) / 2 - .5];
        this.steam ??= OO.createParticles(KP, {
          pos: aO,
          half: QO
        }), this.steam.moveTo(aO, QO), this.steam.emit(1)
      }
      updateHums(OO, DO, MO, TO) {
        const SO = new Map;
        for (const IO of MO) "reactor" === IO.kind && IO.level > 0 && sP(IO.box.ctrl, TO) <= 576 && SO.set(`${HO=IO.box.ctrl,`${HO[0]},${HO[1]},${HO[2]}`}:${IO.level}`, IO);
        var HO;
        for (const [IO, uO] of this.hums) SO.has(IO) || (uO.stop(), this.hums.delete(IO));
        for (const [IO, uO] of SO) {
          if (this.hums.has(IO)) continue;
          const {
            lo: MO,
            hi: TO
          } = Qk(uO.box), SO = [(MO[0] + TO[0]) / 2, MO[1], (MO[2] + TO[2]) / 2], HO = OO.playSound(DO, "rocketEngineLoop", .08 + .06 * uO.level, .55, {
            mD: SO,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          HO && this.hums.set(IO, HO)
        }
      }
    }

    function sP(OO, DO) {
      return (OO[0] - DO[0]) ** 2 + (OO[1] - DO[1]) ** 2 + (OO[2] - DO[2]) ** 2
    }
    class AP {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      GL(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const TO = [OO.baf2BombAt[0], OO.baf2BombAt[1], OO.baf2BombAt[2]],
          SO = OO.baf2BombR;
        if (OO.baf2BombBoom) {
          const OO = Math.hypot(DO[0] - TO[0], DO[1] - TO[1], DO[2] - TO[2]);
          this.kL({
            fuse: null,
            blast: {
              at: TO,
              r: SO,
              receivedAt: MO,
              distance: OO,
              flash: OO <= 3 * SO
            }
          })
        } else this.kL({
          ...this.snapshot,
          fuse: OO.baf2BombMs > 0 ? {
            at: TO,
            r: SO,
            endsAt: MO + OO.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      kL(OO) {
        this.snapshot = OO;
        for (const DO of this.listeners) DO()
      }
    }
    const RP = (0, TO.memo)((function(OO) {
      var DO;
      let {
        store: MO
      } = OO;
      const {
        t: SO
      } = (0, zS.E)(), [HO, IO] = (0, TO.useState)((() => MO.get())), [uO, kO] = (0, TO.useState)((() => performance.now()));
      (0, TO.useEffect)((() => (IO(MO.get()), MO.subscribe((() => {
        IO(MO.get()), kO(performance.now())
      })))), [MO]);
      const {
        fuse: aO,
        blast: QO
      } = HO;
      (0, TO.useEffect)((() => {
        if (!aO) return;
        const OO = setInterval((() => {
          kO(performance.now())
        }), 250);
        return () => {
          clearInterval(OO)
        }
      }), [aO]);
      const [LO, gO] = (0, TO.useState)(!1);
      (0, TO.useEffect)((() => {
        if (null === QO || void 0 === QO || !QO.flash) return;
        gO(!0);
        const OO = setTimeout((() => {
          gO(!1)
        }), 2500);
        return () => {
          clearTimeout(OO)
        }
      }), [QO]);
      const zO = aO ? function(OO, DO) {
        return OO.endsAt <= DO ? 0 : Math.ceil((OO.endsAt - DO) / 1e3)
      }(aO, uO) : 0;
      return (0, aH.jsxs)(aH.Fragment, {
        children: [zO > 0 && (0, aH.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: SO("buildAFactory2Game:bombCountdown", {
            amount: String(zO),
            radius: String(null !== (DO = null === aO || void 0 === aO ? void 0 : aO.r) && void 0 !== DO ? DO : 0)
          })
        }), LO && (0, aH.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function jP(OO) {
      const DO = Math.min(4, Math.max(1, OO / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * OO / 4)),
        capSpread: Math.min(5 * OO / 8, 24 * DO),
        capThick: 6 * DO,
        stemHalfWidth: 3 * DO,
        puffScale: DO
      }
    }
    class eP {
      constructor() {
        this.held = !1
      }
      hold(OO) {
        OO.getCameraFar() < 1e3 && (OO.setCameraFar(1e3), this.held = !0)
      }
      release(OO) {
        this.held && (this.held = !1, OO.setCameraFar(null))
      }
    }
    const yP = 1 / .6,
      iP = [.2, .1, .2],
      YP = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      WP = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: zu.h.Standard,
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
      fP = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: zu.h.Standard,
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
      NP = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: zu.h.Standard,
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
      lP = {
        texture: SP,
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
        blendMode: zu.h.Add
      };
    class dP {
      constructor(OO) {
        this.store = OO, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new eP, this.timers = []
      }
      onAfterRender(OO, DO) {
        const MO = performance.now(),
          TO = 0 === this.lastMs ? 0 : Math.min(MO - this.lastMs, 250) / 1e3;
        this.lastMs = MO;
        const {
          fuse: SO,
          blast: HO
        } = this.store.get();
        null !== HO && HO !== this.shownBlast && (this.shownBlast = HO, this.startBlast(OO, DO, HO, MO));
        const IO = OO.particlesEnabled();
        null !== SO && SO.endsAt > MO && IO ? this.emitBeacon(OO, SO, TO, MO) : this.beaconBudget = 0, null !== this.cloud && (MO - this.cloud.startMs > 33e3 ? this.disposeCloud(OO) : (this.far.hold(OO), IO && this.emitCloud(OO, TO, MO)))
      }
      dispose(OO) {
        var DO;
        null === (DO = this.beacon) || void 0 === DO || DO.dispose(), this.beacon = null, this.disposeCloud(OO);
        for (const MO of this.timers) clearTimeout(MO);
        this.timers.length = 0
      }
      emitBeacon(OO, DO, MO, TO) {
        const SO = DO.endsAt - TO < 5e3 ? 350 : 1e3,
          HO = .5 + .5 * Math.sin(2 * Math.PI * TO / SO);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * HO * MO, 4), this.beaconBudget < 1) return;
        const IO = Math.floor(this.beaconBudget);
        this.beaconBudget -= IO;
        const [uO, kO, aO] = DO.at, QO = [uO + .5, kO + 1.1, aO + .5];
        this.beacon ??= OO.createParticles(lP, {
          pos: QO,
          half: iP
        }), this.beacon.moveTo(QO), this.beacon.emit(IO)
      }
      startBlast(OO, DO, MO, TO) {
        var SO;
        null === (SO = this.beacon) || void 0 === SO || SO.dispose(), this.beacon = null, this.disposeCloud(OO);
        const HO = (0, Lu.isMobile)() ? .5 : 1;
        this.streams = [WP, fP, NP].map((OO => {
          const DO = Math.round(OO.count * HO);
          return {
            spec: OO,
            particles: null,
            rate: DO / ((OO.toMs - OO.fromMs) / 1e3),
            budget: 0,
            left: DO
          }
        })), this.cloud = {
          blast: MO,
          startMs: TO
        };
        const IO = Math.max(.25, 1 - MO.distance / (6 * MO.r)),
          uO = MO.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [MO, TO, SO] of YP) hP(OO, DO, MO, IO * TO, SO)
        }), uO))
      }
      emitCloud(OO, DO, MO) {
        const {
          blast: TO,
          startMs: SO
        } = this.cloud, HO = MO - SO, [IO, uO, kO] = TO.at, aO = jP(TO.r);
        for (const QO of this.streams) {
          const {
            spec: MO
          } = QO;
          if (QO.left <= 0 || HO < MO.fromMs) continue;
          QO.budget += QO.rate * DO;
          const SO = Math.min(Math.floor(QO.budget), QO.left);
          if (SO < 1) continue;
          QO.budget -= SO, QO.left -= SO;
          const LO = QO.particles ??= this.createStream(OO, MO, TO);
          if (MO === WP) {
            const OO = aO.stemHalfWidth;
            LO.moveTo([IO, uO + 1, kO], [OO, 1, OO])
          } else if (MO === fP) {
            const OO = aO.capSpread * Math.min(1, (HO - MO.fromMs) / 3e3),
              DO = Math.sqrt(Math.random()),
              TO = 2 * Math.random() * Math.PI,
              SO = Math.cos(TO) * DO,
              QO = Math.sin(TO) * DO,
              gO = IO + SO * OO,
              zO = kO + QO * OO,
              EO = aO.capThick,
              PO = uO + aO.capHeight + EO * (1 - DO * DO) * 2;
            LO.setDirections([.7 * SO, .05, .7 * QO], [SO, .2, QO]), LO.moveTo([gO, PO, zO], [EO, EO, EO])
          } else {
            this.ringAngle += 2.39996;
            const OO = Math.cos(this.ringAngle),
              DO = Math.sin(this.ringAngle);
            LO.setDirections([OO, .05, DO], [OO, .1, DO]), LO.moveTo([IO + 2 * OO, uO + .5, kO + 2 * DO], [0, .5, 0])
          }
          LO.emit(SO)
        }
      }
      createStream(OO, DO, MO) {
        const {
          r: TO
        } = MO, SO = Math.max(DO.life[0], TO / 25), HO = DO === NP ? [.9 * SO, SO] : DO.life, IO = jP(TO), uO = DO === NP ? 1 : IO.puffScale, kO = {
          texture: SP,
          capacity: DO.count + 4,
          minLifeTime: HO[0] / yP,
          maxLifeTime: HO[1] / yP,
          minSize: DO.size[0] * uO,
          maxSize: DO.size[1] * uO,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, DO.gravity * yP * yP, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: DO.from[0],
            maxColor: DO.from[1]
          }, {
            timeFraction: .6,
            minColor: qP(DO.from[0], DO.to[0]),
            maxColor: qP(DO.from[1], DO.to[1])
          }, {
            timeFraction: 1,
            minColor: DO.to[0],
            maxColor: DO.to[1]
          }],
          blendMode: DO.blend
        };
        if (DO === WP) {
          const OO = IO.capHeight / ((HO[0] + HO[1]) / 2);
          kO.minEmitPower = .9 * OO * yP, kO.maxEmitPower = 1.05 * OO * yP, kO.dir1 = [-.1, 1, -.1], kO.dir2 = [.1, 1, .1]
        } else DO === fP ? (kO.minEmitPower = 1.2, kO.maxEmitPower = 2, kO.dir1 = [-1, .05, -1], kO.dir2 = [1, .2, 1]) : (kO.minEmitPower = 39.583333333333336, kO.maxEmitPower = 41.66666666666667, kO.dir1 = [1, 0, 0], kO.dir2 = [1, 0, 0]);
        return OO.createParticles(kO, {
          pos: MO.at
        })
      }
      disposeCloud(OO) {
        for (const MO of this.streams) {
          var DO;
          null === (DO = MO.particles) || void 0 === DO || DO.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(OO)
      }
    }

    function qP(OO, DO) {
      return [(OO[0] + DO[0]) / 2, (OO[1] + DO[1]) / 2, (OO[2] + DO[2]) / 2, .75 * OO[3]]
    }

    function hP(OO, DO, MO, TO, SO) {
      try {
        OO.playSound(DO, MO, TO, SO)
      } catch (HO) {
        console.error(HO)
      }
    }
    const rP = {
        capacity: 720,
        perS: 100
      },
      cP = {
        capacity: 320,
        perS: 44
      };
    class JP {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(OO, DO) {
        this.zone = {
          centre: [...OO.centre],
          r: OO.r,
          band: OO.band ? [OO.band[0], OO.band[1]] : void 0
        }, this.endsAt = DO
      }
      stop() {
        this.zone = null
      }
      GL(OO, DO) {
        const {
          baf2FalloutMs: MO,
          baf2FalloutAt: TO,
          baf2FalloutR: SO,
          baf2FalloutY: HO
        } = OO;
        MO > 0 && TO && void 0 !== SO ? this.start({
          centre: TO,
          r: SO,
          band: HO
        }, DO + MO) : this.stop()
      }
      perS(OO, DO, MO) {
        const TO = this.zone;
        if (!TO) return 0;
        const SO = this.endsAt - OO;
        return SO <= 0 ? (this.zone = null, 0) : TO.band && (DO[1] < TO.band[0] || DO[1] > TO.band[1]) || Math.hypot(DO[0] - TO.centre[0], DO[2] - TO.centre[2]) > TO.r ? 0 : MO.perS * Math.min(1, SO / 5e3)
      }
    }
    const BP = [5, 7],
      mP = [24, 8, 24],
      FP = .5,
      tP = 1 / .6,
      oP = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class vP {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Lu.isMobile)();
        this.state = new JP, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(OO) {
          return OO ? cP : rP
        }(OO)
      }
      startFallout(OO, DO) {
        this.state.start(OO, DO)
      }
      stopFallout() {
        this.state.stop()
      }
      GL(OO) {
        this.state.GL(OO, performance.now())
      }
      onAfterRender(OO, DO) {
        var MO;
        const TO = performance.now(),
          SO = 0 === this.lastMs ? 0 : Math.min(TO - this.lastMs, 250) / 1e3;
        this.lastMs = TO;
        const HO = this.state.perS(TO, DO, this.tier);
        if (HO <= 0 || !OO.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + HO * SO, HO / 4);
        const IO = Math.floor(this.budget);
        if (IO < 1) return;
        this.budget -= IO;
        const uO = this.at;
        uO[0] = DO[0], uO[1] = DO[1] + 12, uO[2] = DO[2];
        const kO = null !== (MO = this.systems) && void 0 !== MO ? MO : this.create(OO, uO),
          aO = this.amounts;
        aO[0] = 0, aO[1] = 0;
        for (let QO = 0; QO < IO; QO++) aO[Math.random() < .3 ? 1 : 0]++;
        for (let QO = 0; QO < kO.length; QO++) aO[QO] > 0 && (kO[QO].moveTo(uO, mP), kO[QO].emit(aO[QO]))
      }
      dispose() {
        for (const DO of null !== (OO = this.systems) && void 0 !== OO ? OO : []) {
          var OO;
          DO.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(OO, DO) {
        return this.systems = oP.map((MO => {
          let {
            rgba: [TO, SO, HO, IO],
            share: uO
          } = MO;
          const kO = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * uO),
            minLifeTime: BP[0] / tP,
            maxLifeTime: BP[1] / tP,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [FP, -1, FP],
            colorGradients: [{
              timeFraction: 0,
              minColor: [TO, SO, HO, 0]
            }, {
              timeFraction: .15,
              minColor: [TO, SO, HO, IO]
            }, {
              timeFraction: .8,
              minColor: [TO, SO, HO, IO]
            }, {
              timeFraction: 1,
              minColor: [TO, SO, HO, 0]
            }],
            blendMode: zu.h.Standard
          };
          return OO.createParticles(kO, {
            pos: DO,
            half: mP
          })
        })), this.systems
      }
    }
    const VP = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function bP(OO) {
      const DO = /\|rot(\d)/.exec(OO);
      return VP[DO ? Number(DO[1]) : 1]
    }
    var GP = MO(672),
      nP = MO(45634);
    const Ox = new Set(GP.n);

    function Dx(OO) {
      if (-2 !== OO.count) return null;
      const DO = bO(OO.item);
      return null !== DO && Ox.has(DO) ? DO : null
    }

    function Mx(OO) {
      const {
        width: DO,
        height: MO
      } = (0, nP.e)(OO).hitBoxDimensions;
      return .55 / Math.max(DO, MO)
    }

    function Tx(OO, DO, MO) {
      if (!MO) return !1;
      const TO = OO[0] + .5 - DO[0],
        SO = OO[1] + .5 - DO[1],
        HO = OO[2] + .5 - DO[2];
      return TO * TO + SO * SO + HO * HO <= 576
    }

    function Sx(OO, DO) {
      return Math.atan2(OO[0], OO[2]) + Math.PI + DO
    }

    function Hx(OO, DO) {
      const MO = 2 * Math.PI;
      return (OO + MO * DO / 1e4) % MO
    }
    class Ix {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = OO, this.now = DO, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = OO.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(OO, DO) {
        if (0 === this.farms.size) return;
        const MO = this.now(),
          TO = Number.isNaN(this.frameMs) ? 0 : Math.min(MO - this.frameMs, 100);
        this.frameMs = MO, MO - this.checkedMs >= 1e3 && (this.checkedMs = MO, this.check(OO, DO));
        for (const SO of this.farms.values()) SO.shown && SO.running && null !== SO.model && TO > 0 && (SO.spin = Hx(SO.spin, TO), SO.model.setPose(SO.feet, Sx(SO.front, SO.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const OO of this.farms.values()) this.drop(OO);
        this.farms.clear()
      }
      sync() {
        const OO = new Set;
        for (const DO of this.labels.list()) {
          const MO = Dx(DO);
          if (null === MO) continue;
          OO.add(DO.key);
          const TO = this.farms.get(DO.key);
          if ((null === TO || void 0 === TO ? void 0 : TO.mob) === MO) continue;
          TO && this.drop(TO);
          const [SO, HO, IO] = DO.pos;
          this.farms.set(DO.key, {
            pos: DO.pos,
            feet: [SO + .5, HO + 1, IO + .5],
            mob: MO,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [DO, MO] of this.farms) OO.has(DO) || (this.drop(MO), this.farms.delete(DO));
        this.checkedMs = -1 / 0
      }
      check(OO, DO) {
        for (const MO of this.farms.values()) {
          const [TO, SO, HO] = MO.pos, IO = QE(OO, MO.pos);
          null !== IO && CM(IO) === BO && Tx(MO.pos, DO, "Air" === QE(OO, [TO, SO + 1, HO])) ? (MO.running = IO.endsWith("|Running"), MO.front = bP(IO), null === MO.model && (MO.model = OO.createMobModel(MO.mob, Mx(MO.mob)), null === MO.model) || (MO.model.setPose(MO.feet, Sx(MO.front, MO.spin)), MO.shown || (MO.model.setVisible(!0), MO.shown = !0))) : (MO.shown && null !== MO.model && MO.model.setVisible(!1), MO.shown = !1)
        }
      }
      drop(OO) {
        var DO;
        null === (DO = OO.model) || void 0 === DO || DO.dispose(), OO.model = null, OO.shown = !1
      }
    }
    class ux {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(OO) {
        var DO;
        this.island = OO.baf2ColIsland, this.islandSite = (DO = OO.baf2ColSite) && 8 === DO.length ? {
          spawnXZ: [DO[0], DO[1]],
          coreXZ: [DO[2], DO[3]],
          minXZ: [DO[4], DO[5]],
          maxXZ: [DO[6], DO[7]]
        } : null, this.views = OO.baf2ColList.map((OO => ({
          entry: QD(OO)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(OO) {
        this.status = OO, this.emit()
      }
      onOpen(OO) {
        this.openHeld = OO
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
        return this.views.map((OO => OO.entry))
      }
      entryAtRoot(OO) {
        var DO;
        return null === (DO = this.views.find((DO => {
          let {
            entry: MO
          } = DO;
          return MO.focus[0] === OO[0] && MO.focus[1] === OO[1] + 1 && MO.focus[2] === OO[2]
        }))) || void 0 === DO ? void 0 : DO.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(OO, DO) {
        return Pk(this.entries(), OO, DO)
      }
      lookSource() {
        return {
          handles: OO => MT(OO) >= 0 || TT(OO),
          line: (OO, DO) => this.lookLine(OO, DO),
          version: () => this.beamsVersion
        }
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const OO of this.listeners) OO()
      }
    }
    const kx = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((OO => OO / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((OO => [OO, OO + 1, OO + 2, OO, OO + 2, OO + 3]))
    };

    function ax(OO, DO, MO, TO, SO, HO, IO) {
      let uO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const kO = Math.cos(uO),
        aO = Math.sin(uO),
        QO = OO.positions.length / 3,
        {
          positions: LO,
          indices: gO
        } = kx;
      for (let zO = 0; zO < LO.length; zO += 3) {
        const uO = LO[zO] * SO,
          QO = LO[zO + 2] * IO;
        OO.positions.push(DO + uO * kO + QO * aO, MO + LO[zO + 1] * HO, TO - uO * aO + QO * kO)
      }
      for (const zO of gO) OO.indices.push(QO + zO)
    }

    function Qx(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return DO < 1 ? {
        rgb: OO,
        alpha: DO
      } : {
        rgb: OO,
        alpha: 1,
        opaque: !0
      }
    }
    class Lx {
      constructor(OO, DO) {
        this.style = OO, this.perSource = DO, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(OO) {
        this.sources = OO, 0 === OO.length && (this.budget = 0)
      }
      fL(OO, DO, MO) {
        const TO = this.sources.length;
        if (0 !== TO) {
          var SO, HO;
          this.budget = Math.min(this.budget + (SO = TO, HO = this.perSource, Math.min(SO * HO, yk) * DO), 2);
          for (let DO = 0; DO < TO && this.budget >= 1; DO++) {
            const DO = this.sources[this.cursor % TO];
            this.cursor = (this.cursor + 1) % TO;
            if (!(Math.max(Math.abs(DO.x - MO[0]), Math.abs(DO.y - MO[1]), Math.abs(DO.z - MO[2])) > 32)) return this.puff(OO, DO), void this.budget--
          }
        }
      }
      dispose() {
        var OO;
        null === (OO = this.particles) || void 0 === OO || OO.dispose(), this.particles = null, this.sources = []
      }
      puff(OO, DO) {
        let {
          x: MO,
          y: TO,
          z: SO,
          h: HO,
          faces: IO
        } = DO;
        const uO = function(OO, DO, MO, TO, SO) {
            const [HO, IO, uO] = SO[Math.floor(Math.random() * SO.length)], kO = .04, aO = (OO, DO, MO) => OO > 0 ? DO + MO + kO : OO < 0 ? DO - kO : DO + .1, QO = (OO, DO, MO) => OO > 0 ? DO + MO + kO : OO < 0 ? DO - kO : DO + MO - .1, LO = [aO(HO, OO, 1), aO(IO, DO, TO), aO(uO, MO, 1)], gO = [QO(HO, OO, 1), QO(IO, DO, TO), QO(uO, MO, 1)];
            return {
              pos: [(LO[0] + gO[0]) / 2, (LO[1] + gO[1]) / 2, (LO[2] + gO[2]) / 2],
              half: [(gO[0] - LO[0]) / 2, (gO[1] - LO[1]) / 2, (gO[2] - LO[2]) / 2],
              out: [HO, IO, uO]
            }
          }(MO, TO, SO, HO, IO),
          {
            style: kO
          } = this,
          aO = this.particles ??= OO.createParticles(IP(kO, Math.ceil(kO.count * yk * kO.life[1]) + 4), uO);
        aO.moveTo(uO.pos, uO.half);
        const [QO, LO, gO] = uO.out, zO = kO.spread;
        aO.setDirections([QO - zO, .6 + LO, gO - zO], [QO + zO, 1 + LO, gO + zO]), aO.emit(kO.count)
      }
    }
    const gx = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class zx {
      constructor() {
        this.green = new Lx(Yk.green, jk), this.pink = new Lx(Yk.pink, ek), this.colliders = [], this.lastMs = 0
      }
      setSources(OO) {
        this.colliders = OO;
        const DO = [],
          MO = [];
        for (const TO of OO) {
          const [OO, SO, HO] = TO.focus;
          DO.push({
            x: OO,
            y: SO - 1,
            z: HO,
            h: 2,
            faces: gx
          });
          for (let DO = 0; DO < 4; DO++) {
            if (!TO.live[DO]) continue;
            const [OO, SO, HO] = IT(TO.focus, DO, VM.LASER_D), [IO, , uO] = HT[DO], kO = gx.filter((OO => OO[0] !== IO || OO[2] !== uO || 0 !== OO[1]));
            MO.push({
              x: OO,
              y: SO,
              z: HO,
              h: 1,
              faces: kO
            })
          }
        }
        this.green.setSources(DO), this.pink.setSources(MO)
      }
      onAfterRender(OO) {
        const DO = performance.now(),
          MO = 0 === this.lastMs ? 0 : Math.min(DO - this.lastMs, 250) / 1e3;
        if (this.lastMs = DO, 0 === this.colliders.length || !OO.particlesEnabled()) return;
        const TO = OO.getCameraPosition();
        this.green.fL(OO, MO, TO), this.pink.fL(OO, MO, TO)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Ex = 1.04,
      Px = Qx([1, 120 / 255, 220 / 255]),
      xx = Qx([1, .25, .25], .35);
    class Xx {
      constructor(OO) {
        this.store = OO, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new zx
      }
      onAfterRender(OO) {
        this.store.version() !== this.builtVersion && this.rebuild(OO);
        const DO = performance.now();
        for (const MO of this.beams) {
          const TO = 1 + .35 * Math.sin(DO / 700 * Math.PI * 2 + MO.phase);
          OO.setGameMesh(MO.mesh, {
            scale: [MO.alongX ? 1 : TO, TO, MO.alongX ? TO : 1]
          })
        }
        this.glow.onAfterRender(OO)
      }
      dispose(OO) {
        this.clear(OO), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(OO) {
        this.clear(OO), this.builtVersion = this.store.version();
        const DO = [];
        for (const {
            entry: MO
          }
          of this.store.colliders()) MO.on && MO.live.some(Boolean) && (this.addBeams(OO, MO), DO.push(MO)), MO.blockers.length > 0 && this.addMarkers(OO, MO);
        this.glow.setSources(DO)
      }
      addBeams(OO, DO) {
        const [MO, TO, SO] = DO.focus, HO = Rk - .25, IO = (.25 + Rk) / 2;
        for (let uO = 0; uO < 4; uO++) {
          if (!DO.live[uO]) continue;
          const [kO, , aO] = HT[uO], QO = 0 !== kO, LO = {
            positions: [],
            indices: []
          };
          ax(LO, 0, 0, 0, QO ? HO : .2, .2, QO ? .2 : HO);
          const gO = [MO + .5 + kO * IO, TO + .5, SO + .5 + aO * IO],
            zO = OO.createGameMesh(LO, Px, gO);
          this.meshes.push(zO), this.beams.push({
            mesh: zO,
            alongX: QO,
            phase: uO * Math.PI / 2
          })
        }
      }
      addMarkers(OO, DO) {
        const MO = DO.blockers[0],
          TO = {
            positions: [],
            indices: []
          };
        for (const [SO, HO, IO] of DO.blockers) ax(TO, SO - MO[0] + .5, HO - MO[1] + .5, IO - MO[2] + .5, Ex, Ex, Ex);
        this.meshes.push(OO.createGameMesh(TO, xx, MO))
      }
      clear(OO) {
        for (const DO of this.meshes) OO.disposeGameMesh(DO);
        this.meshes = [], this.beams = []
      }
    }
    const px = [.56, .83, 1],
      wx = [1, .73, .08],
      Cx = [1, .25, .25],
      Zx = [.85, .85, .85],
      Kx = [.3, .45, .6];

    function Ux(OO, DO, MO, TO) {
      let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const IO = SO / 2,
        uO = SO + HO;
      for (const kO of [-IO, IO])
        for (const SO of [-IO, IO]) ax(OO, DO, MO + kO, TO + SO, uO, HO, HO), ax(OO, DO + kO, MO, TO + SO, HO, uO, HO), ax(OO, DO + kO, MO + SO, TO, HO, HO, uO)
    }

    function sx(OO) {
      return DO => OO.isBlockInLoadedChunk(DO[0], DO[1], DO[2]) && 0 === OO.getBlockId(DO[0], DO[1], DO[2])
    }

    function Ax(OO) {
      return OO.map((OO => {
        let {
          free: DO,
          blocked: MO,
          gaps: TO,
          supports: SO
        } = OO;
        return `${DO.join(";")}|${MO.join(";")}|${TO.join(";")}|${SO.join(";")}`
      })).join("/")
    }

    function Rx(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const HO = DO[0],
        IO = {
          positions: [],
          indices: []
        };
      for (const [uO, kO, aO] of DO) Ux(IO, uO - HO[0] + .5, kO - HO[1] + .5, aO - HO[2] + .5, TO, SO);
      return OO.createGameMesh(IO, MO, HO)
    }
    class jx {
      constructor(OO) {
        this.store = OO, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(OO, DO, MO) {
        var TO;
        const SO = null === (TO = OO.lN(DO)) || void 0 === TO ? void 0 : TO.name;
        if (SO !== GM && SO !== bM) return void("" !== this.shownKey && this.show(OO, "", []));
        const HO = performance.now();
        if (HO - this.lastCheckMs >= 200 && (this.lastCheckMs = HO, SO === GM ? this.check(OO, MO) : this.preview(OO, MO)), this.pulses.length > 0) {
          const DO = 1 + .12 * Math.sin(HO / 1e3 * 1.25 * Math.PI * 2),
            MO = [DO, DO, DO];
          for (const TO of this.pulses) OO.setGameMesh(TO, {
            scale: MO
          })
        }
      }
      dispose(OO) {
        this.clear(OO), this.shownKey = ""
      }
      check(OO, DO) {
        const MO = sx(OO),
          TO = [];
        for (const {
            entry: HO
          }
          of this.store.colliders()) {
          HO.focus.every(((OO, MO) => Math.abs(OO + .5 - DO[MO]) <= VM.GHOST_REACH)) && TO.push(Ak(HO, MO))
        }
        const SO = Ax(TO);
        SO !== this.shownKey && this.show(OO, SO, TO)
      }
      preview(OO, DO) {
        const MO = OO.getTargetedBlock(),
          TO = MO ? [MO.Ez[0], MO.Ez[1], MO.Ez[2]] : null,
          SO = null !== TO && TO.every(((OO, MO) => Math.abs(OO + .5 - DO[MO]) <= 8)),
          HO = this.store.site(),
          IO = SO && HO ? function(OO, DO, MO) {
            const TO = ST(OO);
            if (!TO.every(DO)) return null;
            const SO = aT(OO, MO);
            return {
              column: TO,
              spots: Ak({
                focus: TO[1],
                lasers: [!1, !1, !1, !1],
                open: SO,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, DO),
              fits: SO.filter(Boolean).length >= VM.MIN_SPOTS
            }
          }(TO, sx(OO), HO) : null,
          uO = IO ? [IO.spots] : [],
          kO = IO ? `preview ${TO.join(",")}|${IO.fits}|${Ax(uO)}` : "";
        var aO, QO;
        kO !== this.shownKey && this.show(OO, kO, uO, null !== (aO = null === IO || void 0 === IO ? void 0 : IO.column) && void 0 !== aO ? aO : [], null === (QO = null === IO || void 0 === IO ? void 0 : IO.fits) || void 0 === QO || QO)
      }
      show(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          SO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(OO), this.shownKey = DO, TO.length > 0 && this.meshes.push(Rx(OO, TO, Qx(SO ? Zx : Cx)));
        for (const {
            free: HO,
            blocked: IO,
            gaps: uO,
            supports: kO
          }
          of MO) {
          for (const [DO, MO, TO] of HO) {
            const SO = {
              positions: [],
              indices: []
            };
            Ux(SO, 0, 0, 0);
            const HO = OO.createGameMesh(SO, Qx(px), [DO + .5, MO + .5, TO + .5]);
            this.meshes.push(HO), this.pulses.push(HO)
          }
          IO.length > 0 && this.meshes.push(Rx(OO, IO, Qx(wx))), uO.length > 0 && this.meshes.push(Rx(OO, uO, Qx(Cx), 1.06, .07)), kO.length > 0 && this.meshes.push(Rx(OO, kO, Qx(Kx)))
        }
      }
      clear(OO) {
        for (const DO of this.meshes) OO.disposeGameMesh(DO);
        this.meshes = [], this.pulses = []
      }
    }
    class ex {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(OO) {
        if (!OO.baf2TermOpen) return !1;
        OO.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [DO, MO] of OO.baf2TermItems) MO > 0 ? this.stored.set(DO, MO) : this.stored.delete(DO);
        if (OO.baf2TermHeld && (this.held = new Map(OO.baf2TermHeld)), this.pending = this.pending.filter((DO => DO.seq > OO.baf2TermAcked)), this.silos = OO.baf2TermSilos, this.readOnly = OO.baf2TermReadOnly, this.pocket = !0 === OO.baf2TermPocket, OO.baf2TermReset) this.resort();
        else {
          const OO = new Set(this.order);
          for (const DO of this.stored.keys()) OO.has(DO) || this.order.push(DO)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((OO, DO) => this.amount(DO) - this.amount(OO) || OO.localeCompare(DO))), this.changed()
      }
      take(OO, DO) {
        const MO = uD(OO, this.amount(DO));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: DO,
          amount: MO,
          put: !1
        }), this.recents = [DO, ...this.recents.filter((OO => OO !== DO))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: OO,
          baf2TerminalItem: DO
        }
      }
      put(OO, DO) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: DO,
          amount: uD(OO, this.heldAmount(DO)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: OO,
          baf2TerminalItem: DO
        }
      }
      putAll() {
        this.seq++;
        for (const OO of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: OO,
          amount: this.heldAmount(OO),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(OO) {
        var DO;
        let MO = null !== (DO = this.stored.get(OO)) && void 0 !== DO ? DO : 0;
        for (const TO of this.pending) TO.item === OO && (MO += TO.put ? TO.amount : -TO.amount);
        return Math.max(0, MO)
      }
      heldAmount(OO) {
        var DO;
        let MO = null !== (DO = this.held.get(OO)) && void 0 !== DO ? DO : 0;
        for (const TO of this.pending) TO.put && TO.item === OO && (MO -= TO.amount);
        return Math.max(0, MO)
      }
      heldItems() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((DO => DO === OO || this.heldAmount(DO) > 0))
      }
      items() {
        return this.order.filter((OO => this.amount(OO) > 0))
      }
      recent() {
        return this.recents.filter((OO => this.amount(OO) > 0))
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
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      changed() {
        this.version++;
        for (const OO of this.listeners) OO()
      }
    }
    var yx = MO(45597);
    const ix = {
      isBlock: OO => void 0 !== jO.j[OO],
      harvestType: OO => {
        var DO;
        return null === (DO = jO.j[OO]) || void 0 === DO ? void 0 : DO.harvestType
      },
      harvestLevel: OO => {
        var DO;
        return null === (DO = jO.j[OO]) || void 0 === DO ? void 0 : DO.harvestLevel
      },
      dropsNothing: OO => {
        var DO;
        return null === (null === (DO = jO.j[OO]) || void 0 === DO ? void 0 : DO.drops)
      },
      displayName: OO => {
        var DO;
        return null === (DO = yI.l[OO]) || void 0 === DO ? void 0 : DO.displayName
      },
      description: OO => {
        var DO;
        return null === (DO = yI.l[OO]) || void 0 === DO ? void 0 : DO.description
      },
      harvests: OO => {
        var DO;
        return null === (DO = yI.l[OO]) || void 0 === DO ? void 0 : DO.harvests
      },
      level: OO => {
        var DO;
        return null === (DO = yI.l[OO]) || void 0 === DO ? void 0 : DO.level
      }
    };

    function Yx(OO, DO, MO) {
      return function(OO, DO, MO, TO) {
        var SO, HO;
        const IO = DO.split("|")[0],
          uO = OO.isBlock(DO) ? DO : OO.isBlock(IO) ? IO : null;
        if (null === uO || "rock" !== OO.harvestType(uO) || OO.dropsNothing(uO) && !AT.has(IO)) return null;
        const kO = MO && "rock" === OO.harvests(MO) ? null !== (SO = OO.level(MO)) && void 0 !== SO ? SO : 0 : null,
          aO = null !== (HO = null !== TO && void 0 !== TO ? TO : OO.harvestLevel(uO)) && void 0 !== HO ? HO : 0;
        return (null !== kO ? aO <= kO : 0 === OO.harvestLevel(uO)) ? null : xT(OO, aO)
      }(ix, OO, DO, MO)
    }

    function Wx(OO, DO) {
      return function(OO, DO, MO) {
        if (DO === PT[0]) return [(0, JO.xd)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, JO.H.whiteUiText)];
        const TO = MO.split("|")[0],
          SO = OO.isBlock(TO) ? OO.displayName(TO) : void 0,
          HO = "string" === typeof SO ? SO : SO && "translationKey" in SO ? `$t(${SO.translationKey})` : TO;
        return [(0, JO.xd)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: HO
          }
        }, JO.H.whiteUiText), (0, JO.xd)({
          translationKey: `item:${(0,JO.Qd)(DO)}`
        }, JO.H.yellowUiText)]
      }(ix, OO, DO)
    }
    const fx = "buildAFactory2Game:";
    const Nx = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function lx(OO) {
      return OO.endsWith(" Ore")
    }
    const dx = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      qx = [],
      hx = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: dx,
        plan: null,
        atomic: qx
      },
      rx = "buildAFactory2Game:",
      cx = new Set(["Splitter", "Sorting Gate"]),
      Jx = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class Bx {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = OO, this.planAt = DO, this.tierOf = MO, this.dQ = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = hx, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(OO, DO, MO) {
        var TO, SO, HO;
        let IO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const uO = null !== (TO = null === (SO = OO.lN(DO)) || void 0 === SO ? void 0 : SO.name) && void 0 !== TO ? TO : null,
          kO = OO.isPlayerCrouching(DO),
          aO = 0 === MO ? null : this.resolve(OO, MO),
          QO = null !== aO && null !== IO && cx.has(aO.rootName) && function(OO, DO) {
            return Jx.some((MO => {
              let [TO, SO] = MO;
              const HO = OO.getBlockId(DO[0] + TO, DO[1], DO[2] + SO);
              return 0 !== HO && "Express Belt" === OO.getMetaInfo(HO).rootName
            }))
          }(OO, IO),
          LO = this.updatePlan(0 === MO ? null : IO),
          gO = this.tierOf(),
          zO = null === IO ? null : (0, yx.h)(MO),
          EO = null !== zO && null !== IO && (0, yx.l)(function(OO) {
            return (DO, MO, TO) => OO.getBlockId(DO, MO, TO)
          }(OO), IO[0], IO[1], IO[2], zO),
          PO = this.readAfloat(OO, MO, IO);
        if (MO === this.dQ && EO === this.missesMaker && PO === this.afloat && uO === this.held && kO === this.crouching && QO === this.express && gO === this.tier && !LO && (!this.targetsLive || !this.liveMoved(IO))) return;
        this.dQ = MO, this.missesMaker = EO, this.afloat = PO, this.held = uO, this.crouching = kO, this.express = QO;
        const xO = QO && aO ? function(OO) {
          if (null === OO.info) return null;
          return OO.express ??= {
            ...OO.info,
            detail: `${rx}lookKeepsUpExpress`,
            detailItem: null
          }, OO.express
        }(aO) : null !== aO && EO && null !== zO ? this.besideMaker(aO, MO, zO) : null !== aO && PO ? this.hanging(aO) : null !== (HO = null === aO || void 0 === aO ? void 0 : aO.info) && void 0 !== HO ? HO : null;
        this.tier = gO;
        const XO = aO && xO ? function(OO, DO) {
          var MO, TO;
          const SO = jO.j[OO];
          if (!OO.endsWith(" Ore") || "rock" !== (null === SO || void 0 === SO ? void 0 : SO.harvestType) || 0 === SO.harvestLevel) return null;
          const HO = null !== (MO = SO.harvestLevel) && void 0 !== MO ? MO : 0,
            IO = DO ? yI.l[DO] : void 0;
          if ("rock" === (null === IO || void 0 === IO ? void 0 : IO.harvests) && (null !== (TO = IO.level) && void 0 !== TO ? TO : 0) >= HO) return null;
          const uO = (kO = HO, xT(ix, kO));
          var kO;
          if (null === uO) return null;
          const aO = (0, JS.c)(uO),
            QO = /^[AEIOU]/.test(uO) ? "An" : "";
          if ("rock" === (null === IO || void 0 === IO ? void 0 : IO.harvests) && DO) return {
            key: `${rx}lookToolTooWeak${QO}`,
            held: (0, JS.c)(DO),
            needed: aO
          };
          return {
            key: uO === PT[0] ? `${rx}lookNeedAnyPickaxe` : `${rx}lookNeedPickaxe${QO}`,
            held: null,
            needed: aO
          }
        }(aO.rootName, uO) : null;
        this.targetsLive = !0 === (null === aO || void 0 === aO ? void 0 : aO.live) && null !== IO;
        let pO = null;
        this.targetsLive && aO && IO && this.live && (this.livePos[0] = IO[0], this.livePos[1] = IO[1], this.livePos[2] = IO[2], this.liveVersion = this.live.version(), pO = this.live.line(aO.rootName, IO));
        const wO = null === xO ? dx : function(OO, DO, MO) {
            const TO = function(OO, DO, MO) {
              const TO = KM(OO);
              if (null === TO) return null;
              const SO = `${fx}lookPortMode_${TO}`,
                HO = eT(DO);
              if (HO && MO) return {
                mode: null,
                detail: SO,
                next: `${fx}lookWrenchPickUp`,
                nextState: null
              };
              const IO = UM(OO),
                uO = null === IO ? null : KM(IO);
              return null === uO ? {
                mode: null,
                detail: SO,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: SO,
                next: HO ? `${fx}lookWrenchNext` : `${fx}lookPortWrench`,
                nextState: `${fx}lookPortState_${uO}`
              }
            }(OO, DO, MO);
            if (null !== TO) return TO;
            const SO = BT(OO, DO, MO);
            return null === SO.mode && null === SO.next ? dx : SO
          }(OO.blockIdToBlockName(MO), uO, kO),
          CO = this.plan,
          ZO = aO && xO ? this.rowsOf(aO.rootName, gO) : qx,
          KO = this.snapshot;
        if (!(null === xO ? !KO.visible : KO.visible && xO === KO.info && (UO = XO, sO = KO.tool, UO === sO || null !== UO && null !== sO && UO.key === sO.key && UO.held === sO.held && UO.needed === sO.needed) && function(OO, DO) {
            return OO === DO || null !== OO && null !== DO && OO.key === DO.key && JSON.stringify([OO.params, OO.keys]) === JSON.stringify([DO.params, DO.keys])
          }(pO, KO.live) && function(OO, DO) {
            return OO.mode === DO.mode && OO.detail === DO.detail && OO.next === DO.next && OO.nextState === DO.nextState
          }(wO, KO.wrench) && ZE(CO, KO.plan) && ZO === KO.atomic)) {
          var UO, sO;
          this.snapshot = null === xO ? {
            ...KO,
            visible: !1
          } : {
            info: xO,
            visible: !0,
            tool: XO,
            live: pO,
            wrench: wO,
            plan: CO,
            atomic: ZO
          };
          for (const OO of this.listeners) OO()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = hx, this.dQ = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(OO, DO, MO) {
        if (null === MO || 0 === DO || !uO() || !lx(this.resolve(OO, DO).rootName)) return !1;
        const TO = `${MO[0]},${MO[1]},${MO[2]},${DO}`,
          SO = performance.now();
        return TO === this.afloatKey && SO - this.afloatAt < mx ? this.afloat : (this.afloatKey = TO, this.afloatAt = SO, function(OO, DO) {
          for (const [MO, TO, SO] of Nx) {
            const HO = DO(OO[0] + MO, OO[1] + TO, OO[2] + SO);
            if (void 0 === HO || null !== HO && !lx(HO)) return !1
          }
          return !0
        }(MO, ((DO, MO, TO) => function(OO, DO, MO, TO) {
          if (!OO.isBlockInLoadedChunk(DO, MO, TO)) return;
          const SO = OO.getBlockId(DO, MO, TO);
          return 0 === SO ? null : OO.getMetaInfo(SO).rootName
        }(OO, DO, MO, TO))))
      }
      liveMoved(OO) {
        var DO;
        const {
          livePos: MO
        } = this;
        return null === OO || OO[0] !== MO[0] || OO[1] !== MO[1] || OO[2] !== MO[2] || (null === (DO = this.live) || void 0 === DO ? void 0 : DO.version()) !== this.liveVersion
      }
      updatePlan(OO) {
        const DO = null === OO ? "" : OO.join(","),
          MO = performance.now();
        if (DO === this.planPos && MO - this.planMs < 250) return !1;
        this.planPos = DO, this.planMs = MO;
        const TO = null === OO ? null : this.planAt([OO[0], OO[1], OO[2]]),
          SO = !ZE(TO, this.plan);
        return this.plan = TO, SO
      }
      besideMaker(OO, DO, MO) {
        let {
          info: TO
        } = OO;
        if (null === TO) return null;
        let SO = this.besideMakerById.get(DO);
        if (void 0 === SO) {
          const OO = "cryo" === MO ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          SO = {
            ...TO,
            detail: `${rx}${OO}`,
            detailItem: null
          }, this.besideMakerById.set(DO, SO)
        }
        return SO
      }
      hanging(OO) {
        let {
          info: DO,
          rootName: MO
        } = OO;
        if (null === DO) return null;
        let TO = this.afloatByRoot.get(MO);
        return void 0 === TO && (TO = {
          ...DO,
          detail: `${rx}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(MO, TO)), TO
      }
      rowsOf(OO, DO) {
        if (null === DO) return qx;
        const MO = `${OO}|${DO}`;
        let TO = this.rowsByKey.get(MO);
        if (void 0 === TO) {
          const SO = function(OO, DO) {
            var MO;
            if (!(OO in UD)) return [];
            const TO = null !== (MO = sD[OO]) && void 0 !== MO ? MO : [],
              SO = new Map;
            for (const IO of AH(OO, DO))
              if ((TO.includes(IO) || sH(IO.output) && KH(IO.output) > TD(OO)) && KH(IO.output) <= DO) {
                var HO;
                const OO = null !== (HO = SO.get(IO.output)) && void 0 !== HO ? HO : [];
                OO.push(IO.input), SO.set(IO.output, OO)
              } return jH([...SO], (OO => {
              let [DO] = OO;
              return -KH(DO)
            })).map((OO => {
              let [DO, MO] = OO;
              return {
                output: DO,
                inputs: MO
              }
            }))
          }(OO, DO);
          TO = SO.length > 0 ? SO : qx, this.rowsByKey.set(MO, TO)
        }
        return TO
      }
      resolve(OO, DO) {
        const {
          rootId: MO,
          rootName: TO
        } = OO.getMetaInfo(DO), SO = (0, SM.l)(TO) ? DO : MO;
        let HO = this.byRootId.get(SO);
        const IO = uO();
        if (void 0 === HO || HO.nuclear !== IO) {
          var kO;
          const MO = function(OO) {
            return UT(ix, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO)
          }(TO, OO.blockIdToBlockName(DO));
          HO = {
            info: MO,
            rootName: TO,
            live: null !== MO && !0 === (null === (kO = this.live) || void 0 === kO ? void 0 : kO.handles(TO)),
            nuclear: IO
          }, this.byRootId.set(SO, HO)
        }
        return HO
      }
    }
    const mx = 500;
    var Fx = MO(42099);
    const tx = (0, TO.memo)((function(OO) {
        var DO, MO;
        let {
          store: SO
        } = OO;
        const {
          t: HO
        } = (0, zS.E)(), [IO, uO] = (0, TO.useState)(null), {
          top: kO
        } = (0, Fx.C)(IO), [aO, QO] = (0, TO.useState)((() => SO.get()));
        (0, TO.useEffect)((() => (QO(SO.get()), SO.subscribe((() => {
          QO(SO.get())
        })))), [SO]);
        const LO = null !== aO.info;
        (0, TO.useEffect)((() => {
          if (null === kO || !LO) return;
          const OO = document.documentElement;
          return OO.style.setProperty("--baf2-look-target-top", `${kO}px`), () => {
            OO.style.removeProperty("--baf2-look-target-top")
          }
        }), [kO, LO]);
        const {
          isTouchScreen: gO
        } = (0, SS.n)(["isTouchScreen"]), zO = (0, IS.n)().length > 0, {
          info: EO,
          tool: PO,
          live: xO,
          wrench: XO,
          atomic: pO
        } = aO, wO = aO.visible && !zO;
        if (null === EO) return null;
        const CO = null !== XO.detail ? HO(XO.detail) : null !== (DO = aO.plan) && void 0 !== DO && DO.ctrl ? HO("buildAFactory2Game:lookPlanCtrl") : null !== EO.detail ? HO(EO.detail, null === EO.detailItem ? void 0 : {
          item: HO(EO.detailItem)
        }) : null;
        return (0, aH.jsxs)("div", {
          ref: uO,
          className: aS()("Baf2LookTarget", {
            Visible: wO
          }),
          style: null === kO ? void 0 : {
            top: kO
          },
          "aria-hidden": !wO,
          children: [(0, aH.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: HO(EO.name)
          }), null !== aO.plan && (0, aH.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: HO(aO.plan.key, {
              kind: HO(aO.plan.kindKey),
              w: String(aO.plan.w),
              h: String(aO.plan.h),
              d: String(aO.plan.d),
              count: String(aO.plan.count)
            })
          }), void 0 !== (null === (MO = aO.plan) || void 0 === MO ? void 0 : MO.why) && (0, aH.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: HO(aO.plan.why)
          }), null !== XO.mode && (0, aH.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: HO(XO.mode)
          }), null !== PO ? (0, aH.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: HO(PO.key, {
              item: HO(PO.needed),
              held: null === PO.held ? "" : HO(PO.held)
            })
          }) : null !== xO ? (0, aH.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: HO(xO.key, Wk(HO, xO))
          }) : null !== CO && (0, aH.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: CO
          }), pO.length > 0 && (0, aH.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: HO("buildAFactory2Game:lookAtomicRecipes", {
              list: pO.map((OO => {
                let {
                  output: DO,
                  inputs: MO
                } = OO;
                const TO = MO.length > 1 ? ` ${HO("buildAFactory2Game:recipeMore",{count:String(MO.length-1)})}` : "";
                return `${HO((0,JS.c)(MO[0]))}${TO} \u2192 ${HO((0,JS.c)(DO))}`
              })).join(", ")
            })
          }), null !== XO.next && (0, aH.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: HO(XO.next, {
              state: null === XO.nextState ? "" : HO(XO.nextState),
              use: HO(gO ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      ox = [],
      vx = [
        [0, -1, 0]
      ];

    function Vx(OO) {
      const DO = [OO];
      for (let MO = 1; MO <= 4; MO++) MO > 1 && DO.push(`${OO}|meta|rot${MO}`), DO.push(`${OO}|meta|rot${MO}|Running`);
      return DO
    }

    function bx(OO, DO) {
      return [Math.floor(OO[0] / DO), Math.floor(OO[1] / DO), Math.floor(OO[2] / DO)]
    }

    function Gx(OO, DO, MO) {
      return `${OO},${DO},${MO}`
    }

    function nx(OO) {
      const DO = OO.split("|")[0];
      if (!nD(DO)) return ox;
      const MO = UD[DO];
      if (mD(MO)) return vx;
      const TO = bP(OO);
      return FD(MO) ? [
        [-TO[0], -TO[1], -TO[2]]
      ] : QS(MO) ? function(OO, DO) {
        const MO = OO[0] - 2 * DO[0],
          TO = OO[2] - 2 * DO[2],
          SO = [];
        for (let HO = -1; HO <= 1; HO++)
          for (let DO = -1; DO <= 1; DO++) SO.push([MO + HO, OO[1], TO + DO]);
        return SO
      }([0, 0, 0], TO) : ox
    }
    const OX = [.5, .5, .5],
      DX = [.2, .8, .3],
      MX = [.45, 1, .5];
    class TX {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(OO) {
        this.indexed = !0;
        for (const DO of XD)
          for (const MO of Vx(DO)) {
            const DO = OO.blockNameToBlockId(MO, !0),
              TO = nx(MO);
            null !== DO && TO.length > 0 && (this.offsetsList.push(TO), this.offsetsIndexById[DO] = this.offsetsList.length)
          }
      }
      onAfterRender(OO, DO) {
        this.indexed || this.index(OO);
        const MO = performance.now();
        if (MO - this.lastCheckMs < 100) return;
        this.lastCheckMs = MO, this.checks++;
        const TO = Fz.g.UL,
          [SO, HO, IO] = bx(DO, TO);
        let uO = !1;
        const kO = [];
        let aO = 0;
        for (let QO = SO - 2; QO <= SO + 2; QO++)
          for (let DO = HO - 1; DO <= HO + 1; DO++)
            for (let SO = IO - 2; SO <= IO + 2; SO++) {
              const HO = aO++,
                IO = Gx(QO, DO, SO),
                LO = OO.getChunkVersion(QO, DO, SO);
              let gO = this.chunks.get(IO);
              null !== LO ? (gO || (gO = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(IO, gO)), gO.seenAt = this.checks, gO.checkedVersion !== LO && (gO.checkedVersion = LO, uO = !0), gO.scannedVersion !== LO && MO - gO.scannedAt >= 500 && kO.push({
                slot: HO,
                entry: gO,
                origin: [QO * TO, DO * TO, SO * TO]
              })) : (uO ||= void 0 !== gO, this.chunks.delete(IO))
            }
        this.scanDue(OO, kO) && (uO = !0);
        for (const [QO, LO] of this.chunks) LO.seenAt !== this.checks && (uO ||= LO.machines.length > 0, this.chunks.delete(QO));
        for (const QO of this.chunks.values())
          for (const [DO, MO, TO] of QO.cellChunks)(Math.abs(DO - SO) > 2 || Math.abs(MO - HO) > 1 || Math.abs(TO - IO) > 2) && this.watchCellChunk(OO, DO, MO, TO) && (uO = !0);
        for (const [QO, LO] of this.cellChunks) LO.seenAt !== this.checks && this.cellChunks.delete(QO);
        uO && this.refresh(OO)
      }
      dispose(OO) {
        this.clearMeshes(OO), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(OO, DO) {
        const MO = Math.max(DO.findIndex((OO => {
          let {
            slot: DO
          } = OO;
          return DO >= this.scanFrom
        })), 0);
        let TO = 96;
        for (let SO = 0; SO < DO.length; SO++) {
          const {
            slot: HO,
            entry: IO,
            origin: uO
          } = DO[(MO + SO) % DO.length];
          if (TO -= this.scan(OO, IO, uO), TO <= 0) {
            this.scanFrom = HO + 1;
            break
          }
        }
        return DO.length > 0
      }
      scan(OO, DO, MO) {
        let [TO, SO, HO] = MO;
        const IO = Fz.g.UL,
          uO = this.hits;
        uO.length = 0;
        const kO = OO.scanBlocks(TO, SO, HO, TO + IO, SO + IO, HO + IO, this.offsetsIndexById, uO),
          aO = [];
        for (let QO = 0; QO < uO.length; QO += 4) aO.push({
          pos: [uO[QO], uO[QO + 1], uO[QO + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[uO[QO + 3]] - 1]
        });
        return DO.machines = aO, DO.cellChunks = function(OO, DO) {
          const MO = new Set,
            TO = [];
          for (const {
              pos: SO,
              offsets: HO
            }
            of OO)
            for (const [OO, IO, uO] of HO) {
              const HO = bx([SO[0] + OO, SO[1] + IO, SO[2] + uO], DO),
                kO = Gx(...HO);
              MO.has(kO) || (MO.add(kO), TO.push(HO))
            }
          return TO
        }(aO, IO), DO.scannedVersion = DO.checkedVersion, DO.scannedAt = performance.now(), Math.max(kO, 1)
      }
      watchCellChunk(OO, DO, MO, TO) {
        const SO = Gx(DO, MO, TO),
          HO = OO.getChunkVersion(DO, MO, TO),
          IO = this.cellChunks.get(SO);
        return null === HO ? this.cellChunks.delete(SO) : (null === IO || void 0 === IO ? void 0 : IO.version) === HO ? (IO.seenAt = this.checks, !1) : (this.cellChunks.set(SO, {
          version: HO,
          seenAt: this.checks
        }), !0)
      }
      refresh(OO) {
        const DO = function(OO, DO) {
            const MO = new Set,
              TO = [];
            for (const {
                pos: SO,
                offsets: HO
              }
              of OO)
              for (const [OO, IO, uO] of HO) {
                const HO = SO[0] + OO,
                  kO = SO[1] + IO,
                  aO = SO[2] + uO,
                  QO = `${HO},${kO},${aO}`;
                MO.has(QO) || (MO.add(QO), DO(HO, kO, aO) && TO.push([HO, kO, aO]))
              }
            return TO
          }([...this.chunks.values()].flatMap((OO => OO.machines)), ((DO, MO, TO) => OO.isBlockInLoadedChunk(DO, MO, TO) && 0 === OO.getBlockId(DO, MO, TO))),
          MO = DO.join(";");
        MO !== this.shownKey && (this.shownKey = MO, this.clearMeshes(OO), DO.length > 0 && (this.meshes = [this.build(OO, DO, !1), this.build(OO, DO, !0)]))
      }
      build(OO, DO, MO) {
        const TO = DO[0],
          SO = [],
          HO = [];
        for (const [IO, uO, kO] of DO)(0, tz.g)(SO, HO, [IO - TO[0] + .5, uO - TO[1] + .5, kO - TO[2] + .5], OX, MO);
        return OO.createGameMesh({
          positions: SO,
          indices: HO
        }, {
          rgb: MO ? MX : DX,
          alpha: .4
        }, TO)
      }
      clearMeshes(OO) {
        for (const DO of this.meshes) OO.disposeGameMesh(DO);
        this.meshes = []
      }
    }
    const SX = 1 / .6,
      HX = 200,
      IX = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      uX = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      kX = 2 * Math.PI / 3;
    class aX {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IX;
        this.style = OO, this.particles = null, this.points = new Float32Array(800), this.budget = HX, this.lastMs = 0
      }
      static blade() {
        return new aX(uX)
      }
      GL(OO, DO) {
        const MO = Math.min(DO.arcStruck, DO.arcPoints.length);
        this.draw(OO, [DO.arcFrom, ...DO.arcPoints], DO.arcPoints.slice(0, MO))
      }
      onBlade(OO, DO) {
        const [MO, TO, SO] = DO.bladeCentre, [HO, IO] = DO.bladeFacing, uO = MO - 1.5 * HO, kO = SO - 1.5 * IO, aO = Math.atan2(IO, HO), QO = [];
        for (let LO = 0; LO <= 8; LO++) {
          const OO = aO - kX / 2 + kX * LO / 8;
          QO.push([uO + 2.5 * Math.cos(OO), TO, kO + 2.5 * Math.sin(OO)])
        }
        this.draw(OO, QO, DO.bladeStruck)
      }
      dispose() {
        var OO;
        null === (OO = this.particles) || void 0 === OO || OO.stop(), this.particles = null
      }
      draw(OO, DO, MO) {
        if (!OO.particlesEnabled() || DO.length < 2) return;
        const TO = performance.now();
        this.budget = Math.min(HX, this.budget + (TO - this.lastMs) / 1e3 * HX), this.lastMs = TO;
        const SO = [];
        let HO = 0,
          IO = DO[0];
        for (const XO of DO.slice(1)) {
          const OO = Math.min(48, Math.round(Math.hypot(XO[0] - IO[0], XO[1] - IO[1], XO[2] - IO[2]) * this.style.perBlock));
          SO.push([IO, XO, OO]), HO += OO, IO = XO
        }
        const uO = MO.length;
        HO += 10 * uO;
        const kO = HO > this.budget ? this.budget / HO : 1;
        if (0 === HO || kO * HO < 1) return;
        const aO = DO[0],
          [QO, LO, gO] = aO,
          zO = this.points;
        let EO = 0;
        const PO = (OO, DO, MO, TO) => {
          const SO = 4 * EO;
          zO[SO] = OO - QO, zO[SO + 1] = DO - LO, zO[SO + 2] = MO - gO, zO[SO + 3] = TO, EO++
        };
        SO.forEach(((OO, DO) => {
          let [MO, TO, SO] = OO;
          const HO = Math.min(Math.floor(SO * kO), HX - EO),
            IO = Math.hypot(TO[0] - MO[0], TO[1] - MO[1], TO[2] - MO[2]),
            uO = 0 === DO && IO > 0 ? Math.min(.5, .1 * IO) / IO : 0;
          for (let kO = 0; kO < HO; kO++) {
            const OO = uO + (kO + .5) / HO * (1 - uO);
            PO(MO[0] + (TO[0] - MO[0]) * OO, MO[1] + (TO[1] - MO[1]) * OO, MO[2] + (TO[2] - MO[2]) * OO, .15)
          }
        }));
        const xO = Math.floor(10 * kO);
        for (let XO = 0; XO < uO; XO++) {
          const [OO, DO, TO] = MO[XO];
          for (let MO = 0; MO < xO && EO < HX; MO++) PO(OO, DO, TO, 2.5)
        }
        this.budget -= EO, this.particles ??= OO.createParticles(function(OO) {
          const [DO, MO] = OO.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: OO.life[0] / SX,
            maxLifeTime: OO.life[1] / SX,
            minSize: OO.size[0],
            maxSize: OO.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [DO[0], DO[1], DO[2], 1],
              maxColor: [MO[0], MO[1], MO[2], 1]
            }, {
              timeFraction: 1,
              minColor: [DO[0], DO[1], DO[2], 0],
              maxColor: [MO[0], MO[1], MO[2], 0]
            }],
            blendMode: zu.h.Add
          }
        }(this.style), {
          pos: aO
        }), this.particles.emitPoints(aO, zO, EO)
      }
    }
    const QX = new Set(["Sky Spring"]);

    function LX(OO, DO, MO) {
      const TO = OO.split("|")[0];
      return "Air" !== DO || MO || ! function(OO) {
        const DO = OO.split("|")[0];
        return void 0 !== VD[DO] || QX.has(DO)
      }(TO) ? null : OO
    }
    class gX {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(OO) {
        const DO = OO - this.lastTapAt >= 300;
        return this.lastTapAt = OO, DO
      }
    }
    class zX {
      constructor() {
        this.presses = new gX, this.predicted = null
      }
      tap(OO, DO) {
        const MO = this.presses.isNewPress(DO);
        return MO && (this.predicted = {
          station: OO,
          at: DO
        }), MO
      }
      consumeServerOpen(OO, DO) {
        const MO = this.predicted;
        return !(null === MO || MO.station !== OO || DO - MO.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class EX {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(OO, DO) {
        return OO && (this.thrustAt = DO), DO - this.thrustAt < 200
      }
    }
    const PX = [.1, .05, .1],
      xX = {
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
        blendMode: zu.h.OneOne
      };
    class XX {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new EX, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      GL(OO, DO) {
        for (const [MO, TO] of DO.baf2JetFlames) OO.isLocalPlayer(MO) || (TO ? this.lit.add(MO) : this.lit.delete(MO))
      }
      onAfterRender(OO, DO) {
        const MO = performance.now(),
          TO = this.hold.lit(this.selfThrusting(OO, DO), MO);
        for (const [SO, HO] of this.flames)(SO === DO ? TO : this.lit.has(SO)) || this.setEmitting(HO, !1), SO === DO || OO.getPositionView(SO) ? !HO.emitting && MO - HO.offAt >= 1300 && (HO.particles.stop(), this.flames.delete(SO)) : (HO.particles.dispose(), this.flames.delete(SO), this.lit.delete(SO));
        TO && this.draw(OO, DO, DO);
        for (const SO of this.lit) this.draw(OO, DO, SO)
      }
      dispose() {
        for (const OO of this.flames.values()) OO.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(OO, DO) {
        var MO;
        const TO = OO.getLocalPlayerMovement();
        return !!TO && (null !== (SO = {
          option: null !== (MO = OO.getClientOption(DO, "jumpHoldThrust")) && void 0 !== MO ? MO : null,
          jumping: TO.jumpHeld,
          onGround: TO.onGround,
          alive: OO.isAlive(DO)
        }).option && SO.option.maxUpSpeed >= 0 && SO.jumping && !SO.onGround && SO.alive);
        var SO
      }
      draw(OO, DO, MO) {
        var TO, SO;
        const HO = this.pos;
        if (!OO.readDrawnPosition(MO, HO)) return;
        const IO = OO.readDrawnPosition(DO, this.camera) ? this.camera : HO;
        if (!((HO[0] - IO[0]) ** 2 + (HO[1] - IO[1]) ** 2 + (HO[2] - IO[2]) ** 2 < 1600) || !OO.particlesEnabled()) {
          const OO = this.flames.get(MO);
          return void(OO && this.setEmitting(OO, !1))
        }
        const uO = null !== (TO = this.flames.get(MO)) && void 0 !== TO ? TO : this.create(OO, MO, HO),
          kO = null !== (SO = OO.getDrawnHeading(MO)) && void 0 !== SO ? SO : 0,
          aO = this.at;
        aO[0] = HO[0] - .35 * Math.sin(kO), aO[1] = HO[1] + 1.05, aO[2] = HO[2] - .35 * Math.cos(kO), uO.particles.moveTo(aO), this.setEmitting(uO, !0)
      }
      setEmitting(OO, DO) {
        OO.emitting !== DO && (OO.emitting = DO, DO || (OO.offAt = performance.now()), OO.particles.setEmitRate(DO ? 60 : 0))
      }
      create(OO, DO, MO) {
        const TO = {
          particles: OO.createParticles(xX, {
            pos: MO,
            half: PX
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(DO, TO), TO
      }
    }

    function pX(OO) {
      return "Reactor Frame" === tM("reactor", OO)
    }

    function wX(OO) {
      return jM("reactor", OO) && !pX(OO) && (OO.startsWith("Reactor Glass") || OO.startsWith("Reactor Port"))
    }
    const CX = "baf2Goal";
    class ZX {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [wS.k.subscribe("setDirectionArrow", (OO => {
          let {
            id: DO,
            position: MO
          } = OO;
          DO === CX && (this.goal = MO, this.checkedAt = -1 / 0)
        })), wS.k.subscribe("clearDirectionArrow", (OO => {
          let {
            id: DO
          } = OO;
          null !== DO && DO !== CX || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const OO of this.subs) wS.k.unsubscribe(OO)
      }
      sideOf(OO, DO, MO, TO) {
        const SO = this.goal;
        if (!SO) return 0;
        MO - this.checkedAt > 1e3 && (this.checkedAt = MO, this.open = function(OO, DO) {
          const [MO, TO, SO] = OO.map(Math.floor);
          if (!wX(DO(MO, TO, SO))) return null;
          for (const [HO, IO] of [
              [1, 0],
              [0, 1]
            ]) {
            const OO = DO(MO + HO, TO, SO + IO),
              uO = DO(MO - HO, TO, SO - IO);
            if (pX(uO) && wX(OO)) return [HO, 0, IO];
            if (pX(OO) && wX(uO)) return [0 - HO, 0, 0 - IO]
          }
          return null
        }(SO, ((DO, MO, TO) => OO.blockIdToBlockName(OO.getBlockId(DO, MO, TO)))));
        const HO = this.open;
        if (!HO) return 0;
        const IO = TO(SO);
        if (Math.abs(IO.x - DO.x) > .05 || Math.abs(IO.y - DO.y) > .05) return 0;
        const uO = TO([SO[0] + HO[0], SO[1], SO[2] + HO[2]]).x - IO.x;
        return Math.abs(uO) < .3 ? 0 : uO > 0 ? 1 : -1
      }
    }
    class KX {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new ZX, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.Vg = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.Mw = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((OO => {
          for (const DO of OO) DO.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(DO.target, DO.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.Vg || this.clear()
        }, window.addEventListener("resize", this.Mw)
      }
      onAfterRender(OO, DO) {
        var MO;
        this.api = OO, this.project = null !== (MO = null === DO || void 0 === DO ? void 0 : DO.projectWorldPosToScreenPos) && void 0 !== MO ? MO : null, this.queued || this.Vg || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.Vg = !0;
        for (const OO of this.moved.keys()) OO.style.transform = "";
        this.moved.clear();
        for (const OO of this.sideLabels.keys()) OO.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.Mw)
      }
      clear() {
        for (const HO of this.moved.keys()) HO.isConnected || this.moved.delete(HO);
        for (const HO of this.sideLabels.keys()) HO.isConnected || this.sideLabels.delete(HO);
        if (0 === this.arrows.length) return;
        const OO = performance.now(),
          DO = OO - this.refreshedAt > 1e3;
        DO && (this.refreshedAt = OO, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const MO = this.trackerBox(),
          TO = this.barsBox(),
          SO = this.toastBox(DO);
        (MO || TO || SO) && DO && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let HO = 0; HO < this.arrows.length; HO++) {
          const DO = this.arrows[HO];
          this.labelOffsets.set(DO, this.runLabelAside(DO, OO));
          const IO = (MO ? this.shiftLeftOf(DO, MO) : 0) || this.shiftOnScreen(DO),
            uO = Math.min(TO ? this.liftAbove(DO, TO, IO) : 0, SO ? this.liftAbove(DO, SO, IO) : 0),
            kO = this.moved.get(DO);
          if (0 !== IO || 0 !== uO) {
            const OO = 0 === uO ? `translateX(${IO}px)` : `translate(${IO}px, ${uO}px)`;
            kO !== OO && (DO.style.transform = OO, this.moved.set(DO, OO))
          } else void 0 !== kO && (DO.style.transform = "", this.moved.delete(DO))
        }
      }
      trackerBox() {
        var OO, DO;
        const MO = null !== (OO = this.tracker) && void 0 !== OO && OO.isConnected ? this.tracker : null !== (DO = this.trackers[0]) && void 0 !== DO ? DO : null;
        if (MO !== this.tracker && this.watch(MO), this.boxStale && MO) {
          var TO, SO, HO;
          this.boxStale = !1;
          const OO = MO.closest(".NoRoom") ? null : MO.getBoundingClientRect(),
            DO = OO && OO.width > 0 ? null === (TO = this.hud) || void 0 === TO ? void 0 : TO.getBoundingClientRect() : void 0,
            IO = OO && DO ? Math.max(OO.top, DO.top) : null !== (SO = null === OO || void 0 === OO ? void 0 : OO.top) && void 0 !== SO ? SO : 0,
            uO = OO && DO ? Math.min(OO.bottom, DO.bottom) : null !== (HO = null === OO || void 0 === OO ? void 0 : OO.bottom) && void 0 !== HO ? HO : 0;
          this.box = OO && OO.width > 0 && uO > IO ? {
            left: OO.left,
            top: IO,
            right: OO.right,
            bottom: uO
          } : null
        }
        return MO ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var OO;
          this.barsStale = !1;
          const DO = null === (OO = this.statBars[0]) || void 0 === OO ? void 0 : OO.getBoundingClientRect();
          this.bars = DO && DO.width > 0 && DO.height > 0 ? {
            left: DO.left,
            top: DO.top,
            right: DO.right,
            bottom: DO.bottom
          } : null
        }
        return this.bars
      }
      toastBox(OO) {
        var DO;
        const MO = null !== (DO = this.toasts[0]) && void 0 !== DO ? DO : null;
        if (MO !== this.toastEl || OO && MO) {
          this.toastEl = MO;
          const OO = null === MO || void 0 === MO ? void 0 : MO.getBoundingClientRect();
          this.toast = OO && OO.width > 0 && OO.height > 0 ? {
            left: OO.left,
            top: OO.top,
            right: OO.right,
            bottom: OO.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(OO, DO, MO) {
        var TO;
        const SO = this.anchorOf(OO);
        if (!SO) return 0;
        const HO = SO.x + MO + (null !== (TO = this.labelOffsets.get(OO)) && void 0 !== TO ? TO : 0),
          {
            halfWidth: IO,
            labelled: uO
          } = this.extentOf(OO),
          kO = SO.y + this.em * (uO ? 6.2 : 3);
        return kO < DO.top - 6 || HO + IO < DO.left - 6 || HO - IO > DO.right + 6 ? 0 : DO.top - 6 - kO
      }
      watch(OO) {
        var DO, MO;
        this.tracker && this.sizes.unobserve(this.tracker), null === (DO = this.hud) || void 0 === DO || DO.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = OO, this.hud = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.closest(".Baf2QuestHud")) && void 0 !== MO ? MO : null, this.box = null, this.boxStale = !0, OO && this.sizes.observe(OO), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(OO, DO) {
        var MO;
        const TO = this.anchorOf(OO);
        if (!TO) return 0;
        const {
          y: SO
        } = TO, HO = TO.x + (null !== (MO = this.labelOffsets.get(OO)) && void 0 !== MO ? MO : 0), IO = this.em, {
          halfWidth: uO,
          labelled: kO
        } = this.extentOf(OO), aO = SO - IO, QO = HO + uO;
        return SO + IO * (kO ? 6.2 : 3) < DO.top || aO > DO.bottom || QO < DO.left - 6 || HO - uO > DO.right ? 0 : Math.max(DO.left - 6 - QO, 6 - (HO - uO))
      }
      shiftOnScreen(OO) {
        var DO;
        const MO = this.anchorOf(OO);
        if (!MO) return 0;
        const {
          halfWidth: TO
        } = this.extentOf(OO), SO = MO.x + (null !== (DO = this.labelOffsets.get(OO)) && void 0 !== DO ? DO : 0), HO = SO + TO - (this.innerWidth - 6);
        return HO > 0 ? -HO : Math.max(0, 6 - (SO - TO))
      }
      runLabelAside(OO, DO) {
        var MO;
        let TO = null;
        for (let IO = 0; IO < OO.children.length; IO++) OO.children[IO].classList.contains("DirectionArrowLabel") && (TO = OO.children[IO]);
        if (!TO) return 0;
        const SO = OO.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(OO) : null,
          HO = (SO && this.api ? this.side.sideOf(this.api, {
            x: SO.x / this.innerWidth * 100,
            y: SO.y / this.innerHeight * 100
          }, DO, this.project) : 0) * this.halfWidthOf(TO);
        return HO !== (null !== (MO = this.sideLabels.get(TO)) && void 0 !== MO ? MO : 0) && (TO.style.transform = 0 === HO ? "" : `translateX(-50%) translateX(${HO}px)`, 0 === HO ? this.sideLabels.delete(TO) : this.sideLabels.set(TO, HO)), HO
      }
      extentOf(OO) {
        let DO = this.em,
          MO = !1;
        for (let TO = 0; TO < OO.children.length; TO++) {
          const SO = OO.children[TO],
            HO = SO.classList.contains("DirectionArrowLabel");
          MO ||= HO, (HO || SO.classList.contains("DirectionArrowDistance")) && (DO = Math.max(DO, this.halfWidthOf(SO)))
        }
        return {
          halfWidth: DO,
          labelled: MO
        }
      }
      halfWidthOf(OO) {
        let DO = this.halfWidths.get(OO);
        return void 0 === DO && (DO = OO.offsetWidth / 2, this.halfWidths.set(OO, DO), this.sizes.observe(OO), this.labels.add(OO)), DO
      }
      forgetGoneLabels() {
        for (const OO of this.labels) OO.isConnected || (this.sizes.unobserve(OO), this.halfWidths.delete(OO), this.labels.delete(OO))
      }
      anchorOf(OO) {
        const DO = OO.style.translate,
          MO = this.anchors.get(OO);
        if (MO && MO.translate === DO && MO.innerWidth === this.innerWidth && MO.innerHeight === this.innerHeight) return MO;
        const TO = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(DO);
        if (!TO) return null;
        const SO = {
          translate: DO,
          x: parseFloat(TO[1]) / 100 * this.innerWidth,
          y: parseFloat(TO[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(OO, SO), SO
      }
    }
    const UX = "Baf2ArrowText";

    function sX(OO, DO) {
      const MO = OO.rows.find((OO => OO.current));
      return yO(OO.tutorial) && null !== MO && void 0 !== MO && MO.item && iS(MO) && AO(MO.item).includes(DO) ? MO.item : null
    }
    const AX = new class {
      constructor(OO) {
        this.select = OO, this.picks = new Map
      }
      open(OO, DO, MO) {
        const TO = sX(DO, OO);
        null !== TO && this.bg(OO, TO, MO)
      }
      follow(OO, DO) {
        if (uO())
          for (const [MO, {
              item: TO,
              had: SO
            }] of this.picks) {
            const HO = sX(OO, MO);
            HO !== TO && (null !== HO && DO(TO) > SO ? this.bg(MO, HO, DO) : this.picks.delete(MO))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      bg(OO, DO, MO) {
        this.picks.set(OO, {
          item: DO,
          had: MO(DO)
        }), this.select(OO, DO)
      }
    }(CS.p);

    function RX(OO) {
      return DO => {
        let MO = 0;
        for (const TO of OO.getInventoryItems())(null === TO || void 0 === TO ? void 0 : TO.name) === DO && (MO += null === TO.amount ? 1 : Math.max(TO.amount, 0));
        return MO
      }
    }

    function jX(OO, DO, MO, TO) {
      var SO;
      OO.getClientOption(DO, "canCraft") && "inventory" !== (null === (SO = IS.i.topDialog()) || void 0 === SO ? void 0 : SO.menu) && (AX.open(MO, TO.get(), RX(OO)), IS.i.toggleDialog("inventory", MO))
    }
    let eX = null,
      yX = !1;

    function iX(OO) {
      const DO = (0, kH.b)();
      OO === eX && DO === yX || (eX = OO, yX = DO, (0, CS.s)(function(OO, DO) {
        const MO = new Map;
        for (let TO = OO + 1; TO <= SO.length; TO++) {
          const SO = eH(TO, OO, DO);
          if (SO)
            for (const DO of XO(TO).unlocks) MO.set(DO, {
              ...SO,
              stepsAway: TO - OO
            })
        }
        return MO
      }(OO, DO)))
    }

    function YX() {
      return (0, CS.y)(jH(Object.keys(sO), KH)), () => {
        (0, CS.y)([])
      }
    }

    function WX(OO, DO, MO) {
      var TO, SO;
      const HO = OO.getTargetedBlock();
      if (!HO || ! function(OO, DO, MO) {
          if ("Chest" !== DO) return !1;
          const TO = OO.split("|")[0];
          if (!nD(TO) || 0 === UD[TO].outputSlots.length) return !1;
          const SO = bP(OO);
          return MO[0] === SO[0] && MO[1] === SO[1] && MO[2] === SO[2]
        }(MO, null === (TO = OO.lN(DO)) || void 0 === TO ? void 0 : TO.name, HO.normal)) return !1;
      const [IO, uO, kO] = HO.Ez, aO = OO.getBlockId(IO, uO, kO);
      return 0 === aO || !0 === (null === (SO = jO.j[aO]) || void 0 === SO ? void 0 : SO.canBePlacedOver)
    }
    var fX = MO(13260);
    const NX = new Set(HM.b);
    class lX {
      constructor(OO) {
        this.toasts = OO, this.lastAt = -1 / 0
      }
      onAltAction(OO, DO, MO) {
        const TO = OO.getTargetedBlock();
        if (!TO || function(OO) {
            const DO = OO.split("|")[0];
            return nD(DO) || null !== zT(DO) || KO(DO) || HM.b.includes(DO)
          }(MO) && !NX.has(MO.split("|")[0])) return;
        const SO = OO.lN(DO);
        if (!SO || !NX.has(SO.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const HO = SO.typeObj.id,
          [IO, uO, kO] = TO.Ez,
          aO = OO.getBlockId(IO, uO, kO),
          QO = jO.j[aO];
        (0 === aO || null !== QO && void 0 !== QO && QO.bL || null !== QO && void 0 !== QO && QO.canBePlacedOver) && OO.isSolidToPlayerBlockId(HO) && OO.canModifyBlockAt(IO, uO, kO) && OO.eDO(IO, uO, kO, HO) && !OO.eDO(IO, uO, kO, HO, DO) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, JO.xd)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, JO.H.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class dX {
      constructor(OO) {
        this.show = OO, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(OO, DO, MO) {
        var TO;
        if (!DO) return this.started = null, void this.gatedThisHold.clear();
        if (!OO) return void(this.started = null);
        const SO = `${OO.x},${OO.y},${OO.z},${OO.held}`;
        if (SO === this.started) return;
        this.started = SO;
        const HO = sT(OO.y) ? Yx(OO.block, OO.held, OO.level) : null;
        if (null === HO || this.gatedThisHold.has(SO)) return;
        this.gatedThisHold.add(SO);
        const IO = OO.block.split("|")[0];
        MO - (null !== (TO = this.hintedAt.get(IO)) && void 0 !== TO ? TO : -1 / 0) < 5e3 || (this.hintedAt.set(IO, MO), this.show({
          baf2ToastText: Wx(HO, OO.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var qX = MO(27);

    function hX(OO, DO) {
      const MO = [...OO.baf2CoreBankPaused];
      for (const [SO] of OO.baf2CoreBanked) MO.push(SO);
      for (const IO of SO) {
        for (const {
            item: OO
          }
          of IO.cost) MO.push(OO);
        for (const OO of IO.newDeposits) MO.push(OO.block);
        for (const OO of IO.unlocks) MO.push(OO, RO(OO));
        IO.reward && MO.push(IO.reward);
        for (const {
            item: OO
          }
          of null !== (TO = null === (HO = IO.charge) || void 0 === HO ? void 0 : HO.items) && void 0 !== TO ? TO : []) {
          var TO, HO;
          MO.push(OO)
        }
      }
      return {
        message: OO,
        itemNames: DO([...new Set(MO)])
      }
    }
    const rX = "baf2MultiblockGuide";
    const cX = new Map;
    const JX = function(OO, DO, MO, SO) {
      let {
        localPlayerId: HO
      } = SO;
      const IO = new vI,
        uO = new Wg,
        aO = new rg,
        QO = new qg(aO),
        LO = (OO, DO) => {
          DO ? QO.observe(OO) : QO.unobserve(OO)
        },
        gO = new dg,
        zO = new Jg(LO),
        EO = OO => zO.covers(OO),
        PO = new kz;
      let xO;
      const XO = new xI(((OO, DO) => {
          xO.sendMessageToServer(OO, DO)
        })),
        pO = () => {
          XO.send("baf2QuestBookRequest", null)
        },
        CO = OO => {
          XO.send(iO, OO)
        },
        ZO = OO => function(OO, DO, MO) {
          const TO = {};
          for (const SO of MO) {
            let MO = cX.get(SO);
            void 0 === MO && (MO = OO.getItemStat(DO, SO, "displayName"), cX.set(SO, MO)), TO[SO] = MO
          }
          return TO
        }(xO, HO, OO),
        UO = new AS(pO),
        sO = new Kz((() => SS.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        AO = new MQ(XO, UO, sO),
        RO = new jz,
        eO = new lX(sO),
        yO = new dX((OO => {
          sO.show(OO, OO.baf2ToastMs)
        })),
        WO = new dz(LO),
        fO = new Ix(WO),
        NO = new kI,
        lO = new ex,
        dO = new WI,
        qO = new mz({
          read: () => !1 !== qX.g.getItem(rX),
          write: OO => {
            qX.g.setItem(rX, OO)
          }
        }),
        hO = new PE(qO),
        rO = new pE(qO),
        cO = new hE(qO, (OO => function(OO, DO) {
          const MO = iu(DO.w, DO.h, DO.d),
            TO = new Uint8Array(MO);
          for (let SO = 0; SO < MO; SO++) {
            const MO = QE(OO, cM(DO, FM(DO, SO)));
            TO[SO] = null === MO ? 0 : Ru(MO)
          }
          return TO
        }(xO, OO)), CO),
        mO = new rE(qO, CO),
        FO = new dE,
        tO = (OO, DO) => {
          let [MO, TO, SO] = OO;
          FO.answered(DO) || sO.show({
            baf2ToastText: [(0, JO.xd)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: MO,
                h: TO,
                d: SO
              }
            }, JO.H.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      cO.onSizeNotTaken(tO), mO.onSizeNotTaken(tO);
      const oO = new mE,
        vO = new UP(qO),
        GO = new AP,
        nO = new dP(GO),
        OD = new vP,
        MD = new ux,
        TD = new Xx(MD),
        SD = new jx(MD),
        uD = MD.lookSource(),
        kD = new Bx({
          handles: OO => uD.handles(OO) || OO === BO,
          line: (OO, DO) => OO === BO ? function(OO, DO, MO) {
            var TO;
            const SO = bO(null === (TO = DO.at(MO)) || void 0 === TO ? void 0 : TO.item);
            return null === SO ? {
              key: `${rx}lookFarmEmpty`
            } : {
              key: OO.blockIdToBlockName(OO.getBlockId(MO[0], MO[1], MO[2])).endsWith("|Running") ? `${rx}lookFarmRunning` : `${rx}lookFarmWaiting`,
              keys: {
                mob: VO(SO)
              }
            }
          }(xO, WO, DO) : uD.line(OO, DO),
          version: () => uD.version() + WO.version()
        }, (OO => CE(qO.all(), OO, (OO => QE(xO, OO)))), (() => UO.get().tier)),
        aD = new kP,
        QD = new TX,
        gD = new aX,
        zD = aX.blade(),
        ED = new XX,
        PD = new iz,
        xD = new KX,
        pD = new zX,
        wD = new gX;
      let CD = -1 / 0,
        ZD = -1 / 0,
        KD = -1 / 0;
      const sD = () => {
          XO.send(DD, {
            baf2IslandsAction: "close"
          }), KD = Date.now()
        },
        AD = [];

      function RD(OO) {
        var DO, MO, TO, SO, HO, IO, kO;
        "core" === (null === (DO = uO.get()) || void 0 === DO ? void 0 : DO.kind) && "core" !== (null === OO || void 0 === OO ? void 0 : OO.kind) && XO.send(wO, {
          baf2CoreAction: "close"
        }), "power" === (null === (MO = uO.get()) || void 0 === MO ? void 0 : MO.kind) && "power" !== (null === OO || void 0 === OO ? void 0 : OO.kind) && XO.send("baf2PowerClose", null), "water" === (null === (TO = uO.get()) || void 0 === TO ? void 0 : TO.kind) && "water" !== (null === OO || void 0 === OO ? void 0 : OO.kind) && XO.send(HD.D, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (SO = uO.get()) || void 0 === SO ? void 0 : SO.kind) && "terminal" !== (null === OO || void 0 === OO ? void 0 : OO.kind) && XO.send(ID, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (HO = uO.get()) || void 0 === HO ? void 0 : HO.kind) && "islands" !== (null === OO || void 0 === OO ? void 0 : OO.kind) && sD();
        const aO = MD.getStatus();
        "collider" === (null === (IO = uO.get()) || void 0 === IO ? void 0 : IO.kind) && "collider" !== (null === OO || void 0 === OO ? void 0 : OO.kind) && aO && XO.send(LD, {
          baf2ColAt: aO.baf2ColAt,
          baf2ColAction: "close"
        });
        const QO = OO => "reactor" === OO || "battery" === OO;
        if (QO(null === (kO = uO.get()) || void 0 === kO ? void 0 : kO.kind) && !QO(null === OO || void 0 === OO ? void 0 : OO.kind)) {
          var LO, gO, zO;
          const OO = "reactor" === (null === (LO = uO.get()) || void 0 === LO ? void 0 : LO.kind) ? null === (gO = cO.get()) || void 0 === gO ? void 0 : gO.status.baf2RxAt : null === (zO = mO.get()) || void 0 === zO ? void 0 : zO.status.baf2BatAt;
          OO && CO(YO(OO, "close"))
        }
        "quests" === (null === OO || void 0 === OO ? void 0 : OO.kind) && pO(), uO.set(OO), null === OO && RO.release()
      }

      function jD() {
        (0, TS.l)(), RD(null)
      }
      let eD = new Set,
        yD = !1;
      const iD = {
        onCreate: OO => {
          xO = OO, xO.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const DO of XD) {
            const OO = UD[DO].inputSlots ? Qu(IO) : uu(DO, IO, NO, XO);
            AD.push((0, DS.g)(DO, OO))
          }
          AD.push((0, TS.P)((0, TO.createElement)(TO.Fragment, null, (0, TO.createElement)(Fg, {
            controller: zO
          }), (0, TO.createElement)(rz, {
            store: WO
          }), (0, TO.createElement)(tx, {
            store: kD
          }), (0, TO.createElement)(Cz, {
            store: UO
          }), (0, TO.createElement)(Az, {
            store: sO
          }), (0, TO.createElement)(ez, {
            store: RO
          }), (0, TO.createElement)(Wz, {
            store: PD
          }), (0, TO.createElement)(BE, {
            store: oO
          }), (0, TO.createElement)(RP, {
            store: GO
          })), {
            content: (0, TO.createElement)(fg, {
              requests: XO,
              store: uO,
              power: NO,
              water: dO,
              reactor: cO,
              battery: mO,
              collider: MD,
              terminal: lO,
              quests: UO,
              tutorial: AO,
              close: TS.o,
              leave: () => {
                RO.dropHeld(), (0, TS.l)()
              },
              askIslands: () => {
                KD = -1 / 0, CD = Date.now(), XO.send(DD, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, TS.l)(), IS.i.openPage(DM.s.SOCIAL)
              },
              showCore: OO => {
                RD({
                  kind: "core",
                  core: OO
                }), XO.send(wO, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              RD(null)
            }
          })), AD.push((0, MS.t)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              RD({
                kind: "quests"
              }), (0, TS.D)()
            }
          })), AD.push(function(OO, DO) {
            let MO = null,
              TO = () => {};
            const SO = DO => {
              var SO;
              let {
                tutorial: HO,
                tutorialKnown: IO
              } = DO;
              (null === (SO = MO) || void 0 === SO ? void 0 : SO.tutorial) === HO && MO.tutorialKnown === IO || (MO = {
                tutorial: HO,
                tutorialKnown: IO
              }, TO = (0, MS.t)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: OQ[HO],
                icon: {
                  kind: "icon",
                  name: na[HO]
                },
                iconOnly: !0,
                disabled: !IO,
                className: "Baf2TutorialButton",
                onClick: () => {
                  OO.next()
                }
              }))
            };
            SO(DO.get());
            const HO = wS.k.subscribe(KS, SO);
            return () => {
              wS.k.unsubscribe(HO), TO()
            }
          }(AO, UO)), yD = !1, AD.push((0, kH.i)((() => {
            null !== eX && iX(eX)
          }))), AD.push(YX()), AD.push(rS()), AD.push(function(OO) {
            const DO = RX(OO),
              MO = wS.k.subscribe(KS, (OO => {
                AX.follow(OO, DO)
              }));
            return () => {
              wS.k.unsubscribe(MO), AX.clear()
            }
          }(xO)), AD.push(function() {
            const OO = document.documentElement,
              DO = (0, Qz.d)(".InvenBodyRight", [], (() => {
                const DO = document.querySelector(".InvenBodyRight");
                DO && OO.style.setProperty("--baf2-backpack-width", `${DO.offsetWidth}px`)
              }));
            return () => {
              DO(), OO.style.removeProperty("--baf2-backpack-width")
            }
          }()), AD.push(function() {
            const OO = document.documentElement;
            return OO.classList.add(UX), () => {
              OO.classList.remove(UX)
            }
          }()), AD.push((() => {
            QO.dispose(), aO.dispose()
          })), PO.start(xO), AD.push((() => {
            PO.dispose(), ED.dispose(), fO.dispose()
          }))
        },
        onClose: () => {
          (0, CS.v)([]), qS = null, dS = new Set, eX = null, (0, CS.s)(new Map), cX.clear();
          for (const OO of AD) OO();
          UO.dispose(), kD.dispose(), sO.dispose(), RO.dispose(), aD.dispose(), QD.dispose(xO), hO.dispose(xO), rO.dispose(xO), vO.dispose(xO), nO.dispose(xO), GO.dispose(), OD.dispose(), qO.dispose(), cO.dispose(), mO.dispose(), oO.dispose(), gD.dispose(), zD.dispose(), PD.dispose(), TD.dispose(xO), SD.dispose(xO), MD.dispose(), xD.dispose()
        },
        onAfterRender: (OO, DO) => {
          var MO, TO, SO;
          try {
            PO.onAfterRender(DO)
          } catch (aO) {
            console.error("Error drawing BAF2 belt items", aO)
          }
          try {
            ED.onAfterRender(xO, HO)
          } catch (aO) {
            console.error("Error drawing BAF2 jet flames", aO)
          }
          yD || (yD = !0, XO.send("baf2ClientReady", null));
          const IO = xO.getPositionView(HO);
          zO.onAfterRender(DO, IO, gO), WO.onAfterRender(DO, IO, gO, EO), QO.run(gO), aD.onAfterRender(xO, IO), QD.onAfterRender(xO, IO), fO.onAfterRender(xO, IO), hO.onAfterRender(xO, IO), rO.onAfterRender(xO, HO, IO), vO.onAfterRender(xO, HO, IO), nO.onAfterRender(xO, HO), OD.onAfterRender(xO, IO), UO.onPlayerY(IO[1]), TD.onAfterRender(xO), SD.onAfterRender(xO, HO, IO);
          const kO = xO.getTargetedBlock();
          kD.onAfterRender(xO, HO, null !== (MO = null === kO || void 0 === kO ? void 0 : kO.wq) && void 0 !== MO ? MO : 0, null !== (TO = null === kO || void 0 === kO ? void 0 : kO.position) && void 0 !== TO ? TO : null), xD.onAfterRender(xO, DO), yO.onMining(function(OO, DO) {
            var MO, TO;
            const SO = OO.getMiningBlock();
            if (!SO) return null;
            const HO = (0, jO.h)(OO.getBlockId(SO[0], SO[1], SO[2])),
              IO = null !== (MO = null === (TO = OO.lN(DO)) || void 0 === TO ? void 0 : TO.name) && void 0 !== MO ? MO : null,
              uO = OO.getItemStat(DO, HO.split("|")[0], "harvestLevel");
            return {
              block: HO,
              x: SO[0],
              y: SO[1],
              z: SO[2],
              held: IO,
              level: uO
            }
          }(xO, HO), xO.isMining(), performance.now()), "dropMap" === (null === (SO = uO.get()) || void 0 === SO ? void 0 : SO.kind) && sT(IO[1]) && jD()
        },
        onPlayerChangeBlock: (OO, DO, MO, TO, SO, IO) => {
          OO === HO && function(OO, DO, MO, TO, SO, HO, IO) {
            const uO = LX(HO, IO, OO.isPlayerCrouching(DO));
            if (null === uO) return;
            if (OO.Tg(MO, TO, SO, uO), !OO.getClientOption(DO, "canPickUpItems")) return;
            const kO = VD[uO.split("|")[0]];
            var aO, QO, LO;
            void 0 !== kO && (aO = OO.getInventoryItems(), QO = kO, LO = Fz.g.maxItemStackSize, OO.getInventoryFreeSlotCount(DO) > 0 || aO.some((OO => null !== OO && OO.name === QO && null !== OO.amount && OO.amount < LO))) && OO.playSound(DO, (0, fX.i)("pickUp"), .5, 1)
          }(xO, OO, DO, MO, TO, SO, IO)
        },
        onPlayerAltAction: (OO, DO, MO, TO, SO) => {
          var IO, uO;
          if (!xO.getClientOption(HO, "canPickUpItems")) return;
          const kO = null !== (IO = null === (uO = xO.lN(HO)) || void 0 === uO ? void 0 : uO.name) && void 0 !== IO ? IO : null,
            aO = function(OO, DO) {
              const MO = OO.split("|")[0];
              return KO(MO) && DO !== FT && "Sky Pack" !== DO ? MO : null
            }(SO, kO);
          if (null !== aO) return void(pD.tap(aO, performance.now()) && jX(xO, HO, aO, UO));
          if (!eT(kO)) return;
          const QO = wD.isNewPress(performance.now()),
            LO = function(OO, DO, MO) {
              return !eT(DO) || MO ? null : qT(OO)
            }(SO, kO, xO.isPlayerCrouching(HO));
          null !== LO && QO && xO.Tg(DO, MO, TO, LO)
        },
        onPlayerAttemptAltAction: (OO, DO, MO, TO, SO) => {
          if (function(OO, DO, MO, TO, SO) {
              "Workbench" === TO.split("|")[0] && OO.getClientOption(MO, "canCraft") && (AX.open("Workbench", SO.get(), RX(OO)), DO.send("baf2WorkbenchOpened", null))
            }(xO, XO, HO, SO, UO), WX(xO, HO, SO)) return "preventAction";
          eO.onAltAction(xO, HO, SO)
        },
        onReceivedMessageFromServer: (OO, DO) => {
          if ("baf2MachineStatus" === OO) {
            var MO, TO, SO, aO, QO, LO, gO, EO, pO, wO, CO, KO, AO, jO, eO, yO;
            const OO = DO,
              HO = OO.baf2MachineTaught;
            IO.set(OO.baf2MachinePos, {
              status: OO.baf2MachineStatus,
              power: null !== (MO = OO.baf2MachinePower) && void 0 !== MO ? MO : null,
              opLeftMs: null !== (TO = OO.baf2MachineOpLeftMs) && void 0 !== TO ? TO : null,
              dug: OO.baf2MachineYield ? {
                item: OO.baf2MachineYield,
                name: ZO([OO.baf2MachineYield])[OO.baf2MachineYield]
              } : null,
              powerCap: null !== (SO = OO.baf2MachinePowerCap) && void 0 !== SO ? SO : null,
              powerRates: null !== (aO = OO.baf2MachinePowerRates) && void 0 !== aO ? aO : null,
              coupled: !0 === OO.baf2MachineCoupled,
              couplerLevel: null !== (QO = OO.baf2MachineCoupler) && void 0 !== QO ? QO : 1,
              taught: HO,
              taughtName: HO ? ZO([HO])[HO] : null,
              tier: null !== (LO = OO.baf2MachineTier) && void 0 !== LO ? LO : null,
              input: null !== (gO = OO.baf2MachineInput) && void 0 !== gO ? gO : null,
              inertCoupler: null !== (EO = OO.baf2MachineInertCoupler) && void 0 !== EO ? EO : null,
              inputShort: null !== (pO = OO.baf2MachineInputShort) && void 0 !== pO ? pO : null,
              field: null !== (wO = OO.baf2MachineField) && void 0 !== wO ? wO : null,
              noSeeds: !0 === OO.baf2MachineNoSeeds,
              doubleRelay: !0 === OO.baf2MachineDoubleRelay,
              fuelFed: !0 === OO.baf2MachineFuelFed,
              fuelFeeds: !0 === OO.baf2MachineFuelFeeds,
              coreFull: !0 === OO.baf2MachineCoreFull,
              waterUnpowered: !0 === OO.baf2MachineWaterUnpowered,
              powerShort: !0 === OO.baf2MachinePowerShort,
              powerWait: !0 === OO.baf2MachinePowerWait,
              reactorPowered: !0 === OO.baf2MachineReactorPowered,
              fuelLeftMs: null !== (CO = OO.baf2MachineFuelLeftMs) && void 0 !== CO ? CO : null,
              burning: null !== (KO = OO.baf2MachineBurning) && void 0 !== KO ? KO : null,
              fuelKeep: null !== (AO = OO.baf2MachineFuelKeep) && void 0 !== AO ? AO : null,
              water: null !== (jO = OO.baf2MachineWater) && void 0 !== jO ? jO : null,
              farm: null !== (eO = OO.baf2MachineFarm) && void 0 !== eO ? eO : null,
              cryo: null !== (yO = OO.baf2MachineCryo) && void 0 !== yO ? yO : null
            })
          } else if ("baf2StationOpen" === OO) {
            const OO = DO.baf2Station;
            pD.consumeServerOpen(OO, performance.now()) || jX(xO, HO, OO, UO)
          } else if ("baf2Power" === OO) {
            const OO = DO;
            NO.set(OO), OO.baf2PowerOpen && (RD({
              kind: "power"
            }), (0, TS.D)())
          } else if (OO === HD.z) {
            const OO = DO;
            dO.set(OO), OO.baf2WaterOpen && (RD({
              kind: "water"
            }), (0, TS.D)())
          } else if ("baf2RxPlans" === OO) {
            var iO, YO, fO;
            const OO = DO;
            qO.GL(OO);
            const MO = new Set(OO.baf2RxPlanList.map((OO => {
              let [DO, MO, TO] = OO;
              return `${DO},${MO},${TO}`
            })));
            oO.retain(MO);
            const TO = null === (iO = uO.get()) || void 0 === iO ? void 0 : iO.kind,
              SO = "reactor" === TO ? null === (YO = cO.get()) || void 0 === YO ? void 0 : YO.status.baf2RxAt : "battery" === TO ? null === (fO = mO.get()) || void 0 === fO ? void 0 : fO.status.baf2BatAt : void 0;
            SO && eD.has(SO.join(",")) && !MO.has(SO.join(",")) && jD(), eD = MO
          } else if ("baf2RxStatus" === OO) {
            const OO = DO;
            cO.set(OO), OO.baf2RxOpen && (RD({
              kind: "reactor"
            }), (0, TS.D)())
          } else if ("baf2BatStatus" === OO) {
            const OO = DO;
            mO.set(OO), OO.baf2BatOpen && (RD({
              kind: "battery"
            }), (0, TS.D)())
          } else if ("baf2RxAlarm" === OO) oO.GL(DO);
          else if ("baf2Bomb" === OO) GO.GL(DO, xO.getPositionView(HO));
          else if ("baf2Fallout" === OO) OD.GL(DO);
          else if ("baf2ColBeams" === OO) MD.onBeams(DO);
          else if ("baf2ColStatus" === OO) {
            const OO = DO;
            var hO, rO;
            if (MD.onStatus(OO), OO.baf2ColOpen) MD.onOpen(null !== (hO = null === (rO = xO.lN(HO)) || void 0 === rO ? void 0 : rO.name) && void 0 !== hO ? hO : null), RD({
              kind: "collider"
            }), (0, TS.D)()
          } else if ("baf2Terminal" === OO) {
            const OO = DO;
            var JO;
            if (lO.apply(OO)) OO.baf2TermReset && (RD({
              kind: "terminal"
            }), (0, TS.D)());
            else "terminal" === (null === (JO = uO.get()) || void 0 === JO ? void 0 : JO.kind) && (uO.set(null), (0, TS.l)())
          } else if ("baf2Core" === OO) {
            var BO;
            const OO = DO;
            if (kO(!0 === OO.baf2CoreNuclear), function(OO, DO) {
                return "core" === (null === OO || void 0 === OO ? void 0 : OO.kind) && DO.baf2CoreTier > OO.core.message.baf2CoreTier
              }(uO.get(), OO)) return void(0, TS.l)();
            if (OO.baf2CoreRefresh && "core" !== (null === (BO = uO.get()) || void 0 === BO ? void 0 : BO.kind)) return;
            RD({
              kind: "core",
              core: hX(OO, ZO)
            }), OO.baf2CoreRefresh || (0, TS.D)()
          } else if ("baf2WrenchUndo" === OO) {
            const {
              baf2WrenchPos: OO,
              baf2WrenchBlock: MO
            } = DO;
            xO.Tg(OO[0], OO[1], OO[2], MO)
          } else if ("baf2Toast" === OO) {
            const OO = DO;
            FO.heard(performance.now(), OO.baf2ToastMs), sO.show(OO)
          } else if ("baf2Area" === OO) RO.arrive(DO, null !== uO.get());
          else if ("baf2Quest" === OO) {
            const OO = DO;
            kO(!0 === OO.baf2QuestNuclear), UO.set(OO, function(OO, DO) {
              var MO, TO, SO, HO, IO;
              const uO = [];
              for (const [, , QO, , , , , , LO, gO] of OO.baf2QuestSteps) null !== QO && uO.push(QO), uO.push(...null !== LO && void 0 !== LO ? LO : [], ...null !== gO && void 0 !== gO ? gO : []);
              OO.baf2QuestReward && uO.push(OO.baf2QuestReward);
              const kO = null === (MO = OO.baf2QuestSide) || void 0 === MO ? void 0 : MO[2][2];
              kO && uO.push(kO), uO.push(...null !== (TO = null === (SO = OO.baf2QuestSide) || void 0 === SO ? void 0 : SO[2][8]) && void 0 !== TO ? TO : [], ...null !== (HO = null === (IO = OO.baf2QuestSide) || void 0 === IO ? void 0 : IO[2][9]) && void 0 !== HO ? HO : []);
              for (const [QO] of null !== (aO = OO.baf2QuestAlso) && void 0 !== aO ? aO : []) {
                var aO;
                uO.push(QO)
              }
              return DO(uO)
            }(OO, ZO)), iX(OO.baf2QuestTier)
          } else if ("baf2Route" === OO) ! function(OO, DO) {
            let {
              baf2RouteCells: MO,
              baf2RouteInto: TO
            } = DO;
            0 !== MO.length && TO ? OO.setRouteChevrons({
              cells: MO.map(((OO, DO) => {
                const [SO, , HO] = function(OO, DO, MO) {
                  const TO = MO + 1 < OO.length ? OO[MO + 1] : DO;
                  return [TO[0] - OO[MO][0], 0, TO[2] - OO[MO][2]]
                }(MO, TO, DO);
                return {
                  pos: OO,
                  way: [SO, HO]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : OO.setRouteChevrons(null)
          }(xO, DO);
          else if ("baf2QuestBook" === OO) UO.setBook(DO);
          else if ("baf2Stalls" === OO) zO.set(DO.baf2StallCells);
          else if (OO === HM.o) PO.onMoves(DO);
          else if (OO === HM.h) PO.onLines(DO);
          else if ("baf2Labels" === OO) WO.GL(DO);
          else if ("baf2DropMap" === OO) RD({
            kind: "dropMap",
            dropMap: DO
          }), (0, TS.D)();
          else if ("baf2Islands" === OO) {
            var tO, vO;
            const OO = DO;
            if (XO.syncIslandEdits(OO.baf2IslandsAnswered), !OO.baf2IslandsOpen && "islands" !== (null === (tO = uO.get()) || void 0 === tO ? void 0 : tO.kind)) return;
            if (OO.baf2IslandsOpen) {
              var VO, bO;
              const DO = IS.i.stack(),
                MO = "other" !== (QD = {
                  askedAtMs: CD,
                  reaskedAtMs: ZD,
                  nowMs: Date.now(),
                  panel: null !== (VO = null === (bO = uO.get()) || void 0 === bO ? void 0 : bO.kind) && void 0 !== VO ? VO : null,
                  inGameMenu: (0, uS.p)(DO),
                  everythingMenu: (0, uS.i)(DO, DM.s.SHOP) ? "shop" : (0, uS.f)(DO) ? "other" : null,
                  focusInvite: void 0 !== OO.baf2IslandsFocusInvite
                }).everythingMenu && (!!QD.focusInvite || "islands" === QD.panel && "clientGame" === QD.inGameMenu || !(QD.nowMs - QD.reaskedAtMs < ZS.d) && (QD.nowMs - QD.askedAtMs < ZS.d ? "core" === QD.panel && "clientGame" === QD.inGameMenu && null === QD.everythingMenu : "shop" === QD.everythingMenu || null === QD.inGameMenu));
              if (CD = -1 / 0, ZD = -1 / 0, !MO) return void sD()
            }
            const MO = (ID = OO.baf2IslandsOpen, uD = "islands" === (null === (vO = uO.get()) || void 0 === vO ? void 0 : vO.kind), kD = KD, aD = Date.now(), ID && !uD && aD - kD < ZS.d);
            var nO;
            if (RD({
                kind: "islands",
                islands: OO,
                arrivedAtMs: Date.now(),
                backToCore: aa(uO.get())
              }), MO && (KD = -1 / 0, ZD = Date.now(), XO.send(DD, {
                baf2IslandsAction: "open"
              })), OO.baf2IslandsOpen) "clientGame" !== (null === (nO = IS.i.topDialog()) || void 0 === nO ? void 0 : nO.menu) && (0, HS.i)(), (0, TS.D)()
          } else if ("baf2CoopTransfer" === OO) {
            var TD;
            const OO = DO;
            OO.baf2TransferOn ? (RD({
              kind: "transfer",
              transfer: OO,
              arrivedAtMs: Date.now()
            }), (0, TS.D)()) : "transfer" === (null === (TD = uO.get()) || void 0 === TD ? void 0 : TD.kind) && (0, TS.l)()
          } else if ("baf2IslandLeft" === OO) {
            var SD;
            RO.dropHeld(), null !== uO.get() && jD(), "inventory" === (null === (SD = IS.i.topDialog()) || void 0 === SD ? void 0 : SD.menu) && (0, HS.i)()
          } else "baf2Arc" === OO ? gD.GL(xO, DO) : "baf2Blade" === OO ? zD.onBlade(xO, DO) : "baf2JetFlame" === OO ? ED.GL(xO, DO) : "baf2GearPower" === OO && PD.GL(DO);
          var ID, uD, kD, aD, QD
        }
      };
      return iD
    }
  },
  66599: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      f: () => uO
    });
    var TO = MO(390),
      SO = MO(38979),
      HO = MO(6199);

    function IO(OO) {
      const DO = (0, HO.e)(OO);
      return (0, TO.Yb)(OO, void 0 === DO ? void 0 : (0, SO.displayNameOf)(DO))
    }

    function uO(OO, DO) {
      return OO(IO(DO))
    }
  },
  66627: (OO, DO, MO) => {
    function TO(OO, DO, MO) {
      const TO = new Set,
        SO = new ResizeObserver(MO),
        HO = () => {
          const DO = new Set(document.querySelectorAll(OO));
          let HO = !1;
          for (const OO of TO) DO.has(OO) || (SO.unobserve(OO), TO.delete(OO), HO = !0);
          for (const OO of DO) TO.has(OO) || (SO.observe(OO), IO.observe(OO, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), TO.add(OO));
          HO && MO()
        },
        IO = new MutationObserver((DO => {
          DO.some((OO => "attributes" === OO.type)) && MO(), DO.some((DO => function(OO, DO, MO) {
            if ("childList" !== OO.type) return !1;
            for (const TO of OO.addedNodes)
              if (TO instanceof Element && (TO.matches(DO) || TO.querySelector(DO))) return !0;
            for (const TO of OO.removedNodes)
              if (TO instanceof Element)
                for (const OO of MO)
                  if (TO.contains(OO)) return !0;
            return !1
          }(DO, OO, TO))) && HO()
        }));
      IO.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const uO of DO) SO.observe(uO);
      return window.addEventListener("resize", MO), HO(), MO(), () => {
        SO.disconnect(), IO.disconnect(), window.removeEventListener("resize", MO)
      }
    }
    MO.d(DO, {
      d: () => TO
    })
  },
  66602: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      f: () => uO,
      i: () => IO
    });
    var TO = MO(1116);
    const SO = "(max-height: 420px), (max-width: 650px)";

    function HO() {
      return (0, TO.c)(SO)
    }

    function IO(OO) {
      return (0, TO.g)(SO, OO)
    }

    function uO() {
      return (0, TO.e)(SO)
    }
  },
  45634: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => EO
    });
    var TO = MO(861),
      SO = MO(45425);
    const HO = 1.2,
      IO = {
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
        IQ: .5,
        RTO: !1
      },
      uO = {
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
        IQ: .5,
        RTO: !1
      },
      kO = {
        physicsBodyDimensions: {
          width: TO.g.Bg,
          height: TO.g.mg
        },
        hitBoxDimensions: {
          width: TO.g.Bg + .4,
          height: TO.g.mg + .6
        },
        eyeHeight: TO.g.mg * TO.g.playerEyeToHeightRatio,
        rideHeight: TO.g.mg - .3,
        IQ: .5,
        RTO: !1
      },
      aO = {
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
        IQ: .5,
        RTO: !1
      },
      QO = {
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
        IQ: .5,
        RTO: !1
      },
      LO = {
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
        IQ: .5,
        RTO: !1
      },
      gO = {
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
        IQ: .5,
        RTO: !1
      },
      zO = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: TO.g.Bg,
            height: TO.g.mg
          },
          hitBoxDimensions: {
            width: TO.g.Bg + .4,
            height: TO.g.mg + .6
          },
          eyeHeight: TO.g.mg * TO.g.playerEyeToHeightRatio,
          rideHeight: TO.g.mg - .1,
          IQ: SO.d.IQ,
          RTO: !0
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
        },
        Camel: {
          modelScale: HO,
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
        },
        "Cave Golem": IO,
        "Draugr Zombie": {
          ...kO,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": kO,
        "Frost Golem": IO,
        "Frost Zombie": {
          ...kO,
          defaultPose: "zombie"
        },
        "Frost Skeleton": kO,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: TO.g.Bg,
            height: TO.g.mg
          },
          hitBoxDimensions: {
            width: TO.g.Bg + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          IQ: .5,
          RTO: !1
        },
        Wolf: aO,
        Bear: QO,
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
          IQ: .5,
          RTO: !1
        },
        Stag: LO,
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
          IQ: .5,
          RTO: !1
        },
        Gorilla: gO,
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
          IQ: .5,
          RTO: !1
        },
        "Draugr Huntress": kO,
        "Magma Golem": IO,
        "Spirit Golem": IO,
        "Spirit Wolf": aO,
        "Spirit Bear": QO,
        "Spirit Stag": LO,
        "Spirit Gorilla": gO,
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: TO.g.Bg,
            height: TO.g.mg
          },
          hitBoxDimensions: {
            width: TO.g.Bg + .4,
            height: TO.g.mg + .6
          },
          eyeHeight: TO.g.mg * TO.g.playerEyeToHeightRatio,
          rideHeight: TO.g.mg - .1,
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: TO.g.Bg,
            height: TO.g.mg
          },
          hitBoxDimensions: {
            width: TO.g.Bg + .4,
            height: TO.g.mg + .6
          },
          eyeHeight: TO.g.mg * TO.g.playerEyeToHeightRatio,
          rideHeight: TO.g.mg - .1,
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
        },
        Zombie: {
          ...kO,
          defaultPose: "zombie"
        },
        Skeleton: kO,
        Mummy: {
          ...kO,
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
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
          IQ: .5,
          RTO: !1
        },
        "Iron Guardian": uO,
        "Gold Guardian": uO,
        "Diamond Guardian": uO,
        "Moonstone Guardian": uO,
        "Iron Goofy Golem": uO,
        "Gold Goofy Golem": uO,
        "Diamond Goofy Golem": uO,
        "Moonstone Goofy Golem": uO,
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
          IQ: .5,
          RTO: !1
        }
      };

    function EO(OO) {
      return zO[OO]
    }
  },
  45603: (OO, DO, MO) => {
    MO.d(DO, {
      D: () => UO,
      E: () => ZO,
      F: () => CO,
      J: () => gO,
      K: () => PO,
      O: () => XO,
      Q: () => SO,
      c: () => QO,
      e: () => kO,
      h: () => wO,
      l: () => aO,
      o: () => uO,
      q: () => IO,
      s: () => HO,
      v: () => zO,
      z: () => KO
    });
    var TO = MO(9671);

    function SO(OO) {
      return Math.floor(OO).toLocaleString("en-US")
    }
    const HO = 2e3,
      IO = .005,
      uO = .001,
      kO = 2,
      aO = "Fluid Tank",
      QO = "Coolant Mixer",
      LO = 144;

    function gO(OO) {
      const DO = OO.split("|")[0];
      return (0, TO.l)(DO) ? DO === TO.d ? "cryo" : "water" : null
    }
    const zO = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      EO = 63;

    function PO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const MO = DO ? function(OO, DO, MO) {
        const TO = zO.findIndex((TO => {
          let [SO, HO, IO] = TO;
          return SO === OO && HO === DO && IO === MO
        }));
        return TO < 0 ? 0 : 1 << TO
      }(DO[0], DO[1], DO[2]) : 0;
      return "maker" === OO ? {
        kind: OO,
        faces: MO
      } : "user" === OO ? {
        kind: OO,
        faces: EO & ~MO
      } : {
        kind: OO,
        faces: EO
      }
    }

    function xO(OO) {
      return "pipe" === OO || "tank" === OO || "maker" === OO
    }

    function XO(OO, DO, MO) {
      return 0 !== (OO.faces & 1 << MO) && 0 !== (DO.faces & 1 << (1 ^ MO)) && (xO(OO.kind) || xO(DO.kind))
    }
    const pO = (OO, DO, MO, TO) => ({
        input: OO,
        inputAmount: TO,
        output: DO,
        outputAmount: MO
      }),
      wO = {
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
          recipes: [pO("Uranium Grit", "Uranium Pellet", 1, 12), pO("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [pO("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: LO,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function CO(OO, DO) {
      return 1e3 * (null !== DO && void 0 !== DO ? DO : 0) / OO.opMs
    }

    function ZO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const MO = CO(wO["Coolant Mixer"], LO) * DO;
      return OO <= 0 ? 0 : Math.ceil(OO / MO - 1e-9)
    }
    const KO = "baf2Water",
      UO = "baf2WaterRequest"
  },
  9758: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = {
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
  45597: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => AO,
      h: () => CO,
      l: () => wO
    });
    var TO = MO(9579),
      SO = MO(9601),
      HO = MO(9671),
      IO = MO(45603),
      uO = MO(9661);
    const kO = (0, IO.K)("pipe"),
      aO = (0, IO.K)("tank"),
      QO = (0, IO.K)("port"),
      LO = "Reactor Port";

    function gO(OO, DO, MO) {
      const TO = new Set([HO.g, HO.d, LO, ...DO, ...MO, ...OO ? [IO.l] : []]);
      return {
        makers: new Set(DO),
        roots: TO
      }
    }
    const zO = {
        water: gO(!0, ["Condenser"], ["Centrifuge", "Synthesizer", IO.c]),
        cryo: gO(!1, [IO.c], [])
      },
      EO = new Set([...zO.water.roots, ...zO.cryo.roots]),
      PO = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      xO = SO.e.map((OO => PO[OO])),
      XO = xO.map((OO => {
        let [DO, MO, TO] = OO;
        return IO.v.findIndex((OO => {
          let [SO, HO, IO] = OO;
          return SO === DO && HO === MO && IO === TO
        }))
      }));

    function pO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const MO = TO.j[OO],
        SO = null === MO || void 0 === MO ? void 0 : MO.meta.rootName,
        gO = zO[DO];
      if (!SO || !gO.roots.has(SO)) return null;
      if ((0, HO.l)(SO)) return (0, IO.J)(MO.name) === DO ? kO : null;
      if (SO === IO.l) return aO;
      if (SO === LO) return MO.name.endsWith("|Water") ? QO : null;
      const [EO, PO] = uO.c[(MO.meta.rot || 1) - 1];
      return (0, IO.K)(gO.makers.has(SO) ? "maker" : "user", [-EO, 0, -PO])
    }

    function wO(OO, DO, MO, SO) {
      let HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: uO
      } = zO[HO];
      return xO.some(((aO, QO) => {
        var LO, gO;
        let [zO, EO, PO] = aO;
        const xO = OO(DO + zO, MO + EO, SO + PO),
          wO = pO(xO, HO);
        return null !== wO && uO.has(null !== (LO = null === (gO = TO.j[xO]) || void 0 === gO ? void 0 : gO.meta.rootName) && void 0 !== LO ? LO : "") && !(0, IO.O)(kO, wO, XO[QO])
      }))
    }

    function CO(OO) {
      const DO = TO.j[OO];
      return DO ? (0, IO.J)(DO.name) : null
    }
    let ZO = null;

    function KO(OO) {
      if (!ZO) {
        ZO = new Map;
        for (const OO of ["water", "cryo"])
          for (let DO = 0; DO < 64; DO++)
            for (const MO of [!1, !0]) ZO.set((0, HO.m)(OO, DO, MO), {
              bL: OO,
              mask: DO,
              full: MO
            })
      }
      return ZO.get(OO)
    }
    const UO = new Map(Array.from({
      length: HO.h + 1
    }, ((OO, DO) => [(0, HO.o)(DO), DO])));

    function sO(OO, DO, MO, SO, HO, IO) {
      return xO.some(((uO, kO) => {
        var aO, QO, LO;
        let [gO, zO, EO] = uO;
        if (0 === (IO >> kO & 1)) return !1;
        const PO = null !== (aO = null === (QO = TO.j[OO(DO + gO, MO + zO, SO + EO)]) || void 0 === QO ? void 0 : QO.name) && void 0 !== aO ? aO : "",
          xO = KO(PO);
        return xO ? xO.bL === HO && xO.full : (null !== (LO = function(OO) {
          var DO;
          return null !== (DO = UO.get(OO)) && void 0 !== DO ? DO : null
        }(PO)) && void 0 !== LO ? LO : 0) > 0
      }))
    }
    class AO {
      constructor() {
        this.reshapeOffsets = xO
      }
      handles(OO) {
        return null !== CO(OO)
      }
      affects(OO) {
        var DO, MO;
        return EO.has(null !== (DO = null === (MO = TO.j[OO]) || void 0 === MO ? void 0 : MO.meta.rootName) && void 0 !== DO ? DO : "")
      }
      placedBy(OO) {
        var DO;
        return (null === (DO = TO.j[OO]) || void 0 === DO ? void 0 : DO.meta.rootName) === HO.d ? HO.g : null
      }
      shape(OO, DO, MO, SO, uO, aO) {
        var QO, LO, gO;
        const zO = null !== (QO = null === (LO = TO.j[uO]) || void 0 === LO ? void 0 : LO.name) && void 0 !== QO ? QO : "",
          EO = aO || zO !== HO.g ? null !== (gO = (0, IO.J)(zO)) && void 0 !== gO ? gO : "water" : function(OO, DO, MO, TO) {
            return xO.some(((SO, HO) => {
              let [uO, aO, QO] = SO;
              const LO = pO(OO(DO + uO, MO + aO, TO + QO), "cryo");
              return null !== LO && "port" !== LO.kind && (0, IO.O)(kO, LO, XO[HO])
            })) ? "cryo" : "water"
          }(OO, DO, MO, SO),
          PO = function(OO, DO, MO, TO) {
            let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              HO = 0;
            return xO.forEach(((uO, aO) => {
              let [QO, LO, gO] = uO;
              const zO = pO(OO(DO + QO, MO + LO, TO + gO), SO);
              zO && (0, IO.O)(kO, zO, XO[aO]) && (HO |= 1 << aO)
            })), HO
          }(OO, DO, MO, SO, EO),
          wO = aO ? function(OO) {
            var DO;
            return !0 === (null === (DO = KO(OO)) || void 0 === DO ? void 0 : DO.full)
          }(zO) : sO(OO, DO, MO, SO, EO, PO);
        return (0, TO.k)((0, HO.m)(EO, PO, wO))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);