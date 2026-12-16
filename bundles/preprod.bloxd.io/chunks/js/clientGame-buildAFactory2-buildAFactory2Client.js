export const id = 13;
export const ids = [13];
export const modules = {
  39066: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI,
      f: () => mI
    });
    const pI = new Map;

    function rI(II) {
      var JI;
      return null === II ? null : null !== (JI = pI.get(II)) && void 0 !== JI ? JI : null
    }

    function mI(II, JI) {
      return pI.set(II, JI), () => {
        pI.get(II) === JI && pI.delete(II)
      }
    }
  },
  66921: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI
    });
    var pI = iI(47002);
    const rI = [0, 0, 0];
    class mI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rI;
        this.pool = II, this.origin = JI, this.count = 0, this.free = []
      }
      take() {
        var II;
        const JI = null !== (II = this.free.pop()) && void 0 !== II ? II : this.count++;
        return JI >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, JI + 1)), this.hide(JI), JI
      }
      release(II) {
        this.hide(II), this.free.push(II)
      }
      write(II, JI, iI, rI) {
        const {
          records: mI
        } = this.pool, {
          origin: EI
        } = this, gI = II * pI.c;
        mI[gI] = JI - EI[0], mI[gI + 1] = iI - EI[1], mI[gI + 2] = rI - EI[2], mI[gI + pI.d] = 0, this.pool.markDirty(II)
      }
      hide(II) {
        this.pool.records[II * pI.c + pI.d] = 1, this.pool.markDirty(II)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class EI {
      constructor(II, JI, iI) {
        this.api = II, this.model = JI, this.initialCapacity = iI, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(II) {
        let JI = this.kinds.get(II);
        if (void 0 === JI) {
          const iI = this.api.createInstancePool({
            ...this.model,
            item: II
          }, this.initialCapacity);
          null === iI || void 0 === iI || iI.setOrigin(this.origin[0], this.origin[1], this.origin[2]), JI = iI && new mI(iI, this.origin), this.kinds.set(II, JI)
        }
        return JI
      }
      follow(II) {
        const {
          origin: JI
        } = this;
        if (Math.abs(II[0] - JI[0]) <= 512 && Math.abs(II[1] - JI[1]) <= 512 && Math.abs(II[2] - JI[2]) <= 512) return !1;
        JI[0] = Math.floor(II[0]), JI[1] = Math.floor(II[1]), JI[2] = Math.floor(II[2]);
        for (const iI of this.kinds.values()) null === iI || void 0 === iI || iI.pool.setOrigin(JI[0], JI[1], JI[2]);
        return !0
      }
      commit() {
        for (const II of this.kinds.values()) null === II || void 0 === II || II.commit()
      }
      dispose() {
        for (const II of this.kinds.values()) null === II || void 0 === II || II.dispose();
        this.kinds.clear()
      }
    }
  },
  66892: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => RX
    });
    var pI = iI(66);
    const rI = [{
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
      mI = 10;
    let EI = !0;

    function gI() {
      return EI
    }

    function wI(II) {
      EI = II
    }
    const MI = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function uI() {
      return EI ? rI.length : mI
    }

    function xI(II) {
      var JI, iI;
      return null !== (JI = null === (iI = rI[II - 1]) || void 0 === iI ? void 0 : iI.reactorTier) && void 0 !== JI ? JI : 0
    }

    function kI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xI(II) > 0;
      return iI && !EI ? "hidden" : II <= JI ? "open" : iI ? JI < 5 ? "hidden" : JI < mI ? "teaser" : "locked" : "locked"
    }

    function eI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: pI,
        n: rI
      } = LI(II);
      return {
        key: JI[pI],
        params: {
          [pI]: iI ? String(rI) : rI
        }
      }
    }
    const PI = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function DI(II, JI) {
      return xI(II) > 0 && JI < mI
    }

    function LI(II) {
      const JI = xI(II);
      if (JI > 0) return {
        kind: "atomic",
        n: JI,
        short: `A${JI}`
      };
      const iI = function(II) {
        return II >= 6 && II <= 10 ? II - 6 + 1 : 0
      }(II);
      return iI > 0 ? {
        kind: "stage",
        n: iI,
        short: `S${iI}`
      } : {
        kind: "tier",
        n: II,
        short: String(II)
      }
    }

    function XI(II) {
      return rI[Math.max(1, Math.min(II, rI.length)) - 1]
    }

    function HI(II, JI) {
      return II < JI ? function(II) {
        var JI;
        return null !== (JI = rI[II]) && void 0 !== JI ? JI : null
      }(II) : null
    }
    const qI = "baf2CoreRequest";

    function hI(II) {
      var JI;
      return null !== (JI = II.baf2CoreOpen) && void 0 !== JI ? JI : mI
    }
    const ZI = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function KI(II) {
      return ZI.includes(II)
    }
    const yI = (II, JI) => JI.map((JI => [JI, [II]])),
      cI = Object.fromEntries([...yI("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...yI("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...yI("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...yI("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...yI("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...yI("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...yI("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...yI("Parts Bench", ["Focus Lens"]), ...yI("Machine Bench", ["Laser", "Collider"]), ...yI("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...yI("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...yI("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...yI("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...yI("Tool Bench", ["Mob Cage"]), ...yI("Tool Bench", ["Pocket Terminal"]), ...yI("Tool Bench", ["Comet Beacon"]), ...yI("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function nI(II) {
      var JI;
      return null !== (JI = cI[II]) && void 0 !== JI ? JI : ["Workbench"]
    }

    function CI(II) {
      return nI(II)[0]
    }
    rI.slice(1).map(((II, JI) => `Core Tier ${JI+2}`));
    var FI = iI(12989);
    const NI = ["on", "hud", "off"];

    function AI(II) {
      return "on" === II
    }
    const VI = "baf2RxRequest";

    function bI(II, JI) {
      for (var iI = arguments.length, pI = new Array(iI > 2 ? iI - 2 : 0), rI = 2; rI < iI; rI++) pI[rI - 2] = arguments[rI];
      return {
        baf2RxAt: [II[0], II[1], II[2]],
        baf2RxVerb: JI,
        baf2RxArgs: pI
      }
    }
    const WI = 2,
      GI = 4,
      jI = 8,
      oI = 16,
      fI = 32,
      sI = 64,
      tI = 128,
      SI = 256,
      TI = 512;
    var dI = iI(468);
    const aI = "Mob Farm",
      OI = {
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
      YI = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      RI = {
        1: 20,
        2: 60,
        3: 120
      },
      QI = "Caged ",
      UI = " Spawner Block";

    function lI(II) {
      return `lifeform:${(0,dI.Od)(II)}`
    }

    function vI(II) {
      if (!II) return null;
      if (II.startsWith(QI)) {
        const JI = II.slice(6);
        return YI.includes(JI) ? JI : null
      }
      if (II.endsWith(UI)) {
        const JI = II.slice(0, -14);
        return void 0 !== OI[JI] ? JI : null
      }
      return null
    }

    function zI(II) {
      return !0 === II.mobFarm
    }

    function BI(II, JI) {
      return RI[OI[JI]] * II.opMs / 1e3
    }
    const IJ = new Map;
    const JJ = "baf2IslandsRequest",
      iJ = "baf2CoopRequest";

    function pJ(II) {
      const JI = rI.findIndex((JI => JI.unlocks.includes(II)));
      return JI < 0 ? 1 : JI + 1
    }

    function rJ(II) {
      return Math.floor(II).toLocaleString("en-US")
    }
    var mJ = iI(46114);
    const EJ = "baf2TerminalRequest";

    function gJ(II, JI) {
      const iI = "number" === typeof II ? II : "one" === II ? 1 : "stack" === II ? 99 : JI;
      return Math.min(JI, iI)
    }
    const wJ = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function MJ(II) {
      return [0, 1, 2, 3].map((JI => 0 !== (II & 1 << JI)))
    }

    function uJ(II) {
      const JI = [];
      for (let iI = 8; iI + 2 < II.length; iI += 3) JI.push([II[iI], II[iI + 1], II[iI + 2]]);
      return {
        focus: [II[0], II[1], II[2]],
        lasers: MJ(II[3]),
        open: MJ(II[4]),
        live: MJ(II[5]),
        on: 1 === II[6],
        state: wJ[II[7]],
        blockers: JI
      }
    }
    const xJ = "baf2ColRequest",
      kJ = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      eJ = [{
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
    const PJ = "Biomass",
      DJ = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function LJ(II) {
      return {
        input: PJ,
        inputAmount: 1,
        output: II,
        outputAmount: 1
      }
    }
    const XJ = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      HJ = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      qJ = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      hJ = function(II, JI) {
        return {
          input: II,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: JI,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      ZJ = function(II, JI) {
        return {
          ...hJ(II, JI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      KJ = HJ.map((II => ZJ(II, "Biomass", 2))),
      yJ = {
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
          recipes: [hJ("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), hJ("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), hJ("Raw Gold", "Gold Grit", 2), hJ("Messy Stone", "Sand"), hJ("Gravel", "Sand"), hJ("Raw Voltite", "Voltite Dust", 2), hJ("Moonstone", "Moonstone Dust", 4), hJ("Wheat Seeds", "Fertiliser"), hJ("Raw Uranium", "Uranium Grit", 2), ZJ("Mossy Messy Stone", "Sand"), ...KJ],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [hJ("Iron Grit", "Iron Bar"), hJ("Copper Grit", "Copper Bar"), hJ("Gold Grit", "Gold Bar"), hJ("Raw Iron", "Iron Bar"), hJ("Raw Copper", "Copper Bar"), hJ("Raw Gold", "Gold Bar"), hJ("Sand", "Glass"), hJ("Messy Stone", "Stone"), ...dI.Xc.map((II => hJ(II, "Charcoal", 1, 4))), hJ("Wheat", "Bread", 1, 2), ...HJ.map(((II, JI) => ZJ(II, qJ[JI])))],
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
          recipes: [hJ("Iron Bar", "Iron Plate"), hJ("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [hJ("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [hJ("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [hJ("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), hJ("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), hJ("Raw Gold", "Gold Grit", 3), hJ("Raw Voltite", "Voltite Dust", 3), hJ("Messy Stone", "Sand", 2), hJ("Gravel", "Sand", 2), hJ("Moonstone", "Moonstone Dust", 6), hJ("Raw Uranium", "Uranium Grit", 3), ZJ("Mossy Messy Stone", "Sand", 2), ...KJ],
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
          table: kJ
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [hJ("Coal", "Diamond", 1, 24), hJ("Voltite Dust", "Moonstone", 1, 12)],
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
        ...mJ.l
      },
      cJ = {
        Crusher: [hJ("Spent Pellet", "Glow Dust"), hJ("Wheat Seeds", "Biomass"), hJ("Wheat", "Biomass"), hJ("Dead Bush", "Biomass"), hJ("Dusk Moss", "Biomass"), hJ("Rotten Flesh", "Biomass"), hJ("Bone", "Biomass", 2)],
        "Shatter Mill": [hJ("Spent Pellet", "Glow Dust"), hJ("Wheat Seeds", "Biomass"), hJ("Wheat", "Biomass"), hJ("Dead Bush", "Biomass"), hJ("Dusk Moss", "Biomass"), hJ("Rotten Flesh", "Biomass"), hJ("Bone", "Biomass", 2), ...dI.Xc.map((II => hJ(II, "Biomass")))],
        Smelter: [hJ("Biomass", "Fertiliser", 2)],
        Press: [hJ("Coal", "Graphite", 1, 4)]
      },
      nJ = "Power Coupler",
      CJ = "Advanced Coupler",
      FJ = "Nova Coupler",
      NJ = [{
        item: nJ,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: CJ,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: FJ,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const AJ = new Map;

    function VJ(II) {
      var JI, iI;
      return null !== (JI = null !== (iI = II.fuelSlot) && void 0 !== iI ? iI : II.couplerSlot) && void 0 !== JI ? JI : null
    }

    function bJ(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!II.couplable) throw new Error(`${II.kind} takes no Power Coupler`);
      let iI = AJ.get(II);
      iI || (iI = [], AJ.set(II, iI));
      let pI = iI[JI];
      if (!pI) {
        var rI;
        const {
          divisor: mI,
          powerPerS: EI
        } = NJ[JI - 1], gI = II.opMs / mI, wI = void 0 !== II.fluidMade || void 0 !== II.cryoMade ? II.powerPerOp : EI * gI / 1e3;
        pI = {
          ...II,
          fuelSlot: null,
          couplerSlot: null !== (rI = VJ(II)) && void 0 !== rI ? rI : void 0,
          opMs: gI,
          powerPerOp: wI,
          coupled: !0
        }, JI > 1 && (pI = {
          ...pI,
          couplerLevel: JI
        }), iI[JI] = pI
      }
      return pI
    }
    const WJ = new Map;
    const GJ = new Map;

    function jJ(II, JI) {
      if (null === JI || (iI = JI, !DJ.includes(iI))) return II;
      var iI;
      let pI = GJ.get(JI);
      return pI || (pI = {
        ...II,
        recipes: [LJ(JI)]
      }, GJ.set(JI, pI)), pI
    }

    function oJ(II) {
      return !0 === II.synth
    }
    const fJ = (II, JI, iI, pI) => ({
        output: II,
        outputAmount: JI,
        tier: iI,
        inputs: pI.map((II => {
          let [JI, iI] = II;
          return {
            item: JI,
            amount: iI
          }
        }))
      }),
      sJ = Object.fromEntries([fJ("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), fJ("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), fJ("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), fJ("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), fJ("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), fJ("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), fJ("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), fJ("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), fJ("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), fJ("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), fJ("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), fJ("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), fJ("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), fJ("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), fJ("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), fJ("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), fJ("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), fJ("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), fJ("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), fJ("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), fJ("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), fJ("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), fJ("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), fJ("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), fJ("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), fJ("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), fJ("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), fJ("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), fJ("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), fJ("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((II => [II.output, II]))),
      tJ = new Map;

    function SJ(II, JI) {
      let iI = yJ[II];
      if (JI.atomic && (iI = function(II) {
          const JI = cJ[II.kind];
          if (!JI) return II;
          let iI = WJ.get(II.kind);
          if (!iI) {
            const pI = new Set(JI.map((II => II.input))),
              rI = II.recipes.filter((II => !pI.has(II.input)));
            iI = {
              ...II,
              recipes: [...rI, ...JI]
            }, WJ.set(II.kind, iI)
          }
          return iI
        }(iI)), iI.synth) return jJ(iI, JI.taught);
      if (JI.coupled && iI.couplable) return bJ(iI, JI.level);
      const pI = iI.inputSlots && null !== JI.taught ? sJ[JI.taught] : void 0;
      if (!pI) return iI;
      const rI = `${II}|${pI.output}`;
      let mI = tJ.get(rI);
      return mI || (mI = {
        ...iI,
        bench: pI
      }, tJ.set(rI, mI)), mI
    }
    const TJ = ["Diamond", "Moonstone"];

    function dJ(II) {
      return new Set(II.flatMap((II => II.bonus ? [II.output, II.bonus.item] : [II.output])).filter((II => !TJ.includes(II))))
    }
    const aJ = Object.values(yJ).flatMap((II => II.recipes));
    dJ(aJ.filter((II => !0 !== II.nuclear))), dJ([...aJ.filter((II => !0 === II.nuclear)), ...Object.values(cJ).flat()]);

    function OJ(II) {
      return null === II.inputSlot && void 0 === II.inputSlots && void 0 === II.powerMade && void 0 === II.fluidMade && !II.treeCutter && void 0 === II.table
    }

    function YJ(II) {
      return !0 === II.treeCutter
    }
    const RJ = ["Voltite Cell"];

    function QJ(II) {
      var JI, iI;
      return null !== (JI = null === (iI = II.fuels) || void 0 === iI ? void 0 : iI.some((II => RJ.includes(II)))) && void 0 !== JI && JI
    }
    const UJ = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(dI.Xc.map((II => [II, 8e3]))),
        ...Object.fromEntries(dI.gd.map((II => [II, 2e3]))),
        "Voltite Cell": 12e4
      },
      lJ = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      vJ = {
        "Uranium Deposit": 4e3
      };

    function zJ(II) {
      var JI;
      return null !== (JI = Object.keys(lJ).find((JI => lJ[JI] === II))) && void 0 !== JI ? JI : null
    }

    function BJ(II) {
      return XJ.includes(II)
    }

    function Ii(II) {
      return !0 !== II.nuclear || gI()
    }
    var Ji = iI(453);
    var ii = iI(13065),
      ri = iI(13e3),
      mi = iI(13077),
      Ei = iI(13056);
    const gi = "Reactor Controller",
      wi = "Reactor Port",
      Mi = "Battery Cell",
      ui = ["fuel", "water", "waste"],
      xi = {
        fuel: wi,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      ki = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      ei = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Pi = "Reactor Frame",
      Di = "Reactor Glass",
      Li = {
        edge: [Pi],
        cap: [Di, wi],
        wall: [Di, wi],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [gi]
      },
      Xi = {
        edge: [Mi],
        cap: [Mi],
        wall: [Mi],
        inside: [Mi],
        ctrl: [Mi]
      },
      Hi = ["edge", "cap", "wall", "inside"],
      qi = ["Reactor Slag"];

    function Zi(II) {
      return qi.includes(Ki(II))
    }

    function Ki(II) {
      const JI = II.indexOf("|");
      return JI < 0 ? II : II.slice(0, JI)
    }

    function yi(II) {
      return Ki(II) === gi ? "reactor" : null
    }

    function ci(II) {
      return Ki(II) !== wi ? null : II.endsWith("|Water") ? "water" : II.endsWith("|Waste") ? "waste" : "fuel"
    }

    function ni(II) {
      const JI = ci(II);
      return null === JI ? null : Ni(xi[ui[(ui.indexOf(JI) + 1) % ui.length]], function(II) {
        return II.includes(Ci)
      }(II))
    }
    const Ci = "|meta|rot1|Formed",
      Fi = new Set([Pi, Di, wi]);

    function Ni(II, JI) {
      var iI;
      const pI = Ki(II);
      if (!Fi.has(pI)) return II;
      if (pI !== wi) return JI ? pI + Ci : pI;
      const rI = null !== (iI = ci(II)) && void 0 !== iI ? iI : "fuel";
      return JI ? "fuel" === rI ? pI + Ci : `${pI}${Ci}|${"water"===rI?"Water":"Waste"}` : xi[rI]
    }

    function Ai(II, JI) {
      const iI = Ui(II, JI);
      if ("Air" === iI) return !1;
      const pI = "reactor" === II ? Li : Xi;
      return Hi.some((II => pI[II].includes(iI))) || "reactor" === II && qi.includes(iI)
    }

    function Vi(II) {
      return ei[II]
    }

    function bi(II) {
      var JI;
      return null !== (JI = ki[II]) && void 0 !== JI ? JI : ki[1]
    }

    function Wi(II) {
      const [JI, , iI] = bi(II);
      return [iI, 0, -JI]
    }

    function Gi(II, JI, iI, pI, rI, mI) {
      return {
        ctrl: [II[0], II[1], II[2]],
        rot: ki[JI] ? JI : 1,
        w: iI,
        h: pI,
        d: rI,
        cu: mI[0],
        cv: mI[1]
      }
    }

    function ji(II, JI) {
      return "reactor" === II ? [Math.floor((JI - 1) / 2), 0] : [0, 0]
    }

    function oi(II, JI, iI, pI, rI) {
      let mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II.rot;
      if (iI === II.w && pI === II.h && rI === II.d && mI === II.rot) return II;
      const [EI] = ji(JI, II.w);
      if (II.cu === EI && II.cv <= 1) return Gi(II.ctrl, mI, iI, pI, rI, ji(JI, iI));
      const gI = (II, JI) => Math.max(1, Math.min(JI, II));
      return Gi(II.ctrl, mI, iI, pI, rI, [gI(II.cu, iI - 2), 0 === II.cv ? 0 : gI(II.cv, pI - 2)])
    }
    const fi = 11,
      si = 2 * fi + 1;
    new Uint8Array(si * si * si);

    function ti(II) {
      return II.w * II.h * II.d
    }

    function Si(II) {
      const JI = Wi(II.rot);
      return [II.ctrl[0] - JI[0] * II.cu, II.ctrl[1] - II.cv, II.ctrl[2] - JI[2] * II.cu]
    }

    function Ti(II) {
      return II.cv * II.d * II.w + II.cu
    }

    function di(II, JI) {
      const iI = JI % II.w,
        pI = Math.floor(JI / II.w) % II.d;
      return [iI, Math.floor(JI / (II.w * II.d)), pI]
    }

    function ai(II, JI) {
      const [iI, pI, rI] = di(II, JI), mI = Si(II), EI = bi(II.rot), gI = Wi(II.rot);
      return [mI[0] + gI[0] * iI - EI[0] * rI, mI[1] + pI, mI[2] + gI[2] * iI - EI[2] * rI]
    }

    function Oi(II, JI) {
      const iI = Si(II),
        pI = bi(II.rot),
        rI = Wi(II.rot),
        mI = JI[0] - iI[0],
        EI = JI[2] - iI[2],
        gI = mI * rI[0] + EI * rI[2],
        wI = -(mI * pI[0] + EI * pI[2]),
        MI = JI[1] - iI[1];
      return gI < 0 || gI >= II.w || MI < 0 || MI >= II.h || wI < 0 || wI >= II.d ? -1 : (MI * II.d + wI) * II.w + gI
    }

    function Yi(II, JI) {
      if (JI === Ti(II)) return "ctrl";
      const [iI, pI, rI] = di(II, JI), mI = 0 === pI || pI === II.h - 1, EI = Number(0 === iI || iI === II.w - 1) + Number(mI) + Number(0 === rI || rI === II.d - 1);
      return EI >= 2 ? "edge" : 1 === EI ? mI ? "cap" : "wall" : "inside"
    }

    function Ri(II, JI) {
      const [iI, pI, rI] = di(II, JI);
      return 0 === iI || iI === II.w - 1 || 0 === pI || pI === II.h - 1 || 0 === rI || rI === II.d - 1 ? -1 : ((pI - 1) * (II.d - 2) + (rI - 1)) * (II.w - 2) + (iI - 1)
    }

    function Qi(II, JI) {
      const iI = II.w - 2,
        pI = II.d - 2,
        rI = JI % iI + 1,
        mI = Math.floor(JI / iI) % pI + 1;
      return ((Math.floor(JI / (iI * pI)) + 1) * II.d + mI) * II.w + rI
    }

    function Ui(II, JI) {
      const iI = Ki(JI);
      return "reactor" === II && iI === gi ? Pi : iI
    }

    function li(II, JI, iI) {
      const pI = "ctrl" === JI ? Ki(iI) : Ui(II, iI);
      return ("reactor" === II ? Li : Xi)[JI].includes(pI) ? "ok" : "Air" === pI ? "missing" : Ai(II, iI) ? "wrong" : "blocked"
    }

    function vi(II, JI) {
      return "battery" === II ? Mi : "inside" === JI ? null : function(II, JI) {
        if ("inside" === JI || "ctrl" === JI || "battery" === II) return null;
        return "edge" === JI ? Pi : Di
      }(II, JI)
    }
    const zi = {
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
      Bi = "Collider",
      Ip = "Laser",
      Jp = "Star Alloy",
      ip = "Glow Dust",
      pp = [Bi, "_Collider Focus"];

    function rp(II) {
      return pp.indexOf(Ki(II))
    }

    function mp(II) {
      return Ki(II) === Ip
    }

    function Ep(II) {
      return [
        [II[0], II[1], II[2]],
        [II[0], II[1] + 1, II[2]]
      ]
    }
    const gp = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function wp(II, JI, iI) {
      const pI = gp[JI];
      return [II[0] + pI[0] * iI, II[1], II[2] + pI[2] * iI]
    }

    function Mp(II, JI) {
      if (JI[1] !== II[1]) return null;
      const iI = JI[0] - II[0],
        pI = JI[2] - II[2];
      if (0 !== iI === (0 !== pI)) return null;
      const rI = Math.abs(iI + pI);
      if (rI > zi.LASER_D) return null;
      return {
        dir: pI < 0 ? 0 : iI > 0 ? 1 : pI > 0 ? 2 : 3,
        Ru: rI
      }
    }

    function xp(II, JI, iI) {
      const pI = JI => Math.abs(II[0] - JI[0]) <= 1 && Math.abs(II[1] - JI[1]) <= 1;
      return pI(JI) || pI(iI)
    }

    function kp(II, JI) {
      return function(II, JI, iI, pI) {
        return [0, 1, 2, 3].map((rI => {
          for (let mI = 1; mI <= zi.LASER_D; mI++) {
            const EI = wp(II, rI, mI);
            if (xp([EI[0], EI[2]], JI, iI) || !pI(EI)) return !1
          }
          return !0
        }))
      }(Ep(II)[1], JI.spawnXZ, JI.coreXZ, (II => II[1] >= ii.m && II[1] < ii.m + ii.p && II[0] >= JI.minXZ[0] && II[0] <= JI.maxXZ[0] && II[2] >= JI.minXZ[1] && II[2] <= JI.maxXZ[1]))
    }
    const ep = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Pp(II) {
      return Math.max(48 + 16 * II, XI(II).machineAllowance)
    }
    const Dp = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Lp(II) {
      const JI = II.split("|")[0];
      return Dp.includes(JI) ? "Solar Panel" : JI === mi.c ? "Fluid Pipe" : rp(JI) >= 0 ? "Collider" : (iI = JI, ep.includes(iI) ? JI : null);
      var iI
    }
    const Xp = "buildAFactory2Game:solarPanelDescription";
    const Hp = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function qp(II, JI) {
      var iI;
      return null !== (iI = Hp.find((iI => {
        var pI;
        return (null !== (pI = II.level(iI)) && void 0 !== pI ? pI : 0) >= JI
      }))) && void 0 !== iI ? iI : null
    }
    const hp = "buildAFactory2Game:";
    let Zp = null;
    const Kp = {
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
      yp = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      cp = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      np = {
        "Loot Chest": `${hp}lookRuinChestName`
      };

    function Cp(II, JI) {
      var iI, pI, rI;
      let mI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JI;
      if ("Solar Panel" === Lp(JI)) return {
        name: (0, dI.Ud)(II.displayName("Solar Panel")),
        detail: Xp,
        detailItem: null
      };
      const EI = JI.endsWith(" Ore"),
        wI = (Zp ??= new Set([...Object.keys((0, ri.k)()), ...Object.keys((0, mi.u)())].map((II => II.split("|")[0]))), Zp).has(JI),
        MI = EI || wI ? null : function(II) {
          var JI;
          return II.endsWith(" Log") && !II.startsWith("Barkless ") ? "lookLog" : II.endsWith(" Sapling") ? "lookSapling" : II.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (JI = Kp[II]) && void 0 !== JI ? JI : null
        }(JI);
      if (!II.isBlock(JI) || !EI && !wI && null === MI) return null;
      const uI = null !== (iI = np[JI]) && void 0 !== iI ? iI : (0, dI.$b)(JI, null !== (pI = II.displayName(mI)) && void 0 !== pI ? pI : II.displayName(JI));
      if (null !== MI) return {
        name: uI,
        detail: `${hp}${MI}`,
        detailItem: null
      };
      const xI = null !== (rI = yp[JI]) && void 0 !== rI ? rI : gI() ? cp[JI] : void 0;
      if (wI && void 0 !== xI) return {
        name: uI,
        detail: `${hp}${xI}`,
        detailItem: null
      };
      const kI = lJ[JI];
      if (void 0 !== kI) return {
        name: uI,
        detail: `${hp}lookDeposit`,
        detailItem: (0, dI.$b)(kI, II.displayName(kI))
      };
      const eI = II.harvestLevel(JI);
      if (EI && "rock" === II.harvestType(JI) && 0 !== eI) {
        const JI = qp(II, null !== eI && void 0 !== eI ? eI : 0);
        if (JI === Hp[0]) return {
          name: uI,
          detail: `${hp}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== JI) return {
          name: uI,
          detail: `${hp}lookPickaxe`,
          detailItem: (0, dI.$b)(JI, II.displayName(JI))
        }
      }
      return {
        name: uI,
        detail: (0, dI.Ud)(II.description(JI)),
        detailItem: null
      }
    }

    function Fp(II) {
      return II < ii.m - 24
    }
    const Np = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Ap = "Wrench",
      Vp = "Nova Wrench";

    function bp(II) {
      return II === Ap || II === Vp
    }
    const Wp = [...ii.F, "Belt Lift", "Belt Drop"];
    const Gp = ["Belt Lift", "Belt Drop"],
      jp = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function op(II) {
      return II.split("|")[0]
    }

    function fp(II) {
      const JI = /\|rot(\d)/.exec(II);
      return JI ? Number(JI[1]) : 1
    }

    function sp(II) {
      return II % 4 + 1
    }

    function tp(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === JI && "" === iI ? II : `${II}|meta|rot${JI}${iI}`
    }

    function Sp(II) {
      return op(II) === ii.v ? (0, ii.O)(II) ? "gateRight" : "gateLeft" : (0, ii.S)(II)
    }

    function Tp(II) {
      const JI = op(II),
        iI = fp(II);
      if (ii.F.includes(JI)) return (0, ii.J)(JI, sp(iI), null);
      if (JI === ii.f) return (0, ii._)(sp(iI), (0, ii.P)(II));
      if (JI === ii.x) {
        const pI = jp[(0, ii.S)(II)];
        return null === pI ? tp(JI, sp(iI)) : tp(JI, iI, ii.z[pI])
      }
      return JI === ii.v ? (0, ii.O)(II) ? tp(JI, sp(iI)) : tp(JI, iI, ii.l) : Ei.d.includes(JI) && !Gp.includes(JI) || BJ(JI) ? tp(JI, sp(iI)) : null
    }

    function dp(II) {
      return Ei.d.includes(II) || BJ(II) || null !== Lp(II)
    }

    function ap(II) {
      return "Solar Panel" === Lp(II)
    }
    const Op = "buildAFactory2Game:",
      Yp = {
        leftFront: `${Op}lookSplitDetail_leftFront`,
        frontRight: `${Op}lookSplitDetail_frontRight`,
        gateRight: `${Op}lookGateDetail_gateRight`
      };

    function Rp(II, JI) {
      var iI;
      let pI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const rI = Sp(II),
        mI = null === rI ? null : `${Op}${rI.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${rI}`,
        EI = null === rI ? null : null !== (iI = Yp[rI]) && void 0 !== iI ? iI : null;
      if (bp(JI) && pI) {
        const iI = op(II);
        return JI === Vp && gI() && function(II) {
          return Wp.includes(op(II))
        }(II) ? {
          mode: mI,
          detail: EI,
          next: `${Op}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: mI,
          detail: EI,
          next: dp(iI) && !ap(iI) ? `${Op}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const wI = bp(JI) ? Tp(II) : null;
      if (null === wI) return {
        mode: mI,
        detail: EI,
        next: null,
        nextState: null
      };
      const MI = Sp(wI);
      return null === MI || fp(wI) !== fp(II) ? {
        mode: mI,
        detail: EI,
        next: `${Op}lookWrenchTurn`,
        nextState: null
      } : {
        mode: mI,
        detail: EI,
        next: `${Op}lookWrenchNext`,
        nextState: `${Op}lookWrenchState_${MI}`
      }
    }
    const Qp = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Up = "Arc Caster",
      lp = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      vp = (Object.values(lp), "Jet Chestplate"),
      zp = "Nova Jet Chestplate",
      Bp = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Ir = Object.values(Bp);

    function Jr(II, JI, iI) {
      return Math.min(function(II) {
        return gI() && xI(II) >= 5 ? 20 : 10
      }(iI), Math.floor(function(II, JI) {
        return Math.max(0, II) + (gI() ? Math.max(0, JI) : 0)
      }(II, JI) / 5))
    }

    function ir(II, JI, iI) {
      const pI = Jr(JI, iI, II),
        rI = xI(II),
        mI = (rI >= 3 ? 55 : rI >= 1 ? 50 : II >= 8 ? 45 : 30) + pI,
        EI = Math.max(100 + pI, 2 * mI);
      return {
        arcDamage: mI,
        arcPierce: II >= 7 ? 2 : 1,
        arcChain: II >= 10,
        barrierMax: (rI >= 4 ? 100 : rI >= 2 ? 90 : II >= 9 ? 80 : II >= 6 ? 60 : 40) + 5 * pI,
        barrierRegenPerS: rI >= 5 ? 20 : II >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * pI,
        novaShieldRegenPerS: 32,
        bladeDamage: EI,
        bladePunch: Math.round(.5 * EI),
        forgeRank: pI
      }
    }
    const pr = {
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
    var rr = iI(39066),
      mr = iI(4420),
      Er = iI(4411),
      gr = iI(12),
      wr = iI(2228),
      Mr = iI(1429),
      ur = iI(1441),
      xr = iI(1427),
      kr = iI.n(xr);

    function er(II) {
      return !0 === II.field
    }
    const Pr = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Dr(II) {
      return Pr.has(II) ? `buildAFactory2Game:itemPlural_${(0,dI.Od)(II)}` : null
    }
    var Lr = iI(1566),
      Xr = iI(1908),
      Hr = iI(2821),
      qr = iI(2640),
      hr = iI(1937),
      Zr = iI(42586),
      Kr = iI(19),
      yr = iI(42578),
      cr = iI(47009);
    const nr = "baf2QuestView",
      Cr = "baf2PlayerY",
      Fr = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Nr {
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
      set(II, JI) {
        var iI, pI, rI, mI, EI, gI, wI, MI;
        const uI = JSON.stringify(II.baf2QuestName) === JSON.stringify(this.view.name),
          xI = new Set(this.view.rows.filter((II => II.done)).map((II => II.id))),
          kI = new Set(this.view.rows.filter((II => II.justFinished)).map((II => II.id))),
          eI = II.baf2QuestSide,
          PI = null !== eI && !0 === II.baf2QuestSideFocus;
        let DI = !1,
          LI = 0;
        const XI = II.baf2QuestSteps.map((II => {
            const JI = fr(II, Fr.has(II[0]) ? II[0] : "" + LI++),
              iI = uI && JI.done && !xI.has(JI.id);
            return JI.justFinished = iI || uI && JI.done && kI.has(JI.id), DI ||= iI, JI
          })),
          HI = or(XI);
        HI >= 0 && !PI && (XI[HI].current = !0);
        const qI = !uI && null !== II.baf2QuestName,
          hI = JSON.stringify(eI && [eI[0], eI[1]]),
          ZI = hI === JSON.stringify(null !== (iI = null === (pI = this.view.side) || void 0 === pI ? void 0 : pI.name) && void 0 !== iI ? iI : null),
          KI = null !== eI && !this.sidesSeen.has(hI);
        KI && this.sidesSeen.add(hI), this.serverTutorial = null !== (rI = II.baf2QuestTutorial) && void 0 !== rI ? rI : "on", (null !== (mI = II.baf2QuestTutorialSeq) && void 0 !== mI ? mI : 0) >= this.pickSeq && this.endPick();
        const yI = !uI || !ZI || II.baf2QuestTier !== this.view.tier;
        this.view = {
          name: II.baf2QuestName,
          rows: XI,
          reward: II.baf2QuestReward,
          goal: II.baf2QuestGoal,
          pulse: this.view.pulse + (DI || qI ? 1 : 0),
          itemNames: JI,
          side: eI && {
            name: [eI[0], eI[1]],
            row: {
              ...fr(eI[2], "side"),
              current: PI
            },
            goal: null !== (EI = eI[3]) && void 0 !== EI ? EI : null
          },
          sideCameUpAt: KI ? Date.now() : this.view.sideCameUpAt,
          tier: II.baf2QuestTier,
          core: II.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (gI = II.baf2QuestAlso) && void 0 !== gI ? gI : [],
          depth: null !== (wI = II.baf2QuestDepth) && void 0 !== wI ? wI : null,
          tutorial: null !== (MI = this.pickedTutorial) && void 0 !== MI ? MI : this.serverTutorial,
          tutorialKnown: !0
        }, this.Mx(), DI && this.scheduleClear(), yI && this.requestBook()
      }
      setTutorial(II) {
        return this.endPick(), this.pickedTutorial = II, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Mx()
        }), cr.b), this.view = {
          ...this.view,
          tutorial: II
        }, this.Mx(), this.pickSeq
      }
      onPlayerY(II) {
        const JI = Math.floor(II);
        JI !== this.playerY && (this.playerY = JI, this.view.depth && Kr.p.Mx(Cr, JI))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(II) {
        this.view = {
          ...this.view,
          chapters: II.baf2BookChapters
        }, this.Mx()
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
          }, this.Mx()
        }), 2400)
      }
      Mx() {
        Kr.p.Mx(nr, this.view, !0)
      }
    }

    function Ar(II, JI) {
      return II.sideCameUpAt > 0 && JI - II.sideCameUpAt < 2400
    }

    function Vr(II) {
      return (null === II.name || br(II)) && null === II.side && null !== II.chapters
    }

    function br(II) {
      var JI;
      return "quest_forgeOngoing" === (null === (JI = II.name) || void 0 === JI ? void 0 : JI[0])
    }

    function Wr(II) {
      return II.filter((II => !Fr.has(II.key)))
    }

    function Gr(II) {
      return II.key.startsWith("stepCraft")
    }

    function jr(II, JI) {
      const iI = new Set,
        pI = II.side ? [...II.rows, II.side.row] : II.rows;
      for (const mI of pI)
        if (!mI.done) {
          !mI.item || JI && !Gr(mI) || iI.add(mI.item);
          for (const [II, JI, pI] of null !== (rI = mI.chips) && void 0 !== rI ? rI : []) {
            var rI;
            JI < pI && iI.add(II)
          }
        } return iI
    }

    function or(II) {
      const JI = II.findIndex((II => !II.done && !II.away));
      return JI >= 0 ? JI : II.findIndex((II => !II.done))
    }

    function fr(II, JI) {
      let [iI, pI, rI, mI, EI, gI, wI, MI, uI, xI] = II;
      return {
        id: JI,
        key: iI,
        params: pI,
        item: rI,
        amount: mI,
        total: EI,
        done: gI,
        chips: null !== wI && void 0 !== wI ? wI : null,
        current: !1,
        away: !0 === MI,
        madeFor: null !== uI && void 0 !== uI ? uI : [],
        also: null !== xI && void 0 !== xI ? xI : [],
        justFinished: !1
      }
    }
    const sr = "baf2QuestItems",
      tr = new Set;
    let Sr = new Set,
      Tr = null;

    function dr(II) {
      var JI;
      const iI = AI(II.tutorial),
        pI = iI ? jr(II, !0) : tr;
      "inventory" === (null === (JI = Mr.b.topDialog()) || void 0 === JI ? void 0 : JI.menu) ? (Tr = null, (0, yr.s)(pI)) : Tr = pI;
      const rI = iI ? jr(II, !1) : tr;
      (0, Zr.b)(rI, Sr) || (Sr = rI, Kr.p.Mx(sr, Sr))
    }

    function ar() {
      const II = Kr.p.subscribe(nr, dr),
        JI = Kr.p.subscribe("appManagerUpdated|menuStack", (II => {
          "inventory" === (0, ur.n)(II) && (() => {
            if (Tr) {
              const II = Tr;
              Tr = null, (0, yr.s)(II)
            }
          })()
        }));
      return () => {
        Kr.p.unsubscribe(II), Kr.p.unsubscribe(JI)
      }
    }

    function Or() {
      return (0, hr.e)(sr, (() => Sr))
    }
    var Yr = iI(66900);
    const Rr = [{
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

    function Qr(II, JI) {
      return [`Deposit Seed (${II})`, {
        item: lJ[`${II} Deposit`],
        amount: JI
      }]
    }
    const Ur = Object.fromEntries([Qr("Coal", 8), Qr("Iron", 8), Qr("Copper", 8), Qr("Gold", 6), Qr("Voltite", 4), Qr("Uranium", 4)]),
      lr = "Relay Coil",
      vr = new Map;

    function zr(II) {
      let JI = vr.get(II);
      if (!JI) {
        const iI = Math.max(1, II);
        JI = Rr.filter((II => {
          var JI;
          return iI >= II.fromTier && iI <= (null !== (JI = II.untilTier) && void 0 !== JI ? JI : 1 / 0)
        })).map((II => II.later && iI >= II.later.tier ? {
          ...II,
          weight: II.later.weight
        } : II)), vr.set(II, JI)
      }
      return JI
    }

    function Br(II) {
      return zr(II).some((II => {
        let {
          item: JI
        } = II;
        return JI === lr
      }))
    }

    function Im(II) {
      return II.startsWith("Deposit Seed (")
    }

    function Jm(II, JI) {
      const iI = zr(II);
      return JI ? iI.filter((II => JI(II.item))) : iI
    }

    function im(II) {
      return II.reduce(((II, JI) => II + JI.weight), 0)
    }

    function pm(II, JI) {
      const iI = Jm(II, JI),
        pI = im(iI);
      return iI.map((II => ({
        find: II,
        chance: II.weight / pI
      })))
    }
    const rm = 6e4,
      mm = new Intl.NumberFormat("en-US");

    function Em(II, JI) {
      const iI = II >= 10 ? Math.round(II) : Math.round(10 * II) / 10;
      return 0 === iI ? "0" : `${JI}${mm.format(iI)}`
    }

    function gm(II) {
      return II < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? mm.format(II) : II < 1e6 ? `${II<1e5?Math.floor(II/100)/10:Math.floor(II/1e3)}k` : Math.floor(II / 1e5) / 10 + "M"
    }

    function wm(II) {
      return II < 0 ? "\u2212" + -II : String(II)
    }

    function Mm(II, JI) {
      const iI = Math.max(1, Math.round(JI));
      if (iI < 60) return II("buildAFactory2Game:durationSeconds", {
        seconds: String(iI)
      });
      const pI = Math.round(iI / 60);
      if (pI < 60) return II("buildAFactory2Game:durationMinutes", {
        minutes: String(pI)
      });
      const rI = String(Math.floor(pI / 60));
      return pI % 60 === 0 ? II("buildAFactory2Game:durationWholeHours", {
        hours: rI
      }) : II("buildAFactory2Game:durationHours", {
        hours: rI,
        minutes: String(pI % 60)
      })
    }
    var um = iI(66903),
      xm = iI(1453);

    function km(II, JI) {
      return null !== II && II > JI + 1
    }

    function em(II) {
      const JI = 100 * II;
      return String(JI <= 0 || JI >= 1 ? Math.round(JI) : Math.max(.1, Math.round(10 * JI) / 10))
    }

    function Pm(II) {
      let {
        item: JI,
        amount: iI
      } = II;
      return (0, xm.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, xm.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, xm.jsx)(Hr.e, {
            itemName: JI,
            amount: 0
          })
        }), iI > 1 && (0, xm.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", iI]
        })]
      })
    }

    function Dm(II) {
      let {
        label: JI,
        names: iI
      } = II;
      const [rI, mI] = (0, pI.useState)(!1), EI = iI.join(" / ");
      return (0, xm.jsxs)(xm.Fragment, {
        children: [(0, xm.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: EI,
          "aria-expanded": rI,
          onClick: () => {
            mI(!rI)
          },
          children: JI
        }), rI && (0, xm.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: EI
        })]
      })
    }

    function Lm(II) {
      let {
        tier: JI
      } = II;
      const {
        t: iI
      } = (0, Lr.D)(), {
        key: pI,
        params: rI
      } = eI(JI, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), mI = iI(`buildAFactory2Game:${pI}`, rI);
      return (0, xm.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, xm.jsx)(Xr.d, {
          name: "lock"
        }), mI]
      })
    }
    const Xm = (0, pI.createContext)(null);

    function Hm() {
      const {
        t: II
      } = (0, Lr.D)(), JI = (0, pI.useContext)(Xm);
      return (0, pI.useEffect)((() => null === JI || void 0 === JI ? void 0 : JI()), [JI]), (0, xm.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: II("buildAFactory2Game:recipeForQuest"),
        "aria-label": II("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function qm(II) {
      let {
        title: JI,
        count: iI,
        children: rI,
        startOpen: mI = !0
      } = II;
      const {
        t: EI
      } = (0, Lr.D)(), [gI, wI] = (0, pI.useState)((() => mI && !(0, um.c)())), [MI, uI] = (0, pI.useState)(0), xI = (0, pI.useCallback)((() => (uI((II => II + 1)), () => {
        uI((II => II - 1))
      })), []);
      return (0, xm.jsxs)("div", {
        className: kr()("Baf2Recipes", {
          Open: gI
        }),
        children: [(0, xm.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            wI(!gI)
          },
          "aria-expanded": gI,
          children: [EI("buildAFactory2Game:recipesToggle", {
            title: JI,
            count: String(iI)
          }), (0, xm.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: gI ? "\u25be" : "\u25b8"
          })]
        }), gI && (0, xm.jsxs)(Xm.Provider, {
          value: xI,
          children: [(0, xm.jsx)("ul", {
            className: "Baf2RecipeList",
            children: rI
          }), MI > 0 && (0, xm.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, xm.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), EI("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const hm = "buildAFactory2Game:",
      Zm = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const Km = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      ym = {
        "Uranium Grit": mI,
        "Raw Uranium": mI
      };

    function cm(II) {
      var JI;
      return null !== (JI = ym[II]) && void 0 !== JI ? JI : Math.max(pJ(II), Km[II] ? pJ(Km[II]) : 1, function(II) {
        const JI = rI.findIndex((JI => JI.cost.some((JI => JI.item === II))));
        return JI > mI ? JI : 1
      }(II))
    }

    function nm(II, JI) {
      return Cm(JI) ? cm(JI) : function(II) {
        if (Zm.has(II)) return 1;
        const JI = rI.findIndex((JI => JI.newDeposits.some((JI => {
          let {
            block: iI
          } = JI;
          return iI === II
        }))));
        return JI < 0 ? 1 : JI + 1
      }(II)
    }

    function Cm(II) {
      return II in ym || xI(cm(II)) > 0
    }

    function Fm(II, JI) {
      return SJ(II, {
        coupled: !1,
        taught: null,
        atomic: gI() && JI >= 11
      }).recipes
    }

    function Nm(II, JI) {
      const iI = kI(II, JI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xI(II) > 0);
      return "open" === iI || "locked" === iI
    }

    function Am(II, JI) {
      return II.map(((II, iI) => ({
        value: II,
        idx: iI,
        tier: JI(II)
      }))).sort(((II, JI) => II.tier - JI.tier || II.idx - JI.idx)).map((II => {
        let {
          value: JI
        } = II;
        return JI
      }))
    }

    function Vm(II, JI, iI) {
      const pI = kI(II, JI);
      if ("hidden" === pI || "open" === pI) return null;
      if ("teaser" === pI) return {
        tag: {
          translationKey: `${hm}${iI?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${hm}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const rI = eI(II, {
          tier: iI ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        mI = eI(II, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${hm}${rI.key}`,
          params: rI.params
        },
        reason: {
          translationKey: `${hm}${mI.key}`,
          params: mI.params
        }
      }
    }

    function bm(II) {
      return !Im(II)
    }

    function Wm(II) {
      let {
        seconds: JI
      } = II;
      const {
        t: iI
      } = (0, Lr.D)();
      return (0, xm.jsx)(qm, {
        title: iI("buildAFactory2Game:recipesCuts", {
          seconds: JI
        }),
        count: 1,
        children: (0, xm.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, xm.jsx)(Pm, {
            item: "Maple Sapling",
            amount: 1
          }), (0, xm.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, xm.jsx)(Pm, {
            item: "Maple Log",
            amount: 1
          }), (0, xm.jsx)("span", {
            className: "Baf2RecipeName",
            children: iI("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function Gm(II) {
      let {
        fertilised: JI
      } = II;
      const {
        t: iI
      } = (0, Lr.D)();
      return (0, xm.jsxs)(qm, {
        title: iI("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, xm.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, xm.jsx)(Pm, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, xm.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, xm.jsx)(Pm, {
            item: "Wheat",
            amount: 1
          }), (0, xm.jsx)(Pm, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, xm.jsx)("span", {
            className: "Baf2RecipeName",
            children: iI("buildAFactory2Game:recipeField")
          })]
        }), (0, xm.jsxs)("li", {
          className: kr()("Baf2Recipe", {
            InUse: JI
          }),
          children: [(0, xm.jsx)(Pm, {
            item: "Fertiliser",
            amount: 1
          }), (0, xm.jsx)("span", {
            className: "Baf2RecipeName",
            children: iI("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function jm(II) {
      let {
        tier: JI,
        seconds: iI
      } = II;
      const {
        t: pI
      } = (0, Lr.D)(), rI = function(II) {
        return II >= 5 ? eJ : kJ
      }(JI);
      return (0, xm.jsx)(qm, {
        title: pI("buildAFactory2Game:recipesBringsUp", {
          seconds: iI
        }),
        count: rI.length,
        children: rI.map((II => {
          let {
            item: JI,
            chance: iI
          } = II;
          return (0, xm.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, xm.jsx)(Pm, {
              item: JI,
              amount: 1
            }), (0, xm.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Yr.e)(pI, JI)
            }), (0, xm.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: pI("buildAFactory2Game:recipeChance", {
                percent: em(iI)
              })
            })]
          }, JI)
        }))
      })
    }

    function om(II) {
      let {
        tier: JI,
        seconds: iI,
        noSeeds: pI
      } = II;
      const {
        t: rI
      } = (0, Lr.D)(), mI = Or(), EI = pm(JI, pI ? bm : void 0), gI = pI && pm(JI).length > EI.length, wI = Br(JI);
      return (0, xm.jsxs)(qm, {
        title: rI("buildAFactory2Game:recipesRecycles", {
          seconds: iI
        }),
        count: EI.length,
        children: [EI.map((II => {
          let {
            find: JI,
            chance: iI
          } = II;
          return (0, xm.jsxs)("li", {
            className: "Baf2Recipe",
            children: [mI.has(JI.item) && (0, xm.jsx)(Hm, {}), (0, xm.jsx)(Pm, {
              item: JI.item,
              amount: JI.amount
            }), (0, xm.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Yr.e)(rI, JI.item)
            }), (0, xm.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: rI("buildAFactory2Game:recipeChance", {
                percent: em(iI)
              })
            })]
          }, JI.item)
        })), gI && (0, xm.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, xm.jsx)("span", {
            className: "Baf2RecipeName",
            children: rI("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), wI && (0, xm.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, xm.jsx)("span", {
            className: "Baf2RecipeName",
            children: rI("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function fm(II) {
      let {
        tier: JI,
        seconds: iI
      } = II;
      const {
        t: pI
      } = (0, Lr.D)(), rI = Object.entries(Ur).filter((II => {
        let [, {
          item: iI
        }] = II;
        return Nm(cm(iI), JI, Cm(iI))
      }));
      return (0, xm.jsx)(qm, {
        title: pI("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: iI
        }),
        count: rI.length,
        children: rI.map((II => {
          let [JI, {
            item: iI,
            amount: rI
          }] = II;
          return (0, xm.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, xm.jsx)(Pm, {
              item: JI,
              amount: 1
            }), (0, xm.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, xm.jsx)(Pm, {
              item: iI,
              amount: rI
            }), (0, xm.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Yr.e)(pI, iI)
            })]
          }, JI)
        }))
      })
    }

    function sm(II) {
      let {
        tier: JI,
        seconds: iI
      } = II;
      const {
        t: pI
      } = (0, Lr.D)(), rI = Or(), mI = Am(Object.entries(lJ).filter((II => {
        let [iI, pI] = II;
        return Nm(nm(iI, pI), JI, Cm(pI))
      })), (II => {
        let [JI, iI] = II;
        return nm(JI, iI)
      }));
      return (0, xm.jsx)(qm, {
        title: pI("buildAFactory2Game:recipesDigs", {
          seconds: iI
        }),
        count: mI.length,
        children: mI.map((II => {
          let [iI, mI] = II;
          const EI = nm(iI, mI),
            gI = EI > JI ? EI : null,
            wI = vJ[iI],
            MI = null === gI && rI.has(mI);
          return (0, xm.jsxs)("li", {
            className: kr()("Baf2Recipe", {
              Locked: null !== gI,
              Far: km(gI, JI)
            }),
            children: [MI && (0, xm.jsx)(Hm, {}), (0, xm.jsx)(Pm, {
              item: iI,
              amount: 1
            }), (0, xm.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, xm.jsx)(Pm, {
              item: mI,
              amount: 1
            }), (0, xm.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Yr.e)(pI, mI)
            }), void 0 !== wI && (0, xm.jsx)("span", {
              className: "Baf2RecipeMore",
              children: pI("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / wI)
              })
            }), null !== gI && (0, xm.jsx)(Lm, {
              tier: gI
            })]
          }, iI)
        }))
      })
    }

    function tm(II) {
      var JI;
      let {
        def: iI,
        seconds: pI
      } = II;
      const {
        t: rI
      } = (0, Lr.D)();
      return (0, xm.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, xm.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (JI = iI.fuels) && void 0 !== JI ? JI : []).map((II => (0, xm.jsx)(Pm, {
            item: II,
            amount: 1
          }, II))), (0, xm.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, xm.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, xm.jsx)(Xr.d, {
              name: "bolt"
            }), rI("buildAFactory2Game:recipePower", {
              power: rJ(iI.powerMade),
              seconds: pI
            })]
          })]
        })
      })
    }

    function Sm(II) {
      let {
        def: JI
      } = II;
      const {
        t: iI
      } = (0, Lr.D)();
      return (0, xm.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, xm.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, xm.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, xm.jsx)(Xr.d, {
              name: "bolt"
            }), iI("buildAFactory2Game:recipeMixer", {
              cryo: Em((0, mJ.I)(JI, JI.cryoMade), "")
            })]
          })
        })
      })
    }

    function Tm(II) {
      let {
        def: JI
      } = II;
      const {
        t: iI
      } = (0, Lr.D)();
      return (0, xm.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, xm.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, xm.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, xm.jsx)(Xr.d, {
              name: "bolt"
            }), iI("buildAFactory2Game:recipeCondenser", {
              power: Em((0, mJ.I)(JI, JI.powerPerOp), ""),
              water: Em((0, mJ.I)(JI, JI.fluidMade), "")
            })]
          })
        })
      })
    }

    function dm(II) {
      let {
        kind: JI,
        def: iI,
        input: pI,
        tier: rI,
        noSeeds: mI = !1
      } = II;
      const EI = String(iI.opMs / 1e3);
      return YJ(iI) ? (0, xm.jsx)(Wm, {
        seconds: EI
      }) : iI.field ? (0, xm.jsx)(Gm, {
        fertilised: null !== pI
      }) : iI.table ? (0, xm.jsx)(jm, {
        tier: rI,
        seconds: EI
      }) : iI.recycles ? (0, xm.jsxs)(xm.Fragment, {
        children: [(0, xm.jsx)(om, {
          tier: rI,
          seconds: EI,
          noSeeds: mI
        }), (0, xm.jsx)(fm, {
          tier: rI,
          seconds: EI
        })]
      }) : OJ(iI) ? (0, xm.jsx)(sm, {
        tier: rI,
        seconds: EI
      }) : void 0 !== iI.fluidMade ? (0, xm.jsx)(Tm, {
        def: iI
      }) : void 0 !== iI.cryoMade ? (0, xm.jsx)(Sm, {
        def: iI
      }) : void 0 !== iI.powerMade ? (0, xm.jsx)(tm, {
        def: iI,
        seconds: EI
      }) : (0, xm.jsx)(am, {
        kind: JI,
        input: pI,
        tier: rI,
        seconds: EI
      })
    }

    function am(II) {
      let {
        kind: JI,
        input: iI,
        tier: pI,
        seconds: rI
      } = II;
      const {
        t: mI
      } = (0, Lr.D)(), EI = Or(), gI = Am(function(II) {
        const JI = new Map;
        for (const rI of II) {
          var iI, pI;
          const II = [rI.output, rI.outputAmount, rI.inputAmount, null === (iI = rI.bonus) || void 0 === iI ? void 0 : iI.item, null === (pI = rI.bonus) || void 0 === pI ? void 0 : pI.chance].join("|"),
            mI = JI.get(II);
          mI ? mI.inputs.push(rI.input) : JI.set(II, {
            inputs: [rI.input],
            inputAmount: rI.inputAmount,
            output: rI.output,
            outputAmount: rI.outputAmount,
            bonus: rI.bonus
          })
        }
        return [...JI.values()]
      }(Fm(JI, pI).filter(Ii)), (II => cm(II.output))).filter((II => Nm(cm(II.output), pI, Cm(II.output))));
      return (0, xm.jsx)(qm, {
        title: mI("buildAFactory2Game:recipesEach", {
          seconds: rI
        }),
        count: gI.length,
        children: gI.map((II => {
          const JI = null !== iI && II.inputs.includes(iI),
            rI = II.inputs.length > 3 ? [JI ? iI : II.inputs[0]] : II.inputs,
            gI = cm(II.output) > pI ? cm(II.output) : null,
            wI = null === gI && EI.has(II.output);
          return (0, xm.jsxs)("li", {
            className: kr()("Baf2Recipe", {
              InUse: JI,
              Locked: null !== gI,
              Far: km(gI, pI)
            }),
            children: [wI && (0, xm.jsx)(Hm, {}), rI.map(((JI, iI) => (0, xm.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [iI > 0 && (0, xm.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, xm.jsx)(Pm, {
                item: JI,
                amount: II.inputAmount
              })]
            }, JI))), rI.length < II.inputs.length && (0, xm.jsx)(Dm, {
              label: mI("buildAFactory2Game:recipeMore", {
                count: String(II.inputs.length - rI.length)
              }),
              names: II.inputs.filter((II => !rI.includes(II))).map((II => (0, Yr.e)(mI, II)))
            }), (0, xm.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, xm.jsx)(Pm, {
              item: II.output,
              amount: II.outputAmount
            }), (0, xm.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Yr.e)(mI, II.output)
            }), II.bonus && (0, xm.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [mI("buildAFactory2Game:recipeBonus", {
                percent: em(II.bonus.chance)
              }), (0, xm.jsx)(Pm, {
                item: II.bonus.item,
                amount: 1
              })]
            }), null !== gI && (0, xm.jsx)(Lm, {
              tier: gI
            })]
          }, `${II.output}|${II.inputs[0]}`)
        }))
      })
    }

    function Om(II) {
      let {
        taught: JI,
        tier: iI
      } = II;
      const {
        t: pI
      } = (0, Lr.D)(), rI = Or(), mI = Am(Object.values(sJ), (II => II.tier)).filter((II => Nm(II.tier, iI)));
      return (0, xm.jsx)(qm, {
        title: pI("buildAFactory2Game:benchCanMake"),
        count: mI.length,
        startOpen: !1,
        children: mI.map((II => {
          const mI = II.tier > iI,
            EI = !mI && rI.has(II.output);
          return (0, xm.jsxs)("li", {
            className: kr()("Baf2Recipe", {
              InUse: II.output === JI,
              Locked: mI,
              Far: km(mI ? II.tier : null, iI)
            }),
            children: [EI && (0, xm.jsx)(Hm, {}), (0, xm.jsx)(Pm, {
              item: II.output,
              amount: II.outputAmount
            }), (0, xm.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Yr.e)(pI, II.output)
            }), (0, xm.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), II.inputs.map((II => (0, xm.jsx)(Pm, {
              item: II.item,
              amount: II.amount
            }, II.item))), mI && (0, xm.jsx)(Lm, {
              tier: II.tier
            })]
          }, II.output)
        }))
      })
    }
    var Ym, Rm, Qm, Um, lm;
    const zm = yJ.Generator,
      Bm = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      IE = 1e3 * (null !== (Ym = zm.powerMade) && void 0 !== Ym ? Ym : 0) / zm.opMs,
      JE = Math.min(...(null !== (Rm = zm.fuels) && void 0 !== Rm ? Rm : []).map((II => UJ[II]))) / 1e3,
      iE = yJ["Volt Engine"],
      pE = 1e3 * (null !== (Qm = iE.powerMade) && void 0 !== Qm ? Qm : 0) / iE.opMs,
      rE = UJ[null !== (Um = null === (lm = iE.fuels) || void 0 === lm ? void 0 : lm[0]) && void 0 !== Um ? Um : ""] / 1e3;

    function mE(II) {
      let {
        item: JI,
        label: iI,
        value: pI,
        note: rI,
        dim: mI
      } = II;
      return (0, xm.jsxs)("li", {
        className: kr()("Baf2PowerRow", {
          Dim: mI
        }),
        children: [(0, xm.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, xm.jsx)(Hr.e, {
            itemName: JI,
            amount: 0
          })
        }), (0, xm.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, xm.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: iI
          }), rI && (0, xm.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: rI
          })]
        }), (0, xm.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: pI
        })]
      })
    }

    function EE(II, JI, iI, pI) {
      var rI;
      const mI = void 0 === pI ? yJ[II] : function(II, JI) {
          if (null === JI) return II;
          let iI = IJ.get(JI);
          return iI || (iI = {
            ...II,
            powerPerOp: BI(II, JI),
            farmMob: JI
          }, IJ.set(JI, iI)), iI
        }(yJ[II], pI),
        EI = JI && mI.couplable ? bJ(mI, iI) : mI;
      return 1e3 * (null !== (rI = EI.powerPerOp) && void 0 !== rI ? rI : 0) / EI.opMs
    }

    function gE(II) {
      var JI, iI, pI, rI, mI, EI, gI, wI;
      let {
        message: MI
      } = II;
      const {
        t: uI
      } = (0, Lr.D)(), xI = (II, JI) => uI("buildAFactory2Game:powerPerSecond", {
        rate: Em(II, JI)
      }), [kI, eI] = MI.baf2PowerGenerators, PI = MI.baf2PowerGeneratorFuel, DI = MI.baf2PowerSunPanels, LI = null !== (JI = MI.baf2PowerSunShare) && void 0 !== JI ? JI : 1, XI = MI.baf2PowerVaults, HI = MI.baf2PowerUsers, [qI, hI] = null !== (iI = MI.baf2PowerEngines) && void 0 !== iI ? iI : [0, 0], ZI = null !== (pI = MI.baf2PowerEngineCells) && void 0 !== pI ? pI : 0, KI = null !== (rI = MI.baf2PowerPads) && void 0 !== rI ? rI : 0, yI = null !== (mI = MI.baf2PowerCharge) && void 0 !== mI ? mI : 0, [cI, nI] = null !== (EI = MI.baf2PowerReactors) && void 0 !== EI ? EI : [0, 0], [CI, FI] = null !== (gI = MI.baf2PowerBatteries) && void 0 !== gI ? gI : [0, 0];
      let NI = uI("buildAFactory2Game:powerEngineCells", {
        amount: String(ZI)
      });
      ZI > 0 && hI > 0 && (NI = uI("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(ZI),
        time: Mm(uI, ZI * rE / hI)
      }));
      let AI = uI("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(PI)
      });
      PI > 0 && eI > 0 && (AI = uI("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(PI),
        time: Mm(uI, PI * JE / eI)
      }));
      const VI = kI + qI + DI + cI;
      return (0, xm.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, xm.jsxs)("section", {
          children: [(0, xm.jsxs)("h3", {
            children: [uI("buildAFactory2Game:powerMaking"), (0, xm.jsx)("span", {
              children: xI(MI.baf2PowerMadePerS, "+")
            })]
          }), (0, xm.jsxs)("ul", {
            children: [0 === VI && (0, xm.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: uI("buildAFactory2Game:powerNoMakers")
            }), kI > 0 && (0, xm.jsx)(mE, {
              item: "Generator",
              label: `${(0,Yr.e)(uI,"Generator")} \xd7${kI}`,
              note: `${uI("buildAFactory2Game:powerRunning",{amount:String(eI)})} \xb7 ${AI}`,
              value: xI(eI * IE, "+"),
              dim: 0 === eI
            }), qI > 0 && (0, xm.jsx)(mE, {
              item: "Volt Engine",
              label: `${(0,Yr.e)(uI,"Volt Engine")} \xd7${qI}`,
              note: `${uI("buildAFactory2Game:powerRunning",{amount:String(hI)})} \xb7 ${NI}`,
              value: xI(hI * pE, "+"),
              dim: 0 === hI
            }), DI > 0 && (0, xm.jsx)(mE, {
              item: "Solar Panel",
              label: `${(0,Yr.e)(uI,"Solar Panel")} \xd7${DI}`,
              note: uI(LI < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: xI(4 * DI * LI, "+")
            }), cI > 0 && (0, xm.jsx)(mE, {
              item: "Reactor Frame",
              label: `${uI("buildAFactory2Game:powerReactors")} \xd7${cI}`,
              note: uI("buildAFactory2Game:powerRunning", {
                amount: String(nI)
              }),
              value: xI(null !== (wI = MI.baf2PowerReactorPerS) && void 0 !== wI ? wI : 0, "+"),
              dim: 0 === nI
            })]
          })]
        }), (0, xm.jsxs)("section", {
          children: [(0, xm.jsxs)("h3", {
            children: [uI("buildAFactory2Game:powerStorage"), (0, xm.jsx)("span", {
              children: rJ(MI.baf2PowerCap)
            })]
          }), (XI > 0 || CI > 0) && (0, xm.jsxs)("ul", {
            children: [XI > 0 && (0, xm.jsx)(mE, {
              item: "Charge Vault",
              label: `${(0,Yr.e)(uI,"Charge Vault")} \xd7${XI}`,
              value: `+${rJ(8e3*XI)}`
            }), CI > 0 && (0, xm.jsx)(mE, {
              item: "Battery Cell",
              label: `${uI("buildAFactory2Game:powerBatteries")} \xd7${CI}`,
              value: `+${rJ(FI)}`
            })]
          })]
        }), (0, xm.jsxs)("section", {
          children: [(0, xm.jsxs)("h3", {
            children: [uI("buildAFactory2Game:powerUsing"), (0, xm.jsx)("span", {
              children: xI(MI.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, xm.jsxs)("ul", {
            children: [0 === HI.length && 0 === KI && 0 === yI && (0, xm.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: uI("buildAFactory2Game:powerNoUsers")
            }), HI.map((II => {
              let [JI, iI, pI, rI, mI = 1, EI] = II, gI = iI ? uI(Bm[mI - 1], {
                name: (0, Yr.e)(uI, JI)
              }) : (0, Yr.e)(uI, JI);
              return void 0 !== EI && (gI = uI("buildAFactory2Game:powerFarmName", {
                name: gI,
                mob: uI(lI(EI))
              })), (0, xm.jsx)(mE, {
                item: JI,
                label: `${gI} \xd7${pI}`,
                note: uI("buildAFactory2Game:powerRunning", {
                  amount: String(rI)
                }),
                value: rI > 0 ? xI(rI * EE(JI, iI, mI, EI), "\u2212") : uI("buildAFactory2Game:powerIdle"),
                dim: 0 === rI
              }, `${JI}|${iI}|${mI}|${EI}`)
            })), KI > 0 && (0, xm.jsx)(mE, {
              item: "Charging Pad",
              label: `${(0,Yr.e)(uI,"Charging Pad")} \xd7${KI}`,
              value: uI("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), yI > 0 && (0, xm.jsx)(mE, {
              item: "Homestead Core",
              label: uI("buildAFactory2Game:powerCharge"),
              value: xI(yI, "\u2212")
            }), MI.baf2PowerStarved > 0 && (0, xm.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, xm.jsx)(Xr.d, {
                name: "triangle-exclamation"
              }), uI("buildAFactory2Game:powerStarved", {
                amount: String(MI.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var wE = iI(7080),
      ME = iI(2008),
      uE = iI(6727);
    class xE extends uE.d {}

    function kE(II, JI) {
      const iI = () => {
          const iI = II.get();
          if (!iI || !JI) return iI;
          const [pI, rI, mI] = iI.baf2PowerAt;
          return pI === JI[0] && rI === JI[1] && mI === JI[2] ? iI : null
        },
        [rI, mI] = (0, pI.useState)(iI);
      return (0, pI.useEffect)((() => (mI(iI()), II.subscribe((() => {
        mI(iI())
      })))), [II, ...null !== JI && void 0 !== JI ? JI : []]), rI
    }

    function eE(II) {
      return {
        stored: II.baf2PowerStored,
        cap: II.baf2PowerCap,
        madePerS: II.baf2PowerMadePerS,
        usedPerS: II.baf2PowerUsedPerS
      }
    }

    function PE(II) {
      let {
        stored: JI,
        cap: iI
      } = II;
      return (0, xm.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, xm.jsx)("div", {
          style: {
            width: `${Math.min(100,100*JI/Math.max(1,iI))}%`
          }
        })
      })
    }

    function DE(II) {
      let {
        figures: JI,
        labelled: iI = !1
      } = II;
      const {
        t: pI
      } = (0, Lr.D)(), rI = JI.madePerS - JI.usedPerS, {
        text: mI,
        draining: EI
      } = function(II, JI) {
        let {
          stored: iI,
          cap: pI,
          madePerS: rI,
          usedPerS: mI
        } = JI;
        const EI = rI - mI;
        return iI >= pI ? {
          text: II("buildAFactory2Game:powerFull"),
          draining: !1
        } : EI > .05 ? {
          text: II("buildAFactory2Game:powerFullIn", {
            time: Mm(II, (pI - iI) / EI)
          }),
          draining: !1
        } : EI < -.05 ? {
          text: II("buildAFactory2Game:powerEmptyIn", {
            time: Mm(II, iI / -EI)
          }),
          draining: !0
        } : {
          text: II("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(pI, JI);
      return (0, xm.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, xm.jsx)(PE, {
          stored: JI.stored,
          cap: JI.cap
        }), (0, xm.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, xm.jsx)("span", {
            children: pI(iI ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: rJ(JI.stored),
              cap: rJ(JI.cap)
            })
          }), (0, xm.jsxs)("span", {
            className: kr()("Baf2PowerNet", {
              Draining: EI
            }),
            children: [pI("buildAFactory2Game:powerPerSecond", {
              rate: Em(Math.abs(rI), rI < 0 ? "\u2212" : "+")
            }), " \xb7 ", mI]
          })]
        })]
      })
    }

    function LE(II) {
      let {
        stored: JI,
        cap: iI,
        rates: pI
      } = II;
      const {
        t: rI
      } = (0, Lr.D)();
      return pI ? (0, xm.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, xm.jsx)(DE, {
          figures: {
            stored: JI,
            cap: iI,
            madePerS: pI[0],
            usedPerS: pI[1]
          },
          labelled: !0
        })
      }) : (0, xm.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, xm.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, xm.jsx)(PE, {
            stored: JI,
            cap: iI
          }), (0, xm.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, xm.jsx)("span", {
              children: rI("buildAFactory2Game:powerStoredLabelled", {
                stored: rJ(JI),
                cap: rJ(iI)
              })
            })
          })]
        })
      })
    }

    function XE(II) {
      let {
        store: JI,
        close: iI
      } = II;
      const {
        t: pI
      } = (0, Lr.D)(), rI = kE(JI);
      return (0, xm.jsx)(wE.c, {
        close: iI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, xm.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, xm.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xm.jsxs)("div", {
              children: [(0, xm.jsx)("h2", {
                id: "baf2PowerTitle",
                children: pI("buildAFactory2Game:powerTitle")
              }), (0, xm.jsx)("p", {
                children: pI("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, xm.jsx)(ME.l, {
              onClick: iI
            })]
          }), rI && (0, xm.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, xm.jsx)(DE, {
              figures: eE(rI)
            }), (0, xm.jsx)(gE, {
              message: rI
            })]
          })]
        })
      })
    }

    function HE(II) {
      var JI;
      let {
        kind: iI,
        def: rI,
        LI: mI,
        power: EI,
        stored: gI,
        cap: wI
      } = II;
      const {
        t: MI
      } = (0, Lr.D)(), uI = kE(EI, mI), [xI, kI] = (0, pI.useState)(!1);
      return (0, xm.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, xm.jsx)(dm, {
          kind: iI,
          def: rI,
          input: null,
          tier: null !== (JI = null === uI || void 0 === uI ? void 0 : uI.baf2PowerTier) && void 0 !== JI ? JI : 1
        }), (0, xm.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: MI("buildAFactory2Game:powerTitle")
        }), uI && (0, xm.jsx)(DE, {
          figures: eE(uI)
        }), !uI && (0, xm.jsx)(LE, {
          stored: gI,
          cap: wI,
          rates: null
        }), uI && (0, xm.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            kI(!xI)
          },
          "aria-expanded": xI,
          children: MI(xI ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), uI && xI && (0, xm.jsx)(gE, {
          message: uI
        })]
      })
    }
    class qE {
      constructor(II) {
        this.sendMessageToServer = II, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(II, JI) {
        this.sendMessageToServer(II, JI)
      }
      sendIslandEdit(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = iI, this.send(II, JI), this.islandEdits.count
      }
      syncIslandEdits(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: iI
        } = this, pI = JI - iI.lastAtMs < cr.b;
        iI.count = pI ? Math.max(iI.count, II) : II
      }
    }
    const hE = (0, pI.createContext)(null);

    function ZE() {
      const II = (0, pI.useContext)(hE);
      if (!II) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return II
    }

    function KE(II, JI) {
      return null !== JI && void 0 !== JI ? JI : 1 === II
    }

    function yE(II, JI) {
      return II.every((II => {
        var iI;
        let [pI, , rI] = II;
        return !KE(rI, null === (iI = JI.get(pI)) || void 0 === iI ? void 0 : iI.Px)
      }))
    }

    function cE(II, JI, iI) {
      if (0 === II.size) return II;
      const pI = new Map(II);
      for (const [rI, mI] of II) {
        const II = JI.find((II => {
          let [JI] = II;
          return JI === rI
        }));
        (!II || mI.Px === (1 === II[2]) || mI.atMs < iI) && pI.delete(rI)
      }
      return pI
    }

    function nE(II) {
      var JI;
      let {
        LI: iI,
        input: rI,
        drops: mI,
        seconds: EI
      } = II;
      const {
        t: gI
      } = (0, Lr.D)(), wI = ZE(), [MI, uI] = (0, pI.useState)(new Map);
      (0, pI.useEffect)((() => {
        mI && uI((II => cE(II, mI, Date.now() - cr.b)))
      }), [mI]), (0, pI.useEffect)((() => {
        const II = function(II, JI) {
          let iI = null;
          for (const {
              atMs: pI
            }
            of II.values()) iI = null === iI ? pI : Math.min(iI, pI);
          return null === iI ? null : iI + JI
        }(MI, cr.b);
        if (null === II || !mI) return;
        const JI = setTimeout((() => {
          uI((II => cE(II, mI, Date.now() - cr.b)))
        }), Math.max(0, II - Date.now()) + 1);
        return () => {
          clearTimeout(JI)
        }
      }), [MI, mI]);
      const xI = vI(rI),
        kI = null !== xI && null !== mI && yE(mI, MI),
        eI = function(II, JI, iI) {
          return null === II || null === JI || yE(JI, iI) ? 0 : RI[OI[II]]
        }(xI, mI, MI);
      return (0, xm.jsxs)(qm, {
        title: gI("buildAFactory2Game:farmDropsTitle", {
          seconds: EI
        }),
        count: null !== (JI = null === mI || void 0 === mI ? void 0 : mI.length) && void 0 !== JI ? JI : 0,
        children: [eI > 0 && (0, xm.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: gI("buildAFactory2Game:farmDropsPower", {
            power: String(eI)
          })
        }), (null === xI || !mI) && (0, xm.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: gI("buildAFactory2Game:farmDropsEmpty")
        }), kI && (0, xm.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: gI("buildAFactory2Game:farmDropsAllVoided")
        }), null !== xI && (null === mI || void 0 === mI ? void 0 : mI.map((II => {
          var JI;
          let [pI, rI, mI] = II;
          const EI = rI < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            xI = KE(mI, null === (JI = MI.get(pI)) || void 0 === JI ? void 0 : JI.Px);
          return (0, xm.jsxs)("li", {
            className: kr()("Baf2Recipe Baf2FarmDrop", {
              Voided: !xI
            }),
            children: [(0, xm.jsx)(Pm, {
              item: pI,
              amount: 1
            }), (0, xm.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Yr.e)(gI, pI)
            }), (0, xm.jsx)("span", {
              className: "Baf2FarmRate",
              children: gI(EI, {
                amount: String(rI)
              })
            }), (0, xm.jsx)("button", {
              type: "button",
              className: kr()("Baf2FarmToggle SmallTextBold", {
                Kept: xI
              }),
              "aria-pressed": xI,
              onClick: () => {
                uI(new Map(MI).set(pI, {
                  Px: !xI,
                  atMs: Date.now()
                })), wI.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [iI[0], iI[1], iI[2]],
                  baf2FarmVoidItem: pI
                })
              },
              children: gI(xI ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, pI)
        })))]
      })
    }
    var CE;
    const FE = String(null !== (CE = yJ.Synthesizer.waterPerOp) && void 0 !== CE ? CE : 0);

    function NE(II) {
      let {
        LI: JI,
        taught: iI
      } = II;
      const {
        t: rI
      } = (0, Lr.D)(), mI = ZE(), [EI, gI] = (0, pI.useState)(null);
      (0, pI.useEffect)((() => {
        null !== EI && iI === EI && gI(null)
      }), [EI, iI]);
      const wI = null !== EI && void 0 !== EI ? EI : iI;
      let MI = rI("buildAFactory2Game:synthPick");
      return null !== wI && (MI = rI("buildAFactory2Game:synthGrows", {
        name: (0, Yr.e)(rI, wI),
        input: (0, Yr.e)(rI, PJ),
        water: FE
      })), (0, xm.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, xm.jsx)("div", {
          className: kr()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === wI
          }),
          children: MI
        }), (0, xm.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: DJ.map(((II, iI) => {
            const pI = (0, Yr.e)(rI, II),
              EI = II === wI;
            return (0, xm.jsx)("li", {
              children: (0, xm.jsx)("button", {
                type: "button",
                className: kr()("Baf2SynthTile", {
                  Selected: EI
                }),
                title: pI,
                "aria-label": pI,
                "aria-pressed": EI,
                onClick: () => {
                  EI || (gI(II), mI.send("baf2Synth", {
                    baf2SynthAt: [JI[0], JI[1], JI[2]],
                    baf2SynthChoice: iI
                  }))
                },
                children: (0, xm.jsx)(Hr.e, {
                  itemName: II,
                  amount: 0
                })
              })
            }, II)
          }))
        })]
      })
    }
    const AE = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function VE(II) {
      let {
        kind: JI,
        tier: iI,
        coupled: pI,
        level: rI,
        slot: mI
      } = II;
      const {
        t: EI
      } = (0, Lr.D)(), wI = pJ(nJ);
      if (!pI && null !== iI && iI < wI) return (0, xm.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, xm.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, xm.jsx)(Xr.d, {
            name: "lock"
          })
        }), (0, xm.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: EI("buildAFactory2Game:upgradeLocked")
        }), (0, xm.jsx)("span", {
          className: "Baf2TierTag",
          children: EI("buildAFactory2Game:tierTag", {
            tier: String(wI)
          })
        })]
      });
      const MI = function(II, JI) {
          if (gI() && "Crusher" !== II && null !== JI) {
            if (bE(FJ, JI)) return {
              item: FJ,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (bE(CJ, JI)) return {
              item: CJ,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: nJ,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(JI, iI),
        uI = EI(pI ? AE[rI - 1] : MI.emptyKey),
        xI = null !== iI ? function(II, JI, iI, pI) {
          if (!gI() || !iI || "Crusher" === II || JI < 10) return null;
          const rI = pJ(FJ);
          if (pI < 3 && rI > 1 && (2 === pI || JI >= rI)) return {
            tier: rI,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const mI = pJ(CJ);
          if (1 === pI && mI > 1) return {
            tier: mI,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(JI, iI, pI, rI) : null;
      return (0, xm.jsxs)("div", {
        className: kr()("Baf2UpgradeSocket", {
          Fitted: pI
        }),
        children: [(0, xm.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [pI && mI, !pI && (0, xm.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, xm.jsx)(Hr.e, {
              itemName: MI.item,
              amount: 0
            })
          })]
        }), (0, xm.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, xm.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: EI("buildAFactory2Game:upgradeTitle")
          }), (0, xm.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: uI
          }), pI && rI >= 2 && "Crusher" === JI && (0, xm.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: EI("buildAFactory2Game:couplerCrusherHint")
          }), xI && null !== iI && iI < xI.tier && (0, xm.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, xm.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, xm.jsx)(Xr.d, {
                name: "lock"
              })
            }), EI(xI.lockedKey), (0, xm.jsx)("span", {
              className: "Baf2TierTag",
              children: EI("buildAFactory2Game:tierTag", {
                tier: String(xI.tier)
              })
            })]
          }), xI && null !== iI && iI >= xI.tier && (0, xm.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: EI(xI.nextKey)
          })]
        })]
      })
    }

    function bE(II, JI) {
      const iI = pJ(II);
      return iI > 1 && JI >= iI
    }
    var WE = iI(43099);
    const GE = (0, mJ.I)(yJ.Condenser, yJ.Condenser.fluidMade),
      jE = .05;
    class oE extends uE.d {}

    function fE(II) {
      return Em(II, "")
    }

    function sE(II, JI, iI) {
      return II(JI ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: iI
      })
    }

    function tE(II, JI, iI, pI) {
      return iI <= jE && pI <= jE ? null : pI <= jE || iI <= jE ? sE(II, JI, pI <= jE ? Em(iI, "+") : Em(pI, "\u2212")) : II(JI ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: fE(iI),
        used: fE(pI)
      })
    }

    function SE(II, JI) {
      return Math.min(100, 100 * II / Math.max(1, JI))
    }

    function TE(II) {
      let {
        stored: JI,
        cap: iI,
        netPerS: pI,
        rates: rI,
        cryo: mI
      } = II;
      const {
        t: EI
      } = (0, Lr.D)(), gI = function(II, JI, iI, pI) {
        return iI <= 0 ? II("buildAFactory2Game:waterNoStorage") : JI >= iI ? II("buildAFactory2Game:powerFull") : pI > jE ? II("buildAFactory2Game:powerFullIn", {
          time: Mm(II, (iI - JI) / pI)
        }) : pI < -.05 ? JI <= 0 ? II("buildAFactory2Game:waterEmpty") : II("buildAFactory2Game:powerEmptyIn", {
          time: Mm(II, JI / -pI)
        }) : II("buildAFactory2Game:powerSteady")
      }(EI, JI, iI, pI), wI = iI > 0 && JI < iI && Math.abs(pI) <= jE, MI = EI(mI ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), uI = null !== rI ? `${rI} \xb7 ${gI}` : wI ? MI : `${MI} \xb7 ${gI}`;
      return (0, xm.jsxs)(xm.Fragment, {
        children: [(0, xm.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, xm.jsx)("div", {
            style: {
              width: `${SE(JI,iI)}%`
            }
          })
        }), (0, xm.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, xm.jsx)("span", {
            children: iI > 0 && EI("buildAFactory2Game:powerStored", {
              stored: (0, mJ.W)(JI),
              cap: (0, mJ.W)(iI)
            })
          }), (0, xm.jsx)("span", {
            className: kr()("Baf2WaterNet", {
              Draining: pI < -.05
            }),
            children: uI
          })]
        })]
      })
    }

    function dE(II) {
      let {
        water: JI,
        at: iI,
        side: pI = null
      } = II;
      const {
        t: rI
      } = (0, Lr.D)(), mI = ZE(), [EI, gI, wI] = JI;
      return (0, xm.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, xm.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, xm.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: rI(null === pI ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${pI}`)
          }), (0, xm.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              mI.send(mJ.F, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [iI[0], iI[1], iI[2]],
                baf2WaterOpenCryo: "cryoOut" === pI
              })
            },
            children: rI("buildAFactory2Game:waterDetails")
          })]
        }), (0, xm.jsx)(TE, {
          stored: EI,
          cap: gI,
          netPerS: wI,
          rates: sE(rI, "cryoOut" === pI, Em(Math.abs(wI), wI < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === pI
        })]
      })
    }

    function aE(II, JI) {
      var iI, pI, rI;
      const mI = !0 === JI.baf2WaterCryo,
        EI = null !== (iI = null === (pI = JI.baf2WaterMakers.find((II => II[0] === (mI ? mJ.d : "Condenser")))) || void 0 === pI ? void 0 : pI[1]) && void 0 !== iI ? iI : 0,
        gI = [],
        wI = (JI, iI, pI) => {
          JI > 0 && gI.push(II(1 === JI ? iI : pI, {
            count: String(JI)
          }))
        };
      return mI ? wI(EI, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : wI(EI, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), wI(null !== (rI = JI.baf2WaterPipes) && void 0 !== rI ? rI : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), wI(JI.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), gI.join(" \xb7 ")
    }

    function OE(II, JI) {
      if (!0 === JI.baf2WaterCryo) return function(II, JI) {
        const iI = yJ[mJ.d];
        switch (JI.baf2WaterThis) {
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
            var pI;
            const [rI, mI] = null !== (pI = JI.baf2WaterThisRates) && void 0 !== pI ? pI : [(0, mJ.I)(iI, iI.cryoMade), (0, mJ.I)(iI, iI.powerPerOp)];
            return !0 === JI.baf2WaterDriven ? {
              text: II("buildAFactory2Game:cryoThisMixerDriven", {
                rate: fE(rI)
              }),
              bad: !1
            } : {
              text: II("buildAFactory2Game:cryoThisMixer", {
                rate: fE(rI),
                power: fE(mI)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: II("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(II, JI);
      const iI = !0 === JI.baf2WaterDriven,
        pI = yJ.Condenser;
      switch (JI.baf2WaterThis) {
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
              tank: (0, mJ.W)(mJ.y),
              cap: (0, mJ.W)(JI.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var rI;
          const [mI, EI] = null !== (rI = JI.baf2WaterThisRates) && void 0 !== rI ? rI : [GE, (0, mJ.I)(pI, pI.powerPerOp)];
          return iI ? {
            text: II("buildAFactory2Game:waterThisCondenserDriven", {
              rate: fE(mI)
            }),
            bad: !1
          } : {
            text: II("buildAFactory2Game:waterThisCondenser", {
              rate: fE(mI),
              power: fE(EI)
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

    function YE(II, JI) {
      const iI = JI.baf2WaterMakers.some((II => !0 === II[5]));
      if (!0 === JI.baf2WaterCryo) {
        const pI = JI.baf2WaterUsedPerS - JI.baf2WaterMadePerS,
          rI = iI || pI <= jE ? 0 : (0, mJ.G)(pI);
        return 0 === rI ? null : rI > 1 ? II("buildAFactory2Game:cryoNextMixers", {
          mixers: String(rI)
        }) : II("buildAFactory2Game:cryoNextOne")
      }
      const pI = iI ? null : function(II, JI) {
        const iI = JI - II;
        return iI <= jE ? null : Math.ceil(iI / GE)
      }(JI.baf2WaterMadePerS, JI.baf2WaterUsedPerS);
      return null === pI ? null : pI > 1 ? II("buildAFactory2Game:waterNextCondensers", {
        condensers: String(pI)
      }) : II("buildAFactory2Game:waterNextOne")
    }

    function RE(II) {
      let {
        item: JI,
        label: iI,
        note: pI,
        value: rI,
        dim: mI,
        bad: EI
      } = II;
      return (0, xm.jsxs)("li", {
        className: kr()("Baf2WaterRow", {
          Dim: mI,
          Bad: EI
        }),
        children: [(0, xm.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, xm.jsx)(Hr.e, {
            itemName: JI,
            amount: 0
          })
        }), (0, xm.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, xm.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: iI
          }), pI && (0, xm.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: pI
          })]
        }), (0, xm.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: rI
        })]
      })
    }

    function QE(II) {
      return WE.l[II] ? II : "Reactor Port"
    }

    function UE(II) {
      let {
        message: JI
      } = II;
      const {
        t: iI
      } = (0, Lr.D)(), pI = !0 === JI.baf2WaterCryo, rI = (II, JI) => sE(iI, pI, Em(II, JI));
      return (0, xm.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, xm.jsxs)("section", {
          children: [(0, xm.jsxs)("h3", {
            children: [iI("buildAFactory2Game:waterMakes"), (0, xm.jsx)("span", {
              children: rI(JI.baf2WaterMadePerS, "+")
            })]
          }), (0, xm.jsxs)("ul", {
            children: [0 === JI.baf2WaterMakers.length && (0, xm.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: iI(pI ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), JI.baf2WaterMakers.map((II => {
              let [JI, pI, mI, EI, gI, wI] = II;
              const MI = iI("buildAFactory2Game:powerRunning", {
                amount: String(mI)
              });
              let uI = gI > 0 ? iI("buildAFactory2Game:waterMakerPower", {
                running: MI,
                power: fE(gI)
              }) : MI;
              return wI && (uI = iI(0 === mI && EI <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, xm.jsx)(RE, {
                item: JI,
                label: `${(0,Yr.e)(iI,JI)} \xd7${pI}`,
                note: uI,
                value: mI > 0 || wI && EI > 0 ? rI(EI, "+") : iI("buildAFactory2Game:powerIdle"),
                dim: 0 === mI && !wI,
                bad: wI
              }, JI)
            }))]
          })]
        }), (0, xm.jsxs)("section", {
          children: [(0, xm.jsxs)("h3", {
            children: [iI("buildAFactory2Game:waterUses"), (0, xm.jsx)("span", {
              children: rI(JI.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, xm.jsxs)("ul", {
            children: [0 === JI.baf2WaterUsers.length && (0, xm.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: iI(pI ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), JI.baf2WaterUsers.map((II => {
              let [JI, pI, mI, EI] = II;
              const gI = WE.l[JI] ? (0, Yr.e)(iI, JI) : JI;
              return (0, xm.jsx)(RE, {
                item: QE(JI),
                label: pI > 1 ? `${gI} \xd7${pI}` : gI,
                note: EI ? iI("buildAFactory2Game:waterPortFirst") : void 0,
                value: mI > 0 ? rI(mI, "\u2212") : iI("buildAFactory2Game:powerIdle"),
                dim: 0 === mI
              }, JI)
            }))]
          })]
        })]
      })
    }

    function lE(II) {
      var JI, iI, pI, rI, mI;
      let {
        store: EI,
        close: gI
      } = II;
      const {
        t: wI
      } = (0, Lr.D)(), MI = (0, uE.g)(EI), uI = null !== (JI = null === MI || void 0 === MI ? void 0 : MI.baf2WaterStored) && void 0 !== JI ? JI : 0, xI = null !== (iI = null === MI || void 0 === MI ? void 0 : MI.baf2WaterCap) && void 0 !== iI ? iI : 0, kI = null !== (pI = null === MI || void 0 === MI ? void 0 : MI.baf2WaterMadePerS) && void 0 !== pI ? pI : 0, eI = null !== (rI = null === MI || void 0 === MI ? void 0 : MI.baf2WaterUsedPerS) && void 0 !== rI ? rI : 0, PI = null !== (mI = null === MI || void 0 === MI ? void 0 : MI.baf2WaterNetPerS) && void 0 !== mI ? mI : kI - eI, DI = MI && OE(wI, MI), LI = MI && YE(wI, MI), XI = !0 === (null === MI || void 0 === MI ? void 0 : MI.baf2WaterCryo);
      return (0, xm.jsx)(wE.c, {
        close: gI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, xm.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, xm.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xm.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== MI && xI <= 0 ? (0, xm.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, xm.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, xm.jsx)(Hr.e, {
                  itemName: XI ? mi.f : mJ.p,
                  amount: 0
                })
              }), (0, xm.jsxs)("div", {
                children: [(0, xm.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: wI(XI ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), MI && (0, xm.jsx)("p", {
                  children: aE(wI, MI)
                })]
              })]
            }), (0, xm.jsx)(ME.l, {
              onClick: gI
            })]
          }), MI && DI && (0, xm.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, xm.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, xm.jsx)(TE, {
                stored: uI,
                cap: xI,
                netPerS: PI,
                cryo: XI,
                rates: tE(wI, XI, kI, eI)
              })
            }), (0, xm.jsx)("div", {
              className: kr()("Baf2WaterThis", {
                Bad: DI.bad
              }),
              children: DI.text
            }), MI.baf2WaterDriven && (0, xm.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, xm.jsx)(Xr.d, {
                name: "bolt"
              }), wI(XI ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), LI && (0, xm.jsx)("p", {
              className: "Baf2WaterNext",
              children: LI
            }), (0, xm.jsx)(UE, {
              message: MI
            })]
          })]
        })
      })
    }

    function vE(II) {
      let {
        requests: JI,
        children: iI
      } = II;
      return (0, xm.jsx)(hE.Provider, {
        value: JI,
        children: (0, xm.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: II => {
            II.repeat && "Enter" === II.key && (II.preventDefault(), II.stopPropagation())
          },
          children: iI
        })
      })
    }
    class zE {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(II, JI) {
        const iI = this.get(II);
        iI && null === JI.opLeftMs && null === JI.fuelLeftMs && JI.status === iI.status ? JI = {
          ...JI,
          opLeftMs: iI.opLeftMs,
          fuelLeftMs: iI.fuelLeftMs,
          burning: iI.burning
        } : this.updates++, this.pos = II, this.view = JI;
        for (const pI of this.listeners) pI()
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

    function BE(II, JI, iI, pI) {
      return "noFuel" === JI && pI && !QJ(yJ[II]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === JI && !0 === (null === iI || void 0 === iI ? void 0 : iI.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === JI && !0 === (null === iI || void 0 === iI ? void 0 : iI.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === JI && !0 === (null === iI || void 0 === iI ? void 0 : iI.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === JI && !0 === (null === iI || void 0 === iI ? void 0 : iI.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : Ig(JI, iI) ? "buildAFactory2Game:machineStatus_noInputShort" : function(II, JI) {
        const iI = yJ[II];
        if ("noFuel" === JI && void 0 !== iI.fuels) return QJ(iI) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (iI.mobFarm && ("noInput" === JI || "badInput" === JI)) return `buildAFactory2Game:machineStatus_${JI}MobFarm`;
        if ("outputFull" === JI && (void 0 !== iI.table || iI.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === JI && oJ(iI)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== iI.cryoMade && ("noInput" === JI || "noOutlet" === JI || "fluidFull" === JI)) return `buildAFactory2Game:machineStatus_${JI}Mixer`;
        return `buildAFactory2Game:machineStatus_${JI}`
      }(II, JI)
    }

    function Ig(II, JI) {
      return "noInput" === II && null !== JI && void 0 !== JI && JI.input && JI.inputShort ? {
        input: JI.input,
        short: JI.inputShort
      } : null
    }

    function Jg(II) {
      return er(II) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== II.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function ig(II) {
      const JI = (0, dI.Od)(II);
      return `Baf2Pane Baf2Pane${JI.charAt(0).toUpperCase()}${JI.slice(1)}`
    }

    function pg(II, JI) {
      const [iI, rI] = (0, pI.useState)((() => II.get(JI)));
      return (0, pI.useEffect)((() => {
        rI(II.get(JI));
        const iI = II.subscribe((() => {
          rI(II.get(JI))
        }));
        return () => {
          iI(), II.forget(JI)
        }
      }), [II, ...JI]), iI
    }

    function rg(II, JI, iI, pI) {
      const rI = yJ[II],
        mI = JI && rI.couplable ? bJ(rI, iI) : rI,
        EI = null !== pI && OJ(mI) ? function(II, JI) {
          var iI;
          return null !== (iI = null !== JI && OJ(II) ? vJ[JI] : void 0) && void 0 !== iI ? iI : II.opMs
        }(mI, zJ(pI)) : mI.opMs;
      return EI === mI.opMs ? mI : {
        ...mI,
        opMs: EI
      }
    }

    function mg(II) {
      let {
        running: JI,
        opMs: iI,
        opLeftMs: pI,
        updateCount: rI
      } = II;
      return (0, xm.jsx)("div", {
        className: kr()("Baf2MachineProgress", {
          Running: JI
        }),
        children: (0, xm.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: iI / 1e3 + "s",
            animationDelay: null === pI ? void 0 : (pI - iI) / 1e3 + "s"
          }
        }, rI)
      })
    }

    function Eg(II) {
      let {
        running: JI,
        leftMs: iI,
        periodMs: pI,
        updateCount: rI
      } = II;
      const {
        t: mI
      } = (0, Lr.D)(), EI = Math.min(Math.max(null !== iI && void 0 !== iI ? iI : 0, 0), pI), gI = JI && EI > 0, wI = mI("buildAFactory2Game:machineBarFuel");
      return (0, xm.jsx)("div", {
        className: kr()("Baf2FuelBurn", {
          Draining: gI
        }),
        role: "img",
        title: wI,
        "aria-label": wI,
        children: (0, xm.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: gI ? {
            animationDuration: pI / 1e3 + "s",
            animationDelay: (EI - pI) / 1e3 + "s"
          } : {
            transform: `scaleY(${EI/pI})`
          }
        }, rI)
      })
    }

    function gg(II, JI, iI) {
      let [pI, rI] = iI;
      const mI = 1 !== pI ? Dr(JI) : null;
      return {
        amount: pI,
        have: rI,
        item: II(mI || (0, Yr.c)(JI))
      }
    }

    function wg(II) {
      return OJ(II) ? "buildAFactory2Game:machineBarMining" : YJ(II) ? "buildAFactory2Game:machineBarCutting" : void 0 !== II.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Mg(II) {
      var JI, iI, pI, rI, mI, EI, gI, wI, MI, uI, xI, kI, eI, PI, DI, LI, XI, HI, qI;
      let {
        kind: hI,
        LI: ZI,
        store: KI,
        power: yI,
        renderSlot: cI
      } = II;
      const {
        t: nI
      } = (0, Lr.D)(), CI = pg(KI, ZI), FI = yJ[hI], NI = null !== (JI = null === CI || void 0 === CI ? void 0 : CI.coupled) && void 0 !== JI && JI, AI = null !== (iI = null === CI || void 0 === CI ? void 0 : CI.couplerLevel) && void 0 !== iI ? iI : 1, VI = rg(hI, NI, AI, null !== (pI = null === CI || void 0 === CI || null === (rI = CI.dug) || void 0 === rI ? void 0 : rI.item) && void 0 !== pI ? pI : null), bI = null !== (mI = null === CI || void 0 === CI ? void 0 : CI.status) && void 0 !== mI ? mI : null, WI = null !== (EI = null === CI || void 0 === CI ? void 0 : CI.power) && void 0 !== EI ? EI : null, GI = null !== (gI = null === CI || void 0 === CI ? void 0 : CI.opLeftMs) && void 0 !== gI ? gI : null, jI = null !== (wI = null === CI || void 0 === CI ? void 0 : CI.dug) && void 0 !== wI ? wI : null, oI = null !== jI && OJ(FI) ? vJ[null !== (MI = zJ(jI.item)) && void 0 !== MI ? MI : ""] : void 0, fI = void 0 === oI ? null : 6e4 / oI, sI = null !== (uI = null === CI || void 0 === CI ? void 0 : CI.powerCap) && void 0 !== uI ? uI : 4e3, tI = null !== (xI = null === CI || void 0 === CI ? void 0 : CI.tier) && void 0 !== xI ? xI : null, SI = void 0 !== VI.powerMade, TI = null !== FI.fuelSlot ? cI(FI.fuelSlot) : null, dI = VJ(FI), aI = !NI && !0 === (null === CI || void 0 === CI ? void 0 : CI.fuelFed), OI = !NI && !0 === (null === CI || void 0 === CI ? void 0 : CI.fuelFeeds), YI = null !== FI.fuelSlot && !NI, RI = null !== (kI = null === CI || void 0 === CI ? void 0 : CI.fuelLeftMs) && void 0 !== kI ? kI : null, QI = function(II, JI, iI) {
        var pI;
        const rI = null === JI ? void 0 : UJ[JI];
        return Math.max(null !== (pI = null !== rI && void 0 !== rI ? rI : iI) && void 0 !== pI ? pI : 0, II.opMs)
      }(VI, null !== (eI = null === CI || void 0 === CI ? void 0 : CI.burning) && void 0 !== eI ? eI : null, RI), UI = null !== (PI = null === CI || void 0 === CI ? void 0 : CI.fuelKeep) && void 0 !== PI ? PI : null, lI = null === bI ? null : BE(hI, bI, CI, aI), vI = null === bI ? null : Ig(bI, CI);
      return (0, xm.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, xm.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, xm.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: nI((0, Yr.c)(hI))
          }), jI && (0, xm.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [nI("Tree Cutter" === hI ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, xm.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, xm.jsx)(Hr.e, {
                itemName: jI.item,
                amount: 0
              })
            }), (0, xm.jsx)(qr.c, {
              text: jI.name
            })]
          }), null !== fI && (0, xm.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: nI("buildAFactory2Game:machineDigsFixed", {
              perMin: String(fI)
            })
          }), (null === CI || void 0 === CI ? void 0 : CI.field) && (0, xm.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, xm.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, xm.jsx)(Hr.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), nI("buildAFactory2Game:machineField", {
              planted: String(CI.field[0]),
              ripe: String(CI.field[1])
            })]
          }), (0, xm.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, xm.jsxs)("div", {
              className: kr()("Baf2MachineColumn", {
                Baf2Burns: YI
              }),
              children: [null !== VI.inputSlot && (0, xm.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, xm.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: nI(Jg(VI))
                }), cI(VI.inputSlot)]
              }), null !== FI.fuelSlot && !NI && (0, xm.jsxs)("div", {
                className: kr()("Baf2MachineSlot", {
                  Baf2FuelFed: aI
                }),
                children: [(0, xm.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [aI && (0, xm.jsx)(Xr.d, {
                    name: "fire"
                  }), nI("buildAFactory2Game:machineFuel")]
                }), (0, xm.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, xm.jsx)(Eg, {
                    running: "running" === bI,
                    leftMs: RI,
                    periodMs: QI,
                    updateCount: KI.updateCount
                  }), TI]
                })]
              }), null !== FI.fuelSlot && NI && (0, xm.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, xm.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: nI("buildAFactory2Game:machineFuel")
                }), (0, xm.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: nI("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": nI("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, xm.jsx)(Xr.d, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, xm.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, xm.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: nI(wg(VI))
              }), (0, xm.jsx)(mg, {
                running: "running" === bI,
                opMs: VI.opMs,
                opLeftMs: GI,
                updateCount: KI.updateCount
              })]
            }), VI.outputSlots.length > 0 && (0, xm.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, xm.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: nI("buildAFactory2Game:machineOutput")
              }), (0, xm.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: VI.outputSlots.map((II => (0, xm.jsx)("div", {
                  children: cI(II)
                }, II)))
              })]
            }), null !== WI && SI && (0, xm.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, xm.jsx)("div", {
                style: {
                  height: 100 * WI / sI + "%"
                }
              })
            })]
          }), YI && null !== UI && (0, xm.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, xm.jsx)(Xr.d, {
              name: "arrows-rotate"
            }), nI(YJ(VI) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(UI)
            })]
          }), (aI || OI) && (0, xm.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, xm.jsx)(Xr.d, {
              name: "fire"
            }), nI(aI ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), FI.couplable && (0, xm.jsx)(VE, {
            kind: hI,
            tier: tI,
            coupled: NI,
            level: AI,
            slot: dI === FI.fuelSlot ? TI : null !== dI ? cI(dI) : null
          }), null !== WI && !SI && !0 === (null === CI || void 0 === CI ? void 0 : CI.reactorPowered) && (0, xm.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: nI("buildAFactory2Game:machineReactorPowered")
          }), null !== WI && !SI && !0 !== (null === CI || void 0 === CI ? void 0 : CI.reactorPowered) && (0, xm.jsx)(LE, {
            stored: WI,
            cap: sI,
            rates: null !== (DI = null === CI || void 0 === CI ? void 0 : CI.powerRates) && void 0 !== DI ? DI : null
          }), (null === CI || void 0 === CI ? void 0 : CI.water) && (0, xm.jsx)(dE, {
            water: CI.water,
            at: ZI,
            side: CI.cryo ? "waterIn" : null
          }), (null === CI || void 0 === CI ? void 0 : CI.cryo) && (0, xm.jsx)(dE, {
            water: CI.cryo,
            at: ZI,
            side: "cryoOut"
          }), null !== CI && void 0 !== CI && CI.inertCoupler ? (0, xm.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: nI("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Yr.e)(nI, CI.inertCoupler)
            })
          }) : null !== lI && (0, xm.jsx)("div", {
            className: kr()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== bI
            }),
            children: nI(lI, vI ? gg(nI, vI.input, vI.short) : void 0)
          })]
        }), (0, xm.jsxs)("div", {
          className: kr()("Baf2MachineSide", {
            Baf2SynthSide: oJ(FI)
          }),
          children: [oJ(FI) && (0, xm.jsx)(NE, {
            LI: ZI,
            taught: null !== (LI = null === CI || void 0 === CI ? void 0 : CI.taught) && void 0 !== LI ? LI : null
          }, ZI.join(",")), SI && (0, xm.jsx)(HE, {
            kind: hI,
            def: VI,
            LI: ZI,
            power: yI,
            stored: null !== WI && void 0 !== WI ? WI : 0,
            cap: sI
          }), zI(FI) && (0, xm.jsx)(nE, {
            LI: ZI,
            input: null !== (XI = null === CI || void 0 === CI ? void 0 : CI.input) && void 0 !== XI ? XI : null,
            drops: null !== (HI = null === CI || void 0 === CI ? void 0 : CI.farm) && void 0 !== HI ? HI : null,
            seconds: String(VI.opMs / 1e3)
          }), !SI && !zI(FI) && !oJ(FI) && (0, xm.jsx)(dm, {
            kind: hI,
            def: VI,
            input: null !== (qI = null === CI || void 0 === CI ? void 0 : CI.input) && void 0 !== qI ? qI : null,
            tier: null !== tI && void 0 !== tI ? tI : 1,
            noSeeds: !0 === (null === CI || void 0 === CI ? void 0 : CI.noSeeds)
          })]
        })]
      })
    }

    function ug(II, JI, iI, pI) {
      var rI;
      const mI = yJ[II],
        EI = [mI.inputSlot, mI.fuelSlot, ...null !== (rI = mI.inputSlots) && void 0 !== rI ? rI : []].filter((II => null !== II));
      return {
        render: rI => {
          let {
            LI: mI,
            renderSlot: EI
          } = rI;
          return (0, xm.jsx)(vE, {
            requests: pI,
            children: (0, xm.jsx)(Mg, {
              kind: II,
              LI: mI,
              store: JI,
              power: iI,
              renderSlot: EI
            })
          })
        },
        quickMoveRange: EI.length > 0 ? [Math.min(...EI), Math.max(...EI) + 1] : [0, 0],
        className: ig(II)
      }
    }
    const xg = "Assembler";

    function kg(II) {
      var JI, iI, pI, rI, mI, EI, gI, wI, MI;
      let {
        LI: uI,
        store: xI,
        renderSlot: kI
      } = II;
      const {
        t: eI
      } = (0, Lr.D)(), PI = pg(xI, uI), DI = null !== (JI = null === PI || void 0 === PI ? void 0 : PI.tier) && void 0 !== JI ? JI : 1, LI = null !== (iI = null === PI || void 0 === PI ? void 0 : PI.taught) && void 0 !== iI ? iI : null, XI = SJ(xg, {
        coupled: !1,
        taught: LI
      }), HI = null !== (pI = XI.bench) && void 0 !== pI ? pI : null, qI = null !== (rI = null === PI || void 0 === PI ? void 0 : PI.status) && void 0 !== rI ? rI : null, hI = null !== (mI = null === PI || void 0 === PI ? void 0 : PI.power) && void 0 !== mI ? mI : null, ZI = null !== (EI = null === PI || void 0 === PI ? void 0 : PI.powerCap) && void 0 !== EI ? EI : 4e3;
      return (0, xm.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, xm.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, xm.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: eI((0, Yr.c)(xg))
          }), HI && (0, xm.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [eI("buildAFactory2Game:benchMakes"), (0, xm.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, xm.jsx)(Hr.e, {
                itemName: HI.output,
                amount: 0
              })
            }), (null === PI || void 0 === PI ? void 0 : PI.taughtName) && (0, xm.jsx)(qr.c, {
              text: PI.taughtName
            }), HI.outputAmount > 1 && (0, xm.jsxs)("span", {
              children: ["\xd7", HI.outputAmount]
            })]
          }), !HI && (0, xm.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: eI("buildAFactory2Game:benchTeachHint")
          }), (0, xm.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, xm.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (gI = XI.inputSlots) && void 0 !== gI ? gI : []).map(((II, JI) => {
                const iI = null === HI || void 0 === HI ? void 0 : HI.inputs[JI];
                return (0, xm.jsxs)("div", {
                  className: kr()("Baf2BenchInput", {
                    Spare: !iI
                  }),
                  children: [(0, xm.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [kI(II), iI && (0, xm.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, xm.jsx)(Hr.e, {
                        itemName: iI.item,
                        amount: 0
                      })
                    })]
                  }), (0, xm.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: iI ? `\xd7${iI.amount}` : "\xa0"
                  })]
                }, II)
              }))
            }), (0, xm.jsx)(mg, {
              running: "running" === qI,
              opMs: XI.opMs,
              opLeftMs: null !== (wI = null === PI || void 0 === PI ? void 0 : PI.opLeftMs) && void 0 !== wI ? wI : null,
              updateCount: xI.updateCount
            }), (0, xm.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, xm.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: eI("buildAFactory2Game:machineOutput")
              }), (0, xm.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: XI.outputSlots.map((II => (0, xm.jsx)("div", {
                  children: kI(II)
                }, II)))
              })]
            })]
          }), null !== hI && (0, xm.jsx)(LE, {
            stored: hI,
            cap: ZI,
            rates: null !== (MI = null === PI || void 0 === PI ? void 0 : PI.powerRates) && void 0 !== MI ? MI : null
          }), null !== qI && (0, xm.jsx)("div", {
            className: kr()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== qI
            }),
            children: eI(BE(xg, qI, PI, !1))
          }), HI && HI.inputs.length > 1 && (0, xm.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: eI("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, xm.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, xm.jsx)(Om, {
            taught: LI,
            tier: DI
          }), HI && (0, xm.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: eI("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function eg(II) {
      var JI;
      const iI = null !== (JI = yJ[xg].inputSlots) && void 0 !== JI ? JI : [];
      return {
        render: JI => {
          let {
            LI: iI,
            renderSlot: pI
          } = JI;
          return (0, xm.jsx)(kg, {
            LI: iI,
            store: II,
            renderSlot: pI
          })
        },
        quickMoveRange: [Math.min(...iI), Math.max(...iI) + 1],
        className: ig(xg)
      }
    }
    var Pg = iI(114),
      Dg = iI(1481),
      Lg = iI(4034);
    const Xg = 600,
      Hg = .5,
      qg = 4,
      hg = 1200,
      Zg = 140,
      Kg = 100,
      yg = 32,
      cg = 16,
      ng = 100.5,
      Cg = 90,
      Fg = 1.5,
      Ng = 50;

    function Ag(II) {
      switch (Ki(II)) {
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
    const Vg = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function bg(II) {
      const JI = Math.ceil(60 * II / Kg);
      return {
        fuel: Math.max(yg, JI),
        waste: Math.max(cg, JI)
      }
    }

    function Wg(II, JI, iI) {
      const [pI, rI, mI] = [II - 2, JI - 2, iI - 2];
      return 2 * (pI * rI + rI * mI + mI * pI) * Zg
    }

    function Gg(II, JI, iI) {
      return Math.max(0, II - 2) * Math.max(0, JI - 2) * Math.max(0, iI - 2)
    }

    function jg(II, JI) {
      const [iI, pI, rI] = II, mI = iI * pI * rI, EI = new Float32Array(mI);
      let gI = 0,
        wI = 0,
        MI = 0,
        uI = 0,
        xI = 0;
      const kI = (II, mI, EI) => II < 0 || II >= iI || mI < 0 || mI >= pI || EI < 0 || EI >= rI ? 0 : JI[(mI * rI + EI) * iI + II];
      for (let LI = 0; LI < pI; LI++)
        for (let II = 0; II < rI; II++)
          for (let pI = 0; pI < iI; pI++) {
            const mI = (LI * rI + II) * iI + pI,
              eI = JI[mI];
            if (1 === eI) {
              gI++;
              let JI = 0;
              for (const [iI, rI, mI] of Vg) {
                const EI = kI(pI + iI, LI + rI, II + mI);
                1 !== EI && 2 !== EI || JI++
              }
              EI[mI] = Xg * (1 + Hg * Math.min(JI, qg)), uI += EI[mI]
            } else if (2 === eI) wI++;
            else if (3 === eI) {
              MI++;
              Vg.some((JI => {
                let [iI, rI, mI] = JI;
                return 1 === kI(pI + iI, LI + rI, II + mI)
              })) && (xI += hg)
            }
          }
      const eI = Wg(iI + 2, pI + 2, rI + 2),
        PI = Math.min(uI, xI, eI),
        DI = gI > 0 ? uI * Kg / gI : 0;
      return {
        rods: gI,
        graphite: wI,
        channels: MI,
        fuelHeat: uI,
        cooling: xI,
        size: eI,
        max: PI,
        vol: mI,
        powerPerUnit: DI,
        pelletsPerMin: DI > 0 ? PI / DI * 60 : 0,
        waterPerS: PI * mJ.v,
        rodHeat: EI
      }
    }
    const og = 0,
      fg = 1,
      sg = 6,
      tg = 7,
      Sg = 8;

    function Tg(II, JI) {
      const [iI, pI, rI] = II, mI = new Uint8Array(iI * pI * rI), EI = (II, mI, EI) => II < 0 || II >= iI || mI < 0 || mI >= pI || EI < 0 || EI >= rI ? 0 : JI[(mI * rI + EI) * iI + II];
      for (let gI = 0; gI < pI; gI++)
        for (let II = 0; II < rI; II++)
          for (let pI = 0; pI < iI; pI++) {
            const wI = (gI * rI + II) * iI + pI,
              MI = JI[wI];
            if (1 === MI) {
              let JI = 0;
              for (const [iI, rI, mI] of Vg) {
                const wI = EI(pI + iI, gI + rI, II + mI);
                JI += 1 === wI || 2 === wI ? 1 : 0
              }
              mI[wI] = fg + Math.min(JI, qg)
            } else if (3 === MI) {
              const JI = Vg.some((JI => {
                let [iI, rI, mI] = JI;
                return 1 === EI(pI + iI, gI + rI, II + mI)
              }));
              mI[wI] = JI ? sg : tg
            } else 2 === MI && (mI[wI] = Sg)
          }
      return mI
    }

    function dg(II) {
      return II.fuelHeat <= II.cooling && II.fuelHeat <= II.size ? "fuel" : II.cooling <= II.size ? "cooling" : "size"
    }
    const ag = Cg;

    function Og(II, JI, iI) {
      return Math.round(II * JI * iI * 25e3 * (1 + .25 * (Math.min(II, JI, iI) - 2)))
    }

    function Yg(II) {
      return Math.max(0, Math.min(mJ.h, II))
    }

    function Rg(II, JI, iI) {
      const pI = JI * Yg(iI);
      return II <= 0 ? 0 : pI > 0 ? Math.min(200, 100 * II / pI) : 200
    }

    function Qg(II, JI) {
      const iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Fg : 1;
      return Math.min(II.fuelHeat * iI, II.cooling * Yg(JI), II.size * iI)
    }

    function Ug(II) {
      return 2 + II / 10
    }
    const lg = "buildAFactory2Game:";

    function vg(II) {
      var JI;
      return null !== (JI = II.baf2RxMood) && void 0 !== JI ? JI : function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const iI = [
          ["calm", 50],
          ["warm", ag],
          ["hot", ng]
        ];
        for (const [pI, rI] of iI)
          if (II < rI + (pI === JI ? 3 : 0)) return pI;
        return "alarm"
      }(II.baf2RxHeat)
    }
    const zg = 120;

    function Bg(II) {
      const JI = II.baf2RxState;
      if ("running" === JI && II.baf2RxHeat > ng) return {
        label: `${lg}rxState_tooHot`,
        tone: "bad",
        fix: `${lg}rxFix_tooHot`
      };
      switch (JI) {
        case "running":
          return {
            label: `${lg}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${lg}rxState_idle`, tone: "off", fix: `${lg}rxFix_idle`
          };
        case "scram":
          return {
            label: `${lg}rxState_scram`, tone: "off", fix: II.baf2RxHeat < Ng ? `${lg}rxFix_scramCool` : `${lg}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${lg}rxState_${JI}`, tone: "off", fix: `${lg}rxFix_${JI}`
          };
        case "melted":
          return {
            label: `${lg}rxState_melted`, tone: "bad", fix: `${lg}rxFix_melted`
          };
        default:
          return {
            label: `${lg}rxState_${JI}`, tone: "warn", fix: `${lg}rxFix_${JI}`
          }
      }
    }

    function Iw(II) {
      const [JI, iI, pI] = II.baf2RxStats;
      return {
        fuelHeat: JI,
        cooling: iI * (II.baf2RxCryo ? Math.max(1, Yg(II.baf2RxWater / 100)) : 1),
        size: pI
      }
    }

    function Jw(II) {
      var JI;
      const iI = "idle" === II.baf2RxState || "running" === II.baf2RxState && II.baf2RxHeat <= ng || "scram" === II.baf2RxState && II.baf2RxHeat < Ng;
      if (0 === (II.baf2RxFlags & TI) || !II.baf2RxFormed || !iI) return null;
      const {
        fuelHeat: pI,
        cooling: rI,
        size: mI
      } = Iw(II), EI = Math.min(pI, rI, mI), gI = dg({
        fuelHeat: pI,
        cooling: rI,
        size: mI
      }), wI = "cooling" === gI && !0 === II.baf2RxCryoOpen && !II.baf2RxCryo, MI = null !== (JI = II.baf2RxCells) && void 0 !== JI ? JI : "", uI = ("fuel" === gI || "cooling" === gI && !0 === II.baf2RxCryo) && MI.length > 0 && !MI.includes(String(0)), xI = wI ? "Cryo" : "scram" === II.baf2RxState ? "Off" : "";
      return EI < 12e3 ? {
        key: `${lg}rxGrow_${uI?"full":gI}${xI}`,
        amount: EI
      } : null
    }

    function iw(II, JI) {
      return II[0] === JI[0] && II[1] === JI[1] && II[2] === JI[2]
    }

    function pw(II) {
      return [...II].sort(((II, JI) => Number(JI[2] < JI[1]) - Number(II[2] < II[1])))
    }

    function rw(II, JI) {
      return JI.some((JI => {
        let [iI, pI] = JI;
        return !(pI <= 0) && ["edge", "cap", "wall", "inside"].some((JI => iI === vi(II, JI)))
      }))
    }

    function mw(II, JI, iI) {
      const pI = II.baf2RxFuel - II.baf2RxPu > 0 ? iI : 0;
      return {
        full: II.baf2RxWaste > JI - 3,
        fullInS: pI > 0 ? Math.max(0, JI - II.baf2RxWaste) / pI : null
      }
    }
    const Ew = {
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

    function gw(II) {
      return ww[II]
    }
    const ww = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function Mw(II) {
      let [JI, iI, pI] = II;
      return Math.ceil(Wg(JI, iI, pI) * mJ.v)
    }

    function uw(II, JI) {
      return "battery" === II ? JI[0] * JI[1] * JI[2] : function(II) {
        let [JI, iI, pI] = II;
        return JI * iI * pI - Math.max(0, JI - 2) * Math.max(0, iI - 2) * Math.max(0, pI - 2)
      }(JI) - 1
    }

    function xw(II) {
      const JI = Math.max(0, II);
      if (JI < 10) return String(Math.round(10 * JI) / 10);
      if (JI < 1e4) return Math.round(JI).toLocaleString("en-US");
      if (JI < 1e6) return `${JI<1e5?(Math.floor(JI/100)/10).toFixed(1):Math.floor(JI/1e3)}k`;
      const iI = JI / 1e6;
      return `${iI<10?(Math.floor(100*iI)/100).toFixed(2):iI<100?(Math.floor(10*iI)/10).toFixed(1):Math.floor(iI)}M`
    }

    function kw(II) {
      return II <= 0 ? "0" : II >= 10 ? String(Math.round(II)) : II.toFixed(II >= 1 ? 1 : 2)
    }

    function ew(II) {
      const JI = ai(II, 0),
        iI = ai(II, ti(II) - 1);
      return {
        lo: [Math.min(JI[0], iI[0]), Math.min(JI[1], iI[1]), Math.min(JI[2], iI[2])],
        hi: [Math.max(JI[0], iI[0]) + 1, Math.max(JI[1], iI[1]) + 1, Math.max(JI[2], iI[2]) + 1]
      }
    }
    const Pw = "buildAFactory2Game:",
      Dw = [`${Pw}colNorth`, `${Pw}colEast`, `${Pw}colSouth`, `${Pw}colWest`];

    function Lw(II) {
      return function(II) {
        if (!Number.isFinite(II)) return "";
        const JI = Math.max(1, Math.round(II));
        if (JI < 60) return `${JI}s`;
        const iI = JI % 60;
        return 0 === iI ? JI / 60 + "m" : `${Math.floor(JI/60)}m ${iI}s`
      }(function(II) {
        const JI = zi.FOCUS_BY_LASERS[Math.max(0, Math.min(4, II))];
        return JI > 0 ? zi.NOVA_FOCUS / JI : 1 / 0
      }(II))
    }

    function Xw(II) {
      const JI = Math.abs(Math.round(II));
      return JI < 1e3 ? Math.round(II).toLocaleString("en-US") : JI < 1e6 ? `${JI<1e5?(II/1e3).toFixed(1).replace(/\.0$/,""):Math.round(II/1e3)}k` : `${(II/1e6).toFixed(JI<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Hw(II, JI, iI) {
      if (rp(JI) >= 0) {
        const JI = function(II, JI) {
          return II.find((II => {
            let {
              focus: iI
            } = II;
            return iI[0] === JI[0] && iI[2] === JI[2] && (JI[1] === iI[1] || JI[1] === iI[1] - 1)
          }))
        }(II, iI);
        if (!JI) return null;
        const rI = function(II) {
          let JI = 0,
            iI = 0;
          for (let pI = 0; pI < 4; pI++) JI += II.laser[pI] ? 1 : 0, iI += II.live[pI] ? 1 : 0;
          return {
            lasers: JI,
            live: iI,
            focusPerS: zi.FOCUS_BY_LASERS[iI],
            drawPerS: zi.LASER_DRAW * iI
          }
        }({
          laser: JI.lasers,
          live: JI.live
        });
        if (0 === rI.lasers || "noLasers" === JI.state) return {
          key: `${Pw}lookColNoLasers`
        };
        if (0 === rI.live) return {
          key: `${Pw}lookColOff_blocked`
        };
        if (!(JI.on && rI.live > 0) && ("running" !== (pI = JI.state) && "slowed" !== pI)) return {
          key: `${Pw}lookColOff_${JI.state}`
        };
        if (rI.live < rI.lasers) return {
          key: `${Pw}lookColLasersSome`,
          params: {
            lasers: String(rI.lasers),
            live: String(rI.live)
          }
        };
        const mI = JI.open.filter(Boolean).length;
        return mI < 4 ? {
          key: `${Pw}lookColLasersSpots`,
          params: {
            live: String(rI.live),
            spots: String(mI),
            time: Lw(rI.live)
          }
        } : {
          key: `${Pw}lookColLasers`,
          params: {
            live: String(rI.live),
            time: Lw(rI.live)
          }
        }
      }
      var pI;
      if (!mp(JI)) return null;
      const rI = function(II, JI) {
        for (const iI of II) {
          const II = Mp(iI.focus, [JI[0], JI[1], JI[2]]);
          if (II && II.Ru === zi.LASER_D && iI.lasers[II.dir]) return {
            entry: iI,
            dir: II.dir
          }
        }
        return null
      }(II, iI);
      if (!rI) return {
        key: `${Pw}lookLaserNoCollider`
      };
      const {
        entry: mI,
        dir: EI
      } = rI;
      return mI.open[EI] ? mI.live[EI] ? {
        key: mI.on ? `${Pw}lookLaserFiring` : `${Pw}lookLaserReady`
      } : {
        key: `${Pw}lookLaserBlocked`
      } : {
        key: `${Pw}lookLaserClosed`
      }
    }

    function qw(II, JI) {
      const iI = [];
      for (let pI = 1; pI < zi.LASER_D; pI++) II & 1 << JI * (zi.LASER_D - 1) + pI - 1 && iI.push(pI);
      return iI
    }
    const hw = {
      firing: `${Pw}colSlotFiring`,
      ready: `${Pw}colSlotReady`,
      blocked: `${Pw}colSlotBlocked`,
      empty: `${Pw}colSlotEmpty`,
      closed: `${Pw}colSlotClosed`
    };

    function Zw(II, JI, iI, pI) {
      let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const mI = MJ(II),
        EI = MJ(JI),
        gI = MJ(iI),
        wI = gI.filter(Boolean).length,
        MI = mI.filter(Boolean).length,
        uI = [0, 1, 2, 3].map((II => EI[II] ? mI[II] ? gI[II] ? pI ? "firing" : "ready" : "blocked" : (II => qw(rI, II).length > 0)(II) ? "blocked" : "empty" : "closed")),
        xI = uI.indexOf("blocked"),
        kI = xI < 0 && MI > 0 ? uI.indexOf("empty") : -1;
      return uI.map(((II, JI) => {
        const iI = JI === xI ? {
          key: `${Pw}colSlotClear`
        } : JI === kI ? {
          key: `${Pw}colSlotAdd`,
          params: {
            time: Lw(Math.min(4, wI + 1))
          }
        } : null;
        return {
          dir: JI,
          tone: II,
          title: {
            key: "blocked" !== II || mI[JI] ? hw[II] : `${Pw}colSlotGap`,
            keys: {
              dir: Dw[JI]
            }
          },
          hint: iI
        }
      }))
    }

    function Kw(II) {
      var JI;
      return "noPower" === II.baf2ColState && II.baf2ColRxState ? Bg({
        baf2RxState: II.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (JI = II.baf2ColRxHeat) && void 0 !== JI ? JI : 0
      }) : null
    }

    function yw(II) {
      const JI = MJ(II.baf2ColSpots).filter(Boolean).length,
        iI = MJ(II.baf2ColLive);
      let pI = 0,
        rI = 0;
      return MJ(II.baf2ColLasers).forEach(((II, JI) => {
        II && (pI++, rI += iI[JI] ? 0 : 1)
      })), rI > 0 ? {
        key: `${Pw}colSubSome`,
        params: {
          blocked: String(rI),
          lasers: String(pI)
        }
      } : JI < 4 ? {
        key: `${Pw}colSubSpots`,
        params: {
          lasers: String(pI),
          spots: String(JI)
        }
      } : {
        key: `${Pw}colSub`,
        params: {
          lasers: String(pI)
        }
      }
    }

    function nw(II) {
      const JI = Kw(II);
      if ("idle" === II.baf2ColRxState && JI) return {
        key: `${Pw}colState_noPowerIdle`
      };
      if (JI) return {
        key: `${Pw}colState_noPowerReactor`,
        keys: {
          state: JI.label
        }
      };
      if ("noInput" !== II.baf2ColState) return {
        key: `${Pw}colState_${II.baf2ColState}`
      };
      const iI = String(Math.max(0, zi.NOVA_SA - II.baf2ColSa)),
        pI = String(Math.max(0, zi.NOVA_GD - II.baf2ColGd));
      return "0" !== iI && "0" !== pI ? {
        key: `${Pw}colState_noInput`,
        params: {
          sa: iI,
          gd: pI
        }
      } : "0" !== iI ? {
        key: `${Pw}colState_noStarAlloy`,
        params: {
          sa: iI
        }
      } : "0" !== pI ? {
        key: `${Pw}colState_noGlowDust`,
        params: {
          gd: pI
        }
      } : {
        key: `${Pw}colState_running`
      }
    }

    function Cw(II) {
      return II.baf2ColP < 0 ? `${Pw}colNext` : function(II) {
        const JI = II.baf2ColState;
        return II.baf2ColP >= 0 && ("blocked" === JI || "noLasers" === JI || "noPower" === JI)
      }(II) ? `${Pw}colStalled` : null === Fw(II) ? `${Pw}colMaking` : `${Pw}colNovaIn`
    }

    function Fw(II) {
      if (II.baf2ColP < 0 || II.baf2ColWant <= 0) return null;
      const JI = II.baf2ColFocusPerS * Math.min(1, II.baf2ColDraw / II.baf2ColWant);
      return JI > 0 ? Math.max(0, zi.NOVA_FOCUS - II.baf2ColP) / JI : null
    }

    function Nw(II, JI) {
      const iI = [];
      for (let pI = 1; pI <= 3; pI++) {
        const rI = [II[0], II[1] - pI, II[2]];
        if (!JI(rI)) return iI;
        iI.push(rI)
      }
      return []
    }

    function Aw(II, JI) {
      const iI = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let pI = 0; pI < 4; pI++) {
        const rI = pI,
          mI = wp(II.focus, rI, zi.LASER_D);
        if (II.lasers[pI] || !II.open[pI] || !JI(mI)) continue;
        const EI = [];
        for (let iI = 1; iI < zi.LASER_D; iI++) {
          const pI = wp(II.focus, rI, iI);
          JI(pI) || EI.push(pI)
        }
        iI.supports.push(...Nw(mI, JI)), 0 === EI.length ? iI.free.push(mI) : (iI.blocked.push(mI), iI.gaps.push(...EI))
      }
      return iI
    }
    const Vw = zi.LASER_D - .25,
      bw = 4,
      Ww = 2,
      Gw = 16;
    const jw = {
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
        blendMode: Lg.f.Standard,
        soft: !0
      },
      ow = {
        green: jw,
        pink: {
          ...jw,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function fw(II, JI) {
      const iI = {
        ...JI.params
      };
      for (const [rI, mI] of Object.entries(null !== (pI = JI.keys) && void 0 !== pI ? pI : {})) {
        var pI;
        iI[rI] = II(mI)
      }
      return iI
    }
    const sw = "buildAFactory2Game:",
      tw = 2 * zi.LASER_D + 1,
      Sw = zi.LASER_D;

    function Tw(II) {
      return II(`${sw}colFocusTip`, {
        need: Xw(zi.NOVA_FOCUS)
      })
    }

    function dw(II, JI) {
      return II(JI.key, fw(II, JI))
    }

    function aw(II) {
      const JI = II.getStatus();
      return {
        status: JI,
        entry: JI ? II.entryAtRoot(JI.baf2ColAt) : void 0
      }
    }

    function Ow(II, JI) {
      return {
        left: 100 * (Sw + II) / tw + "%",
        top: 100 * (Sw + JI) / tw + "%"
      }
    }

    function Yw(II) {
      let {
        status: JI,
        entry: iI
      } = II;
      const pI = MJ(JI.baf2ColLasers),
        rI = MJ(JI.baf2ColSpots),
        mI = MJ(JI.baf2ColLive),
        EI = !0 === (null === iI || void 0 === iI ? void 0 : iI.on),
        gI = zi.LASER_D,
        wI = [];
      for (let eI = 0; eI < 4; eI++) {
        const [II, , JI] = gp[eI];
        if (mI[eI]) {
          const iI = 100 * (gI - 1) / tw,
            pI = II + JI > 0 ? 100 * (Sw + 1) / tw : 100 * (Sw - (gI - 1)) / tw,
            rI = 100 * (Sw + .35) / tw,
            mI = 30 / tw,
            MI = 0 !== II ? {
              left: `${pI}%`,
              width: `${iI}%`,
              top: `${rI}%`,
              height: `${mI}%`
            } : {
              top: `${pI}%`,
              height: `${iI}%`,
              left: `${rI}%`,
              width: `${mI}%`
            };
          wI.push((0, xm.jsx)("i", {
            className: kr()("Baf2ColDiagramBeam", {
              Off: !EI
            }),
            style: MI
          }, `beam${eI}`))
        }
        const iI = pI[eI] ? "Baf2ColDiagramLaser" : rI[eI] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        wI.push((0, xm.jsx)("i", {
          className: iI,
          style: Ow(II * gI, JI * gI)
        }, `spot${eI}`))
      }
      for (let eI = 0; eI < 4; eI++) {
        if (pI[eI] || !rI[eI]) continue;
        const [II, , iI] = gp[eI];
        for (const pI of qw(null !== (MI = JI.baf2ColGaps) && void 0 !== MI ? MI : 0, eI)) {
          var MI;
          wI.push((0, xm.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: Ow(II * pI, iI * pI)
          }, `gap${eI},${pI}`))
        }
      }
      for (const [eI, , PI] of null !== (uI = null === iI || void 0 === iI ? void 0 : iI.blockers) && void 0 !== uI ? uI : []) {
        var uI, xI, kI;
        const II = eI - (null !== (xI = null === iI || void 0 === iI ? void 0 : iI.focus[0]) && void 0 !== xI ? xI : 0),
          JI = PI - (null !== (kI = null === iI || void 0 === iI ? void 0 : iI.focus[2]) && void 0 !== kI ? kI : 0);
        wI.push((0, xm.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: Ow(II, JI)
        }, `block${II},${JI}`))
      }
      return (0, xm.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [wI, (0, xm.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function Rw(II) {
      let {
        status: JI
      } = II;
      const {
        t: iI
      } = (0, Lr.D)(), pI = MJ(JI.baf2ColLive).filter(Boolean).length;
      return (0, xm.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, xm.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Tw(iI),
          children: iI(`${sw}colLadder`)
        }), (0, xm.jsx)("ul", {
          children: [1, 2, 3, 4].map((II => (0, xm.jsx)("li", {
            className: kr()({
              On: II === pI
            }),
            children: iI(`${sw}colLadderChip`, {
              lasers: String(II),
              time: Lw(II)
            })
          }, II)))
        })]
      })
    }

    function Qw(II) {
      let {
        item: JI,
        held: iI,
        need: pI,
        cap: rI
      } = II;
      const {
        t: mI
      } = (0, Lr.D)(), EI = Math.min(iI, pI);
      return (0, xm.jsxs)("li", {
        className: kr()("Baf2ColTile", {
          Short: iI < pI
        }),
        children: [(0, xm.jsx)(Uw, {
          item: JI
        }), (0, xm.jsx)("b", {
          className: "Baf2ColTileValue",
          children: mI(`${sw}colOutOf`, {
            amount: String(EI),
            cap: String(pI)
          })
        }), (0, xm.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, xm.jsx)("i", {
            style: {
              width: 100 * EI / pI + "%"
            }
          })
        }), iI > pI && (0, xm.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: mI(`${sw}colIntakeHeld`, {
            amount: String(iI),
            cap: String(rI)
          })
        })]
      })
    }

    function Uw(II) {
      let {
        item: JI
      } = II;
      const {
        t: iI
      } = (0, Lr.D)();
      return (0, xm.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, xm.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, xm.jsx)(Hr.e, {
            itemName: JI,
            amount: 0
          })
        }), (0, xm.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Yr.e)(iI, JI)
        })]
      })
    }

    function lw(II) {
      switch (II.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function vw(II) {
      var JI, iI, rI;
      let {
        store: mI,
        close: EI
      } = II;
      const {
        t: gI
      } = (0, Lr.D)(), wI = ZE(), {
        status: MI,
        entry: uI
      } = function(II) {
        const [JI, iI] = (0, pI.useState)((() => aw(II)));
        return (0, pI.useEffect)((() => (iI(aw(II)), II.subscribe((() => {
          iI(aw(II))
        })))), [II]), JI
      }(mI), [xI, kI] = (0, pI.useState)(null), eI = null === MI || void 0 === MI ? void 0 : MI.baf2ColHold;
      (0, pI.useEffect)((() => {
        kI(null)
      }), [eI]);
      const PI = (0, pI.useRef)({
          p: -1,
          n: 0
        }),
        DI = null !== (JI = null === MI || void 0 === MI ? void 0 : MI.baf2ColP) && void 0 !== JI ? JI : -1;
      DI < PI.current.p && PI.current.n++, PI.current.p = DI;
      const LI = (0, pI.useRef)(null),
        [XI] = (0, pI.useState)((() => {
          return (II = mI.heldAtOpen()) === Jp || II === ip ? {
            key: `${Pw}colBeltItIn`,
            item: II
          } : null;
          var II
        }));
      if (!MI) return null;
      const HI = MI.baf2ColMember,
        qI = MI.baf2ColP >= 0,
        hI = function(II, JI) {
          if (II.baf2ColP >= 0 && II.baf2ColDraw > 0) {
            const JI = II.baf2ColWant > 0 ? Math.min(1, II.baf2ColDraw / II.baf2ColWant) : 0;
            return {
              focus: II.baf2ColFocusPerS * JI,
              draw: II.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === II.baf2ColState && JI && JI.draw > 0 ? {
            ...JI,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(MI, LI.current);
      LI.current = hI.draw > 0 ? hI : null;
      const ZI = "slowed" === MI.baf2ColState || "noPower" === MI.baf2ColState,
        KI = Fw(MI),
        yI = null !== xI && void 0 !== xI ? xI : MI.baf2ColHold,
        cI = function(II) {
          var JI, iI;
          return "idle" === II.baf2ColRxState ? null : null !== (JI = null === (iI = Kw(II)) || void 0 === iI ? void 0 : iI.fix) && void 0 !== JI ? JI : null
        }(MI),
        nI = null === cI && null === XI ? function(II) {
          var JI;
          const iI = II.baf2ColSentTo;
          if (!iI) return null;
          const pI = null !== (JI = II.baf2ColSentHeld) && void 0 !== JI ? JI : null;
          return {
            key: null === pI ? `${Pw}colNovaSentToMachine` : `${Pw}colNovaSentTo`,
            target: iI,
            held: pI
          }
        }(MI) : null,
        CI = qI ? gI(`${sw}colFocusOf`, {
          focus: Xw(MI.baf2ColP),
          need: Xw(zi.NOVA_FOCUS)
        }) : null;
      return (0, xm.jsx)(wE.c, {
        close: EI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, xm.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, xm.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xm.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, xm.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, xm.jsx)(Hr.e, {
                  itemName: Bi,
                  amount: 0
                })
              }), (0, xm.jsxs)("div", {
                children: [(0, xm.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Yr.e)(gI, Bi)
                }), (0, xm.jsx)("p", {
                  children: dw(gI, yw(MI))
                })]
              })]
            }), (0, xm.jsx)(ME.l, {
              onClick: EI
            })]
          }), (0, xm.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, xm.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, xm.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, xm.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: gI(Cw(MI), {
                    time: null === KI ? "" : Mm(gI, KI)
                  })
                }), (0, xm.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, xm.jsx)("i", {
                    style: {
                      width: (qI ? 100 * MI.baf2ColP / zi.NOVA_FOCUS : 0) + "%"
                    }
                  }, PI.current.n)
                }), (0, xm.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, xm.jsxs)("span", {
                    title: Tw(gI),
                    children: [(0, xm.jsx)("b", {
                      children: Xw(hI.focus)
                    }), " ", gI(`${sw}colFocusPerS`)]
                  }), (0, xm.jsxs)("span", {
                    className: kr()("Baf2ColDraw", {
                      Short: ZI
                    }),
                    children: [(0, xm.jsx)(Xr.d, {
                      name: "bolt"
                    }), ZI ? gI(`${sw}colDrawOf`, {
                      draw: Xw(MI.baf2ColDraw),
                      want: Xw(MI.baf2ColWant)
                    }) : gI(`${sw}colPowerPerS`, {
                      rate: Xw(hI.draw)
                    })]
                  }), null !== CI && (0, xm.jsx)("span", {
                    className: "Soft",
                    children: CI
                  })]
                })]
              }), (0, xm.jsx)("p", {
                className: kr()("Baf2ColState", lw(MI)),
                children: dw(gI, nw(MI))
              }), null !== cI && (0, xm.jsx)("p", {
                className: "Baf2ColStateFix",
                children: gI(cI)
              }), null === cI && null !== XI && (0, xm.jsx)("p", {
                className: "Baf2ColStateFix",
                children: gI(XI.key, {
                  item: (0, Yr.e)(gI, XI.item)
                })
              }), nI && (0, xm.jsx)("p", {
                className: "Baf2ColStateFix",
                children: gI(nI.key, {
                  target: (0, Yr.e)(gI, nI.target),
                  amount: String(null !== (iI = nI.held) && void 0 !== iI ? iI : 0)
                })
              }), (0, xm.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, xm.jsx)(Qw, {
                  item: Jp,
                  held: MI.baf2ColSa,
                  need: zi.NOVA_SA,
                  cap: zi.SA_CAP
                }), (0, xm.jsx)(Qw, {
                  item: ip,
                  held: MI.baf2ColGd,
                  need: zi.NOVA_GD,
                  cap: zi.GD_CAP
                }), (0, xm.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, xm.jsx)(Uw, {
                    item: "Nova Matter"
                  }), (0, xm.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: gI(`${sw}colNovaHeld`, {
                      amount: String(MI.baf2ColOut),
                      cap: String(zi.OUT_CAP)
                    })
                  }), HI && (0, xm.jsx)(ME.p, {
                    className: "Baf2ColTake",
                    disabled: 0 === MI.baf2ColOut,
                    onClick: () => {
                      wI.send(xJ, {
                        baf2ColAt: MI.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: gI(`${sw}colTake`)
                  })]
                })]
              }), HI && (0, xm.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": yI,
                className: kr()("Baf2ColHold", {
                  On: yI
                }),
                onClick: II => {
                  II.detail > 0 && II.currentTarget.blur(), kI(!yI), wI.send(xJ, {
                    baf2ColAt: MI.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !yI
                  })
                },
                children: [(0, xm.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, xm.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, xm.jsx)("b", {
                    children: gI(`${sw}colHold`)
                  }), (0, xm.jsx)("span", {
                    children: gI(`${sw}colHoldNote`)
                  })]
                })]
              })]
            }), (0, xm.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, xm.jsx)(Yw, {
                status: MI,
                entry: uI
              }), (0, xm.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Zw(MI.baf2ColLasers, MI.baf2ColSpots, MI.baf2ColLive, hI.beamsOn, null !== (rI = MI.baf2ColGaps) && void 0 !== rI ? rI : 0).map((II => (0, xm.jsxs)("li", {
                  className: II.tone,
                  children: [(0, xm.jsx)("b", {
                    children: dw(gI, II.title)
                  }), null !== II.hint && (0, xm.jsx)("span", {
                    children: dw(gI, II.hint)
                  })]
                }, II.dir)))
              }), (0, xm.jsx)(Rw, {
                status: MI
              })]
            })]
          })]
        })
      })
    }
    const zw = "buildAFactory2Game:",
      Bw = 36e5,
      IM = 864e5;

    function JM(II, JI, iI) {
      return Math.max(0, Math.ceil((II + JI - Math.max(iI, II)) / 1e3))
    }

    function iM(II) {
      return II.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function pM(II) {
      return "Homestead" === II
    }

    function rM(II) {
      return function(II) {
        let JI = 0;
        for (const iI of II) {
          const II = /^Island ([1-9]\d{0,5})$/.exec(iI);
          II && (JI = Math.max(JI, Number(II[1])))
        }
        return `Island ${JI+1}`
      }(II.map((II => II.baf2IslandName)))
    }

    function mM(II, JI) {
      return function(II) {
        return `${zw}islandsBlocked${II[0].toUpperCase()}${II.slice(1)}`
      }("degraded" === II && 0 === JI ? "stuck" : II)
    }

    function EM(II) {
      return II.filter((II => {
        var JI;
        return !II.baf2IslandActive && void 0 === II.baf2IslandUnreadable && void 0 === (null === (JI = II.baf2IslandCoop) || void 0 === JI ? void 0 : JI.baf2CoopState)
      })).length
    }

    function gM(II) {
      return "coopMoving" === II || "coopUnreachable" === II
    }

    function wM(II, JI) {
      const iI = JI > 0;
      return {
        change: null === II && !iI,
        switch: (null === II || "degraded" === II || gM(II)) && !iI,
        rename: "loading" !== II && "degraded" !== II && "stuck" !== II
      }
    }

    function MM(II, JI) {
      return void 0 === II || "corrupt" === II && JI
    }
    const uM = cr.b + 15e3;

    function xM(II, JI, iI) {
      if (null !== II && void 0 !== II && II.untilGone) {
        var pI;
        return !("dismiss" === II.untilGone && void 0 === (null === (pI = JI.baf2IslandCoop) || void 0 === pI ? void 0 : pI.baf2CoopState)) && iI - II.atMs < uM
      }
      return void 0 !== II && iI - II.atMs < cr.b && JI.baf2IslandName === II.from
    }

    function kM(II) {
      return "core" === (null === II || void 0 === II ? void 0 : II.kind) ? II.core : "islands" === (null === II || void 0 === II ? void 0 : II.kind) ? II.backToCore : void 0
    }

    function eM(II) {
      return `\0${II}\0`
    }

    function PM(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pI = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const mI of Object.keys(iI)) pI[mI] = eM(mI);
      let rI = Object.keys(pI).length > 0 ? II(JI, pI) : II(JI);
      for (const [mI, EI] of Object.entries(iI)) rI = rI.split(eM(mI)).join(EI);
      return rI
    }

    function DM(II, JI) {
      return II ? JI ? "enabled" : "disabled" : "hidden"
    }
    const LM = {
      removed: `${zw}islandsCoopRemoved`,
      deleted: `${zw}islandsCoopDeleted`,
      notReady: `${zw}islandsCoopNotReady`,
      gone: `${zw}islandsCoopGone`
    };

    function XM(II) {
      var JI;
      return "member" !== (null === (JI = II.baf2IslandCoop) || void 0 === JI ? void 0 : JI.baf2CoopRole) && "newer" !== II.baf2IslandUnreadable
    }

    function HM(II, JI, iI, pI, rI, mI) {
      const EI = II.baf2IslandActive,
        gI = II.baf2IslandUnreadable,
        wI = II.baf2IslandCoop,
        MI = function(II, JI, iI) {
          return {
            switch: II.switch && void 0 === JI,
            delete: II.change && MM(JI, iI)
          }
        }(JI, gI, pI),
        uI = EI && void 0 !== wI && void 0 === wI.baf2CoopState && "coopUnreachable" === mI,
        xI = {
          switch: DM((!EI || uI) && void 0 === gI, uI || MI.switch),
          switchLabel: uI ? "tryAgain" : "switch",
          rename: DM(!0, JI.rename),
          delete: DM(!EI, MI.delete),
          deleteWaits: !EI && MM(gI, pI),
          people: DM(void 0 !== II.baf2IslandInvitable || rI && EI && void 0 === gI && void 0 === wI, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        kI = !EI && MI.delete;
      if (void 0 === wI) return iI ? {
        ...xI,
        delete: DM(!EI, !1),
        deleteWaits: !1,
        note: kI ? {
          key: `${zw}islandsCoopKeepOwn`
        } : null
      } : xI;
      const eI = wI.baf2CoopState,
        PI = wI.baf2CoopMembers.length > 1,
        DI = {
          ...xI,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== eI && "member" === wI.baf2CoopRole) return {
        ...DI,
        dismiss: DM(!0, JI.rename),
        note: {
          key: LM[eI],
          names: {
            owner: wI.baf2CoopOwner
          }
        }
      };
      if (void 0 !== eI) {
        let II = {
          key: `${zw}islandsCoopOwnLost`
        };
        return kI && PI ? II = {
          key: `${zw}islandsCoopDeleteMembers`
        } : kI && iI && (II = {
          key: `${zw}islandsCoopKeepOwn`
        }), {
          ...DI,
          delete: DM(!EI, MI.delete && !PI && !iI),
          deleteWaits: xI.deleteWaits && !PI && !iI,
          note: II
        }
      }
      if ("member" === wI.baf2CoopRole) return {
        ...xI,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: DM(!0, EI ? JI.switch : JI.rename)
      };
      const LI = wI.baf2CoopManageHere;
      let XI = null;
      var HI;
      LI || EI ? kI && PI ? XI = {
        key: `${zw}islandsCoopDeleteMembers`
      } : kI && iI && (XI = {
        key: `${zw}islandsCoopKeepOwn`
      }) : XI = {
        key: null !== (HI = wI.baf2CoopLeft) && void 0 !== HI && HI.length ? `${zw}islandsCoopManageThereClaim` : `${zw}islandsCoopManageThere`
      };
      return {
        ...xI,
        rename: DM(!0, JI.rename && LI),
        delete: DM(!EI, MI.delete && !PI && !iI),
        deleteWaits: xI.deleteWaits && !PI && !iI,
        people: "enabled",
        peopleLabel: "players",
        unshare: DM(LI && EI && !PI, JI.change),
        remove: LI,
        note: XI
      }
    }

    function qM(II) {
      var JI;
      const iI = II.baf2IslandCoop;
      if ("owner" !== (null === iI || void 0 === iI ? void 0 : iI.baf2CoopRole) || void 0 !== iI.baf2CoopState || null === (JI = iI.baf2CoopLeft) || void 0 === JI || !JI.length) return null;
      const pI = II.baf2IslandActive && iI.baf2CoopManageHere;
      return {
        left: iI.baf2CoopLeft,
        claim: pI,
        goThere: !pI && iI.baf2CoopManageHere
      }
    }

    function hM(II) {
      return II.baf2CoopMembers.length >= II.baf2CoopMax
    }

    function ZM(II, JI, iI) {
      return void 0 !== II && JI < II.answer && iI - II.atMs < cr.b
    }
    const KM = "buildAFactory2Game:";

    function yM(II, JI) {
      return {
        onKeyDown: iI => {
          iI.stopPropagation(), iI.nativeEvent.isComposing || 229 === iI.nativeEvent.keyCode || ("Enter" === iI.key ? (iI.preventDefault(), II()) : "Escape" === iI.key && (iI.preventDefault(), JI()))
        }
      }
    }

    function cM(II) {
      return {
        onKeyDown: JI => {
          "Escape" !== JI.key || JI.nativeEvent.isComposing || (JI.preventDefault(), JI.stopPropagation(), II())
        }
      }
    }

    function nM(II) {
      II.currentTarget.select()
    }

    function CM(II, JI) {
      (0, pI.useEffect)((() => {
        var iI;
        II && (null === (iI = JI.current) || void 0 === iI || iI.scrollIntoView({
          block: "nearest"
        }))
      }), [II, JI])
    }

    function FM(II) {
      const [JI, iI] = (0, pI.useState)(null);
      return (0, pI.useEffect)((() => {
        const JI = document.querySelector(".UiRequests"),
          pI = II.current;
        if (!JI || !pI || "undefined" === typeof ResizeObserver) return;
        const rI = () => {
          const II = JI.getBoundingClientRect(),
            rI = pI.getBoundingClientRect(),
            mI = pI.parentElement,
            EI = mI && parseFloat(getComputedStyle(mI).paddingTop) || 0,
            gI = function(II, JI, iI, pI) {
              if (!II || II.height <= 0 || II.right <= JI.left || II.left >= JI.right) return null;
              const rI = Math.max(pI, II.bottom + 8);
              return {
                marginTop: Math.round(rI - pI),
                maxHeight: Math.max(0, Math.floor(iI - rI - pI))
              }
            }(II, rI, window.innerHeight, EI);
          iI((II => (null === II || void 0 === II ? void 0 : II.marginTop) === (null === gI || void 0 === gI ? void 0 : gI.marginTop) && (null === II || void 0 === II ? void 0 : II.maxHeight) === (null === gI || void 0 === gI ? void 0 : gI.maxHeight) ? II : gI))
        };
        rI();
        const mI = new ResizeObserver(rI);
        return mI.observe(JI), window.addEventListener("resize", rI), () => {
          mI.disconnect(), window.removeEventListener("resize", rI)
        }
      }), [II]), JI
    }

    function NM() {
      (0, pI.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function AM(II) {
      (0, pI.useEffect)((() => {
        var JI;
        null === (JI = II.current) || void 0 === JI || JI.focus()
      }), [II])
    }

    function VM(II) {
      const [JI, iI] = (0, pI.useState)(Date.now);
      return (0, pI.useEffect)((() => {
        const JI = window.setInterval((() => {
          iI(Date.now())
        }), II);
        return () => {
          window.clearInterval(JI)
        }
      }), [II]), JI
    }

    function bM(II) {
      let {
        tier: JI,
        t: iI
      } = II;
      const {
        kind: pI,
        short: rI
      } = LI(JI), mI = eI(JI, PI), EI = iI(`${KM}${mI.key}`, {
        ...mI.params,
        name: iI(`${KM}${XI(JI).nameKey}`)
      });
      return (0, xm.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, xm.jsx)("span", {
          className: kr()("Baf2IslandTierPip", {
            Stage: "tier" !== pI
          }),
          "aria-hidden": "true",
          children: rI
        }), EI]
      })
    }

    function WM(II) {
      let {
        note: JI,
        className: iI,
        t: pI
      } = II;
      return (0, xm.jsx)("p", {
        className: kr()("Baf2IslandNote", iI),
        children: PM(pI, JI.key, JI.names, JI.params)
      })
    }
    const GM = "buildAFactory2Game:";

    function jM(II) {
      let {
        message: JI,
        arrivedAtMs: iI,
        close: rI,
        leave: mI
      } = II;
      const EI = ZE(),
        {
          t: gI
        } = (0, Lr.D)(),
        wI = VM(1e3),
        MI = (0, pI.useRef)(null);
      NM(), (0, pI.useEffect)((() => {
        var II;
        null === (II = MI.current) || void 0 === II || II.focus()
      }), []);
      const uI = JM(iI, JI.baf2TransferInMs, wI),
        xI = iI + JI.baf2TransferInMs - 1e3,
        [kI, eI] = (0, pI.useState)(null);
      (0, pI.useEffect)((() => {
        const II = window.setTimeout((() => {
          eI(xI)
        }), Math.max(0, xI - Date.now()));
        return () => {
          window.clearTimeout(II)
        }
      }), [xI]);
      const PI = kI === xI || wI >= xI,
        DI = JI.baf2TransferIsland,
        LI = JI.baf2TransferOwner;
      return (0, xm.jsx)(wE.c, {
        close: rI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, xm.jsxs)("section", {
          ref: MI,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, xm.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xm.jsxs)("div", {
              children: [(0, xm.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === LI ? PM(gI, `${GM}islandsTransferOwn`, {
                  island: DI
                }) : PM(gI, `${GM}islandsTransfer`, {
                  island: DI,
                  owner: LI
                })
              }), (0, xm.jsx)("p", {
                children: PI ? gI(`${GM}islandsTransferNow`) : gI(`${GM}islandsTransferIn`, {
                  time: Mm(gI, uI)
                })
              })]
            }), (0, xm.jsx)(ME.l, {
              ariaLabel: gI(`${GM}islandsClose`),
              onClick: rI
            })]
          }), !PI && (0, xm.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, xm.jsx)("p", {
              className: "Baf2TransferNote",
              children: gI(`${GM}islandsTransferNote`)
            }), (0, xm.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, xm.jsx)(ME.g, {
                onClick: () => {
                  EI.send(iJ, {
                    baf2CoopAction: "stay"
                  }), mI()
                },
                children: gI(`${GM}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var oM = iI(2002),
      fM = iI(1497),
      sM = iI.n(fM);
    const tM = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const SM = "buildAFactory2Game:",
      TM = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function dM(II, JI, iI) {
      return void 0 === JI ? iI : "string" === typeof JI ? JI : Array.isArray(JI) ? JI.map((JI => "string" === typeof JI ? JI : "translationKey" in JI ? II(JI.translationKey) : "")).join("") : II(JI.translationKey)
    }

    function aM(II) {
      const JI = {};
      for (const [iI, pI] of Object.entries(null !== II && void 0 !== II ? II : {})) JI[iI] = pI < 0 ? wm(pI) : pI.toLocaleString("en-US");
      return JI
    }

    function OM(II, JI) {
      const iI = JI ? "touch" : "mouse";
      return {
        use: II(`${SM}lookUse_${iI}`),
        Use: II(`${SM}lookUseStart_${iI}`)
      }
    }
    const YM = (0, pI.memo)((function(II) {
      let {
        item: JI
      } = II;
      return (0, xm.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, xm.jsx)(Hr.e, {
          itemName: JI,
          amount: 0
        })
      })
    }));

    function RM(II) {
      let {
        label: JI,
        percent: iI,
        progress: pI
      } = II;
      return (0, xm.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, xm.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${JI}: ${pI}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": iI,
          children: (0, xm.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${iI}%`
            }
          })
        }), (0, xm.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: pI
        })]
      })
    }

    function QM(II) {
      let {
        chips: JI
      } = II;
      return (0, xm.jsx)("span", {
        className: "Baf2QuestChips",
        children: JI.map((II => {
          let [JI, iI, pI] = II;
          const rI = iI >= pI;
          return (0, xm.jsxs)("span", {
            className: kr()("Baf2QuestChip", {
              Met: rI
            }),
            children: [(0, xm.jsx)(YM, {
              item: JI
            }), (0, xm.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: rI ? `\u2713${pI}` : `${iI}/${pI}`
            })]
          }, JI)
        }))
      })
    }

    function UM(II, JI) {
      const {
        key: iI,
        params: pI
      } = eI(JI, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return II(`${SM}${iI}`, {
        ...pI,
        name: II(`${SM}${XI(JI).nameKey}`)
      })
    }

    function lM(II) {
      let {
        core: JI,
        t: iI
      } = II;
      const [pI, rI] = JI, mI = rI > 0 ? Math.floor(100 * pI / rI) : 100;
      return (0, xm.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": iI(`${SM}questCoreLabel`, {
          have: String(pI),
          need: String(rI)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": mI,
        children: [(0, xm.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: iI(`${SM}questCore`, {
            percent: String(mI)
          })
        }), (0, xm.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, xm.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${mI}%`
            }
          })
        })]
      })
    }

    function vM(II) {
      let {
        rows: JI,
        t: iI
      } = II;
      const pI = JI.filter((II => II.done)).length;
      return (0, xm.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": iI(`${SM}questStepsProgress`, {
          done: String(pI),
          total: String(JI.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": JI.length,
        "aria-valuenow": pI,
        children: JI.map((II => (0, xm.jsx)("span", {
          className: kr()("Baf2QuestSegment", {
            Done: II.done,
            Current: II.current
          })
        }, II.id)))
      })
    }
    const zM = (0, pI.memo)(Iu, BM);

    function BM(II, JI) {
      const iI = iI => II.view.itemNames[iI] === JI.view.itemNames[iI];
      return II.t === JI.t && II.extra === JI.extra && (null === II.row.item || iI(II.row.item)) && II.row.madeFor.every(iI) && II.row.also.every(iI) && sM()(II.row, JI.row)
    }

    function Iu(II) {
      let {
        row: JI,
        view: iI,
        t: pI,
        extra: rI
      } = II;
      const {
        isTouchScreen: mI
      } = (0, gr.o)(["isTouchScreen"]), EI = JI.item ? function(II, JI, iI) {
        return 1 !== iI && tM.has(II) ? Dr(JI) : null
      }(JI.key, JI.item, JI.total) : null, gI = EI ? pI(EI) : JI.item ? dM(pI, iI.itemNames[JI.item], JI.item) : "", wI = JI.also.map((II => dM(pI, iI.itemNames[II], II))), MI = wI.join(", "), uI = function(II, JI) {
        var iI;
        return JI.length < 2 ? null !== (iI = JI[0]) && void 0 !== iI ? iI : "" : II(`${SM}listAnd`, {
          rest: JI.slice(0, -1).join(II(`${SM}listComma`)),
          last: JI[JI.length - 1]
        })
      }(pI, [gI, ...wI]), xI = pI(`${SM}${JI.key}`, {
        ...OM(pI, mI),
        ...aM(JI.params),
        item: gI,
        also: MI,
        itemList: uI,
        total: String(JI.total)
      }), [kI, ...eI] = xI.split("\n"), PI = JI.total > 1 && !JI.done && !JI.away;
      return (0, xm.jsxs)("li", {
        className: kr()("Baf2QuestStep", {
          Done: JI.done,
          Current: JI.current,
          JustFinished: JI.justFinished,
          Away: JI.away
        }),
        children: [!JI.done && null !== JI.item && (0, xm.jsx)(YM, {
          item: JI.item
        }), (JI.done || null === JI.item) && (0, xm.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: JI.done ? "\u2713" : "\u25cb"
        }), (0, xm.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, xm.jsx)("strong", {
            children: kI
          }), eI.length > 0 && (0, xm.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: eI.join(" ")
          }), !JI.done && JI.madeFor.length > 0 && (0, xm.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: pI("buildAFactory2Game:questRowFor", {
              items: JI.madeFor.map((II => dM(pI, iI.itemNames[II], II))).join(" \u2192 ")
            })
          }), PI && (0, xm.jsx)(RM, {
            label: kI,
            percent: Math.round(100 * JI.amount / JI.total),
            progress: `${JI.amount.toLocaleString("en-US")}/${JI.total.toLocaleString("en-US")}`
          }), !JI.done && !JI.away && JI.chips && JI.chips.length > 0 && (0, xm.jsx)(QM, {
            chips: JI.chips
          }), rI]
        })]
      })
    }
    const Ju = "buildAFactory2Game:",
      iu = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      pu = {
        on: `${Ju}tutorialButtonOn`,
        hud: `${Ju}tutorialButtonHud`,
        off: `${Ju}tutorialButtonOff`
      },
      ru = {
        on: `${Ju}tutorialPickedOn`,
        hud: `${Ju}tutorialPickedHud`,
        off: `${Ju}tutorialPickedOff`
      };
    class mu {
      constructor(II, JI, iI) {
        this.requests = II, this.quests = JI, this.toasts = iI
      }
      next() {
        const II = function(II) {
            return NI[(NI.indexOf(II) + 1) % NI.length]
          }(this.quests.get().tutorial),
          JI = this.quests.setTutorial(II);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: II,
          baf2TutorialSeq: JI
        }), this.toasts.show({
          baf2ToastText: [(0, dI.xd)({
            translationKey: ru[II]
          }, dI.D.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function Eu(II, JI) {
      let [iI, pI] = JI;
      return II(`${SM}${iI}`, aM(pI))
    }

    function gu(II) {
      let [JI, iI] = II;
      return JI + JSON.stringify(iI)
    }

    function wu(II) {
      let {
        goal: JI,
        t: iI
      } = II;
      return JI ? (0, xm.jsx)("span", {
        className: "Baf2BookGoal",
        children: iI(`${SM}${JI}`)
      }) : null
    }

    function Mu(II) {
      let {
        view: JI,
        t: iI
      } = II;
      if (!JI.name) return null;
      const pI = Wr(JI.rows);
      return (0, xm.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, xm.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: iI(`${SM}currentQuest`)
        }), (0, xm.jsx)("strong", {
          className: "Baf2BookTitle",
          children: Eu(iI, JI.name)
        }), (0, xm.jsx)(wu, {
          goal: JI.goal,
          t: iI
        }), pI.length > 1 && (0, xm.jsx)(vM, {
          rows: pI,
          t: iI
        }), (0, xm.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: JI.rows.map((II => (0, xm.jsx)(zM, {
            row: II,
            view: JI,
            t: iI
          }, II.id)))
        }), JI.reward && (0, xm.jsxs)("span", {
          className: "Baf2BookReward",
          children: [iI(`${SM}questReward`), (0, xm.jsx)(YM, {
            item: JI.reward
          }), dM(iI, JI.itemNames[JI.reward], JI.reward)]
        })]
      })
    }

    function uu(II) {
      let {
        quest: JI,
        upcoming: iI,
        t: pI
      } = II;
      return (0, xm.jsxs)("li", {
        className: kr()("Baf2BookQuest", {
          Done: JI[3],
          Upcoming: iI
        }),
        children: [(0, xm.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: JI[3] ? "\u2713" : "\u25cb"
        }), (0, xm.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, xm.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Eu(pI, JI)
          }), (0, xm.jsx)(wu, {
            goal: JI[2],
            t: pI
          })]
        })]
      })
    }

    function xu(II) {
      let {
        done: JI,
        total: iI,
        t: pI
      } = II;
      const rI = iI > 0 ? Math.round(100 * JI / iI) : 0,
        mI = pI(`${SM}questBookChapterProgress`, {
          done: String(JI),
          total: String(iI)
        });
      return (0, xm.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, xm.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": mI,
          "aria-valuemin": 0,
          "aria-valuemax": iI,
          "aria-valuenow": JI,
          children: (0, xm.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${rI}%`
            }
          })
        }), (0, xm.jsx)("span", {
          className: "Baf2BookProgressText",
          children: mI
        })]
      })
    }

    function ku(II) {
      let {
        view: JI,
        tier: iI,
        quests: pI,
        t: rI
      } = II;
      const mI = iI === JI.tier,
        EI = (null !== pI && void 0 !== pI ? pI : []).filter((II => !II[4])),
        gI = (null !== pI && void 0 !== pI ? pI : []).filter((II => II[4])),
        wI = EI.filter((II => II[3])).length,
        MI = mI && JI.name ? gu(JI.name) : null,
        uI = EI.findIndex((II => !II[3] && gu(II) === MI));
      return (0, xm.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, xm.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, xm.jsx)("h3", {
            children: UM(rI, iI)
          }), EI.length > 0 && (0, xm.jsx)(xu, {
            done: wI,
            total: EI.length,
            t: rI
          }), mI && JI.core && (0, xm.jsx)(lM, {
            core: JI.core,
            t: rI
          })]
        }), (0, xm.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === pI && mI && (0, xm.jsx)(Mu, {
            view: JI,
            t: rI
          }), EI.map(((II, iI) => iI === uI ? (0, xm.jsx)(Mu, {
            view: JI,
            t: rI
          }, gu(II)) : (0, xm.jsx)(uu, {
            quest: II,
            upcoming: !II[3],
            t: rI
          }, gu(II))))]
        }), mI && JI.side && (0, xm.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, xm.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: rI(`${SM}questSide`)
          }), (0, xm.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Eu(rI, JI.side.name)
          }), (0, xm.jsx)(wu, {
            goal: JI.side.goal,
            t: rI
          }), (0, xm.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, xm.jsx)(zM, {
              row: JI.side.row,
              view: JI,
              t: rI
            })
          })]
        }), gI.length > 0 && (0, xm.jsxs)(xm.Fragment, {
          children: [(0, xm.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: rI(`${SM}questBookSidesDone`)
          }), (0, xm.jsx)("ol", {
            className: "Baf2BookQuests",
            children: gI.map((II => (0, xm.jsx)(uu, {
              quest: II,
              upcoming: !1,
              t: rI
            }, gu(II))))
          })]
        })]
      })
    }

    function eu(II) {
      var JI, iI, mI;
      let {
        store: EI,
        tutorial: gI,
        close: wI
      } = II;
      const {
        t: MI
      } = (0, Lr.D)(), xI = (0, oM.h)(nr, EI.get()), kI = null !== (JI = xI.tier) && void 0 !== JI ? JI : 1, [eI, PI] = (0, pI.useState)(null), XI = (null === eI || void 0 === eI ? void 0 : eI.at) === kI ? eI.tier : kI, HI = (0, pI.useRef)(null), qI = null !== xI.chapters;
      (0, pI.useEffect)((() => {
        var II;
        HI.current && (HI.current.scrollTop = 0);
        const JI = null === (II = HI.current) || void 0 === II ? void 0 : II.querySelector(".Baf2BookQuest.Current");
        if (HI.current && JI) {
          const II = JI.getBoundingClientRect().bottom - HI.current.getBoundingClientRect().bottom;
          II > 0 && (HI.current.scrollTop += Math.min(II, JI.getBoundingClientRect().top - HI.current.getBoundingClientRect().top))
        }
      }), [XI, qI]);
      const hI = null === (iI = xI.chapters) || void 0 === iI ? void 0 : iI.find((II => {
        let [JI] = II;
        return JI === XI
      }));
      return (0, xm.jsx)(wE.c, {
        close: wI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, xm.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: TM,
          children: [(0, xm.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xm.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: MI(`${SM}questBookTitle`)
            }), (0, xm.jsx)(ME.p, {
              className: "Baf2BookTutorialButton",
              disabled: !xI.tutorialKnown,
              ariaLabel: MI(pu[xI.tutorial]),
              title: MI(pu[xI.tutorial]),
              onClick: () => {
                gI.next()
              },
              children: (0, xm.jsx)(Xr.d, {
                name: iu[xI.tutorial]
              })
            }), (0, xm.jsx)(ME.l, {
              onClick: wI
            })]
          }), (0, xm.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": MI(`${SM}questBookChapters`),
            "data-pad-initial-area": !0,
            children: rI.slice(0, uI()).map(((II, JI) => {
              const iI = JI + 1,
                {
                  kind: pI,
                  short: rI
                } = LI(iI),
                mI = DI(iI, kI),
                EI = mI ? MI(`${SM}coreAtomicHidden`) : UM(MI, iI);
              return (0, xm.jsx)("li", {
                children: (0, xm.jsx)("button", {
                  type: "button",
                  className: kr()({
                    Stage: "tier" !== pI,
                    Atomic: "atomic" === pI,
                    Current: iI === kI,
                    Selected: iI === XI
                  }),
                  disabled: iI > kI,
                  "aria-pressed": iI === XI,
                  "aria-label": EI,
                  title: mI ? void 0 : EI,
                  onClick: () => {
                    PI({
                      tier: iI,
                      at: kI
                    })
                  },
                  children: mI ? "?" : rI
                })
              }, II.nameKey)
            }))
          }), (0, xm.jsxs)("div", {
            ref: HI,
            className: "Baf2BookBody",
            children: [Vr(xI) && XI === kI && (0, xm.jsx)("p", {
              className: "Baf2BookEmpty",
              children: MI(`${SM}questBookAllDone`)
            }), (0, xm.jsx)(ku, {
              view: xI,
              tier: XI,
              quests: null !== (mI = null === hI || void 0 === hI ? void 0 : hI[1]) && void 0 !== mI ? mI : null,
              t: MI
            })]
          })]
        })
      })
    }
    const Pu = "buildAFactory2Game:";

    function Du(II) {
      let {
        tiers: JI,
        from: iI,
        tier: pI,
        shown: rI,
        Le: mI
      } = II;
      const {
        t: EI
      } = (0, Lr.D)(), gI = JI.map(((II, JI) => {
        const gI = iI + JI,
          {
            kind: wI,
            short: MI
          } = LI(gI),
          uI = DI(gI, pI);
        return (0, xm.jsx)("li", {
          children: (0, xm.jsx)("button", {
            type: "button",
            className: kr()({
              Stage: "tier" !== wI,
              Silhouette: uI,
              Reached: gI <= pI,
              Current: gI === pI,
              Next: gI === pI + 1,
              Selected: gI === rI
            }),
            disabled: uI,
            "aria-pressed": gI === rI,
            "aria-label": uI ? EI(`${Pu}coreAtomicHidden`) : void 0,
            title: uI ? void 0 : EI(`${Pu}${II.nameKey}`),
            onClick: () => {
              mI(gI)
            },
            children: uI ? "?" : MI
          })
        }, II.nameKey)
      }));
      return (0, xm.jsx)(xm.Fragment, {
        children: gI
      })
    }

    function Lu(II) {
      let {
        id: JI,
        label: iI,
        tiers: pI,
        from: rI,
        ...mI
      } = II;
      return (0, xm.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, xm.jsx)("span", {
          id: JI,
          className: "Baf2CoreLadderLabel",
          children: iI
        }), (0, xm.jsx)("ol", {
          "aria-labelledby": JI,
          children: (0, xm.jsx)(Du, {
            ...mI,
            tiers: pI,
            from: rI
          })
        })]
      })
    }

    function Xu(II) {
      const {
        t: JI
      } = (0, Lr.D)(), iI = rI.findIndex((II => void 0 !== II.stage)), pI = rI.findIndex((II => void 0 !== II.reactorTier)), mI = iI < 0 ? rI : rI.slice(0, iI), EI = iI < 0 ? [] : rI.slice(iI, pI < 0 ? void 0 : pI), wI = pI < 0 || !gI() ? [] : rI.slice(pI);
      return (0, xm.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, xm.jsx)(Lu, {
          ...II,
          id: "baf2CoreTiersLabel",
          label: JI(`${Pu}coreTiersLabel`),
          tiers: mI,
          from: 1
        }), EI.length > 0 && (0, xm.jsx)(Lu, {
          ...II,
          id: "baf2CoreStagesLabel",
          label: JI(`${Pu}coreStagesLabel`),
          tiers: EI,
          from: iI + 1
        }), wI.length > 0 && (0, xm.jsx)(Lu, {
          ...II,
          id: "baf2CoreAtomicLabel",
          label: JI(`${Pu}coreAtomicLabel`),
          tiers: wI,
          from: pI + 1
        })]
      })
    }
    const Hu = "buildAFactory2Game:";

    function qu(II) {
      let {
        item: JI,
        itemNames: iI,
        children: pI
      } = II;
      return (0, xm.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, xm.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, xm.jsx)(Hr.e, {
            itemName: JI,
            amount: 0
          })
        }), (0, xm.jsx)(qr.c, {
          text: iI[JI]
        }), pI]
      })
    }

    function hu(II) {
      const JI = new Map;
      for (const {
          block: pI
        }
        of II.newDeposits) {
        var iI;
        JI.set(pI, (null !== (iI = JI.get(pI)) && void 0 !== iI ? iI : 0) + 1)
      }
      return [...JI]
    }

    function Zu(II) {
      let {
        value: JI,
        label: iI,
        more: pI
      } = II;
      return (0, xm.jsxs)("li", {
        children: [(0, xm.jsx)("strong", {
          children: JI
        }), (0, xm.jsx)("span", {
          children: iI
        }), pI > 0 && (0, xm.jsxs)("em", {
          children: ["+", pI]
        })]
      })
    }

    function Ku(II) {
      let {
        items: JI,
        itemNames: iI
      } = II;
      const {
        t: rI
      } = (0, Lr.D)(), [mI, EI] = (0, pI.useState)(null), gI = null !== mI && JI.includes(mI) ? mI : null;
      return (0, xm.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, xm.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: rI(`${Hu}coreRewardUnlocks`)
        }), (0, xm.jsx)("ul", {
          children: JI.map((II => (0, xm.jsx)("li", {
            children: (0, xm.jsx)("button", {
              type: "button",
              className: kr()("Baf2PanelIcon", {
                Picked: II === gI
              }),
              title: (0, Yr.e)(rI, II),
              "aria-label": (0, Yr.e)(rI, II),
              "aria-pressed": II === gI,
              onClick: () => {
                EI(II === gI ? null : II)
              },
              children: (0, xm.jsx)(Hr.e, {
                itemName: II,
                amount: 0
              })
            })
          }, II)))
        }), (0, xm.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== gI && (0, xm.jsxs)(xm.Fragment, {
            children: [(0, xm.jsx)(qr.c, {
              text: iI[gI]
            }), " \xb7 ", (0, xm.jsx)(qr.c, {
              text: iI[CI(gI)]
            })]
          }), null === gI && rI(`${Hu}coreRecipeTap`)]
        })]
      })
    }

    function yu(II) {
      var JI, iI;
      let {
        def: pI,
        tier: rI,
        itemNames: mI
      } = II;
      const {
        t: EI
      } = (0, Lr.D)(), gI = rI > 1 ? XI(rI - 1) : void 0, wI = Math.round(2 * pI.islandRadius), MI = gI ? Math.round(2 * gI.islandRadius) : wI, uI = rI >= 3 ? Pp(rI) : null;
      return (0, xm.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, xm.jsxs)("ul", {
          className: kr()("Baf2CoreStats", {
            Four: null !== uI
          }),
          children: [(0, xm.jsx)(Zu, {
            value: `${wI}\xd7${wI}`,
            label: EI(`${Hu}coreStatIsland`),
            more: wI - MI
          }), (0, xm.jsx)(Zu, {
            value: String(pI.machineAllowance),
            label: EI(`${Hu}coreStatMachines`),
            more: pI.machineAllowance - (null !== (JI = null === gI || void 0 === gI ? void 0 : gI.machineAllowance) && void 0 !== JI ? JI : pI.machineAllowance)
          }), (0, xm.jsx)(Zu, {
            value: String(pI.beltAllowance),
            label: EI(`${Hu}coreStatBelts`),
            more: pI.beltAllowance - (null !== (iI = null === gI || void 0 === gI ? void 0 : gI.beltAllowance) && void 0 !== iI ? iI : pI.beltAllowance)
          }), null !== uI && (0, xm.jsx)(Zu, {
            value: String(uI),
            label: EI(`${Hu}coreStatStorage`),
            more: uI - (gI ? Pp(rI - 1) : uI)
          })]
        }), pI.reward && (0, xm.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, xm.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: EI(`${Hu}coreRewardItem`)
          }), (0, xm.jsx)(qu, {
            item: pI.reward,
            itemNames: mI
          })]
        }), pI.newDeposits.length > 0 && (0, xm.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, xm.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: EI(pI.newDeposits.length > 1 ? `${Hu}coreRewardDeposits` : `${Hu}coreRewardDeposit`)
          }), hu(pI).map((II => {
            let [JI, iI] = II;
            return (0, xm.jsx)(qu, {
              item: JI,
              itemNames: mI,
              children: iI > 1 && ` \xd7${iI}`
            }, JI)
          }))]
        }), pI.unlocks.length > 0 && (0, xm.jsx)(Ku, {
          items: pI.unlocks,
          itemNames: mI
        }), (0, xm.jsx)(cu, {
          tier: rI
        })]
      })
    }

    function cu(II) {
      let {
        tier: JI
      } = II;
      const {
        t: iI
      } = (0, Lr.D)(), pI = pr[JI];
      if (!pI) return null;
      const rI = ir(JI, 0, 0).barrierMax !== ir(JI - 1, 0, 0).barrierMax;
      return (0, xm.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, xm.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, xm.jsx)(Hr.e, {
            itemName: rI ? lp.Chestplate : Up,
            amount: 0
          })
        }), iI(`${Hu}gearPerkLine`, {
          perk: iI(`${Hu}${pI}`)
        })]
      })
    }

    function nu(II, JI) {
      return null === II ? JI : II.value
    }

    function Cu(II, JI, iI, pI) {
      return null === II || iI - II.atMs >= pI ? null : Object.is(II.value, JI) ? II.armed ? null : II : II.armed ? II : {
        ...II,
        armed: !0
      }
    }

    function Fu(II, JI) {
      const iI = JI.filter((JI => {
        var iI;
        return !1 !== (null === (iI = II.get(JI)) || void 0 === iI ? void 0 : iI.value)
      }));
      for (const [pI, rI] of II) rI.value && !JI.includes(pI) && iI.push(pI);
      return iI
    }

    function Nu(II, JI) {
      const [iI, rI] = (0, pI.useState)((() => new Map)), mI = () => {
        rI((JI => function(II, JI, iI, pI) {
          var rI;
          let mI = null;
          for (const [EI, gI] of II) {
            const rI = Cu(gI, JI(EI), iI, pI);
            rI !== gI && (mI ??= new Map(II), null === rI ? mI.delete(EI) : mI.set(EI, rI))
          }
          return null !== (rI = mI) && void 0 !== rI ? rI : II
        }(JI, II, Date.now(), cr.b)))
      };
      (0, pI.useEffect)((() => {
        mI()
      }), [JI]), (0, pI.useEffect)((() => {
        if (0 === iI.size) return;
        const II = Math.min(...[...iI.values()].map((II => II.atMs))),
          JI = setTimeout(mI, Math.max(0, II + cr.b - Date.now()) + 1);
        return () => {
          clearTimeout(JI)
        }
      }), [iI, JI]);
      return [iI, (JI, iI) => {
        rI((pI => {
          const rI = new Map(pI);
          return rI.set(JI, function(II, JI, iI) {
            return {
              value: II,
              atMs: iI,
              armed: !Object.is(II, JI)
            }
          }(iI, II(JI), Date.now())), rI
        }))
      }]
    }
    const Au = "buildAFactory2Game:";

    function Vu(II) {
      let {
        message: JI,
        itemNames: iI
      } = II;
      const rI = ZE(),
        {
          t: mI
        } = (0, Lr.D)(),
        [EI, gI] = (0, pI.useState)(!1),
        [wI, MI] = function(II) {
          const [JI, iI] = Nu((JI => II.includes(JI)), II);
          return [Fu(JI, II), iI]
        }(JI.baf2CoreBankPaused),
        uI = new Set(wI),
        xI = [...JI.baf2CoreBanked];
      for (const pI of uI) xI.some((II => {
        let [JI] = II;
        return JI === pI
      })) || xI.push([pI, 0]);
      return 0 === xI.length ? null : (0, xm.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, xm.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": EI,
          onClick: () => {
            gI(!EI)
          },
          children: [(0, xm.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: mI(`${Au}coreBankedLater`)
          }), (0, xm.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: xI.map((II => {
              let [JI, iI] = II;
              const pI = uI.has(JI);
              return (0, xm.jsxs)("span", {
                className: kr()({
                  Paused: pI
                }),
                title: pI ? mI(`${Au}coreBankPausedTag`) : void 0,
                children: [(0, xm.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, xm.jsx)(Hr.e, {
                    itemName: JI,
                    amount: 0
                  })
                }), iI, pI && (0, xm.jsx)(Xr.d, {
                  name: "pause"
                })]
              }, JI)
            }))
          }), (0, xm.jsx)(Xr.d, {
            name: EI ? "angle-up" : "angle-down"
          })]
        }), EI && (0, xm.jsxs)(xm.Fragment, {
          children: [(0, xm.jsx)("ul", {
            children: xI.map((II => {
              let [JI, pI] = II;
              const EI = uI.has(JI);
              return (0, xm.jsxs)("li", {
                children: [(0, xm.jsxs)(qu, {
                  item: JI,
                  itemNames: iI,
                  children: [(0, xm.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: pI
                  }), EI && (0, xm.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: mI(`${Au}coreBankPausedTag`)
                  })]
                }), (0, xm.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, xm.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === pI,
                    onClick: () => {
                      rI.send(qI, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: JI,
                        baf2CoreAmount: pI
                      })
                    },
                    children: mI(`${Au}coreTake`)
                  }), (0, xm.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      rI.send(qI, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: JI
                      }), MI(JI, !EI)
                    },
                    children: mI(EI ? `${Au}coreBankResume` : `${Au}coreBankStop`)
                  })]
                })]
              }, JI)
            }))
          }), (0, xm.jsx)("p", {
            className: "Baf2CoreHint",
            children: mI(`${Au}coreBankNote`)
          })]
        })]
      })
    }
    const bu = "buildAFactory2Game:";

    function Wu(II) {
      const JI = Math.max(0, Math.floor(II));
      return `${Math.floor(JI/60)}:${String(JI%60).padStart(2,"0")}`
    }

    function Gu(II) {
      let {
        item: JI
      } = II;
      return (0, xm.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, xm.jsx)(Hr.e, {
          itemName: JI,
          amount: 0
        })
      })
    }

    function ju() {
      return (0, xm.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, xm.jsx)(Xr.d, {
          name: "bolt"
        })
      })
    }

    function ou(II) {
      let {
        charge: JI,
        hint: iI,
        itemNames: pI
      } = II;
      const rI = ZE(),
        {
          t: mI
        } = (0, Lr.D)(),
        [EI, gI, wI, MI, uI, xI, kI] = JI,
        [eI, PI] = function(II) {
          var JI;
          const [iI, pI] = Nu((() => II), II);
          return [nu(null !== (JI = iI.get("")) && void 0 !== JI ? JI : null, II), II => {
            pI("", II)
          }]
        }(kI),
        DI = eI === kI ? xI : !eI,
        LI = MI >= uI,
        XI = EI.find((II => {
          let [, JI, iI] = II;
          return iI < .9 * JI
        }));
      let HI = `${bu}coreChargeWaiting`,
        hI = {};
      return LI ? HI = `${bu}coreChargeDone` : eI ? HI = `${bu}coreChargeStopped` : DI && iI ? (HI = `${bu}${iI[0]}`, hI = {
        item: (0, Yr.e)(mI, iI[1])
      }) : DI && XI ? (HI = `${bu}coreChargeShort`, hI = {
        item: (0, Yr.e)(mI, XI[0])
      }) : DI && gI > 0 && !wI ? HI = `${bu}coreChargePower` : DI && (HI = `${bu}coreChargeRunning`), (0, xm.jsxs)("div", {
        className: kr()("Baf2CoreCharge", {
          Waiting: !DI && !LI,
          Done: LI
        }),
        children: [(0, xm.jsxs)("h4", {
          children: [mI(`${bu}coreChargeTitle`), (0, xm.jsx)("span", {
            children: mI(`${bu}coreChargeProgress`, {
              done: Wu(MI),
              need: Wu(uI)
            })
          })]
        }), (0, xm.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, xm.jsx)("div", {
            style: {
              width: 100 * Math.min(MI, uI) / uI + "%"
            }
          })
        }), (0, xm.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [EI.map((II => {
            var JI;
            let [iI, rI, EI] = II;
            const gI = EI >= .9 * rI;
            return (0, xm.jsxs)("li", {
              className: kr()({
                Done: gI,
                Short: DI && !gI
              }),
              children: [(0, xm.jsx)(Gu, {
                item: iI
              }), (0, xm.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, xm.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, xm.jsx)(qr.c, {
                    text: null !== (JI = pI[iI]) && void 0 !== JI ? JI : iI
                  }), (0, xm.jsx)("span", {
                    children: mI(`${bu}coreChargeItem`, {
                      now: String(EI),
                      need: String(rI)
                    })
                  })]
                }), (0, xm.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, xm.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*EI/rI)}%`
                    }
                  })
                })]
              })]
            }, iI)
          })), gI > 0 && (0, xm.jsxs)("li", {
            className: kr()("Baf2CoreChargePower", {
              Short: DI && !wI
            }),
            children: [(0, xm.jsx)(ju, {}), (0, xm.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, xm.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, xm.jsx)("span", {
                  children: mI(`${bu}coreChargePowerRow`, {
                    power: rJ(gI)
                  })
                })
              })
            })]
          })]
        }), (0, xm.jsx)("p", {
          className: "Baf2CoreHint",
          children: mI(HI, hI)
        }), !LI && (DI || eI) && (0, xm.jsx)("button", {
          type: "button",
          className: kr()("Baf2CoreChargeToggle", {
            Stopped: eI
          }),
          onClick: () => {
            rI.send(qI, {
              baf2CoreAction: "chargePause"
            }), PI(!eI)
          },
          children: mI(eI ? `${bu}coreChargeRestart` : `${bu}coreChargeStop`)
        })]
      })
    }

    function fu(II) {
      let {
        charge: JI,
        reached: iI,
        itemNames: pI
      } = II;
      const {
        t: rI
      } = (0, Lr.D)();
      return (0, xm.jsxs)("div", {
        className: kr()("Baf2CoreCharge", {
          Done: iI
        }),
        children: [(0, xm.jsxs)("h4", {
          children: [rI(`${bu}coreChargeTitle`), (0, xm.jsx)("span", {
            children: rI(`${bu}coreChargeSpecTime`, {
              time: Wu(JI.seconds)
            })
          })]
        }), (0, xm.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [JI.items.map((II => {
            var JI;
            let {
              item: mI,
              amount: EI
            } = II;
            return (0, xm.jsxs)("li", {
              className: kr()({
                Done: iI
              }),
              children: [(0, xm.jsx)(Gu, {
                item: mI
              }), (0, xm.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, xm.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, xm.jsx)(qr.c, {
                    text: null !== (JI = pI[mI]) && void 0 !== JI ? JI : mI
                  }), (0, xm.jsx)("span", {
                    children: rI(`${bu}coreChargeSpecItem`, {
                      need: String(EI)
                    })
                  })]
                })
              })]
            }, mI)
          })), JI.powerPerS > 0 && (0, xm.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, xm.jsx)(ju, {}), (0, xm.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, xm.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, xm.jsx)("span", {
                  children: rI(`${bu}coreChargePowerRow`, {
                    power: rJ(JI.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const su = "buildAFactory2Game:";

    function tu(II) {
      let {
        def: JI,
        reached: iI,
        banked: pI,
        itemNames: rI
      } = II;
      const {
        t: mI
      } = (0, Lr.D)();
      return (0, xm.jsx)("ul", {
        className: "Baf2CoreCost",
        children: JI.cost.map((II => {
          let {
            item: JI,
            amount: EI
          } = II;
          const gI = iI ? 0 : pI(JI);
          return (0, xm.jsx)("li", {
            children: (0, xm.jsx)(qu, {
              item: JI,
              itemNames: rI,
              children: (0, xm.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: gI > 0 ? mI(`${su}coreBankedFor`, {
                  amount: String(gI),
                  total: String(EI)
                }) : `\xd7${EI}`
              })
            })
          }, JI)
        }))
      })
    }

    function Su(II, JI) {
      if (JI >= uI()) return II(`${su}coreMaxTier`);
      const iI = MI[JI + 1];
      return iI && !iI.startsWith("upgradeCore") ? II(`${su}coreGateQuest`, {
        quest: II(`${su}quest_${iI}`)
      }) : II(`${su}coreGateClosed`)
    }

    function Tu() {
      const {
        t: II
      } = (0, Lr.D)(), JI = ZE(), iI = (0, pI.useRef)(null), rI = (0, pI.useRef)(Date.now());
      return CM(!0, iI), (0, xm.jsx)("div", {
        ref: iI,
        className: "Baf2CoreGrow",
        children: (0, xm.jsx)(ME.p, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - rI.current >= 600 && JI.send(qI, {
              baf2CoreAction: "submit"
            })
          },
          children: II(`${su}coreGrow`)
        })
      })
    }

    function du(II) {
      let {
        message: JI,
        itemNames: iI,
        next: pI
      } = II;
      const rI = ZE(),
        {
          t: mI
        } = (0, Lr.D)(),
        EI = JI.baf2CoreTier,
        gI = JI.baf2CoreReady,
        wI = JI.baf2CoreNeeds.filter((II => {
          let [, JI, iI, pI] = II;
          return pI > 0 && JI < iI
        })),
        MI = JI.baf2CoreNeeds.every((II => {
          let [, JI, iI] = II;
          return JI >= iI
        })),
        uI = JI.baf2CoreKeep;
      return (0, xm.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, xm.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [gI && (0, xm.jsx)(Tu, {}), (0, xm.jsx)("h3", {
            children: mI(`${su}coreBring`)
          }), (0, xm.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: JI.baf2CoreNeeds.map((II => {
              let [JI, pI, EI, gI] = II;
              return (0, xm.jsxs)("li", {
                className: kr()({
                  Done: pI >= EI
                }),
                children: [(0, xm.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, xm.jsx)(Hr.e, {
                    itemName: JI,
                    amount: 0
                  })
                }), (0, xm.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, xm.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, xm.jsx)(qr.c, {
                      text: iI[JI]
                    }), (0, xm.jsxs)("span", {
                      children: [pI, "/", EI]
                    })]
                  }), (0, xm.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, xm.jsx)("div", {
                      style: {
                        width: 100 * pI / EI + "%"
                      }
                    }), gI > 0 && (0, xm.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * gI / EI + "%"
                      }
                    })]
                  })]
                }), gI > 0 && pI < EI && (0, xm.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    rI.send(qI, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: JI
                    })
                  },
                  children: mI(`${su}coreDeposit`, {
                    amount: String(gI)
                  })
                })]
              }, JI)
            }))
          }), JI.baf2CoreCharge && (0, xm.jsx)(ou, {
            charge: JI.baf2CoreCharge,
            hint: JI.baf2CoreChargeHint,
            itemNames: iI
          }), !gI && wI.length > 1 && (0, xm.jsx)(ME.p, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              rI.send(qI, {
                baf2CoreAction: "submit"
              })
            },
            children: mI(`${su}coreHandOver`)
          }), !gI && void 0 !== uI && (0, xm.jsx)("p", {
            className: "Baf2CoreHint",
            children: mI(`${su}coreKeepRest`, {
              item: (0, Yr.e)(mI, uI)
            })
          }), !gI && !MI && 0 === wI.length && void 0 === uI && (0, xm.jsx)("p", {
            className: "Baf2CoreHint",
            children: mI(`${su}coreNothingHeld`)
          }), (0, xm.jsx)(Vu, {
            message: JI,
            itemNames: iI
          })]
        }), (0, xm.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, xm.jsx)("h3", {
            children: mI(`${su}coreRewards`)
          }), (0, xm.jsx)(yu, {
            def: pI,
            tier: EI + 1,
            itemNames: iI
          })]
        })]
      })
    }

    function au(II) {
      let {
        message: JI,
        itemNames: iI,
        shown: pI
      } = II;
      const {
        t: rI
      } = (0, Lr.D)(), mI = JI.baf2CoreTier, EI = XI(pI), gI = pI <= mI, wI = new Map(JI.baf2CoreBanked), MI = !HI(mI, hI(JI)) && pI === mI;
      return (0, xm.jsxs)("div", {
        className: kr()("Baf2CoreBody", {
          Locked: !gI
        }),
        children: [(0, xm.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, xm.jsx)("h3", {
            children: rI(gI ? `${su}coreItTook` : `${su}coreItNeeds`)
          }), 0 === EI.cost.length && (0, xm.jsx)("p", {
            className: "Baf2CoreHint",
            children: rI(`${su}coreTierStart`)
          }), EI.cost.length > 0 && (0, xm.jsx)(tu, {
            def: EI,
            reached: gI,
            banked: II => {
              var JI;
              return function(II, JI, iI, pI) {
                let rI = II;
                for (let EI = JI + 2; EI <= iI; EI++) {
                  var mI;
                  const II = XI(EI).cost.find((II => II.item === pI)),
                    JI = Math.min(rI, null !== (mI = null === II || void 0 === II ? void 0 : II.amount) && void 0 !== mI ? mI : 0);
                  if (EI === iI) return JI;
                  rI -= JI
                }
                return 0
              }(null !== (JI = wI.get(II)) && void 0 !== JI ? JI : 0, mI, pI, II)
            },
            itemNames: iI
          }), EI.charge && (0, xm.jsx)(fu, {
            charge: EI.charge,
            reached: gI,
            itemNames: iI
          }), MI && (0, xm.jsxs)(xm.Fragment, {
            children: [(0, xm.jsx)("p", {
              className: "Baf2CoreHint",
              children: Su(rI, mI)
            }), (0, xm.jsx)(Vu, {
              message: JI,
              itemNames: iI
            })]
          })]
        }), (0, xm.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, xm.jsx)("h3", {
            children: rI(gI ? `${su}coreGave` : `${su}coreLockedRewards`)
          }), (0, xm.jsx)(yu, {
            def: EI,
            tier: pI,
            itemNames: iI
          })]
        })]
      })
    }

    function Ou(II, JI) {
      const {
        key: iI,
        params: pI
      } = eI(JI - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return II(`${su}${iI}`, pI)
    }
    const Yu = "buildAFactory2Game:",
      Ru = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Qu = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function Uu(II) {
      let {
        view: JI,
        close: iI,
        askIslands: rI
      } = II;
      const {
        t: mI
      } = (0, Lr.D)(), [EI, gI] = (0, pI.useState)(!1);
      (0, pI.useEffect)((() => {
        if (!EI) return;
        const II = window.setTimeout((() => {
          gI(!1)
        }), cr.b);
        return () => {
          window.clearTimeout(II)
        }
      }), [EI]);
      const {
        message: wI,
        itemNames: MI
      } = JI, uI = wI.baf2CoreTier, xI = XI(uI), kI = HI(uI, hI(wI)), [DI, LI] = wI.baf2CoreMachines, [qI, ZI] = wI.baf2CoreBelts, KI = wI.baf2CoreStorage, yI = wI.baf2CoreReady, [cI, nI] = (0, pI.useState)(null), CI = (null === cI || void 0 === cI ? void 0 : cI.at) === uI && cI.ready === yI ? cI.tier : kI ? uI + 1 : uI;
      let FI = "coreTierLocked";
      CI <= uI ? FI = "coreTierReached" : CI === uI + 1 && (FI = "coreTierNext");
      const NI = mI(`${Yu}${XI(CI).nameKey}`),
        AI = CI === uI + 1 ? kI : null,
        VI = eI(CI, {
          tier: FI,
          stage: Ru[FI],
          atomic: Qu[FI]
        }),
        bI = mI(`${Yu}${VI.key}`, {
          ...VI.params,
          name: NI
        }),
        WI = eI(uI, PI),
        GI = mI(`${Yu}${WI.key}`, {
          ...WI.params,
          name: mI(`${Yu}${xI.nameKey}`)
        });
      return (0, xm.jsx)(wE.c, {
        close: iI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, xm.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, xm.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xm.jsxs)("div", {
              children: [(0, xm.jsx)("h2", {
                id: "baf2CoreTitle",
                children: mI(`${Yu}coreTitle`)
              }), void 0 !== wI.baf2CoreIslandName && (0, xm.jsx)("p", {
                className: "Baf2CoreIsland",
                children: wI.baf2CoreIslandName
              }), (0, xm.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, xm.jsx)("span", {
                  children: GI
                }), (0, xm.jsx)("span", {
                  className: kr()({
                    Full: DI >= LI
                  }),
                  children: mI(`${Yu}coreMachineCount`, {
                    amount: String(DI),
                    total: String(LI)
                  })
                }), (0, xm.jsx)("span", {
                  className: kr()({
                    Full: qI >= ZI
                  }),
                  children: mI(`${Yu}coreBeltCount`, {
                    amount: String(qI),
                    total: String(ZI)
                  })
                }), void 0 !== KI && (0, xm.jsx)("span", {
                  className: kr()({
                    Full: KI[0] >= KI[1]
                  }),
                  children: mI(`${Yu}coreStorageCount`, {
                    amount: String(KI[0]),
                    total: String(KI[1])
                  })
                })]
              })]
            }), (0, xm.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [wI.baf2CoreIslands && (0, xm.jsx)(ME.g, {
                className: "Baf2CoreIslandsButton",
                disabled: EI,
                onClick: () => {
                  gI(!0), rI()
                },
                children: mI(`${Yu}islandsOpenButton`)
              }), (0, xm.jsx)(ME.l, {
                onClick: iI
              })]
            })]
          }), (0, xm.jsx)(Xu, {
            tier: uI,
            shown: CI,
            Le: II => {
              nI({
                tier: II,
                at: uI,
                ready: yI
              })
            }
          }), (0, xm.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [bI, CI > uI + 1 && (0, xm.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: Ou(mI, CI)
            })]
          }), 6 === CI && CI > uI && (0, xm.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: mI(`${Yu}coreStagesNote`)
          }), 11 === CI && CI > uI && (0, xm.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: mI(`${Yu}coreAtomicNote`)
          }), AI && (0, xm.jsx)(du, {
            message: wI,
            itemNames: MI,
            next: AI
          }), !AI && (0, xm.jsx)(au, {
            message: wI,
            itemNames: MI,
            shown: CI
          })]
        })
      })
    }
    const lu = {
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
    const vu = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: lr,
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

    function zu(II) {
      return II.baf2DropCometOreOnly ? "dropCometOre" : II.baf2DropCometIsotope ? "seed" === II.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Bu(II) {
      let {
        message: JI,
        quests: iI,
        close: rI,
        leave: mI
      } = II;
      const EI = ZE(),
        {
          t: gI
        } = (0, Lr.D)(),
        wI = (0, oM.h)(nr, iI.get()),
        MI = function(II) {
          var JI;
          if (!AI(II.tutorial)) return null;
          const iI = II.rows.find((II => II.current)),
            pI = iI ? lu[iI.key] : void 0;
          return null !== (JI = null !== pI && void 0 !== pI ? pI : II.side ? lu[II.side.row.key] : void 0) && void 0 !== JI ? JI : null
        }(wI),
        uI = null === wI.tier || Br(wI.tier),
        xI = uI ? vu : vu.filter((II => {
          let {
            item: JI
          } = II;
          return JI !== lr
        })),
        [kI, eI] = (0, pI.useState)(null),
        PI = null !== kI && void 0 !== kI ? kI : !JI.baf2DropFoundSalvage && uI,
        DI = JI.baf2DropRuinDistance,
        LI = JI.baf2DropComet,
        XI = JI.baf2DropOldWorks,
        HI = JI.baf2DropGrove,
        qI = function(II) {
          return 2 + Number(void 0 !== II.baf2DropComet) + Number(!!II.baf2DropOwedComet || void 0 !== II.baf2DropOwedWaitMinutes) + Number(void 0 !== II.baf2DropDigDistance) + Number(void 0 !== II.baf2DropOldWorks) + Number(void 0 !== II.baf2DropGrove)
        }(JI),
        hI = II => {
          EI.send("baf2Drop", {
            baf2DropTo: II
          }), mI()
        };
      let ZI = gI("buildAFactory2Game:dropRuinNone");
      if (null !== DI) {
        let II = JI.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        JI.baf2DropRuinOldWorks && (II = "dropRuinOldWorks");
        const iI = void 0 === JI.baf2DropRuinCluster ? gI("buildAFactory2Game:dropRuinOpen") : gI("buildAFactory2Game:dropRuinCluster", {
          count: String(JI.baf2DropRuinCluster)
        });
        ZI = `${gI(`buildAFactory2Game:${II}`,{distance:String(DI)})} ${iI}`
      }
      let KI = gI("buildAFactory2Game:dropBelowDescription");
      void 0 !== JI.baf2DropBelowLook && (KI = gI("buildAFactory2Game:dropBelowLook", {
        look: gI(JI.baf2DropBelowLook)
      }));
      const yI = "buildAFactory2Game:wildsRegion_survivorGrove" === JI.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        cI = Mm(gI, 60 * function(II) {
          const [JI, iI] = (0, pI.useState)((() => Date.now())), [rI, mI] = (0, pI.useState)(JI);
          return (0, pI.useEffect)((() => {
            const II = Date.now();
            iI(II), mI(II)
          }), [II]), (0, pI.useEffect)((() => {
            const II = window.setInterval((() => {
              mI(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(II)
            }
          }), []), Math.max(1, II.baf2DropRenewMinutes - Math.floor((rI - JI) / 6e4))
        }(JI)),
        nI = function(II, JI, iI) {
          return "ruin" === II && !iI || "owed" === II && !JI.baf2DropOwedComet ? null : II
        }(MI, JI, null !== DI),
        CI = function(II) {
          for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
          return kr()("Baf2DropTile", ...iI, {
            Wanted: nI === II
          })
        };
      return (0, xm.jsx)(wE.c, {
        close: rI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, xm.jsxs)("section", {
          className: kr()("Baf2Panel Baf2DropMap", {
            Many: qI >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, xm.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xm.jsxs)("div", {
              children: [(0, xm.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: gI("buildAFactory2Game:dropMapTitle")
              }), (0, xm.jsx)("p", {
                children: gI("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, xm.jsx)(ME.l, {
              onClick: rI
            })]
          }), (0, xm.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== LI && (0, xm.jsxs)(ME.H, {
              className: CI("comet", "Baf2DropComet"),
              onClick: () => {
                hI("comet")
              },
              children: [(0, xm.jsx)("strong", {
                children: gI("buildAFactory2Game:dropComet")
              }), (0, xm.jsx)("span", {
                children: gI(`buildAFactory2Game:${zu(JI)}`, {
                  distance: String(LI)
                })
              })]
            }), JI.baf2DropOwedComet && (0, xm.jsxs)(ME.H, {
              className: CI("owed", "Baf2DropComet"),
              onClick: () => {
                hI("owed")
              },
              children: [(0, xm.jsx)("strong", {
                children: gI("buildAFactory2Game:dropOwedComet")
              }), (0, xm.jsx)("span", {
                children: JI.baf2DropOwedIsotope ? gI("buildAFactory2Game:dropOwedIsotopeDescription") : gI("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== JI.baf2DropOwedWaitMinutes && (0, xm.jsxs)(ME.H, {
              className: CI("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, xm.jsx)("strong", {
                children: gI("buildAFactory2Game:dropOwedComet")
              }), (0, xm.jsx)("span", {
                children: gI("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(JI.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, xm.jsxs)(ME.g, {
              className: CI("below"),
              onClick: () => {
                hI("below")
              },
              children: [(0, xm.jsx)("strong", {
                children: gI("buildAFactory2Game:dropBelow")
              }), (0, xm.jsx)("span", {
                children: KI
              })]
            }), void 0 !== JI.baf2DropDigDistance && (0, xm.jsxs)(ME.u, {
              className: CI("dig"),
              onClick: () => {
                hI("dig")
              },
              children: [(0, xm.jsx)("strong", {
                children: gI("buildAFactory2Game:dropDig")
              }), (0, xm.jsx)("span", {
                children: gI("buildAFactory2Game:dropDigDescription", {
                  distance: String(JI.baf2DropDigDistance),
                  y: wm(JI.baf2DropDigY)
                })
              })]
            }), void 0 !== HI && (0, xm.jsxs)(ME.u, {
              className: CI("grove", "Baf2DropGrove"),
              onClick: () => {
                hI("grove")
              },
              children: [(0, xm.jsx)("strong", {
                children: gI("buildAFactory2Game:dropGrove")
              }), (0, xm.jsx)("span", {
                children: gI(`buildAFactory2Game:${yI}`, {
                  distance: String(HI)
                })
              })]
            }), (0, xm.jsxs)(ME.p, {
              className: CI("ruin"),
              disabled: null === DI,
              onClick: () => {
                hI("ruin")
              },
              children: [(0, xm.jsx)("strong", {
                children: gI("buildAFactory2Game:dropRuin")
              }), (0, xm.jsx)("span", {
                children: ZI
              })]
            }), void 0 !== XI && (0, xm.jsxs)(ME.Q, {
              className: CI("works"),
              onClick: () => {
                hI("works")
              },
              children: [(0, xm.jsx)("strong", {
                children: gI("buildAFactory2Game:dropOldWorks")
              }), (0, xm.jsx)("span", {
                children: gI("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(XI)
                })
              })]
            })]
          }), (0, xm.jsx)("p", {
            className: "Baf2DropRenew",
            children: gI("buildAFactory2Game:dropRenew", {
              time: cI
            })
          }), (0, xm.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: PI,
            onToggle: II => {
              II.currentTarget.open !== PI && eI(II.currentTarget.open)
            },
            children: [(0, xm.jsx)("summary", {
              children: gI("buildAFactory2Game:dropSalvageWhat")
            }), (0, xm.jsx)("p", {
              children: gI("buildAFactory2Game:dropSalvageIntro")
            }), (0, xm.jsx)("ul", {
              children: xI.map((II => {
                let {
                  item: JI,
                  nameKey: iI,
                  useKey: pI,
                  params: rI
                } = II;
                return (0, xm.jsxs)("li", {
                  children: [(0, xm.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, xm.jsx)(Hr.e, {
                      itemName: JI,
                      amount: 0
                    })
                  }), (0, xm.jsxs)("span", {
                    children: [(0, xm.jsx)("strong", {
                      children: gI(iI)
                    }), ": ", gI(pI, rI)]
                  })]
                }, JI)
              }))
            })]
          })]
        })
      })
    }
    const Ix = "buildAFactory2Game:";

    function Jx(II, JI) {
      return II.sendIslandEdit(iJ, {
        baf2CoopAction: "leave",
        baf2IslandId: JI.baf2IslandId
      })
    }

    function ix(II) {
      let {
        card: JI,
        canRename: iI,
        done: rI,
        t: mI
      } = II;
      const EI = ZE(),
        [gI, wI] = (0, pI.useState)(JI.baf2IslandName),
        MI = iM(gI),
        uI = "" === MI || pM(MI),
        xI = () => {
          !uI && iI && (MI !== JI.baf2IslandName ? rI(EI.sendIslandEdit(JJ, {
            baf2IslandsAction: "rename",
            baf2IslandId: JI.baf2IslandId,
            baf2IslandName: MI
          })) : rI(null))
        },
        kI = () => {
          rI(null)
        };
      return (0, xm.jsxs)("div", {
        className: "Baf2IslandForm",
        ...cM(kI),
        children: [(0, xm.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [mI(`${Ix}islandsRenameLabel`), (0, xm.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: gI,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: nM,
            onChange: II => {
              wI(II.target.value)
            },
            ...yM(xI, kI)
          })]
        }), "" === MI && (0, xm.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: mI(`${Ix}islandsRenameEmpty`)
        }), pM(MI) && (0, xm.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: mI(`${Ix}islandsNameReserved`)
        }), (0, xm.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, xm.jsx)(ME.u, {
            disabled: uI || !iI,
            onClick: xI,
            children: mI(`${Ix}islandsRenameSave`)
          }), (0, xm.jsx)(ME.g, {
            onClick: kI,
            children: mI(`${Ix}islandsCancel`)
          })]
        })]
      })
    }

    function px(II) {
      let {
        card: JI,
        canDelete: iI,
        done: rI,
        t: mI
      } = II;
      const EI = ZE(),
        [gI, wI] = (0, pI.useState)(""),
        MI = function(II, JI) {
          return iM(II).toLowerCase() === iM(JI).toLowerCase()
        }(gI, JI.baf2IslandName),
        uI = () => {
          MI && iI && rI(EI.sendIslandEdit(JJ, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: JI.baf2IslandId
          }))
        },
        xI = () => {
          rI(null)
        },
        kI = eM("name"),
        [eI, PI = ""] = mI(`${Ix}islandsDeleteConfirm`, {
          name: kI
        }).split(kI);
      return (0, xm.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...cM(xI),
        children: [(0, xm.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, xm.jsxs)("span", {
            children: [eI, (0, xm.jsx)("strong", {
              children: JI.baf2IslandName
            }), PI]
          }), (0, xm.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: gI,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: nM,
            onChange: II => {
              wI(II.target.value)
            },
            ...yM(uI, xI)
          })]
        }), qM(JI) && (0, xm.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: mI(`${Ix}islandsDeleteLeftBack`)
        }), (0, xm.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, xm.jsx)(ME.Q, {
            disabled: !MI || !iI,
            onClick: uI,
            children: mI(`${Ix}islandsDeleteForGood`)
          }), (0, xm.jsx)(ME.g, {
            onClick: xI,
            children: mI(`${Ix}islandsCancel`)
          })]
        })]
      })
    }

    function rx(II) {
      let {
        members: JI,
        t: iI
      } = II;
      const pI = JI.length;
      return (0, xm.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, xm.jsxs)("span", {
          children: [1 === pI ? iI(`${Ix}islandsPlayersOne`) : iI(`${Ix}islandsPlayers`, {
            count: String(pI)
          }), " "]
        }), JI.map(((II, JI) => (0, xm.jsxs)("span", {
          className: kr()("Baf2IslandMember", {
            Here: II.baf2MemberHere
          }),
          title: II.baf2MemberHere ? iI(`${Ix}islandsPlayerHere`) : void 0,
          children: [II.baf2MemberName, JI < pI - 1 ? ", " : ""]
        }, II.baf2MemberKey)))]
      })
    }

    function mx(II) {
      let {
        card: JI,
        answered: iI,
        nowMs: rI,
        t: mI
      } = II;
      const EI = ZE(),
        [gI, wI] = (0, pI.useState)(new Map),
        MI = qM(JI);
      if (!MI) return null;
      return (0, xm.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, xm.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: mI(`${Ix}islandsLeftTitle`)
        }), (0, xm.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: MI.left.map((II => {
            const pI = II.baf2LeftKey,
              uI = ZM(gI.get(pI), iI, rI),
              xI = function(II) {
                return 1 === II ? [`${zw}islandsLeftItemsOne`] : [`${zw}islandsLeftItems`, {
                  count: String(II)
                }]
              }(II.baf2LeftItems);
            return (0, xm.jsx)("li", {
              className: kr()("Baf2IslandPerson", {
                Pending: uI
              }),
              children: (0, xm.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, xm.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: II.baf2LeftName
                }), (0, xm.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: mI(xI[0], xI[1])
                }), MI.claim && (0, xm.jsx)(ME.u, {
                  className: "Baf2IslandPersonButton",
                  disabled: uI,
                  onClick: () => {
                    (II => {
                      const iI = EI.sendIslandEdit(iJ, {
                        baf2CoopAction: "claim",
                        baf2IslandId: JI.baf2IslandId,
                        baf2LeftKey: II
                      });
                      wI((JI => new Map(JI).set(II, {
                        atMs: Date.now(),
                        answer: iI
                      })))
                    })(pI)
                  },
                  children: mI(`${Ix}islandsClaim`)
                })]
              })
            }, pI)
          }))
        }), MI.goThere && (0, xm.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: mI(`${Ix}islandsClaimGoThere`)
        })]
      })
    }

    function Ex(II) {
      let {
        card: JI,
        view: iI,
        blocked: rI,
        maxIslands: mI,
        answered: EI,
        nowMs: gI,
        done: wI,
        openSocial: MI,
        t: uI
      } = II;
      const xI = ZE(),
        [kI, eI] = (0, pI.useState)(new Map),
        [PI, DI] = (0, pI.useState)(new Map),
        [LI, XI] = (0, pI.useState)(null),
        HI = (0, pI.useRef)(null);
      AM(HI);
      const qI = JI.baf2IslandId,
        hI = JI.baf2IslandCoop,
        ZI = null !== hI && void 0 !== hI && hI.baf2CoopMembers.some((II => II.baf2MemberKey === LI)) ? LI : null,
        KI = function(II, JI) {
          const iI = II.baf2IslandCoop;
          return iI && hM(iI) || null !== JI ? void 0 : II.baf2IslandInvitable
        }(JI, rI),
        yI = function(II, JI) {
          const iI = II.baf2IslandCoop;
          return iI && hM(iI) ? {
            key: `${zw}islandsCoopFull`,
            params: {
              max: String(iI.baf2CoopMax)
            }
          } : void 0 !== II.baf2IslandInvitable && null === JI || iI && !iI.baf2CoopManageHere ? null : "degraded" === JI || "stuck" === JI ? {
            key: `${zw}islandsInviteNotLoaded`
          } : null === JI || function(II) {
            return "notHome" === II || "wilds" === II || "visiting" === II
          }(JI) || gM(JI) ? {
            key: `${zw}islandsInviteGoThere`
          } : {
            key: `${zw}islandsInviteBusy`
          }
        }(JI, rI),
        cI = () => {
          var II;
          XI(null), null === (II = HI.current) || void 0 === II || II.focus()
        };
      return (0, xm.jsxs)("div", {
        ref: HI,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...cM(null === ZI ? wI : cI),
        children: [hI && (0, xm.jsxs)(xm.Fragment, {
          children: [(0, xm.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: uI(`${Ix}islandsPlayersTitle`, {
              count: String(hI.baf2CoopMembers.length),
              max: String(hI.baf2CoopMax)
            })
          }), (0, xm.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: hI.baf2CoopMembers.map(((II, JI) => {
              const pI = II.baf2MemberKey,
                rI = ZM(kI.get(pI), EI, gI);
              return (0, xm.jsxs)("li", {
                className: kr()("Baf2IslandPerson", {
                  Pending: rI
                }),
                children: [(0, xm.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, xm.jsx)("span", {
                    className: kr()("Baf2IslandPersonName", {
                      Here: II.baf2MemberHere
                    }),
                    children: II.baf2MemberName
                  }), II.baf2MemberHere && (0, xm.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: uI(`${Ix}islandsPlayerHere`)
                  }), 0 === JI && (0, xm.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: uI(`${Ix}islandsPlayerOwner`)
                  }), iI.remove && JI > 0 && !rI && ZI !== pI && (0, xm.jsx)(ME.S, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var II;
                      XI(pI), null === (II = HI.current) || void 0 === II || II.focus()
                    },
                    children: uI(`${Ix}islandsRemove`)
                  })]
                }), ZI === pI && (0, xm.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, xm.jsx)("p", {
                    children: PM(uI, `${Ix}islandsRemoveConfirm`, {
                      player: II.baf2MemberName
                    })
                  }), (0, xm.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, xm.jsx)(ME.Q, {
                      onClick: () => {
                        (II => {
                          const JI = xI.sendIslandEdit(iJ, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: qI,
                            baf2MemberKey: II.baf2MemberKey
                          });
                          eI((iI => new Map(iI).set(II.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: JI
                          }))), cI()
                        })(II)
                      },
                      children: uI(`${Ix}islandsRemoveYes`)
                    }), (0, xm.jsx)(ME.g, {
                      onClick: cI,
                      children: uI(`${Ix}islandsCancel`)
                    })]
                  })]
                })]
              }, pI)
            }))
          })]
        }), (void 0 !== KI || null !== yI) && (0, xm.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: uI(`${Ix}islandsInviteTitle`)
        }), !hI && (void 0 !== KI || null !== yI) && (0, xm.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: uI(`${Ix}islandsInviteShareNote`)
        }), 0 === (null === KI || void 0 === KI ? void 0 : KI.length) && (0, xm.jsx)(gx, {
          openSocial: MI,
          t: uI
        }), void 0 !== KI && KI.length > 0 && (0, xm.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: KI.map((II => {
            const JI = !0 === II.baf2InvitableSent || ZM(PI.get(II.baf2InvitableId), EI, gI);
            return (0, xm.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, xm.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, xm.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: II.baf2InvitableName
                }), II.baf2InvitableFull && !JI && (0, xm.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: uI(`${Ix}islandsInviteTheirFull`, {
                    max: String(mI)
                  })
                }), (JI || !II.baf2InvitableFull) && (0, xm.jsx)(ME.u, {
                  className: "Baf2IslandPersonButton",
                  disabled: JI,
                  onClick: () => {
                    (II => {
                      const JI = xI.sendIslandEdit(iJ, {
                        baf2CoopAction: "invite",
                        baf2IslandId: qI,
                        baf2InvitableId: II
                      });
                      DI((iI => new Map(iI).set(II, {
                        atMs: Date.now(),
                        answer: JI
                      })))
                    })(II.baf2InvitableId)
                  },
                  children: uI(JI ? `${Ix}islandsInvited` : `${Ix}islandsInvite`)
                })]
              })
            }, II.baf2InvitableId)
          }))
        }), yI && (0, xm.jsx)(WM, {
          note: yI,
          t: uI
        }), (0, xm.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, xm.jsx)(ME.g, {
            onClick: wI,
            children: uI(`${Ix}islandsDone`)
          })
        })]
      })
    }

    function gx(II) {
      let {
        openSocial: JI,
        t: iI
      } = II;
      return (0, xm.jsxs)(xm.Fragment, {
        children: [(0, xm.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: iI(JI ? `${Ix}islandsInviteNobody` : `${Ix}islandsInviteNobodyGuest`)
        }), JI && (0, xm.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, xm.jsx)(ME.g, {
            onClick: JI,
            children: iI("socialBar:social")
          })
        })]
      })
    }

    function wx(II) {
      let {
        className: JI,
        text: iI,
        ConfirmButton: rI,
        confirmLabel: mI,
        canConfirm: EI,
        send: gI,
        done: wI,
        t: MI
      } = II;
      const uI = (0, pI.useRef)(null);
      AM(uI);
      const xI = () => {
        wI(null)
      };
      return (0, xm.jsxs)("div", {
        ref: uI,
        tabIndex: -1,
        className: kr()("Baf2IslandForm", JI),
        ...cM(xI),
        children: [(0, xm.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: iI
        }), (0, xm.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, xm.jsx)(rI, {
            disabled: !EI,
            onClick: () => {
              EI && wI(gI())
            },
            children: mI
          }), (0, xm.jsx)(ME.g, {
            onClick: xI,
            children: MI(`${Ix}islandsCancel`)
          })]
        })]
      })
    }

    function Mx(II) {
      return "hidden" !== II
    }

    function ux(II) {
      var JI, iI;
      let {
        card: rI,
        keepOwn: mI,
        blocked: EI,
        maxIslands: gI,
        serverNowMs: wI,
        nowMs: MI,
        actions: uI,
        full: xI,
        waits: kI,
        answered: eI,
        mode: PI,
        setMode: DI,
        pending: LI,
        onSent: XI,
        switchTo: HI,
        leave: qI,
        coopOn: hI,
        openSocial: ZI,
        t: KI
      } = II;
      const yI = ZE(),
        cI = rI.baf2IslandActive,
        nI = cI ? null : function(II, JI) {
          if (II <= 0) return null;
          const iI = JI - II;
          if (iI < rm) return [`${zw}islandsPlayedJustNow`];
          if (iI < Bw) return [`${zw}islandsPlayedMinutes`, {
            minutes: String(Math.floor(iI / rm))
          }];
          if (iI < IM) return [`${zw}islandsPlayedHours`, {
            hours: String(Math.floor(iI / Bw))
          }];
          const pI = Math.floor(iI / IM);
          return 1 === pI ? [`${zw}islandsPlayedDay`] : [`${zw}islandsPlayedDays`, {
            days: String(pI)
          }]
        }(rI.baf2IslandLastPlayedMs, wI),
        CI = void 0 === (FI = rI.baf2IslandItems) ? null : 0 === FI ? [`${zw}islandsItemsNone`] : 1 === FI ? [`${zw}islandsItemsOne`] : [`${zw}islandsItems`, {
          count: String(FI)
        }];
      var FI;
      const NI = function(II) {
          return II ? 1 === II ? [`${zw}islandsWaitingOne`] : [`${zw}islandsWaiting`, {
            count: String(II)
          }] : null
        }(rI.baf2IslandWaiting),
        AI = rI.baf2IslandUnreadable,
        VI = rI.baf2IslandCoop,
        bI = HM(rI, uI, mI, xI, hI, EI),
        WI = (0, pI.useRef)(null);
      CM(null !== PI, WI);
      const GI = () => {
          var II;
          DI(null), null === (II = WI.current) || void 0 === II || II.focus()
        },
        jI = (II, JI) => {
          GI(), null !== II && XI(II, JI)
        },
        oI = (II, JI) => KI(`${Ix}${II}`, {
          time: Mm(KI, JI)
        });
      return (0, xm.jsxs)("li", {
        ref: WI,
        tabIndex: -1,
        className: kr()("Baf2IslandCard", {
          Active: cI,
          Pending: LI,
          Shared: void 0 !== VI
        }),
        children: [(0, xm.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, xm.jsx)("strong", {
            className: "Baf2IslandName",
            children: rI.baf2IslandName
          }), cI && (0, xm.jsx)("span", {
            className: "Baf2IslandBadge",
            children: KI(`${Ix}islandsOnThis`)
          }), VI && (0, xm.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: KI(`${Ix}islandsShared`)
          })]
        }), "member" === (null === VI || void 0 === VI ? void 0 : VI.baf2CoopRole) && (0, xm.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: PM(KI, `${Ix}islandsSharedBy`, {
            owner: VI.baf2CoopOwner
          })
        }), void 0 !== AI && (0, xm.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: KI("newer" === AI ? `${Ix}islandsUnreadable` : `${Ix}islandsDamaged`)
        }), "corrupt" === AI && xI && (0, xm.jsx)("p", {
          className: "Baf2IslandStats",
          children: KI(`${Ix}islandsDamagedFull`)
        }), void 0 === AI && (0, xm.jsxs)(xm.Fragment, {
          children: [(0, xm.jsx)(bM, {
            tier: rI.baf2IslandTier,
            t: KI
          }), (0, xm.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, xm.jsx)("span", {
              children: 1 === rI.baf2IslandQuestsDone ? KI(`${Ix}islandsQuestsDoneOne`) : KI(`${Ix}islandsQuestsDone`, {
                count: String(rI.baf2IslandQuestsDone)
              })
            }), (0, xm.jsx)("span", {
              children: 1 === rI.baf2IslandMachines ? KI(`${Ix}islandsMachinesOne`) : KI(`${Ix}islandsMachines`, {
                count: String(rI.baf2IslandMachines)
              })
            }), CI && (0, xm.jsx)("span", {
              children: KI(CI[0], CI[1])
            }), NI && (0, xm.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: KI(NI[0], NI[1])
            }), nI && (0, xm.jsx)("span", {
              children: KI(nI[0], nI[1])
            })]
          })]
        }), VI && void 0 === VI.baf2CoopState && "people" !== PI && (0, xm.jsx)(rx, {
          members: VI.baf2CoopMembers,
          t: KI
        }), null === PI && (0, xm.jsx)(mx, {
          card: rI,
          answered: eI,
          nowMs: MI,
          t: KI
        }), bI.note && (0, xm.jsx)(WM, {
          note: bI.note,
          className: kr()({
            Unreachable: void 0 !== (null === VI || void 0 === VI ? void 0 : VI.baf2CoopState)
          }),
          t: KI
        }), "rename" === PI && (0, xm.jsx)(ix, {
          card: rI,
          canRename: "enabled" === bI.rename,
          done: jI,
          t: KI
        }), "delete" === PI && (0, xm.jsx)(px, {
          card: rI,
          canDelete: "enabled" === bI.delete,
          done: II => {
            jI(II, VI ? "delete" : void 0)
          },
          t: KI
        }), "people" === PI && (0, xm.jsx)(Ex, {
          card: rI,
          view: bI,
          blocked: EI,
          maxIslands: gI,
          answered: eI,
          nowMs: MI,
          done: GI,
          openSocial: ZI,
          t: KI
        }), "leave" === PI && (0, xm.jsx)(wx, {
          className: "Leave",
          text: PM(KI, `${Ix}islandsLeaveConfirm`, {
            island: rI.baf2IslandName,
            owner: null !== (JI = null === (iI = rI.baf2IslandCoop) || void 0 === iI ? void 0 : iI.baf2CoopOwner) && void 0 !== JI ? JI : ""
          }),
          ConfirmButton: ME.Q,
          confirmLabel: KI(`${Ix}islandsLeaveYes`),
          canConfirm: "enabled" === bI.leave,
          send: () => Jx(yI, rI),
          done: II => {
            jI(II, "leave"), null !== II && cI && qI()
          },
          t: KI
        }), "unshare" === PI && (0, xm.jsx)(wx, {
          className: "Unshare",
          text: PM(KI, `${Ix}islandsStopSharingConfirm`, {
            island: rI.baf2IslandName
          }),
          ConfirmButton: ME.u,
          confirmLabel: KI(`${Ix}islandsStopSharing`),
          canConfirm: "enabled" === bI.unshare,
          send: () => yI.sendIslandEdit(iJ, {
            baf2CoopAction: "unshare",
            baf2IslandId: rI.baf2IslandId
          }),
          done: II => {
            jI(II), null !== II && qI()
          },
          t: KI
        }), null === PI && !LI && (0, xm.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": rI.baf2IslandName,
          children: [Mx(bI.switch) && (0, xm.jsx)(ME.u, {
            disabled: "enabled" !== bI.switch,
            onClick: HI,
            children: "tryAgain" === bI.switchLabel ? KI(`${Ix}islandsTryAgain`) : kI.switch > 0 ? oI("islandsSwitchIn", kI.switch) : KI(`${Ix}islandsSwitch`)
          }), Mx(bI.rename) && (0, xm.jsx)(ME.g, {
            disabled: "enabled" !== bI.rename,
            onClick: () => {
              DI("rename")
            },
            children: KI(`${Ix}islandsRename`)
          }), Mx(bI.people) && (0, xm.jsx)(ME.g, {
            disabled: "enabled" !== bI.people,
            onClick: () => {
              DI("people")
            },
            children: KI("players" === bI.peopleLabel ? `${Ix}islandsPlayersButton` : `${Ix}islandsInviteButton`)
          }), Mx(bI.unshare) && (0, xm.jsx)(ME.g, {
            disabled: "enabled" !== bI.unshare,
            onClick: () => {
              DI("unshare")
            },
            children: KI(`${Ix}islandsStopSharing`)
          }), Mx(bI.dismiss) && (0, xm.jsx)(ME.g, {
            disabled: "enabled" !== bI.dismiss,
            onClick: () => {
              XI(Jx(yI, rI), "dismiss"), cI && qI()
            },
            children: KI(`${Ix}islandsDismiss`)
          }), Mx(bI.leave) && (0, xm.jsx)(ME.S, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== bI.leave,
            onClick: () => {
              DI("leave")
            },
            children: cI && kI.switch > 0 ? oI("islandsLeaveIn", kI.switch) : KI(`${Ix}islandsLeave`)
          }), Mx(bI.delete) && (0, xm.jsx)(ME.S, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== bI.delete,
            onClick: () => {
              DI("delete")
            },
            children: kI.change > 0 && bI.deleteWaits ? oI("islandsDeleteIn", kI.change) : KI(`${Ix}islandsDelete`)
          })]
        })]
      })
    }
    const xx = "buildAFactory2Game:";

    function kx(II) {
      let {
        invite: JI,
        actions: iI,
        full: rI,
        maxIslands: mI,
        waitSeconds: EI,
        focus: gI,
        focused: wI,
        join: MI,
        decline: uI,
        t: xI
      } = II;
      const [kI, eI] = (0, pI.useState)(!1), PI = (0, pI.useRef)(null);
      CM(kI, PI), (0, pI.useEffect)((() => {
        var II;
        gI && (eI(!0), null === (II = PI.current) || void 0 === II || II.focus(), wI())
      }), [gI, wI]);
      const DI = function(II, JI, iI, pI, rI) {
          return iI ? {
            join: !1,
            note: {
              key: `${zw}islandsJoinTooMany`,
              params: {
                max: String(pI)
              }
            }
          } : II.baf2InvitePlayers >= rI ? {
            join: !1,
            note: {
              key: `${zw}islandsJoinFull`
            }
          } : {
            join: JI.switch,
            note: null
          }
        }(JI, iI, rI, mI, 10),
        LI = JI.baf2InviteIsland,
        XI = JI.baf2InvitePlayers,
        HI = () => {
          var II;
          eI(!1), null === (II = PI.current) || void 0 === II || II.focus()
        },
        qI = EI > 0 && null === DI.note ? xI(`${xx}islandsJoinIn`, {
          time: Mm(xI, EI)
        }) : xI(`${xx}islandsJoin`);
      return (0, xm.jsxs)("li", {
        ref: PI,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...kI ? cM(HI) : {},
        children: [(0, xm.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, xm.jsx)("strong", {
            className: "Baf2IslandName",
            children: LI
          })
        }), (0, xm.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: PM(xI, `${xx}islandsInvitedBy`, {
            owner: JI.baf2InviteOwner
          })
        }), (0, xm.jsx)(bM, {
          tier: JI.baf2InviteTier,
          t: xI
        }), (0, xm.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, xm.jsx)("span", {
            children: 1 === XI ? xI(`${xx}islandsPlayersCountOne`) : xI(`${xx}islandsPlayersCount`, {
              count: String(XI)
            })
          })
        }), DI.note && (0, xm.jsx)(WM, {
          note: DI.note,
          t: xI
        }), kI && (0, xm.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: PM(xI, `${xx}islandsJoinConfirm`, {
            island: LI
          })
        }), !kI && (0, xm.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": LI,
          children: [(0, xm.jsx)(ME.u, {
            disabled: !DI.join,
            onClick: () => {
              var II;
              eI(!0), null === (II = PI.current) || void 0 === II || II.focus()
            },
            children: qI
          }), (0, xm.jsx)(ME.g, {
            onClick: uI,
            children: xI(`${xx}islandsDecline`)
          })]
        }), kI && (0, xm.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, xm.jsx)(ME.u, {
            disabled: !DI.join,
            onClick: MI,
            children: xI(`${xx}islandsJoinYes`)
          }), (0, xm.jsx)(ME.g, {
            onClick: HI,
            children: xI(`${xx}islandsCancel`)
          })]
        })]
      })
    }

    function ex(II) {
      let {
        invites: JI,
        actions: iI,
        full: pI,
        maxIslands: rI,
        waitSeconds: mI,
        focus: EI,
        focused: gI,
        leave: wI,
        declined: MI,
        t: uI
      } = II;
      const xI = ZE();
      return (0, xm.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, xm.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: uI(`${xx}islandsInvitesTitle`)
        }), (0, xm.jsx)("ul", {
          className: "Baf2IslandCards",
          children: JI.map((II => {
            const JI = II.baf2InviteId;
            return (0, xm.jsx)(kx, {
              invite: II,
              actions: iI,
              full: pI,
              maxIslands: rI,
              waitSeconds: mI,
              focus: EI === JI,
              focused: gI,
              join: () => {
                xI.send(iJ, {
                  baf2CoopAction: "accept",
                  baf2InviteId: JI
                }), wI()
              },
              decline: () => {
                xI.send(iJ, {
                  baf2CoopAction: "decline",
                  baf2InviteId: JI
                }), MI(JI)
              },
              t: uI
            }, JI)
          }))
        })]
      })
    }
    const Px = "buildAFactory2Game:";

    function Dx(II) {
      let {
        cards: JI,
        activeName: iI,
        canStart: rI,
        waitSeconds: mI,
        leave: EI,
        t: gI
      } = II;
      const wI = ZE(),
        [MI, uI] = (0, pI.useState)(!1),
        [xI, kI] = (0, pI.useState)(""),
        eI = (0, pI.useRef)(null);
      CM(MI, eI), (0, pI.useEffect)((() => {
        var II;
        MI && (null === (II = eI.current) || void 0 === II || II.focus())
      }), [MI]);
      const PI = rM(JI),
        DI = iM(xI),
        LI = pM(DI),
        XI = () => {
          rI && !LI && (wI.send(JJ, {
            baf2IslandsAction: "new",
            baf2IslandName: DI === PI ? "" : DI
          }), EI())
        },
        HI = () => {
          var II;
          uI(!1), null === (II = eI.current) || void 0 === II || II.focus()
        };
      return (0, xm.jsxs)("li", {
        ref: eI,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...MI ? cM(HI) : {},
        children: [(0, xm.jsx)("strong", {
          className: "Baf2IslandName",
          children: gI(`${Px}islandsNewTitle`)
        }), !MI && (0, xm.jsx)("p", {
          className: "Baf2IslandStats",
          children: gI(`${Px}islandsNewNote`)
        }), MI && (0, xm.jsxs)(xm.Fragment, {
          children: [(0, xm.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: PM(gI, `${Px}islandsNewConfirm`, {
              name: iI
            })
          }), (0, xm.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [gI(`${Px}islandsNewNameLabel`), (0, xm.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: xI,
              placeholder: PI,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: nM,
              onChange: II => {
                kI(II.target.value)
              },
              ...yM(XI, HI)
            })]
          }), LI && (0, xm.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: gI(`${Px}islandsNameReserved`)
          })]
        }), (0, xm.jsxs)("div", {
          className: kr()("Baf2IslandButtons", {
            Stacked: MI
          }),
          children: [(0, xm.jsx)(ME.u, {
            disabled: !rI || MI && LI,
            onClick: () => {
              if (!MI) return kI(PI), void uI(!0);
              XI()
            },
            children: mI > 0 ? gI(`${Px}islandsNewIn`, {
              time: Mm(gI, mI)
            }) : gI(MI ? `${Px}islandsNewConfirmButton` : `${Px}islandsNew`)
          }), MI && (0, xm.jsx)(ME.g, {
            onClick: HI,
            children: gI(`${Px}islandsCancel`)
          })]
        })]
      })
    }

    function Lx(II) {
      var JI, iI;
      let {
        message: rI,
        arrivedAtMs: mI,
        close: EI,
        leave: gI,
        openSocial: wI
      } = II;
      const MI = ZE(),
        {
          t: uI
        } = (0, Lr.D)(),
        xI = VM(1e3),
        [kI, eI] = (0, pI.useState)(null),
        [PI, DI] = (0, pI.useState)(new Map),
        [LI, XI] = (0, pI.useState)(new Set),
        HI = rI.baf2IslandCards,
        qI = function(II, JI, iI, pI) {
          return (null !== II && void 0 !== II ? II : []).filter((II => JI + II.baf2InviteLeftMs > iI && !pI.has(II.baf2InviteId)))
        }(rI.baf2IslandsInvites, mI, xI, LI),
        hI = qI.map((II => II.baf2InviteId)).join(" "),
        ZI = (0, pI.useRef)(null),
        KI = FM(ZI);
      NM(), (0, pI.useEffect)((() => {
        var II, JI;
        null !== (II = ZI.current) && void 0 !== II && II.contains(document.activeElement) || (null === (JI = ZI.current) || void 0 === JI || JI.focus())
      }), [rI, hI]), (0, pI.useEffect)((() => {
        DI((II => function(II, JI, iI, pI) {
          const rI = new Map;
          for (const mI of JI) {
            const JI = II.get(mI.baf2IslandId);
            JI && (void 0 !== JI.untilGone || pI < JI.answer) && xM(JI, mI, iI) && rI.set(mI.baf2IslandId, JI)
          }
          return rI.size === II.size ? II : rI
        }(II, rI.baf2IslandCards, Date.now(), rI.baf2IslandsAnswered)))
      }), [rI]);
      const yI = JM(mI, rI.baf2IslandsWaitMs, xI),
        cI = rI.baf2IslandsBlocked,
        nI = wM(cI, yI),
        CI = function(II, JI) {
          const iI = wM(II, 0);
          return {
            switch: iI.switch ? JI : 0,
            change: iI.change ? JI : 0
          }
        }(cI, yI),
        FI = HI.length >= rI.baf2IslandsMax,
        NI = HI.length > 0,
        AI = function(II, JI, iI) {
          return II + Math.max(0, iI - JI)
        }(rI.baf2IslandsNowMs, mI, xI),
        VI = null !== (JI = null === (iI = HI.find((II => II.baf2IslandActive))) || void 0 === iI ? void 0 : iI.baf2IslandName) && void 0 !== JI ? JI : "",
        bI = function(II) {
          const JI = II.filter(XM).length;
          return JI <= 1 && JI < II.length
        }(HI),
        WI = !0 === rI.baf2IslandsCoop,
        GI = function(II, JI) {
          const iI = II.find((II => II.baf2IslandActive)),
            pI = null === iI || void 0 === iI ? void 0 : iI.baf2IslandCoop;
          return iI && "member" === (null === pI || void 0 === pI ? void 0 : pI.baf2CoopRole) ? {
            key: `${zw}islandsKeepOwnMember`,
            names: {
              owner: pI.baf2CoopOwner,
              island: iI.baf2IslandName
            }
          } : {
            key: JI ? `${zw}islandsKeepOwn` : `${zw}islandsKeepOwnSolo`
          }
        }(HI, WI),
        [jI, oI] = (0, pI.useState)(null);
      (0, pI.useEffect)((() => {
        void 0 !== rI.baf2IslandsFocusInvite && oI(rI.baf2IslandsFocusInvite)
      }), [rI]);
      const fI = (0, pI.useCallback)((() => {
          oI(null)
        }), []),
        sI = kI ? HI.find((II => II.baf2IslandId === kI.id)) : void 0,
        tI = kI && sI && "hidden" !== HM(sI, nI, bI, FI, WI, cI)[kI.mode] ? kI : null;
      return (0, xm.jsx)(wE.c, {
        close: EI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, xm.jsxs)("section", {
          ref: ZI,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: KI ? {
            marginTop: `${KI.marginTop}px`,
            maxHeight: `${KI.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, xm.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xm.jsxs)("div", {
              children: [(0, xm.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: uI(`${Px}islandsTitle`)
              }), NI && (0, xm.jsx)("p", {
                children: uI(`${Px}islandsSubtitle`, {
                  count: String(HI.length),
                  max: String(rI.baf2IslandsMax)
                })
              })]
            }), (0, xm.jsx)(ME.l, {
              ariaLabel: uI(`${Px}islandsClose`),
              onClick: EI
            })]
          }), (0, xm.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== cI && (0, xm.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: PM(uI, mM(cI, EM(HI)), {
                island: VI
              })
            }), NI && qI.length > 0 && (0, xm.jsx)(ex, {
              invites: qI,
              actions: nI,
              full: FI,
              maxIslands: rI.baf2IslandsMax,
              waitSeconds: CI.switch,
              focus: jI,
              focused: fI,
              leave: gI,
              declined: II => {
                XI((JI => new Set(JI).add(II)))
              },
              t: uI
            }), NI && (0, xm.jsxs)(xm.Fragment, {
              children: [FI && (0, xm.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: uI(`${Px}islandsFull`, {
                  max: String(rI.baf2IslandsMax)
                })
              }), (0, xm.jsx)("p", {
                className: "Baf2IslandsNote",
                children: PM(uI, GI.key, GI.names)
              }), (0, xm.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [HI.map((II => {
                  const JI = II.baf2IslandId;
                  return (0, xm.jsx)(ux, {
                    card: II,
                    keepOwn: bI,
                    coopOn: WI,
                    openSocial: wI,
                    blocked: cI,
                    maxIslands: rI.baf2IslandsMax,
                    serverNowMs: AI,
                    nowMs: xI,
                    actions: nI,
                    full: FI,
                    waits: CI,
                    answered: rI.baf2IslandsAnswered,
                    mode: (null === tI || void 0 === tI ? void 0 : tI.id) === JI ? tI.mode : null,
                    setMode: II => {
                      eI(null === II ? null : {
                        id: JI,
                        mode: II
                      })
                    },
                    pending: xM(PI.get(JI), II, xI),
                    onSent: (iI, pI) => {
                      DI((rI => {
                        const mI = {
                          atMs: Date.now(),
                          from: II.baf2IslandName,
                          answer: iI
                        };
                        return new Map(rI).set(JI, pI ? {
                          ...mI,
                          untilGone: pI
                        } : mI)
                      }))
                    },
                    leave: gI,
                    switchTo: () => {
                      MI.send(JJ, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: JI
                      }), gI()
                    },
                    t: uI
                  }, JI)
                })), !FI && (0, xm.jsx)(Dx, {
                  cards: HI,
                  activeName: VI,
                  canStart: nI.change,
                  waitSeconds: CI.change,
                  leave: gI,
                  t: uI
                })]
              })]
            })]
          })]
        })
      })
    }
    var Xx = iI(5158);
    const Hx = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Xm: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      qx = Object.keys(Hx),
      hx = new Set([...Object.keys(sJ), ...[...yJ.Press.recipes, ...yJ["Wire Mill"].recipes].map((II => II.output))]),
      Zx = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Kx = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      yx = / Bar$|Alloy$/,
      cx = /Porkchop|Beef|Mutton|Venison|Steak/,
      nx = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Cx = (0, pI.memo)((function(II) {
      let {
        item: JI,
        name: iI,
        amount: pI,
        selected: rI,
        small: mI,
        onPick: EI
      } = II;
      return (0, xm.jsxs)("button", {
        type: "button",
        className: kr()("Baf2TermTile", {
          On: rI,
          Small: mI
        }),
        "aria-label": `${iI}: ${pI}`,
        "aria-pressed": rI,
        onClick: () => {
          EI(JI)
        },
        children: [(0, xm.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, xm.jsx)(Hr.e, {
            itemName: JI,
            amount: 0
          })
        }), (0, xm.jsx)("span", {
          className: "Baf2TermCount",
          children: gm(pI, 1e4)
        }), !mI && (0, xm.jsx)("span", {
          className: "Baf2TermName",
          children: iI
        })]
      })
    }));

    function Fx(II) {
      let {
        store: JI,
        close: iI,
        send: rI
      } = II;
      const {
        t: mI
      } = (0, Lr.D)(), {
        isTouchScreen: EI
      } = (0, gr.o)(["isTouchScreen"]);
      ! function(II) {
        const [JI, iI] = (0, pI.useState)(II.version);
        (0, pI.useEffect)((() => (iI(II.version), II.subscribe((() => {
          iI(II.version)
        })))), [II])
      }(JI);
      const [gI, wI] = (0, pI.useState)("all"), [MI, uI] = (0, pI.useState)(!1), [xI, kI] = (0, pI.useState)(""), [eI, PI] = (0, pI.useState)(""), [DI, LI] = (0, pI.useState)(null), [XI, HI] = (0, pI.useState)(!1), [qI, hI, ZI] = function() {
        const II = (0, pI.useRef)(null),
          [JI, iI] = (0, pI.useState)(!1),
          rI = () => {
            const JI = II.current;
            iI(null !== JI && JI.scrollLeft + JI.clientWidth < JI.scrollWidth - 1)
          };
        return (0, pI.useEffect)(rI), (0, pI.useEffect)((() => {
          const JI = II.current;
          if (!JI) return;
          const iI = new ResizeObserver(rI);
          return iI.observe(JI), () => {
            iI.disconnect()
          }
        }), []), [II, JI, rI]
      }(), KI = (0, pI.useMemo)((() => new Map), [mI]), yI = II => {
        let JI = KI.get(II);
        return void 0 === JI && (JI = function(II, JI) {
          const iI = /^(.+) \((.+)\)$/.exec(II);
          return iI ? JI(iI[2], iI[1]) : II
        }((0, Yr.e)(mI, II), ((II, JI) => mI("buildAFactory2Game:terminalTileKind", {
          kind: II,
          base: JI
        }))), KI.set(II, JI)), JI
      }, cI = JI.isReadOnly(), nI = XI && !cI, CI = JI.recent(), FI = JI.items(), NI = eI.trim().toLowerCase(), AI = nI ? JI.heldItems(DI) : ("recent" === gI ? CI : FI).filter((II => {
        const JI = yI(II);
        return ("all" === gI || "recent" === gI || function(II) {
          return Im(II) ? "farm" : Zx.test(II) ? "nuclear" : yx.test(II) ? "bars" : cx.test(II) ? "farm" : Kx.test(II) ? "Xm" : hx.has(II) ? "parts" : nx.test(II) ? "farm" : "other"
        }(II) === gI) && ("" === NI || JI.toLowerCase().includes(NI)) && ("" === xI || JI.toUpperCase().startsWith(xI))
      })), VI = new Set(FI.map((II => yI(II).charAt(0).toUpperCase()))), bI = II => nI ? JI.heldAmount(II) : JI.amount(II), WI = !nI && "recent" !== gI && CI.length > 0, GI = function(II, JI) {
        return null !== II && JI.includes(II) ? II : null
      }(DI, WI ? [...AI, ...CI] : AI), jI = null === GI ? 0 : JI.amount(GI), oI = null === GI ? 0 : bI(GI), fI = (0, pI.useCallback)((II => {
        LI((JI => JI === II ? null : II))
      }), []), sI = II => oI > 0 || nI && null === GI && "fill" === II && AI.length > 0, tI = nI ? [
        ["one", mI("buildAFactory2Game:terminalStoreOne")],
        ["stack", mI("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", mI(null === GI ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", mI("buildAFactory2Game:terminalTakeOne")],
        ["stack", mI("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", mI("buildAFactory2Game:terminalFill")]
      ], SI = nI ? mI("buildAFactory2Game:terminalStoreEmpty") : "" !== xI ? mI("buildAFactory2Game:terminalEmptyLetter", {
        letter: xI
      }) : "" !== NI ? mI("buildAFactory2Game:terminalEmptySearch", {
        query: eI
      }) : mI("buildAFactory2Game:terminalEmpty");
      return (0, xm.jsx)(wE.c, {
        close: iI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, xm.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, xm.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xm.jsxs)("div", {
              children: [(0, xm.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: mI(JI.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, xm.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, xm.jsx)("span", {
                  className: kr()({
                    Off: nI
                  }),
                  children: mI("buildAFactory2Game:terminalSubtitle", {
                    count: String(JI.siloCount())
                  })
                }), !cI && (0, xm.jsx)("span", {
                  className: kr()({
                    Off: !nI
                  }),
                  children: mI("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !cI && (0, xm.jsx)(Xx.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: mI("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: mI("buildAFactory2Game:terminalModeStore")
              }],
              value: nI ? "store" : "take",
              onChange: II => {
                HI("store" === II), LI(null)
              },
              ariaLabel: mI("buildAFactory2Game:terminalModes")
            }), (0, xm.jsx)(ME.l, {
              onClick: iI
            })]
          }), (0, xm.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, xm.jsxs)("div", {
              className: kr()("Baf2TermTools", {
                Hidden: nI
              }),
              children: [(0, xm.jsx)("div", {
                ref: qI,
                className: kr()("Baf2TermChips", {
                  MoreRight: hI
                }),
                onScroll: ZI,
                children: MI ? (0, xm.jsxs)(xm.Fragment, {
                  children: [(0, xm.jsx)("button", {
                    type: "button",
                    "aria-label": mI("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      uI(!1), kI("")
                    },
                    children: "\u2190"
                  }), [...VI].sort().map((II => (0, xm.jsx)("button", {
                    type: "button",
                    className: kr()({
                      On: xI === II
                    }),
                    onClick: () => {
                      kI(xI === II ? "" : II)
                    },
                    children: II
                  }, II)))]
                }) : (0, xm.jsxs)(xm.Fragment, {
                  children: [(0, xm.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      uI(!0)
                    },
                    children: mI("buildAFactory2Game:terminalLetters")
                  }), qx.map((II => (0, xm.jsx)("button", {
                    type: "button",
                    className: kr()({
                      On: gI === II
                    }),
                    onClick: () => {
                      wI(II)
                    },
                    children: mI(Hx[II])
                  }, II)))]
                })
              }), !EI && (0, xm.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: eI,
                placeholder: mI("buildAFactory2Game:terminalSearch"),
                "aria-label": mI("buildAFactory2Game:terminalSearch"),
                onChange: II => {
                  PI(II.target.value)
                },
                onKeyDown: II => {
                  II.stopPropagation()
                }
              }), (0, xm.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": mI("buildAFactory2Game:terminalResort"),
                title: mI("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  JI.resort()
                },
                children: "\u21c5"
              })]
            }), WI && (0, xm.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, xm.jsx)("span", {
                children: mI(Hx.recent)
              }), CI.map((II => (0, xm.jsx)(Cx, {
                item: II,
                name: yI(II),
                amount: JI.amount(II),
                selected: GI === II,
                small: !0,
                onPick: fI
              }, II)))]
            }), (0, xm.jsx)("div", {
              className: "Baf2TermTiles",
              children: AI.length > 0 ? AI.map((II => (0, xm.jsx)(Cx, {
                item: II,
                name: yI(II),
                amount: bI(II),
                selected: GI === II,
                onPick: fI
              }, II))) : (0, xm.jsx)("p", {
                className: "Baf2TermEmpty",
                children: SI
              })
            }), (0, xm.jsxs)("div", {
              className: kr()("Baf2TermActions", {
                Hidden: nI && 0 === AI.length
              }),
              children: [(0, xm.jsx)("span", {
                className: "Baf2TermPicked",
                children: cI ? (0, xm.jsxs)(xm.Fragment, {
                  children: [null !== GI && jI > 0 ? yI(GI) : mI("buildAFactory2Game:terminalVisiting"), (0, xm.jsx)("small", {
                    children: mI("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== GI ? (0, xm.jsxs)(xm.Fragment, {
                  children: [yI(GI), (0, xm.jsx)("small", {
                    children: mI("buildAFactory2Game:terminalStored", {
                      amount: jI.toLocaleString()
                    })
                  })]
                }) : mI(nI ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !cI && tI.map((II => {
                let [iI, pI] = II;
                const mI = "fill" === iI ? ME.p : ME.g;
                return (0, xm.jsx)(mI, {
                  className: "Baf2TermTake",
                  disabled: !sI(iI),
                  onClick: () => {
                    (II => {
                      sI(II) && rI(null === GI ? JI.putAll() : nI ? JI.put(II, GI) : JI.take(II, GI))
                    })(iI)
                  },
                  children: pI
                }, iI)
              }))]
            })]
          })]
        })
      })
    }

    function Nx(II) {
      let {
        kind: JI,
        icon: iI,
        label: pI,
        number: rI,
        preview: mI,
        note: EI,
        tone: gI = null,
        share: wI,
        onExplain: MI
      } = II;
      return (0, xm.jsxs)("button", {
        type: "button",
        className: kr()("NxLane", JI, {
          Warn: "warn" === gI,
          Danger: "danger" === gI
        }),
        onClick: MI,
        children: [(0, xm.jsxs)("span", {
          className: "NxLaneHead",
          children: [iI, (0, xm.jsx)("span", {
            className: "NxLaneLabel",
            children: pI
          })]
        }), (0, xm.jsxs)("span", {
          className: "NxLaneNum",
          children: [rI, mI && (0, xm.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", mI]
          })]
        }), (0, xm.jsx)("span", {
          className: "NxLaneNote",
          children: EI
        }), void 0 !== wI && (0, xm.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, wI)) + "%"
          }
        })]
      })
    }

    function Ax(II) {
      let {
        kind: JI,
        step: iI,
        short: pI,
        planned: rI
      } = II;
      return (0, xm.jsx)("i", {
        className: kr()("NxPipe", JI, `Step${iI}`, {
          Short: pI,
          Planned: rI
        }),
        "aria-hidden": "true"
      })
    }

    function Vx(II) {
      let {
        max: JI,
        bands: iI,
        ticks: pI,
        now: rI,
        settle: mI,
        settleTone: EI,
        onExplain: gI
      } = II;
      const wI = II => Math.max(0, Math.min(JI, II)) / JI * 100 + "%";
      let MI = 0;
      return (0, xm.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: gI,
        children: [(0, xm.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [iI.map((II => {
            const JI = {
              bottom: wI(MI),
              height: `calc(${wI(II.upTo)} - ${wI(MI)})`
            };
            return MI = II.upTo, (0, xm.jsx)("i", {
              className: kr()("NxGaugeBand", II.kind),
              style: JI
            }, II.kind)
          })), null !== rI && (0, xm.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: wI(rI)
            }
          }), void 0 !== mI && null !== mI && (0, xm.jsx)("i", {
            className: kr()("NxGaugeSettle", {
              Bad: "bad" === EI
            }),
            style: {
              bottom: wI(mI)
            }
          })]
        }), (0, xm.jsx)("span", {
          className: "NxGaugeTicks",
          children: pI.map((II => (0, xm.jsx)("small", {
            style: {
              bottom: wI(II)
            },
            children: II
          }, II)))
        })]
      })
    }

    function bx(II) {
      const [JI, iI] = (0, pI.useState)(null), [rI, mI] = (0, pI.useState)((() => {
        try {
          return null === window.localStorage.getItem(II)
        } catch {
          return !1
        }
      })), EI = (0, pI.useRef)(null);
      (0, pI.useEffect)((() => () => {
        null !== EI.current && clearTimeout(EI.current)
      }), []);
      const gI = (0, pI.useCallback)((JI => {
          iI(JI), mI(!1);
          try {
            window.localStorage.setItem(II, "1")
          } catch {}
          null !== EI.current && clearTimeout(EI.current), EI.current = setTimeout((() => {
            EI.current = null, iI(null)
          }), 5e3)
        }), [II]),
        wI = (0, pI.useCallback)(((JI, iI) => {
          const pI = `${II}:${JI}`;
          try {
            if (null !== window.localStorage.getItem(pI)) return;
            window.localStorage.setItem(pI, "1")
          } catch {
            return
          }
          gI(iI)
        }), [gI, II]);
      return {
        explained: JI,
        hinting: rI,
        explain: gI,
        explainOnce: wI
      }
    }

    function Wx(II) {
      let {
        text: JI,
        tone: iI,
        explained: pI
      } = II;
      return (0, xm.jsxs)("p", {
        className: kr()("NxStatus", null === pI ? iI : "Explain"),
        "aria-live": "polite",
        children: [null !== pI && (0, xm.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== pI && void 0 !== pI ? pI : JI]
      })
    }
    const Gx = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function jx(II, JI) {
      const iI = Number(II[JI]);
      return 1 === iI || 2 === iI || 3 === iI ? iI : 0
    }

    function ox(II) {
      return !!rw("reactor", II.baf2RxNeed) || void 0 !== II.baf2RxLayout && II.baf2RxNeed.some((II => {
        let [JI, iI] = II;
        return iI > 0 && Gx.includes(JI)
      }))
    }
    const fx = "buildAFactory2Game:";

    function sx(II) {
      let {
        status: JI,
        store: iI,
        busy: pI
      } = II;
      const {
        t: rI
      } = (0, Lr.D)();
      return function(II) {
        return 0 !== (II.baf2RxFlags & oI) && (!II.baf2RxFormed || void 0 !== II.baf2RxLayout)
      }(JI) ? (0, xm.jsx)(ME.p, {
        disabled: !ox(JI) || pI,
        onClick: () => {
          iI.tap("fill", (() => {
            iI.send("fill")
          }))
        },
        children: rI(void 0 !== JI.baf2RxLayout ? `${fx}rxFillLayout` : `${fx}rxFill`)
      }) : null
    }

    function tx(II) {
      let {
        status: JI,
        store: iI,
        readOnly: rI,
        bare: mI = !1
      } = II;
      const {
        t: EI
      } = (0, Lr.D)(), gI = JI.baf2RxLayout, [wI, MI, uI] = JI.baf2RxDims, xI = (0, pI.useMemo)((() => {
        if (void 0 === gI) return 0;
        const II = Uint8Array.from(gI, ((II, JI) => jx(gI, JI)));
        return jg([wI - 2, MI - 2, uI - 2], II).max
      }), [gI, wI, MI, uI]);
      return void 0 === gI ? null : (0, xm.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!mI && (0, xm.jsx)("span", {
          className: "Baf2RxHint",
          children: EI(`${fx}rxLayoutLine`, {
            amount: xw(xI)
          })
        }), !rI && (0, xm.jsx)(ME.g, {
          onClick: () => {
            iI.send("layout", 0)
          },
          children: EI(`${fx}rxLayoutHide`)
        })]
      })
    }
    const Sx = "buildAFactory2Game:",
      Tx = {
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

    function dx(II) {
      let {
        id: JI,
        title: iI,
        body: pI,
        bodyParams: rI,
        yes: mI,
        cancel: EI,
        confirm: gI
      } = II;
      const {
        t: wI
      } = (0, Lr.D)();
      return (0, xm.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": JI,
        children: [(0, xm.jsx)("h3", {
          id: JI,
          children: wI(iI)
        }), (0, xm.jsx)("p", {
          children: wI(pI, rI)
        }), (0, xm.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, xm.jsx)(ME.k, {
            onClick: EI,
            children: wI(`${Sx}rxCancel`)
          }), (0, xm.jsx)(ME.Q, {
            onClick: gI,
            children: wI(mI)
          })]
        })]
      })
    }

    function ax(II) {
      const [JI, iI] = (0, pI.useState)((() => II.get()));
      return (0, pI.useEffect)((() => (iI(II.get()), II.subscribe((() => {
        iI(II.get())
      })))), [II]), JI
    }

    function Ox(II) {
      let {
        kind: JI,
        cap: iI,
        busy: rI = !1,
        whyNot: mI = null,
        apart: EI
      } = II;
      const {
        t: gI
      } = (0, Lr.D)(), [wI, MI] = (0, pI.useState)(!1), uI = null !== mI, xI = (0, pI.useRef)(null);
      if ((0, pI.useEffect)((() => {
          uI && MI(!1)
        }), [uI]), (0, pI.useLayoutEffect)((() => {
          var II;
          const JI = null === (II = xI.current) || void 0 === II ? void 0 : II.firstElementChild;
          uI ? null === JI || void 0 === JI || JI.setAttribute("aria-disabled", "true") : rI || null === JI || void 0 === JI || JI.removeAttribute("aria-disabled")
        })), !wI || uI) return (0, xm.jsx)("span", {
        ref: xI,
        className: "Baf2RxApartWrap",
        children: (0, xm.jsx)(ME.k, {
          disabled: rI,
          className: kr()({
            Baf2RxNotYet: uI
          }),
          onClick: () => {
            mI ? mI() : MI(!0)
          },
          children: gI(`${Sx}rxApart`)
        })
      });
      const kI = "battery" === JI,
        eI = void 0 === iI ? `${Sx}batApartConfirmBodyPlan` : `${Sx}batApartConfirmBody`;
      return (0, xm.jsx)(dx, {
        id: `baf2ApartTitle_${JI}`,
        title: kI ? `${Sx}batApartConfirmTitle` : `${Sx}rxApartConfirmTitle`,
        body: kI ? eI : `${Sx}rxApartConfirmBody`,
        bodyParams: void 0 === iI ? void 0 : {
          cap: iI
        },
        yes: `${Sx}rxApart`,
        cancel: () => {
          MI(!1)
        },
        confirm: () => {
          MI(!1), EI()
        }
      })
    }

    function Yx(II) {
      let {
        mood: JI,
        big: iI
      } = II;
      const pI = Tx[JI],
        rI = [];
      return pI.rows.forEach(((II, JI) => {
        for (let iI = 0; iI < II.length; iI++) "." !== II[iI] && rI.push((0, xm.jsx)("rect", {
          x: iI + 1,
          y: JI + 1,
          width: 1,
          height: 1,
          fill: "w" === II[iI] ? "#8fd3ff" : pI.colour
        }, `${iI},${JI}`))
      })), (0, xm.jsxs)("svg", {
        className: kr()("Baf2RxFace", {
          Big: iI,
          Alarm: "alarm" === JI
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, xm.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, xm.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), rI]
      })
    }

    function Rx(II) {
      return Em(II, "+").replace("+", "")
    }

    function Qx(II) {
      let {
        kind: JI,
        dims: iI,
        cap: pI,
        disabled: rI,
        compact: mI,
        resize: EI
      } = II;
      const {
        t: gI
      } = (0, Lr.D)(), {
        min: wI,
        max: MI
      } = Vi(JI), uI = Math.min(pI, MI), xI = [`${Sx}rxWide`, `${Sx}rxTall`, `${Sx}rxDeep`], kI = {
        w: String(iI[0]),
        h: String(iI[1]),
        d: String(iI[2]),
        blocks: String(uw(JI, iI))
      };
      return (0, xm.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, xm.jsx)("div", {
          className: "Baf2RxSteppers",
          children: iI.map(((II, JI) => {
            const mI = pI => {
                const rI = [iI[0], iI[1], iI[2]];
                rI[JI] = II + pI, EI(rI)
              },
              kI = II >= uI;
            return (0, xm.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, xm.jsx)("button", {
                type: "button",
                "aria-label": gI(`${Sx}rxSmaller`),
                disabled: rI || II <= wI,
                onClick: () => {
                  mI(-1)
                },
                children: "\u2212"
              }), (0, xm.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [II, (0, xm.jsx)("small", {
                  children: gI(xI[JI])
                })]
              }), (0, xm.jsx)("button", {
                type: "button",
                "aria-label": gI(`${Sx}rxBigger`),
                disabled: rI || kI,
                onClick: () => {
                  mI(1)
                },
                children: kI && pI < MI ? "\ud83d\udd12" : "+"
              })]
            }, xI[JI])
          }))
        }), !mI && (0, xm.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === JI ? gI(`${Sx}rxSizeLine`, {
            ...kI,
            water: String(Mw(iI))
          }) : gI(`${Sx}batSizeLine`, kI)
        })]
      })
    }

    function Ux(II) {
      let {
        on: JI,
        label: iI,
        disabled: pI,
        locked: rI,
        pending: mI,
        toggle: EI
      } = II;
      return (0, xm.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": JI,
        disabled: pI,
        "aria-disabled": rI || void 0,
        className: kr()("Baf2RxSwitch", {
          On: JI,
          Locked: rI,
          Pending: mI
        }),
        onClick: EI,
        children: [(0, xm.jsx)("span", {
          className: "Baf2RxKnob"
        }), iI]
      })
    }
    const lx = "buildAFactory2Game:",
      vx = .95;

    function zx(II, JI) {
      return 0 !== (II.baf2RxFlags & JI)
    }

    function Bx(II) {
      return "cryo" === II ? mJ.r : mJ.v
    }

    function Ik(II) {
      var JI, iI, pI, rI, mI, EI, gI, wI, MI;
      return II.baf2RxCryo ? {
        Pk: "cryo",
        usePerS: null !== (rI = II.baf2RxCryoUse) && void 0 !== rI ? rI : 0,
        needPerS: null !== (mI = II.baf2RxCryoNeed) && void 0 !== mI ? mI : 0,
        inPerS: null !== (EI = II.baf2RxCryoIn) && void 0 !== EI ? EI : 0,
        stored: null !== (gI = II.baf2RxCryoStored) && void 0 !== gI ? gI : 0,
        makersShort: null !== (wI = II.baf2RxMixersShort) && void 0 !== wI ? wI : 0,
        waterBeside: null !== (MI = II.baf2RxWaterUse) && void 0 !== MI ? MI : 0,
        pct: II.baf2RxWater
      } : {
        Pk: "water",
        usePerS: null !== (JI = II.baf2RxWaterUse) && void 0 !== JI ? JI : 0,
        needPerS: null !== (iI = II.baf2RxWaterNeed) && void 0 !== iI ? iI : 0,
        inPerS: II.baf2RxWaterIn,
        stored: II.baf2RxWaterStored,
        makersShort: null !== (pI = II.baf2RxCondensersShort) && void 0 !== pI ? pI : 0,
        waterBeside: 0,
        pct: II.baf2RxWater
      }
    }

    function Jk(II) {
      const JI = "running" === II.baf2RxState || "idle" === II.baf2RxState;
      return II.baf2RxFormed && II.baf2RxTarget !== II.baf2RxThrottle && JI ? ik(II, II.baf2RxTarget) : null
    }

    function ik(II, JI) {
      const [iI, pI, rI, , , , mI, , EI] = II.baf2RxStats, gI = zx(II, GI), wI = Ik(II), MI = wI.pct / 100, {
        gen: uI,
        out: xI,
        load: kI
      } = function(II, JI, iI, pI) {
        const rI = iI ? Fg : 1,
          mI = Math.min(II.fuelHeat * rI * Math.max(0, Math.min(1, JI)), II.size * rI);
        return {
          gen: mI,
          out: mI,
          load: Rg(mI, II.cooling, pI)
        }
      }({
        fuelHeat: iI,
        cooling: pI,
        size: rI
      }, JI / 100, gI, MI), eI = Ug(mI || Gg(...II.baf2RxDims)), PI = II.baf2RxHeat, DI = Math.abs(kI - PI), LI = function(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mJ.v;
        const mI = iI ? Fg : 1,
          EI = Math.min(II.fuelHeat * mI * JI / 100, II.size * mI),
          gI = EI,
          wI = II.fuelHeat * mI,
          MI = II.cooling * Yg(pI.pct / 100),
          uI = wI > 0 && MI < II.size * mI ? Math.floor(100 * MI / wI) : 100,
          xI = EI * rI - pI.inPerS;
        return {
          out: gI,
          hotAbove: uI >= 100 ? null : Math.max(0, uI),
          waterSecs: pI.pct >= 100 && xI > 1e-6 ? Math.max(0, pI.stored) / xI : null
        }
      }({
        fuelHeat: iI,
        cooling: pI,
        size: rI
      }, JI, gI, {
        pct: wI.pct,
        inPerS: wI.inPerS,
        stored: wI.stored
      }, Bx(wI.Pk));
      return {
        pct: JI,
        out: xI,
        coolPerS: uI * Bx(wI.Pk),
        pelletsPerMin: EI > 0 ? xI / EI * 60 : 0,
        settle: kI,
        settleS: DI > 2 ? eI * Math.log(DI / 2) : 0,
        overheatS: kI > 100 && PI < 100 ? eI * Math.log((kI - PI) / (kI - 100)) : null,
        hotAbove: LI.hotAbove,
        coolantSecs: LI.waterSecs
      }
    }

    function pk(II) {
      return II.baf2RxThrottle <= 0 && "running" !== II.baf2RxState ? 0 : ik(II, II.baf2RxTarget).pelletsPerMin / 60
    }

    function rk(II, JI) {
      if (II <= 0 || JI <= 0) return 0;
      const iI = II / JI;
      return iI < .25 ? 1 : iI < .5 ? 2 : iI < .8 ? 3 : 4
    }

    function mk(II, JI) {
      const iI = {};
      for (const [pI, rI] of Object.entries(JI.params)) iI[pI] = "time" === pI ? Mm(II, rI) : "amount" === pI ? xw(rI) : String(Math.round(rI));
      return II(JI.key, iI)
    }

    function Ek(II, JI) {
      return {
        key: `${lx}${II}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: JI
      }
    }

    function gk(II) {
      var JI;
      const iI = zx(II, GI),
        pI = "running" === II.baf2RxState,
        rI = Bg(II),
        mI = II.baf2RxHeat;
      var EI;
      if (pI && mI > ng) return {
        key: null !== (EI = rI.fix) && void 0 !== EI ? EI : `${lx}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const gI = pI ? ik(II, II.baf2RxTarget).coolantSecs : null,
        wI = "cryo" === Ik(II).Pk;
      if (null !== gI && gI >= 1 && gI <= 30) return Ek(wI ? "rxWarnCryo" : "rxWarnWater", "bad");
      const MI = bg(Gg(...II.baf2RxDims)).waste,
        uI = pI ? mw(II, MI, pk(II)).fullInS : null;
      if (null !== uI && uI <= 120 && II.baf2RxWaste >= .5 * MI) return Ek("rxWarnWaste", "warn");
      if (null !== gI && gI >= 1) return Ek(wI ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: gI
      });
      const xI = "noWater" === II.baf2RxState && mI > ng;
      if (II.baf2RxDamage >= 1 && !xI) return Ek("rxDamagedHeals", "warn", {
        pct: II.baf2RxDamage
      });
      if (II.baf2RxCryoCut) return Ek("rxFix_cryoCut", "warn");
      const kI = Ik(II);
      if ("noWater" === II.baf2RxState && "cryo" === kI.Pk) return Ek("noWater" === II.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const eI = rI.fix === `${lx}rxFix_scramCool` || "idle" === II.baf2RxState && II.baf2RxTarget <= 0;
      if (eI && II.baf2RxFuel <= 0) return Ek("rxFix_noFuel", "warn");
      if (eI && II.baf2RxWaterIn <= 0 && (null !== (JI = II.baf2RxCryoIn) && void 0 !== JI ? JI : 0) <= 0) return Ek("rxFix_noWater", "warn");
      const PI = rI.fix === `${lx}rxFix_scramCool` ? Jw(II) : null;
      if (null !== PI) return {
        key: PI.key,
        params: {
          amount: PI.amount
        },
        tone: "info"
      };
      if ("running" !== II.baf2RxState && "idle" !== II.baf2RxState && null !== rI.fix) return {
        key: rI.fix,
        params: {},
        tone: "scram" === II.baf2RxState ? "info" : xI ? "bad" : "warn"
      };
      var DI;
      if ("idle" === II.baf2RxState && II.baf2RxTarget <= 0) return {
        key: null !== (DI = rI.fix) && void 0 !== DI ? DI : `${lx}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const LI = II.baf2RxCryoStarved;
      if ("cryo" === kI.Pk && LI && kI.needPerS > 0 && kI.usePerS < vx * kI.needPerS) return Ek("noWater" === LI ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const XI = "cryo" === kI.Pk,
        HI = kI.needPerS > 0 && kI.usePerS < vx * kI.needPerS;
      if (XI ? HI || kI.makersShort > 0 && kI.pct < 100 : kI.pct < 100) {
        const JI = XI && HI ? Math.floor(100 * kI.usePerS / kI.needPerS) : Math.min(100, kI.pct);
        if (kI.makersShort > 0) {
          return Ek(`${XI?"rxCryoShortLine":"rxWaterShortLine"}${1===kI.makersShort?"One":""}${!XI&&II.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: JI,
            count: kI.makersShort
          })
        }
        return Ek(XI ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: JI
        })
      }
      const qI = function(II) {
        const [JI, iI, pI] = II.baf2RxStats, rI = Ik(II), mI = Qg({
          fuelHeat: JI,
          cooling: iI,
          size: pI
        }, "cryo" === rI.Pk ? mJ.h : 1, !0);
        return Math.max(0, mI * Bx(rI.Pk) - rI.inPerS)
      }(II);
      if (iI && qI > 0) return Ek("cryo" === kI.Pk ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(qI)
      });
      if (mI >= ag) return Ek("rxHotLine", "warn");
      const hI = ik(II, II.baf2RxTarget);
      var ZI;
      if (null !== hI.overheatS) return Ek("rxWillOverheat", "bad", {
        pct: II.baf2RxTarget,
        time: hI.overheatS,
        safe: null !== (ZI = hI.hotAbove) && void 0 !== ZI ? ZI : 100
      });
      if (Math.abs(hI.settle - mI) >= 3) return Ek("rxSettling", "info", {
        pct: II.baf2RxTarget,
        heat: Math.round(hI.settle),
        time: hI.settleS
      });
      const KI = Jw(II);
      if (null !== KI) return {
        key: KI.key,
        params: {
          amount: KI.amount
        },
        tone: "info"
      };
      const yI = function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== JI && ("running" !== JI || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === II.rods ? `${lg}rxLimitNoRods` : `${lg}rxLimit_${dg(II)}`
      }({
        rods: II.baf2RxStats[3],
        ...Iw(II)
      }, II.baf2RxState, II.baf2RxOut >= vx * II.baf2RxMaxNow, !1);
      if (yI === `${lx}rxLimit_size`) {
        const [JI, , iI, pI] = II.baf2RxStats, rI = pI > 0 && JI > 0 ? Math.ceil(iI / (JI / pI) - 1e-9) : pI, mI = II.baf2RxDims.every((II => II >= Vi("reactor").max));
        if (rI < pI) return Ek(mI ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: rI,
          have: pI
        });
        if (mI) return Ek("rxLimit_sizeMax", "info")
      }
      return null !== yI ? {
        key: yI,
        params: {},
        tone: "info"
      } : Ek("rxSteady", "ok", {
        pct: II.baf2RxTarget
      })
    }

    function wk(II) {
      var JI;
      if (II.melted) return Ek("rxMeltedBody", "bad");
      if (-1 === II.bad) return Ek("rxFix_noRoom", "warn");
      if (II.bad > 0) return Ek(1 === II.bad ? "rxBadOne" : "rxBad", "warn", {
        count: II.bad
      });
      if (II.left > 0) {
        const JI = 1 === II.left ? "One" : "";
        return Ek(II.canFill ? `rxPlanLeft${JI}` : `rxPlanLeftNoFill${JI}`, "info", {
          count: II.left
        })
      }
      if (0 === II.rods) return Ek("rxLimitNoRods", "warn");
      const iI = null !== (JI = II.idle) && void 0 !== JI ? JI : 0;
      return iI > 0 ? Ek(1 === iI ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: iI
      }) : Ek("rxPlanReady", "ok")
    }

    function Mk(II) {
      return Math.floor(Math.max(0, II[1] - 1) / 2)
    }

    function uk(II) {
      if (II >= fg && II < sg) {
        const JI = II - fg;
        return {
          key: 0 === JI ? `${lx}rxWhy_rodAlone` : 1 === JI ? `${lx}rxWhy_rodOne` : `${lx}rxWhy_rod`,
          params: {
            count: String(JI),
            heat: String(Xg * (1 + Hg * JI))
          }
        }
      }
      return II === sg ? {
        key: `${lx}rxWhy_channel`,
        params: {
          amount: String(hg)
        }
      } : II === tg ? {
        key: `${lx}rxWhy_deadChannel`,
        params: {}
      } : II === Sg ? {
        key: `${lx}rxWhy_graphite`,
        params: {}
      } : {
        key: `${lx}rxWhy_core`,
        params: {}
      }
    }
    const xk = "buildAFactory2Game:";

    function kk(II, JI) {
      return 0 !== (II.baf2RxFlags & JI)
    }

    function ek(II) {
      let {
        status: JI,
        pending: iI,
        store: pI,
        explain: rI
      } = II;
      const {
        t: mI
      } = (0, Lr.D)(), EI = kk(JI, WI), gI = JI.baf2RxTarget, wI = JI.baf2RxThrottle, MI = function(II) {
        return {
          press: () => {
            II.throttlePress()
          },
          drag: JI => {
            II.throttleDrag(JI)
          },
          release: () => {
            II.throttleRelease()
          }
        }
      }(pI), uI = null === (xI = ik(JI, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, xI - 10),
        red: xI
      };
      var xI;
      return (0, xm.jsxs)("div", {
        className: kr()("Baf2RxThrottle", {
          Off: EI
        }),
        onClick: () => {
          EI && rI(`${xk}rxWhy_startFirst`)
        },
        children: [(0, xm.jsx)("span", {
          className: "HideNarrow",
          children: mI(`${xk}rxThrottle`)
        }), (0, xm.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, xm.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: gI,
            disabled: EI,
            style: EI ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": mI(`${xk}rxThrottle`),
            onPointerDown: () => {
              MI.press();
              const II = () => {
                window.removeEventListener("pointerup", II), window.removeEventListener("pointercancel", II), MI.release()
              };
              window.addEventListener("pointerup", II), window.addEventListener("pointercancel", II)
            },
            onKeyUp: MI.release,
            onChange: II => {
              MI.drag(Number(II.target.value))
            }
          }), (0, xm.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${uI.amber}%, #ffb020 ${uI.amber}% ${uI.red}%, #ff3b30 ${uI.red}%)`
            },
            "aria-hidden": "true"
          }), (0, xm.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${wI}% + ${8*(1-wI/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, xm.jsxs)("b", {
          children: [`${gI}%`, (0, xm.jsx)("i", {
            className: kr()("Baf2RxPendingDot", {
              On: iI
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function Pk(II) {
      let {
        status: JI
      } = II;
      const {
        t: iI
      } = (0, Lr.D)(), pI = ik(JI, JI.baf2RxTarget), rI = Ik(JI).Pk, mI = iI("cryo" === rI ? `${xk}rxRateCryo` : `${xk}rxRateWater`, {
        rate: Rx(pI.coolPerS)
      }), EI = iI(`${xk}rxChain`, {
        pct: String(JI.baf2RxTarget),
        out: xw(pI.out),
        heat: String(Math.round(pI.settle)),
        coolant: mI
      }), gI = null !== pI.coolantSecs ? pI.coolantSecs >= 1 ? iI("cryo" === rI ? `${xk}rxThrottleCryoOut` : `${xk}rxThrottleWaterOut`, {
        time: Mm(iI, pI.coolantSecs)
      }) : iI("cryo" === rI ? `${xk}rxThrottleCryoDry` : `${xk}rxThrottleWaterDry`) : null;
      return (0, xm.jsxs)("p", {
        className: "Baf2RxChain",
        children: [EI, null !== gI ? (0, xm.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", gI]
        }) : (0, xm.jsxs)("span", {
          children: [" \xb7 ", iI(`${xk}rxChainPellets`, {
            amount: kw(pI.pelletsPerMin)
          })]
        })]
      })
    }

    function Dk(II) {
      let {
        view: JI,
        store: iI,
        explain: rI,
        explainOnce: mI
      } = II;
      const {
        t: EI
      } = (0, Lr.D)(), {
        status: gI
      } = JI, [wI, MI] = (0, pI.useState)(!1), uI = kk(gI, WI), kI = kk(gI, GI), eI = !kk(gI, fI), PI = gI.baf2RxHeat > 100;
      return (0, xm.jsxs)(xm.Fragment, {
        children: [(0, xm.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, xm.jsx)(ek, {
            status: gI,
            pending: JI.throttlePending,
            store: iI,
            explain: rI
          }), (0, xm.jsx)(Ux, {
            on: kI,
            label: kI ? EI(`${xk}rxOdLeft`, {
              time: Mm(EI, gI.baf2RxOdLeft)
            }) : EI(`${xk}rxOverdrive`),
            locked: eI,
            pending: 0 !== (JI.pendingFlags & GI),
            toggle: () => {
              eI ? rI(`${xk}rxOverdriveTier`, {
                amount: String(xI(13))
              }) : kI ? iI.setFlag(GI, !1) : JI.odConfirmed ? iI.setFlag(GI, !0) : MI(!0)
            }
          }), uI || JI.startGuard ? (0, xm.jsx)(ME.u, {
            disabled: JI.busy.has("start") || JI.startGuard,
            onClick: () => {
              iI.tap("start", (() => {
                iI.setFlag(WI, !1)
              }))
            },
            children: EI(JI.startGuard ? `${xk}rxStarting` : `${xk}rxStart`)
          }) : (0, xm.jsx)("span", {
            className: kr()("Baf2RxScram", {
              Pulse: PI
            }),
            children: (0, xm.jsx)(ME.Q, {
              onClick: () => {
                iI.shutDown()
              },
              children: EI(`${xk}rxScram`)
            })
          })]
        }), (0, xm.jsx)(Pk, {
          status: gI
        }), wI && (0, xm.jsx)(dx, {
          id: "baf2RxOdTitle",
          title: `${xk}rxOdConfirmTitle`,
          body: `${xk}rxOdConfirmBody`,
          yes: `${xk}rxOdConfirm`,
          cancel: () => {
            MI(!1)
          },
          confirm: () => {
            MI(!1), iI.tap("odConfirm", (() => {
              iI.confirmOverdrive(), iI.setFlag(GI, !0)
            })), mI(`${xk}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Lk(II) {
      let {
        view: JI,
        store: iI,
        keepSize: pI
      } = II;
      const {
        t: rI
      } = (0, Lr.D)(), {
        status: mI
      } = JI;
      return (0, xm.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, xm.jsx)(Qx, {
          kind: "reactor",
          dims: JI.dims,
          cap: mI.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: II => {
            iI.resize(II)
          }
        }), pI ? (0, xm.jsx)(ME.k, {
          onClick: pI,
          children: rI(`${xk}rxKeepSize`)
        }) : (0, xm.jsxs)(xm.Fragment, {
          children: [(0, xm.jsx)(Ux, {
            on: JI.guide,
            label: rI(`${xk}rxGuide`),
            toggle: () => {
              iI.toggleGuide()
            }
          }), kk(mI, tI) && (0, xm.jsx)(Ux, {
            on: JI.starter,
            label: rI(`${xk}rxStarter`),
            toggle: () => {
              iI.toggleStarter()
            }
          }), (0, xm.jsx)(sx, {
            status: mI,
            store: iI,
            busy: JI.busy.has("fill")
          })]
        })]
      })
    }

    function Xk(II) {
      let {
        need: JI,
        kind: iI = "reactor",
        explain: pI
      } = II;
      const {
        t: rI
      } = (0, Lr.D)(), mI = JI.length <= 3, EI = JI.reduce(((II, JI) => {
        let [, iI] = JI;
        return II + iI
      }), 0);
      return (0, xm.jsxs)("div", {
        className: kr()("Baf2RxParts", {
          Compact: !mI
        }),
        onClick: () => {
          pI("battery" === iI ? `${xk}batWhy_store` : `${xk}rxShellHint`)
        },
        children: [EI > 0 && (0, xm.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === EI ? rI(`${xk}rxBlocksOne`) : rI(`${xk}rxBlocks`, {
            blocks: String(EI)
          })
        }), 0 === JI.length ? (0, xm.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: rI("battery" === iI ? `${xk}batPartsDone` : `${xk}rxShellDone`)
        }) : pw(JI).map((II => {
          let [JI, iI, pI] = II;
          const EI = function(II) {
            const JI = ww[II];
            if (void 0 === JI) return null;
            const [iI, pI, rI] = Ew[JI].colour.map((II => Math.round(255 * II)));
            return `rgb(${iI}, ${pI}, ${rI})`
          }(JI);
          return (0, xm.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Yr.e)(rI, JI),
            children: [(0, xm.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === EI ? {
                visibility: "hidden"
              } : {
                background: EI
              },
              title: rI(`${xk}rxShopGhost`)
            }), (0, xm.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, xm.jsx)(Hr.e, {
                itemName: JI,
                amount: 0
              })
            }), (0, xm.jsx)("span", {
              className: "Baf2RxChipName",
              children: mI ? `${iI} ${gI=(0,Yr.e)(rI,JI),gI.replace(/^(Reactor|Battery) (?=\S)/,"")}` : iI
            }), pI >= iI ? (0, xm.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, xm.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: mI ? rI(`${xk}rxShopShort`, {
                count: String(iI - pI)
              }) : "\u2212" + (iI - pI)
            })]
          }, JI);
          var gI
        }))]
      })
    }
    const Hk = "buildAFactory2Game:";

    function qk(II) {
      var JI, iI, rI, mI, EI, gI, wI;
      let {
        store: MI,
        close: uI
      } = II;
      const {
        t: xI
      } = (0, Lr.D)(), kI = ZE(), eI = ax(MI), {
        explained: PI,
        explain: DI
      } = bx("baf2RxExplained"), LI = (0, pI.useCallback)(((II, JI) => {
        DI(xI(II, JI))
      }), [DI, xI]), XI = null === eI || void 0 === eI ? void 0 : eI.status, HI = !0 === (null === XI || void 0 === XI ? void 0 : XI.baf2BatReadOnly), qI = II => {
        XI && kI.send(VI, bI(XI.baf2BatAt, II))
      }, [hI, ZI, KI] = null !== (JI = null === eI || void 0 === eI ? void 0 : eI.dims) && void 0 !== JI ? JI : [0, 0, 0], yI = xw(null !== (iI = null === eI || void 0 === eI ? void 0 : eI.capacity) && void 0 !== iI ? iI : 0), cI = !0 === (null === XI || void 0 === XI ? void 0 : XI.baf2BatFormed), nI = null !== (rI = null === XI || void 0 === XI ? void 0 : XI.baf2BatStored) && void 0 !== rI ? rI : 0, CI = Math.max(1, null !== (mI = null === XI || void 0 === XI ? void 0 : XI.baf2BatIslandCap) && void 0 !== mI ? mI : 1), FI = Math.min(100, 100 * nI / CI), NI = null === XI || void 0 === XI ? void 0 : XI.baf2BatNetPerS, AI = function(II, JI, iI) {
        return iI > 0 && JI >= iI ? "full" : void 0 !== II && II >= .05 ? "charging" : void 0 !== II && II <= -.05 && JI > 0 ? "draining" : "steady"
      }(NI, nI, null !== (EI = null === XI || void 0 === XI ? void 0 : XI.baf2BatIslandCap) && void 0 !== EI ? EI : 0), WI = null !== (gI = null === XI || void 0 === XI ? void 0 : XI.baf2BatMadePerS) && void 0 !== gI ? gI : 0, GI = null !== (wI = null === XI || void 0 === XI ? void 0 : XI.baf2BatUsedPerS) && void 0 !== wI ? wI : 0;
      let jI, oI = {},
        fI = "info";
      if (XI)
        if (cI) "charging" === AI ? (jI = `${Hk}batLine_charging`, oI = {
          time: Mm(xI, (CI - nI) / Math.max(.05, null !== NI && void 0 !== NI ? NI : 0))
        }, fI = "ok") : "draining" === AI ? (jI = `${Hk}batLine_draining`, oI = {
          time: Mm(xI, nI / Math.max(.05, -(null !== NI && void 0 !== NI ? NI : 0)))
        }, fI = "warn") : jI = "full" === AI ? `${Hk}batLine_full` : nI <= 0 && GI > 0 ? `${Hk}batLine_empty` : `${Hk}batLine_steady`;
        else {
          var sI;
          const II = wk({
            left: XI.baf2BatNeed.reduce(((II, JI) => {
              let [, iI] = JI;
              return II + iI
            }), 0),
            bad: XI.baf2BatBad,
            rods: 1,
            canFill: !0 === XI.baf2BatCanFill,
            melted: !1
          });
          jI = II.key, oI = {
            count: String(null !== (sI = II.params.count) && void 0 !== sI ? sI : 0)
          }, fI = II.tone
        }
      else jI = `${Hk}batLine_steady`;
      const tI = Math.max(WI, GI, 1);
      return (0, xm.jsx)(wE.c, {
        close: uI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, xm.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, xm.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xm.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, xm.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, xm.jsx)(Hr.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, xm.jsxs)("div", {
                children: [(0, xm.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: xI(`${Hk}batTitle`)
                }), XI && (0, xm.jsxs)("p", {
                  className: kr()("Baf2RxSubtitle", {
                    good: cI && "charging" === AI,
                    warn: cI && "draining" === AI
                  }),
                  children: [hI, "\xd7", ZI, "\xd7", KI, " \xb7 ", xI(cI ? `${Hk}batState_${AI}` : `${Hk}rxSubPlanShort`)]
                })]
              })]
            }), (0, xm.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [XI && !HI && (0, xm.jsx)(Ox, {
                kind: "battery",
                cap: cI ? yI : void 0,
                busy: null === eI || void 0 === eI ? void 0 : eI.busy.has("apart"),
                apart: () => {
                  MI.tap("apart", (() => {
                    qI("apart")
                  }))
                }
              }), (0, xm.jsx)(ME.l, {
                onClick: uI
              })]
            })]
          }), eI && XI && (0, xm.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, xm.jsxs)("div", {
              className: kr()("Baf2RxFlow Baf2BatFlow", {
                Plan: !cI
              }),
              children: [(0, xm.jsx)(Nx, {
                kind: "Power",
                label: xI(`${Hk}batMade`),
                number: cI ? `\u26a1 ${xw(WI)}/s` : "\u2014",
                note: xI(`${Hk}batMadeNote`),
                share: cI ? WI / tI : void 0,
                onExplain: () => {
                  LI(`${Hk}batWhy_made`)
                }
              }), (0, xm.jsx)(Ax, {
                kind: "Power",
                step: cI ? rk(WI, tI) : 0,
                planned: !cI
              }), (0, xm.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  LI(`${Hk}batWhy_store`)
                },
                children: [(0, xm.jsx)(Vx, {
                  max: 100,
                  bands: [{
                    upTo: cI ? FI : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, xm.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, xm.jsx)("b", {
                    className: "Baf2BatStored",
                    children: cI ? xI(`${Hk}batStoredOf`, {
                      amount: xw(nI),
                      cap: xw(XI.baf2BatIslandCap)
                    }) : xI(`${Hk}batWillHold`, {
                      cap: yI
                    })
                  }), (0, xm.jsx)("span", {
                    children: xI(`${Hk}batAdds`, {
                      cap: yI
                    })
                  }), cI && (0, xm.jsx)("small", {
                    children: xI(`${Hk}batBreakNote`, {
                      cap: yI
                    })
                  })]
                })]
              }), (0, xm.jsx)(Ax, {
                kind: "Power",
                step: cI ? rk(GI, tI) : 0,
                planned: !cI
              }), (0, xm.jsx)(Nx, {
                kind: "Power",
                label: xI(`${Hk}batUsed`),
                number: cI ? `\u26a1 ${xw(GI)}/s` : "\u2014",
                note: xI(`${Hk}batUsedNote`),
                share: cI ? GI / tI : void 0,
                onExplain: () => {
                  LI(`${Hk}batWhy_used`)
                }
              })]
            }), (0, xm.jsx)(Wx, {
              text: xI(jI, oI),
              tone: fI,
              explained: PI
            }), HI ? (0, xm.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: xI(`${Hk}rxNotYours`)
            }) : !cI && (0, xm.jsxs)(xm.Fragment, {
              children: [(0, xm.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, xm.jsx)(Qx, {
                  kind: "battery",
                  dims: eI.dims,
                  cap: XI.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: II => {
                    MI.resize(II)
                  }
                }), (0, xm.jsx)(Ux, {
                  on: eI.guide,
                  label: xI(`${Hk}rxGuide`),
                  toggle: () => {
                    MI.toggleGuide()
                  }
                }), XI.baf2BatCanFill && (0, xm.jsx)(ME.p, {
                  disabled: !rw("battery", XI.baf2BatNeed) || eI.busy.has("fill"),
                  onClick: () => {
                    MI.tap("fill", (() => {
                      qI("fill")
                    }))
                  },
                  children: xI(`${Hk}rxFill`)
                })]
              }), (0, xm.jsx)(Xk, {
                need: XI.baf2BatNeed,
                kind: "battery",
                explain: LI
              })]
            })]
          })]
        })
      })
    }
    const hk = "buildAFactory2Game:",
      Zk = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Kk(II, JI) {
      return II === og ? null : JI ? "#4a4440" : II < sg ? Zk[II - fg] : II === sg ? "#3fd0f0" : II === tg ? "#2c3e4c" : "#55585e"
    }

    function yk(II) {
      let {
        inner: JI,
        looks: iI,
        layer: pI,
        setLayer: rI,
        glow: mI,
        melted: EI,
        explain: gI
      } = II;
      const {
        t: wI
      } = (0, Lr.D)(), [MI, uI, xI] = JI, kI = Math.max(0, Math.min(uI - 1, pI)), eI = [];
      for (let DI = 0; DI < xI; DI++)
        for (let II = 0; II < MI; II++) {
          var PI;
          const JI = null !== (PI = iI[(kI * xI + DI) * MI + II]) && void 0 !== PI ? PI : og,
            pI = Kk(JI, EI),
            rI = JI >= fg && JI < sg;
          eI.push(null === pI ? (0, xm.jsx)("circle", {
            cx: II + .5,
            cy: DI + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${II},${DI}`) : (0, xm.jsx)("rect", {
            x: II + .06,
            y: DI + .06,
            width: .88,
            height: .88,
            fill: pI,
            opacity: rI && !EI ? .5 + .5 * mI : 1,
            onClick: II => {
              II.stopPropagation();
              const iI = uk(JI);
              gI(iI.key, iI.params)
            }
          }, `${II},${DI}`))
        }
      return (0, xm.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, xm.jsx)("svg", {
          className: kr()("Baf2RxMapGrid", {
            Melted: EI
          }),
          viewBox: `0 0 ${Math.max(1,MI)} ${Math.max(1,xI)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": wI(`${hk}rxWhy_core`),
          onClick: () => {
            gI(`${hk}rxWhy_core`, {})
          },
          children: eI
        }), uI > 1 && (0, xm.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, xm.jsx)("button", {
            type: "button",
            "aria-label": wI(`${hk}rxLayerDown`),
            disabled: kI <= 0,
            onClick: () => {
              rI(kI - 1)
            },
            children: "\u25bc"
          }), (0, xm.jsxs)("span", {
            children: [(0, xm.jsx)("span", {
              className: "HideNarrow",
              children: wI(`${hk}rxLayer`, {
                n: String(kI + 1),
                of: String(uI)
              })
            }), (0, xm.jsx)("span", {
              className: "ShowNarrow",
              children: wI(`${hk}rxLayerShort`, {
                n: String(kI + 1),
                of: String(uI)
              })
            })]
          }), (0, xm.jsx)("button", {
            type: "button",
            "aria-label": wI(`${hk}rxLayerUp`),
            disabled: kI >= uI - 1,
            onClick: () => {
              rI(kI + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const ck = "buildAFactory2Game:",
      nk = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: Cg,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: zg,
        kind: "red"
      }],
      Ck = [50, Cg, 100];

    function Fk(II) {
      let {
        stats: JI,
        t: iI,
        explain: pI
      } = II;
      const rI = dg(JI),
        mI = Math.max(1, JI.fuelHeat, JI.cooling, JI.size),
        EI = [
          ["fuel", `${ck}rxBarRods`, JI.fuelHeat],
          ["cooling", `${ck}rxBarCooling`, JI.cooling],
          ["size", `${ck}rxBarSize`, JI.size]
        ];
      return (0, xm.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          pI(`${ck}rxWhy_bars`)
        },
        children: [(0, xm.jsx)("span", {
          className: "Baf2RxMostLine",
          children: iI(`${ck}rxMost`, {
            amount: xw(Math.min(JI.fuelHeat, JI.cooling, JI.size))
          })
        }), (0, xm.jsx)("span", {
          className: "Baf2RxMostBars",
          children: EI.map((II => {
            let [JI, pI, EI] = II;
            return (0, xm.jsxs)("span", {
              className: kr()("Baf2RxMostBar", JI, {
                Low: JI === rI
              }),
              children: [(0, xm.jsx)("small", {
                children: iI(pI)
              }), (0, xm.jsx)("i", {
                children: (0, xm.jsx)("b", {
                  style: {
                    width: 100 * EI / mI + "%"
                  }
                })
              })]
            }, JI)
          }))
        })]
      })
    }

    function Nk(II) {
      var JI;
      let {
        view: iI,
        heat: rI,
        settle: mI,
        settleLine: EI,
        settleBad: gI,
        explain: wI
      } = II;
      const {
        t: MI
      } = (0, Lr.D)(), {
        status: uI
      } = iI, xI = uI.baf2RxAt.join(","), [kI, eI] = (0, pI.useState)((() => Mk(iI.inner)));
      (0, pI.useEffect)((() => {
        eI(Mk(iI.inner))
      }), [xI, iI.inner[1]]);
      const PI = null !== (JI = iI.plan) && void 0 !== JI ? JI : Iw(uI),
        DI = iI.plan ? iI.plan.powerPerUnit : uI.baf2RxStats[8],
        LI = null === rI ? null : "alarm" === (XI = vg(uI)) ? "red" : "hot" === XI ? "hot" : "warm" === XI ? "warm" : "cold";
      var XI;
      const HI = !uI.baf2RxFormed && function(II, JI) {
          return 0 !== (II.baf2RxFlags & JI)
        }(uI, jI),
        qI = uI.baf2RxDamage,
        hI = uI.baf2RxDamageTrend;
      return (0, xm.jsxs)("div", {
        className: kr()("Baf2RxCore", null !== LI && void 0 !== LI ? LI : "plan"),
        children: [(0, xm.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, xm.jsx)(yk, {
            inner: iI.inner,
            looks: iI.looks,
            layer: kI,
            setLayer: eI,
            glow: uI.baf2RxFormed ? uI.baf2RxThrottle / 100 : 1,
            melted: HI,
            explain: wI
          }), (0, xm.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              wI(`${ck}rxWhy_heat`)
            },
            children: [null !== rI ? (0, xm.jsxs)(xm.Fragment, {
              children: [(0, xm.jsx)("b", {
                children: MI(`${ck}rxHeatPct`, {
                  pct: String(rI)
                })
              }), (0, xm.jsx)("span", {
                className: kr()("Baf2RxBand", LI),
                children: MI(`${ck}rxBand_${LI}`)
              })]
            }) : (0, xm.jsx)("b", {
              children: MI(`${ck}rxHeat`)
            }), null !== EI && (0, xm.jsx)("span", {
              className: kr()("Baf2RxSettle", {
                Bad: gI
              }),
              children: EI
            }), qI >= 1 && (0, xm.jsxs)("span", {
              className: kr()("Baf2RxDamage", hI),
              children: [MI(`${ck}rxDamageLine`, {
                pct: String(qI)
              }), " \xb7 ", MI(`${ck}rxDamage_${hI}`), (0, xm.jsx)("i", {
                children: (0, xm.jsx)("b", {
                  style: {
                    width: `${Math.min(100,qI)}%`
                  }
                })
              })]
            })]
          }), (0, xm.jsx)(Vx, {
            max: zg,
            bands: nk,
            ticks: Ck,
            now: rI,
            settle: mI,
            settleTone: gI ? "bad" : null,
            onExplain: () => {
              wI(`${ck}rxWhy_heat`)
            }
          })]
        }), (0, xm.jsx)(Fk, {
          stats: PI,
          t: MI,
          explain: wI
        }), DI > 0 && (0, xm.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            wI(`${ck}rxWhy_perPellet`)
          },
          children: MI(`${ck}rxPerPellet`, {
            amount: xw(DI)
          })
        })]
      })
    }

    function Ak(II, JI) {
      var iI;
      if (!II.baf2RxStore) return {
        note: JI(`${ck}rxUpTo`, {
          amount: xw(II.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [pI, rI] = II.baf2RxStore, mI = rI > 0 ? pI / rI : 0, EI = String(Math.floor(100 * mI)), gI = null !== (iI = II.baf2RxStoreNetPerS) && void 0 !== iI ? iI : 0, wI = function(II) {
        var JI, iI;
        const [pI, rI] = null !== (JI = II.baf2RxStore) && void 0 !== JI ? JI : [0, 0], mI = null !== (iI = II.baf2RxStoreNetPerS) && void 0 !== iI ? iI : 0;
        return rI > 0 && pI >= rI - 1 ? "running" === II.baf2RxState ? `${lx}rxStoreFull` : `${lx}rxStoreFullOnly` : mI > .05 ? `${lx}rxStoreLine` : mI < -.05 ? "running" === II.baf2RxState ? `${lx}rxStoreUsesMore` : `${lx}rxStoreDraining` : `${lx}rxStorePct`
      }(II);
      return {
        note: JI(wI, wI === `${ck}rxStoreLine` ? {
          pct: EI,
          time: Mm(JI, (rI - pI) / gI)
        } : {
          pct: EI
        }),
        share: mI
      }
    }

    function Vk(II) {
      let {
        view: JI,
        explain: iI,
        preview: pI
      } = II;
      const {
        t: rI
      } = (0, Lr.D)(), {
        status: mI
      } = JI, EI = bg(Gg(...JI.dims)), gI = pk(mI), wI = Math.min(Math.round(mI.baf2RxFuel), EI.fuel), MI = "running" === mI.baf2RxState, uI = MI ? rk(mI.baf2RxOut, mI.baf2RxMaxNow) : 0, xI = function(II, JI, iI) {
        const pI = Ik(II),
          rI = "cryo" === pI.Pk,
          mI = iI ? iI.coolantSecs : pI.pct >= 100 && II.baf2RxOut >= 1 ? ik(II, II.baf2RxThrottle).coolantSecs : null;
        let EI, gI = !1;
        if (pI.pct < 100) {
          const iI = 1 === pI.makersShort,
            mI = !rI && II.baf2RxCryoOpen ? "OrCryo" : "";
          EI = pI.makersShort > 0 ? JI(rI ? `${ck}rxCryoAddMixer${iI?"":"s"}` : `${ck}rxWaterAddCondenser${iI?"":"s"}${mI}`, {
            count: String(pI.makersShort)
          }) : JI(`${ck}rxWaterNeeds`, {
            rate: Rx(pI.needPerS)
          })
        } else if (null !== mI) EI = JI(`${ck}rxWaterRunsOut`, {
          time: Mm(JI, mI)
        });
        else if (pI.waterBeside > 0) EI = JI(`${ck}rxCryoPlusWater`, {
          rate: Rx(pI.waterBeside)
        });
        else {
          const II = function(II) {
            return II.inPerS <= 0 ? "rxWaterNoSupply" : II.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(pI);
          gI = "rxWaterNoSupply" === II, EI = JI(`${ck}${II}`, {
            amount: xw(pI.stored)
          })
        }
        return {
          kind: rI ? "Cryo" : "Water",
          label: JI(rI ? `${ck}rxCryo` : `${ck}rxWater`),
          number: `${Rx(pI.usePerS)}/s`,
          preview: iI ? `${Rx(iI.coolPerS)}/s` : null,
          note: EI,
          tone: "noWater" === II.baf2RxState ? "danger" : gI ? "warn" : (wI = pI.pct, MI = mI, wI < 100 ? "danger" : null === MI ? null : MI < 300 ? "danger" : "warn"),
          share: pI.pct / 100,
          why: rI ? `${ck}rxWhy_cryo` : `${ck}rxWhy_water`,
          short: pI.pct < 100
        };
        var wI, MI
      }(mI, rI, pI), kI = mw(mI, EI.waste, gI), eI = Ak(mI, rI), PI = ik(mI, mI.baf2RxTarget), DI = MI && Math.abs(PI.settle - mI.baf2RxHeat) >= 3, LI = pI ? pI.pelletsPerMin / 60 : null;
      return (0, xm.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, xm.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, xm.jsx)(Nx, {
            kind: "Fuel",
            label: rI(`${ck}rxFuel`),
            number: String(wI),
            preview: null !== LI && LI > 0 && mI.baf2RxFuel > 0 ? Mm(rI, mI.baf2RxFuel / LI) : null,
            note: mI.baf2RxFuel <= 0 ? rI(`${ck}rxFuelEmpty`) : gI > 0 ? rI(`${ck}rxFuelLeft`, {
              time: Mm(rI, mI.baf2RxFuel / gI)
            }) : rI(1 === wI ? `${ck}rxFuelPellet` : `${ck}rxFuelPellets`),
            tone: "noFuel" === mI.baf2RxState ? "danger" : mI.baf2RxFuel < 2 ? "warn" : null,
            share: mI.baf2RxFuel / EI.fuel,
            onExplain: () => {
              iI(`${ck}rxWhy_fuel`)
            }
          }), (0, xm.jsx)(Nx, {
            kind: xI.kind,
            label: xI.label,
            number: xI.number,
            preview: xI.preview,
            note: xI.note,
            tone: xI.tone,
            share: xI.share,
            onExplain: () => {
              iI(xI.why)
            }
          })]
        }), (0, xm.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, xm.jsx)(Ax, {
            kind: "Fuel",
            step: uI,
            short: "noFuel" === mI.baf2RxState
          }), (0, xm.jsx)(Ax, {
            kind: xI.kind,
            step: uI,
            short: xI.short || "noWater" === mI.baf2RxState
          })]
        }), (0, xm.jsx)(Nk, {
          view: JI,
          heat: mI.baf2RxHeat,
          settle: Math.min(zg, PI.settle),
          settleLine: DI ? rI(`${ck}rxHeatSettles`, {
            pct: String(Math.round(PI.settle)),
            time: Mm(rI, PI.settleS)
          }) : null,
          settleBad: PI.settle > 100,
          explain: iI
        }), (0, xm.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, xm.jsx)(Ax, {
            kind: "Power",
            step: uI
          }), (0, xm.jsx)(Ax, {
            kind: "Waste",
            step: MI && mI.baf2RxFuel - mI.baf2RxPu > 0 ? uI : 0,
            short: kI.full
          })]
        }), (0, xm.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, xm.jsx)(Nx, {
            kind: "Power",
            label: rI(`${ck}rxPowerOut`),
            number: `\u26a1 ${xw(mI.baf2RxOut)}/s`,
            preview: pI ? xw(pI.out) : null,
            note: eI.note,
            share: eI.share,
            onExplain: () => {
              iI(`${ck}rxWhy_power`)
            }
          }), (0, xm.jsx)(Nx, {
            kind: "Waste",
            label: rI(`${ck}rxWaste`),
            number: `${Math.floor(mI.baf2RxWaste)}/${EI.waste}`,
            note: kI.full ? rI(`${ck}rxWasteFull`) : null !== kI.fullInS ? rI(`${ck}rxWasteFullIn`, {
              time: Mm(rI, kI.fullInS)
            }) : rI(`${ck}rxWasteSpent`),
            tone: "wasteFull" === mI.baf2RxState ? "danger" : kI.full ? "warn" : null,
            share: mI.baf2RxWaste / EI.waste,
            onExplain: () => {
              iI(`${ck}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function bk(II) {
      let {
        view: JI,
        explain: iI
      } = II;
      const {
        t: pI
      } = (0, Lr.D)(), rI = JI.plan;
      if (!rI) return null;
      const mI = rI.fuelHeat <= 0 ? null : rI.cooling > 0 ? Math.min(zg, 100 * rI.fuelHeat / rI.cooling) : zg,
        EI = pI(`${ck}rxPlanAtFull`);
      return (0, xm.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, xm.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, xm.jsx)(Nx, {
            kind: "Fuel",
            label: pI(`${ck}rxFuel`),
            number: pI(`${ck}rxPlanPerMin`, {
              amount: kw(rI.pelletsPerMin)
            }),
            note: pI(`${ck}rxPlanPellets`),
            onExplain: () => {
              iI(`${ck}rxWhy_fuel`)
            }
          }), (0, xm.jsx)(Nx, {
            kind: "Water",
            label: pI(`${ck}rxWater`),
            number: `${Rx(rI.waterPerS)}/s`,
            note: JI.status.baf2RxCryoOpen && rI.waterPerS > 0 ? pI(`${ck}rxPlanOrCryo`, {
              rate: Rx(Qg(rI, mJ.h) * mJ.r)
            }) : EI,
            onExplain: () => {
              iI(`${ck}rxWhy_water`)
            }
          })]
        }), (0, xm.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, xm.jsx)(Ax, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, xm.jsx)(Ax, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, xm.jsx)(Nk, {
          view: JI,
          heat: null,
          settle: mI,
          settleLine: null === mI ? null : pI(`${ck}rxPlanHeat`, {
            pct: String(Math.round(mI))
          }),
          settleBad: null !== mI && mI > 100,
          explain: iI
        }), (0, xm.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, xm.jsx)(Ax, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, xm.jsx)(Ax, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, xm.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, xm.jsx)(Nx, {
            kind: "Power",
            label: pI(`${ck}rxPowerOut`),
            number: `\u26a1 ${xw(rI.max)}/s`,
            note: EI,
            onExplain: () => {
              iI(`${ck}rxWhy_power`)
            }
          }), (0, xm.jsx)(Nx, {
            kind: "Waste",
            label: pI(`${ck}rxWaste`),
            number: pI(`${ck}rxPlanPerMin`, {
              amount: kw(rI.pelletsPerMin)
            }),
            note: pI(`${ck}rxWasteSpent`),
            onExplain: () => {
              iI(`${ck}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Wk = "buildAFactory2Game:";

    function Gk(II, JI) {
      return 0 !== (II.baf2RxFlags & JI)
    }

    function jk(II) {
      var JI, iI;
      let {
        store: rI,
        close: mI
      } = II;
      const {
        t: EI
      } = (0, Lr.D)(), gI = ax(rI), {
        explained: wI,
        hinting: MI,
        explain: uI,
        explainOnce: xI
      } = bx("baf2RxExplained"), kI = (0, pI.useCallback)(((II, JI) => {
        uI(EI(II, JI))
      }), [uI, EI]), eI = (0, pI.useCallback)(((II, JI) => {
        xI(II, EI(II, JI))
      }), [xI, EI]), [PI, DI] = (0, pI.useState)(!1), [LI, XI] = (0, pI.useState)(!1), HI = null === gI || void 0 === gI ? void 0 : gI.status, qI = null === HI || void 0 === HI ? void 0 : HI.baf2RxAt.join(","), hI = !0 === (null === HI || void 0 === HI ? void 0 : HI.baf2RxFormed);
      (0, pI.useEffect)((() => {
        XI(!1), DI(!1)
      }), [qI, hI]), (0, pI.useEffect)((() => () => {
        rI.closed()
      }), [rI]);
      const ZI = void 0 !== HI && Gk(HI, sI),
        KI = HI ? hI ? vg(HI) : null !== gI && void 0 !== gI && gI.plan ? function(II, JI) {
          if (II <= 0) return "off";
          if (JI <= 0) return "alarm";
          const iI = 100 * II / JI;
          return iI < 50 ? "calm" : iI < ag ? "warm" : iI <= 100 ? "hot" : "alarm"
        }(gI.plan.fuelHeat, gI.plan.cooling) : "off" : "off",
        yI = HI ? Bg(HI) : null,
        cI = gI ? hI ? gk(gI.status) : function(II) {
          var JI, iI;
          const {
            status: pI
          } = II;
          return wk({
            left: pI.baf2RxNeed.reduce(((II, JI) => {
              let [, iI] = JI;
              return II + iI
            }), 0),
            bad: pI.baf2RxBad,
            rods: null !== (JI = null === (iI = II.plan) || void 0 === iI ? void 0 : iI.rods) && void 0 !== JI ? JI : 0,
            canFill: Gk(pI, oI),
            melted: Gk(pI, jI),
            idle: II.looks.reduce(((II, JI) => II + (JI === tg ? 1 : 0)), 0)
          })
        }(gI) : null,
        nI = MI && null !== cI && ("ok" === cI.tone || "info" === cI.tone),
        CI = HI ? function(II) {
          const JI = 0 !== (II.baf2RxFlags & WI),
            iI = II.baf2RxHeat < Ng;
          return 0 !== (II.baf2RxFlags & jI) || iI && (JI || !II.baf2RxFormed) ? null : II.baf2RxFormed && !JI ? {
            key: `${lg}rxApartScram`,
            params: {}
          } : {
            key: `${lg}rxApartCooling`,
            params: {
              pct: String(Ng)
            }
          }
        }(HI) : null,
        [FI, NI, AI] = null !== (JI = null === gI || void 0 === gI ? void 0 : gI.dims) && void 0 !== JI ? JI : [0, 0, 0],
        VI = `${FI}\xd7${NI}\xd7${AI}`;
      return (0, xm.jsx)(wE.c, {
        close: mI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, xm.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, xm.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xm.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, xm.jsx)(Yx, {
                mood: KI
              }), (0, xm.jsxs)("div", {
                children: [(0, xm.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: EI(`${Wk}rxTitle`)
                }), gI && (0, xm.jsxs)("p", {
                  className: kr()("Baf2RxSubtitle", hI && (null === yI || void 0 === yI ? void 0 : yI.tone)),
                  children: [hI && !ZI ? (0, xm.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": EI(`${Wk}rxChangeSize`),
                    onClick: () => {
                      if (!HI) return;
                      const II = Gk(HI, WI);
                      var JI;
                      (JI = {
                        scram: II,
                        heat: HI.baf2RxHeat
                      }).scram && JI.heat < Ng ? DI(!0) : kI(II ? `${Wk}rxResizeCooling` : `${Wk}rxResizeHot`, {
                        pct: String(Ng)
                      })
                    },
                    children: [VI, " \u270e"]
                  }) : VI, " \xb7 ", EI(hI ? null !== (iI = null === yI || void 0 === yI ? void 0 : yI.label) && void 0 !== iI ? iI : `${Wk}rxState_running` : `${Wk}rxSubPlanShort`)]
                })]
              })]
            }), (0, xm.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [gI && !ZI && (0, xm.jsx)(Ox, {
                kind: "reactor",
                busy: gI.busy.has("apart"),
                whyNot: CI ? () => {
                  kI(CI.key, CI.params)
                } : null,
                apart: () => {
                  rI.tap("apart", (() => {
                    rI.send("apart")
                  }))
                }
              }), (0, xm.jsx)(ME.l, {
                onClick: mI
              })]
            })]
          }), gI && cI && (0, xm.jsxs)("div", {
            className: "Baf2RxBody",
            children: [hI ? (0, xm.jsx)(Vk, {
              view: gI,
              explain: kI,
              preview: Jk(gI.status)
            }) : (0, xm.jsx)(bk, {
              view: gI,
              explain: kI
            }), (0, xm.jsx)(Wx, {
              text: nI ? `${mk(EI,cI)} ${EI(`${Wk}rxTapHint`)}` : mk(EI, cI),
              tone: cI.tone,
              explained: wI
            }), ZI ? (0, xm.jsxs)(xm.Fragment, {
              children: [(0, xm.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: EI(`${Wk}rxNotYours`)
              }), (0, xm.jsx)(tx, {
                status: gI.status,
                store: rI,
                readOnly: !0
              })]
            }) : hI && !LI ? (0, xm.jsxs)(xm.Fragment, {
              children: [(0, xm.jsx)(Dk, {
                view: gI,
                store: rI,
                explain: kI,
                explainOnce: eI
              }), void 0 !== gI.status.baf2RxLayout && ox(gI.status) && (0, xm.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, xm.jsx)(tx, {
                  status: gI.status,
                  store: rI,
                  readOnly: !1,
                  bare: !0
                }), (0, xm.jsx)(sx, {
                  status: gI.status,
                  store: rI,
                  busy: gI.busy.has("fill")
                })]
              })]
            }) : (0, xm.jsxs)(xm.Fragment, {
              children: [(0, xm.jsx)(Lk, {
                view: gI,
                store: rI,
                keepSize: hI ? () => {
                  XI(!1)
                } : void 0
              }), iw(gI.dims, gI.status.baf2RxDims) && (0, xm.jsx)(Xk, {
                need: gI.status.baf2RxNeed,
                explain: kI
              }), (0, xm.jsx)(tx, {
                status: gI.status,
                store: rI,
                readOnly: !1
              })]
            }), PI && (0, xm.jsx)(dx, {
              id: "baf2ResizeTitle",
              title: `${Wk}rxResizeConfirmTitle`,
              body: `${Wk}rxResizeConfirmBody`,
              yes: `${Wk}rxChangeSize`,
              cancel: () => {
                DI(!1)
              },
              confirm: () => {
                DI(!1), XI(!0)
              }
            })]
          })]
        })
      })
    }
    class fk {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(II) {
        this.view = II;
        for (const JI of this.listeners) JI()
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

    function sk(II) {
      let {
        requests: JI,
        store: iI,
        power: rI,
        water: mI,
        reactor: EI,
        battery: gI,
        collider: wI,
        terminal: MI,
        quests: uI,
        tutorial: xI,
        close: kI,
        leave: eI,
        askIslands: PI,
        showCore: DI,
        openSocial: LI
      } = II;
      const {
        userContext: XI
      } = (0, Dg.b)(), HI = Pg.featureFlags.useSocialFeatures && XI.isLoggedIn(), [qI, hI] = (0, pI.useState)((() => iI.get()));
      (0, pI.useEffect)((() => iI.subscribe((() => {
        hI(iI.get())
      }))), [iI]);
      const ZI = "islands" === (null === qI || void 0 === qI ? void 0 : qI.kind) ? qI.backToCore : void 0;
      return (0, xm.jsxs)(vE, {
        requests: JI,
        children: ["core" === (null === qI || void 0 === qI ? void 0 : qI.kind) && (0, xm.jsx)(Uu, {
          view: qI.core,
          close: kI,
          askIslands: PI
        }), "dropMap" === (null === qI || void 0 === qI ? void 0 : qI.kind) && (0, xm.jsx)(Bu, {
          message: qI.dropMap,
          quests: uI,
          close: kI,
          leave: eI
        }), "islands" === (null === qI || void 0 === qI ? void 0 : qI.kind) && (0, xm.jsx)(Lx, {
          message: qI.islands,
          arrivedAtMs: qI.arrivedAtMs,
          close: ZI ? () => {
            DI(ZI)
          } : kI,
          leave: eI,
          openSocial: HI ? LI : null
        }), "quests" === (null === qI || void 0 === qI ? void 0 : qI.kind) && (0, xm.jsx)(eu, {
          store: uI,
          tutorial: xI,
          close: kI
        }), "transfer" === (null === qI || void 0 === qI ? void 0 : qI.kind) && (0, xm.jsx)(jM, {
          message: qI.transfer,
          arrivedAtMs: qI.arrivedAtMs,
          close: kI,
          leave: eI
        }), "power" === (null === qI || void 0 === qI ? void 0 : qI.kind) && (0, xm.jsx)(XE, {
          store: rI,
          close: kI
        }), "water" === (null === qI || void 0 === qI ? void 0 : qI.kind) && (0, xm.jsx)(lE, {
          store: mI,
          close: kI
        }), "reactor" === (null === qI || void 0 === qI ? void 0 : qI.kind) && (0, xm.jsx)(jk, {
          store: EI,
          close: kI
        }), "battery" === (null === qI || void 0 === qI ? void 0 : qI.kind) && (0, xm.jsx)(qk, {
          store: gI,
          close: kI
        }), "collider" === (null === qI || void 0 === qI ? void 0 : qI.kind) && (0, xm.jsx)(vw, {
          store: wI,
          close: kI
        }), "terminal" === (null === qI || void 0 === qI ? void 0 : qI.kind) && (0, xm.jsx)(Fx, {
          store: MI,
          close: kI,
          send: II => {
            JI.send(EJ, II)
          }
        })]
      })
    }
    var tk = iI(66908);

    function Sk(II, JI) {
      return II.distSq - JI.distSq
    }
    class Tk {
      constructor() {
        this.list = [], this.pool = []
      }
      add(II, JI, iI, pI) {
        let rI = this.pool[this.list.length];
        rI || (rI = {
          x: 0,
          y: 0,
          distSq: 0,
          element: JI,
          liftRem: iI,
          dot: pI
        }, this.pool.push(rI)), rI.x = II.x, rI.y = II.y, rI.distSq = II.distSq, rI.element = JI, rI.liftRem = iI, rI.dot = pI, this.list.push(rI)
      }
    }
    class dk {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = II, this.sizes = new WeakMap, this.observer = new ResizeObserver((II => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const JI of II) {
            const II = JI.borderBoxSize[0];
            "dot" !== JI.target.dataset.crowded && 0 !== II.inlineSize && 0 !== II.blockSize && this.sizes.set(JI.target, {
              width: II.inlineSize,
              height: II.blockSize
            })
          }
        })), this.remPx = 16, this.Px = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.mq = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.mq)
      }
      observe(II) {
        this.observer.observe(II)
      }
      unobserve(II) {
        this.observer.unobserve(II)
      }
      run(II) {
        const JI = II.list;
        JI.sort(Sk);
        const iI = this.pxPerVw,
          pI = this.pxPerVh;
        this.Px.length = 0, this.hud && this.Px.push(...this.hud.boxes(performance.now()));
        for (const mI of JI) {
          var rI;
          const II = this.sizes.get(mI.element);
          let JI = "no";
          if (II && II.width > 0) {
            const rI = mI.x * iI,
              EI = mI.y * pI - mI.liftRem * this.remPx;
            this.fit(rI, EI, II.width, II.height) || (JI = mI.dot && this.fit(rI, EI, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (rI = mI.element.dataset.crowded) && void 0 !== rI ? rI : "no") !== JI && ("no" === JI ? delete mI.element.dataset.crowded : mI.element.dataset.crowded = JI), "hidden" !== JI && (0, tk.c)(mI.element, mI.x, mI.y)
        }
        JI.length = 0
      }
      fit(II, JI, iI, pI) {
        const rI = II - iI / 2,
          mI = II + iI / 2,
          EI = JI - pI,
          gI = this.Px;
        for (let wI = 0; wI < gI.length; wI += 4)
          if (rI < gI[wI + 1] - 2 && mI > gI[wI] + 2 && EI < gI[wI + 3] - 2 && JI > gI[wI + 2] + 2) return !1;
        return gI.push(rI, mI, EI, JI), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.mq)
      }
    }
    const ak = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class Ok {
      constructor() {
        this.cards = ak.map((II => document.getElementsByClassName(II))), this.watched = ak.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(II) {
        II - this.refreshedAt > 1e3 && (this.refreshedAt = II, this.stale = !0);
        for (let iI = 0; iI < this.cards.length; iI++) {
          var JI;
          const II = null !== (JI = this.cards[iI][0]) && void 0 !== JI ? JI : null;
          II !== this.watched[iI] && this.watch(iI, II)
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
        for (const JI of this.watched) {
          if (!JI || JI.closest(".NoRoom")) continue;
          const iI = JI.getBoundingClientRect();
          let pI = iI.top,
            rI = iI.bottom;
          if (JI === this.watched[0] && this.hud) {
            const II = this.hud.getBoundingClientRect();
            pI = Math.max(pI, II.top), rI = Math.min(rI, II.bottom)
          }
          iI.width > 0 && rI > pI && II.push(iI.left, iI.right, pI, rI)
        }
      }
      watch(II, JI) {
        const iI = this.watched[II];
        var pI, rI;
        (iI && this.sizes.unobserve(iI), this.watched[II] = JI, this.stale = !0, JI && this.sizes.observe(JI), 0 === II) && (null === (pI = this.hud) || void 0 === pI || pI.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (rI = null === JI || void 0 === JI ? void 0 : JI.closest(".Baf2QuestHud")) && void 0 !== rI ? rI : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var Yk = iI(66913);
    class Rk {
      constructor(II) {
        this.onElement = II, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(II) {
        const JI = [];
        for (let iI = 0; iI + 4 < II.length; iI += 5) {
          const pI = [II[iI], II[iI + 1], II[iI + 2]];
          JI.push({
            key: pI.join(","),
            pos: pI,
            status: Qp[II[iI + 3]],
            kind: XJ[II[iI + 4]]
          })
        }
        this.markers = JI, this.keys = new Set(JI.map((II => {
          let {
            key: JI
          } = II;
          return JI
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
        let JI = this.refs.get(II);
        return JI || (JI = JI => {
          const iI = this.elements.get(II);
          var pI, rI;
          iI && (null === (pI = this.onElement) || void 0 === pI || pI.call(this, iI, !1));
          JI ? (this.elements.set(II, JI), null === (rI = this.onElement) || void 0 === rI || rI.call(this, JI, !0)) : (this.elements.delete(II), this.refs.delete(II))
        }, this.refs.set(II, JI)), JI
      }
      onAfterRender(II, JI, iI) {
        for (const pI of this.markers) {
          const rI = this.elements.get(pI.key);
          if (!rI) continue;
          const mI = (0, Yk.b)(rI, II, JI, pI.pos, 1.05, 24);
          mI && iI.add(mI, rI, .45, !0)
        }
      }
      notify() {
        for (const II of this.listeners) II()
      }
    }
    const Qk = {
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
    const Uk = (0, pI.memo)((function(II) {
        let {
          status: JI,
          kind: iI,
          bindRef: pI
        } = II;
        const {
          t: rI
        } = (0, Lr.D)(), mI = function(II, JI) {
          var iI;
          if ("noFuel" === II) {
            var pI, rI;
            const II = null === (pI = yJ[JI]) || void 0 === pI || null === (rI = pI.fuels) || void 0 === rI ? void 0 : rI.find((II => RJ.includes(II)));
            return null !== II && void 0 !== II ? II : Qk.noFuel
          }
          return void 0 !== (null === (iI = yJ[JI]) || void 0 === iI ? void 0 : iI.cryoMade) ? "noOutlet" === II ? "Fluid Pipe" : "noInput" === II ? "Biomass" : Qk[II] : Qk[II]
        }(JI, iI);
        return (0, xm.jsxs)("div", {
          className: kr()("Baf2StallMarker", JI),
          ref: pI,
          hidden: !0,
          children: [mI && (0, xm.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, xm.jsx)(Hr.e, {
              itemName: mI,
              amount: 0
            })
          }), (0, xm.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === JI ? "?" : "!"
          }), (0, xm.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: rI(`buildAFactory2Game:stallTag_${JI}`)
          })]
        })
      })),
      lk = (0, pI.memo)((function(II) {
        let {
          controller: JI
        } = II;
        const [iI, rI] = (0, pI.useState)((() => JI.get()));
        return (0, pI.useEffect)((() => (rI(JI.get()), JI.subscribe((() => {
          rI(JI.get())
        })))), [JI]), (0, xm.jsx)("div", {
          className: "Baf2StallMarkers",
          children: iI.map((II => (0, xm.jsx)(Uk, {
            status: II.status,
            kind: II.kind,
            bindRef: JI.bind(II.key)
          }, II.key)))
        })
      })),
      vk = Ei.o + 150;
    class zk {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(II, JI) {
        const iI = JI - II;
        null === this.offset || iI < this.offset ? this.offset = iI : this.offset = Math.min(iI, this.offset + .02 * (JI - this.sampledAt)), this.sampledAt = JI
      }
      toLocal(II) {
        var JI;
        return II + (null !== (JI = this.offset) && void 0 !== JI ? JI : 0) + vk
      }
    }
    var Bk = iI(66921);
    const Ie = 15 * Math.PI / 180,
      Je = Math.SQRT2,
      ie = [4, 2];

    function pe(II, JI) {
      const iI = [1 / 0, 1 / 0, 1 / 0],
        pI = [-1 / 0, -1 / 0, -1 / 0];
      for (const wI of II)
        for (let II = 0; II < 3; II++) iI[II] = Math.min(iI[II], wI[II]), pI[II] = Math.max(pI[II], wI[II]);
      const rI = (iI[0] + pI[0]) / 2,
        mI = (iI[1] + pI[1]) / 2,
        EI = (iI[2] + pI[2]) / 2;
      let gI = 0;
      for (const wI of II) gI = Math.max(gI, Math.hypot(wI[0] - rI, wI[1] - mI, wI[2] - EI));
      return {
        x: rI,
        y: mI,
        z: EI,
        r: gI + JI
      }
    }

    function re(II, JI, iI) {
      const pI = JI.x - II.x,
        rI = JI.y - II.y,
        mI = JI.z - II.z,
        EI = Math.sqrt(pI * pI + rI * rI + mI * mI);
      if (EI <= JI.r + 8) return 1;
      const gI = JI.r / EI,
        wI = Math.sqrt(1 - gI * gI),
        MI = wI < -II.cosHalf,
        uI = (pI * II.dx + rI * II.dy + mI * II.dz) / EI;
      if (!MI && uI < II.cosHalf * wI - II.sinHalf * gI) return 0;
      const xI = iI * Je * II.frameMs * II.pxPerBlock / (EI - JI.r);
      for (let kI = 0; kI < ie.length; kI++)
        if (xI * ie[kI] <= 1) return ie[kI];
      return 1
    }

    function me(II, JI) {
      return {
        name: II,
        at: JI,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const Ee = [0, 0, 0];

    function ge(II, JI, iI) {
      let [, pI, rI, mI, EI, gI] = JI;
      const wI = Ei.g * (null !== EI && void 0 !== EI ? EI : 1),
        MI = [];
      for (let eI = 0; eI < pI.length; eI += 3) MI.push([pI[eI] + .5, pI[eI + 1] + .65, pI[eI + 2] + .5]);
      const uI = [];
      for (let eI = 0; eI < MI.length - 1; eI++) {
        const [II, JI] = [MI[eI], MI[eI + 1]];
        uI.push([(II[0] + JI[0]) / 2, (II[1] + JI[1]) / 2, (II[2] + JI[2]) / 2])
      }
      const xI = MI.slice(1, -1),
        kI = new Uint8Array(xI.length);
      for (const eI of null !== gI && void 0 !== gI ? gI : []) kI[eI >> 1] |= 1 & eI ? 2 : 1;
      return {
        island: II,
        length: xI.length,
        loop: mI,
        cellsPerMs: wI,
        edges: uI,
        ne: xI,
        bounds: pe([...uI, ...xI], .3),
        changed: !0,
        culled: !1,
        hide: kI,
        items: rI.map((II => {
          let [JI, pI] = II;
          return me(JI, (0, Ei.F)(JI, pI, iI, wI).at)
        }))
      }
    }

    function we(II, JI) {
      const {
        items: iI
      } = II;
      if (0 === iI.length) return;
      const pI = II.length / II.cellsPerMs,
        rI = Math.floor((JI - iI[0].at) / pI) - 1;
      if (rI > 0)
        for (const mI of iI) mI.at += rI * pI
    }

    function Me(II, JI) {
      const iI = Math.min(Math.floor(JI), II.length - 1),
        pI = II.hide[iI];
      return 0 !== pI && 0 !== (pI & (JI - iI < .5 ? 1 : 2))
    }

    function ue(II, JI) {
      const iI = Math.min(Math.floor(JI), II.length - 1),
        pI = JI - iI,
        rI = pI < .5,
        mI = rI ? II.edges[iI] : II.ne[iI],
        EI = rI ? II.ne[iI] : II.edges[iI + 1],
        gI = rI ? 2 * pI : 2 * pI - 1;
      Ee[0] = mI[0] + (EI[0] - mI[0]) * gI, Ee[1] = mI[1] + (EI[1] - mI[1]) * gI, Ee[2] = mI[2] + (EI[2] - mI[2]) * gI
    }
    const xe = Math.PI / 4;
    class ke {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new zk, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.mq = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(II) {
        const JI = performance.now();
        this.clock.sample(II.baf2BeltLinesAt, JI), this.queue(II.baf2BeltLinesAt, II, 0, null, null, 0), this.applyDue(JI)
      }
      onMoves(II) {
        const JI = performance.now(),
          iI = II.baf2BeltMovesAt;
        this.clock.sample(iI, JI);
        for (const [pI, rI, mI, EI] of II.baf2BeltMoveList) null === rI ? this.queue(iI - mI, null, pI, null, null, null !== EI && void 0 !== EI ? EI : 0) : this.queue(iI - mI, null, pI, rI, null !== EI && void 0 !== EI ? EI : null, 0);
        this.applyDue(JI)
      }
      start(II) {
        this.pool = new Bk.b(II, {
          scale: .3,
          yaw: xe
        }, 64), this.mq(), window.addEventListener("resize", this.mq)
      }
      onAfterRender(II) {
        const {
          pool: JI
        } = this;
        if (!JI) return;
        const iI = performance.now(),
          pI = iI - this.lastRenderAt;
        this.lastRenderAt = iI, pI < 100 && (this.frameMs += .1 * (pI - this.frameMs));
        const rI = iI + this.frameMs;
        this.applyDue(rI);
        const mI = II.cameraPosition,
          EI = JI.follow(mI);
        this.setView(II, mI);
        const gI = this.frame++;
        for (let wI = 0; wI < this.shown.length; wI++) {
          const II = this.shown[wI],
            iI = re(this.view, II.bounds, II.cellsPerMs),
            pI = II.culled && 0 !== iI;
          if (II.culled = 0 === iI, !EI && !II.changed && !pI && (0 === iI || (gI + wI) % iI !== 0)) continue;
          II.changed = !1, II.loop && (we(II, rI), (0, Ei.z)(II.items, II.length, rI, II.cellsPerMs));
          let mI = II.length;
          for (let gI = 0; gI < II.items.length; gI++) {
            const iI = II.items[gI],
              pI = (0, Ei.H)(iI.at, mI, rI, II.cellsPerMs);
            if (mI = pI - Ei.t, Me(II, pI)) {
              null === iI.kind || iI.hidden || (iI.kind.hide(iI.slot), iI.hidden = !0);
              continue
            }
            let wI = iI.kind;
            if (null === wI) {
              if (wI = JI.kindOf(iI.name), null === wI) continue;
              iI.kind = wI, iI.slot = wI.take(), iI.hidden = !0, iI.drawn = NaN
            } else if (pI === iI.drawn && !iI.hidden && !EI) continue;
            ue(II, pI), wI.write(iI.slot, Ee[0], Ee[1], Ee[2]), iI.hidden = !1, iI.drawn = pI
          }
        }
        JI.commit()
      }
      dispose() {
        var II;
        window.removeEventListener("resize", this.mq), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (II = this.pool) || void 0 === II || II.dispose(), this.pool = null
      }
      setView(II, JI) {
        const {
          cameraDir: iI,
          lastDir: pI
        } = this, rI = II.cameraDirection;
        for (let uI = 0; uI < 3; uI++) pI[uI] = iI[uI], iI[uI] = rI[uI];
        const mI = iI[0] * pI[0] + iI[1] * pI[1] + iI[2] * pI[2],
          EI = Number.isNaN(mI) ? 0 : Math.acos(Math.min(1, Math.max(-1, mI))),
          {
            width: gI,
            height: wI
          } = this,
          MI = II.tanHalfFovX;
        ! function(II, JI, iI, pI, rI, mI, EI) {
          let gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          II.x = JI[0], II.y = JI[1], II.z = JI[2], II.dx = iI[0], II.dy = iI[1], II.dz = iI[2];
          const wI = Math.min(Math.PI, Math.atan(Math.sqrt(pI * pI + rI * rI)) + Ie + gI);
          II.cosHalf = Math.cos(wI), II.sinHalf = Math.sin(wI), II.pxPerBlock = mI / (2 * rI), II.frameMs = EI
        }(this.view, JI, iI, MI, MI * wI / gI, wI * window.devicePixelRatio, this.frameMs, EI)
      }
      queue(II, JI, iI, pI, rI, mI) {
        const EI = Math.max(this.clock.toLocal(II), this.lastPendingAt);
        this.lastPendingAt = EI, this.pending.push({
          at: EI,
          lines: JI,
          line: iI,
          name: pI,
          pos: rI,
          idx: mI
        })
      }
      applyDue(II) {
        const {
          pending: JI
        } = this;
        for (; this.pendingHead < JI.length && JI[this.pendingHead].at <= II;) {
          const II = JI[this.pendingHead++];
          if (II.lines) this.applyLines(II.lines, II.at), II.lines = null;
          else {
            const JI = this.lines.get(II.line);
            JI && this.applyMove(JI, II, II.at)
          }
        }
        this.pendingHead === JI.length ? (JI.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > JI.length && (JI.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(II, JI) {
        this.clearIsland(II.baf2BeltIsland);
        for (const iI of II.baf2BeltLineList) this.lines.set(iI[0], ge(II.baf2BeltIsland, iI, JI));
        this.shown = [...this.lines.values()]
      }
      applyMove(II, JI, iI) {
        let {
          name: pI,
          pos: rI,
          idx: mI
        } = JI;
        II.changed = !0, II.loop && (we(II, iI), (0, Ei.z)(II.items, II.length, iI, II.cellsPerMs)), null !== pI && null !== rI ? (0, Ei.D)(II.items, II.length, me(pI, iI), rI, iI, II.cellsPerMs) : null !== pI ? II.items.push(me(pI, iI)) : II.items.length > mI && this.release((0, Ei.J)(II.items, II.length, iI, II.cellsPerMs, mI))
      }
      clearIsland(II) {
        for (const [JI, iI] of this.lines)
          if (iI.island === II) {
            for (const II of iI.items) this.release(II);
            this.lines.delete(JI)
          }
      }
      release(II) {
        null !== II.kind && (II.kind.release(II.slot), II.kind = null, II.slot = -1, II.hidden = !0, II.drawn = NaN)
      }
    }
    var ee = iI(42458),
      Pe = iI(66927);

    function De(II) {
      let {
        depth: JI,
        store: iI,
        t: rI
      } = II;
      const mI = function(II) {
        const [JI, iI] = (0, pI.useState)(II.lastPlayerY());
        return (0, oM.d)(Cr, iI), (0, pI.useEffect)((() => {
          iI(II.lastPlayerY())
        }), [II]), JI
      }(iI);
      if (null === mI) return null;
      const [EI, gI] = JI, wI = mI > EI ? EI : null !== gI && mI < gI ? gI : null, MI = {
        y: wm(mI),
        target: null === wI ? "" : wm(wI)
      };
      return (0, xm.jsx)("span", {
        className: kr()("Baf2QuestDepth", {
          Reached: null === wI
        }),
        children: rI(`${SM}${null===wI?"questDepthReached":"questDepth"}`, MI)
      })
    }

    function Le(II) {
      let {
        also: JI,
        view: iI,
        t: pI
      } = II;
      return (0, xm.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, xm.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, xm.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, xm.jsx)("strong", {
            children: pI(`${SM}questAlsoDownHere`)
          }), (0, xm.jsx)("span", {
            className: "Baf2QuestChips",
            children: JI.map((II => {
              let [JI, rI, mI, EI] = II;
              return (0, xm.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": pI(`${SM}questAlsoItem`, {
                  item: dM(pI, iI.itemNames[JI], JI),
                  have: String(rI),
                  need: String(mI)
                }),
                children: [(0, xm.jsx)(YM, {
                  item: JI
                }), (0, xm.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${rI}/${mI}`
                }), null !== EI && (0, xm.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: pI(`${SM}questAlsoDepth`, {
                    y: wm(EI)
                  })
                })]
              }, JI)
            }))
          })]
        })]
      })
    }

    function Xe(II) {
      const JI = II.firstElementChild,
        iI = JI ? JI.scrollHeight - JI.clientHeight : 0;
      return II.getBoundingClientRect().height + Math.max(0, iI)
    }

    function He(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (JI.every((JI => JI.bottom <= II))) return II;
      let pI = 0;
      for (const {
          bottom: rI
        }
        of JI) {
        if (rI > II + iI || rI <= pI) continue;
        JI.some((II => II.top < rI - .5 && II.bottom > rI + .5)) || (pI = rI)
      }
      return pI > 0 ? pI : II
    }

    function qe(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
      const iI = II.getBoundingClientRect().top,
        pI = [],
        rI = document.createTreeWalker(JI, NodeFilter.SHOW_TEXT),
        mI = document.createRange(),
        EI = II => {
          II.height > 0 && pI.push({
            top: II.top - iI,
            bottom: II.bottom - iI
          })
        };
      for (let MI = rI.nextNode(); MI; MI = rI.nextNode()) {
        var gI, wI;
        if (null !== (gI = MI.textContent) && void 0 !== gI && gI.trim() && (null === (wI = MI.parentElement) || void 0 === wI || !wI.closest(".Baf2QuestStepMark"))) {
          mI.selectNodeContents(MI);
          for (const II of mI.getClientRects()) EI(II)
        }
      }
      for (const MI of JI.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) EI(MI.getBoundingClientRect());
      return pI
    }
    var he = iI(6446);

    function Ze(II) {
      let {
        expanded: JI,
        inventoryOpen: iI,
        children: rI
      } = II;
      const mI = (0, pI.useRef)(null);
      return (0, pI.useEffect)((() => {
        const II = mI.current,
          pI = null === II || void 0 === II ? void 0 : II.closest(".RightElements"),
          rI = null === II || void 0 === II ? void 0 : II.firstElementChild;
        if (!II || !pI || !rI) return;
        return (0, Pe.b)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [pI, rI], (() => {
          const mI = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === mI.length) return;
          const EI = Math.max(...mI.map((II => II.getBoundingClientRect().bottom))),
            gI = pI.getBoundingClientRect(),
            wI = iI ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (wI) {
            const JI = parseFloat(getComputedStyle(rI).marginLeft) + parseFloat(getComputedStyle(rI).marginRight),
              iI = gI.right - wI.getBoundingClientRect().right - 8 - JI;
            II.style.setProperty("--baf2-quest-room", `${iI}px`), II.classList.toggle("NoRoom", iI < 150)
          } else II.style.removeProperty("--baf2-quest-room"), II.classList.remove("NoRoom");
          const MI = EI - gI.top + 8,
            uI = function(II, JI, iI) {
              const pI = JI.getBoundingClientRect(),
                rI = II.getBoundingClientRect(),
                mI = (0, he.l)(rI.left, rI.right, pI.top + iI);
              if (null !== mI && mI < pI.bottom) return mI - pI.top;
              return pI.height - (parseFloat(getComputedStyle(JI).paddingBottom) || 0)
            }(II, pI, MI) - 8,
            xI = window.innerHeight / 2 - gI.top;
          II.classList.remove("Tight");
          const kI = Xe(rI),
            {
              top: eI,
              maxHeight: PI
            } = function(II, JI, iI, pI, rI) {
              const mI = Math.min(iI, Math.max(0, JI - II)),
                EI = rI ? II : Math.max(II, Math.min(pI - mI / 2, JI - mI));
              return {
                top: EI,
                maxHeight: Math.max(0, JI - EI)
              }
            }(MI, uI, kI, xI, (0, um.c)());
          let DI = PI;
          if (!JI && kI > PI) {
            DI = kI <= PI + 8 ? kI : He(PI, qe(rI), 8);
            const JI = rI.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (JI && qe(rI, JI).some((II => II.bottom > DI))) {
              II.classList.add("Tight");
              const JI = Xe(rI);
              DI = JI <= PI + 8 ? JI : He(PI, qe(rI), 8)
            }
          }
          II.style.top = `${eI}px`, II.style.maxHeight = `${DI}px`
        }))
      }), [iI, JI]), (0, xm.jsx)("div", {
        ref: mI,
        className: kr()("Baf2QuestHud", {
          Expanded: JI
        }),
        children: rI
      })
    }

    function Ke(II) {
      let {
        amount: JI,
        t: iI
      } = II;
      return (0, xm.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, xm.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, xm.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: iI(`${SM}questStepsDone`, {
            amount: String(JI)
          })
        })]
      })
    }

    function ye(II) {
      let {
        pulse: JI
      } = II;
      return 0 === JI ? null : (0, xm.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, JI)
    }

    function ce(II) {
      var JI;
      let {
        store: iI
      } = II;
      const rI = (0, oM.h)(nr, iI.get()),
        [mI, EI] = (0, pI.useState)(!1),
        {
          t: gI
        } = (0, Lr.D)(),
        wI = (0, um.f)(),
        MI = (0, Mr.f)(),
        uI = "inventory" === (0, ur.n)(MI),
        xI = MI.length > 0 && !uI;
      if (! function(II) {
          return null !== II.name || null !== II.side
        }(rI) || xI || "off" === rI.tutorial) return null;
      const kI = Wr(rI.rows),
        eI = kI.filter((II => II.done)).length,
        PI = function(II, JI) {
          const iI = or(II);
          let pI = 0;
          return II.filter(((II, rI) => !!II.justFinished || !(II.done || rI < iI || pI > JI) && (pI++, !0)))
        }(rI.rows, wI ? 0 : 2),
        DI = wI ? PI : function(II, JI) {
          const iI = JI.filter((II => !II.justFinished));
          if (iI.length < 2) return [...JI];
          const pI = II.indexOf(iI[0]),
            rI = II.indexOf(iI[iI.length - 1]),
            mI = new Set(Wr(II));
          return II.filter(((II, iI) => JI.includes(II) || II.done && mI.has(II) && iI > pI && iI < rI))
        }(rI.rows, PI),
        LI = mI ? rI.rows : DI,
        XI = mI || wI ? [] : function(II, JI) {
          const iI = new Array(JI.length + 1).fill(0),
            pI = new Set(Wr(II));
          let rI = 0;
          for (const mI of II) rI < JI.length && mI === JI[rI] ? rI++ : mI.done && pI.has(mI) && iI[rI]++;
          return iI
        }(rI.rows, DI),
        HI = mI || DI.length < rI.rows.length || null !== rI.reward,
        qI = br(rI),
        hI = qI ? gI(`${SM}questLineComplete`) : rI.tier ? UM(gI, rI.tier) : gI(`${SM}currentQuest`),
        ZI = function(II) {
          var JI, iI;
          if (br(II)) return null;
          const pI = null === (JI = II.chapters) || void 0 === JI ? void 0 : JI.find((JI => {
            let [iI] = JI;
            return iI === II.tier
          }));
          if (!pI) return null;
          const rI = pI[1].filter((II => !II[4]));
          if (0 === rI.length) return null;
          const mI = null === (iI = II.name) || void 0 === iI ? void 0 : iI[0],
            EI = II => rI.findIndex((JI => JI[0] === mI && (!II || !JI[3]))),
            gI = EI(!0),
            wI = gI >= 0 ? gI : EI(!1);
          if (wI >= 0) return [wI + 1, rI.length];
          const MI = rI.filter((II => II[3])).length;
          return [Math.min(MI + 1, rI.length), rI.length]
        }(rI);
      return (0, xm.jsx)(ee.f, {
        placement: "topRight",
        children: (0, xm.jsx)(Ze, {
          expanded: mI,
          inventoryOpen: uI,
          children: (0, xm.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: TM,
            children: [null !== rI.name && (0, xm.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, xm.jsx)(ye, {
                pulse: rI.pulse
              }), (0, xm.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, xm.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [hI, ZI && (0, xm.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": gI(`${SM}questPlaceLabel`, {
                      n: String(ZI[0]),
                      total: String(ZI[1])
                    }),
                    children: gI(`${SM}questPlace`, {
                      n: String(ZI[0]),
                      total: String(ZI[1])
                    })
                  }), rI.tier && rI.core && !qI && (0, xm.jsx)(lM, {
                    core: rI.core,
                    t: gI
                  })]
                })
              }), (0, xm.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: gI(`${SM}${rI.name[0]}`, aM(rI.name[1]))
              }), (kI.length > 1 || HI) && (0, xm.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [kI.length > 1 && (0, xm.jsx)(vM, {
                  rows: kI,
                  t: gI
                }), HI && (0, xm.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": mI,
                  onClick: () => {
                    EI(!mI)
                  },
                  children: [(0, xm.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: gI(`${SM}questStepsToggle`, {
                      done: String(eI),
                      total: String(kI.length)
                    })
                  }), (0, xm.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: mI ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, xm.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [LI.map(((II, JI) => {
                  var mI;
                  const EI = II.current && rI.depth;
                  return (0, xm.jsxs)(pI.Fragment, {
                    children: [(null !== (mI = XI[JI]) && void 0 !== mI ? mI : 0) > 0 && (0, xm.jsx)(Ke, {
                      amount: XI[JI],
                      t: gI
                    }), (0, xm.jsx)(zM, {
                      row: II,
                      view: rI,
                      t: gI,
                      extra: EI && (0, xm.jsx)(De, {
                        depth: EI,
                        store: iI,
                        t: gI
                      })
                    })]
                  }, II.id)
                })), (null !== (JI = XI[LI.length]) && void 0 !== JI ? JI : 0) > 0 && (0, xm.jsx)(Ke, {
                  amount: XI[LI.length],
                  t: gI
                }), rI.also.length > 0 && (0, xm.jsx)(Le, {
                  also: rI.also,
                  view: rI,
                  t: gI
                })]
              }), mI && rI.reward && (0, xm.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [gI(`${SM}questReward`), (0, xm.jsx)(YM, {
                  item: rI.reward
                }), dM(gI, rI.itemNames[rI.reward], rI.reward)]
              })]
            }), rI.side && (0, xm.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Ar(rI, Date.now()) && (0, xm.jsx)(ye, {
                pulse: rI.sideCameUpAt
              }), (0, xm.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: gI(`${SM}questSide`)
              }), (0, xm.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: gI(`${SM}${rI.side.name[0]}`, aM(rI.side.name[1]))
              }), (0, xm.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, xm.jsx)(zM, {
                  row: rI.side.row,
                  view: rI,
                  t: gI
                })
              })]
            })]
          })
        })
      })
    }
    const ne = "baf2ToastView";
    class Ce {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = II, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: II,
          holdMs: JI
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const II = this.dropCovered();
          II && this.show(II.message, II.holdMs)
        }), 250));
        const iI = this.dropCovered();
        null !== iI && (iI.holdMs > 0 || "baf2ToastCelebrate" === iI.message.baf2ToastStyle) && "baf2ToastCelebrate" !== II.baf2ToastStyle && this.show(iI.message, iI.holdMs);
        const pI = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== II.baf2ToastStyle && pI > 0) return this.pending = {
          message: II,
          holdMs: JI
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const II = this.pending;
          this.pending = null, II && this.present(II.message, II.holdMs)
        }), pI));
        this.present(II, JI)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(II, JI) {
        this.clearTimers(), this.pending = null;
        const iI = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: II.baf2ToastText,
          style: II.baf2ToastStyle,
          swapped: iI,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === II.baf2ToastStyle ? 1500 : JI), this.Mx();
        const pI = Math.min(8e3, Math.max(1e3, II.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), pI)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Mx(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Mx()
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
      Mx() {
        Kr.p.Mx(ne, this.view, !0)
      }
    }
    var Fe = iI(88);
    const Ne = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function Ae(II) {
      let {
        store: JI
      } = II;
      const iI = (0, oM.h)(ne, JI.get()),
        pI = null !== (0, Mr.j)(),
        rI = iI && (0, xm.jsxs)("div", {
          className: kr()("Baf2Toast", Ne[iI.style], {
            Swapped: iI.swapped,
            Leaving: iI.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === iI.style && (0, xm.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, xm.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, xm.jsx)(qr.c, {
              text: iI.text
            })
          })]
        }, iI.id);
      return pI ? (0, Fe.createPortal)((0, xm.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: rI
      }), document.body) : (0, xm.jsx)(ee.f, {
        children: rI
      })
    }
    const Ve = "baf2AreaView";
    class be {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(II, JI) {
        JI && function(II) {
          return "home" === II.baf2AreaPlace && void 0 !== II.baf2AreaNameText
        }(II) ? this.held = II : this.show(II)
      }
      release() {
        const II = this.held;
        null !== II && this.show(II)
      }
      show(II) {
        this.clearTimer(), this.held = null;
        const JI = void 0 === II.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: II,
          ms: JI
        }, this.Mx(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Mx()
        }), JI)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Mx() {
        Kr.p.Mx(Ve, this.view, !0)
      }
    }

    function We(II) {
      var JI;
      let {
        store: iI
      } = II;
      const {
        t: pI
      } = (0, Lr.D)(), rI = (0, oM.h)(Ve, iI.get());
      if (!rI) return null;
      const {
        area: mI
      } = rI, EI = mI.baf2AreaResetMinutes;
      return (0, xm.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": mI.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${rI.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, xm.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), mI.baf2AreaHeading && (0, xm.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: pI(mI.baf2AreaHeading)
        }), (0, xm.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (JI = mI.baf2AreaNameText) && void 0 !== JI ? JI : pI(mI.baf2AreaName)
        }), mI.baf2AreaNote && (0, xm.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: pI(mI.baf2AreaNote)
        }), void 0 !== EI && (0, xm.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: pI("buildAFactory2Game:areaWildsReset", {
            time: Mm(pI, 60 * EI)
          })
        })]
      }, rI.id)
    }
    const Ge = "baf2GearGauge";
    class je {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      Dk(II) {
        var JI;
        if (this.clearLinger(), null === II.gearPowerKind) return void this.set(null);
        const iI = "jetpack" === II.gearPowerKind && (pI = II.gearChargeState, rI = II.gearCharge, "flying" === pI || "charging" === pI || "outOfCharge" === pI || "ceiling" === pI || "offPlot" === pI || "noPower" === pI && rI <= 0);
        var pI, rI;
        const mI = !0 === (null === (JI = this.view) || void 0 === JI ? void 0 : JI.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          EI = iI || "jetpack" === II.gearPowerKind && mI;
        this.set({
          gauge: II,
          jetShown: EI
        }), EI && !iI && (this.lingerTimer = setTimeout((() => {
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
        this.view = II, Kr.p.Mx(Ge, II, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const oe = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function fe(II) {
      let {
        store: JI
      } = II;
      const iI = (0, oM.h)(Ge, JI.get());
      return iI ? "jetpack" === iI.gauge.gearPowerKind ? (0, xm.jsx)(se, {
        view: iI
      }) : (0, xm.jsx)(te, {
        gauge: iI.gauge
      }) : null
    }

    function se(II) {
      let {
        view: JI
      } = II;
      const {
        t: iI
      } = (0, Lr.D)(), {
        gauge: pI
      } = JI, rI = pI.gearChargeMax > 0 ? Math.max(0, Math.min(1, pI.gearCharge / pI.gearChargeMax)) : 0, mI = oe[pI.gearChargeState], EI = mI ? iI(mI) : null;
      return (0, xm.jsxs)("div", {
        className: kr()("Baf2JetArc", {
          Shown: JI.jetShown,
          Low: rI < .2,
          Warm: rI >= .2 && rI < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - rI)
        },
        "aria-hidden": !JI.jetShown,
        children: [(0, xm.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, xm.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: Se,
            pathLength: 100
          }), (0, xm.jsx)("path", {
            className: "Baf2JetArcFill",
            d: Se,
            pathLength: 100
          })]
        }), (0, xm.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * rI), "%"]
        }), EI && (0, xm.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: EI
        })]
      })
    }

    function te(II) {
      let {
        gauge: JI
      } = II;
      const {
        t: iI
      } = (0, Lr.D)(), pI = function(II, JI) {
        switch (JI.gearPowerKind) {
          case "skyPack":
            return II("buildAFactory2Game:gearSkyPack", {
              charge: JI.gearCharge,
              max: JI.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return II("buildAFactory2Game:gearIslandDraw", {
              power: rJ(JI.gearIslandPower),
              cost: rJ(JI.gearCostPerUse)
            });
          case "barrier":
            return II("buildAFactory2Game:gearBarrier", {
              shield: Math.round(JI.gearCharge),
              max: JI.gearChargeMax,
              power: rJ(JI.gearIslandPower)
            });
          default:
            return null
        }
      }(iI, JI);
      return null === pI ? null : (0, xm.jsx)(ee.f, {
        children: (0, xm.jsx)("div", {
          className: kr()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === JI.gearChargeState || "outOfCharge" === JI.gearChargeState
          }),
          role: "status",
          children: pI
        })
      })
    }
    const Se = (() => {
      const II = II => {
        const JI = II * Math.PI / 180;
        return `${(40*Math.cos(JI)).toFixed(2)} ${(40*Math.sin(JI)).toFixed(2)}`
      };
      return `M ${II(160)} A 40 40 0 1 1 ${II(380)}`
    })();
    class Te {
      constructor(II) {
        this.onElement = II, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      Dk(II) {
        let JI = II.baf2LabelsReset || II.baf2LabelsIsland !== this.island;
        JI && (this.labels.clear(), this.island = II.baf2LabelsIsland);
        for (const [iI, pI, rI, mI, EI] of II.baf2LabelsList) {
          const II = `${iI},${pI},${rI}`,
            gI = this.labels.get(II);
          null === mI ? JI = this.labels.delete(II) || JI : gI && gI.item === mI && (gI.count === EI || gI.count >= 0 && EI >= 0) ? gI.count !== EI && (gI.count = EI, this.writeCount(II, EI)) : (this.labels.set(II, {
            key: II,
            pos: [iI, pI, rI],
            item: mI,
            count: EI
          }), this.writeCount(II, EI), JI = !0)
        }
        if (this.changes++, JI) {
          this.snapshot = [...this.labels.values()];
          for (const II of this.listeners) II()
        }
      }
      bindCount(II) {
        const JI = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${II}`;
        let iI = this.countRefs.get(JI);
        return iI || (iI = iI => {
          var pI, rI;
          iI ? (this.countElements.set(JI, iI), this.writeCount(II, null !== (pI = null === (rI = this.labels.get(II)) || void 0 === rI ? void 0 : rI.count) && void 0 !== pI ? pI : -1)) : (this.countElements.delete(JI), this.countRefs.delete(JI))
        }, this.countRefs.set(JI, iI)), iI
      }
      setCountWords(II) {
        this.countWords = II;
        for (const [JI, iI] of this.labels) this.writePart(`words|${JI}`, II(iI.count), iI.count)
      }
      writeCount(II, JI) {
        this.writePart(`bare|${II}`, gm(JI), JI), this.countElements.has(`words|${II}`) && this.writePart(`words|${II}`, this.countWords(JI), JI)
      }
      writePart(II, JI, iI) {
        const pI = this.countElements.get(II);
        if (!pI || iI < 0) return;
        const rI = pI.firstChild;
        rI && 3 === rI.nodeType && !rI.nextSibling ? rI.nodeValue !== JI && (rI.nodeValue = JI) : pI.textContent !== JI && (pI.textContent = JI)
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
        let JI = this.refs.get(II);
        return JI || (JI = JI => {
          const iI = this.elements.get(II);
          var pI, rI;
          iI && (null === (pI = this.onElement) || void 0 === pI || pI.call(this, iI, !1));
          JI ? (this.elements.set(II, JI), null === (rI = this.onElement) || void 0 === rI || rI.call(this, JI, !0)) : (this.elements.delete(II), this.refs.delete(II))
        }, this.refs.set(II, JI)), JI
      }
      onAfterRender(II, JI, iI, pI) {
        for (const rI of this.snapshot) {
          const mI = this.elements.get(rI.key);
          if (!mI) continue;
          if (pI(rI.key)) {
            (0, tk.g)(mI, !0);
            continue
          }
          const EI = (0, Yk.b)(mI, II, JI, rI.pos, 1.1, 24);
          EI && iI.add(EI, mI, 0, !1)
        }
      }
    }
    const de = (0, pI.memo)((function(II) {
        let {
          item: JI
        } = II;
        return (0, xm.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, xm.jsx)(Hr.e, {
            itemName: JI,
            amount: 0
          })
        })
      })),
      ae = (0, pI.memo)((function(II) {
        let {
          label: JI,
          bindRef: iI,
          countRef: pI,
          wordsRef: rI
        } = II;
        return (0, xm.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: iI,
          hidden: !0,
          children: [(0, xm.jsx)(de, {
            item: JI.item
          }), JI.count >= 0 && (0, xm.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, xm.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: rI
            }), (0, xm.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: pI
            })]
          })]
        })
      })),
      Oe = (0, pI.memo)((function(II) {
        let {
          store: JI
        } = II;
        const {
          t: iI
        } = (0, Lr.D)(), [rI, mI] = (0, pI.useState)((() => JI.list()));
        return (0, pI.useEffect)((() => (mI(JI.list()), JI.subscribe((() => {
          mI(JI.list())
        })))), [JI]), (0, pI.useEffect)((() => {
          JI.setCountWords((II => iI("buildAFactory2Game:labelSiloCount", {
            count: gm(II)
          })))
        }), [JI, iI]), (0, xm.jsx)("div", {
          className: "Baf2IslandLabels",
          children: rI.map((II => -2 === II.count ? null : (0, xm.jsx)(ae, {
            label: II,
            bindRef: JI.bind(II.key),
            countRef: JI.bindCount(II.key),
            wordsRef: JI.bindCount(II.key, "words")
          }, II.key)))
        })
      })),
      Ye = {
        read: () => !0,
        write: () => {}
      };

    function Re(II) {
      return `${II[0]},${II[1]},${II[2]}`
    }

    function Qe(II) {
      let [JI, iI, pI, rI, mI, EI, gI, wI, MI, uI, xI, kI] = II;
      const eI = void 0 === xI || void 0 === kI ? function(II) {
        return [Math.floor((II - 1) / 2), 0]
      }(mI) : [xI, kI];
      return {
        kind: 0 === wI ? "reactor" : "battery",
        box: Gi([JI, iI, pI], rI, mI, EI, gI, eI),
        formed: 1 === MI,
        level: uI
      }
    }
    class Ue {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye;
        this.guideSetting = II, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = II.read()
      }
      Dk(II) {
        var JI;
        const iI = new Map;
        for (const pI of II.baf2RxPlanList) {
          const II = Qe(pI);
          iI.set(Re(II.box.ctrl), II)
        }
        this.plans = iI, this.layouts = new Map((null !== (JI = II.baf2RxLayouts) && void 0 !== JI ? JI : []).map((II => {
          let [JI, iI, pI, rI] = II;
          return [Re([JI, iI, pI]), rI]
        }))), this.predicted.clear(), II.baf2RxFormedAt && (this.formed = {
          ctrl: II.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const pI of [...this.startersOff]) {
          const II = iI.get(pI);
          II && !II.formed || this.startersOff.delete(pI)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((II => this.planByKey(II)))
      }
      planAt(II) {
        return this.planByKey(Re(II))
      }
      predictSize(II, JI) {
        this.predicted.set(Re(II), JI), this.changed()
      }
      unpredict(II) {
        this.predicted.delete(Re(II)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(II) {
        var JI;
        const iI = Re(II);
        return this.predicted.has(iI) ? null : null !== (JI = this.layouts.get(iI)) && void 0 !== JI ? JI : null
      }
      showsStarter(II) {
        return !this.startersOff.has(Re(II))
      }
      setStarter(II, JI) {
        const iI = Re(II);
        JI ? this.startersOff.delete(iI) : this.startersOff.add(iI), this.changed()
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
        const JI = this.plans.get(II);
        if (!JI) return null;
        const iI = this.predicted.get(II);
        return iI ? {
          ...JI,
          box: oi(JI.box, JI.kind, iI[0], iI[1], iI[2])
        } : JI
      }
      changed() {
        this.version++;
        for (const II of this.listeners) II()
      }
    }
    var le = iI(955),
      ve = iI(66766);

    function ze(II, JI) {
      const iI = II.w - 2,
        pI = II.d - 2;
      return 1 === function(II, JI, iI, pI) {
        const [rI, mI, EI] = II;
        if (Number(rI <= 2) + Number(mI <= 2) + Number(EI <= 2) >= 2) return function(II, JI, iI) {
          return (II + JI + iI) % 2 === 0 ? 1 : 3
        }(JI, iI, pI);
        const [gI, wI] = rI >= mI && rI >= EI ? [iI, pI] : mI >= EI ? [JI, pI] : [JI, iI];
        return gI % 2 === 0 && wI % 2 === 0 ? 1 : 3
      }([iI, II.h - 2, pI], JI % iI, Math.floor(JI / (iI * pI)), Math.floor(JI / iI) % pI) ? "rod" : "channel"
    }

    function Be(II, JI, iI) {
      if ("reactor" !== II.kind || II.formed || !JI) return !1;
      const pI = ti(II.box);
      for (let rI = 0; rI < pI; rI++) {
        const II = iI(rI);
        if (null !== II && Zi(II)) return !1
      }
      return !0
    }

    function IP(II, JI, iI, pI, rI) {
      var mI;
      let EI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const gI = Yi(II.box, JI),
        wI = li(II.kind, gI, iI);
      if ("wrong" === wI || "blocked" === wI) return "wrong";
      if (!rI) return null;
      if ("inside" === gI && "reactor" === II.kind && "Air" === Ki(iI)) {
        if (null !== EI) {
          var MI;
          const iI = Gx[jx(EI, Ri(II.box, JI))];
          return iI && null !== (MI = gw(iI)) && void 0 !== MI ? MI : null
        }
        if (pI) return ze(II.box, Ri(II.box, JI))
      }
      if ("missing" !== wI) return null;
      const uI = vi(II.kind, gI);
      return null === uI ? null : null !== (mI = gw(uI)) && void 0 !== mI ? mI : null
    }
    const JP = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function iP(II, JI, iI) {
      const pI = iI => {
        const pI = JI(ai(II.box, iI));
        return null !== pI && function(II, JI) {
          return "reactor" !== II.kind || JI !== Ti(II.box) && "inside" !== Yi(II.box, JI)
        }(II, iI) && "ok" !== li(II.kind, Yi(II.box, iI), pI)
      };
      if (iI) {
        const mI = Oi(II.box, [Math.floor(iI[0]), Math.floor(iI[1]), Math.floor(iI[2])]);
        if (mI >= 0 && (pI(mI) || (rI = mI, "reactor" === II.kind && "inside" === Yi(II.box, rI) && "Air" === JI(ai(II.box, rI))))) return mI
      }
      var rI;
      const mI = ti(II.box);
      for (let EI = 0; EI < mI; EI++)
        if (pI(EI)) return EI;
      return -1
    }

    function pP(II, JI) {
      return Math.floor(JI / (II.w * II.d))
    }

    function rP(II, JI, iI) {
      return iI >= 0 && pP(II, JI) > pP(II, iI)
    }

    function mP(II, JI) {
      return JI >= 0 && II.h >= 3 && pP(II, JI) === II.h - 1
    }

    function EP(II) {
      const JI = Ki(II);
      return JI === Mi || "Collider" === JI || "Laser" === JI || JI.startsWith("_Collider ")
    }

    function gP(II, JI, iI, pI) {
      if (pI(II)) return null;
      if (!JP.every((JI => {
          let [pI, rI, mI] = JI;
          const EI = iI([II[0] + pI, II[1] + rI, II[2] + mI]);
          return null !== EI && !Ai("reactor", EI) && "reactor" !== yi(EI)
        }))) return null;
      const rI = Vi("reactor").min,
        mI = Gi([II[0], II[1], II[2]], function(II, JI) {
          const iI = JI[0] - (II[0] + .5),
            pI = JI[2] - (II[2] + .5);
          return Math.abs(iI) >= Math.abs(pI) ? iI >= 0 ? 2 : 4 : pI >= 0 ? 1 : 3
        }(II, JI), rI, rI, rI, ji("reactor", rI)),
        EI = Ti(mI);
      let gI = !0;
      for (let wI = 0; wI < ti(mI) && gI; wI++) {
        if (wI === EI) continue;
        const II = ai(mI, wI),
          JI = iI(II);
        gI = !pI(II) && (null === JI || !EP(JI))
      }
      return {
        box: mI,
        fits: gI
      }
    }
    const wP = Ew,
      MP = "baf2Goal",
      uP = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      xP = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      kP = .4;

    function eP(II, JI) {
      let [iI, pI, rI] = II;
      const mI = (0, ve.q)([iI - .02, pI - .02, rI - .02], [iI + 1.02, pI + 1.02, rI + 1.02], .07);
      return JI && (mI.push([
        [iI + .5, pI + 1 + .7, rI + .5],
        [.08, 1.4, .08]
      ]), mI.push([
        [iI + .5, pI + 1 + 1.4 + .2, rI + .5],
        [kP, kP, kP]
      ])), mI
    }

    function PP(II, JI) {
      let [iI, pI, rI] = JI;
      return II.isBlockInLoadedChunk(iI, pI, rI) ? II.blockIdToBlockName(II.getBlockId(iI, pI, rI)) : null
    }
    let DP = null;
    const LP = new Set;
    let XP = null;

    function HP(II) {
      DP = II;
      for (const JI of LP) JI(II)
    }
    class qP {
      constructor(II) {
        var JI;
        this.plans = II, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (JI = II => {
          var JI, iI;
          this.setGoal(null !== (JI = null === II || void 0 === II ? void 0 : II.goal) && void 0 !== JI ? JI : null, null !== (iI = null === II || void 0 === II ? void 0 : II.startsBattery) && void 0 !== iI && iI)
        }, XP ??= [Kr.p.subscribe("setDirectionArrow", (II => {
          let {
            id: JI,
            position: iI,
            text: pI
          } = II;
          JI === MP && HP({
            goal: [Math.floor(iI[0]), Math.floor(iI[1]), Math.floor(iI[2])],
            startsBattery: JSON.stringify(null !== pI && void 0 !== pI ? pI : null).includes("arrowStartBattery")
          })
        })), Kr.p.subscribe("clearDirectionArrow", (II => {
          let {
            id: JI
          } = II;
          null !== JI && JI !== MP || HP(null)
        }))], LP.add(JI), JI(DP), () => {
          LP.delete(JI)
        })
      }
      onAfterRender(II, JI) {
        const iI = performance.now();
        if (this.cues.length > 0) {
          const JI = .55 + .45 * Math.sin(iI / 1100 * Math.PI * 2);
          for (const iI of this.cues) II.setGameMesh(iI, {
            visibility: JI
          })
        }
        if (iI - this.lastCheckMs < 150) return;
        this.lastCheckMs = iI;
        const pI = this.plans.all().filter((II => {
            const [iI, pI, rI] = II.box.ctrl;
            return (!II.formed || null !== this.plans.layoutOf(II.box.ctrl)) && (iI - JI[0]) ** 2 + (pI - JI[1]) ** 2 + (rI - JI[2]) ** 2 <= 2304
          })),
          rI = function(II, JI) {
            const iI = le.g.Fx,
              pI = new Map;
            for (const mI of JI) {
              const JI = ai(mI.box, 0),
                EI = ai(mI.box, ti(mI.box) - 1),
                gI = [Math.min(JI[0], EI[0]), Math.min(JI[1], EI[1]), Math.min(JI[2], EI[2])].map((II => Math.floor(II / iI))),
                wI = [Math.max(JI[0], EI[0]), Math.max(JI[1], EI[1]), Math.max(JI[2], EI[2])].map((II => Math.floor(II / iI)));
              for (let iI = gI[0]; iI <= wI[0]; iI++)
                for (let JI = gI[1]; JI <= wI[1]; JI++)
                  for (let mI = gI[2]; mI <= wI[2]; mI++) {
                    var rI;
                    pI.set(`${iI},${JI},${mI}`, null !== (rI = II.getChunkVersion(iI, JI, mI)) && void 0 !== rI ? rI : -1)
                  }
            }
            return pI
          }(II, pI);
        this.plans.getVersion() === this.storeVersion && (function(II, JI) {
          if (II.size !== JI.size) return !1;
          for (const [iI, pI] of II)
            if (JI.get(iI) !== pI) return !1;
          return !0
        }(rI, this.chunkVersions) || iI - this.lastRescanMs < 600) || (this.lastRescanMs = iI, this.storeVersion = this.plans.getVersion(), this.chunkVersions = rI, this.redraw(II, pI))
      }
      dispose(II) {
        this.unwatch(), DP = null, this.clearMeshes(II), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(II, JI) {
        var iI;
        (null === II || void 0 === II ? void 0 : II.join()) === (null === (iI = this.goal) || void 0 === iI ? void 0 : iI.join()) && JI === this.startsBattery || (this.goal = II, this.startsBattery = JI, this.storeVersion = -1)
      }
      redraw(II, JI) {
        const iI = JI => PP(II, JI),
          pI = new Map,
          rI = [],
          mI = this.plans.guideOn();
        for (const MI of JI) {
          const II = mI && Be(MI, this.plans.showsStarter(MI.box.ctrl), (II => iI(ai(MI.box, II)))),
            JI = "reactor" === MI.kind ? this.plans.layoutOf(MI.box.ctrl) : null,
            EI = mI && !MI.formed ? iP(MI, iI, this.goal) : -1;
          EI >= 0 && rI.push([ai(MI.box, EI), mP(MI.box, EI)]);
          const gI = ti(MI.box);
          for (let rI = 0; rI < gI; rI++) {
            const gI = ai(MI.box, rI),
              wI = iI(gI),
              uI = null === wI ? null : IP(MI, rI, wI, II, mI, JI);
            if (null !== uI) {
              const II = "wrong" !== uI && rP(MI.box, rI, EI),
                JI = II ? `${uI}Dim` : uI;
              let iI = pI.get(JI);
              iI || (iI = {
                draw: {
                  ghost: uI,
                  dim: II
                },
                list: []
              }, pI.set(JI, iI)), iI.list.push(gI)
            }
          }
        }
        if (mI && this.startsBattery && this.goal) {
          const [II, JI, rI] = this.goal, mI = [];
          for (const [pI, EI, gI] of uP) {
            const wI = [II + pI, JI + EI, rI + gI];
            "Air" === iI(wI) && mI.push(wI)
          }
          if (mI.length > 0) {
            var EI;
            const II = null !== (EI = pI.get("cell")) && void 0 !== EI ? EI : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            II.list.push(...mI), pI.set("cell", II)
          }
        }
        const gI = [...pI.keys()].sort(),
          wI = [...gI.map((II => `${II}:${pI.get(II).list.join(";")}`)), `cue:${rI.join(";")}`].join("|");
        if (wI !== this.shownKey) {
          this.shownKey = wI, this.clearMeshes(II);
          for (const JI of gI) {
            const {
              draw: iI,
              list: rI
            } = pI.get(JI);
            this.meshes.push(this.build(II, iI, rI))
          }
          for (const [JI, iI] of rI) this.cues.push((0, ve.l)(II, eP(JI, iI), xP))
        }
      }
      build(II, JI, iI) {
        let {
          ghost: pI,
          dim: rI
        } = JI;
        const {
          size: mI,
          colour: EI,
          alpha: gI
        } = wP[pI], wI = iI[0], MI = [], uI = [];
        for (const [xI, kI, eI] of iI)(0, ve.g)(MI, uI, [xI - wI[0] + .5, kI - wI[1] + .5, eI - wI[2] + .5], [mI, mI, mI]);
        return II.createGameMesh({
          positions: MI,
          indices: uI
        }, {
          rgb: EI,
          alpha: gI * (rI ? .3 : 1)
        }, wI)
      }
      clearMeshes(II) {
        for (const JI of [...this.meshes, ...this.cues]) II.disposeGameMesh(JI);
        this.meshes = [], this.cues = []
      }
    }
    const hP = [.56, .83, 1],
      ZP = [1, .3, .25];
    class KP {
      constructor(II) {
        this.plans = II, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(II, JI, iI) {
        var pI;
        const rI = performance.now();
        if (rI - this.lastCheckMs < 150) return;
        this.lastCheckMs = rI;
        const mI = JI => PP(II, JI),
          EI = null === (pI = II.eT(JI)) || void 0 === pI ? void 0 : pI.name,
          gI = EI && "Reactor Frame" === Ki(EI) ? II.getTargetedBlock() : null,
          wI = gI ? [gI.Ae[0], gI.Ae[1], gI.Ae[2]] : null,
          MI = null !== wI && "Air" === mI(wI) && wI.every(((II, JI) => Math.abs(II + .5 - iI[JI]) <= 8)) ? gP(wI, iI, mI, (II => this.inPlan(II))) : null,
          uI = MI ? `${MI.box.ctrl.join()}|${MI.box.rot}|${MI.fits}` : "";
        uI !== this.shownKey && this.show(II, uI, MI)
      }
      dispose(II) {
        this.clear(II), this.shownKey = ""
      }
      inPlan(II) {
        return this.plans.all().some((JI => Oi(JI.box, II) >= 0))
      }
      show(II, JI, iI) {
        if (this.clear(II), this.shownKey = JI, !iI) return;
        const {
          box: pI,
          fits: rI
        } = iI, mI = rI ? hP : ZP, {
          lo: EI,
          hi: gI
        } = ew(pI);
        this.meshes.push((0, ve.l)(II, (0, ve.q)(EI, gI, .05), {
          rgb: mI,
          alpha: 1
        }));
        const wI = [],
          MI = ai(pI, 0)[1];
        for (let uI = 0; uI < pI.w * pI.d; uI++) {
          const [II, , JI] = ai(pI, uI);
          wI.push([
            [II + .5, MI + .02 + .01, JI + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, ve.l)(II, wI, {
          rgb: mI,
          alpha: .25
        }))
      }
      clear(II) {
        for (const JI of this.meshes) II.disposeGameMesh(JI);
        this.meshes = []
      }
    }
    const yP = "buildAFactory2Game:";

    function cP(II, JI, iI) {
      const pI = II => {
          const [iI, pI, rI] = II.box.ctrl;
          return iI === JI[0] && pI === JI[1] && rI === JI[2]
        },
        rI = II.find((II => pI(II) || Oi(II.box, JI) >= 0));
      if (!rI) return null;
      const mI = function(II, JI, iI) {
        const {
          w: pI,
          h: rI,
          d: mI
        } = II.box, EI = "reactor" === II.kind ? `${yP}rxTitle` : `${yP}batTitle`;
        if (II.formed) return {
          key: `${yP}lookPlanFormed`,
          kindKey: EI,
          w: pI,
          h: rI,
          d: mI,
          count: 0
        };
        let gI = 0,
          wI = 0;
        for (let uI = 0; uI < ti(II.box); uI++) {
          const JI = iI(ai(II.box, uI)),
            pI = null === JI ? "ok" : li(II.kind, Yi(II.box, uI), JI);
          gI += "missing" === pI ? 1 : 0, wI += "wrong" === pI || "blocked" === pI ? 1 : 0
        }
        const MI = function(II, JI, iI) {
          if (JI < 0 || null === iI) return;
          const pI = Yi(II.box, JI),
            rI = li(II.kind, pI, iI);
          return "blocked" === rI ? `${yP}lookWhy_blocked` : "wrong" === rI ? "ctrl" === pI ? `${yP}lookWhy_ctrl` : `${yP}lookWhy_reactor_${pI}` : void 0
        }(II, Oi(II.box, JI), iI([JI[0], JI[1], JI[2]]));
        if (gI > 0) return {
          key: `${yP}lookPlanToBuild`,
          kindKey: EI,
          w: pI,
          h: rI,
          d: mI,
          count: gI,
          why: MI
        };
        if (wI > 0) return {
          key: `${yP}lookPlanTakeOut`,
          kindKey: EI,
          w: pI,
          h: rI,
          d: mI,
          count: wI,
          why: MI
        };
        return {
          key: "reactor" === II.kind ? `${yP}lookPlanNoRods` : `${yP}lookPlanDone`,
          kindKey: EI,
          w: pI,
          h: rI,
          d: mI,
          count: 0
        }
      }(rI, JI, iI);
      return "reactor" === rI.kind && pI(rI) ? {
        ...mI,
        ctrl: !0
      } : mI
    }

    function nP(II, JI) {
      return II === JI || null !== II && null !== JI && II.key === JI.key && II.kindKey === JI.kindKey && II.w === JI.w && II.h === JI.h && II.d === JI.d && II.count === JI.count && II.why === JI.why && II.ctrl === JI.ctrl
    }

    function CP() {
      return performance.now()
    }
    class FP {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CP;
        this.now = II, this.sentAt = void 0, this.sentAt = II()
      }
      answered() {
        return this.age() > cr.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class NP {
      constructor() {
        this.echoes = []
      }
      add(II) {
        this.echoes = this.echoes.filter((II => !II.answered())), this.echoes.push(II)
      }
      answered() {
        var II, JI;
        return null === (II = null === (JI = this.echoes.at(-1)) || void 0 === JI ? void 0 : JI.answered()) || void 0 === II || II
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((II => II.answered()))
      }
      age() {
        var II, JI;
        return null !== (II = null === (JI = this.echoes.at(-1)) || void 0 === JI ? void 0 : JI.age()) && void 0 !== II ? II : null
      }
      clear() {
        this.echoes = []
      }
    }
    class AP {
      constructor(II) {
        this.send = II, this.value = null, this.sent = null, this.echoes = new NP, this.down = !1, this.timer = null
      }
      shown(II) {
        return null === this.value ? II : this.down || this.value !== this.sent ? this.value : II === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), II) : this.value
      }
      pendingFor(II) {
        return null !== this.value && this.value === this.sent && II !== this.value ? this.echoes.age() : null
      }
      assume(II, JI) {
        this.disarm(), this.down = !1, this.value = II, this.sent = II, this.echoes.clear(), this.echoes.add(JI)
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
    class VP {
      constructor() {
        this.pending = new Map
      }
      set(II, JI, iI) {
        var pI;
        const rI = null !== (pI = this.pending.get(II)) && void 0 !== pI ? pI : {
          on: JI,
          echoes: new NP
        };
        rI.on = JI, rI.echoes.add(iI), this.pending.set(II, rI)
      }
      shown(II) {
        let JI = II;
        for (const [iI, {
            on: pI,
            echoes: rI
          }] of this.pending) 0 !== (II & iI) === pI && rI.agreeCounts() || rI.answered() ? this.pending.delete(iI) : JI = pI ? JI | iI : JI & ~iI;
        return JI
      }
      pendingMask() {
        let II = 0;
        for (const JI of this.pending.keys()) II |= JI;
        return II
      }
      pendingFor(II) {
        let JI = null;
        for (const [pI, {
            on: rI,
            echoes: mI
          }] of this.pending) {
          if (void 0 !== II && 0 !== (II & pI) === rI) continue;
          const EI = mI.age();
          var iI;
          if (null !== EI) JI = Math.max(null !== (iI = JI) && void 0 !== iI ? iI : 0, EI)
        }
        return JI
      }
      clear() {
        this.pending.clear()
      }
    }
    class bP {
      constructor() {
        this.dims = null, this.echoes = new NP, this.unmet = null
      }
      shown(II) {
        var JI;
        return this.dims && (WP(this.dims, II) && this.echoes.agreeCounts() || this.echoes.answered()) && (WP(this.dims, II) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (JI = this.dims) && void 0 !== JI ? JI : II
      }
      takeUnmet() {
        const II = this.unmet;
        return this.unmet = null, II
      }
      set(II, JI) {
        this.dims = II, this.echoes.add(JI)
      }
      pendingFor(II) {
        return null === this.dims || II && WP(this.dims, II) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function WP(II, JI) {
      return II[0] === JI[0] && II[1] === JI[1] && II[2] === JI[2]
    }
    class GP {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CP;
        this.now = II, this.taps = new Map
      }
      tap(II, JI, iI) {
        return !this.busy(II) && (this.taps.set(II, {
          at: this.now(),
          done: JI
        }), iI(), !0)
      }
      settle(II) {
        for (const [JI, iI] of [...this.taps]) iI.done(II) && this.taps.delete(JI)
      }
      busy(II) {
        const JI = this.taps.get(II);
        return !!JI && (!(this.now() - JI.at >= cr.b) || (this.taps.delete(II), !1))
      }
      busyIds() {
        const II = new Set;
        for (const JI of [...this.taps.keys()]) this.busy(JI) && II.add(JI);
        return II
      }
      clear() {
        this.taps.clear()
      }
    }

    function jP() {
      return performance.now()
    }

    function oP(II) {
      const JI = II.baf2RxNeed.map((II => {
        let [JI, iI] = II;
        return [JI, iI]
      }));
      return JSON.stringify([II.baf2RxFormed, JI, II.baf2RxBad, II.baf2RxCells])
    }

    function fP(II, JI) {
      const iI = 0 !== (JI & WI),
        pI = 0 !== (II.baf2RxFlags & WI);
      return !iI || pI || "running" !== II.baf2RxState && "idle" !== II.baf2RxState ? !iI && pI && "scram" === II.baf2RxState && II.baf2RxFuel > 0 ? "idle" : II.baf2RxState : "scram"
    }

    function sP(II) {
      return JSON.stringify([II.baf2BatFormed, II.baf2BatNeed, II.baf2BatBad])
    }

    function tP(II) {
      return II.join(",")
    }
    class SP {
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
    class TP {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(II, JI) {
        this.lastAt = II, this.lastUntil = II + JI
      }
      answered(II) {
        return this.lastAt >= II || II < this.lastUntil
      }
    }
    class dP {
      constructor(II, JI) {
        this.send = II, this.now = JI, this.hold = new bP, this.picked = null, this.notTaken = null
      }
      shown(II) {
        const JI = this.hold.shown(II);
        if (this.hold.takeUnmet() && this.picked) {
          var iI;
          const {
            plans: JI,
            ctrl: pI,
            at: rI
          } = this.picked;
          this.picked = null, JI.unpredict(pI), null === (iI = this.notTaken) || void 0 === iI || iI.call(this, II, rI)
        }
        return JI
      }
      pendingFor(II) {
        return this.hold.pendingFor(II)
      }
      Le(II, JI, iI) {
        II.predictSize(JI, iI), this.picked = {
          plans: II,
          ctrl: JI,
          at: this.now()
        }, this.send(bI(JI, "plan", ...iI)), this.hold.set(iI, new FP(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class aP {
      constructor(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jP;
        this.plans = II, this.readInterior = JI, this.sendRequest = iI, this.now = pI, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new VP, this.throttle = void 0, this.oneShots = void 0, this.listeners = new SP, this.redraw = null, this.size = new dP(iI, pI), this.oneShots = new GP(pI), this.throttle = new AP((II => this.sendEchoed("throttle", II)))
      }
      set(II) {
        !II.baf2RxOpen && this.raw && tP(this.raw.baf2RxAt) === tP(II.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(II), this.Mx(II)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(II) {
        this.size.notTaken = II
      }
      resize(II) {
        this.raw && (this.size.Le(this.plans, this.raw.baf2RxAt, II), this.Mx(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const II = this.raw.baf2RxAt;
        this.plans.setStarter(II, !this.plans.showsStarter(II)), this.Mx(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Mx(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Mx(this.raw)
      }
      send(II) {
        if (this.raw) {
          for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
          this.sendRequest(bI(this.raw.baf2RxAt, II, ...iI))
        }
      }
      tap(II, JI) {
        this.raw && this.oneShots.tap(II, function(II, JI) {
          if ("start" === II) return II => 0 === (II.baf2RxFlags & WI);
          if ("odConfirm" === II) return II => 0 !== (II.baf2RxFlags & GI);
          const iI = oP(JI);
          return II => oP(II) !== iI
        }(II, this.raw), JI) && ("start" === II && (this.startedAt = this.now()), this.Mx(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(WI, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(II, JI) {
        if (!this.raw) return;
        const iI = II === WI ? this.sendEchoed(JI ? "scram" : "start") : this.sendEchoed("od", JI ? 1 : 0);
        this.flags.set(II, JI, iI), JI && II === WI && this.throttle.assume(0, iI), this.Mx(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(II) {
        this.throttle.drag(II), this.raw && this.Mx(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Mx(this.raw)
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
        for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
        return this.sendRequest(bI(this.raw.baf2RxAt, II, ...iI)), new FP(this.now)
      }
      Mx(II) {
        var JI;
        this.raw = II;
        const iI = this.flags.shown(II.baf2RxFlags),
          pI = {
            ...II,
            baf2RxFlags: iI,
            baf2RxTarget: this.throttle.shown(II.baf2RxTarget),
            baf2RxState: fP(II, iI)
          },
          rI = this.size.shown(pI.baf2RxDims),
          mI = this.throttle.pendingFor(),
          EI = [this.throttle.pendingFor(II.baf2RxTarget), this.flags.pendingFor(II.baf2RxFlags), this.size.pendingFor(II.baf2RxDims)].some((II => null !== II)),
          gI = this.oneShots.busyIds(),
          wI = pI.baf2RxAt;
        let MI, uI, xI = null,
          kI = [Math.max(0, rI[0] - 2), Math.max(0, rI[1] - 2), Math.max(0, rI[2] - 2)];
        if (pI.baf2RxFormed) {
          const [II, JI, iI] = pI.baf2RxDims;
          kI = [Math.max(0, II - 2), Math.max(0, JI - 2), Math.max(0, iI - 2)], MI = Array.from(pI.baf2RxCells, Number), uI = `${kI.join(",")}:${pI.baf2RxCells}`
        } else {
          var eI;
          const II = null === (eI = this.plans.planAt(wI)) || void 0 === eI ? void 0 : eI.box,
            JI = II ? oi(II, "reactor", ...rI) : Gi(wI, 1, ...rI, ji("reactor", rI[0])),
            iI = this.readInterior(JI);
          xI = jg(kI, iI), MI = iI, uI = `${kI.join(",")}:${iI.join("")}`
        }(null === (JI = this.looksOf) || void 0 === JI ? void 0 : JI.key) !== uI && (this.looksOf = {
          key: uI,
          looks: Tg(kI, MI)
        }), this.view = {
          status: pI,
          dims: rI,
          plan: xI,
          inner: kI,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(wI),
          odConfirmed: this.odConfirmed || 0 !== (pI.baf2RxFlags & SI),
          guide: this.plans.guideOn(),
          throttlePending: null !== mI,
          pendingFlags: this.flags.pendingMask(),
          busy: gI,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (EI || gI.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Mx(this.raw)
        }), 250))
      }
    }
    class OP {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jP;
        this.plans = II, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new SP, this.redraw = null, this.size = new dP(JI, iI), this.oneShots = new GP(iI)
      }
      set(II) {
        !II.baf2BatOpen && this.view && tP(this.view.status.baf2BatAt) === tP(II.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(II), this.Mx(II)
      }
      tap(II, JI) {
        if (!this.view) return;
        const iI = sP(this.view.status);
        this.oneShots.tap(II, (II => sP(II) !== iI), JI) && this.Mx(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(II) {
        this.size.notTaken = II
      }
      resize(II) {
        this.view && (this.size.Le(this.plans, this.view.status.baf2BatAt, II), this.Mx(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Mx(this.view.status)
      }
      subscribe(II) {
        return this.listeners.subscribe(II)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Mx(II) {
        const JI = this.size.shown(II.baf2BatDims),
          iI = this.oneShots.busyIds();
        this.view = {
          status: II,
          dims: JI,
          capacity: iw(JI, II.baf2BatDims) ? II.baf2BatCapacity : Og(...JI),
          guide: this.plans.guideOn(),
          busy: iI
        }, this.listeners.notify(), iI.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Mx(this.view.status)
        }), 250))
      }
    }
    const YP = "buildAFactory2Game:";

    function RP() {
      var II;
      const JI = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!JI) return null;
      const iI = JI.querySelector(".ExitButton");
      return function(II, JI) {
        const iI = JI ? JI.left - 8 : II.right;
        return {
          left: II.left,
          top: II.top,
          width: Math.max(0, iI - II.left),
          height: II.height
        }
      }(JI.getBoundingClientRect(), null !== (II = null === iI || void 0 === iI ? void 0 : iI.getBoundingClientRect()) && void 0 !== II ? II : null)
    }
    const QP = (0, pI.memo)((function(II) {
      let {
        store: JI
      } = II;
      const {
        t: iI
      } = (0, Lr.D)(), [rI, mI] = (0, pI.useState)((() => JI.get())), [EI, gI] = (0, pI.useState)((() => performance.now()));
      (0, pI.useEffect)((() => (mI(JI.get()), JI.subscribe((() => {
        mI(JI.get()), gI(performance.now())
      })))), [JI]);
      const {
        alarm: wI,
        boomAt: MI
      } = rI, uI = null !== wI && null !== wI.secs, [xI, kI] = (0, pI.useState)(null);
      (0, pI.useEffect)((() => {
        if (!uI) return;
        kI(RP());
        const II = setInterval((() => {
          gI(performance.now()), kI(RP())
        }), 250);
        return () => {
          clearInterval(II)
        }
      }), [uI]);
      const [eI, PI] = (0, pI.useState)(!1);
      return (0, pI.useEffect)((() => {
        if (MI === -1 / 0) return;
        PI(!0);
        const II = setTimeout((() => {
          PI(!1)
        }), 1300);
        return () => {
          clearTimeout(II)
        }
      }), [MI]), (0, xm.jsxs)(xm.Fragment, {
        children: [null !== wI && (0, xm.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: iI(wI.hot ? `${YP}rxAlarmSiren` : `${YP}rxAlarmDamaged`, {
            amount: String(wI.damage)
          })
        }), null !== wI && null !== wI.secs && (0, xm.jsx)("div", {
          className: xI ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== xI && void 0 !== xI ? xI : void 0,
          "aria-live": "assertive",
          children: iI(`${YP}rxAlarmCountdown`, {
            amount: String((DI = wI.secs, LI = EI - wI.receivedAt, Math.max(1, Math.ceil(DI - LI / 1e3))))
          })
        }), eI && (0, xm.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var DI, LI
    }));
    class UP {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      Dk(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const iI = II.baf2RxAlarmAt.join(",");
        let pI = this.snapshot.boomAt;
        if (II.baf2RxAlarmBoom) this.byReactor.delete(iI), pI = JI;
        else if (II.baf2RxAlarmDamage <= 0) this.byReactor.delete(iI);
        else {
          var rI;
          this.byReactor.set(iI, {
            damage: II.baf2RxAlarmDamage,
            secs: null !== (rI = II.baf2RxAlarmSecs) && void 0 !== rI ? rI : null,
            hot: !0 === II.baf2RxAlarmHot,
            receivedAt: JI
          })
        }
        this.Mx(pI)
      }
      retain(II) {
        let JI = !1;
        for (const iI of [...this.byReactor.keys()]) II.has(iI) || (this.byReactor.delete(iI), JI = !0);
        JI && this.Mx(this.snapshot.boomAt)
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
      Mx(II) {
        let JI = null;
        for (const iI of this.byReactor.values())(!JI || iI.damage > JI.damage) && (JI = iI);
        this.snapshot = {
          alarm: JI,
          boomAt: II
        };
        for (const iI of this.listeners) iI()
      }
    }
    const lP = {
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

    function vP(II) {
      return [II[0], II[1], II[2]]
    }

    function zP(II) {
      return `${II[0]},${II[1]},${II[2]}`
    }
    class BP {
      constructor(II) {
        if (this.plans = II, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var II;
            return {
              active: this.glows.flatMap((II => {
                let {
                  record: JI
                } = II;
                return JI ? [JI] : []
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
      check(II, JI, iI) {
        const pI = new Set(JI.map((II => zP(II.box.ctrl))));
        for (const EI of function(II, JI) {
            const iI = [],
              pI = new Map(II);
            II.clear();
            for (const rI of JI) {
              const JI = Re(rI.box.ctrl),
                mI = rI.formed ? rI.level : 0;
              II.set(JI, mI), mI > 0 && 0 === pI.get(JI) && iI.push(rI)
            }
            return iI
          }(this.levels, this.plans.all())) pI.has(zP(EI.box.ctrl)) && this.show(II, EI, "on", iI);
        const rI = this.plans.lastFormed();
        if (null === rI || rI.receivedAt <= this.flashedAt) return null;
        this.flashedAt = rI.receivedAt;
        const mI = function(II, JI) {
          var iI;
          const pI = Re(II);
          return null !== (iI = JI.find((II => Re(II.box.ctrl) === pI))) && void 0 !== iI ? iI : null
        }(rI.ctrl, JI);
        return mI && this.show(II, mI, "formed", iI), mI
      }
      fade(II, JI) {
        0 !== this.glows.length && (this.glows = this.glows.filter((iI => {
          let {
            mesh: pI,
            glow: rI,
            startMs: mI,
            record: EI
          } = iI;
          const gI = (JI - mI) / lP[rI].ms;
          return gI >= 1 ? (II.disposeGameMesh(pI), EI && (EI.endMs = JI), !1) : (II.setGameMesh(pI, {
            visibility: "formed" === rI ? 1 - gI : Math.sin(Math.PI * gI)
          }), !0)
        })))
      }
      dispose(II) {
        for (const {
            mesh: iI
          }
          of this.glows) II.disposeGameMesh(iI);
        this.glows = [], this.levels.clear();
        const JI = "undefined" !== typeof window ? window : null;
        (null === JI || void 0 === JI ? void 0 : JI.baf2Glows) === this.devAccessor && delete JI.baf2Glows
      }
      show(II, JI, iI, pI) {
        const {
          lo: rI,
          hi: mI
        } = ew(JI.box);
        let EI = null;
        this.devLog && (EI = {
          glow: iI,
          ctrl: vP(JI.box.ctrl),
          lo: vP(rI),
          hi: vP(mI),
          startMs: pI,
          endMs: null
        }, this.devLog.push(EI), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(II, iI, (0, ve.q)(rI, mI, lP[iI].thick)),
          glow: iI,
          startMs: pI,
          record: EI
        })
      }
      build(II, JI, iI) {
        const pI = (0, ve.l)(II, iI, {
          rgb: lP[JI].colour,
          alpha: 1
        });
        return II.setGameMesh(pI, {
          visibility: 0
        }), pI
      }
    }
    const ID = 1 / .6,
      JD = {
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
        blendMode: Lg.f.Standard,
        soft: !0
      },
      iD = {
        ...JD,
        size: [.25, .4],
        count: 2
      };

    function pD(II) {
      return {
        colours: [II, II],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Lg.f.Add,
        soft: !1
      }
    }
    const rD = pD([150, 225, 255]),
      mD = pD([185, 145, 255]),
      ED = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function gD(II) {
      const JI = yJ[II];
      return null === JI.fuelSlot || QJ(JI) ? ED.includes(II) ? mD : rD : JD
    }
    const wD = {
        kind: "smokePuff"
      },
      MD = [.2, .025, .2];

    function uD(II, JI) {
      const [
        [iI, pI, rI],
        [mI, EI, gI]
      ] = II.colours;
      return {
        texture: II.soft ? wD : "square_particle",
        capacity: JI,
        minLifeTime: II.life[0] / ID,
        maxLifeTime: II.life[1] / ID,
        minEmitPower: II.power[0] * ID,
        maxEmitPower: II.power[1] * ID,
        minSize: II.size[0],
        maxSize: II.size[1],
        emitRate: 0,
        gravity: [0, II.lift * ID * ID, 0],
        dir1: [-II.spread, 1, -II.spread],
        dir2: [II.spread, 1, II.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [iI, pI, rI, II.alpha],
          maxColor: [mI, EI, gI, II.alpha]
        }, {
          timeFraction: 1,
          minColor: [iI, pI, rI, 0],
          maxColor: [mI, EI, gI, 0]
        }],
        blendMode: II.blendMode
      }
    }
    class xD {
      constructor(II) {
        this.fixed = II, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(II, JI, iI) {
        var pI;
        if (iI === this.lastFrame) return !1;
        this.lastFrame = iI;
        const rI = this.at;
        rI[0] = JI[0] + .5, rI[1] = JI[1] + 1.025, rI[2] = JI[2] + .5;
        const mI = null !== (pI = this.fixed) && void 0 !== pI ? pI : gI() ? iD : JD;
        let EI = this.particles.get(mI);
        return EI || (EI = II.createParticles(function(II) {
          return uD(II, Math.ceil(12 * II.count * II.life[1]) + II.count)
        }(mI), {
          pos: rI,
          half: MD
        }), this.particles.set(mI, EI)), EI.moveTo(rI), EI.emit(mI.count), !0
      }
      dispose() {
        for (const II of this.particles.values()) II.stop();
        this.particles.clear()
      }
    }
    class kD {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(II) {
        this.indexed = !0;
        for (const JI of XJ) {
          const iI = gD(JI);
          for (let pI = 1; pI <= 4; pI++) {
            const rI = II.blockNameToBlockId(`${JI}|meta|rot${pI}|Running`, !0);
            if (null === rI) continue;
            let mI = this.pufferIndexByStyle.get(iI);
            void 0 === mI && (mI = this.pufferList.push(new xD(iI === JD ? null : iI)) - 1, this.pufferIndexByStyle.set(iI, mI)), this.pufferIndexById[rI] = mI + 1
          }
        }
      }
      onAfterRender(II, JI) {
        this.indexed || this.index(II);
        const iI = performance.now(),
          pI = 0 === this.lastMs ? 0 : Math.min(iI - this.lastMs, 250) / 1e3;
        this.lastMs = iI, this.frame++, II.particlesEnabled() ? (this.scan(II, JI), this.puff(II, pI)) : this.sources = []
      }
      dispose() {
        for (const II of this.pufferList) II.dispose();
        this.sources = [], this.found = []
      }
      scan(II, JI) {
        0 === this.scanRow && (this.origin = [Math.floor(JI[0]) - 12, Math.floor(JI[1]) - 6, Math.floor(JI[2]) - 12]);
        const iI = Math.min(this.scanRow + 16, 325),
          [pI, rI, mI] = this.origin,
          EI = this.hits;
        EI.length = 0;
        for (let gI = this.scanRow; gI < iI; gI++) {
          const JI = pI + gI % 25,
            iI = rI + Math.floor(gI / 25);
          II.scanBlocks(JI, iI, mI, JI + 1, iI + 1, mI + 25, this.pufferIndexById, EI)
        }
        for (let gI = 0; gI < EI.length; gI += 4) {
          const II = EI[gI + 3];
          this.found.push({
            pos: [EI[gI], EI[gI + 1], EI[gI + 2]],
            XE: II,
            puffer: this.pufferList[this.pufferIndexById[II] - 1]
          })
        }
        this.scanRow = iI, 325 === iI && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(II, JI) {
        const iI = this.sources.length;
        if (0 !== iI) {
          this.budget = Math.min(this.budget + Math.min(iI / 1.2, 12) * JI, 2);
          for (let JI = 0; JI < iI && this.budget >= 1; JI++) {
            const JI = this.sources[this.cursor % iI];
            this.cursor = (this.cursor + 1) % iI, II.getBlockId(JI.pos[0], JI.pos[1], JI.pos[2]) === JI.XE && (JI.puffer.puff(II, JI.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const eD = {
        ...pD([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      PD = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function DD(II) {
      return 0 === II.spots.length ? 0 : Math.min(1 * II.level, 4)
    }

    function LD(II) {
      return 0 === II.glass.length ? 0 : Math.min(.75 * II.level, 3)
    }

    function XD(II) {
      return `${II.ctrl.join(",")}:${II.rot}:${II.cu},${II.cv}:${II.w},${II.h},${II.d}`
    }

    function HD(II, JI) {
      const iI = JI.w - 2,
        pI = JI.h - 2,
        rI = JI.d - 2,
        mI = [];
      for (let EI = 0; EI < iI * pI * rI; EI++) {
        const gI = EI % iI,
          wI = Math.floor(EI / iI) % rI,
          MI = Math.floor(EI / (iI * rI));
        if (gI > 0 && gI < iI - 1 && wI > 0 && wI < rI - 1 && MI > 0 && MI < pI - 1) continue;
        const uI = ai(JI, Qi(JI, EI)),
          xI = PP(II, uI);
        if (null !== xI && "Fuel Rod" === Ki(xI))
          for (const JI of PD) {
            const iI = [uI[0] + JI[0], uI[1] + JI[1], uI[2] + JI[2]];
            hD(II, iI) && mI.push(ZD(iI, JI))
          }
      }
      return mI
    }

    function qD(II, JI) {
      const {
        lo: iI,
        hi: pI
      } = ew(JI), rI = [];
      for (let mI = iI[0]; mI < pI[0]; mI++)
        for (let JI = iI[1]; JI < pI[1]; JI++) {
          const EI = mI === iI[0] || mI === pI[0] - 1 || JI === iI[1] || JI === pI[1] - 1 ? 1 : Math.max(1, pI[2] - 1 - iI[2]);
          for (let gI = iI[2]; gI < pI[2]; gI += EI) {
            const EI = [mI, JI, gI];
            if (!hD(II, EI)) continue;
            const wI = mI === iI[0] ? PD[1] : mI === pI[0] - 1 ? PD[0] : gI === iI[2] ? PD[5] : gI === pI[2] - 1 ? PD[4] : JI === iI[1] ? PD[3] : PD[2];
            rI.push(ZD(EI, wI))
          }
        }
      return rI
    }

    function hD(II, JI) {
      const iI = PP(II, JI);
      return null !== iI && "Reactor Glass" === Ki(iI)
    }

    function ZD(II, JI) {
      return [
        [II[0] + .5 + .55 * JI[0], II[1] + .5 + .55 * JI[1], II[2] + .5 + .55 * JI[2]],
        [0 === JI[0] ? .4 : .02, 0 === JI[1] ? .4 : .02, 0 === JI[2] ? .4 : .02]
      ]
    }
    class KD {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(II, JI, iI, pI) {
        const rI = [],
          mI = new Set;
        for (const MI of JI) {
          var EI, gI, wI;
          const {
            box: JI
          } = MI;
          if ("reactor" !== MI.kind || MI.level <= 0 || (JI.ctrl[0] - iI[0]) ** 2 + (JI.ctrl[1] - iI[1]) ** 2 + (JI.ctrl[2] - iI[2]) ** 2 > 576) continue;
          const uI = XD(JI);
          mI.add(uI);
          let xI = this.spots.get(uI);
          if ((!xI || pI - xI.at > 3e3) && (xI = {
              at: pI,
              spots: HD(II, JI),
              glass: qD(II, JI)
            }, this.spots.set(uI, xI)), 0 === xI.spots.length && 0 === xI.glass.length) continue;
          const kI = this.sparking.find((II => II.key === uI));
          rI.push({
            key: uI,
            level: MI.level,
            spots: xI.spots,
            glass: xI.glass,
            budget: null !== (EI = null === kI || void 0 === kI ? void 0 : kI.budget) && void 0 !== EI ? EI : 0,
            cursor: null !== (gI = null === kI || void 0 === kI ? void 0 : kI.cursor) && void 0 !== gI ? gI : 0,
            glassBudget: null !== (wI = null === kI || void 0 === kI ? void 0 : kI.glassBudget) && void 0 !== wI ? wI : 0
          })
        }
        for (const MI of this.spots.keys()) mI.has(MI) || this.spots.delete(MI);
        this.sparking = rI
      }
      emit(II, JI, iI) {
        var pI;
        if (0 === this.sparking.length || !II.particlesEnabled() || iI === this.lastFrame) return;
        this.lastFrame = iI;
        let rI = 0,
          mI = 0;
        for (const PI of this.sparking) rI += DD(PI), mI += LD(PI);
        const EI = rI > 8 ? 8 / rI : 1,
          gI = mI > 6 ? 6 / mI : 1;
        let wI, MI = null,
          uI = null;
        for (const PI of this.sparking) PI.budget = Math.min(PI.budget + DD(PI) * EI * JI, 2), PI.budget >= 1 && (!MI || PI.budget > MI.budget) && (MI = PI), PI.glassBudget = Math.min(PI.glassBudget + LD(PI) * gI * JI, 2), PI.glassBudget >= 1 && (!uI || PI.glassBudget > uI.glassBudget) && (uI = PI);
        if (MI) MI.budget--, wI = MI.spots[MI.cursor++ % MI.spots.length];
        else {
          if (!uI) return;
          uI.glassBudget--, wI = uI.glass[Math.floor(Math.random() * uI.glass.length)]
        }
        const [xI, kI] = wI, eI = null !== (pI = this.emitter) && void 0 !== pI ? pI : this.create(II, xI, kI);
        eI.moveTo(xI, kI), eI.emit(eD.count)
      }
      dispose() {
        var II;
        null === (II = this.emitter) || void 0 === II || II.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(II, JI, iI) {
        const pI = Math.ceil(14 * eD.count * eD.life[1]) + eD.count;
        return this.emitter = II.createParticles(uD(eD, pI), {
          pos: JI,
          half: iI
        }), this.emitter
      }
    }
    const yD = [2, 3.2],
      cD = 1 / 3,
      nD = 1 / .6,
      CD = {
        texture: wD,
        capacity: Math.ceil(18 * yD[1]) + 4,
        minLifeTime: yD[0] / nD,
        maxLifeTime: yD[1] / nD,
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
        blendMode: Lg.f.Standard
      };
    class FD {
      constructor(II) {
        this.plans = II, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new KD, this.frame = 0, this.outline = new BP(II)
      }
      onAfterRender(II, JI, iI) {
        const pI = performance.now(),
          rI = 0 === this.lastMs ? 0 : Math.min(pI - this.lastMs, 250) / 1e3;
        if (this.lastMs = pI, this.outline.fade(II, pI), this.puff(II, rI, iI), this.sparks.emit(II, rI, this.frame++), pI - this.lastCheckMs < 150) return;
        this.lastCheckMs = pI;
        const mI = this.plans.all().filter((II => II.formed && ND(II.box.ctrl, iI) <= 4096));
        this.plumes = mI.filter((II => "reactor" === II.kind && II.level > 0)).map((II => ({
          box: II.box,
          level: II.level
        }))), this.updateHums(II, JI, mI, iI), this.sparks.update(II, mI, iI, pI), this.chimeFormed(II, JI, mI, pI)
      }
      dispose(II) {
        var JI;
        this.outline.dispose(II), null === (JI = this.steam) || void 0 === JI || JI.dispose(), this.steam = null, this.sparks.dispose();
        for (const iI of this.hums.values()) iI.stop();
        this.hums.clear()
      }
      chimeFormed(II, JI, iI, pI) {
        const rI = this.outline.check(II, iI, pI);
        rI && II.playSound(JI, "exp_levelup", .6, 1, {
          Up: [rI.box.ctrl[0] + .5, rI.box.ctrl[1], rI.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(II, JI, iI) {
        const pI = this.plumes;
        if (0 === pI.length || !II.particlesEnabled()) return void(this.plumeBudget = 0);
        const rI = pI.reduce(((II, JI) => II + 3 * JI.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + rI * JI, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let mI = this.plumeCursor % (rI / 3);
        this.plumeCursor++;
        let EI = pI[0];
        for (const xI of pI) {
          if (mI < xI.level) {
            EI = xI;
            break
          }
          mI -= xI.level
        }
        const {
          lo: gI,
          hi: wI
        } = ew(EI.box);
        if (function(II, JI, iI) {
            const pI = Math.max(II[0] - iI[0], 0, iI[0] - JI[0]),
              rI = Math.max(II[2] - iI[2], 0, iI[2] - JI[2]);
            return Math.hypot(pI, iI[1] - JI[1], rI)
          }(gI, wI, iI) < 6 && Math.random() > cD) return;
        const MI = [(gI[0] + wI[0]) / 2, wI[1] + .05, (gI[2] + wI[2]) / 2],
          uI = [(wI[0] - gI[0]) / 2 - .5, .05, (wI[2] - gI[2]) / 2 - .5];
        this.steam ??= II.createParticles(CD, {
          pos: MI,
          half: uI
        }), this.steam.moveTo(MI, uI), this.steam.emit(1)
      }
      updateHums(II, JI, iI, pI) {
        const rI = new Map;
        for (const EI of iI) "reactor" === EI.kind && EI.level > 0 && ND(EI.box.ctrl, pI) <= 576 && rI.set(`${mI=EI.box.ctrl,`${mI[0]},${mI[1]},${mI[2]}`}:${EI.level}`, EI);
        var mI;
        for (const [EI, gI] of this.hums) rI.has(EI) || (gI.stop(), this.hums.delete(EI));
        for (const [EI, gI] of rI) {
          if (this.hums.has(EI)) continue;
          const {
            lo: iI,
            hi: pI
          } = ew(gI.box), rI = [(iI[0] + pI[0]) / 2, iI[1], (iI[2] + pI[2]) / 2], mI = II.playSound(JI, "rocketEngineLoop", .08 + .06 * gI.level, .55, {
            Up: rI,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          mI && this.hums.set(EI, mI)
        }
      }
    }

    function ND(II, JI) {
      return (II[0] - JI[0]) ** 2 + (II[1] - JI[1]) ** 2 + (II[2] - JI[2]) ** 2
    }
    class AD {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      Dk(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const pI = [II.baf2BombAt[0], II.baf2BombAt[1], II.baf2BombAt[2]],
          rI = II.baf2BombR;
        if (II.baf2BombBoom) {
          const II = Math.hypot(JI[0] - pI[0], JI[1] - pI[1], JI[2] - pI[2]);
          this.Mx({
            fuse: null,
            blast: {
              at: pI,
              r: rI,
              receivedAt: iI,
              distance: II,
              flash: II <= 3 * rI
            }
          })
        } else this.Mx({
          ...this.snapshot,
          fuse: II.baf2BombMs > 0 ? {
            at: pI,
            r: rI,
            endsAt: iI + II.baf2BombMs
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
      Mx(II) {
        this.snapshot = II;
        for (const JI of this.listeners) JI()
      }
    }
    const VD = (0, pI.memo)((function(II) {
      var JI;
      let {
        store: iI
      } = II;
      const {
        t: rI
      } = (0, Lr.D)(), [mI, EI] = (0, pI.useState)((() => iI.get())), [gI, wI] = (0, pI.useState)((() => performance.now()));
      (0, pI.useEffect)((() => (EI(iI.get()), iI.subscribe((() => {
        EI(iI.get()), wI(performance.now())
      })))), [iI]);
      const {
        fuse: MI,
        blast: uI
      } = mI;
      (0, pI.useEffect)((() => {
        if (!MI) return;
        const II = setInterval((() => {
          wI(performance.now())
        }), 250);
        return () => {
          clearInterval(II)
        }
      }), [MI]);
      const [xI, kI] = (0, pI.useState)(!1);
      (0, pI.useEffect)((() => {
        if (null === uI || void 0 === uI || !uI.flash) return;
        kI(!0);
        const II = setTimeout((() => {
          kI(!1)
        }), 2500);
        return () => {
          clearTimeout(II)
        }
      }), [uI]);
      const eI = MI ? function(II, JI) {
        return II.endsAt <= JI ? 0 : Math.ceil((II.endsAt - JI) / 1e3)
      }(MI, gI) : 0;
      return (0, xm.jsxs)(xm.Fragment, {
        children: [eI > 0 && (0, xm.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: rI("buildAFactory2Game:bombCountdown", {
            amount: String(eI),
            radius: String(null !== (JI = null === MI || void 0 === MI ? void 0 : MI.r) && void 0 !== JI ? JI : 0)
          })
        }), xI && (0, xm.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function bD(II) {
      const JI = Math.min(4, Math.max(1, II / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * II / 4)),
        capSpread: Math.min(5 * II / 8, 24 * JI),
        capThick: 6 * JI,
        stemHalfWidth: 3 * JI,
        puffScale: JI
      }
    }
    class WD {
      constructor() {
        this.held = !1
      }
      hold(II) {
        II.getCameraFar() < 1e3 && (II.setCameraFar(1e3), this.held = !0)
      }
      release(II) {
        this.held && (this.held = !1, II.setCameraFar(null))
      }
    }
    const GD = 1 / .6,
      jD = [.2, .1, .2],
      oD = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      fD = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Lg.f.Standard,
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
      sD = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Lg.f.Standard,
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
      tD = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Lg.f.Standard,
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
      SD = {
        texture: wD,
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
        blendMode: Lg.f.Add
      };
    class TD {
      constructor(II) {
        this.store = II, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new WD, this.timers = []
      }
      onAfterRender(II, JI) {
        const iI = performance.now(),
          pI = 0 === this.lastMs ? 0 : Math.min(iI - this.lastMs, 250) / 1e3;
        this.lastMs = iI;
        const {
          fuse: rI,
          blast: mI
        } = this.store.get();
        null !== mI && mI !== this.shownBlast && (this.shownBlast = mI, this.startBlast(II, JI, mI, iI));
        const EI = II.particlesEnabled();
        null !== rI && rI.endsAt > iI && EI ? this.emitBeacon(II, rI, pI, iI) : this.beaconBudget = 0, null !== this.cloud && (iI - this.cloud.startMs > 33e3 ? this.disposeCloud(II) : (this.far.hold(II), EI && this.emitCloud(II, pI, iI)))
      }
      dispose(II) {
        var JI;
        null === (JI = this.beacon) || void 0 === JI || JI.dispose(), this.beacon = null, this.disposeCloud(II);
        for (const iI of this.timers) clearTimeout(iI);
        this.timers.length = 0
      }
      emitBeacon(II, JI, iI, pI) {
        const rI = JI.endsAt - pI < 5e3 ? 350 : 1e3,
          mI = .5 + .5 * Math.sin(2 * Math.PI * pI / rI);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * mI * iI, 4), this.beaconBudget < 1) return;
        const EI = Math.floor(this.beaconBudget);
        this.beaconBudget -= EI;
        const [gI, wI, MI] = JI.at, uI = [gI + .5, wI + 1.1, MI + .5];
        this.beacon ??= II.createParticles(SD, {
          pos: uI,
          half: jD
        }), this.beacon.moveTo(uI), this.beacon.emit(EI)
      }
      startBlast(II, JI, iI, pI) {
        var rI;
        null === (rI = this.beacon) || void 0 === rI || rI.dispose(), this.beacon = null, this.disposeCloud(II);
        const mI = (0, Pg.isMobile)() ? .5 : 1;
        this.streams = [fD, sD, tD].map((II => {
          const JI = Math.round(II.count * mI);
          return {
            spec: II,
            particles: null,
            rate: JI / ((II.toMs - II.fromMs) / 1e3),
            budget: 0,
            left: JI
          }
        })), this.cloud = {
          blast: iI,
          startMs: pI
        };
        const EI = Math.max(.25, 1 - iI.distance / (6 * iI.r)),
          gI = iI.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [iI, pI, rI] of oD) aD(II, JI, iI, EI * pI, rI)
        }), gI))
      }
      emitCloud(II, JI, iI) {
        const {
          blast: pI,
          startMs: rI
        } = this.cloud, mI = iI - rI, [EI, gI, wI] = pI.at, MI = bD(pI.r);
        for (const uI of this.streams) {
          const {
            spec: iI
          } = uI;
          if (uI.left <= 0 || mI < iI.fromMs) continue;
          uI.budget += uI.rate * JI;
          const rI = Math.min(Math.floor(uI.budget), uI.left);
          if (rI < 1) continue;
          uI.budget -= rI, uI.left -= rI;
          const xI = uI.particles ??= this.createStream(II, iI, pI);
          if (iI === fD) {
            const II = MI.stemHalfWidth;
            xI.moveTo([EI, gI + 1, wI], [II, 1, II])
          } else if (iI === sD) {
            const II = MI.capSpread * Math.min(1, (mI - iI.fromMs) / 3e3),
              JI = Math.sqrt(Math.random()),
              pI = 2 * Math.random() * Math.PI,
              rI = Math.cos(pI) * JI,
              uI = Math.sin(pI) * JI,
              kI = EI + rI * II,
              eI = wI + uI * II,
              PI = MI.capThick,
              DI = gI + MI.capHeight + PI * (1 - JI * JI) * 2;
            xI.setDirections([.7 * rI, .05, .7 * uI], [rI, .2, uI]), xI.moveTo([kI, DI, eI], [PI, PI, PI])
          } else {
            this.ringAngle += 2.39996;
            const II = Math.cos(this.ringAngle),
              JI = Math.sin(this.ringAngle);
            xI.setDirections([II, .05, JI], [II, .1, JI]), xI.moveTo([EI + 2 * II, gI + .5, wI + 2 * JI], [0, .5, 0])
          }
          xI.emit(rI)
        }
      }
      createStream(II, JI, iI) {
        const {
          r: pI
        } = iI, rI = Math.max(JI.life[0], pI / 25), mI = JI === tD ? [.9 * rI, rI] : JI.life, EI = bD(pI), gI = JI === tD ? 1 : EI.puffScale, wI = {
          texture: wD,
          capacity: JI.count + 4,
          minLifeTime: mI[0] / GD,
          maxLifeTime: mI[1] / GD,
          minSize: JI.size[0] * gI,
          maxSize: JI.size[1] * gI,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, JI.gravity * GD * GD, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: JI.from[0],
            maxColor: JI.from[1]
          }, {
            timeFraction: .6,
            minColor: dD(JI.from[0], JI.to[0]),
            maxColor: dD(JI.from[1], JI.to[1])
          }, {
            timeFraction: 1,
            minColor: JI.to[0],
            maxColor: JI.to[1]
          }],
          blendMode: JI.blend
        };
        if (JI === fD) {
          const II = EI.capHeight / ((mI[0] + mI[1]) / 2);
          wI.minEmitPower = .9 * II * GD, wI.maxEmitPower = 1.05 * II * GD, wI.dir1 = [-.1, 1, -.1], wI.dir2 = [.1, 1, .1]
        } else JI === sD ? (wI.minEmitPower = 1.2, wI.maxEmitPower = 2, wI.dir1 = [-1, .05, -1], wI.dir2 = [1, .2, 1]) : (wI.minEmitPower = 39.583333333333336, wI.maxEmitPower = 41.66666666666667, wI.dir1 = [1, 0, 0], wI.dir2 = [1, 0, 0]);
        return II.createParticles(wI, {
          pos: iI.at
        })
      }
      disposeCloud(II) {
        for (const iI of this.streams) {
          var JI;
          null === (JI = iI.particles) || void 0 === JI || JI.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(II)
      }
    }

    function dD(II, JI) {
      return [(II[0] + JI[0]) / 2, (II[1] + JI[1]) / 2, (II[2] + JI[2]) / 2, .75 * II[3]]
    }

    function aD(II, JI, iI, pI, rI) {
      try {
        II.playSound(JI, iI, pI, rI)
      } catch (mI) {
        console.error(mI)
      }
    }
    const OD = {
        capacity: 720,
        perS: 100
      },
      YD = {
        capacity: 320,
        perS: 44
      };
    class RD {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(II, JI) {
        this.zone = {
          centre: [...II.centre],
          r: II.r,
          band: II.band ? [II.band[0], II.band[1]] : void 0
        }, this.endsAt = JI
      }
      stop() {
        this.zone = null
      }
      Dk(II, JI) {
        const {
          baf2FalloutMs: iI,
          baf2FalloutAt: pI,
          baf2FalloutR: rI,
          baf2FalloutY: mI
        } = II;
        iI > 0 && pI && void 0 !== rI ? this.start({
          centre: pI,
          r: rI,
          band: mI
        }, JI + iI) : this.stop()
      }
      perS(II, JI, iI) {
        const pI = this.zone;
        if (!pI) return 0;
        const rI = this.endsAt - II;
        return rI <= 0 ? (this.zone = null, 0) : pI.band && (JI[1] < pI.band[0] || JI[1] > pI.band[1]) || Math.hypot(JI[0] - pI.centre[0], JI[2] - pI.centre[2]) > pI.r ? 0 : iI.perS * Math.min(1, rI / 5e3)
      }
    }
    const QD = [5, 7],
      UD = [24, 8, 24],
      lD = .5,
      vD = 1 / .6,
      zD = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class BD {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Pg.isMobile)();
        this.state = new RD, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(II) {
          return II ? YD : OD
        }(II)
      }
      startFallout(II, JI) {
        this.state.start(II, JI)
      }
      stopFallout() {
        this.state.stop()
      }
      Dk(II) {
        this.state.Dk(II, performance.now())
      }
      onAfterRender(II, JI) {
        var iI;
        const pI = performance.now(),
          rI = 0 === this.lastMs ? 0 : Math.min(pI - this.lastMs, 250) / 1e3;
        this.lastMs = pI;
        const mI = this.state.perS(pI, JI, this.tier);
        if (mI <= 0 || !II.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + mI * rI, mI / 4);
        const EI = Math.floor(this.budget);
        if (EI < 1) return;
        this.budget -= EI;
        const gI = this.at;
        gI[0] = JI[0], gI[1] = JI[1] + 12, gI[2] = JI[2];
        const wI = null !== (iI = this.systems) && void 0 !== iI ? iI : this.create(II, gI),
          MI = this.amounts;
        MI[0] = 0, MI[1] = 0;
        for (let uI = 0; uI < EI; uI++) MI[Math.random() < .3 ? 1 : 0]++;
        for (let uI = 0; uI < wI.length; uI++) MI[uI] > 0 && (wI[uI].moveTo(gI, UD), wI[uI].emit(MI[uI]))
      }
      dispose() {
        for (const JI of null !== (II = this.systems) && void 0 !== II ? II : []) {
          var II;
          JI.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(II, JI) {
        return this.systems = zD.map((iI => {
          let {
            rgba: [pI, rI, mI, EI],
            share: gI
          } = iI;
          const wI = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * gI),
            minLifeTime: QD[0] / vD,
            maxLifeTime: QD[1] / vD,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [lD, -1, lD],
            colorGradients: [{
              timeFraction: 0,
              minColor: [pI, rI, mI, 0]
            }, {
              timeFraction: .15,
              minColor: [pI, rI, mI, EI]
            }, {
              timeFraction: .8,
              minColor: [pI, rI, mI, EI]
            }, {
              timeFraction: 1,
              minColor: [pI, rI, mI, 0]
            }],
            blendMode: Lg.f.Standard
          };
          return II.createParticles(wI, {
            pos: JI,
            half: UD
          })
        })), this.systems
      }
    }
    const IL = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function JL(II) {
      const JI = /\|rot(\d)/.exec(II);
      return IL[JI ? Number(JI[1]) : 1]
    }
    var iL = iI(780),
      pL = iI(46136);
    const rL = new Set(iL.q);

    function mL(II) {
      if (-2 !== II.count) return null;
      const JI = vI(II.item);
      return null !== JI && rL.has(JI) ? JI : null
    }

    function EL(II) {
      const {
        width: JI,
        height: iI
      } = (0, pL.d)(II).hitBoxDimensions;
      return .55 / Math.max(JI, iI)
    }

    function gL(II, JI, iI) {
      if (!iI) return !1;
      const pI = II[0] + .5 - JI[0],
        rI = II[1] + .5 - JI[1],
        mI = II[2] + .5 - JI[2];
      return pI * pI + rI * rI + mI * mI <= 576
    }

    function wL(II, JI) {
      return Math.atan2(II[0], II[2]) + Math.PI + JI
    }

    function ML(II, JI) {
      const iI = 2 * Math.PI;
      return (II + iI * JI / 1e4) % iI
    }
    class uL {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = II, this.now = JI, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = II.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(II, JI) {
        if (0 === this.farms.size) return;
        const iI = this.now(),
          pI = Number.isNaN(this.frameMs) ? 0 : Math.min(iI - this.frameMs, 100);
        this.frameMs = iI, iI - this.checkedMs >= 1e3 && (this.checkedMs = iI, this.check(II, JI));
        for (const rI of this.farms.values()) rI.shown && rI.running && null !== rI.model && pI > 0 && (rI.spin = ML(rI.spin, pI), rI.model.setPose(rI.feet, wL(rI.front, rI.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const II of this.farms.values()) this.drop(II);
        this.farms.clear()
      }
      sync() {
        const II = new Set;
        for (const JI of this.labels.list()) {
          const iI = mL(JI);
          if (null === iI) continue;
          II.add(JI.key);
          const pI = this.farms.get(JI.key);
          if ((null === pI || void 0 === pI ? void 0 : pI.mob) === iI) continue;
          pI && this.drop(pI);
          const [rI, mI, EI] = JI.pos;
          this.farms.set(JI.key, {
            pos: JI.pos,
            feet: [rI + .5, mI + 1, EI + .5],
            mob: iI,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [JI, iI] of this.farms) II.has(JI) || (this.drop(iI), this.farms.delete(JI));
        this.checkedMs = -1 / 0
      }
      check(II, JI) {
        for (const iI of this.farms.values()) {
          const [pI, rI, mI] = iI.pos, EI = PP(II, iI.pos);
          null !== EI && Ki(EI) === aI && gL(iI.pos, JI, "Air" === PP(II, [pI, rI + 1, mI])) ? (iI.running = EI.endsWith("|Running"), iI.front = JL(EI), null === iI.model && (iI.model = II.createMobModel(iI.mob, EL(iI.mob)), null === iI.model) || (iI.model.setPose(iI.feet, wL(iI.front, iI.spin)), iI.shown || (iI.model.setVisible(!0), iI.shown = !0))) : (iI.shown && null !== iI.model && iI.model.setVisible(!1), iI.shown = !1)
        }
      }
      drop(II) {
        var JI;
        null === (JI = II.model) || void 0 === JI || JI.dispose(), II.model = null, II.shown = !1
      }
    }
    class xL {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(II) {
        var JI;
        this.island = II.baf2ColIsland, this.islandSite = (JI = II.baf2ColSite) && 8 === JI.length ? {
          spawnXZ: [JI[0], JI[1]],
          coreXZ: [JI[2], JI[3]],
          minXZ: [JI[4], JI[5]],
          maxXZ: [JI[6], JI[7]]
        } : null, this.views = II.baf2ColList.map((II => ({
          entry: uJ(II)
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
        var JI;
        return null === (JI = this.views.find((JI => {
          let {
            entry: iI
          } = JI;
          return iI.focus[0] === II[0] && iI.focus[1] === II[1] + 1 && iI.focus[2] === II[2]
        }))) || void 0 === JI ? void 0 : JI.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(II, JI) {
        return Hw(this.entries(), II, JI)
      }
      lookSource() {
        return {
          handles: II => rp(II) >= 0 || mp(II),
          line: (II, JI) => this.lookLine(II, JI),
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
    const kL = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((II => II / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((II => [II, II + 1, II + 2, II, II + 2, II + 3]))
    };

    function eL(II, JI, iI, pI, rI, mI, EI) {
      let gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const wI = Math.cos(gI),
        MI = Math.sin(gI),
        uI = II.positions.length / 3,
        {
          positions: xI,
          indices: kI
        } = kL;
      for (let eI = 0; eI < xI.length; eI += 3) {
        const gI = xI[eI] * rI,
          uI = xI[eI + 2] * EI;
        II.positions.push(JI + gI * wI + uI * MI, iI + xI[eI + 1] * mI, pI - gI * MI + uI * wI)
      }
      for (const eI of kI) II.indices.push(uI + eI)
    }

    function PL(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return JI < 1 ? {
        rgb: II,
        alpha: JI
      } : {
        rgb: II,
        alpha: 1,
        opaque: !0
      }
    }
    class DL {
      constructor(II, JI) {
        this.style = II, this.perSource = JI, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(II) {
        this.sources = II, 0 === II.length && (this.budget = 0)
      }
      Tx(II, JI, iI) {
        const pI = this.sources.length;
        if (0 !== pI) {
          var rI, mI;
          this.budget = Math.min(this.budget + (rI = pI, mI = this.perSource, Math.min(rI * mI, Gw) * JI), 2);
          for (let JI = 0; JI < pI && this.budget >= 1; JI++) {
            const JI = this.sources[this.cursor % pI];
            this.cursor = (this.cursor + 1) % pI;
            if (!(Math.max(Math.abs(JI.x - iI[0]), Math.abs(JI.y - iI[1]), Math.abs(JI.z - iI[2])) > 32)) return this.puff(II, JI), void this.budget--
          }
        }
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.dispose(), this.particles = null, this.sources = []
      }
      puff(II, JI) {
        let {
          x: iI,
          y: pI,
          z: rI,
          h: mI,
          faces: EI
        } = JI;
        const gI = function(II, JI, iI, pI, rI) {
            const [mI, EI, gI] = rI[Math.floor(Math.random() * rI.length)], wI = .04, MI = (II, JI, iI) => II > 0 ? JI + iI + wI : II < 0 ? JI - wI : JI + .1, uI = (II, JI, iI) => II > 0 ? JI + iI + wI : II < 0 ? JI - wI : JI + iI - .1, xI = [MI(mI, II, 1), MI(EI, JI, pI), MI(gI, iI, 1)], kI = [uI(mI, II, 1), uI(EI, JI, pI), uI(gI, iI, 1)];
            return {
              pos: [(xI[0] + kI[0]) / 2, (xI[1] + kI[1]) / 2, (xI[2] + kI[2]) / 2],
              half: [(kI[0] - xI[0]) / 2, (kI[1] - xI[1]) / 2, (kI[2] - xI[2]) / 2],
              out: [mI, EI, gI]
            }
          }(iI, pI, rI, mI, EI),
          {
            style: wI
          } = this,
          MI = this.particles ??= II.createParticles(uD(wI, Math.ceil(wI.count * Gw * wI.life[1]) + 4), gI);
        MI.moveTo(gI.pos, gI.half);
        const [uI, xI, kI] = gI.out, eI = wI.spread;
        MI.setDirections([uI - eI, .6 + xI, kI - eI], [uI + eI, 1 + xI, kI + eI]), MI.emit(wI.count)
      }
    }
    const LL = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class XL {
      constructor() {
        this.green = new DL(ow.green, bw), this.pink = new DL(ow.pink, Ww), this.colliders = [], this.lastMs = 0
      }
      setSources(II) {
        this.colliders = II;
        const JI = [],
          iI = [];
        for (const pI of II) {
          const [II, rI, mI] = pI.focus;
          JI.push({
            x: II,
            y: rI - 1,
            z: mI,
            h: 2,
            faces: LL
          });
          for (let JI = 0; JI < 4; JI++) {
            if (!pI.live[JI]) continue;
            const [II, rI, mI] = wp(pI.focus, JI, zi.LASER_D), [EI, , gI] = gp[JI], wI = LL.filter((II => II[0] !== EI || II[2] !== gI || 0 !== II[1]));
            iI.push({
              x: II,
              y: rI,
              z: mI,
              h: 1,
              faces: wI
            })
          }
        }
        this.green.setSources(JI), this.pink.setSources(iI)
      }
      onAfterRender(II) {
        const JI = performance.now(),
          iI = 0 === this.lastMs ? 0 : Math.min(JI - this.lastMs, 250) / 1e3;
        if (this.lastMs = JI, 0 === this.colliders.length || !II.particlesEnabled()) return;
        const pI = II.getCameraPosition();
        this.green.Tx(II, iI, pI), this.pink.Tx(II, iI, pI)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const HL = 1.04,
      qL = PL([1, 120 / 255, 220 / 255]),
      hL = PL([1, .25, .25], .35);
    class ZL {
      constructor(II) {
        this.store = II, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new XL
      }
      onAfterRender(II) {
        this.store.version() !== this.builtVersion && this.rebuild(II);
        const JI = performance.now();
        for (const iI of this.beams) {
          const pI = 1 + .35 * Math.sin(JI / 700 * Math.PI * 2 + iI.phase);
          II.setGameMesh(iI.mesh, {
            scale: [iI.alongX ? 1 : pI, pI, iI.alongX ? pI : 1]
          })
        }
        this.glow.onAfterRender(II)
      }
      dispose(II) {
        this.clear(II), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(II) {
        this.clear(II), this.builtVersion = this.store.version();
        const JI = [];
        for (const {
            entry: iI
          }
          of this.store.colliders()) iI.on && iI.live.some(Boolean) && (this.addBeams(II, iI), JI.push(iI)), iI.blockers.length > 0 && this.addMarkers(II, iI);
        this.glow.setSources(JI)
      }
      addBeams(II, JI) {
        const [iI, pI, rI] = JI.focus, mI = Vw - .25, EI = (.25 + Vw) / 2;
        for (let gI = 0; gI < 4; gI++) {
          if (!JI.live[gI]) continue;
          const [wI, , MI] = gp[gI], uI = 0 !== wI, xI = {
            positions: [],
            indices: []
          };
          eL(xI, 0, 0, 0, uI ? mI : .2, .2, uI ? .2 : mI);
          const kI = [iI + .5 + wI * EI, pI + .5, rI + .5 + MI * EI],
            eI = II.createGameMesh(xI, qL, kI);
          this.meshes.push(eI), this.beams.push({
            mesh: eI,
            alongX: uI,
            phase: gI * Math.PI / 2
          })
        }
      }
      addMarkers(II, JI) {
        const iI = JI.blockers[0],
          pI = {
            positions: [],
            indices: []
          };
        for (const [rI, mI, EI] of JI.blockers) eL(pI, rI - iI[0] + .5, mI - iI[1] + .5, EI - iI[2] + .5, HL, HL, HL);
        this.meshes.push(II.createGameMesh(pI, hL, iI))
      }
      clear(II) {
        for (const JI of this.meshes) II.disposeGameMesh(JI);
        this.meshes = [], this.beams = []
      }
    }
    const KL = [.56, .83, 1],
      yL = [1, .73, .08],
      cL = [1, .25, .25],
      nL = [.85, .85, .85],
      CL = [.3, .45, .6];

    function FL(II, JI, iI, pI) {
      let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const EI = rI / 2,
        gI = rI + mI;
      for (const wI of [-EI, EI])
        for (const rI of [-EI, EI]) eL(II, JI, iI + wI, pI + rI, gI, mI, mI), eL(II, JI + wI, iI, pI + rI, mI, gI, mI), eL(II, JI + wI, iI + rI, pI, mI, mI, gI)
    }

    function NL(II) {
      return JI => II.isBlockInLoadedChunk(JI[0], JI[1], JI[2]) && 0 === II.getBlockId(JI[0], JI[1], JI[2])
    }

    function AL(II) {
      return II.map((II => {
        let {
          free: JI,
          blocked: iI,
          gaps: pI,
          supports: rI
        } = II;
        return `${JI.join(";")}|${iI.join(";")}|${pI.join(";")}|${rI.join(";")}`
      })).join("/")
    }

    function VL(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const mI = JI[0],
        EI = {
          positions: [],
          indices: []
        };
      for (const [gI, wI, MI] of JI) FL(EI, gI - mI[0] + .5, wI - mI[1] + .5, MI - mI[2] + .5, pI, rI);
      return II.createGameMesh(EI, iI, mI)
    }
    class bL {
      constructor(II) {
        this.store = II, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(II, JI, iI) {
        var pI;
        const rI = null === (pI = II.eT(JI)) || void 0 === pI ? void 0 : pI.name;
        if (rI !== Ip && rI !== Bi) return void("" !== this.shownKey && this.show(II, "", []));
        const mI = performance.now();
        if (mI - this.lastCheckMs >= 200 && (this.lastCheckMs = mI, rI === Ip ? this.check(II, iI) : this.preview(II, iI)), this.pulses.length > 0) {
          const JI = 1 + .12 * Math.sin(mI / 1e3 * 1.25 * Math.PI * 2),
            iI = [JI, JI, JI];
          for (const pI of this.pulses) II.setGameMesh(pI, {
            scale: iI
          })
        }
      }
      dispose(II) {
        this.clear(II), this.shownKey = ""
      }
      check(II, JI) {
        const iI = NL(II),
          pI = [];
        for (const {
            entry: mI
          }
          of this.store.colliders()) {
          mI.focus.every(((II, iI) => Math.abs(II + .5 - JI[iI]) <= zi.GHOST_REACH)) && pI.push(Aw(mI, iI))
        }
        const rI = AL(pI);
        rI !== this.shownKey && this.show(II, rI, pI)
      }
      preview(II, JI) {
        const iI = II.getTargetedBlock(),
          pI = iI ? [iI.Ae[0], iI.Ae[1], iI.Ae[2]] : null,
          rI = null !== pI && pI.every(((II, iI) => Math.abs(II + .5 - JI[iI]) <= 8)),
          mI = this.store.site(),
          EI = rI && mI ? function(II, JI, iI) {
            const pI = Ep(II);
            if (!pI.every(JI)) return null;
            const rI = kp(II, iI);
            return {
              column: pI,
              spots: Aw({
                focus: pI[1],
                lasers: [!1, !1, !1, !1],
                open: rI,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, JI),
              fits: rI.filter(Boolean).length >= zi.MIN_SPOTS
            }
          }(pI, NL(II), mI) : null,
          gI = EI ? [EI.spots] : [],
          wI = EI ? `preview ${pI.join(",")}|${EI.fits}|${AL(gI)}` : "";
        var MI, uI;
        wI !== this.shownKey && this.show(II, wI, gI, null !== (MI = null === EI || void 0 === EI ? void 0 : EI.column) && void 0 !== MI ? MI : [], null === (uI = null === EI || void 0 === EI ? void 0 : EI.fits) || void 0 === uI || uI)
      }
      show(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          rI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(II), this.shownKey = JI, pI.length > 0 && this.meshes.push(VL(II, pI, PL(rI ? nL : cL)));
        for (const {
            free: mI,
            blocked: EI,
            gaps: gI,
            supports: wI
          }
          of iI) {
          for (const [JI, iI, pI] of mI) {
            const rI = {
              positions: [],
              indices: []
            };
            FL(rI, 0, 0, 0);
            const mI = II.createGameMesh(rI, PL(KL), [JI + .5, iI + .5, pI + .5]);
            this.meshes.push(mI), this.pulses.push(mI)
          }
          EI.length > 0 && this.meshes.push(VL(II, EI, PL(yL))), gI.length > 0 && this.meshes.push(VL(II, gI, PL(cL), 1.06, .07)), wI.length > 0 && this.meshes.push(VL(II, wI, PL(CL)))
        }
      }
      clear(II) {
        for (const JI of this.meshes) II.disposeGameMesh(JI);
        this.meshes = [], this.pulses = []
      }
    }
    class WL {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(II) {
        if (!II.baf2TermOpen) return !1;
        II.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [JI, iI] of II.baf2TermItems) iI > 0 ? this.stored.set(JI, iI) : this.stored.delete(JI);
        if (II.baf2TermHeld && (this.held = new Map(II.baf2TermHeld)), this.pending = this.pending.filter((JI => JI.seq > II.baf2TermAcked)), this.silos = II.baf2TermSilos, this.readOnly = II.baf2TermReadOnly, this.pocket = !0 === II.baf2TermPocket, II.baf2TermReset) this.resort();
        else {
          const II = new Set(this.order);
          for (const JI of this.stored.keys()) II.has(JI) || this.order.push(JI)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((II, JI) => this.amount(JI) - this.amount(II) || II.localeCompare(JI))), this.changed()
      }
      take(II, JI) {
        const iI = gJ(II, this.amount(JI));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: JI,
          amount: iI,
          put: !1
        }), this.recents = [JI, ...this.recents.filter((II => II !== JI))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: II,
          baf2TerminalItem: JI
        }
      }
      put(II, JI) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: JI,
          amount: gJ(II, this.heldAmount(JI)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: II,
          baf2TerminalItem: JI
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
        var JI;
        let iI = null !== (JI = this.stored.get(II)) && void 0 !== JI ? JI : 0;
        for (const pI of this.pending) pI.item === II && (iI += pI.put ? pI.amount : -pI.amount);
        return Math.max(0, iI)
      }
      heldAmount(II) {
        var JI;
        let iI = null !== (JI = this.held.get(II)) && void 0 !== JI ? JI : 0;
        for (const pI of this.pending) pI.put && pI.item === II && (iI -= pI.amount);
        return Math.max(0, iI)
      }
      heldItems() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((JI => JI === II || this.heldAmount(JI) > 0))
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
    var GL = iI(46110);
    const jL = {
      isBlock: II => void 0 !== FI.e[II],
      harvestType: II => {
        var JI;
        return null === (JI = FI.e[II]) || void 0 === JI ? void 0 : JI.harvestType
      },
      harvestLevel: II => {
        var JI;
        return null === (JI = FI.e[II]) || void 0 === JI ? void 0 : JI.harvestLevel
      },
      dropsNothing: II => {
        var JI;
        return null === (null === (JI = FI.e[II]) || void 0 === JI ? void 0 : JI.drops)
      },
      displayName: II => {
        var JI;
        return null === (JI = WE.l[II]) || void 0 === JI ? void 0 : JI.displayName
      },
      description: II => {
        var JI;
        return null === (JI = WE.l[II]) || void 0 === JI ? void 0 : JI.description
      },
      harvests: II => {
        var JI;
        return null === (JI = WE.l[II]) || void 0 === JI ? void 0 : JI.harvests
      },
      level: II => {
        var JI;
        return null === (JI = WE.l[II]) || void 0 === JI ? void 0 : JI.level
      }
    };

    function oL(II, JI, iI) {
      return function(II, JI, iI, pI) {
        var rI, mI;
        const EI = JI.split("|")[0],
          gI = II.isBlock(JI) ? JI : II.isBlock(EI) ? EI : null;
        if (null === gI || "rock" !== II.harvestType(gI) || II.dropsNothing(gI) && !Np.has(EI)) return null;
        const wI = iI && "rock" === II.harvests(iI) ? null !== (rI = II.level(iI)) && void 0 !== rI ? rI : 0 : null,
          MI = null !== (mI = null !== pI && void 0 !== pI ? pI : II.harvestLevel(gI)) && void 0 !== mI ? mI : 0;
        return (null !== wI ? MI <= wI : 0 === II.harvestLevel(gI)) ? null : qp(II, MI)
      }(jL, II, JI, iI)
    }

    function fL(II, JI) {
      return function(II, JI, iI) {
        if (JI === Hp[0]) return [(0, dI.xd)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, dI.D.whiteUiText)];
        const pI = iI.split("|")[0],
          rI = II.isBlock(pI) ? II.displayName(pI) : void 0,
          mI = "string" === typeof rI ? rI : rI && "translationKey" in rI ? `$t(${rI.translationKey})` : pI;
        return [(0, dI.xd)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: mI
          }
        }, dI.D.whiteUiText), (0, dI.xd)({
          translationKey: `item:${(0,dI.Od)(JI)}`
        }, dI.D.yellowUiText)]
      }(jL, II, JI)
    }
    const sL = "buildAFactory2Game:";
    const tL = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function SL(II) {
      return II.endsWith(" Ore")
    }
    const TL = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      dL = [],
      aL = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: TL,
        plan: null,
        atomic: dL
      },
      OL = "buildAFactory2Game:",
      YL = new Set(["Splitter", "Sorting Gate"]),
      RL = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class QL {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = II, this.planAt = JI, this.tierOf = iI, this.XE = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = aL, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(II, JI, iI) {
        var pI, rI, mI;
        let EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const gI = null !== (pI = null === (rI = II.eT(JI)) || void 0 === rI ? void 0 : rI.name) && void 0 !== pI ? pI : null,
          wI = II.isPlayerCrouching(JI),
          MI = 0 === iI ? null : this.resolve(II, iI),
          uI = null !== MI && null !== EI && YL.has(MI.rootName) && function(II, JI) {
            return RL.some((iI => {
              let [pI, rI] = iI;
              const mI = II.getBlockId(JI[0] + pI, JI[1], JI[2] + rI);
              return 0 !== mI && "Express Belt" === II.getMetaInfo(mI).rootName
            }))
          }(II, EI),
          xI = this.updatePlan(0 === iI ? null : EI),
          kI = this.tierOf(),
          eI = null === EI ? null : (0, GL.e)(iI),
          PI = null !== eI && null !== EI && (0, GL.i)(function(II) {
            return (JI, iI, pI) => II.getBlockId(JI, iI, pI)
          }(II), EI[0], EI[1], EI[2], eI),
          DI = this.readAfloat(II, iI, EI);
        if (iI === this.XE && PI === this.missesMaker && DI === this.afloat && gI === this.held && wI === this.crouching && uI === this.express && kI === this.tier && !xI && (!this.targetsLive || !this.liveMoved(EI))) return;
        this.XE = iI, this.missesMaker = PI, this.afloat = DI, this.held = gI, this.crouching = wI, this.express = uI;
        const LI = uI && MI ? function(II) {
          if (null === II.info) return null;
          return II.express ??= {
            ...II.info,
            detail: `${OL}lookKeepsUpExpress`,
            detailItem: null
          }, II.express
        }(MI) : null !== MI && PI && null !== eI ? this.besideMaker(MI, iI, eI) : null !== MI && DI ? this.hanging(MI) : null !== (mI = null === MI || void 0 === MI ? void 0 : MI.info) && void 0 !== mI ? mI : null;
        this.tier = kI;
        const XI = MI && LI ? function(II, JI) {
          var iI, pI;
          const rI = FI.e[II];
          if (!II.endsWith(" Ore") || "rock" !== (null === rI || void 0 === rI ? void 0 : rI.harvestType) || 0 === rI.harvestLevel) return null;
          const mI = null !== (iI = rI.harvestLevel) && void 0 !== iI ? iI : 0,
            EI = JI ? WE.l[JI] : void 0;
          if ("rock" === (null === EI || void 0 === EI ? void 0 : EI.harvests) && (null !== (pI = EI.level) && void 0 !== pI ? pI : 0) >= mI) return null;
          const gI = (wI = mI, qp(jL, wI));
          var wI;
          if (null === gI) return null;
          const MI = (0, Yr.c)(gI),
            uI = /^[AEIOU]/.test(gI) ? "An" : "";
          if ("rock" === (null === EI || void 0 === EI ? void 0 : EI.harvests) && JI) return {
            key: `${OL}lookToolTooWeak${uI}`,
            held: (0, Yr.c)(JI),
            needed: MI
          };
          return {
            key: gI === Hp[0] ? `${OL}lookNeedAnyPickaxe` : `${OL}lookNeedPickaxe${uI}`,
            held: null,
            needed: MI
          }
        }(MI.rootName, gI) : null;
        this.targetsLive = !0 === (null === MI || void 0 === MI ? void 0 : MI.live) && null !== EI;
        let HI = null;
        this.targetsLive && MI && EI && this.live && (this.livePos[0] = EI[0], this.livePos[1] = EI[1], this.livePos[2] = EI[2], this.liveVersion = this.live.version(), HI = this.live.line(MI.rootName, EI));
        const qI = null === LI ? TL : function(II, JI, iI) {
            const pI = function(II, JI, iI) {
              const pI = ci(II);
              if (null === pI) return null;
              const rI = `${sL}lookPortMode_${pI}`,
                mI = bp(JI);
              if (mI && iI) return {
                mode: null,
                detail: rI,
                next: `${sL}lookWrenchPickUp`,
                nextState: null
              };
              const EI = ni(II),
                gI = null === EI ? null : ci(EI);
              return null === gI ? {
                mode: null,
                detail: rI,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: rI,
                next: mI ? `${sL}lookWrenchNext` : `${sL}lookPortWrench`,
                nextState: `${sL}lookPortState_${gI}`
              }
            }(II, JI, iI);
            if (null !== pI) return pI;
            const rI = Rp(II, JI, iI);
            return null === rI.mode && null === rI.next ? TL : rI
          }(II.blockIdToBlockName(iI), gI, wI),
          hI = this.plan,
          ZI = MI && LI ? this.rowsOf(MI.rootName, kI) : dL,
          KI = this.snapshot;
        if (!(null === LI ? !KI.visible : KI.visible && LI === KI.info && (yI = XI, cI = KI.tool, yI === cI || null !== yI && null !== cI && yI.key === cI.key && yI.held === cI.held && yI.needed === cI.needed) && function(II, JI) {
            return II === JI || null !== II && null !== JI && II.key === JI.key && JSON.stringify([II.params, II.keys]) === JSON.stringify([JI.params, JI.keys])
          }(HI, KI.live) && function(II, JI) {
            return II.mode === JI.mode && II.detail === JI.detail && II.next === JI.next && II.nextState === JI.nextState
          }(qI, KI.wrench) && nP(hI, KI.plan) && ZI === KI.atomic)) {
          var yI, cI;
          this.snapshot = null === LI ? {
            ...KI,
            visible: !1
          } : {
            info: LI,
            visible: !0,
            tool: XI,
            live: HI,
            wrench: qI,
            plan: hI,
            atomic: ZI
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
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = aL, this.XE = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(II, JI, iI) {
        if (null === iI || 0 === JI || !gI() || !SL(this.resolve(II, JI).rootName)) return !1;
        const pI = `${iI[0]},${iI[1]},${iI[2]},${JI}`,
          rI = performance.now();
        return pI === this.afloatKey && rI - this.afloatAt < UL ? this.afloat : (this.afloatKey = pI, this.afloatAt = rI, function(II, JI) {
          for (const [iI, pI, rI] of tL) {
            const mI = JI(II[0] + iI, II[1] + pI, II[2] + rI);
            if (void 0 === mI || null !== mI && !SL(mI)) return !1
          }
          return !0
        }(iI, ((JI, iI, pI) => function(II, JI, iI, pI) {
          if (!II.isBlockInLoadedChunk(JI, iI, pI)) return;
          const rI = II.getBlockId(JI, iI, pI);
          return 0 === rI ? null : II.getMetaInfo(rI).rootName
        }(II, JI, iI, pI))))
      }
      liveMoved(II) {
        var JI;
        const {
          livePos: iI
        } = this;
        return null === II || II[0] !== iI[0] || II[1] !== iI[1] || II[2] !== iI[2] || (null === (JI = this.live) || void 0 === JI ? void 0 : JI.version()) !== this.liveVersion
      }
      updatePlan(II) {
        const JI = null === II ? "" : II.join(","),
          iI = performance.now();
        if (JI === this.planPos && iI - this.planMs < 250) return !1;
        this.planPos = JI, this.planMs = iI;
        const pI = null === II ? null : this.planAt([II[0], II[1], II[2]]),
          rI = !nP(pI, this.plan);
        return this.plan = pI, rI
      }
      besideMaker(II, JI, iI) {
        let {
          info: pI
        } = II;
        if (null === pI) return null;
        let rI = this.besideMakerById.get(JI);
        if (void 0 === rI) {
          const II = "cryo" === iI ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          rI = {
            ...pI,
            detail: `${OL}${II}`,
            detailItem: null
          }, this.besideMakerById.set(JI, rI)
        }
        return rI
      }
      hanging(II) {
        let {
          info: JI,
          rootName: iI
        } = II;
        if (null === JI) return null;
        let pI = this.afloatByRoot.get(iI);
        return void 0 === pI && (pI = {
          ...JI,
          detail: `${OL}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(iI, pI)), pI
      }
      rowsOf(II, JI) {
        if (null === JI) return dL;
        const iI = `${II}|${JI}`;
        let pI = this.rowsByKey.get(iI);
        if (void 0 === pI) {
          const rI = function(II, JI) {
            var iI;
            if (!(II in yJ)) return [];
            const pI = null !== (iI = cJ[II]) && void 0 !== iI ? iI : [],
              rI = new Map;
            for (const EI of Fm(II, JI))
              if ((pI.includes(EI) || Cm(EI.output) && cm(EI.output) > pJ(II)) && cm(EI.output) <= JI) {
                var mI;
                const II = null !== (mI = rI.get(EI.output)) && void 0 !== mI ? mI : [];
                II.push(EI.input), rI.set(EI.output, II)
              } return Am([...rI], (II => {
              let [JI] = II;
              return -cm(JI)
            })).map((II => {
              let [JI, iI] = II;
              return {
                output: JI,
                inputs: iI
              }
            }))
          }(II, JI);
          pI = rI.length > 0 ? rI : dL, this.rowsByKey.set(iI, pI)
        }
        return pI
      }
      resolve(II, JI) {
        const {
          rootId: iI,
          rootName: pI
        } = II.getMetaInfo(JI), rI = (0, mi.m)(pI) ? JI : iI;
        let mI = this.byRootId.get(rI);
        const EI = gI();
        if (void 0 === mI || mI.nuclear !== EI) {
          var wI;
          const iI = function(II) {
            return Cp(jL, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II)
          }(pI, II.blockIdToBlockName(JI));
          mI = {
            info: iI,
            rootName: pI,
            live: null !== iI && !0 === (null === (wI = this.live) || void 0 === wI ? void 0 : wI.handles(pI)),
            nuclear: EI
          }, this.byRootId.set(rI, mI)
        }
        return mI
      }
    }
    const UL = 500;
    var lL = iI(42503);
    const vL = (0, pI.memo)((function(II) {
        var JI, iI;
        let {
          store: rI
        } = II;
        const {
          t: mI
        } = (0, Lr.D)(), [EI, gI] = (0, pI.useState)(null), {
          top: wI
        } = (0, lL.E)(EI), [MI, uI] = (0, pI.useState)((() => rI.get()));
        (0, pI.useEffect)((() => (uI(rI.get()), rI.subscribe((() => {
          uI(rI.get())
        })))), [rI]);
        const xI = null !== MI.info;
        (0, pI.useEffect)((() => {
          if (null === wI || !xI) return;
          const II = document.documentElement;
          return II.style.setProperty("--baf2-look-target-top", `${wI}px`), () => {
            II.style.removeProperty("--baf2-look-target-top")
          }
        }), [wI, xI]);
        const {
          isTouchScreen: kI
        } = (0, gr.o)(["isTouchScreen"]), eI = (0, Mr.f)().length > 0, {
          info: PI,
          tool: DI,
          live: LI,
          wrench: XI,
          atomic: HI
        } = MI, qI = MI.visible && !eI;
        if (null === PI) return null;
        const hI = null !== XI.detail ? mI(XI.detail) : null !== (JI = MI.plan) && void 0 !== JI && JI.ctrl ? mI("buildAFactory2Game:lookPlanCtrl") : null !== PI.detail ? mI(PI.detail, null === PI.detailItem ? void 0 : {
          item: mI(PI.detailItem)
        }) : null;
        return (0, xm.jsxs)("div", {
          ref: gI,
          className: kr()("Baf2LookTarget", {
            Visible: qI
          }),
          style: null === wI ? void 0 : {
            top: wI
          },
          "aria-hidden": !qI,
          children: [(0, xm.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: mI(PI.name)
          }), null !== MI.plan && (0, xm.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: mI(MI.plan.key, {
              kind: mI(MI.plan.kindKey),
              w: String(MI.plan.w),
              h: String(MI.plan.h),
              d: String(MI.plan.d),
              count: String(MI.plan.count)
            })
          }), void 0 !== (null === (iI = MI.plan) || void 0 === iI ? void 0 : iI.why) && (0, xm.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: mI(MI.plan.why)
          }), null !== XI.mode && (0, xm.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: mI(XI.mode)
          }), null !== DI ? (0, xm.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: mI(DI.key, {
              item: mI(DI.needed),
              held: null === DI.held ? "" : mI(DI.held)
            })
          }) : null !== LI ? (0, xm.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: mI(LI.key, fw(mI, LI))
          }) : null !== hI && (0, xm.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: hI
          }), HI.length > 0 && (0, xm.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: mI("buildAFactory2Game:lookAtomicRecipes", {
              list: HI.map((II => {
                let {
                  output: JI,
                  inputs: iI
                } = II;
                const pI = iI.length > 1 ? ` ${mI("buildAFactory2Game:recipeMore",{count:String(iI.length-1)})}` : "";
                return `${mI((0,Yr.c)(iI[0]))}${pI} \u2192 ${mI((0,Yr.c)(JI))}`
              })).join(", ")
            })
          }), null !== XI.next && (0, xm.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: mI(XI.next, {
              state: null === XI.nextState ? "" : mI(XI.nextState),
              use: mI(kI ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      zL = [],
      BL = [
        [0, -1, 0]
      ];

    function IX(II) {
      const JI = [II];
      for (let iI = 1; iI <= 4; iI++) iI > 1 && JI.push(`${II}|meta|rot${iI}`), JI.push(`${II}|meta|rot${iI}|Running`);
      return JI
    }

    function JX(II, JI) {
      return [Math.floor(II[0] / JI), Math.floor(II[1] / JI), Math.floor(II[2] / JI)]
    }

    function iX(II, JI, iI) {
      return `${II},${JI},${iI}`
    }

    function pX(II) {
      const JI = II.split("|")[0];
      if (!BJ(JI)) return zL;
      const iI = yJ[JI];
      if (OJ(iI)) return BL;
      const pI = JL(II);
      return YJ(iI) ? [
        [-pI[0], -pI[1], -pI[2]]
      ] : er(iI) ? function(II, JI) {
        const iI = II[0] - 2 * JI[0],
          pI = II[2] - 2 * JI[2],
          rI = [];
        for (let mI = -1; mI <= 1; mI++)
          for (let JI = -1; JI <= 1; JI++) rI.push([iI + mI, II[1], pI + JI]);
        return rI
      }([0, 0, 0], pI) : zL
    }
    const rX = [.5, .5, .5],
      mX = [.2, .8, .3],
      EX = [.45, 1, .5];
    class gX {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(II) {
        this.indexed = !0;
        for (const JI of XJ)
          for (const iI of IX(JI)) {
            const JI = II.blockNameToBlockId(iI, !0),
              pI = pX(iI);
            null !== JI && pI.length > 0 && (this.offsetsList.push(pI), this.offsetsIndexById[JI] = this.offsetsList.length)
          }
      }
      onAfterRender(II, JI) {
        this.indexed || this.index(II);
        const iI = performance.now();
        if (iI - this.lastCheckMs < 100) return;
        this.lastCheckMs = iI, this.checks++;
        const pI = le.g.Fx,
          [rI, mI, EI] = JX(JI, pI);
        let gI = !1;
        const wI = [];
        let MI = 0;
        for (let uI = rI - 2; uI <= rI + 2; uI++)
          for (let JI = mI - 1; JI <= mI + 1; JI++)
            for (let rI = EI - 2; rI <= EI + 2; rI++) {
              const mI = MI++,
                EI = iX(uI, JI, rI),
                xI = II.getChunkVersion(uI, JI, rI);
              let kI = this.chunks.get(EI);
              null !== xI ? (kI || (kI = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(EI, kI)), kI.seenAt = this.checks, kI.checkedVersion !== xI && (kI.checkedVersion = xI, gI = !0), kI.scannedVersion !== xI && iI - kI.scannedAt >= 500 && wI.push({
                slot: mI,
                entry: kI,
                origin: [uI * pI, JI * pI, rI * pI]
              })) : (gI ||= void 0 !== kI, this.chunks.delete(EI))
            }
        this.scanDue(II, wI) && (gI = !0);
        for (const [uI, xI] of this.chunks) xI.seenAt !== this.checks && (gI ||= xI.machines.length > 0, this.chunks.delete(uI));
        for (const uI of this.chunks.values())
          for (const [JI, iI, pI] of uI.cellChunks)(Math.abs(JI - rI) > 2 || Math.abs(iI - mI) > 1 || Math.abs(pI - EI) > 2) && this.watchCellChunk(II, JI, iI, pI) && (gI = !0);
        for (const [uI, xI] of this.cellChunks) xI.seenAt !== this.checks && this.cellChunks.delete(uI);
        gI && this.refresh(II)
      }
      dispose(II) {
        this.clearMeshes(II), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(II, JI) {
        const iI = Math.max(JI.findIndex((II => {
          let {
            slot: JI
          } = II;
          return JI >= this.scanFrom
        })), 0);
        let pI = 96;
        for (let rI = 0; rI < JI.length; rI++) {
          const {
            slot: mI,
            entry: EI,
            origin: gI
          } = JI[(iI + rI) % JI.length];
          if (pI -= this.scan(II, EI, gI), pI <= 0) {
            this.scanFrom = mI + 1;
            break
          }
        }
        return JI.length > 0
      }
      scan(II, JI, iI) {
        let [pI, rI, mI] = iI;
        const EI = le.g.Fx,
          gI = this.hits;
        gI.length = 0;
        const wI = II.scanBlocks(pI, rI, mI, pI + EI, rI + EI, mI + EI, this.offsetsIndexById, gI),
          MI = [];
        for (let uI = 0; uI < gI.length; uI += 4) MI.push({
          pos: [gI[uI], gI[uI + 1], gI[uI + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[gI[uI + 3]] - 1]
        });
        return JI.machines = MI, JI.cellChunks = function(II, JI) {
          const iI = new Set,
            pI = [];
          for (const {
              pos: rI,
              offsets: mI
            }
            of II)
            for (const [II, EI, gI] of mI) {
              const mI = JX([rI[0] + II, rI[1] + EI, rI[2] + gI], JI),
                wI = iX(...mI);
              iI.has(wI) || (iI.add(wI), pI.push(mI))
            }
          return pI
        }(MI, EI), JI.scannedVersion = JI.checkedVersion, JI.scannedAt = performance.now(), Math.max(wI, 1)
      }
      watchCellChunk(II, JI, iI, pI) {
        const rI = iX(JI, iI, pI),
          mI = II.getChunkVersion(JI, iI, pI),
          EI = this.cellChunks.get(rI);
        return null === mI ? this.cellChunks.delete(rI) : (null === EI || void 0 === EI ? void 0 : EI.version) === mI ? (EI.seenAt = this.checks, !1) : (this.cellChunks.set(rI, {
          version: mI,
          seenAt: this.checks
        }), !0)
      }
      refresh(II) {
        const JI = function(II, JI) {
            const iI = new Set,
              pI = [];
            for (const {
                pos: rI,
                offsets: mI
              }
              of II)
              for (const [II, EI, gI] of mI) {
                const mI = rI[0] + II,
                  wI = rI[1] + EI,
                  MI = rI[2] + gI,
                  uI = `${mI},${wI},${MI}`;
                iI.has(uI) || (iI.add(uI), JI(mI, wI, MI) && pI.push([mI, wI, MI]))
              }
            return pI
          }([...this.chunks.values()].flatMap((II => II.machines)), ((JI, iI, pI) => II.isBlockInLoadedChunk(JI, iI, pI) && 0 === II.getBlockId(JI, iI, pI))),
          iI = JI.join(";");
        iI !== this.shownKey && (this.shownKey = iI, this.clearMeshes(II), JI.length > 0 && (this.meshes = [this.build(II, JI, !1), this.build(II, JI, !0)]))
      }
      build(II, JI, iI) {
        const pI = JI[0],
          rI = [],
          mI = [];
        for (const [EI, gI, wI] of JI)(0, ve.c)(rI, mI, [EI - pI[0] + .5, gI - pI[1] + .5, wI - pI[2] + .5], rX, iI);
        return II.createGameMesh({
          positions: rI,
          indices: mI
        }, {
          rgb: iI ? EX : mX,
          alpha: .4
        }, pI)
      }
      clearMeshes(II) {
        for (const JI of this.meshes) II.disposeGameMesh(JI);
        this.meshes = []
      }
    }
    const wX = 1 / .6,
      MX = 200,
      uX = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      xX = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      kX = 2 * Math.PI / 3;
    class eX {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uX;
        this.style = II, this.particles = null, this.points = new Float32Array(800), this.budget = MX, this.lastMs = 0
      }
      static blade() {
        return new eX(xX)
      }
      Dk(II, JI) {
        const iI = Math.min(JI.arcStruck, JI.arcPoints.length);
        this.draw(II, [JI.arcFrom, ...JI.arcPoints], JI.arcPoints.slice(0, iI))
      }
      onBlade(II, JI) {
        const [iI, pI, rI] = JI.bladeCentre, [mI, EI] = JI.bladeFacing, gI = iI - 1.5 * mI, wI = rI - 1.5 * EI, MI = Math.atan2(EI, mI), uI = [];
        for (let xI = 0; xI <= 8; xI++) {
          const II = MI - kX / 2 + kX * xI / 8;
          uI.push([gI + 2.5 * Math.cos(II), pI, wI + 2.5 * Math.sin(II)])
        }
        this.draw(II, uI, JI.bladeStruck)
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null
      }
      draw(II, JI, iI) {
        if (!II.particlesEnabled() || JI.length < 2) return;
        const pI = performance.now();
        this.budget = Math.min(MX, this.budget + (pI - this.lastMs) / 1e3 * MX), this.lastMs = pI;
        const rI = [];
        let mI = 0,
          EI = JI[0];
        for (const XI of JI.slice(1)) {
          const II = Math.min(48, Math.round(Math.hypot(XI[0] - EI[0], XI[1] - EI[1], XI[2] - EI[2]) * this.style.perBlock));
          rI.push([EI, XI, II]), mI += II, EI = XI
        }
        const gI = iI.length;
        mI += 10 * gI;
        const wI = mI > this.budget ? this.budget / mI : 1;
        if (0 === mI || wI * mI < 1) return;
        const MI = JI[0],
          [uI, xI, kI] = MI,
          eI = this.points;
        let PI = 0;
        const DI = (II, JI, iI, pI) => {
          const rI = 4 * PI;
          eI[rI] = II - uI, eI[rI + 1] = JI - xI, eI[rI + 2] = iI - kI, eI[rI + 3] = pI, PI++
        };
        rI.forEach(((II, JI) => {
          let [iI, pI, rI] = II;
          const mI = Math.min(Math.floor(rI * wI), MX - PI),
            EI = Math.hypot(pI[0] - iI[0], pI[1] - iI[1], pI[2] - iI[2]),
            gI = 0 === JI && EI > 0 ? Math.min(.5, .1 * EI) / EI : 0;
          for (let wI = 0; wI < mI; wI++) {
            const II = gI + (wI + .5) / mI * (1 - gI);
            DI(iI[0] + (pI[0] - iI[0]) * II, iI[1] + (pI[1] - iI[1]) * II, iI[2] + (pI[2] - iI[2]) * II, .15)
          }
        }));
        const LI = Math.floor(10 * wI);
        for (let XI = 0; XI < gI; XI++) {
          const [II, JI, pI] = iI[XI];
          for (let iI = 0; iI < LI && PI < MX; iI++) DI(II, JI, pI, 2.5)
        }
        this.budget -= PI, this.particles ??= II.createParticles(function(II) {
          const [JI, iI] = II.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: II.life[0] / wX,
            maxLifeTime: II.life[1] / wX,
            minSize: II.size[0],
            maxSize: II.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [JI[0], JI[1], JI[2], 1],
              maxColor: [iI[0], iI[1], iI[2], 1]
            }, {
              timeFraction: 1,
              minColor: [JI[0], JI[1], JI[2], 0],
              maxColor: [iI[0], iI[1], iI[2], 0]
            }],
            blendMode: Lg.f.Add
          }
        }(this.style), {
          pos: MI
        }), this.particles.emitPoints(MI, eI, PI)
      }
    }
    const PX = new Set(["Sky Spring"]);

    function DX(II, JI, iI) {
      const pI = II.split("|")[0];
      return "Air" !== JI || iI || ! function(II) {
        const JI = II.split("|")[0];
        return void 0 !== lJ[JI] || PX.has(JI)
      }(pI) ? null : II
    }
    class LX {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(II) {
        const JI = II - this.lastTapAt >= 300;
        return this.lastTapAt = II, JI
      }
    }
    class XX {
      constructor() {
        this.presses = new LX, this.predicted = null
      }
      tap(II, JI) {
        const iI = this.presses.isNewPress(JI);
        return iI && (this.predicted = {
          station: II,
          at: JI
        }), iI
      }
      consumeServerOpen(II, JI) {
        const iI = this.predicted;
        return !(null === iI || iI.station !== II || JI - iI.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class HX {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(II, JI) {
        return II && (this.thrustAt = JI), JI - this.thrustAt < 200
      }
    }
    const qX = [.1, .05, .1],
      hX = {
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
        blendMode: Lg.f.OneOne
      };
    class ZX {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new HX, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      Dk(II, JI) {
        for (const [iI, pI] of JI.baf2JetFlames) II.isLocalPlayer(iI) || (pI ? this.lit.add(iI) : this.lit.delete(iI))
      }
      onAfterRender(II, JI) {
        const iI = performance.now(),
          pI = this.hold.lit(this.selfThrusting(II, JI), iI);
        for (const [rI, mI] of this.flames)(rI === JI ? pI : this.lit.has(rI)) || this.setEmitting(mI, !1), rI === JI || II.getPositionView(rI) ? !mI.emitting && iI - mI.offAt >= 1300 && (mI.particles.stop(), this.flames.delete(rI)) : (mI.particles.dispose(), this.flames.delete(rI), this.lit.delete(rI));
        pI && this.draw(II, JI, JI);
        for (const rI of this.lit) this.draw(II, JI, rI)
      }
      dispose() {
        for (const II of this.flames.values()) II.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(II, JI) {
        var iI;
        const pI = II.getLocalPlayerMovement();
        return !!pI && (null !== (rI = {
          option: null !== (iI = II.getClientOption(JI, "jumpHoldThrust")) && void 0 !== iI ? iI : null,
          jumping: pI.jumpHeld,
          onGround: pI.onGround,
          alive: II.isAlive(JI)
        }).option && rI.option.maxUpSpeed >= 0 && rI.jumping && !rI.onGround && rI.alive);
        var rI
      }
      draw(II, JI, iI) {
        var pI, rI;
        const mI = this.pos;
        if (!II.readDrawnPosition(iI, mI)) return;
        const EI = II.readDrawnPosition(JI, this.camera) ? this.camera : mI;
        if (!((mI[0] - EI[0]) ** 2 + (mI[1] - EI[1]) ** 2 + (mI[2] - EI[2]) ** 2 < 1600) || !II.particlesEnabled()) {
          const II = this.flames.get(iI);
          return void(II && this.setEmitting(II, !1))
        }
        const gI = null !== (pI = this.flames.get(iI)) && void 0 !== pI ? pI : this.create(II, iI, mI),
          wI = null !== (rI = II.getDrawnHeading(iI)) && void 0 !== rI ? rI : 0,
          MI = this.at;
        MI[0] = mI[0] - .35 * Math.sin(wI), MI[1] = mI[1] + 1.05, MI[2] = mI[2] - .35 * Math.cos(wI), gI.particles.moveTo(MI), this.setEmitting(gI, !0)
      }
      setEmitting(II, JI) {
        II.emitting !== JI && (II.emitting = JI, JI || (II.offAt = performance.now()), II.particles.setEmitRate(JI ? 60 : 0))
      }
      create(II, JI, iI) {
        const pI = {
          particles: II.createParticles(hX, {
            pos: iI,
            half: qX
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(JI, pI), pI
      }
    }

    function KX(II) {
      return "Reactor Frame" === Ui("reactor", II)
    }

    function yX(II) {
      return Ai("reactor", II) && !KX(II) && (II.startsWith("Reactor Glass") || II.startsWith("Reactor Port"))
    }
    const cX = "baf2Goal";
    class nX {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Kr.p.subscribe("setDirectionArrow", (II => {
          let {
            id: JI,
            position: iI
          } = II;
          JI === cX && (this.goal = iI, this.checkedAt = -1 / 0)
        })), Kr.p.subscribe("clearDirectionArrow", (II => {
          let {
            id: JI
          } = II;
          null !== JI && JI !== cX || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const II of this.subs) Kr.p.unsubscribe(II)
      }
      sideOf(II, JI, iI, pI) {
        const rI = this.goal;
        if (!rI) return 0;
        iI - this.checkedAt > 1e3 && (this.checkedAt = iI, this.open = function(II, JI) {
          const [iI, pI, rI] = II.map(Math.floor);
          if (!yX(JI(iI, pI, rI))) return null;
          for (const [mI, EI] of [
              [1, 0],
              [0, 1]
            ]) {
            const II = JI(iI + mI, pI, rI + EI),
              gI = JI(iI - mI, pI, rI - EI);
            if (KX(gI) && yX(II)) return [mI, 0, EI];
            if (KX(II) && yX(gI)) return [0 - mI, 0, 0 - EI]
          }
          return null
        }(rI, ((JI, iI, pI) => II.blockIdToBlockName(II.getBlockId(JI, iI, pI)))));
        const mI = this.open;
        if (!mI) return 0;
        const EI = pI(rI);
        if (Math.abs(EI.x - JI.x) > .05 || Math.abs(EI.y - JI.y) > .05) return 0;
        const gI = pI([rI[0] + mI[0], rI[1], rI[2] + mI[2]]).x - EI.x;
        return Math.abs(gI) < .3 ? 0 : gI > 0 ? 1 : -1
      }
    }
    class CX {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new nX, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.De = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.mq = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((II => {
          for (const JI of II) JI.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(JI.target, JI.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.De || this.clear()
        }, window.addEventListener("resize", this.mq)
      }
      onAfterRender(II, JI) {
        var iI;
        this.api = II, this.project = null !== (iI = null === JI || void 0 === JI ? void 0 : JI.projectWorldPosToScreenPos) && void 0 !== iI ? iI : null, this.queued || this.De || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.De = !0;
        for (const II of this.moved.keys()) II.style.transform = "";
        this.moved.clear();
        for (const II of this.sideLabels.keys()) II.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.mq)
      }
      clear() {
        for (const mI of this.moved.keys()) mI.isConnected || this.moved.delete(mI);
        for (const mI of this.sideLabels.keys()) mI.isConnected || this.sideLabels.delete(mI);
        if (0 === this.arrows.length) return;
        const II = performance.now(),
          JI = II - this.refreshedAt > 1e3;
        JI && (this.refreshedAt = II, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const iI = this.trackerBox(),
          pI = this.barsBox(),
          rI = this.toastBox(JI);
        (iI || pI || rI) && JI && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let mI = 0; mI < this.arrows.length; mI++) {
          const JI = this.arrows[mI];
          this.labelOffsets.set(JI, this.runLabelAside(JI, II));
          const EI = (iI ? this.shiftLeftOf(JI, iI) : 0) || this.shiftOnScreen(JI),
            gI = Math.min(pI ? this.liftAbove(JI, pI, EI) : 0, rI ? this.liftAbove(JI, rI, EI) : 0),
            wI = this.moved.get(JI);
          if (0 !== EI || 0 !== gI) {
            const II = 0 === gI ? `translateX(${EI}px)` : `translate(${EI}px, ${gI}px)`;
            wI !== II && (JI.style.transform = II, this.moved.set(JI, II))
          } else void 0 !== wI && (JI.style.transform = "", this.moved.delete(JI))
        }
      }
      trackerBox() {
        var II, JI;
        const iI = null !== (II = this.tracker) && void 0 !== II && II.isConnected ? this.tracker : null !== (JI = this.trackers[0]) && void 0 !== JI ? JI : null;
        if (iI !== this.tracker && this.watch(iI), this.boxStale && iI) {
          var pI, rI, mI;
          this.boxStale = !1;
          const II = iI.closest(".NoRoom") ? null : iI.getBoundingClientRect(),
            JI = II && II.width > 0 ? null === (pI = this.hud) || void 0 === pI ? void 0 : pI.getBoundingClientRect() : void 0,
            EI = II && JI ? Math.max(II.top, JI.top) : null !== (rI = null === II || void 0 === II ? void 0 : II.top) && void 0 !== rI ? rI : 0,
            gI = II && JI ? Math.min(II.bottom, JI.bottom) : null !== (mI = null === II || void 0 === II ? void 0 : II.bottom) && void 0 !== mI ? mI : 0;
          this.box = II && II.width > 0 && gI > EI ? {
            left: II.left,
            top: EI,
            right: II.right,
            bottom: gI
          } : null
        }
        return iI ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var II;
          this.barsStale = !1;
          const JI = null === (II = this.statBars[0]) || void 0 === II ? void 0 : II.getBoundingClientRect();
          this.bars = JI && JI.width > 0 && JI.height > 0 ? {
            left: JI.left,
            top: JI.top,
            right: JI.right,
            bottom: JI.bottom
          } : null
        }
        return this.bars
      }
      toastBox(II) {
        var JI;
        const iI = null !== (JI = this.toasts[0]) && void 0 !== JI ? JI : null;
        if (iI !== this.toastEl || II && iI) {
          this.toastEl = iI;
          const II = null === iI || void 0 === iI ? void 0 : iI.getBoundingClientRect();
          this.toast = II && II.width > 0 && II.height > 0 ? {
            left: II.left,
            top: II.top,
            right: II.right,
            bottom: II.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(II, JI, iI) {
        var pI;
        const rI = this.anchorOf(II);
        if (!rI) return 0;
        const mI = rI.x + iI + (null !== (pI = this.labelOffsets.get(II)) && void 0 !== pI ? pI : 0),
          {
            halfWidth: EI,
            labelled: gI
          } = this.extentOf(II),
          wI = rI.y + this.em * (gI ? 6.2 : 3);
        return wI < JI.top - 6 || mI + EI < JI.left - 6 || mI - EI > JI.right + 6 ? 0 : JI.top - 6 - wI
      }
      watch(II) {
        var JI, iI;
        this.tracker && this.sizes.unobserve(this.tracker), null === (JI = this.hud) || void 0 === JI || JI.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = II, this.hud = null !== (iI = null === II || void 0 === II ? void 0 : II.closest(".Baf2QuestHud")) && void 0 !== iI ? iI : null, this.box = null, this.boxStale = !0, II && this.sizes.observe(II), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(II, JI) {
        var iI;
        const pI = this.anchorOf(II);
        if (!pI) return 0;
        const {
          y: rI
        } = pI, mI = pI.x + (null !== (iI = this.labelOffsets.get(II)) && void 0 !== iI ? iI : 0), EI = this.em, {
          halfWidth: gI,
          labelled: wI
        } = this.extentOf(II), MI = rI - EI, uI = mI + gI;
        return rI + EI * (wI ? 6.2 : 3) < JI.top || MI > JI.bottom || uI < JI.left - 6 || mI - gI > JI.right ? 0 : Math.max(JI.left - 6 - uI, 6 - (mI - gI))
      }
      shiftOnScreen(II) {
        var JI;
        const iI = this.anchorOf(II);
        if (!iI) return 0;
        const {
          halfWidth: pI
        } = this.extentOf(II), rI = iI.x + (null !== (JI = this.labelOffsets.get(II)) && void 0 !== JI ? JI : 0), mI = rI + pI - (this.innerWidth - 6);
        return mI > 0 ? -mI : Math.max(0, 6 - (rI - pI))
      }
      runLabelAside(II, JI) {
        var iI;
        let pI = null;
        for (let EI = 0; EI < II.children.length; EI++) II.children[EI].classList.contains("DirectionArrowLabel") && (pI = II.children[EI]);
        if (!pI) return 0;
        const rI = II.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(II) : null,
          mI = (rI && this.api ? this.side.sideOf(this.api, {
            x: rI.x / this.innerWidth * 100,
            y: rI.y / this.innerHeight * 100
          }, JI, this.project) : 0) * this.halfWidthOf(pI);
        return mI !== (null !== (iI = this.sideLabels.get(pI)) && void 0 !== iI ? iI : 0) && (pI.style.transform = 0 === mI ? "" : `translateX(-50%) translateX(${mI}px)`, 0 === mI ? this.sideLabels.delete(pI) : this.sideLabels.set(pI, mI)), mI
      }
      extentOf(II) {
        let JI = this.em,
          iI = !1;
        for (let pI = 0; pI < II.children.length; pI++) {
          const rI = II.children[pI],
            mI = rI.classList.contains("DirectionArrowLabel");
          iI ||= mI, (mI || rI.classList.contains("DirectionArrowDistance")) && (JI = Math.max(JI, this.halfWidthOf(rI)))
        }
        return {
          halfWidth: JI,
          labelled: iI
        }
      }
      halfWidthOf(II) {
        let JI = this.halfWidths.get(II);
        return void 0 === JI && (JI = II.offsetWidth / 2, this.halfWidths.set(II, JI), this.sizes.observe(II), this.labels.add(II)), JI
      }
      forgetGoneLabels() {
        for (const II of this.labels) II.isConnected || (this.sizes.unobserve(II), this.halfWidths.delete(II), this.labels.delete(II))
      }
      anchorOf(II) {
        const JI = II.style.translate,
          iI = this.anchors.get(II);
        if (iI && iI.translate === JI && iI.innerWidth === this.innerWidth && iI.innerHeight === this.innerHeight) return iI;
        const pI = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(JI);
        if (!pI) return null;
        const rI = {
          translate: JI,
          x: parseFloat(pI[1]) / 100 * this.innerWidth,
          y: parseFloat(pI[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(II, rI), rI
      }
    }
    const FX = "Baf2ArrowText";

    function NX(II, JI) {
      const iI = II.rows.find((II => II.current));
      return AI(II.tutorial) && null !== iI && void 0 !== iI && iI.item && Gr(iI) && nI(iI.item).includes(JI) ? iI.item : null
    }
    const AX = new class {
      constructor(II) {
        this.select = II, this.picks = new Map
      }
      open(II, JI, iI) {
        const pI = NX(JI, II);
        null !== pI && this.Le(II, pI, iI)
      }
      follow(II, JI) {
        if (gI())
          for (const [iI, {
              item: pI,
              had: rI
            }] of this.picks) {
            const mI = NX(II, iI);
            mI !== pI && (null !== mI && JI(pI) > rI ? this.Le(iI, mI, JI) : this.picks.delete(iI))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      Le(II, JI, iI) {
        this.picks.set(II, {
          item: JI,
          had: iI(JI)
        }), this.select(II, JI)
      }
    }(yr.p);

    function VX(II) {
      return JI => {
        let iI = 0;
        for (const pI of II.getInventoryItems())(null === pI || void 0 === pI ? void 0 : pI.name) === JI && (iI += null === pI.amount ? 1 : Math.max(pI.amount, 0));
        return iI
      }
    }

    function bX(II, JI, iI, pI) {
      var rI;
      II.getClientOption(JI, "canCraft") && "inventory" !== (null === (rI = Mr.b.topDialog()) || void 0 === rI ? void 0 : rI.menu) && (AX.open(iI, pI.get(), VX(II)), Mr.b.toggleDialog("inventory", iI))
    }
    let WX = null,
      GX = !1;

    function jX(II) {
      const JI = (0, um.c)();
      II === WX && JI === GX || (WX = II, GX = JI, (0, yr.q)(function(II, JI) {
        const iI = new Map;
        for (let pI = II + 1; pI <= rI.length; pI++) {
          const rI = Vm(pI, II, JI);
          if (rI)
            for (const JI of XI(pI).unlocks) iI.set(JI, {
              ...rI,
              stepsAway: pI - II
            })
        }
        return iI
      }(II, JI)))
    }

    function oX() {
      return (0, yr.u)(Am(Object.keys(cI), cm)), () => {
        (0, yr.u)([])
      }
    }

    function fX(II, JI, iI) {
      var pI, rI;
      const mI = II.getTargetedBlock();
      if (!mI || ! function(II, JI, iI) {
          if ("Chest" !== JI) return !1;
          const pI = II.split("|")[0];
          if (!BJ(pI) || 0 === yJ[pI].outputSlots.length) return !1;
          const rI = JL(II);
          return iI[0] === rI[0] && iI[1] === rI[1] && iI[2] === rI[2]
        }(iI, null === (pI = II.eT(JI)) || void 0 === pI ? void 0 : pI.name, mI.normal)) return !1;
      const [EI, gI, wI] = mI.Ae, MI = II.getBlockId(EI, gI, wI);
      return 0 === MI || !0 === (null === (rI = FI.e[MI]) || void 0 === rI ? void 0 : rI.canBePlacedOver)
    }
    var sX = iI(12961);
    const tX = new Set(Ei.d);
    class SX {
      constructor(II) {
        this.toasts = II, this.lastAt = -1 / 0
      }
      onAltAction(II, JI, iI) {
        const pI = II.getTargetedBlock();
        if (!pI || function(II) {
            const JI = II.split("|")[0];
            return BJ(JI) || null !== Lp(JI) || KI(JI) || Ei.d.includes(JI)
          }(iI) && !tX.has(iI.split("|")[0])) return;
        const rI = II.eT(JI);
        if (!rI || !tX.has(rI.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const mI = rI.typeObj.id,
          [EI, gI, wI] = pI.Ae,
          MI = II.getBlockId(EI, gI, wI),
          uI = FI.e[MI];
        (0 === MI || null !== uI && void 0 !== uI && uI.Pk || null !== uI && void 0 !== uI && uI.canBePlacedOver) && II.isSolidToPlayerBlockId(mI) && II.canModifyBlockAt(EI, gI, wI) && II.lJI(EI, gI, wI, mI) && !II.lJI(EI, gI, wI, mI, JI) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, dI.xd)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, dI.D.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class TX {
      constructor(II) {
        this.show = II, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(II, JI, iI) {
        var pI;
        if (!JI) return this.started = null, void this.gatedThisHold.clear();
        if (!II) return void(this.started = null);
        const rI = `${II.x},${II.y},${II.z},${II.held}`;
        if (rI === this.started) return;
        this.started = rI;
        const mI = Fp(II.y) ? oL(II.block, II.held, II.level) : null;
        if (null === mI || this.gatedThisHold.has(rI)) return;
        this.gatedThisHold.add(rI);
        const EI = II.block.split("|")[0];
        iI - (null !== (pI = this.hintedAt.get(EI)) && void 0 !== pI ? pI : -1 / 0) < 5e3 || (this.hintedAt.set(EI, iI), this.show({
          baf2ToastText: fL(mI, II.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var dX = iI(32);

    function aX(II, JI) {
      const iI = [...II.baf2CoreBankPaused];
      for (const [rI] of II.baf2CoreBanked) iI.push(rI);
      for (const EI of rI) {
        for (const {
            item: II
          }
          of EI.cost) iI.push(II);
        for (const II of EI.newDeposits) iI.push(II.block);
        for (const II of EI.unlocks) iI.push(II, CI(II));
        EI.reward && iI.push(EI.reward);
        for (const {
            item: II
          }
          of null !== (pI = null === (mI = EI.charge) || void 0 === mI ? void 0 : mI.items) && void 0 !== pI ? pI : []) {
          var pI, mI;
          iI.push(II)
        }
      }
      return {
        message: II,
        itemNames: JI([...new Set(iI)])
      }
    }
    const OX = "baf2MultiblockGuide";
    const YX = new Map;
    const RX = function(II, JI, iI, rI) {
      let {
        localPlayerId: mI
      } = rI;
      const EI = new zE,
        gI = new fk,
        MI = new Ok,
        uI = new dk(MI),
        xI = (II, JI) => {
          JI ? uI.observe(II) : uI.unobserve(II)
        },
        kI = new Tk,
        eI = new Rk(xI),
        PI = II => eI.covers(II),
        DI = new ke;
      let LI;
      const XI = new qE(((II, JI) => {
          LI.sendMessageToServer(II, JI)
        })),
        HI = () => {
          XI.send("baf2QuestBookRequest", null)
        },
        hI = II => {
          XI.send(VI, II)
        },
        ZI = II => function(II, JI, iI) {
          const pI = {};
          for (const rI of iI) {
            let iI = YX.get(rI);
            void 0 === iI && (iI = II.getItemStat(JI, rI, "displayName"), YX.set(rI, iI)), pI[rI] = iI
          }
          return pI
        }(LI, mI, II),
        yI = new Nr(HI),
        cI = new Ce((() => gr.d.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        nI = new mu(XI, yI, cI),
        CI = new be,
        NI = new SX(cI),
        AI = new TX((II => {
          cI.show(II, II.baf2ToastMs)
        })),
        WI = new Te(xI),
        GI = new uL(WI),
        jI = new xE,
        oI = new WL,
        fI = new oE,
        sI = new Ue({
          read: () => !1 !== dX.g.getItem(OX),
          write: II => {
            dX.g.setItem(OX, II)
          }
        }),
        tI = new qP(sI),
        SI = new KP(sI),
        TI = new aP(sI, (II => function(II, JI) {
          const iI = Gg(JI.w, JI.h, JI.d),
            pI = new Uint8Array(iI);
          for (let rI = 0; rI < iI; rI++) {
            const iI = PP(II, ai(JI, Qi(JI, rI)));
            pI[rI] = null === iI ? 0 : Ag(iI)
          }
          return pI
        }(LI, II)), hI),
        OI = new OP(sI, hI),
        YI = new TP,
        RI = (II, JI) => {
          let [iI, pI, rI] = II;
          YI.answered(JI) || cI.show({
            baf2ToastText: [(0, dI.xd)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: iI,
                h: pI,
                d: rI
              }
            }, dI.D.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      TI.onSizeNotTaken(RI), OI.onSizeNotTaken(RI);
      const QI = new UP,
        UI = new FD(sI),
        zI = new AD,
        BI = new TD(zI),
        IJ = new BD,
        iJ = new xL,
        pJ = new ZL(iJ),
        rJ = new bL(iJ),
        gJ = iJ.lookSource(),
        wJ = new QL({
          handles: II => gJ.handles(II) || II === aI,
          line: (II, JI) => II === aI ? function(II, JI, iI) {
            var pI;
            const rI = vI(null === (pI = JI.at(iI)) || void 0 === pI ? void 0 : pI.item);
            return null === rI ? {
              key: `${OL}lookFarmEmpty`
            } : {
              key: II.blockIdToBlockName(II.getBlockId(iI[0], iI[1], iI[2])).endsWith("|Running") ? `${OL}lookFarmRunning` : `${OL}lookFarmWaiting`,
              keys: {
                mob: lI(rI)
              }
            }
          }(LI, WI, JI) : gJ.line(II, JI),
          version: () => gJ.version() + WI.version()
        }, (II => cP(sI.all(), II, (II => PP(LI, II)))), (() => yI.get().tier)),
        MJ = new kD,
        uJ = new gX,
        kJ = new eX,
        eJ = eX.blade(),
        PJ = new ZX,
        DJ = new je,
        LJ = new CX,
        HJ = new XX,
        qJ = new LX;
      let hJ = -1 / 0,
        ZJ = -1 / 0,
        KJ = -1 / 0;
      const cJ = () => {
          XI.send(JJ, {
            baf2IslandsAction: "close"
          }), KJ = Date.now()
        },
        nJ = [];

      function CJ(II) {
        var JI, iI, pI, rI, mI, EI, wI;
        "core" === (null === (JI = gI.get()) || void 0 === JI ? void 0 : JI.kind) && "core" !== (null === II || void 0 === II ? void 0 : II.kind) && XI.send(qI, {
          baf2CoreAction: "close"
        }), "power" === (null === (iI = gI.get()) || void 0 === iI ? void 0 : iI.kind) && "power" !== (null === II || void 0 === II ? void 0 : II.kind) && XI.send("baf2PowerClose", null), "water" === (null === (pI = gI.get()) || void 0 === pI ? void 0 : pI.kind) && "water" !== (null === II || void 0 === II ? void 0 : II.kind) && XI.send(mJ.F, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (rI = gI.get()) || void 0 === rI ? void 0 : rI.kind) && "terminal" !== (null === II || void 0 === II ? void 0 : II.kind) && XI.send(EJ, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (mI = gI.get()) || void 0 === mI ? void 0 : mI.kind) && "islands" !== (null === II || void 0 === II ? void 0 : II.kind) && cJ();
        const MI = iJ.getStatus();
        "collider" === (null === (EI = gI.get()) || void 0 === EI ? void 0 : EI.kind) && "collider" !== (null === II || void 0 === II ? void 0 : II.kind) && MI && XI.send(xJ, {
          baf2ColAt: MI.baf2ColAt,
          baf2ColAction: "close"
        });
        const uI = II => "reactor" === II || "battery" === II;
        if (uI(null === (wI = gI.get()) || void 0 === wI ? void 0 : wI.kind) && !uI(null === II || void 0 === II ? void 0 : II.kind)) {
          var xI, kI, eI;
          const II = "reactor" === (null === (xI = gI.get()) || void 0 === xI ? void 0 : xI.kind) ? null === (kI = TI.get()) || void 0 === kI ? void 0 : kI.status.baf2RxAt : null === (eI = OI.get()) || void 0 === eI ? void 0 : eI.status.baf2BatAt;
          II && hI(bI(II, "close"))
        }
        "quests" === (null === II || void 0 === II ? void 0 : II.kind) && HI(), gI.set(II), null === II && CI.release()
      }

      function FJ() {
        (0, Er.n)(), CJ(null)
      }
      let NJ = new Set,
        AJ = !1;
      const VJ = {
        onCreate: II => {
          LI = II, LI.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const JI of XJ) {
            const II = yJ[JI].inputSlots ? eg(EI) : ug(JI, EI, jI, XI);
            nJ.push((0, rr.f)(JI, II))
          }
          nJ.push((0, Er.S)((0, pI.createElement)(pI.Fragment, null, (0, pI.createElement)(lk, {
            controller: eI
          }), (0, pI.createElement)(Oe, {
            store: WI
          }), (0, pI.createElement)(vL, {
            store: wJ
          }), (0, pI.createElement)(ce, {
            store: yI
          }), (0, pI.createElement)(Ae, {
            store: cI
          }), (0, pI.createElement)(We, {
            store: CI
          }), (0, pI.createElement)(fe, {
            store: DJ
          }), (0, pI.createElement)(QP, {
            store: QI
          }), (0, pI.createElement)(VD, {
            store: zI
          })), {
            content: (0, pI.createElement)(sk, {
              requests: XI,
              store: gI,
              power: jI,
              water: fI,
              reactor: TI,
              battery: OI,
              collider: iJ,
              terminal: oI,
              quests: yI,
              tutorial: nI,
              close: Er.p,
              leave: () => {
                CI.dropHeld(), (0, Er.n)()
              },
              askIslands: () => {
                KJ = -1 / 0, hJ = Date.now(), XI.send(JJ, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, Er.n)(), Mr.b.openPage(Ji.r.SOCIAL)
              },
              showCore: II => {
                CJ({
                  kind: "core",
                  core: II
                }), XI.send(qI, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              CJ(null)
            }
          })), nJ.push((0, mr.w)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              CJ({
                kind: "quests"
              }), (0, Er.G)()
            }
          })), nJ.push(function(II, JI) {
            let iI = null,
              pI = () => {};
            const rI = JI => {
              var rI;
              let {
                tutorial: mI,
                tutorialKnown: EI
              } = JI;
              (null === (rI = iI) || void 0 === rI ? void 0 : rI.tutorial) === mI && iI.tutorialKnown === EI || (iI = {
                tutorial: mI,
                tutorialKnown: EI
              }, pI = (0, mr.w)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: pu[mI],
                icon: {
                  kind: "icon",
                  name: iu[mI]
                },
                iconOnly: !0,
                disabled: !EI,
                className: "Baf2TutorialButton",
                onClick: () => {
                  II.next()
                }
              }))
            };
            rI(JI.get());
            const mI = Kr.p.subscribe(nr, rI);
            return () => {
              Kr.p.unsubscribe(mI), pI()
            }
          }(nI, yI)), AJ = !1, nJ.push((0, um.g)((() => {
            null !== WX && jX(WX)
          }))), nJ.push(oX()), nJ.push(ar()), nJ.push(function(II) {
            const JI = VX(II),
              iI = Kr.p.subscribe(nr, (II => {
                AX.follow(II, JI)
              }));
            return () => {
              Kr.p.unsubscribe(iI), AX.clear()
            }
          }(LI)), nJ.push(function() {
            const II = document.documentElement,
              JI = (0, Pe.b)(".InvenBodyRight", [], (() => {
                const JI = document.querySelector(".InvenBodyRight");
                JI && II.style.setProperty("--baf2-backpack-width", `${JI.offsetWidth}px`)
              }));
            return () => {
              JI(), II.style.removeProperty("--baf2-backpack-width")
            }
          }()), nJ.push(function() {
            const II = document.documentElement;
            return II.classList.add(FX), () => {
              II.classList.remove(FX)
            }
          }()), nJ.push((() => {
            uI.dispose(), MI.dispose()
          })), DI.start(LI), nJ.push((() => {
            DI.dispose(), PJ.dispose(), GI.dispose()
          }))
        },
        onClose: () => {
          (0, yr.s)([]), Tr = null, Sr = new Set, WX = null, (0, yr.q)(new Map), YX.clear();
          for (const II of nJ) II();
          yI.dispose(), wJ.dispose(), cI.dispose(), CI.dispose(), MJ.dispose(), uJ.dispose(LI), tI.dispose(LI), SI.dispose(LI), UI.dispose(LI), BI.dispose(LI), zI.dispose(), IJ.dispose(), sI.dispose(), TI.dispose(), OI.dispose(), QI.dispose(), kJ.dispose(), eJ.dispose(), DJ.dispose(), pJ.dispose(LI), rJ.dispose(LI), iJ.dispose(), LJ.dispose()
        },
        onAfterRender: (II, JI) => {
          var iI, pI, rI;
          try {
            DI.onAfterRender(JI)
          } catch (MI) {
            console.error("Error drawing BAF2 belt items", MI)
          }
          try {
            PJ.onAfterRender(LI, mI)
          } catch (MI) {
            console.error("Error drawing BAF2 jet flames", MI)
          }
          AJ || (AJ = !0, XI.send("baf2ClientReady", null));
          const EI = LI.getPositionView(mI);
          eI.onAfterRender(JI, EI, kI), WI.onAfterRender(JI, EI, kI, PI), uI.run(kI), MJ.onAfterRender(LI, EI), uJ.onAfterRender(LI, EI), GI.onAfterRender(LI, EI), tI.onAfterRender(LI, EI), SI.onAfterRender(LI, mI, EI), UI.onAfterRender(LI, mI, EI), BI.onAfterRender(LI, mI), IJ.onAfterRender(LI, EI), yI.onPlayerY(EI[1]), pJ.onAfterRender(LI), rJ.onAfterRender(LI, mI, EI);
          const wI = LI.getTargetedBlock();
          wJ.onAfterRender(LI, mI, null !== (iI = null === wI || void 0 === wI ? void 0 : wI.EY) && void 0 !== iI ? iI : 0, null !== (pI = null === wI || void 0 === wI ? void 0 : wI.position) && void 0 !== pI ? pI : null), LJ.onAfterRender(LI, JI), AI.onMining(function(II, JI) {
            var iI, pI;
            const rI = II.getMiningBlock();
            if (!rI) return null;
            const mI = (0, FI.c)(II.getBlockId(rI[0], rI[1], rI[2])),
              EI = null !== (iI = null === (pI = II.eT(JI)) || void 0 === pI ? void 0 : pI.name) && void 0 !== iI ? iI : null,
              gI = II.getItemStat(JI, mI.split("|")[0], "harvestLevel");
            return {
              block: mI,
              x: rI[0],
              y: rI[1],
              z: rI[2],
              held: EI,
              level: gI
            }
          }(LI, mI), LI.isMining(), performance.now()), "dropMap" === (null === (rI = gI.get()) || void 0 === rI ? void 0 : rI.kind) && Fp(EI[1]) && FJ()
        },
        onPlayerChangeBlock: (II, JI, iI, pI, rI, EI) => {
          II === mI && function(II, JI, iI, pI, rI, mI, EI) {
            const gI = DX(mI, EI, II.isPlayerCrouching(JI));
            if (null === gI) return;
            if (II.hk(iI, pI, rI, gI), !II.getClientOption(JI, "canPickUpItems")) return;
            const wI = lJ[gI.split("|")[0]];
            var MI, uI, xI;
            void 0 !== wI && (MI = II.getInventoryItems(), uI = wI, xI = le.g.maxItemStackSize, II.getInventoryFreeSlotCount(JI) > 0 || MI.some((II => null !== II && II.name === uI && null !== II.amount && II.amount < xI))) && II.playSound(JI, (0, sX.f)("pickUp"), .5, 1)
          }(LI, II, JI, iI, pI, rI, EI)
        },
        onPlayerAltAction: (II, JI, iI, pI, rI) => {
          var EI, gI;
          if (!LI.getClientOption(mI, "canPickUpItems")) return;
          const wI = null !== (EI = null === (gI = LI.eT(mI)) || void 0 === gI ? void 0 : gI.name) && void 0 !== EI ? EI : null,
            MI = function(II, JI) {
              const iI = II.split("|")[0];
              return KI(iI) && JI !== Up && "Sky Pack" !== JI ? iI : null
            }(rI, wI);
          if (null !== MI) return void(HJ.tap(MI, performance.now()) && bX(LI, mI, MI, yI));
          if (!bp(wI)) return;
          const uI = qJ.isNewPress(performance.now()),
            xI = function(II, JI, iI) {
              return !bp(JI) || iI ? null : Tp(II)
            }(rI, wI, LI.isPlayerCrouching(mI));
          null !== xI && uI && LI.hk(JI, iI, pI, xI)
        },
        onPlayerAttemptAltAction: (II, JI, iI, pI, rI) => {
          if (function(II, JI, iI, pI, rI) {
              "Workbench" === pI.split("|")[0] && II.getClientOption(iI, "canCraft") && (AX.open("Workbench", rI.get(), VX(II)), JI.send("baf2WorkbenchOpened", null))
            }(LI, XI, mI, rI, yI), fX(LI, mI, rI)) return "preventAction";
          NI.onAltAction(LI, mI, rI)
        },
        onReceivedMessageFromServer: (II, JI) => {
          if ("baf2MachineStatus" === II) {
            var iI, pI, rI, MI, uI, xI, kI, PI, HI, qI, hI, KI, nI, FI, NI, AI;
            const II = JI,
              mI = II.baf2MachineTaught;
            EI.set(II.baf2MachinePos, {
              status: II.baf2MachineStatus,
              power: null !== (iI = II.baf2MachinePower) && void 0 !== iI ? iI : null,
              opLeftMs: null !== (pI = II.baf2MachineOpLeftMs) && void 0 !== pI ? pI : null,
              dug: II.baf2MachineYield ? {
                item: II.baf2MachineYield,
                name: ZI([II.baf2MachineYield])[II.baf2MachineYield]
              } : null,
              powerCap: null !== (rI = II.baf2MachinePowerCap) && void 0 !== rI ? rI : null,
              powerRates: null !== (MI = II.baf2MachinePowerRates) && void 0 !== MI ? MI : null,
              coupled: !0 === II.baf2MachineCoupled,
              couplerLevel: null !== (uI = II.baf2MachineCoupler) && void 0 !== uI ? uI : 1,
              taught: mI,
              taughtName: mI ? ZI([mI])[mI] : null,
              tier: null !== (xI = II.baf2MachineTier) && void 0 !== xI ? xI : null,
              input: null !== (kI = II.baf2MachineInput) && void 0 !== kI ? kI : null,
              inertCoupler: null !== (PI = II.baf2MachineInertCoupler) && void 0 !== PI ? PI : null,
              inputShort: null !== (HI = II.baf2MachineInputShort) && void 0 !== HI ? HI : null,
              field: null !== (qI = II.baf2MachineField) && void 0 !== qI ? qI : null,
              noSeeds: !0 === II.baf2MachineNoSeeds,
              fuelFed: !0 === II.baf2MachineFuelFed,
              fuelFeeds: !0 === II.baf2MachineFuelFeeds,
              coreFull: !0 === II.baf2MachineCoreFull,
              waterUnpowered: !0 === II.baf2MachineWaterUnpowered,
              powerShort: !0 === II.baf2MachinePowerShort,
              powerWait: !0 === II.baf2MachinePowerWait,
              reactorPowered: !0 === II.baf2MachineReactorPowered,
              fuelLeftMs: null !== (hI = II.baf2MachineFuelLeftMs) && void 0 !== hI ? hI : null,
              burning: null !== (KI = II.baf2MachineBurning) && void 0 !== KI ? KI : null,
              fuelKeep: null !== (nI = II.baf2MachineFuelKeep) && void 0 !== nI ? nI : null,
              water: null !== (FI = II.baf2MachineWater) && void 0 !== FI ? FI : null,
              farm: null !== (NI = II.baf2MachineFarm) && void 0 !== NI ? NI : null,
              cryo: null !== (AI = II.baf2MachineCryo) && void 0 !== AI ? AI : null
            })
          } else if ("baf2StationOpen" === II) {
            const II = JI.baf2Station;
            HJ.consumeServerOpen(II, performance.now()) || bX(LI, mI, II, yI)
          } else if ("baf2Power" === II) {
            const II = JI;
            jI.set(II), II.baf2PowerOpen && (CJ({
              kind: "power"
            }), (0, Er.G)())
          } else if (II === mJ.D) {
            const II = JI;
            fI.set(II), II.baf2WaterOpen && (CJ({
              kind: "water"
            }), (0, Er.G)())
          } else if ("baf2RxPlans" === II) {
            var VI, bI, GI;
            const II = JI;
            sI.Dk(II);
            const iI = new Set(II.baf2RxPlanList.map((II => {
              let [JI, iI, pI] = II;
              return `${JI},${iI},${pI}`
            })));
            QI.retain(iI);
            const pI = null === (VI = gI.get()) || void 0 === VI ? void 0 : VI.kind,
              rI = "reactor" === pI ? null === (bI = TI.get()) || void 0 === bI ? void 0 : bI.status.baf2RxAt : "battery" === pI ? null === (GI = OI.get()) || void 0 === GI ? void 0 : GI.status.baf2BatAt : void 0;
            rI && NJ.has(rI.join(",")) && !iI.has(rI.join(",")) && FJ(), NJ = iI
          } else if ("baf2RxStatus" === II) {
            const II = JI;
            TI.set(II), II.baf2RxOpen && (CJ({
              kind: "reactor"
            }), (0, Er.G)())
          } else if ("baf2BatStatus" === II) {
            const II = JI;
            OI.set(II), II.baf2BatOpen && (CJ({
              kind: "battery"
            }), (0, Er.G)())
          } else if ("baf2RxAlarm" === II) QI.Dk(JI);
          else if ("baf2Bomb" === II) zI.Dk(JI, LI.getPositionView(mI));
          else if ("baf2Fallout" === II) IJ.Dk(JI);
          else if ("baf2ColBeams" === II) iJ.onBeams(JI);
          else if ("baf2ColStatus" === II) {
            const II = JI;
            var tI, SI;
            if (iJ.onStatus(II), II.baf2ColOpen) iJ.onOpen(null !== (tI = null === (SI = LI.eT(mI)) || void 0 === SI ? void 0 : SI.name) && void 0 !== tI ? tI : null), CJ({
              kind: "collider"
            }), (0, Er.G)()
          } else if ("baf2Terminal" === II) {
            const II = JI;
            var dI;
            if (oI.apply(II)) II.baf2TermReset && (CJ({
              kind: "terminal"
            }), (0, Er.G)());
            else "terminal" === (null === (dI = gI.get()) || void 0 === dI ? void 0 : dI.kind) && (gI.set(null), (0, Er.n)())
          } else if ("baf2Core" === II) {
            var aI;
            const II = JI;
            if (wI(!0 === II.baf2CoreNuclear), function(II, JI) {
                return "core" === (null === II || void 0 === II ? void 0 : II.kind) && JI.baf2CoreTier > II.core.message.baf2CoreTier
              }(gI.get(), II)) return void(0, Er.n)();
            if (II.baf2CoreRefresh && "core" !== (null === (aI = gI.get()) || void 0 === aI ? void 0 : aI.kind)) return;
            CJ({
              kind: "core",
              core: aX(II, ZI)
            }), II.baf2CoreRefresh || (0, Er.G)()
          } else if ("baf2WrenchUndo" === II) {
            const {
              baf2WrenchPos: II,
              baf2WrenchBlock: iI
            } = JI;
            LI.hk(II[0], II[1], II[2], iI)
          } else if ("baf2Toast" === II) {
            const II = JI;
            YI.heard(performance.now(), II.baf2ToastMs), cI.show(II)
          } else if ("baf2Area" === II) CI.arrive(JI, null !== gI.get());
          else if ("baf2Quest" === II) {
            const II = JI;
            wI(!0 === II.baf2QuestNuclear), yI.set(II, function(II, JI) {
              var iI, pI, rI, mI, EI;
              const gI = [];
              for (const [, , uI, , , , , , xI, kI] of II.baf2QuestSteps) null !== uI && gI.push(uI), gI.push(...null !== xI && void 0 !== xI ? xI : [], ...null !== kI && void 0 !== kI ? kI : []);
              II.baf2QuestReward && gI.push(II.baf2QuestReward);
              const wI = null === (iI = II.baf2QuestSide) || void 0 === iI ? void 0 : iI[2][2];
              wI && gI.push(wI), gI.push(...null !== (pI = null === (rI = II.baf2QuestSide) || void 0 === rI ? void 0 : rI[2][8]) && void 0 !== pI ? pI : [], ...null !== (mI = null === (EI = II.baf2QuestSide) || void 0 === EI ? void 0 : EI[2][9]) && void 0 !== mI ? mI : []);
              for (const [uI] of null !== (MI = II.baf2QuestAlso) && void 0 !== MI ? MI : []) {
                var MI;
                gI.push(uI)
              }
              return JI(gI)
            }(II, ZI)), jX(II.baf2QuestTier)
          } else if ("baf2Route" === II) ! function(II, JI) {
            let {
              baf2RouteCells: iI,
              baf2RouteInto: pI
            } = JI;
            0 !== iI.length && pI ? II.setRouteChevrons({
              cells: iI.map(((II, JI) => {
                const [rI, , mI] = function(II, JI, iI) {
                  const pI = iI + 1 < II.length ? II[iI + 1] : JI;
                  return [pI[0] - II[iI][0], 0, pI[2] - II[iI][2]]
                }(iI, pI, JI);
                return {
                  pos: II,
                  way: [rI, mI]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : II.setRouteChevrons(null)
          }(LI, JI);
          else if ("baf2QuestBook" === II) yI.setBook(JI);
          else if ("baf2Stalls" === II) eI.set(JI.baf2StallCells);
          else if (II === Ei.q) DI.onMoves(JI);
          else if (II === Ei.k) DI.onLines(JI);
          else if ("baf2Labels" === II) WI.Dk(JI);
          else if ("baf2DropMap" === II) CJ({
            kind: "dropMap",
            dropMap: JI
          }), (0, Er.G)();
          else if ("baf2Islands" === II) {
            var RI, UI;
            const II = JI;
            if (XI.syncIslandEdits(II.baf2IslandsAnswered), !II.baf2IslandsOpen && "islands" !== (null === (RI = gI.get()) || void 0 === RI ? void 0 : RI.kind)) return;
            if (II.baf2IslandsOpen) {
              var lI, vI;
              const JI = Mr.b.stack(),
                iI = "other" !== (uJ = {
                  askedAtMs: hJ,
                  reaskedAtMs: ZJ,
                  nowMs: Date.now(),
                  panel: null !== (lI = null === (vI = gI.get()) || void 0 === vI ? void 0 : vI.kind) && void 0 !== lI ? lI : null,
                  inGameMenu: (0, ur.n)(JI),
                  everythingMenu: (0, ur.h)(JI, Ji.r.SHOP) ? "shop" : (0, ur.g)(JI) ? "other" : null,
                  focusInvite: void 0 !== II.baf2IslandsFocusInvite
                }).everythingMenu && (!!uJ.focusInvite || "islands" === uJ.panel && "clientGame" === uJ.inGameMenu || !(uJ.nowMs - uJ.reaskedAtMs < cr.b) && (uJ.nowMs - uJ.askedAtMs < cr.b ? "core" === uJ.panel && "clientGame" === uJ.inGameMenu && null === uJ.everythingMenu : "shop" === uJ.everythingMenu || null === uJ.inGameMenu));
              if (hJ = -1 / 0, ZJ = -1 / 0, !iI) return void cJ()
            }
            const iI = (EJ = II.baf2IslandsOpen, gJ = "islands" === (null === (UI = gI.get()) || void 0 === UI ? void 0 : UI.kind), wJ = KJ, MJ = Date.now(), EJ && !gJ && MJ - wJ < cr.b);
            var BI;
            if (CJ({
                kind: "islands",
                islands: II,
                arrivedAtMs: Date.now(),
                backToCore: kM(gI.get())
              }), iI && (KJ = -1 / 0, ZJ = Date.now(), XI.send(JJ, {
                baf2IslandsAction: "open"
              })), II.baf2IslandsOpen) "clientGame" !== (null === (BI = Mr.b.topDialog()) || void 0 === BI ? void 0 : BI.menu) && (0, wr.e)(), (0, Er.G)()
          } else if ("baf2CoopTransfer" === II) {
            var pJ;
            const II = JI;
            II.baf2TransferOn ? (CJ({
              kind: "transfer",
              transfer: II,
              arrivedAtMs: Date.now()
            }), (0, Er.G)()) : "transfer" === (null === (pJ = gI.get()) || void 0 === pJ ? void 0 : pJ.kind) && (0, Er.n)()
          } else if ("baf2IslandLeft" === II) {
            var rJ;
            CI.dropHeld(), null !== gI.get() && FJ(), "inventory" === (null === (rJ = Mr.b.topDialog()) || void 0 === rJ ? void 0 : rJ.menu) && (0, wr.e)()
          } else "baf2Arc" === II ? kJ.Dk(LI, JI) : "baf2Blade" === II ? eJ.onBlade(LI, JI) : "baf2JetFlame" === II ? PJ.Dk(LI, JI) : "baf2GearPower" === II && DJ.Dk(JI);
          var EJ, gJ, wJ, MJ, uJ
        }
      };
      return VJ
    }
  },
  66900: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      e: () => gI
    });
    var pI = iI(468),
      rI = iI(39084),
      mI = iI(6334);

    function EI(II) {
      const JI = (0, mI.e)(II);
      return (0, pI.$b)(II, void 0 === JI ? void 0 : (0, rI.displayNameOf)(JI))
    }

    function gI(II, JI) {
      return II(EI(JI))
    }
  },
  66927: (II, JI, iI) => {
    function pI(II, JI, iI) {
      const pI = new Set,
        rI = new ResizeObserver(iI),
        mI = () => {
          const JI = new Set(document.querySelectorAll(II));
          let mI = !1;
          for (const II of pI) JI.has(II) || (rI.unobserve(II), pI.delete(II), mI = !0);
          for (const II of JI) pI.has(II) || (rI.observe(II), EI.observe(II, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), pI.add(II));
          mI && iI()
        },
        EI = new MutationObserver((JI => {
          JI.some((II => "attributes" === II.type)) && iI(), JI.some((JI => function(II, JI, iI) {
            if ("childList" !== II.type) return !1;
            for (const pI of II.addedNodes)
              if (pI instanceof Element && (pI.matches(JI) || pI.querySelector(JI))) return !0;
            for (const pI of II.removedNodes)
              if (pI instanceof Element)
                for (const II of iI)
                  if (pI.contains(II)) return !0;
            return !1
          }(JI, II, pI))) && mI()
        }));
      EI.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const gI of JI) rI.observe(gI);
      return window.addEventListener("resize", iI), mI(), iI(), () => {
        rI.disconnect(), EI.disconnect(), window.removeEventListener("resize", iI)
      }
    }
    iI.d(JI, {
      b: () => pI
    })
  },
  66903: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      f: () => gI,
      g: () => EI
    });
    var pI = iI(1189);
    const rI = "(max-height: 420px), (max-width: 650px)";

    function mI() {
      return (0, pI.d)(rI)
    }

    function EI(II) {
      return (0, pI.i)(rI, II)
    }

    function gI() {
      return (0, pI.e)(rI)
    }
  },
  46136: (II, JI, iI) => {
    iI.d(JI, {
      d: () => PI
    });
    var pI = iI(955),
      rI = iI(45941);
    const mI = 1.2,
      EI = {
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
        wx: .5,
        OpI: !1
      },
      gI = {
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
        wx: .5,
        OpI: !1
      },
      wI = {
        physicsBodyDimensions: {
          width: pI.g.Me,
          height: pI.g.ue
        },
        hitBoxDimensions: {
          width: pI.g.Me + .4,
          height: pI.g.ue + .6
        },
        eyeHeight: pI.g.ue * pI.g.playerEyeToHeightRatio,
        rideHeight: pI.g.ue - .3,
        wx: .5,
        OpI: !1
      },
      MI = {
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
        wx: .5,
        OpI: !1
      },
      uI = {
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
        wx: .5,
        OpI: !1
      },
      xI = {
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
        wx: .5,
        OpI: !1
      },
      kI = {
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
        wx: .5,
        OpI: !1
      },
      eI = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: pI.g.Me,
            height: pI.g.ue
          },
          hitBoxDimensions: {
            width: pI.g.Me + .4,
            height: pI.g.ue + .6
          },
          eyeHeight: pI.g.ue * pI.g.playerEyeToHeightRatio,
          rideHeight: pI.g.ue - .1,
          wx: rI.d.wx,
          OpI: !0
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
        },
        Camel: {
          modelScale: mI,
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
        },
        "Cave Golem": EI,
        "Draugr Zombie": {
          ...wI,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": wI,
        "Frost Golem": EI,
        "Frost Zombie": {
          ...wI,
          defaultPose: "zombie"
        },
        "Frost Skeleton": wI,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: pI.g.Me,
            height: pI.g.ue
          },
          hitBoxDimensions: {
            width: pI.g.Me + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          wx: .5,
          OpI: !1
        },
        Wolf: MI,
        Bear: uI,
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
          wx: .5,
          OpI: !1
        },
        Stag: xI,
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
          wx: .5,
          OpI: !1
        },
        Gorilla: kI,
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
          wx: .5,
          OpI: !1
        },
        "Draugr Huntress": wI,
        "Magma Golem": EI,
        "Spirit Golem": EI,
        "Spirit Wolf": MI,
        "Spirit Bear": uI,
        "Spirit Stag": xI,
        "Spirit Gorilla": kI,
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: pI.g.Me,
            height: pI.g.ue
          },
          hitBoxDimensions: {
            width: pI.g.Me + .4,
            height: pI.g.ue + .6
          },
          eyeHeight: pI.g.ue * pI.g.playerEyeToHeightRatio,
          rideHeight: pI.g.ue - .1,
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: pI.g.Me,
            height: pI.g.ue
          },
          hitBoxDimensions: {
            width: pI.g.Me + .4,
            height: pI.g.ue + .6
          },
          eyeHeight: pI.g.ue * pI.g.playerEyeToHeightRatio,
          rideHeight: pI.g.ue - .1,
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
        },
        Zombie: {
          ...wI,
          defaultPose: "zombie"
        },
        Skeleton: wI,
        Mummy: {
          ...wI,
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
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
          wx: .5,
          OpI: !1
        },
        "Iron Guardian": gI,
        "Gold Guardian": gI,
        "Diamond Guardian": gI,
        "Moonstone Guardian": gI,
        "Iron Goofy Golem": gI,
        "Gold Goofy Golem": gI,
        "Diamond Goofy Golem": gI,
        "Moonstone Goofy Golem": gI,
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
          wx: .5,
          OpI: !1
        }
      };

    function PI(II) {
      return eI[II]
    }
  },
  46114: (II, JI, iI) => {
    iI.d(JI, {
      D: () => KI,
      F: () => yI,
      G: () => ZI,
      I: () => hI,
      M: () => kI,
      Q: () => DI,
      T: () => XI,
      W: () => rI,
      d: () => uI,
      h: () => wI,
      l: () => qI,
      p: () => MI,
      r: () => gI,
      v: () => EI,
      y: () => mI,
      z: () => eI
    });
    var pI = iI(13077);

    function rI(II) {
      return Math.floor(II).toLocaleString("en-US")
    }
    const mI = 2e3,
      EI = .005,
      gI = .001,
      wI = 2,
      MI = "Fluid Tank",
      uI = "Coolant Mixer",
      xI = 144;

    function kI(II) {
      const JI = II.split("|")[0];
      return (0, pI.m)(JI) ? JI === pI.c ? "cryo" : "water" : null
    }
    const eI = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      PI = 63;

    function DI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const iI = JI ? function(II, JI, iI) {
        const pI = eI.findIndex((pI => {
          let [rI, mI, EI] = pI;
          return rI === II && mI === JI && EI === iI
        }));
        return pI < 0 ? 0 : 1 << pI
      }(JI[0], JI[1], JI[2]) : 0;
      return "maker" === II ? {
        kind: II,
        faces: iI
      } : "user" === II ? {
        kind: II,
        faces: PI & ~iI
      } : {
        kind: II,
        faces: PI
      }
    }

    function LI(II) {
      return "pipe" === II || "tank" === II || "maker" === II
    }

    function XI(II, JI, iI) {
      return 0 !== (II.faces & 1 << iI) && 0 !== (JI.faces & 1 << (1 ^ iI)) && (LI(II.kind) || LI(JI.kind))
    }
    const HI = (II, JI, iI, pI) => ({
        input: II,
        inputAmount: pI,
        output: JI,
        outputAmount: iI
      }),
      qI = {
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
          recipes: [HI("Uranium Grit", "Uranium Pellet", 1, 12), HI("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [HI("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: xI,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function hI(II, JI) {
      return 1e3 * (null !== JI && void 0 !== JI ? JI : 0) / II.opMs
    }

    function ZI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const iI = hI(qI["Coolant Mixer"], xI) * JI;
      return II <= 0 ? 0 : Math.ceil(II / iI - 1e-9)
    }
    const KI = "baf2Water",
      yI = "baf2WaterRequest"
  },
  43125: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI
    });
    const pI = {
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
  46110: (II, JI, iI) => {
    iI.d(JI, {
      c: () => nI,
      e: () => hI,
      i: () => qI
    });
    var pI = iI(12989),
      rI = iI(13011),
      mI = iI(13077),
      EI = iI(46114),
      gI = iI(13065);
    const wI = (0, EI.Q)("pipe"),
      MI = (0, EI.Q)("tank"),
      uI = (0, EI.Q)("port"),
      xI = "Reactor Port";

    function kI(II, JI, iI) {
      const pI = new Set([mI.f, mI.c, xI, ...JI, ...iI, ...II ? [EI.p] : []]);
      return {
        makers: new Set(JI),
        roots: pI
      }
    }
    const eI = {
        water: kI(!0, ["Condenser"], ["Centrifuge", "Synthesizer", EI.d]),
        cryo: kI(!1, [EI.d], [])
      },
      PI = new Set([...eI.water.roots, ...eI.cryo.roots]),
      DI = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      LI = rI.h.map((II => DI[II])),
      XI = LI.map((II => {
        let [JI, iI, pI] = II;
        return EI.z.findIndex((II => {
          let [rI, mI, EI] = II;
          return rI === JI && mI === iI && EI === pI
        }))
      }));

    function HI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const iI = pI.e[II],
        rI = null === iI || void 0 === iI ? void 0 : iI.meta.rootName,
        kI = eI[JI];
      if (!rI || !kI.roots.has(rI)) return null;
      if ((0, mI.m)(rI)) return (0, EI.M)(iI.name) === JI ? wI : null;
      if (rI === EI.p) return MI;
      if (rI === xI) return iI.name.endsWith("|Water") ? uI : null;
      const [PI, DI] = gI.e[(iI.meta.rot || 1) - 1];
      return (0, EI.Q)(kI.makers.has(rI) ? "maker" : "user", [-PI, 0, -DI])
    }

    function qI(II, JI, iI, rI) {
      let mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: gI
      } = eI[mI];
      return LI.some(((MI, uI) => {
        var xI, kI;
        let [eI, PI, DI] = MI;
        const LI = II(JI + eI, iI + PI, rI + DI),
          qI = HI(LI, mI);
        return null !== qI && gI.has(null !== (xI = null === (kI = pI.e[LI]) || void 0 === kI ? void 0 : kI.meta.rootName) && void 0 !== xI ? xI : "") && !(0, EI.T)(wI, qI, XI[uI])
      }))
    }

    function hI(II) {
      const JI = pI.e[II];
      return JI ? (0, EI.M)(JI.name) : null
    }
    let ZI = null;

    function KI(II) {
      if (!ZI) {
        ZI = new Map;
        for (const II of ["water", "cryo"])
          for (let JI = 0; JI < 64; JI++)
            for (const iI of [!1, !0]) ZI.set((0, mI.n)(II, JI, iI), {
              Pk: II,
              mask: JI,
              full: iI
            })
      }
      return ZI.get(II)
    }
    const yI = new Map(Array.from({
      length: mI.i + 1
    }, ((II, JI) => [(0, mI.q)(JI), JI])));

    function cI(II, JI, iI, rI, mI, EI) {
      return LI.some(((gI, wI) => {
        var MI, uI, xI;
        let [kI, eI, PI] = gI;
        if (0 === (EI >> wI & 1)) return !1;
        const DI = null !== (MI = null === (uI = pI.e[II(JI + kI, iI + eI, rI + PI)]) || void 0 === uI ? void 0 : uI.name) && void 0 !== MI ? MI : "",
          LI = KI(DI);
        return LI ? LI.Pk === mI && LI.full : (null !== (xI = function(II) {
          var JI;
          return null !== (JI = yI.get(II)) && void 0 !== JI ? JI : null
        }(DI)) && void 0 !== xI ? xI : 0) > 0
      }))
    }
    class nI {
      constructor() {
        this.reshapeOffsets = LI
      }
      handles(II) {
        return null !== hI(II)
      }
      affects(II) {
        var JI, iI;
        return PI.has(null !== (JI = null === (iI = pI.e[II]) || void 0 === iI ? void 0 : iI.meta.rootName) && void 0 !== JI ? JI : "")
      }
      placedBy(II) {
        var JI;
        return (null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta.rootName) === mI.c ? mI.f : null
      }
      shape(II, JI, iI, rI, gI, MI) {
        var uI, xI, kI;
        const eI = null !== (uI = null === (xI = pI.e[gI]) || void 0 === xI ? void 0 : xI.name) && void 0 !== uI ? uI : "",
          PI = MI || eI !== mI.f ? null !== (kI = (0, EI.M)(eI)) && void 0 !== kI ? kI : "water" : function(II, JI, iI, pI) {
            return LI.some(((rI, mI) => {
              let [gI, MI, uI] = rI;
              const xI = HI(II(JI + gI, iI + MI, pI + uI), "cryo");
              return null !== xI && "port" !== xI.kind && (0, EI.T)(wI, xI, XI[mI])
            })) ? "cryo" : "water"
          }(II, JI, iI, rI),
          DI = function(II, JI, iI, pI) {
            let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              mI = 0;
            return LI.forEach(((gI, MI) => {
              let [uI, xI, kI] = gI;
              const eI = HI(II(JI + uI, iI + xI, pI + kI), rI);
              eI && (0, EI.T)(wI, eI, XI[MI]) && (mI |= 1 << MI)
            })), mI
          }(II, JI, iI, rI, PI),
          qI = MI ? function(II) {
            var JI;
            return !0 === (null === (JI = KI(II)) || void 0 === JI ? void 0 : JI.full)
          }(eI) : cI(II, JI, iI, rI, PI, DI);
        return (0, pI.g)((0, mI.n)(PI, DI, qI))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);