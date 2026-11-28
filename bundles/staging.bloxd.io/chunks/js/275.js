export const id = 275;
export const ids = [275];
export const modules = {
  39968: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt
    });
    var dt = bt(39977);
    const qt = [0, 0, 0];
    class Kt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qt;
        this.pool = tt, this.origin = jt, this.count = 0, this.free = []
      }
      take() {
        var tt;
        const jt = null !== (tt = this.free.pop()) && void 0 !== tt ? tt : this.count++;
        return jt >= this.pool.EJ && this.pool.grow(Math.max(2 * this.pool.EJ, jt + 1)), this.hide(jt), jt
      }
      release(tt) {
        this.hide(tt), this.free.push(tt)
      }
      write(tt, jt, bt, qt) {
        const {
          records: Kt
        } = this.pool, {
          origin: Wt
        } = this, Dt = tt * dt.b;
        Kt[Dt] = jt - Wt[0], Kt[Dt + 1] = bt - Wt[1], Kt[Dt + 2] = qt - Wt[2], Kt[Dt + dt.d] = 0, this.pool.markDirty(tt)
      }
      hide(tt) {
        this.pool.records[tt * dt.b + dt.d] = 1, this.pool.markDirty(tt)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Wt {
      constructor(tt, jt, bt) {
        this.api = tt, this.model = jt, this.initialCapacity = bt, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(tt) {
        let jt = this.kinds.get(tt);
        if (void 0 === jt) {
          const bt = this.api.createInstancePool({
            ...this.model,
            item: tt
          }, this.initialCapacity);
          null === bt || void 0 === bt || bt.setOrigin(this.origin[0], this.origin[1], this.origin[2]), jt = bt && new Kt(bt, this.origin), this.kinds.set(tt, jt)
        }
        return jt
      }
      follow(tt) {
        const {
          origin: jt
        } = this;
        if (Math.abs(tt[0] - jt[0]) <= 512 && Math.abs(tt[1] - jt[1]) <= 512 && Math.abs(tt[2] - jt[2]) <= 512) return !1;
        jt[0] = Math.floor(tt[0]), jt[1] = Math.floor(tt[1]), jt[2] = Math.floor(tt[2]);
        for (const bt of this.kinds.values()) null === bt || void 0 === bt || bt.pool.setOrigin(jt[0], jt[1], jt[2]);
        return !0
      }
      commit() {
        for (const tt of this.kinds.values()) null === tt || void 0 === tt || tt.commit()
      }
      dispose() {
        for (const tt of this.kinds.values()) null === tt || void 0 === tt || tt.dispose();
        this.kinds.clear()
      }
    }
  },
  39990: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      e: () => Dt,
      f: () => Qt
    });
    const dt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      qt = [0, 1, 2, 0, 2, 3],
      Kt = [4, 5];

    function Wt(tt, jt, bt, dt, qt) {
      for (let Wt = 0; Wt < 6; Wt++) Kt.includes(Wt) === qt && Ct(tt, jt, bt, dt, Wt)
    }

    function Dt(tt, jt, bt, dt) {
      for (let qt = 0; qt < 6; qt++) Ct(tt, jt, bt, dt, qt)
    }

    function Qt(tt, jt, bt, Kt, Wt) {
      for (let Dt = 0; Dt < 6; Dt++)
        for (const Qt of [0, 1]) {
          const [Ct, Jt, Vt] = [Qt + 2, Qt + 1, (Qt + 3) % 4], pt = tt.length / 3;
          for (const [jt, qt] of [
              [Qt, Jt],
              [Ct, Jt],
              [Ct, Vt],
              [Qt, Vt]
            ])
            for (let Qt = 0; Qt < 3; Qt++) {
              const Ct = dt[3 * (4 * Dt + jt) + Qt],
                Jt = dt[3 * (4 * Dt + qt) + Qt];
              tt.push((Ct + (Jt - Ct) * Wt) * Kt / 2 + bt[Qt])
            }
          for (const tt of qt) jt.push(pt + tt)
        }
    }

    function Ct(tt, jt, bt, Kt, Wt) {
      let [Dt, Qt, Ct] = bt, [Jt, Vt, pt] = Kt;
      const It = tt.length / 3;
      for (let qt = 4 * Wt; qt < 4 * Wt + 4; qt++) tt.push(dt[3 * qt] * Jt / 2 + Dt, dt[3 * qt + 1] * Vt / 2 + Qt, dt[3 * qt + 2] * pt / 2 + Ct);
      for (const dt of qt) jt.push(It + dt)
    }
  },
  39950: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Ir
    });
    var dt = bt(44);
    const qt = [{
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
      Kt = 10;
    let Wt = !0;

    function Dt() {
      return Wt
    }

    function Qt(tt) {
      Wt = tt
    }
    const Ct = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Jt() {
      return Wt ? qt.length : Kt
    }

    function Vt(tt) {
      var jt, bt;
      return null !== (jt = null === (bt = qt[tt - 1]) || void 0 === bt ? void 0 : bt.reactorTier) && void 0 !== jt ? jt : 0
    }

    function pt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vt(tt) > 0;
      return bt && !Wt ? "hidden" : tt <= jt ? "open" : bt ? jt < 5 ? "hidden" : jt < Kt ? "teaser" : "locked" : "locked"
    }

    function It(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: dt,
        n: qt
      } = ot(tt);
      return {
        key: jt[dt],
        params: {
          [dt]: bt ? String(qt) : qt
        }
      }
    }
    const Tt = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function nt(tt, jt) {
      return Vt(tt) > 0 && jt < Kt
    }

    function ot(tt) {
      const jt = Vt(tt);
      if (jt > 0) return {
        kind: "atomic",
        n: jt,
        short: `A${jt}`
      };
      const bt = function(tt) {
        return tt >= 6 && tt <= 10 ? tt - 6 + 1 : 0
      }(tt);
      return bt > 0 ? {
        kind: "stage",
        n: bt,
        short: `S${bt}`
      } : {
        kind: "tier",
        n: tt,
        short: String(tt)
      }
    }

    function rt(tt) {
      return qt[Math.max(1, Math.min(tt, qt.length)) - 1]
    }

    function it(tt, jt) {
      return tt < jt ? function(tt) {
        var jt;
        return null !== (jt = qt[tt]) && void 0 !== jt ? jt : null
      }(tt) : null
    }
    const Rt = "baf2coresubmit",
      zt = "baf2corebankpause",
      lt = "baf2coredeposit",
      Bt = "baf2corechargepause";

    function Yt(tt) {
      var jt;
      return null !== (jt = tt.baf2CoreOpen) && void 0 !== jt ? jt : Kt
    }
    const Nt = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function vt(tt) {
      return Nt.includes(tt)
    }
    const Ot = (tt, jt) => jt.map((jt => [jt, [tt]])),
      St = Object.fromEntries([...Ot("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...Ot("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...Ot("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...Ot("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...Ot("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...Ot("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...Ot("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...Ot("Parts Bench", ["Focus Lens"]), ...Ot("Machine Bench", ["Laser", "Collider"]), ...Ot("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...Ot("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...Ot("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...Ot("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...Ot("Tool Bench", ["Mob Cage"]), ...Ot("Tool Bench", ["Pocket Terminal"]), ...Ot("Tool Bench", ["Comet Beacon"]), ...Ot("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function Mt(tt) {
      var jt;
      return null !== (jt = St[tt]) && void 0 !== jt ? jt : ["Workbench"]
    }

    function Ht(tt) {
      return Mt(tt)[0]
    }
    qt.slice(1).map(((tt, jt) => `Core Tier ${jt+2}`));
    var ct = bt(5751);
    const st = ["on", "hud", "off"];

    function mt(tt) {
      return "on" === tt
    }
    var et = bt(348);
    const Ut = "Mob Farm",
      Gt = {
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
      xt = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      ht = {
        1: 20,
        2: 60,
        3: 120
      },
      Zt = "baf2farmvoid",
      Pt = "Caged ",
      ut = " Spawner Block";

    function gt(tt) {
      return `lifeform:${(0,et.He)(tt)}`
    }

    function Xt(tt) {
      if (!tt) return null;
      if (tt.startsWith(Pt)) {
        const jt = tt.slice(6);
        return xt.includes(jt) ? jt : null
      }
      if (tt.endsWith(ut)) {
        const jt = tt.slice(0, -14);
        return void 0 !== Gt[jt] ? jt : null
      }
      return null
    }

    function Et(tt) {
      return !0 === tt.mobFarm
    }

    function Ft(tt, jt) {
      return ht[Gt[jt]] * tt.opMs / 1e3
    }
    const yt = new Map;
    const Lt = "baf2islands",
      kt = "baf2islandnew";

    function ft(tt) {
      const jt = qt.findIndex((jt => jt.unlocks.includes(tt)));
      return jt < 0 ? 1 : jt + 1
    }

    function wt(tt) {
      return Math.floor(tt).toLocaleString("en-US")
    }
    var At = bt(39880);
    const tj = "baf2terminaltake",
      jj = "baf2terminalput",
      bj = ["one", "stack", "fill"];

    function dj(tt, jt, bt) {
      return `${tj} ${tt} ${jt} ${bt}`
    }

    function qj(tt, jt, bt) {
      return `${jj} ${tt} ${jt} ${bt}`
    }

    function Kj(tt) {
      return `${jj} ${tt}`
    }
    const Wj = [
      [`${tj} `, "take"],
      [`${jj} `, "put"]
    ];

    function Dj(tt) {
      const jt = Wj.find((jt => {
        let [bt] = jt;
        return tt.startsWith(bt)
      }));
      if (!jt) return null;
      const [bt, dt] = jt, [qt, Kt, ...Wt] = tt.slice(bt.length).trim().split(" "), Dt = Number(qt);
      if (!Number.isSafeInteger(Dt) || Dt <= 0) return null;
      if ("put" === dt && void 0 === Kt) return {
        kind: "putAll",
        seq: Dt
      };
      const Qt = function(tt) {
        if (bj.includes(tt)) return tt;
        const jt = Number(tt);
        return /^\d+$/.test(tt) && Number.isSafeInteger(jt) && jt > 0 ? jt : null
      }(null !== Kt && void 0 !== Kt ? Kt : "");
      return null === Qt || 0 === Wt.length ? null : {
        kind: dt,
        seq: Dt,
        mode: Qt,
        item: Wt.join(" ")
      }
    }

    function aj(tt, jt) {
      const bt = "number" === typeof tt ? tt : "one" === tt ? 1 : "stack" === tt ? 99 : jt;
      return Math.min(jt, bt)
    }

    function Qj(tt, jt) {
      const bt = tt => "number" === typeof tt ? tt : "one" === tt ? 1 : 99;
      return "fill" === tt || "fill" === jt ? "fill" : bt(tt) + bt(jt)
    }

    function Cj(tt, jt) {
      const bt = Dj(tt),
        dt = Dj(jt),
        qt = bt && dt ? function(tt, jt) {
          return "take" === tt.kind || "take" === jt.kind ? "take" === tt.kind && "take" === jt.kind && tt.item === jt.item ? {
            ...jt,
            mode: Qj(tt.mode, jt.mode)
          } : null : "putAll" === tt.kind || "putAll" === jt.kind ? {
            kind: "putAll",
            seq: jt.seq
          } : tt.item === jt.item ? {
            ...jt,
            mode: Qj(tt.mode, jt.mode)
          } : null
        }(bt, dt) : null;
      return qt ? "putAll" === (Kt = qt).kind ? Kj(Kt.seq) : "put" === Kt.kind ? qj(Kt.seq, Kt.mode, Kt.item) : dj(Kt.seq, Kt.mode, Kt.item) : null;
      var Kt
    }
    const Jj = "baf2rx";

    function Vj(tt, jt) {
      for (var bt = arguments.length, dt = new Array(bt > 2 ? bt - 2 : 0), qt = 2; qt < bt; qt++) dt[qt - 2] = arguments[qt];
      return [Jj, tt[0], tt[1], tt[2], jt, ...dt].join(" ")
    }
    const pj = 2,
      Ij = 4,
      Tj = 8,
      nj = 16,
      oj = 32,
      rj = 64,
      ij = 128,
      Rj = 256,
      zj = 512,
      lj = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Bj = [{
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
    const Yj = "Biomass",
      Nj = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function vj(tt) {
      return {
        input: Yj,
        inputAmount: 1,
        output: tt,
        outputAmount: 1
      }
    }
    const Oj = "baf2synth",
      Sj = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      Mj = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Hj = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      cj = function(tt, jt) {
        return {
          input: tt,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: jt,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      sj = function(tt, jt) {
        return {
          ...cj(tt, jt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      mj = Mj.map((tt => sj(tt, "Biomass", 2))),
      ej = {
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
          recipes: [cj("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), cj("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), cj("Raw Gold", "Gold Grit", 2), cj("Messy Stone", "Sand"), cj("Gravel", "Sand"), cj("Raw Voltite", "Voltite Dust", 2), cj("Moonstone", "Moonstone Dust", 4), cj("Wheat Seeds", "Fertiliser"), cj("Raw Uranium", "Uranium Grit", 2), sj("Mossy Messy Stone", "Sand"), ...mj],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [cj("Iron Grit", "Iron Bar"), cj("Copper Grit", "Copper Bar"), cj("Gold Grit", "Gold Bar"), cj("Raw Iron", "Iron Bar"), cj("Raw Copper", "Copper Bar"), cj("Raw Gold", "Gold Bar"), cj("Sand", "Glass"), cj("Messy Stone", "Stone"), ...et.ad.map((tt => cj(tt, "Charcoal", 1, 4))), cj("Wheat", "Bread", 1, 2), ...Mj.map(((tt, jt) => sj(tt, Hj[jt])))],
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
          recipes: [cj("Iron Bar", "Iron Plate"), cj("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [cj("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [cj("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [cj("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), cj("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), cj("Raw Gold", "Gold Grit", 3), cj("Raw Voltite", "Voltite Dust", 3), cj("Messy Stone", "Sand", 2), cj("Gravel", "Sand", 2), cj("Moonstone", "Moonstone Dust", 6), cj("Raw Uranium", "Uranium Grit", 3), sj("Mossy Messy Stone", "Sand", 2), ...mj],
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
          table: lj
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [cj("Coal", "Diamond", 1, 24), cj("Voltite Dust", "Moonstone", 1, 12)],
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
        ...At.k
      },
      Uj = {
        Crusher: [cj("Spent Pellet", "Glow Dust"), cj("Wheat Seeds", "Biomass"), cj("Wheat", "Biomass"), cj("Dead Bush", "Biomass"), cj("Dusk Moss", "Biomass"), cj("Rotten Flesh", "Biomass"), cj("Bone", "Biomass", 2)],
        "Shatter Mill": [cj("Spent Pellet", "Glow Dust"), cj("Wheat Seeds", "Biomass"), cj("Wheat", "Biomass"), cj("Dead Bush", "Biomass"), cj("Dusk Moss", "Biomass"), cj("Rotten Flesh", "Biomass"), cj("Bone", "Biomass", 2), ...et.ad.map((tt => cj(tt, "Biomass")))],
        Smelter: [cj("Biomass", "Fertiliser", 2)],
        Press: [cj("Coal", "Graphite", 1, 4)]
      },
      Gj = "Power Coupler",
      xj = "Advanced Coupler",
      hj = "Nova Coupler",
      Zj = [{
        item: Gj,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: xj,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: hj,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const Pj = new Map;

    function uj(tt) {
      var jt, bt;
      return null !== (jt = null !== (bt = tt.fuelSlot) && void 0 !== bt ? bt : tt.couplerSlot) && void 0 !== jt ? jt : null
    }

    function gj(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!tt.couplable) throw new Error(`${tt.kind} takes no Power Coupler`);
      let bt = Pj.get(tt);
      bt || (bt = [], Pj.set(tt, bt));
      let dt = bt[jt];
      if (!dt) {
        var qt;
        const {
          divisor: Kt,
          powerPerS: Wt
        } = Zj[jt - 1], Dt = tt.opMs / Kt, Qt = void 0 !== tt.fluidMade || void 0 !== tt.cryoMade ? tt.powerPerOp : Wt * Dt / 1e3;
        dt = {
          ...tt,
          fuelSlot: null,
          couplerSlot: null !== (qt = uj(tt)) && void 0 !== qt ? qt : void 0,
          opMs: Dt,
          powerPerOp: Qt,
          coupled: !0
        }, jt > 1 && (dt = {
          ...dt,
          couplerLevel: jt
        }), bt[jt] = dt
      }
      return dt
    }
    const Xj = new Map;
    const Ej = new Map;

    function Fj(tt, jt) {
      if (null === jt || (bt = jt, !Nj.includes(bt))) return tt;
      var bt;
      let dt = Ej.get(jt);
      return dt || (dt = {
        ...tt,
        recipes: [vj(jt)]
      }, Ej.set(jt, dt)), dt
    }

    function yj(tt) {
      return !0 === tt.synth
    }
    const Lj = (tt, jt, bt, dt) => ({
        output: tt,
        outputAmount: jt,
        tier: bt,
        inputs: dt.map((tt => {
          let [jt, bt] = tt;
          return {
            item: jt,
            amount: bt
          }
        }))
      }),
      kj = Object.fromEntries([Lj("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), Lj("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), Lj("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Lj("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), Lj("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), Lj("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), Lj("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), Lj("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), Lj("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), Lj("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), Lj("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), Lj("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), Lj("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), Lj("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), Lj("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Lj("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), Lj("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Lj("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), Lj("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Lj("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), Lj("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), Lj("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), Lj("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), Lj("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), Lj("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), Lj("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), Lj("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), Lj("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), Lj("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), Lj("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((tt => [tt.output, tt]))),
      fj = new Map;

    function wj(tt, jt) {
      let bt = ej[tt];
      if (jt.atomic && (bt = function(tt) {
          const jt = Uj[tt.kind];
          if (!jt) return tt;
          let bt = Xj.get(tt.kind);
          if (!bt) {
            const dt = new Set(jt.map((tt => tt.input))),
              qt = tt.recipes.filter((tt => !dt.has(tt.input)));
            bt = {
              ...tt,
              recipes: [...qt, ...jt]
            }, Xj.set(tt.kind, bt)
          }
          return bt
        }(bt)), bt.synth) return Fj(bt, jt.taught);
      if (jt.coupled && bt.couplable) return gj(bt, jt.level);
      const dt = bt.inputSlots && null !== jt.taught ? kj[jt.taught] : void 0;
      if (!dt) return bt;
      const qt = `${tt}|${dt.output}`;
      let Kt = fj.get(qt);
      return Kt || (Kt = {
        ...bt,
        bench: dt
      }, fj.set(qt, Kt)), Kt
    }
    const Aj = ["Diamond", "Moonstone"];

    function tb(tt) {
      return new Set(tt.flatMap((tt => tt.bonus ? [tt.output, tt.bonus.item] : [tt.output])).filter((tt => !Aj.includes(tt))))
    }
    const jb = Object.values(ej).flatMap((tt => tt.recipes));
    tb(jb.filter((tt => !0 !== tt.nuclear))), tb([...jb.filter((tt => !0 === tt.nuclear)), ...Object.values(Uj).flat()]);

    function bb(tt) {
      return null === tt.inputSlot && void 0 === tt.inputSlots && void 0 === tt.powerMade && void 0 === tt.fluidMade && !tt.treeCutter && void 0 === tt.table
    }

    function db(tt) {
      return !0 === tt.treeCutter
    }
    const qb = ["Voltite Cell"];

    function Kb(tt) {
      var jt, bt;
      return null !== (jt = null === (bt = tt.fuels) || void 0 === bt ? void 0 : bt.some((tt => qb.includes(tt)))) && void 0 !== jt && jt
    }
    const Wb = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(et.ad.map((tt => [tt, 8e3]))),
        ...Object.fromEntries(et.Ed.map((tt => [tt, 2e3]))),
        "Voltite Cell": 12e4
      },
      Db = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      ab = {
        "Uranium Deposit": 4e3
      };

    function Qb(tt) {
      var jt;
      return null !== (jt = Object.keys(Db).find((jt => Db[jt] === tt))) && void 0 !== jt ? jt : null
    }

    function Cb(tt) {
      return Sj.includes(tt)
    }

    function Jb(tt) {
      return !0 !== tt.nuclear || Dt()
    }
    var Vb = bt(331);
    var pb = bt(5830),
      Ib = bt(5762),
      Tb = bt(5835),
      nb = bt(5821);
    const ob = "Reactor Controller",
      rb = "Reactor Port",
      ib = "Battery Cell",
      Rb = ["fuel", "water", "waste"],
      zb = {
        fuel: rb,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      lb = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      Bb = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Yb = "Reactor Frame",
      Nb = "Reactor Glass",
      vb = {
        edge: [Yb],
        cap: [Nb, rb],
        wall: [Nb, rb],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [ob]
      },
      Ob = {
        edge: [ib],
        cap: [ib],
        wall: [ib],
        inside: [ib],
        ctrl: [ib]
      },
      Sb = ["edge", "cap", "wall", "inside"],
      Mb = ["Reactor Slag"];

    function Hb(tt) {
      return Mb.includes(cb(tt))
    }

    function cb(tt) {
      const jt = tt.indexOf("|");
      return jt < 0 ? tt : tt.slice(0, jt)
    }

    function sb(tt) {
      return cb(tt) === ob ? "reactor" : null
    }

    function mb(tt) {
      return cb(tt) !== rb ? null : tt.endsWith("|Water") ? "water" : tt.endsWith("|Waste") ? "waste" : "fuel"
    }

    function eb(tt) {
      const jt = mb(tt);
      return null === jt ? null : xb(zb[Rb[(Rb.indexOf(jt) + 1) % Rb.length]], function(tt) {
        return tt.includes(Ub)
      }(tt))
    }
    const Ub = "|meta|rot1|Formed",
      Gb = new Set([Yb, Nb, rb]);

    function xb(tt, jt) {
      var bt;
      const dt = cb(tt);
      if (!Gb.has(dt)) return tt;
      if (dt !== rb) return jt ? dt + Ub : dt;
      const qt = null !== (bt = mb(tt)) && void 0 !== bt ? bt : "fuel";
      return jt ? "fuel" === qt ? dt + Ub : `${dt}${Ub}|${"water"===qt?"Water":"Waste"}` : zb[qt]
    }

    function hb(tt, jt) {
      const bt = qd(tt, jt);
      if ("Air" === bt) return !1;
      const dt = "reactor" === tt ? vb : Ob;
      return Sb.some((tt => dt[tt].includes(bt))) || "reactor" === tt && Mb.includes(bt)
    }

    function Zb(tt) {
      return Bb[tt]
    }

    function Pb(tt) {
      var jt;
      return null !== (jt = lb[tt]) && void 0 !== jt ? jt : lb[1]
    }

    function ub(tt) {
      const [jt, , bt] = Pb(tt);
      return [bt, 0, -jt]
    }

    function gb(tt, jt, bt, dt, qt, Kt) {
      return {
        ctrl: [tt[0], tt[1], tt[2]],
        rot: lb[jt] ? jt : 1,
        w: bt,
        h: dt,
        d: qt,
        cu: Kt[0],
        cv: Kt[1]
      }
    }

    function Xb(tt, jt) {
      return "reactor" === tt ? [Math.floor((jt - 1) / 2), 0] : [0, 0]
    }

    function Eb(tt, jt, bt, dt, qt) {
      let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt.rot;
      if (bt === tt.w && dt === tt.h && qt === tt.d && Kt === tt.rot) return tt;
      const [Wt] = Xb(jt, tt.w);
      if (tt.cu === Wt && tt.cv <= 1) return gb(tt.ctrl, Kt, bt, dt, qt, Xb(jt, bt));
      const Dt = (tt, jt) => Math.max(1, Math.min(jt, tt));
      return gb(tt.ctrl, Kt, bt, dt, qt, [Dt(tt.cu, bt - 2), 0 === tt.cv ? 0 : Dt(tt.cv, dt - 2)])
    }
    const Fb = 11,
      yb = 2 * Fb + 1;
    new Uint8Array(yb * yb * yb);

    function Lb(tt) {
      return tt.w * tt.h * tt.d
    }

    function kb(tt) {
      const jt = ub(tt.rot);
      return [tt.ctrl[0] - jt[0] * tt.cu, tt.ctrl[1] - tt.cv, tt.ctrl[2] - jt[2] * tt.cu]
    }

    function fb(tt) {
      return tt.cv * tt.d * tt.w + tt.cu
    }

    function wb(tt, jt) {
      const bt = jt % tt.w,
        dt = Math.floor(jt / tt.w) % tt.d;
      return [bt, Math.floor(jt / (tt.w * tt.d)), dt]
    }

    function Ab(tt, jt) {
      const [bt, dt, qt] = wb(tt, jt), Kt = kb(tt), Wt = Pb(tt.rot), Dt = ub(tt.rot);
      return [Kt[0] + Dt[0] * bt - Wt[0] * qt, Kt[1] + dt, Kt[2] + Dt[2] * bt - Wt[2] * qt]
    }

    function td(tt, jt) {
      const bt = kb(tt),
        dt = Pb(tt.rot),
        qt = ub(tt.rot),
        Kt = jt[0] - bt[0],
        Wt = jt[2] - bt[2],
        Dt = Kt * qt[0] + Wt * qt[2],
        Qt = -(Kt * dt[0] + Wt * dt[2]),
        Ct = jt[1] - bt[1];
      return Dt < 0 || Dt >= tt.w || Ct < 0 || Ct >= tt.h || Qt < 0 || Qt >= tt.d ? -1 : (Ct * tt.d + Qt) * tt.w + Dt
    }

    function jd(tt, jt) {
      if (jt === fb(tt)) return "ctrl";
      const [bt, dt, qt] = wb(tt, jt), Kt = 0 === dt || dt === tt.h - 1, Wt = Number(0 === bt || bt === tt.w - 1) + Number(Kt) + Number(0 === qt || qt === tt.d - 1);
      return Wt >= 2 ? "edge" : 1 === Wt ? Kt ? "cap" : "wall" : "inside"
    }

    function bd(tt, jt) {
      const [bt, dt, qt] = wb(tt, jt);
      return 0 === bt || bt === tt.w - 1 || 0 === dt || dt === tt.h - 1 || 0 === qt || qt === tt.d - 1 ? -1 : ((dt - 1) * (tt.d - 2) + (qt - 1)) * (tt.w - 2) + (bt - 1)
    }

    function dd(tt, jt) {
      const bt = tt.w - 2,
        dt = tt.d - 2,
        qt = jt % bt + 1,
        Kt = Math.floor(jt / bt) % dt + 1;
      return ((Math.floor(jt / (bt * dt)) + 1) * tt.d + Kt) * tt.w + qt
    }

    function qd(tt, jt) {
      const bt = cb(jt);
      return "reactor" === tt && bt === ob ? Yb : bt
    }

    function Kd(tt, jt, bt) {
      const dt = "ctrl" === jt ? cb(bt) : qd(tt, bt);
      return ("reactor" === tt ? vb : Ob)[jt].includes(dt) ? "ok" : "Air" === dt ? "missing" : hb(tt, bt) ? "wrong" : "blocked"
    }

    function Wd(tt, jt) {
      return "battery" === tt ? ib : "inside" === jt ? null : function(tt, jt) {
        if ("inside" === jt || "ctrl" === jt || "battery" === tt) return null;
        return "edge" === jt ? Yb : Nb
      }(tt, jt)
    }
    const Dd = {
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
      Qd = "Collider",
      Cd = "Laser",
      Jd = "Star Alloy",
      Vd = "Glow Dust",
      pd = [Qd, "_Collider Focus"];

    function Id(tt) {
      return pd.indexOf(cb(tt))
    }

    function Td(tt) {
      return cb(tt) === Cd
    }

    function nd(tt) {
      return [
        [tt[0], tt[1], tt[2]],
        [tt[0], tt[1] + 1, tt[2]]
      ]
    }
    const od = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function rd(tt, jt, bt) {
      const dt = od[jt];
      return [tt[0] + dt[0] * bt, tt[1], tt[2] + dt[2] * bt]
    }

    function Rd(tt, jt) {
      if (jt[1] !== tt[1]) return null;
      const bt = jt[0] - tt[0],
        dt = jt[2] - tt[2];
      if (0 !== bt === (0 !== dt)) return null;
      const qt = Math.abs(bt + dt);
      if (qt > Dd.LASER_D) return null;
      return {
        dir: dt < 0 ? 0 : bt > 0 ? 1 : dt > 0 ? 2 : 3,
        OW: qt
      }
    }

    function zd(tt, jt, bt) {
      const dt = jt => Math.abs(tt[0] - jt[0]) <= 1 && Math.abs(tt[1] - jt[1]) <= 1;
      return dt(jt) || dt(bt)
    }

    function ld(tt, jt) {
      return function(tt, jt, bt, dt) {
        return [0, 1, 2, 3].map((qt => {
          for (let Kt = 1; Kt <= Dd.LASER_D; Kt++) {
            const Wt = rd(tt, qt, Kt);
            if (zd([Wt[0], Wt[2]], jt, bt) || !dt(Wt)) return !1
          }
          return !0
        }))
      }(nd(tt)[1], jt.spawnXZ, jt.coreXZ, (tt => tt[1] >= pb.p && tt[1] < pb.p + pb.q && tt[0] >= jt.minXZ[0] && tt[0] <= jt.maxXZ[0] && tt[2] >= jt.minXZ[1] && tt[2] <= jt.maxXZ[1]))
    }
    const Bd = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Yd(tt) {
      return Math.max(48 + 16 * tt, rt(tt).machineAllowance)
    }
    const Nd = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function vd(tt) {
      const jt = tt.split("|")[0];
      return Nd.includes(jt) ? "Solar Panel" : jt === Tb.c ? "Fluid Pipe" : Id(jt) >= 0 ? "Collider" : (bt = jt, Bd.includes(bt) ? jt : null);
      var bt
    }
    const Od = "buildAFactory2Game:solarPanelDescription";
    const Sd = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Md(tt, jt) {
      var bt;
      return null !== (bt = Sd.find((bt => {
        var dt;
        return (null !== (dt = tt.level(bt)) && void 0 !== dt ? dt : 0) >= jt
      }))) && void 0 !== bt ? bt : null
    }
    const Hd = "buildAFactory2Game:";
    let cd = null;
    const sd = {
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
      md = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      ed = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Ud = {
        "Loot Chest": `${Hd}lookRuinChestName`
      };

    function Gd(tt, jt) {
      var bt, dt, qt;
      let Kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jt;
      if ("Solar Panel" === vd(jt)) return {
        name: (0, et.Ne)(tt.displayName("Solar Panel")),
        detail: Od,
        detailItem: null
      };
      const Wt = jt.endsWith(" Ore"),
        Qt = (cd ??= new Set([...Object.keys((0, Ib.i)()), ...Object.keys((0, Tb.s)())].map((tt => tt.split("|")[0]))), cd).has(jt),
        Ct = Wt || Qt ? null : function(tt) {
          var jt;
          return tt.endsWith(" Log") && !tt.startsWith("Barkless ") ? "lookLog" : tt.endsWith(" Sapling") ? "lookSapling" : tt.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (jt = sd[tt]) && void 0 !== jt ? jt : null
        }(jt);
      if (!tt.isBlock(jt) || !Wt && !Qt && null === Ct) return null;
      const Jt = null !== (bt = Ud[jt]) && void 0 !== bt ? bt : (0, et.$b)(jt, null !== (dt = tt.displayName(Kt)) && void 0 !== dt ? dt : tt.displayName(jt));
      if (null !== Ct) return {
        name: Jt,
        detail: `${Hd}${Ct}`,
        detailItem: null
      };
      const Vt = null !== (qt = md[jt]) && void 0 !== qt ? qt : Dt() ? ed[jt] : void 0;
      if (Qt && void 0 !== Vt) return {
        name: Jt,
        detail: `${Hd}${Vt}`,
        detailItem: null
      };
      const pt = Db[jt];
      if (void 0 !== pt) return {
        name: Jt,
        detail: `${Hd}lookDeposit`,
        detailItem: (0, et.$b)(pt, tt.displayName(pt))
      };
      const It = tt.harvestLevel(jt);
      if (Wt && "rock" === tt.harvestType(jt) && 0 !== It) {
        const jt = Md(tt, null !== It && void 0 !== It ? It : 0);
        if (jt === Sd[0]) return {
          name: Jt,
          detail: `${Hd}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== jt) return {
          name: Jt,
          detail: `${Hd}lookPickaxe`,
          detailItem: (0, et.$b)(jt, tt.displayName(jt))
        }
      }
      return {
        name: Jt,
        detail: (0, et.Ne)(tt.description(jt)),
        detailItem: null
      }
    }

    function xd(tt) {
      return tt < pb.p - 24
    }
    const hd = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Zd = "Wrench",
      Pd = "Nova Wrench";

    function ud(tt) {
      return tt === Zd || tt === Pd
    }
    const gd = [...pb.O, "Belt Lift", "Belt Drop"];
    const Xd = ["Belt Lift", "Belt Drop"],
      Ed = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function Fd(tt) {
      return tt.split("|")[0]
    }

    function yd(tt) {
      const jt = /\|rot(\d)/.exec(tt);
      return jt ? Number(jt[1]) : 1
    }

    function Ld(tt) {
      return tt % 4 + 1
    }

    function kd(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === jt && "" === bt ? tt : `${tt}|meta|rot${jt}${bt}`
    }

    function fd(tt) {
      return Fd(tt) === pb.B ? (0, pb.W)(tt) ? "gateRight" : "gateLeft" : (0, pb.bb)(tt)
    }

    function wd(tt) {
      const jt = Fd(tt),
        bt = yd(tt);
      if (pb.O.includes(jt)) return (0, pb.R)(jt, Ld(bt), null);
      if (jt === pb.i) return (0, pb.hb)(Ld(bt), (0, pb._)(tt));
      if (jt === pb.C) {
        const dt = Ed[(0, pb.bb)(tt)];
        return null === dt ? kd(jt, Ld(bt)) : kd(jt, bt, pb.G[dt])
      }
      return jt === pb.B ? (0, pb.W)(tt) ? kd(jt, Ld(bt)) : kd(jt, bt, pb.n) : nb.d.includes(jt) && !Xd.includes(jt) || Cb(jt) ? kd(jt, Ld(bt)) : null
    }

    function Ad(tt) {
      return nb.d.includes(tt) || Cb(tt) || null !== vd(tt)
    }

    function tq(tt) {
      return "Solar Panel" === vd(tt)
    }
    const jq = "buildAFactory2Game:",
      bq = {
        leftFront: `${jq}lookSplitDetail_leftFront`,
        frontRight: `${jq}lookSplitDetail_frontRight`,
        gateRight: `${jq}lookGateDetail_gateRight`
      };

    function dq(tt, jt) {
      var bt;
      let dt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const qt = fd(tt),
        Kt = null === qt ? null : `${jq}${qt.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${qt}`,
        Wt = null === qt ? null : null !== (bt = bq[qt]) && void 0 !== bt ? bt : null;
      if (ud(jt) && dt) {
        const bt = Fd(tt);
        return jt === Pd && Dt() && function(tt) {
          return gd.includes(Fd(tt))
        }(tt) ? {
          mode: Kt,
          detail: Wt,
          next: `${jq}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Kt,
          detail: Wt,
          next: Ad(bt) && !tq(bt) ? `${jq}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const Qt = ud(jt) ? wd(tt) : null;
      if (null === Qt) return {
        mode: Kt,
        detail: Wt,
        next: null,
        nextState: null
      };
      const Ct = fd(Qt);
      return null === Ct || yd(Qt) !== yd(tt) ? {
        mode: Kt,
        detail: Wt,
        next: `${jq}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Kt,
        detail: Wt,
        next: `${jq}lookWrenchNext`,
        nextState: `${jq}lookWrenchState_${Ct}`
      }
    }
    const qq = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Kq = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Wq(tt) {
      return [0, 1, 2, 3].map((jt => 0 !== (tt & 1 << jt)))
    }

    function Dq(tt) {
      const jt = [];
      for (let bt = 8; bt + 2 < tt.length; bt += 3) jt.push([tt[bt], tt[bt + 1], tt[bt + 2]]);
      return {
        focus: [tt[0], tt[1], tt[2]],
        lasers: Wq(tt[3]),
        open: Wq(tt[4]),
        live: Wq(tt[5]),
        on: 1 === tt[6],
        state: Kq[tt[7]],
        blockers: jt
      }
    }
    const aq = "Arc Caster",
      Qq = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Cq = (Object.values(Qq), "Jet Chestplate"),
      Jq = "Nova Jet Chestplate",
      Vq = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      pq = Object.values(Vq);

    function Iq(tt, jt, bt) {
      return Math.min(function(tt) {
        return Dt() && Vt(tt) >= 5 ? 20 : 10
      }(bt), Math.floor(function(tt, jt) {
        return Math.max(0, tt) + (Dt() ? Math.max(0, jt) : 0)
      }(tt, jt) / 5))
    }

    function Tq(tt, jt, bt) {
      const dt = Iq(jt, bt, tt),
        qt = Vt(tt),
        Kt = (qt >= 3 ? 55 : qt >= 1 ? 50 : tt >= 8 ? 45 : 30) + dt,
        Wt = Math.max(100 + dt, 2 * Kt);
      return {
        arcDamage: Kt,
        arcPierce: tt >= 7 ? 2 : 1,
        arcChain: tt >= 10,
        barrierMax: (qt >= 4 ? 100 : qt >= 2 ? 90 : tt >= 9 ? 80 : tt >= 6 ? 60 : 40) + 5 * dt,
        barrierRegenPerS: qt >= 5 ? 20 : tt >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * dt,
        novaShieldRegenPerS: 32,
        bladeDamage: Wt,
        bladePunch: Math.round(.5 * Wt),
        forgeRank: dt
      }
    }
    const nq = {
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
    var oq = bt(38274),
      rq = bt(3406),
      iq = bt(3398),
      Rq = bt(16),
      zq = bt(1745),
      lq = bt(1116),
      Bq = bt.n(lq);

    function Yq(tt) {
      return !0 === tt.field
    }
    const Nq = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function vq(tt) {
      return Nq.has(tt) ? `buildAFactory2Game:itemPlural_${(0,et.He)(tt)}` : null
    }
    var Oq = bt(1204),
      Sq = bt(1434),
      Mq = bt(2051),
      Hq = bt(2037),
      cq = bt(1499),
      sq = bt(38267),
      mq = bt(19),
      eq = bt(38262);
    const Uq = "baf2QuestView",
      Gq = "baf2PlayerY",
      xq = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class hq {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = tt, this.view = {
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
      set(tt, jt) {
        var bt, dt, qt, Kt, Wt, Dt, Qt, Ct;
        const Jt = JSON.stringify(tt.baf2QuestName) === JSON.stringify(this.view.name),
          Vt = new Set(this.view.rows.filter((tt => tt.done)).map((tt => tt.id))),
          pt = new Set(this.view.rows.filter((tt => tt.justFinished)).map((tt => tt.id))),
          It = tt.baf2QuestSide,
          Tt = null !== It && !0 === tt.baf2QuestSideFocus;
        let nt = !1,
          ot = 0;
        const rt = tt.baf2QuestSteps.map((tt => {
            const jt = yq(tt, xq.has(tt[0]) ? tt[0] : "" + ot++),
              bt = Jt && jt.done && !Vt.has(jt.id);
            return jt.justFinished = bt || Jt && jt.done && pt.has(jt.id), nt ||= bt, jt
          })),
          it = Fq(rt);
        it >= 0 && !Tt && (rt[it].current = !0);
        const Rt = !Jt && null !== tt.baf2QuestName,
          zt = JSON.stringify(It && [It[0], It[1]]),
          lt = zt === JSON.stringify(null !== (bt = null === (dt = this.view.side) || void 0 === dt ? void 0 : dt.name) && void 0 !== bt ? bt : null),
          Bt = null !== It && !this.sidesSeen.has(zt);
        Bt && this.sidesSeen.add(zt), this.serverTutorial = null !== (qt = tt.baf2QuestTutorial) && void 0 !== qt ? qt : "on", (null !== (Kt = tt.baf2QuestTutorialSeq) && void 0 !== Kt ? Kt : 0) >= this.pickSeq && this.endPick();
        const Yt = !Jt || !lt || tt.baf2QuestTier !== this.view.tier;
        this.view = {
          name: tt.baf2QuestName,
          rows: rt,
          reward: tt.baf2QuestReward,
          goal: tt.baf2QuestGoal,
          pulse: this.view.pulse + (nt || Rt ? 1 : 0),
          itemNames: jt,
          side: It && {
            name: [It[0], It[1]],
            row: {
              ...yq(It[2], "side"),
              current: Tt
            },
            goal: null !== (Wt = It[3]) && void 0 !== Wt ? Wt : null
          },
          sideCameUpAt: Bt ? Date.now() : this.view.sideCameUpAt,
          tier: tt.baf2QuestTier,
          core: tt.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Dt = tt.baf2QuestAlso) && void 0 !== Dt ? Dt : [],
          depth: null !== (Qt = tt.baf2QuestDepth) && void 0 !== Qt ? Qt : null,
          tutorial: null !== (Ct = this.pickedTutorial) && void 0 !== Ct ? Ct : this.serverTutorial,
          tutorialKnown: !0
        }, this.kC(), nt && this.scheduleClear(), Yt && this.requestBook()
      }
      setTutorial(tt) {
        return this.endPick(), this.pickedTutorial = tt, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.kC()
        }), 1e4), this.view = {
          ...this.view,
          tutorial: tt
        }, this.kC(), this.pickSeq
      }
      onPlayerY(tt) {
        const jt = Math.floor(tt);
        jt !== this.playerY && (this.playerY = jt, this.view.depth && mq.k.kC(Gq, jt))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(tt) {
        this.view = {
          ...this.view,
          chapters: tt.baf2BookChapters
        }, this.kC()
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
            rows: this.view.rows.map((tt => tt.justFinished ? {
              ...tt,
              justFinished: !1
            } : tt))
          }, this.kC()
        }), 2400)
      }
      kC() {
        mq.k.kC(Uq, this.view, !0)
      }
    }

    function Zq(tt, jt) {
      return tt.sideCameUpAt > 0 && jt - tt.sideCameUpAt < 2400
    }

    function Pq(tt) {
      return (null === tt.name || uq(tt)) && null === tt.side && null !== tt.chapters
    }

    function uq(tt) {
      var jt;
      return "quest_forgeOngoing" === (null === (jt = tt.name) || void 0 === jt ? void 0 : jt[0])
    }

    function gq(tt) {
      return tt.filter((tt => !xq.has(tt.key)))
    }

    function Xq(tt) {
      return tt.key.startsWith("stepCraft")
    }

    function Eq(tt, jt) {
      const bt = new Set,
        dt = tt.side ? [...tt.rows, tt.side.row] : tt.rows;
      for (const Kt of dt)
        if (!Kt.done) {
          !Kt.item || jt && !Xq(Kt) || bt.add(Kt.item);
          for (const [tt, jt, dt] of null !== (qt = Kt.chips) && void 0 !== qt ? qt : []) {
            var qt;
            jt < dt && bt.add(tt)
          }
        } return bt
    }

    function Fq(tt) {
      const jt = tt.findIndex((tt => !tt.done && !tt.away));
      return jt >= 0 ? jt : tt.findIndex((tt => !tt.done))
    }

    function yq(tt, jt) {
      let [bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt] = tt;
      return {
        id: jt,
        key: bt,
        params: dt,
        item: qt,
        amount: Kt,
        total: Wt,
        done: Dt,
        chips: null !== Qt && void 0 !== Qt ? Qt : null,
        current: !1,
        away: !0 === Ct,
        madeFor: null !== Jt && void 0 !== Jt ? Jt : [],
        also: null !== Vt && void 0 !== Vt ? Vt : [],
        justFinished: !1
      }
    }
    const Lq = "baf2QuestItems",
      kq = new Set;
    let fq = new Set,
      wq = null;

    function Aq(tt) {
      const jt = mt(tt.tutorial),
        bt = jt ? Eq(tt, !0) : kq;
      "inventory" === Rq.e.get("openInGameMenuName") ? (wq = null, (0, eq.A)(bt)) : wq = bt;
      const dt = jt ? Eq(tt, !1) : kq;
      (0, sq.d)(dt, fq) || (fq = dt, mq.k.kC(Lq, fq))
    }

    function tK() {
      return (0, cq.b)(Lq, (() => fq))
    }
    var jK = bt(39955);
    const bK = [{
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

    function dK(tt, jt) {
      return [`Deposit Seed (${tt})`, {
        item: Db[`${tt} Deposit`],
        amount: jt
      }]
    }
    const qK = Object.fromEntries([dK("Coal", 8), dK("Iron", 8), dK("Copper", 8), dK("Gold", 6), dK("Voltite", 4), dK("Uranium", 4)]),
      KK = "Relay Coil",
      WK = new Map;

    function DK(tt) {
      let jt = WK.get(tt);
      if (!jt) {
        const bt = Math.max(1, tt);
        jt = bK.filter((tt => {
          var jt;
          return bt >= tt.fromTier && bt <= (null !== (jt = tt.untilTier) && void 0 !== jt ? jt : 1 / 0)
        })).map((tt => tt.later && bt >= tt.later.tier ? {
          ...tt,
          weight: tt.later.weight
        } : tt)), WK.set(tt, jt)
      }
      return jt
    }

    function aK(tt) {
      return DK(tt).some((tt => {
        let {
          item: jt
        } = tt;
        return jt === KK
      }))
    }

    function QK(tt) {
      return tt.startsWith("Deposit Seed (")
    }

    function CK(tt, jt) {
      const bt = DK(tt);
      return jt ? bt.filter((tt => jt(tt.item))) : bt
    }

    function JK(tt) {
      return tt.reduce(((tt, jt) => tt + jt.weight), 0)
    }

    function VK(tt, jt) {
      const bt = CK(tt, jt),
        dt = JK(bt);
      return bt.map((tt => ({
        find: tt,
        chance: tt.weight / dt
      })))
    }
    const pK = 6e4,
      IK = new Intl.NumberFormat("en-US");

    function TK(tt, jt) {
      const bt = tt >= 10 ? Math.round(tt) : Math.round(10 * tt) / 10;
      return 0 === bt ? "0" : `${jt}${IK.format(bt)}`
    }

    function nK(tt) {
      return tt < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? IK.format(tt) : tt < 1e6 ? `${tt<1e5?Math.floor(tt/100)/10:Math.floor(tt/1e3)}k` : Math.floor(tt / 1e5) / 10 + "M"
    }

    function oK(tt) {
      return tt < 0 ? "\u2212" + -tt : String(tt)
    }

    function rK(tt, jt) {
      const bt = Math.max(1, Math.round(jt));
      if (bt < 60) return tt("buildAFactory2Game:durationSeconds", {
        seconds: String(bt)
      });
      const dt = Math.round(bt / 60);
      if (dt < 60) return tt("buildAFactory2Game:durationMinutes", {
        minutes: String(dt)
      });
      const qt = String(Math.floor(dt / 60));
      return dt % 60 === 0 ? tt("buildAFactory2Game:durationWholeHours", {
        hours: qt
      }) : tt("buildAFactory2Game:durationHours", {
        hours: qt,
        minutes: String(dt % 60)
      })
    }
    var iK = bt(39957),
      RK = bt(1317);

    function zK(tt, jt) {
      return null !== tt && tt > jt + 1
    }

    function lK(tt) {
      const jt = 100 * tt;
      return String(jt <= 0 || jt >= 1 ? Math.round(jt) : Math.max(.1, Math.round(10 * jt) / 10))
    }

    function BK(tt) {
      let {
        item: jt,
        amount: bt
      } = tt;
      return (0, RK.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, RK.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, RK.jsx)(Mq.d, {
            itemName: jt,
            amount: 0
          })
        }), bt > 1 && (0, RK.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", bt]
        })]
      })
    }

    function YK(tt) {
      let {
        label: jt,
        names: bt
      } = tt;
      const [qt, Kt] = (0, dt.useState)(!1), Wt = bt.join(" / ");
      return (0, RK.jsxs)(RK.Fragment, {
        children: [(0, RK.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Wt,
          "aria-expanded": qt,
          onClick: () => {
            Kt(!qt)
          },
          children: jt
        }), qt && (0, RK.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Wt
        })]
      })
    }

    function NK(tt) {
      let {
        tier: jt
      } = tt;
      const {
        t: bt
      } = (0, Oq.J)(), {
        key: dt,
        params: qt
      } = It(jt, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Kt = bt(`buildAFactory2Game:${dt}`, qt);
      return (0, RK.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, RK.jsx)(Sq.d, {
          name: "lock"
        }), Kt]
      })
    }
    const vK = (0, dt.createContext)(null);

    function OK() {
      const {
        t: tt
      } = (0, Oq.J)(), jt = (0, dt.useContext)(vK);
      return (0, dt.useEffect)((() => null === jt || void 0 === jt ? void 0 : jt()), [jt]), (0, RK.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: tt("buildAFactory2Game:recipeForQuest"),
        "aria-label": tt("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function SK(tt) {
      let {
        title: jt,
        count: bt,
        children: qt,
        startOpen: Kt = !0
      } = tt;
      const {
        t: Wt
      } = (0, Oq.J)(), [Dt, Qt] = (0, dt.useState)((() => Kt && !(0, iK.d)())), [Ct, Jt] = (0, dt.useState)(0), Vt = (0, dt.useCallback)((() => (Jt((tt => tt + 1)), () => {
        Jt((tt => tt - 1))
      })), []);
      return (0, RK.jsxs)("div", {
        className: Bq()("Baf2Recipes", {
          Open: Dt
        }),
        children: [(0, RK.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            Qt(!Dt)
          },
          "aria-expanded": Dt,
          children: [Wt("buildAFactory2Game:recipesToggle", {
            title: jt,
            count: String(bt)
          }), (0, RK.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Dt ? "\u25be" : "\u25b8"
          })]
        }), Dt && (0, RK.jsxs)(vK.Provider, {
          value: Vt,
          children: [(0, RK.jsx)("ul", {
            className: "Baf2RecipeList",
            children: qt
          }), Ct > 0 && (0, RK.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, RK.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Wt("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const MK = "buildAFactory2Game:",
      HK = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const cK = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      sK = {
        "Uranium Grit": Kt,
        "Raw Uranium": Kt
      };

    function mK(tt) {
      var jt;
      return null !== (jt = sK[tt]) && void 0 !== jt ? jt : Math.max(ft(tt), cK[tt] ? ft(cK[tt]) : 1, function(tt) {
        const jt = qt.findIndex((jt => jt.cost.some((jt => jt.item === tt))));
        return jt > Kt ? jt : 1
      }(tt))
    }

    function eK(tt, jt) {
      return UK(jt) ? mK(jt) : function(tt) {
        if (HK.has(tt)) return 1;
        const jt = qt.findIndex((jt => jt.newDeposits.some((jt => {
          let {
            block: bt
          } = jt;
          return bt === tt
        }))));
        return jt < 0 ? 1 : jt + 1
      }(tt)
    }

    function UK(tt) {
      return tt in sK || Vt(mK(tt)) > 0
    }

    function GK(tt, jt) {
      return wj(tt, {
        coupled: !1,
        taught: null,
        atomic: Dt() && jt >= 11
      }).recipes
    }

    function xK(tt, jt) {
      const bt = pt(tt, jt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vt(tt) > 0);
      return "open" === bt || "locked" === bt
    }

    function hK(tt, jt) {
      return tt.map(((tt, bt) => ({
        value: tt,
        idx: bt,
        tier: jt(tt)
      }))).sort(((tt, jt) => tt.tier - jt.tier || tt.idx - jt.idx)).map((tt => {
        let {
          value: jt
        } = tt;
        return jt
      }))
    }

    function ZK(tt, jt, bt) {
      const dt = pt(tt, jt);
      if ("hidden" === dt || "open" === dt) return null;
      if ("teaser" === dt) return {
        tag: {
          translationKey: `${MK}${bt?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${MK}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const qt = It(tt, {
          tier: bt ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Kt = It(tt, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${MK}${qt.key}`,
          params: qt.params
        },
        reason: {
          translationKey: `${MK}${Kt.key}`,
          params: Kt.params
        }
      }
    }

    function PK(tt) {
      return !QK(tt)
    }

    function uK(tt) {
      let {
        seconds: jt
      } = tt;
      const {
        t: bt
      } = (0, Oq.J)();
      return (0, RK.jsx)(SK, {
        title: bt("buildAFactory2Game:recipesCuts", {
          seconds: jt
        }),
        count: 1,
        children: (0, RK.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, RK.jsx)(BK, {
            item: "Maple Sapling",
            amount: 1
          }), (0, RK.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, RK.jsx)(BK, {
            item: "Maple Log",
            amount: 1
          }), (0, RK.jsx)("span", {
            className: "Baf2RecipeName",
            children: bt("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function gK(tt) {
      let {
        fertilised: jt
      } = tt;
      const {
        t: bt
      } = (0, Oq.J)();
      return (0, RK.jsxs)(SK, {
        title: bt("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, RK.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, RK.jsx)(BK, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, RK.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, RK.jsx)(BK, {
            item: "Wheat",
            amount: 1
          }), (0, RK.jsx)(BK, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, RK.jsx)("span", {
            className: "Baf2RecipeName",
            children: bt("buildAFactory2Game:recipeField")
          })]
        }), (0, RK.jsxs)("li", {
          className: Bq()("Baf2Recipe", {
            InUse: jt
          }),
          children: [(0, RK.jsx)(BK, {
            item: "Fertiliser",
            amount: 1
          }), (0, RK.jsx)("span", {
            className: "Baf2RecipeName",
            children: bt("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function XK(tt) {
      let {
        tier: jt,
        seconds: bt
      } = tt;
      const {
        t: dt
      } = (0, Oq.J)(), qt = function(tt) {
        return tt >= 5 ? Bj : lj
      }(jt);
      return (0, RK.jsx)(SK, {
        title: dt("buildAFactory2Game:recipesBringsUp", {
          seconds: bt
        }),
        count: qt.length,
        children: qt.map((tt => {
          let {
            item: jt,
            chance: bt
          } = tt;
          return (0, RK.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, RK.jsx)(BK, {
              item: jt,
              amount: 1
            }), (0, RK.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jK.d)(dt, jt)
            }), (0, RK.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: dt("buildAFactory2Game:recipeChance", {
                percent: lK(bt)
              })
            })]
          }, jt)
        }))
      })
    }

    function EK(tt) {
      let {
        tier: jt,
        seconds: bt,
        noSeeds: dt
      } = tt;
      const {
        t: qt
      } = (0, Oq.J)(), Kt = tK(), Wt = VK(jt, dt ? PK : void 0), Dt = dt && VK(jt).length > Wt.length, Qt = aK(jt);
      return (0, RK.jsxs)(SK, {
        title: qt("buildAFactory2Game:recipesRecycles", {
          seconds: bt
        }),
        count: Wt.length,
        children: [Wt.map((tt => {
          let {
            find: jt,
            chance: bt
          } = tt;
          return (0, RK.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Kt.has(jt.item) && (0, RK.jsx)(OK, {}), (0, RK.jsx)(BK, {
              item: jt.item,
              amount: jt.amount
            }), (0, RK.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jK.d)(qt, jt.item)
            }), (0, RK.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: qt("buildAFactory2Game:recipeChance", {
                percent: lK(bt)
              })
            })]
          }, jt.item)
        })), Dt && (0, RK.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, RK.jsx)("span", {
            className: "Baf2RecipeName",
            children: qt("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), Qt && (0, RK.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, RK.jsx)("span", {
            className: "Baf2RecipeName",
            children: qt("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function FK(tt) {
      let {
        tier: jt,
        seconds: bt
      } = tt;
      const {
        t: dt
      } = (0, Oq.J)(), qt = Object.entries(qK).filter((tt => {
        let [, {
          item: bt
        }] = tt;
        return xK(mK(bt), jt, UK(bt))
      }));
      return (0, RK.jsx)(SK, {
        title: dt("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: bt
        }),
        count: qt.length,
        children: qt.map((tt => {
          let [jt, {
            item: bt,
            amount: qt
          }] = tt;
          return (0, RK.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, RK.jsx)(BK, {
              item: jt,
              amount: 1
            }), (0, RK.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, RK.jsx)(BK, {
              item: bt,
              amount: qt
            }), (0, RK.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jK.d)(dt, bt)
            })]
          }, jt)
        }))
      })
    }

    function yK(tt) {
      let {
        tier: jt,
        seconds: bt
      } = tt;
      const {
        t: dt
      } = (0, Oq.J)(), qt = tK(), Kt = hK(Object.entries(Db).filter((tt => {
        let [bt, dt] = tt;
        return xK(eK(bt, dt), jt, UK(dt))
      })), (tt => {
        let [jt, bt] = tt;
        return eK(jt, bt)
      }));
      return (0, RK.jsx)(SK, {
        title: dt("buildAFactory2Game:recipesDigs", {
          seconds: bt
        }),
        count: Kt.length,
        children: Kt.map((tt => {
          let [bt, Kt] = tt;
          const Wt = eK(bt, Kt),
            Dt = Wt > jt ? Wt : null,
            Qt = ab[bt],
            Ct = null === Dt && qt.has(Kt);
          return (0, RK.jsxs)("li", {
            className: Bq()("Baf2Recipe", {
              Locked: null !== Dt,
              Far: zK(Dt, jt)
            }),
            children: [Ct && (0, RK.jsx)(OK, {}), (0, RK.jsx)(BK, {
              item: bt,
              amount: 1
            }), (0, RK.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, RK.jsx)(BK, {
              item: Kt,
              amount: 1
            }), (0, RK.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jK.d)(dt, Kt)
            }), void 0 !== Qt && (0, RK.jsx)("span", {
              className: "Baf2RecipeMore",
              children: dt("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / Qt)
              })
            }), null !== Dt && (0, RK.jsx)(NK, {
              tier: Dt
            })]
          }, bt)
        }))
      })
    }

    function LK(tt) {
      var jt;
      let {
        def: bt,
        seconds: dt
      } = tt;
      const {
        t: qt
      } = (0, Oq.J)();
      return (0, RK.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, RK.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (jt = bt.fuels) && void 0 !== jt ? jt : []).map((tt => (0, RK.jsx)(BK, {
            item: tt,
            amount: 1
          }, tt))), (0, RK.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, RK.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, RK.jsx)(Sq.d, {
              name: "bolt"
            }), qt("buildAFactory2Game:recipePower", {
              power: wt(bt.powerMade),
              seconds: dt
            })]
          })]
        })
      })
    }

    function kK(tt) {
      let {
        def: jt
      } = tt;
      const {
        t: bt
      } = (0, Oq.J)();
      return (0, RK.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, RK.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, RK.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, RK.jsx)(Sq.d, {
              name: "bolt"
            }), bt("buildAFactory2Game:recipeMixer", {
              cryo: TK((0, At.J)(jt, jt.cryoMade), "")
            })]
          })
        })
      })
    }

    function fK(tt) {
      let {
        def: jt
      } = tt;
      const {
        t: bt
      } = (0, Oq.J)();
      return (0, RK.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, RK.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, RK.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, RK.jsx)(Sq.d, {
              name: "bolt"
            }), bt("buildAFactory2Game:recipeCondenser", {
              power: TK((0, At.J)(jt, jt.powerPerOp), ""),
              water: TK((0, At.J)(jt, jt.fluidMade), "")
            })]
          })
        })
      })
    }

    function wK(tt) {
      let {
        kind: jt,
        def: bt,
        input: dt,
        tier: qt,
        noSeeds: Kt = !1
      } = tt;
      const Wt = String(bt.opMs / 1e3);
      return db(bt) ? (0, RK.jsx)(uK, {
        seconds: Wt
      }) : bt.field ? (0, RK.jsx)(gK, {
        fertilised: null !== dt
      }) : bt.table ? (0, RK.jsx)(XK, {
        tier: qt,
        seconds: Wt
      }) : bt.recycles ? (0, RK.jsxs)(RK.Fragment, {
        children: [(0, RK.jsx)(EK, {
          tier: qt,
          seconds: Wt,
          noSeeds: Kt
        }), (0, RK.jsx)(FK, {
          tier: qt,
          seconds: Wt
        })]
      }) : bb(bt) ? (0, RK.jsx)(yK, {
        tier: qt,
        seconds: Wt
      }) : void 0 !== bt.fluidMade ? (0, RK.jsx)(fK, {
        def: bt
      }) : void 0 !== bt.cryoMade ? (0, RK.jsx)(kK, {
        def: bt
      }) : void 0 !== bt.powerMade ? (0, RK.jsx)(LK, {
        def: bt,
        seconds: Wt
      }) : (0, RK.jsx)(AK, {
        kind: jt,
        input: dt,
        tier: qt,
        seconds: Wt
      })
    }

    function AK(tt) {
      let {
        kind: jt,
        input: bt,
        tier: dt,
        seconds: qt
      } = tt;
      const {
        t: Kt
      } = (0, Oq.J)(), Wt = tK(), Dt = hK(function(tt) {
        const jt = new Map;
        for (const qt of tt) {
          var bt, dt;
          const tt = [qt.output, qt.outputAmount, qt.inputAmount, null === (bt = qt.bonus) || void 0 === bt ? void 0 : bt.item, null === (dt = qt.bonus) || void 0 === dt ? void 0 : dt.chance].join("|"),
            Kt = jt.get(tt);
          Kt ? Kt.inputs.push(qt.input) : jt.set(tt, {
            inputs: [qt.input],
            inputAmount: qt.inputAmount,
            output: qt.output,
            outputAmount: qt.outputAmount,
            bonus: qt.bonus
          })
        }
        return [...jt.values()]
      }(GK(jt, dt).filter(Jb)), (tt => mK(tt.output))).filter((tt => xK(mK(tt.output), dt, UK(tt.output))));
      return (0, RK.jsx)(SK, {
        title: Kt("buildAFactory2Game:recipesEach", {
          seconds: qt
        }),
        count: Dt.length,
        children: Dt.map((tt => {
          const jt = null !== bt && tt.inputs.includes(bt),
            qt = tt.inputs.length > 3 ? [jt ? bt : tt.inputs[0]] : tt.inputs,
            Dt = mK(tt.output) > dt ? mK(tt.output) : null,
            Qt = null === Dt && Wt.has(tt.output);
          return (0, RK.jsxs)("li", {
            className: Bq()("Baf2Recipe", {
              InUse: jt,
              Locked: null !== Dt,
              Far: zK(Dt, dt)
            }),
            children: [Qt && (0, RK.jsx)(OK, {}), qt.map(((jt, bt) => (0, RK.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [bt > 0 && (0, RK.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, RK.jsx)(BK, {
                item: jt,
                amount: tt.inputAmount
              })]
            }, jt))), qt.length < tt.inputs.length && (0, RK.jsx)(YK, {
              label: Kt("buildAFactory2Game:recipeMore", {
                count: String(tt.inputs.length - qt.length)
              }),
              names: tt.inputs.filter((tt => !qt.includes(tt))).map((tt => (0, jK.d)(Kt, tt)))
            }), (0, RK.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, RK.jsx)(BK, {
              item: tt.output,
              amount: tt.outputAmount
            }), (0, RK.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jK.d)(Kt, tt.output)
            }), tt.bonus && (0, RK.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Kt("buildAFactory2Game:recipeBonus", {
                percent: lK(tt.bonus.chance)
              }), (0, RK.jsx)(BK, {
                item: tt.bonus.item,
                amount: 1
              })]
            }), null !== Dt && (0, RK.jsx)(NK, {
              tier: Dt
            })]
          }, `${tt.output}|${tt.inputs[0]}`)
        }))
      })
    }

    function tW(tt) {
      let {
        taught: jt,
        tier: bt
      } = tt;
      const {
        t: dt
      } = (0, Oq.J)(), qt = tK(), Kt = hK(Object.values(kj), (tt => tt.tier)).filter((tt => xK(tt.tier, bt)));
      return (0, RK.jsx)(SK, {
        title: dt("buildAFactory2Game:benchCanMake"),
        count: Kt.length,
        startOpen: !1,
        children: Kt.map((tt => {
          const Kt = tt.tier > bt,
            Wt = !Kt && qt.has(tt.output);
          return (0, RK.jsxs)("li", {
            className: Bq()("Baf2Recipe", {
              InUse: tt.output === jt,
              Locked: Kt,
              Far: zK(Kt ? tt.tier : null, bt)
            }),
            children: [Wt && (0, RK.jsx)(OK, {}), (0, RK.jsx)(BK, {
              item: tt.output,
              amount: tt.outputAmount
            }), (0, RK.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jK.d)(dt, tt.output)
            }), (0, RK.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), tt.inputs.map((tt => (0, RK.jsx)(BK, {
              item: tt.item,
              amount: tt.amount
            }, tt.item))), Kt && (0, RK.jsx)(NK, {
              tier: tt.tier
            })]
          }, tt.output)
        }))
      })
    }
    var jW, bW, dW, qW, KW;
    const WW = ej.Generator,
      DW = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      aW = 1e3 * (null !== (jW = WW.powerMade) && void 0 !== jW ? jW : 0) / WW.opMs,
      QW = Math.min(...(null !== (bW = WW.fuels) && void 0 !== bW ? bW : []).map((tt => Wb[tt]))) / 1e3,
      CW = ej["Volt Engine"],
      JW = 1e3 * (null !== (dW = CW.powerMade) && void 0 !== dW ? dW : 0) / CW.opMs,
      VW = Wb[null !== (qW = null === (KW = CW.fuels) || void 0 === KW ? void 0 : KW[0]) && void 0 !== qW ? qW : ""] / 1e3;

    function pW(tt) {
      let {
        item: jt,
        label: bt,
        value: dt,
        note: qt,
        dim: Kt
      } = tt;
      return (0, RK.jsxs)("li", {
        className: Bq()("Baf2PowerRow", {
          Dim: Kt
        }),
        children: [(0, RK.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, RK.jsx)(Mq.d, {
            itemName: jt,
            amount: 0
          })
        }), (0, RK.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, RK.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: bt
          }), qt && (0, RK.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: qt
          })]
        }), (0, RK.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: dt
        })]
      })
    }

    function IW(tt, jt, bt, dt) {
      var qt;
      const Kt = void 0 === dt ? ej[tt] : function(tt, jt) {
          if (null === jt) return tt;
          let bt = yt.get(jt);
          return bt || (bt = {
            ...tt,
            powerPerOp: Ft(tt, jt),
            farmMob: jt
          }, yt.set(jt, bt)), bt
        }(ej[tt], dt),
        Wt = jt && Kt.couplable ? gj(Kt, bt) : Kt;
      return 1e3 * (null !== (qt = Wt.powerPerOp) && void 0 !== qt ? qt : 0) / Wt.opMs
    }

    function TW(tt) {
      var jt, bt, dt, qt, Kt, Wt, Dt, Qt;
      let {
        message: Ct
      } = tt;
      const {
        t: Jt
      } = (0, Oq.J)(), Vt = (tt, jt) => Jt("buildAFactory2Game:powerPerSecond", {
        rate: TK(tt, jt)
      }), [pt, It] = Ct.baf2PowerGenerators, Tt = Ct.baf2PowerGeneratorFuel, nt = Ct.baf2PowerSunPanels, ot = null !== (jt = Ct.baf2PowerSunShare) && void 0 !== jt ? jt : 1, rt = Ct.baf2PowerVaults, it = Ct.baf2PowerUsers, [Rt, zt] = null !== (bt = Ct.baf2PowerEngines) && void 0 !== bt ? bt : [0, 0], lt = null !== (dt = Ct.baf2PowerEngineCells) && void 0 !== dt ? dt : 0, Bt = null !== (qt = Ct.baf2PowerPads) && void 0 !== qt ? qt : 0, Yt = null !== (Kt = Ct.baf2PowerCharge) && void 0 !== Kt ? Kt : 0, [Nt, vt] = null !== (Wt = Ct.baf2PowerReactors) && void 0 !== Wt ? Wt : [0, 0], [Ot, St] = null !== (Dt = Ct.baf2PowerBatteries) && void 0 !== Dt ? Dt : [0, 0];
      let Mt = Jt("buildAFactory2Game:powerEngineCells", {
        amount: String(lt)
      });
      lt > 0 && zt > 0 && (Mt = Jt("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(lt),
        time: rK(Jt, lt * VW / zt)
      }));
      let Ht = Jt("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Tt)
      });
      Tt > 0 && It > 0 && (Ht = Jt("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Tt),
        time: rK(Jt, Tt * QW / It)
      }));
      const ct = pt + Rt + nt + Nt;
      return (0, RK.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, RK.jsxs)("section", {
          children: [(0, RK.jsxs)("h3", {
            children: [Jt("buildAFactory2Game:powerMaking"), (0, RK.jsx)("span", {
              children: Vt(Ct.baf2PowerMadePerS, "+")
            })]
          }), (0, RK.jsxs)("ul", {
            children: [0 === ct && (0, RK.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Jt("buildAFactory2Game:powerNoMakers")
            }), pt > 0 && (0, RK.jsx)(pW, {
              item: "Generator",
              label: `${(0,jK.d)(Jt,"Generator")} \xd7${pt}`,
              note: `${Jt("buildAFactory2Game:powerRunning",{amount:String(It)})} \xb7 ${Ht}`,
              value: Vt(It * aW, "+"),
              dim: 0 === It
            }), Rt > 0 && (0, RK.jsx)(pW, {
              item: "Volt Engine",
              label: `${(0,jK.d)(Jt,"Volt Engine")} \xd7${Rt}`,
              note: `${Jt("buildAFactory2Game:powerRunning",{amount:String(zt)})} \xb7 ${Mt}`,
              value: Vt(zt * JW, "+"),
              dim: 0 === zt
            }), nt > 0 && (0, RK.jsx)(pW, {
              item: "Solar Panel",
              label: `${(0,jK.d)(Jt,"Solar Panel")} \xd7${nt}`,
              note: Jt(ot < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: Vt(4 * nt * ot, "+")
            }), Nt > 0 && (0, RK.jsx)(pW, {
              item: "Reactor Frame",
              label: `${Jt("buildAFactory2Game:powerReactors")} \xd7${Nt}`,
              note: Jt("buildAFactory2Game:powerRunning", {
                amount: String(vt)
              }),
              value: Vt(null !== (Qt = Ct.baf2PowerReactorPerS) && void 0 !== Qt ? Qt : 0, "+"),
              dim: 0 === vt
            })]
          })]
        }), (0, RK.jsxs)("section", {
          children: [(0, RK.jsxs)("h3", {
            children: [Jt("buildAFactory2Game:powerStorage"), (0, RK.jsx)("span", {
              children: wt(Ct.baf2PowerCap)
            })]
          }), (rt > 0 || Ot > 0) && (0, RK.jsxs)("ul", {
            children: [rt > 0 && (0, RK.jsx)(pW, {
              item: "Charge Vault",
              label: `${(0,jK.d)(Jt,"Charge Vault")} \xd7${rt}`,
              value: `+${wt(8e3*rt)}`
            }), Ot > 0 && (0, RK.jsx)(pW, {
              item: "Battery Cell",
              label: `${Jt("buildAFactory2Game:powerBatteries")} \xd7${Ot}`,
              value: `+${wt(St)}`
            })]
          })]
        }), (0, RK.jsxs)("section", {
          children: [(0, RK.jsxs)("h3", {
            children: [Jt("buildAFactory2Game:powerUsing"), (0, RK.jsx)("span", {
              children: Vt(Ct.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, RK.jsxs)("ul", {
            children: [0 === it.length && 0 === Bt && 0 === Yt && (0, RK.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Jt("buildAFactory2Game:powerNoUsers")
            }), it.map((tt => {
              let [jt, bt, dt, qt, Kt = 1, Wt] = tt, Dt = bt ? Jt(DW[Kt - 1], {
                name: (0, jK.d)(Jt, jt)
              }) : (0, jK.d)(Jt, jt);
              return void 0 !== Wt && (Dt = Jt("buildAFactory2Game:powerFarmName", {
                name: Dt,
                mob: Jt(gt(Wt))
              })), (0, RK.jsx)(pW, {
                item: jt,
                label: `${Dt} \xd7${dt}`,
                note: Jt("buildAFactory2Game:powerRunning", {
                  amount: String(qt)
                }),
                value: qt > 0 ? Vt(qt * IW(jt, bt, Kt, Wt), "\u2212") : Jt("buildAFactory2Game:powerIdle"),
                dim: 0 === qt
              }, `${jt}|${bt}|${Kt}|${Wt}`)
            })), Bt > 0 && (0, RK.jsx)(pW, {
              item: "Charging Pad",
              label: `${(0,jK.d)(Jt,"Charging Pad")} \xd7${Bt}`,
              value: Jt("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), Yt > 0 && (0, RK.jsx)(pW, {
              item: "Homestead Core",
              label: Jt("buildAFactory2Game:powerCharge"),
              value: Vt(Yt, "\u2212")
            }), Ct.baf2PowerStarved > 0 && (0, RK.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, RK.jsx)(Sq.d, {
                name: "triangle-exclamation"
              }), Jt("buildAFactory2Game:powerStarved", {
                amount: String(Ct.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var nW = bt(5285),
      oW = bt(1545);
    class rW {
      constructor() {
        this.message = null, this.listeners = new Set
      }
      set(tt) {
        this.message = tt;
        for (const jt of this.listeners) jt()
      }
      get() {
        return this.message
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }
    class iW extends rW {}

    function RW(tt, jt) {
      const bt = () => {
          const bt = tt.get();
          if (!bt || !jt) return bt;
          const [dt, qt, Kt] = bt.baf2PowerAt;
          return dt === jt[0] && qt === jt[1] && Kt === jt[2] ? bt : null
        },
        [qt, Kt] = (0, dt.useState)(bt);
      return (0, dt.useEffect)((() => (Kt(bt()), tt.subscribe((() => {
        Kt(bt())
      })))), [tt, ...null !== jt && void 0 !== jt ? jt : []]), qt
    }

    function zW(tt) {
      return {
        stored: tt.baf2PowerStored,
        cap: tt.baf2PowerCap,
        madePerS: tt.baf2PowerMadePerS,
        usedPerS: tt.baf2PowerUsedPerS
      }
    }

    function lW(tt) {
      let {
        stored: jt,
        cap: bt
      } = tt;
      return (0, RK.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, RK.jsx)("div", {
          style: {
            width: `${Math.min(100,100*jt/Math.max(1,bt))}%`
          }
        })
      })
    }

    function BW(tt) {
      let {
        figures: jt,
        labelled: bt = !1
      } = tt;
      const {
        t: dt
      } = (0, Oq.J)(), qt = jt.madePerS - jt.usedPerS, {
        text: Kt,
        draining: Wt
      } = function(tt, jt) {
        let {
          stored: bt,
          cap: dt,
          madePerS: qt,
          usedPerS: Kt
        } = jt;
        const Wt = qt - Kt;
        return bt >= dt ? {
          text: tt("buildAFactory2Game:powerFull"),
          draining: !1
        } : Wt > .05 ? {
          text: tt("buildAFactory2Game:powerFullIn", {
            time: rK(tt, (dt - bt) / Wt)
          }),
          draining: !1
        } : Wt < -.05 ? {
          text: tt("buildAFactory2Game:powerEmptyIn", {
            time: rK(tt, bt / -Wt)
          }),
          draining: !0
        } : {
          text: tt("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(dt, jt);
      return (0, RK.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, RK.jsx)(lW, {
          stored: jt.stored,
          cap: jt.cap
        }), (0, RK.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, RK.jsx)("span", {
            children: dt(bt ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: wt(jt.stored),
              cap: wt(jt.cap)
            })
          }), (0, RK.jsxs)("span", {
            className: Bq()("Baf2PowerNet", {
              Draining: Wt
            }),
            children: [dt("buildAFactory2Game:powerPerSecond", {
              rate: TK(Math.abs(qt), qt < 0 ? "\u2212" : "+")
            }), " \xb7 ", Kt]
          })]
        })]
      })
    }

    function YW(tt) {
      let {
        stored: jt,
        cap: bt,
        rates: dt
      } = tt;
      const {
        t: qt
      } = (0, Oq.J)();
      return dt ? (0, RK.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, RK.jsx)(BW, {
          figures: {
            stored: jt,
            cap: bt,
            madePerS: dt[0],
            usedPerS: dt[1]
          },
          labelled: !0
        })
      }) : (0, RK.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, RK.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, RK.jsx)(lW, {
            stored: jt,
            cap: bt
          }), (0, RK.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, RK.jsx)("span", {
              children: qt("buildAFactory2Game:powerStoredLabelled", {
                stored: wt(jt),
                cap: wt(bt)
              })
            })
          })]
        })
      })
    }

    function NW(tt) {
      let {
        store: jt,
        close: bt
      } = tt;
      const {
        t: dt
      } = (0, Oq.J)(), qt = RW(jt);
      return (0, RK.jsx)(nW.b, {
        close: bt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, RK.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, RK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RK.jsxs)("div", {
              children: [(0, RK.jsx)("h2", {
                id: "baf2PowerTitle",
                children: dt("buildAFactory2Game:powerTitle")
              }), (0, RK.jsx)("p", {
                children: dt("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, RK.jsx)(oW.n, {
              onClick: bt
            })]
          }), qt && (0, RK.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, RK.jsx)(BW, {
              figures: zW(qt)
            }), (0, RK.jsx)(TW, {
              message: qt
            })]
          })]
        })
      })
    }

    function vW(tt) {
      var jt;
      let {
        kind: bt,
        def: qt,
        Xq: Kt,
        power: Wt,
        stored: Dt,
        cap: Qt
      } = tt;
      const {
        t: Ct
      } = (0, Oq.J)(), Jt = RW(Wt, Kt), [Vt, pt] = (0, dt.useState)(!1);
      return (0, RK.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, RK.jsx)(wK, {
          kind: bt,
          def: qt,
          input: null,
          tier: null !== (jt = null === Jt || void 0 === Jt ? void 0 : Jt.baf2PowerTier) && void 0 !== jt ? jt : 1
        }), (0, RK.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: Ct("buildAFactory2Game:powerTitle")
        }), Jt && (0, RK.jsx)(BW, {
          figures: zW(Jt)
        }), !Jt && (0, RK.jsx)(YW, {
          stored: Dt,
          cap: Qt,
          rates: null
        }), Jt && (0, RK.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            pt(!Vt)
          },
          "aria-expanded": Vt,
          children: Ct(Vt ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Jt && Vt && (0, RK.jsx)(TW, {
          message: Jt
        })]
      })
    }
    const OW = 2500,
      SW = 17500,
      MW = `${lt} `;
    const HW = ["plan", "throttle"];

    function cW(tt) {
      if (tt.startsWith(`${Oj} `)) return tt.slice(0, tt.lastIndexOf(" "));
      const jt = tt.split(" ");
      return jt[0] === Jj && HW.includes(jt[4]) ? jt.slice(0, 5).join(" ") : null
    }
    class sW {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.send = tt, this.now = jt, this.tokens = 5, this.refilledAt = void 0, this.pending = [], this.timer = null, this.sWt = 0, this.urgent = 0, this.reserves = 0, this.lastTicket = 0, this.leftTimes = new Map, this.refilledAt = jt()
      }
      enqueue(tt) {
        this.queue(tt, this.nextTicket());
        const jt = this.sWt + this.pending.length;
        return this.flush(), jt
      }
      track(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bt = this.nextTicket();
        if (!jt.urgent) return this.queue(tt, bt), this.flush(), bt;
        const {
          supersedes: dt
        } = jt;
        for (let Kt = this.pending.length - 1; Kt >= this.urgent; Kt--) {
          const jt = this.pending[Kt];
          (jt.command === tt || null !== dt && void 0 !== dt && dt(jt.command)) && (this.pending.splice(Kt, 1), this.markLeft(jt.tickets))
        }
        const qt = this.pending.findIndex((jt => {
          let {
            command: bt
          } = jt;
          return bt === tt
        }));
        return -1 !== qt ? this.pending[qt].tickets.push(bt) : (this.pending.splice(this.urgent, 0, {
          command: tt,
          tickets: [bt]
        }), this.urgent += 1), this.flush(), bt
      }
      leftAt(tt) {
        const jt = this.leftTimes.get(tt);
        return void 0 !== jt ? jt : this.pending.some((jt => {
          let {
            tickets: bt
          } = jt;
          return bt.includes(tt)
        })) ? null : -1 / 0
      }
      holdReserve() {
        this.reserves += 1;
        let tt = !0;
        return () => {
          tt && (tt = !1, this.reserves -= 1, this.flush())
        }
      }
      isWaitingLast(tt) {
        var jt;
        return (null === (jt = this.pending.at(-1)) || void 0 === jt ? void 0 : jt.command) === tt
      }
      sent() {
        return this.sWt
      }
      clear() {
        for (const {
            tickets: tt
          }
          of this.pending) this.markLeft(tt);
        this.pending.length = 0, this.urgent = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      nextTicket() {
        return this.lastTicket += 1, this.lastTicket
      }
      markLeft(tt) {
        const jt = this.now();
        for (const bt of tt) this.leftTimes.set(bt, jt);
        for (; this.leftTimes.size > 256;) this.leftTimes.delete(this.leftTimes.keys().next().value)
      }
      queue(tt, jt) {
        const bt = this.pending.length > this.urgent ? this.pending.at(-1) : void 0;
        if ((null === bt || void 0 === bt ? void 0 : bt.command) === tt) return void(! function(tt) {
          return tt === Bt || tt.startsWith(`${zt} `) || tt.startsWith(`${Zt} `)
        }(tt) ? bt.tickets.push(jt) : (this.pending.pop(), this.markLeft([...bt.tickets, jt])));
        const dt = void 0 === bt ? null : Cj(bt.command, tt);
        if (null !== dt && void 0 !== bt) return bt.command = dt, void bt.tickets.push(jt);
        const qt = cW(tt);
        if (null !== qt && void 0 !== bt && cW(bt.command) === qt) return bt.command = tt, void bt.tickets.push(jt);
        if (null !== bt && void 0 !== bt && bt.command.startsWith(MW) && tt.startsWith(MW)) {
          const dt = tt.slice(MW.length);
          if (bt.command.slice(MW.length).split(",").includes(dt)) return void bt.tickets.push(jt);
          const qt = `${bt.command},${dt}`;
          if (qt.length <= 119) return bt.command = qt, void bt.tickets.push(jt)
        }
        this.pending.push({
          command: tt,
          tickets: [jt]
        })
      }
      flush() {
        const tt = this.now();
        for (this.tokens = Math.min(5, this.tokens + (tt - this.refilledAt) / OW), this.refilledAt = tt; this.pending.length > 0 && this.tokens >= this.tokensNeeded();) {
          this.tokens -= 1, this.sWt += 1, this.urgent > 0 && (this.urgent -= 1);
          const {
            command: tt,
            tickets: jt
          } = this.pending.shift();
          this.markLeft(jt), this.send(tt)
        }
        this.pending.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), Math.ceil((this.tokensNeeded() - this.tokens) * OW)))
      }
      tokensNeeded() {
        return this.urgent > 0 || 0 === this.reserves ? 1 : 2
      }
    }
    class mW {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.queue = void 0, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }, this.queue = new sW(tt, jt)
      }
      send(tt) {
        return this.queue.enqueue(tt)
      }
      sent() {
        return this.queue.sent()
      }
      track(tt, jt) {
        return this.queue.track(tt, jt)
      }
      leftAt(tt) {
        return this.queue.leftAt(tt)
      }
      holdUrgentReserve() {
        return this.queue.holdReserve()
      }
      sendIslandEdit(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        return this.queue.isWaitingLast(tt) || (this.islandEdits.count += 1), this.islandEdits.lastAtMs = jt, this.send(tt), this.islandEdits.count
      }
      syncIslandEdits(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: bt
        } = this, dt = jt - bt.lastAtMs < SW;
        bt.count = dt ? Math.max(bt.count, tt) : tt
      }
      clear() {
        this.queue.clear()
      }
    }
    const eW = (0, dt.createContext)(null);

    function UW() {
      const tt = (0, dt.useContext)(eW);
      if (!tt) throw new Error("A Build a Factory 2 panel outside Baf2Menu");
      return tt
    }

    function GW(tt, jt) {
      return null !== jt && void 0 !== jt ? jt : 1 === tt
    }

    function xW(tt, jt) {
      return tt.every((tt => {
        var bt;
        let [dt, , qt] = tt;
        return !GW(qt, null === (bt = jt.get(dt)) || void 0 === bt ? void 0 : bt.tJ)
      }))
    }

    function hW(tt, jt, bt) {
      if (0 === tt.size) return tt;
      const dt = new Map(tt);
      for (const [qt, Kt] of tt) {
        const tt = jt.find((tt => {
          let [jt] = tt;
          return jt === qt
        }));
        (!tt || Kt.tJ === (1 === tt[2]) || Kt.atMs < bt) && dt.delete(qt)
      }
      return dt
    }

    function ZW(tt) {
      var jt;
      let {
        Xq: bt,
        input: qt,
        drops: Kt,
        seconds: Wt
      } = tt;
      const {
        t: Dt
      } = (0, Oq.J)(), Qt = UW(), [Ct, Jt] = (0, dt.useState)(new Map);
      (0, dt.useEffect)((() => {
        Kt && Jt((tt => hW(tt, Kt, Date.now() - SW)))
      }), [Kt]), (0, dt.useEffect)((() => {
        const tt = function(tt, jt) {
          let bt = null;
          for (const {
              atMs: dt
            }
            of tt.values()) bt = null === bt ? dt : Math.min(bt, dt);
          return null === bt ? null : bt + jt
        }(Ct, SW);
        if (null === tt || !Kt) return;
        const jt = setTimeout((() => {
          Jt((tt => hW(tt, Kt, Date.now() - SW)))
        }), Math.max(0, tt - Date.now()) + 1);
        return () => {
          clearTimeout(jt)
        }
      }), [Ct, Kt]);
      const Vt = Xt(qt),
        pt = null !== Vt && null !== Kt && xW(Kt, Ct),
        It = function(tt, jt, bt) {
          return null === tt || null === jt || xW(jt, bt) ? 0 : ht[Gt[tt]]
        }(Vt, Kt, Ct);
      return (0, RK.jsxs)(SK, {
        title: Dt("buildAFactory2Game:farmDropsTitle", {
          seconds: Wt
        }),
        count: null !== (jt = null === Kt || void 0 === Kt ? void 0 : Kt.length) && void 0 !== jt ? jt : 0,
        children: [It > 0 && (0, RK.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Dt("buildAFactory2Game:farmDropsPower", {
            power: String(It)
          })
        }), (null === Vt || !Kt) && (0, RK.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Dt("buildAFactory2Game:farmDropsEmpty")
        }), pt && (0, RK.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Dt("buildAFactory2Game:farmDropsAllVoided")
        }), null !== Vt && (null === Kt || void 0 === Kt ? void 0 : Kt.map((tt => {
          var jt;
          let [dt, qt, Kt] = tt;
          const Wt = qt < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            Vt = GW(Kt, null === (jt = Ct.get(dt)) || void 0 === jt ? void 0 : jt.tJ);
          return (0, RK.jsxs)("li", {
            className: Bq()("Baf2Recipe Baf2FarmDrop", {
              Voided: !Vt
            }),
            children: [(0, RK.jsx)(BK, {
              item: dt,
              amount: 1
            }), (0, RK.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jK.d)(Dt, dt)
            }), (0, RK.jsx)("span", {
              className: "Baf2FarmRate",
              children: Dt(Wt, {
                amount: String(qt)
              })
            }), (0, RK.jsx)("button", {
              type: "button",
              className: Bq()("Baf2FarmToggle SmallTextBold", {
                Kept: Vt
              }),
              "aria-pressed": Vt,
              onClick: () => {
                Jt(new Map(Ct).set(dt, {
                  tJ: !Vt,
                  atMs: Date.now()
                })), Qt.send(function(tt, jt, bt, dt) {
                  return `${Zt} ${tt} ${jt} ${bt} ${dt}`
                }(bt[0], bt[1], bt[2], dt))
              },
              children: Dt(Vt ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, dt)
        })))]
      })
    }
    var PW;
    const uW = String(null !== (PW = ej.Synthesizer.waterPerOp) && void 0 !== PW ? PW : 0);

    function gW(tt) {
      let {
        Xq: jt,
        taught: bt
      } = tt;
      const {
        t: qt
      } = (0, Oq.J)(), Kt = UW(), [Wt, Dt] = (0, dt.useState)(null);
      (0, dt.useEffect)((() => {
        null !== Wt && bt === Wt && Dt(null)
      }), [Wt, bt]);
      const Qt = null !== Wt && void 0 !== Wt ? Wt : bt;
      let Ct = qt("buildAFactory2Game:synthPick");
      return null !== Qt && (Ct = qt("buildAFactory2Game:synthGrows", {
        name: (0, jK.d)(qt, Qt),
        input: (0, jK.d)(qt, Yj),
        water: uW
      })), (0, RK.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, RK.jsx)("div", {
          className: Bq()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === Qt
          }),
          children: Ct
        }), (0, RK.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: Nj.map(((tt, bt) => {
            const dt = (0, jK.d)(qt, tt),
              Wt = tt === Qt;
            return (0, RK.jsx)("li", {
              children: (0, RK.jsx)("button", {
                type: "button",
                className: Bq()("Baf2SynthTile", {
                  Selected: Wt
                }),
                title: dt,
                "aria-label": dt,
                "aria-pressed": Wt,
                onClick: () => {
                  Wt || (Dt(tt), Kt.send(`${Oj} ${jt[0]} ${jt[1]} ${jt[2]} ${bt}`))
                },
                children: (0, RK.jsx)(Mq.d, {
                  itemName: tt,
                  amount: 0
                })
              })
            }, tt)
          }))
        })]
      })
    }
    const XW = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function EW(tt) {
      let {
        kind: jt,
        tier: bt,
        coupled: dt,
        level: qt,
        slot: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Oq.J)(), Qt = ft(Gj);
      if (!dt && null !== bt && bt < Qt) return (0, RK.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, RK.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, RK.jsx)(Sq.d, {
            name: "lock"
          })
        }), (0, RK.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Wt("buildAFactory2Game:upgradeLocked")
        }), (0, RK.jsx)("span", {
          className: "Baf2TierTag",
          children: Wt("buildAFactory2Game:tierTag", {
            tier: String(Qt)
          })
        })]
      });
      const Ct = function(tt, jt) {
          if (Dt() && "Crusher" !== tt && null !== jt) {
            if (FW(hj, jt)) return {
              item: hj,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (FW(xj, jt)) return {
              item: xj,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: Gj,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(jt, bt),
        Jt = Wt(dt ? XW[qt - 1] : Ct.emptyKey),
        Vt = null !== bt ? function(tt, jt, bt, dt) {
          if (!Dt() || !bt || "Crusher" === tt || jt < 10) return null;
          const qt = ft(hj);
          if (dt < 3 && qt > 1 && (2 === dt || jt >= qt)) return {
            tier: qt,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Kt = ft(xj);
          if (1 === dt && Kt > 1) return {
            tier: Kt,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(jt, bt, dt, qt) : null;
      return (0, RK.jsxs)("div", {
        className: Bq()("Baf2UpgradeSocket", {
          Fitted: dt
        }),
        children: [(0, RK.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [dt && Kt, !dt && (0, RK.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, RK.jsx)(Mq.d, {
              itemName: Ct.item,
              amount: 0
            })
          })]
        }), (0, RK.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, RK.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Wt("buildAFactory2Game:upgradeTitle")
          }), (0, RK.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Jt
          }), dt && qt >= 2 && "Crusher" === jt && (0, RK.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Wt("buildAFactory2Game:couplerCrusherHint")
          }), Vt && null !== bt && bt < Vt.tier && (0, RK.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, RK.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, RK.jsx)(Sq.d, {
                name: "lock"
              })
            }), Wt(Vt.lockedKey), (0, RK.jsx)("span", {
              className: "Baf2TierTag",
              children: Wt("buildAFactory2Game:tierTag", {
                tier: String(Vt.tier)
              })
            })]
          }), Vt && null !== bt && bt >= Vt.tier && (0, RK.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Wt(Vt.nextKey)
          })]
        })]
      })
    }

    function FW(tt, jt) {
      const bt = ft(tt);
      return bt > 1 && jt >= bt
    }
    var yW = bt(38485);
    const LW = (0, At.J)(ej.Condenser, ej.Condenser.fluidMade),
      kW = .05;
    class fW extends rW {}

    function wW(tt) {
      return TK(tt, "")
    }

    function AW(tt, jt, bt) {
      return tt(jt ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: bt
      })
    }

    function tD(tt, jt, bt, dt) {
      return bt <= kW && dt <= kW ? null : dt <= kW || bt <= kW ? AW(tt, jt, dt <= kW ? TK(bt, "+") : TK(dt, "\u2212")) : tt(jt ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: wW(bt),
        used: wW(dt)
      })
    }

    function jD(tt, jt) {
      return Math.min(100, 100 * tt / Math.max(1, jt))
    }

    function bD(tt) {
      let {
        stored: jt,
        cap: bt,
        netPerS: dt,
        rates: qt,
        cryo: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Oq.J)(), Dt = function(tt, jt, bt, dt) {
        return bt <= 0 ? tt("buildAFactory2Game:waterNoStorage") : jt >= bt ? tt("buildAFactory2Game:powerFull") : dt > kW ? tt("buildAFactory2Game:powerFullIn", {
          time: rK(tt, (bt - jt) / dt)
        }) : dt < -.05 ? jt <= 0 ? tt("buildAFactory2Game:waterEmpty") : tt("buildAFactory2Game:powerEmptyIn", {
          time: rK(tt, jt / -dt)
        }) : tt("buildAFactory2Game:powerSteady")
      }(Wt, jt, bt, dt), Qt = bt > 0 && jt < bt && Math.abs(dt) <= kW, Ct = Wt(Kt ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Jt = null !== qt ? `${qt} \xb7 ${Dt}` : Qt ? Ct : `${Ct} \xb7 ${Dt}`;
      return (0, RK.jsxs)(RK.Fragment, {
        children: [(0, RK.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, RK.jsx)("div", {
            style: {
              width: `${jD(jt,bt)}%`
            }
          })
        }), (0, RK.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, RK.jsx)("span", {
            children: bt > 0 && Wt("buildAFactory2Game:powerStored", {
              stored: (0, At.P)(jt),
              cap: (0, At.P)(bt)
            })
          }), (0, RK.jsx)("span", {
            className: Bq()("Baf2WaterNet", {
              Draining: dt < -.05
            }),
            children: Jt
          })]
        })]
      })
    }

    function dD(tt) {
      let {
        water: jt,
        at: bt,
        side: dt = null
      } = tt;
      const {
        t: qt
      } = (0, Oq.J)(), Kt = UW(), [Wt, Dt, Qt] = jt;
      return (0, RK.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, RK.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, RK.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: qt(null === dt ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${dt}`)
          }), (0, RK.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Kt.send(`${At.E} ${bt[0]} ${bt[1]} ${bt[2]}${"cryoOut"===dt?" cryo":""}`)
            },
            children: qt("buildAFactory2Game:waterDetails")
          })]
        }), (0, RK.jsx)(bD, {
          stored: Wt,
          cap: Dt,
          netPerS: Qt,
          rates: AW(qt, "cryoOut" === dt, TK(Math.abs(Qt), Qt < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === dt
        })]
      })
    }

    function qD(tt, jt) {
      var bt, dt, qt;
      const Kt = !0 === jt.baf2WaterCryo,
        Wt = null !== (bt = null === (dt = jt.baf2WaterMakers.find((tt => tt[0] === (Kt ? At.d : "Condenser")))) || void 0 === dt ? void 0 : dt[1]) && void 0 !== bt ? bt : 0,
        Dt = [],
        Qt = (jt, bt, dt) => {
          jt > 0 && Dt.push(tt(1 === jt ? bt : dt, {
            count: String(jt)
          }))
        };
      return Kt ? Qt(Wt, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : Qt(Wt, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), Qt(null !== (qt = jt.baf2WaterPipes) && void 0 !== qt ? qt : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), Qt(jt.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Dt.join(" \xb7 ")
    }

    function KD(tt, jt) {
      if (!0 === jt.baf2WaterCryo) return function(tt, jt) {
        const bt = ej[At.d];
        switch (jt.baf2WaterThis) {
          case "pipe":
            return {
              text: tt("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: tt("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: tt("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: tt("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: tt("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: tt("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: tt("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var dt;
            const [qt, Kt] = null !== (dt = jt.baf2WaterThisRates) && void 0 !== dt ? dt : [(0, At.J)(bt, bt.cryoMade), (0, At.J)(bt, bt.powerPerOp)];
            return !0 === jt.baf2WaterDriven ? {
              text: tt("buildAFactory2Game:cryoThisMixerDriven", {
                rate: wW(qt)
              }),
              bad: !1
            } : {
              text: tt("buildAFactory2Game:cryoThisMixer", {
                rate: wW(qt),
                power: wW(Kt)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: tt("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(tt, jt);
      const bt = !0 === jt.baf2WaterDriven,
        dt = ej.Condenser;
      switch (jt.baf2WaterThis) {
        case "pipe":
          return {
            text: tt("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: tt("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: tt("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: tt("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: tt("buildAFactory2Game:waterThisTank", {
              tank: (0, At.P)(At.t),
              cap: (0, At.P)(jt.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var qt;
          const [Kt, Wt] = null !== (qt = jt.baf2WaterThisRates) && void 0 !== qt ? qt : [LW, (0, At.J)(dt, dt.powerPerOp)];
          return bt ? {
            text: tt("buildAFactory2Game:waterThisCondenserDriven", {
              rate: wW(Kt)
            }),
            bad: !1
          } : {
            text: tt("buildAFactory2Game:waterThisCondenser", {
              rate: wW(Kt),
              power: wW(Wt)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: tt("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function WD(tt, jt) {
      const bt = jt.baf2WaterMakers.some((tt => !0 === tt[5]));
      if (!0 === jt.baf2WaterCryo) {
        const dt = jt.baf2WaterUsedPerS - jt.baf2WaterMadePerS,
          qt = bt || dt <= kW ? 0 : (0, At.H)(dt);
        return 0 === qt ? null : qt > 1 ? tt("buildAFactory2Game:cryoNextMixers", {
          mixers: String(qt)
        }) : tt("buildAFactory2Game:cryoNextOne")
      }
      const dt = bt ? null : function(tt, jt) {
        const bt = jt - tt;
        return bt <= kW ? null : Math.ceil(bt / LW)
      }(jt.baf2WaterMadePerS, jt.baf2WaterUsedPerS);
      return null === dt ? null : dt > 1 ? tt("buildAFactory2Game:waterNextCondensers", {
        condensers: String(dt)
      }) : tt("buildAFactory2Game:waterNextOne")
    }

    function DD(tt) {
      let {
        item: jt,
        label: bt,
        note: dt,
        value: qt,
        dim: Kt,
        bad: Wt
      } = tt;
      return (0, RK.jsxs)("li", {
        className: Bq()("Baf2WaterRow", {
          Dim: Kt,
          Bad: Wt
        }),
        children: [(0, RK.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, RK.jsx)(Mq.d, {
            itemName: jt,
            amount: 0
          })
        }), (0, RK.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, RK.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: bt
          }), dt && (0, RK.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: dt
          })]
        }), (0, RK.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: qt
        })]
      })
    }

    function aD(tt) {
      return yW.p[tt] ? tt : "Reactor Port"
    }

    function QD(tt) {
      let {
        message: jt
      } = tt;
      const {
        t: bt
      } = (0, Oq.J)(), dt = !0 === jt.baf2WaterCryo, qt = (tt, jt) => AW(bt, dt, TK(tt, jt));
      return (0, RK.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, RK.jsxs)("section", {
          children: [(0, RK.jsxs)("h3", {
            children: [bt("buildAFactory2Game:waterMakes"), (0, RK.jsx)("span", {
              children: qt(jt.baf2WaterMadePerS, "+")
            })]
          }), (0, RK.jsxs)("ul", {
            children: [0 === jt.baf2WaterMakers.length && (0, RK.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: bt(dt ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), jt.baf2WaterMakers.map((tt => {
              let [jt, dt, Kt, Wt, Dt, Qt] = tt;
              const Ct = bt("buildAFactory2Game:powerRunning", {
                amount: String(Kt)
              });
              let Jt = Dt > 0 ? bt("buildAFactory2Game:waterMakerPower", {
                running: Ct,
                power: wW(Dt)
              }) : Ct;
              return Qt && (Jt = bt(0 === Kt && Wt <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, RK.jsx)(DD, {
                item: jt,
                label: `${(0,jK.d)(bt,jt)} \xd7${dt}`,
                note: Jt,
                value: Kt > 0 || Qt && Wt > 0 ? qt(Wt, "+") : bt("buildAFactory2Game:powerIdle"),
                dim: 0 === Kt && !Qt,
                bad: Qt
              }, jt)
            }))]
          })]
        }), (0, RK.jsxs)("section", {
          children: [(0, RK.jsxs)("h3", {
            children: [bt("buildAFactory2Game:waterUses"), (0, RK.jsx)("span", {
              children: qt(jt.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, RK.jsxs)("ul", {
            children: [0 === jt.baf2WaterUsers.length && (0, RK.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: bt(dt ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), jt.baf2WaterUsers.map((tt => {
              let [jt, dt, Kt, Wt] = tt;
              const Dt = yW.p[jt] ? (0, jK.d)(bt, jt) : jt;
              return (0, RK.jsx)(DD, {
                item: aD(jt),
                label: dt > 1 ? `${Dt} \xd7${dt}` : Dt,
                note: Wt ? bt("buildAFactory2Game:waterPortFirst") : void 0,
                value: Kt > 0 ? qt(Kt, "\u2212") : bt("buildAFactory2Game:powerIdle"),
                dim: 0 === Kt
              }, jt)
            }))]
          })]
        })]
      })
    }

    function CD(tt) {
      var jt, bt, qt, Kt, Wt;
      let {
        store: Dt,
        close: Qt
      } = tt;
      const {
        t: Ct
      } = (0, Oq.J)(), Jt = function(tt) {
        const [jt, bt] = (0, dt.useState)((() => tt.get()));
        return (0, dt.useEffect)((() => (bt(tt.get()), tt.subscribe((() => {
          bt(tt.get())
        })))), [tt]), jt
      }(Dt), Vt = null !== (jt = null === Jt || void 0 === Jt ? void 0 : Jt.baf2WaterStored) && void 0 !== jt ? jt : 0, pt = null !== (bt = null === Jt || void 0 === Jt ? void 0 : Jt.baf2WaterCap) && void 0 !== bt ? bt : 0, It = null !== (qt = null === Jt || void 0 === Jt ? void 0 : Jt.baf2WaterMadePerS) && void 0 !== qt ? qt : 0, Tt = null !== (Kt = null === Jt || void 0 === Jt ? void 0 : Jt.baf2WaterUsedPerS) && void 0 !== Kt ? Kt : 0, nt = null !== (Wt = null === Jt || void 0 === Jt ? void 0 : Jt.baf2WaterNetPerS) && void 0 !== Wt ? Wt : It - Tt, ot = Jt && KD(Ct, Jt), rt = Jt && WD(Ct, Jt), it = !0 === (null === Jt || void 0 === Jt ? void 0 : Jt.baf2WaterCryo);
      return (0, RK.jsx)(nW.b, {
        close: Qt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, RK.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, RK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RK.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== Jt && pt <= 0 ? (0, RK.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, RK.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, RK.jsx)(Mq.d, {
                  itemName: it ? Tb.d : At.n,
                  amount: 0
                })
              }), (0, RK.jsxs)("div", {
                children: [(0, RK.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Ct(it ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), Jt && (0, RK.jsx)("p", {
                  children: qD(Ct, Jt)
                })]
              })]
            }), (0, RK.jsx)(oW.n, {
              onClick: Qt
            })]
          }), Jt && ot && (0, RK.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, RK.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, RK.jsx)(bD, {
                stored: Vt,
                cap: pt,
                netPerS: nt,
                cryo: it,
                rates: tD(Ct, it, It, Tt)
              })
            }), (0, RK.jsx)("div", {
              className: Bq()("Baf2WaterThis", {
                Bad: ot.bad
              }),
              children: ot.text
            }), Jt.baf2WaterDriven && (0, RK.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, RK.jsx)(Sq.d, {
                name: "bolt"
              }), Ct(it ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), rt && (0, RK.jsx)("p", {
              className: "Baf2WaterNext",
              children: rt
            }), (0, RK.jsx)(QD, {
              message: Jt
            })]
          })]
        })
      })
    }
    class JD {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(tt, jt) {
        const bt = this.get(tt);
        bt && null === jt.opLeftMs && null === jt.fuelLeftMs && jt.status === bt.status ? jt = {
          ...jt,
          opLeftMs: bt.opLeftMs,
          fuelLeftMs: bt.fuelLeftMs,
          burning: bt.burning
        } : this.updates++, this.pos = tt, this.view = jt;
        for (const dt of this.listeners) dt()
      }
      get(tt) {
        return null !== this.pos && this.pos[0] === tt[0] && this.pos[1] === tt[1] && this.pos[2] === tt[2] ? this.view : null
      }
      forget(tt) {
        null !== this.get(tt) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function VD(tt, jt, bt, dt) {
      return "noFuel" === jt && dt && !Kb(ej[tt]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === jt && !0 === (null === bt || void 0 === bt ? void 0 : bt.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === jt && !0 === (null === bt || void 0 === bt ? void 0 : bt.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === jt && !0 === (null === bt || void 0 === bt ? void 0 : bt.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === jt && !0 === (null === bt || void 0 === bt ? void 0 : bt.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : pD(jt, bt) ? "buildAFactory2Game:machineStatus_noInputShort" : function(tt, jt) {
        const bt = ej[tt];
        if ("noFuel" === jt && void 0 !== bt.fuels) return Kb(bt) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (bt.mobFarm && ("noInput" === jt || "badInput" === jt)) return `buildAFactory2Game:machineStatus_${jt}MobFarm`;
        if ("outputFull" === jt && (void 0 !== bt.table || bt.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === jt && yj(bt)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== bt.cryoMade && ("noInput" === jt || "noOutlet" === jt || "fluidFull" === jt)) return `buildAFactory2Game:machineStatus_${jt}Mixer`;
        return `buildAFactory2Game:machineStatus_${jt}`
      }(tt, jt)
    }

    function pD(tt, jt) {
      return "noInput" === tt && null !== jt && void 0 !== jt && jt.input && jt.inputShort ? {
        input: jt.input,
        short: jt.inputShort
      } : null
    }

    function ID(tt) {
      return Yq(tt) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== tt.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function TD(tt) {
      const jt = (0, et.He)(tt);
      return `Baf2Pane Baf2Pane${jt.charAt(0).toUpperCase()}${jt.slice(1)}`
    }

    function nD(tt, jt) {
      const [bt, qt] = (0, dt.useState)((() => tt.get(jt)));
      return (0, dt.useEffect)((() => {
        qt(tt.get(jt));
        const bt = tt.subscribe((() => {
          qt(tt.get(jt))
        }));
        return () => {
          bt(), tt.forget(jt)
        }
      }), [tt, ...jt]), bt
    }

    function oD(tt, jt, bt, dt) {
      const qt = ej[tt],
        Kt = jt && qt.couplable ? gj(qt, bt) : qt,
        Wt = null !== dt && bb(Kt) ? function(tt, jt) {
          var bt;
          return null !== (bt = null !== jt && bb(tt) ? ab[jt] : void 0) && void 0 !== bt ? bt : tt.opMs
        }(Kt, Qb(dt)) : Kt.opMs;
      return Wt === Kt.opMs ? Kt : {
        ...Kt,
        opMs: Wt
      }
    }

    function rD(tt) {
      let {
        running: jt,
        opMs: bt,
        opLeftMs: dt,
        updateCount: qt
      } = tt;
      return (0, RK.jsx)("div", {
        className: Bq()("Baf2MachineProgress", {
          Running: jt
        }),
        children: (0, RK.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: bt / 1e3 + "s",
            animationDelay: null === dt ? void 0 : (dt - bt) / 1e3 + "s"
          }
        }, qt)
      })
    }

    function iD(tt) {
      let {
        running: jt,
        leftMs: bt,
        periodMs: dt,
        updateCount: qt
      } = tt;
      const {
        t: Kt
      } = (0, Oq.J)(), Wt = Math.min(Math.max(null !== bt && void 0 !== bt ? bt : 0, 0), dt), Dt = jt && Wt > 0, Qt = Kt("buildAFactory2Game:machineBarFuel");
      return (0, RK.jsx)("div", {
        className: Bq()("Baf2FuelBurn", {
          Draining: Dt
        }),
        role: "img",
        title: Qt,
        "aria-label": Qt,
        children: (0, RK.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Dt ? {
            animationDuration: dt / 1e3 + "s",
            animationDelay: (Wt - dt) / 1e3 + "s"
          } : {
            transform: `scaleY(${Wt/dt})`
          }
        }, qt)
      })
    }

    function RD(tt, jt, bt) {
      let [dt, qt] = bt;
      const Kt = 1 !== dt ? vq(jt) : null;
      return {
        amount: dt,
        have: qt,
        item: tt(Kt || (0, jK.c)(jt))
      }
    }

    function zD(tt) {
      return bb(tt) ? "buildAFactory2Game:machineBarMining" : db(tt) ? "buildAFactory2Game:machineBarCutting" : void 0 !== tt.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function lD(tt) {
      var jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt, ot, rt, it, Rt;
      let {
        kind: zt,
        Xq: lt,
        store: Bt,
        power: Yt,
        renderSlot: Nt
      } = tt;
      const {
        t: vt
      } = (0, Oq.J)(), Ot = nD(Bt, lt), St = ej[zt], Mt = null !== (jt = null === Ot || void 0 === Ot ? void 0 : Ot.coupled) && void 0 !== jt && jt, Ht = null !== (bt = null === Ot || void 0 === Ot ? void 0 : Ot.couplerLevel) && void 0 !== bt ? bt : 1, ct = oD(zt, Mt, Ht, null !== (dt = null === Ot || void 0 === Ot || null === (qt = Ot.dug) || void 0 === qt ? void 0 : qt.item) && void 0 !== dt ? dt : null), st = null !== (Kt = null === Ot || void 0 === Ot ? void 0 : Ot.status) && void 0 !== Kt ? Kt : null, mt = null !== (Wt = null === Ot || void 0 === Ot ? void 0 : Ot.power) && void 0 !== Wt ? Wt : null, et = null !== (Dt = null === Ot || void 0 === Ot ? void 0 : Ot.opLeftMs) && void 0 !== Dt ? Dt : null, Ut = null !== (Qt = null === Ot || void 0 === Ot ? void 0 : Ot.dug) && void 0 !== Qt ? Qt : null, Gt = null !== Ut && bb(St) ? ab[null !== (Ct = Qb(Ut.item)) && void 0 !== Ct ? Ct : ""] : void 0, xt = void 0 === Gt ? null : 6e4 / Gt, ht = null !== (Jt = null === Ot || void 0 === Ot ? void 0 : Ot.powerCap) && void 0 !== Jt ? Jt : 4e3, Zt = null !== (Vt = null === Ot || void 0 === Ot ? void 0 : Ot.tier) && void 0 !== Vt ? Vt : null, Pt = void 0 !== ct.powerMade, ut = null !== St.fuelSlot ? Nt(St.fuelSlot) : null, gt = uj(St), Xt = !Mt && !0 === (null === Ot || void 0 === Ot ? void 0 : Ot.fuelFed), Ft = !Mt && !0 === (null === Ot || void 0 === Ot ? void 0 : Ot.fuelFeeds), yt = null !== St.fuelSlot && !Mt, Lt = null !== (pt = null === Ot || void 0 === Ot ? void 0 : Ot.fuelLeftMs) && void 0 !== pt ? pt : null, kt = function(tt, jt, bt) {
        var dt;
        const qt = null === jt ? void 0 : Wb[jt];
        return Math.max(null !== (dt = null !== qt && void 0 !== qt ? qt : bt) && void 0 !== dt ? dt : 0, tt.opMs)
      }(ct, null !== (It = null === Ot || void 0 === Ot ? void 0 : Ot.burning) && void 0 !== It ? It : null, Lt), ft = null !== (Tt = null === Ot || void 0 === Ot ? void 0 : Ot.fuelKeep) && void 0 !== Tt ? Tt : null, wt = null === st ? null : VD(zt, st, Ot, Xt), At = null === st ? null : pD(st, Ot);
      return (0, RK.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, RK.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, RK.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: vt((0, jK.c)(zt))
          }), Ut && (0, RK.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [vt("Tree Cutter" === zt ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, RK.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, RK.jsx)(Mq.d, {
                itemName: Ut.item,
                amount: 0
              })
            }), (0, RK.jsx)(Hq.b, {
              text: Ut.name
            })]
          }), null !== xt && (0, RK.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: vt("buildAFactory2Game:machineDigsFixed", {
              perMin: String(xt)
            })
          }), (null === Ot || void 0 === Ot ? void 0 : Ot.field) && (0, RK.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, RK.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, RK.jsx)(Mq.d, {
                itemName: "Wheat",
                amount: 0
              })
            }), vt("buildAFactory2Game:machineField", {
              planted: String(Ot.field[0]),
              ripe: String(Ot.field[1])
            })]
          }), (0, RK.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, RK.jsxs)("div", {
              className: Bq()("Baf2MachineColumn", {
                Baf2Burns: yt
              }),
              children: [null !== ct.inputSlot && (0, RK.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, RK.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: vt(ID(ct))
                }), Nt(ct.inputSlot)]
              }), null !== St.fuelSlot && !Mt && (0, RK.jsxs)("div", {
                className: Bq()("Baf2MachineSlot", {
                  Baf2FuelFed: Xt
                }),
                children: [(0, RK.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [Xt && (0, RK.jsx)(Sq.d, {
                    name: "fire"
                  }), vt("buildAFactory2Game:machineFuel")]
                }), (0, RK.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, RK.jsx)(iD, {
                    running: "running" === st,
                    leftMs: Lt,
                    periodMs: kt,
                    updateCount: Bt.updateCount
                  }), ut]
                })]
              }), null !== St.fuelSlot && Mt && (0, RK.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, RK.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: vt("buildAFactory2Game:machineFuel")
                }), (0, RK.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: vt("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": vt("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, RK.jsx)(Sq.d, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, RK.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, RK.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: vt(zD(ct))
              }), (0, RK.jsx)(rD, {
                running: "running" === st,
                opMs: ct.opMs,
                opLeftMs: et,
                updateCount: Bt.updateCount
              })]
            }), ct.outputSlots.length > 0 && (0, RK.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, RK.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: vt("buildAFactory2Game:machineOutput")
              }), (0, RK.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: ct.outputSlots.map((tt => (0, RK.jsx)("div", {
                  children: Nt(tt)
                }, tt)))
              })]
            }), null !== mt && Pt && (0, RK.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, RK.jsx)("div", {
                style: {
                  height: 100 * mt / ht + "%"
                }
              })
            })]
          }), yt && null !== ft && (0, RK.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, RK.jsx)(Sq.d, {
              name: "arrows-rotate"
            }), vt(db(ct) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(ft)
            })]
          }), (Xt || Ft) && (0, RK.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, RK.jsx)(Sq.d, {
              name: "fire"
            }), vt(Xt ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), St.couplable && (0, RK.jsx)(EW, {
            kind: zt,
            tier: Zt,
            coupled: Mt,
            level: Ht,
            slot: gt === St.fuelSlot ? ut : null !== gt ? Nt(gt) : null
          }), null !== mt && !Pt && !0 === (null === Ot || void 0 === Ot ? void 0 : Ot.reactorPowered) && (0, RK.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: vt("buildAFactory2Game:machineReactorPowered")
          }), null !== mt && !Pt && !0 !== (null === Ot || void 0 === Ot ? void 0 : Ot.reactorPowered) && (0, RK.jsx)(YW, {
            stored: mt,
            cap: ht,
            rates: null !== (nt = null === Ot || void 0 === Ot ? void 0 : Ot.powerRates) && void 0 !== nt ? nt : null
          }), (null === Ot || void 0 === Ot ? void 0 : Ot.water) && (0, RK.jsx)(dD, {
            water: Ot.water,
            at: lt,
            side: Ot.cryo ? "waterIn" : null
          }), (null === Ot || void 0 === Ot ? void 0 : Ot.cryo) && (0, RK.jsx)(dD, {
            water: Ot.cryo,
            at: lt,
            side: "cryoOut"
          }), null !== Ot && void 0 !== Ot && Ot.inertCoupler ? (0, RK.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: vt("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, jK.d)(vt, Ot.inertCoupler)
            })
          }) : null !== wt && (0, RK.jsx)("div", {
            className: Bq()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== st
            }),
            children: vt(wt, At ? RD(vt, At.input, At.short) : void 0)
          })]
        }), (0, RK.jsxs)("div", {
          className: Bq()("Baf2MachineSide", {
            Baf2SynthSide: yj(St)
          }),
          children: [yj(St) && (0, RK.jsx)(gW, {
            Xq: lt,
            taught: null !== (ot = null === Ot || void 0 === Ot ? void 0 : Ot.taught) && void 0 !== ot ? ot : null
          }, lt.join(",")), Pt && (0, RK.jsx)(vW, {
            kind: zt,
            def: ct,
            Xq: lt,
            power: Yt,
            stored: null !== mt && void 0 !== mt ? mt : 0,
            cap: ht
          }), Et(St) && (0, RK.jsx)(ZW, {
            Xq: lt,
            input: null !== (rt = null === Ot || void 0 === Ot ? void 0 : Ot.input) && void 0 !== rt ? rt : null,
            drops: null !== (it = null === Ot || void 0 === Ot ? void 0 : Ot.farm) && void 0 !== it ? it : null,
            seconds: String(ct.opMs / 1e3)
          }), !Pt && !Et(St) && !yj(St) && (0, RK.jsx)(wK, {
            kind: zt,
            def: ct,
            input: null !== (Rt = null === Ot || void 0 === Ot ? void 0 : Ot.input) && void 0 !== Rt ? Rt : null,
            tier: null !== Zt && void 0 !== Zt ? Zt : 1,
            noSeeds: !0 === (null === Ot || void 0 === Ot ? void 0 : Ot.noSeeds)
          })]
        })]
      })
    }

    function BD(tt, jt, bt, dt) {
      var qt;
      const Kt = ej[tt],
        Wt = [Kt.inputSlot, Kt.fuelSlot, ...null !== (qt = Kt.inputSlots) && void 0 !== qt ? qt : []].filter((tt => null !== tt));
      return {
        render: qt => {
          let {
            Xq: Kt,
            renderSlot: Wt
          } = qt;
          return (0, RK.jsx)(eW.Provider, {
            value: dt,
            children: (0, RK.jsx)(lD, {
              kind: tt,
              Xq: Kt,
              store: jt,
              power: bt,
              renderSlot: Wt
            })
          })
        },
        quickMoveRange: Wt.length > 0 ? [Math.min(...Wt), Math.max(...Wt) + 1] : [0, 0],
        className: TD(tt)
      }
    }
    const YD = "Assembler";

    function ND(tt) {
      var jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct;
      let {
        Xq: Jt,
        store: Vt,
        renderSlot: pt
      } = tt;
      const {
        t: It
      } = (0, Oq.J)(), Tt = nD(Vt, Jt), nt = null !== (jt = null === Tt || void 0 === Tt ? void 0 : Tt.tier) && void 0 !== jt ? jt : 1, ot = null !== (bt = null === Tt || void 0 === Tt ? void 0 : Tt.taught) && void 0 !== bt ? bt : null, rt = wj(YD, {
        coupled: !1,
        taught: ot
      }), it = null !== (dt = rt.bench) && void 0 !== dt ? dt : null, Rt = null !== (qt = null === Tt || void 0 === Tt ? void 0 : Tt.status) && void 0 !== qt ? qt : null, zt = null !== (Kt = null === Tt || void 0 === Tt ? void 0 : Tt.power) && void 0 !== Kt ? Kt : null, lt = null !== (Wt = null === Tt || void 0 === Tt ? void 0 : Tt.powerCap) && void 0 !== Wt ? Wt : 4e3;
      return (0, RK.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, RK.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, RK.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: It((0, jK.c)(YD))
          }), it && (0, RK.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [It("buildAFactory2Game:benchMakes"), (0, RK.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, RK.jsx)(Mq.d, {
                itemName: it.output,
                amount: 0
              })
            }), (null === Tt || void 0 === Tt ? void 0 : Tt.taughtName) && (0, RK.jsx)(Hq.b, {
              text: Tt.taughtName
            }), it.outputAmount > 1 && (0, RK.jsxs)("span", {
              children: ["\xd7", it.outputAmount]
            })]
          }), !it && (0, RK.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: It("buildAFactory2Game:benchTeachHint")
          }), (0, RK.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, RK.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Dt = rt.inputSlots) && void 0 !== Dt ? Dt : []).map(((tt, jt) => {
                const bt = null === it || void 0 === it ? void 0 : it.inputs[jt];
                return (0, RK.jsxs)("div", {
                  className: Bq()("Baf2BenchInput", {
                    Spare: !bt
                  }),
                  children: [(0, RK.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [pt(tt), bt && (0, RK.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, RK.jsx)(Mq.d, {
                        itemName: bt.item,
                        amount: 0
                      })
                    })]
                  }), (0, RK.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: bt ? `\xd7${bt.amount}` : "\xa0"
                  })]
                }, tt)
              }))
            }), (0, RK.jsx)(rD, {
              running: "running" === Rt,
              opMs: rt.opMs,
              opLeftMs: null !== (Qt = null === Tt || void 0 === Tt ? void 0 : Tt.opLeftMs) && void 0 !== Qt ? Qt : null,
              updateCount: Vt.updateCount
            }), (0, RK.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, RK.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: It("buildAFactory2Game:machineOutput")
              }), (0, RK.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: rt.outputSlots.map((tt => (0, RK.jsx)("div", {
                  children: pt(tt)
                }, tt)))
              })]
            })]
          }), null !== zt && (0, RK.jsx)(YW, {
            stored: zt,
            cap: lt,
            rates: null !== (Ct = null === Tt || void 0 === Tt ? void 0 : Tt.powerRates) && void 0 !== Ct ? Ct : null
          }), null !== Rt && (0, RK.jsx)("div", {
            className: Bq()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Rt
            }),
            children: It(VD(YD, Rt, Tt, !1))
          }), it && it.inputs.length > 1 && (0, RK.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: It("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, RK.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, RK.jsx)(tW, {
            taught: ot,
            tier: nt
          }), it && (0, RK.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: It("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function vD(tt) {
      var jt;
      const bt = null !== (jt = ej[YD].inputSlots) && void 0 !== jt ? jt : [];
      return {
        render: jt => {
          let {
            Xq: bt,
            renderSlot: dt
          } = jt;
          return (0, RK.jsx)(ND, {
            Xq: bt,
            store: tt,
            renderSlot: dt
          })
        },
        quickMoveRange: [Math.min(...bt), Math.max(...bt) + 1],
        className: TD(YD)
      }
    }
    var OD = bt(75),
      SD = bt(1136),
      MD = bt(2957);
    const HD = 600,
      cD = .5,
      sD = 4,
      mD = 1200,
      eD = 140,
      UD = 100,
      GD = 32,
      xD = 16,
      hD = 100.5,
      ZD = 90,
      PD = 1.5,
      uD = 50;

    function gD(tt) {
      switch (cb(tt)) {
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
    const XD = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function ED(tt) {
      const jt = Math.ceil(60 * tt / UD);
      return {
        fuel: Math.max(GD, jt),
        waste: Math.max(xD, jt)
      }
    }

    function FD(tt, jt, bt) {
      const [dt, qt, Kt] = [tt - 2, jt - 2, bt - 2];
      return 2 * (dt * qt + qt * Kt + Kt * dt) * eD
    }

    function yD(tt, jt, bt) {
      return Math.max(0, tt - 2) * Math.max(0, jt - 2) * Math.max(0, bt - 2)
    }

    function LD(tt, jt) {
      const [bt, dt, qt] = tt, Kt = bt * dt * qt, Wt = new Float32Array(Kt);
      let Dt = 0,
        Qt = 0,
        Ct = 0,
        Jt = 0,
        Vt = 0;
      const pt = (tt, Kt, Wt) => tt < 0 || tt >= bt || Kt < 0 || Kt >= dt || Wt < 0 || Wt >= qt ? 0 : jt[(Kt * qt + Wt) * bt + tt];
      for (let ot = 0; ot < dt; ot++)
        for (let tt = 0; tt < qt; tt++)
          for (let dt = 0; dt < bt; dt++) {
            const Kt = (ot * qt + tt) * bt + dt,
              It = jt[Kt];
            if (1 === It) {
              Dt++;
              let jt = 0;
              for (const [bt, qt, Kt] of XD) {
                const Wt = pt(dt + bt, ot + qt, tt + Kt);
                1 !== Wt && 2 !== Wt || jt++
              }
              Wt[Kt] = HD * (1 + cD * Math.min(jt, sD)), Jt += Wt[Kt]
            } else if (2 === It) Qt++;
            else if (3 === It) {
              Ct++;
              XD.some((jt => {
                let [bt, qt, Kt] = jt;
                return 1 === pt(dt + bt, ot + qt, tt + Kt)
              })) && (Vt += mD)
            }
          }
      const It = FD(bt + 2, dt + 2, qt + 2),
        Tt = Math.min(Jt, Vt, It),
        nt = Dt > 0 ? Jt * UD / Dt : 0;
      return {
        rods: Dt,
        graphite: Qt,
        channels: Ct,
        fuelHeat: Jt,
        cooling: Vt,
        size: It,
        max: Tt,
        vol: Kt,
        powerPerUnit: nt,
        pelletsPerMin: nt > 0 ? Tt / nt * 60 : 0,
        waterPerS: Tt * At.r,
        rodHeat: Wt
      }
    }
    const kD = 0,
      fD = 1,
      wD = 6,
      AD = 7,
      ta = 8;

    function ja(tt, jt) {
      const [bt, dt, qt] = tt, Kt = new Uint8Array(bt * dt * qt), Wt = (tt, Kt, Wt) => tt < 0 || tt >= bt || Kt < 0 || Kt >= dt || Wt < 0 || Wt >= qt ? 0 : jt[(Kt * qt + Wt) * bt + tt];
      for (let Dt = 0; Dt < dt; Dt++)
        for (let tt = 0; tt < qt; tt++)
          for (let dt = 0; dt < bt; dt++) {
            const Qt = (Dt * qt + tt) * bt + dt,
              Ct = jt[Qt];
            if (1 === Ct) {
              let jt = 0;
              for (const [bt, qt, Kt] of XD) {
                const Qt = Wt(dt + bt, Dt + qt, tt + Kt);
                jt += 1 === Qt || 2 === Qt ? 1 : 0
              }
              Kt[Qt] = fD + Math.min(jt, sD)
            } else if (3 === Ct) {
              const jt = XD.some((jt => {
                let [bt, qt, Kt] = jt;
                return 1 === Wt(dt + bt, Dt + qt, tt + Kt)
              }));
              Kt[Qt] = jt ? wD : AD
            } else 2 === Ct && (Kt[Qt] = ta)
          }
      return Kt
    }

    function ba(tt) {
      return tt.fuelHeat <= tt.cooling && tt.fuelHeat <= tt.size ? "fuel" : tt.cooling <= tt.size ? "cooling" : "size"
    }
    const da = ZD;

    function qa(tt, jt, bt) {
      return Math.round(tt * jt * bt * 25e3 * (1 + .25 * (Math.min(tt, jt, bt) - 2)))
    }

    function Ka(tt) {
      return Math.max(0, Math.min(At.g, tt))
    }

    function Wa(tt, jt, bt) {
      const dt = jt * Ka(bt);
      return tt <= 0 ? 0 : dt > 0 ? Math.min(200, 100 * tt / dt) : 200
    }

    function Da(tt, jt) {
      const bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? PD : 1;
      return Math.min(tt.fuelHeat * bt, tt.cooling * Ka(jt), tt.size * bt)
    }

    function aa(tt) {
      return 2 + tt / 10
    }
    const Qa = "buildAFactory2Game:";

    function Ca(tt) {
      var jt;
      return null !== (jt = tt.baf2RxMood) && void 0 !== jt ? jt : function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const bt = [
          ["calm", 50],
          ["warm", da],
          ["hot", hD]
        ];
        for (const [dt, qt] of bt)
          if (tt < qt + (dt === jt ? 3 : 0)) return dt;
        return "alarm"
      }(tt.baf2RxHeat)
    }
    const Ja = 120;

    function Va(tt) {
      const jt = tt.baf2RxState;
      if ("running" === jt && tt.baf2RxHeat > hD) return {
        label: `${Qa}rxState_tooHot`,
        tone: "bad",
        fix: `${Qa}rxFix_tooHot`
      };
      switch (jt) {
        case "running":
          return {
            label: `${Qa}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${Qa}rxState_idle`, tone: "off", fix: `${Qa}rxFix_idle`
          };
        case "scram":
          return {
            label: `${Qa}rxState_scram`, tone: "off", fix: tt.baf2RxHeat < uD ? `${Qa}rxFix_scramCool` : `${Qa}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${Qa}rxState_${jt}`, tone: "off", fix: `${Qa}rxFix_${jt}`
          };
        case "melted":
          return {
            label: `${Qa}rxState_melted`, tone: "bad", fix: `${Qa}rxFix_melted`
          };
        default:
          return {
            label: `${Qa}rxState_${jt}`, tone: "warn", fix: `${Qa}rxFix_${jt}`
          }
      }
    }

    function pa(tt) {
      const [jt, bt, dt] = tt.baf2RxStats;
      return {
        fuelHeat: jt,
        cooling: bt * (tt.baf2RxCryo ? Math.max(1, Ka(tt.baf2RxWater / 100)) : 1),
        size: dt
      }
    }

    function Ia(tt) {
      var jt;
      const bt = "idle" === tt.baf2RxState || "running" === tt.baf2RxState && tt.baf2RxHeat <= hD || "scram" === tt.baf2RxState && tt.baf2RxHeat < uD;
      if (0 === (tt.baf2RxFlags & zj) || !tt.baf2RxFormed || !bt) return null;
      const {
        fuelHeat: dt,
        cooling: qt,
        size: Kt
      } = pa(tt), Wt = Math.min(dt, qt, Kt), Dt = ba({
        fuelHeat: dt,
        cooling: qt,
        size: Kt
      }), Qt = "cooling" === Dt && !0 === tt.baf2RxCryoOpen && !tt.baf2RxCryo, Ct = null !== (jt = tt.baf2RxCells) && void 0 !== jt ? jt : "", Jt = ("fuel" === Dt || "cooling" === Dt && !0 === tt.baf2RxCryo) && Ct.length > 0 && !Ct.includes(String(0)), Vt = Qt ? "Cryo" : "scram" === tt.baf2RxState ? "Off" : "";
      return Wt < 12e3 ? {
        key: `${Qa}rxGrow_${Jt?"full":Dt}${Vt}`,
        amount: Wt
      } : null
    }

    function Ta(tt, jt) {
      return tt[0] === jt[0] && tt[1] === jt[1] && tt[2] === jt[2]
    }

    function na(tt) {
      return [...tt].sort(((tt, jt) => Number(jt[2] < jt[1]) - Number(tt[2] < tt[1])))
    }

    function oa(tt, jt) {
      return jt.some((jt => {
        let [bt, dt] = jt;
        return !(dt <= 0) && ["edge", "cap", "wall", "inside"].some((jt => bt === Wd(tt, jt)))
      }))
    }

    function ra(tt, jt, bt) {
      const dt = tt.baf2RxFuel - tt.baf2RxPu > 0 ? bt : 0;
      return {
        full: tt.baf2RxWaste > jt - 3,
        fullInS: dt > 0 ? Math.max(0, jt - tt.baf2RxWaste) / dt : null
      }
    }
    const ia = {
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

    function Ra(tt) {
      return za[tt]
    }
    const za = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function la(tt) {
      let [jt, bt, dt] = tt;
      return Math.ceil(FD(jt, bt, dt) * At.r)
    }

    function Ba(tt, jt) {
      return "battery" === tt ? jt[0] * jt[1] * jt[2] : function(tt) {
        let [jt, bt, dt] = tt;
        return jt * bt * dt - Math.max(0, jt - 2) * Math.max(0, bt - 2) * Math.max(0, dt - 2)
      }(jt) - 1
    }

    function Ya(tt) {
      const jt = Math.max(0, tt);
      if (jt < 10) return String(Math.round(10 * jt) / 10);
      if (jt < 1e4) return Math.round(jt).toLocaleString("en-US");
      if (jt < 1e6) return `${jt<1e5?(Math.floor(jt/100)/10).toFixed(1):Math.floor(jt/1e3)}k`;
      const bt = jt / 1e6;
      return `${bt<10?(Math.floor(100*bt)/100).toFixed(2):bt<100?(Math.floor(10*bt)/10).toFixed(1):Math.floor(bt)}M`
    }

    function Na(tt) {
      return tt <= 0 ? "0" : tt >= 10 ? String(Math.round(tt)) : tt.toFixed(tt >= 1 ? 1 : 2)
    }

    function va(tt) {
      const jt = Ab(tt, 0),
        bt = Ab(tt, Lb(tt) - 1);
      return {
        lo: [Math.min(jt[0], bt[0]), Math.min(jt[1], bt[1]), Math.min(jt[2], bt[2])],
        hi: [Math.max(jt[0], bt[0]) + 1, Math.max(jt[1], bt[1]) + 1, Math.max(jt[2], bt[2]) + 1]
      }
    }

    function Oa(tt, jt, bt) {
      const dt = [jt[0] - tt[0], jt[1] - tt[1], jt[2] - tt[2]],
        qt = [(tt[0] + jt[0]) / 2, (tt[1] + jt[1]) / 2, (tt[2] + jt[2]) / 2],
        Kt = [];
      for (let Wt = 0; Wt < 3; Wt++) {
        const Dt = (Wt + 1) % 3,
          Qt = (Wt + 2) % 3;
        for (const Ct of [tt[Dt], jt[Dt]])
          for (const Jt of [tt[Qt], jt[Qt]]) {
            const tt = [0, 0, 0],
              jt = [bt, bt, bt];
            tt[Wt] = qt[Wt], jt[Wt] = dt[Wt] + bt, tt[Dt] = Ct, tt[Qt] = Jt, Kt.push([tt, jt])
          }
      }
      return Kt
    }
    const Sa = "buildAFactory2Game:",
      Ma = [`${Sa}colNorth`, `${Sa}colEast`, `${Sa}colSouth`, `${Sa}colWest`];

    function Ha(tt, jt) {
      const [bt, dt, qt] = tt.baf2ColAt;
      return `baf2col ${bt} ${dt} ${qt} ${jt}`
    }

    function ca(tt) {
      return function(tt) {
        if (!Number.isFinite(tt)) return "";
        const jt = Math.max(1, Math.round(tt));
        if (jt < 60) return `${jt}s`;
        const bt = jt % 60;
        return 0 === bt ? jt / 60 + "m" : `${Math.floor(jt/60)}m ${bt}s`
      }(function(tt) {
        const jt = Dd.FOCUS_BY_LASERS[Math.max(0, Math.min(4, tt))];
        return jt > 0 ? Dd.NOVA_FOCUS / jt : 1 / 0
      }(tt))
    }

    function sa(tt) {
      const jt = Math.abs(Math.round(tt));
      return jt < 1e3 ? Math.round(tt).toLocaleString("en-US") : jt < 1e6 ? `${jt<1e5?(tt/1e3).toFixed(1).replace(/\.0$/,""):Math.round(tt/1e3)}k` : `${(tt/1e6).toFixed(jt<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function ma(tt, jt, bt) {
      if (Id(jt) >= 0) {
        const jt = function(tt, jt) {
          return tt.find((tt => {
            let {
              focus: bt
            } = tt;
            return bt[0] === jt[0] && bt[2] === jt[2] && (jt[1] === bt[1] || jt[1] === bt[1] - 1)
          }))
        }(tt, bt);
        if (!jt) return null;
        const qt = function(tt) {
          let jt = 0,
            bt = 0;
          for (let dt = 0; dt < 4; dt++) jt += tt.laser[dt] ? 1 : 0, bt += tt.live[dt] ? 1 : 0;
          return {
            lasers: jt,
            live: bt,
            focusPerS: Dd.FOCUS_BY_LASERS[bt],
            drawPerS: Dd.LASER_DRAW * bt
          }
        }({
          laser: jt.lasers,
          live: jt.live
        });
        if (0 === qt.lasers || "noLasers" === jt.state) return {
          key: `${Sa}lookColNoLasers`
        };
        if (0 === qt.live) return {
          key: `${Sa}lookColOff_blocked`
        };
        if (!(jt.on && qt.live > 0) && ("running" !== (dt = jt.state) && "slowed" !== dt)) return {
          key: `${Sa}lookColOff_${jt.state}`
        };
        if (qt.live < qt.lasers) return {
          key: `${Sa}lookColLasersSome`,
          params: {
            lasers: String(qt.lasers),
            live: String(qt.live)
          }
        };
        const Kt = jt.open.filter(Boolean).length;
        return Kt < 4 ? {
          key: `${Sa}lookColLasersSpots`,
          params: {
            live: String(qt.live),
            spots: String(Kt),
            time: ca(qt.live)
          }
        } : {
          key: `${Sa}lookColLasers`,
          params: {
            live: String(qt.live),
            time: ca(qt.live)
          }
        }
      }
      var dt;
      if (!Td(jt)) return null;
      const qt = function(tt, jt) {
        for (const bt of tt) {
          const tt = Rd(bt.focus, [jt[0], jt[1], jt[2]]);
          if (tt && tt.OW === Dd.LASER_D && bt.lasers[tt.dir]) return {
            entry: bt,
            dir: tt.dir
          }
        }
        return null
      }(tt, bt);
      if (!qt) return {
        key: `${Sa}lookLaserNoCollider`
      };
      const {
        entry: Kt,
        dir: Wt
      } = qt;
      return Kt.open[Wt] ? Kt.live[Wt] ? {
        key: Kt.on ? `${Sa}lookLaserFiring` : `${Sa}lookLaserReady`
      } : {
        key: `${Sa}lookLaserBlocked`
      } : {
        key: `${Sa}lookLaserClosed`
      }
    }

    function ea(tt, jt) {
      const bt = [];
      for (let dt = 1; dt < Dd.LASER_D; dt++) tt & 1 << jt * (Dd.LASER_D - 1) + dt - 1 && bt.push(dt);
      return bt
    }
    const Ua = {
      firing: `${Sa}colSlotFiring`,
      ready: `${Sa}colSlotReady`,
      blocked: `${Sa}colSlotBlocked`,
      empty: `${Sa}colSlotEmpty`,
      closed: `${Sa}colSlotClosed`
    };

    function Ga(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Kt = Wq(tt),
        Wt = Wq(jt),
        Dt = Wq(bt),
        Qt = Dt.filter(Boolean).length,
        Ct = Kt.filter(Boolean).length,
        Jt = [0, 1, 2, 3].map((tt => Wt[tt] ? Kt[tt] ? Dt[tt] ? dt ? "firing" : "ready" : "blocked" : (tt => ea(qt, tt).length > 0)(tt) ? "blocked" : "empty" : "closed")),
        Vt = Jt.indexOf("blocked"),
        pt = Vt < 0 && Ct > 0 ? Jt.indexOf("empty") : -1;
      return Jt.map(((tt, jt) => {
        const bt = jt === Vt ? {
          key: `${Sa}colSlotClear`
        } : jt === pt ? {
          key: `${Sa}colSlotAdd`,
          params: {
            time: ca(Math.min(4, Qt + 1))
          }
        } : null;
        return {
          dir: jt,
          tone: tt,
          title: {
            key: "blocked" !== tt || Kt[jt] ? Ua[tt] : `${Sa}colSlotGap`,
            keys: {
              dir: Ma[jt]
            }
          },
          hint: bt
        }
      }))
    }

    function xa(tt) {
      var jt;
      return "noPower" === tt.baf2ColState && tt.baf2ColRxState ? Va({
        baf2RxState: tt.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (jt = tt.baf2ColRxHeat) && void 0 !== jt ? jt : 0
      }) : null
    }

    function ha(tt) {
      const jt = Wq(tt.baf2ColSpots).filter(Boolean).length,
        bt = Wq(tt.baf2ColLive);
      let dt = 0,
        qt = 0;
      return Wq(tt.baf2ColLasers).forEach(((tt, jt) => {
        tt && (dt++, qt += bt[jt] ? 0 : 1)
      })), qt > 0 ? {
        key: `${Sa}colSubSome`,
        params: {
          blocked: String(qt),
          lasers: String(dt)
        }
      } : jt < 4 ? {
        key: `${Sa}colSubSpots`,
        params: {
          lasers: String(dt),
          spots: String(jt)
        }
      } : {
        key: `${Sa}colSub`,
        params: {
          lasers: String(dt)
        }
      }
    }

    function Za(tt) {
      const jt = xa(tt);
      if ("idle" === tt.baf2ColRxState && jt) return {
        key: `${Sa}colState_noPowerIdle`
      };
      if (jt) return {
        key: `${Sa}colState_noPowerReactor`,
        keys: {
          state: jt.label
        }
      };
      if ("noInput" !== tt.baf2ColState) return {
        key: `${Sa}colState_${tt.baf2ColState}`
      };
      const bt = String(Math.max(0, Dd.NOVA_SA - tt.baf2ColSa)),
        dt = String(Math.max(0, Dd.NOVA_GD - tt.baf2ColGd));
      return "0" !== bt && "0" !== dt ? {
        key: `${Sa}colState_noInput`,
        params: {
          sa: bt,
          gd: dt
        }
      } : "0" !== bt ? {
        key: `${Sa}colState_noStarAlloy`,
        params: {
          sa: bt
        }
      } : "0" !== dt ? {
        key: `${Sa}colState_noGlowDust`,
        params: {
          gd: dt
        }
      } : {
        key: `${Sa}colState_running`
      }
    }

    function Pa(tt) {
      return tt.baf2ColP < 0 ? `${Sa}colNext` : function(tt) {
        const jt = tt.baf2ColState;
        return tt.baf2ColP >= 0 && ("blocked" === jt || "noLasers" === jt || "noPower" === jt)
      }(tt) ? `${Sa}colStalled` : null === ua(tt) ? `${Sa}colMaking` : `${Sa}colNovaIn`
    }

    function ua(tt) {
      if (tt.baf2ColP < 0 || tt.baf2ColWant <= 0) return null;
      const jt = tt.baf2ColFocusPerS * Math.min(1, tt.baf2ColDraw / tt.baf2ColWant);
      return jt > 0 ? Math.max(0, Dd.NOVA_FOCUS - tt.baf2ColP) / jt : null
    }

    function ga(tt, jt) {
      const bt = [];
      for (let dt = 1; dt <= 3; dt++) {
        const qt = [tt[0], tt[1] - dt, tt[2]];
        if (!jt(qt)) return bt;
        bt.push(qt)
      }
      return []
    }

    function Xa(tt, jt) {
      const bt = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let dt = 0; dt < 4; dt++) {
        const qt = dt,
          Kt = rd(tt.focus, qt, Dd.LASER_D);
        if (tt.lasers[dt] || !tt.open[dt] || !jt(Kt)) continue;
        const Wt = [];
        for (let bt = 1; bt < Dd.LASER_D; bt++) {
          const dt = rd(tt.focus, qt, bt);
          jt(dt) || Wt.push(dt)
        }
        bt.supports.push(...ga(Kt, jt)), 0 === Wt.length ? bt.free.push(Kt) : (bt.blocked.push(Kt), bt.gaps.push(...Wt))
      }
      return bt
    }
    const Ea = Dd.LASER_D - .25,
      Fa = 4,
      ya = 2,
      La = 16;
    const ka = {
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
        blendMode: MD.f.Standard,
        soft: !0
      },
      fa = {
        green: ka,
        pink: {
          ...ka,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function wa(tt, jt) {
      const bt = {
        ...jt.params
      };
      for (const [qt, Kt] of Object.entries(null !== (dt = jt.keys) && void 0 !== dt ? dt : {})) {
        var dt;
        bt[qt] = tt(Kt)
      }
      return bt
    }
    const Aa = "buildAFactory2Game:",
      tQ = 2 * Dd.LASER_D + 1,
      jQ = Dd.LASER_D;

    function bQ(tt) {
      return tt(`${Aa}colFocusTip`, {
        need: sa(Dd.NOVA_FOCUS)
      })
    }

    function dQ(tt, jt) {
      return tt(jt.key, wa(tt, jt))
    }

    function qQ(tt) {
      const jt = tt.getStatus();
      return {
        status: jt,
        entry: jt ? tt.entryAtRoot(jt.baf2ColAt) : void 0
      }
    }

    function KQ(tt, jt) {
      return {
        left: 100 * (jQ + tt) / tQ + "%",
        top: 100 * (jQ + jt) / tQ + "%"
      }
    }

    function WQ(tt) {
      let {
        status: jt,
        entry: bt
      } = tt;
      const dt = Wq(jt.baf2ColLasers),
        qt = Wq(jt.baf2ColSpots),
        Kt = Wq(jt.baf2ColLive),
        Wt = !0 === (null === bt || void 0 === bt ? void 0 : bt.on),
        Dt = Dd.LASER_D,
        Qt = [];
      for (let It = 0; It < 4; It++) {
        const [tt, , jt] = od[It];
        if (Kt[It]) {
          const bt = 100 * (Dt - 1) / tQ,
            dt = tt + jt > 0 ? 100 * (jQ + 1) / tQ : 100 * (jQ - (Dt - 1)) / tQ,
            qt = 100 * (jQ + .35) / tQ,
            Kt = 30 / tQ,
            Ct = 0 !== tt ? {
              left: `${dt}%`,
              width: `${bt}%`,
              top: `${qt}%`,
              height: `${Kt}%`
            } : {
              top: `${dt}%`,
              height: `${bt}%`,
              left: `${qt}%`,
              width: `${Kt}%`
            };
          Qt.push((0, RK.jsx)("i", {
            className: Bq()("Baf2ColDiagramBeam", {
              Off: !Wt
            }),
            style: Ct
          }, `beam${It}`))
        }
        const bt = dt[It] ? "Baf2ColDiagramLaser" : qt[It] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        Qt.push((0, RK.jsx)("i", {
          className: bt,
          style: KQ(tt * Dt, jt * Dt)
        }, `spot${It}`))
      }
      for (let It = 0; It < 4; It++) {
        if (dt[It] || !qt[It]) continue;
        const [tt, , bt] = od[It];
        for (const dt of ea(null !== (Ct = jt.baf2ColGaps) && void 0 !== Ct ? Ct : 0, It)) {
          var Ct;
          Qt.push((0, RK.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: KQ(tt * dt, bt * dt)
          }, `gap${It},${dt}`))
        }
      }
      for (const [It, , Tt] of null !== (Jt = null === bt || void 0 === bt ? void 0 : bt.blockers) && void 0 !== Jt ? Jt : []) {
        var Jt, Vt, pt;
        const tt = It - (null !== (Vt = null === bt || void 0 === bt ? void 0 : bt.focus[0]) && void 0 !== Vt ? Vt : 0),
          jt = Tt - (null !== (pt = null === bt || void 0 === bt ? void 0 : bt.focus[2]) && void 0 !== pt ? pt : 0);
        Qt.push((0, RK.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: KQ(tt, jt)
        }, `block${tt},${jt}`))
      }
      return (0, RK.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [Qt, (0, RK.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function DQ(tt) {
      let {
        status: jt
      } = tt;
      const {
        t: bt
      } = (0, Oq.J)(), dt = Wq(jt.baf2ColLive).filter(Boolean).length;
      return (0, RK.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, RK.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: bQ(bt),
          children: bt(`${Aa}colLadder`)
        }), (0, RK.jsx)("ul", {
          children: [1, 2, 3, 4].map((tt => (0, RK.jsx)("li", {
            className: Bq()({
              On: tt === dt
            }),
            children: bt(`${Aa}colLadderChip`, {
              lasers: String(tt),
              time: ca(tt)
            })
          }, tt)))
        })]
      })
    }

    function aQ(tt) {
      let {
        item: jt,
        ED: bt,
        need: dt,
        cap: qt
      } = tt;
      const {
        t: Kt
      } = (0, Oq.J)(), Wt = Math.min(bt, dt);
      return (0, RK.jsxs)("li", {
        className: Bq()("Baf2ColTile", {
          Short: bt < dt
        }),
        children: [(0, RK.jsx)(QQ, {
          item: jt
        }), (0, RK.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Kt(`${Aa}colOutOf`, {
            amount: String(Wt),
            cap: String(dt)
          })
        }), (0, RK.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, RK.jsx)("i", {
            style: {
              width: 100 * Wt / dt + "%"
            }
          })
        }), bt > dt && (0, RK.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Kt(`${Aa}colIntakeHeld`, {
            amount: String(bt),
            cap: String(qt)
          })
        })]
      })
    }

    function QQ(tt) {
      let {
        item: jt
      } = tt;
      const {
        t: bt
      } = (0, Oq.J)();
      return (0, RK.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, RK.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, RK.jsx)(Mq.d, {
            itemName: jt,
            amount: 0
          })
        }), (0, RK.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, jK.d)(bt, jt)
        })]
      })
    }

    function CQ(tt) {
      switch (tt.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function JQ(tt) {
      var jt, bt, qt;
      let {
        store: Kt,
        close: Wt
      } = tt;
      const {
        t: Dt
      } = (0, Oq.J)(), Qt = UW(), {
        status: Ct,
        entry: Jt
      } = function(tt) {
        const [jt, bt] = (0, dt.useState)((() => qQ(tt)));
        return (0, dt.useEffect)((() => (bt(qQ(tt)), tt.subscribe((() => {
          bt(qQ(tt))
        })))), [tt]), jt
      }(Kt), [Vt, pt] = (0, dt.useState)(null), It = null === Ct || void 0 === Ct ? void 0 : Ct.baf2ColHold;
      (0, dt.useEffect)((() => {
        pt(null)
      }), [It]);
      const Tt = (0, dt.useRef)({
          p: -1,
          n: 0
        }),
        nt = null !== (jt = null === Ct || void 0 === Ct ? void 0 : Ct.baf2ColP) && void 0 !== jt ? jt : -1;
      nt < Tt.current.p && Tt.current.n++, Tt.current.p = nt;
      const ot = (0, dt.useRef)(null),
        [rt] = (0, dt.useState)((() => {
          return (tt = Kt.heldAtOpen()) === Jd || tt === Vd ? {
            key: `${Sa}colBeltItIn`,
            item: tt
          } : null;
          var tt
        }));
      if (!Ct) return null;
      const it = Ct.baf2ColMember,
        Rt = Ct.baf2ColP >= 0,
        zt = function(tt, jt) {
          if (tt.baf2ColP >= 0 && tt.baf2ColDraw > 0) {
            const jt = tt.baf2ColWant > 0 ? Math.min(1, tt.baf2ColDraw / tt.baf2ColWant) : 0;
            return {
              focus: tt.baf2ColFocusPerS * jt,
              draw: tt.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === tt.baf2ColState && jt && jt.draw > 0 ? {
            ...jt,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(Ct, ot.current);
      ot.current = zt.draw > 0 ? zt : null;
      const lt = "slowed" === Ct.baf2ColState || "noPower" === Ct.baf2ColState,
        Bt = ua(Ct),
        Yt = null !== Vt && void 0 !== Vt ? Vt : Ct.baf2ColHold,
        Nt = function(tt) {
          var jt, bt;
          return "idle" === tt.baf2ColRxState ? null : null !== (jt = null === (bt = xa(tt)) || void 0 === bt ? void 0 : bt.fix) && void 0 !== jt ? jt : null
        }(Ct),
        vt = null === Nt && null === rt ? function(tt) {
          var jt;
          const bt = tt.baf2ColSentTo;
          if (!bt) return null;
          const dt = null !== (jt = tt.baf2ColSentHeld) && void 0 !== jt ? jt : null;
          return {
            key: null === dt ? `${Sa}colNovaSentToMachine` : `${Sa}colNovaSentTo`,
            target: bt,
            ED: dt
          }
        }(Ct) : null,
        Ot = Rt ? Dt(`${Aa}colFocusOf`, {
          focus: sa(Ct.baf2ColP),
          need: sa(Dd.NOVA_FOCUS)
        }) : null;
      return (0, RK.jsx)(nW.b, {
        close: Wt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, RK.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, RK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RK.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, RK.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, RK.jsx)(Mq.d, {
                  itemName: Qd,
                  amount: 0
                })
              }), (0, RK.jsxs)("div", {
                children: [(0, RK.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, jK.d)(Dt, Qd)
                }), (0, RK.jsx)("p", {
                  children: dQ(Dt, ha(Ct))
                })]
              })]
            }), (0, RK.jsx)(oW.n, {
              onClick: Wt
            })]
          }), (0, RK.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, RK.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, RK.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, RK.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Dt(Pa(Ct), {
                    time: null === Bt ? "" : rK(Dt, Bt)
                  })
                }), (0, RK.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, RK.jsx)("i", {
                    style: {
                      width: (Rt ? 100 * Ct.baf2ColP / Dd.NOVA_FOCUS : 0) + "%"
                    }
                  }, Tt.current.n)
                }), (0, RK.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, RK.jsxs)("span", {
                    title: bQ(Dt),
                    children: [(0, RK.jsx)("b", {
                      children: sa(zt.focus)
                    }), " ", Dt(`${Aa}colFocusPerS`)]
                  }), (0, RK.jsxs)("span", {
                    className: Bq()("Baf2ColDraw", {
                      Short: lt
                    }),
                    children: [(0, RK.jsx)(Sq.d, {
                      name: "bolt"
                    }), lt ? Dt(`${Aa}colDrawOf`, {
                      draw: sa(Ct.baf2ColDraw),
                      want: sa(Ct.baf2ColWant)
                    }) : Dt(`${Aa}colPowerPerS`, {
                      rate: sa(zt.draw)
                    })]
                  }), null !== Ot && (0, RK.jsx)("span", {
                    className: "Soft",
                    children: Ot
                  })]
                })]
              }), (0, RK.jsx)("p", {
                className: Bq()("Baf2ColState", CQ(Ct)),
                children: dQ(Dt, Za(Ct))
              }), null !== Nt && (0, RK.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Dt(Nt)
              }), null === Nt && null !== rt && (0, RK.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Dt(rt.key, {
                  item: (0, jK.d)(Dt, rt.item)
                })
              }), vt && (0, RK.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Dt(vt.key, {
                  target: (0, jK.d)(Dt, vt.target),
                  amount: String(null !== (bt = vt.ED) && void 0 !== bt ? bt : 0)
                })
              }), (0, RK.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, RK.jsx)(aQ, {
                  item: Jd,
                  ED: Ct.baf2ColSa,
                  need: Dd.NOVA_SA,
                  cap: Dd.SA_CAP
                }), (0, RK.jsx)(aQ, {
                  item: Vd,
                  ED: Ct.baf2ColGd,
                  need: Dd.NOVA_GD,
                  cap: Dd.GD_CAP
                }), (0, RK.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, RK.jsx)(QQ, {
                    item: "Nova Matter"
                  }), (0, RK.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Dt(`${Aa}colNovaHeld`, {
                      amount: String(Ct.baf2ColOut),
                      cap: String(Dd.OUT_CAP)
                    })
                  }), it && (0, RK.jsx)(oW.q, {
                    className: "Baf2ColTake",
                    disabled: 0 === Ct.baf2ColOut,
                    onClick: () => {
                      Qt.send(Ha(Ct, "take"))
                    },
                    children: Dt(`${Aa}colTake`)
                  })]
                })]
              }), it && (0, RK.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": Yt,
                className: Bq()("Baf2ColHold", {
                  On: Yt
                }),
                onClick: tt => {
                  tt.detail > 0 && tt.currentTarget.blur(), pt(!Yt), Qt.send(Ha(Ct, "hold " + (Yt ? 0 : 1)))
                },
                children: [(0, RK.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, RK.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, RK.jsx)("b", {
                    children: Dt(`${Aa}colHold`)
                  }), (0, RK.jsx)("span", {
                    children: Dt(`${Aa}colHoldNote`)
                  })]
                })]
              })]
            }), (0, RK.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, RK.jsx)(WQ, {
                status: Ct,
                entry: Jt
              }), (0, RK.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Ga(Ct.baf2ColLasers, Ct.baf2ColSpots, Ct.baf2ColLive, zt.beamsOn, null !== (qt = Ct.baf2ColGaps) && void 0 !== qt ? qt : 0).map((tt => (0, RK.jsxs)("li", {
                  className: tt.tone,
                  children: [(0, RK.jsx)("b", {
                    children: dQ(Dt, tt.title)
                  }), null !== tt.hint && (0, RK.jsx)("span", {
                    children: dQ(Dt, tt.hint)
                  })]
                }, tt.dir)))
              }), (0, RK.jsx)(DQ, {
                status: Ct
              })]
            })]
          })]
        })
      })
    }
    const VQ = "buildAFactory2Game:",
      pQ = 36e5,
      IQ = 864e5;

    function TQ(tt, jt, bt) {
      return Math.max(0, Math.ceil((tt + jt - Math.max(bt, tt)) / 1e3))
    }

    function nQ(tt) {
      return tt.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function oQ(tt) {
      return "Homestead" === tt
    }

    function rQ(tt) {
      return function(tt) {
        let jt = 0;
        for (const bt of tt) {
          const tt = /^Island ([1-9]\d{0,5})$/.exec(bt);
          tt && (jt = Math.max(jt, Number(tt[1])))
        }
        return `Island ${jt+1}`
      }(tt.map((tt => tt.baf2IslandName)))
    }

    function iQ(tt, jt) {
      return function(tt) {
        return `${VQ}islandsBlocked${tt[0].toUpperCase()}${tt.slice(1)}`
      }("degraded" === tt && 0 === jt ? "stuck" : tt)
    }

    function RQ(tt) {
      return tt.filter((tt => {
        var jt;
        return !tt.baf2IslandActive && void 0 === tt.baf2IslandUnreadable && void 0 === (null === (jt = tt.baf2IslandCoop) || void 0 === jt ? void 0 : jt.baf2CoopState)
      })).length
    }

    function zQ(tt) {
      return "coopMoving" === tt || "coopUnreachable" === tt
    }

    function lQ(tt, jt) {
      const bt = jt > 0;
      return {
        change: null === tt && !bt,
        switch: (null === tt || "degraded" === tt || zQ(tt)) && !bt,
        rename: "loading" !== tt && "degraded" !== tt && "stuck" !== tt
      }
    }

    function BQ(tt, jt) {
      return void 0 === tt || "corrupt" === tt && jt
    }
    const YQ = SW;

    function NQ(tt, jt, bt) {
      if (null !== tt && void 0 !== tt && tt.untilGone) {
        var dt;
        return !("dismiss" === tt.untilGone && void 0 === (null === (dt = jt.baf2IslandCoop) || void 0 === dt ? void 0 : dt.baf2CoopState)) && bt - tt.atMs < 32500
      }
      return void 0 !== tt && bt - tt.atMs < YQ && jt.baf2IslandName === tt.from
    }
    const vQ = SW;

    function OQ(tt) {
      return "core" === (null === tt || void 0 === tt ? void 0 : tt.kind) ? tt.core : "islands" === (null === tt || void 0 === tt ? void 0 : tt.kind) ? tt.backToCore : void 0
    }

    function SQ(tt) {
      return `\0${tt}\0`
    }

    function MQ(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dt = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Kt of Object.keys(bt)) dt[Kt] = SQ(Kt);
      let qt = Object.keys(dt).length > 0 ? tt(jt, dt) : tt(jt);
      for (const [Kt, Wt] of Object.entries(bt)) qt = qt.split(SQ(Kt)).join(Wt);
      return qt
    }

    function HQ(tt, jt) {
      return tt ? jt ? "enabled" : "disabled" : "hidden"
    }
    const cQ = {
      removed: `${VQ}islandsCoopRemoved`,
      deleted: `${VQ}islandsCoopDeleted`,
      notReady: `${VQ}islandsCoopNotReady`,
      gone: `${VQ}islandsCoopGone`
    };

    function sQ(tt) {
      var jt;
      return "member" !== (null === (jt = tt.baf2IslandCoop) || void 0 === jt ? void 0 : jt.baf2CoopRole) && "newer" !== tt.baf2IslandUnreadable
    }

    function mQ(tt, jt, bt, dt, qt, Kt) {
      const Wt = tt.baf2IslandActive,
        Dt = tt.baf2IslandUnreadable,
        Qt = tt.baf2IslandCoop,
        Ct = function(tt, jt, bt) {
          return {
            switch: tt.switch && void 0 === jt,
            delete: tt.change && BQ(jt, bt)
          }
        }(jt, Dt, dt),
        Jt = Wt && void 0 !== Qt && void 0 === Qt.baf2CoopState && "coopUnreachable" === Kt,
        Vt = {
          switch: HQ((!Wt || Jt) && void 0 === Dt, Jt || Ct.switch),
          switchLabel: Jt ? "tryAgain" : "switch",
          rename: HQ(!0, jt.rename),
          delete: HQ(!Wt, Ct.delete),
          deleteWaits: !Wt && BQ(Dt, dt),
          people: HQ(void 0 !== tt.baf2IslandInvitable || qt && Wt && void 0 === Dt && void 0 === Qt, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        pt = !Wt && Ct.delete;
      if (void 0 === Qt) return bt ? {
        ...Vt,
        delete: HQ(!Wt, !1),
        deleteWaits: !1,
        note: pt ? {
          key: `${VQ}islandsCoopKeepOwn`
        } : null
      } : Vt;
      const It = Qt.baf2CoopState,
        Tt = Qt.baf2CoopMembers.length > 1,
        nt = {
          ...Vt,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== It && "member" === Qt.baf2CoopRole) return {
        ...nt,
        dismiss: HQ(!0, jt.rename),
        note: {
          key: cQ[It],
          names: {
            owner: Qt.baf2CoopOwner
          }
        }
      };
      if (void 0 !== It) {
        let tt = {
          key: `${VQ}islandsCoopOwnLost`
        };
        return pt && Tt ? tt = {
          key: `${VQ}islandsCoopDeleteMembers`
        } : pt && bt && (tt = {
          key: `${VQ}islandsCoopKeepOwn`
        }), {
          ...nt,
          delete: HQ(!Wt, Ct.delete && !Tt && !bt),
          deleteWaits: Vt.deleteWaits && !Tt && !bt,
          note: tt
        }
      }
      if ("member" === Qt.baf2CoopRole) return {
        ...Vt,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: HQ(!0, Wt ? jt.switch : jt.rename)
      };
      const ot = Qt.baf2CoopManageHere;
      let rt = null;
      var it;
      ot || Wt ? pt && Tt ? rt = {
        key: `${VQ}islandsCoopDeleteMembers`
      } : pt && bt && (rt = {
        key: `${VQ}islandsCoopKeepOwn`
      }) : rt = {
        key: null !== (it = Qt.baf2CoopLeft) && void 0 !== it && it.length ? `${VQ}islandsCoopManageThereClaim` : `${VQ}islandsCoopManageThere`
      };
      return {
        ...Vt,
        rename: HQ(!0, jt.rename && ot),
        delete: HQ(!Wt, Ct.delete && !Tt && !bt),
        deleteWaits: Vt.deleteWaits && !Tt && !bt,
        people: "enabled",
        peopleLabel: "players",
        unshare: HQ(ot && Wt && !Tt, jt.change),
        remove: ot,
        note: rt
      }
    }

    function eQ(tt) {
      var jt;
      const bt = tt.baf2IslandCoop;
      if ("owner" !== (null === bt || void 0 === bt ? void 0 : bt.baf2CoopRole) || void 0 !== bt.baf2CoopState || null === (jt = bt.baf2CoopLeft) || void 0 === jt || !jt.length) return null;
      const dt = tt.baf2IslandActive && bt.baf2CoopManageHere;
      return {
        left: bt.baf2CoopLeft,
        claim: dt,
        goThere: !dt && bt.baf2CoopManageHere
      }
    }

    function UQ(tt) {
      return tt.baf2CoopMembers.length >= tt.baf2CoopMax
    }

    function GQ(tt, jt, bt) {
      return void 0 !== tt && jt < tt.answer && bt - tt.atMs < YQ
    }
    const xQ = "buildAFactory2Game:";

    function hQ(tt, jt) {
      return {
        onKeyDown: bt => {
          bt.stopPropagation(), bt.nativeEvent.isComposing || 229 === bt.nativeEvent.keyCode || ("Enter" === bt.key ? (bt.preventDefault(), tt()) : "Escape" === bt.key && (bt.preventDefault(), jt()))
        }
      }
    }

    function ZQ(tt) {
      return {
        onKeyDown: jt => {
          "Escape" !== jt.key || jt.nativeEvent.isComposing || (jt.preventDefault(), jt.stopPropagation(), tt())
        }
      }
    }

    function PQ(tt) {
      tt.currentTarget.select()
    }

    function uQ(tt, jt) {
      (0, dt.useEffect)((() => {
        var bt;
        tt && (null === (bt = jt.current) || void 0 === bt || bt.scrollIntoView({
          block: "nearest"
        }))
      }), [tt, jt])
    }

    function gQ(tt) {
      const [jt, bt] = (0, dt.useState)(null);
      return (0, dt.useEffect)((() => {
        const jt = document.querySelector(".UiRequests"),
          dt = tt.current;
        if (!jt || !dt || "undefined" === typeof ResizeObserver) return;
        const qt = () => {
          const tt = jt.getBoundingClientRect(),
            qt = dt.getBoundingClientRect(),
            Kt = dt.parentElement,
            Wt = Kt && parseFloat(getComputedStyle(Kt).paddingTop) || 0,
            Dt = function(tt, jt, bt, dt) {
              if (!tt || tt.height <= 0 || tt.right <= jt.left || tt.left >= jt.right) return null;
              const qt = Math.max(dt, tt.bottom + 8);
              return {
                marginTop: Math.round(qt - dt),
                maxHeight: Math.max(0, Math.floor(bt - qt - dt))
              }
            }(tt, qt, window.innerHeight, Wt);
          bt((tt => (null === tt || void 0 === tt ? void 0 : tt.marginTop) === (null === Dt || void 0 === Dt ? void 0 : Dt.marginTop) && (null === tt || void 0 === tt ? void 0 : tt.maxHeight) === (null === Dt || void 0 === Dt ? void 0 : Dt.maxHeight) ? tt : Dt))
        };
        qt();
        const Kt = new ResizeObserver(qt);
        return Kt.observe(jt), window.addEventListener("resize", qt), () => {
          Kt.disconnect(), window.removeEventListener("resize", qt)
        }
      }), [tt]), jt
    }

    function XQ() {
      (0, dt.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function EQ(tt) {
      (0, dt.useEffect)((() => {
        var jt;
        null === (jt = tt.current) || void 0 === jt || jt.focus()
      }), [tt])
    }

    function FQ(tt) {
      const [jt, bt] = (0, dt.useState)(Date.now);
      return (0, dt.useEffect)((() => {
        const jt = window.setInterval((() => {
          bt(Date.now())
        }), tt);
        return () => {
          window.clearInterval(jt)
        }
      }), [tt]), jt
    }

    function yQ(tt) {
      let {
        tier: jt,
        t: bt
      } = tt;
      const {
        kind: dt,
        short: qt
      } = ot(jt), Kt = It(jt, Tt), Wt = bt(`${xQ}${Kt.key}`, {
        ...Kt.params,
        name: bt(`${xQ}${rt(jt).nameKey}`)
      });
      return (0, RK.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, RK.jsx)("span", {
          className: Bq()("Baf2IslandTierPip", {
            Stage: "tier" !== dt
          }),
          "aria-hidden": "true",
          children: qt
        }), Wt]
      })
    }

    function LQ(tt) {
      let {
        note: jt,
        className: bt,
        t: dt
      } = tt;
      return (0, RK.jsx)("p", {
        className: Bq()("Baf2IslandNote", bt),
        children: MQ(dt, jt.key, jt.names, jt.params)
      })
    }
    const kQ = "buildAFactory2Game:";

    function fQ(tt) {
      let {
        message: jt,
        arrivedAtMs: bt,
        close: qt,
        leave: Kt
      } = tt;
      const Wt = UW(),
        {
          t: Dt
        } = (0, Oq.J)(),
        Qt = FQ(1e3),
        Ct = (0, dt.useRef)(null);
      XQ(), (0, dt.useEffect)((() => {
        var tt;
        null === (tt = Ct.current) || void 0 === tt || tt.focus()
      }), []);
      const Jt = TQ(bt, jt.baf2TransferInMs, Qt),
        Vt = bt + jt.baf2TransferInMs - 1e3,
        [pt, It] = (0, dt.useState)(null);
      (0, dt.useEffect)((() => {
        const tt = window.setTimeout((() => {
          It(Vt)
        }), Math.max(0, Vt - Date.now()));
        return () => {
          window.clearTimeout(tt)
        }
      }), [Vt]);
      const Tt = pt === Vt || Qt >= Vt,
        nt = jt.baf2TransferIsland,
        ot = jt.baf2TransferOwner;
      return (0, RK.jsx)(nW.b, {
        close: qt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, RK.jsxs)("section", {
          ref: Ct,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, RK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RK.jsxs)("div", {
              children: [(0, RK.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === ot ? MQ(Dt, `${kQ}islandsTransferOwn`, {
                  island: nt
                }) : MQ(Dt, `${kQ}islandsTransfer`, {
                  island: nt,
                  owner: ot
                })
              }), (0, RK.jsx)("p", {
                children: Tt ? Dt(`${kQ}islandsTransferNow`) : Dt(`${kQ}islandsTransferIn`, {
                  time: rK(Dt, Jt)
                })
              })]
            }), (0, RK.jsx)(oW.n, {
              ariaLabel: Dt(`${kQ}islandsClose`),
              onClick: qt
            })]
          }), !Tt && (0, RK.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, RK.jsx)("p", {
              className: "Baf2TransferNote",
              children: Dt(`${kQ}islandsTransferNote`)
            }), (0, RK.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, RK.jsx)(oW.f, {
                onClick: () => {
                  Wt.send("baf2coopstay"), Kt()
                },
                children: Dt(`${kQ}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var wQ = bt(1539),
      AQ = bt(1149),
      tC = bt.n(AQ);
    const jC = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const bC = "buildAFactory2Game:",
      dC = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function qC(tt, jt, bt) {
      return void 0 === jt ? bt : "string" === typeof jt ? jt : Array.isArray(jt) ? jt.map((jt => "string" === typeof jt ? jt : "translationKey" in jt ? tt(jt.translationKey) : "")).join("") : tt(jt.translationKey)
    }

    function KC(tt) {
      const jt = {};
      for (const [bt, dt] of Object.entries(null !== tt && void 0 !== tt ? tt : {})) jt[bt] = dt < 0 ? oK(dt) : dt.toLocaleString("en-US");
      return jt
    }

    function WC(tt, jt) {
      const bt = jt ? "touch" : "mouse";
      return {
        use: tt(`${bC}lookUse_${bt}`),
        Use: tt(`${bC}lookUseStart_${bt}`)
      }
    }
    const DC = (0, dt.memo)((function(tt) {
      let {
        item: jt
      } = tt;
      return (0, RK.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, RK.jsx)(Mq.d, {
          itemName: jt,
          amount: 0
        })
      })
    }));

    function aC(tt) {
      let {
        label: jt,
        percent: bt,
        progress: dt
      } = tt;
      return (0, RK.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, RK.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${jt}: ${dt}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": bt,
          children: (0, RK.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${bt}%`
            }
          })
        }), (0, RK.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: dt
        })]
      })
    }

    function QC(tt) {
      let {
        chips: jt
      } = tt;
      return (0, RK.jsx)("span", {
        className: "Baf2QuestChips",
        children: jt.map((tt => {
          let [jt, bt, dt] = tt;
          const qt = bt >= dt;
          return (0, RK.jsxs)("span", {
            className: Bq()("Baf2QuestChip", {
              Met: qt
            }),
            children: [(0, RK.jsx)(DC, {
              item: jt
            }), (0, RK.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: qt ? `\u2713${dt}` : `${bt}/${dt}`
            })]
          }, jt)
        }))
      })
    }

    function CC(tt, jt) {
      const {
        key: bt,
        params: dt
      } = It(jt, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return tt(`${bC}${bt}`, {
        ...dt,
        name: tt(`${bC}${rt(jt).nameKey}`)
      })
    }

    function JC(tt) {
      let {
        core: jt,
        t: bt
      } = tt;
      const [dt, qt] = jt, Kt = qt > 0 ? Math.floor(100 * dt / qt) : 100;
      return (0, RK.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": bt(`${bC}questCoreLabel`, {
          have: String(dt),
          need: String(qt)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Kt,
        children: [(0, RK.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: bt(`${bC}questCore`, {
            percent: String(Kt)
          })
        }), (0, RK.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, RK.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Kt}%`
            }
          })
        })]
      })
    }

    function VC(tt) {
      let {
        rows: jt,
        t: bt
      } = tt;
      const dt = jt.filter((tt => tt.done)).length;
      return (0, RK.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": bt(`${bC}questStepsProgress`, {
          done: String(dt),
          total: String(jt.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": jt.length,
        "aria-valuenow": dt,
        children: jt.map((tt => (0, RK.jsx)("span", {
          className: Bq()("Baf2QuestSegment", {
            Done: tt.done,
            Current: tt.current
          })
        }, tt.id)))
      })
    }
    const pC = (0, dt.memo)(TC, IC);

    function IC(tt, jt) {
      const bt = bt => tt.view.itemNames[bt] === jt.view.itemNames[bt];
      return tt.t === jt.t && tt.extra === jt.extra && (null === tt.row.item || bt(tt.row.item)) && tt.row.madeFor.every(bt) && tt.row.also.every(bt) && tC()(tt.row, jt.row)
    }

    function TC(tt) {
      let {
        row: jt,
        view: bt,
        t: dt,
        extra: qt
      } = tt;
      const {
        isTouchScreen: Kt
      } = (0, Rq.m)(["isTouchScreen"]), Wt = jt.item ? function(tt, jt, bt) {
        return 1 !== bt && jC.has(tt) ? vq(jt) : null
      }(jt.key, jt.item, jt.total) : null, Dt = Wt ? dt(Wt) : jt.item ? qC(dt, bt.itemNames[jt.item], jt.item) : "", Qt = jt.also.map((tt => qC(dt, bt.itemNames[tt], tt))), Ct = Qt.join(", "), Jt = function(tt, jt) {
        var bt;
        return jt.length < 2 ? null !== (bt = jt[0]) && void 0 !== bt ? bt : "" : tt(`${bC}listAnd`, {
          rest: jt.slice(0, -1).join(tt(`${bC}listComma`)),
          last: jt[jt.length - 1]
        })
      }(dt, [Dt, ...Qt]), Vt = dt(`${bC}${jt.key}`, {
        ...WC(dt, Kt),
        ...KC(jt.params),
        item: Dt,
        also: Ct,
        itemList: Jt,
        total: String(jt.total)
      }), [pt, ...It] = Vt.split("\n"), Tt = jt.total > 1 && !jt.done && !jt.away;
      return (0, RK.jsxs)("li", {
        className: Bq()("Baf2QuestStep", {
          Done: jt.done,
          Current: jt.current,
          JustFinished: jt.justFinished,
          Away: jt.away
        }),
        children: [!jt.done && null !== jt.item && (0, RK.jsx)(DC, {
          item: jt.item
        }), (jt.done || null === jt.item) && (0, RK.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: jt.done ? "\u2713" : "\u25cb"
        }), (0, RK.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, RK.jsx)("strong", {
            children: pt
          }), It.length > 0 && (0, RK.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: It.join(" ")
          }), !jt.done && jt.madeFor.length > 0 && (0, RK.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: dt("buildAFactory2Game:questRowFor", {
              items: jt.madeFor.map((tt => qC(dt, bt.itemNames[tt], tt))).join(" \u2192 ")
            })
          }), Tt && (0, RK.jsx)(aC, {
            label: pt,
            percent: Math.round(100 * jt.amount / jt.total),
            progress: `${jt.amount.toLocaleString("en-US")}/${jt.total.toLocaleString("en-US")}`
          }), !jt.done && !jt.away && jt.chips && jt.chips.length > 0 && (0, RK.jsx)(QC, {
            chips: jt.chips
          }), qt]
        })]
      })
    }
    const nC = "buildAFactory2Game:",
      oC = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      rC = {
        on: `${nC}tutorialButtonOn`,
        hud: `${nC}tutorialButtonHud`,
        off: `${nC}tutorialButtonOff`
      },
      iC = {
        on: `${nC}tutorialPickedOn`,
        hud: `${nC}tutorialPickedHud`,
        off: `${nC}tutorialPickedOff`
      };
    class RC {
      constructor(tt, jt, bt) {
        this.commands = tt, this.quests = jt, this.toasts = bt
      }
      next() {
        const tt = function(tt) {
            return st[(st.indexOf(tt) + 1) % st.length]
          }(this.quests.get().tutorial),
          jt = this.quests.setTutorial(tt);
        this.commands.send(`baf2tutorial ${tt} ${jt}`), this.toasts.show({
          baf2ToastText: [(0, et.ae)({
            translationKey: iC[tt]
          }, et.M.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function zC(tt, jt) {
      let [bt, dt] = jt;
      return tt(`${bC}${bt}`, KC(dt))
    }

    function lC(tt) {
      let [jt, bt] = tt;
      return jt + JSON.stringify(bt)
    }

    function BC(tt) {
      let {
        goal: jt,
        t: bt
      } = tt;
      return jt ? (0, RK.jsx)("span", {
        className: "Baf2BookGoal",
        children: bt(`${bC}${jt}`)
      }) : null
    }

    function YC(tt) {
      let {
        view: jt,
        t: bt
      } = tt;
      if (!jt.name) return null;
      const dt = gq(jt.rows);
      return (0, RK.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, RK.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: bt(`${bC}currentQuest`)
        }), (0, RK.jsx)("strong", {
          className: "Baf2BookTitle",
          children: zC(bt, jt.name)
        }), (0, RK.jsx)(BC, {
          goal: jt.goal,
          t: bt
        }), dt.length > 1 && (0, RK.jsx)(VC, {
          rows: dt,
          t: bt
        }), (0, RK.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: jt.rows.map((tt => (0, RK.jsx)(pC, {
            row: tt,
            view: jt,
            t: bt
          }, tt.id)))
        }), jt.reward && (0, RK.jsxs)("span", {
          className: "Baf2BookReward",
          children: [bt(`${bC}questReward`), (0, RK.jsx)(DC, {
            item: jt.reward
          }), qC(bt, jt.itemNames[jt.reward], jt.reward)]
        })]
      })
    }

    function NC(tt) {
      let {
        quest: jt,
        upcoming: bt,
        t: dt
      } = tt;
      return (0, RK.jsxs)("li", {
        className: Bq()("Baf2BookQuest", {
          Done: jt[3],
          Upcoming: bt
        }),
        children: [(0, RK.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: jt[3] ? "\u2713" : "\u25cb"
        }), (0, RK.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, RK.jsx)("strong", {
            className: "Baf2BookTitle",
            children: zC(dt, jt)
          }), (0, RK.jsx)(BC, {
            goal: jt[2],
            t: dt
          })]
        })]
      })
    }

    function vC(tt) {
      let {
        done: jt,
        total: bt,
        t: dt
      } = tt;
      const qt = bt > 0 ? Math.round(100 * jt / bt) : 0,
        Kt = dt(`${bC}questBookChapterProgress`, {
          done: String(jt),
          total: String(bt)
        });
      return (0, RK.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, RK.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Kt,
          "aria-valuemin": 0,
          "aria-valuemax": bt,
          "aria-valuenow": jt,
          children: (0, RK.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${qt}%`
            }
          })
        }), (0, RK.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Kt
        })]
      })
    }

    function OC(tt) {
      let {
        view: jt,
        tier: bt,
        quests: dt,
        t: qt
      } = tt;
      const Kt = bt === jt.tier,
        Wt = (null !== dt && void 0 !== dt ? dt : []).filter((tt => !tt[4])),
        Dt = (null !== dt && void 0 !== dt ? dt : []).filter((tt => tt[4])),
        Qt = Wt.filter((tt => tt[3])).length,
        Ct = Kt && jt.name ? lC(jt.name) : null,
        Jt = Wt.findIndex((tt => !tt[3] && lC(tt) === Ct));
      return (0, RK.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, RK.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, RK.jsx)("h3", {
            children: CC(qt, bt)
          }), Wt.length > 0 && (0, RK.jsx)(vC, {
            done: Qt,
            total: Wt.length,
            t: qt
          }), Kt && jt.core && (0, RK.jsx)(JC, {
            core: jt.core,
            t: qt
          })]
        }), (0, RK.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === dt && Kt && (0, RK.jsx)(YC, {
            view: jt,
            t: qt
          }), Wt.map(((tt, bt) => bt === Jt ? (0, RK.jsx)(YC, {
            view: jt,
            t: qt
          }, lC(tt)) : (0, RK.jsx)(NC, {
            quest: tt,
            upcoming: !tt[3],
            t: qt
          }, lC(tt))))]
        }), Kt && jt.side && (0, RK.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, RK.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: qt(`${bC}questSide`)
          }), (0, RK.jsx)("strong", {
            className: "Baf2BookTitle",
            children: zC(qt, jt.side.name)
          }), (0, RK.jsx)(BC, {
            goal: jt.side.goal,
            t: qt
          }), (0, RK.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, RK.jsx)(pC, {
              row: jt.side.row,
              view: jt,
              t: qt
            })
          })]
        }), Dt.length > 0 && (0, RK.jsxs)(RK.Fragment, {
          children: [(0, RK.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: qt(`${bC}questBookSidesDone`)
          }), (0, RK.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Dt.map((tt => (0, RK.jsx)(NC, {
              quest: tt,
              upcoming: !1,
              t: qt
            }, lC(tt))))
          })]
        })]
      })
    }

    function SC(tt) {
      var jt, bt, Kt;
      let {
        store: Wt,
        tutorial: Dt,
        close: Qt
      } = tt;
      const {
        t: Ct
      } = (0, Oq.J)(), Vt = (0, wQ.j)(Uq, Wt.get()), pt = null !== (jt = Vt.tier) && void 0 !== jt ? jt : 1, [It, Tt] = (0, dt.useState)(null), rt = (null === It || void 0 === It ? void 0 : It.at) === pt ? It.tier : pt, it = (0, dt.useRef)(null), Rt = null !== Vt.chapters;
      (0, dt.useEffect)((() => {
        var tt;
        it.current && (it.current.scrollTop = 0);
        const jt = null === (tt = it.current) || void 0 === tt ? void 0 : tt.querySelector(".Baf2BookQuest.Current");
        if (it.current && jt) {
          const tt = jt.getBoundingClientRect().bottom - it.current.getBoundingClientRect().bottom;
          tt > 0 && (it.current.scrollTop += Math.min(tt, jt.getBoundingClientRect().top - it.current.getBoundingClientRect().top))
        }
      }), [rt, Rt]);
      const zt = null === (bt = Vt.chapters) || void 0 === bt ? void 0 : bt.find((tt => {
        let [jt] = tt;
        return jt === rt
      }));
      return (0, RK.jsx)(nW.b, {
        close: Qt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, RK.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: dC,
          children: [(0, RK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RK.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: Ct(`${bC}questBookTitle`)
            }), (0, RK.jsx)(oW.q, {
              className: "Baf2BookTutorialButton",
              disabled: !Vt.tutorialKnown,
              ariaLabel: Ct(rC[Vt.tutorial]),
              title: Ct(rC[Vt.tutorial]),
              onClick: () => {
                Dt.next()
              },
              children: (0, RK.jsx)(Sq.d, {
                name: oC[Vt.tutorial]
              })
            }), (0, RK.jsx)(oW.n, {
              onClick: Qt
            })]
          }), (0, RK.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": Ct(`${bC}questBookChapters`),
            "data-pad-initial-area": !0,
            children: qt.slice(0, Jt()).map(((tt, jt) => {
              const bt = jt + 1,
                {
                  kind: dt,
                  short: qt
                } = ot(bt),
                Kt = nt(bt, pt),
                Wt = Kt ? Ct(`${bC}coreAtomicHidden`) : CC(Ct, bt);
              return (0, RK.jsx)("li", {
                children: (0, RK.jsx)("button", {
                  type: "button",
                  className: Bq()({
                    Stage: "tier" !== dt,
                    Atomic: "atomic" === dt,
                    Current: bt === pt,
                    Selected: bt === rt
                  }),
                  disabled: bt > pt,
                  "aria-pressed": bt === rt,
                  "aria-label": Wt,
                  title: Kt ? void 0 : Wt,
                  onClick: () => {
                    Tt({
                      tier: bt,
                      at: pt
                    })
                  },
                  children: Kt ? "?" : qt
                })
              }, tt.nameKey)
            }))
          }), (0, RK.jsxs)("div", {
            ref: it,
            className: "Baf2BookBody",
            children: [Pq(Vt) && rt === pt && (0, RK.jsx)("p", {
              className: "Baf2BookEmpty",
              children: Ct(`${bC}questBookAllDone`)
            }), (0, RK.jsx)(OC, {
              view: Vt,
              tier: rt,
              quests: null !== (Kt = null === zt || void 0 === zt ? void 0 : zt[1]) && void 0 !== Kt ? Kt : null,
              t: Ct
            })]
          })]
        })
      })
    }
    const MC = "buildAFactory2Game:";

    function HC(tt) {
      let {
        tiers: jt,
        from: bt,
        tier: dt,
        shown: qt,
        ap: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Oq.J)(), Dt = jt.map(((tt, jt) => {
        const Dt = bt + jt,
          {
            kind: Qt,
            short: Ct
          } = ot(Dt),
          Jt = nt(Dt, dt);
        return (0, RK.jsx)("li", {
          children: (0, RK.jsx)("button", {
            type: "button",
            className: Bq()({
              Stage: "tier" !== Qt,
              Silhouette: Jt,
              Reached: Dt <= dt,
              Current: Dt === dt,
              Next: Dt === dt + 1,
              Selected: Dt === qt
            }),
            disabled: Jt,
            "aria-pressed": Dt === qt,
            "aria-label": Jt ? Wt(`${MC}coreAtomicHidden`) : void 0,
            title: Jt ? void 0 : Wt(`${MC}${tt.nameKey}`),
            onClick: () => {
              Kt(Dt)
            },
            children: Jt ? "?" : Ct
          })
        }, tt.nameKey)
      }));
      return (0, RK.jsx)(RK.Fragment, {
        children: Dt
      })
    }

    function cC(tt) {
      let {
        id: jt,
        label: bt,
        tiers: dt,
        from: qt,
        ...Kt
      } = tt;
      return (0, RK.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, RK.jsx)("span", {
          id: jt,
          className: "Baf2CoreLadderLabel",
          children: bt
        }), (0, RK.jsx)("ol", {
          "aria-labelledby": jt,
          children: (0, RK.jsx)(HC, {
            ...Kt,
            tiers: dt,
            from: qt
          })
        })]
      })
    }

    function sC(tt) {
      const {
        t: jt
      } = (0, Oq.J)(), bt = qt.findIndex((tt => void 0 !== tt.stage)), dt = qt.findIndex((tt => void 0 !== tt.reactorTier)), Kt = bt < 0 ? qt : qt.slice(0, bt), Wt = bt < 0 ? [] : qt.slice(bt, dt < 0 ? void 0 : dt), Qt = dt < 0 || !Dt() ? [] : qt.slice(dt);
      return (0, RK.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, RK.jsx)(cC, {
          ...tt,
          id: "baf2CoreTiersLabel",
          label: jt(`${MC}coreTiersLabel`),
          tiers: Kt,
          from: 1
        }), Wt.length > 0 && (0, RK.jsx)(cC, {
          ...tt,
          id: "baf2CoreStagesLabel",
          label: jt(`${MC}coreStagesLabel`),
          tiers: Wt,
          from: bt + 1
        }), Qt.length > 0 && (0, RK.jsx)(cC, {
          ...tt,
          id: "baf2CoreAtomicLabel",
          label: jt(`${MC}coreAtomicLabel`),
          tiers: Qt,
          from: dt + 1
        })]
      })
    }
    const mC = "buildAFactory2Game:";

    function eC(tt) {
      let {
        item: jt,
        itemNames: bt,
        children: dt
      } = tt;
      return (0, RK.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, RK.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, RK.jsx)(Mq.d, {
            itemName: jt,
            amount: 0
          })
        }), (0, RK.jsx)(Hq.b, {
          text: bt[jt]
        }), dt]
      })
    }

    function UC(tt) {
      const jt = new Map;
      for (const {
          block: dt
        }
        of tt.newDeposits) {
        var bt;
        jt.set(dt, (null !== (bt = jt.get(dt)) && void 0 !== bt ? bt : 0) + 1)
      }
      return [...jt]
    }

    function GC(tt) {
      let {
        value: jt,
        label: bt,
        more: dt
      } = tt;
      return (0, RK.jsxs)("li", {
        children: [(0, RK.jsx)("strong", {
          children: jt
        }), (0, RK.jsx)("span", {
          children: bt
        }), dt > 0 && (0, RK.jsxs)("em", {
          children: ["+", dt]
        })]
      })
    }

    function xC(tt) {
      let {
        items: jt,
        itemNames: bt
      } = tt;
      const {
        t: qt
      } = (0, Oq.J)(), [Kt, Wt] = (0, dt.useState)(null), Dt = null !== Kt && jt.includes(Kt) ? Kt : null;
      return (0, RK.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, RK.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: qt(`${mC}coreRewardUnlocks`)
        }), (0, RK.jsx)("ul", {
          children: jt.map((tt => (0, RK.jsx)("li", {
            children: (0, RK.jsx)("button", {
              type: "button",
              className: Bq()("Baf2PanelIcon", {
                Picked: tt === Dt
              }),
              title: (0, jK.d)(qt, tt),
              "aria-label": (0, jK.d)(qt, tt),
              "aria-pressed": tt === Dt,
              onClick: () => {
                Wt(tt === Dt ? null : tt)
              },
              children: (0, RK.jsx)(Mq.d, {
                itemName: tt,
                amount: 0
              })
            })
          }, tt)))
        }), (0, RK.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Dt && (0, RK.jsxs)(RK.Fragment, {
            children: [(0, RK.jsx)(Hq.b, {
              text: bt[Dt]
            }), " \xb7 ", (0, RK.jsx)(Hq.b, {
              text: bt[Ht(Dt)]
            })]
          }), null === Dt && qt(`${mC}coreRecipeTap`)]
        })]
      })
    }

    function hC(tt) {
      var jt, bt;
      let {
        def: dt,
        tier: qt,
        itemNames: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Oq.J)(), Dt = qt > 1 ? rt(qt - 1) : void 0, Qt = Math.round(2 * dt.islandRadius), Ct = Dt ? Math.round(2 * Dt.islandRadius) : Qt, Jt = qt >= 3 ? Yd(qt) : null;
      return (0, RK.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, RK.jsxs)("ul", {
          className: Bq()("Baf2CoreStats", {
            Four: null !== Jt
          }),
          children: [(0, RK.jsx)(GC, {
            value: `${Qt}\xd7${Qt}`,
            label: Wt(`${mC}coreStatIsland`),
            more: Qt - Ct
          }), (0, RK.jsx)(GC, {
            value: String(dt.machineAllowance),
            label: Wt(`${mC}coreStatMachines`),
            more: dt.machineAllowance - (null !== (jt = null === Dt || void 0 === Dt ? void 0 : Dt.machineAllowance) && void 0 !== jt ? jt : dt.machineAllowance)
          }), (0, RK.jsx)(GC, {
            value: String(dt.beltAllowance),
            label: Wt(`${mC}coreStatBelts`),
            more: dt.beltAllowance - (null !== (bt = null === Dt || void 0 === Dt ? void 0 : Dt.beltAllowance) && void 0 !== bt ? bt : dt.beltAllowance)
          }), null !== Jt && (0, RK.jsx)(GC, {
            value: String(Jt),
            label: Wt(`${mC}coreStatStorage`),
            more: Jt - (Dt ? Yd(qt - 1) : Jt)
          })]
        }), dt.reward && (0, RK.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, RK.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Wt(`${mC}coreRewardItem`)
          }), (0, RK.jsx)(eC, {
            item: dt.reward,
            itemNames: Kt
          })]
        }), dt.newDeposits.length > 0 && (0, RK.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, RK.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Wt(dt.newDeposits.length > 1 ? `${mC}coreRewardDeposits` : `${mC}coreRewardDeposit`)
          }), UC(dt).map((tt => {
            let [jt, bt] = tt;
            return (0, RK.jsx)(eC, {
              item: jt,
              itemNames: Kt,
              children: bt > 1 && ` \xd7${bt}`
            }, jt)
          }))]
        }), dt.unlocks.length > 0 && (0, RK.jsx)(xC, {
          items: dt.unlocks,
          itemNames: Kt
        }), (0, RK.jsx)(ZC, {
          tier: qt
        })]
      })
    }

    function ZC(tt) {
      let {
        tier: jt
      } = tt;
      const {
        t: bt
      } = (0, Oq.J)(), dt = nq[jt];
      if (!dt) return null;
      const qt = Tq(jt, 0, 0).barrierMax !== Tq(jt - 1, 0, 0).barrierMax;
      return (0, RK.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, RK.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, RK.jsx)(Mq.d, {
            itemName: qt ? Qq.Chestplate : aq,
            amount: 0
          })
        }), bt(`${mC}gearPerkLine`, {
          perk: bt(`${mC}${dt}`)
        })]
      })
    }

    function PC(tt, jt) {
      return null === tt ? jt : tt.value
    }

    function uC(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is;
      return null === tt || bt - tt.atMs >= dt ? null : qt(tt.value, jt) ? tt.armed ? null : tt : tt.armed ? tt : {
        ...tt,
        armed: !0
      }
    }

    function gC(tt, jt) {
      const bt = jt.filter((jt => {
        var bt;
        return !1 !== (null === (bt = tt.get(jt)) || void 0 === bt ? void 0 : bt.value)
      }));
      for (const [dt, qt] of tt) qt.value && !jt.includes(dt) && bt.push(dt);
      return bt
    }

    function XC(tt, jt, bt, qt) {
      const [Kt, Wt] = (0, dt.useState)((() => new Map)), Dt = () => {
        Wt((jt => function(tt, jt, bt, dt) {
          var qt;
          let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is,
            Wt = null;
          for (const [Dt, Qt] of tt) {
            const qt = uC(Qt, jt(Dt), bt, dt, Kt);
            qt !== Qt && (Wt ??= new Map(tt), null === qt ? Wt.delete(Dt) : Wt.set(Dt, qt))
          }
          return null !== (qt = Wt) && void 0 !== qt ? qt : tt
        }(jt, tt, Date.now(), bt, qt)))
      };
      (0, dt.useEffect)((() => {
        Dt()
      }), [jt, bt]), (0, dt.useEffect)((() => {
        if (0 === Kt.size) return;
        const tt = Math.min(...[...Kt.values()].map((tt => tt.atMs))),
          jt = setTimeout(Dt, Math.max(0, tt + bt - Date.now()) + 1);
        return () => {
          clearTimeout(jt)
        }
      }), [Kt, jt, bt]);
      return [Kt, (jt, bt) => {
        Wt((dt => {
          const Kt = new Map(dt);
          return Kt.set(jt, function(tt, jt, bt) {
            return {
              value: tt,
              atMs: bt,
              armed: !(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Object.is)(tt, jt)
            }
          }(bt, tt(jt), Date.now(), qt)), Kt
        }))
      }]
    }
    const EC = "buildAFactory2Game:";

    function FC(tt) {
      let {
        message: jt,
        itemNames: bt
      } = tt;
      const qt = UW(),
        {
          t: Kt
        } = (0, Oq.J)(),
        [Wt, Dt] = (0, dt.useState)(!1),
        [Qt, Ct] = function(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SW;
          const [bt, dt] = XC((jt => tt.includes(jt)), tt, jt, Object.is);
          return [gC(bt, tt), dt]
        }(jt.baf2CoreBankPaused),
        Jt = new Set(Qt),
        Vt = [...jt.baf2CoreBanked];
      for (const dt of Jt) Vt.some((tt => {
        let [jt] = tt;
        return jt === dt
      })) || Vt.push([dt, 0]);
      return 0 === Vt.length ? null : (0, RK.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, RK.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Wt,
          onClick: () => {
            Dt(!Wt)
          },
          children: [(0, RK.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Kt(`${EC}coreBankedLater`)
          }), (0, RK.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: Vt.map((tt => {
              let [jt, bt] = tt;
              const dt = Jt.has(jt);
              return (0, RK.jsxs)("span", {
                className: Bq()({
                  Paused: dt
                }),
                title: dt ? Kt(`${EC}coreBankPausedTag`) : void 0,
                children: [(0, RK.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, RK.jsx)(Mq.d, {
                    itemName: jt,
                    amount: 0
                  })
                }), bt, dt && (0, RK.jsx)(Sq.d, {
                  name: "pause"
                })]
              }, jt)
            }))
          }), (0, RK.jsx)(Sq.d, {
            name: Wt ? "angle-up" : "angle-down"
          })]
        }), Wt && (0, RK.jsxs)(RK.Fragment, {
          children: [(0, RK.jsx)("ul", {
            children: Vt.map((tt => {
              let [jt, dt] = tt;
              const Wt = Jt.has(jt);
              return (0, RK.jsxs)("li", {
                children: [(0, RK.jsxs)(eC, {
                  item: jt,
                  itemNames: bt,
                  children: [(0, RK.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: dt
                  }), Wt && (0, RK.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Kt(`${EC}coreBankPausedTag`)
                  })]
                }), (0, RK.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, RK.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === dt,
                    onClick: () => {
                      qt.send(`baf2corewithdraw ${dt} ${jt}`)
                    },
                    children: Kt(`${EC}coreTake`)
                  }), (0, RK.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      qt.send(`${zt} ${jt}`), Ct(jt, !Wt)
                    },
                    children: Kt(Wt ? `${EC}coreBankResume` : `${EC}coreBankStop`)
                  })]
                })]
              }, jt)
            }))
          }), (0, RK.jsx)("p", {
            className: "Baf2CoreHint",
            children: Kt(`${EC}coreBankNote`)
          })]
        })]
      })
    }
    const yC = "buildAFactory2Game:";

    function LC(tt) {
      const jt = Math.max(0, Math.floor(tt));
      return `${Math.floor(jt/60)}:${String(jt%60).padStart(2,"0")}`
    }

    function kC(tt) {
      let {
        item: jt
      } = tt;
      return (0, RK.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, RK.jsx)(Mq.d, {
          itemName: jt,
          amount: 0
        })
      })
    }

    function fC() {
      return (0, RK.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, RK.jsx)(Sq.d, {
          name: "bolt"
        })
      })
    }

    function wC(tt) {
      let {
        charge: jt,
        hint: bt,
        itemNames: dt
      } = tt;
      const qt = UW(),
        {
          t: Kt
        } = (0, Oq.J)(),
        [Wt, Dt, Qt, Ct, Jt, Vt, pt] = jt,
        [It, Tt] = function(tt) {
          var jt;
          let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SW,
            dt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Object.is;
          const [qt, Kt] = XC((() => tt), tt, bt, dt);
          return [PC(null !== (jt = qt.get("")) && void 0 !== jt ? jt : null, tt), tt => {
            Kt("", tt)
          }]
        }(pt),
        nt = It === pt ? Vt : !It,
        ot = Ct >= Jt,
        rt = Wt.find((tt => {
          let [, jt, bt] = tt;
          return bt < .9 * jt
        }));
      let it = `${yC}coreChargeWaiting`,
        Rt = {};
      return ot ? it = `${yC}coreChargeDone` : It ? it = `${yC}coreChargeStopped` : nt && bt ? (it = `${yC}${bt[0]}`, Rt = {
        item: (0, jK.d)(Kt, bt[1])
      }) : nt && rt ? (it = `${yC}coreChargeShort`, Rt = {
        item: (0, jK.d)(Kt, rt[0])
      }) : nt && Dt > 0 && !Qt ? it = `${yC}coreChargePower` : nt && (it = `${yC}coreChargeRunning`), (0, RK.jsxs)("div", {
        className: Bq()("Baf2CoreCharge", {
          Waiting: !nt && !ot,
          Done: ot
        }),
        children: [(0, RK.jsxs)("h4", {
          children: [Kt(`${yC}coreChargeTitle`), (0, RK.jsx)("span", {
            children: Kt(`${yC}coreChargeProgress`, {
              done: LC(Ct),
              need: LC(Jt)
            })
          })]
        }), (0, RK.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, RK.jsx)("div", {
            style: {
              width: 100 * Math.min(Ct, Jt) / Jt + "%"
            }
          })
        }), (0, RK.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Wt.map((tt => {
            var jt;
            let [bt, qt, Wt] = tt;
            const Dt = Wt >= .9 * qt;
            return (0, RK.jsxs)("li", {
              className: Bq()({
                Done: Dt,
                Short: nt && !Dt
              }),
              children: [(0, RK.jsx)(kC, {
                item: bt
              }), (0, RK.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, RK.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, RK.jsx)(Hq.b, {
                    text: null !== (jt = dt[bt]) && void 0 !== jt ? jt : bt
                  }), (0, RK.jsx)("span", {
                    children: Kt(`${yC}coreChargeItem`, {
                      now: String(Wt),
                      need: String(qt)
                    })
                  })]
                }), (0, RK.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, RK.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Wt/qt)}%`
                    }
                  })
                })]
              })]
            }, bt)
          })), Dt > 0 && (0, RK.jsxs)("li", {
            className: Bq()("Baf2CoreChargePower", {
              Short: nt && !Qt
            }),
            children: [(0, RK.jsx)(fC, {}), (0, RK.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, RK.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, RK.jsx)("span", {
                  children: Kt(`${yC}coreChargePowerRow`, {
                    power: wt(Dt)
                  })
                })
              })
            })]
          })]
        }), (0, RK.jsx)("p", {
          className: "Baf2CoreHint",
          children: Kt(it, Rt)
        }), !ot && (nt || It) && (0, RK.jsx)("button", {
          type: "button",
          className: Bq()("Baf2CoreChargeToggle", {
            Stopped: It
          }),
          onClick: () => {
            qt.send(Bt), Tt(!It)
          },
          children: Kt(It ? `${yC}coreChargeRestart` : `${yC}coreChargeStop`)
        })]
      })
    }

    function AC(tt) {
      let {
        charge: jt,
        reached: bt,
        itemNames: dt
      } = tt;
      const {
        t: qt
      } = (0, Oq.J)();
      return (0, RK.jsxs)("div", {
        className: Bq()("Baf2CoreCharge", {
          Done: bt
        }),
        children: [(0, RK.jsxs)("h4", {
          children: [qt(`${yC}coreChargeTitle`), (0, RK.jsx)("span", {
            children: qt(`${yC}coreChargeSpecTime`, {
              time: LC(jt.seconds)
            })
          })]
        }), (0, RK.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [jt.items.map((tt => {
            var jt;
            let {
              item: Kt,
              amount: Wt
            } = tt;
            return (0, RK.jsxs)("li", {
              className: Bq()({
                Done: bt
              }),
              children: [(0, RK.jsx)(kC, {
                item: Kt
              }), (0, RK.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, RK.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, RK.jsx)(Hq.b, {
                    text: null !== (jt = dt[Kt]) && void 0 !== jt ? jt : Kt
                  }), (0, RK.jsx)("span", {
                    children: qt(`${yC}coreChargeSpecItem`, {
                      need: String(Wt)
                    })
                  })]
                })
              })]
            }, Kt)
          })), jt.powerPerS > 0 && (0, RK.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, RK.jsx)(fC, {}), (0, RK.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, RK.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, RK.jsx)("span", {
                  children: qt(`${yC}coreChargePowerRow`, {
                    power: wt(jt.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const tJ = "buildAFactory2Game:";

    function jJ(tt) {
      let {
        def: jt,
        reached: bt,
        banked: dt,
        itemNames: qt
      } = tt;
      const {
        t: Kt
      } = (0, Oq.J)();
      return (0, RK.jsx)("ul", {
        className: "Baf2CoreCost",
        children: jt.cost.map((tt => {
          let {
            item: jt,
            amount: Wt
          } = tt;
          const Dt = bt ? 0 : dt(jt);
          return (0, RK.jsx)("li", {
            children: (0, RK.jsx)(eC, {
              item: jt,
              itemNames: qt,
              children: (0, RK.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Dt > 0 ? Kt(`${tJ}coreBankedFor`, {
                  amount: String(Dt),
                  total: String(Wt)
                }) : `\xd7${Wt}`
              })
            })
          }, jt)
        }))
      })
    }

    function bJ(tt, jt) {
      if (jt >= Jt()) return tt(`${tJ}coreMaxTier`);
      const bt = Ct[jt + 1];
      return bt && !bt.startsWith("upgradeCore") ? tt(`${tJ}coreGateQuest`, {
        quest: tt(`${tJ}quest_${bt}`)
      }) : tt(`${tJ}coreGateClosed`)
    }

    function dJ() {
      const {
        t: tt
      } = (0, Oq.J)(), jt = UW(), bt = (0, dt.useRef)(null), qt = (0, dt.useRef)(Date.now());
      return uQ(!0, bt), (0, RK.jsx)("div", {
        ref: bt,
        className: "Baf2CoreGrow",
        children: (0, RK.jsx)(oW.q, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - qt.current >= 600 && jt.send(Rt)
          },
          children: tt(`${tJ}coreGrow`)
        })
      })
    }

    function qJ(tt) {
      let {
        message: jt,
        itemNames: bt,
        next: dt
      } = tt;
      const qt = UW(),
        {
          t: Kt
        } = (0, Oq.J)(),
        Wt = jt.baf2CoreTier,
        Dt = jt.baf2CoreReady,
        Qt = jt.baf2CoreNeeds.filter((tt => {
          let [, jt, bt, dt] = tt;
          return dt > 0 && jt < bt
        })),
        Ct = jt.baf2CoreNeeds.every((tt => {
          let [, jt, bt] = tt;
          return jt >= bt
        })),
        Jt = jt.baf2CoreKeep;
      return (0, RK.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, RK.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Dt && (0, RK.jsx)(dJ, {}), (0, RK.jsx)("h3", {
            children: Kt(`${tJ}coreBring`)
          }), (0, RK.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: jt.baf2CoreNeeds.map((tt => {
              let [jt, dt, Wt, Dt] = tt;
              return (0, RK.jsxs)("li", {
                className: Bq()({
                  Done: dt >= Wt
                }),
                children: [(0, RK.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, RK.jsx)(Mq.d, {
                    itemName: jt,
                    amount: 0
                  })
                }), (0, RK.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, RK.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, RK.jsx)(Hq.b, {
                      text: bt[jt]
                    }), (0, RK.jsxs)("span", {
                      children: [dt, "/", Wt]
                    })]
                  }), (0, RK.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, RK.jsx)("div", {
                      style: {
                        width: 100 * dt / Wt + "%"
                      }
                    }), Dt > 0 && (0, RK.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Dt / Wt + "%"
                      }
                    })]
                  })]
                }), Dt > 0 && dt < Wt && (0, RK.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    qt.send(`${lt} ${jt}`)
                  },
                  children: Kt(`${tJ}coreDeposit`, {
                    amount: String(Dt)
                  })
                })]
              }, jt)
            }))
          }), jt.baf2CoreCharge && (0, RK.jsx)(wC, {
            charge: jt.baf2CoreCharge,
            hint: jt.baf2CoreChargeHint,
            itemNames: bt
          }), !Dt && Qt.length > 1 && (0, RK.jsx)(oW.q, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              qt.send(Rt)
            },
            children: Kt(`${tJ}coreHandOver`)
          }), !Dt && void 0 !== Jt && (0, RK.jsx)("p", {
            className: "Baf2CoreHint",
            children: Kt(`${tJ}coreKeepRest`, {
              item: (0, jK.d)(Kt, Jt)
            })
          }), !Dt && !Ct && 0 === Qt.length && void 0 === Jt && (0, RK.jsx)("p", {
            className: "Baf2CoreHint",
            children: Kt(`${tJ}coreNothingHeld`)
          }), (0, RK.jsx)(FC, {
            message: jt,
            itemNames: bt
          })]
        }), (0, RK.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, RK.jsx)("h3", {
            children: Kt(`${tJ}coreRewards`)
          }), (0, RK.jsx)(hC, {
            def: dt,
            tier: Wt + 1,
            itemNames: bt
          })]
        })]
      })
    }

    function KJ(tt) {
      let {
        message: jt,
        itemNames: bt,
        shown: dt
      } = tt;
      const {
        t: qt
      } = (0, Oq.J)(), Kt = jt.baf2CoreTier, Wt = rt(dt), Dt = dt <= Kt, Qt = new Map(jt.baf2CoreBanked), Ct = !it(Kt, Yt(jt)) && dt === Kt;
      return (0, RK.jsxs)("div", {
        className: Bq()("Baf2CoreBody", {
          Locked: !Dt
        }),
        children: [(0, RK.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, RK.jsx)("h3", {
            children: qt(Dt ? `${tJ}coreItTook` : `${tJ}coreItNeeds`)
          }), 0 === Wt.cost.length && (0, RK.jsx)("p", {
            className: "Baf2CoreHint",
            children: qt(`${tJ}coreTierStart`)
          }), Wt.cost.length > 0 && (0, RK.jsx)(jJ, {
            def: Wt,
            reached: Dt,
            banked: tt => {
              var jt;
              return function(tt, jt, bt, dt) {
                let qt = tt;
                for (let Wt = jt + 2; Wt <= bt; Wt++) {
                  var Kt;
                  const tt = rt(Wt).cost.find((tt => tt.item === dt)),
                    jt = Math.min(qt, null !== (Kt = null === tt || void 0 === tt ? void 0 : tt.amount) && void 0 !== Kt ? Kt : 0);
                  if (Wt === bt) return jt;
                  qt -= jt
                }
                return 0
              }(null !== (jt = Qt.get(tt)) && void 0 !== jt ? jt : 0, Kt, dt, tt)
            },
            itemNames: bt
          }), Wt.charge && (0, RK.jsx)(AC, {
            charge: Wt.charge,
            reached: Dt,
            itemNames: bt
          }), Ct && (0, RK.jsxs)(RK.Fragment, {
            children: [(0, RK.jsx)("p", {
              className: "Baf2CoreHint",
              children: bJ(qt, Kt)
            }), (0, RK.jsx)(FC, {
              message: jt,
              itemNames: bt
            })]
          })]
        }), (0, RK.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, RK.jsx)("h3", {
            children: qt(Dt ? `${tJ}coreGave` : `${tJ}coreLockedRewards`)
          }), (0, RK.jsx)(hC, {
            def: Wt,
            tier: dt,
            itemNames: bt
          })]
        })]
      })
    }

    function WJ(tt, jt) {
      const {
        key: bt,
        params: dt
      } = It(jt - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return tt(`${tJ}${bt}`, dt)
    }
    const DJ = "buildAFactory2Game:",
      aJ = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      QJ = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function CJ(tt) {
      let {
        view: jt,
        close: bt,
        askIslands: qt
      } = tt;
      const {
        t: Kt
      } = (0, Oq.J)(), [Wt, Dt] = (0, dt.useState)(!1);
      (0, dt.useEffect)((() => {
        if (!Wt) return;
        const tt = window.setTimeout((() => {
          Dt(!1)
        }), 5e3);
        return () => {
          window.clearTimeout(tt)
        }
      }), [Wt]);
      const {
        message: Qt,
        itemNames: Ct
      } = jt, Jt = Qt.baf2CoreTier, Vt = rt(Jt), pt = it(Jt, Yt(Qt)), [nt, ot] = Qt.baf2CoreMachines, [Rt, zt] = Qt.baf2CoreBelts, lt = Qt.baf2CoreStorage, Bt = Qt.baf2CoreReady, [Nt, vt] = (0, dt.useState)(null), Ot = (null === Nt || void 0 === Nt ? void 0 : Nt.at) === Jt && Nt.ready === Bt ? Nt.tier : pt ? Jt + 1 : Jt;
      let St = "coreTierLocked";
      Ot <= Jt ? St = "coreTierReached" : Ot === Jt + 1 && (St = "coreTierNext");
      const Mt = Kt(`${DJ}${rt(Ot).nameKey}`),
        Ht = Ot === Jt + 1 ? pt : null,
        ct = It(Ot, {
          tier: St,
          stage: aJ[St],
          atomic: QJ[St]
        }),
        st = Kt(`${DJ}${ct.key}`, {
          ...ct.params,
          name: Mt
        }),
        mt = It(Jt, Tt),
        et = Kt(`${DJ}${mt.key}`, {
          ...mt.params,
          name: Kt(`${DJ}${Vt.nameKey}`)
        });
      return (0, RK.jsx)(nW.b, {
        close: bt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, RK.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, RK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RK.jsxs)("div", {
              children: [(0, RK.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Kt(`${DJ}coreTitle`)
              }), void 0 !== Qt.baf2CoreIslandName && (0, RK.jsx)("p", {
                className: "Baf2CoreIsland",
                children: Qt.baf2CoreIslandName
              }), (0, RK.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, RK.jsx)("span", {
                  children: et
                }), (0, RK.jsx)("span", {
                  className: Bq()({
                    Full: nt >= ot
                  }),
                  children: Kt(`${DJ}coreMachineCount`, {
                    amount: String(nt),
                    total: String(ot)
                  })
                }), (0, RK.jsx)("span", {
                  className: Bq()({
                    Full: Rt >= zt
                  }),
                  children: Kt(`${DJ}coreBeltCount`, {
                    amount: String(Rt),
                    total: String(zt)
                  })
                }), void 0 !== lt && (0, RK.jsx)("span", {
                  className: Bq()({
                    Full: lt[0] >= lt[1]
                  }),
                  children: Kt(`${DJ}coreStorageCount`, {
                    amount: String(lt[0]),
                    total: String(lt[1])
                  })
                })]
              })]
            }), (0, RK.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [Qt.baf2CoreIslands && (0, RK.jsx)(oW.f, {
                className: "Baf2CoreIslandsButton",
                disabled: Wt,
                onClick: () => {
                  Dt(!0), qt()
                },
                children: Kt(`${DJ}islandsOpenButton`)
              }), (0, RK.jsx)(oW.n, {
                onClick: bt
              })]
            })]
          }), (0, RK.jsx)(sC, {
            tier: Jt,
            shown: Ot,
            ap: tt => {
              vt({
                tier: tt,
                at: Jt,
                ready: Bt
              })
            }
          }), (0, RK.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [st, Ot > Jt + 1 && (0, RK.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: WJ(Kt, Ot)
            })]
          }), 6 === Ot && Ot > Jt && (0, RK.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Kt(`${DJ}coreStagesNote`)
          }), 11 === Ot && Ot > Jt && (0, RK.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Kt(`${DJ}coreAtomicNote`)
          }), Ht && (0, RK.jsx)(qJ, {
            message: Qt,
            itemNames: Ct,
            next: Ht
          }), !Ht && (0, RK.jsx)(KJ, {
            message: Qt,
            itemNames: Ct,
            shown: Ot
          })]
        })
      })
    }
    const JJ = {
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
    const VJ = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: KK,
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

    function pJ(tt) {
      return tt.baf2DropCometOreOnly ? "dropCometOre" : tt.baf2DropCometIsotope ? "seed" === tt.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function IJ(tt) {
      let {
        message: jt,
        quests: bt,
        close: qt,
        leave: Kt
      } = tt;
      const Wt = UW(),
        {
          t: Dt
        } = (0, Oq.J)(),
        Qt = (0, wQ.j)(Uq, bt.get()),
        Ct = function(tt) {
          var jt;
          if (!mt(tt.tutorial)) return null;
          const bt = tt.rows.find((tt => tt.current)),
            dt = bt ? JJ[bt.key] : void 0;
          return null !== (jt = null !== dt && void 0 !== dt ? dt : tt.side ? JJ[tt.side.row.key] : void 0) && void 0 !== jt ? jt : null
        }(Qt),
        Jt = null === Qt.tier || aK(Qt.tier),
        Vt = Jt ? VJ : VJ.filter((tt => {
          let {
            item: jt
          } = tt;
          return jt !== KK
        })),
        [pt, It] = (0, dt.useState)(null),
        Tt = null !== pt && void 0 !== pt ? pt : !jt.baf2DropFoundSalvage && Jt,
        nt = jt.baf2DropRuinDistance,
        ot = jt.baf2DropComet,
        rt = jt.baf2DropOldWorks,
        it = jt.baf2DropGrove,
        Rt = function(tt) {
          return 2 + Number(void 0 !== tt.baf2DropComet) + Number(!!tt.baf2DropOwedComet || void 0 !== tt.baf2DropOwedWaitMinutes) + Number(void 0 !== tt.baf2DropDigDistance) + Number(void 0 !== tt.baf2DropOldWorks) + Number(void 0 !== tt.baf2DropGrove)
        }(jt),
        zt = tt => {
          Wt.send(function(tt) {
            return `baf2drop ${tt}`
          }(tt)), Kt()
        };
      let lt = Dt("buildAFactory2Game:dropRuinNone");
      if (null !== nt) {
        let tt = jt.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        jt.baf2DropRuinOldWorks && (tt = "dropRuinOldWorks");
        const bt = void 0 === jt.baf2DropRuinCluster ? Dt("buildAFactory2Game:dropRuinOpen") : Dt("buildAFactory2Game:dropRuinCluster", {
          count: String(jt.baf2DropRuinCluster)
        });
        lt = `${Dt(`buildAFactory2Game:${tt}`,{distance:String(nt)})} ${bt}`
      }
      let Bt = Dt("buildAFactory2Game:dropBelowDescription");
      void 0 !== jt.baf2DropBelowLook && (Bt = Dt("buildAFactory2Game:dropBelowLook", {
        look: Dt(jt.baf2DropBelowLook)
      }));
      const Yt = "buildAFactory2Game:wildsRegion_survivorGrove" === jt.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Nt = rK(Dt, 60 * function(tt) {
          const [jt, bt] = (0, dt.useState)((() => Date.now())), [qt, Kt] = (0, dt.useState)(jt);
          return (0, dt.useEffect)((() => {
            const tt = Date.now();
            bt(tt), Kt(tt)
          }), [tt]), (0, dt.useEffect)((() => {
            const tt = window.setInterval((() => {
              Kt(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(tt)
            }
          }), []), Math.max(1, tt.baf2DropRenewMinutes - Math.floor((qt - jt) / 6e4))
        }(jt)),
        vt = function(tt, jt, bt) {
          return "ruin" === tt && !bt || "owed" === tt && !jt.baf2DropOwedComet ? null : tt
        }(Ct, jt, null !== nt),
        Ot = function(tt) {
          for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
          return Bq()("Baf2DropTile", ...bt, {
            Wanted: vt === tt
          })
        };
      return (0, RK.jsx)(nW.b, {
        close: qt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, RK.jsxs)("section", {
          className: Bq()("Baf2Panel Baf2DropMap", {
            Many: Rt >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, RK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RK.jsxs)("div", {
              children: [(0, RK.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Dt("buildAFactory2Game:dropMapTitle")
              }), (0, RK.jsx)("p", {
                children: Dt("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, RK.jsx)(oW.n, {
              onClick: qt
            })]
          }), (0, RK.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== ot && (0, RK.jsxs)(oW.x, {
              className: Ot("comet", "Baf2DropComet"),
              onClick: () => {
                zt("comet")
              },
              children: [(0, RK.jsx)("strong", {
                children: Dt("buildAFactory2Game:dropComet")
              }), (0, RK.jsx)("span", {
                children: Dt(`buildAFactory2Game:${pJ(jt)}`, {
                  distance: String(ot)
                })
              })]
            }), jt.baf2DropOwedComet && (0, RK.jsxs)(oW.x, {
              className: Ot("owed", "Baf2DropComet"),
              onClick: () => {
                zt("owed")
              },
              children: [(0, RK.jsx)("strong", {
                children: Dt("buildAFactory2Game:dropOwedComet")
              }), (0, RK.jsx)("span", {
                children: jt.baf2DropOwedIsotope ? Dt("buildAFactory2Game:dropOwedIsotopeDescription") : Dt("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== jt.baf2DropOwedWaitMinutes && (0, RK.jsxs)(oW.x, {
              className: Ot("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, RK.jsx)("strong", {
                children: Dt("buildAFactory2Game:dropOwedComet")
              }), (0, RK.jsx)("span", {
                children: Dt("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(jt.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, RK.jsxs)(oW.f, {
              className: Ot("below"),
              onClick: () => {
                zt("below")
              },
              children: [(0, RK.jsx)("strong", {
                children: Dt("buildAFactory2Game:dropBelow")
              }), (0, RK.jsx)("span", {
                children: Bt
              })]
            }), void 0 !== jt.baf2DropDigDistance && (0, RK.jsxs)(oW.u, {
              className: Ot("dig"),
              onClick: () => {
                zt("dig")
              },
              children: [(0, RK.jsx)("strong", {
                children: Dt("buildAFactory2Game:dropDig")
              }), (0, RK.jsx)("span", {
                children: Dt("buildAFactory2Game:dropDigDescription", {
                  distance: String(jt.baf2DropDigDistance),
                  y: oK(jt.baf2DropDigY)
                })
              })]
            }), void 0 !== it && (0, RK.jsxs)(oW.u, {
              className: Ot("grove", "Baf2DropGrove"),
              onClick: () => {
                zt("grove")
              },
              children: [(0, RK.jsx)("strong", {
                children: Dt("buildAFactory2Game:dropGrove")
              }), (0, RK.jsx)("span", {
                children: Dt(`buildAFactory2Game:${Yt}`, {
                  distance: String(it)
                })
              })]
            }), (0, RK.jsxs)(oW.q, {
              className: Ot("ruin"),
              disabled: null === nt,
              onClick: () => {
                zt("ruin")
              },
              children: [(0, RK.jsx)("strong", {
                children: Dt("buildAFactory2Game:dropRuin")
              }), (0, RK.jsx)("span", {
                children: lt
              })]
            }), void 0 !== rt && (0, RK.jsxs)(oW.H, {
              className: Ot("works"),
              onClick: () => {
                zt("works")
              },
              children: [(0, RK.jsx)("strong", {
                children: Dt("buildAFactory2Game:dropOldWorks")
              }), (0, RK.jsx)("span", {
                children: Dt("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(rt)
                })
              })]
            })]
          }), (0, RK.jsx)("p", {
            className: "Baf2DropRenew",
            children: Dt("buildAFactory2Game:dropRenew", {
              time: Nt
            })
          }), (0, RK.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Tt,
            onToggle: tt => {
              tt.currentTarget.open !== Tt && It(tt.currentTarget.open)
            },
            children: [(0, RK.jsx)("summary", {
              children: Dt("buildAFactory2Game:dropSalvageWhat")
            }), (0, RK.jsx)("p", {
              children: Dt("buildAFactory2Game:dropSalvageIntro")
            }), (0, RK.jsx)("ul", {
              children: Vt.map((tt => {
                let {
                  item: jt,
                  nameKey: bt,
                  useKey: dt,
                  params: qt
                } = tt;
                return (0, RK.jsxs)("li", {
                  children: [(0, RK.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, RK.jsx)(Mq.d, {
                      itemName: jt,
                      amount: 0
                    })
                  }), (0, RK.jsxs)("span", {
                    children: [(0, RK.jsx)("strong", {
                      children: Dt(bt)
                    }), ": ", Dt(dt, qt)]
                  })]
                }, jt)
              }))
            })]
          })]
        })
      })
    }
    const TJ = "buildAFactory2Game:";

    function nJ(tt, jt) {
      return tt.sendIslandEdit(`baf2coopleave ${jt.baf2IslandId}`)
    }

    function oJ(tt) {
      let {
        card: jt,
        canRename: bt,
        done: qt,
        t: Kt
      } = tt;
      const Wt = UW(),
        [Dt, Qt] = (0, dt.useState)(jt.baf2IslandName),
        Ct = nQ(Dt),
        Jt = "" === Ct || oQ(Ct),
        Vt = () => {
          !Jt && bt && (Ct !== jt.baf2IslandName ? qt(Wt.sendIslandEdit(`baf2islandrename ${jt.baf2IslandId} ${Ct}`)) : qt(null))
        },
        pt = () => {
          qt(null)
        };
      return (0, RK.jsxs)("div", {
        className: "Baf2IslandForm",
        ...ZQ(pt),
        children: [(0, RK.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Kt(`${TJ}islandsRenameLabel`), (0, RK.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Dt,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: PQ,
            onChange: tt => {
              Qt(tt.target.value)
            },
            ...hQ(Vt, pt)
          })]
        }), "" === Ct && (0, RK.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Kt(`${TJ}islandsRenameEmpty`)
        }), oQ(Ct) && (0, RK.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Kt(`${TJ}islandsNameReserved`)
        }), (0, RK.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, RK.jsx)(oW.u, {
            disabled: Jt || !bt,
            onClick: Vt,
            children: Kt(`${TJ}islandsRenameSave`)
          }), (0, RK.jsx)(oW.f, {
            onClick: pt,
            children: Kt(`${TJ}islandsCancel`)
          })]
        })]
      })
    }

    function rJ(tt) {
      let {
        card: jt,
        canDelete: bt,
        done: qt,
        t: Kt
      } = tt;
      const Wt = UW(),
        [Dt, Qt] = (0, dt.useState)(""),
        Ct = function(tt, jt) {
          return nQ(tt).toLowerCase() === nQ(jt).toLowerCase()
        }(Dt, jt.baf2IslandName),
        Jt = () => {
          Ct && bt && qt(Wt.sendIslandEdit(`baf2islanddelete ${jt.baf2IslandId}`))
        },
        Vt = () => {
          qt(null)
        },
        pt = SQ("name"),
        [It, Tt = ""] = Kt(`${TJ}islandsDeleteConfirm`, {
          name: pt
        }).split(pt);
      return (0, RK.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...ZQ(Vt),
        children: [(0, RK.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, RK.jsxs)("span", {
            children: [It, (0, RK.jsx)("strong", {
              children: jt.baf2IslandName
            }), Tt]
          }), (0, RK.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Dt,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: PQ,
            onChange: tt => {
              Qt(tt.target.value)
            },
            ...hQ(Jt, Vt)
          })]
        }), eQ(jt) && (0, RK.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Kt(`${TJ}islandsDeleteLeftBack`)
        }), (0, RK.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, RK.jsx)(oW.H, {
            disabled: !Ct || !bt,
            onClick: Jt,
            children: Kt(`${TJ}islandsDeleteForGood`)
          }), (0, RK.jsx)(oW.f, {
            onClick: Vt,
            children: Kt(`${TJ}islandsCancel`)
          })]
        })]
      })
    }

    function iJ(tt) {
      let {
        members: jt,
        t: bt
      } = tt;
      const dt = jt.length;
      return (0, RK.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, RK.jsxs)("span", {
          children: [1 === dt ? bt(`${TJ}islandsPlayersOne`) : bt(`${TJ}islandsPlayers`, {
            count: String(dt)
          }), " "]
        }), jt.map(((tt, jt) => (0, RK.jsxs)("span", {
          className: Bq()("Baf2IslandMember", {
            Here: tt.baf2MemberHere
          }),
          title: tt.baf2MemberHere ? bt(`${TJ}islandsPlayerHere`) : void 0,
          children: [tt.baf2MemberName, jt < dt - 1 ? ", " : ""]
        }, tt.baf2MemberKey)))]
      })
    }

    function RJ(tt) {
      let {
        card: jt,
        answered: bt,
        nowMs: qt,
        t: Kt
      } = tt;
      const Wt = UW(),
        [Dt, Qt] = (0, dt.useState)(new Map),
        Ct = eQ(jt);
      if (!Ct) return null;
      return (0, RK.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, RK.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Kt(`${TJ}islandsLeftTitle`)
        }), (0, RK.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Ct.left.map((tt => {
            const dt = tt.baf2LeftKey,
              Jt = GQ(Dt.get(dt), bt, qt),
              Vt = function(tt) {
                return 1 === tt ? [`${VQ}islandsLeftItemsOne`] : [`${VQ}islandsLeftItems`, {
                  count: String(tt)
                }]
              }(tt.baf2LeftItems);
            return (0, RK.jsx)("li", {
              className: Bq()("Baf2IslandPerson", {
                Pending: Jt
              }),
              children: (0, RK.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, RK.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: tt.baf2LeftName
                }), (0, RK.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Kt(Vt[0], Vt[1])
                }), Ct.claim && (0, RK.jsx)(oW.u, {
                  className: "Baf2IslandPersonButton",
                  disabled: Jt,
                  onClick: () => {
                    (tt => {
                      const bt = Wt.sendIslandEdit(`baf2coopclaim ${jt.baf2IslandId} ${tt}`);
                      Qt((jt => new Map(jt).set(tt, {
                        atMs: Date.now(),
                        answer: bt
                      })))
                    })(dt)
                  },
                  children: Kt(`${TJ}islandsClaim`)
                })]
              })
            }, dt)
          }))
        }), Ct.goThere && (0, RK.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Kt(`${TJ}islandsClaimGoThere`)
        })]
      })
    }

    function zJ(tt) {
      let {
        card: jt,
        view: bt,
        blocked: qt,
        maxIslands: Kt,
        answered: Wt,
        nowMs: Dt,
        done: Qt,
        openSocial: Ct,
        t: Jt
      } = tt;
      const Vt = UW(),
        [pt, It] = (0, dt.useState)(new Map),
        [Tt, nt] = (0, dt.useState)(new Map),
        [ot, rt] = (0, dt.useState)(null),
        it = (0, dt.useRef)(null);
      EQ(it);
      const Rt = jt.baf2IslandId,
        zt = jt.baf2IslandCoop,
        lt = null !== zt && void 0 !== zt && zt.baf2CoopMembers.some((tt => tt.baf2MemberKey === ot)) ? ot : null,
        Bt = function(tt, jt) {
          const bt = tt.baf2IslandCoop;
          return bt && UQ(bt) || null !== jt ? void 0 : tt.baf2IslandInvitable
        }(jt, qt),
        Yt = function(tt, jt) {
          const bt = tt.baf2IslandCoop;
          return bt && UQ(bt) ? {
            key: `${VQ}islandsCoopFull`,
            params: {
              max: String(bt.baf2CoopMax)
            }
          } : void 0 !== tt.baf2IslandInvitable && null === jt || bt && !bt.baf2CoopManageHere ? null : "degraded" === jt || "stuck" === jt ? {
            key: `${VQ}islandsInviteNotLoaded`
          } : null === jt || function(tt) {
            return "notHome" === tt || "wilds" === tt || "visiting" === tt
          }(jt) || zQ(jt) ? {
            key: `${VQ}islandsInviteGoThere`
          } : {
            key: `${VQ}islandsInviteBusy`
          }
        }(jt, qt),
        Nt = () => {
          var tt;
          rt(null), null === (tt = it.current) || void 0 === tt || tt.focus()
        };
      return (0, RK.jsxs)("div", {
        ref: it,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...ZQ(null === lt ? Qt : Nt),
        children: [zt && (0, RK.jsxs)(RK.Fragment, {
          children: [(0, RK.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Jt(`${TJ}islandsPlayersTitle`, {
              count: String(zt.baf2CoopMembers.length),
              max: String(zt.baf2CoopMax)
            })
          }), (0, RK.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: zt.baf2CoopMembers.map(((tt, jt) => {
              const dt = tt.baf2MemberKey,
                qt = GQ(pt.get(dt), Wt, Dt);
              return (0, RK.jsxs)("li", {
                className: Bq()("Baf2IslandPerson", {
                  Pending: qt
                }),
                children: [(0, RK.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, RK.jsx)("span", {
                    className: Bq()("Baf2IslandPersonName", {
                      Here: tt.baf2MemberHere
                    }),
                    children: tt.baf2MemberName
                  }), tt.baf2MemberHere && (0, RK.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Jt(`${TJ}islandsPlayerHere`)
                  }), 0 === jt && (0, RK.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Jt(`${TJ}islandsPlayerOwner`)
                  }), bt.remove && jt > 0 && !qt && lt !== dt && (0, RK.jsx)(oW.I, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var tt;
                      rt(dt), null === (tt = it.current) || void 0 === tt || tt.focus()
                    },
                    children: Jt(`${TJ}islandsRemove`)
                  })]
                }), lt === dt && (0, RK.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, RK.jsx)("p", {
                    children: MQ(Jt, `${TJ}islandsRemoveConfirm`, {
                      player: tt.baf2MemberName
                    })
                  }), (0, RK.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, RK.jsx)(oW.H, {
                      onClick: () => {
                        (tt => {
                          const jt = Vt.sendIslandEdit(`baf2coopremove ${Rt} ${tt.baf2MemberKey}`);
                          It((bt => new Map(bt).set(tt.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: jt
                          }))), Nt()
                        })(tt)
                      },
                      children: Jt(`${TJ}islandsRemoveYes`)
                    }), (0, RK.jsx)(oW.f, {
                      onClick: Nt,
                      children: Jt(`${TJ}islandsCancel`)
                    })]
                  })]
                })]
              }, dt)
            }))
          })]
        }), (void 0 !== Bt || null !== Yt) && (0, RK.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Jt(`${TJ}islandsInviteTitle`)
        }), !zt && (void 0 !== Bt || null !== Yt) && (0, RK.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Jt(`${TJ}islandsInviteShareNote`)
        }), 0 === (null === Bt || void 0 === Bt ? void 0 : Bt.length) && (0, RK.jsx)(lJ, {
          openSocial: Ct,
          t: Jt
        }), void 0 !== Bt && Bt.length > 0 && (0, RK.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Bt.map((tt => {
            const jt = !0 === tt.baf2InvitableSent || GQ(Tt.get(tt.baf2InvitableId), Wt, Dt);
            return (0, RK.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, RK.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, RK.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: tt.baf2InvitableName
                }), tt.baf2InvitableFull && !jt && (0, RK.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Jt(`${TJ}islandsInviteTheirFull`, {
                    max: String(Kt)
                  })
                }), (jt || !tt.baf2InvitableFull) && (0, RK.jsx)(oW.u, {
                  className: "Baf2IslandPersonButton",
                  disabled: jt,
                  onClick: () => {
                    (tt => {
                      const jt = Vt.sendIslandEdit(`baf2coopinvite ${Rt} ${tt}`);
                      nt((bt => new Map(bt).set(tt, {
                        atMs: Date.now(),
                        answer: jt
                      })))
                    })(tt.baf2InvitableId)
                  },
                  children: Jt(jt ? `${TJ}islandsInvited` : `${TJ}islandsInvite`)
                })]
              })
            }, tt.baf2InvitableId)
          }))
        }), Yt && (0, RK.jsx)(LQ, {
          note: Yt,
          t: Jt
        }), (0, RK.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, RK.jsx)(oW.f, {
            onClick: Qt,
            children: Jt(`${TJ}islandsDone`)
          })
        })]
      })
    }

    function lJ(tt) {
      let {
        openSocial: jt,
        t: bt
      } = tt;
      return (0, RK.jsxs)(RK.Fragment, {
        children: [(0, RK.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: bt(jt ? `${TJ}islandsInviteNobody` : `${TJ}islandsInviteNobodyGuest`)
        }), jt && (0, RK.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, RK.jsx)(oW.f, {
            onClick: jt,
            children: bt("socialBar:social")
          })
        })]
      })
    }

    function BJ(tt) {
      let {
        className: jt,
        text: bt,
        ConfirmButton: qt,
        confirmLabel: Kt,
        canConfirm: Wt,
        send: Dt,
        done: Qt,
        t: Ct
      } = tt;
      const Jt = (0, dt.useRef)(null);
      EQ(Jt);
      const Vt = () => {
        Qt(null)
      };
      return (0, RK.jsxs)("div", {
        ref: Jt,
        tabIndex: -1,
        className: Bq()("Baf2IslandForm", jt),
        ...ZQ(Vt),
        children: [(0, RK.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: bt
        }), (0, RK.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, RK.jsx)(qt, {
            disabled: !Wt,
            onClick: () => {
              Wt && Qt(Dt())
            },
            children: Kt
          }), (0, RK.jsx)(oW.f, {
            onClick: Vt,
            children: Ct(`${TJ}islandsCancel`)
          })]
        })]
      })
    }

    function YJ(tt) {
      return "hidden" !== tt
    }

    function NJ(tt) {
      var jt, bt;
      let {
        card: qt,
        keepOwn: Kt,
        blocked: Wt,
        maxIslands: Dt,
        serverNowMs: Qt,
        nowMs: Ct,
        actions: Jt,
        full: Vt,
        waits: pt,
        answered: It,
        mode: Tt,
        setMode: nt,
        pending: ot,
        onSent: rt,
        switchTo: it,
        leave: Rt,
        coopOn: zt,
        openSocial: lt,
        t: Bt
      } = tt;
      const Yt = UW(),
        Nt = qt.baf2IslandActive,
        vt = Nt ? null : function(tt, jt) {
          if (tt <= 0) return null;
          const bt = jt - tt;
          if (bt < pK) return [`${VQ}islandsPlayedJustNow`];
          if (bt < pQ) return [`${VQ}islandsPlayedMinutes`, {
            minutes: String(Math.floor(bt / pK))
          }];
          if (bt < IQ) return [`${VQ}islandsPlayedHours`, {
            hours: String(Math.floor(bt / pQ))
          }];
          const dt = Math.floor(bt / IQ);
          return 1 === dt ? [`${VQ}islandsPlayedDay`] : [`${VQ}islandsPlayedDays`, {
            days: String(dt)
          }]
        }(qt.baf2IslandLastPlayedMs, Qt),
        Ot = void 0 === (St = qt.baf2IslandItems) ? null : 0 === St ? [`${VQ}islandsItemsNone`] : 1 === St ? [`${VQ}islandsItemsOne`] : [`${VQ}islandsItems`, {
          count: String(St)
        }];
      var St;
      const Mt = function(tt) {
          return tt ? 1 === tt ? [`${VQ}islandsWaitingOne`] : [`${VQ}islandsWaiting`, {
            count: String(tt)
          }] : null
        }(qt.baf2IslandWaiting),
        Ht = qt.baf2IslandUnreadable,
        ct = qt.baf2IslandCoop,
        st = mQ(qt, Jt, Kt, Vt, zt, Wt),
        mt = (0, dt.useRef)(null);
      uQ(null !== Tt, mt);
      const et = () => {
          var tt;
          nt(null), null === (tt = mt.current) || void 0 === tt || tt.focus()
        },
        Ut = (tt, jt) => {
          et(), null !== tt && rt(tt, jt)
        },
        Gt = (tt, jt) => Bt(`${TJ}${tt}`, {
          time: rK(Bt, jt)
        });
      return (0, RK.jsxs)("li", {
        ref: mt,
        tabIndex: -1,
        className: Bq()("Baf2IslandCard", {
          Active: Nt,
          Pending: ot,
          Shared: void 0 !== ct
        }),
        children: [(0, RK.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, RK.jsx)("strong", {
            className: "Baf2IslandName",
            children: qt.baf2IslandName
          }), Nt && (0, RK.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Bt(`${TJ}islandsOnThis`)
          }), ct && (0, RK.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Bt(`${TJ}islandsShared`)
          })]
        }), "member" === (null === ct || void 0 === ct ? void 0 : ct.baf2CoopRole) && (0, RK.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: MQ(Bt, `${TJ}islandsSharedBy`, {
            owner: ct.baf2CoopOwner
          })
        }), void 0 !== Ht && (0, RK.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Bt("newer" === Ht ? `${TJ}islandsUnreadable` : `${TJ}islandsDamaged`)
        }), "corrupt" === Ht && Vt && (0, RK.jsx)("p", {
          className: "Baf2IslandStats",
          children: Bt(`${TJ}islandsDamagedFull`)
        }), void 0 === Ht && (0, RK.jsxs)(RK.Fragment, {
          children: [(0, RK.jsx)(yQ, {
            tier: qt.baf2IslandTier,
            t: Bt
          }), (0, RK.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, RK.jsx)("span", {
              children: 1 === qt.baf2IslandQuestsDone ? Bt(`${TJ}islandsQuestsDoneOne`) : Bt(`${TJ}islandsQuestsDone`, {
                count: String(qt.baf2IslandQuestsDone)
              })
            }), (0, RK.jsx)("span", {
              children: 1 === qt.baf2IslandMachines ? Bt(`${TJ}islandsMachinesOne`) : Bt(`${TJ}islandsMachines`, {
                count: String(qt.baf2IslandMachines)
              })
            }), Ot && (0, RK.jsx)("span", {
              children: Bt(Ot[0], Ot[1])
            }), Mt && (0, RK.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Bt(Mt[0], Mt[1])
            }), vt && (0, RK.jsx)("span", {
              children: Bt(vt[0], vt[1])
            })]
          })]
        }), ct && void 0 === ct.baf2CoopState && "people" !== Tt && (0, RK.jsx)(iJ, {
          members: ct.baf2CoopMembers,
          t: Bt
        }), null === Tt && (0, RK.jsx)(RJ, {
          card: qt,
          answered: It,
          nowMs: Ct,
          t: Bt
        }), st.note && (0, RK.jsx)(LQ, {
          note: st.note,
          className: Bq()({
            Unreachable: void 0 !== (null === ct || void 0 === ct ? void 0 : ct.baf2CoopState)
          }),
          t: Bt
        }), "rename" === Tt && (0, RK.jsx)(oJ, {
          card: qt,
          canRename: "enabled" === st.rename,
          done: Ut,
          t: Bt
        }), "delete" === Tt && (0, RK.jsx)(rJ, {
          card: qt,
          canDelete: "enabled" === st.delete,
          done: tt => {
            Ut(tt, ct ? "delete" : void 0)
          },
          t: Bt
        }), "people" === Tt && (0, RK.jsx)(zJ, {
          card: qt,
          view: st,
          blocked: Wt,
          maxIslands: Dt,
          answered: It,
          nowMs: Ct,
          done: et,
          openSocial: lt,
          t: Bt
        }), "leave" === Tt && (0, RK.jsx)(BJ, {
          className: "Leave",
          text: MQ(Bt, `${TJ}islandsLeaveConfirm`, {
            island: qt.baf2IslandName,
            owner: null !== (jt = null === (bt = qt.baf2IslandCoop) || void 0 === bt ? void 0 : bt.baf2CoopOwner) && void 0 !== jt ? jt : ""
          }),
          ConfirmButton: oW.H,
          confirmLabel: Bt(`${TJ}islandsLeaveYes`),
          canConfirm: "enabled" === st.leave,
          send: () => nJ(Yt, qt),
          done: tt => {
            Ut(tt, "leave"), null !== tt && Nt && Rt()
          },
          t: Bt
        }), "unshare" === Tt && (0, RK.jsx)(BJ, {
          className: "Unshare",
          text: MQ(Bt, `${TJ}islandsStopSharingConfirm`, {
            island: qt.baf2IslandName
          }),
          ConfirmButton: oW.u,
          confirmLabel: Bt(`${TJ}islandsStopSharing`),
          canConfirm: "enabled" === st.unshare,
          send: () => Yt.sendIslandEdit(`baf2coopunshare ${qt.baf2IslandId}`),
          done: tt => {
            Ut(tt), null !== tt && Rt()
          },
          t: Bt
        }), null === Tt && !ot && (0, RK.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": qt.baf2IslandName,
          children: [YJ(st.switch) && (0, RK.jsx)(oW.u, {
            disabled: "enabled" !== st.switch,
            onClick: it,
            children: "tryAgain" === st.switchLabel ? Bt(`${TJ}islandsTryAgain`) : pt.switch > 0 ? Gt("islandsSwitchIn", pt.switch) : Bt(`${TJ}islandsSwitch`)
          }), YJ(st.rename) && (0, RK.jsx)(oW.f, {
            disabled: "enabled" !== st.rename,
            onClick: () => {
              nt("rename")
            },
            children: Bt(`${TJ}islandsRename`)
          }), YJ(st.people) && (0, RK.jsx)(oW.f, {
            disabled: "enabled" !== st.people,
            onClick: () => {
              nt("people")
            },
            children: Bt("players" === st.peopleLabel ? `${TJ}islandsPlayersButton` : `${TJ}islandsInviteButton`)
          }), YJ(st.unshare) && (0, RK.jsx)(oW.f, {
            disabled: "enabled" !== st.unshare,
            onClick: () => {
              nt("unshare")
            },
            children: Bt(`${TJ}islandsStopSharing`)
          }), YJ(st.dismiss) && (0, RK.jsx)(oW.f, {
            disabled: "enabled" !== st.dismiss,
            onClick: () => {
              rt(nJ(Yt, qt), "dismiss"), Nt && Rt()
            },
            children: Bt(`${TJ}islandsDismiss`)
          }), YJ(st.leave) && (0, RK.jsx)(oW.I, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== st.leave,
            onClick: () => {
              nt("leave")
            },
            children: Nt && pt.switch > 0 ? Gt("islandsLeaveIn", pt.switch) : Bt(`${TJ}islandsLeave`)
          }), YJ(st.delete) && (0, RK.jsx)(oW.I, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== st.delete,
            onClick: () => {
              nt("delete")
            },
            children: pt.change > 0 && st.deleteWaits ? Gt("islandsDeleteIn", pt.change) : Bt(`${TJ}islandsDelete`)
          })]
        })]
      })
    }
    const vJ = "buildAFactory2Game:";

    function OJ(tt) {
      let {
        invite: jt,
        actions: bt,
        full: qt,
        maxIslands: Kt,
        waitSeconds: Wt,
        focus: Dt,
        focused: Qt,
        join: Ct,
        decline: Jt,
        t: Vt
      } = tt;
      const [pt, It] = (0, dt.useState)(!1), Tt = (0, dt.useRef)(null);
      uQ(pt, Tt), (0, dt.useEffect)((() => {
        var tt;
        Dt && (It(!0), null === (tt = Tt.current) || void 0 === tt || tt.focus(), Qt())
      }), [Dt, Qt]);
      const nt = function(tt, jt, bt, dt, qt) {
          return bt ? {
            join: !1,
            note: {
              key: `${VQ}islandsJoinTooMany`,
              params: {
                max: String(dt)
              }
            }
          } : tt.baf2InvitePlayers >= qt ? {
            join: !1,
            note: {
              key: `${VQ}islandsJoinFull`
            }
          } : {
            join: jt.switch,
            note: null
          }
        }(jt, bt, qt, Kt, 10),
        ot = jt.baf2InviteIsland,
        rt = jt.baf2InvitePlayers,
        it = () => {
          var tt;
          It(!1), null === (tt = Tt.current) || void 0 === tt || tt.focus()
        },
        Rt = Wt > 0 && null === nt.note ? Vt(`${vJ}islandsJoinIn`, {
          time: rK(Vt, Wt)
        }) : Vt(`${vJ}islandsJoin`);
      return (0, RK.jsxs)("li", {
        ref: Tt,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...pt ? ZQ(it) : {},
        children: [(0, RK.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, RK.jsx)("strong", {
            className: "Baf2IslandName",
            children: ot
          })
        }), (0, RK.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: MQ(Vt, `${vJ}islandsInvitedBy`, {
            owner: jt.baf2InviteOwner
          })
        }), (0, RK.jsx)(yQ, {
          tier: jt.baf2InviteTier,
          t: Vt
        }), (0, RK.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, RK.jsx)("span", {
            children: 1 === rt ? Vt(`${vJ}islandsPlayersCountOne`) : Vt(`${vJ}islandsPlayersCount`, {
              count: String(rt)
            })
          })
        }), nt.note && (0, RK.jsx)(LQ, {
          note: nt.note,
          t: Vt
        }), pt && (0, RK.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: MQ(Vt, `${vJ}islandsJoinConfirm`, {
            island: ot
          })
        }), !pt && (0, RK.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": ot,
          children: [(0, RK.jsx)(oW.u, {
            disabled: !nt.join,
            onClick: () => {
              var tt;
              It(!0), null === (tt = Tt.current) || void 0 === tt || tt.focus()
            },
            children: Rt
          }), (0, RK.jsx)(oW.f, {
            onClick: Jt,
            children: Vt(`${vJ}islandsDecline`)
          })]
        }), pt && (0, RK.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, RK.jsx)(oW.u, {
            disabled: !nt.join,
            onClick: Ct,
            children: Vt(`${vJ}islandsJoinYes`)
          }), (0, RK.jsx)(oW.f, {
            onClick: it,
            children: Vt(`${vJ}islandsCancel`)
          })]
        })]
      })
    }

    function SJ(tt) {
      let {
        invites: jt,
        actions: bt,
        full: dt,
        maxIslands: qt,
        waitSeconds: Kt,
        focus: Wt,
        focused: Dt,
        leave: Qt,
        declined: Ct,
        t: Jt
      } = tt;
      const Vt = UW();
      return (0, RK.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, RK.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Jt(`${vJ}islandsInvitesTitle`)
        }), (0, RK.jsx)("ul", {
          className: "Baf2IslandCards",
          children: jt.map((tt => {
            const jt = tt.baf2InviteId;
            return (0, RK.jsx)(OJ, {
              invite: tt,
              actions: bt,
              full: dt,
              maxIslands: qt,
              waitSeconds: Kt,
              focus: Wt === jt,
              focused: Dt,
              join: () => {
                Vt.send(`baf2coopaccept ${jt}`), Qt()
              },
              decline: () => {
                Vt.send(`baf2coopdecline ${jt}`), Ct(jt)
              },
              t: Jt
            }, jt)
          }))
        })]
      })
    }
    const MJ = "buildAFactory2Game:";

    function HJ(tt) {
      let {
        cards: jt,
        activeName: bt,
        canStart: qt,
        waitSeconds: Kt,
        leave: Wt,
        t: Dt
      } = tt;
      const Qt = UW(),
        [Ct, Jt] = (0, dt.useState)(!1),
        [Vt, pt] = (0, dt.useState)(""),
        It = (0, dt.useRef)(null);
      uQ(Ct, It), (0, dt.useEffect)((() => {
        var tt;
        Ct && (null === (tt = It.current) || void 0 === tt || tt.focus())
      }), [Ct]);
      const Tt = rQ(jt),
        nt = nQ(Vt),
        ot = oQ(nt),
        rt = () => {
          qt && !ot && (Qt.send("" === nt || nt === Tt ? kt : `${kt} ${nt}`), Wt())
        },
        it = () => {
          var tt;
          Jt(!1), null === (tt = It.current) || void 0 === tt || tt.focus()
        };
      return (0, RK.jsxs)("li", {
        ref: It,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...Ct ? ZQ(it) : {},
        children: [(0, RK.jsx)("strong", {
          className: "Baf2IslandName",
          children: Dt(`${MJ}islandsNewTitle`)
        }), !Ct && (0, RK.jsx)("p", {
          className: "Baf2IslandStats",
          children: Dt(`${MJ}islandsNewNote`)
        }), Ct && (0, RK.jsxs)(RK.Fragment, {
          children: [(0, RK.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: MQ(Dt, `${MJ}islandsNewConfirm`, {
              name: bt
            })
          }), (0, RK.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Dt(`${MJ}islandsNewNameLabel`), (0, RK.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: Vt,
              placeholder: Tt,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: PQ,
              onChange: tt => {
                pt(tt.target.value)
              },
              ...hQ(rt, it)
            })]
          }), ot && (0, RK.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Dt(`${MJ}islandsNameReserved`)
          })]
        }), (0, RK.jsxs)("div", {
          className: Bq()("Baf2IslandButtons", {
            Stacked: Ct
          }),
          children: [(0, RK.jsx)(oW.u, {
            disabled: !qt || Ct && ot,
            onClick: () => {
              if (!Ct) return pt(Tt), void Jt(!0);
              rt()
            },
            children: Kt > 0 ? Dt(`${MJ}islandsNewIn`, {
              time: rK(Dt, Kt)
            }) : Dt(Ct ? `${MJ}islandsNewConfirmButton` : `${MJ}islandsNew`)
          }), Ct && (0, RK.jsx)(oW.f, {
            onClick: it,
            children: Dt(`${MJ}islandsCancel`)
          })]
        })]
      })
    }

    function cJ(tt) {
      var jt, bt;
      let {
        message: qt,
        arrivedAtMs: Kt,
        close: Wt,
        leave: Dt,
        openSocial: Qt
      } = tt;
      const Ct = UW(),
        {
          t: Jt
        } = (0, Oq.J)(),
        Vt = FQ(1e3),
        [pt, It] = (0, dt.useState)(null),
        [Tt, nt] = (0, dt.useState)(new Map),
        [ot, rt] = (0, dt.useState)(new Set),
        it = qt.baf2IslandCards,
        Rt = function(tt, jt, bt, dt) {
          return (null !== tt && void 0 !== tt ? tt : []).filter((tt => jt + tt.baf2InviteLeftMs > bt && !dt.has(tt.baf2InviteId)))
        }(qt.baf2IslandsInvites, Kt, Vt, ot),
        zt = Rt.map((tt => tt.baf2InviteId)).join(" "),
        lt = (0, dt.useRef)(null),
        Bt = gQ(lt);
      XQ(), (0, dt.useEffect)((() => {
        var tt, jt;
        null !== (tt = lt.current) && void 0 !== tt && tt.contains(document.activeElement) || (null === (jt = lt.current) || void 0 === jt || jt.focus())
      }), [qt, zt]), (0, dt.useEffect)((() => {
        nt((tt => function(tt, jt, bt, dt) {
          const qt = new Map;
          for (const Kt of jt) {
            const jt = tt.get(Kt.baf2IslandId);
            jt && (void 0 !== jt.untilGone || dt < jt.answer) && NQ(jt, Kt, bt) && qt.set(Kt.baf2IslandId, jt)
          }
          return qt.size === tt.size ? tt : qt
        }(tt, qt.baf2IslandCards, Date.now(), qt.baf2IslandsAnswered)))
      }), [qt]);
      const Yt = TQ(Kt, qt.baf2IslandsWaitMs, Vt),
        Nt = qt.baf2IslandsBlocked,
        vt = lQ(Nt, Yt),
        Ot = function(tt, jt) {
          const bt = lQ(tt, 0);
          return {
            switch: bt.switch ? jt : 0,
            change: bt.change ? jt : 0
          }
        }(Nt, Yt),
        St = it.length >= qt.baf2IslandsMax,
        Mt = it.length > 0,
        Ht = function(tt, jt, bt) {
          return tt + Math.max(0, bt - jt)
        }(qt.baf2IslandsNowMs, Kt, Vt),
        ct = null !== (jt = null === (bt = it.find((tt => tt.baf2IslandActive))) || void 0 === bt ? void 0 : bt.baf2IslandName) && void 0 !== jt ? jt : "",
        st = function(tt) {
          const jt = tt.filter(sQ).length;
          return jt <= 1 && jt < tt.length
        }(it),
        mt = !0 === qt.baf2IslandsCoop,
        et = function(tt, jt) {
          const bt = tt.find((tt => tt.baf2IslandActive)),
            dt = null === bt || void 0 === bt ? void 0 : bt.baf2IslandCoop;
          return bt && "member" === (null === dt || void 0 === dt ? void 0 : dt.baf2CoopRole) ? {
            key: `${VQ}islandsKeepOwnMember`,
            names: {
              owner: dt.baf2CoopOwner,
              island: bt.baf2IslandName
            }
          } : {
            key: jt ? `${VQ}islandsKeepOwn` : `${VQ}islandsKeepOwnSolo`
          }
        }(it, mt),
        [Ut, Gt] = (0, dt.useState)(null);
      (0, dt.useEffect)((() => {
        void 0 !== qt.baf2IslandsFocusInvite && Gt(qt.baf2IslandsFocusInvite)
      }), [qt]);
      const xt = (0, dt.useCallback)((() => {
          Gt(null)
        }), []),
        ht = pt ? it.find((tt => tt.baf2IslandId === pt.id)) : void 0,
        Zt = pt && ht && "hidden" !== mQ(ht, vt, st, St, mt, Nt)[pt.mode] ? pt : null;
      return (0, RK.jsx)(nW.b, {
        close: Wt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, RK.jsxs)("section", {
          ref: lt,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Bt ? {
            marginTop: `${Bt.marginTop}px`,
            maxHeight: `${Bt.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, RK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RK.jsxs)("div", {
              children: [(0, RK.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Jt(`${MJ}islandsTitle`)
              }), Mt && (0, RK.jsx)("p", {
                children: Jt(`${MJ}islandsSubtitle`, {
                  count: String(it.length),
                  max: String(qt.baf2IslandsMax)
                })
              })]
            }), (0, RK.jsx)(oW.n, {
              ariaLabel: Jt(`${MJ}islandsClose`),
              onClick: Wt
            })]
          }), (0, RK.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Nt && (0, RK.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: MQ(Jt, iQ(Nt, RQ(it)), {
                island: ct
              })
            }), Mt && Rt.length > 0 && (0, RK.jsx)(SJ, {
              invites: Rt,
              actions: vt,
              full: St,
              maxIslands: qt.baf2IslandsMax,
              waitSeconds: Ot.switch,
              focus: Ut,
              focused: xt,
              leave: Dt,
              declined: tt => {
                rt((jt => new Set(jt).add(tt)))
              },
              t: Jt
            }), Mt && (0, RK.jsxs)(RK.Fragment, {
              children: [St && (0, RK.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Jt(`${MJ}islandsFull`, {
                  max: String(qt.baf2IslandsMax)
                })
              }), (0, RK.jsx)("p", {
                className: "Baf2IslandsNote",
                children: MQ(Jt, et.key, et.names)
              }), (0, RK.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [it.map((tt => {
                  const jt = tt.baf2IslandId;
                  return (0, RK.jsx)(NJ, {
                    card: tt,
                    keepOwn: st,
                    coopOn: mt,
                    openSocial: Qt,
                    blocked: Nt,
                    maxIslands: qt.baf2IslandsMax,
                    serverNowMs: Ht,
                    nowMs: Vt,
                    actions: vt,
                    full: St,
                    waits: Ot,
                    answered: qt.baf2IslandsAnswered,
                    mode: (null === Zt || void 0 === Zt ? void 0 : Zt.id) === jt ? Zt.mode : null,
                    setMode: tt => {
                      It(null === tt ? null : {
                        id: jt,
                        mode: tt
                      })
                    },
                    pending: NQ(Tt.get(jt), tt, Vt),
                    onSent: (bt, dt) => {
                      nt((qt => {
                        const Kt = {
                          atMs: Date.now(),
                          from: tt.baf2IslandName,
                          answer: bt
                        };
                        return new Map(qt).set(jt, dt ? {
                          ...Kt,
                          untilGone: dt
                        } : Kt)
                      }))
                    },
                    leave: Dt,
                    switchTo: () => {
                      Ct.send(`baf2islandswitch ${jt}`), Dt()
                    },
                    t: Jt
                  }, jt)
                })), !St && (0, RK.jsx)(HJ, {
                  cards: it,
                  activeName: ct,
                  canStart: vt.change,
                  waitSeconds: Ot.change,
                  leave: Dt,
                  t: Jt
                })]
              })]
            })]
          })]
        })
      })
    }
    var sJ = bt(4216);
    const mJ = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Fd: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      eJ = Object.keys(mJ),
      UJ = new Set([...Object.keys(kj), ...[...ej.Press.recipes, ...ej["Wire Mill"].recipes].map((tt => tt.output))]),
      GJ = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      xJ = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      hJ = / Bar$|Alloy$/,
      ZJ = /Porkchop|Beef|Mutton|Venison|Steak/,
      PJ = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const uJ = (0, dt.memo)((function(tt) {
      let {
        item: jt,
        name: bt,
        amount: dt,
        selected: qt,
        small: Kt,
        onPick: Wt
      } = tt;
      return (0, RK.jsxs)("button", {
        type: "button",
        className: Bq()("Baf2TermTile", {
          On: qt,
          Small: Kt
        }),
        "aria-label": `${bt}: ${dt}`,
        "aria-pressed": qt,
        onClick: () => {
          Wt(jt)
        },
        children: [(0, RK.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, RK.jsx)(Mq.d, {
            itemName: jt,
            amount: 0
          })
        }), (0, RK.jsx)("span", {
          className: "Baf2TermCount",
          children: nK(dt, 1e4)
        }), !Kt && (0, RK.jsx)("span", {
          className: "Baf2TermName",
          children: bt
        })]
      })
    }));

    function gJ(tt) {
      let {
        store: jt,
        close: bt,
        send: qt
      } = tt;
      const {
        t: Kt
      } = (0, Oq.J)(), {
        isTouchScreen: Wt
      } = (0, Rq.m)(["isTouchScreen"]);
      ! function(tt) {
        const [jt, bt] = (0, dt.useState)(tt.version);
        (0, dt.useEffect)((() => (bt(tt.version), tt.subscribe((() => {
          bt(tt.version)
        })))), [tt])
      }(jt);
      const [Dt, Qt] = (0, dt.useState)("all"), [Ct, Jt] = (0, dt.useState)(!1), [Vt, pt] = (0, dt.useState)(""), [It, Tt] = (0, dt.useState)(""), [nt, ot] = (0, dt.useState)(null), [rt, it] = (0, dt.useState)(!1), [Rt, zt, lt] = function() {
        const tt = (0, dt.useRef)(null),
          [jt, bt] = (0, dt.useState)(!1),
          qt = () => {
            const jt = tt.current;
            bt(null !== jt && jt.scrollLeft + jt.clientWidth < jt.scrollWidth - 1)
          };
        return (0, dt.useEffect)(qt), (0, dt.useEffect)((() => {
          const jt = tt.current;
          if (!jt) return;
          const bt = new ResizeObserver(qt);
          return bt.observe(jt), () => {
            bt.disconnect()
          }
        }), []), [tt, jt, qt]
      }(), Bt = (0, dt.useMemo)((() => new Map), [Kt]), Yt = tt => {
        let jt = Bt.get(tt);
        return void 0 === jt && (jt = function(tt, jt) {
          const bt = /^(.+) \((.+)\)$/.exec(tt);
          return bt ? jt(bt[2], bt[1]) : tt
        }((0, jK.d)(Kt, tt), ((tt, jt) => Kt("buildAFactory2Game:terminalTileKind", {
          kind: tt,
          base: jt
        }))), Bt.set(tt, jt)), jt
      }, Nt = jt.isReadOnly(), vt = rt && !Nt, Ot = jt.recent(), St = jt.items(), Mt = It.trim().toLowerCase(), Ht = vt ? jt.heldItems(nt) : ("recent" === Dt ? Ot : St).filter((tt => {
        const jt = Yt(tt);
        return ("all" === Dt || "recent" === Dt || function(tt) {
          return QK(tt) ? "farm" : GJ.test(tt) ? "nuclear" : hJ.test(tt) ? "bars" : ZJ.test(tt) ? "farm" : xJ.test(tt) ? "Fd" : UJ.has(tt) ? "parts" : PJ.test(tt) ? "farm" : "other"
        }(tt) === Dt) && ("" === Mt || jt.toLowerCase().includes(Mt)) && ("" === Vt || jt.toUpperCase().startsWith(Vt))
      })), ct = new Set(St.map((tt => Yt(tt).charAt(0).toUpperCase()))), st = tt => vt ? jt.heldAmount(tt) : jt.amount(tt), mt = !vt && "recent" !== Dt && Ot.length > 0, et = function(tt, jt) {
        return null !== tt && jt.includes(tt) ? tt : null
      }(nt, mt ? [...Ht, ...Ot] : Ht), Ut = null === et ? 0 : jt.amount(et), Gt = null === et ? 0 : st(et), xt = (0, dt.useCallback)((tt => {
        ot((jt => jt === tt ? null : tt))
      }), []), ht = tt => Gt > 0 || vt && null === et && "fill" === tt && Ht.length > 0, Zt = vt ? [
        ["one", Kt("buildAFactory2Game:terminalStoreOne")],
        ["stack", Kt("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Kt(null === et ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Kt("buildAFactory2Game:terminalTakeOne")],
        ["stack", Kt("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Kt("buildAFactory2Game:terminalFill")]
      ], Pt = vt ? Kt("buildAFactory2Game:terminalStoreEmpty") : "" !== Vt ? Kt("buildAFactory2Game:terminalEmptyLetter", {
        letter: Vt
      }) : "" !== Mt ? Kt("buildAFactory2Game:terminalEmptySearch", {
        query: It
      }) : Kt("buildAFactory2Game:terminalEmpty");
      return (0, RK.jsx)(nW.b, {
        close: bt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, RK.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, RK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RK.jsxs)("div", {
              children: [(0, RK.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Kt(jt.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, RK.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, RK.jsx)("span", {
                  className: Bq()({
                    Off: vt
                  }),
                  children: Kt("buildAFactory2Game:terminalSubtitle", {
                    count: String(jt.siloCount())
                  })
                }), !Nt && (0, RK.jsx)("span", {
                  className: Bq()({
                    Off: !vt
                  }),
                  children: Kt("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Nt && (0, RK.jsx)(sJ.d, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Kt("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Kt("buildAFactory2Game:terminalModeStore")
              }],
              value: vt ? "store" : "take",
              onChange: tt => {
                it("store" === tt), ot(null)
              },
              ariaLabel: Kt("buildAFactory2Game:terminalModes")
            }), (0, RK.jsx)(oW.n, {
              onClick: bt
            })]
          }), (0, RK.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, RK.jsxs)("div", {
              className: Bq()("Baf2TermTools", {
                Hidden: vt
              }),
              children: [(0, RK.jsx)("div", {
                ref: Rt,
                className: Bq()("Baf2TermChips", {
                  MoreRight: zt
                }),
                onScroll: lt,
                children: Ct ? (0, RK.jsxs)(RK.Fragment, {
                  children: [(0, RK.jsx)("button", {
                    type: "button",
                    "aria-label": Kt("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Jt(!1), pt("")
                    },
                    children: "\u2190"
                  }), [...ct].sort().map((tt => (0, RK.jsx)("button", {
                    type: "button",
                    className: Bq()({
                      On: Vt === tt
                    }),
                    onClick: () => {
                      pt(Vt === tt ? "" : tt)
                    },
                    children: tt
                  }, tt)))]
                }) : (0, RK.jsxs)(RK.Fragment, {
                  children: [(0, RK.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Jt(!0)
                    },
                    children: Kt("buildAFactory2Game:terminalLetters")
                  }), eJ.map((tt => (0, RK.jsx)("button", {
                    type: "button",
                    className: Bq()({
                      On: Dt === tt
                    }),
                    onClick: () => {
                      Qt(tt)
                    },
                    children: Kt(mJ[tt])
                  }, tt)))]
                })
              }), !Wt && (0, RK.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: It,
                placeholder: Kt("buildAFactory2Game:terminalSearch"),
                "aria-label": Kt("buildAFactory2Game:terminalSearch"),
                onChange: tt => {
                  Tt(tt.target.value)
                },
                onKeyDown: tt => {
                  tt.stopPropagation()
                }
              }), (0, RK.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Kt("buildAFactory2Game:terminalResort"),
                title: Kt("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  jt.resort()
                },
                children: "\u21c5"
              })]
            }), mt && (0, RK.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, RK.jsx)("span", {
                children: Kt(mJ.recent)
              }), Ot.map((tt => (0, RK.jsx)(uJ, {
                item: tt,
                name: Yt(tt),
                amount: jt.amount(tt),
                selected: et === tt,
                small: !0,
                onPick: xt
              }, tt)))]
            }), (0, RK.jsx)("div", {
              className: "Baf2TermTiles",
              children: Ht.length > 0 ? Ht.map((tt => (0, RK.jsx)(uJ, {
                item: tt,
                name: Yt(tt),
                amount: st(tt),
                selected: et === tt,
                onPick: xt
              }, tt))) : (0, RK.jsx)("p", {
                className: "Baf2TermEmpty",
                children: Pt
              })
            }), (0, RK.jsxs)("div", {
              className: Bq()("Baf2TermActions", {
                Hidden: vt && 0 === Ht.length
              }),
              children: [(0, RK.jsx)("span", {
                className: "Baf2TermPicked",
                children: Nt ? (0, RK.jsxs)(RK.Fragment, {
                  children: [null !== et && Ut > 0 ? Yt(et) : Kt("buildAFactory2Game:terminalVisiting"), (0, RK.jsx)("small", {
                    children: Kt("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== et ? (0, RK.jsxs)(RK.Fragment, {
                  children: [Yt(et), (0, RK.jsx)("small", {
                    children: Kt("buildAFactory2Game:terminalStored", {
                      amount: Ut.toLocaleString()
                    })
                  })]
                }) : Kt(vt ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Nt && Zt.map((tt => {
                let [bt, dt] = tt;
                const Kt = "fill" === bt ? oW.q : oW.f;
                return (0, RK.jsx)(Kt, {
                  className: "Baf2TermTake",
                  disabled: !ht(bt),
                  onClick: () => {
                    (tt => {
                      ht(tt) && qt(null === et ? jt.putAll() : vt ? jt.put(tt, et) : jt.take(tt, et))
                    })(bt)
                  },
                  children: dt
                }, bt)
              }))]
            })]
          })]
        })
      })
    }

    function XJ(tt) {
      let {
        kind: jt,
        icon: bt,
        label: dt,
        number: qt,
        preview: Kt,
        note: Wt,
        tone: Dt = null,
        share: Qt,
        onExplain: Ct
      } = tt;
      return (0, RK.jsxs)("button", {
        type: "button",
        className: Bq()("NxLane", jt, {
          Warn: "warn" === Dt,
          Danger: "danger" === Dt
        }),
        onClick: Ct,
        children: [(0, RK.jsxs)("span", {
          className: "NxLaneHead",
          children: [bt, (0, RK.jsx)("span", {
            className: "NxLaneLabel",
            children: dt
          })]
        }), (0, RK.jsxs)("span", {
          className: "NxLaneNum",
          children: [qt, Kt && (0, RK.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Kt]
          })]
        }), (0, RK.jsx)("span", {
          className: "NxLaneNote",
          children: Wt
        }), void 0 !== Qt && (0, RK.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, Qt)) + "%"
          }
        })]
      })
    }

    function EJ(tt) {
      let {
        kind: jt,
        step: bt,
        short: dt,
        planned: qt
      } = tt;
      return (0, RK.jsx)("i", {
        className: Bq()("NxPipe", jt, `Step${bt}`, {
          Short: dt,
          Planned: qt
        }),
        "aria-hidden": "true"
      })
    }

    function FJ(tt) {
      let {
        max: jt,
        bands: bt,
        ticks: dt,
        now: qt,
        settle: Kt,
        settleTone: Wt,
        onExplain: Dt
      } = tt;
      const Qt = tt => Math.max(0, Math.min(jt, tt)) / jt * 100 + "%";
      let Ct = 0;
      return (0, RK.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Dt,
        children: [(0, RK.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [bt.map((tt => {
            const jt = {
              bottom: Qt(Ct),
              height: `calc(${Qt(tt.upTo)} - ${Qt(Ct)})`
            };
            return Ct = tt.upTo, (0, RK.jsx)("i", {
              className: Bq()("NxGaugeBand", tt.kind),
              style: jt
            }, tt.kind)
          })), null !== qt && (0, RK.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: Qt(qt)
            }
          }), void 0 !== Kt && null !== Kt && (0, RK.jsx)("i", {
            className: Bq()("NxGaugeSettle", {
              Bad: "bad" === Wt
            }),
            style: {
              bottom: Qt(Kt)
            }
          })]
        }), (0, RK.jsx)("span", {
          className: "NxGaugeTicks",
          children: dt.map((tt => (0, RK.jsx)("small", {
            style: {
              bottom: Qt(tt)
            },
            children: tt
          }, tt)))
        })]
      })
    }

    function yJ(tt) {
      const [jt, bt] = (0, dt.useState)(null), [qt, Kt] = (0, dt.useState)((() => {
        try {
          return null === window.localStorage.getItem(tt)
        } catch {
          return !1
        }
      })), Wt = (0, dt.useRef)(null);
      (0, dt.useEffect)((() => () => {
        null !== Wt.current && clearTimeout(Wt.current)
      }), []);
      const Dt = (0, dt.useCallback)((jt => {
          bt(jt), Kt(!1);
          try {
            window.localStorage.setItem(tt, "1")
          } catch {}
          null !== Wt.current && clearTimeout(Wt.current), Wt.current = setTimeout((() => {
            Wt.current = null, bt(null)
          }), 5e3)
        }), [tt]),
        Qt = (0, dt.useCallback)(((jt, bt) => {
          const dt = `${tt}:${jt}`;
          try {
            if (null !== window.localStorage.getItem(dt)) return;
            window.localStorage.setItem(dt, "1")
          } catch {
            return
          }
          Dt(bt)
        }), [Dt, tt]);
      return {
        explained: jt,
        hinting: qt,
        explain: Dt,
        explainOnce: Qt
      }
    }

    function LJ(tt) {
      let {
        text: jt,
        tone: bt,
        explained: dt
      } = tt;
      return (0, RK.jsxs)("p", {
        className: Bq()("NxStatus", null === dt ? bt : "Explain"),
        "aria-live": "polite",
        children: [null !== dt && (0, RK.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== dt && void 0 !== dt ? dt : jt]
      })
    }
    const kJ = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function fJ(tt, jt) {
      const bt = Number(tt[jt]);
      return 1 === bt || 2 === bt || 3 === bt ? bt : 0
    }

    function wJ(tt) {
      return !!oa("reactor", tt.baf2RxNeed) || void 0 !== tt.baf2RxLayout && tt.baf2RxNeed.some((tt => {
        let [jt, bt] = tt;
        return bt > 0 && kJ.includes(jt)
      }))
    }
    const AJ = "buildAFactory2Game:";

    function tV(tt) {
      let {
        status: jt,
        store: bt,
        busy: dt
      } = tt;
      const {
        t: qt
      } = (0, Oq.J)();
      return function(tt) {
        return 0 !== (tt.baf2RxFlags & nj) && (!tt.baf2RxFormed || void 0 !== tt.baf2RxLayout)
      }(jt) ? (0, RK.jsx)(oW.q, {
        disabled: !wJ(jt) || dt,
        onClick: () => {
          bt.tap("fill", (() => {
            bt.send("fill")
          }))
        },
        children: qt(void 0 !== jt.baf2RxLayout ? `${AJ}rxFillLayout` : `${AJ}rxFill`)
      }) : null
    }

    function jV(tt) {
      let {
        status: jt,
        store: bt,
        readOnly: qt,
        bare: Kt = !1
      } = tt;
      const {
        t: Wt
      } = (0, Oq.J)(), Dt = jt.baf2RxLayout, [Qt, Ct, Jt] = jt.baf2RxDims, Vt = (0, dt.useMemo)((() => {
        if (void 0 === Dt) return 0;
        const tt = Uint8Array.from(Dt, ((tt, jt) => fJ(Dt, jt)));
        return LD([Qt - 2, Ct - 2, Jt - 2], tt).max
      }), [Dt, Qt, Ct, Jt]);
      return void 0 === Dt ? null : (0, RK.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Kt && (0, RK.jsx)("span", {
          className: "Baf2RxHint",
          children: Wt(`${AJ}rxLayoutLine`, {
            amount: Ya(Vt)
          })
        }), !qt && (0, RK.jsx)(oW.f, {
          onClick: () => {
            bt.send("layout", 0)
          },
          children: Wt(`${AJ}rxLayoutHide`)
        })]
      })
    }
    const bV = "buildAFactory2Game:",
      dV = {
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

    function qV(tt) {
      let {
        id: jt,
        title: bt,
        body: dt,
        bodyParams: qt,
        yes: Kt,
        cancel: Wt,
        confirm: Dt
      } = tt;
      const {
        t: Qt
      } = (0, Oq.J)();
      return (0, RK.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": jt,
        children: [(0, RK.jsx)("h3", {
          id: jt,
          children: Qt(bt)
        }), (0, RK.jsx)("p", {
          children: Qt(dt, qt)
        }), (0, RK.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, RK.jsx)(oW.j, {
            onClick: Wt,
            children: Qt(`${bV}rxCancel`)
          }), (0, RK.jsx)(oW.H, {
            onClick: Dt,
            children: Qt(Kt)
          })]
        })]
      })
    }

    function KV(tt) {
      const [jt, bt] = (0, dt.useState)((() => tt.get()));
      return (0, dt.useEffect)((() => (bt(tt.get()), tt.subscribe((() => {
        bt(tt.get())
      })))), [tt]), jt
    }

    function WV(tt) {
      let {
        kind: jt,
        cap: bt,
        busy: qt = !1,
        whyNot: Kt = null,
        apart: Wt
      } = tt;
      const {
        t: Dt
      } = (0, Oq.J)(), [Qt, Ct] = (0, dt.useState)(!1), Jt = null !== Kt, Vt = (0, dt.useRef)(null);
      if ((0, dt.useEffect)((() => {
          Jt && Ct(!1)
        }), [Jt]), (0, dt.useLayoutEffect)((() => {
          var tt;
          const jt = null === (tt = Vt.current) || void 0 === tt ? void 0 : tt.firstElementChild;
          Jt ? null === jt || void 0 === jt || jt.setAttribute("aria-disabled", "true") : qt || null === jt || void 0 === jt || jt.removeAttribute("aria-disabled")
        })), !Qt || Jt) return (0, RK.jsx)("span", {
        ref: Vt,
        className: "Baf2RxApartWrap",
        children: (0, RK.jsx)(oW.j, {
          disabled: qt,
          className: Bq()({
            Baf2RxNotYet: Jt
          }),
          onClick: () => {
            Kt ? Kt() : Ct(!0)
          },
          children: Dt(`${bV}rxApart`)
        })
      });
      const pt = "battery" === jt,
        It = void 0 === bt ? `${bV}batApartConfirmBodyPlan` : `${bV}batApartConfirmBody`;
      return (0, RK.jsx)(qV, {
        id: `baf2ApartTitle_${jt}`,
        title: pt ? `${bV}batApartConfirmTitle` : `${bV}rxApartConfirmTitle`,
        body: pt ? It : `${bV}rxApartConfirmBody`,
        bodyParams: void 0 === bt ? void 0 : {
          cap: bt
        },
        yes: `${bV}rxApart`,
        cancel: () => {
          Ct(!1)
        },
        confirm: () => {
          Ct(!1), Wt()
        }
      })
    }

    function DV(tt) {
      let {
        mood: jt,
        big: bt
      } = tt;
      const dt = dV[jt],
        qt = [];
      return dt.rows.forEach(((tt, jt) => {
        for (let bt = 0; bt < tt.length; bt++) "." !== tt[bt] && qt.push((0, RK.jsx)("rect", {
          x: bt + 1,
          y: jt + 1,
          width: 1,
          height: 1,
          fill: "w" === tt[bt] ? "#8fd3ff" : dt.colour
        }, `${bt},${jt}`))
      })), (0, RK.jsxs)("svg", {
        className: Bq()("Baf2RxFace", {
          Big: bt,
          Alarm: "alarm" === jt
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, RK.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, RK.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), qt]
      })
    }

    function aV(tt) {
      return TK(tt, "+").replace("+", "")
    }

    function QV(tt) {
      let {
        kind: jt,
        dims: bt,
        cap: dt,
        disabled: qt,
        compact: Kt,
        resize: Wt
      } = tt;
      const {
        t: Dt
      } = (0, Oq.J)(), {
        min: Qt,
        max: Ct
      } = Zb(jt), Jt = Math.min(dt, Ct), Vt = [`${bV}rxWide`, `${bV}rxTall`, `${bV}rxDeep`], pt = {
        w: String(bt[0]),
        h: String(bt[1]),
        d: String(bt[2]),
        blocks: String(Ba(jt, bt))
      };
      return (0, RK.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, RK.jsx)("div", {
          className: "Baf2RxSteppers",
          children: bt.map(((tt, jt) => {
            const Kt = dt => {
                const qt = [bt[0], bt[1], bt[2]];
                qt[jt] = tt + dt, Wt(qt)
              },
              pt = tt >= Jt;
            return (0, RK.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, RK.jsx)("button", {
                type: "button",
                "aria-label": Dt(`${bV}rxSmaller`),
                disabled: qt || tt <= Qt,
                onClick: () => {
                  Kt(-1)
                },
                children: "\u2212"
              }), (0, RK.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [tt, (0, RK.jsx)("small", {
                  children: Dt(Vt[jt])
                })]
              }), (0, RK.jsx)("button", {
                type: "button",
                "aria-label": Dt(`${bV}rxBigger`),
                disabled: qt || pt,
                onClick: () => {
                  Kt(1)
                },
                children: pt && dt < Ct ? "\ud83d\udd12" : "+"
              })]
            }, Vt[jt])
          }))
        }), !Kt && (0, RK.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === jt ? Dt(`${bV}rxSizeLine`, {
            ...pt,
            water: String(la(bt))
          }) : Dt(`${bV}batSizeLine`, pt)
        })]
      })
    }

    function CV(tt) {
      let {
        on: jt,
        label: bt,
        disabled: dt,
        locked: qt,
        pending: Kt,
        toggle: Wt
      } = tt;
      return (0, RK.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": jt,
        disabled: dt,
        "aria-disabled": qt || void 0,
        className: Bq()("Baf2RxSwitch", {
          On: jt,
          Locked: qt,
          Pending: Kt
        }),
        onClick: Wt,
        children: [(0, RK.jsx)("span", {
          className: "Baf2RxKnob"
        }), bt]
      })
    }
    const JV = "buildAFactory2Game:",
      VV = .95;

    function pV(tt, jt) {
      return 0 !== (tt.baf2RxFlags & jt)
    }

    function IV(tt) {
      return "cryo" === tt ? At.p : At.r
    }

    function TV(tt) {
      var jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct;
      return tt.baf2RxCryo ? {
        zp: "cryo",
        usePerS: null !== (qt = tt.baf2RxCryoUse) && void 0 !== qt ? qt : 0,
        needPerS: null !== (Kt = tt.baf2RxCryoNeed) && void 0 !== Kt ? Kt : 0,
        inPerS: null !== (Wt = tt.baf2RxCryoIn) && void 0 !== Wt ? Wt : 0,
        stored: null !== (Dt = tt.baf2RxCryoStored) && void 0 !== Dt ? Dt : 0,
        makersShort: null !== (Qt = tt.baf2RxMixersShort) && void 0 !== Qt ? Qt : 0,
        waterBeside: null !== (Ct = tt.baf2RxWaterUse) && void 0 !== Ct ? Ct : 0,
        pct: tt.baf2RxWater
      } : {
        zp: "water",
        usePerS: null !== (jt = tt.baf2RxWaterUse) && void 0 !== jt ? jt : 0,
        needPerS: null !== (bt = tt.baf2RxWaterNeed) && void 0 !== bt ? bt : 0,
        inPerS: tt.baf2RxWaterIn,
        stored: tt.baf2RxWaterStored,
        makersShort: null !== (dt = tt.baf2RxCondensersShort) && void 0 !== dt ? dt : 0,
        waterBeside: 0,
        pct: tt.baf2RxWater
      }
    }

    function nV(tt) {
      const jt = "running" === tt.baf2RxState || "idle" === tt.baf2RxState;
      return tt.baf2RxFormed && tt.baf2RxTarget !== tt.baf2RxThrottle && jt ? oV(tt, tt.baf2RxTarget) : null
    }

    function oV(tt, jt) {
      const [bt, dt, qt, , , , Kt, , Wt] = tt.baf2RxStats, Dt = pV(tt, Ij), Qt = TV(tt), Ct = Qt.pct / 100, {
        gen: Jt,
        out: Vt,
        load: pt
      } = function(tt, jt, bt, dt) {
        const qt = bt ? PD : 1,
          Kt = Math.min(tt.fuelHeat * qt * Math.max(0, Math.min(1, jt)), tt.size * qt);
        return {
          gen: Kt,
          out: Kt,
          load: Wa(Kt, tt.cooling, dt)
        }
      }({
        fuelHeat: bt,
        cooling: dt,
        size: qt
      }, jt / 100, Dt, Ct), It = aa(Kt || yD(...tt.baf2RxDims)), Tt = tt.baf2RxHeat, nt = Math.abs(pt - Tt), ot = function(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : At.r;
        const Kt = bt ? PD : 1,
          Wt = Math.min(tt.fuelHeat * Kt * jt / 100, tt.size * Kt),
          Dt = Wt,
          Qt = tt.fuelHeat * Kt,
          Ct = tt.cooling * Ka(dt.pct / 100),
          Jt = Qt > 0 && Ct < tt.size * Kt ? Math.floor(100 * Ct / Qt) : 100,
          Vt = Wt * qt - dt.inPerS;
        return {
          out: Dt,
          hotAbove: Jt >= 100 ? null : Math.max(0, Jt),
          waterSecs: dt.pct >= 100 && Vt > 1e-6 ? Math.max(0, dt.stored) / Vt : null
        }
      }({
        fuelHeat: bt,
        cooling: dt,
        size: qt
      }, jt, Dt, {
        pct: Qt.pct,
        inPerS: Qt.inPerS,
        stored: Qt.stored
      }, IV(Qt.zp));
      return {
        pct: jt,
        out: Vt,
        coolPerS: Jt * IV(Qt.zp),
        pelletsPerMin: Wt > 0 ? Vt / Wt * 60 : 0,
        settle: pt,
        settleS: nt > 2 ? It * Math.log(nt / 2) : 0,
        overheatS: pt > 100 && Tt < 100 ? It * Math.log((pt - Tt) / (pt - 100)) : null,
        hotAbove: ot.hotAbove,
        coolantSecs: ot.waterSecs
      }
    }

    function rV(tt) {
      return tt.baf2RxThrottle <= 0 && "running" !== tt.baf2RxState ? 0 : oV(tt, tt.baf2RxTarget).pelletsPerMin / 60
    }

    function iV(tt, jt) {
      if (tt <= 0 || jt <= 0) return 0;
      const bt = tt / jt;
      return bt < .25 ? 1 : bt < .5 ? 2 : bt < .8 ? 3 : 4
    }

    function RV(tt, jt) {
      const bt = {};
      for (const [dt, qt] of Object.entries(jt.params)) bt[dt] = "time" === dt ? rK(tt, qt) : "amount" === dt ? Ya(qt) : String(Math.round(qt));
      return tt(jt.key, bt)
    }

    function zV(tt, jt) {
      return {
        key: `${JV}${tt}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: jt
      }
    }

    function lV(tt) {
      var jt;
      const bt = pV(tt, Ij),
        dt = "running" === tt.baf2RxState,
        qt = Va(tt),
        Kt = tt.baf2RxHeat;
      var Wt;
      if (dt && Kt > hD) return {
        key: null !== (Wt = qt.fix) && void 0 !== Wt ? Wt : `${JV}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Dt = dt ? oV(tt, tt.baf2RxTarget).coolantSecs : null,
        Qt = "cryo" === TV(tt).zp;
      if (null !== Dt && Dt >= 1 && Dt <= 30) return zV(Qt ? "rxWarnCryo" : "rxWarnWater", "bad");
      const Ct = ED(yD(...tt.baf2RxDims)).waste,
        Jt = dt ? ra(tt, Ct, rV(tt)).fullInS : null;
      if (null !== Jt && Jt <= 120 && tt.baf2RxWaste >= .5 * Ct) return zV("rxWarnWaste", "warn");
      if (null !== Dt && Dt >= 1) return zV(Qt ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Dt
      });
      const Vt = "noWater" === tt.baf2RxState && Kt > hD;
      if (tt.baf2RxDamage >= 1 && !Vt) return zV("rxDamagedHeals", "warn", {
        pct: tt.baf2RxDamage
      });
      if (tt.baf2RxCryoCut) return zV("rxFix_cryoCut", "warn");
      const pt = TV(tt);
      if ("noWater" === tt.baf2RxState && "cryo" === pt.zp) return zV("noWater" === tt.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const It = qt.fix === `${JV}rxFix_scramCool` || "idle" === tt.baf2RxState && tt.baf2RxTarget <= 0;
      if (It && tt.baf2RxFuel <= 0) return zV("rxFix_noFuel", "warn");
      if (It && tt.baf2RxWaterIn <= 0 && (null !== (jt = tt.baf2RxCryoIn) && void 0 !== jt ? jt : 0) <= 0) return zV("rxFix_noWater", "warn");
      const Tt = qt.fix === `${JV}rxFix_scramCool` ? Ia(tt) : null;
      if (null !== Tt) return {
        key: Tt.key,
        params: {
          amount: Tt.amount
        },
        tone: "info"
      };
      if ("running" !== tt.baf2RxState && "idle" !== tt.baf2RxState && null !== qt.fix) return {
        key: qt.fix,
        params: {},
        tone: "scram" === tt.baf2RxState ? "info" : Vt ? "bad" : "warn"
      };
      var nt;
      if ("idle" === tt.baf2RxState && tt.baf2RxTarget <= 0) return {
        key: null !== (nt = qt.fix) && void 0 !== nt ? nt : `${JV}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const ot = tt.baf2RxCryoStarved;
      if ("cryo" === pt.zp && ot && pt.needPerS > 0 && pt.usePerS < VV * pt.needPerS) return zV("noWater" === ot ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const rt = "cryo" === pt.zp,
        it = pt.needPerS > 0 && pt.usePerS < VV * pt.needPerS;
      if (rt ? it || pt.makersShort > 0 && pt.pct < 100 : pt.pct < 100) {
        const jt = rt && it ? Math.floor(100 * pt.usePerS / pt.needPerS) : Math.min(100, pt.pct);
        if (pt.makersShort > 0) {
          return zV(`${rt?"rxCryoShortLine":"rxWaterShortLine"}${1===pt.makersShort?"One":""}${!rt&&tt.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: jt,
            count: pt.makersShort
          })
        }
        return zV(rt ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: jt
        })
      }
      const Rt = function(tt) {
        const [jt, bt, dt] = tt.baf2RxStats, qt = TV(tt), Kt = Da({
          fuelHeat: jt,
          cooling: bt,
          size: dt
        }, "cryo" === qt.zp ? At.g : 1, !0);
        return Math.max(0, Kt * IV(qt.zp) - qt.inPerS)
      }(tt);
      if (bt && Rt > 0) return zV("cryo" === pt.zp ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(Rt)
      });
      if (Kt >= da) return zV("rxHotLine", "warn");
      const zt = oV(tt, tt.baf2RxTarget);
      var lt;
      if (null !== zt.overheatS) return zV("rxWillOverheat", "bad", {
        pct: tt.baf2RxTarget,
        time: zt.overheatS,
        safe: null !== (lt = zt.hotAbove) && void 0 !== lt ? lt : 100
      });
      if (Math.abs(zt.settle - Kt) >= 3) return zV("rxSettling", "info", {
        pct: tt.baf2RxTarget,
        heat: Math.round(zt.settle),
        time: zt.settleS
      });
      const Bt = Ia(tt);
      if (null !== Bt) return {
        key: Bt.key,
        params: {
          amount: Bt.amount
        },
        tone: "info"
      };
      const Yt = function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== jt && ("running" !== jt || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === tt.rods ? `${Qa}rxLimitNoRods` : `${Qa}rxLimit_${ba(tt)}`
      }({
        rods: tt.baf2RxStats[3],
        ...pa(tt)
      }, tt.baf2RxState, tt.baf2RxOut >= VV * tt.baf2RxMaxNow, !1);
      if (Yt === `${JV}rxLimit_size`) {
        const [jt, , bt, dt] = tt.baf2RxStats, qt = dt > 0 && jt > 0 ? Math.ceil(bt / (jt / dt) - 1e-9) : dt, Kt = tt.baf2RxDims.every((tt => tt >= Zb("reactor").max));
        if (qt < dt) return zV(Kt ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: qt,
          have: dt
        });
        if (Kt) return zV("rxLimit_sizeMax", "info")
      }
      return null !== Yt ? {
        key: Yt,
        params: {},
        tone: "info"
      } : zV("rxSteady", "ok", {
        pct: tt.baf2RxTarget
      })
    }

    function BV(tt) {
      var jt;
      if (tt.melted) return zV("rxMeltedBody", "bad");
      if (-1 === tt.bad) return zV("rxFix_noRoom", "warn");
      if (tt.bad > 0) return zV(1 === tt.bad ? "rxBadOne" : "rxBad", "warn", {
        count: tt.bad
      });
      if (tt.left > 0) {
        const jt = 1 === tt.left ? "One" : "";
        return zV(tt.canFill ? `rxPlanLeft${jt}` : `rxPlanLeftNoFill${jt}`, "info", {
          count: tt.left
        })
      }
      if (0 === tt.rods) return zV("rxLimitNoRods", "warn");
      const bt = null !== (jt = tt.idle) && void 0 !== jt ? jt : 0;
      return bt > 0 ? zV(1 === bt ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: bt
      }) : zV("rxPlanReady", "ok")
    }

    function YV(tt) {
      return Math.floor(Math.max(0, tt[1] - 1) / 2)
    }

    function NV(tt) {
      if (tt >= fD && tt < wD) {
        const jt = tt - fD;
        return {
          key: 0 === jt ? `${JV}rxWhy_rodAlone` : 1 === jt ? `${JV}rxWhy_rodOne` : `${JV}rxWhy_rod`,
          params: {
            count: String(jt),
            heat: String(HD * (1 + cD * jt))
          }
        }
      }
      return tt === wD ? {
        key: `${JV}rxWhy_channel`,
        params: {
          amount: String(mD)
        }
      } : tt === AD ? {
        key: `${JV}rxWhy_deadChannel`,
        params: {}
      } : tt === ta ? {
        key: `${JV}rxWhy_graphite`,
        params: {}
      } : {
        key: `${JV}rxWhy_core`,
        params: {}
      }
    }
    const vV = "buildAFactory2Game:";

    function OV(tt, jt) {
      return 0 !== (tt.baf2RxFlags & jt)
    }

    function SV(tt) {
      let {
        status: jt,
        pending: bt,
        store: dt,
        explain: qt
      } = tt;
      const {
        t: Kt
      } = (0, Oq.J)(), Wt = OV(jt, pj), Dt = jt.baf2RxTarget, Qt = jt.baf2RxThrottle, Ct = function(tt) {
        return {
          press: () => {
            tt.throttlePress()
          },
          drag: jt => {
            tt.throttleDrag(jt)
          },
          release: () => {
            tt.throttleRelease()
          }
        }
      }(dt), Jt = null === (Vt = oV(jt, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, Vt - 10),
        red: Vt
      };
      var Vt;
      return (0, RK.jsxs)("div", {
        className: Bq()("Baf2RxThrottle", {
          Off: Wt
        }),
        onClick: () => {
          Wt && qt(`${vV}rxWhy_startFirst`)
        },
        children: [(0, RK.jsx)("span", {
          className: "HideNarrow",
          children: Kt(`${vV}rxThrottle`)
        }), (0, RK.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, RK.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Dt,
            disabled: Wt,
            style: Wt ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Kt(`${vV}rxThrottle`),
            onPointerDown: () => {
              Ct.press();
              const tt = () => {
                window.removeEventListener("pointerup", tt), window.removeEventListener("pointercancel", tt), Ct.release()
              };
              window.addEventListener("pointerup", tt), window.addEventListener("pointercancel", tt)
            },
            onKeyUp: Ct.release,
            onChange: tt => {
              Ct.drag(Number(tt.target.value))
            }
          }), (0, RK.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Jt.amber}%, #ffb020 ${Jt.amber}% ${Jt.red}%, #ff3b30 ${Jt.red}%)`
            },
            "aria-hidden": "true"
          }), (0, RK.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${Qt}% + ${8*(1-Qt/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, RK.jsxs)("b", {
          children: [`${Dt}%`, (0, RK.jsx)("i", {
            className: Bq()("Baf2RxPendingDot", {
              On: bt
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function MV(tt) {
      let {
        status: jt
      } = tt;
      const {
        t: bt
      } = (0, Oq.J)(), dt = oV(jt, jt.baf2RxTarget), qt = TV(jt).zp, Kt = bt("cryo" === qt ? `${vV}rxRateCryo` : `${vV}rxRateWater`, {
        rate: aV(dt.coolPerS)
      }), Wt = bt(`${vV}rxChain`, {
        pct: String(jt.baf2RxTarget),
        out: Ya(dt.out),
        heat: String(Math.round(dt.settle)),
        coolant: Kt
      }), Dt = null !== dt.coolantSecs ? dt.coolantSecs >= 1 ? bt("cryo" === qt ? `${vV}rxThrottleCryoOut` : `${vV}rxThrottleWaterOut`, {
        time: rK(bt, dt.coolantSecs)
      }) : bt("cryo" === qt ? `${vV}rxThrottleCryoDry` : `${vV}rxThrottleWaterDry`) : null;
      return (0, RK.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Wt, null !== Dt ? (0, RK.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Dt]
        }) : (0, RK.jsxs)("span", {
          children: [" \xb7 ", bt(`${vV}rxChainPellets`, {
            amount: Na(dt.pelletsPerMin)
          })]
        })]
      })
    }

    function HV(tt) {
      let {
        view: jt,
        store: bt,
        explain: qt,
        explainOnce: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Oq.J)(), {
        status: Dt
      } = jt, [Qt, Ct] = (0, dt.useState)(!1), Jt = OV(Dt, pj), pt = OV(Dt, Ij), It = !OV(Dt, oj), Tt = Dt.baf2RxHeat > 100;
      return (0, RK.jsxs)(RK.Fragment, {
        children: [(0, RK.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, RK.jsx)(SV, {
            status: Dt,
            pending: jt.throttlePending,
            store: bt,
            explain: qt
          }), (0, RK.jsx)(CV, {
            on: pt,
            label: pt ? Wt(`${vV}rxOdLeft`, {
              time: rK(Wt, Dt.baf2RxOdLeft)
            }) : Wt(`${vV}rxOverdrive`),
            locked: It,
            pending: 0 !== (jt.pendingFlags & Ij),
            toggle: () => {
              It ? qt(`${vV}rxOverdriveTier`, {
                amount: String(Vt(13))
              }) : pt ? bt.setFlag(Ij, !1) : jt.odConfirmed ? bt.setFlag(Ij, !0) : Ct(!0)
            }
          }), Jt || jt.startGuard ? (0, RK.jsx)(oW.u, {
            disabled: jt.busy.has("start") || jt.startGuard,
            onClick: () => {
              bt.tap("start", (() => {
                bt.setFlag(pj, !1)
              }))
            },
            children: Wt(jt.startGuard ? `${vV}rxStarting` : `${vV}rxStart`)
          }) : (0, RK.jsx)("span", {
            className: Bq()("Baf2RxScram", {
              Pulse: Tt
            }),
            children: (0, RK.jsx)(oW.H, {
              onClick: () => {
                bt.shutDown()
              },
              children: Wt(`${vV}rxScram`)
            })
          })]
        }), (0, RK.jsx)(MV, {
          status: Dt
        }), Qt && (0, RK.jsx)(qV, {
          id: "baf2RxOdTitle",
          title: `${vV}rxOdConfirmTitle`,
          body: `${vV}rxOdConfirmBody`,
          yes: `${vV}rxOdConfirm`,
          cancel: () => {
            Ct(!1)
          },
          confirm: () => {
            Ct(!1), bt.tap("odConfirm", (() => {
              bt.confirmOverdrive(), bt.setFlag(Ij, !0)
            })), Kt(`${vV}rxWhy_overdrive`)
          }
        })]
      })
    }

    function cV(tt) {
      let {
        view: jt,
        store: bt,
        keepSize: dt
      } = tt;
      const {
        t: qt
      } = (0, Oq.J)(), {
        status: Kt
      } = jt;
      return (0, RK.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, RK.jsx)(QV, {
          kind: "reactor",
          dims: jt.dims,
          cap: Kt.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: tt => {
            bt.resize(tt)
          }
        }), dt ? (0, RK.jsx)(oW.j, {
          onClick: dt,
          children: qt(`${vV}rxKeepSize`)
        }) : (0, RK.jsxs)(RK.Fragment, {
          children: [(0, RK.jsx)(CV, {
            on: jt.guide,
            label: qt(`${vV}rxGuide`),
            toggle: () => {
              bt.toggleGuide()
            }
          }), OV(Kt, ij) && (0, RK.jsx)(CV, {
            on: jt.starter,
            label: qt(`${vV}rxStarter`),
            toggle: () => {
              bt.toggleStarter()
            }
          }), (0, RK.jsx)(tV, {
            status: Kt,
            store: bt,
            busy: jt.busy.has("fill")
          })]
        })]
      })
    }

    function sV(tt) {
      let {
        need: jt,
        kind: bt = "reactor",
        explain: dt
      } = tt;
      const {
        t: qt
      } = (0, Oq.J)(), Kt = jt.length <= 3, Wt = jt.reduce(((tt, jt) => {
        let [, bt] = jt;
        return tt + bt
      }), 0);
      return (0, RK.jsxs)("div", {
        className: Bq()("Baf2RxParts", {
          Compact: !Kt
        }),
        onClick: () => {
          dt("battery" === bt ? `${vV}batWhy_store` : `${vV}rxShellHint`)
        },
        children: [Wt > 0 && (0, RK.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Wt ? qt(`${vV}rxBlocksOne`) : qt(`${vV}rxBlocks`, {
            blocks: String(Wt)
          })
        }), 0 === jt.length ? (0, RK.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: qt("battery" === bt ? `${vV}batPartsDone` : `${vV}rxShellDone`)
        }) : na(jt).map((tt => {
          let [jt, bt, dt] = tt;
          const Wt = function(tt) {
            const jt = za[tt];
            if (void 0 === jt) return null;
            const [bt, dt, qt] = ia[jt].colour.map((tt => Math.round(255 * tt)));
            return `rgb(${bt}, ${dt}, ${qt})`
          }(jt);
          return (0, RK.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, jK.d)(qt, jt),
            children: [(0, RK.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Wt ? {
                visibility: "hidden"
              } : {
                background: Wt
              },
              title: qt(`${vV}rxShopGhost`)
            }), (0, RK.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, RK.jsx)(Mq.d, {
                itemName: jt,
                amount: 0
              })
            }), (0, RK.jsx)("span", {
              className: "Baf2RxChipName",
              children: Kt ? `${bt} ${Dt=(0,jK.d)(qt,jt),Dt.replace(/^(Reactor|Battery) (?=\S)/,"")}` : bt
            }), dt >= bt ? (0, RK.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, RK.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Kt ? qt(`${vV}rxShopShort`, {
                count: String(bt - dt)
              }) : "\u2212" + (bt - dt)
            })]
          }, jt);
          var Dt
        }))]
      })
    }
    const mV = "buildAFactory2Game:";

    function eV(tt) {
      var jt, bt, qt, Kt, Wt, Dt, Qt;
      let {
        store: Ct,
        close: Jt
      } = tt;
      const {
        t: Vt
      } = (0, Oq.J)(), pt = UW(), It = KV(Ct), {
        explained: Tt,
        explain: nt
      } = yJ("baf2RxExplained"), ot = (0, dt.useCallback)(((tt, jt) => {
        nt(Vt(tt, jt))
      }), [nt, Vt]), rt = null === It || void 0 === It ? void 0 : It.status, it = !0 === (null === rt || void 0 === rt ? void 0 : rt.baf2BatReadOnly), Rt = tt => {
        rt && pt.send(Vj(rt.baf2BatAt, tt))
      }, [zt, lt, Bt] = null !== (jt = null === It || void 0 === It ? void 0 : It.dims) && void 0 !== jt ? jt : [0, 0, 0], Yt = Ya(null !== (bt = null === It || void 0 === It ? void 0 : It.EJ) && void 0 !== bt ? bt : 0), Nt = !0 === (null === rt || void 0 === rt ? void 0 : rt.baf2BatFormed), vt = null !== (qt = null === rt || void 0 === rt ? void 0 : rt.baf2BatStored) && void 0 !== qt ? qt : 0, Ot = Math.max(1, null !== (Kt = null === rt || void 0 === rt ? void 0 : rt.baf2BatIslandCap) && void 0 !== Kt ? Kt : 1), St = Math.min(100, 100 * vt / Ot), Mt = null === rt || void 0 === rt ? void 0 : rt.baf2BatNetPerS, Ht = function(tt, jt, bt) {
        return bt > 0 && jt >= bt ? "full" : void 0 !== tt && tt >= .05 ? "charging" : void 0 !== tt && tt <= -.05 && jt > 0 ? "draining" : "steady"
      }(Mt, vt, null !== (Wt = null === rt || void 0 === rt ? void 0 : rt.baf2BatIslandCap) && void 0 !== Wt ? Wt : 0), ct = null !== (Dt = null === rt || void 0 === rt ? void 0 : rt.baf2BatMadePerS) && void 0 !== Dt ? Dt : 0, st = null !== (Qt = null === rt || void 0 === rt ? void 0 : rt.baf2BatUsedPerS) && void 0 !== Qt ? Qt : 0;
      let mt, et = {},
        Ut = "info";
      if (rt)
        if (Nt) "charging" === Ht ? (mt = `${mV}batLine_charging`, et = {
          time: rK(Vt, (Ot - vt) / Math.max(.05, null !== Mt && void 0 !== Mt ? Mt : 0))
        }, Ut = "ok") : "draining" === Ht ? (mt = `${mV}batLine_draining`, et = {
          time: rK(Vt, vt / Math.max(.05, -(null !== Mt && void 0 !== Mt ? Mt : 0)))
        }, Ut = "warn") : mt = "full" === Ht ? `${mV}batLine_full` : vt <= 0 && st > 0 ? `${mV}batLine_empty` : `${mV}batLine_steady`;
        else {
          var Gt;
          const tt = BV({
            left: rt.baf2BatNeed.reduce(((tt, jt) => {
              let [, bt] = jt;
              return tt + bt
            }), 0),
            bad: rt.baf2BatBad,
            rods: 1,
            canFill: !0 === rt.baf2BatCanFill,
            melted: !1
          });
          mt = tt.key, et = {
            count: String(null !== (Gt = tt.params.count) && void 0 !== Gt ? Gt : 0)
          }, Ut = tt.tone
        }
      else mt = `${mV}batLine_steady`;
      const xt = Math.max(ct, st, 1);
      return (0, RK.jsx)(nW.b, {
        close: Jt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, RK.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, RK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RK.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, RK.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, RK.jsx)(Mq.d, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, RK.jsxs)("div", {
                children: [(0, RK.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: Vt(`${mV}batTitle`)
                }), rt && (0, RK.jsxs)("p", {
                  className: Bq()("Baf2RxSubtitle", {
                    good: Nt && "charging" === Ht,
                    warn: Nt && "draining" === Ht
                  }),
                  children: [zt, "\xd7", lt, "\xd7", Bt, " \xb7 ", Vt(Nt ? `${mV}batState_${Ht}` : `${mV}rxSubPlanShort`)]
                })]
              })]
            }), (0, RK.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [rt && !it && (0, RK.jsx)(WV, {
                kind: "battery",
                cap: Nt ? Yt : void 0,
                busy: null === It || void 0 === It ? void 0 : It.busy.has("apart"),
                apart: () => {
                  Ct.tap("apart", (() => {
                    Rt("apart")
                  }))
                }
              }), (0, RK.jsx)(oW.n, {
                onClick: Jt
              })]
            })]
          }), It && rt && (0, RK.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, RK.jsxs)("div", {
              className: Bq()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Nt
              }),
              children: [(0, RK.jsx)(XJ, {
                kind: "Power",
                label: Vt(`${mV}batMade`),
                number: Nt ? `\u26a1 ${Ya(ct)}/s` : "\u2014",
                note: Vt(`${mV}batMadeNote`),
                share: Nt ? ct / xt : void 0,
                onExplain: () => {
                  ot(`${mV}batWhy_made`)
                }
              }), (0, RK.jsx)(EJ, {
                kind: "Power",
                step: Nt ? iV(ct, xt) : 0,
                planned: !Nt
              }), (0, RK.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  ot(`${mV}batWhy_store`)
                },
                children: [(0, RK.jsx)(FJ, {
                  max: 100,
                  bands: [{
                    upTo: Nt ? St : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, RK.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, RK.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Nt ? Vt(`${mV}batStoredOf`, {
                      amount: Ya(vt),
                      cap: Ya(rt.baf2BatIslandCap)
                    }) : Vt(`${mV}batWillHold`, {
                      cap: Yt
                    })
                  }), (0, RK.jsx)("span", {
                    children: Vt(`${mV}batAdds`, {
                      cap: Yt
                    })
                  }), Nt && (0, RK.jsx)("small", {
                    children: Vt(`${mV}batBreakNote`, {
                      cap: Yt
                    })
                  })]
                })]
              }), (0, RK.jsx)(EJ, {
                kind: "Power",
                step: Nt ? iV(st, xt) : 0,
                planned: !Nt
              }), (0, RK.jsx)(XJ, {
                kind: "Power",
                label: Vt(`${mV}batUsed`),
                number: Nt ? `\u26a1 ${Ya(st)}/s` : "\u2014",
                note: Vt(`${mV}batUsedNote`),
                share: Nt ? st / xt : void 0,
                onExplain: () => {
                  ot(`${mV}batWhy_used`)
                }
              })]
            }), (0, RK.jsx)(LJ, {
              text: Vt(mt, et),
              tone: Ut,
              explained: Tt
            }), it ? (0, RK.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: Vt(`${mV}rxNotYours`)
            }) : !Nt && (0, RK.jsxs)(RK.Fragment, {
              children: [(0, RK.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, RK.jsx)(QV, {
                  kind: "battery",
                  dims: It.dims,
                  cap: rt.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: tt => {
                    Ct.resize(tt)
                  }
                }), (0, RK.jsx)(CV, {
                  on: It.guide,
                  label: Vt(`${mV}rxGuide`),
                  toggle: () => {
                    Ct.toggleGuide()
                  }
                }), rt.baf2BatCanFill && (0, RK.jsx)(oW.q, {
                  disabled: !oa("battery", rt.baf2BatNeed) || It.busy.has("fill"),
                  onClick: () => {
                    Ct.tap("fill", (() => {
                      Rt("fill")
                    }))
                  },
                  children: Vt(`${mV}rxFill`)
                })]
              }), (0, RK.jsx)(sV, {
                need: rt.baf2BatNeed,
                kind: "battery",
                explain: ot
              })]
            })]
          })]
        })
      })
    }
    const UV = "buildAFactory2Game:",
      GV = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function xV(tt, jt) {
      return tt === kD ? null : jt ? "#4a4440" : tt < wD ? GV[tt - fD] : tt === wD ? "#3fd0f0" : tt === AD ? "#2c3e4c" : "#55585e"
    }

    function hV(tt) {
      let {
        inner: jt,
        looks: bt,
        layer: dt,
        setLayer: qt,
        glow: Kt,
        melted: Wt,
        explain: Dt
      } = tt;
      const {
        t: Qt
      } = (0, Oq.J)(), [Ct, Jt, Vt] = jt, pt = Math.max(0, Math.min(Jt - 1, dt)), It = [];
      for (let nt = 0; nt < Vt; nt++)
        for (let tt = 0; tt < Ct; tt++) {
          var Tt;
          const jt = null !== (Tt = bt[(pt * Vt + nt) * Ct + tt]) && void 0 !== Tt ? Tt : kD,
            dt = xV(jt, Wt),
            qt = jt >= fD && jt < wD;
          It.push(null === dt ? (0, RK.jsx)("circle", {
            cx: tt + .5,
            cy: nt + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${tt},${nt}`) : (0, RK.jsx)("rect", {
            x: tt + .06,
            y: nt + .06,
            width: .88,
            height: .88,
            fill: dt,
            opacity: qt && !Wt ? .5 + .5 * Kt : 1,
            onClick: tt => {
              tt.stopPropagation();
              const bt = NV(jt);
              Dt(bt.key, bt.params)
            }
          }, `${tt},${nt}`))
        }
      return (0, RK.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, RK.jsx)("svg", {
          className: Bq()("Baf2RxMapGrid", {
            Melted: Wt
          }),
          viewBox: `0 0 ${Math.max(1,Ct)} ${Math.max(1,Vt)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": Qt(`${UV}rxWhy_core`),
          onClick: () => {
            Dt(`${UV}rxWhy_core`, {})
          },
          children: It
        }), Jt > 1 && (0, RK.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, RK.jsx)("button", {
            type: "button",
            "aria-label": Qt(`${UV}rxLayerDown`),
            disabled: pt <= 0,
            onClick: () => {
              qt(pt - 1)
            },
            children: "\u25bc"
          }), (0, RK.jsxs)("span", {
            children: [(0, RK.jsx)("span", {
              className: "HideNarrow",
              children: Qt(`${UV}rxLayer`, {
                n: String(pt + 1),
                of: String(Jt)
              })
            }), (0, RK.jsx)("span", {
              className: "ShowNarrow",
              children: Qt(`${UV}rxLayerShort`, {
                n: String(pt + 1),
                of: String(Jt)
              })
            })]
          }), (0, RK.jsx)("button", {
            type: "button",
            "aria-label": Qt(`${UV}rxLayerUp`),
            disabled: pt >= Jt - 1,
            onClick: () => {
              qt(pt + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const ZV = "buildAFactory2Game:",
      PV = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: ZD,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: Ja,
        kind: "red"
      }],
      uV = [50, ZD, 100];

    function gV(tt) {
      let {
        stats: jt,
        t: bt,
        explain: dt
      } = tt;
      const qt = ba(jt),
        Kt = Math.max(1, jt.fuelHeat, jt.cooling, jt.size),
        Wt = [
          ["fuel", `${ZV}rxBarRods`, jt.fuelHeat],
          ["cooling", `${ZV}rxBarCooling`, jt.cooling],
          ["size", `${ZV}rxBarSize`, jt.size]
        ];
      return (0, RK.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          dt(`${ZV}rxWhy_bars`)
        },
        children: [(0, RK.jsx)("span", {
          className: "Baf2RxMostLine",
          children: bt(`${ZV}rxMost`, {
            amount: Ya(Math.min(jt.fuelHeat, jt.cooling, jt.size))
          })
        }), (0, RK.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Wt.map((tt => {
            let [jt, dt, Wt] = tt;
            return (0, RK.jsxs)("span", {
              className: Bq()("Baf2RxMostBar", jt, {
                Low: jt === qt
              }),
              children: [(0, RK.jsx)("small", {
                children: bt(dt)
              }), (0, RK.jsx)("i", {
                children: (0, RK.jsx)("b", {
                  style: {
                    width: 100 * Wt / Kt + "%"
                  }
                })
              })]
            }, jt)
          }))
        })]
      })
    }

    function XV(tt) {
      var jt;
      let {
        view: bt,
        heat: qt,
        settle: Kt,
        settleLine: Wt,
        settleBad: Dt,
        explain: Qt
      } = tt;
      const {
        t: Ct
      } = (0, Oq.J)(), {
        status: Jt
      } = bt, Vt = Jt.baf2RxAt.join(","), [pt, It] = (0, dt.useState)((() => YV(bt.inner)));
      (0, dt.useEffect)((() => {
        It(YV(bt.inner))
      }), [Vt, bt.inner[1]]);
      const Tt = null !== (jt = bt.plan) && void 0 !== jt ? jt : pa(Jt),
        nt = bt.plan ? bt.plan.powerPerUnit : Jt.baf2RxStats[8],
        ot = null === qt ? null : "alarm" === (rt = Ca(Jt)) ? "red" : "hot" === rt ? "hot" : "warm" === rt ? "warm" : "cold";
      var rt;
      const it = !Jt.baf2RxFormed && function(tt, jt) {
          return 0 !== (tt.baf2RxFlags & jt)
        }(Jt, Tj),
        Rt = Jt.baf2RxDamage,
        zt = Jt.baf2RxDamageTrend;
      return (0, RK.jsxs)("div", {
        className: Bq()("Baf2RxCore", null !== ot && void 0 !== ot ? ot : "plan"),
        children: [(0, RK.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, RK.jsx)(hV, {
            inner: bt.inner,
            looks: bt.looks,
            layer: pt,
            setLayer: It,
            glow: Jt.baf2RxFormed ? Jt.baf2RxThrottle / 100 : 1,
            melted: it,
            explain: Qt
          }), (0, RK.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              Qt(`${ZV}rxWhy_heat`)
            },
            children: [null !== qt ? (0, RK.jsxs)(RK.Fragment, {
              children: [(0, RK.jsx)("b", {
                children: Ct(`${ZV}rxHeatPct`, {
                  pct: String(qt)
                })
              }), (0, RK.jsx)("span", {
                className: Bq()("Baf2RxBand", ot),
                children: Ct(`${ZV}rxBand_${ot}`)
              })]
            }) : (0, RK.jsx)("b", {
              children: Ct(`${ZV}rxHeat`)
            }), null !== Wt && (0, RK.jsx)("span", {
              className: Bq()("Baf2RxSettle", {
                Bad: Dt
              }),
              children: Wt
            }), Rt >= 1 && (0, RK.jsxs)("span", {
              className: Bq()("Baf2RxDamage", zt),
              children: [Ct(`${ZV}rxDamageLine`, {
                pct: String(Rt)
              }), " \xb7 ", Ct(`${ZV}rxDamage_${zt}`), (0, RK.jsx)("i", {
                children: (0, RK.jsx)("b", {
                  style: {
                    width: `${Math.min(100,Rt)}%`
                  }
                })
              })]
            })]
          }), (0, RK.jsx)(FJ, {
            max: Ja,
            bands: PV,
            ticks: uV,
            now: qt,
            settle: Kt,
            settleTone: Dt ? "bad" : null,
            onExplain: () => {
              Qt(`${ZV}rxWhy_heat`)
            }
          })]
        }), (0, RK.jsx)(gV, {
          stats: Tt,
          t: Ct,
          explain: Qt
        }), nt > 0 && (0, RK.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            Qt(`${ZV}rxWhy_perPellet`)
          },
          children: Ct(`${ZV}rxPerPellet`, {
            amount: Ya(nt)
          })
        })]
      })
    }

    function EV(tt, jt) {
      var bt;
      if (!tt.baf2RxStore) return {
        note: jt(`${ZV}rxUpTo`, {
          amount: Ya(tt.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [dt, qt] = tt.baf2RxStore, Kt = qt > 0 ? dt / qt : 0, Wt = String(Math.floor(100 * Kt)), Dt = null !== (bt = tt.baf2RxStoreNetPerS) && void 0 !== bt ? bt : 0, Qt = function(tt) {
        var jt, bt;
        const [dt, qt] = null !== (jt = tt.baf2RxStore) && void 0 !== jt ? jt : [0, 0], Kt = null !== (bt = tt.baf2RxStoreNetPerS) && void 0 !== bt ? bt : 0;
        return qt > 0 && dt >= qt - 1 ? "running" === tt.baf2RxState ? `${JV}rxStoreFull` : `${JV}rxStoreFullOnly` : Kt > .05 ? `${JV}rxStoreLine` : Kt < -.05 ? "running" === tt.baf2RxState ? `${JV}rxStoreUsesMore` : `${JV}rxStoreDraining` : `${JV}rxStorePct`
      }(tt);
      return {
        note: jt(Qt, Qt === `${ZV}rxStoreLine` ? {
          pct: Wt,
          time: rK(jt, (qt - dt) / Dt)
        } : {
          pct: Wt
        }),
        share: Kt
      }
    }

    function FV(tt) {
      let {
        view: jt,
        explain: bt,
        preview: dt
      } = tt;
      const {
        t: qt
      } = (0, Oq.J)(), {
        status: Kt
      } = jt, Wt = ED(yD(...jt.dims)), Dt = rV(Kt), Qt = Math.min(Math.round(Kt.baf2RxFuel), Wt.fuel), Ct = "running" === Kt.baf2RxState, Jt = Ct ? iV(Kt.baf2RxOut, Kt.baf2RxMaxNow) : 0, Vt = function(tt, jt, bt) {
        const dt = TV(tt),
          qt = "cryo" === dt.zp,
          Kt = bt ? bt.coolantSecs : dt.pct >= 100 && tt.baf2RxOut >= 1 ? oV(tt, tt.baf2RxThrottle).coolantSecs : null;
        let Wt, Dt = !1;
        if (dt.pct < 100) {
          const bt = 1 === dt.makersShort,
            Kt = !qt && tt.baf2RxCryoOpen ? "OrCryo" : "";
          Wt = dt.makersShort > 0 ? jt(qt ? `${ZV}rxCryoAddMixer${bt?"":"s"}` : `${ZV}rxWaterAddCondenser${bt?"":"s"}${Kt}`, {
            count: String(dt.makersShort)
          }) : jt(`${ZV}rxWaterNeeds`, {
            rate: aV(dt.needPerS)
          })
        } else if (null !== Kt) Wt = jt(`${ZV}rxWaterRunsOut`, {
          time: rK(jt, Kt)
        });
        else if (dt.waterBeside > 0) Wt = jt(`${ZV}rxCryoPlusWater`, {
          rate: aV(dt.waterBeside)
        });
        else {
          const tt = function(tt) {
            return tt.inPerS <= 0 ? "rxWaterNoSupply" : tt.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(dt);
          Dt = "rxWaterNoSupply" === tt, Wt = jt(`${ZV}${tt}`, {
            amount: Ya(dt.stored)
          })
        }
        return {
          kind: qt ? "Cryo" : "Water",
          label: jt(qt ? `${ZV}rxCryo` : `${ZV}rxWater`),
          number: `${aV(dt.usePerS)}/s`,
          preview: bt ? `${aV(bt.coolPerS)}/s` : null,
          note: Wt,
          tone: "noWater" === tt.baf2RxState ? "danger" : Dt ? "warn" : (Qt = dt.pct, Ct = Kt, Qt < 100 ? "danger" : null === Ct ? null : Ct < 300 ? "danger" : "warn"),
          share: dt.pct / 100,
          why: qt ? `${ZV}rxWhy_cryo` : `${ZV}rxWhy_water`,
          short: dt.pct < 100
        };
        var Qt, Ct
      }(Kt, qt, dt), pt = ra(Kt, Wt.waste, Dt), It = EV(Kt, qt), Tt = oV(Kt, Kt.baf2RxTarget), nt = Ct && Math.abs(Tt.settle - Kt.baf2RxHeat) >= 3, ot = dt ? dt.pelletsPerMin / 60 : null;
      return (0, RK.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, RK.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, RK.jsx)(XJ, {
            kind: "Fuel",
            label: qt(`${ZV}rxFuel`),
            number: String(Qt),
            preview: null !== ot && ot > 0 && Kt.baf2RxFuel > 0 ? rK(qt, Kt.baf2RxFuel / ot) : null,
            note: Kt.baf2RxFuel <= 0 ? qt(`${ZV}rxFuelEmpty`) : Dt > 0 ? qt(`${ZV}rxFuelLeft`, {
              time: rK(qt, Kt.baf2RxFuel / Dt)
            }) : qt(1 === Qt ? `${ZV}rxFuelPellet` : `${ZV}rxFuelPellets`),
            tone: "noFuel" === Kt.baf2RxState ? "danger" : Kt.baf2RxFuel < 2 ? "warn" : null,
            share: Kt.baf2RxFuel / Wt.fuel,
            onExplain: () => {
              bt(`${ZV}rxWhy_fuel`)
            }
          }), (0, RK.jsx)(XJ, {
            kind: Vt.kind,
            label: Vt.label,
            number: Vt.number,
            preview: Vt.preview,
            note: Vt.note,
            tone: Vt.tone,
            share: Vt.share,
            onExplain: () => {
              bt(Vt.why)
            }
          })]
        }), (0, RK.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, RK.jsx)(EJ, {
            kind: "Fuel",
            step: Jt,
            short: "noFuel" === Kt.baf2RxState
          }), (0, RK.jsx)(EJ, {
            kind: Vt.kind,
            step: Jt,
            short: Vt.short || "noWater" === Kt.baf2RxState
          })]
        }), (0, RK.jsx)(XV, {
          view: jt,
          heat: Kt.baf2RxHeat,
          settle: Math.min(Ja, Tt.settle),
          settleLine: nt ? qt(`${ZV}rxHeatSettles`, {
            pct: String(Math.round(Tt.settle)),
            time: rK(qt, Tt.settleS)
          }) : null,
          settleBad: Tt.settle > 100,
          explain: bt
        }), (0, RK.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, RK.jsx)(EJ, {
            kind: "Power",
            step: Jt
          }), (0, RK.jsx)(EJ, {
            kind: "Waste",
            step: Ct && Kt.baf2RxFuel - Kt.baf2RxPu > 0 ? Jt : 0,
            short: pt.full
          })]
        }), (0, RK.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, RK.jsx)(XJ, {
            kind: "Power",
            label: qt(`${ZV}rxPowerOut`),
            number: `\u26a1 ${Ya(Kt.baf2RxOut)}/s`,
            preview: dt ? Ya(dt.out) : null,
            note: It.note,
            share: It.share,
            onExplain: () => {
              bt(`${ZV}rxWhy_power`)
            }
          }), (0, RK.jsx)(XJ, {
            kind: "Waste",
            label: qt(`${ZV}rxWaste`),
            number: `${Math.floor(Kt.baf2RxWaste)}/${Wt.waste}`,
            note: pt.full ? qt(`${ZV}rxWasteFull`) : null !== pt.fullInS ? qt(`${ZV}rxWasteFullIn`, {
              time: rK(qt, pt.fullInS)
            }) : qt(`${ZV}rxWasteSpent`),
            tone: "wasteFull" === Kt.baf2RxState ? "danger" : pt.full ? "warn" : null,
            share: Kt.baf2RxWaste / Wt.waste,
            onExplain: () => {
              bt(`${ZV}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function yV(tt) {
      let {
        view: jt,
        explain: bt
      } = tt;
      const {
        t: dt
      } = (0, Oq.J)(), qt = jt.plan;
      if (!qt) return null;
      const Kt = qt.fuelHeat <= 0 ? null : qt.cooling > 0 ? Math.min(Ja, 100 * qt.fuelHeat / qt.cooling) : Ja,
        Wt = dt(`${ZV}rxPlanAtFull`);
      return (0, RK.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, RK.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, RK.jsx)(XJ, {
            kind: "Fuel",
            label: dt(`${ZV}rxFuel`),
            number: dt(`${ZV}rxPlanPerMin`, {
              amount: Na(qt.pelletsPerMin)
            }),
            note: dt(`${ZV}rxPlanPellets`),
            onExplain: () => {
              bt(`${ZV}rxWhy_fuel`)
            }
          }), (0, RK.jsx)(XJ, {
            kind: "Water",
            label: dt(`${ZV}rxWater`),
            number: `${aV(qt.waterPerS)}/s`,
            note: jt.status.baf2RxCryoOpen && qt.waterPerS > 0 ? dt(`${ZV}rxPlanOrCryo`, {
              rate: aV(Da(qt, At.g) * At.p)
            }) : Wt,
            onExplain: () => {
              bt(`${ZV}rxWhy_water`)
            }
          })]
        }), (0, RK.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, RK.jsx)(EJ, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, RK.jsx)(EJ, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, RK.jsx)(XV, {
          view: jt,
          heat: null,
          settle: Kt,
          settleLine: null === Kt ? null : dt(`${ZV}rxPlanHeat`, {
            pct: String(Math.round(Kt))
          }),
          settleBad: null !== Kt && Kt > 100,
          explain: bt
        }), (0, RK.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, RK.jsx)(EJ, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, RK.jsx)(EJ, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, RK.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, RK.jsx)(XJ, {
            kind: "Power",
            label: dt(`${ZV}rxPowerOut`),
            number: `\u26a1 ${Ya(qt.max)}/s`,
            note: Wt,
            onExplain: () => {
              bt(`${ZV}rxWhy_power`)
            }
          }), (0, RK.jsx)(XJ, {
            kind: "Waste",
            label: dt(`${ZV}rxWaste`),
            number: dt(`${ZV}rxPlanPerMin`, {
              amount: Na(qt.pelletsPerMin)
            }),
            note: dt(`${ZV}rxWasteSpent`),
            onExplain: () => {
              bt(`${ZV}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const LV = "buildAFactory2Game:",
      kV = {
        key: `${LV}rxWaiting`,
        params: {},
        tone: "info"
      };

    function fV(tt, jt) {
      return 0 !== (tt.baf2RxFlags & jt)
    }

    function wV(tt) {
      var jt, bt;
      let {
        store: qt,
        close: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Oq.J)(), Dt = KV(qt), {
        explained: Qt,
        hinting: Ct,
        explain: Jt,
        explainOnce: Vt
      } = yJ("baf2RxExplained"), pt = (0, dt.useCallback)(((tt, jt) => {
        Jt(Wt(tt, jt))
      }), [Jt, Wt]), It = (0, dt.useCallback)(((tt, jt) => {
        Vt(tt, Wt(tt, jt))
      }), [Vt, Wt]), [Tt, nt] = (0, dt.useState)(!1), [ot, rt] = (0, dt.useState)(!1), it = null === Dt || void 0 === Dt ? void 0 : Dt.status, Rt = null === it || void 0 === it ? void 0 : it.baf2RxAt.join(","), zt = !0 === (null === it || void 0 === it ? void 0 : it.baf2RxFormed);
      (0, dt.useEffect)((() => {
        rt(!1), nt(!1)
      }), [Rt, zt]), (0, dt.useEffect)((() => (qt.opened(), () => {
        qt.closed()
      })), [qt]);
      const lt = void 0 !== it && fV(it, rj),
        Bt = it ? zt ? Ca(it) : null !== Dt && void 0 !== Dt && Dt.plan ? function(tt, jt) {
          if (tt <= 0) return "off";
          if (jt <= 0) return "alarm";
          const bt = 100 * tt / jt;
          return bt < 50 ? "calm" : bt < da ? "warm" : bt <= 100 ? "hot" : "alarm"
        }(Dt.plan.fuelHeat, Dt.plan.cooling) : "off" : "off",
        Yt = it ? Va(it) : null,
        Nt = Dt ? Dt.waiting ? kV : zt ? lV(Dt.status) : function(tt) {
          var jt, bt;
          const {
            status: dt
          } = tt;
          return BV({
            left: dt.baf2RxNeed.reduce(((tt, jt) => {
              let [, bt] = jt;
              return tt + bt
            }), 0),
            bad: dt.baf2RxBad,
            rods: null !== (jt = null === (bt = tt.plan) || void 0 === bt ? void 0 : bt.rods) && void 0 !== jt ? jt : 0,
            canFill: fV(dt, nj),
            melted: fV(dt, Tj),
            idle: tt.looks.reduce(((tt, jt) => tt + (jt === AD ? 1 : 0)), 0)
          })
        }(Dt) : null,
        vt = Ct && null !== Nt && ("ok" === Nt.tone || "info" === Nt.tone),
        Ot = it ? function(tt) {
          const jt = 0 !== (tt.baf2RxFlags & pj),
            bt = tt.baf2RxHeat < uD;
          return 0 !== (tt.baf2RxFlags & Tj) || bt && (jt || !tt.baf2RxFormed) ? null : tt.baf2RxFormed && !jt ? {
            key: `${Qa}rxApartScram`,
            params: {}
          } : {
            key: `${Qa}rxApartCooling`,
            params: {
              pct: String(uD)
            }
          }
        }(it) : null,
        [St, Mt, Ht] = null !== (jt = null === Dt || void 0 === Dt ? void 0 : Dt.dims) && void 0 !== jt ? jt : [0, 0, 0],
        ct = `${St}\xd7${Mt}\xd7${Ht}`;
      return (0, RK.jsx)(nW.b, {
        close: Kt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, RK.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, RK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RK.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, RK.jsx)(DV, {
                mood: Bt
              }), (0, RK.jsxs)("div", {
                children: [(0, RK.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Wt(`${LV}rxTitle`)
                }), Dt && (0, RK.jsxs)("p", {
                  className: Bq()("Baf2RxSubtitle", zt && (null === Yt || void 0 === Yt ? void 0 : Yt.tone)),
                  children: [zt && !lt ? (0, RK.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Wt(`${LV}rxChangeSize`),
                    onClick: () => {
                      if (!it) return;
                      const tt = fV(it, pj);
                      var jt;
                      (jt = {
                        scram: tt,
                        heat: it.baf2RxHeat
                      }).scram && jt.heat < uD ? nt(!0) : pt(tt ? `${LV}rxResizeCooling` : `${LV}rxResizeHot`, {
                        pct: String(uD)
                      })
                    },
                    children: [ct, " \u270e"]
                  }) : ct, " \xb7 ", Wt(zt ? null !== (bt = null === Yt || void 0 === Yt ? void 0 : Yt.label) && void 0 !== bt ? bt : `${LV}rxState_running` : `${LV}rxSubPlanShort`)]
                })]
              })]
            }), (0, RK.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Dt && !lt && (0, RK.jsx)(WV, {
                kind: "reactor",
                busy: Dt.busy.has("apart"),
                whyNot: Ot ? () => {
                  pt(Ot.key, Ot.params)
                } : null,
                apart: () => {
                  qt.tap("apart", (() => {
                    qt.send("apart")
                  }))
                }
              }), (0, RK.jsx)(oW.n, {
                onClick: Kt
              })]
            })]
          }), Dt && Nt && (0, RK.jsxs)("div", {
            className: "Baf2RxBody",
            children: [zt ? (0, RK.jsx)(FV, {
              view: Dt,
              explain: pt,
              preview: nV(Dt.status)
            }) : (0, RK.jsx)(yV, {
              view: Dt,
              explain: pt
            }), (0, RK.jsx)(LJ, {
              text: vt ? `${RV(Wt,Nt)} ${Wt(`${LV}rxTapHint`)}` : RV(Wt, Nt),
              tone: Nt.tone,
              explained: Qt
            }), lt ? (0, RK.jsxs)(RK.Fragment, {
              children: [(0, RK.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Wt(`${LV}rxNotYours`)
              }), (0, RK.jsx)(jV, {
                status: Dt.status,
                store: qt,
                readOnly: !0
              })]
            }) : zt && !ot ? (0, RK.jsxs)(RK.Fragment, {
              children: [(0, RK.jsx)(HV, {
                view: Dt,
                store: qt,
                explain: pt,
                explainOnce: It
              }), void 0 !== Dt.status.baf2RxLayout && wJ(Dt.status) && (0, RK.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, RK.jsx)(jV, {
                  status: Dt.status,
                  store: qt,
                  readOnly: !1,
                  bare: !0
                }), (0, RK.jsx)(tV, {
                  status: Dt.status,
                  store: qt,
                  busy: Dt.busy.has("fill")
                })]
              })]
            }) : (0, RK.jsxs)(RK.Fragment, {
              children: [(0, RK.jsx)(cV, {
                view: Dt,
                store: qt,
                keepSize: zt ? () => {
                  rt(!1)
                } : void 0
              }), Ta(Dt.dims, Dt.status.baf2RxDims) && (0, RK.jsx)(sV, {
                need: Dt.status.baf2RxNeed,
                explain: pt
              }), (0, RK.jsx)(jV, {
                status: Dt.status,
                store: qt,
                readOnly: !1
              })]
            }), Tt && (0, RK.jsx)(qV, {
              id: "baf2ResizeTitle",
              title: `${LV}rxResizeConfirmTitle`,
              body: `${LV}rxResizeConfirmBody`,
              yes: `${LV}rxChangeSize`,
              cancel: () => {
                nt(!1)
              },
              confirm: () => {
                nt(!1), rt(!0)
              }
            })]
          })]
        })
      })
    }
    class AV {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(tt) {
        this.view = tt;
        for (const jt of this.listeners) jt()
      }
      get() {
        return this.view
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function tp(tt) {
      let {
        commands: jt,
        store: bt,
        power: qt,
        water: Kt,
        reactor: Wt,
        battery: Dt,
        collider: Qt,
        terminal: Ct,
        quests: Jt,
        tutorial: Vt,
        close: pt,
        leave: It,
        askIslands: Tt,
        showCore: nt,
        openSocial: ot
      } = tt;
      const {
        userContext: rt
      } = (0, SD.d)(), it = OD.featureFlags.useSocialFeatures && rt.isLoggedIn(), [Rt, zt] = (0, dt.useState)((() => bt.get()));
      (0, dt.useEffect)((() => bt.subscribe((() => {
        zt(bt.get())
      }))), [bt]);
      const lt = "islands" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind) ? Rt.backToCore : void 0;
      return (0, RK.jsxs)(eW.Provider, {
        value: jt,
        children: ["core" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind) && (0, RK.jsx)(CJ, {
          view: Rt.core,
          close: pt,
          askIslands: Tt
        }), "dropMap" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind) && (0, RK.jsx)(IJ, {
          message: Rt.dropMap,
          quests: Jt,
          close: pt,
          leave: It
        }), "islands" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind) && (0, RK.jsx)(cJ, {
          message: Rt.islands,
          arrivedAtMs: Rt.arrivedAtMs,
          close: lt ? () => {
            nt(lt)
          } : pt,
          leave: It,
          openSocial: it ? ot : null
        }), "quests" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind) && (0, RK.jsx)(SC, {
          store: Jt,
          tutorial: Vt,
          close: pt
        }), "transfer" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind) && (0, RK.jsx)(fQ, {
          message: Rt.transfer,
          arrivedAtMs: Rt.arrivedAtMs,
          close: pt,
          leave: It
        }), "power" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind) && (0, RK.jsx)(NW, {
          store: qt,
          close: pt
        }), "water" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind) && (0, RK.jsx)(CD, {
          store: Kt,
          close: pt
        }), "reactor" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind) && (0, RK.jsx)(wV, {
          store: Wt,
          close: pt
        }), "battery" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind) && (0, RK.jsx)(eV, {
          store: Dt,
          close: pt
        }), "collider" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind) && (0, RK.jsx)(JQ, {
          store: Qt,
          close: pt
        }), "terminal" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind) && (0, RK.jsx)(gJ, {
          store: Ct,
          close: pt,
          send: tt => {
            jt.send(tt)
          }
        })]
      })
    }
    var jp = bt(39960);

    function bp(tt, jt) {
      return tt.distSq - jt.distSq
    }
    class dp {
      constructor() {
        this.list = [], this.pool = []
      }
      add(tt, jt, bt, dt) {
        let qt = this.pool[this.list.length];
        qt || (qt = {
          x: 0,
          y: 0,
          distSq: 0,
          element: jt,
          liftRem: bt,
          dot: dt
        }, this.pool.push(qt)), qt.x = tt.x, qt.y = tt.y, qt.distSq = tt.distSq, qt.element = jt, qt.liftRem = bt, qt.dot = dt, this.list.push(qt)
      }
    }
    class qp {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = tt, this.sizes = new WeakMap, this.observer = new ResizeObserver((tt => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const jt of tt) {
            const tt = jt.borderBoxSize[0];
            "dot" !== jt.target.dataset.crowded && 0 !== tt.inlineSize && 0 !== tt.blockSize && this.sizes.set(jt.target, {
              width: tt.inlineSize,
              height: tt.blockSize
            })
          }
        })), this.remPx = 16, this.tJ = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.jB = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.jB)
      }
      observe(tt) {
        this.observer.observe(tt)
      }
      unobserve(tt) {
        this.observer.unobserve(tt)
      }
      run(tt) {
        const jt = tt.list;
        jt.sort(bp);
        const bt = this.pxPerVw,
          dt = this.pxPerVh;
        this.tJ.length = 0, this.hud && this.tJ.push(...this.hud.boxes(performance.now()));
        for (const Kt of jt) {
          var qt;
          const tt = this.sizes.get(Kt.element);
          let jt = "no";
          if (tt && tt.width > 0) {
            const qt = Kt.x * bt,
              Wt = Kt.y * dt - Kt.liftRem * this.remPx;
            this.fit(qt, Wt, tt.width, tt.height) || (jt = Kt.dot && this.fit(qt, Wt, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (qt = Kt.element.dataset.crowded) && void 0 !== qt ? qt : "no") !== jt && ("no" === jt ? delete Kt.element.dataset.crowded : Kt.element.dataset.crowded = jt), "hidden" !== jt && (0, jp.d)(Kt.element, Kt.x, Kt.y)
        }
        jt.length = 0
      }
      fit(tt, jt, bt, dt) {
        const qt = tt - bt / 2,
          Kt = tt + bt / 2,
          Wt = jt - dt,
          Dt = this.tJ;
        for (let Qt = 0; Qt < Dt.length; Qt += 4)
          if (qt < Dt[Qt + 1] - 2 && Kt > Dt[Qt] + 2 && Wt < Dt[Qt + 3] - 2 && jt > Dt[Qt + 2] + 2) return !1;
        return Dt.push(qt, Kt, Wt, jt), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.jB)
      }
    }
    const Kp = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class Wp {
      constructor() {
        this.cards = Kp.map((tt => document.getElementsByClassName(tt))), this.watched = Kp.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(tt) {
        tt - this.refreshedAt > 1e3 && (this.refreshedAt = tt, this.stale = !0);
        for (let bt = 0; bt < this.cards.length; bt++) {
          var jt;
          const tt = null !== (jt = this.cards[bt][0]) && void 0 !== jt ? jt : null;
          tt !== this.watched[bt] && this.watch(bt, tt)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let tt = 0; tt < this.watched.length; tt++) this.watch(tt, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const tt = this.list;
        tt.length = 0;
        for (const jt of this.watched) {
          if (!jt || jt.closest(".NoRoom")) continue;
          const bt = jt.getBoundingClientRect();
          let dt = bt.top,
            qt = bt.bottom;
          if (jt === this.watched[0] && this.hud) {
            const tt = this.hud.getBoundingClientRect();
            dt = Math.max(dt, tt.top), qt = Math.min(qt, tt.bottom)
          }
          bt.width > 0 && qt > dt && tt.push(bt.left, bt.right, dt, qt)
        }
      }
      watch(tt, jt) {
        const bt = this.watched[tt];
        var dt, qt;
        (bt && this.sizes.unobserve(bt), this.watched[tt] = jt, this.stale = !0, jt && this.sizes.observe(jt), 0 === tt) && (null === (dt = this.hud) || void 0 === dt || dt.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (qt = null === jt || void 0 === jt ? void 0 : jt.closest(".Baf2QuestHud")) && void 0 !== qt ? qt : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var Dp = bt(39965);
    class ap {
      constructor(tt) {
        this.onElement = tt, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(tt) {
        const jt = [];
        for (let bt = 0; bt + 4 < tt.length; bt += 5) {
          const dt = [tt[bt], tt[bt + 1], tt[bt + 2]];
          jt.push({
            key: dt.join(","),
            pos: dt,
            status: qq[tt[bt + 3]],
            kind: Sj[tt[bt + 4]]
          })
        }
        this.markers = jt, this.keys = new Set(jt.map((tt => {
          let {
            key: jt
          } = tt;
          return jt
        }))), this.notify()
      }
      covers(tt) {
        return this.keys.has(tt)
      }
      get() {
        return this.markers
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      bind(tt) {
        let jt = this.refs.get(tt);
        return jt || (jt = jt => {
          const bt = this.elements.get(tt);
          var dt, qt;
          bt && (null === (dt = this.onElement) || void 0 === dt || dt.call(this, bt, !1));
          jt ? (this.elements.set(tt, jt), null === (qt = this.onElement) || void 0 === qt || qt.call(this, jt, !0)) : (this.elements.delete(tt), this.refs.delete(tt))
        }, this.refs.set(tt, jt)), jt
      }
      onAfterRender(tt, jt, bt) {
        for (const dt of this.markers) {
          const qt = this.elements.get(dt.key);
          if (!qt) continue;
          const Kt = (0, Dp.b)(qt, tt, jt, dt.pos, 1.05, 24);
          Kt && bt.add(Kt, qt, .45, !0)
        }
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
    }
    const Qp = {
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
    const Cp = (0, dt.memo)((function(tt) {
        let {
          status: jt,
          kind: bt,
          bindRef: dt
        } = tt;
        const {
          t: qt
        } = (0, Oq.J)(), Kt = function(tt, jt) {
          var bt;
          if ("noFuel" === tt) {
            var dt, qt;
            const tt = null === (dt = ej[jt]) || void 0 === dt || null === (qt = dt.fuels) || void 0 === qt ? void 0 : qt.find((tt => qb.includes(tt)));
            return null !== tt && void 0 !== tt ? tt : Qp.noFuel
          }
          return void 0 !== (null === (bt = ej[jt]) || void 0 === bt ? void 0 : bt.cryoMade) ? "noOutlet" === tt ? "Fluid Pipe" : "noInput" === tt ? "Biomass" : Qp[tt] : Qp[tt]
        }(jt, bt);
        return (0, RK.jsxs)("div", {
          className: Bq()("Baf2StallMarker", jt),
          ref: dt,
          hidden: !0,
          children: [Kt && (0, RK.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, RK.jsx)(Mq.d, {
              itemName: Kt,
              amount: 0
            })
          }), (0, RK.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === jt ? "?" : "!"
          }), (0, RK.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: qt(`buildAFactory2Game:stallTag_${jt}`)
          })]
        })
      })),
      Jp = (0, dt.memo)((function(tt) {
        let {
          controller: jt
        } = tt;
        const [bt, qt] = (0, dt.useState)((() => jt.get()));
        return (0, dt.useEffect)((() => (qt(jt.get()), jt.subscribe((() => {
          qt(jt.get())
        })))), [jt]), (0, RK.jsx)("div", {
          className: "Baf2StallMarkers",
          children: bt.map((tt => (0, RK.jsx)(Cp, {
            status: tt.status,
            kind: tt.kind,
            bindRef: jt.bind(tt.key)
          }, tt.key)))
        })
      })),
      Vp = nb.l + 150;
    class pp {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(tt, jt) {
        const bt = jt - tt;
        null === this.offset || bt < this.offset ? this.offset = bt : this.offset = Math.min(bt, this.offset + .02 * (jt - this.sampledAt)), this.sampledAt = jt
      }
      toLocal(tt) {
        var jt;
        return tt + (null !== (jt = this.offset) && void 0 !== jt ? jt : 0) + Vp
      }
    }
    var Ip = bt(39968);
    const Tp = 15 * Math.PI / 180,
      np = Math.SQRT2,
      op = [4, 2];

    function rp(tt, jt) {
      const bt = [1 / 0, 1 / 0, 1 / 0],
        dt = [-1 / 0, -1 / 0, -1 / 0];
      for (const Qt of tt)
        for (let tt = 0; tt < 3; tt++) bt[tt] = Math.min(bt[tt], Qt[tt]), dt[tt] = Math.max(dt[tt], Qt[tt]);
      const qt = (bt[0] + dt[0]) / 2,
        Kt = (bt[1] + dt[1]) / 2,
        Wt = (bt[2] + dt[2]) / 2;
      let Dt = 0;
      for (const Qt of tt) Dt = Math.max(Dt, Math.hypot(Qt[0] - qt, Qt[1] - Kt, Qt[2] - Wt));
      return {
        x: qt,
        y: Kt,
        z: Wt,
        r: Dt + jt
      }
    }

    function ip(tt, jt, bt) {
      const dt = jt.x - tt.x,
        qt = jt.y - tt.y,
        Kt = jt.z - tt.z,
        Wt = Math.sqrt(dt * dt + qt * qt + Kt * Kt);
      if (Wt <= jt.r + 8) return 1;
      const Dt = jt.r / Wt,
        Qt = Math.sqrt(1 - Dt * Dt),
        Ct = Qt < -tt.cosHalf,
        Jt = (dt * tt.dx + qt * tt.dy + Kt * tt.dz) / Wt;
      if (!Ct && Jt < tt.cosHalf * Qt - tt.sinHalf * Dt) return 0;
      const Vt = bt * np * tt.frameMs * tt.pxPerBlock / (Wt - jt.r);
      for (let pt = 0; pt < op.length; pt++)
        if (Vt * op[pt] <= 1) return op[pt];
      return 1
    }

    function Rp(tt, jt) {
      return {
        name: tt,
        at: jt,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const zp = [0, 0, 0];

    function lp(tt, jt, bt) {
      let [, dt, qt, Kt, Wt, Dt] = jt;
      const Qt = nb.f * (null !== Wt && void 0 !== Wt ? Wt : 1),
        Ct = [];
      for (let It = 0; It < dt.length; It += 3) Ct.push([dt[It] + .5, dt[It + 1] + .65, dt[It + 2] + .5]);
      const Jt = [];
      for (let It = 0; It < Ct.length - 1; It++) {
        const [tt, jt] = [Ct[It], Ct[It + 1]];
        Jt.push([(tt[0] + jt[0]) / 2, (tt[1] + jt[1]) / 2, (tt[2] + jt[2]) / 2])
      }
      const Vt = Ct.slice(1, -1),
        pt = new Uint8Array(Vt.length);
      for (const It of null !== Dt && void 0 !== Dt ? Dt : []) pt[It >> 1] |= 1 & It ? 2 : 1;
      return {
        island: tt,
        length: Vt.length,
        loop: Kt,
        cellsPerMs: Qt,
        edges: Jt,
        jn: Vt,
        bounds: rp([...Jt, ...Vt], .3),
        changed: !0,
        culled: !1,
        hide: pt,
        items: qt.map((tt => {
          let [jt, dt] = tt;
          return Rp(jt, (0, nb.w)(jt, dt, bt, Qt).at)
        }))
      }
    }

    function Bp(tt, jt) {
      const {
        items: bt
      } = tt;
      if (0 === bt.length) return;
      const dt = tt.length / tt.cellsPerMs,
        qt = Math.floor((jt - bt[0].at) / dt) - 1;
      if (qt > 0)
        for (const Kt of bt) Kt.at += qt * dt
    }

    function Yp(tt, jt) {
      const bt = Math.min(Math.floor(jt), tt.length - 1),
        dt = tt.hide[bt];
      return 0 !== dt && 0 !== (dt & (jt - bt < .5 ? 1 : 2))
    }

    function Np(tt, jt) {
      const bt = Math.min(Math.floor(jt), tt.length - 1),
        dt = jt - bt,
        qt = dt < .5,
        Kt = qt ? tt.edges[bt] : tt.jn[bt],
        Wt = qt ? tt.jn[bt] : tt.edges[bt + 1],
        Dt = qt ? 2 * dt : 2 * dt - 1;
      zp[0] = Kt[0] + (Wt[0] - Kt[0]) * Dt, zp[1] = Kt[1] + (Wt[1] - Kt[1]) * Dt, zp[2] = Kt[2] + (Wt[2] - Kt[2]) * Dt
    }
    const vp = Math.PI / 4;
    class Op {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new pp, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.jB = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(tt) {
        const jt = performance.now();
        this.clock.sample(tt.baf2BeltLinesAt, jt), this.queue(tt.baf2BeltLinesAt, tt, 0, null, null, 0), this.applyDue(jt)
      }
      onMoves(tt) {
        const jt = performance.now(),
          bt = tt.baf2BeltMovesAt;
        this.clock.sample(bt, jt);
        for (const [dt, qt, Kt, Wt] of tt.baf2BeltMoveList) null === qt ? this.queue(bt - Kt, null, dt, null, null, null !== Wt && void 0 !== Wt ? Wt : 0) : this.queue(bt - Kt, null, dt, qt, null !== Wt && void 0 !== Wt ? Wt : null, 0);
        this.applyDue(jt)
      }
      start(tt) {
        this.pool = new Ip.e(tt, {
          scale: .3,
          yaw: vp
        }, 64), this.jB(), window.addEventListener("resize", this.jB)
      }
      onAfterRender(tt) {
        const {
          pool: jt
        } = this;
        if (!jt) return;
        const bt = performance.now(),
          dt = bt - this.lastRenderAt;
        this.lastRenderAt = bt, dt < 100 && (this.frameMs += .1 * (dt - this.frameMs));
        const qt = bt + this.frameMs;
        this.applyDue(qt);
        const Kt = tt.cameraPosition,
          Wt = jt.follow(Kt);
        this.setView(tt, Kt);
        const Dt = this.frame++;
        for (let Qt = 0; Qt < this.shown.length; Qt++) {
          const tt = this.shown[Qt],
            bt = ip(this.view, tt.bounds, tt.cellsPerMs),
            dt = tt.culled && 0 !== bt;
          if (tt.culled = 0 === bt, !Wt && !tt.changed && !dt && (0 === bt || (Dt + Qt) % bt !== 0)) continue;
          tt.changed = !1, tt.loop && (Bp(tt, qt), (0, nb.s)(tt.items, tt.length, qt, tt.cellsPerMs));
          let Kt = tt.length;
          for (let Dt = 0; Dt < tt.items.length; Dt++) {
            const bt = tt.items[Dt],
              dt = (0, nb.y)(bt.at, Kt, qt, tt.cellsPerMs);
            if (Kt = dt - nb.p, Yp(tt, dt)) {
              null === bt.kind || bt.hidden || (bt.kind.hide(bt.slot), bt.hidden = !0);
              continue
            }
            let Qt = bt.kind;
            if (null === Qt) {
              if (Qt = jt.kindOf(bt.name), null === Qt) continue;
              bt.kind = Qt, bt.slot = Qt.take(), bt.hidden = !0, bt.drawn = NaN
            } else if (dt === bt.drawn && !bt.hidden && !Wt) continue;
            Np(tt, dt), Qt.write(bt.slot, zp[0], zp[1], zp[2]), bt.hidden = !1, bt.drawn = dt
          }
        }
        jt.commit()
      }
      dispose() {
        var tt;
        window.removeEventListener("resize", this.jB), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (tt = this.pool) || void 0 === tt || tt.dispose(), this.pool = null
      }
      setView(tt, jt) {
        const {
          cameraDir: bt,
          lastDir: dt
        } = this, qt = tt.cameraDirection;
        for (let Jt = 0; Jt < 3; Jt++) dt[Jt] = bt[Jt], bt[Jt] = qt[Jt];
        const Kt = bt[0] * dt[0] + bt[1] * dt[1] + bt[2] * dt[2],
          Wt = Number.isNaN(Kt) ? 0 : Math.acos(Math.min(1, Math.max(-1, Kt))),
          {
            width: Dt,
            height: Qt
          } = this,
          Ct = tt.tanHalfFovX;
        ! function(tt, jt, bt, dt, qt, Kt, Wt) {
          let Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          tt.x = jt[0], tt.y = jt[1], tt.z = jt[2], tt.dx = bt[0], tt.dy = bt[1], tt.dz = bt[2];
          const Qt = Math.min(Math.PI, Math.atan(Math.sqrt(dt * dt + qt * qt)) + Tp + Dt);
          tt.cosHalf = Math.cos(Qt), tt.sinHalf = Math.sin(Qt), tt.pxPerBlock = Kt / (2 * qt), tt.frameMs = Wt
        }(this.view, jt, bt, Ct, Ct * Qt / Dt, Qt * window.devicePixelRatio, this.frameMs, Wt)
      }
      queue(tt, jt, bt, dt, qt, Kt) {
        const Wt = Math.max(this.clock.toLocal(tt), this.lastPendingAt);
        this.lastPendingAt = Wt, this.pending.push({
          at: Wt,
          lines: jt,
          line: bt,
          name: dt,
          pos: qt,
          idx: Kt
        })
      }
      applyDue(tt) {
        const {
          pending: jt
        } = this;
        for (; this.pendingHead < jt.length && jt[this.pendingHead].at <= tt;) {
          const tt = jt[this.pendingHead++];
          if (tt.lines) this.applyLines(tt.lines, tt.at), tt.lines = null;
          else {
            const jt = this.lines.get(tt.line);
            jt && this.applyMove(jt, tt, tt.at)
          }
        }
        this.pendingHead === jt.length ? (jt.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > jt.length && (jt.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(tt, jt) {
        this.clearIsland(tt.baf2BeltIsland);
        for (const bt of tt.baf2BeltLineList) this.lines.set(bt[0], lp(tt.baf2BeltIsland, bt, jt));
        this.shown = [...this.lines.values()]
      }
      applyMove(tt, jt, bt) {
        let {
          name: dt,
          pos: qt,
          idx: Kt
        } = jt;
        tt.changed = !0, tt.loop && (Bp(tt, bt), (0, nb.s)(tt.items, tt.length, bt, tt.cellsPerMs)), null !== dt && null !== qt ? (0, nb.t)(tt.items, tt.length, Rp(dt, bt), qt, bt, tt.cellsPerMs) : null !== dt ? tt.items.push(Rp(dt, bt)) : tt.items.length > Kt && this.release((0, nb.C)(tt.items, tt.length, bt, tt.cellsPerMs, Kt))
      }
      clearIsland(tt) {
        for (const [jt, bt] of this.lines)
          if (bt.island === tt) {
            for (const tt of bt.items) this.release(tt);
            this.lines.delete(jt)
          }
      }
      release(tt) {
        null !== tt.kind && (tt.kind.release(tt.slot), tt.kind = null, tt.slot = -1, tt.hidden = !0, tt.drawn = NaN)
      }
    }
    var Sp = bt(38134),
      Mp = bt(39983);

    function Hp(tt) {
      let {
        depth: jt,
        store: bt,
        t: qt
      } = tt;
      const Kt = function(tt) {
        const [jt, bt] = (0, dt.useState)(tt.lastPlayerY());
        return (0, wQ.g)(Gq, bt), (0, dt.useEffect)((() => {
          bt(tt.lastPlayerY())
        }), [tt]), jt
      }(bt);
      if (null === Kt) return null;
      const [Wt, Dt] = jt, Qt = Kt > Wt ? Wt : null !== Dt && Kt < Dt ? Dt : null, Ct = {
        y: oK(Kt),
        target: null === Qt ? "" : oK(Qt)
      };
      return (0, RK.jsx)("span", {
        className: Bq()("Baf2QuestDepth", {
          Reached: null === Qt
        }),
        children: qt(`${bC}${null===Qt?"questDepthReached":"questDepth"}`, Ct)
      })
    }

    function cp(tt) {
      let {
        also: jt,
        view: bt,
        t: dt
      } = tt;
      return (0, RK.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, RK.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, RK.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, RK.jsx)("strong", {
            children: dt(`${bC}questAlsoDownHere`)
          }), (0, RK.jsx)("span", {
            className: "Baf2QuestChips",
            children: jt.map((tt => {
              let [jt, qt, Kt, Wt] = tt;
              return (0, RK.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": dt(`${bC}questAlsoItem`, {
                  item: qC(dt, bt.itemNames[jt], jt),
                  have: String(qt),
                  need: String(Kt)
                }),
                children: [(0, RK.jsx)(DC, {
                  item: jt
                }), (0, RK.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${qt}/${Kt}`
                }), null !== Wt && (0, RK.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: dt(`${bC}questAlsoDepth`, {
                    y: oK(Wt)
                  })
                })]
              }, jt)
            }))
          })]
        })]
      })
    }
    var sp = bt(4656);

    function mp(tt) {
      let {
        expanded: jt,
        inventoryOpen: bt,
        children: qt
      } = tt;
      const Kt = (0, dt.useRef)(null);
      return (0, dt.useEffect)((() => {
        const tt = Kt.current,
          jt = null === tt || void 0 === tt ? void 0 : tt.closest(".RightElements"),
          dt = null === tt || void 0 === tt ? void 0 : tt.firstElementChild;
        if (!tt || !jt || !dt) return;
        return (0, Mp.d)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [jt, dt], (() => {
          const qt = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === qt.length) return;
          const Kt = Math.max(...qt.map((tt => tt.getBoundingClientRect().bottom))),
            Wt = jt.getBoundingClientRect(),
            Dt = bt ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Dt) {
            const jt = parseFloat(getComputedStyle(dt).marginLeft) + parseFloat(getComputedStyle(dt).marginRight),
              bt = Wt.right - Dt.getBoundingClientRect().right - 8 - jt;
            tt.style.setProperty("--baf2-quest-room", `${bt}px`), tt.classList.toggle("NoRoom", bt < 150)
          } else tt.style.removeProperty("--baf2-quest-room"), tt.classList.remove("NoRoom");
          const Qt = Kt - Wt.top + 8,
            Ct = function(tt, jt, bt) {
              const dt = jt.getBoundingClientRect(),
                qt = tt.getBoundingClientRect(),
                Kt = (0, sp.j)(qt.left, qt.right, dt.top + bt);
              if (null !== Kt && Kt < dt.bottom) return Kt - dt.top;
              return dt.height - (parseFloat(getComputedStyle(jt).paddingBottom) || 0)
            }(tt, jt, Qt) - 8,
            Jt = window.innerHeight / 2 - Wt.top,
            {
              top: Vt,
              maxHeight: pt
            } = function(tt, jt, bt, dt, qt) {
              const Kt = Math.min(bt, Math.max(0, jt - tt)),
                Wt = qt ? tt : Math.max(tt, Math.min(dt - Kt / 2, jt - Kt));
              return {
                top: Wt,
                maxHeight: Math.max(0, jt - Wt)
              }
            }(Qt, Ct, function(tt) {
              const jt = tt.firstElementChild,
                bt = jt ? jt.scrollHeight - jt.clientHeight : 0;
              return tt.getBoundingClientRect().height + Math.max(0, bt)
            }(dt), Jt, (0, iK.d)());
          tt.style.top = `${Vt}px`, tt.style.maxHeight = `${pt}px`
        }))
      }), [bt]), (0, RK.jsx)("div", {
        ref: Kt,
        className: Bq()("Baf2QuestHud", {
          Expanded: jt
        }),
        children: qt
      })
    }

    function ep(tt) {
      let {
        amount: jt,
        t: bt
      } = tt;
      return (0, RK.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, RK.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, RK.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: bt(`${bC}questStepsDone`, {
            amount: String(jt)
          })
        })]
      })
    }

    function Up(tt) {
      let {
        pulse: jt
      } = tt;
      return 0 === jt ? null : (0, RK.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, jt)
    }

    function Gp(tt) {
      var jt;
      let {
        store: bt
      } = tt;
      const qt = (0, wQ.j)(Uq, bt.get()),
        [Kt, Wt] = (0, dt.useState)(!1),
        {
          t: Dt
        } = (0, Oq.J)(),
        Qt = (0, iK.h)(),
        {
          openInGameMenuName: Ct,
          openEverythingMenuName: Jt
        } = (0, Rq.m)(["openInGameMenuName", "openEverythingMenuName"]),
        Vt = "inventory" === Ct && null === Jt,
        pt = null !== Ct && !Vt || null !== Jt;
      if (! function(tt) {
          return null !== tt.name || null !== tt.side
        }(qt) || pt || "off" === qt.tutorial) return null;
      const It = gq(qt.rows),
        Tt = It.filter((tt => tt.done)).length,
        nt = function(tt, jt) {
          const bt = Fq(tt);
          let dt = 0;
          return tt.filter(((tt, qt) => !!tt.justFinished || !(tt.done || qt < bt || dt > jt) && (dt++, !0)))
        }(qt.rows, Qt ? 0 : 2),
        ot = Qt ? nt : function(tt, jt) {
          const bt = jt.filter((tt => !tt.justFinished));
          if (bt.length < 2) return [...jt];
          const dt = tt.indexOf(bt[0]),
            qt = tt.indexOf(bt[bt.length - 1]),
            Kt = new Set(gq(tt));
          return tt.filter(((tt, bt) => jt.includes(tt) || tt.done && Kt.has(tt) && bt > dt && bt < qt))
        }(qt.rows, nt),
        rt = Kt ? qt.rows : ot,
        it = Kt || Qt ? [] : function(tt, jt) {
          const bt = new Array(jt.length + 1).fill(0),
            dt = new Set(gq(tt));
          let qt = 0;
          for (const Kt of tt) qt < jt.length && Kt === jt[qt] ? qt++ : Kt.done && dt.has(Kt) && bt[qt]++;
          return bt
        }(qt.rows, ot),
        Rt = Kt || ot.length < qt.rows.length || null !== qt.reward,
        zt = uq(qt),
        lt = zt ? Dt(`${bC}questLineComplete`) : qt.tier ? CC(Dt, qt.tier) : Dt(`${bC}currentQuest`),
        Bt = function(tt) {
          var jt, bt;
          if (uq(tt)) return null;
          const dt = null === (jt = tt.chapters) || void 0 === jt ? void 0 : jt.find((jt => {
            let [bt] = jt;
            return bt === tt.tier
          }));
          if (!dt) return null;
          const qt = dt[1].filter((tt => !tt[4]));
          if (0 === qt.length) return null;
          const Kt = null === (bt = tt.name) || void 0 === bt ? void 0 : bt[0],
            Wt = tt => qt.findIndex((jt => jt[0] === Kt && (!tt || !jt[3]))),
            Dt = Wt(!0),
            Qt = Dt >= 0 ? Dt : Wt(!1);
          if (Qt >= 0) return [Qt + 1, qt.length];
          const Ct = qt.filter((tt => tt[3])).length;
          return [Math.min(Ct + 1, qt.length), qt.length]
        }(qt);
      return (0, RK.jsx)(Sp.f, {
        placement: "topRight",
        children: (0, RK.jsx)(mp, {
          expanded: Kt,
          inventoryOpen: Vt,
          children: (0, RK.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: dC,
            children: [null !== qt.name && (0, RK.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, RK.jsx)(Up, {
                pulse: qt.pulse
              }), (0, RK.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, RK.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [lt, Bt && (0, RK.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Dt(`${bC}questPlaceLabel`, {
                      n: String(Bt[0]),
                      total: String(Bt[1])
                    }),
                    children: Dt(`${bC}questPlace`, {
                      n: String(Bt[0]),
                      total: String(Bt[1])
                    })
                  }), qt.tier && qt.core && !zt && (0, RK.jsx)(JC, {
                    core: qt.core,
                    t: Dt
                  })]
                })
              }), (0, RK.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Dt(`${bC}${qt.name[0]}`, KC(qt.name[1]))
              }), (It.length > 1 || Rt) && (0, RK.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [It.length > 1 && (0, RK.jsx)(VC, {
                  rows: It,
                  t: Dt
                }), Rt && (0, RK.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Kt,
                  onClick: () => {
                    Wt(!Kt)
                  },
                  children: [(0, RK.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Dt(`${bC}questStepsToggle`, {
                      done: String(Tt),
                      total: String(It.length)
                    })
                  }), (0, RK.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Kt ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, RK.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [rt.map(((tt, jt) => {
                  var Kt;
                  const Wt = tt.current && qt.depth;
                  return (0, RK.jsxs)(dt.Fragment, {
                    children: [(null !== (Kt = it[jt]) && void 0 !== Kt ? Kt : 0) > 0 && (0, RK.jsx)(ep, {
                      amount: it[jt],
                      t: Dt
                    }), (0, RK.jsx)(pC, {
                      row: tt,
                      view: qt,
                      t: Dt,
                      extra: Wt && (0, RK.jsx)(Hp, {
                        depth: Wt,
                        store: bt,
                        t: Dt
                      })
                    })]
                  }, tt.id)
                })), (null !== (jt = it[rt.length]) && void 0 !== jt ? jt : 0) > 0 && (0, RK.jsx)(ep, {
                  amount: it[rt.length],
                  t: Dt
                }), qt.also.length > 0 && (0, RK.jsx)(cp, {
                  also: qt.also,
                  view: qt,
                  t: Dt
                })]
              }), Kt && qt.reward && (0, RK.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Dt(`${bC}questReward`), (0, RK.jsx)(DC, {
                  item: qt.reward
                }), qC(Dt, qt.itemNames[qt.reward], qt.reward)]
              })]
            }), qt.side && (0, RK.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Zq(qt, Date.now()) && (0, RK.jsx)(Up, {
                pulse: qt.sideCameUpAt
              }), (0, RK.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Dt(`${bC}questSide`)
              }), (0, RK.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Dt(`${bC}${qt.side.name[0]}`, KC(qt.side.name[1]))
              }), (0, RK.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, RK.jsx)(pC, {
                  row: qt.side.row,
                  view: qt,
                  t: Dt
                })
              })]
            })]
          })
        })
      })
    }
    const xp = "baf2ToastView";
    class hp {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = tt, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: tt,
          holdMs: jt
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const tt = this.dropCovered();
          tt && this.show(tt.message, tt.holdMs)
        }), 250));
        const bt = this.dropCovered();
        null !== bt && (bt.holdMs > 0 || "baf2ToastCelebrate" === bt.message.baf2ToastStyle) && "baf2ToastCelebrate" !== tt.baf2ToastStyle && this.show(bt.message, bt.holdMs);
        const dt = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== tt.baf2ToastStyle && dt > 0) return this.pending = {
          message: tt,
          holdMs: jt
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const tt = this.pending;
          this.pending = null, tt && this.present(tt.message, tt.holdMs)
        }), dt));
        this.present(tt, jt)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(tt, jt) {
        this.clearTimers(), this.pending = null;
        const bt = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: tt.baf2ToastText,
          style: tt.baf2ToastStyle,
          swapped: bt,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === tt.baf2ToastStyle ? 1500 : jt), this.kC();
        const dt = Math.min(8e3, Math.max(1e3, tt.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), dt)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.kC(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.kC()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const tt = this.covering;
        return this.covering = null, tt
      }
      kC() {
        mq.k.kC(xp, this.view, !0)
      }
    }
    var Zp = bt(64);
    const Pp = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function gp(tt) {
      let {
        store: jt
      } = tt;
      const bt = (0, wQ.j)(xp, jt.get()),
        {
          openInGameMenuName: dt,
          openEverythingMenuName: qt
        } = (0, Rq.m)(["openInGameMenuName", "openEverythingMenuName"]),
        Kt = bt && (0, RK.jsxs)("div", {
          className: Bq()("Baf2Toast", Pp[bt.style], {
            Swapped: bt.swapped,
            Leaving: bt.leaving
          }),
          role: "status",
          children: ["baf2ToastCelebrate" === bt.style && (0, RK.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, RK.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, RK.jsx)(Hq.b, {
              text: bt.text
            })
          })]
        }, bt.id);
      return null !== dt && null === qt ? (0, Zp.createPortal)((0, RK.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Kt
      }), document.body) : (0, RK.jsx)(Sp.f, {
        children: Kt
      })
    }
    const Xp = "baf2AreaView";
    class Ep {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.ED = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.ED = null
      }
      arrive(tt, jt) {
        jt && function(tt) {
          return "home" === tt.baf2AreaPlace && void 0 !== tt.baf2AreaNameText
        }(tt) ? this.ED = tt : this.show(tt)
      }
      release() {
        const tt = this.ED;
        null !== tt && this.show(tt)
      }
      show(tt) {
        this.clearTimer(), this.ED = null;
        const jt = void 0 === tt.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: tt,
          ms: jt
        }, this.kC(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.kC()
        }), jt)
      }
      dispose() {
        this.clearTimer(), this.ED = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      kC() {
        mq.k.kC(Xp, this.view, !0)
      }
    }

    function Fp(tt) {
      var jt;
      let {
        store: bt
      } = tt;
      const {
        t: dt
      } = (0, Oq.J)(), qt = (0, wQ.j)(Xp, bt.get());
      if (!qt) return null;
      const {
        area: Kt
      } = qt, Wt = Kt.baf2AreaResetMinutes;
      return (0, RK.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Kt.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${qt.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, RK.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Kt.baf2AreaHeading && (0, RK.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: dt(Kt.baf2AreaHeading)
        }), (0, RK.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (jt = Kt.baf2AreaNameText) && void 0 !== jt ? jt : dt(Kt.baf2AreaName)
        }), Kt.baf2AreaNote && (0, RK.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: dt(Kt.baf2AreaNote)
        }), void 0 !== Wt && (0, RK.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: dt("buildAFactory2Game:areaWildsReset", {
            time: rK(dt, 60 * Wt)
          })
        })]
      }, qt.id)
    }
    const yp = "baf2GearGauge";
    class Lp {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      YB(tt) {
        var jt;
        if (this.clearLinger(), null === tt.gearPowerKind) return void this.set(null);
        const bt = "jetpack" === tt.gearPowerKind && (dt = tt.gearChargeState, qt = tt.gearCharge, "flying" === dt || "charging" === dt || "outOfCharge" === dt || "ceiling" === dt || "offPlot" === dt || "noPower" === dt && qt <= 0);
        var dt, qt;
        const Kt = !0 === (null === (jt = this.view) || void 0 === jt ? void 0 : jt.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Wt = bt || "jetpack" === tt.gearPowerKind && Kt;
        this.set({
          gauge: tt,
          jetShown: Wt
        }), Wt && !bt && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(tt) {
        this.view = tt, mq.k.kC(yp, tt, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const kp = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function fp(tt) {
      let {
        store: jt
      } = tt;
      const bt = (0, wQ.j)(yp, jt.get());
      return bt ? "jetpack" === bt.gauge.gearPowerKind ? (0, RK.jsx)(wp, {
        view: bt
      }) : (0, RK.jsx)(Ap, {
        gauge: bt.gauge
      }) : null
    }

    function wp(tt) {
      let {
        view: jt
      } = tt;
      const {
        t: bt
      } = (0, Oq.J)(), {
        gauge: dt
      } = jt, qt = dt.gearChargeMax > 0 ? Math.max(0, Math.min(1, dt.gearCharge / dt.gearChargeMax)) : 0, Kt = kp[dt.gearChargeState], Wt = Kt ? bt(Kt) : null;
      return (0, RK.jsxs)("div", {
        className: Bq()("Baf2JetArc", {
          Shown: jt.jetShown,
          Low: qt < .2,
          Warm: qt >= .2 && qt < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - qt)
        },
        "aria-hidden": !jt.jetShown,
        children: [(0, RK.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, RK.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: tI,
            pathLength: 100
          }), (0, RK.jsx)("path", {
            className: "Baf2JetArcFill",
            d: tI,
            pathLength: 100
          })]
        }), (0, RK.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * qt), "%"]
        }), Wt && (0, RK.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Wt
        })]
      })
    }

    function Ap(tt) {
      let {
        gauge: jt
      } = tt;
      const {
        t: bt
      } = (0, Oq.J)(), dt = function(tt, jt) {
        switch (jt.gearPowerKind) {
          case "skyPack":
            return tt("buildAFactory2Game:gearSkyPack", {
              charge: jt.gearCharge,
              max: jt.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return tt("buildAFactory2Game:gearIslandDraw", {
              power: wt(jt.gearIslandPower),
              cost: wt(jt.gearCostPerUse)
            });
          case "barrier":
            return tt("buildAFactory2Game:gearBarrier", {
              shield: Math.round(jt.gearCharge),
              max: jt.gearChargeMax,
              power: wt(jt.gearIslandPower)
            });
          default:
            return null
        }
      }(bt, jt);
      return null === dt ? null : (0, RK.jsx)(Sp.f, {
        children: (0, RK.jsx)("div", {
          className: Bq()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === jt.gearChargeState || "outOfCharge" === jt.gearChargeState
          }),
          role: "status",
          children: dt
        })
      })
    }
    const tI = (() => {
      const tt = tt => {
        const jt = tt * Math.PI / 180;
        return `${(40*Math.cos(jt)).toFixed(2)} ${(40*Math.sin(jt)).toFixed(2)}`
      };
      return `M ${tt(160)} A 40 40 0 1 1 ${tt(380)}`
    })();
    class jI {
      constructor(tt) {
        this.onElement = tt, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      YB(tt) {
        let jt = tt.baf2LabelsReset || tt.baf2LabelsIsland !== this.island;
        jt && (this.labels.clear(), this.island = tt.baf2LabelsIsland);
        for (const [bt, dt, qt, Kt, Wt] of tt.baf2LabelsList) {
          const tt = `${bt},${dt},${qt}`,
            Dt = this.labels.get(tt);
          null === Kt ? jt = this.labels.delete(tt) || jt : Dt && Dt.item === Kt && (Dt.count === Wt || Dt.count >= 0 && Wt >= 0) ? Dt.count !== Wt && (Dt.count = Wt, this.writeCount(tt, Wt)) : (this.labels.set(tt, {
            key: tt,
            pos: [bt, dt, qt],
            item: Kt,
            count: Wt
          }), this.writeCount(tt, Wt), jt = !0)
        }
        if (this.changes++, jt) {
          this.snapshot = [...this.labels.values()];
          for (const tt of this.listeners) tt()
        }
      }
      bindCount(tt) {
        const jt = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${tt}`;
        let bt = this.countRefs.get(jt);
        return bt || (bt = bt => {
          var dt, qt;
          bt ? (this.countElements.set(jt, bt), this.writeCount(tt, null !== (dt = null === (qt = this.labels.get(tt)) || void 0 === qt ? void 0 : qt.count) && void 0 !== dt ? dt : -1)) : (this.countElements.delete(jt), this.countRefs.delete(jt))
        }, this.countRefs.set(jt, bt)), bt
      }
      setCountWords(tt) {
        this.countWords = tt;
        for (const [jt, bt] of this.labels) this.writePart(`words|${jt}`, tt(bt.count), bt.count)
      }
      writeCount(tt, jt) {
        this.writePart(`bare|${tt}`, nK(jt), jt), this.countElements.has(`words|${tt}`) && this.writePart(`words|${tt}`, this.countWords(jt), jt)
      }
      writePart(tt, jt, bt) {
        const dt = this.countElements.get(tt);
        if (!dt || bt < 0) return;
        const qt = dt.firstChild;
        qt && 3 === qt.nodeType && !qt.nextSibling ? qt.nodeValue !== jt && (qt.nodeValue = jt) : dt.textContent !== jt && (dt.textContent = jt)
      }
      list() {
        return this.snapshot
      }
      at(tt) {
        return this.labels.get(`${tt[0]},${tt[1]},${tt[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      bind(tt) {
        let jt = this.refs.get(tt);
        return jt || (jt = jt => {
          const bt = this.elements.get(tt);
          var dt, qt;
          bt && (null === (dt = this.onElement) || void 0 === dt || dt.call(this, bt, !1));
          jt ? (this.elements.set(tt, jt), null === (qt = this.onElement) || void 0 === qt || qt.call(this, jt, !0)) : (this.elements.delete(tt), this.refs.delete(tt))
        }, this.refs.set(tt, jt)), jt
      }
      onAfterRender(tt, jt, bt, dt) {
        for (const qt of this.snapshot) {
          const Kt = this.elements.get(qt.key);
          if (!Kt) continue;
          if (dt(qt.key)) {
            (0, jp.f)(Kt, !0);
            continue
          }
          const Wt = (0, Dp.b)(Kt, tt, jt, qt.pos, 1.1, 24);
          Wt && bt.add(Wt, Kt, 0, !1)
        }
      }
    }
    const bI = (0, dt.memo)((function(tt) {
        let {
          item: jt
        } = tt;
        return (0, RK.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, RK.jsx)(Mq.d, {
            itemName: jt,
            amount: 0
          })
        })
      })),
      dI = (0, dt.memo)((function(tt) {
        let {
          label: jt,
          bindRef: bt,
          countRef: dt,
          wordsRef: qt
        } = tt;
        return (0, RK.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: bt,
          hidden: !0,
          children: [(0, RK.jsx)(bI, {
            item: jt.item
          }), jt.count >= 0 && (0, RK.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, RK.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: qt
            }), (0, RK.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: dt
            })]
          })]
        })
      })),
      qI = (0, dt.memo)((function(tt) {
        let {
          store: jt
        } = tt;
        const {
          t: bt
        } = (0, Oq.J)(), [qt, Kt] = (0, dt.useState)((() => jt.list()));
        return (0, dt.useEffect)((() => (Kt(jt.list()), jt.subscribe((() => {
          Kt(jt.list())
        })))), [jt]), (0, dt.useEffect)((() => {
          jt.setCountWords((tt => bt("buildAFactory2Game:labelSiloCount", {
            count: nK(tt)
          })))
        }), [jt, bt]), (0, RK.jsx)("div", {
          className: "Baf2IslandLabels",
          children: qt.map((tt => -2 === tt.count ? null : (0, RK.jsx)(dI, {
            label: tt,
            bindRef: jt.bind(tt.key),
            countRef: jt.bindCount(tt.key),
            wordsRef: jt.bindCount(tt.key, "words")
          }, tt.key)))
        })
      })),
      KI = {
        read: () => !0,
        write: () => {}
      };

    function WI(tt) {
      return `${tt[0]},${tt[1]},${tt[2]}`
    }

    function DI(tt) {
      let [jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt] = tt;
      const It = void 0 === Vt || void 0 === pt ? function(tt) {
        return [Math.floor((tt - 1) / 2), 0]
      }(Kt) : [Vt, pt];
      return {
        kind: 0 === Qt ? "reactor" : "battery",
        box: gb([jt, bt, dt], qt, Kt, Wt, Dt, It),
        formed: 1 === Ct,
        level: Jt
      }
    }
    class aI {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI;
        this.guideSetting = tt, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = tt.read()
      }
      YB(tt) {
        var jt;
        const bt = new Map;
        for (const dt of tt.baf2RxPlanList) {
          const tt = DI(dt);
          bt.set(WI(tt.box.ctrl), tt)
        }
        this.plans = bt, this.layouts = new Map((null !== (jt = tt.baf2RxLayouts) && void 0 !== jt ? jt : []).map((tt => {
          let [jt, bt, dt, qt] = tt;
          return [WI([jt, bt, dt]), qt]
        }))), this.predicted.clear(), tt.baf2RxFormedAt && (this.formed = {
          ctrl: tt.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const dt of [...this.startersOff]) {
          const tt = bt.get(dt);
          tt && !tt.formed || this.startersOff.delete(dt)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((tt => this.planByKey(tt)))
      }
      planAt(tt) {
        return this.planByKey(WI(tt))
      }
      predictSize(tt, jt) {
        this.predicted.set(WI(tt), jt), this.changed()
      }
      unpredict(tt) {
        this.predicted.delete(WI(tt)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(tt) {
        var jt;
        const bt = WI(tt);
        return this.predicted.has(bt) ? null : null !== (jt = this.layouts.get(bt)) && void 0 !== jt ? jt : null
      }
      showsStarter(tt) {
        return !this.startersOff.has(WI(tt))
      }
      setStarter(tt, jt) {
        const bt = WI(tt);
        jt ? this.startersOff.delete(bt) : this.startersOff.add(bt), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(tt) {
        this.guide = tt, this.guideSetting.write(tt), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(tt) {
        const jt = this.plans.get(tt);
        if (!jt) return null;
        const bt = this.predicted.get(tt);
        return bt ? {
          ...jt,
          box: Eb(jt.box, jt.kind, bt[0], bt[1], bt[2])
        } : jt
      }
      changed() {
        this.version++;
        for (const tt of this.listeners) tt()
      }
    }
    var QI = bt(182);
    const CI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];

    function JI(tt, jt, bt, dt) {
      const qt = tt.length / 3;
      for (let Kt = 0; Kt < CI.length / 3; Kt++) tt.push(CI[3 * Kt] * dt[0] / 2 + bt[0], CI[3 * Kt + 1] * dt[1] / 2 + bt[1], CI[3 * Kt + 2] * dt[2] / 2 + bt[2]);
      for (let Kt = qt; Kt < qt + 24; Kt += 4) jt.push(Kt, Kt + 1, Kt + 2, Kt, Kt + 2, Kt + 3)
    }

    function VI(tt, jt, bt) {
      const dt = jt[0][0],
        qt = [],
        Kt = [];
      for (const [Wt, Dt] of jt) JI(qt, Kt, [Wt[0] - dt[0], Wt[1] - dt[1], Wt[2] - dt[2]], Dt);
      return tt.createGameMesh({
        positions: qt,
        indices: Kt
      }, bt, dt)
    }

    function pI(tt, jt) {
      const bt = tt.w - 2,
        dt = tt.d - 2;
      return 1 === function(tt, jt, bt, dt) {
        const [qt, Kt, Wt] = tt;
        if (Number(qt <= 2) + Number(Kt <= 2) + Number(Wt <= 2) >= 2) return function(tt, jt, bt) {
          return (tt + jt + bt) % 2 === 0 ? 1 : 3
        }(jt, bt, dt);
        const [Dt, Qt] = qt >= Kt && qt >= Wt ? [bt, dt] : Kt >= Wt ? [jt, dt] : [jt, bt];
        return Dt % 2 === 0 && Qt % 2 === 0 ? 1 : 3
      }([bt, tt.h - 2, dt], jt % bt, Math.floor(jt / (bt * dt)), Math.floor(jt / bt) % dt) ? "rod" : "channel"
    }

    function II(tt, jt, bt) {
      if ("reactor" !== tt.kind || tt.formed || !jt) return !1;
      const dt = Lb(tt.box);
      for (let qt = 0; qt < dt; qt++) {
        const tt = bt(qt);
        if (null !== tt && Hb(tt)) return !1
      }
      return !0
    }

    function TI(tt, jt, bt, dt, qt) {
      var Kt;
      let Wt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Dt = jd(tt.box, jt),
        Qt = Kd(tt.kind, Dt, bt);
      if ("wrong" === Qt || "blocked" === Qt) return "wrong";
      if (!qt) return null;
      if ("inside" === Dt && "reactor" === tt.kind && "Air" === cb(bt)) {
        if (null !== Wt) {
          var Ct;
          const bt = kJ[fJ(Wt, bd(tt.box, jt))];
          return bt && null !== (Ct = Ra(bt)) && void 0 !== Ct ? Ct : null
        }
        if (dt) return pI(tt.box, bd(tt.box, jt))
      }
      if ("missing" !== Qt) return null;
      const Jt = Wd(tt.kind, Dt);
      return null === Jt ? null : null !== (Kt = Ra(Jt)) && void 0 !== Kt ? Kt : null
    }
    const nI = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function oI(tt, jt, bt) {
      const dt = bt => {
        const dt = jt(Ab(tt.box, bt));
        return null !== dt && function(tt, jt) {
          return "reactor" !== tt.kind || jt !== fb(tt.box) && "inside" !== jd(tt.box, jt)
        }(tt, bt) && "ok" !== Kd(tt.kind, jd(tt.box, bt), dt)
      };
      if (bt) {
        const Kt = td(tt.box, [Math.floor(bt[0]), Math.floor(bt[1]), Math.floor(bt[2])]);
        if (Kt >= 0 && (dt(Kt) || (qt = Kt, "reactor" === tt.kind && "inside" === jd(tt.box, qt) && "Air" === jt(Ab(tt.box, qt))))) return Kt
      }
      var qt;
      const Kt = Lb(tt.box);
      for (let Wt = 0; Wt < Kt; Wt++)
        if (dt(Wt)) return Wt;
      return -1
    }

    function rI(tt, jt) {
      return Math.floor(jt / (tt.w * tt.d))
    }

    function iI(tt, jt, bt) {
      return bt >= 0 && rI(tt, jt) > rI(tt, bt)
    }

    function RI(tt, jt) {
      return jt >= 0 && tt.h >= 3 && rI(tt, jt) === tt.h - 1
    }

    function zI(tt) {
      const jt = cb(tt);
      return jt === ib || "Collider" === jt || "Laser" === jt || jt.startsWith("_Collider ")
    }

    function lI(tt, jt, bt, dt) {
      if (dt(tt)) return null;
      if (!nI.every((jt => {
          let [dt, qt, Kt] = jt;
          const Wt = bt([tt[0] + dt, tt[1] + qt, tt[2] + Kt]);
          return null !== Wt && !hb("reactor", Wt) && "reactor" !== sb(Wt)
        }))) return null;
      const qt = Zb("reactor").min,
        Kt = gb([tt[0], tt[1], tt[2]], function(tt, jt) {
          const bt = jt[0] - (tt[0] + .5),
            dt = jt[2] - (tt[2] + .5);
          return Math.abs(bt) >= Math.abs(dt) ? bt >= 0 ? 2 : 4 : dt >= 0 ? 1 : 3
        }(tt, jt), qt, qt, qt, Xb("reactor", qt)),
        Wt = fb(Kt);
      let Dt = !0;
      for (let Qt = 0; Qt < Lb(Kt) && Dt; Qt++) {
        if (Qt === Wt) continue;
        const tt = Ab(Kt, Qt),
          jt = bt(tt);
        Dt = !dt(tt) && (null === jt || !zI(jt))
      }
      return {
        box: Kt,
        fits: Dt
      }
    }
    const BI = ia,
      YI = "baf2Goal",
      NI = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      vI = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      OI = .4;

    function SI(tt, jt) {
      let [bt, dt, qt] = tt;
      const Kt = Oa([bt - .02, dt - .02, qt - .02], [bt + 1.02, dt + 1.02, qt + 1.02], .07);
      return jt && (Kt.push([
        [bt + .5, dt + 1 + .7, qt + .5],
        [.08, 1.4, .08]
      ]), Kt.push([
        [bt + .5, dt + 1 + 1.4 + .2, qt + .5],
        [OI, OI, OI]
      ])), Kt
    }

    function MI(tt, jt) {
      let [bt, dt, qt] = jt;
      return tt.isBlockInLoadedChunk(bt, dt, qt) ? tt.blockIdToBlockName(tt.getBlockId(bt, dt, qt)) : null
    }
    let HI = null;
    const cI = new Set;
    let sI = null;

    function mI(tt) {
      HI = tt;
      for (const jt of cI) jt(tt)
    }
    class eI {
      constructor(tt) {
        var jt;
        this.plans = tt, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (jt = tt => {
          var jt, bt;
          this.setGoal(null !== (jt = null === tt || void 0 === tt ? void 0 : tt.goal) && void 0 !== jt ? jt : null, null !== (bt = null === tt || void 0 === tt ? void 0 : tt.startsBattery) && void 0 !== bt && bt)
        }, sI ??= [mq.k.subscribe("setDirectionArrow", (tt => {
          let {
            id: jt,
            position: bt,
            text: dt
          } = tt;
          jt === YI && mI({
            goal: [Math.floor(bt[0]), Math.floor(bt[1]), Math.floor(bt[2])],
            startsBattery: JSON.stringify(null !== dt && void 0 !== dt ? dt : null).includes("arrowStartBattery")
          })
        })), mq.k.subscribe("clearDirectionArrow", (tt => {
          let {
            id: jt
          } = tt;
          null !== jt && jt !== YI || mI(null)
        }))], cI.add(jt), jt(HI), () => {
          cI.delete(jt)
        })
      }
      onAfterRender(tt, jt) {
        const bt = performance.now();
        if (this.cues.length > 0) {
          const jt = .55 + .45 * Math.sin(bt / 1100 * Math.PI * 2);
          for (const bt of this.cues) tt.setGameMesh(bt, {
            visibility: jt
          })
        }
        if (bt - this.lastCheckMs < 150) return;
        this.lastCheckMs = bt;
        const dt = this.plans.all().filter((tt => {
            const [bt, dt, qt] = tt.box.ctrl;
            return (!tt.formed || null !== this.plans.layoutOf(tt.box.ctrl)) && (bt - jt[0]) ** 2 + (dt - jt[1]) ** 2 + (qt - jt[2]) ** 2 <= 2304
          })),
          qt = function(tt, jt) {
            const bt = QI.e.VJ,
              dt = new Map;
            for (const Kt of jt) {
              const jt = Ab(Kt.box, 0),
                Wt = Ab(Kt.box, Lb(Kt.box) - 1),
                Dt = [Math.min(jt[0], Wt[0]), Math.min(jt[1], Wt[1]), Math.min(jt[2], Wt[2])].map((tt => Math.floor(tt / bt))),
                Qt = [Math.max(jt[0], Wt[0]), Math.max(jt[1], Wt[1]), Math.max(jt[2], Wt[2])].map((tt => Math.floor(tt / bt)));
              for (let bt = Dt[0]; bt <= Qt[0]; bt++)
                for (let jt = Dt[1]; jt <= Qt[1]; jt++)
                  for (let Kt = Dt[2]; Kt <= Qt[2]; Kt++) {
                    var qt;
                    dt.set(`${bt},${jt},${Kt}`, null !== (qt = tt.getChunkVersion(bt, jt, Kt)) && void 0 !== qt ? qt : -1)
                  }
            }
            return dt
          }(tt, dt);
        this.plans.getVersion() === this.storeVersion && (function(tt, jt) {
          if (tt.size !== jt.size) return !1;
          for (const [bt, dt] of tt)
            if (jt.get(bt) !== dt) return !1;
          return !0
        }(qt, this.chunkVersions) || bt - this.lastRescanMs < 600) || (this.lastRescanMs = bt, this.storeVersion = this.plans.getVersion(), this.chunkVersions = qt, this.redraw(tt, dt))
      }
      dispose(tt) {
        this.unwatch(), HI = null, this.clearMeshes(tt), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(tt, jt) {
        var bt;
        (null === tt || void 0 === tt ? void 0 : tt.join()) === (null === (bt = this.goal) || void 0 === bt ? void 0 : bt.join()) && jt === this.startsBattery || (this.goal = tt, this.startsBattery = jt, this.storeVersion = -1)
      }
      redraw(tt, jt) {
        const bt = jt => MI(tt, jt),
          dt = new Map,
          qt = [],
          Kt = this.plans.guideOn();
        for (const Ct of jt) {
          const tt = Kt && II(Ct, this.plans.showsStarter(Ct.box.ctrl), (tt => bt(Ab(Ct.box, tt)))),
            jt = "reactor" === Ct.kind ? this.plans.layoutOf(Ct.box.ctrl) : null,
            Wt = Kt && !Ct.formed ? oI(Ct, bt, this.goal) : -1;
          Wt >= 0 && qt.push([Ab(Ct.box, Wt), RI(Ct.box, Wt)]);
          const Dt = Lb(Ct.box);
          for (let qt = 0; qt < Dt; qt++) {
            const Dt = Ab(Ct.box, qt),
              Qt = bt(Dt),
              Jt = null === Qt ? null : TI(Ct, qt, Qt, tt, Kt, jt);
            if (null !== Jt) {
              const tt = "wrong" !== Jt && iI(Ct.box, qt, Wt),
                jt = tt ? `${Jt}Dim` : Jt;
              let bt = dt.get(jt);
              bt || (bt = {
                draw: {
                  ghost: Jt,
                  dim: tt
                },
                list: []
              }, dt.set(jt, bt)), bt.list.push(Dt)
            }
          }
        }
        if (Kt && this.startsBattery && this.goal) {
          const [tt, jt, qt] = this.goal, Kt = [];
          for (const [dt, Wt, Dt] of NI) {
            const Qt = [tt + dt, jt + Wt, qt + Dt];
            "Air" === bt(Qt) && Kt.push(Qt)
          }
          if (Kt.length > 0) {
            var Wt;
            const tt = null !== (Wt = dt.get("cell")) && void 0 !== Wt ? Wt : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            tt.list.push(...Kt), dt.set("cell", tt)
          }
        }
        const Dt = [...dt.keys()].sort(),
          Qt = [...Dt.map((tt => `${tt}:${dt.get(tt).list.join(";")}`)), `cue:${qt.join(";")}`].join("|");
        if (Qt !== this.shownKey) {
          this.shownKey = Qt, this.clearMeshes(tt);
          for (const jt of Dt) {
            const {
              draw: bt,
              list: qt
            } = dt.get(jt);
            this.meshes.push(this.build(tt, bt, qt))
          }
          for (const [jt, bt] of qt) this.cues.push(VI(tt, SI(jt, bt), vI))
        }
      }
      build(tt, jt, bt) {
        let {
          ghost: dt,
          dim: qt
        } = jt;
        const {
          size: Kt,
          colour: Wt,
          alpha: Dt
        } = BI[dt], Qt = bt[0], Ct = [], Jt = [];
        for (const [Vt, pt, It] of bt) JI(Ct, Jt, [Vt - Qt[0] + .5, pt - Qt[1] + .5, It - Qt[2] + .5], [Kt, Kt, Kt]);
        return tt.createGameMesh({
          positions: Ct,
          indices: Jt
        }, {
          rgb: Wt,
          alpha: Dt * (qt ? .3 : 1)
        }, Qt)
      }
      clearMeshes(tt) {
        for (const jt of [...this.meshes, ...this.cues]) tt.disposeGameMesh(jt);
        this.meshes = [], this.cues = []
      }
    }
    const UI = [.56, .83, 1],
      GI = [1, .3, .25];
    class xI {
      constructor(tt) {
        this.plans = tt, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(tt, jt, bt) {
        var dt;
        const qt = performance.now();
        if (qt - this.lastCheckMs < 150) return;
        this.lastCheckMs = qt;
        const Kt = jt => MI(tt, jt),
          Wt = null === (dt = tt.Ndt(jt)) || void 0 === dt ? void 0 : dt.name,
          Dt = Wt && "Reactor Frame" === cb(Wt) ? tt.getTargetedBlock() : null,
          Qt = Dt ? [Dt.Wn[0], Dt.Wn[1], Dt.Wn[2]] : null,
          Ct = null !== Qt && "Air" === Kt(Qt) && Qt.every(((tt, jt) => Math.abs(tt + .5 - bt[jt]) <= 8)) ? lI(Qt, bt, Kt, (tt => this.inPlan(tt))) : null,
          Jt = Ct ? `${Ct.box.ctrl.join()}|${Ct.box.rot}|${Ct.fits}` : "";
        Jt !== this.shownKey && this.show(tt, Jt, Ct)
      }
      dispose(tt) {
        this.clear(tt), this.shownKey = ""
      }
      inPlan(tt) {
        return this.plans.all().some((jt => td(jt.box, tt) >= 0))
      }
      show(tt, jt, bt) {
        if (this.clear(tt), this.shownKey = jt, !bt) return;
        const {
          box: dt,
          fits: qt
        } = bt, Kt = qt ? UI : GI, {
          lo: Wt,
          hi: Dt
        } = va(dt);
        this.meshes.push(VI(tt, Oa(Wt, Dt, .05), {
          rgb: Kt,
          alpha: 1
        }));
        const Qt = [],
          Ct = Ab(dt, 0)[1];
        for (let Jt = 0; Jt < dt.w * dt.d; Jt++) {
          const [tt, , jt] = Ab(dt, Jt);
          Qt.push([
            [tt + .5, Ct + .02 + .01, jt + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push(VI(tt, Qt, {
          rgb: Kt,
          alpha: .25
        }))
      }
      clear(tt) {
        for (const jt of this.meshes) tt.disposeGameMesh(jt);
        this.meshes = []
      }
    }
    const hI = "buildAFactory2Game:";

    function ZI(tt, jt, bt) {
      const dt = tt => {
          const [bt, dt, qt] = tt.box.ctrl;
          return bt === jt[0] && dt === jt[1] && qt === jt[2]
        },
        qt = tt.find((tt => dt(tt) || td(tt.box, jt) >= 0));
      if (!qt) return null;
      const Kt = function(tt, jt, bt) {
        const {
          w: dt,
          h: qt,
          d: Kt
        } = tt.box, Wt = "reactor" === tt.kind ? `${hI}rxTitle` : `${hI}batTitle`;
        if (tt.formed) return {
          key: `${hI}lookPlanFormed`,
          kindKey: Wt,
          w: dt,
          h: qt,
          d: Kt,
          count: 0
        };
        let Dt = 0,
          Qt = 0;
        for (let Jt = 0; Jt < Lb(tt.box); Jt++) {
          const jt = bt(Ab(tt.box, Jt)),
            dt = null === jt ? "ok" : Kd(tt.kind, jd(tt.box, Jt), jt);
          Dt += "missing" === dt ? 1 : 0, Qt += "wrong" === dt || "blocked" === dt ? 1 : 0
        }
        const Ct = function(tt, jt, bt) {
          if (jt < 0 || null === bt) return;
          const dt = jd(tt.box, jt),
            qt = Kd(tt.kind, dt, bt);
          return "blocked" === qt ? `${hI}lookWhy_blocked` : "wrong" === qt ? "ctrl" === dt ? `${hI}lookWhy_ctrl` : `${hI}lookWhy_reactor_${dt}` : void 0
        }(tt, td(tt.box, jt), bt([jt[0], jt[1], jt[2]]));
        if (Dt > 0) return {
          key: `${hI}lookPlanToBuild`,
          kindKey: Wt,
          w: dt,
          h: qt,
          d: Kt,
          count: Dt,
          why: Ct
        };
        if (Qt > 0) return {
          key: `${hI}lookPlanTakeOut`,
          kindKey: Wt,
          w: dt,
          h: qt,
          d: Kt,
          count: Qt,
          why: Ct
        };
        return {
          key: "reactor" === tt.kind ? `${hI}lookPlanNoRods` : `${hI}lookPlanDone`,
          kindKey: Wt,
          w: dt,
          h: qt,
          d: Kt,
          count: 0
        }
      }(qt, jt, bt);
      return "reactor" === qt.kind && dt(qt) ? {
        ...Kt,
        ctrl: !0
      } : Kt
    }

    function PI(tt, jt) {
      return tt === jt || null !== tt && null !== jt && tt.key === jt.key && tt.kindKey === jt.kindKey && tt.w === jt.w && tt.h === jt.h && tt.d === jt.d && tt.count === jt.count && tt.why === jt.why && tt.ctrl === jt.ctrl
    }

    function uI() {
      return performance.now()
    }
    class gI {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uI;
        this.ticket = tt, this.sent = jt, this.backstopMs = bt, this.now = dt, this.queuedAt = void 0, this.queuedAt = dt()
      }
      answered() {
        const tt = this.now(),
          jt = this.sent.leftAt(this.ticket);
        return null !== jt && tt - jt > 4e3 || tt - this.queuedAt > this.backstopMs
      }
      age() {
        return this.now() - this.queuedAt
      }
    }
    class XI {
      constructor() {
        this.echoes = []
      }
      add(tt) {
        this.echoes = this.echoes.filter((tt => !tt.answered())), this.echoes.push(tt)
      }
      answered() {
        var tt, jt;
        return null === (tt = null === (jt = this.echoes.at(-1)) || void 0 === jt ? void 0 : jt.answered()) || void 0 === tt || tt
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((tt => tt.answered()))
      }
      age() {
        var tt, jt;
        return null !== (tt = null === (jt = this.echoes.at(-1)) || void 0 === jt ? void 0 : jt.age()) && void 0 !== tt ? tt : null
      }
      clear() {
        this.echoes = []
      }
    }
    class EI {
      constructor(tt) {
        this.send = tt, this.value = null, this.sent = null, this.echoes = new XI, this.down = !1, this.timer = null
      }
      shown(tt) {
        return null === this.value ? tt : this.down || this.value !== this.sent ? this.value : tt === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), tt) : this.value
      }
      pendingFor(tt) {
        return null !== this.value && this.value === this.sent && tt !== this.value ? this.echoes.age() : null
      }
      assume(tt, jt) {
        this.disarm(), this.down = !1, this.value = tt, this.sent = tt, this.echoes.clear(), this.echoes.add(jt)
      }
      press() {
        this.down = !0
      }
      drag(tt) {
        this.value = tt, this.arm(this.down ? 1e3 : 400)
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
      arm(tt) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), tt)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class FI {
      constructor() {
        this.pending = new Map
      }
      set(tt, jt, bt) {
        var dt;
        const qt = null !== (dt = this.pending.get(tt)) && void 0 !== dt ? dt : {
          on: jt,
          echoes: new XI
        };
        qt.on = jt, qt.echoes.add(bt), this.pending.set(tt, qt)
      }
      shown(tt) {
        let jt = tt;
        for (const [bt, {
            on: dt,
            echoes: qt
          }] of this.pending) 0 !== (tt & bt) === dt && qt.agreeCounts() || qt.answered() ? this.pending.delete(bt) : jt = dt ? jt | bt : jt & ~bt;
        return jt
      }
      pendingMask() {
        let tt = 0;
        for (const jt of this.pending.keys()) tt |= jt;
        return tt
      }
      pendingFor(tt) {
        let jt = null;
        for (const [dt, {
            on: qt,
            echoes: Kt
          }] of this.pending) {
          if (void 0 !== tt && 0 !== (tt & dt) === qt) continue;
          const Wt = Kt.age();
          var bt;
          if (null !== Wt) jt = Math.max(null !== (bt = jt) && void 0 !== bt ? bt : 0, Wt)
        }
        return jt
      }
      clear() {
        this.pending.clear()
      }
    }
    class yI {
      constructor() {
        this.dims = null, this.echoes = new XI, this.unmet = null
      }
      shown(tt) {
        var jt;
        return this.dims && (LI(this.dims, tt) && this.echoes.agreeCounts() || this.echoes.answered()) && (LI(this.dims, tt) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (jt = this.dims) && void 0 !== jt ? jt : tt
      }
      takeUnmet() {
        const tt = this.unmet;
        return this.unmet = null, tt
      }
      set(tt, jt) {
        this.dims = tt, this.echoes.add(jt)
      }
      pendingFor(tt) {
        return null === this.dims || tt && LI(this.dims, tt) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function LI(tt, jt) {
      return tt[0] === jt[0] && tt[1] === jt[1] && tt[2] === jt[2]
    }
    class kI {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uI;
        this.now = tt, this.taps = new Map
      }
      tap(tt, jt, bt) {
        return !this.busy(tt) && (this.taps.set(tt, {
          at: this.now(),
          done: jt
        }), bt(), !0)
      }
      settle(tt) {
        for (const [jt, bt] of [...this.taps]) bt.done(tt) && this.taps.delete(jt)
      }
      busy(tt) {
        const jt = this.taps.get(tt);
        return !!jt && (!(this.now() - jt.at >= 3e3) || (this.taps.delete(tt), !1))
      }
      busyIds() {
        const tt = new Set;
        for (const jt of [...this.taps.keys()]) this.busy(jt) && tt.add(jt);
        return tt
      }
      clear() {
        this.taps.clear()
      }
    }

    function fI(tt) {
      return {
        send: jt => tt.track(jt),
        sendUrgent: (jt, bt) => tt.track(jt, {
          urgent: !0,
          supersedes: bt
        }),
        leftAt: jt => tt.leftAt(jt),
        holdReserve: () => tt.holdUrgentReserve(),
        answerMs: SW
      }
    }

    function wI() {
      return performance.now()
    }

    function AI(tt) {
      const jt = tt.baf2RxNeed.map((tt => {
        let [jt, bt] = tt;
        return [jt, bt]
      }));
      return JSON.stringify([tt.baf2RxFormed, jt, tt.baf2RxBad, tt.baf2RxCells])
    }

    function tT(tt, jt) {
      const bt = 0 !== (jt & pj),
        dt = 0 !== (tt.baf2RxFlags & pj);
      return !bt || dt || "running" !== tt.baf2RxState && "idle" !== tt.baf2RxState ? !bt && dt && "scram" === tt.baf2RxState && tt.baf2RxFuel > 0 ? "idle" : tt.baf2RxState : "scram"
    }

    function jT(tt) {
      return JSON.stringify([tt.baf2BatFormed, tt.baf2BatNeed, tt.baf2BatBad])
    }

    function bT(tt) {
      return tt.join(",")
    }
    class dT {
      constructor() {
        this.listeners = new Set
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class qT {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(tt, jt) {
        this.lastAt = tt, this.lastUntil = tt + jt
      }
      answered(tt) {
        return this.lastAt >= tt || tt < this.lastUntil
      }
    }
    class KT {
      constructor(tt, jt) {
        this.link = tt, this.now = jt, this.hold = new yI, this.picked = null, this.notTaken = null
      }
      shown(tt) {
        const jt = this.hold.shown(tt);
        if (this.hold.takeUnmet() && this.picked) {
          var bt;
          const {
            plans: jt,
            ctrl: dt,
            at: qt
          } = this.picked;
          this.picked = null, jt.unpredict(dt), null === (bt = this.notTaken) || void 0 === bt || bt.call(this, tt, qt)
        }
        return jt
      }
      pendingFor(tt) {
        return this.hold.pendingFor(tt)
      }
      ap(tt, jt, bt) {
        tt.predictSize(jt, bt), this.picked = {
          plans: tt,
          ctrl: jt,
          at: this.now()
        };
        const dt = this.link.send(Vj(jt, "plan", ...bt));
        this.hold.set(bt, new gI(dt, this.link, this.link.answerMs, this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class WT {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wI;
        this.plans = tt, this.readInterior = jt, this.link = bt, this.now = dt, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new FI, this.throttle = void 0, this.oneShots = void 0, this.listeners = new dT, this.redraw = null, this.releaseReserve = null, this.size = new KT(bt, dt), this.oneShots = new kI(dt), this.throttle = new EI((tt => this.echo(this.link.send(this.command("throttle", tt)))))
      }
      set(tt) {
        !tt.baf2RxOpen && this.raw && bT(this.raw.baf2RxAt) === bT(tt.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(tt), this.kC(tt)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(tt) {
        this.size.notTaken = tt
      }
      resize(tt) {
        this.raw && (this.size.ap(this.plans, this.raw.baf2RxAt, tt), this.kC(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const tt = this.raw.baf2RxAt;
        this.plans.setStarter(tt, !this.plans.showsStarter(tt)), this.kC(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.kC(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.kC(this.raw)
      }
      send(tt) {
        if (this.raw) {
          for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
          this.link.send(this.command(tt, ...bt))
        }
      }
      tap(tt, jt) {
        this.raw && this.oneShots.tap(tt, function(tt, jt) {
          if ("start" === tt) return tt => 0 === (tt.baf2RxFlags & pj);
          if ("odConfirm" === tt) return tt => 0 !== (tt.baf2RxFlags & Ij);
          const bt = AI(jt);
          return tt => AI(tt) !== bt
        }(tt, this.raw), jt) && ("start" === tt && (this.startedAt = this.now()), this.kC(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(pj, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(tt, jt) {
        if (!this.raw) return;
        const bt = tt === pj ? this.command(jt ? "scram" : "start") : this.command("od", jt ? 1 : 0),
          dt = jt && tt === pj,
          qt = `${Jj} ${this.raw.baf2RxAt.join(" ")} `,
          Kt = this.echo(dt ? this.link.sendUrgent(bt, (tt => {
            const jt = tt.startsWith(qt) ? tt.slice(qt.length).split(" ")[0] : null;
            return "throttle" === jt || "start" === jt
          })) : this.link.send(bt));
        this.flags.set(tt, jt, Kt), dt && this.throttle.assume(0, Kt), this.kC(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(tt) {
        this.throttle.drag(tt), this.raw && this.kC(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.kC(this.raw)
      }
      subscribe(tt) {
        return this.listeners.subscribe(tt)
      }
      opened() {
        this.releaseReserve ??= this.link.holdReserve()
      }
      closed() {
        var tt;
        this.throttle.release(), null === (tt = this.releaseReserve) || void 0 === tt || tt.call(this), this.releaseReserve = null
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      command(tt) {
        for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
        return Vj(this.raw.baf2RxAt, tt, ...bt)
      }
      echo(tt) {
        return new gI(tt, this.link, this.link.answerMs, this.now)
      }
      kC(tt) {
        var jt;
        this.raw = tt;
        const bt = this.flags.shown(tt.baf2RxFlags),
          dt = {
            ...tt,
            baf2RxFlags: bt,
            baf2RxTarget: this.throttle.shown(tt.baf2RxTarget),
            baf2RxState: tT(tt, bt)
          },
          qt = this.size.shown(dt.baf2RxDims),
          Kt = this.throttle.pendingFor(),
          Wt = [this.throttle.pendingFor(tt.baf2RxTarget), this.flags.pendingFor(tt.baf2RxFlags), this.size.pendingFor(tt.baf2RxDims)].filter((tt => null !== tt)),
          Dt = Wt.length > 0 ? Math.max(...Wt) : null,
          Qt = this.oneShots.busyIds(),
          Ct = dt.baf2RxAt;
        let Jt, Vt, pt = null,
          It = [Math.max(0, qt[0] - 2), Math.max(0, qt[1] - 2), Math.max(0, qt[2] - 2)];
        if (dt.baf2RxFormed) {
          const [tt, jt, bt] = dt.baf2RxDims;
          It = [Math.max(0, tt - 2), Math.max(0, jt - 2), Math.max(0, bt - 2)], Jt = Array.from(dt.baf2RxCells, Number), Vt = `${It.join(",")}:${dt.baf2RxCells}`
        } else {
          var Tt;
          const tt = null === (Tt = this.plans.planAt(Ct)) || void 0 === Tt ? void 0 : Tt.box,
            jt = tt ? Eb(tt, "reactor", ...qt) : gb(Ct, 1, ...qt, Xb("reactor", qt[0])),
            bt = this.readInterior(jt);
          pt = LD(It, bt), Jt = bt, Vt = `${It.join(",")}:${bt.join("")}`
        }(null === (jt = this.looksOf) || void 0 === jt ? void 0 : jt.key) !== Vt && (this.looksOf = {
          key: Vt,
          looks: ja(It, Jt)
        }), this.view = {
          status: dt,
          dims: qt,
          plan: pt,
          inner: It,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(Ct),
          odConfirmed: this.odConfirmed || 0 !== (dt.baf2RxFlags & Rj),
          guide: this.plans.guideOn(),
          throttlePending: null !== Kt,
          pendingFlags: this.flags.pendingMask(),
          waiting: null !== Dt && Dt >= 5e3,
          busy: Qt,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (null !== Dt || Qt.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.kC(this.raw)
        }), 250))
      }
    }
    class DT {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wI;
        this.plans = tt, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new dT, this.redraw = null, this.size = new KT(jt, bt), this.oneShots = new kI(bt)
      }
      set(tt) {
        !tt.baf2BatOpen && this.view && bT(this.view.status.baf2BatAt) === bT(tt.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(tt), this.kC(tt)
      }
      tap(tt, jt) {
        if (!this.view) return;
        const bt = jT(this.view.status);
        this.oneShots.tap(tt, (tt => jT(tt) !== bt), jt) && this.kC(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(tt) {
        this.size.notTaken = tt
      }
      resize(tt) {
        this.view && (this.size.ap(this.plans, this.view.status.baf2BatAt, tt), this.kC(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.kC(this.view.status)
      }
      subscribe(tt) {
        return this.listeners.subscribe(tt)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      kC(tt) {
        const jt = this.size.shown(tt.baf2BatDims),
          bt = this.oneShots.busyIds();
        this.view = {
          status: tt,
          dims: jt,
          EJ: Ta(jt, tt.baf2BatDims) ? tt.baf2BatCapacity : qa(...jt),
          guide: this.plans.guideOn(),
          busy: bt
        }, this.listeners.notify(), bt.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.kC(this.view.status)
        }), 250))
      }
    }
    const aT = "buildAFactory2Game:";

    function QT() {
      var tt;
      const jt = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!jt) return null;
      const bt = jt.querySelector(".ExitButton");
      return function(tt, jt) {
        const bt = jt ? jt.left - 8 : tt.right;
        return {
          left: tt.left,
          top: tt.top,
          width: Math.max(0, bt - tt.left),
          height: tt.height
        }
      }(jt.getBoundingClientRect(), null !== (tt = null === bt || void 0 === bt ? void 0 : bt.getBoundingClientRect()) && void 0 !== tt ? tt : null)
    }
    const CT = (0, dt.memo)((function(tt) {
      let {
        store: jt
      } = tt;
      const {
        t: bt
      } = (0, Oq.J)(), [qt, Kt] = (0, dt.useState)((() => jt.get())), [Wt, Dt] = (0, dt.useState)((() => performance.now()));
      (0, dt.useEffect)((() => (Kt(jt.get()), jt.subscribe((() => {
        Kt(jt.get()), Dt(performance.now())
      })))), [jt]);
      const {
        alarm: Qt,
        boomAt: Ct
      } = qt, Jt = null !== Qt && null !== Qt.secs, [Vt, pt] = (0, dt.useState)(null);
      (0, dt.useEffect)((() => {
        if (!Jt) return;
        pt(QT());
        const tt = setInterval((() => {
          Dt(performance.now()), pt(QT())
        }), 250);
        return () => {
          clearInterval(tt)
        }
      }), [Jt]);
      const [It, Tt] = (0, dt.useState)(!1);
      return (0, dt.useEffect)((() => {
        if (Ct === -1 / 0) return;
        Tt(!0);
        const tt = setTimeout((() => {
          Tt(!1)
        }), 1300);
        return () => {
          clearTimeout(tt)
        }
      }), [Ct]), (0, RK.jsxs)(RK.Fragment, {
        children: [null !== Qt && (0, RK.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: bt(Qt.hot ? `${aT}rxAlarmSiren` : `${aT}rxAlarmDamaged`, {
            amount: String(Qt.damage)
          })
        }), null !== Qt && null !== Qt.secs && (0, RK.jsx)("div", {
          className: Vt ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== Vt && void 0 !== Vt ? Vt : void 0,
          "aria-live": "assertive",
          children: bt(`${aT}rxAlarmCountdown`, {
            amount: String((nt = Qt.secs, ot = Wt - Qt.receivedAt, Math.max(1, Math.ceil(nt - ot / 1e3))))
          })
        }), It && (0, RK.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var nt, ot
    }));
    class JT {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      YB(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const bt = tt.baf2RxAlarmAt.join(",");
        let dt = this.snapshot.boomAt;
        if (tt.baf2RxAlarmBoom) this.byReactor.delete(bt), dt = jt;
        else if (tt.baf2RxAlarmDamage <= 0) this.byReactor.delete(bt);
        else {
          var qt;
          this.byReactor.set(bt, {
            damage: tt.baf2RxAlarmDamage,
            secs: null !== (qt = tt.baf2RxAlarmSecs) && void 0 !== qt ? qt : null,
            hot: !0 === tt.baf2RxAlarmHot,
            receivedAt: jt
          })
        }
        this.kC(dt)
      }
      retain(tt) {
        let jt = !1;
        for (const bt of [...this.byReactor.keys()]) tt.has(bt) || (this.byReactor.delete(bt), jt = !0);
        jt && this.kC(this.snapshot.boomAt)
      }
      has(tt) {
        return this.byReactor.has(tt)
      }
      get() {
        return this.snapshot
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      kC(tt) {
        let jt = null;
        for (const bt of this.byReactor.values())(!jt || bt.damage > jt.damage) && (jt = bt);
        this.snapshot = {
          alarm: jt,
          boomAt: tt
        };
        for (const bt of this.listeners) bt()
      }
    }
    const VT = {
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

    function pT(tt) {
      return [tt[0], tt[1], tt[2]]
    }

    function IT(tt) {
      return `${tt[0]},${tt[1]},${tt[2]}`
    }
    class TT {
      constructor(tt) {
        if (this.plans = tt, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var tt;
            return {
              active: this.glows.flatMap((tt => {
                let {
                  record: jt
                } = tt;
                return jt ? [jt] : []
              })),
              log: [...null !== (tt = this.devLog) && void 0 !== tt ? tt : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var tt;
        return null !== (tt = this.devLog) && void 0 !== tt ? tt : []
      }
      check(tt, jt, bt) {
        const dt = new Set(jt.map((tt => IT(tt.box.ctrl))));
        for (const Wt of function(tt, jt) {
            const bt = [],
              dt = new Map(tt);
            tt.clear();
            for (const qt of jt) {
              const jt = WI(qt.box.ctrl),
                Kt = qt.formed ? qt.level : 0;
              tt.set(jt, Kt), Kt > 0 && 0 === dt.get(jt) && bt.push(qt)
            }
            return bt
          }(this.levels, this.plans.all())) dt.has(IT(Wt.box.ctrl)) && this.show(tt, Wt, "on", bt);
        const qt = this.plans.lastFormed();
        if (null === qt || qt.receivedAt <= this.flashedAt) return null;
        this.flashedAt = qt.receivedAt;
        const Kt = function(tt, jt) {
          var bt;
          const dt = WI(tt);
          return null !== (bt = jt.find((tt => WI(tt.box.ctrl) === dt))) && void 0 !== bt ? bt : null
        }(qt.ctrl, jt);
        return Kt && this.show(tt, Kt, "formed", bt), Kt
      }
      fade(tt, jt) {
        0 !== this.glows.length && (this.glows = this.glows.filter((bt => {
          let {
            mesh: dt,
            glow: qt,
            startMs: Kt,
            record: Wt
          } = bt;
          const Dt = (jt - Kt) / VT[qt].ms;
          return Dt >= 1 ? (tt.disposeGameMesh(dt), Wt && (Wt.endMs = jt), !1) : (tt.setGameMesh(dt, {
            visibility: "formed" === qt ? 1 - Dt : Math.sin(Math.PI * Dt)
          }), !0)
        })))
      }
      dispose(tt) {
        for (const {
            mesh: bt
          }
          of this.glows) tt.disposeGameMesh(bt);
        this.glows = [], this.levels.clear();
        const jt = "undefined" !== typeof window ? window : null;
        (null === jt || void 0 === jt ? void 0 : jt.baf2Glows) === this.devAccessor && delete jt.baf2Glows
      }
      show(tt, jt, bt, dt) {
        const {
          lo: qt,
          hi: Kt
        } = va(jt.box);
        let Wt = null;
        this.devLog && (Wt = {
          glow: bt,
          ctrl: pT(jt.box.ctrl),
          lo: pT(qt),
          hi: pT(Kt),
          startMs: dt,
          endMs: null
        }, this.devLog.push(Wt), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(tt, bt, Oa(qt, Kt, VT[bt].thick)),
          glow: bt,
          startMs: dt,
          record: Wt
        })
      }
      build(tt, jt, bt) {
        const dt = VI(tt, bt, {
          rgb: VT[jt].colour,
          alpha: 1
        });
        return tt.setGameMesh(dt, {
          visibility: 0
        }), dt
      }
    }
    const nT = 1 / .6,
      oT = {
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
        blendMode: MD.f.Standard,
        soft: !0
      },
      rT = {
        ...oT,
        size: [.25, .4],
        count: 2
      };

    function iT(tt) {
      return {
        colours: [tt, tt],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: MD.f.Add,
        soft: !1
      }
    }
    const RT = iT([150, 225, 255]),
      zT = iT([185, 145, 255]),
      lT = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function BT(tt) {
      const jt = ej[tt];
      return null === jt.fuelSlot || Kb(jt) ? lT.includes(tt) ? zT : RT : oT
    }
    const YT = {
        kind: "smokePuff"
      },
      NT = [.2, .025, .2];

    function vT(tt, jt) {
      const [
        [bt, dt, qt],
        [Kt, Wt, Dt]
      ] = tt.colours;
      return {
        texture: tt.soft ? YT : "square_particle",
        EJ: jt,
        minLifeTime: tt.life[0] / nT,
        maxLifeTime: tt.life[1] / nT,
        minEmitPower: tt.power[0] * nT,
        maxEmitPower: tt.power[1] * nT,
        minSize: tt.size[0],
        maxSize: tt.size[1],
        emitRate: 0,
        gravity: [0, tt.lift * nT * nT, 0],
        dir1: [-tt.spread, 1, -tt.spread],
        dir2: [tt.spread, 1, tt.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [bt, dt, qt, tt.alpha],
          maxColor: [Kt, Wt, Dt, tt.alpha]
        }, {
          timeFraction: 1,
          minColor: [bt, dt, qt, 0],
          maxColor: [Kt, Wt, Dt, 0]
        }],
        blendMode: tt.blendMode
      }
    }
    class OT {
      constructor(tt) {
        this.fixed = tt, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(tt, jt, bt) {
        var dt;
        if (bt === this.lastFrame) return !1;
        this.lastFrame = bt;
        const qt = this.at;
        qt[0] = jt[0] + .5, qt[1] = jt[1] + 1.025, qt[2] = jt[2] + .5;
        const Kt = null !== (dt = this.fixed) && void 0 !== dt ? dt : Dt() ? rT : oT;
        let Wt = this.particles.get(Kt);
        return Wt || (Wt = tt.createParticles(function(tt) {
          return vT(tt, Math.ceil(12 * tt.count * tt.life[1]) + tt.count)
        }(Kt), {
          pos: qt,
          half: NT
        }), this.particles.set(Kt, Wt)), Wt.moveTo(qt), Wt.emit(Kt.count), !0
      }
      dispose() {
        for (const tt of this.particles.values()) tt.stop();
        this.particles.clear()
      }
    }
    class ST {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(tt) {
        this.indexed = !0;
        for (const jt of Sj) {
          const bt = BT(jt);
          for (let dt = 1; dt <= 4; dt++) {
            const qt = tt.blockNameToBlockId(`${jt}|meta|rot${dt}|Running`, !0);
            if (null === qt) continue;
            let Kt = this.pufferIndexByStyle.get(bt);
            void 0 === Kt && (Kt = this.pufferList.push(new OT(bt === oT ? null : bt)) - 1, this.pufferIndexByStyle.set(bt, Kt)), this.pufferIndexById[qt] = Kt + 1
          }
        }
      }
      onAfterRender(tt, jt) {
        this.indexed || this.index(tt);
        const bt = performance.now(),
          dt = 0 === this.lastMs ? 0 : Math.min(bt - this.lastMs, 250) / 1e3;
        this.lastMs = bt, this.frame++, tt.particlesEnabled() ? (this.scan(tt, jt), this.puff(tt, dt)) : this.sources = []
      }
      dispose() {
        for (const tt of this.pufferList) tt.dispose();
        this.sources = [], this.found = []
      }
      scan(tt, jt) {
        0 === this.scanRow && (this.origin = [Math.floor(jt[0]) - 12, Math.floor(jt[1]) - 6, Math.floor(jt[2]) - 12]);
        const bt = Math.min(this.scanRow + 16, 325),
          [dt, qt, Kt] = this.origin,
          Wt = this.hits;
        Wt.length = 0;
        for (let Dt = this.scanRow; Dt < bt; Dt++) {
          const jt = dt + Dt % 25,
            bt = qt + Math.floor(Dt / 25);
          tt.scanBlocks(jt, bt, Kt, jt + 1, bt + 1, Kt + 25, this.pufferIndexById, Wt)
        }
        for (let Dt = 0; Dt < Wt.length; Dt += 4) {
          const tt = Wt[Dt + 3];
          this.found.push({
            pos: [Wt[Dt], Wt[Dt + 1], Wt[Dt + 2]],
            WD: tt,
            puffer: this.pufferList[this.pufferIndexById[tt] - 1]
          })
        }
        this.scanRow = bt, 325 === bt && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(tt, jt) {
        const bt = this.sources.length;
        if (0 !== bt) {
          this.budget = Math.min(this.budget + Math.min(bt / 1.2, 12) * jt, 2);
          for (let jt = 0; jt < bt && this.budget >= 1; jt++) {
            const jt = this.sources[this.cursor % bt];
            this.cursor = (this.cursor + 1) % bt, tt.getBlockId(jt.pos[0], jt.pos[1], jt.pos[2]) === jt.WD && (jt.puffer.puff(tt, jt.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const MT = {
        ...iT([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      HT = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function cT(tt) {
      return 0 === tt.spots.length ? 0 : Math.min(1 * tt.level, 4)
    }

    function sT(tt) {
      return 0 === tt.glass.length ? 0 : Math.min(.75 * tt.level, 3)
    }

    function mT(tt) {
      return `${tt.ctrl.join(",")}:${tt.rot}:${tt.cu},${tt.cv}:${tt.w},${tt.h},${tt.d}`
    }

    function eT(tt, jt) {
      const bt = jt.w - 2,
        dt = jt.h - 2,
        qt = jt.d - 2,
        Kt = [];
      for (let Wt = 0; Wt < bt * dt * qt; Wt++) {
        const Dt = Wt % bt,
          Qt = Math.floor(Wt / bt) % qt,
          Ct = Math.floor(Wt / (bt * qt));
        if (Dt > 0 && Dt < bt - 1 && Qt > 0 && Qt < qt - 1 && Ct > 0 && Ct < dt - 1) continue;
        const Jt = Ab(jt, dd(jt, Wt)),
          Vt = MI(tt, Jt);
        if (null !== Vt && "Fuel Rod" === cb(Vt))
          for (const jt of HT) {
            const bt = [Jt[0] + jt[0], Jt[1] + jt[1], Jt[2] + jt[2]];
            GT(tt, bt) && Kt.push(xT(bt, jt))
          }
      }
      return Kt
    }

    function UT(tt, jt) {
      const {
        lo: bt,
        hi: dt
      } = va(jt), qt = [];
      for (let Kt = bt[0]; Kt < dt[0]; Kt++)
        for (let jt = bt[1]; jt < dt[1]; jt++) {
          const Wt = Kt === bt[0] || Kt === dt[0] - 1 || jt === bt[1] || jt === dt[1] - 1 ? 1 : Math.max(1, dt[2] - 1 - bt[2]);
          for (let Dt = bt[2]; Dt < dt[2]; Dt += Wt) {
            const Wt = [Kt, jt, Dt];
            if (!GT(tt, Wt)) continue;
            const Qt = Kt === bt[0] ? HT[1] : Kt === dt[0] - 1 ? HT[0] : Dt === bt[2] ? HT[5] : Dt === dt[2] - 1 ? HT[4] : jt === bt[1] ? HT[3] : HT[2];
            qt.push(xT(Wt, Qt))
          }
        }
      return qt
    }

    function GT(tt, jt) {
      const bt = MI(tt, jt);
      return null !== bt && "Reactor Glass" === cb(bt)
    }

    function xT(tt, jt) {
      return [
        [tt[0] + .5 + .55 * jt[0], tt[1] + .5 + .55 * jt[1], tt[2] + .5 + .55 * jt[2]],
        [0 === jt[0] ? .4 : .02, 0 === jt[1] ? .4 : .02, 0 === jt[2] ? .4 : .02]
      ]
    }
    class hT {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(tt, jt, bt, dt) {
        const qt = [],
          Kt = new Set;
        for (const Ct of jt) {
          var Wt, Dt, Qt;
          const {
            box: jt
          } = Ct;
          if ("reactor" !== Ct.kind || Ct.level <= 0 || (jt.ctrl[0] - bt[0]) ** 2 + (jt.ctrl[1] - bt[1]) ** 2 + (jt.ctrl[2] - bt[2]) ** 2 > 576) continue;
          const Jt = mT(jt);
          Kt.add(Jt);
          let Vt = this.spots.get(Jt);
          if ((!Vt || dt - Vt.at > 3e3) && (Vt = {
              at: dt,
              spots: eT(tt, jt),
              glass: UT(tt, jt)
            }, this.spots.set(Jt, Vt)), 0 === Vt.spots.length && 0 === Vt.glass.length) continue;
          const pt = this.sparking.find((tt => tt.key === Jt));
          qt.push({
            key: Jt,
            level: Ct.level,
            spots: Vt.spots,
            glass: Vt.glass,
            budget: null !== (Wt = null === pt || void 0 === pt ? void 0 : pt.budget) && void 0 !== Wt ? Wt : 0,
            cursor: null !== (Dt = null === pt || void 0 === pt ? void 0 : pt.cursor) && void 0 !== Dt ? Dt : 0,
            glassBudget: null !== (Qt = null === pt || void 0 === pt ? void 0 : pt.glassBudget) && void 0 !== Qt ? Qt : 0
          })
        }
        for (const Ct of this.spots.keys()) Kt.has(Ct) || this.spots.delete(Ct);
        this.sparking = qt
      }
      emit(tt, jt, bt) {
        var dt;
        if (0 === this.sparking.length || !tt.particlesEnabled() || bt === this.lastFrame) return;
        this.lastFrame = bt;
        let qt = 0,
          Kt = 0;
        for (const Tt of this.sparking) qt += cT(Tt), Kt += sT(Tt);
        const Wt = qt > 8 ? 8 / qt : 1,
          Dt = Kt > 6 ? 6 / Kt : 1;
        let Qt, Ct = null,
          Jt = null;
        for (const Tt of this.sparking) Tt.budget = Math.min(Tt.budget + cT(Tt) * Wt * jt, 2), Tt.budget >= 1 && (!Ct || Tt.budget > Ct.budget) && (Ct = Tt), Tt.glassBudget = Math.min(Tt.glassBudget + sT(Tt) * Dt * jt, 2), Tt.glassBudget >= 1 && (!Jt || Tt.glassBudget > Jt.glassBudget) && (Jt = Tt);
        if (Ct) Ct.budget--, Qt = Ct.spots[Ct.cursor++ % Ct.spots.length];
        else {
          if (!Jt) return;
          Jt.glassBudget--, Qt = Jt.glass[Math.floor(Math.random() * Jt.glass.length)]
        }
        const [Vt, pt] = Qt, It = null !== (dt = this.emitter) && void 0 !== dt ? dt : this.create(tt, Vt, pt);
        It.moveTo(Vt, pt), It.emit(MT.count)
      }
      dispose() {
        var tt;
        null === (tt = this.emitter) || void 0 === tt || tt.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(tt, jt, bt) {
        const dt = Math.ceil(14 * MT.count * MT.life[1]) + MT.count;
        return this.emitter = tt.createParticles(vT(MT, dt), {
          pos: jt,
          half: bt
        }), this.emitter
      }
    }
    const ZT = [2, 3.2],
      PT = 1 / 3,
      uT = 1 / .6,
      gT = {
        texture: YT,
        EJ: Math.ceil(18 * ZT[1]) + 4,
        minLifeTime: ZT[0] / uT,
        maxLifeTime: ZT[1] / uT,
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
        blendMode: MD.f.Standard
      };
    class XT {
      constructor(tt) {
        this.plans = tt, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new hT, this.frame = 0, this.outline = new TT(tt)
      }
      onAfterRender(tt, jt, bt) {
        const dt = performance.now(),
          qt = 0 === this.lastMs ? 0 : Math.min(dt - this.lastMs, 250) / 1e3;
        if (this.lastMs = dt, this.outline.fade(tt, dt), this.puff(tt, qt, bt), this.sparks.emit(tt, qt, this.frame++), dt - this.lastCheckMs < 150) return;
        this.lastCheckMs = dt;
        const Kt = this.plans.all().filter((tt => tt.formed && ET(tt.box.ctrl, bt) <= 4096));
        this.plumes = Kt.filter((tt => "reactor" === tt.kind && tt.level > 0)).map((tt => ({
          box: tt.box,
          level: tt.level
        }))), this.updateHums(tt, jt, Kt, bt), this.sparks.update(tt, Kt, bt, dt), this.chimeFormed(tt, jt, Kt, dt)
      }
      dispose(tt) {
        var jt;
        this.outline.dispose(tt), null === (jt = this.steam) || void 0 === jt || jt.dispose(), this.steam = null, this.sparks.dispose();
        for (const bt of this.hums.values()) bt.stop();
        this.hums.clear()
      }
      chimeFormed(tt, jt, bt, dt) {
        const qt = this.outline.check(tt, bt, dt);
        qt && tt.playSound(jt, "exp_levelup", .6, 1, {
          jd: [qt.box.ctrl[0] + .5, qt.box.ctrl[1], qt.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(tt, jt, bt) {
        const dt = this.plumes;
        if (0 === dt.length || !tt.particlesEnabled()) return void(this.plumeBudget = 0);
        const qt = dt.reduce(((tt, jt) => tt + 3 * jt.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + qt * jt, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Kt = this.plumeCursor % (qt / 3);
        this.plumeCursor++;
        let Wt = dt[0];
        for (const Vt of dt) {
          if (Kt < Vt.level) {
            Wt = Vt;
            break
          }
          Kt -= Vt.level
        }
        const {
          lo: Dt,
          hi: Qt
        } = va(Wt.box);
        if (function(tt, jt, bt) {
            const dt = Math.max(tt[0] - bt[0], 0, bt[0] - jt[0]),
              qt = Math.max(tt[2] - bt[2], 0, bt[2] - jt[2]);
            return Math.hypot(dt, bt[1] - jt[1], qt)
          }(Dt, Qt, bt) < 6 && Math.random() > PT) return;
        const Ct = [(Dt[0] + Qt[0]) / 2, Qt[1] + .05, (Dt[2] + Qt[2]) / 2],
          Jt = [(Qt[0] - Dt[0]) / 2 - .5, .05, (Qt[2] - Dt[2]) / 2 - .5];
        this.steam ??= tt.createParticles(gT, {
          pos: Ct,
          half: Jt
        }), this.steam.moveTo(Ct, Jt), this.steam.emit(1)
      }
      updateHums(tt, jt, bt, dt) {
        const qt = new Map;
        for (const Wt of bt) "reactor" === Wt.kind && Wt.level > 0 && ET(Wt.box.ctrl, dt) <= 576 && qt.set(`${Kt=Wt.box.ctrl,`${Kt[0]},${Kt[1]},${Kt[2]}`}:${Wt.level}`, Wt);
        var Kt;
        for (const [Wt, Dt] of this.hums) qt.has(Wt) || (Dt.stop(), this.hums.delete(Wt));
        for (const [Wt, Dt] of qt) {
          if (this.hums.has(Wt)) continue;
          const {
            lo: bt,
            hi: dt
          } = va(Dt.box), qt = [(bt[0] + dt[0]) / 2, bt[1], (bt[2] + dt[2]) / 2], Kt = tt.playSound(jt, "rocketEngineLoop", .08 + .06 * Dt.level, .55, {
            jd: qt,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Kt && this.hums.set(Wt, Kt)
        }
      }
    }

    function ET(tt, jt) {
      return (tt[0] - jt[0]) ** 2 + (tt[1] - jt[1]) ** 2 + (tt[2] - jt[2]) ** 2
    }
    class FT {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      YB(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const dt = [tt.baf2BombAt[0], tt.baf2BombAt[1], tt.baf2BombAt[2]],
          qt = tt.baf2BombR;
        if (tt.baf2BombBoom) {
          const tt = Math.hypot(jt[0] - dt[0], jt[1] - dt[1], jt[2] - dt[2]);
          this.kC({
            fuse: null,
            blast: {
              at: dt,
              r: qt,
              receivedAt: bt,
              distance: tt,
              flash: tt <= 3 * qt
            }
          })
        } else this.kC({
          ...this.snapshot,
          fuse: tt.baf2BombMs > 0 ? {
            at: dt,
            r: qt,
            endsAt: bt + tt.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      kC(tt) {
        this.snapshot = tt;
        for (const jt of this.listeners) jt()
      }
    }
    const yT = (0, dt.memo)((function(tt) {
      var jt;
      let {
        store: bt
      } = tt;
      const {
        t: qt
      } = (0, Oq.J)(), [Kt, Wt] = (0, dt.useState)((() => bt.get())), [Dt, Qt] = (0, dt.useState)((() => performance.now()));
      (0, dt.useEffect)((() => (Wt(bt.get()), bt.subscribe((() => {
        Wt(bt.get()), Qt(performance.now())
      })))), [bt]);
      const {
        fuse: Ct,
        blast: Jt
      } = Kt;
      (0, dt.useEffect)((() => {
        if (!Ct) return;
        const tt = setInterval((() => {
          Qt(performance.now())
        }), 250);
        return () => {
          clearInterval(tt)
        }
      }), [Ct]);
      const [Vt, pt] = (0, dt.useState)(!1);
      (0, dt.useEffect)((() => {
        if (null === Jt || void 0 === Jt || !Jt.flash) return;
        pt(!0);
        const tt = setTimeout((() => {
          pt(!1)
        }), 2500);
        return () => {
          clearTimeout(tt)
        }
      }), [Jt]);
      const It = Ct ? function(tt, jt) {
        return tt.endsAt <= jt ? 0 : Math.ceil((tt.endsAt - jt) / 1e3)
      }(Ct, Dt) : 0;
      return (0, RK.jsxs)(RK.Fragment, {
        children: [It > 0 && (0, RK.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: qt("buildAFactory2Game:bombCountdown", {
            amount: String(It),
            radius: String(null !== (jt = null === Ct || void 0 === Ct ? void 0 : Ct.r) && void 0 !== jt ? jt : 0)
          })
        }), Vt && (0, RK.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function LT(tt) {
      const jt = Math.min(4, Math.max(1, tt / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * tt / 4)),
        capSpread: Math.min(5 * tt / 8, 24 * jt),
        capThick: 6 * jt,
        stemHalfWidth: 3 * jt,
        puffScale: jt
      }
    }
    class kT {
      constructor() {
        this.ED = !1
      }
      hold(tt) {
        tt.getCameraFar() < 1e3 && (tt.setCameraFar(1e3), this.ED = !0)
      }
      release(tt) {
        this.ED && (this.ED = !1, tt.setCameraFar(null))
      }
    }
    const fT = 1 / .6,
      wT = [.2, .1, .2],
      AT = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      tn = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: MD.f.Standard,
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
      jn = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: MD.f.Standard,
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
      bn = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: MD.f.Standard,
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
      dn = {
        texture: YT,
        EJ: Math.ceil(120) + 4,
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
        blendMode: MD.f.Add
      };
    class qn {
      constructor(tt) {
        this.store = tt, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new kT, this.timers = []
      }
      onAfterRender(tt, jt) {
        const bt = performance.now(),
          dt = 0 === this.lastMs ? 0 : Math.min(bt - this.lastMs, 250) / 1e3;
        this.lastMs = bt;
        const {
          fuse: qt,
          blast: Kt
        } = this.store.get();
        null !== Kt && Kt !== this.shownBlast && (this.shownBlast = Kt, this.startBlast(tt, jt, Kt, bt));
        const Wt = tt.particlesEnabled();
        null !== qt && qt.endsAt > bt && Wt ? this.emitBeacon(tt, qt, dt, bt) : this.beaconBudget = 0, null !== this.cloud && (bt - this.cloud.startMs > 33e3 ? this.disposeCloud(tt) : (this.far.hold(tt), Wt && this.emitCloud(tt, dt, bt)))
      }
      dispose(tt) {
        var jt;
        null === (jt = this.beacon) || void 0 === jt || jt.dispose(), this.beacon = null, this.disposeCloud(tt);
        for (const bt of this.timers) clearTimeout(bt);
        this.timers.length = 0
      }
      emitBeacon(tt, jt, bt, dt) {
        const qt = jt.endsAt - dt < 5e3 ? 350 : 1e3,
          Kt = .5 + .5 * Math.sin(2 * Math.PI * dt / qt);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Kt * bt, 4), this.beaconBudget < 1) return;
        const Wt = Math.floor(this.beaconBudget);
        this.beaconBudget -= Wt;
        const [Dt, Qt, Ct] = jt.at, Jt = [Dt + .5, Qt + 1.1, Ct + .5];
        this.beacon ??= tt.createParticles(dn, {
          pos: Jt,
          half: wT
        }), this.beacon.moveTo(Jt), this.beacon.emit(Wt)
      }
      startBlast(tt, jt, bt, dt) {
        var qt;
        null === (qt = this.beacon) || void 0 === qt || qt.dispose(), this.beacon = null, this.disposeCloud(tt);
        const Kt = (0, OD.isMobile)() ? .5 : 1;
        this.streams = [tn, jn, bn].map((tt => {
          const jt = Math.round(tt.count * Kt);
          return {
            spec: tt,
            particles: null,
            rate: jt / ((tt.toMs - tt.fromMs) / 1e3),
            budget: 0,
            left: jt
          }
        })), this.cloud = {
          blast: bt,
          startMs: dt
        };
        const Wt = Math.max(.25, 1 - bt.distance / (6 * bt.r)),
          Dt = bt.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [bt, dt, qt] of AT) Wn(tt, jt, bt, Wt * dt, qt)
        }), Dt))
      }
      emitCloud(tt, jt, bt) {
        const {
          blast: dt,
          startMs: qt
        } = this.cloud, Kt = bt - qt, [Wt, Dt, Qt] = dt.at, Ct = LT(dt.r);
        for (const Jt of this.streams) {
          const {
            spec: bt
          } = Jt;
          if (Jt.left <= 0 || Kt < bt.fromMs) continue;
          Jt.budget += Jt.rate * jt;
          const qt = Math.min(Math.floor(Jt.budget), Jt.left);
          if (qt < 1) continue;
          Jt.budget -= qt, Jt.left -= qt;
          const Vt = Jt.particles ??= this.createStream(tt, bt, dt);
          if (bt === tn) {
            const tt = Ct.stemHalfWidth;
            Vt.moveTo([Wt, Dt + 1, Qt], [tt, 1, tt])
          } else if (bt === jn) {
            const tt = Ct.capSpread * Math.min(1, (Kt - bt.fromMs) / 3e3),
              jt = Math.sqrt(Math.random()),
              dt = 2 * Math.random() * Math.PI,
              qt = Math.cos(dt) * jt,
              Jt = Math.sin(dt) * jt,
              pt = Wt + qt * tt,
              It = Qt + Jt * tt,
              Tt = Ct.capThick,
              nt = Dt + Ct.capHeight + Tt * (1 - jt * jt) * 2;
            Vt.setDirections([.7 * qt, .05, .7 * Jt], [qt, .2, Jt]), Vt.moveTo([pt, nt, It], [Tt, Tt, Tt])
          } else {
            this.ringAngle += 2.39996;
            const tt = Math.cos(this.ringAngle),
              jt = Math.sin(this.ringAngle);
            Vt.setDirections([tt, .05, jt], [tt, .1, jt]), Vt.moveTo([Wt + 2 * tt, Dt + .5, Qt + 2 * jt], [0, .5, 0])
          }
          Vt.emit(qt)
        }
      }
      createStream(tt, jt, bt) {
        const {
          r: dt
        } = bt, qt = Math.max(jt.life[0], dt / 25), Kt = jt === bn ? [.9 * qt, qt] : jt.life, Wt = LT(dt), Dt = jt === bn ? 1 : Wt.puffScale, Qt = {
          texture: YT,
          EJ: jt.count + 4,
          minLifeTime: Kt[0] / fT,
          maxLifeTime: Kt[1] / fT,
          minSize: jt.size[0] * Dt,
          maxSize: jt.size[1] * Dt,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, jt.gravity * fT * fT, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: jt.from[0],
            maxColor: jt.from[1]
          }, {
            timeFraction: .6,
            minColor: Kn(jt.from[0], jt.to[0]),
            maxColor: Kn(jt.from[1], jt.to[1])
          }, {
            timeFraction: 1,
            minColor: jt.to[0],
            maxColor: jt.to[1]
          }],
          blendMode: jt.blend
        };
        if (jt === tn) {
          const tt = Wt.capHeight / ((Kt[0] + Kt[1]) / 2);
          Qt.minEmitPower = .9 * tt * fT, Qt.maxEmitPower = 1.05 * tt * fT, Qt.dir1 = [-.1, 1, -.1], Qt.dir2 = [.1, 1, .1]
        } else jt === jn ? (Qt.minEmitPower = 1.2, Qt.maxEmitPower = 2, Qt.dir1 = [-1, .05, -1], Qt.dir2 = [1, .2, 1]) : (Qt.minEmitPower = 39.583333333333336, Qt.maxEmitPower = 41.66666666666667, Qt.dir1 = [1, 0, 0], Qt.dir2 = [1, 0, 0]);
        return tt.createParticles(Qt, {
          pos: bt.at
        })
      }
      disposeCloud(tt) {
        for (const bt of this.streams) {
          var jt;
          null === (jt = bt.particles) || void 0 === jt || jt.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(tt)
      }
    }

    function Kn(tt, jt) {
      return [(tt[0] + jt[0]) / 2, (tt[1] + jt[1]) / 2, (tt[2] + jt[2]) / 2, .75 * tt[3]]
    }

    function Wn(tt, jt, bt, dt, qt) {
      try {
        tt.playSound(jt, bt, dt, qt)
      } catch (Kt) {
        console.error(Kt)
      }
    }
    const Dn = {
        EJ: 720,
        perS: 100
      },
      an = {
        EJ: 320,
        perS: 44
      };
    class Qn {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(tt, jt) {
        this.zone = {
          centre: [...tt.centre],
          r: tt.r,
          band: tt.band ? [tt.band[0], tt.band[1]] : void 0
        }, this.endsAt = jt
      }
      stop() {
        this.zone = null
      }
      YB(tt, jt) {
        const {
          baf2FalloutMs: bt,
          baf2FalloutAt: dt,
          baf2FalloutR: qt,
          baf2FalloutY: Kt
        } = tt;
        bt > 0 && dt && void 0 !== qt ? this.start({
          centre: dt,
          r: qt,
          band: Kt
        }, jt + bt) : this.stop()
      }
      perS(tt, jt, bt) {
        const dt = this.zone;
        if (!dt) return 0;
        const qt = this.endsAt - tt;
        return qt <= 0 ? (this.zone = null, 0) : dt.band && (jt[1] < dt.band[0] || jt[1] > dt.band[1]) || Math.hypot(jt[0] - dt.centre[0], jt[2] - dt.centre[2]) > dt.r ? 0 : bt.perS * Math.min(1, qt / 5e3)
      }
    }
    const Cn = [5, 7],
      Jn = [24, 8, 24],
      Vn = .5,
      pn = 1 / .6,
      In = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Tn {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, OD.isMobile)();
        this.state = new Qn, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(tt) {
          return tt ? an : Dn
        }(tt)
      }
      startFallout(tt, jt) {
        this.state.start(tt, jt)
      }
      stopFallout() {
        this.state.stop()
      }
      YB(tt) {
        this.state.YB(tt, performance.now())
      }
      onAfterRender(tt, jt) {
        var bt;
        const dt = performance.now(),
          qt = 0 === this.lastMs ? 0 : Math.min(dt - this.lastMs, 250) / 1e3;
        this.lastMs = dt;
        const Kt = this.state.perS(dt, jt, this.tier);
        if (Kt <= 0 || !tt.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Kt * qt, Kt / 4);
        const Wt = Math.floor(this.budget);
        if (Wt < 1) return;
        this.budget -= Wt;
        const Dt = this.at;
        Dt[0] = jt[0], Dt[1] = jt[1] + 12, Dt[2] = jt[2];
        const Qt = null !== (bt = this.systems) && void 0 !== bt ? bt : this.create(tt, Dt),
          Ct = this.amounts;
        Ct[0] = 0, Ct[1] = 0;
        for (let Jt = 0; Jt < Wt; Jt++) Ct[Math.random() < .3 ? 1 : 0]++;
        for (let Jt = 0; Jt < Qt.length; Jt++) Ct[Jt] > 0 && (Qt[Jt].moveTo(Dt, Jn), Qt[Jt].emit(Ct[Jt]))
      }
      dispose() {
        for (const jt of null !== (tt = this.systems) && void 0 !== tt ? tt : []) {
          var tt;
          jt.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(tt, jt) {
        return this.systems = In.map((bt => {
          let {
            rgba: [dt, qt, Kt, Wt],
            share: Dt
          } = bt;
          const Qt = {
            texture: "square_particle",
            EJ: Math.ceil(this.tier.EJ * Dt),
            minLifeTime: Cn[0] / pn,
            maxLifeTime: Cn[1] / pn,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [Vn, -1, Vn],
            colorGradients: [{
              timeFraction: 0,
              minColor: [dt, qt, Kt, 0]
            }, {
              timeFraction: .15,
              minColor: [dt, qt, Kt, Wt]
            }, {
              timeFraction: .8,
              minColor: [dt, qt, Kt, Wt]
            }, {
              timeFraction: 1,
              minColor: [dt, qt, Kt, 0]
            }],
            blendMode: MD.f.Standard
          };
          return tt.createParticles(Qt, {
            pos: jt,
            half: Jn
          })
        })), this.systems
      }
    }
    const nn = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function rn(tt) {
      const jt = /\|rot(\d)/.exec(tt);
      return nn[jt ? Number(jt[1]) : 1]
    }
    var Rn = bt(637),
      zn = bt(39931);
    const Bn = new Set(Rn.n);

    function Yn(tt) {
      if (-2 !== tt.count) return null;
      const jt = Xt(tt.item);
      return null !== jt && Bn.has(jt) ? jt : null
    }

    function Nn(tt) {
      const {
        width: jt,
        height: bt
      } = (0, zn.d)(tt).hitBoxDimensions;
      return .55 / Math.max(jt, bt)
    }

    function vn(tt, jt, bt) {
      if (!bt) return !1;
      const dt = tt[0] + .5 - jt[0],
        qt = tt[1] + .5 - jt[1],
        Kt = tt[2] + .5 - jt[2];
      return dt * dt + qt * qt + Kt * Kt <= 576
    }

    function On(tt, jt) {
      return Math.atan2(tt[0], tt[2]) + Math.PI + jt
    }

    function Sn(tt, jt) {
      const bt = 2 * Math.PI;
      return (tt + bt * jt / 1e4) % bt
    }
    class Mn {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = tt, this.now = jt, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = tt.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(tt, jt) {
        if (0 === this.farms.size) return;
        const bt = this.now(),
          dt = Number.isNaN(this.frameMs) ? 0 : Math.min(bt - this.frameMs, 100);
        this.frameMs = bt, bt - this.checkedMs >= 1e3 && (this.checkedMs = bt, this.check(tt, jt));
        for (const qt of this.farms.values()) qt.shown && qt.running && null !== qt.model && dt > 0 && (qt.spin = Sn(qt.spin, dt), qt.model.setPose(qt.feet, On(qt.front, qt.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const tt of this.farms.values()) this.drop(tt);
        this.farms.clear()
      }
      sync() {
        const tt = new Set;
        for (const jt of this.labels.list()) {
          const bt = Yn(jt);
          if (null === bt) continue;
          tt.add(jt.key);
          const dt = this.farms.get(jt.key);
          if ((null === dt || void 0 === dt ? void 0 : dt.mob) === bt) continue;
          dt && this.drop(dt);
          const [qt, Kt, Wt] = jt.pos;
          this.farms.set(jt.key, {
            pos: jt.pos,
            feet: [qt + .5, Kt + 1, Wt + .5],
            mob: bt,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [jt, bt] of this.farms) tt.has(jt) || (this.drop(bt), this.farms.delete(jt));
        this.checkedMs = -1 / 0
      }
      check(tt, jt) {
        for (const bt of this.farms.values()) {
          const [dt, qt, Kt] = bt.pos, Wt = MI(tt, bt.pos);
          null !== Wt && cb(Wt) === Ut && vn(bt.pos, jt, "Air" === MI(tt, [dt, qt + 1, Kt])) ? (bt.running = Wt.endsWith("|Running"), bt.front = rn(Wt), null === bt.model && (bt.model = tt.createMobModel(bt.mob, Nn(bt.mob)), null === bt.model) || (bt.model.setPose(bt.feet, On(bt.front, bt.spin)), bt.shown || (bt.model.setVisible(!0), bt.shown = !0))) : (bt.shown && null !== bt.model && bt.model.setVisible(!1), bt.shown = !1)
        }
      }
      drop(tt) {
        var jt;
        null === (jt = tt.model) || void 0 === jt || jt.dispose(), tt.model = null, tt.shown = !1
      }
    }
    class Hn {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(tt) {
        var jt;
        this.island = tt.baf2ColIsland, this.islandSite = (jt = tt.baf2ColSite) && 8 === jt.length ? {
          spawnXZ: [jt[0], jt[1]],
          coreXZ: [jt[2], jt[3]],
          minXZ: [jt[4], jt[5]],
          maxXZ: [jt[6], jt[7]]
        } : null, this.views = tt.baf2ColList.map((tt => ({
          entry: Dq(tt)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(tt) {
        this.status = tt, this.emit()
      }
      onOpen(tt) {
        this.openHeld = tt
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
        return this.views.map((tt => tt.entry))
      }
      entryAtRoot(tt) {
        var jt;
        return null === (jt = this.views.find((jt => {
          let {
            entry: bt
          } = jt;
          return bt.focus[0] === tt[0] && bt.focus[1] === tt[1] + 1 && bt.focus[2] === tt[2]
        }))) || void 0 === jt ? void 0 : jt.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(tt, jt) {
        return ma(this.entries(), tt, jt)
      }
      lookSource() {
        return {
          handles: tt => Id(tt) >= 0 || Td(tt),
          line: (tt, jt) => this.lookLine(tt, jt),
          version: () => this.beamsVersion
        }
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const tt of this.listeners) tt()
      }
    }
    const cn = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((tt => tt / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((tt => [tt, tt + 1, tt + 2, tt, tt + 2, tt + 3]))
    };

    function sn(tt, jt, bt, dt, qt, Kt, Wt) {
      let Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const Qt = Math.cos(Dt),
        Ct = Math.sin(Dt),
        Jt = tt.positions.length / 3,
        {
          positions: Vt,
          indices: pt
        } = cn;
      for (let It = 0; It < Vt.length; It += 3) {
        const Dt = Vt[It] * qt,
          Jt = Vt[It + 2] * Wt;
        tt.positions.push(jt + Dt * Qt + Jt * Ct, bt + Vt[It + 1] * Kt, dt - Dt * Ct + Jt * Qt)
      }
      for (const It of pt) tt.indices.push(Jt + It)
    }

    function mn(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return jt < 1 ? {
        rgb: tt,
        alpha: jt
      } : {
        rgb: tt,
        alpha: 1,
        opaque: !0
      }
    }
    class en {
      constructor(tt, jt) {
        this.style = tt, this.perSource = jt, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(tt) {
        this.sources = tt, 0 === tt.length && (this.budget = 0)
      }
      BJ(tt, jt, bt) {
        const dt = this.sources.length;
        if (0 !== dt) {
          var qt, Kt;
          this.budget = Math.min(this.budget + (qt = dt, Kt = this.perSource, Math.min(qt * Kt, La) * jt), 2);
          for (let jt = 0; jt < dt && this.budget >= 1; jt++) {
            const jt = this.sources[this.cursor % dt];
            this.cursor = (this.cursor + 1) % dt;
            if (!(Math.max(Math.abs(jt.x - bt[0]), Math.abs(jt.y - bt[1]), Math.abs(jt.z - bt[2])) > 32)) return this.puff(tt, jt), void this.budget--
          }
        }
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.dispose(), this.particles = null, this.sources = []
      }
      puff(tt, jt) {
        let {
          x: bt,
          y: dt,
          z: qt,
          h: Kt,
          faces: Wt
        } = jt;
        const Dt = function(tt, jt, bt, dt, qt) {
            const [Kt, Wt, Dt] = qt[Math.floor(Math.random() * qt.length)], Qt = .04, Ct = (tt, jt, bt) => tt > 0 ? jt + bt + Qt : tt < 0 ? jt - Qt : jt + .1, Jt = (tt, jt, bt) => tt > 0 ? jt + bt + Qt : tt < 0 ? jt - Qt : jt + bt - .1, Vt = [Ct(Kt, tt, 1), Ct(Wt, jt, dt), Ct(Dt, bt, 1)], pt = [Jt(Kt, tt, 1), Jt(Wt, jt, dt), Jt(Dt, bt, 1)];
            return {
              pos: [(Vt[0] + pt[0]) / 2, (Vt[1] + pt[1]) / 2, (Vt[2] + pt[2]) / 2],
              half: [(pt[0] - Vt[0]) / 2, (pt[1] - Vt[1]) / 2, (pt[2] - Vt[2]) / 2],
              out: [Kt, Wt, Dt]
            }
          }(bt, dt, qt, Kt, Wt),
          {
            style: Qt
          } = this,
          Ct = this.particles ??= tt.createParticles(vT(Qt, Math.ceil(Qt.count * La * Qt.life[1]) + 4), Dt);
        Ct.moveTo(Dt.pos, Dt.half);
        const [Jt, Vt, pt] = Dt.out, It = Qt.spread;
        Ct.setDirections([Jt - It, .6 + Vt, pt - It], [Jt + It, 1 + Vt, pt + It]), Ct.emit(Qt.count)
      }
    }
    const Un = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class Gn {
      constructor() {
        this.green = new en(fa.green, Fa), this.pink = new en(fa.pink, ya), this.colliders = [], this.lastMs = 0
      }
      setSources(tt) {
        this.colliders = tt;
        const jt = [],
          bt = [];
        for (const dt of tt) {
          const [tt, qt, Kt] = dt.focus;
          jt.push({
            x: tt,
            y: qt - 1,
            z: Kt,
            h: 2,
            faces: Un
          });
          for (let jt = 0; jt < 4; jt++) {
            if (!dt.live[jt]) continue;
            const [tt, qt, Kt] = rd(dt.focus, jt, Dd.LASER_D), [Wt, , Dt] = od[jt], Qt = Un.filter((tt => tt[0] !== Wt || tt[2] !== Dt || 0 !== tt[1]));
            bt.push({
              x: tt,
              y: qt,
              z: Kt,
              h: 1,
              faces: Qt
            })
          }
        }
        this.green.setSources(jt), this.pink.setSources(bt)
      }
      onAfterRender(tt) {
        const jt = performance.now(),
          bt = 0 === this.lastMs ? 0 : Math.min(jt - this.lastMs, 250) / 1e3;
        if (this.lastMs = jt, 0 === this.colliders.length || !tt.particlesEnabled()) return;
        const dt = tt.getCameraPosition();
        this.green.BJ(tt, bt, dt), this.pink.BJ(tt, bt, dt)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const xn = 1.04,
      hn = mn([1, 120 / 255, 220 / 255]),
      Zn = mn([1, .25, .25], .35);
    class Pn {
      constructor(tt) {
        this.store = tt, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new Gn
      }
      onAfterRender(tt) {
        this.store.version() !== this.builtVersion && this.rebuild(tt);
        const jt = performance.now();
        for (const bt of this.beams) {
          const dt = 1 + .35 * Math.sin(jt / 700 * Math.PI * 2 + bt.phase);
          tt.setGameMesh(bt.mesh, {
            scale: [bt.alongX ? 1 : dt, dt, bt.alongX ? dt : 1]
          })
        }
        this.glow.onAfterRender(tt)
      }
      dispose(tt) {
        this.clear(tt), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(tt) {
        this.clear(tt), this.builtVersion = this.store.version();
        const jt = [];
        for (const {
            entry: bt
          }
          of this.store.colliders()) bt.on && bt.live.some(Boolean) && (this.addBeams(tt, bt), jt.push(bt)), bt.blockers.length > 0 && this.addMarkers(tt, bt);
        this.glow.setSources(jt)
      }
      addBeams(tt, jt) {
        const [bt, dt, qt] = jt.focus, Kt = Ea - .25, Wt = (.25 + Ea) / 2;
        for (let Dt = 0; Dt < 4; Dt++) {
          if (!jt.live[Dt]) continue;
          const [Qt, , Ct] = od[Dt], Jt = 0 !== Qt, Vt = {
            positions: [],
            indices: []
          };
          sn(Vt, 0, 0, 0, Jt ? Kt : .2, .2, Jt ? .2 : Kt);
          const pt = [bt + .5 + Qt * Wt, dt + .5, qt + .5 + Ct * Wt],
            It = tt.createGameMesh(Vt, hn, pt);
          this.meshes.push(It), this.beams.push({
            mesh: It,
            alongX: Jt,
            phase: Dt * Math.PI / 2
          })
        }
      }
      addMarkers(tt, jt) {
        const bt = jt.blockers[0],
          dt = {
            positions: [],
            indices: []
          };
        for (const [qt, Kt, Wt] of jt.blockers) sn(dt, qt - bt[0] + .5, Kt - bt[1] + .5, Wt - bt[2] + .5, xn, xn, xn);
        this.meshes.push(tt.createGameMesh(dt, Zn, bt))
      }
      clear(tt) {
        for (const jt of this.meshes) tt.disposeGameMesh(jt);
        this.meshes = [], this.beams = []
      }
    }
    const un = [.56, .83, 1],
      gn = [1, .73, .08],
      Xn = [1, .25, .25],
      En = [.85, .85, .85],
      Fn = [.3, .45, .6];

    function yn(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Wt = qt / 2,
        Dt = qt + Kt;
      for (const Qt of [-Wt, Wt])
        for (const qt of [-Wt, Wt]) sn(tt, jt, bt + Qt, dt + qt, Dt, Kt, Kt), sn(tt, jt + Qt, bt, dt + qt, Kt, Dt, Kt), sn(tt, jt + Qt, bt + qt, dt, Kt, Kt, Dt)
    }

    function Ln(tt) {
      return jt => tt.isBlockInLoadedChunk(jt[0], jt[1], jt[2]) && 0 === tt.getBlockId(jt[0], jt[1], jt[2])
    }

    function kn(tt) {
      return tt.map((tt => {
        let {
          free: jt,
          blocked: bt,
          gaps: dt,
          supports: qt
        } = tt;
        return `${jt.join(";")}|${bt.join(";")}|${dt.join(";")}|${qt.join(";")}`
      })).join("/")
    }

    function fn(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Kt = jt[0],
        Wt = {
          positions: [],
          indices: []
        };
      for (const [Dt, Qt, Ct] of jt) yn(Wt, Dt - Kt[0] + .5, Qt - Kt[1] + .5, Ct - Kt[2] + .5, dt, qt);
      return tt.createGameMesh(Wt, bt, Kt)
    }
    class wn {
      constructor(tt) {
        this.store = tt, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(tt, jt, bt) {
        var dt;
        const qt = null === (dt = tt.Ndt(jt)) || void 0 === dt ? void 0 : dt.name;
        if (qt !== Cd && qt !== Qd) return void("" !== this.shownKey && this.show(tt, "", []));
        const Kt = performance.now();
        if (Kt - this.lastCheckMs >= 200 && (this.lastCheckMs = Kt, qt === Cd ? this.check(tt, bt) : this.preview(tt, bt)), this.pulses.length > 0) {
          const jt = 1 + .12 * Math.sin(Kt / 1e3 * 1.25 * Math.PI * 2),
            bt = [jt, jt, jt];
          for (const dt of this.pulses) tt.setGameMesh(dt, {
            scale: bt
          })
        }
      }
      dispose(tt) {
        this.clear(tt), this.shownKey = ""
      }
      check(tt, jt) {
        const bt = Ln(tt),
          dt = [];
        for (const {
            entry: Kt
          }
          of this.store.colliders()) {
          Kt.focus.every(((tt, bt) => Math.abs(tt + .5 - jt[bt]) <= Dd.GHOST_REACH)) && dt.push(Xa(Kt, bt))
        }
        const qt = kn(dt);
        qt !== this.shownKey && this.show(tt, qt, dt)
      }
      preview(tt, jt) {
        const bt = tt.getTargetedBlock(),
          dt = bt ? [bt.Wn[0], bt.Wn[1], bt.Wn[2]] : null,
          qt = null !== dt && dt.every(((tt, bt) => Math.abs(tt + .5 - jt[bt]) <= 8)),
          Kt = this.store.site(),
          Wt = qt && Kt ? function(tt, jt, bt) {
            const dt = nd(tt);
            if (!dt.every(jt)) return null;
            const qt = ld(tt, bt);
            return {
              column: dt,
              spots: Xa({
                focus: dt[1],
                lasers: [!1, !1, !1, !1],
                open: qt,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, jt),
              fits: qt.filter(Boolean).length >= Dd.MIN_SPOTS
            }
          }(dt, Ln(tt), Kt) : null,
          Dt = Wt ? [Wt.spots] : [],
          Qt = Wt ? `preview ${dt.join(",")}|${Wt.fits}|${kn(Dt)}` : "";
        var Ct, Jt;
        Qt !== this.shownKey && this.show(tt, Qt, Dt, null !== (Ct = null === Wt || void 0 === Wt ? void 0 : Wt.column) && void 0 !== Ct ? Ct : [], null === (Jt = null === Wt || void 0 === Wt ? void 0 : Wt.fits) || void 0 === Jt || Jt)
      }
      show(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          qt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(tt), this.shownKey = jt, dt.length > 0 && this.meshes.push(fn(tt, dt, mn(qt ? En : Xn)));
        for (const {
            free: Kt,
            blocked: Wt,
            gaps: Dt,
            supports: Qt
          }
          of bt) {
          for (const [jt, bt, dt] of Kt) {
            const qt = {
              positions: [],
              indices: []
            };
            yn(qt, 0, 0, 0);
            const Kt = tt.createGameMesh(qt, mn(un), [jt + .5, bt + .5, dt + .5]);
            this.meshes.push(Kt), this.pulses.push(Kt)
          }
          Wt.length > 0 && this.meshes.push(fn(tt, Wt, mn(gn))), Dt.length > 0 && this.meshes.push(fn(tt, Dt, mn(Xn), 1.06, .07)), Qt.length > 0 && this.meshes.push(fn(tt, Qt, mn(Fn)))
        }
      }
      clear(tt) {
        for (const jt of this.meshes) tt.disposeGameMesh(jt);
        this.meshes = [], this.pulses = []
      }
    }
    class An {
      constructor() {
        this.stored = new Map, this.ED = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(tt) {
        if (!tt.baf2TermOpen) return !1;
        tt.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [jt, bt] of tt.baf2TermItems) bt > 0 ? this.stored.set(jt, bt) : this.stored.delete(jt);
        if (tt.baf2TermHeld && (this.ED = new Map(tt.baf2TermHeld)), this.pending = this.pending.filter((jt => jt.seq > tt.baf2TermAcked)), this.silos = tt.baf2TermSilos, this.readOnly = tt.baf2TermReadOnly, this.pocket = !0 === tt.baf2TermPocket, tt.baf2TermReset) this.resort();
        else {
          const tt = new Set(this.order);
          for (const jt of this.stored.keys()) tt.has(jt) || this.order.push(jt)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((tt, jt) => this.amount(jt) - this.amount(tt) || tt.localeCompare(jt))), this.changed()
      }
      take(tt, jt) {
        const bt = aj(tt, this.amount(jt));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: jt,
          amount: bt,
          put: !1
        }), this.recents = [jt, ...this.recents.filter((tt => tt !== jt))].slice(0, 6), this.changed(), dj(this.seq, tt, jt)
      }
      put(tt, jt) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: jt,
          amount: aj(tt, this.heldAmount(jt)),
          put: !0
        }), this.changed(), qj(this.seq, tt, jt)
      }
      putAll() {
        this.seq++;
        for (const tt of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: tt,
          amount: this.heldAmount(tt),
          put: !0
        });
        return this.changed(), Kj(this.seq)
      }
      amount(tt) {
        var jt;
        let bt = null !== (jt = this.stored.get(tt)) && void 0 !== jt ? jt : 0;
        for (const dt of this.pending) dt.item === tt && (bt += dt.put ? dt.amount : -dt.amount);
        return Math.max(0, bt)
      }
      heldAmount(tt) {
        var jt;
        let bt = null !== (jt = this.ED.get(tt)) && void 0 !== jt ? jt : 0;
        for (const dt of this.pending) dt.put && dt.item === tt && (bt -= dt.amount);
        return Math.max(0, bt)
      }
      heldItems() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((jt => jt === tt || this.heldAmount(jt) > 0))
      }
      items() {
        return this.order.filter((tt => this.amount(tt) > 0))
      }
      recent() {
        return this.recents.filter((tt => this.amount(tt) > 0))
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
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      changed() {
        this.version++;
        for (const tt of this.listeners) tt()
      }
    }
    var to = bt(39875);
    const jo = {
      isBlock: tt => void 0 !== ct.h[tt],
      harvestType: tt => {
        var jt;
        return null === (jt = ct.h[tt]) || void 0 === jt ? void 0 : jt.harvestType
      },
      harvestLevel: tt => {
        var jt;
        return null === (jt = ct.h[tt]) || void 0 === jt ? void 0 : jt.harvestLevel
      },
      dropsNothing: tt => {
        var jt;
        return null === (null === (jt = ct.h[tt]) || void 0 === jt ? void 0 : jt.drops)
      },
      displayName: tt => {
        var jt;
        return null === (jt = yW.p[tt]) || void 0 === jt ? void 0 : jt.displayName
      },
      description: tt => {
        var jt;
        return null === (jt = yW.p[tt]) || void 0 === jt ? void 0 : jt.description
      },
      harvests: tt => {
        var jt;
        return null === (jt = yW.p[tt]) || void 0 === jt ? void 0 : jt.harvests
      },
      level: tt => {
        var jt;
        return null === (jt = yW.p[tt]) || void 0 === jt ? void 0 : jt.level
      }
    };

    function bo(tt, jt, bt) {
      return function(tt, jt, bt, dt) {
        var qt, Kt;
        const Wt = jt.split("|")[0],
          Dt = tt.isBlock(jt) ? jt : tt.isBlock(Wt) ? Wt : null;
        if (null === Dt || "rock" !== tt.harvestType(Dt) || tt.dropsNothing(Dt) && !hd.has(Wt)) return null;
        const Qt = bt && "rock" === tt.harvests(bt) ? null !== (qt = tt.level(bt)) && void 0 !== qt ? qt : 0 : null,
          Ct = null !== (Kt = null !== dt && void 0 !== dt ? dt : tt.harvestLevel(Dt)) && void 0 !== Kt ? Kt : 0;
        return (null !== Qt ? Ct <= Qt : 0 === tt.harvestLevel(Dt)) ? null : Md(tt, Ct)
      }(jo, tt, jt, bt)
    }

    function qo(tt, jt) {
      return function(tt, jt, bt) {
        if (jt === Sd[0]) return [(0, et.ae)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, et.M.whiteUiText)];
        const dt = bt.split("|")[0],
          qt = tt.isBlock(dt) ? tt.displayName(dt) : void 0,
          Kt = "string" === typeof qt ? qt : qt && "translationKey" in qt ? `$t(${qt.translationKey})` : dt;
        return [(0, et.ae)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Kt
          }
        }, et.M.whiteUiText), (0, et.ae)({
          translationKey: `item:${(0,et.He)(jt)}`
        }, et.M.yellowUiText)]
      }(jo, tt, jt)
    }
    const Ko = "buildAFactory2Game:";
    const Wo = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Do(tt) {
      return tt.endsWith(" Ore")
    }
    const ao = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      Qo = [],
      Co = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: ao,
        plan: null,
        atomic: Qo
      },
      Jo = "buildAFactory2Game:",
      Vo = new Set(["Splitter", "Sorting Gate"]),
      po = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class Io {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = tt, this.planAt = jt, this.tierOf = bt, this.WD = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.ED = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Co, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(tt, jt, bt) {
        var dt, qt, Kt;
        let Wt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Dt = null !== (dt = null === (qt = tt.Ndt(jt)) || void 0 === qt ? void 0 : qt.name) && void 0 !== dt ? dt : null,
          Qt = tt.isPlayerCrouching(jt),
          Ct = 0 === bt ? null : this.resolve(tt, bt),
          Jt = null !== Ct && null !== Wt && Vo.has(Ct.rootName) && function(tt, jt) {
            return po.some((bt => {
              let [dt, qt] = bt;
              const Kt = tt.getBlockId(jt[0] + dt, jt[1], jt[2] + qt);
              return 0 !== Kt && "Express Belt" === tt.getMetaInfo(Kt).rootName
            }))
          }(tt, Wt),
          Vt = this.updatePlan(0 === bt ? null : Wt),
          pt = this.tierOf(),
          It = null === Wt ? null : (0, to.i)(bt),
          Tt = null !== It && null !== Wt && (0, to.l)(function(tt) {
            return (jt, bt, dt) => tt.getBlockId(jt, bt, dt)
          }(tt), Wt[0], Wt[1], Wt[2], It),
          nt = this.readAfloat(tt, bt, Wt);
        if (bt === this.WD && Tt === this.missesMaker && nt === this.afloat && Dt === this.ED && Qt === this.crouching && Jt === this.express && pt === this.tier && !Vt && (!this.targetsLive || !this.liveMoved(Wt))) return;
        this.WD = bt, this.missesMaker = Tt, this.afloat = nt, this.ED = Dt, this.crouching = Qt, this.express = Jt;
        const ot = Jt && Ct ? function(tt) {
          if (null === tt.info) return null;
          return tt.express ??= {
            ...tt.info,
            detail: `${Jo}lookKeepsUpExpress`,
            detailItem: null
          }, tt.express
        }(Ct) : null !== Ct && Tt && null !== It ? this.besideMaker(Ct, bt, It) : null !== Ct && nt ? this.hanging(Ct) : null !== (Kt = null === Ct || void 0 === Ct ? void 0 : Ct.info) && void 0 !== Kt ? Kt : null;
        this.tier = pt;
        const rt = Ct && ot ? function(tt, jt) {
          var bt, dt;
          const qt = ct.h[tt];
          if (!tt.endsWith(" Ore") || "rock" !== (null === qt || void 0 === qt ? void 0 : qt.harvestType) || 0 === qt.harvestLevel) return null;
          const Kt = null !== (bt = qt.harvestLevel) && void 0 !== bt ? bt : 0,
            Wt = jt ? yW.p[jt] : void 0;
          if ("rock" === (null === Wt || void 0 === Wt ? void 0 : Wt.harvests) && (null !== (dt = Wt.level) && void 0 !== dt ? dt : 0) >= Kt) return null;
          const Dt = (Qt = Kt, Md(jo, Qt));
          var Qt;
          if (null === Dt) return null;
          const Ct = (0, jK.c)(Dt),
            Jt = /^[AEIOU]/.test(Dt) ? "An" : "";
          if ("rock" === (null === Wt || void 0 === Wt ? void 0 : Wt.harvests) && jt) return {
            key: `${Jo}lookToolTooWeak${Jt}`,
            ED: (0, jK.c)(jt),
            needed: Ct
          };
          return {
            key: Dt === Sd[0] ? `${Jo}lookNeedAnyPickaxe` : `${Jo}lookNeedPickaxe${Jt}`,
            ED: null,
            needed: Ct
          }
        }(Ct.rootName, Dt) : null;
        this.targetsLive = !0 === (null === Ct || void 0 === Ct ? void 0 : Ct.live) && null !== Wt;
        let it = null;
        this.targetsLive && Ct && Wt && this.live && (this.livePos[0] = Wt[0], this.livePos[1] = Wt[1], this.livePos[2] = Wt[2], this.liveVersion = this.live.version(), it = this.live.line(Ct.rootName, Wt));
        const Rt = null === ot ? ao : function(tt, jt, bt) {
            const dt = function(tt, jt, bt) {
              const dt = mb(tt);
              if (null === dt) return null;
              const qt = `${Ko}lookPortMode_${dt}`,
                Kt = ud(jt);
              if (Kt && bt) return {
                mode: null,
                detail: qt,
                next: `${Ko}lookWrenchPickUp`,
                nextState: null
              };
              const Wt = eb(tt),
                Dt = null === Wt ? null : mb(Wt);
              return null === Dt ? {
                mode: null,
                detail: qt,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: qt,
                next: Kt ? `${Ko}lookWrenchNext` : `${Ko}lookPortWrench`,
                nextState: `${Ko}lookPortState_${Dt}`
              }
            }(tt, jt, bt);
            if (null !== dt) return dt;
            const qt = dq(tt, jt, bt);
            return null === qt.mode && null === qt.next ? ao : qt
          }(tt.blockIdToBlockName(bt), Dt, Qt),
          zt = this.plan,
          lt = Ct && ot ? this.rowsOf(Ct.rootName, pt) : Qo,
          Bt = this.snapshot;
        if (!(null === ot ? !Bt.visible : Bt.visible && ot === Bt.info && (Yt = rt, Nt = Bt.tool, Yt === Nt || null !== Yt && null !== Nt && Yt.key === Nt.key && Yt.ED === Nt.ED && Yt.needed === Nt.needed) && function(tt, jt) {
            return tt === jt || null !== tt && null !== jt && tt.key === jt.key && JSON.stringify([tt.params, tt.keys]) === JSON.stringify([jt.params, jt.keys])
          }(it, Bt.live) && function(tt, jt) {
            return tt.mode === jt.mode && tt.detail === jt.detail && tt.next === jt.next && tt.nextState === jt.nextState
          }(Rt, Bt.wrench) && PI(zt, Bt.plan) && lt === Bt.atomic)) {
          var Yt, Nt;
          this.snapshot = null === ot ? {
            ...Bt,
            visible: !1
          } : {
            info: ot,
            visible: !0,
            tool: rt,
            live: it,
            wrench: Rt,
            plan: zt,
            atomic: lt
          };
          for (const tt of this.listeners) tt()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Co, this.WD = 0, this.ED = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(tt, jt, bt) {
        if (null === bt || 0 === jt || !Dt() || !Do(this.resolve(tt, jt).rootName)) return !1;
        const dt = `${bt[0]},${bt[1]},${bt[2]},${jt}`,
          qt = performance.now();
        return dt === this.afloatKey && qt - this.afloatAt < To ? this.afloat : (this.afloatKey = dt, this.afloatAt = qt, function(tt, jt) {
          for (const [bt, dt, qt] of Wo) {
            const Kt = jt(tt[0] + bt, tt[1] + dt, tt[2] + qt);
            if (void 0 === Kt || null !== Kt && !Do(Kt)) return !1
          }
          return !0
        }(bt, ((jt, bt, dt) => function(tt, jt, bt, dt) {
          if (!tt.isBlockInLoadedChunk(jt, bt, dt)) return;
          const qt = tt.getBlockId(jt, bt, dt);
          return 0 === qt ? null : tt.getMetaInfo(qt).rootName
        }(tt, jt, bt, dt))))
      }
      liveMoved(tt) {
        var jt;
        const {
          livePos: bt
        } = this;
        return null === tt || tt[0] !== bt[0] || tt[1] !== bt[1] || tt[2] !== bt[2] || (null === (jt = this.live) || void 0 === jt ? void 0 : jt.version()) !== this.liveVersion
      }
      updatePlan(tt) {
        const jt = null === tt ? "" : tt.join(","),
          bt = performance.now();
        if (jt === this.planPos && bt - this.planMs < 250) return !1;
        this.planPos = jt, this.planMs = bt;
        const dt = null === tt ? null : this.planAt([tt[0], tt[1], tt[2]]),
          qt = !PI(dt, this.plan);
        return this.plan = dt, qt
      }
      besideMaker(tt, jt, bt) {
        let {
          info: dt
        } = tt;
        if (null === dt) return null;
        let qt = this.besideMakerById.get(jt);
        if (void 0 === qt) {
          const tt = "cryo" === bt ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          qt = {
            ...dt,
            detail: `${Jo}${tt}`,
            detailItem: null
          }, this.besideMakerById.set(jt, qt)
        }
        return qt
      }
      hanging(tt) {
        let {
          info: jt,
          rootName: bt
        } = tt;
        if (null === jt) return null;
        let dt = this.afloatByRoot.get(bt);
        return void 0 === dt && (dt = {
          ...jt,
          detail: `${Jo}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(bt, dt)), dt
      }
      rowsOf(tt, jt) {
        if (null === jt) return Qo;
        const bt = `${tt}|${jt}`;
        let dt = this.rowsByKey.get(bt);
        if (void 0 === dt) {
          const qt = function(tt, jt) {
            var bt;
            if (!(tt in ej)) return [];
            const dt = null !== (bt = Uj[tt]) && void 0 !== bt ? bt : [],
              qt = new Map;
            for (const Wt of GK(tt, jt))
              if ((dt.includes(Wt) || UK(Wt.output) && mK(Wt.output) > ft(tt)) && mK(Wt.output) <= jt) {
                var Kt;
                const tt = null !== (Kt = qt.get(Wt.output)) && void 0 !== Kt ? Kt : [];
                tt.push(Wt.input), qt.set(Wt.output, tt)
              } return hK([...qt], (tt => {
              let [jt] = tt;
              return -mK(jt)
            })).map((tt => {
              let [jt, bt] = tt;
              return {
                output: jt,
                inputs: bt
              }
            }))
          }(tt, jt);
          dt = qt.length > 0 ? qt : Qo, this.rowsByKey.set(bt, dt)
        }
        return dt
      }
      resolve(tt, jt) {
        const {
          rootId: bt,
          rootName: dt
        } = tt.getMetaInfo(jt), qt = (0, Tb.i)(dt) ? jt : bt;
        let Kt = this.byRootId.get(qt);
        const Wt = Dt();
        if (void 0 === Kt || Kt.nuclear !== Wt) {
          var Qt;
          const bt = function(tt) {
            return Gd(jo, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt)
          }(dt, tt.blockIdToBlockName(jt));
          Kt = {
            info: bt,
            rootName: dt,
            live: null !== bt && !0 === (null === (Qt = this.live) || void 0 === Qt ? void 0 : Qt.handles(dt)),
            nuclear: Wt
          }, this.byRootId.set(qt, Kt)
        }
        return Kt
      }
    }
    const To = 500;
    const no = (0, dt.memo)((function(tt) {
      var jt, bt;
      let {
        store: qt
      } = tt;
      const {
        t: Kt
      } = (0, Oq.J)(), [Wt, Dt] = (0, dt.useState)((() => qt.get()));
      (0, dt.useEffect)((() => (Dt(qt.get()), qt.subscribe((() => {
        Dt(qt.get())
      })))), [qt]);
      const {
        openInGameMenuName: Qt,
        openEverythingMenuName: Ct,
        isTouchScreen: Jt
      } = (0, Rq.m)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
        info: Vt,
        tool: pt,
        live: It,
        wrench: Tt,
        atomic: nt
      } = Wt, ot = Wt.visible && null === Qt && null === Ct;
      if (null === Vt) return null;
      const rt = null !== Tt.detail ? Kt(Tt.detail) : null !== (jt = Wt.plan) && void 0 !== jt && jt.ctrl ? Kt("buildAFactory2Game:lookPlanCtrl") : null !== Vt.detail ? Kt(Vt.detail, null === Vt.detailItem ? void 0 : {
        item: Kt(Vt.detailItem)
      }) : null;
      return (0, RK.jsxs)("div", {
        className: Bq()("Baf2LookTarget", {
          Visible: ot
        }),
        "aria-hidden": !ot,
        children: [(0, RK.jsx)("div", {
          className: "Baf2LookTargetName SmallTextBold",
          children: Kt(Vt.name)
        }), null !== Wt.plan && (0, RK.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Kt(Wt.plan.key, {
            kind: Kt(Wt.plan.kindKey),
            w: String(Wt.plan.w),
            h: String(Wt.plan.h),
            d: String(Wt.plan.d),
            count: String(Wt.plan.count)
          })
        }), void 0 !== (null === (bt = Wt.plan) || void 0 === bt ? void 0 : bt.why) && (0, RK.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: Kt(Wt.plan.why)
        }), null !== Tt.mode && (0, RK.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Kt(Tt.mode)
        }), null !== pt ? (0, RK.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: Kt(pt.key, {
            item: Kt(pt.needed),
            ED: null === pt.ED ? "" : Kt(pt.ED)
          })
        }) : null !== It ? (0, RK.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Kt(It.key, wa(Kt, It))
        }) : null !== rt && (0, RK.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: rt
        }), nt.length > 0 && (0, RK.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Kt("buildAFactory2Game:lookAtomicRecipes", {
            list: nt.map((tt => {
              let {
                output: jt,
                inputs: bt
              } = tt;
              const dt = bt.length > 1 ? ` ${Kt("buildAFactory2Game:recipeMore",{count:String(bt.length-1)})}` : "";
              return `${Kt((0,jK.c)(bt[0]))}${dt} \u2192 ${Kt((0,jK.c)(jt))}`
            })).join(", ")
          })
        }), null !== Tt.next && (0, RK.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Kt(Tt.next, {
            state: null === Tt.nextState ? "" : Kt(Tt.nextState),
            use: Kt(Jt ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
          })
        })]
      })
    }));
    var oo = bt(39990);
    const ro = [],
      io = [
        [0, -1, 0]
      ];

    function Ro(tt) {
      const jt = [tt];
      for (let bt = 1; bt <= 4; bt++) bt > 1 && jt.push(`${tt}|meta|rot${bt}`), jt.push(`${tt}|meta|rot${bt}|Running`);
      return jt
    }

    function zo(tt, jt) {
      return [Math.floor(tt[0] / jt), Math.floor(tt[1] / jt), Math.floor(tt[2] / jt)]
    }

    function Bo(tt, jt, bt) {
      return `${tt},${jt},${bt}`
    }

    function Yo(tt) {
      const jt = tt.split("|")[0];
      if (!Cb(jt)) return ro;
      const bt = ej[jt];
      if (bb(bt)) return io;
      const dt = rn(tt);
      return db(bt) ? [
        [-dt[0], -dt[1], -dt[2]]
      ] : Yq(bt) ? function(tt, jt) {
        const bt = tt[0] - 2 * jt[0],
          dt = tt[2] - 2 * jt[2],
          qt = [];
        for (let Kt = -1; Kt <= 1; Kt++)
          for (let jt = -1; jt <= 1; jt++) qt.push([bt + Kt, tt[1], dt + jt]);
        return qt
      }([0, 0, 0], dt) : ro
    }
    const No = [.5, .5, .5],
      vo = [.2, .8, .3],
      Oo = [.45, 1, .5];
    class So {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(tt) {
        this.indexed = !0;
        for (const jt of Sj)
          for (const bt of Ro(jt)) {
            const jt = tt.blockNameToBlockId(bt, !0),
              dt = Yo(bt);
            null !== jt && dt.length > 0 && (this.offsetsList.push(dt), this.offsetsIndexById[jt] = this.offsetsList.length)
          }
      }
      onAfterRender(tt, jt) {
        this.indexed || this.index(tt);
        const bt = performance.now();
        if (bt - this.lastCheckMs < 100) return;
        this.lastCheckMs = bt, this.checks++;
        const dt = QI.e.VJ,
          [qt, Kt, Wt] = zo(jt, dt);
        let Dt = !1;
        const Qt = [];
        let Ct = 0;
        for (let Jt = qt - 2; Jt <= qt + 2; Jt++)
          for (let jt = Kt - 1; jt <= Kt + 1; jt++)
            for (let qt = Wt - 2; qt <= Wt + 2; qt++) {
              const Kt = Ct++,
                Wt = Bo(Jt, jt, qt),
                Vt = tt.getChunkVersion(Jt, jt, qt);
              let pt = this.chunks.get(Wt);
              null !== Vt ? (pt || (pt = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Wt, pt)), pt.seenAt = this.checks, pt.checkedVersion !== Vt && (pt.checkedVersion = Vt, Dt = !0), pt.scannedVersion !== Vt && bt - pt.scannedAt >= 500 && Qt.push({
                slot: Kt,
                entry: pt,
                origin: [Jt * dt, jt * dt, qt * dt]
              })) : (Dt ||= void 0 !== pt, this.chunks.delete(Wt))
            }
        this.scanDue(tt, Qt) && (Dt = !0);
        for (const [Jt, Vt] of this.chunks) Vt.seenAt !== this.checks && (Dt ||= Vt.machines.length > 0, this.chunks.delete(Jt));
        for (const Jt of this.chunks.values())
          for (const [jt, bt, dt] of Jt.cellChunks)(Math.abs(jt - qt) > 2 || Math.abs(bt - Kt) > 1 || Math.abs(dt - Wt) > 2) && this.watchCellChunk(tt, jt, bt, dt) && (Dt = !0);
        for (const [Jt, Vt] of this.cellChunks) Vt.seenAt !== this.checks && this.cellChunks.delete(Jt);
        Dt && this.refresh(tt)
      }
      dispose(tt) {
        this.clearMeshes(tt), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(tt, jt) {
        const bt = Math.max(jt.findIndex((tt => {
          let {
            slot: jt
          } = tt;
          return jt >= this.scanFrom
        })), 0);
        let dt = 96;
        for (let qt = 0; qt < jt.length; qt++) {
          const {
            slot: Kt,
            entry: Wt,
            origin: Dt
          } = jt[(bt + qt) % jt.length];
          if (dt -= this.scan(tt, Wt, Dt), dt <= 0) {
            this.scanFrom = Kt + 1;
            break
          }
        }
        return jt.length > 0
      }
      scan(tt, jt, bt) {
        let [dt, qt, Kt] = bt;
        const Wt = QI.e.VJ,
          Dt = this.hits;
        Dt.length = 0;
        const Qt = tt.scanBlocks(dt, qt, Kt, dt + Wt, qt + Wt, Kt + Wt, this.offsetsIndexById, Dt),
          Ct = [];
        for (let Jt = 0; Jt < Dt.length; Jt += 4) Ct.push({
          pos: [Dt[Jt], Dt[Jt + 1], Dt[Jt + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Dt[Jt + 3]] - 1]
        });
        return jt.machines = Ct, jt.cellChunks = function(tt, jt) {
          const bt = new Set,
            dt = [];
          for (const {
              pos: qt,
              offsets: Kt
            }
            of tt)
            for (const [tt, Wt, Dt] of Kt) {
              const Kt = zo([qt[0] + tt, qt[1] + Wt, qt[2] + Dt], jt),
                Qt = Bo(...Kt);
              bt.has(Qt) || (bt.add(Qt), dt.push(Kt))
            }
          return dt
        }(Ct, Wt), jt.scannedVersion = jt.checkedVersion, jt.scannedAt = performance.now(), Math.max(Qt, 1)
      }
      watchCellChunk(tt, jt, bt, dt) {
        const qt = Bo(jt, bt, dt),
          Kt = tt.getChunkVersion(jt, bt, dt),
          Wt = this.cellChunks.get(qt);
        return null === Kt ? this.cellChunks.delete(qt) : (null === Wt || void 0 === Wt ? void 0 : Wt.version) === Kt ? (Wt.seenAt = this.checks, !1) : (this.cellChunks.set(qt, {
          version: Kt,
          seenAt: this.checks
        }), !0)
      }
      refresh(tt) {
        const jt = function(tt, jt) {
            const bt = new Set,
              dt = [];
            for (const {
                pos: qt,
                offsets: Kt
              }
              of tt)
              for (const [tt, Wt, Dt] of Kt) {
                const Kt = qt[0] + tt,
                  Qt = qt[1] + Wt,
                  Ct = qt[2] + Dt,
                  Jt = `${Kt},${Qt},${Ct}`;
                bt.has(Jt) || (bt.add(Jt), jt(Kt, Qt, Ct) && dt.push([Kt, Qt, Ct]))
              }
            return dt
          }([...this.chunks.values()].flatMap((tt => tt.machines)), ((jt, bt, dt) => tt.isBlockInLoadedChunk(jt, bt, dt) && 0 === tt.getBlockId(jt, bt, dt))),
          bt = jt.join(";");
        bt !== this.shownKey && (this.shownKey = bt, this.clearMeshes(tt), jt.length > 0 && (this.meshes = [this.build(tt, jt, !1), this.build(tt, jt, !0)]))
      }
      build(tt, jt, bt) {
        const dt = jt[0],
          qt = [],
          Kt = [];
        for (const [Wt, Dt, Qt] of jt)(0, oo.d)(qt, Kt, [Wt - dt[0] + .5, Dt - dt[1] + .5, Qt - dt[2] + .5], No, bt);
        return tt.createGameMesh({
          positions: qt,
          indices: Kt
        }, {
          rgb: bt ? Oo : vo,
          alpha: .4
        }, dt)
      }
      clearMeshes(tt) {
        for (const jt of this.meshes) tt.disposeGameMesh(jt);
        this.meshes = []
      }
    }
    const Mo = 1 / .6,
      Ho = 200,
      co = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      so = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      mo = 2 * Math.PI / 3;
    class eo {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : co;
        this.style = tt, this.particles = null, this.points = new Float32Array(800), this.budget = Ho, this.lastMs = 0
      }
      static blade() {
        return new eo(so)
      }
      YB(tt, jt) {
        const bt = Math.min(jt.arcStruck, jt.arcPoints.length);
        this.draw(tt, [jt.arcFrom, ...jt.arcPoints], jt.arcPoints.slice(0, bt))
      }
      onBlade(tt, jt) {
        const [bt, dt, qt] = jt.bladeCentre, [Kt, Wt] = jt.bladeFacing, Dt = bt - 1.5 * Kt, Qt = qt - 1.5 * Wt, Ct = Math.atan2(Wt, Kt), Jt = [];
        for (let Vt = 0; Vt <= 8; Vt++) {
          const tt = Ct - mo / 2 + mo * Vt / 8;
          Jt.push([Dt + 2.5 * Math.cos(tt), dt, Qt + 2.5 * Math.sin(tt)])
        }
        this.draw(tt, Jt, jt.bladeStruck)
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null
      }
      draw(tt, jt, bt) {
        if (!tt.particlesEnabled() || jt.length < 2) return;
        const dt = performance.now();
        this.budget = Math.min(Ho, this.budget + (dt - this.lastMs) / 1e3 * Ho), this.lastMs = dt;
        const qt = [];
        let Kt = 0,
          Wt = jt[0];
        for (const rt of jt.slice(1)) {
          const tt = Math.min(48, Math.round(Math.hypot(rt[0] - Wt[0], rt[1] - Wt[1], rt[2] - Wt[2]) * this.style.perBlock));
          qt.push([Wt, rt, tt]), Kt += tt, Wt = rt
        }
        const Dt = bt.length;
        Kt += 10 * Dt;
        const Qt = Kt > this.budget ? this.budget / Kt : 1;
        if (0 === Kt || Qt * Kt < 1) return;
        const Ct = jt[0],
          [Jt, Vt, pt] = Ct,
          It = this.points;
        let Tt = 0;
        const nt = (tt, jt, bt, dt) => {
          const qt = 4 * Tt;
          It[qt] = tt - Jt, It[qt + 1] = jt - Vt, It[qt + 2] = bt - pt, It[qt + 3] = dt, Tt++
        };
        qt.forEach(((tt, jt) => {
          let [bt, dt, qt] = tt;
          const Kt = Math.min(Math.floor(qt * Qt), Ho - Tt),
            Wt = Math.hypot(dt[0] - bt[0], dt[1] - bt[1], dt[2] - bt[2]),
            Dt = 0 === jt && Wt > 0 ? Math.min(.5, .1 * Wt) / Wt : 0;
          for (let Qt = 0; Qt < Kt; Qt++) {
            const tt = Dt + (Qt + .5) / Kt * (1 - Dt);
            nt(bt[0] + (dt[0] - bt[0]) * tt, bt[1] + (dt[1] - bt[1]) * tt, bt[2] + (dt[2] - bt[2]) * tt, .15)
          }
        }));
        const ot = Math.floor(10 * Qt);
        for (let rt = 0; rt < Dt; rt++) {
          const [tt, jt, dt] = bt[rt];
          for (let bt = 0; bt < ot && Tt < Ho; bt++) nt(tt, jt, dt, 2.5)
        }
        this.budget -= Tt, this.particles ??= tt.createParticles(function(tt) {
          const [jt, bt] = tt.colours;
          return {
            texture: "square_particle",
            EJ: 400,
            minLifeTime: tt.life[0] / Mo,
            maxLifeTime: tt.life[1] / Mo,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [jt[0], jt[1], jt[2], 1],
              maxColor: [bt[0], bt[1], bt[2], 1]
            }, {
              timeFraction: 1,
              minColor: [jt[0], jt[1], jt[2], 0],
              maxColor: [bt[0], bt[1], bt[2], 0]
            }],
            blendMode: MD.f.Add
          }
        }(this.style), {
          pos: Ct
        }), this.particles.emitPoints(Ct, It, Tt)
      }
    }
    const Uo = new Set(["Sky Spring"]);

    function Go(tt, jt, bt) {
      const dt = tt.split("|")[0];
      return "Air" !== jt || bt || ! function(tt) {
        const jt = tt.split("|")[0];
        return void 0 !== Db[jt] || Uo.has(jt)
      }(dt) ? null : tt
    }
    class xo {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(tt) {
        const jt = tt - this.lastTapAt >= 300;
        return this.lastTapAt = tt, jt
      }
    }
    class ho {
      constructor() {
        this.presses = new xo, this.predicted = null
      }
      tap(tt, jt) {
        const bt = this.presses.isNewPress(jt);
        return bt && (this.predicted = {
          station: tt,
          at: jt
        }), bt
      }
      consumeServerOpen(tt, jt) {
        const bt = this.predicted;
        return !(null === bt || bt.station !== tt || jt - bt.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Zo {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(tt, jt) {
        return tt && (this.thrustAt = jt), jt - this.thrustAt < 200
      }
    }
    const Po = [.1, .05, .1],
      uo = {
        texture: "effect_5",
        EJ: Math.ceil(48),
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
        blendMode: MD.f.OneOne
      };
    class go {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Zo, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      YB(tt, jt) {
        for (const [bt, dt] of jt.baf2JetFlames) tt.isLocalPlayer(bt) || (dt ? this.lit.add(bt) : this.lit.delete(bt))
      }
      onAfterRender(tt, jt) {
        const bt = performance.now(),
          dt = this.hold.lit(this.selfThrusting(tt, jt), bt);
        for (const [qt, Kt] of this.flames)(qt === jt ? dt : this.lit.has(qt)) || this.setEmitting(Kt, !1), qt === jt || tt.getPositionView(qt) ? !Kt.emitting && bt - Kt.offAt >= 1300 && (Kt.particles.stop(), this.flames.delete(qt)) : (Kt.particles.dispose(), this.flames.delete(qt), this.lit.delete(qt));
        dt && this.draw(tt, jt, jt);
        for (const qt of this.lit) this.draw(tt, jt, qt)
      }
      dispose() {
        for (const tt of this.flames.values()) tt.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(tt, jt) {
        var bt;
        const dt = tt.getLocalPlayerMovement();
        return !!dt && (null !== (qt = {
          option: null !== (bt = tt.getClientOption(jt, "jumpHoldThrust")) && void 0 !== bt ? bt : null,
          jumping: dt.jumpHeld,
          onGround: dt.onGround,
          alive: tt.isAlive(jt)
        }).option && qt.option.maxUpSpeed >= 0 && qt.jumping && !qt.onGround && qt.alive);
        var qt
      }
      draw(tt, jt, bt) {
        var dt, qt;
        const Kt = this.pos;
        if (!tt.readDrawnPosition(bt, Kt)) return;
        const Wt = tt.readDrawnPosition(jt, this.camera) ? this.camera : Kt;
        if (!((Kt[0] - Wt[0]) ** 2 + (Kt[1] - Wt[1]) ** 2 + (Kt[2] - Wt[2]) ** 2 < 1600) || !tt.particlesEnabled()) {
          const tt = this.flames.get(bt);
          return void(tt && this.setEmitting(tt, !1))
        }
        const Dt = null !== (dt = this.flames.get(bt)) && void 0 !== dt ? dt : this.create(tt, bt, Kt),
          Qt = null !== (qt = tt.getDrawnHeading(bt)) && void 0 !== qt ? qt : 0,
          Ct = this.at;
        Ct[0] = Kt[0] - .35 * Math.sin(Qt), Ct[1] = Kt[1] + 1.05, Ct[2] = Kt[2] - .35 * Math.cos(Qt), Dt.particles.moveTo(Ct), this.setEmitting(Dt, !0)
      }
      setEmitting(tt, jt) {
        tt.emitting !== jt && (tt.emitting = jt, jt || (tt.offAt = performance.now()), tt.particles.setEmitRate(jt ? 60 : 0))
      }
      create(tt, jt, bt) {
        const dt = {
          particles: tt.createParticles(uo, {
            pos: bt,
            half: Po
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(jt, dt), dt
      }
    }

    function Xo(tt) {
      return "Reactor Frame" === qd("reactor", tt)
    }

    function Eo(tt) {
      return hb("reactor", tt) && !Xo(tt) && (tt.startsWith("Reactor Glass") || tt.startsWith("Reactor Port"))
    }
    const Fo = "baf2Goal";
    class yo {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [mq.k.subscribe("setDirectionArrow", (tt => {
          let {
            id: jt,
            position: bt
          } = tt;
          jt === Fo && (this.goal = bt, this.checkedAt = -1 / 0)
        })), mq.k.subscribe("clearDirectionArrow", (tt => {
          let {
            id: jt
          } = tt;
          null !== jt && jt !== Fo || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const tt of this.subs) mq.k.unsubscribe(tt)
      }
      sideOf(tt, jt, bt, dt) {
        const qt = this.goal;
        if (!qt) return 0;
        bt - this.checkedAt > 1e3 && (this.checkedAt = bt, this.open = function(tt, jt) {
          const [bt, dt, qt] = tt.map(Math.floor);
          if (!Eo(jt(bt, dt, qt))) return null;
          for (const [Kt, Wt] of [
              [1, 0],
              [0, 1]
            ]) {
            const tt = jt(bt + Kt, dt, qt + Wt),
              Dt = jt(bt - Kt, dt, qt - Wt);
            if (Xo(Dt) && Eo(tt)) return [Kt, 0, Wt];
            if (Xo(tt) && Eo(Dt)) return [0 - Kt, 0, 0 - Wt]
          }
          return null
        }(qt, ((jt, bt, dt) => tt.blockIdToBlockName(tt.getBlockId(jt, bt, dt)))));
        const Kt = this.open;
        if (!Kt) return 0;
        const Wt = dt(qt);
        if (Math.abs(Wt.x - jt.x) > .05 || Math.abs(Wt.y - jt.y) > .05) return 0;
        const Dt = dt([qt[0] + Kt[0], qt[1], qt[2] + Kt[2]]).x - Wt.x;
        return Math.abs(Dt) < .3 ? 0 : Dt > 0 ? 1 : -1
      }
    }
    class Lo {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new yo, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.iI = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.jB = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((tt => {
          for (const jt of tt) jt.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(jt.target, jt.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.iI || this.clear()
        }, window.addEventListener("resize", this.jB)
      }
      onAfterRender(tt, jt) {
        var bt;
        this.api = tt, this.project = null !== (bt = null === jt || void 0 === jt ? void 0 : jt.projectWorldPosToScreenPos) && void 0 !== bt ? bt : null, this.queued || this.iI || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.iI = !0;
        for (const tt of this.moved.keys()) tt.style.transform = "";
        this.moved.clear();
        for (const tt of this.sideLabels.keys()) tt.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.jB)
      }
      clear() {
        for (const Kt of this.moved.keys()) Kt.isConnected || this.moved.delete(Kt);
        for (const Kt of this.sideLabels.keys()) Kt.isConnected || this.sideLabels.delete(Kt);
        if (0 === this.arrows.length) return;
        const tt = performance.now(),
          jt = tt - this.refreshedAt > 1e3;
        jt && (this.refreshedAt = tt, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const bt = this.trackerBox(),
          dt = this.barsBox(),
          qt = this.toastBox(jt);
        (bt || dt || qt) && jt && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Kt = 0; Kt < this.arrows.length; Kt++) {
          const jt = this.arrows[Kt];
          this.labelOffsets.set(jt, this.runLabelAside(jt, tt));
          const Wt = (bt ? this.shiftLeftOf(jt, bt) : 0) || this.shiftOnScreen(jt),
            Dt = Math.min(dt ? this.liftAbove(jt, dt, Wt) : 0, qt ? this.liftAbove(jt, qt, Wt) : 0),
            Qt = this.moved.get(jt);
          if (0 !== Wt || 0 !== Dt) {
            const tt = 0 === Dt ? `translateX(${Wt}px)` : `translate(${Wt}px, ${Dt}px)`;
            Qt !== tt && (jt.style.transform = tt, this.moved.set(jt, tt))
          } else void 0 !== Qt && (jt.style.transform = "", this.moved.delete(jt))
        }
      }
      trackerBox() {
        var tt, jt;
        const bt = null !== (tt = this.tracker) && void 0 !== tt && tt.isConnected ? this.tracker : null !== (jt = this.trackers[0]) && void 0 !== jt ? jt : null;
        if (bt !== this.tracker && this.watch(bt), this.boxStale && bt) {
          var dt, qt, Kt;
          this.boxStale = !1;
          const tt = bt.closest(".NoRoom") ? null : bt.getBoundingClientRect(),
            jt = tt && tt.width > 0 ? null === (dt = this.hud) || void 0 === dt ? void 0 : dt.getBoundingClientRect() : void 0,
            Wt = tt && jt ? Math.max(tt.top, jt.top) : null !== (qt = null === tt || void 0 === tt ? void 0 : tt.top) && void 0 !== qt ? qt : 0,
            Dt = tt && jt ? Math.min(tt.bottom, jt.bottom) : null !== (Kt = null === tt || void 0 === tt ? void 0 : tt.bottom) && void 0 !== Kt ? Kt : 0;
          this.box = tt && tt.width > 0 && Dt > Wt ? {
            left: tt.left,
            top: Wt,
            right: tt.right,
            bottom: Dt
          } : null
        }
        return bt ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var tt;
          this.barsStale = !1;
          const jt = null === (tt = this.statBars[0]) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
          this.bars = jt && jt.width > 0 && jt.height > 0 ? {
            left: jt.left,
            top: jt.top,
            right: jt.right,
            bottom: jt.bottom
          } : null
        }
        return this.bars
      }
      toastBox(tt) {
        var jt;
        const bt = null !== (jt = this.toasts[0]) && void 0 !== jt ? jt : null;
        if (bt !== this.toastEl || tt && bt) {
          this.toastEl = bt;
          const tt = null === bt || void 0 === bt ? void 0 : bt.getBoundingClientRect();
          this.toast = tt && tt.width > 0 && tt.height > 0 ? {
            left: tt.left,
            top: tt.top,
            right: tt.right,
            bottom: tt.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(tt, jt, bt) {
        var dt;
        const qt = this.anchorOf(tt);
        if (!qt) return 0;
        const Kt = qt.x + bt + (null !== (dt = this.labelOffsets.get(tt)) && void 0 !== dt ? dt : 0),
          {
            halfWidth: Wt,
            labelled: Dt
          } = this.extentOf(tt),
          Qt = qt.y + this.em * (Dt ? 6.2 : 3);
        return Qt < jt.top - 6 || Kt + Wt < jt.left - 6 || Kt - Wt > jt.right + 6 ? 0 : jt.top - 6 - Qt
      }
      watch(tt) {
        var jt, bt;
        this.tracker && this.sizes.unobserve(this.tracker), null === (jt = this.hud) || void 0 === jt || jt.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = tt, this.hud = null !== (bt = null === tt || void 0 === tt ? void 0 : tt.closest(".Baf2QuestHud")) && void 0 !== bt ? bt : null, this.box = null, this.boxStale = !0, tt && this.sizes.observe(tt), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(tt, jt) {
        var bt;
        const dt = this.anchorOf(tt);
        if (!dt) return 0;
        const {
          y: qt
        } = dt, Kt = dt.x + (null !== (bt = this.labelOffsets.get(tt)) && void 0 !== bt ? bt : 0), Wt = this.em, {
          halfWidth: Dt,
          labelled: Qt
        } = this.extentOf(tt), Ct = qt - Wt, Jt = Kt + Dt;
        return qt + Wt * (Qt ? 6.2 : 3) < jt.top || Ct > jt.bottom || Jt < jt.left - 6 || Kt - Dt > jt.right ? 0 : Math.max(jt.left - 6 - Jt, 6 - (Kt - Dt))
      }
      shiftOnScreen(tt) {
        var jt;
        const bt = this.anchorOf(tt);
        if (!bt) return 0;
        const {
          halfWidth: dt
        } = this.extentOf(tt), qt = bt.x + (null !== (jt = this.labelOffsets.get(tt)) && void 0 !== jt ? jt : 0), Kt = qt + dt - (this.innerWidth - 6);
        return Kt > 0 ? -Kt : Math.max(0, 6 - (qt - dt))
      }
      runLabelAside(tt, jt) {
        var bt;
        let dt = null;
        for (let Wt = 0; Wt < tt.children.length; Wt++) tt.children[Wt].classList.contains("DirectionArrowLabel") && (dt = tt.children[Wt]);
        if (!dt) return 0;
        const qt = tt.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(tt) : null,
          Kt = (qt && this.api ? this.side.sideOf(this.api, {
            x: qt.x / this.innerWidth * 100,
            y: qt.y / this.innerHeight * 100
          }, jt, this.project) : 0) * this.halfWidthOf(dt);
        return Kt !== (null !== (bt = this.sideLabels.get(dt)) && void 0 !== bt ? bt : 0) && (dt.style.transform = 0 === Kt ? "" : `translateX(-50%) translateX(${Kt}px)`, 0 === Kt ? this.sideLabels.delete(dt) : this.sideLabels.set(dt, Kt)), Kt
      }
      extentOf(tt) {
        let jt = this.em,
          bt = !1;
        for (let dt = 0; dt < tt.children.length; dt++) {
          const qt = tt.children[dt],
            Kt = qt.classList.contains("DirectionArrowLabel");
          bt ||= Kt, (Kt || qt.classList.contains("DirectionArrowDistance")) && (jt = Math.max(jt, this.halfWidthOf(qt)))
        }
        return {
          halfWidth: jt,
          labelled: bt
        }
      }
      halfWidthOf(tt) {
        let jt = this.halfWidths.get(tt);
        return void 0 === jt && (jt = tt.offsetWidth / 2, this.halfWidths.set(tt, jt), this.sizes.observe(tt), this.labels.add(tt)), jt
      }
      forgetGoneLabels() {
        for (const tt of this.labels) tt.isConnected || (this.sizes.unobserve(tt), this.halfWidths.delete(tt), this.labels.delete(tt))
      }
      anchorOf(tt) {
        const jt = tt.style.translate,
          bt = this.anchors.get(tt);
        if (bt && bt.translate === jt && bt.innerWidth === this.innerWidth && bt.innerHeight === this.innerHeight) return bt;
        const dt = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(jt);
        if (!dt) return null;
        const qt = {
          translate: jt,
          x: parseFloat(dt[1]) / 100 * this.innerWidth,
          y: parseFloat(dt[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(tt, qt), qt
      }
    }
    const ko = "Baf2ArrowText";

    function fo(tt, jt) {
      const bt = tt.rows.find((tt => tt.current));
      return mt(tt.tutorial) && null !== bt && void 0 !== bt && bt.item && Xq(bt) && Mt(bt.item).includes(jt) ? bt.item : null
    }
    const wo = new class {
      constructor(tt) {
        this.select = tt, this.picks = new Map
      }
      open(tt, jt, bt) {
        const dt = fo(jt, tt);
        null !== dt && this.ap(tt, dt, bt)
      }
      follow(tt, jt) {
        if (Dt())
          for (const [bt, {
              item: dt,
              had: qt
            }] of this.picks) {
            const Kt = fo(tt, bt);
            Kt !== dt && (null !== Kt && jt(dt) > qt ? this.ap(bt, Kt, jt) : this.picks.delete(bt))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      ap(tt, jt, bt) {
        this.picks.set(tt, {
          item: jt,
          had: bt(jt)
        }), this.select(tt, jt)
      }
    }(eq.t);

    function Ao(tt) {
      return jt => {
        let bt = 0;
        for (const dt of tt.getInventoryItems())(null === dt || void 0 === dt ? void 0 : dt.name) === jt && (bt += null === dt.amount ? 1 : Math.max(dt.amount, 0));
        return bt
      }
    }

    function tr(tt, jt, bt, dt) {
      tt.getClientOption(jt, "canCraft") && "inventory" !== Rq.e.get("openInGameMenuName") && (wo.open(bt, dt.get(), Ao(tt)), mq.k.kC("toggleMenu", `inventory|${bt}`))
    }
    let jr = null,
      br = !1;

    function dr(tt) {
      const jt = (0, iK.d)();
      tt === jr && jt === br || (jr = tt, br = jt, (0, eq.w)(function(tt, jt) {
        const bt = new Map;
        for (let dt = tt + 1; dt <= qt.length; dt++) {
          const qt = ZK(dt, tt, jt);
          if (qt)
            for (const jt of rt(dt).unlocks) bt.set(jt, {
              ...qt,
              stepsAway: dt - tt
            })
        }
        return bt
      }(tt, jt)))
    }

    function qr() {
      return (0, eq.E)(hK(Object.keys(St), mK)), () => {
        (0, eq.E)([])
      }
    }

    function Kr(tt, jt, bt) {
      var dt, qt;
      const Kt = tt.getTargetedBlock();
      if (!Kt || ! function(tt, jt, bt) {
          if ("Chest" !== jt) return !1;
          const dt = tt.split("|")[0];
          if (!Cb(dt) || 0 === ej[dt].outputSlots.length) return !1;
          const qt = rn(tt);
          return bt[0] === qt[0] && bt[1] === qt[1] && bt[2] === qt[2]
        }(bt, null === (dt = tt.Ndt(jt)) || void 0 === dt ? void 0 : dt.name, Kt.normal)) return !1;
      const [Wt, Dt, Qt] = Kt.Wn, Ct = tt.getBlockId(Wt, Dt, Qt);
      return 0 === Ct || !0 === (null === (qt = ct.h[Ct]) || void 0 === qt ? void 0 : qt.canBePlacedOver)
    }
    var Wr = bt(37816);
    const Dr = new Set(nb.d);
    class ar {
      constructor(tt) {
        this.toasts = tt, this.lastAt = -1 / 0
      }
      onAltAction(tt, jt, bt) {
        const dt = tt.getTargetedBlock();
        if (!dt || function(tt) {
            const jt = tt.split("|")[0];
            return Cb(jt) || null !== vd(jt) || vt(jt) || nb.d.includes(jt)
          }(bt) && !Dr.has(bt.split("|")[0])) return;
        const qt = tt.Ndt(jt);
        if (!qt || !Dr.has(qt.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Kt = qt.typeObj.id,
          [Wt, Dt, Qt] = dt.Wn,
          Ct = tt.getBlockId(Wt, Dt, Qt),
          Jt = ct.h[Ct];
        (0 === Ct || null !== Jt && void 0 !== Jt && Jt.zp || null !== Jt && void 0 !== Jt && Jt.canBePlacedOver) && tt.isSolidToPlayerBlockId(Kt) && tt.canModifyBlockAt(Wt, Dt, Qt) && tt.Xbt(Wt, Dt, Qt, Kt) && !tt.Xbt(Wt, Dt, Qt, Kt, jt) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, et.ae)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, et.M.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class Qr {
      constructor(tt) {
        this.show = tt, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(tt, jt, bt) {
        var dt;
        if (!jt) return this.started = null, void this.gatedThisHold.clear();
        if (!tt) return void(this.started = null);
        const qt = `${tt.x},${tt.y},${tt.z},${tt.ED}`;
        if (qt === this.started) return;
        this.started = qt;
        const Kt = xd(tt.y) ? bo(tt.block, tt.ED, tt.level) : null;
        if (null === Kt || this.gatedThisHold.has(qt)) return;
        this.gatedThisHold.add(qt);
        const Wt = tt.block.split("|")[0];
        bt - (null !== (dt = this.hintedAt.get(Wt)) && void 0 !== dt ? dt : -1 / 0) < 5e3 || (this.hintedAt.set(Wt, bt), this.show({
          baf2ToastText: qo(Kt, tt.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Cr = bt(27);

    function Jr(tt, jt) {
      const bt = [...tt.baf2CoreBankPaused];
      for (const [qt] of tt.baf2CoreBanked) bt.push(qt);
      for (const Wt of qt) {
        for (const {
            item: tt
          }
          of Wt.cost) bt.push(tt);
        for (const tt of Wt.newDeposits) bt.push(tt.block);
        for (const tt of Wt.unlocks) bt.push(tt, Ht(tt));
        Wt.reward && bt.push(Wt.reward);
        for (const {
            item: tt
          }
          of null !== (dt = null === (Kt = Wt.charge) || void 0 === Kt ? void 0 : Kt.items) && void 0 !== dt ? dt : []) {
          var dt, Kt;
          bt.push(tt)
        }
      }
      return {
        message: tt,
        itemNames: jt([...new Set(bt)])
      }
    }
    const Vr = "baf2MultiblockGuide";
    const pr = new Map;
    const Ir = function(tt, jt, bt, qt) {
      let {
        localPlayerId: Kt
      } = qt;
      const Wt = new JD,
        Dt = new AV,
        Ct = new Wp,
        Jt = new qp(Ct),
        Vt = (tt, jt) => {
          jt ? Jt.observe(tt) : Jt.unobserve(tt)
        },
        pt = new dp,
        It = new ap(Vt),
        Tt = tt => It.covers(tt),
        nt = new Op;
      let ot;
      const rt = new mW((tt => {
          ot.sendCommand(tt)
        })),
        it = () => {
          rt.send("baf2questbook")
        },
        Rt = tt => function(tt, jt, bt) {
          const dt = {};
          for (const qt of bt) {
            let bt = pr.get(qt);
            void 0 === bt && (bt = tt.getItemStat(jt, qt, "displayName"), pr.set(qt, bt)), dt[qt] = bt
          }
          return dt
        }(ot, Kt, tt),
        zt = new hq(it),
        lt = new hp((() => Rq.e.get("loadingOverlayVisible"))),
        Bt = new RC(rt, zt, lt),
        Yt = new Ep,
        Nt = new ar(lt),
        Ot = new Qr((tt => {
          lt.show(tt, tt.baf2ToastMs)
        })),
        St = new jI(Vt),
        Mt = new Mn(St),
        Ht = new iW,
        st = new An,
        mt = new fW,
        Gt = new aI({
          read: () => !1 !== Cr.f.getItem(Vr),
          write: tt => {
            Cr.f.setItem(Vr, tt)
          }
        }),
        xt = new eI(Gt),
        ht = new xI(Gt),
        Zt = new WT(Gt, (tt => function(tt, jt) {
          const bt = yD(jt.w, jt.h, jt.d),
            dt = new Uint8Array(bt);
          for (let qt = 0; qt < bt; qt++) {
            const bt = MI(tt, Ab(jt, dd(jt, qt)));
            dt[qt] = null === bt ? 0 : gD(bt)
          }
          return dt
        }(ot, tt)), fI(rt)),
        Pt = new DT(Gt, fI(rt)),
        ut = new qT,
        Et = (tt, jt) => {
          let [bt, dt, qt] = tt;
          ut.answered(jt) || lt.show({
            baf2ToastText: [(0, et.ae)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: bt,
                h: dt,
                d: qt
              }
            }, et.M.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      Zt.onSizeNotTaken(Et), Pt.onSizeNotTaken(Et);
      const Ft = new JT,
        yt = new XT(Gt),
        kt = new FT,
        ft = new qn(kt),
        wt = new Tn,
        tj = new Hn,
        jj = new Pn(tj),
        bj = new wn(tj),
        dj = tj.lookSource(),
        qj = new Io({
          handles: tt => dj.handles(tt) || tt === Ut,
          line: (tt, jt) => tt === Ut ? function(tt, jt, bt) {
            var dt;
            const qt = Xt(null === (dt = jt.at(bt)) || void 0 === dt ? void 0 : dt.item);
            return null === qt ? {
              key: `${Jo}lookFarmEmpty`
            } : {
              key: tt.blockIdToBlockName(tt.getBlockId(bt[0], bt[1], bt[2])).endsWith("|Running") ? `${Jo}lookFarmRunning` : `${Jo}lookFarmWaiting`,
              keys: {
                mob: gt(qt)
              }
            }
          }(ot, St, jt) : dj.line(tt, jt),
          version: () => dj.version() + St.version()
        }, (tt => ZI(Gt.all(), tt, (tt => MI(ot, tt)))), (() => zt.get().tier)),
        Kj = new ST,
        Wj = new So,
        Dj = new eo,
        aj = eo.blade(),
        Qj = new go,
        Cj = new Lp,
        Jj = new Lo,
        pj = new ho,
        Ij = new xo;
      let Tj = -1 / 0,
        nj = 0,
        oj = -1 / 0,
        rj = -1 / 0;
      const ij = () => {
          rt.send("baf2islandsclose"), rj = Date.now()
        },
        Rj = [];

      function zj(tt) {
        var jt, bt, dt, qt, Kt, Wt, Qt;
        "core" === (null === (jt = Dt.get()) || void 0 === jt ? void 0 : jt.kind) && "core" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && rt.send("baf2coreclose"), "power" === (null === (bt = Dt.get()) || void 0 === bt ? void 0 : bt.kind) && "power" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && rt.send("baf2powerclose"), "water" === (null === (dt = Dt.get()) || void 0 === dt ? void 0 : dt.kind) && "water" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && rt.send(At.x), "terminal" === (null === (qt = Dt.get()) || void 0 === qt ? void 0 : qt.kind) && "terminal" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && rt.send("baf2terminalclose"), "islands" === (null === (Kt = Dt.get()) || void 0 === Kt ? void 0 : Kt.kind) && "islands" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && ij();
        const Ct = tj.getStatus();
        "collider" === (null === (Wt = Dt.get()) || void 0 === Wt ? void 0 : Wt.kind) && "collider" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && Ct && rt.send(Ha(Ct, "close"));
        const Jt = tt => "reactor" === tt || "battery" === tt;
        if (Jt(null === (Qt = Dt.get()) || void 0 === Qt ? void 0 : Qt.kind) && !Jt(null === tt || void 0 === tt ? void 0 : tt.kind)) {
          var Vt, pt, It;
          const tt = "reactor" === (null === (Vt = Dt.get()) || void 0 === Vt ? void 0 : Vt.kind) ? null === (pt = Zt.get()) || void 0 === pt ? void 0 : pt.status.baf2RxAt : null === (It = Pt.get()) || void 0 === It ? void 0 : It.status.baf2BatAt;
          tt && rt.send(Vj(tt, "close"))
        }
        "quests" === (null === tt || void 0 === tt ? void 0 : tt.kind) && it(), Dt.set(tt), null === tt && Yt.release()
      }

      function lj() {
        (0, iq.l)(), zj(null)
      }
      let Bj = new Set,
        Yj = !1;
      const Nj = {
        onCreate: tt => {
          ot = tt, ot.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const jt of Sj) {
            const tt = ej[jt].inputSlots ? vD(Wt) : BD(jt, Wt, Ht, rt);
            Rj.push((0, oq.e)(jt, tt))
          }
          Rj.push((0, iq.K)((0, dt.createElement)(dt.Fragment, null, (0, dt.createElement)(Jp, {
            controller: It
          }), (0, dt.createElement)(qI, {
            store: St
          }), (0, dt.createElement)(no, {
            store: qj
          }), (0, dt.createElement)(Gp, {
            store: zt
          }), (0, dt.createElement)(gp, {
            store: lt
          }), (0, dt.createElement)(Fp, {
            store: Yt
          }), (0, dt.createElement)(fp, {
            store: Cj
          }), (0, dt.createElement)(CT, {
            store: Ft
          }), (0, dt.createElement)(yT, {
            store: kt
          })), {
            content: (0, dt.createElement)(tp, {
              commands: rt,
              store: Dt,
              power: Ht,
              water: mt,
              reactor: Zt,
              battery: Pt,
              collider: tj,
              terminal: st,
              quests: zt,
              tutorial: Bt,
              close: iq.o,
              leave: () => {
                Yt.dropHeld(), (0, iq.l)()
              },
              askIslands: () => {
                rj = -1 / 0, Tj = Date.now(), nj = rt.send(Lt)
              },
              openSocial: () => {
                (0, iq.l)(), Rq.e.set({
                  openEverythingMenuName: Vb.t.SOCIAL
                })
              },
              showCore: tt => {
                zj({
                  kind: "core",
                  core: tt
                }), rt.send("baf2corereopen")
              }
            }),
            onClose: () => {
              zj(null)
            }
          })), Rj.push((0, rq.u)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              zj({
                kind: "quests"
              }), (0, iq.A)()
            }
          })), Rj.push(function(tt, jt) {
            let bt = null,
              dt = () => {};
            const qt = jt => {
              var qt;
              let {
                tutorial: Kt,
                tutorialKnown: Wt
              } = jt;
              (null === (qt = bt) || void 0 === qt ? void 0 : qt.tutorial) === Kt && bt.tutorialKnown === Wt || (bt = {
                tutorial: Kt,
                tutorialKnown: Wt
              }, dt = (0, rq.u)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: rC[Kt],
                icon: {
                  kind: "icon",
                  name: oC[Kt]
                },
                iconOnly: !0,
                disabled: !Wt,
                className: "Baf2TutorialButton",
                onClick: () => {
                  tt.next()
                }
              }))
            };
            qt(jt.get());
            const Kt = mq.k.subscribe(Uq, qt);
            return () => {
              mq.k.unsubscribe(Kt), dt()
            }
          }(Bt, zt)), Yj = !1, Rj.push((0, iK.j)((() => {
            null !== jr && dr(jr)
          }))), Rj.push(qr()), Rj.push(function() {
            const tt = mq.k.subscribe(Uq, Aq),
              jt = () => {
                if (wq) {
                  const tt = wq;
                  wq = null, (0, eq.A)(tt)
                }
              },
              bt = mq.k.subscribe("toggleMenu", (tt => {
                "inventory" === (null === tt || void 0 === tt ? void 0 : tt.split("|")[0]) && jt()
              })),
              dt = mq.k.subscribe("appManagerUpdated|openInGameMenuName", (tt => {
                "inventory" === tt && jt()
              }));
            return () => {
              mq.k.unsubscribe(tt), mq.k.unsubscribe(bt), mq.k.unsubscribe(dt)
            }
          }()), Rj.push(function(tt) {
            const jt = Ao(tt),
              bt = mq.k.subscribe(Uq, (tt => {
                wo.follow(tt, jt)
              }));
            return () => {
              mq.k.unsubscribe(bt), wo.clear()
            }
          }(ot)), Rj.push(function() {
            const tt = document.documentElement,
              jt = (0, Mp.d)(".InvenBodyRight", [], (() => {
                const jt = document.querySelector(".InvenBodyRight");
                jt && tt.style.setProperty("--baf2-backpack-width", `${jt.offsetWidth}px`)
              }));
            return () => {
              jt(), tt.style.removeProperty("--baf2-backpack-width")
            }
          }()), Rj.push(function() {
            const tt = document.documentElement;
            return tt.classList.add(ko), () => {
              tt.classList.remove(ko)
            }
          }()), Rj.push((() => {
            Jt.dispose(), Ct.dispose()
          })), nt.start(ot), Rj.push((() => {
            nt.dispose(), Qj.dispose(), Mt.dispose()
          }))
        },
        onClose: () => {
          (0, eq.A)([]), wq = null, fq = new Set, jr = null, (0, eq.w)(new Map), pr.clear();
          for (const tt of Rj) tt();
          zt.dispose(), qj.dispose(), lt.dispose(), Yt.dispose(), Kj.dispose(), Wj.dispose(ot), xt.dispose(ot), ht.dispose(ot), yt.dispose(ot), ft.dispose(ot), kt.dispose(), wt.dispose(), Gt.dispose(), Zt.dispose(), Pt.dispose(), Ft.dispose(), Dj.dispose(), aj.dispose(), Cj.dispose(), jj.dispose(ot), bj.dispose(ot), tj.dispose(), Jj.dispose(), rt.clear()
        },
        onAfterRender: (tt, jt) => {
          var bt, dt, qt;
          try {
            nt.onAfterRender(jt)
          } catch (Ct) {
            console.error("Error drawing BAF2 belt items", Ct)
          }
          try {
            Qj.onAfterRender(ot, Kt)
          } catch (Ct) {
            console.error("Error drawing BAF2 jet flames", Ct)
          }
          Yj || (Yj = !0, rt.send("baf2clientready"));
          const Wt = ot.getPositionView(Kt);
          It.onAfterRender(jt, Wt, pt), St.onAfterRender(jt, Wt, pt, Tt), Jt.run(pt), Kj.onAfterRender(ot, Wt), Wj.onAfterRender(ot, Wt), Mt.onAfterRender(ot, Wt), xt.onAfterRender(ot, Wt), ht.onAfterRender(ot, Kt, Wt), yt.onAfterRender(ot, Kt, Wt), ft.onAfterRender(ot, Kt), wt.onAfterRender(ot, Wt), zt.onPlayerY(Wt[1]), jj.onAfterRender(ot), bj.onAfterRender(ot, Kt, Wt);
          const Qt = ot.getTargetedBlock();
          qj.onAfterRender(ot, Kt, null !== (bt = null === Qt || void 0 === Qt ? void 0 : Qt.Z6) && void 0 !== bt ? bt : 0, null !== (dt = null === Qt || void 0 === Qt ? void 0 : Qt.position) && void 0 !== dt ? dt : null), Jj.onAfterRender(ot, jt), Ot.onMining(function(tt, jt) {
            var bt, dt;
            const qt = tt.getMiningBlock();
            if (!qt) return null;
            const Kt = (0, ct.e)(tt.getBlockId(qt[0], qt[1], qt[2])),
              Wt = null !== (bt = null === (dt = tt.Ndt(jt)) || void 0 === dt ? void 0 : dt.name) && void 0 !== bt ? bt : null,
              Dt = tt.getItemStat(jt, Kt.split("|")[0], "harvestLevel");
            return {
              block: Kt,
              x: qt[0],
              y: qt[1],
              z: qt[2],
              ED: Wt,
              level: Dt
            }
          }(ot, Kt), ot.isMining(), performance.now()), "dropMap" === (null === (qt = Dt.get()) || void 0 === qt ? void 0 : qt.kind) && xd(Wt[1]) && lj()
        },
        onPlayerChangeBlock: (tt, jt, bt, dt, qt, Wt) => {
          tt === Kt && function(tt, jt, bt, dt, qt, Kt, Wt) {
            const Dt = Go(Kt, Wt, tt.isPlayerCrouching(jt));
            if (null === Dt) return;
            if (tt.WG(bt, dt, qt, Dt), !tt.getClientOption(jt, "canPickUpItems")) return;
            const Qt = Db[Dt.split("|")[0]];
            var Ct, Jt, Vt;
            void 0 !== Qt && (Ct = tt.getInventoryItems(), Jt = Qt, Vt = QI.e.maxItemStackSize, tt.getInventoryFreeSlotCount(jt) > 0 || Ct.some((tt => null !== tt && tt.name === Jt && null !== tt.amount && tt.amount < Vt))) && tt.playSound(jt, (0, Wr.e)("pickUp"), .5, 1)
          }(ot, tt, jt, bt, dt, qt, Wt)
        },
        onPlayerAltAction: (tt, jt, bt, dt, qt) => {
          var Wt, Dt;
          if (!ot.getClientOption(Kt, "canPickUpItems")) return;
          const Qt = null !== (Wt = null === (Dt = ot.Ndt(Kt)) || void 0 === Dt ? void 0 : Dt.name) && void 0 !== Wt ? Wt : null,
            Ct = function(tt, jt) {
              const bt = tt.split("|")[0];
              return vt(bt) && jt !== aq && "Sky Pack" !== jt ? bt : null
            }(qt, Qt);
          if (null !== Ct) return void(pj.tap(Ct, performance.now()) && tr(ot, Kt, Ct, zt));
          if (!ud(Qt)) return;
          const Jt = Ij.isNewPress(performance.now()),
            Vt = function(tt, jt, bt) {
              return !ud(jt) || bt ? null : wd(tt)
            }(qt, Qt, ot.isPlayerCrouching(Kt));
          null !== Vt && Jt && ot.WG(jt, bt, dt, Vt)
        },
        onPlayerAttemptAltAction: (tt, jt, bt, dt, qt) => {
          if (function(tt, jt, bt, dt, qt) {
              "Workbench" === dt.split("|")[0] && tt.getClientOption(bt, "canCraft") && (wo.open("Workbench", qt.get(), Ao(tt)), jt.send("baf2station Workbench"))
            }(ot, rt, Kt, qt, zt), Kr(ot, Kt, qt)) return "preventAction";
          Nt.onAltAction(ot, Kt, qt)
        },
        onReceivedMessageFromServer: (tt, jt) => {
          if ("baf2MachineStatus" === tt) {
            var bt, dt, qt, Ct, Jt, Vt, pt, Tt, it, Bt, Nt, vt, Ot, Mt, ct, et;
            const tt = jt,
              Kt = tt.baf2MachineTaught;
            Wt.set(tt.baf2MachinePos, {
              status: tt.baf2MachineStatus,
              power: null !== (bt = tt.baf2MachinePower) && void 0 !== bt ? bt : null,
              opLeftMs: null !== (dt = tt.baf2MachineOpLeftMs) && void 0 !== dt ? dt : null,
              dug: tt.baf2MachineYield ? {
                item: tt.baf2MachineYield,
                name: Rt([tt.baf2MachineYield])[tt.baf2MachineYield]
              } : null,
              powerCap: null !== (qt = tt.baf2MachinePowerCap) && void 0 !== qt ? qt : null,
              powerRates: null !== (Ct = tt.baf2MachinePowerRates) && void 0 !== Ct ? Ct : null,
              coupled: !0 === tt.baf2MachineCoupled,
              couplerLevel: null !== (Jt = tt.baf2MachineCoupler) && void 0 !== Jt ? Jt : 1,
              taught: Kt,
              taughtName: Kt ? Rt([Kt])[Kt] : null,
              tier: null !== (Vt = tt.baf2MachineTier) && void 0 !== Vt ? Vt : null,
              input: null !== (pt = tt.baf2MachineInput) && void 0 !== pt ? pt : null,
              inertCoupler: null !== (Tt = tt.baf2MachineInertCoupler) && void 0 !== Tt ? Tt : null,
              inputShort: null !== (it = tt.baf2MachineInputShort) && void 0 !== it ? it : null,
              field: null !== (Bt = tt.baf2MachineField) && void 0 !== Bt ? Bt : null,
              noSeeds: !0 === tt.baf2MachineNoSeeds,
              fuelFed: !0 === tt.baf2MachineFuelFed,
              fuelFeeds: !0 === tt.baf2MachineFuelFeeds,
              coreFull: !0 === tt.baf2MachineCoreFull,
              waterUnpowered: !0 === tt.baf2MachineWaterUnpowered,
              powerShort: !0 === tt.baf2MachinePowerShort,
              powerWait: !0 === tt.baf2MachinePowerWait,
              reactorPowered: !0 === tt.baf2MachineReactorPowered,
              fuelLeftMs: null !== (Nt = tt.baf2MachineFuelLeftMs) && void 0 !== Nt ? Nt : null,
              burning: null !== (vt = tt.baf2MachineBurning) && void 0 !== vt ? vt : null,
              fuelKeep: null !== (Ot = tt.baf2MachineFuelKeep) && void 0 !== Ot ? Ot : null,
              water: null !== (Mt = tt.baf2MachineWater) && void 0 !== Mt ? Mt : null,
              farm: null !== (ct = tt.baf2MachineFarm) && void 0 !== ct ? ct : null,
              cryo: null !== (et = tt.baf2MachineCryo) && void 0 !== et ? et : null
            })
          } else if ("baf2StationOpen" === tt) {
            const tt = jt.baf2Station;
            pj.consumeServerOpen(tt, performance.now()) || tr(ot, Kt, tt, zt)
          } else if ("baf2Power" === tt) {
            const tt = jt;
            Ht.set(tt), tt.baf2PowerOpen && (zj({
              kind: "power"
            }), (0, iq.A)())
          } else if (tt === At.B) {
            const tt = jt;
            mt.set(tt), tt.baf2WaterOpen && (zj({
              kind: "water"
            }), (0, iq.A)())
          } else if ("baf2RxPlans" === tt) {
            var Ut, xt, ht;
            const tt = jt;
            Gt.YB(tt);
            const bt = new Set(tt.baf2RxPlanList.map((tt => {
              let [jt, bt, dt] = tt;
              return `${jt},${bt},${dt}`
            })));
            Ft.retain(bt);
            const dt = null === (Ut = Dt.get()) || void 0 === Ut ? void 0 : Ut.kind,
              qt = "reactor" === dt ? null === (xt = Zt.get()) || void 0 === xt ? void 0 : xt.status.baf2RxAt : "battery" === dt ? null === (ht = Pt.get()) || void 0 === ht ? void 0 : ht.status.baf2BatAt : void 0;
            qt && Bj.has(qt.join(",")) && !bt.has(qt.join(",")) && lj(), Bj = bt
          } else if ("baf2RxStatus" === tt) {
            const tt = jt;
            Zt.set(tt), tt.baf2RxOpen && (zj({
              kind: "reactor"
            }), (0, iq.A)())
          } else if ("baf2BatStatus" === tt) {
            const tt = jt;
            Pt.set(tt), tt.baf2BatOpen && (zj({
              kind: "battery"
            }), (0, iq.A)())
          } else if ("baf2RxAlarm" === tt) Ft.YB(jt);
          else if ("baf2Bomb" === tt) kt.YB(jt, ot.getPositionView(Kt));
          else if ("baf2Fallout" === tt) wt.YB(jt);
          else if ("baf2ColBeams" === tt) tj.onBeams(jt);
          else if ("baf2ColStatus" === tt) {
            const tt = jt;
            var gt, Xt;
            if (tj.onStatus(tt), tt.baf2ColOpen) tj.onOpen(null !== (gt = null === (Xt = ot.Ndt(Kt)) || void 0 === Xt ? void 0 : Xt.name) && void 0 !== gt ? gt : null), zj({
              kind: "collider"
            }), (0, iq.A)()
          } else if ("baf2Terminal" === tt) {
            const tt = jt;
            var Et;
            if (st.apply(tt)) tt.baf2TermReset && (zj({
              kind: "terminal"
            }), (0, iq.A)());
            else "terminal" === (null === (Et = Dt.get()) || void 0 === Et ? void 0 : Et.kind) && (Dt.set(null), (0, iq.l)())
          } else if ("baf2Core" === tt) {
            var yt;
            const tt = jt;
            if (Qt(!0 === tt.baf2CoreNuclear), function(tt, jt) {
                return "core" === (null === tt || void 0 === tt ? void 0 : tt.kind) && jt.baf2CoreTier > tt.core.message.baf2CoreTier
              }(Dt.get(), tt)) return void(0, iq.l)();
            if (tt.baf2CoreRefresh && "core" !== (null === (yt = Dt.get()) || void 0 === yt ? void 0 : yt.kind)) return;
            zj({
              kind: "core",
              core: Jr(tt, Rt)
            }), tt.baf2CoreRefresh || (0, iq.A)()
          } else if ("baf2WrenchUndo" === tt) {
            const {
              baf2WrenchPos: tt,
              baf2WrenchBlock: bt
            } = jt;
            ot.WG(tt[0], tt[1], tt[2], bt)
          } else if ("baf2Toast" === tt) {
            const tt = jt;
            ut.heard(performance.now(), tt.baf2ToastMs), lt.show(tt)
          } else if ("baf2Area" === tt) Yt.arrive(jt, null !== Dt.get());
          else if ("baf2Quest" === tt) {
            const tt = jt;
            Qt(!0 === tt.baf2QuestNuclear), zt.set(tt, function(tt, jt) {
              var bt, dt, qt, Kt, Wt;
              const Dt = [];
              for (const [, , Jt, , , , , , Vt, pt] of tt.baf2QuestSteps) null !== Jt && Dt.push(Jt), Dt.push(...null !== Vt && void 0 !== Vt ? Vt : [], ...null !== pt && void 0 !== pt ? pt : []);
              tt.baf2QuestReward && Dt.push(tt.baf2QuestReward);
              const Qt = null === (bt = tt.baf2QuestSide) || void 0 === bt ? void 0 : bt[2][2];
              Qt && Dt.push(Qt), Dt.push(...null !== (dt = null === (qt = tt.baf2QuestSide) || void 0 === qt ? void 0 : qt[2][8]) && void 0 !== dt ? dt : [], ...null !== (Kt = null === (Wt = tt.baf2QuestSide) || void 0 === Wt ? void 0 : Wt[2][9]) && void 0 !== Kt ? Kt : []);
              for (const [Jt] of null !== (Ct = tt.baf2QuestAlso) && void 0 !== Ct ? Ct : []) {
                var Ct;
                Dt.push(Jt)
              }
              return jt(Dt)
            }(tt, Rt)), dr(tt.baf2QuestTier)
          } else if ("baf2Route" === tt) ! function(tt, jt) {
            let {
              baf2RouteCells: bt,
              baf2RouteInto: dt
            } = jt;
            0 !== bt.length && dt ? tt.setRouteChevrons({
              cells: bt.map(((tt, jt) => {
                const [qt, , Kt] = function(tt, jt, bt) {
                  const dt = bt + 1 < tt.length ? tt[bt + 1] : jt;
                  return [dt[0] - tt[bt][0], 0, dt[2] - tt[bt][2]]
                }(bt, dt, jt);
                return {
                  pos: tt,
                  way: [qt, Kt]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : tt.setRouteChevrons(null)
          }(ot, jt);
          else if ("baf2QuestBook" === tt) zt.setBook(jt);
          else if ("baf2Stalls" === tt) It.set(jt.baf2StallCells);
          else if (tt === nb.o) nt.onMoves(jt);
          else if (tt === nb.i) nt.onLines(jt);
          else if ("baf2Labels" === tt) St.YB(jt);
          else if ("baf2DropMap" === tt) zj({
            kind: "dropMap",
            dropMap: jt
          }), (0, iq.A)();
          else if ("baf2Islands" === tt) {
            var ft, jj;
            const tt = jt;
            if (rt.syncIslandEdits(tt.baf2IslandsAnswered), !tt.baf2IslandsOpen && "islands" !== (null === (ft = Dt.get()) || void 0 === ft ? void 0 : ft.kind)) return;
            if (tt.baf2IslandsOpen) {
              var bj, dj;
              const jt = Rq.e.get("openEverythingMenuName"),
                bt = rt.sent() >= nj,
                dt = "other" !== (Ij = {
                  askedAtMs: Tj,
                  askSent: bt,
                  reaskedAtMs: oj,
                  nowMs: Date.now(),
                  panel: null !== (bj = null === (dj = Dt.get()) || void 0 === dj ? void 0 : dj.kind) && void 0 !== bj ? bj : null,
                  inGameMenu: Rq.e.get("openInGameMenuName"),
                  everythingMenu: null === jt ? null : jt === Vb.t.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== tt.baf2IslandsFocusInvite
                }).everythingMenu && (!!Ij.focusInvite || "islands" === Ij.panel && "clientGame" === Ij.inGameMenu || !(Ij.nowMs - Ij.reaskedAtMs < vQ) && (Ij.askSent && Ij.nowMs - Ij.askedAtMs < vQ ? "core" === Ij.panel && "clientGame" === Ij.inGameMenu && null === Ij.everythingMenu : "shop" === Ij.everythingMenu || null === Ij.inGameMenu));
              if (bt && (Tj = -1 / 0), oj = -1 / 0, !dt) return void ij()
            }
            const bt = (Kj = tt.baf2IslandsOpen, Wj = "islands" === (null === (jj = Dt.get()) || void 0 === jj ? void 0 : jj.kind), Jj = rj, Vj = Date.now(), Kj && !Wj && Vj - Jj < vQ);
            zj({
              kind: "islands",
              islands: tt,
              arrivedAtMs: Date.now(),
              backToCore: OQ(Dt.get())
            }), bt && (rj = -1 / 0, oj = Date.now(), rt.send(Lt)), tt.baf2IslandsOpen && ("clientGame" !== Rq.e.get("openInGameMenuName") && (0, zq.i)(), (0, iq.A)())
          } else if ("baf2CoopTransfer" === tt) {
            var qj;
            const tt = jt;
            tt.baf2TransferOn ? (zj({
              kind: "transfer",
              transfer: tt,
              arrivedAtMs: Date.now()
            }), (0, iq.A)()) : "transfer" === (null === (qj = Dt.get()) || void 0 === qj ? void 0 : qj.kind) && (0, iq.l)()
          } else "baf2IslandLeft" === tt ? (Yt.dropHeld(), null !== Dt.get() && lj(), "inventory" === Rq.e.get("openInGameMenuName") && (0, zq.i)()) : "baf2Arc" === tt ? Dj.YB(ot, jt) : "baf2Blade" === tt ? aj.onBlade(ot, jt) : "baf2JetFlame" === tt ? Qj.YB(ot, jt) : "baf2GearPower" === tt && Cj.YB(jt);
          var Kj, Wj, Jj, Vj, Ij
        }
      };
      return Nj
    }
  },
  39955: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt,
      d: () => Dt
    });
    var dt = bt(348),
      qt = bt(35472),
      Kt = bt(4507);

    function Wt(tt) {
      const jt = (0, Kt.b)(tt);
      return (0, dt.$b)(tt, void 0 === jt ? void 0 : (0, qt.displayNameOf)(jt))
    }

    function Dt(tt, jt) {
      return tt(Wt(jt))
    }
  },
  39983: (tt, jt, bt) => {
    function dt(tt, jt, bt) {
      const dt = new Set,
        qt = new ResizeObserver(bt),
        Kt = () => {
          const jt = new Set(document.querySelectorAll(tt));
          let Kt = !1;
          for (const tt of dt) jt.has(tt) || (qt.unobserve(tt), dt.delete(tt), Kt = !0);
          for (const tt of jt) dt.has(tt) || (qt.observe(tt), Wt.observe(tt, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), dt.add(tt));
          Kt && bt()
        },
        Wt = new MutationObserver((jt => {
          jt.some((tt => "attributes" === tt.type)) && bt(), jt.some((jt => function(tt, jt, bt) {
            if ("childList" !== tt.type) return !1;
            for (const dt of tt.addedNodes)
              if (dt instanceof Element && (dt.matches(jt) || dt.querySelector(jt))) return !0;
            for (const dt of tt.removedNodes)
              if (dt instanceof Element)
                for (const tt of bt)
                  if (dt.contains(tt)) return !0;
            return !1
          }(jt, tt, dt))) && Kt()
        }));
      Wt.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Dt of jt) qt.observe(Dt);
      return window.addEventListener("resize", bt), Kt(), bt(), () => {
        qt.disconnect(), Wt.disconnect(), window.removeEventListener("resize", bt)
      }
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  39965: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt
    });
    var dt = bt(39960);
    const qt = 5,
      Kt = [0, 0, 0],
      Wt = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Dt(tt, jt, bt, Dt, Qt, Ct) {
      let [Jt, Vt, pt] = Dt;
      const It = (Jt + .5 - bt[0]) ** 2 + (Vt - bt[1]) ** 2 + (pt + .5 - bt[2]) ** 2;
      let Tt = null;
      It <= Ct ** 2 && (Kt[0] = Jt + .5, Kt[1] = Vt + Qt, Kt[2] = pt + .5, Tt = jt.projectWorldPosToViewport(Kt));
      const nt = null !== Tt && Tt.x > -qt && Tt.x < 100 + qt && Tt.y > -qt && Tt.y < 100 + qt;
      return (0, dt.f)(tt, !nt), nt ? (Wt.x = Tt.x, Wt.y = Tt.y, Wt.distSq = It, Wt) : null
    }
  },
  39957: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      h: () => Dt,
      j: () => Wt
    });
    var dt = bt(3512);
    const qt = "(max-height: 420px), (max-width: 650px)";

    function Kt() {
      return (0, dt.c)(qt)
    }

    function Wt(tt) {
      return (0, dt.i)(qt, tt)
    }

    function Dt() {
      return (0, dt.f)(qt)
    }
  },
  39960: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      f: () => Kt
    });
    const dt = new WeakMap;

    function qt(tt) {
      let jt = dt.get(tt);
      return jt || (jt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, dt.set(tt, jt)), jt
    }

    function Kt(tt, jt) {
      const bt = qt(tt);
      bt.hidden !== jt && (bt.hidden = jt, tt.hidden = jt)
    }

    function Wt(tt, jt, bt) {
      const dt = qt(tt);
      dt.x === jt && dt.y === bt || (dt.x = jt, dt.y = bt, tt.style.translate = `${jt}vw ${bt}vh`)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);