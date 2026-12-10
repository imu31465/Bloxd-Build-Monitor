export const id = 13;
export const ids = [13];
export const modules = {
  40627: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      f: () => Lf
    });
    const bf = new Map;

    function ef(ff) {
      var tf;
      return null === ff ? null : null !== (tf = bf.get(ff)) && void 0 !== tf ? tf : null
    }

    function Lf(ff, tf) {
      return bf.set(ff, tf), () => {
        bf.get(ff) === tf && bf.delete(ff)
      }
    }
  },
  64304: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf
    });
    var bf = If(44196);
    const ef = [0, 0, 0];
    class Lf {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ef;
        this.pool = ff, this.origin = tf, this.count = 0, this.free = []
      }
      take() {
        var ff;
        const tf = null !== (ff = this.free.pop()) && void 0 !== ff ? ff : this.count++;
        return tf >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, tf + 1)), this.hide(tf), tf
      }
      release(ff) {
        this.hide(ff), this.free.push(ff)
      }
      write(ff, tf, If, ef) {
        const {
          records: Lf
        } = this.pool, {
          origin: nf
        } = this, Ef = ff * bf.d;
        Lf[Ef] = tf - nf[0], Lf[Ef + 1] = If - nf[1], Lf[Ef + 2] = ef - nf[2], Lf[Ef + bf.g] = 0, this.pool.markDirty(ff)
      }
      hide(ff) {
        this.pool.records[ff * bf.d + bf.g] = 1, this.pool.markDirty(ff)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class nf {
      constructor(ff, tf, If) {
        this.api = ff, this.model = tf, this.initialCapacity = If, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ff) {
        let tf = this.kinds.get(ff);
        if (void 0 === tf) {
          const If = this.api.createInstancePool({
            ...this.model,
            item: ff
          }, this.initialCapacity);
          null === If || void 0 === If || If.setOrigin(this.origin[0], this.origin[1], this.origin[2]), tf = If && new Lf(If, this.origin), this.kinds.set(ff, tf)
        }
        return tf
      }
      follow(ff) {
        const {
          origin: tf
        } = this;
        if (Math.abs(ff[0] - tf[0]) <= 512 && Math.abs(ff[1] - tf[1]) <= 512 && Math.abs(ff[2] - tf[2]) <= 512) return !1;
        tf[0] = Math.floor(ff[0]), tf[1] = Math.floor(ff[1]), tf[2] = Math.floor(ff[2]);
        for (const If of this.kinds.values()) null === If || void 0 === If || If.pool.setOrigin(tf[0], tf[1], tf[2]);
        return !0
      }
      commit() {
        for (const ff of this.kinds.values()) null === ff || void 0 === ff || ff.commit()
      }
      dispose() {
        for (const ff of this.kinds.values()) null === ff || void 0 === ff || ff.dispose();
        this.kinds.clear()
      }
    }
  },
  64270: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => MC
    });
    var bf = If(77);
    const ef = [{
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
      Lf = 10;
    let nf = !0;

    function Ef() {
      return nf
    }

    function af(ff) {
      nf = ff
    }
    const df = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function sf() {
      return nf ? ef.length : Lf
    }

    function Df(ff) {
      var tf, If;
      return null !== (tf = null === (If = ef[ff - 1]) || void 0 === If ? void 0 : If.reactorTier) && void 0 !== tf ? tf : 0
    }

    function zf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Df(ff) > 0;
      return If && !nf ? "hidden" : ff <= tf ? "open" : If ? tf < 5 ? "hidden" : tf < Lf ? "teaser" : "locked" : "locked"
    }

    function uf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: bf,
        n: ef
      } = Cf(ff);
      return {
        key: tf[bf],
        params: {
          [bf]: If ? String(ef) : ef
        }
      }
    }
    const Xf = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function of(ff, tf) {
      return Df(ff) > 0 && tf < Lf
    }

    function Cf(ff) {
      const tf = Df(ff);
      if (tf > 0) return {
        kind: "atomic",
        n: tf,
        short: `A${tf}`
      };
      const If = function(ff) {
        return ff >= 6 && ff <= 10 ? ff - 6 + 1 : 0
      }(ff);
      return If > 0 ? {
        kind: "stage",
        n: If,
        short: `S${If}`
      } : {
        kind: "tier",
        n: ff,
        short: String(ff)
      }
    }

    function wf(ff) {
      return ef[Math.max(1, Math.min(ff, ef.length)) - 1]
    }

    function Uf(ff, tf) {
      return ff < tf ? function(ff) {
        var tf;
        return null !== (tf = ef[ff]) && void 0 !== tf ? tf : null
      }(ff) : null
    }
    const Jf = "baf2CoreRequest";

    function rf(ff) {
      var tf;
      return null !== (tf = ff.baf2CoreOpen) && void 0 !== tf ? tf : Lf
    }
    const Tf = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Of(ff) {
      return Tf.includes(ff)
    }
    const kf = (ff, tf) => tf.map((tf => [tf, [ff]])),
      Kf = Object.fromEntries([...kf("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...kf("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...kf("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...kf("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...kf("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...kf("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...kf("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...kf("Parts Bench", ["Focus Lens"]), ...kf("Machine Bench", ["Laser", "Collider"]), ...kf("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...kf("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...kf("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...kf("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...kf("Tool Bench", ["Mob Cage"]), ...kf("Tool Bench", ["Pocket Terminal"]), ...kf("Tool Bench", ["Comet Beacon"]), ...kf("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function lf(ff) {
      var tf;
      return null !== (tf = Kf[ff]) && void 0 !== tf ? tf : ["Workbench"]
    }

    function Bf(ff) {
      return lf(ff)[0]
    }
    ef.slice(1).map(((ff, tf) => `Core Tier ${tf+2}`));
    var Qf = If(11847);
    const Yf = ["on", "hud", "off"];

    function Af(ff) {
      return "on" === ff
    }
    const Sf = "baf2RxRequest";

    function Vf(ff, tf) {
      for (var If = arguments.length, bf = new Array(If > 2 ? If - 2 : 0), ef = 2; ef < If; ef++) bf[ef - 2] = arguments[ef];
      return {
        baf2RxAt: [ff[0], ff[1], ff[2]],
        baf2RxVerb: tf,
        baf2RxArgs: bf
      }
    }
    const jf = 2,
      Rf = 4,
      Pf = 8,
      yf = 16,
      mf = 32,
      hf = 64,
      vf = 128,
      Nf = 256,
      Gf = 512;
    var Zf = If(452);
    const xf = "Mob Farm",
      Mf = {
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
      Wf = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      qf = {
        1: 20,
        2: 60,
        3: 120
      },
      gf = "Caged ",
      pf = " Spawner Block";

    function Ff(ff) {
      return `lifeform:${(0,Zf.Md)(ff)}`
    }

    function Hf(ff) {
      if (!ff) return null;
      if (ff.startsWith(gf)) {
        const tf = ff.slice(6);
        return Wf.includes(tf) ? tf : null
      }
      if (ff.endsWith(pf)) {
        const tf = ff.slice(0, -14);
        return void 0 !== Mf[tf] ? tf : null
      }
      return null
    }

    function ft(ff) {
      return !0 === ff.mobFarm
    }

    function tt(ff, tf) {
      return qf[Mf[tf]] * ff.opMs / 1e3
    }
    const It = new Map;
    const bt = "baf2IslandsRequest",
      et = "baf2CoopRequest";

    function Lt(ff) {
      const tf = ef.findIndex((tf => tf.unlocks.includes(ff)));
      return tf < 0 ? 1 : tf + 1
    }

    function nt(ff) {
      return Math.floor(ff).toLocaleString("en-US")
    }
    var Et = If(43324);
    const dt = "baf2TerminalRequest";

    function ct(ff, tf) {
      const If = "number" === typeof ff ? ff : "one" === ff ? 1 : "stack" === ff ? 99 : tf;
      return Math.min(tf, If)
    }
    const st = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Dt(ff) {
      return [0, 1, 2, 3].map((tf => 0 !== (ff & 1 << tf)))
    }

    function zt(ff) {
      const tf = [];
      for (let If = 8; If + 2 < ff.length; If += 3) tf.push([ff[If], ff[If + 1], ff[If + 2]]);
      return {
        focus: [ff[0], ff[1], ff[2]],
        lasers: Dt(ff[3]),
        open: Dt(ff[4]),
        live: Dt(ff[5]),
        on: 1 === ff[6],
        state: st[ff[7]],
        blockers: tf
      }
    }
    const ut = "baf2ColRequest",
      Xt = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      ot = [{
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
    const Ct = "Biomass",
      wt = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function Ut(ff) {
      return {
        input: Ct,
        inputAmount: 1,
        output: ff,
        outputAmount: 1
      }
    }
    const Jt = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      rt = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Tt = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Ot = function(ff, tf) {
        return {
          input: ff,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: tf,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      kt = function(ff, tf) {
        return {
          ...Ot(ff, tf, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      Kt = rt.map((ff => kt(ff, "Biomass", 2))),
      lt = {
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
          recipes: [Ot("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Ot("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Ot("Raw Gold", "Gold Grit", 2), Ot("Messy Stone", "Sand"), Ot("Gravel", "Sand"), Ot("Raw Voltite", "Voltite Dust", 2), Ot("Moonstone", "Moonstone Dust", 4), Ot("Wheat Seeds", "Fertiliser"), Ot("Raw Uranium", "Uranium Grit", 2), kt("Mossy Messy Stone", "Sand"), ...Kt],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Ot("Iron Grit", "Iron Bar"), Ot("Copper Grit", "Copper Bar"), Ot("Gold Grit", "Gold Bar"), Ot("Raw Iron", "Iron Bar"), Ot("Raw Copper", "Copper Bar"), Ot("Raw Gold", "Gold Bar"), Ot("Sand", "Glass"), Ot("Messy Stone", "Stone"), ...Zf.Sc.map((ff => Ot(ff, "Charcoal", 1, 4))), Ot("Wheat", "Bread", 1, 2), ...rt.map(((ff, tf) => kt(ff, Tt[tf])))],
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
          recipes: [Ot("Iron Bar", "Iron Plate"), Ot("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Ot("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Ot("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [Ot("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Ot("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Ot("Raw Gold", "Gold Grit", 3), Ot("Raw Voltite", "Voltite Dust", 3), Ot("Messy Stone", "Sand", 2), Ot("Gravel", "Sand", 2), Ot("Moonstone", "Moonstone Dust", 6), Ot("Raw Uranium", "Uranium Grit", 3), kt("Mossy Messy Stone", "Sand", 2), ...Kt],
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
          table: Xt
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Ot("Coal", "Diamond", 1, 24), Ot("Voltite Dust", "Moonstone", 1, 12)],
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
        ...Et.g
      },
      Bt = {
        Crusher: [Ot("Spent Pellet", "Glow Dust"), Ot("Wheat Seeds", "Biomass"), Ot("Wheat", "Biomass"), Ot("Dead Bush", "Biomass"), Ot("Dusk Moss", "Biomass"), Ot("Rotten Flesh", "Biomass"), Ot("Bone", "Biomass", 2)],
        "Shatter Mill": [Ot("Spent Pellet", "Glow Dust"), Ot("Wheat Seeds", "Biomass"), Ot("Wheat", "Biomass"), Ot("Dead Bush", "Biomass"), Ot("Dusk Moss", "Biomass"), Ot("Rotten Flesh", "Biomass"), Ot("Bone", "Biomass", 2), ...Zf.Sc.map((ff => Ot(ff, "Biomass")))],
        Smelter: [Ot("Biomass", "Fertiliser", 2)],
        Press: [Ot("Coal", "Graphite", 1, 4)]
      },
      Qt = "Power Coupler",
      Yt = "Advanced Coupler",
      At = "Nova Coupler",
      St = [{
        item: Qt,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Yt,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: At,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const Vt = new Map;

    function jt(ff) {
      var tf, If;
      return null !== (tf = null !== (If = ff.fuelSlot) && void 0 !== If ? If : ff.couplerSlot) && void 0 !== tf ? tf : null
    }

    function Rt(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!ff.couplable) throw new Error(`${ff.kind} takes no Power Coupler`);
      let If = Vt.get(ff);
      If || (If = [], Vt.set(ff, If));
      let bf = If[tf];
      if (!bf) {
        var ef;
        const {
          divisor: Lf,
          powerPerS: nf
        } = St[tf - 1], Ef = ff.opMs / Lf, af = void 0 !== ff.fluidMade || void 0 !== ff.cryoMade ? ff.powerPerOp : nf * Ef / 1e3;
        bf = {
          ...ff,
          fuelSlot: null,
          couplerSlot: null !== (ef = jt(ff)) && void 0 !== ef ? ef : void 0,
          opMs: Ef,
          powerPerOp: af,
          coupled: !0
        }, tf > 1 && (bf = {
          ...bf,
          couplerLevel: tf
        }), If[tf] = bf
      }
      return bf
    }
    const Pt = new Map;
    const yt = new Map;

    function mt(ff, tf) {
      if (null === tf || (If = tf, !wt.includes(If))) return ff;
      var If;
      let bf = yt.get(tf);
      return bf || (bf = {
        ...ff,
        recipes: [Ut(tf)]
      }, yt.set(tf, bf)), bf
    }

    function ht(ff) {
      return !0 === ff.synth
    }
    const vt = (ff, tf, If, bf) => ({
        output: ff,
        outputAmount: tf,
        tier: If,
        inputs: bf.map((ff => {
          let [tf, If] = ff;
          return {
            item: tf,
            amount: If
          }
        }))
      }),
      Nt = Object.fromEntries([vt("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), vt("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), vt("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), vt("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), vt("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), vt("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), vt("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), vt("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), vt("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), vt("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), vt("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), vt("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), vt("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), vt("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), vt("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), vt("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), vt("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), vt("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), vt("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), vt("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), vt("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), vt("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), vt("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), vt("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), vt("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), vt("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), vt("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), vt("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), vt("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), vt("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((ff => [ff.output, ff]))),
      Gt = new Map;

    function Zt(ff, tf) {
      let If = lt[ff];
      if (tf.atomic && (If = function(ff) {
          const tf = Bt[ff.kind];
          if (!tf) return ff;
          let If = Pt.get(ff.kind);
          if (!If) {
            const bf = new Set(tf.map((ff => ff.input))),
              ef = ff.recipes.filter((ff => !bf.has(ff.input)));
            If = {
              ...ff,
              recipes: [...ef, ...tf]
            }, Pt.set(ff.kind, If)
          }
          return If
        }(If)), If.synth) return mt(If, tf.taught);
      if (tf.coupled && If.couplable) return Rt(If, tf.level);
      const bf = If.inputSlots && null !== tf.taught ? Nt[tf.taught] : void 0;
      if (!bf) return If;
      const ef = `${ff}|${bf.output}`;
      let Lf = Gt.get(ef);
      return Lf || (Lf = {
        ...If,
        bench: bf
      }, Gt.set(ef, Lf)), Lf
    }
    const xt = ["Diamond", "Moonstone"];

    function it(ff) {
      return new Set(ff.flatMap((ff => ff.bonus ? [ff.output, ff.bonus.item] : [ff.output])).filter((ff => !xt.includes(ff))))
    }
    const Mt = Object.values(lt).flatMap((ff => ff.recipes));
    it(Mt.filter((ff => !0 !== ff.nuclear))), it([...Mt.filter((ff => !0 === ff.nuclear)), ...Object.values(Bt).flat()]);

    function Wt(ff) {
      return null === ff.inputSlot && void 0 === ff.inputSlots && void 0 === ff.powerMade && void 0 === ff.fluidMade && !ff.treeCutter && void 0 === ff.table
    }

    function qt(ff) {
      return !0 === ff.treeCutter
    }
    const gt = ["Voltite Cell"];

    function pt(ff) {
      var tf, If;
      return null !== (tf = null === (If = ff.fuels) || void 0 === If ? void 0 : If.some((ff => gt.includes(ff)))) && void 0 !== tf && tf
    }
    const Ft = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(Zf.Sc.map((ff => [ff, 8e3]))),
        ...Object.fromEntries(Zf.fd.map((ff => [ff, 2e3]))),
        "Voltite Cell": 12e4
      },
      Ht = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      fI = {
        "Uranium Deposit": 4e3
      };

    function tI(ff) {
      var tf;
      return null !== (tf = Object.keys(Ht).find((tf => Ht[tf] === ff))) && void 0 !== tf ? tf : null
    }

    function II(ff) {
      return Jt.includes(ff)
    }

    function bI(ff) {
      return !0 !== ff.nuclear || Ef()
    }
    var eI = If(440);
    var LI = If(11918),
      nI = If(11854),
      EI = If(11925),
      aI = If(11912);
    const dI = "Reactor Controller",
      cI = "Reactor Port",
      sI = "Battery Cell",
      DI = ["fuel", "water", "waste"],
      zI = {
        fuel: cI,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      uI = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      XI = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      oI = "Reactor Frame",
      CI = "Reactor Glass",
      wI = {
        edge: [oI],
        cap: [CI, cI],
        wall: [CI, cI],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [dI]
      },
      UI = {
        edge: [sI],
        cap: [sI],
        wall: [sI],
        inside: [sI],
        ctrl: [sI]
      },
      JI = ["edge", "cap", "wall", "inside"],
      rI = ["Reactor Slag"];

    function TI(ff) {
      return rI.includes(OI(ff))
    }

    function OI(ff) {
      const tf = ff.indexOf("|");
      return tf < 0 ? ff : ff.slice(0, tf)
    }

    function kI(ff) {
      return OI(ff) === dI ? "reactor" : null
    }

    function KI(ff) {
      return OI(ff) !== cI ? null : ff.endsWith("|Water") ? "water" : ff.endsWith("|Waste") ? "waste" : "fuel"
    }

    function lI(ff) {
      const tf = KI(ff);
      return null === tf ? null : YI(zI[DI[(DI.indexOf(tf) + 1) % DI.length]], function(ff) {
        return ff.includes(BI)
      }(ff))
    }
    const BI = "|meta|rot1|Formed",
      QI = new Set([oI, CI, cI]);

    function YI(ff, tf) {
      var If;
      const bf = OI(ff);
      if (!QI.has(bf)) return ff;
      if (bf !== cI) return tf ? bf + BI : bf;
      const ef = null !== (If = KI(ff)) && void 0 !== If ? If : "fuel";
      return tf ? "fuel" === ef ? bf + BI : `${bf}${BI}|${"water"===ef?"Water":"Waste"}` : zI[ef]
    }

    function AI(ff, tf) {
      const If = gI(ff, tf);
      if ("Air" === If) return !1;
      const bf = "reactor" === ff ? wI : UI;
      return JI.some((ff => bf[ff].includes(If))) || "reactor" === ff && rI.includes(If)
    }

    function SI(ff) {
      return XI[ff]
    }

    function VI(ff) {
      var tf;
      return null !== (tf = uI[ff]) && void 0 !== tf ? tf : uI[1]
    }

    function jI(ff) {
      const [tf, , If] = VI(ff);
      return [If, 0, -tf]
    }

    function RI(ff, tf, If, bf, ef, Lf) {
      return {
        ctrl: [ff[0], ff[1], ff[2]],
        rot: uI[tf] ? tf : 1,
        w: If,
        h: bf,
        d: ef,
        cu: Lf[0],
        cv: Lf[1]
      }
    }

    function PI(ff, tf) {
      return "reactor" === ff ? [Math.floor((tf - 1) / 2), 0] : [0, 0]
    }

    function yI(ff, tf, If, bf, ef) {
      let Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ff.rot;
      if (If === ff.w && bf === ff.h && ef === ff.d && Lf === ff.rot) return ff;
      const [nf] = PI(tf, ff.w);
      if (ff.cu === nf && ff.cv <= 1) return RI(ff.ctrl, Lf, If, bf, ef, PI(tf, If));
      const Ef = (ff, tf) => Math.max(1, Math.min(tf, ff));
      return RI(ff.ctrl, Lf, If, bf, ef, [Ef(ff.cu, If - 2), 0 === ff.cv ? 0 : Ef(ff.cv, bf - 2)])
    }
    const mI = 11,
      hI = 2 * mI + 1;
    new Uint8Array(hI * hI * hI);

    function vI(ff) {
      return ff.w * ff.h * ff.d
    }

    function NI(ff) {
      const tf = jI(ff.rot);
      return [ff.ctrl[0] - tf[0] * ff.cu, ff.ctrl[1] - ff.cv, ff.ctrl[2] - tf[2] * ff.cu]
    }

    function GI(ff) {
      return ff.cv * ff.d * ff.w + ff.cu
    }

    function ZI(ff, tf) {
      const If = tf % ff.w,
        bf = Math.floor(tf / ff.w) % ff.d;
      return [If, Math.floor(tf / (ff.w * ff.d)), bf]
    }

    function xI(ff, tf) {
      const [If, bf, ef] = ZI(ff, tf), Lf = NI(ff), nf = VI(ff.rot), Ef = jI(ff.rot);
      return [Lf[0] + Ef[0] * If - nf[0] * ef, Lf[1] + bf, Lf[2] + Ef[2] * If - nf[2] * ef]
    }

    function iI(ff, tf) {
      const If = NI(ff),
        bf = VI(ff.rot),
        ef = jI(ff.rot),
        Lf = tf[0] - If[0],
        nf = tf[2] - If[2],
        Ef = Lf * ef[0] + nf * ef[2],
        af = -(Lf * bf[0] + nf * bf[2]),
        df = tf[1] - If[1];
      return Ef < 0 || Ef >= ff.w || df < 0 || df >= ff.h || af < 0 || af >= ff.d ? -1 : (df * ff.d + af) * ff.w + Ef
    }

    function MI(ff, tf) {
      if (tf === GI(ff)) return "ctrl";
      const [If, bf, ef] = ZI(ff, tf), Lf = 0 === bf || bf === ff.h - 1, nf = Number(0 === If || If === ff.w - 1) + Number(Lf) + Number(0 === ef || ef === ff.d - 1);
      return nf >= 2 ? "edge" : 1 === nf ? Lf ? "cap" : "wall" : "inside"
    }

    function WI(ff, tf) {
      const [If, bf, ef] = ZI(ff, tf);
      return 0 === If || If === ff.w - 1 || 0 === bf || bf === ff.h - 1 || 0 === ef || ef === ff.d - 1 ? -1 : ((bf - 1) * (ff.d - 2) + (ef - 1)) * (ff.w - 2) + (If - 1)
    }

    function qI(ff, tf) {
      const If = ff.w - 2,
        bf = ff.d - 2,
        ef = tf % If + 1,
        Lf = Math.floor(tf / If) % bf + 1;
      return ((Math.floor(tf / (If * bf)) + 1) * ff.d + Lf) * ff.w + ef
    }

    function gI(ff, tf) {
      const If = OI(tf);
      return "reactor" === ff && If === dI ? oI : If
    }

    function pI(ff, tf, If) {
      const bf = "ctrl" === tf ? OI(If) : gI(ff, If);
      return ("reactor" === ff ? wI : UI)[tf].includes(bf) ? "ok" : "Air" === bf ? "missing" : AI(ff, If) ? "wrong" : "blocked"
    }

    function FI(ff, tf) {
      return "battery" === ff ? sI : "inside" === tf ? null : function(ff, tf) {
        if ("inside" === tf || "ctrl" === tf || "battery" === ff) return null;
        return "edge" === tf ? oI : CI
      }(ff, tf)
    }
    const HI = {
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
      fb = "Collider",
      tb = "Laser",
      Ib = "Star Alloy",
      bb = "Glow Dust",
      eb = [fb, "_Collider Focus"];

    function Lb(ff) {
      return eb.indexOf(OI(ff))
    }

    function nb(ff) {
      return OI(ff) === tb
    }

    function Eb(ff) {
      return [
        [ff[0], ff[1], ff[2]],
        [ff[0], ff[1] + 1, ff[2]]
      ]
    }
    const ab = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function db(ff, tf, If) {
      const bf = ab[tf];
      return [ff[0] + bf[0] * If, ff[1], ff[2] + bf[2] * If]
    }

    function cb(ff, tf) {
      if (tf[1] !== ff[1]) return null;
      const If = tf[0] - ff[0],
        bf = tf[2] - ff[2];
      if (0 !== If === (0 !== bf)) return null;
      const ef = Math.abs(If + bf);
      if (ef > HI.LASER_D) return null;
      return {
        dir: bf < 0 ? 0 : If > 0 ? 1 : bf > 0 ? 2 : 3,
        Od: ef
      }
    }

    function sb(ff, tf, If) {
      const bf = tf => Math.abs(ff[0] - tf[0]) <= 1 && Math.abs(ff[1] - tf[1]) <= 1;
      return bf(tf) || bf(If)
    }

    function Db(ff, tf) {
      return function(ff, tf, If, bf) {
        return [0, 1, 2, 3].map((ef => {
          for (let Lf = 1; Lf <= HI.LASER_D; Lf++) {
            const nf = db(ff, ef, Lf);
            if (sb([nf[0], nf[2]], tf, If) || !bf(nf)) return !1
          }
          return !0
        }))
      }(Eb(ff)[1], tf.spawnXZ, tf.coreXZ, (ff => ff[1] >= LI.q && ff[1] < LI.q + LI.s && ff[0] >= tf.minXZ[0] && ff[0] <= tf.maxXZ[0] && ff[2] >= tf.minXZ[1] && ff[2] <= tf.maxXZ[1]))
    }
    const zb = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function ub(ff) {
      return Math.max(48 + 16 * ff, wf(ff).machineAllowance)
    }
    const Xb = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function ob(ff) {
      const tf = ff.split("|")[0];
      return Xb.includes(tf) ? "Solar Panel" : tf === EI.e ? "Fluid Pipe" : Lb(tf) >= 0 ? "Collider" : (If = tf, zb.includes(If) ? tf : null);
      var If
    }
    const Cb = "buildAFactory2Game:solarPanelDescription";
    const wb = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Ub(ff, tf) {
      var If;
      return null !== (If = wb.find((If => {
        var bf;
        return (null !== (bf = ff.level(If)) && void 0 !== bf ? bf : 0) >= tf
      }))) && void 0 !== If ? If : null
    }
    const Jb = "buildAFactory2Game:";
    let rb = null;
    const Tb = {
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
      Ob = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      kb = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Kb = {
        "Loot Chest": `${Jb}lookRuinChestName`
      };

    function lb(ff, tf) {
      var If, bf, ef;
      let Lf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tf;
      if ("Solar Panel" === ob(tf)) return {
        name: (0, Zf.Sd)(ff.displayName("Solar Panel")),
        detail: Cb,
        detailItem: null
      };
      const nf = tf.endsWith(" Ore"),
        af = (rb ??= new Set([...Object.keys((0, nI.h)()), ...Object.keys((0, EI.t)())].map((ff => ff.split("|")[0]))), rb).has(tf),
        df = nf || af ? null : function(ff) {
          var tf;
          return ff.endsWith(" Log") && !ff.startsWith("Barkless ") ? "lookLog" : ff.endsWith(" Sapling") ? "lookSapling" : ff.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (tf = Tb[ff]) && void 0 !== tf ? tf : null
        }(tf);
      if (!ff.isBlock(tf) || !nf && !af && null === df) return null;
      const sf = null !== (If = Kb[tf]) && void 0 !== If ? If : (0, Zf.Xb)(tf, null !== (bf = ff.displayName(Lf)) && void 0 !== bf ? bf : ff.displayName(tf));
      if (null !== df) return {
        name: sf,
        detail: `${Jb}${df}`,
        detailItem: null
      };
      const Df = null !== (ef = Ob[tf]) && void 0 !== ef ? ef : Ef() ? kb[tf] : void 0;
      if (af && void 0 !== Df) return {
        name: sf,
        detail: `${Jb}${Df}`,
        detailItem: null
      };
      const zf = Ht[tf];
      if (void 0 !== zf) return {
        name: sf,
        detail: `${Jb}lookDeposit`,
        detailItem: (0, Zf.Xb)(zf, ff.displayName(zf))
      };
      const uf = ff.harvestLevel(tf);
      if (nf && "rock" === ff.harvestType(tf) && 0 !== uf) {
        const tf = Ub(ff, null !== uf && void 0 !== uf ? uf : 0);
        if (tf === wb[0]) return {
          name: sf,
          detail: `${Jb}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== tf) return {
          name: sf,
          detail: `${Jb}lookPickaxe`,
          detailItem: (0, Zf.Xb)(tf, ff.displayName(tf))
        }
      }
      return {
        name: sf,
        detail: (0, Zf.Sd)(ff.description(tf)),
        detailItem: null
      }
    }

    function Bb(ff) {
      return ff < LI.q - 24
    }
    const Qb = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Yb = "Wrench",
      Ab = "Nova Wrench";

    function Sb(ff) {
      return ff === Yb || ff === Ab
    }
    const Vb = [...LI.I, "Belt Lift", "Belt Drop"];
    const jb = ["Belt Lift", "Belt Drop"],
      Rb = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function Pb(ff) {
      return ff.split("|")[0]
    }

    function yb(ff) {
      const tf = /\|rot(\d)/.exec(ff);
      return tf ? Number(tf[1]) : 1
    }

    function mb(ff) {
      return ff % 4 + 1
    }

    function hb(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === tf && "" === If ? ff : `${ff}|meta|rot${tf}${If}`
    }

    function vb(ff) {
      return Pb(ff) === LI.z ? (0, LI.P)(ff) ? "gateRight" : "gateLeft" : (0, LI.T)(ff)
    }

    function Nb(ff) {
      const tf = Pb(ff),
        If = yb(ff);
      if (LI.I.includes(tf)) return (0, LI.J)(tf, mb(If), null);
      if (tf === LI.j) return (0, LI.Z)(mb(If), (0, LI.S)(ff));
      if (tf === LI.A) {
        const bf = Rb[(0, LI.T)(ff)];
        return null === bf ? hb(tf, mb(If)) : hb(tf, If, LI.D[bf])
      }
      return tf === LI.z ? (0, LI.P)(ff) ? hb(tf, mb(If)) : hb(tf, If, LI.o) : aI.e.includes(tf) && !jb.includes(tf) || II(tf) ? hb(tf, mb(If)) : null
    }

    function Gb(ff) {
      return aI.e.includes(ff) || II(ff) || null !== ob(ff)
    }

    function Zb(ff) {
      return "Solar Panel" === ob(ff)
    }
    const xb = "buildAFactory2Game:",
      ib = {
        leftFront: `${xb}lookSplitDetail_leftFront`,
        frontRight: `${xb}lookSplitDetail_frontRight`,
        gateRight: `${xb}lookGateDetail_gateRight`
      };

    function Mb(ff, tf) {
      var If;
      let bf = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const ef = vb(ff),
        Lf = null === ef ? null : `${xb}${ef.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${ef}`,
        nf = null === ef ? null : null !== (If = ib[ef]) && void 0 !== If ? If : null;
      if (Sb(tf) && bf) {
        const If = Pb(ff);
        return tf === Ab && Ef() && function(ff) {
          return Vb.includes(Pb(ff))
        }(ff) ? {
          mode: Lf,
          detail: nf,
          next: `${xb}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Lf,
          detail: nf,
          next: Gb(If) && !Zb(If) ? `${xb}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const af = Sb(tf) ? Nb(ff) : null;
      if (null === af) return {
        mode: Lf,
        detail: nf,
        next: null,
        nextState: null
      };
      const df = vb(af);
      return null === df || yb(af) !== yb(ff) ? {
        mode: Lf,
        detail: nf,
        next: `${xb}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Lf,
        detail: nf,
        next: `${xb}lookWrenchNext`,
        nextState: `${xb}lookWrenchState_${df}`
      }
    }
    const Wb = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const qb = "Arc Caster",
      gb = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      pb = (Object.values(gb), "Jet Chestplate"),
      Fb = "Nova Jet Chestplate",
      Hb = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      fe = Object.values(Hb);

    function te(ff, tf, If) {
      return Math.min(function(ff) {
        return Ef() && Df(ff) >= 5 ? 20 : 10
      }(If), Math.floor(function(ff, tf) {
        return Math.max(0, ff) + (Ef() ? Math.max(0, tf) : 0)
      }(ff, tf) / 5))
    }

    function Ie(ff, tf, If) {
      const bf = te(tf, If, ff),
        ef = Df(ff),
        Lf = (ef >= 3 ? 55 : ef >= 1 ? 50 : ff >= 8 ? 45 : 30) + bf,
        nf = Math.max(100 + bf, 2 * Lf);
      return {
        arcDamage: Lf,
        arcPierce: ff >= 7 ? 2 : 1,
        arcChain: ff >= 10,
        barrierMax: (ef >= 4 ? 100 : ef >= 2 ? 90 : ff >= 9 ? 80 : ff >= 6 ? 60 : 40) + 5 * bf,
        barrierRegenPerS: ef >= 5 ? 20 : ff >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * bf,
        novaShieldRegenPerS: 32,
        bladeDamage: nf,
        bladePunch: Math.round(.5 * nf),
        forgeRank: bf
      }
    }
    const be = {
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
    var ee = If(40627),
      Le = If(3984),
      ne = If(3982),
      Ee = If(22),
      ae = If(1975),
      de = If(1293),
      ce = If.n(de);

    function se(ff) {
      return !0 === ff.field
    }
    const De = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function ze(ff) {
      return De.has(ff) ? `buildAFactory2Game:itemPlural_${(0,Zf.Md)(ff)}` : null
    }
    var ue = If(1379),
      Xe = If(1686),
      oe = If(2535),
      Ce = If(2373),
      we = If(1712),
      Ue = If(40619),
      Je = If(28),
      re = If(40617),
      Te = If(44205);
    const Oe = "baf2QuestView",
      ke = "baf2PlayerY",
      Ke = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class le {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = ff, this.view = {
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
      set(ff, tf) {
        var If, bf, ef, Lf, nf, Ef, af, df;
        const sf = JSON.stringify(ff.baf2QuestName) === JSON.stringify(this.view.name),
          Df = new Set(this.view.rows.filter((ff => ff.done)).map((ff => ff.id))),
          zf = new Set(this.view.rows.filter((ff => ff.justFinished)).map((ff => ff.id))),
          uf = ff.baf2QuestSide,
          Xf = null !== uf && !0 === ff.baf2QuestSideFocus;
        let of = !1, Cf = 0;
        const wf = ff.baf2QuestSteps.map((ff => {
            const tf = Re(ff, Ke.has(ff[0]) ? ff[0] : "" + Cf++),
              If = sf && tf.done && !Df.has(tf.id);
            return tf.justFinished = If || sf && tf.done && zf.has(tf.id), of ||= If, tf
          })),
          Uf = je(wf);
        Uf >= 0 && !Xf && (wf[Uf].current = !0);
        const Jf = !sf && null !== ff.baf2QuestName,
          rf = JSON.stringify(uf && [uf[0], uf[1]]),
          Tf = rf === JSON.stringify(null !== (If = null === (bf = this.view.side) || void 0 === bf ? void 0 : bf.name) && void 0 !== If ? If : null),
          Of = null !== uf && !this.sidesSeen.has(rf);
        Of && this.sidesSeen.add(rf), this.serverTutorial = null !== (ef = ff.baf2QuestTutorial) && void 0 !== ef ? ef : "on", (null !== (Lf = ff.baf2QuestTutorialSeq) && void 0 !== Lf ? Lf : 0) >= this.pickSeq && this.endPick();
        const kf = !sf || !Tf || ff.baf2QuestTier !== this.view.tier;
        this.view = {
          name: ff.baf2QuestName,
          rows: wf,
          reward: ff.baf2QuestReward,
          goal: ff.baf2QuestGoal,
          pulse: this.view.pulse + (of || Jf ? 1 : 0),
          itemNames: tf,
          side: uf && {
            name: [uf[0], uf[1]],
            row: {
              ...Re(uf[2], "side"),
              current: Xf
            },
            goal: null !== (nf = uf[3]) && void 0 !== nf ? nf : null
          },
          sideCameUpAt: Of ? Date.now() : this.view.sideCameUpAt,
          tier: ff.baf2QuestTier,
          core: ff.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Ef = ff.baf2QuestAlso) && void 0 !== Ef ? Ef : [],
          depth: null !== (af = ff.baf2QuestDepth) && void 0 !== af ? af : null,
          tutorial: null !== (df = this.pickedTutorial) && void 0 !== df ? df : this.serverTutorial,
          tutorialKnown: !0
        }, this.Os(), of && this.scheduleClear(), kf && this.requestBook()
      }
      setTutorial(ff) {
        return this.endPick(), this.pickedTutorial = ff, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Os()
        }), Te.e), this.view = {
          ...this.view,
          tutorial: ff
        }, this.Os(), this.pickSeq
      }
      onPlayerY(ff) {
        const tf = Math.floor(ff);
        tf !== this.playerY && (this.playerY = tf, this.view.depth && Je.f.Os(ke, tf))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(ff) {
        this.view = {
          ...this.view,
          chapters: ff.baf2BookChapters
        }, this.Os()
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
            rows: this.view.rows.map((ff => ff.justFinished ? {
              ...ff,
              justFinished: !1
            } : ff))
          }, this.Os()
        }), 2400)
      }
      Os() {
        Je.f.Os(Oe, this.view, !0)
      }
    }

    function Be(ff, tf) {
      return ff.sideCameUpAt > 0 && tf - ff.sideCameUpAt < 2400
    }

    function Qe(ff) {
      return (null === ff.name || Ye(ff)) && null === ff.side && null !== ff.chapters
    }

    function Ye(ff) {
      var tf;
      return "quest_forgeOngoing" === (null === (tf = ff.name) || void 0 === tf ? void 0 : tf[0])
    }

    function Ae(ff) {
      return ff.filter((ff => !Ke.has(ff.key)))
    }

    function Se(ff) {
      return ff.key.startsWith("stepCraft")
    }

    function Ve(ff, tf) {
      const If = new Set,
        bf = ff.side ? [...ff.rows, ff.side.row] : ff.rows;
      for (const Lf of bf)
        if (!Lf.done) {
          !Lf.item || tf && !Se(Lf) || If.add(Lf.item);
          for (const [ff, tf, bf] of null !== (ef = Lf.chips) && void 0 !== ef ? ef : []) {
            var ef;
            tf < bf && If.add(ff)
          }
        } return If
    }

    function je(ff) {
      const tf = ff.findIndex((ff => !ff.done && !ff.away));
      return tf >= 0 ? tf : ff.findIndex((ff => !ff.done))
    }

    function Re(ff, tf) {
      let [If, bf, ef, Lf, nf, Ef, af, df, sf, Df] = ff;
      return {
        id: tf,
        key: If,
        params: bf,
        item: ef,
        amount: Lf,
        total: nf,
        done: Ef,
        chips: null !== af && void 0 !== af ? af : null,
        current: !1,
        away: !0 === df,
        madeFor: null !== sf && void 0 !== sf ? sf : [],
        also: null !== Df && void 0 !== Df ? Df : [],
        justFinished: !1
      }
    }
    const Pe = "baf2QuestItems",
      ye = new Set;
    let me = new Set,
      he = null;

    function ve(ff) {
      const tf = Af(ff.tutorial),
        If = tf ? Ve(ff, !0) : ye;
      "inventory" === Ee.c.get("openInGameMenuName") ? (he = null, (0, re.r)(If)) : he = If;
      const bf = tf ? Ve(ff, !1) : ye;
      (0, Ue.e)(bf, me) || (me = bf, Je.f.Os(Pe, me))
    }

    function Ne() {
      return (0, we.e)(Pe, (() => me))
    }
    var Ge = If(64277);
    const Ze = [{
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

    function xe(ff, tf) {
      return [`Deposit Seed (${ff})`, {
        item: Ht[`${ff} Deposit`],
        amount: tf
      }]
    }
    const ie = Object.fromEntries([xe("Coal", 8), xe("Iron", 8), xe("Copper", 8), xe("Gold", 6), xe("Voltite", 4), xe("Uranium", 4)]),
      Me = "Relay Coil",
      We = new Map;

    function qe(ff) {
      let tf = We.get(ff);
      if (!tf) {
        const If = Math.max(1, ff);
        tf = Ze.filter((ff => {
          var tf;
          return If >= ff.fromTier && If <= (null !== (tf = ff.untilTier) && void 0 !== tf ? tf : 1 / 0)
        })).map((ff => ff.later && If >= ff.later.tier ? {
          ...ff,
          weight: ff.later.weight
        } : ff)), We.set(ff, tf)
      }
      return tf
    }

    function ge(ff) {
      return qe(ff).some((ff => {
        let {
          item: tf
        } = ff;
        return tf === Me
      }))
    }

    function pe(ff) {
      return ff.startsWith("Deposit Seed (")
    }

    function Fe(ff, tf) {
      const If = qe(ff);
      return tf ? If.filter((ff => tf(ff.item))) : If
    }

    function He(ff) {
      return ff.reduce(((ff, tf) => ff + tf.weight), 0)
    }

    function fL(ff, tf) {
      const If = Fe(ff, tf),
        bf = He(If);
      return If.map((ff => ({
        find: ff,
        chance: ff.weight / bf
      })))
    }
    const tL = 6e4,
      IL = new Intl.NumberFormat("en-US");

    function bL(ff, tf) {
      const If = ff >= 10 ? Math.round(ff) : Math.round(10 * ff) / 10;
      return 0 === If ? "0" : `${tf}${IL.format(If)}`
    }

    function eL(ff) {
      return ff < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? IL.format(ff) : ff < 1e6 ? `${ff<1e5?Math.floor(ff/100)/10:Math.floor(ff/1e3)}k` : Math.floor(ff / 1e5) / 10 + "M"
    }

    function LL(ff) {
      return ff < 0 ? "\u2212" + -ff : String(ff)
    }

    function nL(ff, tf) {
      const If = Math.max(1, Math.round(tf));
      if (If < 60) return ff("buildAFactory2Game:durationSeconds", {
        seconds: String(If)
      });
      const bf = Math.round(If / 60);
      if (bf < 60) return ff("buildAFactory2Game:durationMinutes", {
        minutes: String(bf)
      });
      const ef = String(Math.floor(bf / 60));
      return bf % 60 === 0 ? ff("buildAFactory2Game:durationWholeHours", {
        hours: ef
      }) : ff("buildAFactory2Game:durationHours", {
        hours: ef,
        minutes: String(bf % 60)
      })
    }
    var EL = If(64285),
      aL = If(1474);

    function dL(ff, tf) {
      return null !== ff && ff > tf + 1
    }

    function cL(ff) {
      const tf = 100 * ff;
      return String(tf <= 0 || tf >= 1 ? Math.round(tf) : Math.max(.1, Math.round(10 * tf) / 10))
    }

    function sL(ff) {
      let {
        item: tf,
        amount: If
      } = ff;
      return (0, aL.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, aL.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, aL.jsx)(oe.c, {
            itemName: tf,
            amount: 0
          })
        }), If > 1 && (0, aL.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", If]
        })]
      })
    }

    function DL(ff) {
      let {
        label: tf,
        names: If
      } = ff;
      const [ef, Lf] = (0, bf.useState)(!1), nf = If.join(" / ");
      return (0, aL.jsxs)(aL.Fragment, {
        children: [(0, aL.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: nf,
          "aria-expanded": ef,
          onClick: () => {
            Lf(!ef)
          },
          children: tf
        }), ef && (0, aL.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: nf
        })]
      })
    }

    function zL(ff) {
      let {
        tier: tf
      } = ff;
      const {
        t: If
      } = (0, ue.B)(), {
        key: bf,
        params: ef
      } = uf(tf, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Lf = If(`buildAFactory2Game:${bf}`, ef);
      return (0, aL.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, aL.jsx)(Xe.b, {
          name: "lock"
        }), Lf]
      })
    }
    const uL = (0, bf.createContext)(null);

    function XL() {
      const {
        t: ff
      } = (0, ue.B)(), tf = (0, bf.useContext)(uL);
      return (0, bf.useEffect)((() => null === tf || void 0 === tf ? void 0 : tf()), [tf]), (0, aL.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: ff("buildAFactory2Game:recipeForQuest"),
        "aria-label": ff("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function oL(ff) {
      let {
        title: tf,
        count: If,
        children: ef,
        startOpen: Lf = !0
      } = ff;
      const {
        t: nf
      } = (0, ue.B)(), [Ef, af] = (0, bf.useState)((() => Lf && !(0, EL.d)())), [df, sf] = (0, bf.useState)(0), Df = (0, bf.useCallback)((() => (sf((ff => ff + 1)), () => {
        sf((ff => ff - 1))
      })), []);
      return (0, aL.jsxs)("div", {
        className: ce()("Baf2Recipes", {
          Open: Ef
        }),
        children: [(0, aL.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            af(!Ef)
          },
          "aria-expanded": Ef,
          children: [nf("buildAFactory2Game:recipesToggle", {
            title: tf,
            count: String(If)
          }), (0, aL.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Ef ? "\u25be" : "\u25b8"
          })]
        }), Ef && (0, aL.jsxs)(uL.Provider, {
          value: Df,
          children: [(0, aL.jsx)("ul", {
            className: "Baf2RecipeList",
            children: ef
          }), df > 0 && (0, aL.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, aL.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), nf("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const CL = "buildAFactory2Game:",
      wL = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const UL = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      JL = {
        "Uranium Grit": Lf,
        "Raw Uranium": Lf
      };

    function rL(ff) {
      var tf;
      return null !== (tf = JL[ff]) && void 0 !== tf ? tf : Math.max(Lt(ff), UL[ff] ? Lt(UL[ff]) : 1, function(ff) {
        const tf = ef.findIndex((tf => tf.cost.some((tf => tf.item === ff))));
        return tf > Lf ? tf : 1
      }(ff))
    }

    function TL(ff, tf) {
      return OL(tf) ? rL(tf) : function(ff) {
        if (wL.has(ff)) return 1;
        const tf = ef.findIndex((tf => tf.newDeposits.some((tf => {
          let {
            block: If
          } = tf;
          return If === ff
        }))));
        return tf < 0 ? 1 : tf + 1
      }(ff)
    }

    function OL(ff) {
      return ff in JL || Df(rL(ff)) > 0
    }

    function kL(ff, tf) {
      return Zt(ff, {
        coupled: !1,
        taught: null,
        atomic: Ef() && tf >= 11
      }).recipes
    }

    function KL(ff, tf) {
      const If = zf(ff, tf, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Df(ff) > 0);
      return "open" === If || "locked" === If
    }

    function lL(ff, tf) {
      return ff.map(((ff, If) => ({
        value: ff,
        idx: If,
        tier: tf(ff)
      }))).sort(((ff, tf) => ff.tier - tf.tier || ff.idx - tf.idx)).map((ff => {
        let {
          value: tf
        } = ff;
        return tf
      }))
    }

    function BL(ff, tf, If) {
      const bf = zf(ff, tf);
      if ("hidden" === bf || "open" === bf) return null;
      if ("teaser" === bf) return {
        tag: {
          translationKey: `${CL}${If?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${CL}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const ef = uf(ff, {
          tier: If ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Lf = uf(ff, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${CL}${ef.key}`,
          params: ef.params
        },
        reason: {
          translationKey: `${CL}${Lf.key}`,
          params: Lf.params
        }
      }
    }

    function QL(ff) {
      return !pe(ff)
    }

    function YL(ff) {
      let {
        seconds: tf
      } = ff;
      const {
        t: If
      } = (0, ue.B)();
      return (0, aL.jsx)(oL, {
        title: If("buildAFactory2Game:recipesCuts", {
          seconds: tf
        }),
        count: 1,
        children: (0, aL.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, aL.jsx)(sL, {
            item: "Maple Sapling",
            amount: 1
          }), (0, aL.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, aL.jsx)(sL, {
            item: "Maple Log",
            amount: 1
          }), (0, aL.jsx)("span", {
            className: "Baf2RecipeName",
            children: If("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function AL(ff) {
      let {
        fertilised: tf
      } = ff;
      const {
        t: If
      } = (0, ue.B)();
      return (0, aL.jsxs)(oL, {
        title: If("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, aL.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, aL.jsx)(sL, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, aL.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, aL.jsx)(sL, {
            item: "Wheat",
            amount: 1
          }), (0, aL.jsx)(sL, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, aL.jsx)("span", {
            className: "Baf2RecipeName",
            children: If("buildAFactory2Game:recipeField")
          })]
        }), (0, aL.jsxs)("li", {
          className: ce()("Baf2Recipe", {
            InUse: tf
          }),
          children: [(0, aL.jsx)(sL, {
            item: "Fertiliser",
            amount: 1
          }), (0, aL.jsx)("span", {
            className: "Baf2RecipeName",
            children: If("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function SL(ff) {
      let {
        tier: tf,
        seconds: If
      } = ff;
      const {
        t: bf
      } = (0, ue.B)(), ef = function(ff) {
        return ff >= 5 ? ot : Xt
      }(tf);
      return (0, aL.jsx)(oL, {
        title: bf("buildAFactory2Game:recipesBringsUp", {
          seconds: If
        }),
        count: ef.length,
        children: ef.map((ff => {
          let {
            item: tf,
            chance: If
          } = ff;
          return (0, aL.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, aL.jsx)(sL, {
              item: tf,
              amount: 1
            }), (0, aL.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ge.e)(bf, tf)
            }), (0, aL.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: bf("buildAFactory2Game:recipeChance", {
                percent: cL(If)
              })
            })]
          }, tf)
        }))
      })
    }

    function VL(ff) {
      let {
        tier: tf,
        seconds: If,
        noSeeds: bf
      } = ff;
      const {
        t: ef
      } = (0, ue.B)(), Lf = Ne(), nf = fL(tf, bf ? QL : void 0), Ef = bf && fL(tf).length > nf.length, af = ge(tf);
      return (0, aL.jsxs)(oL, {
        title: ef("buildAFactory2Game:recipesRecycles", {
          seconds: If
        }),
        count: nf.length,
        children: [nf.map((ff => {
          let {
            find: tf,
            chance: If
          } = ff;
          return (0, aL.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Lf.has(tf.item) && (0, aL.jsx)(XL, {}), (0, aL.jsx)(sL, {
              item: tf.item,
              amount: tf.amount
            }), (0, aL.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ge.e)(ef, tf.item)
            }), (0, aL.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: ef("buildAFactory2Game:recipeChance", {
                percent: cL(If)
              })
            })]
          }, tf.item)
        })), Ef && (0, aL.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, aL.jsx)("span", {
            className: "Baf2RecipeName",
            children: ef("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), af && (0, aL.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, aL.jsx)("span", {
            className: "Baf2RecipeName",
            children: ef("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function jL(ff) {
      let {
        tier: tf,
        seconds: If
      } = ff;
      const {
        t: bf
      } = (0, ue.B)(), ef = Object.entries(ie).filter((ff => {
        let [, {
          item: If
        }] = ff;
        return KL(rL(If), tf, OL(If))
      }));
      return (0, aL.jsx)(oL, {
        title: bf("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: If
        }),
        count: ef.length,
        children: ef.map((ff => {
          let [tf, {
            item: If,
            amount: ef
          }] = ff;
          return (0, aL.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, aL.jsx)(sL, {
              item: tf,
              amount: 1
            }), (0, aL.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, aL.jsx)(sL, {
              item: If,
              amount: ef
            }), (0, aL.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ge.e)(bf, If)
            })]
          }, tf)
        }))
      })
    }

    function RL(ff) {
      let {
        tier: tf,
        seconds: If
      } = ff;
      const {
        t: bf
      } = (0, ue.B)(), ef = Ne(), Lf = lL(Object.entries(Ht).filter((ff => {
        let [If, bf] = ff;
        return KL(TL(If, bf), tf, OL(bf))
      })), (ff => {
        let [tf, If] = ff;
        return TL(tf, If)
      }));
      return (0, aL.jsx)(oL, {
        title: bf("buildAFactory2Game:recipesDigs", {
          seconds: If
        }),
        count: Lf.length,
        children: Lf.map((ff => {
          let [If, Lf] = ff;
          const nf = TL(If, Lf),
            Ef = nf > tf ? nf : null,
            af = fI[If],
            df = null === Ef && ef.has(Lf);
          return (0, aL.jsxs)("li", {
            className: ce()("Baf2Recipe", {
              Locked: null !== Ef,
              Far: dL(Ef, tf)
            }),
            children: [df && (0, aL.jsx)(XL, {}), (0, aL.jsx)(sL, {
              item: If,
              amount: 1
            }), (0, aL.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, aL.jsx)(sL, {
              item: Lf,
              amount: 1
            }), (0, aL.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ge.e)(bf, Lf)
            }), void 0 !== af && (0, aL.jsx)("span", {
              className: "Baf2RecipeMore",
              children: bf("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / af)
              })
            }), null !== Ef && (0, aL.jsx)(zL, {
              tier: Ef
            })]
          }, If)
        }))
      })
    }

    function PL(ff) {
      var tf;
      let {
        def: If,
        seconds: bf
      } = ff;
      const {
        t: ef
      } = (0, ue.B)();
      return (0, aL.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, aL.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (tf = If.fuels) && void 0 !== tf ? tf : []).map((ff => (0, aL.jsx)(sL, {
            item: ff,
            amount: 1
          }, ff))), (0, aL.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, aL.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, aL.jsx)(Xe.b, {
              name: "bolt"
            }), ef("buildAFactory2Game:recipePower", {
              power: nt(If.powerMade),
              seconds: bf
            })]
          })]
        })
      })
    }

    function yL(ff) {
      let {
        def: tf
      } = ff;
      const {
        t: If
      } = (0, ue.B)();
      return (0, aL.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, aL.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, aL.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, aL.jsx)(Xe.b, {
              name: "bolt"
            }), If("buildAFactory2Game:recipeMixer", {
              cryo: bL((0, Et.y)(tf, tf.cryoMade), "")
            })]
          })
        })
      })
    }

    function mL(ff) {
      let {
        def: tf
      } = ff;
      const {
        t: If
      } = (0, ue.B)();
      return (0, aL.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, aL.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, aL.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, aL.jsx)(Xe.b, {
              name: "bolt"
            }), If("buildAFactory2Game:recipeCondenser", {
              power: bL((0, Et.y)(tf, tf.powerPerOp), ""),
              water: bL((0, Et.y)(tf, tf.fluidMade), "")
            })]
          })
        })
      })
    }

    function hL(ff) {
      let {
        kind: tf,
        def: If,
        input: bf,
        tier: ef,
        noSeeds: Lf = !1
      } = ff;
      const nf = String(If.opMs / 1e3);
      return qt(If) ? (0, aL.jsx)(YL, {
        seconds: nf
      }) : If.field ? (0, aL.jsx)(AL, {
        fertilised: null !== bf
      }) : If.table ? (0, aL.jsx)(SL, {
        tier: ef,
        seconds: nf
      }) : If.recycles ? (0, aL.jsxs)(aL.Fragment, {
        children: [(0, aL.jsx)(VL, {
          tier: ef,
          seconds: nf,
          noSeeds: Lf
        }), (0, aL.jsx)(jL, {
          tier: ef,
          seconds: nf
        })]
      }) : Wt(If) ? (0, aL.jsx)(RL, {
        tier: ef,
        seconds: nf
      }) : void 0 !== If.fluidMade ? (0, aL.jsx)(mL, {
        def: If
      }) : void 0 !== If.cryoMade ? (0, aL.jsx)(yL, {
        def: If
      }) : void 0 !== If.powerMade ? (0, aL.jsx)(PL, {
        def: If,
        seconds: nf
      }) : (0, aL.jsx)(vL, {
        kind: tf,
        input: bf,
        tier: ef,
        seconds: nf
      })
    }

    function vL(ff) {
      let {
        kind: tf,
        input: If,
        tier: bf,
        seconds: ef
      } = ff;
      const {
        t: Lf
      } = (0, ue.B)(), nf = Ne(), Ef = lL(function(ff) {
        const tf = new Map;
        for (const ef of ff) {
          var If, bf;
          const ff = [ef.output, ef.outputAmount, ef.inputAmount, null === (If = ef.bonus) || void 0 === If ? void 0 : If.item, null === (bf = ef.bonus) || void 0 === bf ? void 0 : bf.chance].join("|"),
            Lf = tf.get(ff);
          Lf ? Lf.inputs.push(ef.input) : tf.set(ff, {
            inputs: [ef.input],
            inputAmount: ef.inputAmount,
            output: ef.output,
            outputAmount: ef.outputAmount,
            bonus: ef.bonus
          })
        }
        return [...tf.values()]
      }(kL(tf, bf).filter(bI)), (ff => rL(ff.output))).filter((ff => KL(rL(ff.output), bf, OL(ff.output))));
      return (0, aL.jsx)(oL, {
        title: Lf("buildAFactory2Game:recipesEach", {
          seconds: ef
        }),
        count: Ef.length,
        children: Ef.map((ff => {
          const tf = null !== If && ff.inputs.includes(If),
            ef = ff.inputs.length > 3 ? [tf ? If : ff.inputs[0]] : ff.inputs,
            Ef = rL(ff.output) > bf ? rL(ff.output) : null,
            af = null === Ef && nf.has(ff.output);
          return (0, aL.jsxs)("li", {
            className: ce()("Baf2Recipe", {
              InUse: tf,
              Locked: null !== Ef,
              Far: dL(Ef, bf)
            }),
            children: [af && (0, aL.jsx)(XL, {}), ef.map(((tf, If) => (0, aL.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [If > 0 && (0, aL.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, aL.jsx)(sL, {
                item: tf,
                amount: ff.inputAmount
              })]
            }, tf))), ef.length < ff.inputs.length && (0, aL.jsx)(DL, {
              label: Lf("buildAFactory2Game:recipeMore", {
                count: String(ff.inputs.length - ef.length)
              }),
              names: ff.inputs.filter((ff => !ef.includes(ff))).map((ff => (0, Ge.e)(Lf, ff)))
            }), (0, aL.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, aL.jsx)(sL, {
              item: ff.output,
              amount: ff.outputAmount
            }), (0, aL.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ge.e)(Lf, ff.output)
            }), ff.bonus && (0, aL.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Lf("buildAFactory2Game:recipeBonus", {
                percent: cL(ff.bonus.chance)
              }), (0, aL.jsx)(sL, {
                item: ff.bonus.item,
                amount: 1
              })]
            }), null !== Ef && (0, aL.jsx)(zL, {
              tier: Ef
            })]
          }, `${ff.output}|${ff.inputs[0]}`)
        }))
      })
    }

    function NL(ff) {
      let {
        taught: tf,
        tier: If
      } = ff;
      const {
        t: bf
      } = (0, ue.B)(), ef = Ne(), Lf = lL(Object.values(Nt), (ff => ff.tier)).filter((ff => KL(ff.tier, If)));
      return (0, aL.jsx)(oL, {
        title: bf("buildAFactory2Game:benchCanMake"),
        count: Lf.length,
        startOpen: !1,
        children: Lf.map((ff => {
          const Lf = ff.tier > If,
            nf = !Lf && ef.has(ff.output);
          return (0, aL.jsxs)("li", {
            className: ce()("Baf2Recipe", {
              InUse: ff.output === tf,
              Locked: Lf,
              Far: dL(Lf ? ff.tier : null, If)
            }),
            children: [nf && (0, aL.jsx)(XL, {}), (0, aL.jsx)(sL, {
              item: ff.output,
              amount: ff.outputAmount
            }), (0, aL.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ge.e)(bf, ff.output)
            }), (0, aL.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), ff.inputs.map((ff => (0, aL.jsx)(sL, {
              item: ff.item,
              amount: ff.amount
            }, ff.item))), Lf && (0, aL.jsx)(zL, {
              tier: ff.tier
            })]
          }, ff.output)
        }))
      })
    }
    var GL, ZL, xL, iL, ML;
    const WL = lt.Generator,
      qL = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      gL = 1e3 * (null !== (GL = WL.powerMade) && void 0 !== GL ? GL : 0) / WL.opMs,
      pL = Math.min(...(null !== (ZL = WL.fuels) && void 0 !== ZL ? ZL : []).map((ff => Ft[ff]))) / 1e3,
      FL = lt["Volt Engine"],
      HL = 1e3 * (null !== (xL = FL.powerMade) && void 0 !== xL ? xL : 0) / FL.opMs,
      fn = Ft[null !== (iL = null === (ML = FL.fuels) || void 0 === ML ? void 0 : ML[0]) && void 0 !== iL ? iL : ""] / 1e3;

    function tn(ff) {
      let {
        item: tf,
        label: If,
        value: bf,
        note: ef,
        dim: Lf
      } = ff;
      return (0, aL.jsxs)("li", {
        className: ce()("Baf2PowerRow", {
          Dim: Lf
        }),
        children: [(0, aL.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, aL.jsx)(oe.c, {
            itemName: tf,
            amount: 0
          })
        }), (0, aL.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, aL.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: If
          }), ef && (0, aL.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: ef
          })]
        }), (0, aL.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: bf
        })]
      })
    }

    function In(ff, tf, If, bf) {
      var ef;
      const Lf = void 0 === bf ? lt[ff] : function(ff, tf) {
          if (null === tf) return ff;
          let If = It.get(tf);
          return If || (If = {
            ...ff,
            powerPerOp: tt(ff, tf),
            farmMob: tf
          }, It.set(tf, If)), If
        }(lt[ff], bf),
        nf = tf && Lf.couplable ? Rt(Lf, If) : Lf;
      return 1e3 * (null !== (ef = nf.powerPerOp) && void 0 !== ef ? ef : 0) / nf.opMs
    }

    function bn(ff) {
      var tf, If, bf, ef, Lf, nf, Ef, af;
      let {
        message: df
      } = ff;
      const {
        t: sf
      } = (0, ue.B)(), Df = (ff, tf) => sf("buildAFactory2Game:powerPerSecond", {
        rate: bL(ff, tf)
      }), [zf, uf] = df.baf2PowerGenerators, Xf = df.baf2PowerGeneratorFuel, of = df.baf2PowerSunPanels, Cf = null !== (tf = df.baf2PowerSunShare) && void 0 !== tf ? tf : 1, wf = df.baf2PowerVaults, Uf = df.baf2PowerUsers, [Jf, rf] = null !== (If = df.baf2PowerEngines) && void 0 !== If ? If : [0, 0], Tf = null !== (bf = df.baf2PowerEngineCells) && void 0 !== bf ? bf : 0, Of = null !== (ef = df.baf2PowerPads) && void 0 !== ef ? ef : 0, kf = null !== (Lf = df.baf2PowerCharge) && void 0 !== Lf ? Lf : 0, [Kf, lf] = null !== (nf = df.baf2PowerReactors) && void 0 !== nf ? nf : [0, 0], [Bf, Qf] = null !== (Ef = df.baf2PowerBatteries) && void 0 !== Ef ? Ef : [0, 0];
      let Yf = sf("buildAFactory2Game:powerEngineCells", {
        amount: String(Tf)
      });
      Tf > 0 && rf > 0 && (Yf = sf("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(Tf),
        time: nL(sf, Tf * fn / rf)
      }));
      let Af = sf("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Xf)
      });
      Xf > 0 && uf > 0 && (Af = sf("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Xf),
        time: nL(sf, Xf * pL / uf)
      }));
      const Sf = zf + Jf + of + Kf;
      return (0, aL.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, aL.jsxs)("section", {
          children: [(0, aL.jsxs)("h3", {
            children: [sf("buildAFactory2Game:powerMaking"), (0, aL.jsx)("span", {
              children: Df(df.baf2PowerMadePerS, "+")
            })]
          }), (0, aL.jsxs)("ul", {
            children: [0 === Sf && (0, aL.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: sf("buildAFactory2Game:powerNoMakers")
            }), zf > 0 && (0, aL.jsx)(tn, {
              item: "Generator",
              label: `${(0,Ge.e)(sf,"Generator")} \xd7${zf}`,
              note: `${sf("buildAFactory2Game:powerRunning",{amount:String(uf)})} \xb7 ${Af}`,
              value: Df(uf * gL, "+"),
              dim: 0 === uf
            }), Jf > 0 && (0, aL.jsx)(tn, {
              item: "Volt Engine",
              label: `${(0,Ge.e)(sf,"Volt Engine")} \xd7${Jf}`,
              note: `${sf("buildAFactory2Game:powerRunning",{amount:String(rf)})} \xb7 ${Yf}`,
              value: Df(rf * HL, "+"),
              dim: 0 === rf
            }), of > 0 && (0, aL.jsx)(tn, {
              item: "Solar Panel",
              label: `${(0,Ge.e)(sf,"Solar Panel")} \xd7${of}`,
              note: sf(Cf < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: Df(4 * of * Cf, "+")
            }), Kf > 0 && (0, aL.jsx)(tn, {
              item: "Reactor Frame",
              label: `${sf("buildAFactory2Game:powerReactors")} \xd7${Kf}`,
              note: sf("buildAFactory2Game:powerRunning", {
                amount: String(lf)
              }),
              value: Df(null !== (af = df.baf2PowerReactorPerS) && void 0 !== af ? af : 0, "+"),
              dim: 0 === lf
            })]
          })]
        }), (0, aL.jsxs)("section", {
          children: [(0, aL.jsxs)("h3", {
            children: [sf("buildAFactory2Game:powerStorage"), (0, aL.jsx)("span", {
              children: nt(df.baf2PowerCap)
            })]
          }), (wf > 0 || Bf > 0) && (0, aL.jsxs)("ul", {
            children: [wf > 0 && (0, aL.jsx)(tn, {
              item: "Charge Vault",
              label: `${(0,Ge.e)(sf,"Charge Vault")} \xd7${wf}`,
              value: `+${nt(8e3*wf)}`
            }), Bf > 0 && (0, aL.jsx)(tn, {
              item: "Battery Cell",
              label: `${sf("buildAFactory2Game:powerBatteries")} \xd7${Bf}`,
              value: `+${nt(Qf)}`
            })]
          })]
        }), (0, aL.jsxs)("section", {
          children: [(0, aL.jsxs)("h3", {
            children: [sf("buildAFactory2Game:powerUsing"), (0, aL.jsx)("span", {
              children: Df(df.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, aL.jsxs)("ul", {
            children: [0 === Uf.length && 0 === Of && 0 === kf && (0, aL.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: sf("buildAFactory2Game:powerNoUsers")
            }), Uf.map((ff => {
              let [tf, If, bf, ef, Lf = 1, nf] = ff, Ef = If ? sf(qL[Lf - 1], {
                name: (0, Ge.e)(sf, tf)
              }) : (0, Ge.e)(sf, tf);
              return void 0 !== nf && (Ef = sf("buildAFactory2Game:powerFarmName", {
                name: Ef,
                mob: sf(Ff(nf))
              })), (0, aL.jsx)(tn, {
                item: tf,
                label: `${Ef} \xd7${bf}`,
                note: sf("buildAFactory2Game:powerRunning", {
                  amount: String(ef)
                }),
                value: ef > 0 ? Df(ef * In(tf, If, Lf, nf), "\u2212") : sf("buildAFactory2Game:powerIdle"),
                dim: 0 === ef
              }, `${tf}|${If}|${Lf}|${nf}`)
            })), Of > 0 && (0, aL.jsx)(tn, {
              item: "Charging Pad",
              label: `${(0,Ge.e)(sf,"Charging Pad")} \xd7${Of}`,
              value: sf("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), kf > 0 && (0, aL.jsx)(tn, {
              item: "Homestead Core",
              label: sf("buildAFactory2Game:powerCharge"),
              value: Df(kf, "\u2212")
            }), df.baf2PowerStarved > 0 && (0, aL.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, aL.jsx)(Xe.b, {
                name: "triangle-exclamation"
              }), sf("buildAFactory2Game:powerStarved", {
                amount: String(df.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var en = If(6271),
      Ln = If(1768),
      nn = If(40070);
    class En extends nn.d {}

    function an(ff, tf) {
      const If = () => {
          const If = ff.get();
          if (!If || !tf) return If;
          const [bf, ef, Lf] = If.baf2PowerAt;
          return bf === tf[0] && ef === tf[1] && Lf === tf[2] ? If : null
        },
        [ef, Lf] = (0, bf.useState)(If);
      return (0, bf.useEffect)((() => (Lf(If()), ff.subscribe((() => {
        Lf(If())
      })))), [ff, ...null !== tf && void 0 !== tf ? tf : []]), ef
    }

    function dn(ff) {
      return {
        stored: ff.baf2PowerStored,
        cap: ff.baf2PowerCap,
        madePerS: ff.baf2PowerMadePerS,
        usedPerS: ff.baf2PowerUsedPerS
      }
    }

    function cn(ff) {
      let {
        stored: tf,
        cap: If
      } = ff;
      return (0, aL.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, aL.jsx)("div", {
          style: {
            width: `${Math.min(100,100*tf/Math.max(1,If))}%`
          }
        })
      })
    }

    function sn(ff) {
      let {
        figures: tf,
        labelled: If = !1
      } = ff;
      const {
        t: bf
      } = (0, ue.B)(), ef = tf.madePerS - tf.usedPerS, {
        text: Lf,
        draining: nf
      } = function(ff, tf) {
        let {
          stored: If,
          cap: bf,
          madePerS: ef,
          usedPerS: Lf
        } = tf;
        const nf = ef - Lf;
        return If >= bf ? {
          text: ff("buildAFactory2Game:powerFull"),
          draining: !1
        } : nf > .05 ? {
          text: ff("buildAFactory2Game:powerFullIn", {
            time: nL(ff, (bf - If) / nf)
          }),
          draining: !1
        } : nf < -.05 ? {
          text: ff("buildAFactory2Game:powerEmptyIn", {
            time: nL(ff, If / -nf)
          }),
          draining: !0
        } : {
          text: ff("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(bf, tf);
      return (0, aL.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, aL.jsx)(cn, {
          stored: tf.stored,
          cap: tf.cap
        }), (0, aL.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, aL.jsx)("span", {
            children: bf(If ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: nt(tf.stored),
              cap: nt(tf.cap)
            })
          }), (0, aL.jsxs)("span", {
            className: ce()("Baf2PowerNet", {
              Draining: nf
            }),
            children: [bf("buildAFactory2Game:powerPerSecond", {
              rate: bL(Math.abs(ef), ef < 0 ? "\u2212" : "+")
            }), " \xb7 ", Lf]
          })]
        })]
      })
    }

    function Dn(ff) {
      let {
        stored: tf,
        cap: If,
        rates: bf
      } = ff;
      const {
        t: ef
      } = (0, ue.B)();
      return bf ? (0, aL.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, aL.jsx)(sn, {
          figures: {
            stored: tf,
            cap: If,
            madePerS: bf[0],
            usedPerS: bf[1]
          },
          labelled: !0
        })
      }) : (0, aL.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, aL.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, aL.jsx)(cn, {
            stored: tf,
            cap: If
          }), (0, aL.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, aL.jsx)("span", {
              children: ef("buildAFactory2Game:powerStoredLabelled", {
                stored: nt(tf),
                cap: nt(If)
              })
            })
          })]
        })
      })
    }

    function zn(ff) {
      let {
        store: tf,
        close: If
      } = ff;
      const {
        t: bf
      } = (0, ue.B)(), ef = an(tf);
      return (0, aL.jsx)(en.e, {
        close: If,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, aL.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, aL.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aL.jsxs)("div", {
              children: [(0, aL.jsx)("h2", {
                id: "baf2PowerTitle",
                children: bf("buildAFactory2Game:powerTitle")
              }), (0, aL.jsx)("p", {
                children: bf("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, aL.jsx)(Ln.o, {
              onClick: If
            })]
          }), ef && (0, aL.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, aL.jsx)(sn, {
              figures: dn(ef)
            }), (0, aL.jsx)(bn, {
              message: ef
            })]
          })]
        })
      })
    }

    function un(ff) {
      var tf;
      let {
        kind: If,
        def: ef,
        jt: Lf,
        power: nf,
        stored: Ef,
        cap: af
      } = ff;
      const {
        t: df
      } = (0, ue.B)(), sf = an(nf, Lf), [Df, zf] = (0, bf.useState)(!1);
      return (0, aL.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, aL.jsx)(hL, {
          kind: If,
          def: ef,
          input: null,
          tier: null !== (tf = null === sf || void 0 === sf ? void 0 : sf.baf2PowerTier) && void 0 !== tf ? tf : 1
        }), (0, aL.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: df("buildAFactory2Game:powerTitle")
        }), sf && (0, aL.jsx)(sn, {
          figures: dn(sf)
        }), !sf && (0, aL.jsx)(Dn, {
          stored: Ef,
          cap: af,
          rates: null
        }), sf && (0, aL.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            zf(!Df)
          },
          "aria-expanded": Df,
          children: df(Df ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), sf && Df && (0, aL.jsx)(bn, {
          message: sf
        })]
      })
    }
    class Xn {
      constructor(ff) {
        this.sendMessageToServer = ff, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(ff, tf) {
        this.sendMessageToServer(ff, tf)
      }
      sendIslandEdit(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = If, this.send(ff, tf), this.islandEdits.count
      }
      syncIslandEdits(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: If
        } = this, bf = tf - If.lastAtMs < Te.e;
        If.count = bf ? Math.max(If.count, ff) : ff
      }
    }
    const Cn = (0, bf.createContext)(null);

    function wn() {
      const ff = (0, bf.useContext)(Cn);
      if (!ff) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return ff
    }

    function Un(ff, tf) {
      return null !== tf && void 0 !== tf ? tf : 1 === ff
    }

    function Jn(ff, tf) {
      return ff.every((ff => {
        var If;
        let [bf, , ef] = ff;
        return !Un(ef, null === (If = tf.get(bf)) || void 0 === If ? void 0 : If.ls)
      }))
    }

    function rn(ff, tf, If) {
      if (0 === ff.size) return ff;
      const bf = new Map(ff);
      for (const [ef, Lf] of ff) {
        const ff = tf.find((ff => {
          let [tf] = ff;
          return tf === ef
        }));
        (!ff || Lf.ls === (1 === ff[2]) || Lf.atMs < If) && bf.delete(ef)
      }
      return bf
    }

    function Tn(ff) {
      var tf;
      let {
        jt: If,
        input: ef,
        drops: Lf,
        seconds: nf
      } = ff;
      const {
        t: Ef
      } = (0, ue.B)(), af = wn(), [df, sf] = (0, bf.useState)(new Map);
      (0, bf.useEffect)((() => {
        Lf && sf((ff => rn(ff, Lf, Date.now() - Te.e)))
      }), [Lf]), (0, bf.useEffect)((() => {
        const ff = function(ff, tf) {
          let If = null;
          for (const {
              atMs: bf
            }
            of ff.values()) If = null === If ? bf : Math.min(If, bf);
          return null === If ? null : If + tf
        }(df, Te.e);
        if (null === ff || !Lf) return;
        const tf = setTimeout((() => {
          sf((ff => rn(ff, Lf, Date.now() - Te.e)))
        }), Math.max(0, ff - Date.now()) + 1);
        return () => {
          clearTimeout(tf)
        }
      }), [df, Lf]);
      const Df = Hf(ef),
        zf = null !== Df && null !== Lf && Jn(Lf, df),
        uf = function(ff, tf, If) {
          return null === ff || null === tf || Jn(tf, If) ? 0 : qf[Mf[ff]]
        }(Df, Lf, df);
      return (0, aL.jsxs)(oL, {
        title: Ef("buildAFactory2Game:farmDropsTitle", {
          seconds: nf
        }),
        count: null !== (tf = null === Lf || void 0 === Lf ? void 0 : Lf.length) && void 0 !== tf ? tf : 0,
        children: [uf > 0 && (0, aL.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Ef("buildAFactory2Game:farmDropsPower", {
            power: String(uf)
          })
        }), (null === Df || !Lf) && (0, aL.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Ef("buildAFactory2Game:farmDropsEmpty")
        }), zf && (0, aL.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Ef("buildAFactory2Game:farmDropsAllVoided")
        }), null !== Df && (null === Lf || void 0 === Lf ? void 0 : Lf.map((ff => {
          var tf;
          let [bf, ef, Lf] = ff;
          const nf = ef < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            Df = Un(Lf, null === (tf = df.get(bf)) || void 0 === tf ? void 0 : tf.ls);
          return (0, aL.jsxs)("li", {
            className: ce()("Baf2Recipe Baf2FarmDrop", {
              Voided: !Df
            }),
            children: [(0, aL.jsx)(sL, {
              item: bf,
              amount: 1
            }), (0, aL.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ge.e)(Ef, bf)
            }), (0, aL.jsx)("span", {
              className: "Baf2FarmRate",
              children: Ef(nf, {
                amount: String(ef)
              })
            }), (0, aL.jsx)("button", {
              type: "button",
              className: ce()("Baf2FarmToggle SmallTextBold", {
                Kept: Df
              }),
              "aria-pressed": Df,
              onClick: () => {
                sf(new Map(df).set(bf, {
                  ls: !Df,
                  atMs: Date.now()
                })), af.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [If[0], If[1], If[2]],
                  baf2FarmVoidItem: bf
                })
              },
              children: Ef(Df ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, bf)
        })))]
      })
    }
    var On;
    const kn = String(null !== (On = lt.Synthesizer.waterPerOp) && void 0 !== On ? On : 0);

    function Kn(ff) {
      let {
        jt: tf,
        taught: If
      } = ff;
      const {
        t: ef
      } = (0, ue.B)(), Lf = wn(), [nf, Ef] = (0, bf.useState)(null);
      (0, bf.useEffect)((() => {
        null !== nf && If === nf && Ef(null)
      }), [nf, If]);
      const af = null !== nf && void 0 !== nf ? nf : If;
      let df = ef("buildAFactory2Game:synthPick");
      return null !== af && (df = ef("buildAFactory2Game:synthGrows", {
        name: (0, Ge.e)(ef, af),
        input: (0, Ge.e)(ef, Ct),
        water: kn
      })), (0, aL.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, aL.jsx)("div", {
          className: ce()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === af
          }),
          children: df
        }), (0, aL.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: wt.map(((ff, If) => {
            const bf = (0, Ge.e)(ef, ff),
              nf = ff === af;
            return (0, aL.jsx)("li", {
              children: (0, aL.jsx)("button", {
                type: "button",
                className: ce()("Baf2SynthTile", {
                  Selected: nf
                }),
                title: bf,
                "aria-label": bf,
                "aria-pressed": nf,
                onClick: () => {
                  nf || (Ef(ff), Lf.send("baf2Synth", {
                    baf2SynthAt: [tf[0], tf[1], tf[2]],
                    baf2SynthChoice: If
                  }))
                },
                children: (0, aL.jsx)(oe.c, {
                  itemName: ff,
                  amount: 0
                })
              })
            }, ff)
          }))
        })]
      })
    }
    const Bn = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function Qn(ff) {
      let {
        kind: tf,
        tier: If,
        coupled: bf,
        level: ef,
        slot: Lf
      } = ff;
      const {
        t: nf
      } = (0, ue.B)(), af = Lt(Qt);
      if (!bf && null !== If && If < af) return (0, aL.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, aL.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, aL.jsx)(Xe.b, {
            name: "lock"
          })
        }), (0, aL.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: nf("buildAFactory2Game:upgradeLocked")
        }), (0, aL.jsx)("span", {
          className: "Baf2TierTag",
          children: nf("buildAFactory2Game:tierTag", {
            tier: String(af)
          })
        })]
      });
      const df = function(ff, tf) {
          if (Ef() && "Crusher" !== ff && null !== tf) {
            if (Yn(At, tf)) return {
              item: At,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (Yn(Yt, tf)) return {
              item: Yt,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: Qt,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(tf, If),
        sf = nf(bf ? Bn[ef - 1] : df.emptyKey),
        Df = null !== If ? function(ff, tf, If, bf) {
          if (!Ef() || !If || "Crusher" === ff || tf < 10) return null;
          const ef = Lt(At);
          if (bf < 3 && ef > 1 && (2 === bf || tf >= ef)) return {
            tier: ef,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Lf = Lt(Yt);
          if (1 === bf && Lf > 1) return {
            tier: Lf,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(tf, If, bf, ef) : null;
      return (0, aL.jsxs)("div", {
        className: ce()("Baf2UpgradeSocket", {
          Fitted: bf
        }),
        children: [(0, aL.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [bf && Lf, !bf && (0, aL.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, aL.jsx)(oe.c, {
              itemName: df.item,
              amount: 0
            })
          })]
        }), (0, aL.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, aL.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: nf("buildAFactory2Game:upgradeTitle")
          }), (0, aL.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: sf
          }), bf && ef >= 2 && "Crusher" === tf && (0, aL.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: nf("buildAFactory2Game:couplerCrusherHint")
          }), Df && null !== If && If < Df.tier && (0, aL.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, aL.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, aL.jsx)(Xe.b, {
                name: "lock"
              })
            }), nf(Df.lockedKey), (0, aL.jsx)("span", {
              className: "Baf2TierTag",
              children: nf("buildAFactory2Game:tierTag", {
                tier: String(Df.tier)
              })
            })]
          }), Df && null !== If && If >= Df.tier && (0, aL.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: nf(Df.nextKey)
          })]
        })]
      })
    }

    function Yn(ff, tf) {
      const If = Lt(ff);
      return If > 1 && tf >= If
    }
    var An = If(41059);
    const Sn = (0, Et.y)(lt.Condenser, lt.Condenser.fluidMade),
      Vn = .05;
    class jn extends nn.d {}

    function Rn(ff) {
      return bL(ff, "")
    }

    function Pn(ff, tf, If) {
      return ff(tf ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: If
      })
    }

    function yn(ff, tf, If, bf) {
      return If <= Vn && bf <= Vn ? null : bf <= Vn || If <= Vn ? Pn(ff, tf, bf <= Vn ? bL(If, "+") : bL(bf, "\u2212")) : ff(tf ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: Rn(If),
        used: Rn(bf)
      })
    }

    function mn(ff, tf) {
      return Math.min(100, 100 * ff / Math.max(1, tf))
    }

    function hn(ff) {
      let {
        stored: tf,
        cap: If,
        netPerS: bf,
        rates: ef,
        cryo: Lf
      } = ff;
      const {
        t: nf
      } = (0, ue.B)(), Ef = function(ff, tf, If, bf) {
        return If <= 0 ? ff("buildAFactory2Game:waterNoStorage") : tf >= If ? ff("buildAFactory2Game:powerFull") : bf > Vn ? ff("buildAFactory2Game:powerFullIn", {
          time: nL(ff, (If - tf) / bf)
        }) : bf < -.05 ? tf <= 0 ? ff("buildAFactory2Game:waterEmpty") : ff("buildAFactory2Game:powerEmptyIn", {
          time: nL(ff, tf / -bf)
        }) : ff("buildAFactory2Game:powerSteady")
      }(nf, tf, If, bf), af = If > 0 && tf < If && Math.abs(bf) <= Vn, df = nf(Lf ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), sf = null !== ef ? `${ef} \xb7 ${Ef}` : af ? df : `${df} \xb7 ${Ef}`;
      return (0, aL.jsxs)(aL.Fragment, {
        children: [(0, aL.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, aL.jsx)("div", {
            style: {
              width: `${mn(tf,If)}%`
            }
          })
        }), (0, aL.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, aL.jsx)("span", {
            children: If > 0 && nf("buildAFactory2Game:powerStored", {
              stored: (0, Et.H)(tf),
              cap: (0, Et.H)(If)
            })
          }), (0, aL.jsx)("span", {
            className: ce()("Baf2WaterNet", {
              Draining: bf < -.05
            }),
            children: sf
          })]
        })]
      })
    }

    function vn(ff) {
      let {
        water: tf,
        at: If,
        side: bf = null
      } = ff;
      const {
        t: ef
      } = (0, ue.B)(), Lf = wn(), [nf, Ef, af] = tf;
      return (0, aL.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, aL.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, aL.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: ef(null === bf ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${bf}`)
          }), (0, aL.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Lf.send(Et.v, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [If[0], If[1], If[2]],
                baf2WaterOpenCryo: "cryoOut" === bf
              })
            },
            children: ef("buildAFactory2Game:waterDetails")
          })]
        }), (0, aL.jsx)(hn, {
          stored: nf,
          cap: Ef,
          netPerS: af,
          rates: Pn(ef, "cryoOut" === bf, bL(Math.abs(af), af < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === bf
        })]
      })
    }

    function Nn(ff, tf) {
      var If, bf, ef;
      const Lf = !0 === tf.baf2WaterCryo,
        nf = null !== (If = null === (bf = tf.baf2WaterMakers.find((ff => ff[0] === (Lf ? Et.d : "Condenser")))) || void 0 === bf ? void 0 : bf[1]) && void 0 !== If ? If : 0,
        Ef = [],
        af = (tf, If, bf) => {
          tf > 0 && Ef.push(ff(1 === tf ? If : bf, {
            count: String(tf)
          }))
        };
      return Lf ? af(nf, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : af(nf, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), af(null !== (ef = tf.baf2WaterPipes) && void 0 !== ef ? ef : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), af(tf.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Ef.join(" \xb7 ")
    }

    function Gn(ff, tf) {
      if (!0 === tf.baf2WaterCryo) return function(ff, tf) {
        const If = lt[Et.d];
        switch (tf.baf2WaterThis) {
          case "pipe":
            return {
              text: ff("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: ff("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: ff("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: ff("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: ff("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: ff("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: ff("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var bf;
            const [ef, Lf] = null !== (bf = tf.baf2WaterThisRates) && void 0 !== bf ? bf : [(0, Et.y)(If, If.cryoMade), (0, Et.y)(If, If.powerPerOp)];
            return !0 === tf.baf2WaterDriven ? {
              text: ff("buildAFactory2Game:cryoThisMixerDriven", {
                rate: Rn(ef)
              }),
              bad: !1
            } : {
              text: ff("buildAFactory2Game:cryoThisMixer", {
                rate: Rn(ef),
                power: Rn(Lf)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: ff("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(ff, tf);
      const If = !0 === tf.baf2WaterDriven,
        bf = lt.Condenser;
      switch (tf.baf2WaterThis) {
        case "pipe":
          return {
            text: ff("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: ff("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: ff("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: ff("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: ff("buildAFactory2Game:waterThisTank", {
              tank: (0, Et.H)(Et.p),
              cap: (0, Et.H)(tf.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var ef;
          const [Lf, nf] = null !== (ef = tf.baf2WaterThisRates) && void 0 !== ef ? ef : [Sn, (0, Et.y)(bf, bf.powerPerOp)];
          return If ? {
            text: ff("buildAFactory2Game:waterThisCondenserDriven", {
              rate: Rn(Lf)
            }),
            bad: !1
          } : {
            text: ff("buildAFactory2Game:waterThisCondenser", {
              rate: Rn(Lf),
              power: Rn(nf)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: ff("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Zn(ff, tf) {
      const If = tf.baf2WaterMakers.some((ff => !0 === ff[5]));
      if (!0 === tf.baf2WaterCryo) {
        const bf = tf.baf2WaterUsedPerS - tf.baf2WaterMadePerS,
          ef = If || bf <= Vn ? 0 : (0, Et.x)(bf);
        return 0 === ef ? null : ef > 1 ? ff("buildAFactory2Game:cryoNextMixers", {
          mixers: String(ef)
        }) : ff("buildAFactory2Game:cryoNextOne")
      }
      const bf = If ? null : function(ff, tf) {
        const If = tf - ff;
        return If <= Vn ? null : Math.ceil(If / Sn)
      }(tf.baf2WaterMadePerS, tf.baf2WaterUsedPerS);
      return null === bf ? null : bf > 1 ? ff("buildAFactory2Game:waterNextCondensers", {
        condensers: String(bf)
      }) : ff("buildAFactory2Game:waterNextOne")
    }

    function xn(ff) {
      let {
        item: tf,
        label: If,
        note: bf,
        value: ef,
        dim: Lf,
        bad: nf
      } = ff;
      return (0, aL.jsxs)("li", {
        className: ce()("Baf2WaterRow", {
          Dim: Lf,
          Bad: nf
        }),
        children: [(0, aL.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, aL.jsx)(oe.c, {
            itemName: tf,
            amount: 0
          })
        }), (0, aL.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, aL.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: If
          }), bf && (0, aL.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: bf
          })]
        }), (0, aL.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: ef
        })]
      })
    }

    function Mn(ff) {
      return An.l[ff] ? ff : "Reactor Port"
    }

    function Wn(ff) {
      let {
        message: tf
      } = ff;
      const {
        t: If
      } = (0, ue.B)(), bf = !0 === tf.baf2WaterCryo, ef = (ff, tf) => Pn(If, bf, bL(ff, tf));
      return (0, aL.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, aL.jsxs)("section", {
          children: [(0, aL.jsxs)("h3", {
            children: [If("buildAFactory2Game:waterMakes"), (0, aL.jsx)("span", {
              children: ef(tf.baf2WaterMadePerS, "+")
            })]
          }), (0, aL.jsxs)("ul", {
            children: [0 === tf.baf2WaterMakers.length && (0, aL.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: If(bf ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), tf.baf2WaterMakers.map((ff => {
              let [tf, bf, Lf, nf, Ef, af] = ff;
              const df = If("buildAFactory2Game:powerRunning", {
                amount: String(Lf)
              });
              let sf = Ef > 0 ? If("buildAFactory2Game:waterMakerPower", {
                running: df,
                power: Rn(Ef)
              }) : df;
              return af && (sf = If(0 === Lf && nf <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, aL.jsx)(xn, {
                item: tf,
                label: `${(0,Ge.e)(If,tf)} \xd7${bf}`,
                note: sf,
                value: Lf > 0 || af && nf > 0 ? ef(nf, "+") : If("buildAFactory2Game:powerIdle"),
                dim: 0 === Lf && !af,
                bad: af
              }, tf)
            }))]
          })]
        }), (0, aL.jsxs)("section", {
          children: [(0, aL.jsxs)("h3", {
            children: [If("buildAFactory2Game:waterUses"), (0, aL.jsx)("span", {
              children: ef(tf.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, aL.jsxs)("ul", {
            children: [0 === tf.baf2WaterUsers.length && (0, aL.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: If(bf ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), tf.baf2WaterUsers.map((ff => {
              let [tf, bf, Lf, nf] = ff;
              const Ef = An.l[tf] ? (0, Ge.e)(If, tf) : tf;
              return (0, aL.jsx)(xn, {
                item: Mn(tf),
                label: bf > 1 ? `${Ef} \xd7${bf}` : Ef,
                note: nf ? If("buildAFactory2Game:waterPortFirst") : void 0,
                value: Lf > 0 ? ef(Lf, "\u2212") : If("buildAFactory2Game:powerIdle"),
                dim: 0 === Lf
              }, tf)
            }))]
          })]
        })]
      })
    }

    function qn(ff) {
      var tf, If, bf, ef, Lf;
      let {
        store: nf,
        close: Ef
      } = ff;
      const {
        t: af
      } = (0, ue.B)(), df = (0, nn.g)(nf), sf = null !== (tf = null === df || void 0 === df ? void 0 : df.baf2WaterStored) && void 0 !== tf ? tf : 0, Df = null !== (If = null === df || void 0 === df ? void 0 : df.baf2WaterCap) && void 0 !== If ? If : 0, zf = null !== (bf = null === df || void 0 === df ? void 0 : df.baf2WaterMadePerS) && void 0 !== bf ? bf : 0, uf = null !== (ef = null === df || void 0 === df ? void 0 : df.baf2WaterUsedPerS) && void 0 !== ef ? ef : 0, Xf = null !== (Lf = null === df || void 0 === df ? void 0 : df.baf2WaterNetPerS) && void 0 !== Lf ? Lf : zf - uf, of = df && Gn(af, df), Cf = df && Zn(af, df), wf = !0 === (null === df || void 0 === df ? void 0 : df.baf2WaterCryo);
      return (0, aL.jsx)(en.e, {
        close: Ef,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, aL.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, aL.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aL.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== df && Df <= 0 ? (0, aL.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, aL.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, aL.jsx)(oe.c, {
                  itemName: wf ? EI.h : Et.j,
                  amount: 0
                })
              }), (0, aL.jsxs)("div", {
                children: [(0, aL.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: af(wf ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), df && (0, aL.jsx)("p", {
                  children: Nn(af, df)
                })]
              })]
            }), (0, aL.jsx)(Ln.o, {
              onClick: Ef
            })]
          }), df && of && (0, aL.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, aL.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, aL.jsx)(hn, {
                stored: sf,
                cap: Df,
                netPerS: Xf,
                cryo: wf,
                rates: yn(af, wf, zf, uf)
              })
            }), (0, aL.jsx)("div", {
              className: ce()("Baf2WaterThis", {
                Bad: of.bad
              }),
              children: of.text
            }), df.baf2WaterDriven && (0, aL.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, aL.jsx)(Xe.b, {
                name: "bolt"
              }), af(wf ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Cf && (0, aL.jsx)("p", {
              className: "Baf2WaterNext",
              children: Cf
            }), (0, aL.jsx)(Wn, {
              message: df
            })]
          })]
        })
      })
    }

    function gn(ff) {
      let {
        requests: tf,
        children: If
      } = ff;
      return (0, aL.jsx)(Cn.Provider, {
        value: tf,
        children: (0, aL.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: ff => {
            ff.repeat && "Enter" === ff.key && (ff.preventDefault(), ff.stopPropagation())
          },
          children: If
        })
      })
    }
    class pn {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(ff, tf) {
        const If = this.get(ff);
        If && null === tf.opLeftMs && null === tf.fuelLeftMs && tf.status === If.status ? tf = {
          ...tf,
          opLeftMs: If.opLeftMs,
          fuelLeftMs: If.fuelLeftMs,
          burning: If.burning
        } : this.updates++, this.pos = ff, this.view = tf;
        for (const bf of this.listeners) bf()
      }
      get(ff) {
        return null !== this.pos && this.pos[0] === ff[0] && this.pos[1] === ff[1] && this.pos[2] === ff[2] ? this.view : null
      }
      forget(ff) {
        null !== this.get(ff) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
    }

    function Fn(ff, tf, If, bf) {
      return "noFuel" === tf && bf && !pt(lt[ff]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === tf && !0 === (null === If || void 0 === If ? void 0 : If.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === tf && !0 === (null === If || void 0 === If ? void 0 : If.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === tf && !0 === (null === If || void 0 === If ? void 0 : If.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === tf && !0 === (null === If || void 0 === If ? void 0 : If.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : Hn(tf, If) ? "buildAFactory2Game:machineStatus_noInputShort" : function(ff, tf) {
        const If = lt[ff];
        if ("noFuel" === tf && void 0 !== If.fuels) return pt(If) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (If.mobFarm && ("noInput" === tf || "badInput" === tf)) return `buildAFactory2Game:machineStatus_${tf}MobFarm`;
        if ("outputFull" === tf && (void 0 !== If.table || If.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === tf && ht(If)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== If.cryoMade && ("noInput" === tf || "noOutlet" === tf || "fluidFull" === tf)) return `buildAFactory2Game:machineStatus_${tf}Mixer`;
        return `buildAFactory2Game:machineStatus_${tf}`
      }(ff, tf)
    }

    function Hn(ff, tf) {
      return "noInput" === ff && null !== tf && void 0 !== tf && tf.input && tf.inputShort ? {
        input: tf.input,
        short: tf.inputShort
      } : null
    }

    function fE(ff) {
      return se(ff) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== ff.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function tE(ff) {
      const tf = (0, Zf.Md)(ff);
      return `Baf2Pane Baf2Pane${tf.charAt(0).toUpperCase()}${tf.slice(1)}`
    }

    function IE(ff, tf) {
      const [If, ef] = (0, bf.useState)((() => ff.get(tf)));
      return (0, bf.useEffect)((() => {
        ef(ff.get(tf));
        const If = ff.subscribe((() => {
          ef(ff.get(tf))
        }));
        return () => {
          If(), ff.forget(tf)
        }
      }), [ff, ...tf]), If
    }

    function bE(ff, tf, If, bf) {
      const ef = lt[ff],
        Lf = tf && ef.couplable ? Rt(ef, If) : ef,
        nf = null !== bf && Wt(Lf) ? function(ff, tf) {
          var If;
          return null !== (If = null !== tf && Wt(ff) ? fI[tf] : void 0) && void 0 !== If ? If : ff.opMs
        }(Lf, tI(bf)) : Lf.opMs;
      return nf === Lf.opMs ? Lf : {
        ...Lf,
        opMs: nf
      }
    }

    function eE(ff) {
      let {
        running: tf,
        opMs: If,
        opLeftMs: bf,
        updateCount: ef
      } = ff;
      return (0, aL.jsx)("div", {
        className: ce()("Baf2MachineProgress", {
          Running: tf
        }),
        children: (0, aL.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: If / 1e3 + "s",
            animationDelay: null === bf ? void 0 : (bf - If) / 1e3 + "s"
          }
        }, ef)
      })
    }

    function LE(ff) {
      let {
        running: tf,
        leftMs: If,
        periodMs: bf,
        updateCount: ef
      } = ff;
      const {
        t: Lf
      } = (0, ue.B)(), nf = Math.min(Math.max(null !== If && void 0 !== If ? If : 0, 0), bf), Ef = tf && nf > 0, af = Lf("buildAFactory2Game:machineBarFuel");
      return (0, aL.jsx)("div", {
        className: ce()("Baf2FuelBurn", {
          Draining: Ef
        }),
        role: "img",
        title: af,
        "aria-label": af,
        children: (0, aL.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Ef ? {
            animationDuration: bf / 1e3 + "s",
            animationDelay: (nf - bf) / 1e3 + "s"
          } : {
            transform: `scaleY(${nf/bf})`
          }
        }, ef)
      })
    }

    function nE(ff, tf, If) {
      let [bf, ef] = If;
      const Lf = 1 !== bf ? ze(tf) : null;
      return {
        amount: bf,
        have: ef,
        item: ff(Lf || (0, Ge.b)(tf))
      }
    }

    function EE(ff) {
      return Wt(ff) ? "buildAFactory2Game:machineBarMining" : qt(ff) ? "buildAFactory2Game:machineBarCutting" : void 0 !== ff.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function aE(ff) {
      var tf, If, bf, ef, Lf, nf, Ef, af, df, sf, Df, zf, uf, Xf, of, Cf, wf, Uf, Jf;
      let {
        kind: rf,
        jt: Tf,
        store: Of,
        power: kf,
        renderSlot: Kf
      } = ff;
      const {
        t: lf
      } = (0, ue.B)(), Bf = IE(Of, Tf), Qf = lt[rf], Yf = null !== (tf = null === Bf || void 0 === Bf ? void 0 : Bf.coupled) && void 0 !== tf && tf, Af = null !== (If = null === Bf || void 0 === Bf ? void 0 : Bf.couplerLevel) && void 0 !== If ? If : 1, Sf = bE(rf, Yf, Af, null !== (bf = null === Bf || void 0 === Bf || null === (ef = Bf.dug) || void 0 === ef ? void 0 : ef.item) && void 0 !== bf ? bf : null), Vf = null !== (Lf = null === Bf || void 0 === Bf ? void 0 : Bf.status) && void 0 !== Lf ? Lf : null, jf = null !== (nf = null === Bf || void 0 === Bf ? void 0 : Bf.power) && void 0 !== nf ? nf : null, Rf = null !== (Ef = null === Bf || void 0 === Bf ? void 0 : Bf.opLeftMs) && void 0 !== Ef ? Ef : null, Pf = null !== (af = null === Bf || void 0 === Bf ? void 0 : Bf.dug) && void 0 !== af ? af : null, yf = null !== Pf && Wt(Qf) ? fI[null !== (df = tI(Pf.item)) && void 0 !== df ? df : ""] : void 0, mf = void 0 === yf ? null : 6e4 / yf, hf = null !== (sf = null === Bf || void 0 === Bf ? void 0 : Bf.powerCap) && void 0 !== sf ? sf : 4e3, vf = null !== (Df = null === Bf || void 0 === Bf ? void 0 : Bf.tier) && void 0 !== Df ? Df : null, Nf = void 0 !== Sf.powerMade, Gf = null !== Qf.fuelSlot ? Kf(Qf.fuelSlot) : null, Zf = jt(Qf), xf = !Yf && !0 === (null === Bf || void 0 === Bf ? void 0 : Bf.fuelFed), Mf = !Yf && !0 === (null === Bf || void 0 === Bf ? void 0 : Bf.fuelFeeds), Wf = null !== Qf.fuelSlot && !Yf, qf = null !== (zf = null === Bf || void 0 === Bf ? void 0 : Bf.fuelLeftMs) && void 0 !== zf ? zf : null, gf = function(ff, tf, If) {
        var bf;
        const ef = null === tf ? void 0 : Ft[tf];
        return Math.max(null !== (bf = null !== ef && void 0 !== ef ? ef : If) && void 0 !== bf ? bf : 0, ff.opMs)
      }(Sf, null !== (uf = null === Bf || void 0 === Bf ? void 0 : Bf.burning) && void 0 !== uf ? uf : null, qf), pf = null !== (Xf = null === Bf || void 0 === Bf ? void 0 : Bf.fuelKeep) && void 0 !== Xf ? Xf : null, Ff = null === Vf ? null : Fn(rf, Vf, Bf, xf), Hf = null === Vf ? null : Hn(Vf, Bf);
      return (0, aL.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, aL.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, aL.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: lf((0, Ge.b)(rf))
          }), Pf && (0, aL.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [lf("Tree Cutter" === rf ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, aL.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, aL.jsx)(oe.c, {
                itemName: Pf.item,
                amount: 0
              })
            }), (0, aL.jsx)(Ce.d, {
              text: Pf.name
            })]
          }), null !== mf && (0, aL.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: lf("buildAFactory2Game:machineDigsFixed", {
              perMin: String(mf)
            })
          }), (null === Bf || void 0 === Bf ? void 0 : Bf.field) && (0, aL.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, aL.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, aL.jsx)(oe.c, {
                itemName: "Wheat",
                amount: 0
              })
            }), lf("buildAFactory2Game:machineField", {
              planted: String(Bf.field[0]),
              ripe: String(Bf.field[1])
            })]
          }), (0, aL.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, aL.jsxs)("div", {
              className: ce()("Baf2MachineColumn", {
                Baf2Burns: Wf
              }),
              children: [null !== Sf.inputSlot && (0, aL.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, aL.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: lf(fE(Sf))
                }), Kf(Sf.inputSlot)]
              }), null !== Qf.fuelSlot && !Yf && (0, aL.jsxs)("div", {
                className: ce()("Baf2MachineSlot", {
                  Baf2FuelFed: xf
                }),
                children: [(0, aL.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [xf && (0, aL.jsx)(Xe.b, {
                    name: "fire"
                  }), lf("buildAFactory2Game:machineFuel")]
                }), (0, aL.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, aL.jsx)(LE, {
                    running: "running" === Vf,
                    leftMs: qf,
                    periodMs: gf,
                    updateCount: Of.updateCount
                  }), Gf]
                })]
              }), null !== Qf.fuelSlot && Yf && (0, aL.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, aL.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: lf("buildAFactory2Game:machineFuel")
                }), (0, aL.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: lf("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": lf("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, aL.jsx)(Xe.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, aL.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, aL.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: lf(EE(Sf))
              }), (0, aL.jsx)(eE, {
                running: "running" === Vf,
                opMs: Sf.opMs,
                opLeftMs: Rf,
                updateCount: Of.updateCount
              })]
            }), Sf.outputSlots.length > 0 && (0, aL.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, aL.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: lf("buildAFactory2Game:machineOutput")
              }), (0, aL.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Sf.outputSlots.map((ff => (0, aL.jsx)("div", {
                  children: Kf(ff)
                }, ff)))
              })]
            }), null !== jf && Nf && (0, aL.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, aL.jsx)("div", {
                style: {
                  height: 100 * jf / hf + "%"
                }
              })
            })]
          }), Wf && null !== pf && (0, aL.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, aL.jsx)(Xe.b, {
              name: "arrows-rotate"
            }), lf(qt(Sf) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(pf)
            })]
          }), (xf || Mf) && (0, aL.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, aL.jsx)(Xe.b, {
              name: "fire"
            }), lf(xf ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), Qf.couplable && (0, aL.jsx)(Qn, {
            kind: rf,
            tier: vf,
            coupled: Yf,
            level: Af,
            slot: Zf === Qf.fuelSlot ? Gf : null !== Zf ? Kf(Zf) : null
          }), null !== jf && !Nf && !0 === (null === Bf || void 0 === Bf ? void 0 : Bf.reactorPowered) && (0, aL.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: lf("buildAFactory2Game:machineReactorPowered")
          }), null !== jf && !Nf && !0 !== (null === Bf || void 0 === Bf ? void 0 : Bf.reactorPowered) && (0, aL.jsx)(Dn, {
            stored: jf,
            cap: hf,
            rates: null !== (of = null === Bf || void 0 === Bf ? void 0 : Bf.powerRates) && void 0 !== of ? of : null
          }), (null === Bf || void 0 === Bf ? void 0 : Bf.water) && (0, aL.jsx)(vn, {
            water: Bf.water,
            at: Tf,
            side: Bf.cryo ? "waterIn" : null
          }), (null === Bf || void 0 === Bf ? void 0 : Bf.cryo) && (0, aL.jsx)(vn, {
            water: Bf.cryo,
            at: Tf,
            side: "cryoOut"
          }), null !== Bf && void 0 !== Bf && Bf.inertCoupler ? (0, aL.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: lf("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Ge.e)(lf, Bf.inertCoupler)
            })
          }) : null !== Ff && (0, aL.jsx)("div", {
            className: ce()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Vf
            }),
            children: lf(Ff, Hf ? nE(lf, Hf.input, Hf.short) : void 0)
          })]
        }), (0, aL.jsxs)("div", {
          className: ce()("Baf2MachineSide", {
            Baf2SynthSide: ht(Qf)
          }),
          children: [ht(Qf) && (0, aL.jsx)(Kn, {
            jt: Tf,
            taught: null !== (Cf = null === Bf || void 0 === Bf ? void 0 : Bf.taught) && void 0 !== Cf ? Cf : null
          }, Tf.join(",")), Nf && (0, aL.jsx)(un, {
            kind: rf,
            def: Sf,
            jt: Tf,
            power: kf,
            stored: null !== jf && void 0 !== jf ? jf : 0,
            cap: hf
          }), ft(Qf) && (0, aL.jsx)(Tn, {
            jt: Tf,
            input: null !== (wf = null === Bf || void 0 === Bf ? void 0 : Bf.input) && void 0 !== wf ? wf : null,
            drops: null !== (Uf = null === Bf || void 0 === Bf ? void 0 : Bf.farm) && void 0 !== Uf ? Uf : null,
            seconds: String(Sf.opMs / 1e3)
          }), !Nf && !ft(Qf) && !ht(Qf) && (0, aL.jsx)(hL, {
            kind: rf,
            def: Sf,
            input: null !== (Jf = null === Bf || void 0 === Bf ? void 0 : Bf.input) && void 0 !== Jf ? Jf : null,
            tier: null !== vf && void 0 !== vf ? vf : 1,
            noSeeds: !0 === (null === Bf || void 0 === Bf ? void 0 : Bf.noSeeds)
          })]
        })]
      })
    }

    function dE(ff, tf, If, bf) {
      var ef;
      const Lf = lt[ff],
        nf = [Lf.inputSlot, Lf.fuelSlot, ...null !== (ef = Lf.inputSlots) && void 0 !== ef ? ef : []].filter((ff => null !== ff));
      return {
        render: ef => {
          let {
            jt: Lf,
            renderSlot: nf
          } = ef;
          return (0, aL.jsx)(gn, {
            requests: bf,
            children: (0, aL.jsx)(aE, {
              kind: ff,
              jt: Lf,
              store: tf,
              power: If,
              renderSlot: nf
            })
          })
        },
        quickMoveRange: nf.length > 0 ? [Math.min(...nf), Math.max(...nf) + 1] : [0, 0],
        className: tE(ff)
      }
    }
    const cE = "Assembler";

    function sE(ff) {
      var tf, If, bf, ef, Lf, nf, Ef, af, df;
      let {
        jt: sf,
        store: Df,
        renderSlot: zf
      } = ff;
      const {
        t: uf
      } = (0, ue.B)(), Xf = IE(Df, sf), of = null !== (tf = null === Xf || void 0 === Xf ? void 0 : Xf.tier) && void 0 !== tf ? tf : 1, Cf = null !== (If = null === Xf || void 0 === Xf ? void 0 : Xf.taught) && void 0 !== If ? If : null, wf = Zt(cE, {
        coupled: !1,
        taught: Cf
      }), Uf = null !== (bf = wf.bench) && void 0 !== bf ? bf : null, Jf = null !== (ef = null === Xf || void 0 === Xf ? void 0 : Xf.status) && void 0 !== ef ? ef : null, rf = null !== (Lf = null === Xf || void 0 === Xf ? void 0 : Xf.power) && void 0 !== Lf ? Lf : null, Tf = null !== (nf = null === Xf || void 0 === Xf ? void 0 : Xf.powerCap) && void 0 !== nf ? nf : 4e3;
      return (0, aL.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, aL.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, aL.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: uf((0, Ge.b)(cE))
          }), Uf && (0, aL.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [uf("buildAFactory2Game:benchMakes"), (0, aL.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, aL.jsx)(oe.c, {
                itemName: Uf.output,
                amount: 0
              })
            }), (null === Xf || void 0 === Xf ? void 0 : Xf.taughtName) && (0, aL.jsx)(Ce.d, {
              text: Xf.taughtName
            }), Uf.outputAmount > 1 && (0, aL.jsxs)("span", {
              children: ["\xd7", Uf.outputAmount]
            })]
          }), !Uf && (0, aL.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: uf("buildAFactory2Game:benchTeachHint")
          }), (0, aL.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, aL.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Ef = wf.inputSlots) && void 0 !== Ef ? Ef : []).map(((ff, tf) => {
                const If = null === Uf || void 0 === Uf ? void 0 : Uf.inputs[tf];
                return (0, aL.jsxs)("div", {
                  className: ce()("Baf2BenchInput", {
                    Spare: !If
                  }),
                  children: [(0, aL.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [zf(ff), If && (0, aL.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, aL.jsx)(oe.c, {
                        itemName: If.item,
                        amount: 0
                      })
                    })]
                  }), (0, aL.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: If ? `\xd7${If.amount}` : "\xa0"
                  })]
                }, ff)
              }))
            }), (0, aL.jsx)(eE, {
              running: "running" === Jf,
              opMs: wf.opMs,
              opLeftMs: null !== (af = null === Xf || void 0 === Xf ? void 0 : Xf.opLeftMs) && void 0 !== af ? af : null,
              updateCount: Df.updateCount
            }), (0, aL.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, aL.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: uf("buildAFactory2Game:machineOutput")
              }), (0, aL.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: wf.outputSlots.map((ff => (0, aL.jsx)("div", {
                  children: zf(ff)
                }, ff)))
              })]
            })]
          }), null !== rf && (0, aL.jsx)(Dn, {
            stored: rf,
            cap: Tf,
            rates: null !== (df = null === Xf || void 0 === Xf ? void 0 : Xf.powerRates) && void 0 !== df ? df : null
          }), null !== Jf && (0, aL.jsx)("div", {
            className: ce()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Jf
            }),
            children: uf(Fn(cE, Jf, Xf, !1))
          }), Uf && Uf.inputs.length > 1 && (0, aL.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: uf("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, aL.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, aL.jsx)(NL, {
            taught: Cf,
            tier: of
          }), Uf && (0, aL.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: uf("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function DE(ff) {
      var tf;
      const If = null !== (tf = lt[cE].inputSlots) && void 0 !== tf ? tf : [];
      return {
        render: tf => {
          let {
            jt: If,
            renderSlot: bf
          } = tf;
          return (0, aL.jsx)(sE, {
            jt: If,
            store: ff,
            renderSlot: bf
          })
        },
        quickMoveRange: [Math.min(...If), Math.max(...If) + 1],
        className: tE(cE)
      }
    }
    var zE = If(99),
      uE = If(1299),
      XE = If(3658);
    const oE = 600,
      CE = .5,
      wE = 4,
      UE = 1200,
      JE = 140,
      rE = 100,
      TE = 32,
      OE = 16,
      kE = 100.5,
      KE = 90,
      lE = 1.5,
      BE = 50;

    function QE(ff) {
      switch (OI(ff)) {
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
    const YE = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function AE(ff) {
      const tf = Math.ceil(60 * ff / rE);
      return {
        fuel: Math.max(TE, tf),
        waste: Math.max(OE, tf)
      }
    }

    function SE(ff, tf, If) {
      const [bf, ef, Lf] = [ff - 2, tf - 2, If - 2];
      return 2 * (bf * ef + ef * Lf + Lf * bf) * JE
    }

    function VE(ff, tf, If) {
      return Math.max(0, ff - 2) * Math.max(0, tf - 2) * Math.max(0, If - 2)
    }

    function jE(ff, tf) {
      const [If, bf, ef] = ff, Lf = If * bf * ef, nf = new Float32Array(Lf);
      let Ef = 0,
        af = 0,
        df = 0,
        sf = 0,
        Df = 0;
      const zf = (ff, Lf, nf) => ff < 0 || ff >= If || Lf < 0 || Lf >= bf || nf < 0 || nf >= ef ? 0 : tf[(Lf * ef + nf) * If + ff];
      for (let Cf = 0; Cf < bf; Cf++)
        for (let ff = 0; ff < ef; ff++)
          for (let bf = 0; bf < If; bf++) {
            const Lf = (Cf * ef + ff) * If + bf,
              uf = tf[Lf];
            if (1 === uf) {
              Ef++;
              let tf = 0;
              for (const [If, ef, Lf] of YE) {
                const nf = zf(bf + If, Cf + ef, ff + Lf);
                1 !== nf && 2 !== nf || tf++
              }
              nf[Lf] = oE * (1 + CE * Math.min(tf, wE)), sf += nf[Lf]
            } else if (2 === uf) af++;
            else if (3 === uf) {
              df++;
              YE.some((tf => {
                let [If, ef, Lf] = tf;
                return 1 === zf(bf + If, Cf + ef, ff + Lf)
              })) && (Df += UE)
            }
          }
      const uf = SE(If + 2, bf + 2, ef + 2),
        Xf = Math.min(sf, Df, uf),
        of = Ef > 0 ? sf * rE / Ef : 0;
      return {
        rods: Ef,
        graphite: af,
        channels: df,
        fuelHeat: sf,
        cooling: Df,
        size: uf,
        max: Xf,
        vol: Lf,
        powerPerUnit: of,
        pelletsPerMin: of > 0 ? Xf / of * 60 : 0,
        waterPerS: Xf * Et.l,
        rodHeat: nf
      }
    }
    const RE = 0,
      PE = 1,
      yE = 6,
      mE = 7,
      hE = 8;

    function vE(ff, tf) {
      const [If, bf, ef] = ff, Lf = new Uint8Array(If * bf * ef), nf = (ff, Lf, nf) => ff < 0 || ff >= If || Lf < 0 || Lf >= bf || nf < 0 || nf >= ef ? 0 : tf[(Lf * ef + nf) * If + ff];
      for (let Ef = 0; Ef < bf; Ef++)
        for (let ff = 0; ff < ef; ff++)
          for (let bf = 0; bf < If; bf++) {
            const af = (Ef * ef + ff) * If + bf,
              df = tf[af];
            if (1 === df) {
              let tf = 0;
              for (const [If, ef, Lf] of YE) {
                const af = nf(bf + If, Ef + ef, ff + Lf);
                tf += 1 === af || 2 === af ? 1 : 0
              }
              Lf[af] = PE + Math.min(tf, wE)
            } else if (3 === df) {
              const tf = YE.some((tf => {
                let [If, ef, Lf] = tf;
                return 1 === nf(bf + If, Ef + ef, ff + Lf)
              }));
              Lf[af] = tf ? yE : mE
            } else 2 === df && (Lf[af] = hE)
          }
      return Lf
    }

    function NE(ff) {
      return ff.fuelHeat <= ff.cooling && ff.fuelHeat <= ff.size ? "fuel" : ff.cooling <= ff.size ? "cooling" : "size"
    }
    const GE = KE;

    function ZE(ff, tf, If) {
      return Math.round(ff * tf * If * 25e3 * (1 + .25 * (Math.min(ff, tf, If) - 2)))
    }

    function xE(ff) {
      return Math.max(0, Math.min(Et.e, ff))
    }

    function iE(ff, tf, If) {
      const bf = tf * xE(If);
      return ff <= 0 ? 0 : bf > 0 ? Math.min(200, 100 * ff / bf) : 200
    }

    function ME(ff, tf) {
      const If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? lE : 1;
      return Math.min(ff.fuelHeat * If, ff.cooling * xE(tf), ff.size * If)
    }

    function WE(ff) {
      return 2 + ff / 10
    }
    const qE = "buildAFactory2Game:";

    function gE(ff) {
      var tf;
      return null !== (tf = ff.baf2RxMood) && void 0 !== tf ? tf : function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const If = [
          ["calm", 50],
          ["warm", GE],
          ["hot", kE]
        ];
        for (const [bf, ef] of If)
          if (ff < ef + (bf === tf ? 3 : 0)) return bf;
        return "alarm"
      }(ff.baf2RxHeat)
    }
    const pE = 120;

    function FE(ff) {
      const tf = ff.baf2RxState;
      if ("running" === tf && ff.baf2RxHeat > kE) return {
        label: `${qE}rxState_tooHot`,
        tone: "bad",
        fix: `${qE}rxFix_tooHot`
      };
      switch (tf) {
        case "running":
          return {
            label: `${qE}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${qE}rxState_idle`, tone: "off", fix: `${qE}rxFix_idle`
          };
        case "scram":
          return {
            label: `${qE}rxState_scram`, tone: "off", fix: ff.baf2RxHeat < BE ? `${qE}rxFix_scramCool` : `${qE}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${qE}rxState_${tf}`, tone: "off", fix: `${qE}rxFix_${tf}`
          };
        case "melted":
          return {
            label: `${qE}rxState_melted`, tone: "bad", fix: `${qE}rxFix_melted`
          };
        default:
          return {
            label: `${qE}rxState_${tf}`, tone: "warn", fix: `${qE}rxFix_${tf}`
          }
      }
    }

    function HE(ff) {
      const [tf, If, bf] = ff.baf2RxStats;
      return {
        fuelHeat: tf,
        cooling: If * (ff.baf2RxCryo ? Math.max(1, xE(ff.baf2RxWater / 100)) : 1),
        size: bf
      }
    }

    function fa(ff) {
      var tf;
      const If = "idle" === ff.baf2RxState || "running" === ff.baf2RxState && ff.baf2RxHeat <= kE || "scram" === ff.baf2RxState && ff.baf2RxHeat < BE;
      if (0 === (ff.baf2RxFlags & Gf) || !ff.baf2RxFormed || !If) return null;
      const {
        fuelHeat: bf,
        cooling: ef,
        size: Lf
      } = HE(ff), nf = Math.min(bf, ef, Lf), Ef = NE({
        fuelHeat: bf,
        cooling: ef,
        size: Lf
      }), af = "cooling" === Ef && !0 === ff.baf2RxCryoOpen && !ff.baf2RxCryo, df = null !== (tf = ff.baf2RxCells) && void 0 !== tf ? tf : "", sf = ("fuel" === Ef || "cooling" === Ef && !0 === ff.baf2RxCryo) && df.length > 0 && !df.includes(String(0)), Df = af ? "Cryo" : "scram" === ff.baf2RxState ? "Off" : "";
      return nf < 12e3 ? {
        key: `${qE}rxGrow_${sf?"full":Ef}${Df}`,
        amount: nf
      } : null
    }

    function ta(ff, tf) {
      return ff[0] === tf[0] && ff[1] === tf[1] && ff[2] === tf[2]
    }

    function Ia(ff) {
      return [...ff].sort(((ff, tf) => Number(tf[2] < tf[1]) - Number(ff[2] < ff[1])))
    }

    function ba(ff, tf) {
      return tf.some((tf => {
        let [If, bf] = tf;
        return !(bf <= 0) && ["edge", "cap", "wall", "inside"].some((tf => If === FI(ff, tf)))
      }))
    }

    function ea(ff, tf, If) {
      const bf = ff.baf2RxFuel - ff.baf2RxPu > 0 ? If : 0;
      return {
        full: ff.baf2RxWaste > tf - 3,
        fullInS: bf > 0 ? Math.max(0, tf - ff.baf2RxWaste) / bf : null
      }
    }
    const La = {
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

    function na(ff) {
      return Ea[ff]
    }
    const Ea = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function aa(ff) {
      let [tf, If, bf] = ff;
      return Math.ceil(SE(tf, If, bf) * Et.l)
    }

    function da(ff, tf) {
      return "battery" === ff ? tf[0] * tf[1] * tf[2] : function(ff) {
        let [tf, If, bf] = ff;
        return tf * If * bf - Math.max(0, tf - 2) * Math.max(0, If - 2) * Math.max(0, bf - 2)
      }(tf) - 1
    }

    function ca(ff) {
      const tf = Math.max(0, ff);
      if (tf < 10) return String(Math.round(10 * tf) / 10);
      if (tf < 1e4) return Math.round(tf).toLocaleString("en-US");
      if (tf < 1e6) return `${tf<1e5?(Math.floor(tf/100)/10).toFixed(1):Math.floor(tf/1e3)}k`;
      const If = tf / 1e6;
      return `${If<10?(Math.floor(100*If)/100).toFixed(2):If<100?(Math.floor(10*If)/10).toFixed(1):Math.floor(If)}M`
    }

    function sa(ff) {
      return ff <= 0 ? "0" : ff >= 10 ? String(Math.round(ff)) : ff.toFixed(ff >= 1 ? 1 : 2)
    }

    function Da(ff) {
      const tf = xI(ff, 0),
        If = xI(ff, vI(ff) - 1);
      return {
        lo: [Math.min(tf[0], If[0]), Math.min(tf[1], If[1]), Math.min(tf[2], If[2])],
        hi: [Math.max(tf[0], If[0]) + 1, Math.max(tf[1], If[1]) + 1, Math.max(tf[2], If[2]) + 1]
      }
    }
    const za = "buildAFactory2Game:",
      ua = [`${za}colNorth`, `${za}colEast`, `${za}colSouth`, `${za}colWest`];

    function Xa(ff) {
      return function(ff) {
        if (!Number.isFinite(ff)) return "";
        const tf = Math.max(1, Math.round(ff));
        if (tf < 60) return `${tf}s`;
        const If = tf % 60;
        return 0 === If ? tf / 60 + "m" : `${Math.floor(tf/60)}m ${If}s`
      }(function(ff) {
        const tf = HI.FOCUS_BY_LASERS[Math.max(0, Math.min(4, ff))];
        return tf > 0 ? HI.NOVA_FOCUS / tf : 1 / 0
      }(ff))
    }

    function oa(ff) {
      const tf = Math.abs(Math.round(ff));
      return tf < 1e3 ? Math.round(ff).toLocaleString("en-US") : tf < 1e6 ? `${tf<1e5?(ff/1e3).toFixed(1).replace(/\.0$/,""):Math.round(ff/1e3)}k` : `${(ff/1e6).toFixed(tf<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Ca(ff, tf, If) {
      if (Lb(tf) >= 0) {
        const tf = function(ff, tf) {
          return ff.find((ff => {
            let {
              focus: If
            } = ff;
            return If[0] === tf[0] && If[2] === tf[2] && (tf[1] === If[1] || tf[1] === If[1] - 1)
          }))
        }(ff, If);
        if (!tf) return null;
        const ef = function(ff) {
          let tf = 0,
            If = 0;
          for (let bf = 0; bf < 4; bf++) tf += ff.laser[bf] ? 1 : 0, If += ff.live[bf] ? 1 : 0;
          return {
            lasers: tf,
            live: If,
            focusPerS: HI.FOCUS_BY_LASERS[If],
            drawPerS: HI.LASER_DRAW * If
          }
        }({
          laser: tf.lasers,
          live: tf.live
        });
        if (0 === ef.lasers || "noLasers" === tf.state) return {
          key: `${za}lookColNoLasers`
        };
        if (0 === ef.live) return {
          key: `${za}lookColOff_blocked`
        };
        if (!(tf.on && ef.live > 0) && ("running" !== (bf = tf.state) && "slowed" !== bf)) return {
          key: `${za}lookColOff_${tf.state}`
        };
        if (ef.live < ef.lasers) return {
          key: `${za}lookColLasersSome`,
          params: {
            lasers: String(ef.lasers),
            live: String(ef.live)
          }
        };
        const Lf = tf.open.filter(Boolean).length;
        return Lf < 4 ? {
          key: `${za}lookColLasersSpots`,
          params: {
            live: String(ef.live),
            spots: String(Lf),
            time: Xa(ef.live)
          }
        } : {
          key: `${za}lookColLasers`,
          params: {
            live: String(ef.live),
            time: Xa(ef.live)
          }
        }
      }
      var bf;
      if (!nb(tf)) return null;
      const ef = function(ff, tf) {
        for (const If of ff) {
          const ff = cb(If.focus, [tf[0], tf[1], tf[2]]);
          if (ff && ff.Od === HI.LASER_D && If.lasers[ff.dir]) return {
            entry: If,
            dir: ff.dir
          }
        }
        return null
      }(ff, If);
      if (!ef) return {
        key: `${za}lookLaserNoCollider`
      };
      const {
        entry: Lf,
        dir: nf
      } = ef;
      return Lf.open[nf] ? Lf.live[nf] ? {
        key: Lf.on ? `${za}lookLaserFiring` : `${za}lookLaserReady`
      } : {
        key: `${za}lookLaserBlocked`
      } : {
        key: `${za}lookLaserClosed`
      }
    }

    function wa(ff, tf) {
      const If = [];
      for (let bf = 1; bf < HI.LASER_D; bf++) ff & 1 << tf * (HI.LASER_D - 1) + bf - 1 && If.push(bf);
      return If
    }
    const Ua = {
      firing: `${za}colSlotFiring`,
      ready: `${za}colSlotReady`,
      blocked: `${za}colSlotBlocked`,
      empty: `${za}colSlotEmpty`,
      closed: `${za}colSlotClosed`
    };

    function Ja(ff, tf, If, bf) {
      let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Lf = Dt(ff),
        nf = Dt(tf),
        Ef = Dt(If),
        af = Ef.filter(Boolean).length,
        df = Lf.filter(Boolean).length,
        sf = [0, 1, 2, 3].map((ff => nf[ff] ? Lf[ff] ? Ef[ff] ? bf ? "firing" : "ready" : "blocked" : (ff => wa(ef, ff).length > 0)(ff) ? "blocked" : "empty" : "closed")),
        Df = sf.indexOf("blocked"),
        zf = Df < 0 && df > 0 ? sf.indexOf("empty") : -1;
      return sf.map(((ff, tf) => {
        const If = tf === Df ? {
          key: `${za}colSlotClear`
        } : tf === zf ? {
          key: `${za}colSlotAdd`,
          params: {
            time: Xa(Math.min(4, af + 1))
          }
        } : null;
        return {
          dir: tf,
          tone: ff,
          title: {
            key: "blocked" !== ff || Lf[tf] ? Ua[ff] : `${za}colSlotGap`,
            keys: {
              dir: ua[tf]
            }
          },
          hint: If
        }
      }))
    }

    function ra(ff) {
      var tf;
      return "noPower" === ff.baf2ColState && ff.baf2ColRxState ? FE({
        baf2RxState: ff.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (tf = ff.baf2ColRxHeat) && void 0 !== tf ? tf : 0
      }) : null
    }

    function Ta(ff) {
      const tf = Dt(ff.baf2ColSpots).filter(Boolean).length,
        If = Dt(ff.baf2ColLive);
      let bf = 0,
        ef = 0;
      return Dt(ff.baf2ColLasers).forEach(((ff, tf) => {
        ff && (bf++, ef += If[tf] ? 0 : 1)
      })), ef > 0 ? {
        key: `${za}colSubSome`,
        params: {
          blocked: String(ef),
          lasers: String(bf)
        }
      } : tf < 4 ? {
        key: `${za}colSubSpots`,
        params: {
          lasers: String(bf),
          spots: String(tf)
        }
      } : {
        key: `${za}colSub`,
        params: {
          lasers: String(bf)
        }
      }
    }

    function Oa(ff) {
      const tf = ra(ff);
      if ("idle" === ff.baf2ColRxState && tf) return {
        key: `${za}colState_noPowerIdle`
      };
      if (tf) return {
        key: `${za}colState_noPowerReactor`,
        keys: {
          state: tf.label
        }
      };
      if ("noInput" !== ff.baf2ColState) return {
        key: `${za}colState_${ff.baf2ColState}`
      };
      const If = String(Math.max(0, HI.NOVA_SA - ff.baf2ColSa)),
        bf = String(Math.max(0, HI.NOVA_GD - ff.baf2ColGd));
      return "0" !== If && "0" !== bf ? {
        key: `${za}colState_noInput`,
        params: {
          sa: If,
          gd: bf
        }
      } : "0" !== If ? {
        key: `${za}colState_noStarAlloy`,
        params: {
          sa: If
        }
      } : "0" !== bf ? {
        key: `${za}colState_noGlowDust`,
        params: {
          gd: bf
        }
      } : {
        key: `${za}colState_running`
      }
    }

    function ka(ff) {
      return ff.baf2ColP < 0 ? `${za}colNext` : function(ff) {
        const tf = ff.baf2ColState;
        return ff.baf2ColP >= 0 && ("blocked" === tf || "noLasers" === tf || "noPower" === tf)
      }(ff) ? `${za}colStalled` : null === Ka(ff) ? `${za}colMaking` : `${za}colNovaIn`
    }

    function Ka(ff) {
      if (ff.baf2ColP < 0 || ff.baf2ColWant <= 0) return null;
      const tf = ff.baf2ColFocusPerS * Math.min(1, ff.baf2ColDraw / ff.baf2ColWant);
      return tf > 0 ? Math.max(0, HI.NOVA_FOCUS - ff.baf2ColP) / tf : null
    }

    function la(ff, tf) {
      const If = [];
      for (let bf = 1; bf <= 3; bf++) {
        const ef = [ff[0], ff[1] - bf, ff[2]];
        if (!tf(ef)) return If;
        If.push(ef)
      }
      return []
    }

    function Ba(ff, tf) {
      const If = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let bf = 0; bf < 4; bf++) {
        const ef = bf,
          Lf = db(ff.focus, ef, HI.LASER_D);
        if (ff.lasers[bf] || !ff.open[bf] || !tf(Lf)) continue;
        const nf = [];
        for (let If = 1; If < HI.LASER_D; If++) {
          const bf = db(ff.focus, ef, If);
          tf(bf) || nf.push(bf)
        }
        If.supports.push(...la(Lf, tf)), 0 === nf.length ? If.free.push(Lf) : (If.blocked.push(Lf), If.gaps.push(...nf))
      }
      return If
    }
    const Qa = HI.LASER_D - .25,
      Ya = 4,
      Aa = 2,
      Sa = 16;
    const Va = {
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
        blendMode: XE.f.Standard,
        soft: !0
      },
      ja = {
        green: Va,
        pink: {
          ...Va,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function Ra(ff, tf) {
      const If = {
        ...tf.params
      };
      for (const [ef, Lf] of Object.entries(null !== (bf = tf.keys) && void 0 !== bf ? bf : {})) {
        var bf;
        If[ef] = ff(Lf)
      }
      return If
    }
    const Pa = "buildAFactory2Game:",
      ya = 2 * HI.LASER_D + 1,
      ma = HI.LASER_D;

    function ha(ff) {
      return ff(`${Pa}colFocusTip`, {
        need: oa(HI.NOVA_FOCUS)
      })
    }

    function va(ff, tf) {
      return ff(tf.key, Ra(ff, tf))
    }

    function Na(ff) {
      const tf = ff.getStatus();
      return {
        status: tf,
        entry: tf ? ff.entryAtRoot(tf.baf2ColAt) : void 0
      }
    }

    function Ga(ff, tf) {
      return {
        left: 100 * (ma + ff) / ya + "%",
        top: 100 * (ma + tf) / ya + "%"
      }
    }

    function Za(ff) {
      let {
        status: tf,
        entry: If
      } = ff;
      const bf = Dt(tf.baf2ColLasers),
        ef = Dt(tf.baf2ColSpots),
        Lf = Dt(tf.baf2ColLive),
        nf = !0 === (null === If || void 0 === If ? void 0 : If.on),
        Ef = HI.LASER_D,
        af = [];
      for (let uf = 0; uf < 4; uf++) {
        const [ff, , tf] = ab[uf];
        if (Lf[uf]) {
          const If = 100 * (Ef - 1) / ya,
            bf = ff + tf > 0 ? 100 * (ma + 1) / ya : 100 * (ma - (Ef - 1)) / ya,
            ef = 100 * (ma + .35) / ya,
            Lf = 30 / ya,
            df = 0 !== ff ? {
              left: `${bf}%`,
              width: `${If}%`,
              top: `${ef}%`,
              height: `${Lf}%`
            } : {
              top: `${bf}%`,
              height: `${If}%`,
              left: `${ef}%`,
              width: `${Lf}%`
            };
          af.push((0, aL.jsx)("i", {
            className: ce()("Baf2ColDiagramBeam", {
              Off: !nf
            }),
            style: df
          }, `beam${uf}`))
        }
        const If = bf[uf] ? "Baf2ColDiagramLaser" : ef[uf] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        af.push((0, aL.jsx)("i", {
          className: If,
          style: Ga(ff * Ef, tf * Ef)
        }, `spot${uf}`))
      }
      for (let uf = 0; uf < 4; uf++) {
        if (bf[uf] || !ef[uf]) continue;
        const [ff, , If] = ab[uf];
        for (const bf of wa(null !== (df = tf.baf2ColGaps) && void 0 !== df ? df : 0, uf)) {
          var df;
          af.push((0, aL.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: Ga(ff * bf, If * bf)
          }, `gap${uf},${bf}`))
        }
      }
      for (const [uf, , Xf] of null !== (sf = null === If || void 0 === If ? void 0 : If.blockers) && void 0 !== sf ? sf : []) {
        var sf, Df, zf;
        const ff = uf - (null !== (Df = null === If || void 0 === If ? void 0 : If.focus[0]) && void 0 !== Df ? Df : 0),
          tf = Xf - (null !== (zf = null === If || void 0 === If ? void 0 : If.focus[2]) && void 0 !== zf ? zf : 0);
        af.push((0, aL.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: Ga(ff, tf)
        }, `block${ff},${tf}`))
      }
      return (0, aL.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [af, (0, aL.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function xa(ff) {
      let {
        status: tf
      } = ff;
      const {
        t: If
      } = (0, ue.B)(), bf = Dt(tf.baf2ColLive).filter(Boolean).length;
      return (0, aL.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, aL.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: ha(If),
          children: If(`${Pa}colLadder`)
        }), (0, aL.jsx)("ul", {
          children: [1, 2, 3, 4].map((ff => (0, aL.jsx)("li", {
            className: ce()({
              On: ff === bf
            }),
            children: If(`${Pa}colLadderChip`, {
              lasers: String(ff),
              time: Xa(ff)
            })
          }, ff)))
        })]
      })
    }

    function ia(ff) {
      let {
        item: tf,
        held: If,
        need: bf,
        cap: ef
      } = ff;
      const {
        t: Lf
      } = (0, ue.B)(), nf = Math.min(If, bf);
      return (0, aL.jsxs)("li", {
        className: ce()("Baf2ColTile", {
          Short: If < bf
        }),
        children: [(0, aL.jsx)(Ma, {
          item: tf
        }), (0, aL.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Lf(`${Pa}colOutOf`, {
            amount: String(nf),
            cap: String(bf)
          })
        }), (0, aL.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, aL.jsx)("i", {
            style: {
              width: 100 * nf / bf + "%"
            }
          })
        }), If > bf && (0, aL.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Lf(`${Pa}colIntakeHeld`, {
            amount: String(If),
            cap: String(ef)
          })
        })]
      })
    }

    function Ma(ff) {
      let {
        item: tf
      } = ff;
      const {
        t: If
      } = (0, ue.B)();
      return (0, aL.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, aL.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, aL.jsx)(oe.c, {
            itemName: tf,
            amount: 0
          })
        }), (0, aL.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Ge.e)(If, tf)
        })]
      })
    }

    function Wa(ff) {
      switch (ff.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function qa(ff) {
      var tf, If, ef;
      let {
        store: Lf,
        close: nf
      } = ff;
      const {
        t: Ef
      } = (0, ue.B)(), af = wn(), {
        status: df,
        entry: sf
      } = function(ff) {
        const [tf, If] = (0, bf.useState)((() => Na(ff)));
        return (0, bf.useEffect)((() => (If(Na(ff)), ff.subscribe((() => {
          If(Na(ff))
        })))), [ff]), tf
      }(Lf), [Df, zf] = (0, bf.useState)(null), uf = null === df || void 0 === df ? void 0 : df.baf2ColHold;
      (0, bf.useEffect)((() => {
        zf(null)
      }), [uf]);
      const Xf = (0, bf.useRef)({
          p: -1,
          n: 0
        }),
        of = null !== (tf = null === df || void 0 === df ? void 0 : df.baf2ColP) && void 0 !== tf ? tf : -1;
      of < Xf.current.p && Xf.current.n++, Xf.current.p = of;
      const Cf = (0, bf.useRef)(null),
        [wf] = (0, bf.useState)((() => {
          return (ff = Lf.heldAtOpen()) === Ib || ff === bb ? {
            key: `${za}colBeltItIn`,
            item: ff
          } : null;
          var ff
        }));
      if (!df) return null;
      const Uf = df.baf2ColMember,
        Jf = df.baf2ColP >= 0,
        rf = function(ff, tf) {
          if (ff.baf2ColP >= 0 && ff.baf2ColDraw > 0) {
            const tf = ff.baf2ColWant > 0 ? Math.min(1, ff.baf2ColDraw / ff.baf2ColWant) : 0;
            return {
              focus: ff.baf2ColFocusPerS * tf,
              draw: ff.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === ff.baf2ColState && tf && tf.draw > 0 ? {
            ...tf,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(df, Cf.current);
      Cf.current = rf.draw > 0 ? rf : null;
      const Tf = "slowed" === df.baf2ColState || "noPower" === df.baf2ColState,
        Of = Ka(df),
        kf = null !== Df && void 0 !== Df ? Df : df.baf2ColHold,
        Kf = function(ff) {
          var tf, If;
          return "idle" === ff.baf2ColRxState ? null : null !== (tf = null === (If = ra(ff)) || void 0 === If ? void 0 : If.fix) && void 0 !== tf ? tf : null
        }(df),
        lf = null === Kf && null === wf ? function(ff) {
          var tf;
          const If = ff.baf2ColSentTo;
          if (!If) return null;
          const bf = null !== (tf = ff.baf2ColSentHeld) && void 0 !== tf ? tf : null;
          return {
            key: null === bf ? `${za}colNovaSentToMachine` : `${za}colNovaSentTo`,
            target: If,
            held: bf
          }
        }(df) : null,
        Bf = Jf ? Ef(`${Pa}colFocusOf`, {
          focus: oa(df.baf2ColP),
          need: oa(HI.NOVA_FOCUS)
        }) : null;
      return (0, aL.jsx)(en.e, {
        close: nf,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, aL.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, aL.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aL.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, aL.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, aL.jsx)(oe.c, {
                  itemName: fb,
                  amount: 0
                })
              }), (0, aL.jsxs)("div", {
                children: [(0, aL.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Ge.e)(Ef, fb)
                }), (0, aL.jsx)("p", {
                  children: va(Ef, Ta(df))
                })]
              })]
            }), (0, aL.jsx)(Ln.o, {
              onClick: nf
            })]
          }), (0, aL.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, aL.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, aL.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, aL.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Ef(ka(df), {
                    time: null === Of ? "" : nL(Ef, Of)
                  })
                }), (0, aL.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, aL.jsx)("i", {
                    style: {
                      width: (Jf ? 100 * df.baf2ColP / HI.NOVA_FOCUS : 0) + "%"
                    }
                  }, Xf.current.n)
                }), (0, aL.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, aL.jsxs)("span", {
                    title: ha(Ef),
                    children: [(0, aL.jsx)("b", {
                      children: oa(rf.focus)
                    }), " ", Ef(`${Pa}colFocusPerS`)]
                  }), (0, aL.jsxs)("span", {
                    className: ce()("Baf2ColDraw", {
                      Short: Tf
                    }),
                    children: [(0, aL.jsx)(Xe.b, {
                      name: "bolt"
                    }), Tf ? Ef(`${Pa}colDrawOf`, {
                      draw: oa(df.baf2ColDraw),
                      want: oa(df.baf2ColWant)
                    }) : Ef(`${Pa}colPowerPerS`, {
                      rate: oa(rf.draw)
                    })]
                  }), null !== Bf && (0, aL.jsx)("span", {
                    className: "Soft",
                    children: Bf
                  })]
                })]
              }), (0, aL.jsx)("p", {
                className: ce()("Baf2ColState", Wa(df)),
                children: va(Ef, Oa(df))
              }), null !== Kf && (0, aL.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Ef(Kf)
              }), null === Kf && null !== wf && (0, aL.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Ef(wf.key, {
                  item: (0, Ge.e)(Ef, wf.item)
                })
              }), lf && (0, aL.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Ef(lf.key, {
                  target: (0, Ge.e)(Ef, lf.target),
                  amount: String(null !== (If = lf.held) && void 0 !== If ? If : 0)
                })
              }), (0, aL.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, aL.jsx)(ia, {
                  item: Ib,
                  held: df.baf2ColSa,
                  need: HI.NOVA_SA,
                  cap: HI.SA_CAP
                }), (0, aL.jsx)(ia, {
                  item: bb,
                  held: df.baf2ColGd,
                  need: HI.NOVA_GD,
                  cap: HI.GD_CAP
                }), (0, aL.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, aL.jsx)(Ma, {
                    item: "Nova Matter"
                  }), (0, aL.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Ef(`${Pa}colNovaHeld`, {
                      amount: String(df.baf2ColOut),
                      cap: String(HI.OUT_CAP)
                    })
                  }), Uf && (0, aL.jsx)(Ln.q, {
                    className: "Baf2ColTake",
                    disabled: 0 === df.baf2ColOut,
                    onClick: () => {
                      af.send(ut, {
                        baf2ColAt: df.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: Ef(`${Pa}colTake`)
                  })]
                })]
              }), Uf && (0, aL.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": kf,
                className: ce()("Baf2ColHold", {
                  On: kf
                }),
                onClick: ff => {
                  ff.detail > 0 && ff.currentTarget.blur(), zf(!kf), af.send(ut, {
                    baf2ColAt: df.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !kf
                  })
                },
                children: [(0, aL.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, aL.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, aL.jsx)("b", {
                    children: Ef(`${Pa}colHold`)
                  }), (0, aL.jsx)("span", {
                    children: Ef(`${Pa}colHoldNote`)
                  })]
                })]
              })]
            }), (0, aL.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, aL.jsx)(Za, {
                status: df,
                entry: sf
              }), (0, aL.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Ja(df.baf2ColLasers, df.baf2ColSpots, df.baf2ColLive, rf.beamsOn, null !== (ef = df.baf2ColGaps) && void 0 !== ef ? ef : 0).map((ff => (0, aL.jsxs)("li", {
                  className: ff.tone,
                  children: [(0, aL.jsx)("b", {
                    children: va(Ef, ff.title)
                  }), null !== ff.hint && (0, aL.jsx)("span", {
                    children: va(Ef, ff.hint)
                  })]
                }, ff.dir)))
              }), (0, aL.jsx)(xa, {
                status: df
              })]
            })]
          })]
        })
      })
    }
    const ga = "buildAFactory2Game:",
      pa = 36e5,
      Fa = 864e5;

    function Ha(ff, tf, If) {
      return Math.max(0, Math.ceil((ff + tf - Math.max(If, ff)) / 1e3))
    }

    function fd(ff) {
      return ff.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function td(ff) {
      return "Homestead" === ff
    }

    function Id(ff) {
      return function(ff) {
        let tf = 0;
        for (const If of ff) {
          const ff = /^Island ([1-9]\d{0,5})$/.exec(If);
          ff && (tf = Math.max(tf, Number(ff[1])))
        }
        return `Island ${tf+1}`
      }(ff.map((ff => ff.baf2IslandName)))
    }

    function bd(ff, tf) {
      return function(ff) {
        return `${ga}islandsBlocked${ff[0].toUpperCase()}${ff.slice(1)}`
      }("degraded" === ff && 0 === tf ? "stuck" : ff)
    }

    function ed(ff) {
      return ff.filter((ff => {
        var tf;
        return !ff.baf2IslandActive && void 0 === ff.baf2IslandUnreadable && void 0 === (null === (tf = ff.baf2IslandCoop) || void 0 === tf ? void 0 : tf.baf2CoopState)
      })).length
    }

    function Ld(ff) {
      return "coopMoving" === ff || "coopUnreachable" === ff
    }

    function nd(ff, tf) {
      const If = tf > 0;
      return {
        change: null === ff && !If,
        switch: (null === ff || "degraded" === ff || Ld(ff)) && !If,
        rename: "loading" !== ff && "degraded" !== ff && "stuck" !== ff
      }
    }

    function Ed(ff, tf) {
      return void 0 === ff || "corrupt" === ff && tf
    }
    const dd = Te.e + 15e3;

    function cd(ff, tf, If) {
      if (null !== ff && void 0 !== ff && ff.untilGone) {
        var bf;
        return !("dismiss" === ff.untilGone && void 0 === (null === (bf = tf.baf2IslandCoop) || void 0 === bf ? void 0 : bf.baf2CoopState)) && If - ff.atMs < dd
      }
      return void 0 !== ff && If - ff.atMs < Te.e && tf.baf2IslandName === ff.from
    }

    function sd(ff) {
      return "core" === (null === ff || void 0 === ff ? void 0 : ff.kind) ? ff.core : "islands" === (null === ff || void 0 === ff ? void 0 : ff.kind) ? ff.backToCore : void 0
    }

    function Dd(ff) {
      return `\0${ff}\0`
    }

    function zd(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const bf = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Lf of Object.keys(If)) bf[Lf] = Dd(Lf);
      let ef = Object.keys(bf).length > 0 ? ff(tf, bf) : ff(tf);
      for (const [Lf, nf] of Object.entries(If)) ef = ef.split(Dd(Lf)).join(nf);
      return ef
    }

    function ud(ff, tf) {
      return ff ? tf ? "enabled" : "disabled" : "hidden"
    }
    const Xd = {
      removed: `${ga}islandsCoopRemoved`,
      deleted: `${ga}islandsCoopDeleted`,
      notReady: `${ga}islandsCoopNotReady`,
      gone: `${ga}islandsCoopGone`
    };

    function od(ff) {
      var tf;
      return "member" !== (null === (tf = ff.baf2IslandCoop) || void 0 === tf ? void 0 : tf.baf2CoopRole) && "newer" !== ff.baf2IslandUnreadable
    }

    function Cd(ff, tf, If, bf, ef, Lf) {
      const nf = ff.baf2IslandActive,
        Ef = ff.baf2IslandUnreadable,
        af = ff.baf2IslandCoop,
        df = function(ff, tf, If) {
          return {
            switch: ff.switch && void 0 === tf,
            delete: ff.change && Ed(tf, If)
          }
        }(tf, Ef, bf),
        sf = nf && void 0 !== af && void 0 === af.baf2CoopState && "coopUnreachable" === Lf,
        Df = {
          switch: ud((!nf || sf) && void 0 === Ef, sf || df.switch),
          switchLabel: sf ? "tryAgain" : "switch",
          rename: ud(!0, tf.rename),
          delete: ud(!nf, df.delete),
          deleteWaits: !nf && Ed(Ef, bf),
          people: ud(void 0 !== ff.baf2IslandInvitable || ef && nf && void 0 === Ef && void 0 === af, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        zf = !nf && df.delete;
      if (void 0 === af) return If ? {
        ...Df,
        delete: ud(!nf, !1),
        deleteWaits: !1,
        note: zf ? {
          key: `${ga}islandsCoopKeepOwn`
        } : null
      } : Df;
      const uf = af.baf2CoopState,
        Xf = af.baf2CoopMembers.length > 1,
        of = {
          ...Df,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== uf && "member" === af.baf2CoopRole) return {
        ...of,
        dismiss: ud(!0, tf.rename),
        note: {
          key: Xd[uf],
          names: {
            owner: af.baf2CoopOwner
          }
        }
      };
      if (void 0 !== uf) {
        let ff = {
          key: `${ga}islandsCoopOwnLost`
        };
        return zf && Xf ? ff = {
          key: `${ga}islandsCoopDeleteMembers`
        } : zf && If && (ff = {
          key: `${ga}islandsCoopKeepOwn`
        }), {
          ...of,
          delete: ud(!nf, df.delete && !Xf && !If),
          deleteWaits: Df.deleteWaits && !Xf && !If,
          note: ff
        }
      }
      if ("member" === af.baf2CoopRole) return {
        ...Df,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: ud(!0, nf ? tf.switch : tf.rename)
      };
      const Cf = af.baf2CoopManageHere;
      let wf = null;
      var Uf;
      Cf || nf ? zf && Xf ? wf = {
        key: `${ga}islandsCoopDeleteMembers`
      } : zf && If && (wf = {
        key: `${ga}islandsCoopKeepOwn`
      }) : wf = {
        key: null !== (Uf = af.baf2CoopLeft) && void 0 !== Uf && Uf.length ? `${ga}islandsCoopManageThereClaim` : `${ga}islandsCoopManageThere`
      };
      return {
        ...Df,
        rename: ud(!0, tf.rename && Cf),
        delete: ud(!nf, df.delete && !Xf && !If),
        deleteWaits: Df.deleteWaits && !Xf && !If,
        people: "enabled",
        peopleLabel: "players",
        unshare: ud(Cf && nf && !Xf, tf.change),
        remove: Cf,
        note: wf
      }
    }

    function wd(ff) {
      var tf;
      const If = ff.baf2IslandCoop;
      if ("owner" !== (null === If || void 0 === If ? void 0 : If.baf2CoopRole) || void 0 !== If.baf2CoopState || null === (tf = If.baf2CoopLeft) || void 0 === tf || !tf.length) return null;
      const bf = ff.baf2IslandActive && If.baf2CoopManageHere;
      return {
        left: If.baf2CoopLeft,
        claim: bf,
        goThere: !bf && If.baf2CoopManageHere
      }
    }

    function Ud(ff) {
      return ff.baf2CoopMembers.length >= ff.baf2CoopMax
    }

    function Jd(ff, tf, If) {
      return void 0 !== ff && tf < ff.answer && If - ff.atMs < Te.e
    }
    const rd = "buildAFactory2Game:";

    function Td(ff, tf) {
      return {
        onKeyDown: If => {
          If.stopPropagation(), If.nativeEvent.isComposing || 229 === If.nativeEvent.keyCode || ("Enter" === If.key ? (If.preventDefault(), ff()) : "Escape" === If.key && (If.preventDefault(), tf()))
        }
      }
    }

    function Od(ff) {
      return {
        onKeyDown: tf => {
          "Escape" !== tf.key || tf.nativeEvent.isComposing || (tf.preventDefault(), tf.stopPropagation(), ff())
        }
      }
    }

    function kd(ff) {
      ff.currentTarget.select()
    }

    function Kd(ff, tf) {
      (0, bf.useEffect)((() => {
        var If;
        ff && (null === (If = tf.current) || void 0 === If || If.scrollIntoView({
          block: "nearest"
        }))
      }), [ff, tf])
    }

    function ld(ff) {
      const [tf, If] = (0, bf.useState)(null);
      return (0, bf.useEffect)((() => {
        const tf = document.querySelector(".UiRequests"),
          bf = ff.current;
        if (!tf || !bf || "undefined" === typeof ResizeObserver) return;
        const ef = () => {
          const ff = tf.getBoundingClientRect(),
            ef = bf.getBoundingClientRect(),
            Lf = bf.parentElement,
            nf = Lf && parseFloat(getComputedStyle(Lf).paddingTop) || 0,
            Ef = function(ff, tf, If, bf) {
              if (!ff || ff.height <= 0 || ff.right <= tf.left || ff.left >= tf.right) return null;
              const ef = Math.max(bf, ff.bottom + 8);
              return {
                marginTop: Math.round(ef - bf),
                maxHeight: Math.max(0, Math.floor(If - ef - bf))
              }
            }(ff, ef, window.innerHeight, nf);
          If((ff => (null === ff || void 0 === ff ? void 0 : ff.marginTop) === (null === Ef || void 0 === Ef ? void 0 : Ef.marginTop) && (null === ff || void 0 === ff ? void 0 : ff.maxHeight) === (null === Ef || void 0 === Ef ? void 0 : Ef.maxHeight) ? ff : Ef))
        };
        ef();
        const Lf = new ResizeObserver(ef);
        return Lf.observe(tf), window.addEventListener("resize", ef), () => {
          Lf.disconnect(), window.removeEventListener("resize", ef)
        }
      }), [ff]), tf
    }

    function Bd() {
      (0, bf.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Qd(ff) {
      (0, bf.useEffect)((() => {
        var tf;
        null === (tf = ff.current) || void 0 === tf || tf.focus()
      }), [ff])
    }

    function Yd(ff) {
      const [tf, If] = (0, bf.useState)(Date.now);
      return (0, bf.useEffect)((() => {
        const tf = window.setInterval((() => {
          If(Date.now())
        }), ff);
        return () => {
          window.clearInterval(tf)
        }
      }), [ff]), tf
    }

    function Ad(ff) {
      let {
        tier: tf,
        t: If
      } = ff;
      const {
        kind: bf,
        short: ef
      } = Cf(tf), Lf = uf(tf, Xf), nf = If(`${rd}${Lf.key}`, {
        ...Lf.params,
        name: If(`${rd}${wf(tf).nameKey}`)
      });
      return (0, aL.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, aL.jsx)("span", {
          className: ce()("Baf2IslandTierPip", {
            Stage: "tier" !== bf
          }),
          "aria-hidden": "true",
          children: ef
        }), nf]
      })
    }

    function Sd(ff) {
      let {
        note: tf,
        className: If,
        t: bf
      } = ff;
      return (0, aL.jsx)("p", {
        className: ce()("Baf2IslandNote", If),
        children: zd(bf, tf.key, tf.names, tf.params)
      })
    }
    const Vd = "buildAFactory2Game:";

    function jd(ff) {
      let {
        message: tf,
        arrivedAtMs: If,
        close: ef,
        leave: Lf
      } = ff;
      const nf = wn(),
        {
          t: Ef
        } = (0, ue.B)(),
        af = Yd(1e3),
        df = (0, bf.useRef)(null);
      Bd(), (0, bf.useEffect)((() => {
        var ff;
        null === (ff = df.current) || void 0 === ff || ff.focus()
      }), []);
      const sf = Ha(If, tf.baf2TransferInMs, af),
        Df = If + tf.baf2TransferInMs - 1e3,
        [zf, uf] = (0, bf.useState)(null);
      (0, bf.useEffect)((() => {
        const ff = window.setTimeout((() => {
          uf(Df)
        }), Math.max(0, Df - Date.now()));
        return () => {
          window.clearTimeout(ff)
        }
      }), [Df]);
      const Xf = zf === Df || af >= Df,
        of = tf.baf2TransferIsland,
        Cf = tf.baf2TransferOwner;
      return (0, aL.jsx)(en.e, {
        close: ef,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, aL.jsxs)("section", {
          ref: df,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, aL.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aL.jsxs)("div", {
              children: [(0, aL.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Cf ? zd(Ef, `${Vd}islandsTransferOwn`, {
                  island: of
                }) : zd(Ef, `${Vd}islandsTransfer`, {
                  island: of,
                  owner: Cf
                })
              }), (0, aL.jsx)("p", {
                children: Xf ? Ef(`${Vd}islandsTransferNow`) : Ef(`${Vd}islandsTransferIn`, {
                  time: nL(Ef, sf)
                })
              })]
            }), (0, aL.jsx)(Ln.o, {
              ariaLabel: Ef(`${Vd}islandsClose`),
              onClick: ef
            })]
          }), !Xf && (0, aL.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, aL.jsx)("p", {
              className: "Baf2TransferNote",
              children: Ef(`${Vd}islandsTransferNote`)
            }), (0, aL.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, aL.jsx)(Ln.i, {
                onClick: () => {
                  nf.send(et, {
                    baf2CoopAction: "stay"
                  }), Lf()
                },
                children: Ef(`${Vd}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Rd = If(1761),
      Pd = If(1312),
      yd = If.n(Pd);
    const md = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const hd = "buildAFactory2Game:",
      vd = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Nd(ff, tf, If) {
      return void 0 === tf ? If : "string" === typeof tf ? tf : Array.isArray(tf) ? tf.map((tf => "string" === typeof tf ? tf : "translationKey" in tf ? ff(tf.translationKey) : "")).join("") : ff(tf.translationKey)
    }

    function Gd(ff) {
      const tf = {};
      for (const [If, bf] of Object.entries(null !== ff && void 0 !== ff ? ff : {})) tf[If] = bf < 0 ? LL(bf) : bf.toLocaleString("en-US");
      return tf
    }

    function Zd(ff, tf) {
      const If = tf ? "touch" : "mouse";
      return {
        use: ff(`${hd}lookUse_${If}`),
        Use: ff(`${hd}lookUseStart_${If}`)
      }
    }
    const xd = (0, bf.memo)((function(ff) {
      let {
        item: tf
      } = ff;
      return (0, aL.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, aL.jsx)(oe.c, {
          itemName: tf,
          amount: 0
        })
      })
    }));

    function Md(ff) {
      let {
        label: tf,
        percent: If,
        progress: bf
      } = ff;
      return (0, aL.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, aL.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${tf}: ${bf}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": If,
          children: (0, aL.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${If}%`
            }
          })
        }), (0, aL.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: bf
        })]
      })
    }

    function Wd(ff) {
      let {
        chips: tf
      } = ff;
      return (0, aL.jsx)("span", {
        className: "Baf2QuestChips",
        children: tf.map((ff => {
          let [tf, If, bf] = ff;
          const ef = If >= bf;
          return (0, aL.jsxs)("span", {
            className: ce()("Baf2QuestChip", {
              Met: ef
            }),
            children: [(0, aL.jsx)(xd, {
              item: tf
            }), (0, aL.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: ef ? `\u2713${bf}` : `${If}/${bf}`
            })]
          }, tf)
        }))
      })
    }

    function qd(ff, tf) {
      const {
        key: If,
        params: bf
      } = uf(tf, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return ff(`${hd}${If}`, {
        ...bf,
        name: ff(`${hd}${wf(tf).nameKey}`)
      })
    }

    function gd(ff) {
      let {
        core: tf,
        t: If
      } = ff;
      const [bf, ef] = tf, Lf = ef > 0 ? Math.floor(100 * bf / ef) : 100;
      return (0, aL.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": If(`${hd}questCoreLabel`, {
          have: String(bf),
          need: String(ef)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Lf,
        children: [(0, aL.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: If(`${hd}questCore`, {
            percent: String(Lf)
          })
        }), (0, aL.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, aL.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Lf}%`
            }
          })
        })]
      })
    }

    function pd(ff) {
      let {
        rows: tf,
        t: If
      } = ff;
      const bf = tf.filter((ff => ff.done)).length;
      return (0, aL.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": If(`${hd}questStepsProgress`, {
          done: String(bf),
          total: String(tf.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": tf.length,
        "aria-valuenow": bf,
        children: tf.map((ff => (0, aL.jsx)("span", {
          className: ce()("Baf2QuestSegment", {
            Done: ff.done,
            Current: ff.current
          })
        }, ff.id)))
      })
    }
    const Fd = (0, bf.memo)(fc, Hd);

    function Hd(ff, tf) {
      const If = If => ff.view.itemNames[If] === tf.view.itemNames[If];
      return ff.t === tf.t && ff.extra === tf.extra && (null === ff.row.item || If(ff.row.item)) && ff.row.madeFor.every(If) && ff.row.also.every(If) && yd()(ff.row, tf.row)
    }

    function fc(ff) {
      let {
        row: tf,
        view: If,
        t: bf,
        extra: ef
      } = ff;
      const {
        isTouchScreen: Lf
      } = (0, Ee.m)(["isTouchScreen"]), nf = tf.item ? function(ff, tf, If) {
        return 1 !== If && md.has(ff) ? ze(tf) : null
      }(tf.key, tf.item, tf.total) : null, Ef = nf ? bf(nf) : tf.item ? Nd(bf, If.itemNames[tf.item], tf.item) : "", af = tf.also.map((ff => Nd(bf, If.itemNames[ff], ff))), df = af.join(", "), sf = function(ff, tf) {
        var If;
        return tf.length < 2 ? null !== (If = tf[0]) && void 0 !== If ? If : "" : ff(`${hd}listAnd`, {
          rest: tf.slice(0, -1).join(ff(`${hd}listComma`)),
          last: tf[tf.length - 1]
        })
      }(bf, [Ef, ...af]), Df = bf(`${hd}${tf.key}`, {
        ...Zd(bf, Lf),
        ...Gd(tf.params),
        item: Ef,
        also: df,
        itemList: sf,
        total: String(tf.total)
      }), [zf, ...uf] = Df.split("\n"), Xf = tf.total > 1 && !tf.done && !tf.away;
      return (0, aL.jsxs)("li", {
        className: ce()("Baf2QuestStep", {
          Done: tf.done,
          Current: tf.current,
          JustFinished: tf.justFinished,
          Away: tf.away
        }),
        children: [!tf.done && null !== tf.item && (0, aL.jsx)(xd, {
          item: tf.item
        }), (tf.done || null === tf.item) && (0, aL.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: tf.done ? "\u2713" : "\u25cb"
        }), (0, aL.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, aL.jsx)("strong", {
            children: zf
          }), uf.length > 0 && (0, aL.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: uf.join(" ")
          }), !tf.done && tf.madeFor.length > 0 && (0, aL.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: bf("buildAFactory2Game:questRowFor", {
              items: tf.madeFor.map((ff => Nd(bf, If.itemNames[ff], ff))).join(" \u2192 ")
            })
          }), Xf && (0, aL.jsx)(Md, {
            label: zf,
            percent: Math.round(100 * tf.amount / tf.total),
            progress: `${tf.amount.toLocaleString("en-US")}/${tf.total.toLocaleString("en-US")}`
          }), !tf.done && !tf.away && tf.chips && tf.chips.length > 0 && (0, aL.jsx)(Wd, {
            chips: tf.chips
          }), ef]
        })]
      })
    }
    const tc = "buildAFactory2Game:",
      Ic = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      bc = {
        on: `${tc}tutorialButtonOn`,
        hud: `${tc}tutorialButtonHud`,
        off: `${tc}tutorialButtonOff`
      },
      ec = {
        on: `${tc}tutorialPickedOn`,
        hud: `${tc}tutorialPickedHud`,
        off: `${tc}tutorialPickedOff`
      };
    class Lc {
      constructor(ff, tf, If) {
        this.requests = ff, this.quests = tf, this.toasts = If
      }
      next() {
        const ff = function(ff) {
            return Yf[(Yf.indexOf(ff) + 1) % Yf.length]
          }(this.quests.get().tutorial),
          tf = this.quests.setTutorial(ff);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: ff,
          baf2TutorialSeq: tf
        }), this.toasts.show({
          baf2ToastText: [(0, Zf.ud)({
            translationKey: ec[ff]
          }, Zf.z.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function nc(ff, tf) {
      let [If, bf] = tf;
      return ff(`${hd}${If}`, Gd(bf))
    }

    function Ec(ff) {
      let [tf, If] = ff;
      return tf + JSON.stringify(If)
    }

    function ac(ff) {
      let {
        goal: tf,
        t: If
      } = ff;
      return tf ? (0, aL.jsx)("span", {
        className: "Baf2BookGoal",
        children: If(`${hd}${tf}`)
      }) : null
    }

    function dc(ff) {
      let {
        view: tf,
        t: If
      } = ff;
      if (!tf.name) return null;
      const bf = Ae(tf.rows);
      return (0, aL.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, aL.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: If(`${hd}currentQuest`)
        }), (0, aL.jsx)("strong", {
          className: "Baf2BookTitle",
          children: nc(If, tf.name)
        }), (0, aL.jsx)(ac, {
          goal: tf.goal,
          t: If
        }), bf.length > 1 && (0, aL.jsx)(pd, {
          rows: bf,
          t: If
        }), (0, aL.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: tf.rows.map((ff => (0, aL.jsx)(Fd, {
            row: ff,
            view: tf,
            t: If
          }, ff.id)))
        }), tf.reward && (0, aL.jsxs)("span", {
          className: "Baf2BookReward",
          children: [If(`${hd}questReward`), (0, aL.jsx)(xd, {
            item: tf.reward
          }), Nd(If, tf.itemNames[tf.reward], tf.reward)]
        })]
      })
    }

    function cc(ff) {
      let {
        quest: tf,
        upcoming: If,
        t: bf
      } = ff;
      return (0, aL.jsxs)("li", {
        className: ce()("Baf2BookQuest", {
          Done: tf[3],
          Upcoming: If
        }),
        children: [(0, aL.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: tf[3] ? "\u2713" : "\u25cb"
        }), (0, aL.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, aL.jsx)("strong", {
            className: "Baf2BookTitle",
            children: nc(bf, tf)
          }), (0, aL.jsx)(ac, {
            goal: tf[2],
            t: bf
          })]
        })]
      })
    }

    function sc(ff) {
      let {
        done: tf,
        total: If,
        t: bf
      } = ff;
      const ef = If > 0 ? Math.round(100 * tf / If) : 0,
        Lf = bf(`${hd}questBookChapterProgress`, {
          done: String(tf),
          total: String(If)
        });
      return (0, aL.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, aL.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Lf,
          "aria-valuemin": 0,
          "aria-valuemax": If,
          "aria-valuenow": tf,
          children: (0, aL.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${ef}%`
            }
          })
        }), (0, aL.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Lf
        })]
      })
    }

    function Dc(ff) {
      let {
        view: tf,
        tier: If,
        quests: bf,
        t: ef
      } = ff;
      const Lf = If === tf.tier,
        nf = (null !== bf && void 0 !== bf ? bf : []).filter((ff => !ff[4])),
        Ef = (null !== bf && void 0 !== bf ? bf : []).filter((ff => ff[4])),
        af = nf.filter((ff => ff[3])).length,
        df = Lf && tf.name ? Ec(tf.name) : null,
        sf = nf.findIndex((ff => !ff[3] && Ec(ff) === df));
      return (0, aL.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, aL.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, aL.jsx)("h3", {
            children: qd(ef, If)
          }), nf.length > 0 && (0, aL.jsx)(sc, {
            done: af,
            total: nf.length,
            t: ef
          }), Lf && tf.core && (0, aL.jsx)(gd, {
            core: tf.core,
            t: ef
          })]
        }), (0, aL.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === bf && Lf && (0, aL.jsx)(dc, {
            view: tf,
            t: ef
          }), nf.map(((ff, If) => If === sf ? (0, aL.jsx)(dc, {
            view: tf,
            t: ef
          }, Ec(ff)) : (0, aL.jsx)(cc, {
            quest: ff,
            upcoming: !ff[3],
            t: ef
          }, Ec(ff))))]
        }), Lf && tf.side && (0, aL.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, aL.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: ef(`${hd}questSide`)
          }), (0, aL.jsx)("strong", {
            className: "Baf2BookTitle",
            children: nc(ef, tf.side.name)
          }), (0, aL.jsx)(ac, {
            goal: tf.side.goal,
            t: ef
          }), (0, aL.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, aL.jsx)(Fd, {
              row: tf.side.row,
              view: tf,
              t: ef
            })
          })]
        }), Ef.length > 0 && (0, aL.jsxs)(aL.Fragment, {
          children: [(0, aL.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: ef(`${hd}questBookSidesDone`)
          }), (0, aL.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Ef.map((ff => (0, aL.jsx)(cc, {
              quest: ff,
              upcoming: !1,
              t: ef
            }, Ec(ff))))
          })]
        })]
      })
    }

    function zc(ff) {
      var tf, If, Lf;
      let {
        store: nf,
        tutorial: Ef,
        close: af
      } = ff;
      const {
        t: df
      } = (0, ue.B)(), Df = (0, Rd.f)(Oe, nf.get()), zf = null !== (tf = Df.tier) && void 0 !== tf ? tf : 1, [uf, Xf] = (0, bf.useState)(null), wf = (null === uf || void 0 === uf ? void 0 : uf.at) === zf ? uf.tier : zf, Uf = (0, bf.useRef)(null), Jf = null !== Df.chapters;
      (0, bf.useEffect)((() => {
        var ff;
        Uf.current && (Uf.current.scrollTop = 0);
        const tf = null === (ff = Uf.current) || void 0 === ff ? void 0 : ff.querySelector(".Baf2BookQuest.Current");
        if (Uf.current && tf) {
          const ff = tf.getBoundingClientRect().bottom - Uf.current.getBoundingClientRect().bottom;
          ff > 0 && (Uf.current.scrollTop += Math.min(ff, tf.getBoundingClientRect().top - Uf.current.getBoundingClientRect().top))
        }
      }), [wf, Jf]);
      const rf = null === (If = Df.chapters) || void 0 === If ? void 0 : If.find((ff => {
        let [tf] = ff;
        return tf === wf
      }));
      return (0, aL.jsx)(en.e, {
        close: af,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, aL.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: vd,
          children: [(0, aL.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aL.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: df(`${hd}questBookTitle`)
            }), (0, aL.jsx)(Ln.q, {
              className: "Baf2BookTutorialButton",
              disabled: !Df.tutorialKnown,
              ariaLabel: df(bc[Df.tutorial]),
              title: df(bc[Df.tutorial]),
              onClick: () => {
                Ef.next()
              },
              children: (0, aL.jsx)(Xe.b, {
                name: Ic[Df.tutorial]
              })
            }), (0, aL.jsx)(Ln.o, {
              onClick: af
            })]
          }), (0, aL.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": df(`${hd}questBookChapters`),
            "data-pad-initial-area": !0,
            children: ef.slice(0, sf()).map(((ff, tf) => {
              const If = tf + 1,
                {
                  kind: bf,
                  short: ef
                } = Cf(If),
                Lf = of(If, zf),
                nf = Lf ? df(`${hd}coreAtomicHidden`) : qd(df, If);
              return (0, aL.jsx)("li", {
                children: (0, aL.jsx)("button", {
                  type: "button",
                  className: ce()({
                    Stage: "tier" !== bf,
                    Atomic: "atomic" === bf,
                    Current: If === zf,
                    Selected: If === wf
                  }),
                  disabled: If > zf,
                  "aria-pressed": If === wf,
                  "aria-label": nf,
                  title: Lf ? void 0 : nf,
                  onClick: () => {
                    Xf({
                      tier: If,
                      at: zf
                    })
                  },
                  children: Lf ? "?" : ef
                })
              }, ff.nameKey)
            }))
          }), (0, aL.jsxs)("div", {
            ref: Uf,
            className: "Baf2BookBody",
            children: [Qe(Df) && wf === zf && (0, aL.jsx)("p", {
              className: "Baf2BookEmpty",
              children: df(`${hd}questBookAllDone`)
            }), (0, aL.jsx)(Dc, {
              view: Df,
              tier: wf,
              quests: null !== (Lf = null === rf || void 0 === rf ? void 0 : rf[1]) && void 0 !== Lf ? Lf : null,
              t: df
            })]
          })]
        })
      })
    }
    const uc = "buildAFactory2Game:";

    function Xc(ff) {
      let {
        tiers: tf,
        from: If,
        tier: bf,
        shown: ef,
        wz: Lf
      } = ff;
      const {
        t: nf
      } = (0, ue.B)(), Ef = tf.map(((ff, tf) => {
        const Ef = If + tf,
          {
            kind: af,
            short: df
          } = Cf(Ef),
          sf = of(Ef, bf);
        return (0, aL.jsx)("li", {
          children: (0, aL.jsx)("button", {
            type: "button",
            className: ce()({
              Stage: "tier" !== af,
              Silhouette: sf,
              Reached: Ef <= bf,
              Current: Ef === bf,
              Next: Ef === bf + 1,
              Selected: Ef === ef
            }),
            disabled: sf,
            "aria-pressed": Ef === ef,
            "aria-label": sf ? nf(`${uc}coreAtomicHidden`) : void 0,
            title: sf ? void 0 : nf(`${uc}${ff.nameKey}`),
            onClick: () => {
              Lf(Ef)
            },
            children: sf ? "?" : df
          })
        }, ff.nameKey)
      }));
      return (0, aL.jsx)(aL.Fragment, {
        children: Ef
      })
    }

    function oc(ff) {
      let {
        id: tf,
        label: If,
        tiers: bf,
        from: ef,
        ...Lf
      } = ff;
      return (0, aL.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, aL.jsx)("span", {
          id: tf,
          className: "Baf2CoreLadderLabel",
          children: If
        }), (0, aL.jsx)("ol", {
          "aria-labelledby": tf,
          children: (0, aL.jsx)(Xc, {
            ...Lf,
            tiers: bf,
            from: ef
          })
        })]
      })
    }

    function Cc(ff) {
      const {
        t: tf
      } = (0, ue.B)(), If = ef.findIndex((ff => void 0 !== ff.stage)), bf = ef.findIndex((ff => void 0 !== ff.reactorTier)), Lf = If < 0 ? ef : ef.slice(0, If), nf = If < 0 ? [] : ef.slice(If, bf < 0 ? void 0 : bf), af = bf < 0 || !Ef() ? [] : ef.slice(bf);
      return (0, aL.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, aL.jsx)(oc, {
          ...ff,
          id: "baf2CoreTiersLabel",
          label: tf(`${uc}coreTiersLabel`),
          tiers: Lf,
          from: 1
        }), nf.length > 0 && (0, aL.jsx)(oc, {
          ...ff,
          id: "baf2CoreStagesLabel",
          label: tf(`${uc}coreStagesLabel`),
          tiers: nf,
          from: If + 1
        }), af.length > 0 && (0, aL.jsx)(oc, {
          ...ff,
          id: "baf2CoreAtomicLabel",
          label: tf(`${uc}coreAtomicLabel`),
          tiers: af,
          from: bf + 1
        })]
      })
    }
    const wc = "buildAFactory2Game:";

    function Uc(ff) {
      let {
        item: tf,
        itemNames: If,
        children: bf
      } = ff;
      return (0, aL.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, aL.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, aL.jsx)(oe.c, {
            itemName: tf,
            amount: 0
          })
        }), (0, aL.jsx)(Ce.d, {
          text: If[tf]
        }), bf]
      })
    }

    function Jc(ff) {
      const tf = new Map;
      for (const {
          block: bf
        }
        of ff.newDeposits) {
        var If;
        tf.set(bf, (null !== (If = tf.get(bf)) && void 0 !== If ? If : 0) + 1)
      }
      return [...tf]
    }

    function rc(ff) {
      let {
        value: tf,
        label: If,
        more: bf
      } = ff;
      return (0, aL.jsxs)("li", {
        children: [(0, aL.jsx)("strong", {
          children: tf
        }), (0, aL.jsx)("span", {
          children: If
        }), bf > 0 && (0, aL.jsxs)("em", {
          children: ["+", bf]
        })]
      })
    }

    function Tc(ff) {
      let {
        items: tf,
        itemNames: If
      } = ff;
      const {
        t: ef
      } = (0, ue.B)(), [Lf, nf] = (0, bf.useState)(null), Ef = null !== Lf && tf.includes(Lf) ? Lf : null;
      return (0, aL.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, aL.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: ef(`${wc}coreRewardUnlocks`)
        }), (0, aL.jsx)("ul", {
          children: tf.map((ff => (0, aL.jsx)("li", {
            children: (0, aL.jsx)("button", {
              type: "button",
              className: ce()("Baf2PanelIcon", {
                Picked: ff === Ef
              }),
              title: (0, Ge.e)(ef, ff),
              "aria-label": (0, Ge.e)(ef, ff),
              "aria-pressed": ff === Ef,
              onClick: () => {
                nf(ff === Ef ? null : ff)
              },
              children: (0, aL.jsx)(oe.c, {
                itemName: ff,
                amount: 0
              })
            })
          }, ff)))
        }), (0, aL.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Ef && (0, aL.jsxs)(aL.Fragment, {
            children: [(0, aL.jsx)(Ce.d, {
              text: If[Ef]
            }), " \xb7 ", (0, aL.jsx)(Ce.d, {
              text: If[Bf(Ef)]
            })]
          }), null === Ef && ef(`${wc}coreRecipeTap`)]
        })]
      })
    }

    function Oc(ff) {
      var tf, If;
      let {
        def: bf,
        tier: ef,
        itemNames: Lf
      } = ff;
      const {
        t: nf
      } = (0, ue.B)(), Ef = ef > 1 ? wf(ef - 1) : void 0, af = Math.round(2 * bf.islandRadius), df = Ef ? Math.round(2 * Ef.islandRadius) : af, sf = ef >= 3 ? ub(ef) : null;
      return (0, aL.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, aL.jsxs)("ul", {
          className: ce()("Baf2CoreStats", {
            Four: null !== sf
          }),
          children: [(0, aL.jsx)(rc, {
            value: `${af}\xd7${af}`,
            label: nf(`${wc}coreStatIsland`),
            more: af - df
          }), (0, aL.jsx)(rc, {
            value: String(bf.machineAllowance),
            label: nf(`${wc}coreStatMachines`),
            more: bf.machineAllowance - (null !== (tf = null === Ef || void 0 === Ef ? void 0 : Ef.machineAllowance) && void 0 !== tf ? tf : bf.machineAllowance)
          }), (0, aL.jsx)(rc, {
            value: String(bf.beltAllowance),
            label: nf(`${wc}coreStatBelts`),
            more: bf.beltAllowance - (null !== (If = null === Ef || void 0 === Ef ? void 0 : Ef.beltAllowance) && void 0 !== If ? If : bf.beltAllowance)
          }), null !== sf && (0, aL.jsx)(rc, {
            value: String(sf),
            label: nf(`${wc}coreStatStorage`),
            more: sf - (Ef ? ub(ef - 1) : sf)
          })]
        }), bf.reward && (0, aL.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, aL.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: nf(`${wc}coreRewardItem`)
          }), (0, aL.jsx)(Uc, {
            item: bf.reward,
            itemNames: Lf
          })]
        }), bf.newDeposits.length > 0 && (0, aL.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, aL.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: nf(bf.newDeposits.length > 1 ? `${wc}coreRewardDeposits` : `${wc}coreRewardDeposit`)
          }), Jc(bf).map((ff => {
            let [tf, If] = ff;
            return (0, aL.jsx)(Uc, {
              item: tf,
              itemNames: Lf,
              children: If > 1 && ` \xd7${If}`
            }, tf)
          }))]
        }), bf.unlocks.length > 0 && (0, aL.jsx)(Tc, {
          items: bf.unlocks,
          itemNames: Lf
        }), (0, aL.jsx)(kc, {
          tier: ef
        })]
      })
    }

    function kc(ff) {
      let {
        tier: tf
      } = ff;
      const {
        t: If
      } = (0, ue.B)(), bf = be[tf];
      if (!bf) return null;
      const ef = Ie(tf, 0, 0).barrierMax !== Ie(tf - 1, 0, 0).barrierMax;
      return (0, aL.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, aL.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, aL.jsx)(oe.c, {
            itemName: ef ? gb.Chestplate : qb,
            amount: 0
          })
        }), If(`${wc}gearPerkLine`, {
          perk: If(`${wc}${bf}`)
        })]
      })
    }

    function Kc(ff, tf) {
      return null === ff ? tf : ff.value
    }

    function lc(ff, tf, If, bf) {
      return null === ff || If - ff.atMs >= bf ? null : Object.is(ff.value, tf) ? ff.armed ? null : ff : ff.armed ? ff : {
        ...ff,
        armed: !0
      }
    }

    function Bc(ff, tf) {
      const If = tf.filter((tf => {
        var If;
        return !1 !== (null === (If = ff.get(tf)) || void 0 === If ? void 0 : If.value)
      }));
      for (const [bf, ef] of ff) ef.value && !tf.includes(bf) && If.push(bf);
      return If
    }

    function Qc(ff, tf) {
      const [If, ef] = (0, bf.useState)((() => new Map)), Lf = () => {
        ef((tf => function(ff, tf, If, bf) {
          var ef;
          let Lf = null;
          for (const [nf, Ef] of ff) {
            const ef = lc(Ef, tf(nf), If, bf);
            ef !== Ef && (Lf ??= new Map(ff), null === ef ? Lf.delete(nf) : Lf.set(nf, ef))
          }
          return null !== (ef = Lf) && void 0 !== ef ? ef : ff
        }(tf, ff, Date.now(), Te.e)))
      };
      (0, bf.useEffect)((() => {
        Lf()
      }), [tf]), (0, bf.useEffect)((() => {
        if (0 === If.size) return;
        const ff = Math.min(...[...If.values()].map((ff => ff.atMs))),
          tf = setTimeout(Lf, Math.max(0, ff + Te.e - Date.now()) + 1);
        return () => {
          clearTimeout(tf)
        }
      }), [If, tf]);
      return [If, (tf, If) => {
        ef((bf => {
          const ef = new Map(bf);
          return ef.set(tf, function(ff, tf, If) {
            return {
              value: ff,
              atMs: If,
              armed: !Object.is(ff, tf)
            }
          }(If, ff(tf), Date.now())), ef
        }))
      }]
    }
    const Yc = "buildAFactory2Game:";

    function Ac(ff) {
      let {
        message: tf,
        itemNames: If
      } = ff;
      const ef = wn(),
        {
          t: Lf
        } = (0, ue.B)(),
        [nf, Ef] = (0, bf.useState)(!1),
        [af, df] = function(ff) {
          const [tf, If] = Qc((tf => ff.includes(tf)), ff);
          return [Bc(tf, ff), If]
        }(tf.baf2CoreBankPaused),
        sf = new Set(af),
        Df = [...tf.baf2CoreBanked];
      for (const bf of sf) Df.some((ff => {
        let [tf] = ff;
        return tf === bf
      })) || Df.push([bf, 0]);
      return 0 === Df.length ? null : (0, aL.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, aL.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": nf,
          onClick: () => {
            Ef(!nf)
          },
          children: [(0, aL.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Lf(`${Yc}coreBankedLater`)
          }), (0, aL.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: Df.map((ff => {
              let [tf, If] = ff;
              const bf = sf.has(tf);
              return (0, aL.jsxs)("span", {
                className: ce()({
                  Paused: bf
                }),
                title: bf ? Lf(`${Yc}coreBankPausedTag`) : void 0,
                children: [(0, aL.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, aL.jsx)(oe.c, {
                    itemName: tf,
                    amount: 0
                  })
                }), If, bf && (0, aL.jsx)(Xe.b, {
                  name: "pause"
                })]
              }, tf)
            }))
          }), (0, aL.jsx)(Xe.b, {
            name: nf ? "angle-up" : "angle-down"
          })]
        }), nf && (0, aL.jsxs)(aL.Fragment, {
          children: [(0, aL.jsx)("ul", {
            children: Df.map((ff => {
              let [tf, bf] = ff;
              const nf = sf.has(tf);
              return (0, aL.jsxs)("li", {
                children: [(0, aL.jsxs)(Uc, {
                  item: tf,
                  itemNames: If,
                  children: [(0, aL.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: bf
                  }), nf && (0, aL.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Lf(`${Yc}coreBankPausedTag`)
                  })]
                }), (0, aL.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, aL.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === bf,
                    onClick: () => {
                      ef.send(Jf, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: tf,
                        baf2CoreAmount: bf
                      })
                    },
                    children: Lf(`${Yc}coreTake`)
                  }), (0, aL.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      ef.send(Jf, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: tf
                      }), df(tf, !nf)
                    },
                    children: Lf(nf ? `${Yc}coreBankResume` : `${Yc}coreBankStop`)
                  })]
                })]
              }, tf)
            }))
          }), (0, aL.jsx)("p", {
            className: "Baf2CoreHint",
            children: Lf(`${Yc}coreBankNote`)
          })]
        })]
      })
    }
    const Sc = "buildAFactory2Game:";

    function Vc(ff) {
      const tf = Math.max(0, Math.floor(ff));
      return `${Math.floor(tf/60)}:${String(tf%60).padStart(2,"0")}`
    }

    function jc(ff) {
      let {
        item: tf
      } = ff;
      return (0, aL.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, aL.jsx)(oe.c, {
          itemName: tf,
          amount: 0
        })
      })
    }

    function Rc() {
      return (0, aL.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, aL.jsx)(Xe.b, {
          name: "bolt"
        })
      })
    }

    function Pc(ff) {
      let {
        charge: tf,
        hint: If,
        itemNames: bf
      } = ff;
      const ef = wn(),
        {
          t: Lf
        } = (0, ue.B)(),
        [nf, Ef, af, df, sf, Df, zf] = tf,
        [uf, Xf] = function(ff) {
          var tf;
          const [If, bf] = Qc((() => ff), ff);
          return [Kc(null !== (tf = If.get("")) && void 0 !== tf ? tf : null, ff), ff => {
            bf("", ff)
          }]
        }(zf),
        of = uf === zf ? Df : !uf,
        Cf = df >= sf,
        wf = nf.find((ff => {
          let [, tf, If] = ff;
          return If < .9 * tf
        }));
      let Uf = `${Sc}coreChargeWaiting`,
        rf = {};
      return Cf ? Uf = `${Sc}coreChargeDone` : uf ? Uf = `${Sc}coreChargeStopped` : of && If ? (Uf = `${Sc}${If[0]}`, rf = {
        item: (0, Ge.e)(Lf, If[1])
      }) : of && wf ? (Uf = `${Sc}coreChargeShort`, rf = {
        item: (0, Ge.e)(Lf, wf[0])
      }) : of && Ef > 0 && !af ? Uf = `${Sc}coreChargePower` : of && (Uf = `${Sc}coreChargeRunning`), (0, aL.jsxs)("div", {
        className: ce()("Baf2CoreCharge", {
          Waiting: !of && !Cf,
          Done: Cf
        }),
        children: [(0, aL.jsxs)("h4", {
          children: [Lf(`${Sc}coreChargeTitle`), (0, aL.jsx)("span", {
            children: Lf(`${Sc}coreChargeProgress`, {
              done: Vc(df),
              need: Vc(sf)
            })
          })]
        }), (0, aL.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, aL.jsx)("div", {
            style: {
              width: 100 * Math.min(df, sf) / sf + "%"
            }
          })
        }), (0, aL.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [nf.map((ff => {
            var tf;
            let [If, ef, nf] = ff;
            const Ef = nf >= .9 * ef;
            return (0, aL.jsxs)("li", {
              className: ce()({
                Done: Ef,
                Short: of && !Ef
              }),
              children: [(0, aL.jsx)(jc, {
                item: If
              }), (0, aL.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, aL.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, aL.jsx)(Ce.d, {
                    text: null !== (tf = bf[If]) && void 0 !== tf ? tf : If
                  }), (0, aL.jsx)("span", {
                    children: Lf(`${Sc}coreChargeItem`, {
                      now: String(nf),
                      need: String(ef)
                    })
                  })]
                }), (0, aL.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, aL.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*nf/ef)}%`
                    }
                  })
                })]
              })]
            }, If)
          })), Ef > 0 && (0, aL.jsxs)("li", {
            className: ce()("Baf2CoreChargePower", {
              Short: of && !af
            }),
            children: [(0, aL.jsx)(Rc, {}), (0, aL.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, aL.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, aL.jsx)("span", {
                  children: Lf(`${Sc}coreChargePowerRow`, {
                    power: nt(Ef)
                  })
                })
              })
            })]
          })]
        }), (0, aL.jsx)("p", {
          className: "Baf2CoreHint",
          children: Lf(Uf, rf)
        }), !Cf && (of || uf) && (0, aL.jsx)("button", {
          type: "button",
          className: ce()("Baf2CoreChargeToggle", {
            Stopped: uf
          }),
          onClick: () => {
            ef.send(Jf, {
              baf2CoreAction: "chargePause"
            }), Xf(!uf)
          },
          children: Lf(uf ? `${Sc}coreChargeRestart` : `${Sc}coreChargeStop`)
        })]
      })
    }

    function yc(ff) {
      let {
        charge: tf,
        reached: If,
        itemNames: bf
      } = ff;
      const {
        t: ef
      } = (0, ue.B)();
      return (0, aL.jsxs)("div", {
        className: ce()("Baf2CoreCharge", {
          Done: If
        }),
        children: [(0, aL.jsxs)("h4", {
          children: [ef(`${Sc}coreChargeTitle`), (0, aL.jsx)("span", {
            children: ef(`${Sc}coreChargeSpecTime`, {
              time: Vc(tf.seconds)
            })
          })]
        }), (0, aL.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [tf.items.map((ff => {
            var tf;
            let {
              item: Lf,
              amount: nf
            } = ff;
            return (0, aL.jsxs)("li", {
              className: ce()({
                Done: If
              }),
              children: [(0, aL.jsx)(jc, {
                item: Lf
              }), (0, aL.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, aL.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, aL.jsx)(Ce.d, {
                    text: null !== (tf = bf[Lf]) && void 0 !== tf ? tf : Lf
                  }), (0, aL.jsx)("span", {
                    children: ef(`${Sc}coreChargeSpecItem`, {
                      need: String(nf)
                    })
                  })]
                })
              })]
            }, Lf)
          })), tf.powerPerS > 0 && (0, aL.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, aL.jsx)(Rc, {}), (0, aL.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, aL.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, aL.jsx)("span", {
                  children: ef(`${Sc}coreChargePowerRow`, {
                    power: nt(tf.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const mc = "buildAFactory2Game:";

    function hc(ff) {
      let {
        def: tf,
        reached: If,
        banked: bf,
        itemNames: ef
      } = ff;
      const {
        t: Lf
      } = (0, ue.B)();
      return (0, aL.jsx)("ul", {
        className: "Baf2CoreCost",
        children: tf.cost.map((ff => {
          let {
            item: tf,
            amount: nf
          } = ff;
          const Ef = If ? 0 : bf(tf);
          return (0, aL.jsx)("li", {
            children: (0, aL.jsx)(Uc, {
              item: tf,
              itemNames: ef,
              children: (0, aL.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Ef > 0 ? Lf(`${mc}coreBankedFor`, {
                  amount: String(Ef),
                  total: String(nf)
                }) : `\xd7${nf}`
              })
            })
          }, tf)
        }))
      })
    }

    function vc(ff, tf) {
      if (tf >= sf()) return ff(`${mc}coreMaxTier`);
      const If = df[tf + 1];
      return If && !If.startsWith("upgradeCore") ? ff(`${mc}coreGateQuest`, {
        quest: ff(`${mc}quest_${If}`)
      }) : ff(`${mc}coreGateClosed`)
    }

    function Nc() {
      const {
        t: ff
      } = (0, ue.B)(), tf = wn(), If = (0, bf.useRef)(null), ef = (0, bf.useRef)(Date.now());
      return Kd(!0, If), (0, aL.jsx)("div", {
        ref: If,
        className: "Baf2CoreGrow",
        children: (0, aL.jsx)(Ln.q, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - ef.current >= 600 && tf.send(Jf, {
              baf2CoreAction: "submit"
            })
          },
          children: ff(`${mc}coreGrow`)
        })
      })
    }

    function Gc(ff) {
      let {
        message: tf,
        itemNames: If,
        next: bf
      } = ff;
      const ef = wn(),
        {
          t: Lf
        } = (0, ue.B)(),
        nf = tf.baf2CoreTier,
        Ef = tf.baf2CoreReady,
        af = tf.baf2CoreNeeds.filter((ff => {
          let [, tf, If, bf] = ff;
          return bf > 0 && tf < If
        })),
        df = tf.baf2CoreNeeds.every((ff => {
          let [, tf, If] = ff;
          return tf >= If
        })),
        sf = tf.baf2CoreKeep;
      return (0, aL.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, aL.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Ef && (0, aL.jsx)(Nc, {}), (0, aL.jsx)("h3", {
            children: Lf(`${mc}coreBring`)
          }), (0, aL.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: tf.baf2CoreNeeds.map((ff => {
              let [tf, bf, nf, Ef] = ff;
              return (0, aL.jsxs)("li", {
                className: ce()({
                  Done: bf >= nf
                }),
                children: [(0, aL.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, aL.jsx)(oe.c, {
                    itemName: tf,
                    amount: 0
                  })
                }), (0, aL.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, aL.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, aL.jsx)(Ce.d, {
                      text: If[tf]
                    }), (0, aL.jsxs)("span", {
                      children: [bf, "/", nf]
                    })]
                  }), (0, aL.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, aL.jsx)("div", {
                      style: {
                        width: 100 * bf / nf + "%"
                      }
                    }), Ef > 0 && (0, aL.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Ef / nf + "%"
                      }
                    })]
                  })]
                }), Ef > 0 && bf < nf && (0, aL.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    ef.send(Jf, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: tf
                    })
                  },
                  children: Lf(`${mc}coreDeposit`, {
                    amount: String(Ef)
                  })
                })]
              }, tf)
            }))
          }), tf.baf2CoreCharge && (0, aL.jsx)(Pc, {
            charge: tf.baf2CoreCharge,
            hint: tf.baf2CoreChargeHint,
            itemNames: If
          }), !Ef && af.length > 1 && (0, aL.jsx)(Ln.q, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              ef.send(Jf, {
                baf2CoreAction: "submit"
              })
            },
            children: Lf(`${mc}coreHandOver`)
          }), !Ef && void 0 !== sf && (0, aL.jsx)("p", {
            className: "Baf2CoreHint",
            children: Lf(`${mc}coreKeepRest`, {
              item: (0, Ge.e)(Lf, sf)
            })
          }), !Ef && !df && 0 === af.length && void 0 === sf && (0, aL.jsx)("p", {
            className: "Baf2CoreHint",
            children: Lf(`${mc}coreNothingHeld`)
          }), (0, aL.jsx)(Ac, {
            message: tf,
            itemNames: If
          })]
        }), (0, aL.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, aL.jsx)("h3", {
            children: Lf(`${mc}coreRewards`)
          }), (0, aL.jsx)(Oc, {
            def: bf,
            tier: nf + 1,
            itemNames: If
          })]
        })]
      })
    }

    function Zc(ff) {
      let {
        message: tf,
        itemNames: If,
        shown: bf
      } = ff;
      const {
        t: ef
      } = (0, ue.B)(), Lf = tf.baf2CoreTier, nf = wf(bf), Ef = bf <= Lf, af = new Map(tf.baf2CoreBanked), df = !Uf(Lf, rf(tf)) && bf === Lf;
      return (0, aL.jsxs)("div", {
        className: ce()("Baf2CoreBody", {
          Locked: !Ef
        }),
        children: [(0, aL.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, aL.jsx)("h3", {
            children: ef(Ef ? `${mc}coreItTook` : `${mc}coreItNeeds`)
          }), 0 === nf.cost.length && (0, aL.jsx)("p", {
            className: "Baf2CoreHint",
            children: ef(`${mc}coreTierStart`)
          }), nf.cost.length > 0 && (0, aL.jsx)(hc, {
            def: nf,
            reached: Ef,
            banked: ff => {
              var tf;
              return function(ff, tf, If, bf) {
                let ef = ff;
                for (let nf = tf + 2; nf <= If; nf++) {
                  var Lf;
                  const ff = wf(nf).cost.find((ff => ff.item === bf)),
                    tf = Math.min(ef, null !== (Lf = null === ff || void 0 === ff ? void 0 : ff.amount) && void 0 !== Lf ? Lf : 0);
                  if (nf === If) return tf;
                  ef -= tf
                }
                return 0
              }(null !== (tf = af.get(ff)) && void 0 !== tf ? tf : 0, Lf, bf, ff)
            },
            itemNames: If
          }), nf.charge && (0, aL.jsx)(yc, {
            charge: nf.charge,
            reached: Ef,
            itemNames: If
          }), df && (0, aL.jsxs)(aL.Fragment, {
            children: [(0, aL.jsx)("p", {
              className: "Baf2CoreHint",
              children: vc(ef, Lf)
            }), (0, aL.jsx)(Ac, {
              message: tf,
              itemNames: If
            })]
          })]
        }), (0, aL.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, aL.jsx)("h3", {
            children: ef(Ef ? `${mc}coreGave` : `${mc}coreLockedRewards`)
          }), (0, aL.jsx)(Oc, {
            def: nf,
            tier: bf,
            itemNames: If
          })]
        })]
      })
    }

    function xc(ff, tf) {
      const {
        key: If,
        params: bf
      } = uf(tf - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return ff(`${mc}${If}`, bf)
    }
    const ic = "buildAFactory2Game:",
      Mc = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Wc = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function qc(ff) {
      let {
        view: tf,
        close: If,
        askIslands: ef
      } = ff;
      const {
        t: Lf
      } = (0, ue.B)(), [nf, Ef] = (0, bf.useState)(!1);
      (0, bf.useEffect)((() => {
        if (!nf) return;
        const ff = window.setTimeout((() => {
          Ef(!1)
        }), Te.e);
        return () => {
          window.clearTimeout(ff)
        }
      }), [nf]);
      const {
        message: af,
        itemNames: df
      } = tf, sf = af.baf2CoreTier, Df = wf(sf), zf = Uf(sf, rf(af)), [of, Cf] = af.baf2CoreMachines, [Jf, Tf] = af.baf2CoreBelts, Of = af.baf2CoreStorage, kf = af.baf2CoreReady, [Kf, lf] = (0, bf.useState)(null), Bf = (null === Kf || void 0 === Kf ? void 0 : Kf.at) === sf && Kf.ready === kf ? Kf.tier : zf ? sf + 1 : sf;
      let Qf = "coreTierLocked";
      Bf <= sf ? Qf = "coreTierReached" : Bf === sf + 1 && (Qf = "coreTierNext");
      const Yf = Lf(`${ic}${wf(Bf).nameKey}`),
        Af = Bf === sf + 1 ? zf : null,
        Sf = uf(Bf, {
          tier: Qf,
          stage: Mc[Qf],
          atomic: Wc[Qf]
        }),
        Vf = Lf(`${ic}${Sf.key}`, {
          ...Sf.params,
          name: Yf
        }),
        jf = uf(sf, Xf),
        Rf = Lf(`${ic}${jf.key}`, {
          ...jf.params,
          name: Lf(`${ic}${Df.nameKey}`)
        });
      return (0, aL.jsx)(en.e, {
        close: If,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, aL.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, aL.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aL.jsxs)("div", {
              children: [(0, aL.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Lf(`${ic}coreTitle`)
              }), void 0 !== af.baf2CoreIslandName && (0, aL.jsx)("p", {
                className: "Baf2CoreIsland",
                children: af.baf2CoreIslandName
              }), (0, aL.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, aL.jsx)("span", {
                  children: Rf
                }), (0, aL.jsx)("span", {
                  className: ce()({
                    Full: of >= Cf
                  }),
                  children: Lf(`${ic}coreMachineCount`, {
                    amount: String(of),
                    total: String(Cf)
                  })
                }), (0, aL.jsx)("span", {
                  className: ce()({
                    Full: Jf >= Tf
                  }),
                  children: Lf(`${ic}coreBeltCount`, {
                    amount: String(Jf),
                    total: String(Tf)
                  })
                }), void 0 !== Of && (0, aL.jsx)("span", {
                  className: ce()({
                    Full: Of[0] >= Of[1]
                  }),
                  children: Lf(`${ic}coreStorageCount`, {
                    amount: String(Of[0]),
                    total: String(Of[1])
                  })
                })]
              })]
            }), (0, aL.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [af.baf2CoreIslands && (0, aL.jsx)(Ln.i, {
                className: "Baf2CoreIslandsButton",
                disabled: nf,
                onClick: () => {
                  Ef(!0), ef()
                },
                children: Lf(`${ic}islandsOpenButton`)
              }), (0, aL.jsx)(Ln.o, {
                onClick: If
              })]
            })]
          }), (0, aL.jsx)(Cc, {
            tier: sf,
            shown: Bf,
            wz: ff => {
              lf({
                tier: ff,
                at: sf,
                ready: kf
              })
            }
          }), (0, aL.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Vf, Bf > sf + 1 && (0, aL.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: xc(Lf, Bf)
            })]
          }), 6 === Bf && Bf > sf && (0, aL.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Lf(`${ic}coreStagesNote`)
          }), 11 === Bf && Bf > sf && (0, aL.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Lf(`${ic}coreAtomicNote`)
          }), Af && (0, aL.jsx)(Gc, {
            message: af,
            itemNames: df,
            next: Af
          }), !Af && (0, aL.jsx)(Zc, {
            message: af,
            itemNames: df,
            shown: Bf
          })]
        })
      })
    }
    const gc = {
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
    const pc = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: Me,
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

    function Fc(ff) {
      return ff.baf2DropCometOreOnly ? "dropCometOre" : ff.baf2DropCometIsotope ? "seed" === ff.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Hc(ff) {
      let {
        message: tf,
        quests: If,
        close: ef,
        leave: Lf
      } = ff;
      const nf = wn(),
        {
          t: Ef
        } = (0, ue.B)(),
        af = (0, Rd.f)(Oe, If.get()),
        df = function(ff) {
          var tf;
          if (!Af(ff.tutorial)) return null;
          const If = ff.rows.find((ff => ff.current)),
            bf = If ? gc[If.key] : void 0;
          return null !== (tf = null !== bf && void 0 !== bf ? bf : ff.side ? gc[ff.side.row.key] : void 0) && void 0 !== tf ? tf : null
        }(af),
        sf = null === af.tier || ge(af.tier),
        Df = sf ? pc : pc.filter((ff => {
          let {
            item: tf
          } = ff;
          return tf !== Me
        })),
        [zf, uf] = (0, bf.useState)(null),
        Xf = null !== zf && void 0 !== zf ? zf : !tf.baf2DropFoundSalvage && sf,
        of = tf.baf2DropRuinDistance,
        Cf = tf.baf2DropComet,
        wf = tf.baf2DropOldWorks,
        Uf = tf.baf2DropGrove,
        Jf = function(ff) {
          return 2 + Number(void 0 !== ff.baf2DropComet) + Number(!!ff.baf2DropOwedComet || void 0 !== ff.baf2DropOwedWaitMinutes) + Number(void 0 !== ff.baf2DropDigDistance) + Number(void 0 !== ff.baf2DropOldWorks) + Number(void 0 !== ff.baf2DropGrove)
        }(tf),
        rf = ff => {
          nf.send("baf2Drop", {
            baf2DropTo: ff
          }), Lf()
        };
      let Tf = Ef("buildAFactory2Game:dropRuinNone");
      if (null !== of) {
        let ff = tf.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        tf.baf2DropRuinOldWorks && (ff = "dropRuinOldWorks");
        const If = void 0 === tf.baf2DropRuinCluster ? Ef("buildAFactory2Game:dropRuinOpen") : Ef("buildAFactory2Game:dropRuinCluster", {
          count: String(tf.baf2DropRuinCluster)
        });
        Tf = `${Ef(`buildAFactory2Game:${ff}`,{UD:String(of)})} ${If}`
      }
      let Of = Ef("buildAFactory2Game:dropBelowDescription");
      void 0 !== tf.baf2DropBelowLook && (Of = Ef("buildAFactory2Game:dropBelowLook", {
        look: Ef(tf.baf2DropBelowLook)
      }));
      const kf = "buildAFactory2Game:wildsRegion_survivorGrove" === tf.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Kf = nL(Ef, 60 * function(ff) {
          const [tf, If] = (0, bf.useState)((() => Date.now())), [ef, Lf] = (0, bf.useState)(tf);
          return (0, bf.useEffect)((() => {
            const ff = Date.now();
            If(ff), Lf(ff)
          }), [ff]), (0, bf.useEffect)((() => {
            const ff = window.setInterval((() => {
              Lf(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(ff)
            }
          }), []), Math.max(1, ff.baf2DropRenewMinutes - Math.floor((ef - tf) / 6e4))
        }(tf)),
        lf = function(ff, tf, If) {
          return "ruin" === ff && !If || "owed" === ff && !tf.baf2DropOwedComet ? null : ff
        }(df, tf, null !== of),
        Bf = function(ff) {
          for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
          return ce()("Baf2DropTile", ...If, {
            Wanted: lf === ff
          })
        };
      return (0, aL.jsx)(en.e, {
        close: ef,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, aL.jsxs)("section", {
          className: ce()("Baf2Panel Baf2DropMap", {
            Many: Jf >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, aL.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aL.jsxs)("div", {
              children: [(0, aL.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Ef("buildAFactory2Game:dropMapTitle")
              }), (0, aL.jsx)("p", {
                children: Ef("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, aL.jsx)(Ln.o, {
              onClick: ef
            })]
          }), (0, aL.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Cf && (0, aL.jsxs)(Ln.N, {
              className: Bf("comet", "Baf2DropComet"),
              onClick: () => {
                rf("comet")
              },
              children: [(0, aL.jsx)("strong", {
                children: Ef("buildAFactory2Game:dropComet")
              }), (0, aL.jsx)("span", {
                children: Ef(`buildAFactory2Game:${Fc(tf)}`, {
                  UD: String(Cf)
                })
              })]
            }), tf.baf2DropOwedComet && (0, aL.jsxs)(Ln.N, {
              className: Bf("owed", "Baf2DropComet"),
              onClick: () => {
                rf("owed")
              },
              children: [(0, aL.jsx)("strong", {
                children: Ef("buildAFactory2Game:dropOwedComet")
              }), (0, aL.jsx)("span", {
                children: tf.baf2DropOwedIsotope ? Ef("buildAFactory2Game:dropOwedIsotopeDescription") : Ef("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== tf.baf2DropOwedWaitMinutes && (0, aL.jsxs)(Ln.N, {
              className: Bf("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, aL.jsx)("strong", {
                children: Ef("buildAFactory2Game:dropOwedComet")
              }), (0, aL.jsx)("span", {
                children: Ef("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(tf.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, aL.jsxs)(Ln.i, {
              className: Bf("below"),
              onClick: () => {
                rf("below")
              },
              children: [(0, aL.jsx)("strong", {
                children: Ef("buildAFactory2Game:dropBelow")
              }), (0, aL.jsx)("span", {
                children: Of
              })]
            }), void 0 !== tf.baf2DropDigDistance && (0, aL.jsxs)(Ln.y, {
              className: Bf("dig"),
              onClick: () => {
                rf("dig")
              },
              children: [(0, aL.jsx)("strong", {
                children: Ef("buildAFactory2Game:dropDig")
              }), (0, aL.jsx)("span", {
                children: Ef("buildAFactory2Game:dropDigDescription", {
                  UD: String(tf.baf2DropDigDistance),
                  y: LL(tf.baf2DropDigY)
                })
              })]
            }), void 0 !== Uf && (0, aL.jsxs)(Ln.y, {
              className: Bf("grove", "Baf2DropGrove"),
              onClick: () => {
                rf("grove")
              },
              children: [(0, aL.jsx)("strong", {
                children: Ef("buildAFactory2Game:dropGrove")
              }), (0, aL.jsx)("span", {
                children: Ef(`buildAFactory2Game:${kf}`, {
                  UD: String(Uf)
                })
              })]
            }), (0, aL.jsxs)(Ln.q, {
              className: Bf("ruin"),
              disabled: null === of,
              onClick: () => {
                rf("ruin")
              },
              children: [(0, aL.jsx)("strong", {
                children: Ef("buildAFactory2Game:dropRuin")
              }), (0, aL.jsx)("span", {
                children: Tf
              })]
            }), void 0 !== wf && (0, aL.jsxs)(Ln.V, {
              className: Bf("works"),
              onClick: () => {
                rf("works")
              },
              children: [(0, aL.jsx)("strong", {
                children: Ef("buildAFactory2Game:dropOldWorks")
              }), (0, aL.jsx)("span", {
                children: Ef("buildAFactory2Game:dropOldWorksDescription", {
                  UD: String(wf)
                })
              })]
            })]
          }), (0, aL.jsx)("p", {
            className: "Baf2DropRenew",
            children: Ef("buildAFactory2Game:dropRenew", {
              time: Kf
            })
          }), (0, aL.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Xf,
            onToggle: ff => {
              ff.currentTarget.open !== Xf && uf(ff.currentTarget.open)
            },
            children: [(0, aL.jsx)("summary", {
              children: Ef("buildAFactory2Game:dropSalvageWhat")
            }), (0, aL.jsx)("p", {
              children: Ef("buildAFactory2Game:dropSalvageIntro")
            }), (0, aL.jsx)("ul", {
              children: Df.map((ff => {
                let {
                  item: tf,
                  nameKey: If,
                  useKey: bf,
                  params: ef
                } = ff;
                return (0, aL.jsxs)("li", {
                  children: [(0, aL.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, aL.jsx)(oe.c, {
                      itemName: tf,
                      amount: 0
                    })
                  }), (0, aL.jsxs)("span", {
                    children: [(0, aL.jsx)("strong", {
                      children: Ef(If)
                    }), ": ", Ef(bf, ef)]
                  })]
                }, tf)
              }))
            })]
          })]
        })
      })
    }
    const fs = "buildAFactory2Game:";

    function ts(ff, tf) {
      return ff.sendIslandEdit(et, {
        baf2CoopAction: "leave",
        baf2IslandId: tf.baf2IslandId
      })
    }

    function Is(ff) {
      let {
        card: tf,
        canRename: If,
        done: ef,
        t: Lf
      } = ff;
      const nf = wn(),
        [Ef, af] = (0, bf.useState)(tf.baf2IslandName),
        df = fd(Ef),
        sf = "" === df || td(df),
        Df = () => {
          !sf && If && (df !== tf.baf2IslandName ? ef(nf.sendIslandEdit(bt, {
            baf2IslandsAction: "rename",
            baf2IslandId: tf.baf2IslandId,
            baf2IslandName: df
          })) : ef(null))
        },
        zf = () => {
          ef(null)
        };
      return (0, aL.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Od(zf),
        children: [(0, aL.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Lf(`${fs}islandsRenameLabel`), (0, aL.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Ef,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: kd,
            onChange: ff => {
              af(ff.target.value)
            },
            ...Td(Df, zf)
          })]
        }), "" === df && (0, aL.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Lf(`${fs}islandsRenameEmpty`)
        }), td(df) && (0, aL.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Lf(`${fs}islandsNameReserved`)
        }), (0, aL.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, aL.jsx)(Ln.y, {
            disabled: sf || !If,
            onClick: Df,
            children: Lf(`${fs}islandsRenameSave`)
          }), (0, aL.jsx)(Ln.i, {
            onClick: zf,
            children: Lf(`${fs}islandsCancel`)
          })]
        })]
      })
    }

    function bs(ff) {
      let {
        card: tf,
        canDelete: If,
        done: ef,
        t: Lf
      } = ff;
      const nf = wn(),
        [Ef, af] = (0, bf.useState)(""),
        df = function(ff, tf) {
          return fd(ff).toLowerCase() === fd(tf).toLowerCase()
        }(Ef, tf.baf2IslandName),
        sf = () => {
          df && If && ef(nf.sendIslandEdit(bt, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: tf.baf2IslandId
          }))
        },
        Df = () => {
          ef(null)
        },
        zf = Dd("name"),
        [uf, Xf = ""] = Lf(`${fs}islandsDeleteConfirm`, {
          name: zf
        }).split(zf);
      return (0, aL.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Od(Df),
        children: [(0, aL.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, aL.jsxs)("span", {
            children: [uf, (0, aL.jsx)("strong", {
              children: tf.baf2IslandName
            }), Xf]
          }), (0, aL.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Ef,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: kd,
            onChange: ff => {
              af(ff.target.value)
            },
            ...Td(sf, Df)
          })]
        }), wd(tf) && (0, aL.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Lf(`${fs}islandsDeleteLeftBack`)
        }), (0, aL.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, aL.jsx)(Ln.V, {
            disabled: !df || !If,
            onClick: sf,
            children: Lf(`${fs}islandsDeleteForGood`)
          }), (0, aL.jsx)(Ln.i, {
            onClick: Df,
            children: Lf(`${fs}islandsCancel`)
          })]
        })]
      })
    }

    function es(ff) {
      let {
        members: tf,
        t: If
      } = ff;
      const bf = tf.length;
      return (0, aL.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, aL.jsxs)("span", {
          children: [1 === bf ? If(`${fs}islandsPlayersOne`) : If(`${fs}islandsPlayers`, {
            count: String(bf)
          }), " "]
        }), tf.map(((ff, tf) => (0, aL.jsxs)("span", {
          className: ce()("Baf2IslandMember", {
            Here: ff.baf2MemberHere
          }),
          title: ff.baf2MemberHere ? If(`${fs}islandsPlayerHere`) : void 0,
          children: [ff.baf2MemberName, tf < bf - 1 ? ", " : ""]
        }, ff.baf2MemberKey)))]
      })
    }

    function Ls(ff) {
      let {
        card: tf,
        answered: If,
        nowMs: ef,
        t: Lf
      } = ff;
      const nf = wn(),
        [Ef, af] = (0, bf.useState)(new Map),
        df = wd(tf);
      if (!df) return null;
      return (0, aL.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, aL.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Lf(`${fs}islandsLeftTitle`)
        }), (0, aL.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: df.left.map((ff => {
            const bf = ff.baf2LeftKey,
              sf = Jd(Ef.get(bf), If, ef),
              Df = function(ff) {
                return 1 === ff ? [`${ga}islandsLeftItemsOne`] : [`${ga}islandsLeftItems`, {
                  count: String(ff)
                }]
              }(ff.baf2LeftItems);
            return (0, aL.jsx)("li", {
              className: ce()("Baf2IslandPerson", {
                Pending: sf
              }),
              children: (0, aL.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, aL.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ff.baf2LeftName
                }), (0, aL.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Lf(Df[0], Df[1])
                }), df.claim && (0, aL.jsx)(Ln.y, {
                  className: "Baf2IslandPersonButton",
                  disabled: sf,
                  onClick: () => {
                    (ff => {
                      const If = nf.sendIslandEdit(et, {
                        baf2CoopAction: "claim",
                        baf2IslandId: tf.baf2IslandId,
                        baf2LeftKey: ff
                      });
                      af((tf => new Map(tf).set(ff, {
                        atMs: Date.now(),
                        answer: If
                      })))
                    })(bf)
                  },
                  children: Lf(`${fs}islandsClaim`)
                })]
              })
            }, bf)
          }))
        }), df.goThere && (0, aL.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Lf(`${fs}islandsClaimGoThere`)
        })]
      })
    }

    function ns(ff) {
      let {
        card: tf,
        view: If,
        blocked: ef,
        maxIslands: Lf,
        answered: nf,
        nowMs: Ef,
        done: af,
        openSocial: df,
        t: sf
      } = ff;
      const Df = wn(),
        [zf, uf] = (0, bf.useState)(new Map),
        [Xf, of] = (0, bf.useState)(new Map),
        [Cf, wf] = (0, bf.useState)(null),
        Uf = (0, bf.useRef)(null);
      Qd(Uf);
      const Jf = tf.baf2IslandId,
        rf = tf.baf2IslandCoop,
        Tf = null !== rf && void 0 !== rf && rf.baf2CoopMembers.some((ff => ff.baf2MemberKey === Cf)) ? Cf : null,
        Of = function(ff, tf) {
          const If = ff.baf2IslandCoop;
          return If && Ud(If) || null !== tf ? void 0 : ff.baf2IslandInvitable
        }(tf, ef),
        kf = function(ff, tf) {
          const If = ff.baf2IslandCoop;
          return If && Ud(If) ? {
            key: `${ga}islandsCoopFull`,
            params: {
              max: String(If.baf2CoopMax)
            }
          } : void 0 !== ff.baf2IslandInvitable && null === tf || If && !If.baf2CoopManageHere ? null : "degraded" === tf || "stuck" === tf ? {
            key: `${ga}islandsInviteNotLoaded`
          } : null === tf || function(ff) {
            return "notHome" === ff || "wilds" === ff || "visiting" === ff
          }(tf) || Ld(tf) ? {
            key: `${ga}islandsInviteGoThere`
          } : {
            key: `${ga}islandsInviteBusy`
          }
        }(tf, ef),
        Kf = () => {
          var ff;
          wf(null), null === (ff = Uf.current) || void 0 === ff || ff.focus()
        };
      return (0, aL.jsxs)("div", {
        ref: Uf,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Od(null === Tf ? af : Kf),
        children: [rf && (0, aL.jsxs)(aL.Fragment, {
          children: [(0, aL.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: sf(`${fs}islandsPlayersTitle`, {
              count: String(rf.baf2CoopMembers.length),
              max: String(rf.baf2CoopMax)
            })
          }), (0, aL.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: rf.baf2CoopMembers.map(((ff, tf) => {
              const bf = ff.baf2MemberKey,
                ef = Jd(zf.get(bf), nf, Ef);
              return (0, aL.jsxs)("li", {
                className: ce()("Baf2IslandPerson", {
                  Pending: ef
                }),
                children: [(0, aL.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, aL.jsx)("span", {
                    className: ce()("Baf2IslandPersonName", {
                      Here: ff.baf2MemberHere
                    }),
                    children: ff.baf2MemberName
                  }), ff.baf2MemberHere && (0, aL.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: sf(`${fs}islandsPlayerHere`)
                  }), 0 === tf && (0, aL.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: sf(`${fs}islandsPlayerOwner`)
                  }), If.remove && tf > 0 && !ef && Tf !== bf && (0, aL.jsx)(Ln.X, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var ff;
                      wf(bf), null === (ff = Uf.current) || void 0 === ff || ff.focus()
                    },
                    children: sf(`${fs}islandsRemove`)
                  })]
                }), Tf === bf && (0, aL.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, aL.jsx)("p", {
                    children: zd(sf, `${fs}islandsRemoveConfirm`, {
                      player: ff.baf2MemberName
                    })
                  }), (0, aL.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, aL.jsx)(Ln.V, {
                      onClick: () => {
                        (ff => {
                          const tf = Df.sendIslandEdit(et, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: Jf,
                            baf2MemberKey: ff.baf2MemberKey
                          });
                          uf((If => new Map(If).set(ff.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: tf
                          }))), Kf()
                        })(ff)
                      },
                      children: sf(`${fs}islandsRemoveYes`)
                    }), (0, aL.jsx)(Ln.i, {
                      onClick: Kf,
                      children: sf(`${fs}islandsCancel`)
                    })]
                  })]
                })]
              }, bf)
            }))
          })]
        }), (void 0 !== Of || null !== kf) && (0, aL.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: sf(`${fs}islandsInviteTitle`)
        }), !rf && (void 0 !== Of || null !== kf) && (0, aL.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: sf(`${fs}islandsInviteShareNote`)
        }), 0 === (null === Of || void 0 === Of ? void 0 : Of.length) && (0, aL.jsx)(Es, {
          openSocial: df,
          t: sf
        }), void 0 !== Of && Of.length > 0 && (0, aL.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Of.map((ff => {
            const tf = !0 === ff.baf2InvitableSent || Jd(Xf.get(ff.baf2InvitableId), nf, Ef);
            return (0, aL.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, aL.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, aL.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ff.baf2InvitableName
                }), ff.baf2InvitableFull && !tf && (0, aL.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: sf(`${fs}islandsInviteTheirFull`, {
                    max: String(Lf)
                  })
                }), (tf || !ff.baf2InvitableFull) && (0, aL.jsx)(Ln.y, {
                  className: "Baf2IslandPersonButton",
                  disabled: tf,
                  onClick: () => {
                    (ff => {
                      const tf = Df.sendIslandEdit(et, {
                        baf2CoopAction: "invite",
                        baf2IslandId: Jf,
                        baf2InvitableId: ff
                      });
                      of((If => new Map(If).set(ff, {
                        atMs: Date.now(),
                        answer: tf
                      })))
                    })(ff.baf2InvitableId)
                  },
                  children: sf(tf ? `${fs}islandsInvited` : `${fs}islandsInvite`)
                })]
              })
            }, ff.baf2InvitableId)
          }))
        }), kf && (0, aL.jsx)(Sd, {
          note: kf,
          t: sf
        }), (0, aL.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, aL.jsx)(Ln.i, {
            onClick: af,
            children: sf(`${fs}islandsDone`)
          })
        })]
      })
    }

    function Es(ff) {
      let {
        openSocial: tf,
        t: If
      } = ff;
      return (0, aL.jsxs)(aL.Fragment, {
        children: [(0, aL.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: If(tf ? `${fs}islandsInviteNobody` : `${fs}islandsInviteNobodyGuest`)
        }), tf && (0, aL.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, aL.jsx)(Ln.i, {
            onClick: tf,
            children: If("socialBar:social")
          })
        })]
      })
    }

    function as(ff) {
      let {
        className: tf,
        text: If,
        ConfirmButton: ef,
        confirmLabel: Lf,
        canConfirm: nf,
        send: Ef,
        done: af,
        t: df
      } = ff;
      const sf = (0, bf.useRef)(null);
      Qd(sf);
      const Df = () => {
        af(null)
      };
      return (0, aL.jsxs)("div", {
        ref: sf,
        tabIndex: -1,
        className: ce()("Baf2IslandForm", tf),
        ...Od(Df),
        children: [(0, aL.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: If
        }), (0, aL.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, aL.jsx)(ef, {
            disabled: !nf,
            onClick: () => {
              nf && af(Ef())
            },
            children: Lf
          }), (0, aL.jsx)(Ln.i, {
            onClick: Df,
            children: df(`${fs}islandsCancel`)
          })]
        })]
      })
    }

    function ds(ff) {
      return "hidden" !== ff
    }

    function cs(ff) {
      var tf, If;
      let {
        card: ef,
        keepOwn: Lf,
        blocked: nf,
        maxIslands: Ef,
        serverNowMs: af,
        nowMs: df,
        actions: sf,
        full: Df,
        waits: zf,
        answered: uf,
        mode: Xf,
        setMode: of,
        pending: Cf,
        onSent: wf,
        switchTo: Uf,
        leave: Jf,
        coopOn: rf,
        openSocial: Tf,
        t: Of
      } = ff;
      const kf = wn(),
        Kf = ef.baf2IslandActive,
        lf = Kf ? null : function(ff, tf) {
          if (ff <= 0) return null;
          const If = tf - ff;
          if (If < tL) return [`${ga}islandsPlayedJustNow`];
          if (If < pa) return [`${ga}islandsPlayedMinutes`, {
            minutes: String(Math.floor(If / tL))
          }];
          if (If < Fa) return [`${ga}islandsPlayedHours`, {
            hours: String(Math.floor(If / pa))
          }];
          const bf = Math.floor(If / Fa);
          return 1 === bf ? [`${ga}islandsPlayedDay`] : [`${ga}islandsPlayedDays`, {
            days: String(bf)
          }]
        }(ef.baf2IslandLastPlayedMs, af),
        Bf = void 0 === (Qf = ef.baf2IslandItems) ? null : 0 === Qf ? [`${ga}islandsItemsNone`] : 1 === Qf ? [`${ga}islandsItemsOne`] : [`${ga}islandsItems`, {
          count: String(Qf)
        }];
      var Qf;
      const Yf = function(ff) {
          return ff ? 1 === ff ? [`${ga}islandsWaitingOne`] : [`${ga}islandsWaiting`, {
            count: String(ff)
          }] : null
        }(ef.baf2IslandWaiting),
        Af = ef.baf2IslandUnreadable,
        Sf = ef.baf2IslandCoop,
        Vf = Cd(ef, sf, Lf, Df, rf, nf),
        jf = (0, bf.useRef)(null);
      Kd(null !== Xf, jf);
      const Rf = () => {
          var ff;
          of(null), null === (ff = jf.current) || void 0 === ff || ff.focus()
        },
        Pf = (ff, tf) => {
          Rf(), null !== ff && wf(ff, tf)
        },
        yf = (ff, tf) => Of(`${fs}${ff}`, {
          time: nL(Of, tf)
        });
      return (0, aL.jsxs)("li", {
        ref: jf,
        tabIndex: -1,
        className: ce()("Baf2IslandCard", {
          Active: Kf,
          Pending: Cf,
          Shared: void 0 !== Sf
        }),
        children: [(0, aL.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, aL.jsx)("strong", {
            className: "Baf2IslandName",
            children: ef.baf2IslandName
          }), Kf && (0, aL.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Of(`${fs}islandsOnThis`)
          }), Sf && (0, aL.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Of(`${fs}islandsShared`)
          })]
        }), "member" === (null === Sf || void 0 === Sf ? void 0 : Sf.baf2CoopRole) && (0, aL.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: zd(Of, `${fs}islandsSharedBy`, {
            owner: Sf.baf2CoopOwner
          })
        }), void 0 !== Af && (0, aL.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Of("newer" === Af ? `${fs}islandsUnreadable` : `${fs}islandsDamaged`)
        }), "corrupt" === Af && Df && (0, aL.jsx)("p", {
          className: "Baf2IslandStats",
          children: Of(`${fs}islandsDamagedFull`)
        }), void 0 === Af && (0, aL.jsxs)(aL.Fragment, {
          children: [(0, aL.jsx)(Ad, {
            tier: ef.baf2IslandTier,
            t: Of
          }), (0, aL.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, aL.jsx)("span", {
              children: 1 === ef.baf2IslandQuestsDone ? Of(`${fs}islandsQuestsDoneOne`) : Of(`${fs}islandsQuestsDone`, {
                count: String(ef.baf2IslandQuestsDone)
              })
            }), (0, aL.jsx)("span", {
              children: 1 === ef.baf2IslandMachines ? Of(`${fs}islandsMachinesOne`) : Of(`${fs}islandsMachines`, {
                count: String(ef.baf2IslandMachines)
              })
            }), Bf && (0, aL.jsx)("span", {
              children: Of(Bf[0], Bf[1])
            }), Yf && (0, aL.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Of(Yf[0], Yf[1])
            }), lf && (0, aL.jsx)("span", {
              children: Of(lf[0], lf[1])
            })]
          })]
        }), Sf && void 0 === Sf.baf2CoopState && "people" !== Xf && (0, aL.jsx)(es, {
          members: Sf.baf2CoopMembers,
          t: Of
        }), null === Xf && (0, aL.jsx)(Ls, {
          card: ef,
          answered: uf,
          nowMs: df,
          t: Of
        }), Vf.note && (0, aL.jsx)(Sd, {
          note: Vf.note,
          className: ce()({
            Unreachable: void 0 !== (null === Sf || void 0 === Sf ? void 0 : Sf.baf2CoopState)
          }),
          t: Of
        }), "rename" === Xf && (0, aL.jsx)(Is, {
          card: ef,
          canRename: "enabled" === Vf.rename,
          done: Pf,
          t: Of
        }), "delete" === Xf && (0, aL.jsx)(bs, {
          card: ef,
          canDelete: "enabled" === Vf.delete,
          done: ff => {
            Pf(ff, Sf ? "delete" : void 0)
          },
          t: Of
        }), "people" === Xf && (0, aL.jsx)(ns, {
          card: ef,
          view: Vf,
          blocked: nf,
          maxIslands: Ef,
          answered: uf,
          nowMs: df,
          done: Rf,
          openSocial: Tf,
          t: Of
        }), "leave" === Xf && (0, aL.jsx)(as, {
          className: "Leave",
          text: zd(Of, `${fs}islandsLeaveConfirm`, {
            island: ef.baf2IslandName,
            owner: null !== (tf = null === (If = ef.baf2IslandCoop) || void 0 === If ? void 0 : If.baf2CoopOwner) && void 0 !== tf ? tf : ""
          }),
          ConfirmButton: Ln.V,
          confirmLabel: Of(`${fs}islandsLeaveYes`),
          canConfirm: "enabled" === Vf.leave,
          send: () => ts(kf, ef),
          done: ff => {
            Pf(ff, "leave"), null !== ff && Kf && Jf()
          },
          t: Of
        }), "unshare" === Xf && (0, aL.jsx)(as, {
          className: "Unshare",
          text: zd(Of, `${fs}islandsStopSharingConfirm`, {
            island: ef.baf2IslandName
          }),
          ConfirmButton: Ln.y,
          confirmLabel: Of(`${fs}islandsStopSharing`),
          canConfirm: "enabled" === Vf.unshare,
          send: () => kf.sendIslandEdit(et, {
            baf2CoopAction: "unshare",
            baf2IslandId: ef.baf2IslandId
          }),
          done: ff => {
            Pf(ff), null !== ff && Jf()
          },
          t: Of
        }), null === Xf && !Cf && (0, aL.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": ef.baf2IslandName,
          children: [ds(Vf.switch) && (0, aL.jsx)(Ln.y, {
            disabled: "enabled" !== Vf.switch,
            onClick: Uf,
            children: "tryAgain" === Vf.switchLabel ? Of(`${fs}islandsTryAgain`) : zf.switch > 0 ? yf("islandsSwitchIn", zf.switch) : Of(`${fs}islandsSwitch`)
          }), ds(Vf.rename) && (0, aL.jsx)(Ln.i, {
            disabled: "enabled" !== Vf.rename,
            onClick: () => {
              of("rename")
            },
            children: Of(`${fs}islandsRename`)
          }), ds(Vf.people) && (0, aL.jsx)(Ln.i, {
            disabled: "enabled" !== Vf.people,
            onClick: () => {
              of("people")
            },
            children: Of("players" === Vf.peopleLabel ? `${fs}islandsPlayersButton` : `${fs}islandsInviteButton`)
          }), ds(Vf.unshare) && (0, aL.jsx)(Ln.i, {
            disabled: "enabled" !== Vf.unshare,
            onClick: () => {
              of("unshare")
            },
            children: Of(`${fs}islandsStopSharing`)
          }), ds(Vf.dismiss) && (0, aL.jsx)(Ln.i, {
            disabled: "enabled" !== Vf.dismiss,
            onClick: () => {
              wf(ts(kf, ef), "dismiss"), Kf && Jf()
            },
            children: Of(`${fs}islandsDismiss`)
          }), ds(Vf.leave) && (0, aL.jsx)(Ln.X, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Vf.leave,
            onClick: () => {
              of("leave")
            },
            children: Kf && zf.switch > 0 ? yf("islandsLeaveIn", zf.switch) : Of(`${fs}islandsLeave`)
          }), ds(Vf.delete) && (0, aL.jsx)(Ln.X, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Vf.delete,
            onClick: () => {
              of("delete")
            },
            children: zf.change > 0 && Vf.deleteWaits ? yf("islandsDeleteIn", zf.change) : Of(`${fs}islandsDelete`)
          })]
        })]
      })
    }
    const ss = "buildAFactory2Game:";

    function Ds(ff) {
      let {
        invite: tf,
        actions: If,
        full: ef,
        maxIslands: Lf,
        waitSeconds: nf,
        focus: Ef,
        focused: af,
        join: df,
        decline: sf,
        t: Df
      } = ff;
      const [zf, uf] = (0, bf.useState)(!1), Xf = (0, bf.useRef)(null);
      Kd(zf, Xf), (0, bf.useEffect)((() => {
        var ff;
        Ef && (uf(!0), null === (ff = Xf.current) || void 0 === ff || ff.focus(), af())
      }), [Ef, af]);
      const of = function(ff, tf, If, bf, ef) {
        return If ? {
          join: !1,
          note: {
            key: `${ga}islandsJoinTooMany`,
            params: {
              max: String(bf)
            }
          }
        } : ff.baf2InvitePlayers >= ef ? {
          join: !1,
          note: {
            key: `${ga}islandsJoinFull`
          }
        } : {
          join: tf.switch,
          note: null
        }
      }(tf, If, ef, Lf, 10), Cf = tf.baf2InviteIsland, wf = tf.baf2InvitePlayers, Uf = () => {
        var ff;
        uf(!1), null === (ff = Xf.current) || void 0 === ff || ff.focus()
      }, Jf = nf > 0 && null === of.note ? Df(`${ss}islandsJoinIn`, {
        time: nL(Df, nf)
      }) : Df(`${ss}islandsJoin`);
      return (0, aL.jsxs)("li", {
        ref: Xf,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...zf ? Od(Uf) : {},
        children: [(0, aL.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, aL.jsx)("strong", {
            className: "Baf2IslandName",
            children: Cf
          })
        }), (0, aL.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: zd(Df, `${ss}islandsInvitedBy`, {
            owner: tf.baf2InviteOwner
          })
        }), (0, aL.jsx)(Ad, {
          tier: tf.baf2InviteTier,
          t: Df
        }), (0, aL.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, aL.jsx)("span", {
            children: 1 === wf ? Df(`${ss}islandsPlayersCountOne`) : Df(`${ss}islandsPlayersCount`, {
              count: String(wf)
            })
          })
        }), of.note && (0, aL.jsx)(Sd, {
          note: of.note,
          t: Df
        }), zf && (0, aL.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: zd(Df, `${ss}islandsJoinConfirm`, {
            island: Cf
          })
        }), !zf && (0, aL.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Cf,
          children: [(0, aL.jsx)(Ln.y, {
            disabled: !of.join,
            onClick: () => {
              var ff;
              uf(!0), null === (ff = Xf.current) || void 0 === ff || ff.focus()
            },
            children: Jf
          }), (0, aL.jsx)(Ln.i, {
            onClick: sf,
            children: Df(`${ss}islandsDecline`)
          })]
        }), zf && (0, aL.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, aL.jsx)(Ln.y, {
            disabled: !of.join,
            onClick: df,
            children: Df(`${ss}islandsJoinYes`)
          }), (0, aL.jsx)(Ln.i, {
            onClick: Uf,
            children: Df(`${ss}islandsCancel`)
          })]
        })]
      })
    }

    function zs(ff) {
      let {
        invites: tf,
        actions: If,
        full: bf,
        maxIslands: ef,
        waitSeconds: Lf,
        focus: nf,
        focused: Ef,
        leave: af,
        declined: df,
        t: sf
      } = ff;
      const Df = wn();
      return (0, aL.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, aL.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: sf(`${ss}islandsInvitesTitle`)
        }), (0, aL.jsx)("ul", {
          className: "Baf2IslandCards",
          children: tf.map((ff => {
            const tf = ff.baf2InviteId;
            return (0, aL.jsx)(Ds, {
              invite: ff,
              actions: If,
              full: bf,
              maxIslands: ef,
              waitSeconds: Lf,
              focus: nf === tf,
              focused: Ef,
              join: () => {
                Df.send(et, {
                  baf2CoopAction: "accept",
                  baf2InviteId: tf
                }), af()
              },
              decline: () => {
                Df.send(et, {
                  baf2CoopAction: "decline",
                  baf2InviteId: tf
                }), df(tf)
              },
              t: sf
            }, tf)
          }))
        })]
      })
    }
    const us = "buildAFactory2Game:";

    function Xs(ff) {
      let {
        cards: tf,
        activeName: If,
        canStart: ef,
        waitSeconds: Lf,
        leave: nf,
        t: Ef
      } = ff;
      const af = wn(),
        [df, sf] = (0, bf.useState)(!1),
        [Df, zf] = (0, bf.useState)(""),
        uf = (0, bf.useRef)(null);
      Kd(df, uf), (0, bf.useEffect)((() => {
        var ff;
        df && (null === (ff = uf.current) || void 0 === ff || ff.focus())
      }), [df]);
      const Xf = Id(tf),
        of = fd(Df),
        Cf = td(of),
        wf = () => {
          ef && !Cf && (af.send(bt, {
            baf2IslandsAction: "new",
            baf2IslandName: of === Xf ? "" : of
          }), nf())
        },
        Uf = () => {
          var ff;
          sf(!1), null === (ff = uf.current) || void 0 === ff || ff.focus()
        };
      return (0, aL.jsxs)("li", {
        ref: uf,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...df ? Od(Uf) : {},
        children: [(0, aL.jsx)("strong", {
          className: "Baf2IslandName",
          children: Ef(`${us}islandsNewTitle`)
        }), !df && (0, aL.jsx)("p", {
          className: "Baf2IslandStats",
          children: Ef(`${us}islandsNewNote`)
        }), df && (0, aL.jsxs)(aL.Fragment, {
          children: [(0, aL.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: zd(Ef, `${us}islandsNewConfirm`, {
              name: If
            })
          }), (0, aL.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Ef(`${us}islandsNewNameLabel`), (0, aL.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: Df,
              placeholder: Xf,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: kd,
              onChange: ff => {
                zf(ff.target.value)
              },
              ...Td(wf, Uf)
            })]
          }), Cf && (0, aL.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Ef(`${us}islandsNameReserved`)
          })]
        }), (0, aL.jsxs)("div", {
          className: ce()("Baf2IslandButtons", {
            Stacked: df
          }),
          children: [(0, aL.jsx)(Ln.y, {
            disabled: !ef || df && Cf,
            onClick: () => {
              if (!df) return zf(Xf), void sf(!0);
              wf()
            },
            children: Lf > 0 ? Ef(`${us}islandsNewIn`, {
              time: nL(Ef, Lf)
            }) : Ef(df ? `${us}islandsNewConfirmButton` : `${us}islandsNew`)
          }), df && (0, aL.jsx)(Ln.i, {
            onClick: Uf,
            children: Ef(`${us}islandsCancel`)
          })]
        })]
      })
    }

    function os(ff) {
      var tf, If;
      let {
        message: ef,
        arrivedAtMs: Lf,
        close: nf,
        leave: Ef,
        openSocial: af
      } = ff;
      const df = wn(),
        {
          t: sf
        } = (0, ue.B)(),
        Df = Yd(1e3),
        [zf, uf] = (0, bf.useState)(null),
        [Xf, of] = (0, bf.useState)(new Map),
        [Cf, wf] = (0, bf.useState)(new Set),
        Uf = ef.baf2IslandCards,
        Jf = function(ff, tf, If, bf) {
          return (null !== ff && void 0 !== ff ? ff : []).filter((ff => tf + ff.baf2InviteLeftMs > If && !bf.has(ff.baf2InviteId)))
        }(ef.baf2IslandsInvites, Lf, Df, Cf),
        rf = Jf.map((ff => ff.baf2InviteId)).join(" "),
        Tf = (0, bf.useRef)(null),
        Of = ld(Tf);
      Bd(), (0, bf.useEffect)((() => {
        var ff, tf;
        null !== (ff = Tf.current) && void 0 !== ff && ff.contains(document.activeElement) || (null === (tf = Tf.current) || void 0 === tf || tf.focus())
      }), [ef, rf]), (0, bf.useEffect)((() => {
        of((ff => function(ff, tf, If, bf) {
          const ef = new Map;
          for (const Lf of tf) {
            const tf = ff.get(Lf.baf2IslandId);
            tf && (void 0 !== tf.untilGone || bf < tf.answer) && cd(tf, Lf, If) && ef.set(Lf.baf2IslandId, tf)
          }
          return ef.size === ff.size ? ff : ef
        }(ff, ef.baf2IslandCards, Date.now(), ef.baf2IslandsAnswered)))
      }), [ef]);
      const kf = Ha(Lf, ef.baf2IslandsWaitMs, Df),
        Kf = ef.baf2IslandsBlocked,
        lf = nd(Kf, kf),
        Bf = function(ff, tf) {
          const If = nd(ff, 0);
          return {
            switch: If.switch ? tf : 0,
            change: If.change ? tf : 0
          }
        }(Kf, kf),
        Qf = Uf.length >= ef.baf2IslandsMax,
        Yf = Uf.length > 0,
        Af = function(ff, tf, If) {
          return ff + Math.max(0, If - tf)
        }(ef.baf2IslandsNowMs, Lf, Df),
        Sf = null !== (tf = null === (If = Uf.find((ff => ff.baf2IslandActive))) || void 0 === If ? void 0 : If.baf2IslandName) && void 0 !== tf ? tf : "",
        Vf = function(ff) {
          const tf = ff.filter(od).length;
          return tf <= 1 && tf < ff.length
        }(Uf),
        jf = !0 === ef.baf2IslandsCoop,
        Rf = function(ff, tf) {
          const If = ff.find((ff => ff.baf2IslandActive)),
            bf = null === If || void 0 === If ? void 0 : If.baf2IslandCoop;
          return If && "member" === (null === bf || void 0 === bf ? void 0 : bf.baf2CoopRole) ? {
            key: `${ga}islandsKeepOwnMember`,
            names: {
              owner: bf.baf2CoopOwner,
              island: If.baf2IslandName
            }
          } : {
            key: tf ? `${ga}islandsKeepOwn` : `${ga}islandsKeepOwnSolo`
          }
        }(Uf, jf),
        [Pf, yf] = (0, bf.useState)(null);
      (0, bf.useEffect)((() => {
        void 0 !== ef.baf2IslandsFocusInvite && yf(ef.baf2IslandsFocusInvite)
      }), [ef]);
      const mf = (0, bf.useCallback)((() => {
          yf(null)
        }), []),
        hf = zf ? Uf.find((ff => ff.baf2IslandId === zf.id)) : void 0,
        vf = zf && hf && "hidden" !== Cd(hf, lf, Vf, Qf, jf, Kf)[zf.mode] ? zf : null;
      return (0, aL.jsx)(en.e, {
        close: nf,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, aL.jsxs)("section", {
          ref: Tf,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Of ? {
            marginTop: `${Of.marginTop}px`,
            maxHeight: `${Of.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, aL.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aL.jsxs)("div", {
              children: [(0, aL.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: sf(`${us}islandsTitle`)
              }), Yf && (0, aL.jsx)("p", {
                children: sf(`${us}islandsSubtitle`, {
                  count: String(Uf.length),
                  max: String(ef.baf2IslandsMax)
                })
              })]
            }), (0, aL.jsx)(Ln.o, {
              ariaLabel: sf(`${us}islandsClose`),
              onClick: nf
            })]
          }), (0, aL.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Kf && (0, aL.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: zd(sf, bd(Kf, ed(Uf)), {
                island: Sf
              })
            }), Yf && Jf.length > 0 && (0, aL.jsx)(zs, {
              invites: Jf,
              actions: lf,
              full: Qf,
              maxIslands: ef.baf2IslandsMax,
              waitSeconds: Bf.switch,
              focus: Pf,
              focused: mf,
              leave: Ef,
              declined: ff => {
                wf((tf => new Set(tf).add(ff)))
              },
              t: sf
            }), Yf && (0, aL.jsxs)(aL.Fragment, {
              children: [Qf && (0, aL.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: sf(`${us}islandsFull`, {
                  max: String(ef.baf2IslandsMax)
                })
              }), (0, aL.jsx)("p", {
                className: "Baf2IslandsNote",
                children: zd(sf, Rf.key, Rf.names)
              }), (0, aL.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [Uf.map((ff => {
                  const tf = ff.baf2IslandId;
                  return (0, aL.jsx)(cs, {
                    card: ff,
                    keepOwn: Vf,
                    coopOn: jf,
                    openSocial: af,
                    blocked: Kf,
                    maxIslands: ef.baf2IslandsMax,
                    serverNowMs: Af,
                    nowMs: Df,
                    actions: lf,
                    full: Qf,
                    waits: Bf,
                    answered: ef.baf2IslandsAnswered,
                    mode: (null === vf || void 0 === vf ? void 0 : vf.id) === tf ? vf.mode : null,
                    setMode: ff => {
                      uf(null === ff ? null : {
                        id: tf,
                        mode: ff
                      })
                    },
                    pending: cd(Xf.get(tf), ff, Df),
                    onSent: (If, bf) => {
                      of((ef => {
                        const Lf = {
                          atMs: Date.now(),
                          from: ff.baf2IslandName,
                          answer: If
                        };
                        return new Map(ef).set(tf, bf ? {
                          ...Lf,
                          untilGone: bf
                        } : Lf)
                      }))
                    },
                    leave: Ef,
                    switchTo: () => {
                      df.send(bt, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: tf
                      }), Ef()
                    },
                    t: sf
                  }, tf)
                })), !Qf && (0, aL.jsx)(Xs, {
                  cards: Uf,
                  activeName: Sf,
                  canStart: lf.change,
                  waitSeconds: Bf.change,
                  leave: Ef,
                  t: sf
                })]
              })]
            })]
          })]
        })
      })
    }
    var Cs = If(4573);
    const ws = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        lb: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Us = Object.keys(ws),
      rs = new Set([...Object.keys(Nt), ...[...lt.Press.recipes, ...lt["Wire Mill"].recipes].map((ff => ff.output))]),
      Ts = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Os = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      ks = / Bar$|Alloy$/,
      Ks = /Porkchop|Beef|Mutton|Venison|Steak/,
      ls = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Bs = (0, bf.memo)((function(ff) {
      let {
        item: tf,
        name: If,
        amount: bf,
        selected: ef,
        small: Lf,
        onPick: nf
      } = ff;
      return (0, aL.jsxs)("button", {
        type: "button",
        className: ce()("Baf2TermTile", {
          On: ef,
          Small: Lf
        }),
        "aria-label": `${If}: ${bf}`,
        "aria-pressed": ef,
        onClick: () => {
          nf(tf)
        },
        children: [(0, aL.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, aL.jsx)(oe.c, {
            itemName: tf,
            amount: 0
          })
        }), (0, aL.jsx)("span", {
          className: "Baf2TermCount",
          children: eL(bf, 1e4)
        }), !Lf && (0, aL.jsx)("span", {
          className: "Baf2TermName",
          children: If
        })]
      })
    }));

    function Qs(ff) {
      let {
        store: tf,
        close: If,
        send: ef
      } = ff;
      const {
        t: Lf
      } = (0, ue.B)(), {
        isTouchScreen: nf
      } = (0, Ee.m)(["isTouchScreen"]);
      ! function(ff) {
        const [tf, If] = (0, bf.useState)(ff.version);
        (0, bf.useEffect)((() => (If(ff.version), ff.subscribe((() => {
          If(ff.version)
        })))), [ff])
      }(tf);
      const [Ef, af] = (0, bf.useState)("all"), [df, sf] = (0, bf.useState)(!1), [Df, zf] = (0, bf.useState)(""), [uf, Xf] = (0, bf.useState)(""), [of, Cf] = (0, bf.useState)(null), [wf, Uf] = (0, bf.useState)(!1), [Jf, rf, Tf] = function() {
        const ff = (0, bf.useRef)(null),
          [tf, If] = (0, bf.useState)(!1),
          ef = () => {
            const tf = ff.current;
            If(null !== tf && tf.scrollLeft + tf.clientWidth < tf.scrollWidth - 1)
          };
        return (0, bf.useEffect)(ef), (0, bf.useEffect)((() => {
          const tf = ff.current;
          if (!tf) return;
          const If = new ResizeObserver(ef);
          return If.observe(tf), () => {
            If.disconnect()
          }
        }), []), [ff, tf, ef]
      }(), Of = (0, bf.useMemo)((() => new Map), [Lf]), kf = ff => {
        let tf = Of.get(ff);
        return void 0 === tf && (tf = function(ff, tf) {
          const If = /^(.+) \((.+)\)$/.exec(ff);
          return If ? tf(If[2], If[1]) : ff
        }((0, Ge.e)(Lf, ff), ((ff, tf) => Lf("buildAFactory2Game:terminalTileKind", {
          kind: ff,
          base: tf
        }))), Of.set(ff, tf)), tf
      }, Kf = tf.isReadOnly(), lf = wf && !Kf, Bf = tf.recent(), Qf = tf.items(), Yf = uf.trim().toLowerCase(), Af = lf ? tf.heldItems(of) : ("recent" === Ef ? Bf : Qf).filter((ff => {
        const tf = kf(ff);
        return ("all" === Ef || "recent" === Ef || function(ff) {
          return pe(ff) ? "farm" : Ts.test(ff) ? "nuclear" : ks.test(ff) ? "bars" : Ks.test(ff) ? "farm" : Os.test(ff) ? "lb" : rs.has(ff) ? "parts" : ls.test(ff) ? "farm" : "other"
        }(ff) === Ef) && ("" === Yf || tf.toLowerCase().includes(Yf)) && ("" === Df || tf.toUpperCase().startsWith(Df))
      })), Sf = new Set(Qf.map((ff => kf(ff).charAt(0).toUpperCase()))), Vf = ff => lf ? tf.heldAmount(ff) : tf.amount(ff), jf = !lf && "recent" !== Ef && Bf.length > 0, Rf = function(ff, tf) {
        return null !== ff && tf.includes(ff) ? ff : null
      }(of, jf ? [...Af, ...Bf] : Af), Pf = null === Rf ? 0 : tf.amount(Rf), yf = null === Rf ? 0 : Vf(Rf), mf = (0, bf.useCallback)((ff => {
        Cf((tf => tf === ff ? null : ff))
      }), []), hf = ff => yf > 0 || lf && null === Rf && "fill" === ff && Af.length > 0, vf = lf ? [
        ["one", Lf("buildAFactory2Game:terminalStoreOne")],
        ["stack", Lf("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Lf(null === Rf ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Lf("buildAFactory2Game:terminalTakeOne")],
        ["stack", Lf("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Lf("buildAFactory2Game:terminalFill")]
      ], Nf = lf ? Lf("buildAFactory2Game:terminalStoreEmpty") : "" !== Df ? Lf("buildAFactory2Game:terminalEmptyLetter", {
        letter: Df
      }) : "" !== Yf ? Lf("buildAFactory2Game:terminalEmptySearch", {
        query: uf
      }) : Lf("buildAFactory2Game:terminalEmpty");
      return (0, aL.jsx)(en.e, {
        close: If,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, aL.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, aL.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aL.jsxs)("div", {
              children: [(0, aL.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Lf(tf.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, aL.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, aL.jsx)("span", {
                  className: ce()({
                    Off: lf
                  }),
                  children: Lf("buildAFactory2Game:terminalSubtitle", {
                    count: String(tf.siloCount())
                  })
                }), !Kf && (0, aL.jsx)("span", {
                  className: ce()({
                    Off: !lf
                  }),
                  children: Lf("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Kf && (0, aL.jsx)(Cs.b, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Lf("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Lf("buildAFactory2Game:terminalModeStore")
              }],
              value: lf ? "store" : "take",
              onChange: ff => {
                Uf("store" === ff), Cf(null)
              },
              ariaLabel: Lf("buildAFactory2Game:terminalModes")
            }), (0, aL.jsx)(Ln.o, {
              onClick: If
            })]
          }), (0, aL.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, aL.jsxs)("div", {
              className: ce()("Baf2TermTools", {
                Hidden: lf
              }),
              children: [(0, aL.jsx)("div", {
                ref: Jf,
                className: ce()("Baf2TermChips", {
                  MoreRight: rf
                }),
                onScroll: Tf,
                children: df ? (0, aL.jsxs)(aL.Fragment, {
                  children: [(0, aL.jsx)("button", {
                    type: "button",
                    "aria-label": Lf("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      sf(!1), zf("")
                    },
                    children: "\u2190"
                  }), [...Sf].sort().map((ff => (0, aL.jsx)("button", {
                    type: "button",
                    className: ce()({
                      On: Df === ff
                    }),
                    onClick: () => {
                      zf(Df === ff ? "" : ff)
                    },
                    children: ff
                  }, ff)))]
                }) : (0, aL.jsxs)(aL.Fragment, {
                  children: [(0, aL.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      sf(!0)
                    },
                    children: Lf("buildAFactory2Game:terminalLetters")
                  }), Us.map((ff => (0, aL.jsx)("button", {
                    type: "button",
                    className: ce()({
                      On: Ef === ff
                    }),
                    onClick: () => {
                      af(ff)
                    },
                    children: Lf(ws[ff])
                  }, ff)))]
                })
              }), !nf && (0, aL.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: uf,
                placeholder: Lf("buildAFactory2Game:terminalSearch"),
                "aria-label": Lf("buildAFactory2Game:terminalSearch"),
                onChange: ff => {
                  Xf(ff.target.value)
                },
                onKeyDown: ff => {
                  ff.stopPropagation()
                }
              }), (0, aL.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Lf("buildAFactory2Game:terminalResort"),
                title: Lf("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  tf.resort()
                },
                children: "\u21c5"
              })]
            }), jf && (0, aL.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, aL.jsx)("span", {
                children: Lf(ws.recent)
              }), Bf.map((ff => (0, aL.jsx)(Bs, {
                item: ff,
                name: kf(ff),
                amount: tf.amount(ff),
                selected: Rf === ff,
                small: !0,
                onPick: mf
              }, ff)))]
            }), (0, aL.jsx)("div", {
              className: "Baf2TermTiles",
              children: Af.length > 0 ? Af.map((ff => (0, aL.jsx)(Bs, {
                item: ff,
                name: kf(ff),
                amount: Vf(ff),
                selected: Rf === ff,
                onPick: mf
              }, ff))) : (0, aL.jsx)("p", {
                className: "Baf2TermEmpty",
                children: Nf
              })
            }), (0, aL.jsxs)("div", {
              className: ce()("Baf2TermActions", {
                Hidden: lf && 0 === Af.length
              }),
              children: [(0, aL.jsx)("span", {
                className: "Baf2TermPicked",
                children: Kf ? (0, aL.jsxs)(aL.Fragment, {
                  children: [null !== Rf && Pf > 0 ? kf(Rf) : Lf("buildAFactory2Game:terminalVisiting"), (0, aL.jsx)("small", {
                    children: Lf("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== Rf ? (0, aL.jsxs)(aL.Fragment, {
                  children: [kf(Rf), (0, aL.jsx)("small", {
                    children: Lf("buildAFactory2Game:terminalStored", {
                      amount: Pf.toLocaleString()
                    })
                  })]
                }) : Lf(lf ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Kf && vf.map((ff => {
                let [If, bf] = ff;
                const Lf = "fill" === If ? Ln.q : Ln.i;
                return (0, aL.jsx)(Lf, {
                  className: "Baf2TermTake",
                  disabled: !hf(If),
                  onClick: () => {
                    (ff => {
                      hf(ff) && ef(null === Rf ? tf.putAll() : lf ? tf.put(ff, Rf) : tf.take(ff, Rf))
                    })(If)
                  },
                  children: bf
                }, If)
              }))]
            })]
          })]
        })
      })
    }

    function Ys(ff) {
      let {
        kind: tf,
        icon: If,
        label: bf,
        number: ef,
        preview: Lf,
        note: nf,
        tone: Ef = null,
        share: af,
        onExplain: df
      } = ff;
      return (0, aL.jsxs)("button", {
        type: "button",
        className: ce()("NxLane", tf, {
          Warn: "warn" === Ef,
          Danger: "danger" === Ef
        }),
        onClick: df,
        children: [(0, aL.jsxs)("span", {
          className: "NxLaneHead",
          children: [If, (0, aL.jsx)("span", {
            className: "NxLaneLabel",
            children: bf
          })]
        }), (0, aL.jsxs)("span", {
          className: "NxLaneNum",
          children: [ef, Lf && (0, aL.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Lf]
          })]
        }), (0, aL.jsx)("span", {
          className: "NxLaneNote",
          children: nf
        }), void 0 !== af && (0, aL.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, af)) + "%"
          }
        })]
      })
    }

    function As(ff) {
      let {
        kind: tf,
        step: If,
        short: bf,
        planned: ef
      } = ff;
      return (0, aL.jsx)("i", {
        className: ce()("NxPipe", tf, `Step${If}`, {
          Short: bf,
          Planned: ef
        }),
        "aria-hidden": "true"
      })
    }

    function Ss(ff) {
      let {
        max: tf,
        bands: If,
        ticks: bf,
        now: ef,
        settle: Lf,
        settleTone: nf,
        onExplain: Ef
      } = ff;
      const af = ff => Math.max(0, Math.min(tf, ff)) / tf * 100 + "%";
      let df = 0;
      return (0, aL.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Ef,
        children: [(0, aL.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [If.map((ff => {
            const tf = {
              bottom: af(df),
              height: `calc(${af(ff.upTo)} - ${af(df)})`
            };
            return df = ff.upTo, (0, aL.jsx)("i", {
              className: ce()("NxGaugeBand", ff.kind),
              style: tf
            }, ff.kind)
          })), null !== ef && (0, aL.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: af(ef)
            }
          }), void 0 !== Lf && null !== Lf && (0, aL.jsx)("i", {
            className: ce()("NxGaugeSettle", {
              Bad: "bad" === nf
            }),
            style: {
              bottom: af(Lf)
            }
          })]
        }), (0, aL.jsx)("span", {
          className: "NxGaugeTicks",
          children: bf.map((ff => (0, aL.jsx)("small", {
            style: {
              bottom: af(ff)
            },
            children: ff
          }, ff)))
        })]
      })
    }

    function Vs(ff) {
      const [tf, If] = (0, bf.useState)(null), [ef, Lf] = (0, bf.useState)((() => {
        try {
          return null === window.localStorage.getItem(ff)
        } catch {
          return !1
        }
      })), nf = (0, bf.useRef)(null);
      (0, bf.useEffect)((() => () => {
        null !== nf.current && clearTimeout(nf.current)
      }), []);
      const Ef = (0, bf.useCallback)((tf => {
          If(tf), Lf(!1);
          try {
            window.localStorage.setItem(ff, "1")
          } catch {}
          null !== nf.current && clearTimeout(nf.current), nf.current = setTimeout((() => {
            nf.current = null, If(null)
          }), 5e3)
        }), [ff]),
        af = (0, bf.useCallback)(((tf, If) => {
          const bf = `${ff}:${tf}`;
          try {
            if (null !== window.localStorage.getItem(bf)) return;
            window.localStorage.setItem(bf, "1")
          } catch {
            return
          }
          Ef(If)
        }), [Ef, ff]);
      return {
        explained: tf,
        hinting: ef,
        explain: Ef,
        explainOnce: af
      }
    }

    function Rs(ff) {
      let {
        text: tf,
        tone: If,
        explained: bf
      } = ff;
      return (0, aL.jsxs)("p", {
        className: ce()("NxStatus", null === bf ? If : "Explain"),
        "aria-live": "polite",
        children: [null !== bf && (0, aL.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== bf && void 0 !== bf ? bf : tf]
      })
    }
    const Ps = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function ys(ff, tf) {
      const If = Number(ff[tf]);
      return 1 === If || 2 === If || 3 === If ? If : 0
    }

    function ms(ff) {
      return !!ba("reactor", ff.baf2RxNeed) || void 0 !== ff.baf2RxLayout && ff.baf2RxNeed.some((ff => {
        let [tf, If] = ff;
        return If > 0 && Ps.includes(tf)
      }))
    }
    const hs = "buildAFactory2Game:";

    function vs(ff) {
      let {
        status: tf,
        store: If,
        busy: bf
      } = ff;
      const {
        t: ef
      } = (0, ue.B)();
      return function(ff) {
        return 0 !== (ff.baf2RxFlags & yf) && (!ff.baf2RxFormed || void 0 !== ff.baf2RxLayout)
      }(tf) ? (0, aL.jsx)(Ln.q, {
        disabled: !ms(tf) || bf,
        onClick: () => {
          If.tap("fill", (() => {
            If.send("fill")
          }))
        },
        children: ef(void 0 !== tf.baf2RxLayout ? `${hs}rxFillLayout` : `${hs}rxFill`)
      }) : null
    }

    function Ns(ff) {
      let {
        status: tf,
        store: If,
        readOnly: ef,
        bare: Lf = !1
      } = ff;
      const {
        t: nf
      } = (0, ue.B)(), Ef = tf.baf2RxLayout, [af, df, sf] = tf.baf2RxDims, Df = (0, bf.useMemo)((() => {
        if (void 0 === Ef) return 0;
        const ff = Uint8Array.from(Ef, ((ff, tf) => ys(Ef, tf)));
        return jE([af - 2, df - 2, sf - 2], ff).max
      }), [Ef, af, df, sf]);
      return void 0 === Ef ? null : (0, aL.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Lf && (0, aL.jsx)("span", {
          className: "Baf2RxHint",
          children: nf(`${hs}rxLayoutLine`, {
            amount: ca(Df)
          })
        }), !ef && (0, aL.jsx)(Ln.i, {
          onClick: () => {
            If.send("layout", 0)
          },
          children: nf(`${hs}rxLayoutHide`)
        })]
      })
    }
    const Gs = "buildAFactory2Game:",
      Zs = {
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

    function xs(ff) {
      let {
        id: tf,
        title: If,
        body: bf,
        bodyParams: ef,
        yes: Lf,
        cancel: nf,
        confirm: Ef
      } = ff;
      const {
        t: af
      } = (0, ue.B)();
      return (0, aL.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": tf,
        children: [(0, aL.jsx)("h3", {
          id: tf,
          children: af(If)
        }), (0, aL.jsx)("p", {
          children: af(bf, ef)
        }), (0, aL.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, aL.jsx)(Ln.k, {
            onClick: nf,
            children: af(`${Gs}rxCancel`)
          }), (0, aL.jsx)(Ln.V, {
            onClick: Ef,
            children: af(Lf)
          })]
        })]
      })
    }

    function is(ff) {
      const [tf, If] = (0, bf.useState)((() => ff.get()));
      return (0, bf.useEffect)((() => (If(ff.get()), ff.subscribe((() => {
        If(ff.get())
      })))), [ff]), tf
    }

    function Ms(ff) {
      let {
        kind: tf,
        cap: If,
        busy: ef = !1,
        whyNot: Lf = null,
        apart: nf
      } = ff;
      const {
        t: Ef
      } = (0, ue.B)(), [af, df] = (0, bf.useState)(!1), sf = null !== Lf, Df = (0, bf.useRef)(null);
      if ((0, bf.useEffect)((() => {
          sf && df(!1)
        }), [sf]), (0, bf.useLayoutEffect)((() => {
          var ff;
          const tf = null === (ff = Df.current) || void 0 === ff ? void 0 : ff.firstElementChild;
          sf ? null === tf || void 0 === tf || tf.setAttribute("aria-disabled", "true") : ef || null === tf || void 0 === tf || tf.removeAttribute("aria-disabled")
        })), !af || sf) return (0, aL.jsx)("span", {
        ref: Df,
        className: "Baf2RxApartWrap",
        children: (0, aL.jsx)(Ln.k, {
          disabled: ef,
          className: ce()({
            Baf2RxNotYet: sf
          }),
          onClick: () => {
            Lf ? Lf() : df(!0)
          },
          children: Ef(`${Gs}rxApart`)
        })
      });
      const zf = "battery" === tf,
        uf = void 0 === If ? `${Gs}batApartConfirmBodyPlan` : `${Gs}batApartConfirmBody`;
      return (0, aL.jsx)(xs, {
        id: `baf2ApartTitle_${tf}`,
        title: zf ? `${Gs}batApartConfirmTitle` : `${Gs}rxApartConfirmTitle`,
        body: zf ? uf : `${Gs}rxApartConfirmBody`,
        bodyParams: void 0 === If ? void 0 : {
          cap: If
        },
        yes: `${Gs}rxApart`,
        cancel: () => {
          df(!1)
        },
        confirm: () => {
          df(!1), nf()
        }
      })
    }

    function Ws(ff) {
      let {
        mood: tf,
        big: If
      } = ff;
      const bf = Zs[tf],
        ef = [];
      return bf.rows.forEach(((ff, tf) => {
        for (let If = 0; If < ff.length; If++) "." !== ff[If] && ef.push((0, aL.jsx)("rect", {
          x: If + 1,
          y: tf + 1,
          width: 1,
          height: 1,
          fill: "w" === ff[If] ? "#8fd3ff" : bf.colour
        }, `${If},${tf}`))
      })), (0, aL.jsxs)("svg", {
        className: ce()("Baf2RxFace", {
          Big: If,
          Alarm: "alarm" === tf
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, aL.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, aL.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), ef]
      })
    }

    function qs(ff) {
      return bL(ff, "+").replace("+", "")
    }

    function gs(ff) {
      let {
        kind: tf,
        dims: If,
        cap: bf,
        disabled: ef,
        compact: Lf,
        resize: nf
      } = ff;
      const {
        t: Ef
      } = (0, ue.B)(), {
        min: af,
        max: df
      } = SI(tf), sf = Math.min(bf, df), Df = [`${Gs}rxWide`, `${Gs}rxTall`, `${Gs}rxDeep`], zf = {
        w: String(If[0]),
        h: String(If[1]),
        d: String(If[2]),
        blocks: String(da(tf, If))
      };
      return (0, aL.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, aL.jsx)("div", {
          className: "Baf2RxSteppers",
          children: If.map(((ff, tf) => {
            const Lf = bf => {
                const ef = [If[0], If[1], If[2]];
                ef[tf] = ff + bf, nf(ef)
              },
              zf = ff >= sf;
            return (0, aL.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, aL.jsx)("button", {
                type: "button",
                "aria-label": Ef(`${Gs}rxSmaller`),
                disabled: ef || ff <= af,
                onClick: () => {
                  Lf(-1)
                },
                children: "\u2212"
              }), (0, aL.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [ff, (0, aL.jsx)("small", {
                  children: Ef(Df[tf])
                })]
              }), (0, aL.jsx)("button", {
                type: "button",
                "aria-label": Ef(`${Gs}rxBigger`),
                disabled: ef || zf,
                onClick: () => {
                  Lf(1)
                },
                children: zf && bf < df ? "\ud83d\udd12" : "+"
              })]
            }, Df[tf])
          }))
        }), !Lf && (0, aL.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === tf ? Ef(`${Gs}rxSizeLine`, {
            ...zf,
            water: String(aa(If))
          }) : Ef(`${Gs}batSizeLine`, zf)
        })]
      })
    }

    function ps(ff) {
      let {
        on: tf,
        label: If,
        disabled: bf,
        locked: ef,
        pending: Lf,
        toggle: nf
      } = ff;
      return (0, aL.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": tf,
        disabled: bf,
        "aria-disabled": ef || void 0,
        className: ce()("Baf2RxSwitch", {
          On: tf,
          Locked: ef,
          Pending: Lf
        }),
        onClick: nf,
        children: [(0, aL.jsx)("span", {
          className: "Baf2RxKnob"
        }), If]
      })
    }
    const Fs = "buildAFactory2Game:",
      Hs = .95;

    function fD(ff, tf) {
      return 0 !== (ff.baf2RxFlags & tf)
    }

    function tD(ff) {
      return "cryo" === ff ? Et.k : Et.l
    }

    function ID(ff) {
      var tf, If, bf, ef, Lf, nf, Ef, af, df;
      return ff.baf2RxCryo ? {
        sD: "cryo",
        usePerS: null !== (ef = ff.baf2RxCryoUse) && void 0 !== ef ? ef : 0,
        needPerS: null !== (Lf = ff.baf2RxCryoNeed) && void 0 !== Lf ? Lf : 0,
        inPerS: null !== (nf = ff.baf2RxCryoIn) && void 0 !== nf ? nf : 0,
        stored: null !== (Ef = ff.baf2RxCryoStored) && void 0 !== Ef ? Ef : 0,
        makersShort: null !== (af = ff.baf2RxMixersShort) && void 0 !== af ? af : 0,
        waterBeside: null !== (df = ff.baf2RxWaterUse) && void 0 !== df ? df : 0,
        pct: ff.baf2RxWater
      } : {
        sD: "water",
        usePerS: null !== (tf = ff.baf2RxWaterUse) && void 0 !== tf ? tf : 0,
        needPerS: null !== (If = ff.baf2RxWaterNeed) && void 0 !== If ? If : 0,
        inPerS: ff.baf2RxWaterIn,
        stored: ff.baf2RxWaterStored,
        makersShort: null !== (bf = ff.baf2RxCondensersShort) && void 0 !== bf ? bf : 0,
        waterBeside: 0,
        pct: ff.baf2RxWater
      }
    }

    function bD(ff) {
      const tf = "running" === ff.baf2RxState || "idle" === ff.baf2RxState;
      return ff.baf2RxFormed && ff.baf2RxTarget !== ff.baf2RxThrottle && tf ? eD(ff, ff.baf2RxTarget) : null
    }

    function eD(ff, tf) {
      const [If, bf, ef, , , , Lf, , nf] = ff.baf2RxStats, Ef = fD(ff, Rf), af = ID(ff), df = af.pct / 100, {
        gen: sf,
        out: Df,
        load: zf
      } = function(ff, tf, If, bf) {
        const ef = If ? lE : 1,
          Lf = Math.min(ff.fuelHeat * ef * Math.max(0, Math.min(1, tf)), ff.size * ef);
        return {
          gen: Lf,
          out: Lf,
          load: iE(Lf, ff.cooling, bf)
        }
      }({
        fuelHeat: If,
        cooling: bf,
        size: ef
      }, tf / 100, Ef, df), uf = WE(Lf || VE(...ff.baf2RxDims)), Xf = ff.baf2RxHeat, of = Math.abs(zf - Xf), Cf = function(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Et.l;
        const Lf = If ? lE : 1,
          nf = Math.min(ff.fuelHeat * Lf * tf / 100, ff.size * Lf),
          Ef = nf,
          af = ff.fuelHeat * Lf,
          df = ff.cooling * xE(bf.pct / 100),
          sf = af > 0 && df < ff.size * Lf ? Math.floor(100 * df / af) : 100,
          Df = nf * ef - bf.inPerS;
        return {
          out: Ef,
          hotAbove: sf >= 100 ? null : Math.max(0, sf),
          waterSecs: bf.pct >= 100 && Df > 1e-6 ? Math.max(0, bf.stored) / Df : null
        }
      }({
        fuelHeat: If,
        cooling: bf,
        size: ef
      }, tf, Ef, {
        pct: af.pct,
        inPerS: af.inPerS,
        stored: af.stored
      }, tD(af.sD));
      return {
        pct: tf,
        out: Df,
        coolPerS: sf * tD(af.sD),
        pelletsPerMin: nf > 0 ? Df / nf * 60 : 0,
        settle: zf,
        settleS: of > 2 ? uf * Math.log(of / 2) : 0,
        overheatS: zf > 100 && Xf < 100 ? uf * Math.log((zf - Xf) / (zf - 100)) : null,
        hotAbove: Cf.hotAbove,
        coolantSecs: Cf.waterSecs
      }
    }

    function LD(ff) {
      return ff.baf2RxThrottle <= 0 && "running" !== ff.baf2RxState ? 0 : eD(ff, ff.baf2RxTarget).pelletsPerMin / 60
    }

    function nD(ff, tf) {
      if (ff <= 0 || tf <= 0) return 0;
      const If = ff / tf;
      return If < .25 ? 1 : If < .5 ? 2 : If < .8 ? 3 : 4
    }

    function ED(ff, tf) {
      const If = {};
      for (const [bf, ef] of Object.entries(tf.params)) If[bf] = "time" === bf ? nL(ff, ef) : "amount" === bf ? ca(ef) : String(Math.round(ef));
      return ff(tf.key, If)
    }

    function aD(ff, tf) {
      return {
        key: `${Fs}${ff}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: tf
      }
    }

    function dD(ff) {
      var tf;
      const If = fD(ff, Rf),
        bf = "running" === ff.baf2RxState,
        ef = FE(ff),
        Lf = ff.baf2RxHeat;
      var nf;
      if (bf && Lf > kE) return {
        key: null !== (nf = ef.fix) && void 0 !== nf ? nf : `${Fs}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Ef = bf ? eD(ff, ff.baf2RxTarget).coolantSecs : null,
        af = "cryo" === ID(ff).sD;
      if (null !== Ef && Ef >= 1 && Ef <= 30) return aD(af ? "rxWarnCryo" : "rxWarnWater", "bad");
      const df = AE(VE(...ff.baf2RxDims)).waste,
        sf = bf ? ea(ff, df, LD(ff)).fullInS : null;
      if (null !== sf && sf <= 120 && ff.baf2RxWaste >= .5 * df) return aD("rxWarnWaste", "warn");
      if (null !== Ef && Ef >= 1) return aD(af ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Ef
      });
      const Df = "noWater" === ff.baf2RxState && Lf > kE;
      if (ff.baf2RxDamage >= 1 && !Df) return aD("rxDamagedHeals", "warn", {
        pct: ff.baf2RxDamage
      });
      if (ff.baf2RxCryoCut) return aD("rxFix_cryoCut", "warn");
      const zf = ID(ff);
      if ("noWater" === ff.baf2RxState && "cryo" === zf.sD) return aD("noWater" === ff.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const uf = ef.fix === `${Fs}rxFix_scramCool` || "idle" === ff.baf2RxState && ff.baf2RxTarget <= 0;
      if (uf && ff.baf2RxFuel <= 0) return aD("rxFix_noFuel", "warn");
      if (uf && ff.baf2RxWaterIn <= 0 && (null !== (tf = ff.baf2RxCryoIn) && void 0 !== tf ? tf : 0) <= 0) return aD("rxFix_noWater", "warn");
      const Xf = ef.fix === `${Fs}rxFix_scramCool` ? fa(ff) : null;
      if (null !== Xf) return {
        key: Xf.key,
        params: {
          amount: Xf.amount
        },
        tone: "info"
      };
      if ("running" !== ff.baf2RxState && "idle" !== ff.baf2RxState && null !== ef.fix) return {
        key: ef.fix,
        params: {},
        tone: "scram" === ff.baf2RxState ? "info" : Df ? "bad" : "warn"
      };
      var of;
      if ("idle" === ff.baf2RxState && ff.baf2RxTarget <= 0) return {
        key: null !== (of = ef.fix) && void 0 !== of ? of : `${Fs}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Cf = ff.baf2RxCryoStarved;
      if ("cryo" === zf.sD && Cf && zf.needPerS > 0 && zf.usePerS < Hs * zf.needPerS) return aD("noWater" === Cf ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const wf = "cryo" === zf.sD,
        Uf = zf.needPerS > 0 && zf.usePerS < Hs * zf.needPerS;
      if (wf ? Uf || zf.makersShort > 0 && zf.pct < 100 : zf.pct < 100) {
        const tf = wf && Uf ? Math.floor(100 * zf.usePerS / zf.needPerS) : Math.min(100, zf.pct);
        if (zf.makersShort > 0) {
          return aD(`${wf?"rxCryoShortLine":"rxWaterShortLine"}${1===zf.makersShort?"One":""}${!wf&&ff.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: tf,
            count: zf.makersShort
          })
        }
        return aD(wf ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: tf
        })
      }
      const Jf = function(ff) {
        const [tf, If, bf] = ff.baf2RxStats, ef = ID(ff), Lf = ME({
          fuelHeat: tf,
          cooling: If,
          size: bf
        }, "cryo" === ef.sD ? Et.e : 1, !0);
        return Math.max(0, Lf * tD(ef.sD) - ef.inPerS)
      }(ff);
      if (If && Jf > 0) return aD("cryo" === zf.sD ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(Jf)
      });
      if (Lf >= GE) return aD("rxHotLine", "warn");
      const rf = eD(ff, ff.baf2RxTarget);
      var Tf;
      if (null !== rf.overheatS) return aD("rxWillOverheat", "bad", {
        pct: ff.baf2RxTarget,
        time: rf.overheatS,
        safe: null !== (Tf = rf.hotAbove) && void 0 !== Tf ? Tf : 100
      });
      if (Math.abs(rf.settle - Lf) >= 3) return aD("rxSettling", "info", {
        pct: ff.baf2RxTarget,
        heat: Math.round(rf.settle),
        time: rf.settleS
      });
      const Of = fa(ff);
      if (null !== Of) return {
        key: Of.key,
        params: {
          amount: Of.amount
        },
        tone: "info"
      };
      const kf = function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== tf && ("running" !== tf || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === ff.rods ? `${qE}rxLimitNoRods` : `${qE}rxLimit_${NE(ff)}`
      }({
        rods: ff.baf2RxStats[3],
        ...HE(ff)
      }, ff.baf2RxState, ff.baf2RxOut >= Hs * ff.baf2RxMaxNow, !1);
      if (kf === `${Fs}rxLimit_size`) {
        const [tf, , If, bf] = ff.baf2RxStats, ef = bf > 0 && tf > 0 ? Math.ceil(If / (tf / bf) - 1e-9) : bf, Lf = ff.baf2RxDims.every((ff => ff >= SI("reactor").max));
        if (ef < bf) return aD(Lf ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: ef,
          have: bf
        });
        if (Lf) return aD("rxLimit_sizeMax", "info")
      }
      return null !== kf ? {
        key: kf,
        params: {},
        tone: "info"
      } : aD("rxSteady", "ok", {
        pct: ff.baf2RxTarget
      })
    }

    function cD(ff) {
      var tf;
      if (ff.melted) return aD("rxMeltedBody", "bad");
      if (-1 === ff.bad) return aD("rxFix_noRoom", "warn");
      if (ff.bad > 0) return aD(1 === ff.bad ? "rxBadOne" : "rxBad", "warn", {
        count: ff.bad
      });
      if (ff.left > 0) {
        const tf = 1 === ff.left ? "One" : "";
        return aD(ff.canFill ? `rxPlanLeft${tf}` : `rxPlanLeftNoFill${tf}`, "info", {
          count: ff.left
        })
      }
      if (0 === ff.rods) return aD("rxLimitNoRods", "warn");
      const If = null !== (tf = ff.idle) && void 0 !== tf ? tf : 0;
      return If > 0 ? aD(1 === If ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: If
      }) : aD("rxPlanReady", "ok")
    }

    function sD(ff) {
      return Math.floor(Math.max(0, ff[1] - 1) / 2)
    }

    function DD(ff) {
      if (ff >= PE && ff < yE) {
        const tf = ff - PE;
        return {
          key: 0 === tf ? `${Fs}rxWhy_rodAlone` : 1 === tf ? `${Fs}rxWhy_rodOne` : `${Fs}rxWhy_rod`,
          params: {
            count: String(tf),
            heat: String(oE * (1 + CE * tf))
          }
        }
      }
      return ff === yE ? {
        key: `${Fs}rxWhy_channel`,
        params: {
          amount: String(UE)
        }
      } : ff === mE ? {
        key: `${Fs}rxWhy_deadChannel`,
        params: {}
      } : ff === hE ? {
        key: `${Fs}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Fs}rxWhy_core`,
        params: {}
      }
    }
    const zD = "buildAFactory2Game:";

    function uD(ff, tf) {
      return 0 !== (ff.baf2RxFlags & tf)
    }

    function XD(ff) {
      let {
        status: tf,
        pending: If,
        store: bf,
        explain: ef
      } = ff;
      const {
        t: Lf
      } = (0, ue.B)(), nf = uD(tf, jf), Ef = tf.baf2RxTarget, af = tf.baf2RxThrottle, df = function(ff) {
        return {
          press: () => {
            ff.throttlePress()
          },
          drag: tf => {
            ff.throttleDrag(tf)
          },
          release: () => {
            ff.throttleRelease()
          }
        }
      }(bf), sf = null === (Df = eD(tf, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, Df - 10),
        red: Df
      };
      var Df;
      return (0, aL.jsxs)("div", {
        className: ce()("Baf2RxThrottle", {
          Off: nf
        }),
        onClick: () => {
          nf && ef(`${zD}rxWhy_startFirst`)
        },
        children: [(0, aL.jsx)("span", {
          className: "HideNarrow",
          children: Lf(`${zD}rxThrottle`)
        }), (0, aL.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, aL.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Ef,
            disabled: nf,
            style: nf ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Lf(`${zD}rxThrottle`),
            onPointerDown: () => {
              df.press();
              const ff = () => {
                window.removeEventListener("pointerup", ff), window.removeEventListener("pointercancel", ff), df.release()
              };
              window.addEventListener("pointerup", ff), window.addEventListener("pointercancel", ff)
            },
            onKeyUp: df.release,
            onChange: ff => {
              df.drag(Number(ff.target.value))
            }
          }), (0, aL.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${sf.amber}%, #ffb020 ${sf.amber}% ${sf.red}%, #ff3b30 ${sf.red}%)`
            },
            "aria-hidden": "true"
          }), (0, aL.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${af}% + ${8*(1-af/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, aL.jsxs)("b", {
          children: [`${Ef}%`, (0, aL.jsx)("i", {
            className: ce()("Baf2RxPendingDot", {
              On: If
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function oD(ff) {
      let {
        status: tf
      } = ff;
      const {
        t: If
      } = (0, ue.B)(), bf = eD(tf, tf.baf2RxTarget), ef = ID(tf).sD, Lf = If("cryo" === ef ? `${zD}rxRateCryo` : `${zD}rxRateWater`, {
        rate: qs(bf.coolPerS)
      }), nf = If(`${zD}rxChain`, {
        pct: String(tf.baf2RxTarget),
        out: ca(bf.out),
        heat: String(Math.round(bf.settle)),
        coolant: Lf
      }), Ef = null !== bf.coolantSecs ? bf.coolantSecs >= 1 ? If("cryo" === ef ? `${zD}rxThrottleCryoOut` : `${zD}rxThrottleWaterOut`, {
        time: nL(If, bf.coolantSecs)
      }) : If("cryo" === ef ? `${zD}rxThrottleCryoDry` : `${zD}rxThrottleWaterDry`) : null;
      return (0, aL.jsxs)("p", {
        className: "Baf2RxChain",
        children: [nf, null !== Ef ? (0, aL.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Ef]
        }) : (0, aL.jsxs)("span", {
          children: [" \xb7 ", If(`${zD}rxChainPellets`, {
            amount: sa(bf.pelletsPerMin)
          })]
        })]
      })
    }

    function CD(ff) {
      let {
        view: tf,
        store: If,
        explain: ef,
        explainOnce: Lf
      } = ff;
      const {
        t: nf
      } = (0, ue.B)(), {
        status: Ef
      } = tf, [af, df] = (0, bf.useState)(!1), sf = uD(Ef, jf), zf = uD(Ef, Rf), uf = !uD(Ef, mf), Xf = Ef.baf2RxHeat > 100;
      return (0, aL.jsxs)(aL.Fragment, {
        children: [(0, aL.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, aL.jsx)(XD, {
            status: Ef,
            pending: tf.throttlePending,
            store: If,
            explain: ef
          }), (0, aL.jsx)(ps, {
            on: zf,
            label: zf ? nf(`${zD}rxOdLeft`, {
              time: nL(nf, Ef.baf2RxOdLeft)
            }) : nf(`${zD}rxOverdrive`),
            locked: uf,
            pending: 0 !== (tf.pendingFlags & Rf),
            toggle: () => {
              uf ? ef(`${zD}rxOverdriveTier`, {
                amount: String(Df(13))
              }) : zf ? If.setFlag(Rf, !1) : tf.odConfirmed ? If.setFlag(Rf, !0) : df(!0)
            }
          }), sf || tf.startGuard ? (0, aL.jsx)(Ln.y, {
            disabled: tf.busy.has("start") || tf.startGuard,
            onClick: () => {
              If.tap("start", (() => {
                If.setFlag(jf, !1)
              }))
            },
            children: nf(tf.startGuard ? `${zD}rxStarting` : `${zD}rxStart`)
          }) : (0, aL.jsx)("span", {
            className: ce()("Baf2RxScram", {
              Pulse: Xf
            }),
            children: (0, aL.jsx)(Ln.V, {
              onClick: () => {
                If.shutDown()
              },
              children: nf(`${zD}rxScram`)
            })
          })]
        }), (0, aL.jsx)(oD, {
          status: Ef
        }), af && (0, aL.jsx)(xs, {
          id: "baf2RxOdTitle",
          title: `${zD}rxOdConfirmTitle`,
          body: `${zD}rxOdConfirmBody`,
          yes: `${zD}rxOdConfirm`,
          cancel: () => {
            df(!1)
          },
          confirm: () => {
            df(!1), If.tap("odConfirm", (() => {
              If.confirmOverdrive(), If.setFlag(Rf, !0)
            })), Lf(`${zD}rxWhy_overdrive`)
          }
        })]
      })
    }

    function wD(ff) {
      let {
        view: tf,
        store: If,
        keepSize: bf
      } = ff;
      const {
        t: ef
      } = (0, ue.B)(), {
        status: Lf
      } = tf;
      return (0, aL.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, aL.jsx)(gs, {
          kind: "reactor",
          dims: tf.dims,
          cap: Lf.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: ff => {
            If.resize(ff)
          }
        }), bf ? (0, aL.jsx)(Ln.k, {
          onClick: bf,
          children: ef(`${zD}rxKeepSize`)
        }) : (0, aL.jsxs)(aL.Fragment, {
          children: [(0, aL.jsx)(ps, {
            on: tf.guide,
            label: ef(`${zD}rxGuide`),
            toggle: () => {
              If.toggleGuide()
            }
          }), uD(Lf, vf) && (0, aL.jsx)(ps, {
            on: tf.starter,
            label: ef(`${zD}rxStarter`),
            toggle: () => {
              If.toggleStarter()
            }
          }), (0, aL.jsx)(vs, {
            status: Lf,
            store: If,
            busy: tf.busy.has("fill")
          })]
        })]
      })
    }

    function UD(ff) {
      let {
        need: tf,
        kind: If = "reactor",
        explain: bf
      } = ff;
      const {
        t: ef
      } = (0, ue.B)(), Lf = tf.length <= 3, nf = tf.reduce(((ff, tf) => {
        let [, If] = tf;
        return ff + If
      }), 0);
      return (0, aL.jsxs)("div", {
        className: ce()("Baf2RxParts", {
          Compact: !Lf
        }),
        onClick: () => {
          bf("battery" === If ? `${zD}batWhy_store` : `${zD}rxShellHint`)
        },
        children: [nf > 0 && (0, aL.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === nf ? ef(`${zD}rxBlocksOne`) : ef(`${zD}rxBlocks`, {
            blocks: String(nf)
          })
        }), 0 === tf.length ? (0, aL.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: ef("battery" === If ? `${zD}batPartsDone` : `${zD}rxShellDone`)
        }) : Ia(tf).map((ff => {
          let [tf, If, bf] = ff;
          const nf = function(ff) {
            const tf = Ea[ff];
            if (void 0 === tf) return null;
            const [If, bf, ef] = La[tf].colour.map((ff => Math.round(255 * ff)));
            return `rgb(${If}, ${bf}, ${ef})`
          }(tf);
          return (0, aL.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Ge.e)(ef, tf),
            children: [(0, aL.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === nf ? {
                visibility: "hidden"
              } : {
                background: nf
              },
              title: ef(`${zD}rxShopGhost`)
            }), (0, aL.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, aL.jsx)(oe.c, {
                itemName: tf,
                amount: 0
              })
            }), (0, aL.jsx)("span", {
              className: "Baf2RxChipName",
              children: Lf ? `${If} ${Ef=(0,Ge.e)(ef,tf),Ef.replace(/^(Reactor|Battery) (?=\S)/,"")}` : If
            }), bf >= If ? (0, aL.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, aL.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Lf ? ef(`${zD}rxShopShort`, {
                count: String(If - bf)
              }) : "\u2212" + (If - bf)
            })]
          }, tf);
          var Ef
        }))]
      })
    }
    const JD = "buildAFactory2Game:";

    function rD(ff) {
      var tf, If, ef, Lf, nf, Ef, af;
      let {
        store: df,
        close: sf
      } = ff;
      const {
        t: Df
      } = (0, ue.B)(), zf = wn(), uf = is(df), {
        explained: Xf,
        explain: of
      } = Vs("baf2RxExplained"), Cf = (0, bf.useCallback)(((ff, tf) => {
        of(Df(ff, tf))
      }), [of, Df]), wf = null === uf || void 0 === uf ? void 0 : uf.status, Uf = !0 === (null === wf || void 0 === wf ? void 0 : wf.baf2BatReadOnly), Jf = ff => {
        wf && zf.send(Sf, Vf(wf.baf2BatAt, ff))
      }, [rf, Tf, Of] = null !== (tf = null === uf || void 0 === uf ? void 0 : uf.dims) && void 0 !== tf ? tf : [0, 0, 0], kf = ca(null !== (If = null === uf || void 0 === uf ? void 0 : uf.capacity) && void 0 !== If ? If : 0), Kf = !0 === (null === wf || void 0 === wf ? void 0 : wf.baf2BatFormed), lf = null !== (ef = null === wf || void 0 === wf ? void 0 : wf.baf2BatStored) && void 0 !== ef ? ef : 0, Bf = Math.max(1, null !== (Lf = null === wf || void 0 === wf ? void 0 : wf.baf2BatIslandCap) && void 0 !== Lf ? Lf : 1), Qf = Math.min(100, 100 * lf / Bf), Yf = null === wf || void 0 === wf ? void 0 : wf.baf2BatNetPerS, Af = function(ff, tf, If) {
        return If > 0 && tf >= If ? "full" : void 0 !== ff && ff >= .05 ? "charging" : void 0 !== ff && ff <= -.05 && tf > 0 ? "draining" : "steady"
      }(Yf, lf, null !== (nf = null === wf || void 0 === wf ? void 0 : wf.baf2BatIslandCap) && void 0 !== nf ? nf : 0), jf = null !== (Ef = null === wf || void 0 === wf ? void 0 : wf.baf2BatMadePerS) && void 0 !== Ef ? Ef : 0, Rf = null !== (af = null === wf || void 0 === wf ? void 0 : wf.baf2BatUsedPerS) && void 0 !== af ? af : 0;
      let Pf, yf = {},
        mf = "info";
      if (wf)
        if (Kf) "charging" === Af ? (Pf = `${JD}batLine_charging`, yf = {
          time: nL(Df, (Bf - lf) / Math.max(.05, null !== Yf && void 0 !== Yf ? Yf : 0))
        }, mf = "ok") : "draining" === Af ? (Pf = `${JD}batLine_draining`, yf = {
          time: nL(Df, lf / Math.max(.05, -(null !== Yf && void 0 !== Yf ? Yf : 0)))
        }, mf = "warn") : Pf = "full" === Af ? `${JD}batLine_full` : lf <= 0 && Rf > 0 ? `${JD}batLine_empty` : `${JD}batLine_steady`;
        else {
          var hf;
          const ff = cD({
            left: wf.baf2BatNeed.reduce(((ff, tf) => {
              let [, If] = tf;
              return ff + If
            }), 0),
            bad: wf.baf2BatBad,
            rods: 1,
            canFill: !0 === wf.baf2BatCanFill,
            melted: !1
          });
          Pf = ff.key, yf = {
            count: String(null !== (hf = ff.params.count) && void 0 !== hf ? hf : 0)
          }, mf = ff.tone
        }
      else Pf = `${JD}batLine_steady`;
      const vf = Math.max(jf, Rf, 1);
      return (0, aL.jsx)(en.e, {
        close: sf,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, aL.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, aL.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aL.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, aL.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, aL.jsx)(oe.c, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, aL.jsxs)("div", {
                children: [(0, aL.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: Df(`${JD}batTitle`)
                }), wf && (0, aL.jsxs)("p", {
                  className: ce()("Baf2RxSubtitle", {
                    good: Kf && "charging" === Af,
                    warn: Kf && "draining" === Af
                  }),
                  children: [rf, "\xd7", Tf, "\xd7", Of, " \xb7 ", Df(Kf ? `${JD}batState_${Af}` : `${JD}rxSubPlanShort`)]
                })]
              })]
            }), (0, aL.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [wf && !Uf && (0, aL.jsx)(Ms, {
                kind: "battery",
                cap: Kf ? kf : void 0,
                busy: null === uf || void 0 === uf ? void 0 : uf.busy.has("apart"),
                apart: () => {
                  df.tap("apart", (() => {
                    Jf("apart")
                  }))
                }
              }), (0, aL.jsx)(Ln.o, {
                onClick: sf
              })]
            })]
          }), uf && wf && (0, aL.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, aL.jsxs)("div", {
              className: ce()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Kf
              }),
              children: [(0, aL.jsx)(Ys, {
                kind: "Power",
                label: Df(`${JD}batMade`),
                number: Kf ? `\u26a1 ${ca(jf)}/s` : "\u2014",
                note: Df(`${JD}batMadeNote`),
                share: Kf ? jf / vf : void 0,
                onExplain: () => {
                  Cf(`${JD}batWhy_made`)
                }
              }), (0, aL.jsx)(As, {
                kind: "Power",
                step: Kf ? nD(jf, vf) : 0,
                planned: !Kf
              }), (0, aL.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Cf(`${JD}batWhy_store`)
                },
                children: [(0, aL.jsx)(Ss, {
                  max: 100,
                  bands: [{
                    upTo: Kf ? Qf : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, aL.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, aL.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Kf ? Df(`${JD}batStoredOf`, {
                      amount: ca(lf),
                      cap: ca(wf.baf2BatIslandCap)
                    }) : Df(`${JD}batWillHold`, {
                      cap: kf
                    })
                  }), (0, aL.jsx)("span", {
                    children: Df(`${JD}batAdds`, {
                      cap: kf
                    })
                  }), Kf && (0, aL.jsx)("small", {
                    children: Df(`${JD}batBreakNote`, {
                      cap: kf
                    })
                  })]
                })]
              }), (0, aL.jsx)(As, {
                kind: "Power",
                step: Kf ? nD(Rf, vf) : 0,
                planned: !Kf
              }), (0, aL.jsx)(Ys, {
                kind: "Power",
                label: Df(`${JD}batUsed`),
                number: Kf ? `\u26a1 ${ca(Rf)}/s` : "\u2014",
                note: Df(`${JD}batUsedNote`),
                share: Kf ? Rf / vf : void 0,
                onExplain: () => {
                  Cf(`${JD}batWhy_used`)
                }
              })]
            }), (0, aL.jsx)(Rs, {
              text: Df(Pf, yf),
              tone: mf,
              explained: Xf
            }), Uf ? (0, aL.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: Df(`${JD}rxNotYours`)
            }) : !Kf && (0, aL.jsxs)(aL.Fragment, {
              children: [(0, aL.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, aL.jsx)(gs, {
                  kind: "battery",
                  dims: uf.dims,
                  cap: wf.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: ff => {
                    df.resize(ff)
                  }
                }), (0, aL.jsx)(ps, {
                  on: uf.guide,
                  label: Df(`${JD}rxGuide`),
                  toggle: () => {
                    df.toggleGuide()
                  }
                }), wf.baf2BatCanFill && (0, aL.jsx)(Ln.q, {
                  disabled: !ba("battery", wf.baf2BatNeed) || uf.busy.has("fill"),
                  onClick: () => {
                    df.tap("fill", (() => {
                      Jf("fill")
                    }))
                  },
                  children: Df(`${JD}rxFill`)
                })]
              }), (0, aL.jsx)(UD, {
                need: wf.baf2BatNeed,
                kind: "battery",
                explain: Cf
              })]
            })]
          })]
        })
      })
    }
    const TD = "buildAFactory2Game:",
      OD = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function kD(ff, tf) {
      return ff === RE ? null : tf ? "#4a4440" : ff < yE ? OD[ff - PE] : ff === yE ? "#3fd0f0" : ff === mE ? "#2c3e4c" : "#55585e"
    }

    function KD(ff) {
      let {
        inner: tf,
        looks: If,
        layer: bf,
        setLayer: ef,
        glow: Lf,
        melted: nf,
        explain: Ef
      } = ff;
      const {
        t: af
      } = (0, ue.B)(), [df, sf, Df] = tf, zf = Math.max(0, Math.min(sf - 1, bf)), uf = [];
      for (let of = 0; of < Df; of ++)
        for (let ff = 0; ff < df; ff++) {
          var Xf;
          const tf = null !== (Xf = If[(zf * Df + of) * df + ff]) && void 0 !== Xf ? Xf : RE,
            bf = kD(tf, nf),
            ef = tf >= PE && tf < yE;
          uf.push(null === bf ? (0, aL.jsx)("circle", {
            cx: ff + .5,
            cy: of + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${ff},${of}`) : (0, aL.jsx)("rect", {
            x: ff + .06,
            y: of + .06,
            width: .88,
            height: .88,
            fill: bf,
            opacity: ef && !nf ? .5 + .5 * Lf : 1,
            onClick: ff => {
              ff.stopPropagation();
              const If = DD(tf);
              Ef(If.key, If.params)
            }
          }, `${ff},${of}`))
        }
      return (0, aL.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, aL.jsx)("svg", {
          className: ce()("Baf2RxMapGrid", {
            Melted: nf
          }),
          viewBox: `0 0 ${Math.max(1,df)} ${Math.max(1,Df)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": af(`${TD}rxWhy_core`),
          onClick: () => {
            Ef(`${TD}rxWhy_core`, {})
          },
          children: uf
        }), sf > 1 && (0, aL.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, aL.jsx)("button", {
            type: "button",
            "aria-label": af(`${TD}rxLayerDown`),
            disabled: zf <= 0,
            onClick: () => {
              ef(zf - 1)
            },
            children: "\u25bc"
          }), (0, aL.jsxs)("span", {
            children: [(0, aL.jsx)("span", {
              className: "HideNarrow",
              children: af(`${TD}rxLayer`, {
                n: String(zf + 1),
                of: String(sf)
              })
            }), (0, aL.jsx)("span", {
              className: "ShowNarrow",
              children: af(`${TD}rxLayerShort`, {
                n: String(zf + 1),
                of: String(sf)
              })
            })]
          }), (0, aL.jsx)("button", {
            type: "button",
            "aria-label": af(`${TD}rxLayerUp`),
            disabled: zf >= sf - 1,
            onClick: () => {
              ef(zf + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const lD = "buildAFactory2Game:",
      BD = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: KE,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: pE,
        kind: "red"
      }],
      QD = [50, KE, 100];

    function YD(ff) {
      let {
        stats: tf,
        t: If,
        explain: bf
      } = ff;
      const ef = NE(tf),
        Lf = Math.max(1, tf.fuelHeat, tf.cooling, tf.size),
        nf = [
          ["fuel", `${lD}rxBarRods`, tf.fuelHeat],
          ["cooling", `${lD}rxBarCooling`, tf.cooling],
          ["size", `${lD}rxBarSize`, tf.size]
        ];
      return (0, aL.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          bf(`${lD}rxWhy_bars`)
        },
        children: [(0, aL.jsx)("span", {
          className: "Baf2RxMostLine",
          children: If(`${lD}rxMost`, {
            amount: ca(Math.min(tf.fuelHeat, tf.cooling, tf.size))
          })
        }), (0, aL.jsx)("span", {
          className: "Baf2RxMostBars",
          children: nf.map((ff => {
            let [tf, bf, nf] = ff;
            return (0, aL.jsxs)("span", {
              className: ce()("Baf2RxMostBar", tf, {
                Low: tf === ef
              }),
              children: [(0, aL.jsx)("small", {
                children: If(bf)
              }), (0, aL.jsx)("i", {
                children: (0, aL.jsx)("b", {
                  style: {
                    width: 100 * nf / Lf + "%"
                  }
                })
              })]
            }, tf)
          }))
        })]
      })
    }

    function AD(ff) {
      var tf;
      let {
        view: If,
        heat: ef,
        settle: Lf,
        settleLine: nf,
        settleBad: Ef,
        explain: af
      } = ff;
      const {
        t: df
      } = (0, ue.B)(), {
        status: sf
      } = If, Df = sf.baf2RxAt.join(","), [zf, uf] = (0, bf.useState)((() => sD(If.inner)));
      (0, bf.useEffect)((() => {
        uf(sD(If.inner))
      }), [Df, If.inner[1]]);
      const Xf = null !== (tf = If.plan) && void 0 !== tf ? tf : HE(sf),
        of = If.plan ? If.plan.powerPerUnit : sf.baf2RxStats[8],
        Cf = null === ef ? null : "alarm" === (wf = gE(sf)) ? "red" : "hot" === wf ? "hot" : "warm" === wf ? "warm" : "cold";
      var wf;
      const Uf = !sf.baf2RxFormed && function(ff, tf) {
          return 0 !== (ff.baf2RxFlags & tf)
        }(sf, Pf),
        Jf = sf.baf2RxDamage,
        rf = sf.baf2RxDamageTrend;
      return (0, aL.jsxs)("div", {
        className: ce()("Baf2RxCore", null !== Cf && void 0 !== Cf ? Cf : "plan"),
        children: [(0, aL.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, aL.jsx)(KD, {
            inner: If.inner,
            looks: If.looks,
            layer: zf,
            setLayer: uf,
            glow: sf.baf2RxFormed ? sf.baf2RxThrottle / 100 : 1,
            melted: Uf,
            explain: af
          }), (0, aL.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              af(`${lD}rxWhy_heat`)
            },
            children: [null !== ef ? (0, aL.jsxs)(aL.Fragment, {
              children: [(0, aL.jsx)("b", {
                children: df(`${lD}rxHeatPct`, {
                  pct: String(ef)
                })
              }), (0, aL.jsx)("span", {
                className: ce()("Baf2RxBand", Cf),
                children: df(`${lD}rxBand_${Cf}`)
              })]
            }) : (0, aL.jsx)("b", {
              children: df(`${lD}rxHeat`)
            }), null !== nf && (0, aL.jsx)("span", {
              className: ce()("Baf2RxSettle", {
                Bad: Ef
              }),
              children: nf
            }), Jf >= 1 && (0, aL.jsxs)("span", {
              className: ce()("Baf2RxDamage", rf),
              children: [df(`${lD}rxDamageLine`, {
                pct: String(Jf)
              }), " \xb7 ", df(`${lD}rxDamage_${rf}`), (0, aL.jsx)("i", {
                children: (0, aL.jsx)("b", {
                  style: {
                    width: `${Math.min(100,Jf)}%`
                  }
                })
              })]
            })]
          }), (0, aL.jsx)(Ss, {
            max: pE,
            bands: BD,
            ticks: QD,
            now: ef,
            settle: Lf,
            settleTone: Ef ? "bad" : null,
            onExplain: () => {
              af(`${lD}rxWhy_heat`)
            }
          })]
        }), (0, aL.jsx)(YD, {
          stats: Xf,
          t: df,
          explain: af
        }), of > 0 && (0, aL.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            af(`${lD}rxWhy_perPellet`)
          },
          children: df(`${lD}rxPerPellet`, {
            amount: ca(of)
          })
        })]
      })
    }

    function SD(ff, tf) {
      var If;
      if (!ff.baf2RxStore) return {
        note: tf(`${lD}rxUpTo`, {
          amount: ca(ff.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [bf, ef] = ff.baf2RxStore, Lf = ef > 0 ? bf / ef : 0, nf = String(Math.floor(100 * Lf)), Ef = null !== (If = ff.baf2RxStoreNetPerS) && void 0 !== If ? If : 0, af = function(ff) {
        var tf, If;
        const [bf, ef] = null !== (tf = ff.baf2RxStore) && void 0 !== tf ? tf : [0, 0], Lf = null !== (If = ff.baf2RxStoreNetPerS) && void 0 !== If ? If : 0;
        return ef > 0 && bf >= ef - 1 ? "running" === ff.baf2RxState ? `${Fs}rxStoreFull` : `${Fs}rxStoreFullOnly` : Lf > .05 ? `${Fs}rxStoreLine` : Lf < -.05 ? "running" === ff.baf2RxState ? `${Fs}rxStoreUsesMore` : `${Fs}rxStoreDraining` : `${Fs}rxStorePct`
      }(ff);
      return {
        note: tf(af, af === `${lD}rxStoreLine` ? {
          pct: nf,
          time: nL(tf, (ef - bf) / Ef)
        } : {
          pct: nf
        }),
        share: Lf
      }
    }

    function VD(ff) {
      let {
        view: tf,
        explain: If,
        preview: bf
      } = ff;
      const {
        t: ef
      } = (0, ue.B)(), {
        status: Lf
      } = tf, nf = AE(VE(...tf.dims)), Ef = LD(Lf), af = Math.min(Math.round(Lf.baf2RxFuel), nf.fuel), df = "running" === Lf.baf2RxState, sf = df ? nD(Lf.baf2RxOut, Lf.baf2RxMaxNow) : 0, Df = function(ff, tf, If) {
        const bf = ID(ff),
          ef = "cryo" === bf.sD,
          Lf = If ? If.coolantSecs : bf.pct >= 100 && ff.baf2RxOut >= 1 ? eD(ff, ff.baf2RxThrottle).coolantSecs : null;
        let nf, Ef = !1;
        if (bf.pct < 100) {
          const If = 1 === bf.makersShort,
            Lf = !ef && ff.baf2RxCryoOpen ? "OrCryo" : "";
          nf = bf.makersShort > 0 ? tf(ef ? `${lD}rxCryoAddMixer${If?"":"s"}` : `${lD}rxWaterAddCondenser${If?"":"s"}${Lf}`, {
            count: String(bf.makersShort)
          }) : tf(`${lD}rxWaterNeeds`, {
            rate: qs(bf.needPerS)
          })
        } else if (null !== Lf) nf = tf(`${lD}rxWaterRunsOut`, {
          time: nL(tf, Lf)
        });
        else if (bf.waterBeside > 0) nf = tf(`${lD}rxCryoPlusWater`, {
          rate: qs(bf.waterBeside)
        });
        else {
          const ff = function(ff) {
            return ff.inPerS <= 0 ? "rxWaterNoSupply" : ff.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(bf);
          Ef = "rxWaterNoSupply" === ff, nf = tf(`${lD}${ff}`, {
            amount: ca(bf.stored)
          })
        }
        return {
          kind: ef ? "Cryo" : "Water",
          label: tf(ef ? `${lD}rxCryo` : `${lD}rxWater`),
          number: `${qs(bf.usePerS)}/s`,
          preview: If ? `${qs(If.coolPerS)}/s` : null,
          note: nf,
          tone: "noWater" === ff.baf2RxState ? "danger" : Ef ? "warn" : (af = bf.pct, df = Lf, af < 100 ? "danger" : null === df ? null : df < 300 ? "danger" : "warn"),
          share: bf.pct / 100,
          why: ef ? `${lD}rxWhy_cryo` : `${lD}rxWhy_water`,
          short: bf.pct < 100
        };
        var af, df
      }(Lf, ef, bf), zf = ea(Lf, nf.waste, Ef), uf = SD(Lf, ef), Xf = eD(Lf, Lf.baf2RxTarget), of = df && Math.abs(Xf.settle - Lf.baf2RxHeat) >= 3, Cf = bf ? bf.pelletsPerMin / 60 : null;
      return (0, aL.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, aL.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, aL.jsx)(Ys, {
            kind: "Fuel",
            label: ef(`${lD}rxFuel`),
            number: String(af),
            preview: null !== Cf && Cf > 0 && Lf.baf2RxFuel > 0 ? nL(ef, Lf.baf2RxFuel / Cf) : null,
            note: Lf.baf2RxFuel <= 0 ? ef(`${lD}rxFuelEmpty`) : Ef > 0 ? ef(`${lD}rxFuelLeft`, {
              time: nL(ef, Lf.baf2RxFuel / Ef)
            }) : ef(1 === af ? `${lD}rxFuelPellet` : `${lD}rxFuelPellets`),
            tone: "noFuel" === Lf.baf2RxState ? "danger" : Lf.baf2RxFuel < 2 ? "warn" : null,
            share: Lf.baf2RxFuel / nf.fuel,
            onExplain: () => {
              If(`${lD}rxWhy_fuel`)
            }
          }), (0, aL.jsx)(Ys, {
            kind: Df.kind,
            label: Df.label,
            number: Df.number,
            preview: Df.preview,
            note: Df.note,
            tone: Df.tone,
            share: Df.share,
            onExplain: () => {
              If(Df.why)
            }
          })]
        }), (0, aL.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, aL.jsx)(As, {
            kind: "Fuel",
            step: sf,
            short: "noFuel" === Lf.baf2RxState
          }), (0, aL.jsx)(As, {
            kind: Df.kind,
            step: sf,
            short: Df.short || "noWater" === Lf.baf2RxState
          })]
        }), (0, aL.jsx)(AD, {
          view: tf,
          heat: Lf.baf2RxHeat,
          settle: Math.min(pE, Xf.settle),
          settleLine: of ? ef(`${lD}rxHeatSettles`, {
            pct: String(Math.round(Xf.settle)),
            time: nL(ef, Xf.settleS)
          }) : null,
          settleBad: Xf.settle > 100,
          explain: If
        }), (0, aL.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, aL.jsx)(As, {
            kind: "Power",
            step: sf
          }), (0, aL.jsx)(As, {
            kind: "Waste",
            step: df && Lf.baf2RxFuel - Lf.baf2RxPu > 0 ? sf : 0,
            short: zf.full
          })]
        }), (0, aL.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, aL.jsx)(Ys, {
            kind: "Power",
            label: ef(`${lD}rxPowerOut`),
            number: `\u26a1 ${ca(Lf.baf2RxOut)}/s`,
            preview: bf ? ca(bf.out) : null,
            note: uf.note,
            share: uf.share,
            onExplain: () => {
              If(`${lD}rxWhy_power`)
            }
          }), (0, aL.jsx)(Ys, {
            kind: "Waste",
            label: ef(`${lD}rxWaste`),
            number: `${Math.floor(Lf.baf2RxWaste)}/${nf.waste}`,
            note: zf.full ? ef(`${lD}rxWasteFull`) : null !== zf.fullInS ? ef(`${lD}rxWasteFullIn`, {
              time: nL(ef, zf.fullInS)
            }) : ef(`${lD}rxWasteSpent`),
            tone: "wasteFull" === Lf.baf2RxState ? "danger" : zf.full ? "warn" : null,
            share: Lf.baf2RxWaste / nf.waste,
            onExplain: () => {
              If(`${lD}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function jD(ff) {
      let {
        view: tf,
        explain: If
      } = ff;
      const {
        t: bf
      } = (0, ue.B)(), ef = tf.plan;
      if (!ef) return null;
      const Lf = ef.fuelHeat <= 0 ? null : ef.cooling > 0 ? Math.min(pE, 100 * ef.fuelHeat / ef.cooling) : pE,
        nf = bf(`${lD}rxPlanAtFull`);
      return (0, aL.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, aL.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, aL.jsx)(Ys, {
            kind: "Fuel",
            label: bf(`${lD}rxFuel`),
            number: bf(`${lD}rxPlanPerMin`, {
              amount: sa(ef.pelletsPerMin)
            }),
            note: bf(`${lD}rxPlanPellets`),
            onExplain: () => {
              If(`${lD}rxWhy_fuel`)
            }
          }), (0, aL.jsx)(Ys, {
            kind: "Water",
            label: bf(`${lD}rxWater`),
            number: `${qs(ef.waterPerS)}/s`,
            note: tf.status.baf2RxCryoOpen && ef.waterPerS > 0 ? bf(`${lD}rxPlanOrCryo`, {
              rate: qs(ME(ef, Et.e) * Et.k)
            }) : nf,
            onExplain: () => {
              If(`${lD}rxWhy_water`)
            }
          })]
        }), (0, aL.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, aL.jsx)(As, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, aL.jsx)(As, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, aL.jsx)(AD, {
          view: tf,
          heat: null,
          settle: Lf,
          settleLine: null === Lf ? null : bf(`${lD}rxPlanHeat`, {
            pct: String(Math.round(Lf))
          }),
          settleBad: null !== Lf && Lf > 100,
          explain: If
        }), (0, aL.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, aL.jsx)(As, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, aL.jsx)(As, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, aL.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, aL.jsx)(Ys, {
            kind: "Power",
            label: bf(`${lD}rxPowerOut`),
            number: `\u26a1 ${ca(ef.max)}/s`,
            note: nf,
            onExplain: () => {
              If(`${lD}rxWhy_power`)
            }
          }), (0, aL.jsx)(Ys, {
            kind: "Waste",
            label: bf(`${lD}rxWaste`),
            number: bf(`${lD}rxPlanPerMin`, {
              amount: sa(ef.pelletsPerMin)
            }),
            note: bf(`${lD}rxWasteSpent`),
            onExplain: () => {
              If(`${lD}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const RD = "buildAFactory2Game:";

    function PD(ff, tf) {
      return 0 !== (ff.baf2RxFlags & tf)
    }

    function yD(ff) {
      var tf, If;
      let {
        store: ef,
        close: Lf
      } = ff;
      const {
        t: nf
      } = (0, ue.B)(), Ef = is(ef), {
        explained: af,
        hinting: df,
        explain: sf,
        explainOnce: Df
      } = Vs("baf2RxExplained"), zf = (0, bf.useCallback)(((ff, tf) => {
        sf(nf(ff, tf))
      }), [sf, nf]), uf = (0, bf.useCallback)(((ff, tf) => {
        Df(ff, nf(ff, tf))
      }), [Df, nf]), [Xf, of] = (0, bf.useState)(!1), [Cf, wf] = (0, bf.useState)(!1), Uf = null === Ef || void 0 === Ef ? void 0 : Ef.status, Jf = null === Uf || void 0 === Uf ? void 0 : Uf.baf2RxAt.join(","), rf = !0 === (null === Uf || void 0 === Uf ? void 0 : Uf.baf2RxFormed);
      (0, bf.useEffect)((() => {
        wf(!1), of(!1)
      }), [Jf, rf]), (0, bf.useEffect)((() => () => {
        ef.closed()
      }), [ef]);
      const Tf = void 0 !== Uf && PD(Uf, hf),
        Of = Uf ? rf ? gE(Uf) : null !== Ef && void 0 !== Ef && Ef.plan ? function(ff, tf) {
          if (ff <= 0) return "off";
          if (tf <= 0) return "alarm";
          const If = 100 * ff / tf;
          return If < 50 ? "calm" : If < GE ? "warm" : If <= 100 ? "hot" : "alarm"
        }(Ef.plan.fuelHeat, Ef.plan.cooling) : "off" : "off",
        kf = Uf ? FE(Uf) : null,
        Kf = Ef ? rf ? dD(Ef.status) : function(ff) {
          var tf, If;
          const {
            status: bf
          } = ff;
          return cD({
            left: bf.baf2RxNeed.reduce(((ff, tf) => {
              let [, If] = tf;
              return ff + If
            }), 0),
            bad: bf.baf2RxBad,
            rods: null !== (tf = null === (If = ff.plan) || void 0 === If ? void 0 : If.rods) && void 0 !== tf ? tf : 0,
            canFill: PD(bf, yf),
            melted: PD(bf, Pf),
            idle: ff.looks.reduce(((ff, tf) => ff + (tf === mE ? 1 : 0)), 0)
          })
        }(Ef) : null,
        lf = df && null !== Kf && ("ok" === Kf.tone || "info" === Kf.tone),
        Bf = Uf ? function(ff) {
          const tf = 0 !== (ff.baf2RxFlags & jf),
            If = ff.baf2RxHeat < BE;
          return 0 !== (ff.baf2RxFlags & Pf) || If && (tf || !ff.baf2RxFormed) ? null : ff.baf2RxFormed && !tf ? {
            key: `${qE}rxApartScram`,
            params: {}
          } : {
            key: `${qE}rxApartCooling`,
            params: {
              pct: String(BE)
            }
          }
        }(Uf) : null,
        [Qf, Yf, Af] = null !== (tf = null === Ef || void 0 === Ef ? void 0 : Ef.dims) && void 0 !== tf ? tf : [0, 0, 0],
        Sf = `${Qf}\xd7${Yf}\xd7${Af}`;
      return (0, aL.jsx)(en.e, {
        close: Lf,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, aL.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, aL.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aL.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, aL.jsx)(Ws, {
                mood: Of
              }), (0, aL.jsxs)("div", {
                children: [(0, aL.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: nf(`${RD}rxTitle`)
                }), Ef && (0, aL.jsxs)("p", {
                  className: ce()("Baf2RxSubtitle", rf && (null === kf || void 0 === kf ? void 0 : kf.tone)),
                  children: [rf && !Tf ? (0, aL.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": nf(`${RD}rxChangeSize`),
                    onClick: () => {
                      if (!Uf) return;
                      const ff = PD(Uf, jf);
                      var tf;
                      (tf = {
                        scram: ff,
                        heat: Uf.baf2RxHeat
                      }).scram && tf.heat < BE ? of(!0) : zf(ff ? `${RD}rxResizeCooling` : `${RD}rxResizeHot`, {
                        pct: String(BE)
                      })
                    },
                    children: [Sf, " \u270e"]
                  }) : Sf, " \xb7 ", nf(rf ? null !== (If = null === kf || void 0 === kf ? void 0 : kf.label) && void 0 !== If ? If : `${RD}rxState_running` : `${RD}rxSubPlanShort`)]
                })]
              })]
            }), (0, aL.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Ef && !Tf && (0, aL.jsx)(Ms, {
                kind: "reactor",
                busy: Ef.busy.has("apart"),
                whyNot: Bf ? () => {
                  zf(Bf.key, Bf.params)
                } : null,
                apart: () => {
                  ef.tap("apart", (() => {
                    ef.send("apart")
                  }))
                }
              }), (0, aL.jsx)(Ln.o, {
                onClick: Lf
              })]
            })]
          }), Ef && Kf && (0, aL.jsxs)("div", {
            className: "Baf2RxBody",
            children: [rf ? (0, aL.jsx)(VD, {
              view: Ef,
              explain: zf,
              preview: bD(Ef.status)
            }) : (0, aL.jsx)(jD, {
              view: Ef,
              explain: zf
            }), (0, aL.jsx)(Rs, {
              text: lf ? `${ED(nf,Kf)} ${nf(`${RD}rxTapHint`)}` : ED(nf, Kf),
              tone: Kf.tone,
              explained: af
            }), Tf ? (0, aL.jsxs)(aL.Fragment, {
              children: [(0, aL.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: nf(`${RD}rxNotYours`)
              }), (0, aL.jsx)(Ns, {
                status: Ef.status,
                store: ef,
                readOnly: !0
              })]
            }) : rf && !Cf ? (0, aL.jsxs)(aL.Fragment, {
              children: [(0, aL.jsx)(CD, {
                view: Ef,
                store: ef,
                explain: zf,
                explainOnce: uf
              }), void 0 !== Ef.status.baf2RxLayout && ms(Ef.status) && (0, aL.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, aL.jsx)(Ns, {
                  status: Ef.status,
                  store: ef,
                  readOnly: !1,
                  bare: !0
                }), (0, aL.jsx)(vs, {
                  status: Ef.status,
                  store: ef,
                  busy: Ef.busy.has("fill")
                })]
              })]
            }) : (0, aL.jsxs)(aL.Fragment, {
              children: [(0, aL.jsx)(wD, {
                view: Ef,
                store: ef,
                keepSize: rf ? () => {
                  wf(!1)
                } : void 0
              }), ta(Ef.dims, Ef.status.baf2RxDims) && (0, aL.jsx)(UD, {
                need: Ef.status.baf2RxNeed,
                explain: zf
              }), (0, aL.jsx)(Ns, {
                status: Ef.status,
                store: ef,
                readOnly: !1
              })]
            }), Xf && (0, aL.jsx)(xs, {
              id: "baf2ResizeTitle",
              title: `${RD}rxResizeConfirmTitle`,
              body: `${RD}rxResizeConfirmBody`,
              yes: `${RD}rxChangeSize`,
              cancel: () => {
                of(!1)
              },
              confirm: () => {
                of(!1), wf(!0)
              }
            })]
          })]
        })
      })
    }
    class mD {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(ff) {
        this.view = ff;
        for (const tf of this.listeners) tf()
      }
      get() {
        return this.view
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
    }

    function hD(ff) {
      let {
        requests: tf,
        store: If,
        power: ef,
        water: Lf,
        reactor: nf,
        battery: Ef,
        collider: af,
        terminal: df,
        quests: sf,
        tutorial: Df,
        close: zf,
        leave: uf,
        askIslands: Xf,
        showCore: of,
        openSocial: Cf
      } = ff;
      const {
        userContext: wf
      } = (0, uE.c)(), Uf = zE.featureFlags.useSocialFeatures && wf.isLoggedIn(), [Jf, rf] = (0, bf.useState)((() => If.get()));
      (0, bf.useEffect)((() => If.subscribe((() => {
        rf(If.get())
      }))), [If]);
      const Tf = "islands" === (null === Jf || void 0 === Jf ? void 0 : Jf.kind) ? Jf.backToCore : void 0;
      return (0, aL.jsxs)(gn, {
        requests: tf,
        children: ["core" === (null === Jf || void 0 === Jf ? void 0 : Jf.kind) && (0, aL.jsx)(qc, {
          view: Jf.core,
          close: zf,
          askIslands: Xf
        }), "dropMap" === (null === Jf || void 0 === Jf ? void 0 : Jf.kind) && (0, aL.jsx)(Hc, {
          message: Jf.dropMap,
          quests: sf,
          close: zf,
          leave: uf
        }), "islands" === (null === Jf || void 0 === Jf ? void 0 : Jf.kind) && (0, aL.jsx)(os, {
          message: Jf.islands,
          arrivedAtMs: Jf.arrivedAtMs,
          close: Tf ? () => {
            of(Tf)
          } : zf,
          leave: uf,
          openSocial: Uf ? Cf : null
        }), "quests" === (null === Jf || void 0 === Jf ? void 0 : Jf.kind) && (0, aL.jsx)(zc, {
          store: sf,
          tutorial: Df,
          close: zf
        }), "transfer" === (null === Jf || void 0 === Jf ? void 0 : Jf.kind) && (0, aL.jsx)(jd, {
          message: Jf.transfer,
          arrivedAtMs: Jf.arrivedAtMs,
          close: zf,
          leave: uf
        }), "power" === (null === Jf || void 0 === Jf ? void 0 : Jf.kind) && (0, aL.jsx)(zn, {
          store: ef,
          close: zf
        }), "water" === (null === Jf || void 0 === Jf ? void 0 : Jf.kind) && (0, aL.jsx)(qn, {
          store: Lf,
          close: zf
        }), "reactor" === (null === Jf || void 0 === Jf ? void 0 : Jf.kind) && (0, aL.jsx)(yD, {
          store: nf,
          close: zf
        }), "battery" === (null === Jf || void 0 === Jf ? void 0 : Jf.kind) && (0, aL.jsx)(rD, {
          store: Ef,
          close: zf
        }), "collider" === (null === Jf || void 0 === Jf ? void 0 : Jf.kind) && (0, aL.jsx)(qa, {
          store: af,
          close: zf
        }), "terminal" === (null === Jf || void 0 === Jf ? void 0 : Jf.kind) && (0, aL.jsx)(Qs, {
          store: df,
          close: zf,
          send: ff => {
            tf.send(dt, ff)
          }
        })]
      })
    }
    var vD = If(64294);

    function ND(ff, tf) {
      return ff.distSq - tf.distSq
    }
    class GD {
      constructor() {
        this.list = [], this.pool = []
      }
      add(ff, tf, If, bf) {
        let ef = this.pool[this.list.length];
        ef || (ef = {
          x: 0,
          y: 0,
          distSq: 0,
          element: tf,
          liftRem: If,
          dot: bf
        }, this.pool.push(ef)), ef.x = ff.x, ef.y = ff.y, ef.distSq = ff.distSq, ef.element = tf, ef.liftRem = If, ef.dot = bf, this.list.push(ef)
      }
    }
    class ZD {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = ff, this.sizes = new WeakMap, this.observer = new ResizeObserver((ff => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const tf of ff) {
            const ff = tf.borderBoxSize[0];
            "dot" !== tf.target.dataset.crowded && 0 !== ff.inlineSize && 0 !== ff.blockSize && this.sizes.set(tf.target, {
              width: ff.inlineSize,
              height: ff.blockSize
            })
          }
        })), this.remPx = 16, this.ls = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.Iw = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.Iw)
      }
      observe(ff) {
        this.observer.observe(ff)
      }
      unobserve(ff) {
        this.observer.unobserve(ff)
      }
      run(ff) {
        const tf = ff.list;
        tf.sort(ND);
        const If = this.pxPerVw,
          bf = this.pxPerVh;
        this.ls.length = 0, this.hud && this.ls.push(...this.hud.boxes(performance.now()));
        for (const Lf of tf) {
          var ef;
          const ff = this.sizes.get(Lf.element);
          let tf = "no";
          if (ff && ff.width > 0) {
            const ef = Lf.x * If,
              nf = Lf.y * bf - Lf.liftRem * this.remPx;
            this.fit(ef, nf, ff.width, ff.height) || (tf = Lf.dot && this.fit(ef, nf, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (ef = Lf.element.dataset.crowded) && void 0 !== ef ? ef : "no") !== tf && ("no" === tf ? delete Lf.element.dataset.crowded : Lf.element.dataset.crowded = tf), "hidden" !== tf && (0, vD.b)(Lf.element, Lf.x, Lf.y)
        }
        tf.length = 0
      }
      fit(ff, tf, If, bf) {
        const ef = ff - If / 2,
          Lf = ff + If / 2,
          nf = tf - bf,
          Ef = this.ls;
        for (let af = 0; af < Ef.length; af += 4)
          if (ef < Ef[af + 1] - 2 && Lf > Ef[af] + 2 && nf < Ef[af + 3] - 2 && tf > Ef[af + 2] + 2) return !1;
        return Ef.push(ef, Lf, nf, tf), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.Iw)
      }
    }
    const xD = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class iD {
      constructor() {
        this.cards = xD.map((ff => document.getElementsByClassName(ff))), this.watched = xD.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(ff) {
        ff - this.refreshedAt > 1e3 && (this.refreshedAt = ff, this.stale = !0);
        for (let If = 0; If < this.cards.length; If++) {
          var tf;
          const ff = null !== (tf = this.cards[If][0]) && void 0 !== tf ? tf : null;
          ff !== this.watched[If] && this.watch(If, ff)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let ff = 0; ff < this.watched.length; ff++) this.watch(ff, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const ff = this.list;
        ff.length = 0;
        for (const tf of this.watched) {
          if (!tf || tf.closest(".NoRoom")) continue;
          const If = tf.getBoundingClientRect();
          let bf = If.top,
            ef = If.bottom;
          if (tf === this.watched[0] && this.hud) {
            const ff = this.hud.getBoundingClientRect();
            bf = Math.max(bf, ff.top), ef = Math.min(ef, ff.bottom)
          }
          If.width > 0 && ef > bf && ff.push(If.left, If.right, bf, ef)
        }
      }
      watch(ff, tf) {
        const If = this.watched[ff];
        var bf, ef;
        (If && this.sizes.unobserve(If), this.watched[ff] = tf, this.stale = !0, tf && this.sizes.observe(tf), 0 === ff) && (null === (bf = this.hud) || void 0 === bf || bf.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (ef = null === tf || void 0 === tf ? void 0 : tf.closest(".Baf2QuestHud")) && void 0 !== ef ? ef : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var MD = If(64300);
    class WD {
      constructor(ff) {
        this.onElement = ff, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(ff) {
        const tf = [];
        for (let If = 0; If + 4 < ff.length; If += 5) {
          const bf = [ff[If], ff[If + 1], ff[If + 2]];
          tf.push({
            key: bf.join(","),
            pos: bf,
            status: Wb[ff[If + 3]],
            kind: Jt[ff[If + 4]]
          })
        }
        this.markers = tf, this.keys = new Set(tf.map((ff => {
          let {
            key: tf
          } = ff;
          return tf
        }))), this.notify()
      }
      covers(ff) {
        return this.keys.has(ff)
      }
      get() {
        return this.markers
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      bind(ff) {
        let tf = this.refs.get(ff);
        return tf || (tf = tf => {
          const If = this.elements.get(ff);
          var bf, ef;
          If && (null === (bf = this.onElement) || void 0 === bf || bf.call(this, If, !1));
          tf ? (this.elements.set(ff, tf), null === (ef = this.onElement) || void 0 === ef || ef.call(this, tf, !0)) : (this.elements.delete(ff), this.refs.delete(ff))
        }, this.refs.set(ff, tf)), tf
      }
      onAfterRender(ff, tf, If) {
        for (const bf of this.markers) {
          const ef = this.elements.get(bf.key);
          if (!ef) continue;
          const Lf = (0, MD.c)(ef, ff, tf, bf.pos, 1.05, 24);
          Lf && If.add(Lf, ef, .45, !0)
        }
      }
      notify() {
        for (const ff of this.listeners) ff()
      }
    }
    const qD = {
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
    const gD = (0, bf.memo)((function(ff) {
        let {
          status: tf,
          kind: If,
          bindRef: bf
        } = ff;
        const {
          t: ef
        } = (0, ue.B)(), Lf = function(ff, tf) {
          var If;
          if ("noFuel" === ff) {
            var bf, ef;
            const ff = null === (bf = lt[tf]) || void 0 === bf || null === (ef = bf.fuels) || void 0 === ef ? void 0 : ef.find((ff => gt.includes(ff)));
            return null !== ff && void 0 !== ff ? ff : qD.noFuel
          }
          return void 0 !== (null === (If = lt[tf]) || void 0 === If ? void 0 : If.cryoMade) ? "noOutlet" === ff ? "Fluid Pipe" : "noInput" === ff ? "Biomass" : qD[ff] : qD[ff]
        }(tf, If);
        return (0, aL.jsxs)("div", {
          className: ce()("Baf2StallMarker", tf),
          ref: bf,
          hidden: !0,
          children: [Lf && (0, aL.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, aL.jsx)(oe.c, {
              itemName: Lf,
              amount: 0
            })
          }), (0, aL.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === tf ? "?" : "!"
          }), (0, aL.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: ef(`buildAFactory2Game:stallTag_${tf}`)
          })]
        })
      })),
      pD = (0, bf.memo)((function(ff) {
        let {
          controller: tf
        } = ff;
        const [If, ef] = (0, bf.useState)((() => tf.get()));
        return (0, bf.useEffect)((() => (ef(tf.get()), tf.subscribe((() => {
          ef(tf.get())
        })))), [tf]), (0, aL.jsx)("div", {
          className: "Baf2StallMarkers",
          children: If.map((ff => (0, aL.jsx)(gD, {
            status: ff.status,
            kind: ff.kind,
            bindRef: tf.bind(ff.key)
          }, ff.key)))
        })
      })),
      FD = aI.p + 150;
    class HD {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(ff, tf) {
        const If = tf - ff;
        null === this.offset || If < this.offset ? this.offset = If : this.offset = Math.min(If, this.offset + .02 * (tf - this.sampledAt)), this.sampledAt = tf
      }
      toLocal(ff) {
        var tf;
        return ff + (null !== (tf = this.offset) && void 0 !== tf ? tf : 0) + FD
      }
    }
    var fz = If(64304);
    const tz = 15 * Math.PI / 180,
      Iz = Math.SQRT2,
      bz = [4, 2];

    function ez(ff, tf) {
      const If = [1 / 0, 1 / 0, 1 / 0],
        bf = [-1 / 0, -1 / 0, -1 / 0];
      for (const af of ff)
        for (let ff = 0; ff < 3; ff++) If[ff] = Math.min(If[ff], af[ff]), bf[ff] = Math.max(bf[ff], af[ff]);
      const ef = (If[0] + bf[0]) / 2,
        Lf = (If[1] + bf[1]) / 2,
        nf = (If[2] + bf[2]) / 2;
      let Ef = 0;
      for (const af of ff) Ef = Math.max(Ef, Math.hypot(af[0] - ef, af[1] - Lf, af[2] - nf));
      return {
        x: ef,
        y: Lf,
        z: nf,
        r: Ef + tf
      }
    }

    function Lz(ff, tf, If) {
      const bf = tf.x - ff.x,
        ef = tf.y - ff.y,
        Lf = tf.z - ff.z,
        nf = Math.sqrt(bf * bf + ef * ef + Lf * Lf);
      if (nf <= tf.r + 8) return 1;
      const Ef = tf.r / nf,
        af = Math.sqrt(1 - Ef * Ef),
        df = af < -ff.cosHalf,
        sf = (bf * ff.dx + ef * ff.dy + Lf * ff.dz) / nf;
      if (!df && sf < ff.cosHalf * af - ff.sinHalf * Ef) return 0;
      const Df = If * Iz * ff.frameMs * ff.pxPerBlock / (nf - tf.r);
      for (let zf = 0; zf < bz.length; zf++)
        if (Df * bz[zf] <= 1) return bz[zf];
      return 1
    }

    function nz(ff, tf) {
      return {
        name: ff,
        at: tf,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const Ez = [0, 0, 0];

    function az(ff, tf, If) {
      let [, bf, ef, Lf, nf, Ef] = tf;
      const af = aI.i * (null !== nf && void 0 !== nf ? nf : 1),
        df = [];
      for (let uf = 0; uf < bf.length; uf += 3) df.push([bf[uf] + .5, bf[uf + 1] + .65, bf[uf + 2] + .5]);
      const sf = [];
      for (let uf = 0; uf < df.length - 1; uf++) {
        const [ff, tf] = [df[uf], df[uf + 1]];
        sf.push([(ff[0] + tf[0]) / 2, (ff[1] + tf[1]) / 2, (ff[2] + tf[2]) / 2])
      }
      const Df = df.slice(1, -1),
        zf = new Uint8Array(Df.length);
      for (const uf of null !== Ef && void 0 !== Ef ? Ef : []) zf[uf >> 1] |= 1 & uf ? 2 : 1;
      return {
        island: ff,
        length: Df.length,
        loop: Lf,
        cellsPerMs: af,
        edges: sf,
        Tz: Df,
        bounds: ez([...sf, ...Df], .3),
        changed: !0,
        culled: !1,
        hide: zf,
        items: ef.map((ff => {
          let [tf, bf] = ff;
          return nz(tf, (0, aI.D)(tf, bf, If, af).at)
        }))
      }
    }

    function dz(ff, tf) {
      const {
        items: If
      } = ff;
      if (0 === If.length) return;
      const bf = ff.length / ff.cellsPerMs,
        ef = Math.floor((tf - If[0].at) / bf) - 1;
      if (ef > 0)
        for (const Lf of If) Lf.at += ef * bf
    }

    function cz(ff, tf) {
      const If = Math.min(Math.floor(tf), ff.length - 1),
        bf = ff.hide[If];
      return 0 !== bf && 0 !== (bf & (tf - If < .5 ? 1 : 2))
    }

    function sz(ff, tf) {
      const If = Math.min(Math.floor(tf), ff.length - 1),
        bf = tf - If,
        ef = bf < .5,
        Lf = ef ? ff.edges[If] : ff.Tz[If],
        nf = ef ? ff.Tz[If] : ff.edges[If + 1],
        Ef = ef ? 2 * bf : 2 * bf - 1;
      Ez[0] = Lf[0] + (nf[0] - Lf[0]) * Ef, Ez[1] = Lf[1] + (nf[1] - Lf[1]) * Ef, Ez[2] = Lf[2] + (nf[2] - Lf[2]) * Ef
    }
    const Dz = Math.PI / 4;
    class zz {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new HD, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.Iw = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(ff) {
        const tf = performance.now();
        this.clock.sample(ff.baf2BeltLinesAt, tf), this.queue(ff.baf2BeltLinesAt, ff, 0, null, null, 0), this.applyDue(tf)
      }
      onMoves(ff) {
        const tf = performance.now(),
          If = ff.baf2BeltMovesAt;
        this.clock.sample(If, tf);
        for (const [bf, ef, Lf, nf] of ff.baf2BeltMoveList) null === ef ? this.queue(If - Lf, null, bf, null, null, null !== nf && void 0 !== nf ? nf : 0) : this.queue(If - Lf, null, bf, ef, null !== nf && void 0 !== nf ? nf : null, 0);
        this.applyDue(tf)
      }
      start(ff) {
        this.pool = new fz.b(ff, {
          scale: .3,
          yaw: Dz
        }, 64), this.Iw(), window.addEventListener("resize", this.Iw)
      }
      onAfterRender(ff) {
        const {
          pool: tf
        } = this;
        if (!tf) return;
        const If = performance.now(),
          bf = If - this.lastRenderAt;
        this.lastRenderAt = If, bf < 100 && (this.frameMs += .1 * (bf - this.frameMs));
        const ef = If + this.frameMs;
        this.applyDue(ef);
        const Lf = ff.cameraPosition,
          nf = tf.follow(Lf);
        this.setView(ff, Lf);
        const Ef = this.frame++;
        for (let af = 0; af < this.shown.length; af++) {
          const ff = this.shown[af],
            If = Lz(this.view, ff.bounds, ff.cellsPerMs),
            bf = ff.culled && 0 !== If;
          if (ff.culled = 0 === If, !nf && !ff.changed && !bf && (0 === If || (Ef + af) % If !== 0)) continue;
          ff.changed = !1, ff.loop && (dz(ff, ef), (0, aI.x)(ff.items, ff.length, ef, ff.cellsPerMs));
          let Lf = ff.length;
          for (let Ef = 0; Ef < ff.items.length; Ef++) {
            const If = ff.items[Ef],
              bf = (0, aI.H)(If.at, Lf, ef, ff.cellsPerMs);
            if (Lf = bf - aI.t, cz(ff, bf)) {
              null === If.kind || If.hidden || (If.kind.hide(If.slot), If.hidden = !0);
              continue
            }
            let af = If.kind;
            if (null === af) {
              if (af = tf.kindOf(If.name), null === af) continue;
              If.kind = af, If.slot = af.take(), If.hidden = !0, If.drawn = NaN
            } else if (bf === If.drawn && !If.hidden && !nf) continue;
            sz(ff, bf), af.write(If.slot, Ez[0], Ez[1], Ez[2]), If.hidden = !1, If.drawn = bf
          }
        }
        tf.commit()
      }
      dispose() {
        var ff;
        window.removeEventListener("resize", this.Iw), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (ff = this.pool) || void 0 === ff || ff.dispose(), this.pool = null
      }
      setView(ff, tf) {
        const {
          cameraDir: If,
          lastDir: bf
        } = this, ef = ff.cameraDirection;
        for (let sf = 0; sf < 3; sf++) bf[sf] = If[sf], If[sf] = ef[sf];
        const Lf = If[0] * bf[0] + If[1] * bf[1] + If[2] * bf[2],
          nf = Number.isNaN(Lf) ? 0 : Math.acos(Math.min(1, Math.max(-1, Lf))),
          {
            width: Ef,
            height: af
          } = this,
          df = ff.tanHalfFovX;
        ! function(ff, tf, If, bf, ef, Lf, nf) {
          let Ef = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          ff.x = tf[0], ff.y = tf[1], ff.z = tf[2], ff.dx = If[0], ff.dy = If[1], ff.dz = If[2];
          const af = Math.min(Math.PI, Math.atan(Math.sqrt(bf * bf + ef * ef)) + tz + Ef);
          ff.cosHalf = Math.cos(af), ff.sinHalf = Math.sin(af), ff.pxPerBlock = Lf / (2 * ef), ff.frameMs = nf
        }(this.view, tf, If, df, df * af / Ef, af * window.devicePixelRatio, this.frameMs, nf)
      }
      queue(ff, tf, If, bf, ef, Lf) {
        const nf = Math.max(this.clock.toLocal(ff), this.lastPendingAt);
        this.lastPendingAt = nf, this.pending.push({
          at: nf,
          lines: tf,
          line: If,
          name: bf,
          pos: ef,
          idx: Lf
        })
      }
      applyDue(ff) {
        const {
          pending: tf
        } = this;
        for (; this.pendingHead < tf.length && tf[this.pendingHead].at <= ff;) {
          const ff = tf[this.pendingHead++];
          if (ff.lines) this.applyLines(ff.lines, ff.at), ff.lines = null;
          else {
            const tf = this.lines.get(ff.line);
            tf && this.applyMove(tf, ff, ff.at)
          }
        }
        this.pendingHead === tf.length ? (tf.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > tf.length && (tf.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(ff, tf) {
        this.clearIsland(ff.baf2BeltIsland);
        for (const If of ff.baf2BeltLineList) this.lines.set(If[0], az(ff.baf2BeltIsland, If, tf));
        this.shown = [...this.lines.values()]
      }
      applyMove(ff, tf, If) {
        let {
          name: bf,
          pos: ef,
          idx: Lf
        } = tf;
        ff.changed = !0, ff.loop && (dz(ff, If), (0, aI.x)(ff.items, ff.length, If, ff.cellsPerMs)), null !== bf && null !== ef ? (0, aI.A)(ff.items, ff.length, nz(bf, If), ef, If, ff.cellsPerMs) : null !== bf ? ff.items.push(nz(bf, If)) : ff.items.length > Lf && this.release((0, aI.K)(ff.items, ff.length, If, ff.cellsPerMs, Lf))
      }
      clearIsland(ff) {
        for (const [tf, If] of this.lines)
          if (If.island === ff) {
            for (const ff of If.items) this.release(ff);
            this.lines.delete(tf)
          }
      }
      release(ff) {
        null !== ff.kind && (ff.kind.release(ff.slot), ff.kind = null, ff.slot = -1, ff.hidden = !0, ff.drawn = NaN)
      }
    }
    var uz = If(40495),
      Xz = If(64311);

    function oz(ff) {
      let {
        depth: tf,
        store: If,
        t: ef
      } = ff;
      const Lf = function(ff) {
        const [tf, If] = (0, bf.useState)(ff.lastPlayerY());
        return (0, Rd.e)(ke, If), (0, bf.useEffect)((() => {
          If(ff.lastPlayerY())
        }), [ff]), tf
      }(If);
      if (null === Lf) return null;
      const [nf, Ef] = tf, af = Lf > nf ? nf : null !== Ef && Lf < Ef ? Ef : null, df = {
        y: LL(Lf),
        target: null === af ? "" : LL(af)
      };
      return (0, aL.jsx)("span", {
        className: ce()("Baf2QuestDepth", {
          Reached: null === af
        }),
        children: ef(`${hd}${null===af?"questDepthReached":"questDepth"}`, df)
      })
    }

    function Cz(ff) {
      let {
        also: tf,
        view: If,
        t: bf
      } = ff;
      return (0, aL.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, aL.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, aL.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, aL.jsx)("strong", {
            children: bf(`${hd}questAlsoDownHere`)
          }), (0, aL.jsx)("span", {
            className: "Baf2QuestChips",
            children: tf.map((ff => {
              let [tf, ef, Lf, nf] = ff;
              return (0, aL.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": bf(`${hd}questAlsoItem`, {
                  item: Nd(bf, If.itemNames[tf], tf),
                  have: String(ef),
                  need: String(Lf)
                }),
                children: [(0, aL.jsx)(xd, {
                  item: tf
                }), (0, aL.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${ef}/${Lf}`
                }), null !== nf && (0, aL.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: bf(`${hd}questAlsoDepth`, {
                    y: LL(nf)
                  })
                })]
              }, tf)
            }))
          })]
        })]
      })
    }
    var wz = If(5711);

    function Uz(ff) {
      let {
        expanded: tf,
        inventoryOpen: If,
        children: ef
      } = ff;
      const Lf = (0, bf.useRef)(null);
      return (0, bf.useEffect)((() => {
        const ff = Lf.current,
          tf = null === ff || void 0 === ff ? void 0 : ff.closest(".RightElements"),
          bf = null === ff || void 0 === ff ? void 0 : ff.firstElementChild;
        if (!ff || !tf || !bf) return;
        return (0, Xz.b)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [tf, bf], (() => {
          const ef = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === ef.length) return;
          const Lf = Math.max(...ef.map((ff => ff.getBoundingClientRect().bottom))),
            nf = tf.getBoundingClientRect(),
            Ef = If ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Ef) {
            const tf = parseFloat(getComputedStyle(bf).marginLeft) + parseFloat(getComputedStyle(bf).marginRight),
              If = nf.right - Ef.getBoundingClientRect().right - 8 - tf;
            ff.style.setProperty("--baf2-quest-room", `${If}px`), ff.classList.toggle("NoRoom", If < 150)
          } else ff.style.removeProperty("--baf2-quest-room"), ff.classList.remove("NoRoom");
          const af = Lf - nf.top + 8,
            df = function(ff, tf, If) {
              const bf = tf.getBoundingClientRect(),
                ef = ff.getBoundingClientRect(),
                Lf = (0, wz.n)(ef.left, ef.right, bf.top + If);
              if (null !== Lf && Lf < bf.bottom) return Lf - bf.top;
              return bf.height - (parseFloat(getComputedStyle(tf).paddingBottom) || 0)
            }(ff, tf, af) - 8,
            sf = window.innerHeight / 2 - nf.top,
            {
              top: Df,
              maxHeight: zf
            } = function(ff, tf, If, bf, ef) {
              const Lf = Math.min(If, Math.max(0, tf - ff)),
                nf = ef ? ff : Math.max(ff, Math.min(bf - Lf / 2, tf - Lf));
              return {
                top: nf,
                maxHeight: Math.max(0, tf - nf)
              }
            }(af, df, function(ff) {
              const tf = ff.firstElementChild,
                If = tf ? tf.scrollHeight - tf.clientHeight : 0;
              return ff.getBoundingClientRect().height + Math.max(0, If)
            }(bf), sf, (0, EL.d)());
          ff.style.top = `${Df}px`, ff.style.maxHeight = `${zf}px`
        }))
      }), [If]), (0, aL.jsx)("div", {
        ref: Lf,
        className: ce()("Baf2QuestHud", {
          Expanded: tf
        }),
        children: ef
      })
    }

    function Jz(ff) {
      let {
        amount: tf,
        t: If
      } = ff;
      return (0, aL.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, aL.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, aL.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: If(`${hd}questStepsDone`, {
            amount: String(tf)
          })
        })]
      })
    }

    function rz(ff) {
      let {
        pulse: tf
      } = ff;
      return 0 === tf ? null : (0, aL.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, tf)
    }

    function Tz(ff) {
      var tf;
      let {
        store: If
      } = ff;
      const ef = (0, Rd.f)(Oe, If.get()),
        [Lf, nf] = (0, bf.useState)(!1),
        {
          t: Ef
        } = (0, ue.B)(),
        af = (0, EL.f)(),
        {
          openInGameMenuName: df,
          openEverythingMenuName: sf
        } = (0, Ee.m)(["openInGameMenuName", "openEverythingMenuName"]),
        Df = "inventory" === df && null === sf,
        zf = null !== df && !Df || null !== sf;
      if (! function(ff) {
          return null !== ff.name || null !== ff.side
        }(ef) || zf || "off" === ef.tutorial) return null;
      const uf = Ae(ef.rows),
        Xf = uf.filter((ff => ff.done)).length,
        of = function(ff, tf) {
          const If = je(ff);
          let bf = 0;
          return ff.filter(((ff, ef) => !!ff.justFinished || !(ff.done || ef < If || bf > tf) && (bf++, !0)))
        }(ef.rows, af ? 0 : 2),
        Cf = af ? of : function(ff, tf) {
          const If = tf.filter((ff => !ff.justFinished));
          if (If.length < 2) return [...tf];
          const bf = ff.indexOf(If[0]),
            ef = ff.indexOf(If[If.length - 1]),
            Lf = new Set(Ae(ff));
          return ff.filter(((ff, If) => tf.includes(ff) || ff.done && Lf.has(ff) && If > bf && If < ef))
        }(ef.rows, of),
        wf = Lf ? ef.rows : Cf,
        Uf = Lf || af ? [] : function(ff, tf) {
          const If = new Array(tf.length + 1).fill(0),
            bf = new Set(Ae(ff));
          let ef = 0;
          for (const Lf of ff) ef < tf.length && Lf === tf[ef] ? ef++ : Lf.done && bf.has(Lf) && If[ef]++;
          return If
        }(ef.rows, Cf),
        Jf = Lf || Cf.length < ef.rows.length || null !== ef.reward,
        rf = Ye(ef),
        Tf = rf ? Ef(`${hd}questLineComplete`) : ef.tier ? qd(Ef, ef.tier) : Ef(`${hd}currentQuest`),
        Of = function(ff) {
          var tf, If;
          if (Ye(ff)) return null;
          const bf = null === (tf = ff.chapters) || void 0 === tf ? void 0 : tf.find((tf => {
            let [If] = tf;
            return If === ff.tier
          }));
          if (!bf) return null;
          const ef = bf[1].filter((ff => !ff[4]));
          if (0 === ef.length) return null;
          const Lf = null === (If = ff.name) || void 0 === If ? void 0 : If[0],
            nf = ff => ef.findIndex((tf => tf[0] === Lf && (!ff || !tf[3]))),
            Ef = nf(!0),
            af = Ef >= 0 ? Ef : nf(!1);
          if (af >= 0) return [af + 1, ef.length];
          const df = ef.filter((ff => ff[3])).length;
          return [Math.min(df + 1, ef.length), ef.length]
        }(ef);
      return (0, aL.jsx)(uz.i, {
        placement: "topRight",
        children: (0, aL.jsx)(Uz, {
          expanded: Lf,
          inventoryOpen: Df,
          children: (0, aL.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: vd,
            children: [null !== ef.name && (0, aL.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, aL.jsx)(rz, {
                pulse: ef.pulse
              }), (0, aL.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, aL.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [Tf, Of && (0, aL.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Ef(`${hd}questPlaceLabel`, {
                      n: String(Of[0]),
                      total: String(Of[1])
                    }),
                    children: Ef(`${hd}questPlace`, {
                      n: String(Of[0]),
                      total: String(Of[1])
                    })
                  }), ef.tier && ef.core && !rf && (0, aL.jsx)(gd, {
                    core: ef.core,
                    t: Ef
                  })]
                })
              }), (0, aL.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Ef(`${hd}${ef.name[0]}`, Gd(ef.name[1]))
              }), (uf.length > 1 || Jf) && (0, aL.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [uf.length > 1 && (0, aL.jsx)(pd, {
                  rows: uf,
                  t: Ef
                }), Jf && (0, aL.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Lf,
                  onClick: () => {
                    nf(!Lf)
                  },
                  children: [(0, aL.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Ef(`${hd}questStepsToggle`, {
                      done: String(Xf),
                      total: String(uf.length)
                    })
                  }), (0, aL.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Lf ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, aL.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [wf.map(((ff, tf) => {
                  var Lf;
                  const nf = ff.current && ef.depth;
                  return (0, aL.jsxs)(bf.Fragment, {
                    children: [(null !== (Lf = Uf[tf]) && void 0 !== Lf ? Lf : 0) > 0 && (0, aL.jsx)(Jz, {
                      amount: Uf[tf],
                      t: Ef
                    }), (0, aL.jsx)(Fd, {
                      row: ff,
                      view: ef,
                      t: Ef,
                      extra: nf && (0, aL.jsx)(oz, {
                        depth: nf,
                        store: If,
                        t: Ef
                      })
                    })]
                  }, ff.id)
                })), (null !== (tf = Uf[wf.length]) && void 0 !== tf ? tf : 0) > 0 && (0, aL.jsx)(Jz, {
                  amount: Uf[wf.length],
                  t: Ef
                }), ef.also.length > 0 && (0, aL.jsx)(Cz, {
                  also: ef.also,
                  view: ef,
                  t: Ef
                })]
              }), Lf && ef.reward && (0, aL.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Ef(`${hd}questReward`), (0, aL.jsx)(xd, {
                  item: ef.reward
                }), Nd(Ef, ef.itemNames[ef.reward], ef.reward)]
              })]
            }), ef.side && (0, aL.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Be(ef, Date.now()) && (0, aL.jsx)(rz, {
                pulse: ef.sideCameUpAt
              }), (0, aL.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Ef(`${hd}questSide`)
              }), (0, aL.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Ef(`${hd}${ef.side.name[0]}`, Gd(ef.side.name[1]))
              }), (0, aL.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, aL.jsx)(Fd, {
                  row: ef.side.row,
                  view: ef,
                  t: Ef
                })
              })]
            })]
          })
        })
      })
    }
    const Oz = "baf2ToastView";
    class kz {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = ff, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: ff,
          holdMs: tf
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const ff = this.dropCovered();
          ff && this.show(ff.message, ff.holdMs)
        }), 250));
        const If = this.dropCovered();
        null !== If && (If.holdMs > 0 || "baf2ToastCelebrate" === If.message.baf2ToastStyle) && "baf2ToastCelebrate" !== ff.baf2ToastStyle && this.show(If.message, If.holdMs);
        const bf = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== ff.baf2ToastStyle && bf > 0) return this.pending = {
          message: ff,
          holdMs: tf
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const ff = this.pending;
          this.pending = null, ff && this.present(ff.message, ff.holdMs)
        }), bf));
        this.present(ff, tf)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(ff, tf) {
        this.clearTimers(), this.pending = null;
        const If = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: ff.baf2ToastText,
          style: ff.baf2ToastStyle,
          swapped: If,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === ff.baf2ToastStyle ? 1500 : tf), this.Os();
        const bf = Math.min(8e3, Math.max(1e3, ff.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), bf)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Os(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Os()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const ff = this.covering;
        return this.covering = null, ff
      }
      Os() {
        Je.f.Os(Oz, this.view, !0)
      }
    }
    var Kz = If(88);
    const lz = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function Bz(ff) {
      let {
        store: tf
      } = ff;
      const If = (0, Rd.f)(Oz, tf.get()),
        {
          openInGameMenuName: bf,
          openEverythingMenuName: ef
        } = (0, Ee.m)(["openInGameMenuName", "openEverythingMenuName"]),
        Lf = If && (0, aL.jsxs)("div", {
          className: ce()("Baf2Toast", lz[If.style], {
            Swapped: If.swapped,
            Leaving: If.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === If.style && (0, aL.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, aL.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, aL.jsx)(Ce.d, {
              text: If.text
            })
          })]
        }, If.id);
      return null !== bf && null === ef ? (0, Kz.createPortal)((0, aL.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Lf
      }), document.body) : (0, aL.jsx)(uz.i, {
        children: Lf
      })
    }
    const Qz = "baf2AreaView";
    class Yz {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(ff, tf) {
        tf && function(ff) {
          return "home" === ff.baf2AreaPlace && void 0 !== ff.baf2AreaNameText
        }(ff) ? this.held = ff : this.show(ff)
      }
      release() {
        const ff = this.held;
        null !== ff && this.show(ff)
      }
      show(ff) {
        this.clearTimer(), this.held = null;
        const tf = void 0 === ff.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: ff,
          ms: tf
        }, this.Os(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Os()
        }), tf)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Os() {
        Je.f.Os(Qz, this.view, !0)
      }
    }

    function Az(ff) {
      var tf;
      let {
        store: If
      } = ff;
      const {
        t: bf
      } = (0, ue.B)(), ef = (0, Rd.f)(Qz, If.get());
      if (!ef) return null;
      const {
        area: Lf
      } = ef, nf = Lf.baf2AreaResetMinutes;
      return (0, aL.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Lf.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${ef.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, aL.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Lf.baf2AreaHeading && (0, aL.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: bf(Lf.baf2AreaHeading)
        }), (0, aL.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (tf = Lf.baf2AreaNameText) && void 0 !== tf ? tf : bf(Lf.baf2AreaName)
        }), Lf.baf2AreaNote && (0, aL.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: bf(Lf.baf2AreaNote)
        }), void 0 !== nf && (0, aL.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: bf("buildAFactory2Game:areaWildsReset", {
            time: nL(bf, 60 * nf)
          })
        })]
      }, ef.id)
    }
    const Sz = "baf2GearGauge";
    class Vz {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      DD(ff) {
        var tf;
        if (this.clearLinger(), null === ff.gearPowerKind) return void this.set(null);
        const If = "jetpack" === ff.gearPowerKind && (bf = ff.gearChargeState, ef = ff.gearCharge, "flying" === bf || "charging" === bf || "outOfCharge" === bf || "ceiling" === bf || "offPlot" === bf || "noPower" === bf && ef <= 0);
        var bf, ef;
        const Lf = !0 === (null === (tf = this.view) || void 0 === tf ? void 0 : tf.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          nf = If || "jetpack" === ff.gearPowerKind && Lf;
        this.set({
          gauge: ff,
          jetShown: nf
        }), nf && !If && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(ff) {
        this.view = ff, Je.f.Os(Sz, ff, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const jz = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function Rz(ff) {
      let {
        store: tf
      } = ff;
      const If = (0, Rd.f)(Sz, tf.get());
      return If ? "jetpack" === If.gauge.gearPowerKind ? (0, aL.jsx)(Pz, {
        view: If
      }) : (0, aL.jsx)(yz, {
        gauge: If.gauge
      }) : null
    }

    function Pz(ff) {
      let {
        view: tf
      } = ff;
      const {
        t: If
      } = (0, ue.B)(), {
        gauge: bf
      } = tf, ef = bf.gearChargeMax > 0 ? Math.max(0, Math.min(1, bf.gearCharge / bf.gearChargeMax)) : 0, Lf = jz[bf.gearChargeState], nf = Lf ? If(Lf) : null;
      return (0, aL.jsxs)("div", {
        className: ce()("Baf2JetArc", {
          Shown: tf.jetShown,
          Low: ef < .2,
          Warm: ef >= .2 && ef < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - ef)
        },
        "aria-hidden": !tf.jetShown,
        children: [(0, aL.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, aL.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: mz,
            pathLength: 100
          }), (0, aL.jsx)("path", {
            className: "Baf2JetArcFill",
            d: mz,
            pathLength: 100
          })]
        }), (0, aL.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * ef), "%"]
        }), nf && (0, aL.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: nf
        })]
      })
    }

    function yz(ff) {
      let {
        gauge: tf
      } = ff;
      const {
        t: If
      } = (0, ue.B)(), bf = function(ff, tf) {
        switch (tf.gearPowerKind) {
          case "skyPack":
            return ff("buildAFactory2Game:gearSkyPack", {
              charge: tf.gearCharge,
              max: tf.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return ff("buildAFactory2Game:gearIslandDraw", {
              power: nt(tf.gearIslandPower),
              cost: nt(tf.gearCostPerUse)
            });
          case "barrier":
            return ff("buildAFactory2Game:gearBarrier", {
              shield: Math.round(tf.gearCharge),
              max: tf.gearChargeMax,
              power: nt(tf.gearIslandPower)
            });
          default:
            return null
        }
      }(If, tf);
      return null === bf ? null : (0, aL.jsx)(uz.i, {
        children: (0, aL.jsx)("div", {
          className: ce()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === tf.gearChargeState || "outOfCharge" === tf.gearChargeState
          }),
          role: "status",
          children: bf
        })
      })
    }
    const mz = (() => {
      const ff = ff => {
        const tf = ff * Math.PI / 180;
        return `${(40*Math.cos(tf)).toFixed(2)} ${(40*Math.sin(tf)).toFixed(2)}`
      };
      return `M ${ff(160)} A 40 40 0 1 1 ${ff(380)}`
    })();
    class hz {
      constructor(ff) {
        this.onElement = ff, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      DD(ff) {
        let tf = ff.baf2LabelsReset || ff.baf2LabelsIsland !== this.island;
        tf && (this.labels.clear(), this.island = ff.baf2LabelsIsland);
        for (const [If, bf, ef, Lf, nf] of ff.baf2LabelsList) {
          const ff = `${If},${bf},${ef}`,
            Ef = this.labels.get(ff);
          null === Lf ? tf = this.labels.delete(ff) || tf : Ef && Ef.item === Lf && (Ef.count === nf || Ef.count >= 0 && nf >= 0) ? Ef.count !== nf && (Ef.count = nf, this.writeCount(ff, nf)) : (this.labels.set(ff, {
            key: ff,
            pos: [If, bf, ef],
            item: Lf,
            count: nf
          }), this.writeCount(ff, nf), tf = !0)
        }
        if (this.changes++, tf) {
          this.snapshot = [...this.labels.values()];
          for (const ff of this.listeners) ff()
        }
      }
      bindCount(ff) {
        const tf = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${ff}`;
        let If = this.countRefs.get(tf);
        return If || (If = If => {
          var bf, ef;
          If ? (this.countElements.set(tf, If), this.writeCount(ff, null !== (bf = null === (ef = this.labels.get(ff)) || void 0 === ef ? void 0 : ef.count) && void 0 !== bf ? bf : -1)) : (this.countElements.delete(tf), this.countRefs.delete(tf))
        }, this.countRefs.set(tf, If)), If
      }
      setCountWords(ff) {
        this.countWords = ff;
        for (const [tf, If] of this.labels) this.writePart(`words|${tf}`, ff(If.count), If.count)
      }
      writeCount(ff, tf) {
        this.writePart(`bare|${ff}`, eL(tf), tf), this.countElements.has(`words|${ff}`) && this.writePart(`words|${ff}`, this.countWords(tf), tf)
      }
      writePart(ff, tf, If) {
        const bf = this.countElements.get(ff);
        if (!bf || If < 0) return;
        const ef = bf.firstChild;
        ef && 3 === ef.nodeType && !ef.nextSibling ? ef.nodeValue !== tf && (ef.nodeValue = tf) : bf.textContent !== tf && (bf.textContent = tf)
      }
      list() {
        return this.snapshot
      }
      at(ff) {
        return this.labels.get(`${ff[0]},${ff[1]},${ff[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      bind(ff) {
        let tf = this.refs.get(ff);
        return tf || (tf = tf => {
          const If = this.elements.get(ff);
          var bf, ef;
          If && (null === (bf = this.onElement) || void 0 === bf || bf.call(this, If, !1));
          tf ? (this.elements.set(ff, tf), null === (ef = this.onElement) || void 0 === ef || ef.call(this, tf, !0)) : (this.elements.delete(ff), this.refs.delete(ff))
        }, this.refs.set(ff, tf)), tf
      }
      onAfterRender(ff, tf, If, bf) {
        for (const ef of this.snapshot) {
          const Lf = this.elements.get(ef.key);
          if (!Lf) continue;
          if (bf(ef.key)) {
            (0, vD.d)(Lf, !0);
            continue
          }
          const nf = (0, MD.c)(Lf, ff, tf, ef.pos, 1.1, 24);
          nf && If.add(nf, Lf, 0, !1)
        }
      }
    }
    const vz = (0, bf.memo)((function(ff) {
        let {
          item: tf
        } = ff;
        return (0, aL.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, aL.jsx)(oe.c, {
            itemName: tf,
            amount: 0
          })
        })
      })),
      Nz = (0, bf.memo)((function(ff) {
        let {
          label: tf,
          bindRef: If,
          countRef: bf,
          wordsRef: ef
        } = ff;
        return (0, aL.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: If,
          hidden: !0,
          children: [(0, aL.jsx)(vz, {
            item: tf.item
          }), tf.count >= 0 && (0, aL.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, aL.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: ef
            }), (0, aL.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: bf
            })]
          })]
        })
      })),
      Gz = (0, bf.memo)((function(ff) {
        let {
          store: tf
        } = ff;
        const {
          t: If
        } = (0, ue.B)(), [ef, Lf] = (0, bf.useState)((() => tf.list()));
        return (0, bf.useEffect)((() => (Lf(tf.list()), tf.subscribe((() => {
          Lf(tf.list())
        })))), [tf]), (0, bf.useEffect)((() => {
          tf.setCountWords((ff => If("buildAFactory2Game:labelSiloCount", {
            count: eL(ff)
          })))
        }), [tf, If]), (0, aL.jsx)("div", {
          className: "Baf2IslandLabels",
          children: ef.map((ff => -2 === ff.count ? null : (0, aL.jsx)(Nz, {
            label: ff,
            bindRef: tf.bind(ff.key),
            countRef: tf.bindCount(ff.key),
            wordsRef: tf.bindCount(ff.key, "words")
          }, ff.key)))
        })
      })),
      Zz = {
        read: () => !0,
        write: () => {}
      };

    function xz(ff) {
      return `${ff[0]},${ff[1]},${ff[2]}`
    }

    function iz(ff) {
      let [tf, If, bf, ef, Lf, nf, Ef, af, df, sf, Df, zf] = ff;
      const uf = void 0 === Df || void 0 === zf ? function(ff) {
        return [Math.floor((ff - 1) / 2), 0]
      }(Lf) : [Df, zf];
      return {
        kind: 0 === af ? "reactor" : "battery",
        box: RI([tf, If, bf], ef, Lf, nf, Ef, uf),
        formed: 1 === df,
        level: sf
      }
    }
    class Mz {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zz;
        this.guideSetting = ff, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = ff.read()
      }
      DD(ff) {
        var tf;
        const If = new Map;
        for (const bf of ff.baf2RxPlanList) {
          const ff = iz(bf);
          If.set(xz(ff.box.ctrl), ff)
        }
        this.plans = If, this.layouts = new Map((null !== (tf = ff.baf2RxLayouts) && void 0 !== tf ? tf : []).map((ff => {
          let [tf, If, bf, ef] = ff;
          return [xz([tf, If, bf]), ef]
        }))), this.predicted.clear(), ff.baf2RxFormedAt && (this.formed = {
          ctrl: ff.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const bf of [...this.startersOff]) {
          const ff = If.get(bf);
          ff && !ff.formed || this.startersOff.delete(bf)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((ff => this.planByKey(ff)))
      }
      planAt(ff) {
        return this.planByKey(xz(ff))
      }
      predictSize(ff, tf) {
        this.predicted.set(xz(ff), tf), this.changed()
      }
      unpredict(ff) {
        this.predicted.delete(xz(ff)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(ff) {
        var tf;
        const If = xz(ff);
        return this.predicted.has(If) ? null : null !== (tf = this.layouts.get(If)) && void 0 !== tf ? tf : null
      }
      showsStarter(ff) {
        return !this.startersOff.has(xz(ff))
      }
      setStarter(ff, tf) {
        const If = xz(ff);
        tf ? this.startersOff.delete(If) : this.startersOff.add(If), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(ff) {
        this.guide = ff, this.guideSetting.write(ff), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(ff) {
        const tf = this.plans.get(ff);
        if (!tf) return null;
        const If = this.predicted.get(ff);
        return If ? {
          ...tf,
          box: yI(tf.box, tf.kind, If[0], If[1], If[2])
        } : tf
      }
      changed() {
        this.version++;
        for (const ff of this.listeners) ff()
      }
    }
    var Wz = If(876),
      qz = If(64107);

    function gz(ff, tf) {
      const If = ff.w - 2,
        bf = ff.d - 2;
      return 1 === function(ff, tf, If, bf) {
        const [ef, Lf, nf] = ff;
        if (Number(ef <= 2) + Number(Lf <= 2) + Number(nf <= 2) >= 2) return function(ff, tf, If) {
          return (ff + tf + If) % 2 === 0 ? 1 : 3
        }(tf, If, bf);
        const [Ef, af] = ef >= Lf && ef >= nf ? [If, bf] : Lf >= nf ? [tf, bf] : [tf, If];
        return Ef % 2 === 0 && af % 2 === 0 ? 1 : 3
      }([If, ff.h - 2, bf], tf % If, Math.floor(tf / (If * bf)), Math.floor(tf / If) % bf) ? "rod" : "channel"
    }

    function pz(ff, tf, If) {
      if ("reactor" !== ff.kind || ff.formed || !tf) return !1;
      const bf = vI(ff.box);
      for (let ef = 0; ef < bf; ef++) {
        const ff = If(ef);
        if (null !== ff && TI(ff)) return !1
      }
      return !0
    }

    function Fz(ff, tf, If, bf, ef) {
      var Lf;
      let nf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Ef = MI(ff.box, tf),
        af = pI(ff.kind, Ef, If);
      if ("wrong" === af || "blocked" === af) return "wrong";
      if (!ef) return null;
      if ("inside" === Ef && "reactor" === ff.kind && "Air" === OI(If)) {
        if (null !== nf) {
          var df;
          const If = Ps[ys(nf, WI(ff.box, tf))];
          return If && null !== (df = na(If)) && void 0 !== df ? df : null
        }
        if (bf) return gz(ff.box, WI(ff.box, tf))
      }
      if ("missing" !== af) return null;
      const sf = FI(ff.kind, Ef);
      return null === sf ? null : null !== (Lf = na(sf)) && void 0 !== Lf ? Lf : null
    }
    const Hz = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function fu(ff, tf, If) {
      const bf = If => {
        const bf = tf(xI(ff.box, If));
        return null !== bf && function(ff, tf) {
          return "reactor" !== ff.kind || tf !== GI(ff.box) && "inside" !== MI(ff.box, tf)
        }(ff, If) && "ok" !== pI(ff.kind, MI(ff.box, If), bf)
      };
      if (If) {
        const Lf = iI(ff.box, [Math.floor(If[0]), Math.floor(If[1]), Math.floor(If[2])]);
        if (Lf >= 0 && (bf(Lf) || (ef = Lf, "reactor" === ff.kind && "inside" === MI(ff.box, ef) && "Air" === tf(xI(ff.box, ef))))) return Lf
      }
      var ef;
      const Lf = vI(ff.box);
      for (let nf = 0; nf < Lf; nf++)
        if (bf(nf)) return nf;
      return -1
    }

    function tu(ff, tf) {
      return Math.floor(tf / (ff.w * ff.d))
    }

    function Iu(ff, tf, If) {
      return If >= 0 && tu(ff, tf) > tu(ff, If)
    }

    function bu(ff, tf) {
      return tf >= 0 && ff.h >= 3 && tu(ff, tf) === ff.h - 1
    }

    function eu(ff) {
      const tf = OI(ff);
      return tf === sI || "Collider" === tf || "Laser" === tf || tf.startsWith("_Collider ")
    }

    function Lu(ff, tf, If, bf) {
      if (bf(ff)) return null;
      if (!Hz.every((tf => {
          let [bf, ef, Lf] = tf;
          const nf = If([ff[0] + bf, ff[1] + ef, ff[2] + Lf]);
          return null !== nf && !AI("reactor", nf) && "reactor" !== kI(nf)
        }))) return null;
      const ef = SI("reactor").min,
        Lf = RI([ff[0], ff[1], ff[2]], function(ff, tf) {
          const If = tf[0] - (ff[0] + .5),
            bf = tf[2] - (ff[2] + .5);
          return Math.abs(If) >= Math.abs(bf) ? If >= 0 ? 2 : 4 : bf >= 0 ? 1 : 3
        }(ff, tf), ef, ef, ef, PI("reactor", ef)),
        nf = GI(Lf);
      let Ef = !0;
      for (let af = 0; af < vI(Lf) && Ef; af++) {
        if (af === nf) continue;
        const ff = xI(Lf, af),
          tf = If(ff);
        Ef = !bf(ff) && (null === tf || !eu(tf))
      }
      return {
        box: Lf,
        fits: Ef
      }
    }
    const nu = La,
      Eu = "baf2Goal",
      au = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      du = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      cu = .4;

    function su(ff, tf) {
      let [If, bf, ef] = ff;
      const Lf = (0, qz.u)([If - .02, bf - .02, ef - .02], [If + 1.02, bf + 1.02, ef + 1.02], .07);
      return tf && (Lf.push([
        [If + .5, bf + 1 + .7, ef + .5],
        [.08, 1.4, .08]
      ]), Lf.push([
        [If + .5, bf + 1 + 1.4 + .2, ef + .5],
        [cu, cu, cu]
      ])), Lf
    }

    function Du(ff, tf) {
      let [If, bf, ef] = tf;
      return ff.isBlockInLoadedChunk(If, bf, ef) ? ff.blockIdToBlockName(ff.getBlockId(If, bf, ef)) : null
    }
    let zu = null;
    const uu = new Set;
    let Xu = null;

    function ou(ff) {
      zu = ff;
      for (const tf of uu) tf(ff)
    }
    class Cu {
      constructor(ff) {
        var tf;
        this.plans = ff, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (tf = ff => {
          var tf, If;
          this.setGoal(null !== (tf = null === ff || void 0 === ff ? void 0 : ff.goal) && void 0 !== tf ? tf : null, null !== (If = null === ff || void 0 === ff ? void 0 : ff.startsBattery) && void 0 !== If && If)
        }, Xu ??= [Je.f.subscribe("setDirectionArrow", (ff => {
          let {
            id: tf,
            position: If,
            text: bf
          } = ff;
          tf === Eu && ou({
            goal: [Math.floor(If[0]), Math.floor(If[1]), Math.floor(If[2])],
            startsBattery: JSON.stringify(null !== bf && void 0 !== bf ? bf : null).includes("arrowStartBattery")
          })
        })), Je.f.subscribe("clearDirectionArrow", (ff => {
          let {
            id: tf
          } = ff;
          null !== tf && tf !== Eu || ou(null)
        }))], uu.add(tf), tf(zu), () => {
          uu.delete(tf)
        })
      }
      onAfterRender(ff, tf) {
        const If = performance.now();
        if (this.cues.length > 0) {
          const tf = .55 + .45 * Math.sin(If / 1100 * Math.PI * 2);
          for (const If of this.cues) ff.setGameMesh(If, {
            visibility: tf
          })
        }
        if (If - this.lastCheckMs < 150) return;
        this.lastCheckMs = If;
        const bf = this.plans.all().filter((ff => {
            const [If, bf, ef] = ff.box.ctrl;
            return (!ff.formed || null !== this.plans.layoutOf(ff.box.ctrl)) && (If - tf[0]) ** 2 + (bf - tf[1]) ** 2 + (ef - tf[2]) ** 2 <= 2304
          })),
          ef = function(ff, tf) {
            const If = Wz.d.Gs,
              bf = new Map;
            for (const Lf of tf) {
              const tf = xI(Lf.box, 0),
                nf = xI(Lf.box, vI(Lf.box) - 1),
                Ef = [Math.min(tf[0], nf[0]), Math.min(tf[1], nf[1]), Math.min(tf[2], nf[2])].map((ff => Math.floor(ff / If))),
                af = [Math.max(tf[0], nf[0]), Math.max(tf[1], nf[1]), Math.max(tf[2], nf[2])].map((ff => Math.floor(ff / If)));
              for (let If = Ef[0]; If <= af[0]; If++)
                for (let tf = Ef[1]; tf <= af[1]; tf++)
                  for (let Lf = Ef[2]; Lf <= af[2]; Lf++) {
                    var ef;
                    bf.set(`${If},${tf},${Lf}`, null !== (ef = ff.getChunkVersion(If, tf, Lf)) && void 0 !== ef ? ef : -1)
                  }
            }
            return bf
          }(ff, bf);
        this.plans.getVersion() === this.storeVersion && (function(ff, tf) {
          if (ff.size !== tf.size) return !1;
          for (const [If, bf] of ff)
            if (tf.get(If) !== bf) return !1;
          return !0
        }(ef, this.chunkVersions) || If - this.lastRescanMs < 600) || (this.lastRescanMs = If, this.storeVersion = this.plans.getVersion(), this.chunkVersions = ef, this.redraw(ff, bf))
      }
      dispose(ff) {
        this.unwatch(), zu = null, this.clearMeshes(ff), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(ff, tf) {
        var If;
        (null === ff || void 0 === ff ? void 0 : ff.join()) === (null === (If = this.goal) || void 0 === If ? void 0 : If.join()) && tf === this.startsBattery || (this.goal = ff, this.startsBattery = tf, this.storeVersion = -1)
      }
      redraw(ff, tf) {
        const If = tf => Du(ff, tf),
          bf = new Map,
          ef = [],
          Lf = this.plans.guideOn();
        for (const df of tf) {
          const ff = Lf && pz(df, this.plans.showsStarter(df.box.ctrl), (ff => If(xI(df.box, ff)))),
            tf = "reactor" === df.kind ? this.plans.layoutOf(df.box.ctrl) : null,
            nf = Lf && !df.formed ? fu(df, If, this.goal) : -1;
          nf >= 0 && ef.push([xI(df.box, nf), bu(df.box, nf)]);
          const Ef = vI(df.box);
          for (let ef = 0; ef < Ef; ef++) {
            const Ef = xI(df.box, ef),
              af = If(Ef),
              sf = null === af ? null : Fz(df, ef, af, ff, Lf, tf);
            if (null !== sf) {
              const ff = "wrong" !== sf && Iu(df.box, ef, nf),
                tf = ff ? `${sf}Dim` : sf;
              let If = bf.get(tf);
              If || (If = {
                draw: {
                  ghost: sf,
                  dim: ff
                },
                list: []
              }, bf.set(tf, If)), If.list.push(Ef)
            }
          }
        }
        if (Lf && this.startsBattery && this.goal) {
          const [ff, tf, ef] = this.goal, Lf = [];
          for (const [bf, nf, Ef] of au) {
            const af = [ff + bf, tf + nf, ef + Ef];
            "Air" === If(af) && Lf.push(af)
          }
          if (Lf.length > 0) {
            var nf;
            const ff = null !== (nf = bf.get("cell")) && void 0 !== nf ? nf : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            ff.list.push(...Lf), bf.set("cell", ff)
          }
        }
        const Ef = [...bf.keys()].sort(),
          af = [...Ef.map((ff => `${ff}:${bf.get(ff).list.join(";")}`)), `cue:${ef.join(";")}`].join("|");
        if (af !== this.shownKey) {
          this.shownKey = af, this.clearMeshes(ff);
          for (const tf of Ef) {
            const {
              draw: If,
              list: ef
            } = bf.get(tf);
            this.meshes.push(this.build(ff, If, ef))
          }
          for (const [tf, If] of ef) this.cues.push((0, qz.m)(ff, su(tf, If), du))
        }
      }
      build(ff, tf, If) {
        let {
          ghost: bf,
          dim: ef
        } = tf;
        const {
          size: Lf,
          colour: nf,
          alpha: Ef
        } = nu[bf], af = If[0], df = [], sf = [];
        for (const [Df, zf, uf] of If)(0, qz.i)(df, sf, [Df - af[0] + .5, zf - af[1] + .5, uf - af[2] + .5], [Lf, Lf, Lf]);
        return ff.createGameMesh({
          positions: df,
          indices: sf
        }, {
          rgb: nf,
          alpha: Ef * (ef ? .3 : 1)
        }, af)
      }
      clearMeshes(ff) {
        for (const tf of [...this.meshes, ...this.cues]) ff.disposeGameMesh(tf);
        this.meshes = [], this.cues = []
      }
    }
    const wu = [.56, .83, 1],
      Uu = [1, .3, .25];
    class Ju {
      constructor(ff) {
        this.plans = ff, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ff, tf, If) {
        var bf;
        const ef = performance.now();
        if (ef - this.lastCheckMs < 150) return;
        this.lastCheckMs = ef;
        const Lf = tf => Du(ff, tf),
          nf = null === (bf = ff.Tm(tf)) || void 0 === bf ? void 0 : bf.name,
          Ef = nf && "Reactor Frame" === OI(nf) ? ff.getTargetedBlock() : null,
          af = Ef ? [Ef.Bz[0], Ef.Bz[1], Ef.Bz[2]] : null,
          df = null !== af && "Air" === Lf(af) && af.every(((ff, tf) => Math.abs(ff + .5 - If[tf]) <= 8)) ? Lu(af, If, Lf, (ff => this.inPlan(ff))) : null,
          sf = df ? `${df.box.ctrl.join()}|${df.box.rot}|${df.fits}` : "";
        sf !== this.shownKey && this.show(ff, sf, df)
      }
      dispose(ff) {
        this.clear(ff), this.shownKey = ""
      }
      inPlan(ff) {
        return this.plans.all().some((tf => iI(tf.box, ff) >= 0))
      }
      show(ff, tf, If) {
        if (this.clear(ff), this.shownKey = tf, !If) return;
        const {
          box: bf,
          fits: ef
        } = If, Lf = ef ? wu : Uu, {
          lo: nf,
          hi: Ef
        } = Da(bf);
        this.meshes.push((0, qz.m)(ff, (0, qz.u)(nf, Ef, .05), {
          rgb: Lf,
          alpha: 1
        }));
        const af = [],
          df = xI(bf, 0)[1];
        for (let sf = 0; sf < bf.w * bf.d; sf++) {
          const [ff, , tf] = xI(bf, sf);
          af.push([
            [ff + .5, df + .02 + .01, tf + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, qz.m)(ff, af, {
          rgb: Lf,
          alpha: .25
        }))
      }
      clear(ff) {
        for (const tf of this.meshes) ff.disposeGameMesh(tf);
        this.meshes = []
      }
    }
    const ru = "buildAFactory2Game:";

    function Tu(ff, tf, If) {
      const bf = ff => {
          const [If, bf, ef] = ff.box.ctrl;
          return If === tf[0] && bf === tf[1] && ef === tf[2]
        },
        ef = ff.find((ff => bf(ff) || iI(ff.box, tf) >= 0));
      if (!ef) return null;
      const Lf = function(ff, tf, If) {
        const {
          w: bf,
          h: ef,
          d: Lf
        } = ff.box, nf = "reactor" === ff.kind ? `${ru}rxTitle` : `${ru}batTitle`;
        if (ff.formed) return {
          key: `${ru}lookPlanFormed`,
          kindKey: nf,
          w: bf,
          h: ef,
          d: Lf,
          count: 0
        };
        let Ef = 0,
          af = 0;
        for (let sf = 0; sf < vI(ff.box); sf++) {
          const tf = If(xI(ff.box, sf)),
            bf = null === tf ? "ok" : pI(ff.kind, MI(ff.box, sf), tf);
          Ef += "missing" === bf ? 1 : 0, af += "wrong" === bf || "blocked" === bf ? 1 : 0
        }
        const df = function(ff, tf, If) {
          if (tf < 0 || null === If) return;
          const bf = MI(ff.box, tf),
            ef = pI(ff.kind, bf, If);
          return "blocked" === ef ? `${ru}lookWhy_blocked` : "wrong" === ef ? "ctrl" === bf ? `${ru}lookWhy_ctrl` : `${ru}lookWhy_reactor_${bf}` : void 0
        }(ff, iI(ff.box, tf), If([tf[0], tf[1], tf[2]]));
        if (Ef > 0) return {
          key: `${ru}lookPlanToBuild`,
          kindKey: nf,
          w: bf,
          h: ef,
          d: Lf,
          count: Ef,
          why: df
        };
        if (af > 0) return {
          key: `${ru}lookPlanTakeOut`,
          kindKey: nf,
          w: bf,
          h: ef,
          d: Lf,
          count: af,
          why: df
        };
        return {
          key: "reactor" === ff.kind ? `${ru}lookPlanNoRods` : `${ru}lookPlanDone`,
          kindKey: nf,
          w: bf,
          h: ef,
          d: Lf,
          count: 0
        }
      }(ef, tf, If);
      return "reactor" === ef.kind && bf(ef) ? {
        ...Lf,
        ctrl: !0
      } : Lf
    }

    function Ou(ff, tf) {
      return ff === tf || null !== ff && null !== tf && ff.key === tf.key && ff.kindKey === tf.kindKey && ff.w === tf.w && ff.h === tf.h && ff.d === tf.d && ff.count === tf.count && ff.why === tf.why && ff.ctrl === tf.ctrl
    }

    function ku() {
      return performance.now()
    }
    class Ku {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ku;
        this.now = ff, this.sentAt = void 0, this.sentAt = ff()
      }
      answered() {
        return this.age() > Te.e
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class lu {
      constructor() {
        this.echoes = []
      }
      add(ff) {
        this.echoes = this.echoes.filter((ff => !ff.answered())), this.echoes.push(ff)
      }
      answered() {
        var ff, tf;
        return null === (ff = null === (tf = this.echoes.at(-1)) || void 0 === tf ? void 0 : tf.answered()) || void 0 === ff || ff
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((ff => ff.answered()))
      }
      age() {
        var ff, tf;
        return null !== (ff = null === (tf = this.echoes.at(-1)) || void 0 === tf ? void 0 : tf.age()) && void 0 !== ff ? ff : null
      }
      clear() {
        this.echoes = []
      }
    }
    class Bu {
      constructor(ff) {
        this.send = ff, this.value = null, this.sent = null, this.echoes = new lu, this.down = !1, this.timer = null
      }
      shown(ff) {
        return null === this.value ? ff : this.down || this.value !== this.sent ? this.value : ff === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), ff) : this.value
      }
      pendingFor(ff) {
        return null !== this.value && this.value === this.sent && ff !== this.value ? this.echoes.age() : null
      }
      assume(ff, tf) {
        this.disarm(), this.down = !1, this.value = ff, this.sent = ff, this.echoes.clear(), this.echoes.add(tf)
      }
      press() {
        this.down = !0
      }
      drag(ff) {
        this.value = ff, this.arm(this.down ? 1e3 : 400)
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
      arm(ff) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), ff)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Qu {
      constructor() {
        this.pending = new Map
      }
      set(ff, tf, If) {
        var bf;
        const ef = null !== (bf = this.pending.get(ff)) && void 0 !== bf ? bf : {
          on: tf,
          echoes: new lu
        };
        ef.on = tf, ef.echoes.add(If), this.pending.set(ff, ef)
      }
      shown(ff) {
        let tf = ff;
        for (const [If, {
            on: bf,
            echoes: ef
          }] of this.pending) 0 !== (ff & If) === bf && ef.agreeCounts() || ef.answered() ? this.pending.delete(If) : tf = bf ? tf | If : tf & ~If;
        return tf
      }
      pendingMask() {
        let ff = 0;
        for (const tf of this.pending.keys()) ff |= tf;
        return ff
      }
      pendingFor(ff) {
        let tf = null;
        for (const [bf, {
            on: ef,
            echoes: Lf
          }] of this.pending) {
          if (void 0 !== ff && 0 !== (ff & bf) === ef) continue;
          const nf = Lf.age();
          var If;
          if (null !== nf) tf = Math.max(null !== (If = tf) && void 0 !== If ? If : 0, nf)
        }
        return tf
      }
      clear() {
        this.pending.clear()
      }
    }
    class Yu {
      constructor() {
        this.dims = null, this.echoes = new lu, this.unmet = null
      }
      shown(ff) {
        var tf;
        return this.dims && (Au(this.dims, ff) && this.echoes.agreeCounts() || this.echoes.answered()) && (Au(this.dims, ff) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (tf = this.dims) && void 0 !== tf ? tf : ff
      }
      takeUnmet() {
        const ff = this.unmet;
        return this.unmet = null, ff
      }
      set(ff, tf) {
        this.dims = ff, this.echoes.add(tf)
      }
      pendingFor(ff) {
        return null === this.dims || ff && Au(this.dims, ff) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function Au(ff, tf) {
      return ff[0] === tf[0] && ff[1] === tf[1] && ff[2] === tf[2]
    }
    class Su {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ku;
        this.now = ff, this.taps = new Map
      }
      tap(ff, tf, If) {
        return !this.busy(ff) && (this.taps.set(ff, {
          at: this.now(),
          done: tf
        }), If(), !0)
      }
      settle(ff) {
        for (const [tf, If] of [...this.taps]) If.done(ff) && this.taps.delete(tf)
      }
      busy(ff) {
        const tf = this.taps.get(ff);
        return !!tf && (!(this.now() - tf.at >= Te.e) || (this.taps.delete(ff), !1))
      }
      busyIds() {
        const ff = new Set;
        for (const tf of [...this.taps.keys()]) this.busy(tf) && ff.add(tf);
        return ff
      }
      clear() {
        this.taps.clear()
      }
    }

    function Vu() {
      return performance.now()
    }

    function ju(ff) {
      const tf = ff.baf2RxNeed.map((ff => {
        let [tf, If] = ff;
        return [tf, If]
      }));
      return JSON.stringify([ff.baf2RxFormed, tf, ff.baf2RxBad, ff.baf2RxCells])
    }

    function Ru(ff, tf) {
      const If = 0 !== (tf & jf),
        bf = 0 !== (ff.baf2RxFlags & jf);
      return !If || bf || "running" !== ff.baf2RxState && "idle" !== ff.baf2RxState ? !If && bf && "scram" === ff.baf2RxState && ff.baf2RxFuel > 0 ? "idle" : ff.baf2RxState : "scram"
    }

    function Pu(ff) {
      return JSON.stringify([ff.baf2BatFormed, ff.baf2BatNeed, ff.baf2BatBad])
    }

    function yu(ff) {
      return ff.join(",")
    }
    class mu {
      constructor() {
        this.listeners = new Set
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      notify() {
        for (const ff of this.listeners) ff()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class hu {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(ff, tf) {
        this.lastAt = ff, this.lastUntil = ff + tf
      }
      answered(ff) {
        return this.lastAt >= ff || ff < this.lastUntil
      }
    }
    class vu {
      constructor(ff, tf) {
        this.send = ff, this.now = tf, this.hold = new Yu, this.picked = null, this.notTaken = null
      }
      shown(ff) {
        const tf = this.hold.shown(ff);
        if (this.hold.takeUnmet() && this.picked) {
          var If;
          const {
            plans: tf,
            ctrl: bf,
            at: ef
          } = this.picked;
          this.picked = null, tf.unpredict(bf), null === (If = this.notTaken) || void 0 === If || If.call(this, ff, ef)
        }
        return tf
      }
      pendingFor(ff) {
        return this.hold.pendingFor(ff)
      }
      wz(ff, tf, If) {
        ff.predictSize(tf, If), this.picked = {
          plans: ff,
          ctrl: tf,
          at: this.now()
        }, this.send(Vf(tf, "plan", ...If)), this.hold.set(If, new Ku(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Nu {
      constructor(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vu;
        this.plans = ff, this.readInterior = tf, this.sendRequest = If, this.now = bf, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new Qu, this.throttle = void 0, this.oneShots = void 0, this.listeners = new mu, this.redraw = null, this.size = new vu(If, bf), this.oneShots = new Su(bf), this.throttle = new Bu((ff => this.sendEchoed("throttle", ff)))
      }
      set(ff) {
        !ff.baf2RxOpen && this.raw && yu(this.raw.baf2RxAt) === yu(ff.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(ff), this.Os(ff)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ff) {
        this.size.notTaken = ff
      }
      resize(ff) {
        this.raw && (this.size.wz(this.plans, this.raw.baf2RxAt, ff), this.Os(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const ff = this.raw.baf2RxAt;
        this.plans.setStarter(ff, !this.plans.showsStarter(ff)), this.Os(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Os(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Os(this.raw)
      }
      send(ff) {
        if (this.raw) {
          for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
          this.sendRequest(Vf(this.raw.baf2RxAt, ff, ...If))
        }
      }
      tap(ff, tf) {
        this.raw && this.oneShots.tap(ff, function(ff, tf) {
          if ("start" === ff) return ff => 0 === (ff.baf2RxFlags & jf);
          if ("odConfirm" === ff) return ff => 0 !== (ff.baf2RxFlags & Rf);
          const If = ju(tf);
          return ff => ju(ff) !== If
        }(ff, this.raw), tf) && ("start" === ff && (this.startedAt = this.now()), this.Os(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(jf, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(ff, tf) {
        if (!this.raw) return;
        const If = ff === jf ? this.sendEchoed(tf ? "scram" : "start") : this.sendEchoed("od", tf ? 1 : 0);
        this.flags.set(ff, tf, If), tf && ff === jf && this.throttle.assume(0, If), this.Os(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(ff) {
        this.throttle.drag(ff), this.raw && this.Os(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Os(this.raw)
      }
      subscribe(ff) {
        return this.listeners.subscribe(ff)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(ff) {
        for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
        return this.sendRequest(Vf(this.raw.baf2RxAt, ff, ...If)), new Ku(this.now)
      }
      Os(ff) {
        var tf;
        this.raw = ff;
        const If = this.flags.shown(ff.baf2RxFlags),
          bf = {
            ...ff,
            baf2RxFlags: If,
            baf2RxTarget: this.throttle.shown(ff.baf2RxTarget),
            baf2RxState: Ru(ff, If)
          },
          ef = this.size.shown(bf.baf2RxDims),
          Lf = this.throttle.pendingFor(),
          nf = [this.throttle.pendingFor(ff.baf2RxTarget), this.flags.pendingFor(ff.baf2RxFlags), this.size.pendingFor(ff.baf2RxDims)].some((ff => null !== ff)),
          Ef = this.oneShots.busyIds(),
          af = bf.baf2RxAt;
        let df, sf, Df = null,
          zf = [Math.max(0, ef[0] - 2), Math.max(0, ef[1] - 2), Math.max(0, ef[2] - 2)];
        if (bf.baf2RxFormed) {
          const [ff, tf, If] = bf.baf2RxDims;
          zf = [Math.max(0, ff - 2), Math.max(0, tf - 2), Math.max(0, If - 2)], df = Array.from(bf.baf2RxCells, Number), sf = `${zf.join(",")}:${bf.baf2RxCells}`
        } else {
          var uf;
          const ff = null === (uf = this.plans.planAt(af)) || void 0 === uf ? void 0 : uf.box,
            tf = ff ? yI(ff, "reactor", ...ef) : RI(af, 1, ...ef, PI("reactor", ef[0])),
            If = this.readInterior(tf);
          Df = jE(zf, If), df = If, sf = `${zf.join(",")}:${If.join("")}`
        }(null === (tf = this.looksOf) || void 0 === tf ? void 0 : tf.key) !== sf && (this.looksOf = {
          key: sf,
          looks: vE(zf, df)
        }), this.view = {
          status: bf,
          dims: ef,
          plan: Df,
          inner: zf,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(af),
          odConfirmed: this.odConfirmed || 0 !== (bf.baf2RxFlags & Nf),
          guide: this.plans.guideOn(),
          throttlePending: null !== Lf,
          pendingFlags: this.flags.pendingMask(),
          busy: Ef,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (nf || Ef.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Os(this.raw)
        }), 250))
      }
    }
    class Gu {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vu;
        this.plans = ff, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new mu, this.redraw = null, this.size = new vu(tf, If), this.oneShots = new Su(If)
      }
      set(ff) {
        !ff.baf2BatOpen && this.view && yu(this.view.status.baf2BatAt) === yu(ff.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(ff), this.Os(ff)
      }
      tap(ff, tf) {
        if (!this.view) return;
        const If = Pu(this.view.status);
        this.oneShots.tap(ff, (ff => Pu(ff) !== If), tf) && this.Os(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ff) {
        this.size.notTaken = ff
      }
      resize(ff) {
        this.view && (this.size.wz(this.plans, this.view.status.baf2BatAt, ff), this.Os(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Os(this.view.status)
      }
      subscribe(ff) {
        return this.listeners.subscribe(ff)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Os(ff) {
        const tf = this.size.shown(ff.baf2BatDims),
          If = this.oneShots.busyIds();
        this.view = {
          status: ff,
          dims: tf,
          capacity: ta(tf, ff.baf2BatDims) ? ff.baf2BatCapacity : ZE(...tf),
          guide: this.plans.guideOn(),
          busy: If
        }, this.listeners.notify(), If.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Os(this.view.status)
        }), 250))
      }
    }
    const Zu = "buildAFactory2Game:";

    function xu() {
      var ff;
      const tf = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!tf) return null;
      const If = tf.querySelector(".ExitButton");
      return function(ff, tf) {
        const If = tf ? tf.left - 8 : ff.right;
        return {
          left: ff.left,
          top: ff.top,
          width: Math.max(0, If - ff.left),
          height: ff.height
        }
      }(tf.getBoundingClientRect(), null !== (ff = null === If || void 0 === If ? void 0 : If.getBoundingClientRect()) && void 0 !== ff ? ff : null)
    }
    const iu = (0, bf.memo)((function(ff) {
      let {
        store: tf
      } = ff;
      const {
        t: If
      } = (0, ue.B)(), [ef, Lf] = (0, bf.useState)((() => tf.get())), [nf, Ef] = (0, bf.useState)((() => performance.now()));
      (0, bf.useEffect)((() => (Lf(tf.get()), tf.subscribe((() => {
        Lf(tf.get()), Ef(performance.now())
      })))), [tf]);
      const {
        alarm: af,
        boomAt: df
      } = ef, sf = null !== af && null !== af.secs, [Df, zf] = (0, bf.useState)(null);
      (0, bf.useEffect)((() => {
        if (!sf) return;
        zf(xu());
        const ff = setInterval((() => {
          Ef(performance.now()), zf(xu())
        }), 250);
        return () => {
          clearInterval(ff)
        }
      }), [sf]);
      const [uf, Xf] = (0, bf.useState)(!1);
      return (0, bf.useEffect)((() => {
        if (df === -1 / 0) return;
        Xf(!0);
        const ff = setTimeout((() => {
          Xf(!1)
        }), 1300);
        return () => {
          clearTimeout(ff)
        }
      }), [df]), (0, aL.jsxs)(aL.Fragment, {
        children: [null !== af && (0, aL.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: If(af.hot ? `${Zu}rxAlarmSiren` : `${Zu}rxAlarmDamaged`, {
            amount: String(af.damage)
          })
        }), null !== af && null !== af.secs && (0, aL.jsx)("div", {
          className: Df ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== Df && void 0 !== Df ? Df : void 0,
          "aria-live": "assertive",
          children: If(`${Zu}rxAlarmCountdown`, {
            amount: String((of = af.secs, Cf = nf - af.receivedAt, Math.max(1, Math.ceil(of - Cf / 1e3))))
          })
        }), uf && (0, aL.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var of, Cf
    }));
    class Mu {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      DD(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const If = ff.baf2RxAlarmAt.join(",");
        let bf = this.snapshot.boomAt;
        if (ff.baf2RxAlarmBoom) this.byReactor.delete(If), bf = tf;
        else if (ff.baf2RxAlarmDamage <= 0) this.byReactor.delete(If);
        else {
          var ef;
          this.byReactor.set(If, {
            damage: ff.baf2RxAlarmDamage,
            secs: null !== (ef = ff.baf2RxAlarmSecs) && void 0 !== ef ? ef : null,
            hot: !0 === ff.baf2RxAlarmHot,
            receivedAt: tf
          })
        }
        this.Os(bf)
      }
      retain(ff) {
        let tf = !1;
        for (const If of [...this.byReactor.keys()]) ff.has(If) || (this.byReactor.delete(If), tf = !0);
        tf && this.Os(this.snapshot.boomAt)
      }
      has(ff) {
        return this.byReactor.has(ff)
      }
      get() {
        return this.snapshot
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Os(ff) {
        let tf = null;
        for (const If of this.byReactor.values())(!tf || If.damage > tf.damage) && (tf = If);
        this.snapshot = {
          alarm: tf,
          boomAt: ff
        };
        for (const If of this.listeners) If()
      }
    }
    const Wu = {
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

    function qu(ff) {
      return [ff[0], ff[1], ff[2]]
    }

    function gu(ff) {
      return `${ff[0]},${ff[1]},${ff[2]}`
    }
    class pu {
      constructor(ff) {
        if (this.plans = ff, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var ff;
            return {
              active: this.glows.flatMap((ff => {
                let {
                  record: tf
                } = ff;
                return tf ? [tf] : []
              })),
              log: [...null !== (ff = this.devLog) && void 0 !== ff ? ff : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var ff;
        return null !== (ff = this.devLog) && void 0 !== ff ? ff : []
      }
      check(ff, tf, If) {
        const bf = new Set(tf.map((ff => gu(ff.box.ctrl))));
        for (const nf of function(ff, tf) {
            const If = [],
              bf = new Map(ff);
            ff.clear();
            for (const ef of tf) {
              const tf = xz(ef.box.ctrl),
                Lf = ef.formed ? ef.level : 0;
              ff.set(tf, Lf), Lf > 0 && 0 === bf.get(tf) && If.push(ef)
            }
            return If
          }(this.levels, this.plans.all())) bf.has(gu(nf.box.ctrl)) && this.show(ff, nf, "on", If);
        const ef = this.plans.lastFormed();
        if (null === ef || ef.receivedAt <= this.flashedAt) return null;
        this.flashedAt = ef.receivedAt;
        const Lf = function(ff, tf) {
          var If;
          const bf = xz(ff);
          return null !== (If = tf.find((ff => xz(ff.box.ctrl) === bf))) && void 0 !== If ? If : null
        }(ef.ctrl, tf);
        return Lf && this.show(ff, Lf, "formed", If), Lf
      }
      fade(ff, tf) {
        0 !== this.glows.length && (this.glows = this.glows.filter((If => {
          let {
            mesh: bf,
            glow: ef,
            startMs: Lf,
            record: nf
          } = If;
          const Ef = (tf - Lf) / Wu[ef].ms;
          return Ef >= 1 ? (ff.disposeGameMesh(bf), nf && (nf.endMs = tf), !1) : (ff.setGameMesh(bf, {
            visibility: "formed" === ef ? 1 - Ef : Math.sin(Math.PI * Ef)
          }), !0)
        })))
      }
      dispose(ff) {
        for (const {
            mesh: If
          }
          of this.glows) ff.disposeGameMesh(If);
        this.glows = [], this.levels.clear();
        const tf = "undefined" !== typeof window ? window : null;
        (null === tf || void 0 === tf ? void 0 : tf.baf2Glows) === this.devAccessor && delete tf.baf2Glows
      }
      show(ff, tf, If, bf) {
        const {
          lo: ef,
          hi: Lf
        } = Da(tf.box);
        let nf = null;
        this.devLog && (nf = {
          glow: If,
          ctrl: qu(tf.box.ctrl),
          lo: qu(ef),
          hi: qu(Lf),
          startMs: bf,
          endMs: null
        }, this.devLog.push(nf), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(ff, If, (0, qz.u)(ef, Lf, Wu[If].thick)),
          glow: If,
          startMs: bf,
          record: nf
        })
      }
      build(ff, tf, If) {
        const bf = (0, qz.m)(ff, If, {
          rgb: Wu[tf].colour,
          alpha: 1
        });
        return ff.setGameMesh(bf, {
          visibility: 0
        }), bf
      }
    }
    const Fu = 1 / .6,
      Hu = {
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
        blendMode: XE.f.Standard,
        soft: !0
      },
      fX = {
        ...Hu,
        size: [.25, .4],
        count: 2
      };

    function tX(ff) {
      return {
        colours: [ff, ff],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: XE.f.Add,
        soft: !1
      }
    }
    const IX = tX([150, 225, 255]),
      bX = tX([185, 145, 255]),
      eX = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function LX(ff) {
      const tf = lt[ff];
      return null === tf.fuelSlot || pt(tf) ? eX.includes(ff) ? bX : IX : Hu
    }
    const nX = {
        kind: "smokePuff"
      },
      EX = [.2, .025, .2];

    function aX(ff, tf) {
      const [
        [If, bf, ef],
        [Lf, nf, Ef]
      ] = ff.colours;
      return {
        texture: ff.soft ? nX : "square_particle",
        capacity: tf,
        minLifeTime: ff.life[0] / Fu,
        maxLifeTime: ff.life[1] / Fu,
        minEmitPower: ff.power[0] * Fu,
        maxEmitPower: ff.power[1] * Fu,
        minSize: ff.size[0],
        maxSize: ff.size[1],
        emitRate: 0,
        gravity: [0, ff.lift * Fu * Fu, 0],
        dir1: [-ff.spread, 1, -ff.spread],
        dir2: [ff.spread, 1, ff.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [If, bf, ef, ff.alpha],
          maxColor: [Lf, nf, Ef, ff.alpha]
        }, {
          timeFraction: 1,
          minColor: [If, bf, ef, 0],
          maxColor: [Lf, nf, Ef, 0]
        }],
        blendMode: ff.blendMode
      }
    }
    class dX {
      constructor(ff) {
        this.fixed = ff, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(ff, tf, If) {
        var bf;
        if (If === this.lastFrame) return !1;
        this.lastFrame = If;
        const ef = this.at;
        ef[0] = tf[0] + .5, ef[1] = tf[1] + 1.025, ef[2] = tf[2] + .5;
        const Lf = null !== (bf = this.fixed) && void 0 !== bf ? bf : Ef() ? fX : Hu;
        let nf = this.particles.get(Lf);
        return nf || (nf = ff.createParticles(function(ff) {
          return aX(ff, Math.ceil(12 * ff.count * ff.life[1]) + ff.count)
        }(Lf), {
          pos: ef,
          half: EX
        }), this.particles.set(Lf, nf)), nf.moveTo(ef), nf.emit(Lf.count), !0
      }
      dispose() {
        for (const ff of this.particles.values()) ff.stop();
        this.particles.clear()
      }
    }
    class cX {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(ff) {
        this.indexed = !0;
        for (const tf of Jt) {
          const If = LX(tf);
          for (let bf = 1; bf <= 4; bf++) {
            const ef = ff.blockNameToBlockId(`${tf}|meta|rot${bf}|Running`, !0);
            if (null === ef) continue;
            let Lf = this.pufferIndexByStyle.get(If);
            void 0 === Lf && (Lf = this.pufferList.push(new dX(If === Hu ? null : If)) - 1, this.pufferIndexByStyle.set(If, Lf)), this.pufferIndexById[ef] = Lf + 1
          }
        }
      }
      onAfterRender(ff, tf) {
        this.indexed || this.index(ff);
        const If = performance.now(),
          bf = 0 === this.lastMs ? 0 : Math.min(If - this.lastMs, 250) / 1e3;
        this.lastMs = If, this.frame++, ff.particlesEnabled() ? (this.scan(ff, tf), this.puff(ff, bf)) : this.sources = []
      }
      dispose() {
        for (const ff of this.pufferList) ff.dispose();
        this.sources = [], this.found = []
      }
      scan(ff, tf) {
        0 === this.scanRow && (this.origin = [Math.floor(tf[0]) - 12, Math.floor(tf[1]) - 6, Math.floor(tf[2]) - 12]);
        const If = Math.min(this.scanRow + 16, 325),
          [bf, ef, Lf] = this.origin,
          nf = this.hits;
        nf.length = 0;
        for (let Ef = this.scanRow; Ef < If; Ef++) {
          const tf = bf + Ef % 25,
            If = ef + Math.floor(Ef / 25);
          ff.scanBlocks(tf, If, Lf, tf + 1, If + 1, Lf + 25, this.pufferIndexById, nf)
        }
        for (let Ef = 0; Ef < nf.length; Ef += 4) {
          const ff = nf[Ef + 3];
          this.found.push({
            pos: [nf[Ef], nf[Ef + 1], nf[Ef + 2]],
            Rc: ff,
            puffer: this.pufferList[this.pufferIndexById[ff] - 1]
          })
        }
        this.scanRow = If, 325 === If && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(ff, tf) {
        const If = this.sources.length;
        if (0 !== If) {
          this.budget = Math.min(this.budget + Math.min(If / 1.2, 12) * tf, 2);
          for (let tf = 0; tf < If && this.budget >= 1; tf++) {
            const tf = this.sources[this.cursor % If];
            this.cursor = (this.cursor + 1) % If, ff.getBlockId(tf.pos[0], tf.pos[1], tf.pos[2]) === tf.Rc && (tf.puffer.puff(ff, tf.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const sX = {
        ...tX([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      DX = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function zX(ff) {
      return 0 === ff.spots.length ? 0 : Math.min(1 * ff.level, 4)
    }

    function uX(ff) {
      return 0 === ff.glass.length ? 0 : Math.min(.75 * ff.level, 3)
    }

    function XX(ff) {
      return `${ff.ctrl.join(",")}:${ff.rot}:${ff.cu},${ff.cv}:${ff.w},${ff.h},${ff.d}`
    }

    function oX(ff, tf) {
      const If = tf.w - 2,
        bf = tf.h - 2,
        ef = tf.d - 2,
        Lf = [];
      for (let nf = 0; nf < If * bf * ef; nf++) {
        const Ef = nf % If,
          af = Math.floor(nf / If) % ef,
          df = Math.floor(nf / (If * ef));
        if (Ef > 0 && Ef < If - 1 && af > 0 && af < ef - 1 && df > 0 && df < bf - 1) continue;
        const sf = xI(tf, qI(tf, nf)),
          Df = Du(ff, sf);
        if (null !== Df && "Fuel Rod" === OI(Df))
          for (const tf of DX) {
            const If = [sf[0] + tf[0], sf[1] + tf[1], sf[2] + tf[2]];
            wX(ff, If) && Lf.push(UX(If, tf))
          }
      }
      return Lf
    }

    function CX(ff, tf) {
      const {
        lo: If,
        hi: bf
      } = Da(tf), ef = [];
      for (let Lf = If[0]; Lf < bf[0]; Lf++)
        for (let tf = If[1]; tf < bf[1]; tf++) {
          const nf = Lf === If[0] || Lf === bf[0] - 1 || tf === If[1] || tf === bf[1] - 1 ? 1 : Math.max(1, bf[2] - 1 - If[2]);
          for (let Ef = If[2]; Ef < bf[2]; Ef += nf) {
            const nf = [Lf, tf, Ef];
            if (!wX(ff, nf)) continue;
            const af = Lf === If[0] ? DX[1] : Lf === bf[0] - 1 ? DX[0] : Ef === If[2] ? DX[5] : Ef === bf[2] - 1 ? DX[4] : tf === If[1] ? DX[3] : DX[2];
            ef.push(UX(nf, af))
          }
        }
      return ef
    }

    function wX(ff, tf) {
      const If = Du(ff, tf);
      return null !== If && "Reactor Glass" === OI(If)
    }

    function UX(ff, tf) {
      return [
        [ff[0] + .5 + .55 * tf[0], ff[1] + .5 + .55 * tf[1], ff[2] + .5 + .55 * tf[2]],
        [0 === tf[0] ? .4 : .02, 0 === tf[1] ? .4 : .02, 0 === tf[2] ? .4 : .02]
      ]
    }
    class JX {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(ff, tf, If, bf) {
        const ef = [],
          Lf = new Set;
        for (const df of tf) {
          var nf, Ef, af;
          const {
            box: tf
          } = df;
          if ("reactor" !== df.kind || df.level <= 0 || (tf.ctrl[0] - If[0]) ** 2 + (tf.ctrl[1] - If[1]) ** 2 + (tf.ctrl[2] - If[2]) ** 2 > 576) continue;
          const sf = XX(tf);
          Lf.add(sf);
          let Df = this.spots.get(sf);
          if ((!Df || bf - Df.at > 3e3) && (Df = {
              at: bf,
              spots: oX(ff, tf),
              glass: CX(ff, tf)
            }, this.spots.set(sf, Df)), 0 === Df.spots.length && 0 === Df.glass.length) continue;
          const zf = this.sparking.find((ff => ff.key === sf));
          ef.push({
            key: sf,
            level: df.level,
            spots: Df.spots,
            glass: Df.glass,
            budget: null !== (nf = null === zf || void 0 === zf ? void 0 : zf.budget) && void 0 !== nf ? nf : 0,
            cursor: null !== (Ef = null === zf || void 0 === zf ? void 0 : zf.cursor) && void 0 !== Ef ? Ef : 0,
            glassBudget: null !== (af = null === zf || void 0 === zf ? void 0 : zf.glassBudget) && void 0 !== af ? af : 0
          })
        }
        for (const df of this.spots.keys()) Lf.has(df) || this.spots.delete(df);
        this.sparking = ef
      }
      emit(ff, tf, If) {
        var bf;
        if (0 === this.sparking.length || !ff.particlesEnabled() || If === this.lastFrame) return;
        this.lastFrame = If;
        let ef = 0,
          Lf = 0;
        for (const Xf of this.sparking) ef += zX(Xf), Lf += uX(Xf);
        const nf = ef > 8 ? 8 / ef : 1,
          Ef = Lf > 6 ? 6 / Lf : 1;
        let af, df = null,
          sf = null;
        for (const Xf of this.sparking) Xf.budget = Math.min(Xf.budget + zX(Xf) * nf * tf, 2), Xf.budget >= 1 && (!df || Xf.budget > df.budget) && (df = Xf), Xf.glassBudget = Math.min(Xf.glassBudget + uX(Xf) * Ef * tf, 2), Xf.glassBudget >= 1 && (!sf || Xf.glassBudget > sf.glassBudget) && (sf = Xf);
        if (df) df.budget--, af = df.spots[df.cursor++ % df.spots.length];
        else {
          if (!sf) return;
          sf.glassBudget--, af = sf.glass[Math.floor(Math.random() * sf.glass.length)]
        }
        const [Df, zf] = af, uf = null !== (bf = this.emitter) && void 0 !== bf ? bf : this.create(ff, Df, zf);
        uf.moveTo(Df, zf), uf.emit(sX.count)
      }
      dispose() {
        var ff;
        null === (ff = this.emitter) || void 0 === ff || ff.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(ff, tf, If) {
        const bf = Math.ceil(14 * sX.count * sX.life[1]) + sX.count;
        return this.emitter = ff.createParticles(aX(sX, bf), {
          pos: tf,
          half: If
        }), this.emitter
      }
    }
    const rX = [2, 3.2],
      TX = 1 / 3,
      OX = 1 / .6,
      kX = {
        texture: nX,
        capacity: Math.ceil(18 * rX[1]) + 4,
        minLifeTime: rX[0] / OX,
        maxLifeTime: rX[1] / OX,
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
        blendMode: XE.f.Standard
      };
    class KX {
      constructor(ff) {
        this.plans = ff, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new JX, this.frame = 0, this.outline = new pu(ff)
      }
      onAfterRender(ff, tf, If) {
        const bf = performance.now(),
          ef = 0 === this.lastMs ? 0 : Math.min(bf - this.lastMs, 250) / 1e3;
        if (this.lastMs = bf, this.outline.fade(ff, bf), this.puff(ff, ef, If), this.sparks.emit(ff, ef, this.frame++), bf - this.lastCheckMs < 150) return;
        this.lastCheckMs = bf;
        const Lf = this.plans.all().filter((ff => ff.formed && lX(ff.box.ctrl, If) <= 4096));
        this.plumes = Lf.filter((ff => "reactor" === ff.kind && ff.level > 0)).map((ff => ({
          box: ff.box,
          level: ff.level
        }))), this.updateHums(ff, tf, Lf, If), this.sparks.update(ff, Lf, If, bf), this.chimeFormed(ff, tf, Lf, bf)
      }
      dispose(ff) {
        var tf;
        this.outline.dispose(ff), null === (tf = this.steam) || void 0 === tf || tf.dispose(), this.steam = null, this.sparks.dispose();
        for (const If of this.hums.values()) If.stop();
        this.hums.clear()
      }
      chimeFormed(ff, tf, If, bf) {
        const ef = this.outline.check(ff, If, bf);
        ef && ff.playSound(tf, "exp_levelup", .6, 1, {
          cL: [ef.box.ctrl[0] + .5, ef.box.ctrl[1], ef.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(ff, tf, If) {
        const bf = this.plumes;
        if (0 === bf.length || !ff.particlesEnabled()) return void(this.plumeBudget = 0);
        const ef = bf.reduce(((ff, tf) => ff + 3 * tf.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + ef * tf, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Lf = this.plumeCursor % (ef / 3);
        this.plumeCursor++;
        let nf = bf[0];
        for (const Df of bf) {
          if (Lf < Df.level) {
            nf = Df;
            break
          }
          Lf -= Df.level
        }
        const {
          lo: Ef,
          hi: af
        } = Da(nf.box);
        if (function(ff, tf, If) {
            const bf = Math.max(ff[0] - If[0], 0, If[0] - tf[0]),
              ef = Math.max(ff[2] - If[2], 0, If[2] - tf[2]);
            return Math.hypot(bf, If[1] - tf[1], ef)
          }(Ef, af, If) < 6 && Math.random() > TX) return;
        const df = [(Ef[0] + af[0]) / 2, af[1] + .05, (Ef[2] + af[2]) / 2],
          sf = [(af[0] - Ef[0]) / 2 - .5, .05, (af[2] - Ef[2]) / 2 - .5];
        this.steam ??= ff.createParticles(kX, {
          pos: df,
          half: sf
        }), this.steam.moveTo(df, sf), this.steam.emit(1)
      }
      updateHums(ff, tf, If, bf) {
        const ef = new Map;
        for (const nf of If) "reactor" === nf.kind && nf.level > 0 && lX(nf.box.ctrl, bf) <= 576 && ef.set(`${Lf=nf.box.ctrl,`${Lf[0]},${Lf[1]},${Lf[2]}`}:${nf.level}`, nf);
        var Lf;
        for (const [nf, Ef] of this.hums) ef.has(nf) || (Ef.stop(), this.hums.delete(nf));
        for (const [nf, Ef] of ef) {
          if (this.hums.has(nf)) continue;
          const {
            lo: If,
            hi: bf
          } = Da(Ef.box), ef = [(If[0] + bf[0]) / 2, If[1], (If[2] + bf[2]) / 2], Lf = ff.playSound(tf, "rocketEngineLoop", .08 + .06 * Ef.level, .55, {
            cL: ef,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Lf && this.hums.set(nf, Lf)
        }
      }
    }

    function lX(ff, tf) {
      return (ff[0] - tf[0]) ** 2 + (ff[1] - tf[1]) ** 2 + (ff[2] - tf[2]) ** 2
    }
    class BX {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      DD(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const bf = [ff.baf2BombAt[0], ff.baf2BombAt[1], ff.baf2BombAt[2]],
          ef = ff.baf2BombR;
        if (ff.baf2BombBoom) {
          const ff = Math.hypot(tf[0] - bf[0], tf[1] - bf[1], tf[2] - bf[2]);
          this.Os({
            fuse: null,
            blast: {
              at: bf,
              r: ef,
              receivedAt: If,
              UD: ff,
              flash: ff <= 3 * ef
            }
          })
        } else this.Os({
          ...this.snapshot,
          fuse: ff.baf2BombMs > 0 ? {
            at: bf,
            r: ef,
            endsAt: If + ff.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Os(ff) {
        this.snapshot = ff;
        for (const tf of this.listeners) tf()
      }
    }
    const QX = (0, bf.memo)((function(ff) {
      var tf;
      let {
        store: If
      } = ff;
      const {
        t: ef
      } = (0, ue.B)(), [Lf, nf] = (0, bf.useState)((() => If.get())), [Ef, af] = (0, bf.useState)((() => performance.now()));
      (0, bf.useEffect)((() => (nf(If.get()), If.subscribe((() => {
        nf(If.get()), af(performance.now())
      })))), [If]);
      const {
        fuse: df,
        blast: sf
      } = Lf;
      (0, bf.useEffect)((() => {
        if (!df) return;
        const ff = setInterval((() => {
          af(performance.now())
        }), 250);
        return () => {
          clearInterval(ff)
        }
      }), [df]);
      const [Df, zf] = (0, bf.useState)(!1);
      (0, bf.useEffect)((() => {
        if (null === sf || void 0 === sf || !sf.flash) return;
        zf(!0);
        const ff = setTimeout((() => {
          zf(!1)
        }), 2500);
        return () => {
          clearTimeout(ff)
        }
      }), [sf]);
      const uf = df ? function(ff, tf) {
        return ff.endsAt <= tf ? 0 : Math.ceil((ff.endsAt - tf) / 1e3)
      }(df, Ef) : 0;
      return (0, aL.jsxs)(aL.Fragment, {
        children: [uf > 0 && (0, aL.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: ef("buildAFactory2Game:bombCountdown", {
            amount: String(uf),
            radius: String(null !== (tf = null === df || void 0 === df ? void 0 : df.r) && void 0 !== tf ? tf : 0)
          })
        }), Df && (0, aL.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function YX(ff) {
      const tf = Math.min(4, Math.max(1, ff / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * ff / 4)),
        capSpread: Math.min(5 * ff / 8, 24 * tf),
        capThick: 6 * tf,
        stemHalfWidth: 3 * tf,
        puffScale: tf
      }
    }
    class AX {
      constructor() {
        this.held = !1
      }
      hold(ff) {
        ff.getCameraFar() < 1e3 && (ff.setCameraFar(1e3), this.held = !0)
      }
      release(ff) {
        this.held && (this.held = !1, ff.setCameraFar(null))
      }
    }
    const SX = 1 / .6,
      VX = [.2, .1, .2],
      jX = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      RX = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: XE.f.Standard,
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
      PX = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: XE.f.Standard,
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
      yX = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: XE.f.Standard,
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
      mX = {
        texture: nX,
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
        blendMode: XE.f.Add
      };
    class hX {
      constructor(ff) {
        this.store = ff, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new AX, this.timers = []
      }
      onAfterRender(ff, tf) {
        const If = performance.now(),
          bf = 0 === this.lastMs ? 0 : Math.min(If - this.lastMs, 250) / 1e3;
        this.lastMs = If;
        const {
          fuse: ef,
          blast: Lf
        } = this.store.get();
        null !== Lf && Lf !== this.shownBlast && (this.shownBlast = Lf, this.startBlast(ff, tf, Lf, If));
        const nf = ff.particlesEnabled();
        null !== ef && ef.endsAt > If && nf ? this.emitBeacon(ff, ef, bf, If) : this.beaconBudget = 0, null !== this.cloud && (If - this.cloud.startMs > 33e3 ? this.disposeCloud(ff) : (this.far.hold(ff), nf && this.emitCloud(ff, bf, If)))
      }
      dispose(ff) {
        var tf;
        null === (tf = this.beacon) || void 0 === tf || tf.dispose(), this.beacon = null, this.disposeCloud(ff);
        for (const If of this.timers) clearTimeout(If);
        this.timers.length = 0
      }
      emitBeacon(ff, tf, If, bf) {
        const ef = tf.endsAt - bf < 5e3 ? 350 : 1e3,
          Lf = .5 + .5 * Math.sin(2 * Math.PI * bf / ef);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Lf * If, 4), this.beaconBudget < 1) return;
        const nf = Math.floor(this.beaconBudget);
        this.beaconBudget -= nf;
        const [Ef, af, df] = tf.at, sf = [Ef + .5, af + 1.1, df + .5];
        this.beacon ??= ff.createParticles(mX, {
          pos: sf,
          half: VX
        }), this.beacon.moveTo(sf), this.beacon.emit(nf)
      }
      startBlast(ff, tf, If, bf) {
        var ef;
        null === (ef = this.beacon) || void 0 === ef || ef.dispose(), this.beacon = null, this.disposeCloud(ff);
        const Lf = (0, zE.isMobile)() ? .5 : 1;
        this.streams = [RX, PX, yX].map((ff => {
          const tf = Math.round(ff.count * Lf);
          return {
            spec: ff,
            particles: null,
            rate: tf / ((ff.toMs - ff.fromMs) / 1e3),
            budget: 0,
            left: tf
          }
        })), this.cloud = {
          blast: If,
          startMs: bf
        };
        const nf = Math.max(.25, 1 - If.UD / (6 * If.r)),
          Ef = If.UD / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [If, bf, ef] of jX) NX(ff, tf, If, nf * bf, ef)
        }), Ef))
      }
      emitCloud(ff, tf, If) {
        const {
          blast: bf,
          startMs: ef
        } = this.cloud, Lf = If - ef, [nf, Ef, af] = bf.at, df = YX(bf.r);
        for (const sf of this.streams) {
          const {
            spec: If
          } = sf;
          if (sf.left <= 0 || Lf < If.fromMs) continue;
          sf.budget += sf.rate * tf;
          const ef = Math.min(Math.floor(sf.budget), sf.left);
          if (ef < 1) continue;
          sf.budget -= ef, sf.left -= ef;
          const Df = sf.particles ??= this.createStream(ff, If, bf);
          if (If === RX) {
            const ff = df.stemHalfWidth;
            Df.moveTo([nf, Ef + 1, af], [ff, 1, ff])
          } else if (If === PX) {
            const ff = df.capSpread * Math.min(1, (Lf - If.fromMs) / 3e3),
              tf = Math.sqrt(Math.random()),
              bf = 2 * Math.random() * Math.PI,
              ef = Math.cos(bf) * tf,
              sf = Math.sin(bf) * tf,
              zf = nf + ef * ff,
              uf = af + sf * ff,
              Xf = df.capThick,
              of = Ef + df.capHeight + Xf * (1 - tf * tf) * 2;
            Df.setDirections([.7 * ef, .05, .7 * sf], [ef, .2, sf]), Df.moveTo([zf, of, uf], [Xf, Xf, Xf])
          } else {
            this.ringAngle += 2.39996;
            const ff = Math.cos(this.ringAngle),
              tf = Math.sin(this.ringAngle);
            Df.setDirections([ff, .05, tf], [ff, .1, tf]), Df.moveTo([nf + 2 * ff, Ef + .5, af + 2 * tf], [0, .5, 0])
          }
          Df.emit(ef)
        }
      }
      createStream(ff, tf, If) {
        const {
          r: bf
        } = If, ef = Math.max(tf.life[0], bf / 25), Lf = tf === yX ? [.9 * ef, ef] : tf.life, nf = YX(bf), Ef = tf === yX ? 1 : nf.puffScale, af = {
          texture: nX,
          capacity: tf.count + 4,
          minLifeTime: Lf[0] / SX,
          maxLifeTime: Lf[1] / SX,
          minSize: tf.size[0] * Ef,
          maxSize: tf.size[1] * Ef,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, tf.gravity * SX * SX, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: tf.from[0],
            maxColor: tf.from[1]
          }, {
            timeFraction: .6,
            minColor: vX(tf.from[0], tf.to[0]),
            maxColor: vX(tf.from[1], tf.to[1])
          }, {
            timeFraction: 1,
            minColor: tf.to[0],
            maxColor: tf.to[1]
          }],
          blendMode: tf.blend
        };
        if (tf === RX) {
          const ff = nf.capHeight / ((Lf[0] + Lf[1]) / 2);
          af.minEmitPower = .9 * ff * SX, af.maxEmitPower = 1.05 * ff * SX, af.dir1 = [-.1, 1, -.1], af.dir2 = [.1, 1, .1]
        } else tf === PX ? (af.minEmitPower = 1.2, af.maxEmitPower = 2, af.dir1 = [-1, .05, -1], af.dir2 = [1, .2, 1]) : (af.minEmitPower = 39.583333333333336, af.maxEmitPower = 41.66666666666667, af.dir1 = [1, 0, 0], af.dir2 = [1, 0, 0]);
        return ff.createParticles(af, {
          pos: If.at
        })
      }
      disposeCloud(ff) {
        for (const If of this.streams) {
          var tf;
          null === (tf = If.particles) || void 0 === tf || tf.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(ff)
      }
    }

    function vX(ff, tf) {
      return [(ff[0] + tf[0]) / 2, (ff[1] + tf[1]) / 2, (ff[2] + tf[2]) / 2, .75 * ff[3]]
    }

    function NX(ff, tf, If, bf, ef) {
      try {
        ff.playSound(tf, If, bf, ef)
      } catch (Lf) {
        console.error(Lf)
      }
    }
    const GX = {
        capacity: 720,
        perS: 100
      },
      ZX = {
        capacity: 320,
        perS: 44
      };
    class xX {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(ff, tf) {
        this.zone = {
          centre: [...ff.centre],
          r: ff.r,
          band: ff.band ? [ff.band[0], ff.band[1]] : void 0
        }, this.endsAt = tf
      }
      stop() {
        this.zone = null
      }
      DD(ff, tf) {
        const {
          baf2FalloutMs: If,
          baf2FalloutAt: bf,
          baf2FalloutR: ef,
          baf2FalloutY: Lf
        } = ff;
        If > 0 && bf && void 0 !== ef ? this.start({
          centre: bf,
          r: ef,
          band: Lf
        }, tf + If) : this.stop()
      }
      perS(ff, tf, If) {
        const bf = this.zone;
        if (!bf) return 0;
        const ef = this.endsAt - ff;
        return ef <= 0 ? (this.zone = null, 0) : bf.band && (tf[1] < bf.band[0] || tf[1] > bf.band[1]) || Math.hypot(tf[0] - bf.centre[0], tf[2] - bf.centre[2]) > bf.r ? 0 : If.perS * Math.min(1, ef / 5e3)
      }
    }
    const iX = [5, 7],
      MX = [24, 8, 24],
      WX = .5,
      qX = 1 / .6,
      gX = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class pX {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, zE.isMobile)();
        this.state = new xX, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(ff) {
          return ff ? ZX : GX
        }(ff)
      }
      startFallout(ff, tf) {
        this.state.start(ff, tf)
      }
      stopFallout() {
        this.state.stop()
      }
      DD(ff) {
        this.state.DD(ff, performance.now())
      }
      onAfterRender(ff, tf) {
        var If;
        const bf = performance.now(),
          ef = 0 === this.lastMs ? 0 : Math.min(bf - this.lastMs, 250) / 1e3;
        this.lastMs = bf;
        const Lf = this.state.perS(bf, tf, this.tier);
        if (Lf <= 0 || !ff.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Lf * ef, Lf / 4);
        const nf = Math.floor(this.budget);
        if (nf < 1) return;
        this.budget -= nf;
        const Ef = this.at;
        Ef[0] = tf[0], Ef[1] = tf[1] + 12, Ef[2] = tf[2];
        const af = null !== (If = this.systems) && void 0 !== If ? If : this.create(ff, Ef),
          df = this.amounts;
        df[0] = 0, df[1] = 0;
        for (let sf = 0; sf < nf; sf++) df[Math.random() < .3 ? 1 : 0]++;
        for (let sf = 0; sf < af.length; sf++) df[sf] > 0 && (af[sf].moveTo(Ef, MX), af[sf].emit(df[sf]))
      }
      dispose() {
        for (const tf of null !== (ff = this.systems) && void 0 !== ff ? ff : []) {
          var ff;
          tf.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(ff, tf) {
        return this.systems = gX.map((If => {
          let {
            rgba: [bf, ef, Lf, nf],
            share: Ef
          } = If;
          const af = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * Ef),
            minLifeTime: iX[0] / qX,
            maxLifeTime: iX[1] / qX,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [WX, -1, WX],
            colorGradients: [{
              timeFraction: 0,
              minColor: [bf, ef, Lf, 0]
            }, {
              timeFraction: .15,
              minColor: [bf, ef, Lf, nf]
            }, {
              timeFraction: .8,
              minColor: [bf, ef, Lf, nf]
            }, {
              timeFraction: 1,
              minColor: [bf, ef, Lf, 0]
            }],
            blendMode: XE.f.Standard
          };
          return ff.createParticles(af, {
            pos: tf,
            half: MX
          })
        })), this.systems
      }
    }
    const FX = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function HX(ff) {
      const tf = /\|rot(\d)/.exec(ff);
      return FX[tf ? Number(tf[1]) : 1]
    }
    var fo = If(728),
      to = If(43356);
    const Io = new Set(fo.j);

    function bo(ff) {
      if (-2 !== ff.count) return null;
      const tf = Hf(ff.item);
      return null !== tf && Io.has(tf) ? tf : null
    }

    function eo(ff) {
      const {
        width: tf,
        height: If
      } = (0, to.b)(ff).hitBoxDimensions;
      return .55 / Math.max(tf, If)
    }

    function Lo(ff, tf, If) {
      if (!If) return !1;
      const bf = ff[0] + .5 - tf[0],
        ef = ff[1] + .5 - tf[1],
        Lf = ff[2] + .5 - tf[2];
      return bf * bf + ef * ef + Lf * Lf <= 576
    }

    function no(ff, tf) {
      return Math.atan2(ff[0], ff[2]) + Math.PI + tf
    }

    function Eo(ff, tf) {
      const If = 2 * Math.PI;
      return (ff + If * tf / 1e4) % If
    }
    class ao {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = ff, this.now = tf, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = ff.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(ff, tf) {
        if (0 === this.farms.size) return;
        const If = this.now(),
          bf = Number.isNaN(this.frameMs) ? 0 : Math.min(If - this.frameMs, 100);
        this.frameMs = If, If - this.checkedMs >= 1e3 && (this.checkedMs = If, this.check(ff, tf));
        for (const ef of this.farms.values()) ef.shown && ef.running && null !== ef.model && bf > 0 && (ef.spin = Eo(ef.spin, bf), ef.model.setPose(ef.feet, no(ef.front, ef.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const ff of this.farms.values()) this.drop(ff);
        this.farms.clear()
      }
      sync() {
        const ff = new Set;
        for (const tf of this.labels.list()) {
          const If = bo(tf);
          if (null === If) continue;
          ff.add(tf.key);
          const bf = this.farms.get(tf.key);
          if ((null === bf || void 0 === bf ? void 0 : bf.mob) === If) continue;
          bf && this.drop(bf);
          const [ef, Lf, nf] = tf.pos;
          this.farms.set(tf.key, {
            pos: tf.pos,
            feet: [ef + .5, Lf + 1, nf + .5],
            mob: If,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [tf, If] of this.farms) ff.has(tf) || (this.drop(If), this.farms.delete(tf));
        this.checkedMs = -1 / 0
      }
      check(ff, tf) {
        for (const If of this.farms.values()) {
          const [bf, ef, Lf] = If.pos, nf = Du(ff, If.pos);
          null !== nf && OI(nf) === xf && Lo(If.pos, tf, "Air" === Du(ff, [bf, ef + 1, Lf])) ? (If.running = nf.endsWith("|Running"), If.front = HX(nf), null === If.model && (If.model = ff.createMobModel(If.mob, eo(If.mob)), null === If.model) || (If.model.setPose(If.feet, no(If.front, If.spin)), If.shown || (If.model.setVisible(!0), If.shown = !0))) : (If.shown && null !== If.model && If.model.setVisible(!1), If.shown = !1)
        }
      }
      drop(ff) {
        var tf;
        null === (tf = ff.model) || void 0 === tf || tf.dispose(), ff.model = null, ff.shown = !1
      }
    }
    class co {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(ff) {
        var tf;
        this.island = ff.baf2ColIsland, this.islandSite = (tf = ff.baf2ColSite) && 8 === tf.length ? {
          spawnXZ: [tf[0], tf[1]],
          coreXZ: [tf[2], tf[3]],
          minXZ: [tf[4], tf[5]],
          maxXZ: [tf[6], tf[7]]
        } : null, this.views = ff.baf2ColList.map((ff => ({
          entry: zt(ff)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(ff) {
        this.status = ff, this.emit()
      }
      onOpen(ff) {
        this.openHeld = ff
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
        return this.views.map((ff => ff.entry))
      }
      entryAtRoot(ff) {
        var tf;
        return null === (tf = this.views.find((tf => {
          let {
            entry: If
          } = tf;
          return If.focus[0] === ff[0] && If.focus[1] === ff[1] + 1 && If.focus[2] === ff[2]
        }))) || void 0 === tf ? void 0 : tf.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(ff, tf) {
        return Ca(this.entries(), ff, tf)
      }
      lookSource() {
        return {
          handles: ff => Lb(ff) >= 0 || nb(ff),
          line: (ff, tf) => this.lookLine(ff, tf),
          version: () => this.beamsVersion
        }
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const ff of this.listeners) ff()
      }
    }
    const so = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((ff => ff / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((ff => [ff, ff + 1, ff + 2, ff, ff + 2, ff + 3]))
    };

    function Do(ff, tf, If, bf, ef, Lf, nf) {
      let Ef = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const af = Math.cos(Ef),
        df = Math.sin(Ef),
        sf = ff.positions.length / 3,
        {
          positions: Df,
          indices: zf
        } = so;
      for (let uf = 0; uf < Df.length; uf += 3) {
        const Ef = Df[uf] * ef,
          sf = Df[uf + 2] * nf;
        ff.positions.push(tf + Ef * af + sf * df, If + Df[uf + 1] * Lf, bf - Ef * df + sf * af)
      }
      for (const uf of zf) ff.indices.push(sf + uf)
    }

    function zo(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return tf < 1 ? {
        rgb: ff,
        alpha: tf
      } : {
        rgb: ff,
        alpha: 1,
        opaque: !0
      }
    }
    class uo {
      constructor(ff, tf) {
        this.style = ff, this.perSource = tf, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(ff) {
        this.sources = ff, 0 === ff.length && (this.budget = 0)
      }
      tD(ff, tf, If) {
        const bf = this.sources.length;
        if (0 !== bf) {
          var ef, Lf;
          this.budget = Math.min(this.budget + (ef = bf, Lf = this.perSource, Math.min(ef * Lf, Sa) * tf), 2);
          for (let tf = 0; tf < bf && this.budget >= 1; tf++) {
            const tf = this.sources[this.cursor % bf];
            this.cursor = (this.cursor + 1) % bf;
            if (!(Math.max(Math.abs(tf.x - If[0]), Math.abs(tf.y - If[1]), Math.abs(tf.z - If[2])) > 32)) return this.puff(ff, tf), void this.budget--
          }
        }
      }
      dispose() {
        var ff;
        null === (ff = this.particles) || void 0 === ff || ff.dispose(), this.particles = null, this.sources = []
      }
      puff(ff, tf) {
        let {
          x: If,
          y: bf,
          z: ef,
          h: Lf,
          faces: nf
        } = tf;
        const Ef = function(ff, tf, If, bf, ef) {
            const [Lf, nf, Ef] = ef[Math.floor(Math.random() * ef.length)], af = .04, df = (ff, tf, If) => ff > 0 ? tf + If + af : ff < 0 ? tf - af : tf + .1, sf = (ff, tf, If) => ff > 0 ? tf + If + af : ff < 0 ? tf - af : tf + If - .1, Df = [df(Lf, ff, 1), df(nf, tf, bf), df(Ef, If, 1)], zf = [sf(Lf, ff, 1), sf(nf, tf, bf), sf(Ef, If, 1)];
            return {
              pos: [(Df[0] + zf[0]) / 2, (Df[1] + zf[1]) / 2, (Df[2] + zf[2]) / 2],
              half: [(zf[0] - Df[0]) / 2, (zf[1] - Df[1]) / 2, (zf[2] - Df[2]) / 2],
              out: [Lf, nf, Ef]
            }
          }(If, bf, ef, Lf, nf),
          {
            style: af
          } = this,
          df = this.particles ??= ff.createParticles(aX(af, Math.ceil(af.count * Sa * af.life[1]) + 4), Ef);
        df.moveTo(Ef.pos, Ef.half);
        const [sf, Df, zf] = Ef.out, uf = af.spread;
        df.setDirections([sf - uf, .6 + Df, zf - uf], [sf + uf, 1 + Df, zf + uf]), df.emit(af.count)
      }
    }
    const Xo = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class oo {
      constructor() {
        this.green = new uo(ja.green, Ya), this.pink = new uo(ja.pink, Aa), this.colliders = [], this.lastMs = 0
      }
      setSources(ff) {
        this.colliders = ff;
        const tf = [],
          If = [];
        for (const bf of ff) {
          const [ff, ef, Lf] = bf.focus;
          tf.push({
            x: ff,
            y: ef - 1,
            z: Lf,
            h: 2,
            faces: Xo
          });
          for (let tf = 0; tf < 4; tf++) {
            if (!bf.live[tf]) continue;
            const [ff, ef, Lf] = db(bf.focus, tf, HI.LASER_D), [nf, , Ef] = ab[tf], af = Xo.filter((ff => ff[0] !== nf || ff[2] !== Ef || 0 !== ff[1]));
            If.push({
              x: ff,
              y: ef,
              z: Lf,
              h: 1,
              faces: af
            })
          }
        }
        this.green.setSources(tf), this.pink.setSources(If)
      }
      onAfterRender(ff) {
        const tf = performance.now(),
          If = 0 === this.lastMs ? 0 : Math.min(tf - this.lastMs, 250) / 1e3;
        if (this.lastMs = tf, 0 === this.colliders.length || !ff.particlesEnabled()) return;
        const bf = ff.getCameraPosition();
        this.green.tD(ff, If, bf), this.pink.tD(ff, If, bf)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Co = 1.04,
      wo = zo([1, 120 / 255, 220 / 255]),
      Uo = zo([1, .25, .25], .35);
    class Jo {
      constructor(ff) {
        this.store = ff, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new oo
      }
      onAfterRender(ff) {
        this.store.version() !== this.builtVersion && this.rebuild(ff);
        const tf = performance.now();
        for (const If of this.beams) {
          const bf = 1 + .35 * Math.sin(tf / 700 * Math.PI * 2 + If.phase);
          ff.setGameMesh(If.mesh, {
            scale: [If.alongX ? 1 : bf, bf, If.alongX ? bf : 1]
          })
        }
        this.glow.onAfterRender(ff)
      }
      dispose(ff) {
        this.clear(ff), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(ff) {
        this.clear(ff), this.builtVersion = this.store.version();
        const tf = [];
        for (const {
            entry: If
          }
          of this.store.colliders()) If.on && If.live.some(Boolean) && (this.addBeams(ff, If), tf.push(If)), If.blockers.length > 0 && this.addMarkers(ff, If);
        this.glow.setSources(tf)
      }
      addBeams(ff, tf) {
        const [If, bf, ef] = tf.focus, Lf = Qa - .25, nf = (.25 + Qa) / 2;
        for (let Ef = 0; Ef < 4; Ef++) {
          if (!tf.live[Ef]) continue;
          const [af, , df] = ab[Ef], sf = 0 !== af, Df = {
            positions: [],
            indices: []
          };
          Do(Df, 0, 0, 0, sf ? Lf : .2, .2, sf ? .2 : Lf);
          const zf = [If + .5 + af * nf, bf + .5, ef + .5 + df * nf],
            uf = ff.createGameMesh(Df, wo, zf);
          this.meshes.push(uf), this.beams.push({
            mesh: uf,
            alongX: sf,
            phase: Ef * Math.PI / 2
          })
        }
      }
      addMarkers(ff, tf) {
        const If = tf.blockers[0],
          bf = {
            positions: [],
            indices: []
          };
        for (const [ef, Lf, nf] of tf.blockers) Do(bf, ef - If[0] + .5, Lf - If[1] + .5, nf - If[2] + .5, Co, Co, Co);
        this.meshes.push(ff.createGameMesh(bf, Uo, If))
      }
      clear(ff) {
        for (const tf of this.meshes) ff.disposeGameMesh(tf);
        this.meshes = [], this.beams = []
      }
    }
    const ro = [.56, .83, 1],
      To = [1, .73, .08],
      Oo = [1, .25, .25],
      ko = [.85, .85, .85],
      Ko = [.3, .45, .6];

    function Bo(ff, tf, If, bf) {
      let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const nf = ef / 2,
        Ef = ef + Lf;
      for (const af of [-nf, nf])
        for (const ef of [-nf, nf]) Do(ff, tf, If + af, bf + ef, Ef, Lf, Lf), Do(ff, tf + af, If, bf + ef, Lf, Ef, Lf), Do(ff, tf + af, If + ef, bf, Lf, Lf, Ef)
    }

    function Qo(ff) {
      return tf => ff.isBlockInLoadedChunk(tf[0], tf[1], tf[2]) && 0 === ff.getBlockId(tf[0], tf[1], tf[2])
    }

    function Yo(ff) {
      return ff.map((ff => {
        let {
          free: tf,
          blocked: If,
          gaps: bf,
          supports: ef
        } = ff;
        return `${tf.join(";")}|${If.join(";")}|${bf.join(";")}|${ef.join(";")}`
      })).join("/")
    }

    function Ao(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Lf = tf[0],
        nf = {
          positions: [],
          indices: []
        };
      for (const [Ef, af, df] of tf) Bo(nf, Ef - Lf[0] + .5, af - Lf[1] + .5, df - Lf[2] + .5, bf, ef);
      return ff.createGameMesh(nf, If, Lf)
    }
    class So {
      constructor(ff) {
        this.store = ff, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ff, tf, If) {
        var bf;
        const ef = null === (bf = ff.Tm(tf)) || void 0 === bf ? void 0 : bf.name;
        if (ef !== tb && ef !== fb) return void("" !== this.shownKey && this.show(ff, "", []));
        const Lf = performance.now();
        if (Lf - this.lastCheckMs >= 200 && (this.lastCheckMs = Lf, ef === tb ? this.check(ff, If) : this.preview(ff, If)), this.pulses.length > 0) {
          const tf = 1 + .12 * Math.sin(Lf / 1e3 * 1.25 * Math.PI * 2),
            If = [tf, tf, tf];
          for (const bf of this.pulses) ff.setGameMesh(bf, {
            scale: If
          })
        }
      }
      dispose(ff) {
        this.clear(ff), this.shownKey = ""
      }
      check(ff, tf) {
        const If = Qo(ff),
          bf = [];
        for (const {
            entry: Lf
          }
          of this.store.colliders()) {
          Lf.focus.every(((ff, If) => Math.abs(ff + .5 - tf[If]) <= HI.GHOST_REACH)) && bf.push(Ba(Lf, If))
        }
        const ef = Yo(bf);
        ef !== this.shownKey && this.show(ff, ef, bf)
      }
      preview(ff, tf) {
        const If = ff.getTargetedBlock(),
          bf = If ? [If.Bz[0], If.Bz[1], If.Bz[2]] : null,
          ef = null !== bf && bf.every(((ff, If) => Math.abs(ff + .5 - tf[If]) <= 8)),
          Lf = this.store.site(),
          nf = ef && Lf ? function(ff, tf, If) {
            const bf = Eb(ff);
            if (!bf.every(tf)) return null;
            const ef = Db(ff, If);
            return {
              column: bf,
              spots: Ba({
                focus: bf[1],
                lasers: [!1, !1, !1, !1],
                open: ef,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, tf),
              fits: ef.filter(Boolean).length >= HI.MIN_SPOTS
            }
          }(bf, Qo(ff), Lf) : null,
          Ef = nf ? [nf.spots] : [],
          af = nf ? `preview ${bf.join(",")}|${nf.fits}|${Yo(Ef)}` : "";
        var df, sf;
        af !== this.shownKey && this.show(ff, af, Ef, null !== (df = null === nf || void 0 === nf ? void 0 : nf.column) && void 0 !== df ? df : [], null === (sf = null === nf || void 0 === nf ? void 0 : nf.fits) || void 0 === sf || sf)
      }
      show(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          ef = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(ff), this.shownKey = tf, bf.length > 0 && this.meshes.push(Ao(ff, bf, zo(ef ? ko : Oo)));
        for (const {
            free: Lf,
            blocked: nf,
            gaps: Ef,
            supports: af
          }
          of If) {
          for (const [tf, If, bf] of Lf) {
            const ef = {
              positions: [],
              indices: []
            };
            Bo(ef, 0, 0, 0);
            const Lf = ff.createGameMesh(ef, zo(ro), [tf + .5, If + .5, bf + .5]);
            this.meshes.push(Lf), this.pulses.push(Lf)
          }
          nf.length > 0 && this.meshes.push(Ao(ff, nf, zo(To))), Ef.length > 0 && this.meshes.push(Ao(ff, Ef, zo(Oo), 1.06, .07)), af.length > 0 && this.meshes.push(Ao(ff, af, zo(Ko)))
        }
      }
      clear(ff) {
        for (const tf of this.meshes) ff.disposeGameMesh(tf);
        this.meshes = [], this.pulses = []
      }
    }
    class Vo {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(ff) {
        if (!ff.baf2TermOpen) return !1;
        ff.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [tf, If] of ff.baf2TermItems) If > 0 ? this.stored.set(tf, If) : this.stored.delete(tf);
        if (ff.baf2TermHeld && (this.held = new Map(ff.baf2TermHeld)), this.pending = this.pending.filter((tf => tf.seq > ff.baf2TermAcked)), this.silos = ff.baf2TermSilos, this.readOnly = ff.baf2TermReadOnly, this.pocket = !0 === ff.baf2TermPocket, ff.baf2TermReset) this.resort();
        else {
          const ff = new Set(this.order);
          for (const tf of this.stored.keys()) ff.has(tf) || this.order.push(tf)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((ff, tf) => this.amount(tf) - this.amount(ff) || ff.localeCompare(tf))), this.changed()
      }
      take(ff, tf) {
        const If = ct(ff, this.amount(tf));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: tf,
          amount: If,
          put: !1
        }), this.recents = [tf, ...this.recents.filter((ff => ff !== tf))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ff,
          baf2TerminalItem: tf
        }
      }
      put(ff, tf) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: tf,
          amount: ct(ff, this.heldAmount(tf)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ff,
          baf2TerminalItem: tf
        }
      }
      putAll() {
        this.seq++;
        for (const ff of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: ff,
          amount: this.heldAmount(ff),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(ff) {
        var tf;
        let If = null !== (tf = this.stored.get(ff)) && void 0 !== tf ? tf : 0;
        for (const bf of this.pending) bf.item === ff && (If += bf.put ? bf.amount : -bf.amount);
        return Math.max(0, If)
      }
      heldAmount(ff) {
        var tf;
        let If = null !== (tf = this.held.get(ff)) && void 0 !== tf ? tf : 0;
        for (const bf of this.pending) bf.put && bf.item === ff && (If -= bf.amount);
        return Math.max(0, If)
      }
      heldItems() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((tf => tf === ff || this.heldAmount(tf) > 0))
      }
      items() {
        return this.order.filter((ff => this.amount(ff) > 0))
      }
      recent() {
        return this.recents.filter((ff => this.amount(ff) > 0))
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
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      changed() {
        this.version++;
        for (const ff of this.listeners) ff()
      }
    }
    var jo = If(43320);
    const Ro = {
      isBlock: ff => void 0 !== Qf.i[ff],
      harvestType: ff => {
        var tf;
        return null === (tf = Qf.i[ff]) || void 0 === tf ? void 0 : tf.harvestType
      },
      harvestLevel: ff => {
        var tf;
        return null === (tf = Qf.i[ff]) || void 0 === tf ? void 0 : tf.harvestLevel
      },
      dropsNothing: ff => {
        var tf;
        return null === (null === (tf = Qf.i[ff]) || void 0 === tf ? void 0 : tf.drops)
      },
      displayName: ff => {
        var tf;
        return null === (tf = An.l[ff]) || void 0 === tf ? void 0 : tf.displayName
      },
      description: ff => {
        var tf;
        return null === (tf = An.l[ff]) || void 0 === tf ? void 0 : tf.description
      },
      harvests: ff => {
        var tf;
        return null === (tf = An.l[ff]) || void 0 === tf ? void 0 : tf.harvests
      },
      level: ff => {
        var tf;
        return null === (tf = An.l[ff]) || void 0 === tf ? void 0 : tf.level
      }
    };

    function Po(ff, tf, If) {
      return function(ff, tf, If, bf) {
        var ef, Lf;
        const nf = tf.split("|")[0],
          Ef = ff.isBlock(tf) ? tf : ff.isBlock(nf) ? nf : null;
        if (null === Ef || "rock" !== ff.harvestType(Ef) || ff.dropsNothing(Ef) && !Qb.has(nf)) return null;
        const af = If && "rock" === ff.harvests(If) ? null !== (ef = ff.level(If)) && void 0 !== ef ? ef : 0 : null,
          df = null !== (Lf = null !== bf && void 0 !== bf ? bf : ff.harvestLevel(Ef)) && void 0 !== Lf ? Lf : 0;
        return (null !== af ? df <= af : 0 === ff.harvestLevel(Ef)) ? null : Ub(ff, df)
      }(Ro, ff, tf, If)
    }

    function yo(ff, tf) {
      return function(ff, tf, If) {
        if (tf === wb[0]) return [(0, Zf.ud)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, Zf.z.whiteUiText)];
        const bf = If.split("|")[0],
          ef = ff.isBlock(bf) ? ff.displayName(bf) : void 0,
          Lf = "string" === typeof ef ? ef : ef && "translationKey" in ef ? `$t(${ef.translationKey})` : bf;
        return [(0, Zf.ud)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Lf
          }
        }, Zf.z.whiteUiText), (0, Zf.ud)({
          translationKey: `item:${(0,Zf.Md)(tf)}`
        }, Zf.z.yellowUiText)]
      }(Ro, ff, tf)
    }
    const mo = "buildAFactory2Game:";
    const ho = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function vo(ff) {
      return ff.endsWith(" Ore")
    }
    const No = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      Go = [],
      Zo = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: No,
        plan: null,
        atomic: Go
      },
      xo = "buildAFactory2Game:",
      io = new Set(["Splitter", "Sorting Gate"]),
      Mo = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class Wo {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = ff, this.planAt = tf, this.tierOf = If, this.Rc = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Zo, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(ff, tf, If) {
        var bf, ef, Lf;
        let nf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Ef = null !== (bf = null === (ef = ff.Tm(tf)) || void 0 === ef ? void 0 : ef.name) && void 0 !== bf ? bf : null,
          af = ff.isPlayerCrouching(tf),
          df = 0 === If ? null : this.resolve(ff, If),
          sf = null !== df && null !== nf && io.has(df.rootName) && function(ff, tf) {
            return Mo.some((If => {
              let [bf, ef] = If;
              const Lf = ff.getBlockId(tf[0] + bf, tf[1], tf[2] + ef);
              return 0 !== Lf && "Express Belt" === ff.getMetaInfo(Lf).rootName
            }))
          }(ff, nf),
          Df = this.updatePlan(0 === If ? null : nf),
          zf = this.tierOf(),
          uf = null === nf ? null : (0, jo.h)(If),
          Xf = null !== uf && null !== nf && (0, jo.k)(function(ff) {
            return (tf, If, bf) => ff.getBlockId(tf, If, bf)
          }(ff), nf[0], nf[1], nf[2], uf),
          of = this.readAfloat(ff, If, nf);
        if (If === this.Rc && Xf === this.missesMaker && of === this.afloat && Ef === this.held && af === this.crouching && sf === this.express && zf === this.tier && !Df && (!this.targetsLive || !this.liveMoved(nf))) return;
        this.Rc = If, this.missesMaker = Xf, this.afloat = of, this.held = Ef, this.crouching = af, this.express = sf;
        const Cf = sf && df ? function(ff) {
          if (null === ff.info) return null;
          return ff.express ??= {
            ...ff.info,
            detail: `${xo}lookKeepsUpExpress`,
            detailItem: null
          }, ff.express
        }(df) : null !== df && Xf && null !== uf ? this.besideMaker(df, If, uf) : null !== df && of ? this.hanging(df) : null !== (Lf = null === df || void 0 === df ? void 0 : df.info) && void 0 !== Lf ? Lf : null;
        this.tier = zf;
        const wf = df && Cf ? function(ff, tf) {
          var If, bf;
          const ef = Qf.i[ff];
          if (!ff.endsWith(" Ore") || "rock" !== (null === ef || void 0 === ef ? void 0 : ef.harvestType) || 0 === ef.harvestLevel) return null;
          const Lf = null !== (If = ef.harvestLevel) && void 0 !== If ? If : 0,
            nf = tf ? An.l[tf] : void 0;
          if ("rock" === (null === nf || void 0 === nf ? void 0 : nf.harvests) && (null !== (bf = nf.level) && void 0 !== bf ? bf : 0) >= Lf) return null;
          const Ef = (af = Lf, Ub(Ro, af));
          var af;
          if (null === Ef) return null;
          const df = (0, Ge.b)(Ef),
            sf = /^[AEIOU]/.test(Ef) ? "An" : "";
          if ("rock" === (null === nf || void 0 === nf ? void 0 : nf.harvests) && tf) return {
            key: `${xo}lookToolTooWeak${sf}`,
            held: (0, Ge.b)(tf),
            needed: df
          };
          return {
            key: Ef === wb[0] ? `${xo}lookNeedAnyPickaxe` : `${xo}lookNeedPickaxe${sf}`,
            held: null,
            needed: df
          }
        }(df.rootName, Ef) : null;
        this.targetsLive = !0 === (null === df || void 0 === df ? void 0 : df.live) && null !== nf;
        let Uf = null;
        this.targetsLive && df && nf && this.live && (this.livePos[0] = nf[0], this.livePos[1] = nf[1], this.livePos[2] = nf[2], this.liveVersion = this.live.version(), Uf = this.live.line(df.rootName, nf));
        const Jf = null === Cf ? No : function(ff, tf, If) {
            const bf = function(ff, tf, If) {
              const bf = KI(ff);
              if (null === bf) return null;
              const ef = `${mo}lookPortMode_${bf}`,
                Lf = Sb(tf);
              if (Lf && If) return {
                mode: null,
                detail: ef,
                next: `${mo}lookWrenchPickUp`,
                nextState: null
              };
              const nf = lI(ff),
                Ef = null === nf ? null : KI(nf);
              return null === Ef ? {
                mode: null,
                detail: ef,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: ef,
                next: Lf ? `${mo}lookWrenchNext` : `${mo}lookPortWrench`,
                nextState: `${mo}lookPortState_${Ef}`
              }
            }(ff, tf, If);
            if (null !== bf) return bf;
            const ef = Mb(ff, tf, If);
            return null === ef.mode && null === ef.next ? No : ef
          }(ff.blockIdToBlockName(If), Ef, af),
          rf = this.plan,
          Tf = df && Cf ? this.rowsOf(df.rootName, zf) : Go,
          Of = this.snapshot;
        if (!(null === Cf ? !Of.visible : Of.visible && Cf === Of.info && (kf = wf, Kf = Of.tool, kf === Kf || null !== kf && null !== Kf && kf.key === Kf.key && kf.held === Kf.held && kf.needed === Kf.needed) && function(ff, tf) {
            return ff === tf || null !== ff && null !== tf && ff.key === tf.key && JSON.stringify([ff.params, ff.keys]) === JSON.stringify([tf.params, tf.keys])
          }(Uf, Of.live) && function(ff, tf) {
            return ff.mode === tf.mode && ff.detail === tf.detail && ff.next === tf.next && ff.nextState === tf.nextState
          }(Jf, Of.wrench) && Ou(rf, Of.plan) && Tf === Of.atomic)) {
          var kf, Kf;
          this.snapshot = null === Cf ? {
            ...Of,
            visible: !1
          } : {
            info: Cf,
            visible: !0,
            tool: wf,
            live: Uf,
            wrench: Jf,
            plan: rf,
            atomic: Tf
          };
          for (const ff of this.listeners) ff()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Zo, this.Rc = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(ff, tf, If) {
        if (null === If || 0 === tf || !Ef() || !vo(this.resolve(ff, tf).rootName)) return !1;
        const bf = `${If[0]},${If[1]},${If[2]},${tf}`,
          ef = performance.now();
        return bf === this.afloatKey && ef - this.afloatAt < qo ? this.afloat : (this.afloatKey = bf, this.afloatAt = ef, function(ff, tf) {
          for (const [If, bf, ef] of ho) {
            const Lf = tf(ff[0] + If, ff[1] + bf, ff[2] + ef);
            if (void 0 === Lf || null !== Lf && !vo(Lf)) return !1
          }
          return !0
        }(If, ((tf, If, bf) => function(ff, tf, If, bf) {
          if (!ff.isBlockInLoadedChunk(tf, If, bf)) return;
          const ef = ff.getBlockId(tf, If, bf);
          return 0 === ef ? null : ff.getMetaInfo(ef).rootName
        }(ff, tf, If, bf))))
      }
      liveMoved(ff) {
        var tf;
        const {
          livePos: If
        } = this;
        return null === ff || ff[0] !== If[0] || ff[1] !== If[1] || ff[2] !== If[2] || (null === (tf = this.live) || void 0 === tf ? void 0 : tf.version()) !== this.liveVersion
      }
      updatePlan(ff) {
        const tf = null === ff ? "" : ff.join(","),
          If = performance.now();
        if (tf === this.planPos && If - this.planMs < 250) return !1;
        this.planPos = tf, this.planMs = If;
        const bf = null === ff ? null : this.planAt([ff[0], ff[1], ff[2]]),
          ef = !Ou(bf, this.plan);
        return this.plan = bf, ef
      }
      besideMaker(ff, tf, If) {
        let {
          info: bf
        } = ff;
        if (null === bf) return null;
        let ef = this.besideMakerById.get(tf);
        if (void 0 === ef) {
          const ff = "cryo" === If ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          ef = {
            ...bf,
            detail: `${xo}${ff}`,
            detailItem: null
          }, this.besideMakerById.set(tf, ef)
        }
        return ef
      }
      hanging(ff) {
        let {
          info: tf,
          rootName: If
        } = ff;
        if (null === tf) return null;
        let bf = this.afloatByRoot.get(If);
        return void 0 === bf && (bf = {
          ...tf,
          detail: `${xo}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(If, bf)), bf
      }
      rowsOf(ff, tf) {
        if (null === tf) return Go;
        const If = `${ff}|${tf}`;
        let bf = this.rowsByKey.get(If);
        if (void 0 === bf) {
          const ef = function(ff, tf) {
            var If;
            if (!(ff in lt)) return [];
            const bf = null !== (If = Bt[ff]) && void 0 !== If ? If : [],
              ef = new Map;
            for (const nf of kL(ff, tf))
              if ((bf.includes(nf) || OL(nf.output) && rL(nf.output) > Lt(ff)) && rL(nf.output) <= tf) {
                var Lf;
                const ff = null !== (Lf = ef.get(nf.output)) && void 0 !== Lf ? Lf : [];
                ff.push(nf.input), ef.set(nf.output, ff)
              } return lL([...ef], (ff => {
              let [tf] = ff;
              return -rL(tf)
            })).map((ff => {
              let [tf, If] = ff;
              return {
                output: tf,
                inputs: If
              }
            }))
          }(ff, tf);
          bf = ef.length > 0 ? ef : Go, this.rowsByKey.set(If, bf)
        }
        return bf
      }
      resolve(ff, tf) {
        const {
          rootId: If,
          rootName: bf
        } = ff.getMetaInfo(tf), ef = (0, EI.n)(bf) ? tf : If;
        let Lf = this.byRootId.get(ef);
        const nf = Ef();
        if (void 0 === Lf || Lf.nuclear !== nf) {
          var af;
          const If = function(ff) {
            return lb(Ro, ff, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff)
          }(bf, ff.blockIdToBlockName(tf));
          Lf = {
            info: If,
            rootName: bf,
            live: null !== If && !0 === (null === (af = this.live) || void 0 === af ? void 0 : af.handles(bf)),
            nuclear: nf
          }, this.byRootId.set(ef, Lf)
        }
        return Lf
      }
    }
    const qo = 500;
    var go = If(37571);
    const po = (0, bf.memo)((function(ff) {
        var tf, If;
        let {
          store: ef
        } = ff;
        const {
          t: Lf
        } = (0, ue.B)(), [nf, Ef] = (0, bf.useState)(null), {
          top: af
        } = (0, go.G)(nf), [df, sf] = (0, bf.useState)((() => ef.get()));
        (0, bf.useEffect)((() => (sf(ef.get()), ef.subscribe((() => {
          sf(ef.get())
        })))), [ef]);
        const Df = null !== df.info;
        (0, bf.useEffect)((() => {
          if (null === af || !Df) return;
          const ff = document.documentElement;
          return ff.style.setProperty("--baf2-look-target-top", `${af}px`), () => {
            ff.style.removeProperty("--baf2-look-target-top")
          }
        }), [af, Df]);
        const {
          openInGameMenuName: zf,
          openEverythingMenuName: uf,
          isTouchScreen: Xf
        } = (0, Ee.m)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: of,
          tool: Cf,
          live: wf,
          wrench: Uf,
          atomic: Jf
        } = df, rf = df.visible && null === zf && null === uf;
        if (null === of) return null;
        const Tf = null !== Uf.detail ? Lf(Uf.detail) : null !== (tf = df.plan) && void 0 !== tf && tf.ctrl ? Lf("buildAFactory2Game:lookPlanCtrl") : null !== of.detail ? Lf(of.detail, null === of.detailItem ? void 0 : {
          item: Lf(of.detailItem)
        }) : null;
        return (0, aL.jsxs)("div", {
          ref: Ef,
          className: ce()("Baf2LookTarget", {
            Visible: rf
          }),
          style: null === af ? void 0 : {
            top: af
          },
          "aria-hidden": !rf,
          children: [(0, aL.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: Lf(of.name)
          }), null !== df.plan && (0, aL.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Lf(df.plan.key, {
              kind: Lf(df.plan.kindKey),
              w: String(df.plan.w),
              h: String(df.plan.h),
              d: String(df.plan.d),
              count: String(df.plan.count)
            })
          }), void 0 !== (null === (If = df.plan) || void 0 === If ? void 0 : If.why) && (0, aL.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Lf(df.plan.why)
          }), null !== Uf.mode && (0, aL.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Lf(Uf.mode)
          }), null !== Cf ? (0, aL.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Lf(Cf.key, {
              item: Lf(Cf.needed),
              held: null === Cf.held ? "" : Lf(Cf.held)
            })
          }) : null !== wf ? (0, aL.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Lf(wf.key, Ra(Lf, wf))
          }) : null !== Tf && (0, aL.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Tf
          }), Jf.length > 0 && (0, aL.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Lf("buildAFactory2Game:lookAtomicRecipes", {
              list: Jf.map((ff => {
                let {
                  output: tf,
                  inputs: If
                } = ff;
                const bf = If.length > 1 ? ` ${Lf("buildAFactory2Game:recipeMore",{count:String(If.length-1)})}` : "";
                return `${Lf((0,Ge.b)(If[0]))}${bf} \u2192 ${Lf((0,Ge.b)(tf))}`
              })).join(", ")
            })
          }), null !== Uf.next && (0, aL.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Lf(Uf.next, {
              state: null === Uf.nextState ? "" : Lf(Uf.nextState),
              use: Lf(Xf ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      Fo = [],
      Ho = [
        [0, -1, 0]
      ];

    function fC(ff) {
      const tf = [ff];
      for (let If = 1; If <= 4; If++) If > 1 && tf.push(`${ff}|meta|rot${If}`), tf.push(`${ff}|meta|rot${If}|Running`);
      return tf
    }

    function tC(ff, tf) {
      return [Math.floor(ff[0] / tf), Math.floor(ff[1] / tf), Math.floor(ff[2] / tf)]
    }

    function IC(ff, tf, If) {
      return `${ff},${tf},${If}`
    }

    function bC(ff) {
      const tf = ff.split("|")[0];
      if (!II(tf)) return Fo;
      const If = lt[tf];
      if (Wt(If)) return Ho;
      const bf = HX(ff);
      return qt(If) ? [
        [-bf[0], -bf[1], -bf[2]]
      ] : se(If) ? function(ff, tf) {
        const If = ff[0] - 2 * tf[0],
          bf = ff[2] - 2 * tf[2],
          ef = [];
        for (let Lf = -1; Lf <= 1; Lf++)
          for (let tf = -1; tf <= 1; tf++) ef.push([If + Lf, ff[1], bf + tf]);
        return ef
      }([0, 0, 0], bf) : Fo
    }
    const eC = [.5, .5, .5],
      LC = [.2, .8, .3],
      nC = [.45, 1, .5];
    class EC {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(ff) {
        this.indexed = !0;
        for (const tf of Jt)
          for (const If of fC(tf)) {
            const tf = ff.blockNameToBlockId(If, !0),
              bf = bC(If);
            null !== tf && bf.length > 0 && (this.offsetsList.push(bf), this.offsetsIndexById[tf] = this.offsetsList.length)
          }
      }
      onAfterRender(ff, tf) {
        this.indexed || this.index(ff);
        const If = performance.now();
        if (If - this.lastCheckMs < 100) return;
        this.lastCheckMs = If, this.checks++;
        const bf = Wz.d.Gs,
          [ef, Lf, nf] = tC(tf, bf);
        let Ef = !1;
        const af = [];
        let df = 0;
        for (let sf = ef - 2; sf <= ef + 2; sf++)
          for (let tf = Lf - 1; tf <= Lf + 1; tf++)
            for (let ef = nf - 2; ef <= nf + 2; ef++) {
              const Lf = df++,
                nf = IC(sf, tf, ef),
                Df = ff.getChunkVersion(sf, tf, ef);
              let zf = this.chunks.get(nf);
              null !== Df ? (zf || (zf = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(nf, zf)), zf.seenAt = this.checks, zf.checkedVersion !== Df && (zf.checkedVersion = Df, Ef = !0), zf.scannedVersion !== Df && If - zf.scannedAt >= 500 && af.push({
                slot: Lf,
                entry: zf,
                origin: [sf * bf, tf * bf, ef * bf]
              })) : (Ef ||= void 0 !== zf, this.chunks.delete(nf))
            }
        this.scanDue(ff, af) && (Ef = !0);
        for (const [sf, Df] of this.chunks) Df.seenAt !== this.checks && (Ef ||= Df.machines.length > 0, this.chunks.delete(sf));
        for (const sf of this.chunks.values())
          for (const [tf, If, bf] of sf.cellChunks)(Math.abs(tf - ef) > 2 || Math.abs(If - Lf) > 1 || Math.abs(bf - nf) > 2) && this.watchCellChunk(ff, tf, If, bf) && (Ef = !0);
        for (const [sf, Df] of this.cellChunks) Df.seenAt !== this.checks && this.cellChunks.delete(sf);
        Ef && this.refresh(ff)
      }
      dispose(ff) {
        this.clearMeshes(ff), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(ff, tf) {
        const If = Math.max(tf.findIndex((ff => {
          let {
            slot: tf
          } = ff;
          return tf >= this.scanFrom
        })), 0);
        let bf = 96;
        for (let ef = 0; ef < tf.length; ef++) {
          const {
            slot: Lf,
            entry: nf,
            origin: Ef
          } = tf[(If + ef) % tf.length];
          if (bf -= this.scan(ff, nf, Ef), bf <= 0) {
            this.scanFrom = Lf + 1;
            break
          }
        }
        return tf.length > 0
      }
      scan(ff, tf, If) {
        let [bf, ef, Lf] = If;
        const nf = Wz.d.Gs,
          Ef = this.hits;
        Ef.length = 0;
        const af = ff.scanBlocks(bf, ef, Lf, bf + nf, ef + nf, Lf + nf, this.offsetsIndexById, Ef),
          df = [];
        for (let sf = 0; sf < Ef.length; sf += 4) df.push({
          pos: [Ef[sf], Ef[sf + 1], Ef[sf + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Ef[sf + 3]] - 1]
        });
        return tf.machines = df, tf.cellChunks = function(ff, tf) {
          const If = new Set,
            bf = [];
          for (const {
              pos: ef,
              offsets: Lf
            }
            of ff)
            for (const [ff, nf, Ef] of Lf) {
              const Lf = tC([ef[0] + ff, ef[1] + nf, ef[2] + Ef], tf),
                af = IC(...Lf);
              If.has(af) || (If.add(af), bf.push(Lf))
            }
          return bf
        }(df, nf), tf.scannedVersion = tf.checkedVersion, tf.scannedAt = performance.now(), Math.max(af, 1)
      }
      watchCellChunk(ff, tf, If, bf) {
        const ef = IC(tf, If, bf),
          Lf = ff.getChunkVersion(tf, If, bf),
          nf = this.cellChunks.get(ef);
        return null === Lf ? this.cellChunks.delete(ef) : (null === nf || void 0 === nf ? void 0 : nf.version) === Lf ? (nf.seenAt = this.checks, !1) : (this.cellChunks.set(ef, {
          version: Lf,
          seenAt: this.checks
        }), !0)
      }
      refresh(ff) {
        const tf = function(ff, tf) {
            const If = new Set,
              bf = [];
            for (const {
                pos: ef,
                offsets: Lf
              }
              of ff)
              for (const [ff, nf, Ef] of Lf) {
                const Lf = ef[0] + ff,
                  af = ef[1] + nf,
                  df = ef[2] + Ef,
                  sf = `${Lf},${af},${df}`;
                If.has(sf) || (If.add(sf), tf(Lf, af, df) && bf.push([Lf, af, df]))
              }
            return bf
          }([...this.chunks.values()].flatMap((ff => ff.machines)), ((tf, If, bf) => ff.isBlockInLoadedChunk(tf, If, bf) && 0 === ff.getBlockId(tf, If, bf))),
          If = tf.join(";");
        If !== this.shownKey && (this.shownKey = If, this.clearMeshes(ff), tf.length > 0 && (this.meshes = [this.build(ff, tf, !1), this.build(ff, tf, !0)]))
      }
      build(ff, tf, If) {
        const bf = tf[0],
          ef = [],
          Lf = [];
        for (const [nf, Ef, af] of tf)(0, qz.f)(ef, Lf, [nf - bf[0] + .5, Ef - bf[1] + .5, af - bf[2] + .5], eC, If);
        return ff.createGameMesh({
          positions: ef,
          indices: Lf
        }, {
          rgb: If ? nC : LC,
          alpha: .4
        }, bf)
      }
      clearMeshes(ff) {
        for (const tf of this.meshes) ff.disposeGameMesh(tf);
        this.meshes = []
      }
    }
    const aC = 1 / .6,
      dC = 200,
      cC = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      sC = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      DC = 2 * Math.PI / 3;
    class zC {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cC;
        this.style = ff, this.particles = null, this.points = new Float32Array(800), this.budget = dC, this.lastMs = 0
      }
      static blade() {
        return new zC(sC)
      }
      DD(ff, tf) {
        const If = Math.min(tf.arcStruck, tf.arcPoints.length);
        this.draw(ff, [tf.arcFrom, ...tf.arcPoints], tf.arcPoints.slice(0, If))
      }
      onBlade(ff, tf) {
        const [If, bf, ef] = tf.bladeCentre, [Lf, nf] = tf.bladeFacing, Ef = If - 1.5 * Lf, af = ef - 1.5 * nf, df = Math.atan2(nf, Lf), sf = [];
        for (let Df = 0; Df <= 8; Df++) {
          const ff = df - DC / 2 + DC * Df / 8;
          sf.push([Ef + 2.5 * Math.cos(ff), bf, af + 2.5 * Math.sin(ff)])
        }
        this.draw(ff, sf, tf.bladeStruck)
      }
      dispose() {
        var ff;
        null === (ff = this.particles) || void 0 === ff || ff.stop(), this.particles = null
      }
      draw(ff, tf, If) {
        if (!ff.particlesEnabled() || tf.length < 2) return;
        const bf = performance.now();
        this.budget = Math.min(dC, this.budget + (bf - this.lastMs) / 1e3 * dC), this.lastMs = bf;
        const ef = [];
        let Lf = 0,
          nf = tf[0];
        for (const wf of tf.slice(1)) {
          const ff = Math.min(48, Math.round(Math.hypot(wf[0] - nf[0], wf[1] - nf[1], wf[2] - nf[2]) * this.style.perBlock));
          ef.push([nf, wf, ff]), Lf += ff, nf = wf
        }
        const Ef = If.length;
        Lf += 10 * Ef;
        const af = Lf > this.budget ? this.budget / Lf : 1;
        if (0 === Lf || af * Lf < 1) return;
        const df = tf[0],
          [sf, Df, zf] = df,
          uf = this.points;
        let Xf = 0;
        const of = (ff, tf, If, bf) => {
          const ef = 4 * Xf;
          uf[ef] = ff - sf, uf[ef + 1] = tf - Df, uf[ef + 2] = If - zf, uf[ef + 3] = bf, Xf++
        };
        ef.forEach(((ff, tf) => {
          let [If, bf, ef] = ff;
          const Lf = Math.min(Math.floor(ef * af), dC - Xf),
            nf = Math.hypot(bf[0] - If[0], bf[1] - If[1], bf[2] - If[2]),
            Ef = 0 === tf && nf > 0 ? Math.min(.5, .1 * nf) / nf : 0;
          for (let af = 0; af < Lf; af++) {
            const ff = Ef + (af + .5) / Lf * (1 - Ef);
            of(If[0] + (bf[0] - If[0]) * ff, If[1] + (bf[1] - If[1]) * ff, If[2] + (bf[2] - If[2]) * ff, .15)
          }
        }));
        const Cf = Math.floor(10 * af);
        for (let wf = 0; wf < Ef; wf++) {
          const [ff, tf, bf] = If[wf];
          for (let If = 0; If < Cf && Xf < dC; If++) of(ff, tf, bf, 2.5)
        }
        this.budget -= Xf, this.particles ??= ff.createParticles(function(ff) {
          const [tf, If] = ff.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: ff.life[0] / aC,
            maxLifeTime: ff.life[1] / aC,
            minSize: ff.size[0],
            maxSize: ff.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [tf[0], tf[1], tf[2], 1],
              maxColor: [If[0], If[1], If[2], 1]
            }, {
              timeFraction: 1,
              minColor: [tf[0], tf[1], tf[2], 0],
              maxColor: [If[0], If[1], If[2], 0]
            }],
            blendMode: XE.f.Add
          }
        }(this.style), {
          pos: df
        }), this.particles.emitPoints(df, uf, Xf)
      }
    }
    const uC = new Set(["Sky Spring"]);

    function XC(ff, tf, If) {
      const bf = ff.split("|")[0];
      return "Air" !== tf || If || ! function(ff) {
        const tf = ff.split("|")[0];
        return void 0 !== Ht[tf] || uC.has(tf)
      }(bf) ? null : ff
    }
    class oC {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(ff) {
        const tf = ff - this.lastTapAt >= 300;
        return this.lastTapAt = ff, tf
      }
    }
    class CC {
      constructor() {
        this.presses = new oC, this.predicted = null
      }
      tap(ff, tf) {
        const If = this.presses.isNewPress(tf);
        return If && (this.predicted = {
          station: ff,
          at: tf
        }), If
      }
      consumeServerOpen(ff, tf) {
        const If = this.predicted;
        return !(null === If || If.station !== ff || tf - If.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class wC {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(ff, tf) {
        return ff && (this.thrustAt = tf), tf - this.thrustAt < 200
      }
    }
    const UC = [.1, .05, .1],
      JC = {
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
        blendMode: XE.f.OneOne
      };
    class rC {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new wC, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      DD(ff, tf) {
        for (const [If, bf] of tf.baf2JetFlames) ff.isLocalPlayer(If) || (bf ? this.lit.add(If) : this.lit.delete(If))
      }
      onAfterRender(ff, tf) {
        const If = performance.now(),
          bf = this.hold.lit(this.selfThrusting(ff, tf), If);
        for (const [ef, Lf] of this.flames)(ef === tf ? bf : this.lit.has(ef)) || this.setEmitting(Lf, !1), ef === tf || ff.getPositionView(ef) ? !Lf.emitting && If - Lf.offAt >= 1300 && (Lf.particles.stop(), this.flames.delete(ef)) : (Lf.particles.dispose(), this.flames.delete(ef), this.lit.delete(ef));
        bf && this.draw(ff, tf, tf);
        for (const ef of this.lit) this.draw(ff, tf, ef)
      }
      dispose() {
        for (const ff of this.flames.values()) ff.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(ff, tf) {
        var If;
        const bf = ff.getLocalPlayerMovement();
        return !!bf && (null !== (ef = {
          option: null !== (If = ff.getClientOption(tf, "jumpHoldThrust")) && void 0 !== If ? If : null,
          jumping: bf.jumpHeld,
          onGround: bf.onGround,
          alive: ff.isAlive(tf)
        }).option && ef.option.maxUpSpeed >= 0 && ef.jumping && !ef.onGround && ef.alive);
        var ef
      }
      draw(ff, tf, If) {
        var bf, ef;
        const Lf = this.pos;
        if (!ff.readDrawnPosition(If, Lf)) return;
        const nf = ff.readDrawnPosition(tf, this.camera) ? this.camera : Lf;
        if (!((Lf[0] - nf[0]) ** 2 + (Lf[1] - nf[1]) ** 2 + (Lf[2] - nf[2]) ** 2 < 1600) || !ff.particlesEnabled()) {
          const ff = this.flames.get(If);
          return void(ff && this.setEmitting(ff, !1))
        }
        const Ef = null !== (bf = this.flames.get(If)) && void 0 !== bf ? bf : this.create(ff, If, Lf),
          af = null !== (ef = ff.getDrawnHeading(If)) && void 0 !== ef ? ef : 0,
          df = this.at;
        df[0] = Lf[0] - .35 * Math.sin(af), df[1] = Lf[1] + 1.05, df[2] = Lf[2] - .35 * Math.cos(af), Ef.particles.moveTo(df), this.setEmitting(Ef, !0)
      }
      setEmitting(ff, tf) {
        ff.emitting !== tf && (ff.emitting = tf, tf || (ff.offAt = performance.now()), ff.particles.setEmitRate(tf ? 60 : 0))
      }
      create(ff, tf, If) {
        const bf = {
          particles: ff.createParticles(JC, {
            pos: If,
            half: UC
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(tf, bf), bf
      }
    }

    function TC(ff) {
      return "Reactor Frame" === gI("reactor", ff)
    }

    function OC(ff) {
      return AI("reactor", ff) && !TC(ff) && (ff.startsWith("Reactor Glass") || ff.startsWith("Reactor Port"))
    }
    const kC = "baf2Goal";
    class KC {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Je.f.subscribe("setDirectionArrow", (ff => {
          let {
            id: tf,
            position: If
          } = ff;
          tf === kC && (this.goal = If, this.checkedAt = -1 / 0)
        })), Je.f.subscribe("clearDirectionArrow", (ff => {
          let {
            id: tf
          } = ff;
          null !== tf && tf !== kC || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const ff of this.subs) Je.f.unsubscribe(ff)
      }
      sideOf(ff, tf, If, bf) {
        const ef = this.goal;
        if (!ef) return 0;
        If - this.checkedAt > 1e3 && (this.checkedAt = If, this.open = function(ff, tf) {
          const [If, bf, ef] = ff.map(Math.floor);
          if (!OC(tf(If, bf, ef))) return null;
          for (const [Lf, nf] of [
              [1, 0],
              [0, 1]
            ]) {
            const ff = tf(If + Lf, bf, ef + nf),
              Ef = tf(If - Lf, bf, ef - nf);
            if (TC(Ef) && OC(ff)) return [Lf, 0, nf];
            if (TC(ff) && OC(Ef)) return [0 - Lf, 0, 0 - nf]
          }
          return null
        }(ef, ((tf, If, bf) => ff.blockIdToBlockName(ff.getBlockId(tf, If, bf)))));
        const Lf = this.open;
        if (!Lf) return 0;
        const nf = bf(ef);
        if (Math.abs(nf.x - tf.x) > .05 || Math.abs(nf.y - tf.y) > .05) return 0;
        const Ef = bf([ef[0] + Lf[0], ef[1], ef[2] + Lf[2]]).x - nf.x;
        return Math.abs(Ef) < .3 ? 0 : Ef > 0 ? 1 : -1
      }
    }
    class lC {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new KC, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.Cz = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.Iw = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((ff => {
          for (const tf of ff) tf.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(tf.target, tf.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.Cz || this.clear()
        }, window.addEventListener("resize", this.Iw)
      }
      onAfterRender(ff, tf) {
        var If;
        this.api = ff, this.project = null !== (If = null === tf || void 0 === tf ? void 0 : tf.projectWorldPosToScreenPos) && void 0 !== If ? If : null, this.queued || this.Cz || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.Cz = !0;
        for (const ff of this.moved.keys()) ff.style.transform = "";
        this.moved.clear();
        for (const ff of this.sideLabels.keys()) ff.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.Iw)
      }
      clear() {
        for (const Lf of this.moved.keys()) Lf.isConnected || this.moved.delete(Lf);
        for (const Lf of this.sideLabels.keys()) Lf.isConnected || this.sideLabels.delete(Lf);
        if (0 === this.arrows.length) return;
        const ff = performance.now(),
          tf = ff - this.refreshedAt > 1e3;
        tf && (this.refreshedAt = ff, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const If = this.trackerBox(),
          bf = this.barsBox(),
          ef = this.toastBox(tf);
        (If || bf || ef) && tf && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Lf = 0; Lf < this.arrows.length; Lf++) {
          const tf = this.arrows[Lf];
          this.labelOffsets.set(tf, this.runLabelAside(tf, ff));
          const nf = (If ? this.shiftLeftOf(tf, If) : 0) || this.shiftOnScreen(tf),
            Ef = Math.min(bf ? this.liftAbove(tf, bf, nf) : 0, ef ? this.liftAbove(tf, ef, nf) : 0),
            af = this.moved.get(tf);
          if (0 !== nf || 0 !== Ef) {
            const ff = 0 === Ef ? `translateX(${nf}px)` : `translate(${nf}px, ${Ef}px)`;
            af !== ff && (tf.style.transform = ff, this.moved.set(tf, ff))
          } else void 0 !== af && (tf.style.transform = "", this.moved.delete(tf))
        }
      }
      trackerBox() {
        var ff, tf;
        const If = null !== (ff = this.tracker) && void 0 !== ff && ff.isConnected ? this.tracker : null !== (tf = this.trackers[0]) && void 0 !== tf ? tf : null;
        if (If !== this.tracker && this.watch(If), this.boxStale && If) {
          var bf, ef, Lf;
          this.boxStale = !1;
          const ff = If.closest(".NoRoom") ? null : If.getBoundingClientRect(),
            tf = ff && ff.width > 0 ? null === (bf = this.hud) || void 0 === bf ? void 0 : bf.getBoundingClientRect() : void 0,
            nf = ff && tf ? Math.max(ff.top, tf.top) : null !== (ef = null === ff || void 0 === ff ? void 0 : ff.top) && void 0 !== ef ? ef : 0,
            Ef = ff && tf ? Math.min(ff.bottom, tf.bottom) : null !== (Lf = null === ff || void 0 === ff ? void 0 : ff.bottom) && void 0 !== Lf ? Lf : 0;
          this.box = ff && ff.width > 0 && Ef > nf ? {
            left: ff.left,
            top: nf,
            right: ff.right,
            bottom: Ef
          } : null
        }
        return If ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var ff;
          this.barsStale = !1;
          const tf = null === (ff = this.statBars[0]) || void 0 === ff ? void 0 : ff.getBoundingClientRect();
          this.bars = tf && tf.width > 0 && tf.height > 0 ? {
            left: tf.left,
            top: tf.top,
            right: tf.right,
            bottom: tf.bottom
          } : null
        }
        return this.bars
      }
      toastBox(ff) {
        var tf;
        const If = null !== (tf = this.toasts[0]) && void 0 !== tf ? tf : null;
        if (If !== this.toastEl || ff && If) {
          this.toastEl = If;
          const ff = null === If || void 0 === If ? void 0 : If.getBoundingClientRect();
          this.toast = ff && ff.width > 0 && ff.height > 0 ? {
            left: ff.left,
            top: ff.top,
            right: ff.right,
            bottom: ff.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(ff, tf, If) {
        var bf;
        const ef = this.anchorOf(ff);
        if (!ef) return 0;
        const Lf = ef.x + If + (null !== (bf = this.labelOffsets.get(ff)) && void 0 !== bf ? bf : 0),
          {
            halfWidth: nf,
            labelled: Ef
          } = this.extentOf(ff),
          af = ef.y + this.em * (Ef ? 6.2 : 3);
        return af < tf.top - 6 || Lf + nf < tf.left - 6 || Lf - nf > tf.right + 6 ? 0 : tf.top - 6 - af
      }
      watch(ff) {
        var tf, If;
        this.tracker && this.sizes.unobserve(this.tracker), null === (tf = this.hud) || void 0 === tf || tf.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ff, this.hud = null !== (If = null === ff || void 0 === ff ? void 0 : ff.closest(".Baf2QuestHud")) && void 0 !== If ? If : null, this.box = null, this.boxStale = !0, ff && this.sizes.observe(ff), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(ff, tf) {
        var If;
        const bf = this.anchorOf(ff);
        if (!bf) return 0;
        const {
          y: ef
        } = bf, Lf = bf.x + (null !== (If = this.labelOffsets.get(ff)) && void 0 !== If ? If : 0), nf = this.em, {
          halfWidth: Ef,
          labelled: af
        } = this.extentOf(ff), df = ef - nf, sf = Lf + Ef;
        return ef + nf * (af ? 6.2 : 3) < tf.top || df > tf.bottom || sf < tf.left - 6 || Lf - Ef > tf.right ? 0 : Math.max(tf.left - 6 - sf, 6 - (Lf - Ef))
      }
      shiftOnScreen(ff) {
        var tf;
        const If = this.anchorOf(ff);
        if (!If) return 0;
        const {
          halfWidth: bf
        } = this.extentOf(ff), ef = If.x + (null !== (tf = this.labelOffsets.get(ff)) && void 0 !== tf ? tf : 0), Lf = ef + bf - (this.innerWidth - 6);
        return Lf > 0 ? -Lf : Math.max(0, 6 - (ef - bf))
      }
      runLabelAside(ff, tf) {
        var If;
        let bf = null;
        for (let nf = 0; nf < ff.children.length; nf++) ff.children[nf].classList.contains("DirectionArrowLabel") && (bf = ff.children[nf]);
        if (!bf) return 0;
        const ef = ff.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ff) : null,
          Lf = (ef && this.api ? this.side.sideOf(this.api, {
            x: ef.x / this.innerWidth * 100,
            y: ef.y / this.innerHeight * 100
          }, tf, this.project) : 0) * this.halfWidthOf(bf);
        return Lf !== (null !== (If = this.sideLabels.get(bf)) && void 0 !== If ? If : 0) && (bf.style.transform = 0 === Lf ? "" : `translateX(-50%) translateX(${Lf}px)`, 0 === Lf ? this.sideLabels.delete(bf) : this.sideLabels.set(bf, Lf)), Lf
      }
      extentOf(ff) {
        let tf = this.em,
          If = !1;
        for (let bf = 0; bf < ff.children.length; bf++) {
          const ef = ff.children[bf],
            Lf = ef.classList.contains("DirectionArrowLabel");
          If ||= Lf, (Lf || ef.classList.contains("DirectionArrowDistance")) && (tf = Math.max(tf, this.halfWidthOf(ef)))
        }
        return {
          halfWidth: tf,
          labelled: If
        }
      }
      halfWidthOf(ff) {
        let tf = this.halfWidths.get(ff);
        return void 0 === tf && (tf = ff.offsetWidth / 2, this.halfWidths.set(ff, tf), this.sizes.observe(ff), this.labels.add(ff)), tf
      }
      forgetGoneLabels() {
        for (const ff of this.labels) ff.isConnected || (this.sizes.unobserve(ff), this.halfWidths.delete(ff), this.labels.delete(ff))
      }
      anchorOf(ff) {
        const tf = ff.style.translate,
          If = this.anchors.get(ff);
        if (If && If.translate === tf && If.innerWidth === this.innerWidth && If.innerHeight === this.innerHeight) return If;
        const bf = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(tf);
        if (!bf) return null;
        const ef = {
          translate: tf,
          x: parseFloat(bf[1]) / 100 * this.innerWidth,
          y: parseFloat(bf[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(ff, ef), ef
      }
    }
    const BC = "Baf2ArrowText";

    function QC(ff, tf) {
      const If = ff.rows.find((ff => ff.current));
      return Af(ff.tutorial) && null !== If && void 0 !== If && If.item && Se(If) && lf(If.item).includes(tf) ? If.item : null
    }
    const YC = new class {
      constructor(ff) {
        this.select = ff, this.picks = new Map
      }
      open(ff, tf, If) {
        const bf = QC(tf, ff);
        null !== bf && this.wz(ff, bf, If)
      }
      follow(ff, tf) {
        if (Ef())
          for (const [If, {
              item: bf,
              had: ef
            }] of this.picks) {
            const Lf = QC(ff, If);
            Lf !== bf && (null !== Lf && tf(bf) > ef ? this.wz(If, Lf, tf) : this.picks.delete(If))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      wz(ff, tf, If) {
        this.picks.set(ff, {
          item: tf,
          had: If(tf)
        }), this.select(ff, tf)
      }
    }(re.n);

    function AC(ff) {
      return tf => {
        let If = 0;
        for (const bf of ff.getInventoryItems())(null === bf || void 0 === bf ? void 0 : bf.name) === tf && (If += null === bf.amount ? 1 : Math.max(bf.amount, 0));
        return If
      }
    }

    function SC(ff, tf, If, bf) {
      ff.getClientOption(tf, "canCraft") && "inventory" !== Ee.c.get("openInGameMenuName") && (YC.open(If, bf.get(), AC(ff)), Je.f.Os("toggleMenu", `inventory|${If}`))
    }
    let VC = null,
      jC = !1;

    function RC(ff) {
      const tf = (0, EL.d)();
      ff === VC && tf === jC || (VC = ff, jC = tf, (0, re.p)(function(ff, tf) {
        const If = new Map;
        for (let bf = ff + 1; bf <= ef.length; bf++) {
          const ef = BL(bf, ff, tf);
          if (ef)
            for (const tf of wf(bf).unlocks) If.set(tf, {
              ...ef,
              stepsAway: bf - ff
            })
        }
        return If
      }(ff, tf)))
    }

    function PC() {
      return (0, re.v)(lL(Object.keys(Kf), rL)), () => {
        (0, re.v)([])
      }
    }

    function yC(ff, tf, If) {
      var bf, ef;
      const Lf = ff.getTargetedBlock();
      if (!Lf || ! function(ff, tf, If) {
          if ("Chest" !== tf) return !1;
          const bf = ff.split("|")[0];
          if (!II(bf) || 0 === lt[bf].outputSlots.length) return !1;
          const ef = HX(ff);
          return If[0] === ef[0] && If[1] === ef[1] && If[2] === ef[2]
        }(If, null === (bf = ff.Tm(tf)) || void 0 === bf ? void 0 : bf.name, Lf.normal)) return !1;
      const [nf, Ef, af] = Lf.Bz, df = ff.getBlockId(nf, Ef, af);
      return 0 === df || !0 === (null === (ef = Qf.i[df]) || void 0 === ef ? void 0 : ef.canBePlacedOver)
    }
    var mC = If(40113);
    const hC = new Set(aI.e);
    class vC {
      constructor(ff) {
        this.toasts = ff, this.lastAt = -1 / 0
      }
      onAltAction(ff, tf, If) {
        const bf = ff.getTargetedBlock();
        if (!bf || function(ff) {
            const tf = ff.split("|")[0];
            return II(tf) || null !== ob(tf) || Of(tf) || aI.e.includes(tf)
          }(If) && !hC.has(If.split("|")[0])) return;
        const ef = ff.Tm(tf);
        if (!ef || !hC.has(ef.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Lf = ef.typeObj.id,
          [nf, Ef, af] = bf.Bz,
          df = ff.getBlockId(nf, Ef, af),
          sf = Qf.i[df];
        (0 === df || null !== sf && void 0 !== sf && sf.sD || null !== sf && void 0 !== sf && sf.canBePlacedOver) && ff.isSolidToPlayerBlockId(Lf) && ff.canModifyBlockAt(nf, Ef, af) && ff.Wff(nf, Ef, af, Lf) && !ff.Wff(nf, Ef, af, Lf, tf) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, Zf.ud)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, Zf.z.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class NC {
      constructor(ff) {
        this.show = ff, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(ff, tf, If) {
        var bf;
        if (!tf) return this.started = null, void this.gatedThisHold.clear();
        if (!ff) return void(this.started = null);
        const ef = `${ff.x},${ff.y},${ff.z},${ff.held}`;
        if (ef === this.started) return;
        this.started = ef;
        const Lf = Bb(ff.y) ? Po(ff.block, ff.held, ff.level) : null;
        if (null === Lf || this.gatedThisHold.has(ef)) return;
        this.gatedThisHold.add(ef);
        const nf = ff.block.split("|")[0];
        If - (null !== (bf = this.hintedAt.get(nf)) && void 0 !== bf ? bf : -1 / 0) < 5e3 || (this.hintedAt.set(nf, If), this.show({
          baf2ToastText: yo(Lf, ff.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var GC = If(36);

    function ZC(ff, tf) {
      const If = [...ff.baf2CoreBankPaused];
      for (const [ef] of ff.baf2CoreBanked) If.push(ef);
      for (const nf of ef) {
        for (const {
            item: ff
          }
          of nf.cost) If.push(ff);
        for (const ff of nf.newDeposits) If.push(ff.block);
        for (const ff of nf.unlocks) If.push(ff, Bf(ff));
        nf.reward && If.push(nf.reward);
        for (const {
            item: ff
          }
          of null !== (bf = null === (Lf = nf.charge) || void 0 === Lf ? void 0 : Lf.items) && void 0 !== bf ? bf : []) {
          var bf, Lf;
          If.push(ff)
        }
      }
      return {
        message: ff,
        itemNames: tf([...new Set(If)])
      }
    }
    const xC = "baf2MultiblockGuide";
    const iC = new Map;
    const MC = function(ff, tf, If, ef) {
      let {
        localPlayerId: Lf
      } = ef;
      const nf = new pn,
        Ef = new mD,
        df = new iD,
        sf = new ZD(df),
        Df = (ff, tf) => {
          tf ? sf.observe(ff) : sf.unobserve(ff)
        },
        zf = new GD,
        uf = new WD(Df),
        Xf = ff => uf.covers(ff),
        of = new zz;
      let Cf;
      const wf = new Xn(((ff, tf) => {
          Cf.sendMessageToServer(ff, tf)
        })),
        Uf = () => {
          wf.send("baf2QuestBookRequest", null)
        },
        rf = ff => {
          wf.send(Sf, ff)
        },
        Tf = ff => function(ff, tf, If) {
          const bf = {};
          for (const ef of If) {
            let If = iC.get(ef);
            void 0 === If && (If = ff.getItemStat(tf, ef, "displayName"), iC.set(ef, If)), bf[ef] = If
          }
          return bf
        }(Cf, Lf, ff),
        kf = new le(Uf),
        Kf = new kz((() => Ee.c.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        lf = new Lc(wf, kf, Kf),
        Bf = new Yz,
        Yf = new vC(Kf),
        Af = new NC((ff => {
          Kf.show(ff, ff.baf2ToastMs)
        })),
        jf = new hz(Df),
        Rf = new ao(jf),
        Pf = new En,
        yf = new Vo,
        mf = new jn,
        hf = new Mz({
          read: () => !1 !== GC.l.getItem(xC),
          write: ff => {
            GC.l.setItem(xC, ff)
          }
        }),
        vf = new Cu(hf),
        Nf = new Ju(hf),
        Gf = new Nu(hf, (ff => function(ff, tf) {
          const If = VE(tf.w, tf.h, tf.d),
            bf = new Uint8Array(If);
          for (let ef = 0; ef < If; ef++) {
            const If = Du(ff, xI(tf, qI(tf, ef)));
            bf[ef] = null === If ? 0 : QE(If)
          }
          return bf
        }(Cf, ff)), rf),
        Mf = new Gu(hf, rf),
        Wf = new hu,
        qf = (ff, tf) => {
          let [If, bf, ef] = ff;
          Wf.answered(tf) || Kf.show({
            baf2ToastText: [(0, Zf.ud)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: If,
                h: bf,
                d: ef
              }
            }, Zf.z.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      Gf.onSizeNotTaken(qf), Mf.onSizeNotTaken(qf);
      const gf = new Mu,
        pf = new KX(hf),
        ft = new BX,
        tt = new hX(ft),
        It = new pX,
        et = new co,
        Lt = new Jo(et),
        nt = new So(et),
        ct = et.lookSource(),
        st = new Wo({
          handles: ff => ct.handles(ff) || ff === xf,
          line: (ff, tf) => ff === xf ? function(ff, tf, If) {
            var bf;
            const ef = Hf(null === (bf = tf.at(If)) || void 0 === bf ? void 0 : bf.item);
            return null === ef ? {
              key: `${xo}lookFarmEmpty`
            } : {
              key: ff.blockIdToBlockName(ff.getBlockId(If[0], If[1], If[2])).endsWith("|Running") ? `${xo}lookFarmRunning` : `${xo}lookFarmWaiting`,
              keys: {
                mob: Ff(ef)
              }
            }
          }(Cf, jf, tf) : ct.line(ff, tf),
          version: () => ct.version() + jf.version()
        }, (ff => Tu(hf.all(), ff, (ff => Du(Cf, ff)))), (() => kf.get().tier)),
        Dt = new cX,
        zt = new EC,
        Xt = new zC,
        ot = zC.blade(),
        Ct = new rC,
        wt = new Vz,
        Ut = new lC,
        rt = new CC,
        Tt = new oC;
      let Ot = -1 / 0,
        kt = -1 / 0,
        Kt = -1 / 0;
      const Bt = () => {
          wf.send(bt, {
            baf2IslandsAction: "close"
          }), Kt = Date.now()
        },
        Qt = [];

      function Yt(ff) {
        var tf, If, bf, ef, Lf, nf, af;
        "core" === (null === (tf = Ef.get()) || void 0 === tf ? void 0 : tf.kind) && "core" !== (null === ff || void 0 === ff ? void 0 : ff.kind) && wf.send(Jf, {
          baf2CoreAction: "close"
        }), "power" === (null === (If = Ef.get()) || void 0 === If ? void 0 : If.kind) && "power" !== (null === ff || void 0 === ff ? void 0 : ff.kind) && wf.send("baf2PowerClose", null), "water" === (null === (bf = Ef.get()) || void 0 === bf ? void 0 : bf.kind) && "water" !== (null === ff || void 0 === ff ? void 0 : ff.kind) && wf.send(Et.v, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (ef = Ef.get()) || void 0 === ef ? void 0 : ef.kind) && "terminal" !== (null === ff || void 0 === ff ? void 0 : ff.kind) && wf.send(dt, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (Lf = Ef.get()) || void 0 === Lf ? void 0 : Lf.kind) && "islands" !== (null === ff || void 0 === ff ? void 0 : ff.kind) && Bt();
        const df = et.getStatus();
        "collider" === (null === (nf = Ef.get()) || void 0 === nf ? void 0 : nf.kind) && "collider" !== (null === ff || void 0 === ff ? void 0 : ff.kind) && df && wf.send(ut, {
          baf2ColAt: df.baf2ColAt,
          baf2ColAction: "close"
        });
        const sf = ff => "reactor" === ff || "battery" === ff;
        if (sf(null === (af = Ef.get()) || void 0 === af ? void 0 : af.kind) && !sf(null === ff || void 0 === ff ? void 0 : ff.kind)) {
          var Df, zf, uf;
          const ff = "reactor" === (null === (Df = Ef.get()) || void 0 === Df ? void 0 : Df.kind) ? null === (zf = Gf.get()) || void 0 === zf ? void 0 : zf.status.baf2RxAt : null === (uf = Mf.get()) || void 0 === uf ? void 0 : uf.status.baf2BatAt;
          ff && rf(Vf(ff, "close"))
        }
        "quests" === (null === ff || void 0 === ff ? void 0 : ff.kind) && Uf(), Ef.set(ff), null === ff && Bf.release()
      }

      function At() {
        (0, ne.o)(), Yt(null)
      }
      let St = new Set,
        Vt = !1;
      const jt = {
        onCreate: ff => {
          Cf = ff, Cf.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const tf of Jt) {
            const ff = lt[tf].inputSlots ? DE(nf) : dE(tf, nf, Pf, wf);
            Qt.push((0, ee.f)(tf, ff))
          }
          Qt.push((0, ne.R)((0, bf.createElement)(bf.Fragment, null, (0, bf.createElement)(pD, {
            controller: uf
          }), (0, bf.createElement)(Gz, {
            store: jf
          }), (0, bf.createElement)(po, {
            store: st
          }), (0, bf.createElement)(Tz, {
            store: kf
          }), (0, bf.createElement)(Bz, {
            store: Kf
          }), (0, bf.createElement)(Az, {
            store: Bf
          }), (0, bf.createElement)(Rz, {
            store: wt
          }), (0, bf.createElement)(iu, {
            store: gf
          }), (0, bf.createElement)(QX, {
            store: ft
          })), {
            content: (0, bf.createElement)(hD, {
              requests: wf,
              store: Ef,
              power: Pf,
              water: mf,
              reactor: Gf,
              battery: Mf,
              collider: et,
              terminal: yf,
              quests: kf,
              tutorial: lf,
              close: ne.r,
              leave: () => {
                Bf.dropHeld(), (0, ne.o)()
              },
              askIslands: () => {
                Kt = -1 / 0, Ot = Date.now(), wf.send(bt, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, ne.o)(), Ee.c.set({
                  openEverythingMenuName: eI.r.SOCIAL
                })
              },
              showCore: ff => {
                Yt({
                  kind: "core",
                  core: ff
                }), wf.send(Jf, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Yt(null)
            }
          })), Qt.push((0, Le.v)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Yt({
                kind: "quests"
              }), (0, ne.F)()
            }
          })), Qt.push(function(ff, tf) {
            let If = null,
              bf = () => {};
            const ef = tf => {
              var ef;
              let {
                tutorial: Lf,
                tutorialKnown: nf
              } = tf;
              (null === (ef = If) || void 0 === ef ? void 0 : ef.tutorial) === Lf && If.tutorialKnown === nf || (If = {
                tutorial: Lf,
                tutorialKnown: nf
              }, bf = (0, Le.v)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: bc[Lf],
                icon: {
                  kind: "icon",
                  name: Ic[Lf]
                },
                iconOnly: !0,
                disabled: !nf,
                className: "Baf2TutorialButton",
                onClick: () => {
                  ff.next()
                }
              }))
            };
            ef(tf.get());
            const Lf = Je.f.subscribe(Oe, ef);
            return () => {
              Je.f.unsubscribe(Lf), bf()
            }
          }(lf, kf)), Vt = !1, Qt.push((0, EL.h)((() => {
            null !== VC && RC(VC)
          }))), Qt.push(PC()), Qt.push(function() {
            const ff = Je.f.subscribe(Oe, ve),
              tf = () => {
                if (he) {
                  const ff = he;
                  he = null, (0, re.r)(ff)
                }
              },
              If = Je.f.subscribe("toggleMenu", (ff => {
                "inventory" === (null === ff || void 0 === ff ? void 0 : ff.split("|")[0]) && tf()
              })),
              bf = Je.f.subscribe("appManagerUpdated|openInGameMenuName", (ff => {
                "inventory" === ff && tf()
              }));
            return () => {
              Je.f.unsubscribe(ff), Je.f.unsubscribe(If), Je.f.unsubscribe(bf)
            }
          }()), Qt.push(function(ff) {
            const tf = AC(ff),
              If = Je.f.subscribe(Oe, (ff => {
                YC.follow(ff, tf)
              }));
            return () => {
              Je.f.unsubscribe(If), YC.clear()
            }
          }(Cf)), Qt.push(function() {
            const ff = document.documentElement,
              tf = (0, Xz.b)(".InvenBodyRight", [], (() => {
                const tf = document.querySelector(".InvenBodyRight");
                tf && ff.style.setProperty("--baf2-backpack-width", `${tf.offsetWidth}px`)
              }));
            return () => {
              tf(), ff.style.removeProperty("--baf2-backpack-width")
            }
          }()), Qt.push(function() {
            const ff = document.documentElement;
            return ff.classList.add(BC), () => {
              ff.classList.remove(BC)
            }
          }()), Qt.push((() => {
            sf.dispose(), df.dispose()
          })), of.start(Cf), Qt.push((() => {
            of.dispose(), Ct.dispose(), Rf.dispose()
          }))
        },
        onClose: () => {
          (0, re.r)([]), he = null, me = new Set, VC = null, (0, re.p)(new Map), iC.clear();
          for (const ff of Qt) ff();
          kf.dispose(), st.dispose(), Kf.dispose(), Bf.dispose(), Dt.dispose(), zt.dispose(Cf), vf.dispose(Cf), Nf.dispose(Cf), pf.dispose(Cf), tt.dispose(Cf), ft.dispose(), It.dispose(), hf.dispose(), Gf.dispose(), Mf.dispose(), gf.dispose(), Xt.dispose(), ot.dispose(), wt.dispose(), Lt.dispose(Cf), nt.dispose(Cf), et.dispose(), Ut.dispose()
        },
        onAfterRender: (ff, tf) => {
          var If, bf, ef;
          try {
            of.onAfterRender(tf)
          } catch (df) {
            console.error("Error drawing BAF2 belt items", df)
          }
          try {
            Ct.onAfterRender(Cf, Lf)
          } catch (df) {
            console.error("Error drawing BAF2 jet flames", df)
          }
          Vt || (Vt = !0, wf.send("baf2ClientReady", null));
          const nf = Cf.getPositionView(Lf);
          uf.onAfterRender(tf, nf, zf), jf.onAfterRender(tf, nf, zf, Xf), sf.run(zf), Dt.onAfterRender(Cf, nf), zt.onAfterRender(Cf, nf), Rf.onAfterRender(Cf, nf), vf.onAfterRender(Cf, nf), Nf.onAfterRender(Cf, Lf, nf), pf.onAfterRender(Cf, Lf, nf), tt.onAfterRender(Cf, Lf), It.onAfterRender(Cf, nf), kf.onPlayerY(nf[1]), Lt.onAfterRender(Cf), nt.onAfterRender(Cf, Lf, nf);
          const af = Cf.getTargetedBlock();
          st.onAfterRender(Cf, Lf, null !== (If = null === af || void 0 === af ? void 0 : af.zN) && void 0 !== If ? If : 0, null !== (bf = null === af || void 0 === af ? void 0 : af.position) && void 0 !== bf ? bf : null), Ut.onAfterRender(Cf, tf), Af.onMining(function(ff, tf) {
            var If, bf;
            const ef = ff.getMiningBlock();
            if (!ef) return null;
            const Lf = (0, Qf.f)(ff.getBlockId(ef[0], ef[1], ef[2])),
              nf = null !== (If = null === (bf = ff.Tm(tf)) || void 0 === bf ? void 0 : bf.name) && void 0 !== If ? If : null,
              Ef = ff.getItemStat(tf, Lf.split("|")[0], "harvestLevel");
            return {
              block: Lf,
              x: ef[0],
              y: ef[1],
              z: ef[2],
              held: nf,
              level: Ef
            }
          }(Cf, Lf), Cf.isMining(), performance.now()), "dropMap" === (null === (ef = Ef.get()) || void 0 === ef ? void 0 : ef.kind) && Bb(nf[1]) && At()
        },
        onPlayerChangeBlock: (ff, tf, If, bf, ef, nf) => {
          ff === Lf && function(ff, tf, If, bf, ef, Lf, nf) {
            const Ef = XC(Lf, nf, ff.isPlayerCrouching(tf));
            if (null === Ef) return;
            if (ff.CD(If, bf, ef, Ef), !ff.getClientOption(tf, "canPickUpItems")) return;
            const af = Ht[Ef.split("|")[0]];
            var df, sf, Df;
            void 0 !== af && (df = ff.getInventoryItems(), sf = af, Df = Wz.d.maxItemStackSize, ff.getInventoryFreeSlotCount(tf) > 0 || df.some((ff => null !== ff && ff.name === sf && null !== ff.amount && ff.amount < Df))) && ff.playSound(tf, (0, mC.i)("pickUp"), .5, 1)
          }(Cf, ff, tf, If, bf, ef, nf)
        },
        onPlayerAltAction: (ff, tf, If, bf, ef) => {
          var nf, Ef;
          if (!Cf.getClientOption(Lf, "canPickUpItems")) return;
          const af = null !== (nf = null === (Ef = Cf.Tm(Lf)) || void 0 === Ef ? void 0 : Ef.name) && void 0 !== nf ? nf : null,
            df = function(ff, tf) {
              const If = ff.split("|")[0];
              return Of(If) && tf !== qb && "Sky Pack" !== tf ? If : null
            }(ef, af);
          if (null !== df) return void(rt.tap(df, performance.now()) && SC(Cf, Lf, df, kf));
          if (!Sb(af)) return;
          const sf = Tt.isNewPress(performance.now()),
            Df = function(ff, tf, If) {
              return !Sb(tf) || If ? null : Nb(ff)
            }(ef, af, Cf.isPlayerCrouching(Lf));
          null !== Df && sf && Cf.CD(tf, If, bf, Df)
        },
        onPlayerAttemptAltAction: (ff, tf, If, bf, ef) => {
          if (function(ff, tf, If, bf, ef) {
              "Workbench" === bf.split("|")[0] && ff.getClientOption(If, "canCraft") && (YC.open("Workbench", ef.get(), AC(ff)), tf.send("baf2WorkbenchOpened", null))
            }(Cf, wf, Lf, ef, kf), yC(Cf, Lf, ef)) return "preventAction";
          Yf.onAltAction(Cf, Lf, ef)
        },
        onReceivedMessageFromServer: (ff, tf) => {
          if ("baf2MachineStatus" === ff) {
            var If, bf, ef, df, sf, Df, zf, Xf, Uf, Jf, rf, Of, lf, Qf, Yf, Af;
            const ff = tf,
              Lf = ff.baf2MachineTaught;
            nf.set(ff.baf2MachinePos, {
              status: ff.baf2MachineStatus,
              power: null !== (If = ff.baf2MachinePower) && void 0 !== If ? If : null,
              opLeftMs: null !== (bf = ff.baf2MachineOpLeftMs) && void 0 !== bf ? bf : null,
              dug: ff.baf2MachineYield ? {
                item: ff.baf2MachineYield,
                name: Tf([ff.baf2MachineYield])[ff.baf2MachineYield]
              } : null,
              powerCap: null !== (ef = ff.baf2MachinePowerCap) && void 0 !== ef ? ef : null,
              powerRates: null !== (df = ff.baf2MachinePowerRates) && void 0 !== df ? df : null,
              coupled: !0 === ff.baf2MachineCoupled,
              couplerLevel: null !== (sf = ff.baf2MachineCoupler) && void 0 !== sf ? sf : 1,
              taught: Lf,
              taughtName: Lf ? Tf([Lf])[Lf] : null,
              tier: null !== (Df = ff.baf2MachineTier) && void 0 !== Df ? Df : null,
              input: null !== (zf = ff.baf2MachineInput) && void 0 !== zf ? zf : null,
              inertCoupler: null !== (Xf = ff.baf2MachineInertCoupler) && void 0 !== Xf ? Xf : null,
              inputShort: null !== (Uf = ff.baf2MachineInputShort) && void 0 !== Uf ? Uf : null,
              field: null !== (Jf = ff.baf2MachineField) && void 0 !== Jf ? Jf : null,
              noSeeds: !0 === ff.baf2MachineNoSeeds,
              fuelFed: !0 === ff.baf2MachineFuelFed,
              fuelFeeds: !0 === ff.baf2MachineFuelFeeds,
              coreFull: !0 === ff.baf2MachineCoreFull,
              waterUnpowered: !0 === ff.baf2MachineWaterUnpowered,
              powerShort: !0 === ff.baf2MachinePowerShort,
              powerWait: !0 === ff.baf2MachinePowerWait,
              reactorPowered: !0 === ff.baf2MachineReactorPowered,
              fuelLeftMs: null !== (rf = ff.baf2MachineFuelLeftMs) && void 0 !== rf ? rf : null,
              burning: null !== (Of = ff.baf2MachineBurning) && void 0 !== Of ? Of : null,
              fuelKeep: null !== (lf = ff.baf2MachineFuelKeep) && void 0 !== lf ? lf : null,
              water: null !== (Qf = ff.baf2MachineWater) && void 0 !== Qf ? Qf : null,
              farm: null !== (Yf = ff.baf2MachineFarm) && void 0 !== Yf ? Yf : null,
              cryo: null !== (Af = ff.baf2MachineCryo) && void 0 !== Af ? Af : null
            })
          } else if ("baf2StationOpen" === ff) {
            const ff = tf.baf2Station;
            rt.consumeServerOpen(ff, performance.now()) || SC(Cf, Lf, ff, kf)
          } else if ("baf2Power" === ff) {
            const ff = tf;
            Pf.set(ff), ff.baf2PowerOpen && (Yt({
              kind: "power"
            }), (0, ne.F)())
          } else if (ff === Et.s) {
            const ff = tf;
            mf.set(ff), ff.baf2WaterOpen && (Yt({
              kind: "water"
            }), (0, ne.F)())
          } else if ("baf2RxPlans" === ff) {
            var Sf, Vf, Rf;
            const ff = tf;
            hf.DD(ff);
            const If = new Set(ff.baf2RxPlanList.map((ff => {
              let [tf, If, bf] = ff;
              return `${tf},${If},${bf}`
            })));
            gf.retain(If);
            const bf = null === (Sf = Ef.get()) || void 0 === Sf ? void 0 : Sf.kind,
              ef = "reactor" === bf ? null === (Vf = Gf.get()) || void 0 === Vf ? void 0 : Vf.status.baf2RxAt : "battery" === bf ? null === (Rf = Mf.get()) || void 0 === Rf ? void 0 : Rf.status.baf2BatAt : void 0;
            ef && St.has(ef.join(",")) && !If.has(ef.join(",")) && At(), St = If
          } else if ("baf2RxStatus" === ff) {
            const ff = tf;
            Gf.set(ff), ff.baf2RxOpen && (Yt({
              kind: "reactor"
            }), (0, ne.F)())
          } else if ("baf2BatStatus" === ff) {
            const ff = tf;
            Mf.set(ff), ff.baf2BatOpen && (Yt({
              kind: "battery"
            }), (0, ne.F)())
          } else if ("baf2RxAlarm" === ff) gf.DD(tf);
          else if ("baf2Bomb" === ff) ft.DD(tf, Cf.getPositionView(Lf));
          else if ("baf2Fallout" === ff) It.DD(tf);
          else if ("baf2ColBeams" === ff) et.onBeams(tf);
          else if ("baf2ColStatus" === ff) {
            const ff = tf;
            var vf, Nf;
            if (et.onStatus(ff), ff.baf2ColOpen) et.onOpen(null !== (vf = null === (Nf = Cf.Tm(Lf)) || void 0 === Nf ? void 0 : Nf.name) && void 0 !== vf ? vf : null), Yt({
              kind: "collider"
            }), (0, ne.F)()
          } else if ("baf2Terminal" === ff) {
            const ff = tf;
            var Zf;
            if (yf.apply(ff)) ff.baf2TermReset && (Yt({
              kind: "terminal"
            }), (0, ne.F)());
            else "terminal" === (null === (Zf = Ef.get()) || void 0 === Zf ? void 0 : Zf.kind) && (Ef.set(null), (0, ne.o)())
          } else if ("baf2Core" === ff) {
            var xf;
            const ff = tf;
            if (af(!0 === ff.baf2CoreNuclear), function(ff, tf) {
                return "core" === (null === ff || void 0 === ff ? void 0 : ff.kind) && tf.baf2CoreTier > ff.core.message.baf2CoreTier
              }(Ef.get(), ff)) return void(0, ne.o)();
            if (ff.baf2CoreRefresh && "core" !== (null === (xf = Ef.get()) || void 0 === xf ? void 0 : xf.kind)) return;
            Yt({
              kind: "core",
              core: ZC(ff, Tf)
            }), ff.baf2CoreRefresh || (0, ne.F)()
          } else if ("baf2WrenchUndo" === ff) {
            const {
              baf2WrenchPos: ff,
              baf2WrenchBlock: If
            } = tf;
            Cf.CD(ff[0], ff[1], ff[2], If)
          } else if ("baf2Toast" === ff) {
            const ff = tf;
            Wf.heard(performance.now(), ff.baf2ToastMs), Kf.show(ff)
          } else if ("baf2Area" === ff) Bf.arrive(tf, null !== Ef.get());
          else if ("baf2Quest" === ff) {
            const ff = tf;
            af(!0 === ff.baf2QuestNuclear), kf.set(ff, function(ff, tf) {
              var If, bf, ef, Lf, nf;
              const Ef = [];
              for (const [, , sf, , , , , , Df, zf] of ff.baf2QuestSteps) null !== sf && Ef.push(sf), Ef.push(...null !== Df && void 0 !== Df ? Df : [], ...null !== zf && void 0 !== zf ? zf : []);
              ff.baf2QuestReward && Ef.push(ff.baf2QuestReward);
              const af = null === (If = ff.baf2QuestSide) || void 0 === If ? void 0 : If[2][2];
              af && Ef.push(af), Ef.push(...null !== (bf = null === (ef = ff.baf2QuestSide) || void 0 === ef ? void 0 : ef[2][8]) && void 0 !== bf ? bf : [], ...null !== (Lf = null === (nf = ff.baf2QuestSide) || void 0 === nf ? void 0 : nf[2][9]) && void 0 !== Lf ? Lf : []);
              for (const [sf] of null !== (df = ff.baf2QuestAlso) && void 0 !== df ? df : []) {
                var df;
                Ef.push(sf)
              }
              return tf(Ef)
            }(ff, Tf)), RC(ff.baf2QuestTier)
          } else if ("baf2Route" === ff) ! function(ff, tf) {
            let {
              baf2RouteCells: If,
              baf2RouteInto: bf
            } = tf;
            0 !== If.length && bf ? ff.setRouteChevrons({
              cells: If.map(((ff, tf) => {
                const [ef, , Lf] = function(ff, tf, If) {
                  const bf = If + 1 < ff.length ? ff[If + 1] : tf;
                  return [bf[0] - ff[If][0], 0, bf[2] - ff[If][2]]
                }(If, bf, tf);
                return {
                  pos: ff,
                  way: [ef, Lf]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : ff.setRouteChevrons(null)
          }(Cf, tf);
          else if ("baf2QuestBook" === ff) kf.setBook(tf);
          else if ("baf2Stalls" === ff) uf.set(tf.baf2StallCells);
          else if (ff === aI.q) of.onMoves(tf);
          else if (ff === aI.l) of.onLines(tf);
          else if ("baf2Labels" === ff) jf.DD(tf);
          else if ("baf2DropMap" === ff) Yt({
            kind: "dropMap",
            dropMap: tf
          }), (0, ne.F)();
          else if ("baf2Islands" === ff) {
            var qf, pf;
            const ff = tf;
            if (wf.syncIslandEdits(ff.baf2IslandsAnswered), !ff.baf2IslandsOpen && "islands" !== (null === (qf = Ef.get()) || void 0 === qf ? void 0 : qf.kind)) return;
            if (ff.baf2IslandsOpen) {
              var Ff, Hf;
              const tf = Ee.c.get("openEverythingMenuName"),
                If = "other" !== (st = {
                  askedAtMs: Ot,
                  reaskedAtMs: kt,
                  nowMs: Date.now(),
                  panel: null !== (Ff = null === (Hf = Ef.get()) || void 0 === Hf ? void 0 : Hf.kind) && void 0 !== Ff ? Ff : null,
                  inGameMenu: Ee.c.get("openInGameMenuName"),
                  everythingMenu: null === tf ? null : tf === eI.r.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== ff.baf2IslandsFocusInvite
                }).everythingMenu && (!!st.focusInvite || "islands" === st.panel && "clientGame" === st.inGameMenu || !(st.nowMs - st.reaskedAtMs < Te.e) && (st.nowMs - st.askedAtMs < Te.e ? "core" === st.panel && "clientGame" === st.inGameMenu && null === st.everythingMenu : "shop" === st.everythingMenu || null === st.inGameMenu));
              if (Ot = -1 / 0, kt = -1 / 0, !If) return void Bt()
            }
            const If = (Lt = ff.baf2IslandsOpen, nt = "islands" === (null === (pf = Ef.get()) || void 0 === pf ? void 0 : pf.kind), dt = Kt, ct = Date.now(), Lt && !nt && ct - dt < Te.e);
            Yt({
              kind: "islands",
              islands: ff,
              arrivedAtMs: Date.now(),
              backToCore: sd(Ef.get())
            }), If && (Kt = -1 / 0, kt = Date.now(), wf.send(bt, {
              baf2IslandsAction: "open"
            })), ff.baf2IslandsOpen && ("clientGame" !== Ee.c.get("openInGameMenuName") && (0, ae.d)(), (0, ne.F)())
          } else if ("baf2CoopTransfer" === ff) {
            var tt;
            const ff = tf;
            ff.baf2TransferOn ? (Yt({
              kind: "transfer",
              transfer: ff,
              arrivedAtMs: Date.now()
            }), (0, ne.F)()) : "transfer" === (null === (tt = Ef.get()) || void 0 === tt ? void 0 : tt.kind) && (0, ne.o)()
          } else "baf2IslandLeft" === ff ? (Bf.dropHeld(), null !== Ef.get() && At(), "inventory" === Ee.c.get("openInGameMenuName") && (0, ae.d)()) : "baf2Arc" === ff ? Xt.DD(Cf, tf) : "baf2Blade" === ff ? ot.onBlade(Cf, tf) : "baf2JetFlame" === ff ? Ct.DD(Cf, tf) : "baf2GearPower" === ff && wt.DD(tf);
          var Lt, nt, dt, ct, st
        }
      };
      return jt
    }
  },
  64277: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      e: () => Ef
    });
    var bf = If(452),
      ef = If(37411),
      Lf = If(5567);

    function nf(ff) {
      const tf = (0, Lf.e)(ff);
      return (0, bf.Xb)(ff, void 0 === tf ? void 0 : (0, ef.displayNameOf)(tf))
    }

    function Ef(ff, tf) {
      return ff(nf(tf))
    }
  },
  64311: (ff, tf, If) => {
    function bf(ff, tf, If) {
      const bf = new Set,
        ef = new ResizeObserver(If),
        Lf = () => {
          const tf = new Set(document.querySelectorAll(ff));
          let Lf = !1;
          for (const ff of bf) tf.has(ff) || (ef.unobserve(ff), bf.delete(ff), Lf = !0);
          for (const ff of tf) bf.has(ff) || (ef.observe(ff), nf.observe(ff, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), bf.add(ff));
          Lf && If()
        },
        nf = new MutationObserver((tf => {
          tf.some((ff => "attributes" === ff.type)) && If(), tf.some((tf => function(ff, tf, If) {
            if ("childList" !== ff.type) return !1;
            for (const bf of ff.addedNodes)
              if (bf instanceof Element && (bf.matches(tf) || bf.querySelector(tf))) return !0;
            for (const bf of ff.removedNodes)
              if (bf instanceof Element)
                for (const ff of If)
                  if (bf.contains(ff)) return !0;
            return !1
          }(tf, ff, bf))) && Lf()
        }));
      nf.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Ef of tf) ef.observe(Ef);
      return window.addEventListener("resize", If), Lf(), If(), () => {
        ef.disconnect(), nf.disconnect(), window.removeEventListener("resize", If)
      }
    }
    If.d(tf, {
      b: () => bf
    })
  },
  64285: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      f: () => Ef,
      h: () => nf
    });
    var bf = If(1158);
    const ef = "(max-height: 420px), (max-width: 650px)";

    function Lf() {
      return (0, bf.c)(ef)
    }

    function nf(ff) {
      return (0, bf.h)(ef, ff)
    }

    function Ef() {
      return (0, bf.f)(ef)
    }
  },
  43356: (ff, tf, If) => {
    If.d(tf, {
      b: () => Xf
    });
    var bf = If(876),
      ef = If(43133);
    const Lf = 1.2,
      nf = {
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
        Cs: .5,
        HIf: !1
      },
      Ef = {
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
        Cs: .5,
        HIf: !1
      },
      af = {
        physicsBodyDimensions: {
          width: bf.d.sz,
          height: bf.d.Dz
        },
        hitBoxDimensions: {
          width: bf.d.sz + .4,
          height: bf.d.Dz + .6
        },
        eyeHeight: bf.d.Dz * bf.d.playerEyeToHeightRatio,
        rideHeight: bf.d.Dz - .3,
        Cs: .5,
        HIf: !1
      },
      df = {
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
        Cs: .5,
        HIf: !1
      },
      sf = {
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
        Cs: .5,
        HIf: !1
      },
      Df = {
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
        Cs: .5,
        HIf: !1
      },
      zf = {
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
        Cs: .5,
        HIf: !1
      },
      uf = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: bf.d.sz,
            height: bf.d.Dz
          },
          hitBoxDimensions: {
            width: bf.d.sz + .4,
            height: bf.d.Dz + .6
          },
          eyeHeight: bf.d.Dz * bf.d.playerEyeToHeightRatio,
          rideHeight: bf.d.Dz - .1,
          Cs: ef.e.Cs,
          HIf: !0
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
        },
        Camel: {
          modelScale: Lf,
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
        },
        "Cave Golem": nf,
        "Draugr Zombie": {
          ...af,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": af,
        "Frost Golem": nf,
        "Frost Zombie": {
          ...af,
          defaultPose: "zombie"
        },
        "Frost Skeleton": af,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: bf.d.sz,
            height: bf.d.Dz
          },
          hitBoxDimensions: {
            width: bf.d.sz + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Cs: .5,
          HIf: !1
        },
        Wolf: df,
        Bear: sf,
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
          Cs: .5,
          HIf: !1
        },
        Stag: Df,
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
          Cs: .5,
          HIf: !1
        },
        Gorilla: zf,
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
          Cs: .5,
          HIf: !1
        },
        "Draugr Huntress": af,
        "Magma Golem": nf,
        "Spirit Golem": nf,
        "Spirit Wolf": df,
        "Spirit Bear": sf,
        "Spirit Stag": Df,
        "Spirit Gorilla": zf,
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: bf.d.sz,
            height: bf.d.Dz
          },
          hitBoxDimensions: {
            width: bf.d.sz + .4,
            height: bf.d.Dz + .6
          },
          eyeHeight: bf.d.Dz * bf.d.playerEyeToHeightRatio,
          rideHeight: bf.d.Dz - .1,
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: bf.d.sz,
            height: bf.d.Dz
          },
          hitBoxDimensions: {
            width: bf.d.sz + .4,
            height: bf.d.Dz + .6
          },
          eyeHeight: bf.d.Dz * bf.d.playerEyeToHeightRatio,
          rideHeight: bf.d.Dz - .1,
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
        },
        Zombie: {
          ...af,
          defaultPose: "zombie"
        },
        Skeleton: af,
        Mummy: {
          ...af,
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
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
          Cs: .5,
          HIf: !1
        },
        "Iron Guardian": Ef,
        "Gold Guardian": Ef,
        "Diamond Guardian": Ef,
        "Moonstone Guardian": Ef,
        "Iron Goofy Golem": Ef,
        "Gold Goofy Golem": Ef,
        "Diamond Goofy Golem": Ef,
        "Moonstone Goofy Golem": Ef,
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
          Cs: .5,
          HIf: !1
        }
      };

    function Xf(ff) {
      return uf[ff]
    }
  },
  43324: (ff, tf, If) => {
    If.d(tf, {
      A: () => zf,
      C: () => of,
      D: () => wf,
      H: () => ef,
      d: () => sf,
      e: () => af,
      g: () => Jf,
      j: () => df,
      k: () => Ef,
      l: () => nf,
      p: () => Lf,
      q: () => uf,
      s: () => Of,
      v: () => kf,
      x: () => Tf,
      y: () => rf
    });
    var bf = If(11925);

    function ef(ff) {
      return Math.floor(ff).toLocaleString("en-US")
    }
    const Lf = 2e3,
      nf = .005,
      Ef = .001,
      af = 2,
      df = "Fluid Tank",
      sf = "Coolant Mixer",
      Df = 144;

    function zf(ff) {
      const tf = ff.split("|")[0];
      return (0, bf.n)(tf) ? tf === bf.e ? "cryo" : "water" : null
    }
    const uf = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Xf = 63;

    function of(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const If = tf ? function(ff, tf, If) {
        const bf = uf.findIndex((bf => {
          let [ef, Lf, nf] = bf;
          return ef === ff && Lf === tf && nf === If
        }));
        return bf < 0 ? 0 : 1 << bf
      }(tf[0], tf[1], tf[2]) : 0;
      return "maker" === ff ? {
        kind: ff,
        faces: If
      } : "user" === ff ? {
        kind: ff,
        faces: Xf & ~If
      } : {
        kind: ff,
        faces: Xf
      }
    }

    function Cf(ff) {
      return "pipe" === ff || "tank" === ff || "maker" === ff
    }

    function wf(ff, tf, If) {
      return 0 !== (ff.faces & 1 << If) && 0 !== (tf.faces & 1 << (1 ^ If)) && (Cf(ff.kind) || Cf(tf.kind))
    }
    const Uf = (ff, tf, If, bf) => ({
        input: ff,
        inputAmount: bf,
        output: tf,
        outputAmount: If
      }),
      Jf = {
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
          recipes: [Uf("Uranium Grit", "Uranium Pellet", 1, 12), Uf("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Uf("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Df,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function rf(ff, tf) {
      return 1e3 * (null !== tf && void 0 !== tf ? tf : 0) / ff.opMs
    }

    function Tf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const If = rf(Jf["Coolant Mixer"], Df) * tf;
      return ff <= 0 ? 0 : Math.ceil(ff / If - 1e-9)
    }
    const Of = "baf2Water",
      kf = "baf2WaterRequest"
  },
  41094: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf
    });
    const bf = {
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
  43320: (ff, tf, If) => {
    If.d(tf, {
      d: () => lf,
      h: () => rf,
      k: () => Jf
    });
    var bf = If(11847),
      ef = If(11860),
      Lf = If(11925),
      nf = If(43324),
      Ef = If(11918);
    const af = (0, nf.C)("pipe"),
      df = (0, nf.C)("tank"),
      sf = (0, nf.C)("port"),
      Df = "Reactor Port";

    function zf(ff, tf, If) {
      const bf = new Set([Lf.h, Lf.e, Df, ...tf, ...If, ...ff ? [nf.j] : []]);
      return {
        makers: new Set(tf),
        roots: bf
      }
    }
    const uf = {
        water: zf(!0, ["Condenser"], ["Centrifuge", "Synthesizer", nf.d]),
        cryo: zf(!1, [nf.d], [])
      },
      Xf = new Set([...uf.water.roots, ...uf.cryo.roots]),
      of = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Cf = ef.f.map((ff => of [ff])),
      wf = Cf.map((ff => {
        let [tf, If, bf] = ff;
        return nf.q.findIndex((ff => {
          let [ef, Lf, nf] = ff;
          return ef === tf && Lf === If && nf === bf
        }))
      }));

    function Uf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const If = bf.i[ff],
        ef = null === If || void 0 === If ? void 0 : If.meta.rootName,
        zf = uf[tf];
      if (!ef || !zf.roots.has(ef)) return null;
      if ((0, Lf.n)(ef)) return (0, nf.A)(If.name) === tf ? af : null;
      if (ef === nf.j) return df;
      if (ef === Df) return If.name.endsWith("|Water") ? sf : null;
      const [Xf, of] = Ef.f[(If.meta.rot || 1) - 1];
      return (0, nf.C)(zf.makers.has(ef) ? "maker" : "user", [-Xf, 0, -of])
    }

    function Jf(ff, tf, If, ef) {
      let Lf = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Ef
      } = uf[Lf];
      return Cf.some(((df, sf) => {
        var Df, zf;
        let [uf, Xf, of] = df;
        const Cf = ff(tf + uf, If + Xf, ef + of),
          Jf = Uf(Cf, Lf);
        return null !== Jf && Ef.has(null !== (Df = null === (zf = bf.i[Cf]) || void 0 === zf ? void 0 : zf.meta.rootName) && void 0 !== Df ? Df : "") && !(0, nf.D)(af, Jf, wf[sf])
      }))
    }

    function rf(ff) {
      const tf = bf.i[ff];
      return tf ? (0, nf.A)(tf.name) : null
    }
    let Tf = null;

    function Of(ff) {
      if (!Tf) {
        Tf = new Map;
        for (const ff of ["water", "cryo"])
          for (let tf = 0; tf < 64; tf++)
            for (const If of [!1, !0]) Tf.set((0, Lf.p)(ff, tf, If), {
              sD: ff,
              mask: tf,
              full: If
            })
      }
      return Tf.get(ff)
    }
    const kf = new Map(Array.from({
      length: Lf.l + 1
    }, ((ff, tf) => [(0, Lf.s)(tf), tf])));

    function Kf(ff, tf, If, ef, Lf, nf) {
      return Cf.some(((Ef, af) => {
        var df, sf, Df;
        let [zf, uf, Xf] = Ef;
        if (0 === (nf >> af & 1)) return !1;
        const of = null !== (df = null === (sf = bf.i[ff(tf + zf, If + uf, ef + Xf)]) || void 0 === sf ? void 0 : sf.name) && void 0 !== df ? df : "", Cf = Of(of);
        return Cf ? Cf.sD === Lf && Cf.full : (null !== (Df = function(ff) {
          var tf;
          return null !== (tf = kf.get(ff)) && void 0 !== tf ? tf : null
        }(of)) && void 0 !== Df ? Df : 0) > 0
      }))
    }
    class lf {
      constructor() {
        this.reshapeOffsets = Cf
      }
      handles(ff) {
        return null !== rf(ff)
      }
      affects(ff) {
        var tf, If;
        return Xf.has(null !== (tf = null === (If = bf.i[ff]) || void 0 === If ? void 0 : If.meta.rootName) && void 0 !== tf ? tf : "")
      }
      placedBy(ff) {
        var tf;
        return (null === (tf = bf.i[ff]) || void 0 === tf ? void 0 : tf.meta.rootName) === Lf.e ? Lf.h : null
      }
      shape(ff, tf, If, ef, Ef, df) {
        var sf, Df, zf;
        const uf = null !== (sf = null === (Df = bf.i[Ef]) || void 0 === Df ? void 0 : Df.name) && void 0 !== sf ? sf : "",
          Xf = df || uf !== Lf.h ? null !== (zf = (0, nf.A)(uf)) && void 0 !== zf ? zf : "water" : function(ff, tf, If, bf) {
            return Cf.some(((ef, Lf) => {
              let [Ef, df, sf] = ef;
              const Df = Uf(ff(tf + Ef, If + df, bf + sf), "cryo");
              return null !== Df && "port" !== Df.kind && (0, nf.D)(af, Df, wf[Lf])
            })) ? "cryo" : "water"
          }(ff, tf, If, ef),
          of = function(ff, tf, If, bf) {
            let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Lf = 0;
            return Cf.forEach(((Ef, df) => {
              let [sf, Df, zf] = Ef;
              const uf = Uf(ff(tf + sf, If + Df, bf + zf), ef);
              uf && (0, nf.D)(af, uf, wf[df]) && (Lf |= 1 << df)
            })), Lf
          }(ff, tf, If, ef, Xf),
          Jf = df ? function(ff) {
            var tf;
            return !0 === (null === (tf = Of(ff)) || void 0 === tf ? void 0 : tf.full)
          }(uf) : Kf(ff, tf, If, ef, Xf, of);
        return (0, bf.l)((0, Lf.p)(Xf, of, Jf))
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);