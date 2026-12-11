export const id = 13;
export const ids = [13];
export const modules = {
  40827: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx,
      e: () => vx
    });
    const Kx = new Map;

    function rx(xx) {
      var Ex;
      return null === xx ? null : null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
    }

    function vx(xx, Ex) {
      return Kx.set(xx, Ex), () => {
        Kx.get(xx) === Ex && Kx.delete(xx)
      }
    }
  },
  64297: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx
    });
    var Kx = Hx(44388);
    const rx = [0, 0, 0];
    class vx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx;
        this.pool = xx, this.origin = Ex, this.count = 0, this.free = []
      }
      take() {
        var xx;
        const Ex = null !== (xx = this.free.pop()) && void 0 !== xx ? xx : this.count++;
        return Ex >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Ex + 1)), this.hide(Ex), Ex
      }
      release(xx) {
        this.hide(xx), this.free.push(xx)
      }
      write(xx, Ex, Hx, rx) {
        const {
          records: vx
        } = this.pool, {
          origin: Bx
        } = this, ox = xx * Kx.d;
        vx[ox] = Ex - Bx[0], vx[ox + 1] = Hx - Bx[1], vx[ox + 2] = rx - Bx[2], vx[ox + Kx.e] = 0, this.pool.markDirty(xx)
      }
      hide(xx) {
        this.pool.records[xx * Kx.d + Kx.e] = 1, this.pool.markDirty(xx)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Bx {
      constructor(xx, Ex, Hx) {
        this.api = xx, this.model = Ex, this.initialCapacity = Hx, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(xx) {
        let Ex = this.kinds.get(xx);
        if (void 0 === Ex) {
          const Hx = this.api.createInstancePool({
            ...this.model,
            item: xx
          }, this.initialCapacity);
          null === Hx || void 0 === Hx || Hx.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Ex = Hx && new vx(Hx, this.origin), this.kinds.set(xx, Ex)
        }
        return Ex
      }
      follow(xx) {
        const {
          origin: Ex
        } = this;
        if (Math.abs(xx[0] - Ex[0]) <= 512 && Math.abs(xx[1] - Ex[1]) <= 512 && Math.abs(xx[2] - Ex[2]) <= 512) return !1;
        Ex[0] = Math.floor(xx[0]), Ex[1] = Math.floor(xx[1]), Ex[2] = Math.floor(xx[2]);
        for (const Hx of this.kinds.values()) null === Hx || void 0 === Hx || Hx.pool.setOrigin(Ex[0], Ex[1], Ex[2]);
        return !0
      }
      commit() {
        for (const xx of this.kinds.values()) null === xx || void 0 === xx || xx.commit()
      }
      dispose() {
        for (const xx of this.kinds.values()) null === xx || void 0 === xx || xx.dispose();
        this.kinds.clear()
      }
    }
  },
  64268: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => US
    });
    var Kx = Hx(76);
    const rx = [{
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
      vx = 10;
    let Bx = !0;

    function ox() {
      return Bx
    }

    function fx(xx) {
      Bx = xx
    }
    const cx = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Tx() {
      return Bx ? rx.length : vx
    }

    function px(xx) {
      var Ex, Hx;
      return null !== (Ex = null === (Hx = rx[xx - 1]) || void 0 === Hx ? void 0 : Hx.reactorTier) && void 0 !== Ex ? Ex : 0
    }

    function hx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : px(xx) > 0;
      return Hx && !Bx ? "hidden" : xx <= Ex ? "open" : Hx ? Ex < 5 ? "hidden" : Ex < vx ? "teaser" : "locked" : "locked"
    }

    function Px(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: Kx,
        n: rx
      } = Yx(xx);
      return {
        key: Ex[Kx],
        params: {
          [Kx]: Hx ? String(rx) : rx
        }
      }
    }
    const Zx = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function jx(xx, Ex) {
      return px(xx) > 0 && Ex < vx
    }

    function Yx(xx) {
      const Ex = px(xx);
      if (Ex > 0) return {
        kind: "atomic",
        n: Ex,
        short: `A${Ex}`
      };
      const Hx = function(xx) {
        return xx >= 6 && xx <= 10 ? xx - 6 + 1 : 0
      }(xx);
      return Hx > 0 ? {
        kind: "stage",
        n: Hx,
        short: `S${Hx}`
      } : {
        kind: "tier",
        n: xx,
        short: String(xx)
      }
    }

    function Sx(xx) {
      return rx[Math.max(1, Math.min(xx, rx.length)) - 1]
    }

    function dx(xx, Ex) {
      return xx < Ex ? function(xx) {
        var Ex;
        return null !== (Ex = rx[xx]) && void 0 !== Ex ? Ex : null
      }(xx) : null
    }
    const Gx = "baf2CoreRequest";

    function ux(xx) {
      var Ex;
      return null !== (Ex = xx.baf2CoreOpen) && void 0 !== Ex ? Ex : vx
    }
    const ax = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Rx(xx) {
      return ax.includes(xx)
    }
    const tx = (xx, Ex) => Ex.map((Ex => [Ex, [xx]])),
      Ax = Object.fromEntries([...tx("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...tx("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...tx("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...tx("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...tx("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...tx("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...tx("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...tx("Parts Bench", ["Focus Lens"]), ...tx("Machine Bench", ["Laser", "Collider"]), ...tx("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...tx("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...tx("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...tx("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...tx("Tool Bench", ["Mob Cage"]), ...tx("Tool Bench", ["Pocket Terminal"]), ...tx("Tool Bench", ["Comet Beacon"]), ...tx("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function bx(xx) {
      var Ex;
      return null !== (Ex = Ax[xx]) && void 0 !== Ex ? Ex : ["Workbench"]
    }

    function Qx(xx) {
      return bx(xx)[0]
    }
    rx.slice(1).map(((xx, Ex) => `Core Tier ${Ex+2}`));
    var nx = Hx(12047);
    const wx = ["on", "hud", "off"];

    function Dx(xx) {
      return "on" === xx
    }
    const Fx = "baf2RxRequest";

    function Xx(xx, Ex) {
      for (var Hx = arguments.length, Kx = new Array(Hx > 2 ? Hx - 2 : 0), rx = 2; rx < Hx; rx++) Kx[rx - 2] = arguments[rx];
      return {
        baf2RxAt: [xx[0], xx[1], xx[2]],
        baf2RxVerb: Ex,
        baf2RxArgs: Kx
      }
    }
    const qx = 2,
      gx = 4,
      Vx = 8,
      Ix = 16,
      lx = 32,
      yx = 64,
      Ux = 128,
      kx = 256,
      Mx = 512;
    var Jx = Hx(468);
    const ex = "Mob Farm",
      mx = {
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
      Lx = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Ox = {
        1: 20,
        2: 60,
        3: 120
      },
      Wx = "Caged ",
      ix = " Spawner Block";

    function zx(xx) {
      return `lifeform:${(0,Jx.Zd)(xx)}`
    }

    function Nx(xx) {
      if (!xx) return null;
      if (xx.startsWith(Wx)) {
        const Ex = xx.slice(6);
        return Lx.includes(Ex) ? Ex : null
      }
      if (xx.endsWith(ix)) {
        const Ex = xx.slice(0, -14);
        return void 0 !== mx[Ex] ? Ex : null
      }
      return null
    }

    function Cx(xx) {
      return !0 === xx.mobFarm
    }

    function sx(xx, Ex) {
      return Ox[mx[Ex]] * xx.opMs / 1e3
    }
    const xE = new Map;
    const EE = "baf2IslandsRequest",
      HE = "baf2CoopRequest";

    function KE(xx) {
      const Ex = rx.findIndex((Ex => Ex.unlocks.includes(xx)));
      return Ex < 0 ? 1 : Ex + 1
    }

    function rE(xx) {
      return Math.floor(xx).toLocaleString("en-US")
    }
    var vE = Hx(43500);
    const BE = "baf2TerminalRequest";

    function oE(xx, Ex) {
      const Hx = "number" === typeof xx ? xx : "one" === xx ? 1 : "stack" === xx ? 99 : Ex;
      return Math.min(Ex, Hx)
    }
    const fE = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function cE(xx) {
      return [0, 1, 2, 3].map((Ex => 0 !== (xx & 1 << Ex)))
    }

    function TE(xx) {
      const Ex = [];
      for (let Hx = 8; Hx + 2 < xx.length; Hx += 3) Ex.push([xx[Hx], xx[Hx + 1], xx[Hx + 2]]);
      return {
        focus: [xx[0], xx[1], xx[2]],
        lasers: cE(xx[3]),
        open: cE(xx[4]),
        live: cE(xx[5]),
        on: 1 === xx[6],
        state: fE[xx[7]],
        blockers: Ex
      }
    }
    const pE = "baf2ColRequest",
      hE = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      PE = [{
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
    const ZE = "Biomass",
      jE = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function YE(xx) {
      return {
        input: ZE,
        inputAmount: 1,
        output: xx,
        outputAmount: 1
      }
    }
    const SE = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      dE = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      GE = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      uE = function(xx, Ex) {
        return {
          input: xx,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: Ex,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      aE = function(xx, Ex) {
        return {
          ...uE(xx, Ex, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      RE = dE.map((xx => aE(xx, "Biomass", 2))),
      tE = {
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
          recipes: [uE("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), uE("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), uE("Raw Gold", "Gold Grit", 2), uE("Messy Stone", "Sand"), uE("Gravel", "Sand"), uE("Raw Voltite", "Voltite Dust", 2), uE("Moonstone", "Moonstone Dust", 4), uE("Wheat Seeds", "Fertiliser"), uE("Raw Uranium", "Uranium Grit", 2), aE("Mossy Messy Stone", "Sand"), ...RE],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [uE("Iron Grit", "Iron Bar"), uE("Copper Grit", "Copper Bar"), uE("Gold Grit", "Gold Bar"), uE("Raw Iron", "Iron Bar"), uE("Raw Copper", "Copper Bar"), uE("Raw Gold", "Gold Bar"), uE("Sand", "Glass"), uE("Messy Stone", "Stone"), ...Jx.bd.map((xx => uE(xx, "Charcoal", 1, 4))), uE("Wheat", "Bread", 1, 2), ...dE.map(((xx, Ex) => aE(xx, GE[Ex])))],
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
          recipes: [uE("Iron Bar", "Iron Plate"), uE("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [uE("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [uE("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [uE("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), uE("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), uE("Raw Gold", "Gold Grit", 3), uE("Raw Voltite", "Voltite Dust", 3), uE("Messy Stone", "Sand", 2), uE("Gravel", "Sand", 2), uE("Moonstone", "Moonstone Dust", 6), uE("Raw Uranium", "Uranium Grit", 3), aE("Mossy Messy Stone", "Sand", 2), ...RE],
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
          table: hE
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [uE("Coal", "Diamond", 1, 24), uE("Voltite Dust", "Moonstone", 1, 12)],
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
        ...vE.f
      },
      AE = {
        Crusher: [uE("Spent Pellet", "Glow Dust"), uE("Wheat Seeds", "Biomass"), uE("Wheat", "Biomass"), uE("Dead Bush", "Biomass"), uE("Dusk Moss", "Biomass"), uE("Rotten Flesh", "Biomass"), uE("Bone", "Biomass", 2)],
        "Shatter Mill": [uE("Spent Pellet", "Glow Dust"), uE("Wheat Seeds", "Biomass"), uE("Wheat", "Biomass"), uE("Dead Bush", "Biomass"), uE("Dusk Moss", "Biomass"), uE("Rotten Flesh", "Biomass"), uE("Bone", "Biomass", 2), ...Jx.bd.map((xx => uE(xx, "Biomass")))],
        Smelter: [uE("Biomass", "Fertiliser", 2)],
        Press: [uE("Coal", "Graphite", 1, 4)]
      },
      bE = "Power Coupler",
      QE = "Advanced Coupler",
      nE = "Nova Coupler",
      wE = [{
        item: bE,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: QE,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: nE,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const DE = new Map;

    function FE(xx) {
      var Ex, Hx;
      return null !== (Ex = null !== (Hx = xx.fuelSlot) && void 0 !== Hx ? Hx : xx.couplerSlot) && void 0 !== Ex ? Ex : null
    }

    function XE(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!xx.couplable) throw new Error(`${xx.kind} takes no Power Coupler`);
      let Hx = DE.get(xx);
      Hx || (Hx = [], DE.set(xx, Hx));
      let Kx = Hx[Ex];
      if (!Kx) {
        var rx;
        const {
          divisor: vx,
          powerPerS: Bx
        } = wE[Ex - 1], ox = xx.opMs / vx, fx = void 0 !== xx.fluidMade || void 0 !== xx.cryoMade ? xx.powerPerOp : Bx * ox / 1e3;
        Kx = {
          ...xx,
          fuelSlot: null,
          couplerSlot: null !== (rx = FE(xx)) && void 0 !== rx ? rx : void 0,
          opMs: ox,
          powerPerOp: fx,
          coupled: !0
        }, Ex > 1 && (Kx = {
          ...Kx,
          couplerLevel: Ex
        }), Hx[Ex] = Kx
      }
      return Kx
    }
    const qE = new Map;
    const gE = new Map;

    function VE(xx, Ex) {
      if (null === Ex || (Hx = Ex, !jE.includes(Hx))) return xx;
      var Hx;
      let Kx = gE.get(Ex);
      return Kx || (Kx = {
        ...xx,
        recipes: [YE(Ex)]
      }, gE.set(Ex, Kx)), Kx
    }

    function IE(xx) {
      return !0 === xx.synth
    }
    const lE = (xx, Ex, Hx, Kx) => ({
        output: xx,
        outputAmount: Ex,
        tier: Hx,
        inputs: Kx.map((xx => {
          let [Ex, Hx] = xx;
          return {
            item: Ex,
            amount: Hx
          }
        }))
      }),
      yE = Object.fromEntries([lE("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), lE("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), lE("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), lE("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), lE("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), lE("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), lE("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), lE("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), lE("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), lE("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), lE("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), lE("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), lE("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), lE("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), lE("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), lE("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), lE("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), lE("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), lE("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), lE("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), lE("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), lE("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), lE("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), lE("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), lE("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), lE("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), lE("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), lE("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), lE("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), lE("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((xx => [xx.output, xx]))),
      UE = new Map;

    function kE(xx, Ex) {
      let Hx = tE[xx];
      if (Ex.atomic && (Hx = function(xx) {
          const Ex = AE[xx.kind];
          if (!Ex) return xx;
          let Hx = qE.get(xx.kind);
          if (!Hx) {
            const Kx = new Set(Ex.map((xx => xx.input))),
              rx = xx.recipes.filter((xx => !Kx.has(xx.input)));
            Hx = {
              ...xx,
              recipes: [...rx, ...Ex]
            }, qE.set(xx.kind, Hx)
          }
          return Hx
        }(Hx)), Hx.synth) return VE(Hx, Ex.taught);
      if (Ex.coupled && Hx.couplable) return XE(Hx, Ex.level);
      const Kx = Hx.inputSlots && null !== Ex.taught ? yE[Ex.taught] : void 0;
      if (!Kx) return Hx;
      const rx = `${xx}|${Kx.output}`;
      let vx = UE.get(rx);
      return vx || (vx = {
        ...Hx,
        bench: Kx
      }, UE.set(rx, vx)), vx
    }
    const ME = ["Diamond", "Moonstone"];

    function JE(xx) {
      return new Set(xx.flatMap((xx => xx.bonus ? [xx.output, xx.bonus.item] : [xx.output])).filter((xx => !ME.includes(xx))))
    }
    const eE = Object.values(tE).flatMap((xx => xx.recipes));
    JE(eE.filter((xx => !0 !== xx.nuclear))), JE([...eE.filter((xx => !0 === xx.nuclear)), ...Object.values(AE).flat()]);

    function mE(xx) {
      return null === xx.inputSlot && void 0 === xx.inputSlots && void 0 === xx.powerMade && void 0 === xx.fluidMade && !xx.treeCutter && void 0 === xx.table
    }

    function LE(xx) {
      return !0 === xx.treeCutter
    }
    const OE = ["Voltite Cell"];

    function WE(xx) {
      var Ex, Hx;
      return null !== (Ex = null === (Hx = xx.fuels) || void 0 === Hx ? void 0 : Hx.some((xx => OE.includes(xx)))) && void 0 !== Ex && Ex
    }
    const iE = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(Jx.bd.map((xx => [xx, 8e3]))),
        ...Object.fromEntries(Jx.td.map((xx => [xx, 2e3]))),
        "Voltite Cell": 12e4
      },
      zE = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      NE = {
        "Uranium Deposit": 4e3
      };

    function CE(xx) {
      var Ex;
      return null !== (Ex = Object.keys(zE).find((Ex => zE[Ex] === xx))) && void 0 !== Ex ? Ex : null
    }

    function sE(xx) {
      return SE.includes(xx)
    }

    function xH(xx) {
      return !0 !== xx.nuclear || ox()
    }
    var EH = Hx(452);
    var HH = Hx(12133),
      KH = Hx(12060),
      rH = Hx(12141),
      vH = Hx(12129);
    const BH = "Reactor Controller",
      oH = "Reactor Port",
      fH = "Battery Cell",
      cH = ["fuel", "water", "waste"],
      TH = {
        fuel: oH,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      pH = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      hH = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      PH = "Reactor Frame",
      ZH = "Reactor Glass",
      jH = {
        edge: [PH],
        cap: [ZH, oH],
        wall: [ZH, oH],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [BH]
      },
      YH = {
        edge: [fH],
        cap: [fH],
        wall: [fH],
        inside: [fH],
        ctrl: [fH]
      },
      SH = ["edge", "cap", "wall", "inside"],
      dH = ["Reactor Slag"];

    function GH(xx) {
      return dH.includes(uH(xx))
    }

    function uH(xx) {
      const Ex = xx.indexOf("|");
      return Ex < 0 ? xx : xx.slice(0, Ex)
    }

    function aH(xx) {
      return uH(xx) === BH ? "reactor" : null
    }

    function RH(xx) {
      return uH(xx) !== oH ? null : xx.endsWith("|Water") ? "water" : xx.endsWith("|Waste") ? "waste" : "fuel"
    }

    function tH(xx) {
      const Ex = RH(xx);
      return null === Ex ? null : QH(TH[cH[(cH.indexOf(Ex) + 1) % cH.length]], function(xx) {
        return xx.includes(AH)
      }(xx))
    }
    const AH = "|meta|rot1|Formed",
      bH = new Set([PH, ZH, oH]);

    function QH(xx, Ex) {
      var Hx;
      const Kx = uH(xx);
      if (!bH.has(Kx)) return xx;
      if (Kx !== oH) return Ex ? Kx + AH : Kx;
      const rx = null !== (Hx = RH(xx)) && void 0 !== Hx ? Hx : "fuel";
      return Ex ? "fuel" === rx ? Kx + AH : `${Kx}${AH}|${"water"===rx?"Water":"Waste"}` : TH[rx]
    }

    function nH(xx, Ex) {
      const Hx = OH(xx, Ex);
      if ("Air" === Hx) return !1;
      const Kx = "reactor" === xx ? jH : YH;
      return SH.some((xx => Kx[xx].includes(Hx))) || "reactor" === xx && dH.includes(Hx)
    }

    function wH(xx) {
      return hH[xx]
    }

    function DH(xx) {
      var Ex;
      return null !== (Ex = pH[xx]) && void 0 !== Ex ? Ex : pH[1]
    }

    function FH(xx) {
      const [Ex, , Hx] = DH(xx);
      return [Hx, 0, -Ex]
    }

    function XH(xx, Ex, Hx, Kx, rx, vx) {
      return {
        ctrl: [xx[0], xx[1], xx[2]],
        rot: pH[Ex] ? Ex : 1,
        w: Hx,
        h: Kx,
        d: rx,
        cu: vx[0],
        cv: vx[1]
      }
    }

    function qH(xx, Ex) {
      return "reactor" === xx ? [Math.floor((Ex - 1) / 2), 0] : [0, 0]
    }

    function gH(xx, Ex, Hx, Kx, rx) {
      let vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx.rot;
      if (Hx === xx.w && Kx === xx.h && rx === xx.d && vx === xx.rot) return xx;
      const [Bx] = qH(Ex, xx.w);
      if (xx.cu === Bx && xx.cv <= 1) return XH(xx.ctrl, vx, Hx, Kx, rx, qH(Ex, Hx));
      const ox = (xx, Ex) => Math.max(1, Math.min(Ex, xx));
      return XH(xx.ctrl, vx, Hx, Kx, rx, [ox(xx.cu, Hx - 2), 0 === xx.cv ? 0 : ox(xx.cv, Kx - 2)])
    }
    const VH = 11,
      IH = 2 * VH + 1;
    new Uint8Array(IH * IH * IH);

    function lH(xx) {
      return xx.w * xx.h * xx.d
    }

    function yH(xx) {
      const Ex = FH(xx.rot);
      return [xx.ctrl[0] - Ex[0] * xx.cu, xx.ctrl[1] - xx.cv, xx.ctrl[2] - Ex[2] * xx.cu]
    }

    function UH(xx) {
      return xx.cv * xx.d * xx.w + xx.cu
    }

    function kH(xx, Ex) {
      const Hx = Ex % xx.w,
        Kx = Math.floor(Ex / xx.w) % xx.d;
      return [Hx, Math.floor(Ex / (xx.w * xx.d)), Kx]
    }

    function MH(xx, Ex) {
      const [Hx, Kx, rx] = kH(xx, Ex), vx = yH(xx), Bx = DH(xx.rot), ox = FH(xx.rot);
      return [vx[0] + ox[0] * Hx - Bx[0] * rx, vx[1] + Kx, vx[2] + ox[2] * Hx - Bx[2] * rx]
    }

    function JH(xx, Ex) {
      const Hx = yH(xx),
        Kx = DH(xx.rot),
        rx = FH(xx.rot),
        vx = Ex[0] - Hx[0],
        Bx = Ex[2] - Hx[2],
        ox = vx * rx[0] + Bx * rx[2],
        fx = -(vx * Kx[0] + Bx * Kx[2]),
        cx = Ex[1] - Hx[1];
      return ox < 0 || ox >= xx.w || cx < 0 || cx >= xx.h || fx < 0 || fx >= xx.d ? -1 : (cx * xx.d + fx) * xx.w + ox
    }

    function eH(xx, Ex) {
      if (Ex === UH(xx)) return "ctrl";
      const [Hx, Kx, rx] = kH(xx, Ex), vx = 0 === Kx || Kx === xx.h - 1, Bx = Number(0 === Hx || Hx === xx.w - 1) + Number(vx) + Number(0 === rx || rx === xx.d - 1);
      return Bx >= 2 ? "edge" : 1 === Bx ? vx ? "cap" : "wall" : "inside"
    }

    function mH(xx, Ex) {
      const [Hx, Kx, rx] = kH(xx, Ex);
      return 0 === Hx || Hx === xx.w - 1 || 0 === Kx || Kx === xx.h - 1 || 0 === rx || rx === xx.d - 1 ? -1 : ((Kx - 1) * (xx.d - 2) + (rx - 1)) * (xx.w - 2) + (Hx - 1)
    }

    function LH(xx, Ex) {
      const Hx = xx.w - 2,
        Kx = xx.d - 2,
        rx = Ex % Hx + 1,
        vx = Math.floor(Ex / Hx) % Kx + 1;
      return ((Math.floor(Ex / (Hx * Kx)) + 1) * xx.d + vx) * xx.w + rx
    }

    function OH(xx, Ex) {
      const Hx = uH(Ex);
      return "reactor" === xx && Hx === BH ? PH : Hx
    }

    function WH(xx, Ex, Hx) {
      const Kx = "ctrl" === Ex ? uH(Hx) : OH(xx, Hx);
      return ("reactor" === xx ? jH : YH)[Ex].includes(Kx) ? "ok" : "Air" === Kx ? "missing" : nH(xx, Hx) ? "wrong" : "blocked"
    }

    function iH(xx, Ex) {
      return "battery" === xx ? fH : "inside" === Ex ? null : function(xx, Ex) {
        if ("inside" === Ex || "ctrl" === Ex || "battery" === xx) return null;
        return "edge" === Ex ? PH : ZH
      }(xx, Ex)
    }
    const zH = {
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
      NH = "Collider",
      CH = "Laser",
      sH = "Star Alloy",
      xK = "Glow Dust",
      EK = [NH, "_Collider Focus"];

    function HK(xx) {
      return EK.indexOf(uH(xx))
    }

    function KK(xx) {
      return uH(xx) === CH
    }

    function rK(xx) {
      return [
        [xx[0], xx[1], xx[2]],
        [xx[0], xx[1] + 1, xx[2]]
      ]
    }
    const vK = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function BK(xx, Ex, Hx) {
      const Kx = vK[Ex];
      return [xx[0] + Kx[0] * Hx, xx[1], xx[2] + Kx[2] * Hx]
    }

    function oK(xx, Ex) {
      if (Ex[1] !== xx[1]) return null;
      const Hx = Ex[0] - xx[0],
        Kx = Ex[2] - xx[2];
      if (0 !== Hx === (0 !== Kx)) return null;
      const rx = Math.abs(Hx + Kx);
      if (rx > zH.LASER_D) return null;
      return {
        dir: Kx < 0 ? 0 : Hx > 0 ? 1 : Kx > 0 ? 2 : 3,
        aB: rx
      }
    }

    function fK(xx, Ex, Hx) {
      const Kx = Ex => Math.abs(xx[0] - Ex[0]) <= 1 && Math.abs(xx[1] - Ex[1]) <= 1;
      return Kx(Ex) || Kx(Hx)
    }

    function cK(xx, Ex) {
      return function(xx, Ex, Hx, Kx) {
        return [0, 1, 2, 3].map((rx => {
          for (let vx = 1; vx <= zH.LASER_D; vx++) {
            const Bx = BK(xx, rx, vx);
            if (fK([Bx[0], Bx[2]], Ex, Hx) || !Kx(Bx)) return !1
          }
          return !0
        }))
      }(rK(xx)[1], Ex.spawnXZ, Ex.coreXZ, (xx => xx[1] >= HH.q && xx[1] < HH.q + HH.s && xx[0] >= Ex.minXZ[0] && xx[0] <= Ex.maxXZ[0] && xx[2] >= Ex.minXZ[1] && xx[2] <= Ex.maxXZ[1]))
    }
    const TK = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function pK(xx) {
      return Math.max(48 + 16 * xx, Sx(xx).machineAllowance)
    }
    const hK = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function PK(xx) {
      const Ex = xx.split("|")[0];
      return hK.includes(Ex) ? "Solar Panel" : Ex === rH.c ? "Fluid Pipe" : HK(Ex) >= 0 ? "Collider" : (Hx = Ex, TK.includes(Hx) ? Ex : null);
      var Hx
    }
    const ZK = "buildAFactory2Game:solarPanelDescription";
    const jK = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function YK(xx, Ex) {
      var Hx;
      return null !== (Hx = jK.find((Hx => {
        var Kx;
        return (null !== (Kx = xx.level(Hx)) && void 0 !== Kx ? Kx : 0) >= Ex
      }))) && void 0 !== Hx ? Hx : null
    }
    const SK = "buildAFactory2Game:";
    let dK = null;
    const GK = {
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
      uK = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      aK = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      RK = {
        "Loot Chest": `${SK}lookRuinChestName`
      };

    function tK(xx, Ex) {
      var Hx, Kx, rx;
      let vx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ex;
      if ("Solar Panel" === PK(Ex)) return {
        name: (0, Jx.ce)(xx.displayName("Solar Panel")),
        detail: ZK,
        detailItem: null
      };
      const Bx = Ex.endsWith(" Ore"),
        fx = (dK ??= new Set([...Object.keys((0, KH.k)()), ...Object.keys((0, rH.p)())].map((xx => xx.split("|")[0]))), dK).has(Ex),
        cx = Bx || fx ? null : function(xx) {
          var Ex;
          return xx.endsWith(" Log") && !xx.startsWith("Barkless ") ? "lookLog" : xx.endsWith(" Sapling") ? "lookSapling" : xx.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Ex = GK[xx]) && void 0 !== Ex ? Ex : null
        }(Ex);
      if (!xx.isBlock(Ex) || !Bx && !fx && null === cx) return null;
      const Tx = null !== (Hx = RK[Ex]) && void 0 !== Hx ? Hx : (0, Jx.Yb)(Ex, null !== (Kx = xx.displayName(vx)) && void 0 !== Kx ? Kx : xx.displayName(Ex));
      if (null !== cx) return {
        name: Tx,
        detail: `${SK}${cx}`,
        detailItem: null
      };
      const px = null !== (rx = uK[Ex]) && void 0 !== rx ? rx : ox() ? aK[Ex] : void 0;
      if (fx && void 0 !== px) return {
        name: Tx,
        detail: `${SK}${px}`,
        detailItem: null
      };
      const hx = zE[Ex];
      if (void 0 !== hx) return {
        name: Tx,
        detail: `${SK}lookDeposit`,
        detailItem: (0, Jx.Yb)(hx, xx.displayName(hx))
      };
      const Px = xx.harvestLevel(Ex);
      if (Bx && "rock" === xx.harvestType(Ex) && 0 !== Px) {
        const Ex = YK(xx, null !== Px && void 0 !== Px ? Px : 0);
        if (Ex === jK[0]) return {
          name: Tx,
          detail: `${SK}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== Ex) return {
          name: Tx,
          detail: `${SK}lookPickaxe`,
          detailItem: (0, Jx.Yb)(Ex, xx.displayName(Ex))
        }
      }
      return {
        name: Tx,
        detail: (0, Jx.ce)(xx.description(Ex)),
        detailItem: null
      }
    }

    function AK(xx) {
      return xx < HH.q - 24
    }
    const bK = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const QK = "Wrench",
      nK = "Nova Wrench";

    function wK(xx) {
      return xx === QK || xx === nK
    }
    const DK = [...HH.L, "Belt Lift", "Belt Drop"];
    const FK = ["Belt Lift", "Belt Drop"],
      XK = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function qK(xx) {
      return xx.split("|")[0]
    }

    function gK(xx) {
      const Ex = /\|rot(\d)/.exec(xx);
      return Ex ? Number(Ex[1]) : 1
    }

    function VK(xx) {
      return xx % 4 + 1
    }

    function IK(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === Ex && "" === Hx ? xx : `${xx}|meta|rot${Ex}${Hx}`
    }

    function lK(xx) {
      return qK(xx) === HH.A ? (0, HH.R)(xx) ? "gateRight" : "gateLeft" : (0, HH.X)(xx)
    }

    function yK(xx) {
      const Ex = qK(xx),
        Hx = gK(xx);
      if (HH.L.includes(Ex)) return (0, HH.O)(Ex, VK(Hx), null);
      if (Ex === HH.h) return (0, HH.$)(VK(Hx), (0, HH.U)(xx));
      if (Ex === HH.D) {
        const Kx = XK[(0, HH.X)(xx)];
        return null === Kx ? IK(Ex, VK(Hx)) : IK(Ex, Hx, HH.F[Kx])
      }
      return Ex === HH.A ? (0, HH.R)(xx) ? IK(Ex, VK(Hx)) : IK(Ex, Hx, HH.n) : vH.b.includes(Ex) && !FK.includes(Ex) || sE(Ex) ? IK(Ex, VK(Hx)) : null
    }

    function UK(xx) {
      return vH.b.includes(xx) || sE(xx) || null !== PK(xx)
    }

    function kK(xx) {
      return "Solar Panel" === PK(xx)
    }
    const MK = "buildAFactory2Game:",
      JK = {
        leftFront: `${MK}lookSplitDetail_leftFront`,
        frontRight: `${MK}lookSplitDetail_frontRight`,
        gateRight: `${MK}lookGateDetail_gateRight`
      };

    function eK(xx, Ex) {
      var Hx;
      let Kx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const rx = lK(xx),
        vx = null === rx ? null : `${MK}${rx.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${rx}`,
        Bx = null === rx ? null : null !== (Hx = JK[rx]) && void 0 !== Hx ? Hx : null;
      if (wK(Ex) && Kx) {
        const Hx = qK(xx);
        return Ex === nK && ox() && function(xx) {
          return DK.includes(qK(xx))
        }(xx) ? {
          mode: vx,
          detail: Bx,
          next: `${MK}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: vx,
          detail: Bx,
          next: UK(Hx) && !kK(Hx) ? `${MK}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const fx = wK(Ex) ? yK(xx) : null;
      if (null === fx) return {
        mode: vx,
        detail: Bx,
        next: null,
        nextState: null
      };
      const cx = lK(fx);
      return null === cx || gK(fx) !== gK(xx) ? {
        mode: vx,
        detail: Bx,
        next: `${MK}lookWrenchTurn`,
        nextState: null
      } : {
        mode: vx,
        detail: Bx,
        next: `${MK}lookWrenchNext`,
        nextState: `${MK}lookWrenchState_${cx}`
      }
    }
    const mK = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const LK = "Arc Caster",
      OK = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      WK = (Object.values(OK), "Jet Chestplate"),
      iK = "Nova Jet Chestplate",
      zK = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      NK = Object.values(zK);

    function CK(xx, Ex, Hx) {
      return Math.min(function(xx) {
        return ox() && px(xx) >= 5 ? 20 : 10
      }(Hx), Math.floor(function(xx, Ex) {
        return Math.max(0, xx) + (ox() ? Math.max(0, Ex) : 0)
      }(xx, Ex) / 5))
    }

    function sK(xx, Ex, Hx) {
      const Kx = CK(Ex, Hx, xx),
        rx = px(xx),
        vx = (rx >= 3 ? 55 : rx >= 1 ? 50 : xx >= 8 ? 45 : 30) + Kx,
        Bx = Math.max(100 + Kx, 2 * vx);
      return {
        arcDamage: vx,
        arcPierce: xx >= 7 ? 2 : 1,
        arcChain: xx >= 10,
        barrierMax: (rx >= 4 ? 100 : rx >= 2 ? 90 : xx >= 9 ? 80 : xx >= 6 ? 60 : 40) + 5 * Kx,
        barrierRegenPerS: rx >= 5 ? 20 : xx >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * Kx,
        novaShieldRegenPerS: 32,
        bladeDamage: Bx,
        bladePunch: Math.round(.5 * Bx),
        forgeRank: Kx
      }
    }
    const xr = {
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
    var Er = Hx(40827),
      Hr = Hx(4066),
      Kr = Hx(4058),
      rr = Hx(25),
      vr = Hx(1987),
      Br = Hx(1311),
      or = Hx.n(Br);

    function fr(xx) {
      return !0 === xx.field
    }
    const cr = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Tr(xx) {
      return cr.has(xx) ? `buildAFactory2Game:itemPlural_${(0,Jx.Zd)(xx)}` : null
    }
    var pr = Hx(1391),
      hr = Hx(1700),
      Pr = Hx(2557),
      Zr = Hx(2395),
      jr = Hx(1724),
      Yr = Hx(40823),
      Sr = Hx(30),
      dr = Hx(40815),
      Gr = Hx(44395);
    const ur = "baf2QuestView",
      ar = "baf2PlayerY",
      Rr = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class tr {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = xx, this.view = {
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
      set(xx, Ex) {
        var Hx, Kx, rx, vx, Bx, ox, fx, cx;
        const Tx = JSON.stringify(xx.baf2QuestName) === JSON.stringify(this.view.name),
          px = new Set(this.view.rows.filter((xx => xx.done)).map((xx => xx.id))),
          hx = new Set(this.view.rows.filter((xx => xx.justFinished)).map((xx => xx.id))),
          Px = xx.baf2QuestSide,
          Zx = null !== Px && !0 === xx.baf2QuestSideFocus;
        let jx = !1,
          Yx = 0;
        const Sx = xx.baf2QuestSteps.map((xx => {
            const Ex = Xr(xx, Rr.has(xx[0]) ? xx[0] : "" + Yx++),
              Hx = Tx && Ex.done && !px.has(Ex.id);
            return Ex.justFinished = Hx || Tx && Ex.done && hx.has(Ex.id), jx ||= Hx, Ex
          })),
          dx = Fr(Sx);
        dx >= 0 && !Zx && (Sx[dx].current = !0);
        const Gx = !Tx && null !== xx.baf2QuestName,
          ux = JSON.stringify(Px && [Px[0], Px[1]]),
          ax = ux === JSON.stringify(null !== (Hx = null === (Kx = this.view.side) || void 0 === Kx ? void 0 : Kx.name) && void 0 !== Hx ? Hx : null),
          Rx = null !== Px && !this.sidesSeen.has(ux);
        Rx && this.sidesSeen.add(ux), this.serverTutorial = null !== (rx = xx.baf2QuestTutorial) && void 0 !== rx ? rx : "on", (null !== (vx = xx.baf2QuestTutorialSeq) && void 0 !== vx ? vx : 0) >= this.pickSeq && this.endPick();
        const tx = !Tx || !ax || xx.baf2QuestTier !== this.view.tier;
        this.view = {
          name: xx.baf2QuestName,
          rows: Sx,
          reward: xx.baf2QuestReward,
          goal: xx.baf2QuestGoal,
          pulse: this.view.pulse + (jx || Gx ? 1 : 0),
          itemNames: Ex,
          side: Px && {
            name: [Px[0], Px[1]],
            row: {
              ...Xr(Px[2], "side"),
              current: Zx
            },
            goal: null !== (Bx = Px[3]) && void 0 !== Bx ? Bx : null
          },
          sideCameUpAt: Rx ? Date.now() : this.view.sideCameUpAt,
          tier: xx.baf2QuestTier,
          core: xx.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (ox = xx.baf2QuestAlso) && void 0 !== ox ? ox : [],
          depth: null !== (fx = xx.baf2QuestDepth) && void 0 !== fx ? fx : null,
          tutorial: null !== (cx = this.pickedTutorial) && void 0 !== cx ? cx : this.serverTutorial,
          tutorialKnown: !0
        }, this.ap(), jx && this.scheduleClear(), tx && this.requestBook()
      }
      setTutorial(xx) {
        return this.endPick(), this.pickedTutorial = xx, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.ap()
        }), Gr.c), this.view = {
          ...this.view,
          tutorial: xx
        }, this.ap(), this.pickSeq
      }
      onPlayerY(xx) {
        const Ex = Math.floor(xx);
        Ex !== this.playerY && (this.playerY = Ex, this.view.depth && Sr.l.ap(ar, Ex))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(xx) {
        this.view = {
          ...this.view,
          chapters: xx.baf2BookChapters
        }, this.ap()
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
            rows: this.view.rows.map((xx => xx.justFinished ? {
              ...xx,
              justFinished: !1
            } : xx))
          }, this.ap()
        }), 2400)
      }
      ap() {
        Sr.l.ap(ur, this.view, !0)
      }
    }

    function Ar(xx, Ex) {
      return xx.sideCameUpAt > 0 && Ex - xx.sideCameUpAt < 2400
    }

    function br(xx) {
      return (null === xx.name || Qr(xx)) && null === xx.side && null !== xx.chapters
    }

    function Qr(xx) {
      var Ex;
      return "quest_forgeOngoing" === (null === (Ex = xx.name) || void 0 === Ex ? void 0 : Ex[0])
    }

    function nr(xx) {
      return xx.filter((xx => !Rr.has(xx.key)))
    }

    function wr(xx) {
      return xx.key.startsWith("stepCraft")
    }

    function Dr(xx, Ex) {
      const Hx = new Set,
        Kx = xx.side ? [...xx.rows, xx.side.row] : xx.rows;
      for (const vx of Kx)
        if (!vx.done) {
          !vx.item || Ex && !wr(vx) || Hx.add(vx.item);
          for (const [xx, Ex, Kx] of null !== (rx = vx.chips) && void 0 !== rx ? rx : []) {
            var rx;
            Ex < Kx && Hx.add(xx)
          }
        } return Hx
    }

    function Fr(xx) {
      const Ex = xx.findIndex((xx => !xx.done && !xx.away));
      return Ex >= 0 ? Ex : xx.findIndex((xx => !xx.done))
    }

    function Xr(xx, Ex) {
      let [Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px] = xx;
      return {
        id: Ex,
        key: Hx,
        params: Kx,
        item: rx,
        amount: vx,
        total: Bx,
        done: ox,
        chips: null !== fx && void 0 !== fx ? fx : null,
        current: !1,
        away: !0 === cx,
        madeFor: null !== Tx && void 0 !== Tx ? Tx : [],
        also: null !== px && void 0 !== px ? px : [],
        justFinished: !1
      }
    }
    const qr = "baf2QuestItems",
      gr = new Set;
    let Vr = new Set,
      Ir = null;

    function lr(xx) {
      const Ex = Dx(xx.tutorial),
        Hx = Ex ? Dr(xx, !0) : gr;
      "inventory" === rr.d.get("openInGameMenuName") ? (Ir = null, (0, dr.p)(Hx)) : Ir = Hx;
      const Kx = Ex ? Dr(xx, !1) : gr;
      (0, Yr.c)(Kx, Vr) || (Vr = Kx, Sr.l.ap(qr, Vr))
    }

    function yr() {
      return (0, jr.c)(qr, (() => Vr))
    }
    var Ur = Hx(64270);
    const kr = [{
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

    function Mr(xx, Ex) {
      return [`Deposit Seed (${xx})`, {
        item: zE[`${xx} Deposit`],
        amount: Ex
      }]
    }
    const Jr = Object.fromEntries([Mr("Coal", 8), Mr("Iron", 8), Mr("Copper", 8), Mr("Gold", 6), Mr("Voltite", 4), Mr("Uranium", 4)]),
      er = "Relay Coil",
      mr = new Map;

    function Lr(xx) {
      let Ex = mr.get(xx);
      if (!Ex) {
        const Hx = Math.max(1, xx);
        Ex = kr.filter((xx => {
          var Ex;
          return Hx >= xx.fromTier && Hx <= (null !== (Ex = xx.untilTier) && void 0 !== Ex ? Ex : 1 / 0)
        })).map((xx => xx.later && Hx >= xx.later.tier ? {
          ...xx,
          weight: xx.later.weight
        } : xx)), mr.set(xx, Ex)
      }
      return Ex
    }

    function Or(xx) {
      return Lr(xx).some((xx => {
        let {
          item: Ex
        } = xx;
        return Ex === er
      }))
    }

    function Wr(xx) {
      return xx.startsWith("Deposit Seed (")
    }

    function ir(xx, Ex) {
      const Hx = Lr(xx);
      return Ex ? Hx.filter((xx => Ex(xx.item))) : Hx
    }

    function zr(xx) {
      return xx.reduce(((xx, Ex) => xx + Ex.weight), 0)
    }

    function Nr(xx, Ex) {
      const Hx = ir(xx, Ex),
        Kx = zr(Hx);
      return Hx.map((xx => ({
        find: xx,
        chance: xx.weight / Kx
      })))
    }
    const Cr = 6e4,
      sr = new Intl.NumberFormat("en-US");

    function xv(xx, Ex) {
      const Hx = xx >= 10 ? Math.round(xx) : Math.round(10 * xx) / 10;
      return 0 === Hx ? "0" : `${Ex}${sr.format(Hx)}`
    }

    function Ev(xx) {
      return xx < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? sr.format(xx) : xx < 1e6 ? `${xx<1e5?Math.floor(xx/100)/10:Math.floor(xx/1e3)}k` : Math.floor(xx / 1e5) / 10 + "M"
    }

    function Hv(xx) {
      return xx < 0 ? "\u2212" + -xx : String(xx)
    }

    function Kv(xx, Ex) {
      const Hx = Math.max(1, Math.round(Ex));
      if (Hx < 60) return xx("buildAFactory2Game:durationSeconds", {
        seconds: String(Hx)
      });
      const Kx = Math.round(Hx / 60);
      if (Kx < 60) return xx("buildAFactory2Game:durationMinutes", {
        minutes: String(Kx)
      });
      const rx = String(Math.floor(Kx / 60));
      return Kx % 60 === 0 ? xx("buildAFactory2Game:durationWholeHours", {
        hours: rx
      }) : xx("buildAFactory2Game:durationHours", {
        hours: rx,
        minutes: String(Kx % 60)
      })
    }
    var rv = Hx(64276),
      vv = Hx(1482);

    function Bv(xx, Ex) {
      return null !== xx && xx > Ex + 1
    }

    function ov(xx) {
      const Ex = 100 * xx;
      return String(Ex <= 0 || Ex >= 1 ? Math.round(Ex) : Math.max(.1, Math.round(10 * Ex) / 10))
    }

    function fv(xx) {
      let {
        item: Ex,
        amount: Hx
      } = xx;
      return (0, vv.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, vv.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, vv.jsx)(Pr.e, {
            itemName: Ex,
            amount: 0
          })
        }), Hx > 1 && (0, vv.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", Hx]
        })]
      })
    }

    function cv(xx) {
      let {
        label: Ex,
        names: Hx
      } = xx;
      const [rx, vx] = (0, Kx.useState)(!1), Bx = Hx.join(" / ");
      return (0, vv.jsxs)(vv.Fragment, {
        children: [(0, vv.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Bx,
          "aria-expanded": rx,
          onClick: () => {
            vx(!rx)
          },
          children: Ex
        }), rx && (0, vv.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Bx
        })]
      })
    }

    function Tv(xx) {
      let {
        tier: Ex
      } = xx;
      const {
        t: Hx
      } = (0, pr.J)(), {
        key: Kx,
        params: rx
      } = Px(Ex, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), vx = Hx(`buildAFactory2Game:${Kx}`, rx);
      return (0, vv.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, vv.jsx)(hr.c, {
          name: "lock"
        }), vx]
      })
    }
    const pv = (0, Kx.createContext)(null);

    function hv() {
      const {
        t: xx
      } = (0, pr.J)(), Ex = (0, Kx.useContext)(pv);
      return (0, Kx.useEffect)((() => null === Ex || void 0 === Ex ? void 0 : Ex()), [Ex]), (0, vv.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: xx("buildAFactory2Game:recipeForQuest"),
        "aria-label": xx("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Pv(xx) {
      let {
        title: Ex,
        count: Hx,
        children: rx,
        startOpen: vx = !0
      } = xx;
      const {
        t: Bx
      } = (0, pr.J)(), [ox, fx] = (0, Kx.useState)((() => vx && !(0, rv.b)())), [cx, Tx] = (0, Kx.useState)(0), px = (0, Kx.useCallback)((() => (Tx((xx => xx + 1)), () => {
        Tx((xx => xx - 1))
      })), []);
      return (0, vv.jsxs)("div", {
        className: or()("Baf2Recipes", {
          Open: ox
        }),
        children: [(0, vv.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            fx(!ox)
          },
          "aria-expanded": ox,
          children: [Bx("buildAFactory2Game:recipesToggle", {
            title: Ex,
            count: String(Hx)
          }), (0, vv.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: ox ? "\u25be" : "\u25b8"
          })]
        }), ox && (0, vv.jsxs)(pv.Provider, {
          value: px,
          children: [(0, vv.jsx)("ul", {
            className: "Baf2RecipeList",
            children: rx
          }), cx > 0 && (0, vv.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, vv.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Bx("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const Zv = "buildAFactory2Game:",
      jv = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const Yv = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      Sv = {
        "Uranium Grit": vx,
        "Raw Uranium": vx
      };

    function dv(xx) {
      var Ex;
      return null !== (Ex = Sv[xx]) && void 0 !== Ex ? Ex : Math.max(KE(xx), Yv[xx] ? KE(Yv[xx]) : 1, function(xx) {
        const Ex = rx.findIndex((Ex => Ex.cost.some((Ex => Ex.item === xx))));
        return Ex > vx ? Ex : 1
      }(xx))
    }

    function Gv(xx, Ex) {
      return uv(Ex) ? dv(Ex) : function(xx) {
        if (jv.has(xx)) return 1;
        const Ex = rx.findIndex((Ex => Ex.newDeposits.some((Ex => {
          let {
            block: Hx
          } = Ex;
          return Hx === xx
        }))));
        return Ex < 0 ? 1 : Ex + 1
      }(xx)
    }

    function uv(xx) {
      return xx in Sv || px(dv(xx)) > 0
    }

    function av(xx, Ex) {
      return kE(xx, {
        coupled: !1,
        taught: null,
        atomic: ox() && Ex >= 11
      }).recipes
    }

    function Rv(xx, Ex) {
      const Hx = hx(xx, Ex, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : px(xx) > 0);
      return "open" === Hx || "locked" === Hx
    }

    function tv(xx, Ex) {
      return xx.map(((xx, Hx) => ({
        value: xx,
        idx: Hx,
        tier: Ex(xx)
      }))).sort(((xx, Ex) => xx.tier - Ex.tier || xx.idx - Ex.idx)).map((xx => {
        let {
          value: Ex
        } = xx;
        return Ex
      }))
    }

    function Av(xx, Ex, Hx) {
      const Kx = hx(xx, Ex);
      if ("hidden" === Kx || "open" === Kx) return null;
      if ("teaser" === Kx) return {
        tag: {
          translationKey: `${Zv}${Hx?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${Zv}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const rx = Px(xx, {
          tier: Hx ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        vx = Px(xx, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${Zv}${rx.key}`,
          params: rx.params
        },
        reason: {
          translationKey: `${Zv}${vx.key}`,
          params: vx.params
        }
      }
    }

    function bv(xx) {
      return !Wr(xx)
    }

    function Qv(xx) {
      let {
        seconds: Ex
      } = xx;
      const {
        t: Hx
      } = (0, pr.J)();
      return (0, vv.jsx)(Pv, {
        title: Hx("buildAFactory2Game:recipesCuts", {
          seconds: Ex
        }),
        count: 1,
        children: (0, vv.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, vv.jsx)(fv, {
            item: "Maple Sapling",
            amount: 1
          }), (0, vv.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, vv.jsx)(fv, {
            item: "Maple Log",
            amount: 1
          }), (0, vv.jsx)("span", {
            className: "Baf2RecipeName",
            children: Hx("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function nv(xx) {
      let {
        fertilised: Ex
      } = xx;
      const {
        t: Hx
      } = (0, pr.J)();
      return (0, vv.jsxs)(Pv, {
        title: Hx("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, vv.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, vv.jsx)(fv, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, vv.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, vv.jsx)(fv, {
            item: "Wheat",
            amount: 1
          }), (0, vv.jsx)(fv, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, vv.jsx)("span", {
            className: "Baf2RecipeName",
            children: Hx("buildAFactory2Game:recipeField")
          })]
        }), (0, vv.jsxs)("li", {
          className: or()("Baf2Recipe", {
            InUse: Ex
          }),
          children: [(0, vv.jsx)(fv, {
            item: "Fertiliser",
            amount: 1
          }), (0, vv.jsx)("span", {
            className: "Baf2RecipeName",
            children: Hx("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function wv(xx) {
      let {
        tier: Ex,
        seconds: Hx
      } = xx;
      const {
        t: Kx
      } = (0, pr.J)(), rx = function(xx) {
        return xx >= 5 ? PE : hE
      }(Ex);
      return (0, vv.jsx)(Pv, {
        title: Kx("buildAFactory2Game:recipesBringsUp", {
          seconds: Hx
        }),
        count: rx.length,
        children: rx.map((xx => {
          let {
            item: Ex,
            chance: Hx
          } = xx;
          return (0, vv.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, vv.jsx)(fv, {
              item: Ex,
              amount: 1
            }), (0, vv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ur.e)(Kx, Ex)
            }), (0, vv.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Kx("buildAFactory2Game:recipeChance", {
                percent: ov(Hx)
              })
            })]
          }, Ex)
        }))
      })
    }

    function Dv(xx) {
      let {
        tier: Ex,
        seconds: Hx,
        noSeeds: Kx
      } = xx;
      const {
        t: rx
      } = (0, pr.J)(), vx = yr(), Bx = Nr(Ex, Kx ? bv : void 0), ox = Kx && Nr(Ex).length > Bx.length, fx = Or(Ex);
      return (0, vv.jsxs)(Pv, {
        title: rx("buildAFactory2Game:recipesRecycles", {
          seconds: Hx
        }),
        count: Bx.length,
        children: [Bx.map((xx => {
          let {
            find: Ex,
            chance: Hx
          } = xx;
          return (0, vv.jsxs)("li", {
            className: "Baf2Recipe",
            children: [vx.has(Ex.item) && (0, vv.jsx)(hv, {}), (0, vv.jsx)(fv, {
              item: Ex.item,
              amount: Ex.amount
            }), (0, vv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ur.e)(rx, Ex.item)
            }), (0, vv.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: rx("buildAFactory2Game:recipeChance", {
                percent: ov(Hx)
              })
            })]
          }, Ex.item)
        })), ox && (0, vv.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vv.jsx)("span", {
            className: "Baf2RecipeName",
            children: rx("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), fx && (0, vv.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vv.jsx)("span", {
            className: "Baf2RecipeName",
            children: rx("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function Fv(xx) {
      let {
        tier: Ex,
        seconds: Hx
      } = xx;
      const {
        t: Kx
      } = (0, pr.J)(), rx = Object.entries(Jr).filter((xx => {
        let [, {
          item: Hx
        }] = xx;
        return Rv(dv(Hx), Ex, uv(Hx))
      }));
      return (0, vv.jsx)(Pv, {
        title: Kx("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: Hx
        }),
        count: rx.length,
        children: rx.map((xx => {
          let [Ex, {
            item: Hx,
            amount: rx
          }] = xx;
          return (0, vv.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, vv.jsx)(fv, {
              item: Ex,
              amount: 1
            }), (0, vv.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, vv.jsx)(fv, {
              item: Hx,
              amount: rx
            }), (0, vv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ur.e)(Kx, Hx)
            })]
          }, Ex)
        }))
      })
    }

    function Xv(xx) {
      let {
        tier: Ex,
        seconds: Hx
      } = xx;
      const {
        t: Kx
      } = (0, pr.J)(), rx = yr(), vx = tv(Object.entries(zE).filter((xx => {
        let [Hx, Kx] = xx;
        return Rv(Gv(Hx, Kx), Ex, uv(Kx))
      })), (xx => {
        let [Ex, Hx] = xx;
        return Gv(Ex, Hx)
      }));
      return (0, vv.jsx)(Pv, {
        title: Kx("buildAFactory2Game:recipesDigs", {
          seconds: Hx
        }),
        count: vx.length,
        children: vx.map((xx => {
          let [Hx, vx] = xx;
          const Bx = Gv(Hx, vx),
            ox = Bx > Ex ? Bx : null,
            fx = NE[Hx],
            cx = null === ox && rx.has(vx);
          return (0, vv.jsxs)("li", {
            className: or()("Baf2Recipe", {
              Locked: null !== ox,
              Far: Bv(ox, Ex)
            }),
            children: [cx && (0, vv.jsx)(hv, {}), (0, vv.jsx)(fv, {
              item: Hx,
              amount: 1
            }), (0, vv.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, vv.jsx)(fv, {
              item: vx,
              amount: 1
            }), (0, vv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ur.e)(Kx, vx)
            }), void 0 !== fx && (0, vv.jsx)("span", {
              className: "Baf2RecipeMore",
              children: Kx("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / fx)
              })
            }), null !== ox && (0, vv.jsx)(Tv, {
              tier: ox
            })]
          }, Hx)
        }))
      })
    }

    function qv(xx) {
      var Ex;
      let {
        def: Hx,
        seconds: Kx
      } = xx;
      const {
        t: rx
      } = (0, pr.J)();
      return (0, vv.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, vv.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (Ex = Hx.fuels) && void 0 !== Ex ? Ex : []).map((xx => (0, vv.jsx)(fv, {
            item: xx,
            amount: 1
          }, xx))), (0, vv.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, vv.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, vv.jsx)(hr.c, {
              name: "bolt"
            }), rx("buildAFactory2Game:recipePower", {
              power: rE(Hx.powerMade),
              seconds: Kx
            })]
          })]
        })
      })
    }

    function gv(xx) {
      let {
        def: Ex
      } = xx;
      const {
        t: Hx
      } = (0, pr.J)();
      return (0, vv.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, vv.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vv.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, vv.jsx)(hr.c, {
              name: "bolt"
            }), Hx("buildAFactory2Game:recipeMixer", {
              cryo: xv((0, vE.A)(Ex, Ex.cryoMade), "")
            })]
          })
        })
      })
    }

    function Vv(xx) {
      let {
        def: Ex
      } = xx;
      const {
        t: Hx
      } = (0, pr.J)();
      return (0, vv.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, vv.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vv.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, vv.jsx)(hr.c, {
              name: "bolt"
            }), Hx("buildAFactory2Game:recipeCondenser", {
              power: xv((0, vE.A)(Ex, Ex.powerPerOp), ""),
              water: xv((0, vE.A)(Ex, Ex.fluidMade), "")
            })]
          })
        })
      })
    }

    function Iv(xx) {
      let {
        kind: Ex,
        def: Hx,
        input: Kx,
        tier: rx,
        noSeeds: vx = !1
      } = xx;
      const Bx = String(Hx.opMs / 1e3);
      return LE(Hx) ? (0, vv.jsx)(Qv, {
        seconds: Bx
      }) : Hx.field ? (0, vv.jsx)(nv, {
        fertilised: null !== Kx
      }) : Hx.table ? (0, vv.jsx)(wv, {
        tier: rx,
        seconds: Bx
      }) : Hx.recycles ? (0, vv.jsxs)(vv.Fragment, {
        children: [(0, vv.jsx)(Dv, {
          tier: rx,
          seconds: Bx,
          noSeeds: vx
        }), (0, vv.jsx)(Fv, {
          tier: rx,
          seconds: Bx
        })]
      }) : mE(Hx) ? (0, vv.jsx)(Xv, {
        tier: rx,
        seconds: Bx
      }) : void 0 !== Hx.fluidMade ? (0, vv.jsx)(Vv, {
        def: Hx
      }) : void 0 !== Hx.cryoMade ? (0, vv.jsx)(gv, {
        def: Hx
      }) : void 0 !== Hx.powerMade ? (0, vv.jsx)(qv, {
        def: Hx,
        seconds: Bx
      }) : (0, vv.jsx)(lv, {
        kind: Ex,
        input: Kx,
        tier: rx,
        seconds: Bx
      })
    }

    function lv(xx) {
      let {
        kind: Ex,
        input: Hx,
        tier: Kx,
        seconds: rx
      } = xx;
      const {
        t: vx
      } = (0, pr.J)(), Bx = yr(), ox = tv(function(xx) {
        const Ex = new Map;
        for (const rx of xx) {
          var Hx, Kx;
          const xx = [rx.output, rx.outputAmount, rx.inputAmount, null === (Hx = rx.bonus) || void 0 === Hx ? void 0 : Hx.item, null === (Kx = rx.bonus) || void 0 === Kx ? void 0 : Kx.chance].join("|"),
            vx = Ex.get(xx);
          vx ? vx.inputs.push(rx.input) : Ex.set(xx, {
            inputs: [rx.input],
            inputAmount: rx.inputAmount,
            output: rx.output,
            outputAmount: rx.outputAmount,
            bonus: rx.bonus
          })
        }
        return [...Ex.values()]
      }(av(Ex, Kx).filter(xH)), (xx => dv(xx.output))).filter((xx => Rv(dv(xx.output), Kx, uv(xx.output))));
      return (0, vv.jsx)(Pv, {
        title: vx("buildAFactory2Game:recipesEach", {
          seconds: rx
        }),
        count: ox.length,
        children: ox.map((xx => {
          const Ex = null !== Hx && xx.inputs.includes(Hx),
            rx = xx.inputs.length > 3 ? [Ex ? Hx : xx.inputs[0]] : xx.inputs,
            ox = dv(xx.output) > Kx ? dv(xx.output) : null,
            fx = null === ox && Bx.has(xx.output);
          return (0, vv.jsxs)("li", {
            className: or()("Baf2Recipe", {
              InUse: Ex,
              Locked: null !== ox,
              Far: Bv(ox, Kx)
            }),
            children: [fx && (0, vv.jsx)(hv, {}), rx.map(((Ex, Hx) => (0, vv.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [Hx > 0 && (0, vv.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, vv.jsx)(fv, {
                item: Ex,
                amount: xx.inputAmount
              })]
            }, Ex))), rx.length < xx.inputs.length && (0, vv.jsx)(cv, {
              label: vx("buildAFactory2Game:recipeMore", {
                count: String(xx.inputs.length - rx.length)
              }),
              names: xx.inputs.filter((xx => !rx.includes(xx))).map((xx => (0, Ur.e)(vx, xx)))
            }), (0, vv.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, vv.jsx)(fv, {
              item: xx.output,
              amount: xx.outputAmount
            }), (0, vv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ur.e)(vx, xx.output)
            }), xx.bonus && (0, vv.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [vx("buildAFactory2Game:recipeBonus", {
                percent: ov(xx.bonus.chance)
              }), (0, vv.jsx)(fv, {
                item: xx.bonus.item,
                amount: 1
              })]
            }), null !== ox && (0, vv.jsx)(Tv, {
              tier: ox
            })]
          }, `${xx.output}|${xx.inputs[0]}`)
        }))
      })
    }

    function yv(xx) {
      let {
        taught: Ex,
        tier: Hx
      } = xx;
      const {
        t: Kx
      } = (0, pr.J)(), rx = yr(), vx = tv(Object.values(yE), (xx => xx.tier)).filter((xx => Rv(xx.tier, Hx)));
      return (0, vv.jsx)(Pv, {
        title: Kx("buildAFactory2Game:benchCanMake"),
        count: vx.length,
        startOpen: !1,
        children: vx.map((xx => {
          const vx = xx.tier > Hx,
            Bx = !vx && rx.has(xx.output);
          return (0, vv.jsxs)("li", {
            className: or()("Baf2Recipe", {
              InUse: xx.output === Ex,
              Locked: vx,
              Far: Bv(vx ? xx.tier : null, Hx)
            }),
            children: [Bx && (0, vv.jsx)(hv, {}), (0, vv.jsx)(fv, {
              item: xx.output,
              amount: xx.outputAmount
            }), (0, vv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ur.e)(Kx, xx.output)
            }), (0, vv.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), xx.inputs.map((xx => (0, vv.jsx)(fv, {
              item: xx.item,
              amount: xx.amount
            }, xx.item))), vx && (0, vv.jsx)(Tv, {
              tier: xx.tier
            })]
          }, xx.output)
        }))
      })
    }
    var Uv, kv, Mv, Jv, ev;
    const mv = tE.Generator,
      Lv = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Ov = 1e3 * (null !== (Uv = mv.powerMade) && void 0 !== Uv ? Uv : 0) / mv.opMs,
      Wv = Math.min(...(null !== (kv = mv.fuels) && void 0 !== kv ? kv : []).map((xx => iE[xx]))) / 1e3,
      iv = tE["Volt Engine"],
      zv = 1e3 * (null !== (Mv = iv.powerMade) && void 0 !== Mv ? Mv : 0) / iv.opMs,
      Nv = iE[null !== (Jv = null === (ev = iv.fuels) || void 0 === ev ? void 0 : ev[0]) && void 0 !== Jv ? Jv : ""] / 1e3;

    function Cv(xx) {
      let {
        item: Ex,
        label: Hx,
        value: Kx,
        note: rx,
        dim: vx
      } = xx;
      return (0, vv.jsxs)("li", {
        className: or()("Baf2PowerRow", {
          Dim: vx
        }),
        children: [(0, vv.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, vv.jsx)(Pr.e, {
            itemName: Ex,
            amount: 0
          })
        }), (0, vv.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, vv.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: Hx
          }), rx && (0, vv.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: rx
          })]
        }), (0, vv.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: Kx
        })]
      })
    }

    function sv(xx, Ex, Hx, Kx) {
      var rx;
      const vx = void 0 === Kx ? tE[xx] : function(xx, Ex) {
          if (null === Ex) return xx;
          let Hx = xE.get(Ex);
          return Hx || (Hx = {
            ...xx,
            powerPerOp: sx(xx, Ex),
            farmMob: Ex
          }, xE.set(Ex, Hx)), Hx
        }(tE[xx], Kx),
        Bx = Ex && vx.couplable ? XE(vx, Hx) : vx;
      return 1e3 * (null !== (rx = Bx.powerPerOp) && void 0 !== rx ? rx : 0) / Bx.opMs
    }

    function xB(xx) {
      var Ex, Hx, Kx, rx, vx, Bx, ox, fx;
      let {
        message: cx
      } = xx;
      const {
        t: Tx
      } = (0, pr.J)(), px = (xx, Ex) => Tx("buildAFactory2Game:powerPerSecond", {
        rate: xv(xx, Ex)
      }), [hx, Px] = cx.baf2PowerGenerators, Zx = cx.baf2PowerGeneratorFuel, jx = cx.baf2PowerSunPanels, Yx = null !== (Ex = cx.baf2PowerSunShare) && void 0 !== Ex ? Ex : 1, Sx = cx.baf2PowerVaults, dx = cx.baf2PowerUsers, [Gx, ux] = null !== (Hx = cx.baf2PowerEngines) && void 0 !== Hx ? Hx : [0, 0], ax = null !== (Kx = cx.baf2PowerEngineCells) && void 0 !== Kx ? Kx : 0, Rx = null !== (rx = cx.baf2PowerPads) && void 0 !== rx ? rx : 0, tx = null !== (vx = cx.baf2PowerCharge) && void 0 !== vx ? vx : 0, [Ax, bx] = null !== (Bx = cx.baf2PowerReactors) && void 0 !== Bx ? Bx : [0, 0], [Qx, nx] = null !== (ox = cx.baf2PowerBatteries) && void 0 !== ox ? ox : [0, 0];
      let wx = Tx("buildAFactory2Game:powerEngineCells", {
        amount: String(ax)
      });
      ax > 0 && ux > 0 && (wx = Tx("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(ax),
        time: Kv(Tx, ax * Nv / ux)
      }));
      let Dx = Tx("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Zx)
      });
      Zx > 0 && Px > 0 && (Dx = Tx("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Zx),
        time: Kv(Tx, Zx * Wv / Px)
      }));
      const Fx = hx + Gx + jx + Ax;
      return (0, vv.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, vv.jsxs)("section", {
          children: [(0, vv.jsxs)("h3", {
            children: [Tx("buildAFactory2Game:powerMaking"), (0, vv.jsx)("span", {
              children: px(cx.baf2PowerMadePerS, "+")
            })]
          }), (0, vv.jsxs)("ul", {
            children: [0 === Fx && (0, vv.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Tx("buildAFactory2Game:powerNoMakers")
            }), hx > 0 && (0, vv.jsx)(Cv, {
              item: "Generator",
              label: `${(0,Ur.e)(Tx,"Generator")} \xd7${hx}`,
              note: `${Tx("buildAFactory2Game:powerRunning",{amount:String(Px)})} \xb7 ${Dx}`,
              value: px(Px * Ov, "+"),
              dim: 0 === Px
            }), Gx > 0 && (0, vv.jsx)(Cv, {
              item: "Volt Engine",
              label: `${(0,Ur.e)(Tx,"Volt Engine")} \xd7${Gx}`,
              note: `${Tx("buildAFactory2Game:powerRunning",{amount:String(ux)})} \xb7 ${wx}`,
              value: px(ux * zv, "+"),
              dim: 0 === ux
            }), jx > 0 && (0, vv.jsx)(Cv, {
              item: "Solar Panel",
              label: `${(0,Ur.e)(Tx,"Solar Panel")} \xd7${jx}`,
              note: Tx(Yx < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: px(4 * jx * Yx, "+")
            }), Ax > 0 && (0, vv.jsx)(Cv, {
              item: "Reactor Frame",
              label: `${Tx("buildAFactory2Game:powerReactors")} \xd7${Ax}`,
              note: Tx("buildAFactory2Game:powerRunning", {
                amount: String(bx)
              }),
              value: px(null !== (fx = cx.baf2PowerReactorPerS) && void 0 !== fx ? fx : 0, "+"),
              dim: 0 === bx
            })]
          })]
        }), (0, vv.jsxs)("section", {
          children: [(0, vv.jsxs)("h3", {
            children: [Tx("buildAFactory2Game:powerStorage"), (0, vv.jsx)("span", {
              children: rE(cx.baf2PowerCap)
            })]
          }), (Sx > 0 || Qx > 0) && (0, vv.jsxs)("ul", {
            children: [Sx > 0 && (0, vv.jsx)(Cv, {
              item: "Charge Vault",
              label: `${(0,Ur.e)(Tx,"Charge Vault")} \xd7${Sx}`,
              value: `+${rE(8e3*Sx)}`
            }), Qx > 0 && (0, vv.jsx)(Cv, {
              item: "Battery Cell",
              label: `${Tx("buildAFactory2Game:powerBatteries")} \xd7${Qx}`,
              value: `+${rE(nx)}`
            })]
          })]
        }), (0, vv.jsxs)("section", {
          children: [(0, vv.jsxs)("h3", {
            children: [Tx("buildAFactory2Game:powerUsing"), (0, vv.jsx)("span", {
              children: px(cx.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, vv.jsxs)("ul", {
            children: [0 === dx.length && 0 === Rx && 0 === tx && (0, vv.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Tx("buildAFactory2Game:powerNoUsers")
            }), dx.map((xx => {
              let [Ex, Hx, Kx, rx, vx = 1, Bx] = xx, ox = Hx ? Tx(Lv[vx - 1], {
                name: (0, Ur.e)(Tx, Ex)
              }) : (0, Ur.e)(Tx, Ex);
              return void 0 !== Bx && (ox = Tx("buildAFactory2Game:powerFarmName", {
                name: ox,
                mob: Tx(zx(Bx))
              })), (0, vv.jsx)(Cv, {
                item: Ex,
                label: `${ox} \xd7${Kx}`,
                note: Tx("buildAFactory2Game:powerRunning", {
                  amount: String(rx)
                }),
                value: rx > 0 ? px(rx * sv(Ex, Hx, vx, Bx), "\u2212") : Tx("buildAFactory2Game:powerIdle"),
                dim: 0 === rx
              }, `${Ex}|${Hx}|${vx}|${Bx}`)
            })), Rx > 0 && (0, vv.jsx)(Cv, {
              item: "Charging Pad",
              label: `${(0,Ur.e)(Tx,"Charging Pad")} \xd7${Rx}`,
              value: Tx("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), tx > 0 && (0, vv.jsx)(Cv, {
              item: "Homestead Core",
              label: Tx("buildAFactory2Game:powerCharge"),
              value: px(tx, "\u2212")
            }), cx.baf2PowerStarved > 0 && (0, vv.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, vv.jsx)(hr.c, {
                name: "triangle-exclamation"
              }), Tx("buildAFactory2Game:powerStarved", {
                amount: String(cx.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var EB = Hx(6412),
      HB = Hx(1772),
      KB = Hx(40256);
    class rB extends KB.e {}

    function vB(xx, Ex) {
      const Hx = () => {
          const Hx = xx.get();
          if (!Hx || !Ex) return Hx;
          const [Kx, rx, vx] = Hx.baf2PowerAt;
          return Kx === Ex[0] && rx === Ex[1] && vx === Ex[2] ? Hx : null
        },
        [rx, vx] = (0, Kx.useState)(Hx);
      return (0, Kx.useEffect)((() => (vx(Hx()), xx.subscribe((() => {
        vx(Hx())
      })))), [xx, ...null !== Ex && void 0 !== Ex ? Ex : []]), rx
    }

    function BB(xx) {
      return {
        stored: xx.baf2PowerStored,
        cap: xx.baf2PowerCap,
        madePerS: xx.baf2PowerMadePerS,
        usedPerS: xx.baf2PowerUsedPerS
      }
    }

    function oB(xx) {
      let {
        stored: Ex,
        cap: Hx
      } = xx;
      return (0, vv.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, vv.jsx)("div", {
          style: {
            width: `${Math.min(100,100*Ex/Math.max(1,Hx))}%`
          }
        })
      })
    }

    function fB(xx) {
      let {
        figures: Ex,
        labelled: Hx = !1
      } = xx;
      const {
        t: Kx
      } = (0, pr.J)(), rx = Ex.madePerS - Ex.usedPerS, {
        text: vx,
        draining: Bx
      } = function(xx, Ex) {
        let {
          stored: Hx,
          cap: Kx,
          madePerS: rx,
          usedPerS: vx
        } = Ex;
        const Bx = rx - vx;
        return Hx >= Kx ? {
          text: xx("buildAFactory2Game:powerFull"),
          draining: !1
        } : Bx > .05 ? {
          text: xx("buildAFactory2Game:powerFullIn", {
            time: Kv(xx, (Kx - Hx) / Bx)
          }),
          draining: !1
        } : Bx < -.05 ? {
          text: xx("buildAFactory2Game:powerEmptyIn", {
            time: Kv(xx, Hx / -Bx)
          }),
          draining: !0
        } : {
          text: xx("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(Kx, Ex);
      return (0, vv.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, vv.jsx)(oB, {
          stored: Ex.stored,
          cap: Ex.cap
        }), (0, vv.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, vv.jsx)("span", {
            children: Kx(Hx ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: rE(Ex.stored),
              cap: rE(Ex.cap)
            })
          }), (0, vv.jsxs)("span", {
            className: or()("Baf2PowerNet", {
              Draining: Bx
            }),
            children: [Kx("buildAFactory2Game:powerPerSecond", {
              rate: xv(Math.abs(rx), rx < 0 ? "\u2212" : "+")
            }), " \xb7 ", vx]
          })]
        })]
      })
    }

    function cB(xx) {
      let {
        stored: Ex,
        cap: Hx,
        rates: Kx
      } = xx;
      const {
        t: rx
      } = (0, pr.J)();
      return Kx ? (0, vv.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, vv.jsx)(fB, {
          figures: {
            stored: Ex,
            cap: Hx,
            madePerS: Kx[0],
            usedPerS: Kx[1]
          },
          labelled: !0
        })
      }) : (0, vv.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, vv.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, vv.jsx)(oB, {
            stored: Ex,
            cap: Hx
          }), (0, vv.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, vv.jsx)("span", {
              children: rx("buildAFactory2Game:powerStoredLabelled", {
                stored: rE(Ex),
                cap: rE(Hx)
              })
            })
          })]
        })
      })
    }

    function TB(xx) {
      let {
        store: Ex,
        close: Hx
      } = xx;
      const {
        t: Kx
      } = (0, pr.J)(), rx = vB(Ex);
      return (0, vv.jsx)(EB.b, {
        close: Hx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vv.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vv.jsxs)("div", {
              children: [(0, vv.jsx)("h2", {
                id: "baf2PowerTitle",
                children: Kx("buildAFactory2Game:powerTitle")
              }), (0, vv.jsx)("p", {
                children: Kx("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, vv.jsx)(HB.k, {
              onClick: Hx
            })]
          }), rx && (0, vv.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, vv.jsx)(fB, {
              figures: BB(rx)
            }), (0, vv.jsx)(xB, {
              message: rx
            })]
          })]
        })
      })
    }

    function pB(xx) {
      var Ex;
      let {
        kind: Hx,
        def: rx,
        pH: vx,
        power: Bx,
        stored: ox,
        cap: fx
      } = xx;
      const {
        t: cx
      } = (0, pr.J)(), Tx = vB(Bx, vx), [px, hx] = (0, Kx.useState)(!1);
      return (0, vv.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, vv.jsx)(Iv, {
          kind: Hx,
          def: rx,
          input: null,
          tier: null !== (Ex = null === Tx || void 0 === Tx ? void 0 : Tx.baf2PowerTier) && void 0 !== Ex ? Ex : 1
        }), (0, vv.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: cx("buildAFactory2Game:powerTitle")
        }), Tx && (0, vv.jsx)(fB, {
          figures: BB(Tx)
        }), !Tx && (0, vv.jsx)(cB, {
          stored: ox,
          cap: fx,
          rates: null
        }), Tx && (0, vv.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            hx(!px)
          },
          "aria-expanded": px,
          children: cx(px ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Tx && px && (0, vv.jsx)(xB, {
          message: Tx
        })]
      })
    }
    class hB {
      constructor(xx) {
        this.sendMessageToServer = xx, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(xx, Ex) {
        this.sendMessageToServer(xx, Ex)
      }
      sendIslandEdit(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = Hx, this.send(xx, Ex), this.islandEdits.count
      }
      syncIslandEdits(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: Hx
        } = this, Kx = Ex - Hx.lastAtMs < Gr.c;
        Hx.count = Kx ? Math.max(Hx.count, xx) : xx
      }
    }
    const PB = (0, Kx.createContext)(null);

    function ZB() {
      const xx = (0, Kx.useContext)(PB);
      if (!xx) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return xx
    }

    function jB(xx, Ex) {
      return null !== Ex && void 0 !== Ex ? Ex : 1 === xx
    }

    function YB(xx, Ex) {
      return xx.every((xx => {
        var Hx;
        let [Kx, , rx] = xx;
        return !jB(rx, null === (Hx = Ex.get(Kx)) || void 0 === Hx ? void 0 : Hx.Ap)
      }))
    }

    function SB(xx, Ex, Hx) {
      if (0 === xx.size) return xx;
      const Kx = new Map(xx);
      for (const [rx, vx] of xx) {
        const xx = Ex.find((xx => {
          let [Ex] = xx;
          return Ex === rx
        }));
        (!xx || vx.Ap === (1 === xx[2]) || vx.atMs < Hx) && Kx.delete(rx)
      }
      return Kx
    }

    function dB(xx) {
      var Ex;
      let {
        pH: Hx,
        input: rx,
        drops: vx,
        seconds: Bx
      } = xx;
      const {
        t: ox
      } = (0, pr.J)(), fx = ZB(), [cx, Tx] = (0, Kx.useState)(new Map);
      (0, Kx.useEffect)((() => {
        vx && Tx((xx => SB(xx, vx, Date.now() - Gr.c)))
      }), [vx]), (0, Kx.useEffect)((() => {
        const xx = function(xx, Ex) {
          let Hx = null;
          for (const {
              atMs: Kx
            }
            of xx.values()) Hx = null === Hx ? Kx : Math.min(Hx, Kx);
          return null === Hx ? null : Hx + Ex
        }(cx, Gr.c);
        if (null === xx || !vx) return;
        const Ex = setTimeout((() => {
          Tx((xx => SB(xx, vx, Date.now() - Gr.c)))
        }), Math.max(0, xx - Date.now()) + 1);
        return () => {
          clearTimeout(Ex)
        }
      }), [cx, vx]);
      const px = Nx(rx),
        hx = null !== px && null !== vx && YB(vx, cx),
        Px = function(xx, Ex, Hx) {
          return null === xx || null === Ex || YB(Ex, Hx) ? 0 : Ox[mx[xx]]
        }(px, vx, cx);
      return (0, vv.jsxs)(Pv, {
        title: ox("buildAFactory2Game:farmDropsTitle", {
          seconds: Bx
        }),
        count: null !== (Ex = null === vx || void 0 === vx ? void 0 : vx.length) && void 0 !== Ex ? Ex : 0,
        children: [Px > 0 && (0, vv.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: ox("buildAFactory2Game:farmDropsPower", {
            power: String(Px)
          })
        }), (null === px || !vx) && (0, vv.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: ox("buildAFactory2Game:farmDropsEmpty")
        }), hx && (0, vv.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: ox("buildAFactory2Game:farmDropsAllVoided")
        }), null !== px && (null === vx || void 0 === vx ? void 0 : vx.map((xx => {
          var Ex;
          let [Kx, rx, vx] = xx;
          const Bx = rx < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            px = jB(vx, null === (Ex = cx.get(Kx)) || void 0 === Ex ? void 0 : Ex.Ap);
          return (0, vv.jsxs)("li", {
            className: or()("Baf2Recipe Baf2FarmDrop", {
              Voided: !px
            }),
            children: [(0, vv.jsx)(fv, {
              item: Kx,
              amount: 1
            }), (0, vv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ur.e)(ox, Kx)
            }), (0, vv.jsx)("span", {
              className: "Baf2FarmRate",
              children: ox(Bx, {
                amount: String(rx)
              })
            }), (0, vv.jsx)("button", {
              type: "button",
              className: or()("Baf2FarmToggle SmallTextBold", {
                Kept: px
              }),
              "aria-pressed": px,
              onClick: () => {
                Tx(new Map(cx).set(Kx, {
                  Ap: !px,
                  atMs: Date.now()
                })), fx.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [Hx[0], Hx[1], Hx[2]],
                  baf2FarmVoidItem: Kx
                })
              },
              children: ox(px ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, Kx)
        })))]
      })
    }
    var GB;
    const uB = String(null !== (GB = tE.Synthesizer.waterPerOp) && void 0 !== GB ? GB : 0);

    function aB(xx) {
      let {
        pH: Ex,
        taught: Hx
      } = xx;
      const {
        t: rx
      } = (0, pr.J)(), vx = ZB(), [Bx, ox] = (0, Kx.useState)(null);
      (0, Kx.useEffect)((() => {
        null !== Bx && Hx === Bx && ox(null)
      }), [Bx, Hx]);
      const fx = null !== Bx && void 0 !== Bx ? Bx : Hx;
      let cx = rx("buildAFactory2Game:synthPick");
      return null !== fx && (cx = rx("buildAFactory2Game:synthGrows", {
        name: (0, Ur.e)(rx, fx),
        input: (0, Ur.e)(rx, ZE),
        water: uB
      })), (0, vv.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, vv.jsx)("div", {
          className: or()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === fx
          }),
          children: cx
        }), (0, vv.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: jE.map(((xx, Hx) => {
            const Kx = (0, Ur.e)(rx, xx),
              Bx = xx === fx;
            return (0, vv.jsx)("li", {
              children: (0, vv.jsx)("button", {
                type: "button",
                className: or()("Baf2SynthTile", {
                  Selected: Bx
                }),
                title: Kx,
                "aria-label": Kx,
                "aria-pressed": Bx,
                onClick: () => {
                  Bx || (ox(xx), vx.send("baf2Synth", {
                    baf2SynthAt: [Ex[0], Ex[1], Ex[2]],
                    baf2SynthChoice: Hx
                  }))
                },
                children: (0, vv.jsx)(Pr.e, {
                  itemName: xx,
                  amount: 0
                })
              })
            }, xx)
          }))
        })]
      })
    }
    const RB = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function tB(xx) {
      let {
        kind: Ex,
        tier: Hx,
        coupled: Kx,
        level: rx,
        slot: vx
      } = xx;
      const {
        t: Bx
      } = (0, pr.J)(), fx = KE(bE);
      if (!Kx && null !== Hx && Hx < fx) return (0, vv.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, vv.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, vv.jsx)(hr.c, {
            name: "lock"
          })
        }), (0, vv.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Bx("buildAFactory2Game:upgradeLocked")
        }), (0, vv.jsx)("span", {
          className: "Baf2TierTag",
          children: Bx("buildAFactory2Game:tierTag", {
            tier: String(fx)
          })
        })]
      });
      const cx = function(xx, Ex) {
          if (ox() && "Crusher" !== xx && null !== Ex) {
            if (AB(nE, Ex)) return {
              item: nE,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (AB(QE, Ex)) return {
              item: QE,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: bE,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(Ex, Hx),
        Tx = Bx(Kx ? RB[rx - 1] : cx.emptyKey),
        px = null !== Hx ? function(xx, Ex, Hx, Kx) {
          if (!ox() || !Hx || "Crusher" === xx || Ex < 10) return null;
          const rx = KE(nE);
          if (Kx < 3 && rx > 1 && (2 === Kx || Ex >= rx)) return {
            tier: rx,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const vx = KE(QE);
          if (1 === Kx && vx > 1) return {
            tier: vx,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(Ex, Hx, Kx, rx) : null;
      return (0, vv.jsxs)("div", {
        className: or()("Baf2UpgradeSocket", {
          Fitted: Kx
        }),
        children: [(0, vv.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [Kx && vx, !Kx && (0, vv.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, vv.jsx)(Pr.e, {
              itemName: cx.item,
              amount: 0
            })
          })]
        }), (0, vv.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, vv.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Bx("buildAFactory2Game:upgradeTitle")
          }), (0, vv.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Tx
          }), Kx && rx >= 2 && "Crusher" === Ex && (0, vv.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Bx("buildAFactory2Game:couplerCrusherHint")
          }), px && null !== Hx && Hx < px.tier && (0, vv.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, vv.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, vv.jsx)(hr.c, {
                name: "lock"
              })
            }), Bx(px.lockedKey), (0, vv.jsx)("span", {
              className: "Baf2TierTag",
              children: Bx("buildAFactory2Game:tierTag", {
                tier: String(px.tier)
              })
            })]
          }), px && null !== Hx && Hx >= px.tier && (0, vv.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Bx(px.nextKey)
          })]
        })]
      })
    }

    function AB(xx, Ex) {
      const Hx = KE(xx);
      return Hx > 1 && Ex >= Hx
    }
    var bB = Hx(41257);
    const QB = (0, vE.A)(tE.Condenser, tE.Condenser.fluidMade),
      nB = .05;
    class wB extends KB.e {}

    function DB(xx) {
      return xv(xx, "")
    }

    function FB(xx, Ex, Hx) {
      return xx(Ex ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: Hx
      })
    }

    function XB(xx, Ex, Hx, Kx) {
      return Hx <= nB && Kx <= nB ? null : Kx <= nB || Hx <= nB ? FB(xx, Ex, Kx <= nB ? xv(Hx, "+") : xv(Kx, "\u2212")) : xx(Ex ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: DB(Hx),
        used: DB(Kx)
      })
    }

    function qB(xx, Ex) {
      return Math.min(100, 100 * xx / Math.max(1, Ex))
    }

    function gB(xx) {
      let {
        stored: Ex,
        cap: Hx,
        netPerS: Kx,
        rates: rx,
        cryo: vx
      } = xx;
      const {
        t: Bx
      } = (0, pr.J)(), ox = function(xx, Ex, Hx, Kx) {
        return Hx <= 0 ? xx("buildAFactory2Game:waterNoStorage") : Ex >= Hx ? xx("buildAFactory2Game:powerFull") : Kx > nB ? xx("buildAFactory2Game:powerFullIn", {
          time: Kv(xx, (Hx - Ex) / Kx)
        }) : Kx < -.05 ? Ex <= 0 ? xx("buildAFactory2Game:waterEmpty") : xx("buildAFactory2Game:powerEmptyIn", {
          time: Kv(xx, Ex / -Kx)
        }) : xx("buildAFactory2Game:powerSteady")
      }(Bx, Ex, Hx, Kx), fx = Hx > 0 && Ex < Hx && Math.abs(Kx) <= nB, cx = Bx(vx ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Tx = null !== rx ? `${rx} \xb7 ${ox}` : fx ? cx : `${cx} \xb7 ${ox}`;
      return (0, vv.jsxs)(vv.Fragment, {
        children: [(0, vv.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, vv.jsx)("div", {
            style: {
              width: `${qB(Ex,Hx)}%`
            }
          })
        }), (0, vv.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, vv.jsx)("span", {
            children: Hx > 0 && Bx("buildAFactory2Game:powerStored", {
              stored: (0, vE.P)(Ex),
              cap: (0, vE.P)(Hx)
            })
          }), (0, vv.jsx)("span", {
            className: or()("Baf2WaterNet", {
              Draining: Kx < -.05
            }),
            children: Tx
          })]
        })]
      })
    }

    function VB(xx) {
      let {
        water: Ex,
        at: Hx,
        side: Kx = null
      } = xx;
      const {
        t: rx
      } = (0, pr.J)(), vx = ZB(), [Bx, ox, fx] = Ex;
      return (0, vv.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, vv.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, vv.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: rx(null === Kx ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${Kx}`)
          }), (0, vv.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              vx.send(vE.v, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [Hx[0], Hx[1], Hx[2]],
                baf2WaterOpenCryo: "cryoOut" === Kx
              })
            },
            children: rx("buildAFactory2Game:waterDetails")
          })]
        }), (0, vv.jsx)(gB, {
          stored: Bx,
          cap: ox,
          netPerS: fx,
          rates: FB(rx, "cryoOut" === Kx, xv(Math.abs(fx), fx < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === Kx
        })]
      })
    }

    function IB(xx, Ex) {
      var Hx, Kx, rx;
      const vx = !0 === Ex.baf2WaterCryo,
        Bx = null !== (Hx = null === (Kx = Ex.baf2WaterMakers.find((xx => xx[0] === (vx ? vE.b : "Condenser")))) || void 0 === Kx ? void 0 : Kx[1]) && void 0 !== Hx ? Hx : 0,
        ox = [],
        fx = (Ex, Hx, Kx) => {
          Ex > 0 && ox.push(xx(1 === Ex ? Hx : Kx, {
            count: String(Ex)
          }))
        };
      return vx ? fx(Bx, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : fx(Bx, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), fx(null !== (rx = Ex.baf2WaterPipes) && void 0 !== rx ? rx : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), fx(Ex.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), ox.join(" \xb7 ")
    }

    function lB(xx, Ex) {
      if (!0 === Ex.baf2WaterCryo) return function(xx, Ex) {
        const Hx = tE[vE.b];
        switch (Ex.baf2WaterThis) {
          case "pipe":
            return {
              text: xx("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: xx("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: xx("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: xx("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: xx("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: xx("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: xx("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var Kx;
            const [rx, vx] = null !== (Kx = Ex.baf2WaterThisRates) && void 0 !== Kx ? Kx : [(0, vE.A)(Hx, Hx.cryoMade), (0, vE.A)(Hx, Hx.powerPerOp)];
            return !0 === Ex.baf2WaterDriven ? {
              text: xx("buildAFactory2Game:cryoThisMixerDriven", {
                rate: DB(rx)
              }),
              bad: !1
            } : {
              text: xx("buildAFactory2Game:cryoThisMixer", {
                rate: DB(rx),
                power: DB(vx)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: xx("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(xx, Ex);
      const Hx = !0 === Ex.baf2WaterDriven,
        Kx = tE.Condenser;
      switch (Ex.baf2WaterThis) {
        case "pipe":
          return {
            text: xx("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: xx("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: xx("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: xx("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: xx("buildAFactory2Game:waterThisTank", {
              tank: (0, vE.P)(vE.n),
              cap: (0, vE.P)(Ex.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var rx;
          const [vx, Bx] = null !== (rx = Ex.baf2WaterThisRates) && void 0 !== rx ? rx : [QB, (0, vE.A)(Kx, Kx.powerPerOp)];
          return Hx ? {
            text: xx("buildAFactory2Game:waterThisCondenserDriven", {
              rate: DB(vx)
            }),
            bad: !1
          } : {
            text: xx("buildAFactory2Game:waterThisCondenser", {
              rate: DB(vx),
              power: DB(Bx)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: xx("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function yB(xx, Ex) {
      const Hx = Ex.baf2WaterMakers.some((xx => !0 === xx[5]));
      if (!0 === Ex.baf2WaterCryo) {
        const Kx = Ex.baf2WaterUsedPerS - Ex.baf2WaterMadePerS,
          rx = Hx || Kx <= nB ? 0 : (0, vE.w)(Kx);
        return 0 === rx ? null : rx > 1 ? xx("buildAFactory2Game:cryoNextMixers", {
          mixers: String(rx)
        }) : xx("buildAFactory2Game:cryoNextOne")
      }
      const Kx = Hx ? null : function(xx, Ex) {
        const Hx = Ex - xx;
        return Hx <= nB ? null : Math.ceil(Hx / QB)
      }(Ex.baf2WaterMadePerS, Ex.baf2WaterUsedPerS);
      return null === Kx ? null : Kx > 1 ? xx("buildAFactory2Game:waterNextCondensers", {
        condensers: String(Kx)
      }) : xx("buildAFactory2Game:waterNextOne")
    }

    function UB(xx) {
      let {
        item: Ex,
        label: Hx,
        note: Kx,
        value: rx,
        dim: vx,
        bad: Bx
      } = xx;
      return (0, vv.jsxs)("li", {
        className: or()("Baf2WaterRow", {
          Dim: vx,
          Bad: Bx
        }),
        children: [(0, vv.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, vv.jsx)(Pr.e, {
            itemName: Ex,
            amount: 0
          })
        }), (0, vv.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, vv.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: Hx
          }), Kx && (0, vv.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: Kx
          })]
        }), (0, vv.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: rx
        })]
      })
    }

    function kB(xx) {
      return bB.o[xx] ? xx : "Reactor Port"
    }

    function MB(xx) {
      let {
        message: Ex
      } = xx;
      const {
        t: Hx
      } = (0, pr.J)(), Kx = !0 === Ex.baf2WaterCryo, rx = (xx, Ex) => FB(Hx, Kx, xv(xx, Ex));
      return (0, vv.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, vv.jsxs)("section", {
          children: [(0, vv.jsxs)("h3", {
            children: [Hx("buildAFactory2Game:waterMakes"), (0, vv.jsx)("span", {
              children: rx(Ex.baf2WaterMadePerS, "+")
            })]
          }), (0, vv.jsxs)("ul", {
            children: [0 === Ex.baf2WaterMakers.length && (0, vv.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Hx(Kx ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), Ex.baf2WaterMakers.map((xx => {
              let [Ex, Kx, vx, Bx, ox, fx] = xx;
              const cx = Hx("buildAFactory2Game:powerRunning", {
                amount: String(vx)
              });
              let Tx = ox > 0 ? Hx("buildAFactory2Game:waterMakerPower", {
                running: cx,
                power: DB(ox)
              }) : cx;
              return fx && (Tx = Hx(0 === vx && Bx <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, vv.jsx)(UB, {
                item: Ex,
                label: `${(0,Ur.e)(Hx,Ex)} \xd7${Kx}`,
                note: Tx,
                value: vx > 0 || fx && Bx > 0 ? rx(Bx, "+") : Hx("buildAFactory2Game:powerIdle"),
                dim: 0 === vx && !fx,
                bad: fx
              }, Ex)
            }))]
          })]
        }), (0, vv.jsxs)("section", {
          children: [(0, vv.jsxs)("h3", {
            children: [Hx("buildAFactory2Game:waterUses"), (0, vv.jsx)("span", {
              children: rx(Ex.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, vv.jsxs)("ul", {
            children: [0 === Ex.baf2WaterUsers.length && (0, vv.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Hx(Kx ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), Ex.baf2WaterUsers.map((xx => {
              let [Ex, Kx, vx, Bx] = xx;
              const ox = bB.o[Ex] ? (0, Ur.e)(Hx, Ex) : Ex;
              return (0, vv.jsx)(UB, {
                item: kB(Ex),
                label: Kx > 1 ? `${ox} \xd7${Kx}` : ox,
                note: Bx ? Hx("buildAFactory2Game:waterPortFirst") : void 0,
                value: vx > 0 ? rx(vx, "\u2212") : Hx("buildAFactory2Game:powerIdle"),
                dim: 0 === vx
              }, Ex)
            }))]
          })]
        })]
      })
    }

    function JB(xx) {
      var Ex, Hx, Kx, rx, vx;
      let {
        store: Bx,
        close: ox
      } = xx;
      const {
        t: fx
      } = (0, pr.J)(), cx = (0, KB.i)(Bx), Tx = null !== (Ex = null === cx || void 0 === cx ? void 0 : cx.baf2WaterStored) && void 0 !== Ex ? Ex : 0, px = null !== (Hx = null === cx || void 0 === cx ? void 0 : cx.baf2WaterCap) && void 0 !== Hx ? Hx : 0, hx = null !== (Kx = null === cx || void 0 === cx ? void 0 : cx.baf2WaterMadePerS) && void 0 !== Kx ? Kx : 0, Px = null !== (rx = null === cx || void 0 === cx ? void 0 : cx.baf2WaterUsedPerS) && void 0 !== rx ? rx : 0, Zx = null !== (vx = null === cx || void 0 === cx ? void 0 : cx.baf2WaterNetPerS) && void 0 !== vx ? vx : hx - Px, jx = cx && lB(fx, cx), Yx = cx && yB(fx, cx), Sx = !0 === (null === cx || void 0 === cx ? void 0 : cx.baf2WaterCryo);
      return (0, vv.jsx)(EB.b, {
        close: ox,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vv.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vv.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== cx && px <= 0 ? (0, vv.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, vv.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, vv.jsx)(Pr.e, {
                  itemName: Sx ? rH.e : vE.i,
                  amount: 0
                })
              }), (0, vv.jsxs)("div", {
                children: [(0, vv.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: fx(Sx ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), cx && (0, vv.jsx)("p", {
                  children: IB(fx, cx)
                })]
              })]
            }), (0, vv.jsx)(HB.k, {
              onClick: ox
            })]
          }), cx && jx && (0, vv.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, vv.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, vv.jsx)(gB, {
                stored: Tx,
                cap: px,
                netPerS: Zx,
                cryo: Sx,
                rates: XB(fx, Sx, hx, Px)
              })
            }), (0, vv.jsx)("div", {
              className: or()("Baf2WaterThis", {
                Bad: jx.bad
              }),
              children: jx.text
            }), cx.baf2WaterDriven && (0, vv.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, vv.jsx)(hr.c, {
                name: "bolt"
              }), fx(Sx ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Yx && (0, vv.jsx)("p", {
              className: "Baf2WaterNext",
              children: Yx
            }), (0, vv.jsx)(MB, {
              message: cx
            })]
          })]
        })
      })
    }

    function eB(xx) {
      let {
        requests: Ex,
        children: Hx
      } = xx;
      return (0, vv.jsx)(PB.Provider, {
        value: Ex,
        children: (0, vv.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: xx => {
            xx.repeat && "Enter" === xx.key && (xx.preventDefault(), xx.stopPropagation())
          },
          children: Hx
        })
      })
    }
    class mB {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(xx, Ex) {
        const Hx = this.get(xx);
        Hx && null === Ex.opLeftMs && null === Ex.fuelLeftMs && Ex.status === Hx.status ? Ex = {
          ...Ex,
          opLeftMs: Hx.opLeftMs,
          fuelLeftMs: Hx.fuelLeftMs,
          burning: Hx.burning
        } : this.updates++, this.pos = xx, this.view = Ex;
        for (const Kx of this.listeners) Kx()
      }
      get(xx) {
        return null !== this.pos && this.pos[0] === xx[0] && this.pos[1] === xx[1] && this.pos[2] === xx[2] ? this.view : null
      }
      forget(xx) {
        null !== this.get(xx) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function LB(xx, Ex, Hx, Kx) {
      return "noFuel" === Ex && Kx && !WE(tE[xx]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === Ex && !0 === (null === Hx || void 0 === Hx ? void 0 : Hx.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === Ex && !0 === (null === Hx || void 0 === Hx ? void 0 : Hx.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === Ex && !0 === (null === Hx || void 0 === Hx ? void 0 : Hx.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === Ex && !0 === (null === Hx || void 0 === Hx ? void 0 : Hx.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : OB(Ex, Hx) ? "buildAFactory2Game:machineStatus_noInputShort" : function(xx, Ex) {
        const Hx = tE[xx];
        if ("noFuel" === Ex && void 0 !== Hx.fuels) return WE(Hx) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (Hx.mobFarm && ("noInput" === Ex || "badInput" === Ex)) return `buildAFactory2Game:machineStatus_${Ex}MobFarm`;
        if ("outputFull" === Ex && (void 0 !== Hx.table || Hx.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === Ex && IE(Hx)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== Hx.cryoMade && ("noInput" === Ex || "noOutlet" === Ex || "fluidFull" === Ex)) return `buildAFactory2Game:machineStatus_${Ex}Mixer`;
        return `buildAFactory2Game:machineStatus_${Ex}`
      }(xx, Ex)
    }

    function OB(xx, Ex) {
      return "noInput" === xx && null !== Ex && void 0 !== Ex && Ex.input && Ex.inputShort ? {
        input: Ex.input,
        short: Ex.inputShort
      } : null
    }

    function WB(xx) {
      return fr(xx) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== xx.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function iB(xx) {
      const Ex = (0, Jx.Zd)(xx);
      return `Baf2Pane Baf2Pane${Ex.charAt(0).toUpperCase()}${Ex.slice(1)}`
    }

    function zB(xx, Ex) {
      const [Hx, rx] = (0, Kx.useState)((() => xx.get(Ex)));
      return (0, Kx.useEffect)((() => {
        rx(xx.get(Ex));
        const Hx = xx.subscribe((() => {
          rx(xx.get(Ex))
        }));
        return () => {
          Hx(), xx.forget(Ex)
        }
      }), [xx, ...Ex]), Hx
    }

    function NB(xx, Ex, Hx, Kx) {
      const rx = tE[xx],
        vx = Ex && rx.couplable ? XE(rx, Hx) : rx,
        Bx = null !== Kx && mE(vx) ? function(xx, Ex) {
          var Hx;
          return null !== (Hx = null !== Ex && mE(xx) ? NE[Ex] : void 0) && void 0 !== Hx ? Hx : xx.opMs
        }(vx, CE(Kx)) : vx.opMs;
      return Bx === vx.opMs ? vx : {
        ...vx,
        opMs: Bx
      }
    }

    function CB(xx) {
      let {
        running: Ex,
        opMs: Hx,
        opLeftMs: Kx,
        updateCount: rx
      } = xx;
      return (0, vv.jsx)("div", {
        className: or()("Baf2MachineProgress", {
          Running: Ex
        }),
        children: (0, vv.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: Hx / 1e3 + "s",
            animationDelay: null === Kx ? void 0 : (Kx - Hx) / 1e3 + "s"
          }
        }, rx)
      })
    }

    function sB(xx) {
      let {
        running: Ex,
        leftMs: Hx,
        periodMs: Kx,
        updateCount: rx
      } = xx;
      const {
        t: vx
      } = (0, pr.J)(), Bx = Math.min(Math.max(null !== Hx && void 0 !== Hx ? Hx : 0, 0), Kx), ox = Ex && Bx > 0, fx = vx("buildAFactory2Game:machineBarFuel");
      return (0, vv.jsx)("div", {
        className: or()("Baf2FuelBurn", {
          Draining: ox
        }),
        role: "img",
        title: fx,
        "aria-label": fx,
        children: (0, vv.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: ox ? {
            animationDuration: Kx / 1e3 + "s",
            animationDelay: (Bx - Kx) / 1e3 + "s"
          } : {
            transform: `scaleY(${Bx/Kx})`
          }
        }, rx)
      })
    }

    function xo(xx, Ex, Hx) {
      let [Kx, rx] = Hx;
      const vx = 1 !== Kx ? Tr(Ex) : null;
      return {
        amount: Kx,
        have: rx,
        item: xx(vx || (0, Ur.b)(Ex))
      }
    }

    function Eo(xx) {
      return mE(xx) ? "buildAFactory2Game:machineBarMining" : LE(xx) ? "buildAFactory2Game:machineBarCutting" : void 0 !== xx.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Ho(xx) {
      var Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx, Sx, dx, Gx;
      let {
        kind: ux,
        pH: ax,
        store: Rx,
        power: tx,
        renderSlot: Ax
      } = xx;
      const {
        t: bx
      } = (0, pr.J)(), Qx = zB(Rx, ax), nx = tE[ux], wx = null !== (Ex = null === Qx || void 0 === Qx ? void 0 : Qx.coupled) && void 0 !== Ex && Ex, Dx = null !== (Hx = null === Qx || void 0 === Qx ? void 0 : Qx.couplerLevel) && void 0 !== Hx ? Hx : 1, Fx = NB(ux, wx, Dx, null !== (Kx = null === Qx || void 0 === Qx || null === (rx = Qx.dug) || void 0 === rx ? void 0 : rx.item) && void 0 !== Kx ? Kx : null), Xx = null !== (vx = null === Qx || void 0 === Qx ? void 0 : Qx.status) && void 0 !== vx ? vx : null, qx = null !== (Bx = null === Qx || void 0 === Qx ? void 0 : Qx.power) && void 0 !== Bx ? Bx : null, gx = null !== (ox = null === Qx || void 0 === Qx ? void 0 : Qx.opLeftMs) && void 0 !== ox ? ox : null, Vx = null !== (fx = null === Qx || void 0 === Qx ? void 0 : Qx.dug) && void 0 !== fx ? fx : null, Ix = null !== Vx && mE(nx) ? NE[null !== (cx = CE(Vx.item)) && void 0 !== cx ? cx : ""] : void 0, lx = void 0 === Ix ? null : 6e4 / Ix, yx = null !== (Tx = null === Qx || void 0 === Qx ? void 0 : Qx.powerCap) && void 0 !== Tx ? Tx : 4e3, Ux = null !== (px = null === Qx || void 0 === Qx ? void 0 : Qx.tier) && void 0 !== px ? px : null, kx = void 0 !== Fx.powerMade, Mx = null !== nx.fuelSlot ? Ax(nx.fuelSlot) : null, Jx = FE(nx), ex = !wx && !0 === (null === Qx || void 0 === Qx ? void 0 : Qx.fuelFed), mx = !wx && !0 === (null === Qx || void 0 === Qx ? void 0 : Qx.fuelFeeds), Lx = null !== nx.fuelSlot && !wx, Ox = null !== (hx = null === Qx || void 0 === Qx ? void 0 : Qx.fuelLeftMs) && void 0 !== hx ? hx : null, Wx = function(xx, Ex, Hx) {
        var Kx;
        const rx = null === Ex ? void 0 : iE[Ex];
        return Math.max(null !== (Kx = null !== rx && void 0 !== rx ? rx : Hx) && void 0 !== Kx ? Kx : 0, xx.opMs)
      }(Fx, null !== (Px = null === Qx || void 0 === Qx ? void 0 : Qx.burning) && void 0 !== Px ? Px : null, Ox), ix = null !== (Zx = null === Qx || void 0 === Qx ? void 0 : Qx.fuelKeep) && void 0 !== Zx ? Zx : null, zx = null === Xx ? null : LB(ux, Xx, Qx, ex), Nx = null === Xx ? null : OB(Xx, Qx);
      return (0, vv.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, vv.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, vv.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: bx((0, Ur.b)(ux))
          }), Vx && (0, vv.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [bx("Tree Cutter" === ux ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, vv.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, vv.jsx)(Pr.e, {
                itemName: Vx.item,
                amount: 0
              })
            }), (0, vv.jsx)(Zr.c, {
              text: Vx.name
            })]
          }), null !== lx && (0, vv.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: bx("buildAFactory2Game:machineDigsFixed", {
              perMin: String(lx)
            })
          }), (null === Qx || void 0 === Qx ? void 0 : Qx.field) && (0, vv.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, vv.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, vv.jsx)(Pr.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), bx("buildAFactory2Game:machineField", {
              planted: String(Qx.field[0]),
              ripe: String(Qx.field[1])
            })]
          }), (0, vv.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, vv.jsxs)("div", {
              className: or()("Baf2MachineColumn", {
                Baf2Burns: Lx
              }),
              children: [null !== Fx.inputSlot && (0, vv.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, vv.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: bx(WB(Fx))
                }), Ax(Fx.inputSlot)]
              }), null !== nx.fuelSlot && !wx && (0, vv.jsxs)("div", {
                className: or()("Baf2MachineSlot", {
                  Baf2FuelFed: ex
                }),
                children: [(0, vv.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [ex && (0, vv.jsx)(hr.c, {
                    name: "fire"
                  }), bx("buildAFactory2Game:machineFuel")]
                }), (0, vv.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, vv.jsx)(sB, {
                    running: "running" === Xx,
                    leftMs: Ox,
                    periodMs: Wx,
                    updateCount: Rx.updateCount
                  }), Mx]
                })]
              }), null !== nx.fuelSlot && wx && (0, vv.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, vv.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: bx("buildAFactory2Game:machineFuel")
                }), (0, vv.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: bx("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": bx("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, vv.jsx)(hr.c, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, vv.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, vv.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: bx(Eo(Fx))
              }), (0, vv.jsx)(CB, {
                running: "running" === Xx,
                opMs: Fx.opMs,
                opLeftMs: gx,
                updateCount: Rx.updateCount
              })]
            }), Fx.outputSlots.length > 0 && (0, vv.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, vv.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: bx("buildAFactory2Game:machineOutput")
              }), (0, vv.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Fx.outputSlots.map((xx => (0, vv.jsx)("div", {
                  children: Ax(xx)
                }, xx)))
              })]
            }), null !== qx && kx && (0, vv.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, vv.jsx)("div", {
                style: {
                  height: 100 * qx / yx + "%"
                }
              })
            })]
          }), Lx && null !== ix && (0, vv.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, vv.jsx)(hr.c, {
              name: "arrows-rotate"
            }), bx(LE(Fx) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(ix)
            })]
          }), (ex || mx) && (0, vv.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, vv.jsx)(hr.c, {
              name: "fire"
            }), bx(ex ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), nx.couplable && (0, vv.jsx)(tB, {
            kind: ux,
            tier: Ux,
            coupled: wx,
            level: Dx,
            slot: Jx === nx.fuelSlot ? Mx : null !== Jx ? Ax(Jx) : null
          }), null !== qx && !kx && !0 === (null === Qx || void 0 === Qx ? void 0 : Qx.reactorPowered) && (0, vv.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: bx("buildAFactory2Game:machineReactorPowered")
          }), null !== qx && !kx && !0 !== (null === Qx || void 0 === Qx ? void 0 : Qx.reactorPowered) && (0, vv.jsx)(cB, {
            stored: qx,
            cap: yx,
            rates: null !== (jx = null === Qx || void 0 === Qx ? void 0 : Qx.powerRates) && void 0 !== jx ? jx : null
          }), (null === Qx || void 0 === Qx ? void 0 : Qx.water) && (0, vv.jsx)(VB, {
            water: Qx.water,
            at: ax,
            side: Qx.cryo ? "waterIn" : null
          }), (null === Qx || void 0 === Qx ? void 0 : Qx.cryo) && (0, vv.jsx)(VB, {
            water: Qx.cryo,
            at: ax,
            side: "cryoOut"
          }), null !== Qx && void 0 !== Qx && Qx.inertCoupler ? (0, vv.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: bx("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Ur.e)(bx, Qx.inertCoupler)
            })
          }) : null !== zx && (0, vv.jsx)("div", {
            className: or()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Xx
            }),
            children: bx(zx, Nx ? xo(bx, Nx.input, Nx.short) : void 0)
          })]
        }), (0, vv.jsxs)("div", {
          className: or()("Baf2MachineSide", {
            Baf2SynthSide: IE(nx)
          }),
          children: [IE(nx) && (0, vv.jsx)(aB, {
            pH: ax,
            taught: null !== (Yx = null === Qx || void 0 === Qx ? void 0 : Qx.taught) && void 0 !== Yx ? Yx : null
          }, ax.join(",")), kx && (0, vv.jsx)(pB, {
            kind: ux,
            def: Fx,
            pH: ax,
            power: tx,
            stored: null !== qx && void 0 !== qx ? qx : 0,
            cap: yx
          }), Cx(nx) && (0, vv.jsx)(dB, {
            pH: ax,
            input: null !== (Sx = null === Qx || void 0 === Qx ? void 0 : Qx.input) && void 0 !== Sx ? Sx : null,
            drops: null !== (dx = null === Qx || void 0 === Qx ? void 0 : Qx.farm) && void 0 !== dx ? dx : null,
            seconds: String(Fx.opMs / 1e3)
          }), !kx && !Cx(nx) && !IE(nx) && (0, vv.jsx)(Iv, {
            kind: ux,
            def: Fx,
            input: null !== (Gx = null === Qx || void 0 === Qx ? void 0 : Qx.input) && void 0 !== Gx ? Gx : null,
            tier: null !== Ux && void 0 !== Ux ? Ux : 1,
            noSeeds: !0 === (null === Qx || void 0 === Qx ? void 0 : Qx.noSeeds)
          })]
        })]
      })
    }

    function Ko(xx, Ex, Hx, Kx) {
      var rx;
      const vx = tE[xx],
        Bx = [vx.inputSlot, vx.fuelSlot, ...null !== (rx = vx.inputSlots) && void 0 !== rx ? rx : []].filter((xx => null !== xx));
      return {
        render: rx => {
          let {
            pH: vx,
            renderSlot: Bx
          } = rx;
          return (0, vv.jsx)(eB, {
            requests: Kx,
            children: (0, vv.jsx)(Ho, {
              kind: xx,
              pH: vx,
              store: Ex,
              power: Hx,
              renderSlot: Bx
            })
          })
        },
        quickMoveRange: Bx.length > 0 ? [Math.min(...Bx), Math.max(...Bx) + 1] : [0, 0],
        className: iB(xx)
      }
    }
    const ro = "Assembler";

    function vo(xx) {
      var Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx;
      let {
        pH: Tx,
        store: px,
        renderSlot: hx
      } = xx;
      const {
        t: Px
      } = (0, pr.J)(), Zx = zB(px, Tx), jx = null !== (Ex = null === Zx || void 0 === Zx ? void 0 : Zx.tier) && void 0 !== Ex ? Ex : 1, Yx = null !== (Hx = null === Zx || void 0 === Zx ? void 0 : Zx.taught) && void 0 !== Hx ? Hx : null, Sx = kE(ro, {
        coupled: !1,
        taught: Yx
      }), dx = null !== (Kx = Sx.bench) && void 0 !== Kx ? Kx : null, Gx = null !== (rx = null === Zx || void 0 === Zx ? void 0 : Zx.status) && void 0 !== rx ? rx : null, ux = null !== (vx = null === Zx || void 0 === Zx ? void 0 : Zx.power) && void 0 !== vx ? vx : null, ax = null !== (Bx = null === Zx || void 0 === Zx ? void 0 : Zx.powerCap) && void 0 !== Bx ? Bx : 4e3;
      return (0, vv.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, vv.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, vv.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Px((0, Ur.b)(ro))
          }), dx && (0, vv.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Px("buildAFactory2Game:benchMakes"), (0, vv.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, vv.jsx)(Pr.e, {
                itemName: dx.output,
                amount: 0
              })
            }), (null === Zx || void 0 === Zx ? void 0 : Zx.taughtName) && (0, vv.jsx)(Zr.c, {
              text: Zx.taughtName
            }), dx.outputAmount > 1 && (0, vv.jsxs)("span", {
              children: ["\xd7", dx.outputAmount]
            })]
          }), !dx && (0, vv.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Px("buildAFactory2Game:benchTeachHint")
          }), (0, vv.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, vv.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (ox = Sx.inputSlots) && void 0 !== ox ? ox : []).map(((xx, Ex) => {
                const Hx = null === dx || void 0 === dx ? void 0 : dx.inputs[Ex];
                return (0, vv.jsxs)("div", {
                  className: or()("Baf2BenchInput", {
                    Spare: !Hx
                  }),
                  children: [(0, vv.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [hx(xx), Hx && (0, vv.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, vv.jsx)(Pr.e, {
                        itemName: Hx.item,
                        amount: 0
                      })
                    })]
                  }), (0, vv.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: Hx ? `\xd7${Hx.amount}` : "\xa0"
                  })]
                }, xx)
              }))
            }), (0, vv.jsx)(CB, {
              running: "running" === Gx,
              opMs: Sx.opMs,
              opLeftMs: null !== (fx = null === Zx || void 0 === Zx ? void 0 : Zx.opLeftMs) && void 0 !== fx ? fx : null,
              updateCount: px.updateCount
            }), (0, vv.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, vv.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Px("buildAFactory2Game:machineOutput")
              }), (0, vv.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Sx.outputSlots.map((xx => (0, vv.jsx)("div", {
                  children: hx(xx)
                }, xx)))
              })]
            })]
          }), null !== ux && (0, vv.jsx)(cB, {
            stored: ux,
            cap: ax,
            rates: null !== (cx = null === Zx || void 0 === Zx ? void 0 : Zx.powerRates) && void 0 !== cx ? cx : null
          }), null !== Gx && (0, vv.jsx)("div", {
            className: or()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Gx
            }),
            children: Px(LB(ro, Gx, Zx, !1))
          }), dx && dx.inputs.length > 1 && (0, vv.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Px("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, vv.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, vv.jsx)(yv, {
            taught: Yx,
            tier: jx
          }), dx && (0, vv.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Px("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function Bo(xx) {
      var Ex;
      const Hx = null !== (Ex = tE[ro].inputSlots) && void 0 !== Ex ? Ex : [];
      return {
        render: Ex => {
          let {
            pH: Hx,
            renderSlot: Kx
          } = Ex;
          return (0, vv.jsx)(vo, {
            pH: Hx,
            store: xx,
            renderSlot: Kx
          })
        },
        quickMoveRange: [Math.min(...Hx), Math.max(...Hx) + 1],
        className: iB(ro)
      }
    }
    var oo = Hx(113),
      fo = Hx(1326),
      co = Hx(3722);
    const To = 600,
      po = .5,
      ho = 4,
      Po = 1200,
      Zo = 140,
      jo = 100,
      Yo = 32,
      So = 16,
      Go = 100.5,
      uo = 90,
      ao = 1.5,
      Ro = 50;

    function to(xx) {
      switch (uH(xx)) {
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
    const Ao = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function bo(xx) {
      const Ex = Math.ceil(60 * xx / jo);
      return {
        fuel: Math.max(Yo, Ex),
        waste: Math.max(So, Ex)
      }
    }

    function Qo(xx, Ex, Hx) {
      const [Kx, rx, vx] = [xx - 2, Ex - 2, Hx - 2];
      return 2 * (Kx * rx + rx * vx + vx * Kx) * Zo
    }

    function no(xx, Ex, Hx) {
      return Math.max(0, xx - 2) * Math.max(0, Ex - 2) * Math.max(0, Hx - 2)
    }

    function wo(xx, Ex) {
      const [Hx, Kx, rx] = xx, vx = Hx * Kx * rx, Bx = new Float32Array(vx);
      let ox = 0,
        fx = 0,
        cx = 0,
        Tx = 0,
        px = 0;
      const hx = (xx, vx, Bx) => xx < 0 || xx >= Hx || vx < 0 || vx >= Kx || Bx < 0 || Bx >= rx ? 0 : Ex[(vx * rx + Bx) * Hx + xx];
      for (let Yx = 0; Yx < Kx; Yx++)
        for (let xx = 0; xx < rx; xx++)
          for (let Kx = 0; Kx < Hx; Kx++) {
            const vx = (Yx * rx + xx) * Hx + Kx,
              Px = Ex[vx];
            if (1 === Px) {
              ox++;
              let Ex = 0;
              for (const [Hx, rx, vx] of Ao) {
                const Bx = hx(Kx + Hx, Yx + rx, xx + vx);
                1 !== Bx && 2 !== Bx || Ex++
              }
              Bx[vx] = To * (1 + po * Math.min(Ex, ho)), Tx += Bx[vx]
            } else if (2 === Px) fx++;
            else if (3 === Px) {
              cx++;
              Ao.some((Ex => {
                let [Hx, rx, vx] = Ex;
                return 1 === hx(Kx + Hx, Yx + rx, xx + vx)
              })) && (px += Po)
            }
          }
      const Px = Qo(Hx + 2, Kx + 2, rx + 2),
        Zx = Math.min(Tx, px, Px),
        jx = ox > 0 ? Tx * jo / ox : 0;
      return {
        rods: ox,
        graphite: fx,
        channels: cx,
        fuelHeat: Tx,
        cooling: px,
        size: Px,
        max: Zx,
        vol: vx,
        powerPerUnit: jx,
        pelletsPerMin: jx > 0 ? Zx / jx * 60 : 0,
        waterPerS: Zx * vE.k,
        rodHeat: Bx
      }
    }
    const Do = 0,
      Fo = 1,
      Xo = 6,
      qo = 7,
      go = 8;

    function Vo(xx, Ex) {
      const [Hx, Kx, rx] = xx, vx = new Uint8Array(Hx * Kx * rx), Bx = (xx, vx, Bx) => xx < 0 || xx >= Hx || vx < 0 || vx >= Kx || Bx < 0 || Bx >= rx ? 0 : Ex[(vx * rx + Bx) * Hx + xx];
      for (let ox = 0; ox < Kx; ox++)
        for (let xx = 0; xx < rx; xx++)
          for (let Kx = 0; Kx < Hx; Kx++) {
            const fx = (ox * rx + xx) * Hx + Kx,
              cx = Ex[fx];
            if (1 === cx) {
              let Ex = 0;
              for (const [Hx, rx, vx] of Ao) {
                const fx = Bx(Kx + Hx, ox + rx, xx + vx);
                Ex += 1 === fx || 2 === fx ? 1 : 0
              }
              vx[fx] = Fo + Math.min(Ex, ho)
            } else if (3 === cx) {
              const Ex = Ao.some((Ex => {
                let [Hx, rx, vx] = Ex;
                return 1 === Bx(Kx + Hx, ox + rx, xx + vx)
              }));
              vx[fx] = Ex ? Xo : qo
            } else 2 === cx && (vx[fx] = go)
          }
      return vx
    }

    function Io(xx) {
      return xx.fuelHeat <= xx.cooling && xx.fuelHeat <= xx.size ? "fuel" : xx.cooling <= xx.size ? "cooling" : "size"
    }
    const yo = uo;

    function Uo(xx, Ex, Hx) {
      return Math.round(xx * Ex * Hx * 25e3 * (1 + .25 * (Math.min(xx, Ex, Hx) - 2)))
    }

    function ko(xx) {
      return Math.max(0, Math.min(vE.c, xx))
    }

    function Mo(xx, Ex, Hx) {
      const Kx = Ex * ko(Hx);
      return xx <= 0 ? 0 : Kx > 0 ? Math.min(200, 100 * xx / Kx) : 200
    }

    function Jo(xx, Ex) {
      const Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? ao : 1;
      return Math.min(xx.fuelHeat * Hx, xx.cooling * ko(Ex), xx.size * Hx)
    }

    function eo(xx) {
      return 2 + xx / 10
    }
    const mo = "buildAFactory2Game:";

    function Lo(xx) {
      var Ex;
      return null !== (Ex = xx.baf2RxMood) && void 0 !== Ex ? Ex : function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const Hx = [
          ["calm", 50],
          ["warm", yo],
          ["hot", Go]
        ];
        for (const [Kx, rx] of Hx)
          if (xx < rx + (Kx === Ex ? 3 : 0)) return Kx;
        return "alarm"
      }(xx.baf2RxHeat)
    }
    const Oo = 120;

    function Wo(xx) {
      const Ex = xx.baf2RxState;
      if ("running" === Ex && xx.baf2RxHeat > Go) return {
        label: `${mo}rxState_tooHot`,
        tone: "bad",
        fix: `${mo}rxFix_tooHot`
      };
      switch (Ex) {
        case "running":
          return {
            label: `${mo}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${mo}rxState_idle`, tone: "off", fix: `${mo}rxFix_idle`
          };
        case "scram":
          return {
            label: `${mo}rxState_scram`, tone: "off", fix: xx.baf2RxHeat < Ro ? `${mo}rxFix_scramCool` : `${mo}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${mo}rxState_${Ex}`, tone: "off", fix: `${mo}rxFix_${Ex}`
          };
        case "melted":
          return {
            label: `${mo}rxState_melted`, tone: "bad", fix: `${mo}rxFix_melted`
          };
        default:
          return {
            label: `${mo}rxState_${Ex}`, tone: "warn", fix: `${mo}rxFix_${Ex}`
          }
      }
    }

    function io(xx) {
      const [Ex, Hx, Kx] = xx.baf2RxStats;
      return {
        fuelHeat: Ex,
        cooling: Hx * (xx.baf2RxCryo ? Math.max(1, ko(xx.baf2RxWater / 100)) : 1),
        size: Kx
      }
    }

    function zo(xx) {
      var Ex;
      const Hx = "idle" === xx.baf2RxState || "running" === xx.baf2RxState && xx.baf2RxHeat <= Go || "scram" === xx.baf2RxState && xx.baf2RxHeat < Ro;
      if (0 === (xx.baf2RxFlags & Mx) || !xx.baf2RxFormed || !Hx) return null;
      const {
        fuelHeat: Kx,
        cooling: rx,
        size: vx
      } = io(xx), Bx = Math.min(Kx, rx, vx), ox = Io({
        fuelHeat: Kx,
        cooling: rx,
        size: vx
      }), fx = "cooling" === ox && !0 === xx.baf2RxCryoOpen && !xx.baf2RxCryo, cx = null !== (Ex = xx.baf2RxCells) && void 0 !== Ex ? Ex : "", Tx = ("fuel" === ox || "cooling" === ox && !0 === xx.baf2RxCryo) && cx.length > 0 && !cx.includes(String(0)), px = fx ? "Cryo" : "scram" === xx.baf2RxState ? "Off" : "";
      return Bx < 12e3 ? {
        key: `${mo}rxGrow_${Tx?"full":ox}${px}`,
        amount: Bx
      } : null
    }

    function No(xx, Ex) {
      return xx[0] === Ex[0] && xx[1] === Ex[1] && xx[2] === Ex[2]
    }

    function Co(xx) {
      return [...xx].sort(((xx, Ex) => Number(Ex[2] < Ex[1]) - Number(xx[2] < xx[1])))
    }

    function so(xx, Ex) {
      return Ex.some((Ex => {
        let [Hx, Kx] = Ex;
        return !(Kx <= 0) && ["edge", "cap", "wall", "inside"].some((Ex => Hx === iH(xx, Ex)))
      }))
    }

    function xf(xx, Ex, Hx) {
      const Kx = xx.baf2RxFuel - xx.baf2RxPu > 0 ? Hx : 0;
      return {
        full: xx.baf2RxWaste > Ex - 3,
        fullInS: Kx > 0 ? Math.max(0, Ex - xx.baf2RxWaste) / Kx : null
      }
    }
    const Ef = {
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

    function Hf(xx) {
      return Kf[xx]
    }
    const Kf = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function rf(xx) {
      let [Ex, Hx, Kx] = xx;
      return Math.ceil(Qo(Ex, Hx, Kx) * vE.k)
    }

    function vf(xx, Ex) {
      return "battery" === xx ? Ex[0] * Ex[1] * Ex[2] : function(xx) {
        let [Ex, Hx, Kx] = xx;
        return Ex * Hx * Kx - Math.max(0, Ex - 2) * Math.max(0, Hx - 2) * Math.max(0, Kx - 2)
      }(Ex) - 1
    }

    function Bf(xx) {
      const Ex = Math.max(0, xx);
      if (Ex < 10) return String(Math.round(10 * Ex) / 10);
      if (Ex < 1e4) return Math.round(Ex).toLocaleString("en-US");
      if (Ex < 1e6) return `${Ex<1e5?(Math.floor(Ex/100)/10).toFixed(1):Math.floor(Ex/1e3)}k`;
      const Hx = Ex / 1e6;
      return `${Hx<10?(Math.floor(100*Hx)/100).toFixed(2):Hx<100?(Math.floor(10*Hx)/10).toFixed(1):Math.floor(Hx)}M`
    }

    function of(xx) {
      return xx <= 0 ? "0" : xx >= 10 ? String(Math.round(xx)) : xx.toFixed(xx >= 1 ? 1 : 2)
    }

    function ff(xx) {
      const Ex = MH(xx, 0),
        Hx = MH(xx, lH(xx) - 1);
      return {
        lo: [Math.min(Ex[0], Hx[0]), Math.min(Ex[1], Hx[1]), Math.min(Ex[2], Hx[2])],
        hi: [Math.max(Ex[0], Hx[0]) + 1, Math.max(Ex[1], Hx[1]) + 1, Math.max(Ex[2], Hx[2]) + 1]
      }
    }
    const Tf = "buildAFactory2Game:",
      pf = [`${Tf}colNorth`, `${Tf}colEast`, `${Tf}colSouth`, `${Tf}colWest`];

    function hf(xx) {
      return function(xx) {
        if (!Number.isFinite(xx)) return "";
        const Ex = Math.max(1, Math.round(xx));
        if (Ex < 60) return `${Ex}s`;
        const Hx = Ex % 60;
        return 0 === Hx ? Ex / 60 + "m" : `${Math.floor(Ex/60)}m ${Hx}s`
      }(function(xx) {
        const Ex = zH.FOCUS_BY_LASERS[Math.max(0, Math.min(4, xx))];
        return Ex > 0 ? zH.NOVA_FOCUS / Ex : 1 / 0
      }(xx))
    }

    function Pf(xx) {
      const Ex = Math.abs(Math.round(xx));
      return Ex < 1e3 ? Math.round(xx).toLocaleString("en-US") : Ex < 1e6 ? `${Ex<1e5?(xx/1e3).toFixed(1).replace(/\.0$/,""):Math.round(xx/1e3)}k` : `${(xx/1e6).toFixed(Ex<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Zf(xx, Ex, Hx) {
      if (HK(Ex) >= 0) {
        const Ex = function(xx, Ex) {
          return xx.find((xx => {
            let {
              focus: Hx
            } = xx;
            return Hx[0] === Ex[0] && Hx[2] === Ex[2] && (Ex[1] === Hx[1] || Ex[1] === Hx[1] - 1)
          }))
        }(xx, Hx);
        if (!Ex) return null;
        const rx = function(xx) {
          let Ex = 0,
            Hx = 0;
          for (let Kx = 0; Kx < 4; Kx++) Ex += xx.laser[Kx] ? 1 : 0, Hx += xx.live[Kx] ? 1 : 0;
          return {
            lasers: Ex,
            live: Hx,
            focusPerS: zH.FOCUS_BY_LASERS[Hx],
            drawPerS: zH.LASER_DRAW * Hx
          }
        }({
          laser: Ex.lasers,
          live: Ex.live
        });
        if (0 === rx.lasers || "noLasers" === Ex.state) return {
          key: `${Tf}lookColNoLasers`
        };
        if (0 === rx.live) return {
          key: `${Tf}lookColOff_blocked`
        };
        if (!(Ex.on && rx.live > 0) && ("running" !== (Kx = Ex.state) && "slowed" !== Kx)) return {
          key: `${Tf}lookColOff_${Ex.state}`
        };
        if (rx.live < rx.lasers) return {
          key: `${Tf}lookColLasersSome`,
          params: {
            lasers: String(rx.lasers),
            live: String(rx.live)
          }
        };
        const vx = Ex.open.filter(Boolean).length;
        return vx < 4 ? {
          key: `${Tf}lookColLasersSpots`,
          params: {
            live: String(rx.live),
            spots: String(vx),
            time: hf(rx.live)
          }
        } : {
          key: `${Tf}lookColLasers`,
          params: {
            live: String(rx.live),
            time: hf(rx.live)
          }
        }
      }
      var Kx;
      if (!KK(Ex)) return null;
      const rx = function(xx, Ex) {
        for (const Hx of xx) {
          const xx = oK(Hx.focus, [Ex[0], Ex[1], Ex[2]]);
          if (xx && xx.aB === zH.LASER_D && Hx.lasers[xx.dir]) return {
            entry: Hx,
            dir: xx.dir
          }
        }
        return null
      }(xx, Hx);
      if (!rx) return {
        key: `${Tf}lookLaserNoCollider`
      };
      const {
        entry: vx,
        dir: Bx
      } = rx;
      return vx.open[Bx] ? vx.live[Bx] ? {
        key: vx.on ? `${Tf}lookLaserFiring` : `${Tf}lookLaserReady`
      } : {
        key: `${Tf}lookLaserBlocked`
      } : {
        key: `${Tf}lookLaserClosed`
      }
    }

    function jf(xx, Ex) {
      const Hx = [];
      for (let Kx = 1; Kx < zH.LASER_D; Kx++) xx & 1 << Ex * (zH.LASER_D - 1) + Kx - 1 && Hx.push(Kx);
      return Hx
    }
    const Yf = {
      firing: `${Tf}colSlotFiring`,
      ready: `${Tf}colSlotReady`,
      blocked: `${Tf}colSlotBlocked`,
      empty: `${Tf}colSlotEmpty`,
      closed: `${Tf}colSlotClosed`
    };

    function Sf(xx, Ex, Hx, Kx) {
      let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const vx = cE(xx),
        Bx = cE(Ex),
        ox = cE(Hx),
        fx = ox.filter(Boolean).length,
        cx = vx.filter(Boolean).length,
        Tx = [0, 1, 2, 3].map((xx => Bx[xx] ? vx[xx] ? ox[xx] ? Kx ? "firing" : "ready" : "blocked" : (xx => jf(rx, xx).length > 0)(xx) ? "blocked" : "empty" : "closed")),
        px = Tx.indexOf("blocked"),
        hx = px < 0 && cx > 0 ? Tx.indexOf("empty") : -1;
      return Tx.map(((xx, Ex) => {
        const Hx = Ex === px ? {
          key: `${Tf}colSlotClear`
        } : Ex === hx ? {
          key: `${Tf}colSlotAdd`,
          params: {
            time: hf(Math.min(4, fx + 1))
          }
        } : null;
        return {
          dir: Ex,
          tone: xx,
          title: {
            key: "blocked" !== xx || vx[Ex] ? Yf[xx] : `${Tf}colSlotGap`,
            keys: {
              dir: pf[Ex]
            }
          },
          hint: Hx
        }
      }))
    }

    function df(xx) {
      var Ex;
      return "noPower" === xx.baf2ColState && xx.baf2ColRxState ? Wo({
        baf2RxState: xx.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (Ex = xx.baf2ColRxHeat) && void 0 !== Ex ? Ex : 0
      }) : null
    }

    function Gf(xx) {
      const Ex = cE(xx.baf2ColSpots).filter(Boolean).length,
        Hx = cE(xx.baf2ColLive);
      let Kx = 0,
        rx = 0;
      return cE(xx.baf2ColLasers).forEach(((xx, Ex) => {
        xx && (Kx++, rx += Hx[Ex] ? 0 : 1)
      })), rx > 0 ? {
        key: `${Tf}colSubSome`,
        params: {
          blocked: String(rx),
          lasers: String(Kx)
        }
      } : Ex < 4 ? {
        key: `${Tf}colSubSpots`,
        params: {
          lasers: String(Kx),
          spots: String(Ex)
        }
      } : {
        key: `${Tf}colSub`,
        params: {
          lasers: String(Kx)
        }
      }
    }

    function uf(xx) {
      const Ex = df(xx);
      if ("idle" === xx.baf2ColRxState && Ex) return {
        key: `${Tf}colState_noPowerIdle`
      };
      if (Ex) return {
        key: `${Tf}colState_noPowerReactor`,
        keys: {
          state: Ex.label
        }
      };
      if ("noInput" !== xx.baf2ColState) return {
        key: `${Tf}colState_${xx.baf2ColState}`
      };
      const Hx = String(Math.max(0, zH.NOVA_SA - xx.baf2ColSa)),
        Kx = String(Math.max(0, zH.NOVA_GD - xx.baf2ColGd));
      return "0" !== Hx && "0" !== Kx ? {
        key: `${Tf}colState_noInput`,
        params: {
          sa: Hx,
          gd: Kx
        }
      } : "0" !== Hx ? {
        key: `${Tf}colState_noStarAlloy`,
        params: {
          sa: Hx
        }
      } : "0" !== Kx ? {
        key: `${Tf}colState_noGlowDust`,
        params: {
          gd: Kx
        }
      } : {
        key: `${Tf}colState_running`
      }
    }

    function af(xx) {
      return xx.baf2ColP < 0 ? `${Tf}colNext` : function(xx) {
        const Ex = xx.baf2ColState;
        return xx.baf2ColP >= 0 && ("blocked" === Ex || "noLasers" === Ex || "noPower" === Ex)
      }(xx) ? `${Tf}colStalled` : null === Rf(xx) ? `${Tf}colMaking` : `${Tf}colNovaIn`
    }

    function Rf(xx) {
      if (xx.baf2ColP < 0 || xx.baf2ColWant <= 0) return null;
      const Ex = xx.baf2ColFocusPerS * Math.min(1, xx.baf2ColDraw / xx.baf2ColWant);
      return Ex > 0 ? Math.max(0, zH.NOVA_FOCUS - xx.baf2ColP) / Ex : null
    }

    function tf(xx, Ex) {
      const Hx = [];
      for (let Kx = 1; Kx <= 3; Kx++) {
        const rx = [xx[0], xx[1] - Kx, xx[2]];
        if (!Ex(rx)) return Hx;
        Hx.push(rx)
      }
      return []
    }

    function Af(xx, Ex) {
      const Hx = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let Kx = 0; Kx < 4; Kx++) {
        const rx = Kx,
          vx = BK(xx.focus, rx, zH.LASER_D);
        if (xx.lasers[Kx] || !xx.open[Kx] || !Ex(vx)) continue;
        const Bx = [];
        for (let Hx = 1; Hx < zH.LASER_D; Hx++) {
          const Kx = BK(xx.focus, rx, Hx);
          Ex(Kx) || Bx.push(Kx)
        }
        Hx.supports.push(...tf(vx, Ex)), 0 === Bx.length ? Hx.free.push(vx) : (Hx.blocked.push(vx), Hx.gaps.push(...Bx))
      }
      return Hx
    }
    const bf = zH.LASER_D - .25,
      Qf = 4,
      nf = 2,
      wf = 16;
    const Df = {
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
        blendMode: co.f.Standard,
        soft: !0
      },
      Ff = {
        green: Df,
        pink: {
          ...Df,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function Xf(xx, Ex) {
      const Hx = {
        ...Ex.params
      };
      for (const [rx, vx] of Object.entries(null !== (Kx = Ex.keys) && void 0 !== Kx ? Kx : {})) {
        var Kx;
        Hx[rx] = xx(vx)
      }
      return Hx
    }
    const qf = "buildAFactory2Game:",
      gf = 2 * zH.LASER_D + 1,
      Vf = zH.LASER_D;

    function If(xx) {
      return xx(`${qf}colFocusTip`, {
        need: Pf(zH.NOVA_FOCUS)
      })
    }

    function lf(xx, Ex) {
      return xx(Ex.key, Xf(xx, Ex))
    }

    function yf(xx) {
      const Ex = xx.getStatus();
      return {
        status: Ex,
        entry: Ex ? xx.entryAtRoot(Ex.baf2ColAt) : void 0
      }
    }

    function Uf(xx, Ex) {
      return {
        left: 100 * (Vf + xx) / gf + "%",
        top: 100 * (Vf + Ex) / gf + "%"
      }
    }

    function kf(xx) {
      let {
        status: Ex,
        entry: Hx
      } = xx;
      const Kx = cE(Ex.baf2ColLasers),
        rx = cE(Ex.baf2ColSpots),
        vx = cE(Ex.baf2ColLive),
        Bx = !0 === (null === Hx || void 0 === Hx ? void 0 : Hx.on),
        ox = zH.LASER_D,
        fx = [];
      for (let Px = 0; Px < 4; Px++) {
        const [xx, , Ex] = vK[Px];
        if (vx[Px]) {
          const Hx = 100 * (ox - 1) / gf,
            Kx = xx + Ex > 0 ? 100 * (Vf + 1) / gf : 100 * (Vf - (ox - 1)) / gf,
            rx = 100 * (Vf + .35) / gf,
            vx = 30 / gf,
            cx = 0 !== xx ? {
              left: `${Kx}%`,
              width: `${Hx}%`,
              top: `${rx}%`,
              height: `${vx}%`
            } : {
              top: `${Kx}%`,
              height: `${Hx}%`,
              left: `${rx}%`,
              width: `${vx}%`
            };
          fx.push((0, vv.jsx)("i", {
            className: or()("Baf2ColDiagramBeam", {
              Off: !Bx
            }),
            style: cx
          }, `beam${Px}`))
        }
        const Hx = Kx[Px] ? "Baf2ColDiagramLaser" : rx[Px] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        fx.push((0, vv.jsx)("i", {
          className: Hx,
          style: Uf(xx * ox, Ex * ox)
        }, `spot${Px}`))
      }
      for (let Px = 0; Px < 4; Px++) {
        if (Kx[Px] || !rx[Px]) continue;
        const [xx, , Hx] = vK[Px];
        for (const Kx of jf(null !== (cx = Ex.baf2ColGaps) && void 0 !== cx ? cx : 0, Px)) {
          var cx;
          fx.push((0, vv.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: Uf(xx * Kx, Hx * Kx)
          }, `gap${Px},${Kx}`))
        }
      }
      for (const [Px, , Zx] of null !== (Tx = null === Hx || void 0 === Hx ? void 0 : Hx.blockers) && void 0 !== Tx ? Tx : []) {
        var Tx, px, hx;
        const xx = Px - (null !== (px = null === Hx || void 0 === Hx ? void 0 : Hx.focus[0]) && void 0 !== px ? px : 0),
          Ex = Zx - (null !== (hx = null === Hx || void 0 === Hx ? void 0 : Hx.focus[2]) && void 0 !== hx ? hx : 0);
        fx.push((0, vv.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: Uf(xx, Ex)
        }, `block${xx},${Ex}`))
      }
      return (0, vv.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [fx, (0, vv.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function Mf(xx) {
      let {
        status: Ex
      } = xx;
      const {
        t: Hx
      } = (0, pr.J)(), Kx = cE(Ex.baf2ColLive).filter(Boolean).length;
      return (0, vv.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, vv.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: If(Hx),
          children: Hx(`${qf}colLadder`)
        }), (0, vv.jsx)("ul", {
          children: [1, 2, 3, 4].map((xx => (0, vv.jsx)("li", {
            className: or()({
              On: xx === Kx
            }),
            children: Hx(`${qf}colLadderChip`, {
              lasers: String(xx),
              time: hf(xx)
            })
          }, xx)))
        })]
      })
    }

    function Jf(xx) {
      let {
        item: Ex,
        held: Hx,
        need: Kx,
        cap: rx
      } = xx;
      const {
        t: vx
      } = (0, pr.J)(), Bx = Math.min(Hx, Kx);
      return (0, vv.jsxs)("li", {
        className: or()("Baf2ColTile", {
          Short: Hx < Kx
        }),
        children: [(0, vv.jsx)(ef, {
          item: Ex
        }), (0, vv.jsx)("b", {
          className: "Baf2ColTileValue",
          children: vx(`${qf}colOutOf`, {
            amount: String(Bx),
            cap: String(Kx)
          })
        }), (0, vv.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, vv.jsx)("i", {
            style: {
              width: 100 * Bx / Kx + "%"
            }
          })
        }), Hx > Kx && (0, vv.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: vx(`${qf}colIntakeHeld`, {
            amount: String(Hx),
            cap: String(rx)
          })
        })]
      })
    }

    function ef(xx) {
      let {
        item: Ex
      } = xx;
      const {
        t: Hx
      } = (0, pr.J)();
      return (0, vv.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, vv.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, vv.jsx)(Pr.e, {
            itemName: Ex,
            amount: 0
          })
        }), (0, vv.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Ur.e)(Hx, Ex)
        })]
      })
    }

    function mf(xx) {
      switch (xx.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function Lf(xx) {
      var Ex, Hx, rx;
      let {
        store: vx,
        close: Bx
      } = xx;
      const {
        t: ox
      } = (0, pr.J)(), fx = ZB(), {
        status: cx,
        entry: Tx
      } = function(xx) {
        const [Ex, Hx] = (0, Kx.useState)((() => yf(xx)));
        return (0, Kx.useEffect)((() => (Hx(yf(xx)), xx.subscribe((() => {
          Hx(yf(xx))
        })))), [xx]), Ex
      }(vx), [px, hx] = (0, Kx.useState)(null), Px = null === cx || void 0 === cx ? void 0 : cx.baf2ColHold;
      (0, Kx.useEffect)((() => {
        hx(null)
      }), [Px]);
      const Zx = (0, Kx.useRef)({
          p: -1,
          n: 0
        }),
        jx = null !== (Ex = null === cx || void 0 === cx ? void 0 : cx.baf2ColP) && void 0 !== Ex ? Ex : -1;
      jx < Zx.current.p && Zx.current.n++, Zx.current.p = jx;
      const Yx = (0, Kx.useRef)(null),
        [Sx] = (0, Kx.useState)((() => {
          return (xx = vx.heldAtOpen()) === sH || xx === xK ? {
            key: `${Tf}colBeltItIn`,
            item: xx
          } : null;
          var xx
        }));
      if (!cx) return null;
      const dx = cx.baf2ColMember,
        Gx = cx.baf2ColP >= 0,
        ux = function(xx, Ex) {
          if (xx.baf2ColP >= 0 && xx.baf2ColDraw > 0) {
            const Ex = xx.baf2ColWant > 0 ? Math.min(1, xx.baf2ColDraw / xx.baf2ColWant) : 0;
            return {
              focus: xx.baf2ColFocusPerS * Ex,
              draw: xx.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === xx.baf2ColState && Ex && Ex.draw > 0 ? {
            ...Ex,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(cx, Yx.current);
      Yx.current = ux.draw > 0 ? ux : null;
      const ax = "slowed" === cx.baf2ColState || "noPower" === cx.baf2ColState,
        Rx = Rf(cx),
        tx = null !== px && void 0 !== px ? px : cx.baf2ColHold,
        Ax = function(xx) {
          var Ex, Hx;
          return "idle" === xx.baf2ColRxState ? null : null !== (Ex = null === (Hx = df(xx)) || void 0 === Hx ? void 0 : Hx.fix) && void 0 !== Ex ? Ex : null
        }(cx),
        bx = null === Ax && null === Sx ? function(xx) {
          var Ex;
          const Hx = xx.baf2ColSentTo;
          if (!Hx) return null;
          const Kx = null !== (Ex = xx.baf2ColSentHeld) && void 0 !== Ex ? Ex : null;
          return {
            key: null === Kx ? `${Tf}colNovaSentToMachine` : `${Tf}colNovaSentTo`,
            target: Hx,
            held: Kx
          }
        }(cx) : null,
        Qx = Gx ? ox(`${qf}colFocusOf`, {
          focus: Pf(cx.baf2ColP),
          need: Pf(zH.NOVA_FOCUS)
        }) : null;
      return (0, vv.jsx)(EB.b, {
        close: Bx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, vv.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vv.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, vv.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, vv.jsx)(Pr.e, {
                  itemName: NH,
                  amount: 0
                })
              }), (0, vv.jsxs)("div", {
                children: [(0, vv.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Ur.e)(ox, NH)
                }), (0, vv.jsx)("p", {
                  children: lf(ox, Gf(cx))
                })]
              })]
            }), (0, vv.jsx)(HB.k, {
              onClick: Bx
            })]
          }), (0, vv.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, vv.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, vv.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, vv.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: ox(af(cx), {
                    time: null === Rx ? "" : Kv(ox, Rx)
                  })
                }), (0, vv.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, vv.jsx)("i", {
                    style: {
                      width: (Gx ? 100 * cx.baf2ColP / zH.NOVA_FOCUS : 0) + "%"
                    }
                  }, Zx.current.n)
                }), (0, vv.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, vv.jsxs)("span", {
                    title: If(ox),
                    children: [(0, vv.jsx)("b", {
                      children: Pf(ux.focus)
                    }), " ", ox(`${qf}colFocusPerS`)]
                  }), (0, vv.jsxs)("span", {
                    className: or()("Baf2ColDraw", {
                      Short: ax
                    }),
                    children: [(0, vv.jsx)(hr.c, {
                      name: "bolt"
                    }), ax ? ox(`${qf}colDrawOf`, {
                      draw: Pf(cx.baf2ColDraw),
                      want: Pf(cx.baf2ColWant)
                    }) : ox(`${qf}colPowerPerS`, {
                      rate: Pf(ux.draw)
                    })]
                  }), null !== Qx && (0, vv.jsx)("span", {
                    className: "Soft",
                    children: Qx
                  })]
                })]
              }), (0, vv.jsx)("p", {
                className: or()("Baf2ColState", mf(cx)),
                children: lf(ox, uf(cx))
              }), null !== Ax && (0, vv.jsx)("p", {
                className: "Baf2ColStateFix",
                children: ox(Ax)
              }), null === Ax && null !== Sx && (0, vv.jsx)("p", {
                className: "Baf2ColStateFix",
                children: ox(Sx.key, {
                  item: (0, Ur.e)(ox, Sx.item)
                })
              }), bx && (0, vv.jsx)("p", {
                className: "Baf2ColStateFix",
                children: ox(bx.key, {
                  target: (0, Ur.e)(ox, bx.target),
                  amount: String(null !== (Hx = bx.held) && void 0 !== Hx ? Hx : 0)
                })
              }), (0, vv.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, vv.jsx)(Jf, {
                  item: sH,
                  held: cx.baf2ColSa,
                  need: zH.NOVA_SA,
                  cap: zH.SA_CAP
                }), (0, vv.jsx)(Jf, {
                  item: xK,
                  held: cx.baf2ColGd,
                  need: zH.NOVA_GD,
                  cap: zH.GD_CAP
                }), (0, vv.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, vv.jsx)(ef, {
                    item: "Nova Matter"
                  }), (0, vv.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: ox(`${qf}colNovaHeld`, {
                      amount: String(cx.baf2ColOut),
                      cap: String(zH.OUT_CAP)
                    })
                  }), dx && (0, vv.jsx)(HB.m, {
                    className: "Baf2ColTake",
                    disabled: 0 === cx.baf2ColOut,
                    onClick: () => {
                      fx.send(pE, {
                        baf2ColAt: cx.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: ox(`${qf}colTake`)
                  })]
                })]
              }), dx && (0, vv.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": tx,
                className: or()("Baf2ColHold", {
                  On: tx
                }),
                onClick: xx => {
                  xx.detail > 0 && xx.currentTarget.blur(), hx(!tx), fx.send(pE, {
                    baf2ColAt: cx.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !tx
                  })
                },
                children: [(0, vv.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, vv.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, vv.jsx)("b", {
                    children: ox(`${qf}colHold`)
                  }), (0, vv.jsx)("span", {
                    children: ox(`${qf}colHoldNote`)
                  })]
                })]
              })]
            }), (0, vv.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, vv.jsx)(kf, {
                status: cx,
                entry: Tx
              }), (0, vv.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Sf(cx.baf2ColLasers, cx.baf2ColSpots, cx.baf2ColLive, ux.beamsOn, null !== (rx = cx.baf2ColGaps) && void 0 !== rx ? rx : 0).map((xx => (0, vv.jsxs)("li", {
                  className: xx.tone,
                  children: [(0, vv.jsx)("b", {
                    children: lf(ox, xx.title)
                  }), null !== xx.hint && (0, vv.jsx)("span", {
                    children: lf(ox, xx.hint)
                  })]
                }, xx.dir)))
              }), (0, vv.jsx)(Mf, {
                status: cx
              })]
            })]
          })]
        })
      })
    }
    const Of = "buildAFactory2Game:",
      Wf = 36e5,
      zf = 864e5;

    function Nf(xx, Ex, Hx) {
      return Math.max(0, Math.ceil((xx + Ex - Math.max(Hx, xx)) / 1e3))
    }

    function Cf(xx) {
      return xx.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function sf(xx) {
      return "Homestead" === xx
    }

    function xc(xx) {
      return function(xx) {
        let Ex = 0;
        for (const Hx of xx) {
          const xx = /^Island ([1-9]\d{0,5})$/.exec(Hx);
          xx && (Ex = Math.max(Ex, Number(xx[1])))
        }
        return `Island ${Ex+1}`
      }(xx.map((xx => xx.baf2IslandName)))
    }

    function Ec(xx, Ex) {
      return function(xx) {
        return `${Of}islandsBlocked${xx[0].toUpperCase()}${xx.slice(1)}`
      }("degraded" === xx && 0 === Ex ? "stuck" : xx)
    }

    function Hc(xx) {
      return xx.filter((xx => {
        var Ex;
        return !xx.baf2IslandActive && void 0 === xx.baf2IslandUnreadable && void 0 === (null === (Ex = xx.baf2IslandCoop) || void 0 === Ex ? void 0 : Ex.baf2CoopState)
      })).length
    }

    function Kc(xx) {
      return "coopMoving" === xx || "coopUnreachable" === xx
    }

    function rc(xx, Ex) {
      const Hx = Ex > 0;
      return {
        change: null === xx && !Hx,
        switch: (null === xx || "degraded" === xx || Kc(xx)) && !Hx,
        rename: "loading" !== xx && "degraded" !== xx && "stuck" !== xx
      }
    }

    function vc(xx, Ex) {
      return void 0 === xx || "corrupt" === xx && Ex
    }
    const Bc = Gr.c + 15e3;

    function oc(xx, Ex, Hx) {
      if (null !== xx && void 0 !== xx && xx.untilGone) {
        var Kx;
        return !("dismiss" === xx.untilGone && void 0 === (null === (Kx = Ex.baf2IslandCoop) || void 0 === Kx ? void 0 : Kx.baf2CoopState)) && Hx - xx.atMs < Bc
      }
      return void 0 !== xx && Hx - xx.atMs < Gr.c && Ex.baf2IslandName === xx.from
    }

    function fc(xx) {
      return "core" === (null === xx || void 0 === xx ? void 0 : xx.kind) ? xx.core : "islands" === (null === xx || void 0 === xx ? void 0 : xx.kind) ? xx.backToCore : void 0
    }

    function cc(xx) {
      return `\0${xx}\0`
    }

    function Tc(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Kx = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const vx of Object.keys(Hx)) Kx[vx] = cc(vx);
      let rx = Object.keys(Kx).length > 0 ? xx(Ex, Kx) : xx(Ex);
      for (const [vx, Bx] of Object.entries(Hx)) rx = rx.split(cc(vx)).join(Bx);
      return rx
    }

    function pc(xx, Ex) {
      return xx ? Ex ? "enabled" : "disabled" : "hidden"
    }
    const hc = {
      removed: `${Of}islandsCoopRemoved`,
      deleted: `${Of}islandsCoopDeleted`,
      notReady: `${Of}islandsCoopNotReady`,
      gone: `${Of}islandsCoopGone`
    };

    function Pc(xx) {
      var Ex;
      return "member" !== (null === (Ex = xx.baf2IslandCoop) || void 0 === Ex ? void 0 : Ex.baf2CoopRole) && "newer" !== xx.baf2IslandUnreadable
    }

    function Zc(xx, Ex, Hx, Kx, rx, vx) {
      const Bx = xx.baf2IslandActive,
        ox = xx.baf2IslandUnreadable,
        fx = xx.baf2IslandCoop,
        cx = function(xx, Ex, Hx) {
          return {
            switch: xx.switch && void 0 === Ex,
            delete: xx.change && vc(Ex, Hx)
          }
        }(Ex, ox, Kx),
        Tx = Bx && void 0 !== fx && void 0 === fx.baf2CoopState && "coopUnreachable" === vx,
        px = {
          switch: pc((!Bx || Tx) && void 0 === ox, Tx || cx.switch),
          switchLabel: Tx ? "tryAgain" : "switch",
          rename: pc(!0, Ex.rename),
          delete: pc(!Bx, cx.delete),
          deleteWaits: !Bx && vc(ox, Kx),
          people: pc(void 0 !== xx.baf2IslandInvitable || rx && Bx && void 0 === ox && void 0 === fx, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        hx = !Bx && cx.delete;
      if (void 0 === fx) return Hx ? {
        ...px,
        delete: pc(!Bx, !1),
        deleteWaits: !1,
        note: hx ? {
          key: `${Of}islandsCoopKeepOwn`
        } : null
      } : px;
      const Px = fx.baf2CoopState,
        Zx = fx.baf2CoopMembers.length > 1,
        jx = {
          ...px,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Px && "member" === fx.baf2CoopRole) return {
        ...jx,
        dismiss: pc(!0, Ex.rename),
        note: {
          key: hc[Px],
          names: {
            owner: fx.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Px) {
        let xx = {
          key: `${Of}islandsCoopOwnLost`
        };
        return hx && Zx ? xx = {
          key: `${Of}islandsCoopDeleteMembers`
        } : hx && Hx && (xx = {
          key: `${Of}islandsCoopKeepOwn`
        }), {
          ...jx,
          delete: pc(!Bx, cx.delete && !Zx && !Hx),
          deleteWaits: px.deleteWaits && !Zx && !Hx,
          note: xx
        }
      }
      if ("member" === fx.baf2CoopRole) return {
        ...px,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: pc(!0, Bx ? Ex.switch : Ex.rename)
      };
      const Yx = fx.baf2CoopManageHere;
      let Sx = null;
      var dx;
      Yx || Bx ? hx && Zx ? Sx = {
        key: `${Of}islandsCoopDeleteMembers`
      } : hx && Hx && (Sx = {
        key: `${Of}islandsCoopKeepOwn`
      }) : Sx = {
        key: null !== (dx = fx.baf2CoopLeft) && void 0 !== dx && dx.length ? `${Of}islandsCoopManageThereClaim` : `${Of}islandsCoopManageThere`
      };
      return {
        ...px,
        rename: pc(!0, Ex.rename && Yx),
        delete: pc(!Bx, cx.delete && !Zx && !Hx),
        deleteWaits: px.deleteWaits && !Zx && !Hx,
        people: "enabled",
        peopleLabel: "players",
        unshare: pc(Yx && Bx && !Zx, Ex.change),
        remove: Yx,
        note: Sx
      }
    }

    function jc(xx) {
      var Ex;
      const Hx = xx.baf2IslandCoop;
      if ("owner" !== (null === Hx || void 0 === Hx ? void 0 : Hx.baf2CoopRole) || void 0 !== Hx.baf2CoopState || null === (Ex = Hx.baf2CoopLeft) || void 0 === Ex || !Ex.length) return null;
      const Kx = xx.baf2IslandActive && Hx.baf2CoopManageHere;
      return {
        left: Hx.baf2CoopLeft,
        claim: Kx,
        goThere: !Kx && Hx.baf2CoopManageHere
      }
    }

    function Yc(xx) {
      return xx.baf2CoopMembers.length >= xx.baf2CoopMax
    }

    function Sc(xx, Ex, Hx) {
      return void 0 !== xx && Ex < xx.answer && Hx - xx.atMs < Gr.c
    }
    const dc = "buildAFactory2Game:";

    function Gc(xx, Ex) {
      return {
        onKeyDown: Hx => {
          Hx.stopPropagation(), Hx.nativeEvent.isComposing || 229 === Hx.nativeEvent.keyCode || ("Enter" === Hx.key ? (Hx.preventDefault(), xx()) : "Escape" === Hx.key && (Hx.preventDefault(), Ex()))
        }
      }
    }

    function uc(xx) {
      return {
        onKeyDown: Ex => {
          "Escape" !== Ex.key || Ex.nativeEvent.isComposing || (Ex.preventDefault(), Ex.stopPropagation(), xx())
        }
      }
    }

    function ac(xx) {
      xx.currentTarget.select()
    }

    function Rc(xx, Ex) {
      (0, Kx.useEffect)((() => {
        var Hx;
        xx && (null === (Hx = Ex.current) || void 0 === Hx || Hx.scrollIntoView({
          block: "nearest"
        }))
      }), [xx, Ex])
    }

    function tc(xx) {
      const [Ex, Hx] = (0, Kx.useState)(null);
      return (0, Kx.useEffect)((() => {
        const Ex = document.querySelector(".UiRequests"),
          Kx = xx.current;
        if (!Ex || !Kx || "undefined" === typeof ResizeObserver) return;
        const rx = () => {
          const xx = Ex.getBoundingClientRect(),
            rx = Kx.getBoundingClientRect(),
            vx = Kx.parentElement,
            Bx = vx && parseFloat(getComputedStyle(vx).paddingTop) || 0,
            ox = function(xx, Ex, Hx, Kx) {
              if (!xx || xx.height <= 0 || xx.right <= Ex.left || xx.left >= Ex.right) return null;
              const rx = Math.max(Kx, xx.bottom + 8);
              return {
                marginTop: Math.round(rx - Kx),
                maxHeight: Math.max(0, Math.floor(Hx - rx - Kx))
              }
            }(xx, rx, window.innerHeight, Bx);
          Hx((xx => (null === xx || void 0 === xx ? void 0 : xx.marginTop) === (null === ox || void 0 === ox ? void 0 : ox.marginTop) && (null === xx || void 0 === xx ? void 0 : xx.maxHeight) === (null === ox || void 0 === ox ? void 0 : ox.maxHeight) ? xx : ox))
        };
        rx();
        const vx = new ResizeObserver(rx);
        return vx.observe(Ex), window.addEventListener("resize", rx), () => {
          vx.disconnect(), window.removeEventListener("resize", rx)
        }
      }), [xx]), Ex
    }

    function Ac() {
      (0, Kx.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function bc(xx) {
      (0, Kx.useEffect)((() => {
        var Ex;
        null === (Ex = xx.current) || void 0 === Ex || Ex.focus()
      }), [xx])
    }

    function Qc(xx) {
      const [Ex, Hx] = (0, Kx.useState)(Date.now);
      return (0, Kx.useEffect)((() => {
        const Ex = window.setInterval((() => {
          Hx(Date.now())
        }), xx);
        return () => {
          window.clearInterval(Ex)
        }
      }), [xx]), Ex
    }

    function nc(xx) {
      let {
        tier: Ex,
        t: Hx
      } = xx;
      const {
        kind: Kx,
        short: rx
      } = Yx(Ex), vx = Px(Ex, Zx), Bx = Hx(`${dc}${vx.key}`, {
        ...vx.params,
        name: Hx(`${dc}${Sx(Ex).nameKey}`)
      });
      return (0, vv.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, vv.jsx)("span", {
          className: or()("Baf2IslandTierPip", {
            Stage: "tier" !== Kx
          }),
          "aria-hidden": "true",
          children: rx
        }), Bx]
      })
    }

    function wc(xx) {
      let {
        note: Ex,
        className: Hx,
        t: Kx
      } = xx;
      return (0, vv.jsx)("p", {
        className: or()("Baf2IslandNote", Hx),
        children: Tc(Kx, Ex.key, Ex.names, Ex.params)
      })
    }
    const Dc = "buildAFactory2Game:";

    function Fc(xx) {
      let {
        message: Ex,
        arrivedAtMs: Hx,
        close: rx,
        leave: vx
      } = xx;
      const Bx = ZB(),
        {
          t: ox
        } = (0, pr.J)(),
        fx = Qc(1e3),
        cx = (0, Kx.useRef)(null);
      Ac(), (0, Kx.useEffect)((() => {
        var xx;
        null === (xx = cx.current) || void 0 === xx || xx.focus()
      }), []);
      const Tx = Nf(Hx, Ex.baf2TransferInMs, fx),
        px = Hx + Ex.baf2TransferInMs - 1e3,
        [hx, Px] = (0, Kx.useState)(null);
      (0, Kx.useEffect)((() => {
        const xx = window.setTimeout((() => {
          Px(px)
        }), Math.max(0, px - Date.now()));
        return () => {
          window.clearTimeout(xx)
        }
      }), [px]);
      const Zx = hx === px || fx >= px,
        jx = Ex.baf2TransferIsland,
        Yx = Ex.baf2TransferOwner;
      return (0, vv.jsx)(EB.b, {
        close: rx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, vv.jsxs)("section", {
          ref: cx,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vv.jsxs)("div", {
              children: [(0, vv.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Yx ? Tc(ox, `${Dc}islandsTransferOwn`, {
                  island: jx
                }) : Tc(ox, `${Dc}islandsTransfer`, {
                  island: jx,
                  owner: Yx
                })
              }), (0, vv.jsx)("p", {
                children: Zx ? ox(`${Dc}islandsTransferNow`) : ox(`${Dc}islandsTransferIn`, {
                  time: Kv(ox, Tx)
                })
              })]
            }), (0, vv.jsx)(HB.k, {
              ariaLabel: ox(`${Dc}islandsClose`),
              onClick: rx
            })]
          }), !Zx && (0, vv.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, vv.jsx)("p", {
              className: "Baf2TransferNote",
              children: ox(`${Dc}islandsTransferNote`)
            }), (0, vv.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, vv.jsx)(HB.f, {
                onClick: () => {
                  Bx.send(HE, {
                    baf2CoopAction: "stay"
                  }), vx()
                },
                children: ox(`${Dc}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Xc = Hx(1766),
      qc = Hx(1333),
      gc = Hx.n(qc);
    const Vc = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const Ic = "buildAFactory2Game:",
      lc = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function yc(xx, Ex, Hx) {
      return void 0 === Ex ? Hx : "string" === typeof Ex ? Ex : Array.isArray(Ex) ? Ex.map((Ex => "string" === typeof Ex ? Ex : "translationKey" in Ex ? xx(Ex.translationKey) : "")).join("") : xx(Ex.translationKey)
    }

    function Uc(xx) {
      const Ex = {};
      for (const [Hx, Kx] of Object.entries(null !== xx && void 0 !== xx ? xx : {})) Ex[Hx] = Kx < 0 ? Hv(Kx) : Kx.toLocaleString("en-US");
      return Ex
    }

    function kc(xx, Ex) {
      const Hx = Ex ? "touch" : "mouse";
      return {
        use: xx(`${Ic}lookUse_${Hx}`),
        Use: xx(`${Ic}lookUseStart_${Hx}`)
      }
    }
    const Mc = (0, Kx.memo)((function(xx) {
      let {
        item: Ex
      } = xx;
      return (0, vv.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, vv.jsx)(Pr.e, {
          itemName: Ex,
          amount: 0
        })
      })
    }));

    function Jc(xx) {
      let {
        label: Ex,
        percent: Hx,
        progress: Kx
      } = xx;
      return (0, vv.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, vv.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${Ex}: ${Kx}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Hx,
          children: (0, vv.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${Hx}%`
            }
          })
        }), (0, vv.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: Kx
        })]
      })
    }

    function ec(xx) {
      let {
        chips: Ex
      } = xx;
      return (0, vv.jsx)("span", {
        className: "Baf2QuestChips",
        children: Ex.map((xx => {
          let [Ex, Hx, Kx] = xx;
          const rx = Hx >= Kx;
          return (0, vv.jsxs)("span", {
            className: or()("Baf2QuestChip", {
              Met: rx
            }),
            children: [(0, vv.jsx)(Mc, {
              item: Ex
            }), (0, vv.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: rx ? `\u2713${Kx}` : `${Hx}/${Kx}`
            })]
          }, Ex)
        }))
      })
    }

    function mc(xx, Ex) {
      const {
        key: Hx,
        params: Kx
      } = Px(Ex, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return xx(`${Ic}${Hx}`, {
        ...Kx,
        name: xx(`${Ic}${Sx(Ex).nameKey}`)
      })
    }

    function Lc(xx) {
      let {
        core: Ex,
        t: Hx
      } = xx;
      const [Kx, rx] = Ex, vx = rx > 0 ? Math.floor(100 * Kx / rx) : 100;
      return (0, vv.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": Hx(`${Ic}questCoreLabel`, {
          have: String(Kx),
          need: String(rx)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": vx,
        children: [(0, vv.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: Hx(`${Ic}questCore`, {
            percent: String(vx)
          })
        }), (0, vv.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, vv.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${vx}%`
            }
          })
        })]
      })
    }

    function Oc(xx) {
      let {
        rows: Ex,
        t: Hx
      } = xx;
      const Kx = Ex.filter((xx => xx.done)).length;
      return (0, vv.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": Hx(`${Ic}questStepsProgress`, {
          done: String(Kx),
          total: String(Ex.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": Ex.length,
        "aria-valuenow": Kx,
        children: Ex.map((xx => (0, vv.jsx)("span", {
          className: or()("Baf2QuestSegment", {
            Done: xx.done,
            Current: xx.current
          })
        }, xx.id)))
      })
    }
    const Wc = (0, Kx.memo)(zc, ic);

    function ic(xx, Ex) {
      const Hx = Hx => xx.view.itemNames[Hx] === Ex.view.itemNames[Hx];
      return xx.t === Ex.t && xx.extra === Ex.extra && (null === xx.row.item || Hx(xx.row.item)) && xx.row.madeFor.every(Hx) && xx.row.also.every(Hx) && gc()(xx.row, Ex.row)
    }

    function zc(xx) {
      let {
        row: Ex,
        view: Hx,
        t: Kx,
        extra: rx
      } = xx;
      const {
        isTouchScreen: vx
      } = (0, rr.j)(["isTouchScreen"]), Bx = Ex.item ? function(xx, Ex, Hx) {
        return 1 !== Hx && Vc.has(xx) ? Tr(Ex) : null
      }(Ex.key, Ex.item, Ex.total) : null, ox = Bx ? Kx(Bx) : Ex.item ? yc(Kx, Hx.itemNames[Ex.item], Ex.item) : "", fx = Ex.also.map((xx => yc(Kx, Hx.itemNames[xx], xx))), cx = fx.join(", "), Tx = function(xx, Ex) {
        var Hx;
        return Ex.length < 2 ? null !== (Hx = Ex[0]) && void 0 !== Hx ? Hx : "" : xx(`${Ic}listAnd`, {
          rest: Ex.slice(0, -1).join(xx(`${Ic}listComma`)),
          last: Ex[Ex.length - 1]
        })
      }(Kx, [ox, ...fx]), px = Kx(`${Ic}${Ex.key}`, {
        ...kc(Kx, vx),
        ...Uc(Ex.params),
        item: ox,
        also: cx,
        itemList: Tx,
        total: String(Ex.total)
      }), [hx, ...Px] = px.split("\n"), Zx = Ex.total > 1 && !Ex.done && !Ex.away;
      return (0, vv.jsxs)("li", {
        className: or()("Baf2QuestStep", {
          Done: Ex.done,
          Current: Ex.current,
          JustFinished: Ex.justFinished,
          Away: Ex.away
        }),
        children: [!Ex.done && null !== Ex.item && (0, vv.jsx)(Mc, {
          item: Ex.item
        }), (Ex.done || null === Ex.item) && (0, vv.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: Ex.done ? "\u2713" : "\u25cb"
        }), (0, vv.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, vv.jsx)("strong", {
            children: hx
          }), Px.length > 0 && (0, vv.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Px.join(" ")
          }), !Ex.done && Ex.madeFor.length > 0 && (0, vv.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Kx("buildAFactory2Game:questRowFor", {
              items: Ex.madeFor.map((xx => yc(Kx, Hx.itemNames[xx], xx))).join(" \u2192 ")
            })
          }), Zx && (0, vv.jsx)(Jc, {
            label: hx,
            percent: Math.round(100 * Ex.amount / Ex.total),
            progress: `${Ex.amount.toLocaleString("en-US")}/${Ex.total.toLocaleString("en-US")}`
          }), !Ex.done && !Ex.away && Ex.chips && Ex.chips.length > 0 && (0, vv.jsx)(ec, {
            chips: Ex.chips
          }), rx]
        })]
      })
    }
    const Nc = "buildAFactory2Game:",
      Cc = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      sc = {
        on: `${Nc}tutorialButtonOn`,
        hud: `${Nc}tutorialButtonHud`,
        off: `${Nc}tutorialButtonOff`
      },
      xT = {
        on: `${Nc}tutorialPickedOn`,
        hud: `${Nc}tutorialPickedHud`,
        off: `${Nc}tutorialPickedOff`
      };
    class ET {
      constructor(xx, Ex, Hx) {
        this.requests = xx, this.quests = Ex, this.toasts = Hx
      }
      next() {
        const xx = function(xx) {
            return wx[(wx.indexOf(xx) + 1) % wx.length]
          }(this.quests.get().tutorial),
          Ex = this.quests.setTutorial(xx);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: xx,
          baf2TutorialSeq: Ex
        }), this.toasts.show({
          baf2ToastText: [(0, Jx.Hd)({
            translationKey: xT[xx]
          }, Jx.A.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function HT(xx, Ex) {
      let [Hx, Kx] = Ex;
      return xx(`${Ic}${Hx}`, Uc(Kx))
    }

    function KT(xx) {
      let [Ex, Hx] = xx;
      return Ex + JSON.stringify(Hx)
    }

    function rT(xx) {
      let {
        goal: Ex,
        t: Hx
      } = xx;
      return Ex ? (0, vv.jsx)("span", {
        className: "Baf2BookGoal",
        children: Hx(`${Ic}${Ex}`)
      }) : null
    }

    function vT(xx) {
      let {
        view: Ex,
        t: Hx
      } = xx;
      if (!Ex.name) return null;
      const Kx = nr(Ex.rows);
      return (0, vv.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, vv.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: Hx(`${Ic}currentQuest`)
        }), (0, vv.jsx)("strong", {
          className: "Baf2BookTitle",
          children: HT(Hx, Ex.name)
        }), (0, vv.jsx)(rT, {
          goal: Ex.goal,
          t: Hx
        }), Kx.length > 1 && (0, vv.jsx)(Oc, {
          rows: Kx,
          t: Hx
        }), (0, vv.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: Ex.rows.map((xx => (0, vv.jsx)(Wc, {
            row: xx,
            view: Ex,
            t: Hx
          }, xx.id)))
        }), Ex.reward && (0, vv.jsxs)("span", {
          className: "Baf2BookReward",
          children: [Hx(`${Ic}questReward`), (0, vv.jsx)(Mc, {
            item: Ex.reward
          }), yc(Hx, Ex.itemNames[Ex.reward], Ex.reward)]
        })]
      })
    }

    function BT(xx) {
      let {
        quest: Ex,
        upcoming: Hx,
        t: Kx
      } = xx;
      return (0, vv.jsxs)("li", {
        className: or()("Baf2BookQuest", {
          Done: Ex[3],
          Upcoming: Hx
        }),
        children: [(0, vv.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: Ex[3] ? "\u2713" : "\u25cb"
        }), (0, vv.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, vv.jsx)("strong", {
            className: "Baf2BookTitle",
            children: HT(Kx, Ex)
          }), (0, vv.jsx)(rT, {
            goal: Ex[2],
            t: Kx
          })]
        })]
      })
    }

    function oT(xx) {
      let {
        done: Ex,
        total: Hx,
        t: Kx
      } = xx;
      const rx = Hx > 0 ? Math.round(100 * Ex / Hx) : 0,
        vx = Kx(`${Ic}questBookChapterProgress`, {
          done: String(Ex),
          total: String(Hx)
        });
      return (0, vv.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, vv.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": vx,
          "aria-valuemin": 0,
          "aria-valuemax": Hx,
          "aria-valuenow": Ex,
          children: (0, vv.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${rx}%`
            }
          })
        }), (0, vv.jsx)("span", {
          className: "Baf2BookProgressText",
          children: vx
        })]
      })
    }

    function fT(xx) {
      let {
        view: Ex,
        tier: Hx,
        quests: Kx,
        t: rx
      } = xx;
      const vx = Hx === Ex.tier,
        Bx = (null !== Kx && void 0 !== Kx ? Kx : []).filter((xx => !xx[4])),
        ox = (null !== Kx && void 0 !== Kx ? Kx : []).filter((xx => xx[4])),
        fx = Bx.filter((xx => xx[3])).length,
        cx = vx && Ex.name ? KT(Ex.name) : null,
        Tx = Bx.findIndex((xx => !xx[3] && KT(xx) === cx));
      return (0, vv.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, vv.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, vv.jsx)("h3", {
            children: mc(rx, Hx)
          }), Bx.length > 0 && (0, vv.jsx)(oT, {
            done: fx,
            total: Bx.length,
            t: rx
          }), vx && Ex.core && (0, vv.jsx)(Lc, {
            core: Ex.core,
            t: rx
          })]
        }), (0, vv.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === Kx && vx && (0, vv.jsx)(vT, {
            view: Ex,
            t: rx
          }), Bx.map(((xx, Hx) => Hx === Tx ? (0, vv.jsx)(vT, {
            view: Ex,
            t: rx
          }, KT(xx)) : (0, vv.jsx)(BT, {
            quest: xx,
            upcoming: !xx[3],
            t: rx
          }, KT(xx))))]
        }), vx && Ex.side && (0, vv.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, vv.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: rx(`${Ic}questSide`)
          }), (0, vv.jsx)("strong", {
            className: "Baf2BookTitle",
            children: HT(rx, Ex.side.name)
          }), (0, vv.jsx)(rT, {
            goal: Ex.side.goal,
            t: rx
          }), (0, vv.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, vv.jsx)(Wc, {
              row: Ex.side.row,
              view: Ex,
              t: rx
            })
          })]
        }), ox.length > 0 && (0, vv.jsxs)(vv.Fragment, {
          children: [(0, vv.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: rx(`${Ic}questBookSidesDone`)
          }), (0, vv.jsx)("ol", {
            className: "Baf2BookQuests",
            children: ox.map((xx => (0, vv.jsx)(BT, {
              quest: xx,
              upcoming: !1,
              t: rx
            }, KT(xx))))
          })]
        })]
      })
    }

    function cT(xx) {
      var Ex, Hx, vx;
      let {
        store: Bx,
        tutorial: ox,
        close: fx
      } = xx;
      const {
        t: cx
      } = (0, pr.J)(), px = (0, Xc.j)(ur, Bx.get()), hx = null !== (Ex = px.tier) && void 0 !== Ex ? Ex : 1, [Px, Zx] = (0, Kx.useState)(null), Sx = (null === Px || void 0 === Px ? void 0 : Px.at) === hx ? Px.tier : hx, dx = (0, Kx.useRef)(null), Gx = null !== px.chapters;
      (0, Kx.useEffect)((() => {
        var xx;
        dx.current && (dx.current.scrollTop = 0);
        const Ex = null === (xx = dx.current) || void 0 === xx ? void 0 : xx.querySelector(".Baf2BookQuest.Current");
        if (dx.current && Ex) {
          const xx = Ex.getBoundingClientRect().bottom - dx.current.getBoundingClientRect().bottom;
          xx > 0 && (dx.current.scrollTop += Math.min(xx, Ex.getBoundingClientRect().top - dx.current.getBoundingClientRect().top))
        }
      }), [Sx, Gx]);
      const ux = null === (Hx = px.chapters) || void 0 === Hx ? void 0 : Hx.find((xx => {
        let [Ex] = xx;
        return Ex === Sx
      }));
      return (0, vv.jsx)(EB.b, {
        close: fx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vv.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: lc,
          children: [(0, vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vv.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: cx(`${Ic}questBookTitle`)
            }), (0, vv.jsx)(HB.m, {
              className: "Baf2BookTutorialButton",
              disabled: !px.tutorialKnown,
              ariaLabel: cx(sc[px.tutorial]),
              title: cx(sc[px.tutorial]),
              onClick: () => {
                ox.next()
              },
              children: (0, vv.jsx)(hr.c, {
                name: Cc[px.tutorial]
              })
            }), (0, vv.jsx)(HB.k, {
              onClick: fx
            })]
          }), (0, vv.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": cx(`${Ic}questBookChapters`),
            "data-pad-initial-area": !0,
            children: rx.slice(0, Tx()).map(((xx, Ex) => {
              const Hx = Ex + 1,
                {
                  kind: Kx,
                  short: rx
                } = Yx(Hx),
                vx = jx(Hx, hx),
                Bx = vx ? cx(`${Ic}coreAtomicHidden`) : mc(cx, Hx);
              return (0, vv.jsx)("li", {
                children: (0, vv.jsx)("button", {
                  type: "button",
                  className: or()({
                    Stage: "tier" !== Kx,
                    Atomic: "atomic" === Kx,
                    Current: Hx === hx,
                    Selected: Hx === Sx
                  }),
                  disabled: Hx > hx,
                  "aria-pressed": Hx === Sx,
                  "aria-label": Bx,
                  title: vx ? void 0 : Bx,
                  onClick: () => {
                    Zx({
                      tier: Hx,
                      at: hx
                    })
                  },
                  children: vx ? "?" : rx
                })
              }, xx.nameKey)
            }))
          }), (0, vv.jsxs)("div", {
            ref: dx,
            className: "Baf2BookBody",
            children: [br(px) && Sx === hx && (0, vv.jsx)("p", {
              className: "Baf2BookEmpty",
              children: cx(`${Ic}questBookAllDone`)
            }), (0, vv.jsx)(fT, {
              view: px,
              tier: Sx,
              quests: null !== (vx = null === ux || void 0 === ux ? void 0 : ux[1]) && void 0 !== vx ? vx : null,
              t: cx
            })]
          })]
        })
      })
    }
    const TT = "buildAFactory2Game:";

    function pT(xx) {
      let {
        tiers: Ex,
        from: Hx,
        tier: Kx,
        shown: rx,
        PP: vx
      } = xx;
      const {
        t: Bx
      } = (0, pr.J)(), ox = Ex.map(((xx, Ex) => {
        const ox = Hx + Ex,
          {
            kind: fx,
            short: cx
          } = Yx(ox),
          Tx = jx(ox, Kx);
        return (0, vv.jsx)("li", {
          children: (0, vv.jsx)("button", {
            type: "button",
            className: or()({
              Stage: "tier" !== fx,
              Silhouette: Tx,
              Reached: ox <= Kx,
              Current: ox === Kx,
              Next: ox === Kx + 1,
              Selected: ox === rx
            }),
            disabled: Tx,
            "aria-pressed": ox === rx,
            "aria-label": Tx ? Bx(`${TT}coreAtomicHidden`) : void 0,
            title: Tx ? void 0 : Bx(`${TT}${xx.nameKey}`),
            onClick: () => {
              vx(ox)
            },
            children: Tx ? "?" : cx
          })
        }, xx.nameKey)
      }));
      return (0, vv.jsx)(vv.Fragment, {
        children: ox
      })
    }

    function hT(xx) {
      let {
        id: Ex,
        label: Hx,
        tiers: Kx,
        from: rx,
        ...vx
      } = xx;
      return (0, vv.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, vv.jsx)("span", {
          id: Ex,
          className: "Baf2CoreLadderLabel",
          children: Hx
        }), (0, vv.jsx)("ol", {
          "aria-labelledby": Ex,
          children: (0, vv.jsx)(pT, {
            ...vx,
            tiers: Kx,
            from: rx
          })
        })]
      })
    }

    function PT(xx) {
      const {
        t: Ex
      } = (0, pr.J)(), Hx = rx.findIndex((xx => void 0 !== xx.stage)), Kx = rx.findIndex((xx => void 0 !== xx.reactorTier)), vx = Hx < 0 ? rx : rx.slice(0, Hx), Bx = Hx < 0 ? [] : rx.slice(Hx, Kx < 0 ? void 0 : Kx), fx = Kx < 0 || !ox() ? [] : rx.slice(Kx);
      return (0, vv.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, vv.jsx)(hT, {
          ...xx,
          id: "baf2CoreTiersLabel",
          label: Ex(`${TT}coreTiersLabel`),
          tiers: vx,
          from: 1
        }), Bx.length > 0 && (0, vv.jsx)(hT, {
          ...xx,
          id: "baf2CoreStagesLabel",
          label: Ex(`${TT}coreStagesLabel`),
          tiers: Bx,
          from: Hx + 1
        }), fx.length > 0 && (0, vv.jsx)(hT, {
          ...xx,
          id: "baf2CoreAtomicLabel",
          label: Ex(`${TT}coreAtomicLabel`),
          tiers: fx,
          from: Kx + 1
        })]
      })
    }
    const ZT = "buildAFactory2Game:";

    function jT(xx) {
      let {
        item: Ex,
        itemNames: Hx,
        children: Kx
      } = xx;
      return (0, vv.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, vv.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, vv.jsx)(Pr.e, {
            itemName: Ex,
            amount: 0
          })
        }), (0, vv.jsx)(Zr.c, {
          text: Hx[Ex]
        }), Kx]
      })
    }

    function YT(xx) {
      const Ex = new Map;
      for (const {
          block: Kx
        }
        of xx.newDeposits) {
        var Hx;
        Ex.set(Kx, (null !== (Hx = Ex.get(Kx)) && void 0 !== Hx ? Hx : 0) + 1)
      }
      return [...Ex]
    }

    function ST(xx) {
      let {
        value: Ex,
        label: Hx,
        more: Kx
      } = xx;
      return (0, vv.jsxs)("li", {
        children: [(0, vv.jsx)("strong", {
          children: Ex
        }), (0, vv.jsx)("span", {
          children: Hx
        }), Kx > 0 && (0, vv.jsxs)("em", {
          children: ["+", Kx]
        })]
      })
    }

    function dT(xx) {
      let {
        items: Ex,
        itemNames: Hx
      } = xx;
      const {
        t: rx
      } = (0, pr.J)(), [vx, Bx] = (0, Kx.useState)(null), ox = null !== vx && Ex.includes(vx) ? vx : null;
      return (0, vv.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, vv.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: rx(`${ZT}coreRewardUnlocks`)
        }), (0, vv.jsx)("ul", {
          children: Ex.map((xx => (0, vv.jsx)("li", {
            children: (0, vv.jsx)("button", {
              type: "button",
              className: or()("Baf2PanelIcon", {
                Picked: xx === ox
              }),
              title: (0, Ur.e)(rx, xx),
              "aria-label": (0, Ur.e)(rx, xx),
              "aria-pressed": xx === ox,
              onClick: () => {
                Bx(xx === ox ? null : xx)
              },
              children: (0, vv.jsx)(Pr.e, {
                itemName: xx,
                amount: 0
              })
            })
          }, xx)))
        }), (0, vv.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== ox && (0, vv.jsxs)(vv.Fragment, {
            children: [(0, vv.jsx)(Zr.c, {
              text: Hx[ox]
            }), " \xb7 ", (0, vv.jsx)(Zr.c, {
              text: Hx[Qx(ox)]
            })]
          }), null === ox && rx(`${ZT}coreRecipeTap`)]
        })]
      })
    }

    function GT(xx) {
      var Ex, Hx;
      let {
        def: Kx,
        tier: rx,
        itemNames: vx
      } = xx;
      const {
        t: Bx
      } = (0, pr.J)(), ox = rx > 1 ? Sx(rx - 1) : void 0, fx = Math.round(2 * Kx.islandRadius), cx = ox ? Math.round(2 * ox.islandRadius) : fx, Tx = rx >= 3 ? pK(rx) : null;
      return (0, vv.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, vv.jsxs)("ul", {
          className: or()("Baf2CoreStats", {
            Four: null !== Tx
          }),
          children: [(0, vv.jsx)(ST, {
            value: `${fx}\xd7${fx}`,
            label: Bx(`${ZT}coreStatIsland`),
            more: fx - cx
          }), (0, vv.jsx)(ST, {
            value: String(Kx.machineAllowance),
            label: Bx(`${ZT}coreStatMachines`),
            more: Kx.machineAllowance - (null !== (Ex = null === ox || void 0 === ox ? void 0 : ox.machineAllowance) && void 0 !== Ex ? Ex : Kx.machineAllowance)
          }), (0, vv.jsx)(ST, {
            value: String(Kx.beltAllowance),
            label: Bx(`${ZT}coreStatBelts`),
            more: Kx.beltAllowance - (null !== (Hx = null === ox || void 0 === ox ? void 0 : ox.beltAllowance) && void 0 !== Hx ? Hx : Kx.beltAllowance)
          }), null !== Tx && (0, vv.jsx)(ST, {
            value: String(Tx),
            label: Bx(`${ZT}coreStatStorage`),
            more: Tx - (ox ? pK(rx - 1) : Tx)
          })]
        }), Kx.reward && (0, vv.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, vv.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Bx(`${ZT}coreRewardItem`)
          }), (0, vv.jsx)(jT, {
            item: Kx.reward,
            itemNames: vx
          })]
        }), Kx.newDeposits.length > 0 && (0, vv.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, vv.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Bx(Kx.newDeposits.length > 1 ? `${ZT}coreRewardDeposits` : `${ZT}coreRewardDeposit`)
          }), YT(Kx).map((xx => {
            let [Ex, Hx] = xx;
            return (0, vv.jsx)(jT, {
              item: Ex,
              itemNames: vx,
              children: Hx > 1 && ` \xd7${Hx}`
            }, Ex)
          }))]
        }), Kx.unlocks.length > 0 && (0, vv.jsx)(dT, {
          items: Kx.unlocks,
          itemNames: vx
        }), (0, vv.jsx)(uT, {
          tier: rx
        })]
      })
    }

    function uT(xx) {
      let {
        tier: Ex
      } = xx;
      const {
        t: Hx
      } = (0, pr.J)(), Kx = xr[Ex];
      if (!Kx) return null;
      const rx = sK(Ex, 0, 0).barrierMax !== sK(Ex - 1, 0, 0).barrierMax;
      return (0, vv.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, vv.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, vv.jsx)(Pr.e, {
            itemName: rx ? OK.Chestplate : LK,
            amount: 0
          })
        }), Hx(`${ZT}gearPerkLine`, {
          perk: Hx(`${ZT}${Kx}`)
        })]
      })
    }

    function aT(xx, Ex) {
      return null === xx ? Ex : xx.value
    }

    function RT(xx, Ex, Hx, Kx) {
      return null === xx || Hx - xx.atMs >= Kx ? null : Object.is(xx.value, Ex) ? xx.armed ? null : xx : xx.armed ? xx : {
        ...xx,
        armed: !0
      }
    }

    function tT(xx, Ex) {
      const Hx = Ex.filter((Ex => {
        var Hx;
        return !1 !== (null === (Hx = xx.get(Ex)) || void 0 === Hx ? void 0 : Hx.value)
      }));
      for (const [Kx, rx] of xx) rx.value && !Ex.includes(Kx) && Hx.push(Kx);
      return Hx
    }

    function AT(xx, Ex) {
      const [Hx, rx] = (0, Kx.useState)((() => new Map)), vx = () => {
        rx((Ex => function(xx, Ex, Hx, Kx) {
          var rx;
          let vx = null;
          for (const [Bx, ox] of xx) {
            const rx = RT(ox, Ex(Bx), Hx, Kx);
            rx !== ox && (vx ??= new Map(xx), null === rx ? vx.delete(Bx) : vx.set(Bx, rx))
          }
          return null !== (rx = vx) && void 0 !== rx ? rx : xx
        }(Ex, xx, Date.now(), Gr.c)))
      };
      (0, Kx.useEffect)((() => {
        vx()
      }), [Ex]), (0, Kx.useEffect)((() => {
        if (0 === Hx.size) return;
        const xx = Math.min(...[...Hx.values()].map((xx => xx.atMs))),
          Ex = setTimeout(vx, Math.max(0, xx + Gr.c - Date.now()) + 1);
        return () => {
          clearTimeout(Ex)
        }
      }), [Hx, Ex]);
      return [Hx, (Ex, Hx) => {
        rx((Kx => {
          const rx = new Map(Kx);
          return rx.set(Ex, function(xx, Ex, Hx) {
            return {
              value: xx,
              atMs: Hx,
              armed: !Object.is(xx, Ex)
            }
          }(Hx, xx(Ex), Date.now())), rx
        }))
      }]
    }
    const bT = "buildAFactory2Game:";

    function QT(xx) {
      let {
        message: Ex,
        itemNames: Hx
      } = xx;
      const rx = ZB(),
        {
          t: vx
        } = (0, pr.J)(),
        [Bx, ox] = (0, Kx.useState)(!1),
        [fx, cx] = function(xx) {
          const [Ex, Hx] = AT((Ex => xx.includes(Ex)), xx);
          return [tT(Ex, xx), Hx]
        }(Ex.baf2CoreBankPaused),
        Tx = new Set(fx),
        px = [...Ex.baf2CoreBanked];
      for (const Kx of Tx) px.some((xx => {
        let [Ex] = xx;
        return Ex === Kx
      })) || px.push([Kx, 0]);
      return 0 === px.length ? null : (0, vv.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, vv.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Bx,
          onClick: () => {
            ox(!Bx)
          },
          children: [(0, vv.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: vx(`${bT}coreBankedLater`)
          }), (0, vv.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: px.map((xx => {
              let [Ex, Hx] = xx;
              const Kx = Tx.has(Ex);
              return (0, vv.jsxs)("span", {
                className: or()({
                  Paused: Kx
                }),
                title: Kx ? vx(`${bT}coreBankPausedTag`) : void 0,
                children: [(0, vv.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, vv.jsx)(Pr.e, {
                    itemName: Ex,
                    amount: 0
                  })
                }), Hx, Kx && (0, vv.jsx)(hr.c, {
                  name: "pause"
                })]
              }, Ex)
            }))
          }), (0, vv.jsx)(hr.c, {
            name: Bx ? "angle-up" : "angle-down"
          })]
        }), Bx && (0, vv.jsxs)(vv.Fragment, {
          children: [(0, vv.jsx)("ul", {
            children: px.map((xx => {
              let [Ex, Kx] = xx;
              const Bx = Tx.has(Ex);
              return (0, vv.jsxs)("li", {
                children: [(0, vv.jsxs)(jT, {
                  item: Ex,
                  itemNames: Hx,
                  children: [(0, vv.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: Kx
                  }), Bx && (0, vv.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: vx(`${bT}coreBankPausedTag`)
                  })]
                }), (0, vv.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, vv.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === Kx,
                    onClick: () => {
                      rx.send(Gx, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: Ex,
                        baf2CoreAmount: Kx
                      })
                    },
                    children: vx(`${bT}coreTake`)
                  }), (0, vv.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      rx.send(Gx, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: Ex
                      }), cx(Ex, !Bx)
                    },
                    children: vx(Bx ? `${bT}coreBankResume` : `${bT}coreBankStop`)
                  })]
                })]
              }, Ex)
            }))
          }), (0, vv.jsx)("p", {
            className: "Baf2CoreHint",
            children: vx(`${bT}coreBankNote`)
          })]
        })]
      })
    }
    const nT = "buildAFactory2Game:";

    function wT(xx) {
      const Ex = Math.max(0, Math.floor(xx));
      return `${Math.floor(Ex/60)}:${String(Ex%60).padStart(2,"0")}`
    }

    function DT(xx) {
      let {
        item: Ex
      } = xx;
      return (0, vv.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, vv.jsx)(Pr.e, {
          itemName: Ex,
          amount: 0
        })
      })
    }

    function FT() {
      return (0, vv.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, vv.jsx)(hr.c, {
          name: "bolt"
        })
      })
    }

    function XT(xx) {
      let {
        charge: Ex,
        hint: Hx,
        itemNames: Kx
      } = xx;
      const rx = ZB(),
        {
          t: vx
        } = (0, pr.J)(),
        [Bx, ox, fx, cx, Tx, px, hx] = Ex,
        [Px, Zx] = function(xx) {
          var Ex;
          const [Hx, Kx] = AT((() => xx), xx);
          return [aT(null !== (Ex = Hx.get("")) && void 0 !== Ex ? Ex : null, xx), xx => {
            Kx("", xx)
          }]
        }(hx),
        jx = Px === hx ? px : !Px,
        Yx = cx >= Tx,
        Sx = Bx.find((xx => {
          let [, Ex, Hx] = xx;
          return Hx < .9 * Ex
        }));
      let dx = `${nT}coreChargeWaiting`,
        ux = {};
      return Yx ? dx = `${nT}coreChargeDone` : Px ? dx = `${nT}coreChargeStopped` : jx && Hx ? (dx = `${nT}${Hx[0]}`, ux = {
        item: (0, Ur.e)(vx, Hx[1])
      }) : jx && Sx ? (dx = `${nT}coreChargeShort`, ux = {
        item: (0, Ur.e)(vx, Sx[0])
      }) : jx && ox > 0 && !fx ? dx = `${nT}coreChargePower` : jx && (dx = `${nT}coreChargeRunning`), (0, vv.jsxs)("div", {
        className: or()("Baf2CoreCharge", {
          Waiting: !jx && !Yx,
          Done: Yx
        }),
        children: [(0, vv.jsxs)("h4", {
          children: [vx(`${nT}coreChargeTitle`), (0, vv.jsx)("span", {
            children: vx(`${nT}coreChargeProgress`, {
              done: wT(cx),
              need: wT(Tx)
            })
          })]
        }), (0, vv.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, vv.jsx)("div", {
            style: {
              width: 100 * Math.min(cx, Tx) / Tx + "%"
            }
          })
        }), (0, vv.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Bx.map((xx => {
            var Ex;
            let [Hx, rx, Bx] = xx;
            const ox = Bx >= .9 * rx;
            return (0, vv.jsxs)("li", {
              className: or()({
                Done: ox,
                Short: jx && !ox
              }),
              children: [(0, vv.jsx)(DT, {
                item: Hx
              }), (0, vv.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, vv.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, vv.jsx)(Zr.c, {
                    text: null !== (Ex = Kx[Hx]) && void 0 !== Ex ? Ex : Hx
                  }), (0, vv.jsx)("span", {
                    children: vx(`${nT}coreChargeItem`, {
                      now: String(Bx),
                      need: String(rx)
                    })
                  })]
                }), (0, vv.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, vv.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Bx/rx)}%`
                    }
                  })
                })]
              })]
            }, Hx)
          })), ox > 0 && (0, vv.jsxs)("li", {
            className: or()("Baf2CoreChargePower", {
              Short: jx && !fx
            }),
            children: [(0, vv.jsx)(FT, {}), (0, vv.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, vv.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, vv.jsx)("span", {
                  children: vx(`${nT}coreChargePowerRow`, {
                    power: rE(ox)
                  })
                })
              })
            })]
          })]
        }), (0, vv.jsx)("p", {
          className: "Baf2CoreHint",
          children: vx(dx, ux)
        }), !Yx && (jx || Px) && (0, vv.jsx)("button", {
          type: "button",
          className: or()("Baf2CoreChargeToggle", {
            Stopped: Px
          }),
          onClick: () => {
            rx.send(Gx, {
              baf2CoreAction: "chargePause"
            }), Zx(!Px)
          },
          children: vx(Px ? `${nT}coreChargeRestart` : `${nT}coreChargeStop`)
        })]
      })
    }

    function qT(xx) {
      let {
        charge: Ex,
        reached: Hx,
        itemNames: Kx
      } = xx;
      const {
        t: rx
      } = (0, pr.J)();
      return (0, vv.jsxs)("div", {
        className: or()("Baf2CoreCharge", {
          Done: Hx
        }),
        children: [(0, vv.jsxs)("h4", {
          children: [rx(`${nT}coreChargeTitle`), (0, vv.jsx)("span", {
            children: rx(`${nT}coreChargeSpecTime`, {
              time: wT(Ex.seconds)
            })
          })]
        }), (0, vv.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Ex.items.map((xx => {
            var Ex;
            let {
              item: vx,
              amount: Bx
            } = xx;
            return (0, vv.jsxs)("li", {
              className: or()({
                Done: Hx
              }),
              children: [(0, vv.jsx)(DT, {
                item: vx
              }), (0, vv.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, vv.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, vv.jsx)(Zr.c, {
                    text: null !== (Ex = Kx[vx]) && void 0 !== Ex ? Ex : vx
                  }), (0, vv.jsx)("span", {
                    children: rx(`${nT}coreChargeSpecItem`, {
                      need: String(Bx)
                    })
                  })]
                })
              })]
            }, vx)
          })), Ex.powerPerS > 0 && (0, vv.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, vv.jsx)(FT, {}), (0, vv.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, vv.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, vv.jsx)("span", {
                  children: rx(`${nT}coreChargePowerRow`, {
                    power: rE(Ex.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const gT = "buildAFactory2Game:";

    function VT(xx) {
      let {
        def: Ex,
        reached: Hx,
        banked: Kx,
        itemNames: rx
      } = xx;
      const {
        t: vx
      } = (0, pr.J)();
      return (0, vv.jsx)("ul", {
        className: "Baf2CoreCost",
        children: Ex.cost.map((xx => {
          let {
            item: Ex,
            amount: Bx
          } = xx;
          const ox = Hx ? 0 : Kx(Ex);
          return (0, vv.jsx)("li", {
            children: (0, vv.jsx)(jT, {
              item: Ex,
              itemNames: rx,
              children: (0, vv.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: ox > 0 ? vx(`${gT}coreBankedFor`, {
                  amount: String(ox),
                  total: String(Bx)
                }) : `\xd7${Bx}`
              })
            })
          }, Ex)
        }))
      })
    }

    function IT(xx, Ex) {
      if (Ex >= Tx()) return xx(`${gT}coreMaxTier`);
      const Hx = cx[Ex + 1];
      return Hx && !Hx.startsWith("upgradeCore") ? xx(`${gT}coreGateQuest`, {
        quest: xx(`${gT}quest_${Hx}`)
      }) : xx(`${gT}coreGateClosed`)
    }

    function lT() {
      const {
        t: xx
      } = (0, pr.J)(), Ex = ZB(), Hx = (0, Kx.useRef)(null), rx = (0, Kx.useRef)(Date.now());
      return Rc(!0, Hx), (0, vv.jsx)("div", {
        ref: Hx,
        className: "Baf2CoreGrow",
        children: (0, vv.jsx)(HB.m, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - rx.current >= 600 && Ex.send(Gx, {
              baf2CoreAction: "submit"
            })
          },
          children: xx(`${gT}coreGrow`)
        })
      })
    }

    function yT(xx) {
      let {
        message: Ex,
        itemNames: Hx,
        next: Kx
      } = xx;
      const rx = ZB(),
        {
          t: vx
        } = (0, pr.J)(),
        Bx = Ex.baf2CoreTier,
        ox = Ex.baf2CoreReady,
        fx = Ex.baf2CoreNeeds.filter((xx => {
          let [, Ex, Hx, Kx] = xx;
          return Kx > 0 && Ex < Hx
        })),
        cx = Ex.baf2CoreNeeds.every((xx => {
          let [, Ex, Hx] = xx;
          return Ex >= Hx
        })),
        Tx = Ex.baf2CoreKeep;
      return (0, vv.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, vv.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [ox && (0, vv.jsx)(lT, {}), (0, vv.jsx)("h3", {
            children: vx(`${gT}coreBring`)
          }), (0, vv.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: Ex.baf2CoreNeeds.map((xx => {
              let [Ex, Kx, Bx, ox] = xx;
              return (0, vv.jsxs)("li", {
                className: or()({
                  Done: Kx >= Bx
                }),
                children: [(0, vv.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, vv.jsx)(Pr.e, {
                    itemName: Ex,
                    amount: 0
                  })
                }), (0, vv.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, vv.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, vv.jsx)(Zr.c, {
                      text: Hx[Ex]
                    }), (0, vv.jsxs)("span", {
                      children: [Kx, "/", Bx]
                    })]
                  }), (0, vv.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, vv.jsx)("div", {
                      style: {
                        width: 100 * Kx / Bx + "%"
                      }
                    }), ox > 0 && (0, vv.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * ox / Bx + "%"
                      }
                    })]
                  })]
                }), ox > 0 && Kx < Bx && (0, vv.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    rx.send(Gx, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: Ex
                    })
                  },
                  children: vx(`${gT}coreDeposit`, {
                    amount: String(ox)
                  })
                })]
              }, Ex)
            }))
          }), Ex.baf2CoreCharge && (0, vv.jsx)(XT, {
            charge: Ex.baf2CoreCharge,
            hint: Ex.baf2CoreChargeHint,
            itemNames: Hx
          }), !ox && fx.length > 1 && (0, vv.jsx)(HB.m, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              rx.send(Gx, {
                baf2CoreAction: "submit"
              })
            },
            children: vx(`${gT}coreHandOver`)
          }), !ox && void 0 !== Tx && (0, vv.jsx)("p", {
            className: "Baf2CoreHint",
            children: vx(`${gT}coreKeepRest`, {
              item: (0, Ur.e)(vx, Tx)
            })
          }), !ox && !cx && 0 === fx.length && void 0 === Tx && (0, vv.jsx)("p", {
            className: "Baf2CoreHint",
            children: vx(`${gT}coreNothingHeld`)
          }), (0, vv.jsx)(QT, {
            message: Ex,
            itemNames: Hx
          })]
        }), (0, vv.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, vv.jsx)("h3", {
            children: vx(`${gT}coreRewards`)
          }), (0, vv.jsx)(GT, {
            def: Kx,
            tier: Bx + 1,
            itemNames: Hx
          })]
        })]
      })
    }

    function UT(xx) {
      let {
        message: Ex,
        itemNames: Hx,
        shown: Kx
      } = xx;
      const {
        t: rx
      } = (0, pr.J)(), vx = Ex.baf2CoreTier, Bx = Sx(Kx), ox = Kx <= vx, fx = new Map(Ex.baf2CoreBanked), cx = !dx(vx, ux(Ex)) && Kx === vx;
      return (0, vv.jsxs)("div", {
        className: or()("Baf2CoreBody", {
          Locked: !ox
        }),
        children: [(0, vv.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, vv.jsx)("h3", {
            children: rx(ox ? `${gT}coreItTook` : `${gT}coreItNeeds`)
          }), 0 === Bx.cost.length && (0, vv.jsx)("p", {
            className: "Baf2CoreHint",
            children: rx(`${gT}coreTierStart`)
          }), Bx.cost.length > 0 && (0, vv.jsx)(VT, {
            def: Bx,
            reached: ox,
            banked: xx => {
              var Ex;
              return function(xx, Ex, Hx, Kx) {
                let rx = xx;
                for (let Bx = Ex + 2; Bx <= Hx; Bx++) {
                  var vx;
                  const xx = Sx(Bx).cost.find((xx => xx.item === Kx)),
                    Ex = Math.min(rx, null !== (vx = null === xx || void 0 === xx ? void 0 : xx.amount) && void 0 !== vx ? vx : 0);
                  if (Bx === Hx) return Ex;
                  rx -= Ex
                }
                return 0
              }(null !== (Ex = fx.get(xx)) && void 0 !== Ex ? Ex : 0, vx, Kx, xx)
            },
            itemNames: Hx
          }), Bx.charge && (0, vv.jsx)(qT, {
            charge: Bx.charge,
            reached: ox,
            itemNames: Hx
          }), cx && (0, vv.jsxs)(vv.Fragment, {
            children: [(0, vv.jsx)("p", {
              className: "Baf2CoreHint",
              children: IT(rx, vx)
            }), (0, vv.jsx)(QT, {
              message: Ex,
              itemNames: Hx
            })]
          })]
        }), (0, vv.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, vv.jsx)("h3", {
            children: rx(ox ? `${gT}coreGave` : `${gT}coreLockedRewards`)
          }), (0, vv.jsx)(GT, {
            def: Bx,
            tier: Kx,
            itemNames: Hx
          })]
        })]
      })
    }

    function kT(xx, Ex) {
      const {
        key: Hx,
        params: Kx
      } = Px(Ex - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return xx(`${gT}${Hx}`, Kx)
    }
    const MT = "buildAFactory2Game:",
      JT = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      eT = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function mT(xx) {
      let {
        view: Ex,
        close: Hx,
        askIslands: rx
      } = xx;
      const {
        t: vx
      } = (0, pr.J)(), [Bx, ox] = (0, Kx.useState)(!1);
      (0, Kx.useEffect)((() => {
        if (!Bx) return;
        const xx = window.setTimeout((() => {
          ox(!1)
        }), Gr.c);
        return () => {
          window.clearTimeout(xx)
        }
      }), [Bx]);
      const {
        message: fx,
        itemNames: cx
      } = Ex, Tx = fx.baf2CoreTier, px = Sx(Tx), hx = dx(Tx, ux(fx)), [jx, Yx] = fx.baf2CoreMachines, [Gx, ax] = fx.baf2CoreBelts, Rx = fx.baf2CoreStorage, tx = fx.baf2CoreReady, [Ax, bx] = (0, Kx.useState)(null), Qx = (null === Ax || void 0 === Ax ? void 0 : Ax.at) === Tx && Ax.ready === tx ? Ax.tier : hx ? Tx + 1 : Tx;
      let nx = "coreTierLocked";
      Qx <= Tx ? nx = "coreTierReached" : Qx === Tx + 1 && (nx = "coreTierNext");
      const wx = vx(`${MT}${Sx(Qx).nameKey}`),
        Dx = Qx === Tx + 1 ? hx : null,
        Fx = Px(Qx, {
          tier: nx,
          stage: JT[nx],
          atomic: eT[nx]
        }),
        Xx = vx(`${MT}${Fx.key}`, {
          ...Fx.params,
          name: wx
        }),
        qx = Px(Tx, Zx),
        gx = vx(`${MT}${qx.key}`, {
          ...qx.params,
          name: vx(`${MT}${px.nameKey}`)
        });
      return (0, vv.jsx)(EB.b, {
        close: Hx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, vv.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vv.jsxs)("div", {
              children: [(0, vv.jsx)("h2", {
                id: "baf2CoreTitle",
                children: vx(`${MT}coreTitle`)
              }), void 0 !== fx.baf2CoreIslandName && (0, vv.jsx)("p", {
                className: "Baf2CoreIsland",
                children: fx.baf2CoreIslandName
              }), (0, vv.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, vv.jsx)("span", {
                  children: gx
                }), (0, vv.jsx)("span", {
                  className: or()({
                    Full: jx >= Yx
                  }),
                  children: vx(`${MT}coreMachineCount`, {
                    amount: String(jx),
                    total: String(Yx)
                  })
                }), (0, vv.jsx)("span", {
                  className: or()({
                    Full: Gx >= ax
                  }),
                  children: vx(`${MT}coreBeltCount`, {
                    amount: String(Gx),
                    total: String(ax)
                  })
                }), void 0 !== Rx && (0, vv.jsx)("span", {
                  className: or()({
                    Full: Rx[0] >= Rx[1]
                  }),
                  children: vx(`${MT}coreStorageCount`, {
                    amount: String(Rx[0]),
                    total: String(Rx[1])
                  })
                })]
              })]
            }), (0, vv.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [fx.baf2CoreIslands && (0, vv.jsx)(HB.f, {
                className: "Baf2CoreIslandsButton",
                disabled: Bx,
                onClick: () => {
                  ox(!0), rx()
                },
                children: vx(`${MT}islandsOpenButton`)
              }), (0, vv.jsx)(HB.k, {
                onClick: Hx
              })]
            })]
          }), (0, vv.jsx)(PT, {
            tier: Tx,
            shown: Qx,
            PP: xx => {
              bx({
                tier: xx,
                at: Tx,
                ready: tx
              })
            }
          }), (0, vv.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Xx, Qx > Tx + 1 && (0, vv.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: kT(vx, Qx)
            })]
          }), 6 === Qx && Qx > Tx && (0, vv.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: vx(`${MT}coreStagesNote`)
          }), 11 === Qx && Qx > Tx && (0, vv.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: vx(`${MT}coreAtomicNote`)
          }), Dx && (0, vv.jsx)(yT, {
            message: fx,
            itemNames: cx,
            next: Dx
          }), !Dx && (0, vv.jsx)(UT, {
            message: fx,
            itemNames: cx,
            shown: Qx
          })]
        })
      })
    }
    const LT = {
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
    const OT = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: er,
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

    function WT(xx) {
      return xx.baf2DropCometOreOnly ? "dropCometOre" : xx.baf2DropCometIsotope ? "seed" === xx.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function iT(xx) {
      let {
        message: Ex,
        quests: Hx,
        close: rx,
        leave: vx
      } = xx;
      const Bx = ZB(),
        {
          t: ox
        } = (0, pr.J)(),
        fx = (0, Xc.j)(ur, Hx.get()),
        cx = function(xx) {
          var Ex;
          if (!Dx(xx.tutorial)) return null;
          const Hx = xx.rows.find((xx => xx.current)),
            Kx = Hx ? LT[Hx.key] : void 0;
          return null !== (Ex = null !== Kx && void 0 !== Kx ? Kx : xx.side ? LT[xx.side.row.key] : void 0) && void 0 !== Ex ? Ex : null
        }(fx),
        Tx = null === fx.tier || Or(fx.tier),
        px = Tx ? OT : OT.filter((xx => {
          let {
            item: Ex
          } = xx;
          return Ex !== er
        })),
        [hx, Px] = (0, Kx.useState)(null),
        Zx = null !== hx && void 0 !== hx ? hx : !Ex.baf2DropFoundSalvage && Tx,
        jx = Ex.baf2DropRuinDistance,
        Yx = Ex.baf2DropComet,
        Sx = Ex.baf2DropOldWorks,
        dx = Ex.baf2DropGrove,
        Gx = function(xx) {
          return 2 + Number(void 0 !== xx.baf2DropComet) + Number(!!xx.baf2DropOwedComet || void 0 !== xx.baf2DropOwedWaitMinutes) + Number(void 0 !== xx.baf2DropDigDistance) + Number(void 0 !== xx.baf2DropOldWorks) + Number(void 0 !== xx.baf2DropGrove)
        }(Ex),
        ux = xx => {
          Bx.send("baf2Drop", {
            baf2DropTo: xx
          }), vx()
        };
      let ax = ox("buildAFactory2Game:dropRuinNone");
      if (null !== jx) {
        let xx = Ex.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        Ex.baf2DropRuinOldWorks && (xx = "dropRuinOldWorks");
        const Hx = void 0 === Ex.baf2DropRuinCluster ? ox("buildAFactory2Game:dropRuinOpen") : ox("buildAFactory2Game:dropRuinCluster", {
          count: String(Ex.baf2DropRuinCluster)
        });
        ax = `${ox(`buildAFactory2Game:${xx}`,{distance:String(jx)})} ${Hx}`
      }
      let Rx = ox("buildAFactory2Game:dropBelowDescription");
      void 0 !== Ex.baf2DropBelowLook && (Rx = ox("buildAFactory2Game:dropBelowLook", {
        look: ox(Ex.baf2DropBelowLook)
      }));
      const tx = "buildAFactory2Game:wildsRegion_survivorGrove" === Ex.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Ax = Kv(ox, 60 * function(xx) {
          const [Ex, Hx] = (0, Kx.useState)((() => Date.now())), [rx, vx] = (0, Kx.useState)(Ex);
          return (0, Kx.useEffect)((() => {
            const xx = Date.now();
            Hx(xx), vx(xx)
          }), [xx]), (0, Kx.useEffect)((() => {
            const xx = window.setInterval((() => {
              vx(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(xx)
            }
          }), []), Math.max(1, xx.baf2DropRenewMinutes - Math.floor((rx - Ex) / 6e4))
        }(Ex)),
        bx = function(xx, Ex, Hx) {
          return "ruin" === xx && !Hx || "owed" === xx && !Ex.baf2DropOwedComet ? null : xx
        }(cx, Ex, null !== jx),
        Qx = function(xx) {
          for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
          return or()("Baf2DropTile", ...Hx, {
            Wanted: bx === xx
          })
        };
      return (0, vv.jsx)(EB.b, {
        close: rx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vv.jsxs)("section", {
          className: or()("Baf2Panel Baf2DropMap", {
            Many: Gx >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vv.jsxs)("div", {
              children: [(0, vv.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: ox("buildAFactory2Game:dropMapTitle")
              }), (0, vv.jsx)("p", {
                children: ox("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, vv.jsx)(HB.k, {
              onClick: rx
            })]
          }), (0, vv.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Yx && (0, vv.jsxs)(HB.H, {
              className: Qx("comet", "Baf2DropComet"),
              onClick: () => {
                ux("comet")
              },
              children: [(0, vv.jsx)("strong", {
                children: ox("buildAFactory2Game:dropComet")
              }), (0, vv.jsx)("span", {
                children: ox(`buildAFactory2Game:${WT(Ex)}`, {
                  distance: String(Yx)
                })
              })]
            }), Ex.baf2DropOwedComet && (0, vv.jsxs)(HB.H, {
              className: Qx("owed", "Baf2DropComet"),
              onClick: () => {
                ux("owed")
              },
              children: [(0, vv.jsx)("strong", {
                children: ox("buildAFactory2Game:dropOwedComet")
              }), (0, vv.jsx)("span", {
                children: Ex.baf2DropOwedIsotope ? ox("buildAFactory2Game:dropOwedIsotopeDescription") : ox("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== Ex.baf2DropOwedWaitMinutes && (0, vv.jsxs)(HB.H, {
              className: Qx("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, vv.jsx)("strong", {
                children: ox("buildAFactory2Game:dropOwedComet")
              }), (0, vv.jsx)("span", {
                children: ox("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(Ex.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, vv.jsxs)(HB.f, {
              className: Qx("below"),
              onClick: () => {
                ux("below")
              },
              children: [(0, vv.jsx)("strong", {
                children: ox("buildAFactory2Game:dropBelow")
              }), (0, vv.jsx)("span", {
                children: Rx
              })]
            }), void 0 !== Ex.baf2DropDigDistance && (0, vv.jsxs)(HB.u, {
              className: Qx("dig"),
              onClick: () => {
                ux("dig")
              },
              children: [(0, vv.jsx)("strong", {
                children: ox("buildAFactory2Game:dropDig")
              }), (0, vv.jsx)("span", {
                children: ox("buildAFactory2Game:dropDigDescription", {
                  distance: String(Ex.baf2DropDigDistance),
                  y: Hv(Ex.baf2DropDigY)
                })
              })]
            }), void 0 !== dx && (0, vv.jsxs)(HB.u, {
              className: Qx("grove", "Baf2DropGrove"),
              onClick: () => {
                ux("grove")
              },
              children: [(0, vv.jsx)("strong", {
                children: ox("buildAFactory2Game:dropGrove")
              }), (0, vv.jsx)("span", {
                children: ox(`buildAFactory2Game:${tx}`, {
                  distance: String(dx)
                })
              })]
            }), (0, vv.jsxs)(HB.m, {
              className: Qx("ruin"),
              disabled: null === jx,
              onClick: () => {
                ux("ruin")
              },
              children: [(0, vv.jsx)("strong", {
                children: ox("buildAFactory2Game:dropRuin")
              }), (0, vv.jsx)("span", {
                children: ax
              })]
            }), void 0 !== Sx && (0, vv.jsxs)(HB.W, {
              className: Qx("works"),
              onClick: () => {
                ux("works")
              },
              children: [(0, vv.jsx)("strong", {
                children: ox("buildAFactory2Game:dropOldWorks")
              }), (0, vv.jsx)("span", {
                children: ox("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(Sx)
                })
              })]
            })]
          }), (0, vv.jsx)("p", {
            className: "Baf2DropRenew",
            children: ox("buildAFactory2Game:dropRenew", {
              time: Ax
            })
          }), (0, vv.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Zx,
            onToggle: xx => {
              xx.currentTarget.open !== Zx && Px(xx.currentTarget.open)
            },
            children: [(0, vv.jsx)("summary", {
              children: ox("buildAFactory2Game:dropSalvageWhat")
            }), (0, vv.jsx)("p", {
              children: ox("buildAFactory2Game:dropSalvageIntro")
            }), (0, vv.jsx)("ul", {
              children: px.map((xx => {
                let {
                  item: Ex,
                  nameKey: Hx,
                  useKey: Kx,
                  params: rx
                } = xx;
                return (0, vv.jsxs)("li", {
                  children: [(0, vv.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, vv.jsx)(Pr.e, {
                      itemName: Ex,
                      amount: 0
                    })
                  }), (0, vv.jsxs)("span", {
                    children: [(0, vv.jsx)("strong", {
                      children: ox(Hx)
                    }), ": ", ox(Kx, rx)]
                  })]
                }, Ex)
              }))
            })]
          })]
        })
      })
    }
    const zT = "buildAFactory2Game:";

    function NT(xx, Ex) {
      return xx.sendIslandEdit(HE, {
        baf2CoopAction: "leave",
        baf2IslandId: Ex.baf2IslandId
      })
    }

    function CT(xx) {
      let {
        card: Ex,
        canRename: Hx,
        done: rx,
        t: vx
      } = xx;
      const Bx = ZB(),
        [ox, fx] = (0, Kx.useState)(Ex.baf2IslandName),
        cx = Cf(ox),
        Tx = "" === cx || sf(cx),
        px = () => {
          !Tx && Hx && (cx !== Ex.baf2IslandName ? rx(Bx.sendIslandEdit(EE, {
            baf2IslandsAction: "rename",
            baf2IslandId: Ex.baf2IslandId,
            baf2IslandName: cx
          })) : rx(null))
        },
        hx = () => {
          rx(null)
        };
      return (0, vv.jsxs)("div", {
        className: "Baf2IslandForm",
        ...uc(hx),
        children: [(0, vv.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [vx(`${zT}islandsRenameLabel`), (0, vv.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: ox,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: ac,
            onChange: xx => {
              fx(xx.target.value)
            },
            ...Gc(px, hx)
          })]
        }), "" === cx && (0, vv.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: vx(`${zT}islandsRenameEmpty`)
        }), sf(cx) && (0, vv.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: vx(`${zT}islandsNameReserved`)
        }), (0, vv.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, vv.jsx)(HB.u, {
            disabled: Tx || !Hx,
            onClick: px,
            children: vx(`${zT}islandsRenameSave`)
          }), (0, vv.jsx)(HB.f, {
            onClick: hx,
            children: vx(`${zT}islandsCancel`)
          })]
        })]
      })
    }

    function sT(xx) {
      let {
        card: Ex,
        canDelete: Hx,
        done: rx,
        t: vx
      } = xx;
      const Bx = ZB(),
        [ox, fx] = (0, Kx.useState)(""),
        cx = function(xx, Ex) {
          return Cf(xx).toLowerCase() === Cf(Ex).toLowerCase()
        }(ox, Ex.baf2IslandName),
        Tx = () => {
          cx && Hx && rx(Bx.sendIslandEdit(EE, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: Ex.baf2IslandId
          }))
        },
        px = () => {
          rx(null)
        },
        hx = cc("name"),
        [Px, Zx = ""] = vx(`${zT}islandsDeleteConfirm`, {
          name: hx
        }).split(hx);
      return (0, vv.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...uc(px),
        children: [(0, vv.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, vv.jsxs)("span", {
            children: [Px, (0, vv.jsx)("strong", {
              children: Ex.baf2IslandName
            }), Zx]
          }), (0, vv.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: ox,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: ac,
            onChange: xx => {
              fx(xx.target.value)
            },
            ...Gc(Tx, px)
          })]
        }), jc(Ex) && (0, vv.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: vx(`${zT}islandsDeleteLeftBack`)
        }), (0, vv.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, vv.jsx)(HB.W, {
            disabled: !cx || !Hx,
            onClick: Tx,
            children: vx(`${zT}islandsDeleteForGood`)
          }), (0, vv.jsx)(HB.f, {
            onClick: px,
            children: vx(`${zT}islandsCancel`)
          })]
        })]
      })
    }

    function xp(xx) {
      let {
        members: Ex,
        t: Hx
      } = xx;
      const Kx = Ex.length;
      return (0, vv.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, vv.jsxs)("span", {
          children: [1 === Kx ? Hx(`${zT}islandsPlayersOne`) : Hx(`${zT}islandsPlayers`, {
            count: String(Kx)
          }), " "]
        }), Ex.map(((xx, Ex) => (0, vv.jsxs)("span", {
          className: or()("Baf2IslandMember", {
            Here: xx.baf2MemberHere
          }),
          title: xx.baf2MemberHere ? Hx(`${zT}islandsPlayerHere`) : void 0,
          children: [xx.baf2MemberName, Ex < Kx - 1 ? ", " : ""]
        }, xx.baf2MemberKey)))]
      })
    }

    function Ep(xx) {
      let {
        card: Ex,
        answered: Hx,
        nowMs: rx,
        t: vx
      } = xx;
      const Bx = ZB(),
        [ox, fx] = (0, Kx.useState)(new Map),
        cx = jc(Ex);
      if (!cx) return null;
      return (0, vv.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, vv.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: vx(`${zT}islandsLeftTitle`)
        }), (0, vv.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: cx.left.map((xx => {
            const Kx = xx.baf2LeftKey,
              Tx = Sc(ox.get(Kx), Hx, rx),
              px = function(xx) {
                return 1 === xx ? [`${Of}islandsLeftItemsOne`] : [`${Of}islandsLeftItems`, {
                  count: String(xx)
                }]
              }(xx.baf2LeftItems);
            return (0, vv.jsx)("li", {
              className: or()("Baf2IslandPerson", {
                Pending: Tx
              }),
              children: (0, vv.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, vv.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: xx.baf2LeftName
                }), (0, vv.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: vx(px[0], px[1])
                }), cx.claim && (0, vv.jsx)(HB.u, {
                  className: "Baf2IslandPersonButton",
                  disabled: Tx,
                  onClick: () => {
                    (xx => {
                      const Hx = Bx.sendIslandEdit(HE, {
                        baf2CoopAction: "claim",
                        baf2IslandId: Ex.baf2IslandId,
                        baf2LeftKey: xx
                      });
                      fx((Ex => new Map(Ex).set(xx, {
                        atMs: Date.now(),
                        answer: Hx
                      })))
                    })(Kx)
                  },
                  children: vx(`${zT}islandsClaim`)
                })]
              })
            }, Kx)
          }))
        }), cx.goThere && (0, vv.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: vx(`${zT}islandsClaimGoThere`)
        })]
      })
    }

    function Hp(xx) {
      let {
        card: Ex,
        view: Hx,
        blocked: rx,
        maxIslands: vx,
        answered: Bx,
        nowMs: ox,
        done: fx,
        openSocial: cx,
        t: Tx
      } = xx;
      const px = ZB(),
        [hx, Px] = (0, Kx.useState)(new Map),
        [Zx, jx] = (0, Kx.useState)(new Map),
        [Yx, Sx] = (0, Kx.useState)(null),
        dx = (0, Kx.useRef)(null);
      bc(dx);
      const Gx = Ex.baf2IslandId,
        ux = Ex.baf2IslandCoop,
        ax = null !== ux && void 0 !== ux && ux.baf2CoopMembers.some((xx => xx.baf2MemberKey === Yx)) ? Yx : null,
        Rx = function(xx, Ex) {
          const Hx = xx.baf2IslandCoop;
          return Hx && Yc(Hx) || null !== Ex ? void 0 : xx.baf2IslandInvitable
        }(Ex, rx),
        tx = function(xx, Ex) {
          const Hx = xx.baf2IslandCoop;
          return Hx && Yc(Hx) ? {
            key: `${Of}islandsCoopFull`,
            params: {
              max: String(Hx.baf2CoopMax)
            }
          } : void 0 !== xx.baf2IslandInvitable && null === Ex || Hx && !Hx.baf2CoopManageHere ? null : "degraded" === Ex || "stuck" === Ex ? {
            key: `${Of}islandsInviteNotLoaded`
          } : null === Ex || function(xx) {
            return "notHome" === xx || "wilds" === xx || "visiting" === xx
          }(Ex) || Kc(Ex) ? {
            key: `${Of}islandsInviteGoThere`
          } : {
            key: `${Of}islandsInviteBusy`
          }
        }(Ex, rx),
        Ax = () => {
          var xx;
          Sx(null), null === (xx = dx.current) || void 0 === xx || xx.focus()
        };
      return (0, vv.jsxs)("div", {
        ref: dx,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...uc(null === ax ? fx : Ax),
        children: [ux && (0, vv.jsxs)(vv.Fragment, {
          children: [(0, vv.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Tx(`${zT}islandsPlayersTitle`, {
              count: String(ux.baf2CoopMembers.length),
              max: String(ux.baf2CoopMax)
            })
          }), (0, vv.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: ux.baf2CoopMembers.map(((xx, Ex) => {
              const Kx = xx.baf2MemberKey,
                rx = Sc(hx.get(Kx), Bx, ox);
              return (0, vv.jsxs)("li", {
                className: or()("Baf2IslandPerson", {
                  Pending: rx
                }),
                children: [(0, vv.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, vv.jsx)("span", {
                    className: or()("Baf2IslandPersonName", {
                      Here: xx.baf2MemberHere
                    }),
                    children: xx.baf2MemberName
                  }), xx.baf2MemberHere && (0, vv.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Tx(`${zT}islandsPlayerHere`)
                  }), 0 === Ex && (0, vv.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Tx(`${zT}islandsPlayerOwner`)
                  }), Hx.remove && Ex > 0 && !rx && ax !== Kx && (0, vv.jsx)(HB._, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var xx;
                      Sx(Kx), null === (xx = dx.current) || void 0 === xx || xx.focus()
                    },
                    children: Tx(`${zT}islandsRemove`)
                  })]
                }), ax === Kx && (0, vv.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, vv.jsx)("p", {
                    children: Tc(Tx, `${zT}islandsRemoveConfirm`, {
                      player: xx.baf2MemberName
                    })
                  }), (0, vv.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, vv.jsx)(HB.W, {
                      onClick: () => {
                        (xx => {
                          const Ex = px.sendIslandEdit(HE, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: Gx,
                            baf2MemberKey: xx.baf2MemberKey
                          });
                          Px((Hx => new Map(Hx).set(xx.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: Ex
                          }))), Ax()
                        })(xx)
                      },
                      children: Tx(`${zT}islandsRemoveYes`)
                    }), (0, vv.jsx)(HB.f, {
                      onClick: Ax,
                      children: Tx(`${zT}islandsCancel`)
                    })]
                  })]
                })]
              }, Kx)
            }))
          })]
        }), (void 0 !== Rx || null !== tx) && (0, vv.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Tx(`${zT}islandsInviteTitle`)
        }), !ux && (void 0 !== Rx || null !== tx) && (0, vv.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Tx(`${zT}islandsInviteShareNote`)
        }), 0 === (null === Rx || void 0 === Rx ? void 0 : Rx.length) && (0, vv.jsx)(Kp, {
          openSocial: cx,
          t: Tx
        }), void 0 !== Rx && Rx.length > 0 && (0, vv.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Rx.map((xx => {
            const Ex = !0 === xx.baf2InvitableSent || Sc(Zx.get(xx.baf2InvitableId), Bx, ox);
            return (0, vv.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, vv.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, vv.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: xx.baf2InvitableName
                }), xx.baf2InvitableFull && !Ex && (0, vv.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Tx(`${zT}islandsInviteTheirFull`, {
                    max: String(vx)
                  })
                }), (Ex || !xx.baf2InvitableFull) && (0, vv.jsx)(HB.u, {
                  className: "Baf2IslandPersonButton",
                  disabled: Ex,
                  onClick: () => {
                    (xx => {
                      const Ex = px.sendIslandEdit(HE, {
                        baf2CoopAction: "invite",
                        baf2IslandId: Gx,
                        baf2InvitableId: xx
                      });
                      jx((Hx => new Map(Hx).set(xx, {
                        atMs: Date.now(),
                        answer: Ex
                      })))
                    })(xx.baf2InvitableId)
                  },
                  children: Tx(Ex ? `${zT}islandsInvited` : `${zT}islandsInvite`)
                })]
              })
            }, xx.baf2InvitableId)
          }))
        }), tx && (0, vv.jsx)(wc, {
          note: tx,
          t: Tx
        }), (0, vv.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, vv.jsx)(HB.f, {
            onClick: fx,
            children: Tx(`${zT}islandsDone`)
          })
        })]
      })
    }

    function Kp(xx) {
      let {
        openSocial: Ex,
        t: Hx
      } = xx;
      return (0, vv.jsxs)(vv.Fragment, {
        children: [(0, vv.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Hx(Ex ? `${zT}islandsInviteNobody` : `${zT}islandsInviteNobodyGuest`)
        }), Ex && (0, vv.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, vv.jsx)(HB.f, {
            onClick: Ex,
            children: Hx("socialBar:social")
          })
        })]
      })
    }

    function rp(xx) {
      let {
        className: Ex,
        text: Hx,
        ConfirmButton: rx,
        confirmLabel: vx,
        canConfirm: Bx,
        send: ox,
        done: fx,
        t: cx
      } = xx;
      const Tx = (0, Kx.useRef)(null);
      bc(Tx);
      const px = () => {
        fx(null)
      };
      return (0, vv.jsxs)("div", {
        ref: Tx,
        tabIndex: -1,
        className: or()("Baf2IslandForm", Ex),
        ...uc(px),
        children: [(0, vv.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Hx
        }), (0, vv.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, vv.jsx)(rx, {
            disabled: !Bx,
            onClick: () => {
              Bx && fx(ox())
            },
            children: vx
          }), (0, vv.jsx)(HB.f, {
            onClick: px,
            children: cx(`${zT}islandsCancel`)
          })]
        })]
      })
    }

    function vp(xx) {
      return "hidden" !== xx
    }

    function Bp(xx) {
      var Ex, Hx;
      let {
        card: rx,
        keepOwn: vx,
        blocked: Bx,
        maxIslands: ox,
        serverNowMs: fx,
        nowMs: cx,
        actions: Tx,
        full: px,
        waits: hx,
        answered: Px,
        mode: Zx,
        setMode: jx,
        pending: Yx,
        onSent: Sx,
        switchTo: dx,
        leave: Gx,
        coopOn: ux,
        openSocial: ax,
        t: Rx
      } = xx;
      const tx = ZB(),
        Ax = rx.baf2IslandActive,
        bx = Ax ? null : function(xx, Ex) {
          if (xx <= 0) return null;
          const Hx = Ex - xx;
          if (Hx < Cr) return [`${Of}islandsPlayedJustNow`];
          if (Hx < Wf) return [`${Of}islandsPlayedMinutes`, {
            minutes: String(Math.floor(Hx / Cr))
          }];
          if (Hx < zf) return [`${Of}islandsPlayedHours`, {
            hours: String(Math.floor(Hx / Wf))
          }];
          const Kx = Math.floor(Hx / zf);
          return 1 === Kx ? [`${Of}islandsPlayedDay`] : [`${Of}islandsPlayedDays`, {
            days: String(Kx)
          }]
        }(rx.baf2IslandLastPlayedMs, fx),
        Qx = void 0 === (nx = rx.baf2IslandItems) ? null : 0 === nx ? [`${Of}islandsItemsNone`] : 1 === nx ? [`${Of}islandsItemsOne`] : [`${Of}islandsItems`, {
          count: String(nx)
        }];
      var nx;
      const wx = function(xx) {
          return xx ? 1 === xx ? [`${Of}islandsWaitingOne`] : [`${Of}islandsWaiting`, {
            count: String(xx)
          }] : null
        }(rx.baf2IslandWaiting),
        Dx = rx.baf2IslandUnreadable,
        Fx = rx.baf2IslandCoop,
        Xx = Zc(rx, Tx, vx, px, ux, Bx),
        qx = (0, Kx.useRef)(null);
      Rc(null !== Zx, qx);
      const gx = () => {
          var xx;
          jx(null), null === (xx = qx.current) || void 0 === xx || xx.focus()
        },
        Vx = (xx, Ex) => {
          gx(), null !== xx && Sx(xx, Ex)
        },
        Ix = (xx, Ex) => Rx(`${zT}${xx}`, {
          time: Kv(Rx, Ex)
        });
      return (0, vv.jsxs)("li", {
        ref: qx,
        tabIndex: -1,
        className: or()("Baf2IslandCard", {
          Active: Ax,
          Pending: Yx,
          Shared: void 0 !== Fx
        }),
        children: [(0, vv.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, vv.jsx)("strong", {
            className: "Baf2IslandName",
            children: rx.baf2IslandName
          }), Ax && (0, vv.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Rx(`${zT}islandsOnThis`)
          }), Fx && (0, vv.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Rx(`${zT}islandsShared`)
          })]
        }), "member" === (null === Fx || void 0 === Fx ? void 0 : Fx.baf2CoopRole) && (0, vv.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Tc(Rx, `${zT}islandsSharedBy`, {
            owner: Fx.baf2CoopOwner
          })
        }), void 0 !== Dx && (0, vv.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Rx("newer" === Dx ? `${zT}islandsUnreadable` : `${zT}islandsDamaged`)
        }), "corrupt" === Dx && px && (0, vv.jsx)("p", {
          className: "Baf2IslandStats",
          children: Rx(`${zT}islandsDamagedFull`)
        }), void 0 === Dx && (0, vv.jsxs)(vv.Fragment, {
          children: [(0, vv.jsx)(nc, {
            tier: rx.baf2IslandTier,
            t: Rx
          }), (0, vv.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, vv.jsx)("span", {
              children: 1 === rx.baf2IslandQuestsDone ? Rx(`${zT}islandsQuestsDoneOne`) : Rx(`${zT}islandsQuestsDone`, {
                count: String(rx.baf2IslandQuestsDone)
              })
            }), (0, vv.jsx)("span", {
              children: 1 === rx.baf2IslandMachines ? Rx(`${zT}islandsMachinesOne`) : Rx(`${zT}islandsMachines`, {
                count: String(rx.baf2IslandMachines)
              })
            }), Qx && (0, vv.jsx)("span", {
              children: Rx(Qx[0], Qx[1])
            }), wx && (0, vv.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Rx(wx[0], wx[1])
            }), bx && (0, vv.jsx)("span", {
              children: Rx(bx[0], bx[1])
            })]
          })]
        }), Fx && void 0 === Fx.baf2CoopState && "people" !== Zx && (0, vv.jsx)(xp, {
          members: Fx.baf2CoopMembers,
          t: Rx
        }), null === Zx && (0, vv.jsx)(Ep, {
          card: rx,
          answered: Px,
          nowMs: cx,
          t: Rx
        }), Xx.note && (0, vv.jsx)(wc, {
          note: Xx.note,
          className: or()({
            Unreachable: void 0 !== (null === Fx || void 0 === Fx ? void 0 : Fx.baf2CoopState)
          }),
          t: Rx
        }), "rename" === Zx && (0, vv.jsx)(CT, {
          card: rx,
          canRename: "enabled" === Xx.rename,
          done: Vx,
          t: Rx
        }), "delete" === Zx && (0, vv.jsx)(sT, {
          card: rx,
          canDelete: "enabled" === Xx.delete,
          done: xx => {
            Vx(xx, Fx ? "delete" : void 0)
          },
          t: Rx
        }), "people" === Zx && (0, vv.jsx)(Hp, {
          card: rx,
          view: Xx,
          blocked: Bx,
          maxIslands: ox,
          answered: Px,
          nowMs: cx,
          done: gx,
          openSocial: ax,
          t: Rx
        }), "leave" === Zx && (0, vv.jsx)(rp, {
          className: "Leave",
          text: Tc(Rx, `${zT}islandsLeaveConfirm`, {
            island: rx.baf2IslandName,
            owner: null !== (Ex = null === (Hx = rx.baf2IslandCoop) || void 0 === Hx ? void 0 : Hx.baf2CoopOwner) && void 0 !== Ex ? Ex : ""
          }),
          ConfirmButton: HB.W,
          confirmLabel: Rx(`${zT}islandsLeaveYes`),
          canConfirm: "enabled" === Xx.leave,
          send: () => NT(tx, rx),
          done: xx => {
            Vx(xx, "leave"), null !== xx && Ax && Gx()
          },
          t: Rx
        }), "unshare" === Zx && (0, vv.jsx)(rp, {
          className: "Unshare",
          text: Tc(Rx, `${zT}islandsStopSharingConfirm`, {
            island: rx.baf2IslandName
          }),
          ConfirmButton: HB.u,
          confirmLabel: Rx(`${zT}islandsStopSharing`),
          canConfirm: "enabled" === Xx.unshare,
          send: () => tx.sendIslandEdit(HE, {
            baf2CoopAction: "unshare",
            baf2IslandId: rx.baf2IslandId
          }),
          done: xx => {
            Vx(xx), null !== xx && Gx()
          },
          t: Rx
        }), null === Zx && !Yx && (0, vv.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": rx.baf2IslandName,
          children: [vp(Xx.switch) && (0, vv.jsx)(HB.u, {
            disabled: "enabled" !== Xx.switch,
            onClick: dx,
            children: "tryAgain" === Xx.switchLabel ? Rx(`${zT}islandsTryAgain`) : hx.switch > 0 ? Ix("islandsSwitchIn", hx.switch) : Rx(`${zT}islandsSwitch`)
          }), vp(Xx.rename) && (0, vv.jsx)(HB.f, {
            disabled: "enabled" !== Xx.rename,
            onClick: () => {
              jx("rename")
            },
            children: Rx(`${zT}islandsRename`)
          }), vp(Xx.people) && (0, vv.jsx)(HB.f, {
            disabled: "enabled" !== Xx.people,
            onClick: () => {
              jx("people")
            },
            children: Rx("players" === Xx.peopleLabel ? `${zT}islandsPlayersButton` : `${zT}islandsInviteButton`)
          }), vp(Xx.unshare) && (0, vv.jsx)(HB.f, {
            disabled: "enabled" !== Xx.unshare,
            onClick: () => {
              jx("unshare")
            },
            children: Rx(`${zT}islandsStopSharing`)
          }), vp(Xx.dismiss) && (0, vv.jsx)(HB.f, {
            disabled: "enabled" !== Xx.dismiss,
            onClick: () => {
              Sx(NT(tx, rx), "dismiss"), Ax && Gx()
            },
            children: Rx(`${zT}islandsDismiss`)
          }), vp(Xx.leave) && (0, vv.jsx)(HB._, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Xx.leave,
            onClick: () => {
              jx("leave")
            },
            children: Ax && hx.switch > 0 ? Ix("islandsLeaveIn", hx.switch) : Rx(`${zT}islandsLeave`)
          }), vp(Xx.delete) && (0, vv.jsx)(HB._, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Xx.delete,
            onClick: () => {
              jx("delete")
            },
            children: hx.change > 0 && Xx.deleteWaits ? Ix("islandsDeleteIn", hx.change) : Rx(`${zT}islandsDelete`)
          })]
        })]
      })
    }
    const op = "buildAFactory2Game:";

    function fp(xx) {
      let {
        invite: Ex,
        actions: Hx,
        full: rx,
        maxIslands: vx,
        waitSeconds: Bx,
        focus: ox,
        focused: fx,
        join: cx,
        decline: Tx,
        t: px
      } = xx;
      const [hx, Px] = (0, Kx.useState)(!1), Zx = (0, Kx.useRef)(null);
      Rc(hx, Zx), (0, Kx.useEffect)((() => {
        var xx;
        ox && (Px(!0), null === (xx = Zx.current) || void 0 === xx || xx.focus(), fx())
      }), [ox, fx]);
      const jx = function(xx, Ex, Hx, Kx, rx) {
          return Hx ? {
            join: !1,
            note: {
              key: `${Of}islandsJoinTooMany`,
              params: {
                max: String(Kx)
              }
            }
          } : xx.baf2InvitePlayers >= rx ? {
            join: !1,
            note: {
              key: `${Of}islandsJoinFull`
            }
          } : {
            join: Ex.switch,
            note: null
          }
        }(Ex, Hx, rx, vx, 10),
        Yx = Ex.baf2InviteIsland,
        Sx = Ex.baf2InvitePlayers,
        dx = () => {
          var xx;
          Px(!1), null === (xx = Zx.current) || void 0 === xx || xx.focus()
        },
        Gx = Bx > 0 && null === jx.note ? px(`${op}islandsJoinIn`, {
          time: Kv(px, Bx)
        }) : px(`${op}islandsJoin`);
      return (0, vv.jsxs)("li", {
        ref: Zx,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...hx ? uc(dx) : {},
        children: [(0, vv.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, vv.jsx)("strong", {
            className: "Baf2IslandName",
            children: Yx
          })
        }), (0, vv.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Tc(px, `${op}islandsInvitedBy`, {
            owner: Ex.baf2InviteOwner
          })
        }), (0, vv.jsx)(nc, {
          tier: Ex.baf2InviteTier,
          t: px
        }), (0, vv.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, vv.jsx)("span", {
            children: 1 === Sx ? px(`${op}islandsPlayersCountOne`) : px(`${op}islandsPlayersCount`, {
              count: String(Sx)
            })
          })
        }), jx.note && (0, vv.jsx)(wc, {
          note: jx.note,
          t: px
        }), hx && (0, vv.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Tc(px, `${op}islandsJoinConfirm`, {
            island: Yx
          })
        }), !hx && (0, vv.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Yx,
          children: [(0, vv.jsx)(HB.u, {
            disabled: !jx.join,
            onClick: () => {
              var xx;
              Px(!0), null === (xx = Zx.current) || void 0 === xx || xx.focus()
            },
            children: Gx
          }), (0, vv.jsx)(HB.f, {
            onClick: Tx,
            children: px(`${op}islandsDecline`)
          })]
        }), hx && (0, vv.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, vv.jsx)(HB.u, {
            disabled: !jx.join,
            onClick: cx,
            children: px(`${op}islandsJoinYes`)
          }), (0, vv.jsx)(HB.f, {
            onClick: dx,
            children: px(`${op}islandsCancel`)
          })]
        })]
      })
    }

    function cp(xx) {
      let {
        invites: Ex,
        actions: Hx,
        full: Kx,
        maxIslands: rx,
        waitSeconds: vx,
        focus: Bx,
        focused: ox,
        leave: fx,
        declined: cx,
        t: Tx
      } = xx;
      const px = ZB();
      return (0, vv.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, vv.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Tx(`${op}islandsInvitesTitle`)
        }), (0, vv.jsx)("ul", {
          className: "Baf2IslandCards",
          children: Ex.map((xx => {
            const Ex = xx.baf2InviteId;
            return (0, vv.jsx)(fp, {
              invite: xx,
              actions: Hx,
              full: Kx,
              maxIslands: rx,
              waitSeconds: vx,
              focus: Bx === Ex,
              focused: ox,
              join: () => {
                px.send(HE, {
                  baf2CoopAction: "accept",
                  baf2InviteId: Ex
                }), fx()
              },
              decline: () => {
                px.send(HE, {
                  baf2CoopAction: "decline",
                  baf2InviteId: Ex
                }), cx(Ex)
              },
              t: Tx
            }, Ex)
          }))
        })]
      })
    }
    const Tp = "buildAFactory2Game:";

    function pp(xx) {
      let {
        cards: Ex,
        activeName: Hx,
        canStart: rx,
        waitSeconds: vx,
        leave: Bx,
        t: ox
      } = xx;
      const fx = ZB(),
        [cx, Tx] = (0, Kx.useState)(!1),
        [px, hx] = (0, Kx.useState)(""),
        Px = (0, Kx.useRef)(null);
      Rc(cx, Px), (0, Kx.useEffect)((() => {
        var xx;
        cx && (null === (xx = Px.current) || void 0 === xx || xx.focus())
      }), [cx]);
      const Zx = xc(Ex),
        jx = Cf(px),
        Yx = sf(jx),
        Sx = () => {
          rx && !Yx && (fx.send(EE, {
            baf2IslandsAction: "new",
            baf2IslandName: jx === Zx ? "" : jx
          }), Bx())
        },
        dx = () => {
          var xx;
          Tx(!1), null === (xx = Px.current) || void 0 === xx || xx.focus()
        };
      return (0, vv.jsxs)("li", {
        ref: Px,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...cx ? uc(dx) : {},
        children: [(0, vv.jsx)("strong", {
          className: "Baf2IslandName",
          children: ox(`${Tp}islandsNewTitle`)
        }), !cx && (0, vv.jsx)("p", {
          className: "Baf2IslandStats",
          children: ox(`${Tp}islandsNewNote`)
        }), cx && (0, vv.jsxs)(vv.Fragment, {
          children: [(0, vv.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: Tc(ox, `${Tp}islandsNewConfirm`, {
              name: Hx
            })
          }), (0, vv.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [ox(`${Tp}islandsNewNameLabel`), (0, vv.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: px,
              placeholder: Zx,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: ac,
              onChange: xx => {
                hx(xx.target.value)
              },
              ...Gc(Sx, dx)
            })]
          }), Yx && (0, vv.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: ox(`${Tp}islandsNameReserved`)
          })]
        }), (0, vv.jsxs)("div", {
          className: or()("Baf2IslandButtons", {
            Stacked: cx
          }),
          children: [(0, vv.jsx)(HB.u, {
            disabled: !rx || cx && Yx,
            onClick: () => {
              if (!cx) return hx(Zx), void Tx(!0);
              Sx()
            },
            children: vx > 0 ? ox(`${Tp}islandsNewIn`, {
              time: Kv(ox, vx)
            }) : ox(cx ? `${Tp}islandsNewConfirmButton` : `${Tp}islandsNew`)
          }), cx && (0, vv.jsx)(HB.f, {
            onClick: dx,
            children: ox(`${Tp}islandsCancel`)
          })]
        })]
      })
    }

    function hp(xx) {
      var Ex, Hx;
      let {
        message: rx,
        arrivedAtMs: vx,
        close: Bx,
        leave: ox,
        openSocial: fx
      } = xx;
      const cx = ZB(),
        {
          t: Tx
        } = (0, pr.J)(),
        px = Qc(1e3),
        [hx, Px] = (0, Kx.useState)(null),
        [Zx, jx] = (0, Kx.useState)(new Map),
        [Yx, Sx] = (0, Kx.useState)(new Set),
        dx = rx.baf2IslandCards,
        Gx = function(xx, Ex, Hx, Kx) {
          return (null !== xx && void 0 !== xx ? xx : []).filter((xx => Ex + xx.baf2InviteLeftMs > Hx && !Kx.has(xx.baf2InviteId)))
        }(rx.baf2IslandsInvites, vx, px, Yx),
        ux = Gx.map((xx => xx.baf2InviteId)).join(" "),
        ax = (0, Kx.useRef)(null),
        Rx = tc(ax);
      Ac(), (0, Kx.useEffect)((() => {
        var xx, Ex;
        null !== (xx = ax.current) && void 0 !== xx && xx.contains(document.activeElement) || (null === (Ex = ax.current) || void 0 === Ex || Ex.focus())
      }), [rx, ux]), (0, Kx.useEffect)((() => {
        jx((xx => function(xx, Ex, Hx, Kx) {
          const rx = new Map;
          for (const vx of Ex) {
            const Ex = xx.get(vx.baf2IslandId);
            Ex && (void 0 !== Ex.untilGone || Kx < Ex.answer) && oc(Ex, vx, Hx) && rx.set(vx.baf2IslandId, Ex)
          }
          return rx.size === xx.size ? xx : rx
        }(xx, rx.baf2IslandCards, Date.now(), rx.baf2IslandsAnswered)))
      }), [rx]);
      const tx = Nf(vx, rx.baf2IslandsWaitMs, px),
        Ax = rx.baf2IslandsBlocked,
        bx = rc(Ax, tx),
        Qx = function(xx, Ex) {
          const Hx = rc(xx, 0);
          return {
            switch: Hx.switch ? Ex : 0,
            change: Hx.change ? Ex : 0
          }
        }(Ax, tx),
        nx = dx.length >= rx.baf2IslandsMax,
        wx = dx.length > 0,
        Dx = function(xx, Ex, Hx) {
          return xx + Math.max(0, Hx - Ex)
        }(rx.baf2IslandsNowMs, vx, px),
        Fx = null !== (Ex = null === (Hx = dx.find((xx => xx.baf2IslandActive))) || void 0 === Hx ? void 0 : Hx.baf2IslandName) && void 0 !== Ex ? Ex : "",
        Xx = function(xx) {
          const Ex = xx.filter(Pc).length;
          return Ex <= 1 && Ex < xx.length
        }(dx),
        qx = !0 === rx.baf2IslandsCoop,
        gx = function(xx, Ex) {
          const Hx = xx.find((xx => xx.baf2IslandActive)),
            Kx = null === Hx || void 0 === Hx ? void 0 : Hx.baf2IslandCoop;
          return Hx && "member" === (null === Kx || void 0 === Kx ? void 0 : Kx.baf2CoopRole) ? {
            key: `${Of}islandsKeepOwnMember`,
            names: {
              owner: Kx.baf2CoopOwner,
              island: Hx.baf2IslandName
            }
          } : {
            key: Ex ? `${Of}islandsKeepOwn` : `${Of}islandsKeepOwnSolo`
          }
        }(dx, qx),
        [Vx, Ix] = (0, Kx.useState)(null);
      (0, Kx.useEffect)((() => {
        void 0 !== rx.baf2IslandsFocusInvite && Ix(rx.baf2IslandsFocusInvite)
      }), [rx]);
      const lx = (0, Kx.useCallback)((() => {
          Ix(null)
        }), []),
        yx = hx ? dx.find((xx => xx.baf2IslandId === hx.id)) : void 0,
        Ux = hx && yx && "hidden" !== Zc(yx, bx, Xx, nx, qx, Ax)[hx.mode] ? hx : null;
      return (0, vv.jsx)(EB.b, {
        close: Bx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, vv.jsxs)("section", {
          ref: ax,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Rx ? {
            marginTop: `${Rx.marginTop}px`,
            maxHeight: `${Rx.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vv.jsxs)("div", {
              children: [(0, vv.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Tx(`${Tp}islandsTitle`)
              }), wx && (0, vv.jsx)("p", {
                children: Tx(`${Tp}islandsSubtitle`, {
                  count: String(dx.length),
                  max: String(rx.baf2IslandsMax)
                })
              })]
            }), (0, vv.jsx)(HB.k, {
              ariaLabel: Tx(`${Tp}islandsClose`),
              onClick: Bx
            })]
          }), (0, vv.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Ax && (0, vv.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: Tc(Tx, Ec(Ax, Hc(dx)), {
                island: Fx
              })
            }), wx && Gx.length > 0 && (0, vv.jsx)(cp, {
              invites: Gx,
              actions: bx,
              full: nx,
              maxIslands: rx.baf2IslandsMax,
              waitSeconds: Qx.switch,
              focus: Vx,
              focused: lx,
              leave: ox,
              declined: xx => {
                Sx((Ex => new Set(Ex).add(xx)))
              },
              t: Tx
            }), wx && (0, vv.jsxs)(vv.Fragment, {
              children: [nx && (0, vv.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Tx(`${Tp}islandsFull`, {
                  max: String(rx.baf2IslandsMax)
                })
              }), (0, vv.jsx)("p", {
                className: "Baf2IslandsNote",
                children: Tc(Tx, gx.key, gx.names)
              }), (0, vv.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [dx.map((xx => {
                  const Ex = xx.baf2IslandId;
                  return (0, vv.jsx)(Bp, {
                    card: xx,
                    keepOwn: Xx,
                    coopOn: qx,
                    openSocial: fx,
                    blocked: Ax,
                    maxIslands: rx.baf2IslandsMax,
                    serverNowMs: Dx,
                    nowMs: px,
                    actions: bx,
                    full: nx,
                    waits: Qx,
                    answered: rx.baf2IslandsAnswered,
                    mode: (null === Ux || void 0 === Ux ? void 0 : Ux.id) === Ex ? Ux.mode : null,
                    setMode: xx => {
                      Px(null === xx ? null : {
                        id: Ex,
                        mode: xx
                      })
                    },
                    pending: oc(Zx.get(Ex), xx, px),
                    onSent: (Hx, Kx) => {
                      jx((rx => {
                        const vx = {
                          atMs: Date.now(),
                          from: xx.baf2IslandName,
                          answer: Hx
                        };
                        return new Map(rx).set(Ex, Kx ? {
                          ...vx,
                          untilGone: Kx
                        } : vx)
                      }))
                    },
                    leave: ox,
                    switchTo: () => {
                      cx.send(EE, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: Ex
                      }), ox()
                    },
                    t: Tx
                  }, Ex)
                })), !nx && (0, vv.jsx)(pp, {
                  cards: dx,
                  activeName: Fx,
                  canStart: bx.change,
                  waitSeconds: Qx.change,
                  leave: ox,
                  t: Tx
                })]
              })]
            })]
          })]
        })
      })
    }
    var Pp = Hx(4667);
    const Zp = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Zr: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      jp = Object.keys(Zp),
      Yp = new Set([...Object.keys(yE), ...[...tE.Press.recipes, ...tE["Wire Mill"].recipes].map((xx => xx.output))]),
      Sp = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      dp = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Gp = / Bar$|Alloy$/,
      ap = /Porkchop|Beef|Mutton|Venison|Steak/,
      Rp = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const tp = (0, Kx.memo)((function(xx) {
      let {
        item: Ex,
        name: Hx,
        amount: Kx,
        selected: rx,
        small: vx,
        onPick: Bx
      } = xx;
      return (0, vv.jsxs)("button", {
        type: "button",
        className: or()("Baf2TermTile", {
          On: rx,
          Small: vx
        }),
        "aria-label": `${Hx}: ${Kx}`,
        "aria-pressed": rx,
        onClick: () => {
          Bx(Ex)
        },
        children: [(0, vv.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, vv.jsx)(Pr.e, {
            itemName: Ex,
            amount: 0
          })
        }), (0, vv.jsx)("span", {
          className: "Baf2TermCount",
          children: Ev(Kx, 1e4)
        }), !vx && (0, vv.jsx)("span", {
          className: "Baf2TermName",
          children: Hx
        })]
      })
    }));

    function Ap(xx) {
      let {
        store: Ex,
        close: Hx,
        send: rx
      } = xx;
      const {
        t: vx
      } = (0, pr.J)(), {
        isTouchScreen: Bx
      } = (0, rr.j)(["isTouchScreen"]);
      ! function(xx) {
        const [Ex, Hx] = (0, Kx.useState)(xx.version);
        (0, Kx.useEffect)((() => (Hx(xx.version), xx.subscribe((() => {
          Hx(xx.version)
        })))), [xx])
      }(Ex);
      const [ox, fx] = (0, Kx.useState)("all"), [cx, Tx] = (0, Kx.useState)(!1), [px, hx] = (0, Kx.useState)(""), [Px, Zx] = (0, Kx.useState)(""), [jx, Yx] = (0, Kx.useState)(null), [Sx, dx] = (0, Kx.useState)(!1), [Gx, ux, ax] = function() {
        const xx = (0, Kx.useRef)(null),
          [Ex, Hx] = (0, Kx.useState)(!1),
          rx = () => {
            const Ex = xx.current;
            Hx(null !== Ex && Ex.scrollLeft + Ex.clientWidth < Ex.scrollWidth - 1)
          };
        return (0, Kx.useEffect)(rx), (0, Kx.useEffect)((() => {
          const Ex = xx.current;
          if (!Ex) return;
          const Hx = new ResizeObserver(rx);
          return Hx.observe(Ex), () => {
            Hx.disconnect()
          }
        }), []), [xx, Ex, rx]
      }(), Rx = (0, Kx.useMemo)((() => new Map), [vx]), tx = xx => {
        let Ex = Rx.get(xx);
        return void 0 === Ex && (Ex = function(xx, Ex) {
          const Hx = /^(.+) \((.+)\)$/.exec(xx);
          return Hx ? Ex(Hx[2], Hx[1]) : xx
        }((0, Ur.e)(vx, xx), ((xx, Ex) => vx("buildAFactory2Game:terminalTileKind", {
          kind: xx,
          base: Ex
        }))), Rx.set(xx, Ex)), Ex
      }, Ax = Ex.isReadOnly(), bx = Sx && !Ax, Qx = Ex.recent(), nx = Ex.items(), wx = Px.trim().toLowerCase(), Dx = bx ? Ex.heldItems(jx) : ("recent" === ox ? Qx : nx).filter((xx => {
        const Ex = tx(xx);
        return ("all" === ox || "recent" === ox || function(xx) {
          return Wr(xx) ? "farm" : Sp.test(xx) ? "nuclear" : Gp.test(xx) ? "bars" : ap.test(xx) ? "farm" : dp.test(xx) ? "Zr" : Yp.has(xx) ? "parts" : Rp.test(xx) ? "farm" : "other"
        }(xx) === ox) && ("" === wx || Ex.toLowerCase().includes(wx)) && ("" === px || Ex.toUpperCase().startsWith(px))
      })), Fx = new Set(nx.map((xx => tx(xx).charAt(0).toUpperCase()))), Xx = xx => bx ? Ex.heldAmount(xx) : Ex.amount(xx), qx = !bx && "recent" !== ox && Qx.length > 0, gx = function(xx, Ex) {
        return null !== xx && Ex.includes(xx) ? xx : null
      }(jx, qx ? [...Dx, ...Qx] : Dx), Vx = null === gx ? 0 : Ex.amount(gx), Ix = null === gx ? 0 : Xx(gx), lx = (0, Kx.useCallback)((xx => {
        Yx((Ex => Ex === xx ? null : xx))
      }), []), yx = xx => Ix > 0 || bx && null === gx && "fill" === xx && Dx.length > 0, Ux = bx ? [
        ["one", vx("buildAFactory2Game:terminalStoreOne")],
        ["stack", vx("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", vx(null === gx ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", vx("buildAFactory2Game:terminalTakeOne")],
        ["stack", vx("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", vx("buildAFactory2Game:terminalFill")]
      ], kx = bx ? vx("buildAFactory2Game:terminalStoreEmpty") : "" !== px ? vx("buildAFactory2Game:terminalEmptyLetter", {
        letter: px
      }) : "" !== wx ? vx("buildAFactory2Game:terminalEmptySearch", {
        query: Px
      }) : vx("buildAFactory2Game:terminalEmpty");
      return (0, vv.jsx)(EB.b, {
        close: Hx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, vv.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vv.jsxs)("div", {
              children: [(0, vv.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: vx(Ex.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, vv.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, vv.jsx)("span", {
                  className: or()({
                    Off: bx
                  }),
                  children: vx("buildAFactory2Game:terminalSubtitle", {
                    count: String(Ex.siloCount())
                  })
                }), !Ax && (0, vv.jsx)("span", {
                  className: or()({
                    Off: !bx
                  }),
                  children: vx("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Ax && (0, vv.jsx)(Pp.d, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: vx("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: vx("buildAFactory2Game:terminalModeStore")
              }],
              value: bx ? "store" : "take",
              onChange: xx => {
                dx("store" === xx), Yx(null)
              },
              ariaLabel: vx("buildAFactory2Game:terminalModes")
            }), (0, vv.jsx)(HB.k, {
              onClick: Hx
            })]
          }), (0, vv.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, vv.jsxs)("div", {
              className: or()("Baf2TermTools", {
                Hidden: bx
              }),
              children: [(0, vv.jsx)("div", {
                ref: Gx,
                className: or()("Baf2TermChips", {
                  MoreRight: ux
                }),
                onScroll: ax,
                children: cx ? (0, vv.jsxs)(vv.Fragment, {
                  children: [(0, vv.jsx)("button", {
                    type: "button",
                    "aria-label": vx("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Tx(!1), hx("")
                    },
                    children: "\u2190"
                  }), [...Fx].sort().map((xx => (0, vv.jsx)("button", {
                    type: "button",
                    className: or()({
                      On: px === xx
                    }),
                    onClick: () => {
                      hx(px === xx ? "" : xx)
                    },
                    children: xx
                  }, xx)))]
                }) : (0, vv.jsxs)(vv.Fragment, {
                  children: [(0, vv.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Tx(!0)
                    },
                    children: vx("buildAFactory2Game:terminalLetters")
                  }), jp.map((xx => (0, vv.jsx)("button", {
                    type: "button",
                    className: or()({
                      On: ox === xx
                    }),
                    onClick: () => {
                      fx(xx)
                    },
                    children: vx(Zp[xx])
                  }, xx)))]
                })
              }), !Bx && (0, vv.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Px,
                placeholder: vx("buildAFactory2Game:terminalSearch"),
                "aria-label": vx("buildAFactory2Game:terminalSearch"),
                onChange: xx => {
                  Zx(xx.target.value)
                },
                onKeyDown: xx => {
                  xx.stopPropagation()
                }
              }), (0, vv.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": vx("buildAFactory2Game:terminalResort"),
                title: vx("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  Ex.resort()
                },
                children: "\u21c5"
              })]
            }), qx && (0, vv.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, vv.jsx)("span", {
                children: vx(Zp.recent)
              }), Qx.map((xx => (0, vv.jsx)(tp, {
                item: xx,
                name: tx(xx),
                amount: Ex.amount(xx),
                selected: gx === xx,
                small: !0,
                onPick: lx
              }, xx)))]
            }), (0, vv.jsx)("div", {
              className: "Baf2TermTiles",
              children: Dx.length > 0 ? Dx.map((xx => (0, vv.jsx)(tp, {
                item: xx,
                name: tx(xx),
                amount: Xx(xx),
                selected: gx === xx,
                onPick: lx
              }, xx))) : (0, vv.jsx)("p", {
                className: "Baf2TermEmpty",
                children: kx
              })
            }), (0, vv.jsxs)("div", {
              className: or()("Baf2TermActions", {
                Hidden: bx && 0 === Dx.length
              }),
              children: [(0, vv.jsx)("span", {
                className: "Baf2TermPicked",
                children: Ax ? (0, vv.jsxs)(vv.Fragment, {
                  children: [null !== gx && Vx > 0 ? tx(gx) : vx("buildAFactory2Game:terminalVisiting"), (0, vv.jsx)("small", {
                    children: vx("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== gx ? (0, vv.jsxs)(vv.Fragment, {
                  children: [tx(gx), (0, vv.jsx)("small", {
                    children: vx("buildAFactory2Game:terminalStored", {
                      amount: Vx.toLocaleString()
                    })
                  })]
                }) : vx(bx ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Ax && Ux.map((xx => {
                let [Hx, Kx] = xx;
                const vx = "fill" === Hx ? HB.m : HB.f;
                return (0, vv.jsx)(vx, {
                  className: "Baf2TermTake",
                  disabled: !yx(Hx),
                  onClick: () => {
                    (xx => {
                      yx(xx) && rx(null === gx ? Ex.putAll() : bx ? Ex.put(xx, gx) : Ex.take(xx, gx))
                    })(Hx)
                  },
                  children: Kx
                }, Hx)
              }))]
            })]
          })]
        })
      })
    }

    function bp(xx) {
      let {
        kind: Ex,
        icon: Hx,
        label: Kx,
        number: rx,
        preview: vx,
        note: Bx,
        tone: ox = null,
        share: fx,
        onExplain: cx
      } = xx;
      return (0, vv.jsxs)("button", {
        type: "button",
        className: or()("NxLane", Ex, {
          Warn: "warn" === ox,
          Danger: "danger" === ox
        }),
        onClick: cx,
        children: [(0, vv.jsxs)("span", {
          className: "NxLaneHead",
          children: [Hx, (0, vv.jsx)("span", {
            className: "NxLaneLabel",
            children: Kx
          })]
        }), (0, vv.jsxs)("span", {
          className: "NxLaneNum",
          children: [rx, vx && (0, vv.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", vx]
          })]
        }), (0, vv.jsx)("span", {
          className: "NxLaneNote",
          children: Bx
        }), void 0 !== fx && (0, vv.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, fx)) + "%"
          }
        })]
      })
    }

    function Qp(xx) {
      let {
        kind: Ex,
        step: Hx,
        short: Kx,
        planned: rx
      } = xx;
      return (0, vv.jsx)("i", {
        className: or()("NxPipe", Ex, `Step${Hx}`, {
          Short: Kx,
          Planned: rx
        }),
        "aria-hidden": "true"
      })
    }

    function np(xx) {
      let {
        max: Ex,
        bands: Hx,
        ticks: Kx,
        now: rx,
        settle: vx,
        settleTone: Bx,
        onExplain: ox
      } = xx;
      const fx = xx => Math.max(0, Math.min(Ex, xx)) / Ex * 100 + "%";
      let cx = 0;
      return (0, vv.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: ox,
        children: [(0, vv.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [Hx.map((xx => {
            const Ex = {
              bottom: fx(cx),
              height: `calc(${fx(xx.upTo)} - ${fx(cx)})`
            };
            return cx = xx.upTo, (0, vv.jsx)("i", {
              className: or()("NxGaugeBand", xx.kind),
              style: Ex
            }, xx.kind)
          })), null !== rx && (0, vv.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: fx(rx)
            }
          }), void 0 !== vx && null !== vx && (0, vv.jsx)("i", {
            className: or()("NxGaugeSettle", {
              Bad: "bad" === Bx
            }),
            style: {
              bottom: fx(vx)
            }
          })]
        }), (0, vv.jsx)("span", {
          className: "NxGaugeTicks",
          children: Kx.map((xx => (0, vv.jsx)("small", {
            style: {
              bottom: fx(xx)
            },
            children: xx
          }, xx)))
        })]
      })
    }

    function wp(xx) {
      const [Ex, Hx] = (0, Kx.useState)(null), [rx, vx] = (0, Kx.useState)((() => {
        try {
          return null === window.localStorage.getItem(xx)
        } catch {
          return !1
        }
      })), Bx = (0, Kx.useRef)(null);
      (0, Kx.useEffect)((() => () => {
        null !== Bx.current && clearTimeout(Bx.current)
      }), []);
      const ox = (0, Kx.useCallback)((Ex => {
          Hx(Ex), vx(!1);
          try {
            window.localStorage.setItem(xx, "1")
          } catch {}
          null !== Bx.current && clearTimeout(Bx.current), Bx.current = setTimeout((() => {
            Bx.current = null, Hx(null)
          }), 5e3)
        }), [xx]),
        fx = (0, Kx.useCallback)(((Ex, Hx) => {
          const Kx = `${xx}:${Ex}`;
          try {
            if (null !== window.localStorage.getItem(Kx)) return;
            window.localStorage.setItem(Kx, "1")
          } catch {
            return
          }
          ox(Hx)
        }), [ox, xx]);
      return {
        explained: Ex,
        hinting: rx,
        explain: ox,
        explainOnce: fx
      }
    }

    function Dp(xx) {
      let {
        text: Ex,
        tone: Hx,
        explained: Kx
      } = xx;
      return (0, vv.jsxs)("p", {
        className: or()("NxStatus", null === Kx ? Hx : "Explain"),
        "aria-live": "polite",
        children: [null !== Kx && (0, vv.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== Kx && void 0 !== Kx ? Kx : Ex]
      })
    }
    const Fp = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Xp(xx, Ex) {
      const Hx = Number(xx[Ex]);
      return 1 === Hx || 2 === Hx || 3 === Hx ? Hx : 0
    }

    function qp(xx) {
      return !!so("reactor", xx.baf2RxNeed) || void 0 !== xx.baf2RxLayout && xx.baf2RxNeed.some((xx => {
        let [Ex, Hx] = xx;
        return Hx > 0 && Fp.includes(Ex)
      }))
    }
    const gp = "buildAFactory2Game:";

    function Vp(xx) {
      let {
        status: Ex,
        store: Hx,
        busy: Kx
      } = xx;
      const {
        t: rx
      } = (0, pr.J)();
      return function(xx) {
        return 0 !== (xx.baf2RxFlags & Ix) && (!xx.baf2RxFormed || void 0 !== xx.baf2RxLayout)
      }(Ex) ? (0, vv.jsx)(HB.m, {
        disabled: !qp(Ex) || Kx,
        onClick: () => {
          Hx.tap("fill", (() => {
            Hx.send("fill")
          }))
        },
        children: rx(void 0 !== Ex.baf2RxLayout ? `${gp}rxFillLayout` : `${gp}rxFill`)
      }) : null
    }

    function Ip(xx) {
      let {
        status: Ex,
        store: Hx,
        readOnly: rx,
        bare: vx = !1
      } = xx;
      const {
        t: Bx
      } = (0, pr.J)(), ox = Ex.baf2RxLayout, [fx, cx, Tx] = Ex.baf2RxDims, px = (0, Kx.useMemo)((() => {
        if (void 0 === ox) return 0;
        const xx = Uint8Array.from(ox, ((xx, Ex) => Xp(ox, Ex)));
        return wo([fx - 2, cx - 2, Tx - 2], xx).max
      }), [ox, fx, cx, Tx]);
      return void 0 === ox ? null : (0, vv.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!vx && (0, vv.jsx)("span", {
          className: "Baf2RxHint",
          children: Bx(`${gp}rxLayoutLine`, {
            amount: Bf(px)
          })
        }), !rx && (0, vv.jsx)(HB.f, {
          onClick: () => {
            Hx.send("layout", 0)
          },
          children: Bx(`${gp}rxLayoutHide`)
        })]
      })
    }
    const lp = "buildAFactory2Game:",
      yp = {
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

    function Up(xx) {
      let {
        id: Ex,
        title: Hx,
        body: Kx,
        bodyParams: rx,
        yes: vx,
        cancel: Bx,
        confirm: ox
      } = xx;
      const {
        t: fx
      } = (0, pr.J)();
      return (0, vv.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": Ex,
        children: [(0, vv.jsx)("h3", {
          id: Ex,
          children: fx(Hx)
        }), (0, vv.jsx)("p", {
          children: fx(Kx, rx)
        }), (0, vv.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, vv.jsx)(HB.i, {
            onClick: Bx,
            children: fx(`${lp}rxCancel`)
          }), (0, vv.jsx)(HB.W, {
            onClick: ox,
            children: fx(vx)
          })]
        })]
      })
    }

    function kp(xx) {
      const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
      return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
        Hx(xx.get())
      })))), [xx]), Ex
    }

    function Mp(xx) {
      let {
        kind: Ex,
        cap: Hx,
        busy: rx = !1,
        whyNot: vx = null,
        apart: Bx
      } = xx;
      const {
        t: ox
      } = (0, pr.J)(), [fx, cx] = (0, Kx.useState)(!1), Tx = null !== vx, px = (0, Kx.useRef)(null);
      if ((0, Kx.useEffect)((() => {
          Tx && cx(!1)
        }), [Tx]), (0, Kx.useLayoutEffect)((() => {
          var xx;
          const Ex = null === (xx = px.current) || void 0 === xx ? void 0 : xx.firstElementChild;
          Tx ? null === Ex || void 0 === Ex || Ex.setAttribute("aria-disabled", "true") : rx || null === Ex || void 0 === Ex || Ex.removeAttribute("aria-disabled")
        })), !fx || Tx) return (0, vv.jsx)("span", {
        ref: px,
        className: "Baf2RxApartWrap",
        children: (0, vv.jsx)(HB.i, {
          disabled: rx,
          className: or()({
            Baf2RxNotYet: Tx
          }),
          onClick: () => {
            vx ? vx() : cx(!0)
          },
          children: ox(`${lp}rxApart`)
        })
      });
      const hx = "battery" === Ex,
        Px = void 0 === Hx ? `${lp}batApartConfirmBodyPlan` : `${lp}batApartConfirmBody`;
      return (0, vv.jsx)(Up, {
        id: `baf2ApartTitle_${Ex}`,
        title: hx ? `${lp}batApartConfirmTitle` : `${lp}rxApartConfirmTitle`,
        body: hx ? Px : `${lp}rxApartConfirmBody`,
        bodyParams: void 0 === Hx ? void 0 : {
          cap: Hx
        },
        yes: `${lp}rxApart`,
        cancel: () => {
          cx(!1)
        },
        confirm: () => {
          cx(!1), Bx()
        }
      })
    }

    function Jp(xx) {
      let {
        mood: Ex,
        big: Hx
      } = xx;
      const Kx = yp[Ex],
        rx = [];
      return Kx.rows.forEach(((xx, Ex) => {
        for (let Hx = 0; Hx < xx.length; Hx++) "." !== xx[Hx] && rx.push((0, vv.jsx)("rect", {
          x: Hx + 1,
          y: Ex + 1,
          width: 1,
          height: 1,
          fill: "w" === xx[Hx] ? "#8fd3ff" : Kx.colour
        }, `${Hx},${Ex}`))
      })), (0, vv.jsxs)("svg", {
        className: or()("Baf2RxFace", {
          Big: Hx,
          Alarm: "alarm" === Ex
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, vv.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, vv.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), rx]
      })
    }

    function ep(xx) {
      return xv(xx, "+").replace("+", "")
    }

    function mp(xx) {
      let {
        kind: Ex,
        dims: Hx,
        cap: Kx,
        disabled: rx,
        compact: vx,
        resize: Bx
      } = xx;
      const {
        t: ox
      } = (0, pr.J)(), {
        min: fx,
        max: cx
      } = wH(Ex), Tx = Math.min(Kx, cx), px = [`${lp}rxWide`, `${lp}rxTall`, `${lp}rxDeep`], hx = {
        w: String(Hx[0]),
        h: String(Hx[1]),
        d: String(Hx[2]),
        blocks: String(vf(Ex, Hx))
      };
      return (0, vv.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, vv.jsx)("div", {
          className: "Baf2RxSteppers",
          children: Hx.map(((xx, Ex) => {
            const vx = Kx => {
                const rx = [Hx[0], Hx[1], Hx[2]];
                rx[Ex] = xx + Kx, Bx(rx)
              },
              hx = xx >= Tx;
            return (0, vv.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, vv.jsx)("button", {
                type: "button",
                "aria-label": ox(`${lp}rxSmaller`),
                disabled: rx || xx <= fx,
                onClick: () => {
                  vx(-1)
                },
                children: "\u2212"
              }), (0, vv.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [xx, (0, vv.jsx)("small", {
                  children: ox(px[Ex])
                })]
              }), (0, vv.jsx)("button", {
                type: "button",
                "aria-label": ox(`${lp}rxBigger`),
                disabled: rx || hx,
                onClick: () => {
                  vx(1)
                },
                children: hx && Kx < cx ? "\ud83d\udd12" : "+"
              })]
            }, px[Ex])
          }))
        }), !vx && (0, vv.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === Ex ? ox(`${lp}rxSizeLine`, {
            ...hx,
            water: String(rf(Hx))
          }) : ox(`${lp}batSizeLine`, hx)
        })]
      })
    }

    function Lp(xx) {
      let {
        on: Ex,
        label: Hx,
        disabled: Kx,
        locked: rx,
        pending: vx,
        toggle: Bx
      } = xx;
      return (0, vv.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": Ex,
        disabled: Kx,
        "aria-disabled": rx || void 0,
        className: or()("Baf2RxSwitch", {
          On: Ex,
          Locked: rx,
          Pending: vx
        }),
        onClick: Bx,
        children: [(0, vv.jsx)("span", {
          className: "Baf2RxKnob"
        }), Hx]
      })
    }
    const Op = "buildAFactory2Game:",
      Wp = .95;

    function ip(xx, Ex) {
      return 0 !== (xx.baf2RxFlags & Ex)
    }

    function zp(xx) {
      return "cryo" === xx ? vE.j : vE.k
    }

    function Np(xx) {
      var Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx;
      return xx.baf2RxCryo ? {
        Th: "cryo",
        usePerS: null !== (rx = xx.baf2RxCryoUse) && void 0 !== rx ? rx : 0,
        needPerS: null !== (vx = xx.baf2RxCryoNeed) && void 0 !== vx ? vx : 0,
        inPerS: null !== (Bx = xx.baf2RxCryoIn) && void 0 !== Bx ? Bx : 0,
        stored: null !== (ox = xx.baf2RxCryoStored) && void 0 !== ox ? ox : 0,
        makersShort: null !== (fx = xx.baf2RxMixersShort) && void 0 !== fx ? fx : 0,
        waterBeside: null !== (cx = xx.baf2RxWaterUse) && void 0 !== cx ? cx : 0,
        pct: xx.baf2RxWater
      } : {
        Th: "water",
        usePerS: null !== (Ex = xx.baf2RxWaterUse) && void 0 !== Ex ? Ex : 0,
        needPerS: null !== (Hx = xx.baf2RxWaterNeed) && void 0 !== Hx ? Hx : 0,
        inPerS: xx.baf2RxWaterIn,
        stored: xx.baf2RxWaterStored,
        makersShort: null !== (Kx = xx.baf2RxCondensersShort) && void 0 !== Kx ? Kx : 0,
        waterBeside: 0,
        pct: xx.baf2RxWater
      }
    }

    function Cp(xx) {
      const Ex = "running" === xx.baf2RxState || "idle" === xx.baf2RxState;
      return xx.baf2RxFormed && xx.baf2RxTarget !== xx.baf2RxThrottle && Ex ? sp(xx, xx.baf2RxTarget) : null
    }

    function sp(xx, Ex) {
      const [Hx, Kx, rx, , , , vx, , Bx] = xx.baf2RxStats, ox = ip(xx, gx), fx = Np(xx), cx = fx.pct / 100, {
        gen: Tx,
        out: px,
        load: hx
      } = function(xx, Ex, Hx, Kx) {
        const rx = Hx ? ao : 1,
          vx = Math.min(xx.fuelHeat * rx * Math.max(0, Math.min(1, Ex)), xx.size * rx);
        return {
          gen: vx,
          out: vx,
          load: Mo(vx, xx.cooling, Kx)
        }
      }({
        fuelHeat: Hx,
        cooling: Kx,
        size: rx
      }, Ex / 100, ox, cx), Px = eo(vx || no(...xx.baf2RxDims)), Zx = xx.baf2RxHeat, jx = Math.abs(hx - Zx), Yx = function(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : vE.k;
        const vx = Hx ? ao : 1,
          Bx = Math.min(xx.fuelHeat * vx * Ex / 100, xx.size * vx),
          ox = Bx,
          fx = xx.fuelHeat * vx,
          cx = xx.cooling * ko(Kx.pct / 100),
          Tx = fx > 0 && cx < xx.size * vx ? Math.floor(100 * cx / fx) : 100,
          px = Bx * rx - Kx.inPerS;
        return {
          out: ox,
          hotAbove: Tx >= 100 ? null : Math.max(0, Tx),
          waterSecs: Kx.pct >= 100 && px > 1e-6 ? Math.max(0, Kx.stored) / px : null
        }
      }({
        fuelHeat: Hx,
        cooling: Kx,
        size: rx
      }, Ex, ox, {
        pct: fx.pct,
        inPerS: fx.inPerS,
        stored: fx.stored
      }, zp(fx.Th));
      return {
        pct: Ex,
        out: px,
        coolPerS: Tx * zp(fx.Th),
        pelletsPerMin: Bx > 0 ? px / Bx * 60 : 0,
        settle: hx,
        settleS: jx > 2 ? Px * Math.log(jx / 2) : 0,
        overheatS: hx > 100 && Zx < 100 ? Px * Math.log((hx - Zx) / (hx - 100)) : null,
        hotAbove: Yx.hotAbove,
        coolantSecs: Yx.waterSecs
      }
    }

    function xh(xx) {
      return xx.baf2RxThrottle <= 0 && "running" !== xx.baf2RxState ? 0 : sp(xx, xx.baf2RxTarget).pelletsPerMin / 60
    }

    function Eh(xx, Ex) {
      if (xx <= 0 || Ex <= 0) return 0;
      const Hx = xx / Ex;
      return Hx < .25 ? 1 : Hx < .5 ? 2 : Hx < .8 ? 3 : 4
    }

    function Hh(xx, Ex) {
      const Hx = {};
      for (const [Kx, rx] of Object.entries(Ex.params)) Hx[Kx] = "time" === Kx ? Kv(xx, rx) : "amount" === Kx ? Bf(rx) : String(Math.round(rx));
      return xx(Ex.key, Hx)
    }

    function Kh(xx, Ex) {
      return {
        key: `${Op}${xx}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: Ex
      }
    }

    function rh(xx) {
      var Ex;
      const Hx = ip(xx, gx),
        Kx = "running" === xx.baf2RxState,
        rx = Wo(xx),
        vx = xx.baf2RxHeat;
      var Bx;
      if (Kx && vx > Go) return {
        key: null !== (Bx = rx.fix) && void 0 !== Bx ? Bx : `${Op}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const ox = Kx ? sp(xx, xx.baf2RxTarget).coolantSecs : null,
        fx = "cryo" === Np(xx).Th;
      if (null !== ox && ox >= 1 && ox <= 30) return Kh(fx ? "rxWarnCryo" : "rxWarnWater", "bad");
      const cx = bo(no(...xx.baf2RxDims)).waste,
        Tx = Kx ? xf(xx, cx, xh(xx)).fullInS : null;
      if (null !== Tx && Tx <= 120 && xx.baf2RxWaste >= .5 * cx) return Kh("rxWarnWaste", "warn");
      if (null !== ox && ox >= 1) return Kh(fx ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: ox
      });
      const px = "noWater" === xx.baf2RxState && vx > Go;
      if (xx.baf2RxDamage >= 1 && !px) return Kh("rxDamagedHeals", "warn", {
        pct: xx.baf2RxDamage
      });
      if (xx.baf2RxCryoCut) return Kh("rxFix_cryoCut", "warn");
      const hx = Np(xx);
      if ("noWater" === xx.baf2RxState && "cryo" === hx.Th) return Kh("noWater" === xx.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Px = rx.fix === `${Op}rxFix_scramCool` || "idle" === xx.baf2RxState && xx.baf2RxTarget <= 0;
      if (Px && xx.baf2RxFuel <= 0) return Kh("rxFix_noFuel", "warn");
      if (Px && xx.baf2RxWaterIn <= 0 && (null !== (Ex = xx.baf2RxCryoIn) && void 0 !== Ex ? Ex : 0) <= 0) return Kh("rxFix_noWater", "warn");
      const Zx = rx.fix === `${Op}rxFix_scramCool` ? zo(xx) : null;
      if (null !== Zx) return {
        key: Zx.key,
        params: {
          amount: Zx.amount
        },
        tone: "info"
      };
      if ("running" !== xx.baf2RxState && "idle" !== xx.baf2RxState && null !== rx.fix) return {
        key: rx.fix,
        params: {},
        tone: "scram" === xx.baf2RxState ? "info" : px ? "bad" : "warn"
      };
      var jx;
      if ("idle" === xx.baf2RxState && xx.baf2RxTarget <= 0) return {
        key: null !== (jx = rx.fix) && void 0 !== jx ? jx : `${Op}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Yx = xx.baf2RxCryoStarved;
      if ("cryo" === hx.Th && Yx && hx.needPerS > 0 && hx.usePerS < Wp * hx.needPerS) return Kh("noWater" === Yx ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const Sx = "cryo" === hx.Th,
        dx = hx.needPerS > 0 && hx.usePerS < Wp * hx.needPerS;
      if (Sx ? dx || hx.makersShort > 0 && hx.pct < 100 : hx.pct < 100) {
        const Ex = Sx && dx ? Math.floor(100 * hx.usePerS / hx.needPerS) : Math.min(100, hx.pct);
        if (hx.makersShort > 0) {
          return Kh(`${Sx?"rxCryoShortLine":"rxWaterShortLine"}${1===hx.makersShort?"One":""}${!Sx&&xx.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: Ex,
            count: hx.makersShort
          })
        }
        return Kh(Sx ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: Ex
        })
      }
      const Gx = function(xx) {
        const [Ex, Hx, Kx] = xx.baf2RxStats, rx = Np(xx), vx = Jo({
          fuelHeat: Ex,
          cooling: Hx,
          size: Kx
        }, "cryo" === rx.Th ? vE.c : 1, !0);
        return Math.max(0, vx * zp(rx.Th) - rx.inPerS)
      }(xx);
      if (Hx && Gx > 0) return Kh("cryo" === hx.Th ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(Gx)
      });
      if (vx >= yo) return Kh("rxHotLine", "warn");
      const ux = sp(xx, xx.baf2RxTarget);
      var ax;
      if (null !== ux.overheatS) return Kh("rxWillOverheat", "bad", {
        pct: xx.baf2RxTarget,
        time: ux.overheatS,
        safe: null !== (ax = ux.hotAbove) && void 0 !== ax ? ax : 100
      });
      if (Math.abs(ux.settle - vx) >= 3) return Kh("rxSettling", "info", {
        pct: xx.baf2RxTarget,
        heat: Math.round(ux.settle),
        time: ux.settleS
      });
      const Rx = zo(xx);
      if (null !== Rx) return {
        key: Rx.key,
        params: {
          amount: Rx.amount
        },
        tone: "info"
      };
      const tx = function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== Ex && ("running" !== Ex || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === xx.rods ? `${mo}rxLimitNoRods` : `${mo}rxLimit_${Io(xx)}`
      }({
        rods: xx.baf2RxStats[3],
        ...io(xx)
      }, xx.baf2RxState, xx.baf2RxOut >= Wp * xx.baf2RxMaxNow, !1);
      if (tx === `${Op}rxLimit_size`) {
        const [Ex, , Hx, Kx] = xx.baf2RxStats, rx = Kx > 0 && Ex > 0 ? Math.ceil(Hx / (Ex / Kx) - 1e-9) : Kx, vx = xx.baf2RxDims.every((xx => xx >= wH("reactor").max));
        if (rx < Kx) return Kh(vx ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: rx,
          have: Kx
        });
        if (vx) return Kh("rxLimit_sizeMax", "info")
      }
      return null !== tx ? {
        key: tx,
        params: {},
        tone: "info"
      } : Kh("rxSteady", "ok", {
        pct: xx.baf2RxTarget
      })
    }

    function vh(xx) {
      var Ex;
      if (xx.melted) return Kh("rxMeltedBody", "bad");
      if (-1 === xx.bad) return Kh("rxFix_noRoom", "warn");
      if (xx.bad > 0) return Kh(1 === xx.bad ? "rxBadOne" : "rxBad", "warn", {
        count: xx.bad
      });
      if (xx.left > 0) {
        const Ex = 1 === xx.left ? "One" : "";
        return Kh(xx.canFill ? `rxPlanLeft${Ex}` : `rxPlanLeftNoFill${Ex}`, "info", {
          count: xx.left
        })
      }
      if (0 === xx.rods) return Kh("rxLimitNoRods", "warn");
      const Hx = null !== (Ex = xx.idle) && void 0 !== Ex ? Ex : 0;
      return Hx > 0 ? Kh(1 === Hx ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: Hx
      }) : Kh("rxPlanReady", "ok")
    }

    function Bh(xx) {
      return Math.floor(Math.max(0, xx[1] - 1) / 2)
    }

    function oh(xx) {
      if (xx >= Fo && xx < Xo) {
        const Ex = xx - Fo;
        return {
          key: 0 === Ex ? `${Op}rxWhy_rodAlone` : 1 === Ex ? `${Op}rxWhy_rodOne` : `${Op}rxWhy_rod`,
          params: {
            count: String(Ex),
            heat: String(To * (1 + po * Ex))
          }
        }
      }
      return xx === Xo ? {
        key: `${Op}rxWhy_channel`,
        params: {
          amount: String(Po)
        }
      } : xx === qo ? {
        key: `${Op}rxWhy_deadChannel`,
        params: {}
      } : xx === go ? {
        key: `${Op}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Op}rxWhy_core`,
        params: {}
      }
    }
    const fh = "buildAFactory2Game:";

    function ch(xx, Ex) {
      return 0 !== (xx.baf2RxFlags & Ex)
    }

    function Th(xx) {
      let {
        status: Ex,
        pending: Hx,
        store: Kx,
        explain: rx
      } = xx;
      const {
        t: vx
      } = (0, pr.J)(), Bx = ch(Ex, qx), ox = Ex.baf2RxTarget, fx = Ex.baf2RxThrottle, cx = function(xx) {
        return {
          press: () => {
            xx.throttlePress()
          },
          drag: Ex => {
            xx.throttleDrag(Ex)
          },
          release: () => {
            xx.throttleRelease()
          }
        }
      }(Kx), Tx = null === (px = sp(Ex, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, px - 10),
        red: px
      };
      var px;
      return (0, vv.jsxs)("div", {
        className: or()("Baf2RxThrottle", {
          Off: Bx
        }),
        onClick: () => {
          Bx && rx(`${fh}rxWhy_startFirst`)
        },
        children: [(0, vv.jsx)("span", {
          className: "HideNarrow",
          children: vx(`${fh}rxThrottle`)
        }), (0, vv.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, vv.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: ox,
            disabled: Bx,
            style: Bx ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": vx(`${fh}rxThrottle`),
            onPointerDown: () => {
              cx.press();
              const xx = () => {
                window.removeEventListener("pointerup", xx), window.removeEventListener("pointercancel", xx), cx.release()
              };
              window.addEventListener("pointerup", xx), window.addEventListener("pointercancel", xx)
            },
            onKeyUp: cx.release,
            onChange: xx => {
              cx.drag(Number(xx.target.value))
            }
          }), (0, vv.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Tx.amber}%, #ffb020 ${Tx.amber}% ${Tx.red}%, #ff3b30 ${Tx.red}%)`
            },
            "aria-hidden": "true"
          }), (0, vv.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${fx}% + ${8*(1-fx/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, vv.jsxs)("b", {
          children: [`${ox}%`, (0, vv.jsx)("i", {
            className: or()("Baf2RxPendingDot", {
              On: Hx
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function ph(xx) {
      let {
        status: Ex
      } = xx;
      const {
        t: Hx
      } = (0, pr.J)(), Kx = sp(Ex, Ex.baf2RxTarget), rx = Np(Ex).Th, vx = Hx("cryo" === rx ? `${fh}rxRateCryo` : `${fh}rxRateWater`, {
        rate: ep(Kx.coolPerS)
      }), Bx = Hx(`${fh}rxChain`, {
        pct: String(Ex.baf2RxTarget),
        out: Bf(Kx.out),
        heat: String(Math.round(Kx.settle)),
        coolant: vx
      }), ox = null !== Kx.coolantSecs ? Kx.coolantSecs >= 1 ? Hx("cryo" === rx ? `${fh}rxThrottleCryoOut` : `${fh}rxThrottleWaterOut`, {
        time: Kv(Hx, Kx.coolantSecs)
      }) : Hx("cryo" === rx ? `${fh}rxThrottleCryoDry` : `${fh}rxThrottleWaterDry`) : null;
      return (0, vv.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Bx, null !== ox ? (0, vv.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", ox]
        }) : (0, vv.jsxs)("span", {
          children: [" \xb7 ", Hx(`${fh}rxChainPellets`, {
            amount: of(Kx.pelletsPerMin)
          })]
        })]
      })
    }

    function hh(xx) {
      let {
        view: Ex,
        store: Hx,
        explain: rx,
        explainOnce: vx
      } = xx;
      const {
        t: Bx
      } = (0, pr.J)(), {
        status: ox
      } = Ex, [fx, cx] = (0, Kx.useState)(!1), Tx = ch(ox, qx), hx = ch(ox, gx), Px = !ch(ox, lx), Zx = ox.baf2RxHeat > 100;
      return (0, vv.jsxs)(vv.Fragment, {
        children: [(0, vv.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, vv.jsx)(Th, {
            status: ox,
            pending: Ex.throttlePending,
            store: Hx,
            explain: rx
          }), (0, vv.jsx)(Lp, {
            on: hx,
            label: hx ? Bx(`${fh}rxOdLeft`, {
              time: Kv(Bx, ox.baf2RxOdLeft)
            }) : Bx(`${fh}rxOverdrive`),
            locked: Px,
            pending: 0 !== (Ex.pendingFlags & gx),
            toggle: () => {
              Px ? rx(`${fh}rxOverdriveTier`, {
                amount: String(px(13))
              }) : hx ? Hx.setFlag(gx, !1) : Ex.odConfirmed ? Hx.setFlag(gx, !0) : cx(!0)
            }
          }), Tx || Ex.startGuard ? (0, vv.jsx)(HB.u, {
            disabled: Ex.busy.has("start") || Ex.startGuard,
            onClick: () => {
              Hx.tap("start", (() => {
                Hx.setFlag(qx, !1)
              }))
            },
            children: Bx(Ex.startGuard ? `${fh}rxStarting` : `${fh}rxStart`)
          }) : (0, vv.jsx)("span", {
            className: or()("Baf2RxScram", {
              Pulse: Zx
            }),
            children: (0, vv.jsx)(HB.W, {
              onClick: () => {
                Hx.shutDown()
              },
              children: Bx(`${fh}rxScram`)
            })
          })]
        }), (0, vv.jsx)(ph, {
          status: ox
        }), fx && (0, vv.jsx)(Up, {
          id: "baf2RxOdTitle",
          title: `${fh}rxOdConfirmTitle`,
          body: `${fh}rxOdConfirmBody`,
          yes: `${fh}rxOdConfirm`,
          cancel: () => {
            cx(!1)
          },
          confirm: () => {
            cx(!1), Hx.tap("odConfirm", (() => {
              Hx.confirmOverdrive(), Hx.setFlag(gx, !0)
            })), vx(`${fh}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Ph(xx) {
      let {
        view: Ex,
        store: Hx,
        keepSize: Kx
      } = xx;
      const {
        t: rx
      } = (0, pr.J)(), {
        status: vx
      } = Ex;
      return (0, vv.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, vv.jsx)(mp, {
          kind: "reactor",
          dims: Ex.dims,
          cap: vx.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: xx => {
            Hx.resize(xx)
          }
        }), Kx ? (0, vv.jsx)(HB.i, {
          onClick: Kx,
          children: rx(`${fh}rxKeepSize`)
        }) : (0, vv.jsxs)(vv.Fragment, {
          children: [(0, vv.jsx)(Lp, {
            on: Ex.guide,
            label: rx(`${fh}rxGuide`),
            toggle: () => {
              Hx.toggleGuide()
            }
          }), ch(vx, Ux) && (0, vv.jsx)(Lp, {
            on: Ex.starter,
            label: rx(`${fh}rxStarter`),
            toggle: () => {
              Hx.toggleStarter()
            }
          }), (0, vv.jsx)(Vp, {
            status: vx,
            store: Hx,
            busy: Ex.busy.has("fill")
          })]
        })]
      })
    }

    function Zh(xx) {
      let {
        need: Ex,
        kind: Hx = "reactor",
        explain: Kx
      } = xx;
      const {
        t: rx
      } = (0, pr.J)(), vx = Ex.length <= 3, Bx = Ex.reduce(((xx, Ex) => {
        let [, Hx] = Ex;
        return xx + Hx
      }), 0);
      return (0, vv.jsxs)("div", {
        className: or()("Baf2RxParts", {
          Compact: !vx
        }),
        onClick: () => {
          Kx("battery" === Hx ? `${fh}batWhy_store` : `${fh}rxShellHint`)
        },
        children: [Bx > 0 && (0, vv.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Bx ? rx(`${fh}rxBlocksOne`) : rx(`${fh}rxBlocks`, {
            blocks: String(Bx)
          })
        }), 0 === Ex.length ? (0, vv.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: rx("battery" === Hx ? `${fh}batPartsDone` : `${fh}rxShellDone`)
        }) : Co(Ex).map((xx => {
          let [Ex, Hx, Kx] = xx;
          const Bx = function(xx) {
            const Ex = Kf[xx];
            if (void 0 === Ex) return null;
            const [Hx, Kx, rx] = Ef[Ex].colour.map((xx => Math.round(255 * xx)));
            return `rgb(${Hx}, ${Kx}, ${rx})`
          }(Ex);
          return (0, vv.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Ur.e)(rx, Ex),
            children: [(0, vv.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Bx ? {
                visibility: "hidden"
              } : {
                background: Bx
              },
              title: rx(`${fh}rxShopGhost`)
            }), (0, vv.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, vv.jsx)(Pr.e, {
                itemName: Ex,
                amount: 0
              })
            }), (0, vv.jsx)("span", {
              className: "Baf2RxChipName",
              children: vx ? `${Hx} ${ox=(0,Ur.e)(rx,Ex),ox.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Hx
            }), Kx >= Hx ? (0, vv.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, vv.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: vx ? rx(`${fh}rxShopShort`, {
                count: String(Hx - Kx)
              }) : "\u2212" + (Hx - Kx)
            })]
          }, Ex);
          var ox
        }))]
      })
    }
    const jh = "buildAFactory2Game:";

    function Yh(xx) {
      var Ex, Hx, rx, vx, Bx, ox, fx;
      let {
        store: cx,
        close: Tx
      } = xx;
      const {
        t: px
      } = (0, pr.J)(), hx = ZB(), Px = kp(cx), {
        explained: Zx,
        explain: jx
      } = wp("baf2RxExplained"), Yx = (0, Kx.useCallback)(((xx, Ex) => {
        jx(px(xx, Ex))
      }), [jx, px]), Sx = null === Px || void 0 === Px ? void 0 : Px.status, dx = !0 === (null === Sx || void 0 === Sx ? void 0 : Sx.baf2BatReadOnly), Gx = xx => {
        Sx && hx.send(Fx, Xx(Sx.baf2BatAt, xx))
      }, [ux, ax, Rx] = null !== (Ex = null === Px || void 0 === Px ? void 0 : Px.dims) && void 0 !== Ex ? Ex : [0, 0, 0], tx = Bf(null !== (Hx = null === Px || void 0 === Px ? void 0 : Px.capacity) && void 0 !== Hx ? Hx : 0), Ax = !0 === (null === Sx || void 0 === Sx ? void 0 : Sx.baf2BatFormed), bx = null !== (rx = null === Sx || void 0 === Sx ? void 0 : Sx.baf2BatStored) && void 0 !== rx ? rx : 0, Qx = Math.max(1, null !== (vx = null === Sx || void 0 === Sx ? void 0 : Sx.baf2BatIslandCap) && void 0 !== vx ? vx : 1), nx = Math.min(100, 100 * bx / Qx), wx = null === Sx || void 0 === Sx ? void 0 : Sx.baf2BatNetPerS, Dx = function(xx, Ex, Hx) {
        return Hx > 0 && Ex >= Hx ? "full" : void 0 !== xx && xx >= .05 ? "charging" : void 0 !== xx && xx <= -.05 && Ex > 0 ? "draining" : "steady"
      }(wx, bx, null !== (Bx = null === Sx || void 0 === Sx ? void 0 : Sx.baf2BatIslandCap) && void 0 !== Bx ? Bx : 0), qx = null !== (ox = null === Sx || void 0 === Sx ? void 0 : Sx.baf2BatMadePerS) && void 0 !== ox ? ox : 0, gx = null !== (fx = null === Sx || void 0 === Sx ? void 0 : Sx.baf2BatUsedPerS) && void 0 !== fx ? fx : 0;
      let Vx, Ix = {},
        lx = "info";
      if (Sx)
        if (Ax) "charging" === Dx ? (Vx = `${jh}batLine_charging`, Ix = {
          time: Kv(px, (Qx - bx) / Math.max(.05, null !== wx && void 0 !== wx ? wx : 0))
        }, lx = "ok") : "draining" === Dx ? (Vx = `${jh}batLine_draining`, Ix = {
          time: Kv(px, bx / Math.max(.05, -(null !== wx && void 0 !== wx ? wx : 0)))
        }, lx = "warn") : Vx = "full" === Dx ? `${jh}batLine_full` : bx <= 0 && gx > 0 ? `${jh}batLine_empty` : `${jh}batLine_steady`;
        else {
          var yx;
          const xx = vh({
            left: Sx.baf2BatNeed.reduce(((xx, Ex) => {
              let [, Hx] = Ex;
              return xx + Hx
            }), 0),
            bad: Sx.baf2BatBad,
            rods: 1,
            canFill: !0 === Sx.baf2BatCanFill,
            melted: !1
          });
          Vx = xx.key, Ix = {
            count: String(null !== (yx = xx.params.count) && void 0 !== yx ? yx : 0)
          }, lx = xx.tone
        }
      else Vx = `${jh}batLine_steady`;
      const Ux = Math.max(qx, gx, 1);
      return (0, vv.jsx)(EB.b, {
        close: Tx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, vv.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vv.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, vv.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, vv.jsx)(Pr.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, vv.jsxs)("div", {
                children: [(0, vv.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: px(`${jh}batTitle`)
                }), Sx && (0, vv.jsxs)("p", {
                  className: or()("Baf2RxSubtitle", {
                    good: Ax && "charging" === Dx,
                    warn: Ax && "draining" === Dx
                  }),
                  children: [ux, "\xd7", ax, "\xd7", Rx, " \xb7 ", px(Ax ? `${jh}batState_${Dx}` : `${jh}rxSubPlanShort`)]
                })]
              })]
            }), (0, vv.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Sx && !dx && (0, vv.jsx)(Mp, {
                kind: "battery",
                cap: Ax ? tx : void 0,
                busy: null === Px || void 0 === Px ? void 0 : Px.busy.has("apart"),
                apart: () => {
                  cx.tap("apart", (() => {
                    Gx("apart")
                  }))
                }
              }), (0, vv.jsx)(HB.k, {
                onClick: Tx
              })]
            })]
          }), Px && Sx && (0, vv.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, vv.jsxs)("div", {
              className: or()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Ax
              }),
              children: [(0, vv.jsx)(bp, {
                kind: "Power",
                label: px(`${jh}batMade`),
                number: Ax ? `\u26a1 ${Bf(qx)}/s` : "\u2014",
                note: px(`${jh}batMadeNote`),
                share: Ax ? qx / Ux : void 0,
                onExplain: () => {
                  Yx(`${jh}batWhy_made`)
                }
              }), (0, vv.jsx)(Qp, {
                kind: "Power",
                step: Ax ? Eh(qx, Ux) : 0,
                planned: !Ax
              }), (0, vv.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Yx(`${jh}batWhy_store`)
                },
                children: [(0, vv.jsx)(np, {
                  max: 100,
                  bands: [{
                    upTo: Ax ? nx : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, vv.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, vv.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Ax ? px(`${jh}batStoredOf`, {
                      amount: Bf(bx),
                      cap: Bf(Sx.baf2BatIslandCap)
                    }) : px(`${jh}batWillHold`, {
                      cap: tx
                    })
                  }), (0, vv.jsx)("span", {
                    children: px(`${jh}batAdds`, {
                      cap: tx
                    })
                  }), Ax && (0, vv.jsx)("small", {
                    children: px(`${jh}batBreakNote`, {
                      cap: tx
                    })
                  })]
                })]
              }), (0, vv.jsx)(Qp, {
                kind: "Power",
                step: Ax ? Eh(gx, Ux) : 0,
                planned: !Ax
              }), (0, vv.jsx)(bp, {
                kind: "Power",
                label: px(`${jh}batUsed`),
                number: Ax ? `\u26a1 ${Bf(gx)}/s` : "\u2014",
                note: px(`${jh}batUsedNote`),
                share: Ax ? gx / Ux : void 0,
                onExplain: () => {
                  Yx(`${jh}batWhy_used`)
                }
              })]
            }), (0, vv.jsx)(Dp, {
              text: px(Vx, Ix),
              tone: lx,
              explained: Zx
            }), dx ? (0, vv.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: px(`${jh}rxNotYours`)
            }) : !Ax && (0, vv.jsxs)(vv.Fragment, {
              children: [(0, vv.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, vv.jsx)(mp, {
                  kind: "battery",
                  dims: Px.dims,
                  cap: Sx.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: xx => {
                    cx.resize(xx)
                  }
                }), (0, vv.jsx)(Lp, {
                  on: Px.guide,
                  label: px(`${jh}rxGuide`),
                  toggle: () => {
                    cx.toggleGuide()
                  }
                }), Sx.baf2BatCanFill && (0, vv.jsx)(HB.m, {
                  disabled: !so("battery", Sx.baf2BatNeed) || Px.busy.has("fill"),
                  onClick: () => {
                    cx.tap("fill", (() => {
                      Gx("fill")
                    }))
                  },
                  children: px(`${jh}rxFill`)
                })]
              }), (0, vv.jsx)(Zh, {
                need: Sx.baf2BatNeed,
                kind: "battery",
                explain: Yx
              })]
            })]
          })]
        })
      })
    }
    const Sh = "buildAFactory2Game:",
      dh = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Gh(xx, Ex) {
      return xx === Do ? null : Ex ? "#4a4440" : xx < Xo ? dh[xx - Fo] : xx === Xo ? "#3fd0f0" : xx === qo ? "#2c3e4c" : "#55585e"
    }

    function uh(xx) {
      let {
        inner: Ex,
        looks: Hx,
        layer: Kx,
        setLayer: rx,
        glow: vx,
        melted: Bx,
        explain: ox
      } = xx;
      const {
        t: fx
      } = (0, pr.J)(), [cx, Tx, px] = Ex, hx = Math.max(0, Math.min(Tx - 1, Kx)), Px = [];
      for (let jx = 0; jx < px; jx++)
        for (let xx = 0; xx < cx; xx++) {
          var Zx;
          const Ex = null !== (Zx = Hx[(hx * px + jx) * cx + xx]) && void 0 !== Zx ? Zx : Do,
            Kx = Gh(Ex, Bx),
            rx = Ex >= Fo && Ex < Xo;
          Px.push(null === Kx ? (0, vv.jsx)("circle", {
            cx: xx + .5,
            cy: jx + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${xx},${jx}`) : (0, vv.jsx)("rect", {
            x: xx + .06,
            y: jx + .06,
            width: .88,
            height: .88,
            fill: Kx,
            opacity: rx && !Bx ? .5 + .5 * vx : 1,
            onClick: xx => {
              xx.stopPropagation();
              const Hx = oh(Ex);
              ox(Hx.key, Hx.params)
            }
          }, `${xx},${jx}`))
        }
      return (0, vv.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, vv.jsx)("svg", {
          className: or()("Baf2RxMapGrid", {
            Melted: Bx
          }),
          viewBox: `0 0 ${Math.max(1,cx)} ${Math.max(1,px)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": fx(`${Sh}rxWhy_core`),
          onClick: () => {
            ox(`${Sh}rxWhy_core`, {})
          },
          children: Px
        }), Tx > 1 && (0, vv.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, vv.jsx)("button", {
            type: "button",
            "aria-label": fx(`${Sh}rxLayerDown`),
            disabled: hx <= 0,
            onClick: () => {
              rx(hx - 1)
            },
            children: "\u25bc"
          }), (0, vv.jsxs)("span", {
            children: [(0, vv.jsx)("span", {
              className: "HideNarrow",
              children: fx(`${Sh}rxLayer`, {
                n: String(hx + 1),
                of: String(Tx)
              })
            }), (0, vv.jsx)("span", {
              className: "ShowNarrow",
              children: fx(`${Sh}rxLayerShort`, {
                n: String(hx + 1),
                of: String(Tx)
              })
            })]
          }), (0, vv.jsx)("button", {
            type: "button",
            "aria-label": fx(`${Sh}rxLayerUp`),
            disabled: hx >= Tx - 1,
            onClick: () => {
              rx(hx + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const ah = "buildAFactory2Game:",
      Rh = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: uo,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: Oo,
        kind: "red"
      }],
      th = [50, uo, 100];

    function Ah(xx) {
      let {
        stats: Ex,
        t: Hx,
        explain: Kx
      } = xx;
      const rx = Io(Ex),
        vx = Math.max(1, Ex.fuelHeat, Ex.cooling, Ex.size),
        Bx = [
          ["fuel", `${ah}rxBarRods`, Ex.fuelHeat],
          ["cooling", `${ah}rxBarCooling`, Ex.cooling],
          ["size", `${ah}rxBarSize`, Ex.size]
        ];
      return (0, vv.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          Kx(`${ah}rxWhy_bars`)
        },
        children: [(0, vv.jsx)("span", {
          className: "Baf2RxMostLine",
          children: Hx(`${ah}rxMost`, {
            amount: Bf(Math.min(Ex.fuelHeat, Ex.cooling, Ex.size))
          })
        }), (0, vv.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Bx.map((xx => {
            let [Ex, Kx, Bx] = xx;
            return (0, vv.jsxs)("span", {
              className: or()("Baf2RxMostBar", Ex, {
                Low: Ex === rx
              }),
              children: [(0, vv.jsx)("small", {
                children: Hx(Kx)
              }), (0, vv.jsx)("i", {
                children: (0, vv.jsx)("b", {
                  style: {
                    width: 100 * Bx / vx + "%"
                  }
                })
              })]
            }, Ex)
          }))
        })]
      })
    }

    function bh(xx) {
      var Ex;
      let {
        view: Hx,
        heat: rx,
        settle: vx,
        settleLine: Bx,
        settleBad: ox,
        explain: fx
      } = xx;
      const {
        t: cx
      } = (0, pr.J)(), {
        status: Tx
      } = Hx, px = Tx.baf2RxAt.join(","), [hx, Px] = (0, Kx.useState)((() => Bh(Hx.inner)));
      (0, Kx.useEffect)((() => {
        Px(Bh(Hx.inner))
      }), [px, Hx.inner[1]]);
      const Zx = null !== (Ex = Hx.plan) && void 0 !== Ex ? Ex : io(Tx),
        jx = Hx.plan ? Hx.plan.powerPerUnit : Tx.baf2RxStats[8],
        Yx = null === rx ? null : "alarm" === (Sx = Lo(Tx)) ? "red" : "hot" === Sx ? "hot" : "warm" === Sx ? "warm" : "cold";
      var Sx;
      const dx = !Tx.baf2RxFormed && function(xx, Ex) {
          return 0 !== (xx.baf2RxFlags & Ex)
        }(Tx, Vx),
        Gx = Tx.baf2RxDamage,
        ux = Tx.baf2RxDamageTrend;
      return (0, vv.jsxs)("div", {
        className: or()("Baf2RxCore", null !== Yx && void 0 !== Yx ? Yx : "plan"),
        children: [(0, vv.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, vv.jsx)(uh, {
            inner: Hx.inner,
            looks: Hx.looks,
            layer: hx,
            setLayer: Px,
            glow: Tx.baf2RxFormed ? Tx.baf2RxThrottle / 100 : 1,
            melted: dx,
            explain: fx
          }), (0, vv.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              fx(`${ah}rxWhy_heat`)
            },
            children: [null !== rx ? (0, vv.jsxs)(vv.Fragment, {
              children: [(0, vv.jsx)("b", {
                children: cx(`${ah}rxHeatPct`, {
                  pct: String(rx)
                })
              }), (0, vv.jsx)("span", {
                className: or()("Baf2RxBand", Yx),
                children: cx(`${ah}rxBand_${Yx}`)
              })]
            }) : (0, vv.jsx)("b", {
              children: cx(`${ah}rxHeat`)
            }), null !== Bx && (0, vv.jsx)("span", {
              className: or()("Baf2RxSettle", {
                Bad: ox
              }),
              children: Bx
            }), Gx >= 1 && (0, vv.jsxs)("span", {
              className: or()("Baf2RxDamage", ux),
              children: [cx(`${ah}rxDamageLine`, {
                pct: String(Gx)
              }), " \xb7 ", cx(`${ah}rxDamage_${ux}`), (0, vv.jsx)("i", {
                children: (0, vv.jsx)("b", {
                  style: {
                    width: `${Math.min(100,Gx)}%`
                  }
                })
              })]
            })]
          }), (0, vv.jsx)(np, {
            max: Oo,
            bands: Rh,
            ticks: th,
            now: rx,
            settle: vx,
            settleTone: ox ? "bad" : null,
            onExplain: () => {
              fx(`${ah}rxWhy_heat`)
            }
          })]
        }), (0, vv.jsx)(Ah, {
          stats: Zx,
          t: cx,
          explain: fx
        }), jx > 0 && (0, vv.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            fx(`${ah}rxWhy_perPellet`)
          },
          children: cx(`${ah}rxPerPellet`, {
            amount: Bf(jx)
          })
        })]
      })
    }

    function Qh(xx, Ex) {
      var Hx;
      if (!xx.baf2RxStore) return {
        note: Ex(`${ah}rxUpTo`, {
          amount: Bf(xx.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [Kx, rx] = xx.baf2RxStore, vx = rx > 0 ? Kx / rx : 0, Bx = String(Math.floor(100 * vx)), ox = null !== (Hx = xx.baf2RxStoreNetPerS) && void 0 !== Hx ? Hx : 0, fx = function(xx) {
        var Ex, Hx;
        const [Kx, rx] = null !== (Ex = xx.baf2RxStore) && void 0 !== Ex ? Ex : [0, 0], vx = null !== (Hx = xx.baf2RxStoreNetPerS) && void 0 !== Hx ? Hx : 0;
        return rx > 0 && Kx >= rx - 1 ? "running" === xx.baf2RxState ? `${Op}rxStoreFull` : `${Op}rxStoreFullOnly` : vx > .05 ? `${Op}rxStoreLine` : vx < -.05 ? "running" === xx.baf2RxState ? `${Op}rxStoreUsesMore` : `${Op}rxStoreDraining` : `${Op}rxStorePct`
      }(xx);
      return {
        note: Ex(fx, fx === `${ah}rxStoreLine` ? {
          pct: Bx,
          time: Kv(Ex, (rx - Kx) / ox)
        } : {
          pct: Bx
        }),
        share: vx
      }
    }

    function nh(xx) {
      let {
        view: Ex,
        explain: Hx,
        preview: Kx
      } = xx;
      const {
        t: rx
      } = (0, pr.J)(), {
        status: vx
      } = Ex, Bx = bo(no(...Ex.dims)), ox = xh(vx), fx = Math.min(Math.round(vx.baf2RxFuel), Bx.fuel), cx = "running" === vx.baf2RxState, Tx = cx ? Eh(vx.baf2RxOut, vx.baf2RxMaxNow) : 0, px = function(xx, Ex, Hx) {
        const Kx = Np(xx),
          rx = "cryo" === Kx.Th,
          vx = Hx ? Hx.coolantSecs : Kx.pct >= 100 && xx.baf2RxOut >= 1 ? sp(xx, xx.baf2RxThrottle).coolantSecs : null;
        let Bx, ox = !1;
        if (Kx.pct < 100) {
          const Hx = 1 === Kx.makersShort,
            vx = !rx && xx.baf2RxCryoOpen ? "OrCryo" : "";
          Bx = Kx.makersShort > 0 ? Ex(rx ? `${ah}rxCryoAddMixer${Hx?"":"s"}` : `${ah}rxWaterAddCondenser${Hx?"":"s"}${vx}`, {
            count: String(Kx.makersShort)
          }) : Ex(`${ah}rxWaterNeeds`, {
            rate: ep(Kx.needPerS)
          })
        } else if (null !== vx) Bx = Ex(`${ah}rxWaterRunsOut`, {
          time: Kv(Ex, vx)
        });
        else if (Kx.waterBeside > 0) Bx = Ex(`${ah}rxCryoPlusWater`, {
          rate: ep(Kx.waterBeside)
        });
        else {
          const xx = function(xx) {
            return xx.inPerS <= 0 ? "rxWaterNoSupply" : xx.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(Kx);
          ox = "rxWaterNoSupply" === xx, Bx = Ex(`${ah}${xx}`, {
            amount: Bf(Kx.stored)
          })
        }
        return {
          kind: rx ? "Cryo" : "Water",
          label: Ex(rx ? `${ah}rxCryo` : `${ah}rxWater`),
          number: `${ep(Kx.usePerS)}/s`,
          preview: Hx ? `${ep(Hx.coolPerS)}/s` : null,
          note: Bx,
          tone: "noWater" === xx.baf2RxState ? "danger" : ox ? "warn" : (fx = Kx.pct, cx = vx, fx < 100 ? "danger" : null === cx ? null : cx < 300 ? "danger" : "warn"),
          share: Kx.pct / 100,
          why: rx ? `${ah}rxWhy_cryo` : `${ah}rxWhy_water`,
          short: Kx.pct < 100
        };
        var fx, cx
      }(vx, rx, Kx), hx = xf(vx, Bx.waste, ox), Px = Qh(vx, rx), Zx = sp(vx, vx.baf2RxTarget), jx = cx && Math.abs(Zx.settle - vx.baf2RxHeat) >= 3, Yx = Kx ? Kx.pelletsPerMin / 60 : null;
      return (0, vv.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, vv.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vv.jsx)(bp, {
            kind: "Fuel",
            label: rx(`${ah}rxFuel`),
            number: String(fx),
            preview: null !== Yx && Yx > 0 && vx.baf2RxFuel > 0 ? Kv(rx, vx.baf2RxFuel / Yx) : null,
            note: vx.baf2RxFuel <= 0 ? rx(`${ah}rxFuelEmpty`) : ox > 0 ? rx(`${ah}rxFuelLeft`, {
              time: Kv(rx, vx.baf2RxFuel / ox)
            }) : rx(1 === fx ? `${ah}rxFuelPellet` : `${ah}rxFuelPellets`),
            tone: "noFuel" === vx.baf2RxState ? "danger" : vx.baf2RxFuel < 2 ? "warn" : null,
            share: vx.baf2RxFuel / Bx.fuel,
            onExplain: () => {
              Hx(`${ah}rxWhy_fuel`)
            }
          }), (0, vv.jsx)(bp, {
            kind: px.kind,
            label: px.label,
            number: px.number,
            preview: px.preview,
            note: px.note,
            tone: px.tone,
            share: px.share,
            onExplain: () => {
              Hx(px.why)
            }
          })]
        }), (0, vv.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vv.jsx)(Qp, {
            kind: "Fuel",
            step: Tx,
            short: "noFuel" === vx.baf2RxState
          }), (0, vv.jsx)(Qp, {
            kind: px.kind,
            step: Tx,
            short: px.short || "noWater" === vx.baf2RxState
          })]
        }), (0, vv.jsx)(bh, {
          view: Ex,
          heat: vx.baf2RxHeat,
          settle: Math.min(Oo, Zx.settle),
          settleLine: jx ? rx(`${ah}rxHeatSettles`, {
            pct: String(Math.round(Zx.settle)),
            time: Kv(rx, Zx.settleS)
          }) : null,
          settleBad: Zx.settle > 100,
          explain: Hx
        }), (0, vv.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vv.jsx)(Qp, {
            kind: "Power",
            step: Tx
          }), (0, vv.jsx)(Qp, {
            kind: "Waste",
            step: cx && vx.baf2RxFuel - vx.baf2RxPu > 0 ? Tx : 0,
            short: hx.full
          })]
        }), (0, vv.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vv.jsx)(bp, {
            kind: "Power",
            label: rx(`${ah}rxPowerOut`),
            number: `\u26a1 ${Bf(vx.baf2RxOut)}/s`,
            preview: Kx ? Bf(Kx.out) : null,
            note: Px.note,
            share: Px.share,
            onExplain: () => {
              Hx(`${ah}rxWhy_power`)
            }
          }), (0, vv.jsx)(bp, {
            kind: "Waste",
            label: rx(`${ah}rxWaste`),
            number: `${Math.floor(vx.baf2RxWaste)}/${Bx.waste}`,
            note: hx.full ? rx(`${ah}rxWasteFull`) : null !== hx.fullInS ? rx(`${ah}rxWasteFullIn`, {
              time: Kv(rx, hx.fullInS)
            }) : rx(`${ah}rxWasteSpent`),
            tone: "wasteFull" === vx.baf2RxState ? "danger" : hx.full ? "warn" : null,
            share: vx.baf2RxWaste / Bx.waste,
            onExplain: () => {
              Hx(`${ah}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function wh(xx) {
      let {
        view: Ex,
        explain: Hx
      } = xx;
      const {
        t: Kx
      } = (0, pr.J)(), rx = Ex.plan;
      if (!rx) return null;
      const vx = rx.fuelHeat <= 0 ? null : rx.cooling > 0 ? Math.min(Oo, 100 * rx.fuelHeat / rx.cooling) : Oo,
        Bx = Kx(`${ah}rxPlanAtFull`);
      return (0, vv.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, vv.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vv.jsx)(bp, {
            kind: "Fuel",
            label: Kx(`${ah}rxFuel`),
            number: Kx(`${ah}rxPlanPerMin`, {
              amount: of(rx.pelletsPerMin)
            }),
            note: Kx(`${ah}rxPlanPellets`),
            onExplain: () => {
              Hx(`${ah}rxWhy_fuel`)
            }
          }), (0, vv.jsx)(bp, {
            kind: "Water",
            label: Kx(`${ah}rxWater`),
            number: `${ep(rx.waterPerS)}/s`,
            note: Ex.status.baf2RxCryoOpen && rx.waterPerS > 0 ? Kx(`${ah}rxPlanOrCryo`, {
              rate: ep(Jo(rx, vE.c) * vE.j)
            }) : Bx,
            onExplain: () => {
              Hx(`${ah}rxWhy_water`)
            }
          })]
        }), (0, vv.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vv.jsx)(Qp, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, vv.jsx)(Qp, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, vv.jsx)(bh, {
          view: Ex,
          heat: null,
          settle: vx,
          settleLine: null === vx ? null : Kx(`${ah}rxPlanHeat`, {
            pct: String(Math.round(vx))
          }),
          settleBad: null !== vx && vx > 100,
          explain: Hx
        }), (0, vv.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vv.jsx)(Qp, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, vv.jsx)(Qp, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, vv.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vv.jsx)(bp, {
            kind: "Power",
            label: Kx(`${ah}rxPowerOut`),
            number: `\u26a1 ${Bf(rx.max)}/s`,
            note: Bx,
            onExplain: () => {
              Hx(`${ah}rxWhy_power`)
            }
          }), (0, vv.jsx)(bp, {
            kind: "Waste",
            label: Kx(`${ah}rxWaste`),
            number: Kx(`${ah}rxPlanPerMin`, {
              amount: of(rx.pelletsPerMin)
            }),
            note: Kx(`${ah}rxWasteSpent`),
            onExplain: () => {
              Hx(`${ah}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Dh = "buildAFactory2Game:";

    function Fh(xx, Ex) {
      return 0 !== (xx.baf2RxFlags & Ex)
    }

    function Xh(xx) {
      var Ex, Hx;
      let {
        store: rx,
        close: vx
      } = xx;
      const {
        t: Bx
      } = (0, pr.J)(), ox = kp(rx), {
        explained: fx,
        hinting: cx,
        explain: Tx,
        explainOnce: px
      } = wp("baf2RxExplained"), hx = (0, Kx.useCallback)(((xx, Ex) => {
        Tx(Bx(xx, Ex))
      }), [Tx, Bx]), Px = (0, Kx.useCallback)(((xx, Ex) => {
        px(xx, Bx(xx, Ex))
      }), [px, Bx]), [Zx, jx] = (0, Kx.useState)(!1), [Yx, Sx] = (0, Kx.useState)(!1), dx = null === ox || void 0 === ox ? void 0 : ox.status, Gx = null === dx || void 0 === dx ? void 0 : dx.baf2RxAt.join(","), ux = !0 === (null === dx || void 0 === dx ? void 0 : dx.baf2RxFormed);
      (0, Kx.useEffect)((() => {
        Sx(!1), jx(!1)
      }), [Gx, ux]), (0, Kx.useEffect)((() => () => {
        rx.closed()
      }), [rx]);
      const ax = void 0 !== dx && Fh(dx, yx),
        Rx = dx ? ux ? Lo(dx) : null !== ox && void 0 !== ox && ox.plan ? function(xx, Ex) {
          if (xx <= 0) return "off";
          if (Ex <= 0) return "alarm";
          const Hx = 100 * xx / Ex;
          return Hx < 50 ? "calm" : Hx < yo ? "warm" : Hx <= 100 ? "hot" : "alarm"
        }(ox.plan.fuelHeat, ox.plan.cooling) : "off" : "off",
        tx = dx ? Wo(dx) : null,
        Ax = ox ? ux ? rh(ox.status) : function(xx) {
          var Ex, Hx;
          const {
            status: Kx
          } = xx;
          return vh({
            left: Kx.baf2RxNeed.reduce(((xx, Ex) => {
              let [, Hx] = Ex;
              return xx + Hx
            }), 0),
            bad: Kx.baf2RxBad,
            rods: null !== (Ex = null === (Hx = xx.plan) || void 0 === Hx ? void 0 : Hx.rods) && void 0 !== Ex ? Ex : 0,
            canFill: Fh(Kx, Ix),
            melted: Fh(Kx, Vx),
            idle: xx.looks.reduce(((xx, Ex) => xx + (Ex === qo ? 1 : 0)), 0)
          })
        }(ox) : null,
        bx = cx && null !== Ax && ("ok" === Ax.tone || "info" === Ax.tone),
        Qx = dx ? function(xx) {
          const Ex = 0 !== (xx.baf2RxFlags & qx),
            Hx = xx.baf2RxHeat < Ro;
          return 0 !== (xx.baf2RxFlags & Vx) || Hx && (Ex || !xx.baf2RxFormed) ? null : xx.baf2RxFormed && !Ex ? {
            key: `${mo}rxApartScram`,
            params: {}
          } : {
            key: `${mo}rxApartCooling`,
            params: {
              pct: String(Ro)
            }
          }
        }(dx) : null,
        [nx, wx, Dx] = null !== (Ex = null === ox || void 0 === ox ? void 0 : ox.dims) && void 0 !== Ex ? Ex : [0, 0, 0],
        Fx = `${nx}\xd7${wx}\xd7${Dx}`;
      return (0, vv.jsx)(EB.b, {
        close: vx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, vv.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vv.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, vv.jsx)(Jp, {
                mood: Rx
              }), (0, vv.jsxs)("div", {
                children: [(0, vv.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Bx(`${Dh}rxTitle`)
                }), ox && (0, vv.jsxs)("p", {
                  className: or()("Baf2RxSubtitle", ux && (null === tx || void 0 === tx ? void 0 : tx.tone)),
                  children: [ux && !ax ? (0, vv.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Bx(`${Dh}rxChangeSize`),
                    onClick: () => {
                      if (!dx) return;
                      const xx = Fh(dx, qx);
                      var Ex;
                      (Ex = {
                        scram: xx,
                        heat: dx.baf2RxHeat
                      }).scram && Ex.heat < Ro ? jx(!0) : hx(xx ? `${Dh}rxResizeCooling` : `${Dh}rxResizeHot`, {
                        pct: String(Ro)
                      })
                    },
                    children: [Fx, " \u270e"]
                  }) : Fx, " \xb7 ", Bx(ux ? null !== (Hx = null === tx || void 0 === tx ? void 0 : tx.label) && void 0 !== Hx ? Hx : `${Dh}rxState_running` : `${Dh}rxSubPlanShort`)]
                })]
              })]
            }), (0, vv.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [ox && !ax && (0, vv.jsx)(Mp, {
                kind: "reactor",
                busy: ox.busy.has("apart"),
                whyNot: Qx ? () => {
                  hx(Qx.key, Qx.params)
                } : null,
                apart: () => {
                  rx.tap("apart", (() => {
                    rx.send("apart")
                  }))
                }
              }), (0, vv.jsx)(HB.k, {
                onClick: vx
              })]
            })]
          }), ox && Ax && (0, vv.jsxs)("div", {
            className: "Baf2RxBody",
            children: [ux ? (0, vv.jsx)(nh, {
              view: ox,
              explain: hx,
              preview: Cp(ox.status)
            }) : (0, vv.jsx)(wh, {
              view: ox,
              explain: hx
            }), (0, vv.jsx)(Dp, {
              text: bx ? `${Hh(Bx,Ax)} ${Bx(`${Dh}rxTapHint`)}` : Hh(Bx, Ax),
              tone: Ax.tone,
              explained: fx
            }), ax ? (0, vv.jsxs)(vv.Fragment, {
              children: [(0, vv.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Bx(`${Dh}rxNotYours`)
              }), (0, vv.jsx)(Ip, {
                status: ox.status,
                store: rx,
                readOnly: !0
              })]
            }) : ux && !Yx ? (0, vv.jsxs)(vv.Fragment, {
              children: [(0, vv.jsx)(hh, {
                view: ox,
                store: rx,
                explain: hx,
                explainOnce: Px
              }), void 0 !== ox.status.baf2RxLayout && qp(ox.status) && (0, vv.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, vv.jsx)(Ip, {
                  status: ox.status,
                  store: rx,
                  readOnly: !1,
                  bare: !0
                }), (0, vv.jsx)(Vp, {
                  status: ox.status,
                  store: rx,
                  busy: ox.busy.has("fill")
                })]
              })]
            }) : (0, vv.jsxs)(vv.Fragment, {
              children: [(0, vv.jsx)(Ph, {
                view: ox,
                store: rx,
                keepSize: ux ? () => {
                  Sx(!1)
                } : void 0
              }), No(ox.dims, ox.status.baf2RxDims) && (0, vv.jsx)(Zh, {
                need: ox.status.baf2RxNeed,
                explain: hx
              }), (0, vv.jsx)(Ip, {
                status: ox.status,
                store: rx,
                readOnly: !1
              })]
            }), Zx && (0, vv.jsx)(Up, {
              id: "baf2ResizeTitle",
              title: `${Dh}rxResizeConfirmTitle`,
              body: `${Dh}rxResizeConfirmBody`,
              yes: `${Dh}rxChangeSize`,
              cancel: () => {
                jx(!1)
              },
              confirm: () => {
                jx(!1), Sx(!0)
              }
            })]
          })]
        })
      })
    }
    class qh {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(xx) {
        this.view = xx;
        for (const Ex of this.listeners) Ex()
      }
      get() {
        return this.view
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function gh(xx) {
      let {
        requests: Ex,
        store: Hx,
        power: rx,
        water: vx,
        reactor: Bx,
        battery: ox,
        collider: fx,
        terminal: cx,
        quests: Tx,
        tutorial: px,
        close: hx,
        leave: Px,
        askIslands: Zx,
        showCore: jx,
        openSocial: Yx
      } = xx;
      const {
        userContext: Sx
      } = (0, fo.c)(), dx = oo.featureFlags.useSocialFeatures && Sx.isLoggedIn(), [Gx, ux] = (0, Kx.useState)((() => Hx.get()));
      (0, Kx.useEffect)((() => Hx.subscribe((() => {
        ux(Hx.get())
      }))), [Hx]);
      const ax = "islands" === (null === Gx || void 0 === Gx ? void 0 : Gx.kind) ? Gx.backToCore : void 0;
      return (0, vv.jsxs)(eB, {
        requests: Ex,
        children: ["core" === (null === Gx || void 0 === Gx ? void 0 : Gx.kind) && (0, vv.jsx)(mT, {
          view: Gx.core,
          close: hx,
          askIslands: Zx
        }), "dropMap" === (null === Gx || void 0 === Gx ? void 0 : Gx.kind) && (0, vv.jsx)(iT, {
          message: Gx.dropMap,
          quests: Tx,
          close: hx,
          leave: Px
        }), "islands" === (null === Gx || void 0 === Gx ? void 0 : Gx.kind) && (0, vv.jsx)(hp, {
          message: Gx.islands,
          arrivedAtMs: Gx.arrivedAtMs,
          close: ax ? () => {
            jx(ax)
          } : hx,
          leave: Px,
          openSocial: dx ? Yx : null
        }), "quests" === (null === Gx || void 0 === Gx ? void 0 : Gx.kind) && (0, vv.jsx)(cT, {
          store: Tx,
          tutorial: px,
          close: hx
        }), "transfer" === (null === Gx || void 0 === Gx ? void 0 : Gx.kind) && (0, vv.jsx)(Fc, {
          message: Gx.transfer,
          arrivedAtMs: Gx.arrivedAtMs,
          close: hx,
          leave: Px
        }), "power" === (null === Gx || void 0 === Gx ? void 0 : Gx.kind) && (0, vv.jsx)(TB, {
          store: rx,
          close: hx
        }), "water" === (null === Gx || void 0 === Gx ? void 0 : Gx.kind) && (0, vv.jsx)(JB, {
          store: vx,
          close: hx
        }), "reactor" === (null === Gx || void 0 === Gx ? void 0 : Gx.kind) && (0, vv.jsx)(Xh, {
          store: Bx,
          close: hx
        }), "battery" === (null === Gx || void 0 === Gx ? void 0 : Gx.kind) && (0, vv.jsx)(Yh, {
          store: ox,
          close: hx
        }), "collider" === (null === Gx || void 0 === Gx ? void 0 : Gx.kind) && (0, vv.jsx)(Lf, {
          store: fx,
          close: hx
        }), "terminal" === (null === Gx || void 0 === Gx ? void 0 : Gx.kind) && (0, vv.jsx)(Ap, {
          store: cx,
          close: hx,
          send: xx => {
            Ex.send(BE, xx)
          }
        })]
      })
    }
    var Vh = Hx(64284);

    function Ih(xx, Ex) {
      return xx.distSq - Ex.distSq
    }
    class lh {
      constructor() {
        this.list = [], this.pool = []
      }
      add(xx, Ex, Hx, Kx) {
        let rx = this.pool[this.list.length];
        rx || (rx = {
          x: 0,
          y: 0,
          distSq: 0,
          element: Ex,
          liftRem: Hx,
          dot: Kx
        }, this.pool.push(rx)), rx.x = xx.x, rx.y = xx.y, rx.distSq = xx.distSq, rx.element = Ex, rx.liftRem = Hx, rx.dot = Kx, this.list.push(rx)
      }
    }
    class yh {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = xx, this.sizes = new WeakMap, this.observer = new ResizeObserver((xx => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const Ex of xx) {
            const xx = Ex.borderBoxSize[0];
            "dot" !== Ex.target.dataset.crowded && 0 !== xx.inlineSize && 0 !== xx.blockSize && this.sizes.set(Ex.target, {
              width: xx.inlineSize,
              height: xx.blockSize
            })
          }
        })), this.remPx = 16, this.Ap = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.pG = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.pG)
      }
      observe(xx) {
        this.observer.observe(xx)
      }
      unobserve(xx) {
        this.observer.unobserve(xx)
      }
      run(xx) {
        const Ex = xx.list;
        Ex.sort(Ih);
        const Hx = this.pxPerVw,
          Kx = this.pxPerVh;
        this.Ap.length = 0, this.hud && this.Ap.push(...this.hud.boxes(performance.now()));
        for (const vx of Ex) {
          var rx;
          const xx = this.sizes.get(vx.element);
          let Ex = "no";
          if (xx && xx.width > 0) {
            const rx = vx.x * Hx,
              Bx = vx.y * Kx - vx.liftRem * this.remPx;
            this.fit(rx, Bx, xx.width, xx.height) || (Ex = vx.dot && this.fit(rx, Bx, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (rx = vx.element.dataset.crowded) && void 0 !== rx ? rx : "no") !== Ex && ("no" === Ex ? delete vx.element.dataset.crowded : vx.element.dataset.crowded = Ex), "hidden" !== Ex && (0, Vh.b)(vx.element, vx.x, vx.y)
        }
        Ex.length = 0
      }
      fit(xx, Ex, Hx, Kx) {
        const rx = xx - Hx / 2,
          vx = xx + Hx / 2,
          Bx = Ex - Kx,
          ox = this.Ap;
        for (let fx = 0; fx < ox.length; fx += 4)
          if (rx < ox[fx + 1] - 2 && vx > ox[fx] + 2 && Bx < ox[fx + 3] - 2 && Ex > ox[fx + 2] + 2) return !1;
        return ox.push(rx, vx, Bx, Ex), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.pG)
      }
    }
    const Uh = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class kh {
      constructor() {
        this.cards = Uh.map((xx => document.getElementsByClassName(xx))), this.watched = Uh.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(xx) {
        xx - this.refreshedAt > 1e3 && (this.refreshedAt = xx, this.stale = !0);
        for (let Hx = 0; Hx < this.cards.length; Hx++) {
          var Ex;
          const xx = null !== (Ex = this.cards[Hx][0]) && void 0 !== Ex ? Ex : null;
          xx !== this.watched[Hx] && this.watch(Hx, xx)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let xx = 0; xx < this.watched.length; xx++) this.watch(xx, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const xx = this.list;
        xx.length = 0;
        for (const Ex of this.watched) {
          if (!Ex || Ex.closest(".NoRoom")) continue;
          const Hx = Ex.getBoundingClientRect();
          let Kx = Hx.top,
            rx = Hx.bottom;
          if (Ex === this.watched[0] && this.hud) {
            const xx = this.hud.getBoundingClientRect();
            Kx = Math.max(Kx, xx.top), rx = Math.min(rx, xx.bottom)
          }
          Hx.width > 0 && rx > Kx && xx.push(Hx.left, Hx.right, Kx, rx)
        }
      }
      watch(xx, Ex) {
        const Hx = this.watched[xx];
        var Kx, rx;
        (Hx && this.sizes.unobserve(Hx), this.watched[xx] = Ex, this.stale = !0, Ex && this.sizes.observe(Ex), 0 === xx) && (null === (Kx = this.hud) || void 0 === Kx || Kx.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (rx = null === Ex || void 0 === Ex ? void 0 : Ex.closest(".Baf2QuestHud")) && void 0 !== rx ? rx : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var Mh = Hx(64291);
    class Jh {
      constructor(xx) {
        this.onElement = xx, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(xx) {
        const Ex = [];
        for (let Hx = 0; Hx + 4 < xx.length; Hx += 5) {
          const Kx = [xx[Hx], xx[Hx + 1], xx[Hx + 2]];
          Ex.push({
            key: Kx.join(","),
            pos: Kx,
            status: mK[xx[Hx + 3]],
            kind: SE[xx[Hx + 4]]
          })
        }
        this.markers = Ex, this.keys = new Set(Ex.map((xx => {
          let {
            key: Ex
          } = xx;
          return Ex
        }))), this.notify()
      }
      covers(xx) {
        return this.keys.has(xx)
      }
      get() {
        return this.markers
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      bind(xx) {
        let Ex = this.refs.get(xx);
        return Ex || (Ex = Ex => {
          const Hx = this.elements.get(xx);
          var Kx, rx;
          Hx && (null === (Kx = this.onElement) || void 0 === Kx || Kx.call(this, Hx, !1));
          Ex ? (this.elements.set(xx, Ex), null === (rx = this.onElement) || void 0 === rx || rx.call(this, Ex, !0)) : (this.elements.delete(xx), this.refs.delete(xx))
        }, this.refs.set(xx, Ex)), Ex
      }
      onAfterRender(xx, Ex, Hx) {
        for (const Kx of this.markers) {
          const rx = this.elements.get(Kx.key);
          if (!rx) continue;
          const vx = (0, Mh.c)(rx, xx, Ex, Kx.pos, 1.05, 24);
          vx && Hx.add(vx, rx, .45, !0)
        }
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
    }
    const eh = {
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
    const mh = (0, Kx.memo)((function(xx) {
        let {
          status: Ex,
          kind: Hx,
          bindRef: Kx
        } = xx;
        const {
          t: rx
        } = (0, pr.J)(), vx = function(xx, Ex) {
          var Hx;
          if ("noFuel" === xx) {
            var Kx, rx;
            const xx = null === (Kx = tE[Ex]) || void 0 === Kx || null === (rx = Kx.fuels) || void 0 === rx ? void 0 : rx.find((xx => OE.includes(xx)));
            return null !== xx && void 0 !== xx ? xx : eh.noFuel
          }
          return void 0 !== (null === (Hx = tE[Ex]) || void 0 === Hx ? void 0 : Hx.cryoMade) ? "noOutlet" === xx ? "Fluid Pipe" : "noInput" === xx ? "Biomass" : eh[xx] : eh[xx]
        }(Ex, Hx);
        return (0, vv.jsxs)("div", {
          className: or()("Baf2StallMarker", Ex),
          ref: Kx,
          hidden: !0,
          children: [vx && (0, vv.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, vv.jsx)(Pr.e, {
              itemName: vx,
              amount: 0
            })
          }), (0, vv.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === Ex ? "?" : "!"
          }), (0, vv.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: rx(`buildAFactory2Game:stallTag_${Ex}`)
          })]
        })
      })),
      Lh = (0, Kx.memo)((function(xx) {
        let {
          controller: Ex
        } = xx;
        const [Hx, rx] = (0, Kx.useState)((() => Ex.get()));
        return (0, Kx.useEffect)((() => (rx(Ex.get()), Ex.subscribe((() => {
          rx(Ex.get())
        })))), [Ex]), (0, vv.jsx)("div", {
          className: "Baf2StallMarkers",
          children: Hx.map((xx => (0, vv.jsx)(mh, {
            status: xx.status,
            kind: xx.kind,
            bindRef: Ex.bind(xx.key)
          }, xx.key)))
        })
      })),
      Oh = vH.k + 150;
    class Wh {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(xx, Ex) {
        const Hx = Ex - xx;
        null === this.offset || Hx < this.offset ? this.offset = Hx : this.offset = Math.min(Hx, this.offset + .02 * (Ex - this.sampledAt)), this.sampledAt = Ex
      }
      toLocal(xx) {
        var Ex;
        return xx + (null !== (Ex = this.offset) && void 0 !== Ex ? Ex : 0) + Oh
      }
    }
    var ih = Hx(64297);
    const zh = 15 * Math.PI / 180,
      Nh = Math.SQRT2,
      Ch = [4, 2];

    function sh(xx, Ex) {
      const Hx = [1 / 0, 1 / 0, 1 / 0],
        Kx = [-1 / 0, -1 / 0, -1 / 0];
      for (const fx of xx)
        for (let xx = 0; xx < 3; xx++) Hx[xx] = Math.min(Hx[xx], fx[xx]), Kx[xx] = Math.max(Kx[xx], fx[xx]);
      const rx = (Hx[0] + Kx[0]) / 2,
        vx = (Hx[1] + Kx[1]) / 2,
        Bx = (Hx[2] + Kx[2]) / 2;
      let ox = 0;
      for (const fx of xx) ox = Math.max(ox, Math.hypot(fx[0] - rx, fx[1] - vx, fx[2] - Bx));
      return {
        x: rx,
        y: vx,
        z: Bx,
        r: ox + Ex
      }
    }

    function xP(xx, Ex, Hx) {
      const Kx = Ex.x - xx.x,
        rx = Ex.y - xx.y,
        vx = Ex.z - xx.z,
        Bx = Math.sqrt(Kx * Kx + rx * rx + vx * vx);
      if (Bx <= Ex.r + 8) return 1;
      const ox = Ex.r / Bx,
        fx = Math.sqrt(1 - ox * ox),
        cx = fx < -xx.cosHalf,
        Tx = (Kx * xx.dx + rx * xx.dy + vx * xx.dz) / Bx;
      if (!cx && Tx < xx.cosHalf * fx - xx.sinHalf * ox) return 0;
      const px = Hx * Nh * xx.frameMs * xx.pxPerBlock / (Bx - Ex.r);
      for (let hx = 0; hx < Ch.length; hx++)
        if (px * Ch[hx] <= 1) return Ch[hx];
      return 1
    }

    function EP(xx, Ex) {
      return {
        name: xx,
        at: Ex,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const HP = [0, 0, 0];

    function KP(xx, Ex, Hx) {
      let [, Kx, rx, vx, Bx, ox] = Ex;
      const fx = vH.d * (null !== Bx && void 0 !== Bx ? Bx : 1),
        cx = [];
      for (let Px = 0; Px < Kx.length; Px += 3) cx.push([Kx[Px] + .5, Kx[Px + 1] + .65, Kx[Px + 2] + .5]);
      const Tx = [];
      for (let Px = 0; Px < cx.length - 1; Px++) {
        const [xx, Ex] = [cx[Px], cx[Px + 1]];
        Tx.push([(xx[0] + Ex[0]) / 2, (xx[1] + Ex[1]) / 2, (xx[2] + Ex[2]) / 2])
      }
      const px = cx.slice(1, -1),
        hx = new Uint8Array(px.length);
      for (const Px of null !== ox && void 0 !== ox ? ox : []) hx[Px >> 1] |= 1 & Px ? 2 : 1;
      return {
        island: xx,
        length: px.length,
        loop: vx,
        cellsPerMs: fx,
        edges: Tx,
        aP: px,
        bounds: sh([...Tx, ...px], .3),
        changed: !0,
        culled: !1,
        hide: hx,
        items: rx.map((xx => {
          let [Ex, Kx] = xx;
          return EP(Ex, (0, vH.x)(Ex, Kx, Hx, fx).at)
        }))
      }
    }

    function rP(xx, Ex) {
      const {
        items: Hx
      } = xx;
      if (0 === Hx.length) return;
      const Kx = xx.length / xx.cellsPerMs,
        rx = Math.floor((Ex - Hx[0].at) / Kx) - 1;
      if (rx > 0)
        for (const vx of Hx) vx.at += rx * Kx
    }

    function vP(xx, Ex) {
      const Hx = Math.min(Math.floor(Ex), xx.length - 1),
        Kx = xx.hide[Hx];
      return 0 !== Kx && 0 !== (Kx & (Ex - Hx < .5 ? 1 : 2))
    }

    function BP(xx, Ex) {
      const Hx = Math.min(Math.floor(Ex), xx.length - 1),
        Kx = Ex - Hx,
        rx = Kx < .5,
        vx = rx ? xx.edges[Hx] : xx.aP[Hx],
        Bx = rx ? xx.aP[Hx] : xx.edges[Hx + 1],
        ox = rx ? 2 * Kx : 2 * Kx - 1;
      HP[0] = vx[0] + (Bx[0] - vx[0]) * ox, HP[1] = vx[1] + (Bx[1] - vx[1]) * ox, HP[2] = vx[2] + (Bx[2] - vx[2]) * ox
    }
    const oP = Math.PI / 4;
    class fP {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new Wh, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.pG = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(xx) {
        const Ex = performance.now();
        this.clock.sample(xx.baf2BeltLinesAt, Ex), this.queue(xx.baf2BeltLinesAt, xx, 0, null, null, 0), this.applyDue(Ex)
      }
      onMoves(xx) {
        const Ex = performance.now(),
          Hx = xx.baf2BeltMovesAt;
        this.clock.sample(Hx, Ex);
        for (const [Kx, rx, vx, Bx] of xx.baf2BeltMoveList) null === rx ? this.queue(Hx - vx, null, Kx, null, null, null !== Bx && void 0 !== Bx ? Bx : 0) : this.queue(Hx - vx, null, Kx, rx, null !== Bx && void 0 !== Bx ? Bx : null, 0);
        this.applyDue(Ex)
      }
      start(xx) {
        this.pool = new ih.d(xx, {
          scale: .3,
          yaw: oP
        }, 64), this.pG(), window.addEventListener("resize", this.pG)
      }
      onAfterRender(xx) {
        const {
          pool: Ex
        } = this;
        if (!Ex) return;
        const Hx = performance.now(),
          Kx = Hx - this.lastRenderAt;
        this.lastRenderAt = Hx, Kx < 100 && (this.frameMs += .1 * (Kx - this.frameMs));
        const rx = Hx + this.frameMs;
        this.applyDue(rx);
        const vx = xx.cameraPosition,
          Bx = Ex.follow(vx);
        this.setView(xx, vx);
        const ox = this.frame++;
        for (let fx = 0; fx < this.shown.length; fx++) {
          const xx = this.shown[fx],
            Hx = xP(this.view, xx.bounds, xx.cellsPerMs),
            Kx = xx.culled && 0 !== Hx;
          if (xx.culled = 0 === Hx, !Bx && !xx.changed && !Kx && (0 === Hx || (ox + fx) % Hx !== 0)) continue;
          xx.changed = !1, xx.loop && (rP(xx, rx), (0, vH.s)(xx.items, xx.length, rx, xx.cellsPerMs));
          let vx = xx.length;
          for (let ox = 0; ox < xx.items.length; ox++) {
            const Hx = xx.items[ox],
              Kx = (0, vH.z)(Hx.at, vx, rx, xx.cellsPerMs);
            if (vx = Kx - vH.n, vP(xx, Kx)) {
              null === Hx.kind || Hx.hidden || (Hx.kind.hide(Hx.slot), Hx.hidden = !0);
              continue
            }
            let fx = Hx.kind;
            if (null === fx) {
              if (fx = Ex.kindOf(Hx.name), null === fx) continue;
              Hx.kind = fx, Hx.slot = fx.take(), Hx.hidden = !0, Hx.drawn = NaN
            } else if (Kx === Hx.drawn && !Hx.hidden && !Bx) continue;
            BP(xx, Kx), fx.write(Hx.slot, HP[0], HP[1], HP[2]), Hx.hidden = !1, Hx.drawn = Kx
          }
        }
        Ex.commit()
      }
      dispose() {
        var xx;
        window.removeEventListener("resize", this.pG), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (xx = this.pool) || void 0 === xx || xx.dispose(), this.pool = null
      }
      setView(xx, Ex) {
        const {
          cameraDir: Hx,
          lastDir: Kx
        } = this, rx = xx.cameraDirection;
        for (let Tx = 0; Tx < 3; Tx++) Kx[Tx] = Hx[Tx], Hx[Tx] = rx[Tx];
        const vx = Hx[0] * Kx[0] + Hx[1] * Kx[1] + Hx[2] * Kx[2],
          Bx = Number.isNaN(vx) ? 0 : Math.acos(Math.min(1, Math.max(-1, vx))),
          {
            width: ox,
            height: fx
          } = this,
          cx = xx.tanHalfFovX;
        ! function(xx, Ex, Hx, Kx, rx, vx, Bx) {
          let ox = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          xx.x = Ex[0], xx.y = Ex[1], xx.z = Ex[2], xx.dx = Hx[0], xx.dy = Hx[1], xx.dz = Hx[2];
          const fx = Math.min(Math.PI, Math.atan(Math.sqrt(Kx * Kx + rx * rx)) + zh + ox);
          xx.cosHalf = Math.cos(fx), xx.sinHalf = Math.sin(fx), xx.pxPerBlock = vx / (2 * rx), xx.frameMs = Bx
        }(this.view, Ex, Hx, cx, cx * fx / ox, fx * window.devicePixelRatio, this.frameMs, Bx)
      }
      queue(xx, Ex, Hx, Kx, rx, vx) {
        const Bx = Math.max(this.clock.toLocal(xx), this.lastPendingAt);
        this.lastPendingAt = Bx, this.pending.push({
          at: Bx,
          lines: Ex,
          line: Hx,
          name: Kx,
          pos: rx,
          idx: vx
        })
      }
      applyDue(xx) {
        const {
          pending: Ex
        } = this;
        for (; this.pendingHead < Ex.length && Ex[this.pendingHead].at <= xx;) {
          const xx = Ex[this.pendingHead++];
          if (xx.lines) this.applyLines(xx.lines, xx.at), xx.lines = null;
          else {
            const Ex = this.lines.get(xx.line);
            Ex && this.applyMove(Ex, xx, xx.at)
          }
        }
        this.pendingHead === Ex.length ? (Ex.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Ex.length && (Ex.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(xx, Ex) {
        this.clearIsland(xx.baf2BeltIsland);
        for (const Hx of xx.baf2BeltLineList) this.lines.set(Hx[0], KP(xx.baf2BeltIsland, Hx, Ex));
        this.shown = [...this.lines.values()]
      }
      applyMove(xx, Ex, Hx) {
        let {
          name: Kx,
          pos: rx,
          idx: vx
        } = Ex;
        xx.changed = !0, xx.loop && (rP(xx, Hx), (0, vH.s)(xx.items, xx.length, Hx, xx.cellsPerMs)), null !== Kx && null !== rx ? (0, vH.w)(xx.items, xx.length, EP(Kx, Hx), rx, Hx, xx.cellsPerMs) : null !== Kx ? xx.items.push(EP(Kx, Hx)) : xx.items.length > vx && this.release((0, vH.D)(xx.items, xx.length, Hx, xx.cellsPerMs, vx))
      }
      clearIsland(xx) {
        for (const [Ex, Hx] of this.lines)
          if (Hx.island === xx) {
            for (const xx of Hx.items) this.release(xx);
            this.lines.delete(Ex)
          }
      }
      release(xx) {
        null !== xx.kind && (xx.kind.release(xx.slot), xx.kind = null, xx.slot = -1, xx.hidden = !0, xx.drawn = NaN)
      }
    }
    var cP = Hx(40687),
      TP = Hx(64302);

    function pP(xx) {
      let {
        depth: Ex,
        store: Hx,
        t: rx
      } = xx;
      const vx = function(xx) {
        const [Ex, Hx] = (0, Kx.useState)(xx.lastPlayerY());
        return (0, Xc.g)(ar, Hx), (0, Kx.useEffect)((() => {
          Hx(xx.lastPlayerY())
        }), [xx]), Ex
      }(Hx);
      if (null === vx) return null;
      const [Bx, ox] = Ex, fx = vx > Bx ? Bx : null !== ox && vx < ox ? ox : null, cx = {
        y: Hv(vx),
        target: null === fx ? "" : Hv(fx)
      };
      return (0, vv.jsx)("span", {
        className: or()("Baf2QuestDepth", {
          Reached: null === fx
        }),
        children: rx(`${Ic}${null===fx?"questDepthReached":"questDepth"}`, cx)
      })
    }

    function hP(xx) {
      let {
        also: Ex,
        view: Hx,
        t: Kx
      } = xx;
      return (0, vv.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, vv.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, vv.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, vv.jsx)("strong", {
            children: Kx(`${Ic}questAlsoDownHere`)
          }), (0, vv.jsx)("span", {
            className: "Baf2QuestChips",
            children: Ex.map((xx => {
              let [Ex, rx, vx, Bx] = xx;
              return (0, vv.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": Kx(`${Ic}questAlsoItem`, {
                  item: yc(Kx, Hx.itemNames[Ex], Ex),
                  have: String(rx),
                  need: String(vx)
                }),
                children: [(0, vv.jsx)(Mc, {
                  item: Ex
                }), (0, vv.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${rx}/${vx}`
                }), null !== Bx && (0, vv.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: Kx(`${Ic}questAlsoDepth`, {
                    y: Hv(Bx)
                  })
                })]
              }, Ex)
            }))
          })]
        })]
      })
    }
    var PP = Hx(5866);

    function ZP(xx) {
      let {
        expanded: Ex,
        inventoryOpen: Hx,
        children: rx
      } = xx;
      const vx = (0, Kx.useRef)(null);
      return (0, Kx.useEffect)((() => {
        const xx = vx.current,
          Ex = null === xx || void 0 === xx ? void 0 : xx.closest(".RightElements"),
          Kx = null === xx || void 0 === xx ? void 0 : xx.firstElementChild;
        if (!xx || !Ex || !Kx) return;
        return (0, TP.c)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [Ex, Kx], (() => {
          const rx = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === rx.length) return;
          const vx = Math.max(...rx.map((xx => xx.getBoundingClientRect().bottom))),
            Bx = Ex.getBoundingClientRect(),
            ox = Hx ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (ox) {
            const Ex = parseFloat(getComputedStyle(Kx).marginLeft) + parseFloat(getComputedStyle(Kx).marginRight),
              Hx = Bx.right - ox.getBoundingClientRect().right - 8 - Ex;
            xx.style.setProperty("--baf2-quest-room", `${Hx}px`), xx.classList.toggle("NoRoom", Hx < 150)
          } else xx.style.removeProperty("--baf2-quest-room"), xx.classList.remove("NoRoom");
          const fx = vx - Bx.top + 8,
            cx = function(xx, Ex, Hx) {
              const Kx = Ex.getBoundingClientRect(),
                rx = xx.getBoundingClientRect(),
                vx = (0, PP.n)(rx.left, rx.right, Kx.top + Hx);
              if (null !== vx && vx < Kx.bottom) return vx - Kx.top;
              return Kx.height - (parseFloat(getComputedStyle(Ex).paddingBottom) || 0)
            }(xx, Ex, fx) - 8,
            Tx = window.innerHeight / 2 - Bx.top,
            {
              top: px,
              maxHeight: hx
            } = function(xx, Ex, Hx, Kx, rx) {
              const vx = Math.min(Hx, Math.max(0, Ex - xx)),
                Bx = rx ? xx : Math.max(xx, Math.min(Kx - vx / 2, Ex - vx));
              return {
                top: Bx,
                maxHeight: Math.max(0, Ex - Bx)
              }
            }(fx, cx, function(xx) {
              const Ex = xx.firstElementChild,
                Hx = Ex ? Ex.scrollHeight - Ex.clientHeight : 0;
              return xx.getBoundingClientRect().height + Math.max(0, Hx)
            }(Kx), Tx, (0, rv.b)());
          xx.style.top = `${px}px`, xx.style.maxHeight = `${hx}px`
        }))
      }), [Hx]), (0, vv.jsx)("div", {
        ref: vx,
        className: or()("Baf2QuestHud", {
          Expanded: Ex
        }),
        children: rx
      })
    }

    function jP(xx) {
      let {
        amount: Ex,
        t: Hx
      } = xx;
      return (0, vv.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, vv.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, vv.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: Hx(`${Ic}questStepsDone`, {
            amount: String(Ex)
          })
        })]
      })
    }

    function YP(xx) {
      let {
        pulse: Ex
      } = xx;
      return 0 === Ex ? null : (0, vv.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, Ex)
    }

    function SP(xx) {
      var Ex;
      let {
        store: Hx
      } = xx;
      const rx = (0, Xc.j)(ur, Hx.get()),
        [vx, Bx] = (0, Kx.useState)(!1),
        {
          t: ox
        } = (0, pr.J)(),
        fx = (0, rv.e)(),
        {
          openInGameMenuName: cx,
          openEverythingMenuName: Tx
        } = (0, rr.j)(["openInGameMenuName", "openEverythingMenuName"]),
        px = "inventory" === cx && null === Tx,
        hx = null !== cx && !px || null !== Tx;
      if (! function(xx) {
          return null !== xx.name || null !== xx.side
        }(rx) || hx || "off" === rx.tutorial) return null;
      const Px = nr(rx.rows),
        Zx = Px.filter((xx => xx.done)).length,
        jx = function(xx, Ex) {
          const Hx = Fr(xx);
          let Kx = 0;
          return xx.filter(((xx, rx) => !!xx.justFinished || !(xx.done || rx < Hx || Kx > Ex) && (Kx++, !0)))
        }(rx.rows, fx ? 0 : 2),
        Yx = fx ? jx : function(xx, Ex) {
          const Hx = Ex.filter((xx => !xx.justFinished));
          if (Hx.length < 2) return [...Ex];
          const Kx = xx.indexOf(Hx[0]),
            rx = xx.indexOf(Hx[Hx.length - 1]),
            vx = new Set(nr(xx));
          return xx.filter(((xx, Hx) => Ex.includes(xx) || xx.done && vx.has(xx) && Hx > Kx && Hx < rx))
        }(rx.rows, jx),
        Sx = vx ? rx.rows : Yx,
        dx = vx || fx ? [] : function(xx, Ex) {
          const Hx = new Array(Ex.length + 1).fill(0),
            Kx = new Set(nr(xx));
          let rx = 0;
          for (const vx of xx) rx < Ex.length && vx === Ex[rx] ? rx++ : vx.done && Kx.has(vx) && Hx[rx]++;
          return Hx
        }(rx.rows, Yx),
        Gx = vx || Yx.length < rx.rows.length || null !== rx.reward,
        ux = Qr(rx),
        ax = ux ? ox(`${Ic}questLineComplete`) : rx.tier ? mc(ox, rx.tier) : ox(`${Ic}currentQuest`),
        Rx = function(xx) {
          var Ex, Hx;
          if (Qr(xx)) return null;
          const Kx = null === (Ex = xx.chapters) || void 0 === Ex ? void 0 : Ex.find((Ex => {
            let [Hx] = Ex;
            return Hx === xx.tier
          }));
          if (!Kx) return null;
          const rx = Kx[1].filter((xx => !xx[4]));
          if (0 === rx.length) return null;
          const vx = null === (Hx = xx.name) || void 0 === Hx ? void 0 : Hx[0],
            Bx = xx => rx.findIndex((Ex => Ex[0] === vx && (!xx || !Ex[3]))),
            ox = Bx(!0),
            fx = ox >= 0 ? ox : Bx(!1);
          if (fx >= 0) return [fx + 1, rx.length];
          const cx = rx.filter((xx => xx[3])).length;
          return [Math.min(cx + 1, rx.length), rx.length]
        }(rx);
      return (0, vv.jsx)(cP.g, {
        placement: "topRight",
        children: (0, vv.jsx)(ZP, {
          expanded: vx,
          inventoryOpen: px,
          children: (0, vv.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: lc,
            children: [null !== rx.name && (0, vv.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, vv.jsx)(YP, {
                pulse: rx.pulse
              }), (0, vv.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, vv.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [ax, Rx && (0, vv.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": ox(`${Ic}questPlaceLabel`, {
                      n: String(Rx[0]),
                      total: String(Rx[1])
                    }),
                    children: ox(`${Ic}questPlace`, {
                      n: String(Rx[0]),
                      total: String(Rx[1])
                    })
                  }), rx.tier && rx.core && !ux && (0, vv.jsx)(Lc, {
                    core: rx.core,
                    t: ox
                  })]
                })
              }), (0, vv.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: ox(`${Ic}${rx.name[0]}`, Uc(rx.name[1]))
              }), (Px.length > 1 || Gx) && (0, vv.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [Px.length > 1 && (0, vv.jsx)(Oc, {
                  rows: Px,
                  t: ox
                }), Gx && (0, vv.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": vx,
                  onClick: () => {
                    Bx(!vx)
                  },
                  children: [(0, vv.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: ox(`${Ic}questStepsToggle`, {
                      done: String(Zx),
                      total: String(Px.length)
                    })
                  }), (0, vv.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: vx ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, vv.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Sx.map(((xx, Ex) => {
                  var vx;
                  const Bx = xx.current && rx.depth;
                  return (0, vv.jsxs)(Kx.Fragment, {
                    children: [(null !== (vx = dx[Ex]) && void 0 !== vx ? vx : 0) > 0 && (0, vv.jsx)(jP, {
                      amount: dx[Ex],
                      t: ox
                    }), (0, vv.jsx)(Wc, {
                      row: xx,
                      view: rx,
                      t: ox,
                      extra: Bx && (0, vv.jsx)(pP, {
                        depth: Bx,
                        store: Hx,
                        t: ox
                      })
                    })]
                  }, xx.id)
                })), (null !== (Ex = dx[Sx.length]) && void 0 !== Ex ? Ex : 0) > 0 && (0, vv.jsx)(jP, {
                  amount: dx[Sx.length],
                  t: ox
                }), rx.also.length > 0 && (0, vv.jsx)(hP, {
                  also: rx.also,
                  view: rx,
                  t: ox
                })]
              }), vx && rx.reward && (0, vv.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [ox(`${Ic}questReward`), (0, vv.jsx)(Mc, {
                  item: rx.reward
                }), yc(ox, rx.itemNames[rx.reward], rx.reward)]
              })]
            }), rx.side && (0, vv.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Ar(rx, Date.now()) && (0, vv.jsx)(YP, {
                pulse: rx.sideCameUpAt
              }), (0, vv.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: ox(`${Ic}questSide`)
              }), (0, vv.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: ox(`${Ic}${rx.side.name[0]}`, Uc(rx.side.name[1]))
              }), (0, vv.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, vv.jsx)(Wc, {
                  row: rx.side.row,
                  view: rx,
                  t: ox
                })
              })]
            })]
          })
        })
      })
    }
    const dP = "baf2ToastView";
    class GP {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = xx, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: xx,
          holdMs: Ex
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const xx = this.dropCovered();
          xx && this.show(xx.message, xx.holdMs)
        }), 250));
        const Hx = this.dropCovered();
        null !== Hx && (Hx.holdMs > 0 || "baf2ToastCelebrate" === Hx.message.baf2ToastStyle) && "baf2ToastCelebrate" !== xx.baf2ToastStyle && this.show(Hx.message, Hx.holdMs);
        const Kx = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== xx.baf2ToastStyle && Kx > 0) return this.pending = {
          message: xx,
          holdMs: Ex
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const xx = this.pending;
          this.pending = null, xx && this.present(xx.message, xx.holdMs)
        }), Kx));
        this.present(xx, Ex)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(xx, Ex) {
        this.clearTimers(), this.pending = null;
        const Hx = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: xx.baf2ToastText,
          style: xx.baf2ToastStyle,
          swapped: Hx,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === xx.baf2ToastStyle ? 1500 : Ex), this.ap();
        const Kx = Math.min(8e3, Math.max(1e3, xx.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), Kx)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.ap(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.ap()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const xx = this.covering;
        return this.covering = null, xx
      }
      ap() {
        Sr.l.ap(dP, this.view, !0)
      }
    }
    var uP = Hx(89);
    const aP = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function RP(xx) {
      let {
        store: Ex
      } = xx;
      const Hx = (0, Xc.j)(dP, Ex.get()),
        {
          openInGameMenuName: Kx,
          openEverythingMenuName: rx
        } = (0, rr.j)(["openInGameMenuName", "openEverythingMenuName"]),
        vx = Hx && (0, vv.jsxs)("div", {
          className: or()("Baf2Toast", aP[Hx.style], {
            Swapped: Hx.swapped,
            Leaving: Hx.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === Hx.style && (0, vv.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, vv.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, vv.jsx)(Zr.c, {
              text: Hx.text
            })
          })]
        }, Hx.id);
      return null !== Kx && null === rx ? (0, uP.createPortal)((0, vv.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: vx
      }), document.body) : (0, vv.jsx)(cP.g, {
        children: vx
      })
    }
    const tP = "baf2AreaView";
    class AP {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(xx, Ex) {
        Ex && function(xx) {
          return "home" === xx.baf2AreaPlace && void 0 !== xx.baf2AreaNameText
        }(xx) ? this.held = xx : this.show(xx)
      }
      release() {
        const xx = this.held;
        null !== xx && this.show(xx)
      }
      show(xx) {
        this.clearTimer(), this.held = null;
        const Ex = void 0 === xx.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: xx,
          ms: Ex
        }, this.ap(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.ap()
        }), Ex)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      ap() {
        Sr.l.ap(tP, this.view, !0)
      }
    }

    function bP(xx) {
      var Ex;
      let {
        store: Hx
      } = xx;
      const {
        t: Kx
      } = (0, pr.J)(), rx = (0, Xc.j)(tP, Hx.get());
      if (!rx) return null;
      const {
        area: vx
      } = rx, Bx = vx.baf2AreaResetMinutes;
      return (0, vv.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": vx.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${rx.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, vv.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), vx.baf2AreaHeading && (0, vv.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: Kx(vx.baf2AreaHeading)
        }), (0, vv.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (Ex = vx.baf2AreaNameText) && void 0 !== Ex ? Ex : Kx(vx.baf2AreaName)
        }), vx.baf2AreaNote && (0, vv.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: Kx(vx.baf2AreaNote)
        }), void 0 !== Bx && (0, vv.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: Kx("buildAFactory2Game:areaWildsReset", {
            time: Kv(Kx, 60 * Bx)
          })
        })]
      }, rx.id)
    }
    const QP = "baf2GearGauge";
    class nP {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      ph(xx) {
        var Ex;
        if (this.clearLinger(), null === xx.gearPowerKind) return void this.set(null);
        const Hx = "jetpack" === xx.gearPowerKind && (Kx = xx.gearChargeState, rx = xx.gearCharge, "flying" === Kx || "charging" === Kx || "outOfCharge" === Kx || "ceiling" === Kx || "offPlot" === Kx || "noPower" === Kx && rx <= 0);
        var Kx, rx;
        const vx = !0 === (null === (Ex = this.view) || void 0 === Ex ? void 0 : Ex.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Bx = Hx || "jetpack" === xx.gearPowerKind && vx;
        this.set({
          gauge: xx,
          jetShown: Bx
        }), Bx && !Hx && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(xx) {
        this.view = xx, Sr.l.ap(QP, xx, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const wP = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function DP(xx) {
      let {
        store: Ex
      } = xx;
      const Hx = (0, Xc.j)(QP, Ex.get());
      return Hx ? "jetpack" === Hx.gauge.gearPowerKind ? (0, vv.jsx)(FP, {
        view: Hx
      }) : (0, vv.jsx)(XP, {
        gauge: Hx.gauge
      }) : null
    }

    function FP(xx) {
      let {
        view: Ex
      } = xx;
      const {
        t: Hx
      } = (0, pr.J)(), {
        gauge: Kx
      } = Ex, rx = Kx.gearChargeMax > 0 ? Math.max(0, Math.min(1, Kx.gearCharge / Kx.gearChargeMax)) : 0, vx = wP[Kx.gearChargeState], Bx = vx ? Hx(vx) : null;
      return (0, vv.jsxs)("div", {
        className: or()("Baf2JetArc", {
          Shown: Ex.jetShown,
          Low: rx < .2,
          Warm: rx >= .2 && rx < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - rx)
        },
        "aria-hidden": !Ex.jetShown,
        children: [(0, vv.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, vv.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: qP,
            pathLength: 100
          }), (0, vv.jsx)("path", {
            className: "Baf2JetArcFill",
            d: qP,
            pathLength: 100
          })]
        }), (0, vv.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * rx), "%"]
        }), Bx && (0, vv.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Bx
        })]
      })
    }

    function XP(xx) {
      let {
        gauge: Ex
      } = xx;
      const {
        t: Hx
      } = (0, pr.J)(), Kx = function(xx, Ex) {
        switch (Ex.gearPowerKind) {
          case "skyPack":
            return xx("buildAFactory2Game:gearSkyPack", {
              charge: Ex.gearCharge,
              max: Ex.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return xx("buildAFactory2Game:gearIslandDraw", {
              power: rE(Ex.gearIslandPower),
              cost: rE(Ex.gearCostPerUse)
            });
          case "barrier":
            return xx("buildAFactory2Game:gearBarrier", {
              shield: Math.round(Ex.gearCharge),
              max: Ex.gearChargeMax,
              power: rE(Ex.gearIslandPower)
            });
          default:
            return null
        }
      }(Hx, Ex);
      return null === Kx ? null : (0, vv.jsx)(cP.g, {
        children: (0, vv.jsx)("div", {
          className: or()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === Ex.gearChargeState || "outOfCharge" === Ex.gearChargeState
          }),
          role: "status",
          children: Kx
        })
      })
    }
    const qP = (() => {
      const xx = xx => {
        const Ex = xx * Math.PI / 180;
        return `${(40*Math.cos(Ex)).toFixed(2)} ${(40*Math.sin(Ex)).toFixed(2)}`
      };
      return `M ${xx(160)} A 40 40 0 1 1 ${xx(380)}`
    })();
    class gP {
      constructor(xx) {
        this.onElement = xx, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      ph(xx) {
        let Ex = xx.baf2LabelsReset || xx.baf2LabelsIsland !== this.island;
        Ex && (this.labels.clear(), this.island = xx.baf2LabelsIsland);
        for (const [Hx, Kx, rx, vx, Bx] of xx.baf2LabelsList) {
          const xx = `${Hx},${Kx},${rx}`,
            ox = this.labels.get(xx);
          null === vx ? Ex = this.labels.delete(xx) || Ex : ox && ox.item === vx && (ox.count === Bx || ox.count >= 0 && Bx >= 0) ? ox.count !== Bx && (ox.count = Bx, this.writeCount(xx, Bx)) : (this.labels.set(xx, {
            key: xx,
            pos: [Hx, Kx, rx],
            item: vx,
            count: Bx
          }), this.writeCount(xx, Bx), Ex = !0)
        }
        if (this.changes++, Ex) {
          this.snapshot = [...this.labels.values()];
          for (const xx of this.listeners) xx()
        }
      }
      bindCount(xx) {
        const Ex = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${xx}`;
        let Hx = this.countRefs.get(Ex);
        return Hx || (Hx = Hx => {
          var Kx, rx;
          Hx ? (this.countElements.set(Ex, Hx), this.writeCount(xx, null !== (Kx = null === (rx = this.labels.get(xx)) || void 0 === rx ? void 0 : rx.count) && void 0 !== Kx ? Kx : -1)) : (this.countElements.delete(Ex), this.countRefs.delete(Ex))
        }, this.countRefs.set(Ex, Hx)), Hx
      }
      setCountWords(xx) {
        this.countWords = xx;
        for (const [Ex, Hx] of this.labels) this.writePart(`words|${Ex}`, xx(Hx.count), Hx.count)
      }
      writeCount(xx, Ex) {
        this.writePart(`bare|${xx}`, Ev(Ex), Ex), this.countElements.has(`words|${xx}`) && this.writePart(`words|${xx}`, this.countWords(Ex), Ex)
      }
      writePart(xx, Ex, Hx) {
        const Kx = this.countElements.get(xx);
        if (!Kx || Hx < 0) return;
        const rx = Kx.firstChild;
        rx && 3 === rx.nodeType && !rx.nextSibling ? rx.nodeValue !== Ex && (rx.nodeValue = Ex) : Kx.textContent !== Ex && (Kx.textContent = Ex)
      }
      list() {
        return this.snapshot
      }
      at(xx) {
        return this.labels.get(`${xx[0]},${xx[1]},${xx[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      bind(xx) {
        let Ex = this.refs.get(xx);
        return Ex || (Ex = Ex => {
          const Hx = this.elements.get(xx);
          var Kx, rx;
          Hx && (null === (Kx = this.onElement) || void 0 === Kx || Kx.call(this, Hx, !1));
          Ex ? (this.elements.set(xx, Ex), null === (rx = this.onElement) || void 0 === rx || rx.call(this, Ex, !0)) : (this.elements.delete(xx), this.refs.delete(xx))
        }, this.refs.set(xx, Ex)), Ex
      }
      onAfterRender(xx, Ex, Hx, Kx) {
        for (const rx of this.snapshot) {
          const vx = this.elements.get(rx.key);
          if (!vx) continue;
          if (Kx(rx.key)) {
            (0, Vh.d)(vx, !0);
            continue
          }
          const Bx = (0, Mh.c)(vx, xx, Ex, rx.pos, 1.1, 24);
          Bx && Hx.add(Bx, vx, 0, !1)
        }
      }
    }
    const VP = (0, Kx.memo)((function(xx) {
        let {
          item: Ex
        } = xx;
        return (0, vv.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, vv.jsx)(Pr.e, {
            itemName: Ex,
            amount: 0
          })
        })
      })),
      IP = (0, Kx.memo)((function(xx) {
        let {
          label: Ex,
          bindRef: Hx,
          countRef: Kx,
          wordsRef: rx
        } = xx;
        return (0, vv.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: Hx,
          hidden: !0,
          children: [(0, vv.jsx)(VP, {
            item: Ex.item
          }), Ex.count >= 0 && (0, vv.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, vv.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: rx
            }), (0, vv.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: Kx
            })]
          })]
        })
      })),
      lP = (0, Kx.memo)((function(xx) {
        let {
          store: Ex
        } = xx;
        const {
          t: Hx
        } = (0, pr.J)(), [rx, vx] = (0, Kx.useState)((() => Ex.list()));
        return (0, Kx.useEffect)((() => (vx(Ex.list()), Ex.subscribe((() => {
          vx(Ex.list())
        })))), [Ex]), (0, Kx.useEffect)((() => {
          Ex.setCountWords((xx => Hx("buildAFactory2Game:labelSiloCount", {
            count: Ev(xx)
          })))
        }), [Ex, Hx]), (0, vv.jsx)("div", {
          className: "Baf2IslandLabels",
          children: rx.map((xx => -2 === xx.count ? null : (0, vv.jsx)(IP, {
            label: xx,
            bindRef: Ex.bind(xx.key),
            countRef: Ex.bindCount(xx.key),
            wordsRef: Ex.bindCount(xx.key, "words")
          }, xx.key)))
        })
      })),
      yP = {
        read: () => !0,
        write: () => {}
      };

    function UP(xx) {
      return `${xx[0]},${xx[1]},${xx[2]}`
    }

    function kP(xx) {
      let [Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px, hx] = xx;
      const Px = void 0 === px || void 0 === hx ? function(xx) {
        return [Math.floor((xx - 1) / 2), 0]
      }(vx) : [px, hx];
      return {
        kind: 0 === fx ? "reactor" : "battery",
        box: XH([Ex, Hx, Kx], rx, vx, Bx, ox, Px),
        formed: 1 === cx,
        level: Tx
      }
    }
    class MP {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yP;
        this.guideSetting = xx, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = xx.read()
      }
      ph(xx) {
        var Ex;
        const Hx = new Map;
        for (const Kx of xx.baf2RxPlanList) {
          const xx = kP(Kx);
          Hx.set(UP(xx.box.ctrl), xx)
        }
        this.plans = Hx, this.layouts = new Map((null !== (Ex = xx.baf2RxLayouts) && void 0 !== Ex ? Ex : []).map((xx => {
          let [Ex, Hx, Kx, rx] = xx;
          return [UP([Ex, Hx, Kx]), rx]
        }))), this.predicted.clear(), xx.baf2RxFormedAt && (this.formed = {
          ctrl: xx.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const Kx of [...this.startersOff]) {
          const xx = Hx.get(Kx);
          xx && !xx.formed || this.startersOff.delete(Kx)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((xx => this.planByKey(xx)))
      }
      planAt(xx) {
        return this.planByKey(UP(xx))
      }
      predictSize(xx, Ex) {
        this.predicted.set(UP(xx), Ex), this.changed()
      }
      unpredict(xx) {
        this.predicted.delete(UP(xx)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(xx) {
        var Ex;
        const Hx = UP(xx);
        return this.predicted.has(Hx) ? null : null !== (Ex = this.layouts.get(Hx)) && void 0 !== Ex ? Ex : null
      }
      showsStarter(xx) {
        return !this.startersOff.has(UP(xx))
      }
      setStarter(xx, Ex) {
        const Hx = UP(xx);
        Ex ? this.startersOff.delete(Hx) : this.startersOff.add(Hx), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(xx) {
        this.guide = xx, this.guideSetting.write(xx), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(xx) {
        const Ex = this.plans.get(xx);
        if (!Ex) return null;
        const Hx = this.predicted.get(xx);
        return Hx ? {
          ...Ex,
          box: gH(Ex.box, Ex.kind, Hx[0], Hx[1], Hx[2])
        } : Ex
      }
      changed() {
        this.version++;
        for (const xx of this.listeners) xx()
      }
    }
    var JP = Hx(873),
      eP = Hx(64141);

    function mP(xx, Ex) {
      const Hx = xx.w - 2,
        Kx = xx.d - 2;
      return 1 === function(xx, Ex, Hx, Kx) {
        const [rx, vx, Bx] = xx;
        if (Number(rx <= 2) + Number(vx <= 2) + Number(Bx <= 2) >= 2) return function(xx, Ex, Hx) {
          return (xx + Ex + Hx) % 2 === 0 ? 1 : 3
        }(Ex, Hx, Kx);
        const [ox, fx] = rx >= vx && rx >= Bx ? [Hx, Kx] : vx >= Bx ? [Ex, Kx] : [Ex, Hx];
        return ox % 2 === 0 && fx % 2 === 0 ? 1 : 3
      }([Hx, xx.h - 2, Kx], Ex % Hx, Math.floor(Ex / (Hx * Kx)), Math.floor(Ex / Hx) % Kx) ? "rod" : "channel"
    }

    function LP(xx, Ex, Hx) {
      if ("reactor" !== xx.kind || xx.formed || !Ex) return !1;
      const Kx = lH(xx.box);
      for (let rx = 0; rx < Kx; rx++) {
        const xx = Hx(rx);
        if (null !== xx && GH(xx)) return !1
      }
      return !0
    }

    function OP(xx, Ex, Hx, Kx, rx) {
      var vx;
      let Bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const ox = eH(xx.box, Ex),
        fx = WH(xx.kind, ox, Hx);
      if ("wrong" === fx || "blocked" === fx) return "wrong";
      if (!rx) return null;
      if ("inside" === ox && "reactor" === xx.kind && "Air" === uH(Hx)) {
        if (null !== Bx) {
          var cx;
          const Hx = Fp[Xp(Bx, mH(xx.box, Ex))];
          return Hx && null !== (cx = Hf(Hx)) && void 0 !== cx ? cx : null
        }
        if (Kx) return mP(xx.box, mH(xx.box, Ex))
      }
      if ("missing" !== fx) return null;
      const Tx = iH(xx.kind, ox);
      return null === Tx ? null : null !== (vx = Hf(Tx)) && void 0 !== vx ? vx : null
    }
    const WP = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function iP(xx, Ex, Hx) {
      const Kx = Hx => {
        const Kx = Ex(MH(xx.box, Hx));
        return null !== Kx && function(xx, Ex) {
          return "reactor" !== xx.kind || Ex !== UH(xx.box) && "inside" !== eH(xx.box, Ex)
        }(xx, Hx) && "ok" !== WH(xx.kind, eH(xx.box, Hx), Kx)
      };
      if (Hx) {
        const vx = JH(xx.box, [Math.floor(Hx[0]), Math.floor(Hx[1]), Math.floor(Hx[2])]);
        if (vx >= 0 && (Kx(vx) || (rx = vx, "reactor" === xx.kind && "inside" === eH(xx.box, rx) && "Air" === Ex(MH(xx.box, rx))))) return vx
      }
      var rx;
      const vx = lH(xx.box);
      for (let Bx = 0; Bx < vx; Bx++)
        if (Kx(Bx)) return Bx;
      return -1
    }

    function zP(xx, Ex) {
      return Math.floor(Ex / (xx.w * xx.d))
    }

    function NP(xx, Ex, Hx) {
      return Hx >= 0 && zP(xx, Ex) > zP(xx, Hx)
    }

    function CP(xx, Ex) {
      return Ex >= 0 && xx.h >= 3 && zP(xx, Ex) === xx.h - 1
    }

    function sP(xx) {
      const Ex = uH(xx);
      return Ex === fH || "Collider" === Ex || "Laser" === Ex || Ex.startsWith("_Collider ")
    }

    function xZ(xx, Ex, Hx, Kx) {
      if (Kx(xx)) return null;
      if (!WP.every((Ex => {
          let [Kx, rx, vx] = Ex;
          const Bx = Hx([xx[0] + Kx, xx[1] + rx, xx[2] + vx]);
          return null !== Bx && !nH("reactor", Bx) && "reactor" !== aH(Bx)
        }))) return null;
      const rx = wH("reactor").min,
        vx = XH([xx[0], xx[1], xx[2]], function(xx, Ex) {
          const Hx = Ex[0] - (xx[0] + .5),
            Kx = Ex[2] - (xx[2] + .5);
          return Math.abs(Hx) >= Math.abs(Kx) ? Hx >= 0 ? 2 : 4 : Kx >= 0 ? 1 : 3
        }(xx, Ex), rx, rx, rx, qH("reactor", rx)),
        Bx = UH(vx);
      let ox = !0;
      for (let fx = 0; fx < lH(vx) && ox; fx++) {
        if (fx === Bx) continue;
        const xx = MH(vx, fx),
          Ex = Hx(xx);
        ox = !Kx(xx) && (null === Ex || !sP(Ex))
      }
      return {
        box: vx,
        fits: ox
      }
    }
    const EZ = Ef,
      HZ = "baf2Goal",
      KZ = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      rZ = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      vZ = .4;

    function BZ(xx, Ex) {
      let [Hx, Kx, rx] = xx;
      const vx = (0, eP.o)([Hx - .02, Kx - .02, rx - .02], [Hx + 1.02, Kx + 1.02, rx + 1.02], .07);
      return Ex && (vx.push([
        [Hx + .5, Kx + 1 + .7, rx + .5],
        [.08, 1.4, .08]
      ]), vx.push([
        [Hx + .5, Kx + 1 + 1.4 + .2, rx + .5],
        [vZ, vZ, vZ]
      ])), vx
    }

    function oZ(xx, Ex) {
      let [Hx, Kx, rx] = Ex;
      return xx.isBlockInLoadedChunk(Hx, Kx, rx) ? xx.blockIdToBlockName(xx.getBlockId(Hx, Kx, rx)) : null
    }
    let fZ = null;
    const cZ = new Set;
    let TZ = null;

    function pZ(xx) {
      fZ = xx;
      for (const Ex of cZ) Ex(xx)
    }
    class hZ {
      constructor(xx) {
        var Ex;
        this.plans = xx, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (Ex = xx => {
          var Ex, Hx;
          this.setGoal(null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.goal) && void 0 !== Ex ? Ex : null, null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.startsBattery) && void 0 !== Hx && Hx)
        }, TZ ??= [Sr.l.subscribe("setDirectionArrow", (xx => {
          let {
            id: Ex,
            position: Hx,
            text: Kx
          } = xx;
          Ex === HZ && pZ({
            goal: [Math.floor(Hx[0]), Math.floor(Hx[1]), Math.floor(Hx[2])],
            startsBattery: JSON.stringify(null !== Kx && void 0 !== Kx ? Kx : null).includes("arrowStartBattery")
          })
        })), Sr.l.subscribe("clearDirectionArrow", (xx => {
          let {
            id: Ex
          } = xx;
          null !== Ex && Ex !== HZ || pZ(null)
        }))], cZ.add(Ex), Ex(fZ), () => {
          cZ.delete(Ex)
        })
      }
      onAfterRender(xx, Ex) {
        const Hx = performance.now();
        if (this.cues.length > 0) {
          const Ex = .55 + .45 * Math.sin(Hx / 1100 * Math.PI * 2);
          for (const Hx of this.cues) xx.setGameMesh(Hx, {
            visibility: Ex
          })
        }
        if (Hx - this.lastCheckMs < 150) return;
        this.lastCheckMs = Hx;
        const Kx = this.plans.all().filter((xx => {
            const [Hx, Kx, rx] = xx.box.ctrl;
            return (!xx.formed || null !== this.plans.layoutOf(xx.box.ctrl)) && (Hx - Ex[0]) ** 2 + (Kx - Ex[1]) ** 2 + (rx - Ex[2]) ** 2 <= 2304
          })),
          rx = function(xx, Ex) {
            const Hx = JP.f.lp,
              Kx = new Map;
            for (const vx of Ex) {
              const Ex = MH(vx.box, 0),
                Bx = MH(vx.box, lH(vx.box) - 1),
                ox = [Math.min(Ex[0], Bx[0]), Math.min(Ex[1], Bx[1]), Math.min(Ex[2], Bx[2])].map((xx => Math.floor(xx / Hx))),
                fx = [Math.max(Ex[0], Bx[0]), Math.max(Ex[1], Bx[1]), Math.max(Ex[2], Bx[2])].map((xx => Math.floor(xx / Hx)));
              for (let Hx = ox[0]; Hx <= fx[0]; Hx++)
                for (let Ex = ox[1]; Ex <= fx[1]; Ex++)
                  for (let vx = ox[2]; vx <= fx[2]; vx++) {
                    var rx;
                    Kx.set(`${Hx},${Ex},${vx}`, null !== (rx = xx.getChunkVersion(Hx, Ex, vx)) && void 0 !== rx ? rx : -1)
                  }
            }
            return Kx
          }(xx, Kx);
        this.plans.getVersion() === this.storeVersion && (function(xx, Ex) {
          if (xx.size !== Ex.size) return !1;
          for (const [Hx, Kx] of xx)
            if (Ex.get(Hx) !== Kx) return !1;
          return !0
        }(rx, this.chunkVersions) || Hx - this.lastRescanMs < 600) || (this.lastRescanMs = Hx, this.storeVersion = this.plans.getVersion(), this.chunkVersions = rx, this.redraw(xx, Kx))
      }
      dispose(xx) {
        this.unwatch(), fZ = null, this.clearMeshes(xx), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(xx, Ex) {
        var Hx;
        (null === xx || void 0 === xx ? void 0 : xx.join()) === (null === (Hx = this.goal) || void 0 === Hx ? void 0 : Hx.join()) && Ex === this.startsBattery || (this.goal = xx, this.startsBattery = Ex, this.storeVersion = -1)
      }
      redraw(xx, Ex) {
        const Hx = Ex => oZ(xx, Ex),
          Kx = new Map,
          rx = [],
          vx = this.plans.guideOn();
        for (const cx of Ex) {
          const xx = vx && LP(cx, this.plans.showsStarter(cx.box.ctrl), (xx => Hx(MH(cx.box, xx)))),
            Ex = "reactor" === cx.kind ? this.plans.layoutOf(cx.box.ctrl) : null,
            Bx = vx && !cx.formed ? iP(cx, Hx, this.goal) : -1;
          Bx >= 0 && rx.push([MH(cx.box, Bx), CP(cx.box, Bx)]);
          const ox = lH(cx.box);
          for (let rx = 0; rx < ox; rx++) {
            const ox = MH(cx.box, rx),
              fx = Hx(ox),
              Tx = null === fx ? null : OP(cx, rx, fx, xx, vx, Ex);
            if (null !== Tx) {
              const xx = "wrong" !== Tx && NP(cx.box, rx, Bx),
                Ex = xx ? `${Tx}Dim` : Tx;
              let Hx = Kx.get(Ex);
              Hx || (Hx = {
                draw: {
                  ghost: Tx,
                  dim: xx
                },
                list: []
              }, Kx.set(Ex, Hx)), Hx.list.push(ox)
            }
          }
        }
        if (vx && this.startsBattery && this.goal) {
          const [xx, Ex, rx] = this.goal, vx = [];
          for (const [Kx, Bx, ox] of KZ) {
            const fx = [xx + Kx, Ex + Bx, rx + ox];
            "Air" === Hx(fx) && vx.push(fx)
          }
          if (vx.length > 0) {
            var Bx;
            const xx = null !== (Bx = Kx.get("cell")) && void 0 !== Bx ? Bx : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            xx.list.push(...vx), Kx.set("cell", xx)
          }
        }
        const ox = [...Kx.keys()].sort(),
          fx = [...ox.map((xx => `${xx}:${Kx.get(xx).list.join(";")}`)), `cue:${rx.join(";")}`].join("|");
        if (fx !== this.shownKey) {
          this.shownKey = fx, this.clearMeshes(xx);
          for (const Ex of ox) {
            const {
              draw: Hx,
              list: rx
            } = Kx.get(Ex);
            this.meshes.push(this.build(xx, Hx, rx))
          }
          for (const [Ex, Hx] of rx) this.cues.push((0, eP.m)(xx, BZ(Ex, Hx), rZ))
        }
      }
      build(xx, Ex, Hx) {
        let {
          ghost: Kx,
          dim: rx
        } = Ex;
        const {
          size: vx,
          colour: Bx,
          alpha: ox
        } = EZ[Kx], fx = Hx[0], cx = [], Tx = [];
        for (const [px, hx, Px] of Hx)(0, eP.i)(cx, Tx, [px - fx[0] + .5, hx - fx[1] + .5, Px - fx[2] + .5], [vx, vx, vx]);
        return xx.createGameMesh({
          positions: cx,
          indices: Tx
        }, {
          rgb: Bx,
          alpha: ox * (rx ? .3 : 1)
        }, fx)
      }
      clearMeshes(xx) {
        for (const Ex of [...this.meshes, ...this.cues]) xx.disposeGameMesh(Ex);
        this.meshes = [], this.cues = []
      }
    }
    const PZ = [.56, .83, 1],
      ZZ = [1, .3, .25];
    class jZ {
      constructor(xx) {
        this.plans = xx, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(xx, Ex, Hx) {
        var Kx;
        const rx = performance.now();
        if (rx - this.lastCheckMs < 150) return;
        this.lastCheckMs = rx;
        const vx = Ex => oZ(xx, Ex),
          Bx = null === (Kx = xx.Tm(Ex)) || void 0 === Kx ? void 0 : Kx.name,
          ox = Bx && "Reactor Frame" === uH(Bx) ? xx.getTargetedBlock() : null,
          fx = ox ? [ox.bP[0], ox.bP[1], ox.bP[2]] : null,
          cx = null !== fx && "Air" === vx(fx) && fx.every(((xx, Ex) => Math.abs(xx + .5 - Hx[Ex]) <= 8)) ? xZ(fx, Hx, vx, (xx => this.inPlan(xx))) : null,
          Tx = cx ? `${cx.box.ctrl.join()}|${cx.box.rot}|${cx.fits}` : "";
        Tx !== this.shownKey && this.show(xx, Tx, cx)
      }
      dispose(xx) {
        this.clear(xx), this.shownKey = ""
      }
      inPlan(xx) {
        return this.plans.all().some((Ex => JH(Ex.box, xx) >= 0))
      }
      show(xx, Ex, Hx) {
        if (this.clear(xx), this.shownKey = Ex, !Hx) return;
        const {
          box: Kx,
          fits: rx
        } = Hx, vx = rx ? PZ : ZZ, {
          lo: Bx,
          hi: ox
        } = ff(Kx);
        this.meshes.push((0, eP.m)(xx, (0, eP.o)(Bx, ox, .05), {
          rgb: vx,
          alpha: 1
        }));
        const fx = [],
          cx = MH(Kx, 0)[1];
        for (let Tx = 0; Tx < Kx.w * Kx.d; Tx++) {
          const [xx, , Ex] = MH(Kx, Tx);
          fx.push([
            [xx + .5, cx + .02 + .01, Ex + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, eP.m)(xx, fx, {
          rgb: vx,
          alpha: .25
        }))
      }
      clear(xx) {
        for (const Ex of this.meshes) xx.disposeGameMesh(Ex);
        this.meshes = []
      }
    }
    const YZ = "buildAFactory2Game:";

    function SZ(xx, Ex, Hx) {
      const Kx = xx => {
          const [Hx, Kx, rx] = xx.box.ctrl;
          return Hx === Ex[0] && Kx === Ex[1] && rx === Ex[2]
        },
        rx = xx.find((xx => Kx(xx) || JH(xx.box, Ex) >= 0));
      if (!rx) return null;
      const vx = function(xx, Ex, Hx) {
        const {
          w: Kx,
          h: rx,
          d: vx
        } = xx.box, Bx = "reactor" === xx.kind ? `${YZ}rxTitle` : `${YZ}batTitle`;
        if (xx.formed) return {
          key: `${YZ}lookPlanFormed`,
          kindKey: Bx,
          w: Kx,
          h: rx,
          d: vx,
          count: 0
        };
        let ox = 0,
          fx = 0;
        for (let Tx = 0; Tx < lH(xx.box); Tx++) {
          const Ex = Hx(MH(xx.box, Tx)),
            Kx = null === Ex ? "ok" : WH(xx.kind, eH(xx.box, Tx), Ex);
          ox += "missing" === Kx ? 1 : 0, fx += "wrong" === Kx || "blocked" === Kx ? 1 : 0
        }
        const cx = function(xx, Ex, Hx) {
          if (Ex < 0 || null === Hx) return;
          const Kx = eH(xx.box, Ex),
            rx = WH(xx.kind, Kx, Hx);
          return "blocked" === rx ? `${YZ}lookWhy_blocked` : "wrong" === rx ? "ctrl" === Kx ? `${YZ}lookWhy_ctrl` : `${YZ}lookWhy_reactor_${Kx}` : void 0
        }(xx, JH(xx.box, Ex), Hx([Ex[0], Ex[1], Ex[2]]));
        if (ox > 0) return {
          key: `${YZ}lookPlanToBuild`,
          kindKey: Bx,
          w: Kx,
          h: rx,
          d: vx,
          count: ox,
          why: cx
        };
        if (fx > 0) return {
          key: `${YZ}lookPlanTakeOut`,
          kindKey: Bx,
          w: Kx,
          h: rx,
          d: vx,
          count: fx,
          why: cx
        };
        return {
          key: "reactor" === xx.kind ? `${YZ}lookPlanNoRods` : `${YZ}lookPlanDone`,
          kindKey: Bx,
          w: Kx,
          h: rx,
          d: vx,
          count: 0
        }
      }(rx, Ex, Hx);
      return "reactor" === rx.kind && Kx(rx) ? {
        ...vx,
        ctrl: !0
      } : vx
    }

    function dZ(xx, Ex) {
      return xx === Ex || null !== xx && null !== Ex && xx.key === Ex.key && xx.kindKey === Ex.kindKey && xx.w === Ex.w && xx.h === Ex.h && xx.d === Ex.d && xx.count === Ex.count && xx.why === Ex.why && xx.ctrl === Ex.ctrl
    }

    function GZ() {
      return performance.now()
    }
    class uZ {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
        this.now = xx, this.sentAt = void 0, this.sentAt = xx()
      }
      answered() {
        return this.age() > Gr.c
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class aZ {
      constructor() {
        this.echoes = []
      }
      add(xx) {
        this.echoes = this.echoes.filter((xx => !xx.answered())), this.echoes.push(xx)
      }
      answered() {
        var xx, Ex;
        return null === (xx = null === (Ex = this.echoes.at(-1)) || void 0 === Ex ? void 0 : Ex.answered()) || void 0 === xx || xx
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((xx => xx.answered()))
      }
      age() {
        var xx, Ex;
        return null !== (xx = null === (Ex = this.echoes.at(-1)) || void 0 === Ex ? void 0 : Ex.age()) && void 0 !== xx ? xx : null
      }
      clear() {
        this.echoes = []
      }
    }
    class RZ {
      constructor(xx) {
        this.send = xx, this.value = null, this.sent = null, this.echoes = new aZ, this.down = !1, this.timer = null
      }
      shown(xx) {
        return null === this.value ? xx : this.down || this.value !== this.sent ? this.value : xx === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), xx) : this.value
      }
      pendingFor(xx) {
        return null !== this.value && this.value === this.sent && xx !== this.value ? this.echoes.age() : null
      }
      assume(xx, Ex) {
        this.disarm(), this.down = !1, this.value = xx, this.sent = xx, this.echoes.clear(), this.echoes.add(Ex)
      }
      press() {
        this.down = !0
      }
      drag(xx) {
        this.value = xx, this.arm(this.down ? 1e3 : 400)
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
      arm(xx) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), xx)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class tZ {
      constructor() {
        this.pending = new Map
      }
      set(xx, Ex, Hx) {
        var Kx;
        const rx = null !== (Kx = this.pending.get(xx)) && void 0 !== Kx ? Kx : {
          on: Ex,
          echoes: new aZ
        };
        rx.on = Ex, rx.echoes.add(Hx), this.pending.set(xx, rx)
      }
      shown(xx) {
        let Ex = xx;
        for (const [Hx, {
            on: Kx,
            echoes: rx
          }] of this.pending) 0 !== (xx & Hx) === Kx && rx.agreeCounts() || rx.answered() ? this.pending.delete(Hx) : Ex = Kx ? Ex | Hx : Ex & ~Hx;
        return Ex
      }
      pendingMask() {
        let xx = 0;
        for (const Ex of this.pending.keys()) xx |= Ex;
        return xx
      }
      pendingFor(xx) {
        let Ex = null;
        for (const [Kx, {
            on: rx,
            echoes: vx
          }] of this.pending) {
          if (void 0 !== xx && 0 !== (xx & Kx) === rx) continue;
          const Bx = vx.age();
          var Hx;
          if (null !== Bx) Ex = Math.max(null !== (Hx = Ex) && void 0 !== Hx ? Hx : 0, Bx)
        }
        return Ex
      }
      clear() {
        this.pending.clear()
      }
    }
    class AZ {
      constructor() {
        this.dims = null, this.echoes = new aZ, this.unmet = null
      }
      shown(xx) {
        var Ex;
        return this.dims && (bZ(this.dims, xx) && this.echoes.agreeCounts() || this.echoes.answered()) && (bZ(this.dims, xx) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Ex = this.dims) && void 0 !== Ex ? Ex : xx
      }
      takeUnmet() {
        const xx = this.unmet;
        return this.unmet = null, xx
      }
      set(xx, Ex) {
        this.dims = xx, this.echoes.add(Ex)
      }
      pendingFor(xx) {
        return null === this.dims || xx && bZ(this.dims, xx) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function bZ(xx, Ex) {
      return xx[0] === Ex[0] && xx[1] === Ex[1] && xx[2] === Ex[2]
    }
    class QZ {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
        this.now = xx, this.taps = new Map
      }
      tap(xx, Ex, Hx) {
        return !this.busy(xx) && (this.taps.set(xx, {
          at: this.now(),
          done: Ex
        }), Hx(), !0)
      }
      settle(xx) {
        for (const [Ex, Hx] of [...this.taps]) Hx.done(xx) && this.taps.delete(Ex)
      }
      busy(xx) {
        const Ex = this.taps.get(xx);
        return !!Ex && (!(this.now() - Ex.at >= Gr.c) || (this.taps.delete(xx), !1))
      }
      busyIds() {
        const xx = new Set;
        for (const Ex of [...this.taps.keys()]) this.busy(Ex) && xx.add(Ex);
        return xx
      }
      clear() {
        this.taps.clear()
      }
    }

    function nZ() {
      return performance.now()
    }

    function wZ(xx) {
      const Ex = xx.baf2RxNeed.map((xx => {
        let [Ex, Hx] = xx;
        return [Ex, Hx]
      }));
      return JSON.stringify([xx.baf2RxFormed, Ex, xx.baf2RxBad, xx.baf2RxCells])
    }

    function DZ(xx, Ex) {
      const Hx = 0 !== (Ex & qx),
        Kx = 0 !== (xx.baf2RxFlags & qx);
      return !Hx || Kx || "running" !== xx.baf2RxState && "idle" !== xx.baf2RxState ? !Hx && Kx && "scram" === xx.baf2RxState && xx.baf2RxFuel > 0 ? "idle" : xx.baf2RxState : "scram"
    }

    function FZ(xx) {
      return JSON.stringify([xx.baf2BatFormed, xx.baf2BatNeed, xx.baf2BatBad])
    }

    function XZ(xx) {
      return xx.join(",")
    }
    class qZ {
      constructor() {
        this.listeners = new Set
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class gZ {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(xx, Ex) {
        this.lastAt = xx, this.lastUntil = xx + Ex
      }
      answered(xx) {
        return this.lastAt >= xx || xx < this.lastUntil
      }
    }
    class VZ {
      constructor(xx, Ex) {
        this.send = xx, this.now = Ex, this.hold = new AZ, this.picked = null, this.notTaken = null
      }
      shown(xx) {
        const Ex = this.hold.shown(xx);
        if (this.hold.takeUnmet() && this.picked) {
          var Hx;
          const {
            plans: Ex,
            ctrl: Kx,
            at: rx
          } = this.picked;
          this.picked = null, Ex.unpredict(Kx), null === (Hx = this.notTaken) || void 0 === Hx || Hx.call(this, xx, rx)
        }
        return Ex
      }
      pendingFor(xx) {
        return this.hold.pendingFor(xx)
      }
      PP(xx, Ex, Hx) {
        xx.predictSize(Ex, Hx), this.picked = {
          plans: xx,
          ctrl: Ex,
          at: this.now()
        }, this.send(Xx(Ex, "plan", ...Hx)), this.hold.set(Hx, new uZ(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class IZ {
      constructor(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nZ;
        this.plans = xx, this.readInterior = Ex, this.sendRequest = Hx, this.now = Kx, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new tZ, this.throttle = void 0, this.oneShots = void 0, this.listeners = new qZ, this.redraw = null, this.size = new VZ(Hx, Kx), this.oneShots = new QZ(Kx), this.throttle = new RZ((xx => this.sendEchoed("throttle", xx)))
      }
      set(xx) {
        !xx.baf2RxOpen && this.raw && XZ(this.raw.baf2RxAt) === XZ(xx.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(xx), this.ap(xx)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(xx) {
        this.size.notTaken = xx
      }
      resize(xx) {
        this.raw && (this.size.PP(this.plans, this.raw.baf2RxAt, xx), this.ap(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const xx = this.raw.baf2RxAt;
        this.plans.setStarter(xx, !this.plans.showsStarter(xx)), this.ap(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.ap(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.ap(this.raw)
      }
      send(xx) {
        if (this.raw) {
          for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
          this.sendRequest(Xx(this.raw.baf2RxAt, xx, ...Hx))
        }
      }
      tap(xx, Ex) {
        this.raw && this.oneShots.tap(xx, function(xx, Ex) {
          if ("start" === xx) return xx => 0 === (xx.baf2RxFlags & qx);
          if ("odConfirm" === xx) return xx => 0 !== (xx.baf2RxFlags & gx);
          const Hx = wZ(Ex);
          return xx => wZ(xx) !== Hx
        }(xx, this.raw), Ex) && ("start" === xx && (this.startedAt = this.now()), this.ap(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(qx, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(xx, Ex) {
        if (!this.raw) return;
        const Hx = xx === qx ? this.sendEchoed(Ex ? "scram" : "start") : this.sendEchoed("od", Ex ? 1 : 0);
        this.flags.set(xx, Ex, Hx), Ex && xx === qx && this.throttle.assume(0, Hx), this.ap(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(xx) {
        this.throttle.drag(xx), this.raw && this.ap(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.ap(this.raw)
      }
      subscribe(xx) {
        return this.listeners.subscribe(xx)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(xx) {
        for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
        return this.sendRequest(Xx(this.raw.baf2RxAt, xx, ...Hx)), new uZ(this.now)
      }
      ap(xx) {
        var Ex;
        this.raw = xx;
        const Hx = this.flags.shown(xx.baf2RxFlags),
          Kx = {
            ...xx,
            baf2RxFlags: Hx,
            baf2RxTarget: this.throttle.shown(xx.baf2RxTarget),
            baf2RxState: DZ(xx, Hx)
          },
          rx = this.size.shown(Kx.baf2RxDims),
          vx = this.throttle.pendingFor(),
          Bx = [this.throttle.pendingFor(xx.baf2RxTarget), this.flags.pendingFor(xx.baf2RxFlags), this.size.pendingFor(xx.baf2RxDims)].some((xx => null !== xx)),
          ox = this.oneShots.busyIds(),
          fx = Kx.baf2RxAt;
        let cx, Tx, px = null,
          hx = [Math.max(0, rx[0] - 2), Math.max(0, rx[1] - 2), Math.max(0, rx[2] - 2)];
        if (Kx.baf2RxFormed) {
          const [xx, Ex, Hx] = Kx.baf2RxDims;
          hx = [Math.max(0, xx - 2), Math.max(0, Ex - 2), Math.max(0, Hx - 2)], cx = Array.from(Kx.baf2RxCells, Number), Tx = `${hx.join(",")}:${Kx.baf2RxCells}`
        } else {
          var Px;
          const xx = null === (Px = this.plans.planAt(fx)) || void 0 === Px ? void 0 : Px.box,
            Ex = xx ? gH(xx, "reactor", ...rx) : XH(fx, 1, ...rx, qH("reactor", rx[0])),
            Hx = this.readInterior(Ex);
          px = wo(hx, Hx), cx = Hx, Tx = `${hx.join(",")}:${Hx.join("")}`
        }(null === (Ex = this.looksOf) || void 0 === Ex ? void 0 : Ex.key) !== Tx && (this.looksOf = {
          key: Tx,
          looks: Vo(hx, cx)
        }), this.view = {
          status: Kx,
          dims: rx,
          plan: px,
          inner: hx,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(fx),
          odConfirmed: this.odConfirmed || 0 !== (Kx.baf2RxFlags & kx),
          guide: this.plans.guideOn(),
          throttlePending: null !== vx,
          pendingFlags: this.flags.pendingMask(),
          busy: ox,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (Bx || ox.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.ap(this.raw)
        }), 250))
      }
    }
    class lZ {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nZ;
        this.plans = xx, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new qZ, this.redraw = null, this.size = new VZ(Ex, Hx), this.oneShots = new QZ(Hx)
      }
      set(xx) {
        !xx.baf2BatOpen && this.view && XZ(this.view.status.baf2BatAt) === XZ(xx.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(xx), this.ap(xx)
      }
      tap(xx, Ex) {
        if (!this.view) return;
        const Hx = FZ(this.view.status);
        this.oneShots.tap(xx, (xx => FZ(xx) !== Hx), Ex) && this.ap(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(xx) {
        this.size.notTaken = xx
      }
      resize(xx) {
        this.view && (this.size.PP(this.plans, this.view.status.baf2BatAt, xx), this.ap(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.ap(this.view.status)
      }
      subscribe(xx) {
        return this.listeners.subscribe(xx)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      ap(xx) {
        const Ex = this.size.shown(xx.baf2BatDims),
          Hx = this.oneShots.busyIds();
        this.view = {
          status: xx,
          dims: Ex,
          capacity: No(Ex, xx.baf2BatDims) ? xx.baf2BatCapacity : Uo(...Ex),
          guide: this.plans.guideOn(),
          busy: Hx
        }, this.listeners.notify(), Hx.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.ap(this.view.status)
        }), 250))
      }
    }
    const yZ = "buildAFactory2Game:";

    function UZ() {
      var xx;
      const Ex = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!Ex) return null;
      const Hx = Ex.querySelector(".ExitButton");
      return function(xx, Ex) {
        const Hx = Ex ? Ex.left - 8 : xx.right;
        return {
          left: xx.left,
          top: xx.top,
          width: Math.max(0, Hx - xx.left),
          height: xx.height
        }
      }(Ex.getBoundingClientRect(), null !== (xx = null === Hx || void 0 === Hx ? void 0 : Hx.getBoundingClientRect()) && void 0 !== xx ? xx : null)
    }
    const kZ = (0, Kx.memo)((function(xx) {
      let {
        store: Ex
      } = xx;
      const {
        t: Hx
      } = (0, pr.J)(), [rx, vx] = (0, Kx.useState)((() => Ex.get())), [Bx, ox] = (0, Kx.useState)((() => performance.now()));
      (0, Kx.useEffect)((() => (vx(Ex.get()), Ex.subscribe((() => {
        vx(Ex.get()), ox(performance.now())
      })))), [Ex]);
      const {
        alarm: fx,
        boomAt: cx
      } = rx, Tx = null !== fx && null !== fx.secs, [px, hx] = (0, Kx.useState)(null);
      (0, Kx.useEffect)((() => {
        if (!Tx) return;
        hx(UZ());
        const xx = setInterval((() => {
          ox(performance.now()), hx(UZ())
        }), 250);
        return () => {
          clearInterval(xx)
        }
      }), [Tx]);
      const [Px, Zx] = (0, Kx.useState)(!1);
      return (0, Kx.useEffect)((() => {
        if (cx === -1 / 0) return;
        Zx(!0);
        const xx = setTimeout((() => {
          Zx(!1)
        }), 1300);
        return () => {
          clearTimeout(xx)
        }
      }), [cx]), (0, vv.jsxs)(vv.Fragment, {
        children: [null !== fx && (0, vv.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: Hx(fx.hot ? `${yZ}rxAlarmSiren` : `${yZ}rxAlarmDamaged`, {
            amount: String(fx.damage)
          })
        }), null !== fx && null !== fx.secs && (0, vv.jsx)("div", {
          className: px ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== px && void 0 !== px ? px : void 0,
          "aria-live": "assertive",
          children: Hx(`${yZ}rxAlarmCountdown`, {
            amount: String((jx = fx.secs, Yx = Bx - fx.receivedAt, Math.max(1, Math.ceil(jx - Yx / 1e3))))
          })
        }), Px && (0, vv.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var jx, Yx
    }));
    class MZ {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      ph(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Hx = xx.baf2RxAlarmAt.join(",");
        let Kx = this.snapshot.boomAt;
        if (xx.baf2RxAlarmBoom) this.byReactor.delete(Hx), Kx = Ex;
        else if (xx.baf2RxAlarmDamage <= 0) this.byReactor.delete(Hx);
        else {
          var rx;
          this.byReactor.set(Hx, {
            damage: xx.baf2RxAlarmDamage,
            secs: null !== (rx = xx.baf2RxAlarmSecs) && void 0 !== rx ? rx : null,
            hot: !0 === xx.baf2RxAlarmHot,
            receivedAt: Ex
          })
        }
        this.ap(Kx)
      }
      retain(xx) {
        let Ex = !1;
        for (const Hx of [...this.byReactor.keys()]) xx.has(Hx) || (this.byReactor.delete(Hx), Ex = !0);
        Ex && this.ap(this.snapshot.boomAt)
      }
      has(xx) {
        return this.byReactor.has(xx)
      }
      get() {
        return this.snapshot
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      ap(xx) {
        let Ex = null;
        for (const Hx of this.byReactor.values())(!Ex || Hx.damage > Ex.damage) && (Ex = Hx);
        this.snapshot = {
          alarm: Ex,
          boomAt: xx
        };
        for (const Hx of this.listeners) Hx()
      }
    }
    const JZ = {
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

    function eZ(xx) {
      return [xx[0], xx[1], xx[2]]
    }

    function mZ(xx) {
      return `${xx[0]},${xx[1]},${xx[2]}`
    }
    class LZ {
      constructor(xx) {
        if (this.plans = xx, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var xx;
            return {
              active: this.glows.flatMap((xx => {
                let {
                  record: Ex
                } = xx;
                return Ex ? [Ex] : []
              })),
              log: [...null !== (xx = this.devLog) && void 0 !== xx ? xx : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var xx;
        return null !== (xx = this.devLog) && void 0 !== xx ? xx : []
      }
      check(xx, Ex, Hx) {
        const Kx = new Set(Ex.map((xx => mZ(xx.box.ctrl))));
        for (const Bx of function(xx, Ex) {
            const Hx = [],
              Kx = new Map(xx);
            xx.clear();
            for (const rx of Ex) {
              const Ex = UP(rx.box.ctrl),
                vx = rx.formed ? rx.level : 0;
              xx.set(Ex, vx), vx > 0 && 0 === Kx.get(Ex) && Hx.push(rx)
            }
            return Hx
          }(this.levels, this.plans.all())) Kx.has(mZ(Bx.box.ctrl)) && this.show(xx, Bx, "on", Hx);
        const rx = this.plans.lastFormed();
        if (null === rx || rx.receivedAt <= this.flashedAt) return null;
        this.flashedAt = rx.receivedAt;
        const vx = function(xx, Ex) {
          var Hx;
          const Kx = UP(xx);
          return null !== (Hx = Ex.find((xx => UP(xx.box.ctrl) === Kx))) && void 0 !== Hx ? Hx : null
        }(rx.ctrl, Ex);
        return vx && this.show(xx, vx, "formed", Hx), vx
      }
      fade(xx, Ex) {
        0 !== this.glows.length && (this.glows = this.glows.filter((Hx => {
          let {
            mesh: Kx,
            glow: rx,
            startMs: vx,
            record: Bx
          } = Hx;
          const ox = (Ex - vx) / JZ[rx].ms;
          return ox >= 1 ? (xx.disposeGameMesh(Kx), Bx && (Bx.endMs = Ex), !1) : (xx.setGameMesh(Kx, {
            visibility: "formed" === rx ? 1 - ox : Math.sin(Math.PI * ox)
          }), !0)
        })))
      }
      dispose(xx) {
        for (const {
            mesh: Hx
          }
          of this.glows) xx.disposeGameMesh(Hx);
        this.glows = [], this.levels.clear();
        const Ex = "undefined" !== typeof window ? window : null;
        (null === Ex || void 0 === Ex ? void 0 : Ex.baf2Glows) === this.devAccessor && delete Ex.baf2Glows
      }
      show(xx, Ex, Hx, Kx) {
        const {
          lo: rx,
          hi: vx
        } = ff(Ex.box);
        let Bx = null;
        this.devLog && (Bx = {
          glow: Hx,
          ctrl: eZ(Ex.box.ctrl),
          lo: eZ(rx),
          hi: eZ(vx),
          startMs: Kx,
          endMs: null
        }, this.devLog.push(Bx), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(xx, Hx, (0, eP.o)(rx, vx, JZ[Hx].thick)),
          glow: Hx,
          startMs: Kx,
          record: Bx
        })
      }
      build(xx, Ex, Hx) {
        const Kx = (0, eP.m)(xx, Hx, {
          rgb: JZ[Ex].colour,
          alpha: 1
        });
        return xx.setGameMesh(Kx, {
          visibility: 0
        }), Kx
      }
    }
    const OZ = 1 / .6,
      WZ = {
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
        blendMode: co.f.Standard,
        soft: !0
      },
      iZ = {
        ...WZ,
        size: [.25, .4],
        count: 2
      };

    function zZ(xx) {
      return {
        colours: [xx, xx],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: co.f.Add,
        soft: !1
      }
    }
    const NZ = zZ([150, 225, 255]),
      CZ = zZ([185, 145, 255]),
      sZ = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function xj(xx) {
      const Ex = tE[xx];
      return null === Ex.fuelSlot || WE(Ex) ? sZ.includes(xx) ? CZ : NZ : WZ
    }
    const Ej = {
        kind: "smokePuff"
      },
      Hj = [.2, .025, .2];

    function Kj(xx, Ex) {
      const [
        [Hx, Kx, rx],
        [vx, Bx, ox]
      ] = xx.colours;
      return {
        texture: xx.soft ? Ej : "square_particle",
        capacity: Ex,
        minLifeTime: xx.life[0] / OZ,
        maxLifeTime: xx.life[1] / OZ,
        minEmitPower: xx.power[0] * OZ,
        maxEmitPower: xx.power[1] * OZ,
        minSize: xx.size[0],
        maxSize: xx.size[1],
        emitRate: 0,
        gravity: [0, xx.lift * OZ * OZ, 0],
        dir1: [-xx.spread, 1, -xx.spread],
        dir2: [xx.spread, 1, xx.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Hx, Kx, rx, xx.alpha],
          maxColor: [vx, Bx, ox, xx.alpha]
        }, {
          timeFraction: 1,
          minColor: [Hx, Kx, rx, 0],
          maxColor: [vx, Bx, ox, 0]
        }],
        blendMode: xx.blendMode
      }
    }
    class rj {
      constructor(xx) {
        this.fixed = xx, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(xx, Ex, Hx) {
        var Kx;
        if (Hx === this.lastFrame) return !1;
        this.lastFrame = Hx;
        const rx = this.at;
        rx[0] = Ex[0] + .5, rx[1] = Ex[1] + 1.025, rx[2] = Ex[2] + .5;
        const vx = null !== (Kx = this.fixed) && void 0 !== Kx ? Kx : ox() ? iZ : WZ;
        let Bx = this.particles.get(vx);
        return Bx || (Bx = xx.createParticles(function(xx) {
          return Kj(xx, Math.ceil(12 * xx.count * xx.life[1]) + xx.count)
        }(vx), {
          pos: rx,
          half: Hj
        }), this.particles.set(vx, Bx)), Bx.moveTo(rx), Bx.emit(vx.count), !0
      }
      dispose() {
        for (const xx of this.particles.values()) xx.stop();
        this.particles.clear()
      }
    }
    class vj {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(xx) {
        this.indexed = !0;
        for (const Ex of SE) {
          const Hx = xj(Ex);
          for (let Kx = 1; Kx <= 4; Kx++) {
            const rx = xx.blockNameToBlockId(`${Ex}|meta|rot${Kx}|Running`, !0);
            if (null === rx) continue;
            let vx = this.pufferIndexByStyle.get(Hx);
            void 0 === vx && (vx = this.pufferList.push(new rj(Hx === WZ ? null : Hx)) - 1, this.pufferIndexByStyle.set(Hx, vx)), this.pufferIndexById[rx] = vx + 1
          }
        }
      }
      onAfterRender(xx, Ex) {
        this.indexed || this.index(xx);
        const Hx = performance.now(),
          Kx = 0 === this.lastMs ? 0 : Math.min(Hx - this.lastMs, 250) / 1e3;
        this.lastMs = Hx, this.frame++, xx.particlesEnabled() ? (this.scan(xx, Ex), this.puff(xx, Kx)) : this.sources = []
      }
      dispose() {
        for (const xx of this.pufferList) xx.dispose();
        this.sources = [], this.found = []
      }
      scan(xx, Ex) {
        0 === this.scanRow && (this.origin = [Math.floor(Ex[0]) - 12, Math.floor(Ex[1]) - 6, Math.floor(Ex[2]) - 12]);
        const Hx = Math.min(this.scanRow + 16, 325),
          [Kx, rx, vx] = this.origin,
          Bx = this.hits;
        Bx.length = 0;
        for (let ox = this.scanRow; ox < Hx; ox++) {
          const Ex = Kx + ox % 25,
            Hx = rx + Math.floor(ox / 25);
          xx.scanBlocks(Ex, Hx, vx, Ex + 1, Hx + 1, vx + 25, this.pufferIndexById, Bx)
        }
        for (let ox = 0; ox < Bx.length; ox += 4) {
          const xx = Bx[ox + 3];
          this.found.push({
            pos: [Bx[ox], Bx[ox + 1], Bx[ox + 2]],
            fT: xx,
            puffer: this.pufferList[this.pufferIndexById[xx] - 1]
          })
        }
        this.scanRow = Hx, 325 === Hx && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(xx, Ex) {
        const Hx = this.sources.length;
        if (0 !== Hx) {
          this.budget = Math.min(this.budget + Math.min(Hx / 1.2, 12) * Ex, 2);
          for (let Ex = 0; Ex < Hx && this.budget >= 1; Ex++) {
            const Ex = this.sources[this.cursor % Hx];
            this.cursor = (this.cursor + 1) % Hx, xx.getBlockId(Ex.pos[0], Ex.pos[1], Ex.pos[2]) === Ex.fT && (Ex.puffer.puff(xx, Ex.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const Bj = {
        ...zZ([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      oj = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function fj(xx) {
      return 0 === xx.spots.length ? 0 : Math.min(1 * xx.level, 4)
    }

    function cj(xx) {
      return 0 === xx.glass.length ? 0 : Math.min(.75 * xx.level, 3)
    }

    function Tj(xx) {
      return `${xx.ctrl.join(",")}:${xx.rot}:${xx.cu},${xx.cv}:${xx.w},${xx.h},${xx.d}`
    }

    function pj(xx, Ex) {
      const Hx = Ex.w - 2,
        Kx = Ex.h - 2,
        rx = Ex.d - 2,
        vx = [];
      for (let Bx = 0; Bx < Hx * Kx * rx; Bx++) {
        const ox = Bx % Hx,
          fx = Math.floor(Bx / Hx) % rx,
          cx = Math.floor(Bx / (Hx * rx));
        if (ox > 0 && ox < Hx - 1 && fx > 0 && fx < rx - 1 && cx > 0 && cx < Kx - 1) continue;
        const Tx = MH(Ex, LH(Ex, Bx)),
          px = oZ(xx, Tx);
        if (null !== px && "Fuel Rod" === uH(px))
          for (const Ex of oj) {
            const Hx = [Tx[0] + Ex[0], Tx[1] + Ex[1], Tx[2] + Ex[2]];
            Pj(xx, Hx) && vx.push(Zj(Hx, Ex))
          }
      }
      return vx
    }

    function hj(xx, Ex) {
      const {
        lo: Hx,
        hi: Kx
      } = ff(Ex), rx = [];
      for (let vx = Hx[0]; vx < Kx[0]; vx++)
        for (let Ex = Hx[1]; Ex < Kx[1]; Ex++) {
          const Bx = vx === Hx[0] || vx === Kx[0] - 1 || Ex === Hx[1] || Ex === Kx[1] - 1 ? 1 : Math.max(1, Kx[2] - 1 - Hx[2]);
          for (let ox = Hx[2]; ox < Kx[2]; ox += Bx) {
            const Bx = [vx, Ex, ox];
            if (!Pj(xx, Bx)) continue;
            const fx = vx === Hx[0] ? oj[1] : vx === Kx[0] - 1 ? oj[0] : ox === Hx[2] ? oj[5] : ox === Kx[2] - 1 ? oj[4] : Ex === Hx[1] ? oj[3] : oj[2];
            rx.push(Zj(Bx, fx))
          }
        }
      return rx
    }

    function Pj(xx, Ex) {
      const Hx = oZ(xx, Ex);
      return null !== Hx && "Reactor Glass" === uH(Hx)
    }

    function Zj(xx, Ex) {
      return [
        [xx[0] + .5 + .55 * Ex[0], xx[1] + .5 + .55 * Ex[1], xx[2] + .5 + .55 * Ex[2]],
        [0 === Ex[0] ? .4 : .02, 0 === Ex[1] ? .4 : .02, 0 === Ex[2] ? .4 : .02]
      ]
    }
    class jj {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(xx, Ex, Hx, Kx) {
        const rx = [],
          vx = new Set;
        for (const cx of Ex) {
          var Bx, ox, fx;
          const {
            box: Ex
          } = cx;
          if ("reactor" !== cx.kind || cx.level <= 0 || (Ex.ctrl[0] - Hx[0]) ** 2 + (Ex.ctrl[1] - Hx[1]) ** 2 + (Ex.ctrl[2] - Hx[2]) ** 2 > 576) continue;
          const Tx = Tj(Ex);
          vx.add(Tx);
          let px = this.spots.get(Tx);
          if ((!px || Kx - px.at > 3e3) && (px = {
              at: Kx,
              spots: pj(xx, Ex),
              glass: hj(xx, Ex)
            }, this.spots.set(Tx, px)), 0 === px.spots.length && 0 === px.glass.length) continue;
          const hx = this.sparking.find((xx => xx.key === Tx));
          rx.push({
            key: Tx,
            level: cx.level,
            spots: px.spots,
            glass: px.glass,
            budget: null !== (Bx = null === hx || void 0 === hx ? void 0 : hx.budget) && void 0 !== Bx ? Bx : 0,
            cursor: null !== (ox = null === hx || void 0 === hx ? void 0 : hx.cursor) && void 0 !== ox ? ox : 0,
            glassBudget: null !== (fx = null === hx || void 0 === hx ? void 0 : hx.glassBudget) && void 0 !== fx ? fx : 0
          })
        }
        for (const cx of this.spots.keys()) vx.has(cx) || this.spots.delete(cx);
        this.sparking = rx
      }
      emit(xx, Ex, Hx) {
        var Kx;
        if (0 === this.sparking.length || !xx.particlesEnabled() || Hx === this.lastFrame) return;
        this.lastFrame = Hx;
        let rx = 0,
          vx = 0;
        for (const Zx of this.sparking) rx += fj(Zx), vx += cj(Zx);
        const Bx = rx > 8 ? 8 / rx : 1,
          ox = vx > 6 ? 6 / vx : 1;
        let fx, cx = null,
          Tx = null;
        for (const Zx of this.sparking) Zx.budget = Math.min(Zx.budget + fj(Zx) * Bx * Ex, 2), Zx.budget >= 1 && (!cx || Zx.budget > cx.budget) && (cx = Zx), Zx.glassBudget = Math.min(Zx.glassBudget + cj(Zx) * ox * Ex, 2), Zx.glassBudget >= 1 && (!Tx || Zx.glassBudget > Tx.glassBudget) && (Tx = Zx);
        if (cx) cx.budget--, fx = cx.spots[cx.cursor++ % cx.spots.length];
        else {
          if (!Tx) return;
          Tx.glassBudget--, fx = Tx.glass[Math.floor(Math.random() * Tx.glass.length)]
        }
        const [px, hx] = fx, Px = null !== (Kx = this.emitter) && void 0 !== Kx ? Kx : this.create(xx, px, hx);
        Px.moveTo(px, hx), Px.emit(Bj.count)
      }
      dispose() {
        var xx;
        null === (xx = this.emitter) || void 0 === xx || xx.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(xx, Ex, Hx) {
        const Kx = Math.ceil(14 * Bj.count * Bj.life[1]) + Bj.count;
        return this.emitter = xx.createParticles(Kj(Bj, Kx), {
          pos: Ex,
          half: Hx
        }), this.emitter
      }
    }
    const Yj = [2, 3.2],
      Sj = 1 / 3,
      dj = 1 / .6,
      Gj = {
        texture: Ej,
        capacity: Math.ceil(18 * Yj[1]) + 4,
        minLifeTime: Yj[0] / dj,
        maxLifeTime: Yj[1] / dj,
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
        blendMode: co.f.Standard
      };
    class uj {
      constructor(xx) {
        this.plans = xx, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new jj, this.frame = 0, this.outline = new LZ(xx)
      }
      onAfterRender(xx, Ex, Hx) {
        const Kx = performance.now(),
          rx = 0 === this.lastMs ? 0 : Math.min(Kx - this.lastMs, 250) / 1e3;
        if (this.lastMs = Kx, this.outline.fade(xx, Kx), this.puff(xx, rx, Hx), this.sparks.emit(xx, rx, this.frame++), Kx - this.lastCheckMs < 150) return;
        this.lastCheckMs = Kx;
        const vx = this.plans.all().filter((xx => xx.formed && aj(xx.box.ctrl, Hx) <= 4096));
        this.plumes = vx.filter((xx => "reactor" === xx.kind && xx.level > 0)).map((xx => ({
          box: xx.box,
          level: xx.level
        }))), this.updateHums(xx, Ex, vx, Hx), this.sparks.update(xx, vx, Hx, Kx), this.chimeFormed(xx, Ex, vx, Kx)
      }
      dispose(xx) {
        var Ex;
        this.outline.dispose(xx), null === (Ex = this.steam) || void 0 === Ex || Ex.dispose(), this.steam = null, this.sparks.dispose();
        for (const Hx of this.hums.values()) Hx.stop();
        this.hums.clear()
      }
      chimeFormed(xx, Ex, Hx, Kx) {
        const rx = this.outline.check(xx, Hx, Kx);
        rx && xx.playSound(Ex, "exp_levelup", .6, 1, {
          Cx: [rx.box.ctrl[0] + .5, rx.box.ctrl[1], rx.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(xx, Ex, Hx) {
        const Kx = this.plumes;
        if (0 === Kx.length || !xx.particlesEnabled()) return void(this.plumeBudget = 0);
        const rx = Kx.reduce(((xx, Ex) => xx + 3 * Ex.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + rx * Ex, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let vx = this.plumeCursor % (rx / 3);
        this.plumeCursor++;
        let Bx = Kx[0];
        for (const px of Kx) {
          if (vx < px.level) {
            Bx = px;
            break
          }
          vx -= px.level
        }
        const {
          lo: ox,
          hi: fx
        } = ff(Bx.box);
        if (function(xx, Ex, Hx) {
            const Kx = Math.max(xx[0] - Hx[0], 0, Hx[0] - Ex[0]),
              rx = Math.max(xx[2] - Hx[2], 0, Hx[2] - Ex[2]);
            return Math.hypot(Kx, Hx[1] - Ex[1], rx)
          }(ox, fx, Hx) < 6 && Math.random() > Sj) return;
        const cx = [(ox[0] + fx[0]) / 2, fx[1] + .05, (ox[2] + fx[2]) / 2],
          Tx = [(fx[0] - ox[0]) / 2 - .5, .05, (fx[2] - ox[2]) / 2 - .5];
        this.steam ??= xx.createParticles(Gj, {
          pos: cx,
          half: Tx
        }), this.steam.moveTo(cx, Tx), this.steam.emit(1)
      }
      updateHums(xx, Ex, Hx, Kx) {
        const rx = new Map;
        for (const Bx of Hx) "reactor" === Bx.kind && Bx.level > 0 && aj(Bx.box.ctrl, Kx) <= 576 && rx.set(`${vx=Bx.box.ctrl,`${vx[0]},${vx[1]},${vx[2]}`}:${Bx.level}`, Bx);
        var vx;
        for (const [Bx, ox] of this.hums) rx.has(Bx) || (ox.stop(), this.hums.delete(Bx));
        for (const [Bx, ox] of rx) {
          if (this.hums.has(Bx)) continue;
          const {
            lo: Hx,
            hi: Kx
          } = ff(ox.box), rx = [(Hx[0] + Kx[0]) / 2, Hx[1], (Hx[2] + Kx[2]) / 2], vx = xx.playSound(Ex, "rocketEngineLoop", .08 + .06 * ox.level, .55, {
            Cx: rx,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          vx && this.hums.set(Bx, vx)
        }
      }
    }

    function aj(xx, Ex) {
      return (xx[0] - Ex[0]) ** 2 + (xx[1] - Ex[1]) ** 2 + (xx[2] - Ex[2]) ** 2
    }
    class Rj {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      ph(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const Kx = [xx.baf2BombAt[0], xx.baf2BombAt[1], xx.baf2BombAt[2]],
          rx = xx.baf2BombR;
        if (xx.baf2BombBoom) {
          const xx = Math.hypot(Ex[0] - Kx[0], Ex[1] - Kx[1], Ex[2] - Kx[2]);
          this.ap({
            fuse: null,
            blast: {
              at: Kx,
              r: rx,
              receivedAt: Hx,
              distance: xx,
              flash: xx <= 3 * rx
            }
          })
        } else this.ap({
          ...this.snapshot,
          fuse: xx.baf2BombMs > 0 ? {
            at: Kx,
            r: rx,
            endsAt: Hx + xx.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      ap(xx) {
        this.snapshot = xx;
        for (const Ex of this.listeners) Ex()
      }
    }
    const tj = (0, Kx.memo)((function(xx) {
      var Ex;
      let {
        store: Hx
      } = xx;
      const {
        t: rx
      } = (0, pr.J)(), [vx, Bx] = (0, Kx.useState)((() => Hx.get())), [ox, fx] = (0, Kx.useState)((() => performance.now()));
      (0, Kx.useEffect)((() => (Bx(Hx.get()), Hx.subscribe((() => {
        Bx(Hx.get()), fx(performance.now())
      })))), [Hx]);
      const {
        fuse: cx,
        blast: Tx
      } = vx;
      (0, Kx.useEffect)((() => {
        if (!cx) return;
        const xx = setInterval((() => {
          fx(performance.now())
        }), 250);
        return () => {
          clearInterval(xx)
        }
      }), [cx]);
      const [px, hx] = (0, Kx.useState)(!1);
      (0, Kx.useEffect)((() => {
        if (null === Tx || void 0 === Tx || !Tx.flash) return;
        hx(!0);
        const xx = setTimeout((() => {
          hx(!1)
        }), 2500);
        return () => {
          clearTimeout(xx)
        }
      }), [Tx]);
      const Px = cx ? function(xx, Ex) {
        return xx.endsAt <= Ex ? 0 : Math.ceil((xx.endsAt - Ex) / 1e3)
      }(cx, ox) : 0;
      return (0, vv.jsxs)(vv.Fragment, {
        children: [Px > 0 && (0, vv.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: rx("buildAFactory2Game:bombCountdown", {
            amount: String(Px),
            radius: String(null !== (Ex = null === cx || void 0 === cx ? void 0 : cx.r) && void 0 !== Ex ? Ex : 0)
          })
        }), px && (0, vv.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function Aj(xx) {
      const Ex = Math.min(4, Math.max(1, xx / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * xx / 4)),
        capSpread: Math.min(5 * xx / 8, 24 * Ex),
        capThick: 6 * Ex,
        stemHalfWidth: 3 * Ex,
        puffScale: Ex
      }
    }
    class bj {
      constructor() {
        this.held = !1
      }
      hold(xx) {
        xx.getCameraFar() < 1e3 && (xx.setCameraFar(1e3), this.held = !0)
      }
      release(xx) {
        this.held && (this.held = !1, xx.setCameraFar(null))
      }
    }
    const Qj = 1 / .6,
      nj = [.2, .1, .2],
      wj = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      Dj = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: co.f.Standard,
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
      Fj = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: co.f.Standard,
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
      Xj = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: co.f.Standard,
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
      qj = {
        texture: Ej,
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
        blendMode: co.f.Add
      };
    class gj {
      constructor(xx) {
        this.store = xx, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new bj, this.timers = []
      }
      onAfterRender(xx, Ex) {
        const Hx = performance.now(),
          Kx = 0 === this.lastMs ? 0 : Math.min(Hx - this.lastMs, 250) / 1e3;
        this.lastMs = Hx;
        const {
          fuse: rx,
          blast: vx
        } = this.store.get();
        null !== vx && vx !== this.shownBlast && (this.shownBlast = vx, this.startBlast(xx, Ex, vx, Hx));
        const Bx = xx.particlesEnabled();
        null !== rx && rx.endsAt > Hx && Bx ? this.emitBeacon(xx, rx, Kx, Hx) : this.beaconBudget = 0, null !== this.cloud && (Hx - this.cloud.startMs > 33e3 ? this.disposeCloud(xx) : (this.far.hold(xx), Bx && this.emitCloud(xx, Kx, Hx)))
      }
      dispose(xx) {
        var Ex;
        null === (Ex = this.beacon) || void 0 === Ex || Ex.dispose(), this.beacon = null, this.disposeCloud(xx);
        for (const Hx of this.timers) clearTimeout(Hx);
        this.timers.length = 0
      }
      emitBeacon(xx, Ex, Hx, Kx) {
        const rx = Ex.endsAt - Kx < 5e3 ? 350 : 1e3,
          vx = .5 + .5 * Math.sin(2 * Math.PI * Kx / rx);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * vx * Hx, 4), this.beaconBudget < 1) return;
        const Bx = Math.floor(this.beaconBudget);
        this.beaconBudget -= Bx;
        const [ox, fx, cx] = Ex.at, Tx = [ox + .5, fx + 1.1, cx + .5];
        this.beacon ??= xx.createParticles(qj, {
          pos: Tx,
          half: nj
        }), this.beacon.moveTo(Tx), this.beacon.emit(Bx)
      }
      startBlast(xx, Ex, Hx, Kx) {
        var rx;
        null === (rx = this.beacon) || void 0 === rx || rx.dispose(), this.beacon = null, this.disposeCloud(xx);
        const vx = (0, oo.isMobile)() ? .5 : 1;
        this.streams = [Dj, Fj, Xj].map((xx => {
          const Ex = Math.round(xx.count * vx);
          return {
            spec: xx,
            particles: null,
            rate: Ex / ((xx.toMs - xx.fromMs) / 1e3),
            budget: 0,
            left: Ex
          }
        })), this.cloud = {
          blast: Hx,
          startMs: Kx
        };
        const Bx = Math.max(.25, 1 - Hx.distance / (6 * Hx.r)),
          ox = Hx.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [Hx, Kx, rx] of wj) Ij(xx, Ex, Hx, Bx * Kx, rx)
        }), ox))
      }
      emitCloud(xx, Ex, Hx) {
        const {
          blast: Kx,
          startMs: rx
        } = this.cloud, vx = Hx - rx, [Bx, ox, fx] = Kx.at, cx = Aj(Kx.r);
        for (const Tx of this.streams) {
          const {
            spec: Hx
          } = Tx;
          if (Tx.left <= 0 || vx < Hx.fromMs) continue;
          Tx.budget += Tx.rate * Ex;
          const rx = Math.min(Math.floor(Tx.budget), Tx.left);
          if (rx < 1) continue;
          Tx.budget -= rx, Tx.left -= rx;
          const px = Tx.particles ??= this.createStream(xx, Hx, Kx);
          if (Hx === Dj) {
            const xx = cx.stemHalfWidth;
            px.moveTo([Bx, ox + 1, fx], [xx, 1, xx])
          } else if (Hx === Fj) {
            const xx = cx.capSpread * Math.min(1, (vx - Hx.fromMs) / 3e3),
              Ex = Math.sqrt(Math.random()),
              Kx = 2 * Math.random() * Math.PI,
              rx = Math.cos(Kx) * Ex,
              Tx = Math.sin(Kx) * Ex,
              hx = Bx + rx * xx,
              Px = fx + Tx * xx,
              Zx = cx.capThick,
              jx = ox + cx.capHeight + Zx * (1 - Ex * Ex) * 2;
            px.setDirections([.7 * rx, .05, .7 * Tx], [rx, .2, Tx]), px.moveTo([hx, jx, Px], [Zx, Zx, Zx])
          } else {
            this.ringAngle += 2.39996;
            const xx = Math.cos(this.ringAngle),
              Ex = Math.sin(this.ringAngle);
            px.setDirections([xx, .05, Ex], [xx, .1, Ex]), px.moveTo([Bx + 2 * xx, ox + .5, fx + 2 * Ex], [0, .5, 0])
          }
          px.emit(rx)
        }
      }
      createStream(xx, Ex, Hx) {
        const {
          r: Kx
        } = Hx, rx = Math.max(Ex.life[0], Kx / 25), vx = Ex === Xj ? [.9 * rx, rx] : Ex.life, Bx = Aj(Kx), ox = Ex === Xj ? 1 : Bx.puffScale, fx = {
          texture: Ej,
          capacity: Ex.count + 4,
          minLifeTime: vx[0] / Qj,
          maxLifeTime: vx[1] / Qj,
          minSize: Ex.size[0] * ox,
          maxSize: Ex.size[1] * ox,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, Ex.gravity * Qj * Qj, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: Ex.from[0],
            maxColor: Ex.from[1]
          }, {
            timeFraction: .6,
            minColor: Vj(Ex.from[0], Ex.to[0]),
            maxColor: Vj(Ex.from[1], Ex.to[1])
          }, {
            timeFraction: 1,
            minColor: Ex.to[0],
            maxColor: Ex.to[1]
          }],
          blendMode: Ex.blend
        };
        if (Ex === Dj) {
          const xx = Bx.capHeight / ((vx[0] + vx[1]) / 2);
          fx.minEmitPower = .9 * xx * Qj, fx.maxEmitPower = 1.05 * xx * Qj, fx.dir1 = [-.1, 1, -.1], fx.dir2 = [.1, 1, .1]
        } else Ex === Fj ? (fx.minEmitPower = 1.2, fx.maxEmitPower = 2, fx.dir1 = [-1, .05, -1], fx.dir2 = [1, .2, 1]) : (fx.minEmitPower = 39.583333333333336, fx.maxEmitPower = 41.66666666666667, fx.dir1 = [1, 0, 0], fx.dir2 = [1, 0, 0]);
        return xx.createParticles(fx, {
          pos: Hx.at
        })
      }
      disposeCloud(xx) {
        for (const Hx of this.streams) {
          var Ex;
          null === (Ex = Hx.particles) || void 0 === Ex || Ex.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(xx)
      }
    }

    function Vj(xx, Ex) {
      return [(xx[0] + Ex[0]) / 2, (xx[1] + Ex[1]) / 2, (xx[2] + Ex[2]) / 2, .75 * xx[3]]
    }

    function Ij(xx, Ex, Hx, Kx, rx) {
      try {
        xx.playSound(Ex, Hx, Kx, rx)
      } catch (vx) {
        console.error(vx)
      }
    }
    const lj = {
        capacity: 720,
        perS: 100
      },
      yj = {
        capacity: 320,
        perS: 44
      };
    class Uj {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(xx, Ex) {
        this.zone = {
          centre: [...xx.centre],
          r: xx.r,
          band: xx.band ? [xx.band[0], xx.band[1]] : void 0
        }, this.endsAt = Ex
      }
      stop() {
        this.zone = null
      }
      ph(xx, Ex) {
        const {
          baf2FalloutMs: Hx,
          baf2FalloutAt: Kx,
          baf2FalloutR: rx,
          baf2FalloutY: vx
        } = xx;
        Hx > 0 && Kx && void 0 !== rx ? this.start({
          centre: Kx,
          r: rx,
          band: vx
        }, Ex + Hx) : this.stop()
      }
      perS(xx, Ex, Hx) {
        const Kx = this.zone;
        if (!Kx) return 0;
        const rx = this.endsAt - xx;
        return rx <= 0 ? (this.zone = null, 0) : Kx.band && (Ex[1] < Kx.band[0] || Ex[1] > Kx.band[1]) || Math.hypot(Ex[0] - Kx.centre[0], Ex[2] - Kx.centre[2]) > Kx.r ? 0 : Hx.perS * Math.min(1, rx / 5e3)
      }
    }
    const kj = [5, 7],
      Mj = [24, 8, 24],
      Jj = .5,
      ej = 1 / .6,
      mj = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Lj {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oo.isMobile)();
        this.state = new Uj, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(xx) {
          return xx ? yj : lj
        }(xx)
      }
      startFallout(xx, Ex) {
        this.state.start(xx, Ex)
      }
      stopFallout() {
        this.state.stop()
      }
      ph(xx) {
        this.state.ph(xx, performance.now())
      }
      onAfterRender(xx, Ex) {
        var Hx;
        const Kx = performance.now(),
          rx = 0 === this.lastMs ? 0 : Math.min(Kx - this.lastMs, 250) / 1e3;
        this.lastMs = Kx;
        const vx = this.state.perS(Kx, Ex, this.tier);
        if (vx <= 0 || !xx.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + vx * rx, vx / 4);
        const Bx = Math.floor(this.budget);
        if (Bx < 1) return;
        this.budget -= Bx;
        const ox = this.at;
        ox[0] = Ex[0], ox[1] = Ex[1] + 12, ox[2] = Ex[2];
        const fx = null !== (Hx = this.systems) && void 0 !== Hx ? Hx : this.create(xx, ox),
          cx = this.amounts;
        cx[0] = 0, cx[1] = 0;
        for (let Tx = 0; Tx < Bx; Tx++) cx[Math.random() < .3 ? 1 : 0]++;
        for (let Tx = 0; Tx < fx.length; Tx++) cx[Tx] > 0 && (fx[Tx].moveTo(ox, Mj), fx[Tx].emit(cx[Tx]))
      }
      dispose() {
        for (const Ex of null !== (xx = this.systems) && void 0 !== xx ? xx : []) {
          var xx;
          Ex.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(xx, Ex) {
        return this.systems = mj.map((Hx => {
          let {
            rgba: [Kx, rx, vx, Bx],
            share: ox
          } = Hx;
          const fx = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * ox),
            minLifeTime: kj[0] / ej,
            maxLifeTime: kj[1] / ej,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [Jj, -1, Jj],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Kx, rx, vx, 0]
            }, {
              timeFraction: .15,
              minColor: [Kx, rx, vx, Bx]
            }, {
              timeFraction: .8,
              minColor: [Kx, rx, vx, Bx]
            }, {
              timeFraction: 1,
              minColor: [Kx, rx, vx, 0]
            }],
            blendMode: co.f.Standard
          };
          return xx.createParticles(fx, {
            pos: Ex,
            half: Mj
          })
        })), this.systems
      }
    }
    const Oj = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function Wj(xx) {
      const Ex = /\|rot(\d)/.exec(xx);
      return Oj[Ex ? Number(Ex[1]) : 1]
    }
    var ij = Hx(732),
      zj = Hx(43533);
    const Nj = new Set(ij.n);

    function Cj(xx) {
      if (-2 !== xx.count) return null;
      const Ex = Nx(xx.item);
      return null !== Ex && Nj.has(Ex) ? Ex : null
    }

    function sj(xx) {
      const {
        width: Ex,
        height: Hx
      } = (0, zj.b)(xx).hitBoxDimensions;
      return .55 / Math.max(Ex, Hx)
    }

    function xY(xx, Ex, Hx) {
      if (!Hx) return !1;
      const Kx = xx[0] + .5 - Ex[0],
        rx = xx[1] + .5 - Ex[1],
        vx = xx[2] + .5 - Ex[2];
      return Kx * Kx + rx * rx + vx * vx <= 576
    }

    function EY(xx, Ex) {
      return Math.atan2(xx[0], xx[2]) + Math.PI + Ex
    }

    function HY(xx, Ex) {
      const Hx = 2 * Math.PI;
      return (xx + Hx * Ex / 1e4) % Hx
    }
    class KY {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = xx, this.now = Ex, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = xx.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(xx, Ex) {
        if (0 === this.farms.size) return;
        const Hx = this.now(),
          Kx = Number.isNaN(this.frameMs) ? 0 : Math.min(Hx - this.frameMs, 100);
        this.frameMs = Hx, Hx - this.checkedMs >= 1e3 && (this.checkedMs = Hx, this.check(xx, Ex));
        for (const rx of this.farms.values()) rx.shown && rx.running && null !== rx.model && Kx > 0 && (rx.spin = HY(rx.spin, Kx), rx.model.setPose(rx.feet, EY(rx.front, rx.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const xx of this.farms.values()) this.drop(xx);
        this.farms.clear()
      }
      sync() {
        const xx = new Set;
        for (const Ex of this.labels.list()) {
          const Hx = Cj(Ex);
          if (null === Hx) continue;
          xx.add(Ex.key);
          const Kx = this.farms.get(Ex.key);
          if ((null === Kx || void 0 === Kx ? void 0 : Kx.mob) === Hx) continue;
          Kx && this.drop(Kx);
          const [rx, vx, Bx] = Ex.pos;
          this.farms.set(Ex.key, {
            pos: Ex.pos,
            feet: [rx + .5, vx + 1, Bx + .5],
            mob: Hx,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [Ex, Hx] of this.farms) xx.has(Ex) || (this.drop(Hx), this.farms.delete(Ex));
        this.checkedMs = -1 / 0
      }
      check(xx, Ex) {
        for (const Hx of this.farms.values()) {
          const [Kx, rx, vx] = Hx.pos, Bx = oZ(xx, Hx.pos);
          null !== Bx && uH(Bx) === ex && xY(Hx.pos, Ex, "Air" === oZ(xx, [Kx, rx + 1, vx])) ? (Hx.running = Bx.endsWith("|Running"), Hx.front = Wj(Bx), null === Hx.model && (Hx.model = xx.createMobModel(Hx.mob, sj(Hx.mob)), null === Hx.model) || (Hx.model.setPose(Hx.feet, EY(Hx.front, Hx.spin)), Hx.shown || (Hx.model.setVisible(!0), Hx.shown = !0))) : (Hx.shown && null !== Hx.model && Hx.model.setVisible(!1), Hx.shown = !1)
        }
      }
      drop(xx) {
        var Ex;
        null === (Ex = xx.model) || void 0 === Ex || Ex.dispose(), xx.model = null, xx.shown = !1
      }
    }
    class rY {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(xx) {
        var Ex;
        this.island = xx.baf2ColIsland, this.islandSite = (Ex = xx.baf2ColSite) && 8 === Ex.length ? {
          spawnXZ: [Ex[0], Ex[1]],
          coreXZ: [Ex[2], Ex[3]],
          minXZ: [Ex[4], Ex[5]],
          maxXZ: [Ex[6], Ex[7]]
        } : null, this.views = xx.baf2ColList.map((xx => ({
          entry: TE(xx)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(xx) {
        this.status = xx, this.emit()
      }
      onOpen(xx) {
        this.openHeld = xx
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
        return this.views.map((xx => xx.entry))
      }
      entryAtRoot(xx) {
        var Ex;
        return null === (Ex = this.views.find((Ex => {
          let {
            entry: Hx
          } = Ex;
          return Hx.focus[0] === xx[0] && Hx.focus[1] === xx[1] + 1 && Hx.focus[2] === xx[2]
        }))) || void 0 === Ex ? void 0 : Ex.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(xx, Ex) {
        return Zf(this.entries(), xx, Ex)
      }
      lookSource() {
        return {
          handles: xx => HK(xx) >= 0 || KK(xx),
          line: (xx, Ex) => this.lookLine(xx, Ex),
          version: () => this.beamsVersion
        }
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const xx of this.listeners) xx()
      }
    }
    const vY = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((xx => xx / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((xx => [xx, xx + 1, xx + 2, xx, xx + 2, xx + 3]))
    };

    function BY(xx, Ex, Hx, Kx, rx, vx, Bx) {
      let ox = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const fx = Math.cos(ox),
        cx = Math.sin(ox),
        Tx = xx.positions.length / 3,
        {
          positions: px,
          indices: hx
        } = vY;
      for (let Px = 0; Px < px.length; Px += 3) {
        const ox = px[Px] * rx,
          Tx = px[Px + 2] * Bx;
        xx.positions.push(Ex + ox * fx + Tx * cx, Hx + px[Px + 1] * vx, Kx - ox * cx + Tx * fx)
      }
      for (const Px of hx) xx.indices.push(Tx + Px)
    }

    function oY(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return Ex < 1 ? {
        rgb: xx,
        alpha: Ex
      } : {
        rgb: xx,
        alpha: 1,
        opaque: !0
      }
    }
    class fY {
      constructor(xx, Ex) {
        this.style = xx, this.perSource = Ex, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(xx) {
        this.sources = xx, 0 === xx.length && (this.budget = 0)
      }
      zp(xx, Ex, Hx) {
        const Kx = this.sources.length;
        if (0 !== Kx) {
          var rx, vx;
          this.budget = Math.min(this.budget + (rx = Kx, vx = this.perSource, Math.min(rx * vx, wf) * Ex), 2);
          for (let Ex = 0; Ex < Kx && this.budget >= 1; Ex++) {
            const Ex = this.sources[this.cursor % Kx];
            this.cursor = (this.cursor + 1) % Kx;
            if (!(Math.max(Math.abs(Ex.x - Hx[0]), Math.abs(Ex.y - Hx[1]), Math.abs(Ex.z - Hx[2])) > 32)) return this.puff(xx, Ex), void this.budget--
          }
        }
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.dispose(), this.particles = null, this.sources = []
      }
      puff(xx, Ex) {
        let {
          x: Hx,
          y: Kx,
          z: rx,
          h: vx,
          faces: Bx
        } = Ex;
        const ox = function(xx, Ex, Hx, Kx, rx) {
            const [vx, Bx, ox] = rx[Math.floor(Math.random() * rx.length)], fx = .04, cx = (xx, Ex, Hx) => xx > 0 ? Ex + Hx + fx : xx < 0 ? Ex - fx : Ex + .1, Tx = (xx, Ex, Hx) => xx > 0 ? Ex + Hx + fx : xx < 0 ? Ex - fx : Ex + Hx - .1, px = [cx(vx, xx, 1), cx(Bx, Ex, Kx), cx(ox, Hx, 1)], hx = [Tx(vx, xx, 1), Tx(Bx, Ex, Kx), Tx(ox, Hx, 1)];
            return {
              pos: [(px[0] + hx[0]) / 2, (px[1] + hx[1]) / 2, (px[2] + hx[2]) / 2],
              half: [(hx[0] - px[0]) / 2, (hx[1] - px[1]) / 2, (hx[2] - px[2]) / 2],
              out: [vx, Bx, ox]
            }
          }(Hx, Kx, rx, vx, Bx),
          {
            style: fx
          } = this,
          cx = this.particles ??= xx.createParticles(Kj(fx, Math.ceil(fx.count * wf * fx.life[1]) + 4), ox);
        cx.moveTo(ox.pos, ox.half);
        const [Tx, px, hx] = ox.out, Px = fx.spread;
        cx.setDirections([Tx - Px, .6 + px, hx - Px], [Tx + Px, 1 + px, hx + Px]), cx.emit(fx.count)
      }
    }
    const cY = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class TY {
      constructor() {
        this.green = new fY(Ff.green, Qf), this.pink = new fY(Ff.pink, nf), this.colliders = [], this.lastMs = 0
      }
      setSources(xx) {
        this.colliders = xx;
        const Ex = [],
          Hx = [];
        for (const Kx of xx) {
          const [xx, rx, vx] = Kx.focus;
          Ex.push({
            x: xx,
            y: rx - 1,
            z: vx,
            h: 2,
            faces: cY
          });
          for (let Ex = 0; Ex < 4; Ex++) {
            if (!Kx.live[Ex]) continue;
            const [xx, rx, vx] = BK(Kx.focus, Ex, zH.LASER_D), [Bx, , ox] = vK[Ex], fx = cY.filter((xx => xx[0] !== Bx || xx[2] !== ox || 0 !== xx[1]));
            Hx.push({
              x: xx,
              y: rx,
              z: vx,
              h: 1,
              faces: fx
            })
          }
        }
        this.green.setSources(Ex), this.pink.setSources(Hx)
      }
      onAfterRender(xx) {
        const Ex = performance.now(),
          Hx = 0 === this.lastMs ? 0 : Math.min(Ex - this.lastMs, 250) / 1e3;
        if (this.lastMs = Ex, 0 === this.colliders.length || !xx.particlesEnabled()) return;
        const Kx = xx.getCameraPosition();
        this.green.zp(xx, Hx, Kx), this.pink.zp(xx, Hx, Kx)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const pY = 1.04,
      hY = oY([1, 120 / 255, 220 / 255]),
      PY = oY([1, .25, .25], .35);
    class ZY {
      constructor(xx) {
        this.store = xx, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new TY
      }
      onAfterRender(xx) {
        this.store.version() !== this.builtVersion && this.rebuild(xx);
        const Ex = performance.now();
        for (const Hx of this.beams) {
          const Kx = 1 + .35 * Math.sin(Ex / 700 * Math.PI * 2 + Hx.phase);
          xx.setGameMesh(Hx.mesh, {
            scale: [Hx.alongX ? 1 : Kx, Kx, Hx.alongX ? Kx : 1]
          })
        }
        this.glow.onAfterRender(xx)
      }
      dispose(xx) {
        this.clear(xx), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(xx) {
        this.clear(xx), this.builtVersion = this.store.version();
        const Ex = [];
        for (const {
            entry: Hx
          }
          of this.store.colliders()) Hx.on && Hx.live.some(Boolean) && (this.addBeams(xx, Hx), Ex.push(Hx)), Hx.blockers.length > 0 && this.addMarkers(xx, Hx);
        this.glow.setSources(Ex)
      }
      addBeams(xx, Ex) {
        const [Hx, Kx, rx] = Ex.focus, vx = bf - .25, Bx = (.25 + bf) / 2;
        for (let ox = 0; ox < 4; ox++) {
          if (!Ex.live[ox]) continue;
          const [fx, , cx] = vK[ox], Tx = 0 !== fx, px = {
            positions: [],
            indices: []
          };
          BY(px, 0, 0, 0, Tx ? vx : .2, .2, Tx ? .2 : vx);
          const hx = [Hx + .5 + fx * Bx, Kx + .5, rx + .5 + cx * Bx],
            Px = xx.createGameMesh(px, hY, hx);
          this.meshes.push(Px), this.beams.push({
            mesh: Px,
            alongX: Tx,
            phase: ox * Math.PI / 2
          })
        }
      }
      addMarkers(xx, Ex) {
        const Hx = Ex.blockers[0],
          Kx = {
            positions: [],
            indices: []
          };
        for (const [rx, vx, Bx] of Ex.blockers) BY(Kx, rx - Hx[0] + .5, vx - Hx[1] + .5, Bx - Hx[2] + .5, pY, pY, pY);
        this.meshes.push(xx.createGameMesh(Kx, PY, Hx))
      }
      clear(xx) {
        for (const Ex of this.meshes) xx.disposeGameMesh(Ex);
        this.meshes = [], this.beams = []
      }
    }
    const jY = [.56, .83, 1],
      YY = [1, .73, .08],
      SY = [1, .25, .25],
      dY = [.85, .85, .85],
      GY = [.3, .45, .6];

    function uY(xx, Ex, Hx, Kx) {
      let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Bx = rx / 2,
        ox = rx + vx;
      for (const fx of [-Bx, Bx])
        for (const rx of [-Bx, Bx]) BY(xx, Ex, Hx + fx, Kx + rx, ox, vx, vx), BY(xx, Ex + fx, Hx, Kx + rx, vx, ox, vx), BY(xx, Ex + fx, Hx + rx, Kx, vx, vx, ox)
    }

    function aY(xx) {
      return Ex => xx.isBlockInLoadedChunk(Ex[0], Ex[1], Ex[2]) && 0 === xx.getBlockId(Ex[0], Ex[1], Ex[2])
    }

    function RY(xx) {
      return xx.map((xx => {
        let {
          free: Ex,
          blocked: Hx,
          gaps: Kx,
          supports: rx
        } = xx;
        return `${Ex.join(";")}|${Hx.join(";")}|${Kx.join(";")}|${rx.join(";")}`
      })).join("/")
    }

    function tY(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const vx = Ex[0],
        Bx = {
          positions: [],
          indices: []
        };
      for (const [ox, fx, cx] of Ex) uY(Bx, ox - vx[0] + .5, fx - vx[1] + .5, cx - vx[2] + .5, Kx, rx);
      return xx.createGameMesh(Bx, Hx, vx)
    }
    class AY {
      constructor(xx) {
        this.store = xx, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(xx, Ex, Hx) {
        var Kx;
        const rx = null === (Kx = xx.Tm(Ex)) || void 0 === Kx ? void 0 : Kx.name;
        if (rx !== CH && rx !== NH) return void("" !== this.shownKey && this.show(xx, "", []));
        const vx = performance.now();
        if (vx - this.lastCheckMs >= 200 && (this.lastCheckMs = vx, rx === CH ? this.check(xx, Hx) : this.preview(xx, Hx)), this.pulses.length > 0) {
          const Ex = 1 + .12 * Math.sin(vx / 1e3 * 1.25 * Math.PI * 2),
            Hx = [Ex, Ex, Ex];
          for (const Kx of this.pulses) xx.setGameMesh(Kx, {
            scale: Hx
          })
        }
      }
      dispose(xx) {
        this.clear(xx), this.shownKey = ""
      }
      check(xx, Ex) {
        const Hx = aY(xx),
          Kx = [];
        for (const {
            entry: vx
          }
          of this.store.colliders()) {
          vx.focus.every(((xx, Hx) => Math.abs(xx + .5 - Ex[Hx]) <= zH.GHOST_REACH)) && Kx.push(Af(vx, Hx))
        }
        const rx = RY(Kx);
        rx !== this.shownKey && this.show(xx, rx, Kx)
      }
      preview(xx, Ex) {
        const Hx = xx.getTargetedBlock(),
          Kx = Hx ? [Hx.bP[0], Hx.bP[1], Hx.bP[2]] : null,
          rx = null !== Kx && Kx.every(((xx, Hx) => Math.abs(xx + .5 - Ex[Hx]) <= 8)),
          vx = this.store.site(),
          Bx = rx && vx ? function(xx, Ex, Hx) {
            const Kx = rK(xx);
            if (!Kx.every(Ex)) return null;
            const rx = cK(xx, Hx);
            return {
              column: Kx,
              spots: Af({
                focus: Kx[1],
                lasers: [!1, !1, !1, !1],
                open: rx,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, Ex),
              fits: rx.filter(Boolean).length >= zH.MIN_SPOTS
            }
          }(Kx, aY(xx), vx) : null,
          ox = Bx ? [Bx.spots] : [],
          fx = Bx ? `preview ${Kx.join(",")}|${Bx.fits}|${RY(ox)}` : "";
        var cx, Tx;
        fx !== this.shownKey && this.show(xx, fx, ox, null !== (cx = null === Bx || void 0 === Bx ? void 0 : Bx.column) && void 0 !== cx ? cx : [], null === (Tx = null === Bx || void 0 === Bx ? void 0 : Bx.fits) || void 0 === Tx || Tx)
      }
      show(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          rx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(xx), this.shownKey = Ex, Kx.length > 0 && this.meshes.push(tY(xx, Kx, oY(rx ? dY : SY)));
        for (const {
            free: vx,
            blocked: Bx,
            gaps: ox,
            supports: fx
          }
          of Hx) {
          for (const [Ex, Hx, Kx] of vx) {
            const rx = {
              positions: [],
              indices: []
            };
            uY(rx, 0, 0, 0);
            const vx = xx.createGameMesh(rx, oY(jY), [Ex + .5, Hx + .5, Kx + .5]);
            this.meshes.push(vx), this.pulses.push(vx)
          }
          Bx.length > 0 && this.meshes.push(tY(xx, Bx, oY(YY))), ox.length > 0 && this.meshes.push(tY(xx, ox, oY(SY), 1.06, .07)), fx.length > 0 && this.meshes.push(tY(xx, fx, oY(GY)))
        }
      }
      clear(xx) {
        for (const Ex of this.meshes) xx.disposeGameMesh(Ex);
        this.meshes = [], this.pulses = []
      }
    }
    class bY {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(xx) {
        if (!xx.baf2TermOpen) return !1;
        xx.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [Ex, Hx] of xx.baf2TermItems) Hx > 0 ? this.stored.set(Ex, Hx) : this.stored.delete(Ex);
        if (xx.baf2TermHeld && (this.held = new Map(xx.baf2TermHeld)), this.pending = this.pending.filter((Ex => Ex.seq > xx.baf2TermAcked)), this.silos = xx.baf2TermSilos, this.readOnly = xx.baf2TermReadOnly, this.pocket = !0 === xx.baf2TermPocket, xx.baf2TermReset) this.resort();
        else {
          const xx = new Set(this.order);
          for (const Ex of this.stored.keys()) xx.has(Ex) || this.order.push(Ex)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((xx, Ex) => this.amount(Ex) - this.amount(xx) || xx.localeCompare(Ex))), this.changed()
      }
      take(xx, Ex) {
        const Hx = oE(xx, this.amount(Ex));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Ex,
          amount: Hx,
          put: !1
        }), this.recents = [Ex, ...this.recents.filter((xx => xx !== Ex))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: xx,
          baf2TerminalItem: Ex
        }
      }
      put(xx, Ex) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Ex,
          amount: oE(xx, this.heldAmount(Ex)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: xx,
          baf2TerminalItem: Ex
        }
      }
      putAll() {
        this.seq++;
        for (const xx of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: xx,
          amount: this.heldAmount(xx),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(xx) {
        var Ex;
        let Hx = null !== (Ex = this.stored.get(xx)) && void 0 !== Ex ? Ex : 0;
        for (const Kx of this.pending) Kx.item === xx && (Hx += Kx.put ? Kx.amount : -Kx.amount);
        return Math.max(0, Hx)
      }
      heldAmount(xx) {
        var Ex;
        let Hx = null !== (Ex = this.held.get(xx)) && void 0 !== Ex ? Ex : 0;
        for (const Kx of this.pending) Kx.put && Kx.item === xx && (Hx -= Kx.amount);
        return Math.max(0, Hx)
      }
      heldItems() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((Ex => Ex === xx || this.heldAmount(Ex) > 0))
      }
      items() {
        return this.order.filter((xx => this.amount(xx) > 0))
      }
      recent() {
        return this.recents.filter((xx => this.amount(xx) > 0))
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
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      changed() {
        this.version++;
        for (const xx of this.listeners) xx()
      }
    }
    var QY = Hx(43492);
    const nY = {
      isBlock: xx => void 0 !== nx.h[xx],
      harvestType: xx => {
        var Ex;
        return null === (Ex = nx.h[xx]) || void 0 === Ex ? void 0 : Ex.harvestType
      },
      harvestLevel: xx => {
        var Ex;
        return null === (Ex = nx.h[xx]) || void 0 === Ex ? void 0 : Ex.harvestLevel
      },
      dropsNothing: xx => {
        var Ex;
        return null === (null === (Ex = nx.h[xx]) || void 0 === Ex ? void 0 : Ex.drops)
      },
      displayName: xx => {
        var Ex;
        return null === (Ex = bB.o[xx]) || void 0 === Ex ? void 0 : Ex.displayName
      },
      description: xx => {
        var Ex;
        return null === (Ex = bB.o[xx]) || void 0 === Ex ? void 0 : Ex.description
      },
      harvests: xx => {
        var Ex;
        return null === (Ex = bB.o[xx]) || void 0 === Ex ? void 0 : Ex.harvests
      },
      level: xx => {
        var Ex;
        return null === (Ex = bB.o[xx]) || void 0 === Ex ? void 0 : Ex.level
      }
    };

    function wY(xx, Ex, Hx) {
      return function(xx, Ex, Hx, Kx) {
        var rx, vx;
        const Bx = Ex.split("|")[0],
          ox = xx.isBlock(Ex) ? Ex : xx.isBlock(Bx) ? Bx : null;
        if (null === ox || "rock" !== xx.harvestType(ox) || xx.dropsNothing(ox) && !bK.has(Bx)) return null;
        const fx = Hx && "rock" === xx.harvests(Hx) ? null !== (rx = xx.level(Hx)) && void 0 !== rx ? rx : 0 : null,
          cx = null !== (vx = null !== Kx && void 0 !== Kx ? Kx : xx.harvestLevel(ox)) && void 0 !== vx ? vx : 0;
        return (null !== fx ? cx <= fx : 0 === xx.harvestLevel(ox)) ? null : YK(xx, cx)
      }(nY, xx, Ex, Hx)
    }

    function DY(xx, Ex) {
      return function(xx, Ex, Hx) {
        if (Ex === jK[0]) return [(0, Jx.Hd)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, Jx.A.whiteUiText)];
        const Kx = Hx.split("|")[0],
          rx = xx.isBlock(Kx) ? xx.displayName(Kx) : void 0,
          vx = "string" === typeof rx ? rx : rx && "translationKey" in rx ? `$t(${rx.translationKey})` : Kx;
        return [(0, Jx.Hd)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: vx
          }
        }, Jx.A.whiteUiText), (0, Jx.Hd)({
          translationKey: `item:${(0,Jx.Zd)(Ex)}`
        }, Jx.A.yellowUiText)]
      }(nY, xx, Ex)
    }
    const FY = "buildAFactory2Game:";
    const XY = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function qY(xx) {
      return xx.endsWith(" Ore")
    }
    const gY = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      VY = [],
      IY = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: gY,
        plan: null,
        atomic: VY
      },
      lY = "buildAFactory2Game:",
      yY = new Set(["Splitter", "Sorting Gate"]),
      UY = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class kY {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = xx, this.planAt = Ex, this.tierOf = Hx, this.fT = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = IY, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(xx, Ex, Hx) {
        var Kx, rx, vx;
        let Bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const ox = null !== (Kx = null === (rx = xx.Tm(Ex)) || void 0 === rx ? void 0 : rx.name) && void 0 !== Kx ? Kx : null,
          fx = xx.isPlayerCrouching(Ex),
          cx = 0 === Hx ? null : this.resolve(xx, Hx),
          Tx = null !== cx && null !== Bx && yY.has(cx.rootName) && function(xx, Ex) {
            return UY.some((Hx => {
              let [Kx, rx] = Hx;
              const vx = xx.getBlockId(Ex[0] + Kx, Ex[1], Ex[2] + rx);
              return 0 !== vx && "Express Belt" === xx.getMetaInfo(vx).rootName
            }))
          }(xx, Bx),
          px = this.updatePlan(0 === Hx ? null : Bx),
          hx = this.tierOf(),
          Px = null === Bx ? null : (0, QY.g)(Hx),
          Zx = null !== Px && null !== Bx && (0, QY.k)(function(xx) {
            return (Ex, Hx, Kx) => xx.getBlockId(Ex, Hx, Kx)
          }(xx), Bx[0], Bx[1], Bx[2], Px),
          jx = this.readAfloat(xx, Hx, Bx);
        if (Hx === this.fT && Zx === this.missesMaker && jx === this.afloat && ox === this.held && fx === this.crouching && Tx === this.express && hx === this.tier && !px && (!this.targetsLive || !this.liveMoved(Bx))) return;
        this.fT = Hx, this.missesMaker = Zx, this.afloat = jx, this.held = ox, this.crouching = fx, this.express = Tx;
        const Yx = Tx && cx ? function(xx) {
          if (null === xx.info) return null;
          return xx.express ??= {
            ...xx.info,
            detail: `${lY}lookKeepsUpExpress`,
            detailItem: null
          }, xx.express
        }(cx) : null !== cx && Zx && null !== Px ? this.besideMaker(cx, Hx, Px) : null !== cx && jx ? this.hanging(cx) : null !== (vx = null === cx || void 0 === cx ? void 0 : cx.info) && void 0 !== vx ? vx : null;
        this.tier = hx;
        const Sx = cx && Yx ? function(xx, Ex) {
          var Hx, Kx;
          const rx = nx.h[xx];
          if (!xx.endsWith(" Ore") || "rock" !== (null === rx || void 0 === rx ? void 0 : rx.harvestType) || 0 === rx.harvestLevel) return null;
          const vx = null !== (Hx = rx.harvestLevel) && void 0 !== Hx ? Hx : 0,
            Bx = Ex ? bB.o[Ex] : void 0;
          if ("rock" === (null === Bx || void 0 === Bx ? void 0 : Bx.harvests) && (null !== (Kx = Bx.level) && void 0 !== Kx ? Kx : 0) >= vx) return null;
          const ox = (fx = vx, YK(nY, fx));
          var fx;
          if (null === ox) return null;
          const cx = (0, Ur.b)(ox),
            Tx = /^[AEIOU]/.test(ox) ? "An" : "";
          if ("rock" === (null === Bx || void 0 === Bx ? void 0 : Bx.harvests) && Ex) return {
            key: `${lY}lookToolTooWeak${Tx}`,
            held: (0, Ur.b)(Ex),
            needed: cx
          };
          return {
            key: ox === jK[0] ? `${lY}lookNeedAnyPickaxe` : `${lY}lookNeedPickaxe${Tx}`,
            held: null,
            needed: cx
          }
        }(cx.rootName, ox) : null;
        this.targetsLive = !0 === (null === cx || void 0 === cx ? void 0 : cx.live) && null !== Bx;
        let dx = null;
        this.targetsLive && cx && Bx && this.live && (this.livePos[0] = Bx[0], this.livePos[1] = Bx[1], this.livePos[2] = Bx[2], this.liveVersion = this.live.version(), dx = this.live.line(cx.rootName, Bx));
        const Gx = null === Yx ? gY : function(xx, Ex, Hx) {
            const Kx = function(xx, Ex, Hx) {
              const Kx = RH(xx);
              if (null === Kx) return null;
              const rx = `${FY}lookPortMode_${Kx}`,
                vx = wK(Ex);
              if (vx && Hx) return {
                mode: null,
                detail: rx,
                next: `${FY}lookWrenchPickUp`,
                nextState: null
              };
              const Bx = tH(xx),
                ox = null === Bx ? null : RH(Bx);
              return null === ox ? {
                mode: null,
                detail: rx,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: rx,
                next: vx ? `${FY}lookWrenchNext` : `${FY}lookPortWrench`,
                nextState: `${FY}lookPortState_${ox}`
              }
            }(xx, Ex, Hx);
            if (null !== Kx) return Kx;
            const rx = eK(xx, Ex, Hx);
            return null === rx.mode && null === rx.next ? gY : rx
          }(xx.blockIdToBlockName(Hx), ox, fx),
          ux = this.plan,
          ax = cx && Yx ? this.rowsOf(cx.rootName, hx) : VY,
          Rx = this.snapshot;
        if (!(null === Yx ? !Rx.visible : Rx.visible && Yx === Rx.info && (tx = Sx, Ax = Rx.tool, tx === Ax || null !== tx && null !== Ax && tx.key === Ax.key && tx.held === Ax.held && tx.needed === Ax.needed) && function(xx, Ex) {
            return xx === Ex || null !== xx && null !== Ex && xx.key === Ex.key && JSON.stringify([xx.params, xx.keys]) === JSON.stringify([Ex.params, Ex.keys])
          }(dx, Rx.live) && function(xx, Ex) {
            return xx.mode === Ex.mode && xx.detail === Ex.detail && xx.next === Ex.next && xx.nextState === Ex.nextState
          }(Gx, Rx.wrench) && dZ(ux, Rx.plan) && ax === Rx.atomic)) {
          var tx, Ax;
          this.snapshot = null === Yx ? {
            ...Rx,
            visible: !1
          } : {
            info: Yx,
            visible: !0,
            tool: Sx,
            live: dx,
            wrench: Gx,
            plan: ux,
            atomic: ax
          };
          for (const xx of this.listeners) xx()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = IY, this.fT = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(xx, Ex, Hx) {
        if (null === Hx || 0 === Ex || !ox() || !qY(this.resolve(xx, Ex).rootName)) return !1;
        const Kx = `${Hx[0]},${Hx[1]},${Hx[2]},${Ex}`,
          rx = performance.now();
        return Kx === this.afloatKey && rx - this.afloatAt < MY ? this.afloat : (this.afloatKey = Kx, this.afloatAt = rx, function(xx, Ex) {
          for (const [Hx, Kx, rx] of XY) {
            const vx = Ex(xx[0] + Hx, xx[1] + Kx, xx[2] + rx);
            if (void 0 === vx || null !== vx && !qY(vx)) return !1
          }
          return !0
        }(Hx, ((Ex, Hx, Kx) => function(xx, Ex, Hx, Kx) {
          if (!xx.isBlockInLoadedChunk(Ex, Hx, Kx)) return;
          const rx = xx.getBlockId(Ex, Hx, Kx);
          return 0 === rx ? null : xx.getMetaInfo(rx).rootName
        }(xx, Ex, Hx, Kx))))
      }
      liveMoved(xx) {
        var Ex;
        const {
          livePos: Hx
        } = this;
        return null === xx || xx[0] !== Hx[0] || xx[1] !== Hx[1] || xx[2] !== Hx[2] || (null === (Ex = this.live) || void 0 === Ex ? void 0 : Ex.version()) !== this.liveVersion
      }
      updatePlan(xx) {
        const Ex = null === xx ? "" : xx.join(","),
          Hx = performance.now();
        if (Ex === this.planPos && Hx - this.planMs < 250) return !1;
        this.planPos = Ex, this.planMs = Hx;
        const Kx = null === xx ? null : this.planAt([xx[0], xx[1], xx[2]]),
          rx = !dZ(Kx, this.plan);
        return this.plan = Kx, rx
      }
      besideMaker(xx, Ex, Hx) {
        let {
          info: Kx
        } = xx;
        if (null === Kx) return null;
        let rx = this.besideMakerById.get(Ex);
        if (void 0 === rx) {
          const xx = "cryo" === Hx ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          rx = {
            ...Kx,
            detail: `${lY}${xx}`,
            detailItem: null
          }, this.besideMakerById.set(Ex, rx)
        }
        return rx
      }
      hanging(xx) {
        let {
          info: Ex,
          rootName: Hx
        } = xx;
        if (null === Ex) return null;
        let Kx = this.afloatByRoot.get(Hx);
        return void 0 === Kx && (Kx = {
          ...Ex,
          detail: `${lY}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(Hx, Kx)), Kx
      }
      rowsOf(xx, Ex) {
        if (null === Ex) return VY;
        const Hx = `${xx}|${Ex}`;
        let Kx = this.rowsByKey.get(Hx);
        if (void 0 === Kx) {
          const rx = function(xx, Ex) {
            var Hx;
            if (!(xx in tE)) return [];
            const Kx = null !== (Hx = AE[xx]) && void 0 !== Hx ? Hx : [],
              rx = new Map;
            for (const Bx of av(xx, Ex))
              if ((Kx.includes(Bx) || uv(Bx.output) && dv(Bx.output) > KE(xx)) && dv(Bx.output) <= Ex) {
                var vx;
                const xx = null !== (vx = rx.get(Bx.output)) && void 0 !== vx ? vx : [];
                xx.push(Bx.input), rx.set(Bx.output, xx)
              } return tv([...rx], (xx => {
              let [Ex] = xx;
              return -dv(Ex)
            })).map((xx => {
              let [Ex, Hx] = xx;
              return {
                output: Ex,
                inputs: Hx
              }
            }))
          }(xx, Ex);
          Kx = rx.length > 0 ? rx : VY, this.rowsByKey.set(Hx, Kx)
        }
        return Kx
      }
      resolve(xx, Ex) {
        const {
          rootId: Hx,
          rootName: Kx
        } = xx.getMetaInfo(Ex), rx = (0, rH.j)(Kx) ? Ex : Hx;
        let vx = this.byRootId.get(rx);
        const Bx = ox();
        if (void 0 === vx || vx.nuclear !== Bx) {
          var fx;
          const Hx = function(xx) {
            return tK(nY, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx)
          }(Kx, xx.blockIdToBlockName(Ex));
          vx = {
            info: Hx,
            rootName: Kx,
            live: null !== Hx && !0 === (null === (fx = this.live) || void 0 === fx ? void 0 : fx.handles(Kx)),
            nuclear: Bx
          }, this.byRootId.set(rx, vx)
        }
        return vx
      }
    }
    const MY = 500;
    var JY = Hx(37679);
    const eY = (0, Kx.memo)((function(xx) {
        var Ex, Hx;
        let {
          store: rx
        } = xx;
        const {
          t: vx
        } = (0, pr.J)(), [Bx, ox] = (0, Kx.useState)(null), {
          top: fx
        } = (0, JY.B)(Bx), [cx, Tx] = (0, Kx.useState)((() => rx.get()));
        (0, Kx.useEffect)((() => (Tx(rx.get()), rx.subscribe((() => {
          Tx(rx.get())
        })))), [rx]);
        const px = null !== cx.info;
        (0, Kx.useEffect)((() => {
          if (null === fx || !px) return;
          const xx = document.documentElement;
          return xx.style.setProperty("--baf2-look-target-top", `${fx}px`), () => {
            xx.style.removeProperty("--baf2-look-target-top")
          }
        }), [fx, px]);
        const {
          openInGameMenuName: hx,
          openEverythingMenuName: Px,
          isTouchScreen: Zx
        } = (0, rr.j)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: jx,
          tool: Yx,
          live: Sx,
          wrench: dx,
          atomic: Gx
        } = cx, ux = cx.visible && null === hx && null === Px;
        if (null === jx) return null;
        const ax = null !== dx.detail ? vx(dx.detail) : null !== (Ex = cx.plan) && void 0 !== Ex && Ex.ctrl ? vx("buildAFactory2Game:lookPlanCtrl") : null !== jx.detail ? vx(jx.detail, null === jx.detailItem ? void 0 : {
          item: vx(jx.detailItem)
        }) : null;
        return (0, vv.jsxs)("div", {
          ref: ox,
          className: or()("Baf2LookTarget", {
            Visible: ux
          }),
          style: null === fx ? void 0 : {
            top: fx
          },
          "aria-hidden": !ux,
          children: [(0, vv.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: vx(jx.name)
          }), null !== cx.plan && (0, vv.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: vx(cx.plan.key, {
              kind: vx(cx.plan.kindKey),
              w: String(cx.plan.w),
              h: String(cx.plan.h),
              d: String(cx.plan.d),
              count: String(cx.plan.count)
            })
          }), void 0 !== (null === (Hx = cx.plan) || void 0 === Hx ? void 0 : Hx.why) && (0, vv.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: vx(cx.plan.why)
          }), null !== dx.mode && (0, vv.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: vx(dx.mode)
          }), null !== Yx ? (0, vv.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: vx(Yx.key, {
              item: vx(Yx.needed),
              held: null === Yx.held ? "" : vx(Yx.held)
            })
          }) : null !== Sx ? (0, vv.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: vx(Sx.key, Xf(vx, Sx))
          }) : null !== ax && (0, vv.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ax
          }), Gx.length > 0 && (0, vv.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: vx("buildAFactory2Game:lookAtomicRecipes", {
              list: Gx.map((xx => {
                let {
                  output: Ex,
                  inputs: Hx
                } = xx;
                const Kx = Hx.length > 1 ? ` ${vx("buildAFactory2Game:recipeMore",{count:String(Hx.length-1)})}` : "";
                return `${vx((0,Ur.b)(Hx[0]))}${Kx} \u2192 ${vx((0,Ur.b)(Ex))}`
              })).join(", ")
            })
          }), null !== dx.next && (0, vv.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: vx(dx.next, {
              state: null === dx.nextState ? "" : vx(dx.nextState),
              use: vx(Zx ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      mY = [],
      LY = [
        [0, -1, 0]
      ];

    function OY(xx) {
      const Ex = [xx];
      for (let Hx = 1; Hx <= 4; Hx++) Hx > 1 && Ex.push(`${xx}|meta|rot${Hx}`), Ex.push(`${xx}|meta|rot${Hx}|Running`);
      return Ex
    }

    function WY(xx, Ex) {
      return [Math.floor(xx[0] / Ex), Math.floor(xx[1] / Ex), Math.floor(xx[2] / Ex)]
    }

    function iY(xx, Ex, Hx) {
      return `${xx},${Ex},${Hx}`
    }

    function zY(xx) {
      const Ex = xx.split("|")[0];
      if (!sE(Ex)) return mY;
      const Hx = tE[Ex];
      if (mE(Hx)) return LY;
      const Kx = Wj(xx);
      return LE(Hx) ? [
        [-Kx[0], -Kx[1], -Kx[2]]
      ] : fr(Hx) ? function(xx, Ex) {
        const Hx = xx[0] - 2 * Ex[0],
          Kx = xx[2] - 2 * Ex[2],
          rx = [];
        for (let vx = -1; vx <= 1; vx++)
          for (let Ex = -1; Ex <= 1; Ex++) rx.push([Hx + vx, xx[1], Kx + Ex]);
        return rx
      }([0, 0, 0], Kx) : mY
    }
    const NY = [.5, .5, .5],
      CY = [.2, .8, .3],
      sY = [.45, 1, .5];
    class xS {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(xx) {
        this.indexed = !0;
        for (const Ex of SE)
          for (const Hx of OY(Ex)) {
            const Ex = xx.blockNameToBlockId(Hx, !0),
              Kx = zY(Hx);
            null !== Ex && Kx.length > 0 && (this.offsetsList.push(Kx), this.offsetsIndexById[Ex] = this.offsetsList.length)
          }
      }
      onAfterRender(xx, Ex) {
        this.indexed || this.index(xx);
        const Hx = performance.now();
        if (Hx - this.lastCheckMs < 100) return;
        this.lastCheckMs = Hx, this.checks++;
        const Kx = JP.f.lp,
          [rx, vx, Bx] = WY(Ex, Kx);
        let ox = !1;
        const fx = [];
        let cx = 0;
        for (let Tx = rx - 2; Tx <= rx + 2; Tx++)
          for (let Ex = vx - 1; Ex <= vx + 1; Ex++)
            for (let rx = Bx - 2; rx <= Bx + 2; rx++) {
              const vx = cx++,
                Bx = iY(Tx, Ex, rx),
                px = xx.getChunkVersion(Tx, Ex, rx);
              let hx = this.chunks.get(Bx);
              null !== px ? (hx || (hx = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Bx, hx)), hx.seenAt = this.checks, hx.checkedVersion !== px && (hx.checkedVersion = px, ox = !0), hx.scannedVersion !== px && Hx - hx.scannedAt >= 500 && fx.push({
                slot: vx,
                entry: hx,
                origin: [Tx * Kx, Ex * Kx, rx * Kx]
              })) : (ox ||= void 0 !== hx, this.chunks.delete(Bx))
            }
        this.scanDue(xx, fx) && (ox = !0);
        for (const [Tx, px] of this.chunks) px.seenAt !== this.checks && (ox ||= px.machines.length > 0, this.chunks.delete(Tx));
        for (const Tx of this.chunks.values())
          for (const [Ex, Hx, Kx] of Tx.cellChunks)(Math.abs(Ex - rx) > 2 || Math.abs(Hx - vx) > 1 || Math.abs(Kx - Bx) > 2) && this.watchCellChunk(xx, Ex, Hx, Kx) && (ox = !0);
        for (const [Tx, px] of this.cellChunks) px.seenAt !== this.checks && this.cellChunks.delete(Tx);
        ox && this.refresh(xx)
      }
      dispose(xx) {
        this.clearMeshes(xx), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(xx, Ex) {
        const Hx = Math.max(Ex.findIndex((xx => {
          let {
            slot: Ex
          } = xx;
          return Ex >= this.scanFrom
        })), 0);
        let Kx = 96;
        for (let rx = 0; rx < Ex.length; rx++) {
          const {
            slot: vx,
            entry: Bx,
            origin: ox
          } = Ex[(Hx + rx) % Ex.length];
          if (Kx -= this.scan(xx, Bx, ox), Kx <= 0) {
            this.scanFrom = vx + 1;
            break
          }
        }
        return Ex.length > 0
      }
      scan(xx, Ex, Hx) {
        let [Kx, rx, vx] = Hx;
        const Bx = JP.f.lp,
          ox = this.hits;
        ox.length = 0;
        const fx = xx.scanBlocks(Kx, rx, vx, Kx + Bx, rx + Bx, vx + Bx, this.offsetsIndexById, ox),
          cx = [];
        for (let Tx = 0; Tx < ox.length; Tx += 4) cx.push({
          pos: [ox[Tx], ox[Tx + 1], ox[Tx + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[ox[Tx + 3]] - 1]
        });
        return Ex.machines = cx, Ex.cellChunks = function(xx, Ex) {
          const Hx = new Set,
            Kx = [];
          for (const {
              pos: rx,
              offsets: vx
            }
            of xx)
            for (const [xx, Bx, ox] of vx) {
              const vx = WY([rx[0] + xx, rx[1] + Bx, rx[2] + ox], Ex),
                fx = iY(...vx);
              Hx.has(fx) || (Hx.add(fx), Kx.push(vx))
            }
          return Kx
        }(cx, Bx), Ex.scannedVersion = Ex.checkedVersion, Ex.scannedAt = performance.now(), Math.max(fx, 1)
      }
      watchCellChunk(xx, Ex, Hx, Kx) {
        const rx = iY(Ex, Hx, Kx),
          vx = xx.getChunkVersion(Ex, Hx, Kx),
          Bx = this.cellChunks.get(rx);
        return null === vx ? this.cellChunks.delete(rx) : (null === Bx || void 0 === Bx ? void 0 : Bx.version) === vx ? (Bx.seenAt = this.checks, !1) : (this.cellChunks.set(rx, {
          version: vx,
          seenAt: this.checks
        }), !0)
      }
      refresh(xx) {
        const Ex = function(xx, Ex) {
            const Hx = new Set,
              Kx = [];
            for (const {
                pos: rx,
                offsets: vx
              }
              of xx)
              for (const [xx, Bx, ox] of vx) {
                const vx = rx[0] + xx,
                  fx = rx[1] + Bx,
                  cx = rx[2] + ox,
                  Tx = `${vx},${fx},${cx}`;
                Hx.has(Tx) || (Hx.add(Tx), Ex(vx, fx, cx) && Kx.push([vx, fx, cx]))
              }
            return Kx
          }([...this.chunks.values()].flatMap((xx => xx.machines)), ((Ex, Hx, Kx) => xx.isBlockInLoadedChunk(Ex, Hx, Kx) && 0 === xx.getBlockId(Ex, Hx, Kx))),
          Hx = Ex.join(";");
        Hx !== this.shownKey && (this.shownKey = Hx, this.clearMeshes(xx), Ex.length > 0 && (this.meshes = [this.build(xx, Ex, !1), this.build(xx, Ex, !0)]))
      }
      build(xx, Ex, Hx) {
        const Kx = Ex[0],
          rx = [],
          vx = [];
        for (const [Bx, ox, fx] of Ex)(0, eP.f)(rx, vx, [Bx - Kx[0] + .5, ox - Kx[1] + .5, fx - Kx[2] + .5], NY, Hx);
        return xx.createGameMesh({
          positions: rx,
          indices: vx
        }, {
          rgb: Hx ? sY : CY,
          alpha: .4
        }, Kx)
      }
      clearMeshes(xx) {
        for (const Ex of this.meshes) xx.disposeGameMesh(Ex);
        this.meshes = []
      }
    }
    const ES = 1 / .6,
      HS = 200,
      KS = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      rS = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      vS = 2 * Math.PI / 3;
    class BS {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KS;
        this.style = xx, this.particles = null, this.points = new Float32Array(800), this.budget = HS, this.lastMs = 0
      }
      static blade() {
        return new BS(rS)
      }
      ph(xx, Ex) {
        const Hx = Math.min(Ex.arcStruck, Ex.arcPoints.length);
        this.draw(xx, [Ex.arcFrom, ...Ex.arcPoints], Ex.arcPoints.slice(0, Hx))
      }
      onBlade(xx, Ex) {
        const [Hx, Kx, rx] = Ex.bladeCentre, [vx, Bx] = Ex.bladeFacing, ox = Hx - 1.5 * vx, fx = rx - 1.5 * Bx, cx = Math.atan2(Bx, vx), Tx = [];
        for (let px = 0; px <= 8; px++) {
          const xx = cx - vS / 2 + vS * px / 8;
          Tx.push([ox + 2.5 * Math.cos(xx), Kx, fx + 2.5 * Math.sin(xx)])
        }
        this.draw(xx, Tx, Ex.bladeStruck)
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null
      }
      draw(xx, Ex, Hx) {
        if (!xx.particlesEnabled() || Ex.length < 2) return;
        const Kx = performance.now();
        this.budget = Math.min(HS, this.budget + (Kx - this.lastMs) / 1e3 * HS), this.lastMs = Kx;
        const rx = [];
        let vx = 0,
          Bx = Ex[0];
        for (const Sx of Ex.slice(1)) {
          const xx = Math.min(48, Math.round(Math.hypot(Sx[0] - Bx[0], Sx[1] - Bx[1], Sx[2] - Bx[2]) * this.style.perBlock));
          rx.push([Bx, Sx, xx]), vx += xx, Bx = Sx
        }
        const ox = Hx.length;
        vx += 10 * ox;
        const fx = vx > this.budget ? this.budget / vx : 1;
        if (0 === vx || fx * vx < 1) return;
        const cx = Ex[0],
          [Tx, px, hx] = cx,
          Px = this.points;
        let Zx = 0;
        const jx = (xx, Ex, Hx, Kx) => {
          const rx = 4 * Zx;
          Px[rx] = xx - Tx, Px[rx + 1] = Ex - px, Px[rx + 2] = Hx - hx, Px[rx + 3] = Kx, Zx++
        };
        rx.forEach(((xx, Ex) => {
          let [Hx, Kx, rx] = xx;
          const vx = Math.min(Math.floor(rx * fx), HS - Zx),
            Bx = Math.hypot(Kx[0] - Hx[0], Kx[1] - Hx[1], Kx[2] - Hx[2]),
            ox = 0 === Ex && Bx > 0 ? Math.min(.5, .1 * Bx) / Bx : 0;
          for (let fx = 0; fx < vx; fx++) {
            const xx = ox + (fx + .5) / vx * (1 - ox);
            jx(Hx[0] + (Kx[0] - Hx[0]) * xx, Hx[1] + (Kx[1] - Hx[1]) * xx, Hx[2] + (Kx[2] - Hx[2]) * xx, .15)
          }
        }));
        const Yx = Math.floor(10 * fx);
        for (let Sx = 0; Sx < ox; Sx++) {
          const [xx, Ex, Kx] = Hx[Sx];
          for (let Hx = 0; Hx < Yx && Zx < HS; Hx++) jx(xx, Ex, Kx, 2.5)
        }
        this.budget -= Zx, this.particles ??= xx.createParticles(function(xx) {
          const [Ex, Hx] = xx.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: xx.life[0] / ES,
            maxLifeTime: xx.life[1] / ES,
            minSize: xx.size[0],
            maxSize: xx.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [Ex[0], Ex[1], Ex[2], 1],
              maxColor: [Hx[0], Hx[1], Hx[2], 1]
            }, {
              timeFraction: 1,
              minColor: [Ex[0], Ex[1], Ex[2], 0],
              maxColor: [Hx[0], Hx[1], Hx[2], 0]
            }],
            blendMode: co.f.Add
          }
        }(this.style), {
          pos: cx
        }), this.particles.emitPoints(cx, Px, Zx)
      }
    }
    const oS = new Set(["Sky Spring"]);

    function fS(xx, Ex, Hx) {
      const Kx = xx.split("|")[0];
      return "Air" !== Ex || Hx || ! function(xx) {
        const Ex = xx.split("|")[0];
        return void 0 !== zE[Ex] || oS.has(Ex)
      }(Kx) ? null : xx
    }
    class cS {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(xx) {
        const Ex = xx - this.lastTapAt >= 300;
        return this.lastTapAt = xx, Ex
      }
    }
    class TS {
      constructor() {
        this.presses = new cS, this.predicted = null
      }
      tap(xx, Ex) {
        const Hx = this.presses.isNewPress(Ex);
        return Hx && (this.predicted = {
          station: xx,
          at: Ex
        }), Hx
      }
      consumeServerOpen(xx, Ex) {
        const Hx = this.predicted;
        return !(null === Hx || Hx.station !== xx || Ex - Hx.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class pS {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(xx, Ex) {
        return xx && (this.thrustAt = Ex), Ex - this.thrustAt < 200
      }
    }
    const hS = [.1, .05, .1],
      PS = {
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
        blendMode: co.f.OneOne
      };
    class ZS {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new pS, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      ph(xx, Ex) {
        for (const [Hx, Kx] of Ex.baf2JetFlames) xx.isLocalPlayer(Hx) || (Kx ? this.lit.add(Hx) : this.lit.delete(Hx))
      }
      onAfterRender(xx, Ex) {
        const Hx = performance.now(),
          Kx = this.hold.lit(this.selfThrusting(xx, Ex), Hx);
        for (const [rx, vx] of this.flames)(rx === Ex ? Kx : this.lit.has(rx)) || this.setEmitting(vx, !1), rx === Ex || xx.getPositionView(rx) ? !vx.emitting && Hx - vx.offAt >= 1300 && (vx.particles.stop(), this.flames.delete(rx)) : (vx.particles.dispose(), this.flames.delete(rx), this.lit.delete(rx));
        Kx && this.draw(xx, Ex, Ex);
        for (const rx of this.lit) this.draw(xx, Ex, rx)
      }
      dispose() {
        for (const xx of this.flames.values()) xx.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(xx, Ex) {
        var Hx;
        const Kx = xx.getLocalPlayerMovement();
        return !!Kx && (null !== (rx = {
          option: null !== (Hx = xx.getClientOption(Ex, "jumpHoldThrust")) && void 0 !== Hx ? Hx : null,
          jumping: Kx.jumpHeld,
          onGround: Kx.onGround,
          alive: xx.isAlive(Ex)
        }).option && rx.option.maxUpSpeed >= 0 && rx.jumping && !rx.onGround && rx.alive);
        var rx
      }
      draw(xx, Ex, Hx) {
        var Kx, rx;
        const vx = this.pos;
        if (!xx.readDrawnPosition(Hx, vx)) return;
        const Bx = xx.readDrawnPosition(Ex, this.camera) ? this.camera : vx;
        if (!((vx[0] - Bx[0]) ** 2 + (vx[1] - Bx[1]) ** 2 + (vx[2] - Bx[2]) ** 2 < 1600) || !xx.particlesEnabled()) {
          const xx = this.flames.get(Hx);
          return void(xx && this.setEmitting(xx, !1))
        }
        const ox = null !== (Kx = this.flames.get(Hx)) && void 0 !== Kx ? Kx : this.create(xx, Hx, vx),
          fx = null !== (rx = xx.getDrawnHeading(Hx)) && void 0 !== rx ? rx : 0,
          cx = this.at;
        cx[0] = vx[0] - .35 * Math.sin(fx), cx[1] = vx[1] + 1.05, cx[2] = vx[2] - .35 * Math.cos(fx), ox.particles.moveTo(cx), this.setEmitting(ox, !0)
      }
      setEmitting(xx, Ex) {
        xx.emitting !== Ex && (xx.emitting = Ex, Ex || (xx.offAt = performance.now()), xx.particles.setEmitRate(Ex ? 60 : 0))
      }
      create(xx, Ex, Hx) {
        const Kx = {
          particles: xx.createParticles(PS, {
            pos: Hx,
            half: hS
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(Ex, Kx), Kx
      }
    }

    function jS(xx) {
      return "Reactor Frame" === OH("reactor", xx)
    }

    function YS(xx) {
      return nH("reactor", xx) && !jS(xx) && (xx.startsWith("Reactor Glass") || xx.startsWith("Reactor Port"))
    }
    const SS = "baf2Goal";
    class dS {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Sr.l.subscribe("setDirectionArrow", (xx => {
          let {
            id: Ex,
            position: Hx
          } = xx;
          Ex === SS && (this.goal = Hx, this.checkedAt = -1 / 0)
        })), Sr.l.subscribe("clearDirectionArrow", (xx => {
          let {
            id: Ex
          } = xx;
          null !== Ex && Ex !== SS || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const xx of this.subs) Sr.l.unsubscribe(xx)
      }
      sideOf(xx, Ex, Hx, Kx) {
        const rx = this.goal;
        if (!rx) return 0;
        Hx - this.checkedAt > 1e3 && (this.checkedAt = Hx, this.open = function(xx, Ex) {
          const [Hx, Kx, rx] = xx.map(Math.floor);
          if (!YS(Ex(Hx, Kx, rx))) return null;
          for (const [vx, Bx] of [
              [1, 0],
              [0, 1]
            ]) {
            const xx = Ex(Hx + vx, Kx, rx + Bx),
              ox = Ex(Hx - vx, Kx, rx - Bx);
            if (jS(ox) && YS(xx)) return [vx, 0, Bx];
            if (jS(xx) && YS(ox)) return [0 - vx, 0, 0 - Bx]
          }
          return null
        }(rx, ((Ex, Hx, Kx) => xx.blockIdToBlockName(xx.getBlockId(Ex, Hx, Kx)))));
        const vx = this.open;
        if (!vx) return 0;
        const Bx = Kx(rx);
        if (Math.abs(Bx.x - Ex.x) > .05 || Math.abs(Bx.y - Ex.y) > .05) return 0;
        const ox = Kx([rx[0] + vx[0], rx[1], rx[2] + vx[2]]).x - Bx.x;
        return Math.abs(ox) < .3 ? 0 : ox > 0 ? 1 : -1
      }
    }
    class GS {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new dS, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.hP = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.pG = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((xx => {
          for (const Ex of xx) Ex.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Ex.target, Ex.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.hP || this.clear()
        }, window.addEventListener("resize", this.pG)
      }
      onAfterRender(xx, Ex) {
        var Hx;
        this.api = xx, this.project = null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.projectWorldPosToScreenPos) && void 0 !== Hx ? Hx : null, this.queued || this.hP || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.hP = !0;
        for (const xx of this.moved.keys()) xx.style.transform = "";
        this.moved.clear();
        for (const xx of this.sideLabels.keys()) xx.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.pG)
      }
      clear() {
        for (const vx of this.moved.keys()) vx.isConnected || this.moved.delete(vx);
        for (const vx of this.sideLabels.keys()) vx.isConnected || this.sideLabels.delete(vx);
        if (0 === this.arrows.length) return;
        const xx = performance.now(),
          Ex = xx - this.refreshedAt > 1e3;
        Ex && (this.refreshedAt = xx, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const Hx = this.trackerBox(),
          Kx = this.barsBox(),
          rx = this.toastBox(Ex);
        (Hx || Kx || rx) && Ex && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let vx = 0; vx < this.arrows.length; vx++) {
          const Ex = this.arrows[vx];
          this.labelOffsets.set(Ex, this.runLabelAside(Ex, xx));
          const Bx = (Hx ? this.shiftLeftOf(Ex, Hx) : 0) || this.shiftOnScreen(Ex),
            ox = Math.min(Kx ? this.liftAbove(Ex, Kx, Bx) : 0, rx ? this.liftAbove(Ex, rx, Bx) : 0),
            fx = this.moved.get(Ex);
          if (0 !== Bx || 0 !== ox) {
            const xx = 0 === ox ? `translateX(${Bx}px)` : `translate(${Bx}px, ${ox}px)`;
            fx !== xx && (Ex.style.transform = xx, this.moved.set(Ex, xx))
          } else void 0 !== fx && (Ex.style.transform = "", this.moved.delete(Ex))
        }
      }
      trackerBox() {
        var xx, Ex;
        const Hx = null !== (xx = this.tracker) && void 0 !== xx && xx.isConnected ? this.tracker : null !== (Ex = this.trackers[0]) && void 0 !== Ex ? Ex : null;
        if (Hx !== this.tracker && this.watch(Hx), this.boxStale && Hx) {
          var Kx, rx, vx;
          this.boxStale = !1;
          const xx = Hx.closest(".NoRoom") ? null : Hx.getBoundingClientRect(),
            Ex = xx && xx.width > 0 ? null === (Kx = this.hud) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect() : void 0,
            Bx = xx && Ex ? Math.max(xx.top, Ex.top) : null !== (rx = null === xx || void 0 === xx ? void 0 : xx.top) && void 0 !== rx ? rx : 0,
            ox = xx && Ex ? Math.min(xx.bottom, Ex.bottom) : null !== (vx = null === xx || void 0 === xx ? void 0 : xx.bottom) && void 0 !== vx ? vx : 0;
          this.box = xx && xx.width > 0 && ox > Bx ? {
            left: xx.left,
            top: Bx,
            right: xx.right,
            bottom: ox
          } : null
        }
        return Hx ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var xx;
          this.barsStale = !1;
          const Ex = null === (xx = this.statBars[0]) || void 0 === xx ? void 0 : xx.getBoundingClientRect();
          this.bars = Ex && Ex.width > 0 && Ex.height > 0 ? {
            left: Ex.left,
            top: Ex.top,
            right: Ex.right,
            bottom: Ex.bottom
          } : null
        }
        return this.bars
      }
      toastBox(xx) {
        var Ex;
        const Hx = null !== (Ex = this.toasts[0]) && void 0 !== Ex ? Ex : null;
        if (Hx !== this.toastEl || xx && Hx) {
          this.toastEl = Hx;
          const xx = null === Hx || void 0 === Hx ? void 0 : Hx.getBoundingClientRect();
          this.toast = xx && xx.width > 0 && xx.height > 0 ? {
            left: xx.left,
            top: xx.top,
            right: xx.right,
            bottom: xx.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(xx, Ex, Hx) {
        var Kx;
        const rx = this.anchorOf(xx);
        if (!rx) return 0;
        const vx = rx.x + Hx + (null !== (Kx = this.labelOffsets.get(xx)) && void 0 !== Kx ? Kx : 0),
          {
            halfWidth: Bx,
            labelled: ox
          } = this.extentOf(xx),
          fx = rx.y + this.em * (ox ? 6.2 : 3);
        return fx < Ex.top - 6 || vx + Bx < Ex.left - 6 || vx - Bx > Ex.right + 6 ? 0 : Ex.top - 6 - fx
      }
      watch(xx) {
        var Ex, Hx;
        this.tracker && this.sizes.unobserve(this.tracker), null === (Ex = this.hud) || void 0 === Ex || Ex.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = xx, this.hud = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.closest(".Baf2QuestHud")) && void 0 !== Hx ? Hx : null, this.box = null, this.boxStale = !0, xx && this.sizes.observe(xx), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(xx, Ex) {
        var Hx;
        const Kx = this.anchorOf(xx);
        if (!Kx) return 0;
        const {
          y: rx
        } = Kx, vx = Kx.x + (null !== (Hx = this.labelOffsets.get(xx)) && void 0 !== Hx ? Hx : 0), Bx = this.em, {
          halfWidth: ox,
          labelled: fx
        } = this.extentOf(xx), cx = rx - Bx, Tx = vx + ox;
        return rx + Bx * (fx ? 6.2 : 3) < Ex.top || cx > Ex.bottom || Tx < Ex.left - 6 || vx - ox > Ex.right ? 0 : Math.max(Ex.left - 6 - Tx, 6 - (vx - ox))
      }
      shiftOnScreen(xx) {
        var Ex;
        const Hx = this.anchorOf(xx);
        if (!Hx) return 0;
        const {
          halfWidth: Kx
        } = this.extentOf(xx), rx = Hx.x + (null !== (Ex = this.labelOffsets.get(xx)) && void 0 !== Ex ? Ex : 0), vx = rx + Kx - (this.innerWidth - 6);
        return vx > 0 ? -vx : Math.max(0, 6 - (rx - Kx))
      }
      runLabelAside(xx, Ex) {
        var Hx;
        let Kx = null;
        for (let Bx = 0; Bx < xx.children.length; Bx++) xx.children[Bx].classList.contains("DirectionArrowLabel") && (Kx = xx.children[Bx]);
        if (!Kx) return 0;
        const rx = xx.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(xx) : null,
          vx = (rx && this.api ? this.side.sideOf(this.api, {
            x: rx.x / this.innerWidth * 100,
            y: rx.y / this.innerHeight * 100
          }, Ex, this.project) : 0) * this.halfWidthOf(Kx);
        return vx !== (null !== (Hx = this.sideLabels.get(Kx)) && void 0 !== Hx ? Hx : 0) && (Kx.style.transform = 0 === vx ? "" : `translateX(-50%) translateX(${vx}px)`, 0 === vx ? this.sideLabels.delete(Kx) : this.sideLabels.set(Kx, vx)), vx
      }
      extentOf(xx) {
        let Ex = this.em,
          Hx = !1;
        for (let Kx = 0; Kx < xx.children.length; Kx++) {
          const rx = xx.children[Kx],
            vx = rx.classList.contains("DirectionArrowLabel");
          Hx ||= vx, (vx || rx.classList.contains("DirectionArrowDistance")) && (Ex = Math.max(Ex, this.halfWidthOf(rx)))
        }
        return {
          halfWidth: Ex,
          labelled: Hx
        }
      }
      halfWidthOf(xx) {
        let Ex = this.halfWidths.get(xx);
        return void 0 === Ex && (Ex = xx.offsetWidth / 2, this.halfWidths.set(xx, Ex), this.sizes.observe(xx), this.labels.add(xx)), Ex
      }
      forgetGoneLabels() {
        for (const xx of this.labels) xx.isConnected || (this.sizes.unobserve(xx), this.halfWidths.delete(xx), this.labels.delete(xx))
      }
      anchorOf(xx) {
        const Ex = xx.style.translate,
          Hx = this.anchors.get(xx);
        if (Hx && Hx.translate === Ex && Hx.innerWidth === this.innerWidth && Hx.innerHeight === this.innerHeight) return Hx;
        const Kx = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Ex);
        if (!Kx) return null;
        const rx = {
          translate: Ex,
          x: parseFloat(Kx[1]) / 100 * this.innerWidth,
          y: parseFloat(Kx[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(xx, rx), rx
      }
    }
    const uS = "Baf2ArrowText";

    function aS(xx, Ex) {
      const Hx = xx.rows.find((xx => xx.current));
      return Dx(xx.tutorial) && null !== Hx && void 0 !== Hx && Hx.item && wr(Hx) && bx(Hx.item).includes(Ex) ? Hx.item : null
    }
    const RS = new class {
      constructor(xx) {
        this.select = xx, this.picks = new Map
      }
      open(xx, Ex, Hx) {
        const Kx = aS(Ex, xx);
        null !== Kx && this.PP(xx, Kx, Hx)
      }
      follow(xx, Ex) {
        if (ox())
          for (const [Hx, {
              item: Kx,
              had: rx
            }] of this.picks) {
            const vx = aS(xx, Hx);
            vx !== Kx && (null !== vx && Ex(Kx) > rx ? this.PP(Hx, vx, Ex) : this.picks.delete(Hx))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      PP(xx, Ex, Hx) {
        this.picks.set(xx, {
          item: Ex,
          had: Hx(Ex)
        }), this.select(xx, Ex)
      }
    }(dr.m);

    function tS(xx) {
      return Ex => {
        let Hx = 0;
        for (const Kx of xx.getInventoryItems())(null === Kx || void 0 === Kx ? void 0 : Kx.name) === Ex && (Hx += null === Kx.amount ? 1 : Math.max(Kx.amount, 0));
        return Hx
      }
    }

    function AS(xx, Ex, Hx, Kx) {
      xx.getClientOption(Ex, "canCraft") && "inventory" !== rr.d.get("openInGameMenuName") && (RS.open(Hx, Kx.get(), tS(xx)), Sr.l.ap("toggleMenu", `inventory|${Hx}`))
    }
    let bS = null,
      QS = !1;

    function nS(xx) {
      const Ex = (0, rv.b)();
      xx === bS && Ex === QS || (bS = xx, QS = Ex, (0, dr.o)(function(xx, Ex) {
        const Hx = new Map;
        for (let Kx = xx + 1; Kx <= rx.length; Kx++) {
          const rx = Av(Kx, xx, Ex);
          if (rx)
            for (const Ex of Sx(Kx).unlocks) Hx.set(Ex, {
              ...rx,
              stepsAway: Kx - xx
            })
        }
        return Hx
      }(xx, Ex)))
    }

    function wS() {
      return (0, dr.q)(tv(Object.keys(Ax), dv)), () => {
        (0, dr.q)([])
      }
    }

    function DS(xx, Ex, Hx) {
      var Kx, rx;
      const vx = xx.getTargetedBlock();
      if (!vx || ! function(xx, Ex, Hx) {
          if ("Chest" !== Ex) return !1;
          const Kx = xx.split("|")[0];
          if (!sE(Kx) || 0 === tE[Kx].outputSlots.length) return !1;
          const rx = Wj(xx);
          return Hx[0] === rx[0] && Hx[1] === rx[1] && Hx[2] === rx[2]
        }(Hx, null === (Kx = xx.Tm(Ex)) || void 0 === Kx ? void 0 : Kx.name, vx.normal)) return !1;
      const [Bx, ox, fx] = vx.bP, cx = xx.getBlockId(Bx, ox, fx);
      return 0 === cx || !0 === (null === (rx = nx.h[cx]) || void 0 === rx ? void 0 : rx.canBePlacedOver)
    }
    var FS = Hx(12032);
    const XS = new Set(vH.b);
    class qS {
      constructor(xx) {
        this.toasts = xx, this.lastAt = -1 / 0
      }
      onAltAction(xx, Ex, Hx) {
        const Kx = xx.getTargetedBlock();
        if (!Kx || function(xx) {
            const Ex = xx.split("|")[0];
            return sE(Ex) || null !== PK(Ex) || Rx(Ex) || vH.b.includes(Ex)
          }(Hx) && !XS.has(Hx.split("|")[0])) return;
        const rx = xx.Tm(Ex);
        if (!rx || !XS.has(rx.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const vx = rx.typeObj.id,
          [Bx, ox, fx] = Kx.bP,
          cx = xx.getBlockId(Bx, ox, fx),
          Tx = nx.h[cx];
        (0 === cx || null !== Tx && void 0 !== Tx && Tx.Th || null !== Tx && void 0 !== Tx && Tx.canBePlacedOver) && xx.isSolidToPlayerBlockId(vx) && xx.canModifyBlockAt(Bx, ox, fx) && xx.XEx(Bx, ox, fx, vx) && !xx.XEx(Bx, ox, fx, vx, Ex) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, Jx.Hd)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, Jx.A.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class gS {
      constructor(xx) {
        this.show = xx, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(xx, Ex, Hx) {
        var Kx;
        if (!Ex) return this.started = null, void this.gatedThisHold.clear();
        if (!xx) return void(this.started = null);
        const rx = `${xx.x},${xx.y},${xx.z},${xx.held}`;
        if (rx === this.started) return;
        this.started = rx;
        const vx = AK(xx.y) ? wY(xx.block, xx.held, xx.level) : null;
        if (null === vx || this.gatedThisHold.has(rx)) return;
        this.gatedThisHold.add(rx);
        const Bx = xx.block.split("|")[0];
        Hx - (null !== (Kx = this.hintedAt.get(Bx)) && void 0 !== Kx ? Kx : -1 / 0) < 5e3 || (this.hintedAt.set(Bx, Hx), this.show({
          baf2ToastText: DY(vx, xx.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var VS = Hx(42);

    function IS(xx, Ex) {
      const Hx = [...xx.baf2CoreBankPaused];
      for (const [rx] of xx.baf2CoreBanked) Hx.push(rx);
      for (const Bx of rx) {
        for (const {
            item: xx
          }
          of Bx.cost) Hx.push(xx);
        for (const xx of Bx.newDeposits) Hx.push(xx.block);
        for (const xx of Bx.unlocks) Hx.push(xx, Qx(xx));
        Bx.reward && Hx.push(Bx.reward);
        for (const {
            item: xx
          }
          of null !== (Kx = null === (vx = Bx.charge) || void 0 === vx ? void 0 : vx.items) && void 0 !== Kx ? Kx : []) {
          var Kx, vx;
          Hx.push(xx)
        }
      }
      return {
        message: xx,
        itemNames: Ex([...new Set(Hx)])
      }
    }
    const lS = "baf2MultiblockGuide";
    const yS = new Map;
    const US = function(xx, Ex, Hx, rx) {
      let {
        localPlayerId: vx
      } = rx;
      const Bx = new mB,
        ox = new qh,
        cx = new kh,
        Tx = new yh(cx),
        px = (xx, Ex) => {
          Ex ? Tx.observe(xx) : Tx.unobserve(xx)
        },
        hx = new lh,
        Px = new Jh(px),
        Zx = xx => Px.covers(xx),
        jx = new fP;
      let Yx;
      const Sx = new hB(((xx, Ex) => {
          Yx.sendMessageToServer(xx, Ex)
        })),
        dx = () => {
          Sx.send("baf2QuestBookRequest", null)
        },
        ux = xx => {
          Sx.send(Fx, xx)
        },
        ax = xx => function(xx, Ex, Hx) {
          const Kx = {};
          for (const rx of Hx) {
            let Hx = yS.get(rx);
            void 0 === Hx && (Hx = xx.getItemStat(Ex, rx, "displayName"), yS.set(rx, Hx)), Kx[rx] = Hx
          }
          return Kx
        }(Yx, vx, xx),
        tx = new tr(dx),
        Ax = new GP((() => rr.d.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        bx = new ET(Sx, tx, Ax),
        Qx = new AP,
        wx = new qS(Ax),
        Dx = new gS((xx => {
          Ax.show(xx, xx.baf2ToastMs)
        })),
        qx = new gP(px),
        gx = new KY(qx),
        Vx = new rB,
        Ix = new bY,
        lx = new wB,
        yx = new MP({
          read: () => !1 !== VS.j.getItem(lS),
          write: xx => {
            VS.j.setItem(lS, xx)
          }
        }),
        Ux = new hZ(yx),
        kx = new jZ(yx),
        Mx = new IZ(yx, (xx => function(xx, Ex) {
          const Hx = no(Ex.w, Ex.h, Ex.d),
            Kx = new Uint8Array(Hx);
          for (let rx = 0; rx < Hx; rx++) {
            const Hx = oZ(xx, MH(Ex, LH(Ex, rx)));
            Kx[rx] = null === Hx ? 0 : to(Hx)
          }
          return Kx
        }(Yx, xx)), ux),
        mx = new lZ(yx, ux),
        Lx = new gZ,
        Ox = (xx, Ex) => {
          let [Hx, Kx, rx] = xx;
          Lx.answered(Ex) || Ax.show({
            baf2ToastText: [(0, Jx.Hd)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: Hx,
                h: Kx,
                d: rx
              }
            }, Jx.A.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      Mx.onSizeNotTaken(Ox), mx.onSizeNotTaken(Ox);
      const Wx = new MZ,
        ix = new uj(yx),
        Cx = new Rj,
        sx = new gj(Cx),
        xE = new Lj,
        HE = new rY,
        KE = new ZY(HE),
        rE = new AY(HE),
        oE = HE.lookSource(),
        fE = new kY({
          handles: xx => oE.handles(xx) || xx === ex,
          line: (xx, Ex) => xx === ex ? function(xx, Ex, Hx) {
            var Kx;
            const rx = Nx(null === (Kx = Ex.at(Hx)) || void 0 === Kx ? void 0 : Kx.item);
            return null === rx ? {
              key: `${lY}lookFarmEmpty`
            } : {
              key: xx.blockIdToBlockName(xx.getBlockId(Hx[0], Hx[1], Hx[2])).endsWith("|Running") ? `${lY}lookFarmRunning` : `${lY}lookFarmWaiting`,
              keys: {
                mob: zx(rx)
              }
            }
          }(Yx, qx, Ex) : oE.line(xx, Ex),
          version: () => oE.version() + qx.version()
        }, (xx => SZ(yx.all(), xx, (xx => oZ(Yx, xx)))), (() => tx.get().tier)),
        cE = new vj,
        TE = new xS,
        hE = new BS,
        PE = BS.blade(),
        ZE = new ZS,
        jE = new nP,
        YE = new GS,
        dE = new TS,
        GE = new cS;
      let uE = -1 / 0,
        aE = -1 / 0,
        RE = -1 / 0;
      const AE = () => {
          Sx.send(EE, {
            baf2IslandsAction: "close"
          }), RE = Date.now()
        },
        bE = [];

      function QE(xx) {
        var Ex, Hx, Kx, rx, vx, Bx, fx;
        "core" === (null === (Ex = ox.get()) || void 0 === Ex ? void 0 : Ex.kind) && "core" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && Sx.send(Gx, {
          baf2CoreAction: "close"
        }), "power" === (null === (Hx = ox.get()) || void 0 === Hx ? void 0 : Hx.kind) && "power" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && Sx.send("baf2PowerClose", null), "water" === (null === (Kx = ox.get()) || void 0 === Kx ? void 0 : Kx.kind) && "water" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && Sx.send(vE.v, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (rx = ox.get()) || void 0 === rx ? void 0 : rx.kind) && "terminal" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && Sx.send(BE, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (vx = ox.get()) || void 0 === vx ? void 0 : vx.kind) && "islands" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && AE();
        const cx = HE.getStatus();
        "collider" === (null === (Bx = ox.get()) || void 0 === Bx ? void 0 : Bx.kind) && "collider" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && cx && Sx.send(pE, {
          baf2ColAt: cx.baf2ColAt,
          baf2ColAction: "close"
        });
        const Tx = xx => "reactor" === xx || "battery" === xx;
        if (Tx(null === (fx = ox.get()) || void 0 === fx ? void 0 : fx.kind) && !Tx(null === xx || void 0 === xx ? void 0 : xx.kind)) {
          var px, hx, Px;
          const xx = "reactor" === (null === (px = ox.get()) || void 0 === px ? void 0 : px.kind) ? null === (hx = Mx.get()) || void 0 === hx ? void 0 : hx.status.baf2RxAt : null === (Px = mx.get()) || void 0 === Px ? void 0 : Px.status.baf2BatAt;
          xx && ux(Xx(xx, "close"))
        }
        "quests" === (null === xx || void 0 === xx ? void 0 : xx.kind) && dx(), ox.set(xx), null === xx && Qx.release()
      }

      function nE() {
        (0, Kr.n)(), QE(null)
      }
      let wE = new Set,
        DE = !1;
      const FE = {
        onCreate: xx => {
          Yx = xx, Yx.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const Ex of SE) {
            const xx = tE[Ex].inputSlots ? Bo(Bx) : Ko(Ex, Bx, Vx, Sx);
            bE.push((0, Er.e)(Ex, xx))
          }
          bE.push((0, Kr.O)((0, Kx.createElement)(Kx.Fragment, null, (0, Kx.createElement)(Lh, {
            controller: Px
          }), (0, Kx.createElement)(lP, {
            store: qx
          }), (0, Kx.createElement)(eY, {
            store: fE
          }), (0, Kx.createElement)(SP, {
            store: tx
          }), (0, Kx.createElement)(RP, {
            store: Ax
          }), (0, Kx.createElement)(bP, {
            store: Qx
          }), (0, Kx.createElement)(DP, {
            store: jE
          }), (0, Kx.createElement)(kZ, {
            store: Wx
          }), (0, Kx.createElement)(tj, {
            store: Cx
          })), {
            content: (0, Kx.createElement)(gh, {
              requests: Sx,
              store: ox,
              power: Vx,
              water: lx,
              reactor: Mx,
              battery: mx,
              collider: HE,
              terminal: Ix,
              quests: tx,
              tutorial: bx,
              close: Kr.r,
              leave: () => {
                Qx.dropHeld(), (0, Kr.n)()
              },
              askIslands: () => {
                RE = -1 / 0, uE = Date.now(), Sx.send(EE, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, Kr.n)(), rr.d.set({
                  openEverythingMenuName: EH.l.SOCIAL
                })
              },
              showCore: xx => {
                QE({
                  kind: "core",
                  core: xx
                }), Sx.send(Gx, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              QE(null)
            }
          })), bE.push((0, Hr.x)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              QE({
                kind: "quests"
              }), (0, Kr.D)()
            }
          })), bE.push(function(xx, Ex) {
            let Hx = null,
              Kx = () => {};
            const rx = Ex => {
              var rx;
              let {
                tutorial: vx,
                tutorialKnown: Bx
              } = Ex;
              (null === (rx = Hx) || void 0 === rx ? void 0 : rx.tutorial) === vx && Hx.tutorialKnown === Bx || (Hx = {
                tutorial: vx,
                tutorialKnown: Bx
              }, Kx = (0, Hr.x)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: sc[vx],
                icon: {
                  kind: "icon",
                  name: Cc[vx]
                },
                iconOnly: !0,
                disabled: !Bx,
                className: "Baf2TutorialButton",
                onClick: () => {
                  xx.next()
                }
              }))
            };
            rx(Ex.get());
            const vx = Sr.l.subscribe(ur, rx);
            return () => {
              Sr.l.unsubscribe(vx), Kx()
            }
          }(bx, tx)), DE = !1, bE.push((0, rv.h)((() => {
            null !== bS && nS(bS)
          }))), bE.push(wS()), bE.push(function() {
            const xx = Sr.l.subscribe(ur, lr),
              Ex = () => {
                if (Ir) {
                  const xx = Ir;
                  Ir = null, (0, dr.p)(xx)
                }
              },
              Hx = Sr.l.subscribe("toggleMenu", (xx => {
                "inventory" === (null === xx || void 0 === xx ? void 0 : xx.split("|")[0]) && Ex()
              })),
              Kx = Sr.l.subscribe("appManagerUpdated|openInGameMenuName", (xx => {
                "inventory" === xx && Ex()
              }));
            return () => {
              Sr.l.unsubscribe(xx), Sr.l.unsubscribe(Hx), Sr.l.unsubscribe(Kx)
            }
          }()), bE.push(function(xx) {
            const Ex = tS(xx),
              Hx = Sr.l.subscribe(ur, (xx => {
                RS.follow(xx, Ex)
              }));
            return () => {
              Sr.l.unsubscribe(Hx), RS.clear()
            }
          }(Yx)), bE.push(function() {
            const xx = document.documentElement,
              Ex = (0, TP.c)(".InvenBodyRight", [], (() => {
                const Ex = document.querySelector(".InvenBodyRight");
                Ex && xx.style.setProperty("--baf2-backpack-width", `${Ex.offsetWidth}px`)
              }));
            return () => {
              Ex(), xx.style.removeProperty("--baf2-backpack-width")
            }
          }()), bE.push(function() {
            const xx = document.documentElement;
            return xx.classList.add(uS), () => {
              xx.classList.remove(uS)
            }
          }()), bE.push((() => {
            Tx.dispose(), cx.dispose()
          })), jx.start(Yx), bE.push((() => {
            jx.dispose(), ZE.dispose(), gx.dispose()
          }))
        },
        onClose: () => {
          (0, dr.p)([]), Ir = null, Vr = new Set, bS = null, (0, dr.o)(new Map), yS.clear();
          for (const xx of bE) xx();
          tx.dispose(), fE.dispose(), Ax.dispose(), Qx.dispose(), cE.dispose(), TE.dispose(Yx), Ux.dispose(Yx), kx.dispose(Yx), ix.dispose(Yx), sx.dispose(Yx), Cx.dispose(), xE.dispose(), yx.dispose(), Mx.dispose(), mx.dispose(), Wx.dispose(), hE.dispose(), PE.dispose(), jE.dispose(), KE.dispose(Yx), rE.dispose(Yx), HE.dispose(), YE.dispose()
        },
        onAfterRender: (xx, Ex) => {
          var Hx, Kx, rx;
          try {
            jx.onAfterRender(Ex)
          } catch (cx) {
            console.error("Error drawing BAF2 belt items", cx)
          }
          try {
            ZE.onAfterRender(Yx, vx)
          } catch (cx) {
            console.error("Error drawing BAF2 jet flames", cx)
          }
          DE || (DE = !0, Sx.send("baf2ClientReady", null));
          const Bx = Yx.getPositionView(vx);
          Px.onAfterRender(Ex, Bx, hx), qx.onAfterRender(Ex, Bx, hx, Zx), Tx.run(hx), cE.onAfterRender(Yx, Bx), TE.onAfterRender(Yx, Bx), gx.onAfterRender(Yx, Bx), Ux.onAfterRender(Yx, Bx), kx.onAfterRender(Yx, vx, Bx), ix.onAfterRender(Yx, vx, Bx), sx.onAfterRender(Yx, vx), xE.onAfterRender(Yx, Bx), tx.onPlayerY(Bx[1]), KE.onAfterRender(Yx), rE.onAfterRender(Yx, vx, Bx);
          const fx = Yx.getTargetedBlock();
          fE.onAfterRender(Yx, vx, null !== (Hx = null === fx || void 0 === fx ? void 0 : fx.dL) && void 0 !== Hx ? Hx : 0, null !== (Kx = null === fx || void 0 === fx ? void 0 : fx.position) && void 0 !== Kx ? Kx : null), YE.onAfterRender(Yx, Ex), Dx.onMining(function(xx, Ex) {
            var Hx, Kx;
            const rx = xx.getMiningBlock();
            if (!rx) return null;
            const vx = (0, nx.e)(xx.getBlockId(rx[0], rx[1], rx[2])),
              Bx = null !== (Hx = null === (Kx = xx.Tm(Ex)) || void 0 === Kx ? void 0 : Kx.name) && void 0 !== Hx ? Hx : null,
              ox = xx.getItemStat(Ex, vx.split("|")[0], "harvestLevel");
            return {
              block: vx,
              x: rx[0],
              y: rx[1],
              z: rx[2],
              held: Bx,
              level: ox
            }
          }(Yx, vx), Yx.isMining(), performance.now()), "dropMap" === (null === (rx = ox.get()) || void 0 === rx ? void 0 : rx.kind) && AK(Bx[1]) && nE()
        },
        onPlayerChangeBlock: (xx, Ex, Hx, Kx, rx, Bx) => {
          xx === vx && function(xx, Ex, Hx, Kx, rx, vx, Bx) {
            const ox = fS(vx, Bx, xx.isPlayerCrouching(Ex));
            if (null === ox) return;
            if (xx.Sh(Hx, Kx, rx, ox), !xx.getClientOption(Ex, "canPickUpItems")) return;
            const fx = zE[ox.split("|")[0]];
            var cx, Tx, px;
            void 0 !== fx && (cx = xx.getInventoryItems(), Tx = fx, px = JP.f.maxItemStackSize, xx.getInventoryFreeSlotCount(Ex) > 0 || cx.some((xx => null !== xx && xx.name === Tx && null !== xx.amount && xx.amount < px))) && xx.playSound(Ex, (0, FS.i)("pickUp"), .5, 1)
          }(Yx, xx, Ex, Hx, Kx, rx, Bx)
        },
        onPlayerAltAction: (xx, Ex, Hx, Kx, rx) => {
          var Bx, ox;
          if (!Yx.getClientOption(vx, "canPickUpItems")) return;
          const fx = null !== (Bx = null === (ox = Yx.Tm(vx)) || void 0 === ox ? void 0 : ox.name) && void 0 !== Bx ? Bx : null,
            cx = function(xx, Ex) {
              const Hx = xx.split("|")[0];
              return Rx(Hx) && Ex !== LK && "Sky Pack" !== Ex ? Hx : null
            }(rx, fx);
          if (null !== cx) return void(dE.tap(cx, performance.now()) && AS(Yx, vx, cx, tx));
          if (!wK(fx)) return;
          const Tx = GE.isNewPress(performance.now()),
            px = function(xx, Ex, Hx) {
              return !wK(Ex) || Hx ? null : yK(xx)
            }(rx, fx, Yx.isPlayerCrouching(vx));
          null !== px && Tx && Yx.Sh(Ex, Hx, Kx, px)
        },
        onPlayerAttemptAltAction: (xx, Ex, Hx, Kx, rx) => {
          if (function(xx, Ex, Hx, Kx, rx) {
              "Workbench" === Kx.split("|")[0] && xx.getClientOption(Hx, "canCraft") && (RS.open("Workbench", rx.get(), tS(xx)), Ex.send("baf2WorkbenchOpened", null))
            }(Yx, Sx, vx, rx, tx), DS(Yx, vx, rx)) return "preventAction";
          wx.onAltAction(Yx, vx, rx)
        },
        onReceivedMessageFromServer: (xx, Ex) => {
          if ("baf2MachineStatus" === xx) {
            var Hx, Kx, rx, cx, Tx, px, hx, Zx, dx, Gx, ux, Rx, bx, nx, wx, Dx;
            const xx = Ex,
              vx = xx.baf2MachineTaught;
            Bx.set(xx.baf2MachinePos, {
              status: xx.baf2MachineStatus,
              power: null !== (Hx = xx.baf2MachinePower) && void 0 !== Hx ? Hx : null,
              opLeftMs: null !== (Kx = xx.baf2MachineOpLeftMs) && void 0 !== Kx ? Kx : null,
              dug: xx.baf2MachineYield ? {
                item: xx.baf2MachineYield,
                name: ax([xx.baf2MachineYield])[xx.baf2MachineYield]
              } : null,
              powerCap: null !== (rx = xx.baf2MachinePowerCap) && void 0 !== rx ? rx : null,
              powerRates: null !== (cx = xx.baf2MachinePowerRates) && void 0 !== cx ? cx : null,
              coupled: !0 === xx.baf2MachineCoupled,
              couplerLevel: null !== (Tx = xx.baf2MachineCoupler) && void 0 !== Tx ? Tx : 1,
              taught: vx,
              taughtName: vx ? ax([vx])[vx] : null,
              tier: null !== (px = xx.baf2MachineTier) && void 0 !== px ? px : null,
              input: null !== (hx = xx.baf2MachineInput) && void 0 !== hx ? hx : null,
              inertCoupler: null !== (Zx = xx.baf2MachineInertCoupler) && void 0 !== Zx ? Zx : null,
              inputShort: null !== (dx = xx.baf2MachineInputShort) && void 0 !== dx ? dx : null,
              field: null !== (Gx = xx.baf2MachineField) && void 0 !== Gx ? Gx : null,
              noSeeds: !0 === xx.baf2MachineNoSeeds,
              fuelFed: !0 === xx.baf2MachineFuelFed,
              fuelFeeds: !0 === xx.baf2MachineFuelFeeds,
              coreFull: !0 === xx.baf2MachineCoreFull,
              waterUnpowered: !0 === xx.baf2MachineWaterUnpowered,
              powerShort: !0 === xx.baf2MachinePowerShort,
              powerWait: !0 === xx.baf2MachinePowerWait,
              reactorPowered: !0 === xx.baf2MachineReactorPowered,
              fuelLeftMs: null !== (ux = xx.baf2MachineFuelLeftMs) && void 0 !== ux ? ux : null,
              burning: null !== (Rx = xx.baf2MachineBurning) && void 0 !== Rx ? Rx : null,
              fuelKeep: null !== (bx = xx.baf2MachineFuelKeep) && void 0 !== bx ? bx : null,
              water: null !== (nx = xx.baf2MachineWater) && void 0 !== nx ? nx : null,
              farm: null !== (wx = xx.baf2MachineFarm) && void 0 !== wx ? wx : null,
              cryo: null !== (Dx = xx.baf2MachineCryo) && void 0 !== Dx ? Dx : null
            })
          } else if ("baf2StationOpen" === xx) {
            const xx = Ex.baf2Station;
            dE.consumeServerOpen(xx, performance.now()) || AS(Yx, vx, xx, tx)
          } else if ("baf2Power" === xx) {
            const xx = Ex;
            Vx.set(xx), xx.baf2PowerOpen && (QE({
              kind: "power"
            }), (0, Kr.D)())
          } else if (xx === vE.r) {
            const xx = Ex;
            lx.set(xx), xx.baf2WaterOpen && (QE({
              kind: "water"
            }), (0, Kr.D)())
          } else if ("baf2RxPlans" === xx) {
            var Fx, Xx, gx;
            const xx = Ex;
            yx.ph(xx);
            const Hx = new Set(xx.baf2RxPlanList.map((xx => {
              let [Ex, Hx, Kx] = xx;
              return `${Ex},${Hx},${Kx}`
            })));
            Wx.retain(Hx);
            const Kx = null === (Fx = ox.get()) || void 0 === Fx ? void 0 : Fx.kind,
              rx = "reactor" === Kx ? null === (Xx = Mx.get()) || void 0 === Xx ? void 0 : Xx.status.baf2RxAt : "battery" === Kx ? null === (gx = mx.get()) || void 0 === gx ? void 0 : gx.status.baf2BatAt : void 0;
            rx && wE.has(rx.join(",")) && !Hx.has(rx.join(",")) && nE(), wE = Hx
          } else if ("baf2RxStatus" === xx) {
            const xx = Ex;
            Mx.set(xx), xx.baf2RxOpen && (QE({
              kind: "reactor"
            }), (0, Kr.D)())
          } else if ("baf2BatStatus" === xx) {
            const xx = Ex;
            mx.set(xx), xx.baf2BatOpen && (QE({
              kind: "battery"
            }), (0, Kr.D)())
          } else if ("baf2RxAlarm" === xx) Wx.ph(Ex);
          else if ("baf2Bomb" === xx) Cx.ph(Ex, Yx.getPositionView(vx));
          else if ("baf2Fallout" === xx) xE.ph(Ex);
          else if ("baf2ColBeams" === xx) HE.onBeams(Ex);
          else if ("baf2ColStatus" === xx) {
            const xx = Ex;
            var Ux, kx;
            if (HE.onStatus(xx), xx.baf2ColOpen) HE.onOpen(null !== (Ux = null === (kx = Yx.Tm(vx)) || void 0 === kx ? void 0 : kx.name) && void 0 !== Ux ? Ux : null), QE({
              kind: "collider"
            }), (0, Kr.D)()
          } else if ("baf2Terminal" === xx) {
            const xx = Ex;
            var Jx;
            if (Ix.apply(xx)) xx.baf2TermReset && (QE({
              kind: "terminal"
            }), (0, Kr.D)());
            else "terminal" === (null === (Jx = ox.get()) || void 0 === Jx ? void 0 : Jx.kind) && (ox.set(null), (0, Kr.n)())
          } else if ("baf2Core" === xx) {
            var ex;
            const xx = Ex;
            if (fx(!0 === xx.baf2CoreNuclear), function(xx, Ex) {
                return "core" === (null === xx || void 0 === xx ? void 0 : xx.kind) && Ex.baf2CoreTier > xx.core.message.baf2CoreTier
              }(ox.get(), xx)) return void(0, Kr.n)();
            if (xx.baf2CoreRefresh && "core" !== (null === (ex = ox.get()) || void 0 === ex ? void 0 : ex.kind)) return;
            QE({
              kind: "core",
              core: IS(xx, ax)
            }), xx.baf2CoreRefresh || (0, Kr.D)()
          } else if ("baf2WrenchUndo" === xx) {
            const {
              baf2WrenchPos: xx,
              baf2WrenchBlock: Hx
            } = Ex;
            Yx.Sh(xx[0], xx[1], xx[2], Hx)
          } else if ("baf2Toast" === xx) {
            const xx = Ex;
            Lx.heard(performance.now(), xx.baf2ToastMs), Ax.show(xx)
          } else if ("baf2Area" === xx) Qx.arrive(Ex, null !== ox.get());
          else if ("baf2Quest" === xx) {
            const xx = Ex;
            fx(!0 === xx.baf2QuestNuclear), tx.set(xx, function(xx, Ex) {
              var Hx, Kx, rx, vx, Bx;
              const ox = [];
              for (const [, , Tx, , , , , , px, hx] of xx.baf2QuestSteps) null !== Tx && ox.push(Tx), ox.push(...null !== px && void 0 !== px ? px : [], ...null !== hx && void 0 !== hx ? hx : []);
              xx.baf2QuestReward && ox.push(xx.baf2QuestReward);
              const fx = null === (Hx = xx.baf2QuestSide) || void 0 === Hx ? void 0 : Hx[2][2];
              fx && ox.push(fx), ox.push(...null !== (Kx = null === (rx = xx.baf2QuestSide) || void 0 === rx ? void 0 : rx[2][8]) && void 0 !== Kx ? Kx : [], ...null !== (vx = null === (Bx = xx.baf2QuestSide) || void 0 === Bx ? void 0 : Bx[2][9]) && void 0 !== vx ? vx : []);
              for (const [Tx] of null !== (cx = xx.baf2QuestAlso) && void 0 !== cx ? cx : []) {
                var cx;
                ox.push(Tx)
              }
              return Ex(ox)
            }(xx, ax)), nS(xx.baf2QuestTier)
          } else if ("baf2Route" === xx) ! function(xx, Ex) {
            let {
              baf2RouteCells: Hx,
              baf2RouteInto: Kx
            } = Ex;
            0 !== Hx.length && Kx ? xx.setRouteChevrons({
              cells: Hx.map(((xx, Ex) => {
                const [rx, , vx] = function(xx, Ex, Hx) {
                  const Kx = Hx + 1 < xx.length ? xx[Hx + 1] : Ex;
                  return [Kx[0] - xx[Hx][0], 0, Kx[2] - xx[Hx][2]]
                }(Hx, Kx, Ex);
                return {
                  pos: xx,
                  way: [rx, vx]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : xx.setRouteChevrons(null)
          }(Yx, Ex);
          else if ("baf2QuestBook" === xx) tx.setBook(Ex);
          else if ("baf2Stalls" === xx) Px.set(Ex.baf2StallCells);
          else if (xx === vH.l) jx.onMoves(Ex);
          else if (xx === vH.h) jx.onLines(Ex);
          else if ("baf2Labels" === xx) qx.ph(Ex);
          else if ("baf2DropMap" === xx) QE({
            kind: "dropMap",
            dropMap: Ex
          }), (0, Kr.D)();
          else if ("baf2Islands" === xx) {
            var Ox, ix;
            const xx = Ex;
            if (Sx.syncIslandEdits(xx.baf2IslandsAnswered), !xx.baf2IslandsOpen && "islands" !== (null === (Ox = ox.get()) || void 0 === Ox ? void 0 : Ox.kind)) return;
            if (xx.baf2IslandsOpen) {
              var zx, Nx;
              const Ex = rr.d.get("openEverythingMenuName"),
                Hx = "other" !== (fE = {
                  askedAtMs: uE,
                  reaskedAtMs: aE,
                  nowMs: Date.now(),
                  panel: null !== (zx = null === (Nx = ox.get()) || void 0 === Nx ? void 0 : Nx.kind) && void 0 !== zx ? zx : null,
                  inGameMenu: rr.d.get("openInGameMenuName"),
                  everythingMenu: null === Ex ? null : Ex === EH.l.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== xx.baf2IslandsFocusInvite
                }).everythingMenu && (!!fE.focusInvite || "islands" === fE.panel && "clientGame" === fE.inGameMenu || !(fE.nowMs - fE.reaskedAtMs < Gr.c) && (fE.nowMs - fE.askedAtMs < Gr.c ? "core" === fE.panel && "clientGame" === fE.inGameMenu && null === fE.everythingMenu : "shop" === fE.everythingMenu || null === fE.inGameMenu));
              if (uE = -1 / 0, aE = -1 / 0, !Hx) return void AE()
            }
            const Hx = (KE = xx.baf2IslandsOpen, rE = "islands" === (null === (ix = ox.get()) || void 0 === ix ? void 0 : ix.kind), BE = RE, oE = Date.now(), KE && !rE && oE - BE < Gr.c);
            QE({
              kind: "islands",
              islands: xx,
              arrivedAtMs: Date.now(),
              backToCore: fc(ox.get())
            }), Hx && (RE = -1 / 0, aE = Date.now(), Sx.send(EE, {
              baf2IslandsAction: "open"
            })), xx.baf2IslandsOpen && ("clientGame" !== rr.d.get("openInGameMenuName") && (0, vr.i)(), (0, Kr.D)())
          } else if ("baf2CoopTransfer" === xx) {
            var sx;
            const xx = Ex;
            xx.baf2TransferOn ? (QE({
              kind: "transfer",
              transfer: xx,
              arrivedAtMs: Date.now()
            }), (0, Kr.D)()) : "transfer" === (null === (sx = ox.get()) || void 0 === sx ? void 0 : sx.kind) && (0, Kr.n)()
          } else "baf2IslandLeft" === xx ? (Qx.dropHeld(), null !== ox.get() && nE(), "inventory" === rr.d.get("openInGameMenuName") && (0, vr.i)()) : "baf2Arc" === xx ? hE.ph(Yx, Ex) : "baf2Blade" === xx ? PE.onBlade(Yx, Ex) : "baf2JetFlame" === xx ? ZE.ph(Yx, Ex) : "baf2GearPower" === xx && jE.ph(Ex);
          var KE, rE, BE, oE, fE
        }
      };
      return FE
    }
  },
  64270: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      e: () => ox
    });
    var Kx = Hx(468),
      rx = Hx(37493),
      vx = Hx(5728);

    function Bx(xx) {
      const Ex = (0, vx.b)(xx);
      return (0, Kx.Yb)(xx, void 0 === Ex ? void 0 : (0, rx.displayNameOf)(Ex))
    }

    function ox(xx, Ex) {
      return xx(Bx(Ex))
    }
  },
  64302: (xx, Ex, Hx) => {
    function Kx(xx, Ex, Hx) {
      const Kx = new Set,
        rx = new ResizeObserver(Hx),
        vx = () => {
          const Ex = new Set(document.querySelectorAll(xx));
          let vx = !1;
          for (const xx of Kx) Ex.has(xx) || (rx.unobserve(xx), Kx.delete(xx), vx = !0);
          for (const xx of Ex) Kx.has(xx) || (rx.observe(xx), Bx.observe(xx, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Kx.add(xx));
          vx && Hx()
        },
        Bx = new MutationObserver((Ex => {
          Ex.some((xx => "attributes" === xx.type)) && Hx(), Ex.some((Ex => function(xx, Ex, Hx) {
            if ("childList" !== xx.type) return !1;
            for (const Kx of xx.addedNodes)
              if (Kx instanceof Element && (Kx.matches(Ex) || Kx.querySelector(Ex))) return !0;
            for (const Kx of xx.removedNodes)
              if (Kx instanceof Element)
                for (const xx of Hx)
                  if (Kx.contains(xx)) return !0;
            return !1
          }(Ex, xx, Kx))) && vx()
        }));
      Bx.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const ox of Ex) rx.observe(ox);
      return window.addEventListener("resize", Hx), vx(), Hx(), () => {
        rx.disconnect(), Bx.disconnect(), window.removeEventListener("resize", Hx)
      }
    }
    Hx.d(Ex, {
      c: () => Kx
    })
  },
  64276: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      e: () => ox,
      h: () => Bx
    });
    var Kx = Hx(1131);
    const rx = "(max-height: 420px), (max-width: 650px)";

    function vx() {
      return (0, Kx.e)(rx)
    }

    function Bx(xx) {
      return (0, Kx.j)(rx, xx)
    }

    function ox() {
      return (0, Kx.h)(rx)
    }
  },
  43533: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Zx
    });
    var Kx = Hx(873),
      rx = Hx(43304);
    const vx = 1.2,
      Bx = {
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
        IT: .5,
        bKx: !1
      },
      ox = {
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
        IT: .5,
        bKx: !1
      },
      fx = {
        physicsBodyDimensions: {
          width: Kx.f.BP,
          height: Kx.f.oP
        },
        hitBoxDimensions: {
          width: Kx.f.BP + .4,
          height: Kx.f.oP + .6
        },
        eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
        rideHeight: Kx.f.oP - .3,
        IT: .5,
        bKx: !1
      },
      cx = {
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
        IT: .5,
        bKx: !1
      },
      Tx = {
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
        IT: .5,
        bKx: !1
      },
      px = {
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
        IT: .5,
        bKx: !1
      },
      hx = {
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
        IT: .5,
        bKx: !1
      },
      Px = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Kx.f.BP,
            height: Kx.f.oP
          },
          hitBoxDimensions: {
            width: Kx.f.BP + .4,
            height: Kx.f.oP + .6
          },
          eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
          rideHeight: Kx.f.oP - .1,
          IT: rx.d.IT,
          bKx: !0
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
        },
        Camel: {
          modelScale: vx,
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
        },
        "Cave Golem": Bx,
        "Draugr Zombie": {
          ...fx,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": fx,
        "Frost Golem": Bx,
        "Frost Zombie": {
          ...fx,
          defaultPose: "zombie"
        },
        "Frost Skeleton": fx,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Kx.f.BP,
            height: Kx.f.oP
          },
          hitBoxDimensions: {
            width: Kx.f.BP + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          IT: .5,
          bKx: !1
        },
        Wolf: cx,
        Bear: Tx,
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
          IT: .5,
          bKx: !1
        },
        Stag: px,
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
          IT: .5,
          bKx: !1
        },
        Gorilla: hx,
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
          IT: .5,
          bKx: !1
        },
        "Draugr Huntress": fx,
        "Magma Golem": Bx,
        "Spirit Golem": Bx,
        "Spirit Wolf": cx,
        "Spirit Bear": Tx,
        "Spirit Stag": px,
        "Spirit Gorilla": hx,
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Kx.f.BP,
            height: Kx.f.oP
          },
          hitBoxDimensions: {
            width: Kx.f.BP + .4,
            height: Kx.f.oP + .6
          },
          eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
          rideHeight: Kx.f.oP - .1,
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Kx.f.BP,
            height: Kx.f.oP
          },
          hitBoxDimensions: {
            width: Kx.f.BP + .4,
            height: Kx.f.oP + .6
          },
          eyeHeight: Kx.f.oP * Kx.f.playerEyeToHeightRatio,
          rideHeight: Kx.f.oP - .1,
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
        },
        Zombie: {
          ...fx,
          defaultPose: "zombie"
        },
        Skeleton: fx,
        Mummy: {
          ...fx,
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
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
          IT: .5,
          bKx: !1
        },
        "Iron Guardian": ox,
        "Gold Guardian": ox,
        "Diamond Guardian": ox,
        "Moonstone Guardian": ox,
        "Iron Goofy Golem": ox,
        "Gold Goofy Golem": ox,
        "Diamond Goofy Golem": ox,
        "Moonstone Goofy Golem": ox,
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
          IT: .5,
          bKx: !1
        }
      };

    function Zx(xx) {
      return Px[xx]
    }
  },
  43500: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => ux,
      E: () => hx,
      H: () => jx,
      L: () => Sx,
      P: () => rx,
      b: () => Tx,
      c: () => fx,
      f: () => Gx,
      i: () => cx,
      j: () => ox,
      k: () => Bx,
      n: () => vx,
      q: () => Px,
      r: () => Rx,
      v: () => tx,
      w: () => ax
    });
    var Kx = Hx(12141);

    function rx(xx) {
      return Math.floor(xx).toLocaleString("en-US")
    }
    const vx = 2e3,
      Bx = .005,
      ox = .001,
      fx = 2,
      cx = "Fluid Tank",
      Tx = "Coolant Mixer",
      px = 144;

    function hx(xx) {
      const Ex = xx.split("|")[0];
      return (0, Kx.j)(Ex) ? Ex === Kx.c ? "cryo" : "water" : null
    }
    const Px = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Zx = 63;

    function jx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Hx = Ex ? function(xx, Ex, Hx) {
        const Kx = Px.findIndex((Kx => {
          let [rx, vx, Bx] = Kx;
          return rx === xx && vx === Ex && Bx === Hx
        }));
        return Kx < 0 ? 0 : 1 << Kx
      }(Ex[0], Ex[1], Ex[2]) : 0;
      return "maker" === xx ? {
        kind: xx,
        faces: Hx
      } : "user" === xx ? {
        kind: xx,
        faces: Zx & ~Hx
      } : {
        kind: xx,
        faces: Zx
      }
    }

    function Yx(xx) {
      return "pipe" === xx || "tank" === xx || "maker" === xx
    }

    function Sx(xx, Ex, Hx) {
      return 0 !== (xx.faces & 1 << Hx) && 0 !== (Ex.faces & 1 << (1 ^ Hx)) && (Yx(xx.kind) || Yx(Ex.kind))
    }
    const dx = (xx, Ex, Hx, Kx) => ({
        input: xx,
        inputAmount: Kx,
        output: Ex,
        outputAmount: Hx
      }),
      Gx = {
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
          recipes: [dx("Uranium Grit", "Uranium Pellet", 1, 12), dx("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [dx("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: px,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function ux(xx, Ex) {
      return 1e3 * (null !== Ex && void 0 !== Ex ? Ex : 0) / xx.opMs
    }

    function ax(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Hx = ux(Gx["Coolant Mixer"], px) * Ex;
      return xx <= 0 ? 0 : Math.ceil(xx / Hx - 1e-9)
    }
    const Rx = "baf2Water",
      tx = "baf2WaterRequest"
  },
  41290: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx
    });
    const Kx = {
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
  43492: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => bx,
      g: () => ux,
      k: () => Gx
    });
    var Kx = Hx(12047),
      rx = Hx(12073),
      vx = Hx(12141),
      Bx = Hx(43500),
      ox = Hx(12133);
    const fx = (0, Bx.H)("pipe"),
      cx = (0, Bx.H)("tank"),
      Tx = (0, Bx.H)("port"),
      px = "Reactor Port";

    function hx(xx, Ex, Hx) {
      const Kx = new Set([vx.e, vx.c, px, ...Ex, ...Hx, ...xx ? [Bx.i] : []]);
      return {
        makers: new Set(Ex),
        roots: Kx
      }
    }
    const Px = {
        water: hx(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Bx.b]),
        cryo: hx(!1, [Bx.b], [])
      },
      Zx = new Set([...Px.water.roots, ...Px.cryo.roots]),
      jx = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Yx = rx.e.map((xx => jx[xx])),
      Sx = Yx.map((xx => {
        let [Ex, Hx, Kx] = xx;
        return Bx.q.findIndex((xx => {
          let [rx, vx, Bx] = xx;
          return rx === Ex && vx === Hx && Bx === Kx
        }))
      }));

    function dx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Hx = Kx.h[xx],
        rx = null === Hx || void 0 === Hx ? void 0 : Hx.meta.rootName,
        hx = Px[Ex];
      if (!rx || !hx.roots.has(rx)) return null;
      if ((0, vx.j)(rx)) return (0, Bx.E)(Hx.name) === Ex ? fx : null;
      if (rx === Bx.i) return cx;
      if (rx === px) return Hx.name.endsWith("|Water") ? Tx : null;
      const [Zx, jx] = ox.f[(Hx.meta.rot || 1) - 1];
      return (0, Bx.H)(hx.makers.has(rx) ? "maker" : "user", [-Zx, 0, -jx])
    }

    function Gx(xx, Ex, Hx, rx) {
      let vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: ox
      } = Px[vx];
      return Yx.some(((cx, Tx) => {
        var px, hx;
        let [Px, Zx, jx] = cx;
        const Yx = xx(Ex + Px, Hx + Zx, rx + jx),
          Gx = dx(Yx, vx);
        return null !== Gx && ox.has(null !== (px = null === (hx = Kx.h[Yx]) || void 0 === hx ? void 0 : hx.meta.rootName) && void 0 !== px ? px : "") && !(0, Bx.L)(fx, Gx, Sx[Tx])
      }))
    }

    function ux(xx) {
      const Ex = Kx.h[xx];
      return Ex ? (0, Bx.E)(Ex.name) : null
    }
    let ax = null;

    function Rx(xx) {
      if (!ax) {
        ax = new Map;
        for (const xx of ["water", "cryo"])
          for (let Ex = 0; Ex < 64; Ex++)
            for (const Hx of [!1, !0]) ax.set((0, vx.m)(xx, Ex, Hx), {
              Th: xx,
              mask: Ex,
              full: Hx
            })
      }
      return ax.get(xx)
    }
    const tx = new Map(Array.from({
      length: vx.i + 1
    }, ((xx, Ex) => [(0, vx.n)(Ex), Ex])));

    function Ax(xx, Ex, Hx, rx, vx, Bx) {
      return Yx.some(((ox, fx) => {
        var cx, Tx, px;
        let [hx, Px, Zx] = ox;
        if (0 === (Bx >> fx & 1)) return !1;
        const jx = null !== (cx = null === (Tx = Kx.h[xx(Ex + hx, Hx + Px, rx + Zx)]) || void 0 === Tx ? void 0 : Tx.name) && void 0 !== cx ? cx : "",
          Yx = Rx(jx);
        return Yx ? Yx.Th === vx && Yx.full : (null !== (px = function(xx) {
          var Ex;
          return null !== (Ex = tx.get(xx)) && void 0 !== Ex ? Ex : null
        }(jx)) && void 0 !== px ? px : 0) > 0
      }))
    }
    class bx {
      constructor() {
        this.reshapeOffsets = Yx
      }
      handles(xx) {
        return null !== ux(xx)
      }
      affects(xx) {
        var Ex, Hx;
        return Zx.has(null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.meta.rootName) && void 0 !== Ex ? Ex : "")
      }
      placedBy(xx) {
        var Ex;
        return (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootName) === vx.c ? vx.e : null
      }
      shape(xx, Ex, Hx, rx, ox, cx) {
        var Tx, px, hx;
        const Px = null !== (Tx = null === (px = Kx.h[ox]) || void 0 === px ? void 0 : px.name) && void 0 !== Tx ? Tx : "",
          Zx = cx || Px !== vx.e ? null !== (hx = (0, Bx.E)(Px)) && void 0 !== hx ? hx : "water" : function(xx, Ex, Hx, Kx) {
            return Yx.some(((rx, vx) => {
              let [ox, cx, Tx] = rx;
              const px = dx(xx(Ex + ox, Hx + cx, Kx + Tx), "cryo");
              return null !== px && "port" !== px.kind && (0, Bx.L)(fx, px, Sx[vx])
            })) ? "cryo" : "water"
          }(xx, Ex, Hx, rx),
          jx = function(xx, Ex, Hx, Kx) {
            let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              vx = 0;
            return Yx.forEach(((ox, cx) => {
              let [Tx, px, hx] = ox;
              const Px = dx(xx(Ex + Tx, Hx + px, Kx + hx), rx);
              Px && (0, Bx.L)(fx, Px, Sx[cx]) && (vx |= 1 << cx)
            })), vx
          }(xx, Ex, Hx, rx, Zx),
          Gx = cx ? function(xx) {
            var Ex;
            return !0 === (null === (Ex = Rx(xx)) || void 0 === Ex ? void 0 : Ex.full)
          }(Px) : Ax(xx, Ex, Hx, rx, Zx, jx);
        return (0, Kx.l)((0, vx.m)(Zx, jx, Gx))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);