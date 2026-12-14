export const id = 13;
export const ids = [13];
export const modules = {
  41629: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      f: () => zp
    });
    const Zp = new Map;

    function Tp(pp) {
      var op;
      return null === pp ? null : null !== (op = Zp.get(pp)) && void 0 !== op ? op : null
    }

    function zp(pp, op) {
      return Zp.set(pp, op), () => {
        Zp.get(pp) === op && Zp.delete(pp)
      }
    }
  },
  65467: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op
    });
    var Zp = gp(45341);
    const Tp = [0, 0, 0];
    class zp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tp;
        this.pool = pp, this.origin = op, this.count = 0, this.free = []
      }
      take() {
        var pp;
        const op = null !== (pp = this.free.pop()) && void 0 !== pp ? pp : this.count++;
        return op >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, op + 1)), this.hide(op), op
      }
      release(pp) {
        this.hide(pp), this.free.push(pp)
      }
      write(pp, op, gp, Tp) {
        const {
          records: zp
        } = this.pool, {
          origin: Op
        } = this, Dp = pp * Zp.c;
        zp[Dp] = op - Op[0], zp[Dp + 1] = gp - Op[1], zp[Dp + 2] = Tp - Op[2], zp[Dp + Zp.e] = 0, this.pool.markDirty(pp)
      }
      hide(pp) {
        this.pool.records[pp * Zp.c + Zp.e] = 1, this.pool.markDirty(pp)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Op {
      constructor(pp, op, gp) {
        this.api = pp, this.model = op, this.initialCapacity = gp, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(pp) {
        let op = this.kinds.get(pp);
        if (void 0 === op) {
          const gp = this.api.createInstancePool({
            ...this.model,
            item: pp
          }, this.initialCapacity);
          null === gp || void 0 === gp || gp.setOrigin(this.origin[0], this.origin[1], this.origin[2]), op = gp && new zp(gp, this.origin), this.kinds.set(pp, op)
        }
        return op
      }
      follow(pp) {
        const {
          origin: op
        } = this;
        if (Math.abs(pp[0] - op[0]) <= 512 && Math.abs(pp[1] - op[1]) <= 512 && Math.abs(pp[2] - op[2]) <= 512) return !1;
        op[0] = Math.floor(pp[0]), op[1] = Math.floor(pp[1]), op[2] = Math.floor(pp[2]);
        for (const gp of this.kinds.values()) null === gp || void 0 === gp || gp.pool.setOrigin(op[0], op[1], op[2]);
        return !0
      }
      commit() {
        for (const pp of this.kinds.values()) null === pp || void 0 === pp || pp.commit()
      }
      dispose() {
        for (const pp of this.kinds.values()) null === pp || void 0 === pp || pp.dispose();
        this.kinds.clear()
      }
    }
  },
  65438: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => QU
    });
    var Zp = gp(64);
    const Tp = [{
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
      zp = 10;
    let Op = !0;

    function Dp() {
      return Op
    }

    function ap(pp) {
      Op = pp
    }
    const Bp = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Ip() {
      return Op ? Tp.length : zp
    }

    function lp(pp) {
      var op, gp;
      return null !== (op = null === (gp = Tp[pp - 1]) || void 0 === gp ? void 0 : gp.reactorTier) && void 0 !== op ? op : 0
    }

    function bp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lp(pp) > 0;
      return gp && !Op ? "hidden" : pp <= op ? "open" : gp ? op < 5 ? "hidden" : op < zp ? "teaser" : "locked" : "locked"
    }

    function jp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: Zp,
        n: Tp
      } = ip(pp);
      return {
        key: op[Zp],
        params: {
          [Zp]: gp ? String(Tp) : Tp
        }
      }
    }
    const qp = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function Cp(pp, op) {
      return lp(pp) > 0 && op < zp
    }

    function ip(pp) {
      const op = lp(pp);
      if (op > 0) return {
        kind: "atomic",
        n: op,
        short: `A${op}`
      };
      const gp = function(pp) {
        return pp >= 6 && pp <= 10 ? pp - 6 + 1 : 0
      }(pp);
      return gp > 0 ? {
        kind: "stage",
        n: gp,
        short: `S${gp}`
      } : {
        kind: "tier",
        n: pp,
        short: String(pp)
      }
    }

    function Up(pp) {
      return Tp[Math.max(1, Math.min(pp, Tp.length)) - 1]
    }

    function rp(pp, op) {
      return pp < op ? function(pp) {
        var op;
        return null !== (op = Tp[pp]) && void 0 !== op ? op : null
      }(pp) : null
    }
    const dp = "baf2CoreRequest";

    function Vp(pp) {
      var op;
      return null !== (op = pp.baf2CoreOpen) && void 0 !== op ? op : zp
    }
    const vp = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Sp(pp) {
      return vp.includes(pp)
    }
    const Rp = (pp, op) => op.map((op => [op, [pp]])),
      Fp = Object.fromEntries([...Rp("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...Rp("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...Rp("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...Rp("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...Rp("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...Rp("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...Rp("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...Rp("Parts Bench", ["Focus Lens"]), ...Rp("Machine Bench", ["Laser", "Collider"]), ...Rp("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...Rp("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...Rp("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...Rp("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...Rp("Tool Bench", ["Mob Cage"]), ...Rp("Tool Bench", ["Pocket Terminal"]), ...Rp("Tool Bench", ["Comet Beacon"]), ...Rp("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function Ap(pp) {
      var op;
      return null !== (op = Fp[pp]) && void 0 !== op ? op : ["Workbench"]
    }

    function yp(pp) {
      return Ap(pp)[0]
    }
    Tp.slice(1).map(((pp, op) => `Core Tier ${op+2}`));
    var sp = gp(12357);
    const Jp = ["on", "hud", "off"];

    function Lp(pp) {
      return "on" === pp
    }
    const kp = "baf2RxRequest";

    function Mp(pp, op) {
      for (var gp = arguments.length, Zp = new Array(gp > 2 ? gp - 2 : 0), Tp = 2; Tp < gp; Tp++) Zp[Tp - 2] = arguments[Tp];
      return {
        baf2RxAt: [pp[0], pp[1], pp[2]],
        baf2RxVerb: op,
        baf2RxArgs: Zp
      }
    }
    const np = 2,
      Xp = 4,
      mp = 8,
      Wp = 16,
      cp = 32,
      Gp = 64,
      wp = 128,
      Pp = 256,
      Hp = 512;
    var Yp = gp(441);
    const xp = "Mob Farm",
      Qp = {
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
      Ep = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      hp = {
        1: 20,
        2: 60,
        3: 120
      },
      tp = "Caged ",
      ep = " Spawner Block";

    function fp(pp) {
      return `lifeform:${(0,Yp.Id)(pp)}`
    }

    function Kp(pp) {
      if (!pp) return null;
      if (pp.startsWith(tp)) {
        const op = pp.slice(6);
        return Ep.includes(op) ? op : null
      }
      if (pp.endsWith(ep)) {
        const op = pp.slice(0, -14);
        return void 0 !== Qp[op] ? op : null
      }
      return null
    }

    function Np(pp) {
      return !0 === pp.mobFarm
    }

    function po(pp, op) {
      return hp[Qp[op]] * pp.opMs / 1e3
    }
    const oo = new Map;
    const go = "baf2IslandsRequest",
      Zo = "baf2CoopRequest";

    function To(pp) {
      const op = Tp.findIndex((op => op.unlocks.includes(pp)));
      return op < 0 ? 1 : op + 1
    }

    function zo(pp) {
      return Math.floor(pp).toLocaleString("en-US")
    }
    var Oo = gp(44438);
    const Do = "baf2TerminalRequest";

    function ao(pp, op) {
      const gp = "number" === typeof pp ? pp : "one" === pp ? 1 : "stack" === pp ? 99 : op;
      return Math.min(op, gp)
    }
    const Bo = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Io(pp) {
      return [0, 1, 2, 3].map((op => 0 !== (pp & 1 << op)))
    }

    function bo(pp) {
      const op = [];
      for (let gp = 8; gp + 2 < pp.length; gp += 3) op.push([pp[gp], pp[gp + 1], pp[gp + 2]]);
      return {
        focus: [pp[0], pp[1], pp[2]],
        lasers: Io(pp[3]),
        open: Io(pp[4]),
        live: Io(pp[5]),
        on: 1 === pp[6],
        state: Bo[pp[7]],
        blockers: op
      }
    }
    const jo = "baf2ColRequest",
      qo = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Co = [{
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
    const io = "Biomass",
      Uo = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function ro(pp) {
      return {
        input: io,
        inputAmount: 1,
        output: pp,
        outputAmount: 1
      }
    }
    const Vo = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      vo = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      So = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Ro = function(pp, op) {
        return {
          input: pp,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: op,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      Fo = function(pp, op) {
        return {
          ...Ro(pp, op, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      Ao = vo.map((pp => Fo(pp, "Biomass", 2))),
      yo = {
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
          recipes: [Ro("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Ro("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Ro("Raw Gold", "Gold Grit", 2), Ro("Messy Stone", "Sand"), Ro("Gravel", "Sand"), Ro("Raw Voltite", "Voltite Dust", 2), Ro("Moonstone", "Moonstone Dust", 4), Ro("Wheat Seeds", "Fertiliser"), Ro("Raw Uranium", "Uranium Grit", 2), Fo("Mossy Messy Stone", "Sand"), ...Ao],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Ro("Iron Grit", "Iron Bar"), Ro("Copper Grit", "Copper Bar"), Ro("Gold Grit", "Gold Bar"), Ro("Raw Iron", "Iron Bar"), Ro("Raw Copper", "Copper Bar"), Ro("Raw Gold", "Gold Bar"), Ro("Sand", "Glass"), Ro("Messy Stone", "Stone"), ...Yp.Rc.map((pp => Ro(pp, "Charcoal", 1, 4))), Ro("Wheat", "Bread", 1, 2), ...vo.map(((pp, op) => Fo(pp, So[op])))],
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
          recipes: [Ro("Iron Bar", "Iron Plate"), Ro("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Ro("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Ro("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [Ro("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Ro("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Ro("Raw Gold", "Gold Grit", 3), Ro("Raw Voltite", "Voltite Dust", 3), Ro("Messy Stone", "Sand", 2), Ro("Gravel", "Sand", 2), Ro("Moonstone", "Moonstone Dust", 6), Ro("Raw Uranium", "Uranium Grit", 3), Fo("Mossy Messy Stone", "Sand", 2), ...Ao],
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
          table: qo
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Ro("Coal", "Diamond", 1, 24), Ro("Voltite Dust", "Moonstone", 1, 12)],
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
        ...Oo.h
      },
      so = {
        Crusher: [Ro("Spent Pellet", "Glow Dust"), Ro("Wheat Seeds", "Biomass"), Ro("Wheat", "Biomass"), Ro("Dead Bush", "Biomass"), Ro("Dusk Moss", "Biomass"), Ro("Rotten Flesh", "Biomass"), Ro("Bone", "Biomass", 2)],
        "Shatter Mill": [Ro("Spent Pellet", "Glow Dust"), Ro("Wheat Seeds", "Biomass"), Ro("Wheat", "Biomass"), Ro("Dead Bush", "Biomass"), Ro("Dusk Moss", "Biomass"), Ro("Rotten Flesh", "Biomass"), Ro("Bone", "Biomass", 2), ...Yp.Rc.map((pp => Ro(pp, "Biomass")))],
        Smelter: [Ro("Biomass", "Fertiliser", 2)],
        Press: [Ro("Coal", "Graphite", 1, 4)]
      },
      Jo = "Power Coupler",
      Lo = "Advanced Coupler",
      ko = "Nova Coupler",
      Mo = [{
        item: Jo,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Lo,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: ko,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const no = new Map;

    function Xo(pp) {
      var op, gp;
      return null !== (op = null !== (gp = pp.fuelSlot) && void 0 !== gp ? gp : pp.couplerSlot) && void 0 !== op ? op : null
    }

    function mo(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!pp.couplable) throw new Error(`${pp.kind} takes no Power Coupler`);
      let gp = no.get(pp);
      gp || (gp = [], no.set(pp, gp));
      let Zp = gp[op];
      if (!Zp) {
        var Tp;
        const {
          divisor: zp,
          powerPerS: Op
        } = Mo[op - 1], Dp = pp.opMs / zp, ap = void 0 !== pp.fluidMade || void 0 !== pp.cryoMade ? pp.powerPerOp : Op * Dp / 1e3;
        Zp = {
          ...pp,
          fuelSlot: null,
          couplerSlot: null !== (Tp = Xo(pp)) && void 0 !== Tp ? Tp : void 0,
          opMs: Dp,
          powerPerOp: ap,
          coupled: !0
        }, op > 1 && (Zp = {
          ...Zp,
          couplerLevel: op
        }), gp[op] = Zp
      }
      return Zp
    }
    const Wo = new Map;
    const co = new Map;

    function Go(pp, op) {
      if (null === op || (gp = op, !Uo.includes(gp))) return pp;
      var gp;
      let Zp = co.get(op);
      return Zp || (Zp = {
        ...pp,
        recipes: [ro(op)]
      }, co.set(op, Zp)), Zp
    }

    function wo(pp) {
      return !0 === pp.synth
    }
    const Po = (pp, op, gp, Zp) => ({
        output: pp,
        outputAmount: op,
        tier: gp,
        inputs: Zp.map((pp => {
          let [op, gp] = pp;
          return {
            item: op,
            amount: gp
          }
        }))
      }),
      Ho = Object.fromEntries([Po("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), Po("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), Po("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Po("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), Po("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), Po("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), Po("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), Po("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), Po("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), Po("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), Po("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), Po("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), Po("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), Po("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), Po("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Po("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), Po("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Po("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), Po("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Po("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), Po("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), Po("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), Po("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), Po("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), Po("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), Po("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), Po("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), Po("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), Po("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), Po("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((pp => [pp.output, pp]))),
      uo = new Map;

    function Yo(pp, op) {
      let gp = yo[pp];
      if (op.atomic && (gp = function(pp) {
          const op = so[pp.kind];
          if (!op) return pp;
          let gp = Wo.get(pp.kind);
          if (!gp) {
            const Zp = new Set(op.map((pp => pp.input))),
              Tp = pp.recipes.filter((pp => !Zp.has(pp.input)));
            gp = {
              ...pp,
              recipes: [...Tp, ...op]
            }, Wo.set(pp.kind, gp)
          }
          return gp
        }(gp)), gp.synth) return Go(gp, op.taught);
      if (op.coupled && gp.couplable) return mo(gp, op.level);
      const Zp = gp.inputSlots && null !== op.taught ? Ho[op.taught] : void 0;
      if (!Zp) return gp;
      const Tp = `${pp}|${Zp.output}`;
      let zp = uo.get(Tp);
      return zp || (zp = {
        ...gp,
        bench: Zp
      }, uo.set(Tp, zp)), zp
    }
    const xo = ["Diamond", "Moonstone"];

    function Qo(pp) {
      return new Set(pp.flatMap((pp => pp.bonus ? [pp.output, pp.bonus.item] : [pp.output])).filter((pp => !xo.includes(pp))))
    }
    const Eo = Object.values(yo).flatMap((pp => pp.recipes));
    Qo(Eo.filter((pp => !0 !== pp.nuclear))), Qo([...Eo.filter((pp => !0 === pp.nuclear)), ...Object.values(so).flat()]);

    function ho(pp) {
      return null === pp.inputSlot && void 0 === pp.inputSlots && void 0 === pp.powerMade && void 0 === pp.fluidMade && !pp.treeCutter && void 0 === pp.table
    }

    function to(pp) {
      return !0 === pp.treeCutter
    }
    const eo = ["Voltite Cell"];

    function fo(pp) {
      var op, gp;
      return null !== (op = null === (gp = pp.fuels) || void 0 === gp ? void 0 : gp.some((pp => eo.includes(pp)))) && void 0 !== op && op
    }
    const Ko = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(Yp.Rc.map((pp => [pp, 8e3]))),
        ...Object.fromEntries(Yp.fd.map((pp => [pp, 2e3]))),
        "Voltite Cell": 12e4
      },
      No = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      pg = {
        "Uranium Deposit": 4e3
      };

    function og(pp) {
      var op;
      return null !== (op = Object.keys(No).find((op => No[op] === pp))) && void 0 !== op ? op : null
    }

    function gg(pp) {
      return Vo.includes(pp)
    }

    function Zg(pp) {
      return !0 !== pp.nuclear || Dp()
    }
    var Tg = gp(432);
    var zg = gp(12451),
      Og = gp(12369),
      Dg = gp(12457),
      ag = gp(12445);
    const Bg = "Reactor Controller",
      Ig = "Reactor Port",
      lg = "Battery Cell",
      bg = ["fuel", "water", "waste"],
      jg = {
        fuel: Ig,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      qg = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      Cg = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      ig = "Reactor Frame",
      Ug = "Reactor Glass",
      rg = {
        edge: [ig],
        cap: [Ug, Ig],
        wall: [Ug, Ig],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [Bg]
      },
      dg = {
        edge: [lg],
        cap: [lg],
        wall: [lg],
        inside: [lg],
        ctrl: [lg]
      },
      Vg = ["edge", "cap", "wall", "inside"],
      vg = ["Reactor Slag"];

    function Sg(pp) {
      return vg.includes(Rg(pp))
    }

    function Rg(pp) {
      const op = pp.indexOf("|");
      return op < 0 ? pp : pp.slice(0, op)
    }

    function Fg(pp) {
      return Rg(pp) === Bg ? "reactor" : null
    }

    function Ag(pp) {
      return Rg(pp) !== Ig ? null : pp.endsWith("|Water") ? "water" : pp.endsWith("|Waste") ? "waste" : "fuel"
    }

    function yg(pp) {
      const op = Ag(pp);
      return null === op ? null : Lg(jg[bg[(bg.indexOf(op) + 1) % bg.length]], function(pp) {
        return pp.includes(sg)
      }(pp))
    }
    const sg = "|meta|rot1|Formed",
      Jg = new Set([ig, Ug, Ig]);

    function Lg(pp, op) {
      var gp;
      const Zp = Rg(pp);
      if (!Jg.has(Zp)) return pp;
      if (Zp !== Ig) return op ? Zp + sg : Zp;
      const Tp = null !== (gp = Ag(pp)) && void 0 !== gp ? gp : "fuel";
      return op ? "fuel" === Tp ? Zp + sg : `${Zp}${sg}|${"water"===Tp?"Water":"Waste"}` : jg[Tp]
    }

    function kg(pp, op) {
      const gp = eg(pp, op);
      if ("Air" === gp) return !1;
      const Zp = "reactor" === pp ? rg : dg;
      return Vg.some((pp => Zp[pp].includes(gp))) || "reactor" === pp && vg.includes(gp)
    }

    function Mg(pp) {
      return Cg[pp]
    }

    function ng(pp) {
      var op;
      return null !== (op = qg[pp]) && void 0 !== op ? op : qg[1]
    }

    function Xg(pp) {
      const [op, , gp] = ng(pp);
      return [gp, 0, -op]
    }

    function mg(pp, op, gp, Zp, Tp, zp) {
      return {
        ctrl: [pp[0], pp[1], pp[2]],
        rot: qg[op] ? op : 1,
        w: gp,
        h: Zp,
        d: Tp,
        cu: zp[0],
        cv: zp[1]
      }
    }

    function Wg(pp, op) {
      return "reactor" === pp ? [Math.floor((op - 1) / 2), 0] : [0, 0]
    }

    function cg(pp, op, gp, Zp, Tp) {
      let zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pp.rot;
      if (gp === pp.w && Zp === pp.h && Tp === pp.d && zp === pp.rot) return pp;
      const [Op] = Wg(op, pp.w);
      if (pp.cu === Op && pp.cv <= 1) return mg(pp.ctrl, zp, gp, Zp, Tp, Wg(op, gp));
      const Dp = (pp, op) => Math.max(1, Math.min(op, pp));
      return mg(pp.ctrl, zp, gp, Zp, Tp, [Dp(pp.cu, gp - 2), 0 === pp.cv ? 0 : Dp(pp.cv, Zp - 2)])
    }
    const Gg = 11,
      wg = 2 * Gg + 1;
    new Uint8Array(wg * wg * wg);

    function Pg(pp) {
      return pp.w * pp.h * pp.d
    }

    function Hg(pp) {
      const op = Xg(pp.rot);
      return [pp.ctrl[0] - op[0] * pp.cu, pp.ctrl[1] - pp.cv, pp.ctrl[2] - op[2] * pp.cu]
    }

    function ug(pp) {
      return pp.cv * pp.d * pp.w + pp.cu
    }

    function Yg(pp, op) {
      const gp = op % pp.w,
        Zp = Math.floor(op / pp.w) % pp.d;
      return [gp, Math.floor(op / (pp.w * pp.d)), Zp]
    }

    function xg(pp, op) {
      const [gp, Zp, Tp] = Yg(pp, op), zp = Hg(pp), Op = ng(pp.rot), Dp = Xg(pp.rot);
      return [zp[0] + Dp[0] * gp - Op[0] * Tp, zp[1] + Zp, zp[2] + Dp[2] * gp - Op[2] * Tp]
    }

    function Qg(pp, op) {
      const gp = Hg(pp),
        Zp = ng(pp.rot),
        Tp = Xg(pp.rot),
        zp = op[0] - gp[0],
        Op = op[2] - gp[2],
        Dp = zp * Tp[0] + Op * Tp[2],
        ap = -(zp * Zp[0] + Op * Zp[2]),
        Bp = op[1] - gp[1];
      return Dp < 0 || Dp >= pp.w || Bp < 0 || Bp >= pp.h || ap < 0 || ap >= pp.d ? -1 : (Bp * pp.d + ap) * pp.w + Dp
    }

    function Eg(pp, op) {
      if (op === ug(pp)) return "ctrl";
      const [gp, Zp, Tp] = Yg(pp, op), zp = 0 === Zp || Zp === pp.h - 1, Op = Number(0 === gp || gp === pp.w - 1) + Number(zp) + Number(0 === Tp || Tp === pp.d - 1);
      return Op >= 2 ? "edge" : 1 === Op ? zp ? "cap" : "wall" : "inside"
    }

    function hg(pp, op) {
      const [gp, Zp, Tp] = Yg(pp, op);
      return 0 === gp || gp === pp.w - 1 || 0 === Zp || Zp === pp.h - 1 || 0 === Tp || Tp === pp.d - 1 ? -1 : ((Zp - 1) * (pp.d - 2) + (Tp - 1)) * (pp.w - 2) + (gp - 1)
    }

    function tg(pp, op) {
      const gp = pp.w - 2,
        Zp = pp.d - 2,
        Tp = op % gp + 1,
        zp = Math.floor(op / gp) % Zp + 1;
      return ((Math.floor(op / (gp * Zp)) + 1) * pp.d + zp) * pp.w + Tp
    }

    function eg(pp, op) {
      const gp = Rg(op);
      return "reactor" === pp && gp === Bg ? ig : gp
    }

    function fg(pp, op, gp) {
      const Zp = "ctrl" === op ? Rg(gp) : eg(pp, gp);
      return ("reactor" === pp ? rg : dg)[op].includes(Zp) ? "ok" : "Air" === Zp ? "missing" : kg(pp, gp) ? "wrong" : "blocked"
    }

    function Kg(pp, op) {
      return "battery" === pp ? lg : "inside" === op ? null : function(pp, op) {
        if ("inside" === op || "ctrl" === op || "battery" === pp) return null;
        return "edge" === op ? ig : Ug
      }(pp, op)
    }
    const Ng = {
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
      pZ = "Collider",
      oZ = "Laser",
      gZ = "Star Alloy",
      ZZ = "Glow Dust",
      TZ = [pZ, "_Collider Focus"];

    function zZ(pp) {
      return TZ.indexOf(Rg(pp))
    }

    function OZ(pp) {
      return Rg(pp) === oZ
    }

    function DZ(pp) {
      return [
        [pp[0], pp[1], pp[2]],
        [pp[0], pp[1] + 1, pp[2]]
      ]
    }
    const aZ = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function BZ(pp, op, gp) {
      const Zp = aZ[op];
      return [pp[0] + Zp[0] * gp, pp[1], pp[2] + Zp[2] * gp]
    }

    function IZ(pp, op) {
      if (op[1] !== pp[1]) return null;
      const gp = op[0] - pp[0],
        Zp = op[2] - pp[2];
      if (0 !== gp === (0 !== Zp)) return null;
      const Tp = Math.abs(gp + Zp);
      if (Tp > Ng.LASER_D) return null;
      return {
        dir: Zp < 0 ? 0 : gp > 0 ? 1 : Zp > 0 ? 2 : 3,
        Wa: Tp
      }
    }

    function lZ(pp, op, gp) {
      const Zp = op => Math.abs(pp[0] - op[0]) <= 1 && Math.abs(pp[1] - op[1]) <= 1;
      return Zp(op) || Zp(gp)
    }

    function bZ(pp, op) {
      return function(pp, op, gp, Zp) {
        return [0, 1, 2, 3].map((Tp => {
          for (let zp = 1; zp <= Ng.LASER_D; zp++) {
            const Op = BZ(pp, Tp, zp);
            if (lZ([Op[0], Op[2]], op, gp) || !Zp(Op)) return !1
          }
          return !0
        }))
      }(DZ(pp)[1], op.spawnXZ, op.coreXZ, (pp => pp[1] >= zg.r && pp[1] < zg.r + zg.t && pp[0] >= op.minXZ[0] && pp[0] <= op.maxXZ[0] && pp[2] >= op.minXZ[1] && pp[2] <= op.maxXZ[1]))
    }
    const jZ = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function qZ(pp) {
      return Math.max(48 + 16 * pp, Up(pp).machineAllowance)
    }
    const CZ = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function iZ(pp) {
      const op = pp.split("|")[0];
      return CZ.includes(op) ? "Solar Panel" : op === Dg.b ? "Fluid Pipe" : zZ(op) >= 0 ? "Collider" : (gp = op, jZ.includes(gp) ? op : null);
      var gp
    }
    const UZ = "buildAFactory2Game:solarPanelDescription";
    const rZ = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function dZ(pp, op) {
      var gp;
      return null !== (gp = rZ.find((gp => {
        var Zp;
        return (null !== (Zp = pp.level(gp)) && void 0 !== Zp ? Zp : 0) >= op
      }))) && void 0 !== gp ? gp : null
    }
    const VZ = "buildAFactory2Game:";
    let vZ = null;
    const SZ = {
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
      RZ = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      FZ = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      AZ = {
        "Loot Chest": `${VZ}lookRuinChestName`
      };

    function yZ(pp, op) {
      var gp, Zp, Tp;
      let zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : op;
      if ("Solar Panel" === iZ(op)) return {
        name: (0, Yp.Od)(pp.displayName("Solar Panel")),
        detail: UZ,
        detailItem: null
      };
      const Op = op.endsWith(" Ore"),
        ap = (vZ ??= new Set([...Object.keys((0, Og.h)()), ...Object.keys((0, Dg.q)())].map((pp => pp.split("|")[0]))), vZ).has(op),
        Bp = Op || ap ? null : function(pp) {
          var op;
          return pp.endsWith(" Log") && !pp.startsWith("Barkless ") ? "lookLog" : pp.endsWith(" Sapling") ? "lookSapling" : pp.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (op = SZ[pp]) && void 0 !== op ? op : null
        }(op);
      if (!pp.isBlock(op) || !Op && !ap && null === Bp) return null;
      const Ip = null !== (gp = AZ[op]) && void 0 !== gp ? gp : (0, Yp.Sb)(op, null !== (Zp = pp.displayName(zp)) && void 0 !== Zp ? Zp : pp.displayName(op));
      if (null !== Bp) return {
        name: Ip,
        detail: `${VZ}${Bp}`,
        detailItem: null
      };
      const lp = null !== (Tp = RZ[op]) && void 0 !== Tp ? Tp : Dp() ? FZ[op] : void 0;
      if (ap && void 0 !== lp) return {
        name: Ip,
        detail: `${VZ}${lp}`,
        detailItem: null
      };
      const bp = No[op];
      if (void 0 !== bp) return {
        name: Ip,
        detail: `${VZ}lookDeposit`,
        detailItem: (0, Yp.Sb)(bp, pp.displayName(bp))
      };
      const jp = pp.harvestLevel(op);
      if (Op && "rock" === pp.harvestType(op) && 0 !== jp) {
        const op = dZ(pp, null !== jp && void 0 !== jp ? jp : 0);
        if (op === rZ[0]) return {
          name: Ip,
          detail: `${VZ}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== op) return {
          name: Ip,
          detail: `${VZ}lookPickaxe`,
          detailItem: (0, Yp.Sb)(op, pp.displayName(op))
        }
      }
      return {
        name: Ip,
        detail: (0, Yp.Od)(pp.description(op)),
        detailItem: null
      }
    }

    function sZ(pp) {
      return pp < zg.r - 24
    }
    const JZ = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const LZ = "Wrench",
      kZ = "Nova Wrench";

    function MZ(pp) {
      return pp === LZ || pp === kZ
    }
    const nZ = [...zg.N, "Belt Lift", "Belt Drop"];
    const XZ = ["Belt Lift", "Belt Drop"],
      mZ = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function WZ(pp) {
      return pp.split("|")[0]
    }

    function cZ(pp) {
      const op = /\|rot(\d)/.exec(pp);
      return op ? Number(op[1]) : 1
    }

    function GZ(pp) {
      return pp % 4 + 1
    }

    function wZ(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === op && "" === gp ? pp : `${pp}|meta|rot${op}${gp}`
    }

    function PZ(pp) {
      return WZ(pp) === zg.C ? (0, zg.X)(pp) ? "gateRight" : "gateLeft" : (0, zg.ab)(pp)
    }

    function HZ(pp) {
      const op = WZ(pp),
        gp = cZ(pp);
      if (zg.N.includes(op)) return (0, zg.R)(op, GZ(gp), null);
      if (op === zg.k) return (0, zg.eb)(GZ(gp), (0, zg.Z)(pp));
      if (op === zg.G) {
        const Zp = mZ[(0, zg.ab)(pp)];
        return null === Zp ? wZ(op, GZ(gp)) : wZ(op, gp, zg.K[Zp])
      }
      return op === zg.C ? (0, zg.X)(pp) ? wZ(op, GZ(gp)) : wZ(op, gp, zg.n) : ag.b.includes(op) && !XZ.includes(op) || gg(op) ? wZ(op, GZ(gp)) : null
    }

    function uZ(pp) {
      return ag.b.includes(pp) || gg(pp) || null !== iZ(pp)
    }

    function YZ(pp) {
      return "Solar Panel" === iZ(pp)
    }
    const xZ = "buildAFactory2Game:",
      QZ = {
        leftFront: `${xZ}lookSplitDetail_leftFront`,
        frontRight: `${xZ}lookSplitDetail_frontRight`,
        gateRight: `${xZ}lookGateDetail_gateRight`
      };

    function EZ(pp, op) {
      var gp;
      let Zp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Tp = PZ(pp),
        zp = null === Tp ? null : `${xZ}${Tp.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${Tp}`,
        Op = null === Tp ? null : null !== (gp = QZ[Tp]) && void 0 !== gp ? gp : null;
      if (MZ(op) && Zp) {
        const gp = WZ(pp);
        return op === kZ && Dp() && function(pp) {
          return nZ.includes(WZ(pp))
        }(pp) ? {
          mode: zp,
          detail: Op,
          next: `${xZ}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: zp,
          detail: Op,
          next: uZ(gp) && !YZ(gp) ? `${xZ}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const ap = MZ(op) ? HZ(pp) : null;
      if (null === ap) return {
        mode: zp,
        detail: Op,
        next: null,
        nextState: null
      };
      const Bp = PZ(ap);
      return null === Bp || cZ(ap) !== cZ(pp) ? {
        mode: zp,
        detail: Op,
        next: `${xZ}lookWrenchTurn`,
        nextState: null
      } : {
        mode: zp,
        detail: Op,
        next: `${xZ}lookWrenchNext`,
        nextState: `${xZ}lookWrenchState_${Bp}`
      }
    }
    const hZ = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const tZ = "Arc Caster",
      eZ = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      fZ = (Object.values(eZ), "Jet Chestplate"),
      KZ = "Nova Jet Chestplate",
      NZ = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      pT = Object.values(NZ);

    function oT(pp, op, gp) {
      return Math.min(function(pp) {
        return Dp() && lp(pp) >= 5 ? 20 : 10
      }(gp), Math.floor(function(pp, op) {
        return Math.max(0, pp) + (Dp() ? Math.max(0, op) : 0)
      }(pp, op) / 5))
    }

    function gT(pp, op, gp) {
      const Zp = oT(op, gp, pp),
        Tp = lp(pp),
        zp = (Tp >= 3 ? 55 : Tp >= 1 ? 50 : pp >= 8 ? 45 : 30) + Zp,
        Op = Math.max(100 + Zp, 2 * zp);
      return {
        arcDamage: zp,
        arcPierce: pp >= 7 ? 2 : 1,
        arcChain: pp >= 10,
        barrierMax: (Tp >= 4 ? 100 : Tp >= 2 ? 90 : pp >= 9 ? 80 : pp >= 6 ? 60 : 40) + 5 * Zp,
        barrierRegenPerS: Tp >= 5 ? 20 : pp >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * Zp,
        novaShieldRegenPerS: 32,
        bladeDamage: Op,
        bladePunch: Math.round(.5 * Op),
        forgeRank: Zp
      }
    }
    const ZT = {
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
    var TT = gp(41629),
      zT = gp(4281),
      OT = gp(4273),
      DT = gp(18),
      aT = gp(2147),
      BT = gp(1401),
      IT = gp(1415),
      lT = gp(1396),
      bT = gp.n(lT);

    function jT(pp) {
      return !0 === pp.field
    }
    const qT = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function CT(pp) {
      return qT.has(pp) ? `buildAFactory2Game:itemPlural_${(0,Yp.Id)(pp)}` : null
    }
    var iT = gp(1521),
      UT = gp(1875),
      rT = gp(2759),
      dT = gp(2552),
      VT = gp(1901),
      vT = gp(41621),
      ST = gp(20),
      RT = gp(41616),
      FT = gp(45343);
    const AT = "baf2QuestView",
      yT = "baf2PlayerY",
      sT = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class JT {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = pp, this.view = {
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
      set(pp, op) {
        var gp, Zp, Tp, zp, Op, Dp, ap, Bp;
        const Ip = JSON.stringify(pp.baf2QuestName) === JSON.stringify(this.view.name),
          lp = new Set(this.view.rows.filter((pp => pp.done)).map((pp => pp.id))),
          bp = new Set(this.view.rows.filter((pp => pp.justFinished)).map((pp => pp.id))),
          jp = pp.baf2QuestSide,
          qp = null !== jp && !0 === pp.baf2QuestSideFocus;
        let Cp = !1,
          ip = 0;
        const Up = pp.baf2QuestSteps.map((pp => {
            const op = cT(pp, sT.has(pp[0]) ? pp[0] : "" + ip++),
              gp = Ip && op.done && !lp.has(op.id);
            return op.justFinished = gp || Ip && op.done && bp.has(op.id), Cp ||= gp, op
          })),
          rp = WT(Up);
        rp >= 0 && !qp && (Up[rp].current = !0);
        const dp = !Ip && null !== pp.baf2QuestName,
          Vp = JSON.stringify(jp && [jp[0], jp[1]]),
          vp = Vp === JSON.stringify(null !== (gp = null === (Zp = this.view.side) || void 0 === Zp ? void 0 : Zp.name) && void 0 !== gp ? gp : null),
          Sp = null !== jp && !this.sidesSeen.has(Vp);
        Sp && this.sidesSeen.add(Vp), this.serverTutorial = null !== (Tp = pp.baf2QuestTutorial) && void 0 !== Tp ? Tp : "on", (null !== (zp = pp.baf2QuestTutorialSeq) && void 0 !== zp ? zp : 0) >= this.pickSeq && this.endPick();
        const Rp = !Ip || !vp || pp.baf2QuestTier !== this.view.tier;
        this.view = {
          name: pp.baf2QuestName,
          rows: Up,
          reward: pp.baf2QuestReward,
          goal: pp.baf2QuestGoal,
          pulse: this.view.pulse + (Cp || dp ? 1 : 0),
          itemNames: op,
          side: jp && {
            name: [jp[0], jp[1]],
            row: {
              ...cT(jp[2], "side"),
              current: qp
            },
            goal: null !== (Op = jp[3]) && void 0 !== Op ? Op : null
          },
          sideCameUpAt: Sp ? Date.now() : this.view.sideCameUpAt,
          tier: pp.baf2QuestTier,
          core: pp.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Dp = pp.baf2QuestAlso) && void 0 !== Dp ? Dp : [],
          depth: null !== (ap = pp.baf2QuestDepth) && void 0 !== ap ? ap : null,
          tutorial: null !== (Bp = this.pickedTutorial) && void 0 !== Bp ? Bp : this.serverTutorial,
          tutorialKnown: !0
        }, this.Zl(), Cp && this.scheduleClear(), Rp && this.requestBook()
      }
      setTutorial(pp) {
        return this.endPick(), this.pickedTutorial = pp, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Zl()
        }), FT.b), this.view = {
          ...this.view,
          tutorial: pp
        }, this.Zl(), this.pickSeq
      }
      onPlayerY(pp) {
        const op = Math.floor(pp);
        op !== this.playerY && (this.playerY = op, this.view.depth && ST.e.Zl(yT, op))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(pp) {
        this.view = {
          ...this.view,
          chapters: pp.baf2BookChapters
        }, this.Zl()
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
            rows: this.view.rows.map((pp => pp.justFinished ? {
              ...pp,
              justFinished: !1
            } : pp))
          }, this.Zl()
        }), 2400)
      }
      Zl() {
        ST.e.Zl(AT, this.view, !0)
      }
    }

    function LT(pp, op) {
      return pp.sideCameUpAt > 0 && op - pp.sideCameUpAt < 2400
    }

    function kT(pp) {
      return (null === pp.name || MT(pp)) && null === pp.side && null !== pp.chapters
    }

    function MT(pp) {
      var op;
      return "quest_forgeOngoing" === (null === (op = pp.name) || void 0 === op ? void 0 : op[0])
    }

    function nT(pp) {
      return pp.filter((pp => !sT.has(pp.key)))
    }

    function XT(pp) {
      return pp.key.startsWith("stepCraft")
    }

    function mT(pp, op) {
      const gp = new Set,
        Zp = pp.side ? [...pp.rows, pp.side.row] : pp.rows;
      for (const zp of Zp)
        if (!zp.done) {
          !zp.item || op && !XT(zp) || gp.add(zp.item);
          for (const [pp, op, Zp] of null !== (Tp = zp.chips) && void 0 !== Tp ? Tp : []) {
            var Tp;
            op < Zp && gp.add(pp)
          }
        } return gp
    }

    function WT(pp) {
      const op = pp.findIndex((pp => !pp.done && !pp.away));
      return op >= 0 ? op : pp.findIndex((pp => !pp.done))
    }

    function cT(pp, op) {
      let [gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp] = pp;
      return {
        id: op,
        key: gp,
        params: Zp,
        item: Tp,
        amount: zp,
        total: Op,
        done: Dp,
        chips: null !== ap && void 0 !== ap ? ap : null,
        current: !1,
        away: !0 === Bp,
        madeFor: null !== Ip && void 0 !== Ip ? Ip : [],
        also: null !== lp && void 0 !== lp ? lp : [],
        justFinished: !1
      }
    }
    const GT = "baf2QuestItems",
      wT = new Set;
    let PT = new Set,
      HT = null;

    function uT(pp) {
      var op;
      const gp = Lp(pp.tutorial),
        Zp = gp ? mT(pp, !0) : wT;
      "inventory" === (null === (op = BT.b.topDialog()) || void 0 === op ? void 0 : op.menu) ? (HT = null, (0, RT.t)(Zp)) : HT = Zp;
      const Tp = gp ? mT(pp, !1) : wT;
      (0, vT.d)(Tp, PT) || (PT = Tp, ST.e.Zl(GT, PT))
    }

    function YT() {
      const pp = ST.e.subscribe(AT, uT),
        op = ST.e.subscribe("appManagerUpdated|menuStack", (pp => {
          "inventory" === (0, IT.r)(pp) && (() => {
            if (HT) {
              const pp = HT;
              HT = null, (0, RT.t)(pp)
            }
          })()
        }));
      return () => {
        ST.e.unsubscribe(pp), ST.e.unsubscribe(op)
      }
    }

    function xT() {
      return (0, VT.b)(GT, (() => PT))
    }
    var QT = gp(65445);
    const ET = [{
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

    function hT(pp, op) {
      return [`Deposit Seed (${pp})`, {
        item: No[`${pp} Deposit`],
        amount: op
      }]
    }
    const tT = Object.fromEntries([hT("Coal", 8), hT("Iron", 8), hT("Copper", 8), hT("Gold", 6), hT("Voltite", 4), hT("Uranium", 4)]),
      eT = "Relay Coil",
      fT = new Map;

    function KT(pp) {
      let op = fT.get(pp);
      if (!op) {
        const gp = Math.max(1, pp);
        op = ET.filter((pp => {
          var op;
          return gp >= pp.fromTier && gp <= (null !== (op = pp.untilTier) && void 0 !== op ? op : 1 / 0)
        })).map((pp => pp.later && gp >= pp.later.tier ? {
          ...pp,
          weight: pp.later.weight
        } : pp)), fT.set(pp, op)
      }
      return op
    }

    function NT(pp) {
      return KT(pp).some((pp => {
        let {
          item: op
        } = pp;
        return op === eT
      }))
    }

    function pz(pp) {
      return pp.startsWith("Deposit Seed (")
    }

    function oz(pp, op) {
      const gp = KT(pp);
      return op ? gp.filter((pp => op(pp.item))) : gp
    }

    function gz(pp) {
      return pp.reduce(((pp, op) => pp + op.weight), 0)
    }

    function Zz(pp, op) {
      const gp = oz(pp, op),
        Zp = gz(gp);
      return gp.map((pp => ({
        find: pp,
        chance: pp.weight / Zp
      })))
    }
    const Tz = 6e4,
      zz = new Intl.NumberFormat("en-US");

    function Oz(pp, op) {
      const gp = pp >= 10 ? Math.round(pp) : Math.round(10 * pp) / 10;
      return 0 === gp ? "0" : `${op}${zz.format(gp)}`
    }

    function Dz(pp) {
      return pp < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? zz.format(pp) : pp < 1e6 ? `${pp<1e5?Math.floor(pp/100)/10:Math.floor(pp/1e3)}k` : Math.floor(pp / 1e5) / 10 + "M"
    }

    function az(pp) {
      return pp < 0 ? "\u2212" + -pp : String(pp)
    }

    function Bz(pp, op) {
      const gp = Math.max(1, Math.round(op));
      if (gp < 60) return pp("buildAFactory2Game:durationSeconds", {
        seconds: String(gp)
      });
      const Zp = Math.round(gp / 60);
      if (Zp < 60) return pp("buildAFactory2Game:durationMinutes", {
        minutes: String(Zp)
      });
      const Tp = String(Math.floor(Zp / 60));
      return Zp % 60 === 0 ? pp("buildAFactory2Game:durationWholeHours", {
        hours: Tp
      }) : pp("buildAFactory2Game:durationHours", {
        hours: Tp,
        minutes: String(Zp % 60)
      })
    }
    var Iz = gp(65450),
      lz = gp(1620);

    function bz(pp, op) {
      return null !== pp && pp > op + 1
    }

    function jz(pp) {
      const op = 100 * pp;
      return String(op <= 0 || op >= 1 ? Math.round(op) : Math.max(.1, Math.round(10 * op) / 10))
    }

    function qz(pp) {
      let {
        item: op,
        amount: gp
      } = pp;
      return (0, lz.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, lz.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, lz.jsx)(rT.b, {
            itemName: op,
            amount: 0
          })
        }), gp > 1 && (0, lz.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", gp]
        })]
      })
    }

    function Cz(pp) {
      let {
        label: op,
        names: gp
      } = pp;
      const [Tp, zp] = (0, Zp.useState)(!1), Op = gp.join(" / ");
      return (0, lz.jsxs)(lz.Fragment, {
        children: [(0, lz.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Op,
          "aria-expanded": Tp,
          onClick: () => {
            zp(!Tp)
          },
          children: op
        }), Tp && (0, lz.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Op
        })]
      })
    }

    function iz(pp) {
      let {
        tier: op
      } = pp;
      const {
        t: gp
      } = (0, iT.D)(), {
        key: Zp,
        params: Tp
      } = jp(op, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), zp = gp(`buildAFactory2Game:${Zp}`, Tp);
      return (0, lz.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, lz.jsx)(UT.e, {
          name: "lock"
        }), zp]
      })
    }
    const Uz = (0, Zp.createContext)(null);

    function rz() {
      const {
        t: pp
      } = (0, iT.D)(), op = (0, Zp.useContext)(Uz);
      return (0, Zp.useEffect)((() => null === op || void 0 === op ? void 0 : op()), [op]), (0, lz.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: pp("buildAFactory2Game:recipeForQuest"),
        "aria-label": pp("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function dz(pp) {
      let {
        title: op,
        count: gp,
        children: Tp,
        startOpen: zp = !0
      } = pp;
      const {
        t: Op
      } = (0, iT.D)(), [Dp, ap] = (0, Zp.useState)((() => zp && !(0, Iz.c)())), [Bp, Ip] = (0, Zp.useState)(0), lp = (0, Zp.useCallback)((() => (Ip((pp => pp + 1)), () => {
        Ip((pp => pp - 1))
      })), []);
      return (0, lz.jsxs)("div", {
        className: bT()("Baf2Recipes", {
          Open: Dp
        }),
        children: [(0, lz.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            ap(!Dp)
          },
          "aria-expanded": Dp,
          children: [Op("buildAFactory2Game:recipesToggle", {
            title: op,
            count: String(gp)
          }), (0, lz.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Dp ? "\u25be" : "\u25b8"
          })]
        }), Dp && (0, lz.jsxs)(Uz.Provider, {
          value: lp,
          children: [(0, lz.jsx)("ul", {
            className: "Baf2RecipeList",
            children: Tp
          }), Bp > 0 && (0, lz.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, lz.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Op("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const Vz = "buildAFactory2Game:",
      vz = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const Sz = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      Rz = {
        "Uranium Grit": zp,
        "Raw Uranium": zp
      };

    function Fz(pp) {
      var op;
      return null !== (op = Rz[pp]) && void 0 !== op ? op : Math.max(To(pp), Sz[pp] ? To(Sz[pp]) : 1, function(pp) {
        const op = Tp.findIndex((op => op.cost.some((op => op.item === pp))));
        return op > zp ? op : 1
      }(pp))
    }

    function Az(pp, op) {
      return yz(op) ? Fz(op) : function(pp) {
        if (vz.has(pp)) return 1;
        const op = Tp.findIndex((op => op.newDeposits.some((op => {
          let {
            block: gp
          } = op;
          return gp === pp
        }))));
        return op < 0 ? 1 : op + 1
      }(pp)
    }

    function yz(pp) {
      return pp in Rz || lp(Fz(pp)) > 0
    }

    function sz(pp, op) {
      return Yo(pp, {
        coupled: !1,
        taught: null,
        atomic: Dp() && op >= 11
      }).recipes
    }

    function Jz(pp, op) {
      const gp = bp(pp, op, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lp(pp) > 0);
      return "open" === gp || "locked" === gp
    }

    function Lz(pp, op) {
      return pp.map(((pp, gp) => ({
        value: pp,
        idx: gp,
        tier: op(pp)
      }))).sort(((pp, op) => pp.tier - op.tier || pp.idx - op.idx)).map((pp => {
        let {
          value: op
        } = pp;
        return op
      }))
    }

    function kz(pp, op, gp) {
      const Zp = bp(pp, op);
      if ("hidden" === Zp || "open" === Zp) return null;
      if ("teaser" === Zp) return {
        tag: {
          translationKey: `${Vz}${gp?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${Vz}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const Tp = jp(pp, {
          tier: gp ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        zp = jp(pp, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${Vz}${Tp.key}`,
          params: Tp.params
        },
        reason: {
          translationKey: `${Vz}${zp.key}`,
          params: zp.params
        }
      }
    }

    function Mz(pp) {
      return !pz(pp)
    }

    function nz(pp) {
      let {
        seconds: op
      } = pp;
      const {
        t: gp
      } = (0, iT.D)();
      return (0, lz.jsx)(dz, {
        title: gp("buildAFactory2Game:recipesCuts", {
          seconds: op
        }),
        count: 1,
        children: (0, lz.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, lz.jsx)(qz, {
            item: "Maple Sapling",
            amount: 1
          }), (0, lz.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, lz.jsx)(qz, {
            item: "Maple Log",
            amount: 1
          }), (0, lz.jsx)("span", {
            className: "Baf2RecipeName",
            children: gp("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function Xz(pp) {
      let {
        fertilised: op
      } = pp;
      const {
        t: gp
      } = (0, iT.D)();
      return (0, lz.jsxs)(dz, {
        title: gp("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, lz.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, lz.jsx)(qz, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, lz.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, lz.jsx)(qz, {
            item: "Wheat",
            amount: 1
          }), (0, lz.jsx)(qz, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, lz.jsx)("span", {
            className: "Baf2RecipeName",
            children: gp("buildAFactory2Game:recipeField")
          })]
        }), (0, lz.jsxs)("li", {
          className: bT()("Baf2Recipe", {
            InUse: op
          }),
          children: [(0, lz.jsx)(qz, {
            item: "Fertiliser",
            amount: 1
          }), (0, lz.jsx)("span", {
            className: "Baf2RecipeName",
            children: gp("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function mz(pp) {
      let {
        tier: op,
        seconds: gp
      } = pp;
      const {
        t: Zp
      } = (0, iT.D)(), Tp = function(pp) {
        return pp >= 5 ? Co : qo
      }(op);
      return (0, lz.jsx)(dz, {
        title: Zp("buildAFactory2Game:recipesBringsUp", {
          seconds: gp
        }),
        count: Tp.length,
        children: Tp.map((pp => {
          let {
            item: op,
            chance: gp
          } = pp;
          return (0, lz.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, lz.jsx)(qz, {
              item: op,
              amount: 1
            }), (0, lz.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, QT.f)(Zp, op)
            }), (0, lz.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Zp("buildAFactory2Game:recipeChance", {
                percent: jz(gp)
              })
            })]
          }, op)
        }))
      })
    }

    function Wz(pp) {
      let {
        tier: op,
        seconds: gp,
        noSeeds: Zp
      } = pp;
      const {
        t: Tp
      } = (0, iT.D)(), zp = xT(), Op = Zz(op, Zp ? Mz : void 0), Dp = Zp && Zz(op).length > Op.length, ap = NT(op);
      return (0, lz.jsxs)(dz, {
        title: Tp("buildAFactory2Game:recipesRecycles", {
          seconds: gp
        }),
        count: Op.length,
        children: [Op.map((pp => {
          let {
            find: op,
            chance: gp
          } = pp;
          return (0, lz.jsxs)("li", {
            className: "Baf2Recipe",
            children: [zp.has(op.item) && (0, lz.jsx)(rz, {}), (0, lz.jsx)(qz, {
              item: op.item,
              amount: op.amount
            }), (0, lz.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, QT.f)(Tp, op.item)
            }), (0, lz.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Tp("buildAFactory2Game:recipeChance", {
                percent: jz(gp)
              })
            })]
          }, op.item)
        })), Dp && (0, lz.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, lz.jsx)("span", {
            className: "Baf2RecipeName",
            children: Tp("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), ap && (0, lz.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, lz.jsx)("span", {
            className: "Baf2RecipeName",
            children: Tp("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function cz(pp) {
      let {
        tier: op,
        seconds: gp
      } = pp;
      const {
        t: Zp
      } = (0, iT.D)(), Tp = Object.entries(tT).filter((pp => {
        let [, {
          item: gp
        }] = pp;
        return Jz(Fz(gp), op, yz(gp))
      }));
      return (0, lz.jsx)(dz, {
        title: Zp("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: gp
        }),
        count: Tp.length,
        children: Tp.map((pp => {
          let [op, {
            item: gp,
            amount: Tp
          }] = pp;
          return (0, lz.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, lz.jsx)(qz, {
              item: op,
              amount: 1
            }), (0, lz.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, lz.jsx)(qz, {
              item: gp,
              amount: Tp
            }), (0, lz.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, QT.f)(Zp, gp)
            })]
          }, op)
        }))
      })
    }

    function Gz(pp) {
      let {
        tier: op,
        seconds: gp
      } = pp;
      const {
        t: Zp
      } = (0, iT.D)(), Tp = xT(), zp = Lz(Object.entries(No).filter((pp => {
        let [gp, Zp] = pp;
        return Jz(Az(gp, Zp), op, yz(Zp))
      })), (pp => {
        let [op, gp] = pp;
        return Az(op, gp)
      }));
      return (0, lz.jsx)(dz, {
        title: Zp("buildAFactory2Game:recipesDigs", {
          seconds: gp
        }),
        count: zp.length,
        children: zp.map((pp => {
          let [gp, zp] = pp;
          const Op = Az(gp, zp),
            Dp = Op > op ? Op : null,
            ap = pg[gp],
            Bp = null === Dp && Tp.has(zp);
          return (0, lz.jsxs)("li", {
            className: bT()("Baf2Recipe", {
              Locked: null !== Dp,
              Far: bz(Dp, op)
            }),
            children: [Bp && (0, lz.jsx)(rz, {}), (0, lz.jsx)(qz, {
              item: gp,
              amount: 1
            }), (0, lz.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, lz.jsx)(qz, {
              item: zp,
              amount: 1
            }), (0, lz.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, QT.f)(Zp, zp)
            }), void 0 !== ap && (0, lz.jsx)("span", {
              className: "Baf2RecipeMore",
              children: Zp("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / ap)
              })
            }), null !== Dp && (0, lz.jsx)(iz, {
              tier: Dp
            })]
          }, gp)
        }))
      })
    }

    function wz(pp) {
      var op;
      let {
        def: gp,
        seconds: Zp
      } = pp;
      const {
        t: Tp
      } = (0, iT.D)();
      return (0, lz.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, lz.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (op = gp.fuels) && void 0 !== op ? op : []).map((pp => (0, lz.jsx)(qz, {
            item: pp,
            amount: 1
          }, pp))), (0, lz.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, lz.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, lz.jsx)(UT.e, {
              name: "bolt"
            }), Tp("buildAFactory2Game:recipePower", {
              power: zo(gp.powerMade),
              seconds: Zp
            })]
          })]
        })
      })
    }

    function Pz(pp) {
      let {
        def: op
      } = pp;
      const {
        t: gp
      } = (0, iT.D)();
      return (0, lz.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, lz.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, lz.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, lz.jsx)(UT.e, {
              name: "bolt"
            }), gp("buildAFactory2Game:recipeMixer", {
              cryo: Oz((0, Oo.F)(op, op.cryoMade), "")
            })]
          })
        })
      })
    }

    function Hz(pp) {
      let {
        def: op
      } = pp;
      const {
        t: gp
      } = (0, iT.D)();
      return (0, lz.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, lz.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, lz.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, lz.jsx)(UT.e, {
              name: "bolt"
            }), gp("buildAFactory2Game:recipeCondenser", {
              power: Oz((0, Oo.F)(op, op.powerPerOp), ""),
              water: Oz((0, Oo.F)(op, op.fluidMade), "")
            })]
          })
        })
      })
    }

    function uz(pp) {
      let {
        kind: op,
        def: gp,
        input: Zp,
        tier: Tp,
        noSeeds: zp = !1
      } = pp;
      const Op = String(gp.opMs / 1e3);
      return to(gp) ? (0, lz.jsx)(nz, {
        seconds: Op
      }) : gp.field ? (0, lz.jsx)(Xz, {
        fertilised: null !== Zp
      }) : gp.table ? (0, lz.jsx)(mz, {
        tier: Tp,
        seconds: Op
      }) : gp.recycles ? (0, lz.jsxs)(lz.Fragment, {
        children: [(0, lz.jsx)(Wz, {
          tier: Tp,
          seconds: Op,
          noSeeds: zp
        }), (0, lz.jsx)(cz, {
          tier: Tp,
          seconds: Op
        })]
      }) : ho(gp) ? (0, lz.jsx)(Gz, {
        tier: Tp,
        seconds: Op
      }) : void 0 !== gp.fluidMade ? (0, lz.jsx)(Hz, {
        def: gp
      }) : void 0 !== gp.cryoMade ? (0, lz.jsx)(Pz, {
        def: gp
      }) : void 0 !== gp.powerMade ? (0, lz.jsx)(wz, {
        def: gp,
        seconds: Op
      }) : (0, lz.jsx)(Yz, {
        kind: op,
        input: Zp,
        tier: Tp,
        seconds: Op
      })
    }

    function Yz(pp) {
      let {
        kind: op,
        input: gp,
        tier: Zp,
        seconds: Tp
      } = pp;
      const {
        t: zp
      } = (0, iT.D)(), Op = xT(), Dp = Lz(function(pp) {
        const op = new Map;
        for (const Tp of pp) {
          var gp, Zp;
          const pp = [Tp.output, Tp.outputAmount, Tp.inputAmount, null === (gp = Tp.bonus) || void 0 === gp ? void 0 : gp.item, null === (Zp = Tp.bonus) || void 0 === Zp ? void 0 : Zp.chance].join("|"),
            zp = op.get(pp);
          zp ? zp.inputs.push(Tp.input) : op.set(pp, {
            inputs: [Tp.input],
            inputAmount: Tp.inputAmount,
            output: Tp.output,
            outputAmount: Tp.outputAmount,
            bonus: Tp.bonus
          })
        }
        return [...op.values()]
      }(sz(op, Zp).filter(Zg)), (pp => Fz(pp.output))).filter((pp => Jz(Fz(pp.output), Zp, yz(pp.output))));
      return (0, lz.jsx)(dz, {
        title: zp("buildAFactory2Game:recipesEach", {
          seconds: Tp
        }),
        count: Dp.length,
        children: Dp.map((pp => {
          const op = null !== gp && pp.inputs.includes(gp),
            Tp = pp.inputs.length > 3 ? [op ? gp : pp.inputs[0]] : pp.inputs,
            Dp = Fz(pp.output) > Zp ? Fz(pp.output) : null,
            ap = null === Dp && Op.has(pp.output);
          return (0, lz.jsxs)("li", {
            className: bT()("Baf2Recipe", {
              InUse: op,
              Locked: null !== Dp,
              Far: bz(Dp, Zp)
            }),
            children: [ap && (0, lz.jsx)(rz, {}), Tp.map(((op, gp) => (0, lz.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [gp > 0 && (0, lz.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, lz.jsx)(qz, {
                item: op,
                amount: pp.inputAmount
              })]
            }, op))), Tp.length < pp.inputs.length && (0, lz.jsx)(Cz, {
              label: zp("buildAFactory2Game:recipeMore", {
                count: String(pp.inputs.length - Tp.length)
              }),
              names: pp.inputs.filter((pp => !Tp.includes(pp))).map((pp => (0, QT.f)(zp, pp)))
            }), (0, lz.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, lz.jsx)(qz, {
              item: pp.output,
              amount: pp.outputAmount
            }), (0, lz.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, QT.f)(zp, pp.output)
            }), pp.bonus && (0, lz.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [zp("buildAFactory2Game:recipeBonus", {
                percent: jz(pp.bonus.chance)
              }), (0, lz.jsx)(qz, {
                item: pp.bonus.item,
                amount: 1
              })]
            }), null !== Dp && (0, lz.jsx)(iz, {
              tier: Dp
            })]
          }, `${pp.output}|${pp.inputs[0]}`)
        }))
      })
    }

    function xz(pp) {
      let {
        taught: op,
        tier: gp
      } = pp;
      const {
        t: Zp
      } = (0, iT.D)(), Tp = xT(), zp = Lz(Object.values(Ho), (pp => pp.tier)).filter((pp => Jz(pp.tier, gp)));
      return (0, lz.jsx)(dz, {
        title: Zp("buildAFactory2Game:benchCanMake"),
        count: zp.length,
        startOpen: !1,
        children: zp.map((pp => {
          const zp = pp.tier > gp,
            Op = !zp && Tp.has(pp.output);
          return (0, lz.jsxs)("li", {
            className: bT()("Baf2Recipe", {
              InUse: pp.output === op,
              Locked: zp,
              Far: bz(zp ? pp.tier : null, gp)
            }),
            children: [Op && (0, lz.jsx)(rz, {}), (0, lz.jsx)(qz, {
              item: pp.output,
              amount: pp.outputAmount
            }), (0, lz.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, QT.f)(Zp, pp.output)
            }), (0, lz.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), pp.inputs.map((pp => (0, lz.jsx)(qz, {
              item: pp.item,
              amount: pp.amount
            }, pp.item))), zp && (0, lz.jsx)(iz, {
              tier: pp.tier
            })]
          }, pp.output)
        }))
      })
    }
    var Qz, Ez, hz, tz, ez;
    const fz = yo.Generator,
      Kz = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Nz = 1e3 * (null !== (Qz = fz.powerMade) && void 0 !== Qz ? Qz : 0) / fz.opMs,
      pO = Math.min(...(null !== (Ez = fz.fuels) && void 0 !== Ez ? Ez : []).map((pp => Ko[pp]))) / 1e3,
      oO = yo["Volt Engine"],
      gO = 1e3 * (null !== (hz = oO.powerMade) && void 0 !== hz ? hz : 0) / oO.opMs,
      ZO = Ko[null !== (tz = null === (ez = oO.fuels) || void 0 === ez ? void 0 : ez[0]) && void 0 !== tz ? tz : ""] / 1e3;

    function TO(pp) {
      let {
        item: op,
        label: gp,
        value: Zp,
        note: Tp,
        dim: zp
      } = pp;
      return (0, lz.jsxs)("li", {
        className: bT()("Baf2PowerRow", {
          Dim: zp
        }),
        children: [(0, lz.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, lz.jsx)(rT.b, {
            itemName: op,
            amount: 0
          })
        }), (0, lz.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, lz.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: gp
          }), Tp && (0, lz.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: Tp
          })]
        }), (0, lz.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: Zp
        })]
      })
    }

    function zO(pp, op, gp, Zp) {
      var Tp;
      const zp = void 0 === Zp ? yo[pp] : function(pp, op) {
          if (null === op) return pp;
          let gp = oo.get(op);
          return gp || (gp = {
            ...pp,
            powerPerOp: po(pp, op),
            farmMob: op
          }, oo.set(op, gp)), gp
        }(yo[pp], Zp),
        Op = op && zp.couplable ? mo(zp, gp) : zp;
      return 1e3 * (null !== (Tp = Op.powerPerOp) && void 0 !== Tp ? Tp : 0) / Op.opMs
    }

    function OO(pp) {
      var op, gp, Zp, Tp, zp, Op, Dp, ap;
      let {
        message: Bp
      } = pp;
      const {
        t: Ip
      } = (0, iT.D)(), lp = (pp, op) => Ip("buildAFactory2Game:powerPerSecond", {
        rate: Oz(pp, op)
      }), [bp, jp] = Bp.baf2PowerGenerators, qp = Bp.baf2PowerGeneratorFuel, Cp = Bp.baf2PowerSunPanels, ip = null !== (op = Bp.baf2PowerSunShare) && void 0 !== op ? op : 1, Up = Bp.baf2PowerVaults, rp = Bp.baf2PowerUsers, [dp, Vp] = null !== (gp = Bp.baf2PowerEngines) && void 0 !== gp ? gp : [0, 0], vp = null !== (Zp = Bp.baf2PowerEngineCells) && void 0 !== Zp ? Zp : 0, Sp = null !== (Tp = Bp.baf2PowerPads) && void 0 !== Tp ? Tp : 0, Rp = null !== (zp = Bp.baf2PowerCharge) && void 0 !== zp ? zp : 0, [Fp, Ap] = null !== (Op = Bp.baf2PowerReactors) && void 0 !== Op ? Op : [0, 0], [yp, sp] = null !== (Dp = Bp.baf2PowerBatteries) && void 0 !== Dp ? Dp : [0, 0];
      let Jp = Ip("buildAFactory2Game:powerEngineCells", {
        amount: String(vp)
      });
      vp > 0 && Vp > 0 && (Jp = Ip("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(vp),
        time: Bz(Ip, vp * ZO / Vp)
      }));
      let Lp = Ip("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(qp)
      });
      qp > 0 && jp > 0 && (Lp = Ip("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(qp),
        time: Bz(Ip, qp * pO / jp)
      }));
      const kp = bp + dp + Cp + Fp;
      return (0, lz.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, lz.jsxs)("section", {
          children: [(0, lz.jsxs)("h3", {
            children: [Ip("buildAFactory2Game:powerMaking"), (0, lz.jsx)("span", {
              children: lp(Bp.baf2PowerMadePerS, "+")
            })]
          }), (0, lz.jsxs)("ul", {
            children: [0 === kp && (0, lz.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Ip("buildAFactory2Game:powerNoMakers")
            }), bp > 0 && (0, lz.jsx)(TO, {
              item: "Generator",
              label: `${(0,QT.f)(Ip,"Generator")} \xd7${bp}`,
              note: `${Ip("buildAFactory2Game:powerRunning",{amount:String(jp)})} \xb7 ${Lp}`,
              value: lp(jp * Nz, "+"),
              dim: 0 === jp
            }), dp > 0 && (0, lz.jsx)(TO, {
              item: "Volt Engine",
              label: `${(0,QT.f)(Ip,"Volt Engine")} \xd7${dp}`,
              note: `${Ip("buildAFactory2Game:powerRunning",{amount:String(Vp)})} \xb7 ${Jp}`,
              value: lp(Vp * gO, "+"),
              dim: 0 === Vp
            }), Cp > 0 && (0, lz.jsx)(TO, {
              item: "Solar Panel",
              label: `${(0,QT.f)(Ip,"Solar Panel")} \xd7${Cp}`,
              note: Ip(ip < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: lp(4 * Cp * ip, "+")
            }), Fp > 0 && (0, lz.jsx)(TO, {
              item: "Reactor Frame",
              label: `${Ip("buildAFactory2Game:powerReactors")} \xd7${Fp}`,
              note: Ip("buildAFactory2Game:powerRunning", {
                amount: String(Ap)
              }),
              value: lp(null !== (ap = Bp.baf2PowerReactorPerS) && void 0 !== ap ? ap : 0, "+"),
              dim: 0 === Ap
            })]
          })]
        }), (0, lz.jsxs)("section", {
          children: [(0, lz.jsxs)("h3", {
            children: [Ip("buildAFactory2Game:powerStorage"), (0, lz.jsx)("span", {
              children: zo(Bp.baf2PowerCap)
            })]
          }), (Up > 0 || yp > 0) && (0, lz.jsxs)("ul", {
            children: [Up > 0 && (0, lz.jsx)(TO, {
              item: "Charge Vault",
              label: `${(0,QT.f)(Ip,"Charge Vault")} \xd7${Up}`,
              value: `+${zo(8e3*Up)}`
            }), yp > 0 && (0, lz.jsx)(TO, {
              item: "Battery Cell",
              label: `${Ip("buildAFactory2Game:powerBatteries")} \xd7${yp}`,
              value: `+${zo(sp)}`
            })]
          })]
        }), (0, lz.jsxs)("section", {
          children: [(0, lz.jsxs)("h3", {
            children: [Ip("buildAFactory2Game:powerUsing"), (0, lz.jsx)("span", {
              children: lp(Bp.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, lz.jsxs)("ul", {
            children: [0 === rp.length && 0 === Sp && 0 === Rp && (0, lz.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Ip("buildAFactory2Game:powerNoUsers")
            }), rp.map((pp => {
              let [op, gp, Zp, Tp, zp = 1, Op] = pp, Dp = gp ? Ip(Kz[zp - 1], {
                name: (0, QT.f)(Ip, op)
              }) : (0, QT.f)(Ip, op);
              return void 0 !== Op && (Dp = Ip("buildAFactory2Game:powerFarmName", {
                name: Dp,
                mob: Ip(fp(Op))
              })), (0, lz.jsx)(TO, {
                item: op,
                label: `${Dp} \xd7${Zp}`,
                note: Ip("buildAFactory2Game:powerRunning", {
                  amount: String(Tp)
                }),
                value: Tp > 0 ? lp(Tp * zO(op, gp, zp, Op), "\u2212") : Ip("buildAFactory2Game:powerIdle"),
                dim: 0 === Tp
              }, `${op}|${gp}|${zp}|${Op}`)
            })), Sp > 0 && (0, lz.jsx)(TO, {
              item: "Charging Pad",
              label: `${(0,QT.f)(Ip,"Charging Pad")} \xd7${Sp}`,
              value: Ip("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), Rp > 0 && (0, lz.jsx)(TO, {
              item: "Homestead Core",
              label: Ip("buildAFactory2Game:powerCharge"),
              value: lp(Rp, "\u2212")
            }), Bp.baf2PowerStarved > 0 && (0, lz.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, lz.jsx)(UT.e, {
                name: "triangle-exclamation"
              }), Ip("buildAFactory2Game:powerStarved", {
                amount: String(Bp.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var DO = gp(6654),
      aO = gp(1954),
      BO = gp(41109);
    class IO extends BO.d {}

    function lO(pp, op) {
      const gp = () => {
          const gp = pp.get();
          if (!gp || !op) return gp;
          const [Zp, Tp, zp] = gp.baf2PowerAt;
          return Zp === op[0] && Tp === op[1] && zp === op[2] ? gp : null
        },
        [Tp, zp] = (0, Zp.useState)(gp);
      return (0, Zp.useEffect)((() => (zp(gp()), pp.subscribe((() => {
        zp(gp())
      })))), [pp, ...null !== op && void 0 !== op ? op : []]), Tp
    }

    function bO(pp) {
      return {
        stored: pp.baf2PowerStored,
        cap: pp.baf2PowerCap,
        madePerS: pp.baf2PowerMadePerS,
        usedPerS: pp.baf2PowerUsedPerS
      }
    }

    function jO(pp) {
      let {
        stored: op,
        cap: gp
      } = pp;
      return (0, lz.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, lz.jsx)("div", {
          style: {
            width: `${Math.min(100,100*op/Math.max(1,gp))}%`
          }
        })
      })
    }

    function qO(pp) {
      let {
        figures: op,
        labelled: gp = !1
      } = pp;
      const {
        t: Zp
      } = (0, iT.D)(), Tp = op.madePerS - op.usedPerS, {
        text: zp,
        draining: Op
      } = function(pp, op) {
        let {
          stored: gp,
          cap: Zp,
          madePerS: Tp,
          usedPerS: zp
        } = op;
        const Op = Tp - zp;
        return gp >= Zp ? {
          text: pp("buildAFactory2Game:powerFull"),
          draining: !1
        } : Op > .05 ? {
          text: pp("buildAFactory2Game:powerFullIn", {
            time: Bz(pp, (Zp - gp) / Op)
          }),
          draining: !1
        } : Op < -.05 ? {
          text: pp("buildAFactory2Game:powerEmptyIn", {
            time: Bz(pp, gp / -Op)
          }),
          draining: !0
        } : {
          text: pp("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(Zp, op);
      return (0, lz.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, lz.jsx)(jO, {
          stored: op.stored,
          cap: op.cap
        }), (0, lz.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, lz.jsx)("span", {
            children: Zp(gp ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: zo(op.stored),
              cap: zo(op.cap)
            })
          }), (0, lz.jsxs)("span", {
            className: bT()("Baf2PowerNet", {
              Draining: Op
            }),
            children: [Zp("buildAFactory2Game:powerPerSecond", {
              rate: Oz(Math.abs(Tp), Tp < 0 ? "\u2212" : "+")
            }), " \xb7 ", zp]
          })]
        })]
      })
    }

    function CO(pp) {
      let {
        stored: op,
        cap: gp,
        rates: Zp
      } = pp;
      const {
        t: Tp
      } = (0, iT.D)();
      return Zp ? (0, lz.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, lz.jsx)(qO, {
          figures: {
            stored: op,
            cap: gp,
            madePerS: Zp[0],
            usedPerS: Zp[1]
          },
          labelled: !0
        })
      }) : (0, lz.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, lz.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, lz.jsx)(jO, {
            stored: op,
            cap: gp
          }), (0, lz.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, lz.jsx)("span", {
              children: Tp("buildAFactory2Game:powerStoredLabelled", {
                stored: zo(op),
                cap: zo(gp)
              })
            })
          })]
        })
      })
    }

    function iO(pp) {
      let {
        store: op,
        close: gp
      } = pp;
      const {
        t: Zp
      } = (0, iT.D)(), Tp = lO(op);
      return (0, lz.jsx)(DO.c, {
        close: gp,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, lz.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, lz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, lz.jsxs)("div", {
              children: [(0, lz.jsx)("h2", {
                id: "baf2PowerTitle",
                children: Zp("buildAFactory2Game:powerTitle")
              }), (0, lz.jsx)("p", {
                children: Zp("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, lz.jsx)(aO.i, {
              onClick: gp
            })]
          }), Tp && (0, lz.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, lz.jsx)(qO, {
              figures: bO(Tp)
            }), (0, lz.jsx)(OO, {
              message: Tp
            })]
          })]
        })
      })
    }

    function UO(pp) {
      var op;
      let {
        kind: gp,
        def: Tp,
        Fg: zp,
        power: Op,
        stored: Dp,
        cap: ap
      } = pp;
      const {
        t: Bp
      } = (0, iT.D)(), Ip = lO(Op, zp), [lp, bp] = (0, Zp.useState)(!1);
      return (0, lz.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, lz.jsx)(uz, {
          kind: gp,
          def: Tp,
          input: null,
          tier: null !== (op = null === Ip || void 0 === Ip ? void 0 : Ip.baf2PowerTier) && void 0 !== op ? op : 1
        }), (0, lz.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: Bp("buildAFactory2Game:powerTitle")
        }), Ip && (0, lz.jsx)(qO, {
          figures: bO(Ip)
        }), !Ip && (0, lz.jsx)(CO, {
          stored: Dp,
          cap: ap,
          rates: null
        }), Ip && (0, lz.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            bp(!lp)
          },
          "aria-expanded": lp,
          children: Bp(lp ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Ip && lp && (0, lz.jsx)(OO, {
          message: Ip
        })]
      })
    }
    class rO {
      constructor(pp) {
        this.sendMessageToServer = pp, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(pp, op) {
        this.sendMessageToServer(pp, op)
      }
      sendIslandEdit(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = gp, this.send(pp, op), this.islandEdits.count
      }
      syncIslandEdits(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: gp
        } = this, Zp = op - gp.lastAtMs < FT.b;
        gp.count = Zp ? Math.max(gp.count, pp) : pp
      }
    }
    const dO = (0, Zp.createContext)(null);

    function VO() {
      const pp = (0, Zp.useContext)(dO);
      if (!pp) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return pp
    }

    function vO(pp, op) {
      return null !== op && void 0 !== op ? op : 1 === pp
    }

    function SO(pp, op) {
      return pp.every((pp => {
        var gp;
        let [Zp, , Tp] = pp;
        return !vO(Tp, null === (gp = op.get(Zp)) || void 0 === gp ? void 0 : gp.Ol)
      }))
    }

    function RO(pp, op, gp) {
      if (0 === pp.size) return pp;
      const Zp = new Map(pp);
      for (const [Tp, zp] of pp) {
        const pp = op.find((pp => {
          let [op] = pp;
          return op === Tp
        }));
        (!pp || zp.Ol === (1 === pp[2]) || zp.atMs < gp) && Zp.delete(Tp)
      }
      return Zp
    }

    function FO(pp) {
      var op;
      let {
        Fg: gp,
        input: Tp,
        drops: zp,
        seconds: Op
      } = pp;
      const {
        t: Dp
      } = (0, iT.D)(), ap = VO(), [Bp, Ip] = (0, Zp.useState)(new Map);
      (0, Zp.useEffect)((() => {
        zp && Ip((pp => RO(pp, zp, Date.now() - FT.b)))
      }), [zp]), (0, Zp.useEffect)((() => {
        const pp = function(pp, op) {
          let gp = null;
          for (const {
              atMs: Zp
            }
            of pp.values()) gp = null === gp ? Zp : Math.min(gp, Zp);
          return null === gp ? null : gp + op
        }(Bp, FT.b);
        if (null === pp || !zp) return;
        const op = setTimeout((() => {
          Ip((pp => RO(pp, zp, Date.now() - FT.b)))
        }), Math.max(0, pp - Date.now()) + 1);
        return () => {
          clearTimeout(op)
        }
      }), [Bp, zp]);
      const lp = Kp(Tp),
        bp = null !== lp && null !== zp && SO(zp, Bp),
        jp = function(pp, op, gp) {
          return null === pp || null === op || SO(op, gp) ? 0 : hp[Qp[pp]]
        }(lp, zp, Bp);
      return (0, lz.jsxs)(dz, {
        title: Dp("buildAFactory2Game:farmDropsTitle", {
          seconds: Op
        }),
        count: null !== (op = null === zp || void 0 === zp ? void 0 : zp.length) && void 0 !== op ? op : 0,
        children: [jp > 0 && (0, lz.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Dp("buildAFactory2Game:farmDropsPower", {
            power: String(jp)
          })
        }), (null === lp || !zp) && (0, lz.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Dp("buildAFactory2Game:farmDropsEmpty")
        }), bp && (0, lz.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Dp("buildAFactory2Game:farmDropsAllVoided")
        }), null !== lp && (null === zp || void 0 === zp ? void 0 : zp.map((pp => {
          var op;
          let [Zp, Tp, zp] = pp;
          const Op = Tp < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            lp = vO(zp, null === (op = Bp.get(Zp)) || void 0 === op ? void 0 : op.Ol);
          return (0, lz.jsxs)("li", {
            className: bT()("Baf2Recipe Baf2FarmDrop", {
              Voided: !lp
            }),
            children: [(0, lz.jsx)(qz, {
              item: Zp,
              amount: 1
            }), (0, lz.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, QT.f)(Dp, Zp)
            }), (0, lz.jsx)("span", {
              className: "Baf2FarmRate",
              children: Dp(Op, {
                amount: String(Tp)
              })
            }), (0, lz.jsx)("button", {
              type: "button",
              className: bT()("Baf2FarmToggle SmallTextBold", {
                Kept: lp
              }),
              "aria-pressed": lp,
              onClick: () => {
                Ip(new Map(Bp).set(Zp, {
                  Ol: !lp,
                  atMs: Date.now()
                })), ap.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [gp[0], gp[1], gp[2]],
                  baf2FarmVoidItem: Zp
                })
              },
              children: Dp(lp ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, Zp)
        })))]
      })
    }
    var AO;
    const yO = String(null !== (AO = yo.Synthesizer.waterPerOp) && void 0 !== AO ? AO : 0);

    function sO(pp) {
      let {
        Fg: op,
        taught: gp
      } = pp;
      const {
        t: Tp
      } = (0, iT.D)(), zp = VO(), [Op, Dp] = (0, Zp.useState)(null);
      (0, Zp.useEffect)((() => {
        null !== Op && gp === Op && Dp(null)
      }), [Op, gp]);
      const ap = null !== Op && void 0 !== Op ? Op : gp;
      let Bp = Tp("buildAFactory2Game:synthPick");
      return null !== ap && (Bp = Tp("buildAFactory2Game:synthGrows", {
        name: (0, QT.f)(Tp, ap),
        input: (0, QT.f)(Tp, io),
        water: yO
      })), (0, lz.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, lz.jsx)("div", {
          className: bT()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === ap
          }),
          children: Bp
        }), (0, lz.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: Uo.map(((pp, gp) => {
            const Zp = (0, QT.f)(Tp, pp),
              Op = pp === ap;
            return (0, lz.jsx)("li", {
              children: (0, lz.jsx)("button", {
                type: "button",
                className: bT()("Baf2SynthTile", {
                  Selected: Op
                }),
                title: Zp,
                "aria-label": Zp,
                "aria-pressed": Op,
                onClick: () => {
                  Op || (Dp(pp), zp.send("baf2Synth", {
                    baf2SynthAt: [op[0], op[1], op[2]],
                    baf2SynthChoice: gp
                  }))
                },
                children: (0, lz.jsx)(rT.b, {
                  itemName: pp,
                  amount: 0
                })
              })
            }, pp)
          }))
        })]
      })
    }
    const JO = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function LO(pp) {
      let {
        kind: op,
        tier: gp,
        coupled: Zp,
        level: Tp,
        slot: zp
      } = pp;
      const {
        t: Op
      } = (0, iT.D)(), ap = To(Jo);
      if (!Zp && null !== gp && gp < ap) return (0, lz.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, lz.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, lz.jsx)(UT.e, {
            name: "lock"
          })
        }), (0, lz.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Op("buildAFactory2Game:upgradeLocked")
        }), (0, lz.jsx)("span", {
          className: "Baf2TierTag",
          children: Op("buildAFactory2Game:tierTag", {
            tier: String(ap)
          })
        })]
      });
      const Bp = function(pp, op) {
          if (Dp() && "Crusher" !== pp && null !== op) {
            if (kO(ko, op)) return {
              item: ko,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (kO(Lo, op)) return {
              item: Lo,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: Jo,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(op, gp),
        Ip = Op(Zp ? JO[Tp - 1] : Bp.emptyKey),
        lp = null !== gp ? function(pp, op, gp, Zp) {
          if (!Dp() || !gp || "Crusher" === pp || op < 10) return null;
          const Tp = To(ko);
          if (Zp < 3 && Tp > 1 && (2 === Zp || op >= Tp)) return {
            tier: Tp,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const zp = To(Lo);
          if (1 === Zp && zp > 1) return {
            tier: zp,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(op, gp, Zp, Tp) : null;
      return (0, lz.jsxs)("div", {
        className: bT()("Baf2UpgradeSocket", {
          Fitted: Zp
        }),
        children: [(0, lz.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [Zp && zp, !Zp && (0, lz.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, lz.jsx)(rT.b, {
              itemName: Bp.item,
              amount: 0
            })
          })]
        }), (0, lz.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, lz.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Op("buildAFactory2Game:upgradeTitle")
          }), (0, lz.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Ip
          }), Zp && Tp >= 2 && "Crusher" === op && (0, lz.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Op("buildAFactory2Game:couplerCrusherHint")
          }), lp && null !== gp && gp < lp.tier && (0, lz.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, lz.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, lz.jsx)(UT.e, {
                name: "lock"
              })
            }), Op(lp.lockedKey), (0, lz.jsx)("span", {
              className: "Baf2TierTag",
              children: Op("buildAFactory2Game:tierTag", {
                tier: String(lp.tier)
              })
            })]
          }), lp && null !== gp && gp >= lp.tier && (0, lz.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Op(lp.nextKey)
          })]
        })]
      })
    }

    function kO(pp, op) {
      const gp = To(pp);
      return gp > 1 && op >= gp
    }
    var MO = gp(42061);
    const nO = (0, Oo.F)(yo.Condenser, yo.Condenser.fluidMade),
      XO = .05;
    class mO extends BO.d {}

    function WO(pp) {
      return Oz(pp, "")
    }

    function cO(pp, op, gp) {
      return pp(op ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: gp
      })
    }

    function GO(pp, op, gp, Zp) {
      return gp <= XO && Zp <= XO ? null : Zp <= XO || gp <= XO ? cO(pp, op, Zp <= XO ? Oz(gp, "+") : Oz(Zp, "\u2212")) : pp(op ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: WO(gp),
        used: WO(Zp)
      })
    }

    function wO(pp, op) {
      return Math.min(100, 100 * pp / Math.max(1, op))
    }

    function PO(pp) {
      let {
        stored: op,
        cap: gp,
        netPerS: Zp,
        rates: Tp,
        cryo: zp
      } = pp;
      const {
        t: Op
      } = (0, iT.D)(), Dp = function(pp, op, gp, Zp) {
        return gp <= 0 ? pp("buildAFactory2Game:waterNoStorage") : op >= gp ? pp("buildAFactory2Game:powerFull") : Zp > XO ? pp("buildAFactory2Game:powerFullIn", {
          time: Bz(pp, (gp - op) / Zp)
        }) : Zp < -.05 ? op <= 0 ? pp("buildAFactory2Game:waterEmpty") : pp("buildAFactory2Game:powerEmptyIn", {
          time: Bz(pp, op / -Zp)
        }) : pp("buildAFactory2Game:powerSteady")
      }(Op, op, gp, Zp), ap = gp > 0 && op < gp && Math.abs(Zp) <= XO, Bp = Op(zp ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Ip = null !== Tp ? `${Tp} \xb7 ${Dp}` : ap ? Bp : `${Bp} \xb7 ${Dp}`;
      return (0, lz.jsxs)(lz.Fragment, {
        children: [(0, lz.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, lz.jsx)("div", {
            style: {
              width: `${wO(op,gp)}%`
            }
          })
        }), (0, lz.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, lz.jsx)("span", {
            children: gp > 0 && Op("buildAFactory2Game:powerStored", {
              stored: (0, Oo.P)(op),
              cap: (0, Oo.P)(gp)
            })
          }), (0, lz.jsx)("span", {
            className: bT()("Baf2WaterNet", {
              Draining: Zp < -.05
            }),
            children: Ip
          })]
        })]
      })
    }

    function HO(pp) {
      let {
        water: op,
        at: gp,
        side: Zp = null
      } = pp;
      const {
        t: Tp
      } = (0, iT.D)(), zp = VO(), [Op, Dp, ap] = op;
      return (0, lz.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, lz.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, lz.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: Tp(null === Zp ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${Zp}`)
          }), (0, lz.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              zp.send(Oo.B, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [gp[0], gp[1], gp[2]],
                baf2WaterOpenCryo: "cryoOut" === Zp
              })
            },
            children: Tp("buildAFactory2Game:waterDetails")
          })]
        }), (0, lz.jsx)(PO, {
          stored: Op,
          cap: Dp,
          netPerS: ap,
          rates: cO(Tp, "cryoOut" === Zp, Oz(Math.abs(ap), ap < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === Zp
        })]
      })
    }

    function uO(pp, op) {
      var gp, Zp, Tp;
      const zp = !0 === op.baf2WaterCryo,
        Op = null !== (gp = null === (Zp = op.baf2WaterMakers.find((pp => pp[0] === (zp ? Oo.c : "Condenser")))) || void 0 === Zp ? void 0 : Zp[1]) && void 0 !== gp ? gp : 0,
        Dp = [],
        ap = (op, gp, Zp) => {
          op > 0 && Dp.push(pp(1 === op ? gp : Zp, {
            count: String(op)
          }))
        };
      return zp ? ap(Op, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : ap(Op, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), ap(null !== (Tp = op.baf2WaterPipes) && void 0 !== Tp ? Tp : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), ap(op.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Dp.join(" \xb7 ")
    }

    function YO(pp, op) {
      if (!0 === op.baf2WaterCryo) return function(pp, op) {
        const gp = yo[Oo.c];
        switch (op.baf2WaterThis) {
          case "pipe":
            return {
              text: pp("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: pp("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: pp("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: pp("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: pp("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: pp("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: pp("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var Zp;
            const [Tp, zp] = null !== (Zp = op.baf2WaterThisRates) && void 0 !== Zp ? Zp : [(0, Oo.F)(gp, gp.cryoMade), (0, Oo.F)(gp, gp.powerPerOp)];
            return !0 === op.baf2WaterDriven ? {
              text: pp("buildAFactory2Game:cryoThisMixerDriven", {
                rate: WO(Tp)
              }),
              bad: !1
            } : {
              text: pp("buildAFactory2Game:cryoThisMixer", {
                rate: WO(Tp),
                power: WO(zp)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: pp("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(pp, op);
      const gp = !0 === op.baf2WaterDriven,
        Zp = yo.Condenser;
      switch (op.baf2WaterThis) {
        case "pipe":
          return {
            text: pp("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: pp("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: pp("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: pp("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: pp("buildAFactory2Game:waterThisTank", {
              tank: (0, Oo.P)(Oo.u),
              cap: (0, Oo.P)(op.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var Tp;
          const [zp, Op] = null !== (Tp = op.baf2WaterThisRates) && void 0 !== Tp ? Tp : [nO, (0, Oo.F)(Zp, Zp.powerPerOp)];
          return gp ? {
            text: pp("buildAFactory2Game:waterThisCondenserDriven", {
              rate: WO(zp)
            }),
            bad: !1
          } : {
            text: pp("buildAFactory2Game:waterThisCondenser", {
              rate: WO(zp),
              power: WO(Op)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: pp("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function xO(pp, op) {
      const gp = op.baf2WaterMakers.some((pp => !0 === pp[5]));
      if (!0 === op.baf2WaterCryo) {
        const Zp = op.baf2WaterUsedPerS - op.baf2WaterMadePerS,
          Tp = gp || Zp <= XO ? 0 : (0, Oo.E)(Zp);
        return 0 === Tp ? null : Tp > 1 ? pp("buildAFactory2Game:cryoNextMixers", {
          mixers: String(Tp)
        }) : pp("buildAFactory2Game:cryoNextOne")
      }
      const Zp = gp ? null : function(pp, op) {
        const gp = op - pp;
        return gp <= XO ? null : Math.ceil(gp / nO)
      }(op.baf2WaterMadePerS, op.baf2WaterUsedPerS);
      return null === Zp ? null : Zp > 1 ? pp("buildAFactory2Game:waterNextCondensers", {
        condensers: String(Zp)
      }) : pp("buildAFactory2Game:waterNextOne")
    }

    function QO(pp) {
      let {
        item: op,
        label: gp,
        note: Zp,
        value: Tp,
        dim: zp,
        bad: Op
      } = pp;
      return (0, lz.jsxs)("li", {
        className: bT()("Baf2WaterRow", {
          Dim: zp,
          Bad: Op
        }),
        children: [(0, lz.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, lz.jsx)(rT.b, {
            itemName: op,
            amount: 0
          })
        }), (0, lz.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, lz.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: gp
          }), Zp && (0, lz.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: Zp
          })]
        }), (0, lz.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: Tp
        })]
      })
    }

    function EO(pp) {
      return MO.k[pp] ? pp : "Reactor Port"
    }

    function hO(pp) {
      let {
        message: op
      } = pp;
      const {
        t: gp
      } = (0, iT.D)(), Zp = !0 === op.baf2WaterCryo, Tp = (pp, op) => cO(gp, Zp, Oz(pp, op));
      return (0, lz.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, lz.jsxs)("section", {
          children: [(0, lz.jsxs)("h3", {
            children: [gp("buildAFactory2Game:waterMakes"), (0, lz.jsx)("span", {
              children: Tp(op.baf2WaterMadePerS, "+")
            })]
          }), (0, lz.jsxs)("ul", {
            children: [0 === op.baf2WaterMakers.length && (0, lz.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: gp(Zp ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), op.baf2WaterMakers.map((pp => {
              let [op, Zp, zp, Op, Dp, ap] = pp;
              const Bp = gp("buildAFactory2Game:powerRunning", {
                amount: String(zp)
              });
              let Ip = Dp > 0 ? gp("buildAFactory2Game:waterMakerPower", {
                running: Bp,
                power: WO(Dp)
              }) : Bp;
              return ap && (Ip = gp(0 === zp && Op <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, lz.jsx)(QO, {
                item: op,
                label: `${(0,QT.f)(gp,op)} \xd7${Zp}`,
                note: Ip,
                value: zp > 0 || ap && Op > 0 ? Tp(Op, "+") : gp("buildAFactory2Game:powerIdle"),
                dim: 0 === zp && !ap,
                bad: ap
              }, op)
            }))]
          })]
        }), (0, lz.jsxs)("section", {
          children: [(0, lz.jsxs)("h3", {
            children: [gp("buildAFactory2Game:waterUses"), (0, lz.jsx)("span", {
              children: Tp(op.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, lz.jsxs)("ul", {
            children: [0 === op.baf2WaterUsers.length && (0, lz.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: gp(Zp ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), op.baf2WaterUsers.map((pp => {
              let [op, Zp, zp, Op] = pp;
              const Dp = MO.k[op] ? (0, QT.f)(gp, op) : op;
              return (0, lz.jsx)(QO, {
                item: EO(op),
                label: Zp > 1 ? `${Dp} \xd7${Zp}` : Dp,
                note: Op ? gp("buildAFactory2Game:waterPortFirst") : void 0,
                value: zp > 0 ? Tp(zp, "\u2212") : gp("buildAFactory2Game:powerIdle"),
                dim: 0 === zp
              }, op)
            }))]
          })]
        })]
      })
    }

    function tO(pp) {
      var op, gp, Zp, Tp, zp;
      let {
        store: Op,
        close: Dp
      } = pp;
      const {
        t: ap
      } = (0, iT.D)(), Bp = (0, BO.e)(Op), Ip = null !== (op = null === Bp || void 0 === Bp ? void 0 : Bp.baf2WaterStored) && void 0 !== op ? op : 0, lp = null !== (gp = null === Bp || void 0 === Bp ? void 0 : Bp.baf2WaterCap) && void 0 !== gp ? gp : 0, bp = null !== (Zp = null === Bp || void 0 === Bp ? void 0 : Bp.baf2WaterMadePerS) && void 0 !== Zp ? Zp : 0, jp = null !== (Tp = null === Bp || void 0 === Bp ? void 0 : Bp.baf2WaterUsedPerS) && void 0 !== Tp ? Tp : 0, qp = null !== (zp = null === Bp || void 0 === Bp ? void 0 : Bp.baf2WaterNetPerS) && void 0 !== zp ? zp : bp - jp, Cp = Bp && YO(ap, Bp), ip = Bp && xO(ap, Bp), Up = !0 === (null === Bp || void 0 === Bp ? void 0 : Bp.baf2WaterCryo);
      return (0, lz.jsx)(DO.c, {
        close: Dp,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, lz.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, lz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, lz.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== Bp && lp <= 0 ? (0, lz.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, lz.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, lz.jsx)(rT.b, {
                  itemName: Up ? Dg.c : Oo.j,
                  amount: 0
                })
              }), (0, lz.jsxs)("div", {
                children: [(0, lz.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: ap(Up ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), Bp && (0, lz.jsx)("p", {
                  children: uO(ap, Bp)
                })]
              })]
            }), (0, lz.jsx)(aO.i, {
              onClick: Dp
            })]
          }), Bp && Cp && (0, lz.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, lz.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, lz.jsx)(PO, {
                stored: Ip,
                cap: lp,
                netPerS: qp,
                cryo: Up,
                rates: GO(ap, Up, bp, jp)
              })
            }), (0, lz.jsx)("div", {
              className: bT()("Baf2WaterThis", {
                Bad: Cp.bad
              }),
              children: Cp.text
            }), Bp.baf2WaterDriven && (0, lz.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, lz.jsx)(UT.e, {
                name: "bolt"
              }), ap(Up ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), ip && (0, lz.jsx)("p", {
              className: "Baf2WaterNext",
              children: ip
            }), (0, lz.jsx)(hO, {
              message: Bp
            })]
          })]
        })
      })
    }

    function eO(pp) {
      let {
        requests: op,
        children: gp
      } = pp;
      return (0, lz.jsx)(dO.Provider, {
        value: op,
        children: (0, lz.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: pp => {
            pp.repeat && "Enter" === pp.key && (pp.preventDefault(), pp.stopPropagation())
          },
          children: gp
        })
      })
    }
    class fO {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(pp, op) {
        const gp = this.get(pp);
        gp && null === op.opLeftMs && null === op.fuelLeftMs && op.status === gp.status ? op = {
          ...op,
          opLeftMs: gp.opLeftMs,
          fuelLeftMs: gp.fuelLeftMs,
          burning: gp.burning
        } : this.updates++, this.pos = pp, this.view = op;
        for (const Zp of this.listeners) Zp()
      }
      get(pp) {
        return null !== this.pos && this.pos[0] === pp[0] && this.pos[1] === pp[1] && this.pos[2] === pp[2] ? this.view : null
      }
      forget(pp) {
        null !== this.get(pp) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
    }

    function KO(pp, op, gp, Zp) {
      return "noFuel" === op && Zp && !fo(yo[pp]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === op && !0 === (null === gp || void 0 === gp ? void 0 : gp.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === op && !0 === (null === gp || void 0 === gp ? void 0 : gp.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === op && !0 === (null === gp || void 0 === gp ? void 0 : gp.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === op && !0 === (null === gp || void 0 === gp ? void 0 : gp.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : NO(op, gp) ? "buildAFactory2Game:machineStatus_noInputShort" : function(pp, op) {
        const gp = yo[pp];
        if ("noFuel" === op && void 0 !== gp.fuels) return fo(gp) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (gp.mobFarm && ("noInput" === op || "badInput" === op)) return `buildAFactory2Game:machineStatus_${op}MobFarm`;
        if ("outputFull" === op && (void 0 !== gp.table || gp.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === op && wo(gp)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== gp.cryoMade && ("noInput" === op || "noOutlet" === op || "fluidFull" === op)) return `buildAFactory2Game:machineStatus_${op}Mixer`;
        return `buildAFactory2Game:machineStatus_${op}`
      }(pp, op)
    }

    function NO(pp, op) {
      return "noInput" === pp && null !== op && void 0 !== op && op.input && op.inputShort ? {
        input: op.input,
        short: op.inputShort
      } : null
    }

    function pD(pp) {
      return jT(pp) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== pp.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function oD(pp) {
      const op = (0, Yp.Id)(pp);
      return `Baf2Pane Baf2Pane${op.charAt(0).toUpperCase()}${op.slice(1)}`
    }

    function gD(pp, op) {
      const [gp, Tp] = (0, Zp.useState)((() => pp.get(op)));
      return (0, Zp.useEffect)((() => {
        Tp(pp.get(op));
        const gp = pp.subscribe((() => {
          Tp(pp.get(op))
        }));
        return () => {
          gp(), pp.forget(op)
        }
      }), [pp, ...op]), gp
    }

    function ZD(pp, op, gp, Zp) {
      const Tp = yo[pp],
        zp = op && Tp.couplable ? mo(Tp, gp) : Tp,
        Op = null !== Zp && ho(zp) ? function(pp, op) {
          var gp;
          return null !== (gp = null !== op && ho(pp) ? pg[op] : void 0) && void 0 !== gp ? gp : pp.opMs
        }(zp, og(Zp)) : zp.opMs;
      return Op === zp.opMs ? zp : {
        ...zp,
        opMs: Op
      }
    }

    function TD(pp) {
      let {
        running: op,
        opMs: gp,
        opLeftMs: Zp,
        updateCount: Tp
      } = pp;
      return (0, lz.jsx)("div", {
        className: bT()("Baf2MachineProgress", {
          Running: op
        }),
        children: (0, lz.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: gp / 1e3 + "s",
            animationDelay: null === Zp ? void 0 : (Zp - gp) / 1e3 + "s"
          }
        }, Tp)
      })
    }

    function zD(pp) {
      let {
        running: op,
        leftMs: gp,
        periodMs: Zp,
        updateCount: Tp
      } = pp;
      const {
        t: zp
      } = (0, iT.D)(), Op = Math.min(Math.max(null !== gp && void 0 !== gp ? gp : 0, 0), Zp), Dp = op && Op > 0, ap = zp("buildAFactory2Game:machineBarFuel");
      return (0, lz.jsx)("div", {
        className: bT()("Baf2FuelBurn", {
          Draining: Dp
        }),
        role: "img",
        title: ap,
        "aria-label": ap,
        children: (0, lz.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Dp ? {
            animationDuration: Zp / 1e3 + "s",
            animationDelay: (Op - Zp) / 1e3 + "s"
          } : {
            transform: `scaleY(${Op/Zp})`
          }
        }, Tp)
      })
    }

    function OD(pp, op, gp) {
      let [Zp, Tp] = gp;
      const zp = 1 !== Zp ? CT(op) : null;
      return {
        amount: Zp,
        have: Tp,
        item: pp(zp || (0, QT.c)(op))
      }
    }

    function DD(pp) {
      return ho(pp) ? "buildAFactory2Game:machineBarMining" : to(pp) ? "buildAFactory2Game:machineBarCutting" : void 0 !== pp.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function aD(pp) {
      var op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp, bp, jp, qp, Cp, ip, Up, rp, dp;
      let {
        kind: Vp,
        Fg: vp,
        store: Sp,
        power: Rp,
        renderSlot: Fp
      } = pp;
      const {
        t: Ap
      } = (0, iT.D)(), yp = gD(Sp, vp), sp = yo[Vp], Jp = null !== (op = null === yp || void 0 === yp ? void 0 : yp.coupled) && void 0 !== op && op, Lp = null !== (gp = null === yp || void 0 === yp ? void 0 : yp.couplerLevel) && void 0 !== gp ? gp : 1, kp = ZD(Vp, Jp, Lp, null !== (Zp = null === yp || void 0 === yp || null === (Tp = yp.dug) || void 0 === Tp ? void 0 : Tp.item) && void 0 !== Zp ? Zp : null), Mp = null !== (zp = null === yp || void 0 === yp ? void 0 : yp.status) && void 0 !== zp ? zp : null, np = null !== (Op = null === yp || void 0 === yp ? void 0 : yp.power) && void 0 !== Op ? Op : null, Xp = null !== (Dp = null === yp || void 0 === yp ? void 0 : yp.opLeftMs) && void 0 !== Dp ? Dp : null, mp = null !== (ap = null === yp || void 0 === yp ? void 0 : yp.dug) && void 0 !== ap ? ap : null, Wp = null !== mp && ho(sp) ? pg[null !== (Bp = og(mp.item)) && void 0 !== Bp ? Bp : ""] : void 0, cp = void 0 === Wp ? null : 6e4 / Wp, Gp = null !== (Ip = null === yp || void 0 === yp ? void 0 : yp.powerCap) && void 0 !== Ip ? Ip : 4e3, wp = null !== (lp = null === yp || void 0 === yp ? void 0 : yp.tier) && void 0 !== lp ? lp : null, Pp = void 0 !== kp.powerMade, Hp = null !== sp.fuelSlot ? Fp(sp.fuelSlot) : null, Yp = Xo(sp), xp = !Jp && !0 === (null === yp || void 0 === yp ? void 0 : yp.fuelFed), Qp = !Jp && !0 === (null === yp || void 0 === yp ? void 0 : yp.fuelFeeds), Ep = null !== sp.fuelSlot && !Jp, hp = null !== (bp = null === yp || void 0 === yp ? void 0 : yp.fuelLeftMs) && void 0 !== bp ? bp : null, tp = function(pp, op, gp) {
        var Zp;
        const Tp = null === op ? void 0 : Ko[op];
        return Math.max(null !== (Zp = null !== Tp && void 0 !== Tp ? Tp : gp) && void 0 !== Zp ? Zp : 0, pp.opMs)
      }(kp, null !== (jp = null === yp || void 0 === yp ? void 0 : yp.burning) && void 0 !== jp ? jp : null, hp), ep = null !== (qp = null === yp || void 0 === yp ? void 0 : yp.fuelKeep) && void 0 !== qp ? qp : null, fp = null === Mp ? null : KO(Vp, Mp, yp, xp), Kp = null === Mp ? null : NO(Mp, yp);
      return (0, lz.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, lz.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, lz.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Ap((0, QT.c)(Vp))
          }), mp && (0, lz.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [Ap("Tree Cutter" === Vp ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, lz.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, lz.jsx)(rT.b, {
                itemName: mp.item,
                amount: 0
              })
            }), (0, lz.jsx)(dT.d, {
              text: mp.name
            })]
          }), null !== cp && (0, lz.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: Ap("buildAFactory2Game:machineDigsFixed", {
              perMin: String(cp)
            })
          }), (null === yp || void 0 === yp ? void 0 : yp.field) && (0, lz.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, lz.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, lz.jsx)(rT.b, {
                itemName: "Wheat",
                amount: 0
              })
            }), Ap("buildAFactory2Game:machineField", {
              planted: String(yp.field[0]),
              ripe: String(yp.field[1])
            })]
          }), (0, lz.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, lz.jsxs)("div", {
              className: bT()("Baf2MachineColumn", {
                Baf2Burns: Ep
              }),
              children: [null !== kp.inputSlot && (0, lz.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, lz.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Ap(pD(kp))
                }), Fp(kp.inputSlot)]
              }), null !== sp.fuelSlot && !Jp && (0, lz.jsxs)("div", {
                className: bT()("Baf2MachineSlot", {
                  Baf2FuelFed: xp
                }),
                children: [(0, lz.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [xp && (0, lz.jsx)(UT.e, {
                    name: "fire"
                  }), Ap("buildAFactory2Game:machineFuel")]
                }), (0, lz.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, lz.jsx)(zD, {
                    running: "running" === Mp,
                    leftMs: hp,
                    periodMs: tp,
                    updateCount: Sp.updateCount
                  }), Hp]
                })]
              }), null !== sp.fuelSlot && Jp && (0, lz.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, lz.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Ap("buildAFactory2Game:machineFuel")
                }), (0, lz.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: Ap("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": Ap("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, lz.jsx)(UT.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, lz.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, lz.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Ap(DD(kp))
              }), (0, lz.jsx)(TD, {
                running: "running" === Mp,
                opMs: kp.opMs,
                opLeftMs: Xp,
                updateCount: Sp.updateCount
              })]
            }), kp.outputSlots.length > 0 && (0, lz.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, lz.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Ap("buildAFactory2Game:machineOutput")
              }), (0, lz.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: kp.outputSlots.map((pp => (0, lz.jsx)("div", {
                  children: Fp(pp)
                }, pp)))
              })]
            }), null !== np && Pp && (0, lz.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, lz.jsx)("div", {
                style: {
                  height: 100 * np / Gp + "%"
                }
              })
            })]
          }), Ep && null !== ep && (0, lz.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, lz.jsx)(UT.e, {
              name: "arrows-rotate"
            }), Ap(to(kp) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(ep)
            })]
          }), (xp || Qp) && (0, lz.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, lz.jsx)(UT.e, {
              name: "fire"
            }), Ap(xp ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), sp.couplable && (0, lz.jsx)(LO, {
            kind: Vp,
            tier: wp,
            coupled: Jp,
            level: Lp,
            slot: Yp === sp.fuelSlot ? Hp : null !== Yp ? Fp(Yp) : null
          }), null !== np && !Pp && !0 === (null === yp || void 0 === yp ? void 0 : yp.reactorPowered) && (0, lz.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: Ap("buildAFactory2Game:machineReactorPowered")
          }), null !== np && !Pp && !0 !== (null === yp || void 0 === yp ? void 0 : yp.reactorPowered) && (0, lz.jsx)(CO, {
            stored: np,
            cap: Gp,
            rates: null !== (Cp = null === yp || void 0 === yp ? void 0 : yp.powerRates) && void 0 !== Cp ? Cp : null
          }), (null === yp || void 0 === yp ? void 0 : yp.water) && (0, lz.jsx)(HO, {
            water: yp.water,
            at: vp,
            side: yp.cryo ? "waterIn" : null
          }), (null === yp || void 0 === yp ? void 0 : yp.cryo) && (0, lz.jsx)(HO, {
            water: yp.cryo,
            at: vp,
            side: "cryoOut"
          }), null !== yp && void 0 !== yp && yp.inertCoupler ? (0, lz.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: Ap("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, QT.f)(Ap, yp.inertCoupler)
            })
          }) : null !== fp && (0, lz.jsx)("div", {
            className: bT()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Mp
            }),
            children: Ap(fp, Kp ? OD(Ap, Kp.input, Kp.short) : void 0)
          })]
        }), (0, lz.jsxs)("div", {
          className: bT()("Baf2MachineSide", {
            Baf2SynthSide: wo(sp)
          }),
          children: [wo(sp) && (0, lz.jsx)(sO, {
            Fg: vp,
            taught: null !== (ip = null === yp || void 0 === yp ? void 0 : yp.taught) && void 0 !== ip ? ip : null
          }, vp.join(",")), Pp && (0, lz.jsx)(UO, {
            kind: Vp,
            def: kp,
            Fg: vp,
            power: Rp,
            stored: null !== np && void 0 !== np ? np : 0,
            cap: Gp
          }), Np(sp) && (0, lz.jsx)(FO, {
            Fg: vp,
            input: null !== (Up = null === yp || void 0 === yp ? void 0 : yp.input) && void 0 !== Up ? Up : null,
            drops: null !== (rp = null === yp || void 0 === yp ? void 0 : yp.farm) && void 0 !== rp ? rp : null,
            seconds: String(kp.opMs / 1e3)
          }), !Pp && !Np(sp) && !wo(sp) && (0, lz.jsx)(uz, {
            kind: Vp,
            def: kp,
            input: null !== (dp = null === yp || void 0 === yp ? void 0 : yp.input) && void 0 !== dp ? dp : null,
            tier: null !== wp && void 0 !== wp ? wp : 1,
            noSeeds: !0 === (null === yp || void 0 === yp ? void 0 : yp.noSeeds)
          })]
        })]
      })
    }

    function BD(pp, op, gp, Zp) {
      var Tp;
      const zp = yo[pp],
        Op = [zp.inputSlot, zp.fuelSlot, ...null !== (Tp = zp.inputSlots) && void 0 !== Tp ? Tp : []].filter((pp => null !== pp));
      return {
        render: Tp => {
          let {
            Fg: zp,
            renderSlot: Op
          } = Tp;
          return (0, lz.jsx)(eO, {
            requests: Zp,
            children: (0, lz.jsx)(aD, {
              kind: pp,
              Fg: zp,
              store: op,
              power: gp,
              renderSlot: Op
            })
          })
        },
        quickMoveRange: Op.length > 0 ? [Math.min(...Op), Math.max(...Op) + 1] : [0, 0],
        className: oD(pp)
      }
    }
    const ID = "Assembler";

    function lD(pp) {
      var op, gp, Zp, Tp, zp, Op, Dp, ap, Bp;
      let {
        Fg: Ip,
        store: lp,
        renderSlot: bp
      } = pp;
      const {
        t: jp
      } = (0, iT.D)(), qp = gD(lp, Ip), Cp = null !== (op = null === qp || void 0 === qp ? void 0 : qp.tier) && void 0 !== op ? op : 1, ip = null !== (gp = null === qp || void 0 === qp ? void 0 : qp.taught) && void 0 !== gp ? gp : null, Up = Yo(ID, {
        coupled: !1,
        taught: ip
      }), rp = null !== (Zp = Up.bench) && void 0 !== Zp ? Zp : null, dp = null !== (Tp = null === qp || void 0 === qp ? void 0 : qp.status) && void 0 !== Tp ? Tp : null, Vp = null !== (zp = null === qp || void 0 === qp ? void 0 : qp.power) && void 0 !== zp ? zp : null, vp = null !== (Op = null === qp || void 0 === qp ? void 0 : qp.powerCap) && void 0 !== Op ? Op : 4e3;
      return (0, lz.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, lz.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, lz.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: jp((0, QT.c)(ID))
          }), rp && (0, lz.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [jp("buildAFactory2Game:benchMakes"), (0, lz.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, lz.jsx)(rT.b, {
                itemName: rp.output,
                amount: 0
              })
            }), (null === qp || void 0 === qp ? void 0 : qp.taughtName) && (0, lz.jsx)(dT.d, {
              text: qp.taughtName
            }), rp.outputAmount > 1 && (0, lz.jsxs)("span", {
              children: ["\xd7", rp.outputAmount]
            })]
          }), !rp && (0, lz.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: jp("buildAFactory2Game:benchTeachHint")
          }), (0, lz.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, lz.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Dp = Up.inputSlots) && void 0 !== Dp ? Dp : []).map(((pp, op) => {
                const gp = null === rp || void 0 === rp ? void 0 : rp.inputs[op];
                return (0, lz.jsxs)("div", {
                  className: bT()("Baf2BenchInput", {
                    Spare: !gp
                  }),
                  children: [(0, lz.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [bp(pp), gp && (0, lz.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, lz.jsx)(rT.b, {
                        itemName: gp.item,
                        amount: 0
                      })
                    })]
                  }), (0, lz.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: gp ? `\xd7${gp.amount}` : "\xa0"
                  })]
                }, pp)
              }))
            }), (0, lz.jsx)(TD, {
              running: "running" === dp,
              opMs: Up.opMs,
              opLeftMs: null !== (ap = null === qp || void 0 === qp ? void 0 : qp.opLeftMs) && void 0 !== ap ? ap : null,
              updateCount: lp.updateCount
            }), (0, lz.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, lz.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: jp("buildAFactory2Game:machineOutput")
              }), (0, lz.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Up.outputSlots.map((pp => (0, lz.jsx)("div", {
                  children: bp(pp)
                }, pp)))
              })]
            })]
          }), null !== Vp && (0, lz.jsx)(CO, {
            stored: Vp,
            cap: vp,
            rates: null !== (Bp = null === qp || void 0 === qp ? void 0 : qp.powerRates) && void 0 !== Bp ? Bp : null
          }), null !== dp && (0, lz.jsx)("div", {
            className: bT()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== dp
            }),
            children: jp(KO(ID, dp, qp, !1))
          }), rp && rp.inputs.length > 1 && (0, lz.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: jp("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, lz.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, lz.jsx)(xz, {
            taught: ip,
            tier: Cp
          }), rp && (0, lz.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: jp("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function bD(pp) {
      var op;
      const gp = null !== (op = yo[ID].inputSlots) && void 0 !== op ? op : [];
      return {
        render: op => {
          let {
            Fg: gp,
            renderSlot: Zp
          } = op;
          return (0, lz.jsx)(lD, {
            Fg: gp,
            store: pp,
            renderSlot: Zp
          })
        },
        quickMoveRange: [Math.min(...gp), Math.max(...gp) + 1],
        className: oD(ID)
      }
    }
    var jD = gp(106),
      qD = gp(1437),
      CD = gp(3944);
    const iD = 600,
      UD = .5,
      rD = 4,
      dD = 1200,
      VD = 140,
      vD = 100,
      SD = 32,
      RD = 16,
      FD = 100.5,
      AD = 90,
      yD = 1.5,
      sD = 50;

    function JD(pp) {
      switch (Rg(pp)) {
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
    const LD = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function kD(pp) {
      const op = Math.ceil(60 * pp / vD);
      return {
        fuel: Math.max(SD, op),
        waste: Math.max(RD, op)
      }
    }

    function MD(pp, op, gp) {
      const [Zp, Tp, zp] = [pp - 2, op - 2, gp - 2];
      return 2 * (Zp * Tp + Tp * zp + zp * Zp) * VD
    }

    function nD(pp, op, gp) {
      return Math.max(0, pp - 2) * Math.max(0, op - 2) * Math.max(0, gp - 2)
    }

    function XD(pp, op) {
      const [gp, Zp, Tp] = pp, zp = gp * Zp * Tp, Op = new Float32Array(zp);
      let Dp = 0,
        ap = 0,
        Bp = 0,
        Ip = 0,
        lp = 0;
      const bp = (pp, zp, Op) => pp < 0 || pp >= gp || zp < 0 || zp >= Zp || Op < 0 || Op >= Tp ? 0 : op[(zp * Tp + Op) * gp + pp];
      for (let ip = 0; ip < Zp; ip++)
        for (let pp = 0; pp < Tp; pp++)
          for (let Zp = 0; Zp < gp; Zp++) {
            const zp = (ip * Tp + pp) * gp + Zp,
              jp = op[zp];
            if (1 === jp) {
              Dp++;
              let op = 0;
              for (const [gp, Tp, zp] of LD) {
                const Op = bp(Zp + gp, ip + Tp, pp + zp);
                1 !== Op && 2 !== Op || op++
              }
              Op[zp] = iD * (1 + UD * Math.min(op, rD)), Ip += Op[zp]
            } else if (2 === jp) ap++;
            else if (3 === jp) {
              Bp++;
              LD.some((op => {
                let [gp, Tp, zp] = op;
                return 1 === bp(Zp + gp, ip + Tp, pp + zp)
              })) && (lp += dD)
            }
          }
      const jp = MD(gp + 2, Zp + 2, Tp + 2),
        qp = Math.min(Ip, lp, jp),
        Cp = Dp > 0 ? Ip * vD / Dp : 0;
      return {
        rods: Dp,
        graphite: ap,
        channels: Bp,
        fuelHeat: Ip,
        cooling: lp,
        size: jp,
        max: qp,
        vol: zp,
        powerPerUnit: Cp,
        pelletsPerMin: Cp > 0 ? qp / Cp * 60 : 0,
        waterPerS: qp * Oo.q,
        rodHeat: Op
      }
    }
    const mD = 0,
      WD = 1,
      cD = 6,
      GD = 7,
      wD = 8;

    function PD(pp, op) {
      const [gp, Zp, Tp] = pp, zp = new Uint8Array(gp * Zp * Tp), Op = (pp, zp, Op) => pp < 0 || pp >= gp || zp < 0 || zp >= Zp || Op < 0 || Op >= Tp ? 0 : op[(zp * Tp + Op) * gp + pp];
      for (let Dp = 0; Dp < Zp; Dp++)
        for (let pp = 0; pp < Tp; pp++)
          for (let Zp = 0; Zp < gp; Zp++) {
            const ap = (Dp * Tp + pp) * gp + Zp,
              Bp = op[ap];
            if (1 === Bp) {
              let op = 0;
              for (const [gp, Tp, zp] of LD) {
                const ap = Op(Zp + gp, Dp + Tp, pp + zp);
                op += 1 === ap || 2 === ap ? 1 : 0
              }
              zp[ap] = WD + Math.min(op, rD)
            } else if (3 === Bp) {
              const op = LD.some((op => {
                let [gp, Tp, zp] = op;
                return 1 === Op(Zp + gp, Dp + Tp, pp + zp)
              }));
              zp[ap] = op ? cD : GD
            } else 2 === Bp && (zp[ap] = wD)
          }
      return zp
    }

    function HD(pp) {
      return pp.fuelHeat <= pp.cooling && pp.fuelHeat <= pp.size ? "fuel" : pp.cooling <= pp.size ? "cooling" : "size"
    }
    const uD = AD;

    function YD(pp, op, gp) {
      return Math.round(pp * op * gp * 25e3 * (1 + .25 * (Math.min(pp, op, gp) - 2)))
    }

    function xD(pp) {
      return Math.max(0, Math.min(Oo.d, pp))
    }

    function QD(pp, op, gp) {
      const Zp = op * xD(gp);
      return pp <= 0 ? 0 : Zp > 0 ? Math.min(200, 100 * pp / Zp) : 200
    }

    function ED(pp, op) {
      const gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? yD : 1;
      return Math.min(pp.fuelHeat * gp, pp.cooling * xD(op), pp.size * gp)
    }

    function hD(pp) {
      return 2 + pp / 10
    }
    const tD = "buildAFactory2Game:";

    function eD(pp) {
      var op;
      return null !== (op = pp.baf2RxMood) && void 0 !== op ? op : function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const gp = [
          ["calm", 50],
          ["warm", uD],
          ["hot", FD]
        ];
        for (const [Zp, Tp] of gp)
          if (pp < Tp + (Zp === op ? 3 : 0)) return Zp;
        return "alarm"
      }(pp.baf2RxHeat)
    }
    const fD = 120;

    function KD(pp) {
      const op = pp.baf2RxState;
      if ("running" === op && pp.baf2RxHeat > FD) return {
        label: `${tD}rxState_tooHot`,
        tone: "bad",
        fix: `${tD}rxFix_tooHot`
      };
      switch (op) {
        case "running":
          return {
            label: `${tD}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${tD}rxState_idle`, tone: "off", fix: `${tD}rxFix_idle`
          };
        case "scram":
          return {
            label: `${tD}rxState_scram`, tone: "off", fix: pp.baf2RxHeat < sD ? `${tD}rxFix_scramCool` : `${tD}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${tD}rxState_${op}`, tone: "off", fix: `${tD}rxFix_${op}`
          };
        case "melted":
          return {
            label: `${tD}rxState_melted`, tone: "bad", fix: `${tD}rxFix_melted`
          };
        default:
          return {
            label: `${tD}rxState_${op}`, tone: "warn", fix: `${tD}rxFix_${op}`
          }
      }
    }

    function ND(pp) {
      const [op, gp, Zp] = pp.baf2RxStats;
      return {
        fuelHeat: op,
        cooling: gp * (pp.baf2RxCryo ? Math.max(1, xD(pp.baf2RxWater / 100)) : 1),
        size: Zp
      }
    }

    function pa(pp) {
      var op;
      const gp = "idle" === pp.baf2RxState || "running" === pp.baf2RxState && pp.baf2RxHeat <= FD || "scram" === pp.baf2RxState && pp.baf2RxHeat < sD;
      if (0 === (pp.baf2RxFlags & Hp) || !pp.baf2RxFormed || !gp) return null;
      const {
        fuelHeat: Zp,
        cooling: Tp,
        size: zp
      } = ND(pp), Op = Math.min(Zp, Tp, zp), Dp = HD({
        fuelHeat: Zp,
        cooling: Tp,
        size: zp
      }), ap = "cooling" === Dp && !0 === pp.baf2RxCryoOpen && !pp.baf2RxCryo, Bp = null !== (op = pp.baf2RxCells) && void 0 !== op ? op : "", Ip = ("fuel" === Dp || "cooling" === Dp && !0 === pp.baf2RxCryo) && Bp.length > 0 && !Bp.includes(String(0)), lp = ap ? "Cryo" : "scram" === pp.baf2RxState ? "Off" : "";
      return Op < 12e3 ? {
        key: `${tD}rxGrow_${Ip?"full":Dp}${lp}`,
        amount: Op
      } : null
    }

    function oa(pp, op) {
      return pp[0] === op[0] && pp[1] === op[1] && pp[2] === op[2]
    }

    function ga(pp) {
      return [...pp].sort(((pp, op) => Number(op[2] < op[1]) - Number(pp[2] < pp[1])))
    }

    function Za(pp, op) {
      return op.some((op => {
        let [gp, Zp] = op;
        return !(Zp <= 0) && ["edge", "cap", "wall", "inside"].some((op => gp === Kg(pp, op)))
      }))
    }

    function Ta(pp, op, gp) {
      const Zp = pp.baf2RxFuel - pp.baf2RxPu > 0 ? gp : 0;
      return {
        full: pp.baf2RxWaste > op - 3,
        fullInS: Zp > 0 ? Math.max(0, op - pp.baf2RxWaste) / Zp : null
      }
    }
    const za = {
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

    function Oa(pp) {
      return Da[pp]
    }
    const Da = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function aa(pp) {
      let [op, gp, Zp] = pp;
      return Math.ceil(MD(op, gp, Zp) * Oo.q)
    }

    function Ba(pp, op) {
      return "battery" === pp ? op[0] * op[1] * op[2] : function(pp) {
        let [op, gp, Zp] = pp;
        return op * gp * Zp - Math.max(0, op - 2) * Math.max(0, gp - 2) * Math.max(0, Zp - 2)
      }(op) - 1
    }

    function Ia(pp) {
      const op = Math.max(0, pp);
      if (op < 10) return String(Math.round(10 * op) / 10);
      if (op < 1e4) return Math.round(op).toLocaleString("en-US");
      if (op < 1e6) return `${op<1e5?(Math.floor(op/100)/10).toFixed(1):Math.floor(op/1e3)}k`;
      const gp = op / 1e6;
      return `${gp<10?(Math.floor(100*gp)/100).toFixed(2):gp<100?(Math.floor(10*gp)/10).toFixed(1):Math.floor(gp)}M`
    }

    function la(pp) {
      return pp <= 0 ? "0" : pp >= 10 ? String(Math.round(pp)) : pp.toFixed(pp >= 1 ? 1 : 2)
    }

    function ba(pp) {
      const op = xg(pp, 0),
        gp = xg(pp, Pg(pp) - 1);
      return {
        lo: [Math.min(op[0], gp[0]), Math.min(op[1], gp[1]), Math.min(op[2], gp[2])],
        hi: [Math.max(op[0], gp[0]) + 1, Math.max(op[1], gp[1]) + 1, Math.max(op[2], gp[2]) + 1]
      }
    }
    const ja = "buildAFactory2Game:",
      qa = [`${ja}colNorth`, `${ja}colEast`, `${ja}colSouth`, `${ja}colWest`];

    function Ca(pp) {
      return function(pp) {
        if (!Number.isFinite(pp)) return "";
        const op = Math.max(1, Math.round(pp));
        if (op < 60) return `${op}s`;
        const gp = op % 60;
        return 0 === gp ? op / 60 + "m" : `${Math.floor(op/60)}m ${gp}s`
      }(function(pp) {
        const op = Ng.FOCUS_BY_LASERS[Math.max(0, Math.min(4, pp))];
        return op > 0 ? Ng.NOVA_FOCUS / op : 1 / 0
      }(pp))
    }

    function ia(pp) {
      const op = Math.abs(Math.round(pp));
      return op < 1e3 ? Math.round(pp).toLocaleString("en-US") : op < 1e6 ? `${op<1e5?(pp/1e3).toFixed(1).replace(/\.0$/,""):Math.round(pp/1e3)}k` : `${(pp/1e6).toFixed(op<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Ua(pp, op, gp) {
      if (zZ(op) >= 0) {
        const op = function(pp, op) {
          return pp.find((pp => {
            let {
              focus: gp
            } = pp;
            return gp[0] === op[0] && gp[2] === op[2] && (op[1] === gp[1] || op[1] === gp[1] - 1)
          }))
        }(pp, gp);
        if (!op) return null;
        const Tp = function(pp) {
          let op = 0,
            gp = 0;
          for (let Zp = 0; Zp < 4; Zp++) op += pp.laser[Zp] ? 1 : 0, gp += pp.live[Zp] ? 1 : 0;
          return {
            lasers: op,
            live: gp,
            focusPerS: Ng.FOCUS_BY_LASERS[gp],
            drawPerS: Ng.LASER_DRAW * gp
          }
        }({
          laser: op.lasers,
          live: op.live
        });
        if (0 === Tp.lasers || "noLasers" === op.state) return {
          key: `${ja}lookColNoLasers`
        };
        if (0 === Tp.live) return {
          key: `${ja}lookColOff_blocked`
        };
        if (!(op.on && Tp.live > 0) && ("running" !== (Zp = op.state) && "slowed" !== Zp)) return {
          key: `${ja}lookColOff_${op.state}`
        };
        if (Tp.live < Tp.lasers) return {
          key: `${ja}lookColLasersSome`,
          params: {
            lasers: String(Tp.lasers),
            live: String(Tp.live)
          }
        };
        const zp = op.open.filter(Boolean).length;
        return zp < 4 ? {
          key: `${ja}lookColLasersSpots`,
          params: {
            live: String(Tp.live),
            spots: String(zp),
            time: Ca(Tp.live)
          }
        } : {
          key: `${ja}lookColLasers`,
          params: {
            live: String(Tp.live),
            time: Ca(Tp.live)
          }
        }
      }
      var Zp;
      if (!OZ(op)) return null;
      const Tp = function(pp, op) {
        for (const gp of pp) {
          const pp = IZ(gp.focus, [op[0], op[1], op[2]]);
          if (pp && pp.Wa === Ng.LASER_D && gp.lasers[pp.dir]) return {
            entry: gp,
            dir: pp.dir
          }
        }
        return null
      }(pp, gp);
      if (!Tp) return {
        key: `${ja}lookLaserNoCollider`
      };
      const {
        entry: zp,
        dir: Op
      } = Tp;
      return zp.open[Op] ? zp.live[Op] ? {
        key: zp.on ? `${ja}lookLaserFiring` : `${ja}lookLaserReady`
      } : {
        key: `${ja}lookLaserBlocked`
      } : {
        key: `${ja}lookLaserClosed`
      }
    }

    function ra(pp, op) {
      const gp = [];
      for (let Zp = 1; Zp < Ng.LASER_D; Zp++) pp & 1 << op * (Ng.LASER_D - 1) + Zp - 1 && gp.push(Zp);
      return gp
    }
    const da = {
      firing: `${ja}colSlotFiring`,
      ready: `${ja}colSlotReady`,
      blocked: `${ja}colSlotBlocked`,
      empty: `${ja}colSlotEmpty`,
      closed: `${ja}colSlotClosed`
    };

    function Va(pp, op, gp, Zp) {
      let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const zp = Io(pp),
        Op = Io(op),
        Dp = Io(gp),
        ap = Dp.filter(Boolean).length,
        Bp = zp.filter(Boolean).length,
        Ip = [0, 1, 2, 3].map((pp => Op[pp] ? zp[pp] ? Dp[pp] ? Zp ? "firing" : "ready" : "blocked" : (pp => ra(Tp, pp).length > 0)(pp) ? "blocked" : "empty" : "closed")),
        lp = Ip.indexOf("blocked"),
        bp = lp < 0 && Bp > 0 ? Ip.indexOf("empty") : -1;
      return Ip.map(((pp, op) => {
        const gp = op === lp ? {
          key: `${ja}colSlotClear`
        } : op === bp ? {
          key: `${ja}colSlotAdd`,
          params: {
            time: Ca(Math.min(4, ap + 1))
          }
        } : null;
        return {
          dir: op,
          tone: pp,
          title: {
            key: "blocked" !== pp || zp[op] ? da[pp] : `${ja}colSlotGap`,
            keys: {
              dir: qa[op]
            }
          },
          hint: gp
        }
      }))
    }

    function va(pp) {
      var op;
      return "noPower" === pp.baf2ColState && pp.baf2ColRxState ? KD({
        baf2RxState: pp.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (op = pp.baf2ColRxHeat) && void 0 !== op ? op : 0
      }) : null
    }

    function Sa(pp) {
      const op = Io(pp.baf2ColSpots).filter(Boolean).length,
        gp = Io(pp.baf2ColLive);
      let Zp = 0,
        Tp = 0;
      return Io(pp.baf2ColLasers).forEach(((pp, op) => {
        pp && (Zp++, Tp += gp[op] ? 0 : 1)
      })), Tp > 0 ? {
        key: `${ja}colSubSome`,
        params: {
          blocked: String(Tp),
          lasers: String(Zp)
        }
      } : op < 4 ? {
        key: `${ja}colSubSpots`,
        params: {
          lasers: String(Zp),
          spots: String(op)
        }
      } : {
        key: `${ja}colSub`,
        params: {
          lasers: String(Zp)
        }
      }
    }

    function Ra(pp) {
      const op = va(pp);
      if ("idle" === pp.baf2ColRxState && op) return {
        key: `${ja}colState_noPowerIdle`
      };
      if (op) return {
        key: `${ja}colState_noPowerReactor`,
        keys: {
          state: op.label
        }
      };
      if ("noInput" !== pp.baf2ColState) return {
        key: `${ja}colState_${pp.baf2ColState}`
      };
      const gp = String(Math.max(0, Ng.NOVA_SA - pp.baf2ColSa)),
        Zp = String(Math.max(0, Ng.NOVA_GD - pp.baf2ColGd));
      return "0" !== gp && "0" !== Zp ? {
        key: `${ja}colState_noInput`,
        params: {
          sa: gp,
          gd: Zp
        }
      } : "0" !== gp ? {
        key: `${ja}colState_noStarAlloy`,
        params: {
          sa: gp
        }
      } : "0" !== Zp ? {
        key: `${ja}colState_noGlowDust`,
        params: {
          gd: Zp
        }
      } : {
        key: `${ja}colState_running`
      }
    }

    function Fa(pp) {
      return pp.baf2ColP < 0 ? `${ja}colNext` : function(pp) {
        const op = pp.baf2ColState;
        return pp.baf2ColP >= 0 && ("blocked" === op || "noLasers" === op || "noPower" === op)
      }(pp) ? `${ja}colStalled` : null === Aa(pp) ? `${ja}colMaking` : `${ja}colNovaIn`
    }

    function Aa(pp) {
      if (pp.baf2ColP < 0 || pp.baf2ColWant <= 0) return null;
      const op = pp.baf2ColFocusPerS * Math.min(1, pp.baf2ColDraw / pp.baf2ColWant);
      return op > 0 ? Math.max(0, Ng.NOVA_FOCUS - pp.baf2ColP) / op : null
    }

    function ya(pp, op) {
      const gp = [];
      for (let Zp = 1; Zp <= 3; Zp++) {
        const Tp = [pp[0], pp[1] - Zp, pp[2]];
        if (!op(Tp)) return gp;
        gp.push(Tp)
      }
      return []
    }

    function sa(pp, op) {
      const gp = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let Zp = 0; Zp < 4; Zp++) {
        const Tp = Zp,
          zp = BZ(pp.focus, Tp, Ng.LASER_D);
        if (pp.lasers[Zp] || !pp.open[Zp] || !op(zp)) continue;
        const Op = [];
        for (let gp = 1; gp < Ng.LASER_D; gp++) {
          const Zp = BZ(pp.focus, Tp, gp);
          op(Zp) || Op.push(Zp)
        }
        gp.supports.push(...ya(zp, op)), 0 === Op.length ? gp.free.push(zp) : (gp.blocked.push(zp), gp.gaps.push(...Op))
      }
      return gp
    }
    const Ja = Ng.LASER_D - .25,
      La = 4,
      ka = 2,
      Ma = 16;
    const na = {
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
        blendMode: CD.e.Standard,
        soft: !0
      },
      Xa = {
        green: na,
        pink: {
          ...na,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function ma(pp, op) {
      const gp = {
        ...op.params
      };
      for (const [Tp, zp] of Object.entries(null !== (Zp = op.keys) && void 0 !== Zp ? Zp : {})) {
        var Zp;
        gp[Tp] = pp(zp)
      }
      return gp
    }
    const Wa = "buildAFactory2Game:",
      ca = 2 * Ng.LASER_D + 1,
      Ga = Ng.LASER_D;

    function wa(pp) {
      return pp(`${Wa}colFocusTip`, {
        need: ia(Ng.NOVA_FOCUS)
      })
    }

    function Pa(pp, op) {
      return pp(op.key, ma(pp, op))
    }

    function Ha(pp) {
      const op = pp.getStatus();
      return {
        status: op,
        entry: op ? pp.entryAtRoot(op.baf2ColAt) : void 0
      }
    }

    function ua(pp, op) {
      return {
        left: 100 * (Ga + pp) / ca + "%",
        top: 100 * (Ga + op) / ca + "%"
      }
    }

    function Ya(pp) {
      let {
        status: op,
        entry: gp
      } = pp;
      const Zp = Io(op.baf2ColLasers),
        Tp = Io(op.baf2ColSpots),
        zp = Io(op.baf2ColLive),
        Op = !0 === (null === gp || void 0 === gp ? void 0 : gp.on),
        Dp = Ng.LASER_D,
        ap = [];
      for (let jp = 0; jp < 4; jp++) {
        const [pp, , op] = aZ[jp];
        if (zp[jp]) {
          const gp = 100 * (Dp - 1) / ca,
            Zp = pp + op > 0 ? 100 * (Ga + 1) / ca : 100 * (Ga - (Dp - 1)) / ca,
            Tp = 100 * (Ga + .35) / ca,
            zp = 30 / ca,
            Bp = 0 !== pp ? {
              left: `${Zp}%`,
              width: `${gp}%`,
              top: `${Tp}%`,
              height: `${zp}%`
            } : {
              top: `${Zp}%`,
              height: `${gp}%`,
              left: `${Tp}%`,
              width: `${zp}%`
            };
          ap.push((0, lz.jsx)("i", {
            className: bT()("Baf2ColDiagramBeam", {
              Off: !Op
            }),
            style: Bp
          }, `beam${jp}`))
        }
        const gp = Zp[jp] ? "Baf2ColDiagramLaser" : Tp[jp] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        ap.push((0, lz.jsx)("i", {
          className: gp,
          style: ua(pp * Dp, op * Dp)
        }, `spot${jp}`))
      }
      for (let jp = 0; jp < 4; jp++) {
        if (Zp[jp] || !Tp[jp]) continue;
        const [pp, , gp] = aZ[jp];
        for (const Zp of ra(null !== (Bp = op.baf2ColGaps) && void 0 !== Bp ? Bp : 0, jp)) {
          var Bp;
          ap.push((0, lz.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: ua(pp * Zp, gp * Zp)
          }, `gap${jp},${Zp}`))
        }
      }
      for (const [jp, , qp] of null !== (Ip = null === gp || void 0 === gp ? void 0 : gp.blockers) && void 0 !== Ip ? Ip : []) {
        var Ip, lp, bp;
        const pp = jp - (null !== (lp = null === gp || void 0 === gp ? void 0 : gp.focus[0]) && void 0 !== lp ? lp : 0),
          op = qp - (null !== (bp = null === gp || void 0 === gp ? void 0 : gp.focus[2]) && void 0 !== bp ? bp : 0);
        ap.push((0, lz.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: ua(pp, op)
        }, `block${pp},${op}`))
      }
      return (0, lz.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [ap, (0, lz.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function xa(pp) {
      let {
        status: op
      } = pp;
      const {
        t: gp
      } = (0, iT.D)(), Zp = Io(op.baf2ColLive).filter(Boolean).length;
      return (0, lz.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, lz.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: wa(gp),
          children: gp(`${Wa}colLadder`)
        }), (0, lz.jsx)("ul", {
          children: [1, 2, 3, 4].map((pp => (0, lz.jsx)("li", {
            className: bT()({
              On: pp === Zp
            }),
            children: gp(`${Wa}colLadderChip`, {
              lasers: String(pp),
              time: Ca(pp)
            })
          }, pp)))
        })]
      })
    }

    function Qa(pp) {
      let {
        item: op,
        held: gp,
        need: Zp,
        cap: Tp
      } = pp;
      const {
        t: zp
      } = (0, iT.D)(), Op = Math.min(gp, Zp);
      return (0, lz.jsxs)("li", {
        className: bT()("Baf2ColTile", {
          Short: gp < Zp
        }),
        children: [(0, lz.jsx)(Ea, {
          item: op
        }), (0, lz.jsx)("b", {
          className: "Baf2ColTileValue",
          children: zp(`${Wa}colOutOf`, {
            amount: String(Op),
            cap: String(Zp)
          })
        }), (0, lz.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, lz.jsx)("i", {
            style: {
              width: 100 * Op / Zp + "%"
            }
          })
        }), gp > Zp && (0, lz.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: zp(`${Wa}colIntakeHeld`, {
            amount: String(gp),
            cap: String(Tp)
          })
        })]
      })
    }

    function Ea(pp) {
      let {
        item: op
      } = pp;
      const {
        t: gp
      } = (0, iT.D)();
      return (0, lz.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, lz.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, lz.jsx)(rT.b, {
            itemName: op,
            amount: 0
          })
        }), (0, lz.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, QT.f)(gp, op)
        })]
      })
    }

    function ha(pp) {
      switch (pp.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function ta(pp) {
      var op, gp, Tp;
      let {
        store: zp,
        close: Op
      } = pp;
      const {
        t: Dp
      } = (0, iT.D)(), ap = VO(), {
        status: Bp,
        entry: Ip
      } = function(pp) {
        const [op, gp] = (0, Zp.useState)((() => Ha(pp)));
        return (0, Zp.useEffect)((() => (gp(Ha(pp)), pp.subscribe((() => {
          gp(Ha(pp))
        })))), [pp]), op
      }(zp), [lp, bp] = (0, Zp.useState)(null), jp = null === Bp || void 0 === Bp ? void 0 : Bp.baf2ColHold;
      (0, Zp.useEffect)((() => {
        bp(null)
      }), [jp]);
      const qp = (0, Zp.useRef)({
          p: -1,
          n: 0
        }),
        Cp = null !== (op = null === Bp || void 0 === Bp ? void 0 : Bp.baf2ColP) && void 0 !== op ? op : -1;
      Cp < qp.current.p && qp.current.n++, qp.current.p = Cp;
      const ip = (0, Zp.useRef)(null),
        [Up] = (0, Zp.useState)((() => {
          return (pp = zp.heldAtOpen()) === gZ || pp === ZZ ? {
            key: `${ja}colBeltItIn`,
            item: pp
          } : null;
          var pp
        }));
      if (!Bp) return null;
      const rp = Bp.baf2ColMember,
        dp = Bp.baf2ColP >= 0,
        Vp = function(pp, op) {
          if (pp.baf2ColP >= 0 && pp.baf2ColDraw > 0) {
            const op = pp.baf2ColWant > 0 ? Math.min(1, pp.baf2ColDraw / pp.baf2ColWant) : 0;
            return {
              focus: pp.baf2ColFocusPerS * op,
              draw: pp.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === pp.baf2ColState && op && op.draw > 0 ? {
            ...op,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(Bp, ip.current);
      ip.current = Vp.draw > 0 ? Vp : null;
      const vp = "slowed" === Bp.baf2ColState || "noPower" === Bp.baf2ColState,
        Sp = Aa(Bp),
        Rp = null !== lp && void 0 !== lp ? lp : Bp.baf2ColHold,
        Fp = function(pp) {
          var op, gp;
          return "idle" === pp.baf2ColRxState ? null : null !== (op = null === (gp = va(pp)) || void 0 === gp ? void 0 : gp.fix) && void 0 !== op ? op : null
        }(Bp),
        Ap = null === Fp && null === Up ? function(pp) {
          var op;
          const gp = pp.baf2ColSentTo;
          if (!gp) return null;
          const Zp = null !== (op = pp.baf2ColSentHeld) && void 0 !== op ? op : null;
          return {
            key: null === Zp ? `${ja}colNovaSentToMachine` : `${ja}colNovaSentTo`,
            target: gp,
            held: Zp
          }
        }(Bp) : null,
        yp = dp ? Dp(`${Wa}colFocusOf`, {
          focus: ia(Bp.baf2ColP),
          need: ia(Ng.NOVA_FOCUS)
        }) : null;
      return (0, lz.jsx)(DO.c, {
        close: Op,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, lz.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, lz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, lz.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, lz.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, lz.jsx)(rT.b, {
                  itemName: pZ,
                  amount: 0
                })
              }), (0, lz.jsxs)("div", {
                children: [(0, lz.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, QT.f)(Dp, pZ)
                }), (0, lz.jsx)("p", {
                  children: Pa(Dp, Sa(Bp))
                })]
              })]
            }), (0, lz.jsx)(aO.i, {
              onClick: Op
            })]
          }), (0, lz.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, lz.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, lz.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, lz.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Dp(Fa(Bp), {
                    time: null === Sp ? "" : Bz(Dp, Sp)
                  })
                }), (0, lz.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, lz.jsx)("i", {
                    style: {
                      width: (dp ? 100 * Bp.baf2ColP / Ng.NOVA_FOCUS : 0) + "%"
                    }
                  }, qp.current.n)
                }), (0, lz.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, lz.jsxs)("span", {
                    title: wa(Dp),
                    children: [(0, lz.jsx)("b", {
                      children: ia(Vp.focus)
                    }), " ", Dp(`${Wa}colFocusPerS`)]
                  }), (0, lz.jsxs)("span", {
                    className: bT()("Baf2ColDraw", {
                      Short: vp
                    }),
                    children: [(0, lz.jsx)(UT.e, {
                      name: "bolt"
                    }), vp ? Dp(`${Wa}colDrawOf`, {
                      draw: ia(Bp.baf2ColDraw),
                      want: ia(Bp.baf2ColWant)
                    }) : Dp(`${Wa}colPowerPerS`, {
                      rate: ia(Vp.draw)
                    })]
                  }), null !== yp && (0, lz.jsx)("span", {
                    className: "Soft",
                    children: yp
                  })]
                })]
              }), (0, lz.jsx)("p", {
                className: bT()("Baf2ColState", ha(Bp)),
                children: Pa(Dp, Ra(Bp))
              }), null !== Fp && (0, lz.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Dp(Fp)
              }), null === Fp && null !== Up && (0, lz.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Dp(Up.key, {
                  item: (0, QT.f)(Dp, Up.item)
                })
              }), Ap && (0, lz.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Dp(Ap.key, {
                  target: (0, QT.f)(Dp, Ap.target),
                  amount: String(null !== (gp = Ap.held) && void 0 !== gp ? gp : 0)
                })
              }), (0, lz.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, lz.jsx)(Qa, {
                  item: gZ,
                  held: Bp.baf2ColSa,
                  need: Ng.NOVA_SA,
                  cap: Ng.SA_CAP
                }), (0, lz.jsx)(Qa, {
                  item: ZZ,
                  held: Bp.baf2ColGd,
                  need: Ng.NOVA_GD,
                  cap: Ng.GD_CAP
                }), (0, lz.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, lz.jsx)(Ea, {
                    item: "Nova Matter"
                  }), (0, lz.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Dp(`${Wa}colNovaHeld`, {
                      amount: String(Bp.baf2ColOut),
                      cap: String(Ng.OUT_CAP)
                    })
                  }), rp && (0, lz.jsx)(aO.m, {
                    className: "Baf2ColTake",
                    disabled: 0 === Bp.baf2ColOut,
                    onClick: () => {
                      ap.send(jo, {
                        baf2ColAt: Bp.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: Dp(`${Wa}colTake`)
                  })]
                })]
              }), rp && (0, lz.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": Rp,
                className: bT()("Baf2ColHold", {
                  On: Rp
                }),
                onClick: pp => {
                  pp.detail > 0 && pp.currentTarget.blur(), bp(!Rp), ap.send(jo, {
                    baf2ColAt: Bp.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !Rp
                  })
                },
                children: [(0, lz.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, lz.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, lz.jsx)("b", {
                    children: Dp(`${Wa}colHold`)
                  }), (0, lz.jsx)("span", {
                    children: Dp(`${Wa}colHoldNote`)
                  })]
                })]
              })]
            }), (0, lz.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, lz.jsx)(Ya, {
                status: Bp,
                entry: Ip
              }), (0, lz.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Va(Bp.baf2ColLasers, Bp.baf2ColSpots, Bp.baf2ColLive, Vp.beamsOn, null !== (Tp = Bp.baf2ColGaps) && void 0 !== Tp ? Tp : 0).map((pp => (0, lz.jsxs)("li", {
                  className: pp.tone,
                  children: [(0, lz.jsx)("b", {
                    children: Pa(Dp, pp.title)
                  }), null !== pp.hint && (0, lz.jsx)("span", {
                    children: Pa(Dp, pp.hint)
                  })]
                }, pp.dir)))
              }), (0, lz.jsx)(xa, {
                status: Bp
              })]
            })]
          })]
        })
      })
    }
    const ea = "buildAFactory2Game:",
      fa = 36e5,
      Ka = 864e5;

    function Na(pp, op, gp) {
      return Math.max(0, Math.ceil((pp + op - Math.max(gp, pp)) / 1e3))
    }

    function pB(pp) {
      return pp.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function oB(pp) {
      return "Homestead" === pp
    }

    function gB(pp) {
      return function(pp) {
        let op = 0;
        for (const gp of pp) {
          const pp = /^Island ([1-9]\d{0,5})$/.exec(gp);
          pp && (op = Math.max(op, Number(pp[1])))
        }
        return `Island ${op+1}`
      }(pp.map((pp => pp.baf2IslandName)))
    }

    function ZB(pp, op) {
      return function(pp) {
        return `${ea}islandsBlocked${pp[0].toUpperCase()}${pp.slice(1)}`
      }("degraded" === pp && 0 === op ? "stuck" : pp)
    }

    function TB(pp) {
      return pp.filter((pp => {
        var op;
        return !pp.baf2IslandActive && void 0 === pp.baf2IslandUnreadable && void 0 === (null === (op = pp.baf2IslandCoop) || void 0 === op ? void 0 : op.baf2CoopState)
      })).length
    }

    function zB(pp) {
      return "coopMoving" === pp || "coopUnreachable" === pp
    }

    function OB(pp, op) {
      const gp = op > 0;
      return {
        change: null === pp && !gp,
        switch: (null === pp || "degraded" === pp || zB(pp)) && !gp,
        rename: "loading" !== pp && "degraded" !== pp && "stuck" !== pp
      }
    }

    function DB(pp, op) {
      return void 0 === pp || "corrupt" === pp && op
    }
    const aB = FT.b + 15e3;

    function BB(pp, op, gp) {
      if (null !== pp && void 0 !== pp && pp.untilGone) {
        var Zp;
        return !("dismiss" === pp.untilGone && void 0 === (null === (Zp = op.baf2IslandCoop) || void 0 === Zp ? void 0 : Zp.baf2CoopState)) && gp - pp.atMs < aB
      }
      return void 0 !== pp && gp - pp.atMs < FT.b && op.baf2IslandName === pp.from
    }

    function IB(pp) {
      return "core" === (null === pp || void 0 === pp ? void 0 : pp.kind) ? pp.core : "islands" === (null === pp || void 0 === pp ? void 0 : pp.kind) ? pp.backToCore : void 0
    }

    function lB(pp) {
      return `\0${pp}\0`
    }

    function bB(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Zp = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const zp of Object.keys(gp)) Zp[zp] = lB(zp);
      let Tp = Object.keys(Zp).length > 0 ? pp(op, Zp) : pp(op);
      for (const [zp, Op] of Object.entries(gp)) Tp = Tp.split(lB(zp)).join(Op);
      return Tp
    }

    function jB(pp, op) {
      return pp ? op ? "enabled" : "disabled" : "hidden"
    }
    const qB = {
      removed: `${ea}islandsCoopRemoved`,
      deleted: `${ea}islandsCoopDeleted`,
      notReady: `${ea}islandsCoopNotReady`,
      gone: `${ea}islandsCoopGone`
    };

    function CB(pp) {
      var op;
      return "member" !== (null === (op = pp.baf2IslandCoop) || void 0 === op ? void 0 : op.baf2CoopRole) && "newer" !== pp.baf2IslandUnreadable
    }

    function iB(pp, op, gp, Zp, Tp, zp) {
      const Op = pp.baf2IslandActive,
        Dp = pp.baf2IslandUnreadable,
        ap = pp.baf2IslandCoop,
        Bp = function(pp, op, gp) {
          return {
            switch: pp.switch && void 0 === op,
            delete: pp.change && DB(op, gp)
          }
        }(op, Dp, Zp),
        Ip = Op && void 0 !== ap && void 0 === ap.baf2CoopState && "coopUnreachable" === zp,
        lp = {
          switch: jB((!Op || Ip) && void 0 === Dp, Ip || Bp.switch),
          switchLabel: Ip ? "tryAgain" : "switch",
          rename: jB(!0, op.rename),
          delete: jB(!Op, Bp.delete),
          deleteWaits: !Op && DB(Dp, Zp),
          people: jB(void 0 !== pp.baf2IslandInvitable || Tp && Op && void 0 === Dp && void 0 === ap, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        bp = !Op && Bp.delete;
      if (void 0 === ap) return gp ? {
        ...lp,
        delete: jB(!Op, !1),
        deleteWaits: !1,
        note: bp ? {
          key: `${ea}islandsCoopKeepOwn`
        } : null
      } : lp;
      const jp = ap.baf2CoopState,
        qp = ap.baf2CoopMembers.length > 1,
        Cp = {
          ...lp,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== jp && "member" === ap.baf2CoopRole) return {
        ...Cp,
        dismiss: jB(!0, op.rename),
        note: {
          key: qB[jp],
          names: {
            owner: ap.baf2CoopOwner
          }
        }
      };
      if (void 0 !== jp) {
        let pp = {
          key: `${ea}islandsCoopOwnLost`
        };
        return bp && qp ? pp = {
          key: `${ea}islandsCoopDeleteMembers`
        } : bp && gp && (pp = {
          key: `${ea}islandsCoopKeepOwn`
        }), {
          ...Cp,
          delete: jB(!Op, Bp.delete && !qp && !gp),
          deleteWaits: lp.deleteWaits && !qp && !gp,
          note: pp
        }
      }
      if ("member" === ap.baf2CoopRole) return {
        ...lp,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: jB(!0, Op ? op.switch : op.rename)
      };
      const ip = ap.baf2CoopManageHere;
      let Up = null;
      var rp;
      ip || Op ? bp && qp ? Up = {
        key: `${ea}islandsCoopDeleteMembers`
      } : bp && gp && (Up = {
        key: `${ea}islandsCoopKeepOwn`
      }) : Up = {
        key: null !== (rp = ap.baf2CoopLeft) && void 0 !== rp && rp.length ? `${ea}islandsCoopManageThereClaim` : `${ea}islandsCoopManageThere`
      };
      return {
        ...lp,
        rename: jB(!0, op.rename && ip),
        delete: jB(!Op, Bp.delete && !qp && !gp),
        deleteWaits: lp.deleteWaits && !qp && !gp,
        people: "enabled",
        peopleLabel: "players",
        unshare: jB(ip && Op && !qp, op.change),
        remove: ip,
        note: Up
      }
    }

    function UB(pp) {
      var op;
      const gp = pp.baf2IslandCoop;
      if ("owner" !== (null === gp || void 0 === gp ? void 0 : gp.baf2CoopRole) || void 0 !== gp.baf2CoopState || null === (op = gp.baf2CoopLeft) || void 0 === op || !op.length) return null;
      const Zp = pp.baf2IslandActive && gp.baf2CoopManageHere;
      return {
        left: gp.baf2CoopLeft,
        claim: Zp,
        goThere: !Zp && gp.baf2CoopManageHere
      }
    }

    function rB(pp) {
      return pp.baf2CoopMembers.length >= pp.baf2CoopMax
    }

    function dB(pp, op, gp) {
      return void 0 !== pp && op < pp.answer && gp - pp.atMs < FT.b
    }
    const VB = "buildAFactory2Game:";

    function vB(pp, op) {
      return {
        onKeyDown: gp => {
          gp.stopPropagation(), gp.nativeEvent.isComposing || 229 === gp.nativeEvent.keyCode || ("Enter" === gp.key ? (gp.preventDefault(), pp()) : "Escape" === gp.key && (gp.preventDefault(), op()))
        }
      }
    }

    function SB(pp) {
      return {
        onKeyDown: op => {
          "Escape" !== op.key || op.nativeEvent.isComposing || (op.preventDefault(), op.stopPropagation(), pp())
        }
      }
    }

    function RB(pp) {
      pp.currentTarget.select()
    }

    function FB(pp, op) {
      (0, Zp.useEffect)((() => {
        var gp;
        pp && (null === (gp = op.current) || void 0 === gp || gp.scrollIntoView({
          block: "nearest"
        }))
      }), [pp, op])
    }

    function AB(pp) {
      const [op, gp] = (0, Zp.useState)(null);
      return (0, Zp.useEffect)((() => {
        const op = document.querySelector(".UiRequests"),
          Zp = pp.current;
        if (!op || !Zp || "undefined" === typeof ResizeObserver) return;
        const Tp = () => {
          const pp = op.getBoundingClientRect(),
            Tp = Zp.getBoundingClientRect(),
            zp = Zp.parentElement,
            Op = zp && parseFloat(getComputedStyle(zp).paddingTop) || 0,
            Dp = function(pp, op, gp, Zp) {
              if (!pp || pp.height <= 0 || pp.right <= op.left || pp.left >= op.right) return null;
              const Tp = Math.max(Zp, pp.bottom + 8);
              return {
                marginTop: Math.round(Tp - Zp),
                maxHeight: Math.max(0, Math.floor(gp - Tp - Zp))
              }
            }(pp, Tp, window.innerHeight, Op);
          gp((pp => (null === pp || void 0 === pp ? void 0 : pp.marginTop) === (null === Dp || void 0 === Dp ? void 0 : Dp.marginTop) && (null === pp || void 0 === pp ? void 0 : pp.maxHeight) === (null === Dp || void 0 === Dp ? void 0 : Dp.maxHeight) ? pp : Dp))
        };
        Tp();
        const zp = new ResizeObserver(Tp);
        return zp.observe(op), window.addEventListener("resize", Tp), () => {
          zp.disconnect(), window.removeEventListener("resize", Tp)
        }
      }), [pp]), op
    }

    function yB() {
      (0, Zp.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function sB(pp) {
      (0, Zp.useEffect)((() => {
        var op;
        null === (op = pp.current) || void 0 === op || op.focus()
      }), [pp])
    }

    function JB(pp) {
      const [op, gp] = (0, Zp.useState)(Date.now);
      return (0, Zp.useEffect)((() => {
        const op = window.setInterval((() => {
          gp(Date.now())
        }), pp);
        return () => {
          window.clearInterval(op)
        }
      }), [pp]), op
    }

    function LB(pp) {
      let {
        tier: op,
        t: gp
      } = pp;
      const {
        kind: Zp,
        short: Tp
      } = ip(op), zp = jp(op, qp), Op = gp(`${VB}${zp.key}`, {
        ...zp.params,
        name: gp(`${VB}${Up(op).nameKey}`)
      });
      return (0, lz.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, lz.jsx)("span", {
          className: bT()("Baf2IslandTierPip", {
            Stage: "tier" !== Zp
          }),
          "aria-hidden": "true",
          children: Tp
        }), Op]
      })
    }

    function kB(pp) {
      let {
        note: op,
        className: gp,
        t: Zp
      } = pp;
      return (0, lz.jsx)("p", {
        className: bT()("Baf2IslandNote", gp),
        children: bB(Zp, op.key, op.names, op.params)
      })
    }
    const MB = "buildAFactory2Game:";

    function nB(pp) {
      let {
        message: op,
        arrivedAtMs: gp,
        close: Tp,
        leave: zp
      } = pp;
      const Op = VO(),
        {
          t: Dp
        } = (0, iT.D)(),
        ap = JB(1e3),
        Bp = (0, Zp.useRef)(null);
      yB(), (0, Zp.useEffect)((() => {
        var pp;
        null === (pp = Bp.current) || void 0 === pp || pp.focus()
      }), []);
      const Ip = Na(gp, op.baf2TransferInMs, ap),
        lp = gp + op.baf2TransferInMs - 1e3,
        [bp, jp] = (0, Zp.useState)(null);
      (0, Zp.useEffect)((() => {
        const pp = window.setTimeout((() => {
          jp(lp)
        }), Math.max(0, lp - Date.now()));
        return () => {
          window.clearTimeout(pp)
        }
      }), [lp]);
      const qp = bp === lp || ap >= lp,
        Cp = op.baf2TransferIsland,
        ip = op.baf2TransferOwner;
      return (0, lz.jsx)(DO.c, {
        close: Tp,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, lz.jsxs)("section", {
          ref: Bp,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, lz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, lz.jsxs)("div", {
              children: [(0, lz.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === ip ? bB(Dp, `${MB}islandsTransferOwn`, {
                  island: Cp
                }) : bB(Dp, `${MB}islandsTransfer`, {
                  island: Cp,
                  owner: ip
                })
              }), (0, lz.jsx)("p", {
                children: qp ? Dp(`${MB}islandsTransferNow`) : Dp(`${MB}islandsTransferIn`, {
                  time: Bz(Dp, Ip)
                })
              })]
            }), (0, lz.jsx)(aO.i, {
              ariaLabel: Dp(`${MB}islandsClose`),
              onClick: Tp
            })]
          }), !qp && (0, lz.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, lz.jsx)("p", {
              className: "Baf2TransferNote",
              children: Dp(`${MB}islandsTransferNote`)
            }), (0, lz.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, lz.jsx)(aO.d, {
                onClick: () => {
                  Op.send(Zo, {
                    baf2CoopAction: "stay"
                  }), zp()
                },
                children: Dp(`${MB}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var XB = gp(1946),
      mB = gp(1453),
      WB = gp.n(mB);
    const cB = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const GB = "buildAFactory2Game:",
      wB = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function PB(pp, op, gp) {
      return void 0 === op ? gp : "string" === typeof op ? op : Array.isArray(op) ? op.map((op => "string" === typeof op ? op : "translationKey" in op ? pp(op.translationKey) : "")).join("") : pp(op.translationKey)
    }

    function HB(pp) {
      const op = {};
      for (const [gp, Zp] of Object.entries(null !== pp && void 0 !== pp ? pp : {})) op[gp] = Zp < 0 ? az(Zp) : Zp.toLocaleString("en-US");
      return op
    }

    function uB(pp, op) {
      const gp = op ? "touch" : "mouse";
      return {
        use: pp(`${GB}lookUse_${gp}`),
        Use: pp(`${GB}lookUseStart_${gp}`)
      }
    }
    const YB = (0, Zp.memo)((function(pp) {
      let {
        item: op
      } = pp;
      return (0, lz.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, lz.jsx)(rT.b, {
          itemName: op,
          amount: 0
        })
      })
    }));

    function xB(pp) {
      let {
        label: op,
        percent: gp,
        progress: Zp
      } = pp;
      return (0, lz.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, lz.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${op}: ${Zp}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": gp,
          children: (0, lz.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${gp}%`
            }
          })
        }), (0, lz.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: Zp
        })]
      })
    }

    function QB(pp) {
      let {
        chips: op
      } = pp;
      return (0, lz.jsx)("span", {
        className: "Baf2QuestChips",
        children: op.map((pp => {
          let [op, gp, Zp] = pp;
          const Tp = gp >= Zp;
          return (0, lz.jsxs)("span", {
            className: bT()("Baf2QuestChip", {
              Met: Tp
            }),
            children: [(0, lz.jsx)(YB, {
              item: op
            }), (0, lz.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: Tp ? `\u2713${Zp}` : `${gp}/${Zp}`
            })]
          }, op)
        }))
      })
    }

    function EB(pp, op) {
      const {
        key: gp,
        params: Zp
      } = jp(op, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return pp(`${GB}${gp}`, {
        ...Zp,
        name: pp(`${GB}${Up(op).nameKey}`)
      })
    }

    function hB(pp) {
      let {
        core: op,
        t: gp
      } = pp;
      const [Zp, Tp] = op, zp = Tp > 0 ? Math.floor(100 * Zp / Tp) : 100;
      return (0, lz.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": gp(`${GB}questCoreLabel`, {
          have: String(Zp),
          need: String(Tp)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": zp,
        children: [(0, lz.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: gp(`${GB}questCore`, {
            percent: String(zp)
          })
        }), (0, lz.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, lz.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${zp}%`
            }
          })
        })]
      })
    }

    function tB(pp) {
      let {
        rows: op,
        t: gp
      } = pp;
      const Zp = op.filter((pp => pp.done)).length;
      return (0, lz.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": gp(`${GB}questStepsProgress`, {
          done: String(Zp),
          total: String(op.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": op.length,
        "aria-valuenow": Zp,
        children: op.map((pp => (0, lz.jsx)("span", {
          className: bT()("Baf2QuestSegment", {
            Done: pp.done,
            Current: pp.current
          })
        }, pp.id)))
      })
    }
    const eB = (0, Zp.memo)(KB, fB);

    function fB(pp, op) {
      const gp = gp => pp.view.itemNames[gp] === op.view.itemNames[gp];
      return pp.t === op.t && pp.extra === op.extra && (null === pp.row.item || gp(pp.row.item)) && pp.row.madeFor.every(gp) && pp.row.also.every(gp) && WB()(pp.row, op.row)
    }

    function KB(pp) {
      let {
        row: op,
        view: gp,
        t: Zp,
        extra: Tp
      } = pp;
      const {
        isTouchScreen: zp
      } = (0, DT.m)(["isTouchScreen"]), Op = op.item ? function(pp, op, gp) {
        return 1 !== gp && cB.has(pp) ? CT(op) : null
      }(op.key, op.item, op.total) : null, Dp = Op ? Zp(Op) : op.item ? PB(Zp, gp.itemNames[op.item], op.item) : "", ap = op.also.map((pp => PB(Zp, gp.itemNames[pp], pp))), Bp = ap.join(", "), Ip = function(pp, op) {
        var gp;
        return op.length < 2 ? null !== (gp = op[0]) && void 0 !== gp ? gp : "" : pp(`${GB}listAnd`, {
          rest: op.slice(0, -1).join(pp(`${GB}listComma`)),
          last: op[op.length - 1]
        })
      }(Zp, [Dp, ...ap]), lp = Zp(`${GB}${op.key}`, {
        ...uB(Zp, zp),
        ...HB(op.params),
        item: Dp,
        also: Bp,
        itemList: Ip,
        total: String(op.total)
      }), [bp, ...jp] = lp.split("\n"), qp = op.total > 1 && !op.done && !op.away;
      return (0, lz.jsxs)("li", {
        className: bT()("Baf2QuestStep", {
          Done: op.done,
          Current: op.current,
          JustFinished: op.justFinished,
          Away: op.away
        }),
        children: [!op.done && null !== op.item && (0, lz.jsx)(YB, {
          item: op.item
        }), (op.done || null === op.item) && (0, lz.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: op.done ? "\u2713" : "\u25cb"
        }), (0, lz.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, lz.jsx)("strong", {
            children: bp
          }), jp.length > 0 && (0, lz.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: jp.join(" ")
          }), !op.done && op.madeFor.length > 0 && (0, lz.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Zp("buildAFactory2Game:questRowFor", {
              items: op.madeFor.map((pp => PB(Zp, gp.itemNames[pp], pp))).join(" \u2192 ")
            })
          }), qp && (0, lz.jsx)(xB, {
            label: bp,
            percent: Math.round(100 * op.amount / op.total),
            progress: `${op.amount.toLocaleString("en-US")}/${op.total.toLocaleString("en-US")}`
          }), !op.done && !op.away && op.chips && op.chips.length > 0 && (0, lz.jsx)(QB, {
            chips: op.chips
          }), Tp]
        })]
      })
    }
    const NB = "buildAFactory2Game:",
      pI = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      oI = {
        on: `${NB}tutorialButtonOn`,
        hud: `${NB}tutorialButtonHud`,
        off: `${NB}tutorialButtonOff`
      },
      gI = {
        on: `${NB}tutorialPickedOn`,
        hud: `${NB}tutorialPickedHud`,
        off: `${NB}tutorialPickedOff`
      };
    class ZI {
      constructor(pp, op, gp) {
        this.requests = pp, this.quests = op, this.toasts = gp
      }
      next() {
        const pp = function(pp) {
            return Jp[(Jp.indexOf(pp) + 1) % Jp.length]
          }(this.quests.get().tutorial),
          op = this.quests.setTutorial(pp);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: pp,
          baf2TutorialSeq: op
        }), this.toasts.show({
          baf2ToastText: [(0, Yp.ud)({
            translationKey: gI[pp]
          }, Yp.E.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function TI(pp, op) {
      let [gp, Zp] = op;
      return pp(`${GB}${gp}`, HB(Zp))
    }

    function zI(pp) {
      let [op, gp] = pp;
      return op + JSON.stringify(gp)
    }

    function OI(pp) {
      let {
        goal: op,
        t: gp
      } = pp;
      return op ? (0, lz.jsx)("span", {
        className: "Baf2BookGoal",
        children: gp(`${GB}${op}`)
      }) : null
    }

    function DI(pp) {
      let {
        view: op,
        t: gp
      } = pp;
      if (!op.name) return null;
      const Zp = nT(op.rows);
      return (0, lz.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, lz.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: gp(`${GB}currentQuest`)
        }), (0, lz.jsx)("strong", {
          className: "Baf2BookTitle",
          children: TI(gp, op.name)
        }), (0, lz.jsx)(OI, {
          goal: op.goal,
          t: gp
        }), Zp.length > 1 && (0, lz.jsx)(tB, {
          rows: Zp,
          t: gp
        }), (0, lz.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: op.rows.map((pp => (0, lz.jsx)(eB, {
            row: pp,
            view: op,
            t: gp
          }, pp.id)))
        }), op.reward && (0, lz.jsxs)("span", {
          className: "Baf2BookReward",
          children: [gp(`${GB}questReward`), (0, lz.jsx)(YB, {
            item: op.reward
          }), PB(gp, op.itemNames[op.reward], op.reward)]
        })]
      })
    }

    function aI(pp) {
      let {
        quest: op,
        upcoming: gp,
        t: Zp
      } = pp;
      return (0, lz.jsxs)("li", {
        className: bT()("Baf2BookQuest", {
          Done: op[3],
          Upcoming: gp
        }),
        children: [(0, lz.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: op[3] ? "\u2713" : "\u25cb"
        }), (0, lz.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, lz.jsx)("strong", {
            className: "Baf2BookTitle",
            children: TI(Zp, op)
          }), (0, lz.jsx)(OI, {
            goal: op[2],
            t: Zp
          })]
        })]
      })
    }

    function BI(pp) {
      let {
        done: op,
        total: gp,
        t: Zp
      } = pp;
      const Tp = gp > 0 ? Math.round(100 * op / gp) : 0,
        zp = Zp(`${GB}questBookChapterProgress`, {
          done: String(op),
          total: String(gp)
        });
      return (0, lz.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, lz.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": zp,
          "aria-valuemin": 0,
          "aria-valuemax": gp,
          "aria-valuenow": op,
          children: (0, lz.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${Tp}%`
            }
          })
        }), (0, lz.jsx)("span", {
          className: "Baf2BookProgressText",
          children: zp
        })]
      })
    }

    function II(pp) {
      let {
        view: op,
        tier: gp,
        quests: Zp,
        t: Tp
      } = pp;
      const zp = gp === op.tier,
        Op = (null !== Zp && void 0 !== Zp ? Zp : []).filter((pp => !pp[4])),
        Dp = (null !== Zp && void 0 !== Zp ? Zp : []).filter((pp => pp[4])),
        ap = Op.filter((pp => pp[3])).length,
        Bp = zp && op.name ? zI(op.name) : null,
        Ip = Op.findIndex((pp => !pp[3] && zI(pp) === Bp));
      return (0, lz.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, lz.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, lz.jsx)("h3", {
            children: EB(Tp, gp)
          }), Op.length > 0 && (0, lz.jsx)(BI, {
            done: ap,
            total: Op.length,
            t: Tp
          }), zp && op.core && (0, lz.jsx)(hB, {
            core: op.core,
            t: Tp
          })]
        }), (0, lz.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === Zp && zp && (0, lz.jsx)(DI, {
            view: op,
            t: Tp
          }), Op.map(((pp, gp) => gp === Ip ? (0, lz.jsx)(DI, {
            view: op,
            t: Tp
          }, zI(pp)) : (0, lz.jsx)(aI, {
            quest: pp,
            upcoming: !pp[3],
            t: Tp
          }, zI(pp))))]
        }), zp && op.side && (0, lz.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, lz.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: Tp(`${GB}questSide`)
          }), (0, lz.jsx)("strong", {
            className: "Baf2BookTitle",
            children: TI(Tp, op.side.name)
          }), (0, lz.jsx)(OI, {
            goal: op.side.goal,
            t: Tp
          }), (0, lz.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, lz.jsx)(eB, {
              row: op.side.row,
              view: op,
              t: Tp
            })
          })]
        }), Dp.length > 0 && (0, lz.jsxs)(lz.Fragment, {
          children: [(0, lz.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: Tp(`${GB}questBookSidesDone`)
          }), (0, lz.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Dp.map((pp => (0, lz.jsx)(aI, {
              quest: pp,
              upcoming: !1,
              t: Tp
            }, zI(pp))))
          })]
        })]
      })
    }

    function lI(pp) {
      var op, gp, zp;
      let {
        store: Op,
        tutorial: Dp,
        close: ap
      } = pp;
      const {
        t: Bp
      } = (0, iT.D)(), lp = (0, XB.h)(AT, Op.get()), bp = null !== (op = lp.tier) && void 0 !== op ? op : 1, [jp, qp] = (0, Zp.useState)(null), Up = (null === jp || void 0 === jp ? void 0 : jp.at) === bp ? jp.tier : bp, rp = (0, Zp.useRef)(null), dp = null !== lp.chapters;
      (0, Zp.useEffect)((() => {
        var pp;
        rp.current && (rp.current.scrollTop = 0);
        const op = null === (pp = rp.current) || void 0 === pp ? void 0 : pp.querySelector(".Baf2BookQuest.Current");
        if (rp.current && op) {
          const pp = op.getBoundingClientRect().bottom - rp.current.getBoundingClientRect().bottom;
          pp > 0 && (rp.current.scrollTop += Math.min(pp, op.getBoundingClientRect().top - rp.current.getBoundingClientRect().top))
        }
      }), [Up, dp]);
      const Vp = null === (gp = lp.chapters) || void 0 === gp ? void 0 : gp.find((pp => {
        let [op] = pp;
        return op === Up
      }));
      return (0, lz.jsx)(DO.c, {
        close: ap,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, lz.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: wB,
          children: [(0, lz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, lz.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: Bp(`${GB}questBookTitle`)
            }), (0, lz.jsx)(aO.m, {
              className: "Baf2BookTutorialButton",
              disabled: !lp.tutorialKnown,
              ariaLabel: Bp(oI[lp.tutorial]),
              title: Bp(oI[lp.tutorial]),
              onClick: () => {
                Dp.next()
              },
              children: (0, lz.jsx)(UT.e, {
                name: pI[lp.tutorial]
              })
            }), (0, lz.jsx)(aO.i, {
              onClick: ap
            })]
          }), (0, lz.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": Bp(`${GB}questBookChapters`),
            "data-pad-initial-area": !0,
            children: Tp.slice(0, Ip()).map(((pp, op) => {
              const gp = op + 1,
                {
                  kind: Zp,
                  short: Tp
                } = ip(gp),
                zp = Cp(gp, bp),
                Op = zp ? Bp(`${GB}coreAtomicHidden`) : EB(Bp, gp);
              return (0, lz.jsx)("li", {
                children: (0, lz.jsx)("button", {
                  type: "button",
                  className: bT()({
                    Stage: "tier" !== Zp,
                    Atomic: "atomic" === Zp,
                    Current: gp === bp,
                    Selected: gp === Up
                  }),
                  disabled: gp > bp,
                  "aria-pressed": gp === Up,
                  "aria-label": Op,
                  title: zp ? void 0 : Op,
                  onClick: () => {
                    qp({
                      tier: gp,
                      at: bp
                    })
                  },
                  children: zp ? "?" : Tp
                })
              }, pp.nameKey)
            }))
          }), (0, lz.jsxs)("div", {
            ref: rp,
            className: "Baf2BookBody",
            children: [kT(lp) && Up === bp && (0, lz.jsx)("p", {
              className: "Baf2BookEmpty",
              children: Bp(`${GB}questBookAllDone`)
            }), (0, lz.jsx)(II, {
              view: lp,
              tier: Up,
              quests: null !== (zp = null === Vp || void 0 === Vp ? void 0 : Vp[1]) && void 0 !== zp ? zp : null,
              t: Bp
            })]
          })]
        })
      })
    }
    const bI = "buildAFactory2Game:";

    function jI(pp) {
      let {
        tiers: op,
        from: gp,
        tier: Zp,
        shown: Tp,
        hb: zp
      } = pp;
      const {
        t: Op
      } = (0, iT.D)(), Dp = op.map(((pp, op) => {
        const Dp = gp + op,
          {
            kind: ap,
            short: Bp
          } = ip(Dp),
          Ip = Cp(Dp, Zp);
        return (0, lz.jsx)("li", {
          children: (0, lz.jsx)("button", {
            type: "button",
            className: bT()({
              Stage: "tier" !== ap,
              Silhouette: Ip,
              Reached: Dp <= Zp,
              Current: Dp === Zp,
              Next: Dp === Zp + 1,
              Selected: Dp === Tp
            }),
            disabled: Ip,
            "aria-pressed": Dp === Tp,
            "aria-label": Ip ? Op(`${bI}coreAtomicHidden`) : void 0,
            title: Ip ? void 0 : Op(`${bI}${pp.nameKey}`),
            onClick: () => {
              zp(Dp)
            },
            children: Ip ? "?" : Bp
          })
        }, pp.nameKey)
      }));
      return (0, lz.jsx)(lz.Fragment, {
        children: Dp
      })
    }

    function qI(pp) {
      let {
        id: op,
        label: gp,
        tiers: Zp,
        from: Tp,
        ...zp
      } = pp;
      return (0, lz.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, lz.jsx)("span", {
          id: op,
          className: "Baf2CoreLadderLabel",
          children: gp
        }), (0, lz.jsx)("ol", {
          "aria-labelledby": op,
          children: (0, lz.jsx)(jI, {
            ...zp,
            tiers: Zp,
            from: Tp
          })
        })]
      })
    }

    function CI(pp) {
      const {
        t: op
      } = (0, iT.D)(), gp = Tp.findIndex((pp => void 0 !== pp.stage)), Zp = Tp.findIndex((pp => void 0 !== pp.reactorTier)), zp = gp < 0 ? Tp : Tp.slice(0, gp), Op = gp < 0 ? [] : Tp.slice(gp, Zp < 0 ? void 0 : Zp), ap = Zp < 0 || !Dp() ? [] : Tp.slice(Zp);
      return (0, lz.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, lz.jsx)(qI, {
          ...pp,
          id: "baf2CoreTiersLabel",
          label: op(`${bI}coreTiersLabel`),
          tiers: zp,
          from: 1
        }), Op.length > 0 && (0, lz.jsx)(qI, {
          ...pp,
          id: "baf2CoreStagesLabel",
          label: op(`${bI}coreStagesLabel`),
          tiers: Op,
          from: gp + 1
        }), ap.length > 0 && (0, lz.jsx)(qI, {
          ...pp,
          id: "baf2CoreAtomicLabel",
          label: op(`${bI}coreAtomicLabel`),
          tiers: ap,
          from: Zp + 1
        })]
      })
    }
    const iI = "buildAFactory2Game:";

    function UI(pp) {
      let {
        item: op,
        itemNames: gp,
        children: Zp
      } = pp;
      return (0, lz.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, lz.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, lz.jsx)(rT.b, {
            itemName: op,
            amount: 0
          })
        }), (0, lz.jsx)(dT.d, {
          text: gp[op]
        }), Zp]
      })
    }

    function rI(pp) {
      const op = new Map;
      for (const {
          block: Zp
        }
        of pp.newDeposits) {
        var gp;
        op.set(Zp, (null !== (gp = op.get(Zp)) && void 0 !== gp ? gp : 0) + 1)
      }
      return [...op]
    }

    function dI(pp) {
      let {
        value: op,
        label: gp,
        more: Zp
      } = pp;
      return (0, lz.jsxs)("li", {
        children: [(0, lz.jsx)("strong", {
          children: op
        }), (0, lz.jsx)("span", {
          children: gp
        }), Zp > 0 && (0, lz.jsxs)("em", {
          children: ["+", Zp]
        })]
      })
    }

    function VI(pp) {
      let {
        items: op,
        itemNames: gp
      } = pp;
      const {
        t: Tp
      } = (0, iT.D)(), [zp, Op] = (0, Zp.useState)(null), Dp = null !== zp && op.includes(zp) ? zp : null;
      return (0, lz.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, lz.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: Tp(`${iI}coreRewardUnlocks`)
        }), (0, lz.jsx)("ul", {
          children: op.map((pp => (0, lz.jsx)("li", {
            children: (0, lz.jsx)("button", {
              type: "button",
              className: bT()("Baf2PanelIcon", {
                Picked: pp === Dp
              }),
              title: (0, QT.f)(Tp, pp),
              "aria-label": (0, QT.f)(Tp, pp),
              "aria-pressed": pp === Dp,
              onClick: () => {
                Op(pp === Dp ? null : pp)
              },
              children: (0, lz.jsx)(rT.b, {
                itemName: pp,
                amount: 0
              })
            })
          }, pp)))
        }), (0, lz.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Dp && (0, lz.jsxs)(lz.Fragment, {
            children: [(0, lz.jsx)(dT.d, {
              text: gp[Dp]
            }), " \xb7 ", (0, lz.jsx)(dT.d, {
              text: gp[yp(Dp)]
            })]
          }), null === Dp && Tp(`${iI}coreRecipeTap`)]
        })]
      })
    }

    function vI(pp) {
      var op, gp;
      let {
        def: Zp,
        tier: Tp,
        itemNames: zp
      } = pp;
      const {
        t: Op
      } = (0, iT.D)(), Dp = Tp > 1 ? Up(Tp - 1) : void 0, ap = Math.round(2 * Zp.islandRadius), Bp = Dp ? Math.round(2 * Dp.islandRadius) : ap, Ip = Tp >= 3 ? qZ(Tp) : null;
      return (0, lz.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, lz.jsxs)("ul", {
          className: bT()("Baf2CoreStats", {
            Four: null !== Ip
          }),
          children: [(0, lz.jsx)(dI, {
            value: `${ap}\xd7${ap}`,
            label: Op(`${iI}coreStatIsland`),
            more: ap - Bp
          }), (0, lz.jsx)(dI, {
            value: String(Zp.machineAllowance),
            label: Op(`${iI}coreStatMachines`),
            more: Zp.machineAllowance - (null !== (op = null === Dp || void 0 === Dp ? void 0 : Dp.machineAllowance) && void 0 !== op ? op : Zp.machineAllowance)
          }), (0, lz.jsx)(dI, {
            value: String(Zp.beltAllowance),
            label: Op(`${iI}coreStatBelts`),
            more: Zp.beltAllowance - (null !== (gp = null === Dp || void 0 === Dp ? void 0 : Dp.beltAllowance) && void 0 !== gp ? gp : Zp.beltAllowance)
          }), null !== Ip && (0, lz.jsx)(dI, {
            value: String(Ip),
            label: Op(`${iI}coreStatStorage`),
            more: Ip - (Dp ? qZ(Tp - 1) : Ip)
          })]
        }), Zp.reward && (0, lz.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, lz.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Op(`${iI}coreRewardItem`)
          }), (0, lz.jsx)(UI, {
            item: Zp.reward,
            itemNames: zp
          })]
        }), Zp.newDeposits.length > 0 && (0, lz.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, lz.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Op(Zp.newDeposits.length > 1 ? `${iI}coreRewardDeposits` : `${iI}coreRewardDeposit`)
          }), rI(Zp).map((pp => {
            let [op, gp] = pp;
            return (0, lz.jsx)(UI, {
              item: op,
              itemNames: zp,
              children: gp > 1 && ` \xd7${gp}`
            }, op)
          }))]
        }), Zp.unlocks.length > 0 && (0, lz.jsx)(VI, {
          items: Zp.unlocks,
          itemNames: zp
        }), (0, lz.jsx)(SI, {
          tier: Tp
        })]
      })
    }

    function SI(pp) {
      let {
        tier: op
      } = pp;
      const {
        t: gp
      } = (0, iT.D)(), Zp = ZT[op];
      if (!Zp) return null;
      const Tp = gT(op, 0, 0).barrierMax !== gT(op - 1, 0, 0).barrierMax;
      return (0, lz.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, lz.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, lz.jsx)(rT.b, {
            itemName: Tp ? eZ.Chestplate : tZ,
            amount: 0
          })
        }), gp(`${iI}gearPerkLine`, {
          perk: gp(`${iI}${Zp}`)
        })]
      })
    }

    function RI(pp, op) {
      return null === pp ? op : pp.value
    }

    function FI(pp, op, gp, Zp) {
      return null === pp || gp - pp.atMs >= Zp ? null : Object.is(pp.value, op) ? pp.armed ? null : pp : pp.armed ? pp : {
        ...pp,
        armed: !0
      }
    }

    function AI(pp, op) {
      const gp = op.filter((op => {
        var gp;
        return !1 !== (null === (gp = pp.get(op)) || void 0 === gp ? void 0 : gp.value)
      }));
      for (const [Zp, Tp] of pp) Tp.value && !op.includes(Zp) && gp.push(Zp);
      return gp
    }

    function yI(pp, op) {
      const [gp, Tp] = (0, Zp.useState)((() => new Map)), zp = () => {
        Tp((op => function(pp, op, gp, Zp) {
          var Tp;
          let zp = null;
          for (const [Op, Dp] of pp) {
            const Tp = FI(Dp, op(Op), gp, Zp);
            Tp !== Dp && (zp ??= new Map(pp), null === Tp ? zp.delete(Op) : zp.set(Op, Tp))
          }
          return null !== (Tp = zp) && void 0 !== Tp ? Tp : pp
        }(op, pp, Date.now(), FT.b)))
      };
      (0, Zp.useEffect)((() => {
        zp()
      }), [op]), (0, Zp.useEffect)((() => {
        if (0 === gp.size) return;
        const pp = Math.min(...[...gp.values()].map((pp => pp.atMs))),
          op = setTimeout(zp, Math.max(0, pp + FT.b - Date.now()) + 1);
        return () => {
          clearTimeout(op)
        }
      }), [gp, op]);
      return [gp, (op, gp) => {
        Tp((Zp => {
          const Tp = new Map(Zp);
          return Tp.set(op, function(pp, op, gp) {
            return {
              value: pp,
              atMs: gp,
              armed: !Object.is(pp, op)
            }
          }(gp, pp(op), Date.now())), Tp
        }))
      }]
    }
    const sI = "buildAFactory2Game:";

    function JI(pp) {
      let {
        message: op,
        itemNames: gp
      } = pp;
      const Tp = VO(),
        {
          t: zp
        } = (0, iT.D)(),
        [Op, Dp] = (0, Zp.useState)(!1),
        [ap, Bp] = function(pp) {
          const [op, gp] = yI((op => pp.includes(op)), pp);
          return [AI(op, pp), gp]
        }(op.baf2CoreBankPaused),
        Ip = new Set(ap),
        lp = [...op.baf2CoreBanked];
      for (const Zp of Ip) lp.some((pp => {
        let [op] = pp;
        return op === Zp
      })) || lp.push([Zp, 0]);
      return 0 === lp.length ? null : (0, lz.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, lz.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Op,
          onClick: () => {
            Dp(!Op)
          },
          children: [(0, lz.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: zp(`${sI}coreBankedLater`)
          }), (0, lz.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: lp.map((pp => {
              let [op, gp] = pp;
              const Zp = Ip.has(op);
              return (0, lz.jsxs)("span", {
                className: bT()({
                  Paused: Zp
                }),
                title: Zp ? zp(`${sI}coreBankPausedTag`) : void 0,
                children: [(0, lz.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, lz.jsx)(rT.b, {
                    itemName: op,
                    amount: 0
                  })
                }), gp, Zp && (0, lz.jsx)(UT.e, {
                  name: "pause"
                })]
              }, op)
            }))
          }), (0, lz.jsx)(UT.e, {
            name: Op ? "angle-up" : "angle-down"
          })]
        }), Op && (0, lz.jsxs)(lz.Fragment, {
          children: [(0, lz.jsx)("ul", {
            children: lp.map((pp => {
              let [op, Zp] = pp;
              const Op = Ip.has(op);
              return (0, lz.jsxs)("li", {
                children: [(0, lz.jsxs)(UI, {
                  item: op,
                  itemNames: gp,
                  children: [(0, lz.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: Zp
                  }), Op && (0, lz.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: zp(`${sI}coreBankPausedTag`)
                  })]
                }), (0, lz.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, lz.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === Zp,
                    onClick: () => {
                      Tp.send(dp, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: op,
                        baf2CoreAmount: Zp
                      })
                    },
                    children: zp(`${sI}coreTake`)
                  }), (0, lz.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      Tp.send(dp, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: op
                      }), Bp(op, !Op)
                    },
                    children: zp(Op ? `${sI}coreBankResume` : `${sI}coreBankStop`)
                  })]
                })]
              }, op)
            }))
          }), (0, lz.jsx)("p", {
            className: "Baf2CoreHint",
            children: zp(`${sI}coreBankNote`)
          })]
        })]
      })
    }
    const LI = "buildAFactory2Game:";

    function kI(pp) {
      const op = Math.max(0, Math.floor(pp));
      return `${Math.floor(op/60)}:${String(op%60).padStart(2,"0")}`
    }

    function MI(pp) {
      let {
        item: op
      } = pp;
      return (0, lz.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, lz.jsx)(rT.b, {
          itemName: op,
          amount: 0
        })
      })
    }

    function nI() {
      return (0, lz.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, lz.jsx)(UT.e, {
          name: "bolt"
        })
      })
    }

    function XI(pp) {
      let {
        charge: op,
        hint: gp,
        itemNames: Zp
      } = pp;
      const Tp = VO(),
        {
          t: zp
        } = (0, iT.D)(),
        [Op, Dp, ap, Bp, Ip, lp, bp] = op,
        [jp, qp] = function(pp) {
          var op;
          const [gp, Zp] = yI((() => pp), pp);
          return [RI(null !== (op = gp.get("")) && void 0 !== op ? op : null, pp), pp => {
            Zp("", pp)
          }]
        }(bp),
        Cp = jp === bp ? lp : !jp,
        ip = Bp >= Ip,
        Up = Op.find((pp => {
          let [, op, gp] = pp;
          return gp < .9 * op
        }));
      let rp = `${LI}coreChargeWaiting`,
        Vp = {};
      return ip ? rp = `${LI}coreChargeDone` : jp ? rp = `${LI}coreChargeStopped` : Cp && gp ? (rp = `${LI}${gp[0]}`, Vp = {
        item: (0, QT.f)(zp, gp[1])
      }) : Cp && Up ? (rp = `${LI}coreChargeShort`, Vp = {
        item: (0, QT.f)(zp, Up[0])
      }) : Cp && Dp > 0 && !ap ? rp = `${LI}coreChargePower` : Cp && (rp = `${LI}coreChargeRunning`), (0, lz.jsxs)("div", {
        className: bT()("Baf2CoreCharge", {
          Waiting: !Cp && !ip,
          Done: ip
        }),
        children: [(0, lz.jsxs)("h4", {
          children: [zp(`${LI}coreChargeTitle`), (0, lz.jsx)("span", {
            children: zp(`${LI}coreChargeProgress`, {
              done: kI(Bp),
              need: kI(Ip)
            })
          })]
        }), (0, lz.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, lz.jsx)("div", {
            style: {
              width: 100 * Math.min(Bp, Ip) / Ip + "%"
            }
          })
        }), (0, lz.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Op.map((pp => {
            var op;
            let [gp, Tp, Op] = pp;
            const Dp = Op >= .9 * Tp;
            return (0, lz.jsxs)("li", {
              className: bT()({
                Done: Dp,
                Short: Cp && !Dp
              }),
              children: [(0, lz.jsx)(MI, {
                item: gp
              }), (0, lz.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, lz.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, lz.jsx)(dT.d, {
                    text: null !== (op = Zp[gp]) && void 0 !== op ? op : gp
                  }), (0, lz.jsx)("span", {
                    children: zp(`${LI}coreChargeItem`, {
                      now: String(Op),
                      need: String(Tp)
                    })
                  })]
                }), (0, lz.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, lz.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Op/Tp)}%`
                    }
                  })
                })]
              })]
            }, gp)
          })), Dp > 0 && (0, lz.jsxs)("li", {
            className: bT()("Baf2CoreChargePower", {
              Short: Cp && !ap
            }),
            children: [(0, lz.jsx)(nI, {}), (0, lz.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, lz.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, lz.jsx)("span", {
                  children: zp(`${LI}coreChargePowerRow`, {
                    power: zo(Dp)
                  })
                })
              })
            })]
          })]
        }), (0, lz.jsx)("p", {
          className: "Baf2CoreHint",
          children: zp(rp, Vp)
        }), !ip && (Cp || jp) && (0, lz.jsx)("button", {
          type: "button",
          className: bT()("Baf2CoreChargeToggle", {
            Stopped: jp
          }),
          onClick: () => {
            Tp.send(dp, {
              baf2CoreAction: "chargePause"
            }), qp(!jp)
          },
          children: zp(jp ? `${LI}coreChargeRestart` : `${LI}coreChargeStop`)
        })]
      })
    }

    function mI(pp) {
      let {
        charge: op,
        reached: gp,
        itemNames: Zp
      } = pp;
      const {
        t: Tp
      } = (0, iT.D)();
      return (0, lz.jsxs)("div", {
        className: bT()("Baf2CoreCharge", {
          Done: gp
        }),
        children: [(0, lz.jsxs)("h4", {
          children: [Tp(`${LI}coreChargeTitle`), (0, lz.jsx)("span", {
            children: Tp(`${LI}coreChargeSpecTime`, {
              time: kI(op.seconds)
            })
          })]
        }), (0, lz.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [op.items.map((pp => {
            var op;
            let {
              item: zp,
              amount: Op
            } = pp;
            return (0, lz.jsxs)("li", {
              className: bT()({
                Done: gp
              }),
              children: [(0, lz.jsx)(MI, {
                item: zp
              }), (0, lz.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, lz.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, lz.jsx)(dT.d, {
                    text: null !== (op = Zp[zp]) && void 0 !== op ? op : zp
                  }), (0, lz.jsx)("span", {
                    children: Tp(`${LI}coreChargeSpecItem`, {
                      need: String(Op)
                    })
                  })]
                })
              })]
            }, zp)
          })), op.powerPerS > 0 && (0, lz.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, lz.jsx)(nI, {}), (0, lz.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, lz.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, lz.jsx)("span", {
                  children: Tp(`${LI}coreChargePowerRow`, {
                    power: zo(op.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const WI = "buildAFactory2Game:";

    function cI(pp) {
      let {
        def: op,
        reached: gp,
        banked: Zp,
        itemNames: Tp
      } = pp;
      const {
        t: zp
      } = (0, iT.D)();
      return (0, lz.jsx)("ul", {
        className: "Baf2CoreCost",
        children: op.cost.map((pp => {
          let {
            item: op,
            amount: Op
          } = pp;
          const Dp = gp ? 0 : Zp(op);
          return (0, lz.jsx)("li", {
            children: (0, lz.jsx)(UI, {
              item: op,
              itemNames: Tp,
              children: (0, lz.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Dp > 0 ? zp(`${WI}coreBankedFor`, {
                  amount: String(Dp),
                  total: String(Op)
                }) : `\xd7${Op}`
              })
            })
          }, op)
        }))
      })
    }

    function GI(pp, op) {
      if (op >= Ip()) return pp(`${WI}coreMaxTier`);
      const gp = Bp[op + 1];
      return gp && !gp.startsWith("upgradeCore") ? pp(`${WI}coreGateQuest`, {
        quest: pp(`${WI}quest_${gp}`)
      }) : pp(`${WI}coreGateClosed`)
    }

    function wI() {
      const {
        t: pp
      } = (0, iT.D)(), op = VO(), gp = (0, Zp.useRef)(null), Tp = (0, Zp.useRef)(Date.now());
      return FB(!0, gp), (0, lz.jsx)("div", {
        ref: gp,
        className: "Baf2CoreGrow",
        children: (0, lz.jsx)(aO.m, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - Tp.current >= 600 && op.send(dp, {
              baf2CoreAction: "submit"
            })
          },
          children: pp(`${WI}coreGrow`)
        })
      })
    }

    function PI(pp) {
      let {
        message: op,
        itemNames: gp,
        next: Zp
      } = pp;
      const Tp = VO(),
        {
          t: zp
        } = (0, iT.D)(),
        Op = op.baf2CoreTier,
        Dp = op.baf2CoreReady,
        ap = op.baf2CoreNeeds.filter((pp => {
          let [, op, gp, Zp] = pp;
          return Zp > 0 && op < gp
        })),
        Bp = op.baf2CoreNeeds.every((pp => {
          let [, op, gp] = pp;
          return op >= gp
        })),
        Ip = op.baf2CoreKeep;
      return (0, lz.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, lz.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Dp && (0, lz.jsx)(wI, {}), (0, lz.jsx)("h3", {
            children: zp(`${WI}coreBring`)
          }), (0, lz.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: op.baf2CoreNeeds.map((pp => {
              let [op, Zp, Op, Dp] = pp;
              return (0, lz.jsxs)("li", {
                className: bT()({
                  Done: Zp >= Op
                }),
                children: [(0, lz.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, lz.jsx)(rT.b, {
                    itemName: op,
                    amount: 0
                  })
                }), (0, lz.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, lz.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, lz.jsx)(dT.d, {
                      text: gp[op]
                    }), (0, lz.jsxs)("span", {
                      children: [Zp, "/", Op]
                    })]
                  }), (0, lz.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, lz.jsx)("div", {
                      style: {
                        width: 100 * Zp / Op + "%"
                      }
                    }), Dp > 0 && (0, lz.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Dp / Op + "%"
                      }
                    })]
                  })]
                }), Dp > 0 && Zp < Op && (0, lz.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    Tp.send(dp, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: op
                    })
                  },
                  children: zp(`${WI}coreDeposit`, {
                    amount: String(Dp)
                  })
                })]
              }, op)
            }))
          }), op.baf2CoreCharge && (0, lz.jsx)(XI, {
            charge: op.baf2CoreCharge,
            hint: op.baf2CoreChargeHint,
            itemNames: gp
          }), !Dp && ap.length > 1 && (0, lz.jsx)(aO.m, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              Tp.send(dp, {
                baf2CoreAction: "submit"
              })
            },
            children: zp(`${WI}coreHandOver`)
          }), !Dp && void 0 !== Ip && (0, lz.jsx)("p", {
            className: "Baf2CoreHint",
            children: zp(`${WI}coreKeepRest`, {
              item: (0, QT.f)(zp, Ip)
            })
          }), !Dp && !Bp && 0 === ap.length && void 0 === Ip && (0, lz.jsx)("p", {
            className: "Baf2CoreHint",
            children: zp(`${WI}coreNothingHeld`)
          }), (0, lz.jsx)(JI, {
            message: op,
            itemNames: gp
          })]
        }), (0, lz.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, lz.jsx)("h3", {
            children: zp(`${WI}coreRewards`)
          }), (0, lz.jsx)(vI, {
            def: Zp,
            tier: Op + 1,
            itemNames: gp
          })]
        })]
      })
    }

    function HI(pp) {
      let {
        message: op,
        itemNames: gp,
        shown: Zp
      } = pp;
      const {
        t: Tp
      } = (0, iT.D)(), zp = op.baf2CoreTier, Op = Up(Zp), Dp = Zp <= zp, ap = new Map(op.baf2CoreBanked), Bp = !rp(zp, Vp(op)) && Zp === zp;
      return (0, lz.jsxs)("div", {
        className: bT()("Baf2CoreBody", {
          Locked: !Dp
        }),
        children: [(0, lz.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, lz.jsx)("h3", {
            children: Tp(Dp ? `${WI}coreItTook` : `${WI}coreItNeeds`)
          }), 0 === Op.cost.length && (0, lz.jsx)("p", {
            className: "Baf2CoreHint",
            children: Tp(`${WI}coreTierStart`)
          }), Op.cost.length > 0 && (0, lz.jsx)(cI, {
            def: Op,
            reached: Dp,
            banked: pp => {
              var op;
              return function(pp, op, gp, Zp) {
                let Tp = pp;
                for (let Op = op + 2; Op <= gp; Op++) {
                  var zp;
                  const pp = Up(Op).cost.find((pp => pp.item === Zp)),
                    op = Math.min(Tp, null !== (zp = null === pp || void 0 === pp ? void 0 : pp.amount) && void 0 !== zp ? zp : 0);
                  if (Op === gp) return op;
                  Tp -= op
                }
                return 0
              }(null !== (op = ap.get(pp)) && void 0 !== op ? op : 0, zp, Zp, pp)
            },
            itemNames: gp
          }), Op.charge && (0, lz.jsx)(mI, {
            charge: Op.charge,
            reached: Dp,
            itemNames: gp
          }), Bp && (0, lz.jsxs)(lz.Fragment, {
            children: [(0, lz.jsx)("p", {
              className: "Baf2CoreHint",
              children: GI(Tp, zp)
            }), (0, lz.jsx)(JI, {
              message: op,
              itemNames: gp
            })]
          })]
        }), (0, lz.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, lz.jsx)("h3", {
            children: Tp(Dp ? `${WI}coreGave` : `${WI}coreLockedRewards`)
          }), (0, lz.jsx)(vI, {
            def: Op,
            tier: Zp,
            itemNames: gp
          })]
        })]
      })
    }

    function uI(pp, op) {
      const {
        key: gp,
        params: Zp
      } = jp(op - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return pp(`${WI}${gp}`, Zp)
    }
    const YI = "buildAFactory2Game:",
      xI = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      QI = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function EI(pp) {
      let {
        view: op,
        close: gp,
        askIslands: Tp
      } = pp;
      const {
        t: zp
      } = (0, iT.D)(), [Op, Dp] = (0, Zp.useState)(!1);
      (0, Zp.useEffect)((() => {
        if (!Op) return;
        const pp = window.setTimeout((() => {
          Dp(!1)
        }), FT.b);
        return () => {
          window.clearTimeout(pp)
        }
      }), [Op]);
      const {
        message: ap,
        itemNames: Bp
      } = op, Ip = ap.baf2CoreTier, lp = Up(Ip), bp = rp(Ip, Vp(ap)), [Cp, ip] = ap.baf2CoreMachines, [dp, vp] = ap.baf2CoreBelts, Sp = ap.baf2CoreStorage, Rp = ap.baf2CoreReady, [Fp, Ap] = (0, Zp.useState)(null), yp = (null === Fp || void 0 === Fp ? void 0 : Fp.at) === Ip && Fp.ready === Rp ? Fp.tier : bp ? Ip + 1 : Ip;
      let sp = "coreTierLocked";
      yp <= Ip ? sp = "coreTierReached" : yp === Ip + 1 && (sp = "coreTierNext");
      const Jp = zp(`${YI}${Up(yp).nameKey}`),
        Lp = yp === Ip + 1 ? bp : null,
        kp = jp(yp, {
          tier: sp,
          stage: xI[sp],
          atomic: QI[sp]
        }),
        Mp = zp(`${YI}${kp.key}`, {
          ...kp.params,
          name: Jp
        }),
        np = jp(Ip, qp),
        Xp = zp(`${YI}${np.key}`, {
          ...np.params,
          name: zp(`${YI}${lp.nameKey}`)
        });
      return (0, lz.jsx)(DO.c, {
        close: gp,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, lz.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, lz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, lz.jsxs)("div", {
              children: [(0, lz.jsx)("h2", {
                id: "baf2CoreTitle",
                children: zp(`${YI}coreTitle`)
              }), void 0 !== ap.baf2CoreIslandName && (0, lz.jsx)("p", {
                className: "Baf2CoreIsland",
                children: ap.baf2CoreIslandName
              }), (0, lz.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, lz.jsx)("span", {
                  children: Xp
                }), (0, lz.jsx)("span", {
                  className: bT()({
                    Full: Cp >= ip
                  }),
                  children: zp(`${YI}coreMachineCount`, {
                    amount: String(Cp),
                    total: String(ip)
                  })
                }), (0, lz.jsx)("span", {
                  className: bT()({
                    Full: dp >= vp
                  }),
                  children: zp(`${YI}coreBeltCount`, {
                    amount: String(dp),
                    total: String(vp)
                  })
                }), void 0 !== Sp && (0, lz.jsx)("span", {
                  className: bT()({
                    Full: Sp[0] >= Sp[1]
                  }),
                  children: zp(`${YI}coreStorageCount`, {
                    amount: String(Sp[0]),
                    total: String(Sp[1])
                  })
                })]
              })]
            }), (0, lz.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [ap.baf2CoreIslands && (0, lz.jsx)(aO.d, {
                className: "Baf2CoreIslandsButton",
                disabled: Op,
                onClick: () => {
                  Dp(!0), Tp()
                },
                children: zp(`${YI}islandsOpenButton`)
              }), (0, lz.jsx)(aO.i, {
                onClick: gp
              })]
            })]
          }), (0, lz.jsx)(CI, {
            tier: Ip,
            shown: yp,
            hb: pp => {
              Ap({
                tier: pp,
                at: Ip,
                ready: Rp
              })
            }
          }), (0, lz.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Mp, yp > Ip + 1 && (0, lz.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: uI(zp, yp)
            })]
          }), 6 === yp && yp > Ip && (0, lz.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: zp(`${YI}coreStagesNote`)
          }), 11 === yp && yp > Ip && (0, lz.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: zp(`${YI}coreAtomicNote`)
          }), Lp && (0, lz.jsx)(PI, {
            message: ap,
            itemNames: Bp,
            next: Lp
          }), !Lp && (0, lz.jsx)(HI, {
            message: ap,
            itemNames: Bp,
            shown: yp
          })]
        })
      })
    }
    const hI = {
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
    const tI = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: eT,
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

    function eI(pp) {
      return pp.baf2DropCometOreOnly ? "dropCometOre" : pp.baf2DropCometIsotope ? "seed" === pp.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function fI(pp) {
      let {
        message: op,
        quests: gp,
        close: Tp,
        leave: zp
      } = pp;
      const Op = VO(),
        {
          t: Dp
        } = (0, iT.D)(),
        ap = (0, XB.h)(AT, gp.get()),
        Bp = function(pp) {
          var op;
          if (!Lp(pp.tutorial)) return null;
          const gp = pp.rows.find((pp => pp.current)),
            Zp = gp ? hI[gp.key] : void 0;
          return null !== (op = null !== Zp && void 0 !== Zp ? Zp : pp.side ? hI[pp.side.row.key] : void 0) && void 0 !== op ? op : null
        }(ap),
        Ip = null === ap.tier || NT(ap.tier),
        lp = Ip ? tI : tI.filter((pp => {
          let {
            item: op
          } = pp;
          return op !== eT
        })),
        [bp, jp] = (0, Zp.useState)(null),
        qp = null !== bp && void 0 !== bp ? bp : !op.baf2DropFoundSalvage && Ip,
        Cp = op.baf2DropRuinDistance,
        ip = op.baf2DropComet,
        Up = op.baf2DropOldWorks,
        rp = op.baf2DropGrove,
        dp = function(pp) {
          return 2 + Number(void 0 !== pp.baf2DropComet) + Number(!!pp.baf2DropOwedComet || void 0 !== pp.baf2DropOwedWaitMinutes) + Number(void 0 !== pp.baf2DropDigDistance) + Number(void 0 !== pp.baf2DropOldWorks) + Number(void 0 !== pp.baf2DropGrove)
        }(op),
        Vp = pp => {
          Op.send("baf2Drop", {
            baf2DropTo: pp
          }), zp()
        };
      let vp = Dp("buildAFactory2Game:dropRuinNone");
      if (null !== Cp) {
        let pp = op.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        op.baf2DropRuinOldWorks && (pp = "dropRuinOldWorks");
        const gp = void 0 === op.baf2DropRuinCluster ? Dp("buildAFactory2Game:dropRuinOpen") : Dp("buildAFactory2Game:dropRuinCluster", {
          count: String(op.baf2DropRuinCluster)
        });
        vp = `${Dp(`buildAFactory2Game:${pp}`,{distance:String(Cp)})} ${gp}`
      }
      let Sp = Dp("buildAFactory2Game:dropBelowDescription");
      void 0 !== op.baf2DropBelowLook && (Sp = Dp("buildAFactory2Game:dropBelowLook", {
        look: Dp(op.baf2DropBelowLook)
      }));
      const Rp = "buildAFactory2Game:wildsRegion_survivorGrove" === op.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Fp = Bz(Dp, 60 * function(pp) {
          const [op, gp] = (0, Zp.useState)((() => Date.now())), [Tp, zp] = (0, Zp.useState)(op);
          return (0, Zp.useEffect)((() => {
            const pp = Date.now();
            gp(pp), zp(pp)
          }), [pp]), (0, Zp.useEffect)((() => {
            const pp = window.setInterval((() => {
              zp(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(pp)
            }
          }), []), Math.max(1, pp.baf2DropRenewMinutes - Math.floor((Tp - op) / 6e4))
        }(op)),
        Ap = function(pp, op, gp) {
          return "ruin" === pp && !gp || "owed" === pp && !op.baf2DropOwedComet ? null : pp
        }(Bp, op, null !== Cp),
        yp = function(pp) {
          for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
          return bT()("Baf2DropTile", ...gp, {
            Wanted: Ap === pp
          })
        };
      return (0, lz.jsx)(DO.c, {
        close: Tp,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, lz.jsxs)("section", {
          className: bT()("Baf2Panel Baf2DropMap", {
            Many: dp >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, lz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, lz.jsxs)("div", {
              children: [(0, lz.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Dp("buildAFactory2Game:dropMapTitle")
              }), (0, lz.jsx)("p", {
                children: Dp("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, lz.jsx)(aO.i, {
              onClick: Tp
            })]
          }), (0, lz.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== ip && (0, lz.jsxs)(aO.H, {
              className: yp("comet", "Baf2DropComet"),
              onClick: () => {
                Vp("comet")
              },
              children: [(0, lz.jsx)("strong", {
                children: Dp("buildAFactory2Game:dropComet")
              }), (0, lz.jsx)("span", {
                children: Dp(`buildAFactory2Game:${eI(op)}`, {
                  distance: String(ip)
                })
              })]
            }), op.baf2DropOwedComet && (0, lz.jsxs)(aO.H, {
              className: yp("owed", "Baf2DropComet"),
              onClick: () => {
                Vp("owed")
              },
              children: [(0, lz.jsx)("strong", {
                children: Dp("buildAFactory2Game:dropOwedComet")
              }), (0, lz.jsx)("span", {
                children: op.baf2DropOwedIsotope ? Dp("buildAFactory2Game:dropOwedIsotopeDescription") : Dp("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== op.baf2DropOwedWaitMinutes && (0, lz.jsxs)(aO.H, {
              className: yp("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, lz.jsx)("strong", {
                children: Dp("buildAFactory2Game:dropOwedComet")
              }), (0, lz.jsx)("span", {
                children: Dp("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(op.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, lz.jsxs)(aO.d, {
              className: yp("below"),
              onClick: () => {
                Vp("below")
              },
              children: [(0, lz.jsx)("strong", {
                children: Dp("buildAFactory2Game:dropBelow")
              }), (0, lz.jsx)("span", {
                children: Sp
              })]
            }), void 0 !== op.baf2DropDigDistance && (0, lz.jsxs)(aO.s, {
              className: yp("dig"),
              onClick: () => {
                Vp("dig")
              },
              children: [(0, lz.jsx)("strong", {
                children: Dp("buildAFactory2Game:dropDig")
              }), (0, lz.jsx)("span", {
                children: Dp("buildAFactory2Game:dropDigDescription", {
                  distance: String(op.baf2DropDigDistance),
                  y: az(op.baf2DropDigY)
                })
              })]
            }), void 0 !== rp && (0, lz.jsxs)(aO.s, {
              className: yp("grove", "Baf2DropGrove"),
              onClick: () => {
                Vp("grove")
              },
              children: [(0, lz.jsx)("strong", {
                children: Dp("buildAFactory2Game:dropGrove")
              }), (0, lz.jsx)("span", {
                children: Dp(`buildAFactory2Game:${Rp}`, {
                  distance: String(rp)
                })
              })]
            }), (0, lz.jsxs)(aO.m, {
              className: yp("ruin"),
              disabled: null === Cp,
              onClick: () => {
                Vp("ruin")
              },
              children: [(0, lz.jsx)("strong", {
                children: Dp("buildAFactory2Game:dropRuin")
              }), (0, lz.jsx)("span", {
                children: vp
              })]
            }), void 0 !== Up && (0, lz.jsxs)(aO.T, {
              className: yp("works"),
              onClick: () => {
                Vp("works")
              },
              children: [(0, lz.jsx)("strong", {
                children: Dp("buildAFactory2Game:dropOldWorks")
              }), (0, lz.jsx)("span", {
                children: Dp("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(Up)
                })
              })]
            })]
          }), (0, lz.jsx)("p", {
            className: "Baf2DropRenew",
            children: Dp("buildAFactory2Game:dropRenew", {
              time: Fp
            })
          }), (0, lz.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: qp,
            onToggle: pp => {
              pp.currentTarget.open !== qp && jp(pp.currentTarget.open)
            },
            children: [(0, lz.jsx)("summary", {
              children: Dp("buildAFactory2Game:dropSalvageWhat")
            }), (0, lz.jsx)("p", {
              children: Dp("buildAFactory2Game:dropSalvageIntro")
            }), (0, lz.jsx)("ul", {
              children: lp.map((pp => {
                let {
                  item: op,
                  nameKey: gp,
                  useKey: Zp,
                  params: Tp
                } = pp;
                return (0, lz.jsxs)("li", {
                  children: [(0, lz.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, lz.jsx)(rT.b, {
                      itemName: op,
                      amount: 0
                    })
                  }), (0, lz.jsxs)("span", {
                    children: [(0, lz.jsx)("strong", {
                      children: Dp(gp)
                    }), ": ", Dp(Zp, Tp)]
                  })]
                }, op)
              }))
            })]
          })]
        })
      })
    }
    const KI = "buildAFactory2Game:";

    function NI(pp, op) {
      return pp.sendIslandEdit(Zo, {
        baf2CoopAction: "leave",
        baf2IslandId: op.baf2IslandId
      })
    }

    function pl(pp) {
      let {
        card: op,
        canRename: gp,
        done: Tp,
        t: zp
      } = pp;
      const Op = VO(),
        [Dp, ap] = (0, Zp.useState)(op.baf2IslandName),
        Bp = pB(Dp),
        Ip = "" === Bp || oB(Bp),
        lp = () => {
          !Ip && gp && (Bp !== op.baf2IslandName ? Tp(Op.sendIslandEdit(go, {
            baf2IslandsAction: "rename",
            baf2IslandId: op.baf2IslandId,
            baf2IslandName: Bp
          })) : Tp(null))
        },
        bp = () => {
          Tp(null)
        };
      return (0, lz.jsxs)("div", {
        className: "Baf2IslandForm",
        ...SB(bp),
        children: [(0, lz.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [zp(`${KI}islandsRenameLabel`), (0, lz.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Dp,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: RB,
            onChange: pp => {
              ap(pp.target.value)
            },
            ...vB(lp, bp)
          })]
        }), "" === Bp && (0, lz.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: zp(`${KI}islandsRenameEmpty`)
        }), oB(Bp) && (0, lz.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: zp(`${KI}islandsNameReserved`)
        }), (0, lz.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, lz.jsx)(aO.s, {
            disabled: Ip || !gp,
            onClick: lp,
            children: zp(`${KI}islandsRenameSave`)
          }), (0, lz.jsx)(aO.d, {
            onClick: bp,
            children: zp(`${KI}islandsCancel`)
          })]
        })]
      })
    }

    function ol(pp) {
      let {
        card: op,
        canDelete: gp,
        done: Tp,
        t: zp
      } = pp;
      const Op = VO(),
        [Dp, ap] = (0, Zp.useState)(""),
        Bp = function(pp, op) {
          return pB(pp).toLowerCase() === pB(op).toLowerCase()
        }(Dp, op.baf2IslandName),
        Ip = () => {
          Bp && gp && Tp(Op.sendIslandEdit(go, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: op.baf2IslandId
          }))
        },
        lp = () => {
          Tp(null)
        },
        bp = lB("name"),
        [jp, qp = ""] = zp(`${KI}islandsDeleteConfirm`, {
          name: bp
        }).split(bp);
      return (0, lz.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...SB(lp),
        children: [(0, lz.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, lz.jsxs)("span", {
            children: [jp, (0, lz.jsx)("strong", {
              children: op.baf2IslandName
            }), qp]
          }), (0, lz.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Dp,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: RB,
            onChange: pp => {
              ap(pp.target.value)
            },
            ...vB(Ip, lp)
          })]
        }), UB(op) && (0, lz.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: zp(`${KI}islandsDeleteLeftBack`)
        }), (0, lz.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, lz.jsx)(aO.T, {
            disabled: !Bp || !gp,
            onClick: Ip,
            children: zp(`${KI}islandsDeleteForGood`)
          }), (0, lz.jsx)(aO.d, {
            onClick: lp,
            children: zp(`${KI}islandsCancel`)
          })]
        })]
      })
    }

    function gl(pp) {
      let {
        members: op,
        t: gp
      } = pp;
      const Zp = op.length;
      return (0, lz.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, lz.jsxs)("span", {
          children: [1 === Zp ? gp(`${KI}islandsPlayersOne`) : gp(`${KI}islandsPlayers`, {
            count: String(Zp)
          }), " "]
        }), op.map(((pp, op) => (0, lz.jsxs)("span", {
          className: bT()("Baf2IslandMember", {
            Here: pp.baf2MemberHere
          }),
          title: pp.baf2MemberHere ? gp(`${KI}islandsPlayerHere`) : void 0,
          children: [pp.baf2MemberName, op < Zp - 1 ? ", " : ""]
        }, pp.baf2MemberKey)))]
      })
    }

    function Zl(pp) {
      let {
        card: op,
        answered: gp,
        nowMs: Tp,
        t: zp
      } = pp;
      const Op = VO(),
        [Dp, ap] = (0, Zp.useState)(new Map),
        Bp = UB(op);
      if (!Bp) return null;
      return (0, lz.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, lz.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: zp(`${KI}islandsLeftTitle`)
        }), (0, lz.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Bp.left.map((pp => {
            const Zp = pp.baf2LeftKey,
              Ip = dB(Dp.get(Zp), gp, Tp),
              lp = function(pp) {
                return 1 === pp ? [`${ea}islandsLeftItemsOne`] : [`${ea}islandsLeftItems`, {
                  count: String(pp)
                }]
              }(pp.baf2LeftItems);
            return (0, lz.jsx)("li", {
              className: bT()("Baf2IslandPerson", {
                Pending: Ip
              }),
              children: (0, lz.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, lz.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: pp.baf2LeftName
                }), (0, lz.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: zp(lp[0], lp[1])
                }), Bp.claim && (0, lz.jsx)(aO.s, {
                  className: "Baf2IslandPersonButton",
                  disabled: Ip,
                  onClick: () => {
                    (pp => {
                      const gp = Op.sendIslandEdit(Zo, {
                        baf2CoopAction: "claim",
                        baf2IslandId: op.baf2IslandId,
                        baf2LeftKey: pp
                      });
                      ap((op => new Map(op).set(pp, {
                        atMs: Date.now(),
                        answer: gp
                      })))
                    })(Zp)
                  },
                  children: zp(`${KI}islandsClaim`)
                })]
              })
            }, Zp)
          }))
        }), Bp.goThere && (0, lz.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: zp(`${KI}islandsClaimGoThere`)
        })]
      })
    }

    function Tl(pp) {
      let {
        card: op,
        view: gp,
        blocked: Tp,
        maxIslands: zp,
        answered: Op,
        nowMs: Dp,
        done: ap,
        openSocial: Bp,
        t: Ip
      } = pp;
      const lp = VO(),
        [bp, jp] = (0, Zp.useState)(new Map),
        [qp, Cp] = (0, Zp.useState)(new Map),
        [ip, Up] = (0, Zp.useState)(null),
        rp = (0, Zp.useRef)(null);
      sB(rp);
      const dp = op.baf2IslandId,
        Vp = op.baf2IslandCoop,
        vp = null !== Vp && void 0 !== Vp && Vp.baf2CoopMembers.some((pp => pp.baf2MemberKey === ip)) ? ip : null,
        Sp = function(pp, op) {
          const gp = pp.baf2IslandCoop;
          return gp && rB(gp) || null !== op ? void 0 : pp.baf2IslandInvitable
        }(op, Tp),
        Rp = function(pp, op) {
          const gp = pp.baf2IslandCoop;
          return gp && rB(gp) ? {
            key: `${ea}islandsCoopFull`,
            params: {
              max: String(gp.baf2CoopMax)
            }
          } : void 0 !== pp.baf2IslandInvitable && null === op || gp && !gp.baf2CoopManageHere ? null : "degraded" === op || "stuck" === op ? {
            key: `${ea}islandsInviteNotLoaded`
          } : null === op || function(pp) {
            return "notHome" === pp || "wilds" === pp || "visiting" === pp
          }(op) || zB(op) ? {
            key: `${ea}islandsInviteGoThere`
          } : {
            key: `${ea}islandsInviteBusy`
          }
        }(op, Tp),
        Fp = () => {
          var pp;
          Up(null), null === (pp = rp.current) || void 0 === pp || pp.focus()
        };
      return (0, lz.jsxs)("div", {
        ref: rp,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...SB(null === vp ? ap : Fp),
        children: [Vp && (0, lz.jsxs)(lz.Fragment, {
          children: [(0, lz.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Ip(`${KI}islandsPlayersTitle`, {
              count: String(Vp.baf2CoopMembers.length),
              max: String(Vp.baf2CoopMax)
            })
          }), (0, lz.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: Vp.baf2CoopMembers.map(((pp, op) => {
              const Zp = pp.baf2MemberKey,
                Tp = dB(bp.get(Zp), Op, Dp);
              return (0, lz.jsxs)("li", {
                className: bT()("Baf2IslandPerson", {
                  Pending: Tp
                }),
                children: [(0, lz.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, lz.jsx)("span", {
                    className: bT()("Baf2IslandPersonName", {
                      Here: pp.baf2MemberHere
                    }),
                    children: pp.baf2MemberName
                  }), pp.baf2MemberHere && (0, lz.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Ip(`${KI}islandsPlayerHere`)
                  }), 0 === op && (0, lz.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Ip(`${KI}islandsPlayerOwner`)
                  }), gp.remove && op > 0 && !Tp && vp !== Zp && (0, lz.jsx)(aO.V, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var pp;
                      Up(Zp), null === (pp = rp.current) || void 0 === pp || pp.focus()
                    },
                    children: Ip(`${KI}islandsRemove`)
                  })]
                }), vp === Zp && (0, lz.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, lz.jsx)("p", {
                    children: bB(Ip, `${KI}islandsRemoveConfirm`, {
                      player: pp.baf2MemberName
                    })
                  }), (0, lz.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, lz.jsx)(aO.T, {
                      onClick: () => {
                        (pp => {
                          const op = lp.sendIslandEdit(Zo, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: dp,
                            baf2MemberKey: pp.baf2MemberKey
                          });
                          jp((gp => new Map(gp).set(pp.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: op
                          }))), Fp()
                        })(pp)
                      },
                      children: Ip(`${KI}islandsRemoveYes`)
                    }), (0, lz.jsx)(aO.d, {
                      onClick: Fp,
                      children: Ip(`${KI}islandsCancel`)
                    })]
                  })]
                })]
              }, Zp)
            }))
          })]
        }), (void 0 !== Sp || null !== Rp) && (0, lz.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Ip(`${KI}islandsInviteTitle`)
        }), !Vp && (void 0 !== Sp || null !== Rp) && (0, lz.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ip(`${KI}islandsInviteShareNote`)
        }), 0 === (null === Sp || void 0 === Sp ? void 0 : Sp.length) && (0, lz.jsx)(zl, {
          openSocial: Bp,
          t: Ip
        }), void 0 !== Sp && Sp.length > 0 && (0, lz.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Sp.map((pp => {
            const op = !0 === pp.baf2InvitableSent || dB(qp.get(pp.baf2InvitableId), Op, Dp);
            return (0, lz.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, lz.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, lz.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: pp.baf2InvitableName
                }), pp.baf2InvitableFull && !op && (0, lz.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Ip(`${KI}islandsInviteTheirFull`, {
                    max: String(zp)
                  })
                }), (op || !pp.baf2InvitableFull) && (0, lz.jsx)(aO.s, {
                  className: "Baf2IslandPersonButton",
                  disabled: op,
                  onClick: () => {
                    (pp => {
                      const op = lp.sendIslandEdit(Zo, {
                        baf2CoopAction: "invite",
                        baf2IslandId: dp,
                        baf2InvitableId: pp
                      });
                      Cp((gp => new Map(gp).set(pp, {
                        atMs: Date.now(),
                        answer: op
                      })))
                    })(pp.baf2InvitableId)
                  },
                  children: Ip(op ? `${KI}islandsInvited` : `${KI}islandsInvite`)
                })]
              })
            }, pp.baf2InvitableId)
          }))
        }), Rp && (0, lz.jsx)(kB, {
          note: Rp,
          t: Ip
        }), (0, lz.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, lz.jsx)(aO.d, {
            onClick: ap,
            children: Ip(`${KI}islandsDone`)
          })
        })]
      })
    }

    function zl(pp) {
      let {
        openSocial: op,
        t: gp
      } = pp;
      return (0, lz.jsxs)(lz.Fragment, {
        children: [(0, lz.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: gp(op ? `${KI}islandsInviteNobody` : `${KI}islandsInviteNobodyGuest`)
        }), op && (0, lz.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, lz.jsx)(aO.d, {
            onClick: op,
            children: gp("socialBar:social")
          })
        })]
      })
    }

    function Ol(pp) {
      let {
        className: op,
        text: gp,
        ConfirmButton: Tp,
        confirmLabel: zp,
        canConfirm: Op,
        send: Dp,
        done: ap,
        t: Bp
      } = pp;
      const Ip = (0, Zp.useRef)(null);
      sB(Ip);
      const lp = () => {
        ap(null)
      };
      return (0, lz.jsxs)("div", {
        ref: Ip,
        tabIndex: -1,
        className: bT()("Baf2IslandForm", op),
        ...SB(lp),
        children: [(0, lz.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: gp
        }), (0, lz.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, lz.jsx)(Tp, {
            disabled: !Op,
            onClick: () => {
              Op && ap(Dp())
            },
            children: zp
          }), (0, lz.jsx)(aO.d, {
            onClick: lp,
            children: Bp(`${KI}islandsCancel`)
          })]
        })]
      })
    }

    function Dl(pp) {
      return "hidden" !== pp
    }

    function al(pp) {
      var op, gp;
      let {
        card: Tp,
        keepOwn: zp,
        blocked: Op,
        maxIslands: Dp,
        serverNowMs: ap,
        nowMs: Bp,
        actions: Ip,
        full: lp,
        waits: bp,
        answered: jp,
        mode: qp,
        setMode: Cp,
        pending: ip,
        onSent: Up,
        switchTo: rp,
        leave: dp,
        coopOn: Vp,
        openSocial: vp,
        t: Sp
      } = pp;
      const Rp = VO(),
        Fp = Tp.baf2IslandActive,
        Ap = Fp ? null : function(pp, op) {
          if (pp <= 0) return null;
          const gp = op - pp;
          if (gp < Tz) return [`${ea}islandsPlayedJustNow`];
          if (gp < fa) return [`${ea}islandsPlayedMinutes`, {
            minutes: String(Math.floor(gp / Tz))
          }];
          if (gp < Ka) return [`${ea}islandsPlayedHours`, {
            hours: String(Math.floor(gp / fa))
          }];
          const Zp = Math.floor(gp / Ka);
          return 1 === Zp ? [`${ea}islandsPlayedDay`] : [`${ea}islandsPlayedDays`, {
            days: String(Zp)
          }]
        }(Tp.baf2IslandLastPlayedMs, ap),
        yp = void 0 === (sp = Tp.baf2IslandItems) ? null : 0 === sp ? [`${ea}islandsItemsNone`] : 1 === sp ? [`${ea}islandsItemsOne`] : [`${ea}islandsItems`, {
          count: String(sp)
        }];
      var sp;
      const Jp = function(pp) {
          return pp ? 1 === pp ? [`${ea}islandsWaitingOne`] : [`${ea}islandsWaiting`, {
            count: String(pp)
          }] : null
        }(Tp.baf2IslandWaiting),
        Lp = Tp.baf2IslandUnreadable,
        kp = Tp.baf2IslandCoop,
        Mp = iB(Tp, Ip, zp, lp, Vp, Op),
        np = (0, Zp.useRef)(null);
      FB(null !== qp, np);
      const Xp = () => {
          var pp;
          Cp(null), null === (pp = np.current) || void 0 === pp || pp.focus()
        },
        mp = (pp, op) => {
          Xp(), null !== pp && Up(pp, op)
        },
        Wp = (pp, op) => Sp(`${KI}${pp}`, {
          time: Bz(Sp, op)
        });
      return (0, lz.jsxs)("li", {
        ref: np,
        tabIndex: -1,
        className: bT()("Baf2IslandCard", {
          Active: Fp,
          Pending: ip,
          Shared: void 0 !== kp
        }),
        children: [(0, lz.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, lz.jsx)("strong", {
            className: "Baf2IslandName",
            children: Tp.baf2IslandName
          }), Fp && (0, lz.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Sp(`${KI}islandsOnThis`)
          }), kp && (0, lz.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Sp(`${KI}islandsShared`)
          })]
        }), "member" === (null === kp || void 0 === kp ? void 0 : kp.baf2CoopRole) && (0, lz.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: bB(Sp, `${KI}islandsSharedBy`, {
            owner: kp.baf2CoopOwner
          })
        }), void 0 !== Lp && (0, lz.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Sp("newer" === Lp ? `${KI}islandsUnreadable` : `${KI}islandsDamaged`)
        }), "corrupt" === Lp && lp && (0, lz.jsx)("p", {
          className: "Baf2IslandStats",
          children: Sp(`${KI}islandsDamagedFull`)
        }), void 0 === Lp && (0, lz.jsxs)(lz.Fragment, {
          children: [(0, lz.jsx)(LB, {
            tier: Tp.baf2IslandTier,
            t: Sp
          }), (0, lz.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, lz.jsx)("span", {
              children: 1 === Tp.baf2IslandQuestsDone ? Sp(`${KI}islandsQuestsDoneOne`) : Sp(`${KI}islandsQuestsDone`, {
                count: String(Tp.baf2IslandQuestsDone)
              })
            }), (0, lz.jsx)("span", {
              children: 1 === Tp.baf2IslandMachines ? Sp(`${KI}islandsMachinesOne`) : Sp(`${KI}islandsMachines`, {
                count: String(Tp.baf2IslandMachines)
              })
            }), yp && (0, lz.jsx)("span", {
              children: Sp(yp[0], yp[1])
            }), Jp && (0, lz.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Sp(Jp[0], Jp[1])
            }), Ap && (0, lz.jsx)("span", {
              children: Sp(Ap[0], Ap[1])
            })]
          })]
        }), kp && void 0 === kp.baf2CoopState && "people" !== qp && (0, lz.jsx)(gl, {
          members: kp.baf2CoopMembers,
          t: Sp
        }), null === qp && (0, lz.jsx)(Zl, {
          card: Tp,
          answered: jp,
          nowMs: Bp,
          t: Sp
        }), Mp.note && (0, lz.jsx)(kB, {
          note: Mp.note,
          className: bT()({
            Unreachable: void 0 !== (null === kp || void 0 === kp ? void 0 : kp.baf2CoopState)
          }),
          t: Sp
        }), "rename" === qp && (0, lz.jsx)(pl, {
          card: Tp,
          canRename: "enabled" === Mp.rename,
          done: mp,
          t: Sp
        }), "delete" === qp && (0, lz.jsx)(ol, {
          card: Tp,
          canDelete: "enabled" === Mp.delete,
          done: pp => {
            mp(pp, kp ? "delete" : void 0)
          },
          t: Sp
        }), "people" === qp && (0, lz.jsx)(Tl, {
          card: Tp,
          view: Mp,
          blocked: Op,
          maxIslands: Dp,
          answered: jp,
          nowMs: Bp,
          done: Xp,
          openSocial: vp,
          t: Sp
        }), "leave" === qp && (0, lz.jsx)(Ol, {
          className: "Leave",
          text: bB(Sp, `${KI}islandsLeaveConfirm`, {
            island: Tp.baf2IslandName,
            owner: null !== (op = null === (gp = Tp.baf2IslandCoop) || void 0 === gp ? void 0 : gp.baf2CoopOwner) && void 0 !== op ? op : ""
          }),
          ConfirmButton: aO.T,
          confirmLabel: Sp(`${KI}islandsLeaveYes`),
          canConfirm: "enabled" === Mp.leave,
          send: () => NI(Rp, Tp),
          done: pp => {
            mp(pp, "leave"), null !== pp && Fp && dp()
          },
          t: Sp
        }), "unshare" === qp && (0, lz.jsx)(Ol, {
          className: "Unshare",
          text: bB(Sp, `${KI}islandsStopSharingConfirm`, {
            island: Tp.baf2IslandName
          }),
          ConfirmButton: aO.s,
          confirmLabel: Sp(`${KI}islandsStopSharing`),
          canConfirm: "enabled" === Mp.unshare,
          send: () => Rp.sendIslandEdit(Zo, {
            baf2CoopAction: "unshare",
            baf2IslandId: Tp.baf2IslandId
          }),
          done: pp => {
            mp(pp), null !== pp && dp()
          },
          t: Sp
        }), null === qp && !ip && (0, lz.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Tp.baf2IslandName,
          children: [Dl(Mp.switch) && (0, lz.jsx)(aO.s, {
            disabled: "enabled" !== Mp.switch,
            onClick: rp,
            children: "tryAgain" === Mp.switchLabel ? Sp(`${KI}islandsTryAgain`) : bp.switch > 0 ? Wp("islandsSwitchIn", bp.switch) : Sp(`${KI}islandsSwitch`)
          }), Dl(Mp.rename) && (0, lz.jsx)(aO.d, {
            disabled: "enabled" !== Mp.rename,
            onClick: () => {
              Cp("rename")
            },
            children: Sp(`${KI}islandsRename`)
          }), Dl(Mp.people) && (0, lz.jsx)(aO.d, {
            disabled: "enabled" !== Mp.people,
            onClick: () => {
              Cp("people")
            },
            children: Sp("players" === Mp.peopleLabel ? `${KI}islandsPlayersButton` : `${KI}islandsInviteButton`)
          }), Dl(Mp.unshare) && (0, lz.jsx)(aO.d, {
            disabled: "enabled" !== Mp.unshare,
            onClick: () => {
              Cp("unshare")
            },
            children: Sp(`${KI}islandsStopSharing`)
          }), Dl(Mp.dismiss) && (0, lz.jsx)(aO.d, {
            disabled: "enabled" !== Mp.dismiss,
            onClick: () => {
              Up(NI(Rp, Tp), "dismiss"), Fp && dp()
            },
            children: Sp(`${KI}islandsDismiss`)
          }), Dl(Mp.leave) && (0, lz.jsx)(aO.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Mp.leave,
            onClick: () => {
              Cp("leave")
            },
            children: Fp && bp.switch > 0 ? Wp("islandsLeaveIn", bp.switch) : Sp(`${KI}islandsLeave`)
          }), Dl(Mp.delete) && (0, lz.jsx)(aO.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Mp.delete,
            onClick: () => {
              Cp("delete")
            },
            children: bp.change > 0 && Mp.deleteWaits ? Wp("islandsDeleteIn", bp.change) : Sp(`${KI}islandsDelete`)
          })]
        })]
      })
    }
    const Bl = "buildAFactory2Game:";

    function Il(pp) {
      let {
        invite: op,
        actions: gp,
        full: Tp,
        maxIslands: zp,
        waitSeconds: Op,
        focus: Dp,
        focused: ap,
        join: Bp,
        decline: Ip,
        t: lp
      } = pp;
      const [bp, jp] = (0, Zp.useState)(!1), qp = (0, Zp.useRef)(null);
      FB(bp, qp), (0, Zp.useEffect)((() => {
        var pp;
        Dp && (jp(!0), null === (pp = qp.current) || void 0 === pp || pp.focus(), ap())
      }), [Dp, ap]);
      const Cp = function(pp, op, gp, Zp, Tp) {
          return gp ? {
            join: !1,
            note: {
              key: `${ea}islandsJoinTooMany`,
              params: {
                max: String(Zp)
              }
            }
          } : pp.baf2InvitePlayers >= Tp ? {
            join: !1,
            note: {
              key: `${ea}islandsJoinFull`
            }
          } : {
            join: op.switch,
            note: null
          }
        }(op, gp, Tp, zp, 10),
        ip = op.baf2InviteIsland,
        Up = op.baf2InvitePlayers,
        rp = () => {
          var pp;
          jp(!1), null === (pp = qp.current) || void 0 === pp || pp.focus()
        },
        dp = Op > 0 && null === Cp.note ? lp(`${Bl}islandsJoinIn`, {
          time: Bz(lp, Op)
        }) : lp(`${Bl}islandsJoin`);
      return (0, lz.jsxs)("li", {
        ref: qp,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...bp ? SB(rp) : {},
        children: [(0, lz.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, lz.jsx)("strong", {
            className: "Baf2IslandName",
            children: ip
          })
        }), (0, lz.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: bB(lp, `${Bl}islandsInvitedBy`, {
            owner: op.baf2InviteOwner
          })
        }), (0, lz.jsx)(LB, {
          tier: op.baf2InviteTier,
          t: lp
        }), (0, lz.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, lz.jsx)("span", {
            children: 1 === Up ? lp(`${Bl}islandsPlayersCountOne`) : lp(`${Bl}islandsPlayersCount`, {
              count: String(Up)
            })
          })
        }), Cp.note && (0, lz.jsx)(kB, {
          note: Cp.note,
          t: lp
        }), bp && (0, lz.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: bB(lp, `${Bl}islandsJoinConfirm`, {
            island: ip
          })
        }), !bp && (0, lz.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": ip,
          children: [(0, lz.jsx)(aO.s, {
            disabled: !Cp.join,
            onClick: () => {
              var pp;
              jp(!0), null === (pp = qp.current) || void 0 === pp || pp.focus()
            },
            children: dp
          }), (0, lz.jsx)(aO.d, {
            onClick: Ip,
            children: lp(`${Bl}islandsDecline`)
          })]
        }), bp && (0, lz.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, lz.jsx)(aO.s, {
            disabled: !Cp.join,
            onClick: Bp,
            children: lp(`${Bl}islandsJoinYes`)
          }), (0, lz.jsx)(aO.d, {
            onClick: rp,
            children: lp(`${Bl}islandsCancel`)
          })]
        })]
      })
    }

    function ll(pp) {
      let {
        invites: op,
        actions: gp,
        full: Zp,
        maxIslands: Tp,
        waitSeconds: zp,
        focus: Op,
        focused: Dp,
        leave: ap,
        declined: Bp,
        t: Ip
      } = pp;
      const lp = VO();
      return (0, lz.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, lz.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Ip(`${Bl}islandsInvitesTitle`)
        }), (0, lz.jsx)("ul", {
          className: "Baf2IslandCards",
          children: op.map((pp => {
            const op = pp.baf2InviteId;
            return (0, lz.jsx)(Il, {
              invite: pp,
              actions: gp,
              full: Zp,
              maxIslands: Tp,
              waitSeconds: zp,
              focus: Op === op,
              focused: Dp,
              join: () => {
                lp.send(Zo, {
                  baf2CoopAction: "accept",
                  baf2InviteId: op
                }), ap()
              },
              decline: () => {
                lp.send(Zo, {
                  baf2CoopAction: "decline",
                  baf2InviteId: op
                }), Bp(op)
              },
              t: Ip
            }, op)
          }))
        })]
      })
    }
    const bl = "buildAFactory2Game:";

    function jl(pp) {
      let {
        cards: op,
        activeName: gp,
        canStart: Tp,
        waitSeconds: zp,
        leave: Op,
        t: Dp
      } = pp;
      const ap = VO(),
        [Bp, Ip] = (0, Zp.useState)(!1),
        [lp, bp] = (0, Zp.useState)(""),
        jp = (0, Zp.useRef)(null);
      FB(Bp, jp), (0, Zp.useEffect)((() => {
        var pp;
        Bp && (null === (pp = jp.current) || void 0 === pp || pp.focus())
      }), [Bp]);
      const qp = gB(op),
        Cp = pB(lp),
        ip = oB(Cp),
        Up = () => {
          Tp && !ip && (ap.send(go, {
            baf2IslandsAction: "new",
            baf2IslandName: Cp === qp ? "" : Cp
          }), Op())
        },
        rp = () => {
          var pp;
          Ip(!1), null === (pp = jp.current) || void 0 === pp || pp.focus()
        };
      return (0, lz.jsxs)("li", {
        ref: jp,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...Bp ? SB(rp) : {},
        children: [(0, lz.jsx)("strong", {
          className: "Baf2IslandName",
          children: Dp(`${bl}islandsNewTitle`)
        }), !Bp && (0, lz.jsx)("p", {
          className: "Baf2IslandStats",
          children: Dp(`${bl}islandsNewNote`)
        }), Bp && (0, lz.jsxs)(lz.Fragment, {
          children: [(0, lz.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: bB(Dp, `${bl}islandsNewConfirm`, {
              name: gp
            })
          }), (0, lz.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Dp(`${bl}islandsNewNameLabel`), (0, lz.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: lp,
              placeholder: qp,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: RB,
              onChange: pp => {
                bp(pp.target.value)
              },
              ...vB(Up, rp)
            })]
          }), ip && (0, lz.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Dp(`${bl}islandsNameReserved`)
          })]
        }), (0, lz.jsxs)("div", {
          className: bT()("Baf2IslandButtons", {
            Stacked: Bp
          }),
          children: [(0, lz.jsx)(aO.s, {
            disabled: !Tp || Bp && ip,
            onClick: () => {
              if (!Bp) return bp(qp), void Ip(!0);
              Up()
            },
            children: zp > 0 ? Dp(`${bl}islandsNewIn`, {
              time: Bz(Dp, zp)
            }) : Dp(Bp ? `${bl}islandsNewConfirmButton` : `${bl}islandsNew`)
          }), Bp && (0, lz.jsx)(aO.d, {
            onClick: rp,
            children: Dp(`${bl}islandsCancel`)
          })]
        })]
      })
    }

    function ql(pp) {
      var op, gp;
      let {
        message: Tp,
        arrivedAtMs: zp,
        close: Op,
        leave: Dp,
        openSocial: ap
      } = pp;
      const Bp = VO(),
        {
          t: Ip
        } = (0, iT.D)(),
        lp = JB(1e3),
        [bp, jp] = (0, Zp.useState)(null),
        [qp, Cp] = (0, Zp.useState)(new Map),
        [ip, Up] = (0, Zp.useState)(new Set),
        rp = Tp.baf2IslandCards,
        dp = function(pp, op, gp, Zp) {
          return (null !== pp && void 0 !== pp ? pp : []).filter((pp => op + pp.baf2InviteLeftMs > gp && !Zp.has(pp.baf2InviteId)))
        }(Tp.baf2IslandsInvites, zp, lp, ip),
        Vp = dp.map((pp => pp.baf2InviteId)).join(" "),
        vp = (0, Zp.useRef)(null),
        Sp = AB(vp);
      yB(), (0, Zp.useEffect)((() => {
        var pp, op;
        null !== (pp = vp.current) && void 0 !== pp && pp.contains(document.activeElement) || (null === (op = vp.current) || void 0 === op || op.focus())
      }), [Tp, Vp]), (0, Zp.useEffect)((() => {
        Cp((pp => function(pp, op, gp, Zp) {
          const Tp = new Map;
          for (const zp of op) {
            const op = pp.get(zp.baf2IslandId);
            op && (void 0 !== op.untilGone || Zp < op.answer) && BB(op, zp, gp) && Tp.set(zp.baf2IslandId, op)
          }
          return Tp.size === pp.size ? pp : Tp
        }(pp, Tp.baf2IslandCards, Date.now(), Tp.baf2IslandsAnswered)))
      }), [Tp]);
      const Rp = Na(zp, Tp.baf2IslandsWaitMs, lp),
        Fp = Tp.baf2IslandsBlocked,
        Ap = OB(Fp, Rp),
        yp = function(pp, op) {
          const gp = OB(pp, 0);
          return {
            switch: gp.switch ? op : 0,
            change: gp.change ? op : 0
          }
        }(Fp, Rp),
        sp = rp.length >= Tp.baf2IslandsMax,
        Jp = rp.length > 0,
        Lp = function(pp, op, gp) {
          return pp + Math.max(0, gp - op)
        }(Tp.baf2IslandsNowMs, zp, lp),
        kp = null !== (op = null === (gp = rp.find((pp => pp.baf2IslandActive))) || void 0 === gp ? void 0 : gp.baf2IslandName) && void 0 !== op ? op : "",
        Mp = function(pp) {
          const op = pp.filter(CB).length;
          return op <= 1 && op < pp.length
        }(rp),
        np = !0 === Tp.baf2IslandsCoop,
        Xp = function(pp, op) {
          const gp = pp.find((pp => pp.baf2IslandActive)),
            Zp = null === gp || void 0 === gp ? void 0 : gp.baf2IslandCoop;
          return gp && "member" === (null === Zp || void 0 === Zp ? void 0 : Zp.baf2CoopRole) ? {
            key: `${ea}islandsKeepOwnMember`,
            names: {
              owner: Zp.baf2CoopOwner,
              island: gp.baf2IslandName
            }
          } : {
            key: op ? `${ea}islandsKeepOwn` : `${ea}islandsKeepOwnSolo`
          }
        }(rp, np),
        [mp, Wp] = (0, Zp.useState)(null);
      (0, Zp.useEffect)((() => {
        void 0 !== Tp.baf2IslandsFocusInvite && Wp(Tp.baf2IslandsFocusInvite)
      }), [Tp]);
      const cp = (0, Zp.useCallback)((() => {
          Wp(null)
        }), []),
        Gp = bp ? rp.find((pp => pp.baf2IslandId === bp.id)) : void 0,
        wp = bp && Gp && "hidden" !== iB(Gp, Ap, Mp, sp, np, Fp)[bp.mode] ? bp : null;
      return (0, lz.jsx)(DO.c, {
        close: Op,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, lz.jsxs)("section", {
          ref: vp,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Sp ? {
            marginTop: `${Sp.marginTop}px`,
            maxHeight: `${Sp.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, lz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, lz.jsxs)("div", {
              children: [(0, lz.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Ip(`${bl}islandsTitle`)
              }), Jp && (0, lz.jsx)("p", {
                children: Ip(`${bl}islandsSubtitle`, {
                  count: String(rp.length),
                  max: String(Tp.baf2IslandsMax)
                })
              })]
            }), (0, lz.jsx)(aO.i, {
              ariaLabel: Ip(`${bl}islandsClose`),
              onClick: Op
            })]
          }), (0, lz.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Fp && (0, lz.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: bB(Ip, ZB(Fp, TB(rp)), {
                island: kp
              })
            }), Jp && dp.length > 0 && (0, lz.jsx)(ll, {
              invites: dp,
              actions: Ap,
              full: sp,
              maxIslands: Tp.baf2IslandsMax,
              waitSeconds: yp.switch,
              focus: mp,
              focused: cp,
              leave: Dp,
              declined: pp => {
                Up((op => new Set(op).add(pp)))
              },
              t: Ip
            }), Jp && (0, lz.jsxs)(lz.Fragment, {
              children: [sp && (0, lz.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Ip(`${bl}islandsFull`, {
                  max: String(Tp.baf2IslandsMax)
                })
              }), (0, lz.jsx)("p", {
                className: "Baf2IslandsNote",
                children: bB(Ip, Xp.key, Xp.names)
              }), (0, lz.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [rp.map((pp => {
                  const op = pp.baf2IslandId;
                  return (0, lz.jsx)(al, {
                    card: pp,
                    keepOwn: Mp,
                    coopOn: np,
                    openSocial: ap,
                    blocked: Fp,
                    maxIslands: Tp.baf2IslandsMax,
                    serverNowMs: Lp,
                    nowMs: lp,
                    actions: Ap,
                    full: sp,
                    waits: yp,
                    answered: Tp.baf2IslandsAnswered,
                    mode: (null === wp || void 0 === wp ? void 0 : wp.id) === op ? wp.mode : null,
                    setMode: pp => {
                      jp(null === pp ? null : {
                        id: op,
                        mode: pp
                      })
                    },
                    pending: BB(qp.get(op), pp, lp),
                    onSent: (gp, Zp) => {
                      Cp((Tp => {
                        const zp = {
                          atMs: Date.now(),
                          from: pp.baf2IslandName,
                          answer: gp
                        };
                        return new Map(Tp).set(op, Zp ? {
                          ...zp,
                          untilGone: Zp
                        } : zp)
                      }))
                    },
                    leave: Dp,
                    switchTo: () => {
                      Bp.send(go, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: op
                      }), Dp()
                    },
                    t: Ip
                  }, op)
                })), !sp && (0, lz.jsx)(jl, {
                  cards: rp,
                  activeName: kp,
                  canStart: Ap.change,
                  waitSeconds: yp.change,
                  leave: Dp,
                  t: Ip
                })]
              })]
            })]
          })]
        })
      })
    }
    var Cl = gp(4904);
    const il = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        zT: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Ul = Object.keys(il),
      rl = new Set([...Object.keys(Ho), ...[...yo.Press.recipes, ...yo["Wire Mill"].recipes].map((pp => pp.output))]),
      dl = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Vl = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      vl = / Bar$|Alloy$/,
      Sl = /Porkchop|Beef|Mutton|Venison|Steak/,
      Rl = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Fl = (0, Zp.memo)((function(pp) {
      let {
        item: op,
        name: gp,
        amount: Zp,
        selected: Tp,
        small: zp,
        onPick: Op
      } = pp;
      return (0, lz.jsxs)("button", {
        type: "button",
        className: bT()("Baf2TermTile", {
          On: Tp,
          Small: zp
        }),
        "aria-label": `${gp}: ${Zp}`,
        "aria-pressed": Tp,
        onClick: () => {
          Op(op)
        },
        children: [(0, lz.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, lz.jsx)(rT.b, {
            itemName: op,
            amount: 0
          })
        }), (0, lz.jsx)("span", {
          className: "Baf2TermCount",
          children: Dz(Zp, 1e4)
        }), !zp && (0, lz.jsx)("span", {
          className: "Baf2TermName",
          children: gp
        })]
      })
    }));

    function Al(pp) {
      let {
        store: op,
        close: gp,
        send: Tp
      } = pp;
      const {
        t: zp
      } = (0, iT.D)(), {
        isTouchScreen: Op
      } = (0, DT.m)(["isTouchScreen"]);
      ! function(pp) {
        const [op, gp] = (0, Zp.useState)(pp.version);
        (0, Zp.useEffect)((() => (gp(pp.version), pp.subscribe((() => {
          gp(pp.version)
        })))), [pp])
      }(op);
      const [Dp, ap] = (0, Zp.useState)("all"), [Bp, Ip] = (0, Zp.useState)(!1), [lp, bp] = (0, Zp.useState)(""), [jp, qp] = (0, Zp.useState)(""), [Cp, ip] = (0, Zp.useState)(null), [Up, rp] = (0, Zp.useState)(!1), [dp, Vp, vp] = function() {
        const pp = (0, Zp.useRef)(null),
          [op, gp] = (0, Zp.useState)(!1),
          Tp = () => {
            const op = pp.current;
            gp(null !== op && op.scrollLeft + op.clientWidth < op.scrollWidth - 1)
          };
        return (0, Zp.useEffect)(Tp), (0, Zp.useEffect)((() => {
          const op = pp.current;
          if (!op) return;
          const gp = new ResizeObserver(Tp);
          return gp.observe(op), () => {
            gp.disconnect()
          }
        }), []), [pp, op, Tp]
      }(), Sp = (0, Zp.useMemo)((() => new Map), [zp]), Rp = pp => {
        let op = Sp.get(pp);
        return void 0 === op && (op = function(pp, op) {
          const gp = /^(.+) \((.+)\)$/.exec(pp);
          return gp ? op(gp[2], gp[1]) : pp
        }((0, QT.f)(zp, pp), ((pp, op) => zp("buildAFactory2Game:terminalTileKind", {
          kind: pp,
          base: op
        }))), Sp.set(pp, op)), op
      }, Fp = op.isReadOnly(), Ap = Up && !Fp, yp = op.recent(), sp = op.items(), Jp = jp.trim().toLowerCase(), Lp = Ap ? op.heldItems(Cp) : ("recent" === Dp ? yp : sp).filter((pp => {
        const op = Rp(pp);
        return ("all" === Dp || "recent" === Dp || function(pp) {
          return pz(pp) ? "farm" : dl.test(pp) ? "nuclear" : vl.test(pp) ? "bars" : Sl.test(pp) ? "farm" : Vl.test(pp) ? "zT" : rl.has(pp) ? "parts" : Rl.test(pp) ? "farm" : "other"
        }(pp) === Dp) && ("" === Jp || op.toLowerCase().includes(Jp)) && ("" === lp || op.toUpperCase().startsWith(lp))
      })), kp = new Set(sp.map((pp => Rp(pp).charAt(0).toUpperCase()))), Mp = pp => Ap ? op.heldAmount(pp) : op.amount(pp), np = !Ap && "recent" !== Dp && yp.length > 0, Xp = function(pp, op) {
        return null !== pp && op.includes(pp) ? pp : null
      }(Cp, np ? [...Lp, ...yp] : Lp), mp = null === Xp ? 0 : op.amount(Xp), Wp = null === Xp ? 0 : Mp(Xp), cp = (0, Zp.useCallback)((pp => {
        ip((op => op === pp ? null : pp))
      }), []), Gp = pp => Wp > 0 || Ap && null === Xp && "fill" === pp && Lp.length > 0, wp = Ap ? [
        ["one", zp("buildAFactory2Game:terminalStoreOne")],
        ["stack", zp("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", zp(null === Xp ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", zp("buildAFactory2Game:terminalTakeOne")],
        ["stack", zp("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", zp("buildAFactory2Game:terminalFill")]
      ], Pp = Ap ? zp("buildAFactory2Game:terminalStoreEmpty") : "" !== lp ? zp("buildAFactory2Game:terminalEmptyLetter", {
        letter: lp
      }) : "" !== Jp ? zp("buildAFactory2Game:terminalEmptySearch", {
        query: jp
      }) : zp("buildAFactory2Game:terminalEmpty");
      return (0, lz.jsx)(DO.c, {
        close: gp,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, lz.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, lz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, lz.jsxs)("div", {
              children: [(0, lz.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: zp(op.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, lz.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, lz.jsx)("span", {
                  className: bT()({
                    Off: Ap
                  }),
                  children: zp("buildAFactory2Game:terminalSubtitle", {
                    count: String(op.siloCount())
                  })
                }), !Fp && (0, lz.jsx)("span", {
                  className: bT()({
                    Off: !Ap
                  }),
                  children: zp("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Fp && (0, lz.jsx)(Cl.d, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: zp("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: zp("buildAFactory2Game:terminalModeStore")
              }],
              value: Ap ? "store" : "take",
              onChange: pp => {
                rp("store" === pp), ip(null)
              },
              ariaLabel: zp("buildAFactory2Game:terminalModes")
            }), (0, lz.jsx)(aO.i, {
              onClick: gp
            })]
          }), (0, lz.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, lz.jsxs)("div", {
              className: bT()("Baf2TermTools", {
                Hidden: Ap
              }),
              children: [(0, lz.jsx)("div", {
                ref: dp,
                className: bT()("Baf2TermChips", {
                  MoreRight: Vp
                }),
                onScroll: vp,
                children: Bp ? (0, lz.jsxs)(lz.Fragment, {
                  children: [(0, lz.jsx)("button", {
                    type: "button",
                    "aria-label": zp("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Ip(!1), bp("")
                    },
                    children: "\u2190"
                  }), [...kp].sort().map((pp => (0, lz.jsx)("button", {
                    type: "button",
                    className: bT()({
                      On: lp === pp
                    }),
                    onClick: () => {
                      bp(lp === pp ? "" : pp)
                    },
                    children: pp
                  }, pp)))]
                }) : (0, lz.jsxs)(lz.Fragment, {
                  children: [(0, lz.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Ip(!0)
                    },
                    children: zp("buildAFactory2Game:terminalLetters")
                  }), Ul.map((pp => (0, lz.jsx)("button", {
                    type: "button",
                    className: bT()({
                      On: Dp === pp
                    }),
                    onClick: () => {
                      ap(pp)
                    },
                    children: zp(il[pp])
                  }, pp)))]
                })
              }), !Op && (0, lz.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: jp,
                placeholder: zp("buildAFactory2Game:terminalSearch"),
                "aria-label": zp("buildAFactory2Game:terminalSearch"),
                onChange: pp => {
                  qp(pp.target.value)
                },
                onKeyDown: pp => {
                  pp.stopPropagation()
                }
              }), (0, lz.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": zp("buildAFactory2Game:terminalResort"),
                title: zp("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  op.resort()
                },
                children: "\u21c5"
              })]
            }), np && (0, lz.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, lz.jsx)("span", {
                children: zp(il.recent)
              }), yp.map((pp => (0, lz.jsx)(Fl, {
                item: pp,
                name: Rp(pp),
                amount: op.amount(pp),
                selected: Xp === pp,
                small: !0,
                onPick: cp
              }, pp)))]
            }), (0, lz.jsx)("div", {
              className: "Baf2TermTiles",
              children: Lp.length > 0 ? Lp.map((pp => (0, lz.jsx)(Fl, {
                item: pp,
                name: Rp(pp),
                amount: Mp(pp),
                selected: Xp === pp,
                onPick: cp
              }, pp))) : (0, lz.jsx)("p", {
                className: "Baf2TermEmpty",
                children: Pp
              })
            }), (0, lz.jsxs)("div", {
              className: bT()("Baf2TermActions", {
                Hidden: Ap && 0 === Lp.length
              }),
              children: [(0, lz.jsx)("span", {
                className: "Baf2TermPicked",
                children: Fp ? (0, lz.jsxs)(lz.Fragment, {
                  children: [null !== Xp && mp > 0 ? Rp(Xp) : zp("buildAFactory2Game:terminalVisiting"), (0, lz.jsx)("small", {
                    children: zp("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== Xp ? (0, lz.jsxs)(lz.Fragment, {
                  children: [Rp(Xp), (0, lz.jsx)("small", {
                    children: zp("buildAFactory2Game:terminalStored", {
                      amount: mp.toLocaleString()
                    })
                  })]
                }) : zp(Ap ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Fp && wp.map((pp => {
                let [gp, Zp] = pp;
                const zp = "fill" === gp ? aO.m : aO.d;
                return (0, lz.jsx)(zp, {
                  className: "Baf2TermTake",
                  disabled: !Gp(gp),
                  onClick: () => {
                    (pp => {
                      Gp(pp) && Tp(null === Xp ? op.putAll() : Ap ? op.put(pp, Xp) : op.take(pp, Xp))
                    })(gp)
                  },
                  children: Zp
                }, gp)
              }))]
            })]
          })]
        })
      })
    }

    function yl(pp) {
      let {
        kind: op,
        icon: gp,
        label: Zp,
        number: Tp,
        preview: zp,
        note: Op,
        tone: Dp = null,
        share: ap,
        onExplain: Bp
      } = pp;
      return (0, lz.jsxs)("button", {
        type: "button",
        className: bT()("NxLane", op, {
          Warn: "warn" === Dp,
          Danger: "danger" === Dp
        }),
        onClick: Bp,
        children: [(0, lz.jsxs)("span", {
          className: "NxLaneHead",
          children: [gp, (0, lz.jsx)("span", {
            className: "NxLaneLabel",
            children: Zp
          })]
        }), (0, lz.jsxs)("span", {
          className: "NxLaneNum",
          children: [Tp, zp && (0, lz.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", zp]
          })]
        }), (0, lz.jsx)("span", {
          className: "NxLaneNote",
          children: Op
        }), void 0 !== ap && (0, lz.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, ap)) + "%"
          }
        })]
      })
    }

    function sl(pp) {
      let {
        kind: op,
        step: gp,
        short: Zp,
        planned: Tp
      } = pp;
      return (0, lz.jsx)("i", {
        className: bT()("NxPipe", op, `Step${gp}`, {
          Short: Zp,
          Planned: Tp
        }),
        "aria-hidden": "true"
      })
    }

    function Jl(pp) {
      let {
        max: op,
        bands: gp,
        ticks: Zp,
        now: Tp,
        settle: zp,
        settleTone: Op,
        onExplain: Dp
      } = pp;
      const ap = pp => Math.max(0, Math.min(op, pp)) / op * 100 + "%";
      let Bp = 0;
      return (0, lz.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Dp,
        children: [(0, lz.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [gp.map((pp => {
            const op = {
              bottom: ap(Bp),
              height: `calc(${ap(pp.upTo)} - ${ap(Bp)})`
            };
            return Bp = pp.upTo, (0, lz.jsx)("i", {
              className: bT()("NxGaugeBand", pp.kind),
              style: op
            }, pp.kind)
          })), null !== Tp && (0, lz.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: ap(Tp)
            }
          }), void 0 !== zp && null !== zp && (0, lz.jsx)("i", {
            className: bT()("NxGaugeSettle", {
              Bad: "bad" === Op
            }),
            style: {
              bottom: ap(zp)
            }
          })]
        }), (0, lz.jsx)("span", {
          className: "NxGaugeTicks",
          children: Zp.map((pp => (0, lz.jsx)("small", {
            style: {
              bottom: ap(pp)
            },
            children: pp
          }, pp)))
        })]
      })
    }

    function Ll(pp) {
      const [op, gp] = (0, Zp.useState)(null), [Tp, zp] = (0, Zp.useState)((() => {
        try {
          return null === window.localStorage.getItem(pp)
        } catch {
          return !1
        }
      })), Op = (0, Zp.useRef)(null);
      (0, Zp.useEffect)((() => () => {
        null !== Op.current && clearTimeout(Op.current)
      }), []);
      const Dp = (0, Zp.useCallback)((op => {
          gp(op), zp(!1);
          try {
            window.localStorage.setItem(pp, "1")
          } catch {}
          null !== Op.current && clearTimeout(Op.current), Op.current = setTimeout((() => {
            Op.current = null, gp(null)
          }), 5e3)
        }), [pp]),
        ap = (0, Zp.useCallback)(((op, gp) => {
          const Zp = `${pp}:${op}`;
          try {
            if (null !== window.localStorage.getItem(Zp)) return;
            window.localStorage.setItem(Zp, "1")
          } catch {
            return
          }
          Dp(gp)
        }), [Dp, pp]);
      return {
        explained: op,
        hinting: Tp,
        explain: Dp,
        explainOnce: ap
      }
    }

    function kl(pp) {
      let {
        text: op,
        tone: gp,
        explained: Zp
      } = pp;
      return (0, lz.jsxs)("p", {
        className: bT()("NxStatus", null === Zp ? gp : "Explain"),
        "aria-live": "polite",
        children: [null !== Zp && (0, lz.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== Zp && void 0 !== Zp ? Zp : op]
      })
    }
    const Ml = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function nl(pp, op) {
      const gp = Number(pp[op]);
      return 1 === gp || 2 === gp || 3 === gp ? gp : 0
    }

    function Xl(pp) {
      return !!Za("reactor", pp.baf2RxNeed) || void 0 !== pp.baf2RxLayout && pp.baf2RxNeed.some((pp => {
        let [op, gp] = pp;
        return gp > 0 && Ml.includes(op)
      }))
    }
    const ml = "buildAFactory2Game:";

    function Wl(pp) {
      let {
        status: op,
        store: gp,
        busy: Zp
      } = pp;
      const {
        t: Tp
      } = (0, iT.D)();
      return function(pp) {
        return 0 !== (pp.baf2RxFlags & Wp) && (!pp.baf2RxFormed || void 0 !== pp.baf2RxLayout)
      }(op) ? (0, lz.jsx)(aO.m, {
        disabled: !Xl(op) || Zp,
        onClick: () => {
          gp.tap("fill", (() => {
            gp.send("fill")
          }))
        },
        children: Tp(void 0 !== op.baf2RxLayout ? `${ml}rxFillLayout` : `${ml}rxFill`)
      }) : null
    }

    function cl(pp) {
      let {
        status: op,
        store: gp,
        readOnly: Tp,
        bare: zp = !1
      } = pp;
      const {
        t: Op
      } = (0, iT.D)(), Dp = op.baf2RxLayout, [ap, Bp, Ip] = op.baf2RxDims, lp = (0, Zp.useMemo)((() => {
        if (void 0 === Dp) return 0;
        const pp = Uint8Array.from(Dp, ((pp, op) => nl(Dp, op)));
        return XD([ap - 2, Bp - 2, Ip - 2], pp).max
      }), [Dp, ap, Bp, Ip]);
      return void 0 === Dp ? null : (0, lz.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!zp && (0, lz.jsx)("span", {
          className: "Baf2RxHint",
          children: Op(`${ml}rxLayoutLine`, {
            amount: Ia(lp)
          })
        }), !Tp && (0, lz.jsx)(aO.d, {
          onClick: () => {
            gp.send("layout", 0)
          },
          children: Op(`${ml}rxLayoutHide`)
        })]
      })
    }
    const Gl = "buildAFactory2Game:",
      wl = {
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

    function Pl(pp) {
      let {
        id: op,
        title: gp,
        body: Zp,
        bodyParams: Tp,
        yes: zp,
        cancel: Op,
        confirm: Dp
      } = pp;
      const {
        t: ap
      } = (0, iT.D)();
      return (0, lz.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": op,
        children: [(0, lz.jsx)("h3", {
          id: op,
          children: ap(gp)
        }), (0, lz.jsx)("p", {
          children: ap(Zp, Tp)
        }), (0, lz.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, lz.jsx)(aO.f, {
            onClick: Op,
            children: ap(`${Gl}rxCancel`)
          }), (0, lz.jsx)(aO.T, {
            onClick: Dp,
            children: ap(zp)
          })]
        })]
      })
    }

    function Hl(pp) {
      const [op, gp] = (0, Zp.useState)((() => pp.get()));
      return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
        gp(pp.get())
      })))), [pp]), op
    }

    function ul(pp) {
      let {
        kind: op,
        cap: gp,
        busy: Tp = !1,
        whyNot: zp = null,
        apart: Op
      } = pp;
      const {
        t: Dp
      } = (0, iT.D)(), [ap, Bp] = (0, Zp.useState)(!1), Ip = null !== zp, lp = (0, Zp.useRef)(null);
      if ((0, Zp.useEffect)((() => {
          Ip && Bp(!1)
        }), [Ip]), (0, Zp.useLayoutEffect)((() => {
          var pp;
          const op = null === (pp = lp.current) || void 0 === pp ? void 0 : pp.firstElementChild;
          Ip ? null === op || void 0 === op || op.setAttribute("aria-disabled", "true") : Tp || null === op || void 0 === op || op.removeAttribute("aria-disabled")
        })), !ap || Ip) return (0, lz.jsx)("span", {
        ref: lp,
        className: "Baf2RxApartWrap",
        children: (0, lz.jsx)(aO.f, {
          disabled: Tp,
          className: bT()({
            Baf2RxNotYet: Ip
          }),
          onClick: () => {
            zp ? zp() : Bp(!0)
          },
          children: Dp(`${Gl}rxApart`)
        })
      });
      const bp = "battery" === op,
        jp = void 0 === gp ? `${Gl}batApartConfirmBodyPlan` : `${Gl}batApartConfirmBody`;
      return (0, lz.jsx)(Pl, {
        id: `baf2ApartTitle_${op}`,
        title: bp ? `${Gl}batApartConfirmTitle` : `${Gl}rxApartConfirmTitle`,
        body: bp ? jp : `${Gl}rxApartConfirmBody`,
        bodyParams: void 0 === gp ? void 0 : {
          cap: gp
        },
        yes: `${Gl}rxApart`,
        cancel: () => {
          Bp(!1)
        },
        confirm: () => {
          Bp(!1), Op()
        }
      })
    }

    function Yl(pp) {
      let {
        mood: op,
        big: gp
      } = pp;
      const Zp = wl[op],
        Tp = [];
      return Zp.rows.forEach(((pp, op) => {
        for (let gp = 0; gp < pp.length; gp++) "." !== pp[gp] && Tp.push((0, lz.jsx)("rect", {
          x: gp + 1,
          y: op + 1,
          width: 1,
          height: 1,
          fill: "w" === pp[gp] ? "#8fd3ff" : Zp.colour
        }, `${gp},${op}`))
      })), (0, lz.jsxs)("svg", {
        className: bT()("Baf2RxFace", {
          Big: gp,
          Alarm: "alarm" === op
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, lz.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, lz.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), Tp]
      })
    }

    function xl(pp) {
      return Oz(pp, "+").replace("+", "")
    }

    function Ql(pp) {
      let {
        kind: op,
        dims: gp,
        cap: Zp,
        disabled: Tp,
        compact: zp,
        resize: Op
      } = pp;
      const {
        t: Dp
      } = (0, iT.D)(), {
        min: ap,
        max: Bp
      } = Mg(op), Ip = Math.min(Zp, Bp), lp = [`${Gl}rxWide`, `${Gl}rxTall`, `${Gl}rxDeep`], bp = {
        w: String(gp[0]),
        h: String(gp[1]),
        d: String(gp[2]),
        blocks: String(Ba(op, gp))
      };
      return (0, lz.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, lz.jsx)("div", {
          className: "Baf2RxSteppers",
          children: gp.map(((pp, op) => {
            const zp = Zp => {
                const Tp = [gp[0], gp[1], gp[2]];
                Tp[op] = pp + Zp, Op(Tp)
              },
              bp = pp >= Ip;
            return (0, lz.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, lz.jsx)("button", {
                type: "button",
                "aria-label": Dp(`${Gl}rxSmaller`),
                disabled: Tp || pp <= ap,
                onClick: () => {
                  zp(-1)
                },
                children: "\u2212"
              }), (0, lz.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [pp, (0, lz.jsx)("small", {
                  children: Dp(lp[op])
                })]
              }), (0, lz.jsx)("button", {
                type: "button",
                "aria-label": Dp(`${Gl}rxBigger`),
                disabled: Tp || bp,
                onClick: () => {
                  zp(1)
                },
                children: bp && Zp < Bp ? "\ud83d\udd12" : "+"
              })]
            }, lp[op])
          }))
        }), !zp && (0, lz.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === op ? Dp(`${Gl}rxSizeLine`, {
            ...bp,
            water: String(aa(gp))
          }) : Dp(`${Gl}batSizeLine`, bp)
        })]
      })
    }

    function El(pp) {
      let {
        on: op,
        label: gp,
        disabled: Zp,
        locked: Tp,
        pending: zp,
        toggle: Op
      } = pp;
      return (0, lz.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": op,
        disabled: Zp,
        "aria-disabled": Tp || void 0,
        className: bT()("Baf2RxSwitch", {
          On: op,
          Locked: Tp,
          Pending: zp
        }),
        onClick: Op,
        children: [(0, lz.jsx)("span", {
          className: "Baf2RxKnob"
        }), gp]
      })
    }
    const hl = "buildAFactory2Game:",
      tl = .95;

    function el(pp, op) {
      return 0 !== (pp.baf2RxFlags & op)
    }

    function fl(pp) {
      return "cryo" === pp ? Oo.m : Oo.q
    }

    function Kl(pp) {
      var op, gp, Zp, Tp, zp, Op, Dp, ap, Bp;
      return pp.baf2RxCryo ? {
        El: "cryo",
        usePerS: null !== (Tp = pp.baf2RxCryoUse) && void 0 !== Tp ? Tp : 0,
        needPerS: null !== (zp = pp.baf2RxCryoNeed) && void 0 !== zp ? zp : 0,
        inPerS: null !== (Op = pp.baf2RxCryoIn) && void 0 !== Op ? Op : 0,
        stored: null !== (Dp = pp.baf2RxCryoStored) && void 0 !== Dp ? Dp : 0,
        makersShort: null !== (ap = pp.baf2RxMixersShort) && void 0 !== ap ? ap : 0,
        waterBeside: null !== (Bp = pp.baf2RxWaterUse) && void 0 !== Bp ? Bp : 0,
        pct: pp.baf2RxWater
      } : {
        El: "water",
        usePerS: null !== (op = pp.baf2RxWaterUse) && void 0 !== op ? op : 0,
        needPerS: null !== (gp = pp.baf2RxWaterNeed) && void 0 !== gp ? gp : 0,
        inPerS: pp.baf2RxWaterIn,
        stored: pp.baf2RxWaterStored,
        makersShort: null !== (Zp = pp.baf2RxCondensersShort) && void 0 !== Zp ? Zp : 0,
        waterBeside: 0,
        pct: pp.baf2RxWater
      }
    }

    function Nl(pp) {
      const op = "running" === pp.baf2RxState || "idle" === pp.baf2RxState;
      return pp.baf2RxFormed && pp.baf2RxTarget !== pp.baf2RxThrottle && op ? pb(pp, pp.baf2RxTarget) : null
    }

    function pb(pp, op) {
      const [gp, Zp, Tp, , , , zp, , Op] = pp.baf2RxStats, Dp = el(pp, Xp), ap = Kl(pp), Bp = ap.pct / 100, {
        gen: Ip,
        out: lp,
        load: bp
      } = function(pp, op, gp, Zp) {
        const Tp = gp ? yD : 1,
          zp = Math.min(pp.fuelHeat * Tp * Math.max(0, Math.min(1, op)), pp.size * Tp);
        return {
          gen: zp,
          out: zp,
          load: QD(zp, pp.cooling, Zp)
        }
      }({
        fuelHeat: gp,
        cooling: Zp,
        size: Tp
      }, op / 100, Dp, Bp), jp = hD(zp || nD(...pp.baf2RxDims)), qp = pp.baf2RxHeat, Cp = Math.abs(bp - qp), ip = function(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Oo.q;
        const zp = gp ? yD : 1,
          Op = Math.min(pp.fuelHeat * zp * op / 100, pp.size * zp),
          Dp = Op,
          ap = pp.fuelHeat * zp,
          Bp = pp.cooling * xD(Zp.pct / 100),
          Ip = ap > 0 && Bp < pp.size * zp ? Math.floor(100 * Bp / ap) : 100,
          lp = Op * Tp - Zp.inPerS;
        return {
          out: Dp,
          hotAbove: Ip >= 100 ? null : Math.max(0, Ip),
          waterSecs: Zp.pct >= 100 && lp > 1e-6 ? Math.max(0, Zp.stored) / lp : null
        }
      }({
        fuelHeat: gp,
        cooling: Zp,
        size: Tp
      }, op, Dp, {
        pct: ap.pct,
        inPerS: ap.inPerS,
        stored: ap.stored
      }, fl(ap.El));
      return {
        pct: op,
        out: lp,
        coolPerS: Ip * fl(ap.El),
        pelletsPerMin: Op > 0 ? lp / Op * 60 : 0,
        settle: bp,
        settleS: Cp > 2 ? jp * Math.log(Cp / 2) : 0,
        overheatS: bp > 100 && qp < 100 ? jp * Math.log((bp - qp) / (bp - 100)) : null,
        hotAbove: ip.hotAbove,
        coolantSecs: ip.waterSecs
      }
    }

    function ob(pp) {
      return pp.baf2RxThrottle <= 0 && "running" !== pp.baf2RxState ? 0 : pb(pp, pp.baf2RxTarget).pelletsPerMin / 60
    }

    function gb(pp, op) {
      if (pp <= 0 || op <= 0) return 0;
      const gp = pp / op;
      return gp < .25 ? 1 : gp < .5 ? 2 : gp < .8 ? 3 : 4
    }

    function Zb(pp, op) {
      const gp = {};
      for (const [Zp, Tp] of Object.entries(op.params)) gp[Zp] = "time" === Zp ? Bz(pp, Tp) : "amount" === Zp ? Ia(Tp) : String(Math.round(Tp));
      return pp(op.key, gp)
    }

    function Tb(pp, op) {
      return {
        key: `${hl}${pp}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: op
      }
    }

    function zb(pp) {
      var op;
      const gp = el(pp, Xp),
        Zp = "running" === pp.baf2RxState,
        Tp = KD(pp),
        zp = pp.baf2RxHeat;
      var Op;
      if (Zp && zp > FD) return {
        key: null !== (Op = Tp.fix) && void 0 !== Op ? Op : `${hl}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Dp = Zp ? pb(pp, pp.baf2RxTarget).coolantSecs : null,
        ap = "cryo" === Kl(pp).El;
      if (null !== Dp && Dp >= 1 && Dp <= 30) return Tb(ap ? "rxWarnCryo" : "rxWarnWater", "bad");
      const Bp = kD(nD(...pp.baf2RxDims)).waste,
        Ip = Zp ? Ta(pp, Bp, ob(pp)).fullInS : null;
      if (null !== Ip && Ip <= 120 && pp.baf2RxWaste >= .5 * Bp) return Tb("rxWarnWaste", "warn");
      if (null !== Dp && Dp >= 1) return Tb(ap ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Dp
      });
      const lp = "noWater" === pp.baf2RxState && zp > FD;
      if (pp.baf2RxDamage >= 1 && !lp) return Tb("rxDamagedHeals", "warn", {
        pct: pp.baf2RxDamage
      });
      if (pp.baf2RxCryoCut) return Tb("rxFix_cryoCut", "warn");
      const bp = Kl(pp);
      if ("noWater" === pp.baf2RxState && "cryo" === bp.El) return Tb("noWater" === pp.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const jp = Tp.fix === `${hl}rxFix_scramCool` || "idle" === pp.baf2RxState && pp.baf2RxTarget <= 0;
      if (jp && pp.baf2RxFuel <= 0) return Tb("rxFix_noFuel", "warn");
      if (jp && pp.baf2RxWaterIn <= 0 && (null !== (op = pp.baf2RxCryoIn) && void 0 !== op ? op : 0) <= 0) return Tb("rxFix_noWater", "warn");
      const qp = Tp.fix === `${hl}rxFix_scramCool` ? pa(pp) : null;
      if (null !== qp) return {
        key: qp.key,
        params: {
          amount: qp.amount
        },
        tone: "info"
      };
      if ("running" !== pp.baf2RxState && "idle" !== pp.baf2RxState && null !== Tp.fix) return {
        key: Tp.fix,
        params: {},
        tone: "scram" === pp.baf2RxState ? "info" : lp ? "bad" : "warn"
      };
      var Cp;
      if ("idle" === pp.baf2RxState && pp.baf2RxTarget <= 0) return {
        key: null !== (Cp = Tp.fix) && void 0 !== Cp ? Cp : `${hl}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const ip = pp.baf2RxCryoStarved;
      if ("cryo" === bp.El && ip && bp.needPerS > 0 && bp.usePerS < tl * bp.needPerS) return Tb("noWater" === ip ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const Up = "cryo" === bp.El,
        rp = bp.needPerS > 0 && bp.usePerS < tl * bp.needPerS;
      if (Up ? rp || bp.makersShort > 0 && bp.pct < 100 : bp.pct < 100) {
        const op = Up && rp ? Math.floor(100 * bp.usePerS / bp.needPerS) : Math.min(100, bp.pct);
        if (bp.makersShort > 0) {
          return Tb(`${Up?"rxCryoShortLine":"rxWaterShortLine"}${1===bp.makersShort?"One":""}${!Up&&pp.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: op,
            count: bp.makersShort
          })
        }
        return Tb(Up ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: op
        })
      }
      const dp = function(pp) {
        const [op, gp, Zp] = pp.baf2RxStats, Tp = Kl(pp), zp = ED({
          fuelHeat: op,
          cooling: gp,
          size: Zp
        }, "cryo" === Tp.El ? Oo.d : 1, !0);
        return Math.max(0, zp * fl(Tp.El) - Tp.inPerS)
      }(pp);
      if (gp && dp > 0) return Tb("cryo" === bp.El ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(dp)
      });
      if (zp >= uD) return Tb("rxHotLine", "warn");
      const Vp = pb(pp, pp.baf2RxTarget);
      var vp;
      if (null !== Vp.overheatS) return Tb("rxWillOverheat", "bad", {
        pct: pp.baf2RxTarget,
        time: Vp.overheatS,
        safe: null !== (vp = Vp.hotAbove) && void 0 !== vp ? vp : 100
      });
      if (Math.abs(Vp.settle - zp) >= 3) return Tb("rxSettling", "info", {
        pct: pp.baf2RxTarget,
        heat: Math.round(Vp.settle),
        time: Vp.settleS
      });
      const Sp = pa(pp);
      if (null !== Sp) return {
        key: Sp.key,
        params: {
          amount: Sp.amount
        },
        tone: "info"
      };
      const Rp = function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== op && ("running" !== op || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === pp.rods ? `${tD}rxLimitNoRods` : `${tD}rxLimit_${HD(pp)}`
      }({
        rods: pp.baf2RxStats[3],
        ...ND(pp)
      }, pp.baf2RxState, pp.baf2RxOut >= tl * pp.baf2RxMaxNow, !1);
      if (Rp === `${hl}rxLimit_size`) {
        const [op, , gp, Zp] = pp.baf2RxStats, Tp = Zp > 0 && op > 0 ? Math.ceil(gp / (op / Zp) - 1e-9) : Zp, zp = pp.baf2RxDims.every((pp => pp >= Mg("reactor").max));
        if (Tp < Zp) return Tb(zp ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: Tp,
          have: Zp
        });
        if (zp) return Tb("rxLimit_sizeMax", "info")
      }
      return null !== Rp ? {
        key: Rp,
        params: {},
        tone: "info"
      } : Tb("rxSteady", "ok", {
        pct: pp.baf2RxTarget
      })
    }

    function Ob(pp) {
      var op;
      if (pp.melted) return Tb("rxMeltedBody", "bad");
      if (-1 === pp.bad) return Tb("rxFix_noRoom", "warn");
      if (pp.bad > 0) return Tb(1 === pp.bad ? "rxBadOne" : "rxBad", "warn", {
        count: pp.bad
      });
      if (pp.left > 0) {
        const op = 1 === pp.left ? "One" : "";
        return Tb(pp.canFill ? `rxPlanLeft${op}` : `rxPlanLeftNoFill${op}`, "info", {
          count: pp.left
        })
      }
      if (0 === pp.rods) return Tb("rxLimitNoRods", "warn");
      const gp = null !== (op = pp.idle) && void 0 !== op ? op : 0;
      return gp > 0 ? Tb(1 === gp ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: gp
      }) : Tb("rxPlanReady", "ok")
    }

    function Db(pp) {
      return Math.floor(Math.max(0, pp[1] - 1) / 2)
    }

    function ab(pp) {
      if (pp >= WD && pp < cD) {
        const op = pp - WD;
        return {
          key: 0 === op ? `${hl}rxWhy_rodAlone` : 1 === op ? `${hl}rxWhy_rodOne` : `${hl}rxWhy_rod`,
          params: {
            count: String(op),
            heat: String(iD * (1 + UD * op))
          }
        }
      }
      return pp === cD ? {
        key: `${hl}rxWhy_channel`,
        params: {
          amount: String(dD)
        }
      } : pp === GD ? {
        key: `${hl}rxWhy_deadChannel`,
        params: {}
      } : pp === wD ? {
        key: `${hl}rxWhy_graphite`,
        params: {}
      } : {
        key: `${hl}rxWhy_core`,
        params: {}
      }
    }
    const Bb = "buildAFactory2Game:";

    function Ib(pp, op) {
      return 0 !== (pp.baf2RxFlags & op)
    }

    function lb(pp) {
      let {
        status: op,
        pending: gp,
        store: Zp,
        explain: Tp
      } = pp;
      const {
        t: zp
      } = (0, iT.D)(), Op = Ib(op, np), Dp = op.baf2RxTarget, ap = op.baf2RxThrottle, Bp = function(pp) {
        return {
          press: () => {
            pp.throttlePress()
          },
          drag: op => {
            pp.throttleDrag(op)
          },
          release: () => {
            pp.throttleRelease()
          }
        }
      }(Zp), Ip = null === (lp = pb(op, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, lp - 10),
        red: lp
      };
      var lp;
      return (0, lz.jsxs)("div", {
        className: bT()("Baf2RxThrottle", {
          Off: Op
        }),
        onClick: () => {
          Op && Tp(`${Bb}rxWhy_startFirst`)
        },
        children: [(0, lz.jsx)("span", {
          className: "HideNarrow",
          children: zp(`${Bb}rxThrottle`)
        }), (0, lz.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, lz.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Dp,
            disabled: Op,
            style: Op ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": zp(`${Bb}rxThrottle`),
            onPointerDown: () => {
              Bp.press();
              const pp = () => {
                window.removeEventListener("pointerup", pp), window.removeEventListener("pointercancel", pp), Bp.release()
              };
              window.addEventListener("pointerup", pp), window.addEventListener("pointercancel", pp)
            },
            onKeyUp: Bp.release,
            onChange: pp => {
              Bp.drag(Number(pp.target.value))
            }
          }), (0, lz.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Ip.amber}%, #ffb020 ${Ip.amber}% ${Ip.red}%, #ff3b30 ${Ip.red}%)`
            },
            "aria-hidden": "true"
          }), (0, lz.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${ap}% + ${8*(1-ap/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, lz.jsxs)("b", {
          children: [`${Dp}%`, (0, lz.jsx)("i", {
            className: bT()("Baf2RxPendingDot", {
              On: gp
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function bb(pp) {
      let {
        status: op
      } = pp;
      const {
        t: gp
      } = (0, iT.D)(), Zp = pb(op, op.baf2RxTarget), Tp = Kl(op).El, zp = gp("cryo" === Tp ? `${Bb}rxRateCryo` : `${Bb}rxRateWater`, {
        rate: xl(Zp.coolPerS)
      }), Op = gp(`${Bb}rxChain`, {
        pct: String(op.baf2RxTarget),
        out: Ia(Zp.out),
        heat: String(Math.round(Zp.settle)),
        coolant: zp
      }), Dp = null !== Zp.coolantSecs ? Zp.coolantSecs >= 1 ? gp("cryo" === Tp ? `${Bb}rxThrottleCryoOut` : `${Bb}rxThrottleWaterOut`, {
        time: Bz(gp, Zp.coolantSecs)
      }) : gp("cryo" === Tp ? `${Bb}rxThrottleCryoDry` : `${Bb}rxThrottleWaterDry`) : null;
      return (0, lz.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Op, null !== Dp ? (0, lz.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Dp]
        }) : (0, lz.jsxs)("span", {
          children: [" \xb7 ", gp(`${Bb}rxChainPellets`, {
            amount: la(Zp.pelletsPerMin)
          })]
        })]
      })
    }

    function jb(pp) {
      let {
        view: op,
        store: gp,
        explain: Tp,
        explainOnce: zp
      } = pp;
      const {
        t: Op
      } = (0, iT.D)(), {
        status: Dp
      } = op, [ap, Bp] = (0, Zp.useState)(!1), Ip = Ib(Dp, np), bp = Ib(Dp, Xp), jp = !Ib(Dp, cp), qp = Dp.baf2RxHeat > 100;
      return (0, lz.jsxs)(lz.Fragment, {
        children: [(0, lz.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, lz.jsx)(lb, {
            status: Dp,
            pending: op.throttlePending,
            store: gp,
            explain: Tp
          }), (0, lz.jsx)(El, {
            on: bp,
            label: bp ? Op(`${Bb}rxOdLeft`, {
              time: Bz(Op, Dp.baf2RxOdLeft)
            }) : Op(`${Bb}rxOverdrive`),
            locked: jp,
            pending: 0 !== (op.pendingFlags & Xp),
            toggle: () => {
              jp ? Tp(`${Bb}rxOverdriveTier`, {
                amount: String(lp(13))
              }) : bp ? gp.setFlag(Xp, !1) : op.odConfirmed ? gp.setFlag(Xp, !0) : Bp(!0)
            }
          }), Ip || op.startGuard ? (0, lz.jsx)(aO.s, {
            disabled: op.busy.has("start") || op.startGuard,
            onClick: () => {
              gp.tap("start", (() => {
                gp.setFlag(np, !1)
              }))
            },
            children: Op(op.startGuard ? `${Bb}rxStarting` : `${Bb}rxStart`)
          }) : (0, lz.jsx)("span", {
            className: bT()("Baf2RxScram", {
              Pulse: qp
            }),
            children: (0, lz.jsx)(aO.T, {
              onClick: () => {
                gp.shutDown()
              },
              children: Op(`${Bb}rxScram`)
            })
          })]
        }), (0, lz.jsx)(bb, {
          status: Dp
        }), ap && (0, lz.jsx)(Pl, {
          id: "baf2RxOdTitle",
          title: `${Bb}rxOdConfirmTitle`,
          body: `${Bb}rxOdConfirmBody`,
          yes: `${Bb}rxOdConfirm`,
          cancel: () => {
            Bp(!1)
          },
          confirm: () => {
            Bp(!1), gp.tap("odConfirm", (() => {
              gp.confirmOverdrive(), gp.setFlag(Xp, !0)
            })), zp(`${Bb}rxWhy_overdrive`)
          }
        })]
      })
    }

    function qb(pp) {
      let {
        view: op,
        store: gp,
        keepSize: Zp
      } = pp;
      const {
        t: Tp
      } = (0, iT.D)(), {
        status: zp
      } = op;
      return (0, lz.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, lz.jsx)(Ql, {
          kind: "reactor",
          dims: op.dims,
          cap: zp.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: pp => {
            gp.resize(pp)
          }
        }), Zp ? (0, lz.jsx)(aO.f, {
          onClick: Zp,
          children: Tp(`${Bb}rxKeepSize`)
        }) : (0, lz.jsxs)(lz.Fragment, {
          children: [(0, lz.jsx)(El, {
            on: op.guide,
            label: Tp(`${Bb}rxGuide`),
            toggle: () => {
              gp.toggleGuide()
            }
          }), Ib(zp, wp) && (0, lz.jsx)(El, {
            on: op.starter,
            label: Tp(`${Bb}rxStarter`),
            toggle: () => {
              gp.toggleStarter()
            }
          }), (0, lz.jsx)(Wl, {
            status: zp,
            store: gp,
            busy: op.busy.has("fill")
          })]
        })]
      })
    }

    function Cb(pp) {
      let {
        need: op,
        kind: gp = "reactor",
        explain: Zp
      } = pp;
      const {
        t: Tp
      } = (0, iT.D)(), zp = op.length <= 3, Op = op.reduce(((pp, op) => {
        let [, gp] = op;
        return pp + gp
      }), 0);
      return (0, lz.jsxs)("div", {
        className: bT()("Baf2RxParts", {
          Compact: !zp
        }),
        onClick: () => {
          Zp("battery" === gp ? `${Bb}batWhy_store` : `${Bb}rxShellHint`)
        },
        children: [Op > 0 && (0, lz.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Op ? Tp(`${Bb}rxBlocksOne`) : Tp(`${Bb}rxBlocks`, {
            blocks: String(Op)
          })
        }), 0 === op.length ? (0, lz.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: Tp("battery" === gp ? `${Bb}batPartsDone` : `${Bb}rxShellDone`)
        }) : ga(op).map((pp => {
          let [op, gp, Zp] = pp;
          const Op = function(pp) {
            const op = Da[pp];
            if (void 0 === op) return null;
            const [gp, Zp, Tp] = za[op].colour.map((pp => Math.round(255 * pp)));
            return `rgb(${gp}, ${Zp}, ${Tp})`
          }(op);
          return (0, lz.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, QT.f)(Tp, op),
            children: [(0, lz.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Op ? {
                visibility: "hidden"
              } : {
                background: Op
              },
              title: Tp(`${Bb}rxShopGhost`)
            }), (0, lz.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, lz.jsx)(rT.b, {
                itemName: op,
                amount: 0
              })
            }), (0, lz.jsx)("span", {
              className: "Baf2RxChipName",
              children: zp ? `${gp} ${Dp=(0,QT.f)(Tp,op),Dp.replace(/^(Reactor|Battery) (?=\S)/,"")}` : gp
            }), Zp >= gp ? (0, lz.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, lz.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: zp ? Tp(`${Bb}rxShopShort`, {
                count: String(gp - Zp)
              }) : "\u2212" + (gp - Zp)
            })]
          }, op);
          var Dp
        }))]
      })
    }
    const ib = "buildAFactory2Game:";

    function Ub(pp) {
      var op, gp, Tp, zp, Op, Dp, ap;
      let {
        store: Bp,
        close: Ip
      } = pp;
      const {
        t: lp
      } = (0, iT.D)(), bp = VO(), jp = Hl(Bp), {
        explained: qp,
        explain: Cp
      } = Ll("baf2RxExplained"), ip = (0, Zp.useCallback)(((pp, op) => {
        Cp(lp(pp, op))
      }), [Cp, lp]), Up = null === jp || void 0 === jp ? void 0 : jp.status, rp = !0 === (null === Up || void 0 === Up ? void 0 : Up.baf2BatReadOnly), dp = pp => {
        Up && bp.send(kp, Mp(Up.baf2BatAt, pp))
      }, [Vp, vp, Sp] = null !== (op = null === jp || void 0 === jp ? void 0 : jp.dims) && void 0 !== op ? op : [0, 0, 0], Rp = Ia(null !== (gp = null === jp || void 0 === jp ? void 0 : jp.capacity) && void 0 !== gp ? gp : 0), Fp = !0 === (null === Up || void 0 === Up ? void 0 : Up.baf2BatFormed), Ap = null !== (Tp = null === Up || void 0 === Up ? void 0 : Up.baf2BatStored) && void 0 !== Tp ? Tp : 0, yp = Math.max(1, null !== (zp = null === Up || void 0 === Up ? void 0 : Up.baf2BatIslandCap) && void 0 !== zp ? zp : 1), sp = Math.min(100, 100 * Ap / yp), Jp = null === Up || void 0 === Up ? void 0 : Up.baf2BatNetPerS, Lp = function(pp, op, gp) {
        return gp > 0 && op >= gp ? "full" : void 0 !== pp && pp >= .05 ? "charging" : void 0 !== pp && pp <= -.05 && op > 0 ? "draining" : "steady"
      }(Jp, Ap, null !== (Op = null === Up || void 0 === Up ? void 0 : Up.baf2BatIslandCap) && void 0 !== Op ? Op : 0), np = null !== (Dp = null === Up || void 0 === Up ? void 0 : Up.baf2BatMadePerS) && void 0 !== Dp ? Dp : 0, Xp = null !== (ap = null === Up || void 0 === Up ? void 0 : Up.baf2BatUsedPerS) && void 0 !== ap ? ap : 0;
      let mp, Wp = {},
        cp = "info";
      if (Up)
        if (Fp) "charging" === Lp ? (mp = `${ib}batLine_charging`, Wp = {
          time: Bz(lp, (yp - Ap) / Math.max(.05, null !== Jp && void 0 !== Jp ? Jp : 0))
        }, cp = "ok") : "draining" === Lp ? (mp = `${ib}batLine_draining`, Wp = {
          time: Bz(lp, Ap / Math.max(.05, -(null !== Jp && void 0 !== Jp ? Jp : 0)))
        }, cp = "warn") : mp = "full" === Lp ? `${ib}batLine_full` : Ap <= 0 && Xp > 0 ? `${ib}batLine_empty` : `${ib}batLine_steady`;
        else {
          var Gp;
          const pp = Ob({
            left: Up.baf2BatNeed.reduce(((pp, op) => {
              let [, gp] = op;
              return pp + gp
            }), 0),
            bad: Up.baf2BatBad,
            rods: 1,
            canFill: !0 === Up.baf2BatCanFill,
            melted: !1
          });
          mp = pp.key, Wp = {
            count: String(null !== (Gp = pp.params.count) && void 0 !== Gp ? Gp : 0)
          }, cp = pp.tone
        }
      else mp = `${ib}batLine_steady`;
      const wp = Math.max(np, Xp, 1);
      return (0, lz.jsx)(DO.c, {
        close: Ip,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, lz.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, lz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, lz.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, lz.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, lz.jsx)(rT.b, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, lz.jsxs)("div", {
                children: [(0, lz.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: lp(`${ib}batTitle`)
                }), Up && (0, lz.jsxs)("p", {
                  className: bT()("Baf2RxSubtitle", {
                    good: Fp && "charging" === Lp,
                    warn: Fp && "draining" === Lp
                  }),
                  children: [Vp, "\xd7", vp, "\xd7", Sp, " \xb7 ", lp(Fp ? `${ib}batState_${Lp}` : `${ib}rxSubPlanShort`)]
                })]
              })]
            }), (0, lz.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Up && !rp && (0, lz.jsx)(ul, {
                kind: "battery",
                cap: Fp ? Rp : void 0,
                busy: null === jp || void 0 === jp ? void 0 : jp.busy.has("apart"),
                apart: () => {
                  Bp.tap("apart", (() => {
                    dp("apart")
                  }))
                }
              }), (0, lz.jsx)(aO.i, {
                onClick: Ip
              })]
            })]
          }), jp && Up && (0, lz.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, lz.jsxs)("div", {
              className: bT()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Fp
              }),
              children: [(0, lz.jsx)(yl, {
                kind: "Power",
                label: lp(`${ib}batMade`),
                number: Fp ? `\u26a1 ${Ia(np)}/s` : "\u2014",
                note: lp(`${ib}batMadeNote`),
                share: Fp ? np / wp : void 0,
                onExplain: () => {
                  ip(`${ib}batWhy_made`)
                }
              }), (0, lz.jsx)(sl, {
                kind: "Power",
                step: Fp ? gb(np, wp) : 0,
                planned: !Fp
              }), (0, lz.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  ip(`${ib}batWhy_store`)
                },
                children: [(0, lz.jsx)(Jl, {
                  max: 100,
                  bands: [{
                    upTo: Fp ? sp : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, lz.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, lz.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Fp ? lp(`${ib}batStoredOf`, {
                      amount: Ia(Ap),
                      cap: Ia(Up.baf2BatIslandCap)
                    }) : lp(`${ib}batWillHold`, {
                      cap: Rp
                    })
                  }), (0, lz.jsx)("span", {
                    children: lp(`${ib}batAdds`, {
                      cap: Rp
                    })
                  }), Fp && (0, lz.jsx)("small", {
                    children: lp(`${ib}batBreakNote`, {
                      cap: Rp
                    })
                  })]
                })]
              }), (0, lz.jsx)(sl, {
                kind: "Power",
                step: Fp ? gb(Xp, wp) : 0,
                planned: !Fp
              }), (0, lz.jsx)(yl, {
                kind: "Power",
                label: lp(`${ib}batUsed`),
                number: Fp ? `\u26a1 ${Ia(Xp)}/s` : "\u2014",
                note: lp(`${ib}batUsedNote`),
                share: Fp ? Xp / wp : void 0,
                onExplain: () => {
                  ip(`${ib}batWhy_used`)
                }
              })]
            }), (0, lz.jsx)(kl, {
              text: lp(mp, Wp),
              tone: cp,
              explained: qp
            }), rp ? (0, lz.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: lp(`${ib}rxNotYours`)
            }) : !Fp && (0, lz.jsxs)(lz.Fragment, {
              children: [(0, lz.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, lz.jsx)(Ql, {
                  kind: "battery",
                  dims: jp.dims,
                  cap: Up.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: pp => {
                    Bp.resize(pp)
                  }
                }), (0, lz.jsx)(El, {
                  on: jp.guide,
                  label: lp(`${ib}rxGuide`),
                  toggle: () => {
                    Bp.toggleGuide()
                  }
                }), Up.baf2BatCanFill && (0, lz.jsx)(aO.m, {
                  disabled: !Za("battery", Up.baf2BatNeed) || jp.busy.has("fill"),
                  onClick: () => {
                    Bp.tap("fill", (() => {
                      dp("fill")
                    }))
                  },
                  children: lp(`${ib}rxFill`)
                })]
              }), (0, lz.jsx)(Cb, {
                need: Up.baf2BatNeed,
                kind: "battery",
                explain: ip
              })]
            })]
          })]
        })
      })
    }
    const rb = "buildAFactory2Game:",
      db = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Vb(pp, op) {
      return pp === mD ? null : op ? "#4a4440" : pp < cD ? db[pp - WD] : pp === cD ? "#3fd0f0" : pp === GD ? "#2c3e4c" : "#55585e"
    }

    function vb(pp) {
      let {
        inner: op,
        looks: gp,
        layer: Zp,
        setLayer: Tp,
        glow: zp,
        melted: Op,
        explain: Dp
      } = pp;
      const {
        t: ap
      } = (0, iT.D)(), [Bp, Ip, lp] = op, bp = Math.max(0, Math.min(Ip - 1, Zp)), jp = [];
      for (let Cp = 0; Cp < lp; Cp++)
        for (let pp = 0; pp < Bp; pp++) {
          var qp;
          const op = null !== (qp = gp[(bp * lp + Cp) * Bp + pp]) && void 0 !== qp ? qp : mD,
            Zp = Vb(op, Op),
            Tp = op >= WD && op < cD;
          jp.push(null === Zp ? (0, lz.jsx)("circle", {
            cx: pp + .5,
            cy: Cp + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${pp},${Cp}`) : (0, lz.jsx)("rect", {
            x: pp + .06,
            y: Cp + .06,
            width: .88,
            height: .88,
            fill: Zp,
            opacity: Tp && !Op ? .5 + .5 * zp : 1,
            onClick: pp => {
              pp.stopPropagation();
              const gp = ab(op);
              Dp(gp.key, gp.params)
            }
          }, `${pp},${Cp}`))
        }
      return (0, lz.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, lz.jsx)("svg", {
          className: bT()("Baf2RxMapGrid", {
            Melted: Op
          }),
          viewBox: `0 0 ${Math.max(1,Bp)} ${Math.max(1,lp)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": ap(`${rb}rxWhy_core`),
          onClick: () => {
            Dp(`${rb}rxWhy_core`, {})
          },
          children: jp
        }), Ip > 1 && (0, lz.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, lz.jsx)("button", {
            type: "button",
            "aria-label": ap(`${rb}rxLayerDown`),
            disabled: bp <= 0,
            onClick: () => {
              Tp(bp - 1)
            },
            children: "\u25bc"
          }), (0, lz.jsxs)("span", {
            children: [(0, lz.jsx)("span", {
              className: "HideNarrow",
              children: ap(`${rb}rxLayer`, {
                n: String(bp + 1),
                of: String(Ip)
              })
            }), (0, lz.jsx)("span", {
              className: "ShowNarrow",
              children: ap(`${rb}rxLayerShort`, {
                n: String(bp + 1),
                of: String(Ip)
              })
            })]
          }), (0, lz.jsx)("button", {
            type: "button",
            "aria-label": ap(`${rb}rxLayerUp`),
            disabled: bp >= Ip - 1,
            onClick: () => {
              Tp(bp + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Sb = "buildAFactory2Game:",
      Rb = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: AD,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: fD,
        kind: "red"
      }],
      Fb = [50, AD, 100];

    function Ab(pp) {
      let {
        stats: op,
        t: gp,
        explain: Zp
      } = pp;
      const Tp = HD(op),
        zp = Math.max(1, op.fuelHeat, op.cooling, op.size),
        Op = [
          ["fuel", `${Sb}rxBarRods`, op.fuelHeat],
          ["cooling", `${Sb}rxBarCooling`, op.cooling],
          ["size", `${Sb}rxBarSize`, op.size]
        ];
      return (0, lz.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          Zp(`${Sb}rxWhy_bars`)
        },
        children: [(0, lz.jsx)("span", {
          className: "Baf2RxMostLine",
          children: gp(`${Sb}rxMost`, {
            amount: Ia(Math.min(op.fuelHeat, op.cooling, op.size))
          })
        }), (0, lz.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Op.map((pp => {
            let [op, Zp, Op] = pp;
            return (0, lz.jsxs)("span", {
              className: bT()("Baf2RxMostBar", op, {
                Low: op === Tp
              }),
              children: [(0, lz.jsx)("small", {
                children: gp(Zp)
              }), (0, lz.jsx)("i", {
                children: (0, lz.jsx)("b", {
                  style: {
                    width: 100 * Op / zp + "%"
                  }
                })
              })]
            }, op)
          }))
        })]
      })
    }

    function yb(pp) {
      var op;
      let {
        view: gp,
        heat: Tp,
        settle: zp,
        settleLine: Op,
        settleBad: Dp,
        explain: ap
      } = pp;
      const {
        t: Bp
      } = (0, iT.D)(), {
        status: Ip
      } = gp, lp = Ip.baf2RxAt.join(","), [bp, jp] = (0, Zp.useState)((() => Db(gp.inner)));
      (0, Zp.useEffect)((() => {
        jp(Db(gp.inner))
      }), [lp, gp.inner[1]]);
      const qp = null !== (op = gp.plan) && void 0 !== op ? op : ND(Ip),
        Cp = gp.plan ? gp.plan.powerPerUnit : Ip.baf2RxStats[8],
        ip = null === Tp ? null : "alarm" === (Up = eD(Ip)) ? "red" : "hot" === Up ? "hot" : "warm" === Up ? "warm" : "cold";
      var Up;
      const rp = !Ip.baf2RxFormed && function(pp, op) {
          return 0 !== (pp.baf2RxFlags & op)
        }(Ip, mp),
        dp = Ip.baf2RxDamage,
        Vp = Ip.baf2RxDamageTrend;
      return (0, lz.jsxs)("div", {
        className: bT()("Baf2RxCore", null !== ip && void 0 !== ip ? ip : "plan"),
        children: [(0, lz.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, lz.jsx)(vb, {
            inner: gp.inner,
            looks: gp.looks,
            layer: bp,
            setLayer: jp,
            glow: Ip.baf2RxFormed ? Ip.baf2RxThrottle / 100 : 1,
            melted: rp,
            explain: ap
          }), (0, lz.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              ap(`${Sb}rxWhy_heat`)
            },
            children: [null !== Tp ? (0, lz.jsxs)(lz.Fragment, {
              children: [(0, lz.jsx)("b", {
                children: Bp(`${Sb}rxHeatPct`, {
                  pct: String(Tp)
                })
              }), (0, lz.jsx)("span", {
                className: bT()("Baf2RxBand", ip),
                children: Bp(`${Sb}rxBand_${ip}`)
              })]
            }) : (0, lz.jsx)("b", {
              children: Bp(`${Sb}rxHeat`)
            }), null !== Op && (0, lz.jsx)("span", {
              className: bT()("Baf2RxSettle", {
                Bad: Dp
              }),
              children: Op
            }), dp >= 1 && (0, lz.jsxs)("span", {
              className: bT()("Baf2RxDamage", Vp),
              children: [Bp(`${Sb}rxDamageLine`, {
                pct: String(dp)
              }), " \xb7 ", Bp(`${Sb}rxDamage_${Vp}`), (0, lz.jsx)("i", {
                children: (0, lz.jsx)("b", {
                  style: {
                    width: `${Math.min(100,dp)}%`
                  }
                })
              })]
            })]
          }), (0, lz.jsx)(Jl, {
            max: fD,
            bands: Rb,
            ticks: Fb,
            now: Tp,
            settle: zp,
            settleTone: Dp ? "bad" : null,
            onExplain: () => {
              ap(`${Sb}rxWhy_heat`)
            }
          })]
        }), (0, lz.jsx)(Ab, {
          stats: qp,
          t: Bp,
          explain: ap
        }), Cp > 0 && (0, lz.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            ap(`${Sb}rxWhy_perPellet`)
          },
          children: Bp(`${Sb}rxPerPellet`, {
            amount: Ia(Cp)
          })
        })]
      })
    }

    function sb(pp, op) {
      var gp;
      if (!pp.baf2RxStore) return {
        note: op(`${Sb}rxUpTo`, {
          amount: Ia(pp.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [Zp, Tp] = pp.baf2RxStore, zp = Tp > 0 ? Zp / Tp : 0, Op = String(Math.floor(100 * zp)), Dp = null !== (gp = pp.baf2RxStoreNetPerS) && void 0 !== gp ? gp : 0, ap = function(pp) {
        var op, gp;
        const [Zp, Tp] = null !== (op = pp.baf2RxStore) && void 0 !== op ? op : [0, 0], zp = null !== (gp = pp.baf2RxStoreNetPerS) && void 0 !== gp ? gp : 0;
        return Tp > 0 && Zp >= Tp - 1 ? "running" === pp.baf2RxState ? `${hl}rxStoreFull` : `${hl}rxStoreFullOnly` : zp > .05 ? `${hl}rxStoreLine` : zp < -.05 ? "running" === pp.baf2RxState ? `${hl}rxStoreUsesMore` : `${hl}rxStoreDraining` : `${hl}rxStorePct`
      }(pp);
      return {
        note: op(ap, ap === `${Sb}rxStoreLine` ? {
          pct: Op,
          time: Bz(op, (Tp - Zp) / Dp)
        } : {
          pct: Op
        }),
        share: zp
      }
    }

    function Jb(pp) {
      let {
        view: op,
        explain: gp,
        preview: Zp
      } = pp;
      const {
        t: Tp
      } = (0, iT.D)(), {
        status: zp
      } = op, Op = kD(nD(...op.dims)), Dp = ob(zp), ap = Math.min(Math.round(zp.baf2RxFuel), Op.fuel), Bp = "running" === zp.baf2RxState, Ip = Bp ? gb(zp.baf2RxOut, zp.baf2RxMaxNow) : 0, lp = function(pp, op, gp) {
        const Zp = Kl(pp),
          Tp = "cryo" === Zp.El,
          zp = gp ? gp.coolantSecs : Zp.pct >= 100 && pp.baf2RxOut >= 1 ? pb(pp, pp.baf2RxThrottle).coolantSecs : null;
        let Op, Dp = !1;
        if (Zp.pct < 100) {
          const gp = 1 === Zp.makersShort,
            zp = !Tp && pp.baf2RxCryoOpen ? "OrCryo" : "";
          Op = Zp.makersShort > 0 ? op(Tp ? `${Sb}rxCryoAddMixer${gp?"":"s"}` : `${Sb}rxWaterAddCondenser${gp?"":"s"}${zp}`, {
            count: String(Zp.makersShort)
          }) : op(`${Sb}rxWaterNeeds`, {
            rate: xl(Zp.needPerS)
          })
        } else if (null !== zp) Op = op(`${Sb}rxWaterRunsOut`, {
          time: Bz(op, zp)
        });
        else if (Zp.waterBeside > 0) Op = op(`${Sb}rxCryoPlusWater`, {
          rate: xl(Zp.waterBeside)
        });
        else {
          const pp = function(pp) {
            return pp.inPerS <= 0 ? "rxWaterNoSupply" : pp.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(Zp);
          Dp = "rxWaterNoSupply" === pp, Op = op(`${Sb}${pp}`, {
            amount: Ia(Zp.stored)
          })
        }
        return {
          kind: Tp ? "Cryo" : "Water",
          label: op(Tp ? `${Sb}rxCryo` : `${Sb}rxWater`),
          number: `${xl(Zp.usePerS)}/s`,
          preview: gp ? `${xl(gp.coolPerS)}/s` : null,
          note: Op,
          tone: "noWater" === pp.baf2RxState ? "danger" : Dp ? "warn" : (ap = Zp.pct, Bp = zp, ap < 100 ? "danger" : null === Bp ? null : Bp < 300 ? "danger" : "warn"),
          share: Zp.pct / 100,
          why: Tp ? `${Sb}rxWhy_cryo` : `${Sb}rxWhy_water`,
          short: Zp.pct < 100
        };
        var ap, Bp
      }(zp, Tp, Zp), bp = Ta(zp, Op.waste, Dp), jp = sb(zp, Tp), qp = pb(zp, zp.baf2RxTarget), Cp = Bp && Math.abs(qp.settle - zp.baf2RxHeat) >= 3, ip = Zp ? Zp.pelletsPerMin / 60 : null;
      return (0, lz.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, lz.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, lz.jsx)(yl, {
            kind: "Fuel",
            label: Tp(`${Sb}rxFuel`),
            number: String(ap),
            preview: null !== ip && ip > 0 && zp.baf2RxFuel > 0 ? Bz(Tp, zp.baf2RxFuel / ip) : null,
            note: zp.baf2RxFuel <= 0 ? Tp(`${Sb}rxFuelEmpty`) : Dp > 0 ? Tp(`${Sb}rxFuelLeft`, {
              time: Bz(Tp, zp.baf2RxFuel / Dp)
            }) : Tp(1 === ap ? `${Sb}rxFuelPellet` : `${Sb}rxFuelPellets`),
            tone: "noFuel" === zp.baf2RxState ? "danger" : zp.baf2RxFuel < 2 ? "warn" : null,
            share: zp.baf2RxFuel / Op.fuel,
            onExplain: () => {
              gp(`${Sb}rxWhy_fuel`)
            }
          }), (0, lz.jsx)(yl, {
            kind: lp.kind,
            label: lp.label,
            number: lp.number,
            preview: lp.preview,
            note: lp.note,
            tone: lp.tone,
            share: lp.share,
            onExplain: () => {
              gp(lp.why)
            }
          })]
        }), (0, lz.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, lz.jsx)(sl, {
            kind: "Fuel",
            step: Ip,
            short: "noFuel" === zp.baf2RxState
          }), (0, lz.jsx)(sl, {
            kind: lp.kind,
            step: Ip,
            short: lp.short || "noWater" === zp.baf2RxState
          })]
        }), (0, lz.jsx)(yb, {
          view: op,
          heat: zp.baf2RxHeat,
          settle: Math.min(fD, qp.settle),
          settleLine: Cp ? Tp(`${Sb}rxHeatSettles`, {
            pct: String(Math.round(qp.settle)),
            time: Bz(Tp, qp.settleS)
          }) : null,
          settleBad: qp.settle > 100,
          explain: gp
        }), (0, lz.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, lz.jsx)(sl, {
            kind: "Power",
            step: Ip
          }), (0, lz.jsx)(sl, {
            kind: "Waste",
            step: Bp && zp.baf2RxFuel - zp.baf2RxPu > 0 ? Ip : 0,
            short: bp.full
          })]
        }), (0, lz.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, lz.jsx)(yl, {
            kind: "Power",
            label: Tp(`${Sb}rxPowerOut`),
            number: `\u26a1 ${Ia(zp.baf2RxOut)}/s`,
            preview: Zp ? Ia(Zp.out) : null,
            note: jp.note,
            share: jp.share,
            onExplain: () => {
              gp(`${Sb}rxWhy_power`)
            }
          }), (0, lz.jsx)(yl, {
            kind: "Waste",
            label: Tp(`${Sb}rxWaste`),
            number: `${Math.floor(zp.baf2RxWaste)}/${Op.waste}`,
            note: bp.full ? Tp(`${Sb}rxWasteFull`) : null !== bp.fullInS ? Tp(`${Sb}rxWasteFullIn`, {
              time: Bz(Tp, bp.fullInS)
            }) : Tp(`${Sb}rxWasteSpent`),
            tone: "wasteFull" === zp.baf2RxState ? "danger" : bp.full ? "warn" : null,
            share: zp.baf2RxWaste / Op.waste,
            onExplain: () => {
              gp(`${Sb}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function Lb(pp) {
      let {
        view: op,
        explain: gp
      } = pp;
      const {
        t: Zp
      } = (0, iT.D)(), Tp = op.plan;
      if (!Tp) return null;
      const zp = Tp.fuelHeat <= 0 ? null : Tp.cooling > 0 ? Math.min(fD, 100 * Tp.fuelHeat / Tp.cooling) : fD,
        Op = Zp(`${Sb}rxPlanAtFull`);
      return (0, lz.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, lz.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, lz.jsx)(yl, {
            kind: "Fuel",
            label: Zp(`${Sb}rxFuel`),
            number: Zp(`${Sb}rxPlanPerMin`, {
              amount: la(Tp.pelletsPerMin)
            }),
            note: Zp(`${Sb}rxPlanPellets`),
            onExplain: () => {
              gp(`${Sb}rxWhy_fuel`)
            }
          }), (0, lz.jsx)(yl, {
            kind: "Water",
            label: Zp(`${Sb}rxWater`),
            number: `${xl(Tp.waterPerS)}/s`,
            note: op.status.baf2RxCryoOpen && Tp.waterPerS > 0 ? Zp(`${Sb}rxPlanOrCryo`, {
              rate: xl(ED(Tp, Oo.d) * Oo.m)
            }) : Op,
            onExplain: () => {
              gp(`${Sb}rxWhy_water`)
            }
          })]
        }), (0, lz.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, lz.jsx)(sl, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, lz.jsx)(sl, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, lz.jsx)(yb, {
          view: op,
          heat: null,
          settle: zp,
          settleLine: null === zp ? null : Zp(`${Sb}rxPlanHeat`, {
            pct: String(Math.round(zp))
          }),
          settleBad: null !== zp && zp > 100,
          explain: gp
        }), (0, lz.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, lz.jsx)(sl, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, lz.jsx)(sl, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, lz.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, lz.jsx)(yl, {
            kind: "Power",
            label: Zp(`${Sb}rxPowerOut`),
            number: `\u26a1 ${Ia(Tp.max)}/s`,
            note: Op,
            onExplain: () => {
              gp(`${Sb}rxWhy_power`)
            }
          }), (0, lz.jsx)(yl, {
            kind: "Waste",
            label: Zp(`${Sb}rxWaste`),
            number: Zp(`${Sb}rxPlanPerMin`, {
              amount: la(Tp.pelletsPerMin)
            }),
            note: Zp(`${Sb}rxWasteSpent`),
            onExplain: () => {
              gp(`${Sb}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const kb = "buildAFactory2Game:";

    function Mb(pp, op) {
      return 0 !== (pp.baf2RxFlags & op)
    }

    function nb(pp) {
      var op, gp;
      let {
        store: Tp,
        close: zp
      } = pp;
      const {
        t: Op
      } = (0, iT.D)(), Dp = Hl(Tp), {
        explained: ap,
        hinting: Bp,
        explain: Ip,
        explainOnce: lp
      } = Ll("baf2RxExplained"), bp = (0, Zp.useCallback)(((pp, op) => {
        Ip(Op(pp, op))
      }), [Ip, Op]), jp = (0, Zp.useCallback)(((pp, op) => {
        lp(pp, Op(pp, op))
      }), [lp, Op]), [qp, Cp] = (0, Zp.useState)(!1), [ip, Up] = (0, Zp.useState)(!1), rp = null === Dp || void 0 === Dp ? void 0 : Dp.status, dp = null === rp || void 0 === rp ? void 0 : rp.baf2RxAt.join(","), Vp = !0 === (null === rp || void 0 === rp ? void 0 : rp.baf2RxFormed);
      (0, Zp.useEffect)((() => {
        Up(!1), Cp(!1)
      }), [dp, Vp]), (0, Zp.useEffect)((() => () => {
        Tp.closed()
      }), [Tp]);
      const vp = void 0 !== rp && Mb(rp, Gp),
        Sp = rp ? Vp ? eD(rp) : null !== Dp && void 0 !== Dp && Dp.plan ? function(pp, op) {
          if (pp <= 0) return "off";
          if (op <= 0) return "alarm";
          const gp = 100 * pp / op;
          return gp < 50 ? "calm" : gp < uD ? "warm" : gp <= 100 ? "hot" : "alarm"
        }(Dp.plan.fuelHeat, Dp.plan.cooling) : "off" : "off",
        Rp = rp ? KD(rp) : null,
        Fp = Dp ? Vp ? zb(Dp.status) : function(pp) {
          var op, gp;
          const {
            status: Zp
          } = pp;
          return Ob({
            left: Zp.baf2RxNeed.reduce(((pp, op) => {
              let [, gp] = op;
              return pp + gp
            }), 0),
            bad: Zp.baf2RxBad,
            rods: null !== (op = null === (gp = pp.plan) || void 0 === gp ? void 0 : gp.rods) && void 0 !== op ? op : 0,
            canFill: Mb(Zp, Wp),
            melted: Mb(Zp, mp),
            idle: pp.looks.reduce(((pp, op) => pp + (op === GD ? 1 : 0)), 0)
          })
        }(Dp) : null,
        Ap = Bp && null !== Fp && ("ok" === Fp.tone || "info" === Fp.tone),
        yp = rp ? function(pp) {
          const op = 0 !== (pp.baf2RxFlags & np),
            gp = pp.baf2RxHeat < sD;
          return 0 !== (pp.baf2RxFlags & mp) || gp && (op || !pp.baf2RxFormed) ? null : pp.baf2RxFormed && !op ? {
            key: `${tD}rxApartScram`,
            params: {}
          } : {
            key: `${tD}rxApartCooling`,
            params: {
              pct: String(sD)
            }
          }
        }(rp) : null,
        [sp, Jp, Lp] = null !== (op = null === Dp || void 0 === Dp ? void 0 : Dp.dims) && void 0 !== op ? op : [0, 0, 0],
        kp = `${sp}\xd7${Jp}\xd7${Lp}`;
      return (0, lz.jsx)(DO.c, {
        close: zp,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, lz.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, lz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, lz.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, lz.jsx)(Yl, {
                mood: Sp
              }), (0, lz.jsxs)("div", {
                children: [(0, lz.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Op(`${kb}rxTitle`)
                }), Dp && (0, lz.jsxs)("p", {
                  className: bT()("Baf2RxSubtitle", Vp && (null === Rp || void 0 === Rp ? void 0 : Rp.tone)),
                  children: [Vp && !vp ? (0, lz.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Op(`${kb}rxChangeSize`),
                    onClick: () => {
                      if (!rp) return;
                      const pp = Mb(rp, np);
                      var op;
                      (op = {
                        scram: pp,
                        heat: rp.baf2RxHeat
                      }).scram && op.heat < sD ? Cp(!0) : bp(pp ? `${kb}rxResizeCooling` : `${kb}rxResizeHot`, {
                        pct: String(sD)
                      })
                    },
                    children: [kp, " \u270e"]
                  }) : kp, " \xb7 ", Op(Vp ? null !== (gp = null === Rp || void 0 === Rp ? void 0 : Rp.label) && void 0 !== gp ? gp : `${kb}rxState_running` : `${kb}rxSubPlanShort`)]
                })]
              })]
            }), (0, lz.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Dp && !vp && (0, lz.jsx)(ul, {
                kind: "reactor",
                busy: Dp.busy.has("apart"),
                whyNot: yp ? () => {
                  bp(yp.key, yp.params)
                } : null,
                apart: () => {
                  Tp.tap("apart", (() => {
                    Tp.send("apart")
                  }))
                }
              }), (0, lz.jsx)(aO.i, {
                onClick: zp
              })]
            })]
          }), Dp && Fp && (0, lz.jsxs)("div", {
            className: "Baf2RxBody",
            children: [Vp ? (0, lz.jsx)(Jb, {
              view: Dp,
              explain: bp,
              preview: Nl(Dp.status)
            }) : (0, lz.jsx)(Lb, {
              view: Dp,
              explain: bp
            }), (0, lz.jsx)(kl, {
              text: Ap ? `${Zb(Op,Fp)} ${Op(`${kb}rxTapHint`)}` : Zb(Op, Fp),
              tone: Fp.tone,
              explained: ap
            }), vp ? (0, lz.jsxs)(lz.Fragment, {
              children: [(0, lz.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Op(`${kb}rxNotYours`)
              }), (0, lz.jsx)(cl, {
                status: Dp.status,
                store: Tp,
                readOnly: !0
              })]
            }) : Vp && !ip ? (0, lz.jsxs)(lz.Fragment, {
              children: [(0, lz.jsx)(jb, {
                view: Dp,
                store: Tp,
                explain: bp,
                explainOnce: jp
              }), void 0 !== Dp.status.baf2RxLayout && Xl(Dp.status) && (0, lz.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, lz.jsx)(cl, {
                  status: Dp.status,
                  store: Tp,
                  readOnly: !1,
                  bare: !0
                }), (0, lz.jsx)(Wl, {
                  status: Dp.status,
                  store: Tp,
                  busy: Dp.busy.has("fill")
                })]
              })]
            }) : (0, lz.jsxs)(lz.Fragment, {
              children: [(0, lz.jsx)(qb, {
                view: Dp,
                store: Tp,
                keepSize: Vp ? () => {
                  Up(!1)
                } : void 0
              }), oa(Dp.dims, Dp.status.baf2RxDims) && (0, lz.jsx)(Cb, {
                need: Dp.status.baf2RxNeed,
                explain: bp
              }), (0, lz.jsx)(cl, {
                status: Dp.status,
                store: Tp,
                readOnly: !1
              })]
            }), qp && (0, lz.jsx)(Pl, {
              id: "baf2ResizeTitle",
              title: `${kb}rxResizeConfirmTitle`,
              body: `${kb}rxResizeConfirmBody`,
              yes: `${kb}rxChangeSize`,
              cancel: () => {
                Cp(!1)
              },
              confirm: () => {
                Cp(!1), Up(!0)
              }
            })]
          })]
        })
      })
    }
    class Xb {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(pp) {
        this.view = pp;
        for (const op of this.listeners) op()
      }
      get() {
        return this.view
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
    }

    function mb(pp) {
      let {
        requests: op,
        store: gp,
        power: Tp,
        water: zp,
        reactor: Op,
        battery: Dp,
        collider: ap,
        terminal: Bp,
        quests: Ip,
        tutorial: lp,
        close: bp,
        leave: jp,
        askIslands: qp,
        showCore: Cp,
        openSocial: ip
      } = pp;
      const {
        userContext: Up
      } = (0, qD.d)(), rp = jD.featureFlags.useSocialFeatures && Up.isLoggedIn(), [dp, Vp] = (0, Zp.useState)((() => gp.get()));
      (0, Zp.useEffect)((() => gp.subscribe((() => {
        Vp(gp.get())
      }))), [gp]);
      const vp = "islands" === (null === dp || void 0 === dp ? void 0 : dp.kind) ? dp.backToCore : void 0;
      return (0, lz.jsxs)(eO, {
        requests: op,
        children: ["core" === (null === dp || void 0 === dp ? void 0 : dp.kind) && (0, lz.jsx)(EI, {
          view: dp.core,
          close: bp,
          askIslands: qp
        }), "dropMap" === (null === dp || void 0 === dp ? void 0 : dp.kind) && (0, lz.jsx)(fI, {
          message: dp.dropMap,
          quests: Ip,
          close: bp,
          leave: jp
        }), "islands" === (null === dp || void 0 === dp ? void 0 : dp.kind) && (0, lz.jsx)(ql, {
          message: dp.islands,
          arrivedAtMs: dp.arrivedAtMs,
          close: vp ? () => {
            Cp(vp)
          } : bp,
          leave: jp,
          openSocial: rp ? ip : null
        }), "quests" === (null === dp || void 0 === dp ? void 0 : dp.kind) && (0, lz.jsx)(lI, {
          store: Ip,
          tutorial: lp,
          close: bp
        }), "transfer" === (null === dp || void 0 === dp ? void 0 : dp.kind) && (0, lz.jsx)(nB, {
          message: dp.transfer,
          arrivedAtMs: dp.arrivedAtMs,
          close: bp,
          leave: jp
        }), "power" === (null === dp || void 0 === dp ? void 0 : dp.kind) && (0, lz.jsx)(iO, {
          store: Tp,
          close: bp
        }), "water" === (null === dp || void 0 === dp ? void 0 : dp.kind) && (0, lz.jsx)(tO, {
          store: zp,
          close: bp
        }), "reactor" === (null === dp || void 0 === dp ? void 0 : dp.kind) && (0, lz.jsx)(nb, {
          store: Op,
          close: bp
        }), "battery" === (null === dp || void 0 === dp ? void 0 : dp.kind) && (0, lz.jsx)(Ub, {
          store: Dp,
          close: bp
        }), "collider" === (null === dp || void 0 === dp ? void 0 : dp.kind) && (0, lz.jsx)(ta, {
          store: ap,
          close: bp
        }), "terminal" === (null === dp || void 0 === dp ? void 0 : dp.kind) && (0, lz.jsx)(Al, {
          store: Bp,
          close: bp,
          send: pp => {
            op.send(Do, pp)
          }
        })]
      })
    }
    var Wb = gp(65455);

    function cb(pp, op) {
      return pp.distSq - op.distSq
    }
    class Gb {
      constructor() {
        this.list = [], this.pool = []
      }
      add(pp, op, gp, Zp) {
        let Tp = this.pool[this.list.length];
        Tp || (Tp = {
          x: 0,
          y: 0,
          distSq: 0,
          element: op,
          liftRem: gp,
          dot: Zp
        }, this.pool.push(Tp)), Tp.x = pp.x, Tp.y = pp.y, Tp.distSq = pp.distSq, Tp.element = op, Tp.liftRem = gp, Tp.dot = Zp, this.list.push(Tp)
      }
    }
    class wb {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = pp, this.sizes = new WeakMap, this.observer = new ResizeObserver((pp => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const op of pp) {
            const pp = op.borderBoxSize[0];
            "dot" !== op.target.dataset.crowded && 0 !== pp.inlineSize && 0 !== pp.blockSize && this.sizes.set(op.target, {
              width: pp.inlineSize,
              height: pp.blockSize
            })
          }
        })), this.remPx = 16, this.Ol = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.rV = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.rV)
      }
      observe(pp) {
        this.observer.observe(pp)
      }
      unobserve(pp) {
        this.observer.unobserve(pp)
      }
      run(pp) {
        const op = pp.list;
        op.sort(cb);
        const gp = this.pxPerVw,
          Zp = this.pxPerVh;
        this.Ol.length = 0, this.hud && this.Ol.push(...this.hud.boxes(performance.now()));
        for (const zp of op) {
          var Tp;
          const pp = this.sizes.get(zp.element);
          let op = "no";
          if (pp && pp.width > 0) {
            const Tp = zp.x * gp,
              Op = zp.y * Zp - zp.liftRem * this.remPx;
            this.fit(Tp, Op, pp.width, pp.height) || (op = zp.dot && this.fit(Tp, Op, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (Tp = zp.element.dataset.crowded) && void 0 !== Tp ? Tp : "no") !== op && ("no" === op ? delete zp.element.dataset.crowded : zp.element.dataset.crowded = op), "hidden" !== op && (0, Wb.c)(zp.element, zp.x, zp.y)
        }
        op.length = 0
      }
      fit(pp, op, gp, Zp) {
        const Tp = pp - gp / 2,
          zp = pp + gp / 2,
          Op = op - Zp,
          Dp = this.Ol;
        for (let ap = 0; ap < Dp.length; ap += 4)
          if (Tp < Dp[ap + 1] - 2 && zp > Dp[ap] + 2 && Op < Dp[ap + 3] - 2 && op > Dp[ap + 2] + 2) return !1;
        return Dp.push(Tp, zp, Op, op), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.rV)
      }
    }
    const Pb = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class Hb {
      constructor() {
        this.cards = Pb.map((pp => document.getElementsByClassName(pp))), this.watched = Pb.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(pp) {
        pp - this.refreshedAt > 1e3 && (this.refreshedAt = pp, this.stale = !0);
        for (let gp = 0; gp < this.cards.length; gp++) {
          var op;
          const pp = null !== (op = this.cards[gp][0]) && void 0 !== op ? op : null;
          pp !== this.watched[gp] && this.watch(gp, pp)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let pp = 0; pp < this.watched.length; pp++) this.watch(pp, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const pp = this.list;
        pp.length = 0;
        for (const op of this.watched) {
          if (!op || op.closest(".NoRoom")) continue;
          const gp = op.getBoundingClientRect();
          let Zp = gp.top,
            Tp = gp.bottom;
          if (op === this.watched[0] && this.hud) {
            const pp = this.hud.getBoundingClientRect();
            Zp = Math.max(Zp, pp.top), Tp = Math.min(Tp, pp.bottom)
          }
          gp.width > 0 && Tp > Zp && pp.push(gp.left, gp.right, Zp, Tp)
        }
      }
      watch(pp, op) {
        const gp = this.watched[pp];
        var Zp, Tp;
        (gp && this.sizes.unobserve(gp), this.watched[pp] = op, this.stale = !0, op && this.sizes.observe(op), 0 === pp) && (null === (Zp = this.hud) || void 0 === Zp || Zp.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Tp = null === op || void 0 === op ? void 0 : op.closest(".Baf2QuestHud")) && void 0 !== Tp ? Tp : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var ub = gp(65461);
    class Yb {
      constructor(pp) {
        this.onElement = pp, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(pp) {
        const op = [];
        for (let gp = 0; gp + 4 < pp.length; gp += 5) {
          const Zp = [pp[gp], pp[gp + 1], pp[gp + 2]];
          op.push({
            key: Zp.join(","),
            pos: Zp,
            status: hZ[pp[gp + 3]],
            kind: Vo[pp[gp + 4]]
          })
        }
        this.markers = op, this.keys = new Set(op.map((pp => {
          let {
            key: op
          } = pp;
          return op
        }))), this.notify()
      }
      covers(pp) {
        return this.keys.has(pp)
      }
      get() {
        return this.markers
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      bind(pp) {
        let op = this.refs.get(pp);
        return op || (op = op => {
          const gp = this.elements.get(pp);
          var Zp, Tp;
          gp && (null === (Zp = this.onElement) || void 0 === Zp || Zp.call(this, gp, !1));
          op ? (this.elements.set(pp, op), null === (Tp = this.onElement) || void 0 === Tp || Tp.call(this, op, !0)) : (this.elements.delete(pp), this.refs.delete(pp))
        }, this.refs.set(pp, op)), op
      }
      onAfterRender(pp, op, gp) {
        for (const Zp of this.markers) {
          const Tp = this.elements.get(Zp.key);
          if (!Tp) continue;
          const zp = (0, ub.e)(Tp, pp, op, Zp.pos, 1.05, 24);
          zp && gp.add(zp, Tp, .45, !0)
        }
      }
      notify() {
        for (const pp of this.listeners) pp()
      }
    }
    const xb = {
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
    const Qb = (0, Zp.memo)((function(pp) {
        let {
          status: op,
          kind: gp,
          bindRef: Zp
        } = pp;
        const {
          t: Tp
        } = (0, iT.D)(), zp = function(pp, op) {
          var gp;
          if ("noFuel" === pp) {
            var Zp, Tp;
            const pp = null === (Zp = yo[op]) || void 0 === Zp || null === (Tp = Zp.fuels) || void 0 === Tp ? void 0 : Tp.find((pp => eo.includes(pp)));
            return null !== pp && void 0 !== pp ? pp : xb.noFuel
          }
          return void 0 !== (null === (gp = yo[op]) || void 0 === gp ? void 0 : gp.cryoMade) ? "noOutlet" === pp ? "Fluid Pipe" : "noInput" === pp ? "Biomass" : xb[pp] : xb[pp]
        }(op, gp);
        return (0, lz.jsxs)("div", {
          className: bT()("Baf2StallMarker", op),
          ref: Zp,
          hidden: !0,
          children: [zp && (0, lz.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, lz.jsx)(rT.b, {
              itemName: zp,
              amount: 0
            })
          }), (0, lz.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === op ? "?" : "!"
          }), (0, lz.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: Tp(`buildAFactory2Game:stallTag_${op}`)
          })]
        })
      })),
      Eb = (0, Zp.memo)((function(pp) {
        let {
          controller: op
        } = pp;
        const [gp, Tp] = (0, Zp.useState)((() => op.get()));
        return (0, Zp.useEffect)((() => (Tp(op.get()), op.subscribe((() => {
          Tp(op.get())
        })))), [op]), (0, lz.jsx)("div", {
          className: "Baf2StallMarkers",
          children: gp.map((pp => (0, lz.jsx)(Qb, {
            status: pp.status,
            kind: pp.kind,
            bindRef: op.bind(pp.key)
          }, pp.key)))
        })
      })),
      hb = ag.g + 150;
    class tb {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(pp, op) {
        const gp = op - pp;
        null === this.offset || gp < this.offset ? this.offset = gp : this.offset = Math.min(gp, this.offset + .02 * (op - this.sampledAt)), this.sampledAt = op
      }
      toLocal(pp) {
        var op;
        return pp + (null !== (op = this.offset) && void 0 !== op ? op : 0) + hb
      }
    }
    var eb = gp(65467);
    const fb = 15 * Math.PI / 180,
      Kb = Math.SQRT2,
      Nb = [4, 2];

    function pj(pp, op) {
      const gp = [1 / 0, 1 / 0, 1 / 0],
        Zp = [-1 / 0, -1 / 0, -1 / 0];
      for (const ap of pp)
        for (let pp = 0; pp < 3; pp++) gp[pp] = Math.min(gp[pp], ap[pp]), Zp[pp] = Math.max(Zp[pp], ap[pp]);
      const Tp = (gp[0] + Zp[0]) / 2,
        zp = (gp[1] + Zp[1]) / 2,
        Op = (gp[2] + Zp[2]) / 2;
      let Dp = 0;
      for (const ap of pp) Dp = Math.max(Dp, Math.hypot(ap[0] - Tp, ap[1] - zp, ap[2] - Op));
      return {
        x: Tp,
        y: zp,
        z: Op,
        r: Dp + op
      }
    }

    function oj(pp, op, gp) {
      const Zp = op.x - pp.x,
        Tp = op.y - pp.y,
        zp = op.z - pp.z,
        Op = Math.sqrt(Zp * Zp + Tp * Tp + zp * zp);
      if (Op <= op.r + 8) return 1;
      const Dp = op.r / Op,
        ap = Math.sqrt(1 - Dp * Dp),
        Bp = ap < -pp.cosHalf,
        Ip = (Zp * pp.dx + Tp * pp.dy + zp * pp.dz) / Op;
      if (!Bp && Ip < pp.cosHalf * ap - pp.sinHalf * Dp) return 0;
      const lp = gp * Kb * pp.frameMs * pp.pxPerBlock / (Op - op.r);
      for (let bp = 0; bp < Nb.length; bp++)
        if (lp * Nb[bp] <= 1) return Nb[bp];
      return 1
    }

    function gj(pp, op) {
      return {
        name: pp,
        at: op,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const Zj = [0, 0, 0];

    function Tj(pp, op, gp) {
      let [, Zp, Tp, zp, Op, Dp] = op;
      const ap = ag.c * (null !== Op && void 0 !== Op ? Op : 1),
        Bp = [];
      for (let jp = 0; jp < Zp.length; jp += 3) Bp.push([Zp[jp] + .5, Zp[jp + 1] + .65, Zp[jp + 2] + .5]);
      const Ip = [];
      for (let jp = 0; jp < Bp.length - 1; jp++) {
        const [pp, op] = [Bp[jp], Bp[jp + 1]];
        Ip.push([(pp[0] + op[0]) / 2, (pp[1] + op[1]) / 2, (pp[2] + op[2]) / 2])
      }
      const lp = Bp.slice(1, -1),
        bp = new Uint8Array(lp.length);
      for (const jp of null !== Dp && void 0 !== Dp ? Dp : []) bp[jp >> 1] |= 1 & jp ? 2 : 1;
      return {
        island: pp,
        length: lp.length,
        loop: zp,
        cellsPerMs: ap,
        edges: Ip,
        Tj: lp,
        bounds: pj([...Ip, ...lp], .3),
        changed: !0,
        culled: !1,
        hide: bp,
        items: Tp.map((pp => {
          let [op, Zp] = pp;
          return gj(op, (0, ag.B)(op, Zp, gp, ap).at)
        }))
      }
    }

    function zj(pp, op) {
      const {
        items: gp
      } = pp;
      if (0 === gp.length) return;
      const Zp = pp.length / pp.cellsPerMs,
        Tp = Math.floor((op - gp[0].at) / Zp) - 1;
      if (Tp > 0)
        for (const zp of gp) zp.at += Tp * Zp
    }

    function Oj(pp, op) {
      const gp = Math.min(Math.floor(op), pp.length - 1),
        Zp = pp.hide[gp];
      return 0 !== Zp && 0 !== (Zp & (op - gp < .5 ? 1 : 2))
    }

    function Dj(pp, op) {
      const gp = Math.min(Math.floor(op), pp.length - 1),
        Zp = op - gp,
        Tp = Zp < .5,
        zp = Tp ? pp.edges[gp] : pp.Tj[gp],
        Op = Tp ? pp.Tj[gp] : pp.edges[gp + 1],
        Dp = Tp ? 2 * Zp : 2 * Zp - 1;
      Zj[0] = zp[0] + (Op[0] - zp[0]) * Dp, Zj[1] = zp[1] + (Op[1] - zp[1]) * Dp, Zj[2] = zp[2] + (Op[2] - zp[2]) * Dp
    }
    const aj = Math.PI / 4;
    class Bj {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new tb, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.rV = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(pp) {
        const op = performance.now();
        this.clock.sample(pp.baf2BeltLinesAt, op), this.queue(pp.baf2BeltLinesAt, pp, 0, null, null, 0), this.applyDue(op)
      }
      onMoves(pp) {
        const op = performance.now(),
          gp = pp.baf2BeltMovesAt;
        this.clock.sample(gp, op);
        for (const [Zp, Tp, zp, Op] of pp.baf2BeltMoveList) null === Tp ? this.queue(gp - zp, null, Zp, null, null, null !== Op && void 0 !== Op ? Op : 0) : this.queue(gp - zp, null, Zp, Tp, null !== Op && void 0 !== Op ? Op : null, 0);
        this.applyDue(op)
      }
      start(pp) {
        this.pool = new eb.c(pp, {
          scale: .3,
          yaw: aj
        }, 64), this.rV(), window.addEventListener("resize", this.rV)
      }
      onAfterRender(pp) {
        const {
          pool: op
        } = this;
        if (!op) return;
        const gp = performance.now(),
          Zp = gp - this.lastRenderAt;
        this.lastRenderAt = gp, Zp < 100 && (this.frameMs += .1 * (Zp - this.frameMs));
        const Tp = gp + this.frameMs;
        this.applyDue(Tp);
        const zp = pp.cameraPosition,
          Op = op.follow(zp);
        this.setView(pp, zp);
        const Dp = this.frame++;
        for (let ap = 0; ap < this.shown.length; ap++) {
          const pp = this.shown[ap],
            gp = oj(this.view, pp.bounds, pp.cellsPerMs),
            Zp = pp.culled && 0 !== gp;
          if (pp.culled = 0 === gp, !Op && !pp.changed && !Zp && (0 === gp || (Dp + ap) % gp !== 0)) continue;
          pp.changed = !1, pp.loop && (zj(pp, Tp), (0, ag.v)(pp.items, pp.length, Tp, pp.cellsPerMs));
          let zp = pp.length;
          for (let Dp = 0; Dp < pp.items.length; Dp++) {
            const gp = pp.items[Dp],
              Zp = (0, ag.E)(gp.at, zp, Tp, pp.cellsPerMs);
            if (zp = Zp - ag.k, Oj(pp, Zp)) {
              null === gp.kind || gp.hidden || (gp.kind.hide(gp.slot), gp.hidden = !0);
              continue
            }
            let ap = gp.kind;
            if (null === ap) {
              if (ap = op.kindOf(gp.name), null === ap) continue;
              gp.kind = ap, gp.slot = ap.take(), gp.hidden = !0, gp.drawn = NaN
            } else if (Zp === gp.drawn && !gp.hidden && !Op) continue;
            Dj(pp, Zp), ap.write(gp.slot, Zj[0], Zj[1], Zj[2]), gp.hidden = !1, gp.drawn = Zp
          }
        }
        op.commit()
      }
      dispose() {
        var pp;
        window.removeEventListener("resize", this.rV), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (pp = this.pool) || void 0 === pp || pp.dispose(), this.pool = null
      }
      setView(pp, op) {
        const {
          cameraDir: gp,
          lastDir: Zp
        } = this, Tp = pp.cameraDirection;
        for (let Ip = 0; Ip < 3; Ip++) Zp[Ip] = gp[Ip], gp[Ip] = Tp[Ip];
        const zp = gp[0] * Zp[0] + gp[1] * Zp[1] + gp[2] * Zp[2],
          Op = Number.isNaN(zp) ? 0 : Math.acos(Math.min(1, Math.max(-1, zp))),
          {
            width: Dp,
            height: ap
          } = this,
          Bp = pp.tanHalfFovX;
        ! function(pp, op, gp, Zp, Tp, zp, Op) {
          let Dp = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          pp.x = op[0], pp.y = op[1], pp.z = op[2], pp.dx = gp[0], pp.dy = gp[1], pp.dz = gp[2];
          const ap = Math.min(Math.PI, Math.atan(Math.sqrt(Zp * Zp + Tp * Tp)) + fb + Dp);
          pp.cosHalf = Math.cos(ap), pp.sinHalf = Math.sin(ap), pp.pxPerBlock = zp / (2 * Tp), pp.frameMs = Op
        }(this.view, op, gp, Bp, Bp * ap / Dp, ap * window.devicePixelRatio, this.frameMs, Op)
      }
      queue(pp, op, gp, Zp, Tp, zp) {
        const Op = Math.max(this.clock.toLocal(pp), this.lastPendingAt);
        this.lastPendingAt = Op, this.pending.push({
          at: Op,
          lines: op,
          line: gp,
          name: Zp,
          pos: Tp,
          idx: zp
        })
      }
      applyDue(pp) {
        const {
          pending: op
        } = this;
        for (; this.pendingHead < op.length && op[this.pendingHead].at <= pp;) {
          const pp = op[this.pendingHead++];
          if (pp.lines) this.applyLines(pp.lines, pp.at), pp.lines = null;
          else {
            const op = this.lines.get(pp.line);
            op && this.applyMove(op, pp, pp.at)
          }
        }
        this.pendingHead === op.length ? (op.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > op.length && (op.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(pp, op) {
        this.clearIsland(pp.baf2BeltIsland);
        for (const gp of pp.baf2BeltLineList) this.lines.set(gp[0], Tj(pp.baf2BeltIsland, gp, op));
        this.shown = [...this.lines.values()]
      }
      applyMove(pp, op, gp) {
        let {
          name: Zp,
          pos: Tp,
          idx: zp
        } = op;
        pp.changed = !0, pp.loop && (zj(pp, gp), (0, ag.v)(pp.items, pp.length, gp, pp.cellsPerMs)), null !== Zp && null !== Tp ? (0, ag.z)(pp.items, pp.length, gj(Zp, gp), Tp, gp, pp.cellsPerMs) : null !== Zp ? pp.items.push(gj(Zp, gp)) : pp.items.length > zp && this.release((0, ag.F)(pp.items, pp.length, gp, pp.cellsPerMs, zp))
      }
      clearIsland(pp) {
        for (const [op, gp] of this.lines)
          if (gp.island === pp) {
            for (const pp of gp.items) this.release(pp);
            this.lines.delete(op)
          }
      }
      release(pp) {
        null !== pp.kind && (pp.kind.release(pp.slot), pp.kind = null, pp.slot = -1, pp.hidden = !0, pp.drawn = NaN)
      }
    }
    var Ij = gp(41491),
      lj = gp(65469);

    function bj(pp) {
      let {
        depth: op,
        store: gp,
        t: Tp
      } = pp;
      const zp = function(pp) {
        const [op, gp] = (0, Zp.useState)(pp.lastPlayerY());
        return (0, XB.f)(yT, gp), (0, Zp.useEffect)((() => {
          gp(pp.lastPlayerY())
        }), [pp]), op
      }(gp);
      if (null === zp) return null;
      const [Op, Dp] = op, ap = zp > Op ? Op : null !== Dp && zp < Dp ? Dp : null, Bp = {
        y: az(zp),
        target: null === ap ? "" : az(ap)
      };
      return (0, lz.jsx)("span", {
        className: bT()("Baf2QuestDepth", {
          Reached: null === ap
        }),
        children: Tp(`${GB}${null===ap?"questDepthReached":"questDepth"}`, Bp)
      })
    }

    function jj(pp) {
      let {
        also: op,
        view: gp,
        t: Zp
      } = pp;
      return (0, lz.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, lz.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, lz.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, lz.jsx)("strong", {
            children: Zp(`${GB}questAlsoDownHere`)
          }), (0, lz.jsx)("span", {
            className: "Baf2QuestChips",
            children: op.map((pp => {
              let [op, Tp, zp, Op] = pp;
              return (0, lz.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": Zp(`${GB}questAlsoItem`, {
                  item: PB(Zp, gp.itemNames[op], op),
                  have: String(Tp),
                  need: String(zp)
                }),
                children: [(0, lz.jsx)(YB, {
                  item: op
                }), (0, lz.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${Tp}/${zp}`
                }), null !== Op && (0, lz.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: Zp(`${GB}questAlsoDepth`, {
                    y: az(Op)
                  })
                })]
              }, op)
            }))
          })]
        })]
      })
    }

    function qj(pp) {
      const op = pp.firstElementChild,
        gp = op ? op.scrollHeight - op.clientHeight : 0;
      return pp.getBoundingClientRect().height + Math.max(0, gp)
    }

    function Cj(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (op.every((op => op.bottom <= pp))) return pp;
      let Zp = 0;
      for (const {
          bottom: Tp
        }
        of op) {
        if (Tp > pp + gp || Tp <= Zp) continue;
        op.some((pp => pp.top < Tp - .5 && pp.bottom > Tp + .5)) || (Zp = Tp)
      }
      return Zp > 0 ? Zp : pp
    }

    function ij(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp;
      const gp = pp.getBoundingClientRect().top,
        Zp = [],
        Tp = document.createTreeWalker(op, NodeFilter.SHOW_TEXT),
        zp = document.createRange(),
        Op = pp => {
          pp.height > 0 && Zp.push({
            top: pp.top - gp,
            bottom: pp.bottom - gp
          })
        };
      for (let Bp = Tp.nextNode(); Bp; Bp = Tp.nextNode()) {
        var Dp, ap;
        if (null !== (Dp = Bp.textContent) && void 0 !== Dp && Dp.trim() && (null === (ap = Bp.parentElement) || void 0 === ap || !ap.closest(".Baf2QuestStepMark"))) {
          zp.selectNodeContents(Bp);
          for (const pp of zp.getClientRects()) Op(pp)
        }
      }
      for (const Bp of op.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) Op(Bp.getBoundingClientRect());
      return Zp
    }
    var Uj = gp(6167);

    function rj(pp) {
      let {
        expanded: op,
        inventoryOpen: gp,
        children: Tp
      } = pp;
      const zp = (0, Zp.useRef)(null);
      return (0, Zp.useEffect)((() => {
        const pp = zp.current,
          Zp = null === pp || void 0 === pp ? void 0 : pp.closest(".RightElements"),
          Tp = null === pp || void 0 === pp ? void 0 : pp.firstElementChild;
        if (!pp || !Zp || !Tp) return;
        return (0, lj.e)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [Zp, Tp], (() => {
          const zp = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === zp.length) return;
          const Op = Math.max(...zp.map((pp => pp.getBoundingClientRect().bottom))),
            Dp = Zp.getBoundingClientRect(),
            ap = gp ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (ap) {
            const op = parseFloat(getComputedStyle(Tp).marginLeft) + parseFloat(getComputedStyle(Tp).marginRight),
              gp = Dp.right - ap.getBoundingClientRect().right - 8 - op;
            pp.style.setProperty("--baf2-quest-room", `${gp}px`), pp.classList.toggle("NoRoom", gp < 150)
          } else pp.style.removeProperty("--baf2-quest-room"), pp.classList.remove("NoRoom");
          const Bp = Op - Dp.top + 8,
            Ip = function(pp, op, gp) {
              const Zp = op.getBoundingClientRect(),
                Tp = pp.getBoundingClientRect(),
                zp = (0, Uj.m)(Tp.left, Tp.right, Zp.top + gp);
              if (null !== zp && zp < Zp.bottom) return zp - Zp.top;
              return Zp.height - (parseFloat(getComputedStyle(op).paddingBottom) || 0)
            }(pp, Zp, Bp) - 8,
            lp = window.innerHeight / 2 - Dp.top;
          pp.classList.remove("Tight");
          const bp = qj(Tp),
            {
              top: jp,
              maxHeight: qp
            } = function(pp, op, gp, Zp, Tp) {
              const zp = Math.min(gp, Math.max(0, op - pp)),
                Op = Tp ? pp : Math.max(pp, Math.min(Zp - zp / 2, op - zp));
              return {
                top: Op,
                maxHeight: Math.max(0, op - Op)
              }
            }(Bp, Ip, bp, lp, (0, Iz.c)());
          let Cp = qp;
          if (!op && bp > qp) {
            Cp = bp <= qp + 8 ? bp : Cj(qp, ij(Tp), 8);
            const op = Tp.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (op && ij(Tp, op).some((pp => pp.bottom > Cp))) {
              pp.classList.add("Tight");
              const op = qj(Tp);
              Cp = op <= qp + 8 ? op : Cj(qp, ij(Tp), 8)
            }
          }
          pp.style.top = `${jp}px`, pp.style.maxHeight = `${Cp}px`
        }))
      }), [gp, op]), (0, lz.jsx)("div", {
        ref: zp,
        className: bT()("Baf2QuestHud", {
          Expanded: op
        }),
        children: Tp
      })
    }

    function dj(pp) {
      let {
        amount: op,
        t: gp
      } = pp;
      return (0, lz.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, lz.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, lz.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: gp(`${GB}questStepsDone`, {
            amount: String(op)
          })
        })]
      })
    }

    function Vj(pp) {
      let {
        pulse: op
      } = pp;
      return 0 === op ? null : (0, lz.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, op)
    }

    function vj(pp) {
      var op;
      let {
        store: gp
      } = pp;
      const Tp = (0, XB.h)(AT, gp.get()),
        [zp, Op] = (0, Zp.useState)(!1),
        {
          t: Dp
        } = (0, iT.D)(),
        ap = (0, Iz.g)(),
        Bp = (0, BT.h)(),
        Ip = "inventory" === (0, IT.r)(Bp),
        lp = Bp.length > 0 && !Ip;
      if (! function(pp) {
          return null !== pp.name || null !== pp.side
        }(Tp) || lp || "off" === Tp.tutorial) return null;
      const bp = nT(Tp.rows),
        jp = bp.filter((pp => pp.done)).length,
        qp = function(pp, op) {
          const gp = WT(pp);
          let Zp = 0;
          return pp.filter(((pp, Tp) => !!pp.justFinished || !(pp.done || Tp < gp || Zp > op) && (Zp++, !0)))
        }(Tp.rows, ap ? 0 : 2),
        Cp = ap ? qp : function(pp, op) {
          const gp = op.filter((pp => !pp.justFinished));
          if (gp.length < 2) return [...op];
          const Zp = pp.indexOf(gp[0]),
            Tp = pp.indexOf(gp[gp.length - 1]),
            zp = new Set(nT(pp));
          return pp.filter(((pp, gp) => op.includes(pp) || pp.done && zp.has(pp) && gp > Zp && gp < Tp))
        }(Tp.rows, qp),
        ip = zp ? Tp.rows : Cp,
        Up = zp || ap ? [] : function(pp, op) {
          const gp = new Array(op.length + 1).fill(0),
            Zp = new Set(nT(pp));
          let Tp = 0;
          for (const zp of pp) Tp < op.length && zp === op[Tp] ? Tp++ : zp.done && Zp.has(zp) && gp[Tp]++;
          return gp
        }(Tp.rows, Cp),
        rp = zp || Cp.length < Tp.rows.length || null !== Tp.reward,
        dp = MT(Tp),
        Vp = dp ? Dp(`${GB}questLineComplete`) : Tp.tier ? EB(Dp, Tp.tier) : Dp(`${GB}currentQuest`),
        vp = function(pp) {
          var op, gp;
          if (MT(pp)) return null;
          const Zp = null === (op = pp.chapters) || void 0 === op ? void 0 : op.find((op => {
            let [gp] = op;
            return gp === pp.tier
          }));
          if (!Zp) return null;
          const Tp = Zp[1].filter((pp => !pp[4]));
          if (0 === Tp.length) return null;
          const zp = null === (gp = pp.name) || void 0 === gp ? void 0 : gp[0],
            Op = pp => Tp.findIndex((op => op[0] === zp && (!pp || !op[3]))),
            Dp = Op(!0),
            ap = Dp >= 0 ? Dp : Op(!1);
          if (ap >= 0) return [ap + 1, Tp.length];
          const Bp = Tp.filter((pp => pp[3])).length;
          return [Math.min(Bp + 1, Tp.length), Tp.length]
        }(Tp);
      return (0, lz.jsx)(Ij.f, {
        placement: "topRight",
        children: (0, lz.jsx)(rj, {
          expanded: zp,
          inventoryOpen: Ip,
          children: (0, lz.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: wB,
            children: [null !== Tp.name && (0, lz.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, lz.jsx)(Vj, {
                pulse: Tp.pulse
              }), (0, lz.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, lz.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [Vp, vp && (0, lz.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Dp(`${GB}questPlaceLabel`, {
                      n: String(vp[0]),
                      total: String(vp[1])
                    }),
                    children: Dp(`${GB}questPlace`, {
                      n: String(vp[0]),
                      total: String(vp[1])
                    })
                  }), Tp.tier && Tp.core && !dp && (0, lz.jsx)(hB, {
                    core: Tp.core,
                    t: Dp
                  })]
                })
              }), (0, lz.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Dp(`${GB}${Tp.name[0]}`, HB(Tp.name[1]))
              }), (bp.length > 1 || rp) && (0, lz.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [bp.length > 1 && (0, lz.jsx)(tB, {
                  rows: bp,
                  t: Dp
                }), rp && (0, lz.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": zp,
                  onClick: () => {
                    Op(!zp)
                  },
                  children: [(0, lz.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Dp(`${GB}questStepsToggle`, {
                      done: String(jp),
                      total: String(bp.length)
                    })
                  }), (0, lz.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: zp ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, lz.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [ip.map(((pp, op) => {
                  var zp;
                  const Op = pp.current && Tp.depth;
                  return (0, lz.jsxs)(Zp.Fragment, {
                    children: [(null !== (zp = Up[op]) && void 0 !== zp ? zp : 0) > 0 && (0, lz.jsx)(dj, {
                      amount: Up[op],
                      t: Dp
                    }), (0, lz.jsx)(eB, {
                      row: pp,
                      view: Tp,
                      t: Dp,
                      extra: Op && (0, lz.jsx)(bj, {
                        depth: Op,
                        store: gp,
                        t: Dp
                      })
                    })]
                  }, pp.id)
                })), (null !== (op = Up[ip.length]) && void 0 !== op ? op : 0) > 0 && (0, lz.jsx)(dj, {
                  amount: Up[ip.length],
                  t: Dp
                }), Tp.also.length > 0 && (0, lz.jsx)(jj, {
                  also: Tp.also,
                  view: Tp,
                  t: Dp
                })]
              }), zp && Tp.reward && (0, lz.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Dp(`${GB}questReward`), (0, lz.jsx)(YB, {
                  item: Tp.reward
                }), PB(Dp, Tp.itemNames[Tp.reward], Tp.reward)]
              })]
            }), Tp.side && (0, lz.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [LT(Tp, Date.now()) && (0, lz.jsx)(Vj, {
                pulse: Tp.sideCameUpAt
              }), (0, lz.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Dp(`${GB}questSide`)
              }), (0, lz.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Dp(`${GB}${Tp.side.name[0]}`, HB(Tp.side.name[1]))
              }), (0, lz.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, lz.jsx)(eB, {
                  row: Tp.side.row,
                  view: Tp,
                  t: Dp
                })
              })]
            })]
          })
        })
      })
    }
    const Sj = "baf2ToastView";
    class Rj {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = pp, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: pp,
          holdMs: op
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const pp = this.dropCovered();
          pp && this.show(pp.message, pp.holdMs)
        }), 250));
        const gp = this.dropCovered();
        null !== gp && (gp.holdMs > 0 || "baf2ToastCelebrate" === gp.message.baf2ToastStyle) && "baf2ToastCelebrate" !== pp.baf2ToastStyle && this.show(gp.message, gp.holdMs);
        const Zp = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== pp.baf2ToastStyle && Zp > 0) return this.pending = {
          message: pp,
          holdMs: op
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const pp = this.pending;
          this.pending = null, pp && this.present(pp.message, pp.holdMs)
        }), Zp));
        this.present(pp, op)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(pp, op) {
        this.clearTimers(), this.pending = null;
        const gp = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: pp.baf2ToastText,
          style: pp.baf2ToastStyle,
          swapped: gp,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === pp.baf2ToastStyle ? 1500 : op), this.Zl();
        const Zp = Math.min(8e3, Math.max(1e3, pp.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), Zp)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Zl(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Zl()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const pp = this.covering;
        return this.covering = null, pp
      }
      Zl() {
        ST.e.Zl(Sj, this.view, !0)
      }
    }
    var Fj = gp(79);
    const Aj = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function yj(pp) {
      let {
        store: op
      } = pp;
      const gp = (0, XB.h)(Sj, op.get()),
        Zp = null !== (0, BT.l)(),
        Tp = gp && (0, lz.jsxs)("div", {
          className: bT()("Baf2Toast", Aj[gp.style], {
            Swapped: gp.swapped,
            Leaving: gp.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === gp.style && (0, lz.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, lz.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, lz.jsx)(dT.d, {
              text: gp.text
            })
          })]
        }, gp.id);
      return Zp ? (0, Fj.createPortal)((0, lz.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Tp
      }), document.body) : (0, lz.jsx)(Ij.f, {
        children: Tp
      })
    }
    const sj = "baf2AreaView";
    class Jj {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(pp, op) {
        op && function(pp) {
          return "home" === pp.baf2AreaPlace && void 0 !== pp.baf2AreaNameText
        }(pp) ? this.held = pp : this.show(pp)
      }
      release() {
        const pp = this.held;
        null !== pp && this.show(pp)
      }
      show(pp) {
        this.clearTimer(), this.held = null;
        const op = void 0 === pp.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: pp,
          ms: op
        }, this.Zl(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Zl()
        }), op)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Zl() {
        ST.e.Zl(sj, this.view, !0)
      }
    }

    function Lj(pp) {
      var op;
      let {
        store: gp
      } = pp;
      const {
        t: Zp
      } = (0, iT.D)(), Tp = (0, XB.h)(sj, gp.get());
      if (!Tp) return null;
      const {
        area: zp
      } = Tp, Op = zp.baf2AreaResetMinutes;
      return (0, lz.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": zp.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Tp.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, lz.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), zp.baf2AreaHeading && (0, lz.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: Zp(zp.baf2AreaHeading)
        }), (0, lz.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (op = zp.baf2AreaNameText) && void 0 !== op ? op : Zp(zp.baf2AreaName)
        }), zp.baf2AreaNote && (0, lz.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: Zp(zp.baf2AreaNote)
        }), void 0 !== Op && (0, lz.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: Zp("buildAFactory2Game:areaWildsReset", {
            time: Bz(Zp, 60 * Op)
          })
        })]
      }, Tp.id)
    }
    const kj = "baf2GearGauge";
    class Mj {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      hl(pp) {
        var op;
        if (this.clearLinger(), null === pp.gearPowerKind) return void this.set(null);
        const gp = "jetpack" === pp.gearPowerKind && (Zp = pp.gearChargeState, Tp = pp.gearCharge, "flying" === Zp || "charging" === Zp || "outOfCharge" === Zp || "ceiling" === Zp || "offPlot" === Zp || "noPower" === Zp && Tp <= 0);
        var Zp, Tp;
        const zp = !0 === (null === (op = this.view) || void 0 === op ? void 0 : op.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Op = gp || "jetpack" === pp.gearPowerKind && zp;
        this.set({
          gauge: pp,
          jetShown: Op
        }), Op && !gp && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(pp) {
        this.view = pp, ST.e.Zl(kj, pp, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const nj = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function Xj(pp) {
      let {
        store: op
      } = pp;
      const gp = (0, XB.h)(kj, op.get());
      return gp ? "jetpack" === gp.gauge.gearPowerKind ? (0, lz.jsx)(mj, {
        view: gp
      }) : (0, lz.jsx)(Wj, {
        gauge: gp.gauge
      }) : null
    }

    function mj(pp) {
      let {
        view: op
      } = pp;
      const {
        t: gp
      } = (0, iT.D)(), {
        gauge: Zp
      } = op, Tp = Zp.gearChargeMax > 0 ? Math.max(0, Math.min(1, Zp.gearCharge / Zp.gearChargeMax)) : 0, zp = nj[Zp.gearChargeState], Op = zp ? gp(zp) : null;
      return (0, lz.jsxs)("div", {
        className: bT()("Baf2JetArc", {
          Shown: op.jetShown,
          Low: Tp < .2,
          Warm: Tp >= .2 && Tp < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - Tp)
        },
        "aria-hidden": !op.jetShown,
        children: [(0, lz.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, lz.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: cj,
            pathLength: 100
          }), (0, lz.jsx)("path", {
            className: "Baf2JetArcFill",
            d: cj,
            pathLength: 100
          })]
        }), (0, lz.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * Tp), "%"]
        }), Op && (0, lz.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Op
        })]
      })
    }

    function Wj(pp) {
      let {
        gauge: op
      } = pp;
      const {
        t: gp
      } = (0, iT.D)(), Zp = function(pp, op) {
        switch (op.gearPowerKind) {
          case "skyPack":
            return pp("buildAFactory2Game:gearSkyPack", {
              charge: op.gearCharge,
              max: op.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return pp("buildAFactory2Game:gearIslandDraw", {
              power: zo(op.gearIslandPower),
              cost: zo(op.gearCostPerUse)
            });
          case "barrier":
            return pp("buildAFactory2Game:gearBarrier", {
              shield: Math.round(op.gearCharge),
              max: op.gearChargeMax,
              power: zo(op.gearIslandPower)
            });
          default:
            return null
        }
      }(gp, op);
      return null === Zp ? null : (0, lz.jsx)(Ij.f, {
        children: (0, lz.jsx)("div", {
          className: bT()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === op.gearChargeState || "outOfCharge" === op.gearChargeState
          }),
          role: "status",
          children: Zp
        })
      })
    }
    const cj = (() => {
      const pp = pp => {
        const op = pp * Math.PI / 180;
        return `${(40*Math.cos(op)).toFixed(2)} ${(40*Math.sin(op)).toFixed(2)}`
      };
      return `M ${pp(160)} A 40 40 0 1 1 ${pp(380)}`
    })();
    class Gj {
      constructor(pp) {
        this.onElement = pp, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      hl(pp) {
        let op = pp.baf2LabelsReset || pp.baf2LabelsIsland !== this.island;
        op && (this.labels.clear(), this.island = pp.baf2LabelsIsland);
        for (const [gp, Zp, Tp, zp, Op] of pp.baf2LabelsList) {
          const pp = `${gp},${Zp},${Tp}`,
            Dp = this.labels.get(pp);
          null === zp ? op = this.labels.delete(pp) || op : Dp && Dp.item === zp && (Dp.count === Op || Dp.count >= 0 && Op >= 0) ? Dp.count !== Op && (Dp.count = Op, this.writeCount(pp, Op)) : (this.labels.set(pp, {
            key: pp,
            pos: [gp, Zp, Tp],
            item: zp,
            count: Op
          }), this.writeCount(pp, Op), op = !0)
        }
        if (this.changes++, op) {
          this.snapshot = [...this.labels.values()];
          for (const pp of this.listeners) pp()
        }
      }
      bindCount(pp) {
        const op = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${pp}`;
        let gp = this.countRefs.get(op);
        return gp || (gp = gp => {
          var Zp, Tp;
          gp ? (this.countElements.set(op, gp), this.writeCount(pp, null !== (Zp = null === (Tp = this.labels.get(pp)) || void 0 === Tp ? void 0 : Tp.count) && void 0 !== Zp ? Zp : -1)) : (this.countElements.delete(op), this.countRefs.delete(op))
        }, this.countRefs.set(op, gp)), gp
      }
      setCountWords(pp) {
        this.countWords = pp;
        for (const [op, gp] of this.labels) this.writePart(`words|${op}`, pp(gp.count), gp.count)
      }
      writeCount(pp, op) {
        this.writePart(`bare|${pp}`, Dz(op), op), this.countElements.has(`words|${pp}`) && this.writePart(`words|${pp}`, this.countWords(op), op)
      }
      writePart(pp, op, gp) {
        const Zp = this.countElements.get(pp);
        if (!Zp || gp < 0) return;
        const Tp = Zp.firstChild;
        Tp && 3 === Tp.nodeType && !Tp.nextSibling ? Tp.nodeValue !== op && (Tp.nodeValue = op) : Zp.textContent !== op && (Zp.textContent = op)
      }
      list() {
        return this.snapshot
      }
      at(pp) {
        return this.labels.get(`${pp[0]},${pp[1]},${pp[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      bind(pp) {
        let op = this.refs.get(pp);
        return op || (op = op => {
          const gp = this.elements.get(pp);
          var Zp, Tp;
          gp && (null === (Zp = this.onElement) || void 0 === Zp || Zp.call(this, gp, !1));
          op ? (this.elements.set(pp, op), null === (Tp = this.onElement) || void 0 === Tp || Tp.call(this, op, !0)) : (this.elements.delete(pp), this.refs.delete(pp))
        }, this.refs.set(pp, op)), op
      }
      onAfterRender(pp, op, gp, Zp) {
        for (const Tp of this.snapshot) {
          const zp = this.elements.get(Tp.key);
          if (!zp) continue;
          if (Zp(Tp.key)) {
            (0, Wb.d)(zp, !0);
            continue
          }
          const Op = (0, ub.e)(zp, pp, op, Tp.pos, 1.1, 24);
          Op && gp.add(Op, zp, 0, !1)
        }
      }
    }
    const wj = (0, Zp.memo)((function(pp) {
        let {
          item: op
        } = pp;
        return (0, lz.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, lz.jsx)(rT.b, {
            itemName: op,
            amount: 0
          })
        })
      })),
      Pj = (0, Zp.memo)((function(pp) {
        let {
          label: op,
          bindRef: gp,
          countRef: Zp,
          wordsRef: Tp
        } = pp;
        return (0, lz.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: gp,
          hidden: !0,
          children: [(0, lz.jsx)(wj, {
            item: op.item
          }), op.count >= 0 && (0, lz.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, lz.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: Tp
            }), (0, lz.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: Zp
            })]
          })]
        })
      })),
      Hj = (0, Zp.memo)((function(pp) {
        let {
          store: op
        } = pp;
        const {
          t: gp
        } = (0, iT.D)(), [Tp, zp] = (0, Zp.useState)((() => op.list()));
        return (0, Zp.useEffect)((() => (zp(op.list()), op.subscribe((() => {
          zp(op.list())
        })))), [op]), (0, Zp.useEffect)((() => {
          op.setCountWords((pp => gp("buildAFactory2Game:labelSiloCount", {
            count: Dz(pp)
          })))
        }), [op, gp]), (0, lz.jsx)("div", {
          className: "Baf2IslandLabels",
          children: Tp.map((pp => -2 === pp.count ? null : (0, lz.jsx)(Pj, {
            label: pp,
            bindRef: op.bind(pp.key),
            countRef: op.bindCount(pp.key),
            wordsRef: op.bindCount(pp.key, "words")
          }, pp.key)))
        })
      })),
      uj = {
        read: () => !0,
        write: () => {}
      };

    function Yj(pp) {
      return `${pp[0]},${pp[1]},${pp[2]}`
    }

    function xj(pp) {
      let [op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp, bp] = pp;
      const jp = void 0 === lp || void 0 === bp ? function(pp) {
        return [Math.floor((pp - 1) / 2), 0]
      }(zp) : [lp, bp];
      return {
        kind: 0 === ap ? "reactor" : "battery",
        box: mg([op, gp, Zp], Tp, zp, Op, Dp, jp),
        formed: 1 === Bp,
        level: Ip
      }
    }
    class Qj {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uj;
        this.guideSetting = pp, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = pp.read()
      }
      hl(pp) {
        var op;
        const gp = new Map;
        for (const Zp of pp.baf2RxPlanList) {
          const pp = xj(Zp);
          gp.set(Yj(pp.box.ctrl), pp)
        }
        this.plans = gp, this.layouts = new Map((null !== (op = pp.baf2RxLayouts) && void 0 !== op ? op : []).map((pp => {
          let [op, gp, Zp, Tp] = pp;
          return [Yj([op, gp, Zp]), Tp]
        }))), this.predicted.clear(), pp.baf2RxFormedAt && (this.formed = {
          ctrl: pp.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const Zp of [...this.startersOff]) {
          const pp = gp.get(Zp);
          pp && !pp.formed || this.startersOff.delete(Zp)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((pp => this.planByKey(pp)))
      }
      planAt(pp) {
        return this.planByKey(Yj(pp))
      }
      predictSize(pp, op) {
        this.predicted.set(Yj(pp), op), this.changed()
      }
      unpredict(pp) {
        this.predicted.delete(Yj(pp)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(pp) {
        var op;
        const gp = Yj(pp);
        return this.predicted.has(gp) ? null : null !== (op = this.layouts.get(gp)) && void 0 !== op ? op : null
      }
      showsStarter(pp) {
        return !this.startersOff.has(Yj(pp))
      }
      setStarter(pp, op) {
        const gp = Yj(pp);
        op ? this.startersOff.delete(gp) : this.startersOff.add(gp), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(pp) {
        this.guide = pp, this.guideSetting.write(pp), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(pp) {
        const op = this.plans.get(pp);
        if (!op) return null;
        const gp = this.predicted.get(pp);
        return gp ? {
          ...op,
          box: cg(op.box, op.kind, gp[0], gp[1], gp[2])
        } : op
      }
      changed() {
        this.version++;
        for (const pp of this.listeners) pp()
      }
    }
    var Ej = gp(937),
      hj = gp(65295);

    function tj(pp, op) {
      const gp = pp.w - 2,
        Zp = pp.d - 2;
      return 1 === function(pp, op, gp, Zp) {
        const [Tp, zp, Op] = pp;
        if (Number(Tp <= 2) + Number(zp <= 2) + Number(Op <= 2) >= 2) return function(pp, op, gp) {
          return (pp + op + gp) % 2 === 0 ? 1 : 3
        }(op, gp, Zp);
        const [Dp, ap] = Tp >= zp && Tp >= Op ? [gp, Zp] : zp >= Op ? [op, Zp] : [op, gp];
        return Dp % 2 === 0 && ap % 2 === 0 ? 1 : 3
      }([gp, pp.h - 2, Zp], op % gp, Math.floor(op / (gp * Zp)), Math.floor(op / gp) % Zp) ? "rod" : "channel"
    }

    function ej(pp, op, gp) {
      if ("reactor" !== pp.kind || pp.formed || !op) return !1;
      const Zp = Pg(pp.box);
      for (let Tp = 0; Tp < Zp; Tp++) {
        const pp = gp(Tp);
        if (null !== pp && Sg(pp)) return !1
      }
      return !0
    }

    function fj(pp, op, gp, Zp, Tp) {
      var zp;
      let Op = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Dp = Eg(pp.box, op),
        ap = fg(pp.kind, Dp, gp);
      if ("wrong" === ap || "blocked" === ap) return "wrong";
      if (!Tp) return null;
      if ("inside" === Dp && "reactor" === pp.kind && "Air" === Rg(gp)) {
        if (null !== Op) {
          var Bp;
          const gp = Ml[nl(Op, hg(pp.box, op))];
          return gp && null !== (Bp = Oa(gp)) && void 0 !== Bp ? Bp : null
        }
        if (Zp) return tj(pp.box, hg(pp.box, op))
      }
      if ("missing" !== ap) return null;
      const Ip = Kg(pp.kind, Dp);
      return null === Ip ? null : null !== (zp = Oa(Ip)) && void 0 !== zp ? zp : null
    }
    const Kj = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Nj(pp, op, gp) {
      const Zp = gp => {
        const Zp = op(xg(pp.box, gp));
        return null !== Zp && function(pp, op) {
          return "reactor" !== pp.kind || op !== ug(pp.box) && "inside" !== Eg(pp.box, op)
        }(pp, gp) && "ok" !== fg(pp.kind, Eg(pp.box, gp), Zp)
      };
      if (gp) {
        const zp = Qg(pp.box, [Math.floor(gp[0]), Math.floor(gp[1]), Math.floor(gp[2])]);
        if (zp >= 0 && (Zp(zp) || (Tp = zp, "reactor" === pp.kind && "inside" === Eg(pp.box, Tp) && "Air" === op(xg(pp.box, Tp))))) return zp
      }
      var Tp;
      const zp = Pg(pp.box);
      for (let Op = 0; Op < zp; Op++)
        if (Zp(Op)) return Op;
      return -1
    }

    function pq(pp, op) {
      return Math.floor(op / (pp.w * pp.d))
    }

    function oq(pp, op, gp) {
      return gp >= 0 && pq(pp, op) > pq(pp, gp)
    }

    function gq(pp, op) {
      return op >= 0 && pp.h >= 3 && pq(pp, op) === pp.h - 1
    }

    function Zq(pp) {
      const op = Rg(pp);
      return op === lg || "Collider" === op || "Laser" === op || op.startsWith("_Collider ")
    }

    function Tq(pp, op, gp, Zp) {
      if (Zp(pp)) return null;
      if (!Kj.every((op => {
          let [Zp, Tp, zp] = op;
          const Op = gp([pp[0] + Zp, pp[1] + Tp, pp[2] + zp]);
          return null !== Op && !kg("reactor", Op) && "reactor" !== Fg(Op)
        }))) return null;
      const Tp = Mg("reactor").min,
        zp = mg([pp[0], pp[1], pp[2]], function(pp, op) {
          const gp = op[0] - (pp[0] + .5),
            Zp = op[2] - (pp[2] + .5);
          return Math.abs(gp) >= Math.abs(Zp) ? gp >= 0 ? 2 : 4 : Zp >= 0 ? 1 : 3
        }(pp, op), Tp, Tp, Tp, Wg("reactor", Tp)),
        Op = ug(zp);
      let Dp = !0;
      for (let ap = 0; ap < Pg(zp) && Dp; ap++) {
        if (ap === Op) continue;
        const pp = xg(zp, ap),
          op = gp(pp);
        Dp = !Zp(pp) && (null === op || !Zq(op))
      }
      return {
        box: zp,
        fits: Dp
      }
    }
    const zq = za,
      Oq = "baf2Goal",
      Dq = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      aq = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      Bq = .4;

    function Iq(pp, op) {
      let [gp, Zp, Tp] = pp;
      const zp = (0, hj.r)([gp - .02, Zp - .02, Tp - .02], [gp + 1.02, Zp + 1.02, Tp + 1.02], .07);
      return op && (zp.push([
        [gp + .5, Zp + 1 + .7, Tp + .5],
        [.08, 1.4, .08]
      ]), zp.push([
        [gp + .5, Zp + 1 + 1.4 + .2, Tp + .5],
        [Bq, Bq, Bq]
      ])), zp
    }

    function lq(pp, op) {
      let [gp, Zp, Tp] = op;
      return pp.isBlockInLoadedChunk(gp, Zp, Tp) ? pp.blockIdToBlockName(pp.getBlockId(gp, Zp, Tp)) : null
    }
    let bq = null;
    const jq = new Set;
    let qq = null;

    function Cq(pp) {
      bq = pp;
      for (const op of jq) op(pp)
    }
    class iq {
      constructor(pp) {
        var op;
        this.plans = pp, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (op = pp => {
          var op, gp;
          this.setGoal(null !== (op = null === pp || void 0 === pp ? void 0 : pp.goal) && void 0 !== op ? op : null, null !== (gp = null === pp || void 0 === pp ? void 0 : pp.startsBattery) && void 0 !== gp && gp)
        }, qq ??= [ST.e.subscribe("setDirectionArrow", (pp => {
          let {
            id: op,
            position: gp,
            text: Zp
          } = pp;
          op === Oq && Cq({
            goal: [Math.floor(gp[0]), Math.floor(gp[1]), Math.floor(gp[2])],
            startsBattery: JSON.stringify(null !== Zp && void 0 !== Zp ? Zp : null).includes("arrowStartBattery")
          })
        })), ST.e.subscribe("clearDirectionArrow", (pp => {
          let {
            id: op
          } = pp;
          null !== op && op !== Oq || Cq(null)
        }))], jq.add(op), op(bq), () => {
          jq.delete(op)
        })
      }
      onAfterRender(pp, op) {
        const gp = performance.now();
        if (this.cues.length > 0) {
          const op = .55 + .45 * Math.sin(gp / 1100 * Math.PI * 2);
          for (const gp of this.cues) pp.setGameMesh(gp, {
            visibility: op
          })
        }
        if (gp - this.lastCheckMs < 150) return;
        this.lastCheckMs = gp;
        const Zp = this.plans.all().filter((pp => {
            const [gp, Zp, Tp] = pp.box.ctrl;
            return (!pp.formed || null !== this.plans.layoutOf(pp.box.ctrl)) && (gp - op[0]) ** 2 + (Zp - op[1]) ** 2 + (Tp - op[2]) ** 2 <= 2304
          })),
          Tp = function(pp, op) {
            const gp = Ej.e.dl,
              Zp = new Map;
            for (const zp of op) {
              const op = xg(zp.box, 0),
                Op = xg(zp.box, Pg(zp.box) - 1),
                Dp = [Math.min(op[0], Op[0]), Math.min(op[1], Op[1]), Math.min(op[2], Op[2])].map((pp => Math.floor(pp / gp))),
                ap = [Math.max(op[0], Op[0]), Math.max(op[1], Op[1]), Math.max(op[2], Op[2])].map((pp => Math.floor(pp / gp)));
              for (let gp = Dp[0]; gp <= ap[0]; gp++)
                for (let op = Dp[1]; op <= ap[1]; op++)
                  for (let zp = Dp[2]; zp <= ap[2]; zp++) {
                    var Tp;
                    Zp.set(`${gp},${op},${zp}`, null !== (Tp = pp.getChunkVersion(gp, op, zp)) && void 0 !== Tp ? Tp : -1)
                  }
            }
            return Zp
          }(pp, Zp);
        this.plans.getVersion() === this.storeVersion && (function(pp, op) {
          if (pp.size !== op.size) return !1;
          for (const [gp, Zp] of pp)
            if (op.get(gp) !== Zp) return !1;
          return !0
        }(Tp, this.chunkVersions) || gp - this.lastRescanMs < 600) || (this.lastRescanMs = gp, this.storeVersion = this.plans.getVersion(), this.chunkVersions = Tp, this.redraw(pp, Zp))
      }
      dispose(pp) {
        this.unwatch(), bq = null, this.clearMeshes(pp), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(pp, op) {
        var gp;
        (null === pp || void 0 === pp ? void 0 : pp.join()) === (null === (gp = this.goal) || void 0 === gp ? void 0 : gp.join()) && op === this.startsBattery || (this.goal = pp, this.startsBattery = op, this.storeVersion = -1)
      }
      redraw(pp, op) {
        const gp = op => lq(pp, op),
          Zp = new Map,
          Tp = [],
          zp = this.plans.guideOn();
        for (const Bp of op) {
          const pp = zp && ej(Bp, this.plans.showsStarter(Bp.box.ctrl), (pp => gp(xg(Bp.box, pp)))),
            op = "reactor" === Bp.kind ? this.plans.layoutOf(Bp.box.ctrl) : null,
            Op = zp && !Bp.formed ? Nj(Bp, gp, this.goal) : -1;
          Op >= 0 && Tp.push([xg(Bp.box, Op), gq(Bp.box, Op)]);
          const Dp = Pg(Bp.box);
          for (let Tp = 0; Tp < Dp; Tp++) {
            const Dp = xg(Bp.box, Tp),
              ap = gp(Dp),
              Ip = null === ap ? null : fj(Bp, Tp, ap, pp, zp, op);
            if (null !== Ip) {
              const pp = "wrong" !== Ip && oq(Bp.box, Tp, Op),
                op = pp ? `${Ip}Dim` : Ip;
              let gp = Zp.get(op);
              gp || (gp = {
                draw: {
                  ghost: Ip,
                  dim: pp
                },
                list: []
              }, Zp.set(op, gp)), gp.list.push(Dp)
            }
          }
        }
        if (zp && this.startsBattery && this.goal) {
          const [pp, op, Tp] = this.goal, zp = [];
          for (const [Zp, Op, Dp] of Dq) {
            const ap = [pp + Zp, op + Op, Tp + Dp];
            "Air" === gp(ap) && zp.push(ap)
          }
          if (zp.length > 0) {
            var Op;
            const pp = null !== (Op = Zp.get("cell")) && void 0 !== Op ? Op : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            pp.list.push(...zp), Zp.set("cell", pp)
          }
        }
        const Dp = [...Zp.keys()].sort(),
          ap = [...Dp.map((pp => `${pp}:${Zp.get(pp).list.join(";")}`)), `cue:${Tp.join(";")}`].join("|");
        if (ap !== this.shownKey) {
          this.shownKey = ap, this.clearMeshes(pp);
          for (const op of Dp) {
            const {
              draw: gp,
              list: Tp
            } = Zp.get(op);
            this.meshes.push(this.build(pp, gp, Tp))
          }
          for (const [op, gp] of Tp) this.cues.push((0, hj.n)(pp, Iq(op, gp), aq))
        }
      }
      build(pp, op, gp) {
        let {
          ghost: Zp,
          dim: Tp
        } = op;
        const {
          size: zp,
          colour: Op,
          alpha: Dp
        } = zq[Zp], ap = gp[0], Bp = [], Ip = [];
        for (const [lp, bp, jp] of gp)(0, hj.j)(Bp, Ip, [lp - ap[0] + .5, bp - ap[1] + .5, jp - ap[2] + .5], [zp, zp, zp]);
        return pp.createGameMesh({
          positions: Bp,
          indices: Ip
        }, {
          rgb: Op,
          alpha: Dp * (Tp ? .3 : 1)
        }, ap)
      }
      clearMeshes(pp) {
        for (const op of [...this.meshes, ...this.cues]) pp.disposeGameMesh(op);
        this.meshes = [], this.cues = []
      }
    }
    const Uq = [.56, .83, 1],
      rq = [1, .3, .25];
    class dq {
      constructor(pp) {
        this.plans = pp, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(pp, op, gp) {
        var Zp;
        const Tp = performance.now();
        if (Tp - this.lastCheckMs < 150) return;
        this.lastCheckMs = Tp;
        const zp = op => lq(pp, op),
          Op = null === (Zp = pp.xG(op)) || void 0 === Zp ? void 0 : Zp.name,
          Dp = Op && "Reactor Frame" === Rg(Op) ? pp.getTargetedBlock() : null,
          ap = Dp ? [Dp.aj[0], Dp.aj[1], Dp.aj[2]] : null,
          Bp = null !== ap && "Air" === zp(ap) && ap.every(((pp, op) => Math.abs(pp + .5 - gp[op]) <= 8)) ? Tq(ap, gp, zp, (pp => this.inPlan(pp))) : null,
          Ip = Bp ? `${Bp.box.ctrl.join()}|${Bp.box.rot}|${Bp.fits}` : "";
        Ip !== this.shownKey && this.show(pp, Ip, Bp)
      }
      dispose(pp) {
        this.clear(pp), this.shownKey = ""
      }
      inPlan(pp) {
        return this.plans.all().some((op => Qg(op.box, pp) >= 0))
      }
      show(pp, op, gp) {
        if (this.clear(pp), this.shownKey = op, !gp) return;
        const {
          box: Zp,
          fits: Tp
        } = gp, zp = Tp ? Uq : rq, {
          lo: Op,
          hi: Dp
        } = ba(Zp);
        this.meshes.push((0, hj.n)(pp, (0, hj.r)(Op, Dp, .05), {
          rgb: zp,
          alpha: 1
        }));
        const ap = [],
          Bp = xg(Zp, 0)[1];
        for (let Ip = 0; Ip < Zp.w * Zp.d; Ip++) {
          const [pp, , op] = xg(Zp, Ip);
          ap.push([
            [pp + .5, Bp + .02 + .01, op + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, hj.n)(pp, ap, {
          rgb: zp,
          alpha: .25
        }))
      }
      clear(pp) {
        for (const op of this.meshes) pp.disposeGameMesh(op);
        this.meshes = []
      }
    }
    const Vq = "buildAFactory2Game:";

    function vq(pp, op, gp) {
      const Zp = pp => {
          const [gp, Zp, Tp] = pp.box.ctrl;
          return gp === op[0] && Zp === op[1] && Tp === op[2]
        },
        Tp = pp.find((pp => Zp(pp) || Qg(pp.box, op) >= 0));
      if (!Tp) return null;
      const zp = function(pp, op, gp) {
        const {
          w: Zp,
          h: Tp,
          d: zp
        } = pp.box, Op = "reactor" === pp.kind ? `${Vq}rxTitle` : `${Vq}batTitle`;
        if (pp.formed) return {
          key: `${Vq}lookPlanFormed`,
          kindKey: Op,
          w: Zp,
          h: Tp,
          d: zp,
          count: 0
        };
        let Dp = 0,
          ap = 0;
        for (let Ip = 0; Ip < Pg(pp.box); Ip++) {
          const op = gp(xg(pp.box, Ip)),
            Zp = null === op ? "ok" : fg(pp.kind, Eg(pp.box, Ip), op);
          Dp += "missing" === Zp ? 1 : 0, ap += "wrong" === Zp || "blocked" === Zp ? 1 : 0
        }
        const Bp = function(pp, op, gp) {
          if (op < 0 || null === gp) return;
          const Zp = Eg(pp.box, op),
            Tp = fg(pp.kind, Zp, gp);
          return "blocked" === Tp ? `${Vq}lookWhy_blocked` : "wrong" === Tp ? "ctrl" === Zp ? `${Vq}lookWhy_ctrl` : `${Vq}lookWhy_reactor_${Zp}` : void 0
        }(pp, Qg(pp.box, op), gp([op[0], op[1], op[2]]));
        if (Dp > 0) return {
          key: `${Vq}lookPlanToBuild`,
          kindKey: Op,
          w: Zp,
          h: Tp,
          d: zp,
          count: Dp,
          why: Bp
        };
        if (ap > 0) return {
          key: `${Vq}lookPlanTakeOut`,
          kindKey: Op,
          w: Zp,
          h: Tp,
          d: zp,
          count: ap,
          why: Bp
        };
        return {
          key: "reactor" === pp.kind ? `${Vq}lookPlanNoRods` : `${Vq}lookPlanDone`,
          kindKey: Op,
          w: Zp,
          h: Tp,
          d: zp,
          count: 0
        }
      }(Tp, op, gp);
      return "reactor" === Tp.kind && Zp(Tp) ? {
        ...zp,
        ctrl: !0
      } : zp
    }

    function Sq(pp, op) {
      return pp === op || null !== pp && null !== op && pp.key === op.key && pp.kindKey === op.kindKey && pp.w === op.w && pp.h === op.h && pp.d === op.d && pp.count === op.count && pp.why === op.why && pp.ctrl === op.ctrl
    }

    function Rq() {
      return performance.now()
    }
    class Fq {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rq;
        this.now = pp, this.sentAt = void 0, this.sentAt = pp()
      }
      answered() {
        return this.age() > FT.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class Aq {
      constructor() {
        this.echoes = []
      }
      add(pp) {
        this.echoes = this.echoes.filter((pp => !pp.answered())), this.echoes.push(pp)
      }
      answered() {
        var pp, op;
        return null === (pp = null === (op = this.echoes.at(-1)) || void 0 === op ? void 0 : op.answered()) || void 0 === pp || pp
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((pp => pp.answered()))
      }
      age() {
        var pp, op;
        return null !== (pp = null === (op = this.echoes.at(-1)) || void 0 === op ? void 0 : op.age()) && void 0 !== pp ? pp : null
      }
      clear() {
        this.echoes = []
      }
    }
    class yq {
      constructor(pp) {
        this.send = pp, this.value = null, this.sent = null, this.echoes = new Aq, this.down = !1, this.timer = null
      }
      shown(pp) {
        return null === this.value ? pp : this.down || this.value !== this.sent ? this.value : pp === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), pp) : this.value
      }
      pendingFor(pp) {
        return null !== this.value && this.value === this.sent && pp !== this.value ? this.echoes.age() : null
      }
      assume(pp, op) {
        this.disarm(), this.down = !1, this.value = pp, this.sent = pp, this.echoes.clear(), this.echoes.add(op)
      }
      press() {
        this.down = !0
      }
      drag(pp) {
        this.value = pp, this.arm(this.down ? 1e3 : 400)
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
      arm(pp) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), pp)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class sq {
      constructor() {
        this.pending = new Map
      }
      set(pp, op, gp) {
        var Zp;
        const Tp = null !== (Zp = this.pending.get(pp)) && void 0 !== Zp ? Zp : {
          on: op,
          echoes: new Aq
        };
        Tp.on = op, Tp.echoes.add(gp), this.pending.set(pp, Tp)
      }
      shown(pp) {
        let op = pp;
        for (const [gp, {
            on: Zp,
            echoes: Tp
          }] of this.pending) 0 !== (pp & gp) === Zp && Tp.agreeCounts() || Tp.answered() ? this.pending.delete(gp) : op = Zp ? op | gp : op & ~gp;
        return op
      }
      pendingMask() {
        let pp = 0;
        for (const op of this.pending.keys()) pp |= op;
        return pp
      }
      pendingFor(pp) {
        let op = null;
        for (const [Zp, {
            on: Tp,
            echoes: zp
          }] of this.pending) {
          if (void 0 !== pp && 0 !== (pp & Zp) === Tp) continue;
          const Op = zp.age();
          var gp;
          if (null !== Op) op = Math.max(null !== (gp = op) && void 0 !== gp ? gp : 0, Op)
        }
        return op
      }
      clear() {
        this.pending.clear()
      }
    }
    class Jq {
      constructor() {
        this.dims = null, this.echoes = new Aq, this.unmet = null
      }
      shown(pp) {
        var op;
        return this.dims && (Lq(this.dims, pp) && this.echoes.agreeCounts() || this.echoes.answered()) && (Lq(this.dims, pp) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (op = this.dims) && void 0 !== op ? op : pp
      }
      takeUnmet() {
        const pp = this.unmet;
        return this.unmet = null, pp
      }
      set(pp, op) {
        this.dims = pp, this.echoes.add(op)
      }
      pendingFor(pp) {
        return null === this.dims || pp && Lq(this.dims, pp) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function Lq(pp, op) {
      return pp[0] === op[0] && pp[1] === op[1] && pp[2] === op[2]
    }
    class kq {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rq;
        this.now = pp, this.taps = new Map
      }
      tap(pp, op, gp) {
        return !this.busy(pp) && (this.taps.set(pp, {
          at: this.now(),
          done: op
        }), gp(), !0)
      }
      settle(pp) {
        for (const [op, gp] of [...this.taps]) gp.done(pp) && this.taps.delete(op)
      }
      busy(pp) {
        const op = this.taps.get(pp);
        return !!op && (!(this.now() - op.at >= FT.b) || (this.taps.delete(pp), !1))
      }
      busyIds() {
        const pp = new Set;
        for (const op of [...this.taps.keys()]) this.busy(op) && pp.add(op);
        return pp
      }
      clear() {
        this.taps.clear()
      }
    }

    function Mq() {
      return performance.now()
    }

    function nq(pp) {
      const op = pp.baf2RxNeed.map((pp => {
        let [op, gp] = pp;
        return [op, gp]
      }));
      return JSON.stringify([pp.baf2RxFormed, op, pp.baf2RxBad, pp.baf2RxCells])
    }

    function Xq(pp, op) {
      const gp = 0 !== (op & np),
        Zp = 0 !== (pp.baf2RxFlags & np);
      return !gp || Zp || "running" !== pp.baf2RxState && "idle" !== pp.baf2RxState ? !gp && Zp && "scram" === pp.baf2RxState && pp.baf2RxFuel > 0 ? "idle" : pp.baf2RxState : "scram"
    }

    function mq(pp) {
      return JSON.stringify([pp.baf2BatFormed, pp.baf2BatNeed, pp.baf2BatBad])
    }

    function Wq(pp) {
      return pp.join(",")
    }
    class cq {
      constructor() {
        this.listeners = new Set
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      notify() {
        for (const pp of this.listeners) pp()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class Gq {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(pp, op) {
        this.lastAt = pp, this.lastUntil = pp + op
      }
      answered(pp) {
        return this.lastAt >= pp || pp < this.lastUntil
      }
    }
    class wq {
      constructor(pp, op) {
        this.send = pp, this.now = op, this.hold = new Jq, this.picked = null, this.notTaken = null
      }
      shown(pp) {
        const op = this.hold.shown(pp);
        if (this.hold.takeUnmet() && this.picked) {
          var gp;
          const {
            plans: op,
            ctrl: Zp,
            at: Tp
          } = this.picked;
          this.picked = null, op.unpredict(Zp), null === (gp = this.notTaken) || void 0 === gp || gp.call(this, pp, Tp)
        }
        return op
      }
      pendingFor(pp) {
        return this.hold.pendingFor(pp)
      }
      hb(pp, op, gp) {
        pp.predictSize(op, gp), this.picked = {
          plans: pp,
          ctrl: op,
          at: this.now()
        }, this.send(Mp(op, "plan", ...gp)), this.hold.set(gp, new Fq(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Pq {
      constructor(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Mq;
        this.plans = pp, this.readInterior = op, this.sendRequest = gp, this.now = Zp, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new sq, this.throttle = void 0, this.oneShots = void 0, this.listeners = new cq, this.redraw = null, this.size = new wq(gp, Zp), this.oneShots = new kq(Zp), this.throttle = new yq((pp => this.sendEchoed("throttle", pp)))
      }
      set(pp) {
        !pp.baf2RxOpen && this.raw && Wq(this.raw.baf2RxAt) === Wq(pp.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(pp), this.Zl(pp)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(pp) {
        this.size.notTaken = pp
      }
      resize(pp) {
        this.raw && (this.size.hb(this.plans, this.raw.baf2RxAt, pp), this.Zl(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const pp = this.raw.baf2RxAt;
        this.plans.setStarter(pp, !this.plans.showsStarter(pp)), this.Zl(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Zl(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Zl(this.raw)
      }
      send(pp) {
        if (this.raw) {
          for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
          this.sendRequest(Mp(this.raw.baf2RxAt, pp, ...gp))
        }
      }
      tap(pp, op) {
        this.raw && this.oneShots.tap(pp, function(pp, op) {
          if ("start" === pp) return pp => 0 === (pp.baf2RxFlags & np);
          if ("odConfirm" === pp) return pp => 0 !== (pp.baf2RxFlags & Xp);
          const gp = nq(op);
          return pp => nq(pp) !== gp
        }(pp, this.raw), op) && ("start" === pp && (this.startedAt = this.now()), this.Zl(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(np, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(pp, op) {
        if (!this.raw) return;
        const gp = pp === np ? this.sendEchoed(op ? "scram" : "start") : this.sendEchoed("od", op ? 1 : 0);
        this.flags.set(pp, op, gp), op && pp === np && this.throttle.assume(0, gp), this.Zl(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(pp) {
        this.throttle.drag(pp), this.raw && this.Zl(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Zl(this.raw)
      }
      subscribe(pp) {
        return this.listeners.subscribe(pp)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(pp) {
        for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
        return this.sendRequest(Mp(this.raw.baf2RxAt, pp, ...gp)), new Fq(this.now)
      }
      Zl(pp) {
        var op;
        this.raw = pp;
        const gp = this.flags.shown(pp.baf2RxFlags),
          Zp = {
            ...pp,
            baf2RxFlags: gp,
            baf2RxTarget: this.throttle.shown(pp.baf2RxTarget),
            baf2RxState: Xq(pp, gp)
          },
          Tp = this.size.shown(Zp.baf2RxDims),
          zp = this.throttle.pendingFor(),
          Op = [this.throttle.pendingFor(pp.baf2RxTarget), this.flags.pendingFor(pp.baf2RxFlags), this.size.pendingFor(pp.baf2RxDims)].some((pp => null !== pp)),
          Dp = this.oneShots.busyIds(),
          ap = Zp.baf2RxAt;
        let Bp, Ip, lp = null,
          bp = [Math.max(0, Tp[0] - 2), Math.max(0, Tp[1] - 2), Math.max(0, Tp[2] - 2)];
        if (Zp.baf2RxFormed) {
          const [pp, op, gp] = Zp.baf2RxDims;
          bp = [Math.max(0, pp - 2), Math.max(0, op - 2), Math.max(0, gp - 2)], Bp = Array.from(Zp.baf2RxCells, Number), Ip = `${bp.join(",")}:${Zp.baf2RxCells}`
        } else {
          var jp;
          const pp = null === (jp = this.plans.planAt(ap)) || void 0 === jp ? void 0 : jp.box,
            op = pp ? cg(pp, "reactor", ...Tp) : mg(ap, 1, ...Tp, Wg("reactor", Tp[0])),
            gp = this.readInterior(op);
          lp = XD(bp, gp), Bp = gp, Ip = `${bp.join(",")}:${gp.join("")}`
        }(null === (op = this.looksOf) || void 0 === op ? void 0 : op.key) !== Ip && (this.looksOf = {
          key: Ip,
          looks: PD(bp, Bp)
        }), this.view = {
          status: Zp,
          dims: Tp,
          plan: lp,
          inner: bp,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(ap),
          odConfirmed: this.odConfirmed || 0 !== (Zp.baf2RxFlags & Pp),
          guide: this.plans.guideOn(),
          throttlePending: null !== zp,
          pendingFlags: this.flags.pendingMask(),
          busy: Dp,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (Op || Dp.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Zl(this.raw)
        }), 250))
      }
    }
    class Hq {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Mq;
        this.plans = pp, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new cq, this.redraw = null, this.size = new wq(op, gp), this.oneShots = new kq(gp)
      }
      set(pp) {
        !pp.baf2BatOpen && this.view && Wq(this.view.status.baf2BatAt) === Wq(pp.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(pp), this.Zl(pp)
      }
      tap(pp, op) {
        if (!this.view) return;
        const gp = mq(this.view.status);
        this.oneShots.tap(pp, (pp => mq(pp) !== gp), op) && this.Zl(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(pp) {
        this.size.notTaken = pp
      }
      resize(pp) {
        this.view && (this.size.hb(this.plans, this.view.status.baf2BatAt, pp), this.Zl(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Zl(this.view.status)
      }
      subscribe(pp) {
        return this.listeners.subscribe(pp)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Zl(pp) {
        const op = this.size.shown(pp.baf2BatDims),
          gp = this.oneShots.busyIds();
        this.view = {
          status: pp,
          dims: op,
          capacity: oa(op, pp.baf2BatDims) ? pp.baf2BatCapacity : YD(...op),
          guide: this.plans.guideOn(),
          busy: gp
        }, this.listeners.notify(), gp.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Zl(this.view.status)
        }), 250))
      }
    }
    const uq = "buildAFactory2Game:";

    function Yq() {
      var pp;
      const op = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!op) return null;
      const gp = op.querySelector(".ExitButton");
      return function(pp, op) {
        const gp = op ? op.left - 8 : pp.right;
        return {
          left: pp.left,
          top: pp.top,
          width: Math.max(0, gp - pp.left),
          height: pp.height
        }
      }(op.getBoundingClientRect(), null !== (pp = null === gp || void 0 === gp ? void 0 : gp.getBoundingClientRect()) && void 0 !== pp ? pp : null)
    }
    const xq = (0, Zp.memo)((function(pp) {
      let {
        store: op
      } = pp;
      const {
        t: gp
      } = (0, iT.D)(), [Tp, zp] = (0, Zp.useState)((() => op.get())), [Op, Dp] = (0, Zp.useState)((() => performance.now()));
      (0, Zp.useEffect)((() => (zp(op.get()), op.subscribe((() => {
        zp(op.get()), Dp(performance.now())
      })))), [op]);
      const {
        alarm: ap,
        boomAt: Bp
      } = Tp, Ip = null !== ap && null !== ap.secs, [lp, bp] = (0, Zp.useState)(null);
      (0, Zp.useEffect)((() => {
        if (!Ip) return;
        bp(Yq());
        const pp = setInterval((() => {
          Dp(performance.now()), bp(Yq())
        }), 250);
        return () => {
          clearInterval(pp)
        }
      }), [Ip]);
      const [jp, qp] = (0, Zp.useState)(!1);
      return (0, Zp.useEffect)((() => {
        if (Bp === -1 / 0) return;
        qp(!0);
        const pp = setTimeout((() => {
          qp(!1)
        }), 1300);
        return () => {
          clearTimeout(pp)
        }
      }), [Bp]), (0, lz.jsxs)(lz.Fragment, {
        children: [null !== ap && (0, lz.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: gp(ap.hot ? `${uq}rxAlarmSiren` : `${uq}rxAlarmDamaged`, {
            amount: String(ap.damage)
          })
        }), null !== ap && null !== ap.secs && (0, lz.jsx)("div", {
          className: lp ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== lp && void 0 !== lp ? lp : void 0,
          "aria-live": "assertive",
          children: gp(`${uq}rxAlarmCountdown`, {
            amount: String((Cp = ap.secs, ip = Op - ap.receivedAt, Math.max(1, Math.ceil(Cp - ip / 1e3))))
          })
        }), jp && (0, lz.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Cp, ip
    }));
    class Qq {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      hl(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const gp = pp.baf2RxAlarmAt.join(",");
        let Zp = this.snapshot.boomAt;
        if (pp.baf2RxAlarmBoom) this.byReactor.delete(gp), Zp = op;
        else if (pp.baf2RxAlarmDamage <= 0) this.byReactor.delete(gp);
        else {
          var Tp;
          this.byReactor.set(gp, {
            damage: pp.baf2RxAlarmDamage,
            secs: null !== (Tp = pp.baf2RxAlarmSecs) && void 0 !== Tp ? Tp : null,
            hot: !0 === pp.baf2RxAlarmHot,
            receivedAt: op
          })
        }
        this.Zl(Zp)
      }
      retain(pp) {
        let op = !1;
        for (const gp of [...this.byReactor.keys()]) pp.has(gp) || (this.byReactor.delete(gp), op = !0);
        op && this.Zl(this.snapshot.boomAt)
      }
      has(pp) {
        return this.byReactor.has(pp)
      }
      get() {
        return this.snapshot
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Zl(pp) {
        let op = null;
        for (const gp of this.byReactor.values())(!op || gp.damage > op.damage) && (op = gp);
        this.snapshot = {
          alarm: op,
          boomAt: pp
        };
        for (const gp of this.listeners) gp()
      }
    }
    const Eq = {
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

    function hq(pp) {
      return [pp[0], pp[1], pp[2]]
    }

    function tq(pp) {
      return `${pp[0]},${pp[1]},${pp[2]}`
    }
    class eq {
      constructor(pp) {
        if (this.plans = pp, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var pp;
            return {
              active: this.glows.flatMap((pp => {
                let {
                  record: op
                } = pp;
                return op ? [op] : []
              })),
              log: [...null !== (pp = this.devLog) && void 0 !== pp ? pp : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var pp;
        return null !== (pp = this.devLog) && void 0 !== pp ? pp : []
      }
      check(pp, op, gp) {
        const Zp = new Set(op.map((pp => tq(pp.box.ctrl))));
        for (const Op of function(pp, op) {
            const gp = [],
              Zp = new Map(pp);
            pp.clear();
            for (const Tp of op) {
              const op = Yj(Tp.box.ctrl),
                zp = Tp.formed ? Tp.level : 0;
              pp.set(op, zp), zp > 0 && 0 === Zp.get(op) && gp.push(Tp)
            }
            return gp
          }(this.levels, this.plans.all())) Zp.has(tq(Op.box.ctrl)) && this.show(pp, Op, "on", gp);
        const Tp = this.plans.lastFormed();
        if (null === Tp || Tp.receivedAt <= this.flashedAt) return null;
        this.flashedAt = Tp.receivedAt;
        const zp = function(pp, op) {
          var gp;
          const Zp = Yj(pp);
          return null !== (gp = op.find((pp => Yj(pp.box.ctrl) === Zp))) && void 0 !== gp ? gp : null
        }(Tp.ctrl, op);
        return zp && this.show(pp, zp, "formed", gp), zp
      }
      fade(pp, op) {
        0 !== this.glows.length && (this.glows = this.glows.filter((gp => {
          let {
            mesh: Zp,
            glow: Tp,
            startMs: zp,
            record: Op
          } = gp;
          const Dp = (op - zp) / Eq[Tp].ms;
          return Dp >= 1 ? (pp.disposeGameMesh(Zp), Op && (Op.endMs = op), !1) : (pp.setGameMesh(Zp, {
            visibility: "formed" === Tp ? 1 - Dp : Math.sin(Math.PI * Dp)
          }), !0)
        })))
      }
      dispose(pp) {
        for (const {
            mesh: gp
          }
          of this.glows) pp.disposeGameMesh(gp);
        this.glows = [], this.levels.clear();
        const op = "undefined" !== typeof window ? window : null;
        (null === op || void 0 === op ? void 0 : op.baf2Glows) === this.devAccessor && delete op.baf2Glows
      }
      show(pp, op, gp, Zp) {
        const {
          lo: Tp,
          hi: zp
        } = ba(op.box);
        let Op = null;
        this.devLog && (Op = {
          glow: gp,
          ctrl: hq(op.box.ctrl),
          lo: hq(Tp),
          hi: hq(zp),
          startMs: Zp,
          endMs: null
        }, this.devLog.push(Op), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(pp, gp, (0, hj.r)(Tp, zp, Eq[gp].thick)),
          glow: gp,
          startMs: Zp,
          record: Op
        })
      }
      build(pp, op, gp) {
        const Zp = (0, hj.n)(pp, gp, {
          rgb: Eq[op].colour,
          alpha: 1
        });
        return pp.setGameMesh(Zp, {
          visibility: 0
        }), Zp
      }
    }
    const fq = 1 / .6,
      Kq = {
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
        blendMode: CD.e.Standard,
        soft: !0
      },
      Nq = {
        ...Kq,
        size: [.25, .4],
        count: 2
      };

    function pC(pp) {
      return {
        colours: [pp, pp],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: CD.e.Add,
        soft: !1
      }
    }
    const oC = pC([150, 225, 255]),
      gC = pC([185, 145, 255]),
      ZC = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function TC(pp) {
      const op = yo[pp];
      return null === op.fuelSlot || fo(op) ? ZC.includes(pp) ? gC : oC : Kq
    }
    const zC = {
        kind: "smokePuff"
      },
      OC = [.2, .025, .2];

    function DC(pp, op) {
      const [
        [gp, Zp, Tp],
        [zp, Op, Dp]
      ] = pp.colours;
      return {
        texture: pp.soft ? zC : "square_particle",
        capacity: op,
        minLifeTime: pp.life[0] / fq,
        maxLifeTime: pp.life[1] / fq,
        minEmitPower: pp.power[0] * fq,
        maxEmitPower: pp.power[1] * fq,
        minSize: pp.size[0],
        maxSize: pp.size[1],
        emitRate: 0,
        gravity: [0, pp.lift * fq * fq, 0],
        dir1: [-pp.spread, 1, -pp.spread],
        dir2: [pp.spread, 1, pp.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [gp, Zp, Tp, pp.alpha],
          maxColor: [zp, Op, Dp, pp.alpha]
        }, {
          timeFraction: 1,
          minColor: [gp, Zp, Tp, 0],
          maxColor: [zp, Op, Dp, 0]
        }],
        blendMode: pp.blendMode
      }
    }
    class aC {
      constructor(pp) {
        this.fixed = pp, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(pp, op, gp) {
        var Zp;
        if (gp === this.lastFrame) return !1;
        this.lastFrame = gp;
        const Tp = this.at;
        Tp[0] = op[0] + .5, Tp[1] = op[1] + 1.025, Tp[2] = op[2] + .5;
        const zp = null !== (Zp = this.fixed) && void 0 !== Zp ? Zp : Dp() ? Nq : Kq;
        let Op = this.particles.get(zp);
        return Op || (Op = pp.createParticles(function(pp) {
          return DC(pp, Math.ceil(12 * pp.count * pp.life[1]) + pp.count)
        }(zp), {
          pos: Tp,
          half: OC
        }), this.particles.set(zp, Op)), Op.moveTo(Tp), Op.emit(zp.count), !0
      }
      dispose() {
        for (const pp of this.particles.values()) pp.stop();
        this.particles.clear()
      }
    }
    class BC {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(pp) {
        this.indexed = !0;
        for (const op of Vo) {
          const gp = TC(op);
          for (let Zp = 1; Zp <= 4; Zp++) {
            const Tp = pp.blockNameToBlockId(`${op}|meta|rot${Zp}|Running`, !0);
            if (null === Tp) continue;
            let zp = this.pufferIndexByStyle.get(gp);
            void 0 === zp && (zp = this.pufferList.push(new aC(gp === Kq ? null : gp)) - 1, this.pufferIndexByStyle.set(gp, zp)), this.pufferIndexById[Tp] = zp + 1
          }
        }
      }
      onAfterRender(pp, op) {
        this.indexed || this.index(pp);
        const gp = performance.now(),
          Zp = 0 === this.lastMs ? 0 : Math.min(gp - this.lastMs, 250) / 1e3;
        this.lastMs = gp, this.frame++, pp.particlesEnabled() ? (this.scan(pp, op), this.puff(pp, Zp)) : this.sources = []
      }
      dispose() {
        for (const pp of this.pufferList) pp.dispose();
        this.sources = [], this.found = []
      }
      scan(pp, op) {
        0 === this.scanRow && (this.origin = [Math.floor(op[0]) - 12, Math.floor(op[1]) - 6, Math.floor(op[2]) - 12]);
        const gp = Math.min(this.scanRow + 16, 325),
          [Zp, Tp, zp] = this.origin,
          Op = this.hits;
        Op.length = 0;
        for (let Dp = this.scanRow; Dp < gp; Dp++) {
          const op = Zp + Dp % 25,
            gp = Tp + Math.floor(Dp / 25);
          pp.scanBlocks(op, gp, zp, op + 1, gp + 1, zp + 25, this.pufferIndexById, Op)
        }
        for (let Dp = 0; Dp < Op.length; Dp += 4) {
          const pp = Op[Dp + 3];
          this.found.push({
            pos: [Op[Dp], Op[Dp + 1], Op[Dp + 2]],
            SO: pp,
            puffer: this.pufferList[this.pufferIndexById[pp] - 1]
          })
        }
        this.scanRow = gp, 325 === gp && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(pp, op) {
        const gp = this.sources.length;
        if (0 !== gp) {
          this.budget = Math.min(this.budget + Math.min(gp / 1.2, 12) * op, 2);
          for (let op = 0; op < gp && this.budget >= 1; op++) {
            const op = this.sources[this.cursor % gp];
            this.cursor = (this.cursor + 1) % gp, pp.getBlockId(op.pos[0], op.pos[1], op.pos[2]) === op.SO && (op.puffer.puff(pp, op.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const IC = {
        ...pC([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      lC = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function bC(pp) {
      return 0 === pp.spots.length ? 0 : Math.min(1 * pp.level, 4)
    }

    function jC(pp) {
      return 0 === pp.glass.length ? 0 : Math.min(.75 * pp.level, 3)
    }

    function qC(pp) {
      return `${pp.ctrl.join(",")}:${pp.rot}:${pp.cu},${pp.cv}:${pp.w},${pp.h},${pp.d}`
    }

    function CC(pp, op) {
      const gp = op.w - 2,
        Zp = op.h - 2,
        Tp = op.d - 2,
        zp = [];
      for (let Op = 0; Op < gp * Zp * Tp; Op++) {
        const Dp = Op % gp,
          ap = Math.floor(Op / gp) % Tp,
          Bp = Math.floor(Op / (gp * Tp));
        if (Dp > 0 && Dp < gp - 1 && ap > 0 && ap < Tp - 1 && Bp > 0 && Bp < Zp - 1) continue;
        const Ip = xg(op, tg(op, Op)),
          lp = lq(pp, Ip);
        if (null !== lp && "Fuel Rod" === Rg(lp))
          for (const op of lC) {
            const gp = [Ip[0] + op[0], Ip[1] + op[1], Ip[2] + op[2]];
            UC(pp, gp) && zp.push(rC(gp, op))
          }
      }
      return zp
    }

    function iC(pp, op) {
      const {
        lo: gp,
        hi: Zp
      } = ba(op), Tp = [];
      for (let zp = gp[0]; zp < Zp[0]; zp++)
        for (let op = gp[1]; op < Zp[1]; op++) {
          const Op = zp === gp[0] || zp === Zp[0] - 1 || op === gp[1] || op === Zp[1] - 1 ? 1 : Math.max(1, Zp[2] - 1 - gp[2]);
          for (let Dp = gp[2]; Dp < Zp[2]; Dp += Op) {
            const Op = [zp, op, Dp];
            if (!UC(pp, Op)) continue;
            const ap = zp === gp[0] ? lC[1] : zp === Zp[0] - 1 ? lC[0] : Dp === gp[2] ? lC[5] : Dp === Zp[2] - 1 ? lC[4] : op === gp[1] ? lC[3] : lC[2];
            Tp.push(rC(Op, ap))
          }
        }
      return Tp
    }

    function UC(pp, op) {
      const gp = lq(pp, op);
      return null !== gp && "Reactor Glass" === Rg(gp)
    }

    function rC(pp, op) {
      return [
        [pp[0] + .5 + .55 * op[0], pp[1] + .5 + .55 * op[1], pp[2] + .5 + .55 * op[2]],
        [0 === op[0] ? .4 : .02, 0 === op[1] ? .4 : .02, 0 === op[2] ? .4 : .02]
      ]
    }
    class dC {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(pp, op, gp, Zp) {
        const Tp = [],
          zp = new Set;
        for (const Bp of op) {
          var Op, Dp, ap;
          const {
            box: op
          } = Bp;
          if ("reactor" !== Bp.kind || Bp.level <= 0 || (op.ctrl[0] - gp[0]) ** 2 + (op.ctrl[1] - gp[1]) ** 2 + (op.ctrl[2] - gp[2]) ** 2 > 576) continue;
          const Ip = qC(op);
          zp.add(Ip);
          let lp = this.spots.get(Ip);
          if ((!lp || Zp - lp.at > 3e3) && (lp = {
              at: Zp,
              spots: CC(pp, op),
              glass: iC(pp, op)
            }, this.spots.set(Ip, lp)), 0 === lp.spots.length && 0 === lp.glass.length) continue;
          const bp = this.sparking.find((pp => pp.key === Ip));
          Tp.push({
            key: Ip,
            level: Bp.level,
            spots: lp.spots,
            glass: lp.glass,
            budget: null !== (Op = null === bp || void 0 === bp ? void 0 : bp.budget) && void 0 !== Op ? Op : 0,
            cursor: null !== (Dp = null === bp || void 0 === bp ? void 0 : bp.cursor) && void 0 !== Dp ? Dp : 0,
            glassBudget: null !== (ap = null === bp || void 0 === bp ? void 0 : bp.glassBudget) && void 0 !== ap ? ap : 0
          })
        }
        for (const Bp of this.spots.keys()) zp.has(Bp) || this.spots.delete(Bp);
        this.sparking = Tp
      }
      emit(pp, op, gp) {
        var Zp;
        if (0 === this.sparking.length || !pp.particlesEnabled() || gp === this.lastFrame) return;
        this.lastFrame = gp;
        let Tp = 0,
          zp = 0;
        for (const qp of this.sparking) Tp += bC(qp), zp += jC(qp);
        const Op = Tp > 8 ? 8 / Tp : 1,
          Dp = zp > 6 ? 6 / zp : 1;
        let ap, Bp = null,
          Ip = null;
        for (const qp of this.sparking) qp.budget = Math.min(qp.budget + bC(qp) * Op * op, 2), qp.budget >= 1 && (!Bp || qp.budget > Bp.budget) && (Bp = qp), qp.glassBudget = Math.min(qp.glassBudget + jC(qp) * Dp * op, 2), qp.glassBudget >= 1 && (!Ip || qp.glassBudget > Ip.glassBudget) && (Ip = qp);
        if (Bp) Bp.budget--, ap = Bp.spots[Bp.cursor++ % Bp.spots.length];
        else {
          if (!Ip) return;
          Ip.glassBudget--, ap = Ip.glass[Math.floor(Math.random() * Ip.glass.length)]
        }
        const [lp, bp] = ap, jp = null !== (Zp = this.emitter) && void 0 !== Zp ? Zp : this.create(pp, lp, bp);
        jp.moveTo(lp, bp), jp.emit(IC.count)
      }
      dispose() {
        var pp;
        null === (pp = this.emitter) || void 0 === pp || pp.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(pp, op, gp) {
        const Zp = Math.ceil(14 * IC.count * IC.life[1]) + IC.count;
        return this.emitter = pp.createParticles(DC(IC, Zp), {
          pos: op,
          half: gp
        }), this.emitter
      }
    }
    const VC = [2, 3.2],
      vC = 1 / 3,
      SC = 1 / .6,
      RC = {
        texture: zC,
        capacity: Math.ceil(18 * VC[1]) + 4,
        minLifeTime: VC[0] / SC,
        maxLifeTime: VC[1] / SC,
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
        blendMode: CD.e.Standard
      };
    class FC {
      constructor(pp) {
        this.plans = pp, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new dC, this.frame = 0, this.outline = new eq(pp)
      }
      onAfterRender(pp, op, gp) {
        const Zp = performance.now(),
          Tp = 0 === this.lastMs ? 0 : Math.min(Zp - this.lastMs, 250) / 1e3;
        if (this.lastMs = Zp, this.outline.fade(pp, Zp), this.puff(pp, Tp, gp), this.sparks.emit(pp, Tp, this.frame++), Zp - this.lastCheckMs < 150) return;
        this.lastCheckMs = Zp;
        const zp = this.plans.all().filter((pp => pp.formed && AC(pp.box.ctrl, gp) <= 4096));
        this.plumes = zp.filter((pp => "reactor" === pp.kind && pp.level > 0)).map((pp => ({
          box: pp.box,
          level: pp.level
        }))), this.updateHums(pp, op, zp, gp), this.sparks.update(pp, zp, gp, Zp), this.chimeFormed(pp, op, zp, Zp)
      }
      dispose(pp) {
        var op;
        this.outline.dispose(pp), null === (op = this.steam) || void 0 === op || op.dispose(), this.steam = null, this.sparks.dispose();
        for (const gp of this.hums.values()) gp.stop();
        this.hums.clear()
      }
      chimeFormed(pp, op, gp, Zp) {
        const Tp = this.outline.check(pp, gp, Zp);
        Tp && pp.playSound(op, "exp_levelup", .6, 1, {
          wp: [Tp.box.ctrl[0] + .5, Tp.box.ctrl[1], Tp.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(pp, op, gp) {
        const Zp = this.plumes;
        if (0 === Zp.length || !pp.particlesEnabled()) return void(this.plumeBudget = 0);
        const Tp = Zp.reduce(((pp, op) => pp + 3 * op.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + Tp * op, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let zp = this.plumeCursor % (Tp / 3);
        this.plumeCursor++;
        let Op = Zp[0];
        for (const lp of Zp) {
          if (zp < lp.level) {
            Op = lp;
            break
          }
          zp -= lp.level
        }
        const {
          lo: Dp,
          hi: ap
        } = ba(Op.box);
        if (function(pp, op, gp) {
            const Zp = Math.max(pp[0] - gp[0], 0, gp[0] - op[0]),
              Tp = Math.max(pp[2] - gp[2], 0, gp[2] - op[2]);
            return Math.hypot(Zp, gp[1] - op[1], Tp)
          }(Dp, ap, gp) < 6 && Math.random() > vC) return;
        const Bp = [(Dp[0] + ap[0]) / 2, ap[1] + .05, (Dp[2] + ap[2]) / 2],
          Ip = [(ap[0] - Dp[0]) / 2 - .5, .05, (ap[2] - Dp[2]) / 2 - .5];
        this.steam ??= pp.createParticles(RC, {
          pos: Bp,
          half: Ip
        }), this.steam.moveTo(Bp, Ip), this.steam.emit(1)
      }
      updateHums(pp, op, gp, Zp) {
        const Tp = new Map;
        for (const Op of gp) "reactor" === Op.kind && Op.level > 0 && AC(Op.box.ctrl, Zp) <= 576 && Tp.set(`${zp=Op.box.ctrl,`${zp[0]},${zp[1]},${zp[2]}`}:${Op.level}`, Op);
        var zp;
        for (const [Op, Dp] of this.hums) Tp.has(Op) || (Dp.stop(), this.hums.delete(Op));
        for (const [Op, Dp] of Tp) {
          if (this.hums.has(Op)) continue;
          const {
            lo: gp,
            hi: Zp
          } = ba(Dp.box), Tp = [(gp[0] + Zp[0]) / 2, gp[1], (gp[2] + Zp[2]) / 2], zp = pp.playSound(op, "rocketEngineLoop", .08 + .06 * Dp.level, .55, {
            wp: Tp,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          zp && this.hums.set(Op, zp)
        }
      }
    }

    function AC(pp, op) {
      return (pp[0] - op[0]) ** 2 + (pp[1] - op[1]) ** 2 + (pp[2] - op[2]) ** 2
    }
    class yC {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      hl(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const Zp = [pp.baf2BombAt[0], pp.baf2BombAt[1], pp.baf2BombAt[2]],
          Tp = pp.baf2BombR;
        if (pp.baf2BombBoom) {
          const pp = Math.hypot(op[0] - Zp[0], op[1] - Zp[1], op[2] - Zp[2]);
          this.Zl({
            fuse: null,
            blast: {
              at: Zp,
              r: Tp,
              receivedAt: gp,
              distance: pp,
              flash: pp <= 3 * Tp
            }
          })
        } else this.Zl({
          ...this.snapshot,
          fuse: pp.baf2BombMs > 0 ? {
            at: Zp,
            r: Tp,
            endsAt: gp + pp.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Zl(pp) {
        this.snapshot = pp;
        for (const op of this.listeners) op()
      }
    }
    const sC = (0, Zp.memo)((function(pp) {
      var op;
      let {
        store: gp
      } = pp;
      const {
        t: Tp
      } = (0, iT.D)(), [zp, Op] = (0, Zp.useState)((() => gp.get())), [Dp, ap] = (0, Zp.useState)((() => performance.now()));
      (0, Zp.useEffect)((() => (Op(gp.get()), gp.subscribe((() => {
        Op(gp.get()), ap(performance.now())
      })))), [gp]);
      const {
        fuse: Bp,
        blast: Ip
      } = zp;
      (0, Zp.useEffect)((() => {
        if (!Bp) return;
        const pp = setInterval((() => {
          ap(performance.now())
        }), 250);
        return () => {
          clearInterval(pp)
        }
      }), [Bp]);
      const [lp, bp] = (0, Zp.useState)(!1);
      (0, Zp.useEffect)((() => {
        if (null === Ip || void 0 === Ip || !Ip.flash) return;
        bp(!0);
        const pp = setTimeout((() => {
          bp(!1)
        }), 2500);
        return () => {
          clearTimeout(pp)
        }
      }), [Ip]);
      const jp = Bp ? function(pp, op) {
        return pp.endsAt <= op ? 0 : Math.ceil((pp.endsAt - op) / 1e3)
      }(Bp, Dp) : 0;
      return (0, lz.jsxs)(lz.Fragment, {
        children: [jp > 0 && (0, lz.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: Tp("buildAFactory2Game:bombCountdown", {
            amount: String(jp),
            radius: String(null !== (op = null === Bp || void 0 === Bp ? void 0 : Bp.r) && void 0 !== op ? op : 0)
          })
        }), lp && (0, lz.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function JC(pp) {
      const op = Math.min(4, Math.max(1, pp / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * pp / 4)),
        capSpread: Math.min(5 * pp / 8, 24 * op),
        capThick: 6 * op,
        stemHalfWidth: 3 * op,
        puffScale: op
      }
    }
    class LC {
      constructor() {
        this.held = !1
      }
      hold(pp) {
        pp.getCameraFar() < 1e3 && (pp.setCameraFar(1e3), this.held = !0)
      }
      release(pp) {
        this.held && (this.held = !1, pp.setCameraFar(null))
      }
    }
    const kC = 1 / .6,
      MC = [.2, .1, .2],
      nC = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      XC = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: CD.e.Standard,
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
      mC = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: CD.e.Standard,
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
      WC = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: CD.e.Standard,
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
      cC = {
        texture: zC,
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
        blendMode: CD.e.Add
      };
    class GC {
      constructor(pp) {
        this.store = pp, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new LC, this.timers = []
      }
      onAfterRender(pp, op) {
        const gp = performance.now(),
          Zp = 0 === this.lastMs ? 0 : Math.min(gp - this.lastMs, 250) / 1e3;
        this.lastMs = gp;
        const {
          fuse: Tp,
          blast: zp
        } = this.store.get();
        null !== zp && zp !== this.shownBlast && (this.shownBlast = zp, this.startBlast(pp, op, zp, gp));
        const Op = pp.particlesEnabled();
        null !== Tp && Tp.endsAt > gp && Op ? this.emitBeacon(pp, Tp, Zp, gp) : this.beaconBudget = 0, null !== this.cloud && (gp - this.cloud.startMs > 33e3 ? this.disposeCloud(pp) : (this.far.hold(pp), Op && this.emitCloud(pp, Zp, gp)))
      }
      dispose(pp) {
        var op;
        null === (op = this.beacon) || void 0 === op || op.dispose(), this.beacon = null, this.disposeCloud(pp);
        for (const gp of this.timers) clearTimeout(gp);
        this.timers.length = 0
      }
      emitBeacon(pp, op, gp, Zp) {
        const Tp = op.endsAt - Zp < 5e3 ? 350 : 1e3,
          zp = .5 + .5 * Math.sin(2 * Math.PI * Zp / Tp);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * zp * gp, 4), this.beaconBudget < 1) return;
        const Op = Math.floor(this.beaconBudget);
        this.beaconBudget -= Op;
        const [Dp, ap, Bp] = op.at, Ip = [Dp + .5, ap + 1.1, Bp + .5];
        this.beacon ??= pp.createParticles(cC, {
          pos: Ip,
          half: MC
        }), this.beacon.moveTo(Ip), this.beacon.emit(Op)
      }
      startBlast(pp, op, gp, Zp) {
        var Tp;
        null === (Tp = this.beacon) || void 0 === Tp || Tp.dispose(), this.beacon = null, this.disposeCloud(pp);
        const zp = (0, jD.isMobile)() ? .5 : 1;
        this.streams = [XC, mC, WC].map((pp => {
          const op = Math.round(pp.count * zp);
          return {
            spec: pp,
            particles: null,
            rate: op / ((pp.toMs - pp.fromMs) / 1e3),
            budget: 0,
            left: op
          }
        })), this.cloud = {
          blast: gp,
          startMs: Zp
        };
        const Op = Math.max(.25, 1 - gp.distance / (6 * gp.r)),
          Dp = gp.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [gp, Zp, Tp] of nC) PC(pp, op, gp, Op * Zp, Tp)
        }), Dp))
      }
      emitCloud(pp, op, gp) {
        const {
          blast: Zp,
          startMs: Tp
        } = this.cloud, zp = gp - Tp, [Op, Dp, ap] = Zp.at, Bp = JC(Zp.r);
        for (const Ip of this.streams) {
          const {
            spec: gp
          } = Ip;
          if (Ip.left <= 0 || zp < gp.fromMs) continue;
          Ip.budget += Ip.rate * op;
          const Tp = Math.min(Math.floor(Ip.budget), Ip.left);
          if (Tp < 1) continue;
          Ip.budget -= Tp, Ip.left -= Tp;
          const lp = Ip.particles ??= this.createStream(pp, gp, Zp);
          if (gp === XC) {
            const pp = Bp.stemHalfWidth;
            lp.moveTo([Op, Dp + 1, ap], [pp, 1, pp])
          } else if (gp === mC) {
            const pp = Bp.capSpread * Math.min(1, (zp - gp.fromMs) / 3e3),
              op = Math.sqrt(Math.random()),
              Zp = 2 * Math.random() * Math.PI,
              Tp = Math.cos(Zp) * op,
              Ip = Math.sin(Zp) * op,
              bp = Op + Tp * pp,
              jp = ap + Ip * pp,
              qp = Bp.capThick,
              Cp = Dp + Bp.capHeight + qp * (1 - op * op) * 2;
            lp.setDirections([.7 * Tp, .05, .7 * Ip], [Tp, .2, Ip]), lp.moveTo([bp, Cp, jp], [qp, qp, qp])
          } else {
            this.ringAngle += 2.39996;
            const pp = Math.cos(this.ringAngle),
              op = Math.sin(this.ringAngle);
            lp.setDirections([pp, .05, op], [pp, .1, op]), lp.moveTo([Op + 2 * pp, Dp + .5, ap + 2 * op], [0, .5, 0])
          }
          lp.emit(Tp)
        }
      }
      createStream(pp, op, gp) {
        const {
          r: Zp
        } = gp, Tp = Math.max(op.life[0], Zp / 25), zp = op === WC ? [.9 * Tp, Tp] : op.life, Op = JC(Zp), Dp = op === WC ? 1 : Op.puffScale, ap = {
          texture: zC,
          capacity: op.count + 4,
          minLifeTime: zp[0] / kC,
          maxLifeTime: zp[1] / kC,
          minSize: op.size[0] * Dp,
          maxSize: op.size[1] * Dp,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, op.gravity * kC * kC, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: op.from[0],
            maxColor: op.from[1]
          }, {
            timeFraction: .6,
            minColor: wC(op.from[0], op.to[0]),
            maxColor: wC(op.from[1], op.to[1])
          }, {
            timeFraction: 1,
            minColor: op.to[0],
            maxColor: op.to[1]
          }],
          blendMode: op.blend
        };
        if (op === XC) {
          const pp = Op.capHeight / ((zp[0] + zp[1]) / 2);
          ap.minEmitPower = .9 * pp * kC, ap.maxEmitPower = 1.05 * pp * kC, ap.dir1 = [-.1, 1, -.1], ap.dir2 = [.1, 1, .1]
        } else op === mC ? (ap.minEmitPower = 1.2, ap.maxEmitPower = 2, ap.dir1 = [-1, .05, -1], ap.dir2 = [1, .2, 1]) : (ap.minEmitPower = 39.583333333333336, ap.maxEmitPower = 41.66666666666667, ap.dir1 = [1, 0, 0], ap.dir2 = [1, 0, 0]);
        return pp.createParticles(ap, {
          pos: gp.at
        })
      }
      disposeCloud(pp) {
        for (const gp of this.streams) {
          var op;
          null === (op = gp.particles) || void 0 === op || op.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(pp)
      }
    }

    function wC(pp, op) {
      return [(pp[0] + op[0]) / 2, (pp[1] + op[1]) / 2, (pp[2] + op[2]) / 2, .75 * pp[3]]
    }

    function PC(pp, op, gp, Zp, Tp) {
      try {
        pp.playSound(op, gp, Zp, Tp)
      } catch (zp) {
        console.error(zp)
      }
    }
    const HC = {
        capacity: 720,
        perS: 100
      },
      uC = {
        capacity: 320,
        perS: 44
      };
    class YC {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(pp, op) {
        this.zone = {
          centre: [...pp.centre],
          r: pp.r,
          band: pp.band ? [pp.band[0], pp.band[1]] : void 0
        }, this.endsAt = op
      }
      stop() {
        this.zone = null
      }
      hl(pp, op) {
        const {
          baf2FalloutMs: gp,
          baf2FalloutAt: Zp,
          baf2FalloutR: Tp,
          baf2FalloutY: zp
        } = pp;
        gp > 0 && Zp && void 0 !== Tp ? this.start({
          centre: Zp,
          r: Tp,
          band: zp
        }, op + gp) : this.stop()
      }
      perS(pp, op, gp) {
        const Zp = this.zone;
        if (!Zp) return 0;
        const Tp = this.endsAt - pp;
        return Tp <= 0 ? (this.zone = null, 0) : Zp.band && (op[1] < Zp.band[0] || op[1] > Zp.band[1]) || Math.hypot(op[0] - Zp.centre[0], op[2] - Zp.centre[2]) > Zp.r ? 0 : gp.perS * Math.min(1, Tp / 5e3)
      }
    }
    const xC = [5, 7],
      QC = [24, 8, 24],
      EC = .5,
      hC = 1 / .6,
      tC = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class eC {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, jD.isMobile)();
        this.state = new YC, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(pp) {
          return pp ? uC : HC
        }(pp)
      }
      startFallout(pp, op) {
        this.state.start(pp, op)
      }
      stopFallout() {
        this.state.stop()
      }
      hl(pp) {
        this.state.hl(pp, performance.now())
      }
      onAfterRender(pp, op) {
        var gp;
        const Zp = performance.now(),
          Tp = 0 === this.lastMs ? 0 : Math.min(Zp - this.lastMs, 250) / 1e3;
        this.lastMs = Zp;
        const zp = this.state.perS(Zp, op, this.tier);
        if (zp <= 0 || !pp.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + zp * Tp, zp / 4);
        const Op = Math.floor(this.budget);
        if (Op < 1) return;
        this.budget -= Op;
        const Dp = this.at;
        Dp[0] = op[0], Dp[1] = op[1] + 12, Dp[2] = op[2];
        const ap = null !== (gp = this.systems) && void 0 !== gp ? gp : this.create(pp, Dp),
          Bp = this.amounts;
        Bp[0] = 0, Bp[1] = 0;
        for (let Ip = 0; Ip < Op; Ip++) Bp[Math.random() < .3 ? 1 : 0]++;
        for (let Ip = 0; Ip < ap.length; Ip++) Bp[Ip] > 0 && (ap[Ip].moveTo(Dp, QC), ap[Ip].emit(Bp[Ip]))
      }
      dispose() {
        for (const op of null !== (pp = this.systems) && void 0 !== pp ? pp : []) {
          var pp;
          op.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(pp, op) {
        return this.systems = tC.map((gp => {
          let {
            rgba: [Zp, Tp, zp, Op],
            share: Dp
          } = gp;
          const ap = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * Dp),
            minLifeTime: xC[0] / hC,
            maxLifeTime: xC[1] / hC,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [EC, -1, EC],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Zp, Tp, zp, 0]
            }, {
              timeFraction: .15,
              minColor: [Zp, Tp, zp, Op]
            }, {
              timeFraction: .8,
              minColor: [Zp, Tp, zp, Op]
            }, {
              timeFraction: 1,
              minColor: [Zp, Tp, zp, 0]
            }],
            blendMode: CD.e.Standard
          };
          return pp.createParticles(ap, {
            pos: op,
            half: QC
          })
        })), this.systems
      }
    }
    const fC = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function KC(pp) {
      const op = /\|rot(\d)/.exec(pp);
      return fC[op ? Number(op[1]) : 1]
    }
    var NC = gp(773),
      oi = gp(44455);
    const gi = new Set(NC.r);

    function Zi(pp) {
      if (-2 !== pp.count) return null;
      const op = Kp(pp.item);
      return null !== op && gi.has(op) ? op : null
    }

    function Ti(pp) {
      const {
        width: op,
        height: gp
      } = (0, oi.d)(pp).hitBoxDimensions;
      return .55 / Math.max(op, gp)
    }

    function zi(pp, op, gp) {
      if (!gp) return !1;
      const Zp = pp[0] + .5 - op[0],
        Tp = pp[1] + .5 - op[1],
        zp = pp[2] + .5 - op[2];
      return Zp * Zp + Tp * Tp + zp * zp <= 576
    }

    function Oi(pp, op) {
      return Math.atan2(pp[0], pp[2]) + Math.PI + op
    }

    function Di(pp, op) {
      const gp = 2 * Math.PI;
      return (pp + gp * op / 1e4) % gp
    }
    class ai {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = pp, this.now = op, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = pp.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(pp, op) {
        if (0 === this.farms.size) return;
        const gp = this.now(),
          Zp = Number.isNaN(this.frameMs) ? 0 : Math.min(gp - this.frameMs, 100);
        this.frameMs = gp, gp - this.checkedMs >= 1e3 && (this.checkedMs = gp, this.check(pp, op));
        for (const Tp of this.farms.values()) Tp.shown && Tp.running && null !== Tp.model && Zp > 0 && (Tp.spin = Di(Tp.spin, Zp), Tp.model.setPose(Tp.feet, Oi(Tp.front, Tp.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const pp of this.farms.values()) this.drop(pp);
        this.farms.clear()
      }
      sync() {
        const pp = new Set;
        for (const op of this.labels.list()) {
          const gp = Zi(op);
          if (null === gp) continue;
          pp.add(op.key);
          const Zp = this.farms.get(op.key);
          if ((null === Zp || void 0 === Zp ? void 0 : Zp.mob) === gp) continue;
          Zp && this.drop(Zp);
          const [Tp, zp, Op] = op.pos;
          this.farms.set(op.key, {
            pos: op.pos,
            feet: [Tp + .5, zp + 1, Op + .5],
            mob: gp,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [op, gp] of this.farms) pp.has(op) || (this.drop(gp), this.farms.delete(op));
        this.checkedMs = -1 / 0
      }
      check(pp, op) {
        for (const gp of this.farms.values()) {
          const [Zp, Tp, zp] = gp.pos, Op = lq(pp, gp.pos);
          null !== Op && Rg(Op) === xp && zi(gp.pos, op, "Air" === lq(pp, [Zp, Tp + 1, zp])) ? (gp.running = Op.endsWith("|Running"), gp.front = KC(Op), null === gp.model && (gp.model = pp.createMobModel(gp.mob, Ti(gp.mob)), null === gp.model) || (gp.model.setPose(gp.feet, Oi(gp.front, gp.spin)), gp.shown || (gp.model.setVisible(!0), gp.shown = !0))) : (gp.shown && null !== gp.model && gp.model.setVisible(!1), gp.shown = !1)
        }
      }
      drop(pp) {
        var op;
        null === (op = pp.model) || void 0 === op || op.dispose(), pp.model = null, pp.shown = !1
      }
    }
    class Bi {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(pp) {
        var op;
        this.island = pp.baf2ColIsland, this.islandSite = (op = pp.baf2ColSite) && 8 === op.length ? {
          spawnXZ: [op[0], op[1]],
          coreXZ: [op[2], op[3]],
          minXZ: [op[4], op[5]],
          maxXZ: [op[6], op[7]]
        } : null, this.views = pp.baf2ColList.map((pp => ({
          entry: bo(pp)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(pp) {
        this.status = pp, this.emit()
      }
      onOpen(pp) {
        this.openHeld = pp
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
        return this.views.map((pp => pp.entry))
      }
      entryAtRoot(pp) {
        var op;
        return null === (op = this.views.find((op => {
          let {
            entry: gp
          } = op;
          return gp.focus[0] === pp[0] && gp.focus[1] === pp[1] + 1 && gp.focus[2] === pp[2]
        }))) || void 0 === op ? void 0 : op.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(pp, op) {
        return Ua(this.entries(), pp, op)
      }
      lookSource() {
        return {
          handles: pp => zZ(pp) >= 0 || OZ(pp),
          line: (pp, op) => this.lookLine(pp, op),
          version: () => this.beamsVersion
        }
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const pp of this.listeners) pp()
      }
    }
    const Ii = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((pp => pp / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((pp => [pp, pp + 1, pp + 2, pp, pp + 2, pp + 3]))
    };

    function li(pp, op, gp, Zp, Tp, zp, Op) {
      let Dp = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const ap = Math.cos(Dp),
        Bp = Math.sin(Dp),
        Ip = pp.positions.length / 3,
        {
          positions: lp,
          indices: bp
        } = Ii;
      for (let jp = 0; jp < lp.length; jp += 3) {
        const Dp = lp[jp] * Tp,
          Ip = lp[jp + 2] * Op;
        pp.positions.push(op + Dp * ap + Ip * Bp, gp + lp[jp + 1] * zp, Zp - Dp * Bp + Ip * ap)
      }
      for (const jp of bp) pp.indices.push(Ip + jp)
    }

    function bi(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return op < 1 ? {
        rgb: pp,
        alpha: op
      } : {
        rgb: pp,
        alpha: 1,
        opaque: !0
      }
    }
    class ji {
      constructor(pp, op) {
        this.style = pp, this.perSource = op, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(pp) {
        this.sources = pp, 0 === pp.length && (this.budget = 0)
      }
      Ll(pp, op, gp) {
        const Zp = this.sources.length;
        if (0 !== Zp) {
          var Tp, zp;
          this.budget = Math.min(this.budget + (Tp = Zp, zp = this.perSource, Math.min(Tp * zp, Ma) * op), 2);
          for (let op = 0; op < Zp && this.budget >= 1; op++) {
            const op = this.sources[this.cursor % Zp];
            this.cursor = (this.cursor + 1) % Zp;
            if (!(Math.max(Math.abs(op.x - gp[0]), Math.abs(op.y - gp[1]), Math.abs(op.z - gp[2])) > 32)) return this.puff(pp, op), void this.budget--
          }
        }
      }
      dispose() {
        var pp;
        null === (pp = this.particles) || void 0 === pp || pp.dispose(), this.particles = null, this.sources = []
      }
      puff(pp, op) {
        let {
          x: gp,
          y: Zp,
          z: Tp,
          h: zp,
          faces: Op
        } = op;
        const Dp = function(pp, op, gp, Zp, Tp) {
            const [zp, Op, Dp] = Tp[Math.floor(Math.random() * Tp.length)], ap = .04, Bp = (pp, op, gp) => pp > 0 ? op + gp + ap : pp < 0 ? op - ap : op + .1, Ip = (pp, op, gp) => pp > 0 ? op + gp + ap : pp < 0 ? op - ap : op + gp - .1, lp = [Bp(zp, pp, 1), Bp(Op, op, Zp), Bp(Dp, gp, 1)], bp = [Ip(zp, pp, 1), Ip(Op, op, Zp), Ip(Dp, gp, 1)];
            return {
              pos: [(lp[0] + bp[0]) / 2, (lp[1] + bp[1]) / 2, (lp[2] + bp[2]) / 2],
              half: [(bp[0] - lp[0]) / 2, (bp[1] - lp[1]) / 2, (bp[2] - lp[2]) / 2],
              out: [zp, Op, Dp]
            }
          }(gp, Zp, Tp, zp, Op),
          {
            style: ap
          } = this,
          Bp = this.particles ??= pp.createParticles(DC(ap, Math.ceil(ap.count * Ma * ap.life[1]) + 4), Dp);
        Bp.moveTo(Dp.pos, Dp.half);
        const [Ip, lp, bp] = Dp.out, jp = ap.spread;
        Bp.setDirections([Ip - jp, .6 + lp, bp - jp], [Ip + jp, 1 + lp, bp + jp]), Bp.emit(ap.count)
      }
    }
    const qi = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class Ci {
      constructor() {
        this.green = new ji(Xa.green, La), this.pink = new ji(Xa.pink, ka), this.colliders = [], this.lastMs = 0
      }
      setSources(pp) {
        this.colliders = pp;
        const op = [],
          gp = [];
        for (const Zp of pp) {
          const [pp, Tp, zp] = Zp.focus;
          op.push({
            x: pp,
            y: Tp - 1,
            z: zp,
            h: 2,
            faces: qi
          });
          for (let op = 0; op < 4; op++) {
            if (!Zp.live[op]) continue;
            const [pp, Tp, zp] = BZ(Zp.focus, op, Ng.LASER_D), [Op, , Dp] = aZ[op], ap = qi.filter((pp => pp[0] !== Op || pp[2] !== Dp || 0 !== pp[1]));
            gp.push({
              x: pp,
              y: Tp,
              z: zp,
              h: 1,
              faces: ap
            })
          }
        }
        this.green.setSources(op), this.pink.setSources(gp)
      }
      onAfterRender(pp) {
        const op = performance.now(),
          gp = 0 === this.lastMs ? 0 : Math.min(op - this.lastMs, 250) / 1e3;
        if (this.lastMs = op, 0 === this.colliders.length || !pp.particlesEnabled()) return;
        const Zp = pp.getCameraPosition();
        this.green.Ll(pp, gp, Zp), this.pink.Ll(pp, gp, Zp)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const ii = 1.04,
      Ui = bi([1, 120 / 255, 220 / 255]),
      ri = bi([1, .25, .25], .35);
    class di {
      constructor(pp) {
        this.store = pp, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new Ci
      }
      onAfterRender(pp) {
        this.store.version() !== this.builtVersion && this.rebuild(pp);
        const op = performance.now();
        for (const gp of this.beams) {
          const Zp = 1 + .35 * Math.sin(op / 700 * Math.PI * 2 + gp.phase);
          pp.setGameMesh(gp.mesh, {
            scale: [gp.alongX ? 1 : Zp, Zp, gp.alongX ? Zp : 1]
          })
        }
        this.glow.onAfterRender(pp)
      }
      dispose(pp) {
        this.clear(pp), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(pp) {
        this.clear(pp), this.builtVersion = this.store.version();
        const op = [];
        for (const {
            entry: gp
          }
          of this.store.colliders()) gp.on && gp.live.some(Boolean) && (this.addBeams(pp, gp), op.push(gp)), gp.blockers.length > 0 && this.addMarkers(pp, gp);
        this.glow.setSources(op)
      }
      addBeams(pp, op) {
        const [gp, Zp, Tp] = op.focus, zp = Ja - .25, Op = (.25 + Ja) / 2;
        for (let Dp = 0; Dp < 4; Dp++) {
          if (!op.live[Dp]) continue;
          const [ap, , Bp] = aZ[Dp], Ip = 0 !== ap, lp = {
            positions: [],
            indices: []
          };
          li(lp, 0, 0, 0, Ip ? zp : .2, .2, Ip ? .2 : zp);
          const bp = [gp + .5 + ap * Op, Zp + .5, Tp + .5 + Bp * Op],
            jp = pp.createGameMesh(lp, Ui, bp);
          this.meshes.push(jp), this.beams.push({
            mesh: jp,
            alongX: Ip,
            phase: Dp * Math.PI / 2
          })
        }
      }
      addMarkers(pp, op) {
        const gp = op.blockers[0],
          Zp = {
            positions: [],
            indices: []
          };
        for (const [Tp, zp, Op] of op.blockers) li(Zp, Tp - gp[0] + .5, zp - gp[1] + .5, Op - gp[2] + .5, ii, ii, ii);
        this.meshes.push(pp.createGameMesh(Zp, ri, gp))
      }
      clear(pp) {
        for (const op of this.meshes) pp.disposeGameMesh(op);
        this.meshes = [], this.beams = []
      }
    }
    const Vi = [.56, .83, 1],
      vi = [1, .73, .08],
      Si = [1, .25, .25],
      Ri = [.85, .85, .85],
      Fi = [.3, .45, .6];

    function Ai(pp, op, gp, Zp) {
      let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Op = Tp / 2,
        Dp = Tp + zp;
      for (const ap of [-Op, Op])
        for (const Tp of [-Op, Op]) li(pp, op, gp + ap, Zp + Tp, Dp, zp, zp), li(pp, op + ap, gp, Zp + Tp, zp, Dp, zp), li(pp, op + ap, gp + Tp, Zp, zp, zp, Dp)
    }

    function yi(pp) {
      return op => pp.isBlockInLoadedChunk(op[0], op[1], op[2]) && 0 === pp.getBlockId(op[0], op[1], op[2])
    }

    function si(pp) {
      return pp.map((pp => {
        let {
          free: op,
          blocked: gp,
          gaps: Zp,
          supports: Tp
        } = pp;
        return `${op.join(";")}|${gp.join(";")}|${Zp.join(";")}|${Tp.join(";")}`
      })).join("/")
    }

    function Ji(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const zp = op[0],
        Op = {
          positions: [],
          indices: []
        };
      for (const [Dp, ap, Bp] of op) Ai(Op, Dp - zp[0] + .5, ap - zp[1] + .5, Bp - zp[2] + .5, Zp, Tp);
      return pp.createGameMesh(Op, gp, zp)
    }
    class Li {
      constructor(pp) {
        this.store = pp, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(pp, op, gp) {
        var Zp;
        const Tp = null === (Zp = pp.xG(op)) || void 0 === Zp ? void 0 : Zp.name;
        if (Tp !== oZ && Tp !== pZ) return void("" !== this.shownKey && this.show(pp, "", []));
        const zp = performance.now();
        if (zp - this.lastCheckMs >= 200 && (this.lastCheckMs = zp, Tp === oZ ? this.check(pp, gp) : this.preview(pp, gp)), this.pulses.length > 0) {
          const op = 1 + .12 * Math.sin(zp / 1e3 * 1.25 * Math.PI * 2),
            gp = [op, op, op];
          for (const Zp of this.pulses) pp.setGameMesh(Zp, {
            scale: gp
          })
        }
      }
      dispose(pp) {
        this.clear(pp), this.shownKey = ""
      }
      check(pp, op) {
        const gp = yi(pp),
          Zp = [];
        for (const {
            entry: zp
          }
          of this.store.colliders()) {
          zp.focus.every(((pp, gp) => Math.abs(pp + .5 - op[gp]) <= Ng.GHOST_REACH)) && Zp.push(sa(zp, gp))
        }
        const Tp = si(Zp);
        Tp !== this.shownKey && this.show(pp, Tp, Zp)
      }
      preview(pp, op) {
        const gp = pp.getTargetedBlock(),
          Zp = gp ? [gp.aj[0], gp.aj[1], gp.aj[2]] : null,
          Tp = null !== Zp && Zp.every(((pp, gp) => Math.abs(pp + .5 - op[gp]) <= 8)),
          zp = this.store.site(),
          Op = Tp && zp ? function(pp, op, gp) {
            const Zp = DZ(pp);
            if (!Zp.every(op)) return null;
            const Tp = bZ(pp, gp);
            return {
              column: Zp,
              spots: sa({
                focus: Zp[1],
                lasers: [!1, !1, !1, !1],
                open: Tp,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, op),
              fits: Tp.filter(Boolean).length >= Ng.MIN_SPOTS
            }
          }(Zp, yi(pp), zp) : null,
          Dp = Op ? [Op.spots] : [],
          ap = Op ? `preview ${Zp.join(",")}|${Op.fits}|${si(Dp)}` : "";
        var Bp, Ip;
        ap !== this.shownKey && this.show(pp, ap, Dp, null !== (Bp = null === Op || void 0 === Op ? void 0 : Op.column) && void 0 !== Bp ? Bp : [], null === (Ip = null === Op || void 0 === Op ? void 0 : Op.fits) || void 0 === Ip || Ip)
      }
      show(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          Tp = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(pp), this.shownKey = op, Zp.length > 0 && this.meshes.push(Ji(pp, Zp, bi(Tp ? Ri : Si)));
        for (const {
            free: zp,
            blocked: Op,
            gaps: Dp,
            supports: ap
          }
          of gp) {
          for (const [op, gp, Zp] of zp) {
            const Tp = {
              positions: [],
              indices: []
            };
            Ai(Tp, 0, 0, 0);
            const zp = pp.createGameMesh(Tp, bi(Vi), [op + .5, gp + .5, Zp + .5]);
            this.meshes.push(zp), this.pulses.push(zp)
          }
          Op.length > 0 && this.meshes.push(Ji(pp, Op, bi(vi))), Dp.length > 0 && this.meshes.push(Ji(pp, Dp, bi(Si), 1.06, .07)), ap.length > 0 && this.meshes.push(Ji(pp, ap, bi(Fi)))
        }
      }
      clear(pp) {
        for (const op of this.meshes) pp.disposeGameMesh(op);
        this.meshes = [], this.pulses = []
      }
    }
    class ki {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(pp) {
        if (!pp.baf2TermOpen) return !1;
        pp.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [op, gp] of pp.baf2TermItems) gp > 0 ? this.stored.set(op, gp) : this.stored.delete(op);
        if (pp.baf2TermHeld && (this.held = new Map(pp.baf2TermHeld)), this.pending = this.pending.filter((op => op.seq > pp.baf2TermAcked)), this.silos = pp.baf2TermSilos, this.readOnly = pp.baf2TermReadOnly, this.pocket = !0 === pp.baf2TermPocket, pp.baf2TermReset) this.resort();
        else {
          const pp = new Set(this.order);
          for (const op of this.stored.keys()) pp.has(op) || this.order.push(op)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((pp, op) => this.amount(op) - this.amount(pp) || pp.localeCompare(op))), this.changed()
      }
      take(pp, op) {
        const gp = ao(pp, this.amount(op));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: op,
          amount: gp,
          put: !1
        }), this.recents = [op, ...this.recents.filter((pp => pp !== op))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: pp,
          baf2TerminalItem: op
        }
      }
      put(pp, op) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: op,
          amount: ao(pp, this.heldAmount(op)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: pp,
          baf2TerminalItem: op
        }
      }
      putAll() {
        this.seq++;
        for (const pp of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: pp,
          amount: this.heldAmount(pp),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(pp) {
        var op;
        let gp = null !== (op = this.stored.get(pp)) && void 0 !== op ? op : 0;
        for (const Zp of this.pending) Zp.item === pp && (gp += Zp.put ? Zp.amount : -Zp.amount);
        return Math.max(0, gp)
      }
      heldAmount(pp) {
        var op;
        let gp = null !== (op = this.held.get(pp)) && void 0 !== op ? op : 0;
        for (const Zp of this.pending) Zp.put && Zp.item === pp && (gp -= Zp.amount);
        return Math.max(0, gp)
      }
      heldItems() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((op => op === pp || this.heldAmount(op) > 0))
      }
      items() {
        return this.order.filter((pp => this.amount(pp) > 0))
      }
      recent() {
        return this.recents.filter((pp => this.amount(pp) > 0))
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
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      changed() {
        this.version++;
        for (const pp of this.listeners) pp()
      }
    }
    var Mi = gp(44433);
    const ni = {
      isBlock: pp => void 0 !== sp.k[pp],
      harvestType: pp => {
        var op;
        return null === (op = sp.k[pp]) || void 0 === op ? void 0 : op.harvestType
      },
      harvestLevel: pp => {
        var op;
        return null === (op = sp.k[pp]) || void 0 === op ? void 0 : op.harvestLevel
      },
      dropsNothing: pp => {
        var op;
        return null === (null === (op = sp.k[pp]) || void 0 === op ? void 0 : op.drops)
      },
      displayName: pp => {
        var op;
        return null === (op = MO.k[pp]) || void 0 === op ? void 0 : op.displayName
      },
      description: pp => {
        var op;
        return null === (op = MO.k[pp]) || void 0 === op ? void 0 : op.description
      },
      harvests: pp => {
        var op;
        return null === (op = MO.k[pp]) || void 0 === op ? void 0 : op.harvests
      },
      level: pp => {
        var op;
        return null === (op = MO.k[pp]) || void 0 === op ? void 0 : op.level
      }
    };

    function Xi(pp, op, gp) {
      return function(pp, op, gp, Zp) {
        var Tp, zp;
        const Op = op.split("|")[0],
          Dp = pp.isBlock(op) ? op : pp.isBlock(Op) ? Op : null;
        if (null === Dp || "rock" !== pp.harvestType(Dp) || pp.dropsNothing(Dp) && !JZ.has(Op)) return null;
        const ap = gp && "rock" === pp.harvests(gp) ? null !== (Tp = pp.level(gp)) && void 0 !== Tp ? Tp : 0 : null,
          Bp = null !== (zp = null !== Zp && void 0 !== Zp ? Zp : pp.harvestLevel(Dp)) && void 0 !== zp ? zp : 0;
        return (null !== ap ? Bp <= ap : 0 === pp.harvestLevel(Dp)) ? null : dZ(pp, Bp)
      }(ni, pp, op, gp)
    }

    function mi(pp, op) {
      return function(pp, op, gp) {
        if (op === rZ[0]) return [(0, Yp.ud)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, Yp.E.whiteUiText)];
        const Zp = gp.split("|")[0],
          Tp = pp.isBlock(Zp) ? pp.displayName(Zp) : void 0,
          zp = "string" === typeof Tp ? Tp : Tp && "translationKey" in Tp ? `$t(${Tp.translationKey})` : Zp;
        return [(0, Yp.ud)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: zp
          }
        }, Yp.E.whiteUiText), (0, Yp.ud)({
          translationKey: `item:${(0,Yp.Id)(op)}`
        }, Yp.E.yellowUiText)]
      }(ni, pp, op)
    }
    const Wi = "buildAFactory2Game:";
    const ci = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Gi(pp) {
      return pp.endsWith(" Ore")
    }
    const wi = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      Pi = [],
      Hi = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: wi,
        plan: null,
        atomic: Pi
      },
      ui = "buildAFactory2Game:",
      Yi = new Set(["Splitter", "Sorting Gate"]),
      xi = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class Qi {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = pp, this.planAt = op, this.tierOf = gp, this.SO = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Hi, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(pp, op, gp) {
        var Zp, Tp, zp;
        let Op = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Dp = null !== (Zp = null === (Tp = pp.xG(op)) || void 0 === Tp ? void 0 : Tp.name) && void 0 !== Zp ? Zp : null,
          ap = pp.isPlayerCrouching(op),
          Bp = 0 === gp ? null : this.resolve(pp, gp),
          Ip = null !== Bp && null !== Op && Yi.has(Bp.rootName) && function(pp, op) {
            return xi.some((gp => {
              let [Zp, Tp] = gp;
              const zp = pp.getBlockId(op[0] + Zp, op[1], op[2] + Tp);
              return 0 !== zp && "Express Belt" === pp.getMetaInfo(zp).rootName
            }))
          }(pp, Op),
          lp = this.updatePlan(0 === gp ? null : Op),
          bp = this.tierOf(),
          jp = null === Op ? null : (0, Mi.h)(gp),
          qp = null !== jp && null !== Op && (0, Mi.l)(function(pp) {
            return (op, gp, Zp) => pp.getBlockId(op, gp, Zp)
          }(pp), Op[0], Op[1], Op[2], jp),
          Cp = this.readAfloat(pp, gp, Op);
        if (gp === this.SO && qp === this.missesMaker && Cp === this.afloat && Dp === this.held && ap === this.crouching && Ip === this.express && bp === this.tier && !lp && (!this.targetsLive || !this.liveMoved(Op))) return;
        this.SO = gp, this.missesMaker = qp, this.afloat = Cp, this.held = Dp, this.crouching = ap, this.express = Ip;
        const ip = Ip && Bp ? function(pp) {
          if (null === pp.info) return null;
          return pp.express ??= {
            ...pp.info,
            detail: `${ui}lookKeepsUpExpress`,
            detailItem: null
          }, pp.express
        }(Bp) : null !== Bp && qp && null !== jp ? this.besideMaker(Bp, gp, jp) : null !== Bp && Cp ? this.hanging(Bp) : null !== (zp = null === Bp || void 0 === Bp ? void 0 : Bp.info) && void 0 !== zp ? zp : null;
        this.tier = bp;
        const Up = Bp && ip ? function(pp, op) {
          var gp, Zp;
          const Tp = sp.k[pp];
          if (!pp.endsWith(" Ore") || "rock" !== (null === Tp || void 0 === Tp ? void 0 : Tp.harvestType) || 0 === Tp.harvestLevel) return null;
          const zp = null !== (gp = Tp.harvestLevel) && void 0 !== gp ? gp : 0,
            Op = op ? MO.k[op] : void 0;
          if ("rock" === (null === Op || void 0 === Op ? void 0 : Op.harvests) && (null !== (Zp = Op.level) && void 0 !== Zp ? Zp : 0) >= zp) return null;
          const Dp = (ap = zp, dZ(ni, ap));
          var ap;
          if (null === Dp) return null;
          const Bp = (0, QT.c)(Dp),
            Ip = /^[AEIOU]/.test(Dp) ? "An" : "";
          if ("rock" === (null === Op || void 0 === Op ? void 0 : Op.harvests) && op) return {
            key: `${ui}lookToolTooWeak${Ip}`,
            held: (0, QT.c)(op),
            needed: Bp
          };
          return {
            key: Dp === rZ[0] ? `${ui}lookNeedAnyPickaxe` : `${ui}lookNeedPickaxe${Ip}`,
            held: null,
            needed: Bp
          }
        }(Bp.rootName, Dp) : null;
        this.targetsLive = !0 === (null === Bp || void 0 === Bp ? void 0 : Bp.live) && null !== Op;
        let rp = null;
        this.targetsLive && Bp && Op && this.live && (this.livePos[0] = Op[0], this.livePos[1] = Op[1], this.livePos[2] = Op[2], this.liveVersion = this.live.version(), rp = this.live.line(Bp.rootName, Op));
        const dp = null === ip ? wi : function(pp, op, gp) {
            const Zp = function(pp, op, gp) {
              const Zp = Ag(pp);
              if (null === Zp) return null;
              const Tp = `${Wi}lookPortMode_${Zp}`,
                zp = MZ(op);
              if (zp && gp) return {
                mode: null,
                detail: Tp,
                next: `${Wi}lookWrenchPickUp`,
                nextState: null
              };
              const Op = yg(pp),
                Dp = null === Op ? null : Ag(Op);
              return null === Dp ? {
                mode: null,
                detail: Tp,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: Tp,
                next: zp ? `${Wi}lookWrenchNext` : `${Wi}lookPortWrench`,
                nextState: `${Wi}lookPortState_${Dp}`
              }
            }(pp, op, gp);
            if (null !== Zp) return Zp;
            const Tp = EZ(pp, op, gp);
            return null === Tp.mode && null === Tp.next ? wi : Tp
          }(pp.blockIdToBlockName(gp), Dp, ap),
          Vp = this.plan,
          vp = Bp && ip ? this.rowsOf(Bp.rootName, bp) : Pi,
          Sp = this.snapshot;
        if (!(null === ip ? !Sp.visible : Sp.visible && ip === Sp.info && (Rp = Up, Fp = Sp.tool, Rp === Fp || null !== Rp && null !== Fp && Rp.key === Fp.key && Rp.held === Fp.held && Rp.needed === Fp.needed) && function(pp, op) {
            return pp === op || null !== pp && null !== op && pp.key === op.key && JSON.stringify([pp.params, pp.keys]) === JSON.stringify([op.params, op.keys])
          }(rp, Sp.live) && function(pp, op) {
            return pp.mode === op.mode && pp.detail === op.detail && pp.next === op.next && pp.nextState === op.nextState
          }(dp, Sp.wrench) && Sq(Vp, Sp.plan) && vp === Sp.atomic)) {
          var Rp, Fp;
          this.snapshot = null === ip ? {
            ...Sp,
            visible: !1
          } : {
            info: ip,
            visible: !0,
            tool: Up,
            live: rp,
            wrench: dp,
            plan: Vp,
            atomic: vp
          };
          for (const pp of this.listeners) pp()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Hi, this.SO = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(pp, op, gp) {
        if (null === gp || 0 === op || !Dp() || !Gi(this.resolve(pp, op).rootName)) return !1;
        const Zp = `${gp[0]},${gp[1]},${gp[2]},${op}`,
          Tp = performance.now();
        return Zp === this.afloatKey && Tp - this.afloatAt < Ei ? this.afloat : (this.afloatKey = Zp, this.afloatAt = Tp, function(pp, op) {
          for (const [gp, Zp, Tp] of ci) {
            const zp = op(pp[0] + gp, pp[1] + Zp, pp[2] + Tp);
            if (void 0 === zp || null !== zp && !Gi(zp)) return !1
          }
          return !0
        }(gp, ((op, gp, Zp) => function(pp, op, gp, Zp) {
          if (!pp.isBlockInLoadedChunk(op, gp, Zp)) return;
          const Tp = pp.getBlockId(op, gp, Zp);
          return 0 === Tp ? null : pp.getMetaInfo(Tp).rootName
        }(pp, op, gp, Zp))))
      }
      liveMoved(pp) {
        var op;
        const {
          livePos: gp
        } = this;
        return null === pp || pp[0] !== gp[0] || pp[1] !== gp[1] || pp[2] !== gp[2] || (null === (op = this.live) || void 0 === op ? void 0 : op.version()) !== this.liveVersion
      }
      updatePlan(pp) {
        const op = null === pp ? "" : pp.join(","),
          gp = performance.now();
        if (op === this.planPos && gp - this.planMs < 250) return !1;
        this.planPos = op, this.planMs = gp;
        const Zp = null === pp ? null : this.planAt([pp[0], pp[1], pp[2]]),
          Tp = !Sq(Zp, this.plan);
        return this.plan = Zp, Tp
      }
      besideMaker(pp, op, gp) {
        let {
          info: Zp
        } = pp;
        if (null === Zp) return null;
        let Tp = this.besideMakerById.get(op);
        if (void 0 === Tp) {
          const pp = "cryo" === gp ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          Tp = {
            ...Zp,
            detail: `${ui}${pp}`,
            detailItem: null
          }, this.besideMakerById.set(op, Tp)
        }
        return Tp
      }
      hanging(pp) {
        let {
          info: op,
          rootName: gp
        } = pp;
        if (null === op) return null;
        let Zp = this.afloatByRoot.get(gp);
        return void 0 === Zp && (Zp = {
          ...op,
          detail: `${ui}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(gp, Zp)), Zp
      }
      rowsOf(pp, op) {
        if (null === op) return Pi;
        const gp = `${pp}|${op}`;
        let Zp = this.rowsByKey.get(gp);
        if (void 0 === Zp) {
          const Tp = function(pp, op) {
            var gp;
            if (!(pp in yo)) return [];
            const Zp = null !== (gp = so[pp]) && void 0 !== gp ? gp : [],
              Tp = new Map;
            for (const Op of sz(pp, op))
              if ((Zp.includes(Op) || yz(Op.output) && Fz(Op.output) > To(pp)) && Fz(Op.output) <= op) {
                var zp;
                const pp = null !== (zp = Tp.get(Op.output)) && void 0 !== zp ? zp : [];
                pp.push(Op.input), Tp.set(Op.output, pp)
              } return Lz([...Tp], (pp => {
              let [op] = pp;
              return -Fz(op)
            })).map((pp => {
              let [op, gp] = pp;
              return {
                output: op,
                inputs: gp
              }
            }))
          }(pp, op);
          Zp = Tp.length > 0 ? Tp : Pi, this.rowsByKey.set(gp, Zp)
        }
        return Zp
      }
      resolve(pp, op) {
        const {
          rootId: gp,
          rootName: Zp
        } = pp.getMetaInfo(op), Tp = (0, Dg.j)(Zp) ? op : gp;
        let zp = this.byRootId.get(Tp);
        const Op = Dp();
        if (void 0 === zp || zp.nuclear !== Op) {
          var ap;
          const gp = function(pp) {
            return yZ(ni, pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp)
          }(Zp, pp.blockIdToBlockName(op));
          zp = {
            info: gp,
            rootName: Zp,
            live: null !== gp && !0 === (null === (ap = this.live) || void 0 === ap ? void 0 : ap.handles(Zp)),
            nuclear: Op
          }, this.byRootId.set(Tp, zp)
        }
        return zp
      }
    }
    const Ei = 500;
    var ti = gp(38592);
    const ei = (0, Zp.memo)((function(pp) {
        var op, gp;
        let {
          store: Tp
        } = pp;
        const {
          t: zp
        } = (0, iT.D)(), [Op, Dp] = (0, Zp.useState)(null), {
          top: ap
        } = (0, ti.I)(Op), [Bp, Ip] = (0, Zp.useState)((() => Tp.get()));
        (0, Zp.useEffect)((() => (Ip(Tp.get()), Tp.subscribe((() => {
          Ip(Tp.get())
        })))), [Tp]);
        const lp = null !== Bp.info;
        (0, Zp.useEffect)((() => {
          if (null === ap || !lp) return;
          const pp = document.documentElement;
          return pp.style.setProperty("--baf2-look-target-top", `${ap}px`), () => {
            pp.style.removeProperty("--baf2-look-target-top")
          }
        }), [ap, lp]);
        const {
          isTouchScreen: bp
        } = (0, DT.m)(["isTouchScreen"]), jp = (0, BT.h)().length > 0, {
          info: qp,
          tool: Cp,
          live: ip,
          wrench: Up,
          atomic: rp
        } = Bp, dp = Bp.visible && !jp;
        if (null === qp) return null;
        const Vp = null !== Up.detail ? zp(Up.detail) : null !== (op = Bp.plan) && void 0 !== op && op.ctrl ? zp("buildAFactory2Game:lookPlanCtrl") : null !== qp.detail ? zp(qp.detail, null === qp.detailItem ? void 0 : {
          item: zp(qp.detailItem)
        }) : null;
        return (0, lz.jsxs)("div", {
          ref: Dp,
          className: bT()("Baf2LookTarget", {
            Visible: dp
          }),
          style: null === ap ? void 0 : {
            top: ap
          },
          "aria-hidden": !dp,
          children: [(0, lz.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: zp(qp.name)
          }), null !== Bp.plan && (0, lz.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: zp(Bp.plan.key, {
              kind: zp(Bp.plan.kindKey),
              w: String(Bp.plan.w),
              h: String(Bp.plan.h),
              d: String(Bp.plan.d),
              count: String(Bp.plan.count)
            })
          }), void 0 !== (null === (gp = Bp.plan) || void 0 === gp ? void 0 : gp.why) && (0, lz.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: zp(Bp.plan.why)
          }), null !== Up.mode && (0, lz.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: zp(Up.mode)
          }), null !== Cp ? (0, lz.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: zp(Cp.key, {
              item: zp(Cp.needed),
              held: null === Cp.held ? "" : zp(Cp.held)
            })
          }) : null !== ip ? (0, lz.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: zp(ip.key, ma(zp, ip))
          }) : null !== Vp && (0, lz.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Vp
          }), rp.length > 0 && (0, lz.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: zp("buildAFactory2Game:lookAtomicRecipes", {
              list: rp.map((pp => {
                let {
                  output: op,
                  inputs: gp
                } = pp;
                const Zp = gp.length > 1 ? ` ${zp("buildAFactory2Game:recipeMore",{count:String(gp.length-1)})}` : "";
                return `${zp((0,QT.c)(gp[0]))}${Zp} \u2192 ${zp((0,QT.c)(op))}`
              })).join(", ")
            })
          }), null !== Up.next && (0, lz.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: zp(Up.next, {
              state: null === Up.nextState ? "" : zp(Up.nextState),
              use: zp(bp ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      fi = [],
      Ki = [
        [0, -1, 0]
      ];

    function Ni(pp) {
      const op = [pp];
      for (let gp = 1; gp <= 4; gp++) gp > 1 && op.push(`${pp}|meta|rot${gp}`), op.push(`${pp}|meta|rot${gp}|Running`);
      return op
    }

    function pU(pp, op) {
      return [Math.floor(pp[0] / op), Math.floor(pp[1] / op), Math.floor(pp[2] / op)]
    }

    function oU(pp, op, gp) {
      return `${pp},${op},${gp}`
    }

    function gU(pp) {
      const op = pp.split("|")[0];
      if (!gg(op)) return fi;
      const gp = yo[op];
      if (ho(gp)) return Ki;
      const Zp = KC(pp);
      return to(gp) ? [
        [-Zp[0], -Zp[1], -Zp[2]]
      ] : jT(gp) ? function(pp, op) {
        const gp = pp[0] - 2 * op[0],
          Zp = pp[2] - 2 * op[2],
          Tp = [];
        for (let zp = -1; zp <= 1; zp++)
          for (let op = -1; op <= 1; op++) Tp.push([gp + zp, pp[1], Zp + op]);
        return Tp
      }([0, 0, 0], Zp) : fi
    }
    const ZU = [.5, .5, .5],
      TU = [.2, .8, .3],
      zU = [.45, 1, .5];
    class OU {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(pp) {
        this.indexed = !0;
        for (const op of Vo)
          for (const gp of Ni(op)) {
            const op = pp.blockNameToBlockId(gp, !0),
              Zp = gU(gp);
            null !== op && Zp.length > 0 && (this.offsetsList.push(Zp), this.offsetsIndexById[op] = this.offsetsList.length)
          }
      }
      onAfterRender(pp, op) {
        this.indexed || this.index(pp);
        const gp = performance.now();
        if (gp - this.lastCheckMs < 100) return;
        this.lastCheckMs = gp, this.checks++;
        const Zp = Ej.e.dl,
          [Tp, zp, Op] = pU(op, Zp);
        let Dp = !1;
        const ap = [];
        let Bp = 0;
        for (let Ip = Tp - 2; Ip <= Tp + 2; Ip++)
          for (let op = zp - 1; op <= zp + 1; op++)
            for (let Tp = Op - 2; Tp <= Op + 2; Tp++) {
              const zp = Bp++,
                Op = oU(Ip, op, Tp),
                lp = pp.getChunkVersion(Ip, op, Tp);
              let bp = this.chunks.get(Op);
              null !== lp ? (bp || (bp = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Op, bp)), bp.seenAt = this.checks, bp.checkedVersion !== lp && (bp.checkedVersion = lp, Dp = !0), bp.scannedVersion !== lp && gp - bp.scannedAt >= 500 && ap.push({
                slot: zp,
                entry: bp,
                origin: [Ip * Zp, op * Zp, Tp * Zp]
              })) : (Dp ||= void 0 !== bp, this.chunks.delete(Op))
            }
        this.scanDue(pp, ap) && (Dp = !0);
        for (const [Ip, lp] of this.chunks) lp.seenAt !== this.checks && (Dp ||= lp.machines.length > 0, this.chunks.delete(Ip));
        for (const Ip of this.chunks.values())
          for (const [op, gp, Zp] of Ip.cellChunks)(Math.abs(op - Tp) > 2 || Math.abs(gp - zp) > 1 || Math.abs(Zp - Op) > 2) && this.watchCellChunk(pp, op, gp, Zp) && (Dp = !0);
        for (const [Ip, lp] of this.cellChunks) lp.seenAt !== this.checks && this.cellChunks.delete(Ip);
        Dp && this.refresh(pp)
      }
      dispose(pp) {
        this.clearMeshes(pp), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(pp, op) {
        const gp = Math.max(op.findIndex((pp => {
          let {
            slot: op
          } = pp;
          return op >= this.scanFrom
        })), 0);
        let Zp = 96;
        for (let Tp = 0; Tp < op.length; Tp++) {
          const {
            slot: zp,
            entry: Op,
            origin: Dp
          } = op[(gp + Tp) % op.length];
          if (Zp -= this.scan(pp, Op, Dp), Zp <= 0) {
            this.scanFrom = zp + 1;
            break
          }
        }
        return op.length > 0
      }
      scan(pp, op, gp) {
        let [Zp, Tp, zp] = gp;
        const Op = Ej.e.dl,
          Dp = this.hits;
        Dp.length = 0;
        const ap = pp.scanBlocks(Zp, Tp, zp, Zp + Op, Tp + Op, zp + Op, this.offsetsIndexById, Dp),
          Bp = [];
        for (let Ip = 0; Ip < Dp.length; Ip += 4) Bp.push({
          pos: [Dp[Ip], Dp[Ip + 1], Dp[Ip + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Dp[Ip + 3]] - 1]
        });
        return op.machines = Bp, op.cellChunks = function(pp, op) {
          const gp = new Set,
            Zp = [];
          for (const {
              pos: Tp,
              offsets: zp
            }
            of pp)
            for (const [pp, Op, Dp] of zp) {
              const zp = pU([Tp[0] + pp, Tp[1] + Op, Tp[2] + Dp], op),
                ap = oU(...zp);
              gp.has(ap) || (gp.add(ap), Zp.push(zp))
            }
          return Zp
        }(Bp, Op), op.scannedVersion = op.checkedVersion, op.scannedAt = performance.now(), Math.max(ap, 1)
      }
      watchCellChunk(pp, op, gp, Zp) {
        const Tp = oU(op, gp, Zp),
          zp = pp.getChunkVersion(op, gp, Zp),
          Op = this.cellChunks.get(Tp);
        return null === zp ? this.cellChunks.delete(Tp) : (null === Op || void 0 === Op ? void 0 : Op.version) === zp ? (Op.seenAt = this.checks, !1) : (this.cellChunks.set(Tp, {
          version: zp,
          seenAt: this.checks
        }), !0)
      }
      refresh(pp) {
        const op = function(pp, op) {
            const gp = new Set,
              Zp = [];
            for (const {
                pos: Tp,
                offsets: zp
              }
              of pp)
              for (const [pp, Op, Dp] of zp) {
                const zp = Tp[0] + pp,
                  ap = Tp[1] + Op,
                  Bp = Tp[2] + Dp,
                  Ip = `${zp},${ap},${Bp}`;
                gp.has(Ip) || (gp.add(Ip), op(zp, ap, Bp) && Zp.push([zp, ap, Bp]))
              }
            return Zp
          }([...this.chunks.values()].flatMap((pp => pp.machines)), ((op, gp, Zp) => pp.isBlockInLoadedChunk(op, gp, Zp) && 0 === pp.getBlockId(op, gp, Zp))),
          gp = op.join(";");
        gp !== this.shownKey && (this.shownKey = gp, this.clearMeshes(pp), op.length > 0 && (this.meshes = [this.build(pp, op, !1), this.build(pp, op, !0)]))
      }
      build(pp, op, gp) {
        const Zp = op[0],
          Tp = [],
          zp = [];
        for (const [Op, Dp, ap] of op)(0, hj.f)(Tp, zp, [Op - Zp[0] + .5, Dp - Zp[1] + .5, ap - Zp[2] + .5], ZU, gp);
        return pp.createGameMesh({
          positions: Tp,
          indices: zp
        }, {
          rgb: gp ? zU : TU,
          alpha: .4
        }, Zp)
      }
      clearMeshes(pp) {
        for (const op of this.meshes) pp.disposeGameMesh(op);
        this.meshes = []
      }
    }
    const DU = 1 / .6,
      aU = 200,
      BU = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      IU = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      lU = 2 * Math.PI / 3;
    class bU {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BU;
        this.style = pp, this.particles = null, this.points = new Float32Array(800), this.budget = aU, this.lastMs = 0
      }
      static blade() {
        return new bU(IU)
      }
      hl(pp, op) {
        const gp = Math.min(op.arcStruck, op.arcPoints.length);
        this.draw(pp, [op.arcFrom, ...op.arcPoints], op.arcPoints.slice(0, gp))
      }
      onBlade(pp, op) {
        const [gp, Zp, Tp] = op.bladeCentre, [zp, Op] = op.bladeFacing, Dp = gp - 1.5 * zp, ap = Tp - 1.5 * Op, Bp = Math.atan2(Op, zp), Ip = [];
        for (let lp = 0; lp <= 8; lp++) {
          const pp = Bp - lU / 2 + lU * lp / 8;
          Ip.push([Dp + 2.5 * Math.cos(pp), Zp, ap + 2.5 * Math.sin(pp)])
        }
        this.draw(pp, Ip, op.bladeStruck)
      }
      dispose() {
        var pp;
        null === (pp = this.particles) || void 0 === pp || pp.stop(), this.particles = null
      }
      draw(pp, op, gp) {
        if (!pp.particlesEnabled() || op.length < 2) return;
        const Zp = performance.now();
        this.budget = Math.min(aU, this.budget + (Zp - this.lastMs) / 1e3 * aU), this.lastMs = Zp;
        const Tp = [];
        let zp = 0,
          Op = op[0];
        for (const Up of op.slice(1)) {
          const pp = Math.min(48, Math.round(Math.hypot(Up[0] - Op[0], Up[1] - Op[1], Up[2] - Op[2]) * this.style.perBlock));
          Tp.push([Op, Up, pp]), zp += pp, Op = Up
        }
        const Dp = gp.length;
        zp += 10 * Dp;
        const ap = zp > this.budget ? this.budget / zp : 1;
        if (0 === zp || ap * zp < 1) return;
        const Bp = op[0],
          [Ip, lp, bp] = Bp,
          jp = this.points;
        let qp = 0;
        const Cp = (pp, op, gp, Zp) => {
          const Tp = 4 * qp;
          jp[Tp] = pp - Ip, jp[Tp + 1] = op - lp, jp[Tp + 2] = gp - bp, jp[Tp + 3] = Zp, qp++
        };
        Tp.forEach(((pp, op) => {
          let [gp, Zp, Tp] = pp;
          const zp = Math.min(Math.floor(Tp * ap), aU - qp),
            Op = Math.hypot(Zp[0] - gp[0], Zp[1] - gp[1], Zp[2] - gp[2]),
            Dp = 0 === op && Op > 0 ? Math.min(.5, .1 * Op) / Op : 0;
          for (let ap = 0; ap < zp; ap++) {
            const pp = Dp + (ap + .5) / zp * (1 - Dp);
            Cp(gp[0] + (Zp[0] - gp[0]) * pp, gp[1] + (Zp[1] - gp[1]) * pp, gp[2] + (Zp[2] - gp[2]) * pp, .15)
          }
        }));
        const ip = Math.floor(10 * ap);
        for (let Up = 0; Up < Dp; Up++) {
          const [pp, op, Zp] = gp[Up];
          for (let gp = 0; gp < ip && qp < aU; gp++) Cp(pp, op, Zp, 2.5)
        }
        this.budget -= qp, this.particles ??= pp.createParticles(function(pp) {
          const [op, gp] = pp.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: pp.life[0] / DU,
            maxLifeTime: pp.life[1] / DU,
            minSize: pp.size[0],
            maxSize: pp.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [op[0], op[1], op[2], 1],
              maxColor: [gp[0], gp[1], gp[2], 1]
            }, {
              timeFraction: 1,
              minColor: [op[0], op[1], op[2], 0],
              maxColor: [gp[0], gp[1], gp[2], 0]
            }],
            blendMode: CD.e.Add
          }
        }(this.style), {
          pos: Bp
        }), this.particles.emitPoints(Bp, jp, qp)
      }
    }
    const jU = new Set(["Sky Spring"]);

    function qU(pp, op, gp) {
      const Zp = pp.split("|")[0];
      return "Air" !== op || gp || ! function(pp) {
        const op = pp.split("|")[0];
        return void 0 !== No[op] || jU.has(op)
      }(Zp) ? null : pp
    }
    class CU {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(pp) {
        const op = pp - this.lastTapAt >= 300;
        return this.lastTapAt = pp, op
      }
    }
    class iU {
      constructor() {
        this.presses = new CU, this.predicted = null
      }
      tap(pp, op) {
        const gp = this.presses.isNewPress(op);
        return gp && (this.predicted = {
          station: pp,
          at: op
        }), gp
      }
      consumeServerOpen(pp, op) {
        const gp = this.predicted;
        return !(null === gp || gp.station !== pp || op - gp.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class UU {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(pp, op) {
        return pp && (this.thrustAt = op), op - this.thrustAt < 200
      }
    }
    const rU = [.1, .05, .1],
      dU = {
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
        blendMode: CD.e.OneOne
      };
    class VU {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new UU, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      hl(pp, op) {
        for (const [gp, Zp] of op.baf2JetFlames) pp.isLocalPlayer(gp) || (Zp ? this.lit.add(gp) : this.lit.delete(gp))
      }
      onAfterRender(pp, op) {
        const gp = performance.now(),
          Zp = this.hold.lit(this.selfThrusting(pp, op), gp);
        for (const [Tp, zp] of this.flames)(Tp === op ? Zp : this.lit.has(Tp)) || this.setEmitting(zp, !1), Tp === op || pp.getPositionView(Tp) ? !zp.emitting && gp - zp.offAt >= 1300 && (zp.particles.stop(), this.flames.delete(Tp)) : (zp.particles.dispose(), this.flames.delete(Tp), this.lit.delete(Tp));
        Zp && this.draw(pp, op, op);
        for (const Tp of this.lit) this.draw(pp, op, Tp)
      }
      dispose() {
        for (const pp of this.flames.values()) pp.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(pp, op) {
        var gp;
        const Zp = pp.getLocalPlayerMovement();
        return !!Zp && (null !== (Tp = {
          option: null !== (gp = pp.getClientOption(op, "jumpHoldThrust")) && void 0 !== gp ? gp : null,
          jumping: Zp.jumpHeld,
          onGround: Zp.onGround,
          alive: pp.isAlive(op)
        }).option && Tp.option.maxUpSpeed >= 0 && Tp.jumping && !Tp.onGround && Tp.alive);
        var Tp
      }
      draw(pp, op, gp) {
        var Zp, Tp;
        const zp = this.pos;
        if (!pp.readDrawnPosition(gp, zp)) return;
        const Op = pp.readDrawnPosition(op, this.camera) ? this.camera : zp;
        if (!((zp[0] - Op[0]) ** 2 + (zp[1] - Op[1]) ** 2 + (zp[2] - Op[2]) ** 2 < 1600) || !pp.particlesEnabled()) {
          const pp = this.flames.get(gp);
          return void(pp && this.setEmitting(pp, !1))
        }
        const Dp = null !== (Zp = this.flames.get(gp)) && void 0 !== Zp ? Zp : this.create(pp, gp, zp),
          ap = null !== (Tp = pp.getDrawnHeading(gp)) && void 0 !== Tp ? Tp : 0,
          Bp = this.at;
        Bp[0] = zp[0] - .35 * Math.sin(ap), Bp[1] = zp[1] + 1.05, Bp[2] = zp[2] - .35 * Math.cos(ap), Dp.particles.moveTo(Bp), this.setEmitting(Dp, !0)
      }
      setEmitting(pp, op) {
        pp.emitting !== op && (pp.emitting = op, op || (pp.offAt = performance.now()), pp.particles.setEmitRate(op ? 60 : 0))
      }
      create(pp, op, gp) {
        const Zp = {
          particles: pp.createParticles(dU, {
            pos: gp,
            half: rU
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(op, Zp), Zp
      }
    }

    function vU(pp) {
      return "Reactor Frame" === eg("reactor", pp)
    }

    function SU(pp) {
      return kg("reactor", pp) && !vU(pp) && (pp.startsWith("Reactor Glass") || pp.startsWith("Reactor Port"))
    }
    const RU = "baf2Goal";
    class FU {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [ST.e.subscribe("setDirectionArrow", (pp => {
          let {
            id: op,
            position: gp
          } = pp;
          op === RU && (this.goal = gp, this.checkedAt = -1 / 0)
        })), ST.e.subscribe("clearDirectionArrow", (pp => {
          let {
            id: op
          } = pp;
          null !== op && op !== RU || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const pp of this.subs) ST.e.unsubscribe(pp)
      }
      sideOf(pp, op, gp, Zp) {
        const Tp = this.goal;
        if (!Tp) return 0;
        gp - this.checkedAt > 1e3 && (this.checkedAt = gp, this.open = function(pp, op) {
          const [gp, Zp, Tp] = pp.map(Math.floor);
          if (!SU(op(gp, Zp, Tp))) return null;
          for (const [zp, Op] of [
              [1, 0],
              [0, 1]
            ]) {
            const pp = op(gp + zp, Zp, Tp + Op),
              Dp = op(gp - zp, Zp, Tp - Op);
            if (vU(Dp) && SU(pp)) return [zp, 0, Op];
            if (vU(pp) && SU(Dp)) return [0 - zp, 0, 0 - Op]
          }
          return null
        }(Tp, ((op, gp, Zp) => pp.blockIdToBlockName(pp.getBlockId(op, gp, Zp)))));
        const zp = this.open;
        if (!zp) return 0;
        const Op = Zp(Tp);
        if (Math.abs(Op.x - op.x) > .05 || Math.abs(Op.y - op.y) > .05) return 0;
        const Dp = Zp([Tp[0] + zp[0], Tp[1], Tp[2] + zp[2]]).x - Op.x;
        return Math.abs(Dp) < .3 ? 0 : Dp > 0 ? 1 : -1
      }
    }
    class AU {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new FU, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.Eb = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.rV = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((pp => {
          for (const op of pp) op.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(op.target, op.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.Eb || this.clear()
        }, window.addEventListener("resize", this.rV)
      }
      onAfterRender(pp, op) {
        var gp;
        this.api = pp, this.project = null !== (gp = null === op || void 0 === op ? void 0 : op.projectWorldPosToScreenPos) && void 0 !== gp ? gp : null, this.queued || this.Eb || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.Eb = !0;
        for (const pp of this.moved.keys()) pp.style.transform = "";
        this.moved.clear();
        for (const pp of this.sideLabels.keys()) pp.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.rV)
      }
      clear() {
        for (const zp of this.moved.keys()) zp.isConnected || this.moved.delete(zp);
        for (const zp of this.sideLabels.keys()) zp.isConnected || this.sideLabels.delete(zp);
        if (0 === this.arrows.length) return;
        const pp = performance.now(),
          op = pp - this.refreshedAt > 1e3;
        op && (this.refreshedAt = pp, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const gp = this.trackerBox(),
          Zp = this.barsBox(),
          Tp = this.toastBox(op);
        (gp || Zp || Tp) && op && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let zp = 0; zp < this.arrows.length; zp++) {
          const op = this.arrows[zp];
          this.labelOffsets.set(op, this.runLabelAside(op, pp));
          const Op = (gp ? this.shiftLeftOf(op, gp) : 0) || this.shiftOnScreen(op),
            Dp = Math.min(Zp ? this.liftAbove(op, Zp, Op) : 0, Tp ? this.liftAbove(op, Tp, Op) : 0),
            ap = this.moved.get(op);
          if (0 !== Op || 0 !== Dp) {
            const pp = 0 === Dp ? `translateX(${Op}px)` : `translate(${Op}px, ${Dp}px)`;
            ap !== pp && (op.style.transform = pp, this.moved.set(op, pp))
          } else void 0 !== ap && (op.style.transform = "", this.moved.delete(op))
        }
      }
      trackerBox() {
        var pp, op;
        const gp = null !== (pp = this.tracker) && void 0 !== pp && pp.isConnected ? this.tracker : null !== (op = this.trackers[0]) && void 0 !== op ? op : null;
        if (gp !== this.tracker && this.watch(gp), this.boxStale && gp) {
          var Zp, Tp, zp;
          this.boxStale = !1;
          const pp = gp.closest(".NoRoom") ? null : gp.getBoundingClientRect(),
            op = pp && pp.width > 0 ? null === (Zp = this.hud) || void 0 === Zp ? void 0 : Zp.getBoundingClientRect() : void 0,
            Op = pp && op ? Math.max(pp.top, op.top) : null !== (Tp = null === pp || void 0 === pp ? void 0 : pp.top) && void 0 !== Tp ? Tp : 0,
            Dp = pp && op ? Math.min(pp.bottom, op.bottom) : null !== (zp = null === pp || void 0 === pp ? void 0 : pp.bottom) && void 0 !== zp ? zp : 0;
          this.box = pp && pp.width > 0 && Dp > Op ? {
            left: pp.left,
            top: Op,
            right: pp.right,
            bottom: Dp
          } : null
        }
        return gp ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var pp;
          this.barsStale = !1;
          const op = null === (pp = this.statBars[0]) || void 0 === pp ? void 0 : pp.getBoundingClientRect();
          this.bars = op && op.width > 0 && op.height > 0 ? {
            left: op.left,
            top: op.top,
            right: op.right,
            bottom: op.bottom
          } : null
        }
        return this.bars
      }
      toastBox(pp) {
        var op;
        const gp = null !== (op = this.toasts[0]) && void 0 !== op ? op : null;
        if (gp !== this.toastEl || pp && gp) {
          this.toastEl = gp;
          const pp = null === gp || void 0 === gp ? void 0 : gp.getBoundingClientRect();
          this.toast = pp && pp.width > 0 && pp.height > 0 ? {
            left: pp.left,
            top: pp.top,
            right: pp.right,
            bottom: pp.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(pp, op, gp) {
        var Zp;
        const Tp = this.anchorOf(pp);
        if (!Tp) return 0;
        const zp = Tp.x + gp + (null !== (Zp = this.labelOffsets.get(pp)) && void 0 !== Zp ? Zp : 0),
          {
            halfWidth: Op,
            labelled: Dp
          } = this.extentOf(pp),
          ap = Tp.y + this.em * (Dp ? 6.2 : 3);
        return ap < op.top - 6 || zp + Op < op.left - 6 || zp - Op > op.right + 6 ? 0 : op.top - 6 - ap
      }
      watch(pp) {
        var op, gp;
        this.tracker && this.sizes.unobserve(this.tracker), null === (op = this.hud) || void 0 === op || op.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = pp, this.hud = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.closest(".Baf2QuestHud")) && void 0 !== gp ? gp : null, this.box = null, this.boxStale = !0, pp && this.sizes.observe(pp), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(pp, op) {
        var gp;
        const Zp = this.anchorOf(pp);
        if (!Zp) return 0;
        const {
          y: Tp
        } = Zp, zp = Zp.x + (null !== (gp = this.labelOffsets.get(pp)) && void 0 !== gp ? gp : 0), Op = this.em, {
          halfWidth: Dp,
          labelled: ap
        } = this.extentOf(pp), Bp = Tp - Op, Ip = zp + Dp;
        return Tp + Op * (ap ? 6.2 : 3) < op.top || Bp > op.bottom || Ip < op.left - 6 || zp - Dp > op.right ? 0 : Math.max(op.left - 6 - Ip, 6 - (zp - Dp))
      }
      shiftOnScreen(pp) {
        var op;
        const gp = this.anchorOf(pp);
        if (!gp) return 0;
        const {
          halfWidth: Zp
        } = this.extentOf(pp), Tp = gp.x + (null !== (op = this.labelOffsets.get(pp)) && void 0 !== op ? op : 0), zp = Tp + Zp - (this.innerWidth - 6);
        return zp > 0 ? -zp : Math.max(0, 6 - (Tp - Zp))
      }
      runLabelAside(pp, op) {
        var gp;
        let Zp = null;
        for (let Op = 0; Op < pp.children.length; Op++) pp.children[Op].classList.contains("DirectionArrowLabel") && (Zp = pp.children[Op]);
        if (!Zp) return 0;
        const Tp = pp.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(pp) : null,
          zp = (Tp && this.api ? this.side.sideOf(this.api, {
            x: Tp.x / this.innerWidth * 100,
            y: Tp.y / this.innerHeight * 100
          }, op, this.project) : 0) * this.halfWidthOf(Zp);
        return zp !== (null !== (gp = this.sideLabels.get(Zp)) && void 0 !== gp ? gp : 0) && (Zp.style.transform = 0 === zp ? "" : `translateX(-50%) translateX(${zp}px)`, 0 === zp ? this.sideLabels.delete(Zp) : this.sideLabels.set(Zp, zp)), zp
      }
      extentOf(pp) {
        let op = this.em,
          gp = !1;
        for (let Zp = 0; Zp < pp.children.length; Zp++) {
          const Tp = pp.children[Zp],
            zp = Tp.classList.contains("DirectionArrowLabel");
          gp ||= zp, (zp || Tp.classList.contains("DirectionArrowDistance")) && (op = Math.max(op, this.halfWidthOf(Tp)))
        }
        return {
          halfWidth: op,
          labelled: gp
        }
      }
      halfWidthOf(pp) {
        let op = this.halfWidths.get(pp);
        return void 0 === op && (op = pp.offsetWidth / 2, this.halfWidths.set(pp, op), this.sizes.observe(pp), this.labels.add(pp)), op
      }
      forgetGoneLabels() {
        for (const pp of this.labels) pp.isConnected || (this.sizes.unobserve(pp), this.halfWidths.delete(pp), this.labels.delete(pp))
      }
      anchorOf(pp) {
        const op = pp.style.translate,
          gp = this.anchors.get(pp);
        if (gp && gp.translate === op && gp.innerWidth === this.innerWidth && gp.innerHeight === this.innerHeight) return gp;
        const Zp = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(op);
        if (!Zp) return null;
        const Tp = {
          translate: op,
          x: parseFloat(Zp[1]) / 100 * this.innerWidth,
          y: parseFloat(Zp[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(pp, Tp), Tp
      }
    }
    const yU = "Baf2ArrowText";

    function sU(pp, op) {
      const gp = pp.rows.find((pp => pp.current));
      return Lp(pp.tutorial) && null !== gp && void 0 !== gp && gp.item && XT(gp) && Ap(gp.item).includes(op) ? gp.item : null
    }
    const JU = new class {
      constructor(pp) {
        this.select = pp, this.picks = new Map
      }
      open(pp, op, gp) {
        const Zp = sU(op, pp);
        null !== Zp && this.hb(pp, Zp, gp)
      }
      follow(pp, op) {
        if (Dp())
          for (const [gp, {
              item: Zp,
              had: Tp
            }] of this.picks) {
            const zp = sU(pp, gp);
            zp !== Zp && (null !== zp && op(Zp) > Tp ? this.hb(gp, zp, op) : this.picks.delete(gp))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      hb(pp, op, gp) {
        this.picks.set(pp, {
          item: op,
          had: gp(op)
        }), this.select(pp, op)
      }
    }(RT.n);

    function LU(pp) {
      return op => {
        let gp = 0;
        for (const Zp of pp.getInventoryItems())(null === Zp || void 0 === Zp ? void 0 : Zp.name) === op && (gp += null === Zp.amount ? 1 : Math.max(Zp.amount, 0));
        return gp
      }
    }

    function kU(pp, op, gp, Zp) {
      var Tp;
      pp.getClientOption(op, "canCraft") && "inventory" !== (null === (Tp = BT.b.topDialog()) || void 0 === Tp ? void 0 : Tp.menu) && (JU.open(gp, Zp.get(), LU(pp)), BT.b.toggleDialog("inventory", gp))
    }
    let MU = null,
      nU = !1;

    function XU(pp) {
      const op = (0, Iz.c)();
      pp === MU && op === nU || (MU = pp, nU = op, (0, RT.p)(function(pp, op) {
        const gp = new Map;
        for (let Zp = pp + 1; Zp <= Tp.length; Zp++) {
          const Tp = kz(Zp, pp, op);
          if (Tp)
            for (const op of Up(Zp).unlocks) gp.set(op, {
              ...Tp,
              stepsAway: Zp - pp
            })
        }
        return gp
      }(pp, op)))
    }

    function mU() {
      return (0, RT.w)(Lz(Object.keys(Fp), Fz)), () => {
        (0, RT.w)([])
      }
    }

    function WU(pp, op, gp) {
      var Zp, Tp;
      const zp = pp.getTargetedBlock();
      if (!zp || ! function(pp, op, gp) {
          if ("Chest" !== op) return !1;
          const Zp = pp.split("|")[0];
          if (!gg(Zp) || 0 === yo[Zp].outputSlots.length) return !1;
          const Tp = KC(pp);
          return gp[0] === Tp[0] && gp[1] === Tp[1] && gp[2] === Tp[2]
        }(gp, null === (Zp = pp.xG(op)) || void 0 === Zp ? void 0 : Zp.name, zp.normal)) return !1;
      const [Op, Dp, ap] = zp.aj, Bp = pp.getBlockId(Op, Dp, ap);
      return 0 === Bp || !0 === (null === (Tp = sp.k[Bp]) || void 0 === Tp ? void 0 : Tp.canBePlacedOver)
    }
    var cU = gp(12324);
    const GU = new Set(ag.b);
    class wU {
      constructor(pp) {
        this.toasts = pp, this.lastAt = -1 / 0
      }
      onAltAction(pp, op, gp) {
        const Zp = pp.getTargetedBlock();
        if (!Zp || function(pp) {
            const op = pp.split("|")[0];
            return gg(op) || null !== iZ(op) || Sp(op) || ag.b.includes(op)
          }(gp) && !GU.has(gp.split("|")[0])) return;
        const Tp = pp.xG(op);
        if (!Tp || !GU.has(Tp.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const zp = Tp.typeObj.id,
          [Op, Dp, ap] = Zp.aj,
          Bp = pp.getBlockId(Op, Dp, ap),
          Ip = sp.k[Bp];
        (0 === Bp || null !== Ip && void 0 !== Ip && Ip.El || null !== Ip && void 0 !== Ip && Ip.canBePlacedOver) && pp.isSolidToPlayerBlockId(zp) && pp.canModifyBlockAt(Op, Dp, ap) && pp.vop(Op, Dp, ap, zp) && !pp.vop(Op, Dp, ap, zp, op) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, Yp.ud)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, Yp.E.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class PU {
      constructor(pp) {
        this.show = pp, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(pp, op, gp) {
        var Zp;
        if (!op) return this.started = null, void this.gatedThisHold.clear();
        if (!pp) return void(this.started = null);
        const Tp = `${pp.x},${pp.y},${pp.z},${pp.held}`;
        if (Tp === this.started) return;
        this.started = Tp;
        const zp = sZ(pp.y) ? Xi(pp.block, pp.held, pp.level) : null;
        if (null === zp || this.gatedThisHold.has(Tp)) return;
        this.gatedThisHold.add(Tp);
        const Op = pp.block.split("|")[0];
        gp - (null !== (Zp = this.hintedAt.get(Op)) && void 0 !== Zp ? Zp : -1 / 0) < 5e3 || (this.hintedAt.set(Op, gp), this.show({
          baf2ToastText: mi(zp, pp.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var HU = gp(33);

    function uU(pp, op) {
      const gp = [...pp.baf2CoreBankPaused];
      for (const [Tp] of pp.baf2CoreBanked) gp.push(Tp);
      for (const Op of Tp) {
        for (const {
            item: pp
          }
          of Op.cost) gp.push(pp);
        for (const pp of Op.newDeposits) gp.push(pp.block);
        for (const pp of Op.unlocks) gp.push(pp, yp(pp));
        Op.reward && gp.push(Op.reward);
        for (const {
            item: pp
          }
          of null !== (Zp = null === (zp = Op.charge) || void 0 === zp ? void 0 : zp.items) && void 0 !== Zp ? Zp : []) {
          var Zp, zp;
          gp.push(pp)
        }
      }
      return {
        message: pp,
        itemNames: op([...new Set(gp)])
      }
    }
    const YU = "baf2MultiblockGuide";
    const xU = new Map;
    const QU = function(pp, op, gp, Tp) {
      let {
        localPlayerId: zp
      } = Tp;
      const Op = new fO,
        Dp = new Xb,
        Bp = new Hb,
        Ip = new wb(Bp),
        lp = (pp, op) => {
          op ? Ip.observe(pp) : Ip.unobserve(pp)
        },
        bp = new Gb,
        jp = new Yb(lp),
        qp = pp => jp.covers(pp),
        Cp = new Bj;
      let ip;
      const Up = new rO(((pp, op) => {
          ip.sendMessageToServer(pp, op)
        })),
        rp = () => {
          Up.send("baf2QuestBookRequest", null)
        },
        Vp = pp => {
          Up.send(kp, pp)
        },
        vp = pp => function(pp, op, gp) {
          const Zp = {};
          for (const Tp of gp) {
            let gp = xU.get(Tp);
            void 0 === gp && (gp = pp.getItemStat(op, Tp, "displayName"), xU.set(Tp, gp)), Zp[Tp] = gp
          }
          return Zp
        }(ip, zp, pp),
        Rp = new JT(rp),
        Fp = new Rj((() => DT.b.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        Ap = new ZI(Up, Rp, Fp),
        yp = new Jj,
        Jp = new wU(Fp),
        Lp = new PU((pp => {
          Fp.show(pp, pp.baf2ToastMs)
        })),
        np = new Gj(lp),
        Xp = new ai(np),
        mp = new IO,
        Wp = new ki,
        cp = new mO,
        Gp = new Qj({
          read: () => !1 !== HU.j.getItem(YU),
          write: pp => {
            HU.j.setItem(YU, pp)
          }
        }),
        wp = new iq(Gp),
        Pp = new dq(Gp),
        Hp = new Pq(Gp, (pp => function(pp, op) {
          const gp = nD(op.w, op.h, op.d),
            Zp = new Uint8Array(gp);
          for (let Tp = 0; Tp < gp; Tp++) {
            const gp = lq(pp, xg(op, tg(op, Tp)));
            Zp[Tp] = null === gp ? 0 : JD(gp)
          }
          return Zp
        }(ip, pp)), Vp),
        Qp = new Hq(Gp, Vp),
        Ep = new Gq,
        hp = (pp, op) => {
          let [gp, Zp, Tp] = pp;
          Ep.answered(op) || Fp.show({
            baf2ToastText: [(0, Yp.ud)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: gp,
                h: Zp,
                d: Tp
              }
            }, Yp.E.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      Hp.onSizeNotTaken(hp), Qp.onSizeNotTaken(hp);
      const tp = new Qq,
        ep = new FC(Gp),
        Np = new yC,
        po = new GC(Np),
        oo = new eC,
        Zo = new Bi,
        To = new di(Zo),
        zo = new Li(Zo),
        ao = Zo.lookSource(),
        Bo = new Qi({
          handles: pp => ao.handles(pp) || pp === xp,
          line: (pp, op) => pp === xp ? function(pp, op, gp) {
            var Zp;
            const Tp = Kp(null === (Zp = op.at(gp)) || void 0 === Zp ? void 0 : Zp.item);
            return null === Tp ? {
              key: `${ui}lookFarmEmpty`
            } : {
              key: pp.blockIdToBlockName(pp.getBlockId(gp[0], gp[1], gp[2])).endsWith("|Running") ? `${ui}lookFarmRunning` : `${ui}lookFarmWaiting`,
              keys: {
                mob: fp(Tp)
              }
            }
          }(ip, np, op) : ao.line(pp, op),
          version: () => ao.version() + np.version()
        }, (pp => vq(Gp.all(), pp, (pp => lq(ip, pp)))), (() => Rp.get().tier)),
        Io = new BC,
        bo = new OU,
        qo = new bU,
        Co = bU.blade(),
        io = new VU,
        Uo = new Mj,
        ro = new AU,
        vo = new iU,
        So = new CU;
      let Ro = -1 / 0,
        Fo = -1 / 0,
        Ao = -1 / 0;
      const so = () => {
          Up.send(go, {
            baf2IslandsAction: "close"
          }), Ao = Date.now()
        },
        Jo = [];

      function Lo(pp) {
        var op, gp, Zp, Tp, zp, Op, ap;
        "core" === (null === (op = Dp.get()) || void 0 === op ? void 0 : op.kind) && "core" !== (null === pp || void 0 === pp ? void 0 : pp.kind) && Up.send(dp, {
          baf2CoreAction: "close"
        }), "power" === (null === (gp = Dp.get()) || void 0 === gp ? void 0 : gp.kind) && "power" !== (null === pp || void 0 === pp ? void 0 : pp.kind) && Up.send("baf2PowerClose", null), "water" === (null === (Zp = Dp.get()) || void 0 === Zp ? void 0 : Zp.kind) && "water" !== (null === pp || void 0 === pp ? void 0 : pp.kind) && Up.send(Oo.B, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (Tp = Dp.get()) || void 0 === Tp ? void 0 : Tp.kind) && "terminal" !== (null === pp || void 0 === pp ? void 0 : pp.kind) && Up.send(Do, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (zp = Dp.get()) || void 0 === zp ? void 0 : zp.kind) && "islands" !== (null === pp || void 0 === pp ? void 0 : pp.kind) && so();
        const Bp = Zo.getStatus();
        "collider" === (null === (Op = Dp.get()) || void 0 === Op ? void 0 : Op.kind) && "collider" !== (null === pp || void 0 === pp ? void 0 : pp.kind) && Bp && Up.send(jo, {
          baf2ColAt: Bp.baf2ColAt,
          baf2ColAction: "close"
        });
        const Ip = pp => "reactor" === pp || "battery" === pp;
        if (Ip(null === (ap = Dp.get()) || void 0 === ap ? void 0 : ap.kind) && !Ip(null === pp || void 0 === pp ? void 0 : pp.kind)) {
          var lp, bp, jp;
          const pp = "reactor" === (null === (lp = Dp.get()) || void 0 === lp ? void 0 : lp.kind) ? null === (bp = Hp.get()) || void 0 === bp ? void 0 : bp.status.baf2RxAt : null === (jp = Qp.get()) || void 0 === jp ? void 0 : jp.status.baf2BatAt;
          pp && Vp(Mp(pp, "close"))
        }
        "quests" === (null === pp || void 0 === pp ? void 0 : pp.kind) && rp(), Dp.set(pp), null === pp && yp.release()
      }

      function ko() {
        (0, OT.l)(), Lo(null)
      }
      let Mo = new Set,
        no = !1;
      const Xo = {
        onCreate: pp => {
          ip = pp, ip.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const op of Vo) {
            const pp = yo[op].inputSlots ? bD(Op) : BD(op, Op, mp, Up);
            Jo.push((0, TT.f)(op, pp))
          }
          Jo.push((0, OT.Q)((0, Zp.createElement)(Zp.Fragment, null, (0, Zp.createElement)(Eb, {
            controller: jp
          }), (0, Zp.createElement)(Hj, {
            store: np
          }), (0, Zp.createElement)(ei, {
            store: Bo
          }), (0, Zp.createElement)(vj, {
            store: Rp
          }), (0, Zp.createElement)(yj, {
            store: Fp
          }), (0, Zp.createElement)(Lj, {
            store: yp
          }), (0, Zp.createElement)(Xj, {
            store: Uo
          }), (0, Zp.createElement)(xq, {
            store: tp
          }), (0, Zp.createElement)(sC, {
            store: Np
          })), {
            content: (0, Zp.createElement)(mb, {
              requests: Up,
              store: Dp,
              power: mp,
              water: cp,
              reactor: Hp,
              battery: Qp,
              collider: Zo,
              terminal: Wp,
              quests: Rp,
              tutorial: Ap,
              close: OT.p,
              leave: () => {
                yp.dropHeld(), (0, OT.l)()
              },
              askIslands: () => {
                Ao = -1 / 0, Ro = Date.now(), Up.send(go, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, OT.l)(), BT.b.openPage(Tg.t.SOCIAL)
              },
              showCore: pp => {
                Lo({
                  kind: "core",
                  core: pp
                }), Up.send(dp, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Lo(null)
            }
          })), Jo.push((0, zT.v)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Lo({
                kind: "quests"
              }), (0, OT.E)()
            }
          })), Jo.push(function(pp, op) {
            let gp = null,
              Zp = () => {};
            const Tp = op => {
              var Tp;
              let {
                tutorial: zp,
                tutorialKnown: Op
              } = op;
              (null === (Tp = gp) || void 0 === Tp ? void 0 : Tp.tutorial) === zp && gp.tutorialKnown === Op || (gp = {
                tutorial: zp,
                tutorialKnown: Op
              }, Zp = (0, zT.v)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: oI[zp],
                icon: {
                  kind: "icon",
                  name: pI[zp]
                },
                iconOnly: !0,
                disabled: !Op,
                className: "Baf2TutorialButton",
                onClick: () => {
                  pp.next()
                }
              }))
            };
            Tp(op.get());
            const zp = ST.e.subscribe(AT, Tp);
            return () => {
              ST.e.unsubscribe(zp), Zp()
            }
          }(Ap, Rp)), no = !1, Jo.push((0, Iz.j)((() => {
            null !== MU && XU(MU)
          }))), Jo.push(mU()), Jo.push(YT()), Jo.push(function(pp) {
            const op = LU(pp),
              gp = ST.e.subscribe(AT, (pp => {
                JU.follow(pp, op)
              }));
            return () => {
              ST.e.unsubscribe(gp), JU.clear()
            }
          }(ip)), Jo.push(function() {
            const pp = document.documentElement,
              op = (0, lj.e)(".InvenBodyRight", [], (() => {
                const op = document.querySelector(".InvenBodyRight");
                op && pp.style.setProperty("--baf2-backpack-width", `${op.offsetWidth}px`)
              }));
            return () => {
              op(), pp.style.removeProperty("--baf2-backpack-width")
            }
          }()), Jo.push(function() {
            const pp = document.documentElement;
            return pp.classList.add(yU), () => {
              pp.classList.remove(yU)
            }
          }()), Jo.push((() => {
            Ip.dispose(), Bp.dispose()
          })), Cp.start(ip), Jo.push((() => {
            Cp.dispose(), io.dispose(), Xp.dispose()
          }))
        },
        onClose: () => {
          (0, RT.t)([]), HT = null, PT = new Set, MU = null, (0, RT.p)(new Map), xU.clear();
          for (const pp of Jo) pp();
          Rp.dispose(), Bo.dispose(), Fp.dispose(), yp.dispose(), Io.dispose(), bo.dispose(ip), wp.dispose(ip), Pp.dispose(ip), ep.dispose(ip), po.dispose(ip), Np.dispose(), oo.dispose(), Gp.dispose(), Hp.dispose(), Qp.dispose(), tp.dispose(), qo.dispose(), Co.dispose(), Uo.dispose(), To.dispose(ip), zo.dispose(ip), Zo.dispose(), ro.dispose()
        },
        onAfterRender: (pp, op) => {
          var gp, Zp, Tp;
          try {
            Cp.onAfterRender(op)
          } catch (Bp) {
            console.error("Error drawing BAF2 belt items", Bp)
          }
          try {
            io.onAfterRender(ip, zp)
          } catch (Bp) {
            console.error("Error drawing BAF2 jet flames", Bp)
          }
          no || (no = !0, Up.send("baf2ClientReady", null));
          const Op = ip.getPositionView(zp);
          jp.onAfterRender(op, Op, bp), np.onAfterRender(op, Op, bp, qp), Ip.run(bp), Io.onAfterRender(ip, Op), bo.onAfterRender(ip, Op), Xp.onAfterRender(ip, Op), wp.onAfterRender(ip, Op), Pp.onAfterRender(ip, zp, Op), ep.onAfterRender(ip, zp, Op), po.onAfterRender(ip, zp), oo.onAfterRender(ip, Op), Rp.onPlayerY(Op[1]), To.onAfterRender(ip), zo.onAfterRender(ip, zp, Op);
          const ap = ip.getTargetedBlock();
          Bo.onAfterRender(ip, zp, null !== (gp = null === ap || void 0 === ap ? void 0 : ap.Gw) && void 0 !== gp ? gp : 0, null !== (Zp = null === ap || void 0 === ap ? void 0 : ap.position) && void 0 !== Zp ? Zp : null), ro.onAfterRender(ip, op), Lp.onMining(function(pp, op) {
            var gp, Zp;
            const Tp = pp.getMiningBlock();
            if (!Tp) return null;
            const zp = (0, sp.h)(pp.getBlockId(Tp[0], Tp[1], Tp[2])),
              Op = null !== (gp = null === (Zp = pp.xG(op)) || void 0 === Zp ? void 0 : Zp.name) && void 0 !== gp ? gp : null,
              Dp = pp.getItemStat(op, zp.split("|")[0], "harvestLevel");
            return {
              block: zp,
              x: Tp[0],
              y: Tp[1],
              z: Tp[2],
              held: Op,
              level: Dp
            }
          }(ip, zp), ip.isMining(), performance.now()), "dropMap" === (null === (Tp = Dp.get()) || void 0 === Tp ? void 0 : Tp.kind) && sZ(Op[1]) && ko()
        },
        onPlayerChangeBlock: (pp, op, gp, Zp, Tp, Op) => {
          pp === zp && function(pp, op, gp, Zp, Tp, zp, Op) {
            const Dp = qU(zp, Op, pp.isPlayerCrouching(op));
            if (null === Dp) return;
            if (pp.Nl(gp, Zp, Tp, Dp), !pp.getClientOption(op, "canPickUpItems")) return;
            const ap = No[Dp.split("|")[0]];
            var Bp, Ip, lp;
            void 0 !== ap && (Bp = pp.getInventoryItems(), Ip = ap, lp = Ej.e.maxItemStackSize, pp.getInventoryFreeSlotCount(op) > 0 || Bp.some((pp => null !== pp && pp.name === Ip && null !== pp.amount && pp.amount < lp))) && pp.playSound(op, (0, cU.g)("pickUp"), .5, 1)
          }(ip, pp, op, gp, Zp, Tp, Op)
        },
        onPlayerAltAction: (pp, op, gp, Zp, Tp) => {
          var Op, Dp;
          if (!ip.getClientOption(zp, "canPickUpItems")) return;
          const ap = null !== (Op = null === (Dp = ip.xG(zp)) || void 0 === Dp ? void 0 : Dp.name) && void 0 !== Op ? Op : null,
            Bp = function(pp, op) {
              const gp = pp.split("|")[0];
              return Sp(gp) && op !== tZ && "Sky Pack" !== op ? gp : null
            }(Tp, ap);
          if (null !== Bp) return void(vo.tap(Bp, performance.now()) && kU(ip, zp, Bp, Rp));
          if (!MZ(ap)) return;
          const Ip = So.isNewPress(performance.now()),
            lp = function(pp, op, gp) {
              return !MZ(op) || gp ? null : HZ(pp)
            }(Tp, ap, ip.isPlayerCrouching(zp));
          null !== lp && Ip && ip.Nl(op, gp, Zp, lp)
        },
        onPlayerAttemptAltAction: (pp, op, gp, Zp, Tp) => {
          if (function(pp, op, gp, Zp, Tp) {
              "Workbench" === Zp.split("|")[0] && pp.getClientOption(gp, "canCraft") && (JU.open("Workbench", Tp.get(), LU(pp)), op.send("baf2WorkbenchOpened", null))
            }(ip, Up, zp, Tp, Rp), WU(ip, zp, Tp)) return "preventAction";
          Jp.onAltAction(ip, zp, Tp)
        },
        onReceivedMessageFromServer: (pp, op) => {
          if ("baf2MachineStatus" === pp) {
            var gp, Zp, Tp, Bp, Ip, lp, bp, qp, rp, dp, Vp, Sp, Ap, sp, Jp, Lp;
            const pp = op,
              zp = pp.baf2MachineTaught;
            Op.set(pp.baf2MachinePos, {
              status: pp.baf2MachineStatus,
              power: null !== (gp = pp.baf2MachinePower) && void 0 !== gp ? gp : null,
              opLeftMs: null !== (Zp = pp.baf2MachineOpLeftMs) && void 0 !== Zp ? Zp : null,
              dug: pp.baf2MachineYield ? {
                item: pp.baf2MachineYield,
                name: vp([pp.baf2MachineYield])[pp.baf2MachineYield]
              } : null,
              powerCap: null !== (Tp = pp.baf2MachinePowerCap) && void 0 !== Tp ? Tp : null,
              powerRates: null !== (Bp = pp.baf2MachinePowerRates) && void 0 !== Bp ? Bp : null,
              coupled: !0 === pp.baf2MachineCoupled,
              couplerLevel: null !== (Ip = pp.baf2MachineCoupler) && void 0 !== Ip ? Ip : 1,
              taught: zp,
              taughtName: zp ? vp([zp])[zp] : null,
              tier: null !== (lp = pp.baf2MachineTier) && void 0 !== lp ? lp : null,
              input: null !== (bp = pp.baf2MachineInput) && void 0 !== bp ? bp : null,
              inertCoupler: null !== (qp = pp.baf2MachineInertCoupler) && void 0 !== qp ? qp : null,
              inputShort: null !== (rp = pp.baf2MachineInputShort) && void 0 !== rp ? rp : null,
              field: null !== (dp = pp.baf2MachineField) && void 0 !== dp ? dp : null,
              noSeeds: !0 === pp.baf2MachineNoSeeds,
              fuelFed: !0 === pp.baf2MachineFuelFed,
              fuelFeeds: !0 === pp.baf2MachineFuelFeeds,
              coreFull: !0 === pp.baf2MachineCoreFull,
              waterUnpowered: !0 === pp.baf2MachineWaterUnpowered,
              powerShort: !0 === pp.baf2MachinePowerShort,
              powerWait: !0 === pp.baf2MachinePowerWait,
              reactorPowered: !0 === pp.baf2MachineReactorPowered,
              fuelLeftMs: null !== (Vp = pp.baf2MachineFuelLeftMs) && void 0 !== Vp ? Vp : null,
              burning: null !== (Sp = pp.baf2MachineBurning) && void 0 !== Sp ? Sp : null,
              fuelKeep: null !== (Ap = pp.baf2MachineFuelKeep) && void 0 !== Ap ? Ap : null,
              water: null !== (sp = pp.baf2MachineWater) && void 0 !== sp ? sp : null,
              farm: null !== (Jp = pp.baf2MachineFarm) && void 0 !== Jp ? Jp : null,
              cryo: null !== (Lp = pp.baf2MachineCryo) && void 0 !== Lp ? Lp : null
            })
          } else if ("baf2StationOpen" === pp) {
            const pp = op.baf2Station;
            vo.consumeServerOpen(pp, performance.now()) || kU(ip, zp, pp, Rp)
          } else if ("baf2Power" === pp) {
            const pp = op;
            mp.set(pp), pp.baf2PowerOpen && (Lo({
              kind: "power"
            }), (0, OT.E)())
          } else if (pp === Oo.z) {
            const pp = op;
            cp.set(pp), pp.baf2WaterOpen && (Lo({
              kind: "water"
            }), (0, OT.E)())
          } else if ("baf2RxPlans" === pp) {
            var kp, Mp, Xp;
            const pp = op;
            Gp.hl(pp);
            const gp = new Set(pp.baf2RxPlanList.map((pp => {
              let [op, gp, Zp] = pp;
              return `${op},${gp},${Zp}`
            })));
            tp.retain(gp);
            const Zp = null === (kp = Dp.get()) || void 0 === kp ? void 0 : kp.kind,
              Tp = "reactor" === Zp ? null === (Mp = Hp.get()) || void 0 === Mp ? void 0 : Mp.status.baf2RxAt : "battery" === Zp ? null === (Xp = Qp.get()) || void 0 === Xp ? void 0 : Xp.status.baf2BatAt : void 0;
            Tp && Mo.has(Tp.join(",")) && !gp.has(Tp.join(",")) && ko(), Mo = gp
          } else if ("baf2RxStatus" === pp) {
            const pp = op;
            Hp.set(pp), pp.baf2RxOpen && (Lo({
              kind: "reactor"
            }), (0, OT.E)())
          } else if ("baf2BatStatus" === pp) {
            const pp = op;
            Qp.set(pp), pp.baf2BatOpen && (Lo({
              kind: "battery"
            }), (0, OT.E)())
          } else if ("baf2RxAlarm" === pp) tp.hl(op);
          else if ("baf2Bomb" === pp) Np.hl(op, ip.getPositionView(zp));
          else if ("baf2Fallout" === pp) oo.hl(op);
          else if ("baf2ColBeams" === pp) Zo.onBeams(op);
          else if ("baf2ColStatus" === pp) {
            const pp = op;
            var wp, Pp;
            if (Zo.onStatus(pp), pp.baf2ColOpen) Zo.onOpen(null !== (wp = null === (Pp = ip.xG(zp)) || void 0 === Pp ? void 0 : Pp.name) && void 0 !== wp ? wp : null), Lo({
              kind: "collider"
            }), (0, OT.E)()
          } else if ("baf2Terminal" === pp) {
            const pp = op;
            var Yp;
            if (Wp.apply(pp)) pp.baf2TermReset && (Lo({
              kind: "terminal"
            }), (0, OT.E)());
            else "terminal" === (null === (Yp = Dp.get()) || void 0 === Yp ? void 0 : Yp.kind) && (Dp.set(null), (0, OT.l)())
          } else if ("baf2Core" === pp) {
            var xp;
            const pp = op;
            if (ap(!0 === pp.baf2CoreNuclear), function(pp, op) {
                return "core" === (null === pp || void 0 === pp ? void 0 : pp.kind) && op.baf2CoreTier > pp.core.message.baf2CoreTier
              }(Dp.get(), pp)) return void(0, OT.l)();
            if (pp.baf2CoreRefresh && "core" !== (null === (xp = Dp.get()) || void 0 === xp ? void 0 : xp.kind)) return;
            Lo({
              kind: "core",
              core: uU(pp, vp)
            }), pp.baf2CoreRefresh || (0, OT.E)()
          } else if ("baf2WrenchUndo" === pp) {
            const {
              baf2WrenchPos: pp,
              baf2WrenchBlock: gp
            } = op;
            ip.Nl(pp[0], pp[1], pp[2], gp)
          } else if ("baf2Toast" === pp) {
            const pp = op;
            Ep.heard(performance.now(), pp.baf2ToastMs), Fp.show(pp)
          } else if ("baf2Area" === pp) yp.arrive(op, null !== Dp.get());
          else if ("baf2Quest" === pp) {
            const pp = op;
            ap(!0 === pp.baf2QuestNuclear), Rp.set(pp, function(pp, op) {
              var gp, Zp, Tp, zp, Op;
              const Dp = [];
              for (const [, , Ip, , , , , , lp, bp] of pp.baf2QuestSteps) null !== Ip && Dp.push(Ip), Dp.push(...null !== lp && void 0 !== lp ? lp : [], ...null !== bp && void 0 !== bp ? bp : []);
              pp.baf2QuestReward && Dp.push(pp.baf2QuestReward);
              const ap = null === (gp = pp.baf2QuestSide) || void 0 === gp ? void 0 : gp[2][2];
              ap && Dp.push(ap), Dp.push(...null !== (Zp = null === (Tp = pp.baf2QuestSide) || void 0 === Tp ? void 0 : Tp[2][8]) && void 0 !== Zp ? Zp : [], ...null !== (zp = null === (Op = pp.baf2QuestSide) || void 0 === Op ? void 0 : Op[2][9]) && void 0 !== zp ? zp : []);
              for (const [Ip] of null !== (Bp = pp.baf2QuestAlso) && void 0 !== Bp ? Bp : []) {
                var Bp;
                Dp.push(Ip)
              }
              return op(Dp)
            }(pp, vp)), XU(pp.baf2QuestTier)
          } else if ("baf2Route" === pp) ! function(pp, op) {
            let {
              baf2RouteCells: gp,
              baf2RouteInto: Zp
            } = op;
            0 !== gp.length && Zp ? pp.setRouteChevrons({
              cells: gp.map(((pp, op) => {
                const [Tp, , zp] = function(pp, op, gp) {
                  const Zp = gp + 1 < pp.length ? pp[gp + 1] : op;
                  return [Zp[0] - pp[gp][0], 0, Zp[2] - pp[gp][2]]
                }(gp, Zp, op);
                return {
                  pos: pp,
                  way: [Tp, zp]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : pp.setRouteChevrons(null)
          }(ip, op);
          else if ("baf2QuestBook" === pp) Rp.setBook(op);
          else if ("baf2Stalls" === pp) jp.set(op.baf2StallCells);
          else if (pp === ag.j) Cp.onMoves(op);
          else if (pp === ag.d) Cp.onLines(op);
          else if ("baf2Labels" === pp) np.hl(op);
          else if ("baf2DropMap" === pp) Lo({
            kind: "dropMap",
            dropMap: op
          }), (0, OT.E)();
          else if ("baf2Islands" === pp) {
            var hp, ep;
            const pp = op;
            if (Up.syncIslandEdits(pp.baf2IslandsAnswered), !pp.baf2IslandsOpen && "islands" !== (null === (hp = Dp.get()) || void 0 === hp ? void 0 : hp.kind)) return;
            if (pp.baf2IslandsOpen) {
              var fp, Kp;
              const op = BT.b.stack(),
                gp = "other" !== (bo = {
                  askedAtMs: Ro,
                  reaskedAtMs: Fo,
                  nowMs: Date.now(),
                  panel: null !== (fp = null === (Kp = Dp.get()) || void 0 === Kp ? void 0 : Kp.kind) && void 0 !== fp ? fp : null,
                  inGameMenu: (0, IT.r)(op),
                  everythingMenu: (0, IT.m)(op, Tg.t.SHOP) ? "shop" : (0, IT.j)(op) ? "other" : null,
                  focusInvite: void 0 !== pp.baf2IslandsFocusInvite
                }).everythingMenu && (!!bo.focusInvite || "islands" === bo.panel && "clientGame" === bo.inGameMenu || !(bo.nowMs - bo.reaskedAtMs < FT.b) && (bo.nowMs - bo.askedAtMs < FT.b ? "core" === bo.panel && "clientGame" === bo.inGameMenu && null === bo.everythingMenu : "shop" === bo.everythingMenu || null === bo.inGameMenu));
              if (Ro = -1 / 0, Fo = -1 / 0, !gp) return void so()
            }
            const gp = (Do = pp.baf2IslandsOpen, ao = "islands" === (null === (ep = Dp.get()) || void 0 === ep ? void 0 : ep.kind), Bo = Ao, Io = Date.now(), Do && !ao && Io - Bo < FT.b);
            var po;
            if (Lo({
                kind: "islands",
                islands: pp,
                arrivedAtMs: Date.now(),
                backToCore: IB(Dp.get())
              }), gp && (Ao = -1 / 0, Fo = Date.now(), Up.send(go, {
                baf2IslandsAction: "open"
              })), pp.baf2IslandsOpen) "clientGame" !== (null === (po = BT.b.topDialog()) || void 0 === po ? void 0 : po.menu) && (0, aT.j)(), (0, OT.E)()
          } else if ("baf2CoopTransfer" === pp) {
            var To;
            const pp = op;
            pp.baf2TransferOn ? (Lo({
              kind: "transfer",
              transfer: pp,
              arrivedAtMs: Date.now()
            }), (0, OT.E)()) : "transfer" === (null === (To = Dp.get()) || void 0 === To ? void 0 : To.kind) && (0, OT.l)()
          } else if ("baf2IslandLeft" === pp) {
            var zo;
            yp.dropHeld(), null !== Dp.get() && ko(), "inventory" === (null === (zo = BT.b.topDialog()) || void 0 === zo ? void 0 : zo.menu) && (0, aT.j)()
          } else "baf2Arc" === pp ? qo.hl(ip, op) : "baf2Blade" === pp ? Co.onBlade(ip, op) : "baf2JetFlame" === pp ? io.hl(ip, op) : "baf2GearPower" === pp && Uo.hl(op);
          var Do, ao, Bo, Io, bo
        }
      };
      return Xo
    }
  },
  65445: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      f: () => Dp
    });
    var Zp = gp(441),
      Tp = gp(38252),
      zp = gp(6047);

    function Op(pp) {
      const op = (0, zp.d)(pp);
      return (0, Zp.Sb)(pp, void 0 === op ? void 0 : (0, Tp.displayNameOf)(op))
    }

    function Dp(pp, op) {
      return pp(Op(op))
    }
  },
  65469: (pp, op, gp) => {
    function Zp(pp, op, gp) {
      const Zp = new Set,
        Tp = new ResizeObserver(gp),
        zp = () => {
          const op = new Set(document.querySelectorAll(pp));
          let zp = !1;
          for (const pp of Zp) op.has(pp) || (Tp.unobserve(pp), Zp.delete(pp), zp = !0);
          for (const pp of op) Zp.has(pp) || (Tp.observe(pp), Op.observe(pp, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Zp.add(pp));
          zp && gp()
        },
        Op = new MutationObserver((op => {
          op.some((pp => "attributes" === pp.type)) && gp(), op.some((op => function(pp, op, gp) {
            if ("childList" !== pp.type) return !1;
            for (const Zp of pp.addedNodes)
              if (Zp instanceof Element && (Zp.matches(op) || Zp.querySelector(op))) return !0;
            for (const Zp of pp.removedNodes)
              if (Zp instanceof Element)
                for (const pp of gp)
                  if (Zp.contains(pp)) return !0;
            return !1
          }(op, pp, Zp))) && zp()
        }));
      Op.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Dp of op) Tp.observe(Dp);
      return window.addEventListener("resize", gp), zp(), gp(), () => {
        Tp.disconnect(), Op.disconnect(), window.removeEventListener("resize", gp)
      }
    }
    gp.d(op, {
      e: () => Zp
    })
  },
  65450: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      g: () => Dp,
      j: () => Op
    });
    var Zp = gp(1209);
    const Tp = "(max-height: 420px), (max-width: 650px)";

    function zp() {
      return (0, Zp.d)(Tp)
    }

    function Op(pp) {
      return (0, Zp.j)(Tp, pp)
    }

    function Dp() {
      return (0, Zp.h)(Tp)
    }
  },
  44455: (pp, op, gp) => {
    gp.d(op, {
      d: () => qp
    });
    var Zp = gp(937),
      Tp = gp(44233);
    const zp = 1.2,
      Op = {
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
        qa: .5,
        yZp: !1
      },
      Dp = {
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
        qa: .5,
        yZp: !1
      },
      ap = {
        physicsBodyDimensions: {
          width: Zp.e.Pb,
          height: Zp.e.Hb
        },
        hitBoxDimensions: {
          width: Zp.e.Pb + .4,
          height: Zp.e.Hb + .6
        },
        eyeHeight: Zp.e.Hb * Zp.e.playerEyeToHeightRatio,
        rideHeight: Zp.e.Hb - .3,
        qa: .5,
        yZp: !1
      },
      Bp = {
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
        qa: .5,
        yZp: !1
      },
      Ip = {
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
        qa: .5,
        yZp: !1
      },
      lp = {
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
        qa: .5,
        yZp: !1
      },
      bp = {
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
        qa: .5,
        yZp: !1
      },
      jp = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Zp.e.Pb,
            height: Zp.e.Hb
          },
          hitBoxDimensions: {
            width: Zp.e.Pb + .4,
            height: Zp.e.Hb + .6
          },
          eyeHeight: Zp.e.Hb * Zp.e.playerEyeToHeightRatio,
          rideHeight: Zp.e.Hb - .1,
          qa: Tp.b.qa,
          yZp: !0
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
        },
        Camel: {
          modelScale: zp,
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
        },
        "Cave Golem": Op,
        "Draugr Zombie": {
          ...ap,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": ap,
        "Frost Golem": Op,
        "Frost Zombie": {
          ...ap,
          defaultPose: "zombie"
        },
        "Frost Skeleton": ap,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Zp.e.Pb,
            height: Zp.e.Hb
          },
          hitBoxDimensions: {
            width: Zp.e.Pb + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          qa: .5,
          yZp: !1
        },
        Wolf: Bp,
        Bear: Ip,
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
          qa: .5,
          yZp: !1
        },
        Stag: lp,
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
          qa: .5,
          yZp: !1
        },
        Gorilla: bp,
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
          qa: .5,
          yZp: !1
        },
        "Draugr Huntress": ap,
        "Magma Golem": Op,
        "Spirit Golem": Op,
        "Spirit Wolf": Bp,
        "Spirit Bear": Ip,
        "Spirit Stag": lp,
        "Spirit Gorilla": bp,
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Zp.e.Pb,
            height: Zp.e.Hb
          },
          hitBoxDimensions: {
            width: Zp.e.Pb + .4,
            height: Zp.e.Hb + .6
          },
          eyeHeight: Zp.e.Hb * Zp.e.playerEyeToHeightRatio,
          rideHeight: Zp.e.Hb - .1,
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Zp.e.Pb,
            height: Zp.e.Hb
          },
          hitBoxDimensions: {
            width: Zp.e.Pb + .4,
            height: Zp.e.Hb + .6
          },
          eyeHeight: Zp.e.Hb * Zp.e.playerEyeToHeightRatio,
          rideHeight: Zp.e.Hb - .1,
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
        },
        Zombie: {
          ...ap,
          defaultPose: "zombie"
        },
        Skeleton: ap,
        Mummy: {
          ...ap,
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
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
          qa: .5,
          yZp: !1
        },
        "Iron Guardian": Dp,
        "Gold Guardian": Dp,
        "Diamond Guardian": Dp,
        "Moonstone Guardian": Dp,
        "Iron Goofy Golem": Dp,
        "Gold Goofy Golem": Dp,
        "Diamond Goofy Golem": Dp,
        "Moonstone Goofy Golem": Dp,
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
          qa: .5,
          yZp: !1
        }
      };

    function qp(pp) {
      return jp[pp]
    }
  },
  44438: (pp, op, gp) => {
    gp.d(op, {
      B: () => Rp,
      E: () => vp,
      F: () => Vp,
      J: () => bp,
      L: () => Cp,
      N: () => Up,
      P: () => Tp,
      c: () => Ip,
      d: () => ap,
      h: () => dp,
      j: () => Bp,
      m: () => Dp,
      q: () => Op,
      u: () => zp,
      w: () => jp,
      z: () => Sp
    });
    var Zp = gp(12457);

    function Tp(pp) {
      return Math.floor(pp).toLocaleString("en-US")
    }
    const zp = 2e3,
      Op = .005,
      Dp = .001,
      ap = 2,
      Bp = "Fluid Tank",
      Ip = "Coolant Mixer",
      lp = 144;

    function bp(pp) {
      const op = pp.split("|")[0];
      return (0, Zp.j)(op) ? op === Zp.b ? "cryo" : "water" : null
    }
    const jp = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      qp = 63;

    function Cp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const gp = op ? function(pp, op, gp) {
        const Zp = jp.findIndex((Zp => {
          let [Tp, zp, Op] = Zp;
          return Tp === pp && zp === op && Op === gp
        }));
        return Zp < 0 ? 0 : 1 << Zp
      }(op[0], op[1], op[2]) : 0;
      return "maker" === pp ? {
        kind: pp,
        faces: gp
      } : "user" === pp ? {
        kind: pp,
        faces: qp & ~gp
      } : {
        kind: pp,
        faces: qp
      }
    }

    function ip(pp) {
      return "pipe" === pp || "tank" === pp || "maker" === pp
    }

    function Up(pp, op, gp) {
      return 0 !== (pp.faces & 1 << gp) && 0 !== (op.faces & 1 << (1 ^ gp)) && (ip(pp.kind) || ip(op.kind))
    }
    const rp = (pp, op, gp, Zp) => ({
        input: pp,
        inputAmount: Zp,
        output: op,
        outputAmount: gp
      }),
      dp = {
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
          recipes: [rp("Uranium Grit", "Uranium Pellet", 1, 12), rp("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [rp("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: lp,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Vp(pp, op) {
      return 1e3 * (null !== op && void 0 !== op ? op : 0) / pp.opMs
    }

    function vp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const gp = Vp(dp["Coolant Mixer"], lp) * op;
      return pp <= 0 ? 0 : Math.ceil(pp / gp - 1e-9)
    }
    const Sp = "baf2Water",
      Rp = "baf2WaterRequest"
  },
  42087: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp
    });
    const Zp = {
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
  44433: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ap,
      h: () => Vp,
      l: () => dp
    });
    var Zp = gp(12357),
      Tp = gp(12379),
      zp = gp(12457),
      Op = gp(44438),
      Dp = gp(12451);
    const ap = (0, Op.L)("pipe"),
      Bp = (0, Op.L)("tank"),
      Ip = (0, Op.L)("port"),
      lp = "Reactor Port";

    function bp(pp, op, gp) {
      const Zp = new Set([zp.c, zp.b, lp, ...op, ...gp, ...pp ? [Op.j] : []]);
      return {
        makers: new Set(op),
        roots: Zp
      }
    }
    const jp = {
        water: bp(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Op.c]),
        cryo: bp(!1, [Op.c], [])
      },
      qp = new Set([...jp.water.roots, ...jp.cryo.roots]),
      Cp = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      ip = Tp.h.map((pp => Cp[pp])),
      Up = ip.map((pp => {
        let [op, gp, Zp] = pp;
        return Op.w.findIndex((pp => {
          let [Tp, zp, Op] = pp;
          return Tp === op && zp === gp && Op === Zp
        }))
      }));

    function rp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const gp = Zp.k[pp],
        Tp = null === gp || void 0 === gp ? void 0 : gp.meta.rootName,
        bp = jp[op];
      if (!Tp || !bp.roots.has(Tp)) return null;
      if ((0, zp.j)(Tp)) return (0, Op.J)(gp.name) === op ? ap : null;
      if (Tp === Op.j) return Bp;
      if (Tp === lp) return gp.name.endsWith("|Water") ? Ip : null;
      const [qp, Cp] = Dp.g[(gp.meta.rot || 1) - 1];
      return (0, Op.L)(bp.makers.has(Tp) ? "maker" : "user", [-qp, 0, -Cp])
    }

    function dp(pp, op, gp, Tp) {
      let zp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Dp
      } = jp[zp];
      return ip.some(((Bp, Ip) => {
        var lp, bp;
        let [jp, qp, Cp] = Bp;
        const ip = pp(op + jp, gp + qp, Tp + Cp),
          dp = rp(ip, zp);
        return null !== dp && Dp.has(null !== (lp = null === (bp = Zp.k[ip]) || void 0 === bp ? void 0 : bp.meta.rootName) && void 0 !== lp ? lp : "") && !(0, Op.N)(ap, dp, Up[Ip])
      }))
    }

    function Vp(pp) {
      const op = Zp.k[pp];
      return op ? (0, Op.J)(op.name) : null
    }
    let vp = null;

    function Sp(pp) {
      if (!vp) {
        vp = new Map;
        for (const pp of ["water", "cryo"])
          for (let op = 0; op < 64; op++)
            for (const gp of [!1, !0]) vp.set((0, zp.l)(pp, op, gp), {
              El: pp,
              mask: op,
              full: gp
            })
      }
      return vp.get(pp)
    }
    const Rp = new Map(Array.from({
      length: zp.f + 1
    }, ((pp, op) => [(0, zp.p)(op), op])));

    function Fp(pp, op, gp, Tp, zp, Op) {
      return ip.some(((Dp, ap) => {
        var Bp, Ip, lp;
        let [bp, jp, qp] = Dp;
        if (0 === (Op >> ap & 1)) return !1;
        const Cp = null !== (Bp = null === (Ip = Zp.k[pp(op + bp, gp + jp, Tp + qp)]) || void 0 === Ip ? void 0 : Ip.name) && void 0 !== Bp ? Bp : "",
          ip = Sp(Cp);
        return ip ? ip.El === zp && ip.full : (null !== (lp = function(pp) {
          var op;
          return null !== (op = Rp.get(pp)) && void 0 !== op ? op : null
        }(Cp)) && void 0 !== lp ? lp : 0) > 0
      }))
    }
    class Ap {
      constructor() {
        this.reshapeOffsets = ip
      }
      handles(pp) {
        return null !== Vp(pp)
      }
      affects(pp) {
        var op, gp;
        return qp.has(null !== (op = null === (gp = Zp.k[pp]) || void 0 === gp ? void 0 : gp.meta.rootName) && void 0 !== op ? op : "")
      }
      placedBy(pp) {
        var op;
        return (null === (op = Zp.k[pp]) || void 0 === op ? void 0 : op.meta.rootName) === zp.b ? zp.c : null
      }
      shape(pp, op, gp, Tp, Dp, Bp) {
        var Ip, lp, bp;
        const jp = null !== (Ip = null === (lp = Zp.k[Dp]) || void 0 === lp ? void 0 : lp.name) && void 0 !== Ip ? Ip : "",
          qp = Bp || jp !== zp.c ? null !== (bp = (0, Op.J)(jp)) && void 0 !== bp ? bp : "water" : function(pp, op, gp, Zp) {
            return ip.some(((Tp, zp) => {
              let [Dp, Bp, Ip] = Tp;
              const lp = rp(pp(op + Dp, gp + Bp, Zp + Ip), "cryo");
              return null !== lp && "port" !== lp.kind && (0, Op.N)(ap, lp, Up[zp])
            })) ? "cryo" : "water"
          }(pp, op, gp, Tp),
          Cp = function(pp, op, gp, Zp) {
            let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              zp = 0;
            return ip.forEach(((Dp, Bp) => {
              let [Ip, lp, bp] = Dp;
              const jp = rp(pp(op + Ip, gp + lp, Zp + bp), Tp);
              jp && (0, Op.N)(ap, jp, Up[Bp]) && (zp |= 1 << Bp)
            })), zp
          }(pp, op, gp, Tp, qp),
          dp = Bp ? function(pp) {
            var op;
            return !0 === (null === (op = Sp(pp)) || void 0 === op ? void 0 : op.full)
          }(jp) : Fp(pp, op, gp, Tp, qp, Cp);
        return (0, Zp.m)((0, zp.l)(qp, Cp, dp))
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);