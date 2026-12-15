export const id = 13;
export const ids = [13];
export const modules = {
  42230: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      f: () => UD
    });
    const kD = new Map;

    function sD(DD) {
      var JD;
      return null === DD ? null : null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
    }

    function UD(DD, JD) {
      return kD.set(DD, JD), () => {
        kD.get(DD) === JD && kD.delete(DD)
      }
    }
  },
  66447: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(46516);
    const sD = [0, 0, 0];
    class UD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD;
        this.pool = DD, this.origin = JD, this.count = 0, this.free = []
      }
      take() {
        var DD;
        const JD = null !== (DD = this.free.pop()) && void 0 !== DD ? DD : this.count++;
        return JD >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, JD + 1)), this.hide(JD), JD
      }
      release(DD) {
        this.hide(DD), this.free.push(DD)
      }
      write(DD, JD, FD, sD) {
        const {
          records: UD
        } = this.pool, {
          origin: xD
        } = this, dD = DD * kD.b;
        UD[dD] = JD - xD[0], UD[dD + 1] = FD - xD[1], UD[dD + 2] = sD - xD[2], UD[dD + kD.e] = 0, this.pool.markDirty(DD)
      }
      hide(DD) {
        this.pool.records[DD * kD.b + kD.e] = 1, this.pool.markDirty(DD)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class xD {
      constructor(DD, JD, FD) {
        this.api = DD, this.model = JD, this.initialCapacity = FD, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(DD) {
        let JD = this.kinds.get(DD);
        if (void 0 === JD) {
          const FD = this.api.createInstancePool({
            ...this.model,
            item: DD
          }, this.initialCapacity);
          null === FD || void 0 === FD || FD.setOrigin(this.origin[0], this.origin[1], this.origin[2]), JD = FD && new UD(FD, this.origin), this.kinds.set(DD, JD)
        }
        return JD
      }
      follow(DD) {
        const {
          origin: JD
        } = this;
        if (Math.abs(DD[0] - JD[0]) <= 512 && Math.abs(DD[1] - JD[1]) <= 512 && Math.abs(DD[2] - JD[2]) <= 512) return !1;
        JD[0] = Math.floor(DD[0]), JD[1] = Math.floor(DD[1]), JD[2] = Math.floor(DD[2]);
        for (const FD of this.kinds.values()) null === FD || void 0 === FD || FD.pool.setOrigin(JD[0], JD[1], JD[2]);
        return !0
      }
      commit() {
        for (const DD of this.kinds.values()) null === DD || void 0 === DD || DD.commit()
      }
      dispose() {
        for (const DD of this.kinds.values()) null === DD || void 0 === DD || DD.dispose();
        this.kinds.clear()
      }
    }
  },
  66428: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => OG
    });
    var kD = FD(66);
    const sD = [{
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
      UD = 10;
    let xD = !0;

    function dD() {
      return xD
    }

    function uD(DD) {
      xD = DD
    }
    const pD = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function zD() {
      return xD ? sD.length : UD
    }

    function jD(DD) {
      var JD, FD;
      return null !== (JD = null === (FD = sD[DD - 1]) || void 0 === FD ? void 0 : FD.reactorTier) && void 0 !== JD ? JD : 0
    }

    function tD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jD(DD) > 0;
      return FD && !xD ? "hidden" : DD <= JD ? "open" : FD ? JD < 5 ? "hidden" : JD < UD ? "teaser" : "locked" : "locked"
    }

    function eD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: kD,
        n: sD
      } = rD(DD);
      return {
        key: JD[kD],
        params: {
          [kD]: FD ? String(sD) : sD
        }
      }
    }
    const yD = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function hD(DD, JD) {
      return jD(DD) > 0 && JD < UD
    }

    function rD(DD) {
      const JD = jD(DD);
      if (JD > 0) return {
        kind: "atomic",
        n: JD,
        short: `A${JD}`
      };
      const FD = function(DD) {
        return DD >= 6 && DD <= 10 ? DD - 6 + 1 : 0
      }(DD);
      return FD > 0 ? {
        kind: "stage",
        n: FD,
        short: `S${FD}`
      } : {
        kind: "tier",
        n: DD,
        short: String(DD)
      }
    }

    function GD(DD) {
      return sD[Math.max(1, Math.min(DD, sD.length)) - 1]
    }

    function BD(DD, JD) {
      return DD < JD ? function(DD) {
        var JD;
        return null !== (JD = sD[DD]) && void 0 !== JD ? JD : null
      }(DD) : null
    }
    const LD = "baf2CoreRequest";

    function SD(DD) {
      var JD;
      return null !== (JD = DD.baf2CoreOpen) && void 0 !== JD ? JD : UD
    }
    const fD = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function nD(DD) {
      return fD.includes(DD)
    }
    const qD = (DD, JD) => JD.map((JD => [JD, [DD]])),
      ID = Object.fromEntries([...qD("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...qD("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...qD("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...qD("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...qD("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...qD("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...qD("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...qD("Parts Bench", ["Focus Lens"]), ...qD("Machine Bench", ["Laser", "Collider"]), ...qD("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...qD("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...qD("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...qD("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...qD("Tool Bench", ["Mob Cage"]), ...qD("Tool Bench", ["Pocket Terminal"]), ...qD("Tool Bench", ["Comet Beacon"]), ...qD("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function cD(DD) {
      var JD;
      return null !== (JD = ID[DD]) && void 0 !== JD ? JD : ["Workbench"]
    }

    function CD(DD) {
      return cD(DD)[0]
    }
    sD.slice(1).map(((DD, JD) => `Core Tier ${JD+2}`));
    var ZD = FD(12684);
    const VD = ["on", "hud", "off"];

    function bD(DD) {
      return "on" === DD
    }
    const TD = "baf2RxRequest";

    function iD(DD, JD) {
      for (var FD = arguments.length, kD = new Array(FD > 2 ? FD - 2 : 0), sD = 2; sD < FD; sD++) kD[sD - 2] = arguments[sD];
      return {
        baf2RxAt: [DD[0], DD[1], DD[2]],
        baf2RxVerb: JD,
        baf2RxArgs: kD
      }
    }
    const mD = 2,
      KD = 4,
      ED = 8,
      YD = 16,
      MD = 32,
      ND = 64,
      aD = 128,
      RD = 256,
      HD = 512;
    var oD = FD(424);
    const gD = "Mob Farm",
      vD = {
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
      PD = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      lD = {
        1: 20,
        2: 60,
        3: 120
      },
      OD = "Caged ",
      QD = " Spawner Block";

    function XD(DD) {
      return `lifeform:${(0,oD.Qd)(DD)}`
    }

    function wD(DD) {
      if (!DD) return null;
      if (DD.startsWith(OD)) {
        const JD = DD.slice(6);
        return PD.includes(JD) ? JD : null
      }
      if (DD.endsWith(QD)) {
        const JD = DD.slice(0, -14);
        return void 0 !== vD[JD] ? JD : null
      }
      return null
    }

    function WD(DD) {
      return !0 === DD.mobFarm
    }

    function AD(DD, JD) {
      return lD[vD[JD]] * DD.opMs / 1e3
    }
    const DJ = new Map;
    const JJ = "baf2IslandsRequest",
      FJ = "baf2CoopRequest";

    function kJ(DD) {
      const JD = sD.findIndex((JD => JD.unlocks.includes(DD)));
      return JD < 0 ? 1 : JD + 1
    }

    function sJ(DD) {
      return Math.floor(DD).toLocaleString("en-US")
    }
    var UJ = FD(45631);
    const xJ = "baf2TerminalRequest";

    function dJ(DD, JD) {
      const FD = "number" === typeof DD ? DD : "one" === DD ? 1 : "stack" === DD ? 99 : JD;
      return Math.min(JD, FD)
    }
    const uJ = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function pJ(DD) {
      return [0, 1, 2, 3].map((JD => 0 !== (DD & 1 << JD)))
    }

    function zJ(DD) {
      const JD = [];
      for (let FD = 8; FD + 2 < DD.length; FD += 3) JD.push([DD[FD], DD[FD + 1], DD[FD + 2]]);
      return {
        focus: [DD[0], DD[1], DD[2]],
        lasers: pJ(DD[3]),
        open: pJ(DD[4]),
        live: pJ(DD[5]),
        on: 1 === DD[6],
        state: uJ[DD[7]],
        blockers: JD
      }
    }
    const jJ = "baf2ColRequest",
      tJ = [{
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
    const yJ = "Biomass",
      hJ = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function rJ(DD) {
      return {
        input: yJ,
        inputAmount: 1,
        output: DD,
        outputAmount: 1
      }
    }
    const GJ = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      BJ = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      LJ = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      SJ = function(DD, JD) {
        return {
          input: DD,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: JD,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      fJ = function(DD, JD) {
        return {
          ...SJ(DD, JD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      nJ = BJ.map((DD => fJ(DD, "Biomass", 2))),
      qJ = {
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
          recipes: [SJ("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), SJ("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), SJ("Raw Gold", "Gold Grit", 2), SJ("Messy Stone", "Sand"), SJ("Gravel", "Sand"), SJ("Raw Voltite", "Voltite Dust", 2), SJ("Moonstone", "Moonstone Dust", 4), SJ("Wheat Seeds", "Fertiliser"), SJ("Raw Uranium", "Uranium Grit", 2), fJ("Mossy Messy Stone", "Sand"), ...nJ],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [SJ("Iron Grit", "Iron Bar"), SJ("Copper Grit", "Copper Bar"), SJ("Gold Grit", "Gold Bar"), SJ("Raw Iron", "Iron Bar"), SJ("Raw Copper", "Copper Bar"), SJ("Raw Gold", "Gold Bar"), SJ("Sand", "Glass"), SJ("Messy Stone", "Stone"), ...oD.ed.map((DD => SJ(DD, "Charcoal", 1, 4))), SJ("Wheat", "Bread", 1, 2), ...BJ.map(((DD, JD) => fJ(DD, LJ[JD])))],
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
          recipes: [SJ("Iron Bar", "Iron Plate"), SJ("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [SJ("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [SJ("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [SJ("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), SJ("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), SJ("Raw Gold", "Gold Grit", 3), SJ("Raw Voltite", "Voltite Dust", 3), SJ("Messy Stone", "Sand", 2), SJ("Gravel", "Sand", 2), SJ("Moonstone", "Moonstone Dust", 6), SJ("Raw Uranium", "Uranium Grit", 3), fJ("Mossy Messy Stone", "Sand", 2), ...nJ],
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
          table: tJ
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [SJ("Coal", "Diamond", 1, 24), SJ("Voltite Dust", "Moonstone", 1, 12)],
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
        ...UJ.j
      },
      IJ = {
        Crusher: [SJ("Spent Pellet", "Glow Dust"), SJ("Wheat Seeds", "Biomass"), SJ("Wheat", "Biomass"), SJ("Dead Bush", "Biomass"), SJ("Dusk Moss", "Biomass"), SJ("Rotten Flesh", "Biomass"), SJ("Bone", "Biomass", 2)],
        "Shatter Mill": [SJ("Spent Pellet", "Glow Dust"), SJ("Wheat Seeds", "Biomass"), SJ("Wheat", "Biomass"), SJ("Dead Bush", "Biomass"), SJ("Dusk Moss", "Biomass"), SJ("Rotten Flesh", "Biomass"), SJ("Bone", "Biomass", 2), ...oD.ed.map((DD => SJ(DD, "Biomass")))],
        Smelter: [SJ("Biomass", "Fertiliser", 2)],
        Press: [SJ("Coal", "Graphite", 1, 4)]
      },
      cJ = "Power Coupler",
      CJ = "Advanced Coupler",
      ZJ = "Nova Coupler",
      VJ = [{
        item: cJ,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: CJ,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: ZJ,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const bJ = new Map;

    function TJ(DD) {
      var JD, FD;
      return null !== (JD = null !== (FD = DD.fuelSlot) && void 0 !== FD ? FD : DD.couplerSlot) && void 0 !== JD ? JD : null
    }

    function iJ(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!DD.couplable) throw new Error(`${DD.kind} takes no Power Coupler`);
      let FD = bJ.get(DD);
      FD || (FD = [], bJ.set(DD, FD));
      let kD = FD[JD];
      if (!kD) {
        var sD;
        const {
          divisor: UD,
          powerPerS: xD
        } = VJ[JD - 1], dD = DD.opMs / UD, uD = void 0 !== DD.fluidMade || void 0 !== DD.cryoMade ? DD.powerPerOp : xD * dD / 1e3;
        kD = {
          ...DD,
          fuelSlot: null,
          couplerSlot: null !== (sD = TJ(DD)) && void 0 !== sD ? sD : void 0,
          opMs: dD,
          powerPerOp: uD,
          coupled: !0
        }, JD > 1 && (kD = {
          ...kD,
          couplerLevel: JD
        }), FD[JD] = kD
      }
      return kD
    }
    const mJ = new Map;
    const KJ = new Map;

    function EJ(DD, JD) {
      if (null === JD || (FD = JD, !hJ.includes(FD))) return DD;
      var FD;
      let kD = KJ.get(JD);
      return kD || (kD = {
        ...DD,
        recipes: [rJ(JD)]
      }, KJ.set(JD, kD)), kD
    }

    function YJ(DD) {
      return !0 === DD.synth
    }
    const MJ = (DD, JD, FD, kD) => ({
        output: DD,
        outputAmount: JD,
        tier: FD,
        inputs: kD.map((DD => {
          let [JD, FD] = DD;
          return {
            item: JD,
            amount: FD
          }
        }))
      }),
      NJ = Object.fromEntries([MJ("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), MJ("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), MJ("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), MJ("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), MJ("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), MJ("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), MJ("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), MJ("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), MJ("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), MJ("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), MJ("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), MJ("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), MJ("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), MJ("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), MJ("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), MJ("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), MJ("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), MJ("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), MJ("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), MJ("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), MJ("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), MJ("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), MJ("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), MJ("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), MJ("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), MJ("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), MJ("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), MJ("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), MJ("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), MJ("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((DD => [DD.output, DD]))),
      aJ = new Map;

    function RJ(DD, JD) {
      let FD = qJ[DD];
      if (JD.atomic && (FD = function(DD) {
          const JD = IJ[DD.kind];
          if (!JD) return DD;
          let FD = mJ.get(DD.kind);
          if (!FD) {
            const kD = new Set(JD.map((DD => DD.input))),
              sD = DD.recipes.filter((DD => !kD.has(DD.input)));
            FD = {
              ...DD,
              recipes: [...sD, ...JD]
            }, mJ.set(DD.kind, FD)
          }
          return FD
        }(FD)), FD.synth) return EJ(FD, JD.taught);
      if (JD.coupled && FD.couplable) return iJ(FD, JD.level);
      const kD = FD.inputSlots && null !== JD.taught ? NJ[JD.taught] : void 0;
      if (!kD) return FD;
      const sD = `${DD}|${kD.output}`;
      let UD = aJ.get(sD);
      return UD || (UD = {
        ...FD,
        bench: kD
      }, aJ.set(sD, UD)), UD
    }
    const HJ = ["Diamond", "Moonstone"];

    function oJ(DD) {
      return new Set(DD.flatMap((DD => DD.bonus ? [DD.output, DD.bonus.item] : [DD.output])).filter((DD => !HJ.includes(DD))))
    }
    const gJ = Object.values(qJ).flatMap((DD => DD.recipes));
    oJ(gJ.filter((DD => !0 !== DD.nuclear))), oJ([...gJ.filter((DD => !0 === DD.nuclear)), ...Object.values(IJ).flat()]);

    function vJ(DD) {
      return null === DD.inputSlot && void 0 === DD.inputSlots && void 0 === DD.powerMade && void 0 === DD.fluidMade && !DD.treeCutter && void 0 === DD.table
    }

    function PJ(DD) {
      return !0 === DD.treeCutter
    }
    const lJ = ["Voltite Cell"];

    function OJ(DD) {
      var JD, FD;
      return null !== (JD = null === (FD = DD.fuels) || void 0 === FD ? void 0 : FD.some((DD => lJ.includes(DD)))) && void 0 !== JD && JD
    }
    const QJ = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(oD.ed.map((DD => [DD, 8e3]))),
        ...Object.fromEntries(oD.od.map((DD => [DD, 2e3]))),
        "Voltite Cell": 12e4
      },
      XJ = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      wJ = {
        "Uranium Deposit": 4e3
      };

    function WJ(DD) {
      var JD;
      return null !== (JD = Object.keys(XJ).find((JD => XJ[JD] === DD))) && void 0 !== JD ? JD : null
    }

    function AJ(DD) {
      return GJ.includes(DD)
    }

    function DF(DD) {
      return !0 !== DD.nuclear || dD()
    }
    var JF = FD(414);
    var FF = FD(12753),
      kF = FD(12694),
      sF = FD(12762),
      UF = FD(12747);
    const xF = "Reactor Controller",
      dF = "Reactor Port",
      uF = "Battery Cell",
      pF = ["fuel", "water", "waste"],
      zF = {
        fuel: dF,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      jF = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      tF = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      eF = "Reactor Frame",
      yF = "Reactor Glass",
      hF = {
        edge: [eF],
        cap: [yF, dF],
        wall: [yF, dF],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [xF]
      },
      rF = {
        edge: [uF],
        cap: [uF],
        wall: [uF],
        inside: [uF],
        ctrl: [uF]
      },
      GF = ["edge", "cap", "wall", "inside"],
      BF = ["Reactor Slag"];

    function LF(DD) {
      return BF.includes(SF(DD))
    }

    function SF(DD) {
      const JD = DD.indexOf("|");
      return JD < 0 ? DD : DD.slice(0, JD)
    }

    function fF(DD) {
      return SF(DD) === xF ? "reactor" : null
    }

    function nF(DD) {
      return SF(DD) !== dF ? null : DD.endsWith("|Water") ? "water" : DD.endsWith("|Waste") ? "waste" : "fuel"
    }

    function qF(DD) {
      const JD = nF(DD);
      return null === JD ? null : CF(zF[pF[(pF.indexOf(JD) + 1) % pF.length]], function(DD) {
        return DD.includes(IF)
      }(DD))
    }
    const IF = "|meta|rot1|Formed",
      cF = new Set([eF, yF, dF]);

    function CF(DD, JD) {
      var FD;
      const kD = SF(DD);
      if (!cF.has(kD)) return DD;
      if (kD !== dF) return JD ? kD + IF : kD;
      const sD = null !== (FD = nF(DD)) && void 0 !== FD ? FD : "fuel";
      return JD ? "fuel" === sD ? kD + IF : `${kD}${IF}|${"water"===sD?"Water":"Waste"}` : zF[sD]
    }

    function ZF(DD, JD) {
      const FD = lF(DD, JD);
      if ("Air" === FD) return !1;
      const kD = "reactor" === DD ? hF : rF;
      return GF.some((DD => kD[DD].includes(FD))) || "reactor" === DD && BF.includes(FD)
    }

    function VF(DD) {
      return tF[DD]
    }

    function bF(DD) {
      var JD;
      return null !== (JD = jF[DD]) && void 0 !== JD ? JD : jF[1]
    }

    function TF(DD) {
      const [JD, , FD] = bF(DD);
      return [FD, 0, -JD]
    }

    function iF(DD, JD, FD, kD, sD, UD) {
      return {
        ctrl: [DD[0], DD[1], DD[2]],
        rot: jF[JD] ? JD : 1,
        w: FD,
        h: kD,
        d: sD,
        cu: UD[0],
        cv: UD[1]
      }
    }

    function mF(DD, JD) {
      return "reactor" === DD ? [Math.floor((JD - 1) / 2), 0] : [0, 0]
    }

    function KF(DD, JD, FD, kD, sD) {
      let UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DD.rot;
      if (FD === DD.w && kD === DD.h && sD === DD.d && UD === DD.rot) return DD;
      const [xD] = mF(JD, DD.w);
      if (DD.cu === xD && DD.cv <= 1) return iF(DD.ctrl, UD, FD, kD, sD, mF(JD, FD));
      const dD = (DD, JD) => Math.max(1, Math.min(JD, DD));
      return iF(DD.ctrl, UD, FD, kD, sD, [dD(DD.cu, FD - 2), 0 === DD.cv ? 0 : dD(DD.cv, kD - 2)])
    }
    const EF = 11,
      YF = 2 * EF + 1;
    new Uint8Array(YF * YF * YF);

    function MF(DD) {
      return DD.w * DD.h * DD.d
    }

    function NF(DD) {
      const JD = TF(DD.rot);
      return [DD.ctrl[0] - JD[0] * DD.cu, DD.ctrl[1] - DD.cv, DD.ctrl[2] - JD[2] * DD.cu]
    }

    function aF(DD) {
      return DD.cv * DD.d * DD.w + DD.cu
    }

    function RF(DD, JD) {
      const FD = JD % DD.w,
        kD = Math.floor(JD / DD.w) % DD.d;
      return [FD, Math.floor(JD / (DD.w * DD.d)), kD]
    }

    function HF(DD, JD) {
      const [FD, kD, sD] = RF(DD, JD), UD = NF(DD), xD = bF(DD.rot), dD = TF(DD.rot);
      return [UD[0] + dD[0] * FD - xD[0] * sD, UD[1] + kD, UD[2] + dD[2] * FD - xD[2] * sD]
    }

    function oF(DD, JD) {
      const FD = NF(DD),
        kD = bF(DD.rot),
        sD = TF(DD.rot),
        UD = JD[0] - FD[0],
        xD = JD[2] - FD[2],
        dD = UD * sD[0] + xD * sD[2],
        uD = -(UD * kD[0] + xD * kD[2]),
        pD = JD[1] - FD[1];
      return dD < 0 || dD >= DD.w || pD < 0 || pD >= DD.h || uD < 0 || uD >= DD.d ? -1 : (pD * DD.d + uD) * DD.w + dD
    }

    function gF(DD, JD) {
      if (JD === aF(DD)) return "ctrl";
      const [FD, kD, sD] = RF(DD, JD), UD = 0 === kD || kD === DD.h - 1, xD = Number(0 === FD || FD === DD.w - 1) + Number(UD) + Number(0 === sD || sD === DD.d - 1);
      return xD >= 2 ? "edge" : 1 === xD ? UD ? "cap" : "wall" : "inside"
    }

    function vF(DD, JD) {
      const [FD, kD, sD] = RF(DD, JD);
      return 0 === FD || FD === DD.w - 1 || 0 === kD || kD === DD.h - 1 || 0 === sD || sD === DD.d - 1 ? -1 : ((kD - 1) * (DD.d - 2) + (sD - 1)) * (DD.w - 2) + (FD - 1)
    }

    function PF(DD, JD) {
      const FD = DD.w - 2,
        kD = DD.d - 2,
        sD = JD % FD + 1,
        UD = Math.floor(JD / FD) % kD + 1;
      return ((Math.floor(JD / (FD * kD)) + 1) * DD.d + UD) * DD.w + sD
    }

    function lF(DD, JD) {
      const FD = SF(JD);
      return "reactor" === DD && FD === xF ? eF : FD
    }

    function OF(DD, JD, FD) {
      const kD = "ctrl" === JD ? SF(FD) : lF(DD, FD);
      return ("reactor" === DD ? hF : rF)[JD].includes(kD) ? "ok" : "Air" === kD ? "missing" : ZF(DD, FD) ? "wrong" : "blocked"
    }

    function QF(DD, JD) {
      return "battery" === DD ? uF : "inside" === JD ? null : function(DD, JD) {
        if ("inside" === JD || "ctrl" === JD || "battery" === DD) return null;
        return "edge" === JD ? eF : yF
      }(DD, JD)
    }
    const XF = {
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
      wF = "Collider",
      WF = "Laser",
      AF = "Star Alloy",
      Dk = "Glow Dust",
      Jk = [wF, "_Collider Focus"];

    function Fk(DD) {
      return Jk.indexOf(SF(DD))
    }

    function kk(DD) {
      return SF(DD) === WF
    }

    function sk(DD) {
      return [
        [DD[0], DD[1], DD[2]],
        [DD[0], DD[1] + 1, DD[2]]
      ]
    }
    const Uk = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function xk(DD, JD, FD) {
      const kD = Uk[JD];
      return [DD[0] + kD[0] * FD, DD[1], DD[2] + kD[2] * FD]
    }

    function dk(DD, JD) {
      if (JD[1] !== DD[1]) return null;
      const FD = JD[0] - DD[0],
        kD = JD[2] - DD[2];
      if (0 !== FD === (0 !== kD)) return null;
      const sD = Math.abs(FD + kD);
      if (sD > XF.LASER_D) return null;
      return {
        dir: kD < 0 ? 0 : FD > 0 ? 1 : kD > 0 ? 2 : 3,
        Dp: sD
      }
    }

    function uk(DD, JD, FD) {
      const kD = JD => Math.abs(DD[0] - JD[0]) <= 1 && Math.abs(DD[1] - JD[1]) <= 1;
      return kD(JD) || kD(FD)
    }

    function pk(DD, JD) {
      return function(DD, JD, FD, kD) {
        return [0, 1, 2, 3].map((sD => {
          for (let UD = 1; UD <= XF.LASER_D; UD++) {
            const xD = xk(DD, sD, UD);
            if (uk([xD[0], xD[2]], JD, FD) || !kD(xD)) return !1
          }
          return !0
        }))
      }(sk(DD)[1], JD.spawnXZ, JD.coreXZ, (DD => DD[1] >= FF.m && DD[1] < FF.m + FF.n && DD[0] >= JD.minXZ[0] && DD[0] <= JD.maxXZ[0] && DD[2] >= JD.minXZ[1] && DD[2] <= JD.maxXZ[1]))
    }
    const zk = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function jk(DD) {
      return Math.max(48 + 16 * DD, GD(DD).machineAllowance)
    }
    const tk = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function ek(DD) {
      const JD = DD.split("|")[0];
      return tk.includes(JD) ? "Solar Panel" : JD === sF.b ? "Fluid Pipe" : Fk(JD) >= 0 ? "Collider" : (FD = JD, zk.includes(FD) ? JD : null);
      var FD
    }
    const yk = "buildAFactory2Game:solarPanelDescription";
    const hk = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function rk(DD, JD) {
      var FD;
      return null !== (FD = hk.find((FD => {
        var kD;
        return (null !== (kD = DD.level(FD)) && void 0 !== kD ? kD : 0) >= JD
      }))) && void 0 !== FD ? FD : null
    }
    const Gk = "buildAFactory2Game:";
    let Bk = null;
    const Lk = {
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
      Sk = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      fk = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      nk = {
        "Loot Chest": `${Gk}lookRuinChestName`
      };

    function qk(DD, JD) {
      var FD, kD, sD;
      let UD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JD;
      if ("Solar Panel" === ek(JD)) return {
        name: (0, oD.Yd)(DD.displayName("Solar Panel")),
        detail: yk,
        detailItem: null
      };
      const xD = JD.endsWith(" Ore"),
        uD = (Bk ??= new Set([...Object.keys((0, kF.i)()), ...Object.keys((0, sF.p)())].map((DD => DD.split("|")[0]))), Bk).has(JD),
        pD = xD || uD ? null : function(DD) {
          var JD;
          return DD.endsWith(" Log") && !DD.startsWith("Barkless ") ? "lookLog" : DD.endsWith(" Sapling") ? "lookSapling" : DD.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (JD = Lk[DD]) && void 0 !== JD ? JD : null
        }(JD);
      if (!DD.isBlock(JD) || !xD && !uD && null === pD) return null;
      const zD = null !== (FD = nk[JD]) && void 0 !== FD ? FD : (0, oD.ec)(JD, null !== (kD = DD.displayName(UD)) && void 0 !== kD ? kD : DD.displayName(JD));
      if (null !== pD) return {
        name: zD,
        detail: `${Gk}${pD}`,
        detailItem: null
      };
      const jD = null !== (sD = Sk[JD]) && void 0 !== sD ? sD : dD() ? fk[JD] : void 0;
      if (uD && void 0 !== jD) return {
        name: zD,
        detail: `${Gk}${jD}`,
        detailItem: null
      };
      const tD = XJ[JD];
      if (void 0 !== tD) return {
        name: zD,
        detail: `${Gk}lookDeposit`,
        detailItem: (0, oD.ec)(tD, DD.displayName(tD))
      };
      const eD = DD.harvestLevel(JD);
      if (xD && "rock" === DD.harvestType(JD) && 0 !== eD) {
        const JD = rk(DD, null !== eD && void 0 !== eD ? eD : 0);
        if (JD === hk[0]) return {
          name: zD,
          detail: `${Gk}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== JD) return {
          name: zD,
          detail: `${Gk}lookPickaxe`,
          detailItem: (0, oD.ec)(JD, DD.displayName(JD))
        }
      }
      return {
        name: zD,
        detail: (0, oD.Yd)(DD.description(JD)),
        detailItem: null
      }
    }

    function Ik(DD) {
      return DD < FF.m - 24
    }
    const ck = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Ck = "Wrench",
      Zk = "Nova Wrench";

    function Vk(DD) {
      return DD === Ck || DD === Zk
    }
    const bk = [...FF.I, "Belt Lift", "Belt Drop"];
    const Tk = ["Belt Lift", "Belt Drop"],
      ik = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function mk(DD) {
      return DD.split("|")[0]
    }

    function Kk(DD) {
      const JD = /\|rot(\d)/.exec(DD);
      return JD ? Number(JD[1]) : 1
    }

    function Ek(DD) {
      return DD % 4 + 1
    }

    function Yk(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === JD && "" === FD ? DD : `${DD}|meta|rot${JD}${FD}`
    }

    function Mk(DD) {
      return mk(DD) === FF.w ? (0, FF.O)(DD) ? "gateRight" : "gateLeft" : (0, FF.Q)(DD)
    }

    function Nk(DD) {
      const JD = mk(DD),
        FD = Kk(DD);
      if (FF.I.includes(JD)) return (0, FF.J)(JD, Ek(FD), null);
      if (JD === FF.f) return (0, FF.V)(Ek(FD), (0, FF.P)(DD));
      if (JD === FF.x) {
        const kD = ik[(0, FF.Q)(DD)];
        return null === kD ? Yk(JD, Ek(FD)) : Yk(JD, FD, FF.B[kD])
      }
      return JD === FF.w ? (0, FF.O)(DD) ? Yk(JD, Ek(FD)) : Yk(JD, FD, FF.k) : UF.c.includes(JD) && !Tk.includes(JD) || AJ(JD) ? Yk(JD, Ek(FD)) : null
    }

    function ak(DD) {
      return UF.c.includes(DD) || AJ(DD) || null !== ek(DD)
    }

    function Rk(DD) {
      return "Solar Panel" === ek(DD)
    }
    const Hk = "buildAFactory2Game:",
      gk = {
        leftFront: `${Hk}lookSplitDetail_leftFront`,
        frontRight: `${Hk}lookSplitDetail_frontRight`,
        gateRight: `${Hk}lookGateDetail_gateRight`
      };

    function vk(DD, JD) {
      var FD;
      let kD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const sD = Mk(DD),
        UD = null === sD ? null : `${Hk}${sD.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${sD}`,
        xD = null === sD ? null : null !== (FD = gk[sD]) && void 0 !== FD ? FD : null;
      if (Vk(JD) && kD) {
        const FD = mk(DD);
        return JD === Zk && dD() && function(DD) {
          return bk.includes(mk(DD))
        }(DD) ? {
          mode: UD,
          detail: xD,
          next: `${Hk}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: UD,
          detail: xD,
          next: ak(FD) && !Rk(FD) ? `${Hk}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const uD = Vk(JD) ? Nk(DD) : null;
      if (null === uD) return {
        mode: UD,
        detail: xD,
        next: null,
        nextState: null
      };
      const pD = Mk(uD);
      return null === pD || Kk(uD) !== Kk(DD) ? {
        mode: UD,
        detail: xD,
        next: `${Hk}lookWrenchTurn`,
        nextState: null
      } : {
        mode: UD,
        detail: xD,
        next: `${Hk}lookWrenchNext`,
        nextState: `${Hk}lookWrenchState_${pD}`
      }
    }
    const Pk = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const lk = "Arc Caster",
      Ok = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Qk = (Object.values(Ok), "Jet Chestplate"),
      Xk = "Nova Jet Chestplate",
      wk = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Wk = Object.values(wk);

    function Ak(DD, JD, FD) {
      return Math.min(function(DD) {
        return dD() && jD(DD) >= 5 ? 20 : 10
      }(FD), Math.floor(function(DD, JD) {
        return Math.max(0, DD) + (dD() ? Math.max(0, JD) : 0)
      }(DD, JD) / 5))
    }

    function Ds(DD, JD, FD) {
      const kD = Ak(JD, FD, DD),
        sD = jD(DD),
        UD = (sD >= 3 ? 55 : sD >= 1 ? 50 : DD >= 8 ? 45 : 30) + kD,
        xD = Math.max(100 + kD, 2 * UD);
      return {
        arcDamage: UD,
        arcPierce: DD >= 7 ? 2 : 1,
        arcChain: DD >= 10,
        barrierMax: (sD >= 4 ? 100 : sD >= 2 ? 90 : DD >= 9 ? 80 : DD >= 6 ? 60 : 40) + 5 * kD,
        barrierRegenPerS: sD >= 5 ? 20 : DD >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * kD,
        novaShieldRegenPerS: 32,
        bladeDamage: xD,
        bladePunch: Math.round(.5 * xD),
        forgeRank: kD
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
    var ks = FD(42230),
      ss = FD(4184),
      Us = FD(4181),
      xs = FD(18),
      ds = FD(2088),
      us = FD(1324),
      ps = FD(1334),
      zs = FD(1319),
      ts = FD.n(zs);

    function es(DD) {
      return !0 === DD.field
    }
    const ys = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function hs(DD) {
      return ys.has(DD) ? `buildAFactory2Game:itemPlural_${(0,oD.Qd)(DD)}` : null
    }
    var rs = FD(1447),
      Gs = FD(1788),
      Bs = FD(2822),
      Ls = FD(2677),
      Ss = FD(1815),
      fs = FD(42227),
      ns = FD(22),
      qs = FD(42225),
      Is = FD(46533);
    const cs = "baf2QuestView",
      Cs = "baf2PlayerY",
      Zs = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Vs {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = DD, this.view = {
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
      set(DD, JD) {
        var FD, kD, sD, UD, xD, dD, uD, pD;
        const zD = JSON.stringify(DD.baf2QuestName) === JSON.stringify(this.view.name),
          jD = new Set(this.view.rows.filter((DD => DD.done)).map((DD => DD.id))),
          tD = new Set(this.view.rows.filter((DD => DD.justFinished)).map((DD => DD.id))),
          eD = DD.baf2QuestSide,
          yD = null !== eD && !0 === DD.baf2QuestSideFocus;
        let hD = !1,
          rD = 0;
        const GD = DD.baf2QuestSteps.map((DD => {
            const JD = Ms(DD, Zs.has(DD[0]) ? DD[0] : "" + rD++),
              FD = zD && JD.done && !jD.has(JD.id);
            return JD.justFinished = FD || zD && JD.done && tD.has(JD.id), hD ||= FD, JD
          })),
          BD = Ys(GD);
        BD >= 0 && !yD && (GD[BD].current = !0);
        const LD = !zD && null !== DD.baf2QuestName,
          SD = JSON.stringify(eD && [eD[0], eD[1]]),
          fD = SD === JSON.stringify(null !== (FD = null === (kD = this.view.side) || void 0 === kD ? void 0 : kD.name) && void 0 !== FD ? FD : null),
          nD = null !== eD && !this.sidesSeen.has(SD);
        nD && this.sidesSeen.add(SD), this.serverTutorial = null !== (sD = DD.baf2QuestTutorial) && void 0 !== sD ? sD : "on", (null !== (UD = DD.baf2QuestTutorialSeq) && void 0 !== UD ? UD : 0) >= this.pickSeq && this.endPick();
        const qD = !zD || !fD || DD.baf2QuestTier !== this.view.tier;
        this.view = {
          name: DD.baf2QuestName,
          rows: GD,
          reward: DD.baf2QuestReward,
          goal: DD.baf2QuestGoal,
          pulse: this.view.pulse + (hD || LD ? 1 : 0),
          itemNames: JD,
          side: eD && {
            name: [eD[0], eD[1]],
            row: {
              ...Ms(eD[2], "side"),
              current: yD
            },
            goal: null !== (xD = eD[3]) && void 0 !== xD ? xD : null
          },
          sideCameUpAt: nD ? Date.now() : this.view.sideCameUpAt,
          tier: DD.baf2QuestTier,
          core: DD.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (dD = DD.baf2QuestAlso) && void 0 !== dD ? dD : [],
          depth: null !== (uD = DD.baf2QuestDepth) && void 0 !== uD ? uD : null,
          tutorial: null !== (pD = this.pickedTutorial) && void 0 !== pD ? pD : this.serverTutorial,
          tutorialKnown: !0
        }, this.zj(), hD && this.scheduleClear(), qD && this.requestBook()
      }
      setTutorial(DD) {
        return this.endPick(), this.pickedTutorial = DD, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.zj()
        }), Is.d), this.view = {
          ...this.view,
          tutorial: DD
        }, this.zj(), this.pickSeq
      }
      onPlayerY(DD) {
        const JD = Math.floor(DD);
        JD !== this.playerY && (this.playerY = JD, this.view.depth && ns.h.zj(Cs, JD))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(DD) {
        this.view = {
          ...this.view,
          chapters: DD.baf2BookChapters
        }, this.zj()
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
            rows: this.view.rows.map((DD => DD.justFinished ? {
              ...DD,
              justFinished: !1
            } : DD))
          }, this.zj()
        }), 2400)
      }
      zj() {
        ns.h.zj(cs, this.view, !0)
      }
    }

    function bs(DD, JD) {
      return DD.sideCameUpAt > 0 && JD - DD.sideCameUpAt < 2400
    }

    function Ts(DD) {
      return (null === DD.name || is(DD)) && null === DD.side && null !== DD.chapters
    }

    function is(DD) {
      var JD;
      return "quest_forgeOngoing" === (null === (JD = DD.name) || void 0 === JD ? void 0 : JD[0])
    }

    function ms(DD) {
      return DD.filter((DD => !Zs.has(DD.key)))
    }

    function Ks(DD) {
      return DD.key.startsWith("stepCraft")
    }

    function Es(DD, JD) {
      const FD = new Set,
        kD = DD.side ? [...DD.rows, DD.side.row] : DD.rows;
      for (const UD of kD)
        if (!UD.done) {
          !UD.item || JD && !Ks(UD) || FD.add(UD.item);
          for (const [DD, JD, kD] of null !== (sD = UD.chips) && void 0 !== sD ? sD : []) {
            var sD;
            JD < kD && FD.add(DD)
          }
        } return FD
    }

    function Ys(DD) {
      const JD = DD.findIndex((DD => !DD.done && !DD.away));
      return JD >= 0 ? JD : DD.findIndex((DD => !DD.done))
    }

    function Ms(DD, JD) {
      let [FD, kD, sD, UD, xD, dD, uD, pD, zD, jD] = DD;
      return {
        id: JD,
        key: FD,
        params: kD,
        item: sD,
        amount: UD,
        total: xD,
        done: dD,
        chips: null !== uD && void 0 !== uD ? uD : null,
        current: !1,
        away: !0 === pD,
        madeFor: null !== zD && void 0 !== zD ? zD : [],
        also: null !== jD && void 0 !== jD ? jD : [],
        justFinished: !1
      }
    }
    const Ns = "baf2QuestItems",
      as = new Set;
    let Rs = new Set,
      Hs = null;

    function os(DD) {
      var JD;
      const FD = bD(DD.tutorial),
        kD = FD ? Es(DD, !0) : as;
      "inventory" === (null === (JD = us.d.topDialog()) || void 0 === JD ? void 0 : JD.menu) ? (Hs = null, (0, qs.u)(kD)) : Hs = kD;
      const sD = FD ? Es(DD, !1) : as;
      (0, fs.e)(sD, Rs) || (Rs = sD, ns.h.zj(Ns, Rs))
    }

    function gs() {
      const DD = ns.h.subscribe(cs, os),
        JD = ns.h.subscribe("appManagerUpdated|menuStack", (DD => {
          "inventory" === (0, ps.v)(DD) && (() => {
            if (Hs) {
              const DD = Hs;
              Hs = null, (0, qs.u)(DD)
            }
          })()
        }));
      return () => {
        ns.h.unsubscribe(DD), ns.h.unsubscribe(JD)
      }
    }

    function vs() {
      return (0, Ss.b)(Ns, (() => Rs))
    }
    var Ps = FD(66435);
    const ls = [{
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

    function Os(DD, JD) {
      return [`Deposit Seed (${DD})`, {
        item: XJ[`${DD} Deposit`],
        amount: JD
      }]
    }
    const Qs = Object.fromEntries([Os("Coal", 8), Os("Iron", 8), Os("Copper", 8), Os("Gold", 6), Os("Voltite", 4), Os("Uranium", 4)]),
      Xs = "Relay Coil",
      ws = new Map;

    function Ws(DD) {
      let JD = ws.get(DD);
      if (!JD) {
        const FD = Math.max(1, DD);
        JD = ls.filter((DD => {
          var JD;
          return FD >= DD.fromTier && FD <= (null !== (JD = DD.untilTier) && void 0 !== JD ? JD : 1 / 0)
        })).map((DD => DD.later && FD >= DD.later.tier ? {
          ...DD,
          weight: DD.later.weight
        } : DD)), ws.set(DD, JD)
      }
      return JD
    }

    function As(DD) {
      return Ws(DD).some((DD => {
        let {
          item: JD
        } = DD;
        return JD === Xs
      }))
    }

    function DU(DD) {
      return DD.startsWith("Deposit Seed (")
    }

    function JU(DD, JD) {
      const FD = Ws(DD);
      return JD ? FD.filter((DD => JD(DD.item))) : FD
    }

    function FU(DD) {
      return DD.reduce(((DD, JD) => DD + JD.weight), 0)
    }

    function kU(DD, JD) {
      const FD = JU(DD, JD),
        kD = FU(FD);
      return FD.map((DD => ({
        find: DD,
        chance: DD.weight / kD
      })))
    }
    const sU = 6e4,
      UU = new Intl.NumberFormat("en-US");

    function xU(DD, JD) {
      const FD = DD >= 10 ? Math.round(DD) : Math.round(10 * DD) / 10;
      return 0 === FD ? "0" : `${JD}${UU.format(FD)}`
    }

    function dU(DD) {
      return DD < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? UU.format(DD) : DD < 1e6 ? `${DD<1e5?Math.floor(DD/100)/10:Math.floor(DD/1e3)}k` : Math.floor(DD / 1e5) / 10 + "M"
    }

    function uU(DD) {
      return DD < 0 ? "\u2212" + -DD : String(DD)
    }

    function pU(DD, JD) {
      const FD = Math.max(1, Math.round(JD));
      if (FD < 60) return DD("buildAFactory2Game:durationSeconds", {
        seconds: String(FD)
      });
      const kD = Math.round(FD / 60);
      if (kD < 60) return DD("buildAFactory2Game:durationMinutes", {
        minutes: String(kD)
      });
      const sD = String(Math.floor(kD / 60));
      return kD % 60 === 0 ? DD("buildAFactory2Game:durationWholeHours", {
        hours: sD
      }) : DD("buildAFactory2Game:durationHours", {
        hours: sD,
        minutes: String(kD % 60)
      })
    }
    var zU = FD(66437),
      jU = FD(1349);

    function tU(DD, JD) {
      return null !== DD && DD > JD + 1
    }

    function eU(DD) {
      const JD = 100 * DD;
      return String(JD <= 0 || JD >= 1 ? Math.round(JD) : Math.max(.1, Math.round(10 * JD) / 10))
    }

    function yU(DD) {
      let {
        item: JD,
        amount: FD
      } = DD;
      return (0, jU.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, jU.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, jU.jsx)(Bs.c, {
            itemName: JD,
            amount: 0
          })
        }), FD > 1 && (0, jU.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", FD]
        })]
      })
    }

    function hU(DD) {
      let {
        label: JD,
        names: FD
      } = DD;
      const [sD, UD] = (0, kD.useState)(!1), xD = FD.join(" / ");
      return (0, jU.jsxs)(jU.Fragment, {
        children: [(0, jU.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: xD,
          "aria-expanded": sD,
          onClick: () => {
            UD(!sD)
          },
          children: JD
        }), sD && (0, jU.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: xD
        })]
      })
    }

    function rU(DD) {
      let {
        tier: JD
      } = DD;
      const {
        t: FD
      } = (0, rs.I)(), {
        key: kD,
        params: sD
      } = eD(JD, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), UD = FD(`buildAFactory2Game:${kD}`, sD);
      return (0, jU.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, jU.jsx)(Gs.e, {
          name: "lock"
        }), UD]
      })
    }
    const GU = (0, kD.createContext)(null);

    function BU() {
      const {
        t: DD
      } = (0, rs.I)(), JD = (0, kD.useContext)(GU);
      return (0, kD.useEffect)((() => null === JD || void 0 === JD ? void 0 : JD()), [JD]), (0, jU.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: DD("buildAFactory2Game:recipeForQuest"),
        "aria-label": DD("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function LU(DD) {
      let {
        title: JD,
        count: FD,
        children: sD,
        startOpen: UD = !0
      } = DD;
      const {
        t: xD
      } = (0, rs.I)(), [dD, uD] = (0, kD.useState)((() => UD && !(0, zU.e)())), [pD, zD] = (0, kD.useState)(0), jD = (0, kD.useCallback)((() => (zD((DD => DD + 1)), () => {
        zD((DD => DD - 1))
      })), []);
      return (0, jU.jsxs)("div", {
        className: ts()("Baf2Recipes", {
          Open: dD
        }),
        children: [(0, jU.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            uD(!dD)
          },
          "aria-expanded": dD,
          children: [xD("buildAFactory2Game:recipesToggle", {
            title: JD,
            count: String(FD)
          }), (0, jU.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: dD ? "\u25be" : "\u25b8"
          })]
        }), dD && (0, jU.jsxs)(GU.Provider, {
          value: jD,
          children: [(0, jU.jsx)("ul", {
            className: "Baf2RecipeList",
            children: sD
          }), pD > 0 && (0, jU.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, jU.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), xD("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const SU = "buildAFactory2Game:",
      fU = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const nU = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      qU = {
        "Uranium Grit": UD,
        "Raw Uranium": UD
      };

    function IU(DD) {
      var JD;
      return null !== (JD = qU[DD]) && void 0 !== JD ? JD : Math.max(kJ(DD), nU[DD] ? kJ(nU[DD]) : 1, function(DD) {
        const JD = sD.findIndex((JD => JD.cost.some((JD => JD.item === DD))));
        return JD > UD ? JD : 1
      }(DD))
    }

    function cU(DD, JD) {
      return CU(JD) ? IU(JD) : function(DD) {
        if (fU.has(DD)) return 1;
        const JD = sD.findIndex((JD => JD.newDeposits.some((JD => {
          let {
            block: FD
          } = JD;
          return FD === DD
        }))));
        return JD < 0 ? 1 : JD + 1
      }(DD)
    }

    function CU(DD) {
      return DD in qU || jD(IU(DD)) > 0
    }

    function ZU(DD, JD) {
      return RJ(DD, {
        coupled: !1,
        taught: null,
        atomic: dD() && JD >= 11
      }).recipes
    }

    function VU(DD, JD) {
      const FD = tD(DD, JD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jD(DD) > 0);
      return "open" === FD || "locked" === FD
    }

    function bU(DD, JD) {
      return DD.map(((DD, FD) => ({
        value: DD,
        idx: FD,
        tier: JD(DD)
      }))).sort(((DD, JD) => DD.tier - JD.tier || DD.idx - JD.idx)).map((DD => {
        let {
          value: JD
        } = DD;
        return JD
      }))
    }

    function TU(DD, JD, FD) {
      const kD = tD(DD, JD);
      if ("hidden" === kD || "open" === kD) return null;
      if ("teaser" === kD) return {
        tag: {
          translationKey: `${SU}${FD?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${SU}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const sD = eD(DD, {
          tier: FD ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        UD = eD(DD, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${SU}${sD.key}`,
          params: sD.params
        },
        reason: {
          translationKey: `${SU}${UD.key}`,
          params: UD.params
        }
      }
    }

    function iU(DD) {
      return !DU(DD)
    }

    function mU(DD) {
      let {
        seconds: JD
      } = DD;
      const {
        t: FD
      } = (0, rs.I)();
      return (0, jU.jsx)(LU, {
        title: FD("buildAFactory2Game:recipesCuts", {
          seconds: JD
        }),
        count: 1,
        children: (0, jU.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, jU.jsx)(yU, {
            item: "Maple Sapling",
            amount: 1
          }), (0, jU.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jU.jsx)(yU, {
            item: "Maple Log",
            amount: 1
          }), (0, jU.jsx)("span", {
            className: "Baf2RecipeName",
            children: FD("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function KU(DD) {
      let {
        fertilised: JD
      } = DD;
      const {
        t: FD
      } = (0, rs.I)();
      return (0, jU.jsxs)(LU, {
        title: FD("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, jU.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, jU.jsx)(yU, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, jU.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jU.jsx)(yU, {
            item: "Wheat",
            amount: 1
          }), (0, jU.jsx)(yU, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, jU.jsx)("span", {
            className: "Baf2RecipeName",
            children: FD("buildAFactory2Game:recipeField")
          })]
        }), (0, jU.jsxs)("li", {
          className: ts()("Baf2Recipe", {
            InUse: JD
          }),
          children: [(0, jU.jsx)(yU, {
            item: "Fertiliser",
            amount: 1
          }), (0, jU.jsx)("span", {
            className: "Baf2RecipeName",
            children: FD("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function EU(DD) {
      let {
        tier: JD,
        seconds: FD
      } = DD;
      const {
        t: kD
      } = (0, rs.I)(), sD = function(DD) {
        return DD >= 5 ? eJ : tJ
      }(JD);
      return (0, jU.jsx)(LU, {
        title: kD("buildAFactory2Game:recipesBringsUp", {
          seconds: FD
        }),
        count: sD.length,
        children: sD.map((DD => {
          let {
            item: JD,
            chance: FD
          } = DD;
          return (0, jU.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, jU.jsx)(yU, {
              item: JD,
              amount: 1
            }), (0, jU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ps.c)(kD, JD)
            }), (0, jU.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: kD("buildAFactory2Game:recipeChance", {
                percent: eU(FD)
              })
            })]
          }, JD)
        }))
      })
    }

    function YU(DD) {
      let {
        tier: JD,
        seconds: FD,
        noSeeds: kD
      } = DD;
      const {
        t: sD
      } = (0, rs.I)(), UD = vs(), xD = kU(JD, kD ? iU : void 0), dD = kD && kU(JD).length > xD.length, uD = As(JD);
      return (0, jU.jsxs)(LU, {
        title: sD("buildAFactory2Game:recipesRecycles", {
          seconds: FD
        }),
        count: xD.length,
        children: [xD.map((DD => {
          let {
            find: JD,
            chance: FD
          } = DD;
          return (0, jU.jsxs)("li", {
            className: "Baf2Recipe",
            children: [UD.has(JD.item) && (0, jU.jsx)(BU, {}), (0, jU.jsx)(yU, {
              item: JD.item,
              amount: JD.amount
            }), (0, jU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ps.c)(sD, JD.item)
            }), (0, jU.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: sD("buildAFactory2Game:recipeChance", {
                percent: eU(FD)
              })
            })]
          }, JD.item)
        })), dD && (0, jU.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jU.jsx)("span", {
            className: "Baf2RecipeName",
            children: sD("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), uD && (0, jU.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jU.jsx)("span", {
            className: "Baf2RecipeName",
            children: sD("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function MU(DD) {
      let {
        tier: JD,
        seconds: FD
      } = DD;
      const {
        t: kD
      } = (0, rs.I)(), sD = Object.entries(Qs).filter((DD => {
        let [, {
          item: FD
        }] = DD;
        return VU(IU(FD), JD, CU(FD))
      }));
      return (0, jU.jsx)(LU, {
        title: kD("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: FD
        }),
        count: sD.length,
        children: sD.map((DD => {
          let [JD, {
            item: FD,
            amount: sD
          }] = DD;
          return (0, jU.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, jU.jsx)(yU, {
              item: JD,
              amount: 1
            }), (0, jU.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jU.jsx)(yU, {
              item: FD,
              amount: sD
            }), (0, jU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ps.c)(kD, FD)
            })]
          }, JD)
        }))
      })
    }

    function NU(DD) {
      let {
        tier: JD,
        seconds: FD
      } = DD;
      const {
        t: kD
      } = (0, rs.I)(), sD = vs(), UD = bU(Object.entries(XJ).filter((DD => {
        let [FD, kD] = DD;
        return VU(cU(FD, kD), JD, CU(kD))
      })), (DD => {
        let [JD, FD] = DD;
        return cU(JD, FD)
      }));
      return (0, jU.jsx)(LU, {
        title: kD("buildAFactory2Game:recipesDigs", {
          seconds: FD
        }),
        count: UD.length,
        children: UD.map((DD => {
          let [FD, UD] = DD;
          const xD = cU(FD, UD),
            dD = xD > JD ? xD : null,
            uD = wJ[FD],
            pD = null === dD && sD.has(UD);
          return (0, jU.jsxs)("li", {
            className: ts()("Baf2Recipe", {
              Locked: null !== dD,
              Far: tU(dD, JD)
            }),
            children: [pD && (0, jU.jsx)(BU, {}), (0, jU.jsx)(yU, {
              item: FD,
              amount: 1
            }), (0, jU.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jU.jsx)(yU, {
              item: UD,
              amount: 1
            }), (0, jU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ps.c)(kD, UD)
            }), void 0 !== uD && (0, jU.jsx)("span", {
              className: "Baf2RecipeMore",
              children: kD("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / uD)
              })
            }), null !== dD && (0, jU.jsx)(rU, {
              tier: dD
            })]
          }, FD)
        }))
      })
    }

    function aU(DD) {
      var JD;
      let {
        def: FD,
        seconds: kD
      } = DD;
      const {
        t: sD
      } = (0, rs.I)();
      return (0, jU.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jU.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (JD = FD.fuels) && void 0 !== JD ? JD : []).map((DD => (0, jU.jsx)(yU, {
            item: DD,
            amount: 1
          }, DD))), (0, jU.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jU.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jU.jsx)(Gs.e, {
              name: "bolt"
            }), sD("buildAFactory2Game:recipePower", {
              power: sJ(FD.powerMade),
              seconds: kD
            })]
          })]
        })
      })
    }

    function RU(DD) {
      let {
        def: JD
      } = DD;
      const {
        t: FD
      } = (0, rs.I)();
      return (0, jU.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jU.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jU.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jU.jsx)(Gs.e, {
              name: "bolt"
            }), FD("buildAFactory2Game:recipeMixer", {
              cryo: xU((0, UJ.H)(JD, JD.cryoMade), "")
            })]
          })
        })
      })
    }

    function HU(DD) {
      let {
        def: JD
      } = DD;
      const {
        t: FD
      } = (0, rs.I)();
      return (0, jU.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jU.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jU.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jU.jsx)(Gs.e, {
              name: "bolt"
            }), FD("buildAFactory2Game:recipeCondenser", {
              power: xU((0, UJ.H)(JD, JD.powerPerOp), ""),
              water: xU((0, UJ.H)(JD, JD.fluidMade), "")
            })]
          })
        })
      })
    }

    function oU(DD) {
      let {
        kind: JD,
        def: FD,
        input: kD,
        tier: sD,
        noSeeds: UD = !1
      } = DD;
      const xD = String(FD.opMs / 1e3);
      return PJ(FD) ? (0, jU.jsx)(mU, {
        seconds: xD
      }) : FD.field ? (0, jU.jsx)(KU, {
        fertilised: null !== kD
      }) : FD.table ? (0, jU.jsx)(EU, {
        tier: sD,
        seconds: xD
      }) : FD.recycles ? (0, jU.jsxs)(jU.Fragment, {
        children: [(0, jU.jsx)(YU, {
          tier: sD,
          seconds: xD,
          noSeeds: UD
        }), (0, jU.jsx)(MU, {
          tier: sD,
          seconds: xD
        })]
      }) : vJ(FD) ? (0, jU.jsx)(NU, {
        tier: sD,
        seconds: xD
      }) : void 0 !== FD.fluidMade ? (0, jU.jsx)(HU, {
        def: FD
      }) : void 0 !== FD.cryoMade ? (0, jU.jsx)(RU, {
        def: FD
      }) : void 0 !== FD.powerMade ? (0, jU.jsx)(aU, {
        def: FD,
        seconds: xD
      }) : (0, jU.jsx)(gU, {
        kind: JD,
        input: kD,
        tier: sD,
        seconds: xD
      })
    }

    function gU(DD) {
      let {
        kind: JD,
        input: FD,
        tier: kD,
        seconds: sD
      } = DD;
      const {
        t: UD
      } = (0, rs.I)(), xD = vs(), dD = bU(function(DD) {
        const JD = new Map;
        for (const sD of DD) {
          var FD, kD;
          const DD = [sD.output, sD.outputAmount, sD.inputAmount, null === (FD = sD.bonus) || void 0 === FD ? void 0 : FD.item, null === (kD = sD.bonus) || void 0 === kD ? void 0 : kD.chance].join("|"),
            UD = JD.get(DD);
          UD ? UD.inputs.push(sD.input) : JD.set(DD, {
            inputs: [sD.input],
            inputAmount: sD.inputAmount,
            output: sD.output,
            outputAmount: sD.outputAmount,
            bonus: sD.bonus
          })
        }
        return [...JD.values()]
      }(ZU(JD, kD).filter(DF)), (DD => IU(DD.output))).filter((DD => VU(IU(DD.output), kD, CU(DD.output))));
      return (0, jU.jsx)(LU, {
        title: UD("buildAFactory2Game:recipesEach", {
          seconds: sD
        }),
        count: dD.length,
        children: dD.map((DD => {
          const JD = null !== FD && DD.inputs.includes(FD),
            sD = DD.inputs.length > 3 ? [JD ? FD : DD.inputs[0]] : DD.inputs,
            dD = IU(DD.output) > kD ? IU(DD.output) : null,
            uD = null === dD && xD.has(DD.output);
          return (0, jU.jsxs)("li", {
            className: ts()("Baf2Recipe", {
              InUse: JD,
              Locked: null !== dD,
              Far: tU(dD, kD)
            }),
            children: [uD && (0, jU.jsx)(BU, {}), sD.map(((JD, FD) => (0, jU.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [FD > 0 && (0, jU.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, jU.jsx)(yU, {
                item: JD,
                amount: DD.inputAmount
              })]
            }, JD))), sD.length < DD.inputs.length && (0, jU.jsx)(hU, {
              label: UD("buildAFactory2Game:recipeMore", {
                count: String(DD.inputs.length - sD.length)
              }),
              names: DD.inputs.filter((DD => !sD.includes(DD))).map((DD => (0, Ps.c)(UD, DD)))
            }), (0, jU.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jU.jsx)(yU, {
              item: DD.output,
              amount: DD.outputAmount
            }), (0, jU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ps.c)(UD, DD.output)
            }), DD.bonus && (0, jU.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [UD("buildAFactory2Game:recipeBonus", {
                percent: eU(DD.bonus.chance)
              }), (0, jU.jsx)(yU, {
                item: DD.bonus.item,
                amount: 1
              })]
            }), null !== dD && (0, jU.jsx)(rU, {
              tier: dD
            })]
          }, `${DD.output}|${DD.inputs[0]}`)
        }))
      })
    }

    function vU(DD) {
      let {
        taught: JD,
        tier: FD
      } = DD;
      const {
        t: kD
      } = (0, rs.I)(), sD = vs(), UD = bU(Object.values(NJ), (DD => DD.tier)).filter((DD => VU(DD.tier, FD)));
      return (0, jU.jsx)(LU, {
        title: kD("buildAFactory2Game:benchCanMake"),
        count: UD.length,
        startOpen: !1,
        children: UD.map((DD => {
          const UD = DD.tier > FD,
            xD = !UD && sD.has(DD.output);
          return (0, jU.jsxs)("li", {
            className: ts()("Baf2Recipe", {
              InUse: DD.output === JD,
              Locked: UD,
              Far: tU(UD ? DD.tier : null, FD)
            }),
            children: [xD && (0, jU.jsx)(BU, {}), (0, jU.jsx)(yU, {
              item: DD.output,
              amount: DD.outputAmount
            }), (0, jU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ps.c)(kD, DD.output)
            }), (0, jU.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), DD.inputs.map((DD => (0, jU.jsx)(yU, {
              item: DD.item,
              amount: DD.amount
            }, DD.item))), UD && (0, jU.jsx)(rU, {
              tier: DD.tier
            })]
          }, DD.output)
        }))
      })
    }
    var PU, lU, OU, QU, XU;
    const wU = qJ.Generator,
      WU = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      AU = 1e3 * (null !== (PU = wU.powerMade) && void 0 !== PU ? PU : 0) / wU.opMs,
      Dx = Math.min(...(null !== (lU = wU.fuels) && void 0 !== lU ? lU : []).map((DD => QJ[DD]))) / 1e3,
      Jx = qJ["Volt Engine"],
      Fx = 1e3 * (null !== (OU = Jx.powerMade) && void 0 !== OU ? OU : 0) / Jx.opMs,
      kx = QJ[null !== (QU = null === (XU = Jx.fuels) || void 0 === XU ? void 0 : XU[0]) && void 0 !== QU ? QU : ""] / 1e3;

    function sx(DD) {
      let {
        item: JD,
        label: FD,
        value: kD,
        note: sD,
        dim: UD
      } = DD;
      return (0, jU.jsxs)("li", {
        className: ts()("Baf2PowerRow", {
          Dim: UD
        }),
        children: [(0, jU.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, jU.jsx)(Bs.c, {
            itemName: JD,
            amount: 0
          })
        }), (0, jU.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, jU.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: FD
          }), sD && (0, jU.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: sD
          })]
        }), (0, jU.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: kD
        })]
      })
    }

    function Ux(DD, JD, FD, kD) {
      var sD;
      const UD = void 0 === kD ? qJ[DD] : function(DD, JD) {
          if (null === JD) return DD;
          let FD = DJ.get(JD);
          return FD || (FD = {
            ...DD,
            powerPerOp: AD(DD, JD),
            farmMob: JD
          }, DJ.set(JD, FD)), FD
        }(qJ[DD], kD),
        xD = JD && UD.couplable ? iJ(UD, FD) : UD;
      return 1e3 * (null !== (sD = xD.powerPerOp) && void 0 !== sD ? sD : 0) / xD.opMs
    }

    function xx(DD) {
      var JD, FD, kD, sD, UD, xD, dD, uD;
      let {
        message: pD
      } = DD;
      const {
        t: zD
      } = (0, rs.I)(), jD = (DD, JD) => zD("buildAFactory2Game:powerPerSecond", {
        rate: xU(DD, JD)
      }), [tD, eD] = pD.baf2PowerGenerators, yD = pD.baf2PowerGeneratorFuel, hD = pD.baf2PowerSunPanels, rD = null !== (JD = pD.baf2PowerSunShare) && void 0 !== JD ? JD : 1, GD = pD.baf2PowerVaults, BD = pD.baf2PowerUsers, [LD, SD] = null !== (FD = pD.baf2PowerEngines) && void 0 !== FD ? FD : [0, 0], fD = null !== (kD = pD.baf2PowerEngineCells) && void 0 !== kD ? kD : 0, nD = null !== (sD = pD.baf2PowerPads) && void 0 !== sD ? sD : 0, qD = null !== (UD = pD.baf2PowerCharge) && void 0 !== UD ? UD : 0, [ID, cD] = null !== (xD = pD.baf2PowerReactors) && void 0 !== xD ? xD : [0, 0], [CD, ZD] = null !== (dD = pD.baf2PowerBatteries) && void 0 !== dD ? dD : [0, 0];
      let VD = zD("buildAFactory2Game:powerEngineCells", {
        amount: String(fD)
      });
      fD > 0 && SD > 0 && (VD = zD("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(fD),
        time: pU(zD, fD * kx / SD)
      }));
      let bD = zD("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(yD)
      });
      yD > 0 && eD > 0 && (bD = zD("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(yD),
        time: pU(zD, yD * Dx / eD)
      }));
      const TD = tD + LD + hD + ID;
      return (0, jU.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, jU.jsxs)("section", {
          children: [(0, jU.jsxs)("h3", {
            children: [zD("buildAFactory2Game:powerMaking"), (0, jU.jsx)("span", {
              children: jD(pD.baf2PowerMadePerS, "+")
            })]
          }), (0, jU.jsxs)("ul", {
            children: [0 === TD && (0, jU.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: zD("buildAFactory2Game:powerNoMakers")
            }), tD > 0 && (0, jU.jsx)(sx, {
              item: "Generator",
              label: `${(0,Ps.c)(zD,"Generator")} \xd7${tD}`,
              note: `${zD("buildAFactory2Game:powerRunning",{amount:String(eD)})} \xb7 ${bD}`,
              value: jD(eD * AU, "+"),
              dim: 0 === eD
            }), LD > 0 && (0, jU.jsx)(sx, {
              item: "Volt Engine",
              label: `${(0,Ps.c)(zD,"Volt Engine")} \xd7${LD}`,
              note: `${zD("buildAFactory2Game:powerRunning",{amount:String(SD)})} \xb7 ${VD}`,
              value: jD(SD * Fx, "+"),
              dim: 0 === SD
            }), hD > 0 && (0, jU.jsx)(sx, {
              item: "Solar Panel",
              label: `${(0,Ps.c)(zD,"Solar Panel")} \xd7${hD}`,
              note: zD(rD < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: jD(4 * hD * rD, "+")
            }), ID > 0 && (0, jU.jsx)(sx, {
              item: "Reactor Frame",
              label: `${zD("buildAFactory2Game:powerReactors")} \xd7${ID}`,
              note: zD("buildAFactory2Game:powerRunning", {
                amount: String(cD)
              }),
              value: jD(null !== (uD = pD.baf2PowerReactorPerS) && void 0 !== uD ? uD : 0, "+"),
              dim: 0 === cD
            })]
          })]
        }), (0, jU.jsxs)("section", {
          children: [(0, jU.jsxs)("h3", {
            children: [zD("buildAFactory2Game:powerStorage"), (0, jU.jsx)("span", {
              children: sJ(pD.baf2PowerCap)
            })]
          }), (GD > 0 || CD > 0) && (0, jU.jsxs)("ul", {
            children: [GD > 0 && (0, jU.jsx)(sx, {
              item: "Charge Vault",
              label: `${(0,Ps.c)(zD,"Charge Vault")} \xd7${GD}`,
              value: `+${sJ(8e3*GD)}`
            }), CD > 0 && (0, jU.jsx)(sx, {
              item: "Battery Cell",
              label: `${zD("buildAFactory2Game:powerBatteries")} \xd7${CD}`,
              value: `+${sJ(ZD)}`
            })]
          })]
        }), (0, jU.jsxs)("section", {
          children: [(0, jU.jsxs)("h3", {
            children: [zD("buildAFactory2Game:powerUsing"), (0, jU.jsx)("span", {
              children: jD(pD.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, jU.jsxs)("ul", {
            children: [0 === BD.length && 0 === nD && 0 === qD && (0, jU.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: zD("buildAFactory2Game:powerNoUsers")
            }), BD.map((DD => {
              let [JD, FD, kD, sD, UD = 1, xD] = DD, dD = FD ? zD(WU[UD - 1], {
                name: (0, Ps.c)(zD, JD)
              }) : (0, Ps.c)(zD, JD);
              return void 0 !== xD && (dD = zD("buildAFactory2Game:powerFarmName", {
                name: dD,
                mob: zD(XD(xD))
              })), (0, jU.jsx)(sx, {
                item: JD,
                label: `${dD} \xd7${kD}`,
                note: zD("buildAFactory2Game:powerRunning", {
                  amount: String(sD)
                }),
                value: sD > 0 ? jD(sD * Ux(JD, FD, UD, xD), "\u2212") : zD("buildAFactory2Game:powerIdle"),
                dim: 0 === sD
              }, `${JD}|${FD}|${UD}|${xD}`)
            })), nD > 0 && (0, jU.jsx)(sx, {
              item: "Charging Pad",
              label: `${(0,Ps.c)(zD,"Charging Pad")} \xd7${nD}`,
              value: zD("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), qD > 0 && (0, jU.jsx)(sx, {
              item: "Homestead Core",
              label: zD("buildAFactory2Game:powerCharge"),
              value: jD(qD, "\u2212")
            }), pD.baf2PowerStarved > 0 && (0, jU.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, jU.jsx)(Gs.e, {
                name: "triangle-exclamation"
              }), zD("buildAFactory2Game:powerStarved", {
                amount: String(pD.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var dx = FD(6738),
      ux = FD(1862),
      px = FD(41707);
    class zx extends px.c {}

    function jx(DD, JD) {
      const FD = () => {
          const FD = DD.get();
          if (!FD || !JD) return FD;
          const [kD, sD, UD] = FD.baf2PowerAt;
          return kD === JD[0] && sD === JD[1] && UD === JD[2] ? FD : null
        },
        [sD, UD] = (0, kD.useState)(FD);
      return (0, kD.useEffect)((() => (UD(FD()), DD.subscribe((() => {
        UD(FD())
      })))), [DD, ...null !== JD && void 0 !== JD ? JD : []]), sD
    }

    function tx(DD) {
      return {
        stored: DD.baf2PowerStored,
        cap: DD.baf2PowerCap,
        madePerS: DD.baf2PowerMadePerS,
        usedPerS: DD.baf2PowerUsedPerS
      }
    }

    function ex(DD) {
      let {
        stored: JD,
        cap: FD
      } = DD;
      return (0, jU.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, jU.jsx)("div", {
          style: {
            width: `${Math.min(100,100*JD/Math.max(1,FD))}%`
          }
        })
      })
    }

    function yx(DD) {
      let {
        figures: JD,
        labelled: FD = !1
      } = DD;
      const {
        t: kD
      } = (0, rs.I)(), sD = JD.madePerS - JD.usedPerS, {
        text: UD,
        draining: xD
      } = function(DD, JD) {
        let {
          stored: FD,
          cap: kD,
          madePerS: sD,
          usedPerS: UD
        } = JD;
        const xD = sD - UD;
        return FD >= kD ? {
          text: DD("buildAFactory2Game:powerFull"),
          draining: !1
        } : xD > .05 ? {
          text: DD("buildAFactory2Game:powerFullIn", {
            time: pU(DD, (kD - FD) / xD)
          }),
          draining: !1
        } : xD < -.05 ? {
          text: DD("buildAFactory2Game:powerEmptyIn", {
            time: pU(DD, FD / -xD)
          }),
          draining: !0
        } : {
          text: DD("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(kD, JD);
      return (0, jU.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, jU.jsx)(ex, {
          stored: JD.stored,
          cap: JD.cap
        }), (0, jU.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, jU.jsx)("span", {
            children: kD(FD ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: sJ(JD.stored),
              cap: sJ(JD.cap)
            })
          }), (0, jU.jsxs)("span", {
            className: ts()("Baf2PowerNet", {
              Draining: xD
            }),
            children: [kD("buildAFactory2Game:powerPerSecond", {
              rate: xU(Math.abs(sD), sD < 0 ? "\u2212" : "+")
            }), " \xb7 ", UD]
          })]
        })]
      })
    }

    function hx(DD) {
      let {
        stored: JD,
        cap: FD,
        rates: kD
      } = DD;
      const {
        t: sD
      } = (0, rs.I)();
      return kD ? (0, jU.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, jU.jsx)(yx, {
          figures: {
            stored: JD,
            cap: FD,
            madePerS: kD[0],
            usedPerS: kD[1]
          },
          labelled: !0
        })
      }) : (0, jU.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, jU.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, jU.jsx)(ex, {
            stored: JD,
            cap: FD
          }), (0, jU.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, jU.jsx)("span", {
              children: sD("buildAFactory2Game:powerStoredLabelled", {
                stored: sJ(JD),
                cap: sJ(FD)
              })
            })
          })]
        })
      })
    }

    function rx(DD) {
      let {
        store: JD,
        close: FD
      } = DD;
      const {
        t: kD
      } = (0, rs.I)(), sD = jx(JD);
      return (0, jU.jsx)(dx.d, {
        close: FD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jU.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, jU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jU.jsxs)("div", {
              children: [(0, jU.jsx)("h2", {
                id: "baf2PowerTitle",
                children: kD("buildAFactory2Game:powerTitle")
              }), (0, jU.jsx)("p", {
                children: kD("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, jU.jsx)(ux.m, {
              onClick: FD
            })]
          }), sD && (0, jU.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, jU.jsx)(yx, {
              figures: tx(sD)
            }), (0, jU.jsx)(xx, {
              message: sD
            })]
          })]
        })
      })
    }

    function Gx(DD) {
      var JD;
      let {
        kind: FD,
        def: sD,
        Ys: UD,
        power: xD,
        stored: dD,
        cap: uD
      } = DD;
      const {
        t: pD
      } = (0, rs.I)(), zD = jx(xD, UD), [jD, tD] = (0, kD.useState)(!1);
      return (0, jU.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, jU.jsx)(oU, {
          kind: FD,
          def: sD,
          input: null,
          tier: null !== (JD = null === zD || void 0 === zD ? void 0 : zD.baf2PowerTier) && void 0 !== JD ? JD : 1
        }), (0, jU.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: pD("buildAFactory2Game:powerTitle")
        }), zD && (0, jU.jsx)(yx, {
          figures: tx(zD)
        }), !zD && (0, jU.jsx)(hx, {
          stored: dD,
          cap: uD,
          rates: null
        }), zD && (0, jU.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            tD(!jD)
          },
          "aria-expanded": jD,
          children: pD(jD ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), zD && jD && (0, jU.jsx)(xx, {
          message: zD
        })]
      })
    }
    class Bx {
      constructor(DD) {
        this.sendMessageToServer = DD, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(DD, JD) {
        this.sendMessageToServer(DD, JD)
      }
      sendIslandEdit(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = FD, this.send(DD, JD), this.islandEdits.count
      }
      syncIslandEdits(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: FD
        } = this, kD = JD - FD.lastAtMs < Is.d;
        FD.count = kD ? Math.max(FD.count, DD) : DD
      }
    }
    const Lx = (0, kD.createContext)(null);

    function Sx() {
      const DD = (0, kD.useContext)(Lx);
      if (!DD) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return DD
    }

    function fx(DD, JD) {
      return null !== JD && void 0 !== JD ? JD : 1 === DD
    }

    function nx(DD, JD) {
      return DD.every((DD => {
        var FD;
        let [kD, , sD] = DD;
        return !fx(sD, null === (FD = JD.get(kD)) || void 0 === FD ? void 0 : FD.ej)
      }))
    }

    function qx(DD, JD, FD) {
      if (0 === DD.size) return DD;
      const kD = new Map(DD);
      for (const [sD, UD] of DD) {
        const DD = JD.find((DD => {
          let [JD] = DD;
          return JD === sD
        }));
        (!DD || UD.ej === (1 === DD[2]) || UD.atMs < FD) && kD.delete(sD)
      }
      return kD
    }

    function Ix(DD) {
      var JD;
      let {
        Ys: FD,
        input: sD,
        drops: UD,
        seconds: xD
      } = DD;
      const {
        t: dD
      } = (0, rs.I)(), uD = Sx(), [pD, zD] = (0, kD.useState)(new Map);
      (0, kD.useEffect)((() => {
        UD && zD((DD => qx(DD, UD, Date.now() - Is.d)))
      }), [UD]), (0, kD.useEffect)((() => {
        const DD = function(DD, JD) {
          let FD = null;
          for (const {
              atMs: kD
            }
            of DD.values()) FD = null === FD ? kD : Math.min(FD, kD);
          return null === FD ? null : FD + JD
        }(pD, Is.d);
        if (null === DD || !UD) return;
        const JD = setTimeout((() => {
          zD((DD => qx(DD, UD, Date.now() - Is.d)))
        }), Math.max(0, DD - Date.now()) + 1);
        return () => {
          clearTimeout(JD)
        }
      }), [pD, UD]);
      const jD = wD(sD),
        tD = null !== jD && null !== UD && nx(UD, pD),
        eD = function(DD, JD, FD) {
          return null === DD || null === JD || nx(JD, FD) ? 0 : lD[vD[DD]]
        }(jD, UD, pD);
      return (0, jU.jsxs)(LU, {
        title: dD("buildAFactory2Game:farmDropsTitle", {
          seconds: xD
        }),
        count: null !== (JD = null === UD || void 0 === UD ? void 0 : UD.length) && void 0 !== JD ? JD : 0,
        children: [eD > 0 && (0, jU.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: dD("buildAFactory2Game:farmDropsPower", {
            power: String(eD)
          })
        }), (null === jD || !UD) && (0, jU.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: dD("buildAFactory2Game:farmDropsEmpty")
        }), tD && (0, jU.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: dD("buildAFactory2Game:farmDropsAllVoided")
        }), null !== jD && (null === UD || void 0 === UD ? void 0 : UD.map((DD => {
          var JD;
          let [kD, sD, UD] = DD;
          const xD = sD < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            jD = fx(UD, null === (JD = pD.get(kD)) || void 0 === JD ? void 0 : JD.ej);
          return (0, jU.jsxs)("li", {
            className: ts()("Baf2Recipe Baf2FarmDrop", {
              Voided: !jD
            }),
            children: [(0, jU.jsx)(yU, {
              item: kD,
              amount: 1
            }), (0, jU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ps.c)(dD, kD)
            }), (0, jU.jsx)("span", {
              className: "Baf2FarmRate",
              children: dD(xD, {
                amount: String(sD)
              })
            }), (0, jU.jsx)("button", {
              type: "button",
              className: ts()("Baf2FarmToggle SmallTextBold", {
                Kept: jD
              }),
              "aria-pressed": jD,
              onClick: () => {
                zD(new Map(pD).set(kD, {
                  ej: !jD,
                  atMs: Date.now()
                })), uD.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [FD[0], FD[1], FD[2]],
                  baf2FarmVoidItem: kD
                })
              },
              children: dD(jD ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, kD)
        })))]
      })
    }
    var cx;
    const Cx = String(null !== (cx = qJ.Synthesizer.waterPerOp) && void 0 !== cx ? cx : 0);

    function Zx(DD) {
      let {
        Ys: JD,
        taught: FD
      } = DD;
      const {
        t: sD
      } = (0, rs.I)(), UD = Sx(), [xD, dD] = (0, kD.useState)(null);
      (0, kD.useEffect)((() => {
        null !== xD && FD === xD && dD(null)
      }), [xD, FD]);
      const uD = null !== xD && void 0 !== xD ? xD : FD;
      let pD = sD("buildAFactory2Game:synthPick");
      return null !== uD && (pD = sD("buildAFactory2Game:synthGrows", {
        name: (0, Ps.c)(sD, uD),
        input: (0, Ps.c)(sD, yJ),
        water: Cx
      })), (0, jU.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, jU.jsx)("div", {
          className: ts()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === uD
          }),
          children: pD
        }), (0, jU.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: hJ.map(((DD, FD) => {
            const kD = (0, Ps.c)(sD, DD),
              xD = DD === uD;
            return (0, jU.jsx)("li", {
              children: (0, jU.jsx)("button", {
                type: "button",
                className: ts()("Baf2SynthTile", {
                  Selected: xD
                }),
                title: kD,
                "aria-label": kD,
                "aria-pressed": xD,
                onClick: () => {
                  xD || (dD(DD), UD.send("baf2Synth", {
                    baf2SynthAt: [JD[0], JD[1], JD[2]],
                    baf2SynthChoice: FD
                  }))
                },
                children: (0, jU.jsx)(Bs.c, {
                  itemName: DD,
                  amount: 0
                })
              })
            }, DD)
          }))
        })]
      })
    }
    const Vx = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function bx(DD) {
      let {
        kind: JD,
        tier: FD,
        coupled: kD,
        level: sD,
        slot: UD
      } = DD;
      const {
        t: xD
      } = (0, rs.I)(), uD = kJ(cJ);
      if (!kD && null !== FD && FD < uD) return (0, jU.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, jU.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, jU.jsx)(Gs.e, {
            name: "lock"
          })
        }), (0, jU.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: xD("buildAFactory2Game:upgradeLocked")
        }), (0, jU.jsx)("span", {
          className: "Baf2TierTag",
          children: xD("buildAFactory2Game:tierTag", {
            tier: String(uD)
          })
        })]
      });
      const pD = function(DD, JD) {
          if (dD() && "Crusher" !== DD && null !== JD) {
            if (Tx(ZJ, JD)) return {
              item: ZJ,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (Tx(CJ, JD)) return {
              item: CJ,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: cJ,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(JD, FD),
        zD = xD(kD ? Vx[sD - 1] : pD.emptyKey),
        jD = null !== FD ? function(DD, JD, FD, kD) {
          if (!dD() || !FD || "Crusher" === DD || JD < 10) return null;
          const sD = kJ(ZJ);
          if (kD < 3 && sD > 1 && (2 === kD || JD >= sD)) return {
            tier: sD,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const UD = kJ(CJ);
          if (1 === kD && UD > 1) return {
            tier: UD,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(JD, FD, kD, sD) : null;
      return (0, jU.jsxs)("div", {
        className: ts()("Baf2UpgradeSocket", {
          Fitted: kD
        }),
        children: [(0, jU.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [kD && UD, !kD && (0, jU.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, jU.jsx)(Bs.c, {
              itemName: pD.item,
              amount: 0
            })
          })]
        }), (0, jU.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, jU.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: xD("buildAFactory2Game:upgradeTitle")
          }), (0, jU.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: zD
          }), kD && sD >= 2 && "Crusher" === JD && (0, jU.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: xD("buildAFactory2Game:couplerCrusherHint")
          }), jD && null !== FD && FD < jD.tier && (0, jU.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, jU.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, jU.jsx)(Gs.e, {
                name: "lock"
              })
            }), xD(jD.lockedKey), (0, jU.jsx)("span", {
              className: "Baf2TierTag",
              children: xD("buildAFactory2Game:tierTag", {
                tier: String(jD.tier)
              })
            })]
          }), jD && null !== FD && FD >= jD.tier && (0, jU.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: xD(jD.nextKey)
          })]
        })]
      })
    }

    function Tx(DD, JD) {
      const FD = kJ(DD);
      return FD > 1 && JD >= FD
    }
    var ix = FD(42738);
    const mx = (0, UJ.H)(qJ.Condenser, qJ.Condenser.fluidMade),
      Kx = .05;
    class Ex extends px.c {}

    function Yx(DD) {
      return xU(DD, "")
    }

    function Mx(DD, JD, FD) {
      return DD(JD ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: FD
      })
    }

    function Nx(DD, JD, FD, kD) {
      return FD <= Kx && kD <= Kx ? null : kD <= Kx || FD <= Kx ? Mx(DD, JD, kD <= Kx ? xU(FD, "+") : xU(kD, "\u2212")) : DD(JD ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: Yx(FD),
        used: Yx(kD)
      })
    }

    function ax(DD, JD) {
      return Math.min(100, 100 * DD / Math.max(1, JD))
    }

    function Rx(DD) {
      let {
        stored: JD,
        cap: FD,
        netPerS: kD,
        rates: sD,
        cryo: UD
      } = DD;
      const {
        t: xD
      } = (0, rs.I)(), dD = function(DD, JD, FD, kD) {
        return FD <= 0 ? DD("buildAFactory2Game:waterNoStorage") : JD >= FD ? DD("buildAFactory2Game:powerFull") : kD > Kx ? DD("buildAFactory2Game:powerFullIn", {
          time: pU(DD, (FD - JD) / kD)
        }) : kD < -.05 ? JD <= 0 ? DD("buildAFactory2Game:waterEmpty") : DD("buildAFactory2Game:powerEmptyIn", {
          time: pU(DD, JD / -kD)
        }) : DD("buildAFactory2Game:powerSteady")
      }(xD, JD, FD, kD), uD = FD > 0 && JD < FD && Math.abs(kD) <= Kx, pD = xD(UD ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), zD = null !== sD ? `${sD} \xb7 ${dD}` : uD ? pD : `${pD} \xb7 ${dD}`;
      return (0, jU.jsxs)(jU.Fragment, {
        children: [(0, jU.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, jU.jsx)("div", {
            style: {
              width: `${ax(JD,FD)}%`
            }
          })
        }), (0, jU.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, jU.jsx)("span", {
            children: FD > 0 && xD("buildAFactory2Game:powerStored", {
              stored: (0, UJ.R)(JD),
              cap: (0, UJ.R)(FD)
            })
          }), (0, jU.jsx)("span", {
            className: ts()("Baf2WaterNet", {
              Draining: kD < -.05
            }),
            children: zD
          })]
        })]
      })
    }

    function Hx(DD) {
      let {
        water: JD,
        at: FD,
        side: kD = null
      } = DD;
      const {
        t: sD
      } = (0, rs.I)(), UD = Sx(), [xD, dD, uD] = JD;
      return (0, jU.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, jU.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, jU.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: sD(null === kD ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${kD}`)
          }), (0, jU.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              UD.send(UJ.B, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [FD[0], FD[1], FD[2]],
                baf2WaterOpenCryo: "cryoOut" === kD
              })
            },
            children: sD("buildAFactory2Game:waterDetails")
          })]
        }), (0, jU.jsx)(Rx, {
          stored: xD,
          cap: dD,
          netPerS: uD,
          rates: Mx(sD, "cryoOut" === kD, xU(Math.abs(uD), uD < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === kD
        })]
      })
    }

    function ox(DD, JD) {
      var FD, kD, sD;
      const UD = !0 === JD.baf2WaterCryo,
        xD = null !== (FD = null === (kD = JD.baf2WaterMakers.find((DD => DD[0] === (UD ? UJ.b : "Condenser")))) || void 0 === kD ? void 0 : kD[1]) && void 0 !== FD ? FD : 0,
        dD = [],
        uD = (JD, FD, kD) => {
          JD > 0 && dD.push(DD(1 === JD ? FD : kD, {
            count: String(JD)
          }))
        };
      return UD ? uD(xD, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : uD(xD, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), uD(null !== (sD = JD.baf2WaterPipes) && void 0 !== sD ? sD : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), uD(JD.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), dD.join(" \xb7 ")
    }

    function gx(DD, JD) {
      if (!0 === JD.baf2WaterCryo) return function(DD, JD) {
        const FD = qJ[UJ.b];
        switch (JD.baf2WaterThis) {
          case "pipe":
            return {
              text: DD("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: DD("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: DD("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: DD("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: DD("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: DD("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: DD("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var kD;
            const [sD, UD] = null !== (kD = JD.baf2WaterThisRates) && void 0 !== kD ? kD : [(0, UJ.H)(FD, FD.cryoMade), (0, UJ.H)(FD, FD.powerPerOp)];
            return !0 === JD.baf2WaterDriven ? {
              text: DD("buildAFactory2Game:cryoThisMixerDriven", {
                rate: Yx(sD)
              }),
              bad: !1
            } : {
              text: DD("buildAFactory2Game:cryoThisMixer", {
                rate: Yx(sD),
                power: Yx(UD)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: DD("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(DD, JD);
      const FD = !0 === JD.baf2WaterDriven,
        kD = qJ.Condenser;
      switch (JD.baf2WaterThis) {
        case "pipe":
          return {
            text: DD("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: DD("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: DD("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: DD("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: DD("buildAFactory2Game:waterThisTank", {
              tank: (0, UJ.R)(UJ.u),
              cap: (0, UJ.R)(JD.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var sD;
          const [UD, xD] = null !== (sD = JD.baf2WaterThisRates) && void 0 !== sD ? sD : [mx, (0, UJ.H)(kD, kD.powerPerOp)];
          return FD ? {
            text: DD("buildAFactory2Game:waterThisCondenserDriven", {
              rate: Yx(UD)
            }),
            bad: !1
          } : {
            text: DD("buildAFactory2Game:waterThisCondenser", {
              rate: Yx(UD),
              power: Yx(xD)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: DD("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function vx(DD, JD) {
      const FD = JD.baf2WaterMakers.some((DD => !0 === DD[5]));
      if (!0 === JD.baf2WaterCryo) {
        const kD = JD.baf2WaterUsedPerS - JD.baf2WaterMadePerS,
          sD = FD || kD <= Kx ? 0 : (0, UJ.F)(kD);
        return 0 === sD ? null : sD > 1 ? DD("buildAFactory2Game:cryoNextMixers", {
          mixers: String(sD)
        }) : DD("buildAFactory2Game:cryoNextOne")
      }
      const kD = FD ? null : function(DD, JD) {
        const FD = JD - DD;
        return FD <= Kx ? null : Math.ceil(FD / mx)
      }(JD.baf2WaterMadePerS, JD.baf2WaterUsedPerS);
      return null === kD ? null : kD > 1 ? DD("buildAFactory2Game:waterNextCondensers", {
        condensers: String(kD)
      }) : DD("buildAFactory2Game:waterNextOne")
    }

    function Px(DD) {
      let {
        item: JD,
        label: FD,
        note: kD,
        value: sD,
        dim: UD,
        bad: xD
      } = DD;
      return (0, jU.jsxs)("li", {
        className: ts()("Baf2WaterRow", {
          Dim: UD,
          Bad: xD
        }),
        children: [(0, jU.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, jU.jsx)(Bs.c, {
            itemName: JD,
            amount: 0
          })
        }), (0, jU.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, jU.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: FD
          }), kD && (0, jU.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: kD
          })]
        }), (0, jU.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: sD
        })]
      })
    }

    function lx(DD) {
      return ix.l[DD] ? DD : "Reactor Port"
    }

    function Ox(DD) {
      let {
        message: JD
      } = DD;
      const {
        t: FD
      } = (0, rs.I)(), kD = !0 === JD.baf2WaterCryo, sD = (DD, JD) => Mx(FD, kD, xU(DD, JD));
      return (0, jU.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, jU.jsxs)("section", {
          children: [(0, jU.jsxs)("h3", {
            children: [FD("buildAFactory2Game:waterMakes"), (0, jU.jsx)("span", {
              children: sD(JD.baf2WaterMadePerS, "+")
            })]
          }), (0, jU.jsxs)("ul", {
            children: [0 === JD.baf2WaterMakers.length && (0, jU.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: FD(kD ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), JD.baf2WaterMakers.map((DD => {
              let [JD, kD, UD, xD, dD, uD] = DD;
              const pD = FD("buildAFactory2Game:powerRunning", {
                amount: String(UD)
              });
              let zD = dD > 0 ? FD("buildAFactory2Game:waterMakerPower", {
                running: pD,
                power: Yx(dD)
              }) : pD;
              return uD && (zD = FD(0 === UD && xD <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, jU.jsx)(Px, {
                item: JD,
                label: `${(0,Ps.c)(FD,JD)} \xd7${kD}`,
                note: zD,
                value: UD > 0 || uD && xD > 0 ? sD(xD, "+") : FD("buildAFactory2Game:powerIdle"),
                dim: 0 === UD && !uD,
                bad: uD
              }, JD)
            }))]
          })]
        }), (0, jU.jsxs)("section", {
          children: [(0, jU.jsxs)("h3", {
            children: [FD("buildAFactory2Game:waterUses"), (0, jU.jsx)("span", {
              children: sD(JD.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, jU.jsxs)("ul", {
            children: [0 === JD.baf2WaterUsers.length && (0, jU.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: FD(kD ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), JD.baf2WaterUsers.map((DD => {
              let [JD, kD, UD, xD] = DD;
              const dD = ix.l[JD] ? (0, Ps.c)(FD, JD) : JD;
              return (0, jU.jsx)(Px, {
                item: lx(JD),
                label: kD > 1 ? `${dD} \xd7${kD}` : dD,
                note: xD ? FD("buildAFactory2Game:waterPortFirst") : void 0,
                value: UD > 0 ? sD(UD, "\u2212") : FD("buildAFactory2Game:powerIdle"),
                dim: 0 === UD
              }, JD)
            }))]
          })]
        })]
      })
    }

    function Qx(DD) {
      var JD, FD, kD, sD, UD;
      let {
        store: xD,
        close: dD
      } = DD;
      const {
        t: uD
      } = (0, rs.I)(), pD = (0, px.e)(xD), zD = null !== (JD = null === pD || void 0 === pD ? void 0 : pD.baf2WaterStored) && void 0 !== JD ? JD : 0, jD = null !== (FD = null === pD || void 0 === pD ? void 0 : pD.baf2WaterCap) && void 0 !== FD ? FD : 0, tD = null !== (kD = null === pD || void 0 === pD ? void 0 : pD.baf2WaterMadePerS) && void 0 !== kD ? kD : 0, eD = null !== (sD = null === pD || void 0 === pD ? void 0 : pD.baf2WaterUsedPerS) && void 0 !== sD ? sD : 0, yD = null !== (UD = null === pD || void 0 === pD ? void 0 : pD.baf2WaterNetPerS) && void 0 !== UD ? UD : tD - eD, hD = pD && gx(uD, pD), rD = pD && vx(uD, pD), GD = !0 === (null === pD || void 0 === pD ? void 0 : pD.baf2WaterCryo);
      return (0, jU.jsx)(dx.d, {
        close: dD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jU.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, jU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jU.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== pD && jD <= 0 ? (0, jU.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, jU.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, jU.jsx)(Bs.c, {
                  itemName: GD ? sF.d : UJ.m,
                  amount: 0
                })
              }), (0, jU.jsxs)("div", {
                children: [(0, jU.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: uD(GD ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), pD && (0, jU.jsx)("p", {
                  children: ox(uD, pD)
                })]
              })]
            }), (0, jU.jsx)(ux.m, {
              onClick: dD
            })]
          }), pD && hD && (0, jU.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, jU.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, jU.jsx)(Rx, {
                stored: zD,
                cap: jD,
                netPerS: yD,
                cryo: GD,
                rates: Nx(uD, GD, tD, eD)
              })
            }), (0, jU.jsx)("div", {
              className: ts()("Baf2WaterThis", {
                Bad: hD.bad
              }),
              children: hD.text
            }), pD.baf2WaterDriven && (0, jU.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, jU.jsx)(Gs.e, {
                name: "bolt"
              }), uD(GD ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), rD && (0, jU.jsx)("p", {
              className: "Baf2WaterNext",
              children: rD
            }), (0, jU.jsx)(Ox, {
              message: pD
            })]
          })]
        })
      })
    }

    function Xx(DD) {
      let {
        requests: JD,
        children: FD
      } = DD;
      return (0, jU.jsx)(Lx.Provider, {
        value: JD,
        children: (0, jU.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: DD => {
            DD.repeat && "Enter" === DD.key && (DD.preventDefault(), DD.stopPropagation())
          },
          children: FD
        })
      })
    }
    class wx {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(DD, JD) {
        const FD = this.get(DD);
        FD && null === JD.opLeftMs && null === JD.fuelLeftMs && JD.status === FD.status ? JD = {
          ...JD,
          opLeftMs: FD.opLeftMs,
          fuelLeftMs: FD.fuelLeftMs,
          burning: FD.burning
        } : this.updates++, this.pos = DD, this.view = JD;
        for (const kD of this.listeners) kD()
      }
      get(DD) {
        return null !== this.pos && this.pos[0] === DD[0] && this.pos[1] === DD[1] && this.pos[2] === DD[2] ? this.view : null
      }
      forget(DD) {
        null !== this.get(DD) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    }

    function Wx(DD, JD, FD, kD) {
      return "noFuel" === JD && kD && !OJ(qJ[DD]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === JD && !0 === (null === FD || void 0 === FD ? void 0 : FD.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === JD && !0 === (null === FD || void 0 === FD ? void 0 : FD.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === JD && !0 === (null === FD || void 0 === FD ? void 0 : FD.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === JD && !0 === (null === FD || void 0 === FD ? void 0 : FD.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : Ax(JD, FD) ? "buildAFactory2Game:machineStatus_noInputShort" : function(DD, JD) {
        const FD = qJ[DD];
        if ("noFuel" === JD && void 0 !== FD.fuels) return OJ(FD) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (FD.mobFarm && ("noInput" === JD || "badInput" === JD)) return `buildAFactory2Game:machineStatus_${JD}MobFarm`;
        if ("outputFull" === JD && (void 0 !== FD.table || FD.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === JD && YJ(FD)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== FD.cryoMade && ("noInput" === JD || "noOutlet" === JD || "fluidFull" === JD)) return `buildAFactory2Game:machineStatus_${JD}Mixer`;
        return `buildAFactory2Game:machineStatus_${JD}`
      }(DD, JD)
    }

    function Ax(DD, JD) {
      return "noInput" === DD && null !== JD && void 0 !== JD && JD.input && JD.inputShort ? {
        input: JD.input,
        short: JD.inputShort
      } : null
    }

    function Dd(DD) {
      return es(DD) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== DD.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function Jd(DD) {
      const JD = (0, oD.Qd)(DD);
      return `Baf2Pane Baf2Pane${JD.charAt(0).toUpperCase()}${JD.slice(1)}`
    }

    function Fd(DD, JD) {
      const [FD, sD] = (0, kD.useState)((() => DD.get(JD)));
      return (0, kD.useEffect)((() => {
        sD(DD.get(JD));
        const FD = DD.subscribe((() => {
          sD(DD.get(JD))
        }));
        return () => {
          FD(), DD.forget(JD)
        }
      }), [DD, ...JD]), FD
    }

    function kd(DD, JD, FD, kD) {
      const sD = qJ[DD],
        UD = JD && sD.couplable ? iJ(sD, FD) : sD,
        xD = null !== kD && vJ(UD) ? function(DD, JD) {
          var FD;
          return null !== (FD = null !== JD && vJ(DD) ? wJ[JD] : void 0) && void 0 !== FD ? FD : DD.opMs
        }(UD, WJ(kD)) : UD.opMs;
      return xD === UD.opMs ? UD : {
        ...UD,
        opMs: xD
      }
    }

    function sd(DD) {
      let {
        running: JD,
        opMs: FD,
        opLeftMs: kD,
        updateCount: sD
      } = DD;
      return (0, jU.jsx)("div", {
        className: ts()("Baf2MachineProgress", {
          Running: JD
        }),
        children: (0, jU.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: FD / 1e3 + "s",
            animationDelay: null === kD ? void 0 : (kD - FD) / 1e3 + "s"
          }
        }, sD)
      })
    }

    function Ud(DD) {
      let {
        running: JD,
        leftMs: FD,
        periodMs: kD,
        updateCount: sD
      } = DD;
      const {
        t: UD
      } = (0, rs.I)(), xD = Math.min(Math.max(null !== FD && void 0 !== FD ? FD : 0, 0), kD), dD = JD && xD > 0, uD = UD("buildAFactory2Game:machineBarFuel");
      return (0, jU.jsx)("div", {
        className: ts()("Baf2FuelBurn", {
          Draining: dD
        }),
        role: "img",
        title: uD,
        "aria-label": uD,
        children: (0, jU.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: dD ? {
            animationDuration: kD / 1e3 + "s",
            animationDelay: (xD - kD) / 1e3 + "s"
          } : {
            transform: `scaleY(${xD/kD})`
          }
        }, sD)
      })
    }

    function xd(DD, JD, FD) {
      let [kD, sD] = FD;
      const UD = 1 !== kD ? hs(JD) : null;
      return {
        amount: kD,
        have: sD,
        item: DD(UD || (0, Ps.b)(JD))
      }
    }

    function dd(DD) {
      return vJ(DD) ? "buildAFactory2Game:machineBarMining" : PJ(DD) ? "buildAFactory2Game:machineBarCutting" : void 0 !== DD.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function ud(DD) {
      var JD, FD, kD, sD, UD, xD, dD, uD, pD, zD, jD, tD, eD, yD, hD, rD, GD, BD, LD;
      let {
        kind: SD,
        Ys: fD,
        store: nD,
        power: qD,
        renderSlot: ID
      } = DD;
      const {
        t: cD
      } = (0, rs.I)(), CD = Fd(nD, fD), ZD = qJ[SD], VD = null !== (JD = null === CD || void 0 === CD ? void 0 : CD.coupled) && void 0 !== JD && JD, bD = null !== (FD = null === CD || void 0 === CD ? void 0 : CD.couplerLevel) && void 0 !== FD ? FD : 1, TD = kd(SD, VD, bD, null !== (kD = null === CD || void 0 === CD || null === (sD = CD.dug) || void 0 === sD ? void 0 : sD.item) && void 0 !== kD ? kD : null), iD = null !== (UD = null === CD || void 0 === CD ? void 0 : CD.status) && void 0 !== UD ? UD : null, mD = null !== (xD = null === CD || void 0 === CD ? void 0 : CD.power) && void 0 !== xD ? xD : null, KD = null !== (dD = null === CD || void 0 === CD ? void 0 : CD.opLeftMs) && void 0 !== dD ? dD : null, ED = null !== (uD = null === CD || void 0 === CD ? void 0 : CD.dug) && void 0 !== uD ? uD : null, YD = null !== ED && vJ(ZD) ? wJ[null !== (pD = WJ(ED.item)) && void 0 !== pD ? pD : ""] : void 0, MD = void 0 === YD ? null : 6e4 / YD, ND = null !== (zD = null === CD || void 0 === CD ? void 0 : CD.powerCap) && void 0 !== zD ? zD : 4e3, aD = null !== (jD = null === CD || void 0 === CD ? void 0 : CD.tier) && void 0 !== jD ? jD : null, RD = void 0 !== TD.powerMade, HD = null !== ZD.fuelSlot ? ID(ZD.fuelSlot) : null, oD = TJ(ZD), gD = !VD && !0 === (null === CD || void 0 === CD ? void 0 : CD.fuelFed), vD = !VD && !0 === (null === CD || void 0 === CD ? void 0 : CD.fuelFeeds), PD = null !== ZD.fuelSlot && !VD, lD = null !== (tD = null === CD || void 0 === CD ? void 0 : CD.fuelLeftMs) && void 0 !== tD ? tD : null, OD = function(DD, JD, FD) {
        var kD;
        const sD = null === JD ? void 0 : QJ[JD];
        return Math.max(null !== (kD = null !== sD && void 0 !== sD ? sD : FD) && void 0 !== kD ? kD : 0, DD.opMs)
      }(TD, null !== (eD = null === CD || void 0 === CD ? void 0 : CD.burning) && void 0 !== eD ? eD : null, lD), QD = null !== (yD = null === CD || void 0 === CD ? void 0 : CD.fuelKeep) && void 0 !== yD ? yD : null, XD = null === iD ? null : Wx(SD, iD, CD, gD), wD = null === iD ? null : Ax(iD, CD);
      return (0, jU.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, jU.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, jU.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: cD((0, Ps.b)(SD))
          }), ED && (0, jU.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [cD("Tree Cutter" === SD ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, jU.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, jU.jsx)(Bs.c, {
                itemName: ED.item,
                amount: 0
              })
            }), (0, jU.jsx)(Ls.d, {
              text: ED.name
            })]
          }), null !== MD && (0, jU.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: cD("buildAFactory2Game:machineDigsFixed", {
              perMin: String(MD)
            })
          }), (null === CD || void 0 === CD ? void 0 : CD.field) && (0, jU.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, jU.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, jU.jsx)(Bs.c, {
                itemName: "Wheat",
                amount: 0
              })
            }), cD("buildAFactory2Game:machineField", {
              planted: String(CD.field[0]),
              ripe: String(CD.field[1])
            })]
          }), (0, jU.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, jU.jsxs)("div", {
              className: ts()("Baf2MachineColumn", {
                Baf2Burns: PD
              }),
              children: [null !== TD.inputSlot && (0, jU.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, jU.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: cD(Dd(TD))
                }), ID(TD.inputSlot)]
              }), null !== ZD.fuelSlot && !VD && (0, jU.jsxs)("div", {
                className: ts()("Baf2MachineSlot", {
                  Baf2FuelFed: gD
                }),
                children: [(0, jU.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [gD && (0, jU.jsx)(Gs.e, {
                    name: "fire"
                  }), cD("buildAFactory2Game:machineFuel")]
                }), (0, jU.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, jU.jsx)(Ud, {
                    running: "running" === iD,
                    leftMs: lD,
                    periodMs: OD,
                    updateCount: nD.updateCount
                  }), HD]
                })]
              }), null !== ZD.fuelSlot && VD && (0, jU.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, jU.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: cD("buildAFactory2Game:machineFuel")
                }), (0, jU.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: cD("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": cD("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, jU.jsx)(Gs.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, jU.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, jU.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: cD(dd(TD))
              }), (0, jU.jsx)(sd, {
                running: "running" === iD,
                opMs: TD.opMs,
                opLeftMs: KD,
                updateCount: nD.updateCount
              })]
            }), TD.outputSlots.length > 0 && (0, jU.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, jU.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: cD("buildAFactory2Game:machineOutput")
              }), (0, jU.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: TD.outputSlots.map((DD => (0, jU.jsx)("div", {
                  children: ID(DD)
                }, DD)))
              })]
            }), null !== mD && RD && (0, jU.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, jU.jsx)("div", {
                style: {
                  height: 100 * mD / ND + "%"
                }
              })
            })]
          }), PD && null !== QD && (0, jU.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, jU.jsx)(Gs.e, {
              name: "arrows-rotate"
            }), cD(PJ(TD) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(QD)
            })]
          }), (gD || vD) && (0, jU.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, jU.jsx)(Gs.e, {
              name: "fire"
            }), cD(gD ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), ZD.couplable && (0, jU.jsx)(bx, {
            kind: SD,
            tier: aD,
            coupled: VD,
            level: bD,
            slot: oD === ZD.fuelSlot ? HD : null !== oD ? ID(oD) : null
          }), null !== mD && !RD && !0 === (null === CD || void 0 === CD ? void 0 : CD.reactorPowered) && (0, jU.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: cD("buildAFactory2Game:machineReactorPowered")
          }), null !== mD && !RD && !0 !== (null === CD || void 0 === CD ? void 0 : CD.reactorPowered) && (0, jU.jsx)(hx, {
            stored: mD,
            cap: ND,
            rates: null !== (hD = null === CD || void 0 === CD ? void 0 : CD.powerRates) && void 0 !== hD ? hD : null
          }), (null === CD || void 0 === CD ? void 0 : CD.water) && (0, jU.jsx)(Hx, {
            water: CD.water,
            at: fD,
            side: CD.cryo ? "waterIn" : null
          }), (null === CD || void 0 === CD ? void 0 : CD.cryo) && (0, jU.jsx)(Hx, {
            water: CD.cryo,
            at: fD,
            side: "cryoOut"
          }), null !== CD && void 0 !== CD && CD.inertCoupler ? (0, jU.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: cD("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Ps.c)(cD, CD.inertCoupler)
            })
          }) : null !== XD && (0, jU.jsx)("div", {
            className: ts()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== iD
            }),
            children: cD(XD, wD ? xd(cD, wD.input, wD.short) : void 0)
          })]
        }), (0, jU.jsxs)("div", {
          className: ts()("Baf2MachineSide", {
            Baf2SynthSide: YJ(ZD)
          }),
          children: [YJ(ZD) && (0, jU.jsx)(Zx, {
            Ys: fD,
            taught: null !== (rD = null === CD || void 0 === CD ? void 0 : CD.taught) && void 0 !== rD ? rD : null
          }, fD.join(",")), RD && (0, jU.jsx)(Gx, {
            kind: SD,
            def: TD,
            Ys: fD,
            power: qD,
            stored: null !== mD && void 0 !== mD ? mD : 0,
            cap: ND
          }), WD(ZD) && (0, jU.jsx)(Ix, {
            Ys: fD,
            input: null !== (GD = null === CD || void 0 === CD ? void 0 : CD.input) && void 0 !== GD ? GD : null,
            drops: null !== (BD = null === CD || void 0 === CD ? void 0 : CD.farm) && void 0 !== BD ? BD : null,
            seconds: String(TD.opMs / 1e3)
          }), !RD && !WD(ZD) && !YJ(ZD) && (0, jU.jsx)(oU, {
            kind: SD,
            def: TD,
            input: null !== (LD = null === CD || void 0 === CD ? void 0 : CD.input) && void 0 !== LD ? LD : null,
            tier: null !== aD && void 0 !== aD ? aD : 1,
            noSeeds: !0 === (null === CD || void 0 === CD ? void 0 : CD.noSeeds)
          })]
        })]
      })
    }

    function pd(DD, JD, FD, kD) {
      var sD;
      const UD = qJ[DD],
        xD = [UD.inputSlot, UD.fuelSlot, ...null !== (sD = UD.inputSlots) && void 0 !== sD ? sD : []].filter((DD => null !== DD));
      return {
        render: sD => {
          let {
            Ys: UD,
            renderSlot: xD
          } = sD;
          return (0, jU.jsx)(Xx, {
            requests: kD,
            children: (0, jU.jsx)(ud, {
              kind: DD,
              Ys: UD,
              store: JD,
              power: FD,
              renderSlot: xD
            })
          })
        },
        quickMoveRange: xD.length > 0 ? [Math.min(...xD), Math.max(...xD) + 1] : [0, 0],
        className: Jd(DD)
      }
    }
    const zd = "Assembler";

    function jd(DD) {
      var JD, FD, kD, sD, UD, xD, dD, uD, pD;
      let {
        Ys: zD,
        store: jD,
        renderSlot: tD
      } = DD;
      const {
        t: eD
      } = (0, rs.I)(), yD = Fd(jD, zD), hD = null !== (JD = null === yD || void 0 === yD ? void 0 : yD.tier) && void 0 !== JD ? JD : 1, rD = null !== (FD = null === yD || void 0 === yD ? void 0 : yD.taught) && void 0 !== FD ? FD : null, GD = RJ(zd, {
        coupled: !1,
        taught: rD
      }), BD = null !== (kD = GD.bench) && void 0 !== kD ? kD : null, LD = null !== (sD = null === yD || void 0 === yD ? void 0 : yD.status) && void 0 !== sD ? sD : null, SD = null !== (UD = null === yD || void 0 === yD ? void 0 : yD.power) && void 0 !== UD ? UD : null, fD = null !== (xD = null === yD || void 0 === yD ? void 0 : yD.powerCap) && void 0 !== xD ? xD : 4e3;
      return (0, jU.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, jU.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, jU.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: eD((0, Ps.b)(zd))
          }), BD && (0, jU.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [eD("buildAFactory2Game:benchMakes"), (0, jU.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, jU.jsx)(Bs.c, {
                itemName: BD.output,
                amount: 0
              })
            }), (null === yD || void 0 === yD ? void 0 : yD.taughtName) && (0, jU.jsx)(Ls.d, {
              text: yD.taughtName
            }), BD.outputAmount > 1 && (0, jU.jsxs)("span", {
              children: ["\xd7", BD.outputAmount]
            })]
          }), !BD && (0, jU.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: eD("buildAFactory2Game:benchTeachHint")
          }), (0, jU.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, jU.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (dD = GD.inputSlots) && void 0 !== dD ? dD : []).map(((DD, JD) => {
                const FD = null === BD || void 0 === BD ? void 0 : BD.inputs[JD];
                return (0, jU.jsxs)("div", {
                  className: ts()("Baf2BenchInput", {
                    Spare: !FD
                  }),
                  children: [(0, jU.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [tD(DD), FD && (0, jU.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, jU.jsx)(Bs.c, {
                        itemName: FD.item,
                        amount: 0
                      })
                    })]
                  }), (0, jU.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: FD ? `\xd7${FD.amount}` : "\xa0"
                  })]
                }, DD)
              }))
            }), (0, jU.jsx)(sd, {
              running: "running" === LD,
              opMs: GD.opMs,
              opLeftMs: null !== (uD = null === yD || void 0 === yD ? void 0 : yD.opLeftMs) && void 0 !== uD ? uD : null,
              updateCount: jD.updateCount
            }), (0, jU.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, jU.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: eD("buildAFactory2Game:machineOutput")
              }), (0, jU.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: GD.outputSlots.map((DD => (0, jU.jsx)("div", {
                  children: tD(DD)
                }, DD)))
              })]
            })]
          }), null !== SD && (0, jU.jsx)(hx, {
            stored: SD,
            cap: fD,
            rates: null !== (pD = null === yD || void 0 === yD ? void 0 : yD.powerRates) && void 0 !== pD ? pD : null
          }), null !== LD && (0, jU.jsx)("div", {
            className: ts()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== LD
            }),
            children: eD(Wx(zd, LD, yD, !1))
          }), BD && BD.inputs.length > 1 && (0, jU.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: eD("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, jU.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, jU.jsx)(vU, {
            taught: rD,
            tier: hD
          }), BD && (0, jU.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: eD("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function td(DD) {
      var JD;
      const FD = null !== (JD = qJ[zd].inputSlots) && void 0 !== JD ? JD : [];
      return {
        render: JD => {
          let {
            Ys: FD,
            renderSlot: kD
          } = JD;
          return (0, jU.jsx)(jd, {
            Ys: FD,
            store: DD,
            renderSlot: kD
          })
        },
        quickMoveRange: [Math.min(...FD), Math.max(...FD) + 1],
        className: Jd(zd)
      }
    }
    var ed = FD(105),
      yd = FD(1385),
      hd = FD(3853);
    const rd = 600,
      Gd = .5,
      Bd = 4,
      Ld = 1200,
      Sd = 140,
      fd = 100,
      nd = 32,
      qd = 16,
      Id = 100.5,
      cd = 90,
      Cd = 1.5,
      Zd = 50;

    function Vd(DD) {
      switch (SF(DD)) {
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
    const bd = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Td(DD) {
      const JD = Math.ceil(60 * DD / fd);
      return {
        fuel: Math.max(nd, JD),
        waste: Math.max(qd, JD)
      }
    }

    function md(DD, JD, FD) {
      const [kD, sD, UD] = [DD - 2, JD - 2, FD - 2];
      return 2 * (kD * sD + sD * UD + UD * kD) * Sd
    }

    function Kd(DD, JD, FD) {
      return Math.max(0, DD - 2) * Math.max(0, JD - 2) * Math.max(0, FD - 2)
    }

    function Ed(DD, JD) {
      const [FD, kD, sD] = DD, UD = FD * kD * sD, xD = new Float32Array(UD);
      let dD = 0,
        uD = 0,
        pD = 0,
        zD = 0,
        jD = 0;
      const tD = (DD, UD, xD) => DD < 0 || DD >= FD || UD < 0 || UD >= kD || xD < 0 || xD >= sD ? 0 : JD[(UD * sD + xD) * FD + DD];
      for (let rD = 0; rD < kD; rD++)
        for (let DD = 0; DD < sD; DD++)
          for (let kD = 0; kD < FD; kD++) {
            const UD = (rD * sD + DD) * FD + kD,
              eD = JD[UD];
            if (1 === eD) {
              dD++;
              let JD = 0;
              for (const [FD, sD, UD] of bd) {
                const xD = tD(kD + FD, rD + sD, DD + UD);
                1 !== xD && 2 !== xD || JD++
              }
              xD[UD] = rd * (1 + Gd * Math.min(JD, Bd)), zD += xD[UD]
            } else if (2 === eD) uD++;
            else if (3 === eD) {
              pD++;
              bd.some((JD => {
                let [FD, sD, UD] = JD;
                return 1 === tD(kD + FD, rD + sD, DD + UD)
              })) && (jD += Ld)
            }
          }
      const eD = md(FD + 2, kD + 2, sD + 2),
        yD = Math.min(zD, jD, eD),
        hD = dD > 0 ? zD * fd / dD : 0;
      return {
        rods: dD,
        graphite: uD,
        channels: pD,
        fuelHeat: zD,
        cooling: jD,
        size: eD,
        max: yD,
        vol: UD,
        powerPerUnit: hD,
        pelletsPerMin: hD > 0 ? yD / hD * 60 : 0,
        waterPerS: yD * UJ.r,
        rodHeat: xD
      }
    }
    const Yd = 0,
      Md = 1,
      Nd = 6,
      Rd = 7,
      Hd = 8;

    function od(DD, JD) {
      const [FD, kD, sD] = DD, UD = new Uint8Array(FD * kD * sD), xD = (DD, UD, xD) => DD < 0 || DD >= FD || UD < 0 || UD >= kD || xD < 0 || xD >= sD ? 0 : JD[(UD * sD + xD) * FD + DD];
      for (let dD = 0; dD < kD; dD++)
        for (let DD = 0; DD < sD; DD++)
          for (let kD = 0; kD < FD; kD++) {
            const uD = (dD * sD + DD) * FD + kD,
              pD = JD[uD];
            if (1 === pD) {
              let JD = 0;
              for (const [FD, sD, UD] of bd) {
                const uD = xD(kD + FD, dD + sD, DD + UD);
                JD += 1 === uD || 2 === uD ? 1 : 0
              }
              UD[uD] = Md + Math.min(JD, Bd)
            } else if (3 === pD) {
              const JD = bd.some((JD => {
                let [FD, sD, UD] = JD;
                return 1 === xD(kD + FD, dD + sD, DD + UD)
              }));
              UD[uD] = JD ? Nd : Rd
            } else 2 === pD && (UD[uD] = Hd)
          }
      return UD
    }

    function gd(DD) {
      return DD.fuelHeat <= DD.cooling && DD.fuelHeat <= DD.size ? "fuel" : DD.cooling <= DD.size ? "cooling" : "size"
    }
    const vd = cd;

    function Pd(DD, JD, FD) {
      return Math.round(DD * JD * FD * 25e3 * (1 + .25 * (Math.min(DD, JD, FD) - 2)))
    }

    function ld(DD) {
      return Math.max(0, Math.min(UJ.f, DD))
    }

    function Od(DD, JD, FD) {
      const kD = JD * ld(FD);
      return DD <= 0 ? 0 : kD > 0 ? Math.min(200, 100 * DD / kD) : 200
    }

    function Qd(DD, JD) {
      const FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Cd : 1;
      return Math.min(DD.fuelHeat * FD, DD.cooling * ld(JD), DD.size * FD)
    }

    function Xd(DD) {
      return 2 + DD / 10
    }
    const wd = "buildAFactory2Game:";

    function Wd(DD) {
      var JD;
      return null !== (JD = DD.baf2RxMood) && void 0 !== JD ? JD : function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const FD = [
          ["calm", 50],
          ["warm", vd],
          ["hot", Id]
        ];
        for (const [kD, sD] of FD)
          if (DD < sD + (kD === JD ? 3 : 0)) return kD;
        return "alarm"
      }(DD.baf2RxHeat)
    }
    const Ad = 120;

    function Du(DD) {
      const JD = DD.baf2RxState;
      if ("running" === JD && DD.baf2RxHeat > Id) return {
        label: `${wd}rxState_tooHot`,
        tone: "bad",
        fix: `${wd}rxFix_tooHot`
      };
      switch (JD) {
        case "running":
          return {
            label: `${wd}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${wd}rxState_idle`, tone: "off", fix: `${wd}rxFix_idle`
          };
        case "scram":
          return {
            label: `${wd}rxState_scram`, tone: "off", fix: DD.baf2RxHeat < Zd ? `${wd}rxFix_scramCool` : `${wd}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${wd}rxState_${JD}`, tone: "off", fix: `${wd}rxFix_${JD}`
          };
        case "melted":
          return {
            label: `${wd}rxState_melted`, tone: "bad", fix: `${wd}rxFix_melted`
          };
        default:
          return {
            label: `${wd}rxState_${JD}`, tone: "warn", fix: `${wd}rxFix_${JD}`
          }
      }
    }

    function Ju(DD) {
      const [JD, FD, kD] = DD.baf2RxStats;
      return {
        fuelHeat: JD,
        cooling: FD * (DD.baf2RxCryo ? Math.max(1, ld(DD.baf2RxWater / 100)) : 1),
        size: kD
      }
    }

    function Fu(DD) {
      var JD;
      const FD = "idle" === DD.baf2RxState || "running" === DD.baf2RxState && DD.baf2RxHeat <= Id || "scram" === DD.baf2RxState && DD.baf2RxHeat < Zd;
      if (0 === (DD.baf2RxFlags & HD) || !DD.baf2RxFormed || !FD) return null;
      const {
        fuelHeat: kD,
        cooling: sD,
        size: UD
      } = Ju(DD), xD = Math.min(kD, sD, UD), dD = gd({
        fuelHeat: kD,
        cooling: sD,
        size: UD
      }), uD = "cooling" === dD && !0 === DD.baf2RxCryoOpen && !DD.baf2RxCryo, pD = null !== (JD = DD.baf2RxCells) && void 0 !== JD ? JD : "", zD = ("fuel" === dD || "cooling" === dD && !0 === DD.baf2RxCryo) && pD.length > 0 && !pD.includes(String(0)), jD = uD ? "Cryo" : "scram" === DD.baf2RxState ? "Off" : "";
      return xD < 12e3 ? {
        key: `${wd}rxGrow_${zD?"full":dD}${jD}`,
        amount: xD
      } : null
    }

    function ku(DD, JD) {
      return DD[0] === JD[0] && DD[1] === JD[1] && DD[2] === JD[2]
    }

    function su(DD) {
      return [...DD].sort(((DD, JD) => Number(JD[2] < JD[1]) - Number(DD[2] < DD[1])))
    }

    function Uu(DD, JD) {
      return JD.some((JD => {
        let [FD, kD] = JD;
        return !(kD <= 0) && ["edge", "cap", "wall", "inside"].some((JD => FD === QF(DD, JD)))
      }))
    }

    function xu(DD, JD, FD) {
      const kD = DD.baf2RxFuel - DD.baf2RxPu > 0 ? FD : 0;
      return {
        full: DD.baf2RxWaste > JD - 3,
        fullInS: kD > 0 ? Math.max(0, JD - DD.baf2RxWaste) / kD : null
      }
    }
    const du = {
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

    function uu(DD) {
      return pu[DD]
    }
    const pu = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function zu(DD) {
      let [JD, FD, kD] = DD;
      return Math.ceil(md(JD, FD, kD) * UJ.r)
    }

    function ju(DD, JD) {
      return "battery" === DD ? JD[0] * JD[1] * JD[2] : function(DD) {
        let [JD, FD, kD] = DD;
        return JD * FD * kD - Math.max(0, JD - 2) * Math.max(0, FD - 2) * Math.max(0, kD - 2)
      }(JD) - 1
    }

    function tu(DD) {
      const JD = Math.max(0, DD);
      if (JD < 10) return String(Math.round(10 * JD) / 10);
      if (JD < 1e4) return Math.round(JD).toLocaleString("en-US");
      if (JD < 1e6) return `${JD<1e5?(Math.floor(JD/100)/10).toFixed(1):Math.floor(JD/1e3)}k`;
      const FD = JD / 1e6;
      return `${FD<10?(Math.floor(100*FD)/100).toFixed(2):FD<100?(Math.floor(10*FD)/10).toFixed(1):Math.floor(FD)}M`
    }

    function eu(DD) {
      return DD <= 0 ? "0" : DD >= 10 ? String(Math.round(DD)) : DD.toFixed(DD >= 1 ? 1 : 2)
    }

    function yu(DD) {
      const JD = HF(DD, 0),
        FD = HF(DD, MF(DD) - 1);
      return {
        lo: [Math.min(JD[0], FD[0]), Math.min(JD[1], FD[1]), Math.min(JD[2], FD[2])],
        hi: [Math.max(JD[0], FD[0]) + 1, Math.max(JD[1], FD[1]) + 1, Math.max(JD[2], FD[2]) + 1]
      }
    }
    const hu = "buildAFactory2Game:",
      ru = [`${hu}colNorth`, `${hu}colEast`, `${hu}colSouth`, `${hu}colWest`];

    function Gu(DD) {
      return function(DD) {
        if (!Number.isFinite(DD)) return "";
        const JD = Math.max(1, Math.round(DD));
        if (JD < 60) return `${JD}s`;
        const FD = JD % 60;
        return 0 === FD ? JD / 60 + "m" : `${Math.floor(JD/60)}m ${FD}s`
      }(function(DD) {
        const JD = XF.FOCUS_BY_LASERS[Math.max(0, Math.min(4, DD))];
        return JD > 0 ? XF.NOVA_FOCUS / JD : 1 / 0
      }(DD))
    }

    function Bu(DD) {
      const JD = Math.abs(Math.round(DD));
      return JD < 1e3 ? Math.round(DD).toLocaleString("en-US") : JD < 1e6 ? `${JD<1e5?(DD/1e3).toFixed(1).replace(/\.0$/,""):Math.round(DD/1e3)}k` : `${(DD/1e6).toFixed(JD<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Lu(DD, JD, FD) {
      if (Fk(JD) >= 0) {
        const JD = function(DD, JD) {
          return DD.find((DD => {
            let {
              focus: FD
            } = DD;
            return FD[0] === JD[0] && FD[2] === JD[2] && (JD[1] === FD[1] || JD[1] === FD[1] - 1)
          }))
        }(DD, FD);
        if (!JD) return null;
        const sD = function(DD) {
          let JD = 0,
            FD = 0;
          for (let kD = 0; kD < 4; kD++) JD += DD.laser[kD] ? 1 : 0, FD += DD.live[kD] ? 1 : 0;
          return {
            lasers: JD,
            live: FD,
            focusPerS: XF.FOCUS_BY_LASERS[FD],
            drawPerS: XF.LASER_DRAW * FD
          }
        }({
          laser: JD.lasers,
          live: JD.live
        });
        if (0 === sD.lasers || "noLasers" === JD.state) return {
          key: `${hu}lookColNoLasers`
        };
        if (0 === sD.live) return {
          key: `${hu}lookColOff_blocked`
        };
        if (!(JD.on && sD.live > 0) && ("running" !== (kD = JD.state) && "slowed" !== kD)) return {
          key: `${hu}lookColOff_${JD.state}`
        };
        if (sD.live < sD.lasers) return {
          key: `${hu}lookColLasersSome`,
          params: {
            lasers: String(sD.lasers),
            live: String(sD.live)
          }
        };
        const UD = JD.open.filter(Boolean).length;
        return UD < 4 ? {
          key: `${hu}lookColLasersSpots`,
          params: {
            live: String(sD.live),
            spots: String(UD),
            time: Gu(sD.live)
          }
        } : {
          key: `${hu}lookColLasers`,
          params: {
            live: String(sD.live),
            time: Gu(sD.live)
          }
        }
      }
      var kD;
      if (!kk(JD)) return null;
      const sD = function(DD, JD) {
        for (const FD of DD) {
          const DD = dk(FD.focus, [JD[0], JD[1], JD[2]]);
          if (DD && DD.Dp === XF.LASER_D && FD.lasers[DD.dir]) return {
            entry: FD,
            dir: DD.dir
          }
        }
        return null
      }(DD, FD);
      if (!sD) return {
        key: `${hu}lookLaserNoCollider`
      };
      const {
        entry: UD,
        dir: xD
      } = sD;
      return UD.open[xD] ? UD.live[xD] ? {
        key: UD.on ? `${hu}lookLaserFiring` : `${hu}lookLaserReady`
      } : {
        key: `${hu}lookLaserBlocked`
      } : {
        key: `${hu}lookLaserClosed`
      }
    }

    function Su(DD, JD) {
      const FD = [];
      for (let kD = 1; kD < XF.LASER_D; kD++) DD & 1 << JD * (XF.LASER_D - 1) + kD - 1 && FD.push(kD);
      return FD
    }
    const fu = {
      firing: `${hu}colSlotFiring`,
      ready: `${hu}colSlotReady`,
      blocked: `${hu}colSlotBlocked`,
      empty: `${hu}colSlotEmpty`,
      closed: `${hu}colSlotClosed`
    };

    function nu(DD, JD, FD, kD) {
      let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const UD = pJ(DD),
        xD = pJ(JD),
        dD = pJ(FD),
        uD = dD.filter(Boolean).length,
        pD = UD.filter(Boolean).length,
        zD = [0, 1, 2, 3].map((DD => xD[DD] ? UD[DD] ? dD[DD] ? kD ? "firing" : "ready" : "blocked" : (DD => Su(sD, DD).length > 0)(DD) ? "blocked" : "empty" : "closed")),
        jD = zD.indexOf("blocked"),
        tD = jD < 0 && pD > 0 ? zD.indexOf("empty") : -1;
      return zD.map(((DD, JD) => {
        const FD = JD === jD ? {
          key: `${hu}colSlotClear`
        } : JD === tD ? {
          key: `${hu}colSlotAdd`,
          params: {
            time: Gu(Math.min(4, uD + 1))
          }
        } : null;
        return {
          dir: JD,
          tone: DD,
          title: {
            key: "blocked" !== DD || UD[JD] ? fu[DD] : `${hu}colSlotGap`,
            keys: {
              dir: ru[JD]
            }
          },
          hint: FD
        }
      }))
    }

    function qu(DD) {
      var JD;
      return "noPower" === DD.baf2ColState && DD.baf2ColRxState ? Du({
        baf2RxState: DD.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (JD = DD.baf2ColRxHeat) && void 0 !== JD ? JD : 0
      }) : null
    }

    function Iu(DD) {
      const JD = pJ(DD.baf2ColSpots).filter(Boolean).length,
        FD = pJ(DD.baf2ColLive);
      let kD = 0,
        sD = 0;
      return pJ(DD.baf2ColLasers).forEach(((DD, JD) => {
        DD && (kD++, sD += FD[JD] ? 0 : 1)
      })), sD > 0 ? {
        key: `${hu}colSubSome`,
        params: {
          blocked: String(sD),
          lasers: String(kD)
        }
      } : JD < 4 ? {
        key: `${hu}colSubSpots`,
        params: {
          lasers: String(kD),
          spots: String(JD)
        }
      } : {
        key: `${hu}colSub`,
        params: {
          lasers: String(kD)
        }
      }
    }

    function cu(DD) {
      const JD = qu(DD);
      if ("idle" === DD.baf2ColRxState && JD) return {
        key: `${hu}colState_noPowerIdle`
      };
      if (JD) return {
        key: `${hu}colState_noPowerReactor`,
        keys: {
          state: JD.label
        }
      };
      if ("noInput" !== DD.baf2ColState) return {
        key: `${hu}colState_${DD.baf2ColState}`
      };
      const FD = String(Math.max(0, XF.NOVA_SA - DD.baf2ColSa)),
        kD = String(Math.max(0, XF.NOVA_GD - DD.baf2ColGd));
      return "0" !== FD && "0" !== kD ? {
        key: `${hu}colState_noInput`,
        params: {
          sa: FD,
          gd: kD
        }
      } : "0" !== FD ? {
        key: `${hu}colState_noStarAlloy`,
        params: {
          sa: FD
        }
      } : "0" !== kD ? {
        key: `${hu}colState_noGlowDust`,
        params: {
          gd: kD
        }
      } : {
        key: `${hu}colState_running`
      }
    }

    function Cu(DD) {
      return DD.baf2ColP < 0 ? `${hu}colNext` : function(DD) {
        const JD = DD.baf2ColState;
        return DD.baf2ColP >= 0 && ("blocked" === JD || "noLasers" === JD || "noPower" === JD)
      }(DD) ? `${hu}colStalled` : null === Zu(DD) ? `${hu}colMaking` : `${hu}colNovaIn`
    }

    function Zu(DD) {
      if (DD.baf2ColP < 0 || DD.baf2ColWant <= 0) return null;
      const JD = DD.baf2ColFocusPerS * Math.min(1, DD.baf2ColDraw / DD.baf2ColWant);
      return JD > 0 ? Math.max(0, XF.NOVA_FOCUS - DD.baf2ColP) / JD : null
    }

    function Vu(DD, JD) {
      const FD = [];
      for (let kD = 1; kD <= 3; kD++) {
        const sD = [DD[0], DD[1] - kD, DD[2]];
        if (!JD(sD)) return FD;
        FD.push(sD)
      }
      return []
    }

    function bu(DD, JD) {
      const FD = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let kD = 0; kD < 4; kD++) {
        const sD = kD,
          UD = xk(DD.focus, sD, XF.LASER_D);
        if (DD.lasers[kD] || !DD.open[kD] || !JD(UD)) continue;
        const xD = [];
        for (let FD = 1; FD < XF.LASER_D; FD++) {
          const kD = xk(DD.focus, sD, FD);
          JD(kD) || xD.push(kD)
        }
        FD.supports.push(...Vu(UD, JD)), 0 === xD.length ? FD.free.push(UD) : (FD.blocked.push(UD), FD.gaps.push(...xD))
      }
      return FD
    }
    const Tu = XF.LASER_D - .25,
      iu = 4,
      mu = 2,
      Ku = 16;
    const Eu = {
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
        blendMode: hd.e.Standard,
        soft: !0
      },
      Yu = {
        green: Eu,
        pink: {
          ...Eu,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function Mu(DD, JD) {
      const FD = {
        ...JD.params
      };
      for (const [sD, UD] of Object.entries(null !== (kD = JD.keys) && void 0 !== kD ? kD : {})) {
        var kD;
        FD[sD] = DD(UD)
      }
      return FD
    }
    const Nu = "buildAFactory2Game:",
      au = 2 * XF.LASER_D + 1,
      Ru = XF.LASER_D;

    function Hu(DD) {
      return DD(`${Nu}colFocusTip`, {
        need: Bu(XF.NOVA_FOCUS)
      })
    }

    function ou(DD, JD) {
      return DD(JD.key, Mu(DD, JD))
    }

    function gu(DD) {
      const JD = DD.getStatus();
      return {
        status: JD,
        entry: JD ? DD.entryAtRoot(JD.baf2ColAt) : void 0
      }
    }

    function vu(DD, JD) {
      return {
        left: 100 * (Ru + DD) / au + "%",
        top: 100 * (Ru + JD) / au + "%"
      }
    }

    function Pu(DD) {
      let {
        status: JD,
        entry: FD
      } = DD;
      const kD = pJ(JD.baf2ColLasers),
        sD = pJ(JD.baf2ColSpots),
        UD = pJ(JD.baf2ColLive),
        xD = !0 === (null === FD || void 0 === FD ? void 0 : FD.on),
        dD = XF.LASER_D,
        uD = [];
      for (let eD = 0; eD < 4; eD++) {
        const [DD, , JD] = Uk[eD];
        if (UD[eD]) {
          const FD = 100 * (dD - 1) / au,
            kD = DD + JD > 0 ? 100 * (Ru + 1) / au : 100 * (Ru - (dD - 1)) / au,
            sD = 100 * (Ru + .35) / au,
            UD = 30 / au,
            pD = 0 !== DD ? {
              left: `${kD}%`,
              width: `${FD}%`,
              top: `${sD}%`,
              height: `${UD}%`
            } : {
              top: `${kD}%`,
              height: `${FD}%`,
              left: `${sD}%`,
              width: `${UD}%`
            };
          uD.push((0, jU.jsx)("i", {
            className: ts()("Baf2ColDiagramBeam", {
              Off: !xD
            }),
            style: pD
          }, `beam${eD}`))
        }
        const FD = kD[eD] ? "Baf2ColDiagramLaser" : sD[eD] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        uD.push((0, jU.jsx)("i", {
          className: FD,
          style: vu(DD * dD, JD * dD)
        }, `spot${eD}`))
      }
      for (let eD = 0; eD < 4; eD++) {
        if (kD[eD] || !sD[eD]) continue;
        const [DD, , FD] = Uk[eD];
        for (const kD of Su(null !== (pD = JD.baf2ColGaps) && void 0 !== pD ? pD : 0, eD)) {
          var pD;
          uD.push((0, jU.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: vu(DD * kD, FD * kD)
          }, `gap${eD},${kD}`))
        }
      }
      for (const [eD, , yD] of null !== (zD = null === FD || void 0 === FD ? void 0 : FD.blockers) && void 0 !== zD ? zD : []) {
        var zD, jD, tD;
        const DD = eD - (null !== (jD = null === FD || void 0 === FD ? void 0 : FD.focus[0]) && void 0 !== jD ? jD : 0),
          JD = yD - (null !== (tD = null === FD || void 0 === FD ? void 0 : FD.focus[2]) && void 0 !== tD ? tD : 0);
        uD.push((0, jU.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: vu(DD, JD)
        }, `block${DD},${JD}`))
      }
      return (0, jU.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [uD, (0, jU.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function lu(DD) {
      let {
        status: JD
      } = DD;
      const {
        t: FD
      } = (0, rs.I)(), kD = pJ(JD.baf2ColLive).filter(Boolean).length;
      return (0, jU.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, jU.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Hu(FD),
          children: FD(`${Nu}colLadder`)
        }), (0, jU.jsx)("ul", {
          children: [1, 2, 3, 4].map((DD => (0, jU.jsx)("li", {
            className: ts()({
              On: DD === kD
            }),
            children: FD(`${Nu}colLadderChip`, {
              lasers: String(DD),
              time: Gu(DD)
            })
          }, DD)))
        })]
      })
    }

    function Ou(DD) {
      let {
        item: JD,
        held: FD,
        need: kD,
        cap: sD
      } = DD;
      const {
        t: UD
      } = (0, rs.I)(), xD = Math.min(FD, kD);
      return (0, jU.jsxs)("li", {
        className: ts()("Baf2ColTile", {
          Short: FD < kD
        }),
        children: [(0, jU.jsx)(Qu, {
          item: JD
        }), (0, jU.jsx)("b", {
          className: "Baf2ColTileValue",
          children: UD(`${Nu}colOutOf`, {
            amount: String(xD),
            cap: String(kD)
          })
        }), (0, jU.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, jU.jsx)("i", {
            style: {
              width: 100 * xD / kD + "%"
            }
          })
        }), FD > kD && (0, jU.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: UD(`${Nu}colIntakeHeld`, {
            amount: String(FD),
            cap: String(sD)
          })
        })]
      })
    }

    function Qu(DD) {
      let {
        item: JD
      } = DD;
      const {
        t: FD
      } = (0, rs.I)();
      return (0, jU.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, jU.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, jU.jsx)(Bs.c, {
            itemName: JD,
            amount: 0
          })
        }), (0, jU.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Ps.c)(FD, JD)
        })]
      })
    }

    function Xu(DD) {
      switch (DD.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function wu(DD) {
      var JD, FD, sD;
      let {
        store: UD,
        close: xD
      } = DD;
      const {
        t: dD
      } = (0, rs.I)(), uD = Sx(), {
        status: pD,
        entry: zD
      } = function(DD) {
        const [JD, FD] = (0, kD.useState)((() => gu(DD)));
        return (0, kD.useEffect)((() => (FD(gu(DD)), DD.subscribe((() => {
          FD(gu(DD))
        })))), [DD]), JD
      }(UD), [jD, tD] = (0, kD.useState)(null), eD = null === pD || void 0 === pD ? void 0 : pD.baf2ColHold;
      (0, kD.useEffect)((() => {
        tD(null)
      }), [eD]);
      const yD = (0, kD.useRef)({
          p: -1,
          n: 0
        }),
        hD = null !== (JD = null === pD || void 0 === pD ? void 0 : pD.baf2ColP) && void 0 !== JD ? JD : -1;
      hD < yD.current.p && yD.current.n++, yD.current.p = hD;
      const rD = (0, kD.useRef)(null),
        [GD] = (0, kD.useState)((() => {
          return (DD = UD.heldAtOpen()) === AF || DD === Dk ? {
            key: `${hu}colBeltItIn`,
            item: DD
          } : null;
          var DD
        }));
      if (!pD) return null;
      const BD = pD.baf2ColMember,
        LD = pD.baf2ColP >= 0,
        SD = function(DD, JD) {
          if (DD.baf2ColP >= 0 && DD.baf2ColDraw > 0) {
            const JD = DD.baf2ColWant > 0 ? Math.min(1, DD.baf2ColDraw / DD.baf2ColWant) : 0;
            return {
              focus: DD.baf2ColFocusPerS * JD,
              draw: DD.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === DD.baf2ColState && JD && JD.draw > 0 ? {
            ...JD,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(pD, rD.current);
      rD.current = SD.draw > 0 ? SD : null;
      const fD = "slowed" === pD.baf2ColState || "noPower" === pD.baf2ColState,
        nD = Zu(pD),
        qD = null !== jD && void 0 !== jD ? jD : pD.baf2ColHold,
        ID = function(DD) {
          var JD, FD;
          return "idle" === DD.baf2ColRxState ? null : null !== (JD = null === (FD = qu(DD)) || void 0 === FD ? void 0 : FD.fix) && void 0 !== JD ? JD : null
        }(pD),
        cD = null === ID && null === GD ? function(DD) {
          var JD;
          const FD = DD.baf2ColSentTo;
          if (!FD) return null;
          const kD = null !== (JD = DD.baf2ColSentHeld) && void 0 !== JD ? JD : null;
          return {
            key: null === kD ? `${hu}colNovaSentToMachine` : `${hu}colNovaSentTo`,
            target: FD,
            held: kD
          }
        }(pD) : null,
        CD = LD ? dD(`${Nu}colFocusOf`, {
          focus: Bu(pD.baf2ColP),
          need: Bu(XF.NOVA_FOCUS)
        }) : null;
      return (0, jU.jsx)(dx.d, {
        close: xD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, jU.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, jU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jU.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, jU.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, jU.jsx)(Bs.c, {
                  itemName: wF,
                  amount: 0
                })
              }), (0, jU.jsxs)("div", {
                children: [(0, jU.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Ps.c)(dD, wF)
                }), (0, jU.jsx)("p", {
                  children: ou(dD, Iu(pD))
                })]
              })]
            }), (0, jU.jsx)(ux.m, {
              onClick: xD
            })]
          }), (0, jU.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, jU.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, jU.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, jU.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: dD(Cu(pD), {
                    time: null === nD ? "" : pU(dD, nD)
                  })
                }), (0, jU.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, jU.jsx)("i", {
                    style: {
                      width: (LD ? 100 * pD.baf2ColP / XF.NOVA_FOCUS : 0) + "%"
                    }
                  }, yD.current.n)
                }), (0, jU.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, jU.jsxs)("span", {
                    title: Hu(dD),
                    children: [(0, jU.jsx)("b", {
                      children: Bu(SD.focus)
                    }), " ", dD(`${Nu}colFocusPerS`)]
                  }), (0, jU.jsxs)("span", {
                    className: ts()("Baf2ColDraw", {
                      Short: fD
                    }),
                    children: [(0, jU.jsx)(Gs.e, {
                      name: "bolt"
                    }), fD ? dD(`${Nu}colDrawOf`, {
                      draw: Bu(pD.baf2ColDraw),
                      want: Bu(pD.baf2ColWant)
                    }) : dD(`${Nu}colPowerPerS`, {
                      rate: Bu(SD.draw)
                    })]
                  }), null !== CD && (0, jU.jsx)("span", {
                    className: "Soft",
                    children: CD
                  })]
                })]
              }), (0, jU.jsx)("p", {
                className: ts()("Baf2ColState", Xu(pD)),
                children: ou(dD, cu(pD))
              }), null !== ID && (0, jU.jsx)("p", {
                className: "Baf2ColStateFix",
                children: dD(ID)
              }), null === ID && null !== GD && (0, jU.jsx)("p", {
                className: "Baf2ColStateFix",
                children: dD(GD.key, {
                  item: (0, Ps.c)(dD, GD.item)
                })
              }), cD && (0, jU.jsx)("p", {
                className: "Baf2ColStateFix",
                children: dD(cD.key, {
                  target: (0, Ps.c)(dD, cD.target),
                  amount: String(null !== (FD = cD.held) && void 0 !== FD ? FD : 0)
                })
              }), (0, jU.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, jU.jsx)(Ou, {
                  item: AF,
                  held: pD.baf2ColSa,
                  need: XF.NOVA_SA,
                  cap: XF.SA_CAP
                }), (0, jU.jsx)(Ou, {
                  item: Dk,
                  held: pD.baf2ColGd,
                  need: XF.NOVA_GD,
                  cap: XF.GD_CAP
                }), (0, jU.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, jU.jsx)(Qu, {
                    item: "Nova Matter"
                  }), (0, jU.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: dD(`${Nu}colNovaHeld`, {
                      amount: String(pD.baf2ColOut),
                      cap: String(XF.OUT_CAP)
                    })
                  }), BD && (0, jU.jsx)(ux.q, {
                    className: "Baf2ColTake",
                    disabled: 0 === pD.baf2ColOut,
                    onClick: () => {
                      uD.send(jJ, {
                        baf2ColAt: pD.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: dD(`${Nu}colTake`)
                  })]
                })]
              }), BD && (0, jU.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": qD,
                className: ts()("Baf2ColHold", {
                  On: qD
                }),
                onClick: DD => {
                  DD.detail > 0 && DD.currentTarget.blur(), tD(!qD), uD.send(jJ, {
                    baf2ColAt: pD.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !qD
                  })
                },
                children: [(0, jU.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, jU.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, jU.jsx)("b", {
                    children: dD(`${Nu}colHold`)
                  }), (0, jU.jsx)("span", {
                    children: dD(`${Nu}colHoldNote`)
                  })]
                })]
              })]
            }), (0, jU.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, jU.jsx)(Pu, {
                status: pD,
                entry: zD
              }), (0, jU.jsx)("ul", {
                className: "Baf2ColSlots",
                children: nu(pD.baf2ColLasers, pD.baf2ColSpots, pD.baf2ColLive, SD.beamsOn, null !== (sD = pD.baf2ColGaps) && void 0 !== sD ? sD : 0).map((DD => (0, jU.jsxs)("li", {
                  className: DD.tone,
                  children: [(0, jU.jsx)("b", {
                    children: ou(dD, DD.title)
                  }), null !== DD.hint && (0, jU.jsx)("span", {
                    children: ou(dD, DD.hint)
                  })]
                }, DD.dir)))
              }), (0, jU.jsx)(lu, {
                status: pD
              })]
            })]
          })]
        })
      })
    }
    const Wu = "buildAFactory2Game:",
      Au = 36e5,
      Dp = 864e5;

    function Jp(DD, JD, FD) {
      return Math.max(0, Math.ceil((DD + JD - Math.max(FD, DD)) / 1e3))
    }

    function Fp(DD) {
      return DD.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function kp(DD) {
      return "Homestead" === DD
    }

    function sp(DD) {
      return function(DD) {
        let JD = 0;
        for (const FD of DD) {
          const DD = /^Island ([1-9]\d{0,5})$/.exec(FD);
          DD && (JD = Math.max(JD, Number(DD[1])))
        }
        return `Island ${JD+1}`
      }(DD.map((DD => DD.baf2IslandName)))
    }

    function Up(DD, JD) {
      return function(DD) {
        return `${Wu}islandsBlocked${DD[0].toUpperCase()}${DD.slice(1)}`
      }("degraded" === DD && 0 === JD ? "stuck" : DD)
    }

    function xp(DD) {
      return DD.filter((DD => {
        var JD;
        return !DD.baf2IslandActive && void 0 === DD.baf2IslandUnreadable && void 0 === (null === (JD = DD.baf2IslandCoop) || void 0 === JD ? void 0 : JD.baf2CoopState)
      })).length
    }

    function dp(DD) {
      return "coopMoving" === DD || "coopUnreachable" === DD
    }

    function pp(DD, JD) {
      const FD = JD > 0;
      return {
        change: null === DD && !FD,
        switch: (null === DD || "degraded" === DD || dp(DD)) && !FD,
        rename: "loading" !== DD && "degraded" !== DD && "stuck" !== DD
      }
    }

    function zp(DD, JD) {
      return void 0 === DD || "corrupt" === DD && JD
    }
    const jp = Is.d + 15e3;

    function tp(DD, JD, FD) {
      if (null !== DD && void 0 !== DD && DD.untilGone) {
        var kD;
        return !("dismiss" === DD.untilGone && void 0 === (null === (kD = JD.baf2IslandCoop) || void 0 === kD ? void 0 : kD.baf2CoopState)) && FD - DD.atMs < jp
      }
      return void 0 !== DD && FD - DD.atMs < Is.d && JD.baf2IslandName === DD.from
    }

    function ep(DD) {
      return "core" === (null === DD || void 0 === DD ? void 0 : DD.kind) ? DD.core : "islands" === (null === DD || void 0 === DD ? void 0 : DD.kind) ? DD.backToCore : void 0
    }

    function yp(DD) {
      return `\0${DD}\0`
    }

    function hp(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kD = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const UD of Object.keys(FD)) kD[UD] = yp(UD);
      let sD = Object.keys(kD).length > 0 ? DD(JD, kD) : DD(JD);
      for (const [UD, xD] of Object.entries(FD)) sD = sD.split(yp(UD)).join(xD);
      return sD
    }

    function rp(DD, JD) {
      return DD ? JD ? "enabled" : "disabled" : "hidden"
    }
    const Gp = {
      removed: `${Wu}islandsCoopRemoved`,
      deleted: `${Wu}islandsCoopDeleted`,
      notReady: `${Wu}islandsCoopNotReady`,
      gone: `${Wu}islandsCoopGone`
    };

    function Bp(DD) {
      var JD;
      return "member" !== (null === (JD = DD.baf2IslandCoop) || void 0 === JD ? void 0 : JD.baf2CoopRole) && "newer" !== DD.baf2IslandUnreadable
    }

    function Lp(DD, JD, FD, kD, sD, UD) {
      const xD = DD.baf2IslandActive,
        dD = DD.baf2IslandUnreadable,
        uD = DD.baf2IslandCoop,
        pD = function(DD, JD, FD) {
          return {
            switch: DD.switch && void 0 === JD,
            delete: DD.change && zp(JD, FD)
          }
        }(JD, dD, kD),
        zD = xD && void 0 !== uD && void 0 === uD.baf2CoopState && "coopUnreachable" === UD,
        jD = {
          switch: rp((!xD || zD) && void 0 === dD, zD || pD.switch),
          switchLabel: zD ? "tryAgain" : "switch",
          rename: rp(!0, JD.rename),
          delete: rp(!xD, pD.delete),
          deleteWaits: !xD && zp(dD, kD),
          people: rp(void 0 !== DD.baf2IslandInvitable || sD && xD && void 0 === dD && void 0 === uD, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        tD = !xD && pD.delete;
      if (void 0 === uD) return FD ? {
        ...jD,
        delete: rp(!xD, !1),
        deleteWaits: !1,
        note: tD ? {
          key: `${Wu}islandsCoopKeepOwn`
        } : null
      } : jD;
      const eD = uD.baf2CoopState,
        yD = uD.baf2CoopMembers.length > 1,
        hD = {
          ...jD,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== eD && "member" === uD.baf2CoopRole) return {
        ...hD,
        dismiss: rp(!0, JD.rename),
        note: {
          key: Gp[eD],
          names: {
            owner: uD.baf2CoopOwner
          }
        }
      };
      if (void 0 !== eD) {
        let DD = {
          key: `${Wu}islandsCoopOwnLost`
        };
        return tD && yD ? DD = {
          key: `${Wu}islandsCoopDeleteMembers`
        } : tD && FD && (DD = {
          key: `${Wu}islandsCoopKeepOwn`
        }), {
          ...hD,
          delete: rp(!xD, pD.delete && !yD && !FD),
          deleteWaits: jD.deleteWaits && !yD && !FD,
          note: DD
        }
      }
      if ("member" === uD.baf2CoopRole) return {
        ...jD,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: rp(!0, xD ? JD.switch : JD.rename)
      };
      const rD = uD.baf2CoopManageHere;
      let GD = null;
      var BD;
      rD || xD ? tD && yD ? GD = {
        key: `${Wu}islandsCoopDeleteMembers`
      } : tD && FD && (GD = {
        key: `${Wu}islandsCoopKeepOwn`
      }) : GD = {
        key: null !== (BD = uD.baf2CoopLeft) && void 0 !== BD && BD.length ? `${Wu}islandsCoopManageThereClaim` : `${Wu}islandsCoopManageThere`
      };
      return {
        ...jD,
        rename: rp(!0, JD.rename && rD),
        delete: rp(!xD, pD.delete && !yD && !FD),
        deleteWaits: jD.deleteWaits && !yD && !FD,
        people: "enabled",
        peopleLabel: "players",
        unshare: rp(rD && xD && !yD, JD.change),
        remove: rD,
        note: GD
      }
    }

    function Sp(DD) {
      var JD;
      const FD = DD.baf2IslandCoop;
      if ("owner" !== (null === FD || void 0 === FD ? void 0 : FD.baf2CoopRole) || void 0 !== FD.baf2CoopState || null === (JD = FD.baf2CoopLeft) || void 0 === JD || !JD.length) return null;
      const kD = DD.baf2IslandActive && FD.baf2CoopManageHere;
      return {
        left: FD.baf2CoopLeft,
        claim: kD,
        goThere: !kD && FD.baf2CoopManageHere
      }
    }

    function fp(DD) {
      return DD.baf2CoopMembers.length >= DD.baf2CoopMax
    }

    function np(DD, JD, FD) {
      return void 0 !== DD && JD < DD.answer && FD - DD.atMs < Is.d
    }
    const qp = "buildAFactory2Game:";

    function Ip(DD, JD) {
      return {
        onKeyDown: FD => {
          FD.stopPropagation(), FD.nativeEvent.isComposing || 229 === FD.nativeEvent.keyCode || ("Enter" === FD.key ? (FD.preventDefault(), DD()) : "Escape" === FD.key && (FD.preventDefault(), JD()))
        }
      }
    }

    function cp(DD) {
      return {
        onKeyDown: JD => {
          "Escape" !== JD.key || JD.nativeEvent.isComposing || (JD.preventDefault(), JD.stopPropagation(), DD())
        }
      }
    }

    function Cp(DD) {
      DD.currentTarget.select()
    }

    function Zp(DD, JD) {
      (0, kD.useEffect)((() => {
        var FD;
        DD && (null === (FD = JD.current) || void 0 === FD || FD.scrollIntoView({
          block: "nearest"
        }))
      }), [DD, JD])
    }

    function Vp(DD) {
      const [JD, FD] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        const JD = document.querySelector(".UiRequests"),
          kD = DD.current;
        if (!JD || !kD || "undefined" === typeof ResizeObserver) return;
        const sD = () => {
          const DD = JD.getBoundingClientRect(),
            sD = kD.getBoundingClientRect(),
            UD = kD.parentElement,
            xD = UD && parseFloat(getComputedStyle(UD).paddingTop) || 0,
            dD = function(DD, JD, FD, kD) {
              if (!DD || DD.height <= 0 || DD.right <= JD.left || DD.left >= JD.right) return null;
              const sD = Math.max(kD, DD.bottom + 8);
              return {
                marginTop: Math.round(sD - kD),
                maxHeight: Math.max(0, Math.floor(FD - sD - kD))
              }
            }(DD, sD, window.innerHeight, xD);
          FD((DD => (null === DD || void 0 === DD ? void 0 : DD.marginTop) === (null === dD || void 0 === dD ? void 0 : dD.marginTop) && (null === DD || void 0 === DD ? void 0 : DD.maxHeight) === (null === dD || void 0 === dD ? void 0 : dD.maxHeight) ? DD : dD))
        };
        sD();
        const UD = new ResizeObserver(sD);
        return UD.observe(JD), window.addEventListener("resize", sD), () => {
          UD.disconnect(), window.removeEventListener("resize", sD)
        }
      }), [DD]), JD
    }

    function bp() {
      (0, kD.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Tp(DD) {
      (0, kD.useEffect)((() => {
        var JD;
        null === (JD = DD.current) || void 0 === JD || JD.focus()
      }), [DD])
    }

    function ip(DD) {
      const [JD, FD] = (0, kD.useState)(Date.now);
      return (0, kD.useEffect)((() => {
        const JD = window.setInterval((() => {
          FD(Date.now())
        }), DD);
        return () => {
          window.clearInterval(JD)
        }
      }), [DD]), JD
    }

    function mp(DD) {
      let {
        tier: JD,
        t: FD
      } = DD;
      const {
        kind: kD,
        short: sD
      } = rD(JD), UD = eD(JD, yD), xD = FD(`${qp}${UD.key}`, {
        ...UD.params,
        name: FD(`${qp}${GD(JD).nameKey}`)
      });
      return (0, jU.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, jU.jsx)("span", {
          className: ts()("Baf2IslandTierPip", {
            Stage: "tier" !== kD
          }),
          "aria-hidden": "true",
          children: sD
        }), xD]
      })
    }

    function Kp(DD) {
      let {
        note: JD,
        className: FD,
        t: kD
      } = DD;
      return (0, jU.jsx)("p", {
        className: ts()("Baf2IslandNote", FD),
        children: hp(kD, JD.key, JD.names, JD.params)
      })
    }
    const Ep = "buildAFactory2Game:";

    function Yp(DD) {
      let {
        message: JD,
        arrivedAtMs: FD,
        close: sD,
        leave: UD
      } = DD;
      const xD = Sx(),
        {
          t: dD
        } = (0, rs.I)(),
        uD = ip(1e3),
        pD = (0, kD.useRef)(null);
      bp(), (0, kD.useEffect)((() => {
        var DD;
        null === (DD = pD.current) || void 0 === DD || DD.focus()
      }), []);
      const zD = Jp(FD, JD.baf2TransferInMs, uD),
        jD = FD + JD.baf2TransferInMs - 1e3,
        [tD, eD] = (0, kD.useState)(null);
      (0, kD.useEffect)((() => {
        const DD = window.setTimeout((() => {
          eD(jD)
        }), Math.max(0, jD - Date.now()));
        return () => {
          window.clearTimeout(DD)
        }
      }), [jD]);
      const yD = tD === jD || uD >= jD,
        hD = JD.baf2TransferIsland,
        rD = JD.baf2TransferOwner;
      return (0, jU.jsx)(dx.d, {
        close: sD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, jU.jsxs)("section", {
          ref: pD,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, jU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jU.jsxs)("div", {
              children: [(0, jU.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === rD ? hp(dD, `${Ep}islandsTransferOwn`, {
                  island: hD
                }) : hp(dD, `${Ep}islandsTransfer`, {
                  island: hD,
                  owner: rD
                })
              }), (0, jU.jsx)("p", {
                children: yD ? dD(`${Ep}islandsTransferNow`) : dD(`${Ep}islandsTransferIn`, {
                  time: pU(dD, zD)
                })
              })]
            }), (0, jU.jsx)(ux.m, {
              ariaLabel: dD(`${Ep}islandsClose`),
              onClick: sD
            })]
          }), !yD && (0, jU.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, jU.jsx)("p", {
              className: "Baf2TransferNote",
              children: dD(`${Ep}islandsTransferNote`)
            }), (0, jU.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, jU.jsx)(ux.h, {
                onClick: () => {
                  xD.send(FJ, {
                    baf2CoopAction: "stay"
                  }), UD()
                },
                children: dD(`${Ep}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Mp = FD(1855),
      Np = FD(1397),
      ap = FD.n(Np);
    const Rp = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const Hp = "buildAFactory2Game:",
      op = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function gp(DD, JD, FD) {
      return void 0 === JD ? FD : "string" === typeof JD ? JD : Array.isArray(JD) ? JD.map((JD => "string" === typeof JD ? JD : "translationKey" in JD ? DD(JD.translationKey) : "")).join("") : DD(JD.translationKey)
    }

    function vp(DD) {
      const JD = {};
      for (const [FD, kD] of Object.entries(null !== DD && void 0 !== DD ? DD : {})) JD[FD] = kD < 0 ? uU(kD) : kD.toLocaleString("en-US");
      return JD
    }

    function Pp(DD, JD) {
      const FD = JD ? "touch" : "mouse";
      return {
        use: DD(`${Hp}lookUse_${FD}`),
        Use: DD(`${Hp}lookUseStart_${FD}`)
      }
    }
    const lp = (0, kD.memo)((function(DD) {
      let {
        item: JD
      } = DD;
      return (0, jU.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, jU.jsx)(Bs.c, {
          itemName: JD,
          amount: 0
        })
      })
    }));

    function Op(DD) {
      let {
        label: JD,
        percent: FD,
        progress: kD
      } = DD;
      return (0, jU.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, jU.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${JD}: ${kD}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": FD,
          children: (0, jU.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${FD}%`
            }
          })
        }), (0, jU.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: kD
        })]
      })
    }

    function Qp(DD) {
      let {
        chips: JD
      } = DD;
      return (0, jU.jsx)("span", {
        className: "Baf2QuestChips",
        children: JD.map((DD => {
          let [JD, FD, kD] = DD;
          const sD = FD >= kD;
          return (0, jU.jsxs)("span", {
            className: ts()("Baf2QuestChip", {
              Met: sD
            }),
            children: [(0, jU.jsx)(lp, {
              item: JD
            }), (0, jU.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: sD ? `\u2713${kD}` : `${FD}/${kD}`
            })]
          }, JD)
        }))
      })
    }

    function Xp(DD, JD) {
      const {
        key: FD,
        params: kD
      } = eD(JD, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return DD(`${Hp}${FD}`, {
        ...kD,
        name: DD(`${Hp}${GD(JD).nameKey}`)
      })
    }

    function wp(DD) {
      let {
        core: JD,
        t: FD
      } = DD;
      const [kD, sD] = JD, UD = sD > 0 ? Math.floor(100 * kD / sD) : 100;
      return (0, jU.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": FD(`${Hp}questCoreLabel`, {
          have: String(kD),
          need: String(sD)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": UD,
        children: [(0, jU.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: FD(`${Hp}questCore`, {
            percent: String(UD)
          })
        }), (0, jU.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, jU.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${UD}%`
            }
          })
        })]
      })
    }

    function Wp(DD) {
      let {
        rows: JD,
        t: FD
      } = DD;
      const kD = JD.filter((DD => DD.done)).length;
      return (0, jU.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": FD(`${Hp}questStepsProgress`, {
          done: String(kD),
          total: String(JD.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": JD.length,
        "aria-valuenow": kD,
        children: JD.map((DD => (0, jU.jsx)("span", {
          className: ts()("Baf2QuestSegment", {
            Done: DD.done,
            Current: DD.current
          })
        }, DD.id)))
      })
    }
    const Ap = (0, kD.memo)(Jz, Dz);

    function Dz(DD, JD) {
      const FD = FD => DD.view.itemNames[FD] === JD.view.itemNames[FD];
      return DD.t === JD.t && DD.extra === JD.extra && (null === DD.row.item || FD(DD.row.item)) && DD.row.madeFor.every(FD) && DD.row.also.every(FD) && ap()(DD.row, JD.row)
    }

    function Jz(DD) {
      let {
        row: JD,
        view: FD,
        t: kD,
        extra: sD
      } = DD;
      const {
        isTouchScreen: UD
      } = (0, xs.p)(["isTouchScreen"]), xD = JD.item ? function(DD, JD, FD) {
        return 1 !== FD && Rp.has(DD) ? hs(JD) : null
      }(JD.key, JD.item, JD.total) : null, dD = xD ? kD(xD) : JD.item ? gp(kD, FD.itemNames[JD.item], JD.item) : "", uD = JD.also.map((DD => gp(kD, FD.itemNames[DD], DD))), pD = uD.join(", "), zD = function(DD, JD) {
        var FD;
        return JD.length < 2 ? null !== (FD = JD[0]) && void 0 !== FD ? FD : "" : DD(`${Hp}listAnd`, {
          rest: JD.slice(0, -1).join(DD(`${Hp}listComma`)),
          last: JD[JD.length - 1]
        })
      }(kD, [dD, ...uD]), jD = kD(`${Hp}${JD.key}`, {
        ...Pp(kD, UD),
        ...vp(JD.params),
        item: dD,
        also: pD,
        itemList: zD,
        total: String(JD.total)
      }), [tD, ...eD] = jD.split("\n"), yD = JD.total > 1 && !JD.done && !JD.away;
      return (0, jU.jsxs)("li", {
        className: ts()("Baf2QuestStep", {
          Done: JD.done,
          Current: JD.current,
          JustFinished: JD.justFinished,
          Away: JD.away
        }),
        children: [!JD.done && null !== JD.item && (0, jU.jsx)(lp, {
          item: JD.item
        }), (JD.done || null === JD.item) && (0, jU.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: JD.done ? "\u2713" : "\u25cb"
        }), (0, jU.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, jU.jsx)("strong", {
            children: tD
          }), eD.length > 0 && (0, jU.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: eD.join(" ")
          }), !JD.done && JD.madeFor.length > 0 && (0, jU.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: kD("buildAFactory2Game:questRowFor", {
              items: JD.madeFor.map((DD => gp(kD, FD.itemNames[DD], DD))).join(" \u2192 ")
            })
          }), yD && (0, jU.jsx)(Op, {
            label: tD,
            percent: Math.round(100 * JD.amount / JD.total),
            progress: `${JD.amount.toLocaleString("en-US")}/${JD.total.toLocaleString("en-US")}`
          }), !JD.done && !JD.away && JD.chips && JD.chips.length > 0 && (0, jU.jsx)(Qp, {
            chips: JD.chips
          }), sD]
        })]
      })
    }
    const Fz = "buildAFactory2Game:",
      kz = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      sz = {
        on: `${Fz}tutorialButtonOn`,
        hud: `${Fz}tutorialButtonHud`,
        off: `${Fz}tutorialButtonOff`
      },
      Uz = {
        on: `${Fz}tutorialPickedOn`,
        hud: `${Fz}tutorialPickedHud`,
        off: `${Fz}tutorialPickedOff`
      };
    class xz {
      constructor(DD, JD, FD) {
        this.requests = DD, this.quests = JD, this.toasts = FD
      }
      next() {
        const DD = function(DD) {
            return VD[(VD.indexOf(DD) + 1) % VD.length]
          }(this.quests.get().tutorial),
          JD = this.quests.setTutorial(DD);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: DD,
          baf2TutorialSeq: JD
        }), this.toasts.show({
          baf2ToastText: [(0, oD.Bd)({
            translationKey: Uz[DD]
          }, oD.F.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function dz(DD, JD) {
      let [FD, kD] = JD;
      return DD(`${Hp}${FD}`, vp(kD))
    }

    function uz(DD) {
      let [JD, FD] = DD;
      return JD + JSON.stringify(FD)
    }

    function pz(DD) {
      let {
        goal: JD,
        t: FD
      } = DD;
      return JD ? (0, jU.jsx)("span", {
        className: "Baf2BookGoal",
        children: FD(`${Hp}${JD}`)
      }) : null
    }

    function zz(DD) {
      let {
        view: JD,
        t: FD
      } = DD;
      if (!JD.name) return null;
      const kD = ms(JD.rows);
      return (0, jU.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, jU.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: FD(`${Hp}currentQuest`)
        }), (0, jU.jsx)("strong", {
          className: "Baf2BookTitle",
          children: dz(FD, JD.name)
        }), (0, jU.jsx)(pz, {
          goal: JD.goal,
          t: FD
        }), kD.length > 1 && (0, jU.jsx)(Wp, {
          rows: kD,
          t: FD
        }), (0, jU.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: JD.rows.map((DD => (0, jU.jsx)(Ap, {
            row: DD,
            view: JD,
            t: FD
          }, DD.id)))
        }), JD.reward && (0, jU.jsxs)("span", {
          className: "Baf2BookReward",
          children: [FD(`${Hp}questReward`), (0, jU.jsx)(lp, {
            item: JD.reward
          }), gp(FD, JD.itemNames[JD.reward], JD.reward)]
        })]
      })
    }

    function jz(DD) {
      let {
        quest: JD,
        upcoming: FD,
        t: kD
      } = DD;
      return (0, jU.jsxs)("li", {
        className: ts()("Baf2BookQuest", {
          Done: JD[3],
          Upcoming: FD
        }),
        children: [(0, jU.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: JD[3] ? "\u2713" : "\u25cb"
        }), (0, jU.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, jU.jsx)("strong", {
            className: "Baf2BookTitle",
            children: dz(kD, JD)
          }), (0, jU.jsx)(pz, {
            goal: JD[2],
            t: kD
          })]
        })]
      })
    }

    function tz(DD) {
      let {
        done: JD,
        total: FD,
        t: kD
      } = DD;
      const sD = FD > 0 ? Math.round(100 * JD / FD) : 0,
        UD = kD(`${Hp}questBookChapterProgress`, {
          done: String(JD),
          total: String(FD)
        });
      return (0, jU.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, jU.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": UD,
          "aria-valuemin": 0,
          "aria-valuemax": FD,
          "aria-valuenow": JD,
          children: (0, jU.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${sD}%`
            }
          })
        }), (0, jU.jsx)("span", {
          className: "Baf2BookProgressText",
          children: UD
        })]
      })
    }

    function ez(DD) {
      let {
        view: JD,
        tier: FD,
        quests: kD,
        t: sD
      } = DD;
      const UD = FD === JD.tier,
        xD = (null !== kD && void 0 !== kD ? kD : []).filter((DD => !DD[4])),
        dD = (null !== kD && void 0 !== kD ? kD : []).filter((DD => DD[4])),
        uD = xD.filter((DD => DD[3])).length,
        pD = UD && JD.name ? uz(JD.name) : null,
        zD = xD.findIndex((DD => !DD[3] && uz(DD) === pD));
      return (0, jU.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, jU.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, jU.jsx)("h3", {
            children: Xp(sD, FD)
          }), xD.length > 0 && (0, jU.jsx)(tz, {
            done: uD,
            total: xD.length,
            t: sD
          }), UD && JD.core && (0, jU.jsx)(wp, {
            core: JD.core,
            t: sD
          })]
        }), (0, jU.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === kD && UD && (0, jU.jsx)(zz, {
            view: JD,
            t: sD
          }), xD.map(((DD, FD) => FD === zD ? (0, jU.jsx)(zz, {
            view: JD,
            t: sD
          }, uz(DD)) : (0, jU.jsx)(jz, {
            quest: DD,
            upcoming: !DD[3],
            t: sD
          }, uz(DD))))]
        }), UD && JD.side && (0, jU.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, jU.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: sD(`${Hp}questSide`)
          }), (0, jU.jsx)("strong", {
            className: "Baf2BookTitle",
            children: dz(sD, JD.side.name)
          }), (0, jU.jsx)(pz, {
            goal: JD.side.goal,
            t: sD
          }), (0, jU.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, jU.jsx)(Ap, {
              row: JD.side.row,
              view: JD,
              t: sD
            })
          })]
        }), dD.length > 0 && (0, jU.jsxs)(jU.Fragment, {
          children: [(0, jU.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: sD(`${Hp}questBookSidesDone`)
          }), (0, jU.jsx)("ol", {
            className: "Baf2BookQuests",
            children: dD.map((DD => (0, jU.jsx)(jz, {
              quest: DD,
              upcoming: !1,
              t: sD
            }, uz(DD))))
          })]
        })]
      })
    }

    function yz(DD) {
      var JD, FD, UD;
      let {
        store: xD,
        tutorial: dD,
        close: uD
      } = DD;
      const {
        t: pD
      } = (0, rs.I)(), jD = (0, Mp.i)(cs, xD.get()), tD = null !== (JD = jD.tier) && void 0 !== JD ? JD : 1, [eD, yD] = (0, kD.useState)(null), GD = (null === eD || void 0 === eD ? void 0 : eD.at) === tD ? eD.tier : tD, BD = (0, kD.useRef)(null), LD = null !== jD.chapters;
      (0, kD.useEffect)((() => {
        var DD;
        BD.current && (BD.current.scrollTop = 0);
        const JD = null === (DD = BD.current) || void 0 === DD ? void 0 : DD.querySelector(".Baf2BookQuest.Current");
        if (BD.current && JD) {
          const DD = JD.getBoundingClientRect().bottom - BD.current.getBoundingClientRect().bottom;
          DD > 0 && (BD.current.scrollTop += Math.min(DD, JD.getBoundingClientRect().top - BD.current.getBoundingClientRect().top))
        }
      }), [GD, LD]);
      const SD = null === (FD = jD.chapters) || void 0 === FD ? void 0 : FD.find((DD => {
        let [JD] = DD;
        return JD === GD
      }));
      return (0, jU.jsx)(dx.d, {
        close: uD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jU.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: op,
          children: [(0, jU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jU.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: pD(`${Hp}questBookTitle`)
            }), (0, jU.jsx)(ux.q, {
              className: "Baf2BookTutorialButton",
              disabled: !jD.tutorialKnown,
              ariaLabel: pD(sz[jD.tutorial]),
              title: pD(sz[jD.tutorial]),
              onClick: () => {
                dD.next()
              },
              children: (0, jU.jsx)(Gs.e, {
                name: kz[jD.tutorial]
              })
            }), (0, jU.jsx)(ux.m, {
              onClick: uD
            })]
          }), (0, jU.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": pD(`${Hp}questBookChapters`),
            "data-pad-initial-area": !0,
            children: sD.slice(0, zD()).map(((DD, JD) => {
              const FD = JD + 1,
                {
                  kind: kD,
                  short: sD
                } = rD(FD),
                UD = hD(FD, tD),
                xD = UD ? pD(`${Hp}coreAtomicHidden`) : Xp(pD, FD);
              return (0, jU.jsx)("li", {
                children: (0, jU.jsx)("button", {
                  type: "button",
                  className: ts()({
                    Stage: "tier" !== kD,
                    Atomic: "atomic" === kD,
                    Current: FD === tD,
                    Selected: FD === GD
                  }),
                  disabled: FD > tD,
                  "aria-pressed": FD === GD,
                  "aria-label": xD,
                  title: UD ? void 0 : xD,
                  onClick: () => {
                    yD({
                      tier: FD,
                      at: tD
                    })
                  },
                  children: UD ? "?" : sD
                })
              }, DD.nameKey)
            }))
          }), (0, jU.jsxs)("div", {
            ref: BD,
            className: "Baf2BookBody",
            children: [Ts(jD) && GD === tD && (0, jU.jsx)("p", {
              className: "Baf2BookEmpty",
              children: pD(`${Hp}questBookAllDone`)
            }), (0, jU.jsx)(ez, {
              view: jD,
              tier: GD,
              quests: null !== (UD = null === SD || void 0 === SD ? void 0 : SD[1]) && void 0 !== UD ? UD : null,
              t: pD
            })]
          })]
        })
      })
    }
    const hz = "buildAFactory2Game:";

    function rz(DD) {
      let {
        tiers: JD,
        from: FD,
        tier: kD,
        shown: sD,
        pe: UD
      } = DD;
      const {
        t: xD
      } = (0, rs.I)(), dD = JD.map(((DD, JD) => {
        const dD = FD + JD,
          {
            kind: uD,
            short: pD
          } = rD(dD),
          zD = hD(dD, kD);
        return (0, jU.jsx)("li", {
          children: (0, jU.jsx)("button", {
            type: "button",
            className: ts()({
              Stage: "tier" !== uD,
              Silhouette: zD,
              Reached: dD <= kD,
              Current: dD === kD,
              Next: dD === kD + 1,
              Selected: dD === sD
            }),
            disabled: zD,
            "aria-pressed": dD === sD,
            "aria-label": zD ? xD(`${hz}coreAtomicHidden`) : void 0,
            title: zD ? void 0 : xD(`${hz}${DD.nameKey}`),
            onClick: () => {
              UD(dD)
            },
            children: zD ? "?" : pD
          })
        }, DD.nameKey)
      }));
      return (0, jU.jsx)(jU.Fragment, {
        children: dD
      })
    }

    function Gz(DD) {
      let {
        id: JD,
        label: FD,
        tiers: kD,
        from: sD,
        ...UD
      } = DD;
      return (0, jU.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, jU.jsx)("span", {
          id: JD,
          className: "Baf2CoreLadderLabel",
          children: FD
        }), (0, jU.jsx)("ol", {
          "aria-labelledby": JD,
          children: (0, jU.jsx)(rz, {
            ...UD,
            tiers: kD,
            from: sD
          })
        })]
      })
    }

    function Bz(DD) {
      const {
        t: JD
      } = (0, rs.I)(), FD = sD.findIndex((DD => void 0 !== DD.stage)), kD = sD.findIndex((DD => void 0 !== DD.reactorTier)), UD = FD < 0 ? sD : sD.slice(0, FD), xD = FD < 0 ? [] : sD.slice(FD, kD < 0 ? void 0 : kD), uD = kD < 0 || !dD() ? [] : sD.slice(kD);
      return (0, jU.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, jU.jsx)(Gz, {
          ...DD,
          id: "baf2CoreTiersLabel",
          label: JD(`${hz}coreTiersLabel`),
          tiers: UD,
          from: 1
        }), xD.length > 0 && (0, jU.jsx)(Gz, {
          ...DD,
          id: "baf2CoreStagesLabel",
          label: JD(`${hz}coreStagesLabel`),
          tiers: xD,
          from: FD + 1
        }), uD.length > 0 && (0, jU.jsx)(Gz, {
          ...DD,
          id: "baf2CoreAtomicLabel",
          label: JD(`${hz}coreAtomicLabel`),
          tiers: uD,
          from: kD + 1
        })]
      })
    }
    const Lz = "buildAFactory2Game:";

    function Sz(DD) {
      let {
        item: JD,
        itemNames: FD,
        children: kD
      } = DD;
      return (0, jU.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, jU.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, jU.jsx)(Bs.c, {
            itemName: JD,
            amount: 0
          })
        }), (0, jU.jsx)(Ls.d, {
          text: FD[JD]
        }), kD]
      })
    }

    function fz(DD) {
      const JD = new Map;
      for (const {
          block: kD
        }
        of DD.newDeposits) {
        var FD;
        JD.set(kD, (null !== (FD = JD.get(kD)) && void 0 !== FD ? FD : 0) + 1)
      }
      return [...JD]
    }

    function nz(DD) {
      let {
        value: JD,
        label: FD,
        more: kD
      } = DD;
      return (0, jU.jsxs)("li", {
        children: [(0, jU.jsx)("strong", {
          children: JD
        }), (0, jU.jsx)("span", {
          children: FD
        }), kD > 0 && (0, jU.jsxs)("em", {
          children: ["+", kD]
        })]
      })
    }

    function qz(DD) {
      let {
        items: JD,
        itemNames: FD
      } = DD;
      const {
        t: sD
      } = (0, rs.I)(), [UD, xD] = (0, kD.useState)(null), dD = null !== UD && JD.includes(UD) ? UD : null;
      return (0, jU.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, jU.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: sD(`${Lz}coreRewardUnlocks`)
        }), (0, jU.jsx)("ul", {
          children: JD.map((DD => (0, jU.jsx)("li", {
            children: (0, jU.jsx)("button", {
              type: "button",
              className: ts()("Baf2PanelIcon", {
                Picked: DD === dD
              }),
              title: (0, Ps.c)(sD, DD),
              "aria-label": (0, Ps.c)(sD, DD),
              "aria-pressed": DD === dD,
              onClick: () => {
                xD(DD === dD ? null : DD)
              },
              children: (0, jU.jsx)(Bs.c, {
                itemName: DD,
                amount: 0
              })
            })
          }, DD)))
        }), (0, jU.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== dD && (0, jU.jsxs)(jU.Fragment, {
            children: [(0, jU.jsx)(Ls.d, {
              text: FD[dD]
            }), " \xb7 ", (0, jU.jsx)(Ls.d, {
              text: FD[CD(dD)]
            })]
          }), null === dD && sD(`${Lz}coreRecipeTap`)]
        })]
      })
    }

    function Iz(DD) {
      var JD, FD;
      let {
        def: kD,
        tier: sD,
        itemNames: UD
      } = DD;
      const {
        t: xD
      } = (0, rs.I)(), dD = sD > 1 ? GD(sD - 1) : void 0, uD = Math.round(2 * kD.islandRadius), pD = dD ? Math.round(2 * dD.islandRadius) : uD, zD = sD >= 3 ? jk(sD) : null;
      return (0, jU.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, jU.jsxs)("ul", {
          className: ts()("Baf2CoreStats", {
            Four: null !== zD
          }),
          children: [(0, jU.jsx)(nz, {
            value: `${uD}\xd7${uD}`,
            label: xD(`${Lz}coreStatIsland`),
            more: uD - pD
          }), (0, jU.jsx)(nz, {
            value: String(kD.machineAllowance),
            label: xD(`${Lz}coreStatMachines`),
            more: kD.machineAllowance - (null !== (JD = null === dD || void 0 === dD ? void 0 : dD.machineAllowance) && void 0 !== JD ? JD : kD.machineAllowance)
          }), (0, jU.jsx)(nz, {
            value: String(kD.beltAllowance),
            label: xD(`${Lz}coreStatBelts`),
            more: kD.beltAllowance - (null !== (FD = null === dD || void 0 === dD ? void 0 : dD.beltAllowance) && void 0 !== FD ? FD : kD.beltAllowance)
          }), null !== zD && (0, jU.jsx)(nz, {
            value: String(zD),
            label: xD(`${Lz}coreStatStorage`),
            more: zD - (dD ? jk(sD - 1) : zD)
          })]
        }), kD.reward && (0, jU.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, jU.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: xD(`${Lz}coreRewardItem`)
          }), (0, jU.jsx)(Sz, {
            item: kD.reward,
            itemNames: UD
          })]
        }), kD.newDeposits.length > 0 && (0, jU.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, jU.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: xD(kD.newDeposits.length > 1 ? `${Lz}coreRewardDeposits` : `${Lz}coreRewardDeposit`)
          }), fz(kD).map((DD => {
            let [JD, FD] = DD;
            return (0, jU.jsx)(Sz, {
              item: JD,
              itemNames: UD,
              children: FD > 1 && ` \xd7${FD}`
            }, JD)
          }))]
        }), kD.unlocks.length > 0 && (0, jU.jsx)(qz, {
          items: kD.unlocks,
          itemNames: UD
        }), (0, jU.jsx)(cz, {
          tier: sD
        })]
      })
    }

    function cz(DD) {
      let {
        tier: JD
      } = DD;
      const {
        t: FD
      } = (0, rs.I)(), kD = Fs[JD];
      if (!kD) return null;
      const sD = Ds(JD, 0, 0).barrierMax !== Ds(JD - 1, 0, 0).barrierMax;
      return (0, jU.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, jU.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, jU.jsx)(Bs.c, {
            itemName: sD ? Ok.Chestplate : lk,
            amount: 0
          })
        }), FD(`${Lz}gearPerkLine`, {
          perk: FD(`${Lz}${kD}`)
        })]
      })
    }

    function Cz(DD, JD) {
      return null === DD ? JD : DD.value
    }

    function Zz(DD, JD, FD, kD) {
      return null === DD || FD - DD.atMs >= kD ? null : Object.is(DD.value, JD) ? DD.armed ? null : DD : DD.armed ? DD : {
        ...DD,
        armed: !0
      }
    }

    function Vz(DD, JD) {
      const FD = JD.filter((JD => {
        var FD;
        return !1 !== (null === (FD = DD.get(JD)) || void 0 === FD ? void 0 : FD.value)
      }));
      for (const [kD, sD] of DD) sD.value && !JD.includes(kD) && FD.push(kD);
      return FD
    }

    function bz(DD, JD) {
      const [FD, sD] = (0, kD.useState)((() => new Map)), UD = () => {
        sD((JD => function(DD, JD, FD, kD) {
          var sD;
          let UD = null;
          for (const [xD, dD] of DD) {
            const sD = Zz(dD, JD(xD), FD, kD);
            sD !== dD && (UD ??= new Map(DD), null === sD ? UD.delete(xD) : UD.set(xD, sD))
          }
          return null !== (sD = UD) && void 0 !== sD ? sD : DD
        }(JD, DD, Date.now(), Is.d)))
      };
      (0, kD.useEffect)((() => {
        UD()
      }), [JD]), (0, kD.useEffect)((() => {
        if (0 === FD.size) return;
        const DD = Math.min(...[...FD.values()].map((DD => DD.atMs))),
          JD = setTimeout(UD, Math.max(0, DD + Is.d - Date.now()) + 1);
        return () => {
          clearTimeout(JD)
        }
      }), [FD, JD]);
      return [FD, (JD, FD) => {
        sD((kD => {
          const sD = new Map(kD);
          return sD.set(JD, function(DD, JD, FD) {
            return {
              value: DD,
              atMs: FD,
              armed: !Object.is(DD, JD)
            }
          }(FD, DD(JD), Date.now())), sD
        }))
      }]
    }
    const Tz = "buildAFactory2Game:";

    function iz(DD) {
      let {
        message: JD,
        itemNames: FD
      } = DD;
      const sD = Sx(),
        {
          t: UD
        } = (0, rs.I)(),
        [xD, dD] = (0, kD.useState)(!1),
        [uD, pD] = function(DD) {
          const [JD, FD] = bz((JD => DD.includes(JD)), DD);
          return [Vz(JD, DD), FD]
        }(JD.baf2CoreBankPaused),
        zD = new Set(uD),
        jD = [...JD.baf2CoreBanked];
      for (const kD of zD) jD.some((DD => {
        let [JD] = DD;
        return JD === kD
      })) || jD.push([kD, 0]);
      return 0 === jD.length ? null : (0, jU.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, jU.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": xD,
          onClick: () => {
            dD(!xD)
          },
          children: [(0, jU.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: UD(`${Tz}coreBankedLater`)
          }), (0, jU.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: jD.map((DD => {
              let [JD, FD] = DD;
              const kD = zD.has(JD);
              return (0, jU.jsxs)("span", {
                className: ts()({
                  Paused: kD
                }),
                title: kD ? UD(`${Tz}coreBankPausedTag`) : void 0,
                children: [(0, jU.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, jU.jsx)(Bs.c, {
                    itemName: JD,
                    amount: 0
                  })
                }), FD, kD && (0, jU.jsx)(Gs.e, {
                  name: "pause"
                })]
              }, JD)
            }))
          }), (0, jU.jsx)(Gs.e, {
            name: xD ? "angle-up" : "angle-down"
          })]
        }), xD && (0, jU.jsxs)(jU.Fragment, {
          children: [(0, jU.jsx)("ul", {
            children: jD.map((DD => {
              let [JD, kD] = DD;
              const xD = zD.has(JD);
              return (0, jU.jsxs)("li", {
                children: [(0, jU.jsxs)(Sz, {
                  item: JD,
                  itemNames: FD,
                  children: [(0, jU.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: kD
                  }), xD && (0, jU.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: UD(`${Tz}coreBankPausedTag`)
                  })]
                }), (0, jU.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, jU.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === kD,
                    onClick: () => {
                      sD.send(LD, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: JD,
                        baf2CoreAmount: kD
                      })
                    },
                    children: UD(`${Tz}coreTake`)
                  }), (0, jU.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      sD.send(LD, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: JD
                      }), pD(JD, !xD)
                    },
                    children: UD(xD ? `${Tz}coreBankResume` : `${Tz}coreBankStop`)
                  })]
                })]
              }, JD)
            }))
          }), (0, jU.jsx)("p", {
            className: "Baf2CoreHint",
            children: UD(`${Tz}coreBankNote`)
          })]
        })]
      })
    }
    const mz = "buildAFactory2Game:";

    function Kz(DD) {
      const JD = Math.max(0, Math.floor(DD));
      return `${Math.floor(JD/60)}:${String(JD%60).padStart(2,"0")}`
    }

    function Ez(DD) {
      let {
        item: JD
      } = DD;
      return (0, jU.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, jU.jsx)(Bs.c, {
          itemName: JD,
          amount: 0
        })
      })
    }

    function Yz() {
      return (0, jU.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, jU.jsx)(Gs.e, {
          name: "bolt"
        })
      })
    }

    function Mz(DD) {
      let {
        charge: JD,
        hint: FD,
        itemNames: kD
      } = DD;
      const sD = Sx(),
        {
          t: UD
        } = (0, rs.I)(),
        [xD, dD, uD, pD, zD, jD, tD] = JD,
        [eD, yD] = function(DD) {
          var JD;
          const [FD, kD] = bz((() => DD), DD);
          return [Cz(null !== (JD = FD.get("")) && void 0 !== JD ? JD : null, DD), DD => {
            kD("", DD)
          }]
        }(tD),
        hD = eD === tD ? jD : !eD,
        rD = pD >= zD,
        GD = xD.find((DD => {
          let [, JD, FD] = DD;
          return FD < .9 * JD
        }));
      let BD = `${mz}coreChargeWaiting`,
        SD = {};
      return rD ? BD = `${mz}coreChargeDone` : eD ? BD = `${mz}coreChargeStopped` : hD && FD ? (BD = `${mz}${FD[0]}`, SD = {
        item: (0, Ps.c)(UD, FD[1])
      }) : hD && GD ? (BD = `${mz}coreChargeShort`, SD = {
        item: (0, Ps.c)(UD, GD[0])
      }) : hD && dD > 0 && !uD ? BD = `${mz}coreChargePower` : hD && (BD = `${mz}coreChargeRunning`), (0, jU.jsxs)("div", {
        className: ts()("Baf2CoreCharge", {
          Waiting: !hD && !rD,
          Done: rD
        }),
        children: [(0, jU.jsxs)("h4", {
          children: [UD(`${mz}coreChargeTitle`), (0, jU.jsx)("span", {
            children: UD(`${mz}coreChargeProgress`, {
              done: Kz(pD),
              need: Kz(zD)
            })
          })]
        }), (0, jU.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, jU.jsx)("div", {
            style: {
              width: 100 * Math.min(pD, zD) / zD + "%"
            }
          })
        }), (0, jU.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [xD.map((DD => {
            var JD;
            let [FD, sD, xD] = DD;
            const dD = xD >= .9 * sD;
            return (0, jU.jsxs)("li", {
              className: ts()({
                Done: dD,
                Short: hD && !dD
              }),
              children: [(0, jU.jsx)(Ez, {
                item: FD
              }), (0, jU.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, jU.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, jU.jsx)(Ls.d, {
                    text: null !== (JD = kD[FD]) && void 0 !== JD ? JD : FD
                  }), (0, jU.jsx)("span", {
                    children: UD(`${mz}coreChargeItem`, {
                      now: String(xD),
                      need: String(sD)
                    })
                  })]
                }), (0, jU.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, jU.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*xD/sD)}%`
                    }
                  })
                })]
              })]
            }, FD)
          })), dD > 0 && (0, jU.jsxs)("li", {
            className: ts()("Baf2CoreChargePower", {
              Short: hD && !uD
            }),
            children: [(0, jU.jsx)(Yz, {}), (0, jU.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, jU.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, jU.jsx)("span", {
                  children: UD(`${mz}coreChargePowerRow`, {
                    power: sJ(dD)
                  })
                })
              })
            })]
          })]
        }), (0, jU.jsx)("p", {
          className: "Baf2CoreHint",
          children: UD(BD, SD)
        }), !rD && (hD || eD) && (0, jU.jsx)("button", {
          type: "button",
          className: ts()("Baf2CoreChargeToggle", {
            Stopped: eD
          }),
          onClick: () => {
            sD.send(LD, {
              baf2CoreAction: "chargePause"
            }), yD(!eD)
          },
          children: UD(eD ? `${mz}coreChargeRestart` : `${mz}coreChargeStop`)
        })]
      })
    }

    function Nz(DD) {
      let {
        charge: JD,
        reached: FD,
        itemNames: kD
      } = DD;
      const {
        t: sD
      } = (0, rs.I)();
      return (0, jU.jsxs)("div", {
        className: ts()("Baf2CoreCharge", {
          Done: FD
        }),
        children: [(0, jU.jsxs)("h4", {
          children: [sD(`${mz}coreChargeTitle`), (0, jU.jsx)("span", {
            children: sD(`${mz}coreChargeSpecTime`, {
              time: Kz(JD.seconds)
            })
          })]
        }), (0, jU.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [JD.items.map((DD => {
            var JD;
            let {
              item: UD,
              amount: xD
            } = DD;
            return (0, jU.jsxs)("li", {
              className: ts()({
                Done: FD
              }),
              children: [(0, jU.jsx)(Ez, {
                item: UD
              }), (0, jU.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, jU.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, jU.jsx)(Ls.d, {
                    text: null !== (JD = kD[UD]) && void 0 !== JD ? JD : UD
                  }), (0, jU.jsx)("span", {
                    children: sD(`${mz}coreChargeSpecItem`, {
                      need: String(xD)
                    })
                  })]
                })
              })]
            }, UD)
          })), JD.powerPerS > 0 && (0, jU.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, jU.jsx)(Yz, {}), (0, jU.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, jU.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, jU.jsx)("span", {
                  children: sD(`${mz}coreChargePowerRow`, {
                    power: sJ(JD.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const az = "buildAFactory2Game:";

    function Rz(DD) {
      let {
        def: JD,
        reached: FD,
        banked: kD,
        itemNames: sD
      } = DD;
      const {
        t: UD
      } = (0, rs.I)();
      return (0, jU.jsx)("ul", {
        className: "Baf2CoreCost",
        children: JD.cost.map((DD => {
          let {
            item: JD,
            amount: xD
          } = DD;
          const dD = FD ? 0 : kD(JD);
          return (0, jU.jsx)("li", {
            children: (0, jU.jsx)(Sz, {
              item: JD,
              itemNames: sD,
              children: (0, jU.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: dD > 0 ? UD(`${az}coreBankedFor`, {
                  amount: String(dD),
                  total: String(xD)
                }) : `\xd7${xD}`
              })
            })
          }, JD)
        }))
      })
    }

    function Hz(DD, JD) {
      if (JD >= zD()) return DD(`${az}coreMaxTier`);
      const FD = pD[JD + 1];
      return FD && !FD.startsWith("upgradeCore") ? DD(`${az}coreGateQuest`, {
        quest: DD(`${az}quest_${FD}`)
      }) : DD(`${az}coreGateClosed`)
    }

    function oz() {
      const {
        t: DD
      } = (0, rs.I)(), JD = Sx(), FD = (0, kD.useRef)(null), sD = (0, kD.useRef)(Date.now());
      return Zp(!0, FD), (0, jU.jsx)("div", {
        ref: FD,
        className: "Baf2CoreGrow",
        children: (0, jU.jsx)(ux.q, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - sD.current >= 600 && JD.send(LD, {
              baf2CoreAction: "submit"
            })
          },
          children: DD(`${az}coreGrow`)
        })
      })
    }

    function gz(DD) {
      let {
        message: JD,
        itemNames: FD,
        next: kD
      } = DD;
      const sD = Sx(),
        {
          t: UD
        } = (0, rs.I)(),
        xD = JD.baf2CoreTier,
        dD = JD.baf2CoreReady,
        uD = JD.baf2CoreNeeds.filter((DD => {
          let [, JD, FD, kD] = DD;
          return kD > 0 && JD < FD
        })),
        pD = JD.baf2CoreNeeds.every((DD => {
          let [, JD, FD] = DD;
          return JD >= FD
        })),
        zD = JD.baf2CoreKeep;
      return (0, jU.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, jU.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [dD && (0, jU.jsx)(oz, {}), (0, jU.jsx)("h3", {
            children: UD(`${az}coreBring`)
          }), (0, jU.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: JD.baf2CoreNeeds.map((DD => {
              let [JD, kD, xD, dD] = DD;
              return (0, jU.jsxs)("li", {
                className: ts()({
                  Done: kD >= xD
                }),
                children: [(0, jU.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, jU.jsx)(Bs.c, {
                    itemName: JD,
                    amount: 0
                  })
                }), (0, jU.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, jU.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, jU.jsx)(Ls.d, {
                      text: FD[JD]
                    }), (0, jU.jsxs)("span", {
                      children: [kD, "/", xD]
                    })]
                  }), (0, jU.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, jU.jsx)("div", {
                      style: {
                        width: 100 * kD / xD + "%"
                      }
                    }), dD > 0 && (0, jU.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * dD / xD + "%"
                      }
                    })]
                  })]
                }), dD > 0 && kD < xD && (0, jU.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    sD.send(LD, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: JD
                    })
                  },
                  children: UD(`${az}coreDeposit`, {
                    amount: String(dD)
                  })
                })]
              }, JD)
            }))
          }), JD.baf2CoreCharge && (0, jU.jsx)(Mz, {
            charge: JD.baf2CoreCharge,
            hint: JD.baf2CoreChargeHint,
            itemNames: FD
          }), !dD && uD.length > 1 && (0, jU.jsx)(ux.q, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              sD.send(LD, {
                baf2CoreAction: "submit"
              })
            },
            children: UD(`${az}coreHandOver`)
          }), !dD && void 0 !== zD && (0, jU.jsx)("p", {
            className: "Baf2CoreHint",
            children: UD(`${az}coreKeepRest`, {
              item: (0, Ps.c)(UD, zD)
            })
          }), !dD && !pD && 0 === uD.length && void 0 === zD && (0, jU.jsx)("p", {
            className: "Baf2CoreHint",
            children: UD(`${az}coreNothingHeld`)
          }), (0, jU.jsx)(iz, {
            message: JD,
            itemNames: FD
          })]
        }), (0, jU.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jU.jsx)("h3", {
            children: UD(`${az}coreRewards`)
          }), (0, jU.jsx)(Iz, {
            def: kD,
            tier: xD + 1,
            itemNames: FD
          })]
        })]
      })
    }

    function vz(DD) {
      let {
        message: JD,
        itemNames: FD,
        shown: kD
      } = DD;
      const {
        t: sD
      } = (0, rs.I)(), UD = JD.baf2CoreTier, xD = GD(kD), dD = kD <= UD, uD = new Map(JD.baf2CoreBanked), pD = !BD(UD, SD(JD)) && kD === UD;
      return (0, jU.jsxs)("div", {
        className: ts()("Baf2CoreBody", {
          Locked: !dD
        }),
        children: [(0, jU.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jU.jsx)("h3", {
            children: sD(dD ? `${az}coreItTook` : `${az}coreItNeeds`)
          }), 0 === xD.cost.length && (0, jU.jsx)("p", {
            className: "Baf2CoreHint",
            children: sD(`${az}coreTierStart`)
          }), xD.cost.length > 0 && (0, jU.jsx)(Rz, {
            def: xD,
            reached: dD,
            banked: DD => {
              var JD;
              return function(DD, JD, FD, kD) {
                let sD = DD;
                for (let xD = JD + 2; xD <= FD; xD++) {
                  var UD;
                  const DD = GD(xD).cost.find((DD => DD.item === kD)),
                    JD = Math.min(sD, null !== (UD = null === DD || void 0 === DD ? void 0 : DD.amount) && void 0 !== UD ? UD : 0);
                  if (xD === FD) return JD;
                  sD -= JD
                }
                return 0
              }(null !== (JD = uD.get(DD)) && void 0 !== JD ? JD : 0, UD, kD, DD)
            },
            itemNames: FD
          }), xD.charge && (0, jU.jsx)(Nz, {
            charge: xD.charge,
            reached: dD,
            itemNames: FD
          }), pD && (0, jU.jsxs)(jU.Fragment, {
            children: [(0, jU.jsx)("p", {
              className: "Baf2CoreHint",
              children: Hz(sD, UD)
            }), (0, jU.jsx)(iz, {
              message: JD,
              itemNames: FD
            })]
          })]
        }), (0, jU.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jU.jsx)("h3", {
            children: sD(dD ? `${az}coreGave` : `${az}coreLockedRewards`)
          }), (0, jU.jsx)(Iz, {
            def: xD,
            tier: kD,
            itemNames: FD
          })]
        })]
      })
    }

    function Pz(DD, JD) {
      const {
        key: FD,
        params: kD
      } = eD(JD - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return DD(`${az}${FD}`, kD)
    }
    const lz = "buildAFactory2Game:",
      Oz = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Qz = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function Xz(DD) {
      let {
        view: JD,
        close: FD,
        askIslands: sD
      } = DD;
      const {
        t: UD
      } = (0, rs.I)(), [xD, dD] = (0, kD.useState)(!1);
      (0, kD.useEffect)((() => {
        if (!xD) return;
        const DD = window.setTimeout((() => {
          dD(!1)
        }), Is.d);
        return () => {
          window.clearTimeout(DD)
        }
      }), [xD]);
      const {
        message: uD,
        itemNames: pD
      } = JD, zD = uD.baf2CoreTier, jD = GD(zD), tD = BD(zD, SD(uD)), [hD, rD] = uD.baf2CoreMachines, [LD, fD] = uD.baf2CoreBelts, nD = uD.baf2CoreStorage, qD = uD.baf2CoreReady, [ID, cD] = (0, kD.useState)(null), CD = (null === ID || void 0 === ID ? void 0 : ID.at) === zD && ID.ready === qD ? ID.tier : tD ? zD + 1 : zD;
      let ZD = "coreTierLocked";
      CD <= zD ? ZD = "coreTierReached" : CD === zD + 1 && (ZD = "coreTierNext");
      const VD = UD(`${lz}${GD(CD).nameKey}`),
        bD = CD === zD + 1 ? tD : null,
        TD = eD(CD, {
          tier: ZD,
          stage: Oz[ZD],
          atomic: Qz[ZD]
        }),
        iD = UD(`${lz}${TD.key}`, {
          ...TD.params,
          name: VD
        }),
        mD = eD(zD, yD),
        KD = UD(`${lz}${mD.key}`, {
          ...mD.params,
          name: UD(`${lz}${jD.nameKey}`)
        });
      return (0, jU.jsx)(dx.d, {
        close: FD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, jU.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, jU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jU.jsxs)("div", {
              children: [(0, jU.jsx)("h2", {
                id: "baf2CoreTitle",
                children: UD(`${lz}coreTitle`)
              }), void 0 !== uD.baf2CoreIslandName && (0, jU.jsx)("p", {
                className: "Baf2CoreIsland",
                children: uD.baf2CoreIslandName
              }), (0, jU.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, jU.jsx)("span", {
                  children: KD
                }), (0, jU.jsx)("span", {
                  className: ts()({
                    Full: hD >= rD
                  }),
                  children: UD(`${lz}coreMachineCount`, {
                    amount: String(hD),
                    total: String(rD)
                  })
                }), (0, jU.jsx)("span", {
                  className: ts()({
                    Full: LD >= fD
                  }),
                  children: UD(`${lz}coreBeltCount`, {
                    amount: String(LD),
                    total: String(fD)
                  })
                }), void 0 !== nD && (0, jU.jsx)("span", {
                  className: ts()({
                    Full: nD[0] >= nD[1]
                  }),
                  children: UD(`${lz}coreStorageCount`, {
                    amount: String(nD[0]),
                    total: String(nD[1])
                  })
                })]
              })]
            }), (0, jU.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [uD.baf2CoreIslands && (0, jU.jsx)(ux.h, {
                className: "Baf2CoreIslandsButton",
                disabled: xD,
                onClick: () => {
                  dD(!0), sD()
                },
                children: UD(`${lz}islandsOpenButton`)
              }), (0, jU.jsx)(ux.m, {
                onClick: FD
              })]
            })]
          }), (0, jU.jsx)(Bz, {
            tier: zD,
            shown: CD,
            pe: DD => {
              cD({
                tier: DD,
                at: zD,
                ready: qD
              })
            }
          }), (0, jU.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [iD, CD > zD + 1 && (0, jU.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: Pz(UD, CD)
            })]
          }), 6 === CD && CD > zD && (0, jU.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: UD(`${lz}coreStagesNote`)
          }), 11 === CD && CD > zD && (0, jU.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: UD(`${lz}coreAtomicNote`)
          }), bD && (0, jU.jsx)(gz, {
            message: uD,
            itemNames: pD,
            next: bD
          }), !bD && (0, jU.jsx)(vz, {
            message: uD,
            itemNames: pD,
            shown: CD
          })]
        })
      })
    }
    const wz = {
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
    const Wz = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: Xs,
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

    function Az(DD) {
      return DD.baf2DropCometOreOnly ? "dropCometOre" : DD.baf2DropCometIsotope ? "seed" === DD.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Dj(DD) {
      let {
        message: JD,
        quests: FD,
        close: sD,
        leave: UD
      } = DD;
      const xD = Sx(),
        {
          t: dD
        } = (0, rs.I)(),
        uD = (0, Mp.i)(cs, FD.get()),
        pD = function(DD) {
          var JD;
          if (!bD(DD.tutorial)) return null;
          const FD = DD.rows.find((DD => DD.current)),
            kD = FD ? wz[FD.key] : void 0;
          return null !== (JD = null !== kD && void 0 !== kD ? kD : DD.side ? wz[DD.side.row.key] : void 0) && void 0 !== JD ? JD : null
        }(uD),
        zD = null === uD.tier || As(uD.tier),
        jD = zD ? Wz : Wz.filter((DD => {
          let {
            item: JD
          } = DD;
          return JD !== Xs
        })),
        [tD, eD] = (0, kD.useState)(null),
        yD = null !== tD && void 0 !== tD ? tD : !JD.baf2DropFoundSalvage && zD,
        hD = JD.baf2DropRuinDistance,
        rD = JD.baf2DropComet,
        GD = JD.baf2DropOldWorks,
        BD = JD.baf2DropGrove,
        LD = function(DD) {
          return 2 + Number(void 0 !== DD.baf2DropComet) + Number(!!DD.baf2DropOwedComet || void 0 !== DD.baf2DropOwedWaitMinutes) + Number(void 0 !== DD.baf2DropDigDistance) + Number(void 0 !== DD.baf2DropOldWorks) + Number(void 0 !== DD.baf2DropGrove)
        }(JD),
        SD = DD => {
          xD.send("baf2Drop", {
            baf2DropTo: DD
          }), UD()
        };
      let fD = dD("buildAFactory2Game:dropRuinNone");
      if (null !== hD) {
        let DD = JD.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        JD.baf2DropRuinOldWorks && (DD = "dropRuinOldWorks");
        const FD = void 0 === JD.baf2DropRuinCluster ? dD("buildAFactory2Game:dropRuinOpen") : dD("buildAFactory2Game:dropRuinCluster", {
          count: String(JD.baf2DropRuinCluster)
        });
        fD = `${dD(`buildAFactory2Game:${DD}`,{distance:String(hD)})} ${FD}`
      }
      let nD = dD("buildAFactory2Game:dropBelowDescription");
      void 0 !== JD.baf2DropBelowLook && (nD = dD("buildAFactory2Game:dropBelowLook", {
        look: dD(JD.baf2DropBelowLook)
      }));
      const qD = "buildAFactory2Game:wildsRegion_survivorGrove" === JD.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        ID = pU(dD, 60 * function(DD) {
          const [JD, FD] = (0, kD.useState)((() => Date.now())), [sD, UD] = (0, kD.useState)(JD);
          return (0, kD.useEffect)((() => {
            const DD = Date.now();
            FD(DD), UD(DD)
          }), [DD]), (0, kD.useEffect)((() => {
            const DD = window.setInterval((() => {
              UD(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(DD)
            }
          }), []), Math.max(1, DD.baf2DropRenewMinutes - Math.floor((sD - JD) / 6e4))
        }(JD)),
        cD = function(DD, JD, FD) {
          return "ruin" === DD && !FD || "owed" === DD && !JD.baf2DropOwedComet ? null : DD
        }(pD, JD, null !== hD),
        CD = function(DD) {
          for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
          return ts()("Baf2DropTile", ...FD, {
            Wanted: cD === DD
          })
        };
      return (0, jU.jsx)(dx.d, {
        close: sD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jU.jsxs)("section", {
          className: ts()("Baf2Panel Baf2DropMap", {
            Many: LD >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, jU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jU.jsxs)("div", {
              children: [(0, jU.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: dD("buildAFactory2Game:dropMapTitle")
              }), (0, jU.jsx)("p", {
                children: dD("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, jU.jsx)(ux.m, {
              onClick: sD
            })]
          }), (0, jU.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== rD && (0, jU.jsxs)(ux.F, {
              className: CD("comet", "Baf2DropComet"),
              onClick: () => {
                SD("comet")
              },
              children: [(0, jU.jsx)("strong", {
                children: dD("buildAFactory2Game:dropComet")
              }), (0, jU.jsx)("span", {
                children: dD(`buildAFactory2Game:${Az(JD)}`, {
                  distance: String(rD)
                })
              })]
            }), JD.baf2DropOwedComet && (0, jU.jsxs)(ux.F, {
              className: CD("owed", "Baf2DropComet"),
              onClick: () => {
                SD("owed")
              },
              children: [(0, jU.jsx)("strong", {
                children: dD("buildAFactory2Game:dropOwedComet")
              }), (0, jU.jsx)("span", {
                children: JD.baf2DropOwedIsotope ? dD("buildAFactory2Game:dropOwedIsotopeDescription") : dD("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== JD.baf2DropOwedWaitMinutes && (0, jU.jsxs)(ux.F, {
              className: CD("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, jU.jsx)("strong", {
                children: dD("buildAFactory2Game:dropOwedComet")
              }), (0, jU.jsx)("span", {
                children: dD("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(JD.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, jU.jsxs)(ux.h, {
              className: CD("below"),
              onClick: () => {
                SD("below")
              },
              children: [(0, jU.jsx)("strong", {
                children: dD("buildAFactory2Game:dropBelow")
              }), (0, jU.jsx)("span", {
                children: nD
              })]
            }), void 0 !== JD.baf2DropDigDistance && (0, jU.jsxs)(ux.v, {
              className: CD("dig"),
              onClick: () => {
                SD("dig")
              },
              children: [(0, jU.jsx)("strong", {
                children: dD("buildAFactory2Game:dropDig")
              }), (0, jU.jsx)("span", {
                children: dD("buildAFactory2Game:dropDigDescription", {
                  distance: String(JD.baf2DropDigDistance),
                  y: uU(JD.baf2DropDigY)
                })
              })]
            }), void 0 !== BD && (0, jU.jsxs)(ux.v, {
              className: CD("grove", "Baf2DropGrove"),
              onClick: () => {
                SD("grove")
              },
              children: [(0, jU.jsx)("strong", {
                children: dD("buildAFactory2Game:dropGrove")
              }), (0, jU.jsx)("span", {
                children: dD(`buildAFactory2Game:${qD}`, {
                  distance: String(BD)
                })
              })]
            }), (0, jU.jsxs)(ux.q, {
              className: CD("ruin"),
              disabled: null === hD,
              onClick: () => {
                SD("ruin")
              },
              children: [(0, jU.jsx)("strong", {
                children: dD("buildAFactory2Game:dropRuin")
              }), (0, jU.jsx)("span", {
                children: fD
              })]
            }), void 0 !== GD && (0, jU.jsxs)(ux.S, {
              className: CD("works"),
              onClick: () => {
                SD("works")
              },
              children: [(0, jU.jsx)("strong", {
                children: dD("buildAFactory2Game:dropOldWorks")
              }), (0, jU.jsx)("span", {
                children: dD("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(GD)
                })
              })]
            })]
          }), (0, jU.jsx)("p", {
            className: "Baf2DropRenew",
            children: dD("buildAFactory2Game:dropRenew", {
              time: ID
            })
          }), (0, jU.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: yD,
            onToggle: DD => {
              DD.currentTarget.open !== yD && eD(DD.currentTarget.open)
            },
            children: [(0, jU.jsx)("summary", {
              children: dD("buildAFactory2Game:dropSalvageWhat")
            }), (0, jU.jsx)("p", {
              children: dD("buildAFactory2Game:dropSalvageIntro")
            }), (0, jU.jsx)("ul", {
              children: jD.map((DD => {
                let {
                  item: JD,
                  nameKey: FD,
                  useKey: kD,
                  params: sD
                } = DD;
                return (0, jU.jsxs)("li", {
                  children: [(0, jU.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, jU.jsx)(Bs.c, {
                      itemName: JD,
                      amount: 0
                    })
                  }), (0, jU.jsxs)("span", {
                    children: [(0, jU.jsx)("strong", {
                      children: dD(FD)
                    }), ": ", dD(kD, sD)]
                  })]
                }, JD)
              }))
            })]
          })]
        })
      })
    }
    const Jj = "buildAFactory2Game:";

    function Fj(DD, JD) {
      return DD.sendIslandEdit(FJ, {
        baf2CoopAction: "leave",
        baf2IslandId: JD.baf2IslandId
      })
    }

    function kj(DD) {
      let {
        card: JD,
        canRename: FD,
        done: sD,
        t: UD
      } = DD;
      const xD = Sx(),
        [dD, uD] = (0, kD.useState)(JD.baf2IslandName),
        pD = Fp(dD),
        zD = "" === pD || kp(pD),
        jD = () => {
          !zD && FD && (pD !== JD.baf2IslandName ? sD(xD.sendIslandEdit(JJ, {
            baf2IslandsAction: "rename",
            baf2IslandId: JD.baf2IslandId,
            baf2IslandName: pD
          })) : sD(null))
        },
        tD = () => {
          sD(null)
        };
      return (0, jU.jsxs)("div", {
        className: "Baf2IslandForm",
        ...cp(tD),
        children: [(0, jU.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [UD(`${Jj}islandsRenameLabel`), (0, jU.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: dD,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Cp,
            onChange: DD => {
              uD(DD.target.value)
            },
            ...Ip(jD, tD)
          })]
        }), "" === pD && (0, jU.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: UD(`${Jj}islandsRenameEmpty`)
        }), kp(pD) && (0, jU.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: UD(`${Jj}islandsNameReserved`)
        }), (0, jU.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, jU.jsx)(ux.v, {
            disabled: zD || !FD,
            onClick: jD,
            children: UD(`${Jj}islandsRenameSave`)
          }), (0, jU.jsx)(ux.h, {
            onClick: tD,
            children: UD(`${Jj}islandsCancel`)
          })]
        })]
      })
    }

    function sj(DD) {
      let {
        card: JD,
        canDelete: FD,
        done: sD,
        t: UD
      } = DD;
      const xD = Sx(),
        [dD, uD] = (0, kD.useState)(""),
        pD = function(DD, JD) {
          return Fp(DD).toLowerCase() === Fp(JD).toLowerCase()
        }(dD, JD.baf2IslandName),
        zD = () => {
          pD && FD && sD(xD.sendIslandEdit(JJ, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: JD.baf2IslandId
          }))
        },
        jD = () => {
          sD(null)
        },
        tD = yp("name"),
        [eD, yD = ""] = UD(`${Jj}islandsDeleteConfirm`, {
          name: tD
        }).split(tD);
      return (0, jU.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...cp(jD),
        children: [(0, jU.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, jU.jsxs)("span", {
            children: [eD, (0, jU.jsx)("strong", {
              children: JD.baf2IslandName
            }), yD]
          }), (0, jU.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: dD,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Cp,
            onChange: DD => {
              uD(DD.target.value)
            },
            ...Ip(zD, jD)
          })]
        }), Sp(JD) && (0, jU.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: UD(`${Jj}islandsDeleteLeftBack`)
        }), (0, jU.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, jU.jsx)(ux.S, {
            disabled: !pD || !FD,
            onClick: zD,
            children: UD(`${Jj}islandsDeleteForGood`)
          }), (0, jU.jsx)(ux.h, {
            onClick: jD,
            children: UD(`${Jj}islandsCancel`)
          })]
        })]
      })
    }

    function Uj(DD) {
      let {
        members: JD,
        t: FD
      } = DD;
      const kD = JD.length;
      return (0, jU.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, jU.jsxs)("span", {
          children: [1 === kD ? FD(`${Jj}islandsPlayersOne`) : FD(`${Jj}islandsPlayers`, {
            count: String(kD)
          }), " "]
        }), JD.map(((DD, JD) => (0, jU.jsxs)("span", {
          className: ts()("Baf2IslandMember", {
            Here: DD.baf2MemberHere
          }),
          title: DD.baf2MemberHere ? FD(`${Jj}islandsPlayerHere`) : void 0,
          children: [DD.baf2MemberName, JD < kD - 1 ? ", " : ""]
        }, DD.baf2MemberKey)))]
      })
    }

    function xj(DD) {
      let {
        card: JD,
        answered: FD,
        nowMs: sD,
        t: UD
      } = DD;
      const xD = Sx(),
        [dD, uD] = (0, kD.useState)(new Map),
        pD = Sp(JD);
      if (!pD) return null;
      return (0, jU.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, jU.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: UD(`${Jj}islandsLeftTitle`)
        }), (0, jU.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: pD.left.map((DD => {
            const kD = DD.baf2LeftKey,
              zD = np(dD.get(kD), FD, sD),
              jD = function(DD) {
                return 1 === DD ? [`${Wu}islandsLeftItemsOne`] : [`${Wu}islandsLeftItems`, {
                  count: String(DD)
                }]
              }(DD.baf2LeftItems);
            return (0, jU.jsx)("li", {
              className: ts()("Baf2IslandPerson", {
                Pending: zD
              }),
              children: (0, jU.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, jU.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: DD.baf2LeftName
                }), (0, jU.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: UD(jD[0], jD[1])
                }), pD.claim && (0, jU.jsx)(ux.v, {
                  className: "Baf2IslandPersonButton",
                  disabled: zD,
                  onClick: () => {
                    (DD => {
                      const FD = xD.sendIslandEdit(FJ, {
                        baf2CoopAction: "claim",
                        baf2IslandId: JD.baf2IslandId,
                        baf2LeftKey: DD
                      });
                      uD((JD => new Map(JD).set(DD, {
                        atMs: Date.now(),
                        answer: FD
                      })))
                    })(kD)
                  },
                  children: UD(`${Jj}islandsClaim`)
                })]
              })
            }, kD)
          }))
        }), pD.goThere && (0, jU.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: UD(`${Jj}islandsClaimGoThere`)
        })]
      })
    }

    function dj(DD) {
      let {
        card: JD,
        view: FD,
        blocked: sD,
        maxIslands: UD,
        answered: xD,
        nowMs: dD,
        done: uD,
        openSocial: pD,
        t: zD
      } = DD;
      const jD = Sx(),
        [tD, eD] = (0, kD.useState)(new Map),
        [yD, hD] = (0, kD.useState)(new Map),
        [rD, GD] = (0, kD.useState)(null),
        BD = (0, kD.useRef)(null);
      Tp(BD);
      const LD = JD.baf2IslandId,
        SD = JD.baf2IslandCoop,
        fD = null !== SD && void 0 !== SD && SD.baf2CoopMembers.some((DD => DD.baf2MemberKey === rD)) ? rD : null,
        nD = function(DD, JD) {
          const FD = DD.baf2IslandCoop;
          return FD && fp(FD) || null !== JD ? void 0 : DD.baf2IslandInvitable
        }(JD, sD),
        qD = function(DD, JD) {
          const FD = DD.baf2IslandCoop;
          return FD && fp(FD) ? {
            key: `${Wu}islandsCoopFull`,
            params: {
              max: String(FD.baf2CoopMax)
            }
          } : void 0 !== DD.baf2IslandInvitable && null === JD || FD && !FD.baf2CoopManageHere ? null : "degraded" === JD || "stuck" === JD ? {
            key: `${Wu}islandsInviteNotLoaded`
          } : null === JD || function(DD) {
            return "notHome" === DD || "wilds" === DD || "visiting" === DD
          }(JD) || dp(JD) ? {
            key: `${Wu}islandsInviteGoThere`
          } : {
            key: `${Wu}islandsInviteBusy`
          }
        }(JD, sD),
        ID = () => {
          var DD;
          GD(null), null === (DD = BD.current) || void 0 === DD || DD.focus()
        };
      return (0, jU.jsxs)("div", {
        ref: BD,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...cp(null === fD ? uD : ID),
        children: [SD && (0, jU.jsxs)(jU.Fragment, {
          children: [(0, jU.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: zD(`${Jj}islandsPlayersTitle`, {
              count: String(SD.baf2CoopMembers.length),
              max: String(SD.baf2CoopMax)
            })
          }), (0, jU.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: SD.baf2CoopMembers.map(((DD, JD) => {
              const kD = DD.baf2MemberKey,
                sD = np(tD.get(kD), xD, dD);
              return (0, jU.jsxs)("li", {
                className: ts()("Baf2IslandPerson", {
                  Pending: sD
                }),
                children: [(0, jU.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, jU.jsx)("span", {
                    className: ts()("Baf2IslandPersonName", {
                      Here: DD.baf2MemberHere
                    }),
                    children: DD.baf2MemberName
                  }), DD.baf2MemberHere && (0, jU.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: zD(`${Jj}islandsPlayerHere`)
                  }), 0 === JD && (0, jU.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: zD(`${Jj}islandsPlayerOwner`)
                  }), FD.remove && JD > 0 && !sD && fD !== kD && (0, jU.jsx)(ux.T, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var DD;
                      GD(kD), null === (DD = BD.current) || void 0 === DD || DD.focus()
                    },
                    children: zD(`${Jj}islandsRemove`)
                  })]
                }), fD === kD && (0, jU.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, jU.jsx)("p", {
                    children: hp(zD, `${Jj}islandsRemoveConfirm`, {
                      player: DD.baf2MemberName
                    })
                  }), (0, jU.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, jU.jsx)(ux.S, {
                      onClick: () => {
                        (DD => {
                          const JD = jD.sendIslandEdit(FJ, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: LD,
                            baf2MemberKey: DD.baf2MemberKey
                          });
                          eD((FD => new Map(FD).set(DD.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: JD
                          }))), ID()
                        })(DD)
                      },
                      children: zD(`${Jj}islandsRemoveYes`)
                    }), (0, jU.jsx)(ux.h, {
                      onClick: ID,
                      children: zD(`${Jj}islandsCancel`)
                    })]
                  })]
                })]
              }, kD)
            }))
          })]
        }), (void 0 !== nD || null !== qD) && (0, jU.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: zD(`${Jj}islandsInviteTitle`)
        }), !SD && (void 0 !== nD || null !== qD) && (0, jU.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: zD(`${Jj}islandsInviteShareNote`)
        }), 0 === (null === nD || void 0 === nD ? void 0 : nD.length) && (0, jU.jsx)(uj, {
          openSocial: pD,
          t: zD
        }), void 0 !== nD && nD.length > 0 && (0, jU.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: nD.map((DD => {
            const JD = !0 === DD.baf2InvitableSent || np(yD.get(DD.baf2InvitableId), xD, dD);
            return (0, jU.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, jU.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, jU.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: DD.baf2InvitableName
                }), DD.baf2InvitableFull && !JD && (0, jU.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: zD(`${Jj}islandsInviteTheirFull`, {
                    max: String(UD)
                  })
                }), (JD || !DD.baf2InvitableFull) && (0, jU.jsx)(ux.v, {
                  className: "Baf2IslandPersonButton",
                  disabled: JD,
                  onClick: () => {
                    (DD => {
                      const JD = jD.sendIslandEdit(FJ, {
                        baf2CoopAction: "invite",
                        baf2IslandId: LD,
                        baf2InvitableId: DD
                      });
                      hD((FD => new Map(FD).set(DD, {
                        atMs: Date.now(),
                        answer: JD
                      })))
                    })(DD.baf2InvitableId)
                  },
                  children: zD(JD ? `${Jj}islandsInvited` : `${Jj}islandsInvite`)
                })]
              })
            }, DD.baf2InvitableId)
          }))
        }), qD && (0, jU.jsx)(Kp, {
          note: qD,
          t: zD
        }), (0, jU.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, jU.jsx)(ux.h, {
            onClick: uD,
            children: zD(`${Jj}islandsDone`)
          })
        })]
      })
    }

    function uj(DD) {
      let {
        openSocial: JD,
        t: FD
      } = DD;
      return (0, jU.jsxs)(jU.Fragment, {
        children: [(0, jU.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: FD(JD ? `${Jj}islandsInviteNobody` : `${Jj}islandsInviteNobodyGuest`)
        }), JD && (0, jU.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, jU.jsx)(ux.h, {
            onClick: JD,
            children: FD("socialBar:social")
          })
        })]
      })
    }

    function pj(DD) {
      let {
        className: JD,
        text: FD,
        ConfirmButton: sD,
        confirmLabel: UD,
        canConfirm: xD,
        send: dD,
        done: uD,
        t: pD
      } = DD;
      const zD = (0, kD.useRef)(null);
      Tp(zD);
      const jD = () => {
        uD(null)
      };
      return (0, jU.jsxs)("div", {
        ref: zD,
        tabIndex: -1,
        className: ts()("Baf2IslandForm", JD),
        ...cp(jD),
        children: [(0, jU.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: FD
        }), (0, jU.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, jU.jsx)(sD, {
            disabled: !xD,
            onClick: () => {
              xD && uD(dD())
            },
            children: UD
          }), (0, jU.jsx)(ux.h, {
            onClick: jD,
            children: pD(`${Jj}islandsCancel`)
          })]
        })]
      })
    }

    function zj(DD) {
      return "hidden" !== DD
    }

    function jj(DD) {
      var JD, FD;
      let {
        card: sD,
        keepOwn: UD,
        blocked: xD,
        maxIslands: dD,
        serverNowMs: uD,
        nowMs: pD,
        actions: zD,
        full: jD,
        waits: tD,
        answered: eD,
        mode: yD,
        setMode: hD,
        pending: rD,
        onSent: GD,
        switchTo: BD,
        leave: LD,
        coopOn: SD,
        openSocial: fD,
        t: nD
      } = DD;
      const qD = Sx(),
        ID = sD.baf2IslandActive,
        cD = ID ? null : function(DD, JD) {
          if (DD <= 0) return null;
          const FD = JD - DD;
          if (FD < sU) return [`${Wu}islandsPlayedJustNow`];
          if (FD < Au) return [`${Wu}islandsPlayedMinutes`, {
            minutes: String(Math.floor(FD / sU))
          }];
          if (FD < Dp) return [`${Wu}islandsPlayedHours`, {
            hours: String(Math.floor(FD / Au))
          }];
          const kD = Math.floor(FD / Dp);
          return 1 === kD ? [`${Wu}islandsPlayedDay`] : [`${Wu}islandsPlayedDays`, {
            days: String(kD)
          }]
        }(sD.baf2IslandLastPlayedMs, uD),
        CD = void 0 === (ZD = sD.baf2IslandItems) ? null : 0 === ZD ? [`${Wu}islandsItemsNone`] : 1 === ZD ? [`${Wu}islandsItemsOne`] : [`${Wu}islandsItems`, {
          count: String(ZD)
        }];
      var ZD;
      const VD = function(DD) {
          return DD ? 1 === DD ? [`${Wu}islandsWaitingOne`] : [`${Wu}islandsWaiting`, {
            count: String(DD)
          }] : null
        }(sD.baf2IslandWaiting),
        bD = sD.baf2IslandUnreadable,
        TD = sD.baf2IslandCoop,
        iD = Lp(sD, zD, UD, jD, SD, xD),
        mD = (0, kD.useRef)(null);
      Zp(null !== yD, mD);
      const KD = () => {
          var DD;
          hD(null), null === (DD = mD.current) || void 0 === DD || DD.focus()
        },
        ED = (DD, JD) => {
          KD(), null !== DD && GD(DD, JD)
        },
        YD = (DD, JD) => nD(`${Jj}${DD}`, {
          time: pU(nD, JD)
        });
      return (0, jU.jsxs)("li", {
        ref: mD,
        tabIndex: -1,
        className: ts()("Baf2IslandCard", {
          Active: ID,
          Pending: rD,
          Shared: void 0 !== TD
        }),
        children: [(0, jU.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, jU.jsx)("strong", {
            className: "Baf2IslandName",
            children: sD.baf2IslandName
          }), ID && (0, jU.jsx)("span", {
            className: "Baf2IslandBadge",
            children: nD(`${Jj}islandsOnThis`)
          }), TD && (0, jU.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: nD(`${Jj}islandsShared`)
          })]
        }), "member" === (null === TD || void 0 === TD ? void 0 : TD.baf2CoopRole) && (0, jU.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: hp(nD, `${Jj}islandsSharedBy`, {
            owner: TD.baf2CoopOwner
          })
        }), void 0 !== bD && (0, jU.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: nD("newer" === bD ? `${Jj}islandsUnreadable` : `${Jj}islandsDamaged`)
        }), "corrupt" === bD && jD && (0, jU.jsx)("p", {
          className: "Baf2IslandStats",
          children: nD(`${Jj}islandsDamagedFull`)
        }), void 0 === bD && (0, jU.jsxs)(jU.Fragment, {
          children: [(0, jU.jsx)(mp, {
            tier: sD.baf2IslandTier,
            t: nD
          }), (0, jU.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, jU.jsx)("span", {
              children: 1 === sD.baf2IslandQuestsDone ? nD(`${Jj}islandsQuestsDoneOne`) : nD(`${Jj}islandsQuestsDone`, {
                count: String(sD.baf2IslandQuestsDone)
              })
            }), (0, jU.jsx)("span", {
              children: 1 === sD.baf2IslandMachines ? nD(`${Jj}islandsMachinesOne`) : nD(`${Jj}islandsMachines`, {
                count: String(sD.baf2IslandMachines)
              })
            }), CD && (0, jU.jsx)("span", {
              children: nD(CD[0], CD[1])
            }), VD && (0, jU.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: nD(VD[0], VD[1])
            }), cD && (0, jU.jsx)("span", {
              children: nD(cD[0], cD[1])
            })]
          })]
        }), TD && void 0 === TD.baf2CoopState && "people" !== yD && (0, jU.jsx)(Uj, {
          members: TD.baf2CoopMembers,
          t: nD
        }), null === yD && (0, jU.jsx)(xj, {
          card: sD,
          answered: eD,
          nowMs: pD,
          t: nD
        }), iD.note && (0, jU.jsx)(Kp, {
          note: iD.note,
          className: ts()({
            Unreachable: void 0 !== (null === TD || void 0 === TD ? void 0 : TD.baf2CoopState)
          }),
          t: nD
        }), "rename" === yD && (0, jU.jsx)(kj, {
          card: sD,
          canRename: "enabled" === iD.rename,
          done: ED,
          t: nD
        }), "delete" === yD && (0, jU.jsx)(sj, {
          card: sD,
          canDelete: "enabled" === iD.delete,
          done: DD => {
            ED(DD, TD ? "delete" : void 0)
          },
          t: nD
        }), "people" === yD && (0, jU.jsx)(dj, {
          card: sD,
          view: iD,
          blocked: xD,
          maxIslands: dD,
          answered: eD,
          nowMs: pD,
          done: KD,
          openSocial: fD,
          t: nD
        }), "leave" === yD && (0, jU.jsx)(pj, {
          className: "Leave",
          text: hp(nD, `${Jj}islandsLeaveConfirm`, {
            island: sD.baf2IslandName,
            owner: null !== (JD = null === (FD = sD.baf2IslandCoop) || void 0 === FD ? void 0 : FD.baf2CoopOwner) && void 0 !== JD ? JD : ""
          }),
          ConfirmButton: ux.S,
          confirmLabel: nD(`${Jj}islandsLeaveYes`),
          canConfirm: "enabled" === iD.leave,
          send: () => Fj(qD, sD),
          done: DD => {
            ED(DD, "leave"), null !== DD && ID && LD()
          },
          t: nD
        }), "unshare" === yD && (0, jU.jsx)(pj, {
          className: "Unshare",
          text: hp(nD, `${Jj}islandsStopSharingConfirm`, {
            island: sD.baf2IslandName
          }),
          ConfirmButton: ux.v,
          confirmLabel: nD(`${Jj}islandsStopSharing`),
          canConfirm: "enabled" === iD.unshare,
          send: () => qD.sendIslandEdit(FJ, {
            baf2CoopAction: "unshare",
            baf2IslandId: sD.baf2IslandId
          }),
          done: DD => {
            ED(DD), null !== DD && LD()
          },
          t: nD
        }), null === yD && !rD && (0, jU.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": sD.baf2IslandName,
          children: [zj(iD.switch) && (0, jU.jsx)(ux.v, {
            disabled: "enabled" !== iD.switch,
            onClick: BD,
            children: "tryAgain" === iD.switchLabel ? nD(`${Jj}islandsTryAgain`) : tD.switch > 0 ? YD("islandsSwitchIn", tD.switch) : nD(`${Jj}islandsSwitch`)
          }), zj(iD.rename) && (0, jU.jsx)(ux.h, {
            disabled: "enabled" !== iD.rename,
            onClick: () => {
              hD("rename")
            },
            children: nD(`${Jj}islandsRename`)
          }), zj(iD.people) && (0, jU.jsx)(ux.h, {
            disabled: "enabled" !== iD.people,
            onClick: () => {
              hD("people")
            },
            children: nD("players" === iD.peopleLabel ? `${Jj}islandsPlayersButton` : `${Jj}islandsInviteButton`)
          }), zj(iD.unshare) && (0, jU.jsx)(ux.h, {
            disabled: "enabled" !== iD.unshare,
            onClick: () => {
              hD("unshare")
            },
            children: nD(`${Jj}islandsStopSharing`)
          }), zj(iD.dismiss) && (0, jU.jsx)(ux.h, {
            disabled: "enabled" !== iD.dismiss,
            onClick: () => {
              GD(Fj(qD, sD), "dismiss"), ID && LD()
            },
            children: nD(`${Jj}islandsDismiss`)
          }), zj(iD.leave) && (0, jU.jsx)(ux.T, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== iD.leave,
            onClick: () => {
              hD("leave")
            },
            children: ID && tD.switch > 0 ? YD("islandsLeaveIn", tD.switch) : nD(`${Jj}islandsLeave`)
          }), zj(iD.delete) && (0, jU.jsx)(ux.T, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== iD.delete,
            onClick: () => {
              hD("delete")
            },
            children: tD.change > 0 && iD.deleteWaits ? YD("islandsDeleteIn", tD.change) : nD(`${Jj}islandsDelete`)
          })]
        })]
      })
    }
    const tj = "buildAFactory2Game:";

    function ej(DD) {
      let {
        invite: JD,
        actions: FD,
        full: sD,
        maxIslands: UD,
        waitSeconds: xD,
        focus: dD,
        focused: uD,
        join: pD,
        decline: zD,
        t: jD
      } = DD;
      const [tD, eD] = (0, kD.useState)(!1), yD = (0, kD.useRef)(null);
      Zp(tD, yD), (0, kD.useEffect)((() => {
        var DD;
        dD && (eD(!0), null === (DD = yD.current) || void 0 === DD || DD.focus(), uD())
      }), [dD, uD]);
      const hD = function(DD, JD, FD, kD, sD) {
          return FD ? {
            join: !1,
            note: {
              key: `${Wu}islandsJoinTooMany`,
              params: {
                max: String(kD)
              }
            }
          } : DD.baf2InvitePlayers >= sD ? {
            join: !1,
            note: {
              key: `${Wu}islandsJoinFull`
            }
          } : {
            join: JD.switch,
            note: null
          }
        }(JD, FD, sD, UD, 10),
        rD = JD.baf2InviteIsland,
        GD = JD.baf2InvitePlayers,
        BD = () => {
          var DD;
          eD(!1), null === (DD = yD.current) || void 0 === DD || DD.focus()
        },
        LD = xD > 0 && null === hD.note ? jD(`${tj}islandsJoinIn`, {
          time: pU(jD, xD)
        }) : jD(`${tj}islandsJoin`);
      return (0, jU.jsxs)("li", {
        ref: yD,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...tD ? cp(BD) : {},
        children: [(0, jU.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, jU.jsx)("strong", {
            className: "Baf2IslandName",
            children: rD
          })
        }), (0, jU.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: hp(jD, `${tj}islandsInvitedBy`, {
            owner: JD.baf2InviteOwner
          })
        }), (0, jU.jsx)(mp, {
          tier: JD.baf2InviteTier,
          t: jD
        }), (0, jU.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, jU.jsx)("span", {
            children: 1 === GD ? jD(`${tj}islandsPlayersCountOne`) : jD(`${tj}islandsPlayersCount`, {
              count: String(GD)
            })
          })
        }), hD.note && (0, jU.jsx)(Kp, {
          note: hD.note,
          t: jD
        }), tD && (0, jU.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: hp(jD, `${tj}islandsJoinConfirm`, {
            island: rD
          })
        }), !tD && (0, jU.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": rD,
          children: [(0, jU.jsx)(ux.v, {
            disabled: !hD.join,
            onClick: () => {
              var DD;
              eD(!0), null === (DD = yD.current) || void 0 === DD || DD.focus()
            },
            children: LD
          }), (0, jU.jsx)(ux.h, {
            onClick: zD,
            children: jD(`${tj}islandsDecline`)
          })]
        }), tD && (0, jU.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, jU.jsx)(ux.v, {
            disabled: !hD.join,
            onClick: pD,
            children: jD(`${tj}islandsJoinYes`)
          }), (0, jU.jsx)(ux.h, {
            onClick: BD,
            children: jD(`${tj}islandsCancel`)
          })]
        })]
      })
    }

    function yj(DD) {
      let {
        invites: JD,
        actions: FD,
        full: kD,
        maxIslands: sD,
        waitSeconds: UD,
        focus: xD,
        focused: dD,
        leave: uD,
        declined: pD,
        t: zD
      } = DD;
      const jD = Sx();
      return (0, jU.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, jU.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: zD(`${tj}islandsInvitesTitle`)
        }), (0, jU.jsx)("ul", {
          className: "Baf2IslandCards",
          children: JD.map((DD => {
            const JD = DD.baf2InviteId;
            return (0, jU.jsx)(ej, {
              invite: DD,
              actions: FD,
              full: kD,
              maxIslands: sD,
              waitSeconds: UD,
              focus: xD === JD,
              focused: dD,
              join: () => {
                jD.send(FJ, {
                  baf2CoopAction: "accept",
                  baf2InviteId: JD
                }), uD()
              },
              decline: () => {
                jD.send(FJ, {
                  baf2CoopAction: "decline",
                  baf2InviteId: JD
                }), pD(JD)
              },
              t: zD
            }, JD)
          }))
        })]
      })
    }
    const hj = "buildAFactory2Game:";

    function rj(DD) {
      let {
        cards: JD,
        activeName: FD,
        canStart: sD,
        waitSeconds: UD,
        leave: xD,
        t: dD
      } = DD;
      const uD = Sx(),
        [pD, zD] = (0, kD.useState)(!1),
        [jD, tD] = (0, kD.useState)(""),
        eD = (0, kD.useRef)(null);
      Zp(pD, eD), (0, kD.useEffect)((() => {
        var DD;
        pD && (null === (DD = eD.current) || void 0 === DD || DD.focus())
      }), [pD]);
      const yD = sp(JD),
        hD = Fp(jD),
        rD = kp(hD),
        GD = () => {
          sD && !rD && (uD.send(JJ, {
            baf2IslandsAction: "new",
            baf2IslandName: hD === yD ? "" : hD
          }), xD())
        },
        BD = () => {
          var DD;
          zD(!1), null === (DD = eD.current) || void 0 === DD || DD.focus()
        };
      return (0, jU.jsxs)("li", {
        ref: eD,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...pD ? cp(BD) : {},
        children: [(0, jU.jsx)("strong", {
          className: "Baf2IslandName",
          children: dD(`${hj}islandsNewTitle`)
        }), !pD && (0, jU.jsx)("p", {
          className: "Baf2IslandStats",
          children: dD(`${hj}islandsNewNote`)
        }), pD && (0, jU.jsxs)(jU.Fragment, {
          children: [(0, jU.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: hp(dD, `${hj}islandsNewConfirm`, {
              name: FD
            })
          }), (0, jU.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [dD(`${hj}islandsNewNameLabel`), (0, jU.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: jD,
              placeholder: yD,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Cp,
              onChange: DD => {
                tD(DD.target.value)
              },
              ...Ip(GD, BD)
            })]
          }), rD && (0, jU.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: dD(`${hj}islandsNameReserved`)
          })]
        }), (0, jU.jsxs)("div", {
          className: ts()("Baf2IslandButtons", {
            Stacked: pD
          }),
          children: [(0, jU.jsx)(ux.v, {
            disabled: !sD || pD && rD,
            onClick: () => {
              if (!pD) return tD(yD), void zD(!0);
              GD()
            },
            children: UD > 0 ? dD(`${hj}islandsNewIn`, {
              time: pU(dD, UD)
            }) : dD(pD ? `${hj}islandsNewConfirmButton` : `${hj}islandsNew`)
          }), pD && (0, jU.jsx)(ux.h, {
            onClick: BD,
            children: dD(`${hj}islandsCancel`)
          })]
        })]
      })
    }

    function Gj(DD) {
      var JD, FD;
      let {
        message: sD,
        arrivedAtMs: UD,
        close: xD,
        leave: dD,
        openSocial: uD
      } = DD;
      const pD = Sx(),
        {
          t: zD
        } = (0, rs.I)(),
        jD = ip(1e3),
        [tD, eD] = (0, kD.useState)(null),
        [yD, hD] = (0, kD.useState)(new Map),
        [rD, GD] = (0, kD.useState)(new Set),
        BD = sD.baf2IslandCards,
        LD = function(DD, JD, FD, kD) {
          return (null !== DD && void 0 !== DD ? DD : []).filter((DD => JD + DD.baf2InviteLeftMs > FD && !kD.has(DD.baf2InviteId)))
        }(sD.baf2IslandsInvites, UD, jD, rD),
        SD = LD.map((DD => DD.baf2InviteId)).join(" "),
        fD = (0, kD.useRef)(null),
        nD = Vp(fD);
      bp(), (0, kD.useEffect)((() => {
        var DD, JD;
        null !== (DD = fD.current) && void 0 !== DD && DD.contains(document.activeElement) || (null === (JD = fD.current) || void 0 === JD || JD.focus())
      }), [sD, SD]), (0, kD.useEffect)((() => {
        hD((DD => function(DD, JD, FD, kD) {
          const sD = new Map;
          for (const UD of JD) {
            const JD = DD.get(UD.baf2IslandId);
            JD && (void 0 !== JD.untilGone || kD < JD.answer) && tp(JD, UD, FD) && sD.set(UD.baf2IslandId, JD)
          }
          return sD.size === DD.size ? DD : sD
        }(DD, sD.baf2IslandCards, Date.now(), sD.baf2IslandsAnswered)))
      }), [sD]);
      const qD = Jp(UD, sD.baf2IslandsWaitMs, jD),
        ID = sD.baf2IslandsBlocked,
        cD = pp(ID, qD),
        CD = function(DD, JD) {
          const FD = pp(DD, 0);
          return {
            switch: FD.switch ? JD : 0,
            change: FD.change ? JD : 0
          }
        }(ID, qD),
        ZD = BD.length >= sD.baf2IslandsMax,
        VD = BD.length > 0,
        bD = function(DD, JD, FD) {
          return DD + Math.max(0, FD - JD)
        }(sD.baf2IslandsNowMs, UD, jD),
        TD = null !== (JD = null === (FD = BD.find((DD => DD.baf2IslandActive))) || void 0 === FD ? void 0 : FD.baf2IslandName) && void 0 !== JD ? JD : "",
        iD = function(DD) {
          const JD = DD.filter(Bp).length;
          return JD <= 1 && JD < DD.length
        }(BD),
        mD = !0 === sD.baf2IslandsCoop,
        KD = function(DD, JD) {
          const FD = DD.find((DD => DD.baf2IslandActive)),
            kD = null === FD || void 0 === FD ? void 0 : FD.baf2IslandCoop;
          return FD && "member" === (null === kD || void 0 === kD ? void 0 : kD.baf2CoopRole) ? {
            key: `${Wu}islandsKeepOwnMember`,
            names: {
              owner: kD.baf2CoopOwner,
              island: FD.baf2IslandName
            }
          } : {
            key: JD ? `${Wu}islandsKeepOwn` : `${Wu}islandsKeepOwnSolo`
          }
        }(BD, mD),
        [ED, YD] = (0, kD.useState)(null);
      (0, kD.useEffect)((() => {
        void 0 !== sD.baf2IslandsFocusInvite && YD(sD.baf2IslandsFocusInvite)
      }), [sD]);
      const MD = (0, kD.useCallback)((() => {
          YD(null)
        }), []),
        ND = tD ? BD.find((DD => DD.baf2IslandId === tD.id)) : void 0,
        aD = tD && ND && "hidden" !== Lp(ND, cD, iD, ZD, mD, ID)[tD.mode] ? tD : null;
      return (0, jU.jsx)(dx.d, {
        close: xD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, jU.jsxs)("section", {
          ref: fD,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: nD ? {
            marginTop: `${nD.marginTop}px`,
            maxHeight: `${nD.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, jU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jU.jsxs)("div", {
              children: [(0, jU.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: zD(`${hj}islandsTitle`)
              }), VD && (0, jU.jsx)("p", {
                children: zD(`${hj}islandsSubtitle`, {
                  count: String(BD.length),
                  max: String(sD.baf2IslandsMax)
                })
              })]
            }), (0, jU.jsx)(ux.m, {
              ariaLabel: zD(`${hj}islandsClose`),
              onClick: xD
            })]
          }), (0, jU.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== ID && (0, jU.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: hp(zD, Up(ID, xp(BD)), {
                island: TD
              })
            }), VD && LD.length > 0 && (0, jU.jsx)(yj, {
              invites: LD,
              actions: cD,
              full: ZD,
              maxIslands: sD.baf2IslandsMax,
              waitSeconds: CD.switch,
              focus: ED,
              focused: MD,
              leave: dD,
              declined: DD => {
                GD((JD => new Set(JD).add(DD)))
              },
              t: zD
            }), VD && (0, jU.jsxs)(jU.Fragment, {
              children: [ZD && (0, jU.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: zD(`${hj}islandsFull`, {
                  max: String(sD.baf2IslandsMax)
                })
              }), (0, jU.jsx)("p", {
                className: "Baf2IslandsNote",
                children: hp(zD, KD.key, KD.names)
              }), (0, jU.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [BD.map((DD => {
                  const JD = DD.baf2IslandId;
                  return (0, jU.jsx)(jj, {
                    card: DD,
                    keepOwn: iD,
                    coopOn: mD,
                    openSocial: uD,
                    blocked: ID,
                    maxIslands: sD.baf2IslandsMax,
                    serverNowMs: bD,
                    nowMs: jD,
                    actions: cD,
                    full: ZD,
                    waits: CD,
                    answered: sD.baf2IslandsAnswered,
                    mode: (null === aD || void 0 === aD ? void 0 : aD.id) === JD ? aD.mode : null,
                    setMode: DD => {
                      eD(null === DD ? null : {
                        id: JD,
                        mode: DD
                      })
                    },
                    pending: tp(yD.get(JD), DD, jD),
                    onSent: (FD, kD) => {
                      hD((sD => {
                        const UD = {
                          atMs: Date.now(),
                          from: DD.baf2IslandName,
                          answer: FD
                        };
                        return new Map(sD).set(JD, kD ? {
                          ...UD,
                          untilGone: kD
                        } : UD)
                      }))
                    },
                    leave: dD,
                    switchTo: () => {
                      pD.send(JJ, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: JD
                      }), dD()
                    },
                    t: zD
                  }, JD)
                })), !ZD && (0, jU.jsx)(rj, {
                  cards: BD,
                  activeName: TD,
                  canStart: cD.change,
                  waitSeconds: CD.change,
                  leave: dD,
                  t: zD
                })]
              })]
            })]
          })]
        })
      })
    }
    var Bj = FD(4850);
    const Lj = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        rJ: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Sj = Object.keys(Lj),
      fj = new Set([...Object.keys(NJ), ...[...qJ.Press.recipes, ...qJ["Wire Mill"].recipes].map((DD => DD.output))]),
      nj = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      qj = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Ij = / Bar$|Alloy$/,
      cj = /Porkchop|Beef|Mutton|Venison|Steak/,
      Cj = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Zj = (0, kD.memo)((function(DD) {
      let {
        item: JD,
        name: FD,
        amount: kD,
        selected: sD,
        small: UD,
        onPick: xD
      } = DD;
      return (0, jU.jsxs)("button", {
        type: "button",
        className: ts()("Baf2TermTile", {
          On: sD,
          Small: UD
        }),
        "aria-label": `${FD}: ${kD}`,
        "aria-pressed": sD,
        onClick: () => {
          xD(JD)
        },
        children: [(0, jU.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, jU.jsx)(Bs.c, {
            itemName: JD,
            amount: 0
          })
        }), (0, jU.jsx)("span", {
          className: "Baf2TermCount",
          children: dU(kD, 1e4)
        }), !UD && (0, jU.jsx)("span", {
          className: "Baf2TermName",
          children: FD
        })]
      })
    }));

    function Vj(DD) {
      let {
        store: JD,
        close: FD,
        send: sD
      } = DD;
      const {
        t: UD
      } = (0, rs.I)(), {
        isTouchScreen: xD
      } = (0, xs.p)(["isTouchScreen"]);
      ! function(DD) {
        const [JD, FD] = (0, kD.useState)(DD.version);
        (0, kD.useEffect)((() => (FD(DD.version), DD.subscribe((() => {
          FD(DD.version)
        })))), [DD])
      }(JD);
      const [dD, uD] = (0, kD.useState)("all"), [pD, zD] = (0, kD.useState)(!1), [jD, tD] = (0, kD.useState)(""), [eD, yD] = (0, kD.useState)(""), [hD, rD] = (0, kD.useState)(null), [GD, BD] = (0, kD.useState)(!1), [LD, SD, fD] = function() {
        const DD = (0, kD.useRef)(null),
          [JD, FD] = (0, kD.useState)(!1),
          sD = () => {
            const JD = DD.current;
            FD(null !== JD && JD.scrollLeft + JD.clientWidth < JD.scrollWidth - 1)
          };
        return (0, kD.useEffect)(sD), (0, kD.useEffect)((() => {
          const JD = DD.current;
          if (!JD) return;
          const FD = new ResizeObserver(sD);
          return FD.observe(JD), () => {
            FD.disconnect()
          }
        }), []), [DD, JD, sD]
      }(), nD = (0, kD.useMemo)((() => new Map), [UD]), qD = DD => {
        let JD = nD.get(DD);
        return void 0 === JD && (JD = function(DD, JD) {
          const FD = /^(.+) \((.+)\)$/.exec(DD);
          return FD ? JD(FD[2], FD[1]) : DD
        }((0, Ps.c)(UD, DD), ((DD, JD) => UD("buildAFactory2Game:terminalTileKind", {
          kind: DD,
          base: JD
        }))), nD.set(DD, JD)), JD
      }, ID = JD.isReadOnly(), cD = GD && !ID, CD = JD.recent(), ZD = JD.items(), VD = eD.trim().toLowerCase(), bD = cD ? JD.heldItems(hD) : ("recent" === dD ? CD : ZD).filter((DD => {
        const JD = qD(DD);
        return ("all" === dD || "recent" === dD || function(DD) {
          return DU(DD) ? "farm" : nj.test(DD) ? "nuclear" : Ij.test(DD) ? "bars" : cj.test(DD) ? "farm" : qj.test(DD) ? "rJ" : fj.has(DD) ? "parts" : Cj.test(DD) ? "farm" : "other"
        }(DD) === dD) && ("" === VD || JD.toLowerCase().includes(VD)) && ("" === jD || JD.toUpperCase().startsWith(jD))
      })), TD = new Set(ZD.map((DD => qD(DD).charAt(0).toUpperCase()))), iD = DD => cD ? JD.heldAmount(DD) : JD.amount(DD), mD = !cD && "recent" !== dD && CD.length > 0, KD = function(DD, JD) {
        return null !== DD && JD.includes(DD) ? DD : null
      }(hD, mD ? [...bD, ...CD] : bD), ED = null === KD ? 0 : JD.amount(KD), YD = null === KD ? 0 : iD(KD), MD = (0, kD.useCallback)((DD => {
        rD((JD => JD === DD ? null : DD))
      }), []), ND = DD => YD > 0 || cD && null === KD && "fill" === DD && bD.length > 0, aD = cD ? [
        ["one", UD("buildAFactory2Game:terminalStoreOne")],
        ["stack", UD("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", UD(null === KD ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", UD("buildAFactory2Game:terminalTakeOne")],
        ["stack", UD("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", UD("buildAFactory2Game:terminalFill")]
      ], RD = cD ? UD("buildAFactory2Game:terminalStoreEmpty") : "" !== jD ? UD("buildAFactory2Game:terminalEmptyLetter", {
        letter: jD
      }) : "" !== VD ? UD("buildAFactory2Game:terminalEmptySearch", {
        query: eD
      }) : UD("buildAFactory2Game:terminalEmpty");
      return (0, jU.jsx)(dx.d, {
        close: FD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, jU.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, jU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jU.jsxs)("div", {
              children: [(0, jU.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: UD(JD.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, jU.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, jU.jsx)("span", {
                  className: ts()({
                    Off: cD
                  }),
                  children: UD("buildAFactory2Game:terminalSubtitle", {
                    count: String(JD.siloCount())
                  })
                }), !ID && (0, jU.jsx)("span", {
                  className: ts()({
                    Off: !cD
                  }),
                  children: UD("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !ID && (0, jU.jsx)(Bj.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: UD("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: UD("buildAFactory2Game:terminalModeStore")
              }],
              value: cD ? "store" : "take",
              onChange: DD => {
                BD("store" === DD), rD(null)
              },
              ariaLabel: UD("buildAFactory2Game:terminalModes")
            }), (0, jU.jsx)(ux.m, {
              onClick: FD
            })]
          }), (0, jU.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, jU.jsxs)("div", {
              className: ts()("Baf2TermTools", {
                Hidden: cD
              }),
              children: [(0, jU.jsx)("div", {
                ref: LD,
                className: ts()("Baf2TermChips", {
                  MoreRight: SD
                }),
                onScroll: fD,
                children: pD ? (0, jU.jsxs)(jU.Fragment, {
                  children: [(0, jU.jsx)("button", {
                    type: "button",
                    "aria-label": UD("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      zD(!1), tD("")
                    },
                    children: "\u2190"
                  }), [...TD].sort().map((DD => (0, jU.jsx)("button", {
                    type: "button",
                    className: ts()({
                      On: jD === DD
                    }),
                    onClick: () => {
                      tD(jD === DD ? "" : DD)
                    },
                    children: DD
                  }, DD)))]
                }) : (0, jU.jsxs)(jU.Fragment, {
                  children: [(0, jU.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      zD(!0)
                    },
                    children: UD("buildAFactory2Game:terminalLetters")
                  }), Sj.map((DD => (0, jU.jsx)("button", {
                    type: "button",
                    className: ts()({
                      On: dD === DD
                    }),
                    onClick: () => {
                      uD(DD)
                    },
                    children: UD(Lj[DD])
                  }, DD)))]
                })
              }), !xD && (0, jU.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: eD,
                placeholder: UD("buildAFactory2Game:terminalSearch"),
                "aria-label": UD("buildAFactory2Game:terminalSearch"),
                onChange: DD => {
                  yD(DD.target.value)
                },
                onKeyDown: DD => {
                  DD.stopPropagation()
                }
              }), (0, jU.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": UD("buildAFactory2Game:terminalResort"),
                title: UD("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  JD.resort()
                },
                children: "\u21c5"
              })]
            }), mD && (0, jU.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, jU.jsx)("span", {
                children: UD(Lj.recent)
              }), CD.map((DD => (0, jU.jsx)(Zj, {
                item: DD,
                name: qD(DD),
                amount: JD.amount(DD),
                selected: KD === DD,
                small: !0,
                onPick: MD
              }, DD)))]
            }), (0, jU.jsx)("div", {
              className: "Baf2TermTiles",
              children: bD.length > 0 ? bD.map((DD => (0, jU.jsx)(Zj, {
                item: DD,
                name: qD(DD),
                amount: iD(DD),
                selected: KD === DD,
                onPick: MD
              }, DD))) : (0, jU.jsx)("p", {
                className: "Baf2TermEmpty",
                children: RD
              })
            }), (0, jU.jsxs)("div", {
              className: ts()("Baf2TermActions", {
                Hidden: cD && 0 === bD.length
              }),
              children: [(0, jU.jsx)("span", {
                className: "Baf2TermPicked",
                children: ID ? (0, jU.jsxs)(jU.Fragment, {
                  children: [null !== KD && ED > 0 ? qD(KD) : UD("buildAFactory2Game:terminalVisiting"), (0, jU.jsx)("small", {
                    children: UD("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== KD ? (0, jU.jsxs)(jU.Fragment, {
                  children: [qD(KD), (0, jU.jsx)("small", {
                    children: UD("buildAFactory2Game:terminalStored", {
                      amount: ED.toLocaleString()
                    })
                  })]
                }) : UD(cD ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !ID && aD.map((DD => {
                let [FD, kD] = DD;
                const UD = "fill" === FD ? ux.q : ux.h;
                return (0, jU.jsx)(UD, {
                  className: "Baf2TermTake",
                  disabled: !ND(FD),
                  onClick: () => {
                    (DD => {
                      ND(DD) && sD(null === KD ? JD.putAll() : cD ? JD.put(DD, KD) : JD.take(DD, KD))
                    })(FD)
                  },
                  children: kD
                }, FD)
              }))]
            })]
          })]
        })
      })
    }

    function bj(DD) {
      let {
        kind: JD,
        icon: FD,
        label: kD,
        number: sD,
        preview: UD,
        note: xD,
        tone: dD = null,
        share: uD,
        onExplain: pD
      } = DD;
      return (0, jU.jsxs)("button", {
        type: "button",
        className: ts()("NxLane", JD, {
          Warn: "warn" === dD,
          Danger: "danger" === dD
        }),
        onClick: pD,
        children: [(0, jU.jsxs)("span", {
          className: "NxLaneHead",
          children: [FD, (0, jU.jsx)("span", {
            className: "NxLaneLabel",
            children: kD
          })]
        }), (0, jU.jsxs)("span", {
          className: "NxLaneNum",
          children: [sD, UD && (0, jU.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", UD]
          })]
        }), (0, jU.jsx)("span", {
          className: "NxLaneNote",
          children: xD
        }), void 0 !== uD && (0, jU.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, uD)) + "%"
          }
        })]
      })
    }

    function Tj(DD) {
      let {
        kind: JD,
        step: FD,
        short: kD,
        planned: sD
      } = DD;
      return (0, jU.jsx)("i", {
        className: ts()("NxPipe", JD, `Step${FD}`, {
          Short: kD,
          Planned: sD
        }),
        "aria-hidden": "true"
      })
    }

    function ij(DD) {
      let {
        max: JD,
        bands: FD,
        ticks: kD,
        now: sD,
        settle: UD,
        settleTone: xD,
        onExplain: dD
      } = DD;
      const uD = DD => Math.max(0, Math.min(JD, DD)) / JD * 100 + "%";
      let pD = 0;
      return (0, jU.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: dD,
        children: [(0, jU.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [FD.map((DD => {
            const JD = {
              bottom: uD(pD),
              height: `calc(${uD(DD.upTo)} - ${uD(pD)})`
            };
            return pD = DD.upTo, (0, jU.jsx)("i", {
              className: ts()("NxGaugeBand", DD.kind),
              style: JD
            }, DD.kind)
          })), null !== sD && (0, jU.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: uD(sD)
            }
          }), void 0 !== UD && null !== UD && (0, jU.jsx)("i", {
            className: ts()("NxGaugeSettle", {
              Bad: "bad" === xD
            }),
            style: {
              bottom: uD(UD)
            }
          })]
        }), (0, jU.jsx)("span", {
          className: "NxGaugeTicks",
          children: kD.map((DD => (0, jU.jsx)("small", {
            style: {
              bottom: uD(DD)
            },
            children: DD
          }, DD)))
        })]
      })
    }

    function mj(DD) {
      const [JD, FD] = (0, kD.useState)(null), [sD, UD] = (0, kD.useState)((() => {
        try {
          return null === window.localStorage.getItem(DD)
        } catch {
          return !1
        }
      })), xD = (0, kD.useRef)(null);
      (0, kD.useEffect)((() => () => {
        null !== xD.current && clearTimeout(xD.current)
      }), []);
      const dD = (0, kD.useCallback)((JD => {
          FD(JD), UD(!1);
          try {
            window.localStorage.setItem(DD, "1")
          } catch {}
          null !== xD.current && clearTimeout(xD.current), xD.current = setTimeout((() => {
            xD.current = null, FD(null)
          }), 5e3)
        }), [DD]),
        uD = (0, kD.useCallback)(((JD, FD) => {
          const kD = `${DD}:${JD}`;
          try {
            if (null !== window.localStorage.getItem(kD)) return;
            window.localStorage.setItem(kD, "1")
          } catch {
            return
          }
          dD(FD)
        }), [dD, DD]);
      return {
        explained: JD,
        hinting: sD,
        explain: dD,
        explainOnce: uD
      }
    }

    function Kj(DD) {
      let {
        text: JD,
        tone: FD,
        explained: kD
      } = DD;
      return (0, jU.jsxs)("p", {
        className: ts()("NxStatus", null === kD ? FD : "Explain"),
        "aria-live": "polite",
        children: [null !== kD && (0, jU.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== kD && void 0 !== kD ? kD : JD]
      })
    }
    const Ej = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Yj(DD, JD) {
      const FD = Number(DD[JD]);
      return 1 === FD || 2 === FD || 3 === FD ? FD : 0
    }

    function Mj(DD) {
      return !!Uu("reactor", DD.baf2RxNeed) || void 0 !== DD.baf2RxLayout && DD.baf2RxNeed.some((DD => {
        let [JD, FD] = DD;
        return FD > 0 && Ej.includes(JD)
      }))
    }
    const Nj = "buildAFactory2Game:";

    function aj(DD) {
      let {
        status: JD,
        store: FD,
        busy: kD
      } = DD;
      const {
        t: sD
      } = (0, rs.I)();
      return function(DD) {
        return 0 !== (DD.baf2RxFlags & YD) && (!DD.baf2RxFormed || void 0 !== DD.baf2RxLayout)
      }(JD) ? (0, jU.jsx)(ux.q, {
        disabled: !Mj(JD) || kD,
        onClick: () => {
          FD.tap("fill", (() => {
            FD.send("fill")
          }))
        },
        children: sD(void 0 !== JD.baf2RxLayout ? `${Nj}rxFillLayout` : `${Nj}rxFill`)
      }) : null
    }

    function Rj(DD) {
      let {
        status: JD,
        store: FD,
        readOnly: sD,
        bare: UD = !1
      } = DD;
      const {
        t: xD
      } = (0, rs.I)(), dD = JD.baf2RxLayout, [uD, pD, zD] = JD.baf2RxDims, jD = (0, kD.useMemo)((() => {
        if (void 0 === dD) return 0;
        const DD = Uint8Array.from(dD, ((DD, JD) => Yj(dD, JD)));
        return Ed([uD - 2, pD - 2, zD - 2], DD).max
      }), [dD, uD, pD, zD]);
      return void 0 === dD ? null : (0, jU.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!UD && (0, jU.jsx)("span", {
          className: "Baf2RxHint",
          children: xD(`${Nj}rxLayoutLine`, {
            amount: tu(jD)
          })
        }), !sD && (0, jU.jsx)(ux.h, {
          onClick: () => {
            FD.send("layout", 0)
          },
          children: xD(`${Nj}rxLayoutHide`)
        })]
      })
    }
    const Hj = "buildAFactory2Game:",
      oj = {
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

    function gj(DD) {
      let {
        id: JD,
        title: FD,
        body: kD,
        bodyParams: sD,
        yes: UD,
        cancel: xD,
        confirm: dD
      } = DD;
      const {
        t: uD
      } = (0, rs.I)();
      return (0, jU.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": JD,
        children: [(0, jU.jsx)("h3", {
          id: JD,
          children: uD(FD)
        }), (0, jU.jsx)("p", {
          children: uD(kD, sD)
        }), (0, jU.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, jU.jsx)(ux.l, {
            onClick: xD,
            children: uD(`${Hj}rxCancel`)
          }), (0, jU.jsx)(ux.S, {
            onClick: dD,
            children: uD(UD)
          })]
        })]
      })
    }

    function vj(DD) {
      const [JD, FD] = (0, kD.useState)((() => DD.get()));
      return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
        FD(DD.get())
      })))), [DD]), JD
    }

    function Pj(DD) {
      let {
        kind: JD,
        cap: FD,
        busy: sD = !1,
        whyNot: UD = null,
        apart: xD
      } = DD;
      const {
        t: dD
      } = (0, rs.I)(), [uD, pD] = (0, kD.useState)(!1), zD = null !== UD, jD = (0, kD.useRef)(null);
      if ((0, kD.useEffect)((() => {
          zD && pD(!1)
        }), [zD]), (0, kD.useLayoutEffect)((() => {
          var DD;
          const JD = null === (DD = jD.current) || void 0 === DD ? void 0 : DD.firstElementChild;
          zD ? null === JD || void 0 === JD || JD.setAttribute("aria-disabled", "true") : sD || null === JD || void 0 === JD || JD.removeAttribute("aria-disabled")
        })), !uD || zD) return (0, jU.jsx)("span", {
        ref: jD,
        className: "Baf2RxApartWrap",
        children: (0, jU.jsx)(ux.l, {
          disabled: sD,
          className: ts()({
            Baf2RxNotYet: zD
          }),
          onClick: () => {
            UD ? UD() : pD(!0)
          },
          children: dD(`${Hj}rxApart`)
        })
      });
      const tD = "battery" === JD,
        eD = void 0 === FD ? `${Hj}batApartConfirmBodyPlan` : `${Hj}batApartConfirmBody`;
      return (0, jU.jsx)(gj, {
        id: `baf2ApartTitle_${JD}`,
        title: tD ? `${Hj}batApartConfirmTitle` : `${Hj}rxApartConfirmTitle`,
        body: tD ? eD : `${Hj}rxApartConfirmBody`,
        bodyParams: void 0 === FD ? void 0 : {
          cap: FD
        },
        yes: `${Hj}rxApart`,
        cancel: () => {
          pD(!1)
        },
        confirm: () => {
          pD(!1), xD()
        }
      })
    }

    function lj(DD) {
      let {
        mood: JD,
        big: FD
      } = DD;
      const kD = oj[JD],
        sD = [];
      return kD.rows.forEach(((DD, JD) => {
        for (let FD = 0; FD < DD.length; FD++) "." !== DD[FD] && sD.push((0, jU.jsx)("rect", {
          x: FD + 1,
          y: JD + 1,
          width: 1,
          height: 1,
          fill: "w" === DD[FD] ? "#8fd3ff" : kD.colour
        }, `${FD},${JD}`))
      })), (0, jU.jsxs)("svg", {
        className: ts()("Baf2RxFace", {
          Big: FD,
          Alarm: "alarm" === JD
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, jU.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, jU.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), sD]
      })
    }

    function Oj(DD) {
      return xU(DD, "+").replace("+", "")
    }

    function Qj(DD) {
      let {
        kind: JD,
        dims: FD,
        cap: kD,
        disabled: sD,
        compact: UD,
        resize: xD
      } = DD;
      const {
        t: dD
      } = (0, rs.I)(), {
        min: uD,
        max: pD
      } = VF(JD), zD = Math.min(kD, pD), jD = [`${Hj}rxWide`, `${Hj}rxTall`, `${Hj}rxDeep`], tD = {
        w: String(FD[0]),
        h: String(FD[1]),
        d: String(FD[2]),
        blocks: String(ju(JD, FD))
      };
      return (0, jU.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, jU.jsx)("div", {
          className: "Baf2RxSteppers",
          children: FD.map(((DD, JD) => {
            const UD = kD => {
                const sD = [FD[0], FD[1], FD[2]];
                sD[JD] = DD + kD, xD(sD)
              },
              tD = DD >= zD;
            return (0, jU.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, jU.jsx)("button", {
                type: "button",
                "aria-label": dD(`${Hj}rxSmaller`),
                disabled: sD || DD <= uD,
                onClick: () => {
                  UD(-1)
                },
                children: "\u2212"
              }), (0, jU.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [DD, (0, jU.jsx)("small", {
                  children: dD(jD[JD])
                })]
              }), (0, jU.jsx)("button", {
                type: "button",
                "aria-label": dD(`${Hj}rxBigger`),
                disabled: sD || tD,
                onClick: () => {
                  UD(1)
                },
                children: tD && kD < pD ? "\ud83d\udd12" : "+"
              })]
            }, jD[JD])
          }))
        }), !UD && (0, jU.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === JD ? dD(`${Hj}rxSizeLine`, {
            ...tD,
            water: String(zu(FD))
          }) : dD(`${Hj}batSizeLine`, tD)
        })]
      })
    }

    function Xj(DD) {
      let {
        on: JD,
        label: FD,
        disabled: kD,
        locked: sD,
        pending: UD,
        toggle: xD
      } = DD;
      return (0, jU.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": JD,
        disabled: kD,
        "aria-disabled": sD || void 0,
        className: ts()("Baf2RxSwitch", {
          On: JD,
          Locked: sD,
          Pending: UD
        }),
        onClick: xD,
        children: [(0, jU.jsx)("span", {
          className: "Baf2RxKnob"
        }), FD]
      })
    }
    const wj = "buildAFactory2Game:",
      Wj = .95;

    function Aj(DD, JD) {
      return 0 !== (DD.baf2RxFlags & JD)
    }

    function Dt(DD) {
      return "cryo" === DD ? UJ.q : UJ.r
    }

    function Jt(DD) {
      var JD, FD, kD, sD, UD, xD, dD, uD, pD;
      return DD.baf2RxCryo ? {
        st: "cryo",
        usePerS: null !== (sD = DD.baf2RxCryoUse) && void 0 !== sD ? sD : 0,
        needPerS: null !== (UD = DD.baf2RxCryoNeed) && void 0 !== UD ? UD : 0,
        inPerS: null !== (xD = DD.baf2RxCryoIn) && void 0 !== xD ? xD : 0,
        stored: null !== (dD = DD.baf2RxCryoStored) && void 0 !== dD ? dD : 0,
        makersShort: null !== (uD = DD.baf2RxMixersShort) && void 0 !== uD ? uD : 0,
        waterBeside: null !== (pD = DD.baf2RxWaterUse) && void 0 !== pD ? pD : 0,
        pct: DD.baf2RxWater
      } : {
        st: "water",
        usePerS: null !== (JD = DD.baf2RxWaterUse) && void 0 !== JD ? JD : 0,
        needPerS: null !== (FD = DD.baf2RxWaterNeed) && void 0 !== FD ? FD : 0,
        inPerS: DD.baf2RxWaterIn,
        stored: DD.baf2RxWaterStored,
        makersShort: null !== (kD = DD.baf2RxCondensersShort) && void 0 !== kD ? kD : 0,
        waterBeside: 0,
        pct: DD.baf2RxWater
      }
    }

    function Ft(DD) {
      const JD = "running" === DD.baf2RxState || "idle" === DD.baf2RxState;
      return DD.baf2RxFormed && DD.baf2RxTarget !== DD.baf2RxThrottle && JD ? kt(DD, DD.baf2RxTarget) : null
    }

    function kt(DD, JD) {
      const [FD, kD, sD, , , , UD, , xD] = DD.baf2RxStats, dD = Aj(DD, KD), uD = Jt(DD), pD = uD.pct / 100, {
        gen: zD,
        out: jD,
        load: tD
      } = function(DD, JD, FD, kD) {
        const sD = FD ? Cd : 1,
          UD = Math.min(DD.fuelHeat * sD * Math.max(0, Math.min(1, JD)), DD.size * sD);
        return {
          gen: UD,
          out: UD,
          load: Od(UD, DD.cooling, kD)
        }
      }({
        fuelHeat: FD,
        cooling: kD,
        size: sD
      }, JD / 100, dD, pD), eD = Xd(UD || Kd(...DD.baf2RxDims)), yD = DD.baf2RxHeat, hD = Math.abs(tD - yD), rD = function(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UJ.r;
        const UD = FD ? Cd : 1,
          xD = Math.min(DD.fuelHeat * UD * JD / 100, DD.size * UD),
          dD = xD,
          uD = DD.fuelHeat * UD,
          pD = DD.cooling * ld(kD.pct / 100),
          zD = uD > 0 && pD < DD.size * UD ? Math.floor(100 * pD / uD) : 100,
          jD = xD * sD - kD.inPerS;
        return {
          out: dD,
          hotAbove: zD >= 100 ? null : Math.max(0, zD),
          waterSecs: kD.pct >= 100 && jD > 1e-6 ? Math.max(0, kD.stored) / jD : null
        }
      }({
        fuelHeat: FD,
        cooling: kD,
        size: sD
      }, JD, dD, {
        pct: uD.pct,
        inPerS: uD.inPerS,
        stored: uD.stored
      }, Dt(uD.st));
      return {
        pct: JD,
        out: jD,
        coolPerS: zD * Dt(uD.st),
        pelletsPerMin: xD > 0 ? jD / xD * 60 : 0,
        settle: tD,
        settleS: hD > 2 ? eD * Math.log(hD / 2) : 0,
        overheatS: tD > 100 && yD < 100 ? eD * Math.log((tD - yD) / (tD - 100)) : null,
        hotAbove: rD.hotAbove,
        coolantSecs: rD.waterSecs
      }
    }

    function st(DD) {
      return DD.baf2RxThrottle <= 0 && "running" !== DD.baf2RxState ? 0 : kt(DD, DD.baf2RxTarget).pelletsPerMin / 60
    }

    function Ut(DD, JD) {
      if (DD <= 0 || JD <= 0) return 0;
      const FD = DD / JD;
      return FD < .25 ? 1 : FD < .5 ? 2 : FD < .8 ? 3 : 4
    }

    function xt(DD, JD) {
      const FD = {};
      for (const [kD, sD] of Object.entries(JD.params)) FD[kD] = "time" === kD ? pU(DD, sD) : "amount" === kD ? tu(sD) : String(Math.round(sD));
      return DD(JD.key, FD)
    }

    function dt(DD, JD) {
      return {
        key: `${wj}${DD}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: JD
      }
    }

    function ut(DD) {
      var JD;
      const FD = Aj(DD, KD),
        kD = "running" === DD.baf2RxState,
        sD = Du(DD),
        UD = DD.baf2RxHeat;
      var xD;
      if (kD && UD > Id) return {
        key: null !== (xD = sD.fix) && void 0 !== xD ? xD : `${wj}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const dD = kD ? kt(DD, DD.baf2RxTarget).coolantSecs : null,
        uD = "cryo" === Jt(DD).st;
      if (null !== dD && dD >= 1 && dD <= 30) return dt(uD ? "rxWarnCryo" : "rxWarnWater", "bad");
      const pD = Td(Kd(...DD.baf2RxDims)).waste,
        zD = kD ? xu(DD, pD, st(DD)).fullInS : null;
      if (null !== zD && zD <= 120 && DD.baf2RxWaste >= .5 * pD) return dt("rxWarnWaste", "warn");
      if (null !== dD && dD >= 1) return dt(uD ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: dD
      });
      const jD = "noWater" === DD.baf2RxState && UD > Id;
      if (DD.baf2RxDamage >= 1 && !jD) return dt("rxDamagedHeals", "warn", {
        pct: DD.baf2RxDamage
      });
      if (DD.baf2RxCryoCut) return dt("rxFix_cryoCut", "warn");
      const tD = Jt(DD);
      if ("noWater" === DD.baf2RxState && "cryo" === tD.st) return dt("noWater" === DD.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const eD = sD.fix === `${wj}rxFix_scramCool` || "idle" === DD.baf2RxState && DD.baf2RxTarget <= 0;
      if (eD && DD.baf2RxFuel <= 0) return dt("rxFix_noFuel", "warn");
      if (eD && DD.baf2RxWaterIn <= 0 && (null !== (JD = DD.baf2RxCryoIn) && void 0 !== JD ? JD : 0) <= 0) return dt("rxFix_noWater", "warn");
      const yD = sD.fix === `${wj}rxFix_scramCool` ? Fu(DD) : null;
      if (null !== yD) return {
        key: yD.key,
        params: {
          amount: yD.amount
        },
        tone: "info"
      };
      if ("running" !== DD.baf2RxState && "idle" !== DD.baf2RxState && null !== sD.fix) return {
        key: sD.fix,
        params: {},
        tone: "scram" === DD.baf2RxState ? "info" : jD ? "bad" : "warn"
      };
      var hD;
      if ("idle" === DD.baf2RxState && DD.baf2RxTarget <= 0) return {
        key: null !== (hD = sD.fix) && void 0 !== hD ? hD : `${wj}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const rD = DD.baf2RxCryoStarved;
      if ("cryo" === tD.st && rD && tD.needPerS > 0 && tD.usePerS < Wj * tD.needPerS) return dt("noWater" === rD ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const GD = "cryo" === tD.st,
        BD = tD.needPerS > 0 && tD.usePerS < Wj * tD.needPerS;
      if (GD ? BD || tD.makersShort > 0 && tD.pct < 100 : tD.pct < 100) {
        const JD = GD && BD ? Math.floor(100 * tD.usePerS / tD.needPerS) : Math.min(100, tD.pct);
        if (tD.makersShort > 0) {
          return dt(`${GD?"rxCryoShortLine":"rxWaterShortLine"}${1===tD.makersShort?"One":""}${!GD&&DD.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: JD,
            count: tD.makersShort
          })
        }
        return dt(GD ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: JD
        })
      }
      const LD = function(DD) {
        const [JD, FD, kD] = DD.baf2RxStats, sD = Jt(DD), UD = Qd({
          fuelHeat: JD,
          cooling: FD,
          size: kD
        }, "cryo" === sD.st ? UJ.f : 1, !0);
        return Math.max(0, UD * Dt(sD.st) - sD.inPerS)
      }(DD);
      if (FD && LD > 0) return dt("cryo" === tD.st ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(LD)
      });
      if (UD >= vd) return dt("rxHotLine", "warn");
      const SD = kt(DD, DD.baf2RxTarget);
      var fD;
      if (null !== SD.overheatS) return dt("rxWillOverheat", "bad", {
        pct: DD.baf2RxTarget,
        time: SD.overheatS,
        safe: null !== (fD = SD.hotAbove) && void 0 !== fD ? fD : 100
      });
      if (Math.abs(SD.settle - UD) >= 3) return dt("rxSettling", "info", {
        pct: DD.baf2RxTarget,
        heat: Math.round(SD.settle),
        time: SD.settleS
      });
      const nD = Fu(DD);
      if (null !== nD) return {
        key: nD.key,
        params: {
          amount: nD.amount
        },
        tone: "info"
      };
      const qD = function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== JD && ("running" !== JD || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === DD.rods ? `${wd}rxLimitNoRods` : `${wd}rxLimit_${gd(DD)}`
      }({
        rods: DD.baf2RxStats[3],
        ...Ju(DD)
      }, DD.baf2RxState, DD.baf2RxOut >= Wj * DD.baf2RxMaxNow, !1);
      if (qD === `${wj}rxLimit_size`) {
        const [JD, , FD, kD] = DD.baf2RxStats, sD = kD > 0 && JD > 0 ? Math.ceil(FD / (JD / kD) - 1e-9) : kD, UD = DD.baf2RxDims.every((DD => DD >= VF("reactor").max));
        if (sD < kD) return dt(UD ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: sD,
          have: kD
        });
        if (UD) return dt("rxLimit_sizeMax", "info")
      }
      return null !== qD ? {
        key: qD,
        params: {},
        tone: "info"
      } : dt("rxSteady", "ok", {
        pct: DD.baf2RxTarget
      })
    }

    function pt(DD) {
      var JD;
      if (DD.melted) return dt("rxMeltedBody", "bad");
      if (-1 === DD.bad) return dt("rxFix_noRoom", "warn");
      if (DD.bad > 0) return dt(1 === DD.bad ? "rxBadOne" : "rxBad", "warn", {
        count: DD.bad
      });
      if (DD.left > 0) {
        const JD = 1 === DD.left ? "One" : "";
        return dt(DD.canFill ? `rxPlanLeft${JD}` : `rxPlanLeftNoFill${JD}`, "info", {
          count: DD.left
        })
      }
      if (0 === DD.rods) return dt("rxLimitNoRods", "warn");
      const FD = null !== (JD = DD.idle) && void 0 !== JD ? JD : 0;
      return FD > 0 ? dt(1 === FD ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: FD
      }) : dt("rxPlanReady", "ok")
    }

    function zt(DD) {
      return Math.floor(Math.max(0, DD[1] - 1) / 2)
    }

    function jt(DD) {
      if (DD >= Md && DD < Nd) {
        const JD = DD - Md;
        return {
          key: 0 === JD ? `${wj}rxWhy_rodAlone` : 1 === JD ? `${wj}rxWhy_rodOne` : `${wj}rxWhy_rod`,
          params: {
            count: String(JD),
            heat: String(rd * (1 + Gd * JD))
          }
        }
      }
      return DD === Nd ? {
        key: `${wj}rxWhy_channel`,
        params: {
          amount: String(Ld)
        }
      } : DD === Rd ? {
        key: `${wj}rxWhy_deadChannel`,
        params: {}
      } : DD === Hd ? {
        key: `${wj}rxWhy_graphite`,
        params: {}
      } : {
        key: `${wj}rxWhy_core`,
        params: {}
      }
    }
    const tt = "buildAFactory2Game:";

    function et(DD, JD) {
      return 0 !== (DD.baf2RxFlags & JD)
    }

    function yt(DD) {
      let {
        status: JD,
        pending: FD,
        store: kD,
        explain: sD
      } = DD;
      const {
        t: UD
      } = (0, rs.I)(), xD = et(JD, mD), dD = JD.baf2RxTarget, uD = JD.baf2RxThrottle, pD = function(DD) {
        return {
          press: () => {
            DD.throttlePress()
          },
          drag: JD => {
            DD.throttleDrag(JD)
          },
          release: () => {
            DD.throttleRelease()
          }
        }
      }(kD), zD = null === (jD = kt(JD, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, jD - 10),
        red: jD
      };
      var jD;
      return (0, jU.jsxs)("div", {
        className: ts()("Baf2RxThrottle", {
          Off: xD
        }),
        onClick: () => {
          xD && sD(`${tt}rxWhy_startFirst`)
        },
        children: [(0, jU.jsx)("span", {
          className: "HideNarrow",
          children: UD(`${tt}rxThrottle`)
        }), (0, jU.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, jU.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: dD,
            disabled: xD,
            style: xD ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": UD(`${tt}rxThrottle`),
            onPointerDown: () => {
              pD.press();
              const DD = () => {
                window.removeEventListener("pointerup", DD), window.removeEventListener("pointercancel", DD), pD.release()
              };
              window.addEventListener("pointerup", DD), window.addEventListener("pointercancel", DD)
            },
            onKeyUp: pD.release,
            onChange: DD => {
              pD.drag(Number(DD.target.value))
            }
          }), (0, jU.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${zD.amber}%, #ffb020 ${zD.amber}% ${zD.red}%, #ff3b30 ${zD.red}%)`
            },
            "aria-hidden": "true"
          }), (0, jU.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${uD}% + ${8*(1-uD/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, jU.jsxs)("b", {
          children: [`${dD}%`, (0, jU.jsx)("i", {
            className: ts()("Baf2RxPendingDot", {
              On: FD
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function ht(DD) {
      let {
        status: JD
      } = DD;
      const {
        t: FD
      } = (0, rs.I)(), kD = kt(JD, JD.baf2RxTarget), sD = Jt(JD).st, UD = FD("cryo" === sD ? `${tt}rxRateCryo` : `${tt}rxRateWater`, {
        rate: Oj(kD.coolPerS)
      }), xD = FD(`${tt}rxChain`, {
        pct: String(JD.baf2RxTarget),
        out: tu(kD.out),
        heat: String(Math.round(kD.settle)),
        coolant: UD
      }), dD = null !== kD.coolantSecs ? kD.coolantSecs >= 1 ? FD("cryo" === sD ? `${tt}rxThrottleCryoOut` : `${tt}rxThrottleWaterOut`, {
        time: pU(FD, kD.coolantSecs)
      }) : FD("cryo" === sD ? `${tt}rxThrottleCryoDry` : `${tt}rxThrottleWaterDry`) : null;
      return (0, jU.jsxs)("p", {
        className: "Baf2RxChain",
        children: [xD, null !== dD ? (0, jU.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", dD]
        }) : (0, jU.jsxs)("span", {
          children: [" \xb7 ", FD(`${tt}rxChainPellets`, {
            amount: eu(kD.pelletsPerMin)
          })]
        })]
      })
    }

    function rt(DD) {
      let {
        view: JD,
        store: FD,
        explain: sD,
        explainOnce: UD
      } = DD;
      const {
        t: xD
      } = (0, rs.I)(), {
        status: dD
      } = JD, [uD, pD] = (0, kD.useState)(!1), zD = et(dD, mD), tD = et(dD, KD), eD = !et(dD, MD), yD = dD.baf2RxHeat > 100;
      return (0, jU.jsxs)(jU.Fragment, {
        children: [(0, jU.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, jU.jsx)(yt, {
            status: dD,
            pending: JD.throttlePending,
            store: FD,
            explain: sD
          }), (0, jU.jsx)(Xj, {
            on: tD,
            label: tD ? xD(`${tt}rxOdLeft`, {
              time: pU(xD, dD.baf2RxOdLeft)
            }) : xD(`${tt}rxOverdrive`),
            locked: eD,
            pending: 0 !== (JD.pendingFlags & KD),
            toggle: () => {
              eD ? sD(`${tt}rxOverdriveTier`, {
                amount: String(jD(13))
              }) : tD ? FD.setFlag(KD, !1) : JD.odConfirmed ? FD.setFlag(KD, !0) : pD(!0)
            }
          }), zD || JD.startGuard ? (0, jU.jsx)(ux.v, {
            disabled: JD.busy.has("start") || JD.startGuard,
            onClick: () => {
              FD.tap("start", (() => {
                FD.setFlag(mD, !1)
              }))
            },
            children: xD(JD.startGuard ? `${tt}rxStarting` : `${tt}rxStart`)
          }) : (0, jU.jsx)("span", {
            className: ts()("Baf2RxScram", {
              Pulse: yD
            }),
            children: (0, jU.jsx)(ux.S, {
              onClick: () => {
                FD.shutDown()
              },
              children: xD(`${tt}rxScram`)
            })
          })]
        }), (0, jU.jsx)(ht, {
          status: dD
        }), uD && (0, jU.jsx)(gj, {
          id: "baf2RxOdTitle",
          title: `${tt}rxOdConfirmTitle`,
          body: `${tt}rxOdConfirmBody`,
          yes: `${tt}rxOdConfirm`,
          cancel: () => {
            pD(!1)
          },
          confirm: () => {
            pD(!1), FD.tap("odConfirm", (() => {
              FD.confirmOverdrive(), FD.setFlag(KD, !0)
            })), UD(`${tt}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Gt(DD) {
      let {
        view: JD,
        store: FD,
        keepSize: kD
      } = DD;
      const {
        t: sD
      } = (0, rs.I)(), {
        status: UD
      } = JD;
      return (0, jU.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, jU.jsx)(Qj, {
          kind: "reactor",
          dims: JD.dims,
          cap: UD.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: DD => {
            FD.resize(DD)
          }
        }), kD ? (0, jU.jsx)(ux.l, {
          onClick: kD,
          children: sD(`${tt}rxKeepSize`)
        }) : (0, jU.jsxs)(jU.Fragment, {
          children: [(0, jU.jsx)(Xj, {
            on: JD.guide,
            label: sD(`${tt}rxGuide`),
            toggle: () => {
              FD.toggleGuide()
            }
          }), et(UD, aD) && (0, jU.jsx)(Xj, {
            on: JD.starter,
            label: sD(`${tt}rxStarter`),
            toggle: () => {
              FD.toggleStarter()
            }
          }), (0, jU.jsx)(aj, {
            status: UD,
            store: FD,
            busy: JD.busy.has("fill")
          })]
        })]
      })
    }

    function Bt(DD) {
      let {
        need: JD,
        kind: FD = "reactor",
        explain: kD
      } = DD;
      const {
        t: sD
      } = (0, rs.I)(), UD = JD.length <= 3, xD = JD.reduce(((DD, JD) => {
        let [, FD] = JD;
        return DD + FD
      }), 0);
      return (0, jU.jsxs)("div", {
        className: ts()("Baf2RxParts", {
          Compact: !UD
        }),
        onClick: () => {
          kD("battery" === FD ? `${tt}batWhy_store` : `${tt}rxShellHint`)
        },
        children: [xD > 0 && (0, jU.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === xD ? sD(`${tt}rxBlocksOne`) : sD(`${tt}rxBlocks`, {
            blocks: String(xD)
          })
        }), 0 === JD.length ? (0, jU.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: sD("battery" === FD ? `${tt}batPartsDone` : `${tt}rxShellDone`)
        }) : su(JD).map((DD => {
          let [JD, FD, kD] = DD;
          const xD = function(DD) {
            const JD = pu[DD];
            if (void 0 === JD) return null;
            const [FD, kD, sD] = du[JD].colour.map((DD => Math.round(255 * DD)));
            return `rgb(${FD}, ${kD}, ${sD})`
          }(JD);
          return (0, jU.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Ps.c)(sD, JD),
            children: [(0, jU.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === xD ? {
                visibility: "hidden"
              } : {
                background: xD
              },
              title: sD(`${tt}rxShopGhost`)
            }), (0, jU.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, jU.jsx)(Bs.c, {
                itemName: JD,
                amount: 0
              })
            }), (0, jU.jsx)("span", {
              className: "Baf2RxChipName",
              children: UD ? `${FD} ${dD=(0,Ps.c)(sD,JD),dD.replace(/^(Reactor|Battery) (?=\S)/,"")}` : FD
            }), kD >= FD ? (0, jU.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, jU.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: UD ? sD(`${tt}rxShopShort`, {
                count: String(FD - kD)
              }) : "\u2212" + (FD - kD)
            })]
          }, JD);
          var dD
        }))]
      })
    }
    const Lt = "buildAFactory2Game:";

    function St(DD) {
      var JD, FD, sD, UD, xD, dD, uD;
      let {
        store: pD,
        close: zD
      } = DD;
      const {
        t: jD
      } = (0, rs.I)(), tD = Sx(), eD = vj(pD), {
        explained: yD,
        explain: hD
      } = mj("baf2RxExplained"), rD = (0, kD.useCallback)(((DD, JD) => {
        hD(jD(DD, JD))
      }), [hD, jD]), GD = null === eD || void 0 === eD ? void 0 : eD.status, BD = !0 === (null === GD || void 0 === GD ? void 0 : GD.baf2BatReadOnly), LD = DD => {
        GD && tD.send(TD, iD(GD.baf2BatAt, DD))
      }, [SD, fD, nD] = null !== (JD = null === eD || void 0 === eD ? void 0 : eD.dims) && void 0 !== JD ? JD : [0, 0, 0], qD = tu(null !== (FD = null === eD || void 0 === eD ? void 0 : eD.capacity) && void 0 !== FD ? FD : 0), ID = !0 === (null === GD || void 0 === GD ? void 0 : GD.baf2BatFormed), cD = null !== (sD = null === GD || void 0 === GD ? void 0 : GD.baf2BatStored) && void 0 !== sD ? sD : 0, CD = Math.max(1, null !== (UD = null === GD || void 0 === GD ? void 0 : GD.baf2BatIslandCap) && void 0 !== UD ? UD : 1), ZD = Math.min(100, 100 * cD / CD), VD = null === GD || void 0 === GD ? void 0 : GD.baf2BatNetPerS, bD = function(DD, JD, FD) {
        return FD > 0 && JD >= FD ? "full" : void 0 !== DD && DD >= .05 ? "charging" : void 0 !== DD && DD <= -.05 && JD > 0 ? "draining" : "steady"
      }(VD, cD, null !== (xD = null === GD || void 0 === GD ? void 0 : GD.baf2BatIslandCap) && void 0 !== xD ? xD : 0), mD = null !== (dD = null === GD || void 0 === GD ? void 0 : GD.baf2BatMadePerS) && void 0 !== dD ? dD : 0, KD = null !== (uD = null === GD || void 0 === GD ? void 0 : GD.baf2BatUsedPerS) && void 0 !== uD ? uD : 0;
      let ED, YD = {},
        MD = "info";
      if (GD)
        if (ID) "charging" === bD ? (ED = `${Lt}batLine_charging`, YD = {
          time: pU(jD, (CD - cD) / Math.max(.05, null !== VD && void 0 !== VD ? VD : 0))
        }, MD = "ok") : "draining" === bD ? (ED = `${Lt}batLine_draining`, YD = {
          time: pU(jD, cD / Math.max(.05, -(null !== VD && void 0 !== VD ? VD : 0)))
        }, MD = "warn") : ED = "full" === bD ? `${Lt}batLine_full` : cD <= 0 && KD > 0 ? `${Lt}batLine_empty` : `${Lt}batLine_steady`;
        else {
          var ND;
          const DD = pt({
            left: GD.baf2BatNeed.reduce(((DD, JD) => {
              let [, FD] = JD;
              return DD + FD
            }), 0),
            bad: GD.baf2BatBad,
            rods: 1,
            canFill: !0 === GD.baf2BatCanFill,
            melted: !1
          });
          ED = DD.key, YD = {
            count: String(null !== (ND = DD.params.count) && void 0 !== ND ? ND : 0)
          }, MD = DD.tone
        }
      else ED = `${Lt}batLine_steady`;
      const aD = Math.max(mD, KD, 1);
      return (0, jU.jsx)(dx.d, {
        close: zD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, jU.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, jU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jU.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, jU.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, jU.jsx)(Bs.c, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, jU.jsxs)("div", {
                children: [(0, jU.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: jD(`${Lt}batTitle`)
                }), GD && (0, jU.jsxs)("p", {
                  className: ts()("Baf2RxSubtitle", {
                    good: ID && "charging" === bD,
                    warn: ID && "draining" === bD
                  }),
                  children: [SD, "\xd7", fD, "\xd7", nD, " \xb7 ", jD(ID ? `${Lt}batState_${bD}` : `${Lt}rxSubPlanShort`)]
                })]
              })]
            }), (0, jU.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [GD && !BD && (0, jU.jsx)(Pj, {
                kind: "battery",
                cap: ID ? qD : void 0,
                busy: null === eD || void 0 === eD ? void 0 : eD.busy.has("apart"),
                apart: () => {
                  pD.tap("apart", (() => {
                    LD("apart")
                  }))
                }
              }), (0, jU.jsx)(ux.m, {
                onClick: zD
              })]
            })]
          }), eD && GD && (0, jU.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, jU.jsxs)("div", {
              className: ts()("Baf2RxFlow Baf2BatFlow", {
                Plan: !ID
              }),
              children: [(0, jU.jsx)(bj, {
                kind: "Power",
                label: jD(`${Lt}batMade`),
                number: ID ? `\u26a1 ${tu(mD)}/s` : "\u2014",
                note: jD(`${Lt}batMadeNote`),
                share: ID ? mD / aD : void 0,
                onExplain: () => {
                  rD(`${Lt}batWhy_made`)
                }
              }), (0, jU.jsx)(Tj, {
                kind: "Power",
                step: ID ? Ut(mD, aD) : 0,
                planned: !ID
              }), (0, jU.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  rD(`${Lt}batWhy_store`)
                },
                children: [(0, jU.jsx)(ij, {
                  max: 100,
                  bands: [{
                    upTo: ID ? ZD : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, jU.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, jU.jsx)("b", {
                    className: "Baf2BatStored",
                    children: ID ? jD(`${Lt}batStoredOf`, {
                      amount: tu(cD),
                      cap: tu(GD.baf2BatIslandCap)
                    }) : jD(`${Lt}batWillHold`, {
                      cap: qD
                    })
                  }), (0, jU.jsx)("span", {
                    children: jD(`${Lt}batAdds`, {
                      cap: qD
                    })
                  }), ID && (0, jU.jsx)("small", {
                    children: jD(`${Lt}batBreakNote`, {
                      cap: qD
                    })
                  })]
                })]
              }), (0, jU.jsx)(Tj, {
                kind: "Power",
                step: ID ? Ut(KD, aD) : 0,
                planned: !ID
              }), (0, jU.jsx)(bj, {
                kind: "Power",
                label: jD(`${Lt}batUsed`),
                number: ID ? `\u26a1 ${tu(KD)}/s` : "\u2014",
                note: jD(`${Lt}batUsedNote`),
                share: ID ? KD / aD : void 0,
                onExplain: () => {
                  rD(`${Lt}batWhy_used`)
                }
              })]
            }), (0, jU.jsx)(Kj, {
              text: jD(ED, YD),
              tone: MD,
              explained: yD
            }), BD ? (0, jU.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: jD(`${Lt}rxNotYours`)
            }) : !ID && (0, jU.jsxs)(jU.Fragment, {
              children: [(0, jU.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, jU.jsx)(Qj, {
                  kind: "battery",
                  dims: eD.dims,
                  cap: GD.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: DD => {
                    pD.resize(DD)
                  }
                }), (0, jU.jsx)(Xj, {
                  on: eD.guide,
                  label: jD(`${Lt}rxGuide`),
                  toggle: () => {
                    pD.toggleGuide()
                  }
                }), GD.baf2BatCanFill && (0, jU.jsx)(ux.q, {
                  disabled: !Uu("battery", GD.baf2BatNeed) || eD.busy.has("fill"),
                  onClick: () => {
                    pD.tap("fill", (() => {
                      LD("fill")
                    }))
                  },
                  children: jD(`${Lt}rxFill`)
                })]
              }), (0, jU.jsx)(Bt, {
                need: GD.baf2BatNeed,
                kind: "battery",
                explain: rD
              })]
            })]
          })]
        })
      })
    }
    const ft = "buildAFactory2Game:",
      nt = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function qt(DD, JD) {
      return DD === Yd ? null : JD ? "#4a4440" : DD < Nd ? nt[DD - Md] : DD === Nd ? "#3fd0f0" : DD === Rd ? "#2c3e4c" : "#55585e"
    }

    function It(DD) {
      let {
        inner: JD,
        looks: FD,
        layer: kD,
        setLayer: sD,
        glow: UD,
        melted: xD,
        explain: dD
      } = DD;
      const {
        t: uD
      } = (0, rs.I)(), [pD, zD, jD] = JD, tD = Math.max(0, Math.min(zD - 1, kD)), eD = [];
      for (let hD = 0; hD < jD; hD++)
        for (let DD = 0; DD < pD; DD++) {
          var yD;
          const JD = null !== (yD = FD[(tD * jD + hD) * pD + DD]) && void 0 !== yD ? yD : Yd,
            kD = qt(JD, xD),
            sD = JD >= Md && JD < Nd;
          eD.push(null === kD ? (0, jU.jsx)("circle", {
            cx: DD + .5,
            cy: hD + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${DD},${hD}`) : (0, jU.jsx)("rect", {
            x: DD + .06,
            y: hD + .06,
            width: .88,
            height: .88,
            fill: kD,
            opacity: sD && !xD ? .5 + .5 * UD : 1,
            onClick: DD => {
              DD.stopPropagation();
              const FD = jt(JD);
              dD(FD.key, FD.params)
            }
          }, `${DD},${hD}`))
        }
      return (0, jU.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, jU.jsx)("svg", {
          className: ts()("Baf2RxMapGrid", {
            Melted: xD
          }),
          viewBox: `0 0 ${Math.max(1,pD)} ${Math.max(1,jD)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": uD(`${ft}rxWhy_core`),
          onClick: () => {
            dD(`${ft}rxWhy_core`, {})
          },
          children: eD
        }), zD > 1 && (0, jU.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, jU.jsx)("button", {
            type: "button",
            "aria-label": uD(`${ft}rxLayerDown`),
            disabled: tD <= 0,
            onClick: () => {
              sD(tD - 1)
            },
            children: "\u25bc"
          }), (0, jU.jsxs)("span", {
            children: [(0, jU.jsx)("span", {
              className: "HideNarrow",
              children: uD(`${ft}rxLayer`, {
                n: String(tD + 1),
                of: String(zD)
              })
            }), (0, jU.jsx)("span", {
              className: "ShowNarrow",
              children: uD(`${ft}rxLayerShort`, {
                n: String(tD + 1),
                of: String(zD)
              })
            })]
          }), (0, jU.jsx)("button", {
            type: "button",
            "aria-label": uD(`${ft}rxLayerUp`),
            disabled: tD >= zD - 1,
            onClick: () => {
              sD(tD + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const ct = "buildAFactory2Game:",
      Ct = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: cd,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: Ad,
        kind: "red"
      }],
      Zt = [50, cd, 100];

    function Vt(DD) {
      let {
        stats: JD,
        t: FD,
        explain: kD
      } = DD;
      const sD = gd(JD),
        UD = Math.max(1, JD.fuelHeat, JD.cooling, JD.size),
        xD = [
          ["fuel", `${ct}rxBarRods`, JD.fuelHeat],
          ["cooling", `${ct}rxBarCooling`, JD.cooling],
          ["size", `${ct}rxBarSize`, JD.size]
        ];
      return (0, jU.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          kD(`${ct}rxWhy_bars`)
        },
        children: [(0, jU.jsx)("span", {
          className: "Baf2RxMostLine",
          children: FD(`${ct}rxMost`, {
            amount: tu(Math.min(JD.fuelHeat, JD.cooling, JD.size))
          })
        }), (0, jU.jsx)("span", {
          className: "Baf2RxMostBars",
          children: xD.map((DD => {
            let [JD, kD, xD] = DD;
            return (0, jU.jsxs)("span", {
              className: ts()("Baf2RxMostBar", JD, {
                Low: JD === sD
              }),
              children: [(0, jU.jsx)("small", {
                children: FD(kD)
              }), (0, jU.jsx)("i", {
                children: (0, jU.jsx)("b", {
                  style: {
                    width: 100 * xD / UD + "%"
                  }
                })
              })]
            }, JD)
          }))
        })]
      })
    }

    function bt(DD) {
      var JD;
      let {
        view: FD,
        heat: sD,
        settle: UD,
        settleLine: xD,
        settleBad: dD,
        explain: uD
      } = DD;
      const {
        t: pD
      } = (0, rs.I)(), {
        status: zD
      } = FD, jD = zD.baf2RxAt.join(","), [tD, eD] = (0, kD.useState)((() => zt(FD.inner)));
      (0, kD.useEffect)((() => {
        eD(zt(FD.inner))
      }), [jD, FD.inner[1]]);
      const yD = null !== (JD = FD.plan) && void 0 !== JD ? JD : Ju(zD),
        hD = FD.plan ? FD.plan.powerPerUnit : zD.baf2RxStats[8],
        rD = null === sD ? null : "alarm" === (GD = Wd(zD)) ? "red" : "hot" === GD ? "hot" : "warm" === GD ? "warm" : "cold";
      var GD;
      const BD = !zD.baf2RxFormed && function(DD, JD) {
          return 0 !== (DD.baf2RxFlags & JD)
        }(zD, ED),
        LD = zD.baf2RxDamage,
        SD = zD.baf2RxDamageTrend;
      return (0, jU.jsxs)("div", {
        className: ts()("Baf2RxCore", null !== rD && void 0 !== rD ? rD : "plan"),
        children: [(0, jU.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, jU.jsx)(It, {
            inner: FD.inner,
            looks: FD.looks,
            layer: tD,
            setLayer: eD,
            glow: zD.baf2RxFormed ? zD.baf2RxThrottle / 100 : 1,
            melted: BD,
            explain: uD
          }), (0, jU.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              uD(`${ct}rxWhy_heat`)
            },
            children: [null !== sD ? (0, jU.jsxs)(jU.Fragment, {
              children: [(0, jU.jsx)("b", {
                children: pD(`${ct}rxHeatPct`, {
                  pct: String(sD)
                })
              }), (0, jU.jsx)("span", {
                className: ts()("Baf2RxBand", rD),
                children: pD(`${ct}rxBand_${rD}`)
              })]
            }) : (0, jU.jsx)("b", {
              children: pD(`${ct}rxHeat`)
            }), null !== xD && (0, jU.jsx)("span", {
              className: ts()("Baf2RxSettle", {
                Bad: dD
              }),
              children: xD
            }), LD >= 1 && (0, jU.jsxs)("span", {
              className: ts()("Baf2RxDamage", SD),
              children: [pD(`${ct}rxDamageLine`, {
                pct: String(LD)
              }), " \xb7 ", pD(`${ct}rxDamage_${SD}`), (0, jU.jsx)("i", {
                children: (0, jU.jsx)("b", {
                  style: {
                    width: `${Math.min(100,LD)}%`
                  }
                })
              })]
            })]
          }), (0, jU.jsx)(ij, {
            max: Ad,
            bands: Ct,
            ticks: Zt,
            now: sD,
            settle: UD,
            settleTone: dD ? "bad" : null,
            onExplain: () => {
              uD(`${ct}rxWhy_heat`)
            }
          })]
        }), (0, jU.jsx)(Vt, {
          stats: yD,
          t: pD,
          explain: uD
        }), hD > 0 && (0, jU.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            uD(`${ct}rxWhy_perPellet`)
          },
          children: pD(`${ct}rxPerPellet`, {
            amount: tu(hD)
          })
        })]
      })
    }

    function Tt(DD, JD) {
      var FD;
      if (!DD.baf2RxStore) return {
        note: JD(`${ct}rxUpTo`, {
          amount: tu(DD.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [kD, sD] = DD.baf2RxStore, UD = sD > 0 ? kD / sD : 0, xD = String(Math.floor(100 * UD)), dD = null !== (FD = DD.baf2RxStoreNetPerS) && void 0 !== FD ? FD : 0, uD = function(DD) {
        var JD, FD;
        const [kD, sD] = null !== (JD = DD.baf2RxStore) && void 0 !== JD ? JD : [0, 0], UD = null !== (FD = DD.baf2RxStoreNetPerS) && void 0 !== FD ? FD : 0;
        return sD > 0 && kD >= sD - 1 ? "running" === DD.baf2RxState ? `${wj}rxStoreFull` : `${wj}rxStoreFullOnly` : UD > .05 ? `${wj}rxStoreLine` : UD < -.05 ? "running" === DD.baf2RxState ? `${wj}rxStoreUsesMore` : `${wj}rxStoreDraining` : `${wj}rxStorePct`
      }(DD);
      return {
        note: JD(uD, uD === `${ct}rxStoreLine` ? {
          pct: xD,
          time: pU(JD, (sD - kD) / dD)
        } : {
          pct: xD
        }),
        share: UD
      }
    }

    function it(DD) {
      let {
        view: JD,
        explain: FD,
        preview: kD
      } = DD;
      const {
        t: sD
      } = (0, rs.I)(), {
        status: UD
      } = JD, xD = Td(Kd(...JD.dims)), dD = st(UD), uD = Math.min(Math.round(UD.baf2RxFuel), xD.fuel), pD = "running" === UD.baf2RxState, zD = pD ? Ut(UD.baf2RxOut, UD.baf2RxMaxNow) : 0, jD = function(DD, JD, FD) {
        const kD = Jt(DD),
          sD = "cryo" === kD.st,
          UD = FD ? FD.coolantSecs : kD.pct >= 100 && DD.baf2RxOut >= 1 ? kt(DD, DD.baf2RxThrottle).coolantSecs : null;
        let xD, dD = !1;
        if (kD.pct < 100) {
          const FD = 1 === kD.makersShort,
            UD = !sD && DD.baf2RxCryoOpen ? "OrCryo" : "";
          xD = kD.makersShort > 0 ? JD(sD ? `${ct}rxCryoAddMixer${FD?"":"s"}` : `${ct}rxWaterAddCondenser${FD?"":"s"}${UD}`, {
            count: String(kD.makersShort)
          }) : JD(`${ct}rxWaterNeeds`, {
            rate: Oj(kD.needPerS)
          })
        } else if (null !== UD) xD = JD(`${ct}rxWaterRunsOut`, {
          time: pU(JD, UD)
        });
        else if (kD.waterBeside > 0) xD = JD(`${ct}rxCryoPlusWater`, {
          rate: Oj(kD.waterBeside)
        });
        else {
          const DD = function(DD) {
            return DD.inPerS <= 0 ? "rxWaterNoSupply" : DD.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(kD);
          dD = "rxWaterNoSupply" === DD, xD = JD(`${ct}${DD}`, {
            amount: tu(kD.stored)
          })
        }
        return {
          kind: sD ? "Cryo" : "Water",
          label: JD(sD ? `${ct}rxCryo` : `${ct}rxWater`),
          number: `${Oj(kD.usePerS)}/s`,
          preview: FD ? `${Oj(FD.coolPerS)}/s` : null,
          note: xD,
          tone: "noWater" === DD.baf2RxState ? "danger" : dD ? "warn" : (uD = kD.pct, pD = UD, uD < 100 ? "danger" : null === pD ? null : pD < 300 ? "danger" : "warn"),
          share: kD.pct / 100,
          why: sD ? `${ct}rxWhy_cryo` : `${ct}rxWhy_water`,
          short: kD.pct < 100
        };
        var uD, pD
      }(UD, sD, kD), tD = xu(UD, xD.waste, dD), eD = Tt(UD, sD), yD = kt(UD, UD.baf2RxTarget), hD = pD && Math.abs(yD.settle - UD.baf2RxHeat) >= 3, rD = kD ? kD.pelletsPerMin / 60 : null;
      return (0, jU.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, jU.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jU.jsx)(bj, {
            kind: "Fuel",
            label: sD(`${ct}rxFuel`),
            number: String(uD),
            preview: null !== rD && rD > 0 && UD.baf2RxFuel > 0 ? pU(sD, UD.baf2RxFuel / rD) : null,
            note: UD.baf2RxFuel <= 0 ? sD(`${ct}rxFuelEmpty`) : dD > 0 ? sD(`${ct}rxFuelLeft`, {
              time: pU(sD, UD.baf2RxFuel / dD)
            }) : sD(1 === uD ? `${ct}rxFuelPellet` : `${ct}rxFuelPellets`),
            tone: "noFuel" === UD.baf2RxState ? "danger" : UD.baf2RxFuel < 2 ? "warn" : null,
            share: UD.baf2RxFuel / xD.fuel,
            onExplain: () => {
              FD(`${ct}rxWhy_fuel`)
            }
          }), (0, jU.jsx)(bj, {
            kind: jD.kind,
            label: jD.label,
            number: jD.number,
            preview: jD.preview,
            note: jD.note,
            tone: jD.tone,
            share: jD.share,
            onExplain: () => {
              FD(jD.why)
            }
          })]
        }), (0, jU.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jU.jsx)(Tj, {
            kind: "Fuel",
            step: zD,
            short: "noFuel" === UD.baf2RxState
          }), (0, jU.jsx)(Tj, {
            kind: jD.kind,
            step: zD,
            short: jD.short || "noWater" === UD.baf2RxState
          })]
        }), (0, jU.jsx)(bt, {
          view: JD,
          heat: UD.baf2RxHeat,
          settle: Math.min(Ad, yD.settle),
          settleLine: hD ? sD(`${ct}rxHeatSettles`, {
            pct: String(Math.round(yD.settle)),
            time: pU(sD, yD.settleS)
          }) : null,
          settleBad: yD.settle > 100,
          explain: FD
        }), (0, jU.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jU.jsx)(Tj, {
            kind: "Power",
            step: zD
          }), (0, jU.jsx)(Tj, {
            kind: "Waste",
            step: pD && UD.baf2RxFuel - UD.baf2RxPu > 0 ? zD : 0,
            short: tD.full
          })]
        }), (0, jU.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jU.jsx)(bj, {
            kind: "Power",
            label: sD(`${ct}rxPowerOut`),
            number: `\u26a1 ${tu(UD.baf2RxOut)}/s`,
            preview: kD ? tu(kD.out) : null,
            note: eD.note,
            share: eD.share,
            onExplain: () => {
              FD(`${ct}rxWhy_power`)
            }
          }), (0, jU.jsx)(bj, {
            kind: "Waste",
            label: sD(`${ct}rxWaste`),
            number: `${Math.floor(UD.baf2RxWaste)}/${xD.waste}`,
            note: tD.full ? sD(`${ct}rxWasteFull`) : null !== tD.fullInS ? sD(`${ct}rxWasteFullIn`, {
              time: pU(sD, tD.fullInS)
            }) : sD(`${ct}rxWasteSpent`),
            tone: "wasteFull" === UD.baf2RxState ? "danger" : tD.full ? "warn" : null,
            share: UD.baf2RxWaste / xD.waste,
            onExplain: () => {
              FD(`${ct}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function mt(DD) {
      let {
        view: JD,
        explain: FD
      } = DD;
      const {
        t: kD
      } = (0, rs.I)(), sD = JD.plan;
      if (!sD) return null;
      const UD = sD.fuelHeat <= 0 ? null : sD.cooling > 0 ? Math.min(Ad, 100 * sD.fuelHeat / sD.cooling) : Ad,
        xD = kD(`${ct}rxPlanAtFull`);
      return (0, jU.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, jU.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jU.jsx)(bj, {
            kind: "Fuel",
            label: kD(`${ct}rxFuel`),
            number: kD(`${ct}rxPlanPerMin`, {
              amount: eu(sD.pelletsPerMin)
            }),
            note: kD(`${ct}rxPlanPellets`),
            onExplain: () => {
              FD(`${ct}rxWhy_fuel`)
            }
          }), (0, jU.jsx)(bj, {
            kind: "Water",
            label: kD(`${ct}rxWater`),
            number: `${Oj(sD.waterPerS)}/s`,
            note: JD.status.baf2RxCryoOpen && sD.waterPerS > 0 ? kD(`${ct}rxPlanOrCryo`, {
              rate: Oj(Qd(sD, UJ.f) * UJ.q)
            }) : xD,
            onExplain: () => {
              FD(`${ct}rxWhy_water`)
            }
          })]
        }), (0, jU.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jU.jsx)(Tj, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, jU.jsx)(Tj, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, jU.jsx)(bt, {
          view: JD,
          heat: null,
          settle: UD,
          settleLine: null === UD ? null : kD(`${ct}rxPlanHeat`, {
            pct: String(Math.round(UD))
          }),
          settleBad: null !== UD && UD > 100,
          explain: FD
        }), (0, jU.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jU.jsx)(Tj, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, jU.jsx)(Tj, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, jU.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jU.jsx)(bj, {
            kind: "Power",
            label: kD(`${ct}rxPowerOut`),
            number: `\u26a1 ${tu(sD.max)}/s`,
            note: xD,
            onExplain: () => {
              FD(`${ct}rxWhy_power`)
            }
          }), (0, jU.jsx)(bj, {
            kind: "Waste",
            label: kD(`${ct}rxWaste`),
            number: kD(`${ct}rxPlanPerMin`, {
              amount: eu(sD.pelletsPerMin)
            }),
            note: kD(`${ct}rxWasteSpent`),
            onExplain: () => {
              FD(`${ct}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Kt = "buildAFactory2Game:";

    function Et(DD, JD) {
      return 0 !== (DD.baf2RxFlags & JD)
    }

    function Yt(DD) {
      var JD, FD;
      let {
        store: sD,
        close: UD
      } = DD;
      const {
        t: xD
      } = (0, rs.I)(), dD = vj(sD), {
        explained: uD,
        hinting: pD,
        explain: zD,
        explainOnce: jD
      } = mj("baf2RxExplained"), tD = (0, kD.useCallback)(((DD, JD) => {
        zD(xD(DD, JD))
      }), [zD, xD]), eD = (0, kD.useCallback)(((DD, JD) => {
        jD(DD, xD(DD, JD))
      }), [jD, xD]), [yD, hD] = (0, kD.useState)(!1), [rD, GD] = (0, kD.useState)(!1), BD = null === dD || void 0 === dD ? void 0 : dD.status, LD = null === BD || void 0 === BD ? void 0 : BD.baf2RxAt.join(","), SD = !0 === (null === BD || void 0 === BD ? void 0 : BD.baf2RxFormed);
      (0, kD.useEffect)((() => {
        GD(!1), hD(!1)
      }), [LD, SD]), (0, kD.useEffect)((() => () => {
        sD.closed()
      }), [sD]);
      const fD = void 0 !== BD && Et(BD, ND),
        nD = BD ? SD ? Wd(BD) : null !== dD && void 0 !== dD && dD.plan ? function(DD, JD) {
          if (DD <= 0) return "off";
          if (JD <= 0) return "alarm";
          const FD = 100 * DD / JD;
          return FD < 50 ? "calm" : FD < vd ? "warm" : FD <= 100 ? "hot" : "alarm"
        }(dD.plan.fuelHeat, dD.plan.cooling) : "off" : "off",
        qD = BD ? Du(BD) : null,
        ID = dD ? SD ? ut(dD.status) : function(DD) {
          var JD, FD;
          const {
            status: kD
          } = DD;
          return pt({
            left: kD.baf2RxNeed.reduce(((DD, JD) => {
              let [, FD] = JD;
              return DD + FD
            }), 0),
            bad: kD.baf2RxBad,
            rods: null !== (JD = null === (FD = DD.plan) || void 0 === FD ? void 0 : FD.rods) && void 0 !== JD ? JD : 0,
            canFill: Et(kD, YD),
            melted: Et(kD, ED),
            idle: DD.looks.reduce(((DD, JD) => DD + (JD === Rd ? 1 : 0)), 0)
          })
        }(dD) : null,
        cD = pD && null !== ID && ("ok" === ID.tone || "info" === ID.tone),
        CD = BD ? function(DD) {
          const JD = 0 !== (DD.baf2RxFlags & mD),
            FD = DD.baf2RxHeat < Zd;
          return 0 !== (DD.baf2RxFlags & ED) || FD && (JD || !DD.baf2RxFormed) ? null : DD.baf2RxFormed && !JD ? {
            key: `${wd}rxApartScram`,
            params: {}
          } : {
            key: `${wd}rxApartCooling`,
            params: {
              pct: String(Zd)
            }
          }
        }(BD) : null,
        [ZD, VD, bD] = null !== (JD = null === dD || void 0 === dD ? void 0 : dD.dims) && void 0 !== JD ? JD : [0, 0, 0],
        TD = `${ZD}\xd7${VD}\xd7${bD}`;
      return (0, jU.jsx)(dx.d, {
        close: UD,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, jU.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, jU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jU.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, jU.jsx)(lj, {
                mood: nD
              }), (0, jU.jsxs)("div", {
                children: [(0, jU.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: xD(`${Kt}rxTitle`)
                }), dD && (0, jU.jsxs)("p", {
                  className: ts()("Baf2RxSubtitle", SD && (null === qD || void 0 === qD ? void 0 : qD.tone)),
                  children: [SD && !fD ? (0, jU.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": xD(`${Kt}rxChangeSize`),
                    onClick: () => {
                      if (!BD) return;
                      const DD = Et(BD, mD);
                      var JD;
                      (JD = {
                        scram: DD,
                        heat: BD.baf2RxHeat
                      }).scram && JD.heat < Zd ? hD(!0) : tD(DD ? `${Kt}rxResizeCooling` : `${Kt}rxResizeHot`, {
                        pct: String(Zd)
                      })
                    },
                    children: [TD, " \u270e"]
                  }) : TD, " \xb7 ", xD(SD ? null !== (FD = null === qD || void 0 === qD ? void 0 : qD.label) && void 0 !== FD ? FD : `${Kt}rxState_running` : `${Kt}rxSubPlanShort`)]
                })]
              })]
            }), (0, jU.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [dD && !fD && (0, jU.jsx)(Pj, {
                kind: "reactor",
                busy: dD.busy.has("apart"),
                whyNot: CD ? () => {
                  tD(CD.key, CD.params)
                } : null,
                apart: () => {
                  sD.tap("apart", (() => {
                    sD.send("apart")
                  }))
                }
              }), (0, jU.jsx)(ux.m, {
                onClick: UD
              })]
            })]
          }), dD && ID && (0, jU.jsxs)("div", {
            className: "Baf2RxBody",
            children: [SD ? (0, jU.jsx)(it, {
              view: dD,
              explain: tD,
              preview: Ft(dD.status)
            }) : (0, jU.jsx)(mt, {
              view: dD,
              explain: tD
            }), (0, jU.jsx)(Kj, {
              text: cD ? `${xt(xD,ID)} ${xD(`${Kt}rxTapHint`)}` : xt(xD, ID),
              tone: ID.tone,
              explained: uD
            }), fD ? (0, jU.jsxs)(jU.Fragment, {
              children: [(0, jU.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: xD(`${Kt}rxNotYours`)
              }), (0, jU.jsx)(Rj, {
                status: dD.status,
                store: sD,
                readOnly: !0
              })]
            }) : SD && !rD ? (0, jU.jsxs)(jU.Fragment, {
              children: [(0, jU.jsx)(rt, {
                view: dD,
                store: sD,
                explain: tD,
                explainOnce: eD
              }), void 0 !== dD.status.baf2RxLayout && Mj(dD.status) && (0, jU.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, jU.jsx)(Rj, {
                  status: dD.status,
                  store: sD,
                  readOnly: !1,
                  bare: !0
                }), (0, jU.jsx)(aj, {
                  status: dD.status,
                  store: sD,
                  busy: dD.busy.has("fill")
                })]
              })]
            }) : (0, jU.jsxs)(jU.Fragment, {
              children: [(0, jU.jsx)(Gt, {
                view: dD,
                store: sD,
                keepSize: SD ? () => {
                  GD(!1)
                } : void 0
              }), ku(dD.dims, dD.status.baf2RxDims) && (0, jU.jsx)(Bt, {
                need: dD.status.baf2RxNeed,
                explain: tD
              }), (0, jU.jsx)(Rj, {
                status: dD.status,
                store: sD,
                readOnly: !1
              })]
            }), yD && (0, jU.jsx)(gj, {
              id: "baf2ResizeTitle",
              title: `${Kt}rxResizeConfirmTitle`,
              body: `${Kt}rxResizeConfirmBody`,
              yes: `${Kt}rxChangeSize`,
              cancel: () => {
                hD(!1)
              },
              confirm: () => {
                hD(!1), GD(!0)
              }
            })]
          })]
        })
      })
    }
    class Mt {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(DD) {
        this.view = DD;
        for (const JD of this.listeners) JD()
      }
      get() {
        return this.view
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    }

    function Nt(DD) {
      let {
        requests: JD,
        store: FD,
        power: sD,
        water: UD,
        reactor: xD,
        battery: dD,
        collider: uD,
        terminal: pD,
        quests: zD,
        tutorial: jD,
        close: tD,
        leave: eD,
        askIslands: yD,
        showCore: hD,
        openSocial: rD
      } = DD;
      const {
        userContext: GD
      } = (0, yd.b)(), BD = ed.featureFlags.useSocialFeatures && GD.isLoggedIn(), [LD, SD] = (0, kD.useState)((() => FD.get()));
      (0, kD.useEffect)((() => FD.subscribe((() => {
        SD(FD.get())
      }))), [FD]);
      const fD = "islands" === (null === LD || void 0 === LD ? void 0 : LD.kind) ? LD.backToCore : void 0;
      return (0, jU.jsxs)(Xx, {
        requests: JD,
        children: ["core" === (null === LD || void 0 === LD ? void 0 : LD.kind) && (0, jU.jsx)(Xz, {
          view: LD.core,
          close: tD,
          askIslands: yD
        }), "dropMap" === (null === LD || void 0 === LD ? void 0 : LD.kind) && (0, jU.jsx)(Dj, {
          message: LD.dropMap,
          quests: zD,
          close: tD,
          leave: eD
        }), "islands" === (null === LD || void 0 === LD ? void 0 : LD.kind) && (0, jU.jsx)(Gj, {
          message: LD.islands,
          arrivedAtMs: LD.arrivedAtMs,
          close: fD ? () => {
            hD(fD)
          } : tD,
          leave: eD,
          openSocial: BD ? rD : null
        }), "quests" === (null === LD || void 0 === LD ? void 0 : LD.kind) && (0, jU.jsx)(yz, {
          store: zD,
          tutorial: jD,
          close: tD
        }), "transfer" === (null === LD || void 0 === LD ? void 0 : LD.kind) && (0, jU.jsx)(Yp, {
          message: LD.transfer,
          arrivedAtMs: LD.arrivedAtMs,
          close: tD,
          leave: eD
        }), "power" === (null === LD || void 0 === LD ? void 0 : LD.kind) && (0, jU.jsx)(rx, {
          store: sD,
          close: tD
        }), "water" === (null === LD || void 0 === LD ? void 0 : LD.kind) && (0, jU.jsx)(Qx, {
          store: UD,
          close: tD
        }), "reactor" === (null === LD || void 0 === LD ? void 0 : LD.kind) && (0, jU.jsx)(Yt, {
          store: xD,
          close: tD
        }), "battery" === (null === LD || void 0 === LD ? void 0 : LD.kind) && (0, jU.jsx)(St, {
          store: dD,
          close: tD
        }), "collider" === (null === LD || void 0 === LD ? void 0 : LD.kind) && (0, jU.jsx)(wu, {
          store: uD,
          close: tD
        }), "terminal" === (null === LD || void 0 === LD ? void 0 : LD.kind) && (0, jU.jsx)(Vj, {
          store: pD,
          close: tD,
          send: DD => {
            JD.send(xJ, DD)
          }
        })]
      })
    }
    var Rt = FD(66439);

    function Ht(DD, JD) {
      return DD.distSq - JD.distSq
    }
    class ot {
      constructor() {
        this.list = [], this.pool = []
      }
      add(DD, JD, FD, kD) {
        let sD = this.pool[this.list.length];
        sD || (sD = {
          x: 0,
          y: 0,
          distSq: 0,
          element: JD,
          liftRem: FD,
          dot: kD
        }, this.pool.push(sD)), sD.x = DD.x, sD.y = DD.y, sD.distSq = DD.distSq, sD.element = JD, sD.liftRem = FD, sD.dot = kD, this.list.push(sD)
      }
    }
    class gt {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = DD, this.sizes = new WeakMap, this.observer = new ResizeObserver((DD => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const JD of DD) {
            const DD = JD.borderBoxSize[0];
            "dot" !== JD.target.dataset.crowded && 0 !== DD.inlineSize && 0 !== DD.blockSize && this.sizes.set(JD.target, {
              width: DD.inlineSize,
              height: DD.blockSize
            })
          }
        })), this.remPx = 16, this.ej = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.WG = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.WG)
      }
      observe(DD) {
        this.observer.observe(DD)
      }
      unobserve(DD) {
        this.observer.unobserve(DD)
      }
      run(DD) {
        const JD = DD.list;
        JD.sort(Ht);
        const FD = this.pxPerVw,
          kD = this.pxPerVh;
        this.ej.length = 0, this.hud && this.ej.push(...this.hud.boxes(performance.now()));
        for (const UD of JD) {
          var sD;
          const DD = this.sizes.get(UD.element);
          let JD = "no";
          if (DD && DD.width > 0) {
            const sD = UD.x * FD,
              xD = UD.y * kD - UD.liftRem * this.remPx;
            this.fit(sD, xD, DD.width, DD.height) || (JD = UD.dot && this.fit(sD, xD, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (sD = UD.element.dataset.crowded) && void 0 !== sD ? sD : "no") !== JD && ("no" === JD ? delete UD.element.dataset.crowded : UD.element.dataset.crowded = JD), "hidden" !== JD && (0, Rt.c)(UD.element, UD.x, UD.y)
        }
        JD.length = 0
      }
      fit(DD, JD, FD, kD) {
        const sD = DD - FD / 2,
          UD = DD + FD / 2,
          xD = JD - kD,
          dD = this.ej;
        for (let uD = 0; uD < dD.length; uD += 4)
          if (sD < dD[uD + 1] - 2 && UD > dD[uD] + 2 && xD < dD[uD + 3] - 2 && JD > dD[uD + 2] + 2) return !1;
        return dD.push(sD, UD, xD, JD), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.WG)
      }
    }
    const vt = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class Pt {
      constructor() {
        this.cards = vt.map((DD => document.getElementsByClassName(DD))), this.watched = vt.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(DD) {
        DD - this.refreshedAt > 1e3 && (this.refreshedAt = DD, this.stale = !0);
        for (let FD = 0; FD < this.cards.length; FD++) {
          var JD;
          const DD = null !== (JD = this.cards[FD][0]) && void 0 !== JD ? JD : null;
          DD !== this.watched[FD] && this.watch(FD, DD)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let DD = 0; DD < this.watched.length; DD++) this.watch(DD, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const DD = this.list;
        DD.length = 0;
        for (const JD of this.watched) {
          if (!JD || JD.closest(".NoRoom")) continue;
          const FD = JD.getBoundingClientRect();
          let kD = FD.top,
            sD = FD.bottom;
          if (JD === this.watched[0] && this.hud) {
            const DD = this.hud.getBoundingClientRect();
            kD = Math.max(kD, DD.top), sD = Math.min(sD, DD.bottom)
          }
          FD.width > 0 && sD > kD && DD.push(FD.left, FD.right, kD, sD)
        }
      }
      watch(DD, JD) {
        const FD = this.watched[DD];
        var kD, sD;
        (FD && this.sizes.unobserve(FD), this.watched[DD] = JD, this.stale = !0, JD && this.sizes.observe(JD), 0 === DD) && (null === (kD = this.hud) || void 0 === kD || kD.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (sD = null === JD || void 0 === JD ? void 0 : JD.closest(".Baf2QuestHud")) && void 0 !== sD ? sD : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var lt = FD(66444);
    class Ot {
      constructor(DD) {
        this.onElement = DD, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(DD) {
        const JD = [];
        for (let FD = 0; FD + 4 < DD.length; FD += 5) {
          const kD = [DD[FD], DD[FD + 1], DD[FD + 2]];
          JD.push({
            key: kD.join(","),
            pos: kD,
            status: Pk[DD[FD + 3]],
            kind: GJ[DD[FD + 4]]
          })
        }
        this.markers = JD, this.keys = new Set(JD.map((DD => {
          let {
            key: JD
          } = DD;
          return JD
        }))), this.notify()
      }
      covers(DD) {
        return this.keys.has(DD)
      }
      get() {
        return this.markers
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      bind(DD) {
        let JD = this.refs.get(DD);
        return JD || (JD = JD => {
          const FD = this.elements.get(DD);
          var kD, sD;
          FD && (null === (kD = this.onElement) || void 0 === kD || kD.call(this, FD, !1));
          JD ? (this.elements.set(DD, JD), null === (sD = this.onElement) || void 0 === sD || sD.call(this, JD, !0)) : (this.elements.delete(DD), this.refs.delete(DD))
        }, this.refs.set(DD, JD)), JD
      }
      onAfterRender(DD, JD, FD) {
        for (const kD of this.markers) {
          const sD = this.elements.get(kD.key);
          if (!sD) continue;
          const UD = (0, lt.e)(sD, DD, JD, kD.pos, 1.05, 24);
          UD && FD.add(UD, sD, .45, !0)
        }
      }
      notify() {
        for (const DD of this.listeners) DD()
      }
    }
    const Qt = {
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
    const Xt = (0, kD.memo)((function(DD) {
        let {
          status: JD,
          kind: FD,
          bindRef: kD
        } = DD;
        const {
          t: sD
        } = (0, rs.I)(), UD = function(DD, JD) {
          var FD;
          if ("noFuel" === DD) {
            var kD, sD;
            const DD = null === (kD = qJ[JD]) || void 0 === kD || null === (sD = kD.fuels) || void 0 === sD ? void 0 : sD.find((DD => lJ.includes(DD)));
            return null !== DD && void 0 !== DD ? DD : Qt.noFuel
          }
          return void 0 !== (null === (FD = qJ[JD]) || void 0 === FD ? void 0 : FD.cryoMade) ? "noOutlet" === DD ? "Fluid Pipe" : "noInput" === DD ? "Biomass" : Qt[DD] : Qt[DD]
        }(JD, FD);
        return (0, jU.jsxs)("div", {
          className: ts()("Baf2StallMarker", JD),
          ref: kD,
          hidden: !0,
          children: [UD && (0, jU.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, jU.jsx)(Bs.c, {
              itemName: UD,
              amount: 0
            })
          }), (0, jU.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === JD ? "?" : "!"
          }), (0, jU.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: sD(`buildAFactory2Game:stallTag_${JD}`)
          })]
        })
      })),
      wt = (0, kD.memo)((function(DD) {
        let {
          controller: JD
        } = DD;
        const [FD, sD] = (0, kD.useState)((() => JD.get()));
        return (0, kD.useEffect)((() => (sD(JD.get()), JD.subscribe((() => {
          sD(JD.get())
        })))), [JD]), (0, jU.jsx)("div", {
          className: "Baf2StallMarkers",
          children: FD.map((DD => (0, jU.jsx)(Xt, {
            status: DD.status,
            kind: DD.kind,
            bindRef: JD.bind(DD.key)
          }, DD.key)))
        })
      })),
      Wt = UF.m + 150;
    class At {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(DD, JD) {
        const FD = JD - DD;
        null === this.offset || FD < this.offset ? this.offset = FD : this.offset = Math.min(FD, this.offset + .02 * (JD - this.sampledAt)), this.sampledAt = JD
      }
      toLocal(DD) {
        var JD;
        return DD + (null !== (JD = this.offset) && void 0 !== JD ? JD : 0) + Wt
      }
    }
    var De = FD(66447);
    const Je = 15 * Math.PI / 180,
      Fe = Math.SQRT2,
      ke = [4, 2];

    function se(DD, JD) {
      const FD = [1 / 0, 1 / 0, 1 / 0],
        kD = [-1 / 0, -1 / 0, -1 / 0];
      for (const uD of DD)
        for (let DD = 0; DD < 3; DD++) FD[DD] = Math.min(FD[DD], uD[DD]), kD[DD] = Math.max(kD[DD], uD[DD]);
      const sD = (FD[0] + kD[0]) / 2,
        UD = (FD[1] + kD[1]) / 2,
        xD = (FD[2] + kD[2]) / 2;
      let dD = 0;
      for (const uD of DD) dD = Math.max(dD, Math.hypot(uD[0] - sD, uD[1] - UD, uD[2] - xD));
      return {
        x: sD,
        y: UD,
        z: xD,
        r: dD + JD
      }
    }

    function Ue(DD, JD, FD) {
      const kD = JD.x - DD.x,
        sD = JD.y - DD.y,
        UD = JD.z - DD.z,
        xD = Math.sqrt(kD * kD + sD * sD + UD * UD);
      if (xD <= JD.r + 8) return 1;
      const dD = JD.r / xD,
        uD = Math.sqrt(1 - dD * dD),
        pD = uD < -DD.cosHalf,
        zD = (kD * DD.dx + sD * DD.dy + UD * DD.dz) / xD;
      if (!pD && zD < DD.cosHalf * uD - DD.sinHalf * dD) return 0;
      const jD = FD * Fe * DD.frameMs * DD.pxPerBlock / (xD - JD.r);
      for (let tD = 0; tD < ke.length; tD++)
        if (jD * ke[tD] <= 1) return ke[tD];
      return 1
    }

    function xe(DD, JD) {
      return {
        name: DD,
        at: JD,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const de = [0, 0, 0];

    function ue(DD, JD, FD) {
      let [, kD, sD, UD, xD, dD] = JD;
      const uD = UF.g * (null !== xD && void 0 !== xD ? xD : 1),
        pD = [];
      for (let eD = 0; eD < kD.length; eD += 3) pD.push([kD[eD] + .5, kD[eD + 1] + .65, kD[eD + 2] + .5]);
      const zD = [];
      for (let eD = 0; eD < pD.length - 1; eD++) {
        const [DD, JD] = [pD[eD], pD[eD + 1]];
        zD.push([(DD[0] + JD[0]) / 2, (DD[1] + JD[1]) / 2, (DD[2] + JD[2]) / 2])
      }
      const jD = pD.slice(1, -1),
        tD = new Uint8Array(jD.length);
      for (const eD of null !== dD && void 0 !== dD ? dD : []) tD[eD >> 1] |= 1 & eD ? 2 : 1;
      return {
        island: DD,
        length: jD.length,
        loop: UD,
        cellsPerMs: uD,
        edges: zD,
        Se: jD,
        bounds: se([...zD, ...jD], .3),
        changed: !0,
        culled: !1,
        hide: tD,
        items: sD.map((DD => {
          let [JD, kD] = DD;
          return xe(JD, (0, UF.E)(JD, kD, FD, uD).at)
        }))
      }
    }

    function pe(DD, JD) {
      const {
        items: FD
      } = DD;
      if (0 === FD.length) return;
      const kD = DD.length / DD.cellsPerMs,
        sD = Math.floor((JD - FD[0].at) / kD) - 1;
      if (sD > 0)
        for (const UD of FD) UD.at += sD * kD
    }

    function ze(DD, JD) {
      const FD = Math.min(Math.floor(JD), DD.length - 1),
        kD = DD.hide[FD];
      return 0 !== kD && 0 !== (kD & (JD - FD < .5 ? 1 : 2))
    }

    function je(DD, JD) {
      const FD = Math.min(Math.floor(JD), DD.length - 1),
        kD = JD - FD,
        sD = kD < .5,
        UD = sD ? DD.edges[FD] : DD.Se[FD],
        xD = sD ? DD.Se[FD] : DD.edges[FD + 1],
        dD = sD ? 2 * kD : 2 * kD - 1;
      de[0] = UD[0] + (xD[0] - UD[0]) * dD, de[1] = UD[1] + (xD[1] - UD[1]) * dD, de[2] = UD[2] + (xD[2] - UD[2]) * dD
    }
    const te = Math.PI / 4;
    class ee {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new At, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.WG = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(DD) {
        const JD = performance.now();
        this.clock.sample(DD.baf2BeltLinesAt, JD), this.queue(DD.baf2BeltLinesAt, DD, 0, null, null, 0), this.applyDue(JD)
      }
      onMoves(DD) {
        const JD = performance.now(),
          FD = DD.baf2BeltMovesAt;
        this.clock.sample(FD, JD);
        for (const [kD, sD, UD, xD] of DD.baf2BeltMoveList) null === sD ? this.queue(FD - UD, null, kD, null, null, null !== xD && void 0 !== xD ? xD : 0) : this.queue(FD - UD, null, kD, sD, null !== xD && void 0 !== xD ? xD : null, 0);
        this.applyDue(JD)
      }
      start(DD) {
        this.pool = new De.c(DD, {
          scale: .3,
          yaw: te
        }, 64), this.WG(), window.addEventListener("resize", this.WG)
      }
      onAfterRender(DD) {
        const {
          pool: JD
        } = this;
        if (!JD) return;
        const FD = performance.now(),
          kD = FD - this.lastRenderAt;
        this.lastRenderAt = FD, kD < 100 && (this.frameMs += .1 * (kD - this.frameMs));
        const sD = FD + this.frameMs;
        this.applyDue(sD);
        const UD = DD.cameraPosition,
          xD = JD.follow(UD);
        this.setView(DD, UD);
        const dD = this.frame++;
        for (let uD = 0; uD < this.shown.length; uD++) {
          const DD = this.shown[uD],
            FD = Ue(this.view, DD.bounds, DD.cellsPerMs),
            kD = DD.culled && 0 !== FD;
          if (DD.culled = 0 === FD, !xD && !DD.changed && !kD && (0 === FD || (dD + uD) % FD !== 0)) continue;
          DD.changed = !1, DD.loop && (pe(DD, sD), (0, UF.A)(DD.items, DD.length, sD, DD.cellsPerMs));
          let UD = DD.length;
          for (let dD = 0; dD < DD.items.length; dD++) {
            const FD = DD.items[dD],
              kD = (0, UF.H)(FD.at, UD, sD, DD.cellsPerMs);
            if (UD = kD - UF.s, ze(DD, kD)) {
              null === FD.kind || FD.hidden || (FD.kind.hide(FD.slot), FD.hidden = !0);
              continue
            }
            let uD = FD.kind;
            if (null === uD) {
              if (uD = JD.kindOf(FD.name), null === uD) continue;
              FD.kind = uD, FD.slot = uD.take(), FD.hidden = !0, FD.drawn = NaN
            } else if (kD === FD.drawn && !FD.hidden && !xD) continue;
            je(DD, kD), uD.write(FD.slot, de[0], de[1], de[2]), FD.hidden = !1, FD.drawn = kD
          }
        }
        JD.commit()
      }
      dispose() {
        var DD;
        window.removeEventListener("resize", this.WG), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (DD = this.pool) || void 0 === DD || DD.dispose(), this.pool = null
      }
      setView(DD, JD) {
        const {
          cameraDir: FD,
          lastDir: kD
        } = this, sD = DD.cameraDirection;
        for (let zD = 0; zD < 3; zD++) kD[zD] = FD[zD], FD[zD] = sD[zD];
        const UD = FD[0] * kD[0] + FD[1] * kD[1] + FD[2] * kD[2],
          xD = Number.isNaN(UD) ? 0 : Math.acos(Math.min(1, Math.max(-1, UD))),
          {
            width: dD,
            height: uD
          } = this,
          pD = DD.tanHalfFovX;
        ! function(DD, JD, FD, kD, sD, UD, xD) {
          let dD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          DD.x = JD[0], DD.y = JD[1], DD.z = JD[2], DD.dx = FD[0], DD.dy = FD[1], DD.dz = FD[2];
          const uD = Math.min(Math.PI, Math.atan(Math.sqrt(kD * kD + sD * sD)) + Je + dD);
          DD.cosHalf = Math.cos(uD), DD.sinHalf = Math.sin(uD), DD.pxPerBlock = UD / (2 * sD), DD.frameMs = xD
        }(this.view, JD, FD, pD, pD * uD / dD, uD * window.devicePixelRatio, this.frameMs, xD)
      }
      queue(DD, JD, FD, kD, sD, UD) {
        const xD = Math.max(this.clock.toLocal(DD), this.lastPendingAt);
        this.lastPendingAt = xD, this.pending.push({
          at: xD,
          lines: JD,
          line: FD,
          name: kD,
          pos: sD,
          idx: UD
        })
      }
      applyDue(DD) {
        const {
          pending: JD
        } = this;
        for (; this.pendingHead < JD.length && JD[this.pendingHead].at <= DD;) {
          const DD = JD[this.pendingHead++];
          if (DD.lines) this.applyLines(DD.lines, DD.at), DD.lines = null;
          else {
            const JD = this.lines.get(DD.line);
            JD && this.applyMove(JD, DD, DD.at)
          }
        }
        this.pendingHead === JD.length ? (JD.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > JD.length && (JD.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(DD, JD) {
        this.clearIsland(DD.baf2BeltIsland);
        for (const FD of DD.baf2BeltLineList) this.lines.set(FD[0], ue(DD.baf2BeltIsland, FD, JD));
        this.shown = [...this.lines.values()]
      }
      applyMove(DD, JD, FD) {
        let {
          name: kD,
          pos: sD,
          idx: UD
        } = JD;
        DD.changed = !0, DD.loop && (pe(DD, FD), (0, UF.A)(DD.items, DD.length, FD, DD.cellsPerMs)), null !== kD && null !== sD ? (0, UF.C)(DD.items, DD.length, xe(kD, FD), sD, FD, DD.cellsPerMs) : null !== kD ? DD.items.push(xe(kD, FD)) : DD.items.length > UD && this.release((0, UF.J)(DD.items, DD.length, FD, DD.cellsPerMs, UD))
      }
      clearIsland(DD) {
        for (const [JD, FD] of this.lines)
          if (FD.island === DD) {
            for (const DD of FD.items) this.release(DD);
            this.lines.delete(JD)
          }
      }
      release(DD) {
        null !== DD.kind && (DD.kind.release(DD.slot), DD.kind = null, DD.slot = -1, DD.hidden = !0, DD.drawn = NaN)
      }
    }
    var ye = FD(42121),
      he = FD(66451);

    function re(DD) {
      let {
        depth: JD,
        store: FD,
        t: sD
      } = DD;
      const UD = function(DD) {
        const [JD, FD] = (0, kD.useState)(DD.lastPlayerY());
        return (0, Mp.f)(Cs, FD), (0, kD.useEffect)((() => {
          FD(DD.lastPlayerY())
        }), [DD]), JD
      }(FD);
      if (null === UD) return null;
      const [xD, dD] = JD, uD = UD > xD ? xD : null !== dD && UD < dD ? dD : null, pD = {
        y: uU(UD),
        target: null === uD ? "" : uU(uD)
      };
      return (0, jU.jsx)("span", {
        className: ts()("Baf2QuestDepth", {
          Reached: null === uD
        }),
        children: sD(`${Hp}${null===uD?"questDepthReached":"questDepth"}`, pD)
      })
    }

    function Ge(DD) {
      let {
        also: JD,
        view: FD,
        t: kD
      } = DD;
      return (0, jU.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, jU.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, jU.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, jU.jsx)("strong", {
            children: kD(`${Hp}questAlsoDownHere`)
          }), (0, jU.jsx)("span", {
            className: "Baf2QuestChips",
            children: JD.map((DD => {
              let [JD, sD, UD, xD] = DD;
              return (0, jU.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": kD(`${Hp}questAlsoItem`, {
                  item: gp(kD, FD.itemNames[JD], JD),
                  have: String(sD),
                  need: String(UD)
                }),
                children: [(0, jU.jsx)(lp, {
                  item: JD
                }), (0, jU.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${sD}/${UD}`
                }), null !== xD && (0, jU.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: kD(`${Hp}questAlsoDepth`, {
                    y: uU(xD)
                  })
                })]
              }, JD)
            }))
          })]
        })]
      })
    }

    function Be(DD) {
      const JD = DD.firstElementChild,
        FD = JD ? JD.scrollHeight - JD.clientHeight : 0;
      return DD.getBoundingClientRect().height + Math.max(0, FD)
    }

    function Le(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (JD.every((JD => JD.bottom <= DD))) return DD;
      let kD = 0;
      for (const {
          bottom: sD
        }
        of JD) {
        if (sD > DD + FD || sD <= kD) continue;
        JD.some((DD => DD.top < sD - .5 && DD.bottom > sD + .5)) || (kD = sD)
      }
      return kD > 0 ? kD : DD
    }

    function Se(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
      const FD = DD.getBoundingClientRect().top,
        kD = [],
        sD = document.createTreeWalker(JD, NodeFilter.SHOW_TEXT),
        UD = document.createRange(),
        xD = DD => {
          DD.height > 0 && kD.push({
            top: DD.top - FD,
            bottom: DD.bottom - FD
          })
        };
      for (let pD = sD.nextNode(); pD; pD = sD.nextNode()) {
        var dD, uD;
        if (null !== (dD = pD.textContent) && void 0 !== dD && dD.trim() && (null === (uD = pD.parentElement) || void 0 === uD || !uD.closest(".Baf2QuestStepMark"))) {
          UD.selectNodeContents(pD);
          for (const DD of UD.getClientRects()) xD(DD)
        }
      }
      for (const pD of JD.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) xD(pD.getBoundingClientRect());
      return kD
    }
    var fe = FD(6152);

    function ne(DD) {
      let {
        expanded: JD,
        inventoryOpen: FD,
        children: sD
      } = DD;
      const UD = (0, kD.useRef)(null);
      return (0, kD.useEffect)((() => {
        const DD = UD.current,
          kD = null === DD || void 0 === DD ? void 0 : DD.closest(".RightElements"),
          sD = null === DD || void 0 === DD ? void 0 : DD.firstElementChild;
        if (!DD || !kD || !sD) return;
        return (0, he.e)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [kD, sD], (() => {
          const UD = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === UD.length) return;
          const xD = Math.max(...UD.map((DD => DD.getBoundingClientRect().bottom))),
            dD = kD.getBoundingClientRect(),
            uD = FD ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (uD) {
            const JD = parseFloat(getComputedStyle(sD).marginLeft) + parseFloat(getComputedStyle(sD).marginRight),
              FD = dD.right - uD.getBoundingClientRect().right - 8 - JD;
            DD.style.setProperty("--baf2-quest-room", `${FD}px`), DD.classList.toggle("NoRoom", FD < 150)
          } else DD.style.removeProperty("--baf2-quest-room"), DD.classList.remove("NoRoom");
          const pD = xD - dD.top + 8,
            zD = function(DD, JD, FD) {
              const kD = JD.getBoundingClientRect(),
                sD = DD.getBoundingClientRect(),
                UD = (0, fe.o)(sD.left, sD.right, kD.top + FD);
              if (null !== UD && UD < kD.bottom) return UD - kD.top;
              return kD.height - (parseFloat(getComputedStyle(JD).paddingBottom) || 0)
            }(DD, kD, pD) - 8,
            jD = window.innerHeight / 2 - dD.top;
          DD.classList.remove("Tight");
          const tD = Be(sD),
            {
              top: eD,
              maxHeight: yD
            } = function(DD, JD, FD, kD, sD) {
              const UD = Math.min(FD, Math.max(0, JD - DD)),
                xD = sD ? DD : Math.max(DD, Math.min(kD - UD / 2, JD - UD));
              return {
                top: xD,
                maxHeight: Math.max(0, JD - xD)
              }
            }(pD, zD, tD, jD, (0, zU.e)());
          let hD = yD;
          if (!JD && tD > yD) {
            hD = tD <= yD + 8 ? tD : Le(yD, Se(sD), 8);
            const JD = sD.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (JD && Se(sD, JD).some((DD => DD.bottom > hD))) {
              DD.classList.add("Tight");
              const JD = Be(sD);
              hD = JD <= yD + 8 ? JD : Le(yD, Se(sD), 8)
            }
          }
          DD.style.top = `${eD}px`, DD.style.maxHeight = `${hD}px`
        }))
      }), [FD, JD]), (0, jU.jsx)("div", {
        ref: UD,
        className: ts()("Baf2QuestHud", {
          Expanded: JD
        }),
        children: sD
      })
    }

    function qe(DD) {
      let {
        amount: JD,
        t: FD
      } = DD;
      return (0, jU.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, jU.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, jU.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: FD(`${Hp}questStepsDone`, {
            amount: String(JD)
          })
        })]
      })
    }

    function Ie(DD) {
      let {
        pulse: JD
      } = DD;
      return 0 === JD ? null : (0, jU.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, JD)
    }

    function ce(DD) {
      var JD;
      let {
        store: FD
      } = DD;
      const sD = (0, Mp.i)(cs, FD.get()),
        [UD, xD] = (0, kD.useState)(!1),
        {
          t: dD
        } = (0, rs.I)(),
        uD = (0, zU.g)(),
        pD = (0, us.h)(),
        zD = "inventory" === (0, ps.v)(pD),
        jD = pD.length > 0 && !zD;
      if (! function(DD) {
          return null !== DD.name || null !== DD.side
        }(sD) || jD || "off" === sD.tutorial) return null;
      const tD = ms(sD.rows),
        eD = tD.filter((DD => DD.done)).length,
        yD = function(DD, JD) {
          const FD = Ys(DD);
          let kD = 0;
          return DD.filter(((DD, sD) => !!DD.justFinished || !(DD.done || sD < FD || kD > JD) && (kD++, !0)))
        }(sD.rows, uD ? 0 : 2),
        hD = uD ? yD : function(DD, JD) {
          const FD = JD.filter((DD => !DD.justFinished));
          if (FD.length < 2) return [...JD];
          const kD = DD.indexOf(FD[0]),
            sD = DD.indexOf(FD[FD.length - 1]),
            UD = new Set(ms(DD));
          return DD.filter(((DD, FD) => JD.includes(DD) || DD.done && UD.has(DD) && FD > kD && FD < sD))
        }(sD.rows, yD),
        rD = UD ? sD.rows : hD,
        GD = UD || uD ? [] : function(DD, JD) {
          const FD = new Array(JD.length + 1).fill(0),
            kD = new Set(ms(DD));
          let sD = 0;
          for (const UD of DD) sD < JD.length && UD === JD[sD] ? sD++ : UD.done && kD.has(UD) && FD[sD]++;
          return FD
        }(sD.rows, hD),
        BD = UD || hD.length < sD.rows.length || null !== sD.reward,
        LD = is(sD),
        SD = LD ? dD(`${Hp}questLineComplete`) : sD.tier ? Xp(dD, sD.tier) : dD(`${Hp}currentQuest`),
        fD = function(DD) {
          var JD, FD;
          if (is(DD)) return null;
          const kD = null === (JD = DD.chapters) || void 0 === JD ? void 0 : JD.find((JD => {
            let [FD] = JD;
            return FD === DD.tier
          }));
          if (!kD) return null;
          const sD = kD[1].filter((DD => !DD[4]));
          if (0 === sD.length) return null;
          const UD = null === (FD = DD.name) || void 0 === FD ? void 0 : FD[0],
            xD = DD => sD.findIndex((JD => JD[0] === UD && (!DD || !JD[3]))),
            dD = xD(!0),
            uD = dD >= 0 ? dD : xD(!1);
          if (uD >= 0) return [uD + 1, sD.length];
          const pD = sD.filter((DD => DD[3])).length;
          return [Math.min(pD + 1, sD.length), sD.length]
        }(sD);
      return (0, jU.jsx)(ye.c, {
        placement: "topRight",
        children: (0, jU.jsx)(ne, {
          expanded: UD,
          inventoryOpen: zD,
          children: (0, jU.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: op,
            children: [null !== sD.name && (0, jU.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, jU.jsx)(Ie, {
                pulse: sD.pulse
              }), (0, jU.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, jU.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [SD, fD && (0, jU.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": dD(`${Hp}questPlaceLabel`, {
                      n: String(fD[0]),
                      total: String(fD[1])
                    }),
                    children: dD(`${Hp}questPlace`, {
                      n: String(fD[0]),
                      total: String(fD[1])
                    })
                  }), sD.tier && sD.core && !LD && (0, jU.jsx)(wp, {
                    core: sD.core,
                    t: dD
                  })]
                })
              }), (0, jU.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: dD(`${Hp}${sD.name[0]}`, vp(sD.name[1]))
              }), (tD.length > 1 || BD) && (0, jU.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [tD.length > 1 && (0, jU.jsx)(Wp, {
                  rows: tD,
                  t: dD
                }), BD && (0, jU.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": UD,
                  onClick: () => {
                    xD(!UD)
                  },
                  children: [(0, jU.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: dD(`${Hp}questStepsToggle`, {
                      done: String(eD),
                      total: String(tD.length)
                    })
                  }), (0, jU.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: UD ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, jU.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [rD.map(((DD, JD) => {
                  var UD;
                  const xD = DD.current && sD.depth;
                  return (0, jU.jsxs)(kD.Fragment, {
                    children: [(null !== (UD = GD[JD]) && void 0 !== UD ? UD : 0) > 0 && (0, jU.jsx)(qe, {
                      amount: GD[JD],
                      t: dD
                    }), (0, jU.jsx)(Ap, {
                      row: DD,
                      view: sD,
                      t: dD,
                      extra: xD && (0, jU.jsx)(re, {
                        depth: xD,
                        store: FD,
                        t: dD
                      })
                    })]
                  }, DD.id)
                })), (null !== (JD = GD[rD.length]) && void 0 !== JD ? JD : 0) > 0 && (0, jU.jsx)(qe, {
                  amount: GD[rD.length],
                  t: dD
                }), sD.also.length > 0 && (0, jU.jsx)(Ge, {
                  also: sD.also,
                  view: sD,
                  t: dD
                })]
              }), UD && sD.reward && (0, jU.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [dD(`${Hp}questReward`), (0, jU.jsx)(lp, {
                  item: sD.reward
                }), gp(dD, sD.itemNames[sD.reward], sD.reward)]
              })]
            }), sD.side && (0, jU.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [bs(sD, Date.now()) && (0, jU.jsx)(Ie, {
                pulse: sD.sideCameUpAt
              }), (0, jU.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: dD(`${Hp}questSide`)
              }), (0, jU.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: dD(`${Hp}${sD.side.name[0]}`, vp(sD.side.name[1]))
              }), (0, jU.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, jU.jsx)(Ap, {
                  row: sD.side.row,
                  view: sD,
                  t: dD
                })
              })]
            })]
          })
        })
      })
    }
    const Ce = "baf2ToastView";
    class Ze {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = DD, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: DD,
          holdMs: JD
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const DD = this.dropCovered();
          DD && this.show(DD.message, DD.holdMs)
        }), 250));
        const FD = this.dropCovered();
        null !== FD && (FD.holdMs > 0 || "baf2ToastCelebrate" === FD.message.baf2ToastStyle) && "baf2ToastCelebrate" !== DD.baf2ToastStyle && this.show(FD.message, FD.holdMs);
        const kD = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== DD.baf2ToastStyle && kD > 0) return this.pending = {
          message: DD,
          holdMs: JD
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const DD = this.pending;
          this.pending = null, DD && this.present(DD.message, DD.holdMs)
        }), kD));
        this.present(DD, JD)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(DD, JD) {
        this.clearTimers(), this.pending = null;
        const FD = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: DD.baf2ToastText,
          style: DD.baf2ToastStyle,
          swapped: FD,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === DD.baf2ToastStyle ? 1500 : JD), this.zj();
        const kD = Math.min(8e3, Math.max(1e3, DD.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), kD)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.zj(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.zj()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const DD = this.covering;
        return this.covering = null, DD
      }
      zj() {
        ns.h.zj(Ce, this.view, !0)
      }
    }
    var Ve = FD(84);
    const be = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function Te(DD) {
      let {
        store: JD
      } = DD;
      const FD = (0, Mp.i)(Ce, JD.get()),
        kD = null !== (0, us.q)(),
        sD = FD && (0, jU.jsxs)("div", {
          className: ts()("Baf2Toast", be[FD.style], {
            Swapped: FD.swapped,
            Leaving: FD.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === FD.style && (0, jU.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, jU.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, jU.jsx)(Ls.d, {
              text: FD.text
            })
          })]
        }, FD.id);
      return kD ? (0, Ve.createPortal)((0, jU.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: sD
      }), document.body) : (0, jU.jsx)(ye.c, {
        children: sD
      })
    }
    const ie = "baf2AreaView";
    class me {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(DD, JD) {
        JD && function(DD) {
          return "home" === DD.baf2AreaPlace && void 0 !== DD.baf2AreaNameText
        }(DD) ? this.held = DD : this.show(DD)
      }
      release() {
        const DD = this.held;
        null !== DD && this.show(DD)
      }
      show(DD) {
        this.clearTimer(), this.held = null;
        const JD = void 0 === DD.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: DD,
          ms: JD
        }, this.zj(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.zj()
        }), JD)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      zj() {
        ns.h.zj(ie, this.view, !0)
      }
    }

    function Ke(DD) {
      var JD;
      let {
        store: FD
      } = DD;
      const {
        t: kD
      } = (0, rs.I)(), sD = (0, Mp.i)(ie, FD.get());
      if (!sD) return null;
      const {
        area: UD
      } = sD, xD = UD.baf2AreaResetMinutes;
      return (0, jU.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": UD.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${sD.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, jU.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), UD.baf2AreaHeading && (0, jU.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: kD(UD.baf2AreaHeading)
        }), (0, jU.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (JD = UD.baf2AreaNameText) && void 0 !== JD ? JD : kD(UD.baf2AreaName)
        }), UD.baf2AreaNote && (0, jU.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: kD(UD.baf2AreaNote)
        }), void 0 !== xD && (0, jU.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: kD("buildAFactory2Game:areaWildsReset", {
            time: pU(kD, 60 * xD)
          })
        })]
      }, sD.id)
    }
    const Ee = "baf2GearGauge";
    class Ye {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      Ut(DD) {
        var JD;
        if (this.clearLinger(), null === DD.gearPowerKind) return void this.set(null);
        const FD = "jetpack" === DD.gearPowerKind && (kD = DD.gearChargeState, sD = DD.gearCharge, "flying" === kD || "charging" === kD || "outOfCharge" === kD || "ceiling" === kD || "offPlot" === kD || "noPower" === kD && sD <= 0);
        var kD, sD;
        const UD = !0 === (null === (JD = this.view) || void 0 === JD ? void 0 : JD.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          xD = FD || "jetpack" === DD.gearPowerKind && UD;
        this.set({
          gauge: DD,
          jetShown: xD
        }), xD && !FD && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(DD) {
        this.view = DD, ns.h.zj(Ee, DD, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const Me = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function Ne(DD) {
      let {
        store: JD
      } = DD;
      const FD = (0, Mp.i)(Ee, JD.get());
      return FD ? "jetpack" === FD.gauge.gearPowerKind ? (0, jU.jsx)(ae, {
        view: FD
      }) : (0, jU.jsx)(Re, {
        gauge: FD.gauge
      }) : null
    }

    function ae(DD) {
      let {
        view: JD
      } = DD;
      const {
        t: FD
      } = (0, rs.I)(), {
        gauge: kD
      } = JD, sD = kD.gearChargeMax > 0 ? Math.max(0, Math.min(1, kD.gearCharge / kD.gearChargeMax)) : 0, UD = Me[kD.gearChargeState], xD = UD ? FD(UD) : null;
      return (0, jU.jsxs)("div", {
        className: ts()("Baf2JetArc", {
          Shown: JD.jetShown,
          Low: sD < .2,
          Warm: sD >= .2 && sD < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - sD)
        },
        "aria-hidden": !JD.jetShown,
        children: [(0, jU.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, jU.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: He,
            pathLength: 100
          }), (0, jU.jsx)("path", {
            className: "Baf2JetArcFill",
            d: He,
            pathLength: 100
          })]
        }), (0, jU.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * sD), "%"]
        }), xD && (0, jU.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: xD
        })]
      })
    }

    function Re(DD) {
      let {
        gauge: JD
      } = DD;
      const {
        t: FD
      } = (0, rs.I)(), kD = function(DD, JD) {
        switch (JD.gearPowerKind) {
          case "skyPack":
            return DD("buildAFactory2Game:gearSkyPack", {
              charge: JD.gearCharge,
              max: JD.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return DD("buildAFactory2Game:gearIslandDraw", {
              power: sJ(JD.gearIslandPower),
              cost: sJ(JD.gearCostPerUse)
            });
          case "barrier":
            return DD("buildAFactory2Game:gearBarrier", {
              shield: Math.round(JD.gearCharge),
              max: JD.gearChargeMax,
              power: sJ(JD.gearIslandPower)
            });
          default:
            return null
        }
      }(FD, JD);
      return null === kD ? null : (0, jU.jsx)(ye.c, {
        children: (0, jU.jsx)("div", {
          className: ts()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === JD.gearChargeState || "outOfCharge" === JD.gearChargeState
          }),
          role: "status",
          children: kD
        })
      })
    }
    const He = (() => {
      const DD = DD => {
        const JD = DD * Math.PI / 180;
        return `${(40*Math.cos(JD)).toFixed(2)} ${(40*Math.sin(JD)).toFixed(2)}`
      };
      return `M ${DD(160)} A 40 40 0 1 1 ${DD(380)}`
    })();
    class oe {
      constructor(DD) {
        this.onElement = DD, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      Ut(DD) {
        let JD = DD.baf2LabelsReset || DD.baf2LabelsIsland !== this.island;
        JD && (this.labels.clear(), this.island = DD.baf2LabelsIsland);
        for (const [FD, kD, sD, UD, xD] of DD.baf2LabelsList) {
          const DD = `${FD},${kD},${sD}`,
            dD = this.labels.get(DD);
          null === UD ? JD = this.labels.delete(DD) || JD : dD && dD.item === UD && (dD.count === xD || dD.count >= 0 && xD >= 0) ? dD.count !== xD && (dD.count = xD, this.writeCount(DD, xD)) : (this.labels.set(DD, {
            key: DD,
            pos: [FD, kD, sD],
            item: UD,
            count: xD
          }), this.writeCount(DD, xD), JD = !0)
        }
        if (this.changes++, JD) {
          this.snapshot = [...this.labels.values()];
          for (const DD of this.listeners) DD()
        }
      }
      bindCount(DD) {
        const JD = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${DD}`;
        let FD = this.countRefs.get(JD);
        return FD || (FD = FD => {
          var kD, sD;
          FD ? (this.countElements.set(JD, FD), this.writeCount(DD, null !== (kD = null === (sD = this.labels.get(DD)) || void 0 === sD ? void 0 : sD.count) && void 0 !== kD ? kD : -1)) : (this.countElements.delete(JD), this.countRefs.delete(JD))
        }, this.countRefs.set(JD, FD)), FD
      }
      setCountWords(DD) {
        this.countWords = DD;
        for (const [JD, FD] of this.labels) this.writePart(`words|${JD}`, DD(FD.count), FD.count)
      }
      writeCount(DD, JD) {
        this.writePart(`bare|${DD}`, dU(JD), JD), this.countElements.has(`words|${DD}`) && this.writePart(`words|${DD}`, this.countWords(JD), JD)
      }
      writePart(DD, JD, FD) {
        const kD = this.countElements.get(DD);
        if (!kD || FD < 0) return;
        const sD = kD.firstChild;
        sD && 3 === sD.nodeType && !sD.nextSibling ? sD.nodeValue !== JD && (sD.nodeValue = JD) : kD.textContent !== JD && (kD.textContent = JD)
      }
      list() {
        return this.snapshot
      }
      at(DD) {
        return this.labels.get(`${DD[0]},${DD[1]},${DD[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      bind(DD) {
        let JD = this.refs.get(DD);
        return JD || (JD = JD => {
          const FD = this.elements.get(DD);
          var kD, sD;
          FD && (null === (kD = this.onElement) || void 0 === kD || kD.call(this, FD, !1));
          JD ? (this.elements.set(DD, JD), null === (sD = this.onElement) || void 0 === sD || sD.call(this, JD, !0)) : (this.elements.delete(DD), this.refs.delete(DD))
        }, this.refs.set(DD, JD)), JD
      }
      onAfterRender(DD, JD, FD, kD) {
        for (const sD of this.snapshot) {
          const UD = this.elements.get(sD.key);
          if (!UD) continue;
          if (kD(sD.key)) {
            (0, Rt.g)(UD, !0);
            continue
          }
          const xD = (0, lt.e)(UD, DD, JD, sD.pos, 1.1, 24);
          xD && FD.add(xD, UD, 0, !1)
        }
      }
    }
    const ge = (0, kD.memo)((function(DD) {
        let {
          item: JD
        } = DD;
        return (0, jU.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, jU.jsx)(Bs.c, {
            itemName: JD,
            amount: 0
          })
        })
      })),
      ve = (0, kD.memo)((function(DD) {
        let {
          label: JD,
          bindRef: FD,
          countRef: kD,
          wordsRef: sD
        } = DD;
        return (0, jU.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: FD,
          hidden: !0,
          children: [(0, jU.jsx)(ge, {
            item: JD.item
          }), JD.count >= 0 && (0, jU.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, jU.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: sD
            }), (0, jU.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: kD
            })]
          })]
        })
      })),
      Pe = (0, kD.memo)((function(DD) {
        let {
          store: JD
        } = DD;
        const {
          t: FD
        } = (0, rs.I)(), [sD, UD] = (0, kD.useState)((() => JD.list()));
        return (0, kD.useEffect)((() => (UD(JD.list()), JD.subscribe((() => {
          UD(JD.list())
        })))), [JD]), (0, kD.useEffect)((() => {
          JD.setCountWords((DD => FD("buildAFactory2Game:labelSiloCount", {
            count: dU(DD)
          })))
        }), [JD, FD]), (0, jU.jsx)("div", {
          className: "Baf2IslandLabels",
          children: sD.map((DD => -2 === DD.count ? null : (0, jU.jsx)(ve, {
            label: DD,
            bindRef: JD.bind(DD.key),
            countRef: JD.bindCount(DD.key),
            wordsRef: JD.bindCount(DD.key, "words")
          }, DD.key)))
        })
      })),
      le = {
        read: () => !0,
        write: () => {}
      };

    function Oe(DD) {
      return `${DD[0]},${DD[1]},${DD[2]}`
    }

    function Qe(DD) {
      let [JD, FD, kD, sD, UD, xD, dD, uD, pD, zD, jD, tD] = DD;
      const eD = void 0 === jD || void 0 === tD ? function(DD) {
        return [Math.floor((DD - 1) / 2), 0]
      }(UD) : [jD, tD];
      return {
        kind: 0 === uD ? "reactor" : "battery",
        box: iF([JD, FD, kD], sD, UD, xD, dD, eD),
        formed: 1 === pD,
        level: zD
      }
    }
    class Xe {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : le;
        this.guideSetting = DD, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = DD.read()
      }
      Ut(DD) {
        var JD;
        const FD = new Map;
        for (const kD of DD.baf2RxPlanList) {
          const DD = Qe(kD);
          FD.set(Oe(DD.box.ctrl), DD)
        }
        this.plans = FD, this.layouts = new Map((null !== (JD = DD.baf2RxLayouts) && void 0 !== JD ? JD : []).map((DD => {
          let [JD, FD, kD, sD] = DD;
          return [Oe([JD, FD, kD]), sD]
        }))), this.predicted.clear(), DD.baf2RxFormedAt && (this.formed = {
          ctrl: DD.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const kD of [...this.startersOff]) {
          const DD = FD.get(kD);
          DD && !DD.formed || this.startersOff.delete(kD)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((DD => this.planByKey(DD)))
      }
      planAt(DD) {
        return this.planByKey(Oe(DD))
      }
      predictSize(DD, JD) {
        this.predicted.set(Oe(DD), JD), this.changed()
      }
      unpredict(DD) {
        this.predicted.delete(Oe(DD)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(DD) {
        var JD;
        const FD = Oe(DD);
        return this.predicted.has(FD) ? null : null !== (JD = this.layouts.get(FD)) && void 0 !== JD ? JD : null
      }
      showsStarter(DD) {
        return !this.startersOff.has(Oe(DD))
      }
      setStarter(DD, JD) {
        const FD = Oe(DD);
        JD ? this.startersOff.delete(FD) : this.startersOff.add(FD), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(DD) {
        this.guide = DD, this.guideSetting.write(DD), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(DD) {
        const JD = this.plans.get(DD);
        if (!JD) return null;
        const FD = this.predicted.get(DD);
        return FD ? {
          ...JD,
          box: KF(JD.box, JD.kind, FD[0], FD[1], FD[2])
        } : JD
      }
      changed() {
        this.version++;
        for (const DD of this.listeners) DD()
      }
    }
    var we = FD(870),
      We = FD(66286);

    function Ae(DD, JD) {
      const FD = DD.w - 2,
        kD = DD.d - 2;
      return 1 === function(DD, JD, FD, kD) {
        const [sD, UD, xD] = DD;
        if (Number(sD <= 2) + Number(UD <= 2) + Number(xD <= 2) >= 2) return function(DD, JD, FD) {
          return (DD + JD + FD) % 2 === 0 ? 1 : 3
        }(JD, FD, kD);
        const [dD, uD] = sD >= UD && sD >= xD ? [FD, kD] : UD >= xD ? [JD, kD] : [JD, FD];
        return dD % 2 === 0 && uD % 2 === 0 ? 1 : 3
      }([FD, DD.h - 2, kD], JD % FD, Math.floor(JD / (FD * kD)), Math.floor(JD / FD) % kD) ? "rod" : "channel"
    }

    function Dy(DD, JD, FD) {
      if ("reactor" !== DD.kind || DD.formed || !JD) return !1;
      const kD = MF(DD.box);
      for (let sD = 0; sD < kD; sD++) {
        const DD = FD(sD);
        if (null !== DD && LF(DD)) return !1
      }
      return !0
    }

    function Jy(DD, JD, FD, kD, sD) {
      var UD;
      let xD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const dD = gF(DD.box, JD),
        uD = OF(DD.kind, dD, FD);
      if ("wrong" === uD || "blocked" === uD) return "wrong";
      if (!sD) return null;
      if ("inside" === dD && "reactor" === DD.kind && "Air" === SF(FD)) {
        if (null !== xD) {
          var pD;
          const FD = Ej[Yj(xD, vF(DD.box, JD))];
          return FD && null !== (pD = uu(FD)) && void 0 !== pD ? pD : null
        }
        if (kD) return Ae(DD.box, vF(DD.box, JD))
      }
      if ("missing" !== uD) return null;
      const zD = QF(DD.kind, dD);
      return null === zD ? null : null !== (UD = uu(zD)) && void 0 !== UD ? UD : null
    }
    const Fy = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function ky(DD, JD, FD) {
      const kD = FD => {
        const kD = JD(HF(DD.box, FD));
        return null !== kD && function(DD, JD) {
          return "reactor" !== DD.kind || JD !== aF(DD.box) && "inside" !== gF(DD.box, JD)
        }(DD, FD) && "ok" !== OF(DD.kind, gF(DD.box, FD), kD)
      };
      if (FD) {
        const UD = oF(DD.box, [Math.floor(FD[0]), Math.floor(FD[1]), Math.floor(FD[2])]);
        if (UD >= 0 && (kD(UD) || (sD = UD, "reactor" === DD.kind && "inside" === gF(DD.box, sD) && "Air" === JD(HF(DD.box, sD))))) return UD
      }
      var sD;
      const UD = MF(DD.box);
      for (let xD = 0; xD < UD; xD++)
        if (kD(xD)) return xD;
      return -1
    }

    function sy(DD, JD) {
      return Math.floor(JD / (DD.w * DD.d))
    }

    function Uy(DD, JD, FD) {
      return FD >= 0 && sy(DD, JD) > sy(DD, FD)
    }

    function xy(DD, JD) {
      return JD >= 0 && DD.h >= 3 && sy(DD, JD) === DD.h - 1
    }

    function dy(DD) {
      const JD = SF(DD);
      return JD === uF || "Collider" === JD || "Laser" === JD || JD.startsWith("_Collider ")
    }

    function uy(DD, JD, FD, kD) {
      if (kD(DD)) return null;
      if (!Fy.every((JD => {
          let [kD, sD, UD] = JD;
          const xD = FD([DD[0] + kD, DD[1] + sD, DD[2] + UD]);
          return null !== xD && !ZF("reactor", xD) && "reactor" !== fF(xD)
        }))) return null;
      const sD = VF("reactor").min,
        UD = iF([DD[0], DD[1], DD[2]], function(DD, JD) {
          const FD = JD[0] - (DD[0] + .5),
            kD = JD[2] - (DD[2] + .5);
          return Math.abs(FD) >= Math.abs(kD) ? FD >= 0 ? 2 : 4 : kD >= 0 ? 1 : 3
        }(DD, JD), sD, sD, sD, mF("reactor", sD)),
        xD = aF(UD);
      let dD = !0;
      for (let uD = 0; uD < MF(UD) && dD; uD++) {
        if (uD === xD) continue;
        const DD = HF(UD, uD),
          JD = FD(DD);
        dD = !kD(DD) && (null === JD || !dy(JD))
      }
      return {
        box: UD,
        fits: dD
      }
    }
    const py = du,
      zy = "baf2Goal",
      jy = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      ty = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      ey = .4;

    function yy(DD, JD) {
      let [FD, kD, sD] = DD;
      const UD = (0, We.w)([FD - .02, kD - .02, sD - .02], [FD + 1.02, kD + 1.02, sD + 1.02], .07);
      return JD && (UD.push([
        [FD + .5, kD + 1 + .7, sD + .5],
        [.08, 1.4, .08]
      ]), UD.push([
        [FD + .5, kD + 1 + 1.4 + .2, sD + .5],
        [ey, ey, ey]
      ])), UD
    }

    function hy(DD, JD) {
      let [FD, kD, sD] = JD;
      return DD.isBlockInLoadedChunk(FD, kD, sD) ? DD.blockIdToBlockName(DD.getBlockId(FD, kD, sD)) : null
    }
    let ry = null;
    const Gy = new Set;
    let By = null;

    function Ly(DD) {
      ry = DD;
      for (const JD of Gy) JD(DD)
    }
    class Sy {
      constructor(DD) {
        var JD;
        this.plans = DD, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (JD = DD => {
          var JD, FD;
          this.setGoal(null !== (JD = null === DD || void 0 === DD ? void 0 : DD.goal) && void 0 !== JD ? JD : null, null !== (FD = null === DD || void 0 === DD ? void 0 : DD.startsBattery) && void 0 !== FD && FD)
        }, By ??= [ns.h.subscribe("setDirectionArrow", (DD => {
          let {
            id: JD,
            position: FD,
            text: kD
          } = DD;
          JD === zy && Ly({
            goal: [Math.floor(FD[0]), Math.floor(FD[1]), Math.floor(FD[2])],
            startsBattery: JSON.stringify(null !== kD && void 0 !== kD ? kD : null).includes("arrowStartBattery")
          })
        })), ns.h.subscribe("clearDirectionArrow", (DD => {
          let {
            id: JD
          } = DD;
          null !== JD && JD !== zy || Ly(null)
        }))], Gy.add(JD), JD(ry), () => {
          Gy.delete(JD)
        })
      }
      onAfterRender(DD, JD) {
        const FD = performance.now();
        if (this.cues.length > 0) {
          const JD = .55 + .45 * Math.sin(FD / 1100 * Math.PI * 2);
          for (const FD of this.cues) DD.setGameMesh(FD, {
            visibility: JD
          })
        }
        if (FD - this.lastCheckMs < 150) return;
        this.lastCheckMs = FD;
        const kD = this.plans.all().filter((DD => {
            const [FD, kD, sD] = DD.box.ctrl;
            return (!DD.formed || null !== this.plans.layoutOf(DD.box.ctrl)) && (FD - JD[0]) ** 2 + (kD - JD[1]) ** 2 + (sD - JD[2]) ** 2 <= 2304
          })),
          sD = function(DD, JD) {
            const FD = we.g.cj,
              kD = new Map;
            for (const UD of JD) {
              const JD = HF(UD.box, 0),
                xD = HF(UD.box, MF(UD.box) - 1),
                dD = [Math.min(JD[0], xD[0]), Math.min(JD[1], xD[1]), Math.min(JD[2], xD[2])].map((DD => Math.floor(DD / FD))),
                uD = [Math.max(JD[0], xD[0]), Math.max(JD[1], xD[1]), Math.max(JD[2], xD[2])].map((DD => Math.floor(DD / FD)));
              for (let FD = dD[0]; FD <= uD[0]; FD++)
                for (let JD = dD[1]; JD <= uD[1]; JD++)
                  for (let UD = dD[2]; UD <= uD[2]; UD++) {
                    var sD;
                    kD.set(`${FD},${JD},${UD}`, null !== (sD = DD.getChunkVersion(FD, JD, UD)) && void 0 !== sD ? sD : -1)
                  }
            }
            return kD
          }(DD, kD);
        this.plans.getVersion() === this.storeVersion && (function(DD, JD) {
          if (DD.size !== JD.size) return !1;
          for (const [FD, kD] of DD)
            if (JD.get(FD) !== kD) return !1;
          return !0
        }(sD, this.chunkVersions) || FD - this.lastRescanMs < 600) || (this.lastRescanMs = FD, this.storeVersion = this.plans.getVersion(), this.chunkVersions = sD, this.redraw(DD, kD))
      }
      dispose(DD) {
        this.unwatch(), ry = null, this.clearMeshes(DD), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(DD, JD) {
        var FD;
        (null === DD || void 0 === DD ? void 0 : DD.join()) === (null === (FD = this.goal) || void 0 === FD ? void 0 : FD.join()) && JD === this.startsBattery || (this.goal = DD, this.startsBattery = JD, this.storeVersion = -1)
      }
      redraw(DD, JD) {
        const FD = JD => hy(DD, JD),
          kD = new Map,
          sD = [],
          UD = this.plans.guideOn();
        for (const pD of JD) {
          const DD = UD && Dy(pD, this.plans.showsStarter(pD.box.ctrl), (DD => FD(HF(pD.box, DD)))),
            JD = "reactor" === pD.kind ? this.plans.layoutOf(pD.box.ctrl) : null,
            xD = UD && !pD.formed ? ky(pD, FD, this.goal) : -1;
          xD >= 0 && sD.push([HF(pD.box, xD), xy(pD.box, xD)]);
          const dD = MF(pD.box);
          for (let sD = 0; sD < dD; sD++) {
            const dD = HF(pD.box, sD),
              uD = FD(dD),
              zD = null === uD ? null : Jy(pD, sD, uD, DD, UD, JD);
            if (null !== zD) {
              const DD = "wrong" !== zD && Uy(pD.box, sD, xD),
                JD = DD ? `${zD}Dim` : zD;
              let FD = kD.get(JD);
              FD || (FD = {
                draw: {
                  ghost: zD,
                  dim: DD
                },
                list: []
              }, kD.set(JD, FD)), FD.list.push(dD)
            }
          }
        }
        if (UD && this.startsBattery && this.goal) {
          const [DD, JD, sD] = this.goal, UD = [];
          for (const [kD, xD, dD] of jy) {
            const uD = [DD + kD, JD + xD, sD + dD];
            "Air" === FD(uD) && UD.push(uD)
          }
          if (UD.length > 0) {
            var xD;
            const DD = null !== (xD = kD.get("cell")) && void 0 !== xD ? xD : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            DD.list.push(...UD), kD.set("cell", DD)
          }
        }
        const dD = [...kD.keys()].sort(),
          uD = [...dD.map((DD => `${DD}:${kD.get(DD).list.join(";")}`)), `cue:${sD.join(";")}`].join("|");
        if (uD !== this.shownKey) {
          this.shownKey = uD, this.clearMeshes(DD);
          for (const JD of dD) {
            const {
              draw: FD,
              list: sD
            } = kD.get(JD);
            this.meshes.push(this.build(DD, FD, sD))
          }
          for (const [JD, FD] of sD) this.cues.push((0, We.r)(DD, yy(JD, FD), ty))
        }
      }
      build(DD, JD, FD) {
        let {
          ghost: kD,
          dim: sD
        } = JD;
        const {
          size: UD,
          colour: xD,
          alpha: dD
        } = py[kD], uD = FD[0], pD = [], zD = [];
        for (const [jD, tD, eD] of FD)(0, We.k)(pD, zD, [jD - uD[0] + .5, tD - uD[1] + .5, eD - uD[2] + .5], [UD, UD, UD]);
        return DD.createGameMesh({
          positions: pD,
          indices: zD
        }, {
          rgb: xD,
          alpha: dD * (sD ? .3 : 1)
        }, uD)
      }
      clearMeshes(DD) {
        for (const JD of [...this.meshes, ...this.cues]) DD.disposeGameMesh(JD);
        this.meshes = [], this.cues = []
      }
    }
    const fy = [.56, .83, 1],
      ny = [1, .3, .25];
    class qy {
      constructor(DD) {
        this.plans = DD, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(DD, JD, FD) {
        var kD;
        const sD = performance.now();
        if (sD - this.lastCheckMs < 150) return;
        this.lastCheckMs = sD;
        const UD = JD => hy(DD, JD),
          xD = null === (kD = DD.dN(JD)) || void 0 === kD ? void 0 : kD.name,
          dD = xD && "Reactor Frame" === SF(xD) ? DD.getTargetedBlock() : null,
          uD = dD ? [dD.Ie[0], dD.Ie[1], dD.Ie[2]] : null,
          pD = null !== uD && "Air" === UD(uD) && uD.every(((DD, JD) => Math.abs(DD + .5 - FD[JD]) <= 8)) ? uy(uD, FD, UD, (DD => this.inPlan(DD))) : null,
          zD = pD ? `${pD.box.ctrl.join()}|${pD.box.rot}|${pD.fits}` : "";
        zD !== this.shownKey && this.show(DD, zD, pD)
      }
      dispose(DD) {
        this.clear(DD), this.shownKey = ""
      }
      inPlan(DD) {
        return this.plans.all().some((JD => oF(JD.box, DD) >= 0))
      }
      show(DD, JD, FD) {
        if (this.clear(DD), this.shownKey = JD, !FD) return;
        const {
          box: kD,
          fits: sD
        } = FD, UD = sD ? fy : ny, {
          lo: xD,
          hi: dD
        } = yu(kD);
        this.meshes.push((0, We.r)(DD, (0, We.w)(xD, dD, .05), {
          rgb: UD,
          alpha: 1
        }));
        const uD = [],
          pD = HF(kD, 0)[1];
        for (let zD = 0; zD < kD.w * kD.d; zD++) {
          const [DD, , JD] = HF(kD, zD);
          uD.push([
            [DD + .5, pD + .02 + .01, JD + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, We.r)(DD, uD, {
          rgb: UD,
          alpha: .25
        }))
      }
      clear(DD) {
        for (const JD of this.meshes) DD.disposeGameMesh(JD);
        this.meshes = []
      }
    }
    const Iy = "buildAFactory2Game:";

    function cy(DD, JD, FD) {
      const kD = DD => {
          const [FD, kD, sD] = DD.box.ctrl;
          return FD === JD[0] && kD === JD[1] && sD === JD[2]
        },
        sD = DD.find((DD => kD(DD) || oF(DD.box, JD) >= 0));
      if (!sD) return null;
      const UD = function(DD, JD, FD) {
        const {
          w: kD,
          h: sD,
          d: UD
        } = DD.box, xD = "reactor" === DD.kind ? `${Iy}rxTitle` : `${Iy}batTitle`;
        if (DD.formed) return {
          key: `${Iy}lookPlanFormed`,
          kindKey: xD,
          w: kD,
          h: sD,
          d: UD,
          count: 0
        };
        let dD = 0,
          uD = 0;
        for (let zD = 0; zD < MF(DD.box); zD++) {
          const JD = FD(HF(DD.box, zD)),
            kD = null === JD ? "ok" : OF(DD.kind, gF(DD.box, zD), JD);
          dD += "missing" === kD ? 1 : 0, uD += "wrong" === kD || "blocked" === kD ? 1 : 0
        }
        const pD = function(DD, JD, FD) {
          if (JD < 0 || null === FD) return;
          const kD = gF(DD.box, JD),
            sD = OF(DD.kind, kD, FD);
          return "blocked" === sD ? `${Iy}lookWhy_blocked` : "wrong" === sD ? "ctrl" === kD ? `${Iy}lookWhy_ctrl` : `${Iy}lookWhy_reactor_${kD}` : void 0
        }(DD, oF(DD.box, JD), FD([JD[0], JD[1], JD[2]]));
        if (dD > 0) return {
          key: `${Iy}lookPlanToBuild`,
          kindKey: xD,
          w: kD,
          h: sD,
          d: UD,
          count: dD,
          why: pD
        };
        if (uD > 0) return {
          key: `${Iy}lookPlanTakeOut`,
          kindKey: xD,
          w: kD,
          h: sD,
          d: UD,
          count: uD,
          why: pD
        };
        return {
          key: "reactor" === DD.kind ? `${Iy}lookPlanNoRods` : `${Iy}lookPlanDone`,
          kindKey: xD,
          w: kD,
          h: sD,
          d: UD,
          count: 0
        }
      }(sD, JD, FD);
      return "reactor" === sD.kind && kD(sD) ? {
        ...UD,
        ctrl: !0
      } : UD
    }

    function Cy(DD, JD) {
      return DD === JD || null !== DD && null !== JD && DD.key === JD.key && DD.kindKey === JD.kindKey && DD.w === JD.w && DD.h === JD.h && DD.d === JD.d && DD.count === JD.count && DD.why === JD.why && DD.ctrl === JD.ctrl
    }

    function Zy() {
      return performance.now()
    }
    class Vy {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zy;
        this.now = DD, this.sentAt = void 0, this.sentAt = DD()
      }
      answered() {
        return this.age() > Is.d
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class by {
      constructor() {
        this.echoes = []
      }
      add(DD) {
        this.echoes = this.echoes.filter((DD => !DD.answered())), this.echoes.push(DD)
      }
      answered() {
        var DD, JD;
        return null === (DD = null === (JD = this.echoes.at(-1)) || void 0 === JD ? void 0 : JD.answered()) || void 0 === DD || DD
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((DD => DD.answered()))
      }
      age() {
        var DD, JD;
        return null !== (DD = null === (JD = this.echoes.at(-1)) || void 0 === JD ? void 0 : JD.age()) && void 0 !== DD ? DD : null
      }
      clear() {
        this.echoes = []
      }
    }
    class Ty {
      constructor(DD) {
        this.send = DD, this.value = null, this.sent = null, this.echoes = new by, this.down = !1, this.timer = null
      }
      shown(DD) {
        return null === this.value ? DD : this.down || this.value !== this.sent ? this.value : DD === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), DD) : this.value
      }
      pendingFor(DD) {
        return null !== this.value && this.value === this.sent && DD !== this.value ? this.echoes.age() : null
      }
      assume(DD, JD) {
        this.disarm(), this.down = !1, this.value = DD, this.sent = DD, this.echoes.clear(), this.echoes.add(JD)
      }
      press() {
        this.down = !0
      }
      drag(DD) {
        this.value = DD, this.arm(this.down ? 1e3 : 400)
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
      arm(DD) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), DD)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class iy {
      constructor() {
        this.pending = new Map
      }
      set(DD, JD, FD) {
        var kD;
        const sD = null !== (kD = this.pending.get(DD)) && void 0 !== kD ? kD : {
          on: JD,
          echoes: new by
        };
        sD.on = JD, sD.echoes.add(FD), this.pending.set(DD, sD)
      }
      shown(DD) {
        let JD = DD;
        for (const [FD, {
            on: kD,
            echoes: sD
          }] of this.pending) 0 !== (DD & FD) === kD && sD.agreeCounts() || sD.answered() ? this.pending.delete(FD) : JD = kD ? JD | FD : JD & ~FD;
        return JD
      }
      pendingMask() {
        let DD = 0;
        for (const JD of this.pending.keys()) DD |= JD;
        return DD
      }
      pendingFor(DD) {
        let JD = null;
        for (const [kD, {
            on: sD,
            echoes: UD
          }] of this.pending) {
          if (void 0 !== DD && 0 !== (DD & kD) === sD) continue;
          const xD = UD.age();
          var FD;
          if (null !== xD) JD = Math.max(null !== (FD = JD) && void 0 !== FD ? FD : 0, xD)
        }
        return JD
      }
      clear() {
        this.pending.clear()
      }
    }
    class my {
      constructor() {
        this.dims = null, this.echoes = new by, this.unmet = null
      }
      shown(DD) {
        var JD;
        return this.dims && (Ky(this.dims, DD) && this.echoes.agreeCounts() || this.echoes.answered()) && (Ky(this.dims, DD) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (JD = this.dims) && void 0 !== JD ? JD : DD
      }
      takeUnmet() {
        const DD = this.unmet;
        return this.unmet = null, DD
      }
      set(DD, JD) {
        this.dims = DD, this.echoes.add(JD)
      }
      pendingFor(DD) {
        return null === this.dims || DD && Ky(this.dims, DD) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function Ky(DD, JD) {
      return DD[0] === JD[0] && DD[1] === JD[1] && DD[2] === JD[2]
    }
    class Ey {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zy;
        this.now = DD, this.taps = new Map
      }
      tap(DD, JD, FD) {
        return !this.busy(DD) && (this.taps.set(DD, {
          at: this.now(),
          done: JD
        }), FD(), !0)
      }
      settle(DD) {
        for (const [JD, FD] of [...this.taps]) FD.done(DD) && this.taps.delete(JD)
      }
      busy(DD) {
        const JD = this.taps.get(DD);
        return !!JD && (!(this.now() - JD.at >= Is.d) || (this.taps.delete(DD), !1))
      }
      busyIds() {
        const DD = new Set;
        for (const JD of [...this.taps.keys()]) this.busy(JD) && DD.add(JD);
        return DD
      }
      clear() {
        this.taps.clear()
      }
    }

    function Yy() {
      return performance.now()
    }

    function My(DD) {
      const JD = DD.baf2RxNeed.map((DD => {
        let [JD, FD] = DD;
        return [JD, FD]
      }));
      return JSON.stringify([DD.baf2RxFormed, JD, DD.baf2RxBad, DD.baf2RxCells])
    }

    function Ny(DD, JD) {
      const FD = 0 !== (JD & mD),
        kD = 0 !== (DD.baf2RxFlags & mD);
      return !FD || kD || "running" !== DD.baf2RxState && "idle" !== DD.baf2RxState ? !FD && kD && "scram" === DD.baf2RxState && DD.baf2RxFuel > 0 ? "idle" : DD.baf2RxState : "scram"
    }

    function ay(DD) {
      return JSON.stringify([DD.baf2BatFormed, DD.baf2BatNeed, DD.baf2BatBad])
    }

    function Ry(DD) {
      return DD.join(",")
    }
    class Hy {
      constructor() {
        this.listeners = new Set
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      notify() {
        for (const DD of this.listeners) DD()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class oy {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(DD, JD) {
        this.lastAt = DD, this.lastUntil = DD + JD
      }
      answered(DD) {
        return this.lastAt >= DD || DD < this.lastUntil
      }
    }
    class gy {
      constructor(DD, JD) {
        this.send = DD, this.now = JD, this.hold = new my, this.picked = null, this.notTaken = null
      }
      shown(DD) {
        const JD = this.hold.shown(DD);
        if (this.hold.takeUnmet() && this.picked) {
          var FD;
          const {
            plans: JD,
            ctrl: kD,
            at: sD
          } = this.picked;
          this.picked = null, JD.unpredict(kD), null === (FD = this.notTaken) || void 0 === FD || FD.call(this, DD, sD)
        }
        return JD
      }
      pendingFor(DD) {
        return this.hold.pendingFor(DD)
      }
      pe(DD, JD, FD) {
        DD.predictSize(JD, FD), this.picked = {
          plans: DD,
          ctrl: JD,
          at: this.now()
        }, this.send(iD(JD, "plan", ...FD)), this.hold.set(FD, new Vy(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class vy {
      constructor(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Yy;
        this.plans = DD, this.readInterior = JD, this.sendRequest = FD, this.now = kD, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new iy, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Hy, this.redraw = null, this.size = new gy(FD, kD), this.oneShots = new Ey(kD), this.throttle = new Ty((DD => this.sendEchoed("throttle", DD)))
      }
      set(DD) {
        !DD.baf2RxOpen && this.raw && Ry(this.raw.baf2RxAt) === Ry(DD.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(DD), this.zj(DD)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(DD) {
        this.size.notTaken = DD
      }
      resize(DD) {
        this.raw && (this.size.pe(this.plans, this.raw.baf2RxAt, DD), this.zj(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const DD = this.raw.baf2RxAt;
        this.plans.setStarter(DD, !this.plans.showsStarter(DD)), this.zj(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.zj(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.zj(this.raw)
      }
      send(DD) {
        if (this.raw) {
          for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
          this.sendRequest(iD(this.raw.baf2RxAt, DD, ...FD))
        }
      }
      tap(DD, JD) {
        this.raw && this.oneShots.tap(DD, function(DD, JD) {
          if ("start" === DD) return DD => 0 === (DD.baf2RxFlags & mD);
          if ("odConfirm" === DD) return DD => 0 !== (DD.baf2RxFlags & KD);
          const FD = My(JD);
          return DD => My(DD) !== FD
        }(DD, this.raw), JD) && ("start" === DD && (this.startedAt = this.now()), this.zj(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(mD, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(DD, JD) {
        if (!this.raw) return;
        const FD = DD === mD ? this.sendEchoed(JD ? "scram" : "start") : this.sendEchoed("od", JD ? 1 : 0);
        this.flags.set(DD, JD, FD), JD && DD === mD && this.throttle.assume(0, FD), this.zj(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(DD) {
        this.throttle.drag(DD), this.raw && this.zj(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.zj(this.raw)
      }
      subscribe(DD) {
        return this.listeners.subscribe(DD)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(DD) {
        for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
        return this.sendRequest(iD(this.raw.baf2RxAt, DD, ...FD)), new Vy(this.now)
      }
      zj(DD) {
        var JD;
        this.raw = DD;
        const FD = this.flags.shown(DD.baf2RxFlags),
          kD = {
            ...DD,
            baf2RxFlags: FD,
            baf2RxTarget: this.throttle.shown(DD.baf2RxTarget),
            baf2RxState: Ny(DD, FD)
          },
          sD = this.size.shown(kD.baf2RxDims),
          UD = this.throttle.pendingFor(),
          xD = [this.throttle.pendingFor(DD.baf2RxTarget), this.flags.pendingFor(DD.baf2RxFlags), this.size.pendingFor(DD.baf2RxDims)].some((DD => null !== DD)),
          dD = this.oneShots.busyIds(),
          uD = kD.baf2RxAt;
        let pD, zD, jD = null,
          tD = [Math.max(0, sD[0] - 2), Math.max(0, sD[1] - 2), Math.max(0, sD[2] - 2)];
        if (kD.baf2RxFormed) {
          const [DD, JD, FD] = kD.baf2RxDims;
          tD = [Math.max(0, DD - 2), Math.max(0, JD - 2), Math.max(0, FD - 2)], pD = Array.from(kD.baf2RxCells, Number), zD = `${tD.join(",")}:${kD.baf2RxCells}`
        } else {
          var eD;
          const DD = null === (eD = this.plans.planAt(uD)) || void 0 === eD ? void 0 : eD.box,
            JD = DD ? KF(DD, "reactor", ...sD) : iF(uD, 1, ...sD, mF("reactor", sD[0])),
            FD = this.readInterior(JD);
          jD = Ed(tD, FD), pD = FD, zD = `${tD.join(",")}:${FD.join("")}`
        }(null === (JD = this.looksOf) || void 0 === JD ? void 0 : JD.key) !== zD && (this.looksOf = {
          key: zD,
          looks: od(tD, pD)
        }), this.view = {
          status: kD,
          dims: sD,
          plan: jD,
          inner: tD,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(uD),
          odConfirmed: this.odConfirmed || 0 !== (kD.baf2RxFlags & RD),
          guide: this.plans.guideOn(),
          throttlePending: null !== UD,
          pendingFlags: this.flags.pendingMask(),
          busy: dD,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (xD || dD.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.zj(this.raw)
        }), 250))
      }
    }
    class Py {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yy;
        this.plans = DD, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Hy, this.redraw = null, this.size = new gy(JD, FD), this.oneShots = new Ey(FD)
      }
      set(DD) {
        !DD.baf2BatOpen && this.view && Ry(this.view.status.baf2BatAt) === Ry(DD.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(DD), this.zj(DD)
      }
      tap(DD, JD) {
        if (!this.view) return;
        const FD = ay(this.view.status);
        this.oneShots.tap(DD, (DD => ay(DD) !== FD), JD) && this.zj(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(DD) {
        this.size.notTaken = DD
      }
      resize(DD) {
        this.view && (this.size.pe(this.plans, this.view.status.baf2BatAt, DD), this.zj(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.zj(this.view.status)
      }
      subscribe(DD) {
        return this.listeners.subscribe(DD)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      zj(DD) {
        const JD = this.size.shown(DD.baf2BatDims),
          FD = this.oneShots.busyIds();
        this.view = {
          status: DD,
          dims: JD,
          capacity: ku(JD, DD.baf2BatDims) ? DD.baf2BatCapacity : Pd(...JD),
          guide: this.plans.guideOn(),
          busy: FD
        }, this.listeners.notify(), FD.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.zj(this.view.status)
        }), 250))
      }
    }
    const ly = "buildAFactory2Game:";

    function Oy() {
      var DD;
      const JD = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!JD) return null;
      const FD = JD.querySelector(".ExitButton");
      return function(DD, JD) {
        const FD = JD ? JD.left - 8 : DD.right;
        return {
          left: DD.left,
          top: DD.top,
          width: Math.max(0, FD - DD.left),
          height: DD.height
        }
      }(JD.getBoundingClientRect(), null !== (DD = null === FD || void 0 === FD ? void 0 : FD.getBoundingClientRect()) && void 0 !== DD ? DD : null)
    }
    const Qy = (0, kD.memo)((function(DD) {
      let {
        store: JD
      } = DD;
      const {
        t: FD
      } = (0, rs.I)(), [sD, UD] = (0, kD.useState)((() => JD.get())), [xD, dD] = (0, kD.useState)((() => performance.now()));
      (0, kD.useEffect)((() => (UD(JD.get()), JD.subscribe((() => {
        UD(JD.get()), dD(performance.now())
      })))), [JD]);
      const {
        alarm: uD,
        boomAt: pD
      } = sD, zD = null !== uD && null !== uD.secs, [jD, tD] = (0, kD.useState)(null);
      (0, kD.useEffect)((() => {
        if (!zD) return;
        tD(Oy());
        const DD = setInterval((() => {
          dD(performance.now()), tD(Oy())
        }), 250);
        return () => {
          clearInterval(DD)
        }
      }), [zD]);
      const [eD, yD] = (0, kD.useState)(!1);
      return (0, kD.useEffect)((() => {
        if (pD === -1 / 0) return;
        yD(!0);
        const DD = setTimeout((() => {
          yD(!1)
        }), 1300);
        return () => {
          clearTimeout(DD)
        }
      }), [pD]), (0, jU.jsxs)(jU.Fragment, {
        children: [null !== uD && (0, jU.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: FD(uD.hot ? `${ly}rxAlarmSiren` : `${ly}rxAlarmDamaged`, {
            amount: String(uD.damage)
          })
        }), null !== uD && null !== uD.secs && (0, jU.jsx)("div", {
          className: jD ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== jD && void 0 !== jD ? jD : void 0,
          "aria-live": "assertive",
          children: FD(`${ly}rxAlarmCountdown`, {
            amount: String((hD = uD.secs, rD = xD - uD.receivedAt, Math.max(1, Math.ceil(hD - rD / 1e3))))
          })
        }), eD && (0, jU.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var hD, rD
    }));
    class Xy {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      Ut(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const FD = DD.baf2RxAlarmAt.join(",");
        let kD = this.snapshot.boomAt;
        if (DD.baf2RxAlarmBoom) this.byReactor.delete(FD), kD = JD;
        else if (DD.baf2RxAlarmDamage <= 0) this.byReactor.delete(FD);
        else {
          var sD;
          this.byReactor.set(FD, {
            damage: DD.baf2RxAlarmDamage,
            secs: null !== (sD = DD.baf2RxAlarmSecs) && void 0 !== sD ? sD : null,
            hot: !0 === DD.baf2RxAlarmHot,
            receivedAt: JD
          })
        }
        this.zj(kD)
      }
      retain(DD) {
        let JD = !1;
        for (const FD of [...this.byReactor.keys()]) DD.has(FD) || (this.byReactor.delete(FD), JD = !0);
        JD && this.zj(this.snapshot.boomAt)
      }
      has(DD) {
        return this.byReactor.has(DD)
      }
      get() {
        return this.snapshot
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      zj(DD) {
        let JD = null;
        for (const FD of this.byReactor.values())(!JD || FD.damage > JD.damage) && (JD = FD);
        this.snapshot = {
          alarm: JD,
          boomAt: DD
        };
        for (const FD of this.listeners) FD()
      }
    }
    const wy = {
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

    function Wy(DD) {
      return [DD[0], DD[1], DD[2]]
    }

    function Ay(DD) {
      return `${DD[0]},${DD[1]},${DD[2]}`
    }
    class Dh {
      constructor(DD) {
        if (this.plans = DD, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var DD;
            return {
              active: this.glows.flatMap((DD => {
                let {
                  record: JD
                } = DD;
                return JD ? [JD] : []
              })),
              log: [...null !== (DD = this.devLog) && void 0 !== DD ? DD : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var DD;
        return null !== (DD = this.devLog) && void 0 !== DD ? DD : []
      }
      check(DD, JD, FD) {
        const kD = new Set(JD.map((DD => Ay(DD.box.ctrl))));
        for (const xD of function(DD, JD) {
            const FD = [],
              kD = new Map(DD);
            DD.clear();
            for (const sD of JD) {
              const JD = Oe(sD.box.ctrl),
                UD = sD.formed ? sD.level : 0;
              DD.set(JD, UD), UD > 0 && 0 === kD.get(JD) && FD.push(sD)
            }
            return FD
          }(this.levels, this.plans.all())) kD.has(Ay(xD.box.ctrl)) && this.show(DD, xD, "on", FD);
        const sD = this.plans.lastFormed();
        if (null === sD || sD.receivedAt <= this.flashedAt) return null;
        this.flashedAt = sD.receivedAt;
        const UD = function(DD, JD) {
          var FD;
          const kD = Oe(DD);
          return null !== (FD = JD.find((DD => Oe(DD.box.ctrl) === kD))) && void 0 !== FD ? FD : null
        }(sD.ctrl, JD);
        return UD && this.show(DD, UD, "formed", FD), UD
      }
      fade(DD, JD) {
        0 !== this.glows.length && (this.glows = this.glows.filter((FD => {
          let {
            mesh: kD,
            glow: sD,
            startMs: UD,
            record: xD
          } = FD;
          const dD = (JD - UD) / wy[sD].ms;
          return dD >= 1 ? (DD.disposeGameMesh(kD), xD && (xD.endMs = JD), !1) : (DD.setGameMesh(kD, {
            visibility: "formed" === sD ? 1 - dD : Math.sin(Math.PI * dD)
          }), !0)
        })))
      }
      dispose(DD) {
        for (const {
            mesh: FD
          }
          of this.glows) DD.disposeGameMesh(FD);
        this.glows = [], this.levels.clear();
        const JD = "undefined" !== typeof window ? window : null;
        (null === JD || void 0 === JD ? void 0 : JD.baf2Glows) === this.devAccessor && delete JD.baf2Glows
      }
      show(DD, JD, FD, kD) {
        const {
          lo: sD,
          hi: UD
        } = yu(JD.box);
        let xD = null;
        this.devLog && (xD = {
          glow: FD,
          ctrl: Wy(JD.box.ctrl),
          lo: Wy(sD),
          hi: Wy(UD),
          startMs: kD,
          endMs: null
        }, this.devLog.push(xD), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(DD, FD, (0, We.w)(sD, UD, wy[FD].thick)),
          glow: FD,
          startMs: kD,
          record: xD
        })
      }
      build(DD, JD, FD) {
        const kD = (0, We.r)(DD, FD, {
          rgb: wy[JD].colour,
          alpha: 1
        });
        return DD.setGameMesh(kD, {
          visibility: 0
        }), kD
      }
    }
    const Jh = 1 / .6,
      Fh = {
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
        blendMode: hd.e.Standard,
        soft: !0
      },
      kh = {
        ...Fh,
        size: [.25, .4],
        count: 2
      };

    function sh(DD) {
      return {
        colours: [DD, DD],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: hd.e.Add,
        soft: !1
      }
    }
    const Uh = sh([150, 225, 255]),
      xh = sh([185, 145, 255]),
      dh = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function uh(DD) {
      const JD = qJ[DD];
      return null === JD.fuelSlot || OJ(JD) ? dh.includes(DD) ? xh : Uh : Fh
    }
    const ph = {
        kind: "smokePuff"
      },
      zh = [.2, .025, .2];

    function jh(DD, JD) {
      const [
        [FD, kD, sD],
        [UD, xD, dD]
      ] = DD.colours;
      return {
        texture: DD.soft ? ph : "square_particle",
        capacity: JD,
        minLifeTime: DD.life[0] / Jh,
        maxLifeTime: DD.life[1] / Jh,
        minEmitPower: DD.power[0] * Jh,
        maxEmitPower: DD.power[1] * Jh,
        minSize: DD.size[0],
        maxSize: DD.size[1],
        emitRate: 0,
        gravity: [0, DD.lift * Jh * Jh, 0],
        dir1: [-DD.spread, 1, -DD.spread],
        dir2: [DD.spread, 1, DD.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [FD, kD, sD, DD.alpha],
          maxColor: [UD, xD, dD, DD.alpha]
        }, {
          timeFraction: 1,
          minColor: [FD, kD, sD, 0],
          maxColor: [UD, xD, dD, 0]
        }],
        blendMode: DD.blendMode
      }
    }
    class th {
      constructor(DD) {
        this.fixed = DD, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(DD, JD, FD) {
        var kD;
        if (FD === this.lastFrame) return !1;
        this.lastFrame = FD;
        const sD = this.at;
        sD[0] = JD[0] + .5, sD[1] = JD[1] + 1.025, sD[2] = JD[2] + .5;
        const UD = null !== (kD = this.fixed) && void 0 !== kD ? kD : dD() ? kh : Fh;
        let xD = this.particles.get(UD);
        return xD || (xD = DD.createParticles(function(DD) {
          return jh(DD, Math.ceil(12 * DD.count * DD.life[1]) + DD.count)
        }(UD), {
          pos: sD,
          half: zh
        }), this.particles.set(UD, xD)), xD.moveTo(sD), xD.emit(UD.count), !0
      }
      dispose() {
        for (const DD of this.particles.values()) DD.stop();
        this.particles.clear()
      }
    }
    class eh {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(DD) {
        this.indexed = !0;
        for (const JD of GJ) {
          const FD = uh(JD);
          for (let kD = 1; kD <= 4; kD++) {
            const sD = DD.blockNameToBlockId(`${JD}|meta|rot${kD}|Running`, !0);
            if (null === sD) continue;
            let UD = this.pufferIndexByStyle.get(FD);
            void 0 === UD && (UD = this.pufferList.push(new th(FD === Fh ? null : FD)) - 1, this.pufferIndexByStyle.set(FD, UD)), this.pufferIndexById[sD] = UD + 1
          }
        }
      }
      onAfterRender(DD, JD) {
        this.indexed || this.index(DD);
        const FD = performance.now(),
          kD = 0 === this.lastMs ? 0 : Math.min(FD - this.lastMs, 250) / 1e3;
        this.lastMs = FD, this.frame++, DD.particlesEnabled() ? (this.scan(DD, JD), this.puff(DD, kD)) : this.sources = []
      }
      dispose() {
        for (const DD of this.pufferList) DD.dispose();
        this.sources = [], this.found = []
      }
      scan(DD, JD) {
        0 === this.scanRow && (this.origin = [Math.floor(JD[0]) - 12, Math.floor(JD[1]) - 6, Math.floor(JD[2]) - 12]);
        const FD = Math.min(this.scanRow + 16, 325),
          [kD, sD, UD] = this.origin,
          xD = this.hits;
        xD.length = 0;
        for (let dD = this.scanRow; dD < FD; dD++) {
          const JD = kD + dD % 25,
            FD = sD + Math.floor(dD / 25);
          DD.scanBlocks(JD, FD, UD, JD + 1, FD + 1, UD + 25, this.pufferIndexById, xD)
        }
        for (let dD = 0; dD < xD.length; dD += 4) {
          const DD = xD[dD + 3];
          this.found.push({
            pos: [xD[dD], xD[dD + 1], xD[dD + 2]],
            az: DD,
            puffer: this.pufferList[this.pufferIndexById[DD] - 1]
          })
        }
        this.scanRow = FD, 325 === FD && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(DD, JD) {
        const FD = this.sources.length;
        if (0 !== FD) {
          this.budget = Math.min(this.budget + Math.min(FD / 1.2, 12) * JD, 2);
          for (let JD = 0; JD < FD && this.budget >= 1; JD++) {
            const JD = this.sources[this.cursor % FD];
            this.cursor = (this.cursor + 1) % FD, DD.getBlockId(JD.pos[0], JD.pos[1], JD.pos[2]) === JD.az && (JD.puffer.puff(DD, JD.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const yh = {
        ...sh([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      hh = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function rh(DD) {
      return 0 === DD.spots.length ? 0 : Math.min(1 * DD.level, 4)
    }

    function Gh(DD) {
      return 0 === DD.glass.length ? 0 : Math.min(.75 * DD.level, 3)
    }

    function Bh(DD) {
      return `${DD.ctrl.join(",")}:${DD.rot}:${DD.cu},${DD.cv}:${DD.w},${DD.h},${DD.d}`
    }

    function Lh(DD, JD) {
      const FD = JD.w - 2,
        kD = JD.h - 2,
        sD = JD.d - 2,
        UD = [];
      for (let xD = 0; xD < FD * kD * sD; xD++) {
        const dD = xD % FD,
          uD = Math.floor(xD / FD) % sD,
          pD = Math.floor(xD / (FD * sD));
        if (dD > 0 && dD < FD - 1 && uD > 0 && uD < sD - 1 && pD > 0 && pD < kD - 1) continue;
        const zD = HF(JD, PF(JD, xD)),
          jD = hy(DD, zD);
        if (null !== jD && "Fuel Rod" === SF(jD))
          for (const JD of hh) {
            const FD = [zD[0] + JD[0], zD[1] + JD[1], zD[2] + JD[2]];
            fh(DD, FD) && UD.push(nh(FD, JD))
          }
      }
      return UD
    }

    function Sh(DD, JD) {
      const {
        lo: FD,
        hi: kD
      } = yu(JD), sD = [];
      for (let UD = FD[0]; UD < kD[0]; UD++)
        for (let JD = FD[1]; JD < kD[1]; JD++) {
          const xD = UD === FD[0] || UD === kD[0] - 1 || JD === FD[1] || JD === kD[1] - 1 ? 1 : Math.max(1, kD[2] - 1 - FD[2]);
          for (let dD = FD[2]; dD < kD[2]; dD += xD) {
            const xD = [UD, JD, dD];
            if (!fh(DD, xD)) continue;
            const uD = UD === FD[0] ? hh[1] : UD === kD[0] - 1 ? hh[0] : dD === FD[2] ? hh[5] : dD === kD[2] - 1 ? hh[4] : JD === FD[1] ? hh[3] : hh[2];
            sD.push(nh(xD, uD))
          }
        }
      return sD
    }

    function fh(DD, JD) {
      const FD = hy(DD, JD);
      return null !== FD && "Reactor Glass" === SF(FD)
    }

    function nh(DD, JD) {
      return [
        [DD[0] + .5 + .55 * JD[0], DD[1] + .5 + .55 * JD[1], DD[2] + .5 + .55 * JD[2]],
        [0 === JD[0] ? .4 : .02, 0 === JD[1] ? .4 : .02, 0 === JD[2] ? .4 : .02]
      ]
    }
    class qh {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(DD, JD, FD, kD) {
        const sD = [],
          UD = new Set;
        for (const pD of JD) {
          var xD, dD, uD;
          const {
            box: JD
          } = pD;
          if ("reactor" !== pD.kind || pD.level <= 0 || (JD.ctrl[0] - FD[0]) ** 2 + (JD.ctrl[1] - FD[1]) ** 2 + (JD.ctrl[2] - FD[2]) ** 2 > 576) continue;
          const zD = Bh(JD);
          UD.add(zD);
          let jD = this.spots.get(zD);
          if ((!jD || kD - jD.at > 3e3) && (jD = {
              at: kD,
              spots: Lh(DD, JD),
              glass: Sh(DD, JD)
            }, this.spots.set(zD, jD)), 0 === jD.spots.length && 0 === jD.glass.length) continue;
          const tD = this.sparking.find((DD => DD.key === zD));
          sD.push({
            key: zD,
            level: pD.level,
            spots: jD.spots,
            glass: jD.glass,
            budget: null !== (xD = null === tD || void 0 === tD ? void 0 : tD.budget) && void 0 !== xD ? xD : 0,
            cursor: null !== (dD = null === tD || void 0 === tD ? void 0 : tD.cursor) && void 0 !== dD ? dD : 0,
            glassBudget: null !== (uD = null === tD || void 0 === tD ? void 0 : tD.glassBudget) && void 0 !== uD ? uD : 0
          })
        }
        for (const pD of this.spots.keys()) UD.has(pD) || this.spots.delete(pD);
        this.sparking = sD
      }
      emit(DD, JD, FD) {
        var kD;
        if (0 === this.sparking.length || !DD.particlesEnabled() || FD === this.lastFrame) return;
        this.lastFrame = FD;
        let sD = 0,
          UD = 0;
        for (const yD of this.sparking) sD += rh(yD), UD += Gh(yD);
        const xD = sD > 8 ? 8 / sD : 1,
          dD = UD > 6 ? 6 / UD : 1;
        let uD, pD = null,
          zD = null;
        for (const yD of this.sparking) yD.budget = Math.min(yD.budget + rh(yD) * xD * JD, 2), yD.budget >= 1 && (!pD || yD.budget > pD.budget) && (pD = yD), yD.glassBudget = Math.min(yD.glassBudget + Gh(yD) * dD * JD, 2), yD.glassBudget >= 1 && (!zD || yD.glassBudget > zD.glassBudget) && (zD = yD);
        if (pD) pD.budget--, uD = pD.spots[pD.cursor++ % pD.spots.length];
        else {
          if (!zD) return;
          zD.glassBudget--, uD = zD.glass[Math.floor(Math.random() * zD.glass.length)]
        }
        const [jD, tD] = uD, eD = null !== (kD = this.emitter) && void 0 !== kD ? kD : this.create(DD, jD, tD);
        eD.moveTo(jD, tD), eD.emit(yh.count)
      }
      dispose() {
        var DD;
        null === (DD = this.emitter) || void 0 === DD || DD.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(DD, JD, FD) {
        const kD = Math.ceil(14 * yh.count * yh.life[1]) + yh.count;
        return this.emitter = DD.createParticles(jh(yh, kD), {
          pos: JD,
          half: FD
        }), this.emitter
      }
    }
    const Ih = [2, 3.2],
      ch = 1 / 3,
      Ch = 1 / .6,
      Zh = {
        texture: ph,
        capacity: Math.ceil(18 * Ih[1]) + 4,
        minLifeTime: Ih[0] / Ch,
        maxLifeTime: Ih[1] / Ch,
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
        blendMode: hd.e.Standard
      };
    class Vh {
      constructor(DD) {
        this.plans = DD, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new qh, this.frame = 0, this.outline = new Dh(DD)
      }
      onAfterRender(DD, JD, FD) {
        const kD = performance.now(),
          sD = 0 === this.lastMs ? 0 : Math.min(kD - this.lastMs, 250) / 1e3;
        if (this.lastMs = kD, this.outline.fade(DD, kD), this.puff(DD, sD, FD), this.sparks.emit(DD, sD, this.frame++), kD - this.lastCheckMs < 150) return;
        this.lastCheckMs = kD;
        const UD = this.plans.all().filter((DD => DD.formed && bh(DD.box.ctrl, FD) <= 4096));
        this.plumes = UD.filter((DD => "reactor" === DD.kind && DD.level > 0)).map((DD => ({
          box: DD.box,
          level: DD.level
        }))), this.updateHums(DD, JD, UD, FD), this.sparks.update(DD, UD, FD, kD), this.chimeFormed(DD, JD, UD, kD)
      }
      dispose(DD) {
        var JD;
        this.outline.dispose(DD), null === (JD = this.steam) || void 0 === JD || JD.dispose(), this.steam = null, this.sparks.dispose();
        for (const FD of this.hums.values()) FD.stop();
        this.hums.clear()
      }
      chimeFormed(DD, JD, FD, kD) {
        const sD = this.outline.check(DD, FD, kD);
        sD && DD.playSound(JD, "exp_levelup", .6, 1, {
          ss: [sD.box.ctrl[0] + .5, sD.box.ctrl[1], sD.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(DD, JD, FD) {
        const kD = this.plumes;
        if (0 === kD.length || !DD.particlesEnabled()) return void(this.plumeBudget = 0);
        const sD = kD.reduce(((DD, JD) => DD + 3 * JD.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + sD * JD, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let UD = this.plumeCursor % (sD / 3);
        this.plumeCursor++;
        let xD = kD[0];
        for (const jD of kD) {
          if (UD < jD.level) {
            xD = jD;
            break
          }
          UD -= jD.level
        }
        const {
          lo: dD,
          hi: uD
        } = yu(xD.box);
        if (function(DD, JD, FD) {
            const kD = Math.max(DD[0] - FD[0], 0, FD[0] - JD[0]),
              sD = Math.max(DD[2] - FD[2], 0, FD[2] - JD[2]);
            return Math.hypot(kD, FD[1] - JD[1], sD)
          }(dD, uD, FD) < 6 && Math.random() > ch) return;
        const pD = [(dD[0] + uD[0]) / 2, uD[1] + .05, (dD[2] + uD[2]) / 2],
          zD = [(uD[0] - dD[0]) / 2 - .5, .05, (uD[2] - dD[2]) / 2 - .5];
        this.steam ??= DD.createParticles(Zh, {
          pos: pD,
          half: zD
        }), this.steam.moveTo(pD, zD), this.steam.emit(1)
      }
      updateHums(DD, JD, FD, kD) {
        const sD = new Map;
        for (const xD of FD) "reactor" === xD.kind && xD.level > 0 && bh(xD.box.ctrl, kD) <= 576 && sD.set(`${UD=xD.box.ctrl,`${UD[0]},${UD[1]},${UD[2]}`}:${xD.level}`, xD);
        var UD;
        for (const [xD, dD] of this.hums) sD.has(xD) || (dD.stop(), this.hums.delete(xD));
        for (const [xD, dD] of sD) {
          if (this.hums.has(xD)) continue;
          const {
            lo: FD,
            hi: kD
          } = yu(dD.box), sD = [(FD[0] + kD[0]) / 2, FD[1], (FD[2] + kD[2]) / 2], UD = DD.playSound(JD, "rocketEngineLoop", .08 + .06 * dD.level, .55, {
            ss: sD,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          UD && this.hums.set(xD, UD)
        }
      }
    }

    function bh(DD, JD) {
      return (DD[0] - JD[0]) ** 2 + (DD[1] - JD[1]) ** 2 + (DD[2] - JD[2]) ** 2
    }
    class Th {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      Ut(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const kD = [DD.baf2BombAt[0], DD.baf2BombAt[1], DD.baf2BombAt[2]],
          sD = DD.baf2BombR;
        if (DD.baf2BombBoom) {
          const DD = Math.hypot(JD[0] - kD[0], JD[1] - kD[1], JD[2] - kD[2]);
          this.zj({
            fuse: null,
            blast: {
              at: kD,
              r: sD,
              receivedAt: FD,
              distance: DD,
              flash: DD <= 3 * sD
            }
          })
        } else this.zj({
          ...this.snapshot,
          fuse: DD.baf2BombMs > 0 ? {
            at: kD,
            r: sD,
            endsAt: FD + DD.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      zj(DD) {
        this.snapshot = DD;
        for (const JD of this.listeners) JD()
      }
    }
    const ih = (0, kD.memo)((function(DD) {
      var JD;
      let {
        store: FD
      } = DD;
      const {
        t: sD
      } = (0, rs.I)(), [UD, xD] = (0, kD.useState)((() => FD.get())), [dD, uD] = (0, kD.useState)((() => performance.now()));
      (0, kD.useEffect)((() => (xD(FD.get()), FD.subscribe((() => {
        xD(FD.get()), uD(performance.now())
      })))), [FD]);
      const {
        fuse: pD,
        blast: zD
      } = UD;
      (0, kD.useEffect)((() => {
        if (!pD) return;
        const DD = setInterval((() => {
          uD(performance.now())
        }), 250);
        return () => {
          clearInterval(DD)
        }
      }), [pD]);
      const [jD, tD] = (0, kD.useState)(!1);
      (0, kD.useEffect)((() => {
        if (null === zD || void 0 === zD || !zD.flash) return;
        tD(!0);
        const DD = setTimeout((() => {
          tD(!1)
        }), 2500);
        return () => {
          clearTimeout(DD)
        }
      }), [zD]);
      const eD = pD ? function(DD, JD) {
        return DD.endsAt <= JD ? 0 : Math.ceil((DD.endsAt - JD) / 1e3)
      }(pD, dD) : 0;
      return (0, jU.jsxs)(jU.Fragment, {
        children: [eD > 0 && (0, jU.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: sD("buildAFactory2Game:bombCountdown", {
            amount: String(eD),
            radius: String(null !== (JD = null === pD || void 0 === pD ? void 0 : pD.r) && void 0 !== JD ? JD : 0)
          })
        }), jD && (0, jU.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function mh(DD) {
      const JD = Math.min(4, Math.max(1, DD / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * DD / 4)),
        capSpread: Math.min(5 * DD / 8, 24 * JD),
        capThick: 6 * JD,
        stemHalfWidth: 3 * JD,
        puffScale: JD
      }
    }
    class Kh {
      constructor() {
        this.held = !1
      }
      hold(DD) {
        DD.getCameraFar() < 1e3 && (DD.setCameraFar(1e3), this.held = !0)
      }
      release(DD) {
        this.held && (this.held = !1, DD.setCameraFar(null))
      }
    }
    const Eh = 1 / .6,
      Yh = [.2, .1, .2],
      Mh = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      Nh = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: hd.e.Standard,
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
      ah = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: hd.e.Standard,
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
      Rh = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: hd.e.Standard,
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
      Hh = {
        texture: ph,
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
        blendMode: hd.e.Add
      };
    class oh {
      constructor(DD) {
        this.store = DD, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Kh, this.timers = []
      }
      onAfterRender(DD, JD) {
        const FD = performance.now(),
          kD = 0 === this.lastMs ? 0 : Math.min(FD - this.lastMs, 250) / 1e3;
        this.lastMs = FD;
        const {
          fuse: sD,
          blast: UD
        } = this.store.get();
        null !== UD && UD !== this.shownBlast && (this.shownBlast = UD, this.startBlast(DD, JD, UD, FD));
        const xD = DD.particlesEnabled();
        null !== sD && sD.endsAt > FD && xD ? this.emitBeacon(DD, sD, kD, FD) : this.beaconBudget = 0, null !== this.cloud && (FD - this.cloud.startMs > 33e3 ? this.disposeCloud(DD) : (this.far.hold(DD), xD && this.emitCloud(DD, kD, FD)))
      }
      dispose(DD) {
        var JD;
        null === (JD = this.beacon) || void 0 === JD || JD.dispose(), this.beacon = null, this.disposeCloud(DD);
        for (const FD of this.timers) clearTimeout(FD);
        this.timers.length = 0
      }
      emitBeacon(DD, JD, FD, kD) {
        const sD = JD.endsAt - kD < 5e3 ? 350 : 1e3,
          UD = .5 + .5 * Math.sin(2 * Math.PI * kD / sD);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * UD * FD, 4), this.beaconBudget < 1) return;
        const xD = Math.floor(this.beaconBudget);
        this.beaconBudget -= xD;
        const [dD, uD, pD] = JD.at, zD = [dD + .5, uD + 1.1, pD + .5];
        this.beacon ??= DD.createParticles(Hh, {
          pos: zD,
          half: Yh
        }), this.beacon.moveTo(zD), this.beacon.emit(xD)
      }
      startBlast(DD, JD, FD, kD) {
        var sD;
        null === (sD = this.beacon) || void 0 === sD || sD.dispose(), this.beacon = null, this.disposeCloud(DD);
        const UD = (0, ed.isMobile)() ? .5 : 1;
        this.streams = [Nh, ah, Rh].map((DD => {
          const JD = Math.round(DD.count * UD);
          return {
            spec: DD,
            particles: null,
            rate: JD / ((DD.toMs - DD.fromMs) / 1e3),
            budget: 0,
            left: JD
          }
        })), this.cloud = {
          blast: FD,
          startMs: kD
        };
        const xD = Math.max(.25, 1 - FD.distance / (6 * FD.r)),
          dD = FD.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [FD, kD, sD] of Mh) vh(DD, JD, FD, xD * kD, sD)
        }), dD))
      }
      emitCloud(DD, JD, FD) {
        const {
          blast: kD,
          startMs: sD
        } = this.cloud, UD = FD - sD, [xD, dD, uD] = kD.at, pD = mh(kD.r);
        for (const zD of this.streams) {
          const {
            spec: FD
          } = zD;
          if (zD.left <= 0 || UD < FD.fromMs) continue;
          zD.budget += zD.rate * JD;
          const sD = Math.min(Math.floor(zD.budget), zD.left);
          if (sD < 1) continue;
          zD.budget -= sD, zD.left -= sD;
          const jD = zD.particles ??= this.createStream(DD, FD, kD);
          if (FD === Nh) {
            const DD = pD.stemHalfWidth;
            jD.moveTo([xD, dD + 1, uD], [DD, 1, DD])
          } else if (FD === ah) {
            const DD = pD.capSpread * Math.min(1, (UD - FD.fromMs) / 3e3),
              JD = Math.sqrt(Math.random()),
              kD = 2 * Math.random() * Math.PI,
              sD = Math.cos(kD) * JD,
              zD = Math.sin(kD) * JD,
              tD = xD + sD * DD,
              eD = uD + zD * DD,
              yD = pD.capThick,
              hD = dD + pD.capHeight + yD * (1 - JD * JD) * 2;
            jD.setDirections([.7 * sD, .05, .7 * zD], [sD, .2, zD]), jD.moveTo([tD, hD, eD], [yD, yD, yD])
          } else {
            this.ringAngle += 2.39996;
            const DD = Math.cos(this.ringAngle),
              JD = Math.sin(this.ringAngle);
            jD.setDirections([DD, .05, JD], [DD, .1, JD]), jD.moveTo([xD + 2 * DD, dD + .5, uD + 2 * JD], [0, .5, 0])
          }
          jD.emit(sD)
        }
      }
      createStream(DD, JD, FD) {
        const {
          r: kD
        } = FD, sD = Math.max(JD.life[0], kD / 25), UD = JD === Rh ? [.9 * sD, sD] : JD.life, xD = mh(kD), dD = JD === Rh ? 1 : xD.puffScale, uD = {
          texture: ph,
          capacity: JD.count + 4,
          minLifeTime: UD[0] / Eh,
          maxLifeTime: UD[1] / Eh,
          minSize: JD.size[0] * dD,
          maxSize: JD.size[1] * dD,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, JD.gravity * Eh * Eh, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: JD.from[0],
            maxColor: JD.from[1]
          }, {
            timeFraction: .6,
            minColor: gh(JD.from[0], JD.to[0]),
            maxColor: gh(JD.from[1], JD.to[1])
          }, {
            timeFraction: 1,
            minColor: JD.to[0],
            maxColor: JD.to[1]
          }],
          blendMode: JD.blend
        };
        if (JD === Nh) {
          const DD = xD.capHeight / ((UD[0] + UD[1]) / 2);
          uD.minEmitPower = .9 * DD * Eh, uD.maxEmitPower = 1.05 * DD * Eh, uD.dir1 = [-.1, 1, -.1], uD.dir2 = [.1, 1, .1]
        } else JD === ah ? (uD.minEmitPower = 1.2, uD.maxEmitPower = 2, uD.dir1 = [-1, .05, -1], uD.dir2 = [1, .2, 1]) : (uD.minEmitPower = 39.583333333333336, uD.maxEmitPower = 41.66666666666667, uD.dir1 = [1, 0, 0], uD.dir2 = [1, 0, 0]);
        return DD.createParticles(uD, {
          pos: FD.at
        })
      }
      disposeCloud(DD) {
        for (const FD of this.streams) {
          var JD;
          null === (JD = FD.particles) || void 0 === JD || JD.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(DD)
      }
    }

    function gh(DD, JD) {
      return [(DD[0] + JD[0]) / 2, (DD[1] + JD[1]) / 2, (DD[2] + JD[2]) / 2, .75 * DD[3]]
    }

    function vh(DD, JD, FD, kD, sD) {
      try {
        DD.playSound(JD, FD, kD, sD)
      } catch (UD) {
        console.error(UD)
      }
    }
    const Ph = {
        capacity: 720,
        perS: 100
      },
      lh = {
        capacity: 320,
        perS: 44
      };
    class Oh {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(DD, JD) {
        this.zone = {
          centre: [...DD.centre],
          r: DD.r,
          band: DD.band ? [DD.band[0], DD.band[1]] : void 0
        }, this.endsAt = JD
      }
      stop() {
        this.zone = null
      }
      Ut(DD, JD) {
        const {
          baf2FalloutMs: FD,
          baf2FalloutAt: kD,
          baf2FalloutR: sD,
          baf2FalloutY: UD
        } = DD;
        FD > 0 && kD && void 0 !== sD ? this.start({
          centre: kD,
          r: sD,
          band: UD
        }, JD + FD) : this.stop()
      }
      perS(DD, JD, FD) {
        const kD = this.zone;
        if (!kD) return 0;
        const sD = this.endsAt - DD;
        return sD <= 0 ? (this.zone = null, 0) : kD.band && (JD[1] < kD.band[0] || JD[1] > kD.band[1]) || Math.hypot(JD[0] - kD.centre[0], JD[2] - kD.centre[2]) > kD.r ? 0 : FD.perS * Math.min(1, sD / 5e3)
      }
    }
    const Qh = [5, 7],
      Xh = [24, 8, 24],
      wh = .5,
      Wh = 1 / .6,
      Ah = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Dr {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ed.isMobile)();
        this.state = new Oh, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(DD) {
          return DD ? lh : Ph
        }(DD)
      }
      startFallout(DD, JD) {
        this.state.start(DD, JD)
      }
      stopFallout() {
        this.state.stop()
      }
      Ut(DD) {
        this.state.Ut(DD, performance.now())
      }
      onAfterRender(DD, JD) {
        var FD;
        const kD = performance.now(),
          sD = 0 === this.lastMs ? 0 : Math.min(kD - this.lastMs, 250) / 1e3;
        this.lastMs = kD;
        const UD = this.state.perS(kD, JD, this.tier);
        if (UD <= 0 || !DD.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + UD * sD, UD / 4);
        const xD = Math.floor(this.budget);
        if (xD < 1) return;
        this.budget -= xD;
        const dD = this.at;
        dD[0] = JD[0], dD[1] = JD[1] + 12, dD[2] = JD[2];
        const uD = null !== (FD = this.systems) && void 0 !== FD ? FD : this.create(DD, dD),
          pD = this.amounts;
        pD[0] = 0, pD[1] = 0;
        for (let zD = 0; zD < xD; zD++) pD[Math.random() < .3 ? 1 : 0]++;
        for (let zD = 0; zD < uD.length; zD++) pD[zD] > 0 && (uD[zD].moveTo(dD, Xh), uD[zD].emit(pD[zD]))
      }
      dispose() {
        for (const JD of null !== (DD = this.systems) && void 0 !== DD ? DD : []) {
          var DD;
          JD.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(DD, JD) {
        return this.systems = Ah.map((FD => {
          let {
            rgba: [kD, sD, UD, xD],
            share: dD
          } = FD;
          const uD = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * dD),
            minLifeTime: Qh[0] / Wh,
            maxLifeTime: Qh[1] / Wh,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [wh, -1, wh],
            colorGradients: [{
              timeFraction: 0,
              minColor: [kD, sD, UD, 0]
            }, {
              timeFraction: .15,
              minColor: [kD, sD, UD, xD]
            }, {
              timeFraction: .8,
              minColor: [kD, sD, UD, xD]
            }, {
              timeFraction: 1,
              minColor: [kD, sD, UD, 0]
            }],
            blendMode: hd.e.Standard
          };
          return DD.createParticles(uD, {
            pos: JD,
            half: Xh
          })
        })), this.systems
      }
    }
    const Jr = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function Fr(DD) {
      const JD = /\|rot(\d)/.exec(DD);
      return Jr[JD ? Number(JD[1]) : 1]
    }
    var kr = FD(719),
      sr = FD(45655);
    const Ur = new Set(kr.h);

    function xr(DD) {
      if (-2 !== DD.count) return null;
      const JD = wD(DD.item);
      return null !== JD && Ur.has(JD) ? JD : null
    }

    function dr(DD) {
      const {
        width: JD,
        height: FD
      } = (0, sr.b)(DD).hitBoxDimensions;
      return .55 / Math.max(JD, FD)
    }

    function ur(DD, JD, FD) {
      if (!FD) return !1;
      const kD = DD[0] + .5 - JD[0],
        sD = DD[1] + .5 - JD[1],
        UD = DD[2] + .5 - JD[2];
      return kD * kD + sD * sD + UD * UD <= 576
    }

    function pr(DD, JD) {
      return Math.atan2(DD[0], DD[2]) + Math.PI + JD
    }

    function zr(DD, JD) {
      const FD = 2 * Math.PI;
      return (DD + FD * JD / 1e4) % FD
    }
    class jr {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = DD, this.now = JD, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = DD.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(DD, JD) {
        if (0 === this.farms.size) return;
        const FD = this.now(),
          kD = Number.isNaN(this.frameMs) ? 0 : Math.min(FD - this.frameMs, 100);
        this.frameMs = FD, FD - this.checkedMs >= 1e3 && (this.checkedMs = FD, this.check(DD, JD));
        for (const sD of this.farms.values()) sD.shown && sD.running && null !== sD.model && kD > 0 && (sD.spin = zr(sD.spin, kD), sD.model.setPose(sD.feet, pr(sD.front, sD.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const DD of this.farms.values()) this.drop(DD);
        this.farms.clear()
      }
      sync() {
        const DD = new Set;
        for (const JD of this.labels.list()) {
          const FD = xr(JD);
          if (null === FD) continue;
          DD.add(JD.key);
          const kD = this.farms.get(JD.key);
          if ((null === kD || void 0 === kD ? void 0 : kD.mob) === FD) continue;
          kD && this.drop(kD);
          const [sD, UD, xD] = JD.pos;
          this.farms.set(JD.key, {
            pos: JD.pos,
            feet: [sD + .5, UD + 1, xD + .5],
            mob: FD,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [JD, FD] of this.farms) DD.has(JD) || (this.drop(FD), this.farms.delete(JD));
        this.checkedMs = -1 / 0
      }
      check(DD, JD) {
        for (const FD of this.farms.values()) {
          const [kD, sD, UD] = FD.pos, xD = hy(DD, FD.pos);
          null !== xD && SF(xD) === gD && ur(FD.pos, JD, "Air" === hy(DD, [kD, sD + 1, UD])) ? (FD.running = xD.endsWith("|Running"), FD.front = Fr(xD), null === FD.model && (FD.model = DD.createMobModel(FD.mob, dr(FD.mob)), null === FD.model) || (FD.model.setPose(FD.feet, pr(FD.front, FD.spin)), FD.shown || (FD.model.setVisible(!0), FD.shown = !0))) : (FD.shown && null !== FD.model && FD.model.setVisible(!1), FD.shown = !1)
        }
      }
      drop(DD) {
        var JD;
        null === (JD = DD.model) || void 0 === JD || JD.dispose(), DD.model = null, DD.shown = !1
      }
    }
    class tr {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(DD) {
        var JD;
        this.island = DD.baf2ColIsland, this.islandSite = (JD = DD.baf2ColSite) && 8 === JD.length ? {
          spawnXZ: [JD[0], JD[1]],
          coreXZ: [JD[2], JD[3]],
          minXZ: [JD[4], JD[5]],
          maxXZ: [JD[6], JD[7]]
        } : null, this.views = DD.baf2ColList.map((DD => ({
          entry: zJ(DD)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(DD) {
        this.status = DD, this.emit()
      }
      onOpen(DD) {
        this.openHeld = DD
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
        return this.views.map((DD => DD.entry))
      }
      entryAtRoot(DD) {
        var JD;
        return null === (JD = this.views.find((JD => {
          let {
            entry: FD
          } = JD;
          return FD.focus[0] === DD[0] && FD.focus[1] === DD[1] + 1 && FD.focus[2] === DD[2]
        }))) || void 0 === JD ? void 0 : JD.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(DD, JD) {
        return Lu(this.entries(), DD, JD)
      }
      lookSource() {
        return {
          handles: DD => Fk(DD) >= 0 || kk(DD),
          line: (DD, JD) => this.lookLine(DD, JD),
          version: () => this.beamsVersion
        }
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const DD of this.listeners) DD()
      }
    }
    const er = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((DD => DD / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((DD => [DD, DD + 1, DD + 2, DD, DD + 2, DD + 3]))
    };

    function yr(DD, JD, FD, kD, sD, UD, xD) {
      let dD = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const uD = Math.cos(dD),
        pD = Math.sin(dD),
        zD = DD.positions.length / 3,
        {
          positions: jD,
          indices: tD
        } = er;
      for (let eD = 0; eD < jD.length; eD += 3) {
        const dD = jD[eD] * sD,
          zD = jD[eD + 2] * xD;
        DD.positions.push(JD + dD * uD + zD * pD, FD + jD[eD + 1] * UD, kD - dD * pD + zD * uD)
      }
      for (const eD of tD) DD.indices.push(zD + eD)
    }

    function hr(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return JD < 1 ? {
        rgb: DD,
        alpha: JD
      } : {
        rgb: DD,
        alpha: 1,
        opaque: !0
      }
    }
    class rr {
      constructor(DD, JD) {
        this.style = DD, this.perSource = JD, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(DD) {
        this.sources = DD, 0 === DD.length && (this.budget = 0)
      }
      Yj(DD, JD, FD) {
        const kD = this.sources.length;
        if (0 !== kD) {
          var sD, UD;
          this.budget = Math.min(this.budget + (sD = kD, UD = this.perSource, Math.min(sD * UD, Ku) * JD), 2);
          for (let JD = 0; JD < kD && this.budget >= 1; JD++) {
            const JD = this.sources[this.cursor % kD];
            this.cursor = (this.cursor + 1) % kD;
            if (!(Math.max(Math.abs(JD.x - FD[0]), Math.abs(JD.y - FD[1]), Math.abs(JD.z - FD[2])) > 32)) return this.puff(DD, JD), void this.budget--
          }
        }
      }
      dispose() {
        var DD;
        null === (DD = this.particles) || void 0 === DD || DD.dispose(), this.particles = null, this.sources = []
      }
      puff(DD, JD) {
        let {
          x: FD,
          y: kD,
          z: sD,
          h: UD,
          faces: xD
        } = JD;
        const dD = function(DD, JD, FD, kD, sD) {
            const [UD, xD, dD] = sD[Math.floor(Math.random() * sD.length)], uD = .04, pD = (DD, JD, FD) => DD > 0 ? JD + FD + uD : DD < 0 ? JD - uD : JD + .1, zD = (DD, JD, FD) => DD > 0 ? JD + FD + uD : DD < 0 ? JD - uD : JD + FD - .1, jD = [pD(UD, DD, 1), pD(xD, JD, kD), pD(dD, FD, 1)], tD = [zD(UD, DD, 1), zD(xD, JD, kD), zD(dD, FD, 1)];
            return {
              pos: [(jD[0] + tD[0]) / 2, (jD[1] + tD[1]) / 2, (jD[2] + tD[2]) / 2],
              half: [(tD[0] - jD[0]) / 2, (tD[1] - jD[1]) / 2, (tD[2] - jD[2]) / 2],
              out: [UD, xD, dD]
            }
          }(FD, kD, sD, UD, xD),
          {
            style: uD
          } = this,
          pD = this.particles ??= DD.createParticles(jh(uD, Math.ceil(uD.count * Ku * uD.life[1]) + 4), dD);
        pD.moveTo(dD.pos, dD.half);
        const [zD, jD, tD] = dD.out, eD = uD.spread;
        pD.setDirections([zD - eD, .6 + jD, tD - eD], [zD + eD, 1 + jD, tD + eD]), pD.emit(uD.count)
      }
    }
    const Gr = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class Br {
      constructor() {
        this.green = new rr(Yu.green, iu), this.pink = new rr(Yu.pink, mu), this.colliders = [], this.lastMs = 0
      }
      setSources(DD) {
        this.colliders = DD;
        const JD = [],
          FD = [];
        for (const kD of DD) {
          const [DD, sD, UD] = kD.focus;
          JD.push({
            x: DD,
            y: sD - 1,
            z: UD,
            h: 2,
            faces: Gr
          });
          for (let JD = 0; JD < 4; JD++) {
            if (!kD.live[JD]) continue;
            const [DD, sD, UD] = xk(kD.focus, JD, XF.LASER_D), [xD, , dD] = Uk[JD], uD = Gr.filter((DD => DD[0] !== xD || DD[2] !== dD || 0 !== DD[1]));
            FD.push({
              x: DD,
              y: sD,
              z: UD,
              h: 1,
              faces: uD
            })
          }
        }
        this.green.setSources(JD), this.pink.setSources(FD)
      }
      onAfterRender(DD) {
        const JD = performance.now(),
          FD = 0 === this.lastMs ? 0 : Math.min(JD - this.lastMs, 250) / 1e3;
        if (this.lastMs = JD, 0 === this.colliders.length || !DD.particlesEnabled()) return;
        const kD = DD.getCameraPosition();
        this.green.Yj(DD, FD, kD), this.pink.Yj(DD, FD, kD)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Lr = 1.04,
      Sr = hr([1, 120 / 255, 220 / 255]),
      fr = hr([1, .25, .25], .35);
    class nr {
      constructor(DD) {
        this.store = DD, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new Br
      }
      onAfterRender(DD) {
        this.store.version() !== this.builtVersion && this.rebuild(DD);
        const JD = performance.now();
        for (const FD of this.beams) {
          const kD = 1 + .35 * Math.sin(JD / 700 * Math.PI * 2 + FD.phase);
          DD.setGameMesh(FD.mesh, {
            scale: [FD.alongX ? 1 : kD, kD, FD.alongX ? kD : 1]
          })
        }
        this.glow.onAfterRender(DD)
      }
      dispose(DD) {
        this.clear(DD), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(DD) {
        this.clear(DD), this.builtVersion = this.store.version();
        const JD = [];
        for (const {
            entry: FD
          }
          of this.store.colliders()) FD.on && FD.live.some(Boolean) && (this.addBeams(DD, FD), JD.push(FD)), FD.blockers.length > 0 && this.addMarkers(DD, FD);
        this.glow.setSources(JD)
      }
      addBeams(DD, JD) {
        const [FD, kD, sD] = JD.focus, UD = Tu - .25, xD = (.25 + Tu) / 2;
        for (let dD = 0; dD < 4; dD++) {
          if (!JD.live[dD]) continue;
          const [uD, , pD] = Uk[dD], zD = 0 !== uD, jD = {
            positions: [],
            indices: []
          };
          yr(jD, 0, 0, 0, zD ? UD : .2, .2, zD ? .2 : UD);
          const tD = [FD + .5 + uD * xD, kD + .5, sD + .5 + pD * xD],
            eD = DD.createGameMesh(jD, Sr, tD);
          this.meshes.push(eD), this.beams.push({
            mesh: eD,
            alongX: zD,
            phase: dD * Math.PI / 2
          })
        }
      }
      addMarkers(DD, JD) {
        const FD = JD.blockers[0],
          kD = {
            positions: [],
            indices: []
          };
        for (const [sD, UD, xD] of JD.blockers) yr(kD, sD - FD[0] + .5, UD - FD[1] + .5, xD - FD[2] + .5, Lr, Lr, Lr);
        this.meshes.push(DD.createGameMesh(kD, fr, FD))
      }
      clear(DD) {
        for (const JD of this.meshes) DD.disposeGameMesh(JD);
        this.meshes = [], this.beams = []
      }
    }
    const qr = [.56, .83, 1],
      Ir = [1, .73, .08],
      cr = [1, .25, .25],
      Cr = [.85, .85, .85],
      Zr = [.3, .45, .6];

    function Vr(DD, JD, FD, kD) {
      let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const xD = sD / 2,
        dD = sD + UD;
      for (const uD of [-xD, xD])
        for (const sD of [-xD, xD]) yr(DD, JD, FD + uD, kD + sD, dD, UD, UD), yr(DD, JD + uD, FD, kD + sD, UD, dD, UD), yr(DD, JD + uD, FD + sD, kD, UD, UD, dD)
    }

    function br(DD) {
      return JD => DD.isBlockInLoadedChunk(JD[0], JD[1], JD[2]) && 0 === DD.getBlockId(JD[0], JD[1], JD[2])
    }

    function Tr(DD) {
      return DD.map((DD => {
        let {
          free: JD,
          blocked: FD,
          gaps: kD,
          supports: sD
        } = DD;
        return `${JD.join(";")}|${FD.join(";")}|${kD.join(";")}|${sD.join(";")}`
      })).join("/")
    }

    function ir(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const UD = JD[0],
        xD = {
          positions: [],
          indices: []
        };
      for (const [dD, uD, pD] of JD) Vr(xD, dD - UD[0] + .5, uD - UD[1] + .5, pD - UD[2] + .5, kD, sD);
      return DD.createGameMesh(xD, FD, UD)
    }
    class mr {
      constructor(DD) {
        this.store = DD, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(DD, JD, FD) {
        var kD;
        const sD = null === (kD = DD.dN(JD)) || void 0 === kD ? void 0 : kD.name;
        if (sD !== WF && sD !== wF) return void("" !== this.shownKey && this.show(DD, "", []));
        const UD = performance.now();
        if (UD - this.lastCheckMs >= 200 && (this.lastCheckMs = UD, sD === WF ? this.check(DD, FD) : this.preview(DD, FD)), this.pulses.length > 0) {
          const JD = 1 + .12 * Math.sin(UD / 1e3 * 1.25 * Math.PI * 2),
            FD = [JD, JD, JD];
          for (const kD of this.pulses) DD.setGameMesh(kD, {
            scale: FD
          })
        }
      }
      dispose(DD) {
        this.clear(DD), this.shownKey = ""
      }
      check(DD, JD) {
        const FD = br(DD),
          kD = [];
        for (const {
            entry: UD
          }
          of this.store.colliders()) {
          UD.focus.every(((DD, FD) => Math.abs(DD + .5 - JD[FD]) <= XF.GHOST_REACH)) && kD.push(bu(UD, FD))
        }
        const sD = Tr(kD);
        sD !== this.shownKey && this.show(DD, sD, kD)
      }
      preview(DD, JD) {
        const FD = DD.getTargetedBlock(),
          kD = FD ? [FD.Ie[0], FD.Ie[1], FD.Ie[2]] : null,
          sD = null !== kD && kD.every(((DD, FD) => Math.abs(DD + .5 - JD[FD]) <= 8)),
          UD = this.store.site(),
          xD = sD && UD ? function(DD, JD, FD) {
            const kD = sk(DD);
            if (!kD.every(JD)) return null;
            const sD = pk(DD, FD);
            return {
              column: kD,
              spots: bu({
                focus: kD[1],
                lasers: [!1, !1, !1, !1],
                open: sD,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, JD),
              fits: sD.filter(Boolean).length >= XF.MIN_SPOTS
            }
          }(kD, br(DD), UD) : null,
          dD = xD ? [xD.spots] : [],
          uD = xD ? `preview ${kD.join(",")}|${xD.fits}|${Tr(dD)}` : "";
        var pD, zD;
        uD !== this.shownKey && this.show(DD, uD, dD, null !== (pD = null === xD || void 0 === xD ? void 0 : xD.column) && void 0 !== pD ? pD : [], null === (zD = null === xD || void 0 === xD ? void 0 : xD.fits) || void 0 === zD || zD)
      }
      show(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          sD = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(DD), this.shownKey = JD, kD.length > 0 && this.meshes.push(ir(DD, kD, hr(sD ? Cr : cr)));
        for (const {
            free: UD,
            blocked: xD,
            gaps: dD,
            supports: uD
          }
          of FD) {
          for (const [JD, FD, kD] of UD) {
            const sD = {
              positions: [],
              indices: []
            };
            Vr(sD, 0, 0, 0);
            const UD = DD.createGameMesh(sD, hr(qr), [JD + .5, FD + .5, kD + .5]);
            this.meshes.push(UD), this.pulses.push(UD)
          }
          xD.length > 0 && this.meshes.push(ir(DD, xD, hr(Ir))), dD.length > 0 && this.meshes.push(ir(DD, dD, hr(cr), 1.06, .07)), uD.length > 0 && this.meshes.push(ir(DD, uD, hr(Zr)))
        }
      }
      clear(DD) {
        for (const JD of this.meshes) DD.disposeGameMesh(JD);
        this.meshes = [], this.pulses = []
      }
    }
    class Kr {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(DD) {
        if (!DD.baf2TermOpen) return !1;
        DD.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [JD, FD] of DD.baf2TermItems) FD > 0 ? this.stored.set(JD, FD) : this.stored.delete(JD);
        if (DD.baf2TermHeld && (this.held = new Map(DD.baf2TermHeld)), this.pending = this.pending.filter((JD => JD.seq > DD.baf2TermAcked)), this.silos = DD.baf2TermSilos, this.readOnly = DD.baf2TermReadOnly, this.pocket = !0 === DD.baf2TermPocket, DD.baf2TermReset) this.resort();
        else {
          const DD = new Set(this.order);
          for (const JD of this.stored.keys()) DD.has(JD) || this.order.push(JD)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((DD, JD) => this.amount(JD) - this.amount(DD) || DD.localeCompare(JD))), this.changed()
      }
      take(DD, JD) {
        const FD = dJ(DD, this.amount(JD));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: JD,
          amount: FD,
          put: !1
        }), this.recents = [JD, ...this.recents.filter((DD => DD !== JD))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: DD,
          baf2TerminalItem: JD
        }
      }
      put(DD, JD) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: JD,
          amount: dJ(DD, this.heldAmount(JD)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: DD,
          baf2TerminalItem: JD
        }
      }
      putAll() {
        this.seq++;
        for (const DD of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: DD,
          amount: this.heldAmount(DD),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(DD) {
        var JD;
        let FD = null !== (JD = this.stored.get(DD)) && void 0 !== JD ? JD : 0;
        for (const kD of this.pending) kD.item === DD && (FD += kD.put ? kD.amount : -kD.amount);
        return Math.max(0, FD)
      }
      heldAmount(DD) {
        var JD;
        let FD = null !== (JD = this.held.get(DD)) && void 0 !== JD ? JD : 0;
        for (const kD of this.pending) kD.put && kD.item === DD && (FD -= kD.amount);
        return Math.max(0, FD)
      }
      heldItems() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((JD => JD === DD || this.heldAmount(JD) > 0))
      }
      items() {
        return this.order.filter((DD => this.amount(DD) > 0))
      }
      recent() {
        return this.recents.filter((DD => this.amount(DD) > 0))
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
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      changed() {
        this.version++;
        for (const DD of this.listeners) DD()
      }
    }
    var Er = FD(45623);
    const Yr = {
      isBlock: DD => void 0 !== ZD.h[DD],
      harvestType: DD => {
        var JD;
        return null === (JD = ZD.h[DD]) || void 0 === JD ? void 0 : JD.harvestType
      },
      harvestLevel: DD => {
        var JD;
        return null === (JD = ZD.h[DD]) || void 0 === JD ? void 0 : JD.harvestLevel
      },
      dropsNothing: DD => {
        var JD;
        return null === (null === (JD = ZD.h[DD]) || void 0 === JD ? void 0 : JD.drops)
      },
      displayName: DD => {
        var JD;
        return null === (JD = ix.l[DD]) || void 0 === JD ? void 0 : JD.displayName
      },
      description: DD => {
        var JD;
        return null === (JD = ix.l[DD]) || void 0 === JD ? void 0 : JD.description
      },
      harvests: DD => {
        var JD;
        return null === (JD = ix.l[DD]) || void 0 === JD ? void 0 : JD.harvests
      },
      level: DD => {
        var JD;
        return null === (JD = ix.l[DD]) || void 0 === JD ? void 0 : JD.level
      }
    };

    function Mr(DD, JD, FD) {
      return function(DD, JD, FD, kD) {
        var sD, UD;
        const xD = JD.split("|")[0],
          dD = DD.isBlock(JD) ? JD : DD.isBlock(xD) ? xD : null;
        if (null === dD || "rock" !== DD.harvestType(dD) || DD.dropsNothing(dD) && !ck.has(xD)) return null;
        const uD = FD && "rock" === DD.harvests(FD) ? null !== (sD = DD.level(FD)) && void 0 !== sD ? sD : 0 : null,
          pD = null !== (UD = null !== kD && void 0 !== kD ? kD : DD.harvestLevel(dD)) && void 0 !== UD ? UD : 0;
        return (null !== uD ? pD <= uD : 0 === DD.harvestLevel(dD)) ? null : rk(DD, pD)
      }(Yr, DD, JD, FD)
    }

    function Nr(DD, JD) {
      return function(DD, JD, FD) {
        if (JD === hk[0]) return [(0, oD.Bd)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, oD.F.whiteUiText)];
        const kD = FD.split("|")[0],
          sD = DD.isBlock(kD) ? DD.displayName(kD) : void 0,
          UD = "string" === typeof sD ? sD : sD && "translationKey" in sD ? `$t(${sD.translationKey})` : kD;
        return [(0, oD.Bd)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: UD
          }
        }, oD.F.whiteUiText), (0, oD.Bd)({
          translationKey: `item:${(0,oD.Qd)(JD)}`
        }, oD.F.yellowUiText)]
      }(Yr, DD, JD)
    }
    const ar = "buildAFactory2Game:";
    const Rr = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Hr(DD) {
      return DD.endsWith(" Ore")
    }
    const or = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      gr = [],
      vr = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: or,
        plan: null,
        atomic: gr
      },
      Pr = "buildAFactory2Game:",
      lr = new Set(["Splitter", "Sorting Gate"]),
      Or = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class Qr {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = DD, this.planAt = JD, this.tierOf = FD, this.az = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = vr, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(DD, JD, FD) {
        var kD, sD, UD;
        let xD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const dD = null !== (kD = null === (sD = DD.dN(JD)) || void 0 === sD ? void 0 : sD.name) && void 0 !== kD ? kD : null,
          uD = DD.isPlayerCrouching(JD),
          pD = 0 === FD ? null : this.resolve(DD, FD),
          zD = null !== pD && null !== xD && lr.has(pD.rootName) && function(DD, JD) {
            return Or.some((FD => {
              let [kD, sD] = FD;
              const UD = DD.getBlockId(JD[0] + kD, JD[1], JD[2] + sD);
              return 0 !== UD && "Express Belt" === DD.getMetaInfo(UD).rootName
            }))
          }(DD, xD),
          jD = this.updatePlan(0 === FD ? null : xD),
          tD = this.tierOf(),
          eD = null === xD ? null : (0, Er.c)(FD),
          yD = null !== eD && null !== xD && (0, Er.e)(function(DD) {
            return (JD, FD, kD) => DD.getBlockId(JD, FD, kD)
          }(DD), xD[0], xD[1], xD[2], eD),
          hD = this.readAfloat(DD, FD, xD);
        if (FD === this.az && yD === this.missesMaker && hD === this.afloat && dD === this.held && uD === this.crouching && zD === this.express && tD === this.tier && !jD && (!this.targetsLive || !this.liveMoved(xD))) return;
        this.az = FD, this.missesMaker = yD, this.afloat = hD, this.held = dD, this.crouching = uD, this.express = zD;
        const rD = zD && pD ? function(DD) {
          if (null === DD.info) return null;
          return DD.express ??= {
            ...DD.info,
            detail: `${Pr}lookKeepsUpExpress`,
            detailItem: null
          }, DD.express
        }(pD) : null !== pD && yD && null !== eD ? this.besideMaker(pD, FD, eD) : null !== pD && hD ? this.hanging(pD) : null !== (UD = null === pD || void 0 === pD ? void 0 : pD.info) && void 0 !== UD ? UD : null;
        this.tier = tD;
        const GD = pD && rD ? function(DD, JD) {
          var FD, kD;
          const sD = ZD.h[DD];
          if (!DD.endsWith(" Ore") || "rock" !== (null === sD || void 0 === sD ? void 0 : sD.harvestType) || 0 === sD.harvestLevel) return null;
          const UD = null !== (FD = sD.harvestLevel) && void 0 !== FD ? FD : 0,
            xD = JD ? ix.l[JD] : void 0;
          if ("rock" === (null === xD || void 0 === xD ? void 0 : xD.harvests) && (null !== (kD = xD.level) && void 0 !== kD ? kD : 0) >= UD) return null;
          const dD = (uD = UD, rk(Yr, uD));
          var uD;
          if (null === dD) return null;
          const pD = (0, Ps.b)(dD),
            zD = /^[AEIOU]/.test(dD) ? "An" : "";
          if ("rock" === (null === xD || void 0 === xD ? void 0 : xD.harvests) && JD) return {
            key: `${Pr}lookToolTooWeak${zD}`,
            held: (0, Ps.b)(JD),
            needed: pD
          };
          return {
            key: dD === hk[0] ? `${Pr}lookNeedAnyPickaxe` : `${Pr}lookNeedPickaxe${zD}`,
            held: null,
            needed: pD
          }
        }(pD.rootName, dD) : null;
        this.targetsLive = !0 === (null === pD || void 0 === pD ? void 0 : pD.live) && null !== xD;
        let BD = null;
        this.targetsLive && pD && xD && this.live && (this.livePos[0] = xD[0], this.livePos[1] = xD[1], this.livePos[2] = xD[2], this.liveVersion = this.live.version(), BD = this.live.line(pD.rootName, xD));
        const LD = null === rD ? or : function(DD, JD, FD) {
            const kD = function(DD, JD, FD) {
              const kD = nF(DD);
              if (null === kD) return null;
              const sD = `${ar}lookPortMode_${kD}`,
                UD = Vk(JD);
              if (UD && FD) return {
                mode: null,
                detail: sD,
                next: `${ar}lookWrenchPickUp`,
                nextState: null
              };
              const xD = qF(DD),
                dD = null === xD ? null : nF(xD);
              return null === dD ? {
                mode: null,
                detail: sD,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: sD,
                next: UD ? `${ar}lookWrenchNext` : `${ar}lookPortWrench`,
                nextState: `${ar}lookPortState_${dD}`
              }
            }(DD, JD, FD);
            if (null !== kD) return kD;
            const sD = vk(DD, JD, FD);
            return null === sD.mode && null === sD.next ? or : sD
          }(DD.blockIdToBlockName(FD), dD, uD),
          SD = this.plan,
          fD = pD && rD ? this.rowsOf(pD.rootName, tD) : gr,
          nD = this.snapshot;
        if (!(null === rD ? !nD.visible : nD.visible && rD === nD.info && (qD = GD, ID = nD.tool, qD === ID || null !== qD && null !== ID && qD.key === ID.key && qD.held === ID.held && qD.needed === ID.needed) && function(DD, JD) {
            return DD === JD || null !== DD && null !== JD && DD.key === JD.key && JSON.stringify([DD.params, DD.keys]) === JSON.stringify([JD.params, JD.keys])
          }(BD, nD.live) && function(DD, JD) {
            return DD.mode === JD.mode && DD.detail === JD.detail && DD.next === JD.next && DD.nextState === JD.nextState
          }(LD, nD.wrench) && Cy(SD, nD.plan) && fD === nD.atomic)) {
          var qD, ID;
          this.snapshot = null === rD ? {
            ...nD,
            visible: !1
          } : {
            info: rD,
            visible: !0,
            tool: GD,
            live: BD,
            wrench: LD,
            plan: SD,
            atomic: fD
          };
          for (const DD of this.listeners) DD()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = vr, this.az = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(DD, JD, FD) {
        if (null === FD || 0 === JD || !dD() || !Hr(this.resolve(DD, JD).rootName)) return !1;
        const kD = `${FD[0]},${FD[1]},${FD[2]},${JD}`,
          sD = performance.now();
        return kD === this.afloatKey && sD - this.afloatAt < Xr ? this.afloat : (this.afloatKey = kD, this.afloatAt = sD, function(DD, JD) {
          for (const [FD, kD, sD] of Rr) {
            const UD = JD(DD[0] + FD, DD[1] + kD, DD[2] + sD);
            if (void 0 === UD || null !== UD && !Hr(UD)) return !1
          }
          return !0
        }(FD, ((JD, FD, kD) => function(DD, JD, FD, kD) {
          if (!DD.isBlockInLoadedChunk(JD, FD, kD)) return;
          const sD = DD.getBlockId(JD, FD, kD);
          return 0 === sD ? null : DD.getMetaInfo(sD).rootName
        }(DD, JD, FD, kD))))
      }
      liveMoved(DD) {
        var JD;
        const {
          livePos: FD
        } = this;
        return null === DD || DD[0] !== FD[0] || DD[1] !== FD[1] || DD[2] !== FD[2] || (null === (JD = this.live) || void 0 === JD ? void 0 : JD.version()) !== this.liveVersion
      }
      updatePlan(DD) {
        const JD = null === DD ? "" : DD.join(","),
          FD = performance.now();
        if (JD === this.planPos && FD - this.planMs < 250) return !1;
        this.planPos = JD, this.planMs = FD;
        const kD = null === DD ? null : this.planAt([DD[0], DD[1], DD[2]]),
          sD = !Cy(kD, this.plan);
        return this.plan = kD, sD
      }
      besideMaker(DD, JD, FD) {
        let {
          info: kD
        } = DD;
        if (null === kD) return null;
        let sD = this.besideMakerById.get(JD);
        if (void 0 === sD) {
          const DD = "cryo" === FD ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          sD = {
            ...kD,
            detail: `${Pr}${DD}`,
            detailItem: null
          }, this.besideMakerById.set(JD, sD)
        }
        return sD
      }
      hanging(DD) {
        let {
          info: JD,
          rootName: FD
        } = DD;
        if (null === JD) return null;
        let kD = this.afloatByRoot.get(FD);
        return void 0 === kD && (kD = {
          ...JD,
          detail: `${Pr}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(FD, kD)), kD
      }
      rowsOf(DD, JD) {
        if (null === JD) return gr;
        const FD = `${DD}|${JD}`;
        let kD = this.rowsByKey.get(FD);
        if (void 0 === kD) {
          const sD = function(DD, JD) {
            var FD;
            if (!(DD in qJ)) return [];
            const kD = null !== (FD = IJ[DD]) && void 0 !== FD ? FD : [],
              sD = new Map;
            for (const xD of ZU(DD, JD))
              if ((kD.includes(xD) || CU(xD.output) && IU(xD.output) > kJ(DD)) && IU(xD.output) <= JD) {
                var UD;
                const DD = null !== (UD = sD.get(xD.output)) && void 0 !== UD ? UD : [];
                DD.push(xD.input), sD.set(xD.output, DD)
              } return bU([...sD], (DD => {
              let [JD] = DD;
              return -IU(JD)
            })).map((DD => {
              let [JD, FD] = DD;
              return {
                output: JD,
                inputs: FD
              }
            }))
          }(DD, JD);
          kD = sD.length > 0 ? sD : gr, this.rowsByKey.set(FD, kD)
        }
        return kD
      }
      resolve(DD, JD) {
        const {
          rootId: FD,
          rootName: kD
        } = DD.getMetaInfo(JD), sD = (0, sF.i)(kD) ? JD : FD;
        let UD = this.byRootId.get(sD);
        const xD = dD();
        if (void 0 === UD || UD.nuclear !== xD) {
          var uD;
          const FD = function(DD) {
            return qk(Yr, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD)
          }(kD, DD.blockIdToBlockName(JD));
          UD = {
            info: FD,
            rootName: kD,
            live: null !== FD && !0 === (null === (uD = this.live) || void 0 === uD ? void 0 : uD.handles(kD)),
            nuclear: xD
          }, this.byRootId.set(sD, UD)
        }
        return UD
      }
    }
    const Xr = 500;
    var wr = FD(39071);
    const Wr = (0, kD.memo)((function(DD) {
        var JD, FD;
        let {
          store: sD
        } = DD;
        const {
          t: UD
        } = (0, rs.I)(), [xD, dD] = (0, kD.useState)(null), {
          top: uD
        } = (0, wr.G)(xD), [pD, zD] = (0, kD.useState)((() => sD.get()));
        (0, kD.useEffect)((() => (zD(sD.get()), sD.subscribe((() => {
          zD(sD.get())
        })))), [sD]);
        const jD = null !== pD.info;
        (0, kD.useEffect)((() => {
          if (null === uD || !jD) return;
          const DD = document.documentElement;
          return DD.style.setProperty("--baf2-look-target-top", `${uD}px`), () => {
            DD.style.removeProperty("--baf2-look-target-top")
          }
        }), [uD, jD]);
        const {
          isTouchScreen: tD
        } = (0, xs.p)(["isTouchScreen"]), eD = (0, us.h)().length > 0, {
          info: yD,
          tool: hD,
          live: rD,
          wrench: GD,
          atomic: BD
        } = pD, LD = pD.visible && !eD;
        if (null === yD) return null;
        const SD = null !== GD.detail ? UD(GD.detail) : null !== (JD = pD.plan) && void 0 !== JD && JD.ctrl ? UD("buildAFactory2Game:lookPlanCtrl") : null !== yD.detail ? UD(yD.detail, null === yD.detailItem ? void 0 : {
          item: UD(yD.detailItem)
        }) : null;
        return (0, jU.jsxs)("div", {
          ref: dD,
          className: ts()("Baf2LookTarget", {
            Visible: LD
          }),
          style: null === uD ? void 0 : {
            top: uD
          },
          "aria-hidden": !LD,
          children: [(0, jU.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: UD(yD.name)
          }), null !== pD.plan && (0, jU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: UD(pD.plan.key, {
              kind: UD(pD.plan.kindKey),
              w: String(pD.plan.w),
              h: String(pD.plan.h),
              d: String(pD.plan.d),
              count: String(pD.plan.count)
            })
          }), void 0 !== (null === (FD = pD.plan) || void 0 === FD ? void 0 : FD.why) && (0, jU.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: UD(pD.plan.why)
          }), null !== GD.mode && (0, jU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: UD(GD.mode)
          }), null !== hD ? (0, jU.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: UD(hD.key, {
              item: UD(hD.needed),
              held: null === hD.held ? "" : UD(hD.held)
            })
          }) : null !== rD ? (0, jU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: UD(rD.key, Mu(UD, rD))
          }) : null !== SD && (0, jU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: SD
          }), BD.length > 0 && (0, jU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: UD("buildAFactory2Game:lookAtomicRecipes", {
              list: BD.map((DD => {
                let {
                  output: JD,
                  inputs: FD
                } = DD;
                const kD = FD.length > 1 ? ` ${UD("buildAFactory2Game:recipeMore",{count:String(FD.length-1)})}` : "";
                return `${UD((0,Ps.b)(FD[0]))}${kD} \u2192 ${UD((0,Ps.b)(JD))}`
              })).join(", ")
            })
          }), null !== GD.next && (0, jU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: UD(GD.next, {
              state: null === GD.nextState ? "" : UD(GD.nextState),
              use: UD(tD ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      Ar = [],
      DG = [
        [0, -1, 0]
      ];

    function JG(DD) {
      const JD = [DD];
      for (let FD = 1; FD <= 4; FD++) FD > 1 && JD.push(`${DD}|meta|rot${FD}`), JD.push(`${DD}|meta|rot${FD}|Running`);
      return JD
    }

    function FG(DD, JD) {
      return [Math.floor(DD[0] / JD), Math.floor(DD[1] / JD), Math.floor(DD[2] / JD)]
    }

    function kG(DD, JD, FD) {
      return `${DD},${JD},${FD}`
    }

    function sG(DD) {
      const JD = DD.split("|")[0];
      if (!AJ(JD)) return Ar;
      const FD = qJ[JD];
      if (vJ(FD)) return DG;
      const kD = Fr(DD);
      return PJ(FD) ? [
        [-kD[0], -kD[1], -kD[2]]
      ] : es(FD) ? function(DD, JD) {
        const FD = DD[0] - 2 * JD[0],
          kD = DD[2] - 2 * JD[2],
          sD = [];
        for (let UD = -1; UD <= 1; UD++)
          for (let JD = -1; JD <= 1; JD++) sD.push([FD + UD, DD[1], kD + JD]);
        return sD
      }([0, 0, 0], kD) : Ar
    }
    const UG = [.5, .5, .5],
      xG = [.2, .8, .3],
      dG = [.45, 1, .5];
    class uG {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(DD) {
        this.indexed = !0;
        for (const JD of GJ)
          for (const FD of JG(JD)) {
            const JD = DD.blockNameToBlockId(FD, !0),
              kD = sG(FD);
            null !== JD && kD.length > 0 && (this.offsetsList.push(kD), this.offsetsIndexById[JD] = this.offsetsList.length)
          }
      }
      onAfterRender(DD, JD) {
        this.indexed || this.index(DD);
        const FD = performance.now();
        if (FD - this.lastCheckMs < 100) return;
        this.lastCheckMs = FD, this.checks++;
        const kD = we.g.cj,
          [sD, UD, xD] = FG(JD, kD);
        let dD = !1;
        const uD = [];
        let pD = 0;
        for (let zD = sD - 2; zD <= sD + 2; zD++)
          for (let JD = UD - 1; JD <= UD + 1; JD++)
            for (let sD = xD - 2; sD <= xD + 2; sD++) {
              const UD = pD++,
                xD = kG(zD, JD, sD),
                jD = DD.getChunkVersion(zD, JD, sD);
              let tD = this.chunks.get(xD);
              null !== jD ? (tD || (tD = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(xD, tD)), tD.seenAt = this.checks, tD.checkedVersion !== jD && (tD.checkedVersion = jD, dD = !0), tD.scannedVersion !== jD && FD - tD.scannedAt >= 500 && uD.push({
                slot: UD,
                entry: tD,
                origin: [zD * kD, JD * kD, sD * kD]
              })) : (dD ||= void 0 !== tD, this.chunks.delete(xD))
            }
        this.scanDue(DD, uD) && (dD = !0);
        for (const [zD, jD] of this.chunks) jD.seenAt !== this.checks && (dD ||= jD.machines.length > 0, this.chunks.delete(zD));
        for (const zD of this.chunks.values())
          for (const [JD, FD, kD] of zD.cellChunks)(Math.abs(JD - sD) > 2 || Math.abs(FD - UD) > 1 || Math.abs(kD - xD) > 2) && this.watchCellChunk(DD, JD, FD, kD) && (dD = !0);
        for (const [zD, jD] of this.cellChunks) jD.seenAt !== this.checks && this.cellChunks.delete(zD);
        dD && this.refresh(DD)
      }
      dispose(DD) {
        this.clearMeshes(DD), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(DD, JD) {
        const FD = Math.max(JD.findIndex((DD => {
          let {
            slot: JD
          } = DD;
          return JD >= this.scanFrom
        })), 0);
        let kD = 96;
        for (let sD = 0; sD < JD.length; sD++) {
          const {
            slot: UD,
            entry: xD,
            origin: dD
          } = JD[(FD + sD) % JD.length];
          if (kD -= this.scan(DD, xD, dD), kD <= 0) {
            this.scanFrom = UD + 1;
            break
          }
        }
        return JD.length > 0
      }
      scan(DD, JD, FD) {
        let [kD, sD, UD] = FD;
        const xD = we.g.cj,
          dD = this.hits;
        dD.length = 0;
        const uD = DD.scanBlocks(kD, sD, UD, kD + xD, sD + xD, UD + xD, this.offsetsIndexById, dD),
          pD = [];
        for (let zD = 0; zD < dD.length; zD += 4) pD.push({
          pos: [dD[zD], dD[zD + 1], dD[zD + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[dD[zD + 3]] - 1]
        });
        return JD.machines = pD, JD.cellChunks = function(DD, JD) {
          const FD = new Set,
            kD = [];
          for (const {
              pos: sD,
              offsets: UD
            }
            of DD)
            for (const [DD, xD, dD] of UD) {
              const UD = FG([sD[0] + DD, sD[1] + xD, sD[2] + dD], JD),
                uD = kG(...UD);
              FD.has(uD) || (FD.add(uD), kD.push(UD))
            }
          return kD
        }(pD, xD), JD.scannedVersion = JD.checkedVersion, JD.scannedAt = performance.now(), Math.max(uD, 1)
      }
      watchCellChunk(DD, JD, FD, kD) {
        const sD = kG(JD, FD, kD),
          UD = DD.getChunkVersion(JD, FD, kD),
          xD = this.cellChunks.get(sD);
        return null === UD ? this.cellChunks.delete(sD) : (null === xD || void 0 === xD ? void 0 : xD.version) === UD ? (xD.seenAt = this.checks, !1) : (this.cellChunks.set(sD, {
          version: UD,
          seenAt: this.checks
        }), !0)
      }
      refresh(DD) {
        const JD = function(DD, JD) {
            const FD = new Set,
              kD = [];
            for (const {
                pos: sD,
                offsets: UD
              }
              of DD)
              for (const [DD, xD, dD] of UD) {
                const UD = sD[0] + DD,
                  uD = sD[1] + xD,
                  pD = sD[2] + dD,
                  zD = `${UD},${uD},${pD}`;
                FD.has(zD) || (FD.add(zD), JD(UD, uD, pD) && kD.push([UD, uD, pD]))
              }
            return kD
          }([...this.chunks.values()].flatMap((DD => DD.machines)), ((JD, FD, kD) => DD.isBlockInLoadedChunk(JD, FD, kD) && 0 === DD.getBlockId(JD, FD, kD))),
          FD = JD.join(";");
        FD !== this.shownKey && (this.shownKey = FD, this.clearMeshes(DD), JD.length > 0 && (this.meshes = [this.build(DD, JD, !1), this.build(DD, JD, !0)]))
      }
      build(DD, JD, FD) {
        const kD = JD[0],
          sD = [],
          UD = [];
        for (const [xD, dD, uD] of JD)(0, We.h)(sD, UD, [xD - kD[0] + .5, dD - kD[1] + .5, uD - kD[2] + .5], UG, FD);
        return DD.createGameMesh({
          positions: sD,
          indices: UD
        }, {
          rgb: FD ? dG : xG,
          alpha: .4
        }, kD)
      }
      clearMeshes(DD) {
        for (const JD of this.meshes) DD.disposeGameMesh(JD);
        this.meshes = []
      }
    }
    const pG = 1 / .6,
      zG = 200,
      jG = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      tG = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      eG = 2 * Math.PI / 3;
    class yG {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jG;
        this.style = DD, this.particles = null, this.points = new Float32Array(800), this.budget = zG, this.lastMs = 0
      }
      static blade() {
        return new yG(tG)
      }
      Ut(DD, JD) {
        const FD = Math.min(JD.arcStruck, JD.arcPoints.length);
        this.draw(DD, [JD.arcFrom, ...JD.arcPoints], JD.arcPoints.slice(0, FD))
      }
      onBlade(DD, JD) {
        const [FD, kD, sD] = JD.bladeCentre, [UD, xD] = JD.bladeFacing, dD = FD - 1.5 * UD, uD = sD - 1.5 * xD, pD = Math.atan2(xD, UD), zD = [];
        for (let jD = 0; jD <= 8; jD++) {
          const DD = pD - eG / 2 + eG * jD / 8;
          zD.push([dD + 2.5 * Math.cos(DD), kD, uD + 2.5 * Math.sin(DD)])
        }
        this.draw(DD, zD, JD.bladeStruck)
      }
      dispose() {
        var DD;
        null === (DD = this.particles) || void 0 === DD || DD.stop(), this.particles = null
      }
      draw(DD, JD, FD) {
        if (!DD.particlesEnabled() || JD.length < 2) return;
        const kD = performance.now();
        this.budget = Math.min(zG, this.budget + (kD - this.lastMs) / 1e3 * zG), this.lastMs = kD;
        const sD = [];
        let UD = 0,
          xD = JD[0];
        for (const GD of JD.slice(1)) {
          const DD = Math.min(48, Math.round(Math.hypot(GD[0] - xD[0], GD[1] - xD[1], GD[2] - xD[2]) * this.style.perBlock));
          sD.push([xD, GD, DD]), UD += DD, xD = GD
        }
        const dD = FD.length;
        UD += 10 * dD;
        const uD = UD > this.budget ? this.budget / UD : 1;
        if (0 === UD || uD * UD < 1) return;
        const pD = JD[0],
          [zD, jD, tD] = pD,
          eD = this.points;
        let yD = 0;
        const hD = (DD, JD, FD, kD) => {
          const sD = 4 * yD;
          eD[sD] = DD - zD, eD[sD + 1] = JD - jD, eD[sD + 2] = FD - tD, eD[sD + 3] = kD, yD++
        };
        sD.forEach(((DD, JD) => {
          let [FD, kD, sD] = DD;
          const UD = Math.min(Math.floor(sD * uD), zG - yD),
            xD = Math.hypot(kD[0] - FD[0], kD[1] - FD[1], kD[2] - FD[2]),
            dD = 0 === JD && xD > 0 ? Math.min(.5, .1 * xD) / xD : 0;
          for (let uD = 0; uD < UD; uD++) {
            const DD = dD + (uD + .5) / UD * (1 - dD);
            hD(FD[0] + (kD[0] - FD[0]) * DD, FD[1] + (kD[1] - FD[1]) * DD, FD[2] + (kD[2] - FD[2]) * DD, .15)
          }
        }));
        const rD = Math.floor(10 * uD);
        for (let GD = 0; GD < dD; GD++) {
          const [DD, JD, kD] = FD[GD];
          for (let FD = 0; FD < rD && yD < zG; FD++) hD(DD, JD, kD, 2.5)
        }
        this.budget -= yD, this.particles ??= DD.createParticles(function(DD) {
          const [JD, FD] = DD.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: DD.life[0] / pG,
            maxLifeTime: DD.life[1] / pG,
            minSize: DD.size[0],
            maxSize: DD.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [JD[0], JD[1], JD[2], 1],
              maxColor: [FD[0], FD[1], FD[2], 1]
            }, {
              timeFraction: 1,
              minColor: [JD[0], JD[1], JD[2], 0],
              maxColor: [FD[0], FD[1], FD[2], 0]
            }],
            blendMode: hd.e.Add
          }
        }(this.style), {
          pos: pD
        }), this.particles.emitPoints(pD, eD, yD)
      }
    }
    const hG = new Set(["Sky Spring"]);

    function rG(DD, JD, FD) {
      const kD = DD.split("|")[0];
      return "Air" !== JD || FD || ! function(DD) {
        const JD = DD.split("|")[0];
        return void 0 !== XJ[JD] || hG.has(JD)
      }(kD) ? null : DD
    }
    class GG {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(DD) {
        const JD = DD - this.lastTapAt >= 300;
        return this.lastTapAt = DD, JD
      }
    }
    class BG {
      constructor() {
        this.presses = new GG, this.predicted = null
      }
      tap(DD, JD) {
        const FD = this.presses.isNewPress(JD);
        return FD && (this.predicted = {
          station: DD,
          at: JD
        }), FD
      }
      consumeServerOpen(DD, JD) {
        const FD = this.predicted;
        return !(null === FD || FD.station !== DD || JD - FD.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class LG {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(DD, JD) {
        return DD && (this.thrustAt = JD), JD - this.thrustAt < 200
      }
    }
    const SG = [.1, .05, .1],
      fG = {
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
        blendMode: hd.e.OneOne
      };
    class nG {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new LG, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      Ut(DD, JD) {
        for (const [FD, kD] of JD.baf2JetFlames) DD.isLocalPlayer(FD) || (kD ? this.lit.add(FD) : this.lit.delete(FD))
      }
      onAfterRender(DD, JD) {
        const FD = performance.now(),
          kD = this.hold.lit(this.selfThrusting(DD, JD), FD);
        for (const [sD, UD] of this.flames)(sD === JD ? kD : this.lit.has(sD)) || this.setEmitting(UD, !1), sD === JD || DD.getPositionView(sD) ? !UD.emitting && FD - UD.offAt >= 1300 && (UD.particles.stop(), this.flames.delete(sD)) : (UD.particles.dispose(), this.flames.delete(sD), this.lit.delete(sD));
        kD && this.draw(DD, JD, JD);
        for (const sD of this.lit) this.draw(DD, JD, sD)
      }
      dispose() {
        for (const DD of this.flames.values()) DD.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(DD, JD) {
        var FD;
        const kD = DD.getLocalPlayerMovement();
        return !!kD && (null !== (sD = {
          option: null !== (FD = DD.getClientOption(JD, "jumpHoldThrust")) && void 0 !== FD ? FD : null,
          jumping: kD.jumpHeld,
          onGround: kD.onGround,
          alive: DD.isAlive(JD)
        }).option && sD.option.maxUpSpeed >= 0 && sD.jumping && !sD.onGround && sD.alive);
        var sD
      }
      draw(DD, JD, FD) {
        var kD, sD;
        const UD = this.pos;
        if (!DD.readDrawnPosition(FD, UD)) return;
        const xD = DD.readDrawnPosition(JD, this.camera) ? this.camera : UD;
        if (!((UD[0] - xD[0]) ** 2 + (UD[1] - xD[1]) ** 2 + (UD[2] - xD[2]) ** 2 < 1600) || !DD.particlesEnabled()) {
          const DD = this.flames.get(FD);
          return void(DD && this.setEmitting(DD, !1))
        }
        const dD = null !== (kD = this.flames.get(FD)) && void 0 !== kD ? kD : this.create(DD, FD, UD),
          uD = null !== (sD = DD.getDrawnHeading(FD)) && void 0 !== sD ? sD : 0,
          pD = this.at;
        pD[0] = UD[0] - .35 * Math.sin(uD), pD[1] = UD[1] + 1.05, pD[2] = UD[2] - .35 * Math.cos(uD), dD.particles.moveTo(pD), this.setEmitting(dD, !0)
      }
      setEmitting(DD, JD) {
        DD.emitting !== JD && (DD.emitting = JD, JD || (DD.offAt = performance.now()), DD.particles.setEmitRate(JD ? 60 : 0))
      }
      create(DD, JD, FD) {
        const kD = {
          particles: DD.createParticles(fG, {
            pos: FD,
            half: SG
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(JD, kD), kD
      }
    }

    function qG(DD) {
      return "Reactor Frame" === lF("reactor", DD)
    }

    function IG(DD) {
      return ZF("reactor", DD) && !qG(DD) && (DD.startsWith("Reactor Glass") || DD.startsWith("Reactor Port"))
    }
    const cG = "baf2Goal";
    class CG {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [ns.h.subscribe("setDirectionArrow", (DD => {
          let {
            id: JD,
            position: FD
          } = DD;
          JD === cG && (this.goal = FD, this.checkedAt = -1 / 0)
        })), ns.h.subscribe("clearDirectionArrow", (DD => {
          let {
            id: JD
          } = DD;
          null !== JD && JD !== cG || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const DD of this.subs) ns.h.unsubscribe(DD)
      }
      sideOf(DD, JD, FD, kD) {
        const sD = this.goal;
        if (!sD) return 0;
        FD - this.checkedAt > 1e3 && (this.checkedAt = FD, this.open = function(DD, JD) {
          const [FD, kD, sD] = DD.map(Math.floor);
          if (!IG(JD(FD, kD, sD))) return null;
          for (const [UD, xD] of [
              [1, 0],
              [0, 1]
            ]) {
            const DD = JD(FD + UD, kD, sD + xD),
              dD = JD(FD - UD, kD, sD - xD);
            if (qG(dD) && IG(DD)) return [UD, 0, xD];
            if (qG(DD) && IG(dD)) return [0 - UD, 0, 0 - xD]
          }
          return null
        }(sD, ((JD, FD, kD) => DD.blockIdToBlockName(DD.getBlockId(JD, FD, kD)))));
        const UD = this.open;
        if (!UD) return 0;
        const xD = kD(sD);
        if (Math.abs(xD.x - JD.x) > .05 || Math.abs(xD.y - JD.y) > .05) return 0;
        const dD = kD([sD[0] + UD[0], sD[1], sD[2] + UD[2]]).x - xD.x;
        return Math.abs(dD) < .3 ? 0 : dD > 0 ? 1 : -1
      }
    }
    class ZG {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new CG, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.ue = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.WG = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((DD => {
          for (const JD of DD) JD.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(JD.target, JD.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.ue || this.clear()
        }, window.addEventListener("resize", this.WG)
      }
      onAfterRender(DD, JD) {
        var FD;
        this.api = DD, this.project = null !== (FD = null === JD || void 0 === JD ? void 0 : JD.projectWorldPosToScreenPos) && void 0 !== FD ? FD : null, this.queued || this.ue || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.ue = !0;
        for (const DD of this.moved.keys()) DD.style.transform = "";
        this.moved.clear();
        for (const DD of this.sideLabels.keys()) DD.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.WG)
      }
      clear() {
        for (const UD of this.moved.keys()) UD.isConnected || this.moved.delete(UD);
        for (const UD of this.sideLabels.keys()) UD.isConnected || this.sideLabels.delete(UD);
        if (0 === this.arrows.length) return;
        const DD = performance.now(),
          JD = DD - this.refreshedAt > 1e3;
        JD && (this.refreshedAt = DD, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const FD = this.trackerBox(),
          kD = this.barsBox(),
          sD = this.toastBox(JD);
        (FD || kD || sD) && JD && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let UD = 0; UD < this.arrows.length; UD++) {
          const JD = this.arrows[UD];
          this.labelOffsets.set(JD, this.runLabelAside(JD, DD));
          const xD = (FD ? this.shiftLeftOf(JD, FD) : 0) || this.shiftOnScreen(JD),
            dD = Math.min(kD ? this.liftAbove(JD, kD, xD) : 0, sD ? this.liftAbove(JD, sD, xD) : 0),
            uD = this.moved.get(JD);
          if (0 !== xD || 0 !== dD) {
            const DD = 0 === dD ? `translateX(${xD}px)` : `translate(${xD}px, ${dD}px)`;
            uD !== DD && (JD.style.transform = DD, this.moved.set(JD, DD))
          } else void 0 !== uD && (JD.style.transform = "", this.moved.delete(JD))
        }
      }
      trackerBox() {
        var DD, JD;
        const FD = null !== (DD = this.tracker) && void 0 !== DD && DD.isConnected ? this.tracker : null !== (JD = this.trackers[0]) && void 0 !== JD ? JD : null;
        if (FD !== this.tracker && this.watch(FD), this.boxStale && FD) {
          var kD, sD, UD;
          this.boxStale = !1;
          const DD = FD.closest(".NoRoom") ? null : FD.getBoundingClientRect(),
            JD = DD && DD.width > 0 ? null === (kD = this.hud) || void 0 === kD ? void 0 : kD.getBoundingClientRect() : void 0,
            xD = DD && JD ? Math.max(DD.top, JD.top) : null !== (sD = null === DD || void 0 === DD ? void 0 : DD.top) && void 0 !== sD ? sD : 0,
            dD = DD && JD ? Math.min(DD.bottom, JD.bottom) : null !== (UD = null === DD || void 0 === DD ? void 0 : DD.bottom) && void 0 !== UD ? UD : 0;
          this.box = DD && DD.width > 0 && dD > xD ? {
            left: DD.left,
            top: xD,
            right: DD.right,
            bottom: dD
          } : null
        }
        return FD ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var DD;
          this.barsStale = !1;
          const JD = null === (DD = this.statBars[0]) || void 0 === DD ? void 0 : DD.getBoundingClientRect();
          this.bars = JD && JD.width > 0 && JD.height > 0 ? {
            left: JD.left,
            top: JD.top,
            right: JD.right,
            bottom: JD.bottom
          } : null
        }
        return this.bars
      }
      toastBox(DD) {
        var JD;
        const FD = null !== (JD = this.toasts[0]) && void 0 !== JD ? JD : null;
        if (FD !== this.toastEl || DD && FD) {
          this.toastEl = FD;
          const DD = null === FD || void 0 === FD ? void 0 : FD.getBoundingClientRect();
          this.toast = DD && DD.width > 0 && DD.height > 0 ? {
            left: DD.left,
            top: DD.top,
            right: DD.right,
            bottom: DD.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(DD, JD, FD) {
        var kD;
        const sD = this.anchorOf(DD);
        if (!sD) return 0;
        const UD = sD.x + FD + (null !== (kD = this.labelOffsets.get(DD)) && void 0 !== kD ? kD : 0),
          {
            halfWidth: xD,
            labelled: dD
          } = this.extentOf(DD),
          uD = sD.y + this.em * (dD ? 6.2 : 3);
        return uD < JD.top - 6 || UD + xD < JD.left - 6 || UD - xD > JD.right + 6 ? 0 : JD.top - 6 - uD
      }
      watch(DD) {
        var JD, FD;
        this.tracker && this.sizes.unobserve(this.tracker), null === (JD = this.hud) || void 0 === JD || JD.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = DD, this.hud = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.closest(".Baf2QuestHud")) && void 0 !== FD ? FD : null, this.box = null, this.boxStale = !0, DD && this.sizes.observe(DD), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(DD, JD) {
        var FD;
        const kD = this.anchorOf(DD);
        if (!kD) return 0;
        const {
          y: sD
        } = kD, UD = kD.x + (null !== (FD = this.labelOffsets.get(DD)) && void 0 !== FD ? FD : 0), xD = this.em, {
          halfWidth: dD,
          labelled: uD
        } = this.extentOf(DD), pD = sD - xD, zD = UD + dD;
        return sD + xD * (uD ? 6.2 : 3) < JD.top || pD > JD.bottom || zD < JD.left - 6 || UD - dD > JD.right ? 0 : Math.max(JD.left - 6 - zD, 6 - (UD - dD))
      }
      shiftOnScreen(DD) {
        var JD;
        const FD = this.anchorOf(DD);
        if (!FD) return 0;
        const {
          halfWidth: kD
        } = this.extentOf(DD), sD = FD.x + (null !== (JD = this.labelOffsets.get(DD)) && void 0 !== JD ? JD : 0), UD = sD + kD - (this.innerWidth - 6);
        return UD > 0 ? -UD : Math.max(0, 6 - (sD - kD))
      }
      runLabelAside(DD, JD) {
        var FD;
        let kD = null;
        for (let xD = 0; xD < DD.children.length; xD++) DD.children[xD].classList.contains("DirectionArrowLabel") && (kD = DD.children[xD]);
        if (!kD) return 0;
        const sD = DD.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(DD) : null,
          UD = (sD && this.api ? this.side.sideOf(this.api, {
            x: sD.x / this.innerWidth * 100,
            y: sD.y / this.innerHeight * 100
          }, JD, this.project) : 0) * this.halfWidthOf(kD);
        return UD !== (null !== (FD = this.sideLabels.get(kD)) && void 0 !== FD ? FD : 0) && (kD.style.transform = 0 === UD ? "" : `translateX(-50%) translateX(${UD}px)`, 0 === UD ? this.sideLabels.delete(kD) : this.sideLabels.set(kD, UD)), UD
      }
      extentOf(DD) {
        let JD = this.em,
          FD = !1;
        for (let kD = 0; kD < DD.children.length; kD++) {
          const sD = DD.children[kD],
            UD = sD.classList.contains("DirectionArrowLabel");
          FD ||= UD, (UD || sD.classList.contains("DirectionArrowDistance")) && (JD = Math.max(JD, this.halfWidthOf(sD)))
        }
        return {
          halfWidth: JD,
          labelled: FD
        }
      }
      halfWidthOf(DD) {
        let JD = this.halfWidths.get(DD);
        return void 0 === JD && (JD = DD.offsetWidth / 2, this.halfWidths.set(DD, JD), this.sizes.observe(DD), this.labels.add(DD)), JD
      }
      forgetGoneLabels() {
        for (const DD of this.labels) DD.isConnected || (this.sizes.unobserve(DD), this.halfWidths.delete(DD), this.labels.delete(DD))
      }
      anchorOf(DD) {
        const JD = DD.style.translate,
          FD = this.anchors.get(DD);
        if (FD && FD.translate === JD && FD.innerWidth === this.innerWidth && FD.innerHeight === this.innerHeight) return FD;
        const kD = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(JD);
        if (!kD) return null;
        const sD = {
          translate: JD,
          x: parseFloat(kD[1]) / 100 * this.innerWidth,
          y: parseFloat(kD[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(DD, sD), sD
      }
    }
    const VG = "Baf2ArrowText";

    function bG(DD, JD) {
      const FD = DD.rows.find((DD => DD.current));
      return bD(DD.tutorial) && null !== FD && void 0 !== FD && FD.item && Ks(FD) && cD(FD.item).includes(JD) ? FD.item : null
    }
    const TG = new class {
      constructor(DD) {
        this.select = DD, this.picks = new Map
      }
      open(DD, JD, FD) {
        const kD = bG(JD, DD);
        null !== kD && this.pe(DD, kD, FD)
      }
      follow(DD, JD) {
        if (dD())
          for (const [FD, {
              item: kD,
              had: sD
            }] of this.picks) {
            const UD = bG(DD, FD);
            UD !== kD && (null !== UD && JD(kD) > sD ? this.pe(FD, UD, JD) : this.picks.delete(FD))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      pe(DD, JD, FD) {
        this.picks.set(DD, {
          item: JD,
          had: FD(JD)
        }), this.select(DD, JD)
      }
    }(qs.n);

    function iG(DD) {
      return JD => {
        let FD = 0;
        for (const kD of DD.getInventoryItems())(null === kD || void 0 === kD ? void 0 : kD.name) === JD && (FD += null === kD.amount ? 1 : Math.max(kD.amount, 0));
        return FD
      }
    }

    function mG(DD, JD, FD, kD) {
      var sD;
      DD.getClientOption(JD, "canCraft") && "inventory" !== (null === (sD = us.d.topDialog()) || void 0 === sD ? void 0 : sD.menu) && (TG.open(FD, kD.get(), iG(DD)), us.d.toggleDialog("inventory", FD))
    }
    let KG = null,
      EG = !1;

    function YG(DD) {
      const JD = (0, zU.e)();
      DD === KG && JD === EG || (KG = DD, EG = JD, (0, qs.r)(function(DD, JD) {
        const FD = new Map;
        for (let kD = DD + 1; kD <= sD.length; kD++) {
          const sD = TU(kD, DD, JD);
          if (sD)
            for (const JD of GD(kD).unlocks) FD.set(JD, {
              ...sD,
              stepsAway: kD - DD
            })
        }
        return FD
      }(DD, JD)))
    }

    function MG() {
      return (0, qs.v)(bU(Object.keys(ID), IU)), () => {
        (0, qs.v)([])
      }
    }

    function NG(DD, JD, FD) {
      var kD, sD;
      const UD = DD.getTargetedBlock();
      if (!UD || ! function(DD, JD, FD) {
          if ("Chest" !== JD) return !1;
          const kD = DD.split("|")[0];
          if (!AJ(kD) || 0 === qJ[kD].outputSlots.length) return !1;
          const sD = Fr(DD);
          return FD[0] === sD[0] && FD[1] === sD[1] && FD[2] === sD[2]
        }(FD, null === (kD = DD.dN(JD)) || void 0 === kD ? void 0 : kD.name, UD.normal)) return !1;
      const [xD, dD, uD] = UD.Ie, pD = DD.getBlockId(xD, dD, uD);
      return 0 === pD || !0 === (null === (sD = ZD.h[pD]) || void 0 === sD ? void 0 : sD.canBePlacedOver)
    }
    var aG = FD(12619);
    const RG = new Set(UF.c);
    class HG {
      constructor(DD) {
        this.toasts = DD, this.lastAt = -1 / 0
      }
      onAltAction(DD, JD, FD) {
        const kD = DD.getTargetedBlock();
        if (!kD || function(DD) {
            const JD = DD.split("|")[0];
            return AJ(JD) || null !== ek(JD) || nD(JD) || UF.c.includes(JD)
          }(FD) && !RG.has(FD.split("|")[0])) return;
        const sD = DD.dN(JD);
        if (!sD || !RG.has(sD.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const UD = sD.typeObj.id,
          [xD, dD, uD] = kD.Ie,
          pD = DD.getBlockId(xD, dD, uD),
          zD = ZD.h[pD];
        (0 === pD || null !== zD && void 0 !== zD && zD.st || null !== zD && void 0 !== zD && zD.canBePlacedOver) && DD.isSolidToPlayerBlockId(UD) && DD.canModifyBlockAt(xD, dD, uD) && DD.EJD(xD, dD, uD, UD) && !DD.EJD(xD, dD, uD, UD, JD) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, oD.Bd)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, oD.F.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class oG {
      constructor(DD) {
        this.show = DD, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(DD, JD, FD) {
        var kD;
        if (!JD) return this.started = null, void this.gatedThisHold.clear();
        if (!DD) return void(this.started = null);
        const sD = `${DD.x},${DD.y},${DD.z},${DD.held}`;
        if (sD === this.started) return;
        this.started = sD;
        const UD = Ik(DD.y) ? Mr(DD.block, DD.held, DD.level) : null;
        if (null === UD || this.gatedThisHold.has(sD)) return;
        this.gatedThisHold.add(sD);
        const xD = DD.block.split("|")[0];
        FD - (null !== (kD = this.hintedAt.get(xD)) && void 0 !== kD ? kD : -1 / 0) < 5e3 || (this.hintedAt.set(xD, FD), this.show({
          baf2ToastText: Nr(UD, DD.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var gG = FD(27);

    function vG(DD, JD) {
      const FD = [...DD.baf2CoreBankPaused];
      for (const [sD] of DD.baf2CoreBanked) FD.push(sD);
      for (const xD of sD) {
        for (const {
            item: DD
          }
          of xD.cost) FD.push(DD);
        for (const DD of xD.newDeposits) FD.push(DD.block);
        for (const DD of xD.unlocks) FD.push(DD, CD(DD));
        xD.reward && FD.push(xD.reward);
        for (const {
            item: DD
          }
          of null !== (kD = null === (UD = xD.charge) || void 0 === UD ? void 0 : UD.items) && void 0 !== kD ? kD : []) {
          var kD, UD;
          FD.push(DD)
        }
      }
      return {
        message: DD,
        itemNames: JD([...new Set(FD)])
      }
    }
    const PG = "baf2MultiblockGuide";
    const lG = new Map;
    const OG = function(DD, JD, FD, sD) {
      let {
        localPlayerId: UD
      } = sD;
      const xD = new wx,
        dD = new Mt,
        pD = new Pt,
        zD = new gt(pD),
        jD = (DD, JD) => {
          JD ? zD.observe(DD) : zD.unobserve(DD)
        },
        tD = new ot,
        eD = new Ot(jD),
        yD = DD => eD.covers(DD),
        hD = new ee;
      let rD;
      const GD = new Bx(((DD, JD) => {
          rD.sendMessageToServer(DD, JD)
        })),
        BD = () => {
          GD.send("baf2QuestBookRequest", null)
        },
        SD = DD => {
          GD.send(TD, DD)
        },
        fD = DD => function(DD, JD, FD) {
          const kD = {};
          for (const sD of FD) {
            let FD = lG.get(sD);
            void 0 === FD && (FD = DD.getItemStat(JD, sD, "displayName"), lG.set(sD, FD)), kD[sD] = FD
          }
          return kD
        }(rD, UD, DD),
        qD = new Vs(BD),
        ID = new Ze((() => xs.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        cD = new xz(GD, qD, ID),
        CD = new me,
        VD = new HG(ID),
        bD = new oG((DD => {
          ID.show(DD, DD.baf2ToastMs)
        })),
        mD = new oe(jD),
        KD = new jr(mD),
        ED = new zx,
        YD = new Kr,
        MD = new Ex,
        ND = new Xe({
          read: () => !1 !== gG.h.getItem(PG),
          write: DD => {
            gG.h.setItem(PG, DD)
          }
        }),
        aD = new Sy(ND),
        RD = new qy(ND),
        HD = new vy(ND, (DD => function(DD, JD) {
          const FD = Kd(JD.w, JD.h, JD.d),
            kD = new Uint8Array(FD);
          for (let sD = 0; sD < FD; sD++) {
            const FD = hy(DD, HF(JD, PF(JD, sD)));
            kD[sD] = null === FD ? 0 : Vd(FD)
          }
          return kD
        }(rD, DD)), SD),
        vD = new Py(ND, SD),
        PD = new oy,
        lD = (DD, JD) => {
          let [FD, kD, sD] = DD;
          PD.answered(JD) || ID.show({
            baf2ToastText: [(0, oD.Bd)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: FD,
                h: kD,
                d: sD
              }
            }, oD.F.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      HD.onSizeNotTaken(lD), vD.onSizeNotTaken(lD);
      const OD = new Xy,
        QD = new Vh(ND),
        WD = new Th,
        AD = new oh(WD),
        DJ = new Dr,
        FJ = new tr,
        kJ = new nr(FJ),
        sJ = new mr(FJ),
        dJ = FJ.lookSource(),
        uJ = new Qr({
          handles: DD => dJ.handles(DD) || DD === gD,
          line: (DD, JD) => DD === gD ? function(DD, JD, FD) {
            var kD;
            const sD = wD(null === (kD = JD.at(FD)) || void 0 === kD ? void 0 : kD.item);
            return null === sD ? {
              key: `${Pr}lookFarmEmpty`
            } : {
              key: DD.blockIdToBlockName(DD.getBlockId(FD[0], FD[1], FD[2])).endsWith("|Running") ? `${Pr}lookFarmRunning` : `${Pr}lookFarmWaiting`,
              keys: {
                mob: XD(sD)
              }
            }
          }(rD, mD, JD) : dJ.line(DD, JD),
          version: () => dJ.version() + mD.version()
        }, (DD => cy(ND.all(), DD, (DD => hy(rD, DD)))), (() => qD.get().tier)),
        pJ = new eh,
        zJ = new uG,
        tJ = new yG,
        eJ = yG.blade(),
        yJ = new nG,
        hJ = new Ye,
        rJ = new ZG,
        BJ = new BG,
        LJ = new GG;
      let SJ = -1 / 0,
        fJ = -1 / 0,
        nJ = -1 / 0;
      const IJ = () => {
          GD.send(JJ, {
            baf2IslandsAction: "close"
          }), nJ = Date.now()
        },
        cJ = [];

      function CJ(DD) {
        var JD, FD, kD, sD, UD, xD, uD;
        "core" === (null === (JD = dD.get()) || void 0 === JD ? void 0 : JD.kind) && "core" !== (null === DD || void 0 === DD ? void 0 : DD.kind) && GD.send(LD, {
          baf2CoreAction: "close"
        }), "power" === (null === (FD = dD.get()) || void 0 === FD ? void 0 : FD.kind) && "power" !== (null === DD || void 0 === DD ? void 0 : DD.kind) && GD.send("baf2PowerClose", null), "water" === (null === (kD = dD.get()) || void 0 === kD ? void 0 : kD.kind) && "water" !== (null === DD || void 0 === DD ? void 0 : DD.kind) && GD.send(UJ.B, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (sD = dD.get()) || void 0 === sD ? void 0 : sD.kind) && "terminal" !== (null === DD || void 0 === DD ? void 0 : DD.kind) && GD.send(xJ, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (UD = dD.get()) || void 0 === UD ? void 0 : UD.kind) && "islands" !== (null === DD || void 0 === DD ? void 0 : DD.kind) && IJ();
        const pD = FJ.getStatus();
        "collider" === (null === (xD = dD.get()) || void 0 === xD ? void 0 : xD.kind) && "collider" !== (null === DD || void 0 === DD ? void 0 : DD.kind) && pD && GD.send(jJ, {
          baf2ColAt: pD.baf2ColAt,
          baf2ColAction: "close"
        });
        const zD = DD => "reactor" === DD || "battery" === DD;
        if (zD(null === (uD = dD.get()) || void 0 === uD ? void 0 : uD.kind) && !zD(null === DD || void 0 === DD ? void 0 : DD.kind)) {
          var jD, tD, eD;
          const DD = "reactor" === (null === (jD = dD.get()) || void 0 === jD ? void 0 : jD.kind) ? null === (tD = HD.get()) || void 0 === tD ? void 0 : tD.status.baf2RxAt : null === (eD = vD.get()) || void 0 === eD ? void 0 : eD.status.baf2BatAt;
          DD && SD(iD(DD, "close"))
        }
        "quests" === (null === DD || void 0 === DD ? void 0 : DD.kind) && BD(), dD.set(DD), null === DD && CD.release()
      }

      function ZJ() {
        (0, Us.k)(), CJ(null)
      }
      let VJ = new Set,
        bJ = !1;
      const TJ = {
        onCreate: DD => {
          rD = DD, rD.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const JD of GJ) {
            const DD = qJ[JD].inputSlots ? td(xD) : pd(JD, xD, ED, GD);
            cJ.push((0, ks.f)(JD, DD))
          }
          cJ.push((0, Us.M)((0, kD.createElement)(kD.Fragment, null, (0, kD.createElement)(wt, {
            controller: eD
          }), (0, kD.createElement)(Pe, {
            store: mD
          }), (0, kD.createElement)(Wr, {
            store: uJ
          }), (0, kD.createElement)(ce, {
            store: qD
          }), (0, kD.createElement)(Te, {
            store: ID
          }), (0, kD.createElement)(Ke, {
            store: CD
          }), (0, kD.createElement)(Ne, {
            store: hJ
          }), (0, kD.createElement)(Qy, {
            store: OD
          }), (0, kD.createElement)(ih, {
            store: WD
          })), {
            content: (0, kD.createElement)(Nt, {
              requests: GD,
              store: dD,
              power: ED,
              water: MD,
              reactor: HD,
              battery: vD,
              collider: FJ,
              terminal: YD,
              quests: qD,
              tutorial: cD,
              close: Us.m,
              leave: () => {
                CD.dropHeld(), (0, Us.k)()
              },
              askIslands: () => {
                nJ = -1 / 0, SJ = Date.now(), GD.send(JJ, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, Us.k)(), us.d.openPage(JF.n.SOCIAL)
              },
              showCore: DD => {
                CJ({
                  kind: "core",
                  core: DD
                }), GD.send(LD, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              CJ(null)
            }
          })), cJ.push((0, ss.v)({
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
              }), (0, Us.B)()
            }
          })), cJ.push(function(DD, JD) {
            let FD = null,
              kD = () => {};
            const sD = JD => {
              var sD;
              let {
                tutorial: UD,
                tutorialKnown: xD
              } = JD;
              (null === (sD = FD) || void 0 === sD ? void 0 : sD.tutorial) === UD && FD.tutorialKnown === xD || (FD = {
                tutorial: UD,
                tutorialKnown: xD
              }, kD = (0, ss.v)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: sz[UD],
                icon: {
                  kind: "icon",
                  name: kz[UD]
                },
                iconOnly: !0,
                disabled: !xD,
                className: "Baf2TutorialButton",
                onClick: () => {
                  DD.next()
                }
              }))
            };
            sD(JD.get());
            const UD = ns.h.subscribe(cs, sD);
            return () => {
              ns.h.unsubscribe(UD), kD()
            }
          }(cD, qD)), bJ = !1, cJ.push((0, zU.k)((() => {
            null !== KG && YG(KG)
          }))), cJ.push(MG()), cJ.push(gs()), cJ.push(function(DD) {
            const JD = iG(DD),
              FD = ns.h.subscribe(cs, (DD => {
                TG.follow(DD, JD)
              }));
            return () => {
              ns.h.unsubscribe(FD), TG.clear()
            }
          }(rD)), cJ.push(function() {
            const DD = document.documentElement,
              JD = (0, he.e)(".InvenBodyRight", [], (() => {
                const JD = document.querySelector(".InvenBodyRight");
                JD && DD.style.setProperty("--baf2-backpack-width", `${JD.offsetWidth}px`)
              }));
            return () => {
              JD(), DD.style.removeProperty("--baf2-backpack-width")
            }
          }()), cJ.push(function() {
            const DD = document.documentElement;
            return DD.classList.add(VG), () => {
              DD.classList.remove(VG)
            }
          }()), cJ.push((() => {
            zD.dispose(), pD.dispose()
          })), hD.start(rD), cJ.push((() => {
            hD.dispose(), yJ.dispose(), KD.dispose()
          }))
        },
        onClose: () => {
          (0, qs.u)([]), Hs = null, Rs = new Set, KG = null, (0, qs.r)(new Map), lG.clear();
          for (const DD of cJ) DD();
          qD.dispose(), uJ.dispose(), ID.dispose(), CD.dispose(), pJ.dispose(), zJ.dispose(rD), aD.dispose(rD), RD.dispose(rD), QD.dispose(rD), AD.dispose(rD), WD.dispose(), DJ.dispose(), ND.dispose(), HD.dispose(), vD.dispose(), OD.dispose(), tJ.dispose(), eJ.dispose(), hJ.dispose(), kJ.dispose(rD), sJ.dispose(rD), FJ.dispose(), rJ.dispose()
        },
        onAfterRender: (DD, JD) => {
          var FD, kD, sD;
          try {
            hD.onAfterRender(JD)
          } catch (pD) {
            console.error("Error drawing BAF2 belt items", pD)
          }
          try {
            yJ.onAfterRender(rD, UD)
          } catch (pD) {
            console.error("Error drawing BAF2 jet flames", pD)
          }
          bJ || (bJ = !0, GD.send("baf2ClientReady", null));
          const xD = rD.getPositionView(UD);
          eD.onAfterRender(JD, xD, tD), mD.onAfterRender(JD, xD, tD, yD), zD.run(tD), pJ.onAfterRender(rD, xD), zJ.onAfterRender(rD, xD), KD.onAfterRender(rD, xD), aD.onAfterRender(rD, xD), RD.onAfterRender(rD, UD, xD), QD.onAfterRender(rD, UD, xD), AD.onAfterRender(rD, UD), DJ.onAfterRender(rD, xD), qD.onPlayerY(xD[1]), kJ.onAfterRender(rD), sJ.onAfterRender(rD, UD, xD);
          const uD = rD.getTargetedBlock();
          uJ.onAfterRender(rD, UD, null !== (FD = null === uD || void 0 === uD ? void 0 : uD.iN) && void 0 !== FD ? FD : 0, null !== (kD = null === uD || void 0 === uD ? void 0 : uD.position) && void 0 !== kD ? kD : null), rJ.onAfterRender(rD, JD), bD.onMining(function(DD, JD) {
            var FD, kD;
            const sD = DD.getMiningBlock();
            if (!sD) return null;
            const UD = (0, ZD.e)(DD.getBlockId(sD[0], sD[1], sD[2])),
              xD = null !== (FD = null === (kD = DD.dN(JD)) || void 0 === kD ? void 0 : kD.name) && void 0 !== FD ? FD : null,
              dD = DD.getItemStat(JD, UD.split("|")[0], "harvestLevel");
            return {
              block: UD,
              x: sD[0],
              y: sD[1],
              z: sD[2],
              held: xD,
              level: dD
            }
          }(rD, UD), rD.isMining(), performance.now()), "dropMap" === (null === (sD = dD.get()) || void 0 === sD ? void 0 : sD.kind) && Ik(xD[1]) && ZJ()
        },
        onPlayerChangeBlock: (DD, JD, FD, kD, sD, xD) => {
          DD === UD && function(DD, JD, FD, kD, sD, UD, xD) {
            const dD = rG(UD, xD, DD.isPlayerCrouching(JD));
            if (null === dD) return;
            if (DD.jt(FD, kD, sD, dD), !DD.getClientOption(JD, "canPickUpItems")) return;
            const uD = XJ[dD.split("|")[0]];
            var pD, zD, jD;
            void 0 !== uD && (pD = DD.getInventoryItems(), zD = uD, jD = we.g.maxItemStackSize, DD.getInventoryFreeSlotCount(JD) > 0 || pD.some((DD => null !== DD && DD.name === zD && null !== DD.amount && DD.amount < jD))) && DD.playSound(JD, (0, aG.i)("pickUp"), .5, 1)
          }(rD, DD, JD, FD, kD, sD, xD)
        },
        onPlayerAltAction: (DD, JD, FD, kD, sD) => {
          var xD, dD;
          if (!rD.getClientOption(UD, "canPickUpItems")) return;
          const uD = null !== (xD = null === (dD = rD.dN(UD)) || void 0 === dD ? void 0 : dD.name) && void 0 !== xD ? xD : null,
            pD = function(DD, JD) {
              const FD = DD.split("|")[0];
              return nD(FD) && JD !== lk && "Sky Pack" !== JD ? FD : null
            }(sD, uD);
          if (null !== pD) return void(BJ.tap(pD, performance.now()) && mG(rD, UD, pD, qD));
          if (!Vk(uD)) return;
          const zD = LJ.isNewPress(performance.now()),
            jD = function(DD, JD, FD) {
              return !Vk(JD) || FD ? null : Nk(DD)
            }(sD, uD, rD.isPlayerCrouching(UD));
          null !== jD && zD && rD.jt(JD, FD, kD, jD)
        },
        onPlayerAttemptAltAction: (DD, JD, FD, kD, sD) => {
          if (function(DD, JD, FD, kD, sD) {
              "Workbench" === kD.split("|")[0] && DD.getClientOption(FD, "canCraft") && (TG.open("Workbench", sD.get(), iG(DD)), JD.send("baf2WorkbenchOpened", null))
            }(rD, GD, UD, sD, qD), NG(rD, UD, sD)) return "preventAction";
          VD.onAltAction(rD, UD, sD)
        },
        onReceivedMessageFromServer: (DD, JD) => {
          if ("baf2MachineStatus" === DD) {
            var FD, kD, sD, pD, zD, jD, tD, yD, BD, LD, SD, nD, cD, ZD, VD, bD;
            const DD = JD,
              UD = DD.baf2MachineTaught;
            xD.set(DD.baf2MachinePos, {
              status: DD.baf2MachineStatus,
              power: null !== (FD = DD.baf2MachinePower) && void 0 !== FD ? FD : null,
              opLeftMs: null !== (kD = DD.baf2MachineOpLeftMs) && void 0 !== kD ? kD : null,
              dug: DD.baf2MachineYield ? {
                item: DD.baf2MachineYield,
                name: fD([DD.baf2MachineYield])[DD.baf2MachineYield]
              } : null,
              powerCap: null !== (sD = DD.baf2MachinePowerCap) && void 0 !== sD ? sD : null,
              powerRates: null !== (pD = DD.baf2MachinePowerRates) && void 0 !== pD ? pD : null,
              coupled: !0 === DD.baf2MachineCoupled,
              couplerLevel: null !== (zD = DD.baf2MachineCoupler) && void 0 !== zD ? zD : 1,
              taught: UD,
              taughtName: UD ? fD([UD])[UD] : null,
              tier: null !== (jD = DD.baf2MachineTier) && void 0 !== jD ? jD : null,
              input: null !== (tD = DD.baf2MachineInput) && void 0 !== tD ? tD : null,
              inertCoupler: null !== (yD = DD.baf2MachineInertCoupler) && void 0 !== yD ? yD : null,
              inputShort: null !== (BD = DD.baf2MachineInputShort) && void 0 !== BD ? BD : null,
              field: null !== (LD = DD.baf2MachineField) && void 0 !== LD ? LD : null,
              noSeeds: !0 === DD.baf2MachineNoSeeds,
              fuelFed: !0 === DD.baf2MachineFuelFed,
              fuelFeeds: !0 === DD.baf2MachineFuelFeeds,
              coreFull: !0 === DD.baf2MachineCoreFull,
              waterUnpowered: !0 === DD.baf2MachineWaterUnpowered,
              powerShort: !0 === DD.baf2MachinePowerShort,
              powerWait: !0 === DD.baf2MachinePowerWait,
              reactorPowered: !0 === DD.baf2MachineReactorPowered,
              fuelLeftMs: null !== (SD = DD.baf2MachineFuelLeftMs) && void 0 !== SD ? SD : null,
              burning: null !== (nD = DD.baf2MachineBurning) && void 0 !== nD ? nD : null,
              fuelKeep: null !== (cD = DD.baf2MachineFuelKeep) && void 0 !== cD ? cD : null,
              water: null !== (ZD = DD.baf2MachineWater) && void 0 !== ZD ? ZD : null,
              farm: null !== (VD = DD.baf2MachineFarm) && void 0 !== VD ? VD : null,
              cryo: null !== (bD = DD.baf2MachineCryo) && void 0 !== bD ? bD : null
            })
          } else if ("baf2StationOpen" === DD) {
            const DD = JD.baf2Station;
            BJ.consumeServerOpen(DD, performance.now()) || mG(rD, UD, DD, qD)
          } else if ("baf2Power" === DD) {
            const DD = JD;
            ED.set(DD), DD.baf2PowerOpen && (CJ({
              kind: "power"
            }), (0, Us.B)())
          } else if (DD === UJ.z) {
            const DD = JD;
            MD.set(DD), DD.baf2WaterOpen && (CJ({
              kind: "water"
            }), (0, Us.B)())
          } else if ("baf2RxPlans" === DD) {
            var TD, iD, KD;
            const DD = JD;
            ND.Ut(DD);
            const FD = new Set(DD.baf2RxPlanList.map((DD => {
              let [JD, FD, kD] = DD;
              return `${JD},${FD},${kD}`
            })));
            OD.retain(FD);
            const kD = null === (TD = dD.get()) || void 0 === TD ? void 0 : TD.kind,
              sD = "reactor" === kD ? null === (iD = HD.get()) || void 0 === iD ? void 0 : iD.status.baf2RxAt : "battery" === kD ? null === (KD = vD.get()) || void 0 === KD ? void 0 : KD.status.baf2BatAt : void 0;
            sD && VJ.has(sD.join(",")) && !FD.has(sD.join(",")) && ZJ(), VJ = FD
          } else if ("baf2RxStatus" === DD) {
            const DD = JD;
            HD.set(DD), DD.baf2RxOpen && (CJ({
              kind: "reactor"
            }), (0, Us.B)())
          } else if ("baf2BatStatus" === DD) {
            const DD = JD;
            vD.set(DD), DD.baf2BatOpen && (CJ({
              kind: "battery"
            }), (0, Us.B)())
          } else if ("baf2RxAlarm" === DD) OD.Ut(JD);
          else if ("baf2Bomb" === DD) WD.Ut(JD, rD.getPositionView(UD));
          else if ("baf2Fallout" === DD) DJ.Ut(JD);
          else if ("baf2ColBeams" === DD) FJ.onBeams(JD);
          else if ("baf2ColStatus" === DD) {
            const DD = JD;
            var aD, RD;
            if (FJ.onStatus(DD), DD.baf2ColOpen) FJ.onOpen(null !== (aD = null === (RD = rD.dN(UD)) || void 0 === RD ? void 0 : RD.name) && void 0 !== aD ? aD : null), CJ({
              kind: "collider"
            }), (0, Us.B)()
          } else if ("baf2Terminal" === DD) {
            const DD = JD;
            var oD;
            if (YD.apply(DD)) DD.baf2TermReset && (CJ({
              kind: "terminal"
            }), (0, Us.B)());
            else "terminal" === (null === (oD = dD.get()) || void 0 === oD ? void 0 : oD.kind) && (dD.set(null), (0, Us.k)())
          } else if ("baf2Core" === DD) {
            var gD;
            const DD = JD;
            if (uD(!0 === DD.baf2CoreNuclear), function(DD, JD) {
                return "core" === (null === DD || void 0 === DD ? void 0 : DD.kind) && JD.baf2CoreTier > DD.core.message.baf2CoreTier
              }(dD.get(), DD)) return void(0, Us.k)();
            if (DD.baf2CoreRefresh && "core" !== (null === (gD = dD.get()) || void 0 === gD ? void 0 : gD.kind)) return;
            CJ({
              kind: "core",
              core: vG(DD, fD)
            }), DD.baf2CoreRefresh || (0, Us.B)()
          } else if ("baf2WrenchUndo" === DD) {
            const {
              baf2WrenchPos: DD,
              baf2WrenchBlock: FD
            } = JD;
            rD.jt(DD[0], DD[1], DD[2], FD)
          } else if ("baf2Toast" === DD) {
            const DD = JD;
            PD.heard(performance.now(), DD.baf2ToastMs), ID.show(DD)
          } else if ("baf2Area" === DD) CD.arrive(JD, null !== dD.get());
          else if ("baf2Quest" === DD) {
            const DD = JD;
            uD(!0 === DD.baf2QuestNuclear), qD.set(DD, function(DD, JD) {
              var FD, kD, sD, UD, xD;
              const dD = [];
              for (const [, , zD, , , , , , jD, tD] of DD.baf2QuestSteps) null !== zD && dD.push(zD), dD.push(...null !== jD && void 0 !== jD ? jD : [], ...null !== tD && void 0 !== tD ? tD : []);
              DD.baf2QuestReward && dD.push(DD.baf2QuestReward);
              const uD = null === (FD = DD.baf2QuestSide) || void 0 === FD ? void 0 : FD[2][2];
              uD && dD.push(uD), dD.push(...null !== (kD = null === (sD = DD.baf2QuestSide) || void 0 === sD ? void 0 : sD[2][8]) && void 0 !== kD ? kD : [], ...null !== (UD = null === (xD = DD.baf2QuestSide) || void 0 === xD ? void 0 : xD[2][9]) && void 0 !== UD ? UD : []);
              for (const [zD] of null !== (pD = DD.baf2QuestAlso) && void 0 !== pD ? pD : []) {
                var pD;
                dD.push(zD)
              }
              return JD(dD)
            }(DD, fD)), YG(DD.baf2QuestTier)
          } else if ("baf2Route" === DD) ! function(DD, JD) {
            let {
              baf2RouteCells: FD,
              baf2RouteInto: kD
            } = JD;
            0 !== FD.length && kD ? DD.setRouteChevrons({
              cells: FD.map(((DD, JD) => {
                const [sD, , UD] = function(DD, JD, FD) {
                  const kD = FD + 1 < DD.length ? DD[FD + 1] : JD;
                  return [kD[0] - DD[FD][0], 0, kD[2] - DD[FD][2]]
                }(FD, kD, JD);
                return {
                  pos: DD,
                  way: [sD, UD]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : DD.setRouteChevrons(null)
          }(rD, JD);
          else if ("baf2QuestBook" === DD) qD.setBook(JD);
          else if ("baf2Stalls" === DD) eD.set(JD.baf2StallCells);
          else if (DD === UF.p) hD.onMoves(JD);
          else if (DD === UF.j) hD.onLines(JD);
          else if ("baf2Labels" === DD) mD.Ut(JD);
          else if ("baf2DropMap" === DD) CJ({
            kind: "dropMap",
            dropMap: JD
          }), (0, Us.B)();
          else if ("baf2Islands" === DD) {
            var lD, QD;
            const DD = JD;
            if (GD.syncIslandEdits(DD.baf2IslandsAnswered), !DD.baf2IslandsOpen && "islands" !== (null === (lD = dD.get()) || void 0 === lD ? void 0 : lD.kind)) return;
            if (DD.baf2IslandsOpen) {
              var XD, wD;
              const JD = us.d.stack(),
                FD = "other" !== (zJ = {
                  askedAtMs: SJ,
                  reaskedAtMs: fJ,
                  nowMs: Date.now(),
                  panel: null !== (XD = null === (wD = dD.get()) || void 0 === wD ? void 0 : wD.kind) && void 0 !== XD ? XD : null,
                  inGameMenu: (0, ps.v)(JD),
                  everythingMenu: (0, ps.l)(JD, JF.n.SHOP) ? "shop" : (0, ps.j)(JD) ? "other" : null,
                  focusInvite: void 0 !== DD.baf2IslandsFocusInvite
                }).everythingMenu && (!!zJ.focusInvite || "islands" === zJ.panel && "clientGame" === zJ.inGameMenu || !(zJ.nowMs - zJ.reaskedAtMs < Is.d) && (zJ.nowMs - zJ.askedAtMs < Is.d ? "core" === zJ.panel && "clientGame" === zJ.inGameMenu && null === zJ.everythingMenu : "shop" === zJ.everythingMenu || null === zJ.inGameMenu));
              if (SJ = -1 / 0, fJ = -1 / 0, !FD) return void IJ()
            }
            const FD = (xJ = DD.baf2IslandsOpen, dJ = "islands" === (null === (QD = dD.get()) || void 0 === QD ? void 0 : QD.kind), uJ = nJ, pJ = Date.now(), xJ && !dJ && pJ - uJ < Is.d);
            var AD;
            if (CJ({
                kind: "islands",
                islands: DD,
                arrivedAtMs: Date.now(),
                backToCore: ep(dD.get())
              }), FD && (nJ = -1 / 0, fJ = Date.now(), GD.send(JJ, {
                baf2IslandsAction: "open"
              })), DD.baf2IslandsOpen) "clientGame" !== (null === (AD = us.d.topDialog()) || void 0 === AD ? void 0 : AD.menu) && (0, ds.i)(), (0, Us.B)()
          } else if ("baf2CoopTransfer" === DD) {
            var kJ;
            const DD = JD;
            DD.baf2TransferOn ? (CJ({
              kind: "transfer",
              transfer: DD,
              arrivedAtMs: Date.now()
            }), (0, Us.B)()) : "transfer" === (null === (kJ = dD.get()) || void 0 === kJ ? void 0 : kJ.kind) && (0, Us.k)()
          } else if ("baf2IslandLeft" === DD) {
            var sJ;
            CD.dropHeld(), null !== dD.get() && ZJ(), "inventory" === (null === (sJ = us.d.topDialog()) || void 0 === sJ ? void 0 : sJ.menu) && (0, ds.i)()
          } else "baf2Arc" === DD ? tJ.Ut(rD, JD) : "baf2Blade" === DD ? eJ.onBlade(rD, JD) : "baf2JetFlame" === DD ? yJ.Ut(rD, JD) : "baf2GearPower" === DD && hJ.Ut(JD);
          var xJ, dJ, uJ, pJ, zJ
        }
      };
      return TJ
    }
  },
  66435: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      c: () => dD
    });
    var kD = FD(424),
      sD = FD(38742),
      UD = FD(6027);

    function xD(DD) {
      const JD = (0, UD.e)(DD);
      return (0, kD.ec)(DD, void 0 === JD ? void 0 : (0, sD.displayNameOf)(JD))
    }

    function dD(DD, JD) {
      return DD(xD(JD))
    }
  },
  66451: (DD, JD, FD) => {
    function kD(DD, JD, FD) {
      const kD = new Set,
        sD = new ResizeObserver(FD),
        UD = () => {
          const JD = new Set(document.querySelectorAll(DD));
          let UD = !1;
          for (const DD of kD) JD.has(DD) || (sD.unobserve(DD), kD.delete(DD), UD = !0);
          for (const DD of JD) kD.has(DD) || (sD.observe(DD), xD.observe(DD, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), kD.add(DD));
          UD && FD()
        },
        xD = new MutationObserver((JD => {
          JD.some((DD => "attributes" === DD.type)) && FD(), JD.some((JD => function(DD, JD, FD) {
            if ("childList" !== DD.type) return !1;
            for (const kD of DD.addedNodes)
              if (kD instanceof Element && (kD.matches(JD) || kD.querySelector(JD))) return !0;
            for (const kD of DD.removedNodes)
              if (kD instanceof Element)
                for (const DD of FD)
                  if (kD.contains(DD)) return !0;
            return !1
          }(JD, DD, kD))) && UD()
        }));
      xD.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const dD of JD) sD.observe(dD);
      return window.addEventListener("resize", FD), UD(), FD(), () => {
        sD.disconnect(), xD.disconnect(), window.removeEventListener("resize", FD)
      }
    }
    FD.d(JD, {
      e: () => kD
    })
  },
  66437: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      g: () => dD,
      k: () => xD
    });
    var kD = FD(1129);
    const sD = "(max-height: 420px), (max-width: 650px)";

    function UD() {
      return (0, kD.d)(sD)
    }

    function xD(DD) {
      return (0, kD.i)(sD, DD)
    }

    function dD() {
      return (0, kD.f)(sD)
    }
  },
  45655: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => yD
    });
    var kD = FD(870),
      sD = FD(45419);
    const UD = 1.2,
      xD = {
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
        Op: .5,
        KkD: !1
      },
      dD = {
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
        Op: .5,
        KkD: !1
      },
      uD = {
        physicsBodyDimensions: {
          width: kD.g.Fe,
          height: kD.g.ke
        },
        hitBoxDimensions: {
          width: kD.g.Fe + .4,
          height: kD.g.ke + .6
        },
        eyeHeight: kD.g.ke * kD.g.playerEyeToHeightRatio,
        rideHeight: kD.g.ke - .3,
        Op: .5,
        KkD: !1
      },
      pD = {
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
        Op: .5,
        KkD: !1
      },
      zD = {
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
        Op: .5,
        KkD: !1
      },
      jD = {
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
        Op: .5,
        KkD: !1
      },
      tD = {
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
        Op: .5,
        KkD: !1
      },
      eD = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: kD.g.Fe,
            height: kD.g.ke
          },
          hitBoxDimensions: {
            width: kD.g.Fe + .4,
            height: kD.g.ke + .6
          },
          eyeHeight: kD.g.ke * kD.g.playerEyeToHeightRatio,
          rideHeight: kD.g.ke - .1,
          Op: sD.d.Op,
          KkD: !0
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
        },
        Camel: {
          modelScale: UD,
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
        },
        "Cave Golem": xD,
        "Draugr Zombie": {
          ...uD,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": uD,
        "Frost Golem": xD,
        "Frost Zombie": {
          ...uD,
          defaultPose: "zombie"
        },
        "Frost Skeleton": uD,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: kD.g.Fe,
            height: kD.g.ke
          },
          hitBoxDimensions: {
            width: kD.g.Fe + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Op: .5,
          KkD: !1
        },
        Wolf: pD,
        Bear: zD,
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
          Op: .5,
          KkD: !1
        },
        Stag: jD,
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
          Op: .5,
          KkD: !1
        },
        Gorilla: tD,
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
          Op: .5,
          KkD: !1
        },
        "Draugr Huntress": uD,
        "Magma Golem": xD,
        "Spirit Golem": xD,
        "Spirit Wolf": pD,
        "Spirit Bear": zD,
        "Spirit Stag": jD,
        "Spirit Gorilla": tD,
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: kD.g.Fe,
            height: kD.g.ke
          },
          hitBoxDimensions: {
            width: kD.g.Fe + .4,
            height: kD.g.ke + .6
          },
          eyeHeight: kD.g.ke * kD.g.playerEyeToHeightRatio,
          rideHeight: kD.g.ke - .1,
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: kD.g.Fe,
            height: kD.g.ke
          },
          hitBoxDimensions: {
            width: kD.g.Fe + .4,
            height: kD.g.ke + .6
          },
          eyeHeight: kD.g.ke * kD.g.playerEyeToHeightRatio,
          rideHeight: kD.g.ke - .1,
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
        },
        Zombie: {
          ...uD,
          defaultPose: "zombie"
        },
        Skeleton: uD,
        Mummy: {
          ...uD,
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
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
          Op: .5,
          KkD: !1
        },
        "Iron Guardian": dD,
        "Gold Guardian": dD,
        "Diamond Guardian": dD,
        "Moonstone Guardian": dD,
        "Iron Goofy Golem": dD,
        "Gold Goofy Golem": dD,
        "Diamond Goofy Golem": dD,
        "Moonstone Goofy Golem": dD,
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
          Op: .5,
          KkD: !1
        }
      };

    function yD(DD) {
      return eD[DD]
    }
  },
  45631: (DD, JD, FD) => {
    FD.d(JD, {
      B: () => qD,
      F: () => fD,
      H: () => SD,
      I: () => tD,
      L: () => hD,
      O: () => GD,
      R: () => sD,
      b: () => zD,
      f: () => uD,
      j: () => LD,
      m: () => pD,
      q: () => dD,
      r: () => xD,
      u: () => UD,
      w: () => eD,
      z: () => nD
    });
    var kD = FD(12762);

    function sD(DD) {
      return Math.floor(DD).toLocaleString("en-US")
    }
    const UD = 2e3,
      xD = .005,
      dD = .001,
      uD = 2,
      pD = "Fluid Tank",
      zD = "Coolant Mixer",
      jD = 144;

    function tD(DD) {
      const JD = DD.split("|")[0];
      return (0, kD.i)(JD) ? JD === kD.b ? "cryo" : "water" : null
    }
    const eD = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      yD = 63;

    function hD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const FD = JD ? function(DD, JD, FD) {
        const kD = eD.findIndex((kD => {
          let [sD, UD, xD] = kD;
          return sD === DD && UD === JD && xD === FD
        }));
        return kD < 0 ? 0 : 1 << kD
      }(JD[0], JD[1], JD[2]) : 0;
      return "maker" === DD ? {
        kind: DD,
        faces: FD
      } : "user" === DD ? {
        kind: DD,
        faces: yD & ~FD
      } : {
        kind: DD,
        faces: yD
      }
    }

    function rD(DD) {
      return "pipe" === DD || "tank" === DD || "maker" === DD
    }

    function GD(DD, JD, FD) {
      return 0 !== (DD.faces & 1 << FD) && 0 !== (JD.faces & 1 << (1 ^ FD)) && (rD(DD.kind) || rD(JD.kind))
    }
    const BD = (DD, JD, FD, kD) => ({
        input: DD,
        inputAmount: kD,
        output: JD,
        outputAmount: FD
      }),
      LD = {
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
          recipes: [BD("Uranium Grit", "Uranium Pellet", 1, 12), BD("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [BD("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: jD,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function SD(DD, JD) {
      return 1e3 * (null !== JD && void 0 !== JD ? JD : 0) / DD.opMs
    }

    function fD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const FD = SD(LD["Coolant Mixer"], jD) * JD;
      return DD <= 0 ? 0 : Math.ceil(DD / FD - 1e-9)
    }
    const nD = "baf2Water",
      qD = "baf2WaterRequest"
  },
  42765: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    const kD = {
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
  45623: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => cD,
      c: () => SD,
      e: () => LD
    });
    var kD = FD(12684),
      sD = FD(12711),
      UD = FD(12762),
      xD = FD(45631),
      dD = FD(12753);
    const uD = (0, xD.L)("pipe"),
      pD = (0, xD.L)("tank"),
      zD = (0, xD.L)("port"),
      jD = "Reactor Port";

    function tD(DD, JD, FD) {
      const kD = new Set([UD.d, UD.b, jD, ...JD, ...FD, ...DD ? [xD.m] : []]);
      return {
        makers: new Set(JD),
        roots: kD
      }
    }
    const eD = {
        water: tD(!0, ["Condenser"], ["Centrifuge", "Synthesizer", xD.b]),
        cryo: tD(!1, [xD.b], [])
      },
      yD = new Set([...eD.water.roots, ...eD.cryo.roots]),
      hD = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      rD = sD.g.map((DD => hD[DD])),
      GD = rD.map((DD => {
        let [JD, FD, kD] = DD;
        return xD.w.findIndex((DD => {
          let [sD, UD, xD] = DD;
          return sD === JD && UD === FD && xD === kD
        }))
      }));

    function BD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const FD = kD.h[DD],
        sD = null === FD || void 0 === FD ? void 0 : FD.meta.rootName,
        tD = eD[JD];
      if (!sD || !tD.roots.has(sD)) return null;
      if ((0, UD.i)(sD)) return (0, xD.I)(FD.name) === JD ? uD : null;
      if (sD === xD.m) return pD;
      if (sD === jD) return FD.name.endsWith("|Water") ? zD : null;
      const [yD, hD] = dD.e[(FD.meta.rot || 1) - 1];
      return (0, xD.L)(tD.makers.has(sD) ? "maker" : "user", [-yD, 0, -hD])
    }

    function LD(DD, JD, FD, sD) {
      let UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: dD
      } = eD[UD];
      return rD.some(((pD, zD) => {
        var jD, tD;
        let [eD, yD, hD] = pD;
        const rD = DD(JD + eD, FD + yD, sD + hD),
          LD = BD(rD, UD);
        return null !== LD && dD.has(null !== (jD = null === (tD = kD.h[rD]) || void 0 === tD ? void 0 : tD.meta.rootName) && void 0 !== jD ? jD : "") && !(0, xD.O)(uD, LD, GD[zD])
      }))
    }

    function SD(DD) {
      const JD = kD.h[DD];
      return JD ? (0, xD.I)(JD.name) : null
    }
    let fD = null;

    function nD(DD) {
      if (!fD) {
        fD = new Map;
        for (const DD of ["water", "cryo"])
          for (let JD = 0; JD < 64; JD++)
            for (const FD of [!1, !0]) fD.set((0, UD.l)(DD, JD, FD), {
              st: DD,
              mask: JD,
              full: FD
            })
      }
      return fD.get(DD)
    }
    const qD = new Map(Array.from({
      length: UD.h + 1
    }, ((DD, JD) => [(0, UD.n)(JD), JD])));

    function ID(DD, JD, FD, sD, UD, xD) {
      return rD.some(((dD, uD) => {
        var pD, zD, jD;
        let [tD, eD, yD] = dD;
        if (0 === (xD >> uD & 1)) return !1;
        const hD = null !== (pD = null === (zD = kD.h[DD(JD + tD, FD + eD, sD + yD)]) || void 0 === zD ? void 0 : zD.name) && void 0 !== pD ? pD : "",
          rD = nD(hD);
        return rD ? rD.st === UD && rD.full : (null !== (jD = function(DD) {
          var JD;
          return null !== (JD = qD.get(DD)) && void 0 !== JD ? JD : null
        }(hD)) && void 0 !== jD ? jD : 0) > 0
      }))
    }
    class cD {
      constructor() {
        this.reshapeOffsets = rD
      }
      handles(DD) {
        return null !== SD(DD)
      }
      affects(DD) {
        var JD, FD;
        return yD.has(null !== (JD = null === (FD = kD.h[DD]) || void 0 === FD ? void 0 : FD.meta.rootName) && void 0 !== JD ? JD : "")
      }
      placedBy(DD) {
        var JD;
        return (null === (JD = kD.h[DD]) || void 0 === JD ? void 0 : JD.meta.rootName) === UD.b ? UD.d : null
      }
      shape(DD, JD, FD, sD, dD, pD) {
        var zD, jD, tD;
        const eD = null !== (zD = null === (jD = kD.h[dD]) || void 0 === jD ? void 0 : jD.name) && void 0 !== zD ? zD : "",
          yD = pD || eD !== UD.d ? null !== (tD = (0, xD.I)(eD)) && void 0 !== tD ? tD : "water" : function(DD, JD, FD, kD) {
            return rD.some(((sD, UD) => {
              let [dD, pD, zD] = sD;
              const jD = BD(DD(JD + dD, FD + pD, kD + zD), "cryo");
              return null !== jD && "port" !== jD.kind && (0, xD.O)(uD, jD, GD[UD])
            })) ? "cryo" : "water"
          }(DD, JD, FD, sD),
          hD = function(DD, JD, FD, kD) {
            let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              UD = 0;
            return rD.forEach(((dD, pD) => {
              let [zD, jD, tD] = dD;
              const eD = BD(DD(JD + zD, FD + jD, kD + tD), sD);
              eD && (0, xD.O)(uD, eD, GD[pD]) && (UD |= 1 << pD)
            })), UD
          }(DD, JD, FD, sD, yD),
          LD = pD ? function(DD) {
            var JD;
            return !0 === (null === (JD = nD(DD)) || void 0 === JD ? void 0 : JD.full)
          }(eD) : ID(DD, JD, FD, sD, yD, hD);
        return (0, kD.i)((0, UD.l)(yD, hD, LD))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);