export const id = 281;
export const ids = [281];
export const modules = {
  40852: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx
    });
    var rx = Ox(40861);
    const Kx = [0, 0, 0];
    class hx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx;
        this.pool = xx, this.origin = Hx, this.count = 0, this.free = []
      }
      take() {
        var xx;
        const Hx = null !== (xx = this.free.pop()) && void 0 !== xx ? xx : this.count++;
        return Hx >= this.pool.ji && this.pool.grow(Math.max(2 * this.pool.ji, Hx + 1)), this.hide(Hx), Hx
      }
      release(xx) {
        this.hide(xx), this.free.push(xx)
      }
      write(xx, Hx, Ox, Kx) {
        const {
          records: hx
        } = this.pool, {
          origin: cx
        } = this, Jx = xx * rx.e;
        hx[Jx] = Hx - cx[0], hx[Jx + 1] = Ox - cx[1], hx[Jx + 2] = Kx - cx[2], hx[Jx + rx.f] = 0, this.pool.markDirty(xx)
      }
      hide(xx) {
        this.pool.records[xx * rx.e + rx.f] = 1, this.pool.markDirty(xx)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class cx {
      constructor(xx, Hx, Ox) {
        this.api = xx, this.model = Hx, this.initialCapacity = Ox, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(xx) {
        let Hx = this.kinds.get(xx);
        if (void 0 === Hx) {
          const Ox = this.api.createInstancePool({
            ...this.model,
            item: xx
          }, this.initialCapacity);
          null === Ox || void 0 === Ox || Ox.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Hx = Ox && new hx(Ox, this.origin), this.kinds.set(xx, Hx)
        }
        return Hx
      }
      follow(xx) {
        const {
          origin: Hx
        } = this;
        if (Math.abs(xx[0] - Hx[0]) <= 512 && Math.abs(xx[1] - Hx[1]) <= 512 && Math.abs(xx[2] - Hx[2]) <= 512) return !1;
        Hx[0] = Math.floor(xx[0]), Hx[1] = Math.floor(xx[1]), Hx[2] = Math.floor(xx[2]);
        for (const Ox of this.kinds.values()) null === Ox || void 0 === Ox || Ox.pool.setOrigin(Hx[0], Hx[1], Hx[2]);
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
  40871: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      f: () => Jx,
      g: () => tx
    });
    const rx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Kx = [0, 1, 2, 0, 2, 3],
      hx = [4, 5];

    function cx(xx, Hx, Ox, rx, Kx) {
      for (let cx = 0; cx < 6; cx++) hx.includes(cx) === Kx && Sx(xx, Hx, Ox, rx, cx)
    }

    function Jx(xx, Hx, Ox, rx) {
      for (let Kx = 0; Kx < 6; Kx++) Sx(xx, Hx, Ox, rx, Kx)
    }

    function tx(xx, Hx, Ox, hx, cx) {
      for (let Jx = 0; Jx < 6; Jx++)
        for (const tx of [0, 1]) {
          const [Sx, Dx, ox] = [tx + 2, tx + 1, (tx + 3) % 4], ix = xx.length / 3;
          for (const [Hx, Kx] of [
              [tx, Dx],
              [Sx, Dx],
              [Sx, ox],
              [tx, ox]
            ])
            for (let tx = 0; tx < 3; tx++) {
              const Sx = rx[3 * (4 * Jx + Hx) + tx],
                Dx = rx[3 * (4 * Jx + Kx) + tx];
              xx.push((Sx + (Dx - Sx) * cx) * hx / 2 + Ox[tx])
            }
          for (const xx of Kx) Hx.push(ix + xx)
        }
    }

    function Sx(xx, Hx, Ox, hx, cx) {
      let [Jx, tx, Sx] = Ox, [Dx, ox, ix] = hx;
      const Xx = xx.length / 3;
      for (let Kx = 4 * cx; Kx < 4 * cx + 4; Kx++) xx.push(rx[3 * Kx] * Dx / 2 + Jx, rx[3 * Kx + 1] * ox / 2 + tx, rx[3 * Kx + 2] * ix / 2 + Sx);
      for (const rx of Kx) Hx.push(Xx + rx)
    }
  },
  40822: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => of
    });
    var rx = Ox(64);
    const Kx = [{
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
      hx = 10;
    let cx = !0;

    function Jx() {
      return cx
    }

    function tx(xx) {
      cx = xx
    }
    const Sx = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Dx() {
      return cx ? Kx.length : hx
    }

    function ox(xx) {
      var Hx, Ox;
      return null !== (Hx = null === (Ox = Kx[xx - 1]) || void 0 === Ox ? void 0 : Ox.reactorTier) && void 0 !== Hx ? Hx : 0
    }

    function ix(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ox(xx) > 0;
      return Ox && !cx ? "hidden" : xx <= Hx ? "open" : Ox ? Hx < 5 ? "hidden" : Hx < hx ? "teaser" : "locked" : "locked"
    }

    function Xx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: rx,
        n: Kx
      } = Nx(xx);
      return {
        key: Hx[rx],
        params: {
          [rx]: Ox ? String(Kx) : Kx
        }
      }
    }
    const Ix = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function jx(xx, Hx) {
      return ox(xx) > 0 && Hx < hx
    }

    function Nx(xx) {
      const Hx = ox(xx);
      if (Hx > 0) return {
        kind: "atomic",
        n: Hx,
        short: `A${Hx}`
      };
      const Ox = function(xx) {
        return xx >= 6 && xx <= 10 ? xx - 6 + 1 : 0
      }(xx);
      return Ox > 0 ? {
        kind: "stage",
        n: Ox,
        short: `S${Ox}`
      } : {
        kind: "tier",
        n: xx,
        short: String(xx)
      }
    }

    function Ax(xx) {
      return Kx[Math.max(1, Math.min(xx, Kx.length)) - 1]
    }

    function fx(xx, Hx) {
      return xx < Hx ? function(xx) {
        var Hx;
        return null !== (Hx = Kx[xx]) && void 0 !== Hx ? Hx : null
      }(xx) : null
    }
    const Tx = "baf2coresubmit",
      ax = "baf2corebankpause",
      Px = "baf2coredeposit",
      zx = "baf2corechargepause";

    function Wx(xx) {
      var Hx;
      return null !== (Hx = xx.baf2CoreOpen) && void 0 !== Hx ? Hx : hx
    }
    const Yx = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Fx(xx) {
      return Yx.includes(xx)
    }
    const ux = (xx, Hx) => Hx.map((Hx => [Hx, [xx]])),
      dx = Object.fromEntries([...ux("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...ux("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...ux("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...ux("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...ux("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...ux("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...ux("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...ux("Parts Bench", ["Focus Lens"]), ...ux("Machine Bench", ["Laser", "Collider"]), ...ux("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...ux("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...ux("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...ux("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...ux("Tool Bench", ["Mob Cage"]), ...ux("Tool Bench", ["Pocket Terminal"]), ...ux("Tool Bench", ["Comet Beacon"]), ...ux("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function Gx(xx) {
      var Hx;
      return null !== (Hx = dx[xx]) && void 0 !== Hx ? Hx : ["Workbench"]
    }

    function bx(xx) {
      return Gx(xx)[0]
    }
    Kx.slice(1).map(((xx, Hx) => `Core Tier ${Hx+2}`));
    var Mx = Ox(10785);
    const Qx = ["on", "hud", "off"];

    function mx(xx) {
      return "on" === xx
    }
    var sx = Ox(409);
    const nx = "Mob Farm",
      lx = {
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
      ex = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      px = {
        1: 20,
        2: 60,
        3: 120
      },
      Ex = "baf2farmvoid",
      Rx = "Caged ",
      Ux = " Spawner Block";

    function qx(xx) {
      return `lifeform:${(0,sx.se)(xx)}`
    }

    function Lx(xx) {
      if (!xx) return null;
      if (xx.startsWith(Rx)) {
        const Hx = xx.slice(6);
        return ex.includes(Hx) ? Hx : null
      }
      if (xx.endsWith(Ux)) {
        const Hx = xx.slice(0, -14);
        return void 0 !== lx[Hx] ? Hx : null
      }
      return null
    }

    function Vx(xx) {
      return !0 === xx.mobFarm
    }

    function wx(xx, Hx) {
      return px[lx[Hx]] * xx.opMs / 1e3
    }
    const Bx = new Map;
    const Zx = "baf2islands",
      gx = "baf2islandnew";

    function Cx(xx) {
      const Hx = Kx.findIndex((Hx => Hx.unlocks.includes(xx)));
      return Hx < 0 ? 1 : Hx + 1
    }

    function kx(xx) {
      return Math.floor(xx).toLocaleString("en-US")
    }
    var yx = Ox(40762);
    const vx = "baf2terminaltake",
      xH = "baf2terminalput",
      HH = ["one", "stack", "fill"];

    function OH(xx, Hx, Ox) {
      return `${vx} ${xx} ${Hx} ${Ox}`
    }

    function rH(xx, Hx, Ox) {
      return `${xH} ${xx} ${Hx} ${Ox}`
    }

    function KH(xx) {
      return `${xH} ${xx}`
    }
    const hH = [
      [`${vx} `, "take"],
      [`${xH} `, "put"]
    ];

    function cH(xx) {
      const Hx = hH.find((Hx => {
        let [Ox] = Hx;
        return xx.startsWith(Ox)
      }));
      if (!Hx) return null;
      const [Ox, rx] = Hx, [Kx, hx, ...cx] = xx.slice(Ox.length).trim().split(" "), Jx = Number(Kx);
      if (!Number.isSafeInteger(Jx) || Jx <= 0) return null;
      if ("put" === rx && void 0 === hx) return {
        kind: "putAll",
        seq: Jx
      };
      const tx = function(xx) {
        if (HH.includes(xx)) return xx;
        const Hx = Number(xx);
        return /^\d+$/.test(xx) && Number.isSafeInteger(Hx) && Hx > 0 ? Hx : null
      }(null !== hx && void 0 !== hx ? hx : "");
      return null === tx || 0 === cx.length ? null : {
        kind: rx,
        seq: Jx,
        mode: tx,
        item: cx.join(" ")
      }
    }

    function JH(xx, Hx) {
      const Ox = "number" === typeof xx ? xx : "one" === xx ? 1 : "stack" === xx ? 99 : Hx;
      return Math.min(Hx, Ox)
    }

    function tH(xx, Hx) {
      const Ox = xx => "number" === typeof xx ? xx : "one" === xx ? 1 : 99;
      return "fill" === xx || "fill" === Hx ? "fill" : Ox(xx) + Ox(Hx)
    }

    function SH(xx, Hx) {
      const Ox = cH(xx),
        rx = cH(Hx),
        Kx = Ox && rx ? function(xx, Hx) {
          return "take" === xx.kind || "take" === Hx.kind ? "take" === xx.kind && "take" === Hx.kind && xx.item === Hx.item ? {
            ...Hx,
            mode: tH(xx.mode, Hx.mode)
          } : null : "putAll" === xx.kind || "putAll" === Hx.kind ? {
            kind: "putAll",
            seq: Hx.seq
          } : xx.item === Hx.item ? {
            ...Hx,
            mode: tH(xx.mode, Hx.mode)
          } : null
        }(Ox, rx) : null;
      return Kx ? "putAll" === (hx = Kx).kind ? KH(hx.seq) : "put" === hx.kind ? rH(hx.seq, hx.mode, hx.item) : OH(hx.seq, hx.mode, hx.item) : null;
      var hx
    }
    const DH = "baf2rx";

    function oH(xx, Hx) {
      for (var Ox = arguments.length, rx = new Array(Ox > 2 ? Ox - 2 : 0), Kx = 2; Kx < Ox; Kx++) rx[Kx - 2] = arguments[Kx];
      return [DH, xx[0], xx[1], xx[2], Hx, ...rx].join(" ")
    }
    const iH = 2,
      XH = 4,
      IH = 8,
      jH = 16,
      NH = 32,
      AH = 64,
      fH = 128,
      TH = 256,
      aH = 512,
      PH = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      zH = [{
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
    const WH = "Biomass",
      YH = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function FH(xx) {
      return {
        input: WH,
        inputAmount: 1,
        output: xx,
        outputAmount: 1
      }
    }
    const uH = "baf2synth",
      dH = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      GH = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      bH = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      MH = function(xx, Hx) {
        return {
          input: xx,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: Hx,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      QH = function(xx, Hx) {
        return {
          ...MH(xx, Hx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      mH = GH.map((xx => QH(xx, "Biomass", 2))),
      sH = {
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
          recipes: [MH("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), MH("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), MH("Raw Gold", "Gold Grit", 2), MH("Messy Stone", "Sand"), MH("Gravel", "Sand"), MH("Raw Voltite", "Voltite Dust", 2), MH("Moonstone", "Moonstone Dust", 4), MH("Wheat Seeds", "Fertiliser"), MH("Raw Uranium", "Uranium Grit", 2), QH("Mossy Messy Stone", "Sand"), ...mH],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [MH("Iron Grit", "Iron Bar"), MH("Copper Grit", "Copper Bar"), MH("Gold Grit", "Gold Bar"), MH("Raw Iron", "Iron Bar"), MH("Raw Copper", "Copper Bar"), MH("Raw Gold", "Gold Bar"), MH("Sand", "Glass"), MH("Messy Stone", "Stone"), ...sx.Wc.map((xx => MH(xx, "Charcoal", 1, 4))), MH("Wheat", "Bread", 1, 2), ...GH.map(((xx, Hx) => QH(xx, bH[Hx])))],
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
          recipes: [MH("Iron Bar", "Iron Plate"), MH("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [MH("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [MH("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [MH("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), MH("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), MH("Raw Gold", "Gold Grit", 3), MH("Raw Voltite", "Voltite Dust", 3), MH("Messy Stone", "Sand", 2), MH("Gravel", "Sand", 2), MH("Moonstone", "Moonstone Dust", 6), MH("Raw Uranium", "Uranium Grit", 3), QH("Mossy Messy Stone", "Sand", 2), ...mH],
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
          table: PH
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [MH("Coal", "Diamond", 1, 24), MH("Voltite Dust", "Moonstone", 1, 12)],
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
        ...yx.j
      },
      nH = {
        Crusher: [MH("Spent Pellet", "Glow Dust"), MH("Wheat Seeds", "Biomass"), MH("Wheat", "Biomass"), MH("Dead Bush", "Biomass"), MH("Dusk Moss", "Biomass"), MH("Rotten Flesh", "Biomass"), MH("Bone", "Biomass", 2)],
        "Shatter Mill": [MH("Spent Pellet", "Glow Dust"), MH("Wheat Seeds", "Biomass"), MH("Wheat", "Biomass"), MH("Dead Bush", "Biomass"), MH("Dusk Moss", "Biomass"), MH("Rotten Flesh", "Biomass"), MH("Bone", "Biomass", 2), ...sx.Wc.map((xx => MH(xx, "Biomass")))],
        Smelter: [MH("Biomass", "Fertiliser", 2)],
        Press: [MH("Coal", "Graphite", 1, 4)]
      },
      lH = "Power Coupler",
      eH = "Advanced Coupler",
      pH = "Nova Coupler",
      EH = [{
        item: lH,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: eH,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: pH,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const RH = new Map;

    function UH(xx) {
      var Hx, Ox;
      return null !== (Hx = null !== (Ox = xx.fuelSlot) && void 0 !== Ox ? Ox : xx.couplerSlot) && void 0 !== Hx ? Hx : null
    }

    function qH(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!xx.couplable) throw new Error(`${xx.kind} takes no Power Coupler`);
      let Ox = RH.get(xx);
      Ox || (Ox = [], RH.set(xx, Ox));
      let rx = Ox[Hx];
      if (!rx) {
        var Kx;
        const {
          divisor: hx,
          powerPerS: cx
        } = EH[Hx - 1], Jx = xx.opMs / hx, tx = void 0 !== xx.fluidMade || void 0 !== xx.cryoMade ? xx.powerPerOp : cx * Jx / 1e3;
        rx = {
          ...xx,
          fuelSlot: null,
          couplerSlot: null !== (Kx = UH(xx)) && void 0 !== Kx ? Kx : void 0,
          opMs: Jx,
          powerPerOp: tx,
          coupled: !0
        }, Hx > 1 && (rx = {
          ...rx,
          couplerLevel: Hx
        }), Ox[Hx] = rx
      }
      return rx
    }
    const LH = new Map;
    const VH = new Map;

    function wH(xx, Hx) {
      if (null === Hx || (Ox = Hx, !YH.includes(Ox))) return xx;
      var Ox;
      let rx = VH.get(Hx);
      return rx || (rx = {
        ...xx,
        recipes: [FH(Hx)]
      }, VH.set(Hx, rx)), rx
    }

    function BH(xx) {
      return !0 === xx.synth
    }
    const ZH = (xx, Hx, Ox, rx) => ({
        output: xx,
        outputAmount: Hx,
        tier: Ox,
        inputs: rx.map((xx => {
          let [Hx, Ox] = xx;
          return {
            item: Hx,
            amount: Ox
          }
        }))
      }),
      gH = Object.fromEntries([ZH("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), ZH("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), ZH("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), ZH("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), ZH("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), ZH("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), ZH("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), ZH("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), ZH("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), ZH("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), ZH("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), ZH("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), ZH("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), ZH("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), ZH("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), ZH("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), ZH("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), ZH("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), ZH("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), ZH("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), ZH("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), ZH("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), ZH("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), ZH("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), ZH("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), ZH("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), ZH("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), ZH("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), ZH("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), ZH("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((xx => [xx.output, xx]))),
      CH = new Map;

    function kH(xx, Hx) {
      let Ox = sH[xx];
      if (Hx.atomic && (Ox = function(xx) {
          const Hx = nH[xx.kind];
          if (!Hx) return xx;
          let Ox = LH.get(xx.kind);
          if (!Ox) {
            const rx = new Set(Hx.map((xx => xx.input))),
              Kx = xx.recipes.filter((xx => !rx.has(xx.input)));
            Ox = {
              ...xx,
              recipes: [...Kx, ...Hx]
            }, LH.set(xx.kind, Ox)
          }
          return Ox
        }(Ox)), Ox.synth) return wH(Ox, Hx.taught);
      if (Hx.coupled && Ox.couplable) return qH(Ox, Hx.level);
      const rx = Ox.inputSlots && null !== Hx.taught ? gH[Hx.taught] : void 0;
      if (!rx) return Ox;
      const Kx = `${xx}|${rx.output}`;
      let hx = CH.get(Kx);
      return hx || (hx = {
        ...Ox,
        bench: rx
      }, CH.set(Kx, hx)), hx
    }
    const yH = ["Diamond", "Moonstone"];

    function vH(xx) {
      return new Set(xx.flatMap((xx => xx.bonus ? [xx.output, xx.bonus.item] : [xx.output])).filter((xx => !yH.includes(xx))))
    }
    const xO = Object.values(sH).flatMap((xx => xx.recipes));
    vH(xO.filter((xx => !0 !== xx.nuclear))), vH([...xO.filter((xx => !0 === xx.nuclear)), ...Object.values(nH).flat()]);

    function HO(xx) {
      return null === xx.inputSlot && void 0 === xx.inputSlots && void 0 === xx.powerMade && void 0 === xx.fluidMade && !xx.treeCutter && void 0 === xx.table
    }

    function OO(xx) {
      return !0 === xx.treeCutter
    }
    const rO = ["Voltite Cell"];

    function KO(xx) {
      var Hx, Ox;
      return null !== (Hx = null === (Ox = xx.fuels) || void 0 === Ox ? void 0 : Ox.some((xx => rO.includes(xx)))) && void 0 !== Hx && Hx
    }
    const hO = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(sx.Wc.map((xx => [xx, 8e3]))),
        ...Object.fromEntries(sx.Bd.map((xx => [xx, 2e3]))),
        "Voltite Cell": 12e4
      },
      cO = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      JO = {
        "Uranium Deposit": 4e3
      };

    function tO(xx) {
      var Hx;
      return null !== (Hx = Object.keys(cO).find((Hx => cO[Hx] === xx))) && void 0 !== Hx ? Hx : null
    }

    function SO(xx) {
      return dH.includes(xx)
    }

    function DO(xx) {
      return !0 !== xx.nuclear || Jx()
    }
    var oO = Ox(390);
    var iO = Ox(10860),
      XO = Ox(10797),
      IO = Ox(10863),
      jO = Ox(10853);
    const NO = "Reactor Controller",
      AO = "Reactor Port",
      fO = "Battery Cell",
      TO = ["fuel", "water", "waste"],
      aO = {
        fuel: AO,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      PO = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      zO = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      WO = "Reactor Frame",
      YO = "Reactor Glass",
      FO = {
        edge: [WO],
        cap: [YO, AO],
        wall: [YO, AO],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [NO]
      },
      uO = {
        edge: [fO],
        cap: [fO],
        wall: [fO],
        inside: [fO],
        ctrl: [fO]
      },
      dO = ["edge", "cap", "wall", "inside"],
      GO = ["Reactor Slag"];

    function bO(xx) {
      return GO.includes(MO(xx))
    }

    function MO(xx) {
      const Hx = xx.indexOf("|");
      return Hx < 0 ? xx : xx.slice(0, Hx)
    }

    function QO(xx) {
      return MO(xx) === NO ? "reactor" : null
    }

    function mO(xx) {
      return MO(xx) !== AO ? null : xx.endsWith("|Water") ? "water" : xx.endsWith("|Waste") ? "waste" : "fuel"
    }

    function sO(xx) {
      const Hx = mO(xx);
      return null === Hx ? null : eO(aO[TO[(TO.indexOf(Hx) + 1) % TO.length]], function(xx) {
        return xx.includes(nO)
      }(xx))
    }
    const nO = "|meta|rot1|Formed",
      lO = new Set([WO, YO, AO]);

    function eO(xx, Hx) {
      var Ox;
      const rx = MO(xx);
      if (!lO.has(rx)) return xx;
      if (rx !== AO) return Hx ? rx + nO : rx;
      const Kx = null !== (Ox = mO(xx)) && void 0 !== Ox ? Ox : "fuel";
      return Hx ? "fuel" === Kx ? rx + nO : `${rx}${nO}|${"water"===Kx?"Water":"Waste"}` : aO[Kx]
    }

    function pO(xx, Hx) {
      const Ox = rr(xx, Hx);
      if ("Air" === Ox) return !1;
      const rx = "reactor" === xx ? FO : uO;
      return dO.some((xx => rx[xx].includes(Ox))) || "reactor" === xx && GO.includes(Ox)
    }

    function EO(xx) {
      return zO[xx]
    }

    function RO(xx) {
      var Hx;
      return null !== (Hx = PO[xx]) && void 0 !== Hx ? Hx : PO[1]
    }

    function UO(xx) {
      const [Hx, , Ox] = RO(xx);
      return [Ox, 0, -Hx]
    }

    function qO(xx, Hx, Ox, rx, Kx, hx) {
      return {
        ctrl: [xx[0], xx[1], xx[2]],
        rot: PO[Hx] ? Hx : 1,
        w: Ox,
        h: rx,
        d: Kx,
        cu: hx[0],
        cv: hx[1]
      }
    }

    function LO(xx, Hx) {
      return "reactor" === xx ? [Math.floor((Hx - 1) / 2), 0] : [0, 0]
    }

    function VO(xx, Hx, Ox, rx, Kx) {
      let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx.rot;
      if (Ox === xx.w && rx === xx.h && Kx === xx.d && hx === xx.rot) return xx;
      const [cx] = LO(Hx, xx.w);
      if (xx.cu === cx && xx.cv <= 1) return qO(xx.ctrl, hx, Ox, rx, Kx, LO(Hx, Ox));
      const Jx = (xx, Hx) => Math.max(1, Math.min(Hx, xx));
      return qO(xx.ctrl, hx, Ox, rx, Kx, [Jx(xx.cu, Ox - 2), 0 === xx.cv ? 0 : Jx(xx.cv, rx - 2)])
    }
    const wO = 11,
      BO = 2 * wO + 1;
    new Uint8Array(BO * BO * BO);

    function ZO(xx) {
      return xx.w * xx.h * xx.d
    }

    function gO(xx) {
      const Hx = UO(xx.rot);
      return [xx.ctrl[0] - Hx[0] * xx.cu, xx.ctrl[1] - xx.cv, xx.ctrl[2] - Hx[2] * xx.cu]
    }

    function CO(xx) {
      return xx.cv * xx.d * xx.w + xx.cu
    }

    function kO(xx, Hx) {
      const Ox = Hx % xx.w,
        rx = Math.floor(Hx / xx.w) % xx.d;
      return [Ox, Math.floor(Hx / (xx.w * xx.d)), rx]
    }

    function yO(xx, Hx) {
      const [Ox, rx, Kx] = kO(xx, Hx), hx = gO(xx), cx = RO(xx.rot), Jx = UO(xx.rot);
      return [hx[0] + Jx[0] * Ox - cx[0] * Kx, hx[1] + rx, hx[2] + Jx[2] * Ox - cx[2] * Kx]
    }

    function vO(xx, Hx) {
      const Ox = gO(xx),
        rx = RO(xx.rot),
        Kx = UO(xx.rot),
        hx = Hx[0] - Ox[0],
        cx = Hx[2] - Ox[2],
        Jx = hx * Kx[0] + cx * Kx[2],
        tx = -(hx * rx[0] + cx * rx[2]),
        Sx = Hx[1] - Ox[1];
      return Jx < 0 || Jx >= xx.w || Sx < 0 || Sx >= xx.h || tx < 0 || tx >= xx.d ? -1 : (Sx * xx.d + tx) * xx.w + Jx
    }

    function xr(xx, Hx) {
      if (Hx === CO(xx)) return "ctrl";
      const [Ox, rx, Kx] = kO(xx, Hx), hx = 0 === rx || rx === xx.h - 1, cx = Number(0 === Ox || Ox === xx.w - 1) + Number(hx) + Number(0 === Kx || Kx === xx.d - 1);
      return cx >= 2 ? "edge" : 1 === cx ? hx ? "cap" : "wall" : "inside"
    }

    function Hr(xx, Hx) {
      const [Ox, rx, Kx] = kO(xx, Hx);
      return 0 === Ox || Ox === xx.w - 1 || 0 === rx || rx === xx.h - 1 || 0 === Kx || Kx === xx.d - 1 ? -1 : ((rx - 1) * (xx.d - 2) + (Kx - 1)) * (xx.w - 2) + (Ox - 1)
    }

    function Or(xx, Hx) {
      const Ox = xx.w - 2,
        rx = xx.d - 2,
        Kx = Hx % Ox + 1,
        hx = Math.floor(Hx / Ox) % rx + 1;
      return ((Math.floor(Hx / (Ox * rx)) + 1) * xx.d + hx) * xx.w + Kx
    }

    function rr(xx, Hx) {
      const Ox = MO(Hx);
      return "reactor" === xx && Ox === NO ? WO : Ox
    }

    function Kr(xx, Hx, Ox) {
      const rx = "ctrl" === Hx ? MO(Ox) : rr(xx, Ox);
      return ("reactor" === xx ? FO : uO)[Hx].includes(rx) ? "ok" : "Air" === rx ? "missing" : pO(xx, Ox) ? "wrong" : "blocked"
    }

    function hr(xx, Hx) {
      return "battery" === xx ? fO : "inside" === Hx ? null : function(xx, Hx) {
        if ("inside" === Hx || "ctrl" === Hx || "battery" === xx) return null;
        return "edge" === Hx ? WO : YO
      }(xx, Hx)
    }
    const cr = {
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
      Jr = "Collider",
      tr = "Laser",
      Sr = "Star Alloy",
      Dr = "Glow Dust",
      or = [Jr, "_Collider Focus"];

    function ir(xx) {
      return or.indexOf(MO(xx))
    }

    function Xr(xx) {
      return MO(xx) === tr
    }

    function Ir(xx) {
      return [
        [xx[0], xx[1], xx[2]],
        [xx[0], xx[1] + 1, xx[2]]
      ]
    }
    const jr = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Nr(xx, Hx, Ox) {
      const rx = jr[Hx];
      return [xx[0] + rx[0] * Ox, xx[1], xx[2] + rx[2] * Ox]
    }

    function Ar(xx, Hx) {
      if (Hx[1] !== xx[1]) return null;
      const Ox = Hx[0] - xx[0],
        rx = Hx[2] - xx[2];
      if (0 !== Ox === (0 !== rx)) return null;
      const Kx = Math.abs(Ox + rx);
      if (Kx > cr.LASER_D) return null;
      return {
        dir: rx < 0 ? 0 : Ox > 0 ? 1 : rx > 0 ? 2 : 3,
        Wt: Kx
      }
    }

    function fr(xx, Hx, Ox) {
      const rx = Hx => Math.abs(xx[0] - Hx[0]) <= 1 && Math.abs(xx[1] - Hx[1]) <= 1;
      return rx(Hx) || rx(Ox)
    }

    function Tr(xx, Hx) {
      return function(xx, Hx, Ox, rx) {
        return [0, 1, 2, 3].map((Kx => {
          for (let hx = 1; hx <= cr.LASER_D; hx++) {
            const cx = Nr(xx, Kx, hx);
            if (fr([cx[0], cx[2]], Hx, Ox) || !rx(cx)) return !1
          }
          return !0
        }))
      }(Ir(xx)[1], Hx.spawnXZ, Hx.coreXZ, (xx => xx[1] >= iO.o && xx[1] < iO.o + iO.q && xx[0] >= Hx.minXZ[0] && xx[0] <= Hx.maxXZ[0] && xx[2] >= Hx.minXZ[1] && xx[2] <= Hx.maxXZ[1]))
    }
    const ar = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Pr(xx) {
      return Math.max(48 + 16 * xx, Ax(xx).machineAllowance)
    }
    const zr = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Wr(xx) {
      const Hx = xx.split("|")[0];
      return zr.includes(Hx) ? "Solar Panel" : Hx === IO.b ? "Fluid Pipe" : ir(Hx) >= 0 ? "Collider" : (Ox = Hx, ar.includes(Ox) ? Hx : null);
      var Ox
    }
    const Yr = "buildAFactory2Game:solarPanelDescription";
    const Fr = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function ur(xx, Hx) {
      var Ox;
      return null !== (Ox = Fr.find((Ox => {
        var rx;
        return (null !== (rx = xx.level(Ox)) && void 0 !== rx ? rx : 0) >= Hx
      }))) && void 0 !== Ox ? Ox : null
    }
    const dr = "buildAFactory2Game:";
    let Gr = null;
    const br = {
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
      Mr = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      Qr = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      mr = {
        "Loot Chest": `${dr}lookRuinChestName`
      };

    function sr(xx, Hx) {
      var Ox, rx, Kx;
      let hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hx;
      if ("Solar Panel" === Wr(Hx)) return {
        name: (0, sx.we)(xx.displayName("Solar Panel")),
        detail: Yr,
        detailItem: null
      };
      const cx = Hx.endsWith(" Ore"),
        tx = (Gr ??= new Set([...Object.keys((0, XO.g)()), ...Object.keys((0, IO.o)())].map((xx => xx.split("|")[0]))), Gr).has(Hx),
        Sx = cx || tx ? null : function(xx) {
          var Hx;
          return xx.endsWith(" Log") && !xx.startsWith("Barkless ") ? "lookLog" : xx.endsWith(" Sapling") ? "lookSapling" : xx.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Hx = br[xx]) && void 0 !== Hx ? Hx : null
        }(Hx);
      if (!xx.isBlock(Hx) || !cx && !tx && null === Sx) return null;
      const Dx = null !== (Ox = mr[Hx]) && void 0 !== Ox ? Ox : (0, sx.$b)(Hx, null !== (rx = xx.displayName(hx)) && void 0 !== rx ? rx : xx.displayName(Hx));
      if (null !== Sx) return {
        name: Dx,
        detail: `${dr}${Sx}`,
        detailItem: null
      };
      const ox = null !== (Kx = Mr[Hx]) && void 0 !== Kx ? Kx : Jx() ? Qr[Hx] : void 0;
      if (tx && void 0 !== ox) return {
        name: Dx,
        detail: `${dr}${ox}`,
        detailItem: null
      };
      const ix = cO[Hx];
      if (void 0 !== ix) return {
        name: Dx,
        detail: `${dr}lookDeposit`,
        detailItem: (0, sx.$b)(ix, xx.displayName(ix))
      };
      const Xx = xx.harvestLevel(Hx);
      if (cx && "rock" === xx.harvestType(Hx) && 0 !== Xx) {
        const Hx = ur(xx, null !== Xx && void 0 !== Xx ? Xx : 0);
        if (Hx === Fr[0]) return {
          name: Dx,
          detail: `${dr}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== Hx) return {
          name: Dx,
          detail: `${dr}lookPickaxe`,
          detailItem: (0, sx.$b)(Hx, xx.displayName(Hx))
        }
      }
      return {
        name: Dx,
        detail: (0, sx.we)(xx.description(Hx)),
        detailItem: null
      }
    }

    function nr(xx) {
      return xx < iO.o - 24
    }
    const lr = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const er = "Wrench",
      pr = "Nova Wrench";

    function Er(xx) {
      return xx === er || xx === pr
    }
    const Rr = [...iO.M, "Belt Lift", "Belt Drop"];
    const Ur = ["Belt Lift", "Belt Drop"],
      qr = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function Lr(xx) {
      return xx.split("|")[0]
    }

    function Vr(xx) {
      const Hx = /\|rot(\d)/.exec(xx);
      return Hx ? Number(Hx[1]) : 1
    }

    function wr(xx) {
      return xx % 4 + 1
    }

    function Br(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === Hx && "" === Ox ? xx : `${xx}|meta|rot${Hx}${Ox}`
    }

    function Zr(xx) {
      return Lr(xx) === iO.B ? (0, iO.S)(xx) ? "gateRight" : "gateLeft" : (0, iO.Z)(xx)
    }

    function gr(xx) {
      const Hx = Lr(xx),
        Ox = Vr(xx);
      if (iO.M.includes(Hx)) return (0, iO.O)(Hx, wr(Ox), null);
      if (Hx === iO.h) return (0, iO.bb)(wr(Ox), (0, iO.W)(xx));
      if (Hx === iO.C) {
        const rx = qr[(0, iO.Z)(xx)];
        return null === rx ? Br(Hx, wr(Ox)) : Br(Hx, Ox, iO.E[rx])
      }
      return Hx === iO.B ? (0, iO.S)(xx) ? Br(Hx, wr(Ox)) : Br(Hx, Ox, iO.k) : jO.d.includes(Hx) && !Ur.includes(Hx) || SO(Hx) ? Br(Hx, wr(Ox)) : null
    }

    function Cr(xx) {
      return jO.d.includes(xx) || SO(xx) || null !== Wr(xx)
    }

    function kr(xx) {
      return "Solar Panel" === Wr(xx)
    }
    const yr = "buildAFactory2Game:",
      vr = {
        leftFront: `${yr}lookSplitDetail_leftFront`,
        frontRight: `${yr}lookSplitDetail_frontRight`,
        gateRight: `${yr}lookGateDetail_gateRight`
      };

    function xK(xx, Hx) {
      var Ox;
      let rx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Kx = Zr(xx),
        hx = null === Kx ? null : `${yr}${Kx.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${Kx}`,
        cx = null === Kx ? null : null !== (Ox = vr[Kx]) && void 0 !== Ox ? Ox : null;
      if (Er(Hx) && rx) {
        const Ox = Lr(xx);
        return Hx === pr && Jx() && function(xx) {
          return Rr.includes(Lr(xx))
        }(xx) ? {
          mode: hx,
          detail: cx,
          next: `${yr}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: hx,
          detail: cx,
          next: Cr(Ox) && !kr(Ox) ? `${yr}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const tx = Er(Hx) ? gr(xx) : null;
      if (null === tx) return {
        mode: hx,
        detail: cx,
        next: null,
        nextState: null
      };
      const Sx = Zr(tx);
      return null === Sx || Vr(tx) !== Vr(xx) ? {
        mode: hx,
        detail: cx,
        next: `${yr}lookWrenchTurn`,
        nextState: null
      } : {
        mode: hx,
        detail: cx,
        next: `${yr}lookWrenchNext`,
        nextState: `${yr}lookWrenchState_${Sx}`
      }
    }
    const HK = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const OK = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function rK(xx) {
      return [0, 1, 2, 3].map((Hx => 0 !== (xx & 1 << Hx)))
    }

    function KK(xx) {
      const Hx = [];
      for (let Ox = 8; Ox + 2 < xx.length; Ox += 3) Hx.push([xx[Ox], xx[Ox + 1], xx[Ox + 2]]);
      return {
        focus: [xx[0], xx[1], xx[2]],
        lasers: rK(xx[3]),
        open: rK(xx[4]),
        live: rK(xx[5]),
        on: 1 === xx[6],
        state: OK[xx[7]],
        blockers: Hx
      }
    }
    const hK = "Arc Caster",
      cK = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      JK = (Object.values(cK), "Jet Chestplate"),
      tK = "Nova Jet Chestplate",
      SK = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      DK = Object.values(SK);

    function oK(xx, Hx, Ox) {
      return Math.min(function(xx) {
        return Jx() && ox(xx) >= 5 ? 20 : 10
      }(Ox), Math.floor(function(xx, Hx) {
        return Math.max(0, xx) + (Jx() ? Math.max(0, Hx) : 0)
      }(xx, Hx) / 5))
    }

    function iK(xx, Hx, Ox) {
      const rx = oK(Hx, Ox, xx),
        Kx = ox(xx),
        hx = (Kx >= 3 ? 55 : Kx >= 1 ? 50 : xx >= 8 ? 45 : 30) + rx,
        cx = Math.max(100 + rx, 2 * hx);
      return {
        arcDamage: hx,
        arcPierce: xx >= 7 ? 2 : 1,
        arcChain: xx >= 10,
        barrierMax: (Kx >= 4 ? 100 : Kx >= 2 ? 90 : xx >= 9 ? 80 : xx >= 6 ? 60 : 40) + 5 * rx,
        barrierRegenPerS: Kx >= 5 ? 20 : xx >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * rx,
        novaShieldRegenPerS: 32,
        bladeDamage: cx,
        bladePunch: Math.round(.5 * cx),
        forgeRank: rx
      }
    }
    const XK = {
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
    var IK = Ox(39178),
      jK = Ox(3667),
      NK = Ox(3663),
      AK = Ox(17),
      fK = Ox(1975),
      TK = Ox(1271),
      aK = Ox.n(TK);

    function PK(xx) {
      return !0 === xx.field
    }
    const zK = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function WK(xx) {
      return zK.has(xx) ? `buildAFactory2Game:itemPlural_${(0,sx.se)(xx)}` : null
    }
    var YK = Ox(1360),
      FK = Ox(1641),
      uK = Ox(2302),
      dK = Ox(2290),
      GK = Ox(1707),
      bK = Ox(39173),
      MK = Ox(21),
      QK = Ox(39166);
    const mK = "baf2QuestView",
      sK = "baf2PlayerY",
      nK = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class lK {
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
      set(xx, Hx) {
        var Ox, rx, Kx, hx, cx, Jx, tx, Sx;
        const Dx = JSON.stringify(xx.baf2QuestName) === JSON.stringify(this.view.name),
          ox = new Set(this.view.rows.filter((xx => xx.done)).map((xx => xx.id))),
          ix = new Set(this.view.rows.filter((xx => xx.justFinished)).map((xx => xx.id))),
          Xx = xx.baf2QuestSide,
          Ix = null !== Xx && !0 === xx.baf2QuestSideFocus;
        let jx = !1,
          Nx = 0;
        const Ax = xx.baf2QuestSteps.map((xx => {
            const Hx = VK(xx, nK.has(xx[0]) ? xx[0] : "" + Nx++),
              Ox = Dx && Hx.done && !ox.has(Hx.id);
            return Hx.justFinished = Ox || Dx && Hx.done && ix.has(Hx.id), jx ||= Ox, Hx
          })),
          fx = LK(Ax);
        fx >= 0 && !Ix && (Ax[fx].current = !0);
        const Tx = !Dx && null !== xx.baf2QuestName,
          ax = JSON.stringify(Xx && [Xx[0], Xx[1]]),
          Px = ax === JSON.stringify(null !== (Ox = null === (rx = this.view.side) || void 0 === rx ? void 0 : rx.name) && void 0 !== Ox ? Ox : null),
          zx = null !== Xx && !this.sidesSeen.has(ax);
        zx && this.sidesSeen.add(ax), this.serverTutorial = null !== (Kx = xx.baf2QuestTutorial) && void 0 !== Kx ? Kx : "on", (null !== (hx = xx.baf2QuestTutorialSeq) && void 0 !== hx ? hx : 0) >= this.pickSeq && this.endPick();
        const Wx = !Dx || !Px || xx.baf2QuestTier !== this.view.tier;
        this.view = {
          name: xx.baf2QuestName,
          rows: Ax,
          reward: xx.baf2QuestReward,
          goal: xx.baf2QuestGoal,
          pulse: this.view.pulse + (jx || Tx ? 1 : 0),
          itemNames: Hx,
          side: Xx && {
            name: [Xx[0], Xx[1]],
            row: {
              ...VK(Xx[2], "side"),
              current: Ix
            },
            goal: null !== (cx = Xx[3]) && void 0 !== cx ? cx : null
          },
          sideCameUpAt: zx ? Date.now() : this.view.sideCameUpAt,
          tier: xx.baf2QuestTier,
          core: xx.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Jx = xx.baf2QuestAlso) && void 0 !== Jx ? Jx : [],
          depth: null !== (tx = xx.baf2QuestDepth) && void 0 !== tx ? tx : null,
          tutorial: null !== (Sx = this.pickedTutorial) && void 0 !== Sx ? Sx : this.serverTutorial,
          tutorialKnown: !0
        }, this.ao(), jx && this.scheduleClear(), Wx && this.requestBook()
      }
      setTutorial(xx) {
        return this.endPick(), this.pickedTutorial = xx, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.ao()
        }), 1e4), this.view = {
          ...this.view,
          tutorial: xx
        }, this.ao(), this.pickSeq
      }
      onPlayerY(xx) {
        const Hx = Math.floor(xx);
        Hx !== this.playerY && (this.playerY = Hx, this.view.depth && MK.j.ao(sK, Hx))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(xx) {
        this.view = {
          ...this.view,
          chapters: xx.baf2BookChapters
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
            rows: this.view.rows.map((xx => xx.justFinished ? {
              ...xx,
              justFinished: !1
            } : xx))
          }, this.ao()
        }), 2400)
      }
      ao() {
        MK.j.ao(mK, this.view, !0)
      }
    }

    function eK(xx, Hx) {
      return xx.sideCameUpAt > 0 && Hx - xx.sideCameUpAt < 2400
    }

    function pK(xx) {
      return (null === xx.name || EK(xx)) && null === xx.side && null !== xx.chapters
    }

    function EK(xx) {
      var Hx;
      return "quest_forgeOngoing" === (null === (Hx = xx.name) || void 0 === Hx ? void 0 : Hx[0])
    }

    function RK(xx) {
      return xx.filter((xx => !nK.has(xx.key)))
    }

    function UK(xx) {
      return xx.key.startsWith("stepCraft")
    }

    function qK(xx, Hx) {
      const Ox = new Set,
        rx = xx.side ? [...xx.rows, xx.side.row] : xx.rows;
      for (const hx of rx)
        if (!hx.done) {
          !hx.item || Hx && !UK(hx) || Ox.add(hx.item);
          for (const [xx, Hx, rx] of null !== (Kx = hx.chips) && void 0 !== Kx ? Kx : []) {
            var Kx;
            Hx < rx && Ox.add(xx)
          }
        } return Ox
    }

    function LK(xx) {
      const Hx = xx.findIndex((xx => !xx.done && !xx.away));
      return Hx >= 0 ? Hx : xx.findIndex((xx => !xx.done))
    }

    function VK(xx, Hx) {
      let [Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox] = xx;
      return {
        id: Hx,
        key: Ox,
        params: rx,
        item: Kx,
        amount: hx,
        total: cx,
        done: Jx,
        chips: null !== tx && void 0 !== tx ? tx : null,
        current: !1,
        away: !0 === Sx,
        madeFor: null !== Dx && void 0 !== Dx ? Dx : [],
        also: null !== ox && void 0 !== ox ? ox : [],
        justFinished: !1
      }
    }
    const wK = "baf2QuestItems",
      BK = new Set;
    let ZK = new Set,
      gK = null;

    function CK(xx) {
      const Hx = mx(xx.tutorial),
        Ox = Hx ? qK(xx, !0) : BK;
      "inventory" === AK.b.get("openInGameMenuName") ? (gK = null, (0, QK.t)(Ox)) : gK = Ox;
      const rx = Hx ? qK(xx, !1) : BK;
      (0, bK.d)(rx, ZK) || (ZK = rx, MK.j.ao(wK, ZK))
    }

    function kK() {
      return (0, GK.d)(wK, (() => ZK))
    }
    var yK = Ox(40827);
    const vK = [{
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

    function xh(xx, Hx) {
      return [`Deposit Seed (${xx})`, {
        item: cO[`${xx} Deposit`],
        amount: Hx
      }]
    }
    const Hh = Object.fromEntries([xh("Coal", 8), xh("Iron", 8), xh("Copper", 8), xh("Gold", 6), xh("Voltite", 4), xh("Uranium", 4)]),
      Oh = "Relay Coil",
      rh = new Map;

    function Kh(xx) {
      let Hx = rh.get(xx);
      if (!Hx) {
        const Ox = Math.max(1, xx);
        Hx = vK.filter((xx => {
          var Hx;
          return Ox >= xx.fromTier && Ox <= (null !== (Hx = xx.untilTier) && void 0 !== Hx ? Hx : 1 / 0)
        })).map((xx => xx.later && Ox >= xx.later.tier ? {
          ...xx,
          weight: xx.later.weight
        } : xx)), rh.set(xx, Hx)
      }
      return Hx
    }

    function hh(xx) {
      return Kh(xx).some((xx => {
        let {
          item: Hx
        } = xx;
        return Hx === Oh
      }))
    }

    function ch(xx) {
      return xx.startsWith("Deposit Seed (")
    }

    function Jh(xx, Hx) {
      const Ox = Kh(xx);
      return Hx ? Ox.filter((xx => Hx(xx.item))) : Ox
    }

    function th(xx) {
      return xx.reduce(((xx, Hx) => xx + Hx.weight), 0)
    }

    function Sh(xx, Hx) {
      const Ox = Jh(xx, Hx),
        rx = th(Ox);
      return Ox.map((xx => ({
        find: xx,
        chance: xx.weight / rx
      })))
    }
    const Dh = 6e4,
      oh = new Intl.NumberFormat("en-US");

    function ih(xx, Hx) {
      const Ox = xx >= 10 ? Math.round(xx) : Math.round(10 * xx) / 10;
      return 0 === Ox ? "0" : `${Hx}${oh.format(Ox)}`
    }

    function Xh(xx) {
      return xx < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? oh.format(xx) : xx < 1e6 ? `${xx<1e5?Math.floor(xx/100)/10:Math.floor(xx/1e3)}k` : Math.floor(xx / 1e5) / 10 + "M"
    }

    function Ih(xx) {
      return xx < 0 ? "\u2212" + -xx : String(xx)
    }

    function jh(xx, Hx) {
      const Ox = Math.max(1, Math.round(Hx));
      if (Ox < 60) return xx("buildAFactory2Game:durationSeconds", {
        seconds: String(Ox)
      });
      const rx = Math.round(Ox / 60);
      if (rx < 60) return xx("buildAFactory2Game:durationMinutes", {
        minutes: String(rx)
      });
      const Kx = String(Math.floor(rx / 60));
      return rx % 60 === 0 ? xx("buildAFactory2Game:durationWholeHours", {
        hours: Kx
      }) : xx("buildAFactory2Game:durationHours", {
        hours: Kx,
        minutes: String(rx % 60)
      })
    }
    var Nh = Ox(40834),
      Ah = Ox(1484);

    function fh(xx, Hx) {
      return null !== xx && xx > Hx + 1
    }

    function Th(xx) {
      const Hx = 100 * xx;
      return String(Hx <= 0 || Hx >= 1 ? Math.round(Hx) : Math.max(.1, Math.round(10 * Hx) / 10))
    }

    function ah(xx) {
      let {
        item: Hx,
        amount: Ox
      } = xx;
      return (0, Ah.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, Ah.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, Ah.jsx)(uK.b, {
            itemName: Hx,
            amount: 0
          })
        }), Ox > 1 && (0, Ah.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", Ox]
        })]
      })
    }

    function Ph(xx) {
      let {
        label: Hx,
        names: Ox
      } = xx;
      const [Kx, hx] = (0, rx.useState)(!1), cx = Ox.join(" / ");
      return (0, Ah.jsxs)(Ah.Fragment, {
        children: [(0, Ah.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: cx,
          "aria-expanded": Kx,
          onClick: () => {
            hx(!Kx)
          },
          children: Hx
        }), Kx && (0, Ah.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: cx
        })]
      })
    }

    function zh(xx) {
      let {
        tier: Hx
      } = xx;
      const {
        t: Ox
      } = (0, YK.D)(), {
        key: rx,
        params: Kx
      } = Xx(Hx, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), hx = Ox(`buildAFactory2Game:${rx}`, Kx);
      return (0, Ah.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, Ah.jsx)(FK.e, {
          name: "lock"
        }), hx]
      })
    }
    const Wh = (0, rx.createContext)(null);

    function Yh() {
      const {
        t: xx
      } = (0, YK.D)(), Hx = (0, rx.useContext)(Wh);
      return (0, rx.useEffect)((() => null === Hx || void 0 === Hx ? void 0 : Hx()), [Hx]), (0, Ah.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: xx("buildAFactory2Game:recipeForQuest"),
        "aria-label": xx("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Fh(xx) {
      let {
        title: Hx,
        count: Ox,
        children: Kx,
        startOpen: hx = !0
      } = xx;
      const {
        t: cx
      } = (0, YK.D)(), [Jx, tx] = (0, rx.useState)((() => hx && !(0, Nh.b)())), [Sx, Dx] = (0, rx.useState)(0), ox = (0, rx.useCallback)((() => (Dx((xx => xx + 1)), () => {
        Dx((xx => xx - 1))
      })), []);
      return (0, Ah.jsxs)("div", {
        className: aK()("Baf2Recipes", {
          Open: Jx
        }),
        children: [(0, Ah.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            tx(!Jx)
          },
          "aria-expanded": Jx,
          children: [cx("buildAFactory2Game:recipesToggle", {
            title: Hx,
            count: String(Ox)
          }), (0, Ah.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Jx ? "\u25be" : "\u25b8"
          })]
        }), Jx && (0, Ah.jsxs)(Wh.Provider, {
          value: ox,
          children: [(0, Ah.jsx)("ul", {
            className: "Baf2RecipeList",
            children: Kx
          }), Sx > 0 && (0, Ah.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, Ah.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), cx("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const uh = "buildAFactory2Game:",
      dh = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const Gh = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      bh = {
        "Uranium Grit": hx,
        "Raw Uranium": hx
      };

    function Mh(xx) {
      var Hx;
      return null !== (Hx = bh[xx]) && void 0 !== Hx ? Hx : Math.max(Cx(xx), Gh[xx] ? Cx(Gh[xx]) : 1, function(xx) {
        const Hx = Kx.findIndex((Hx => Hx.cost.some((Hx => Hx.item === xx))));
        return Hx > hx ? Hx : 1
      }(xx))
    }

    function Qh(xx, Hx) {
      return mh(Hx) ? Mh(Hx) : function(xx) {
        if (dh.has(xx)) return 1;
        const Hx = Kx.findIndex((Hx => Hx.newDeposits.some((Hx => {
          let {
            block: Ox
          } = Hx;
          return Ox === xx
        }))));
        return Hx < 0 ? 1 : Hx + 1
      }(xx)
    }

    function mh(xx) {
      return xx in bh || ox(Mh(xx)) > 0
    }

    function sh(xx, Hx) {
      return kH(xx, {
        coupled: !1,
        taught: null,
        atomic: Jx() && Hx >= 11
      }).recipes
    }

    function nh(xx, Hx) {
      const Ox = ix(xx, Hx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ox(xx) > 0);
      return "open" === Ox || "locked" === Ox
    }

    function lh(xx, Hx) {
      return xx.map(((xx, Ox) => ({
        value: xx,
        idx: Ox,
        tier: Hx(xx)
      }))).sort(((xx, Hx) => xx.tier - Hx.tier || xx.idx - Hx.idx)).map((xx => {
        let {
          value: Hx
        } = xx;
        return Hx
      }))
    }

    function eh(xx, Hx, Ox) {
      const rx = ix(xx, Hx);
      if ("hidden" === rx || "open" === rx) return null;
      if ("teaser" === rx) return {
        tag: {
          translationKey: `${uh}${Ox?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${uh}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const Kx = Xx(xx, {
          tier: Ox ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        hx = Xx(xx, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${uh}${Kx.key}`,
          params: Kx.params
        },
        reason: {
          translationKey: `${uh}${hx.key}`,
          params: hx.params
        }
      }
    }

    function ph(xx) {
      return !ch(xx)
    }

    function Eh(xx) {
      let {
        seconds: Hx
      } = xx;
      const {
        t: Ox
      } = (0, YK.D)();
      return (0, Ah.jsx)(Fh, {
        title: Ox("buildAFactory2Game:recipesCuts", {
          seconds: Hx
        }),
        count: 1,
        children: (0, Ah.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Ah.jsx)(ah, {
            item: "Maple Sapling",
            amount: 1
          }), (0, Ah.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Ah.jsx)(ah, {
            item: "Maple Log",
            amount: 1
          }), (0, Ah.jsx)("span", {
            className: "Baf2RecipeName",
            children: Ox("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function Rh(xx) {
      let {
        fertilised: Hx
      } = xx;
      const {
        t: Ox
      } = (0, YK.D)();
      return (0, Ah.jsxs)(Fh, {
        title: Ox("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, Ah.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Ah.jsx)(ah, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Ah.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Ah.jsx)(ah, {
            item: "Wheat",
            amount: 1
          }), (0, Ah.jsx)(ah, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Ah.jsx)("span", {
            className: "Baf2RecipeName",
            children: Ox("buildAFactory2Game:recipeField")
          })]
        }), (0, Ah.jsxs)("li", {
          className: aK()("Baf2Recipe", {
            InUse: Hx
          }),
          children: [(0, Ah.jsx)(ah, {
            item: "Fertiliser",
            amount: 1
          }), (0, Ah.jsx)("span", {
            className: "Baf2RecipeName",
            children: Ox("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function Uh(xx) {
      let {
        tier: Hx,
        seconds: Ox
      } = xx;
      const {
        t: rx
      } = (0, YK.D)(), Kx = function(xx) {
        return xx >= 5 ? zH : PH
      }(Hx);
      return (0, Ah.jsx)(Fh, {
        title: rx("buildAFactory2Game:recipesBringsUp", {
          seconds: Ox
        }),
        count: Kx.length,
        children: Kx.map((xx => {
          let {
            item: Hx,
            chance: Ox
          } = xx;
          return (0, Ah.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Ah.jsx)(ah, {
              item: Hx,
              amount: 1
            }), (0, Ah.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, yK.e)(rx, Hx)
            }), (0, Ah.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: rx("buildAFactory2Game:recipeChance", {
                percent: Th(Ox)
              })
            })]
          }, Hx)
        }))
      })
    }

    function qh(xx) {
      let {
        tier: Hx,
        seconds: Ox,
        noSeeds: rx
      } = xx;
      const {
        t: Kx
      } = (0, YK.D)(), hx = kK(), cx = Sh(Hx, rx ? ph : void 0), Jx = rx && Sh(Hx).length > cx.length, tx = hh(Hx);
      return (0, Ah.jsxs)(Fh, {
        title: Kx("buildAFactory2Game:recipesRecycles", {
          seconds: Ox
        }),
        count: cx.length,
        children: [cx.map((xx => {
          let {
            find: Hx,
            chance: Ox
          } = xx;
          return (0, Ah.jsxs)("li", {
            className: "Baf2Recipe",
            children: [hx.has(Hx.item) && (0, Ah.jsx)(Yh, {}), (0, Ah.jsx)(ah, {
              item: Hx.item,
              amount: Hx.amount
            }), (0, Ah.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, yK.e)(Kx, Hx.item)
            }), (0, Ah.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Kx("buildAFactory2Game:recipeChance", {
                percent: Th(Ox)
              })
            })]
          }, Hx.item)
        })), Jx && (0, Ah.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ah.jsx)("span", {
            className: "Baf2RecipeName",
            children: Kx("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), tx && (0, Ah.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ah.jsx)("span", {
            className: "Baf2RecipeName",
            children: Kx("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function Lh(xx) {
      let {
        tier: Hx,
        seconds: Ox
      } = xx;
      const {
        t: rx
      } = (0, YK.D)(), Kx = Object.entries(Hh).filter((xx => {
        let [, {
          item: Ox
        }] = xx;
        return nh(Mh(Ox), Hx, mh(Ox))
      }));
      return (0, Ah.jsx)(Fh, {
        title: rx("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: Ox
        }),
        count: Kx.length,
        children: Kx.map((xx => {
          let [Hx, {
            item: Ox,
            amount: Kx
          }] = xx;
          return (0, Ah.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Ah.jsx)(ah, {
              item: Hx,
              amount: 1
            }), (0, Ah.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Ah.jsx)(ah, {
              item: Ox,
              amount: Kx
            }), (0, Ah.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, yK.e)(rx, Ox)
            })]
          }, Hx)
        }))
      })
    }

    function Vh(xx) {
      let {
        tier: Hx,
        seconds: Ox
      } = xx;
      const {
        t: rx
      } = (0, YK.D)(), Kx = kK(), hx = lh(Object.entries(cO).filter((xx => {
        let [Ox, rx] = xx;
        return nh(Qh(Ox, rx), Hx, mh(rx))
      })), (xx => {
        let [Hx, Ox] = xx;
        return Qh(Hx, Ox)
      }));
      return (0, Ah.jsx)(Fh, {
        title: rx("buildAFactory2Game:recipesDigs", {
          seconds: Ox
        }),
        count: hx.length,
        children: hx.map((xx => {
          let [Ox, hx] = xx;
          const cx = Qh(Ox, hx),
            Jx = cx > Hx ? cx : null,
            tx = JO[Ox],
            Sx = null === Jx && Kx.has(hx);
          return (0, Ah.jsxs)("li", {
            className: aK()("Baf2Recipe", {
              Locked: null !== Jx,
              Far: fh(Jx, Hx)
            }),
            children: [Sx && (0, Ah.jsx)(Yh, {}), (0, Ah.jsx)(ah, {
              item: Ox,
              amount: 1
            }), (0, Ah.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Ah.jsx)(ah, {
              item: hx,
              amount: 1
            }), (0, Ah.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, yK.e)(rx, hx)
            }), void 0 !== tx && (0, Ah.jsx)("span", {
              className: "Baf2RecipeMore",
              children: rx("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / tx)
              })
            }), null !== Jx && (0, Ah.jsx)(zh, {
              tier: Jx
            })]
          }, Ox)
        }))
      })
    }

    function wh(xx) {
      var Hx;
      let {
        def: Ox,
        seconds: rx
      } = xx;
      const {
        t: Kx
      } = (0, YK.D)();
      return (0, Ah.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Ah.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (Hx = Ox.fuels) && void 0 !== Hx ? Hx : []).map((xx => (0, Ah.jsx)(ah, {
            item: xx,
            amount: 1
          }, xx))), (0, Ah.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Ah.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Ah.jsx)(FK.e, {
              name: "bolt"
            }), Kx("buildAFactory2Game:recipePower", {
              power: kx(Ox.powerMade),
              seconds: rx
            })]
          })]
        })
      })
    }

    function Bh(xx) {
      let {
        def: Hx
      } = xx;
      const {
        t: Ox
      } = (0, YK.D)();
      return (0, Ah.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Ah.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ah.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Ah.jsx)(FK.e, {
              name: "bolt"
            }), Ox("buildAFactory2Game:recipeMixer", {
              cryo: ih((0, yx.I)(Hx, Hx.cryoMade), "")
            })]
          })
        })
      })
    }

    function Zh(xx) {
      let {
        def: Hx
      } = xx;
      const {
        t: Ox
      } = (0, YK.D)();
      return (0, Ah.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Ah.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ah.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Ah.jsx)(FK.e, {
              name: "bolt"
            }), Ox("buildAFactory2Game:recipeCondenser", {
              power: ih((0, yx.I)(Hx, Hx.powerPerOp), ""),
              water: ih((0, yx.I)(Hx, Hx.fluidMade), "")
            })]
          })
        })
      })
    }

    function gh(xx) {
      let {
        kind: Hx,
        def: Ox,
        input: rx,
        tier: Kx,
        noSeeds: hx = !1
      } = xx;
      const cx = String(Ox.opMs / 1e3);
      return OO(Ox) ? (0, Ah.jsx)(Eh, {
        seconds: cx
      }) : Ox.field ? (0, Ah.jsx)(Rh, {
        fertilised: null !== rx
      }) : Ox.table ? (0, Ah.jsx)(Uh, {
        tier: Kx,
        seconds: cx
      }) : Ox.recycles ? (0, Ah.jsxs)(Ah.Fragment, {
        children: [(0, Ah.jsx)(qh, {
          tier: Kx,
          seconds: cx,
          noSeeds: hx
        }), (0, Ah.jsx)(Lh, {
          tier: Kx,
          seconds: cx
        })]
      }) : HO(Ox) ? (0, Ah.jsx)(Vh, {
        tier: Kx,
        seconds: cx
      }) : void 0 !== Ox.fluidMade ? (0, Ah.jsx)(Zh, {
        def: Ox
      }) : void 0 !== Ox.cryoMade ? (0, Ah.jsx)(Bh, {
        def: Ox
      }) : void 0 !== Ox.powerMade ? (0, Ah.jsx)(wh, {
        def: Ox,
        seconds: cx
      }) : (0, Ah.jsx)(Ch, {
        kind: Hx,
        input: rx,
        tier: Kx,
        seconds: cx
      })
    }

    function Ch(xx) {
      let {
        kind: Hx,
        input: Ox,
        tier: rx,
        seconds: Kx
      } = xx;
      const {
        t: hx
      } = (0, YK.D)(), cx = kK(), Jx = lh(function(xx) {
        const Hx = new Map;
        for (const Kx of xx) {
          var Ox, rx;
          const xx = [Kx.output, Kx.outputAmount, Kx.inputAmount, null === (Ox = Kx.bonus) || void 0 === Ox ? void 0 : Ox.item, null === (rx = Kx.bonus) || void 0 === rx ? void 0 : rx.chance].join("|"),
            hx = Hx.get(xx);
          hx ? hx.inputs.push(Kx.input) : Hx.set(xx, {
            inputs: [Kx.input],
            inputAmount: Kx.inputAmount,
            output: Kx.output,
            outputAmount: Kx.outputAmount,
            bonus: Kx.bonus
          })
        }
        return [...Hx.values()]
      }(sh(Hx, rx).filter(DO)), (xx => Mh(xx.output))).filter((xx => nh(Mh(xx.output), rx, mh(xx.output))));
      return (0, Ah.jsx)(Fh, {
        title: hx("buildAFactory2Game:recipesEach", {
          seconds: Kx
        }),
        count: Jx.length,
        children: Jx.map((xx => {
          const Hx = null !== Ox && xx.inputs.includes(Ox),
            Kx = xx.inputs.length > 3 ? [Hx ? Ox : xx.inputs[0]] : xx.inputs,
            Jx = Mh(xx.output) > rx ? Mh(xx.output) : null,
            tx = null === Jx && cx.has(xx.output);
          return (0, Ah.jsxs)("li", {
            className: aK()("Baf2Recipe", {
              InUse: Hx,
              Locked: null !== Jx,
              Far: fh(Jx, rx)
            }),
            children: [tx && (0, Ah.jsx)(Yh, {}), Kx.map(((Hx, Ox) => (0, Ah.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [Ox > 0 && (0, Ah.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, Ah.jsx)(ah, {
                item: Hx,
                amount: xx.inputAmount
              })]
            }, Hx))), Kx.length < xx.inputs.length && (0, Ah.jsx)(Ph, {
              label: hx("buildAFactory2Game:recipeMore", {
                count: String(xx.inputs.length - Kx.length)
              }),
              names: xx.inputs.filter((xx => !Kx.includes(xx))).map((xx => (0, yK.e)(hx, xx)))
            }), (0, Ah.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Ah.jsx)(ah, {
              item: xx.output,
              amount: xx.outputAmount
            }), (0, Ah.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, yK.e)(hx, xx.output)
            }), xx.bonus && (0, Ah.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [hx("buildAFactory2Game:recipeBonus", {
                percent: Th(xx.bonus.chance)
              }), (0, Ah.jsx)(ah, {
                item: xx.bonus.item,
                amount: 1
              })]
            }), null !== Jx && (0, Ah.jsx)(zh, {
              tier: Jx
            })]
          }, `${xx.output}|${xx.inputs[0]}`)
        }))
      })
    }

    function kh(xx) {
      let {
        taught: Hx,
        tier: Ox
      } = xx;
      const {
        t: rx
      } = (0, YK.D)(), Kx = kK(), hx = lh(Object.values(gH), (xx => xx.tier)).filter((xx => nh(xx.tier, Ox)));
      return (0, Ah.jsx)(Fh, {
        title: rx("buildAFactory2Game:benchCanMake"),
        count: hx.length,
        startOpen: !1,
        children: hx.map((xx => {
          const hx = xx.tier > Ox,
            cx = !hx && Kx.has(xx.output);
          return (0, Ah.jsxs)("li", {
            className: aK()("Baf2Recipe", {
              InUse: xx.output === Hx,
              Locked: hx,
              Far: fh(hx ? xx.tier : null, Ox)
            }),
            children: [cx && (0, Ah.jsx)(Yh, {}), (0, Ah.jsx)(ah, {
              item: xx.output,
              amount: xx.outputAmount
            }), (0, Ah.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, yK.e)(rx, xx.output)
            }), (0, Ah.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), xx.inputs.map((xx => (0, Ah.jsx)(ah, {
              item: xx.item,
              amount: xx.amount
            }, xx.item))), hx && (0, Ah.jsx)(zh, {
              tier: xx.tier
            })]
          }, xx.output)
        }))
      })
    }
    var yh, vh, xc, Hc, Oc;
    const rc = sH.Generator,
      Kc = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      hc = 1e3 * (null !== (yh = rc.powerMade) && void 0 !== yh ? yh : 0) / rc.opMs,
      cc = Math.min(...(null !== (vh = rc.fuels) && void 0 !== vh ? vh : []).map((xx => hO[xx]))) / 1e3,
      Jc = sH["Volt Engine"],
      tc = 1e3 * (null !== (xc = Jc.powerMade) && void 0 !== xc ? xc : 0) / Jc.opMs,
      Sc = hO[null !== (Hc = null === (Oc = Jc.fuels) || void 0 === Oc ? void 0 : Oc[0]) && void 0 !== Hc ? Hc : ""] / 1e3;

    function Dc(xx) {
      let {
        item: Hx,
        label: Ox,
        value: rx,
        note: Kx,
        dim: hx
      } = xx;
      return (0, Ah.jsxs)("li", {
        className: aK()("Baf2PowerRow", {
          Dim: hx
        }),
        children: [(0, Ah.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, Ah.jsx)(uK.b, {
            itemName: Hx,
            amount: 0
          })
        }), (0, Ah.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, Ah.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: Ox
          }), Kx && (0, Ah.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: Kx
          })]
        }), (0, Ah.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: rx
        })]
      })
    }

    function oc(xx, Hx, Ox, rx) {
      var Kx;
      const hx = void 0 === rx ? sH[xx] : function(xx, Hx) {
          if (null === Hx) return xx;
          let Ox = Bx.get(Hx);
          return Ox || (Ox = {
            ...xx,
            powerPerOp: wx(xx, Hx),
            farmMob: Hx
          }, Bx.set(Hx, Ox)), Ox
        }(sH[xx], rx),
        cx = Hx && hx.couplable ? qH(hx, Ox) : hx;
      return 1e3 * (null !== (Kx = cx.powerPerOp) && void 0 !== Kx ? Kx : 0) / cx.opMs
    }

    function ic(xx) {
      var Hx, Ox, rx, Kx, hx, cx, Jx, tx;
      let {
        message: Sx
      } = xx;
      const {
        t: Dx
      } = (0, YK.D)(), ox = (xx, Hx) => Dx("buildAFactory2Game:powerPerSecond", {
        rate: ih(xx, Hx)
      }), [ix, Xx] = Sx.baf2PowerGenerators, Ix = Sx.baf2PowerGeneratorFuel, jx = Sx.baf2PowerSunPanels, Nx = null !== (Hx = Sx.baf2PowerSunShare) && void 0 !== Hx ? Hx : 1, Ax = Sx.baf2PowerVaults, fx = Sx.baf2PowerUsers, [Tx, ax] = null !== (Ox = Sx.baf2PowerEngines) && void 0 !== Ox ? Ox : [0, 0], Px = null !== (rx = Sx.baf2PowerEngineCells) && void 0 !== rx ? rx : 0, zx = null !== (Kx = Sx.baf2PowerPads) && void 0 !== Kx ? Kx : 0, Wx = null !== (hx = Sx.baf2PowerCharge) && void 0 !== hx ? hx : 0, [Yx, Fx] = null !== (cx = Sx.baf2PowerReactors) && void 0 !== cx ? cx : [0, 0], [ux, dx] = null !== (Jx = Sx.baf2PowerBatteries) && void 0 !== Jx ? Jx : [0, 0];
      let Gx = Dx("buildAFactory2Game:powerEngineCells", {
        amount: String(Px)
      });
      Px > 0 && ax > 0 && (Gx = Dx("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(Px),
        time: jh(Dx, Px * Sc / ax)
      }));
      let bx = Dx("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Ix)
      });
      Ix > 0 && Xx > 0 && (bx = Dx("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Ix),
        time: jh(Dx, Ix * cc / Xx)
      }));
      const Mx = ix + Tx + jx + Yx;
      return (0, Ah.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, Ah.jsxs)("section", {
          children: [(0, Ah.jsxs)("h3", {
            children: [Dx("buildAFactory2Game:powerMaking"), (0, Ah.jsx)("span", {
              children: ox(Sx.baf2PowerMadePerS, "+")
            })]
          }), (0, Ah.jsxs)("ul", {
            children: [0 === Mx && (0, Ah.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Dx("buildAFactory2Game:powerNoMakers")
            }), ix > 0 && (0, Ah.jsx)(Dc, {
              item: "Generator",
              label: `${(0,yK.e)(Dx,"Generator")} \xd7${ix}`,
              note: `${Dx("buildAFactory2Game:powerRunning",{amount:String(Xx)})} \xb7 ${bx}`,
              value: ox(Xx * hc, "+"),
              dim: 0 === Xx
            }), Tx > 0 && (0, Ah.jsx)(Dc, {
              item: "Volt Engine",
              label: `${(0,yK.e)(Dx,"Volt Engine")} \xd7${Tx}`,
              note: `${Dx("buildAFactory2Game:powerRunning",{amount:String(ax)})} \xb7 ${Gx}`,
              value: ox(ax * tc, "+"),
              dim: 0 === ax
            }), jx > 0 && (0, Ah.jsx)(Dc, {
              item: "Solar Panel",
              label: `${(0,yK.e)(Dx,"Solar Panel")} \xd7${jx}`,
              note: Dx(Nx < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: ox(4 * jx * Nx, "+")
            }), Yx > 0 && (0, Ah.jsx)(Dc, {
              item: "Reactor Frame",
              label: `${Dx("buildAFactory2Game:powerReactors")} \xd7${Yx}`,
              note: Dx("buildAFactory2Game:powerRunning", {
                amount: String(Fx)
              }),
              value: ox(null !== (tx = Sx.baf2PowerReactorPerS) && void 0 !== tx ? tx : 0, "+"),
              dim: 0 === Fx
            })]
          })]
        }), (0, Ah.jsxs)("section", {
          children: [(0, Ah.jsxs)("h3", {
            children: [Dx("buildAFactory2Game:powerStorage"), (0, Ah.jsx)("span", {
              children: kx(Sx.baf2PowerCap)
            })]
          }), (Ax > 0 || ux > 0) && (0, Ah.jsxs)("ul", {
            children: [Ax > 0 && (0, Ah.jsx)(Dc, {
              item: "Charge Vault",
              label: `${(0,yK.e)(Dx,"Charge Vault")} \xd7${Ax}`,
              value: `+${kx(8e3*Ax)}`
            }), ux > 0 && (0, Ah.jsx)(Dc, {
              item: "Battery Cell",
              label: `${Dx("buildAFactory2Game:powerBatteries")} \xd7${ux}`,
              value: `+${kx(dx)}`
            })]
          })]
        }), (0, Ah.jsxs)("section", {
          children: [(0, Ah.jsxs)("h3", {
            children: [Dx("buildAFactory2Game:powerUsing"), (0, Ah.jsx)("span", {
              children: ox(Sx.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, Ah.jsxs)("ul", {
            children: [0 === fx.length && 0 === zx && 0 === Wx && (0, Ah.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Dx("buildAFactory2Game:powerNoUsers")
            }), fx.map((xx => {
              let [Hx, Ox, rx, Kx, hx = 1, cx] = xx, Jx = Ox ? Dx(Kc[hx - 1], {
                name: (0, yK.e)(Dx, Hx)
              }) : (0, yK.e)(Dx, Hx);
              return void 0 !== cx && (Jx = Dx("buildAFactory2Game:powerFarmName", {
                name: Jx,
                mob: Dx(qx(cx))
              })), (0, Ah.jsx)(Dc, {
                item: Hx,
                label: `${Jx} \xd7${rx}`,
                note: Dx("buildAFactory2Game:powerRunning", {
                  amount: String(Kx)
                }),
                value: Kx > 0 ? ox(Kx * oc(Hx, Ox, hx, cx), "\u2212") : Dx("buildAFactory2Game:powerIdle"),
                dim: 0 === Kx
              }, `${Hx}|${Ox}|${hx}|${cx}`)
            })), zx > 0 && (0, Ah.jsx)(Dc, {
              item: "Charging Pad",
              label: `${(0,yK.e)(Dx,"Charging Pad")} \xd7${zx}`,
              value: Dx("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), Wx > 0 && (0, Ah.jsx)(Dc, {
              item: "Homestead Core",
              label: Dx("buildAFactory2Game:powerCharge"),
              value: ox(Wx, "\u2212")
            }), Sx.baf2PowerStarved > 0 && (0, Ah.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, Ah.jsx)(FK.e, {
                name: "triangle-exclamation"
              }), Dx("buildAFactory2Game:powerStarved", {
                amount: String(Sx.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var Xc = Ox(5633),
      Ic = Ox(1778);
    class jc {
      constructor() {
        this.message = null, this.listeners = new Set
      }
      set(xx) {
        this.message = xx;
        for (const Hx of this.listeners) Hx()
      }
      get() {
        return this.message
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }
    class Nc extends jc {}

    function Ac(xx, Hx) {
      const Ox = () => {
          const Ox = xx.get();
          if (!Ox || !Hx) return Ox;
          const [rx, Kx, hx] = Ox.baf2PowerAt;
          return rx === Hx[0] && Kx === Hx[1] && hx === Hx[2] ? Ox : null
        },
        [Kx, hx] = (0, rx.useState)(Ox);
      return (0, rx.useEffect)((() => (hx(Ox()), xx.subscribe((() => {
        hx(Ox())
      })))), [xx, ...null !== Hx && void 0 !== Hx ? Hx : []]), Kx
    }

    function fc(xx) {
      return {
        stored: xx.baf2PowerStored,
        cap: xx.baf2PowerCap,
        madePerS: xx.baf2PowerMadePerS,
        usedPerS: xx.baf2PowerUsedPerS
      }
    }

    function Tc(xx) {
      let {
        stored: Hx,
        cap: Ox
      } = xx;
      return (0, Ah.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, Ah.jsx)("div", {
          style: {
            width: `${Math.min(100,100*Hx/Math.max(1,Ox))}%`
          }
        })
      })
    }

    function ac(xx) {
      let {
        figures: Hx,
        labelled: Ox = !1
      } = xx;
      const {
        t: rx
      } = (0, YK.D)(), Kx = Hx.madePerS - Hx.usedPerS, {
        text: hx,
        draining: cx
      } = function(xx, Hx) {
        let {
          stored: Ox,
          cap: rx,
          madePerS: Kx,
          usedPerS: hx
        } = Hx;
        const cx = Kx - hx;
        return Ox >= rx ? {
          text: xx("buildAFactory2Game:powerFull"),
          draining: !1
        } : cx > .05 ? {
          text: xx("buildAFactory2Game:powerFullIn", {
            time: jh(xx, (rx - Ox) / cx)
          }),
          draining: !1
        } : cx < -.05 ? {
          text: xx("buildAFactory2Game:powerEmptyIn", {
            time: jh(xx, Ox / -cx)
          }),
          draining: !0
        } : {
          text: xx("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(rx, Hx);
      return (0, Ah.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, Ah.jsx)(Tc, {
          stored: Hx.stored,
          cap: Hx.cap
        }), (0, Ah.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, Ah.jsx)("span", {
            children: rx(Ox ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: kx(Hx.stored),
              cap: kx(Hx.cap)
            })
          }), (0, Ah.jsxs)("span", {
            className: aK()("Baf2PowerNet", {
              Draining: cx
            }),
            children: [rx("buildAFactory2Game:powerPerSecond", {
              rate: ih(Math.abs(Kx), Kx < 0 ? "\u2212" : "+")
            }), " \xb7 ", hx]
          })]
        })]
      })
    }

    function Pc(xx) {
      let {
        stored: Hx,
        cap: Ox,
        rates: rx
      } = xx;
      const {
        t: Kx
      } = (0, YK.D)();
      return rx ? (0, Ah.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Ah.jsx)(ac, {
          figures: {
            stored: Hx,
            cap: Ox,
            madePerS: rx[0],
            usedPerS: rx[1]
          },
          labelled: !0
        })
      }) : (0, Ah.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Ah.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, Ah.jsx)(Tc, {
            stored: Hx,
            cap: Ox
          }), (0, Ah.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, Ah.jsx)("span", {
              children: Kx("buildAFactory2Game:powerStoredLabelled", {
                stored: kx(Hx),
                cap: kx(Ox)
              })
            })
          })]
        })
      })
    }

    function zc(xx) {
      let {
        store: Hx,
        close: Ox
      } = xx;
      const {
        t: rx
      } = (0, YK.D)(), Kx = Ac(Hx);
      return (0, Ah.jsx)(Xc.e, {
        close: Ox,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ah.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, Ah.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ah.jsxs)("div", {
              children: [(0, Ah.jsx)("h2", {
                id: "baf2PowerTitle",
                children: rx("buildAFactory2Game:powerTitle")
              }), (0, Ah.jsx)("p", {
                children: rx("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, Ah.jsx)(Ic.j, {
              onClick: Ox
            })]
          }), Kx && (0, Ah.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, Ah.jsx)(ac, {
              figures: fc(Kx)
            }), (0, Ah.jsx)(ic, {
              message: Kx
            })]
          })]
        })
      })
    }

    function Wc(xx) {
      var Hx;
      let {
        kind: Ox,
        def: Kx,
        zx: hx,
        power: cx,
        stored: Jx,
        cap: tx
      } = xx;
      const {
        t: Sx
      } = (0, YK.D)(), Dx = Ac(cx, hx), [ox, ix] = (0, rx.useState)(!1);
      return (0, Ah.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, Ah.jsx)(gh, {
          kind: Ox,
          def: Kx,
          input: null,
          tier: null !== (Hx = null === Dx || void 0 === Dx ? void 0 : Dx.baf2PowerTier) && void 0 !== Hx ? Hx : 1
        }), (0, Ah.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: Sx("buildAFactory2Game:powerTitle")
        }), Dx && (0, Ah.jsx)(ac, {
          figures: fc(Dx)
        }), !Dx && (0, Ah.jsx)(Pc, {
          stored: Jx,
          cap: tx,
          rates: null
        }), Dx && (0, Ah.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            ix(!ox)
          },
          "aria-expanded": ox,
          children: Sx(ox ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Dx && ox && (0, Ah.jsx)(ic, {
          message: Dx
        })]
      })
    }
    const Yc = 2500,
      Fc = 17500,
      uc = `${Px} `;
    const dc = ["plan", "throttle"];

    function Gc(xx) {
      if (xx.startsWith(`${uH} `)) return xx.slice(0, xx.lastIndexOf(" "));
      const Hx = xx.split(" ");
      return Hx[0] === DH && dc.includes(Hx[4]) ? Hx.slice(0, 5).join(" ") : null
    }
    class bc {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.send = xx, this.now = Hx, this.tokens = 5, this.refilledAt = void 0, this.pending = [], this.timer = null, this.jJx = 0, this.urgent = 0, this.reserves = 0, this.lastTicket = 0, this.leftTimes = new Map, this.refilledAt = Hx()
      }
      enqueue(xx) {
        this.queue(xx, this.nextTicket());
        const Hx = this.jJx + this.pending.length;
        return this.flush(), Hx
      }
      track(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ox = this.nextTicket();
        if (!Hx.urgent) return this.queue(xx, Ox), this.flush(), Ox;
        const {
          supersedes: rx
        } = Hx;
        for (let hx = this.pending.length - 1; hx >= this.urgent; hx--) {
          const Hx = this.pending[hx];
          (Hx.command === xx || null !== rx && void 0 !== rx && rx(Hx.command)) && (this.pending.splice(hx, 1), this.markLeft(Hx.tickets))
        }
        const Kx = this.pending.findIndex((Hx => {
          let {
            command: Ox
          } = Hx;
          return Ox === xx
        }));
        return -1 !== Kx ? this.pending[Kx].tickets.push(Ox) : (this.pending.splice(this.urgent, 0, {
          command: xx,
          tickets: [Ox]
        }), this.urgent += 1), this.flush(), Ox
      }
      leftAt(xx) {
        const Hx = this.leftTimes.get(xx);
        return void 0 !== Hx ? Hx : this.pending.some((Hx => {
          let {
            tickets: Ox
          } = Hx;
          return Ox.includes(xx)
        })) ? null : -1 / 0
      }
      holdReserve() {
        this.reserves += 1;
        let xx = !0;
        return () => {
          xx && (xx = !1, this.reserves -= 1, this.flush())
        }
      }
      isWaitingLast(xx) {
        var Hx;
        return (null === (Hx = this.pending.at(-1)) || void 0 === Hx ? void 0 : Hx.command) === xx
      }
      sent() {
        return this.jJx
      }
      clear() {
        for (const {
            tickets: xx
          }
          of this.pending) this.markLeft(xx);
        this.pending.length = 0, this.urgent = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      nextTicket() {
        return this.lastTicket += 1, this.lastTicket
      }
      markLeft(xx) {
        const Hx = this.now();
        for (const Ox of xx) this.leftTimes.set(Ox, Hx);
        for (; this.leftTimes.size > 256;) this.leftTimes.delete(this.leftTimes.keys().next().value)
      }
      queue(xx, Hx) {
        const Ox = this.pending.length > this.urgent ? this.pending.at(-1) : void 0;
        if ((null === Ox || void 0 === Ox ? void 0 : Ox.command) === xx) return void(! function(xx) {
          return xx === zx || xx.startsWith(`${ax} `) || xx.startsWith(`${Ex} `)
        }(xx) ? Ox.tickets.push(Hx) : (this.pending.pop(), this.markLeft([...Ox.tickets, Hx])));
        const rx = void 0 === Ox ? null : SH(Ox.command, xx);
        if (null !== rx && void 0 !== Ox) return Ox.command = rx, void Ox.tickets.push(Hx);
        const Kx = Gc(xx);
        if (null !== Kx && void 0 !== Ox && Gc(Ox.command) === Kx) return Ox.command = xx, void Ox.tickets.push(Hx);
        if (null !== Ox && void 0 !== Ox && Ox.command.startsWith(uc) && xx.startsWith(uc)) {
          const rx = xx.slice(uc.length);
          if (Ox.command.slice(uc.length).split(",").includes(rx)) return void Ox.tickets.push(Hx);
          const Kx = `${Ox.command},${rx}`;
          if (Kx.length <= 119) return Ox.command = Kx, void Ox.tickets.push(Hx)
        }
        this.pending.push({
          command: xx,
          tickets: [Hx]
        })
      }
      flush() {
        const xx = this.now();
        for (this.tokens = Math.min(5, this.tokens + (xx - this.refilledAt) / Yc), this.refilledAt = xx; this.pending.length > 0 && this.tokens >= this.tokensNeeded();) {
          this.tokens -= 1, this.jJx += 1, this.urgent > 0 && (this.urgent -= 1);
          const {
            command: xx,
            tickets: Hx
          } = this.pending.shift();
          this.markLeft(Hx), this.send(xx)
        }
        this.pending.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), Math.ceil((this.tokensNeeded() - this.tokens) * Yc)))
      }
      tokensNeeded() {
        return this.urgent > 0 || 0 === this.reserves ? 1 : 2
      }
    }
    class Mc {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.queue = void 0, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }, this.queue = new bc(xx, Hx)
      }
      send(xx) {
        return this.queue.enqueue(xx)
      }
      sent() {
        return this.queue.sent()
      }
      track(xx, Hx) {
        return this.queue.track(xx, Hx)
      }
      leftAt(xx) {
        return this.queue.leftAt(xx)
      }
      holdUrgentReserve() {
        return this.queue.holdReserve()
      }
      sendIslandEdit(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        return this.queue.isWaitingLast(xx) || (this.islandEdits.count += 1), this.islandEdits.lastAtMs = Hx, this.send(xx), this.islandEdits.count
      }
      syncIslandEdits(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: Ox
        } = this, rx = Hx - Ox.lastAtMs < Fc;
        Ox.count = rx ? Math.max(Ox.count, xx) : xx
      }
      clear() {
        this.queue.clear()
      }
    }
    const Qc = (0, rx.createContext)(null);

    function mc() {
      const xx = (0, rx.useContext)(Qc);
      if (!xx) throw new Error("A Build a Factory 2 panel outside Baf2Menu");
      return xx
    }

    function sc(xx, Hx) {
      return null !== Hx && void 0 !== Hx ? Hx : 1 === xx
    }

    function nc(xx, Hx) {
      return xx.every((xx => {
        var Ox;
        let [rx, , Kx] = xx;
        return !sc(Kx, null === (Ox = Hx.get(rx)) || void 0 === Ox ? void 0 : Ox.Wo)
      }))
    }

    function lc(xx, Hx, Ox) {
      if (0 === xx.size) return xx;
      const rx = new Map(xx);
      for (const [Kx, hx] of xx) {
        const xx = Hx.find((xx => {
          let [Hx] = xx;
          return Hx === Kx
        }));
        (!xx || hx.Wo === (1 === xx[2]) || hx.atMs < Ox) && rx.delete(Kx)
      }
      return rx
    }

    function ec(xx) {
      var Hx;
      let {
        zx: Ox,
        input: Kx,
        drops: hx,
        seconds: cx
      } = xx;
      const {
        t: Jx
      } = (0, YK.D)(), tx = mc(), [Sx, Dx] = (0, rx.useState)(new Map);
      (0, rx.useEffect)((() => {
        hx && Dx((xx => lc(xx, hx, Date.now() - Fc)))
      }), [hx]), (0, rx.useEffect)((() => {
        const xx = function(xx, Hx) {
          let Ox = null;
          for (const {
              atMs: rx
            }
            of xx.values()) Ox = null === Ox ? rx : Math.min(Ox, rx);
          return null === Ox ? null : Ox + Hx
        }(Sx, Fc);
        if (null === xx || !hx) return;
        const Hx = setTimeout((() => {
          Dx((xx => lc(xx, hx, Date.now() - Fc)))
        }), Math.max(0, xx - Date.now()) + 1);
        return () => {
          clearTimeout(Hx)
        }
      }), [Sx, hx]);
      const ox = Lx(Kx),
        ix = null !== ox && null !== hx && nc(hx, Sx),
        Xx = function(xx, Hx, Ox) {
          return null === xx || null === Hx || nc(Hx, Ox) ? 0 : px[lx[xx]]
        }(ox, hx, Sx);
      return (0, Ah.jsxs)(Fh, {
        title: Jx("buildAFactory2Game:farmDropsTitle", {
          seconds: cx
        }),
        count: null !== (Hx = null === hx || void 0 === hx ? void 0 : hx.length) && void 0 !== Hx ? Hx : 0,
        children: [Xx > 0 && (0, Ah.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Jx("buildAFactory2Game:farmDropsPower", {
            power: String(Xx)
          })
        }), (null === ox || !hx) && (0, Ah.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Jx("buildAFactory2Game:farmDropsEmpty")
        }), ix && (0, Ah.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Jx("buildAFactory2Game:farmDropsAllVoided")
        }), null !== ox && (null === hx || void 0 === hx ? void 0 : hx.map((xx => {
          var Hx;
          let [rx, Kx, hx] = xx;
          const cx = Kx < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            ox = sc(hx, null === (Hx = Sx.get(rx)) || void 0 === Hx ? void 0 : Hx.Wo);
          return (0, Ah.jsxs)("li", {
            className: aK()("Baf2Recipe Baf2FarmDrop", {
              Voided: !ox
            }),
            children: [(0, Ah.jsx)(ah, {
              item: rx,
              amount: 1
            }), (0, Ah.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, yK.e)(Jx, rx)
            }), (0, Ah.jsx)("span", {
              className: "Baf2FarmRate",
              children: Jx(cx, {
                amount: String(Kx)
              })
            }), (0, Ah.jsx)("button", {
              type: "button",
              className: aK()("Baf2FarmToggle SmallTextBold", {
                Kept: ox
              }),
              "aria-pressed": ox,
              onClick: () => {
                Dx(new Map(Sx).set(rx, {
                  Wo: !ox,
                  atMs: Date.now()
                })), tx.send(function(xx, Hx, Ox, rx) {
                  return `${Ex} ${xx} ${Hx} ${Ox} ${rx}`
                }(Ox[0], Ox[1], Ox[2], rx))
              },
              children: Jx(ox ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, rx)
        })))]
      })
    }
    var pc;
    const Ec = String(null !== (pc = sH.Synthesizer.waterPerOp) && void 0 !== pc ? pc : 0);

    function Rc(xx) {
      let {
        zx: Hx,
        taught: Ox
      } = xx;
      const {
        t: Kx
      } = (0, YK.D)(), hx = mc(), [cx, Jx] = (0, rx.useState)(null);
      (0, rx.useEffect)((() => {
        null !== cx && Ox === cx && Jx(null)
      }), [cx, Ox]);
      const tx = null !== cx && void 0 !== cx ? cx : Ox;
      let Sx = Kx("buildAFactory2Game:synthPick");
      return null !== tx && (Sx = Kx("buildAFactory2Game:synthGrows", {
        name: (0, yK.e)(Kx, tx),
        input: (0, yK.e)(Kx, WH),
        water: Ec
      })), (0, Ah.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, Ah.jsx)("div", {
          className: aK()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === tx
          }),
          children: Sx
        }), (0, Ah.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: YH.map(((xx, Ox) => {
            const rx = (0, yK.e)(Kx, xx),
              cx = xx === tx;
            return (0, Ah.jsx)("li", {
              children: (0, Ah.jsx)("button", {
                type: "button",
                className: aK()("Baf2SynthTile", {
                  Selected: cx
                }),
                title: rx,
                "aria-label": rx,
                "aria-pressed": cx,
                onClick: () => {
                  cx || (Jx(xx), hx.send(`${uH} ${Hx[0]} ${Hx[1]} ${Hx[2]} ${Ox}`))
                },
                children: (0, Ah.jsx)(uK.b, {
                  itemName: xx,
                  amount: 0
                })
              })
            }, xx)
          }))
        })]
      })
    }
    const Uc = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function qc(xx) {
      let {
        kind: Hx,
        tier: Ox,
        coupled: rx,
        level: Kx,
        slot: hx
      } = xx;
      const {
        t: cx
      } = (0, YK.D)(), tx = Cx(lH);
      if (!rx && null !== Ox && Ox < tx) return (0, Ah.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, Ah.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, Ah.jsx)(FK.e, {
            name: "lock"
          })
        }), (0, Ah.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: cx("buildAFactory2Game:upgradeLocked")
        }), (0, Ah.jsx)("span", {
          className: "Baf2TierTag",
          children: cx("buildAFactory2Game:tierTag", {
            tier: String(tx)
          })
        })]
      });
      const Sx = function(xx, Hx) {
          if (Jx() && "Crusher" !== xx && null !== Hx) {
            if (Lc(pH, Hx)) return {
              item: pH,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (Lc(eH, Hx)) return {
              item: eH,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: lH,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(Hx, Ox),
        Dx = cx(rx ? Uc[Kx - 1] : Sx.emptyKey),
        ox = null !== Ox ? function(xx, Hx, Ox, rx) {
          if (!Jx() || !Ox || "Crusher" === xx || Hx < 10) return null;
          const Kx = Cx(pH);
          if (rx < 3 && Kx > 1 && (2 === rx || Hx >= Kx)) return {
            tier: Kx,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const hx = Cx(eH);
          if (1 === rx && hx > 1) return {
            tier: hx,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(Hx, Ox, rx, Kx) : null;
      return (0, Ah.jsxs)("div", {
        className: aK()("Baf2UpgradeSocket", {
          Fitted: rx
        }),
        children: [(0, Ah.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [rx && hx, !rx && (0, Ah.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, Ah.jsx)(uK.b, {
              itemName: Sx.item,
              amount: 0
            })
          })]
        }), (0, Ah.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, Ah.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: cx("buildAFactory2Game:upgradeTitle")
          }), (0, Ah.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Dx
          }), rx && Kx >= 2 && "Crusher" === Hx && (0, Ah.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: cx("buildAFactory2Game:couplerCrusherHint")
          }), ox && null !== Ox && Ox < ox.tier && (0, Ah.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, Ah.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, Ah.jsx)(FK.e, {
                name: "lock"
              })
            }), cx(ox.lockedKey), (0, Ah.jsx)("span", {
              className: "Baf2TierTag",
              children: cx("buildAFactory2Game:tierTag", {
                tier: String(ox.tier)
              })
            })]
          }), ox && null !== Ox && Ox >= ox.tier && (0, Ah.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: cx(ox.nextKey)
          })]
        })]
      })
    }

    function Lc(xx, Hx) {
      const Ox = Cx(xx);
      return Ox > 1 && Hx >= Ox
    }
    var Vc = Ox(39388);
    const wc = (0, yx.I)(sH.Condenser, sH.Condenser.fluidMade),
      Bc = .05;
    class Zc extends jc {}

    function gc(xx) {
      return ih(xx, "")
    }

    function Cc(xx, Hx, Ox) {
      return xx(Hx ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: Ox
      })
    }

    function kc(xx, Hx, Ox, rx) {
      return Ox <= Bc && rx <= Bc ? null : rx <= Bc || Ox <= Bc ? Cc(xx, Hx, rx <= Bc ? ih(Ox, "+") : ih(rx, "\u2212")) : xx(Hx ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: gc(Ox),
        used: gc(rx)
      })
    }

    function yc(xx, Hx) {
      return Math.min(100, 100 * xx / Math.max(1, Hx))
    }

    function vc(xx) {
      let {
        stored: Hx,
        cap: Ox,
        netPerS: rx,
        rates: Kx,
        cryo: hx
      } = xx;
      const {
        t: cx
      } = (0, YK.D)(), Jx = function(xx, Hx, Ox, rx) {
        return Ox <= 0 ? xx("buildAFactory2Game:waterNoStorage") : Hx >= Ox ? xx("buildAFactory2Game:powerFull") : rx > Bc ? xx("buildAFactory2Game:powerFullIn", {
          time: jh(xx, (Ox - Hx) / rx)
        }) : rx < -.05 ? Hx <= 0 ? xx("buildAFactory2Game:waterEmpty") : xx("buildAFactory2Game:powerEmptyIn", {
          time: jh(xx, Hx / -rx)
        }) : xx("buildAFactory2Game:powerSteady")
      }(cx, Hx, Ox, rx), tx = Ox > 0 && Hx < Ox && Math.abs(rx) <= Bc, Sx = cx(hx ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Dx = null !== Kx ? `${Kx} \xb7 ${Jx}` : tx ? Sx : `${Sx} \xb7 ${Jx}`;
      return (0, Ah.jsxs)(Ah.Fragment, {
        children: [(0, Ah.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, Ah.jsx)("div", {
            style: {
              width: `${yc(Hx,Ox)}%`
            }
          })
        }), (0, Ah.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, Ah.jsx)("span", {
            children: Ox > 0 && cx("buildAFactory2Game:powerStored", {
              stored: (0, yx.U)(Hx),
              cap: (0, yx.U)(Ox)
            })
          }), (0, Ah.jsx)("span", {
            className: aK()("Baf2WaterNet", {
              Draining: rx < -.05
            }),
            children: Dx
          })]
        })]
      })
    }

    function xJ(xx) {
      let {
        water: Hx,
        at: Ox,
        side: rx = null
      } = xx;
      const {
        t: Kx
      } = (0, YK.D)(), hx = mc(), [cx, Jx, tx] = Hx;
      return (0, Ah.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, Ah.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, Ah.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: Kx(null === rx ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${rx}`)
          }), (0, Ah.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              hx.send(`${yx.E} ${Ox[0]} ${Ox[1]} ${Ox[2]}${"cryoOut"===rx?" cryo":""}`)
            },
            children: Kx("buildAFactory2Game:waterDetails")
          })]
        }), (0, Ah.jsx)(vc, {
          stored: cx,
          cap: Jx,
          netPerS: tx,
          rates: Cc(Kx, "cryoOut" === rx, ih(Math.abs(tx), tx < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === rx
        })]
      })
    }

    function HJ(xx, Hx) {
      var Ox, rx, Kx;
      const hx = !0 === Hx.baf2WaterCryo,
        cx = null !== (Ox = null === (rx = Hx.baf2WaterMakers.find((xx => xx[0] === (hx ? yx.e : "Condenser")))) || void 0 === rx ? void 0 : rx[1]) && void 0 !== Ox ? Ox : 0,
        Jx = [],
        tx = (Hx, Ox, rx) => {
          Hx > 0 && Jx.push(xx(1 === Hx ? Ox : rx, {
            count: String(Hx)
          }))
        };
      return hx ? tx(cx, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : tx(cx, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), tx(null !== (Kx = Hx.baf2WaterPipes) && void 0 !== Kx ? Kx : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), tx(Hx.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Jx.join(" \xb7 ")
    }

    function OJ(xx, Hx) {
      if (!0 === Hx.baf2WaterCryo) return function(xx, Hx) {
        const Ox = sH[yx.e];
        switch (Hx.baf2WaterThis) {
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
            var rx;
            const [Kx, hx] = null !== (rx = Hx.baf2WaterThisRates) && void 0 !== rx ? rx : [(0, yx.I)(Ox, Ox.cryoMade), (0, yx.I)(Ox, Ox.powerPerOp)];
            return !0 === Hx.baf2WaterDriven ? {
              text: xx("buildAFactory2Game:cryoThisMixerDriven", {
                rate: gc(Kx)
              }),
              bad: !1
            } : {
              text: xx("buildAFactory2Game:cryoThisMixer", {
                rate: gc(Kx),
                power: gc(hx)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: xx("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(xx, Hx);
      const Ox = !0 === Hx.baf2WaterDriven,
        rx = sH.Condenser;
      switch (Hx.baf2WaterThis) {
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
              tank: (0, yx.U)(yx.s),
              cap: (0, yx.U)(Hx.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var Kx;
          const [hx, cx] = null !== (Kx = Hx.baf2WaterThisRates) && void 0 !== Kx ? Kx : [wc, (0, yx.I)(rx, rx.powerPerOp)];
          return Ox ? {
            text: xx("buildAFactory2Game:waterThisCondenserDriven", {
              rate: gc(hx)
            }),
            bad: !1
          } : {
            text: xx("buildAFactory2Game:waterThisCondenser", {
              rate: gc(hx),
              power: gc(cx)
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

    function rJ(xx, Hx) {
      const Ox = Hx.baf2WaterMakers.some((xx => !0 === xx[5]));
      if (!0 === Hx.baf2WaterCryo) {
        const rx = Hx.baf2WaterUsedPerS - Hx.baf2WaterMadePerS,
          Kx = Ox || rx <= Bc ? 0 : (0, yx.F)(rx);
        return 0 === Kx ? null : Kx > 1 ? xx("buildAFactory2Game:cryoNextMixers", {
          mixers: String(Kx)
        }) : xx("buildAFactory2Game:cryoNextOne")
      }
      const rx = Ox ? null : function(xx, Hx) {
        const Ox = Hx - xx;
        return Ox <= Bc ? null : Math.ceil(Ox / wc)
      }(Hx.baf2WaterMadePerS, Hx.baf2WaterUsedPerS);
      return null === rx ? null : rx > 1 ? xx("buildAFactory2Game:waterNextCondensers", {
        condensers: String(rx)
      }) : xx("buildAFactory2Game:waterNextOne")
    }

    function KJ(xx) {
      let {
        item: Hx,
        label: Ox,
        note: rx,
        value: Kx,
        dim: hx,
        bad: cx
      } = xx;
      return (0, Ah.jsxs)("li", {
        className: aK()("Baf2WaterRow", {
          Dim: hx,
          Bad: cx
        }),
        children: [(0, Ah.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, Ah.jsx)(uK.b, {
            itemName: Hx,
            amount: 0
          })
        }), (0, Ah.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, Ah.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: Ox
          }), rx && (0, Ah.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: rx
          })]
        }), (0, Ah.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: Kx
        })]
      })
    }

    function hJ(xx) {
      return Vc.n[xx] ? xx : "Reactor Port"
    }

    function cJ(xx) {
      let {
        message: Hx
      } = xx;
      const {
        t: Ox
      } = (0, YK.D)(), rx = !0 === Hx.baf2WaterCryo, Kx = (xx, Hx) => Cc(Ox, rx, ih(xx, Hx));
      return (0, Ah.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, Ah.jsxs)("section", {
          children: [(0, Ah.jsxs)("h3", {
            children: [Ox("buildAFactory2Game:waterMakes"), (0, Ah.jsx)("span", {
              children: Kx(Hx.baf2WaterMadePerS, "+")
            })]
          }), (0, Ah.jsxs)("ul", {
            children: [0 === Hx.baf2WaterMakers.length && (0, Ah.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Ox(rx ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), Hx.baf2WaterMakers.map((xx => {
              let [Hx, rx, hx, cx, Jx, tx] = xx;
              const Sx = Ox("buildAFactory2Game:powerRunning", {
                amount: String(hx)
              });
              let Dx = Jx > 0 ? Ox("buildAFactory2Game:waterMakerPower", {
                running: Sx,
                power: gc(Jx)
              }) : Sx;
              return tx && (Dx = Ox(0 === hx && cx <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, Ah.jsx)(KJ, {
                item: Hx,
                label: `${(0,yK.e)(Ox,Hx)} \xd7${rx}`,
                note: Dx,
                value: hx > 0 || tx && cx > 0 ? Kx(cx, "+") : Ox("buildAFactory2Game:powerIdle"),
                dim: 0 === hx && !tx,
                bad: tx
              }, Hx)
            }))]
          })]
        }), (0, Ah.jsxs)("section", {
          children: [(0, Ah.jsxs)("h3", {
            children: [Ox("buildAFactory2Game:waterUses"), (0, Ah.jsx)("span", {
              children: Kx(Hx.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, Ah.jsxs)("ul", {
            children: [0 === Hx.baf2WaterUsers.length && (0, Ah.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Ox(rx ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), Hx.baf2WaterUsers.map((xx => {
              let [Hx, rx, hx, cx] = xx;
              const Jx = Vc.n[Hx] ? (0, yK.e)(Ox, Hx) : Hx;
              return (0, Ah.jsx)(KJ, {
                item: hJ(Hx),
                label: rx > 1 ? `${Jx} \xd7${rx}` : Jx,
                note: cx ? Ox("buildAFactory2Game:waterPortFirst") : void 0,
                value: hx > 0 ? Kx(hx, "\u2212") : Ox("buildAFactory2Game:powerIdle"),
                dim: 0 === hx
              }, Hx)
            }))]
          })]
        })]
      })
    }

    function JJ(xx) {
      var Hx, Ox, Kx, hx, cx;
      let {
        store: Jx,
        close: tx
      } = xx;
      const {
        t: Sx
      } = (0, YK.D)(), Dx = function(xx) {
        const [Hx, Ox] = (0, rx.useState)((() => xx.get()));
        return (0, rx.useEffect)((() => (Ox(xx.get()), xx.subscribe((() => {
          Ox(xx.get())
        })))), [xx]), Hx
      }(Jx), ox = null !== (Hx = null === Dx || void 0 === Dx ? void 0 : Dx.baf2WaterStored) && void 0 !== Hx ? Hx : 0, ix = null !== (Ox = null === Dx || void 0 === Dx ? void 0 : Dx.baf2WaterCap) && void 0 !== Ox ? Ox : 0, Xx = null !== (Kx = null === Dx || void 0 === Dx ? void 0 : Dx.baf2WaterMadePerS) && void 0 !== Kx ? Kx : 0, Ix = null !== (hx = null === Dx || void 0 === Dx ? void 0 : Dx.baf2WaterUsedPerS) && void 0 !== hx ? hx : 0, jx = null !== (cx = null === Dx || void 0 === Dx ? void 0 : Dx.baf2WaterNetPerS) && void 0 !== cx ? cx : Xx - Ix, Nx = Dx && OJ(Sx, Dx), Ax = Dx && rJ(Sx, Dx), fx = !0 === (null === Dx || void 0 === Dx ? void 0 : Dx.baf2WaterCryo);
      return (0, Ah.jsx)(Xc.e, {
        close: tx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ah.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, Ah.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ah.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== Dx && ix <= 0 ? (0, Ah.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, Ah.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, Ah.jsx)(uK.b, {
                  itemName: fx ? IO.f : yx.m,
                  amount: 0
                })
              }), (0, Ah.jsxs)("div", {
                children: [(0, Ah.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Sx(fx ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), Dx && (0, Ah.jsx)("p", {
                  children: HJ(Sx, Dx)
                })]
              })]
            }), (0, Ah.jsx)(Ic.j, {
              onClick: tx
            })]
          }), Dx && Nx && (0, Ah.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, Ah.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, Ah.jsx)(vc, {
                stored: ox,
                cap: ix,
                netPerS: jx,
                cryo: fx,
                rates: kc(Sx, fx, Xx, Ix)
              })
            }), (0, Ah.jsx)("div", {
              className: aK()("Baf2WaterThis", {
                Bad: Nx.bad
              }),
              children: Nx.text
            }), Dx.baf2WaterDriven && (0, Ah.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, Ah.jsx)(FK.e, {
                name: "bolt"
              }), Sx(fx ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Ax && (0, Ah.jsx)("p", {
              className: "Baf2WaterNext",
              children: Ax
            }), (0, Ah.jsx)(cJ, {
              message: Dx
            })]
          })]
        })
      })
    }
    class tJ {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(xx, Hx) {
        const Ox = this.get(xx);
        Ox && null === Hx.opLeftMs && null === Hx.fuelLeftMs && Hx.status === Ox.status ? Hx = {
          ...Hx,
          opLeftMs: Ox.opLeftMs,
          fuelLeftMs: Ox.fuelLeftMs,
          burning: Ox.burning
        } : this.updates++, this.pos = xx, this.view = Hx;
        for (const rx of this.listeners) rx()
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

    function SJ(xx, Hx, Ox, rx) {
      return "noFuel" === Hx && rx && !KO(sH[xx]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === Hx && !0 === (null === Ox || void 0 === Ox ? void 0 : Ox.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === Hx && !0 === (null === Ox || void 0 === Ox ? void 0 : Ox.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === Hx && !0 === (null === Ox || void 0 === Ox ? void 0 : Ox.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === Hx && !0 === (null === Ox || void 0 === Ox ? void 0 : Ox.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : DJ(Hx, Ox) ? "buildAFactory2Game:machineStatus_noInputShort" : function(xx, Hx) {
        const Ox = sH[xx];
        if ("noFuel" === Hx && void 0 !== Ox.fuels) return KO(Ox) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (Ox.mobFarm && ("noInput" === Hx || "badInput" === Hx)) return `buildAFactory2Game:machineStatus_${Hx}MobFarm`;
        if ("outputFull" === Hx && (void 0 !== Ox.table || Ox.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === Hx && BH(Ox)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== Ox.cryoMade && ("noInput" === Hx || "noOutlet" === Hx || "fluidFull" === Hx)) return `buildAFactory2Game:machineStatus_${Hx}Mixer`;
        return `buildAFactory2Game:machineStatus_${Hx}`
      }(xx, Hx)
    }

    function DJ(xx, Hx) {
      return "noInput" === xx && null !== Hx && void 0 !== Hx && Hx.input && Hx.inputShort ? {
        input: Hx.input,
        short: Hx.inputShort
      } : null
    }

    function oJ(xx) {
      return PK(xx) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== xx.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function iJ(xx) {
      const Hx = (0, sx.se)(xx);
      return `Baf2Pane Baf2Pane${Hx.charAt(0).toUpperCase()}${Hx.slice(1)}`
    }

    function XJ(xx, Hx) {
      const [Ox, Kx] = (0, rx.useState)((() => xx.get(Hx)));
      return (0, rx.useEffect)((() => {
        Kx(xx.get(Hx));
        const Ox = xx.subscribe((() => {
          Kx(xx.get(Hx))
        }));
        return () => {
          Ox(), xx.forget(Hx)
        }
      }), [xx, ...Hx]), Ox
    }

    function IJ(xx, Hx, Ox, rx) {
      const Kx = sH[xx],
        hx = Hx && Kx.couplable ? qH(Kx, Ox) : Kx,
        cx = null !== rx && HO(hx) ? function(xx, Hx) {
          var Ox;
          return null !== (Ox = null !== Hx && HO(xx) ? JO[Hx] : void 0) && void 0 !== Ox ? Ox : xx.opMs
        }(hx, tO(rx)) : hx.opMs;
      return cx === hx.opMs ? hx : {
        ...hx,
        opMs: cx
      }
    }

    function jJ(xx) {
      let {
        running: Hx,
        opMs: Ox,
        opLeftMs: rx,
        updateCount: Kx
      } = xx;
      return (0, Ah.jsx)("div", {
        className: aK()("Baf2MachineProgress", {
          Running: Hx
        }),
        children: (0, Ah.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: Ox / 1e3 + "s",
            animationDelay: null === rx ? void 0 : (rx - Ox) / 1e3 + "s"
          }
        }, Kx)
      })
    }

    function NJ(xx) {
      let {
        running: Hx,
        leftMs: Ox,
        periodMs: rx,
        updateCount: Kx
      } = xx;
      const {
        t: hx
      } = (0, YK.D)(), cx = Math.min(Math.max(null !== Ox && void 0 !== Ox ? Ox : 0, 0), rx), Jx = Hx && cx > 0, tx = hx("buildAFactory2Game:machineBarFuel");
      return (0, Ah.jsx)("div", {
        className: aK()("Baf2FuelBurn", {
          Draining: Jx
        }),
        role: "img",
        title: tx,
        "aria-label": tx,
        children: (0, Ah.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Jx ? {
            animationDuration: rx / 1e3 + "s",
            animationDelay: (cx - rx) / 1e3 + "s"
          } : {
            transform: `scaleY(${cx/rx})`
          }
        }, Kx)
      })
    }

    function AJ(xx, Hx, Ox) {
      let [rx, Kx] = Ox;
      const hx = 1 !== rx ? WK(Hx) : null;
      return {
        amount: rx,
        have: Kx,
        item: xx(hx || (0, yK.c)(Hx))
      }
    }

    function fJ(xx) {
      return HO(xx) ? "buildAFactory2Game:machineBarMining" : OO(xx) ? "buildAFactory2Game:machineBarCutting" : void 0 !== xx.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function TJ(xx) {
      var Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax, fx, Tx;
      let {
        kind: ax,
        zx: Px,
        store: zx,
        power: Wx,
        renderSlot: Yx
      } = xx;
      const {
        t: Fx
      } = (0, YK.D)(), ux = XJ(zx, Px), dx = sH[ax], Gx = null !== (Hx = null === ux || void 0 === ux ? void 0 : ux.coupled) && void 0 !== Hx && Hx, bx = null !== (Ox = null === ux || void 0 === ux ? void 0 : ux.couplerLevel) && void 0 !== Ox ? Ox : 1, Mx = IJ(ax, Gx, bx, null !== (rx = null === ux || void 0 === ux || null === (Kx = ux.dug) || void 0 === Kx ? void 0 : Kx.item) && void 0 !== rx ? rx : null), Qx = null !== (hx = null === ux || void 0 === ux ? void 0 : ux.status) && void 0 !== hx ? hx : null, mx = null !== (cx = null === ux || void 0 === ux ? void 0 : ux.power) && void 0 !== cx ? cx : null, sx = null !== (Jx = null === ux || void 0 === ux ? void 0 : ux.opLeftMs) && void 0 !== Jx ? Jx : null, nx = null !== (tx = null === ux || void 0 === ux ? void 0 : ux.dug) && void 0 !== tx ? tx : null, lx = null !== nx && HO(dx) ? JO[null !== (Sx = tO(nx.item)) && void 0 !== Sx ? Sx : ""] : void 0, ex = void 0 === lx ? null : 6e4 / lx, px = null !== (Dx = null === ux || void 0 === ux ? void 0 : ux.powerCap) && void 0 !== Dx ? Dx : 4e3, Ex = null !== (ox = null === ux || void 0 === ux ? void 0 : ux.tier) && void 0 !== ox ? ox : null, Rx = void 0 !== Mx.powerMade, Ux = null !== dx.fuelSlot ? Yx(dx.fuelSlot) : null, qx = UH(dx), Lx = !Gx && !0 === (null === ux || void 0 === ux ? void 0 : ux.fuelFed), wx = !Gx && !0 === (null === ux || void 0 === ux ? void 0 : ux.fuelFeeds), Bx = null !== dx.fuelSlot && !Gx, Zx = null !== (ix = null === ux || void 0 === ux ? void 0 : ux.fuelLeftMs) && void 0 !== ix ? ix : null, gx = function(xx, Hx, Ox) {
        var rx;
        const Kx = null === Hx ? void 0 : hO[Hx];
        return Math.max(null !== (rx = null !== Kx && void 0 !== Kx ? Kx : Ox) && void 0 !== rx ? rx : 0, xx.opMs)
      }(Mx, null !== (Xx = null === ux || void 0 === ux ? void 0 : ux.burning) && void 0 !== Xx ? Xx : null, Zx), Cx = null !== (Ix = null === ux || void 0 === ux ? void 0 : ux.fuelKeep) && void 0 !== Ix ? Ix : null, kx = null === Qx ? null : SJ(ax, Qx, ux, Lx), yx = null === Qx ? null : DJ(Qx, ux);
      return (0, Ah.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, Ah.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Ah.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Fx((0, yK.c)(ax))
          }), nx && (0, Ah.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [Fx("Tree Cutter" === ax ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, Ah.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Ah.jsx)(uK.b, {
                itemName: nx.item,
                amount: 0
              })
            }), (0, Ah.jsx)(dK.e, {
              text: nx.name
            })]
          }), null !== ex && (0, Ah.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: Fx("buildAFactory2Game:machineDigsFixed", {
              perMin: String(ex)
            })
          }), (null === ux || void 0 === ux ? void 0 : ux.field) && (0, Ah.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, Ah.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Ah.jsx)(uK.b, {
                itemName: "Wheat",
                amount: 0
              })
            }), Fx("buildAFactory2Game:machineField", {
              planted: String(ux.field[0]),
              ripe: String(ux.field[1])
            })]
          }), (0, Ah.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Ah.jsxs)("div", {
              className: aK()("Baf2MachineColumn", {
                Baf2Burns: Bx
              }),
              children: [null !== Mx.inputSlot && (0, Ah.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, Ah.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Fx(oJ(Mx))
                }), Yx(Mx.inputSlot)]
              }), null !== dx.fuelSlot && !Gx && (0, Ah.jsxs)("div", {
                className: aK()("Baf2MachineSlot", {
                  Baf2FuelFed: Lx
                }),
                children: [(0, Ah.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [Lx && (0, Ah.jsx)(FK.e, {
                    name: "fire"
                  }), Fx("buildAFactory2Game:machineFuel")]
                }), (0, Ah.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, Ah.jsx)(NJ, {
                    running: "running" === Qx,
                    leftMs: Zx,
                    periodMs: gx,
                    updateCount: zx.updateCount
                  }), Ux]
                })]
              }), null !== dx.fuelSlot && Gx && (0, Ah.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, Ah.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Fx("buildAFactory2Game:machineFuel")
                }), (0, Ah.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: Fx("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": Fx("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, Ah.jsx)(FK.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, Ah.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, Ah.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Fx(fJ(Mx))
              }), (0, Ah.jsx)(jJ, {
                running: "running" === Qx,
                opMs: Mx.opMs,
                opLeftMs: sx,
                updateCount: zx.updateCount
              })]
            }), Mx.outputSlots.length > 0 && (0, Ah.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Ah.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Fx("buildAFactory2Game:machineOutput")
              }), (0, Ah.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Mx.outputSlots.map((xx => (0, Ah.jsx)("div", {
                  children: Yx(xx)
                }, xx)))
              })]
            }), null !== mx && Rx && (0, Ah.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, Ah.jsx)("div", {
                style: {
                  height: 100 * mx / px + "%"
                }
              })
            })]
          }), Bx && null !== Cx && (0, Ah.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Ah.jsx)(FK.e, {
              name: "arrows-rotate"
            }), Fx(OO(Mx) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(Cx)
            })]
          }), (Lx || wx) && (0, Ah.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Ah.jsx)(FK.e, {
              name: "fire"
            }), Fx(Lx ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), dx.couplable && (0, Ah.jsx)(qc, {
            kind: ax,
            tier: Ex,
            coupled: Gx,
            level: bx,
            slot: qx === dx.fuelSlot ? Ux : null !== qx ? Yx(qx) : null
          }), null !== mx && !Rx && !0 === (null === ux || void 0 === ux ? void 0 : ux.reactorPowered) && (0, Ah.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: Fx("buildAFactory2Game:machineReactorPowered")
          }), null !== mx && !Rx && !0 !== (null === ux || void 0 === ux ? void 0 : ux.reactorPowered) && (0, Ah.jsx)(Pc, {
            stored: mx,
            cap: px,
            rates: null !== (jx = null === ux || void 0 === ux ? void 0 : ux.powerRates) && void 0 !== jx ? jx : null
          }), (null === ux || void 0 === ux ? void 0 : ux.water) && (0, Ah.jsx)(xJ, {
            water: ux.water,
            at: Px,
            side: ux.cryo ? "waterIn" : null
          }), (null === ux || void 0 === ux ? void 0 : ux.cryo) && (0, Ah.jsx)(xJ, {
            water: ux.cryo,
            at: Px,
            side: "cryoOut"
          }), null !== ux && void 0 !== ux && ux.inertCoupler ? (0, Ah.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: Fx("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, yK.e)(Fx, ux.inertCoupler)
            })
          }) : null !== kx && (0, Ah.jsx)("div", {
            className: aK()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Qx
            }),
            children: Fx(kx, yx ? AJ(Fx, yx.input, yx.short) : void 0)
          })]
        }), (0, Ah.jsxs)("div", {
          className: aK()("Baf2MachineSide", {
            Baf2SynthSide: BH(dx)
          }),
          children: [BH(dx) && (0, Ah.jsx)(Rc, {
            zx: Px,
            taught: null !== (Nx = null === ux || void 0 === ux ? void 0 : ux.taught) && void 0 !== Nx ? Nx : null
          }, Px.join(",")), Rx && (0, Ah.jsx)(Wc, {
            kind: ax,
            def: Mx,
            zx: Px,
            power: Wx,
            stored: null !== mx && void 0 !== mx ? mx : 0,
            cap: px
          }), Vx(dx) && (0, Ah.jsx)(ec, {
            zx: Px,
            input: null !== (Ax = null === ux || void 0 === ux ? void 0 : ux.input) && void 0 !== Ax ? Ax : null,
            drops: null !== (fx = null === ux || void 0 === ux ? void 0 : ux.farm) && void 0 !== fx ? fx : null,
            seconds: String(Mx.opMs / 1e3)
          }), !Rx && !Vx(dx) && !BH(dx) && (0, Ah.jsx)(gh, {
            kind: ax,
            def: Mx,
            input: null !== (Tx = null === ux || void 0 === ux ? void 0 : ux.input) && void 0 !== Tx ? Tx : null,
            tier: null !== Ex && void 0 !== Ex ? Ex : 1,
            noSeeds: !0 === (null === ux || void 0 === ux ? void 0 : ux.noSeeds)
          })]
        })]
      })
    }

    function aJ(xx, Hx, Ox, rx) {
      var Kx;
      const hx = sH[xx],
        cx = [hx.inputSlot, hx.fuelSlot, ...null !== (Kx = hx.inputSlots) && void 0 !== Kx ? Kx : []].filter((xx => null !== xx));
      return {
        render: Kx => {
          let {
            zx: hx,
            renderSlot: cx
          } = Kx;
          return (0, Ah.jsx)(Qc.Provider, {
            value: rx,
            children: (0, Ah.jsx)(TJ, {
              kind: xx,
              zx: hx,
              store: Hx,
              power: Ox,
              renderSlot: cx
            })
          })
        },
        quickMoveRange: cx.length > 0 ? [Math.min(...cx), Math.max(...cx) + 1] : [0, 0],
        className: iJ(xx)
      }
    }
    const PJ = "Assembler";

    function zJ(xx) {
      var Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx;
      let {
        zx: Dx,
        store: ox,
        renderSlot: ix
      } = xx;
      const {
        t: Xx
      } = (0, YK.D)(), Ix = XJ(ox, Dx), jx = null !== (Hx = null === Ix || void 0 === Ix ? void 0 : Ix.tier) && void 0 !== Hx ? Hx : 1, Nx = null !== (Ox = null === Ix || void 0 === Ix ? void 0 : Ix.taught) && void 0 !== Ox ? Ox : null, Ax = kH(PJ, {
        coupled: !1,
        taught: Nx
      }), fx = null !== (rx = Ax.bench) && void 0 !== rx ? rx : null, Tx = null !== (Kx = null === Ix || void 0 === Ix ? void 0 : Ix.status) && void 0 !== Kx ? Kx : null, ax = null !== (hx = null === Ix || void 0 === Ix ? void 0 : Ix.power) && void 0 !== hx ? hx : null, Px = null !== (cx = null === Ix || void 0 === Ix ? void 0 : Ix.powerCap) && void 0 !== cx ? cx : 4e3;
      return (0, Ah.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, Ah.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Ah.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Xx((0, yK.c)(PJ))
          }), fx && (0, Ah.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Xx("buildAFactory2Game:benchMakes"), (0, Ah.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, Ah.jsx)(uK.b, {
                itemName: fx.output,
                amount: 0
              })
            }), (null === Ix || void 0 === Ix ? void 0 : Ix.taughtName) && (0, Ah.jsx)(dK.e, {
              text: Ix.taughtName
            }), fx.outputAmount > 1 && (0, Ah.jsxs)("span", {
              children: ["\xd7", fx.outputAmount]
            })]
          }), !fx && (0, Ah.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Xx("buildAFactory2Game:benchTeachHint")
          }), (0, Ah.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Ah.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Jx = Ax.inputSlots) && void 0 !== Jx ? Jx : []).map(((xx, Hx) => {
                const Ox = null === fx || void 0 === fx ? void 0 : fx.inputs[Hx];
                return (0, Ah.jsxs)("div", {
                  className: aK()("Baf2BenchInput", {
                    Spare: !Ox
                  }),
                  children: [(0, Ah.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [ix(xx), Ox && (0, Ah.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, Ah.jsx)(uK.b, {
                        itemName: Ox.item,
                        amount: 0
                      })
                    })]
                  }), (0, Ah.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: Ox ? `\xd7${Ox.amount}` : "\xa0"
                  })]
                }, xx)
              }))
            }), (0, Ah.jsx)(jJ, {
              running: "running" === Tx,
              opMs: Ax.opMs,
              opLeftMs: null !== (tx = null === Ix || void 0 === Ix ? void 0 : Ix.opLeftMs) && void 0 !== tx ? tx : null,
              updateCount: ox.updateCount
            }), (0, Ah.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Ah.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Xx("buildAFactory2Game:machineOutput")
              }), (0, Ah.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Ax.outputSlots.map((xx => (0, Ah.jsx)("div", {
                  children: ix(xx)
                }, xx)))
              })]
            })]
          }), null !== ax && (0, Ah.jsx)(Pc, {
            stored: ax,
            cap: Px,
            rates: null !== (Sx = null === Ix || void 0 === Ix ? void 0 : Ix.powerRates) && void 0 !== Sx ? Sx : null
          }), null !== Tx && (0, Ah.jsx)("div", {
            className: aK()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Tx
            }),
            children: Xx(SJ(PJ, Tx, Ix, !1))
          }), fx && fx.inputs.length > 1 && (0, Ah.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Xx("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, Ah.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, Ah.jsx)(kh, {
            taught: Nx,
            tier: jx
          }), fx && (0, Ah.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Xx("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function WJ(xx) {
      var Hx;
      const Ox = null !== (Hx = sH[PJ].inputSlots) && void 0 !== Hx ? Hx : [];
      return {
        render: Hx => {
          let {
            zx: Ox,
            renderSlot: rx
          } = Hx;
          return (0, Ah.jsx)(zJ, {
            zx: Ox,
            store: xx,
            renderSlot: rx
          })
        },
        quickMoveRange: [Math.min(...Ox), Math.max(...Ox) + 1],
        className: iJ(PJ)
      }
    }
    var YJ = Ox(99),
      FJ = Ox(1289),
      uJ = Ox(3229);
    const dJ = 600,
      GJ = .5,
      bJ = 4,
      MJ = 1200,
      QJ = 140,
      mJ = 100,
      sJ = 32,
      nJ = 16,
      lJ = 100.5,
      eJ = 90,
      pJ = 1.5,
      EJ = 50;

    function RJ(xx) {
      switch (MO(xx)) {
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
    const UJ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function qJ(xx) {
      const Hx = Math.ceil(60 * xx / mJ);
      return {
        fuel: Math.max(sJ, Hx),
        waste: Math.max(nJ, Hx)
      }
    }

    function LJ(xx, Hx, Ox) {
      const [rx, Kx, hx] = [xx - 2, Hx - 2, Ox - 2];
      return 2 * (rx * Kx + Kx * hx + hx * rx) * QJ
    }

    function VJ(xx, Hx, Ox) {
      return Math.max(0, xx - 2) * Math.max(0, Hx - 2) * Math.max(0, Ox - 2)
    }

    function wJ(xx, Hx) {
      const [Ox, rx, Kx] = xx, hx = Ox * rx * Kx, cx = new Float32Array(hx);
      let Jx = 0,
        tx = 0,
        Sx = 0,
        Dx = 0,
        ox = 0;
      const ix = (xx, hx, cx) => xx < 0 || xx >= Ox || hx < 0 || hx >= rx || cx < 0 || cx >= Kx ? 0 : Hx[(hx * Kx + cx) * Ox + xx];
      for (let Nx = 0; Nx < rx; Nx++)
        for (let xx = 0; xx < Kx; xx++)
          for (let rx = 0; rx < Ox; rx++) {
            const hx = (Nx * Kx + xx) * Ox + rx,
              Xx = Hx[hx];
            if (1 === Xx) {
              Jx++;
              let Hx = 0;
              for (const [Ox, Kx, hx] of UJ) {
                const cx = ix(rx + Ox, Nx + Kx, xx + hx);
                1 !== cx && 2 !== cx || Hx++
              }
              cx[hx] = dJ * (1 + GJ * Math.min(Hx, bJ)), Dx += cx[hx]
            } else if (2 === Xx) tx++;
            else if (3 === Xx) {
              Sx++;
              UJ.some((Hx => {
                let [Ox, Kx, hx] = Hx;
                return 1 === ix(rx + Ox, Nx + Kx, xx + hx)
              })) && (ox += MJ)
            }
          }
      const Xx = LJ(Ox + 2, rx + 2, Kx + 2),
        Ix = Math.min(Dx, ox, Xx),
        jx = Jx > 0 ? Dx * mJ / Jx : 0;
      return {
        rods: Jx,
        graphite: tx,
        channels: Sx,
        fuelHeat: Dx,
        cooling: ox,
        size: Xx,
        max: Ix,
        vol: hx,
        powerPerUnit: jx,
        pelletsPerMin: jx > 0 ? Ix / jx * 60 : 0,
        waterPerS: Ix * yx.r,
        rodHeat: cx
      }
    }
    const BJ = 0,
      ZJ = 1,
      gJ = 6,
      CJ = 7,
      kJ = 8;

    function yJ(xx, Hx) {
      const [Ox, rx, Kx] = xx, hx = new Uint8Array(Ox * rx * Kx), cx = (xx, hx, cx) => xx < 0 || xx >= Ox || hx < 0 || hx >= rx || cx < 0 || cx >= Kx ? 0 : Hx[(hx * Kx + cx) * Ox + xx];
      for (let Jx = 0; Jx < rx; Jx++)
        for (let xx = 0; xx < Kx; xx++)
          for (let rx = 0; rx < Ox; rx++) {
            const tx = (Jx * Kx + xx) * Ox + rx,
              Sx = Hx[tx];
            if (1 === Sx) {
              let Hx = 0;
              for (const [Ox, Kx, hx] of UJ) {
                const tx = cx(rx + Ox, Jx + Kx, xx + hx);
                Hx += 1 === tx || 2 === tx ? 1 : 0
              }
              hx[tx] = ZJ + Math.min(Hx, bJ)
            } else if (3 === Sx) {
              const Hx = UJ.some((Hx => {
                let [Ox, Kx, hx] = Hx;
                return 1 === cx(rx + Ox, Jx + Kx, xx + hx)
              }));
              hx[tx] = Hx ? gJ : CJ
            } else 2 === Sx && (hx[tx] = kJ)
          }
      return hx
    }

    function vJ(xx) {
      return xx.fuelHeat <= xx.cooling && xx.fuelHeat <= xx.size ? "fuel" : xx.cooling <= xx.size ? "cooling" : "size"
    }
    const xt = eJ;

    function Ht(xx, Hx, Ox) {
      return Math.round(xx * Hx * Ox * 25e3 * (1 + .25 * (Math.min(xx, Hx, Ox) - 2)))
    }

    function Ot(xx) {
      return Math.max(0, Math.min(yx.f, xx))
    }

    function rt(xx, Hx, Ox) {
      const rx = Hx * Ot(Ox);
      return xx <= 0 ? 0 : rx > 0 ? Math.min(200, 100 * xx / rx) : 200
    }

    function Kt(xx, Hx) {
      const Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? pJ : 1;
      return Math.min(xx.fuelHeat * Ox, xx.cooling * Ot(Hx), xx.size * Ox)
    }

    function ht(xx) {
      return 2 + xx / 10
    }
    const ct = "buildAFactory2Game:";

    function Jt(xx) {
      var Hx;
      return null !== (Hx = xx.baf2RxMood) && void 0 !== Hx ? Hx : function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const Ox = [
          ["calm", 50],
          ["warm", xt],
          ["hot", lJ]
        ];
        for (const [rx, Kx] of Ox)
          if (xx < Kx + (rx === Hx ? 3 : 0)) return rx;
        return "alarm"
      }(xx.baf2RxHeat)
    }
    const tt = 120;

    function St(xx) {
      const Hx = xx.baf2RxState;
      if ("running" === Hx && xx.baf2RxHeat > lJ) return {
        label: `${ct}rxState_tooHot`,
        tone: "bad",
        fix: `${ct}rxFix_tooHot`
      };
      switch (Hx) {
        case "running":
          return {
            label: `${ct}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${ct}rxState_idle`, tone: "off", fix: `${ct}rxFix_idle`
          };
        case "scram":
          return {
            label: `${ct}rxState_scram`, tone: "off", fix: xx.baf2RxHeat < EJ ? `${ct}rxFix_scramCool` : `${ct}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${ct}rxState_${Hx}`, tone: "off", fix: `${ct}rxFix_${Hx}`
          };
        case "melted":
          return {
            label: `${ct}rxState_melted`, tone: "bad", fix: `${ct}rxFix_melted`
          };
        default:
          return {
            label: `${ct}rxState_${Hx}`, tone: "warn", fix: `${ct}rxFix_${Hx}`
          }
      }
    }

    function Dt(xx) {
      const [Hx, Ox, rx] = xx.baf2RxStats;
      return {
        fuelHeat: Hx,
        cooling: Ox * (xx.baf2RxCryo ? Math.max(1, Ot(xx.baf2RxWater / 100)) : 1),
        size: rx
      }
    }

    function ot(xx) {
      var Hx;
      const Ox = "idle" === xx.baf2RxState || "running" === xx.baf2RxState && xx.baf2RxHeat <= lJ || "scram" === xx.baf2RxState && xx.baf2RxHeat < EJ;
      if (0 === (xx.baf2RxFlags & aH) || !xx.baf2RxFormed || !Ox) return null;
      const {
        fuelHeat: rx,
        cooling: Kx,
        size: hx
      } = Dt(xx), cx = Math.min(rx, Kx, hx), Jx = vJ({
        fuelHeat: rx,
        cooling: Kx,
        size: hx
      }), tx = "cooling" === Jx && !0 === xx.baf2RxCryoOpen && !xx.baf2RxCryo, Sx = null !== (Hx = xx.baf2RxCells) && void 0 !== Hx ? Hx : "", Dx = ("fuel" === Jx || "cooling" === Jx && !0 === xx.baf2RxCryo) && Sx.length > 0 && !Sx.includes(String(0)), ox = tx ? "Cryo" : "scram" === xx.baf2RxState ? "Off" : "";
      return cx < 12e3 ? {
        key: `${ct}rxGrow_${Dx?"full":Jx}${ox}`,
        amount: cx
      } : null
    }

    function it(xx, Hx) {
      return xx[0] === Hx[0] && xx[1] === Hx[1] && xx[2] === Hx[2]
    }

    function Xt(xx) {
      return [...xx].sort(((xx, Hx) => Number(Hx[2] < Hx[1]) - Number(xx[2] < xx[1])))
    }

    function It(xx, Hx) {
      return Hx.some((Hx => {
        let [Ox, rx] = Hx;
        return !(rx <= 0) && ["edge", "cap", "wall", "inside"].some((Hx => Ox === hr(xx, Hx)))
      }))
    }

    function jt(xx, Hx, Ox) {
      const rx = xx.baf2RxFuel - xx.baf2RxPu > 0 ? Ox : 0;
      return {
        full: xx.baf2RxWaste > Hx - 3,
        fullInS: rx > 0 ? Math.max(0, Hx - xx.baf2RxWaste) / rx : null
      }
    }
    const Nt = {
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

    function At(xx) {
      return ft[xx]
    }
    const ft = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function Tt(xx) {
      let [Hx, Ox, rx] = xx;
      return Math.ceil(LJ(Hx, Ox, rx) * yx.r)
    }

    function Pt(xx, Hx) {
      return "battery" === xx ? Hx[0] * Hx[1] * Hx[2] : function(xx) {
        let [Hx, Ox, rx] = xx;
        return Hx * Ox * rx - Math.max(0, Hx - 2) * Math.max(0, Ox - 2) * Math.max(0, rx - 2)
      }(Hx) - 1
    }

    function zt(xx) {
      const Hx = Math.max(0, xx);
      if (Hx < 10) return String(Math.round(10 * Hx) / 10);
      if (Hx < 1e4) return Math.round(Hx).toLocaleString("en-US");
      if (Hx < 1e6) return `${Hx<1e5?(Math.floor(Hx/100)/10).toFixed(1):Math.floor(Hx/1e3)}k`;
      const Ox = Hx / 1e6;
      return `${Ox<10?(Math.floor(100*Ox)/100).toFixed(2):Ox<100?(Math.floor(10*Ox)/10).toFixed(1):Math.floor(Ox)}M`
    }

    function Wt(xx) {
      return xx <= 0 ? "0" : xx >= 10 ? String(Math.round(xx)) : xx.toFixed(xx >= 1 ? 1 : 2)
    }

    function Yt(xx) {
      const Hx = yO(xx, 0),
        Ox = yO(xx, ZO(xx) - 1);
      return {
        lo: [Math.min(Hx[0], Ox[0]), Math.min(Hx[1], Ox[1]), Math.min(Hx[2], Ox[2])],
        hi: [Math.max(Hx[0], Ox[0]) + 1, Math.max(Hx[1], Ox[1]) + 1, Math.max(Hx[2], Ox[2]) + 1]
      }
    }

    function Ft(xx, Hx, Ox) {
      const rx = [Hx[0] - xx[0], Hx[1] - xx[1], Hx[2] - xx[2]],
        Kx = [(xx[0] + Hx[0]) / 2, (xx[1] + Hx[1]) / 2, (xx[2] + Hx[2]) / 2],
        hx = [];
      for (let cx = 0; cx < 3; cx++) {
        const Jx = (cx + 1) % 3,
          tx = (cx + 2) % 3;
        for (const Sx of [xx[Jx], Hx[Jx]])
          for (const Dx of [xx[tx], Hx[tx]]) {
            const xx = [0, 0, 0],
              Hx = [Ox, Ox, Ox];
            xx[cx] = Kx[cx], Hx[cx] = rx[cx] + Ox, xx[Jx] = Sx, xx[tx] = Dx, hx.push([xx, Hx])
          }
      }
      return hx
    }
    const ut = "buildAFactory2Game:",
      dt = [`${ut}colNorth`, `${ut}colEast`, `${ut}colSouth`, `${ut}colWest`];

    function Gt(xx, Hx) {
      const [Ox, rx, Kx] = xx.baf2ColAt;
      return `baf2col ${Ox} ${rx} ${Kx} ${Hx}`
    }

    function bt(xx) {
      return function(xx) {
        if (!Number.isFinite(xx)) return "";
        const Hx = Math.max(1, Math.round(xx));
        if (Hx < 60) return `${Hx}s`;
        const Ox = Hx % 60;
        return 0 === Ox ? Hx / 60 + "m" : `${Math.floor(Hx/60)}m ${Ox}s`
      }(function(xx) {
        const Hx = cr.FOCUS_BY_LASERS[Math.max(0, Math.min(4, xx))];
        return Hx > 0 ? cr.NOVA_FOCUS / Hx : 1 / 0
      }(xx))
    }

    function Mt(xx) {
      const Hx = Math.abs(Math.round(xx));
      return Hx < 1e3 ? Math.round(xx).toLocaleString("en-US") : Hx < 1e6 ? `${Hx<1e5?(xx/1e3).toFixed(1).replace(/\.0$/,""):Math.round(xx/1e3)}k` : `${(xx/1e6).toFixed(Hx<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Qt(xx, Hx, Ox) {
      if (ir(Hx) >= 0) {
        const Hx = function(xx, Hx) {
          return xx.find((xx => {
            let {
              focus: Ox
            } = xx;
            return Ox[0] === Hx[0] && Ox[2] === Hx[2] && (Hx[1] === Ox[1] || Hx[1] === Ox[1] - 1)
          }))
        }(xx, Ox);
        if (!Hx) return null;
        const Kx = function(xx) {
          let Hx = 0,
            Ox = 0;
          for (let rx = 0; rx < 4; rx++) Hx += xx.laser[rx] ? 1 : 0, Ox += xx.live[rx] ? 1 : 0;
          return {
            lasers: Hx,
            live: Ox,
            focusPerS: cr.FOCUS_BY_LASERS[Ox],
            drawPerS: cr.LASER_DRAW * Ox
          }
        }({
          laser: Hx.lasers,
          live: Hx.live
        });
        if (0 === Kx.lasers || "noLasers" === Hx.state) return {
          key: `${ut}lookColNoLasers`
        };
        if (0 === Kx.live) return {
          key: `${ut}lookColOff_blocked`
        };
        if (!(Hx.on && Kx.live > 0) && ("running" !== (rx = Hx.state) && "slowed" !== rx)) return {
          key: `${ut}lookColOff_${Hx.state}`
        };
        if (Kx.live < Kx.lasers) return {
          key: `${ut}lookColLasersSome`,
          params: {
            lasers: String(Kx.lasers),
            live: String(Kx.live)
          }
        };
        const hx = Hx.open.filter(Boolean).length;
        return hx < 4 ? {
          key: `${ut}lookColLasersSpots`,
          params: {
            live: String(Kx.live),
            spots: String(hx),
            time: bt(Kx.live)
          }
        } : {
          key: `${ut}lookColLasers`,
          params: {
            live: String(Kx.live),
            time: bt(Kx.live)
          }
        }
      }
      var rx;
      if (!Xr(Hx)) return null;
      const Kx = function(xx, Hx) {
        for (const Ox of xx) {
          const xx = Ar(Ox.focus, [Hx[0], Hx[1], Hx[2]]);
          if (xx && xx.Wt === cr.LASER_D && Ox.lasers[xx.dir]) return {
            entry: Ox,
            dir: xx.dir
          }
        }
        return null
      }(xx, Ox);
      if (!Kx) return {
        key: `${ut}lookLaserNoCollider`
      };
      const {
        entry: hx,
        dir: cx
      } = Kx;
      return hx.open[cx] ? hx.live[cx] ? {
        key: hx.on ? `${ut}lookLaserFiring` : `${ut}lookLaserReady`
      } : {
        key: `${ut}lookLaserBlocked`
      } : {
        key: `${ut}lookLaserClosed`
      }
    }

    function mt(xx, Hx) {
      const Ox = [];
      for (let rx = 1; rx < cr.LASER_D; rx++) xx & 1 << Hx * (cr.LASER_D - 1) + rx - 1 && Ox.push(rx);
      return Ox
    }
    const st = {
      firing: `${ut}colSlotFiring`,
      ready: `${ut}colSlotReady`,
      blocked: `${ut}colSlotBlocked`,
      empty: `${ut}colSlotEmpty`,
      closed: `${ut}colSlotClosed`
    };

    function nt(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const hx = rK(xx),
        cx = rK(Hx),
        Jx = rK(Ox),
        tx = Jx.filter(Boolean).length,
        Sx = hx.filter(Boolean).length,
        Dx = [0, 1, 2, 3].map((xx => cx[xx] ? hx[xx] ? Jx[xx] ? rx ? "firing" : "ready" : "blocked" : (xx => mt(Kx, xx).length > 0)(xx) ? "blocked" : "empty" : "closed")),
        ox = Dx.indexOf("blocked"),
        ix = ox < 0 && Sx > 0 ? Dx.indexOf("empty") : -1;
      return Dx.map(((xx, Hx) => {
        const Ox = Hx === ox ? {
          key: `${ut}colSlotClear`
        } : Hx === ix ? {
          key: `${ut}colSlotAdd`,
          params: {
            time: bt(Math.min(4, tx + 1))
          }
        } : null;
        return {
          dir: Hx,
          tone: xx,
          title: {
            key: "blocked" !== xx || hx[Hx] ? st[xx] : `${ut}colSlotGap`,
            keys: {
              dir: dt[Hx]
            }
          },
          hint: Ox
        }
      }))
    }

    function lt(xx) {
      var Hx;
      return "noPower" === xx.baf2ColState && xx.baf2ColRxState ? St({
        baf2RxState: xx.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (Hx = xx.baf2ColRxHeat) && void 0 !== Hx ? Hx : 0
      }) : null
    }

    function et(xx) {
      const Hx = rK(xx.baf2ColSpots).filter(Boolean).length,
        Ox = rK(xx.baf2ColLive);
      let rx = 0,
        Kx = 0;
      return rK(xx.baf2ColLasers).forEach(((xx, Hx) => {
        xx && (rx++, Kx += Ox[Hx] ? 0 : 1)
      })), Kx > 0 ? {
        key: `${ut}colSubSome`,
        params: {
          blocked: String(Kx),
          lasers: String(rx)
        }
      } : Hx < 4 ? {
        key: `${ut}colSubSpots`,
        params: {
          lasers: String(rx),
          spots: String(Hx)
        }
      } : {
        key: `${ut}colSub`,
        params: {
          lasers: String(rx)
        }
      }
    }

    function pt(xx) {
      const Hx = lt(xx);
      if ("idle" === xx.baf2ColRxState && Hx) return {
        key: `${ut}colState_noPowerIdle`
      };
      if (Hx) return {
        key: `${ut}colState_noPowerReactor`,
        keys: {
          state: Hx.label
        }
      };
      if ("noInput" !== xx.baf2ColState) return {
        key: `${ut}colState_${xx.baf2ColState}`
      };
      const Ox = String(Math.max(0, cr.NOVA_SA - xx.baf2ColSa)),
        rx = String(Math.max(0, cr.NOVA_GD - xx.baf2ColGd));
      return "0" !== Ox && "0" !== rx ? {
        key: `${ut}colState_noInput`,
        params: {
          sa: Ox,
          gd: rx
        }
      } : "0" !== Ox ? {
        key: `${ut}colState_noStarAlloy`,
        params: {
          sa: Ox
        }
      } : "0" !== rx ? {
        key: `${ut}colState_noGlowDust`,
        params: {
          gd: rx
        }
      } : {
        key: `${ut}colState_running`
      }
    }

    function Et(xx) {
      return xx.baf2ColP < 0 ? `${ut}colNext` : function(xx) {
        const Hx = xx.baf2ColState;
        return xx.baf2ColP >= 0 && ("blocked" === Hx || "noLasers" === Hx || "noPower" === Hx)
      }(xx) ? `${ut}colStalled` : null === Rt(xx) ? `${ut}colMaking` : `${ut}colNovaIn`
    }

    function Rt(xx) {
      if (xx.baf2ColP < 0 || xx.baf2ColWant <= 0) return null;
      const Hx = xx.baf2ColFocusPerS * Math.min(1, xx.baf2ColDraw / xx.baf2ColWant);
      return Hx > 0 ? Math.max(0, cr.NOVA_FOCUS - xx.baf2ColP) / Hx : null
    }

    function Ut(xx, Hx) {
      const Ox = [];
      for (let rx = 1; rx <= 3; rx++) {
        const Kx = [xx[0], xx[1] - rx, xx[2]];
        if (!Hx(Kx)) return Ox;
        Ox.push(Kx)
      }
      return []
    }

    function qt(xx, Hx) {
      const Ox = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let rx = 0; rx < 4; rx++) {
        const Kx = rx,
          hx = Nr(xx.focus, Kx, cr.LASER_D);
        if (xx.lasers[rx] || !xx.open[rx] || !Hx(hx)) continue;
        const cx = [];
        for (let Ox = 1; Ox < cr.LASER_D; Ox++) {
          const rx = Nr(xx.focus, Kx, Ox);
          Hx(rx) || cx.push(rx)
        }
        Ox.supports.push(...Ut(hx, Hx)), 0 === cx.length ? Ox.free.push(hx) : (Ox.blocked.push(hx), Ox.gaps.push(...cx))
      }
      return Ox
    }
    const Lt = cr.LASER_D - .25,
      Vt = 4,
      wt = 2,
      Bt = 16;
    const Zt = {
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
        blendMode: uJ.c.Standard,
        soft: !0
      },
      gt = {
        green: Zt,
        pink: {
          ...Zt,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function Ct(xx, Hx) {
      const Ox = {
        ...Hx.params
      };
      for (const [Kx, hx] of Object.entries(null !== (rx = Hx.keys) && void 0 !== rx ? rx : {})) {
        var rx;
        Ox[Kx] = xx(hx)
      }
      return Ox
    }
    const kt = "buildAFactory2Game:",
      yt = 2 * cr.LASER_D + 1,
      vt = cr.LASER_D;

    function xS(xx) {
      return xx(`${kt}colFocusTip`, {
        need: Mt(cr.NOVA_FOCUS)
      })
    }

    function HS(xx, Hx) {
      return xx(Hx.key, Ct(xx, Hx))
    }

    function OS(xx) {
      const Hx = xx.getStatus();
      return {
        status: Hx,
        entry: Hx ? xx.entryAtRoot(Hx.baf2ColAt) : void 0
      }
    }

    function rS(xx, Hx) {
      return {
        left: 100 * (vt + xx) / yt + "%",
        top: 100 * (vt + Hx) / yt + "%"
      }
    }

    function KS(xx) {
      let {
        status: Hx,
        entry: Ox
      } = xx;
      const rx = rK(Hx.baf2ColLasers),
        Kx = rK(Hx.baf2ColSpots),
        hx = rK(Hx.baf2ColLive),
        cx = !0 === (null === Ox || void 0 === Ox ? void 0 : Ox.on),
        Jx = cr.LASER_D,
        tx = [];
      for (let Xx = 0; Xx < 4; Xx++) {
        const [xx, , Hx] = jr[Xx];
        if (hx[Xx]) {
          const Ox = 100 * (Jx - 1) / yt,
            rx = xx + Hx > 0 ? 100 * (vt + 1) / yt : 100 * (vt - (Jx - 1)) / yt,
            Kx = 100 * (vt + .35) / yt,
            hx = 30 / yt,
            Sx = 0 !== xx ? {
              left: `${rx}%`,
              width: `${Ox}%`,
              top: `${Kx}%`,
              height: `${hx}%`
            } : {
              top: `${rx}%`,
              height: `${Ox}%`,
              left: `${Kx}%`,
              width: `${hx}%`
            };
          tx.push((0, Ah.jsx)("i", {
            className: aK()("Baf2ColDiagramBeam", {
              Off: !cx
            }),
            style: Sx
          }, `beam${Xx}`))
        }
        const Ox = rx[Xx] ? "Baf2ColDiagramLaser" : Kx[Xx] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        tx.push((0, Ah.jsx)("i", {
          className: Ox,
          style: rS(xx * Jx, Hx * Jx)
        }, `spot${Xx}`))
      }
      for (let Xx = 0; Xx < 4; Xx++) {
        if (rx[Xx] || !Kx[Xx]) continue;
        const [xx, , Ox] = jr[Xx];
        for (const rx of mt(null !== (Sx = Hx.baf2ColGaps) && void 0 !== Sx ? Sx : 0, Xx)) {
          var Sx;
          tx.push((0, Ah.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: rS(xx * rx, Ox * rx)
          }, `gap${Xx},${rx}`))
        }
      }
      for (const [Xx, , Ix] of null !== (Dx = null === Ox || void 0 === Ox ? void 0 : Ox.blockers) && void 0 !== Dx ? Dx : []) {
        var Dx, ox, ix;
        const xx = Xx - (null !== (ox = null === Ox || void 0 === Ox ? void 0 : Ox.focus[0]) && void 0 !== ox ? ox : 0),
          Hx = Ix - (null !== (ix = null === Ox || void 0 === Ox ? void 0 : Ox.focus[2]) && void 0 !== ix ? ix : 0);
        tx.push((0, Ah.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: rS(xx, Hx)
        }, `block${xx},${Hx}`))
      }
      return (0, Ah.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [tx, (0, Ah.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function hS(xx) {
      let {
        status: Hx
      } = xx;
      const {
        t: Ox
      } = (0, YK.D)(), rx = rK(Hx.baf2ColLive).filter(Boolean).length;
      return (0, Ah.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, Ah.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: xS(Ox),
          children: Ox(`${kt}colLadder`)
        }), (0, Ah.jsx)("ul", {
          children: [1, 2, 3, 4].map((xx => (0, Ah.jsx)("li", {
            className: aK()({
              On: xx === rx
            }),
            children: Ox(`${kt}colLadderChip`, {
              lasers: String(xx),
              time: bt(xx)
            })
          }, xx)))
        })]
      })
    }

    function cS(xx) {
      let {
        item: Hx,
        UJ: Ox,
        need: rx,
        cap: Kx
      } = xx;
      const {
        t: hx
      } = (0, YK.D)(), cx = Math.min(Ox, rx);
      return (0, Ah.jsxs)("li", {
        className: aK()("Baf2ColTile", {
          Short: Ox < rx
        }),
        children: [(0, Ah.jsx)(JS, {
          item: Hx
        }), (0, Ah.jsx)("b", {
          className: "Baf2ColTileValue",
          children: hx(`${kt}colOutOf`, {
            amount: String(cx),
            cap: String(rx)
          })
        }), (0, Ah.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, Ah.jsx)("i", {
            style: {
              width: 100 * cx / rx + "%"
            }
          })
        }), Ox > rx && (0, Ah.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: hx(`${kt}colIntakeHeld`, {
            amount: String(Ox),
            cap: String(Kx)
          })
        })]
      })
    }

    function JS(xx) {
      let {
        item: Hx
      } = xx;
      const {
        t: Ox
      } = (0, YK.D)();
      return (0, Ah.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, Ah.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, Ah.jsx)(uK.b, {
            itemName: Hx,
            amount: 0
          })
        }), (0, Ah.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, yK.e)(Ox, Hx)
        })]
      })
    }

    function tS(xx) {
      switch (xx.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function SS(xx) {
      var Hx, Ox, Kx;
      let {
        store: hx,
        close: cx
      } = xx;
      const {
        t: Jx
      } = (0, YK.D)(), tx = mc(), {
        status: Sx,
        entry: Dx
      } = function(xx) {
        const [Hx, Ox] = (0, rx.useState)((() => OS(xx)));
        return (0, rx.useEffect)((() => (Ox(OS(xx)), xx.subscribe((() => {
          Ox(OS(xx))
        })))), [xx]), Hx
      }(hx), [ox, ix] = (0, rx.useState)(null), Xx = null === Sx || void 0 === Sx ? void 0 : Sx.baf2ColHold;
      (0, rx.useEffect)((() => {
        ix(null)
      }), [Xx]);
      const Ix = (0, rx.useRef)({
          p: -1,
          n: 0
        }),
        jx = null !== (Hx = null === Sx || void 0 === Sx ? void 0 : Sx.baf2ColP) && void 0 !== Hx ? Hx : -1;
      jx < Ix.current.p && Ix.current.n++, Ix.current.p = jx;
      const Nx = (0, rx.useRef)(null),
        [Ax] = (0, rx.useState)((() => {
          return (xx = hx.heldAtOpen()) === Sr || xx === Dr ? {
            key: `${ut}colBeltItIn`,
            item: xx
          } : null;
          var xx
        }));
      if (!Sx) return null;
      const fx = Sx.baf2ColMember,
        Tx = Sx.baf2ColP >= 0,
        ax = function(xx, Hx) {
          if (xx.baf2ColP >= 0 && xx.baf2ColDraw > 0) {
            const Hx = xx.baf2ColWant > 0 ? Math.min(1, xx.baf2ColDraw / xx.baf2ColWant) : 0;
            return {
              focus: xx.baf2ColFocusPerS * Hx,
              draw: xx.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === xx.baf2ColState && Hx && Hx.draw > 0 ? {
            ...Hx,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(Sx, Nx.current);
      Nx.current = ax.draw > 0 ? ax : null;
      const Px = "slowed" === Sx.baf2ColState || "noPower" === Sx.baf2ColState,
        zx = Rt(Sx),
        Wx = null !== ox && void 0 !== ox ? ox : Sx.baf2ColHold,
        Yx = function(xx) {
          var Hx, Ox;
          return "idle" === xx.baf2ColRxState ? null : null !== (Hx = null === (Ox = lt(xx)) || void 0 === Ox ? void 0 : Ox.fix) && void 0 !== Hx ? Hx : null
        }(Sx),
        Fx = null === Yx && null === Ax ? function(xx) {
          var Hx;
          const Ox = xx.baf2ColSentTo;
          if (!Ox) return null;
          const rx = null !== (Hx = xx.baf2ColSentHeld) && void 0 !== Hx ? Hx : null;
          return {
            key: null === rx ? `${ut}colNovaSentToMachine` : `${ut}colNovaSentTo`,
            target: Ox,
            UJ: rx
          }
        }(Sx) : null,
        ux = Tx ? Jx(`${kt}colFocusOf`, {
          focus: Mt(Sx.baf2ColP),
          need: Mt(cr.NOVA_FOCUS)
        }) : null;
      return (0, Ah.jsx)(Xc.e, {
        close: cx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, Ah.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, Ah.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ah.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, Ah.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Ah.jsx)(uK.b, {
                  itemName: Jr,
                  amount: 0
                })
              }), (0, Ah.jsxs)("div", {
                children: [(0, Ah.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, yK.e)(Jx, Jr)
                }), (0, Ah.jsx)("p", {
                  children: HS(Jx, et(Sx))
                })]
              })]
            }), (0, Ah.jsx)(Ic.j, {
              onClick: cx
            })]
          }), (0, Ah.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, Ah.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, Ah.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, Ah.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Jx(Et(Sx), {
                    time: null === zx ? "" : jh(Jx, zx)
                  })
                }), (0, Ah.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, Ah.jsx)("i", {
                    style: {
                      width: (Tx ? 100 * Sx.baf2ColP / cr.NOVA_FOCUS : 0) + "%"
                    }
                  }, Ix.current.n)
                }), (0, Ah.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, Ah.jsxs)("span", {
                    title: xS(Jx),
                    children: [(0, Ah.jsx)("b", {
                      children: Mt(ax.focus)
                    }), " ", Jx(`${kt}colFocusPerS`)]
                  }), (0, Ah.jsxs)("span", {
                    className: aK()("Baf2ColDraw", {
                      Short: Px
                    }),
                    children: [(0, Ah.jsx)(FK.e, {
                      name: "bolt"
                    }), Px ? Jx(`${kt}colDrawOf`, {
                      draw: Mt(Sx.baf2ColDraw),
                      want: Mt(Sx.baf2ColWant)
                    }) : Jx(`${kt}colPowerPerS`, {
                      rate: Mt(ax.draw)
                    })]
                  }), null !== ux && (0, Ah.jsx)("span", {
                    className: "Soft",
                    children: ux
                  })]
                })]
              }), (0, Ah.jsx)("p", {
                className: aK()("Baf2ColState", tS(Sx)),
                children: HS(Jx, pt(Sx))
              }), null !== Yx && (0, Ah.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Jx(Yx)
              }), null === Yx && null !== Ax && (0, Ah.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Jx(Ax.key, {
                  item: (0, yK.e)(Jx, Ax.item)
                })
              }), Fx && (0, Ah.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Jx(Fx.key, {
                  target: (0, yK.e)(Jx, Fx.target),
                  amount: String(null !== (Ox = Fx.UJ) && void 0 !== Ox ? Ox : 0)
                })
              }), (0, Ah.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, Ah.jsx)(cS, {
                  item: Sr,
                  UJ: Sx.baf2ColSa,
                  need: cr.NOVA_SA,
                  cap: cr.SA_CAP
                }), (0, Ah.jsx)(cS, {
                  item: Dr,
                  UJ: Sx.baf2ColGd,
                  need: cr.NOVA_GD,
                  cap: cr.GD_CAP
                }), (0, Ah.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, Ah.jsx)(JS, {
                    item: "Nova Matter"
                  }), (0, Ah.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Jx(`${kt}colNovaHeld`, {
                      amount: String(Sx.baf2ColOut),
                      cap: String(cr.OUT_CAP)
                    })
                  }), fx && (0, Ah.jsx)(Ic.l, {
                    className: "Baf2ColTake",
                    disabled: 0 === Sx.baf2ColOut,
                    onClick: () => {
                      tx.send(Gt(Sx, "take"))
                    },
                    children: Jx(`${kt}colTake`)
                  })]
                })]
              }), fx && (0, Ah.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": Wx,
                className: aK()("Baf2ColHold", {
                  On: Wx
                }),
                onClick: xx => {
                  xx.detail > 0 && xx.currentTarget.blur(), ix(!Wx), tx.send(Gt(Sx, "hold " + (Wx ? 0 : 1)))
                },
                children: [(0, Ah.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, Ah.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, Ah.jsx)("b", {
                    children: Jx(`${kt}colHold`)
                  }), (0, Ah.jsx)("span", {
                    children: Jx(`${kt}colHoldNote`)
                  })]
                })]
              })]
            }), (0, Ah.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, Ah.jsx)(KS, {
                status: Sx,
                entry: Dx
              }), (0, Ah.jsx)("ul", {
                className: "Baf2ColSlots",
                children: nt(Sx.baf2ColLasers, Sx.baf2ColSpots, Sx.baf2ColLive, ax.beamsOn, null !== (Kx = Sx.baf2ColGaps) && void 0 !== Kx ? Kx : 0).map((xx => (0, Ah.jsxs)("li", {
                  className: xx.tone,
                  children: [(0, Ah.jsx)("b", {
                    children: HS(Jx, xx.title)
                  }), null !== xx.hint && (0, Ah.jsx)("span", {
                    children: HS(Jx, xx.hint)
                  })]
                }, xx.dir)))
              }), (0, Ah.jsx)(hS, {
                status: Sx
              })]
            })]
          })]
        })
      })
    }
    const DS = "buildAFactory2Game:",
      oS = 36e5,
      iS = 864e5;

    function XS(xx, Hx, Ox) {
      return Math.max(0, Math.ceil((xx + Hx - Math.max(Ox, xx)) / 1e3))
    }

    function IS(xx) {
      return xx.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function jS(xx) {
      return "Homestead" === xx
    }

    function NS(xx) {
      return function(xx) {
        let Hx = 0;
        for (const Ox of xx) {
          const xx = /^Island ([1-9]\d{0,5})$/.exec(Ox);
          xx && (Hx = Math.max(Hx, Number(xx[1])))
        }
        return `Island ${Hx+1}`
      }(xx.map((xx => xx.baf2IslandName)))
    }

    function AS(xx, Hx) {
      return function(xx) {
        return `${DS}islandsBlocked${xx[0].toUpperCase()}${xx.slice(1)}`
      }("degraded" === xx && 0 === Hx ? "stuck" : xx)
    }

    function fS(xx) {
      return xx.filter((xx => {
        var Hx;
        return !xx.baf2IslandActive && void 0 === xx.baf2IslandUnreadable && void 0 === (null === (Hx = xx.baf2IslandCoop) || void 0 === Hx ? void 0 : Hx.baf2CoopState)
      })).length
    }

    function TS(xx) {
      return "coopMoving" === xx || "coopUnreachable" === xx
    }

    function aS(xx, Hx) {
      const Ox = Hx > 0;
      return {
        change: null === xx && !Ox,
        switch: (null === xx || "degraded" === xx || TS(xx)) && !Ox,
        rename: "loading" !== xx && "degraded" !== xx && "stuck" !== xx
      }
    }

    function PS(xx, Hx) {
      return void 0 === xx || "corrupt" === xx && Hx
    }
    const zS = Fc;

    function WS(xx, Hx, Ox) {
      if (null !== xx && void 0 !== xx && xx.untilGone) {
        var rx;
        return !("dismiss" === xx.untilGone && void 0 === (null === (rx = Hx.baf2IslandCoop) || void 0 === rx ? void 0 : rx.baf2CoopState)) && Ox - xx.atMs < 32500
      }
      return void 0 !== xx && Ox - xx.atMs < zS && Hx.baf2IslandName === xx.from
    }
    const YS = Fc;

    function FS(xx) {
      return "core" === (null === xx || void 0 === xx ? void 0 : xx.kind) ? xx.core : "islands" === (null === xx || void 0 === xx ? void 0 : xx.kind) ? xx.backToCore : void 0
    }

    function uS(xx) {
      return `\0${xx}\0`
    }

    function dS(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const rx = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const hx of Object.keys(Ox)) rx[hx] = uS(hx);
      let Kx = Object.keys(rx).length > 0 ? xx(Hx, rx) : xx(Hx);
      for (const [hx, cx] of Object.entries(Ox)) Kx = Kx.split(uS(hx)).join(cx);
      return Kx
    }

    function GS(xx, Hx) {
      return xx ? Hx ? "enabled" : "disabled" : "hidden"
    }
    const bS = {
      removed: `${DS}islandsCoopRemoved`,
      deleted: `${DS}islandsCoopDeleted`,
      notReady: `${DS}islandsCoopNotReady`,
      gone: `${DS}islandsCoopGone`
    };

    function MS(xx) {
      var Hx;
      return "member" !== (null === (Hx = xx.baf2IslandCoop) || void 0 === Hx ? void 0 : Hx.baf2CoopRole) && "newer" !== xx.baf2IslandUnreadable
    }

    function QS(xx, Hx, Ox, rx, Kx, hx) {
      const cx = xx.baf2IslandActive,
        Jx = xx.baf2IslandUnreadable,
        tx = xx.baf2IslandCoop,
        Sx = function(xx, Hx, Ox) {
          return {
            switch: xx.switch && void 0 === Hx,
            delete: xx.change && PS(Hx, Ox)
          }
        }(Hx, Jx, rx),
        Dx = cx && void 0 !== tx && void 0 === tx.baf2CoopState && "coopUnreachable" === hx,
        ox = {
          switch: GS((!cx || Dx) && void 0 === Jx, Dx || Sx.switch),
          switchLabel: Dx ? "tryAgain" : "switch",
          rename: GS(!0, Hx.rename),
          delete: GS(!cx, Sx.delete),
          deleteWaits: !cx && PS(Jx, rx),
          people: GS(void 0 !== xx.baf2IslandInvitable || Kx && cx && void 0 === Jx && void 0 === tx, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        ix = !cx && Sx.delete;
      if (void 0 === tx) return Ox ? {
        ...ox,
        delete: GS(!cx, !1),
        deleteWaits: !1,
        note: ix ? {
          key: `${DS}islandsCoopKeepOwn`
        } : null
      } : ox;
      const Xx = tx.baf2CoopState,
        Ix = tx.baf2CoopMembers.length > 1,
        jx = {
          ...ox,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Xx && "member" === tx.baf2CoopRole) return {
        ...jx,
        dismiss: GS(!0, Hx.rename),
        note: {
          key: bS[Xx],
          names: {
            owner: tx.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Xx) {
        let xx = {
          key: `${DS}islandsCoopOwnLost`
        };
        return ix && Ix ? xx = {
          key: `${DS}islandsCoopDeleteMembers`
        } : ix && Ox && (xx = {
          key: `${DS}islandsCoopKeepOwn`
        }), {
          ...jx,
          delete: GS(!cx, Sx.delete && !Ix && !Ox),
          deleteWaits: ox.deleteWaits && !Ix && !Ox,
          note: xx
        }
      }
      if ("member" === tx.baf2CoopRole) return {
        ...ox,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: GS(!0, cx ? Hx.switch : Hx.rename)
      };
      const Nx = tx.baf2CoopManageHere;
      let Ax = null;
      var fx;
      Nx || cx ? ix && Ix ? Ax = {
        key: `${DS}islandsCoopDeleteMembers`
      } : ix && Ox && (Ax = {
        key: `${DS}islandsCoopKeepOwn`
      }) : Ax = {
        key: null !== (fx = tx.baf2CoopLeft) && void 0 !== fx && fx.length ? `${DS}islandsCoopManageThereClaim` : `${DS}islandsCoopManageThere`
      };
      return {
        ...ox,
        rename: GS(!0, Hx.rename && Nx),
        delete: GS(!cx, Sx.delete && !Ix && !Ox),
        deleteWaits: ox.deleteWaits && !Ix && !Ox,
        people: "enabled",
        peopleLabel: "players",
        unshare: GS(Nx && cx && !Ix, Hx.change),
        remove: Nx,
        note: Ax
      }
    }

    function mS(xx) {
      var Hx;
      const Ox = xx.baf2IslandCoop;
      if ("owner" !== (null === Ox || void 0 === Ox ? void 0 : Ox.baf2CoopRole) || void 0 !== Ox.baf2CoopState || null === (Hx = Ox.baf2CoopLeft) || void 0 === Hx || !Hx.length) return null;
      const rx = xx.baf2IslandActive && Ox.baf2CoopManageHere;
      return {
        left: Ox.baf2CoopLeft,
        claim: rx,
        goThere: !rx && Ox.baf2CoopManageHere
      }
    }

    function sS(xx) {
      return xx.baf2CoopMembers.length >= xx.baf2CoopMax
    }

    function nS(xx, Hx, Ox) {
      return void 0 !== xx && Hx < xx.answer && Ox - xx.atMs < zS
    }
    const lS = "buildAFactory2Game:";

    function eS(xx, Hx) {
      return {
        onKeyDown: Ox => {
          Ox.stopPropagation(), Ox.nativeEvent.isComposing || 229 === Ox.nativeEvent.keyCode || ("Enter" === Ox.key ? (Ox.preventDefault(), xx()) : "Escape" === Ox.key && (Ox.preventDefault(), Hx()))
        }
      }
    }

    function pS(xx) {
      return {
        onKeyDown: Hx => {
          "Escape" !== Hx.key || Hx.nativeEvent.isComposing || (Hx.preventDefault(), Hx.stopPropagation(), xx())
        }
      }
    }

    function ES(xx) {
      xx.currentTarget.select()
    }

    function RS(xx, Hx) {
      (0, rx.useEffect)((() => {
        var Ox;
        xx && (null === (Ox = Hx.current) || void 0 === Ox || Ox.scrollIntoView({
          block: "nearest"
        }))
      }), [xx, Hx])
    }

    function US(xx) {
      const [Hx, Ox] = (0, rx.useState)(null);
      return (0, rx.useEffect)((() => {
        const Hx = document.querySelector(".UiRequests"),
          rx = xx.current;
        if (!Hx || !rx || "undefined" === typeof ResizeObserver) return;
        const Kx = () => {
          const xx = Hx.getBoundingClientRect(),
            Kx = rx.getBoundingClientRect(),
            hx = rx.parentElement,
            cx = hx && parseFloat(getComputedStyle(hx).paddingTop) || 0,
            Jx = function(xx, Hx, Ox, rx) {
              if (!xx || xx.height <= 0 || xx.right <= Hx.left || xx.left >= Hx.right) return null;
              const Kx = Math.max(rx, xx.bottom + 8);
              return {
                marginTop: Math.round(Kx - rx),
                maxHeight: Math.max(0, Math.floor(Ox - Kx - rx))
              }
            }(xx, Kx, window.innerHeight, cx);
          Ox((xx => (null === xx || void 0 === xx ? void 0 : xx.marginTop) === (null === Jx || void 0 === Jx ? void 0 : Jx.marginTop) && (null === xx || void 0 === xx ? void 0 : xx.maxHeight) === (null === Jx || void 0 === Jx ? void 0 : Jx.maxHeight) ? xx : Jx))
        };
        Kx();
        const hx = new ResizeObserver(Kx);
        return hx.observe(Hx), window.addEventListener("resize", Kx), () => {
          hx.disconnect(), window.removeEventListener("resize", Kx)
        }
      }), [xx]), Hx
    }

    function qS() {
      (0, rx.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function LS(xx) {
      (0, rx.useEffect)((() => {
        var Hx;
        null === (Hx = xx.current) || void 0 === Hx || Hx.focus()
      }), [xx])
    }

    function VS(xx) {
      const [Hx, Ox] = (0, rx.useState)(Date.now);
      return (0, rx.useEffect)((() => {
        const Hx = window.setInterval((() => {
          Ox(Date.now())
        }), xx);
        return () => {
          window.clearInterval(Hx)
        }
      }), [xx]), Hx
    }

    function wS(xx) {
      let {
        tier: Hx,
        t: Ox
      } = xx;
      const {
        kind: rx,
        short: Kx
      } = Nx(Hx), hx = Xx(Hx, Ix), cx = Ox(`${lS}${hx.key}`, {
        ...hx.params,
        name: Ox(`${lS}${Ax(Hx).nameKey}`)
      });
      return (0, Ah.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, Ah.jsx)("span", {
          className: aK()("Baf2IslandTierPip", {
            Stage: "tier" !== rx
          }),
          "aria-hidden": "true",
          children: Kx
        }), cx]
      })
    }

    function BS(xx) {
      let {
        note: Hx,
        className: Ox,
        t: rx
      } = xx;
      return (0, Ah.jsx)("p", {
        className: aK()("Baf2IslandNote", Ox),
        children: dS(rx, Hx.key, Hx.names, Hx.params)
      })
    }
    const ZS = "buildAFactory2Game:";

    function gS(xx) {
      let {
        message: Hx,
        arrivedAtMs: Ox,
        close: Kx,
        leave: hx
      } = xx;
      const cx = mc(),
        {
          t: Jx
        } = (0, YK.D)(),
        tx = VS(1e3),
        Sx = (0, rx.useRef)(null);
      qS(), (0, rx.useEffect)((() => {
        var xx;
        null === (xx = Sx.current) || void 0 === xx || xx.focus()
      }), []);
      const Dx = XS(Ox, Hx.baf2TransferInMs, tx),
        ox = Ox + Hx.baf2TransferInMs - 1e3,
        [ix, Xx] = (0, rx.useState)(null);
      (0, rx.useEffect)((() => {
        const xx = window.setTimeout((() => {
          Xx(ox)
        }), Math.max(0, ox - Date.now()));
        return () => {
          window.clearTimeout(xx)
        }
      }), [ox]);
      const Ix = ix === ox || tx >= ox,
        jx = Hx.baf2TransferIsland,
        Nx = Hx.baf2TransferOwner;
      return (0, Ah.jsx)(Xc.e, {
        close: Kx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Ah.jsxs)("section", {
          ref: Sx,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, Ah.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ah.jsxs)("div", {
              children: [(0, Ah.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Nx ? dS(Jx, `${ZS}islandsTransferOwn`, {
                  island: jx
                }) : dS(Jx, `${ZS}islandsTransfer`, {
                  island: jx,
                  owner: Nx
                })
              }), (0, Ah.jsx)("p", {
                children: Ix ? Jx(`${ZS}islandsTransferNow`) : Jx(`${ZS}islandsTransferIn`, {
                  time: jh(Jx, Dx)
                })
              })]
            }), (0, Ah.jsx)(Ic.j, {
              ariaLabel: Jx(`${ZS}islandsClose`),
              onClick: Kx
            })]
          }), !Ix && (0, Ah.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, Ah.jsx)("p", {
              className: "Baf2TransferNote",
              children: Jx(`${ZS}islandsTransferNote`)
            }), (0, Ah.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, Ah.jsx)(Ic.g, {
                onClick: () => {
                  cx.send("baf2coopstay"), hx()
                },
                children: Jx(`${ZS}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var CS = Ox(1770),
      kS = Ox(1301),
      yS = Ox.n(kS);
    const vS = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const xD = "buildAFactory2Game:",
      HD = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function OD(xx, Hx, Ox) {
      return void 0 === Hx ? Ox : "string" === typeof Hx ? Hx : Array.isArray(Hx) ? Hx.map((Hx => "string" === typeof Hx ? Hx : "translationKey" in Hx ? xx(Hx.translationKey) : "")).join("") : xx(Hx.translationKey)
    }

    function rD(xx) {
      const Hx = {};
      for (const [Ox, rx] of Object.entries(null !== xx && void 0 !== xx ? xx : {})) Hx[Ox] = rx < 0 ? Ih(rx) : rx.toLocaleString("en-US");
      return Hx
    }

    function KD(xx, Hx) {
      const Ox = Hx ? "touch" : "mouse";
      return {
        use: xx(`${xD}lookUse_${Ox}`),
        Use: xx(`${xD}lookUseStart_${Ox}`)
      }
    }
    const hD = (0, rx.memo)((function(xx) {
      let {
        item: Hx
      } = xx;
      return (0, Ah.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, Ah.jsx)(uK.b, {
          itemName: Hx,
          amount: 0
        })
      })
    }));

    function cD(xx) {
      let {
        label: Hx,
        percent: Ox,
        progress: rx
      } = xx;
      return (0, Ah.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, Ah.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${Hx}: ${rx}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Ox,
          children: (0, Ah.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${Ox}%`
            }
          })
        }), (0, Ah.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: rx
        })]
      })
    }

    function JD(xx) {
      let {
        chips: Hx
      } = xx;
      return (0, Ah.jsx)("span", {
        className: "Baf2QuestChips",
        children: Hx.map((xx => {
          let [Hx, Ox, rx] = xx;
          const Kx = Ox >= rx;
          return (0, Ah.jsxs)("span", {
            className: aK()("Baf2QuestChip", {
              Met: Kx
            }),
            children: [(0, Ah.jsx)(hD, {
              item: Hx
            }), (0, Ah.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: Kx ? `\u2713${rx}` : `${Ox}/${rx}`
            })]
          }, Hx)
        }))
      })
    }

    function tD(xx, Hx) {
      const {
        key: Ox,
        params: rx
      } = Xx(Hx, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return xx(`${xD}${Ox}`, {
        ...rx,
        name: xx(`${xD}${Ax(Hx).nameKey}`)
      })
    }

    function SD(xx) {
      let {
        core: Hx,
        t: Ox
      } = xx;
      const [rx, Kx] = Hx, hx = Kx > 0 ? Math.floor(100 * rx / Kx) : 100;
      return (0, Ah.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": Ox(`${xD}questCoreLabel`, {
          have: String(rx),
          need: String(Kx)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": hx,
        children: [(0, Ah.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: Ox(`${xD}questCore`, {
            percent: String(hx)
          })
        }), (0, Ah.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, Ah.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${hx}%`
            }
          })
        })]
      })
    }

    function DD(xx) {
      let {
        rows: Hx,
        t: Ox
      } = xx;
      const rx = Hx.filter((xx => xx.done)).length;
      return (0, Ah.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": Ox(`${xD}questStepsProgress`, {
          done: String(rx),
          total: String(Hx.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": Hx.length,
        "aria-valuenow": rx,
        children: Hx.map((xx => (0, Ah.jsx)("span", {
          className: aK()("Baf2QuestSegment", {
            Done: xx.done,
            Current: xx.current
          })
        }, xx.id)))
      })
    }
    const oD = (0, rx.memo)(XD, iD);

    function iD(xx, Hx) {
      const Ox = Ox => xx.view.itemNames[Ox] === Hx.view.itemNames[Ox];
      return xx.t === Hx.t && xx.extra === Hx.extra && (null === xx.row.item || Ox(xx.row.item)) && xx.row.madeFor.every(Ox) && xx.row.also.every(Ox) && yS()(xx.row, Hx.row)
    }

    function XD(xx) {
      let {
        row: Hx,
        view: Ox,
        t: rx,
        extra: Kx
      } = xx;
      const {
        isTouchScreen: hx
      } = (0, AK.k)(["isTouchScreen"]), cx = Hx.item ? function(xx, Hx, Ox) {
        return 1 !== Ox && vS.has(xx) ? WK(Hx) : null
      }(Hx.key, Hx.item, Hx.total) : null, Jx = cx ? rx(cx) : Hx.item ? OD(rx, Ox.itemNames[Hx.item], Hx.item) : "", tx = Hx.also.map((xx => OD(rx, Ox.itemNames[xx], xx))), Sx = tx.join(", "), Dx = function(xx, Hx) {
        var Ox;
        return Hx.length < 2 ? null !== (Ox = Hx[0]) && void 0 !== Ox ? Ox : "" : xx(`${xD}listAnd`, {
          rest: Hx.slice(0, -1).join(xx(`${xD}listComma`)),
          last: Hx[Hx.length - 1]
        })
      }(rx, [Jx, ...tx]), ox = rx(`${xD}${Hx.key}`, {
        ...KD(rx, hx),
        ...rD(Hx.params),
        item: Jx,
        also: Sx,
        itemList: Dx,
        total: String(Hx.total)
      }), [ix, ...Xx] = ox.split("\n"), Ix = Hx.total > 1 && !Hx.done && !Hx.away;
      return (0, Ah.jsxs)("li", {
        className: aK()("Baf2QuestStep", {
          Done: Hx.done,
          Current: Hx.current,
          JustFinished: Hx.justFinished,
          Away: Hx.away
        }),
        children: [!Hx.done && null !== Hx.item && (0, Ah.jsx)(hD, {
          item: Hx.item
        }), (Hx.done || null === Hx.item) && (0, Ah.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: Hx.done ? "\u2713" : "\u25cb"
        }), (0, Ah.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Ah.jsx)("strong", {
            children: ix
          }), Xx.length > 0 && (0, Ah.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Xx.join(" ")
          }), !Hx.done && Hx.madeFor.length > 0 && (0, Ah.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: rx("buildAFactory2Game:questRowFor", {
              items: Hx.madeFor.map((xx => OD(rx, Ox.itemNames[xx], xx))).join(" \u2192 ")
            })
          }), Ix && (0, Ah.jsx)(cD, {
            label: ix,
            percent: Math.round(100 * Hx.amount / Hx.total),
            progress: `${Hx.amount.toLocaleString("en-US")}/${Hx.total.toLocaleString("en-US")}`
          }), !Hx.done && !Hx.away && Hx.chips && Hx.chips.length > 0 && (0, Ah.jsx)(JD, {
            chips: Hx.chips
          }), Kx]
        })]
      })
    }
    const ID = "buildAFactory2Game:",
      jD = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      ND = {
        on: `${ID}tutorialButtonOn`,
        hud: `${ID}tutorialButtonHud`,
        off: `${ID}tutorialButtonOff`
      },
      AD = {
        on: `${ID}tutorialPickedOn`,
        hud: `${ID}tutorialPickedHud`,
        off: `${ID}tutorialPickedOff`
      };
    class fD {
      constructor(xx, Hx, Ox) {
        this.commands = xx, this.quests = Hx, this.toasts = Ox
      }
      next() {
        const xx = function(xx) {
            return Qx[(Qx.indexOf(xx) + 1) % Qx.length]
          }(this.quests.get().tutorial),
          Hx = this.quests.setTutorial(xx);
        this.commands.send(`baf2tutorial ${xx} ${Hx}`), this.toasts.show({
          baf2ToastText: [(0, sx.Td)({
            translationKey: AD[xx]
          }, sx.H.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function TD(xx, Hx) {
      let [Ox, rx] = Hx;
      return xx(`${xD}${Ox}`, rD(rx))
    }

    function aD(xx) {
      let [Hx, Ox] = xx;
      return Hx + JSON.stringify(Ox)
    }

    function PD(xx) {
      let {
        goal: Hx,
        t: Ox
      } = xx;
      return Hx ? (0, Ah.jsx)("span", {
        className: "Baf2BookGoal",
        children: Ox(`${xD}${Hx}`)
      }) : null
    }

    function zD(xx) {
      let {
        view: Hx,
        t: Ox
      } = xx;
      if (!Hx.name) return null;
      const rx = RK(Hx.rows);
      return (0, Ah.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, Ah.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: Ox(`${xD}currentQuest`)
        }), (0, Ah.jsx)("strong", {
          className: "Baf2BookTitle",
          children: TD(Ox, Hx.name)
        }), (0, Ah.jsx)(PD, {
          goal: Hx.goal,
          t: Ox
        }), rx.length > 1 && (0, Ah.jsx)(DD, {
          rows: rx,
          t: Ox
        }), (0, Ah.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: Hx.rows.map((xx => (0, Ah.jsx)(oD, {
            row: xx,
            view: Hx,
            t: Ox
          }, xx.id)))
        }), Hx.reward && (0, Ah.jsxs)("span", {
          className: "Baf2BookReward",
          children: [Ox(`${xD}questReward`), (0, Ah.jsx)(hD, {
            item: Hx.reward
          }), OD(Ox, Hx.itemNames[Hx.reward], Hx.reward)]
        })]
      })
    }

    function WD(xx) {
      let {
        quest: Hx,
        upcoming: Ox,
        t: rx
      } = xx;
      return (0, Ah.jsxs)("li", {
        className: aK()("Baf2BookQuest", {
          Done: Hx[3],
          Upcoming: Ox
        }),
        children: [(0, Ah.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: Hx[3] ? "\u2713" : "\u25cb"
        }), (0, Ah.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, Ah.jsx)("strong", {
            className: "Baf2BookTitle",
            children: TD(rx, Hx)
          }), (0, Ah.jsx)(PD, {
            goal: Hx[2],
            t: rx
          })]
        })]
      })
    }

    function YD(xx) {
      let {
        done: Hx,
        total: Ox,
        t: rx
      } = xx;
      const Kx = Ox > 0 ? Math.round(100 * Hx / Ox) : 0,
        hx = rx(`${xD}questBookChapterProgress`, {
          done: String(Hx),
          total: String(Ox)
        });
      return (0, Ah.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, Ah.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": hx,
          "aria-valuemin": 0,
          "aria-valuemax": Ox,
          "aria-valuenow": Hx,
          children: (0, Ah.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${Kx}%`
            }
          })
        }), (0, Ah.jsx)("span", {
          className: "Baf2BookProgressText",
          children: hx
        })]
      })
    }

    function FD(xx) {
      let {
        view: Hx,
        tier: Ox,
        quests: rx,
        t: Kx
      } = xx;
      const hx = Ox === Hx.tier,
        cx = (null !== rx && void 0 !== rx ? rx : []).filter((xx => !xx[4])),
        Jx = (null !== rx && void 0 !== rx ? rx : []).filter((xx => xx[4])),
        tx = cx.filter((xx => xx[3])).length,
        Sx = hx && Hx.name ? aD(Hx.name) : null,
        Dx = cx.findIndex((xx => !xx[3] && aD(xx) === Sx));
      return (0, Ah.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, Ah.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, Ah.jsx)("h3", {
            children: tD(Kx, Ox)
          }), cx.length > 0 && (0, Ah.jsx)(YD, {
            done: tx,
            total: cx.length,
            t: Kx
          }), hx && Hx.core && (0, Ah.jsx)(SD, {
            core: Hx.core,
            t: Kx
          })]
        }), (0, Ah.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === rx && hx && (0, Ah.jsx)(zD, {
            view: Hx,
            t: Kx
          }), cx.map(((xx, Ox) => Ox === Dx ? (0, Ah.jsx)(zD, {
            view: Hx,
            t: Kx
          }, aD(xx)) : (0, Ah.jsx)(WD, {
            quest: xx,
            upcoming: !xx[3],
            t: Kx
          }, aD(xx))))]
        }), hx && Hx.side && (0, Ah.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, Ah.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: Kx(`${xD}questSide`)
          }), (0, Ah.jsx)("strong", {
            className: "Baf2BookTitle",
            children: TD(Kx, Hx.side.name)
          }), (0, Ah.jsx)(PD, {
            goal: Hx.side.goal,
            t: Kx
          }), (0, Ah.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, Ah.jsx)(oD, {
              row: Hx.side.row,
              view: Hx,
              t: Kx
            })
          })]
        }), Jx.length > 0 && (0, Ah.jsxs)(Ah.Fragment, {
          children: [(0, Ah.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: Kx(`${xD}questBookSidesDone`)
          }), (0, Ah.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Jx.map((xx => (0, Ah.jsx)(WD, {
              quest: xx,
              upcoming: !1,
              t: Kx
            }, aD(xx))))
          })]
        })]
      })
    }

    function uD(xx) {
      var Hx, Ox, hx;
      let {
        store: cx,
        tutorial: Jx,
        close: tx
      } = xx;
      const {
        t: Sx
      } = (0, YK.D)(), ox = (0, CS.i)(mK, cx.get()), ix = null !== (Hx = ox.tier) && void 0 !== Hx ? Hx : 1, [Xx, Ix] = (0, rx.useState)(null), Ax = (null === Xx || void 0 === Xx ? void 0 : Xx.at) === ix ? Xx.tier : ix, fx = (0, rx.useRef)(null), Tx = null !== ox.chapters;
      (0, rx.useEffect)((() => {
        var xx;
        fx.current && (fx.current.scrollTop = 0);
        const Hx = null === (xx = fx.current) || void 0 === xx ? void 0 : xx.querySelector(".Baf2BookQuest.Current");
        if (fx.current && Hx) {
          const xx = Hx.getBoundingClientRect().bottom - fx.current.getBoundingClientRect().bottom;
          xx > 0 && (fx.current.scrollTop += Math.min(xx, Hx.getBoundingClientRect().top - fx.current.getBoundingClientRect().top))
        }
      }), [Ax, Tx]);
      const ax = null === (Ox = ox.chapters) || void 0 === Ox ? void 0 : Ox.find((xx => {
        let [Hx] = xx;
        return Hx === Ax
      }));
      return (0, Ah.jsx)(Xc.e, {
        close: tx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ah.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: HD,
          children: [(0, Ah.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ah.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: Sx(`${xD}questBookTitle`)
            }), (0, Ah.jsx)(Ic.l, {
              className: "Baf2BookTutorialButton",
              disabled: !ox.tutorialKnown,
              ariaLabel: Sx(ND[ox.tutorial]),
              title: Sx(ND[ox.tutorial]),
              onClick: () => {
                Jx.next()
              },
              children: (0, Ah.jsx)(FK.e, {
                name: jD[ox.tutorial]
              })
            }), (0, Ah.jsx)(Ic.j, {
              onClick: tx
            })]
          }), (0, Ah.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": Sx(`${xD}questBookChapters`),
            "data-pad-initial-area": !0,
            children: Kx.slice(0, Dx()).map(((xx, Hx) => {
              const Ox = Hx + 1,
                {
                  kind: rx,
                  short: Kx
                } = Nx(Ox),
                hx = jx(Ox, ix),
                cx = hx ? Sx(`${xD}coreAtomicHidden`) : tD(Sx, Ox);
              return (0, Ah.jsx)("li", {
                children: (0, Ah.jsx)("button", {
                  type: "button",
                  className: aK()({
                    Stage: "tier" !== rx,
                    Atomic: "atomic" === rx,
                    Current: Ox === ix,
                    Selected: Ox === Ax
                  }),
                  disabled: Ox > ix,
                  "aria-pressed": Ox === Ax,
                  "aria-label": cx,
                  title: hx ? void 0 : cx,
                  onClick: () => {
                    Ix({
                      tier: Ox,
                      at: ix
                    })
                  },
                  children: hx ? "?" : Kx
                })
              }, xx.nameKey)
            }))
          }), (0, Ah.jsxs)("div", {
            ref: fx,
            className: "Baf2BookBody",
            children: [pK(ox) && Ax === ix && (0, Ah.jsx)("p", {
              className: "Baf2BookEmpty",
              children: Sx(`${xD}questBookAllDone`)
            }), (0, Ah.jsx)(FD, {
              view: ox,
              tier: Ax,
              quests: null !== (hx = null === ax || void 0 === ax ? void 0 : ax[1]) && void 0 !== hx ? hx : null,
              t: Sx
            })]
          })]
        })
      })
    }
    const dD = "buildAFactory2Game:";

    function GD(xx) {
      let {
        tiers: Hx,
        from: Ox,
        tier: rx,
        shown: Kx,
        EX: hx
      } = xx;
      const {
        t: cx
      } = (0, YK.D)(), Jx = Hx.map(((xx, Hx) => {
        const Jx = Ox + Hx,
          {
            kind: tx,
            short: Sx
          } = Nx(Jx),
          Dx = jx(Jx, rx);
        return (0, Ah.jsx)("li", {
          children: (0, Ah.jsx)("button", {
            type: "button",
            className: aK()({
              Stage: "tier" !== tx,
              Silhouette: Dx,
              Reached: Jx <= rx,
              Current: Jx === rx,
              Next: Jx === rx + 1,
              Selected: Jx === Kx
            }),
            disabled: Dx,
            "aria-pressed": Jx === Kx,
            "aria-label": Dx ? cx(`${dD}coreAtomicHidden`) : void 0,
            title: Dx ? void 0 : cx(`${dD}${xx.nameKey}`),
            onClick: () => {
              hx(Jx)
            },
            children: Dx ? "?" : Sx
          })
        }, xx.nameKey)
      }));
      return (0, Ah.jsx)(Ah.Fragment, {
        children: Jx
      })
    }

    function bD(xx) {
      let {
        id: Hx,
        label: Ox,
        tiers: rx,
        from: Kx,
        ...hx
      } = xx;
      return (0, Ah.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, Ah.jsx)("span", {
          id: Hx,
          className: "Baf2CoreLadderLabel",
          children: Ox
        }), (0, Ah.jsx)("ol", {
          "aria-labelledby": Hx,
          children: (0, Ah.jsx)(GD, {
            ...hx,
            tiers: rx,
            from: Kx
          })
        })]
      })
    }

    function MD(xx) {
      const {
        t: Hx
      } = (0, YK.D)(), Ox = Kx.findIndex((xx => void 0 !== xx.stage)), rx = Kx.findIndex((xx => void 0 !== xx.reactorTier)), hx = Ox < 0 ? Kx : Kx.slice(0, Ox), cx = Ox < 0 ? [] : Kx.slice(Ox, rx < 0 ? void 0 : rx), tx = rx < 0 || !Jx() ? [] : Kx.slice(rx);
      return (0, Ah.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, Ah.jsx)(bD, {
          ...xx,
          id: "baf2CoreTiersLabel",
          label: Hx(`${dD}coreTiersLabel`),
          tiers: hx,
          from: 1
        }), cx.length > 0 && (0, Ah.jsx)(bD, {
          ...xx,
          id: "baf2CoreStagesLabel",
          label: Hx(`${dD}coreStagesLabel`),
          tiers: cx,
          from: Ox + 1
        }), tx.length > 0 && (0, Ah.jsx)(bD, {
          ...xx,
          id: "baf2CoreAtomicLabel",
          label: Hx(`${dD}coreAtomicLabel`),
          tiers: tx,
          from: rx + 1
        })]
      })
    }
    const QD = "buildAFactory2Game:";

    function mD(xx) {
      let {
        item: Hx,
        itemNames: Ox,
        children: rx
      } = xx;
      return (0, Ah.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Ah.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Ah.jsx)(uK.b, {
            itemName: Hx,
            amount: 0
          })
        }), (0, Ah.jsx)(dK.e, {
          text: Ox[Hx]
        }), rx]
      })
    }

    function sD(xx) {
      const Hx = new Map;
      for (const {
          block: rx
        }
        of xx.newDeposits) {
        var Ox;
        Hx.set(rx, (null !== (Ox = Hx.get(rx)) && void 0 !== Ox ? Ox : 0) + 1)
      }
      return [...Hx]
    }

    function nD(xx) {
      let {
        value: Hx,
        label: Ox,
        more: rx
      } = xx;
      return (0, Ah.jsxs)("li", {
        children: [(0, Ah.jsx)("strong", {
          children: Hx
        }), (0, Ah.jsx)("span", {
          children: Ox
        }), rx > 0 && (0, Ah.jsxs)("em", {
          children: ["+", rx]
        })]
      })
    }

    function lD(xx) {
      let {
        items: Hx,
        itemNames: Ox
      } = xx;
      const {
        t: Kx
      } = (0, YK.D)(), [hx, cx] = (0, rx.useState)(null), Jx = null !== hx && Hx.includes(hx) ? hx : null;
      return (0, Ah.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, Ah.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: Kx(`${QD}coreRewardUnlocks`)
        }), (0, Ah.jsx)("ul", {
          children: Hx.map((xx => (0, Ah.jsx)("li", {
            children: (0, Ah.jsx)("button", {
              type: "button",
              className: aK()("Baf2PanelIcon", {
                Picked: xx === Jx
              }),
              title: (0, yK.e)(Kx, xx),
              "aria-label": (0, yK.e)(Kx, xx),
              "aria-pressed": xx === Jx,
              onClick: () => {
                cx(xx === Jx ? null : xx)
              },
              children: (0, Ah.jsx)(uK.b, {
                itemName: xx,
                amount: 0
              })
            })
          }, xx)))
        }), (0, Ah.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Jx && (0, Ah.jsxs)(Ah.Fragment, {
            children: [(0, Ah.jsx)(dK.e, {
              text: Ox[Jx]
            }), " \xb7 ", (0, Ah.jsx)(dK.e, {
              text: Ox[bx(Jx)]
            })]
          }), null === Jx && Kx(`${QD}coreRecipeTap`)]
        })]
      })
    }

    function eD(xx) {
      var Hx, Ox;
      let {
        def: rx,
        tier: Kx,
        itemNames: hx
      } = xx;
      const {
        t: cx
      } = (0, YK.D)(), Jx = Kx > 1 ? Ax(Kx - 1) : void 0, tx = Math.round(2 * rx.islandRadius), Sx = Jx ? Math.round(2 * Jx.islandRadius) : tx, Dx = Kx >= 3 ? Pr(Kx) : null;
      return (0, Ah.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, Ah.jsxs)("ul", {
          className: aK()("Baf2CoreStats", {
            Four: null !== Dx
          }),
          children: [(0, Ah.jsx)(nD, {
            value: `${tx}\xd7${tx}`,
            label: cx(`${QD}coreStatIsland`),
            more: tx - Sx
          }), (0, Ah.jsx)(nD, {
            value: String(rx.machineAllowance),
            label: cx(`${QD}coreStatMachines`),
            more: rx.machineAllowance - (null !== (Hx = null === Jx || void 0 === Jx ? void 0 : Jx.machineAllowance) && void 0 !== Hx ? Hx : rx.machineAllowance)
          }), (0, Ah.jsx)(nD, {
            value: String(rx.beltAllowance),
            label: cx(`${QD}coreStatBelts`),
            more: rx.beltAllowance - (null !== (Ox = null === Jx || void 0 === Jx ? void 0 : Jx.beltAllowance) && void 0 !== Ox ? Ox : rx.beltAllowance)
          }), null !== Dx && (0, Ah.jsx)(nD, {
            value: String(Dx),
            label: cx(`${QD}coreStatStorage`),
            more: Dx - (Jx ? Pr(Kx - 1) : Dx)
          })]
        }), rx.reward && (0, Ah.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Ah.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: cx(`${QD}coreRewardItem`)
          }), (0, Ah.jsx)(mD, {
            item: rx.reward,
            itemNames: hx
          })]
        }), rx.newDeposits.length > 0 && (0, Ah.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Ah.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: cx(rx.newDeposits.length > 1 ? `${QD}coreRewardDeposits` : `${QD}coreRewardDeposit`)
          }), sD(rx).map((xx => {
            let [Hx, Ox] = xx;
            return (0, Ah.jsx)(mD, {
              item: Hx,
              itemNames: hx,
              children: Ox > 1 && ` \xd7${Ox}`
            }, Hx)
          }))]
        }), rx.unlocks.length > 0 && (0, Ah.jsx)(lD, {
          items: rx.unlocks,
          itemNames: hx
        }), (0, Ah.jsx)(pD, {
          tier: Kx
        })]
      })
    }

    function pD(xx) {
      let {
        tier: Hx
      } = xx;
      const {
        t: Ox
      } = (0, YK.D)(), rx = XK[Hx];
      if (!rx) return null;
      const Kx = iK(Hx, 0, 0).barrierMax !== iK(Hx - 1, 0, 0).barrierMax;
      return (0, Ah.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Ah.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Ah.jsx)(uK.b, {
            itemName: Kx ? cK.Chestplate : hK,
            amount: 0
          })
        }), Ox(`${QD}gearPerkLine`, {
          perk: Ox(`${QD}${rx}`)
        })]
      })
    }

    function ED(xx, Hx) {
      return null === xx ? Hx : xx.value
    }

    function RD(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is;
      return null === xx || Ox - xx.atMs >= rx ? null : Kx(xx.value, Hx) ? xx.armed ? null : xx : xx.armed ? xx : {
        ...xx,
        armed: !0
      }
    }

    function UD(xx, Hx) {
      const Ox = Hx.filter((Hx => {
        var Ox;
        return !1 !== (null === (Ox = xx.get(Hx)) || void 0 === Ox ? void 0 : Ox.value)
      }));
      for (const [rx, Kx] of xx) Kx.value && !Hx.includes(rx) && Ox.push(rx);
      return Ox
    }

    function qD(xx, Hx, Ox, Kx) {
      const [hx, cx] = (0, rx.useState)((() => new Map)), Jx = () => {
        cx((Hx => function(xx, Hx, Ox, rx) {
          var Kx;
          let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is,
            cx = null;
          for (const [Jx, tx] of xx) {
            const Kx = RD(tx, Hx(Jx), Ox, rx, hx);
            Kx !== tx && (cx ??= new Map(xx), null === Kx ? cx.delete(Jx) : cx.set(Jx, Kx))
          }
          return null !== (Kx = cx) && void 0 !== Kx ? Kx : xx
        }(Hx, xx, Date.now(), Ox, Kx)))
      };
      (0, rx.useEffect)((() => {
        Jx()
      }), [Hx, Ox]), (0, rx.useEffect)((() => {
        if (0 === hx.size) return;
        const xx = Math.min(...[...hx.values()].map((xx => xx.atMs))),
          Hx = setTimeout(Jx, Math.max(0, xx + Ox - Date.now()) + 1);
        return () => {
          clearTimeout(Hx)
        }
      }), [hx, Hx, Ox]);
      return [hx, (Hx, Ox) => {
        cx((rx => {
          const hx = new Map(rx);
          return hx.set(Hx, function(xx, Hx, Ox) {
            return {
              value: xx,
              atMs: Ox,
              armed: !(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Object.is)(xx, Hx)
            }
          }(Ox, xx(Hx), Date.now(), Kx)), hx
        }))
      }]
    }
    const LD = "buildAFactory2Game:";

    function VD(xx) {
      let {
        message: Hx,
        itemNames: Ox
      } = xx;
      const Kx = mc(),
        {
          t: hx
        } = (0, YK.D)(),
        [cx, Jx] = (0, rx.useState)(!1),
        [tx, Sx] = function(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fc;
          const [Ox, rx] = qD((Hx => xx.includes(Hx)), xx, Hx, Object.is);
          return [UD(Ox, xx), rx]
        }(Hx.baf2CoreBankPaused),
        Dx = new Set(tx),
        ox = [...Hx.baf2CoreBanked];
      for (const rx of Dx) ox.some((xx => {
        let [Hx] = xx;
        return Hx === rx
      })) || ox.push([rx, 0]);
      return 0 === ox.length ? null : (0, Ah.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, Ah.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": cx,
          onClick: () => {
            Jx(!cx)
          },
          children: [(0, Ah.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: hx(`${LD}coreBankedLater`)
          }), (0, Ah.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: ox.map((xx => {
              let [Hx, Ox] = xx;
              const rx = Dx.has(Hx);
              return (0, Ah.jsxs)("span", {
                className: aK()({
                  Paused: rx
                }),
                title: rx ? hx(`${LD}coreBankPausedTag`) : void 0,
                children: [(0, Ah.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, Ah.jsx)(uK.b, {
                    itemName: Hx,
                    amount: 0
                  })
                }), Ox, rx && (0, Ah.jsx)(FK.e, {
                  name: "pause"
                })]
              }, Hx)
            }))
          }), (0, Ah.jsx)(FK.e, {
            name: cx ? "angle-up" : "angle-down"
          })]
        }), cx && (0, Ah.jsxs)(Ah.Fragment, {
          children: [(0, Ah.jsx)("ul", {
            children: ox.map((xx => {
              let [Hx, rx] = xx;
              const cx = Dx.has(Hx);
              return (0, Ah.jsxs)("li", {
                children: [(0, Ah.jsxs)(mD, {
                  item: Hx,
                  itemNames: Ox,
                  children: [(0, Ah.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: rx
                  }), cx && (0, Ah.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: hx(`${LD}coreBankPausedTag`)
                  })]
                }), (0, Ah.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, Ah.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === rx,
                    onClick: () => {
                      Kx.send(`baf2corewithdraw ${rx} ${Hx}`)
                    },
                    children: hx(`${LD}coreTake`)
                  }), (0, Ah.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      Kx.send(`${ax} ${Hx}`), Sx(Hx, !cx)
                    },
                    children: hx(cx ? `${LD}coreBankResume` : `${LD}coreBankStop`)
                  })]
                })]
              }, Hx)
            }))
          }), (0, Ah.jsx)("p", {
            className: "Baf2CoreHint",
            children: hx(`${LD}coreBankNote`)
          })]
        })]
      })
    }
    const wD = "buildAFactory2Game:";

    function BD(xx) {
      const Hx = Math.max(0, Math.floor(xx));
      return `${Math.floor(Hx/60)}:${String(Hx%60).padStart(2,"0")}`
    }

    function ZD(xx) {
      let {
        item: Hx
      } = xx;
      return (0, Ah.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, Ah.jsx)(uK.b, {
          itemName: Hx,
          amount: 0
        })
      })
    }

    function gD() {
      return (0, Ah.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, Ah.jsx)(FK.e, {
          name: "bolt"
        })
      })
    }

    function CD(xx) {
      let {
        charge: Hx,
        hint: Ox,
        itemNames: rx
      } = xx;
      const Kx = mc(),
        {
          t: hx
        } = (0, YK.D)(),
        [cx, Jx, tx, Sx, Dx, ox, ix] = Hx,
        [Xx, Ix] = function(xx) {
          var Hx;
          let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fc,
            rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Object.is;
          const [Kx, hx] = qD((() => xx), xx, Ox, rx);
          return [ED(null !== (Hx = Kx.get("")) && void 0 !== Hx ? Hx : null, xx), xx => {
            hx("", xx)
          }]
        }(ix),
        jx = Xx === ix ? ox : !Xx,
        Nx = Sx >= Dx,
        Ax = cx.find((xx => {
          let [, Hx, Ox] = xx;
          return Ox < .9 * Hx
        }));
      let fx = `${wD}coreChargeWaiting`,
        Tx = {};
      return Nx ? fx = `${wD}coreChargeDone` : Xx ? fx = `${wD}coreChargeStopped` : jx && Ox ? (fx = `${wD}${Ox[0]}`, Tx = {
        item: (0, yK.e)(hx, Ox[1])
      }) : jx && Ax ? (fx = `${wD}coreChargeShort`, Tx = {
        item: (0, yK.e)(hx, Ax[0])
      }) : jx && Jx > 0 && !tx ? fx = `${wD}coreChargePower` : jx && (fx = `${wD}coreChargeRunning`), (0, Ah.jsxs)("div", {
        className: aK()("Baf2CoreCharge", {
          Waiting: !jx && !Nx,
          Done: Nx
        }),
        children: [(0, Ah.jsxs)("h4", {
          children: [hx(`${wD}coreChargeTitle`), (0, Ah.jsx)("span", {
            children: hx(`${wD}coreChargeProgress`, {
              done: BD(Sx),
              need: BD(Dx)
            })
          })]
        }), (0, Ah.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, Ah.jsx)("div", {
            style: {
              width: 100 * Math.min(Sx, Dx) / Dx + "%"
            }
          })
        }), (0, Ah.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [cx.map((xx => {
            var Hx;
            let [Ox, Kx, cx] = xx;
            const Jx = cx >= .9 * Kx;
            return (0, Ah.jsxs)("li", {
              className: aK()({
                Done: Jx,
                Short: jx && !Jx
              }),
              children: [(0, Ah.jsx)(ZD, {
                item: Ox
              }), (0, Ah.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, Ah.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Ah.jsx)(dK.e, {
                    text: null !== (Hx = rx[Ox]) && void 0 !== Hx ? Hx : Ox
                  }), (0, Ah.jsx)("span", {
                    children: hx(`${wD}coreChargeItem`, {
                      now: String(cx),
                      need: String(Kx)
                    })
                  })]
                }), (0, Ah.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, Ah.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*cx/Kx)}%`
                    }
                  })
                })]
              })]
            }, Ox)
          })), Jx > 0 && (0, Ah.jsxs)("li", {
            className: aK()("Baf2CoreChargePower", {
              Short: jx && !tx
            }),
            children: [(0, Ah.jsx)(gD, {}), (0, Ah.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Ah.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Ah.jsx)("span", {
                  children: hx(`${wD}coreChargePowerRow`, {
                    power: kx(Jx)
                  })
                })
              })
            })]
          })]
        }), (0, Ah.jsx)("p", {
          className: "Baf2CoreHint",
          children: hx(fx, Tx)
        }), !Nx && (jx || Xx) && (0, Ah.jsx)("button", {
          type: "button",
          className: aK()("Baf2CoreChargeToggle", {
            Stopped: Xx
          }),
          onClick: () => {
            Kx.send(zx), Ix(!Xx)
          },
          children: hx(Xx ? `${wD}coreChargeRestart` : `${wD}coreChargeStop`)
        })]
      })
    }

    function kD(xx) {
      let {
        charge: Hx,
        reached: Ox,
        itemNames: rx
      } = xx;
      const {
        t: Kx
      } = (0, YK.D)();
      return (0, Ah.jsxs)("div", {
        className: aK()("Baf2CoreCharge", {
          Done: Ox
        }),
        children: [(0, Ah.jsxs)("h4", {
          children: [Kx(`${wD}coreChargeTitle`), (0, Ah.jsx)("span", {
            children: Kx(`${wD}coreChargeSpecTime`, {
              time: BD(Hx.seconds)
            })
          })]
        }), (0, Ah.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Hx.items.map((xx => {
            var Hx;
            let {
              item: hx,
              amount: cx
            } = xx;
            return (0, Ah.jsxs)("li", {
              className: aK()({
                Done: Ox
              }),
              children: [(0, Ah.jsx)(ZD, {
                item: hx
              }), (0, Ah.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, Ah.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Ah.jsx)(dK.e, {
                    text: null !== (Hx = rx[hx]) && void 0 !== Hx ? Hx : hx
                  }), (0, Ah.jsx)("span", {
                    children: Kx(`${wD}coreChargeSpecItem`, {
                      need: String(cx)
                    })
                  })]
                })
              })]
            }, hx)
          })), Hx.powerPerS > 0 && (0, Ah.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, Ah.jsx)(gD, {}), (0, Ah.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Ah.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Ah.jsx)("span", {
                  children: Kx(`${wD}coreChargePowerRow`, {
                    power: kx(Hx.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const yD = "buildAFactory2Game:";

    function vD(xx) {
      let {
        def: Hx,
        reached: Ox,
        banked: rx,
        itemNames: Kx
      } = xx;
      const {
        t: hx
      } = (0, YK.D)();
      return (0, Ah.jsx)("ul", {
        className: "Baf2CoreCost",
        children: Hx.cost.map((xx => {
          let {
            item: Hx,
            amount: cx
          } = xx;
          const Jx = Ox ? 0 : rx(Hx);
          return (0, Ah.jsx)("li", {
            children: (0, Ah.jsx)(mD, {
              item: Hx,
              itemNames: Kx,
              children: (0, Ah.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Jx > 0 ? hx(`${yD}coreBankedFor`, {
                  amount: String(Jx),
                  total: String(cx)
                }) : `\xd7${cx}`
              })
            })
          }, Hx)
        }))
      })
    }

    function xo(xx, Hx) {
      if (Hx >= Dx()) return xx(`${yD}coreMaxTier`);
      const Ox = Sx[Hx + 1];
      return Ox && !Ox.startsWith("upgradeCore") ? xx(`${yD}coreGateQuest`, {
        quest: xx(`${yD}quest_${Ox}`)
      }) : xx(`${yD}coreGateClosed`)
    }

    function Ho() {
      const {
        t: xx
      } = (0, YK.D)(), Hx = mc(), Ox = (0, rx.useRef)(null), Kx = (0, rx.useRef)(Date.now());
      return RS(!0, Ox), (0, Ah.jsx)("div", {
        ref: Ox,
        className: "Baf2CoreGrow",
        children: (0, Ah.jsx)(Ic.l, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - Kx.current >= 600 && Hx.send(Tx)
          },
          children: xx(`${yD}coreGrow`)
        })
      })
    }

    function Oo(xx) {
      let {
        message: Hx,
        itemNames: Ox,
        next: rx
      } = xx;
      const Kx = mc(),
        {
          t: hx
        } = (0, YK.D)(),
        cx = Hx.baf2CoreTier,
        Jx = Hx.baf2CoreReady,
        tx = Hx.baf2CoreNeeds.filter((xx => {
          let [, Hx, Ox, rx] = xx;
          return rx > 0 && Hx < Ox
        })),
        Sx = Hx.baf2CoreNeeds.every((xx => {
          let [, Hx, Ox] = xx;
          return Hx >= Ox
        })),
        Dx = Hx.baf2CoreKeep;
      return (0, Ah.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, Ah.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Jx && (0, Ah.jsx)(Ho, {}), (0, Ah.jsx)("h3", {
            children: hx(`${yD}coreBring`)
          }), (0, Ah.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: Hx.baf2CoreNeeds.map((xx => {
              let [Hx, rx, cx, Jx] = xx;
              return (0, Ah.jsxs)("li", {
                className: aK()({
                  Done: rx >= cx
                }),
                children: [(0, Ah.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, Ah.jsx)(uK.b, {
                    itemName: Hx,
                    amount: 0
                  })
                }), (0, Ah.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, Ah.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, Ah.jsx)(dK.e, {
                      text: Ox[Hx]
                    }), (0, Ah.jsxs)("span", {
                      children: [rx, "/", cx]
                    })]
                  }), (0, Ah.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, Ah.jsx)("div", {
                      style: {
                        width: 100 * rx / cx + "%"
                      }
                    }), Jx > 0 && (0, Ah.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Jx / cx + "%"
                      }
                    })]
                  })]
                }), Jx > 0 && rx < cx && (0, Ah.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    Kx.send(`${Px} ${Hx}`)
                  },
                  children: hx(`${yD}coreDeposit`, {
                    amount: String(Jx)
                  })
                })]
              }, Hx)
            }))
          }), Hx.baf2CoreCharge && (0, Ah.jsx)(CD, {
            charge: Hx.baf2CoreCharge,
            hint: Hx.baf2CoreChargeHint,
            itemNames: Ox
          }), !Jx && tx.length > 1 && (0, Ah.jsx)(Ic.l, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              Kx.send(Tx)
            },
            children: hx(`${yD}coreHandOver`)
          }), !Jx && void 0 !== Dx && (0, Ah.jsx)("p", {
            className: "Baf2CoreHint",
            children: hx(`${yD}coreKeepRest`, {
              item: (0, yK.e)(hx, Dx)
            })
          }), !Jx && !Sx && 0 === tx.length && void 0 === Dx && (0, Ah.jsx)("p", {
            className: "Baf2CoreHint",
            children: hx(`${yD}coreNothingHeld`)
          }), (0, Ah.jsx)(VD, {
            message: Hx,
            itemNames: Ox
          })]
        }), (0, Ah.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Ah.jsx)("h3", {
            children: hx(`${yD}coreRewards`)
          }), (0, Ah.jsx)(eD, {
            def: rx,
            tier: cx + 1,
            itemNames: Ox
          })]
        })]
      })
    }

    function ro(xx) {
      let {
        message: Hx,
        itemNames: Ox,
        shown: rx
      } = xx;
      const {
        t: Kx
      } = (0, YK.D)(), hx = Hx.baf2CoreTier, cx = Ax(rx), Jx = rx <= hx, tx = new Map(Hx.baf2CoreBanked), Sx = !fx(hx, Wx(Hx)) && rx === hx;
      return (0, Ah.jsxs)("div", {
        className: aK()("Baf2CoreBody", {
          Locked: !Jx
        }),
        children: [(0, Ah.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Ah.jsx)("h3", {
            children: Kx(Jx ? `${yD}coreItTook` : `${yD}coreItNeeds`)
          }), 0 === cx.cost.length && (0, Ah.jsx)("p", {
            className: "Baf2CoreHint",
            children: Kx(`${yD}coreTierStart`)
          }), cx.cost.length > 0 && (0, Ah.jsx)(vD, {
            def: cx,
            reached: Jx,
            banked: xx => {
              var Hx;
              return function(xx, Hx, Ox, rx) {
                let Kx = xx;
                for (let cx = Hx + 2; cx <= Ox; cx++) {
                  var hx;
                  const xx = Ax(cx).cost.find((xx => xx.item === rx)),
                    Hx = Math.min(Kx, null !== (hx = null === xx || void 0 === xx ? void 0 : xx.amount) && void 0 !== hx ? hx : 0);
                  if (cx === Ox) return Hx;
                  Kx -= Hx
                }
                return 0
              }(null !== (Hx = tx.get(xx)) && void 0 !== Hx ? Hx : 0, hx, rx, xx)
            },
            itemNames: Ox
          }), cx.charge && (0, Ah.jsx)(kD, {
            charge: cx.charge,
            reached: Jx,
            itemNames: Ox
          }), Sx && (0, Ah.jsxs)(Ah.Fragment, {
            children: [(0, Ah.jsx)("p", {
              className: "Baf2CoreHint",
              children: xo(Kx, hx)
            }), (0, Ah.jsx)(VD, {
              message: Hx,
              itemNames: Ox
            })]
          })]
        }), (0, Ah.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Ah.jsx)("h3", {
            children: Kx(Jx ? `${yD}coreGave` : `${yD}coreLockedRewards`)
          }), (0, Ah.jsx)(eD, {
            def: cx,
            tier: rx,
            itemNames: Ox
          })]
        })]
      })
    }

    function Ko(xx, Hx) {
      const {
        key: Ox,
        params: rx
      } = Xx(Hx - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return xx(`${yD}${Ox}`, rx)
    }
    const ho = "buildAFactory2Game:",
      co = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Jo = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function to(xx) {
      let {
        view: Hx,
        close: Ox,
        askIslands: Kx
      } = xx;
      const {
        t: hx
      } = (0, YK.D)(), [cx, Jx] = (0, rx.useState)(!1);
      (0, rx.useEffect)((() => {
        if (!cx) return;
        const xx = window.setTimeout((() => {
          Jx(!1)
        }), 5e3);
        return () => {
          window.clearTimeout(xx)
        }
      }), [cx]);
      const {
        message: tx,
        itemNames: Sx
      } = Hx, Dx = tx.baf2CoreTier, ox = Ax(Dx), ix = fx(Dx, Wx(tx)), [jx, Nx] = tx.baf2CoreMachines, [Tx, ax] = tx.baf2CoreBelts, Px = tx.baf2CoreStorage, zx = tx.baf2CoreReady, [Yx, Fx] = (0, rx.useState)(null), ux = (null === Yx || void 0 === Yx ? void 0 : Yx.at) === Dx && Yx.ready === zx ? Yx.tier : ix ? Dx + 1 : Dx;
      let dx = "coreTierLocked";
      ux <= Dx ? dx = "coreTierReached" : ux === Dx + 1 && (dx = "coreTierNext");
      const Gx = hx(`${ho}${Ax(ux).nameKey}`),
        bx = ux === Dx + 1 ? ix : null,
        Mx = Xx(ux, {
          tier: dx,
          stage: co[dx],
          atomic: Jo[dx]
        }),
        Qx = hx(`${ho}${Mx.key}`, {
          ...Mx.params,
          name: Gx
        }),
        mx = Xx(Dx, Ix),
        sx = hx(`${ho}${mx.key}`, {
          ...mx.params,
          name: hx(`${ho}${ox.nameKey}`)
        });
      return (0, Ah.jsx)(Xc.e, {
        close: Ox,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, Ah.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, Ah.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ah.jsxs)("div", {
              children: [(0, Ah.jsx)("h2", {
                id: "baf2CoreTitle",
                children: hx(`${ho}coreTitle`)
              }), void 0 !== tx.baf2CoreIslandName && (0, Ah.jsx)("p", {
                className: "Baf2CoreIsland",
                children: tx.baf2CoreIslandName
              }), (0, Ah.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, Ah.jsx)("span", {
                  children: sx
                }), (0, Ah.jsx)("span", {
                  className: aK()({
                    Full: jx >= Nx
                  }),
                  children: hx(`${ho}coreMachineCount`, {
                    amount: String(jx),
                    total: String(Nx)
                  })
                }), (0, Ah.jsx)("span", {
                  className: aK()({
                    Full: Tx >= ax
                  }),
                  children: hx(`${ho}coreBeltCount`, {
                    amount: String(Tx),
                    total: String(ax)
                  })
                }), void 0 !== Px && (0, Ah.jsx)("span", {
                  className: aK()({
                    Full: Px[0] >= Px[1]
                  }),
                  children: hx(`${ho}coreStorageCount`, {
                    amount: String(Px[0]),
                    total: String(Px[1])
                  })
                })]
              })]
            }), (0, Ah.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [tx.baf2CoreIslands && (0, Ah.jsx)(Ic.g, {
                className: "Baf2CoreIslandsButton",
                disabled: cx,
                onClick: () => {
                  Jx(!0), Kx()
                },
                children: hx(`${ho}islandsOpenButton`)
              }), (0, Ah.jsx)(Ic.j, {
                onClick: Ox
              })]
            })]
          }), (0, Ah.jsx)(MD, {
            tier: Dx,
            shown: ux,
            EX: xx => {
              Fx({
                tier: xx,
                at: Dx,
                ready: zx
              })
            }
          }), (0, Ah.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Qx, ux > Dx + 1 && (0, Ah.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: Ko(hx, ux)
            })]
          }), 6 === ux && ux > Dx && (0, Ah.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: hx(`${ho}coreStagesNote`)
          }), 11 === ux && ux > Dx && (0, Ah.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: hx(`${ho}coreAtomicNote`)
          }), bx && (0, Ah.jsx)(Oo, {
            message: tx,
            itemNames: Sx,
            next: bx
          }), !bx && (0, Ah.jsx)(ro, {
            message: tx,
            itemNames: Sx,
            shown: ux
          })]
        })
      })
    }
    const So = {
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
    const Do = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: Oh,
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

    function oo(xx) {
      return xx.baf2DropCometOreOnly ? "dropCometOre" : xx.baf2DropCometIsotope ? "seed" === xx.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function io(xx) {
      let {
        message: Hx,
        quests: Ox,
        close: Kx,
        leave: hx
      } = xx;
      const cx = mc(),
        {
          t: Jx
        } = (0, YK.D)(),
        tx = (0, CS.i)(mK, Ox.get()),
        Sx = function(xx) {
          var Hx;
          if (!mx(xx.tutorial)) return null;
          const Ox = xx.rows.find((xx => xx.current)),
            rx = Ox ? So[Ox.key] : void 0;
          return null !== (Hx = null !== rx && void 0 !== rx ? rx : xx.side ? So[xx.side.row.key] : void 0) && void 0 !== Hx ? Hx : null
        }(tx),
        Dx = null === tx.tier || hh(tx.tier),
        ox = Dx ? Do : Do.filter((xx => {
          let {
            item: Hx
          } = xx;
          return Hx !== Oh
        })),
        [ix, Xx] = (0, rx.useState)(null),
        Ix = null !== ix && void 0 !== ix ? ix : !Hx.baf2DropFoundSalvage && Dx,
        jx = Hx.baf2DropRuinDistance,
        Nx = Hx.baf2DropComet,
        Ax = Hx.baf2DropOldWorks,
        fx = Hx.baf2DropGrove,
        Tx = function(xx) {
          return 2 + Number(void 0 !== xx.baf2DropComet) + Number(!!xx.baf2DropOwedComet || void 0 !== xx.baf2DropOwedWaitMinutes) + Number(void 0 !== xx.baf2DropDigDistance) + Number(void 0 !== xx.baf2DropOldWorks) + Number(void 0 !== xx.baf2DropGrove)
        }(Hx),
        ax = xx => {
          cx.send(function(xx) {
            return `baf2drop ${xx}`
          }(xx)), hx()
        };
      let Px = Jx("buildAFactory2Game:dropRuinNone");
      if (null !== jx) {
        let xx = Hx.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        Hx.baf2DropRuinOldWorks && (xx = "dropRuinOldWorks");
        const Ox = void 0 === Hx.baf2DropRuinCluster ? Jx("buildAFactory2Game:dropRuinOpen") : Jx("buildAFactory2Game:dropRuinCluster", {
          count: String(Hx.baf2DropRuinCluster)
        });
        Px = `${Jx(`buildAFactory2Game:${xx}`,{distance:String(jx)})} ${Ox}`
      }
      let zx = Jx("buildAFactory2Game:dropBelowDescription");
      void 0 !== Hx.baf2DropBelowLook && (zx = Jx("buildAFactory2Game:dropBelowLook", {
        look: Jx(Hx.baf2DropBelowLook)
      }));
      const Wx = "buildAFactory2Game:wildsRegion_survivorGrove" === Hx.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Yx = jh(Jx, 60 * function(xx) {
          const [Hx, Ox] = (0, rx.useState)((() => Date.now())), [Kx, hx] = (0, rx.useState)(Hx);
          return (0, rx.useEffect)((() => {
            const xx = Date.now();
            Ox(xx), hx(xx)
          }), [xx]), (0, rx.useEffect)((() => {
            const xx = window.setInterval((() => {
              hx(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(xx)
            }
          }), []), Math.max(1, xx.baf2DropRenewMinutes - Math.floor((Kx - Hx) / 6e4))
        }(Hx)),
        Fx = function(xx, Hx, Ox) {
          return "ruin" === xx && !Ox || "owed" === xx && !Hx.baf2DropOwedComet ? null : xx
        }(Sx, Hx, null !== jx),
        ux = function(xx) {
          for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
          return aK()("Baf2DropTile", ...Ox, {
            Wanted: Fx === xx
          })
        };
      return (0, Ah.jsx)(Xc.e, {
        close: Kx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ah.jsxs)("section", {
          className: aK()("Baf2Panel Baf2DropMap", {
            Many: Tx >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, Ah.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ah.jsxs)("div", {
              children: [(0, Ah.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Jx("buildAFactory2Game:dropMapTitle")
              }), (0, Ah.jsx)("p", {
                children: Jx("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, Ah.jsx)(Ic.j, {
              onClick: Kx
            })]
          }), (0, Ah.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Nx && (0, Ah.jsxs)(Ic.x, {
              className: ux("comet", "Baf2DropComet"),
              onClick: () => {
                ax("comet")
              },
              children: [(0, Ah.jsx)("strong", {
                children: Jx("buildAFactory2Game:dropComet")
              }), (0, Ah.jsx)("span", {
                children: Jx(`buildAFactory2Game:${oo(Hx)}`, {
                  distance: String(Nx)
                })
              })]
            }), Hx.baf2DropOwedComet && (0, Ah.jsxs)(Ic.x, {
              className: ux("owed", "Baf2DropComet"),
              onClick: () => {
                ax("owed")
              },
              children: [(0, Ah.jsx)("strong", {
                children: Jx("buildAFactory2Game:dropOwedComet")
              }), (0, Ah.jsx)("span", {
                children: Hx.baf2DropOwedIsotope ? Jx("buildAFactory2Game:dropOwedIsotopeDescription") : Jx("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== Hx.baf2DropOwedWaitMinutes && (0, Ah.jsxs)(Ic.x, {
              className: ux("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, Ah.jsx)("strong", {
                children: Jx("buildAFactory2Game:dropOwedComet")
              }), (0, Ah.jsx)("span", {
                children: Jx("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(Hx.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, Ah.jsxs)(Ic.g, {
              className: ux("below"),
              onClick: () => {
                ax("below")
              },
              children: [(0, Ah.jsx)("strong", {
                children: Jx("buildAFactory2Game:dropBelow")
              }), (0, Ah.jsx)("span", {
                children: zx
              })]
            }), void 0 !== Hx.baf2DropDigDistance && (0, Ah.jsxs)(Ic.r, {
              className: ux("dig"),
              onClick: () => {
                ax("dig")
              },
              children: [(0, Ah.jsx)("strong", {
                children: Jx("buildAFactory2Game:dropDig")
              }), (0, Ah.jsx)("span", {
                children: Jx("buildAFactory2Game:dropDigDescription", {
                  distance: String(Hx.baf2DropDigDistance),
                  y: Ih(Hx.baf2DropDigY)
                })
              })]
            }), void 0 !== fx && (0, Ah.jsxs)(Ic.r, {
              className: ux("grove", "Baf2DropGrove"),
              onClick: () => {
                ax("grove")
              },
              children: [(0, Ah.jsx)("strong", {
                children: Jx("buildAFactory2Game:dropGrove")
              }), (0, Ah.jsx)("span", {
                children: Jx(`buildAFactory2Game:${Wx}`, {
                  distance: String(fx)
                })
              })]
            }), (0, Ah.jsxs)(Ic.l, {
              className: ux("ruin"),
              disabled: null === jx,
              onClick: () => {
                ax("ruin")
              },
              children: [(0, Ah.jsx)("strong", {
                children: Jx("buildAFactory2Game:dropRuin")
              }), (0, Ah.jsx)("span", {
                children: Px
              })]
            }), void 0 !== Ax && (0, Ah.jsxs)(Ic.M, {
              className: ux("works"),
              onClick: () => {
                ax("works")
              },
              children: [(0, Ah.jsx)("strong", {
                children: Jx("buildAFactory2Game:dropOldWorks")
              }), (0, Ah.jsx)("span", {
                children: Jx("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(Ax)
                })
              })]
            })]
          }), (0, Ah.jsx)("p", {
            className: "Baf2DropRenew",
            children: Jx("buildAFactory2Game:dropRenew", {
              time: Yx
            })
          }), (0, Ah.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Ix,
            onToggle: xx => {
              xx.currentTarget.open !== Ix && Xx(xx.currentTarget.open)
            },
            children: [(0, Ah.jsx)("summary", {
              children: Jx("buildAFactory2Game:dropSalvageWhat")
            }), (0, Ah.jsx)("p", {
              children: Jx("buildAFactory2Game:dropSalvageIntro")
            }), (0, Ah.jsx)("ul", {
              children: ox.map((xx => {
                let {
                  item: Hx,
                  nameKey: Ox,
                  useKey: rx,
                  params: Kx
                } = xx;
                return (0, Ah.jsxs)("li", {
                  children: [(0, Ah.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, Ah.jsx)(uK.b, {
                      itemName: Hx,
                      amount: 0
                    })
                  }), (0, Ah.jsxs)("span", {
                    children: [(0, Ah.jsx)("strong", {
                      children: Jx(Ox)
                    }), ": ", Jx(rx, Kx)]
                  })]
                }, Hx)
              }))
            })]
          })]
        })
      })
    }
    const Xo = "buildAFactory2Game:";

    function Io(xx, Hx) {
      return xx.sendIslandEdit(`baf2coopleave ${Hx.baf2IslandId}`)
    }

    function jo(xx) {
      let {
        card: Hx,
        canRename: Ox,
        done: Kx,
        t: hx
      } = xx;
      const cx = mc(),
        [Jx, tx] = (0, rx.useState)(Hx.baf2IslandName),
        Sx = IS(Jx),
        Dx = "" === Sx || jS(Sx),
        ox = () => {
          !Dx && Ox && (Sx !== Hx.baf2IslandName ? Kx(cx.sendIslandEdit(`baf2islandrename ${Hx.baf2IslandId} ${Sx}`)) : Kx(null))
        },
        ix = () => {
          Kx(null)
        };
      return (0, Ah.jsxs)("div", {
        className: "Baf2IslandForm",
        ...pS(ix),
        children: [(0, Ah.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [hx(`${Xo}islandsRenameLabel`), (0, Ah.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Jx,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: ES,
            onChange: xx => {
              tx(xx.target.value)
            },
            ...eS(ox, ix)
          })]
        }), "" === Sx && (0, Ah.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: hx(`${Xo}islandsRenameEmpty`)
        }), jS(Sx) && (0, Ah.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: hx(`${Xo}islandsNameReserved`)
        }), (0, Ah.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Ah.jsx)(Ic.r, {
            disabled: Dx || !Ox,
            onClick: ox,
            children: hx(`${Xo}islandsRenameSave`)
          }), (0, Ah.jsx)(Ic.g, {
            onClick: ix,
            children: hx(`${Xo}islandsCancel`)
          })]
        })]
      })
    }

    function No(xx) {
      let {
        card: Hx,
        canDelete: Ox,
        done: Kx,
        t: hx
      } = xx;
      const cx = mc(),
        [Jx, tx] = (0, rx.useState)(""),
        Sx = function(xx, Hx) {
          return IS(xx).toLowerCase() === IS(Hx).toLowerCase()
        }(Jx, Hx.baf2IslandName),
        Dx = () => {
          Sx && Ox && Kx(cx.sendIslandEdit(`baf2islanddelete ${Hx.baf2IslandId}`))
        },
        ox = () => {
          Kx(null)
        },
        ix = uS("name"),
        [Xx, Ix = ""] = hx(`${Xo}islandsDeleteConfirm`, {
          name: ix
        }).split(ix);
      return (0, Ah.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...pS(ox),
        children: [(0, Ah.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, Ah.jsxs)("span", {
            children: [Xx, (0, Ah.jsx)("strong", {
              children: Hx.baf2IslandName
            }), Ix]
          }), (0, Ah.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Jx,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: ES,
            onChange: xx => {
              tx(xx.target.value)
            },
            ...eS(Dx, ox)
          })]
        }), mS(Hx) && (0, Ah.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: hx(`${Xo}islandsDeleteLeftBack`)
        }), (0, Ah.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Ah.jsx)(Ic.M, {
            disabled: !Sx || !Ox,
            onClick: Dx,
            children: hx(`${Xo}islandsDeleteForGood`)
          }), (0, Ah.jsx)(Ic.g, {
            onClick: ox,
            children: hx(`${Xo}islandsCancel`)
          })]
        })]
      })
    }

    function Ao(xx) {
      let {
        members: Hx,
        t: Ox
      } = xx;
      const rx = Hx.length;
      return (0, Ah.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, Ah.jsxs)("span", {
          children: [1 === rx ? Ox(`${Xo}islandsPlayersOne`) : Ox(`${Xo}islandsPlayers`, {
            count: String(rx)
          }), " "]
        }), Hx.map(((xx, Hx) => (0, Ah.jsxs)("span", {
          className: aK()("Baf2IslandMember", {
            Here: xx.baf2MemberHere
          }),
          title: xx.baf2MemberHere ? Ox(`${Xo}islandsPlayerHere`) : void 0,
          children: [xx.baf2MemberName, Hx < rx - 1 ? ", " : ""]
        }, xx.baf2MemberKey)))]
      })
    }

    function fo(xx) {
      let {
        card: Hx,
        answered: Ox,
        nowMs: Kx,
        t: hx
      } = xx;
      const cx = mc(),
        [Jx, tx] = (0, rx.useState)(new Map),
        Sx = mS(Hx);
      if (!Sx) return null;
      return (0, Ah.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, Ah.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: hx(`${Xo}islandsLeftTitle`)
        }), (0, Ah.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Sx.left.map((xx => {
            const rx = xx.baf2LeftKey,
              Dx = nS(Jx.get(rx), Ox, Kx),
              ox = function(xx) {
                return 1 === xx ? [`${DS}islandsLeftItemsOne`] : [`${DS}islandsLeftItems`, {
                  count: String(xx)
                }]
              }(xx.baf2LeftItems);
            return (0, Ah.jsx)("li", {
              className: aK()("Baf2IslandPerson", {
                Pending: Dx
              }),
              children: (0, Ah.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Ah.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: xx.baf2LeftName
                }), (0, Ah.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: hx(ox[0], ox[1])
                }), Sx.claim && (0, Ah.jsx)(Ic.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: Dx,
                  onClick: () => {
                    (xx => {
                      const Ox = cx.sendIslandEdit(`baf2coopclaim ${Hx.baf2IslandId} ${xx}`);
                      tx((Hx => new Map(Hx).set(xx, {
                        atMs: Date.now(),
                        answer: Ox
                      })))
                    })(rx)
                  },
                  children: hx(`${Xo}islandsClaim`)
                })]
              })
            }, rx)
          }))
        }), Sx.goThere && (0, Ah.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: hx(`${Xo}islandsClaimGoThere`)
        })]
      })
    }

    function To(xx) {
      let {
        card: Hx,
        view: Ox,
        blocked: Kx,
        maxIslands: hx,
        answered: cx,
        nowMs: Jx,
        done: tx,
        openSocial: Sx,
        t: Dx
      } = xx;
      const ox = mc(),
        [ix, Xx] = (0, rx.useState)(new Map),
        [Ix, jx] = (0, rx.useState)(new Map),
        [Nx, Ax] = (0, rx.useState)(null),
        fx = (0, rx.useRef)(null);
      LS(fx);
      const Tx = Hx.baf2IslandId,
        ax = Hx.baf2IslandCoop,
        Px = null !== ax && void 0 !== ax && ax.baf2CoopMembers.some((xx => xx.baf2MemberKey === Nx)) ? Nx : null,
        zx = function(xx, Hx) {
          const Ox = xx.baf2IslandCoop;
          return Ox && sS(Ox) || null !== Hx ? void 0 : xx.baf2IslandInvitable
        }(Hx, Kx),
        Wx = function(xx, Hx) {
          const Ox = xx.baf2IslandCoop;
          return Ox && sS(Ox) ? {
            key: `${DS}islandsCoopFull`,
            params: {
              max: String(Ox.baf2CoopMax)
            }
          } : void 0 !== xx.baf2IslandInvitable && null === Hx || Ox && !Ox.baf2CoopManageHere ? null : "degraded" === Hx || "stuck" === Hx ? {
            key: `${DS}islandsInviteNotLoaded`
          } : null === Hx || function(xx) {
            return "notHome" === xx || "wilds" === xx || "visiting" === xx
          }(Hx) || TS(Hx) ? {
            key: `${DS}islandsInviteGoThere`
          } : {
            key: `${DS}islandsInviteBusy`
          }
        }(Hx, Kx),
        Yx = () => {
          var xx;
          Ax(null), null === (xx = fx.current) || void 0 === xx || xx.focus()
        };
      return (0, Ah.jsxs)("div", {
        ref: fx,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...pS(null === Px ? tx : Yx),
        children: [ax && (0, Ah.jsxs)(Ah.Fragment, {
          children: [(0, Ah.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Dx(`${Xo}islandsPlayersTitle`, {
              count: String(ax.baf2CoopMembers.length),
              max: String(ax.baf2CoopMax)
            })
          }), (0, Ah.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: ax.baf2CoopMembers.map(((xx, Hx) => {
              const rx = xx.baf2MemberKey,
                Kx = nS(ix.get(rx), cx, Jx);
              return (0, Ah.jsxs)("li", {
                className: aK()("Baf2IslandPerson", {
                  Pending: Kx
                }),
                children: [(0, Ah.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, Ah.jsx)("span", {
                    className: aK()("Baf2IslandPersonName", {
                      Here: xx.baf2MemberHere
                    }),
                    children: xx.baf2MemberName
                  }), xx.baf2MemberHere && (0, Ah.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Dx(`${Xo}islandsPlayerHere`)
                  }), 0 === Hx && (0, Ah.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Dx(`${Xo}islandsPlayerOwner`)
                  }), Ox.remove && Hx > 0 && !Kx && Px !== rx && (0, Ah.jsx)(Ic.O, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var xx;
                      Ax(rx), null === (xx = fx.current) || void 0 === xx || xx.focus()
                    },
                    children: Dx(`${Xo}islandsRemove`)
                  })]
                }), Px === rx && (0, Ah.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, Ah.jsx)("p", {
                    children: dS(Dx, `${Xo}islandsRemoveConfirm`, {
                      player: xx.baf2MemberName
                    })
                  }), (0, Ah.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, Ah.jsx)(Ic.M, {
                      onClick: () => {
                        (xx => {
                          const Hx = ox.sendIslandEdit(`baf2coopremove ${Tx} ${xx.baf2MemberKey}`);
                          Xx((Ox => new Map(Ox).set(xx.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: Hx
                          }))), Yx()
                        })(xx)
                      },
                      children: Dx(`${Xo}islandsRemoveYes`)
                    }), (0, Ah.jsx)(Ic.g, {
                      onClick: Yx,
                      children: Dx(`${Xo}islandsCancel`)
                    })]
                  })]
                })]
              }, rx)
            }))
          })]
        }), (void 0 !== zx || null !== Wx) && (0, Ah.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Dx(`${Xo}islandsInviteTitle`)
        }), !ax && (void 0 !== zx || null !== Wx) && (0, Ah.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Dx(`${Xo}islandsInviteShareNote`)
        }), 0 === (null === zx || void 0 === zx ? void 0 : zx.length) && (0, Ah.jsx)(ao, {
          openSocial: Sx,
          t: Dx
        }), void 0 !== zx && zx.length > 0 && (0, Ah.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: zx.map((xx => {
            const Hx = !0 === xx.baf2InvitableSent || nS(Ix.get(xx.baf2InvitableId), cx, Jx);
            return (0, Ah.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, Ah.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Ah.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: xx.baf2InvitableName
                }), xx.baf2InvitableFull && !Hx && (0, Ah.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Dx(`${Xo}islandsInviteTheirFull`, {
                    max: String(hx)
                  })
                }), (Hx || !xx.baf2InvitableFull) && (0, Ah.jsx)(Ic.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: Hx,
                  onClick: () => {
                    (xx => {
                      const Hx = ox.sendIslandEdit(`baf2coopinvite ${Tx} ${xx}`);
                      jx((Ox => new Map(Ox).set(xx, {
                        atMs: Date.now(),
                        answer: Hx
                      })))
                    })(xx.baf2InvitableId)
                  },
                  children: Dx(Hx ? `${Xo}islandsInvited` : `${Xo}islandsInvite`)
                })]
              })
            }, xx.baf2InvitableId)
          }))
        }), Wx && (0, Ah.jsx)(BS, {
          note: Wx,
          t: Dx
        }), (0, Ah.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Ah.jsx)(Ic.g, {
            onClick: tx,
            children: Dx(`${Xo}islandsDone`)
          })
        })]
      })
    }

    function ao(xx) {
      let {
        openSocial: Hx,
        t: Ox
      } = xx;
      return (0, Ah.jsxs)(Ah.Fragment, {
        children: [(0, Ah.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ox(Hx ? `${Xo}islandsInviteNobody` : `${Xo}islandsInviteNobodyGuest`)
        }), Hx && (0, Ah.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Ah.jsx)(Ic.g, {
            onClick: Hx,
            children: Ox("socialBar:social")
          })
        })]
      })
    }

    function Po(xx) {
      let {
        className: Hx,
        text: Ox,
        ConfirmButton: Kx,
        confirmLabel: hx,
        canConfirm: cx,
        send: Jx,
        done: tx,
        t: Sx
      } = xx;
      const Dx = (0, rx.useRef)(null);
      LS(Dx);
      const ox = () => {
        tx(null)
      };
      return (0, Ah.jsxs)("div", {
        ref: Dx,
        tabIndex: -1,
        className: aK()("Baf2IslandForm", Hx),
        ...pS(ox),
        children: [(0, Ah.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Ox
        }), (0, Ah.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Ah.jsx)(Kx, {
            disabled: !cx,
            onClick: () => {
              cx && tx(Jx())
            },
            children: hx
          }), (0, Ah.jsx)(Ic.g, {
            onClick: ox,
            children: Sx(`${Xo}islandsCancel`)
          })]
        })]
      })
    }

    function zo(xx) {
      return "hidden" !== xx
    }

    function Wo(xx) {
      var Hx, Ox;
      let {
        card: Kx,
        keepOwn: hx,
        blocked: cx,
        maxIslands: Jx,
        serverNowMs: tx,
        nowMs: Sx,
        actions: Dx,
        full: ox,
        waits: ix,
        answered: Xx,
        mode: Ix,
        setMode: jx,
        pending: Nx,
        onSent: Ax,
        switchTo: fx,
        leave: Tx,
        coopOn: ax,
        openSocial: Px,
        t: zx
      } = xx;
      const Wx = mc(),
        Yx = Kx.baf2IslandActive,
        Fx = Yx ? null : function(xx, Hx) {
          if (xx <= 0) return null;
          const Ox = Hx - xx;
          if (Ox < Dh) return [`${DS}islandsPlayedJustNow`];
          if (Ox < oS) return [`${DS}islandsPlayedMinutes`, {
            minutes: String(Math.floor(Ox / Dh))
          }];
          if (Ox < iS) return [`${DS}islandsPlayedHours`, {
            hours: String(Math.floor(Ox / oS))
          }];
          const rx = Math.floor(Ox / iS);
          return 1 === rx ? [`${DS}islandsPlayedDay`] : [`${DS}islandsPlayedDays`, {
            days: String(rx)
          }]
        }(Kx.baf2IslandLastPlayedMs, tx),
        ux = void 0 === (dx = Kx.baf2IslandItems) ? null : 0 === dx ? [`${DS}islandsItemsNone`] : 1 === dx ? [`${DS}islandsItemsOne`] : [`${DS}islandsItems`, {
          count: String(dx)
        }];
      var dx;
      const Gx = function(xx) {
          return xx ? 1 === xx ? [`${DS}islandsWaitingOne`] : [`${DS}islandsWaiting`, {
            count: String(xx)
          }] : null
        }(Kx.baf2IslandWaiting),
        bx = Kx.baf2IslandUnreadable,
        Mx = Kx.baf2IslandCoop,
        Qx = QS(Kx, Dx, hx, ox, ax, cx),
        mx = (0, rx.useRef)(null);
      RS(null !== Ix, mx);
      const sx = () => {
          var xx;
          jx(null), null === (xx = mx.current) || void 0 === xx || xx.focus()
        },
        nx = (xx, Hx) => {
          sx(), null !== xx && Ax(xx, Hx)
        },
        lx = (xx, Hx) => zx(`${Xo}${xx}`, {
          time: jh(zx, Hx)
        });
      return (0, Ah.jsxs)("li", {
        ref: mx,
        tabIndex: -1,
        className: aK()("Baf2IslandCard", {
          Active: Yx,
          Pending: Nx,
          Shared: void 0 !== Mx
        }),
        children: [(0, Ah.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, Ah.jsx)("strong", {
            className: "Baf2IslandName",
            children: Kx.baf2IslandName
          }), Yx && (0, Ah.jsx)("span", {
            className: "Baf2IslandBadge",
            children: zx(`${Xo}islandsOnThis`)
          }), Mx && (0, Ah.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: zx(`${Xo}islandsShared`)
          })]
        }), "member" === (null === Mx || void 0 === Mx ? void 0 : Mx.baf2CoopRole) && (0, Ah.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: dS(zx, `${Xo}islandsSharedBy`, {
            owner: Mx.baf2CoopOwner
          })
        }), void 0 !== bx && (0, Ah.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: zx("newer" === bx ? `${Xo}islandsUnreadable` : `${Xo}islandsDamaged`)
        }), "corrupt" === bx && ox && (0, Ah.jsx)("p", {
          className: "Baf2IslandStats",
          children: zx(`${Xo}islandsDamagedFull`)
        }), void 0 === bx && (0, Ah.jsxs)(Ah.Fragment, {
          children: [(0, Ah.jsx)(wS, {
            tier: Kx.baf2IslandTier,
            t: zx
          }), (0, Ah.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, Ah.jsx)("span", {
              children: 1 === Kx.baf2IslandQuestsDone ? zx(`${Xo}islandsQuestsDoneOne`) : zx(`${Xo}islandsQuestsDone`, {
                count: String(Kx.baf2IslandQuestsDone)
              })
            }), (0, Ah.jsx)("span", {
              children: 1 === Kx.baf2IslandMachines ? zx(`${Xo}islandsMachinesOne`) : zx(`${Xo}islandsMachines`, {
                count: String(Kx.baf2IslandMachines)
              })
            }), ux && (0, Ah.jsx)("span", {
              children: zx(ux[0], ux[1])
            }), Gx && (0, Ah.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: zx(Gx[0], Gx[1])
            }), Fx && (0, Ah.jsx)("span", {
              children: zx(Fx[0], Fx[1])
            })]
          })]
        }), Mx && void 0 === Mx.baf2CoopState && "people" !== Ix && (0, Ah.jsx)(Ao, {
          members: Mx.baf2CoopMembers,
          t: zx
        }), null === Ix && (0, Ah.jsx)(fo, {
          card: Kx,
          answered: Xx,
          nowMs: Sx,
          t: zx
        }), Qx.note && (0, Ah.jsx)(BS, {
          note: Qx.note,
          className: aK()({
            Unreachable: void 0 !== (null === Mx || void 0 === Mx ? void 0 : Mx.baf2CoopState)
          }),
          t: zx
        }), "rename" === Ix && (0, Ah.jsx)(jo, {
          card: Kx,
          canRename: "enabled" === Qx.rename,
          done: nx,
          t: zx
        }), "delete" === Ix && (0, Ah.jsx)(No, {
          card: Kx,
          canDelete: "enabled" === Qx.delete,
          done: xx => {
            nx(xx, Mx ? "delete" : void 0)
          },
          t: zx
        }), "people" === Ix && (0, Ah.jsx)(To, {
          card: Kx,
          view: Qx,
          blocked: cx,
          maxIslands: Jx,
          answered: Xx,
          nowMs: Sx,
          done: sx,
          openSocial: Px,
          t: zx
        }), "leave" === Ix && (0, Ah.jsx)(Po, {
          className: "Leave",
          text: dS(zx, `${Xo}islandsLeaveConfirm`, {
            island: Kx.baf2IslandName,
            owner: null !== (Hx = null === (Ox = Kx.baf2IslandCoop) || void 0 === Ox ? void 0 : Ox.baf2CoopOwner) && void 0 !== Hx ? Hx : ""
          }),
          ConfirmButton: Ic.M,
          confirmLabel: zx(`${Xo}islandsLeaveYes`),
          canConfirm: "enabled" === Qx.leave,
          send: () => Io(Wx, Kx),
          done: xx => {
            nx(xx, "leave"), null !== xx && Yx && Tx()
          },
          t: zx
        }), "unshare" === Ix && (0, Ah.jsx)(Po, {
          className: "Unshare",
          text: dS(zx, `${Xo}islandsStopSharingConfirm`, {
            island: Kx.baf2IslandName
          }),
          ConfirmButton: Ic.r,
          confirmLabel: zx(`${Xo}islandsStopSharing`),
          canConfirm: "enabled" === Qx.unshare,
          send: () => Wx.sendIslandEdit(`baf2coopunshare ${Kx.baf2IslandId}`),
          done: xx => {
            nx(xx), null !== xx && Tx()
          },
          t: zx
        }), null === Ix && !Nx && (0, Ah.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Kx.baf2IslandName,
          children: [zo(Qx.switch) && (0, Ah.jsx)(Ic.r, {
            disabled: "enabled" !== Qx.switch,
            onClick: fx,
            children: "tryAgain" === Qx.switchLabel ? zx(`${Xo}islandsTryAgain`) : ix.switch > 0 ? lx("islandsSwitchIn", ix.switch) : zx(`${Xo}islandsSwitch`)
          }), zo(Qx.rename) && (0, Ah.jsx)(Ic.g, {
            disabled: "enabled" !== Qx.rename,
            onClick: () => {
              jx("rename")
            },
            children: zx(`${Xo}islandsRename`)
          }), zo(Qx.people) && (0, Ah.jsx)(Ic.g, {
            disabled: "enabled" !== Qx.people,
            onClick: () => {
              jx("people")
            },
            children: zx("players" === Qx.peopleLabel ? `${Xo}islandsPlayersButton` : `${Xo}islandsInviteButton`)
          }), zo(Qx.unshare) && (0, Ah.jsx)(Ic.g, {
            disabled: "enabled" !== Qx.unshare,
            onClick: () => {
              jx("unshare")
            },
            children: zx(`${Xo}islandsStopSharing`)
          }), zo(Qx.dismiss) && (0, Ah.jsx)(Ic.g, {
            disabled: "enabled" !== Qx.dismiss,
            onClick: () => {
              Ax(Io(Wx, Kx), "dismiss"), Yx && Tx()
            },
            children: zx(`${Xo}islandsDismiss`)
          }), zo(Qx.leave) && (0, Ah.jsx)(Ic.O, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Qx.leave,
            onClick: () => {
              jx("leave")
            },
            children: Yx && ix.switch > 0 ? lx("islandsLeaveIn", ix.switch) : zx(`${Xo}islandsLeave`)
          }), zo(Qx.delete) && (0, Ah.jsx)(Ic.O, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Qx.delete,
            onClick: () => {
              jx("delete")
            },
            children: ix.change > 0 && Qx.deleteWaits ? lx("islandsDeleteIn", ix.change) : zx(`${Xo}islandsDelete`)
          })]
        })]
      })
    }
    const Yo = "buildAFactory2Game:";

    function Fo(xx) {
      let {
        invite: Hx,
        actions: Ox,
        full: Kx,
        maxIslands: hx,
        waitSeconds: cx,
        focus: Jx,
        focused: tx,
        join: Sx,
        decline: Dx,
        t: ox
      } = xx;
      const [ix, Xx] = (0, rx.useState)(!1), Ix = (0, rx.useRef)(null);
      RS(ix, Ix), (0, rx.useEffect)((() => {
        var xx;
        Jx && (Xx(!0), null === (xx = Ix.current) || void 0 === xx || xx.focus(), tx())
      }), [Jx, tx]);
      const jx = function(xx, Hx, Ox, rx, Kx) {
          return Ox ? {
            join: !1,
            note: {
              key: `${DS}islandsJoinTooMany`,
              params: {
                max: String(rx)
              }
            }
          } : xx.baf2InvitePlayers >= Kx ? {
            join: !1,
            note: {
              key: `${DS}islandsJoinFull`
            }
          } : {
            join: Hx.switch,
            note: null
          }
        }(Hx, Ox, Kx, hx, 10),
        Nx = Hx.baf2InviteIsland,
        Ax = Hx.baf2InvitePlayers,
        fx = () => {
          var xx;
          Xx(!1), null === (xx = Ix.current) || void 0 === xx || xx.focus()
        },
        Tx = cx > 0 && null === jx.note ? ox(`${Yo}islandsJoinIn`, {
          time: jh(ox, cx)
        }) : ox(`${Yo}islandsJoin`);
      return (0, Ah.jsxs)("li", {
        ref: Ix,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...ix ? pS(fx) : {},
        children: [(0, Ah.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, Ah.jsx)("strong", {
            className: "Baf2IslandName",
            children: Nx
          })
        }), (0, Ah.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: dS(ox, `${Yo}islandsInvitedBy`, {
            owner: Hx.baf2InviteOwner
          })
        }), (0, Ah.jsx)(wS, {
          tier: Hx.baf2InviteTier,
          t: ox
        }), (0, Ah.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, Ah.jsx)("span", {
            children: 1 === Ax ? ox(`${Yo}islandsPlayersCountOne`) : ox(`${Yo}islandsPlayersCount`, {
              count: String(Ax)
            })
          })
        }), jx.note && (0, Ah.jsx)(BS, {
          note: jx.note,
          t: ox
        }), ix && (0, Ah.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: dS(ox, `${Yo}islandsJoinConfirm`, {
            island: Nx
          })
        }), !ix && (0, Ah.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Nx,
          children: [(0, Ah.jsx)(Ic.r, {
            disabled: !jx.join,
            onClick: () => {
              var xx;
              Xx(!0), null === (xx = Ix.current) || void 0 === xx || xx.focus()
            },
            children: Tx
          }), (0, Ah.jsx)(Ic.g, {
            onClick: Dx,
            children: ox(`${Yo}islandsDecline`)
          })]
        }), ix && (0, Ah.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Ah.jsx)(Ic.r, {
            disabled: !jx.join,
            onClick: Sx,
            children: ox(`${Yo}islandsJoinYes`)
          }), (0, Ah.jsx)(Ic.g, {
            onClick: fx,
            children: ox(`${Yo}islandsCancel`)
          })]
        })]
      })
    }

    function uo(xx) {
      let {
        invites: Hx,
        actions: Ox,
        full: rx,
        maxIslands: Kx,
        waitSeconds: hx,
        focus: cx,
        focused: Jx,
        leave: tx,
        declined: Sx,
        t: Dx
      } = xx;
      const ox = mc();
      return (0, Ah.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, Ah.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Dx(`${Yo}islandsInvitesTitle`)
        }), (0, Ah.jsx)("ul", {
          className: "Baf2IslandCards",
          children: Hx.map((xx => {
            const Hx = xx.baf2InviteId;
            return (0, Ah.jsx)(Fo, {
              invite: xx,
              actions: Ox,
              full: rx,
              maxIslands: Kx,
              waitSeconds: hx,
              focus: cx === Hx,
              focused: Jx,
              join: () => {
                ox.send(`baf2coopaccept ${Hx}`), tx()
              },
              decline: () => {
                ox.send(`baf2coopdecline ${Hx}`), Sx(Hx)
              },
              t: Dx
            }, Hx)
          }))
        })]
      })
    }
    const Go = "buildAFactory2Game:";

    function bo(xx) {
      let {
        cards: Hx,
        activeName: Ox,
        canStart: Kx,
        waitSeconds: hx,
        leave: cx,
        t: Jx
      } = xx;
      const tx = mc(),
        [Sx, Dx] = (0, rx.useState)(!1),
        [ox, ix] = (0, rx.useState)(""),
        Xx = (0, rx.useRef)(null);
      RS(Sx, Xx), (0, rx.useEffect)((() => {
        var xx;
        Sx && (null === (xx = Xx.current) || void 0 === xx || xx.focus())
      }), [Sx]);
      const Ix = NS(Hx),
        jx = IS(ox),
        Nx = jS(jx),
        Ax = () => {
          Kx && !Nx && (tx.send("" === jx || jx === Ix ? gx : `${gx} ${jx}`), cx())
        },
        fx = () => {
          var xx;
          Dx(!1), null === (xx = Xx.current) || void 0 === xx || xx.focus()
        };
      return (0, Ah.jsxs)("li", {
        ref: Xx,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...Sx ? pS(fx) : {},
        children: [(0, Ah.jsx)("strong", {
          className: "Baf2IslandName",
          children: Jx(`${Go}islandsNewTitle`)
        }), !Sx && (0, Ah.jsx)("p", {
          className: "Baf2IslandStats",
          children: Jx(`${Go}islandsNewNote`)
        }), Sx && (0, Ah.jsxs)(Ah.Fragment, {
          children: [(0, Ah.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: dS(Jx, `${Go}islandsNewConfirm`, {
              name: Ox
            })
          }), (0, Ah.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Jx(`${Go}islandsNewNameLabel`), (0, Ah.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: ox,
              placeholder: Ix,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: ES,
              onChange: xx => {
                ix(xx.target.value)
              },
              ...eS(Ax, fx)
            })]
          }), Nx && (0, Ah.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Jx(`${Go}islandsNameReserved`)
          })]
        }), (0, Ah.jsxs)("div", {
          className: aK()("Baf2IslandButtons", {
            Stacked: Sx
          }),
          children: [(0, Ah.jsx)(Ic.r, {
            disabled: !Kx || Sx && Nx,
            onClick: () => {
              if (!Sx) return ix(Ix), void Dx(!0);
              Ax()
            },
            children: hx > 0 ? Jx(`${Go}islandsNewIn`, {
              time: jh(Jx, hx)
            }) : Jx(Sx ? `${Go}islandsNewConfirmButton` : `${Go}islandsNew`)
          }), Sx && (0, Ah.jsx)(Ic.g, {
            onClick: fx,
            children: Jx(`${Go}islandsCancel`)
          })]
        })]
      })
    }

    function Mo(xx) {
      var Hx, Ox;
      let {
        message: Kx,
        arrivedAtMs: hx,
        close: cx,
        leave: Jx,
        openSocial: tx
      } = xx;
      const Sx = mc(),
        {
          t: Dx
        } = (0, YK.D)(),
        ox = VS(1e3),
        [ix, Xx] = (0, rx.useState)(null),
        [Ix, jx] = (0, rx.useState)(new Map),
        [Nx, Ax] = (0, rx.useState)(new Set),
        fx = Kx.baf2IslandCards,
        Tx = function(xx, Hx, Ox, rx) {
          return (null !== xx && void 0 !== xx ? xx : []).filter((xx => Hx + xx.baf2InviteLeftMs > Ox && !rx.has(xx.baf2InviteId)))
        }(Kx.baf2IslandsInvites, hx, ox, Nx),
        ax = Tx.map((xx => xx.baf2InviteId)).join(" "),
        Px = (0, rx.useRef)(null),
        zx = US(Px);
      qS(), (0, rx.useEffect)((() => {
        var xx, Hx;
        null !== (xx = Px.current) && void 0 !== xx && xx.contains(document.activeElement) || (null === (Hx = Px.current) || void 0 === Hx || Hx.focus())
      }), [Kx, ax]), (0, rx.useEffect)((() => {
        jx((xx => function(xx, Hx, Ox, rx) {
          const Kx = new Map;
          for (const hx of Hx) {
            const Hx = xx.get(hx.baf2IslandId);
            Hx && (void 0 !== Hx.untilGone || rx < Hx.answer) && WS(Hx, hx, Ox) && Kx.set(hx.baf2IslandId, Hx)
          }
          return Kx.size === xx.size ? xx : Kx
        }(xx, Kx.baf2IslandCards, Date.now(), Kx.baf2IslandsAnswered)))
      }), [Kx]);
      const Wx = XS(hx, Kx.baf2IslandsWaitMs, ox),
        Yx = Kx.baf2IslandsBlocked,
        Fx = aS(Yx, Wx),
        ux = function(xx, Hx) {
          const Ox = aS(xx, 0);
          return {
            switch: Ox.switch ? Hx : 0,
            change: Ox.change ? Hx : 0
          }
        }(Yx, Wx),
        dx = fx.length >= Kx.baf2IslandsMax,
        Gx = fx.length > 0,
        bx = function(xx, Hx, Ox) {
          return xx + Math.max(0, Ox - Hx)
        }(Kx.baf2IslandsNowMs, hx, ox),
        Mx = null !== (Hx = null === (Ox = fx.find((xx => xx.baf2IslandActive))) || void 0 === Ox ? void 0 : Ox.baf2IslandName) && void 0 !== Hx ? Hx : "",
        Qx = function(xx) {
          const Hx = xx.filter(MS).length;
          return Hx <= 1 && Hx < xx.length
        }(fx),
        mx = !0 === Kx.baf2IslandsCoop,
        sx = function(xx, Hx) {
          const Ox = xx.find((xx => xx.baf2IslandActive)),
            rx = null === Ox || void 0 === Ox ? void 0 : Ox.baf2IslandCoop;
          return Ox && "member" === (null === rx || void 0 === rx ? void 0 : rx.baf2CoopRole) ? {
            key: `${DS}islandsKeepOwnMember`,
            names: {
              owner: rx.baf2CoopOwner,
              island: Ox.baf2IslandName
            }
          } : {
            key: Hx ? `${DS}islandsKeepOwn` : `${DS}islandsKeepOwnSolo`
          }
        }(fx, mx),
        [nx, lx] = (0, rx.useState)(null);
      (0, rx.useEffect)((() => {
        void 0 !== Kx.baf2IslandsFocusInvite && lx(Kx.baf2IslandsFocusInvite)
      }), [Kx]);
      const ex = (0, rx.useCallback)((() => {
          lx(null)
        }), []),
        px = ix ? fx.find((xx => xx.baf2IslandId === ix.id)) : void 0,
        Ex = ix && px && "hidden" !== QS(px, Fx, Qx, dx, mx, Yx)[ix.mode] ? ix : null;
      return (0, Ah.jsx)(Xc.e, {
        close: cx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Ah.jsxs)("section", {
          ref: Px,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: zx ? {
            marginTop: `${zx.marginTop}px`,
            maxHeight: `${zx.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, Ah.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ah.jsxs)("div", {
              children: [(0, Ah.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Dx(`${Go}islandsTitle`)
              }), Gx && (0, Ah.jsx)("p", {
                children: Dx(`${Go}islandsSubtitle`, {
                  count: String(fx.length),
                  max: String(Kx.baf2IslandsMax)
                })
              })]
            }), (0, Ah.jsx)(Ic.j, {
              ariaLabel: Dx(`${Go}islandsClose`),
              onClick: cx
            })]
          }), (0, Ah.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Yx && (0, Ah.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: dS(Dx, AS(Yx, fS(fx)), {
                island: Mx
              })
            }), Gx && Tx.length > 0 && (0, Ah.jsx)(uo, {
              invites: Tx,
              actions: Fx,
              full: dx,
              maxIslands: Kx.baf2IslandsMax,
              waitSeconds: ux.switch,
              focus: nx,
              focused: ex,
              leave: Jx,
              declined: xx => {
                Ax((Hx => new Set(Hx).add(xx)))
              },
              t: Dx
            }), Gx && (0, Ah.jsxs)(Ah.Fragment, {
              children: [dx && (0, Ah.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Dx(`${Go}islandsFull`, {
                  max: String(Kx.baf2IslandsMax)
                })
              }), (0, Ah.jsx)("p", {
                className: "Baf2IslandsNote",
                children: dS(Dx, sx.key, sx.names)
              }), (0, Ah.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [fx.map((xx => {
                  const Hx = xx.baf2IslandId;
                  return (0, Ah.jsx)(Wo, {
                    card: xx,
                    keepOwn: Qx,
                    coopOn: mx,
                    openSocial: tx,
                    blocked: Yx,
                    maxIslands: Kx.baf2IslandsMax,
                    serverNowMs: bx,
                    nowMs: ox,
                    actions: Fx,
                    full: dx,
                    waits: ux,
                    answered: Kx.baf2IslandsAnswered,
                    mode: (null === Ex || void 0 === Ex ? void 0 : Ex.id) === Hx ? Ex.mode : null,
                    setMode: xx => {
                      Xx(null === xx ? null : {
                        id: Hx,
                        mode: xx
                      })
                    },
                    pending: WS(Ix.get(Hx), xx, ox),
                    onSent: (Ox, rx) => {
                      jx((Kx => {
                        const hx = {
                          atMs: Date.now(),
                          from: xx.baf2IslandName,
                          answer: Ox
                        };
                        return new Map(Kx).set(Hx, rx ? {
                          ...hx,
                          untilGone: rx
                        } : hx)
                      }))
                    },
                    leave: Jx,
                    switchTo: () => {
                      Sx.send(`baf2islandswitch ${Hx}`), Jx()
                    },
                    t: Dx
                  }, Hx)
                })), !dx && (0, Ah.jsx)(bo, {
                  cards: fx,
                  activeName: Mx,
                  canStart: Fx.change,
                  waitSeconds: ux.change,
                  leave: Jx,
                  t: Dx
                })]
              })]
            })]
          })]
        })
      })
    }
    var Qo = Ox(4492);
    const mo = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        bO: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      so = Object.keys(mo),
      no = new Set([...Object.keys(gH), ...[...sH.Press.recipes, ...sH["Wire Mill"].recipes].map((xx => xx.output))]),
      eo = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      po = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Eo = / Bar$|Alloy$/,
      Ro = /Porkchop|Beef|Mutton|Venison|Steak/,
      Uo = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const qo = (0, rx.memo)((function(xx) {
      let {
        item: Hx,
        name: Ox,
        amount: rx,
        selected: Kx,
        small: hx,
        onPick: cx
      } = xx;
      return (0, Ah.jsxs)("button", {
        type: "button",
        className: aK()("Baf2TermTile", {
          On: Kx,
          Small: hx
        }),
        "aria-label": `${Ox}: ${rx}`,
        "aria-pressed": Kx,
        onClick: () => {
          cx(Hx)
        },
        children: [(0, Ah.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, Ah.jsx)(uK.b, {
            itemName: Hx,
            amount: 0
          })
        }), (0, Ah.jsx)("span", {
          className: "Baf2TermCount",
          children: Xh(rx, 1e4)
        }), !hx && (0, Ah.jsx)("span", {
          className: "Baf2TermName",
          children: Ox
        })]
      })
    }));

    function Lo(xx) {
      let {
        store: Hx,
        close: Ox,
        send: Kx
      } = xx;
      const {
        t: hx
      } = (0, YK.D)(), {
        isTouchScreen: cx
      } = (0, AK.k)(["isTouchScreen"]);
      ! function(xx) {
        const [Hx, Ox] = (0, rx.useState)(xx.version);
        (0, rx.useEffect)((() => (Ox(xx.version), xx.subscribe((() => {
          Ox(xx.version)
        })))), [xx])
      }(Hx);
      const [Jx, tx] = (0, rx.useState)("all"), [Sx, Dx] = (0, rx.useState)(!1), [ox, ix] = (0, rx.useState)(""), [Xx, Ix] = (0, rx.useState)(""), [jx, Nx] = (0, rx.useState)(null), [Ax, fx] = (0, rx.useState)(!1), [Tx, ax, Px] = function() {
        const xx = (0, rx.useRef)(null),
          [Hx, Ox] = (0, rx.useState)(!1),
          Kx = () => {
            const Hx = xx.current;
            Ox(null !== Hx && Hx.scrollLeft + Hx.clientWidth < Hx.scrollWidth - 1)
          };
        return (0, rx.useEffect)(Kx), (0, rx.useEffect)((() => {
          const Hx = xx.current;
          if (!Hx) return;
          const Ox = new ResizeObserver(Kx);
          return Ox.observe(Hx), () => {
            Ox.disconnect()
          }
        }), []), [xx, Hx, Kx]
      }(), zx = (0, rx.useMemo)((() => new Map), [hx]), Wx = xx => {
        let Hx = zx.get(xx);
        return void 0 === Hx && (Hx = function(xx, Hx) {
          const Ox = /^(.+) \((.+)\)$/.exec(xx);
          return Ox ? Hx(Ox[2], Ox[1]) : xx
        }((0, yK.e)(hx, xx), ((xx, Hx) => hx("buildAFactory2Game:terminalTileKind", {
          kind: xx,
          base: Hx
        }))), zx.set(xx, Hx)), Hx
      }, Yx = Hx.isReadOnly(), Fx = Ax && !Yx, ux = Hx.recent(), dx = Hx.items(), Gx = Xx.trim().toLowerCase(), bx = Fx ? Hx.heldItems(jx) : ("recent" === Jx ? ux : dx).filter((xx => {
        const Hx = Wx(xx);
        return ("all" === Jx || "recent" === Jx || function(xx) {
          return ch(xx) ? "farm" : eo.test(xx) ? "nuclear" : Eo.test(xx) ? "bars" : Ro.test(xx) ? "farm" : po.test(xx) ? "bO" : no.has(xx) ? "parts" : Uo.test(xx) ? "farm" : "other"
        }(xx) === Jx) && ("" === Gx || Hx.toLowerCase().includes(Gx)) && ("" === ox || Hx.toUpperCase().startsWith(ox))
      })), Mx = new Set(dx.map((xx => Wx(xx).charAt(0).toUpperCase()))), Qx = xx => Fx ? Hx.heldAmount(xx) : Hx.amount(xx), mx = !Fx && "recent" !== Jx && ux.length > 0, sx = function(xx, Hx) {
        return null !== xx && Hx.includes(xx) ? xx : null
      }(jx, mx ? [...bx, ...ux] : bx), nx = null === sx ? 0 : Hx.amount(sx), lx = null === sx ? 0 : Qx(sx), ex = (0, rx.useCallback)((xx => {
        Nx((Hx => Hx === xx ? null : xx))
      }), []), px = xx => lx > 0 || Fx && null === sx && "fill" === xx && bx.length > 0, Ex = Fx ? [
        ["one", hx("buildAFactory2Game:terminalStoreOne")],
        ["stack", hx("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", hx(null === sx ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", hx("buildAFactory2Game:terminalTakeOne")],
        ["stack", hx("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", hx("buildAFactory2Game:terminalFill")]
      ], Rx = Fx ? hx("buildAFactory2Game:terminalStoreEmpty") : "" !== ox ? hx("buildAFactory2Game:terminalEmptyLetter", {
        letter: ox
      }) : "" !== Gx ? hx("buildAFactory2Game:terminalEmptySearch", {
        query: Xx
      }) : hx("buildAFactory2Game:terminalEmpty");
      return (0, Ah.jsx)(Xc.e, {
        close: Ox,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, Ah.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, Ah.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ah.jsxs)("div", {
              children: [(0, Ah.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: hx(Hx.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, Ah.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, Ah.jsx)("span", {
                  className: aK()({
                    Off: Fx
                  }),
                  children: hx("buildAFactory2Game:terminalSubtitle", {
                    count: String(Hx.siloCount())
                  })
                }), !Yx && (0, Ah.jsx)("span", {
                  className: aK()({
                    Off: !Fx
                  }),
                  children: hx("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Yx && (0, Ah.jsx)(Qo.b, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: hx("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: hx("buildAFactory2Game:terminalModeStore")
              }],
              value: Fx ? "store" : "take",
              onChange: xx => {
                fx("store" === xx), Nx(null)
              },
              ariaLabel: hx("buildAFactory2Game:terminalModes")
            }), (0, Ah.jsx)(Ic.j, {
              onClick: Ox
            })]
          }), (0, Ah.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, Ah.jsxs)("div", {
              className: aK()("Baf2TermTools", {
                Hidden: Fx
              }),
              children: [(0, Ah.jsx)("div", {
                ref: Tx,
                className: aK()("Baf2TermChips", {
                  MoreRight: ax
                }),
                onScroll: Px,
                children: Sx ? (0, Ah.jsxs)(Ah.Fragment, {
                  children: [(0, Ah.jsx)("button", {
                    type: "button",
                    "aria-label": hx("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Dx(!1), ix("")
                    },
                    children: "\u2190"
                  }), [...Mx].sort().map((xx => (0, Ah.jsx)("button", {
                    type: "button",
                    className: aK()({
                      On: ox === xx
                    }),
                    onClick: () => {
                      ix(ox === xx ? "" : xx)
                    },
                    children: xx
                  }, xx)))]
                }) : (0, Ah.jsxs)(Ah.Fragment, {
                  children: [(0, Ah.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Dx(!0)
                    },
                    children: hx("buildAFactory2Game:terminalLetters")
                  }), so.map((xx => (0, Ah.jsx)("button", {
                    type: "button",
                    className: aK()({
                      On: Jx === xx
                    }),
                    onClick: () => {
                      tx(xx)
                    },
                    children: hx(mo[xx])
                  }, xx)))]
                })
              }), !cx && (0, Ah.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Xx,
                placeholder: hx("buildAFactory2Game:terminalSearch"),
                "aria-label": hx("buildAFactory2Game:terminalSearch"),
                onChange: xx => {
                  Ix(xx.target.value)
                },
                onKeyDown: xx => {
                  xx.stopPropagation()
                }
              }), (0, Ah.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": hx("buildAFactory2Game:terminalResort"),
                title: hx("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  Hx.resort()
                },
                children: "\u21c5"
              })]
            }), mx && (0, Ah.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, Ah.jsx)("span", {
                children: hx(mo.recent)
              }), ux.map((xx => (0, Ah.jsx)(qo, {
                item: xx,
                name: Wx(xx),
                amount: Hx.amount(xx),
                selected: sx === xx,
                small: !0,
                onPick: ex
              }, xx)))]
            }), (0, Ah.jsx)("div", {
              className: "Baf2TermTiles",
              children: bx.length > 0 ? bx.map((xx => (0, Ah.jsx)(qo, {
                item: xx,
                name: Wx(xx),
                amount: Qx(xx),
                selected: sx === xx,
                onPick: ex
              }, xx))) : (0, Ah.jsx)("p", {
                className: "Baf2TermEmpty",
                children: Rx
              })
            }), (0, Ah.jsxs)("div", {
              className: aK()("Baf2TermActions", {
                Hidden: Fx && 0 === bx.length
              }),
              children: [(0, Ah.jsx)("span", {
                className: "Baf2TermPicked",
                children: Yx ? (0, Ah.jsxs)(Ah.Fragment, {
                  children: [null !== sx && nx > 0 ? Wx(sx) : hx("buildAFactory2Game:terminalVisiting"), (0, Ah.jsx)("small", {
                    children: hx("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== sx ? (0, Ah.jsxs)(Ah.Fragment, {
                  children: [Wx(sx), (0, Ah.jsx)("small", {
                    children: hx("buildAFactory2Game:terminalStored", {
                      amount: nx.toLocaleString()
                    })
                  })]
                }) : hx(Fx ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Yx && Ex.map((xx => {
                let [Ox, rx] = xx;
                const hx = "fill" === Ox ? Ic.l : Ic.g;
                return (0, Ah.jsx)(hx, {
                  className: "Baf2TermTake",
                  disabled: !px(Ox),
                  onClick: () => {
                    (xx => {
                      px(xx) && Kx(null === sx ? Hx.putAll() : Fx ? Hx.put(xx, sx) : Hx.take(xx, sx))
                    })(Ox)
                  },
                  children: rx
                }, Ox)
              }))]
            })]
          })]
        })
      })
    }

    function Vo(xx) {
      let {
        kind: Hx,
        icon: Ox,
        label: rx,
        number: Kx,
        preview: hx,
        note: cx,
        tone: Jx = null,
        share: tx,
        onExplain: Sx
      } = xx;
      return (0, Ah.jsxs)("button", {
        type: "button",
        className: aK()("NxLane", Hx, {
          Warn: "warn" === Jx,
          Danger: "danger" === Jx
        }),
        onClick: Sx,
        children: [(0, Ah.jsxs)("span", {
          className: "NxLaneHead",
          children: [Ox, (0, Ah.jsx)("span", {
            className: "NxLaneLabel",
            children: rx
          })]
        }), (0, Ah.jsxs)("span", {
          className: "NxLaneNum",
          children: [Kx, hx && (0, Ah.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", hx]
          })]
        }), (0, Ah.jsx)("span", {
          className: "NxLaneNote",
          children: cx
        }), void 0 !== tx && (0, Ah.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, tx)) + "%"
          }
        })]
      })
    }

    function wo(xx) {
      let {
        kind: Hx,
        step: Ox,
        short: rx,
        planned: Kx
      } = xx;
      return (0, Ah.jsx)("i", {
        className: aK()("NxPipe", Hx, `Step${Ox}`, {
          Short: rx,
          Planned: Kx
        }),
        "aria-hidden": "true"
      })
    }

    function Bo(xx) {
      let {
        max: Hx,
        bands: Ox,
        ticks: rx,
        now: Kx,
        settle: hx,
        settleTone: cx,
        onExplain: Jx
      } = xx;
      const tx = xx => Math.max(0, Math.min(Hx, xx)) / Hx * 100 + "%";
      let Sx = 0;
      return (0, Ah.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Jx,
        children: [(0, Ah.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [Ox.map((xx => {
            const Hx = {
              bottom: tx(Sx),
              height: `calc(${tx(xx.upTo)} - ${tx(Sx)})`
            };
            return Sx = xx.upTo, (0, Ah.jsx)("i", {
              className: aK()("NxGaugeBand", xx.kind),
              style: Hx
            }, xx.kind)
          })), null !== Kx && (0, Ah.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: tx(Kx)
            }
          }), void 0 !== hx && null !== hx && (0, Ah.jsx)("i", {
            className: aK()("NxGaugeSettle", {
              Bad: "bad" === cx
            }),
            style: {
              bottom: tx(hx)
            }
          })]
        }), (0, Ah.jsx)("span", {
          className: "NxGaugeTicks",
          children: rx.map((xx => (0, Ah.jsx)("small", {
            style: {
              bottom: tx(xx)
            },
            children: xx
          }, xx)))
        })]
      })
    }

    function Zo(xx) {
      const [Hx, Ox] = (0, rx.useState)(null), [Kx, hx] = (0, rx.useState)((() => {
        try {
          return null === window.localStorage.getItem(xx)
        } catch {
          return !1
        }
      })), cx = (0, rx.useRef)(null);
      (0, rx.useEffect)((() => () => {
        null !== cx.current && clearTimeout(cx.current)
      }), []);
      const Jx = (0, rx.useCallback)((Hx => {
          Ox(Hx), hx(!1);
          try {
            window.localStorage.setItem(xx, "1")
          } catch {}
          null !== cx.current && clearTimeout(cx.current), cx.current = setTimeout((() => {
            cx.current = null, Ox(null)
          }), 5e3)
        }), [xx]),
        tx = (0, rx.useCallback)(((Hx, Ox) => {
          const rx = `${xx}:${Hx}`;
          try {
            if (null !== window.localStorage.getItem(rx)) return;
            window.localStorage.setItem(rx, "1")
          } catch {
            return
          }
          Jx(Ox)
        }), [Jx, xx]);
      return {
        explained: Hx,
        hinting: Kx,
        explain: Jx,
        explainOnce: tx
      }
    }

    function go(xx) {
      let {
        text: Hx,
        tone: Ox,
        explained: rx
      } = xx;
      return (0, Ah.jsxs)("p", {
        className: aK()("NxStatus", null === rx ? Ox : "Explain"),
        "aria-live": "polite",
        children: [null !== rx && (0, Ah.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== rx && void 0 !== rx ? rx : Hx]
      })
    }
    const Co = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function ko(xx, Hx) {
      const Ox = Number(xx[Hx]);
      return 1 === Ox || 2 === Ox || 3 === Ox ? Ox : 0
    }

    function yo(xx) {
      return !!It("reactor", xx.baf2RxNeed) || void 0 !== xx.baf2RxLayout && xx.baf2RxNeed.some((xx => {
        let [Hx, Ox] = xx;
        return Ox > 0 && Co.includes(Hx)
      }))
    }
    const vo = "buildAFactory2Game:";

    function xi(xx) {
      let {
        status: Hx,
        store: Ox,
        busy: rx
      } = xx;
      const {
        t: Kx
      } = (0, YK.D)();
      return function(xx) {
        return 0 !== (xx.baf2RxFlags & jH) && (!xx.baf2RxFormed || void 0 !== xx.baf2RxLayout)
      }(Hx) ? (0, Ah.jsx)(Ic.l, {
        disabled: !yo(Hx) || rx,
        onClick: () => {
          Ox.tap("fill", (() => {
            Ox.send("fill")
          }))
        },
        children: Kx(void 0 !== Hx.baf2RxLayout ? `${vo}rxFillLayout` : `${vo}rxFill`)
      }) : null
    }

    function Hi(xx) {
      let {
        status: Hx,
        store: Ox,
        readOnly: Kx,
        bare: hx = !1
      } = xx;
      const {
        t: cx
      } = (0, YK.D)(), Jx = Hx.baf2RxLayout, [tx, Sx, Dx] = Hx.baf2RxDims, ox = (0, rx.useMemo)((() => {
        if (void 0 === Jx) return 0;
        const xx = Uint8Array.from(Jx, ((xx, Hx) => ko(Jx, Hx)));
        return wJ([tx - 2, Sx - 2, Dx - 2], xx).max
      }), [Jx, tx, Sx, Dx]);
      return void 0 === Jx ? null : (0, Ah.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!hx && (0, Ah.jsx)("span", {
          className: "Baf2RxHint",
          children: cx(`${vo}rxLayoutLine`, {
            amount: zt(ox)
          })
        }), !Kx && (0, Ah.jsx)(Ic.g, {
          onClick: () => {
            Ox.send("layout", 0)
          },
          children: cx(`${vo}rxLayoutHide`)
        })]
      })
    }
    const Oi = "buildAFactory2Game:",
      ri = {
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

    function Ki(xx) {
      let {
        id: Hx,
        title: Ox,
        body: rx,
        bodyParams: Kx,
        yes: hx,
        cancel: cx,
        confirm: Jx
      } = xx;
      const {
        t: tx
      } = (0, YK.D)();
      return (0, Ah.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": Hx,
        children: [(0, Ah.jsx)("h3", {
          id: Hx,
          children: tx(Ox)
        }), (0, Ah.jsx)("p", {
          children: tx(rx, Kx)
        }), (0, Ah.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, Ah.jsx)(Ic.h, {
            onClick: cx,
            children: tx(`${Oi}rxCancel`)
          }), (0, Ah.jsx)(Ic.M, {
            onClick: Jx,
            children: tx(hx)
          })]
        })]
      })
    }

    function ci(xx) {
      const [Hx, Ox] = (0, rx.useState)((() => xx.get()));
      return (0, rx.useEffect)((() => (Ox(xx.get()), xx.subscribe((() => {
        Ox(xx.get())
      })))), [xx]), Hx
    }

    function Ji(xx) {
      let {
        kind: Hx,
        cap: Ox,
        busy: Kx = !1,
        whyNot: hx = null,
        apart: cx
      } = xx;
      const {
        t: Jx
      } = (0, YK.D)(), [tx, Sx] = (0, rx.useState)(!1), Dx = null !== hx, ox = (0, rx.useRef)(null);
      if ((0, rx.useEffect)((() => {
          Dx && Sx(!1)
        }), [Dx]), (0, rx.useLayoutEffect)((() => {
          var xx;
          const Hx = null === (xx = ox.current) || void 0 === xx ? void 0 : xx.firstElementChild;
          Dx ? null === Hx || void 0 === Hx || Hx.setAttribute("aria-disabled", "true") : Kx || null === Hx || void 0 === Hx || Hx.removeAttribute("aria-disabled")
        })), !tx || Dx) return (0, Ah.jsx)("span", {
        ref: ox,
        className: "Baf2RxApartWrap",
        children: (0, Ah.jsx)(Ic.h, {
          disabled: Kx,
          className: aK()({
            Baf2RxNotYet: Dx
          }),
          onClick: () => {
            hx ? hx() : Sx(!0)
          },
          children: Jx(`${Oi}rxApart`)
        })
      });
      const ix = "battery" === Hx,
        Xx = void 0 === Ox ? `${Oi}batApartConfirmBodyPlan` : `${Oi}batApartConfirmBody`;
      return (0, Ah.jsx)(Ki, {
        id: `baf2ApartTitle_${Hx}`,
        title: ix ? `${Oi}batApartConfirmTitle` : `${Oi}rxApartConfirmTitle`,
        body: ix ? Xx : `${Oi}rxApartConfirmBody`,
        bodyParams: void 0 === Ox ? void 0 : {
          cap: Ox
        },
        yes: `${Oi}rxApart`,
        cancel: () => {
          Sx(!1)
        },
        confirm: () => {
          Sx(!1), cx()
        }
      })
    }

    function ti(xx) {
      let {
        mood: Hx,
        big: Ox
      } = xx;
      const rx = ri[Hx],
        Kx = [];
      return rx.rows.forEach(((xx, Hx) => {
        for (let Ox = 0; Ox < xx.length; Ox++) "." !== xx[Ox] && Kx.push((0, Ah.jsx)("rect", {
          x: Ox + 1,
          y: Hx + 1,
          width: 1,
          height: 1,
          fill: "w" === xx[Ox] ? "#8fd3ff" : rx.colour
        }, `${Ox},${Hx}`))
      })), (0, Ah.jsxs)("svg", {
        className: aK()("Baf2RxFace", {
          Big: Ox,
          Alarm: "alarm" === Hx
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, Ah.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, Ah.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), Kx]
      })
    }

    function Si(xx) {
      return ih(xx, "+").replace("+", "")
    }

    function Di(xx) {
      let {
        kind: Hx,
        dims: Ox,
        cap: rx,
        disabled: Kx,
        compact: hx,
        resize: cx
      } = xx;
      const {
        t: Jx
      } = (0, YK.D)(), {
        min: tx,
        max: Sx
      } = EO(Hx), Dx = Math.min(rx, Sx), ox = [`${Oi}rxWide`, `${Oi}rxTall`, `${Oi}rxDeep`], ix = {
        w: String(Ox[0]),
        h: String(Ox[1]),
        d: String(Ox[2]),
        blocks: String(Pt(Hx, Ox))
      };
      return (0, Ah.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, Ah.jsx)("div", {
          className: "Baf2RxSteppers",
          children: Ox.map(((xx, Hx) => {
            const hx = rx => {
                const Kx = [Ox[0], Ox[1], Ox[2]];
                Kx[Hx] = xx + rx, cx(Kx)
              },
              ix = xx >= Dx;
            return (0, Ah.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, Ah.jsx)("button", {
                type: "button",
                "aria-label": Jx(`${Oi}rxSmaller`),
                disabled: Kx || xx <= tx,
                onClick: () => {
                  hx(-1)
                },
                children: "\u2212"
              }), (0, Ah.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [xx, (0, Ah.jsx)("small", {
                  children: Jx(ox[Hx])
                })]
              }), (0, Ah.jsx)("button", {
                type: "button",
                "aria-label": Jx(`${Oi}rxBigger`),
                disabled: Kx || ix,
                onClick: () => {
                  hx(1)
                },
                children: ix && rx < Sx ? "\ud83d\udd12" : "+"
              })]
            }, ox[Hx])
          }))
        }), !hx && (0, Ah.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === Hx ? Jx(`${Oi}rxSizeLine`, {
            ...ix,
            water: String(Tt(Ox))
          }) : Jx(`${Oi}batSizeLine`, ix)
        })]
      })
    }

    function oi(xx) {
      let {
        on: Hx,
        label: Ox,
        disabled: rx,
        locked: Kx,
        pending: hx,
        toggle: cx
      } = xx;
      return (0, Ah.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": Hx,
        disabled: rx,
        "aria-disabled": Kx || void 0,
        className: aK()("Baf2RxSwitch", {
          On: Hx,
          Locked: Kx,
          Pending: hx
        }),
        onClick: cx,
        children: [(0, Ah.jsx)("span", {
          className: "Baf2RxKnob"
        }), Ox]
      })
    }
    const ii = "buildAFactory2Game:",
      Xi = .95;

    function Ii(xx, Hx) {
      return 0 !== (xx.baf2RxFlags & Hx)
    }

    function ji(xx) {
      return "cryo" === xx ? yx.p : yx.r
    }

    function Ni(xx) {
      var Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx;
      return xx.baf2RxCryo ? {
        kX: "cryo",
        usePerS: null !== (Kx = xx.baf2RxCryoUse) && void 0 !== Kx ? Kx : 0,
        needPerS: null !== (hx = xx.baf2RxCryoNeed) && void 0 !== hx ? hx : 0,
        inPerS: null !== (cx = xx.baf2RxCryoIn) && void 0 !== cx ? cx : 0,
        stored: null !== (Jx = xx.baf2RxCryoStored) && void 0 !== Jx ? Jx : 0,
        makersShort: null !== (tx = xx.baf2RxMixersShort) && void 0 !== tx ? tx : 0,
        waterBeside: null !== (Sx = xx.baf2RxWaterUse) && void 0 !== Sx ? Sx : 0,
        pct: xx.baf2RxWater
      } : {
        kX: "water",
        usePerS: null !== (Hx = xx.baf2RxWaterUse) && void 0 !== Hx ? Hx : 0,
        needPerS: null !== (Ox = xx.baf2RxWaterNeed) && void 0 !== Ox ? Ox : 0,
        inPerS: xx.baf2RxWaterIn,
        stored: xx.baf2RxWaterStored,
        makersShort: null !== (rx = xx.baf2RxCondensersShort) && void 0 !== rx ? rx : 0,
        waterBeside: 0,
        pct: xx.baf2RxWater
      }
    }

    function Ai(xx) {
      const Hx = "running" === xx.baf2RxState || "idle" === xx.baf2RxState;
      return xx.baf2RxFormed && xx.baf2RxTarget !== xx.baf2RxThrottle && Hx ? fi(xx, xx.baf2RxTarget) : null
    }

    function fi(xx, Hx) {
      const [Ox, rx, Kx, , , , hx, , cx] = xx.baf2RxStats, Jx = Ii(xx, XH), tx = Ni(xx), Sx = tx.pct / 100, {
        gen: Dx,
        out: ox,
        load: ix
      } = function(xx, Hx, Ox, rx) {
        const Kx = Ox ? pJ : 1,
          hx = Math.min(xx.fuelHeat * Kx * Math.max(0, Math.min(1, Hx)), xx.size * Kx);
        return {
          gen: hx,
          out: hx,
          load: rt(hx, xx.cooling, rx)
        }
      }({
        fuelHeat: Ox,
        cooling: rx,
        size: Kx
      }, Hx / 100, Jx, Sx), Xx = ht(hx || VJ(...xx.baf2RxDims)), Ix = xx.baf2RxHeat, jx = Math.abs(ix - Ix), Nx = function(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : yx.r;
        const hx = Ox ? pJ : 1,
          cx = Math.min(xx.fuelHeat * hx * Hx / 100, xx.size * hx),
          Jx = cx,
          tx = xx.fuelHeat * hx,
          Sx = xx.cooling * Ot(rx.pct / 100),
          Dx = tx > 0 && Sx < xx.size * hx ? Math.floor(100 * Sx / tx) : 100,
          ox = cx * Kx - rx.inPerS;
        return {
          out: Jx,
          hotAbove: Dx >= 100 ? null : Math.max(0, Dx),
          waterSecs: rx.pct >= 100 && ox > 1e-6 ? Math.max(0, rx.stored) / ox : null
        }
      }({
        fuelHeat: Ox,
        cooling: rx,
        size: Kx
      }, Hx, Jx, {
        pct: tx.pct,
        inPerS: tx.inPerS,
        stored: tx.stored
      }, ji(tx.kX));
      return {
        pct: Hx,
        out: ox,
        coolPerS: Dx * ji(tx.kX),
        pelletsPerMin: cx > 0 ? ox / cx * 60 : 0,
        settle: ix,
        settleS: jx > 2 ? Xx * Math.log(jx / 2) : 0,
        overheatS: ix > 100 && Ix < 100 ? Xx * Math.log((ix - Ix) / (ix - 100)) : null,
        hotAbove: Nx.hotAbove,
        coolantSecs: Nx.waterSecs
      }
    }

    function Ti(xx) {
      return xx.baf2RxThrottle <= 0 && "running" !== xx.baf2RxState ? 0 : fi(xx, xx.baf2RxTarget).pelletsPerMin / 60
    }

    function ai(xx, Hx) {
      if (xx <= 0 || Hx <= 0) return 0;
      const Ox = xx / Hx;
      return Ox < .25 ? 1 : Ox < .5 ? 2 : Ox < .8 ? 3 : 4
    }

    function Pi(xx, Hx) {
      const Ox = {};
      for (const [rx, Kx] of Object.entries(Hx.params)) Ox[rx] = "time" === rx ? jh(xx, Kx) : "amount" === rx ? zt(Kx) : String(Math.round(Kx));
      return xx(Hx.key, Ox)
    }

    function zi(xx, Hx) {
      return {
        key: `${ii}${xx}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: Hx
      }
    }

    function Wi(xx) {
      var Hx;
      const Ox = Ii(xx, XH),
        rx = "running" === xx.baf2RxState,
        Kx = St(xx),
        hx = xx.baf2RxHeat;
      var cx;
      if (rx && hx > lJ) return {
        key: null !== (cx = Kx.fix) && void 0 !== cx ? cx : `${ii}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Jx = rx ? fi(xx, xx.baf2RxTarget).coolantSecs : null,
        tx = "cryo" === Ni(xx).kX;
      if (null !== Jx && Jx >= 1 && Jx <= 30) return zi(tx ? "rxWarnCryo" : "rxWarnWater", "bad");
      const Sx = qJ(VJ(...xx.baf2RxDims)).waste,
        Dx = rx ? jt(xx, Sx, Ti(xx)).fullInS : null;
      if (null !== Dx && Dx <= 120 && xx.baf2RxWaste >= .5 * Sx) return zi("rxWarnWaste", "warn");
      if (null !== Jx && Jx >= 1) return zi(tx ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Jx
      });
      const ox = "noWater" === xx.baf2RxState && hx > lJ;
      if (xx.baf2RxDamage >= 1 && !ox) return zi("rxDamagedHeals", "warn", {
        pct: xx.baf2RxDamage
      });
      if (xx.baf2RxCryoCut) return zi("rxFix_cryoCut", "warn");
      const ix = Ni(xx);
      if ("noWater" === xx.baf2RxState && "cryo" === ix.kX) return zi("noWater" === xx.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Xx = Kx.fix === `${ii}rxFix_scramCool` || "idle" === xx.baf2RxState && xx.baf2RxTarget <= 0;
      if (Xx && xx.baf2RxFuel <= 0) return zi("rxFix_noFuel", "warn");
      if (Xx && xx.baf2RxWaterIn <= 0 && (null !== (Hx = xx.baf2RxCryoIn) && void 0 !== Hx ? Hx : 0) <= 0) return zi("rxFix_noWater", "warn");
      const Ix = Kx.fix === `${ii}rxFix_scramCool` ? ot(xx) : null;
      if (null !== Ix) return {
        key: Ix.key,
        params: {
          amount: Ix.amount
        },
        tone: "info"
      };
      if ("running" !== xx.baf2RxState && "idle" !== xx.baf2RxState && null !== Kx.fix) return {
        key: Kx.fix,
        params: {},
        tone: "scram" === xx.baf2RxState ? "info" : ox ? "bad" : "warn"
      };
      var jx;
      if ("idle" === xx.baf2RxState && xx.baf2RxTarget <= 0) return {
        key: null !== (jx = Kx.fix) && void 0 !== jx ? jx : `${ii}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Nx = xx.baf2RxCryoStarved;
      if ("cryo" === ix.kX && Nx && ix.needPerS > 0 && ix.usePerS < Xi * ix.needPerS) return zi("noWater" === Nx ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const Ax = "cryo" === ix.kX,
        fx = ix.needPerS > 0 && ix.usePerS < Xi * ix.needPerS;
      if (Ax ? fx || ix.makersShort > 0 && ix.pct < 100 : ix.pct < 100) {
        const Hx = Ax && fx ? Math.floor(100 * ix.usePerS / ix.needPerS) : Math.min(100, ix.pct);
        if (ix.makersShort > 0) {
          return zi(`${Ax?"rxCryoShortLine":"rxWaterShortLine"}${1===ix.makersShort?"One":""}${!Ax&&xx.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: Hx,
            count: ix.makersShort
          })
        }
        return zi(Ax ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: Hx
        })
      }
      const Tx = function(xx) {
        const [Hx, Ox, rx] = xx.baf2RxStats, Kx = Ni(xx), hx = Kt({
          fuelHeat: Hx,
          cooling: Ox,
          size: rx
        }, "cryo" === Kx.kX ? yx.f : 1, !0);
        return Math.max(0, hx * ji(Kx.kX) - Kx.inPerS)
      }(xx);
      if (Ox && Tx > 0) return zi("cryo" === ix.kX ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(Tx)
      });
      if (hx >= xt) return zi("rxHotLine", "warn");
      const ax = fi(xx, xx.baf2RxTarget);
      var Px;
      if (null !== ax.overheatS) return zi("rxWillOverheat", "bad", {
        pct: xx.baf2RxTarget,
        time: ax.overheatS,
        safe: null !== (Px = ax.hotAbove) && void 0 !== Px ? Px : 100
      });
      if (Math.abs(ax.settle - hx) >= 3) return zi("rxSettling", "info", {
        pct: xx.baf2RxTarget,
        heat: Math.round(ax.settle),
        time: ax.settleS
      });
      const zx = ot(xx);
      if (null !== zx) return {
        key: zx.key,
        params: {
          amount: zx.amount
        },
        tone: "info"
      };
      const Wx = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== Hx && ("running" !== Hx || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === xx.rods ? `${ct}rxLimitNoRods` : `${ct}rxLimit_${vJ(xx)}`
      }({
        rods: xx.baf2RxStats[3],
        ...Dt(xx)
      }, xx.baf2RxState, xx.baf2RxOut >= Xi * xx.baf2RxMaxNow, !1);
      if (Wx === `${ii}rxLimit_size`) {
        const [Hx, , Ox, rx] = xx.baf2RxStats, Kx = rx > 0 && Hx > 0 ? Math.ceil(Ox / (Hx / rx) - 1e-9) : rx, hx = xx.baf2RxDims.every((xx => xx >= EO("reactor").max));
        if (Kx < rx) return zi(hx ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: Kx,
          have: rx
        });
        if (hx) return zi("rxLimit_sizeMax", "info")
      }
      return null !== Wx ? {
        key: Wx,
        params: {},
        tone: "info"
      } : zi("rxSteady", "ok", {
        pct: xx.baf2RxTarget
      })
    }

    function Yi(xx) {
      var Hx;
      if (xx.melted) return zi("rxMeltedBody", "bad");
      if (-1 === xx.bad) return zi("rxFix_noRoom", "warn");
      if (xx.bad > 0) return zi(1 === xx.bad ? "rxBadOne" : "rxBad", "warn", {
        count: xx.bad
      });
      if (xx.left > 0) {
        const Hx = 1 === xx.left ? "One" : "";
        return zi(xx.canFill ? `rxPlanLeft${Hx}` : `rxPlanLeftNoFill${Hx}`, "info", {
          count: xx.left
        })
      }
      if (0 === xx.rods) return zi("rxLimitNoRods", "warn");
      const Ox = null !== (Hx = xx.idle) && void 0 !== Hx ? Hx : 0;
      return Ox > 0 ? zi(1 === Ox ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: Ox
      }) : zi("rxPlanReady", "ok")
    }

    function Fi(xx) {
      return Math.floor(Math.max(0, xx[1] - 1) / 2)
    }

    function ui(xx) {
      if (xx >= ZJ && xx < gJ) {
        const Hx = xx - ZJ;
        return {
          key: 0 === Hx ? `${ii}rxWhy_rodAlone` : 1 === Hx ? `${ii}rxWhy_rodOne` : `${ii}rxWhy_rod`,
          params: {
            count: String(Hx),
            heat: String(dJ * (1 + GJ * Hx))
          }
        }
      }
      return xx === gJ ? {
        key: `${ii}rxWhy_channel`,
        params: {
          amount: String(MJ)
        }
      } : xx === CJ ? {
        key: `${ii}rxWhy_deadChannel`,
        params: {}
      } : xx === kJ ? {
        key: `${ii}rxWhy_graphite`,
        params: {}
      } : {
        key: `${ii}rxWhy_core`,
        params: {}
      }
    }
    const di = "buildAFactory2Game:";

    function Gi(xx, Hx) {
      return 0 !== (xx.baf2RxFlags & Hx)
    }

    function bi(xx) {
      let {
        status: Hx,
        pending: Ox,
        store: rx,
        explain: Kx
      } = xx;
      const {
        t: hx
      } = (0, YK.D)(), cx = Gi(Hx, iH), Jx = Hx.baf2RxTarget, tx = Hx.baf2RxThrottle, Sx = function(xx) {
        return {
          press: () => {
            xx.throttlePress()
          },
          drag: Hx => {
            xx.throttleDrag(Hx)
          },
          release: () => {
            xx.throttleRelease()
          }
        }
      }(rx), Dx = null === (ox = fi(Hx, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, ox - 10),
        red: ox
      };
      var ox;
      return (0, Ah.jsxs)("div", {
        className: aK()("Baf2RxThrottle", {
          Off: cx
        }),
        onClick: () => {
          cx && Kx(`${di}rxWhy_startFirst`)
        },
        children: [(0, Ah.jsx)("span", {
          className: "HideNarrow",
          children: hx(`${di}rxThrottle`)
        }), (0, Ah.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, Ah.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Jx,
            disabled: cx,
            style: cx ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": hx(`${di}rxThrottle`),
            onPointerDown: () => {
              Sx.press();
              const xx = () => {
                window.removeEventListener("pointerup", xx), window.removeEventListener("pointercancel", xx), Sx.release()
              };
              window.addEventListener("pointerup", xx), window.addEventListener("pointercancel", xx)
            },
            onKeyUp: Sx.release,
            onChange: xx => {
              Sx.drag(Number(xx.target.value))
            }
          }), (0, Ah.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Dx.amber}%, #ffb020 ${Dx.amber}% ${Dx.red}%, #ff3b30 ${Dx.red}%)`
            },
            "aria-hidden": "true"
          }), (0, Ah.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${tx}% + ${8*(1-tx/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, Ah.jsxs)("b", {
          children: [`${Jx}%`, (0, Ah.jsx)("i", {
            className: aK()("Baf2RxPendingDot", {
              On: Ox
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function Mi(xx) {
      let {
        status: Hx
      } = xx;
      const {
        t: Ox
      } = (0, YK.D)(), rx = fi(Hx, Hx.baf2RxTarget), Kx = Ni(Hx).kX, hx = Ox("cryo" === Kx ? `${di}rxRateCryo` : `${di}rxRateWater`, {
        rate: Si(rx.coolPerS)
      }), cx = Ox(`${di}rxChain`, {
        pct: String(Hx.baf2RxTarget),
        out: zt(rx.out),
        heat: String(Math.round(rx.settle)),
        coolant: hx
      }), Jx = null !== rx.coolantSecs ? rx.coolantSecs >= 1 ? Ox("cryo" === Kx ? `${di}rxThrottleCryoOut` : `${di}rxThrottleWaterOut`, {
        time: jh(Ox, rx.coolantSecs)
      }) : Ox("cryo" === Kx ? `${di}rxThrottleCryoDry` : `${di}rxThrottleWaterDry`) : null;
      return (0, Ah.jsxs)("p", {
        className: "Baf2RxChain",
        children: [cx, null !== Jx ? (0, Ah.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Jx]
        }) : (0, Ah.jsxs)("span", {
          children: [" \xb7 ", Ox(`${di}rxChainPellets`, {
            amount: Wt(rx.pelletsPerMin)
          })]
        })]
      })
    }

    function Qi(xx) {
      let {
        view: Hx,
        store: Ox,
        explain: Kx,
        explainOnce: hx
      } = xx;
      const {
        t: cx
      } = (0, YK.D)(), {
        status: Jx
      } = Hx, [tx, Sx] = (0, rx.useState)(!1), Dx = Gi(Jx, iH), ix = Gi(Jx, XH), Xx = !Gi(Jx, NH), Ix = Jx.baf2RxHeat > 100;
      return (0, Ah.jsxs)(Ah.Fragment, {
        children: [(0, Ah.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, Ah.jsx)(bi, {
            status: Jx,
            pending: Hx.throttlePending,
            store: Ox,
            explain: Kx
          }), (0, Ah.jsx)(oi, {
            on: ix,
            label: ix ? cx(`${di}rxOdLeft`, {
              time: jh(cx, Jx.baf2RxOdLeft)
            }) : cx(`${di}rxOverdrive`),
            locked: Xx,
            pending: 0 !== (Hx.pendingFlags & XH),
            toggle: () => {
              Xx ? Kx(`${di}rxOverdriveTier`, {
                amount: String(ox(13))
              }) : ix ? Ox.setFlag(XH, !1) : Hx.odConfirmed ? Ox.setFlag(XH, !0) : Sx(!0)
            }
          }), Dx || Hx.startGuard ? (0, Ah.jsx)(Ic.r, {
            disabled: Hx.busy.has("start") || Hx.startGuard,
            onClick: () => {
              Ox.tap("start", (() => {
                Ox.setFlag(iH, !1)
              }))
            },
            children: cx(Hx.startGuard ? `${di}rxStarting` : `${di}rxStart`)
          }) : (0, Ah.jsx)("span", {
            className: aK()("Baf2RxScram", {
              Pulse: Ix
            }),
            children: (0, Ah.jsx)(Ic.M, {
              onClick: () => {
                Ox.shutDown()
              },
              children: cx(`${di}rxScram`)
            })
          })]
        }), (0, Ah.jsx)(Mi, {
          status: Jx
        }), tx && (0, Ah.jsx)(Ki, {
          id: "baf2RxOdTitle",
          title: `${di}rxOdConfirmTitle`,
          body: `${di}rxOdConfirmBody`,
          yes: `${di}rxOdConfirm`,
          cancel: () => {
            Sx(!1)
          },
          confirm: () => {
            Sx(!1), Ox.tap("odConfirm", (() => {
              Ox.confirmOverdrive(), Ox.setFlag(XH, !0)
            })), hx(`${di}rxWhy_overdrive`)
          }
        })]
      })
    }

    function mi(xx) {
      let {
        view: Hx,
        store: Ox,
        keepSize: rx
      } = xx;
      const {
        t: Kx
      } = (0, YK.D)(), {
        status: hx
      } = Hx;
      return (0, Ah.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, Ah.jsx)(Di, {
          kind: "reactor",
          dims: Hx.dims,
          cap: hx.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: xx => {
            Ox.resize(xx)
          }
        }), rx ? (0, Ah.jsx)(Ic.h, {
          onClick: rx,
          children: Kx(`${di}rxKeepSize`)
        }) : (0, Ah.jsxs)(Ah.Fragment, {
          children: [(0, Ah.jsx)(oi, {
            on: Hx.guide,
            label: Kx(`${di}rxGuide`),
            toggle: () => {
              Ox.toggleGuide()
            }
          }), Gi(hx, fH) && (0, Ah.jsx)(oi, {
            on: Hx.starter,
            label: Kx(`${di}rxStarter`),
            toggle: () => {
              Ox.toggleStarter()
            }
          }), (0, Ah.jsx)(xi, {
            status: hx,
            store: Ox,
            busy: Hx.busy.has("fill")
          })]
        })]
      })
    }

    function si(xx) {
      let {
        need: Hx,
        kind: Ox = "reactor",
        explain: rx
      } = xx;
      const {
        t: Kx
      } = (0, YK.D)(), hx = Hx.length <= 3, cx = Hx.reduce(((xx, Hx) => {
        let [, Ox] = Hx;
        return xx + Ox
      }), 0);
      return (0, Ah.jsxs)("div", {
        className: aK()("Baf2RxParts", {
          Compact: !hx
        }),
        onClick: () => {
          rx("battery" === Ox ? `${di}batWhy_store` : `${di}rxShellHint`)
        },
        children: [cx > 0 && (0, Ah.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === cx ? Kx(`${di}rxBlocksOne`) : Kx(`${di}rxBlocks`, {
            blocks: String(cx)
          })
        }), 0 === Hx.length ? (0, Ah.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: Kx("battery" === Ox ? `${di}batPartsDone` : `${di}rxShellDone`)
        }) : Xt(Hx).map((xx => {
          let [Hx, Ox, rx] = xx;
          const cx = function(xx) {
            const Hx = ft[xx];
            if (void 0 === Hx) return null;
            const [Ox, rx, Kx] = Nt[Hx].colour.map((xx => Math.round(255 * xx)));
            return `rgb(${Ox}, ${rx}, ${Kx})`
          }(Hx);
          return (0, Ah.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, yK.e)(Kx, Hx),
            children: [(0, Ah.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === cx ? {
                visibility: "hidden"
              } : {
                background: cx
              },
              title: Kx(`${di}rxShopGhost`)
            }), (0, Ah.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, Ah.jsx)(uK.b, {
                itemName: Hx,
                amount: 0
              })
            }), (0, Ah.jsx)("span", {
              className: "Baf2RxChipName",
              children: hx ? `${Ox} ${Jx=(0,yK.e)(Kx,Hx),Jx.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Ox
            }), rx >= Ox ? (0, Ah.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, Ah.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: hx ? Kx(`${di}rxShopShort`, {
                count: String(Ox - rx)
              }) : "\u2212" + (Ox - rx)
            })]
          }, Hx);
          var Jx
        }))]
      })
    }
    const ni = "buildAFactory2Game:";

    function li(xx) {
      var Hx, Ox, Kx, hx, cx, Jx, tx;
      let {
        store: Sx,
        close: Dx
      } = xx;
      const {
        t: ox
      } = (0, YK.D)(), ix = mc(), Xx = ci(Sx), {
        explained: Ix,
        explain: jx
      } = Zo("baf2RxExplained"), Nx = (0, rx.useCallback)(((xx, Hx) => {
        jx(ox(xx, Hx))
      }), [jx, ox]), Ax = null === Xx || void 0 === Xx ? void 0 : Xx.status, fx = !0 === (null === Ax || void 0 === Ax ? void 0 : Ax.baf2BatReadOnly), Tx = xx => {
        Ax && ix.send(oH(Ax.baf2BatAt, xx))
      }, [ax, Px, zx] = null !== (Hx = null === Xx || void 0 === Xx ? void 0 : Xx.dims) && void 0 !== Hx ? Hx : [0, 0, 0], Wx = zt(null !== (Ox = null === Xx || void 0 === Xx ? void 0 : Xx.ji) && void 0 !== Ox ? Ox : 0), Yx = !0 === (null === Ax || void 0 === Ax ? void 0 : Ax.baf2BatFormed), Fx = null !== (Kx = null === Ax || void 0 === Ax ? void 0 : Ax.baf2BatStored) && void 0 !== Kx ? Kx : 0, ux = Math.max(1, null !== (hx = null === Ax || void 0 === Ax ? void 0 : Ax.baf2BatIslandCap) && void 0 !== hx ? hx : 1), dx = Math.min(100, 100 * Fx / ux), Gx = null === Ax || void 0 === Ax ? void 0 : Ax.baf2BatNetPerS, bx = function(xx, Hx, Ox) {
        return Ox > 0 && Hx >= Ox ? "full" : void 0 !== xx && xx >= .05 ? "charging" : void 0 !== xx && xx <= -.05 && Hx > 0 ? "draining" : "steady"
      }(Gx, Fx, null !== (cx = null === Ax || void 0 === Ax ? void 0 : Ax.baf2BatIslandCap) && void 0 !== cx ? cx : 0), Mx = null !== (Jx = null === Ax || void 0 === Ax ? void 0 : Ax.baf2BatMadePerS) && void 0 !== Jx ? Jx : 0, Qx = null !== (tx = null === Ax || void 0 === Ax ? void 0 : Ax.baf2BatUsedPerS) && void 0 !== tx ? tx : 0;
      let mx, sx = {},
        nx = "info";
      if (Ax)
        if (Yx) "charging" === bx ? (mx = `${ni}batLine_charging`, sx = {
          time: jh(ox, (ux - Fx) / Math.max(.05, null !== Gx && void 0 !== Gx ? Gx : 0))
        }, nx = "ok") : "draining" === bx ? (mx = `${ni}batLine_draining`, sx = {
          time: jh(ox, Fx / Math.max(.05, -(null !== Gx && void 0 !== Gx ? Gx : 0)))
        }, nx = "warn") : mx = "full" === bx ? `${ni}batLine_full` : Fx <= 0 && Qx > 0 ? `${ni}batLine_empty` : `${ni}batLine_steady`;
        else {
          var lx;
          const xx = Yi({
            left: Ax.baf2BatNeed.reduce(((xx, Hx) => {
              let [, Ox] = Hx;
              return xx + Ox
            }), 0),
            bad: Ax.baf2BatBad,
            rods: 1,
            canFill: !0 === Ax.baf2BatCanFill,
            melted: !1
          });
          mx = xx.key, sx = {
            count: String(null !== (lx = xx.params.count) && void 0 !== lx ? lx : 0)
          }, nx = xx.tone
        }
      else mx = `${ni}batLine_steady`;
      const ex = Math.max(Mx, Qx, 1);
      return (0, Ah.jsx)(Xc.e, {
        close: Dx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Ah.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, Ah.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ah.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Ah.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Ah.jsx)(uK.b, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, Ah.jsxs)("div", {
                children: [(0, Ah.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: ox(`${ni}batTitle`)
                }), Ax && (0, Ah.jsxs)("p", {
                  className: aK()("Baf2RxSubtitle", {
                    good: Yx && "charging" === bx,
                    warn: Yx && "draining" === bx
                  }),
                  children: [ax, "\xd7", Px, "\xd7", zx, " \xb7 ", ox(Yx ? `${ni}batState_${bx}` : `${ni}rxSubPlanShort`)]
                })]
              })]
            }), (0, Ah.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Ax && !fx && (0, Ah.jsx)(Ji, {
                kind: "battery",
                cap: Yx ? Wx : void 0,
                busy: null === Xx || void 0 === Xx ? void 0 : Xx.busy.has("apart"),
                apart: () => {
                  Sx.tap("apart", (() => {
                    Tx("apart")
                  }))
                }
              }), (0, Ah.jsx)(Ic.j, {
                onClick: Dx
              })]
            })]
          }), Xx && Ax && (0, Ah.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, Ah.jsxs)("div", {
              className: aK()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Yx
              }),
              children: [(0, Ah.jsx)(Vo, {
                kind: "Power",
                label: ox(`${ni}batMade`),
                number: Yx ? `\u26a1 ${zt(Mx)}/s` : "\u2014",
                note: ox(`${ni}batMadeNote`),
                share: Yx ? Mx / ex : void 0,
                onExplain: () => {
                  Nx(`${ni}batWhy_made`)
                }
              }), (0, Ah.jsx)(wo, {
                kind: "Power",
                step: Yx ? ai(Mx, ex) : 0,
                planned: !Yx
              }), (0, Ah.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Nx(`${ni}batWhy_store`)
                },
                children: [(0, Ah.jsx)(Bo, {
                  max: 100,
                  bands: [{
                    upTo: Yx ? dx : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, Ah.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, Ah.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Yx ? ox(`${ni}batStoredOf`, {
                      amount: zt(Fx),
                      cap: zt(Ax.baf2BatIslandCap)
                    }) : ox(`${ni}batWillHold`, {
                      cap: Wx
                    })
                  }), (0, Ah.jsx)("span", {
                    children: ox(`${ni}batAdds`, {
                      cap: Wx
                    })
                  }), Yx && (0, Ah.jsx)("small", {
                    children: ox(`${ni}batBreakNote`, {
                      cap: Wx
                    })
                  })]
                })]
              }), (0, Ah.jsx)(wo, {
                kind: "Power",
                step: Yx ? ai(Qx, ex) : 0,
                planned: !Yx
              }), (0, Ah.jsx)(Vo, {
                kind: "Power",
                label: ox(`${ni}batUsed`),
                number: Yx ? `\u26a1 ${zt(Qx)}/s` : "\u2014",
                note: ox(`${ni}batUsedNote`),
                share: Yx ? Qx / ex : void 0,
                onExplain: () => {
                  Nx(`${ni}batWhy_used`)
                }
              })]
            }), (0, Ah.jsx)(go, {
              text: ox(mx, sx),
              tone: nx,
              explained: Ix
            }), fx ? (0, Ah.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: ox(`${ni}rxNotYours`)
            }) : !Yx && (0, Ah.jsxs)(Ah.Fragment, {
              children: [(0, Ah.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, Ah.jsx)(Di, {
                  kind: "battery",
                  dims: Xx.dims,
                  cap: Ax.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: xx => {
                    Sx.resize(xx)
                  }
                }), (0, Ah.jsx)(oi, {
                  on: Xx.guide,
                  label: ox(`${ni}rxGuide`),
                  toggle: () => {
                    Sx.toggleGuide()
                  }
                }), Ax.baf2BatCanFill && (0, Ah.jsx)(Ic.l, {
                  disabled: !It("battery", Ax.baf2BatNeed) || Xx.busy.has("fill"),
                  onClick: () => {
                    Sx.tap("fill", (() => {
                      Tx("fill")
                    }))
                  },
                  children: ox(`${ni}rxFill`)
                })]
              }), (0, Ah.jsx)(si, {
                need: Ax.baf2BatNeed,
                kind: "battery",
                explain: Nx
              })]
            })]
          })]
        })
      })
    }
    const ei = "buildAFactory2Game:",
      Ei = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Ri(xx, Hx) {
      return xx === BJ ? null : Hx ? "#4a4440" : xx < gJ ? Ei[xx - ZJ] : xx === gJ ? "#3fd0f0" : xx === CJ ? "#2c3e4c" : "#55585e"
    }

    function Ui(xx) {
      let {
        inner: Hx,
        looks: Ox,
        layer: rx,
        setLayer: Kx,
        glow: hx,
        melted: cx,
        explain: Jx
      } = xx;
      const {
        t: tx
      } = (0, YK.D)(), [Sx, Dx, ox] = Hx, ix = Math.max(0, Math.min(Dx - 1, rx)), Xx = [];
      for (let jx = 0; jx < ox; jx++)
        for (let xx = 0; xx < Sx; xx++) {
          var Ix;
          const Hx = null !== (Ix = Ox[(ix * ox + jx) * Sx + xx]) && void 0 !== Ix ? Ix : BJ,
            rx = Ri(Hx, cx),
            Kx = Hx >= ZJ && Hx < gJ;
          Xx.push(null === rx ? (0, Ah.jsx)("circle", {
            cx: xx + .5,
            cy: jx + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${xx},${jx}`) : (0, Ah.jsx)("rect", {
            x: xx + .06,
            y: jx + .06,
            width: .88,
            height: .88,
            fill: rx,
            opacity: Kx && !cx ? .5 + .5 * hx : 1,
            onClick: xx => {
              xx.stopPropagation();
              const Ox = ui(Hx);
              Jx(Ox.key, Ox.params)
            }
          }, `${xx},${jx}`))
        }
      return (0, Ah.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, Ah.jsx)("svg", {
          className: aK()("Baf2RxMapGrid", {
            Melted: cx
          }),
          viewBox: `0 0 ${Math.max(1,Sx)} ${Math.max(1,ox)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": tx(`${ei}rxWhy_core`),
          onClick: () => {
            Jx(`${ei}rxWhy_core`, {})
          },
          children: Xx
        }), Dx > 1 && (0, Ah.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, Ah.jsx)("button", {
            type: "button",
            "aria-label": tx(`${ei}rxLayerDown`),
            disabled: ix <= 0,
            onClick: () => {
              Kx(ix - 1)
            },
            children: "\u25bc"
          }), (0, Ah.jsxs)("span", {
            children: [(0, Ah.jsx)("span", {
              className: "HideNarrow",
              children: tx(`${ei}rxLayer`, {
                n: String(ix + 1),
                of: String(Dx)
              })
            }), (0, Ah.jsx)("span", {
              className: "ShowNarrow",
              children: tx(`${ei}rxLayerShort`, {
                n: String(ix + 1),
                of: String(Dx)
              })
            })]
          }), (0, Ah.jsx)("button", {
            type: "button",
            "aria-label": tx(`${ei}rxLayerUp`),
            disabled: ix >= Dx - 1,
            onClick: () => {
              Kx(ix + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const qi = "buildAFactory2Game:",
      Li = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: eJ,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: tt,
        kind: "red"
      }],
      Vi = [50, eJ, 100];

    function wi(xx) {
      let {
        stats: Hx,
        t: Ox,
        explain: rx
      } = xx;
      const Kx = vJ(Hx),
        hx = Math.max(1, Hx.fuelHeat, Hx.cooling, Hx.size),
        cx = [
          ["fuel", `${qi}rxBarRods`, Hx.fuelHeat],
          ["cooling", `${qi}rxBarCooling`, Hx.cooling],
          ["size", `${qi}rxBarSize`, Hx.size]
        ];
      return (0, Ah.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          rx(`${qi}rxWhy_bars`)
        },
        children: [(0, Ah.jsx)("span", {
          className: "Baf2RxMostLine",
          children: Ox(`${qi}rxMost`, {
            amount: zt(Math.min(Hx.fuelHeat, Hx.cooling, Hx.size))
          })
        }), (0, Ah.jsx)("span", {
          className: "Baf2RxMostBars",
          children: cx.map((xx => {
            let [Hx, rx, cx] = xx;
            return (0, Ah.jsxs)("span", {
              className: aK()("Baf2RxMostBar", Hx, {
                Low: Hx === Kx
              }),
              children: [(0, Ah.jsx)("small", {
                children: Ox(rx)
              }), (0, Ah.jsx)("i", {
                children: (0, Ah.jsx)("b", {
                  style: {
                    width: 100 * cx / hx + "%"
                  }
                })
              })]
            }, Hx)
          }))
        })]
      })
    }

    function Bi(xx) {
      var Hx;
      let {
        view: Ox,
        heat: Kx,
        settle: hx,
        settleLine: cx,
        settleBad: Jx,
        explain: tx
      } = xx;
      const {
        t: Sx
      } = (0, YK.D)(), {
        status: Dx
      } = Ox, ox = Dx.baf2RxAt.join(","), [ix, Xx] = (0, rx.useState)((() => Fi(Ox.inner)));
      (0, rx.useEffect)((() => {
        Xx(Fi(Ox.inner))
      }), [ox, Ox.inner[1]]);
      const Ix = null !== (Hx = Ox.plan) && void 0 !== Hx ? Hx : Dt(Dx),
        jx = Ox.plan ? Ox.plan.powerPerUnit : Dx.baf2RxStats[8],
        Nx = null === Kx ? null : "alarm" === (Ax = Jt(Dx)) ? "red" : "hot" === Ax ? "hot" : "warm" === Ax ? "warm" : "cold";
      var Ax;
      const fx = !Dx.baf2RxFormed && function(xx, Hx) {
          return 0 !== (xx.baf2RxFlags & Hx)
        }(Dx, IH),
        Tx = Dx.baf2RxDamage,
        ax = Dx.baf2RxDamageTrend;
      return (0, Ah.jsxs)("div", {
        className: aK()("Baf2RxCore", null !== Nx && void 0 !== Nx ? Nx : "plan"),
        children: [(0, Ah.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, Ah.jsx)(Ui, {
            inner: Ox.inner,
            looks: Ox.looks,
            layer: ix,
            setLayer: Xx,
            glow: Dx.baf2RxFormed ? Dx.baf2RxThrottle / 100 : 1,
            melted: fx,
            explain: tx
          }), (0, Ah.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              tx(`${qi}rxWhy_heat`)
            },
            children: [null !== Kx ? (0, Ah.jsxs)(Ah.Fragment, {
              children: [(0, Ah.jsx)("b", {
                children: Sx(`${qi}rxHeatPct`, {
                  pct: String(Kx)
                })
              }), (0, Ah.jsx)("span", {
                className: aK()("Baf2RxBand", Nx),
                children: Sx(`${qi}rxBand_${Nx}`)
              })]
            }) : (0, Ah.jsx)("b", {
              children: Sx(`${qi}rxHeat`)
            }), null !== cx && (0, Ah.jsx)("span", {
              className: aK()("Baf2RxSettle", {
                Bad: Jx
              }),
              children: cx
            }), Tx >= 1 && (0, Ah.jsxs)("span", {
              className: aK()("Baf2RxDamage", ax),
              children: [Sx(`${qi}rxDamageLine`, {
                pct: String(Tx)
              }), " \xb7 ", Sx(`${qi}rxDamage_${ax}`), (0, Ah.jsx)("i", {
                children: (0, Ah.jsx)("b", {
                  style: {
                    width: `${Math.min(100,Tx)}%`
                  }
                })
              })]
            })]
          }), (0, Ah.jsx)(Bo, {
            max: tt,
            bands: Li,
            ticks: Vi,
            now: Kx,
            settle: hx,
            settleTone: Jx ? "bad" : null,
            onExplain: () => {
              tx(`${qi}rxWhy_heat`)
            }
          })]
        }), (0, Ah.jsx)(wi, {
          stats: Ix,
          t: Sx,
          explain: tx
        }), jx > 0 && (0, Ah.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            tx(`${qi}rxWhy_perPellet`)
          },
          children: Sx(`${qi}rxPerPellet`, {
            amount: zt(jx)
          })
        })]
      })
    }

    function Zi(xx, Hx) {
      var Ox;
      if (!xx.baf2RxStore) return {
        note: Hx(`${qi}rxUpTo`, {
          amount: zt(xx.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [rx, Kx] = xx.baf2RxStore, hx = Kx > 0 ? rx / Kx : 0, cx = String(Math.floor(100 * hx)), Jx = null !== (Ox = xx.baf2RxStoreNetPerS) && void 0 !== Ox ? Ox : 0, tx = function(xx) {
        var Hx, Ox;
        const [rx, Kx] = null !== (Hx = xx.baf2RxStore) && void 0 !== Hx ? Hx : [0, 0], hx = null !== (Ox = xx.baf2RxStoreNetPerS) && void 0 !== Ox ? Ox : 0;
        return Kx > 0 && rx >= Kx - 1 ? "running" === xx.baf2RxState ? `${ii}rxStoreFull` : `${ii}rxStoreFullOnly` : hx > .05 ? `${ii}rxStoreLine` : hx < -.05 ? "running" === xx.baf2RxState ? `${ii}rxStoreUsesMore` : `${ii}rxStoreDraining` : `${ii}rxStorePct`
      }(xx);
      return {
        note: Hx(tx, tx === `${qi}rxStoreLine` ? {
          pct: cx,
          time: jh(Hx, (Kx - rx) / Jx)
        } : {
          pct: cx
        }),
        share: hx
      }
    }

    function gi(xx) {
      let {
        view: Hx,
        explain: Ox,
        preview: rx
      } = xx;
      const {
        t: Kx
      } = (0, YK.D)(), {
        status: hx
      } = Hx, cx = qJ(VJ(...Hx.dims)), Jx = Ti(hx), tx = Math.min(Math.round(hx.baf2RxFuel), cx.fuel), Sx = "running" === hx.baf2RxState, Dx = Sx ? ai(hx.baf2RxOut, hx.baf2RxMaxNow) : 0, ox = function(xx, Hx, Ox) {
        const rx = Ni(xx),
          Kx = "cryo" === rx.kX,
          hx = Ox ? Ox.coolantSecs : rx.pct >= 100 && xx.baf2RxOut >= 1 ? fi(xx, xx.baf2RxThrottle).coolantSecs : null;
        let cx, Jx = !1;
        if (rx.pct < 100) {
          const Ox = 1 === rx.makersShort,
            hx = !Kx && xx.baf2RxCryoOpen ? "OrCryo" : "";
          cx = rx.makersShort > 0 ? Hx(Kx ? `${qi}rxCryoAddMixer${Ox?"":"s"}` : `${qi}rxWaterAddCondenser${Ox?"":"s"}${hx}`, {
            count: String(rx.makersShort)
          }) : Hx(`${qi}rxWaterNeeds`, {
            rate: Si(rx.needPerS)
          })
        } else if (null !== hx) cx = Hx(`${qi}rxWaterRunsOut`, {
          time: jh(Hx, hx)
        });
        else if (rx.waterBeside > 0) cx = Hx(`${qi}rxCryoPlusWater`, {
          rate: Si(rx.waterBeside)
        });
        else {
          const xx = function(xx) {
            return xx.inPerS <= 0 ? "rxWaterNoSupply" : xx.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(rx);
          Jx = "rxWaterNoSupply" === xx, cx = Hx(`${qi}${xx}`, {
            amount: zt(rx.stored)
          })
        }
        return {
          kind: Kx ? "Cryo" : "Water",
          label: Hx(Kx ? `${qi}rxCryo` : `${qi}rxWater`),
          number: `${Si(rx.usePerS)}/s`,
          preview: Ox ? `${Si(Ox.coolPerS)}/s` : null,
          note: cx,
          tone: "noWater" === xx.baf2RxState ? "danger" : Jx ? "warn" : (tx = rx.pct, Sx = hx, tx < 100 ? "danger" : null === Sx ? null : Sx < 300 ? "danger" : "warn"),
          share: rx.pct / 100,
          why: Kx ? `${qi}rxWhy_cryo` : `${qi}rxWhy_water`,
          short: rx.pct < 100
        };
        var tx, Sx
      }(hx, Kx, rx), ix = jt(hx, cx.waste, Jx), Xx = Zi(hx, Kx), Ix = fi(hx, hx.baf2RxTarget), jx = Sx && Math.abs(Ix.settle - hx.baf2RxHeat) >= 3, Nx = rx ? rx.pelletsPerMin / 60 : null;
      return (0, Ah.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, Ah.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ah.jsx)(Vo, {
            kind: "Fuel",
            label: Kx(`${qi}rxFuel`),
            number: String(tx),
            preview: null !== Nx && Nx > 0 && hx.baf2RxFuel > 0 ? jh(Kx, hx.baf2RxFuel / Nx) : null,
            note: hx.baf2RxFuel <= 0 ? Kx(`${qi}rxFuelEmpty`) : Jx > 0 ? Kx(`${qi}rxFuelLeft`, {
              time: jh(Kx, hx.baf2RxFuel / Jx)
            }) : Kx(1 === tx ? `${qi}rxFuelPellet` : `${qi}rxFuelPellets`),
            tone: "noFuel" === hx.baf2RxState ? "danger" : hx.baf2RxFuel < 2 ? "warn" : null,
            share: hx.baf2RxFuel / cx.fuel,
            onExplain: () => {
              Ox(`${qi}rxWhy_fuel`)
            }
          }), (0, Ah.jsx)(Vo, {
            kind: ox.kind,
            label: ox.label,
            number: ox.number,
            preview: ox.preview,
            note: ox.note,
            tone: ox.tone,
            share: ox.share,
            onExplain: () => {
              Ox(ox.why)
            }
          })]
        }), (0, Ah.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ah.jsx)(wo, {
            kind: "Fuel",
            step: Dx,
            short: "noFuel" === hx.baf2RxState
          }), (0, Ah.jsx)(wo, {
            kind: ox.kind,
            step: Dx,
            short: ox.short || "noWater" === hx.baf2RxState
          })]
        }), (0, Ah.jsx)(Bi, {
          view: Hx,
          heat: hx.baf2RxHeat,
          settle: Math.min(tt, Ix.settle),
          settleLine: jx ? Kx(`${qi}rxHeatSettles`, {
            pct: String(Math.round(Ix.settle)),
            time: jh(Kx, Ix.settleS)
          }) : null,
          settleBad: Ix.settle > 100,
          explain: Ox
        }), (0, Ah.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ah.jsx)(wo, {
            kind: "Power",
            step: Dx
          }), (0, Ah.jsx)(wo, {
            kind: "Waste",
            step: Sx && hx.baf2RxFuel - hx.baf2RxPu > 0 ? Dx : 0,
            short: ix.full
          })]
        }), (0, Ah.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ah.jsx)(Vo, {
            kind: "Power",
            label: Kx(`${qi}rxPowerOut`),
            number: `\u26a1 ${zt(hx.baf2RxOut)}/s`,
            preview: rx ? zt(rx.out) : null,
            note: Xx.note,
            share: Xx.share,
            onExplain: () => {
              Ox(`${qi}rxWhy_power`)
            }
          }), (0, Ah.jsx)(Vo, {
            kind: "Waste",
            label: Kx(`${qi}rxWaste`),
            number: `${Math.floor(hx.baf2RxWaste)}/${cx.waste}`,
            note: ix.full ? Kx(`${qi}rxWasteFull`) : null !== ix.fullInS ? Kx(`${qi}rxWasteFullIn`, {
              time: jh(Kx, ix.fullInS)
            }) : Kx(`${qi}rxWasteSpent`),
            tone: "wasteFull" === hx.baf2RxState ? "danger" : ix.full ? "warn" : null,
            share: hx.baf2RxWaste / cx.waste,
            onExplain: () => {
              Ox(`${qi}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function Ci(xx) {
      let {
        view: Hx,
        explain: Ox
      } = xx;
      const {
        t: rx
      } = (0, YK.D)(), Kx = Hx.plan;
      if (!Kx) return null;
      const hx = Kx.fuelHeat <= 0 ? null : Kx.cooling > 0 ? Math.min(tt, 100 * Kx.fuelHeat / Kx.cooling) : tt,
        cx = rx(`${qi}rxPlanAtFull`);
      return (0, Ah.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, Ah.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ah.jsx)(Vo, {
            kind: "Fuel",
            label: rx(`${qi}rxFuel`),
            number: rx(`${qi}rxPlanPerMin`, {
              amount: Wt(Kx.pelletsPerMin)
            }),
            note: rx(`${qi}rxPlanPellets`),
            onExplain: () => {
              Ox(`${qi}rxWhy_fuel`)
            }
          }), (0, Ah.jsx)(Vo, {
            kind: "Water",
            label: rx(`${qi}rxWater`),
            number: `${Si(Kx.waterPerS)}/s`,
            note: Hx.status.baf2RxCryoOpen && Kx.waterPerS > 0 ? rx(`${qi}rxPlanOrCryo`, {
              rate: Si(Kt(Kx, yx.f) * yx.p)
            }) : cx,
            onExplain: () => {
              Ox(`${qi}rxWhy_water`)
            }
          })]
        }), (0, Ah.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ah.jsx)(wo, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, Ah.jsx)(wo, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, Ah.jsx)(Bi, {
          view: Hx,
          heat: null,
          settle: hx,
          settleLine: null === hx ? null : rx(`${qi}rxPlanHeat`, {
            pct: String(Math.round(hx))
          }),
          settleBad: null !== hx && hx > 100,
          explain: Ox
        }), (0, Ah.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ah.jsx)(wo, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, Ah.jsx)(wo, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, Ah.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ah.jsx)(Vo, {
            kind: "Power",
            label: rx(`${qi}rxPowerOut`),
            number: `\u26a1 ${zt(Kx.max)}/s`,
            note: cx,
            onExplain: () => {
              Ox(`${qi}rxWhy_power`)
            }
          }), (0, Ah.jsx)(Vo, {
            kind: "Waste",
            label: rx(`${qi}rxWaste`),
            number: rx(`${qi}rxPlanPerMin`, {
              amount: Wt(Kx.pelletsPerMin)
            }),
            note: rx(`${qi}rxWasteSpent`),
            onExplain: () => {
              Ox(`${qi}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const ki = "buildAFactory2Game:",
      yi = {
        key: `${ki}rxWaiting`,
        params: {},
        tone: "info"
      };

    function vi(xx, Hx) {
      return 0 !== (xx.baf2RxFlags & Hx)
    }

    function xX(xx) {
      var Hx, Ox;
      let {
        store: Kx,
        close: hx
      } = xx;
      const {
        t: cx
      } = (0, YK.D)(), Jx = ci(Kx), {
        explained: tx,
        hinting: Sx,
        explain: Dx,
        explainOnce: ox
      } = Zo("baf2RxExplained"), ix = (0, rx.useCallback)(((xx, Hx) => {
        Dx(cx(xx, Hx))
      }), [Dx, cx]), Xx = (0, rx.useCallback)(((xx, Hx) => {
        ox(xx, cx(xx, Hx))
      }), [ox, cx]), [Ix, jx] = (0, rx.useState)(!1), [Nx, Ax] = (0, rx.useState)(!1), fx = null === Jx || void 0 === Jx ? void 0 : Jx.status, Tx = null === fx || void 0 === fx ? void 0 : fx.baf2RxAt.join(","), ax = !0 === (null === fx || void 0 === fx ? void 0 : fx.baf2RxFormed);
      (0, rx.useEffect)((() => {
        Ax(!1), jx(!1)
      }), [Tx, ax]), (0, rx.useEffect)((() => (Kx.opened(), () => {
        Kx.closed()
      })), [Kx]);
      const Px = void 0 !== fx && vi(fx, AH),
        zx = fx ? ax ? Jt(fx) : null !== Jx && void 0 !== Jx && Jx.plan ? function(xx, Hx) {
          if (xx <= 0) return "off";
          if (Hx <= 0) return "alarm";
          const Ox = 100 * xx / Hx;
          return Ox < 50 ? "calm" : Ox < xt ? "warm" : Ox <= 100 ? "hot" : "alarm"
        }(Jx.plan.fuelHeat, Jx.plan.cooling) : "off" : "off",
        Wx = fx ? St(fx) : null,
        Yx = Jx ? Jx.waiting ? yi : ax ? Wi(Jx.status) : function(xx) {
          var Hx, Ox;
          const {
            status: rx
          } = xx;
          return Yi({
            left: rx.baf2RxNeed.reduce(((xx, Hx) => {
              let [, Ox] = Hx;
              return xx + Ox
            }), 0),
            bad: rx.baf2RxBad,
            rods: null !== (Hx = null === (Ox = xx.plan) || void 0 === Ox ? void 0 : Ox.rods) && void 0 !== Hx ? Hx : 0,
            canFill: vi(rx, jH),
            melted: vi(rx, IH),
            idle: xx.looks.reduce(((xx, Hx) => xx + (Hx === CJ ? 1 : 0)), 0)
          })
        }(Jx) : null,
        Fx = Sx && null !== Yx && ("ok" === Yx.tone || "info" === Yx.tone),
        ux = fx ? function(xx) {
          const Hx = 0 !== (xx.baf2RxFlags & iH),
            Ox = xx.baf2RxHeat < EJ;
          return 0 !== (xx.baf2RxFlags & IH) || Ox && (Hx || !xx.baf2RxFormed) ? null : xx.baf2RxFormed && !Hx ? {
            key: `${ct}rxApartScram`,
            params: {}
          } : {
            key: `${ct}rxApartCooling`,
            params: {
              pct: String(EJ)
            }
          }
        }(fx) : null,
        [dx, Gx, bx] = null !== (Hx = null === Jx || void 0 === Jx ? void 0 : Jx.dims) && void 0 !== Hx ? Hx : [0, 0, 0],
        Mx = `${dx}\xd7${Gx}\xd7${bx}`;
      return (0, Ah.jsx)(Xc.e, {
        close: hx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Ah.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, Ah.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ah.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Ah.jsx)(ti, {
                mood: zx
              }), (0, Ah.jsxs)("div", {
                children: [(0, Ah.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: cx(`${ki}rxTitle`)
                }), Jx && (0, Ah.jsxs)("p", {
                  className: aK()("Baf2RxSubtitle", ax && (null === Wx || void 0 === Wx ? void 0 : Wx.tone)),
                  children: [ax && !Px ? (0, Ah.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": cx(`${ki}rxChangeSize`),
                    onClick: () => {
                      if (!fx) return;
                      const xx = vi(fx, iH);
                      var Hx;
                      (Hx = {
                        scram: xx,
                        heat: fx.baf2RxHeat
                      }).scram && Hx.heat < EJ ? jx(!0) : ix(xx ? `${ki}rxResizeCooling` : `${ki}rxResizeHot`, {
                        pct: String(EJ)
                      })
                    },
                    children: [Mx, " \u270e"]
                  }) : Mx, " \xb7 ", cx(ax ? null !== (Ox = null === Wx || void 0 === Wx ? void 0 : Wx.label) && void 0 !== Ox ? Ox : `${ki}rxState_running` : `${ki}rxSubPlanShort`)]
                })]
              })]
            }), (0, Ah.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Jx && !Px && (0, Ah.jsx)(Ji, {
                kind: "reactor",
                busy: Jx.busy.has("apart"),
                whyNot: ux ? () => {
                  ix(ux.key, ux.params)
                } : null,
                apart: () => {
                  Kx.tap("apart", (() => {
                    Kx.send("apart")
                  }))
                }
              }), (0, Ah.jsx)(Ic.j, {
                onClick: hx
              })]
            })]
          }), Jx && Yx && (0, Ah.jsxs)("div", {
            className: "Baf2RxBody",
            children: [ax ? (0, Ah.jsx)(gi, {
              view: Jx,
              explain: ix,
              preview: Ai(Jx.status)
            }) : (0, Ah.jsx)(Ci, {
              view: Jx,
              explain: ix
            }), (0, Ah.jsx)(go, {
              text: Fx ? `${Pi(cx,Yx)} ${cx(`${ki}rxTapHint`)}` : Pi(cx, Yx),
              tone: Yx.tone,
              explained: tx
            }), Px ? (0, Ah.jsxs)(Ah.Fragment, {
              children: [(0, Ah.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: cx(`${ki}rxNotYours`)
              }), (0, Ah.jsx)(Hi, {
                status: Jx.status,
                store: Kx,
                readOnly: !0
              })]
            }) : ax && !Nx ? (0, Ah.jsxs)(Ah.Fragment, {
              children: [(0, Ah.jsx)(Qi, {
                view: Jx,
                store: Kx,
                explain: ix,
                explainOnce: Xx
              }), void 0 !== Jx.status.baf2RxLayout && yo(Jx.status) && (0, Ah.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, Ah.jsx)(Hi, {
                  status: Jx.status,
                  store: Kx,
                  readOnly: !1,
                  bare: !0
                }), (0, Ah.jsx)(xi, {
                  status: Jx.status,
                  store: Kx,
                  busy: Jx.busy.has("fill")
                })]
              })]
            }) : (0, Ah.jsxs)(Ah.Fragment, {
              children: [(0, Ah.jsx)(mi, {
                view: Jx,
                store: Kx,
                keepSize: ax ? () => {
                  Ax(!1)
                } : void 0
              }), it(Jx.dims, Jx.status.baf2RxDims) && (0, Ah.jsx)(si, {
                need: Jx.status.baf2RxNeed,
                explain: ix
              }), (0, Ah.jsx)(Hi, {
                status: Jx.status,
                store: Kx,
                readOnly: !1
              })]
            }), Ix && (0, Ah.jsx)(Ki, {
              id: "baf2ResizeTitle",
              title: `${ki}rxResizeConfirmTitle`,
              body: `${ki}rxResizeConfirmBody`,
              yes: `${ki}rxChangeSize`,
              cancel: () => {
                jx(!1)
              },
              confirm: () => {
                jx(!1), Ax(!0)
              }
            })]
          })]
        })
      })
    }
    class HX {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(xx) {
        this.view = xx;
        for (const Hx of this.listeners) Hx()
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

    function OX(xx) {
      let {
        commands: Hx,
        store: Ox,
        power: Kx,
        water: hx,
        reactor: cx,
        battery: Jx,
        collider: tx,
        terminal: Sx,
        quests: Dx,
        tutorial: ox,
        close: ix,
        leave: Xx,
        askIslands: Ix,
        showCore: jx,
        openSocial: Nx
      } = xx;
      const {
        userContext: Ax
      } = (0, FJ.b)(), fx = YJ.featureFlags.useSocialFeatures && Ax.isLoggedIn(), [Tx, ax] = (0, rx.useState)((() => Ox.get()));
      (0, rx.useEffect)((() => Ox.subscribe((() => {
        ax(Ox.get())
      }))), [Ox]);
      const Px = "islands" === (null === Tx || void 0 === Tx ? void 0 : Tx.kind) ? Tx.backToCore : void 0;
      return (0, Ah.jsxs)(Qc.Provider, {
        value: Hx,
        children: ["core" === (null === Tx || void 0 === Tx ? void 0 : Tx.kind) && (0, Ah.jsx)(to, {
          view: Tx.core,
          close: ix,
          askIslands: Ix
        }), "dropMap" === (null === Tx || void 0 === Tx ? void 0 : Tx.kind) && (0, Ah.jsx)(io, {
          message: Tx.dropMap,
          quests: Dx,
          close: ix,
          leave: Xx
        }), "islands" === (null === Tx || void 0 === Tx ? void 0 : Tx.kind) && (0, Ah.jsx)(Mo, {
          message: Tx.islands,
          arrivedAtMs: Tx.arrivedAtMs,
          close: Px ? () => {
            jx(Px)
          } : ix,
          leave: Xx,
          openSocial: fx ? Nx : null
        }), "quests" === (null === Tx || void 0 === Tx ? void 0 : Tx.kind) && (0, Ah.jsx)(uD, {
          store: Dx,
          tutorial: ox,
          close: ix
        }), "transfer" === (null === Tx || void 0 === Tx ? void 0 : Tx.kind) && (0, Ah.jsx)(gS, {
          message: Tx.transfer,
          arrivedAtMs: Tx.arrivedAtMs,
          close: ix,
          leave: Xx
        }), "power" === (null === Tx || void 0 === Tx ? void 0 : Tx.kind) && (0, Ah.jsx)(zc, {
          store: Kx,
          close: ix
        }), "water" === (null === Tx || void 0 === Tx ? void 0 : Tx.kind) && (0, Ah.jsx)(JJ, {
          store: hx,
          close: ix
        }), "reactor" === (null === Tx || void 0 === Tx ? void 0 : Tx.kind) && (0, Ah.jsx)(xX, {
          store: cx,
          close: ix
        }), "battery" === (null === Tx || void 0 === Tx ? void 0 : Tx.kind) && (0, Ah.jsx)(li, {
          store: Jx,
          close: ix
        }), "collider" === (null === Tx || void 0 === Tx ? void 0 : Tx.kind) && (0, Ah.jsx)(SS, {
          store: tx,
          close: ix
        }), "terminal" === (null === Tx || void 0 === Tx ? void 0 : Tx.kind) && (0, Ah.jsx)(Lo, {
          store: Sx,
          close: ix,
          send: xx => {
            Hx.send(xx)
          }
        })]
      })
    }
    var rX = Ox(40841);

    function KX(xx, Hx) {
      return xx.distSq - Hx.distSq
    }
    class hX {
      constructor() {
        this.list = [], this.pool = []
      }
      add(xx, Hx, Ox, rx) {
        let Kx = this.pool[this.list.length];
        Kx || (Kx = {
          x: 0,
          y: 0,
          distSq: 0,
          element: Hx,
          liftRem: Ox,
          dot: rx
        }, this.pool.push(Kx)), Kx.x = xx.x, Kx.y = xx.y, Kx.distSq = xx.distSq, Kx.element = Hx, Kx.liftRem = Ox, Kx.dot = rx, this.list.push(Kx)
      }
    }
    class cX {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = xx, this.sizes = new WeakMap, this.observer = new ResizeObserver((xx => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const Hx of xx) {
            const xx = Hx.borderBoxSize[0];
            "dot" !== Hx.target.dataset.crowded && 0 !== xx.inlineSize && 0 !== xx.blockSize && this.sizes.set(Hx.target, {
              width: xx.inlineSize,
              height: xx.blockSize
            })
          }
        })), this.remPx = 16, this.Wo = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.cW = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.cW)
      }
      observe(xx) {
        this.observer.observe(xx)
      }
      unobserve(xx) {
        this.observer.unobserve(xx)
      }
      run(xx) {
        const Hx = xx.list;
        Hx.sort(KX);
        const Ox = this.pxPerVw,
          rx = this.pxPerVh;
        this.Wo.length = 0, this.hud && this.Wo.push(...this.hud.boxes(performance.now()));
        for (const hx of Hx) {
          var Kx;
          const xx = this.sizes.get(hx.element);
          let Hx = "no";
          if (xx && xx.width > 0) {
            const Kx = hx.x * Ox,
              cx = hx.y * rx - hx.liftRem * this.remPx;
            this.fit(Kx, cx, xx.width, xx.height) || (Hx = hx.dot && this.fit(Kx, cx, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (Kx = hx.element.dataset.crowded) && void 0 !== Kx ? Kx : "no") !== Hx && ("no" === Hx ? delete hx.element.dataset.crowded : hx.element.dataset.crowded = Hx), "hidden" !== Hx && (0, rX.b)(hx.element, hx.x, hx.y)
        }
        Hx.length = 0
      }
      fit(xx, Hx, Ox, rx) {
        const Kx = xx - Ox / 2,
          hx = xx + Ox / 2,
          cx = Hx - rx,
          Jx = this.Wo;
        for (let tx = 0; tx < Jx.length; tx += 4)
          if (Kx < Jx[tx + 1] - 2 && hx > Jx[tx] + 2 && cx < Jx[tx + 3] - 2 && Hx > Jx[tx + 2] + 2) return !1;
        return Jx.push(Kx, hx, cx, Hx), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.cW)
      }
    }
    const JX = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class tX {
      constructor() {
        this.cards = JX.map((xx => document.getElementsByClassName(xx))), this.watched = JX.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(xx) {
        xx - this.refreshedAt > 1e3 && (this.refreshedAt = xx, this.stale = !0);
        for (let Ox = 0; Ox < this.cards.length; Ox++) {
          var Hx;
          const xx = null !== (Hx = this.cards[Ox][0]) && void 0 !== Hx ? Hx : null;
          xx !== this.watched[Ox] && this.watch(Ox, xx)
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
        for (const Hx of this.watched) {
          if (!Hx || Hx.closest(".NoRoom")) continue;
          const Ox = Hx.getBoundingClientRect();
          let rx = Ox.top,
            Kx = Ox.bottom;
          if (Hx === this.watched[0] && this.hud) {
            const xx = this.hud.getBoundingClientRect();
            rx = Math.max(rx, xx.top), Kx = Math.min(Kx, xx.bottom)
          }
          Ox.width > 0 && Kx > rx && xx.push(Ox.left, Ox.right, rx, Kx)
        }
      }
      watch(xx, Hx) {
        const Ox = this.watched[xx];
        var rx, Kx;
        (Ox && this.sizes.unobserve(Ox), this.watched[xx] = Hx, this.stale = !0, Hx && this.sizes.observe(Hx), 0 === xx) && (null === (rx = this.hud) || void 0 === rx || rx.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx.closest(".Baf2QuestHud")) && void 0 !== Kx ? Kx : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var SX = Ox(40846);
    class DX {
      constructor(xx) {
        this.onElement = xx, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(xx) {
        const Hx = [];
        for (let Ox = 0; Ox + 4 < xx.length; Ox += 5) {
          const rx = [xx[Ox], xx[Ox + 1], xx[Ox + 2]];
          Hx.push({
            key: rx.join(","),
            pos: rx,
            status: HK[xx[Ox + 3]],
            kind: dH[xx[Ox + 4]]
          })
        }
        this.markers = Hx, this.keys = new Set(Hx.map((xx => {
          let {
            key: Hx
          } = xx;
          return Hx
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
        let Hx = this.refs.get(xx);
        return Hx || (Hx = Hx => {
          const Ox = this.elements.get(xx);
          var rx, Kx;
          Ox && (null === (rx = this.onElement) || void 0 === rx || rx.call(this, Ox, !1));
          Hx ? (this.elements.set(xx, Hx), null === (Kx = this.onElement) || void 0 === Kx || Kx.call(this, Hx, !0)) : (this.elements.delete(xx), this.refs.delete(xx))
        }, this.refs.set(xx, Hx)), Hx
      }
      onAfterRender(xx, Hx, Ox) {
        for (const rx of this.markers) {
          const Kx = this.elements.get(rx.key);
          if (!Kx) continue;
          const hx = (0, SX.d)(Kx, xx, Hx, rx.pos, 1.05, 24);
          hx && Ox.add(hx, Kx, .45, !0)
        }
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
    }
    const oX = {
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
    const iX = (0, rx.memo)((function(xx) {
        let {
          status: Hx,
          kind: Ox,
          bindRef: rx
        } = xx;
        const {
          t: Kx
        } = (0, YK.D)(), hx = function(xx, Hx) {
          var Ox;
          if ("noFuel" === xx) {
            var rx, Kx;
            const xx = null === (rx = sH[Hx]) || void 0 === rx || null === (Kx = rx.fuels) || void 0 === Kx ? void 0 : Kx.find((xx => rO.includes(xx)));
            return null !== xx && void 0 !== xx ? xx : oX.noFuel
          }
          return void 0 !== (null === (Ox = sH[Hx]) || void 0 === Ox ? void 0 : Ox.cryoMade) ? "noOutlet" === xx ? "Fluid Pipe" : "noInput" === xx ? "Biomass" : oX[xx] : oX[xx]
        }(Hx, Ox);
        return (0, Ah.jsxs)("div", {
          className: aK()("Baf2StallMarker", Hx),
          ref: rx,
          hidden: !0,
          children: [hx && (0, Ah.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, Ah.jsx)(uK.b, {
              itemName: hx,
              amount: 0
            })
          }), (0, Ah.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === Hx ? "?" : "!"
          }), (0, Ah.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: Kx(`buildAFactory2Game:stallTag_${Hx}`)
          })]
        })
      })),
      XX = (0, rx.memo)((function(xx) {
        let {
          controller: Hx
        } = xx;
        const [Ox, Kx] = (0, rx.useState)((() => Hx.get()));
        return (0, rx.useEffect)((() => (Kx(Hx.get()), Hx.subscribe((() => {
          Kx(Hx.get())
        })))), [Hx]), (0, Ah.jsx)("div", {
          className: "Baf2StallMarkers",
          children: Ox.map((xx => (0, Ah.jsx)(iX, {
            status: xx.status,
            kind: xx.kind,
            bindRef: Hx.bind(xx.key)
          }, xx.key)))
        })
      })),
      IX = jO.m + 150;
    class jX {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(xx, Hx) {
        const Ox = Hx - xx;
        null === this.offset || Ox < this.offset ? this.offset = Ox : this.offset = Math.min(Ox, this.offset + .02 * (Hx - this.sampledAt)), this.sampledAt = Hx
      }
      toLocal(xx) {
        var Hx;
        return xx + (null !== (Hx = this.offset) && void 0 !== Hx ? Hx : 0) + IX
      }
    }
    var NX = Ox(40852);
    const AX = 15 * Math.PI / 180,
      fX = Math.SQRT2,
      TX = [4, 2];

    function aX(xx, Hx) {
      const Ox = [1 / 0, 1 / 0, 1 / 0],
        rx = [-1 / 0, -1 / 0, -1 / 0];
      for (const tx of xx)
        for (let xx = 0; xx < 3; xx++) Ox[xx] = Math.min(Ox[xx], tx[xx]), rx[xx] = Math.max(rx[xx], tx[xx]);
      const Kx = (Ox[0] + rx[0]) / 2,
        hx = (Ox[1] + rx[1]) / 2,
        cx = (Ox[2] + rx[2]) / 2;
      let Jx = 0;
      for (const tx of xx) Jx = Math.max(Jx, Math.hypot(tx[0] - Kx, tx[1] - hx, tx[2] - cx));
      return {
        x: Kx,
        y: hx,
        z: cx,
        r: Jx + Hx
      }
    }

    function PX(xx, Hx, Ox) {
      const rx = Hx.x - xx.x,
        Kx = Hx.y - xx.y,
        hx = Hx.z - xx.z,
        cx = Math.sqrt(rx * rx + Kx * Kx + hx * hx);
      if (cx <= Hx.r + 8) return 1;
      const Jx = Hx.r / cx,
        tx = Math.sqrt(1 - Jx * Jx),
        Sx = tx < -xx.cosHalf,
        Dx = (rx * xx.dx + Kx * xx.dy + hx * xx.dz) / cx;
      if (!Sx && Dx < xx.cosHalf * tx - xx.sinHalf * Jx) return 0;
      const ox = Ox * fX * xx.frameMs * xx.pxPerBlock / (cx - Hx.r);
      for (let ix = 0; ix < TX.length; ix++)
        if (ox * TX[ix] <= 1) return TX[ix];
      return 1
    }

    function zX(xx, Hx) {
      return {
        name: xx,
        at: Hx,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const WX = [0, 0, 0];

    function YX(xx, Hx, Ox) {
      let [, rx, Kx, hx, cx, Jx] = Hx;
      const tx = jO.h * (null !== cx && void 0 !== cx ? cx : 1),
        Sx = [];
      for (let Xx = 0; Xx < rx.length; Xx += 3) Sx.push([rx[Xx] + .5, rx[Xx + 1] + .65, rx[Xx + 2] + .5]);
      const Dx = [];
      for (let Xx = 0; Xx < Sx.length - 1; Xx++) {
        const [xx, Hx] = [Sx[Xx], Sx[Xx + 1]];
        Dx.push([(xx[0] + Hx[0]) / 2, (xx[1] + Hx[1]) / 2, (xx[2] + Hx[2]) / 2])
      }
      const ox = Sx.slice(1, -1),
        ix = new Uint8Array(ox.length);
      for (const Xx of null !== Jx && void 0 !== Jx ? Jx : []) ix[Xx >> 1] |= 1 & Xx ? 2 : 1;
      return {
        island: xx,
        length: ox.length,
        loop: hx,
        cellsPerMs: tx,
        edges: Dx,
        WN: ox,
        bounds: aX([...Dx, ...ox], .3),
        changed: !0,
        culled: !1,
        hide: ix,
        items: Kx.map((xx => {
          let [Hx, rx] = xx;
          return zX(Hx, (0, jO.F)(Hx, rx, Ox, tx).at)
        }))
      }
    }

    function FX(xx, Hx) {
      const {
        items: Ox
      } = xx;
      if (0 === Ox.length) return;
      const rx = xx.length / xx.cellsPerMs,
        Kx = Math.floor((Hx - Ox[0].at) / rx) - 1;
      if (Kx > 0)
        for (const hx of Ox) hx.at += Kx * rx
    }

    function uX(xx, Hx) {
      const Ox = Math.min(Math.floor(Hx), xx.length - 1),
        rx = xx.hide[Ox];
      return 0 !== rx && 0 !== (rx & (Hx - Ox < .5 ? 1 : 2))
    }

    function dX(xx, Hx) {
      const Ox = Math.min(Math.floor(Hx), xx.length - 1),
        rx = Hx - Ox,
        Kx = rx < .5,
        hx = Kx ? xx.edges[Ox] : xx.WN[Ox],
        cx = Kx ? xx.WN[Ox] : xx.edges[Ox + 1],
        Jx = Kx ? 2 * rx : 2 * rx - 1;
      WX[0] = hx[0] + (cx[0] - hx[0]) * Jx, WX[1] = hx[1] + (cx[1] - hx[1]) * Jx, WX[2] = hx[2] + (cx[2] - hx[2]) * Jx
    }
    const GX = Math.PI / 4;
    class bX {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new jX, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.cW = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(xx) {
        const Hx = performance.now();
        this.clock.sample(xx.baf2BeltLinesAt, Hx), this.queue(xx.baf2BeltLinesAt, xx, 0, null, null, 0), this.applyDue(Hx)
      }
      onMoves(xx) {
        const Hx = performance.now(),
          Ox = xx.baf2BeltMovesAt;
        this.clock.sample(Ox, Hx);
        for (const [rx, Kx, hx, cx] of xx.baf2BeltMoveList) null === Kx ? this.queue(Ox - hx, null, rx, null, null, null !== cx && void 0 !== cx ? cx : 0) : this.queue(Ox - hx, null, rx, Kx, null !== cx && void 0 !== cx ? cx : null, 0);
        this.applyDue(Hx)
      }
      start(xx) {
        this.pool = new NX.e(xx, {
          scale: .3,
          yaw: GX
        }, 64), this.cW(), window.addEventListener("resize", this.cW)
      }
      onAfterRender(xx) {
        const {
          pool: Hx
        } = this;
        if (!Hx) return;
        const Ox = performance.now(),
          rx = Ox - this.lastRenderAt;
        this.lastRenderAt = Ox, rx < 100 && (this.frameMs += .1 * (rx - this.frameMs));
        const Kx = Ox + this.frameMs;
        this.applyDue(Kx);
        const hx = xx.cameraPosition,
          cx = Hx.follow(hx);
        this.setView(xx, hx);
        const Jx = this.frame++;
        for (let tx = 0; tx < this.shown.length; tx++) {
          const xx = this.shown[tx],
            Ox = PX(this.view, xx.bounds, xx.cellsPerMs),
            rx = xx.culled && 0 !== Ox;
          if (xx.culled = 0 === Ox, !cx && !xx.changed && !rx && (0 === Ox || (Jx + tx) % Ox !== 0)) continue;
          xx.changed = !1, xx.loop && (FX(xx, Kx), (0, jO.B)(xx.items, xx.length, Kx, xx.cellsPerMs));
          let hx = xx.length;
          for (let Jx = 0; Jx < xx.items.length; Jx++) {
            const Ox = xx.items[Jx],
              rx = (0, jO.J)(Ox.at, hx, Kx, xx.cellsPerMs);
            if (hx = rx - jO.u, uX(xx, rx)) {
              null === Ox.kind || Ox.hidden || (Ox.kind.hide(Ox.slot), Ox.hidden = !0);
              continue
            }
            let tx = Ox.kind;
            if (null === tx) {
              if (tx = Hx.kindOf(Ox.name), null === tx) continue;
              Ox.kind = tx, Ox.slot = tx.take(), Ox.hidden = !0, Ox.drawn = NaN
            } else if (rx === Ox.drawn && !Ox.hidden && !cx) continue;
            dX(xx, rx), tx.write(Ox.slot, WX[0], WX[1], WX[2]), Ox.hidden = !1, Ox.drawn = rx
          }
        }
        Hx.commit()
      }
      dispose() {
        var xx;
        window.removeEventListener("resize", this.cW), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (xx = this.pool) || void 0 === xx || xx.dispose(), this.pool = null
      }
      setView(xx, Hx) {
        const {
          cameraDir: Ox,
          lastDir: rx
        } = this, Kx = xx.cameraDirection;
        for (let Dx = 0; Dx < 3; Dx++) rx[Dx] = Ox[Dx], Ox[Dx] = Kx[Dx];
        const hx = Ox[0] * rx[0] + Ox[1] * rx[1] + Ox[2] * rx[2],
          cx = Number.isNaN(hx) ? 0 : Math.acos(Math.min(1, Math.max(-1, hx))),
          {
            width: Jx,
            height: tx
          } = this,
          Sx = xx.tanHalfFovX;
        ! function(xx, Hx, Ox, rx, Kx, hx, cx) {
          let Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          xx.x = Hx[0], xx.y = Hx[1], xx.z = Hx[2], xx.dx = Ox[0], xx.dy = Ox[1], xx.dz = Ox[2];
          const tx = Math.min(Math.PI, Math.atan(Math.sqrt(rx * rx + Kx * Kx)) + AX + Jx);
          xx.cosHalf = Math.cos(tx), xx.sinHalf = Math.sin(tx), xx.pxPerBlock = hx / (2 * Kx), xx.frameMs = cx
        }(this.view, Hx, Ox, Sx, Sx * tx / Jx, tx * window.devicePixelRatio, this.frameMs, cx)
      }
      queue(xx, Hx, Ox, rx, Kx, hx) {
        const cx = Math.max(this.clock.toLocal(xx), this.lastPendingAt);
        this.lastPendingAt = cx, this.pending.push({
          at: cx,
          lines: Hx,
          line: Ox,
          name: rx,
          pos: Kx,
          idx: hx
        })
      }
      applyDue(xx) {
        const {
          pending: Hx
        } = this;
        for (; this.pendingHead < Hx.length && Hx[this.pendingHead].at <= xx;) {
          const xx = Hx[this.pendingHead++];
          if (xx.lines) this.applyLines(xx.lines, xx.at), xx.lines = null;
          else {
            const Hx = this.lines.get(xx.line);
            Hx && this.applyMove(Hx, xx, xx.at)
          }
        }
        this.pendingHead === Hx.length ? (Hx.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Hx.length && (Hx.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(xx, Hx) {
        this.clearIsland(xx.baf2BeltIsland);
        for (const Ox of xx.baf2BeltLineList) this.lines.set(Ox[0], YX(xx.baf2BeltIsland, Ox, Hx));
        this.shown = [...this.lines.values()]
      }
      applyMove(xx, Hx, Ox) {
        let {
          name: rx,
          pos: Kx,
          idx: hx
        } = Hx;
        xx.changed = !0, xx.loop && (FX(xx, Ox), (0, jO.B)(xx.items, xx.length, Ox, xx.cellsPerMs)), null !== rx && null !== Kx ? (0, jO.E)(xx.items, xx.length, zX(rx, Ox), Kx, Ox, xx.cellsPerMs) : null !== rx ? xx.items.push(zX(rx, Ox)) : xx.items.length > hx && this.release((0, jO.N)(xx.items, xx.length, Ox, xx.cellsPerMs, hx))
      }
      clearIsland(xx) {
        for (const [Hx, Ox] of this.lines)
          if (Ox.island === xx) {
            for (const xx of Ox.items) this.release(xx);
            this.lines.delete(Hx)
          }
      }
      release(xx) {
        null !== xx.kind && (xx.kind.release(xx.slot), xx.kind = null, xx.slot = -1, xx.hidden = !0, xx.drawn = NaN)
      }
    }
    var MX = Ox(39046),
      QX = Ox(40866);

    function mX(xx) {
      let {
        depth: Hx,
        store: Ox,
        t: Kx
      } = xx;
      const hx = function(xx) {
        const [Hx, Ox] = (0, rx.useState)(xx.lastPlayerY());
        return (0, CS.e)(sK, Ox), (0, rx.useEffect)((() => {
          Ox(xx.lastPlayerY())
        }), [xx]), Hx
      }(Ox);
      if (null === hx) return null;
      const [cx, Jx] = Hx, tx = hx > cx ? cx : null !== Jx && hx < Jx ? Jx : null, Sx = {
        y: Ih(hx),
        target: null === tx ? "" : Ih(tx)
      };
      return (0, Ah.jsx)("span", {
        className: aK()("Baf2QuestDepth", {
          Reached: null === tx
        }),
        children: Kx(`${xD}${null===tx?"questDepthReached":"questDepth"}`, Sx)
      })
    }

    function sX(xx) {
      let {
        also: Hx,
        view: Ox,
        t: rx
      } = xx;
      return (0, Ah.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, Ah.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, Ah.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Ah.jsx)("strong", {
            children: rx(`${xD}questAlsoDownHere`)
          }), (0, Ah.jsx)("span", {
            className: "Baf2QuestChips",
            children: Hx.map((xx => {
              let [Hx, Kx, hx, cx] = xx;
              return (0, Ah.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": rx(`${xD}questAlsoItem`, {
                  item: OD(rx, Ox.itemNames[Hx], Hx),
                  have: String(Kx),
                  need: String(hx)
                }),
                children: [(0, Ah.jsx)(hD, {
                  item: Hx
                }), (0, Ah.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${Kx}/${hx}`
                }), null !== cx && (0, Ah.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: rx(`${xD}questAlsoDepth`, {
                    y: Ih(cx)
                  })
                })]
              }, Hx)
            }))
          })]
        })]
      })
    }
    var nX = Ox(4945);

    function lX(xx) {
      let {
        expanded: Hx,
        inventoryOpen: Ox,
        children: Kx
      } = xx;
      const hx = (0, rx.useRef)(null);
      return (0, rx.useEffect)((() => {
        const xx = hx.current,
          Hx = null === xx || void 0 === xx ? void 0 : xx.closest(".RightElements"),
          rx = null === xx || void 0 === xx ? void 0 : xx.firstElementChild;
        if (!xx || !Hx || !rx) return;
        return (0, QX.d)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [Hx, rx], (() => {
          const Kx = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === Kx.length) return;
          const hx = Math.max(...Kx.map((xx => xx.getBoundingClientRect().bottom))),
            cx = Hx.getBoundingClientRect(),
            Jx = Ox ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Jx) {
            const Hx = parseFloat(getComputedStyle(rx).marginLeft) + parseFloat(getComputedStyle(rx).marginRight),
              Ox = cx.right - Jx.getBoundingClientRect().right - 8 - Hx;
            xx.style.setProperty("--baf2-quest-room", `${Ox}px`), xx.classList.toggle("NoRoom", Ox < 150)
          } else xx.style.removeProperty("--baf2-quest-room"), xx.classList.remove("NoRoom");
          const tx = hx - cx.top + 8,
            Sx = function(xx, Hx, Ox) {
              const rx = Hx.getBoundingClientRect(),
                Kx = xx.getBoundingClientRect(),
                hx = (0, nX.g)(Kx.left, Kx.right, rx.top + Ox);
              if (null !== hx && hx < rx.bottom) return hx - rx.top;
              return rx.height - (parseFloat(getComputedStyle(Hx).paddingBottom) || 0)
            }(xx, Hx, tx) - 8,
            Dx = window.innerHeight / 2 - cx.top,
            {
              top: ox,
              maxHeight: ix
            } = function(xx, Hx, Ox, rx, Kx) {
              const hx = Math.min(Ox, Math.max(0, Hx - xx)),
                cx = Kx ? xx : Math.max(xx, Math.min(rx - hx / 2, Hx - hx));
              return {
                top: cx,
                maxHeight: Math.max(0, Hx - cx)
              }
            }(tx, Sx, function(xx) {
              const Hx = xx.firstElementChild,
                Ox = Hx ? Hx.scrollHeight - Hx.clientHeight : 0;
              return xx.getBoundingClientRect().height + Math.max(0, Ox)
            }(rx), Dx, (0, Nh.b)());
          xx.style.top = `${ox}px`, xx.style.maxHeight = `${ix}px`
        }))
      }), [Ox]), (0, Ah.jsx)("div", {
        ref: hx,
        className: aK()("Baf2QuestHud", {
          Expanded: Hx
        }),
        children: Kx
      })
    }

    function eX(xx) {
      let {
        amount: Hx,
        t: Ox
      } = xx;
      return (0, Ah.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, Ah.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, Ah.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: Ox(`${xD}questStepsDone`, {
            amount: String(Hx)
          })
        })]
      })
    }

    function pX(xx) {
      let {
        pulse: Hx
      } = xx;
      return 0 === Hx ? null : (0, Ah.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, Hx)
    }

    function EX(xx) {
      var Hx;
      let {
        store: Ox
      } = xx;
      const Kx = (0, CS.i)(mK, Ox.get()),
        [hx, cx] = (0, rx.useState)(!1),
        {
          t: Jx
        } = (0, YK.D)(),
        tx = (0, Nh.e)(),
        {
          openInGameMenuName: Sx,
          openEverythingMenuName: Dx
        } = (0, AK.k)(["openInGameMenuName", "openEverythingMenuName"]),
        ox = "inventory" === Sx && null === Dx,
        ix = null !== Sx && !ox || null !== Dx;
      if (! function(xx) {
          return null !== xx.name || null !== xx.side
        }(Kx) || ix || "off" === Kx.tutorial) return null;
      const Xx = RK(Kx.rows),
        Ix = Xx.filter((xx => xx.done)).length,
        jx = function(xx, Hx) {
          const Ox = LK(xx);
          let rx = 0;
          return xx.filter(((xx, Kx) => !!xx.justFinished || !(xx.done || Kx < Ox || rx > Hx) && (rx++, !0)))
        }(Kx.rows, tx ? 0 : 2),
        Nx = tx ? jx : function(xx, Hx) {
          const Ox = Hx.filter((xx => !xx.justFinished));
          if (Ox.length < 2) return [...Hx];
          const rx = xx.indexOf(Ox[0]),
            Kx = xx.indexOf(Ox[Ox.length - 1]),
            hx = new Set(RK(xx));
          return xx.filter(((xx, Ox) => Hx.includes(xx) || xx.done && hx.has(xx) && Ox > rx && Ox < Kx))
        }(Kx.rows, jx),
        Ax = hx ? Kx.rows : Nx,
        fx = hx || tx ? [] : function(xx, Hx) {
          const Ox = new Array(Hx.length + 1).fill(0),
            rx = new Set(RK(xx));
          let Kx = 0;
          for (const hx of xx) Kx < Hx.length && hx === Hx[Kx] ? Kx++ : hx.done && rx.has(hx) && Ox[Kx]++;
          return Ox
        }(Kx.rows, Nx),
        Tx = hx || Nx.length < Kx.rows.length || null !== Kx.reward,
        ax = EK(Kx),
        Px = ax ? Jx(`${xD}questLineComplete`) : Kx.tier ? tD(Jx, Kx.tier) : Jx(`${xD}currentQuest`),
        zx = function(xx) {
          var Hx, Ox;
          if (EK(xx)) return null;
          const rx = null === (Hx = xx.chapters) || void 0 === Hx ? void 0 : Hx.find((Hx => {
            let [Ox] = Hx;
            return Ox === xx.tier
          }));
          if (!rx) return null;
          const Kx = rx[1].filter((xx => !xx[4]));
          if (0 === Kx.length) return null;
          const hx = null === (Ox = xx.name) || void 0 === Ox ? void 0 : Ox[0],
            cx = xx => Kx.findIndex((Hx => Hx[0] === hx && (!xx || !Hx[3]))),
            Jx = cx(!0),
            tx = Jx >= 0 ? Jx : cx(!1);
          if (tx >= 0) return [tx + 1, Kx.length];
          const Sx = Kx.filter((xx => xx[3])).length;
          return [Math.min(Sx + 1, Kx.length), Kx.length]
        }(Kx);
      return (0, Ah.jsx)(MX.d, {
        placement: "topRight",
        children: (0, Ah.jsx)(lX, {
          expanded: hx,
          inventoryOpen: ox,
          children: (0, Ah.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: HD,
            children: [null !== Kx.name && (0, Ah.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, Ah.jsx)(pX, {
                pulse: Kx.pulse
              }), (0, Ah.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, Ah.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [Px, zx && (0, Ah.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Jx(`${xD}questPlaceLabel`, {
                      n: String(zx[0]),
                      total: String(zx[1])
                    }),
                    children: Jx(`${xD}questPlace`, {
                      n: String(zx[0]),
                      total: String(zx[1])
                    })
                  }), Kx.tier && Kx.core && !ax && (0, Ah.jsx)(SD, {
                    core: Kx.core,
                    t: Jx
                  })]
                })
              }), (0, Ah.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Jx(`${xD}${Kx.name[0]}`, rD(Kx.name[1]))
              }), (Xx.length > 1 || Tx) && (0, Ah.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [Xx.length > 1 && (0, Ah.jsx)(DD, {
                  rows: Xx,
                  t: Jx
                }), Tx && (0, Ah.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": hx,
                  onClick: () => {
                    cx(!hx)
                  },
                  children: [(0, Ah.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Jx(`${xD}questStepsToggle`, {
                      done: String(Ix),
                      total: String(Xx.length)
                    })
                  }), (0, Ah.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: hx ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, Ah.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Ax.map(((xx, Hx) => {
                  var hx;
                  const cx = xx.current && Kx.depth;
                  return (0, Ah.jsxs)(rx.Fragment, {
                    children: [(null !== (hx = fx[Hx]) && void 0 !== hx ? hx : 0) > 0 && (0, Ah.jsx)(eX, {
                      amount: fx[Hx],
                      t: Jx
                    }), (0, Ah.jsx)(oD, {
                      row: xx,
                      view: Kx,
                      t: Jx,
                      extra: cx && (0, Ah.jsx)(mX, {
                        depth: cx,
                        store: Ox,
                        t: Jx
                      })
                    })]
                  }, xx.id)
                })), (null !== (Hx = fx[Ax.length]) && void 0 !== Hx ? Hx : 0) > 0 && (0, Ah.jsx)(eX, {
                  amount: fx[Ax.length],
                  t: Jx
                }), Kx.also.length > 0 && (0, Ah.jsx)(sX, {
                  also: Kx.also,
                  view: Kx,
                  t: Jx
                })]
              }), hx && Kx.reward && (0, Ah.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Jx(`${xD}questReward`), (0, Ah.jsx)(hD, {
                  item: Kx.reward
                }), OD(Jx, Kx.itemNames[Kx.reward], Kx.reward)]
              })]
            }), Kx.side && (0, Ah.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [eK(Kx, Date.now()) && (0, Ah.jsx)(pX, {
                pulse: Kx.sideCameUpAt
              }), (0, Ah.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Jx(`${xD}questSide`)
              }), (0, Ah.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Jx(`${xD}${Kx.side.name[0]}`, rD(Kx.side.name[1]))
              }), (0, Ah.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, Ah.jsx)(oD, {
                  row: Kx.side.row,
                  view: Kx,
                  t: Jx
                })
              })]
            })]
          })
        })
      })
    }
    const RX = "baf2ToastView";
    class UX {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = xx, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: xx,
          holdMs: Hx
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const xx = this.dropCovered();
          xx && this.show(xx.message, xx.holdMs)
        }), 250));
        const Ox = this.dropCovered();
        null !== Ox && (Ox.holdMs > 0 || "baf2ToastCelebrate" === Ox.message.baf2ToastStyle) && "baf2ToastCelebrate" !== xx.baf2ToastStyle && this.show(Ox.message, Ox.holdMs);
        const rx = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== xx.baf2ToastStyle && rx > 0) return this.pending = {
          message: xx,
          holdMs: Hx
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const xx = this.pending;
          this.pending = null, xx && this.present(xx.message, xx.holdMs)
        }), rx));
        this.present(xx, Hx)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(xx, Hx) {
        this.clearTimers(), this.pending = null;
        const Ox = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: xx.baf2ToastText,
          style: xx.baf2ToastStyle,
          swapped: Ox,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === xx.baf2ToastStyle ? 1500 : Hx), this.ao();
        const rx = Math.min(8e3, Math.max(1e3, xx.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), rx)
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
        const xx = this.covering;
        return this.covering = null, xx
      }
      ao() {
        MK.j.ao(RX, this.view, !0)
      }
    }
    var qX = Ox(83);
    const LX = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function VX(xx) {
      let {
        store: Hx
      } = xx;
      const Ox = (0, CS.i)(RX, Hx.get()),
        {
          openInGameMenuName: rx,
          openEverythingMenuName: Kx
        } = (0, AK.k)(["openInGameMenuName", "openEverythingMenuName"]),
        hx = Ox && (0, Ah.jsxs)("div", {
          className: aK()("Baf2Toast", LX[Ox.style], {
            Swapped: Ox.swapped,
            Leaving: Ox.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === Ox.style && (0, Ah.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, Ah.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, Ah.jsx)(dK.e, {
              text: Ox.text
            })
          })]
        }, Ox.id);
      return null !== rx && null === Kx ? (0, qX.createPortal)((0, Ah.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: hx
      }), document.body) : (0, Ah.jsx)(MX.d, {
        children: hx
      })
    }
    const wX = "baf2AreaView";
    class BX {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.UJ = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.UJ = null
      }
      arrive(xx, Hx) {
        Hx && function(xx) {
          return "home" === xx.baf2AreaPlace && void 0 !== xx.baf2AreaNameText
        }(xx) ? this.UJ = xx : this.show(xx)
      }
      release() {
        const xx = this.UJ;
        null !== xx && this.show(xx)
      }
      show(xx) {
        this.clearTimer(), this.UJ = null;
        const Hx = void 0 === xx.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: xx,
          ms: Hx
        }, this.ao(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.ao()
        }), Hx)
      }
      dispose() {
        this.clearTimer(), this.UJ = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      ao() {
        MK.j.ao(wX, this.view, !0)
      }
    }

    function ZX(xx) {
      var Hx;
      let {
        store: Ox
      } = xx;
      const {
        t: rx
      } = (0, YK.D)(), Kx = (0, CS.i)(wX, Ox.get());
      if (!Kx) return null;
      const {
        area: hx
      } = Kx, cx = hx.baf2AreaResetMinutes;
      return (0, Ah.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": hx.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Kx.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Ah.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), hx.baf2AreaHeading && (0, Ah.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: rx(hx.baf2AreaHeading)
        }), (0, Ah.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (Hx = hx.baf2AreaNameText) && void 0 !== Hx ? Hx : rx(hx.baf2AreaName)
        }), hx.baf2AreaNote && (0, Ah.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: rx(hx.baf2AreaNote)
        }), void 0 !== cx && (0, Ah.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: rx("buildAFactory2Game:areaWildsReset", {
            time: jh(rx, 60 * cx)
          })
        })]
      }, Kx.id)
    }
    const gX = "baf2GearGauge";
    class CX {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      xA(xx) {
        var Hx;
        if (this.clearLinger(), null === xx.gearPowerKind) return void this.set(null);
        const Ox = "jetpack" === xx.gearPowerKind && (rx = xx.gearChargeState, Kx = xx.gearCharge, "flying" === rx || "charging" === rx || "outOfCharge" === rx || "ceiling" === rx || "offPlot" === rx || "noPower" === rx && Kx <= 0);
        var rx, Kx;
        const hx = !0 === (null === (Hx = this.view) || void 0 === Hx ? void 0 : Hx.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          cx = Ox || "jetpack" === xx.gearPowerKind && hx;
        this.set({
          gauge: xx,
          jetShown: cx
        }), cx && !Ox && (this.lingerTimer = setTimeout((() => {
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
        this.view = xx, MK.j.ao(gX, xx, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const kX = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function yX(xx) {
      let {
        store: Hx
      } = xx;
      const Ox = (0, CS.i)(gX, Hx.get());
      return Ox ? "jetpack" === Ox.gauge.gearPowerKind ? (0, Ah.jsx)(vX, {
        view: Ox
      }) : (0, Ah.jsx)(xI, {
        gauge: Ox.gauge
      }) : null
    }

    function vX(xx) {
      let {
        view: Hx
      } = xx;
      const {
        t: Ox
      } = (0, YK.D)(), {
        gauge: rx
      } = Hx, Kx = rx.gearChargeMax > 0 ? Math.max(0, Math.min(1, rx.gearCharge / rx.gearChargeMax)) : 0, hx = kX[rx.gearChargeState], cx = hx ? Ox(hx) : null;
      return (0, Ah.jsxs)("div", {
        className: aK()("Baf2JetArc", {
          Shown: Hx.jetShown,
          Low: Kx < .2,
          Warm: Kx >= .2 && Kx < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - Kx)
        },
        "aria-hidden": !Hx.jetShown,
        children: [(0, Ah.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, Ah.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: HI,
            pathLength: 100
          }), (0, Ah.jsx)("path", {
            className: "Baf2JetArcFill",
            d: HI,
            pathLength: 100
          })]
        }), (0, Ah.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * Kx), "%"]
        }), cx && (0, Ah.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: cx
        })]
      })
    }

    function xI(xx) {
      let {
        gauge: Hx
      } = xx;
      const {
        t: Ox
      } = (0, YK.D)(), rx = function(xx, Hx) {
        switch (Hx.gearPowerKind) {
          case "skyPack":
            return xx("buildAFactory2Game:gearSkyPack", {
              charge: Hx.gearCharge,
              max: Hx.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return xx("buildAFactory2Game:gearIslandDraw", {
              power: kx(Hx.gearIslandPower),
              cost: kx(Hx.gearCostPerUse)
            });
          case "barrier":
            return xx("buildAFactory2Game:gearBarrier", {
              shield: Math.round(Hx.gearCharge),
              max: Hx.gearChargeMax,
              power: kx(Hx.gearIslandPower)
            });
          default:
            return null
        }
      }(Ox, Hx);
      return null === rx ? null : (0, Ah.jsx)(MX.d, {
        children: (0, Ah.jsx)("div", {
          className: aK()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === Hx.gearChargeState || "outOfCharge" === Hx.gearChargeState
          }),
          role: "status",
          children: rx
        })
      })
    }
    const HI = (() => {
      const xx = xx => {
        const Hx = xx * Math.PI / 180;
        return `${(40*Math.cos(Hx)).toFixed(2)} ${(40*Math.sin(Hx)).toFixed(2)}`
      };
      return `M ${xx(160)} A 40 40 0 1 1 ${xx(380)}`
    })();
    class OI {
      constructor(xx) {
        this.onElement = xx, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      xA(xx) {
        let Hx = xx.baf2LabelsReset || xx.baf2LabelsIsland !== this.island;
        Hx && (this.labels.clear(), this.island = xx.baf2LabelsIsland);
        for (const [Ox, rx, Kx, hx, cx] of xx.baf2LabelsList) {
          const xx = `${Ox},${rx},${Kx}`,
            Jx = this.labels.get(xx);
          null === hx ? Hx = this.labels.delete(xx) || Hx : Jx && Jx.item === hx && (Jx.count === cx || Jx.count >= 0 && cx >= 0) ? Jx.count !== cx && (Jx.count = cx, this.writeCount(xx, cx)) : (this.labels.set(xx, {
            key: xx,
            pos: [Ox, rx, Kx],
            item: hx,
            count: cx
          }), this.writeCount(xx, cx), Hx = !0)
        }
        if (this.changes++, Hx) {
          this.snapshot = [...this.labels.values()];
          for (const xx of this.listeners) xx()
        }
      }
      bindCount(xx) {
        const Hx = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${xx}`;
        let Ox = this.countRefs.get(Hx);
        return Ox || (Ox = Ox => {
          var rx, Kx;
          Ox ? (this.countElements.set(Hx, Ox), this.writeCount(xx, null !== (rx = null === (Kx = this.labels.get(xx)) || void 0 === Kx ? void 0 : Kx.count) && void 0 !== rx ? rx : -1)) : (this.countElements.delete(Hx), this.countRefs.delete(Hx))
        }, this.countRefs.set(Hx, Ox)), Ox
      }
      setCountWords(xx) {
        this.countWords = xx;
        for (const [Hx, Ox] of this.labels) this.writePart(`words|${Hx}`, xx(Ox.count), Ox.count)
      }
      writeCount(xx, Hx) {
        this.writePart(`bare|${xx}`, Xh(Hx), Hx), this.countElements.has(`words|${xx}`) && this.writePart(`words|${xx}`, this.countWords(Hx), Hx)
      }
      writePart(xx, Hx, Ox) {
        const rx = this.countElements.get(xx);
        if (!rx || Ox < 0) return;
        const Kx = rx.firstChild;
        Kx && 3 === Kx.nodeType && !Kx.nextSibling ? Kx.nodeValue !== Hx && (Kx.nodeValue = Hx) : rx.textContent !== Hx && (rx.textContent = Hx)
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
        let Hx = this.refs.get(xx);
        return Hx || (Hx = Hx => {
          const Ox = this.elements.get(xx);
          var rx, Kx;
          Ox && (null === (rx = this.onElement) || void 0 === rx || rx.call(this, Ox, !1));
          Hx ? (this.elements.set(xx, Hx), null === (Kx = this.onElement) || void 0 === Kx || Kx.call(this, Hx, !0)) : (this.elements.delete(xx), this.refs.delete(xx))
        }, this.refs.set(xx, Hx)), Hx
      }
      onAfterRender(xx, Hx, Ox, rx) {
        for (const Kx of this.snapshot) {
          const hx = this.elements.get(Kx.key);
          if (!hx) continue;
          if (rx(Kx.key)) {
            (0, rX.f)(hx, !0);
            continue
          }
          const cx = (0, SX.d)(hx, xx, Hx, Kx.pos, 1.1, 24);
          cx && Ox.add(cx, hx, 0, !1)
        }
      }
    }
    const rI = (0, rx.memo)((function(xx) {
        let {
          item: Hx
        } = xx;
        return (0, Ah.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, Ah.jsx)(uK.b, {
            itemName: Hx,
            amount: 0
          })
        })
      })),
      KI = (0, rx.memo)((function(xx) {
        let {
          label: Hx,
          bindRef: Ox,
          countRef: rx,
          wordsRef: Kx
        } = xx;
        return (0, Ah.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: Ox,
          hidden: !0,
          children: [(0, Ah.jsx)(rI, {
            item: Hx.item
          }), Hx.count >= 0 && (0, Ah.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, Ah.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: Kx
            }), (0, Ah.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: rx
            })]
          })]
        })
      })),
      hI = (0, rx.memo)((function(xx) {
        let {
          store: Hx
        } = xx;
        const {
          t: Ox
        } = (0, YK.D)(), [Kx, hx] = (0, rx.useState)((() => Hx.list()));
        return (0, rx.useEffect)((() => (hx(Hx.list()), Hx.subscribe((() => {
          hx(Hx.list())
        })))), [Hx]), (0, rx.useEffect)((() => {
          Hx.setCountWords((xx => Ox("buildAFactory2Game:labelSiloCount", {
            count: Xh(xx)
          })))
        }), [Hx, Ox]), (0, Ah.jsx)("div", {
          className: "Baf2IslandLabels",
          children: Kx.map((xx => -2 === xx.count ? null : (0, Ah.jsx)(KI, {
            label: xx,
            bindRef: Hx.bind(xx.key),
            countRef: Hx.bindCount(xx.key),
            wordsRef: Hx.bindCount(xx.key, "words")
          }, xx.key)))
        })
      })),
      cI = {
        read: () => !0,
        write: () => {}
      };

    function JI(xx) {
      return `${xx[0]},${xx[1]},${xx[2]}`
    }

    function tI(xx) {
      let [Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix] = xx;
      const Xx = void 0 === ox || void 0 === ix ? function(xx) {
        return [Math.floor((xx - 1) / 2), 0]
      }(hx) : [ox, ix];
      return {
        kind: 0 === tx ? "reactor" : "battery",
        box: qO([Hx, Ox, rx], Kx, hx, cx, Jx, Xx),
        formed: 1 === Sx,
        level: Dx
      }
    }
    class SI {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cI;
        this.guideSetting = xx, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = xx.read()
      }
      xA(xx) {
        var Hx;
        const Ox = new Map;
        for (const rx of xx.baf2RxPlanList) {
          const xx = tI(rx);
          Ox.set(JI(xx.box.ctrl), xx)
        }
        this.plans = Ox, this.layouts = new Map((null !== (Hx = xx.baf2RxLayouts) && void 0 !== Hx ? Hx : []).map((xx => {
          let [Hx, Ox, rx, Kx] = xx;
          return [JI([Hx, Ox, rx]), Kx]
        }))), this.predicted.clear(), xx.baf2RxFormedAt && (this.formed = {
          ctrl: xx.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const rx of [...this.startersOff]) {
          const xx = Ox.get(rx);
          xx && !xx.formed || this.startersOff.delete(rx)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((xx => this.planByKey(xx)))
      }
      planAt(xx) {
        return this.planByKey(JI(xx))
      }
      predictSize(xx, Hx) {
        this.predicted.set(JI(xx), Hx), this.changed()
      }
      unpredict(xx) {
        this.predicted.delete(JI(xx)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(xx) {
        var Hx;
        const Ox = JI(xx);
        return this.predicted.has(Ox) ? null : null !== (Hx = this.layouts.get(Ox)) && void 0 !== Hx ? Hx : null
      }
      showsStarter(xx) {
        return !this.startersOff.has(JI(xx))
      }
      setStarter(xx, Hx) {
        const Ox = JI(xx);
        Hx ? this.startersOff.delete(Ox) : this.startersOff.add(Ox), this.changed()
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
        const Hx = this.plans.get(xx);
        if (!Hx) return null;
        const Ox = this.predicted.get(xx);
        return Ox ? {
          ...Hx,
          box: VO(Hx.box, Hx.kind, Ox[0], Ox[1], Ox[2])
        } : Hx
      }
      changed() {
        this.version++;
        for (const xx of this.listeners) xx()
      }
    }
    var DI = Ox(212);
    const oI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];

    function iI(xx, Hx, Ox, rx) {
      const Kx = xx.length / 3;
      for (let hx = 0; hx < oI.length / 3; hx++) xx.push(oI[3 * hx] * rx[0] / 2 + Ox[0], oI[3 * hx + 1] * rx[1] / 2 + Ox[1], oI[3 * hx + 2] * rx[2] / 2 + Ox[2]);
      for (let hx = Kx; hx < Kx + 24; hx += 4) Hx.push(hx, hx + 1, hx + 2, hx, hx + 2, hx + 3)
    }

    function XI(xx, Hx, Ox) {
      const rx = Hx[0][0],
        Kx = [],
        hx = [];
      for (const [cx, Jx] of Hx) iI(Kx, hx, [cx[0] - rx[0], cx[1] - rx[1], cx[2] - rx[2]], Jx);
      return xx.createGameMesh({
        positions: Kx,
        indices: hx
      }, Ox, rx)
    }

    function II(xx, Hx) {
      const Ox = xx.w - 2,
        rx = xx.d - 2;
      return 1 === function(xx, Hx, Ox, rx) {
        const [Kx, hx, cx] = xx;
        if (Number(Kx <= 2) + Number(hx <= 2) + Number(cx <= 2) >= 2) return function(xx, Hx, Ox) {
          return (xx + Hx + Ox) % 2 === 0 ? 1 : 3
        }(Hx, Ox, rx);
        const [Jx, tx] = Kx >= hx && Kx >= cx ? [Ox, rx] : hx >= cx ? [Hx, rx] : [Hx, Ox];
        return Jx % 2 === 0 && tx % 2 === 0 ? 1 : 3
      }([Ox, xx.h - 2, rx], Hx % Ox, Math.floor(Hx / (Ox * rx)), Math.floor(Hx / Ox) % rx) ? "rod" : "channel"
    }

    function jI(xx, Hx, Ox) {
      if ("reactor" !== xx.kind || xx.formed || !Hx) return !1;
      const rx = ZO(xx.box);
      for (let Kx = 0; Kx < rx; Kx++) {
        const xx = Ox(Kx);
        if (null !== xx && bO(xx)) return !1
      }
      return !0
    }

    function NI(xx, Hx, Ox, rx, Kx) {
      var hx;
      let cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Jx = xr(xx.box, Hx),
        tx = Kr(xx.kind, Jx, Ox);
      if ("wrong" === tx || "blocked" === tx) return "wrong";
      if (!Kx) return null;
      if ("inside" === Jx && "reactor" === xx.kind && "Air" === MO(Ox)) {
        if (null !== cx) {
          var Sx;
          const Ox = Co[ko(cx, Hr(xx.box, Hx))];
          return Ox && null !== (Sx = At(Ox)) && void 0 !== Sx ? Sx : null
        }
        if (rx) return II(xx.box, Hr(xx.box, Hx))
      }
      if ("missing" !== tx) return null;
      const Dx = hr(xx.kind, Jx);
      return null === Dx ? null : null !== (hx = At(Dx)) && void 0 !== hx ? hx : null
    }
    const AI = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function fI(xx, Hx, Ox) {
      const rx = Ox => {
        const rx = Hx(yO(xx.box, Ox));
        return null !== rx && function(xx, Hx) {
          return "reactor" !== xx.kind || Hx !== CO(xx.box) && "inside" !== xr(xx.box, Hx)
        }(xx, Ox) && "ok" !== Kr(xx.kind, xr(xx.box, Ox), rx)
      };
      if (Ox) {
        const hx = vO(xx.box, [Math.floor(Ox[0]), Math.floor(Ox[1]), Math.floor(Ox[2])]);
        if (hx >= 0 && (rx(hx) || (Kx = hx, "reactor" === xx.kind && "inside" === xr(xx.box, Kx) && "Air" === Hx(yO(xx.box, Kx))))) return hx
      }
      var Kx;
      const hx = ZO(xx.box);
      for (let cx = 0; cx < hx; cx++)
        if (rx(cx)) return cx;
      return -1
    }

    function TI(xx, Hx) {
      return Math.floor(Hx / (xx.w * xx.d))
    }

    function aI(xx, Hx, Ox) {
      return Ox >= 0 && TI(xx, Hx) > TI(xx, Ox)
    }

    function PI(xx, Hx) {
      return Hx >= 0 && xx.h >= 3 && TI(xx, Hx) === xx.h - 1
    }

    function zI(xx) {
      const Hx = MO(xx);
      return Hx === fO || "Collider" === Hx || "Laser" === Hx || Hx.startsWith("_Collider ")
    }

    function WI(xx, Hx, Ox, rx) {
      if (rx(xx)) return null;
      if (!AI.every((Hx => {
          let [rx, Kx, hx] = Hx;
          const cx = Ox([xx[0] + rx, xx[1] + Kx, xx[2] + hx]);
          return null !== cx && !pO("reactor", cx) && "reactor" !== QO(cx)
        }))) return null;
      const Kx = EO("reactor").min,
        hx = qO([xx[0], xx[1], xx[2]], function(xx, Hx) {
          const Ox = Hx[0] - (xx[0] + .5),
            rx = Hx[2] - (xx[2] + .5);
          return Math.abs(Ox) >= Math.abs(rx) ? Ox >= 0 ? 2 : 4 : rx >= 0 ? 1 : 3
        }(xx, Hx), Kx, Kx, Kx, LO("reactor", Kx)),
        cx = CO(hx);
      let Jx = !0;
      for (let tx = 0; tx < ZO(hx) && Jx; tx++) {
        if (tx === cx) continue;
        const xx = yO(hx, tx),
          Hx = Ox(xx);
        Jx = !rx(xx) && (null === Hx || !zI(Hx))
      }
      return {
        box: hx,
        fits: Jx
      }
    }
    const YI = Nt,
      FI = "baf2Goal",
      uI = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      dI = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      GI = .4;

    function bI(xx, Hx) {
      let [Ox, rx, Kx] = xx;
      const hx = Ft([Ox - .02, rx - .02, Kx - .02], [Ox + 1.02, rx + 1.02, Kx + 1.02], .07);
      return Hx && (hx.push([
        [Ox + .5, rx + 1 + .7, Kx + .5],
        [.08, 1.4, .08]
      ]), hx.push([
        [Ox + .5, rx + 1 + 1.4 + .2, Kx + .5],
        [GI, GI, GI]
      ])), hx
    }

    function MI(xx, Hx) {
      let [Ox, rx, Kx] = Hx;
      return xx.isBlockInLoadedChunk(Ox, rx, Kx) ? xx.blockIdToBlockName(xx.getBlockId(Ox, rx, Kx)) : null
    }
    let QI = null;
    const mI = new Set;
    let sI = null;

    function nI(xx) {
      QI = xx;
      for (const Hx of mI) Hx(xx)
    }
    class lI {
      constructor(xx) {
        var Hx;
        this.plans = xx, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (Hx = xx => {
          var Hx, Ox;
          this.setGoal(null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.goal) && void 0 !== Hx ? Hx : null, null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.startsBattery) && void 0 !== Ox && Ox)
        }, sI ??= [MK.j.subscribe("setDirectionArrow", (xx => {
          let {
            id: Hx,
            position: Ox,
            text: rx
          } = xx;
          Hx === FI && nI({
            goal: [Math.floor(Ox[0]), Math.floor(Ox[1]), Math.floor(Ox[2])],
            startsBattery: JSON.stringify(null !== rx && void 0 !== rx ? rx : null).includes("arrowStartBattery")
          })
        })), MK.j.subscribe("clearDirectionArrow", (xx => {
          let {
            id: Hx
          } = xx;
          null !== Hx && Hx !== FI || nI(null)
        }))], mI.add(Hx), Hx(QI), () => {
          mI.delete(Hx)
        })
      }
      onAfterRender(xx, Hx) {
        const Ox = performance.now();
        if (this.cues.length > 0) {
          const Hx = .55 + .45 * Math.sin(Ox / 1100 * Math.PI * 2);
          for (const Ox of this.cues) xx.setGameMesh(Ox, {
            visibility: Hx
          })
        }
        if (Ox - this.lastCheckMs < 150) return;
        this.lastCheckMs = Ox;
        const rx = this.plans.all().filter((xx => {
            const [Ox, rx, Kx] = xx.box.ctrl;
            return (!xx.formed || null !== this.plans.layoutOf(xx.box.ctrl)) && (Ox - Hx[0]) ** 2 + (rx - Hx[1]) ** 2 + (Kx - Hx[2]) ** 2 <= 2304
          })),
          Kx = function(xx, Hx) {
            const Ox = DI.i.Ro,
              rx = new Map;
            for (const hx of Hx) {
              const Hx = yO(hx.box, 0),
                cx = yO(hx.box, ZO(hx.box) - 1),
                Jx = [Math.min(Hx[0], cx[0]), Math.min(Hx[1], cx[1]), Math.min(Hx[2], cx[2])].map((xx => Math.floor(xx / Ox))),
                tx = [Math.max(Hx[0], cx[0]), Math.max(Hx[1], cx[1]), Math.max(Hx[2], cx[2])].map((xx => Math.floor(xx / Ox)));
              for (let Ox = Jx[0]; Ox <= tx[0]; Ox++)
                for (let Hx = Jx[1]; Hx <= tx[1]; Hx++)
                  for (let hx = Jx[2]; hx <= tx[2]; hx++) {
                    var Kx;
                    rx.set(`${Ox},${Hx},${hx}`, null !== (Kx = xx.getChunkVersion(Ox, Hx, hx)) && void 0 !== Kx ? Kx : -1)
                  }
            }
            return rx
          }(xx, rx);
        this.plans.getVersion() === this.storeVersion && (function(xx, Hx) {
          if (xx.size !== Hx.size) return !1;
          for (const [Ox, rx] of xx)
            if (Hx.get(Ox) !== rx) return !1;
          return !0
        }(Kx, this.chunkVersions) || Ox - this.lastRescanMs < 600) || (this.lastRescanMs = Ox, this.storeVersion = this.plans.getVersion(), this.chunkVersions = Kx, this.redraw(xx, rx))
      }
      dispose(xx) {
        this.unwatch(), QI = null, this.clearMeshes(xx), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(xx, Hx) {
        var Ox;
        (null === xx || void 0 === xx ? void 0 : xx.join()) === (null === (Ox = this.goal) || void 0 === Ox ? void 0 : Ox.join()) && Hx === this.startsBattery || (this.goal = xx, this.startsBattery = Hx, this.storeVersion = -1)
      }
      redraw(xx, Hx) {
        const Ox = Hx => MI(xx, Hx),
          rx = new Map,
          Kx = [],
          hx = this.plans.guideOn();
        for (const Sx of Hx) {
          const xx = hx && jI(Sx, this.plans.showsStarter(Sx.box.ctrl), (xx => Ox(yO(Sx.box, xx)))),
            Hx = "reactor" === Sx.kind ? this.plans.layoutOf(Sx.box.ctrl) : null,
            cx = hx && !Sx.formed ? fI(Sx, Ox, this.goal) : -1;
          cx >= 0 && Kx.push([yO(Sx.box, cx), PI(Sx.box, cx)]);
          const Jx = ZO(Sx.box);
          for (let Kx = 0; Kx < Jx; Kx++) {
            const Jx = yO(Sx.box, Kx),
              tx = Ox(Jx),
              Dx = null === tx ? null : NI(Sx, Kx, tx, xx, hx, Hx);
            if (null !== Dx) {
              const xx = "wrong" !== Dx && aI(Sx.box, Kx, cx),
                Hx = xx ? `${Dx}Dim` : Dx;
              let Ox = rx.get(Hx);
              Ox || (Ox = {
                draw: {
                  ghost: Dx,
                  dim: xx
                },
                list: []
              }, rx.set(Hx, Ox)), Ox.list.push(Jx)
            }
          }
        }
        if (hx && this.startsBattery && this.goal) {
          const [xx, Hx, Kx] = this.goal, hx = [];
          for (const [rx, cx, Jx] of uI) {
            const tx = [xx + rx, Hx + cx, Kx + Jx];
            "Air" === Ox(tx) && hx.push(tx)
          }
          if (hx.length > 0) {
            var cx;
            const xx = null !== (cx = rx.get("cell")) && void 0 !== cx ? cx : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            xx.list.push(...hx), rx.set("cell", xx)
          }
        }
        const Jx = [...rx.keys()].sort(),
          tx = [...Jx.map((xx => `${xx}:${rx.get(xx).list.join(";")}`)), `cue:${Kx.join(";")}`].join("|");
        if (tx !== this.shownKey) {
          this.shownKey = tx, this.clearMeshes(xx);
          for (const Hx of Jx) {
            const {
              draw: Ox,
              list: Kx
            } = rx.get(Hx);
            this.meshes.push(this.build(xx, Ox, Kx))
          }
          for (const [Hx, Ox] of Kx) this.cues.push(XI(xx, bI(Hx, Ox), dI))
        }
      }
      build(xx, Hx, Ox) {
        let {
          ghost: rx,
          dim: Kx
        } = Hx;
        const {
          size: hx,
          colour: cx,
          alpha: Jx
        } = YI[rx], tx = Ox[0], Sx = [], Dx = [];
        for (const [ox, ix, Xx] of Ox) iI(Sx, Dx, [ox - tx[0] + .5, ix - tx[1] + .5, Xx - tx[2] + .5], [hx, hx, hx]);
        return xx.createGameMesh({
          positions: Sx,
          indices: Dx
        }, {
          rgb: cx,
          alpha: Jx * (Kx ? .3 : 1)
        }, tx)
      }
      clearMeshes(xx) {
        for (const Hx of [...this.meshes, ...this.cues]) xx.disposeGameMesh(Hx);
        this.meshes = [], this.cues = []
      }
    }
    const eI = [.56, .83, 1],
      pI = [1, .3, .25];
    class EI {
      constructor(xx) {
        this.plans = xx, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(xx, Hx, Ox) {
        var rx;
        const Kx = performance.now();
        if (Kx - this.lastCheckMs < 150) return;
        this.lastCheckMs = Kx;
        const hx = Hx => MI(xx, Hx),
          cx = null === (rx = xx.Vrx(Hx)) || void 0 === rx ? void 0 : rx.name,
          Jx = cx && "Reactor Frame" === MO(cx) ? xx.getTargetedBlock() : null,
          tx = Jx ? [Jx.GN[0], Jx.GN[1], Jx.GN[2]] : null,
          Sx = null !== tx && "Air" === hx(tx) && tx.every(((xx, Hx) => Math.abs(xx + .5 - Ox[Hx]) <= 8)) ? WI(tx, Ox, hx, (xx => this.inPlan(xx))) : null,
          Dx = Sx ? `${Sx.box.ctrl.join()}|${Sx.box.rot}|${Sx.fits}` : "";
        Dx !== this.shownKey && this.show(xx, Dx, Sx)
      }
      dispose(xx) {
        this.clear(xx), this.shownKey = ""
      }
      inPlan(xx) {
        return this.plans.all().some((Hx => vO(Hx.box, xx) >= 0))
      }
      show(xx, Hx, Ox) {
        if (this.clear(xx), this.shownKey = Hx, !Ox) return;
        const {
          box: rx,
          fits: Kx
        } = Ox, hx = Kx ? eI : pI, {
          lo: cx,
          hi: Jx
        } = Yt(rx);
        this.meshes.push(XI(xx, Ft(cx, Jx, .05), {
          rgb: hx,
          alpha: 1
        }));
        const tx = [],
          Sx = yO(rx, 0)[1];
        for (let Dx = 0; Dx < rx.w * rx.d; Dx++) {
          const [xx, , Hx] = yO(rx, Dx);
          tx.push([
            [xx + .5, Sx + .02 + .01, Hx + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push(XI(xx, tx, {
          rgb: hx,
          alpha: .25
        }))
      }
      clear(xx) {
        for (const Hx of this.meshes) xx.disposeGameMesh(Hx);
        this.meshes = []
      }
    }
    const RI = "buildAFactory2Game:";

    function UI(xx, Hx, Ox) {
      const rx = xx => {
          const [Ox, rx, Kx] = xx.box.ctrl;
          return Ox === Hx[0] && rx === Hx[1] && Kx === Hx[2]
        },
        Kx = xx.find((xx => rx(xx) || vO(xx.box, Hx) >= 0));
      if (!Kx) return null;
      const hx = function(xx, Hx, Ox) {
        const {
          w: rx,
          h: Kx,
          d: hx
        } = xx.box, cx = "reactor" === xx.kind ? `${RI}rxTitle` : `${RI}batTitle`;
        if (xx.formed) return {
          key: `${RI}lookPlanFormed`,
          kindKey: cx,
          w: rx,
          h: Kx,
          d: hx,
          count: 0
        };
        let Jx = 0,
          tx = 0;
        for (let Dx = 0; Dx < ZO(xx.box); Dx++) {
          const Hx = Ox(yO(xx.box, Dx)),
            rx = null === Hx ? "ok" : Kr(xx.kind, xr(xx.box, Dx), Hx);
          Jx += "missing" === rx ? 1 : 0, tx += "wrong" === rx || "blocked" === rx ? 1 : 0
        }
        const Sx = function(xx, Hx, Ox) {
          if (Hx < 0 || null === Ox) return;
          const rx = xr(xx.box, Hx),
            Kx = Kr(xx.kind, rx, Ox);
          return "blocked" === Kx ? `${RI}lookWhy_blocked` : "wrong" === Kx ? "ctrl" === rx ? `${RI}lookWhy_ctrl` : `${RI}lookWhy_reactor_${rx}` : void 0
        }(xx, vO(xx.box, Hx), Ox([Hx[0], Hx[1], Hx[2]]));
        if (Jx > 0) return {
          key: `${RI}lookPlanToBuild`,
          kindKey: cx,
          w: rx,
          h: Kx,
          d: hx,
          count: Jx,
          why: Sx
        };
        if (tx > 0) return {
          key: `${RI}lookPlanTakeOut`,
          kindKey: cx,
          w: rx,
          h: Kx,
          d: hx,
          count: tx,
          why: Sx
        };
        return {
          key: "reactor" === xx.kind ? `${RI}lookPlanNoRods` : `${RI}lookPlanDone`,
          kindKey: cx,
          w: rx,
          h: Kx,
          d: hx,
          count: 0
        }
      }(Kx, Hx, Ox);
      return "reactor" === Kx.kind && rx(Kx) ? {
        ...hx,
        ctrl: !0
      } : hx
    }

    function qI(xx, Hx) {
      return xx === Hx || null !== xx && null !== Hx && xx.key === Hx.key && xx.kindKey === Hx.kindKey && xx.w === Hx.w && xx.h === Hx.h && xx.d === Hx.d && xx.count === Hx.count && xx.why === Hx.why && xx.ctrl === Hx.ctrl
    }

    function LI() {
      return performance.now()
    }
    class VI {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LI;
        this.ticket = xx, this.sent = Hx, this.backstopMs = Ox, this.now = rx, this.queuedAt = void 0, this.queuedAt = rx()
      }
      answered() {
        const xx = this.now(),
          Hx = this.sent.leftAt(this.ticket);
        return null !== Hx && xx - Hx > 4e3 || xx - this.queuedAt > this.backstopMs
      }
      age() {
        return this.now() - this.queuedAt
      }
    }
    class wI {
      constructor() {
        this.echoes = []
      }
      add(xx) {
        this.echoes = this.echoes.filter((xx => !xx.answered())), this.echoes.push(xx)
      }
      answered() {
        var xx, Hx;
        return null === (xx = null === (Hx = this.echoes.at(-1)) || void 0 === Hx ? void 0 : Hx.answered()) || void 0 === xx || xx
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((xx => xx.answered()))
      }
      age() {
        var xx, Hx;
        return null !== (xx = null === (Hx = this.echoes.at(-1)) || void 0 === Hx ? void 0 : Hx.age()) && void 0 !== xx ? xx : null
      }
      clear() {
        this.echoes = []
      }
    }
    class BI {
      constructor(xx) {
        this.send = xx, this.value = null, this.sent = null, this.echoes = new wI, this.down = !1, this.timer = null
      }
      shown(xx) {
        return null === this.value ? xx : this.down || this.value !== this.sent ? this.value : xx === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), xx) : this.value
      }
      pendingFor(xx) {
        return null !== this.value && this.value === this.sent && xx !== this.value ? this.echoes.age() : null
      }
      assume(xx, Hx) {
        this.disarm(), this.down = !1, this.value = xx, this.sent = xx, this.echoes.clear(), this.echoes.add(Hx)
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
    class ZI {
      constructor() {
        this.pending = new Map
      }
      set(xx, Hx, Ox) {
        var rx;
        const Kx = null !== (rx = this.pending.get(xx)) && void 0 !== rx ? rx : {
          on: Hx,
          echoes: new wI
        };
        Kx.on = Hx, Kx.echoes.add(Ox), this.pending.set(xx, Kx)
      }
      shown(xx) {
        let Hx = xx;
        for (const [Ox, {
            on: rx,
            echoes: Kx
          }] of this.pending) 0 !== (xx & Ox) === rx && Kx.agreeCounts() || Kx.answered() ? this.pending.delete(Ox) : Hx = rx ? Hx | Ox : Hx & ~Ox;
        return Hx
      }
      pendingMask() {
        let xx = 0;
        for (const Hx of this.pending.keys()) xx |= Hx;
        return xx
      }
      pendingFor(xx) {
        let Hx = null;
        for (const [rx, {
            on: Kx,
            echoes: hx
          }] of this.pending) {
          if (void 0 !== xx && 0 !== (xx & rx) === Kx) continue;
          const cx = hx.age();
          var Ox;
          if (null !== cx) Hx = Math.max(null !== (Ox = Hx) && void 0 !== Ox ? Ox : 0, cx)
        }
        return Hx
      }
      clear() {
        this.pending.clear()
      }
    }
    class gI {
      constructor() {
        this.dims = null, this.echoes = new wI, this.unmet = null
      }
      shown(xx) {
        var Hx;
        return this.dims && (CI(this.dims, xx) && this.echoes.agreeCounts() || this.echoes.answered()) && (CI(this.dims, xx) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Hx = this.dims) && void 0 !== Hx ? Hx : xx
      }
      takeUnmet() {
        const xx = this.unmet;
        return this.unmet = null, xx
      }
      set(xx, Hx) {
        this.dims = xx, this.echoes.add(Hx)
      }
      pendingFor(xx) {
        return null === this.dims || xx && CI(this.dims, xx) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function CI(xx, Hx) {
      return xx[0] === Hx[0] && xx[1] === Hx[1] && xx[2] === Hx[2]
    }
    class kI {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LI;
        this.now = xx, this.taps = new Map
      }
      tap(xx, Hx, Ox) {
        return !this.busy(xx) && (this.taps.set(xx, {
          at: this.now(),
          done: Hx
        }), Ox(), !0)
      }
      settle(xx) {
        for (const [Hx, Ox] of [...this.taps]) Ox.done(xx) && this.taps.delete(Hx)
      }
      busy(xx) {
        const Hx = this.taps.get(xx);
        return !!Hx && (!(this.now() - Hx.at >= 3e3) || (this.taps.delete(xx), !1))
      }
      busyIds() {
        const xx = new Set;
        for (const Hx of [...this.taps.keys()]) this.busy(Hx) && xx.add(Hx);
        return xx
      }
      clear() {
        this.taps.clear()
      }
    }

    function yI(xx) {
      return {
        send: Hx => xx.track(Hx),
        sendUrgent: (Hx, Ox) => xx.track(Hx, {
          urgent: !0,
          supersedes: Ox
        }),
        leftAt: Hx => xx.leftAt(Hx),
        holdReserve: () => xx.holdUrgentReserve(),
        answerMs: Fc
      }
    }

    function vI() {
      return performance.now()
    }

    function xj(xx) {
      const Hx = xx.baf2RxNeed.map((xx => {
        let [Hx, Ox] = xx;
        return [Hx, Ox]
      }));
      return JSON.stringify([xx.baf2RxFormed, Hx, xx.baf2RxBad, xx.baf2RxCells])
    }

    function Hj(xx, Hx) {
      const Ox = 0 !== (Hx & iH),
        rx = 0 !== (xx.baf2RxFlags & iH);
      return !Ox || rx || "running" !== xx.baf2RxState && "idle" !== xx.baf2RxState ? !Ox && rx && "scram" === xx.baf2RxState && xx.baf2RxFuel > 0 ? "idle" : xx.baf2RxState : "scram"
    }

    function Oj(xx) {
      return JSON.stringify([xx.baf2BatFormed, xx.baf2BatNeed, xx.baf2BatBad])
    }

    function rj(xx) {
      return xx.join(",")
    }
    class Kj {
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
    class hj {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(xx, Hx) {
        this.lastAt = xx, this.lastUntil = xx + Hx
      }
      answered(xx) {
        return this.lastAt >= xx || xx < this.lastUntil
      }
    }
    class cj {
      constructor(xx, Hx) {
        this.link = xx, this.now = Hx, this.hold = new gI, this.picked = null, this.notTaken = null
      }
      shown(xx) {
        const Hx = this.hold.shown(xx);
        if (this.hold.takeUnmet() && this.picked) {
          var Ox;
          const {
            plans: Hx,
            ctrl: rx,
            at: Kx
          } = this.picked;
          this.picked = null, Hx.unpredict(rx), null === (Ox = this.notTaken) || void 0 === Ox || Ox.call(this, xx, Kx)
        }
        return Hx
      }
      pendingFor(xx) {
        return this.hold.pendingFor(xx)
      }
      EX(xx, Hx, Ox) {
        xx.predictSize(Hx, Ox), this.picked = {
          plans: xx,
          ctrl: Hx,
          at: this.now()
        };
        const rx = this.link.send(oH(Hx, "plan", ...Ox));
        this.hold.set(Ox, new VI(rx, this.link, this.link.answerMs, this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Jj {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vI;
        this.plans = xx, this.readInterior = Hx, this.link = Ox, this.now = rx, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new ZI, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Kj, this.redraw = null, this.releaseReserve = null, this.size = new cj(Ox, rx), this.oneShots = new kI(rx), this.throttle = new BI((xx => this.echo(this.link.send(this.command("throttle", xx)))))
      }
      set(xx) {
        !xx.baf2RxOpen && this.raw && rj(this.raw.baf2RxAt) === rj(xx.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(xx), this.ao(xx)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(xx) {
        this.size.notTaken = xx
      }
      resize(xx) {
        this.raw && (this.size.EX(this.plans, this.raw.baf2RxAt, xx), this.ao(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const xx = this.raw.baf2RxAt;
        this.plans.setStarter(xx, !this.plans.showsStarter(xx)), this.ao(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.ao(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.ao(this.raw)
      }
      send(xx) {
        if (this.raw) {
          for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
          this.link.send(this.command(xx, ...Ox))
        }
      }
      tap(xx, Hx) {
        this.raw && this.oneShots.tap(xx, function(xx, Hx) {
          if ("start" === xx) return xx => 0 === (xx.baf2RxFlags & iH);
          if ("odConfirm" === xx) return xx => 0 !== (xx.baf2RxFlags & XH);
          const Ox = xj(Hx);
          return xx => xj(xx) !== Ox
        }(xx, this.raw), Hx) && ("start" === xx && (this.startedAt = this.now()), this.ao(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(iH, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(xx, Hx) {
        if (!this.raw) return;
        const Ox = xx === iH ? this.command(Hx ? "scram" : "start") : this.command("od", Hx ? 1 : 0),
          rx = Hx && xx === iH,
          Kx = `${DH} ${this.raw.baf2RxAt.join(" ")} `,
          hx = this.echo(rx ? this.link.sendUrgent(Ox, (xx => {
            const Hx = xx.startsWith(Kx) ? xx.slice(Kx.length).split(" ")[0] : null;
            return "throttle" === Hx || "start" === Hx
          })) : this.link.send(Ox));
        this.flags.set(xx, Hx, hx), rx && this.throttle.assume(0, hx), this.ao(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(xx) {
        this.throttle.drag(xx), this.raw && this.ao(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.ao(this.raw)
      }
      subscribe(xx) {
        return this.listeners.subscribe(xx)
      }
      opened() {
        this.releaseReserve ??= this.link.holdReserve()
      }
      closed() {
        var xx;
        this.throttle.release(), null === (xx = this.releaseReserve) || void 0 === xx || xx.call(this), this.releaseReserve = null
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      command(xx) {
        for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
        return oH(this.raw.baf2RxAt, xx, ...Ox)
      }
      echo(xx) {
        return new VI(xx, this.link, this.link.answerMs, this.now)
      }
      ao(xx) {
        var Hx;
        this.raw = xx;
        const Ox = this.flags.shown(xx.baf2RxFlags),
          rx = {
            ...xx,
            baf2RxFlags: Ox,
            baf2RxTarget: this.throttle.shown(xx.baf2RxTarget),
            baf2RxState: Hj(xx, Ox)
          },
          Kx = this.size.shown(rx.baf2RxDims),
          hx = this.throttle.pendingFor(),
          cx = [this.throttle.pendingFor(xx.baf2RxTarget), this.flags.pendingFor(xx.baf2RxFlags), this.size.pendingFor(xx.baf2RxDims)].filter((xx => null !== xx)),
          Jx = cx.length > 0 ? Math.max(...cx) : null,
          tx = this.oneShots.busyIds(),
          Sx = rx.baf2RxAt;
        let Dx, ox, ix = null,
          Xx = [Math.max(0, Kx[0] - 2), Math.max(0, Kx[1] - 2), Math.max(0, Kx[2] - 2)];
        if (rx.baf2RxFormed) {
          const [xx, Hx, Ox] = rx.baf2RxDims;
          Xx = [Math.max(0, xx - 2), Math.max(0, Hx - 2), Math.max(0, Ox - 2)], Dx = Array.from(rx.baf2RxCells, Number), ox = `${Xx.join(",")}:${rx.baf2RxCells}`
        } else {
          var Ix;
          const xx = null === (Ix = this.plans.planAt(Sx)) || void 0 === Ix ? void 0 : Ix.box,
            Hx = xx ? VO(xx, "reactor", ...Kx) : qO(Sx, 1, ...Kx, LO("reactor", Kx[0])),
            Ox = this.readInterior(Hx);
          ix = wJ(Xx, Ox), Dx = Ox, ox = `${Xx.join(",")}:${Ox.join("")}`
        }(null === (Hx = this.looksOf) || void 0 === Hx ? void 0 : Hx.key) !== ox && (this.looksOf = {
          key: ox,
          looks: yJ(Xx, Dx)
        }), this.view = {
          status: rx,
          dims: Kx,
          plan: ix,
          inner: Xx,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(Sx),
          odConfirmed: this.odConfirmed || 0 !== (rx.baf2RxFlags & TH),
          guide: this.plans.guideOn(),
          throttlePending: null !== hx,
          pendingFlags: this.flags.pendingMask(),
          waiting: null !== Jx && Jx >= 5e3,
          busy: tx,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (null !== Jx || tx.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.ao(this.raw)
        }), 250))
      }
    }
    class tj {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vI;
        this.plans = xx, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Kj, this.redraw = null, this.size = new cj(Hx, Ox), this.oneShots = new kI(Ox)
      }
      set(xx) {
        !xx.baf2BatOpen && this.view && rj(this.view.status.baf2BatAt) === rj(xx.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(xx), this.ao(xx)
      }
      tap(xx, Hx) {
        if (!this.view) return;
        const Ox = Oj(this.view.status);
        this.oneShots.tap(xx, (xx => Oj(xx) !== Ox), Hx) && this.ao(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(xx) {
        this.size.notTaken = xx
      }
      resize(xx) {
        this.view && (this.size.EX(this.plans, this.view.status.baf2BatAt, xx), this.ao(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.ao(this.view.status)
      }
      subscribe(xx) {
        return this.listeners.subscribe(xx)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      ao(xx) {
        const Hx = this.size.shown(xx.baf2BatDims),
          Ox = this.oneShots.busyIds();
        this.view = {
          status: xx,
          dims: Hx,
          ji: it(Hx, xx.baf2BatDims) ? xx.baf2BatCapacity : Ht(...Hx),
          guide: this.plans.guideOn(),
          busy: Ox
        }, this.listeners.notify(), Ox.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.ao(this.view.status)
        }), 250))
      }
    }
    const Sj = "buildAFactory2Game:";

    function Dj() {
      var xx;
      const Hx = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!Hx) return null;
      const Ox = Hx.querySelector(".ExitButton");
      return function(xx, Hx) {
        const Ox = Hx ? Hx.left - 8 : xx.right;
        return {
          left: xx.left,
          top: xx.top,
          width: Math.max(0, Ox - xx.left),
          height: xx.height
        }
      }(Hx.getBoundingClientRect(), null !== (xx = null === Ox || void 0 === Ox ? void 0 : Ox.getBoundingClientRect()) && void 0 !== xx ? xx : null)
    }
    const oj = (0, rx.memo)((function(xx) {
      let {
        store: Hx
      } = xx;
      const {
        t: Ox
      } = (0, YK.D)(), [Kx, hx] = (0, rx.useState)((() => Hx.get())), [cx, Jx] = (0, rx.useState)((() => performance.now()));
      (0, rx.useEffect)((() => (hx(Hx.get()), Hx.subscribe((() => {
        hx(Hx.get()), Jx(performance.now())
      })))), [Hx]);
      const {
        alarm: tx,
        boomAt: Sx
      } = Kx, Dx = null !== tx && null !== tx.secs, [ox, ix] = (0, rx.useState)(null);
      (0, rx.useEffect)((() => {
        if (!Dx) return;
        ix(Dj());
        const xx = setInterval((() => {
          Jx(performance.now()), ix(Dj())
        }), 250);
        return () => {
          clearInterval(xx)
        }
      }), [Dx]);
      const [Xx, Ix] = (0, rx.useState)(!1);
      return (0, rx.useEffect)((() => {
        if (Sx === -1 / 0) return;
        Ix(!0);
        const xx = setTimeout((() => {
          Ix(!1)
        }), 1300);
        return () => {
          clearTimeout(xx)
        }
      }), [Sx]), (0, Ah.jsxs)(Ah.Fragment, {
        children: [null !== tx && (0, Ah.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: Ox(tx.hot ? `${Sj}rxAlarmSiren` : `${Sj}rxAlarmDamaged`, {
            amount: String(tx.damage)
          })
        }), null !== tx && null !== tx.secs && (0, Ah.jsx)("div", {
          className: ox ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== ox && void 0 !== ox ? ox : void 0,
          "aria-live": "assertive",
          children: Ox(`${Sj}rxAlarmCountdown`, {
            amount: String((jx = tx.secs, Nx = cx - tx.receivedAt, Math.max(1, Math.ceil(jx - Nx / 1e3))))
          })
        }), Xx && (0, Ah.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var jx, Nx
    }));
    class ij {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      xA(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Ox = xx.baf2RxAlarmAt.join(",");
        let rx = this.snapshot.boomAt;
        if (xx.baf2RxAlarmBoom) this.byReactor.delete(Ox), rx = Hx;
        else if (xx.baf2RxAlarmDamage <= 0) this.byReactor.delete(Ox);
        else {
          var Kx;
          this.byReactor.set(Ox, {
            damage: xx.baf2RxAlarmDamage,
            secs: null !== (Kx = xx.baf2RxAlarmSecs) && void 0 !== Kx ? Kx : null,
            hot: !0 === xx.baf2RxAlarmHot,
            receivedAt: Hx
          })
        }
        this.ao(rx)
      }
      retain(xx) {
        let Hx = !1;
        for (const Ox of [...this.byReactor.keys()]) xx.has(Ox) || (this.byReactor.delete(Ox), Hx = !0);
        Hx && this.ao(this.snapshot.boomAt)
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
      ao(xx) {
        let Hx = null;
        for (const Ox of this.byReactor.values())(!Hx || Ox.damage > Hx.damage) && (Hx = Ox);
        this.snapshot = {
          alarm: Hx,
          boomAt: xx
        };
        for (const Ox of this.listeners) Ox()
      }
    }
    const Xj = {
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

    function Ij(xx) {
      return [xx[0], xx[1], xx[2]]
    }

    function jj(xx) {
      return `${xx[0]},${xx[1]},${xx[2]}`
    }
    class Nj {
      constructor(xx) {
        if (this.plans = xx, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var xx;
            return {
              active: this.glows.flatMap((xx => {
                let {
                  record: Hx
                } = xx;
                return Hx ? [Hx] : []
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
      check(xx, Hx, Ox) {
        const rx = new Set(Hx.map((xx => jj(xx.box.ctrl))));
        for (const cx of function(xx, Hx) {
            const Ox = [],
              rx = new Map(xx);
            xx.clear();
            for (const Kx of Hx) {
              const Hx = JI(Kx.box.ctrl),
                hx = Kx.formed ? Kx.level : 0;
              xx.set(Hx, hx), hx > 0 && 0 === rx.get(Hx) && Ox.push(Kx)
            }
            return Ox
          }(this.levels, this.plans.all())) rx.has(jj(cx.box.ctrl)) && this.show(xx, cx, "on", Ox);
        const Kx = this.plans.lastFormed();
        if (null === Kx || Kx.receivedAt <= this.flashedAt) return null;
        this.flashedAt = Kx.receivedAt;
        const hx = function(xx, Hx) {
          var Ox;
          const rx = JI(xx);
          return null !== (Ox = Hx.find((xx => JI(xx.box.ctrl) === rx))) && void 0 !== Ox ? Ox : null
        }(Kx.ctrl, Hx);
        return hx && this.show(xx, hx, "formed", Ox), hx
      }
      fade(xx, Hx) {
        0 !== this.glows.length && (this.glows = this.glows.filter((Ox => {
          let {
            mesh: rx,
            glow: Kx,
            startMs: hx,
            record: cx
          } = Ox;
          const Jx = (Hx - hx) / Xj[Kx].ms;
          return Jx >= 1 ? (xx.disposeGameMesh(rx), cx && (cx.endMs = Hx), !1) : (xx.setGameMesh(rx, {
            visibility: "formed" === Kx ? 1 - Jx : Math.sin(Math.PI * Jx)
          }), !0)
        })))
      }
      dispose(xx) {
        for (const {
            mesh: Ox
          }
          of this.glows) xx.disposeGameMesh(Ox);
        this.glows = [], this.levels.clear();
        const Hx = "undefined" !== typeof window ? window : null;
        (null === Hx || void 0 === Hx ? void 0 : Hx.baf2Glows) === this.devAccessor && delete Hx.baf2Glows
      }
      show(xx, Hx, Ox, rx) {
        const {
          lo: Kx,
          hi: hx
        } = Yt(Hx.box);
        let cx = null;
        this.devLog && (cx = {
          glow: Ox,
          ctrl: Ij(Hx.box.ctrl),
          lo: Ij(Kx),
          hi: Ij(hx),
          startMs: rx,
          endMs: null
        }, this.devLog.push(cx), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(xx, Ox, Ft(Kx, hx, Xj[Ox].thick)),
          glow: Ox,
          startMs: rx,
          record: cx
        })
      }
      build(xx, Hx, Ox) {
        const rx = XI(xx, Ox, {
          rgb: Xj[Hx].colour,
          alpha: 1
        });
        return xx.setGameMesh(rx, {
          visibility: 0
        }), rx
      }
    }
    const Aj = 1 / .6,
      fj = {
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
        blendMode: uJ.c.Standard,
        soft: !0
      },
      Tj = {
        ...fj,
        size: [.25, .4],
        count: 2
      };

    function aj(xx) {
      return {
        colours: [xx, xx],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: uJ.c.Add,
        soft: !1
      }
    }
    const Pj = aj([150, 225, 255]),
      zj = aj([185, 145, 255]),
      Wj = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function Yj(xx) {
      const Hx = sH[xx];
      return null === Hx.fuelSlot || KO(Hx) ? Wj.includes(xx) ? zj : Pj : fj
    }
    const Fj = {
        kind: "smokePuff"
      },
      uj = [.2, .025, .2];

    function dj(xx, Hx) {
      const [
        [Ox, rx, Kx],
        [hx, cx, Jx]
      ] = xx.colours;
      return {
        texture: xx.soft ? Fj : "square_particle",
        ji: Hx,
        minLifeTime: xx.life[0] / Aj,
        maxLifeTime: xx.life[1] / Aj,
        minEmitPower: xx.power[0] * Aj,
        maxEmitPower: xx.power[1] * Aj,
        minSize: xx.size[0],
        maxSize: xx.size[1],
        emitRate: 0,
        gravity: [0, xx.lift * Aj * Aj, 0],
        dir1: [-xx.spread, 1, -xx.spread],
        dir2: [xx.spread, 1, xx.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Ox, rx, Kx, xx.alpha],
          maxColor: [hx, cx, Jx, xx.alpha]
        }, {
          timeFraction: 1,
          minColor: [Ox, rx, Kx, 0],
          maxColor: [hx, cx, Jx, 0]
        }],
        blendMode: xx.blendMode
      }
    }
    class Gj {
      constructor(xx) {
        this.fixed = xx, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(xx, Hx, Ox) {
        var rx;
        if (Ox === this.lastFrame) return !1;
        this.lastFrame = Ox;
        const Kx = this.at;
        Kx[0] = Hx[0] + .5, Kx[1] = Hx[1] + 1.025, Kx[2] = Hx[2] + .5;
        const hx = null !== (rx = this.fixed) && void 0 !== rx ? rx : Jx() ? Tj : fj;
        let cx = this.particles.get(hx);
        return cx || (cx = xx.createParticles(function(xx) {
          return dj(xx, Math.ceil(12 * xx.count * xx.life[1]) + xx.count)
        }(hx), {
          pos: Kx,
          half: uj
        }), this.particles.set(hx, cx)), cx.moveTo(Kx), cx.emit(hx.count), !0
      }
      dispose() {
        for (const xx of this.particles.values()) xx.stop();
        this.particles.clear()
      }
    }
    class bj {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(xx) {
        this.indexed = !0;
        for (const Hx of dH) {
          const Ox = Yj(Hx);
          for (let rx = 1; rx <= 4; rx++) {
            const Kx = xx.blockNameToBlockId(`${Hx}|meta|rot${rx}|Running`, !0);
            if (null === Kx) continue;
            let hx = this.pufferIndexByStyle.get(Ox);
            void 0 === hx && (hx = this.pufferList.push(new Gj(Ox === fj ? null : Ox)) - 1, this.pufferIndexByStyle.set(Ox, hx)), this.pufferIndexById[Kx] = hx + 1
          }
        }
      }
      onAfterRender(xx, Hx) {
        this.indexed || this.index(xx);
        const Ox = performance.now(),
          rx = 0 === this.lastMs ? 0 : Math.min(Ox - this.lastMs, 250) / 1e3;
        this.lastMs = Ox, this.frame++, xx.particlesEnabled() ? (this.scan(xx, Hx), this.puff(xx, rx)) : this.sources = []
      }
      dispose() {
        for (const xx of this.pufferList) xx.dispose();
        this.sources = [], this.found = []
      }
      scan(xx, Hx) {
        0 === this.scanRow && (this.origin = [Math.floor(Hx[0]) - 12, Math.floor(Hx[1]) - 6, Math.floor(Hx[2]) - 12]);
        const Ox = Math.min(this.scanRow + 16, 325),
          [rx, Kx, hx] = this.origin,
          cx = this.hits;
        cx.length = 0;
        for (let Jx = this.scanRow; Jx < Ox; Jx++) {
          const Hx = rx + Jx % 25,
            Ox = Kx + Math.floor(Jx / 25);
          xx.scanBlocks(Hx, Ox, hx, Hx + 1, Ox + 1, hx + 25, this.pufferIndexById, cx)
        }
        for (let Jx = 0; Jx < cx.length; Jx += 4) {
          const xx = cx[Jx + 3];
          this.found.push({
            pos: [cx[Jx], cx[Jx + 1], cx[Jx + 2]],
            uJ: xx,
            puffer: this.pufferList[this.pufferIndexById[xx] - 1]
          })
        }
        this.scanRow = Ox, 325 === Ox && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(xx, Hx) {
        const Ox = this.sources.length;
        if (0 !== Ox) {
          this.budget = Math.min(this.budget + Math.min(Ox / 1.2, 12) * Hx, 2);
          for (let Hx = 0; Hx < Ox && this.budget >= 1; Hx++) {
            const Hx = this.sources[this.cursor % Ox];
            this.cursor = (this.cursor + 1) % Ox, xx.getBlockId(Hx.pos[0], Hx.pos[1], Hx.pos[2]) === Hx.uJ && (Hx.puffer.puff(xx, Hx.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const Mj = {
        ...aj([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      Qj = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function mj(xx) {
      return 0 === xx.spots.length ? 0 : Math.min(1 * xx.level, 4)
    }

    function sj(xx) {
      return 0 === xx.glass.length ? 0 : Math.min(.75 * xx.level, 3)
    }

    function nj(xx) {
      return `${xx.ctrl.join(",")}:${xx.rot}:${xx.cu},${xx.cv}:${xx.w},${xx.h},${xx.d}`
    }

    function lj(xx, Hx) {
      const Ox = Hx.w - 2,
        rx = Hx.h - 2,
        Kx = Hx.d - 2,
        hx = [];
      for (let cx = 0; cx < Ox * rx * Kx; cx++) {
        const Jx = cx % Ox,
          tx = Math.floor(cx / Ox) % Kx,
          Sx = Math.floor(cx / (Ox * Kx));
        if (Jx > 0 && Jx < Ox - 1 && tx > 0 && tx < Kx - 1 && Sx > 0 && Sx < rx - 1) continue;
        const Dx = yO(Hx, Or(Hx, cx)),
          ox = MI(xx, Dx);
        if (null !== ox && "Fuel Rod" === MO(ox))
          for (const Hx of Qj) {
            const Ox = [Dx[0] + Hx[0], Dx[1] + Hx[1], Dx[2] + Hx[2]];
            pj(xx, Ox) && hx.push(Ej(Ox, Hx))
          }
      }
      return hx
    }

    function ej(xx, Hx) {
      const {
        lo: Ox,
        hi: rx
      } = Yt(Hx), Kx = [];
      for (let hx = Ox[0]; hx < rx[0]; hx++)
        for (let Hx = Ox[1]; Hx < rx[1]; Hx++) {
          const cx = hx === Ox[0] || hx === rx[0] - 1 || Hx === Ox[1] || Hx === rx[1] - 1 ? 1 : Math.max(1, rx[2] - 1 - Ox[2]);
          for (let Jx = Ox[2]; Jx < rx[2]; Jx += cx) {
            const cx = [hx, Hx, Jx];
            if (!pj(xx, cx)) continue;
            const tx = hx === Ox[0] ? Qj[1] : hx === rx[0] - 1 ? Qj[0] : Jx === Ox[2] ? Qj[5] : Jx === rx[2] - 1 ? Qj[4] : Hx === Ox[1] ? Qj[3] : Qj[2];
            Kx.push(Ej(cx, tx))
          }
        }
      return Kx
    }

    function pj(xx, Hx) {
      const Ox = MI(xx, Hx);
      return null !== Ox && "Reactor Glass" === MO(Ox)
    }

    function Ej(xx, Hx) {
      return [
        [xx[0] + .5 + .55 * Hx[0], xx[1] + .5 + .55 * Hx[1], xx[2] + .5 + .55 * Hx[2]],
        [0 === Hx[0] ? .4 : .02, 0 === Hx[1] ? .4 : .02, 0 === Hx[2] ? .4 : .02]
      ]
    }
    class Rj {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(xx, Hx, Ox, rx) {
        const Kx = [],
          hx = new Set;
        for (const Sx of Hx) {
          var cx, Jx, tx;
          const {
            box: Hx
          } = Sx;
          if ("reactor" !== Sx.kind || Sx.level <= 0 || (Hx.ctrl[0] - Ox[0]) ** 2 + (Hx.ctrl[1] - Ox[1]) ** 2 + (Hx.ctrl[2] - Ox[2]) ** 2 > 576) continue;
          const Dx = nj(Hx);
          hx.add(Dx);
          let ox = this.spots.get(Dx);
          if ((!ox || rx - ox.at > 3e3) && (ox = {
              at: rx,
              spots: lj(xx, Hx),
              glass: ej(xx, Hx)
            }, this.spots.set(Dx, ox)), 0 === ox.spots.length && 0 === ox.glass.length) continue;
          const ix = this.sparking.find((xx => xx.key === Dx));
          Kx.push({
            key: Dx,
            level: Sx.level,
            spots: ox.spots,
            glass: ox.glass,
            budget: null !== (cx = null === ix || void 0 === ix ? void 0 : ix.budget) && void 0 !== cx ? cx : 0,
            cursor: null !== (Jx = null === ix || void 0 === ix ? void 0 : ix.cursor) && void 0 !== Jx ? Jx : 0,
            glassBudget: null !== (tx = null === ix || void 0 === ix ? void 0 : ix.glassBudget) && void 0 !== tx ? tx : 0
          })
        }
        for (const Sx of this.spots.keys()) hx.has(Sx) || this.spots.delete(Sx);
        this.sparking = Kx
      }
      emit(xx, Hx, Ox) {
        var rx;
        if (0 === this.sparking.length || !xx.particlesEnabled() || Ox === this.lastFrame) return;
        this.lastFrame = Ox;
        let Kx = 0,
          hx = 0;
        for (const Ix of this.sparking) Kx += mj(Ix), hx += sj(Ix);
        const cx = Kx > 8 ? 8 / Kx : 1,
          Jx = hx > 6 ? 6 / hx : 1;
        let tx, Sx = null,
          Dx = null;
        for (const Ix of this.sparking) Ix.budget = Math.min(Ix.budget + mj(Ix) * cx * Hx, 2), Ix.budget >= 1 && (!Sx || Ix.budget > Sx.budget) && (Sx = Ix), Ix.glassBudget = Math.min(Ix.glassBudget + sj(Ix) * Jx * Hx, 2), Ix.glassBudget >= 1 && (!Dx || Ix.glassBudget > Dx.glassBudget) && (Dx = Ix);
        if (Sx) Sx.budget--, tx = Sx.spots[Sx.cursor++ % Sx.spots.length];
        else {
          if (!Dx) return;
          Dx.glassBudget--, tx = Dx.glass[Math.floor(Math.random() * Dx.glass.length)]
        }
        const [ox, ix] = tx, Xx = null !== (rx = this.emitter) && void 0 !== rx ? rx : this.create(xx, ox, ix);
        Xx.moveTo(ox, ix), Xx.emit(Mj.count)
      }
      dispose() {
        var xx;
        null === (xx = this.emitter) || void 0 === xx || xx.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(xx, Hx, Ox) {
        const rx = Math.ceil(14 * Mj.count * Mj.life[1]) + Mj.count;
        return this.emitter = xx.createParticles(dj(Mj, rx), {
          pos: Hx,
          half: Ox
        }), this.emitter
      }
    }
    const Uj = [2, 3.2],
      qj = 1 / 3,
      Lj = 1 / .6,
      Vj = {
        texture: Fj,
        ji: Math.ceil(18 * Uj[1]) + 4,
        minLifeTime: Uj[0] / Lj,
        maxLifeTime: Uj[1] / Lj,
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
        blendMode: uJ.c.Standard
      };
    class wj {
      constructor(xx) {
        this.plans = xx, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new Rj, this.frame = 0, this.outline = new Nj(xx)
      }
      onAfterRender(xx, Hx, Ox) {
        const rx = performance.now(),
          Kx = 0 === this.lastMs ? 0 : Math.min(rx - this.lastMs, 250) / 1e3;
        if (this.lastMs = rx, this.outline.fade(xx, rx), this.puff(xx, Kx, Ox), this.sparks.emit(xx, Kx, this.frame++), rx - this.lastCheckMs < 150) return;
        this.lastCheckMs = rx;
        const hx = this.plans.all().filter((xx => xx.formed && Bj(xx.box.ctrl, Ox) <= 4096));
        this.plumes = hx.filter((xx => "reactor" === xx.kind && xx.level > 0)).map((xx => ({
          box: xx.box,
          level: xx.level
        }))), this.updateHums(xx, Hx, hx, Ox), this.sparks.update(xx, hx, Ox, rx), this.chimeFormed(xx, Hx, hx, rx)
      }
      dispose(xx) {
        var Hx;
        this.outline.dispose(xx), null === (Hx = this.steam) || void 0 === Hx || Hx.dispose(), this.steam = null, this.sparks.dispose();
        for (const Ox of this.hums.values()) Ox.stop();
        this.hums.clear()
      }
      chimeFormed(xx, Hx, Ox, rx) {
        const Kx = this.outline.check(xx, Ox, rx);
        Kx && xx.playSound(Hx, "exp_levelup", .6, 1, {
          wx: [Kx.box.ctrl[0] + .5, Kx.box.ctrl[1], Kx.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(xx, Hx, Ox) {
        const rx = this.plumes;
        if (0 === rx.length || !xx.particlesEnabled()) return void(this.plumeBudget = 0);
        const Kx = rx.reduce(((xx, Hx) => xx + 3 * Hx.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + Kx * Hx, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let hx = this.plumeCursor % (Kx / 3);
        this.plumeCursor++;
        let cx = rx[0];
        for (const ox of rx) {
          if (hx < ox.level) {
            cx = ox;
            break
          }
          hx -= ox.level
        }
        const {
          lo: Jx,
          hi: tx
        } = Yt(cx.box);
        if (function(xx, Hx, Ox) {
            const rx = Math.max(xx[0] - Ox[0], 0, Ox[0] - Hx[0]),
              Kx = Math.max(xx[2] - Ox[2], 0, Ox[2] - Hx[2]);
            return Math.hypot(rx, Ox[1] - Hx[1], Kx)
          }(Jx, tx, Ox) < 6 && Math.random() > qj) return;
        const Sx = [(Jx[0] + tx[0]) / 2, tx[1] + .05, (Jx[2] + tx[2]) / 2],
          Dx = [(tx[0] - Jx[0]) / 2 - .5, .05, (tx[2] - Jx[2]) / 2 - .5];
        this.steam ??= xx.createParticles(Vj, {
          pos: Sx,
          half: Dx
        }), this.steam.moveTo(Sx, Dx), this.steam.emit(1)
      }
      updateHums(xx, Hx, Ox, rx) {
        const Kx = new Map;
        for (const cx of Ox) "reactor" === cx.kind && cx.level > 0 && Bj(cx.box.ctrl, rx) <= 576 && Kx.set(`${hx=cx.box.ctrl,`${hx[0]},${hx[1]},${hx[2]}`}:${cx.level}`, cx);
        var hx;
        for (const [cx, Jx] of this.hums) Kx.has(cx) || (Jx.stop(), this.hums.delete(cx));
        for (const [cx, Jx] of Kx) {
          if (this.hums.has(cx)) continue;
          const {
            lo: Ox,
            hi: rx
          } = Yt(Jx.box), Kx = [(Ox[0] + rx[0]) / 2, Ox[1], (Ox[2] + rx[2]) / 2], hx = xx.playSound(Hx, "rocketEngineLoop", .08 + .06 * Jx.level, .55, {
            wx: Kx,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          hx && this.hums.set(cx, hx)
        }
      }
    }

    function Bj(xx, Hx) {
      return (xx[0] - Hx[0]) ** 2 + (xx[1] - Hx[1]) ** 2 + (xx[2] - Hx[2]) ** 2
    }
    class Zj {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      xA(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const rx = [xx.baf2BombAt[0], xx.baf2BombAt[1], xx.baf2BombAt[2]],
          Kx = xx.baf2BombR;
        if (xx.baf2BombBoom) {
          const xx = Math.hypot(Hx[0] - rx[0], Hx[1] - rx[1], Hx[2] - rx[2]);
          this.ao({
            fuse: null,
            blast: {
              at: rx,
              r: Kx,
              receivedAt: Ox,
              distance: xx,
              flash: xx <= 3 * Kx
            }
          })
        } else this.ao({
          ...this.snapshot,
          fuse: xx.baf2BombMs > 0 ? {
            at: rx,
            r: Kx,
            endsAt: Ox + xx.baf2BombMs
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
      ao(xx) {
        this.snapshot = xx;
        for (const Hx of this.listeners) Hx()
      }
    }
    const gj = (0, rx.memo)((function(xx) {
      var Hx;
      let {
        store: Ox
      } = xx;
      const {
        t: Kx
      } = (0, YK.D)(), [hx, cx] = (0, rx.useState)((() => Ox.get())), [Jx, tx] = (0, rx.useState)((() => performance.now()));
      (0, rx.useEffect)((() => (cx(Ox.get()), Ox.subscribe((() => {
        cx(Ox.get()), tx(performance.now())
      })))), [Ox]);
      const {
        fuse: Sx,
        blast: Dx
      } = hx;
      (0, rx.useEffect)((() => {
        if (!Sx) return;
        const xx = setInterval((() => {
          tx(performance.now())
        }), 250);
        return () => {
          clearInterval(xx)
        }
      }), [Sx]);
      const [ox, ix] = (0, rx.useState)(!1);
      (0, rx.useEffect)((() => {
        if (null === Dx || void 0 === Dx || !Dx.flash) return;
        ix(!0);
        const xx = setTimeout((() => {
          ix(!1)
        }), 2500);
        return () => {
          clearTimeout(xx)
        }
      }), [Dx]);
      const Xx = Sx ? function(xx, Hx) {
        return xx.endsAt <= Hx ? 0 : Math.ceil((xx.endsAt - Hx) / 1e3)
      }(Sx, Jx) : 0;
      return (0, Ah.jsxs)(Ah.Fragment, {
        children: [Xx > 0 && (0, Ah.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: Kx("buildAFactory2Game:bombCountdown", {
            amount: String(Xx),
            radius: String(null !== (Hx = null === Sx || void 0 === Sx ? void 0 : Sx.r) && void 0 !== Hx ? Hx : 0)
          })
        }), ox && (0, Ah.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function Cj(xx) {
      const Hx = Math.min(4, Math.max(1, xx / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * xx / 4)),
        capSpread: Math.min(5 * xx / 8, 24 * Hx),
        capThick: 6 * Hx,
        stemHalfWidth: 3 * Hx,
        puffScale: Hx
      }
    }
    class kj {
      constructor() {
        this.UJ = !1
      }
      hold(xx) {
        xx.getCameraFar() < 1e3 && (xx.setCameraFar(1e3), this.UJ = !0)
      }
      release(xx) {
        this.UJ && (this.UJ = !1, xx.setCameraFar(null))
      }
    }
    const yj = 1 / .6,
      vj = [.2, .1, .2],
      xN = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      HN = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: uJ.c.Standard,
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
      ON = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: uJ.c.Standard,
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
      rN = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: uJ.c.Standard,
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
      KN = {
        texture: Fj,
        ji: Math.ceil(120) + 4,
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
        blendMode: uJ.c.Add
      };
    class hN {
      constructor(xx) {
        this.store = xx, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new kj, this.timers = []
      }
      onAfterRender(xx, Hx) {
        const Ox = performance.now(),
          rx = 0 === this.lastMs ? 0 : Math.min(Ox - this.lastMs, 250) / 1e3;
        this.lastMs = Ox;
        const {
          fuse: Kx,
          blast: hx
        } = this.store.get();
        null !== hx && hx !== this.shownBlast && (this.shownBlast = hx, this.startBlast(xx, Hx, hx, Ox));
        const cx = xx.particlesEnabled();
        null !== Kx && Kx.endsAt > Ox && cx ? this.emitBeacon(xx, Kx, rx, Ox) : this.beaconBudget = 0, null !== this.cloud && (Ox - this.cloud.startMs > 33e3 ? this.disposeCloud(xx) : (this.far.hold(xx), cx && this.emitCloud(xx, rx, Ox)))
      }
      dispose(xx) {
        var Hx;
        null === (Hx = this.beacon) || void 0 === Hx || Hx.dispose(), this.beacon = null, this.disposeCloud(xx);
        for (const Ox of this.timers) clearTimeout(Ox);
        this.timers.length = 0
      }
      emitBeacon(xx, Hx, Ox, rx) {
        const Kx = Hx.endsAt - rx < 5e3 ? 350 : 1e3,
          hx = .5 + .5 * Math.sin(2 * Math.PI * rx / Kx);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * hx * Ox, 4), this.beaconBudget < 1) return;
        const cx = Math.floor(this.beaconBudget);
        this.beaconBudget -= cx;
        const [Jx, tx, Sx] = Hx.at, Dx = [Jx + .5, tx + 1.1, Sx + .5];
        this.beacon ??= xx.createParticles(KN, {
          pos: Dx,
          half: vj
        }), this.beacon.moveTo(Dx), this.beacon.emit(cx)
      }
      startBlast(xx, Hx, Ox, rx) {
        var Kx;
        null === (Kx = this.beacon) || void 0 === Kx || Kx.dispose(), this.beacon = null, this.disposeCloud(xx);
        const hx = (0, YJ.isMobile)() ? .5 : 1;
        this.streams = [HN, ON, rN].map((xx => {
          const Hx = Math.round(xx.count * hx);
          return {
            spec: xx,
            particles: null,
            rate: Hx / ((xx.toMs - xx.fromMs) / 1e3),
            budget: 0,
            left: Hx
          }
        })), this.cloud = {
          blast: Ox,
          startMs: rx
        };
        const cx = Math.max(.25, 1 - Ox.distance / (6 * Ox.r)),
          Jx = Ox.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [Ox, rx, Kx] of xN) JN(xx, Hx, Ox, cx * rx, Kx)
        }), Jx))
      }
      emitCloud(xx, Hx, Ox) {
        const {
          blast: rx,
          startMs: Kx
        } = this.cloud, hx = Ox - Kx, [cx, Jx, tx] = rx.at, Sx = Cj(rx.r);
        for (const Dx of this.streams) {
          const {
            spec: Ox
          } = Dx;
          if (Dx.left <= 0 || hx < Ox.fromMs) continue;
          Dx.budget += Dx.rate * Hx;
          const Kx = Math.min(Math.floor(Dx.budget), Dx.left);
          if (Kx < 1) continue;
          Dx.budget -= Kx, Dx.left -= Kx;
          const ox = Dx.particles ??= this.createStream(xx, Ox, rx);
          if (Ox === HN) {
            const xx = Sx.stemHalfWidth;
            ox.moveTo([cx, Jx + 1, tx], [xx, 1, xx])
          } else if (Ox === ON) {
            const xx = Sx.capSpread * Math.min(1, (hx - Ox.fromMs) / 3e3),
              Hx = Math.sqrt(Math.random()),
              rx = 2 * Math.random() * Math.PI,
              Kx = Math.cos(rx) * Hx,
              Dx = Math.sin(rx) * Hx,
              ix = cx + Kx * xx,
              Xx = tx + Dx * xx,
              Ix = Sx.capThick,
              jx = Jx + Sx.capHeight + Ix * (1 - Hx * Hx) * 2;
            ox.setDirections([.7 * Kx, .05, .7 * Dx], [Kx, .2, Dx]), ox.moveTo([ix, jx, Xx], [Ix, Ix, Ix])
          } else {
            this.ringAngle += 2.39996;
            const xx = Math.cos(this.ringAngle),
              Hx = Math.sin(this.ringAngle);
            ox.setDirections([xx, .05, Hx], [xx, .1, Hx]), ox.moveTo([cx + 2 * xx, Jx + .5, tx + 2 * Hx], [0, .5, 0])
          }
          ox.emit(Kx)
        }
      }
      createStream(xx, Hx, Ox) {
        const {
          r: rx
        } = Ox, Kx = Math.max(Hx.life[0], rx / 25), hx = Hx === rN ? [.9 * Kx, Kx] : Hx.life, cx = Cj(rx), Jx = Hx === rN ? 1 : cx.puffScale, tx = {
          texture: Fj,
          ji: Hx.count + 4,
          minLifeTime: hx[0] / yj,
          maxLifeTime: hx[1] / yj,
          minSize: Hx.size[0] * Jx,
          maxSize: Hx.size[1] * Jx,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, Hx.gravity * yj * yj, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: Hx.from[0],
            maxColor: Hx.from[1]
          }, {
            timeFraction: .6,
            minColor: cN(Hx.from[0], Hx.to[0]),
            maxColor: cN(Hx.from[1], Hx.to[1])
          }, {
            timeFraction: 1,
            minColor: Hx.to[0],
            maxColor: Hx.to[1]
          }],
          blendMode: Hx.blend
        };
        if (Hx === HN) {
          const xx = cx.capHeight / ((hx[0] + hx[1]) / 2);
          tx.minEmitPower = .9 * xx * yj, tx.maxEmitPower = 1.05 * xx * yj, tx.dir1 = [-.1, 1, -.1], tx.dir2 = [.1, 1, .1]
        } else Hx === ON ? (tx.minEmitPower = 1.2, tx.maxEmitPower = 2, tx.dir1 = [-1, .05, -1], tx.dir2 = [1, .2, 1]) : (tx.minEmitPower = 39.583333333333336, tx.maxEmitPower = 41.66666666666667, tx.dir1 = [1, 0, 0], tx.dir2 = [1, 0, 0]);
        return xx.createParticles(tx, {
          pos: Ox.at
        })
      }
      disposeCloud(xx) {
        for (const Ox of this.streams) {
          var Hx;
          null === (Hx = Ox.particles) || void 0 === Hx || Hx.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(xx)
      }
    }

    function cN(xx, Hx) {
      return [(xx[0] + Hx[0]) / 2, (xx[1] + Hx[1]) / 2, (xx[2] + Hx[2]) / 2, .75 * xx[3]]
    }

    function JN(xx, Hx, Ox, rx, Kx) {
      try {
        xx.playSound(Hx, Ox, rx, Kx)
      } catch (hx) {
        console.error(hx)
      }
    }
    const tN = {
        ji: 720,
        perS: 100
      },
      SN = {
        ji: 320,
        perS: 44
      };
    class DN {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(xx, Hx) {
        this.zone = {
          centre: [...xx.centre],
          r: xx.r,
          band: xx.band ? [xx.band[0], xx.band[1]] : void 0
        }, this.endsAt = Hx
      }
      stop() {
        this.zone = null
      }
      xA(xx, Hx) {
        const {
          baf2FalloutMs: Ox,
          baf2FalloutAt: rx,
          baf2FalloutR: Kx,
          baf2FalloutY: hx
        } = xx;
        Ox > 0 && rx && void 0 !== Kx ? this.start({
          centre: rx,
          r: Kx,
          band: hx
        }, Hx + Ox) : this.stop()
      }
      perS(xx, Hx, Ox) {
        const rx = this.zone;
        if (!rx) return 0;
        const Kx = this.endsAt - xx;
        return Kx <= 0 ? (this.zone = null, 0) : rx.band && (Hx[1] < rx.band[0] || Hx[1] > rx.band[1]) || Math.hypot(Hx[0] - rx.centre[0], Hx[2] - rx.centre[2]) > rx.r ? 0 : Ox.perS * Math.min(1, Kx / 5e3)
      }
    }
    const oN = [5, 7],
      iN = [24, 8, 24],
      XN = .5,
      IN = 1 / .6,
      jN = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class NN {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, YJ.isMobile)();
        this.state = new DN, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(xx) {
          return xx ? SN : tN
        }(xx)
      }
      startFallout(xx, Hx) {
        this.state.start(xx, Hx)
      }
      stopFallout() {
        this.state.stop()
      }
      xA(xx) {
        this.state.xA(xx, performance.now())
      }
      onAfterRender(xx, Hx) {
        var Ox;
        const rx = performance.now(),
          Kx = 0 === this.lastMs ? 0 : Math.min(rx - this.lastMs, 250) / 1e3;
        this.lastMs = rx;
        const hx = this.state.perS(rx, Hx, this.tier);
        if (hx <= 0 || !xx.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + hx * Kx, hx / 4);
        const cx = Math.floor(this.budget);
        if (cx < 1) return;
        this.budget -= cx;
        const Jx = this.at;
        Jx[0] = Hx[0], Jx[1] = Hx[1] + 12, Jx[2] = Hx[2];
        const tx = null !== (Ox = this.systems) && void 0 !== Ox ? Ox : this.create(xx, Jx),
          Sx = this.amounts;
        Sx[0] = 0, Sx[1] = 0;
        for (let Dx = 0; Dx < cx; Dx++) Sx[Math.random() < .3 ? 1 : 0]++;
        for (let Dx = 0; Dx < tx.length; Dx++) Sx[Dx] > 0 && (tx[Dx].moveTo(Jx, iN), tx[Dx].emit(Sx[Dx]))
      }
      dispose() {
        for (const Hx of null !== (xx = this.systems) && void 0 !== xx ? xx : []) {
          var xx;
          Hx.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(xx, Hx) {
        return this.systems = jN.map((Ox => {
          let {
            rgba: [rx, Kx, hx, cx],
            share: Jx
          } = Ox;
          const tx = {
            texture: "square_particle",
            ji: Math.ceil(this.tier.ji * Jx),
            minLifeTime: oN[0] / IN,
            maxLifeTime: oN[1] / IN,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [XN, -1, XN],
            colorGradients: [{
              timeFraction: 0,
              minColor: [rx, Kx, hx, 0]
            }, {
              timeFraction: .15,
              minColor: [rx, Kx, hx, cx]
            }, {
              timeFraction: .8,
              minColor: [rx, Kx, hx, cx]
            }, {
              timeFraction: 1,
              minColor: [rx, Kx, hx, 0]
            }],
            blendMode: uJ.c.Standard
          };
          return xx.createParticles(tx, {
            pos: Hx,
            half: iN
          })
        })), this.systems
      }
    }
    const AN = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function fN(xx) {
      const Hx = /\|rot(\d)/.exec(xx);
      return AN[Hx ? Number(Hx[1]) : 1]
    }
    var TN = Ox(724),
      aN = Ox(40805);
    const PN = new Set(TN.l);

    function zN(xx) {
      if (-2 !== xx.count) return null;
      const Hx = Lx(xx.item);
      return null !== Hx && PN.has(Hx) ? Hx : null
    }

    function WN(xx) {
      const {
        width: Hx,
        height: Ox
      } = (0, aN.e)(xx).hitBoxDimensions;
      return .55 / Math.max(Hx, Ox)
    }

    function YN(xx, Hx, Ox) {
      if (!Ox) return !1;
      const rx = xx[0] + .5 - Hx[0],
        Kx = xx[1] + .5 - Hx[1],
        hx = xx[2] + .5 - Hx[2];
      return rx * rx + Kx * Kx + hx * hx <= 576
    }

    function FN(xx, Hx) {
      return Math.atan2(xx[0], xx[2]) + Math.PI + Hx
    }

    function uN(xx, Hx) {
      const Ox = 2 * Math.PI;
      return (xx + Ox * Hx / 1e4) % Ox
    }
    class dN {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = xx, this.now = Hx, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = xx.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(xx, Hx) {
        if (0 === this.farms.size) return;
        const Ox = this.now(),
          rx = Number.isNaN(this.frameMs) ? 0 : Math.min(Ox - this.frameMs, 100);
        this.frameMs = Ox, Ox - this.checkedMs >= 1e3 && (this.checkedMs = Ox, this.check(xx, Hx));
        for (const Kx of this.farms.values()) Kx.shown && Kx.running && null !== Kx.model && rx > 0 && (Kx.spin = uN(Kx.spin, rx), Kx.model.setPose(Kx.feet, FN(Kx.front, Kx.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const xx of this.farms.values()) this.drop(xx);
        this.farms.clear()
      }
      sync() {
        const xx = new Set;
        for (const Hx of this.labels.list()) {
          const Ox = zN(Hx);
          if (null === Ox) continue;
          xx.add(Hx.key);
          const rx = this.farms.get(Hx.key);
          if ((null === rx || void 0 === rx ? void 0 : rx.mob) === Ox) continue;
          rx && this.drop(rx);
          const [Kx, hx, cx] = Hx.pos;
          this.farms.set(Hx.key, {
            pos: Hx.pos,
            feet: [Kx + .5, hx + 1, cx + .5],
            mob: Ox,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [Hx, Ox] of this.farms) xx.has(Hx) || (this.drop(Ox), this.farms.delete(Hx));
        this.checkedMs = -1 / 0
      }
      check(xx, Hx) {
        for (const Ox of this.farms.values()) {
          const [rx, Kx, hx] = Ox.pos, cx = MI(xx, Ox.pos);
          null !== cx && MO(cx) === nx && YN(Ox.pos, Hx, "Air" === MI(xx, [rx, Kx + 1, hx])) ? (Ox.running = cx.endsWith("|Running"), Ox.front = fN(cx), null === Ox.model && (Ox.model = xx.createMobModel(Ox.mob, WN(Ox.mob)), null === Ox.model) || (Ox.model.setPose(Ox.feet, FN(Ox.front, Ox.spin)), Ox.shown || (Ox.model.setVisible(!0), Ox.shown = !0))) : (Ox.shown && null !== Ox.model && Ox.model.setVisible(!1), Ox.shown = !1)
        }
      }
      drop(xx) {
        var Hx;
        null === (Hx = xx.model) || void 0 === Hx || Hx.dispose(), xx.model = null, xx.shown = !1
      }
    }
    class GN {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(xx) {
        var Hx;
        this.island = xx.baf2ColIsland, this.islandSite = (Hx = xx.baf2ColSite) && 8 === Hx.length ? {
          spawnXZ: [Hx[0], Hx[1]],
          coreXZ: [Hx[2], Hx[3]],
          minXZ: [Hx[4], Hx[5]],
          maxXZ: [Hx[6], Hx[7]]
        } : null, this.views = xx.baf2ColList.map((xx => ({
          entry: KK(xx)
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
        var Hx;
        return null === (Hx = this.views.find((Hx => {
          let {
            entry: Ox
          } = Hx;
          return Ox.focus[0] === xx[0] && Ox.focus[1] === xx[1] + 1 && Ox.focus[2] === xx[2]
        }))) || void 0 === Hx ? void 0 : Hx.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(xx, Hx) {
        return Qt(this.entries(), xx, Hx)
      }
      lookSource() {
        return {
          handles: xx => ir(xx) >= 0 || Xr(xx),
          line: (xx, Hx) => this.lookLine(xx, Hx),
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
    const bN = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((xx => xx / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((xx => [xx, xx + 1, xx + 2, xx, xx + 2, xx + 3]))
    };

    function MN(xx, Hx, Ox, rx, Kx, hx, cx) {
      let Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const tx = Math.cos(Jx),
        Sx = Math.sin(Jx),
        Dx = xx.positions.length / 3,
        {
          positions: ox,
          indices: ix
        } = bN;
      for (let Xx = 0; Xx < ox.length; Xx += 3) {
        const Jx = ox[Xx] * Kx,
          Dx = ox[Xx + 2] * cx;
        xx.positions.push(Hx + Jx * tx + Dx * Sx, Ox + ox[Xx + 1] * hx, rx - Jx * Sx + Dx * tx)
      }
      for (const Xx of ix) xx.indices.push(Dx + Xx)
    }

    function QN(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return Hx < 1 ? {
        rgb: xx,
        alpha: Hx
      } : {
        rgb: xx,
        alpha: 1,
        opaque: !0
      }
    }
    class mN {
      constructor(xx, Hx) {
        this.style = xx, this.perSource = Hx, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(xx) {
        this.sources = xx, 0 === xx.length && (this.budget = 0)
      }
      xi(xx, Hx, Ox) {
        const rx = this.sources.length;
        if (0 !== rx) {
          var Kx, hx;
          this.budget = Math.min(this.budget + (Kx = rx, hx = this.perSource, Math.min(Kx * hx, Bt) * Hx), 2);
          for (let Hx = 0; Hx < rx && this.budget >= 1; Hx++) {
            const Hx = this.sources[this.cursor % rx];
            this.cursor = (this.cursor + 1) % rx;
            if (!(Math.max(Math.abs(Hx.x - Ox[0]), Math.abs(Hx.y - Ox[1]), Math.abs(Hx.z - Ox[2])) > 32)) return this.puff(xx, Hx), void this.budget--
          }
        }
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.dispose(), this.particles = null, this.sources = []
      }
      puff(xx, Hx) {
        let {
          x: Ox,
          y: rx,
          z: Kx,
          h: hx,
          faces: cx
        } = Hx;
        const Jx = function(xx, Hx, Ox, rx, Kx) {
            const [hx, cx, Jx] = Kx[Math.floor(Math.random() * Kx.length)], tx = .04, Sx = (xx, Hx, Ox) => xx > 0 ? Hx + Ox + tx : xx < 0 ? Hx - tx : Hx + .1, Dx = (xx, Hx, Ox) => xx > 0 ? Hx + Ox + tx : xx < 0 ? Hx - tx : Hx + Ox - .1, ox = [Sx(hx, xx, 1), Sx(cx, Hx, rx), Sx(Jx, Ox, 1)], ix = [Dx(hx, xx, 1), Dx(cx, Hx, rx), Dx(Jx, Ox, 1)];
            return {
              pos: [(ox[0] + ix[0]) / 2, (ox[1] + ix[1]) / 2, (ox[2] + ix[2]) / 2],
              half: [(ix[0] - ox[0]) / 2, (ix[1] - ox[1]) / 2, (ix[2] - ox[2]) / 2],
              out: [hx, cx, Jx]
            }
          }(Ox, rx, Kx, hx, cx),
          {
            style: tx
          } = this,
          Sx = this.particles ??= xx.createParticles(dj(tx, Math.ceil(tx.count * Bt * tx.life[1]) + 4), Jx);
        Sx.moveTo(Jx.pos, Jx.half);
        const [Dx, ox, ix] = Jx.out, Xx = tx.spread;
        Sx.setDirections([Dx - Xx, .6 + ox, ix - Xx], [Dx + Xx, 1 + ox, ix + Xx]), Sx.emit(tx.count)
      }
    }
    const sN = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class nN {
      constructor() {
        this.green = new mN(gt.green, Vt), this.pink = new mN(gt.pink, wt), this.colliders = [], this.lastMs = 0
      }
      setSources(xx) {
        this.colliders = xx;
        const Hx = [],
          Ox = [];
        for (const rx of xx) {
          const [xx, Kx, hx] = rx.focus;
          Hx.push({
            x: xx,
            y: Kx - 1,
            z: hx,
            h: 2,
            faces: sN
          });
          for (let Hx = 0; Hx < 4; Hx++) {
            if (!rx.live[Hx]) continue;
            const [xx, Kx, hx] = Nr(rx.focus, Hx, cr.LASER_D), [cx, , Jx] = jr[Hx], tx = sN.filter((xx => xx[0] !== cx || xx[2] !== Jx || 0 !== xx[1]));
            Ox.push({
              x: xx,
              y: Kx,
              z: hx,
              h: 1,
              faces: tx
            })
          }
        }
        this.green.setSources(Hx), this.pink.setSources(Ox)
      }
      onAfterRender(xx) {
        const Hx = performance.now(),
          Ox = 0 === this.lastMs ? 0 : Math.min(Hx - this.lastMs, 250) / 1e3;
        if (this.lastMs = Hx, 0 === this.colliders.length || !xx.particlesEnabled()) return;
        const rx = xx.getCameraPosition();
        this.green.xi(xx, Ox, rx), this.pink.xi(xx, Ox, rx)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const lN = 1.04,
      eN = QN([1, 120 / 255, 220 / 255]),
      pN = QN([1, .25, .25], .35);
    class EN {
      constructor(xx) {
        this.store = xx, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new nN
      }
      onAfterRender(xx) {
        this.store.version() !== this.builtVersion && this.rebuild(xx);
        const Hx = performance.now();
        for (const Ox of this.beams) {
          const rx = 1 + .35 * Math.sin(Hx / 700 * Math.PI * 2 + Ox.phase);
          xx.setGameMesh(Ox.mesh, {
            scale: [Ox.alongX ? 1 : rx, rx, Ox.alongX ? rx : 1]
          })
        }
        this.glow.onAfterRender(xx)
      }
      dispose(xx) {
        this.clear(xx), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(xx) {
        this.clear(xx), this.builtVersion = this.store.version();
        const Hx = [];
        for (const {
            entry: Ox
          }
          of this.store.colliders()) Ox.on && Ox.live.some(Boolean) && (this.addBeams(xx, Ox), Hx.push(Ox)), Ox.blockers.length > 0 && this.addMarkers(xx, Ox);
        this.glow.setSources(Hx)
      }
      addBeams(xx, Hx) {
        const [Ox, rx, Kx] = Hx.focus, hx = Lt - .25, cx = (.25 + Lt) / 2;
        for (let Jx = 0; Jx < 4; Jx++) {
          if (!Hx.live[Jx]) continue;
          const [tx, , Sx] = jr[Jx], Dx = 0 !== tx, ox = {
            positions: [],
            indices: []
          };
          MN(ox, 0, 0, 0, Dx ? hx : .2, .2, Dx ? .2 : hx);
          const ix = [Ox + .5 + tx * cx, rx + .5, Kx + .5 + Sx * cx],
            Xx = xx.createGameMesh(ox, eN, ix);
          this.meshes.push(Xx), this.beams.push({
            mesh: Xx,
            alongX: Dx,
            phase: Jx * Math.PI / 2
          })
        }
      }
      addMarkers(xx, Hx) {
        const Ox = Hx.blockers[0],
          rx = {
            positions: [],
            indices: []
          };
        for (const [Kx, hx, cx] of Hx.blockers) MN(rx, Kx - Ox[0] + .5, hx - Ox[1] + .5, cx - Ox[2] + .5, lN, lN, lN);
        this.meshes.push(xx.createGameMesh(rx, pN, Ox))
      }
      clear(xx) {
        for (const Hx of this.meshes) xx.disposeGameMesh(Hx);
        this.meshes = [], this.beams = []
      }
    }
    const RN = [.56, .83, 1],
      UN = [1, .73, .08],
      qN = [1, .25, .25],
      LN = [.85, .85, .85],
      VN = [.3, .45, .6];

    function wN(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const cx = Kx / 2,
        Jx = Kx + hx;
      for (const tx of [-cx, cx])
        for (const Kx of [-cx, cx]) MN(xx, Hx, Ox + tx, rx + Kx, Jx, hx, hx), MN(xx, Hx + tx, Ox, rx + Kx, hx, Jx, hx), MN(xx, Hx + tx, Ox + Kx, rx, hx, hx, Jx)
    }

    function BN(xx) {
      return Hx => xx.isBlockInLoadedChunk(Hx[0], Hx[1], Hx[2]) && 0 === xx.getBlockId(Hx[0], Hx[1], Hx[2])
    }

    function ZN(xx) {
      return xx.map((xx => {
        let {
          free: Hx,
          blocked: Ox,
          gaps: rx,
          supports: Kx
        } = xx;
        return `${Hx.join(";")}|${Ox.join(";")}|${rx.join(";")}|${Kx.join(";")}`
      })).join("/")
    }

    function gN(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const hx = Hx[0],
        cx = {
          positions: [],
          indices: []
        };
      for (const [Jx, tx, Sx] of Hx) wN(cx, Jx - hx[0] + .5, tx - hx[1] + .5, Sx - hx[2] + .5, rx, Kx);
      return xx.createGameMesh(cx, Ox, hx)
    }
    class CN {
      constructor(xx) {
        this.store = xx, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(xx, Hx, Ox) {
        var rx;
        const Kx = null === (rx = xx.Vrx(Hx)) || void 0 === rx ? void 0 : rx.name;
        if (Kx !== tr && Kx !== Jr) return void("" !== this.shownKey && this.show(xx, "", []));
        const hx = performance.now();
        if (hx - this.lastCheckMs >= 200 && (this.lastCheckMs = hx, Kx === tr ? this.check(xx, Ox) : this.preview(xx, Ox)), this.pulses.length > 0) {
          const Hx = 1 + .12 * Math.sin(hx / 1e3 * 1.25 * Math.PI * 2),
            Ox = [Hx, Hx, Hx];
          for (const rx of this.pulses) xx.setGameMesh(rx, {
            scale: Ox
          })
        }
      }
      dispose(xx) {
        this.clear(xx), this.shownKey = ""
      }
      check(xx, Hx) {
        const Ox = BN(xx),
          rx = [];
        for (const {
            entry: hx
          }
          of this.store.colliders()) {
          hx.focus.every(((xx, Ox) => Math.abs(xx + .5 - Hx[Ox]) <= cr.GHOST_REACH)) && rx.push(qt(hx, Ox))
        }
        const Kx = ZN(rx);
        Kx !== this.shownKey && this.show(xx, Kx, rx)
      }
      preview(xx, Hx) {
        const Ox = xx.getTargetedBlock(),
          rx = Ox ? [Ox.GN[0], Ox.GN[1], Ox.GN[2]] : null,
          Kx = null !== rx && rx.every(((xx, Ox) => Math.abs(xx + .5 - Hx[Ox]) <= 8)),
          hx = this.store.site(),
          cx = Kx && hx ? function(xx, Hx, Ox) {
            const rx = Ir(xx);
            if (!rx.every(Hx)) return null;
            const Kx = Tr(xx, Ox);
            return {
              column: rx,
              spots: qt({
                focus: rx[1],
                lasers: [!1, !1, !1, !1],
                open: Kx,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, Hx),
              fits: Kx.filter(Boolean).length >= cr.MIN_SPOTS
            }
          }(rx, BN(xx), hx) : null,
          Jx = cx ? [cx.spots] : [],
          tx = cx ? `preview ${rx.join(",")}|${cx.fits}|${ZN(Jx)}` : "";
        var Sx, Dx;
        tx !== this.shownKey && this.show(xx, tx, Jx, null !== (Sx = null === cx || void 0 === cx ? void 0 : cx.column) && void 0 !== Sx ? Sx : [], null === (Dx = null === cx || void 0 === cx ? void 0 : cx.fits) || void 0 === Dx || Dx)
      }
      show(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          Kx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(xx), this.shownKey = Hx, rx.length > 0 && this.meshes.push(gN(xx, rx, QN(Kx ? LN : qN)));
        for (const {
            free: hx,
            blocked: cx,
            gaps: Jx,
            supports: tx
          }
          of Ox) {
          for (const [Hx, Ox, rx] of hx) {
            const Kx = {
              positions: [],
              indices: []
            };
            wN(Kx, 0, 0, 0);
            const hx = xx.createGameMesh(Kx, QN(RN), [Hx + .5, Ox + .5, rx + .5]);
            this.meshes.push(hx), this.pulses.push(hx)
          }
          cx.length > 0 && this.meshes.push(gN(xx, cx, QN(UN))), Jx.length > 0 && this.meshes.push(gN(xx, Jx, QN(qN), 1.06, .07)), tx.length > 0 && this.meshes.push(gN(xx, tx, QN(VN)))
        }
      }
      clear(xx) {
        for (const Hx of this.meshes) xx.disposeGameMesh(Hx);
        this.meshes = [], this.pulses = []
      }
    }
    class kN {
      constructor() {
        this.stored = new Map, this.UJ = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(xx) {
        if (!xx.baf2TermOpen) return !1;
        xx.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [Hx, Ox] of xx.baf2TermItems) Ox > 0 ? this.stored.set(Hx, Ox) : this.stored.delete(Hx);
        if (xx.baf2TermHeld && (this.UJ = new Map(xx.baf2TermHeld)), this.pending = this.pending.filter((Hx => Hx.seq > xx.baf2TermAcked)), this.silos = xx.baf2TermSilos, this.readOnly = xx.baf2TermReadOnly, this.pocket = !0 === xx.baf2TermPocket, xx.baf2TermReset) this.resort();
        else {
          const xx = new Set(this.order);
          for (const Hx of this.stored.keys()) xx.has(Hx) || this.order.push(Hx)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((xx, Hx) => this.amount(Hx) - this.amount(xx) || xx.localeCompare(Hx))), this.changed()
      }
      take(xx, Hx) {
        const Ox = JH(xx, this.amount(Hx));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Hx,
          amount: Ox,
          put: !1
        }), this.recents = [Hx, ...this.recents.filter((xx => xx !== Hx))].slice(0, 6), this.changed(), OH(this.seq, xx, Hx)
      }
      put(xx, Hx) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Hx,
          amount: JH(xx, this.heldAmount(Hx)),
          put: !0
        }), this.changed(), rH(this.seq, xx, Hx)
      }
      putAll() {
        this.seq++;
        for (const xx of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: xx,
          amount: this.heldAmount(xx),
          put: !0
        });
        return this.changed(), KH(this.seq)
      }
      amount(xx) {
        var Hx;
        let Ox = null !== (Hx = this.stored.get(xx)) && void 0 !== Hx ? Hx : 0;
        for (const rx of this.pending) rx.item === xx && (Ox += rx.put ? rx.amount : -rx.amount);
        return Math.max(0, Ox)
      }
      heldAmount(xx) {
        var Hx;
        let Ox = null !== (Hx = this.UJ.get(xx)) && void 0 !== Hx ? Hx : 0;
        for (const rx of this.pending) rx.put && rx.item === xx && (Ox -= rx.amount);
        return Math.max(0, Ox)
      }
      heldItems() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((Hx => Hx === xx || this.heldAmount(Hx) > 0))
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
    var yN = Ox(40757);
    const vN = {
      isBlock: xx => void 0 !== Mx.i[xx],
      harvestType: xx => {
        var Hx;
        return null === (Hx = Mx.i[xx]) || void 0 === Hx ? void 0 : Hx.harvestType
      },
      harvestLevel: xx => {
        var Hx;
        return null === (Hx = Mx.i[xx]) || void 0 === Hx ? void 0 : Hx.harvestLevel
      },
      dropsNothing: xx => {
        var Hx;
        return null === (null === (Hx = Mx.i[xx]) || void 0 === Hx ? void 0 : Hx.drops)
      },
      displayName: xx => {
        var Hx;
        return null === (Hx = Vc.n[xx]) || void 0 === Hx ? void 0 : Hx.displayName
      },
      description: xx => {
        var Hx;
        return null === (Hx = Vc.n[xx]) || void 0 === Hx ? void 0 : Hx.description
      },
      harvests: xx => {
        var Hx;
        return null === (Hx = Vc.n[xx]) || void 0 === Hx ? void 0 : Hx.harvests
      },
      level: xx => {
        var Hx;
        return null === (Hx = Vc.n[xx]) || void 0 === Hx ? void 0 : Hx.level
      }
    };

    function xA(xx, Hx, Ox) {
      return function(xx, Hx, Ox, rx) {
        var Kx, hx;
        const cx = Hx.split("|")[0],
          Jx = xx.isBlock(Hx) ? Hx : xx.isBlock(cx) ? cx : null;
        if (null === Jx || "rock" !== xx.harvestType(Jx) || xx.dropsNothing(Jx) && !lr.has(cx)) return null;
        const tx = Ox && "rock" === xx.harvests(Ox) ? null !== (Kx = xx.level(Ox)) && void 0 !== Kx ? Kx : 0 : null,
          Sx = null !== (hx = null !== rx && void 0 !== rx ? rx : xx.harvestLevel(Jx)) && void 0 !== hx ? hx : 0;
        return (null !== tx ? Sx <= tx : 0 === xx.harvestLevel(Jx)) ? null : ur(xx, Sx)
      }(vN, xx, Hx, Ox)
    }

    function HA(xx, Hx) {
      return function(xx, Hx, Ox) {
        if (Hx === Fr[0]) return [(0, sx.Td)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, sx.H.whiteUiText)];
        const rx = Ox.split("|")[0],
          Kx = xx.isBlock(rx) ? xx.displayName(rx) : void 0,
          hx = "string" === typeof Kx ? Kx : Kx && "translationKey" in Kx ? `$t(${Kx.translationKey})` : rx;
        return [(0, sx.Td)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: hx
          }
        }, sx.H.whiteUiText), (0, sx.Td)({
          translationKey: `item:${(0,sx.se)(Hx)}`
        }, sx.H.yellowUiText)]
      }(vN, xx, Hx)
    }
    const OA = "buildAFactory2Game:";
    const rA = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function KA(xx) {
      return xx.endsWith(" Ore")
    }
    const hA = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      cA = [],
      JA = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: hA,
        plan: null,
        atomic: cA
      },
      tA = "buildAFactory2Game:",
      SA = new Set(["Splitter", "Sorting Gate"]),
      DA = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class oA {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = xx, this.planAt = Hx, this.tierOf = Ox, this.uJ = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.UJ = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = JA, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(xx, Hx, Ox) {
        var rx, Kx, hx;
        let cx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Jx = null !== (rx = null === (Kx = xx.Vrx(Hx)) || void 0 === Kx ? void 0 : Kx.name) && void 0 !== rx ? rx : null,
          tx = xx.isPlayerCrouching(Hx),
          Sx = 0 === Ox ? null : this.resolve(xx, Ox),
          Dx = null !== Sx && null !== cx && SA.has(Sx.rootName) && function(xx, Hx) {
            return DA.some((Ox => {
              let [rx, Kx] = Ox;
              const hx = xx.getBlockId(Hx[0] + rx, Hx[1], Hx[2] + Kx);
              return 0 !== hx && "Express Belt" === xx.getMetaInfo(hx).rootName
            }))
          }(xx, cx),
          ox = this.updatePlan(0 === Ox ? null : cx),
          ix = this.tierOf(),
          Xx = null === cx ? null : (0, yN.i)(Ox),
          Ix = null !== Xx && null !== cx && (0, yN.k)(function(xx) {
            return (Hx, Ox, rx) => xx.getBlockId(Hx, Ox, rx)
          }(xx), cx[0], cx[1], cx[2], Xx),
          jx = this.readAfloat(xx, Ox, cx);
        if (Ox === this.uJ && Ix === this.missesMaker && jx === this.afloat && Jx === this.UJ && tx === this.crouching && Dx === this.express && ix === this.tier && !ox && (!this.targetsLive || !this.liveMoved(cx))) return;
        this.uJ = Ox, this.missesMaker = Ix, this.afloat = jx, this.UJ = Jx, this.crouching = tx, this.express = Dx;
        const Nx = Dx && Sx ? function(xx) {
          if (null === xx.info) return null;
          return xx.express ??= {
            ...xx.info,
            detail: `${tA}lookKeepsUpExpress`,
            detailItem: null
          }, xx.express
        }(Sx) : null !== Sx && Ix && null !== Xx ? this.besideMaker(Sx, Ox, Xx) : null !== Sx && jx ? this.hanging(Sx) : null !== (hx = null === Sx || void 0 === Sx ? void 0 : Sx.info) && void 0 !== hx ? hx : null;
        this.tier = ix;
        const Ax = Sx && Nx ? function(xx, Hx) {
          var Ox, rx;
          const Kx = Mx.i[xx];
          if (!xx.endsWith(" Ore") || "rock" !== (null === Kx || void 0 === Kx ? void 0 : Kx.harvestType) || 0 === Kx.harvestLevel) return null;
          const hx = null !== (Ox = Kx.harvestLevel) && void 0 !== Ox ? Ox : 0,
            cx = Hx ? Vc.n[Hx] : void 0;
          if ("rock" === (null === cx || void 0 === cx ? void 0 : cx.harvests) && (null !== (rx = cx.level) && void 0 !== rx ? rx : 0) >= hx) return null;
          const Jx = (tx = hx, ur(vN, tx));
          var tx;
          if (null === Jx) return null;
          const Sx = (0, yK.c)(Jx),
            Dx = /^[AEIOU]/.test(Jx) ? "An" : "";
          if ("rock" === (null === cx || void 0 === cx ? void 0 : cx.harvests) && Hx) return {
            key: `${tA}lookToolTooWeak${Dx}`,
            UJ: (0, yK.c)(Hx),
            needed: Sx
          };
          return {
            key: Jx === Fr[0] ? `${tA}lookNeedAnyPickaxe` : `${tA}lookNeedPickaxe${Dx}`,
            UJ: null,
            needed: Sx
          }
        }(Sx.rootName, Jx) : null;
        this.targetsLive = !0 === (null === Sx || void 0 === Sx ? void 0 : Sx.live) && null !== cx;
        let fx = null;
        this.targetsLive && Sx && cx && this.live && (this.livePos[0] = cx[0], this.livePos[1] = cx[1], this.livePos[2] = cx[2], this.liveVersion = this.live.version(), fx = this.live.line(Sx.rootName, cx));
        const Tx = null === Nx ? hA : function(xx, Hx, Ox) {
            const rx = function(xx, Hx, Ox) {
              const rx = mO(xx);
              if (null === rx) return null;
              const Kx = `${OA}lookPortMode_${rx}`,
                hx = Er(Hx);
              if (hx && Ox) return {
                mode: null,
                detail: Kx,
                next: `${OA}lookWrenchPickUp`,
                nextState: null
              };
              const cx = sO(xx),
                Jx = null === cx ? null : mO(cx);
              return null === Jx ? {
                mode: null,
                detail: Kx,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: Kx,
                next: hx ? `${OA}lookWrenchNext` : `${OA}lookPortWrench`,
                nextState: `${OA}lookPortState_${Jx}`
              }
            }(xx, Hx, Ox);
            if (null !== rx) return rx;
            const Kx = xK(xx, Hx, Ox);
            return null === Kx.mode && null === Kx.next ? hA : Kx
          }(xx.blockIdToBlockName(Ox), Jx, tx),
          ax = this.plan,
          Px = Sx && Nx ? this.rowsOf(Sx.rootName, ix) : cA,
          zx = this.snapshot;
        if (!(null === Nx ? !zx.visible : zx.visible && Nx === zx.info && (Wx = Ax, Yx = zx.tool, Wx === Yx || null !== Wx && null !== Yx && Wx.key === Yx.key && Wx.UJ === Yx.UJ && Wx.needed === Yx.needed) && function(xx, Hx) {
            return xx === Hx || null !== xx && null !== Hx && xx.key === Hx.key && JSON.stringify([xx.params, xx.keys]) === JSON.stringify([Hx.params, Hx.keys])
          }(fx, zx.live) && function(xx, Hx) {
            return xx.mode === Hx.mode && xx.detail === Hx.detail && xx.next === Hx.next && xx.nextState === Hx.nextState
          }(Tx, zx.wrench) && qI(ax, zx.plan) && Px === zx.atomic)) {
          var Wx, Yx;
          this.snapshot = null === Nx ? {
            ...zx,
            visible: !1
          } : {
            info: Nx,
            visible: !0,
            tool: Ax,
            live: fx,
            wrench: Tx,
            plan: ax,
            atomic: Px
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
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = JA, this.uJ = 0, this.UJ = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(xx, Hx, Ox) {
        if (null === Ox || 0 === Hx || !Jx() || !KA(this.resolve(xx, Hx).rootName)) return !1;
        const rx = `${Ox[0]},${Ox[1]},${Ox[2]},${Hx}`,
          Kx = performance.now();
        return rx === this.afloatKey && Kx - this.afloatAt < iA ? this.afloat : (this.afloatKey = rx, this.afloatAt = Kx, function(xx, Hx) {
          for (const [Ox, rx, Kx] of rA) {
            const hx = Hx(xx[0] + Ox, xx[1] + rx, xx[2] + Kx);
            if (void 0 === hx || null !== hx && !KA(hx)) return !1
          }
          return !0
        }(Ox, ((Hx, Ox, rx) => function(xx, Hx, Ox, rx) {
          if (!xx.isBlockInLoadedChunk(Hx, Ox, rx)) return;
          const Kx = xx.getBlockId(Hx, Ox, rx);
          return 0 === Kx ? null : xx.getMetaInfo(Kx).rootName
        }(xx, Hx, Ox, rx))))
      }
      liveMoved(xx) {
        var Hx;
        const {
          livePos: Ox
        } = this;
        return null === xx || xx[0] !== Ox[0] || xx[1] !== Ox[1] || xx[2] !== Ox[2] || (null === (Hx = this.live) || void 0 === Hx ? void 0 : Hx.version()) !== this.liveVersion
      }
      updatePlan(xx) {
        const Hx = null === xx ? "" : xx.join(","),
          Ox = performance.now();
        if (Hx === this.planPos && Ox - this.planMs < 250) return !1;
        this.planPos = Hx, this.planMs = Ox;
        const rx = null === xx ? null : this.planAt([xx[0], xx[1], xx[2]]),
          Kx = !qI(rx, this.plan);
        return this.plan = rx, Kx
      }
      besideMaker(xx, Hx, Ox) {
        let {
          info: rx
        } = xx;
        if (null === rx) return null;
        let Kx = this.besideMakerById.get(Hx);
        if (void 0 === Kx) {
          const xx = "cryo" === Ox ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          Kx = {
            ...rx,
            detail: `${tA}${xx}`,
            detailItem: null
          }, this.besideMakerById.set(Hx, Kx)
        }
        return Kx
      }
      hanging(xx) {
        let {
          info: Hx,
          rootName: Ox
        } = xx;
        if (null === Hx) return null;
        let rx = this.afloatByRoot.get(Ox);
        return void 0 === rx && (rx = {
          ...Hx,
          detail: `${tA}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(Ox, rx)), rx
      }
      rowsOf(xx, Hx) {
        if (null === Hx) return cA;
        const Ox = `${xx}|${Hx}`;
        let rx = this.rowsByKey.get(Ox);
        if (void 0 === rx) {
          const Kx = function(xx, Hx) {
            var Ox;
            if (!(xx in sH)) return [];
            const rx = null !== (Ox = nH[xx]) && void 0 !== Ox ? Ox : [],
              Kx = new Map;
            for (const cx of sh(xx, Hx))
              if ((rx.includes(cx) || mh(cx.output) && Mh(cx.output) > Cx(xx)) && Mh(cx.output) <= Hx) {
                var hx;
                const xx = null !== (hx = Kx.get(cx.output)) && void 0 !== hx ? hx : [];
                xx.push(cx.input), Kx.set(cx.output, xx)
              } return lh([...Kx], (xx => {
              let [Hx] = xx;
              return -Mh(Hx)
            })).map((xx => {
              let [Hx, Ox] = xx;
              return {
                output: Hx,
                inputs: Ox
              }
            }))
          }(xx, Hx);
          rx = Kx.length > 0 ? Kx : cA, this.rowsByKey.set(Ox, rx)
        }
        return rx
      }
      resolve(xx, Hx) {
        const {
          rootId: Ox,
          rootName: rx
        } = xx.getMetaInfo(Hx), Kx = (0, IO.h)(rx) ? Hx : Ox;
        let hx = this.byRootId.get(Kx);
        const cx = Jx();
        if (void 0 === hx || hx.nuclear !== cx) {
          var tx;
          const Ox = function(xx) {
            return sr(vN, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx)
          }(rx, xx.blockIdToBlockName(Hx));
          hx = {
            info: Ox,
            rootName: rx,
            live: null !== Ox && !0 === (null === (tx = this.live) || void 0 === tx ? void 0 : tx.handles(rx)),
            nuclear: cx
          }, this.byRootId.set(Kx, hx)
        }
        return hx
      }
    }
    const iA = 500;
    const XA = (0, rx.memo)((function(xx) {
      var Hx, Ox;
      let {
        store: Kx
      } = xx;
      const {
        t: hx
      } = (0, YK.D)(), [cx, Jx] = (0, rx.useState)((() => Kx.get()));
      (0, rx.useEffect)((() => (Jx(Kx.get()), Kx.subscribe((() => {
        Jx(Kx.get())
      })))), [Kx]);
      const {
        openInGameMenuName: tx,
        openEverythingMenuName: Sx,
        isTouchScreen: Dx
      } = (0, AK.k)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
        info: ox,
        tool: ix,
        live: Xx,
        wrench: Ix,
        atomic: jx
      } = cx, Nx = cx.visible && null === tx && null === Sx;
      if (null === ox) return null;
      const Ax = null !== Ix.detail ? hx(Ix.detail) : null !== (Hx = cx.plan) && void 0 !== Hx && Hx.ctrl ? hx("buildAFactory2Game:lookPlanCtrl") : null !== ox.detail ? hx(ox.detail, null === ox.detailItem ? void 0 : {
        item: hx(ox.detailItem)
      }) : null;
      return (0, Ah.jsxs)("div", {
        className: aK()("Baf2LookTarget", {
          Visible: Nx
        }),
        "aria-hidden": !Nx,
        children: [(0, Ah.jsx)("div", {
          className: "Baf2LookTargetName SmallTextBold",
          children: hx(ox.name)
        }), null !== cx.plan && (0, Ah.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: hx(cx.plan.key, {
            kind: hx(cx.plan.kindKey),
            w: String(cx.plan.w),
            h: String(cx.plan.h),
            d: String(cx.plan.d),
            count: String(cx.plan.count)
          })
        }), void 0 !== (null === (Ox = cx.plan) || void 0 === Ox ? void 0 : Ox.why) && (0, Ah.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: hx(cx.plan.why)
        }), null !== Ix.mode && (0, Ah.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: hx(Ix.mode)
        }), null !== ix ? (0, Ah.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: hx(ix.key, {
            item: hx(ix.needed),
            UJ: null === ix.UJ ? "" : hx(ix.UJ)
          })
        }) : null !== Xx ? (0, Ah.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: hx(Xx.key, Ct(hx, Xx))
        }) : null !== Ax && (0, Ah.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Ax
        }), jx.length > 0 && (0, Ah.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: hx("buildAFactory2Game:lookAtomicRecipes", {
            list: jx.map((xx => {
              let {
                output: Hx,
                inputs: Ox
              } = xx;
              const rx = Ox.length > 1 ? ` ${hx("buildAFactory2Game:recipeMore",{count:String(Ox.length-1)})}` : "";
              return `${hx((0,yK.c)(Ox[0]))}${rx} \u2192 ${hx((0,yK.c)(Hx))}`
            })).join(", ")
          })
        }), null !== Ix.next && (0, Ah.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: hx(Ix.next, {
            state: null === Ix.nextState ? "" : hx(Ix.nextState),
            use: hx(Dx ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
          })
        })]
      })
    }));
    var IA = Ox(40871);
    const jA = [],
      NA = [
        [0, -1, 0]
      ];

    function AA(xx) {
      const Hx = [xx];
      for (let Ox = 1; Ox <= 4; Ox++) Ox > 1 && Hx.push(`${xx}|meta|rot${Ox}`), Hx.push(`${xx}|meta|rot${Ox}|Running`);
      return Hx
    }

    function fA(xx, Hx) {
      return [Math.floor(xx[0] / Hx), Math.floor(xx[1] / Hx), Math.floor(xx[2] / Hx)]
    }

    function TA(xx, Hx, Ox) {
      return `${xx},${Hx},${Ox}`
    }

    function aA(xx) {
      const Hx = xx.split("|")[0];
      if (!SO(Hx)) return jA;
      const Ox = sH[Hx];
      if (HO(Ox)) return NA;
      const rx = fN(xx);
      return OO(Ox) ? [
        [-rx[0], -rx[1], -rx[2]]
      ] : PK(Ox) ? function(xx, Hx) {
        const Ox = xx[0] - 2 * Hx[0],
          rx = xx[2] - 2 * Hx[2],
          Kx = [];
        for (let hx = -1; hx <= 1; hx++)
          for (let Hx = -1; Hx <= 1; Hx++) Kx.push([Ox + hx, xx[1], rx + Hx]);
        return Kx
      }([0, 0, 0], rx) : jA
    }
    const PA = [.5, .5, .5],
      zA = [.2, .8, .3],
      WA = [.45, 1, .5];
    class YA {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(xx) {
        this.indexed = !0;
        for (const Hx of dH)
          for (const Ox of AA(Hx)) {
            const Hx = xx.blockNameToBlockId(Ox, !0),
              rx = aA(Ox);
            null !== Hx && rx.length > 0 && (this.offsetsList.push(rx), this.offsetsIndexById[Hx] = this.offsetsList.length)
          }
      }
      onAfterRender(xx, Hx) {
        this.indexed || this.index(xx);
        const Ox = performance.now();
        if (Ox - this.lastCheckMs < 100) return;
        this.lastCheckMs = Ox, this.checks++;
        const rx = DI.i.Ro,
          [Kx, hx, cx] = fA(Hx, rx);
        let Jx = !1;
        const tx = [];
        let Sx = 0;
        for (let Dx = Kx - 2; Dx <= Kx + 2; Dx++)
          for (let Hx = hx - 1; Hx <= hx + 1; Hx++)
            for (let Kx = cx - 2; Kx <= cx + 2; Kx++) {
              const hx = Sx++,
                cx = TA(Dx, Hx, Kx),
                ox = xx.getChunkVersion(Dx, Hx, Kx);
              let ix = this.chunks.get(cx);
              null !== ox ? (ix || (ix = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(cx, ix)), ix.seenAt = this.checks, ix.checkedVersion !== ox && (ix.checkedVersion = ox, Jx = !0), ix.scannedVersion !== ox && Ox - ix.scannedAt >= 500 && tx.push({
                slot: hx,
                entry: ix,
                origin: [Dx * rx, Hx * rx, Kx * rx]
              })) : (Jx ||= void 0 !== ix, this.chunks.delete(cx))
            }
        this.scanDue(xx, tx) && (Jx = !0);
        for (const [Dx, ox] of this.chunks) ox.seenAt !== this.checks && (Jx ||= ox.machines.length > 0, this.chunks.delete(Dx));
        for (const Dx of this.chunks.values())
          for (const [Hx, Ox, rx] of Dx.cellChunks)(Math.abs(Hx - Kx) > 2 || Math.abs(Ox - hx) > 1 || Math.abs(rx - cx) > 2) && this.watchCellChunk(xx, Hx, Ox, rx) && (Jx = !0);
        for (const [Dx, ox] of this.cellChunks) ox.seenAt !== this.checks && this.cellChunks.delete(Dx);
        Jx && this.refresh(xx)
      }
      dispose(xx) {
        this.clearMeshes(xx), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(xx, Hx) {
        const Ox = Math.max(Hx.findIndex((xx => {
          let {
            slot: Hx
          } = xx;
          return Hx >= this.scanFrom
        })), 0);
        let rx = 96;
        for (let Kx = 0; Kx < Hx.length; Kx++) {
          const {
            slot: hx,
            entry: cx,
            origin: Jx
          } = Hx[(Ox + Kx) % Hx.length];
          if (rx -= this.scan(xx, cx, Jx), rx <= 0) {
            this.scanFrom = hx + 1;
            break
          }
        }
        return Hx.length > 0
      }
      scan(xx, Hx, Ox) {
        let [rx, Kx, hx] = Ox;
        const cx = DI.i.Ro,
          Jx = this.hits;
        Jx.length = 0;
        const tx = xx.scanBlocks(rx, Kx, hx, rx + cx, Kx + cx, hx + cx, this.offsetsIndexById, Jx),
          Sx = [];
        for (let Dx = 0; Dx < Jx.length; Dx += 4) Sx.push({
          pos: [Jx[Dx], Jx[Dx + 1], Jx[Dx + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Jx[Dx + 3]] - 1]
        });
        return Hx.machines = Sx, Hx.cellChunks = function(xx, Hx) {
          const Ox = new Set,
            rx = [];
          for (const {
              pos: Kx,
              offsets: hx
            }
            of xx)
            for (const [xx, cx, Jx] of hx) {
              const hx = fA([Kx[0] + xx, Kx[1] + cx, Kx[2] + Jx], Hx),
                tx = TA(...hx);
              Ox.has(tx) || (Ox.add(tx), rx.push(hx))
            }
          return rx
        }(Sx, cx), Hx.scannedVersion = Hx.checkedVersion, Hx.scannedAt = performance.now(), Math.max(tx, 1)
      }
      watchCellChunk(xx, Hx, Ox, rx) {
        const Kx = TA(Hx, Ox, rx),
          hx = xx.getChunkVersion(Hx, Ox, rx),
          cx = this.cellChunks.get(Kx);
        return null === hx ? this.cellChunks.delete(Kx) : (null === cx || void 0 === cx ? void 0 : cx.version) === hx ? (cx.seenAt = this.checks, !1) : (this.cellChunks.set(Kx, {
          version: hx,
          seenAt: this.checks
        }), !0)
      }
      refresh(xx) {
        const Hx = function(xx, Hx) {
            const Ox = new Set,
              rx = [];
            for (const {
                pos: Kx,
                offsets: hx
              }
              of xx)
              for (const [xx, cx, Jx] of hx) {
                const hx = Kx[0] + xx,
                  tx = Kx[1] + cx,
                  Sx = Kx[2] + Jx,
                  Dx = `${hx},${tx},${Sx}`;
                Ox.has(Dx) || (Ox.add(Dx), Hx(hx, tx, Sx) && rx.push([hx, tx, Sx]))
              }
            return rx
          }([...this.chunks.values()].flatMap((xx => xx.machines)), ((Hx, Ox, rx) => xx.isBlockInLoadedChunk(Hx, Ox, rx) && 0 === xx.getBlockId(Hx, Ox, rx))),
          Ox = Hx.join(";");
        Ox !== this.shownKey && (this.shownKey = Ox, this.clearMeshes(xx), Hx.length > 0 && (this.meshes = [this.build(xx, Hx, !1), this.build(xx, Hx, !0)]))
      }
      build(xx, Hx, Ox) {
        const rx = Hx[0],
          Kx = [],
          hx = [];
        for (const [cx, Jx, tx] of Hx)(0, IA.b)(Kx, hx, [cx - rx[0] + .5, Jx - rx[1] + .5, tx - rx[2] + .5], PA, Ox);
        return xx.createGameMesh({
          positions: Kx,
          indices: hx
        }, {
          rgb: Ox ? WA : zA,
          alpha: .4
        }, rx)
      }
      clearMeshes(xx) {
        for (const Hx of this.meshes) xx.disposeGameMesh(Hx);
        this.meshes = []
      }
    }
    const FA = 1 / .6,
      uA = 200,
      dA = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      GA = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      bA = 2 * Math.PI / 3;
    class MA {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dA;
        this.style = xx, this.particles = null, this.points = new Float32Array(800), this.budget = uA, this.lastMs = 0
      }
      static blade() {
        return new MA(GA)
      }
      xA(xx, Hx) {
        const Ox = Math.min(Hx.arcStruck, Hx.arcPoints.length);
        this.draw(xx, [Hx.arcFrom, ...Hx.arcPoints], Hx.arcPoints.slice(0, Ox))
      }
      onBlade(xx, Hx) {
        const [Ox, rx, Kx] = Hx.bladeCentre, [hx, cx] = Hx.bladeFacing, Jx = Ox - 1.5 * hx, tx = Kx - 1.5 * cx, Sx = Math.atan2(cx, hx), Dx = [];
        for (let ox = 0; ox <= 8; ox++) {
          const xx = Sx - bA / 2 + bA * ox / 8;
          Dx.push([Jx + 2.5 * Math.cos(xx), rx, tx + 2.5 * Math.sin(xx)])
        }
        this.draw(xx, Dx, Hx.bladeStruck)
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null
      }
      draw(xx, Hx, Ox) {
        if (!xx.particlesEnabled() || Hx.length < 2) return;
        const rx = performance.now();
        this.budget = Math.min(uA, this.budget + (rx - this.lastMs) / 1e3 * uA), this.lastMs = rx;
        const Kx = [];
        let hx = 0,
          cx = Hx[0];
        for (const Ax of Hx.slice(1)) {
          const xx = Math.min(48, Math.round(Math.hypot(Ax[0] - cx[0], Ax[1] - cx[1], Ax[2] - cx[2]) * this.style.perBlock));
          Kx.push([cx, Ax, xx]), hx += xx, cx = Ax
        }
        const Jx = Ox.length;
        hx += 10 * Jx;
        const tx = hx > this.budget ? this.budget / hx : 1;
        if (0 === hx || tx * hx < 1) return;
        const Sx = Hx[0],
          [Dx, ox, ix] = Sx,
          Xx = this.points;
        let Ix = 0;
        const jx = (xx, Hx, Ox, rx) => {
          const Kx = 4 * Ix;
          Xx[Kx] = xx - Dx, Xx[Kx + 1] = Hx - ox, Xx[Kx + 2] = Ox - ix, Xx[Kx + 3] = rx, Ix++
        };
        Kx.forEach(((xx, Hx) => {
          let [Ox, rx, Kx] = xx;
          const hx = Math.min(Math.floor(Kx * tx), uA - Ix),
            cx = Math.hypot(rx[0] - Ox[0], rx[1] - Ox[1], rx[2] - Ox[2]),
            Jx = 0 === Hx && cx > 0 ? Math.min(.5, .1 * cx) / cx : 0;
          for (let tx = 0; tx < hx; tx++) {
            const xx = Jx + (tx + .5) / hx * (1 - Jx);
            jx(Ox[0] + (rx[0] - Ox[0]) * xx, Ox[1] + (rx[1] - Ox[1]) * xx, Ox[2] + (rx[2] - Ox[2]) * xx, .15)
          }
        }));
        const Nx = Math.floor(10 * tx);
        for (let Ax = 0; Ax < Jx; Ax++) {
          const [xx, Hx, rx] = Ox[Ax];
          for (let Ox = 0; Ox < Nx && Ix < uA; Ox++) jx(xx, Hx, rx, 2.5)
        }
        this.budget -= Ix, this.particles ??= xx.createParticles(function(xx) {
          const [Hx, Ox] = xx.colours;
          return {
            texture: "square_particle",
            ji: 400,
            minLifeTime: xx.life[0] / FA,
            maxLifeTime: xx.life[1] / FA,
            minSize: xx.size[0],
            maxSize: xx.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [Hx[0], Hx[1], Hx[2], 1],
              maxColor: [Ox[0], Ox[1], Ox[2], 1]
            }, {
              timeFraction: 1,
              minColor: [Hx[0], Hx[1], Hx[2], 0],
              maxColor: [Ox[0], Ox[1], Ox[2], 0]
            }],
            blendMode: uJ.c.Add
          }
        }(this.style), {
          pos: Sx
        }), this.particles.emitPoints(Sx, Xx, Ix)
      }
    }
    const QA = new Set(["Sky Spring"]);

    function mA(xx, Hx, Ox) {
      const rx = xx.split("|")[0];
      return "Air" !== Hx || Ox || ! function(xx) {
        const Hx = xx.split("|")[0];
        return void 0 !== cO[Hx] || QA.has(Hx)
      }(rx) ? null : xx
    }
    class sA {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(xx) {
        const Hx = xx - this.lastTapAt >= 300;
        return this.lastTapAt = xx, Hx
      }
    }
    class nA {
      constructor() {
        this.presses = new sA, this.predicted = null
      }
      tap(xx, Hx) {
        const Ox = this.presses.isNewPress(Hx);
        return Ox && (this.predicted = {
          station: xx,
          at: Hx
        }), Ox
      }
      consumeServerOpen(xx, Hx) {
        const Ox = this.predicted;
        return !(null === Ox || Ox.station !== xx || Hx - Ox.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class lA {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(xx, Hx) {
        return xx && (this.thrustAt = Hx), Hx - this.thrustAt < 200
      }
    }
    const eA = [.1, .05, .1],
      pA = {
        texture: "effect_5",
        ji: Math.ceil(48),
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
        blendMode: uJ.c.OneOne
      };
    class EA {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new lA, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      xA(xx, Hx) {
        for (const [Ox, rx] of Hx.baf2JetFlames) xx.isLocalPlayer(Ox) || (rx ? this.lit.add(Ox) : this.lit.delete(Ox))
      }
      onAfterRender(xx, Hx) {
        const Ox = performance.now(),
          rx = this.hold.lit(this.selfThrusting(xx, Hx), Ox);
        for (const [Kx, hx] of this.flames)(Kx === Hx ? rx : this.lit.has(Kx)) || this.setEmitting(hx, !1), Kx === Hx || xx.getPositionView(Kx) ? !hx.emitting && Ox - hx.offAt >= 1300 && (hx.particles.stop(), this.flames.delete(Kx)) : (hx.particles.dispose(), this.flames.delete(Kx), this.lit.delete(Kx));
        rx && this.draw(xx, Hx, Hx);
        for (const Kx of this.lit) this.draw(xx, Hx, Kx)
      }
      dispose() {
        for (const xx of this.flames.values()) xx.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(xx, Hx) {
        var Ox;
        const rx = xx.getLocalPlayerMovement();
        return !!rx && (null !== (Kx = {
          option: null !== (Ox = xx.getClientOption(Hx, "jumpHoldThrust")) && void 0 !== Ox ? Ox : null,
          jumping: rx.jumpHeld,
          onGround: rx.onGround,
          alive: xx.isAlive(Hx)
        }).option && Kx.option.maxUpSpeed >= 0 && Kx.jumping && !Kx.onGround && Kx.alive);
        var Kx
      }
      draw(xx, Hx, Ox) {
        var rx, Kx;
        const hx = this.pos;
        if (!xx.readDrawnPosition(Ox, hx)) return;
        const cx = xx.readDrawnPosition(Hx, this.camera) ? this.camera : hx;
        if (!((hx[0] - cx[0]) ** 2 + (hx[1] - cx[1]) ** 2 + (hx[2] - cx[2]) ** 2 < 1600) || !xx.particlesEnabled()) {
          const xx = this.flames.get(Ox);
          return void(xx && this.setEmitting(xx, !1))
        }
        const Jx = null !== (rx = this.flames.get(Ox)) && void 0 !== rx ? rx : this.create(xx, Ox, hx),
          tx = null !== (Kx = xx.getDrawnHeading(Ox)) && void 0 !== Kx ? Kx : 0,
          Sx = this.at;
        Sx[0] = hx[0] - .35 * Math.sin(tx), Sx[1] = hx[1] + 1.05, Sx[2] = hx[2] - .35 * Math.cos(tx), Jx.particles.moveTo(Sx), this.setEmitting(Jx, !0)
      }
      setEmitting(xx, Hx) {
        xx.emitting !== Hx && (xx.emitting = Hx, Hx || (xx.offAt = performance.now()), xx.particles.setEmitRate(Hx ? 60 : 0))
      }
      create(xx, Hx, Ox) {
        const rx = {
          particles: xx.createParticles(pA, {
            pos: Ox,
            half: eA
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(Hx, rx), rx
      }
    }

    function RA(xx) {
      return "Reactor Frame" === rr("reactor", xx)
    }

    function UA(xx) {
      return pO("reactor", xx) && !RA(xx) && (xx.startsWith("Reactor Glass") || xx.startsWith("Reactor Port"))
    }
    const qA = "baf2Goal";
    class LA {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [MK.j.subscribe("setDirectionArrow", (xx => {
          let {
            id: Hx,
            position: Ox
          } = xx;
          Hx === qA && (this.goal = Ox, this.checkedAt = -1 / 0)
        })), MK.j.subscribe("clearDirectionArrow", (xx => {
          let {
            id: Hx
          } = xx;
          null !== Hx && Hx !== qA || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const xx of this.subs) MK.j.unsubscribe(xx)
      }
      sideOf(xx, Hx, Ox, rx) {
        const Kx = this.goal;
        if (!Kx) return 0;
        Ox - this.checkedAt > 1e3 && (this.checkedAt = Ox, this.open = function(xx, Hx) {
          const [Ox, rx, Kx] = xx.map(Math.floor);
          if (!UA(Hx(Ox, rx, Kx))) return null;
          for (const [hx, cx] of [
              [1, 0],
              [0, 1]
            ]) {
            const xx = Hx(Ox + hx, rx, Kx + cx),
              Jx = Hx(Ox - hx, rx, Kx - cx);
            if (RA(Jx) && UA(xx)) return [hx, 0, cx];
            if (RA(xx) && UA(Jx)) return [0 - hx, 0, 0 - cx]
          }
          return null
        }(Kx, ((Hx, Ox, rx) => xx.blockIdToBlockName(xx.getBlockId(Hx, Ox, rx)))));
        const hx = this.open;
        if (!hx) return 0;
        const cx = rx(Kx);
        if (Math.abs(cx.x - Hx.x) > .05 || Math.abs(cx.y - Hx.y) > .05) return 0;
        const Jx = rx([Kx[0] + hx[0], Kx[1], Kx[2] + hx[2]]).x - cx.x;
        return Math.abs(Jx) < .3 ? 0 : Jx > 0 ? 1 : -1
      }
    }
    class VA {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new LA, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.wI = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.cW = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((xx => {
          for (const Hx of xx) Hx.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Hx.target, Hx.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.wI || this.clear()
        }, window.addEventListener("resize", this.cW)
      }
      onAfterRender(xx, Hx) {
        var Ox;
        this.api = xx, this.project = null !== (Ox = null === Hx || void 0 === Hx ? void 0 : Hx.projectWorldPosToScreenPos) && void 0 !== Ox ? Ox : null, this.queued || this.wI || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.wI = !0;
        for (const xx of this.moved.keys()) xx.style.transform = "";
        this.moved.clear();
        for (const xx of this.sideLabels.keys()) xx.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.cW)
      }
      clear() {
        for (const hx of this.moved.keys()) hx.isConnected || this.moved.delete(hx);
        for (const hx of this.sideLabels.keys()) hx.isConnected || this.sideLabels.delete(hx);
        if (0 === this.arrows.length) return;
        const xx = performance.now(),
          Hx = xx - this.refreshedAt > 1e3;
        Hx && (this.refreshedAt = xx, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const Ox = this.trackerBox(),
          rx = this.barsBox(),
          Kx = this.toastBox(Hx);
        (Ox || rx || Kx) && Hx && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let hx = 0; hx < this.arrows.length; hx++) {
          const Hx = this.arrows[hx];
          this.labelOffsets.set(Hx, this.runLabelAside(Hx, xx));
          const cx = (Ox ? this.shiftLeftOf(Hx, Ox) : 0) || this.shiftOnScreen(Hx),
            Jx = Math.min(rx ? this.liftAbove(Hx, rx, cx) : 0, Kx ? this.liftAbove(Hx, Kx, cx) : 0),
            tx = this.moved.get(Hx);
          if (0 !== cx || 0 !== Jx) {
            const xx = 0 === Jx ? `translateX(${cx}px)` : `translate(${cx}px, ${Jx}px)`;
            tx !== xx && (Hx.style.transform = xx, this.moved.set(Hx, xx))
          } else void 0 !== tx && (Hx.style.transform = "", this.moved.delete(Hx))
        }
      }
      trackerBox() {
        var xx, Hx;
        const Ox = null !== (xx = this.tracker) && void 0 !== xx && xx.isConnected ? this.tracker : null !== (Hx = this.trackers[0]) && void 0 !== Hx ? Hx : null;
        if (Ox !== this.tracker && this.watch(Ox), this.boxStale && Ox) {
          var rx, Kx, hx;
          this.boxStale = !1;
          const xx = Ox.closest(".NoRoom") ? null : Ox.getBoundingClientRect(),
            Hx = xx && xx.width > 0 ? null === (rx = this.hud) || void 0 === rx ? void 0 : rx.getBoundingClientRect() : void 0,
            cx = xx && Hx ? Math.max(xx.top, Hx.top) : null !== (Kx = null === xx || void 0 === xx ? void 0 : xx.top) && void 0 !== Kx ? Kx : 0,
            Jx = xx && Hx ? Math.min(xx.bottom, Hx.bottom) : null !== (hx = null === xx || void 0 === xx ? void 0 : xx.bottom) && void 0 !== hx ? hx : 0;
          this.box = xx && xx.width > 0 && Jx > cx ? {
            left: xx.left,
            top: cx,
            right: xx.right,
            bottom: Jx
          } : null
        }
        return Ox ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var xx;
          this.barsStale = !1;
          const Hx = null === (xx = this.statBars[0]) || void 0 === xx ? void 0 : xx.getBoundingClientRect();
          this.bars = Hx && Hx.width > 0 && Hx.height > 0 ? {
            left: Hx.left,
            top: Hx.top,
            right: Hx.right,
            bottom: Hx.bottom
          } : null
        }
        return this.bars
      }
      toastBox(xx) {
        var Hx;
        const Ox = null !== (Hx = this.toasts[0]) && void 0 !== Hx ? Hx : null;
        if (Ox !== this.toastEl || xx && Ox) {
          this.toastEl = Ox;
          const xx = null === Ox || void 0 === Ox ? void 0 : Ox.getBoundingClientRect();
          this.toast = xx && xx.width > 0 && xx.height > 0 ? {
            left: xx.left,
            top: xx.top,
            right: xx.right,
            bottom: xx.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(xx, Hx, Ox) {
        var rx;
        const Kx = this.anchorOf(xx);
        if (!Kx) return 0;
        const hx = Kx.x + Ox + (null !== (rx = this.labelOffsets.get(xx)) && void 0 !== rx ? rx : 0),
          {
            halfWidth: cx,
            labelled: Jx
          } = this.extentOf(xx),
          tx = Kx.y + this.em * (Jx ? 6.2 : 3);
        return tx < Hx.top - 6 || hx + cx < Hx.left - 6 || hx - cx > Hx.right + 6 ? 0 : Hx.top - 6 - tx
      }
      watch(xx) {
        var Hx, Ox;
        this.tracker && this.sizes.unobserve(this.tracker), null === (Hx = this.hud) || void 0 === Hx || Hx.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = xx, this.hud = null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.closest(".Baf2QuestHud")) && void 0 !== Ox ? Ox : null, this.box = null, this.boxStale = !0, xx && this.sizes.observe(xx), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(xx, Hx) {
        var Ox;
        const rx = this.anchorOf(xx);
        if (!rx) return 0;
        const {
          y: Kx
        } = rx, hx = rx.x + (null !== (Ox = this.labelOffsets.get(xx)) && void 0 !== Ox ? Ox : 0), cx = this.em, {
          halfWidth: Jx,
          labelled: tx
        } = this.extentOf(xx), Sx = Kx - cx, Dx = hx + Jx;
        return Kx + cx * (tx ? 6.2 : 3) < Hx.top || Sx > Hx.bottom || Dx < Hx.left - 6 || hx - Jx > Hx.right ? 0 : Math.max(Hx.left - 6 - Dx, 6 - (hx - Jx))
      }
      shiftOnScreen(xx) {
        var Hx;
        const Ox = this.anchorOf(xx);
        if (!Ox) return 0;
        const {
          halfWidth: rx
        } = this.extentOf(xx), Kx = Ox.x + (null !== (Hx = this.labelOffsets.get(xx)) && void 0 !== Hx ? Hx : 0), hx = Kx + rx - (this.innerWidth - 6);
        return hx > 0 ? -hx : Math.max(0, 6 - (Kx - rx))
      }
      runLabelAside(xx, Hx) {
        var Ox;
        let rx = null;
        for (let cx = 0; cx < xx.children.length; cx++) xx.children[cx].classList.contains("DirectionArrowLabel") && (rx = xx.children[cx]);
        if (!rx) return 0;
        const Kx = xx.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(xx) : null,
          hx = (Kx && this.api ? this.side.sideOf(this.api, {
            x: Kx.x / this.innerWidth * 100,
            y: Kx.y / this.innerHeight * 100
          }, Hx, this.project) : 0) * this.halfWidthOf(rx);
        return hx !== (null !== (Ox = this.sideLabels.get(rx)) && void 0 !== Ox ? Ox : 0) && (rx.style.transform = 0 === hx ? "" : `translateX(-50%) translateX(${hx}px)`, 0 === hx ? this.sideLabels.delete(rx) : this.sideLabels.set(rx, hx)), hx
      }
      extentOf(xx) {
        let Hx = this.em,
          Ox = !1;
        for (let rx = 0; rx < xx.children.length; rx++) {
          const Kx = xx.children[rx],
            hx = Kx.classList.contains("DirectionArrowLabel");
          Ox ||= hx, (hx || Kx.classList.contains("DirectionArrowDistance")) && (Hx = Math.max(Hx, this.halfWidthOf(Kx)))
        }
        return {
          halfWidth: Hx,
          labelled: Ox
        }
      }
      halfWidthOf(xx) {
        let Hx = this.halfWidths.get(xx);
        return void 0 === Hx && (Hx = xx.offsetWidth / 2, this.halfWidths.set(xx, Hx), this.sizes.observe(xx), this.labels.add(xx)), Hx
      }
      forgetGoneLabels() {
        for (const xx of this.labels) xx.isConnected || (this.sizes.unobserve(xx), this.halfWidths.delete(xx), this.labels.delete(xx))
      }
      anchorOf(xx) {
        const Hx = xx.style.translate,
          Ox = this.anchors.get(xx);
        if (Ox && Ox.translate === Hx && Ox.innerWidth === this.innerWidth && Ox.innerHeight === this.innerHeight) return Ox;
        const rx = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Hx);
        if (!rx) return null;
        const Kx = {
          translate: Hx,
          x: parseFloat(rx[1]) / 100 * this.innerWidth,
          y: parseFloat(rx[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(xx, Kx), Kx
      }
    }
    const wA = "Baf2ArrowText";

    function BA(xx, Hx) {
      const Ox = xx.rows.find((xx => xx.current));
      return mx(xx.tutorial) && null !== Ox && void 0 !== Ox && Ox.item && UK(Ox) && Gx(Ox.item).includes(Hx) ? Ox.item : null
    }
    const ZA = new class {
      constructor(xx) {
        this.select = xx, this.picks = new Map
      }
      open(xx, Hx, Ox) {
        const rx = BA(Hx, xx);
        null !== rx && this.EX(xx, rx, Ox)
      }
      follow(xx, Hx) {
        if (Jx())
          for (const [Ox, {
              item: rx,
              had: Kx
            }] of this.picks) {
            const hx = BA(xx, Ox);
            hx !== rx && (null !== hx && Hx(rx) > Kx ? this.EX(Ox, hx, Hx) : this.picks.delete(Ox))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      EX(xx, Hx, Ox) {
        this.picks.set(xx, {
          item: Hx,
          had: Ox(Hx)
        }), this.select(xx, Hx)
      }
    }(QK.o);

    function gA(xx) {
      return Hx => {
        let Ox = 0;
        for (const rx of xx.getInventoryItems())(null === rx || void 0 === rx ? void 0 : rx.name) === Hx && (Ox += null === rx.amount ? 1 : Math.max(rx.amount, 0));
        return Ox
      }
    }

    function CA(xx, Hx, Ox, rx) {
      xx.getClientOption(Hx, "canCraft") && "inventory" !== AK.b.get("openInGameMenuName") && (ZA.open(Ox, rx.get(), gA(xx)), MK.j.ao("toggleMenu", `inventory|${Ox}`))
    }
    let kA = null,
      yA = !1;

    function vA(xx) {
      const Hx = (0, Nh.b)();
      xx === kA && Hx === yA || (kA = xx, yA = Hx, (0, QK.r)(function(xx, Hx) {
        const Ox = new Map;
        for (let rx = xx + 1; rx <= Kx.length; rx++) {
          const Kx = eh(rx, xx, Hx);
          if (Kx)
            for (const Hx of Ax(rx).unlocks) Ox.set(Hx, {
              ...Kx,
              stepsAway: rx - xx
            })
        }
        return Ox
      }(xx, Hx)))
    }

    function xf() {
      return (0, QK.x)(lh(Object.keys(dx), Mh)), () => {
        (0, QK.x)([])
      }
    }

    function Hf(xx, Hx, Ox) {
      var rx, Kx;
      const hx = xx.getTargetedBlock();
      if (!hx || ! function(xx, Hx, Ox) {
          if ("Chest" !== Hx) return !1;
          const rx = xx.split("|")[0];
          if (!SO(rx) || 0 === sH[rx].outputSlots.length) return !1;
          const Kx = fN(xx);
          return Ox[0] === Kx[0] && Ox[1] === Kx[1] && Ox[2] === Kx[2]
        }(Ox, null === (rx = xx.Vrx(Hx)) || void 0 === rx ? void 0 : rx.name, hx.normal)) return !1;
      const [cx, Jx, tx] = hx.GN, Sx = xx.getBlockId(cx, Jx, tx);
      return 0 === Sx || !0 === (null === (Kx = Mx.i[Sx]) || void 0 === Kx ? void 0 : Kx.canBePlacedOver)
    }
    var Of = Ox(38772);
    const rf = new Set(jO.d);
    class Kf {
      constructor(xx) {
        this.toasts = xx, this.lastAt = -1 / 0
      }
      onAltAction(xx, Hx, Ox) {
        const rx = xx.getTargetedBlock();
        if (!rx || function(xx) {
            const Hx = xx.split("|")[0];
            return SO(Hx) || null !== Wr(Hx) || Fx(Hx) || jO.d.includes(Hx)
          }(Ox) && !rf.has(Ox.split("|")[0])) return;
        const Kx = xx.Vrx(Hx);
        if (!Kx || !rf.has(Kx.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const hx = Kx.typeObj.id,
          [cx, Jx, tx] = rx.GN,
          Sx = xx.getBlockId(cx, Jx, tx),
          Dx = Mx.i[Sx];
        (0 === Sx || null !== Dx && void 0 !== Dx && Dx.kX || null !== Dx && void 0 !== Dx && Dx.canBePlacedOver) && xx.isSolidToPlayerBlockId(hx) && xx.canModifyBlockAt(cx, Jx, tx) && xx.orx(cx, Jx, tx, hx) && !xx.orx(cx, Jx, tx, hx, Hx) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, sx.Td)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, sx.H.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class hf {
      constructor(xx) {
        this.show = xx, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(xx, Hx, Ox) {
        var rx;
        if (!Hx) return this.started = null, void this.gatedThisHold.clear();
        if (!xx) return void(this.started = null);
        const Kx = `${xx.x},${xx.y},${xx.z},${xx.UJ}`;
        if (Kx === this.started) return;
        this.started = Kx;
        const hx = nr(xx.y) ? xA(xx.block, xx.UJ, xx.level) : null;
        if (null === hx || this.gatedThisHold.has(Kx)) return;
        this.gatedThisHold.add(Kx);
        const cx = xx.block.split("|")[0];
        Ox - (null !== (rx = this.hintedAt.get(cx)) && void 0 !== rx ? rx : -1 / 0) < 5e3 || (this.hintedAt.set(cx, Ox), this.show({
          baf2ToastText: HA(hx, xx.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Jf = Ox(29);

    function tf(xx, Hx) {
      const Ox = [...xx.baf2CoreBankPaused];
      for (const [Kx] of xx.baf2CoreBanked) Ox.push(Kx);
      for (const cx of Kx) {
        for (const {
            item: xx
          }
          of cx.cost) Ox.push(xx);
        for (const xx of cx.newDeposits) Ox.push(xx.block);
        for (const xx of cx.unlocks) Ox.push(xx, bx(xx));
        cx.reward && Ox.push(cx.reward);
        for (const {
            item: xx
          }
          of null !== (rx = null === (hx = cx.charge) || void 0 === hx ? void 0 : hx.items) && void 0 !== rx ? rx : []) {
          var rx, hx;
          Ox.push(xx)
        }
      }
      return {
        message: xx,
        itemNames: Hx([...new Set(Ox)])
      }
    }
    const Sf = "baf2MultiblockGuide";
    const Df = new Map;
    const of = function(xx, Hx, Ox, Kx) {
      let {
        localPlayerId: hx
      } = Kx;
      const cx = new tJ,
        Jx = new HX,
        Sx = new tX,
        Dx = new cX(Sx),
        ox = (xx, Hx) => {
          Hx ? Dx.observe(xx) : Dx.unobserve(xx)
        },
        ix = new hX,
        Xx = new DX(ox),
        Ix = xx => Xx.covers(xx),
        jx = new bX;
      let Nx;
      const Ax = new Mc((xx => {
          Nx.sendCommand(xx)
        })),
        fx = () => {
          Ax.send("baf2questbook")
        },
        Tx = xx => function(xx, Hx, Ox) {
          const rx = {};
          for (const Kx of Ox) {
            let Ox = Df.get(Kx);
            void 0 === Ox && (Ox = xx.getItemStat(Hx, Kx, "displayName"), Df.set(Kx, Ox)), rx[Kx] = Ox
          }
          return rx
        }(Nx, hx, xx),
        ax = new lK(fx),
        Px = new UX((() => AK.b.get("loadingOverlayVisible"))),
        zx = new fD(Ax, ax, Px),
        Wx = new BX,
        Yx = new Kf(Px),
        ux = new hf((xx => {
          Px.show(xx, xx.baf2ToastMs)
        })),
        dx = new OI(ox),
        Gx = new dN(dx),
        bx = new Nc,
        Qx = new kN,
        mx = new Zc,
        lx = new SI({
          read: () => !1 !== Jf.g.getItem(Sf),
          write: xx => {
            Jf.g.setItem(Sf, xx)
          }
        }),
        ex = new lI(lx),
        px = new EI(lx),
        Ex = new Jj(lx, (xx => function(xx, Hx) {
          const Ox = VJ(Hx.w, Hx.h, Hx.d),
            rx = new Uint8Array(Ox);
          for (let Kx = 0; Kx < Ox; Kx++) {
            const Ox = MI(xx, yO(Hx, Or(Hx, Kx)));
            rx[Kx] = null === Ox ? 0 : RJ(Ox)
          }
          return rx
        }(Nx, xx)), yI(Ax)),
        Rx = new tj(lx, yI(Ax)),
        Ux = new hj,
        Vx = (xx, Hx) => {
          let [Ox, rx, Kx] = xx;
          Ux.answered(Hx) || Px.show({
            baf2ToastText: [(0, sx.Td)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: Ox,
                h: rx,
                d: Kx
              }
            }, sx.H.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      Ex.onSizeNotTaken(Vx), Rx.onSizeNotTaken(Vx);
      const wx = new ij,
        Bx = new wj(lx),
        gx = new Zj,
        Cx = new hN(gx),
        kx = new NN,
        vx = new GN,
        xH = new EN(vx),
        HH = new CN(vx),
        OH = vx.lookSource(),
        rH = new oA({
          handles: xx => OH.handles(xx) || xx === nx,
          line: (xx, Hx) => xx === nx ? function(xx, Hx, Ox) {
            var rx;
            const Kx = Lx(null === (rx = Hx.at(Ox)) || void 0 === rx ? void 0 : rx.item);
            return null === Kx ? {
              key: `${tA}lookFarmEmpty`
            } : {
              key: xx.blockIdToBlockName(xx.getBlockId(Ox[0], Ox[1], Ox[2])).endsWith("|Running") ? `${tA}lookFarmRunning` : `${tA}lookFarmWaiting`,
              keys: {
                mob: qx(Kx)
              }
            }
          }(Nx, dx, Hx) : OH.line(xx, Hx),
          version: () => OH.version() + dx.version()
        }, (xx => UI(lx.all(), xx, (xx => MI(Nx, xx)))), (() => ax.get().tier)),
        KH = new bj,
        hH = new YA,
        cH = new MA,
        JH = MA.blade(),
        tH = new EA,
        SH = new CX,
        DH = new VA,
        iH = new nA,
        XH = new sA;
      let IH = -1 / 0,
        jH = 0,
        NH = -1 / 0,
        AH = -1 / 0;
      const fH = () => {
          Ax.send("baf2islandsclose"), AH = Date.now()
        },
        TH = [];

      function aH(xx) {
        var Hx, Ox, rx, Kx, hx, cx, tx;
        "core" === (null === (Hx = Jx.get()) || void 0 === Hx ? void 0 : Hx.kind) && "core" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && Ax.send("baf2coreclose"), "power" === (null === (Ox = Jx.get()) || void 0 === Ox ? void 0 : Ox.kind) && "power" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && Ax.send("baf2powerclose"), "water" === (null === (rx = Jx.get()) || void 0 === rx ? void 0 : rx.kind) && "water" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && Ax.send(yx.v), "terminal" === (null === (Kx = Jx.get()) || void 0 === Kx ? void 0 : Kx.kind) && "terminal" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && Ax.send("baf2terminalclose"), "islands" === (null === (hx = Jx.get()) || void 0 === hx ? void 0 : hx.kind) && "islands" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && fH();
        const Sx = vx.getStatus();
        "collider" === (null === (cx = Jx.get()) || void 0 === cx ? void 0 : cx.kind) && "collider" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && Sx && Ax.send(Gt(Sx, "close"));
        const Dx = xx => "reactor" === xx || "battery" === xx;
        if (Dx(null === (tx = Jx.get()) || void 0 === tx ? void 0 : tx.kind) && !Dx(null === xx || void 0 === xx ? void 0 : xx.kind)) {
          var ox, ix, Xx;
          const xx = "reactor" === (null === (ox = Jx.get()) || void 0 === ox ? void 0 : ox.kind) ? null === (ix = Ex.get()) || void 0 === ix ? void 0 : ix.status.baf2RxAt : null === (Xx = Rx.get()) || void 0 === Xx ? void 0 : Xx.status.baf2BatAt;
          xx && Ax.send(oH(xx, "close"))
        }
        "quests" === (null === xx || void 0 === xx ? void 0 : xx.kind) && fx(), Jx.set(xx), null === xx && Wx.release()
      }

      function PH() {
        (0, NK.k)(), aH(null)
      }
      let zH = new Set,
        WH = !1;
      const YH = {
        onCreate: xx => {
          Nx = xx, Nx.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const Hx of dH) {
            const xx = sH[Hx].inputSlots ? WJ(cx) : aJ(Hx, cx, bx, Ax);
            TH.push((0, IK.f)(Hx, xx))
          }
          TH.push((0, NK.L)((0, rx.createElement)(rx.Fragment, null, (0, rx.createElement)(XX, {
            controller: Xx
          }), (0, rx.createElement)(hI, {
            store: dx
          }), (0, rx.createElement)(XA, {
            store: rH
          }), (0, rx.createElement)(EX, {
            store: ax
          }), (0, rx.createElement)(VX, {
            store: Px
          }), (0, rx.createElement)(ZX, {
            store: Wx
          }), (0, rx.createElement)(yX, {
            store: SH
          }), (0, rx.createElement)(oj, {
            store: wx
          }), (0, rx.createElement)(gj, {
            store: gx
          })), {
            content: (0, rx.createElement)(OX, {
              commands: Ax,
              store: Jx,
              power: bx,
              water: mx,
              reactor: Ex,
              battery: Rx,
              collider: vx,
              terminal: Qx,
              quests: ax,
              tutorial: zx,
              close: NK.m,
              leave: () => {
                Wx.dropHeld(), (0, NK.k)()
              },
              askIslands: () => {
                AH = -1 / 0, IH = Date.now(), jH = Ax.send(Zx)
              },
              openSocial: () => {
                (0, NK.k)(), AK.b.set({
                  openEverythingMenuName: oO.m.SOCIAL
                })
              },
              showCore: xx => {
                aH({
                  kind: "core",
                  core: xx
                }), Ax.send("baf2corereopen")
              }
            }),
            onClose: () => {
              aH(null)
            }
          })), TH.push((0, jK.v)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              aH({
                kind: "quests"
              }), (0, NK.z)()
            }
          })), TH.push(function(xx, Hx) {
            let Ox = null,
              rx = () => {};
            const Kx = Hx => {
              var Kx;
              let {
                tutorial: hx,
                tutorialKnown: cx
              } = Hx;
              (null === (Kx = Ox) || void 0 === Kx ? void 0 : Kx.tutorial) === hx && Ox.tutorialKnown === cx || (Ox = {
                tutorial: hx,
                tutorialKnown: cx
              }, rx = (0, jK.v)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: ND[hx],
                icon: {
                  kind: "icon",
                  name: jD[hx]
                },
                iconOnly: !0,
                disabled: !cx,
                className: "Baf2TutorialButton",
                onClick: () => {
                  xx.next()
                }
              }))
            };
            Kx(Hx.get());
            const hx = MK.j.subscribe(mK, Kx);
            return () => {
              MK.j.unsubscribe(hx), rx()
            }
          }(zx, ax)), WH = !1, TH.push((0, Nh.g)((() => {
            null !== kA && vA(kA)
          }))), TH.push(xf()), TH.push(function() {
            const xx = MK.j.subscribe(mK, CK),
              Hx = () => {
                if (gK) {
                  const xx = gK;
                  gK = null, (0, QK.t)(xx)
                }
              },
              Ox = MK.j.subscribe("toggleMenu", (xx => {
                "inventory" === (null === xx || void 0 === xx ? void 0 : xx.split("|")[0]) && Hx()
              })),
              rx = MK.j.subscribe("appManagerUpdated|openInGameMenuName", (xx => {
                "inventory" === xx && Hx()
              }));
            return () => {
              MK.j.unsubscribe(xx), MK.j.unsubscribe(Ox), MK.j.unsubscribe(rx)
            }
          }()), TH.push(function(xx) {
            const Hx = gA(xx),
              Ox = MK.j.subscribe(mK, (xx => {
                ZA.follow(xx, Hx)
              }));
            return () => {
              MK.j.unsubscribe(Ox), ZA.clear()
            }
          }(Nx)), TH.push(function() {
            const xx = document.documentElement,
              Hx = (0, QX.d)(".InvenBodyRight", [], (() => {
                const Hx = document.querySelector(".InvenBodyRight");
                Hx && xx.style.setProperty("--baf2-backpack-width", `${Hx.offsetWidth}px`)
              }));
            return () => {
              Hx(), xx.style.removeProperty("--baf2-backpack-width")
            }
          }()), TH.push(function() {
            const xx = document.documentElement;
            return xx.classList.add(wA), () => {
              xx.classList.remove(wA)
            }
          }()), TH.push((() => {
            Dx.dispose(), Sx.dispose()
          })), jx.start(Nx), TH.push((() => {
            jx.dispose(), tH.dispose(), Gx.dispose()
          }))
        },
        onClose: () => {
          (0, QK.t)([]), gK = null, ZK = new Set, kA = null, (0, QK.r)(new Map), Df.clear();
          for (const xx of TH) xx();
          ax.dispose(), rH.dispose(), Px.dispose(), Wx.dispose(), KH.dispose(), hH.dispose(Nx), ex.dispose(Nx), px.dispose(Nx), Bx.dispose(Nx), Cx.dispose(Nx), gx.dispose(), kx.dispose(), lx.dispose(), Ex.dispose(), Rx.dispose(), wx.dispose(), cH.dispose(), JH.dispose(), SH.dispose(), xH.dispose(Nx), HH.dispose(Nx), vx.dispose(), DH.dispose(), Ax.clear()
        },
        onAfterRender: (xx, Hx) => {
          var Ox, rx, Kx;
          try {
            jx.onAfterRender(Hx)
          } catch (Sx) {
            console.error("Error drawing BAF2 belt items", Sx)
          }
          try {
            tH.onAfterRender(Nx, hx)
          } catch (Sx) {
            console.error("Error drawing BAF2 jet flames", Sx)
          }
          WH || (WH = !0, Ax.send("baf2clientready"));
          const cx = Nx.getPositionView(hx);
          Xx.onAfterRender(Hx, cx, ix), dx.onAfterRender(Hx, cx, ix, Ix), Dx.run(ix), KH.onAfterRender(Nx, cx), hH.onAfterRender(Nx, cx), Gx.onAfterRender(Nx, cx), ex.onAfterRender(Nx, cx), px.onAfterRender(Nx, hx, cx), Bx.onAfterRender(Nx, hx, cx), Cx.onAfterRender(Nx, hx), kx.onAfterRender(Nx, cx), ax.onPlayerY(cx[1]), xH.onAfterRender(Nx), HH.onAfterRender(Nx, hx, cx);
          const tx = Nx.getTargetedBlock();
          rH.onAfterRender(Nx, hx, null !== (Ox = null === tx || void 0 === tx ? void 0 : tx.zxx) && void 0 !== Ox ? Ox : 0, null !== (rx = null === tx || void 0 === tx ? void 0 : tx.position) && void 0 !== rx ? rx : null), DH.onAfterRender(Nx, Hx), ux.onMining(function(xx, Hx) {
            var Ox, rx;
            const Kx = xx.getMiningBlock();
            if (!Kx) return null;
            const hx = (0, Mx.f)(xx.getBlockId(Kx[0], Kx[1], Kx[2])),
              cx = null !== (Ox = null === (rx = xx.Vrx(Hx)) || void 0 === rx ? void 0 : rx.name) && void 0 !== Ox ? Ox : null,
              Jx = xx.getItemStat(Hx, hx.split("|")[0], "harvestLevel");
            return {
              block: hx,
              x: Kx[0],
              y: Kx[1],
              z: Kx[2],
              UJ: cx,
              level: Jx
            }
          }(Nx, hx), Nx.isMining(), performance.now()), "dropMap" === (null === (Kx = Jx.get()) || void 0 === Kx ? void 0 : Kx.kind) && nr(cx[1]) && PH()
        },
        onPlayerChangeBlock: (xx, Hx, Ox, rx, Kx, cx) => {
          xx === hx && function(xx, Hx, Ox, rx, Kx, hx, cx) {
            const Jx = mA(hx, cx, xx.isPlayerCrouching(Hx));
            if (null === Jx) return;
            if (xx.rA(Ox, rx, Kx, Jx), !xx.getClientOption(Hx, "canPickUpItems")) return;
            const tx = cO[Jx.split("|")[0]];
            var Sx, Dx, ox;
            void 0 !== tx && (Sx = xx.getInventoryItems(), Dx = tx, ox = DI.i.maxItemStackSize, xx.getInventoryFreeSlotCount(Hx) > 0 || Sx.some((xx => null !== xx && xx.name === Dx && null !== xx.amount && xx.amount < ox))) && xx.playSound(Hx, (0, Of.f)("pickUp"), .5, 1)
          }(Nx, xx, Hx, Ox, rx, Kx, cx)
        },
        onPlayerAltAction: (xx, Hx, Ox, rx, Kx) => {
          var cx, Jx;
          if (!Nx.getClientOption(hx, "canPickUpItems")) return;
          const tx = null !== (cx = null === (Jx = Nx.Vrx(hx)) || void 0 === Jx ? void 0 : Jx.name) && void 0 !== cx ? cx : null,
            Sx = function(xx, Hx) {
              const Ox = xx.split("|")[0];
              return Fx(Ox) && Hx !== hK && "Sky Pack" !== Hx ? Ox : null
            }(Kx, tx);
          if (null !== Sx) return void(iH.tap(Sx, performance.now()) && CA(Nx, hx, Sx, ax));
          if (!Er(tx)) return;
          const Dx = XH.isNewPress(performance.now()),
            ox = function(xx, Hx, Ox) {
              return !Er(Hx) || Ox ? null : gr(xx)
            }(Kx, tx, Nx.isPlayerCrouching(hx));
          null !== ox && Dx && Nx.rA(Hx, Ox, rx, ox)
        },
        onPlayerAttemptAltAction: (xx, Hx, Ox, rx, Kx) => {
          if (function(xx, Hx, Ox, rx, Kx) {
              "Workbench" === rx.split("|")[0] && xx.getClientOption(Ox, "canCraft") && (ZA.open("Workbench", Kx.get(), gA(xx)), Hx.send("baf2station Workbench"))
            }(Nx, Ax, hx, Kx, ax), Hf(Nx, hx, Kx)) return "preventAction";
          Yx.onAltAction(Nx, hx, Kx)
        },
        onReceivedMessageFromServer: (xx, Hx) => {
          if ("baf2MachineStatus" === xx) {
            var Ox, rx, Kx, Sx, Dx, ox, ix, Ix, fx, zx, Yx, Fx, ux, Gx, Mx, sx;
            const xx = Hx,
              hx = xx.baf2MachineTaught;
            cx.set(xx.baf2MachinePos, {
              status: xx.baf2MachineStatus,
              power: null !== (Ox = xx.baf2MachinePower) && void 0 !== Ox ? Ox : null,
              opLeftMs: null !== (rx = xx.baf2MachineOpLeftMs) && void 0 !== rx ? rx : null,
              dug: xx.baf2MachineYield ? {
                item: xx.baf2MachineYield,
                name: Tx([xx.baf2MachineYield])[xx.baf2MachineYield]
              } : null,
              powerCap: null !== (Kx = xx.baf2MachinePowerCap) && void 0 !== Kx ? Kx : null,
              powerRates: null !== (Sx = xx.baf2MachinePowerRates) && void 0 !== Sx ? Sx : null,
              coupled: !0 === xx.baf2MachineCoupled,
              couplerLevel: null !== (Dx = xx.baf2MachineCoupler) && void 0 !== Dx ? Dx : 1,
              taught: hx,
              taughtName: hx ? Tx([hx])[hx] : null,
              tier: null !== (ox = xx.baf2MachineTier) && void 0 !== ox ? ox : null,
              input: null !== (ix = xx.baf2MachineInput) && void 0 !== ix ? ix : null,
              inertCoupler: null !== (Ix = xx.baf2MachineInertCoupler) && void 0 !== Ix ? Ix : null,
              inputShort: null !== (fx = xx.baf2MachineInputShort) && void 0 !== fx ? fx : null,
              field: null !== (zx = xx.baf2MachineField) && void 0 !== zx ? zx : null,
              noSeeds: !0 === xx.baf2MachineNoSeeds,
              fuelFed: !0 === xx.baf2MachineFuelFed,
              fuelFeeds: !0 === xx.baf2MachineFuelFeeds,
              coreFull: !0 === xx.baf2MachineCoreFull,
              waterUnpowered: !0 === xx.baf2MachineWaterUnpowered,
              powerShort: !0 === xx.baf2MachinePowerShort,
              powerWait: !0 === xx.baf2MachinePowerWait,
              reactorPowered: !0 === xx.baf2MachineReactorPowered,
              fuelLeftMs: null !== (Yx = xx.baf2MachineFuelLeftMs) && void 0 !== Yx ? Yx : null,
              burning: null !== (Fx = xx.baf2MachineBurning) && void 0 !== Fx ? Fx : null,
              fuelKeep: null !== (ux = xx.baf2MachineFuelKeep) && void 0 !== ux ? ux : null,
              water: null !== (Gx = xx.baf2MachineWater) && void 0 !== Gx ? Gx : null,
              farm: null !== (Mx = xx.baf2MachineFarm) && void 0 !== Mx ? Mx : null,
              cryo: null !== (sx = xx.baf2MachineCryo) && void 0 !== sx ? sx : null
            })
          } else if ("baf2StationOpen" === xx) {
            const xx = Hx.baf2Station;
            iH.consumeServerOpen(xx, performance.now()) || CA(Nx, hx, xx, ax)
          } else if ("baf2Power" === xx) {
            const xx = Hx;
            bx.set(xx), xx.baf2PowerOpen && (aH({
              kind: "power"
            }), (0, NK.z)())
          } else if (xx === yx.A) {
            const xx = Hx;
            mx.set(xx), xx.baf2WaterOpen && (aH({
              kind: "water"
            }), (0, NK.z)())
          } else if ("baf2RxPlans" === xx) {
            var nx, ex, px;
            const xx = Hx;
            lx.xA(xx);
            const Ox = new Set(xx.baf2RxPlanList.map((xx => {
              let [Hx, Ox, rx] = xx;
              return `${Hx},${Ox},${rx}`
            })));
            wx.retain(Ox);
            const rx = null === (nx = Jx.get()) || void 0 === nx ? void 0 : nx.kind,
              Kx = "reactor" === rx ? null === (ex = Ex.get()) || void 0 === ex ? void 0 : ex.status.baf2RxAt : "battery" === rx ? null === (px = Rx.get()) || void 0 === px ? void 0 : px.status.baf2BatAt : void 0;
            Kx && zH.has(Kx.join(",")) && !Ox.has(Kx.join(",")) && PH(), zH = Ox
          } else if ("baf2RxStatus" === xx) {
            const xx = Hx;
            Ex.set(xx), xx.baf2RxOpen && (aH({
              kind: "reactor"
            }), (0, NK.z)())
          } else if ("baf2BatStatus" === xx) {
            const xx = Hx;
            Rx.set(xx), xx.baf2BatOpen && (aH({
              kind: "battery"
            }), (0, NK.z)())
          } else if ("baf2RxAlarm" === xx) wx.xA(Hx);
          else if ("baf2Bomb" === xx) gx.xA(Hx, Nx.getPositionView(hx));
          else if ("baf2Fallout" === xx) kx.xA(Hx);
          else if ("baf2ColBeams" === xx) vx.onBeams(Hx);
          else if ("baf2ColStatus" === xx) {
            const xx = Hx;
            var qx, Lx;
            if (vx.onStatus(xx), xx.baf2ColOpen) vx.onOpen(null !== (qx = null === (Lx = Nx.Vrx(hx)) || void 0 === Lx ? void 0 : Lx.name) && void 0 !== qx ? qx : null), aH({
              kind: "collider"
            }), (0, NK.z)()
          } else if ("baf2Terminal" === xx) {
            const xx = Hx;
            var Vx;
            if (Qx.apply(xx)) xx.baf2TermReset && (aH({
              kind: "terminal"
            }), (0, NK.z)());
            else "terminal" === (null === (Vx = Jx.get()) || void 0 === Vx ? void 0 : Vx.kind) && (Jx.set(null), (0, NK.k)())
          } else if ("baf2Core" === xx) {
            var Bx;
            const xx = Hx;
            if (tx(!0 === xx.baf2CoreNuclear), function(xx, Hx) {
                return "core" === (null === xx || void 0 === xx ? void 0 : xx.kind) && Hx.baf2CoreTier > xx.core.message.baf2CoreTier
              }(Jx.get(), xx)) return void(0, NK.k)();
            if (xx.baf2CoreRefresh && "core" !== (null === (Bx = Jx.get()) || void 0 === Bx ? void 0 : Bx.kind)) return;
            aH({
              kind: "core",
              core: tf(xx, Tx)
            }), xx.baf2CoreRefresh || (0, NK.z)()
          } else if ("baf2WrenchUndo" === xx) {
            const {
              baf2WrenchPos: xx,
              baf2WrenchBlock: Ox
            } = Hx;
            Nx.rA(xx[0], xx[1], xx[2], Ox)
          } else if ("baf2Toast" === xx) {
            const xx = Hx;
            Ux.heard(performance.now(), xx.baf2ToastMs), Px.show(xx)
          } else if ("baf2Area" === xx) Wx.arrive(Hx, null !== Jx.get());
          else if ("baf2Quest" === xx) {
            const xx = Hx;
            tx(!0 === xx.baf2QuestNuclear), ax.set(xx, function(xx, Hx) {
              var Ox, rx, Kx, hx, cx;
              const Jx = [];
              for (const [, , Dx, , , , , , ox, ix] of xx.baf2QuestSteps) null !== Dx && Jx.push(Dx), Jx.push(...null !== ox && void 0 !== ox ? ox : [], ...null !== ix && void 0 !== ix ? ix : []);
              xx.baf2QuestReward && Jx.push(xx.baf2QuestReward);
              const tx = null === (Ox = xx.baf2QuestSide) || void 0 === Ox ? void 0 : Ox[2][2];
              tx && Jx.push(tx), Jx.push(...null !== (rx = null === (Kx = xx.baf2QuestSide) || void 0 === Kx ? void 0 : Kx[2][8]) && void 0 !== rx ? rx : [], ...null !== (hx = null === (cx = xx.baf2QuestSide) || void 0 === cx ? void 0 : cx[2][9]) && void 0 !== hx ? hx : []);
              for (const [Dx] of null !== (Sx = xx.baf2QuestAlso) && void 0 !== Sx ? Sx : []) {
                var Sx;
                Jx.push(Dx)
              }
              return Hx(Jx)
            }(xx, Tx)), vA(xx.baf2QuestTier)
          } else if ("baf2Route" === xx) ! function(xx, Hx) {
            let {
              baf2RouteCells: Ox,
              baf2RouteInto: rx
            } = Hx;
            0 !== Ox.length && rx ? xx.setRouteChevrons({
              cells: Ox.map(((xx, Hx) => {
                const [Kx, , hx] = function(xx, Hx, Ox) {
                  const rx = Ox + 1 < xx.length ? xx[Ox + 1] : Hx;
                  return [rx[0] - xx[Ox][0], 0, rx[2] - xx[Ox][2]]
                }(Ox, rx, Hx);
                return {
                  pos: xx,
                  way: [Kx, hx]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : xx.setRouteChevrons(null)
          }(Nx, Hx);
          else if ("baf2QuestBook" === xx) ax.setBook(Hx);
          else if ("baf2Stalls" === xx) Xx.set(Hx.baf2StallCells);
          else if (xx === jO.q) jx.onMoves(Hx);
          else if (xx === jO.i) jx.onLines(Hx);
          else if ("baf2Labels" === xx) dx.xA(Hx);
          else if ("baf2DropMap" === xx) aH({
            kind: "dropMap",
            dropMap: Hx
          }), (0, NK.z)();
          else if ("baf2Islands" === xx) {
            var Cx, xH;
            const xx = Hx;
            if (Ax.syncIslandEdits(xx.baf2IslandsAnswered), !xx.baf2IslandsOpen && "islands" !== (null === (Cx = Jx.get()) || void 0 === Cx ? void 0 : Cx.kind)) return;
            if (xx.baf2IslandsOpen) {
              var HH, OH;
              const Hx = AK.b.get("openEverythingMenuName"),
                Ox = Ax.sent() >= jH,
                rx = "other" !== (XH = {
                  askedAtMs: IH,
                  askSent: Ox,
                  reaskedAtMs: NH,
                  nowMs: Date.now(),
                  panel: null !== (HH = null === (OH = Jx.get()) || void 0 === OH ? void 0 : OH.kind) && void 0 !== HH ? HH : null,
                  inGameMenu: AK.b.get("openInGameMenuName"),
                  everythingMenu: null === Hx ? null : Hx === oO.m.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== xx.baf2IslandsFocusInvite
                }).everythingMenu && (!!XH.focusInvite || "islands" === XH.panel && "clientGame" === XH.inGameMenu || !(XH.nowMs - XH.reaskedAtMs < YS) && (XH.askSent && XH.nowMs - XH.askedAtMs < YS ? "core" === XH.panel && "clientGame" === XH.inGameMenu && null === XH.everythingMenu : "shop" === XH.everythingMenu || null === XH.inGameMenu));
              if (Ox && (IH = -1 / 0), NH = -1 / 0, !rx) return void fH()
            }
            const Ox = (KH = xx.baf2IslandsOpen, hH = "islands" === (null === (xH = Jx.get()) || void 0 === xH ? void 0 : xH.kind), DH = AH, oH = Date.now(), KH && !hH && oH - DH < YS);
            aH({
              kind: "islands",
              islands: xx,
              arrivedAtMs: Date.now(),
              backToCore: FS(Jx.get())
            }), Ox && (AH = -1 / 0, NH = Date.now(), Ax.send(Zx)), xx.baf2IslandsOpen && ("clientGame" !== AK.b.get("openInGameMenuName") && (0, fK.d)(), (0, NK.z)())
          } else if ("baf2CoopTransfer" === xx) {
            var rH;
            const xx = Hx;
            xx.baf2TransferOn ? (aH({
              kind: "transfer",
              transfer: xx,
              arrivedAtMs: Date.now()
            }), (0, NK.z)()) : "transfer" === (null === (rH = Jx.get()) || void 0 === rH ? void 0 : rH.kind) && (0, NK.k)()
          } else "baf2IslandLeft" === xx ? (Wx.dropHeld(), null !== Jx.get() && PH(), "inventory" === AK.b.get("openInGameMenuName") && (0, fK.d)()) : "baf2Arc" === xx ? cH.xA(Nx, Hx) : "baf2Blade" === xx ? JH.onBlade(Nx, Hx) : "baf2JetFlame" === xx ? tH.xA(Nx, Hx) : "baf2GearPower" === xx && SH.xA(Hx);
          var KH, hH, DH, oH, XH
        }
      };
      return YH
    }
  },
  40827: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      e: () => Jx
    });
    var rx = Ox(409),
      Kx = Ox(35985),
      hx = Ox(4787);

    function cx(xx) {
      const Hx = (0, hx.e)(xx);
      return (0, rx.$b)(xx, void 0 === Hx ? void 0 : (0, Kx.displayNameOf)(Hx))
    }

    function Jx(xx, Hx) {
      return xx(cx(Hx))
    }
  },
  40866: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox) {
      const rx = new Set,
        Kx = new ResizeObserver(Ox),
        hx = () => {
          const Hx = new Set(document.querySelectorAll(xx));
          let hx = !1;
          for (const xx of rx) Hx.has(xx) || (Kx.unobserve(xx), rx.delete(xx), hx = !0);
          for (const xx of Hx) rx.has(xx) || (Kx.observe(xx), cx.observe(xx, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), rx.add(xx));
          hx && Ox()
        },
        cx = new MutationObserver((Hx => {
          Hx.some((xx => "attributes" === xx.type)) && Ox(), Hx.some((Hx => function(xx, Hx, Ox) {
            if ("childList" !== xx.type) return !1;
            for (const rx of xx.addedNodes)
              if (rx instanceof Element && (rx.matches(Hx) || rx.querySelector(Hx))) return !0;
            for (const rx of xx.removedNodes)
              if (rx instanceof Element)
                for (const xx of Ox)
                  if (rx.contains(xx)) return !0;
            return !1
          }(Hx, xx, rx))) && hx()
        }));
      cx.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Jx of Hx) Kx.observe(Jx);
      return window.addEventListener("resize", Ox), hx(), Ox(), () => {
        Kx.disconnect(), cx.disconnect(), window.removeEventListener("resize", Ox)
      }
    }
    Ox.d(Hx, {
      d: () => rx
    })
  },
  40846: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx
    });
    var rx = Ox(40841);
    const Kx = 5,
      hx = [0, 0, 0],
      cx = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Jx(xx, Hx, Ox, Jx, tx, Sx) {
      let [Dx, ox, ix] = Jx;
      const Xx = (Dx + .5 - Ox[0]) ** 2 + (ox - Ox[1]) ** 2 + (ix + .5 - Ox[2]) ** 2;
      let Ix = null;
      Xx <= Sx ** 2 && (hx[0] = Dx + .5, hx[1] = ox + tx, hx[2] = ix + .5, Ix = Hx.projectWorldPosToViewport(hx));
      const jx = null !== Ix && Ix.x > -Kx && Ix.x < 100 + Kx && Ix.y > -Kx && Ix.y < 100 + Kx;
      return (0, rx.f)(xx, !jx), jx ? (cx.x = Ix.x, cx.y = Ix.y, cx.distSq = Xx, cx) : null
    }
  },
  40834: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx,
      e: () => Jx,
      g: () => cx
    });
    var rx = Ox(893);
    const Kx = "(max-height: 420px), (max-width: 650px)";

    function hx() {
      return (0, rx.b)(Kx)
    }

    function cx(xx) {
      return (0, rx.j)(Kx, xx)
    }

    function Jx() {
      return (0, rx.f)(Kx)
    }
  },
  40841: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      f: () => hx
    });
    const rx = new WeakMap;

    function Kx(xx) {
      let Hx = rx.get(xx);
      return Hx || (Hx = {
        hidden: xx.hidden,
        x: NaN,
        y: NaN
      }, rx.set(xx, Hx)), Hx
    }

    function hx(xx, Hx) {
      const Ox = Kx(xx);
      Ox.hidden !== Hx && (Ox.hidden = Hx, xx.hidden = Hx)
    }

    function cx(xx, Hx, Ox) {
      const rx = Kx(xx);
      rx.x === Hx && rx.y === Ox || (rx.x = Hx, rx.y = Ox, xx.style.translate = `${Hx}vw ${Ox}vh`)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);