export const id = 13;
export const ids = [13];
export const modules = {
  38694: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      f: () => uw
    });
    const Fw = new Map;

    function Dw(ww) {
      var Pw;
      return null === ww ? null : null !== (Pw = Fw.get(ww)) && void 0 !== Pw ? Pw : null
    }

    function uw(ww, Pw) {
      return Fw.set(ww, Pw), () => {
        Fw.get(ww) === Pw && Fw.delete(ww)
      }
    }
  },
  66422: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(46418);
    const Dw = [0, 0, 0];
    class uw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dw;
        this.pool = ww, this.origin = Pw, this.count = 0, this.free = []
      }
      take() {
        var ww;
        const Pw = null !== (ww = this.free.pop()) && void 0 !== ww ? ww : this.count++;
        return Pw >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Pw + 1)), this.hide(Pw), Pw
      }
      release(ww) {
        this.hide(ww), this.free.push(ww)
      }
      write(ww, Pw, Uw, Dw) {
        const {
          records: uw
        } = this.pool, {
          origin: jw
        } = this, pw = ww * Fw.d;
        uw[pw] = Pw - jw[0], uw[pw + 1] = Uw - jw[1], uw[pw + 2] = Dw - jw[2], uw[pw + Fw.e] = 0, this.pool.markDirty(ww)
      }
      hide(ww) {
        this.pool.records[ww * Fw.d + Fw.e] = 1, this.pool.markDirty(ww)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class jw {
      constructor(ww, Pw, Uw) {
        this.api = ww, this.model = Pw, this.initialCapacity = Uw, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ww) {
        let Pw = this.kinds.get(ww);
        if (void 0 === Pw) {
          const Uw = this.api.createInstancePool({
            ...this.model,
            item: ww
          }, this.initialCapacity);
          null === Uw || void 0 === Uw || Uw.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Pw = Uw && new uw(Uw, this.origin), this.kinds.set(ww, Pw)
        }
        return Pw
      }
      follow(ww) {
        const {
          origin: Pw
        } = this;
        if (Math.abs(ww[0] - Pw[0]) <= 512 && Math.abs(ww[1] - Pw[1]) <= 512 && Math.abs(ww[2] - Pw[2]) <= 512) return !1;
        Pw[0] = Math.floor(ww[0]), Pw[1] = Math.floor(ww[1]), Pw[2] = Math.floor(ww[2]);
        for (const Uw of this.kinds.values()) null === Uw || void 0 === Uw || Uw.pool.setOrigin(Pw[0], Pw[1], Pw[2]);
        return !0
      }
      commit() {
        for (const ww of this.kinds.values()) null === ww || void 0 === ww || ww.commit()
      }
      dispose() {
        for (const ww of this.kinds.values()) null === ww || void 0 === ww || ww.dispose();
        this.kinds.clear()
      }
    }
  },
  66391: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Tg
    });
    var Fw = Uw(76);
    const Dw = [{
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
      uw = 10;
    let jw = !0;

    function pw() {
      return jw
    }

    function ow(ww) {
      jw = ww
    }
    const Lw = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Kw() {
      return jw ? Dw.length : uw
    }

    function tw(ww) {
      var Pw, Uw;
      return null !== (Pw = null === (Uw = Dw[ww - 1]) || void 0 === Uw ? void 0 : Uw.reactorTier) && void 0 !== Pw ? Pw : 0
    }

    function ew(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tw(ww) > 0;
      return Uw && !jw ? "hidden" : ww <= Pw ? "open" : Uw ? Pw < 5 ? "hidden" : Pw < uw ? "teaser" : "locked" : "locked"
    }

    function Qw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: Fw,
        n: Dw
      } = Zw(ww);
      return {
        key: Pw[Fw],
        params: {
          [Fw]: Uw ? String(Dw) : Dw
        }
      }
    }
    const hw = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function Ew(ww, Pw) {
      return tw(ww) > 0 && Pw < uw
    }

    function Zw(ww) {
      const Pw = tw(ww);
      if (Pw > 0) return {
        kind: "atomic",
        n: Pw,
        short: `A${Pw}`
      };
      const Uw = function(ww) {
        return ww >= 6 && ww <= 10 ? ww - 6 + 1 : 0
      }(ww);
      return Uw > 0 ? {
        kind: "stage",
        n: Uw,
        short: `S${Uw}`
      } : {
        kind: "tier",
        n: ww,
        short: String(ww)
      }
    }

    function gw(ww) {
      return Dw[Math.max(1, Math.min(ww, Dw.length)) - 1]
    }

    function Ww(ww, Pw) {
      return ww < Pw ? function(ww) {
        var Pw;
        return null !== (Pw = Dw[ww]) && void 0 !== Pw ? Pw : null
      }(ww) : null
    }
    const nw = "baf2CoreRequest";

    function sw(ww) {
      var Pw;
      return null !== (Pw = ww.baf2CoreOpen) && void 0 !== Pw ? Pw : uw
    }
    const aw = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Aw(ww) {
      return aw.includes(ww)
    }
    const lw = (ww, Pw) => Pw.map((Pw => [Pw, [ww]])),
      dw = Object.fromEntries([...lw("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...lw("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...lw("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...lw("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...lw("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...lw("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...lw("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...lw("Parts Bench", ["Focus Lens"]), ...lw("Machine Bench", ["Laser", "Collider"]), ...lw("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...lw("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...lw("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...lw("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...lw("Tool Bench", ["Mob Cage"]), ...lw("Tool Bench", ["Pocket Terminal"]), ...lw("Tool Bench", ["Comet Beacon"]), ...lw("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function Hw(ww) {
      var Pw;
      return null !== (Pw = dw[ww]) && void 0 !== Pw ? Pw : ["Workbench"]
    }

    function qw(ww) {
      return Hw(ww)[0]
    }
    Dw.slice(1).map(((ww, Pw) => `Core Tier ${Pw+2}`));
    var Mw = Uw(12813);
    const mw = ["on", "hud", "off"];

    function fw(ww) {
      return "on" === ww
    }
    const Bw = "baf2RxRequest";

    function zw(ww, Pw) {
      for (var Uw = arguments.length, Fw = new Array(Uw > 2 ? Uw - 2 : 0), Dw = 2; Dw < Uw; Dw++) Fw[Dw - 2] = arguments[Dw];
      return {
        baf2RxAt: [ww[0], ww[1], ww[2]],
        baf2RxVerb: Pw,
        baf2RxArgs: Fw
      }
    }
    const Yw = 2,
      Sw = 4,
      iw = 8,
      kw = 16,
      xw = 32,
      Gw = 64,
      vw = 128,
      Cw = 256,
      yw = 512;
    var Rw = Uw(472);
    const Ow = "Mob Farm",
      Tw = {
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
      Jw = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Vw = {
        1: 20,
        2: 60,
        3: 120
      },
      rw = "Caged ",
      Iw = " Spawner Block";

    function Xw(ww) {
      return `lifeform:${(0,Rw.Jd)(ww)}`
    }

    function Nw(ww) {
      if (!ww) return null;
      if (ww.startsWith(rw)) {
        const Pw = ww.slice(6);
        return Jw.includes(Pw) ? Pw : null
      }
      if (ww.endsWith(Iw)) {
        const Pw = ww.slice(0, -14);
        return void 0 !== Tw[Pw] ? Pw : null
      }
      return null
    }

    function bw(ww) {
      return !0 === ww.mobFarm
    }

    function wP(ww, Pw) {
      return Vw[Tw[Pw]] * ww.opMs / 1e3
    }
    const PP = new Map;
    const UP = "baf2IslandsRequest",
      FP = "baf2CoopRequest";

    function DP(ww) {
      const Pw = Dw.findIndex((Pw => Pw.unlocks.includes(ww)));
      return Pw < 0 ? 1 : Pw + 1
    }

    function uP(ww) {
      return Math.floor(ww).toLocaleString("en-US")
    }
    var jP = Uw(45532);
    const pP = "baf2TerminalRequest";

    function oP(ww, Pw) {
      const Uw = "number" === typeof ww ? ww : "one" === ww ? 1 : "stack" === ww ? 99 : Pw;
      return Math.min(Pw, Uw)
    }
    const LP = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function KP(ww) {
      return [0, 1, 2, 3].map((Pw => 0 !== (ww & 1 << Pw)))
    }

    function tP(ww) {
      const Pw = [];
      for (let Uw = 8; Uw + 2 < ww.length; Uw += 3) Pw.push([ww[Uw], ww[Uw + 1], ww[Uw + 2]]);
      return {
        focus: [ww[0], ww[1], ww[2]],
        lasers: KP(ww[3]),
        open: KP(ww[4]),
        live: KP(ww[5]),
        on: 1 === ww[6],
        state: LP[ww[7]],
        blockers: Pw
      }
    }
    const eP = "baf2ColRequest",
      QP = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      hP = [{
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
    const EP = "Biomass",
      ZP = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function gP(ww) {
      return {
        input: EP,
        inputAmount: 1,
        output: ww,
        outputAmount: 1
      }
    }
    const WP = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      nP = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      sP = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      aP = function(ww, Pw) {
        return {
          input: ww,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: Pw,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      AP = function(ww, Pw) {
        return {
          ...aP(ww, Pw, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      lP = nP.map((ww => AP(ww, "Biomass", 2))),
      dP = {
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
          recipes: [aP("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), aP("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), aP("Raw Gold", "Gold Grit", 2), aP("Messy Stone", "Sand"), aP("Gravel", "Sand"), aP("Raw Voltite", "Voltite Dust", 2), aP("Moonstone", "Moonstone Dust", 4), aP("Wheat Seeds", "Fertiliser"), aP("Raw Uranium", "Uranium Grit", 2), AP("Mossy Messy Stone", "Sand"), ...lP],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [aP("Iron Grit", "Iron Bar"), aP("Copper Grit", "Copper Bar"), aP("Gold Grit", "Gold Bar"), aP("Raw Iron", "Iron Bar"), aP("Raw Copper", "Copper Bar"), aP("Raw Gold", "Gold Bar"), aP("Sand", "Glass"), aP("Messy Stone", "Stone"), ...Rw.Sc.map((ww => aP(ww, "Charcoal", 1, 4))), aP("Wheat", "Bread", 1, 2), ...nP.map(((ww, Pw) => AP(ww, sP[Pw])))],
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
          recipes: [aP("Iron Bar", "Iron Plate"), aP("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [aP("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [aP("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [aP("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), aP("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), aP("Raw Gold", "Gold Grit", 3), aP("Raw Voltite", "Voltite Dust", 3), aP("Messy Stone", "Sand", 2), aP("Gravel", "Sand", 2), aP("Moonstone", "Moonstone Dust", 6), aP("Raw Uranium", "Uranium Grit", 3), AP("Mossy Messy Stone", "Sand", 2), ...lP],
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
          table: QP
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [aP("Coal", "Diamond", 1, 24), aP("Voltite Dust", "Moonstone", 1, 12)],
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
        ...jP.h
      },
      HP = {
        Crusher: [aP("Spent Pellet", "Glow Dust"), aP("Wheat Seeds", "Biomass"), aP("Wheat", "Biomass"), aP("Dead Bush", "Biomass"), aP("Dusk Moss", "Biomass"), aP("Rotten Flesh", "Biomass"), aP("Bone", "Biomass", 2)],
        "Shatter Mill": [aP("Spent Pellet", "Glow Dust"), aP("Wheat Seeds", "Biomass"), aP("Wheat", "Biomass"), aP("Dead Bush", "Biomass"), aP("Dusk Moss", "Biomass"), aP("Rotten Flesh", "Biomass"), aP("Bone", "Biomass", 2), ...Rw.Sc.map((ww => aP(ww, "Biomass")))],
        Smelter: [aP("Biomass", "Fertiliser", 2)],
        Press: [aP("Coal", "Graphite", 1, 4)]
      },
      qP = "Power Coupler",
      MP = "Advanced Coupler",
      mP = "Nova Coupler",
      fP = [{
        item: qP,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: MP,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: mP,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const BP = new Map;

    function zP(ww) {
      var Pw, Uw;
      return null !== (Pw = null !== (Uw = ww.fuelSlot) && void 0 !== Uw ? Uw : ww.couplerSlot) && void 0 !== Pw ? Pw : null
    }

    function YP(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!ww.couplable) throw new Error(`${ww.kind} takes no Power Coupler`);
      let Uw = BP.get(ww);
      Uw || (Uw = [], BP.set(ww, Uw));
      let Fw = Uw[Pw];
      if (!Fw) {
        var Dw;
        const {
          divisor: uw,
          powerPerS: jw
        } = fP[Pw - 1], pw = ww.opMs / uw, ow = void 0 !== ww.fluidMade || void 0 !== ww.cryoMade ? ww.powerPerOp : jw * pw / 1e3;
        Fw = {
          ...ww,
          fuelSlot: null,
          couplerSlot: null !== (Dw = zP(ww)) && void 0 !== Dw ? Dw : void 0,
          opMs: pw,
          powerPerOp: ow,
          coupled: !0
        }, Pw > 1 && (Fw = {
          ...Fw,
          couplerLevel: Pw
        }), Uw[Pw] = Fw
      }
      return Fw
    }
    const SP = new Map;
    const iP = new Map;

    function kP(ww, Pw) {
      if (null === Pw || (Uw = Pw, !ZP.includes(Uw))) return ww;
      var Uw;
      let Fw = iP.get(Pw);
      return Fw || (Fw = {
        ...ww,
        recipes: [gP(Pw)]
      }, iP.set(Pw, Fw)), Fw
    }

    function xP(ww) {
      return !0 === ww.synth
    }
    const GP = (ww, Pw, Uw, Fw) => ({
        output: ww,
        outputAmount: Pw,
        tier: Uw,
        inputs: Fw.map((ww => {
          let [Pw, Uw] = ww;
          return {
            item: Pw,
            amount: Uw
          }
        }))
      }),
      vP = Object.fromEntries([GP("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), GP("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), GP("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), GP("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), GP("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), GP("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), GP("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), GP("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), GP("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), GP("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), GP("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), GP("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), GP("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), GP("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), GP("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), GP("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), GP("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), GP("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), GP("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), GP("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), GP("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), GP("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), GP("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), GP("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), GP("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), GP("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), GP("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), GP("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), GP("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), GP("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((ww => [ww.output, ww]))),
      CP = new Map;

    function yP(ww, Pw) {
      let Uw = dP[ww];
      if (Pw.atomic && (Uw = function(ww) {
          const Pw = HP[ww.kind];
          if (!Pw) return ww;
          let Uw = SP.get(ww.kind);
          if (!Uw) {
            const Fw = new Set(Pw.map((ww => ww.input))),
              Dw = ww.recipes.filter((ww => !Fw.has(ww.input)));
            Uw = {
              ...ww,
              recipes: [...Dw, ...Pw]
            }, SP.set(ww.kind, Uw)
          }
          return Uw
        }(Uw)), Uw.synth) return kP(Uw, Pw.taught);
      if (Pw.coupled && Uw.couplable) return YP(Uw, Pw.level);
      const Fw = Uw.inputSlots && null !== Pw.taught ? vP[Pw.taught] : void 0;
      if (!Fw) return Uw;
      const Dw = `${ww}|${Fw.output}`;
      let uw = CP.get(Dw);
      return uw || (uw = {
        ...Uw,
        bench: Fw
      }, CP.set(Dw, uw)), uw
    }
    const RP = ["Diamond", "Moonstone"];

    function OP(ww) {
      return new Set(ww.flatMap((ww => ww.bonus ? [ww.output, ww.bonus.item] : [ww.output])).filter((ww => !RP.includes(ww))))
    }
    const cP = Object.values(dP).flatMap((ww => ww.recipes));
    OP(cP.filter((ww => !0 !== ww.nuclear))), OP([...cP.filter((ww => !0 === ww.nuclear)), ...Object.values(HP).flat()]);

    function TP(ww) {
      return null === ww.inputSlot && void 0 === ww.inputSlots && void 0 === ww.powerMade && void 0 === ww.fluidMade && !ww.treeCutter && void 0 === ww.table
    }

    function JP(ww) {
      return !0 === ww.treeCutter
    }
    const VP = ["Voltite Cell"];

    function rP(ww) {
      var Pw, Uw;
      return null !== (Pw = null === (Uw = ww.fuels) || void 0 === Uw ? void 0 : Uw.some((ww => VP.includes(ww)))) && void 0 !== Pw && Pw
    }
    const IP = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(Rw.Sc.map((ww => [ww, 8e3]))),
        ...Object.fromEntries(Rw.fd.map((ww => [ww, 2e3]))),
        "Voltite Cell": 12e4
      },
      XP = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      NP = {
        "Uranium Deposit": 4e3
      };

    function bP(ww) {
      var Pw;
      return null !== (Pw = Object.keys(XP).find((Pw => XP[Pw] === ww))) && void 0 !== Pw ? Pw : null
    }

    function wU(ww) {
      return WP.includes(ww)
    }

    function PU(ww) {
      return !0 !== ww.nuclear || pw()
    }
    var UU = Uw(459);
    var FU = Uw(12887),
      DU = Uw(12823),
      uU = Uw(12897),
      jU = Uw(12885);
    const pU = "Reactor Controller",
      oU = "Reactor Port",
      LU = "Battery Cell",
      KU = ["fuel", "water", "waste"],
      tU = {
        fuel: oU,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      eU = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      QU = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      hU = "Reactor Frame",
      EU = "Reactor Glass",
      ZU = {
        edge: [hU],
        cap: [EU, oU],
        wall: [EU, oU],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [pU]
      },
      gU = {
        edge: [LU],
        cap: [LU],
        wall: [LU],
        inside: [LU],
        ctrl: [LU]
      },
      WU = ["edge", "cap", "wall", "inside"],
      nU = ["Reactor Slag"];

    function sU(ww) {
      return nU.includes(aU(ww))
    }

    function aU(ww) {
      const Pw = ww.indexOf("|");
      return Pw < 0 ? ww : ww.slice(0, Pw)
    }

    function AU(ww) {
      return aU(ww) === pU ? "reactor" : null
    }

    function lU(ww) {
      return aU(ww) !== oU ? null : ww.endsWith("|Water") ? "water" : ww.endsWith("|Waste") ? "waste" : "fuel"
    }

    function dU(ww) {
      const Pw = lU(ww);
      return null === Pw ? null : MU(tU[KU[(KU.indexOf(Pw) + 1) % KU.length]], function(ww) {
        return ww.includes(HU)
      }(ww))
    }
    const HU = "|meta|rot1|Formed",
      qU = new Set([hU, EU, oU]);

    function MU(ww, Pw) {
      var Uw;
      const Fw = aU(ww);
      if (!qU.has(Fw)) return ww;
      if (Fw !== oU) return Pw ? Fw + HU : Fw;
      const Dw = null !== (Uw = lU(ww)) && void 0 !== Uw ? Uw : "fuel";
      return Pw ? "fuel" === Dw ? Fw + HU : `${Fw}${HU}|${"water"===Dw?"Water":"Waste"}` : tU[Dw]
    }

    function mU(ww, Pw) {
      const Uw = VU(ww, Pw);
      if ("Air" === Uw) return !1;
      const Fw = "reactor" === ww ? ZU : gU;
      return WU.some((ww => Fw[ww].includes(Uw))) || "reactor" === ww && nU.includes(Uw)
    }

    function fU(ww) {
      return QU[ww]
    }

    function BU(ww) {
      var Pw;
      return null !== (Pw = eU[ww]) && void 0 !== Pw ? Pw : eU[1]
    }

    function zU(ww) {
      const [Pw, , Uw] = BU(ww);
      return [Uw, 0, -Pw]
    }

    function YU(ww, Pw, Uw, Fw, Dw, uw) {
      return {
        ctrl: [ww[0], ww[1], ww[2]],
        rot: eU[Pw] ? Pw : 1,
        w: Uw,
        h: Fw,
        d: Dw,
        cu: uw[0],
        cv: uw[1]
      }
    }

    function SU(ww, Pw) {
      return "reactor" === ww ? [Math.floor((Pw - 1) / 2), 0] : [0, 0]
    }

    function iU(ww, Pw, Uw, Fw, Dw) {
      let uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ww.rot;
      if (Uw === ww.w && Fw === ww.h && Dw === ww.d && uw === ww.rot) return ww;
      const [jw] = SU(Pw, ww.w);
      if (ww.cu === jw && ww.cv <= 1) return YU(ww.ctrl, uw, Uw, Fw, Dw, SU(Pw, Uw));
      const pw = (ww, Pw) => Math.max(1, Math.min(Pw, ww));
      return YU(ww.ctrl, uw, Uw, Fw, Dw, [pw(ww.cu, Uw - 2), 0 === ww.cv ? 0 : pw(ww.cv, Fw - 2)])
    }
    const kU = 11,
      xU = 2 * kU + 1;
    new Uint8Array(xU * xU * xU);

    function GU(ww) {
      return ww.w * ww.h * ww.d
    }

    function vU(ww) {
      const Pw = zU(ww.rot);
      return [ww.ctrl[0] - Pw[0] * ww.cu, ww.ctrl[1] - ww.cv, ww.ctrl[2] - Pw[2] * ww.cu]
    }

    function CU(ww) {
      return ww.cv * ww.d * ww.w + ww.cu
    }

    function yU(ww, Pw) {
      const Uw = Pw % ww.w,
        Fw = Math.floor(Pw / ww.w) % ww.d;
      return [Uw, Math.floor(Pw / (ww.w * ww.d)), Fw]
    }

    function RU(ww, Pw) {
      const [Uw, Fw, Dw] = yU(ww, Pw), uw = vU(ww), jw = BU(ww.rot), pw = zU(ww.rot);
      return [uw[0] + pw[0] * Uw - jw[0] * Dw, uw[1] + Fw, uw[2] + pw[2] * Uw - jw[2] * Dw]
    }

    function OU(ww, Pw) {
      const Uw = vU(ww),
        Fw = BU(ww.rot),
        Dw = zU(ww.rot),
        uw = Pw[0] - Uw[0],
        jw = Pw[2] - Uw[2],
        pw = uw * Dw[0] + jw * Dw[2],
        ow = -(uw * Fw[0] + jw * Fw[2]),
        Lw = Pw[1] - Uw[1];
      return pw < 0 || pw >= ww.w || Lw < 0 || Lw >= ww.h || ow < 0 || ow >= ww.d ? -1 : (Lw * ww.d + ow) * ww.w + pw
    }

    function cU(ww, Pw) {
      if (Pw === CU(ww)) return "ctrl";
      const [Uw, Fw, Dw] = yU(ww, Pw), uw = 0 === Fw || Fw === ww.h - 1, jw = Number(0 === Uw || Uw === ww.w - 1) + Number(uw) + Number(0 === Dw || Dw === ww.d - 1);
      return jw >= 2 ? "edge" : 1 === jw ? uw ? "cap" : "wall" : "inside"
    }

    function TU(ww, Pw) {
      const [Uw, Fw, Dw] = yU(ww, Pw);
      return 0 === Uw || Uw === ww.w - 1 || 0 === Fw || Fw === ww.h - 1 || 0 === Dw || Dw === ww.d - 1 ? -1 : ((Fw - 1) * (ww.d - 2) + (Dw - 1)) * (ww.w - 2) + (Uw - 1)
    }

    function JU(ww, Pw) {
      const Uw = ww.w - 2,
        Fw = ww.d - 2,
        Dw = Pw % Uw + 1,
        uw = Math.floor(Pw / Uw) % Fw + 1;
      return ((Math.floor(Pw / (Uw * Fw)) + 1) * ww.d + uw) * ww.w + Dw
    }

    function VU(ww, Pw) {
      const Uw = aU(Pw);
      return "reactor" === ww && Uw === pU ? hU : Uw
    }

    function rU(ww, Pw, Uw) {
      const Fw = "ctrl" === Pw ? aU(Uw) : VU(ww, Uw);
      return ("reactor" === ww ? ZU : gU)[Pw].includes(Fw) ? "ok" : "Air" === Fw ? "missing" : mU(ww, Uw) ? "wrong" : "blocked"
    }

    function IU(ww, Pw) {
      return "battery" === ww ? LU : "inside" === Pw ? null : function(ww, Pw) {
        if ("inside" === Pw || "ctrl" === Pw || "battery" === ww) return null;
        return "edge" === Pw ? hU : EU
      }(ww, Pw)
    }
    const XU = {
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
      NU = "Collider",
      bU = "Laser",
      wF = "Star Alloy",
      PF = "Glow Dust",
      UF = [NU, "_Collider Focus"];

    function FF(ww) {
      return UF.indexOf(aU(ww))
    }

    function DF(ww) {
      return aU(ww) === bU
    }

    function uF(ww) {
      return [
        [ww[0], ww[1], ww[2]],
        [ww[0], ww[1] + 1, ww[2]]
      ]
    }
    const jF = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function pF(ww, Pw, Uw) {
      const Fw = jF[Pw];
      return [ww[0] + Fw[0] * Uw, ww[1], ww[2] + Fw[2] * Uw]
    }

    function oF(ww, Pw) {
      if (Pw[1] !== ww[1]) return null;
      const Uw = Pw[0] - ww[0],
        Fw = Pw[2] - ww[2];
      if (0 !== Uw === (0 !== Fw)) return null;
      const Dw = Math.abs(Uw + Fw);
      if (Dw > XU.LASER_D) return null;
      return {
        dir: Fw < 0 ? 0 : Uw > 0 ? 1 : Fw > 0 ? 2 : 3,
        rK: Dw
      }
    }

    function LF(ww, Pw, Uw) {
      const Fw = Pw => Math.abs(ww[0] - Pw[0]) <= 1 && Math.abs(ww[1] - Pw[1]) <= 1;
      return Fw(Pw) || Fw(Uw)
    }

    function KF(ww, Pw) {
      return function(ww, Pw, Uw, Fw) {
        return [0, 1, 2, 3].map((Dw => {
          for (let uw = 1; uw <= XU.LASER_D; uw++) {
            const jw = pF(ww, Dw, uw);
            if (LF([jw[0], jw[2]], Pw, Uw) || !Fw(jw)) return !1
          }
          return !0
        }))
      }(uF(ww)[1], Pw.spawnXZ, Pw.coreXZ, (ww => ww[1] >= FU.v && ww[1] < FU.v + FU.w && ww[0] >= Pw.minXZ[0] && ww[0] <= Pw.maxXZ[0] && ww[2] >= Pw.minXZ[1] && ww[2] <= Pw.maxXZ[1]))
    }
    const tF = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function eF(ww) {
      return Math.max(48 + 16 * ww, gw(ww).machineAllowance)
    }
    const QF = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function hF(ww) {
      const Pw = ww.split("|")[0];
      return QF.includes(Pw) ? "Solar Panel" : Pw === uU.b ? "Fluid Pipe" : FF(Pw) >= 0 ? "Collider" : (Uw = Pw, tF.includes(Uw) ? Pw : null);
      var Uw
    }
    const EF = "buildAFactory2Game:solarPanelDescription";
    const ZF = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function gF(ww, Pw) {
      var Uw;
      return null !== (Uw = ZF.find((Uw => {
        var Fw;
        return (null !== (Fw = ww.level(Uw)) && void 0 !== Fw ? Fw : 0) >= Pw
      }))) && void 0 !== Uw ? Uw : null
    }
    const WF = "buildAFactory2Game:";
    let nF = null;
    const sF = {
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
      aF = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      AF = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      lF = {
        "Loot Chest": `${WF}lookRuinChestName`
      };

    function dF(ww, Pw) {
      var Uw, Fw, Dw;
      let uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pw;
      if ("Solar Panel" === hF(Pw)) return {
        name: (0, Rw.Pd)(ww.displayName("Solar Panel")),
        detail: EF,
        detailItem: null
      };
      const jw = Pw.endsWith(" Ore"),
        ow = (nF ??= new Set([...Object.keys((0, DU.i)()), ...Object.keys((0, uU.r)())].map((ww => ww.split("|")[0]))), nF).has(Pw),
        Lw = jw || ow ? null : function(ww) {
          var Pw;
          return ww.endsWith(" Log") && !ww.startsWith("Barkless ") ? "lookLog" : ww.endsWith(" Sapling") ? "lookSapling" : ww.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Pw = sF[ww]) && void 0 !== Pw ? Pw : null
        }(Pw);
      if (!ww.isBlock(Pw) || !jw && !ow && null === Lw) return null;
      const Kw = null !== (Uw = lF[Pw]) && void 0 !== Uw ? Uw : (0, Rw.Xb)(Pw, null !== (Fw = ww.displayName(uw)) && void 0 !== Fw ? Fw : ww.displayName(Pw));
      if (null !== Lw) return {
        name: Kw,
        detail: `${WF}${Lw}`,
        detailItem: null
      };
      const tw = null !== (Dw = aF[Pw]) && void 0 !== Dw ? Dw : pw() ? AF[Pw] : void 0;
      if (ow && void 0 !== tw) return {
        name: Kw,
        detail: `${WF}${tw}`,
        detailItem: null
      };
      const ew = XP[Pw];
      if (void 0 !== ew) return {
        name: Kw,
        detail: `${WF}lookDeposit`,
        detailItem: (0, Rw.Xb)(ew, ww.displayName(ew))
      };
      const Qw = ww.harvestLevel(Pw);
      if (jw && "rock" === ww.harvestType(Pw) && 0 !== Qw) {
        const Pw = gF(ww, null !== Qw && void 0 !== Qw ? Qw : 0);
        if (Pw === ZF[0]) return {
          name: Kw,
          detail: `${WF}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== Pw) return {
          name: Kw,
          detail: `${WF}lookPickaxe`,
          detailItem: (0, Rw.Xb)(Pw, ww.displayName(Pw))
        }
      }
      return {
        name: Kw,
        detail: (0, Rw.Pd)(ww.description(Pw)),
        detailItem: null
      }
    }

    function HF(ww) {
      return ww < FU.v - 24
    }
    const qF = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const MF = "Wrench",
      mF = "Nova Wrench";

    function fF(ww) {
      return ww === MF || ww === mF
    }
    const BF = [...FU.Q, "Belt Lift", "Belt Drop"];
    const zF = ["Belt Lift", "Belt Drop"],
      YF = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function SF(ww) {
      return ww.split("|")[0]
    }

    function iF(ww) {
      const Pw = /\|rot(\d)/.exec(ww);
      return Pw ? Number(Pw[1]) : 1
    }

    function kF(ww) {
      return ww % 4 + 1
    }

    function xF(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === Pw && "" === Uw ? ww : `${ww}|meta|rot${Pw}${Uw}`
    }

    function GF(ww) {
      return SF(ww) === FU.H ? (0, FU.Z)(ww) ? "gateRight" : "gateLeft" : (0, FU.ab)(ww)
    }

    function vF(ww) {
      const Pw = SF(ww),
        Uw = iF(ww);
      if (FU.Q.includes(Pw)) return (0, FU.S)(Pw, kF(Uw), null);
      if (Pw === FU.k) return (0, FU.gb)(kF(Uw), (0, FU._)(ww));
      if (Pw === FU.I) {
        const Fw = YF[(0, FU.ab)(ww)];
        return null === Fw ? xF(Pw, kF(Uw)) : xF(Pw, Uw, FU.L[Fw])
      }
      return Pw === FU.H ? (0, FU.Z)(ww) ? xF(Pw, kF(Uw)) : xF(Pw, Uw, FU.r) : jU.d.includes(Pw) && !zF.includes(Pw) || wU(Pw) ? xF(Pw, kF(Uw)) : null
    }

    function CF(ww) {
      return jU.d.includes(ww) || wU(ww) || null !== hF(ww)
    }

    function yF(ww) {
      return "Solar Panel" === hF(ww)
    }
    const RF = "buildAFactory2Game:",
      OF = {
        leftFront: `${RF}lookSplitDetail_leftFront`,
        frontRight: `${RF}lookSplitDetail_frontRight`,
        gateRight: `${RF}lookGateDetail_gateRight`
      };

    function cF(ww, Pw) {
      var Uw;
      let Fw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Dw = GF(ww),
        uw = null === Dw ? null : `${RF}${Dw.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${Dw}`,
        jw = null === Dw ? null : null !== (Uw = OF[Dw]) && void 0 !== Uw ? Uw : null;
      if (fF(Pw) && Fw) {
        const Uw = SF(ww);
        return Pw === mF && pw() && function(ww) {
          return BF.includes(SF(ww))
        }(ww) ? {
          mode: uw,
          detail: jw,
          next: `${RF}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: uw,
          detail: jw,
          next: CF(Uw) && !yF(Uw) ? `${RF}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const ow = fF(Pw) ? vF(ww) : null;
      if (null === ow) return {
        mode: uw,
        detail: jw,
        next: null,
        nextState: null
      };
      const Lw = GF(ow);
      return null === Lw || iF(ow) !== iF(ww) ? {
        mode: uw,
        detail: jw,
        next: `${RF}lookWrenchTurn`,
        nextState: null
      } : {
        mode: uw,
        detail: jw,
        next: `${RF}lookWrenchNext`,
        nextState: `${RF}lookWrenchState_${Lw}`
      }
    }
    const TF = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const JF = "Arc Caster",
      VF = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      rF = (Object.values(VF), "Jet Chestplate"),
      IF = "Nova Jet Chestplate",
      XF = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      NF = Object.values(XF);

    function bF(ww, Pw, Uw) {
      return Math.min(function(ww) {
        return pw() && tw(ww) >= 5 ? 20 : 10
      }(Uw), Math.floor(function(ww, Pw) {
        return Math.max(0, ww) + (pw() ? Math.max(0, Pw) : 0)
      }(ww, Pw) / 5))
    }

    function wD(ww, Pw, Uw) {
      const Fw = bF(Pw, Uw, ww),
        Dw = tw(ww),
        uw = (Dw >= 3 ? 55 : Dw >= 1 ? 50 : ww >= 8 ? 45 : 30) + Fw,
        jw = Math.max(100 + Fw, 2 * uw);
      return {
        arcDamage: uw,
        arcPierce: ww >= 7 ? 2 : 1,
        arcChain: ww >= 10,
        barrierMax: (Dw >= 4 ? 100 : Dw >= 2 ? 90 : ww >= 9 ? 80 : ww >= 6 ? 60 : 40) + 5 * Fw,
        barrierRegenPerS: Dw >= 5 ? 20 : ww >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * Fw,
        novaShieldRegenPerS: 32,
        bladeDamage: jw,
        bladePunch: Math.round(.5 * jw),
        forgeRank: Fw
      }
    }
    const PD = {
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
    var UD = Uw(38694),
      FD = Uw(4355),
      DD = Uw(4349),
      uD = Uw(18),
      jD = Uw(2162),
      pD = Uw(1392),
      oD = Uw(1409),
      LD = Uw(1390),
      KD = Uw.n(LD);

    function tD(ww) {
      return !0 === ww.field
    }
    const eD = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function QD(ww) {
      return eD.has(ww) ? `buildAFactory2Game:itemPlural_${(0,Rw.Jd)(ww)}` : null
    }
    var hD = Uw(1527),
      ED = Uw(1853),
      ZD = Uw(2780),
      gD = Uw(2581),
      WD = Uw(1874),
      nD = Uw(42116),
      sD = Uw(25),
      aD = Uw(42109),
      AD = Uw(46428);
    const lD = "baf2QuestView",
      dD = "baf2PlayerY",
      HD = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class qD {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = ww, this.view = {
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
      set(ww, Pw) {
        var Uw, Fw, Dw, uw, jw, pw, ow, Lw;
        const Kw = JSON.stringify(ww.baf2QuestName) === JSON.stringify(this.view.name),
          tw = new Set(this.view.rows.filter((ww => ww.done)).map((ww => ww.id))),
          ew = new Set(this.view.rows.filter((ww => ww.justFinished)).map((ww => ww.id))),
          Qw = ww.baf2QuestSide,
          hw = null !== Qw && !0 === ww.baf2QuestSideFocus;
        let Ew = !1,
          Zw = 0;
        const gw = ww.baf2QuestSteps.map((ww => {
            const Pw = iD(ww, HD.has(ww[0]) ? ww[0] : "" + Zw++),
              Uw = Kw && Pw.done && !tw.has(Pw.id);
            return Pw.justFinished = Uw || Kw && Pw.done && ew.has(Pw.id), Ew ||= Uw, Pw
          })),
          Ww = SD(gw);
        Ww >= 0 && !hw && (gw[Ww].current = !0);
        const nw = !Kw && null !== ww.baf2QuestName,
          sw = JSON.stringify(Qw && [Qw[0], Qw[1]]),
          aw = sw === JSON.stringify(null !== (Uw = null === (Fw = this.view.side) || void 0 === Fw ? void 0 : Fw.name) && void 0 !== Uw ? Uw : null),
          Aw = null !== Qw && !this.sidesSeen.has(sw);
        Aw && this.sidesSeen.add(sw), this.serverTutorial = null !== (Dw = ww.baf2QuestTutorial) && void 0 !== Dw ? Dw : "on", (null !== (uw = ww.baf2QuestTutorialSeq) && void 0 !== uw ? uw : 0) >= this.pickSeq && this.endPick();
        const lw = !Kw || !aw || ww.baf2QuestTier !== this.view.tier;
        this.view = {
          name: ww.baf2QuestName,
          rows: gw,
          reward: ww.baf2QuestReward,
          goal: ww.baf2QuestGoal,
          pulse: this.view.pulse + (Ew || nw ? 1 : 0),
          itemNames: Pw,
          side: Qw && {
            name: [Qw[0], Qw[1]],
            row: {
              ...iD(Qw[2], "side"),
              current: hw
            },
            goal: null !== (jw = Qw[3]) && void 0 !== jw ? jw : null
          },
          sideCameUpAt: Aw ? Date.now() : this.view.sideCameUpAt,
          tier: ww.baf2QuestTier,
          core: ww.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (pw = ww.baf2QuestAlso) && void 0 !== pw ? pw : [],
          depth: null !== (ow = ww.baf2QuestDepth) && void 0 !== ow ? ow : null,
          tutorial: null !== (Lw = this.pickedTutorial) && void 0 !== Lw ? Lw : this.serverTutorial,
          tutorialKnown: !0
        }, this.Kt(), Ew && this.scheduleClear(), lw && this.requestBook()
      }
      setTutorial(ww) {
        return this.endPick(), this.pickedTutorial = ww, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Kt()
        }), AD.b), this.view = {
          ...this.view,
          tutorial: ww
        }, this.Kt(), this.pickSeq
      }
      onPlayerY(ww) {
        const Pw = Math.floor(ww);
        Pw !== this.playerY && (this.playerY = Pw, this.view.depth && sD.l.Kt(dD, Pw))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(ww) {
        this.view = {
          ...this.view,
          chapters: ww.baf2BookChapters
        }, this.Kt()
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
            rows: this.view.rows.map((ww => ww.justFinished ? {
              ...ww,
              justFinished: !1
            } : ww))
          }, this.Kt()
        }), 2400)
      }
      Kt() {
        sD.l.Kt(lD, this.view, !0)
      }
    }

    function MD(ww, Pw) {
      return ww.sideCameUpAt > 0 && Pw - ww.sideCameUpAt < 2400
    }

    function mD(ww) {
      return (null === ww.name || fD(ww)) && null === ww.side && null !== ww.chapters
    }

    function fD(ww) {
      var Pw;
      return "quest_forgeOngoing" === (null === (Pw = ww.name) || void 0 === Pw ? void 0 : Pw[0])
    }

    function BD(ww) {
      return ww.filter((ww => !HD.has(ww.key)))
    }

    function zD(ww) {
      return ww.key.startsWith("stepCraft")
    }

    function YD(ww, Pw) {
      const Uw = new Set,
        Fw = ww.side ? [...ww.rows, ww.side.row] : ww.rows;
      for (const uw of Fw)
        if (!uw.done) {
          !uw.item || Pw && !zD(uw) || Uw.add(uw.item);
          for (const [ww, Pw, Fw] of null !== (Dw = uw.chips) && void 0 !== Dw ? Dw : []) {
            var Dw;
            Pw < Fw && Uw.add(ww)
          }
        } return Uw
    }

    function SD(ww) {
      const Pw = ww.findIndex((ww => !ww.done && !ww.away));
      return Pw >= 0 ? Pw : ww.findIndex((ww => !ww.done))
    }

    function iD(ww, Pw) {
      let [Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw, tw] = ww;
      return {
        id: Pw,
        key: Uw,
        params: Fw,
        item: Dw,
        amount: uw,
        total: jw,
        done: pw,
        chips: null !== ow && void 0 !== ow ? ow : null,
        current: !1,
        away: !0 === Lw,
        madeFor: null !== Kw && void 0 !== Kw ? Kw : [],
        also: null !== tw && void 0 !== tw ? tw : [],
        justFinished: !1
      }
    }
    const kD = "baf2QuestItems",
      xD = new Set;
    let GD = new Set,
      vD = null;

    function CD(ww) {
      var Pw;
      const Uw = fw(ww.tutorial),
        Fw = Uw ? YD(ww, !0) : xD;
      "inventory" === (null === (Pw = pD.b.topDialog()) || void 0 === Pw ? void 0 : Pw.menu) ? (vD = null, (0, aD.w)(Fw)) : vD = Fw;
      const Dw = Uw ? YD(ww, !1) : xD;
      (0, nD.d)(Dw, GD) || (GD = Dw, sD.l.Kt(kD, GD))
    }

    function yD() {
      const ww = sD.l.subscribe(lD, CD),
        Pw = sD.l.subscribe("appManagerUpdated|menuStack", (ww => {
          "inventory" === (0, oD.n)(ww) && (() => {
            if (vD) {
              const ww = vD;
              vD = null, (0, aD.w)(ww)
            }
          })()
        }));
      return () => {
        sD.l.unsubscribe(ww), sD.l.unsubscribe(Pw)
      }
    }

    function RD() {
      return (0, WD.b)(kD, (() => GD))
    }
    var OD = Uw(66400);
    const cD = [{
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

    function TD(ww, Pw) {
      return [`Deposit Seed (${ww})`, {
        item: XP[`${ww} Deposit`],
        amount: Pw
      }]
    }
    const JD = Object.fromEntries([TD("Coal", 8), TD("Iron", 8), TD("Copper", 8), TD("Gold", 6), TD("Voltite", 4), TD("Uranium", 4)]),
      VD = "Relay Coil",
      rD = new Map;

    function ID(ww) {
      let Pw = rD.get(ww);
      if (!Pw) {
        const Uw = Math.max(1, ww);
        Pw = cD.filter((ww => {
          var Pw;
          return Uw >= ww.fromTier && Uw <= (null !== (Pw = ww.untilTier) && void 0 !== Pw ? Pw : 1 / 0)
        })).map((ww => ww.later && Uw >= ww.later.tier ? {
          ...ww,
          weight: ww.later.weight
        } : ww)), rD.set(ww, Pw)
      }
      return Pw
    }

    function XD(ww) {
      return ID(ww).some((ww => {
        let {
          item: Pw
        } = ww;
        return Pw === VD
      }))
    }

    function ND(ww) {
      return ww.startsWith("Deposit Seed (")
    }

    function bD(ww, Pw) {
      const Uw = ID(ww);
      return Pw ? Uw.filter((ww => Pw(ww.item))) : Uw
    }

    function wu(ww) {
      return ww.reduce(((ww, Pw) => ww + Pw.weight), 0)
    }

    function Pu(ww, Pw) {
      const Uw = bD(ww, Pw),
        Fw = wu(Uw);
      return Uw.map((ww => ({
        find: ww,
        chance: ww.weight / Fw
      })))
    }
    const Uu = 6e4,
      Fu = new Intl.NumberFormat("en-US");

    function Du(ww, Pw) {
      const Uw = ww >= 10 ? Math.round(ww) : Math.round(10 * ww) / 10;
      return 0 === Uw ? "0" : `${Pw}${Fu.format(Uw)}`
    }

    function uu(ww) {
      return ww < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? Fu.format(ww) : ww < 1e6 ? `${ww<1e5?Math.floor(ww/100)/10:Math.floor(ww/1e3)}k` : Math.floor(ww / 1e5) / 10 + "M"
    }

    function ju(ww) {
      return ww < 0 ? "\u2212" + -ww : String(ww)
    }

    function pu(ww, Pw) {
      const Uw = Math.max(1, Math.round(Pw));
      if (Uw < 60) return ww("buildAFactory2Game:durationSeconds", {
        seconds: String(Uw)
      });
      const Fw = Math.round(Uw / 60);
      if (Fw < 60) return ww("buildAFactory2Game:durationMinutes", {
        minutes: String(Fw)
      });
      const Dw = String(Math.floor(Fw / 60));
      return Fw % 60 === 0 ? ww("buildAFactory2Game:durationWholeHours", {
        hours: Dw
      }) : ww("buildAFactory2Game:durationHours", {
        hours: Dw,
        minutes: String(Fw % 60)
      })
    }
    var ou = Uw(66403),
      Lu = Uw(1428);

    function Ku(ww, Pw) {
      return null !== ww && ww > Pw + 1
    }

    function tu(ww) {
      const Pw = 100 * ww;
      return String(Pw <= 0 || Pw >= 1 ? Math.round(Pw) : Math.max(.1, Math.round(10 * Pw) / 10))
    }

    function eu(ww) {
      let {
        item: Pw,
        amount: Uw
      } = ww;
      return (0, Lu.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, Lu.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, Lu.jsx)(ZD.e, {
            itemName: Pw,
            amount: 0
          })
        }), Uw > 1 && (0, Lu.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", Uw]
        })]
      })
    }

    function Qu(ww) {
      let {
        label: Pw,
        names: Uw
      } = ww;
      const [Dw, uw] = (0, Fw.useState)(!1), jw = Uw.join(" / ");
      return (0, Lu.jsxs)(Lu.Fragment, {
        children: [(0, Lu.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: jw,
          "aria-expanded": Dw,
          onClick: () => {
            uw(!Dw)
          },
          children: Pw
        }), Dw && (0, Lu.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: jw
        })]
      })
    }

    function hu(ww) {
      let {
        tier: Pw
      } = ww;
      const {
        t: Uw
      } = (0, hD.F)(), {
        key: Fw,
        params: Dw
      } = Qw(Pw, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), uw = Uw(`buildAFactory2Game:${Fw}`, Dw);
      return (0, Lu.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, Lu.jsx)(ED.b, {
          name: "lock"
        }), uw]
      })
    }
    const Eu = (0, Fw.createContext)(null);

    function Zu() {
      const {
        t: ww
      } = (0, hD.F)(), Pw = (0, Fw.useContext)(Eu);
      return (0, Fw.useEffect)((() => null === Pw || void 0 === Pw ? void 0 : Pw()), [Pw]), (0, Lu.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: ww("buildAFactory2Game:recipeForQuest"),
        "aria-label": ww("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function gu(ww) {
      let {
        title: Pw,
        count: Uw,
        children: Dw,
        startOpen: uw = !0
      } = ww;
      const {
        t: jw
      } = (0, hD.F)(), [pw, ow] = (0, Fw.useState)((() => uw && !(0, ou.c)())), [Lw, Kw] = (0, Fw.useState)(0), tw = (0, Fw.useCallback)((() => (Kw((ww => ww + 1)), () => {
        Kw((ww => ww - 1))
      })), []);
      return (0, Lu.jsxs)("div", {
        className: KD()("Baf2Recipes", {
          Open: pw
        }),
        children: [(0, Lu.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            ow(!pw)
          },
          "aria-expanded": pw,
          children: [jw("buildAFactory2Game:recipesToggle", {
            title: Pw,
            count: String(Uw)
          }), (0, Lu.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: pw ? "\u25be" : "\u25b8"
          })]
        }), pw && (0, Lu.jsxs)(Eu.Provider, {
          value: tw,
          children: [(0, Lu.jsx)("ul", {
            className: "Baf2RecipeList",
            children: Dw
          }), Lw > 0 && (0, Lu.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, Lu.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), jw("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const Wu = "buildAFactory2Game:",
      nu = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const su = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      au = {
        "Uranium Grit": uw,
        "Raw Uranium": uw
      };

    function Au(ww) {
      var Pw;
      return null !== (Pw = au[ww]) && void 0 !== Pw ? Pw : Math.max(DP(ww), su[ww] ? DP(su[ww]) : 1, function(ww) {
        const Pw = Dw.findIndex((Pw => Pw.cost.some((Pw => Pw.item === ww))));
        return Pw > uw ? Pw : 1
      }(ww))
    }

    function lu(ww, Pw) {
      return du(Pw) ? Au(Pw) : function(ww) {
        if (nu.has(ww)) return 1;
        const Pw = Dw.findIndex((Pw => Pw.newDeposits.some((Pw => {
          let {
            block: Uw
          } = Pw;
          return Uw === ww
        }))));
        return Pw < 0 ? 1 : Pw + 1
      }(ww)
    }

    function du(ww) {
      return ww in au || tw(Au(ww)) > 0
    }

    function Hu(ww, Pw) {
      return yP(ww, {
        coupled: !1,
        taught: null,
        atomic: pw() && Pw >= 11
      }).recipes
    }

    function qu(ww, Pw) {
      const Uw = ew(ww, Pw, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tw(ww) > 0);
      return "open" === Uw || "locked" === Uw
    }

    function Mu(ww, Pw) {
      return ww.map(((ww, Uw) => ({
        value: ww,
        idx: Uw,
        tier: Pw(ww)
      }))).sort(((ww, Pw) => ww.tier - Pw.tier || ww.idx - Pw.idx)).map((ww => {
        let {
          value: Pw
        } = ww;
        return Pw
      }))
    }

    function mu(ww, Pw, Uw) {
      const Fw = ew(ww, Pw);
      if ("hidden" === Fw || "open" === Fw) return null;
      if ("teaser" === Fw) return {
        tag: {
          translationKey: `${Wu}${Uw?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${Wu}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const Dw = Qw(ww, {
          tier: Uw ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        uw = Qw(ww, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${Wu}${Dw.key}`,
          params: Dw.params
        },
        reason: {
          translationKey: `${Wu}${uw.key}`,
          params: uw.params
        }
      }
    }

    function fu(ww) {
      return !ND(ww)
    }

    function Bu(ww) {
      let {
        seconds: Pw
      } = ww;
      const {
        t: Uw
      } = (0, hD.F)();
      return (0, Lu.jsx)(gu, {
        title: Uw("buildAFactory2Game:recipesCuts", {
          seconds: Pw
        }),
        count: 1,
        children: (0, Lu.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Lu.jsx)(eu, {
            item: "Maple Sapling",
            amount: 1
          }), (0, Lu.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Lu.jsx)(eu, {
            item: "Maple Log",
            amount: 1
          }), (0, Lu.jsx)("span", {
            className: "Baf2RecipeName",
            children: Uw("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function zu(ww) {
      let {
        fertilised: Pw
      } = ww;
      const {
        t: Uw
      } = (0, hD.F)();
      return (0, Lu.jsxs)(gu, {
        title: Uw("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, Lu.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Lu.jsx)(eu, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Lu.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Lu.jsx)(eu, {
            item: "Wheat",
            amount: 1
          }), (0, Lu.jsx)(eu, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Lu.jsx)("span", {
            className: "Baf2RecipeName",
            children: Uw("buildAFactory2Game:recipeField")
          })]
        }), (0, Lu.jsxs)("li", {
          className: KD()("Baf2Recipe", {
            InUse: Pw
          }),
          children: [(0, Lu.jsx)(eu, {
            item: "Fertiliser",
            amount: 1
          }), (0, Lu.jsx)("span", {
            className: "Baf2RecipeName",
            children: Uw("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function Yu(ww) {
      let {
        tier: Pw,
        seconds: Uw
      } = ww;
      const {
        t: Fw
      } = (0, hD.F)(), Dw = function(ww) {
        return ww >= 5 ? hP : QP
      }(Pw);
      return (0, Lu.jsx)(gu, {
        title: Fw("buildAFactory2Game:recipesBringsUp", {
          seconds: Uw
        }),
        count: Dw.length,
        children: Dw.map((ww => {
          let {
            item: Pw,
            chance: Uw
          } = ww;
          return (0, Lu.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Lu.jsx)(eu, {
              item: Pw,
              amount: 1
            }), (0, Lu.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, OD.e)(Fw, Pw)
            }), (0, Lu.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Fw("buildAFactory2Game:recipeChance", {
                percent: tu(Uw)
              })
            })]
          }, Pw)
        }))
      })
    }

    function Su(ww) {
      let {
        tier: Pw,
        seconds: Uw,
        noSeeds: Fw
      } = ww;
      const {
        t: Dw
      } = (0, hD.F)(), uw = RD(), jw = Pu(Pw, Fw ? fu : void 0), pw = Fw && Pu(Pw).length > jw.length, ow = XD(Pw);
      return (0, Lu.jsxs)(gu, {
        title: Dw("buildAFactory2Game:recipesRecycles", {
          seconds: Uw
        }),
        count: jw.length,
        children: [jw.map((ww => {
          let {
            find: Pw,
            chance: Uw
          } = ww;
          return (0, Lu.jsxs)("li", {
            className: "Baf2Recipe",
            children: [uw.has(Pw.item) && (0, Lu.jsx)(Zu, {}), (0, Lu.jsx)(eu, {
              item: Pw.item,
              amount: Pw.amount
            }), (0, Lu.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, OD.e)(Dw, Pw.item)
            }), (0, Lu.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Dw("buildAFactory2Game:recipeChance", {
                percent: tu(Uw)
              })
            })]
          }, Pw.item)
        })), pw && (0, Lu.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Lu.jsx)("span", {
            className: "Baf2RecipeName",
            children: Dw("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), ow && (0, Lu.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Lu.jsx)("span", {
            className: "Baf2RecipeName",
            children: Dw("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function iu(ww) {
      let {
        tier: Pw,
        seconds: Uw
      } = ww;
      const {
        t: Fw
      } = (0, hD.F)(), Dw = Object.entries(JD).filter((ww => {
        let [, {
          item: Uw
        }] = ww;
        return qu(Au(Uw), Pw, du(Uw))
      }));
      return (0, Lu.jsx)(gu, {
        title: Fw("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: Uw
        }),
        count: Dw.length,
        children: Dw.map((ww => {
          let [Pw, {
            item: Uw,
            amount: Dw
          }] = ww;
          return (0, Lu.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Lu.jsx)(eu, {
              item: Pw,
              amount: 1
            }), (0, Lu.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Lu.jsx)(eu, {
              item: Uw,
              amount: Dw
            }), (0, Lu.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, OD.e)(Fw, Uw)
            })]
          }, Pw)
        }))
      })
    }

    function ku(ww) {
      let {
        tier: Pw,
        seconds: Uw
      } = ww;
      const {
        t: Fw
      } = (0, hD.F)(), Dw = RD(), uw = Mu(Object.entries(XP).filter((ww => {
        let [Uw, Fw] = ww;
        return qu(lu(Uw, Fw), Pw, du(Fw))
      })), (ww => {
        let [Pw, Uw] = ww;
        return lu(Pw, Uw)
      }));
      return (0, Lu.jsx)(gu, {
        title: Fw("buildAFactory2Game:recipesDigs", {
          seconds: Uw
        }),
        count: uw.length,
        children: uw.map((ww => {
          let [Uw, uw] = ww;
          const jw = lu(Uw, uw),
            pw = jw > Pw ? jw : null,
            ow = NP[Uw],
            Lw = null === pw && Dw.has(uw);
          return (0, Lu.jsxs)("li", {
            className: KD()("Baf2Recipe", {
              Locked: null !== pw,
              Far: Ku(pw, Pw)
            }),
            children: [Lw && (0, Lu.jsx)(Zu, {}), (0, Lu.jsx)(eu, {
              item: Uw,
              amount: 1
            }), (0, Lu.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Lu.jsx)(eu, {
              item: uw,
              amount: 1
            }), (0, Lu.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, OD.e)(Fw, uw)
            }), void 0 !== ow && (0, Lu.jsx)("span", {
              className: "Baf2RecipeMore",
              children: Fw("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / ow)
              })
            }), null !== pw && (0, Lu.jsx)(hu, {
              tier: pw
            })]
          }, Uw)
        }))
      })
    }

    function xu(ww) {
      var Pw;
      let {
        def: Uw,
        seconds: Fw
      } = ww;
      const {
        t: Dw
      } = (0, hD.F)();
      return (0, Lu.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Lu.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (Pw = Uw.fuels) && void 0 !== Pw ? Pw : []).map((ww => (0, Lu.jsx)(eu, {
            item: ww,
            amount: 1
          }, ww))), (0, Lu.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Lu.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Lu.jsx)(ED.b, {
              name: "bolt"
            }), Dw("buildAFactory2Game:recipePower", {
              power: uP(Uw.powerMade),
              seconds: Fw
            })]
          })]
        })
      })
    }

    function Gu(ww) {
      let {
        def: Pw
      } = ww;
      const {
        t: Uw
      } = (0, hD.F)();
      return (0, Lu.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Lu.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Lu.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Lu.jsx)(ED.b, {
              name: "bolt"
            }), Uw("buildAFactory2Game:recipeMixer", {
              cryo: Du((0, jP.F)(Pw, Pw.cryoMade), "")
            })]
          })
        })
      })
    }

    function vu(ww) {
      let {
        def: Pw
      } = ww;
      const {
        t: Uw
      } = (0, hD.F)();
      return (0, Lu.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Lu.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Lu.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Lu.jsx)(ED.b, {
              name: "bolt"
            }), Uw("buildAFactory2Game:recipeCondenser", {
              power: Du((0, jP.F)(Pw, Pw.powerPerOp), ""),
              water: Du((0, jP.F)(Pw, Pw.fluidMade), "")
            })]
          })
        })
      })
    }

    function Cu(ww) {
      let {
        kind: Pw,
        def: Uw,
        input: Fw,
        tier: Dw,
        noSeeds: uw = !1
      } = ww;
      const jw = String(Uw.opMs / 1e3);
      return JP(Uw) ? (0, Lu.jsx)(Bu, {
        seconds: jw
      }) : Uw.field ? (0, Lu.jsx)(zu, {
        fertilised: null !== Fw
      }) : Uw.table ? (0, Lu.jsx)(Yu, {
        tier: Dw,
        seconds: jw
      }) : Uw.recycles ? (0, Lu.jsxs)(Lu.Fragment, {
        children: [(0, Lu.jsx)(Su, {
          tier: Dw,
          seconds: jw,
          noSeeds: uw
        }), (0, Lu.jsx)(iu, {
          tier: Dw,
          seconds: jw
        })]
      }) : TP(Uw) ? (0, Lu.jsx)(ku, {
        tier: Dw,
        seconds: jw
      }) : void 0 !== Uw.fluidMade ? (0, Lu.jsx)(vu, {
        def: Uw
      }) : void 0 !== Uw.cryoMade ? (0, Lu.jsx)(Gu, {
        def: Uw
      }) : void 0 !== Uw.powerMade ? (0, Lu.jsx)(xu, {
        def: Uw,
        seconds: jw
      }) : (0, Lu.jsx)(yu, {
        kind: Pw,
        input: Fw,
        tier: Dw,
        seconds: jw
      })
    }

    function yu(ww) {
      let {
        kind: Pw,
        input: Uw,
        tier: Fw,
        seconds: Dw
      } = ww;
      const {
        t: uw
      } = (0, hD.F)(), jw = RD(), pw = Mu(function(ww) {
        const Pw = new Map;
        for (const Dw of ww) {
          var Uw, Fw;
          const ww = [Dw.output, Dw.outputAmount, Dw.inputAmount, null === (Uw = Dw.bonus) || void 0 === Uw ? void 0 : Uw.item, null === (Fw = Dw.bonus) || void 0 === Fw ? void 0 : Fw.chance].join("|"),
            uw = Pw.get(ww);
          uw ? uw.inputs.push(Dw.input) : Pw.set(ww, {
            inputs: [Dw.input],
            inputAmount: Dw.inputAmount,
            output: Dw.output,
            outputAmount: Dw.outputAmount,
            bonus: Dw.bonus
          })
        }
        return [...Pw.values()]
      }(Hu(Pw, Fw).filter(PU)), (ww => Au(ww.output))).filter((ww => qu(Au(ww.output), Fw, du(ww.output))));
      return (0, Lu.jsx)(gu, {
        title: uw("buildAFactory2Game:recipesEach", {
          seconds: Dw
        }),
        count: pw.length,
        children: pw.map((ww => {
          const Pw = null !== Uw && ww.inputs.includes(Uw),
            Dw = ww.inputs.length > 3 ? [Pw ? Uw : ww.inputs[0]] : ww.inputs,
            pw = Au(ww.output) > Fw ? Au(ww.output) : null,
            ow = null === pw && jw.has(ww.output);
          return (0, Lu.jsxs)("li", {
            className: KD()("Baf2Recipe", {
              InUse: Pw,
              Locked: null !== pw,
              Far: Ku(pw, Fw)
            }),
            children: [ow && (0, Lu.jsx)(Zu, {}), Dw.map(((Pw, Uw) => (0, Lu.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [Uw > 0 && (0, Lu.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, Lu.jsx)(eu, {
                item: Pw,
                amount: ww.inputAmount
              })]
            }, Pw))), Dw.length < ww.inputs.length && (0, Lu.jsx)(Qu, {
              label: uw("buildAFactory2Game:recipeMore", {
                count: String(ww.inputs.length - Dw.length)
              }),
              names: ww.inputs.filter((ww => !Dw.includes(ww))).map((ww => (0, OD.e)(uw, ww)))
            }), (0, Lu.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Lu.jsx)(eu, {
              item: ww.output,
              amount: ww.outputAmount
            }), (0, Lu.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, OD.e)(uw, ww.output)
            }), ww.bonus && (0, Lu.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [uw("buildAFactory2Game:recipeBonus", {
                percent: tu(ww.bonus.chance)
              }), (0, Lu.jsx)(eu, {
                item: ww.bonus.item,
                amount: 1
              })]
            }), null !== pw && (0, Lu.jsx)(hu, {
              tier: pw
            })]
          }, `${ww.output}|${ww.inputs[0]}`)
        }))
      })
    }

    function Ru(ww) {
      let {
        taught: Pw,
        tier: Uw
      } = ww;
      const {
        t: Fw
      } = (0, hD.F)(), Dw = RD(), uw = Mu(Object.values(vP), (ww => ww.tier)).filter((ww => qu(ww.tier, Uw)));
      return (0, Lu.jsx)(gu, {
        title: Fw("buildAFactory2Game:benchCanMake"),
        count: uw.length,
        startOpen: !1,
        children: uw.map((ww => {
          const uw = ww.tier > Uw,
            jw = !uw && Dw.has(ww.output);
          return (0, Lu.jsxs)("li", {
            className: KD()("Baf2Recipe", {
              InUse: ww.output === Pw,
              Locked: uw,
              Far: Ku(uw ? ww.tier : null, Uw)
            }),
            children: [jw && (0, Lu.jsx)(Zu, {}), (0, Lu.jsx)(eu, {
              item: ww.output,
              amount: ww.outputAmount
            }), (0, Lu.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, OD.e)(Fw, ww.output)
            }), (0, Lu.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), ww.inputs.map((ww => (0, Lu.jsx)(eu, {
              item: ww.item,
              amount: ww.amount
            }, ww.item))), uw && (0, Lu.jsx)(hu, {
              tier: ww.tier
            })]
          }, ww.output)
        }))
      })
    }
    var Ou, cu, Tu, Ju, Vu;
    const ru = dP.Generator,
      Iu = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Xu = 1e3 * (null !== (Ou = ru.powerMade) && void 0 !== Ou ? Ou : 0) / ru.opMs,
      Nu = Math.min(...(null !== (cu = ru.fuels) && void 0 !== cu ? cu : []).map((ww => IP[ww]))) / 1e3,
      bu = dP["Volt Engine"],
      wj = 1e3 * (null !== (Tu = bu.powerMade) && void 0 !== Tu ? Tu : 0) / bu.opMs,
      Pj = IP[null !== (Ju = null === (Vu = bu.fuels) || void 0 === Vu ? void 0 : Vu[0]) && void 0 !== Ju ? Ju : ""] / 1e3;

    function Uj(ww) {
      let {
        item: Pw,
        label: Uw,
        value: Fw,
        note: Dw,
        dim: uw
      } = ww;
      return (0, Lu.jsxs)("li", {
        className: KD()("Baf2PowerRow", {
          Dim: uw
        }),
        children: [(0, Lu.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, Lu.jsx)(ZD.e, {
            itemName: Pw,
            amount: 0
          })
        }), (0, Lu.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, Lu.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: Uw
          }), Dw && (0, Lu.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: Dw
          })]
        }), (0, Lu.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: Fw
        })]
      })
    }

    function Fj(ww, Pw, Uw, Fw) {
      var Dw;
      const uw = void 0 === Fw ? dP[ww] : function(ww, Pw) {
          if (null === Pw) return ww;
          let Uw = PP.get(Pw);
          return Uw || (Uw = {
            ...ww,
            powerPerOp: wP(ww, Pw),
            farmMob: Pw
          }, PP.set(Pw, Uw)), Uw
        }(dP[ww], Fw),
        jw = Pw && uw.couplable ? YP(uw, Uw) : uw;
      return 1e3 * (null !== (Dw = jw.powerPerOp) && void 0 !== Dw ? Dw : 0) / jw.opMs
    }

    function Dj(ww) {
      var Pw, Uw, Fw, Dw, uw, jw, pw, ow;
      let {
        message: Lw
      } = ww;
      const {
        t: Kw
      } = (0, hD.F)(), tw = (ww, Pw) => Kw("buildAFactory2Game:powerPerSecond", {
        rate: Du(ww, Pw)
      }), [ew, Qw] = Lw.baf2PowerGenerators, hw = Lw.baf2PowerGeneratorFuel, Ew = Lw.baf2PowerSunPanels, Zw = null !== (Pw = Lw.baf2PowerSunShare) && void 0 !== Pw ? Pw : 1, gw = Lw.baf2PowerVaults, Ww = Lw.baf2PowerUsers, [nw, sw] = null !== (Uw = Lw.baf2PowerEngines) && void 0 !== Uw ? Uw : [0, 0], aw = null !== (Fw = Lw.baf2PowerEngineCells) && void 0 !== Fw ? Fw : 0, Aw = null !== (Dw = Lw.baf2PowerPads) && void 0 !== Dw ? Dw : 0, lw = null !== (uw = Lw.baf2PowerCharge) && void 0 !== uw ? uw : 0, [dw, Hw] = null !== (jw = Lw.baf2PowerReactors) && void 0 !== jw ? jw : [0, 0], [qw, Mw] = null !== (pw = Lw.baf2PowerBatteries) && void 0 !== pw ? pw : [0, 0];
      let mw = Kw("buildAFactory2Game:powerEngineCells", {
        amount: String(aw)
      });
      aw > 0 && sw > 0 && (mw = Kw("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(aw),
        time: pu(Kw, aw * Pj / sw)
      }));
      let fw = Kw("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(hw)
      });
      hw > 0 && Qw > 0 && (fw = Kw("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(hw),
        time: pu(Kw, hw * Nu / Qw)
      }));
      const Bw = ew + nw + Ew + dw;
      return (0, Lu.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, Lu.jsxs)("section", {
          children: [(0, Lu.jsxs)("h3", {
            children: [Kw("buildAFactory2Game:powerMaking"), (0, Lu.jsx)("span", {
              children: tw(Lw.baf2PowerMadePerS, "+")
            })]
          }), (0, Lu.jsxs)("ul", {
            children: [0 === Bw && (0, Lu.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Kw("buildAFactory2Game:powerNoMakers")
            }), ew > 0 && (0, Lu.jsx)(Uj, {
              item: "Generator",
              label: `${(0,OD.e)(Kw,"Generator")} \xd7${ew}`,
              note: `${Kw("buildAFactory2Game:powerRunning",{amount:String(Qw)})} \xb7 ${fw}`,
              value: tw(Qw * Xu, "+"),
              dim: 0 === Qw
            }), nw > 0 && (0, Lu.jsx)(Uj, {
              item: "Volt Engine",
              label: `${(0,OD.e)(Kw,"Volt Engine")} \xd7${nw}`,
              note: `${Kw("buildAFactory2Game:powerRunning",{amount:String(sw)})} \xb7 ${mw}`,
              value: tw(sw * wj, "+"),
              dim: 0 === sw
            }), Ew > 0 && (0, Lu.jsx)(Uj, {
              item: "Solar Panel",
              label: `${(0,OD.e)(Kw,"Solar Panel")} \xd7${Ew}`,
              note: Kw(Zw < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: tw(4 * Ew * Zw, "+")
            }), dw > 0 && (0, Lu.jsx)(Uj, {
              item: "Reactor Frame",
              label: `${Kw("buildAFactory2Game:powerReactors")} \xd7${dw}`,
              note: Kw("buildAFactory2Game:powerRunning", {
                amount: String(Hw)
              }),
              value: tw(null !== (ow = Lw.baf2PowerReactorPerS) && void 0 !== ow ? ow : 0, "+"),
              dim: 0 === Hw
            })]
          })]
        }), (0, Lu.jsxs)("section", {
          children: [(0, Lu.jsxs)("h3", {
            children: [Kw("buildAFactory2Game:powerStorage"), (0, Lu.jsx)("span", {
              children: uP(Lw.baf2PowerCap)
            })]
          }), (gw > 0 || qw > 0) && (0, Lu.jsxs)("ul", {
            children: [gw > 0 && (0, Lu.jsx)(Uj, {
              item: "Charge Vault",
              label: `${(0,OD.e)(Kw,"Charge Vault")} \xd7${gw}`,
              value: `+${uP(8e3*gw)}`
            }), qw > 0 && (0, Lu.jsx)(Uj, {
              item: "Battery Cell",
              label: `${Kw("buildAFactory2Game:powerBatteries")} \xd7${qw}`,
              value: `+${uP(Mw)}`
            })]
          })]
        }), (0, Lu.jsxs)("section", {
          children: [(0, Lu.jsxs)("h3", {
            children: [Kw("buildAFactory2Game:powerUsing"), (0, Lu.jsx)("span", {
              children: tw(Lw.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, Lu.jsxs)("ul", {
            children: [0 === Ww.length && 0 === Aw && 0 === lw && (0, Lu.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Kw("buildAFactory2Game:powerNoUsers")
            }), Ww.map((ww => {
              let [Pw, Uw, Fw, Dw, uw = 1, jw] = ww, pw = Uw ? Kw(Iu[uw - 1], {
                name: (0, OD.e)(Kw, Pw)
              }) : (0, OD.e)(Kw, Pw);
              return void 0 !== jw && (pw = Kw("buildAFactory2Game:powerFarmName", {
                name: pw,
                mob: Kw(Xw(jw))
              })), (0, Lu.jsx)(Uj, {
                item: Pw,
                label: `${pw} \xd7${Fw}`,
                note: Kw("buildAFactory2Game:powerRunning", {
                  amount: String(Dw)
                }),
                value: Dw > 0 ? tw(Dw * Fj(Pw, Uw, uw, jw), "\u2212") : Kw("buildAFactory2Game:powerIdle"),
                dim: 0 === Dw
              }, `${Pw}|${Uw}|${uw}|${jw}`)
            })), Aw > 0 && (0, Lu.jsx)(Uj, {
              item: "Charging Pad",
              label: `${(0,OD.e)(Kw,"Charging Pad")} \xd7${Aw}`,
              value: Kw("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), lw > 0 && (0, Lu.jsx)(Uj, {
              item: "Homestead Core",
              label: Kw("buildAFactory2Game:powerCharge"),
              value: tw(lw, "\u2212")
            }), Lw.baf2PowerStarved > 0 && (0, Lu.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, Lu.jsx)(ED.b, {
                name: "triangle-exclamation"
              }), Kw("buildAFactory2Game:powerStarved", {
                amount: String(Lw.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var uj = Uw(6985),
      jj = Uw(1943),
      pj = Uw(6620);
    class oj extends pj.c {}

    function Lj(ww, Pw) {
      const Uw = () => {
          const Uw = ww.get();
          if (!Uw || !Pw) return Uw;
          const [Fw, Dw, uw] = Uw.baf2PowerAt;
          return Fw === Pw[0] && Dw === Pw[1] && uw === Pw[2] ? Uw : null
        },
        [Dw, uw] = (0, Fw.useState)(Uw);
      return (0, Fw.useEffect)((() => (uw(Uw()), ww.subscribe((() => {
        uw(Uw())
      })))), [ww, ...null !== Pw && void 0 !== Pw ? Pw : []]), Dw
    }

    function Kj(ww) {
      return {
        stored: ww.baf2PowerStored,
        cap: ww.baf2PowerCap,
        madePerS: ww.baf2PowerMadePerS,
        usedPerS: ww.baf2PowerUsedPerS
      }
    }

    function tj(ww) {
      let {
        stored: Pw,
        cap: Uw
      } = ww;
      return (0, Lu.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, Lu.jsx)("div", {
          style: {
            width: `${Math.min(100,100*Pw/Math.max(1,Uw))}%`
          }
        })
      })
    }

    function ej(ww) {
      let {
        figures: Pw,
        labelled: Uw = !1
      } = ww;
      const {
        t: Fw
      } = (0, hD.F)(), Dw = Pw.madePerS - Pw.usedPerS, {
        text: uw,
        draining: jw
      } = function(ww, Pw) {
        let {
          stored: Uw,
          cap: Fw,
          madePerS: Dw,
          usedPerS: uw
        } = Pw;
        const jw = Dw - uw;
        return Uw >= Fw ? {
          text: ww("buildAFactory2Game:powerFull"),
          draining: !1
        } : jw > .05 ? {
          text: ww("buildAFactory2Game:powerFullIn", {
            time: pu(ww, (Fw - Uw) / jw)
          }),
          draining: !1
        } : jw < -.05 ? {
          text: ww("buildAFactory2Game:powerEmptyIn", {
            time: pu(ww, Uw / -jw)
          }),
          draining: !0
        } : {
          text: ww("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(Fw, Pw);
      return (0, Lu.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, Lu.jsx)(tj, {
          stored: Pw.stored,
          cap: Pw.cap
        }), (0, Lu.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, Lu.jsx)("span", {
            children: Fw(Uw ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: uP(Pw.stored),
              cap: uP(Pw.cap)
            })
          }), (0, Lu.jsxs)("span", {
            className: KD()("Baf2PowerNet", {
              Draining: jw
            }),
            children: [Fw("buildAFactory2Game:powerPerSecond", {
              rate: Du(Math.abs(Dw), Dw < 0 ? "\u2212" : "+")
            }), " \xb7 ", uw]
          })]
        })]
      })
    }

    function Qj(ww) {
      let {
        stored: Pw,
        cap: Uw,
        rates: Fw
      } = ww;
      const {
        t: Dw
      } = (0, hD.F)();
      return Fw ? (0, Lu.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Lu.jsx)(ej, {
          figures: {
            stored: Pw,
            cap: Uw,
            madePerS: Fw[0],
            usedPerS: Fw[1]
          },
          labelled: !0
        })
      }) : (0, Lu.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Lu.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, Lu.jsx)(tj, {
            stored: Pw,
            cap: Uw
          }), (0, Lu.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, Lu.jsx)("span", {
              children: Dw("buildAFactory2Game:powerStoredLabelled", {
                stored: uP(Pw),
                cap: uP(Uw)
              })
            })
          })]
        })
      })
    }

    function hj(ww) {
      let {
        store: Pw,
        close: Uw
      } = ww;
      const {
        t: Fw
      } = (0, hD.F)(), Dw = Lj(Pw);
      return (0, Lu.jsx)(uj.e, {
        close: Uw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Lu.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, Lu.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Lu.jsxs)("div", {
              children: [(0, Lu.jsx)("h2", {
                id: "baf2PowerTitle",
                children: Fw("buildAFactory2Game:powerTitle")
              }), (0, Lu.jsx)("p", {
                children: Fw("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, Lu.jsx)(jj.l, {
              onClick: Uw
            })]
          }), Dw && (0, Lu.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, Lu.jsx)(ej, {
              figures: Kj(Dw)
            }), (0, Lu.jsx)(Dj, {
              message: Dw
            })]
          })]
        })
      })
    }

    function Ej(ww) {
      var Pw;
      let {
        kind: Uw,
        def: Dw,
        Ew: uw,
        power: jw,
        stored: pw,
        cap: ow
      } = ww;
      const {
        t: Lw
      } = (0, hD.F)(), Kw = Lj(jw, uw), [tw, ew] = (0, Fw.useState)(!1);
      return (0, Lu.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, Lu.jsx)(Cu, {
          kind: Uw,
          def: Dw,
          input: null,
          tier: null !== (Pw = null === Kw || void 0 === Kw ? void 0 : Kw.baf2PowerTier) && void 0 !== Pw ? Pw : 1
        }), (0, Lu.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: Lw("buildAFactory2Game:powerTitle")
        }), Kw && (0, Lu.jsx)(ej, {
          figures: Kj(Kw)
        }), !Kw && (0, Lu.jsx)(Qj, {
          stored: pw,
          cap: ow,
          rates: null
        }), Kw && (0, Lu.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            ew(!tw)
          },
          "aria-expanded": tw,
          children: Lw(tw ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Kw && tw && (0, Lu.jsx)(Dj, {
          message: Kw
        })]
      })
    }
    class Zj {
      constructor(ww) {
        this.sendMessageToServer = ww, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(ww, Pw) {
        this.sendMessageToServer(ww, Pw)
      }
      sendIslandEdit(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = Uw, this.send(ww, Pw), this.islandEdits.count
      }
      syncIslandEdits(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: Uw
        } = this, Fw = Pw - Uw.lastAtMs < AD.b;
        Uw.count = Fw ? Math.max(Uw.count, ww) : ww
      }
    }
    const gj = (0, Fw.createContext)(null);

    function Wj() {
      const ww = (0, Fw.useContext)(gj);
      if (!ww) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return ww
    }

    function nj(ww, Pw) {
      return null !== Pw && void 0 !== Pw ? Pw : 1 === ww
    }

    function sj(ww, Pw) {
      return ww.every((ww => {
        var Uw;
        let [Fw, , Dw] = ww;
        return !nj(Dw, null === (Uw = Pw.get(Fw)) || void 0 === Uw ? void 0 : Uw.Qt)
      }))
    }

    function aj(ww, Pw, Uw) {
      if (0 === ww.size) return ww;
      const Fw = new Map(ww);
      for (const [Dw, uw] of ww) {
        const ww = Pw.find((ww => {
          let [Pw] = ww;
          return Pw === Dw
        }));
        (!ww || uw.Qt === (1 === ww[2]) || uw.atMs < Uw) && Fw.delete(Dw)
      }
      return Fw
    }

    function Aj(ww) {
      var Pw;
      let {
        Ew: Uw,
        input: Dw,
        drops: uw,
        seconds: jw
      } = ww;
      const {
        t: pw
      } = (0, hD.F)(), ow = Wj(), [Lw, Kw] = (0, Fw.useState)(new Map);
      (0, Fw.useEffect)((() => {
        uw && Kw((ww => aj(ww, uw, Date.now() - AD.b)))
      }), [uw]), (0, Fw.useEffect)((() => {
        const ww = function(ww, Pw) {
          let Uw = null;
          for (const {
              atMs: Fw
            }
            of ww.values()) Uw = null === Uw ? Fw : Math.min(Uw, Fw);
          return null === Uw ? null : Uw + Pw
        }(Lw, AD.b);
        if (null === ww || !uw) return;
        const Pw = setTimeout((() => {
          Kw((ww => aj(ww, uw, Date.now() - AD.b)))
        }), Math.max(0, ww - Date.now()) + 1);
        return () => {
          clearTimeout(Pw)
        }
      }), [Lw, uw]);
      const tw = Nw(Dw),
        ew = null !== tw && null !== uw && sj(uw, Lw),
        Qw = function(ww, Pw, Uw) {
          return null === ww || null === Pw || sj(Pw, Uw) ? 0 : Vw[Tw[ww]]
        }(tw, uw, Lw);
      return (0, Lu.jsxs)(gu, {
        title: pw("buildAFactory2Game:farmDropsTitle", {
          seconds: jw
        }),
        count: null !== (Pw = null === uw || void 0 === uw ? void 0 : uw.length) && void 0 !== Pw ? Pw : 0,
        children: [Qw > 0 && (0, Lu.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: pw("buildAFactory2Game:farmDropsPower", {
            power: String(Qw)
          })
        }), (null === tw || !uw) && (0, Lu.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: pw("buildAFactory2Game:farmDropsEmpty")
        }), ew && (0, Lu.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: pw("buildAFactory2Game:farmDropsAllVoided")
        }), null !== tw && (null === uw || void 0 === uw ? void 0 : uw.map((ww => {
          var Pw;
          let [Fw, Dw, uw] = ww;
          const jw = Dw < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            tw = nj(uw, null === (Pw = Lw.get(Fw)) || void 0 === Pw ? void 0 : Pw.Qt);
          return (0, Lu.jsxs)("li", {
            className: KD()("Baf2Recipe Baf2FarmDrop", {
              Voided: !tw
            }),
            children: [(0, Lu.jsx)(eu, {
              item: Fw,
              amount: 1
            }), (0, Lu.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, OD.e)(pw, Fw)
            }), (0, Lu.jsx)("span", {
              className: "Baf2FarmRate",
              children: pw(jw, {
                amount: String(Dw)
              })
            }), (0, Lu.jsx)("button", {
              type: "button",
              className: KD()("Baf2FarmToggle SmallTextBold", {
                Kept: tw
              }),
              "aria-pressed": tw,
              onClick: () => {
                Kw(new Map(Lw).set(Fw, {
                  Qt: !tw,
                  atMs: Date.now()
                })), ow.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [Uw[0], Uw[1], Uw[2]],
                  baf2FarmVoidItem: Fw
                })
              },
              children: pw(tw ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, Fw)
        })))]
      })
    }
    var lj;
    const dj = String(null !== (lj = dP.Synthesizer.waterPerOp) && void 0 !== lj ? lj : 0);

    function Hj(ww) {
      let {
        Ew: Pw,
        taught: Uw
      } = ww;
      const {
        t: Dw
      } = (0, hD.F)(), uw = Wj(), [jw, pw] = (0, Fw.useState)(null);
      (0, Fw.useEffect)((() => {
        null !== jw && Uw === jw && pw(null)
      }), [jw, Uw]);
      const ow = null !== jw && void 0 !== jw ? jw : Uw;
      let Lw = Dw("buildAFactory2Game:synthPick");
      return null !== ow && (Lw = Dw("buildAFactory2Game:synthGrows", {
        name: (0, OD.e)(Dw, ow),
        input: (0, OD.e)(Dw, EP),
        water: dj
      })), (0, Lu.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, Lu.jsx)("div", {
          className: KD()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === ow
          }),
          children: Lw
        }), (0, Lu.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: ZP.map(((ww, Uw) => {
            const Fw = (0, OD.e)(Dw, ww),
              jw = ww === ow;
            return (0, Lu.jsx)("li", {
              children: (0, Lu.jsx)("button", {
                type: "button",
                className: KD()("Baf2SynthTile", {
                  Selected: jw
                }),
                title: Fw,
                "aria-label": Fw,
                "aria-pressed": jw,
                onClick: () => {
                  jw || (pw(ww), uw.send("baf2Synth", {
                    baf2SynthAt: [Pw[0], Pw[1], Pw[2]],
                    baf2SynthChoice: Uw
                  }))
                },
                children: (0, Lu.jsx)(ZD.e, {
                  itemName: ww,
                  amount: 0
                })
              })
            }, ww)
          }))
        })]
      })
    }
    const qj = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function Mj(ww) {
      let {
        kind: Pw,
        tier: Uw,
        coupled: Fw,
        level: Dw,
        slot: uw
      } = ww;
      const {
        t: jw
      } = (0, hD.F)(), ow = DP(qP);
      if (!Fw && null !== Uw && Uw < ow) return (0, Lu.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, Lu.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, Lu.jsx)(ED.b, {
            name: "lock"
          })
        }), (0, Lu.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: jw("buildAFactory2Game:upgradeLocked")
        }), (0, Lu.jsx)("span", {
          className: "Baf2TierTag",
          children: jw("buildAFactory2Game:tierTag", {
            tier: String(ow)
          })
        })]
      });
      const Lw = function(ww, Pw) {
          if (pw() && "Crusher" !== ww && null !== Pw) {
            if (mj(mP, Pw)) return {
              item: mP,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (mj(MP, Pw)) return {
              item: MP,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: qP,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(Pw, Uw),
        Kw = jw(Fw ? qj[Dw - 1] : Lw.emptyKey),
        tw = null !== Uw ? function(ww, Pw, Uw, Fw) {
          if (!pw() || !Uw || "Crusher" === ww || Pw < 10) return null;
          const Dw = DP(mP);
          if (Fw < 3 && Dw > 1 && (2 === Fw || Pw >= Dw)) return {
            tier: Dw,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const uw = DP(MP);
          if (1 === Fw && uw > 1) return {
            tier: uw,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(Pw, Uw, Fw, Dw) : null;
      return (0, Lu.jsxs)("div", {
        className: KD()("Baf2UpgradeSocket", {
          Fitted: Fw
        }),
        children: [(0, Lu.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [Fw && uw, !Fw && (0, Lu.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, Lu.jsx)(ZD.e, {
              itemName: Lw.item,
              amount: 0
            })
          })]
        }), (0, Lu.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, Lu.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: jw("buildAFactory2Game:upgradeTitle")
          }), (0, Lu.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Kw
          }), Fw && Dw >= 2 && "Crusher" === Pw && (0, Lu.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: jw("buildAFactory2Game:couplerCrusherHint")
          }), tw && null !== Uw && Uw < tw.tier && (0, Lu.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, Lu.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, Lu.jsx)(ED.b, {
                name: "lock"
              })
            }), jw(tw.lockedKey), (0, Lu.jsx)("span", {
              className: "Baf2TierTag",
              children: jw("buildAFactory2Game:tierTag", {
                tier: String(tw.tier)
              })
            })]
          }), tw && null !== Uw && Uw >= tw.tier && (0, Lu.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: jw(tw.nextKey)
          })]
        })]
      })
    }

    function mj(ww, Pw) {
      const Uw = DP(ww);
      return Uw > 1 && Pw >= Uw
    }
    var fj = Uw(42591);
    const Bj = (0, jP.F)(dP.Condenser, dP.Condenser.fluidMade),
      zj = .05;
    class Yj extends pj.c {}

    function Sj(ww) {
      return Du(ww, "")
    }

    function ij(ww, Pw, Uw) {
      return ww(Pw ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: Uw
      })
    }

    function kj(ww, Pw, Uw, Fw) {
      return Uw <= zj && Fw <= zj ? null : Fw <= zj || Uw <= zj ? ij(ww, Pw, Fw <= zj ? Du(Uw, "+") : Du(Fw, "\u2212")) : ww(Pw ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: Sj(Uw),
        used: Sj(Fw)
      })
    }

    function xj(ww, Pw) {
      return Math.min(100, 100 * ww / Math.max(1, Pw))
    }

    function Gj(ww) {
      let {
        stored: Pw,
        cap: Uw,
        netPerS: Fw,
        rates: Dw,
        cryo: uw
      } = ww;
      const {
        t: jw
      } = (0, hD.F)(), pw = function(ww, Pw, Uw, Fw) {
        return Uw <= 0 ? ww("buildAFactory2Game:waterNoStorage") : Pw >= Uw ? ww("buildAFactory2Game:powerFull") : Fw > zj ? ww("buildAFactory2Game:powerFullIn", {
          time: pu(ww, (Uw - Pw) / Fw)
        }) : Fw < -.05 ? Pw <= 0 ? ww("buildAFactory2Game:waterEmpty") : ww("buildAFactory2Game:powerEmptyIn", {
          time: pu(ww, Pw / -Fw)
        }) : ww("buildAFactory2Game:powerSteady")
      }(jw, Pw, Uw, Fw), ow = Uw > 0 && Pw < Uw && Math.abs(Fw) <= zj, Lw = jw(uw ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Kw = null !== Dw ? `${Dw} \xb7 ${pw}` : ow ? Lw : `${Lw} \xb7 ${pw}`;
      return (0, Lu.jsxs)(Lu.Fragment, {
        children: [(0, Lu.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, Lu.jsx)("div", {
            style: {
              width: `${xj(Pw,Uw)}%`
            }
          })
        }), (0, Lu.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, Lu.jsx)("span", {
            children: Uw > 0 && jw("buildAFactory2Game:powerStored", {
              stored: (0, jP.P)(Pw),
              cap: (0, jP.P)(Uw)
            })
          }), (0, Lu.jsx)("span", {
            className: KD()("Baf2WaterNet", {
              Draining: Fw < -.05
            }),
            children: Kw
          })]
        })]
      })
    }

    function vj(ww) {
      let {
        water: Pw,
        at: Uw,
        side: Fw = null
      } = ww;
      const {
        t: Dw
      } = (0, hD.F)(), uw = Wj(), [jw, pw, ow] = Pw;
      return (0, Lu.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, Lu.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, Lu.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: Dw(null === Fw ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${Fw}`)
          }), (0, Lu.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              uw.send(jP.y, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [Uw[0], Uw[1], Uw[2]],
                baf2WaterOpenCryo: "cryoOut" === Fw
              })
            },
            children: Dw("buildAFactory2Game:waterDetails")
          })]
        }), (0, Lu.jsx)(Gj, {
          stored: jw,
          cap: pw,
          netPerS: ow,
          rates: ij(Dw, "cryoOut" === Fw, Du(Math.abs(ow), ow < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === Fw
        })]
      })
    }

    function Cj(ww, Pw) {
      var Uw, Fw, Dw;
      const uw = !0 === Pw.baf2WaterCryo,
        jw = null !== (Uw = null === (Fw = Pw.baf2WaterMakers.find((ww => ww[0] === (uw ? jP.d : "Condenser")))) || void 0 === Fw ? void 0 : Fw[1]) && void 0 !== Uw ? Uw : 0,
        pw = [],
        ow = (Pw, Uw, Fw) => {
          Pw > 0 && pw.push(ww(1 === Pw ? Uw : Fw, {
            count: String(Pw)
          }))
        };
      return uw ? ow(jw, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : ow(jw, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), ow(null !== (Dw = Pw.baf2WaterPipes) && void 0 !== Dw ? Dw : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), ow(Pw.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), pw.join(" \xb7 ")
    }

    function yj(ww, Pw) {
      if (!0 === Pw.baf2WaterCryo) return function(ww, Pw) {
        const Uw = dP[jP.d];
        switch (Pw.baf2WaterThis) {
          case "pipe":
            return {
              text: ww("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: ww("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: ww("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: ww("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: ww("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: ww("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: ww("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var Fw;
            const [Dw, uw] = null !== (Fw = Pw.baf2WaterThisRates) && void 0 !== Fw ? Fw : [(0, jP.F)(Uw, Uw.cryoMade), (0, jP.F)(Uw, Uw.powerPerOp)];
            return !0 === Pw.baf2WaterDriven ? {
              text: ww("buildAFactory2Game:cryoThisMixerDriven", {
                rate: Sj(Dw)
              }),
              bad: !1
            } : {
              text: ww("buildAFactory2Game:cryoThisMixer", {
                rate: Sj(Dw),
                power: Sj(uw)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: ww("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(ww, Pw);
      const Uw = !0 === Pw.baf2WaterDriven,
        Fw = dP.Condenser;
      switch (Pw.baf2WaterThis) {
        case "pipe":
          return {
            text: ww("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: ww("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: ww("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: ww("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: ww("buildAFactory2Game:waterThisTank", {
              tank: (0, jP.P)(jP.p),
              cap: (0, jP.P)(Pw.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var Dw;
          const [uw, jw] = null !== (Dw = Pw.baf2WaterThisRates) && void 0 !== Dw ? Dw : [Bj, (0, jP.F)(Fw, Fw.powerPerOp)];
          return Uw ? {
            text: ww("buildAFactory2Game:waterThisCondenserDriven", {
              rate: Sj(uw)
            }),
            bad: !1
          } : {
            text: ww("buildAFactory2Game:waterThisCondenser", {
              rate: Sj(uw),
              power: Sj(jw)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: ww("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Rj(ww, Pw) {
      const Uw = Pw.baf2WaterMakers.some((ww => !0 === ww[5]));
      if (!0 === Pw.baf2WaterCryo) {
        const Fw = Pw.baf2WaterUsedPerS - Pw.baf2WaterMadePerS,
          Dw = Uw || Fw <= zj ? 0 : (0, jP.C)(Fw);
        return 0 === Dw ? null : Dw > 1 ? ww("buildAFactory2Game:cryoNextMixers", {
          mixers: String(Dw)
        }) : ww("buildAFactory2Game:cryoNextOne")
      }
      const Fw = Uw ? null : function(ww, Pw) {
        const Uw = Pw - ww;
        return Uw <= zj ? null : Math.ceil(Uw / Bj)
      }(Pw.baf2WaterMadePerS, Pw.baf2WaterUsedPerS);
      return null === Fw ? null : Fw > 1 ? ww("buildAFactory2Game:waterNextCondensers", {
        condensers: String(Fw)
      }) : ww("buildAFactory2Game:waterNextOne")
    }

    function Oj(ww) {
      let {
        item: Pw,
        label: Uw,
        note: Fw,
        value: Dw,
        dim: uw,
        bad: jw
      } = ww;
      return (0, Lu.jsxs)("li", {
        className: KD()("Baf2WaterRow", {
          Dim: uw,
          Bad: jw
        }),
        children: [(0, Lu.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, Lu.jsx)(ZD.e, {
            itemName: Pw,
            amount: 0
          })
        }), (0, Lu.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, Lu.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: Uw
          }), Fw && (0, Lu.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: Fw
          })]
        }), (0, Lu.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: Dw
        })]
      })
    }

    function cj(ww) {
      return fj.h[ww] ? ww : "Reactor Port"
    }

    function Tj(ww) {
      let {
        message: Pw
      } = ww;
      const {
        t: Uw
      } = (0, hD.F)(), Fw = !0 === Pw.baf2WaterCryo, Dw = (ww, Pw) => ij(Uw, Fw, Du(ww, Pw));
      return (0, Lu.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, Lu.jsxs)("section", {
          children: [(0, Lu.jsxs)("h3", {
            children: [Uw("buildAFactory2Game:waterMakes"), (0, Lu.jsx)("span", {
              children: Dw(Pw.baf2WaterMadePerS, "+")
            })]
          }), (0, Lu.jsxs)("ul", {
            children: [0 === Pw.baf2WaterMakers.length && (0, Lu.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Uw(Fw ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), Pw.baf2WaterMakers.map((ww => {
              let [Pw, Fw, uw, jw, pw, ow] = ww;
              const Lw = Uw("buildAFactory2Game:powerRunning", {
                amount: String(uw)
              });
              let Kw = pw > 0 ? Uw("buildAFactory2Game:waterMakerPower", {
                running: Lw,
                power: Sj(pw)
              }) : Lw;
              return ow && (Kw = Uw(0 === uw && jw <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, Lu.jsx)(Oj, {
                item: Pw,
                label: `${(0,OD.e)(Uw,Pw)} \xd7${Fw}`,
                note: Kw,
                value: uw > 0 || ow && jw > 0 ? Dw(jw, "+") : Uw("buildAFactory2Game:powerIdle"),
                dim: 0 === uw && !ow,
                bad: ow
              }, Pw)
            }))]
          })]
        }), (0, Lu.jsxs)("section", {
          children: [(0, Lu.jsxs)("h3", {
            children: [Uw("buildAFactory2Game:waterUses"), (0, Lu.jsx)("span", {
              children: Dw(Pw.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, Lu.jsxs)("ul", {
            children: [0 === Pw.baf2WaterUsers.length && (0, Lu.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Uw(Fw ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), Pw.baf2WaterUsers.map((ww => {
              let [Pw, Fw, uw, jw] = ww;
              const pw = fj.h[Pw] ? (0, OD.e)(Uw, Pw) : Pw;
              return (0, Lu.jsx)(Oj, {
                item: cj(Pw),
                label: Fw > 1 ? `${pw} \xd7${Fw}` : pw,
                note: jw ? Uw("buildAFactory2Game:waterPortFirst") : void 0,
                value: uw > 0 ? Dw(uw, "\u2212") : Uw("buildAFactory2Game:powerIdle"),
                dim: 0 === uw
              }, Pw)
            }))]
          })]
        })]
      })
    }

    function Jj(ww) {
      var Pw, Uw, Fw, Dw, uw;
      let {
        store: jw,
        close: pw
      } = ww;
      const {
        t: ow
      } = (0, hD.F)(), Lw = (0, pj.e)(jw), Kw = null !== (Pw = null === Lw || void 0 === Lw ? void 0 : Lw.baf2WaterStored) && void 0 !== Pw ? Pw : 0, tw = null !== (Uw = null === Lw || void 0 === Lw ? void 0 : Lw.baf2WaterCap) && void 0 !== Uw ? Uw : 0, ew = null !== (Fw = null === Lw || void 0 === Lw ? void 0 : Lw.baf2WaterMadePerS) && void 0 !== Fw ? Fw : 0, Qw = null !== (Dw = null === Lw || void 0 === Lw ? void 0 : Lw.baf2WaterUsedPerS) && void 0 !== Dw ? Dw : 0, hw = null !== (uw = null === Lw || void 0 === Lw ? void 0 : Lw.baf2WaterNetPerS) && void 0 !== uw ? uw : ew - Qw, Ew = Lw && yj(ow, Lw), Zw = Lw && Rj(ow, Lw), gw = !0 === (null === Lw || void 0 === Lw ? void 0 : Lw.baf2WaterCryo);
      return (0, Lu.jsx)(uj.e, {
        close: pw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Lu.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, Lu.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Lu.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== Lw && tw <= 0 ? (0, Lu.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, Lu.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, Lu.jsx)(ZD.e, {
                  itemName: gw ? uU.e : jP.i,
                  amount: 0
                })
              }), (0, Lu.jsxs)("div", {
                children: [(0, Lu.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: ow(gw ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), Lw && (0, Lu.jsx)("p", {
                  children: Cj(ow, Lw)
                })]
              })]
            }), (0, Lu.jsx)(jj.l, {
              onClick: pw
            })]
          }), Lw && Ew && (0, Lu.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, Lu.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, Lu.jsx)(Gj, {
                stored: Kw,
                cap: tw,
                netPerS: hw,
                cryo: gw,
                rates: kj(ow, gw, ew, Qw)
              })
            }), (0, Lu.jsx)("div", {
              className: KD()("Baf2WaterThis", {
                Bad: Ew.bad
              }),
              children: Ew.text
            }), Lw.baf2WaterDriven && (0, Lu.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, Lu.jsx)(ED.b, {
                name: "bolt"
              }), ow(gw ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Zw && (0, Lu.jsx)("p", {
              className: "Baf2WaterNext",
              children: Zw
            }), (0, Lu.jsx)(Tj, {
              message: Lw
            })]
          })]
        })
      })
    }

    function Vj(ww) {
      let {
        requests: Pw,
        children: Uw
      } = ww;
      return (0, Lu.jsx)(gj.Provider, {
        value: Pw,
        children: (0, Lu.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: ww => {
            ww.repeat && "Enter" === ww.key && (ww.preventDefault(), ww.stopPropagation())
          },
          children: Uw
        })
      })
    }
    class rj {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(ww, Pw) {
        const Uw = this.get(ww);
        Uw && null === Pw.opLeftMs && null === Pw.fuelLeftMs && Pw.status === Uw.status ? Pw = {
          ...Pw,
          opLeftMs: Uw.opLeftMs,
          fuelLeftMs: Uw.fuelLeftMs,
          burning: Uw.burning
        } : this.updates++, this.pos = ww, this.view = Pw;
        for (const Fw of this.listeners) Fw()
      }
      get(ww) {
        return null !== this.pos && this.pos[0] === ww[0] && this.pos[1] === ww[1] && this.pos[2] === ww[2] ? this.view : null
      }
      forget(ww) {
        null !== this.get(ww) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
    }

    function Ij(ww, Pw, Uw, Fw) {
      return "noFuel" === Pw && Fw && !rP(dP[ww]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === Pw && !0 === (null === Uw || void 0 === Uw ? void 0 : Uw.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === Pw && !0 === (null === Uw || void 0 === Uw ? void 0 : Uw.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === Pw && !0 === (null === Uw || void 0 === Uw ? void 0 : Uw.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === Pw && !0 === (null === Uw || void 0 === Uw ? void 0 : Uw.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : Xj(Pw, Uw) ? "buildAFactory2Game:machineStatus_noInputShort" : function(ww, Pw) {
        const Uw = dP[ww];
        if ("noFuel" === Pw && void 0 !== Uw.fuels) return rP(Uw) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (Uw.mobFarm && ("noInput" === Pw || "badInput" === Pw)) return `buildAFactory2Game:machineStatus_${Pw}MobFarm`;
        if ("outputFull" === Pw && (void 0 !== Uw.table || Uw.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === Pw && xP(Uw)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== Uw.cryoMade && ("noInput" === Pw || "noOutlet" === Pw || "fluidFull" === Pw)) return `buildAFactory2Game:machineStatus_${Pw}Mixer`;
        return `buildAFactory2Game:machineStatus_${Pw}`
      }(ww, Pw)
    }

    function Xj(ww, Pw) {
      return "noInput" === ww && null !== Pw && void 0 !== Pw && Pw.input && Pw.inputShort ? {
        input: Pw.input,
        short: Pw.inputShort
      } : null
    }

    function Nj(ww) {
      return tD(ww) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== ww.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function bj(ww) {
      const Pw = (0, Rw.Jd)(ww);
      return `Baf2Pane Baf2Pane${Pw.charAt(0).toUpperCase()}${Pw.slice(1)}`
    }

    function wp(ww, Pw) {
      const [Uw, Dw] = (0, Fw.useState)((() => ww.get(Pw)));
      return (0, Fw.useEffect)((() => {
        Dw(ww.get(Pw));
        const Uw = ww.subscribe((() => {
          Dw(ww.get(Pw))
        }));
        return () => {
          Uw(), ww.forget(Pw)
        }
      }), [ww, ...Pw]), Uw
    }

    function Pp(ww, Pw, Uw, Fw) {
      const Dw = dP[ww],
        uw = Pw && Dw.couplable ? YP(Dw, Uw) : Dw,
        jw = null !== Fw && TP(uw) ? function(ww, Pw) {
          var Uw;
          return null !== (Uw = null !== Pw && TP(ww) ? NP[Pw] : void 0) && void 0 !== Uw ? Uw : ww.opMs
        }(uw, bP(Fw)) : uw.opMs;
      return jw === uw.opMs ? uw : {
        ...uw,
        opMs: jw
      }
    }

    function Up(ww) {
      let {
        running: Pw,
        opMs: Uw,
        opLeftMs: Fw,
        updateCount: Dw
      } = ww;
      return (0, Lu.jsx)("div", {
        className: KD()("Baf2MachineProgress", {
          Running: Pw
        }),
        children: (0, Lu.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: Uw / 1e3 + "s",
            animationDelay: null === Fw ? void 0 : (Fw - Uw) / 1e3 + "s"
          }
        }, Dw)
      })
    }

    function Fp(ww) {
      let {
        running: Pw,
        leftMs: Uw,
        periodMs: Fw,
        updateCount: Dw
      } = ww;
      const {
        t: uw
      } = (0, hD.F)(), jw = Math.min(Math.max(null !== Uw && void 0 !== Uw ? Uw : 0, 0), Fw), pw = Pw && jw > 0, ow = uw("buildAFactory2Game:machineBarFuel");
      return (0, Lu.jsx)("div", {
        className: KD()("Baf2FuelBurn", {
          Draining: pw
        }),
        role: "img",
        title: ow,
        "aria-label": ow,
        children: (0, Lu.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: pw ? {
            animationDuration: Fw / 1e3 + "s",
            animationDelay: (jw - Fw) / 1e3 + "s"
          } : {
            transform: `scaleY(${jw/Fw})`
          }
        }, Dw)
      })
    }

    function Dp(ww, Pw, Uw) {
      let [Fw, Dw] = Uw;
      const uw = 1 !== Fw ? QD(Pw) : null;
      return {
        amount: Fw,
        have: Dw,
        item: ww(uw || (0, OD.b)(Pw))
      }
    }

    function jp(ww) {
      return TP(ww) ? "buildAFactory2Game:machineBarMining" : JP(ww) ? "buildAFactory2Game:machineBarCutting" : void 0 !== ww.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function pp(ww) {
      var Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw, tw, ew, Qw, hw, Ew, Zw, gw, Ww, nw;
      let {
        kind: sw,
        Ew: aw,
        store: Aw,
        power: lw,
        renderSlot: dw
      } = ww;
      const {
        t: Hw
      } = (0, hD.F)(), qw = wp(Aw, aw), Mw = dP[sw], mw = null !== (Pw = null === qw || void 0 === qw ? void 0 : qw.coupled) && void 0 !== Pw && Pw, fw = null !== (Uw = null === qw || void 0 === qw ? void 0 : qw.couplerLevel) && void 0 !== Uw ? Uw : 1, Bw = Pp(sw, mw, fw, null !== (Fw = null === qw || void 0 === qw || null === (Dw = qw.dug) || void 0 === Dw ? void 0 : Dw.item) && void 0 !== Fw ? Fw : null), zw = null !== (uw = null === qw || void 0 === qw ? void 0 : qw.status) && void 0 !== uw ? uw : null, Yw = null !== (jw = null === qw || void 0 === qw ? void 0 : qw.power) && void 0 !== jw ? jw : null, Sw = null !== (pw = null === qw || void 0 === qw ? void 0 : qw.opLeftMs) && void 0 !== pw ? pw : null, iw = null !== (ow = null === qw || void 0 === qw ? void 0 : qw.dug) && void 0 !== ow ? ow : null, kw = null !== iw && TP(Mw) ? NP[null !== (Lw = bP(iw.item)) && void 0 !== Lw ? Lw : ""] : void 0, xw = void 0 === kw ? null : 6e4 / kw, Gw = null !== (Kw = null === qw || void 0 === qw ? void 0 : qw.powerCap) && void 0 !== Kw ? Kw : 4e3, vw = null !== (tw = null === qw || void 0 === qw ? void 0 : qw.tier) && void 0 !== tw ? tw : null, Cw = void 0 !== Bw.powerMade, yw = null !== Mw.fuelSlot ? dw(Mw.fuelSlot) : null, Rw = zP(Mw), Ow = !mw && !0 === (null === qw || void 0 === qw ? void 0 : qw.fuelFed), Tw = !mw && !0 === (null === qw || void 0 === qw ? void 0 : qw.fuelFeeds), Jw = null !== Mw.fuelSlot && !mw, Vw = null !== (ew = null === qw || void 0 === qw ? void 0 : qw.fuelLeftMs) && void 0 !== ew ? ew : null, rw = function(ww, Pw, Uw) {
        var Fw;
        const Dw = null === Pw ? void 0 : IP[Pw];
        return Math.max(null !== (Fw = null !== Dw && void 0 !== Dw ? Dw : Uw) && void 0 !== Fw ? Fw : 0, ww.opMs)
      }(Bw, null !== (Qw = null === qw || void 0 === qw ? void 0 : qw.burning) && void 0 !== Qw ? Qw : null, Vw), Iw = null !== (hw = null === qw || void 0 === qw ? void 0 : qw.fuelKeep) && void 0 !== hw ? hw : null, Xw = null === zw ? null : Ij(sw, zw, qw, Ow), Nw = null === zw ? null : Xj(zw, qw);
      return (0, Lu.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, Lu.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Lu.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Hw((0, OD.b)(sw))
          }), iw && (0, Lu.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [Hw("Tree Cutter" === sw ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, Lu.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Lu.jsx)(ZD.e, {
                itemName: iw.item,
                amount: 0
              })
            }), (0, Lu.jsx)(gD.d, {
              text: iw.name
            })]
          }), null !== xw && (0, Lu.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: Hw("buildAFactory2Game:machineDigsFixed", {
              perMin: String(xw)
            })
          }), (null === qw || void 0 === qw ? void 0 : qw.field) && (0, Lu.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, Lu.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Lu.jsx)(ZD.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), Hw("buildAFactory2Game:machineField", {
              planted: String(qw.field[0]),
              ripe: String(qw.field[1])
            })]
          }), (0, Lu.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Lu.jsxs)("div", {
              className: KD()("Baf2MachineColumn", {
                Baf2Burns: Jw
              }),
              children: [null !== Bw.inputSlot && (0, Lu.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, Lu.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Hw(Nj(Bw))
                }), dw(Bw.inputSlot)]
              }), null !== Mw.fuelSlot && !mw && (0, Lu.jsxs)("div", {
                className: KD()("Baf2MachineSlot", {
                  Baf2FuelFed: Ow
                }),
                children: [(0, Lu.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [Ow && (0, Lu.jsx)(ED.b, {
                    name: "fire"
                  }), Hw("buildAFactory2Game:machineFuel")]
                }), (0, Lu.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, Lu.jsx)(Fp, {
                    running: "running" === zw,
                    leftMs: Vw,
                    periodMs: rw,
                    updateCount: Aw.updateCount
                  }), yw]
                })]
              }), null !== Mw.fuelSlot && mw && (0, Lu.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, Lu.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Hw("buildAFactory2Game:machineFuel")
                }), (0, Lu.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: Hw("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": Hw("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, Lu.jsx)(ED.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, Lu.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, Lu.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Hw(jp(Bw))
              }), (0, Lu.jsx)(Up, {
                running: "running" === zw,
                opMs: Bw.opMs,
                opLeftMs: Sw,
                updateCount: Aw.updateCount
              })]
            }), Bw.outputSlots.length > 0 && (0, Lu.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Lu.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Hw("buildAFactory2Game:machineOutput")
              }), (0, Lu.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Bw.outputSlots.map((ww => (0, Lu.jsx)("div", {
                  children: dw(ww)
                }, ww)))
              })]
            }), null !== Yw && Cw && (0, Lu.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, Lu.jsx)("div", {
                style: {
                  height: 100 * Yw / Gw + "%"
                }
              })
            })]
          }), Jw && null !== Iw && (0, Lu.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Lu.jsx)(ED.b, {
              name: "arrows-rotate"
            }), Hw(JP(Bw) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(Iw)
            })]
          }), (Ow || Tw) && (0, Lu.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Lu.jsx)(ED.b, {
              name: "fire"
            }), Hw(Ow ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), Mw.couplable && (0, Lu.jsx)(Mj, {
            kind: sw,
            tier: vw,
            coupled: mw,
            level: fw,
            slot: Rw === Mw.fuelSlot ? yw : null !== Rw ? dw(Rw) : null
          }), null !== Yw && !Cw && !0 === (null === qw || void 0 === qw ? void 0 : qw.reactorPowered) && (0, Lu.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: Hw("buildAFactory2Game:machineReactorPowered")
          }), null !== Yw && !Cw && !0 !== (null === qw || void 0 === qw ? void 0 : qw.reactorPowered) && (0, Lu.jsx)(Qj, {
            stored: Yw,
            cap: Gw,
            rates: null !== (Ew = null === qw || void 0 === qw ? void 0 : qw.powerRates) && void 0 !== Ew ? Ew : null
          }), (null === qw || void 0 === qw ? void 0 : qw.water) && (0, Lu.jsx)(vj, {
            water: qw.water,
            at: aw,
            side: qw.cryo ? "waterIn" : null
          }), (null === qw || void 0 === qw ? void 0 : qw.cryo) && (0, Lu.jsx)(vj, {
            water: qw.cryo,
            at: aw,
            side: "cryoOut"
          }), null !== qw && void 0 !== qw && qw.inertCoupler ? (0, Lu.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: Hw("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, OD.e)(Hw, qw.inertCoupler)
            })
          }) : null !== Xw && (0, Lu.jsx)("div", {
            className: KD()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== zw
            }),
            children: Hw(Xw, Nw ? Dp(Hw, Nw.input, Nw.short) : void 0)
          })]
        }), (0, Lu.jsxs)("div", {
          className: KD()("Baf2MachineSide", {
            Baf2SynthSide: xP(Mw)
          }),
          children: [xP(Mw) && (0, Lu.jsx)(Hj, {
            Ew: aw,
            taught: null !== (Zw = null === qw || void 0 === qw ? void 0 : qw.taught) && void 0 !== Zw ? Zw : null
          }, aw.join(",")), Cw && (0, Lu.jsx)(Ej, {
            kind: sw,
            def: Bw,
            Ew: aw,
            power: lw,
            stored: null !== Yw && void 0 !== Yw ? Yw : 0,
            cap: Gw
          }), bw(Mw) && (0, Lu.jsx)(Aj, {
            Ew: aw,
            input: null !== (gw = null === qw || void 0 === qw ? void 0 : qw.input) && void 0 !== gw ? gw : null,
            drops: null !== (Ww = null === qw || void 0 === qw ? void 0 : qw.farm) && void 0 !== Ww ? Ww : null,
            seconds: String(Bw.opMs / 1e3)
          }), !Cw && !bw(Mw) && !xP(Mw) && (0, Lu.jsx)(Cu, {
            kind: sw,
            def: Bw,
            input: null !== (nw = null === qw || void 0 === qw ? void 0 : qw.input) && void 0 !== nw ? nw : null,
            tier: null !== vw && void 0 !== vw ? vw : 1,
            noSeeds: !0 === (null === qw || void 0 === qw ? void 0 : qw.noSeeds)
          })]
        })]
      })
    }

    function op(ww, Pw, Uw, Fw) {
      var Dw;
      const uw = dP[ww],
        jw = [uw.inputSlot, uw.fuelSlot, ...null !== (Dw = uw.inputSlots) && void 0 !== Dw ? Dw : []].filter((ww => null !== ww));
      return {
        render: Dw => {
          let {
            Ew: uw,
            renderSlot: jw
          } = Dw;
          return (0, Lu.jsx)(Vj, {
            requests: Fw,
            children: (0, Lu.jsx)(pp, {
              kind: ww,
              Ew: uw,
              store: Pw,
              power: Uw,
              renderSlot: jw
            })
          })
        },
        quickMoveRange: jw.length > 0 ? [Math.min(...jw), Math.max(...jw) + 1] : [0, 0],
        className: bj(ww)
      }
    }
    const Lp = "Assembler";

    function Kp(ww) {
      var Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw;
      let {
        Ew: Kw,
        store: tw,
        renderSlot: ew
      } = ww;
      const {
        t: Qw
      } = (0, hD.F)(), hw = wp(tw, Kw), Ew = null !== (Pw = null === hw || void 0 === hw ? void 0 : hw.tier) && void 0 !== Pw ? Pw : 1, Zw = null !== (Uw = null === hw || void 0 === hw ? void 0 : hw.taught) && void 0 !== Uw ? Uw : null, gw = yP(Lp, {
        coupled: !1,
        taught: Zw
      }), Ww = null !== (Fw = gw.bench) && void 0 !== Fw ? Fw : null, nw = null !== (Dw = null === hw || void 0 === hw ? void 0 : hw.status) && void 0 !== Dw ? Dw : null, sw = null !== (uw = null === hw || void 0 === hw ? void 0 : hw.power) && void 0 !== uw ? uw : null, aw = null !== (jw = null === hw || void 0 === hw ? void 0 : hw.powerCap) && void 0 !== jw ? jw : 4e3;
      return (0, Lu.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, Lu.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Lu.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Qw((0, OD.b)(Lp))
          }), Ww && (0, Lu.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Qw("buildAFactory2Game:benchMakes"), (0, Lu.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, Lu.jsx)(ZD.e, {
                itemName: Ww.output,
                amount: 0
              })
            }), (null === hw || void 0 === hw ? void 0 : hw.taughtName) && (0, Lu.jsx)(gD.d, {
              text: hw.taughtName
            }), Ww.outputAmount > 1 && (0, Lu.jsxs)("span", {
              children: ["\xd7", Ww.outputAmount]
            })]
          }), !Ww && (0, Lu.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Qw("buildAFactory2Game:benchTeachHint")
          }), (0, Lu.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Lu.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (pw = gw.inputSlots) && void 0 !== pw ? pw : []).map(((ww, Pw) => {
                const Uw = null === Ww || void 0 === Ww ? void 0 : Ww.inputs[Pw];
                return (0, Lu.jsxs)("div", {
                  className: KD()("Baf2BenchInput", {
                    Spare: !Uw
                  }),
                  children: [(0, Lu.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [ew(ww), Uw && (0, Lu.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, Lu.jsx)(ZD.e, {
                        itemName: Uw.item,
                        amount: 0
                      })
                    })]
                  }), (0, Lu.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: Uw ? `\xd7${Uw.amount}` : "\xa0"
                  })]
                }, ww)
              }))
            }), (0, Lu.jsx)(Up, {
              running: "running" === nw,
              opMs: gw.opMs,
              opLeftMs: null !== (ow = null === hw || void 0 === hw ? void 0 : hw.opLeftMs) && void 0 !== ow ? ow : null,
              updateCount: tw.updateCount
            }), (0, Lu.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Lu.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Qw("buildAFactory2Game:machineOutput")
              }), (0, Lu.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: gw.outputSlots.map((ww => (0, Lu.jsx)("div", {
                  children: ew(ww)
                }, ww)))
              })]
            })]
          }), null !== sw && (0, Lu.jsx)(Qj, {
            stored: sw,
            cap: aw,
            rates: null !== (Lw = null === hw || void 0 === hw ? void 0 : hw.powerRates) && void 0 !== Lw ? Lw : null
          }), null !== nw && (0, Lu.jsx)("div", {
            className: KD()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== nw
            }),
            children: Qw(Ij(Lp, nw, hw, !1))
          }), Ww && Ww.inputs.length > 1 && (0, Lu.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Qw("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, Lu.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, Lu.jsx)(Ru, {
            taught: Zw,
            tier: Ew
          }), Ww && (0, Lu.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Qw("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function tp(ww) {
      var Pw;
      const Uw = null !== (Pw = dP[Lp].inputSlots) && void 0 !== Pw ? Pw : [];
      return {
        render: Pw => {
          let {
            Ew: Uw,
            renderSlot: Fw
          } = Pw;
          return (0, Lu.jsx)(Kp, {
            Ew: Uw,
            store: ww,
            renderSlot: Fw
          })
        },
        quickMoveRange: [Math.min(...Uw), Math.max(...Uw) + 1],
        className: bj(Lp)
      }
    }
    var ep = Uw(127),
      Qp = Uw(1455),
      hp = Uw(4014);
    const Ep = 600,
      Zp = .5,
      gp = 4,
      Wp = 1200,
      np = 140,
      sp = 100,
      ap = 32,
      Ap = 16,
      lp = 100.5,
      dp = 90,
      Hp = 1.5,
      qp = 50;

    function Mp(ww) {
      switch (aU(ww)) {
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
    const mp = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function fp(ww) {
      const Pw = Math.ceil(60 * ww / sp);
      return {
        fuel: Math.max(ap, Pw),
        waste: Math.max(Ap, Pw)
      }
    }

    function Bp(ww, Pw, Uw) {
      const [Fw, Dw, uw] = [ww - 2, Pw - 2, Uw - 2];
      return 2 * (Fw * Dw + Dw * uw + uw * Fw) * np
    }

    function zp(ww, Pw, Uw) {
      return Math.max(0, ww - 2) * Math.max(0, Pw - 2) * Math.max(0, Uw - 2)
    }

    function Yp(ww, Pw) {
      const [Uw, Fw, Dw] = ww, uw = Uw * Fw * Dw, jw = new Float32Array(uw);
      let pw = 0,
        ow = 0,
        Lw = 0,
        Kw = 0,
        tw = 0;
      const ew = (ww, uw, jw) => ww < 0 || ww >= Uw || uw < 0 || uw >= Fw || jw < 0 || jw >= Dw ? 0 : Pw[(uw * Dw + jw) * Uw + ww];
      for (let Zw = 0; Zw < Fw; Zw++)
        for (let ww = 0; ww < Dw; ww++)
          for (let Fw = 0; Fw < Uw; Fw++) {
            const uw = (Zw * Dw + ww) * Uw + Fw,
              Qw = Pw[uw];
            if (1 === Qw) {
              pw++;
              let Pw = 0;
              for (const [Uw, Dw, uw] of mp) {
                const jw = ew(Fw + Uw, Zw + Dw, ww + uw);
                1 !== jw && 2 !== jw || Pw++
              }
              jw[uw] = Ep * (1 + Zp * Math.min(Pw, gp)), Kw += jw[uw]
            } else if (2 === Qw) ow++;
            else if (3 === Qw) {
              Lw++;
              mp.some((Pw => {
                let [Uw, Dw, uw] = Pw;
                return 1 === ew(Fw + Uw, Zw + Dw, ww + uw)
              })) && (tw += Wp)
            }
          }
      const Qw = Bp(Uw + 2, Fw + 2, Dw + 2),
        hw = Math.min(Kw, tw, Qw),
        Ew = pw > 0 ? Kw * sp / pw : 0;
      return {
        rods: pw,
        graphite: ow,
        channels: Lw,
        fuelHeat: Kw,
        cooling: tw,
        size: Qw,
        max: hw,
        vol: uw,
        powerPerUnit: Ew,
        pelletsPerMin: Ew > 0 ? hw / Ew * 60 : 0,
        waterPerS: hw * jP.o,
        rodHeat: jw
      }
    }
    const Sp = 0,
      ip = 1,
      kp = 6,
      xp = 7,
      Gp = 8;

    function vp(ww, Pw) {
      const [Uw, Fw, Dw] = ww, uw = new Uint8Array(Uw * Fw * Dw), jw = (ww, uw, jw) => ww < 0 || ww >= Uw || uw < 0 || uw >= Fw || jw < 0 || jw >= Dw ? 0 : Pw[(uw * Dw + jw) * Uw + ww];
      for (let pw = 0; pw < Fw; pw++)
        for (let ww = 0; ww < Dw; ww++)
          for (let Fw = 0; Fw < Uw; Fw++) {
            const ow = (pw * Dw + ww) * Uw + Fw,
              Lw = Pw[ow];
            if (1 === Lw) {
              let Pw = 0;
              for (const [Uw, Dw, uw] of mp) {
                const ow = jw(Fw + Uw, pw + Dw, ww + uw);
                Pw += 1 === ow || 2 === ow ? 1 : 0
              }
              uw[ow] = ip + Math.min(Pw, gp)
            } else if (3 === Lw) {
              const Pw = mp.some((Pw => {
                let [Uw, Dw, uw] = Pw;
                return 1 === jw(Fw + Uw, pw + Dw, ww + uw)
              }));
              uw[ow] = Pw ? kp : xp
            } else 2 === Lw && (uw[ow] = Gp)
          }
      return uw
    }

    function Cp(ww) {
      return ww.fuelHeat <= ww.cooling && ww.fuelHeat <= ww.size ? "fuel" : ww.cooling <= ww.size ? "cooling" : "size"
    }
    const yp = dp;

    function Rp(ww, Pw, Uw) {
      return Math.round(ww * Pw * Uw * 25e3 * (1 + .25 * (Math.min(ww, Pw, Uw) - 2)))
    }

    function Op(ww) {
      return Math.max(0, Math.min(jP.f, ww))
    }

    function cp(ww, Pw, Uw) {
      const Fw = Pw * Op(Uw);
      return ww <= 0 ? 0 : Fw > 0 ? Math.min(200, 100 * ww / Fw) : 200
    }

    function Tp(ww, Pw) {
      const Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Hp : 1;
      return Math.min(ww.fuelHeat * Uw, ww.cooling * Op(Pw), ww.size * Uw)
    }

    function Jp(ww) {
      return 2 + ww / 10
    }
    const Vp = "buildAFactory2Game:";

    function rp(ww) {
      var Pw;
      return null !== (Pw = ww.baf2RxMood) && void 0 !== Pw ? Pw : function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const Uw = [
          ["calm", 50],
          ["warm", yp],
          ["hot", lp]
        ];
        for (const [Fw, Dw] of Uw)
          if (ww < Dw + (Fw === Pw ? 3 : 0)) return Fw;
        return "alarm"
      }(ww.baf2RxHeat)
    }
    const Ip = 120;

    function Xp(ww) {
      const Pw = ww.baf2RxState;
      if ("running" === Pw && ww.baf2RxHeat > lp) return {
        label: `${Vp}rxState_tooHot`,
        tone: "bad",
        fix: `${Vp}rxFix_tooHot`
      };
      switch (Pw) {
        case "running":
          return {
            label: `${Vp}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${Vp}rxState_idle`, tone: "off", fix: `${Vp}rxFix_idle`
          };
        case "scram":
          return {
            label: `${Vp}rxState_scram`, tone: "off", fix: ww.baf2RxHeat < qp ? `${Vp}rxFix_scramCool` : `${Vp}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${Vp}rxState_${Pw}`, tone: "off", fix: `${Vp}rxFix_${Pw}`
          };
        case "melted":
          return {
            label: `${Vp}rxState_melted`, tone: "bad", fix: `${Vp}rxFix_melted`
          };
        default:
          return {
            label: `${Vp}rxState_${Pw}`, tone: "warn", fix: `${Vp}rxFix_${Pw}`
          }
      }
    }

    function Np(ww) {
      const [Pw, Uw, Fw] = ww.baf2RxStats;
      return {
        fuelHeat: Pw,
        cooling: Uw * (ww.baf2RxCryo ? Math.max(1, Op(ww.baf2RxWater / 100)) : 1),
        size: Fw
      }
    }

    function bp(ww) {
      var Pw;
      const Uw = "idle" === ww.baf2RxState || "running" === ww.baf2RxState && ww.baf2RxHeat <= lp || "scram" === ww.baf2RxState && ww.baf2RxHeat < qp;
      if (0 === (ww.baf2RxFlags & yw) || !ww.baf2RxFormed || !Uw) return null;
      const {
        fuelHeat: Fw,
        cooling: Dw,
        size: uw
      } = Np(ww), jw = Math.min(Fw, Dw, uw), pw = Cp({
        fuelHeat: Fw,
        cooling: Dw,
        size: uw
      }), ow = "cooling" === pw && !0 === ww.baf2RxCryoOpen && !ww.baf2RxCryo, Lw = null !== (Pw = ww.baf2RxCells) && void 0 !== Pw ? Pw : "", Kw = ("fuel" === pw || "cooling" === pw && !0 === ww.baf2RxCryo) && Lw.length > 0 && !Lw.includes(String(0)), tw = ow ? "Cryo" : "scram" === ww.baf2RxState ? "Off" : "";
      return jw < 12e3 ? {
        key: `${Vp}rxGrow_${Kw?"full":pw}${tw}`,
        amount: jw
      } : null
    }

    function wo(ww, Pw) {
      return ww[0] === Pw[0] && ww[1] === Pw[1] && ww[2] === Pw[2]
    }

    function Po(ww) {
      return [...ww].sort(((ww, Pw) => Number(Pw[2] < Pw[1]) - Number(ww[2] < ww[1])))
    }

    function Uo(ww, Pw) {
      return Pw.some((Pw => {
        let [Uw, Fw] = Pw;
        return !(Fw <= 0) && ["edge", "cap", "wall", "inside"].some((Pw => Uw === IU(ww, Pw)))
      }))
    }

    function Fo(ww, Pw, Uw) {
      const Fw = ww.baf2RxFuel - ww.baf2RxPu > 0 ? Uw : 0;
      return {
        full: ww.baf2RxWaste > Pw - 3,
        fullInS: Fw > 0 ? Math.max(0, Pw - ww.baf2RxWaste) / Fw : null
      }
    }
    const Do = {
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

    function uo(ww) {
      return jo[ww]
    }
    const jo = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function po(ww) {
      let [Pw, Uw, Fw] = ww;
      return Math.ceil(Bp(Pw, Uw, Fw) * jP.o)
    }

    function oo(ww, Pw) {
      return "battery" === ww ? Pw[0] * Pw[1] * Pw[2] : function(ww) {
        let [Pw, Uw, Fw] = ww;
        return Pw * Uw * Fw - Math.max(0, Pw - 2) * Math.max(0, Uw - 2) * Math.max(0, Fw - 2)
      }(Pw) - 1
    }

    function Lo(ww) {
      const Pw = Math.max(0, ww);
      if (Pw < 10) return String(Math.round(10 * Pw) / 10);
      if (Pw < 1e4) return Math.round(Pw).toLocaleString("en-US");
      if (Pw < 1e6) return `${Pw<1e5?(Math.floor(Pw/100)/10).toFixed(1):Math.floor(Pw/1e3)}k`;
      const Uw = Pw / 1e6;
      return `${Uw<10?(Math.floor(100*Uw)/100).toFixed(2):Uw<100?(Math.floor(10*Uw)/10).toFixed(1):Math.floor(Uw)}M`
    }

    function Ko(ww) {
      return ww <= 0 ? "0" : ww >= 10 ? String(Math.round(ww)) : ww.toFixed(ww >= 1 ? 1 : 2)
    }

    function to(ww) {
      const Pw = RU(ww, 0),
        Uw = RU(ww, GU(ww) - 1);
      return {
        lo: [Math.min(Pw[0], Uw[0]), Math.min(Pw[1], Uw[1]), Math.min(Pw[2], Uw[2])],
        hi: [Math.max(Pw[0], Uw[0]) + 1, Math.max(Pw[1], Uw[1]) + 1, Math.max(Pw[2], Uw[2]) + 1]
      }
    }
    const eo = "buildAFactory2Game:",
      Qo = [`${eo}colNorth`, `${eo}colEast`, `${eo}colSouth`, `${eo}colWest`];

    function ho(ww) {
      return function(ww) {
        if (!Number.isFinite(ww)) return "";
        const Pw = Math.max(1, Math.round(ww));
        if (Pw < 60) return `${Pw}s`;
        const Uw = Pw % 60;
        return 0 === Uw ? Pw / 60 + "m" : `${Math.floor(Pw/60)}m ${Uw}s`
      }(function(ww) {
        const Pw = XU.FOCUS_BY_LASERS[Math.max(0, Math.min(4, ww))];
        return Pw > 0 ? XU.NOVA_FOCUS / Pw : 1 / 0
      }(ww))
    }

    function Eo(ww) {
      const Pw = Math.abs(Math.round(ww));
      return Pw < 1e3 ? Math.round(ww).toLocaleString("en-US") : Pw < 1e6 ? `${Pw<1e5?(ww/1e3).toFixed(1).replace(/\.0$/,""):Math.round(ww/1e3)}k` : `${(ww/1e6).toFixed(Pw<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Zo(ww, Pw, Uw) {
      if (FF(Pw) >= 0) {
        const Pw = function(ww, Pw) {
          return ww.find((ww => {
            let {
              focus: Uw
            } = ww;
            return Uw[0] === Pw[0] && Uw[2] === Pw[2] && (Pw[1] === Uw[1] || Pw[1] === Uw[1] - 1)
          }))
        }(ww, Uw);
        if (!Pw) return null;
        const Dw = function(ww) {
          let Pw = 0,
            Uw = 0;
          for (let Fw = 0; Fw < 4; Fw++) Pw += ww.laser[Fw] ? 1 : 0, Uw += ww.live[Fw] ? 1 : 0;
          return {
            lasers: Pw,
            live: Uw,
            focusPerS: XU.FOCUS_BY_LASERS[Uw],
            drawPerS: XU.LASER_DRAW * Uw
          }
        }({
          laser: Pw.lasers,
          live: Pw.live
        });
        if (0 === Dw.lasers || "noLasers" === Pw.state) return {
          key: `${eo}lookColNoLasers`
        };
        if (0 === Dw.live) return {
          key: `${eo}lookColOff_blocked`
        };
        if (!(Pw.on && Dw.live > 0) && ("running" !== (Fw = Pw.state) && "slowed" !== Fw)) return {
          key: `${eo}lookColOff_${Pw.state}`
        };
        if (Dw.live < Dw.lasers) return {
          key: `${eo}lookColLasersSome`,
          params: {
            lasers: String(Dw.lasers),
            live: String(Dw.live)
          }
        };
        const uw = Pw.open.filter(Boolean).length;
        return uw < 4 ? {
          key: `${eo}lookColLasersSpots`,
          params: {
            live: String(Dw.live),
            spots: String(uw),
            time: ho(Dw.live)
          }
        } : {
          key: `${eo}lookColLasers`,
          params: {
            live: String(Dw.live),
            time: ho(Dw.live)
          }
        }
      }
      var Fw;
      if (!DF(Pw)) return null;
      const Dw = function(ww, Pw) {
        for (const Uw of ww) {
          const ww = oF(Uw.focus, [Pw[0], Pw[1], Pw[2]]);
          if (ww && ww.rK === XU.LASER_D && Uw.lasers[ww.dir]) return {
            entry: Uw,
            dir: ww.dir
          }
        }
        return null
      }(ww, Uw);
      if (!Dw) return {
        key: `${eo}lookLaserNoCollider`
      };
      const {
        entry: uw,
        dir: jw
      } = Dw;
      return uw.open[jw] ? uw.live[jw] ? {
        key: uw.on ? `${eo}lookLaserFiring` : `${eo}lookLaserReady`
      } : {
        key: `${eo}lookLaserBlocked`
      } : {
        key: `${eo}lookLaserClosed`
      }
    }

    function go(ww, Pw) {
      const Uw = [];
      for (let Fw = 1; Fw < XU.LASER_D; Fw++) ww & 1 << Pw * (XU.LASER_D - 1) + Fw - 1 && Uw.push(Fw);
      return Uw
    }
    const Wo = {
      firing: `${eo}colSlotFiring`,
      ready: `${eo}colSlotReady`,
      blocked: `${eo}colSlotBlocked`,
      empty: `${eo}colSlotEmpty`,
      closed: `${eo}colSlotClosed`
    };

    function no(ww, Pw, Uw, Fw) {
      let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const uw = KP(ww),
        jw = KP(Pw),
        pw = KP(Uw),
        ow = pw.filter(Boolean).length,
        Lw = uw.filter(Boolean).length,
        Kw = [0, 1, 2, 3].map((ww => jw[ww] ? uw[ww] ? pw[ww] ? Fw ? "firing" : "ready" : "blocked" : (ww => go(Dw, ww).length > 0)(ww) ? "blocked" : "empty" : "closed")),
        tw = Kw.indexOf("blocked"),
        ew = tw < 0 && Lw > 0 ? Kw.indexOf("empty") : -1;
      return Kw.map(((ww, Pw) => {
        const Uw = Pw === tw ? {
          key: `${eo}colSlotClear`
        } : Pw === ew ? {
          key: `${eo}colSlotAdd`,
          params: {
            time: ho(Math.min(4, ow + 1))
          }
        } : null;
        return {
          dir: Pw,
          tone: ww,
          title: {
            key: "blocked" !== ww || uw[Pw] ? Wo[ww] : `${eo}colSlotGap`,
            keys: {
              dir: Qo[Pw]
            }
          },
          hint: Uw
        }
      }))
    }

    function so(ww) {
      var Pw;
      return "noPower" === ww.baf2ColState && ww.baf2ColRxState ? Xp({
        baf2RxState: ww.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (Pw = ww.baf2ColRxHeat) && void 0 !== Pw ? Pw : 0
      }) : null
    }

    function ao(ww) {
      const Pw = KP(ww.baf2ColSpots).filter(Boolean).length,
        Uw = KP(ww.baf2ColLive);
      let Fw = 0,
        Dw = 0;
      return KP(ww.baf2ColLasers).forEach(((ww, Pw) => {
        ww && (Fw++, Dw += Uw[Pw] ? 0 : 1)
      })), Dw > 0 ? {
        key: `${eo}colSubSome`,
        params: {
          blocked: String(Dw),
          lasers: String(Fw)
        }
      } : Pw < 4 ? {
        key: `${eo}colSubSpots`,
        params: {
          lasers: String(Fw),
          spots: String(Pw)
        }
      } : {
        key: `${eo}colSub`,
        params: {
          lasers: String(Fw)
        }
      }
    }

    function Ao(ww) {
      const Pw = so(ww);
      if ("idle" === ww.baf2ColRxState && Pw) return {
        key: `${eo}colState_noPowerIdle`
      };
      if (Pw) return {
        key: `${eo}colState_noPowerReactor`,
        keys: {
          state: Pw.label
        }
      };
      if ("noInput" !== ww.baf2ColState) return {
        key: `${eo}colState_${ww.baf2ColState}`
      };
      const Uw = String(Math.max(0, XU.NOVA_SA - ww.baf2ColSa)),
        Fw = String(Math.max(0, XU.NOVA_GD - ww.baf2ColGd));
      return "0" !== Uw && "0" !== Fw ? {
        key: `${eo}colState_noInput`,
        params: {
          sa: Uw,
          gd: Fw
        }
      } : "0" !== Uw ? {
        key: `${eo}colState_noStarAlloy`,
        params: {
          sa: Uw
        }
      } : "0" !== Fw ? {
        key: `${eo}colState_noGlowDust`,
        params: {
          gd: Fw
        }
      } : {
        key: `${eo}colState_running`
      }
    }

    function Ho(ww) {
      return ww.baf2ColP < 0 ? `${eo}colNext` : function(ww) {
        const Pw = ww.baf2ColState;
        return ww.baf2ColP >= 0 && ("blocked" === Pw || "noLasers" === Pw || "noPower" === Pw)
      }(ww) ? `${eo}colStalled` : null === qo(ww) ? `${eo}colMaking` : `${eo}colNovaIn`
    }

    function qo(ww) {
      if (ww.baf2ColP < 0 || ww.baf2ColWant <= 0) return null;
      const Pw = ww.baf2ColFocusPerS * Math.min(1, ww.baf2ColDraw / ww.baf2ColWant);
      return Pw > 0 ? Math.max(0, XU.NOVA_FOCUS - ww.baf2ColP) / Pw : null
    }

    function Mo(ww, Pw) {
      const Uw = [];
      for (let Fw = 1; Fw <= 3; Fw++) {
        const Dw = [ww[0], ww[1] - Fw, ww[2]];
        if (!Pw(Dw)) return Uw;
        Uw.push(Dw)
      }
      return []
    }

    function mo(ww, Pw) {
      const Uw = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let Fw = 0; Fw < 4; Fw++) {
        const Dw = Fw,
          uw = pF(ww.focus, Dw, XU.LASER_D);
        if (ww.lasers[Fw] || !ww.open[Fw] || !Pw(uw)) continue;
        const jw = [];
        for (let Uw = 1; Uw < XU.LASER_D; Uw++) {
          const Fw = pF(ww.focus, Dw, Uw);
          Pw(Fw) || jw.push(Fw)
        }
        Uw.supports.push(...Mo(uw, Pw)), 0 === jw.length ? Uw.free.push(uw) : (Uw.blocked.push(uw), Uw.gaps.push(...jw))
      }
      return Uw
    }
    const fo = XU.LASER_D - .25,
      Bo = 4,
      zo = 2,
      Yo = 16;
    const So = {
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
        blendMode: hp.g.Standard,
        soft: !0
      },
      io = {
        green: So,
        pink: {
          ...So,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function ko(ww, Pw) {
      const Uw = {
        ...Pw.params
      };
      for (const [Dw, uw] of Object.entries(null !== (Fw = Pw.keys) && void 0 !== Fw ? Fw : {})) {
        var Fw;
        Uw[Dw] = ww(uw)
      }
      return Uw
    }
    const xo = "buildAFactory2Game:",
      Go = 2 * XU.LASER_D + 1,
      vo = XU.LASER_D;

    function Co(ww) {
      return ww(`${xo}colFocusTip`, {
        need: Eo(XU.NOVA_FOCUS)
      })
    }

    function yo(ww, Pw) {
      return ww(Pw.key, ko(ww, Pw))
    }

    function Ro(ww) {
      const Pw = ww.getStatus();
      return {
        status: Pw,
        entry: Pw ? ww.entryAtRoot(Pw.baf2ColAt) : void 0
      }
    }

    function Oo(ww, Pw) {
      return {
        left: 100 * (vo + ww) / Go + "%",
        top: 100 * (vo + Pw) / Go + "%"
      }
    }

    function co(ww) {
      let {
        status: Pw,
        entry: Uw
      } = ww;
      const Fw = KP(Pw.baf2ColLasers),
        Dw = KP(Pw.baf2ColSpots),
        uw = KP(Pw.baf2ColLive),
        jw = !0 === (null === Uw || void 0 === Uw ? void 0 : Uw.on),
        pw = XU.LASER_D,
        ow = [];
      for (let Qw = 0; Qw < 4; Qw++) {
        const [ww, , Pw] = jF[Qw];
        if (uw[Qw]) {
          const Uw = 100 * (pw - 1) / Go,
            Fw = ww + Pw > 0 ? 100 * (vo + 1) / Go : 100 * (vo - (pw - 1)) / Go,
            Dw = 100 * (vo + .35) / Go,
            uw = 30 / Go,
            Lw = 0 !== ww ? {
              left: `${Fw}%`,
              width: `${Uw}%`,
              top: `${Dw}%`,
              height: `${uw}%`
            } : {
              top: `${Fw}%`,
              height: `${Uw}%`,
              left: `${Dw}%`,
              width: `${uw}%`
            };
          ow.push((0, Lu.jsx)("i", {
            className: KD()("Baf2ColDiagramBeam", {
              Off: !jw
            }),
            style: Lw
          }, `beam${Qw}`))
        }
        const Uw = Fw[Qw] ? "Baf2ColDiagramLaser" : Dw[Qw] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        ow.push((0, Lu.jsx)("i", {
          className: Uw,
          style: Oo(ww * pw, Pw * pw)
        }, `spot${Qw}`))
      }
      for (let Qw = 0; Qw < 4; Qw++) {
        if (Fw[Qw] || !Dw[Qw]) continue;
        const [ww, , Uw] = jF[Qw];
        for (const Fw of go(null !== (Lw = Pw.baf2ColGaps) && void 0 !== Lw ? Lw : 0, Qw)) {
          var Lw;
          ow.push((0, Lu.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: Oo(ww * Fw, Uw * Fw)
          }, `gap${Qw},${Fw}`))
        }
      }
      for (const [Qw, , hw] of null !== (Kw = null === Uw || void 0 === Uw ? void 0 : Uw.blockers) && void 0 !== Kw ? Kw : []) {
        var Kw, tw, ew;
        const ww = Qw - (null !== (tw = null === Uw || void 0 === Uw ? void 0 : Uw.focus[0]) && void 0 !== tw ? tw : 0),
          Pw = hw - (null !== (ew = null === Uw || void 0 === Uw ? void 0 : Uw.focus[2]) && void 0 !== ew ? ew : 0);
        ow.push((0, Lu.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: Oo(ww, Pw)
        }, `block${ww},${Pw}`))
      }
      return (0, Lu.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [ow, (0, Lu.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function To(ww) {
      let {
        status: Pw
      } = ww;
      const {
        t: Uw
      } = (0, hD.F)(), Fw = KP(Pw.baf2ColLive).filter(Boolean).length;
      return (0, Lu.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, Lu.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Co(Uw),
          children: Uw(`${xo}colLadder`)
        }), (0, Lu.jsx)("ul", {
          children: [1, 2, 3, 4].map((ww => (0, Lu.jsx)("li", {
            className: KD()({
              On: ww === Fw
            }),
            children: Uw(`${xo}colLadderChip`, {
              lasers: String(ww),
              time: ho(ww)
            })
          }, ww)))
        })]
      })
    }

    function Jo(ww) {
      let {
        item: Pw,
        held: Uw,
        need: Fw,
        cap: Dw
      } = ww;
      const {
        t: uw
      } = (0, hD.F)(), jw = Math.min(Uw, Fw);
      return (0, Lu.jsxs)("li", {
        className: KD()("Baf2ColTile", {
          Short: Uw < Fw
        }),
        children: [(0, Lu.jsx)(Vo, {
          item: Pw
        }), (0, Lu.jsx)("b", {
          className: "Baf2ColTileValue",
          children: uw(`${xo}colOutOf`, {
            amount: String(jw),
            cap: String(Fw)
          })
        }), (0, Lu.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, Lu.jsx)("i", {
            style: {
              width: 100 * jw / Fw + "%"
            }
          })
        }), Uw > Fw && (0, Lu.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: uw(`${xo}colIntakeHeld`, {
            amount: String(Uw),
            cap: String(Dw)
          })
        })]
      })
    }

    function Vo(ww) {
      let {
        item: Pw
      } = ww;
      const {
        t: Uw
      } = (0, hD.F)();
      return (0, Lu.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, Lu.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, Lu.jsx)(ZD.e, {
            itemName: Pw,
            amount: 0
          })
        }), (0, Lu.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, OD.e)(Uw, Pw)
        })]
      })
    }

    function ro(ww) {
      switch (ww.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function Io(ww) {
      var Pw, Uw, Dw;
      let {
        store: uw,
        close: jw
      } = ww;
      const {
        t: pw
      } = (0, hD.F)(), ow = Wj(), {
        status: Lw,
        entry: Kw
      } = function(ww) {
        const [Pw, Uw] = (0, Fw.useState)((() => Ro(ww)));
        return (0, Fw.useEffect)((() => (Uw(Ro(ww)), ww.subscribe((() => {
          Uw(Ro(ww))
        })))), [ww]), Pw
      }(uw), [tw, ew] = (0, Fw.useState)(null), Qw = null === Lw || void 0 === Lw ? void 0 : Lw.baf2ColHold;
      (0, Fw.useEffect)((() => {
        ew(null)
      }), [Qw]);
      const hw = (0, Fw.useRef)({
          p: -1,
          n: 0
        }),
        Ew = null !== (Pw = null === Lw || void 0 === Lw ? void 0 : Lw.baf2ColP) && void 0 !== Pw ? Pw : -1;
      Ew < hw.current.p && hw.current.n++, hw.current.p = Ew;
      const Zw = (0, Fw.useRef)(null),
        [gw] = (0, Fw.useState)((() => {
          return (ww = uw.heldAtOpen()) === wF || ww === PF ? {
            key: `${eo}colBeltItIn`,
            item: ww
          } : null;
          var ww
        }));
      if (!Lw) return null;
      const Ww = Lw.baf2ColMember,
        nw = Lw.baf2ColP >= 0,
        sw = function(ww, Pw) {
          if (ww.baf2ColP >= 0 && ww.baf2ColDraw > 0) {
            const Pw = ww.baf2ColWant > 0 ? Math.min(1, ww.baf2ColDraw / ww.baf2ColWant) : 0;
            return {
              focus: ww.baf2ColFocusPerS * Pw,
              draw: ww.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === ww.baf2ColState && Pw && Pw.draw > 0 ? {
            ...Pw,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(Lw, Zw.current);
      Zw.current = sw.draw > 0 ? sw : null;
      const aw = "slowed" === Lw.baf2ColState || "noPower" === Lw.baf2ColState,
        Aw = qo(Lw),
        lw = null !== tw && void 0 !== tw ? tw : Lw.baf2ColHold,
        dw = function(ww) {
          var Pw, Uw;
          return "idle" === ww.baf2ColRxState ? null : null !== (Pw = null === (Uw = so(ww)) || void 0 === Uw ? void 0 : Uw.fix) && void 0 !== Pw ? Pw : null
        }(Lw),
        Hw = null === dw && null === gw ? function(ww) {
          var Pw;
          const Uw = ww.baf2ColSentTo;
          if (!Uw) return null;
          const Fw = null !== (Pw = ww.baf2ColSentHeld) && void 0 !== Pw ? Pw : null;
          return {
            key: null === Fw ? `${eo}colNovaSentToMachine` : `${eo}colNovaSentTo`,
            target: Uw,
            held: Fw
          }
        }(Lw) : null,
        qw = nw ? pw(`${xo}colFocusOf`, {
          focus: Eo(Lw.baf2ColP),
          need: Eo(XU.NOVA_FOCUS)
        }) : null;
      return (0, Lu.jsx)(uj.e, {
        close: jw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, Lu.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, Lu.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Lu.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, Lu.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Lu.jsx)(ZD.e, {
                  itemName: NU,
                  amount: 0
                })
              }), (0, Lu.jsxs)("div", {
                children: [(0, Lu.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, OD.e)(pw, NU)
                }), (0, Lu.jsx)("p", {
                  children: yo(pw, ao(Lw))
                })]
              })]
            }), (0, Lu.jsx)(jj.l, {
              onClick: jw
            })]
          }), (0, Lu.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, Lu.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, Lu.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, Lu.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: pw(Ho(Lw), {
                    time: null === Aw ? "" : pu(pw, Aw)
                  })
                }), (0, Lu.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, Lu.jsx)("i", {
                    style: {
                      width: (nw ? 100 * Lw.baf2ColP / XU.NOVA_FOCUS : 0) + "%"
                    }
                  }, hw.current.n)
                }), (0, Lu.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, Lu.jsxs)("span", {
                    title: Co(pw),
                    children: [(0, Lu.jsx)("b", {
                      children: Eo(sw.focus)
                    }), " ", pw(`${xo}colFocusPerS`)]
                  }), (0, Lu.jsxs)("span", {
                    className: KD()("Baf2ColDraw", {
                      Short: aw
                    }),
                    children: [(0, Lu.jsx)(ED.b, {
                      name: "bolt"
                    }), aw ? pw(`${xo}colDrawOf`, {
                      draw: Eo(Lw.baf2ColDraw),
                      want: Eo(Lw.baf2ColWant)
                    }) : pw(`${xo}colPowerPerS`, {
                      rate: Eo(sw.draw)
                    })]
                  }), null !== qw && (0, Lu.jsx)("span", {
                    className: "Soft",
                    children: qw
                  })]
                })]
              }), (0, Lu.jsx)("p", {
                className: KD()("Baf2ColState", ro(Lw)),
                children: yo(pw, Ao(Lw))
              }), null !== dw && (0, Lu.jsx)("p", {
                className: "Baf2ColStateFix",
                children: pw(dw)
              }), null === dw && null !== gw && (0, Lu.jsx)("p", {
                className: "Baf2ColStateFix",
                children: pw(gw.key, {
                  item: (0, OD.e)(pw, gw.item)
                })
              }), Hw && (0, Lu.jsx)("p", {
                className: "Baf2ColStateFix",
                children: pw(Hw.key, {
                  target: (0, OD.e)(pw, Hw.target),
                  amount: String(null !== (Uw = Hw.held) && void 0 !== Uw ? Uw : 0)
                })
              }), (0, Lu.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, Lu.jsx)(Jo, {
                  item: wF,
                  held: Lw.baf2ColSa,
                  need: XU.NOVA_SA,
                  cap: XU.SA_CAP
                }), (0, Lu.jsx)(Jo, {
                  item: PF,
                  held: Lw.baf2ColGd,
                  need: XU.NOVA_GD,
                  cap: XU.GD_CAP
                }), (0, Lu.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, Lu.jsx)(Vo, {
                    item: "Nova Matter"
                  }), (0, Lu.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: pw(`${xo}colNovaHeld`, {
                      amount: String(Lw.baf2ColOut),
                      cap: String(XU.OUT_CAP)
                    })
                  }), Ww && (0, Lu.jsx)(jj.n, {
                    className: "Baf2ColTake",
                    disabled: 0 === Lw.baf2ColOut,
                    onClick: () => {
                      ow.send(eP, {
                        baf2ColAt: Lw.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: pw(`${xo}colTake`)
                  })]
                })]
              }), Ww && (0, Lu.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": lw,
                className: KD()("Baf2ColHold", {
                  On: lw
                }),
                onClick: ww => {
                  ww.detail > 0 && ww.currentTarget.blur(), ew(!lw), ow.send(eP, {
                    baf2ColAt: Lw.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !lw
                  })
                },
                children: [(0, Lu.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, Lu.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, Lu.jsx)("b", {
                    children: pw(`${xo}colHold`)
                  }), (0, Lu.jsx)("span", {
                    children: pw(`${xo}colHoldNote`)
                  })]
                })]
              })]
            }), (0, Lu.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, Lu.jsx)(co, {
                status: Lw,
                entry: Kw
              }), (0, Lu.jsx)("ul", {
                className: "Baf2ColSlots",
                children: no(Lw.baf2ColLasers, Lw.baf2ColSpots, Lw.baf2ColLive, sw.beamsOn, null !== (Dw = Lw.baf2ColGaps) && void 0 !== Dw ? Dw : 0).map((ww => (0, Lu.jsxs)("li", {
                  className: ww.tone,
                  children: [(0, Lu.jsx)("b", {
                    children: yo(pw, ww.title)
                  }), null !== ww.hint && (0, Lu.jsx)("span", {
                    children: yo(pw, ww.hint)
                  })]
                }, ww.dir)))
              }), (0, Lu.jsx)(To, {
                status: Lw
              })]
            })]
          })]
        })
      })
    }
    const Xo = "buildAFactory2Game:",
      No = 36e5,
      bo = 864e5;

    function wL(ww, Pw, Uw) {
      return Math.max(0, Math.ceil((ww + Pw - Math.max(Uw, ww)) / 1e3))
    }

    function PL(ww) {
      return ww.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function UL(ww) {
      return "Homestead" === ww
    }

    function FL(ww) {
      return function(ww) {
        let Pw = 0;
        for (const Uw of ww) {
          const ww = /^Island ([1-9]\d{0,5})$/.exec(Uw);
          ww && (Pw = Math.max(Pw, Number(ww[1])))
        }
        return `Island ${Pw+1}`
      }(ww.map((ww => ww.baf2IslandName)))
    }

    function DL(ww, Pw) {
      return function(ww) {
        return `${Xo}islandsBlocked${ww[0].toUpperCase()}${ww.slice(1)}`
      }("degraded" === ww && 0 === Pw ? "stuck" : ww)
    }

    function uL(ww) {
      return ww.filter((ww => {
        var Pw;
        return !ww.baf2IslandActive && void 0 === ww.baf2IslandUnreadable && void 0 === (null === (Pw = ww.baf2IslandCoop) || void 0 === Pw ? void 0 : Pw.baf2CoopState)
      })).length
    }

    function jL(ww) {
      return "coopMoving" === ww || "coopUnreachable" === ww
    }

    function pL(ww, Pw) {
      const Uw = Pw > 0;
      return {
        change: null === ww && !Uw,
        switch: (null === ww || "degraded" === ww || jL(ww)) && !Uw,
        rename: "loading" !== ww && "degraded" !== ww && "stuck" !== ww
      }
    }

    function oL(ww, Pw) {
      return void 0 === ww || "corrupt" === ww && Pw
    }
    const LL = AD.b + 15e3;

    function KL(ww, Pw, Uw) {
      if (null !== ww && void 0 !== ww && ww.untilGone) {
        var Fw;
        return !("dismiss" === ww.untilGone && void 0 === (null === (Fw = Pw.baf2IslandCoop) || void 0 === Fw ? void 0 : Fw.baf2CoopState)) && Uw - ww.atMs < LL
      }
      return void 0 !== ww && Uw - ww.atMs < AD.b && Pw.baf2IslandName === ww.from
    }

    function tL(ww) {
      return "core" === (null === ww || void 0 === ww ? void 0 : ww.kind) ? ww.core : "islands" === (null === ww || void 0 === ww ? void 0 : ww.kind) ? ww.backToCore : void 0
    }

    function eL(ww) {
      return `\0${ww}\0`
    }

    function QL(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Fw = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const uw of Object.keys(Uw)) Fw[uw] = eL(uw);
      let Dw = Object.keys(Fw).length > 0 ? ww(Pw, Fw) : ww(Pw);
      for (const [uw, jw] of Object.entries(Uw)) Dw = Dw.split(eL(uw)).join(jw);
      return Dw
    }

    function hL(ww, Pw) {
      return ww ? Pw ? "enabled" : "disabled" : "hidden"
    }
    const EL = {
      removed: `${Xo}islandsCoopRemoved`,
      deleted: `${Xo}islandsCoopDeleted`,
      notReady: `${Xo}islandsCoopNotReady`,
      gone: `${Xo}islandsCoopGone`
    };

    function ZL(ww) {
      var Pw;
      return "member" !== (null === (Pw = ww.baf2IslandCoop) || void 0 === Pw ? void 0 : Pw.baf2CoopRole) && "newer" !== ww.baf2IslandUnreadable
    }

    function gL(ww, Pw, Uw, Fw, Dw, uw) {
      const jw = ww.baf2IslandActive,
        pw = ww.baf2IslandUnreadable,
        ow = ww.baf2IslandCoop,
        Lw = function(ww, Pw, Uw) {
          return {
            switch: ww.switch && void 0 === Pw,
            delete: ww.change && oL(Pw, Uw)
          }
        }(Pw, pw, Fw),
        Kw = jw && void 0 !== ow && void 0 === ow.baf2CoopState && "coopUnreachable" === uw,
        tw = {
          switch: hL((!jw || Kw) && void 0 === pw, Kw || Lw.switch),
          switchLabel: Kw ? "tryAgain" : "switch",
          rename: hL(!0, Pw.rename),
          delete: hL(!jw, Lw.delete),
          deleteWaits: !jw && oL(pw, Fw),
          people: hL(void 0 !== ww.baf2IslandInvitable || Dw && jw && void 0 === pw && void 0 === ow, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        ew = !jw && Lw.delete;
      if (void 0 === ow) return Uw ? {
        ...tw,
        delete: hL(!jw, !1),
        deleteWaits: !1,
        note: ew ? {
          key: `${Xo}islandsCoopKeepOwn`
        } : null
      } : tw;
      const Qw = ow.baf2CoopState,
        hw = ow.baf2CoopMembers.length > 1,
        Ew = {
          ...tw,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Qw && "member" === ow.baf2CoopRole) return {
        ...Ew,
        dismiss: hL(!0, Pw.rename),
        note: {
          key: EL[Qw],
          names: {
            owner: ow.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Qw) {
        let ww = {
          key: `${Xo}islandsCoopOwnLost`
        };
        return ew && hw ? ww = {
          key: `${Xo}islandsCoopDeleteMembers`
        } : ew && Uw && (ww = {
          key: `${Xo}islandsCoopKeepOwn`
        }), {
          ...Ew,
          delete: hL(!jw, Lw.delete && !hw && !Uw),
          deleteWaits: tw.deleteWaits && !hw && !Uw,
          note: ww
        }
      }
      if ("member" === ow.baf2CoopRole) return {
        ...tw,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: hL(!0, jw ? Pw.switch : Pw.rename)
      };
      const Zw = ow.baf2CoopManageHere;
      let gw = null;
      var Ww;
      Zw || jw ? ew && hw ? gw = {
        key: `${Xo}islandsCoopDeleteMembers`
      } : ew && Uw && (gw = {
        key: `${Xo}islandsCoopKeepOwn`
      }) : gw = {
        key: null !== (Ww = ow.baf2CoopLeft) && void 0 !== Ww && Ww.length ? `${Xo}islandsCoopManageThereClaim` : `${Xo}islandsCoopManageThere`
      };
      return {
        ...tw,
        rename: hL(!0, Pw.rename && Zw),
        delete: hL(!jw, Lw.delete && !hw && !Uw),
        deleteWaits: tw.deleteWaits && !hw && !Uw,
        people: "enabled",
        peopleLabel: "players",
        unshare: hL(Zw && jw && !hw, Pw.change),
        remove: Zw,
        note: gw
      }
    }

    function WL(ww) {
      var Pw;
      const Uw = ww.baf2IslandCoop;
      if ("owner" !== (null === Uw || void 0 === Uw ? void 0 : Uw.baf2CoopRole) || void 0 !== Uw.baf2CoopState || null === (Pw = Uw.baf2CoopLeft) || void 0 === Pw || !Pw.length) return null;
      const Fw = ww.baf2IslandActive && Uw.baf2CoopManageHere;
      return {
        left: Uw.baf2CoopLeft,
        claim: Fw,
        goThere: !Fw && Uw.baf2CoopManageHere
      }
    }

    function nL(ww) {
      return ww.baf2CoopMembers.length >= ww.baf2CoopMax
    }

    function sL(ww, Pw, Uw) {
      return void 0 !== ww && Pw < ww.answer && Uw - ww.atMs < AD.b
    }
    const aL = "buildAFactory2Game:";

    function AL(ww, Pw) {
      return {
        onKeyDown: Uw => {
          Uw.stopPropagation(), Uw.nativeEvent.isComposing || 229 === Uw.nativeEvent.keyCode || ("Enter" === Uw.key ? (Uw.preventDefault(), ww()) : "Escape" === Uw.key && (Uw.preventDefault(), Pw()))
        }
      }
    }

    function lL(ww) {
      return {
        onKeyDown: Pw => {
          "Escape" !== Pw.key || Pw.nativeEvent.isComposing || (Pw.preventDefault(), Pw.stopPropagation(), ww())
        }
      }
    }

    function dL(ww) {
      ww.currentTarget.select()
    }

    function HL(ww, Pw) {
      (0, Fw.useEffect)((() => {
        var Uw;
        ww && (null === (Uw = Pw.current) || void 0 === Uw || Uw.scrollIntoView({
          block: "nearest"
        }))
      }), [ww, Pw])
    }

    function qL(ww) {
      const [Pw, Uw] = (0, Fw.useState)(null);
      return (0, Fw.useEffect)((() => {
        const Pw = document.querySelector(".UiRequests"),
          Fw = ww.current;
        if (!Pw || !Fw || "undefined" === typeof ResizeObserver) return;
        const Dw = () => {
          const ww = Pw.getBoundingClientRect(),
            Dw = Fw.getBoundingClientRect(),
            uw = Fw.parentElement,
            jw = uw && parseFloat(getComputedStyle(uw).paddingTop) || 0,
            pw = function(ww, Pw, Uw, Fw) {
              if (!ww || ww.height <= 0 || ww.right <= Pw.left || ww.left >= Pw.right) return null;
              const Dw = Math.max(Fw, ww.bottom + 8);
              return {
                marginTop: Math.round(Dw - Fw),
                maxHeight: Math.max(0, Math.floor(Uw - Dw - Fw))
              }
            }(ww, Dw, window.innerHeight, jw);
          Uw((ww => (null === ww || void 0 === ww ? void 0 : ww.marginTop) === (null === pw || void 0 === pw ? void 0 : pw.marginTop) && (null === ww || void 0 === ww ? void 0 : ww.maxHeight) === (null === pw || void 0 === pw ? void 0 : pw.maxHeight) ? ww : pw))
        };
        Dw();
        const uw = new ResizeObserver(Dw);
        return uw.observe(Pw), window.addEventListener("resize", Dw), () => {
          uw.disconnect(), window.removeEventListener("resize", Dw)
        }
      }), [ww]), Pw
    }

    function ML() {
      (0, Fw.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function mL(ww) {
      (0, Fw.useEffect)((() => {
        var Pw;
        null === (Pw = ww.current) || void 0 === Pw || Pw.focus()
      }), [ww])
    }

    function fL(ww) {
      const [Pw, Uw] = (0, Fw.useState)(Date.now);
      return (0, Fw.useEffect)((() => {
        const Pw = window.setInterval((() => {
          Uw(Date.now())
        }), ww);
        return () => {
          window.clearInterval(Pw)
        }
      }), [ww]), Pw
    }

    function BL(ww) {
      let {
        tier: Pw,
        t: Uw
      } = ww;
      const {
        kind: Fw,
        short: Dw
      } = Zw(Pw), uw = Qw(Pw, hw), jw = Uw(`${aL}${uw.key}`, {
        ...uw.params,
        name: Uw(`${aL}${gw(Pw).nameKey}`)
      });
      return (0, Lu.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, Lu.jsx)("span", {
          className: KD()("Baf2IslandTierPip", {
            Stage: "tier" !== Fw
          }),
          "aria-hidden": "true",
          children: Dw
        }), jw]
      })
    }

    function zL(ww) {
      let {
        note: Pw,
        className: Uw,
        t: Fw
      } = ww;
      return (0, Lu.jsx)("p", {
        className: KD()("Baf2IslandNote", Uw),
        children: QL(Fw, Pw.key, Pw.names, Pw.params)
      })
    }
    const YL = "buildAFactory2Game:";

    function SL(ww) {
      let {
        message: Pw,
        arrivedAtMs: Uw,
        close: Dw,
        leave: uw
      } = ww;
      const jw = Wj(),
        {
          t: pw
        } = (0, hD.F)(),
        ow = fL(1e3),
        Lw = (0, Fw.useRef)(null);
      ML(), (0, Fw.useEffect)((() => {
        var ww;
        null === (ww = Lw.current) || void 0 === ww || ww.focus()
      }), []);
      const Kw = wL(Uw, Pw.baf2TransferInMs, ow),
        tw = Uw + Pw.baf2TransferInMs - 1e3,
        [ew, Qw] = (0, Fw.useState)(null);
      (0, Fw.useEffect)((() => {
        const ww = window.setTimeout((() => {
          Qw(tw)
        }), Math.max(0, tw - Date.now()));
        return () => {
          window.clearTimeout(ww)
        }
      }), [tw]);
      const hw = ew === tw || ow >= tw,
        Ew = Pw.baf2TransferIsland,
        Zw = Pw.baf2TransferOwner;
      return (0, Lu.jsx)(uj.e, {
        close: Dw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Lu.jsxs)("section", {
          ref: Lw,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, Lu.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Lu.jsxs)("div", {
              children: [(0, Lu.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Zw ? QL(pw, `${YL}islandsTransferOwn`, {
                  island: Ew
                }) : QL(pw, `${YL}islandsTransfer`, {
                  island: Ew,
                  owner: Zw
                })
              }), (0, Lu.jsx)("p", {
                children: hw ? pw(`${YL}islandsTransferNow`) : pw(`${YL}islandsTransferIn`, {
                  time: pu(pw, Kw)
                })
              })]
            }), (0, Lu.jsx)(jj.l, {
              ariaLabel: pw(`${YL}islandsClose`),
              onClick: Dw
            })]
          }), !hw && (0, Lu.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, Lu.jsx)("p", {
              className: "Baf2TransferNote",
              children: pw(`${YL}islandsTransferNote`)
            }), (0, Lu.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, Lu.jsx)(jj.g, {
                onClick: () => {
                  jw.send(FP, {
                    baf2CoopAction: "stay"
                  }), uw()
                },
                children: pw(`${YL}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var iL = Uw(1938),
      kL = Uw(1471),
      xL = Uw.n(kL);
    const GL = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const vL = "buildAFactory2Game:",
      CL = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function yL(ww, Pw, Uw) {
      return void 0 === Pw ? Uw : "string" === typeof Pw ? Pw : Array.isArray(Pw) ? Pw.map((Pw => "string" === typeof Pw ? Pw : "translationKey" in Pw ? ww(Pw.translationKey) : "")).join("") : ww(Pw.translationKey)
    }

    function RL(ww) {
      const Pw = {};
      for (const [Uw, Fw] of Object.entries(null !== ww && void 0 !== ww ? ww : {})) Pw[Uw] = Fw < 0 ? ju(Fw) : Fw.toLocaleString("en-US");
      return Pw
    }

    function OL(ww, Pw) {
      const Uw = Pw ? "touch" : "mouse";
      return {
        use: ww(`${vL}lookUse_${Uw}`),
        Use: ww(`${vL}lookUseStart_${Uw}`)
      }
    }
    const cL = (0, Fw.memo)((function(ww) {
      let {
        item: Pw
      } = ww;
      return (0, Lu.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, Lu.jsx)(ZD.e, {
          itemName: Pw,
          amount: 0
        })
      })
    }));

    function TL(ww) {
      let {
        label: Pw,
        percent: Uw,
        progress: Fw
      } = ww;
      return (0, Lu.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, Lu.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${Pw}: ${Fw}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Uw,
          children: (0, Lu.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${Uw}%`
            }
          })
        }), (0, Lu.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: Fw
        })]
      })
    }

    function JL(ww) {
      let {
        chips: Pw
      } = ww;
      return (0, Lu.jsx)("span", {
        className: "Baf2QuestChips",
        children: Pw.map((ww => {
          let [Pw, Uw, Fw] = ww;
          const Dw = Uw >= Fw;
          return (0, Lu.jsxs)("span", {
            className: KD()("Baf2QuestChip", {
              Met: Dw
            }),
            children: [(0, Lu.jsx)(cL, {
              item: Pw
            }), (0, Lu.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: Dw ? `\u2713${Fw}` : `${Uw}/${Fw}`
            })]
          }, Pw)
        }))
      })
    }

    function VL(ww, Pw) {
      const {
        key: Uw,
        params: Fw
      } = Qw(Pw, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return ww(`${vL}${Uw}`, {
        ...Fw,
        name: ww(`${vL}${gw(Pw).nameKey}`)
      })
    }

    function rL(ww) {
      let {
        core: Pw,
        t: Uw
      } = ww;
      const [Fw, Dw] = Pw, uw = Dw > 0 ? Math.floor(100 * Fw / Dw) : 100;
      return (0, Lu.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": Uw(`${vL}questCoreLabel`, {
          have: String(Fw),
          need: String(Dw)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": uw,
        children: [(0, Lu.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: Uw(`${vL}questCore`, {
            percent: String(uw)
          })
        }), (0, Lu.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, Lu.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${uw}%`
            }
          })
        })]
      })
    }

    function IL(ww) {
      let {
        rows: Pw,
        t: Uw
      } = ww;
      const Fw = Pw.filter((ww => ww.done)).length;
      return (0, Lu.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": Uw(`${vL}questStepsProgress`, {
          done: String(Fw),
          total: String(Pw.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": Pw.length,
        "aria-valuenow": Fw,
        children: Pw.map((ww => (0, Lu.jsx)("span", {
          className: KD()("Baf2QuestSegment", {
            Done: ww.done,
            Current: ww.current
          })
        }, ww.id)))
      })
    }
    const XL = (0, Fw.memo)(bL, NL);

    function NL(ww, Pw) {
      const Uw = Uw => ww.view.itemNames[Uw] === Pw.view.itemNames[Uw];
      return ww.t === Pw.t && ww.extra === Pw.extra && (null === ww.row.item || Uw(ww.row.item)) && ww.row.madeFor.every(Uw) && ww.row.also.every(Uw) && xL()(ww.row, Pw.row)
    }

    function bL(ww) {
      let {
        row: Pw,
        view: Uw,
        t: Fw,
        extra: Dw
      } = ww;
      const {
        isTouchScreen: uw
      } = (0, uD.p)(["isTouchScreen"]), jw = Pw.item ? function(ww, Pw, Uw) {
        return 1 !== Uw && GL.has(ww) ? QD(Pw) : null
      }(Pw.key, Pw.item, Pw.total) : null, pw = jw ? Fw(jw) : Pw.item ? yL(Fw, Uw.itemNames[Pw.item], Pw.item) : "", ow = Pw.also.map((ww => yL(Fw, Uw.itemNames[ww], ww))), Lw = ow.join(", "), Kw = function(ww, Pw) {
        var Uw;
        return Pw.length < 2 ? null !== (Uw = Pw[0]) && void 0 !== Uw ? Uw : "" : ww(`${vL}listAnd`, {
          rest: Pw.slice(0, -1).join(ww(`${vL}listComma`)),
          last: Pw[Pw.length - 1]
        })
      }(Fw, [pw, ...ow]), tw = Fw(`${vL}${Pw.key}`, {
        ...OL(Fw, uw),
        ...RL(Pw.params),
        item: pw,
        also: Lw,
        itemList: Kw,
        total: String(Pw.total)
      }), [ew, ...Qw] = tw.split("\n"), hw = Pw.total > 1 && !Pw.done && !Pw.away;
      return (0, Lu.jsxs)("li", {
        className: KD()("Baf2QuestStep", {
          Done: Pw.done,
          Current: Pw.current,
          JustFinished: Pw.justFinished,
          Away: Pw.away
        }),
        children: [!Pw.done && null !== Pw.item && (0, Lu.jsx)(cL, {
          item: Pw.item
        }), (Pw.done || null === Pw.item) && (0, Lu.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: Pw.done ? "\u2713" : "\u25cb"
        }), (0, Lu.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Lu.jsx)("strong", {
            children: ew
          }), Qw.length > 0 && (0, Lu.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Qw.join(" ")
          }), !Pw.done && Pw.madeFor.length > 0 && (0, Lu.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Fw("buildAFactory2Game:questRowFor", {
              items: Pw.madeFor.map((ww => yL(Fw, Uw.itemNames[ww], ww))).join(" \u2192 ")
            })
          }), hw && (0, Lu.jsx)(TL, {
            label: ew,
            percent: Math.round(100 * Pw.amount / Pw.total),
            progress: `${Pw.amount.toLocaleString("en-US")}/${Pw.total.toLocaleString("en-US")}`
          }), !Pw.done && !Pw.away && Pw.chips && Pw.chips.length > 0 && (0, Lu.jsx)(JL, {
            chips: Pw.chips
          }), Dw]
        })]
      })
    }
    const wK = "buildAFactory2Game:",
      PK = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      UK = {
        on: `${wK}tutorialButtonOn`,
        hud: `${wK}tutorialButtonHud`,
        off: `${wK}tutorialButtonOff`
      },
      FK = {
        on: `${wK}tutorialPickedOn`,
        hud: `${wK}tutorialPickedHud`,
        off: `${wK}tutorialPickedOff`
      };
    class DK {
      constructor(ww, Pw, Uw) {
        this.requests = ww, this.quests = Pw, this.toasts = Uw
      }
      next() {
        const ww = function(ww) {
            return mw[(mw.indexOf(ww) + 1) % mw.length]
          }(this.quests.get().tutorial),
          Pw = this.quests.setTutorial(ww);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: ww,
          baf2TutorialSeq: Pw
        }), this.toasts.show({
          baf2ToastText: [(0, Rw.qd)({
            translationKey: FK[ww]
          }, Rw.z.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function uK(ww, Pw) {
      let [Uw, Fw] = Pw;
      return ww(`${vL}${Uw}`, RL(Fw))
    }

    function jK(ww) {
      let [Pw, Uw] = ww;
      return Pw + JSON.stringify(Uw)
    }

    function pK(ww) {
      let {
        goal: Pw,
        t: Uw
      } = ww;
      return Pw ? (0, Lu.jsx)("span", {
        className: "Baf2BookGoal",
        children: Uw(`${vL}${Pw}`)
      }) : null
    }

    function oK(ww) {
      let {
        view: Pw,
        t: Uw
      } = ww;
      if (!Pw.name) return null;
      const Fw = BD(Pw.rows);
      return (0, Lu.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, Lu.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: Uw(`${vL}currentQuest`)
        }), (0, Lu.jsx)("strong", {
          className: "Baf2BookTitle",
          children: uK(Uw, Pw.name)
        }), (0, Lu.jsx)(pK, {
          goal: Pw.goal,
          t: Uw
        }), Fw.length > 1 && (0, Lu.jsx)(IL, {
          rows: Fw,
          t: Uw
        }), (0, Lu.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: Pw.rows.map((ww => (0, Lu.jsx)(XL, {
            row: ww,
            view: Pw,
            t: Uw
          }, ww.id)))
        }), Pw.reward && (0, Lu.jsxs)("span", {
          className: "Baf2BookReward",
          children: [Uw(`${vL}questReward`), (0, Lu.jsx)(cL, {
            item: Pw.reward
          }), yL(Uw, Pw.itemNames[Pw.reward], Pw.reward)]
        })]
      })
    }

    function LK(ww) {
      let {
        quest: Pw,
        upcoming: Uw,
        t: Fw
      } = ww;
      return (0, Lu.jsxs)("li", {
        className: KD()("Baf2BookQuest", {
          Done: Pw[3],
          Upcoming: Uw
        }),
        children: [(0, Lu.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: Pw[3] ? "\u2713" : "\u25cb"
        }), (0, Lu.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, Lu.jsx)("strong", {
            className: "Baf2BookTitle",
            children: uK(Fw, Pw)
          }), (0, Lu.jsx)(pK, {
            goal: Pw[2],
            t: Fw
          })]
        })]
      })
    }

    function KK(ww) {
      let {
        done: Pw,
        total: Uw,
        t: Fw
      } = ww;
      const Dw = Uw > 0 ? Math.round(100 * Pw / Uw) : 0,
        uw = Fw(`${vL}questBookChapterProgress`, {
          done: String(Pw),
          total: String(Uw)
        });
      return (0, Lu.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, Lu.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": uw,
          "aria-valuemin": 0,
          "aria-valuemax": Uw,
          "aria-valuenow": Pw,
          children: (0, Lu.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${Dw}%`
            }
          })
        }), (0, Lu.jsx)("span", {
          className: "Baf2BookProgressText",
          children: uw
        })]
      })
    }

    function tK(ww) {
      let {
        view: Pw,
        tier: Uw,
        quests: Fw,
        t: Dw
      } = ww;
      const uw = Uw === Pw.tier,
        jw = (null !== Fw && void 0 !== Fw ? Fw : []).filter((ww => !ww[4])),
        pw = (null !== Fw && void 0 !== Fw ? Fw : []).filter((ww => ww[4])),
        ow = jw.filter((ww => ww[3])).length,
        Lw = uw && Pw.name ? jK(Pw.name) : null,
        Kw = jw.findIndex((ww => !ww[3] && jK(ww) === Lw));
      return (0, Lu.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, Lu.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, Lu.jsx)("h3", {
            children: VL(Dw, Uw)
          }), jw.length > 0 && (0, Lu.jsx)(KK, {
            done: ow,
            total: jw.length,
            t: Dw
          }), uw && Pw.core && (0, Lu.jsx)(rL, {
            core: Pw.core,
            t: Dw
          })]
        }), (0, Lu.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === Fw && uw && (0, Lu.jsx)(oK, {
            view: Pw,
            t: Dw
          }), jw.map(((ww, Uw) => Uw === Kw ? (0, Lu.jsx)(oK, {
            view: Pw,
            t: Dw
          }, jK(ww)) : (0, Lu.jsx)(LK, {
            quest: ww,
            upcoming: !ww[3],
            t: Dw
          }, jK(ww))))]
        }), uw && Pw.side && (0, Lu.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, Lu.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: Dw(`${vL}questSide`)
          }), (0, Lu.jsx)("strong", {
            className: "Baf2BookTitle",
            children: uK(Dw, Pw.side.name)
          }), (0, Lu.jsx)(pK, {
            goal: Pw.side.goal,
            t: Dw
          }), (0, Lu.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, Lu.jsx)(XL, {
              row: Pw.side.row,
              view: Pw,
              t: Dw
            })
          })]
        }), pw.length > 0 && (0, Lu.jsxs)(Lu.Fragment, {
          children: [(0, Lu.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: Dw(`${vL}questBookSidesDone`)
          }), (0, Lu.jsx)("ol", {
            className: "Baf2BookQuests",
            children: pw.map((ww => (0, Lu.jsx)(LK, {
              quest: ww,
              upcoming: !1,
              t: Dw
            }, jK(ww))))
          })]
        })]
      })
    }

    function eK(ww) {
      var Pw, Uw, uw;
      let {
        store: jw,
        tutorial: pw,
        close: ow
      } = ww;
      const {
        t: Lw
      } = (0, hD.F)(), tw = (0, iL.m)(lD, jw.get()), ew = null !== (Pw = tw.tier) && void 0 !== Pw ? Pw : 1, [Qw, hw] = (0, Fw.useState)(null), gw = (null === Qw || void 0 === Qw ? void 0 : Qw.at) === ew ? Qw.tier : ew, Ww = (0, Fw.useRef)(null), nw = null !== tw.chapters;
      (0, Fw.useEffect)((() => {
        var ww;
        Ww.current && (Ww.current.scrollTop = 0);
        const Pw = null === (ww = Ww.current) || void 0 === ww ? void 0 : ww.querySelector(".Baf2BookQuest.Current");
        if (Ww.current && Pw) {
          const ww = Pw.getBoundingClientRect().bottom - Ww.current.getBoundingClientRect().bottom;
          ww > 0 && (Ww.current.scrollTop += Math.min(ww, Pw.getBoundingClientRect().top - Ww.current.getBoundingClientRect().top))
        }
      }), [gw, nw]);
      const sw = null === (Uw = tw.chapters) || void 0 === Uw ? void 0 : Uw.find((ww => {
        let [Pw] = ww;
        return Pw === gw
      }));
      return (0, Lu.jsx)(uj.e, {
        close: ow,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Lu.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: CL,
          children: [(0, Lu.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Lu.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: Lw(`${vL}questBookTitle`)
            }), (0, Lu.jsx)(jj.n, {
              className: "Baf2BookTutorialButton",
              disabled: !tw.tutorialKnown,
              ariaLabel: Lw(UK[tw.tutorial]),
              title: Lw(UK[tw.tutorial]),
              onClick: () => {
                pw.next()
              },
              children: (0, Lu.jsx)(ED.b, {
                name: PK[tw.tutorial]
              })
            }), (0, Lu.jsx)(jj.l, {
              onClick: ow
            })]
          }), (0, Lu.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": Lw(`${vL}questBookChapters`),
            "data-pad-initial-area": !0,
            children: Dw.slice(0, Kw()).map(((ww, Pw) => {
              const Uw = Pw + 1,
                {
                  kind: Fw,
                  short: Dw
                } = Zw(Uw),
                uw = Ew(Uw, ew),
                jw = uw ? Lw(`${vL}coreAtomicHidden`) : VL(Lw, Uw);
              return (0, Lu.jsx)("li", {
                children: (0, Lu.jsx)("button", {
                  type: "button",
                  className: KD()({
                    Stage: "tier" !== Fw,
                    Atomic: "atomic" === Fw,
                    Current: Uw === ew,
                    Selected: Uw === gw
                  }),
                  disabled: Uw > ew,
                  "aria-pressed": Uw === gw,
                  "aria-label": jw,
                  title: uw ? void 0 : jw,
                  onClick: () => {
                    hw({
                      tier: Uw,
                      at: ew
                    })
                  },
                  children: uw ? "?" : Dw
                })
              }, ww.nameKey)
            }))
          }), (0, Lu.jsxs)("div", {
            ref: Ww,
            className: "Baf2BookBody",
            children: [mD(tw) && gw === ew && (0, Lu.jsx)("p", {
              className: "Baf2BookEmpty",
              children: Lw(`${vL}questBookAllDone`)
            }), (0, Lu.jsx)(tK, {
              view: tw,
              tier: gw,
              quests: null !== (uw = null === sw || void 0 === sw ? void 0 : sw[1]) && void 0 !== uw ? uw : null,
              t: Lw
            })]
          })]
        })
      })
    }
    const QK = "buildAFactory2Game:";

    function hK(ww) {
      let {
        tiers: Pw,
        from: Uw,
        tier: Fw,
        shown: Dw,
        LQ: uw
      } = ww;
      const {
        t: jw
      } = (0, hD.F)(), pw = Pw.map(((ww, Pw) => {
        const pw = Uw + Pw,
          {
            kind: ow,
            short: Lw
          } = Zw(pw),
          Kw = Ew(pw, Fw);
        return (0, Lu.jsx)("li", {
          children: (0, Lu.jsx)("button", {
            type: "button",
            className: KD()({
              Stage: "tier" !== ow,
              Silhouette: Kw,
              Reached: pw <= Fw,
              Current: pw === Fw,
              Next: pw === Fw + 1,
              Selected: pw === Dw
            }),
            disabled: Kw,
            "aria-pressed": pw === Dw,
            "aria-label": Kw ? jw(`${QK}coreAtomicHidden`) : void 0,
            title: Kw ? void 0 : jw(`${QK}${ww.nameKey}`),
            onClick: () => {
              uw(pw)
            },
            children: Kw ? "?" : Lw
          })
        }, ww.nameKey)
      }));
      return (0, Lu.jsx)(Lu.Fragment, {
        children: pw
      })
    }

    function EK(ww) {
      let {
        id: Pw,
        label: Uw,
        tiers: Fw,
        from: Dw,
        ...uw
      } = ww;
      return (0, Lu.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, Lu.jsx)("span", {
          id: Pw,
          className: "Baf2CoreLadderLabel",
          children: Uw
        }), (0, Lu.jsx)("ol", {
          "aria-labelledby": Pw,
          children: (0, Lu.jsx)(hK, {
            ...uw,
            tiers: Fw,
            from: Dw
          })
        })]
      })
    }

    function ZK(ww) {
      const {
        t: Pw
      } = (0, hD.F)(), Uw = Dw.findIndex((ww => void 0 !== ww.stage)), Fw = Dw.findIndex((ww => void 0 !== ww.reactorTier)), uw = Uw < 0 ? Dw : Dw.slice(0, Uw), jw = Uw < 0 ? [] : Dw.slice(Uw, Fw < 0 ? void 0 : Fw), ow = Fw < 0 || !pw() ? [] : Dw.slice(Fw);
      return (0, Lu.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, Lu.jsx)(EK, {
          ...ww,
          id: "baf2CoreTiersLabel",
          label: Pw(`${QK}coreTiersLabel`),
          tiers: uw,
          from: 1
        }), jw.length > 0 && (0, Lu.jsx)(EK, {
          ...ww,
          id: "baf2CoreStagesLabel",
          label: Pw(`${QK}coreStagesLabel`),
          tiers: jw,
          from: Uw + 1
        }), ow.length > 0 && (0, Lu.jsx)(EK, {
          ...ww,
          id: "baf2CoreAtomicLabel",
          label: Pw(`${QK}coreAtomicLabel`),
          tiers: ow,
          from: Fw + 1
        })]
      })
    }
    const gK = "buildAFactory2Game:";

    function WK(ww) {
      let {
        item: Pw,
        itemNames: Uw,
        children: Fw
      } = ww;
      return (0, Lu.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Lu.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Lu.jsx)(ZD.e, {
            itemName: Pw,
            amount: 0
          })
        }), (0, Lu.jsx)(gD.d, {
          text: Uw[Pw]
        }), Fw]
      })
    }

    function nK(ww) {
      const Pw = new Map;
      for (const {
          block: Fw
        }
        of ww.newDeposits) {
        var Uw;
        Pw.set(Fw, (null !== (Uw = Pw.get(Fw)) && void 0 !== Uw ? Uw : 0) + 1)
      }
      return [...Pw]
    }

    function sK(ww) {
      let {
        value: Pw,
        label: Uw,
        more: Fw
      } = ww;
      return (0, Lu.jsxs)("li", {
        children: [(0, Lu.jsx)("strong", {
          children: Pw
        }), (0, Lu.jsx)("span", {
          children: Uw
        }), Fw > 0 && (0, Lu.jsxs)("em", {
          children: ["+", Fw]
        })]
      })
    }

    function aK(ww) {
      let {
        items: Pw,
        itemNames: Uw
      } = ww;
      const {
        t: Dw
      } = (0, hD.F)(), [uw, jw] = (0, Fw.useState)(null), pw = null !== uw && Pw.includes(uw) ? uw : null;
      return (0, Lu.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, Lu.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: Dw(`${gK}coreRewardUnlocks`)
        }), (0, Lu.jsx)("ul", {
          children: Pw.map((ww => (0, Lu.jsx)("li", {
            children: (0, Lu.jsx)("button", {
              type: "button",
              className: KD()("Baf2PanelIcon", {
                Picked: ww === pw
              }),
              title: (0, OD.e)(Dw, ww),
              "aria-label": (0, OD.e)(Dw, ww),
              "aria-pressed": ww === pw,
              onClick: () => {
                jw(ww === pw ? null : ww)
              },
              children: (0, Lu.jsx)(ZD.e, {
                itemName: ww,
                amount: 0
              })
            })
          }, ww)))
        }), (0, Lu.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== pw && (0, Lu.jsxs)(Lu.Fragment, {
            children: [(0, Lu.jsx)(gD.d, {
              text: Uw[pw]
            }), " \xb7 ", (0, Lu.jsx)(gD.d, {
              text: Uw[qw(pw)]
            })]
          }), null === pw && Dw(`${gK}coreRecipeTap`)]
        })]
      })
    }

    function AK(ww) {
      var Pw, Uw;
      let {
        def: Fw,
        tier: Dw,
        itemNames: uw
      } = ww;
      const {
        t: jw
      } = (0, hD.F)(), pw = Dw > 1 ? gw(Dw - 1) : void 0, ow = Math.round(2 * Fw.islandRadius), Lw = pw ? Math.round(2 * pw.islandRadius) : ow, Kw = Dw >= 3 ? eF(Dw) : null;
      return (0, Lu.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, Lu.jsxs)("ul", {
          className: KD()("Baf2CoreStats", {
            Four: null !== Kw
          }),
          children: [(0, Lu.jsx)(sK, {
            value: `${ow}\xd7${ow}`,
            label: jw(`${gK}coreStatIsland`),
            more: ow - Lw
          }), (0, Lu.jsx)(sK, {
            value: String(Fw.machineAllowance),
            label: jw(`${gK}coreStatMachines`),
            more: Fw.machineAllowance - (null !== (Pw = null === pw || void 0 === pw ? void 0 : pw.machineAllowance) && void 0 !== Pw ? Pw : Fw.machineAllowance)
          }), (0, Lu.jsx)(sK, {
            value: String(Fw.beltAllowance),
            label: jw(`${gK}coreStatBelts`),
            more: Fw.beltAllowance - (null !== (Uw = null === pw || void 0 === pw ? void 0 : pw.beltAllowance) && void 0 !== Uw ? Uw : Fw.beltAllowance)
          }), null !== Kw && (0, Lu.jsx)(sK, {
            value: String(Kw),
            label: jw(`${gK}coreStatStorage`),
            more: Kw - (pw ? eF(Dw - 1) : Kw)
          })]
        }), Fw.reward && (0, Lu.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Lu.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: jw(`${gK}coreRewardItem`)
          }), (0, Lu.jsx)(WK, {
            item: Fw.reward,
            itemNames: uw
          })]
        }), Fw.newDeposits.length > 0 && (0, Lu.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Lu.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: jw(Fw.newDeposits.length > 1 ? `${gK}coreRewardDeposits` : `${gK}coreRewardDeposit`)
          }), nK(Fw).map((ww => {
            let [Pw, Uw] = ww;
            return (0, Lu.jsx)(WK, {
              item: Pw,
              itemNames: uw,
              children: Uw > 1 && ` \xd7${Uw}`
            }, Pw)
          }))]
        }), Fw.unlocks.length > 0 && (0, Lu.jsx)(aK, {
          items: Fw.unlocks,
          itemNames: uw
        }), (0, Lu.jsx)(lK, {
          tier: Dw
        })]
      })
    }

    function lK(ww) {
      let {
        tier: Pw
      } = ww;
      const {
        t: Uw
      } = (0, hD.F)(), Fw = PD[Pw];
      if (!Fw) return null;
      const Dw = wD(Pw, 0, 0).barrierMax !== wD(Pw - 1, 0, 0).barrierMax;
      return (0, Lu.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Lu.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Lu.jsx)(ZD.e, {
            itemName: Dw ? VF.Chestplate : JF,
            amount: 0
          })
        }), Uw(`${gK}gearPerkLine`, {
          perk: Uw(`${gK}${Fw}`)
        })]
      })
    }

    function dK(ww, Pw) {
      return null === ww ? Pw : ww.value
    }

    function HK(ww, Pw, Uw, Fw) {
      return null === ww || Uw - ww.atMs >= Fw ? null : Object.is(ww.value, Pw) ? ww.armed ? null : ww : ww.armed ? ww : {
        ...ww,
        armed: !0
      }
    }

    function qK(ww, Pw) {
      const Uw = Pw.filter((Pw => {
        var Uw;
        return !1 !== (null === (Uw = ww.get(Pw)) || void 0 === Uw ? void 0 : Uw.value)
      }));
      for (const [Fw, Dw] of ww) Dw.value && !Pw.includes(Fw) && Uw.push(Fw);
      return Uw
    }

    function MK(ww, Pw) {
      const [Uw, Dw] = (0, Fw.useState)((() => new Map)), uw = () => {
        Dw((Pw => function(ww, Pw, Uw, Fw) {
          var Dw;
          let uw = null;
          for (const [jw, pw] of ww) {
            const Dw = HK(pw, Pw(jw), Uw, Fw);
            Dw !== pw && (uw ??= new Map(ww), null === Dw ? uw.delete(jw) : uw.set(jw, Dw))
          }
          return null !== (Dw = uw) && void 0 !== Dw ? Dw : ww
        }(Pw, ww, Date.now(), AD.b)))
      };
      (0, Fw.useEffect)((() => {
        uw()
      }), [Pw]), (0, Fw.useEffect)((() => {
        if (0 === Uw.size) return;
        const ww = Math.min(...[...Uw.values()].map((ww => ww.atMs))),
          Pw = setTimeout(uw, Math.max(0, ww + AD.b - Date.now()) + 1);
        return () => {
          clearTimeout(Pw)
        }
      }), [Uw, Pw]);
      return [Uw, (Pw, Uw) => {
        Dw((Fw => {
          const Dw = new Map(Fw);
          return Dw.set(Pw, function(ww, Pw, Uw) {
            return {
              value: ww,
              atMs: Uw,
              armed: !Object.is(ww, Pw)
            }
          }(Uw, ww(Pw), Date.now())), Dw
        }))
      }]
    }
    const mK = "buildAFactory2Game:";

    function fK(ww) {
      let {
        message: Pw,
        itemNames: Uw
      } = ww;
      const Dw = Wj(),
        {
          t: uw
        } = (0, hD.F)(),
        [jw, pw] = (0, Fw.useState)(!1),
        [ow, Lw] = function(ww) {
          const [Pw, Uw] = MK((Pw => ww.includes(Pw)), ww);
          return [qK(Pw, ww), Uw]
        }(Pw.baf2CoreBankPaused),
        Kw = new Set(ow),
        tw = [...Pw.baf2CoreBanked];
      for (const Fw of Kw) tw.some((ww => {
        let [Pw] = ww;
        return Pw === Fw
      })) || tw.push([Fw, 0]);
      return 0 === tw.length ? null : (0, Lu.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, Lu.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": jw,
          onClick: () => {
            pw(!jw)
          },
          children: [(0, Lu.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: uw(`${mK}coreBankedLater`)
          }), (0, Lu.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: tw.map((ww => {
              let [Pw, Uw] = ww;
              const Fw = Kw.has(Pw);
              return (0, Lu.jsxs)("span", {
                className: KD()({
                  Paused: Fw
                }),
                title: Fw ? uw(`${mK}coreBankPausedTag`) : void 0,
                children: [(0, Lu.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, Lu.jsx)(ZD.e, {
                    itemName: Pw,
                    amount: 0
                  })
                }), Uw, Fw && (0, Lu.jsx)(ED.b, {
                  name: "pause"
                })]
              }, Pw)
            }))
          }), (0, Lu.jsx)(ED.b, {
            name: jw ? "angle-up" : "angle-down"
          })]
        }), jw && (0, Lu.jsxs)(Lu.Fragment, {
          children: [(0, Lu.jsx)("ul", {
            children: tw.map((ww => {
              let [Pw, Fw] = ww;
              const jw = Kw.has(Pw);
              return (0, Lu.jsxs)("li", {
                children: [(0, Lu.jsxs)(WK, {
                  item: Pw,
                  itemNames: Uw,
                  children: [(0, Lu.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: Fw
                  }), jw && (0, Lu.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: uw(`${mK}coreBankPausedTag`)
                  })]
                }), (0, Lu.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, Lu.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === Fw,
                    onClick: () => {
                      Dw.send(nw, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: Pw,
                        baf2CoreAmount: Fw
                      })
                    },
                    children: uw(`${mK}coreTake`)
                  }), (0, Lu.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      Dw.send(nw, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: Pw
                      }), Lw(Pw, !jw)
                    },
                    children: uw(jw ? `${mK}coreBankResume` : `${mK}coreBankStop`)
                  })]
                })]
              }, Pw)
            }))
          }), (0, Lu.jsx)("p", {
            className: "Baf2CoreHint",
            children: uw(`${mK}coreBankNote`)
          })]
        })]
      })
    }
    const BK = "buildAFactory2Game:";

    function zK(ww) {
      const Pw = Math.max(0, Math.floor(ww));
      return `${Math.floor(Pw/60)}:${String(Pw%60).padStart(2,"0")}`
    }

    function YK(ww) {
      let {
        item: Pw
      } = ww;
      return (0, Lu.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, Lu.jsx)(ZD.e, {
          itemName: Pw,
          amount: 0
        })
      })
    }

    function SK() {
      return (0, Lu.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, Lu.jsx)(ED.b, {
          name: "bolt"
        })
      })
    }

    function iK(ww) {
      let {
        charge: Pw,
        hint: Uw,
        itemNames: Fw
      } = ww;
      const Dw = Wj(),
        {
          t: uw
        } = (0, hD.F)(),
        [jw, pw, ow, Lw, Kw, tw, ew] = Pw,
        [Qw, hw] = function(ww) {
          var Pw;
          const [Uw, Fw] = MK((() => ww), ww);
          return [dK(null !== (Pw = Uw.get("")) && void 0 !== Pw ? Pw : null, ww), ww => {
            Fw("", ww)
          }]
        }(ew),
        Ew = Qw === ew ? tw : !Qw,
        Zw = Lw >= Kw,
        gw = jw.find((ww => {
          let [, Pw, Uw] = ww;
          return Uw < .9 * Pw
        }));
      let Ww = `${BK}coreChargeWaiting`,
        sw = {};
      return Zw ? Ww = `${BK}coreChargeDone` : Qw ? Ww = `${BK}coreChargeStopped` : Ew && Uw ? (Ww = `${BK}${Uw[0]}`, sw = {
        item: (0, OD.e)(uw, Uw[1])
      }) : Ew && gw ? (Ww = `${BK}coreChargeShort`, sw = {
        item: (0, OD.e)(uw, gw[0])
      }) : Ew && pw > 0 && !ow ? Ww = `${BK}coreChargePower` : Ew && (Ww = `${BK}coreChargeRunning`), (0, Lu.jsxs)("div", {
        className: KD()("Baf2CoreCharge", {
          Waiting: !Ew && !Zw,
          Done: Zw
        }),
        children: [(0, Lu.jsxs)("h4", {
          children: [uw(`${BK}coreChargeTitle`), (0, Lu.jsx)("span", {
            children: uw(`${BK}coreChargeProgress`, {
              done: zK(Lw),
              need: zK(Kw)
            })
          })]
        }), (0, Lu.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, Lu.jsx)("div", {
            style: {
              width: 100 * Math.min(Lw, Kw) / Kw + "%"
            }
          })
        }), (0, Lu.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [jw.map((ww => {
            var Pw;
            let [Uw, Dw, jw] = ww;
            const pw = jw >= .9 * Dw;
            return (0, Lu.jsxs)("li", {
              className: KD()({
                Done: pw,
                Short: Ew && !pw
              }),
              children: [(0, Lu.jsx)(YK, {
                item: Uw
              }), (0, Lu.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, Lu.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Lu.jsx)(gD.d, {
                    text: null !== (Pw = Fw[Uw]) && void 0 !== Pw ? Pw : Uw
                  }), (0, Lu.jsx)("span", {
                    children: uw(`${BK}coreChargeItem`, {
                      now: String(jw),
                      need: String(Dw)
                    })
                  })]
                }), (0, Lu.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, Lu.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*jw/Dw)}%`
                    }
                  })
                })]
              })]
            }, Uw)
          })), pw > 0 && (0, Lu.jsxs)("li", {
            className: KD()("Baf2CoreChargePower", {
              Short: Ew && !ow
            }),
            children: [(0, Lu.jsx)(SK, {}), (0, Lu.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Lu.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Lu.jsx)("span", {
                  children: uw(`${BK}coreChargePowerRow`, {
                    power: uP(pw)
                  })
                })
              })
            })]
          })]
        }), (0, Lu.jsx)("p", {
          className: "Baf2CoreHint",
          children: uw(Ww, sw)
        }), !Zw && (Ew || Qw) && (0, Lu.jsx)("button", {
          type: "button",
          className: KD()("Baf2CoreChargeToggle", {
            Stopped: Qw
          }),
          onClick: () => {
            Dw.send(nw, {
              baf2CoreAction: "chargePause"
            }), hw(!Qw)
          },
          children: uw(Qw ? `${BK}coreChargeRestart` : `${BK}coreChargeStop`)
        })]
      })
    }

    function kK(ww) {
      let {
        charge: Pw,
        reached: Uw,
        itemNames: Fw
      } = ww;
      const {
        t: Dw
      } = (0, hD.F)();
      return (0, Lu.jsxs)("div", {
        className: KD()("Baf2CoreCharge", {
          Done: Uw
        }),
        children: [(0, Lu.jsxs)("h4", {
          children: [Dw(`${BK}coreChargeTitle`), (0, Lu.jsx)("span", {
            children: Dw(`${BK}coreChargeSpecTime`, {
              time: zK(Pw.seconds)
            })
          })]
        }), (0, Lu.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Pw.items.map((ww => {
            var Pw;
            let {
              item: uw,
              amount: jw
            } = ww;
            return (0, Lu.jsxs)("li", {
              className: KD()({
                Done: Uw
              }),
              children: [(0, Lu.jsx)(YK, {
                item: uw
              }), (0, Lu.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, Lu.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Lu.jsx)(gD.d, {
                    text: null !== (Pw = Fw[uw]) && void 0 !== Pw ? Pw : uw
                  }), (0, Lu.jsx)("span", {
                    children: Dw(`${BK}coreChargeSpecItem`, {
                      need: String(jw)
                    })
                  })]
                })
              })]
            }, uw)
          })), Pw.powerPerS > 0 && (0, Lu.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, Lu.jsx)(SK, {}), (0, Lu.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Lu.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Lu.jsx)("span", {
                  children: Dw(`${BK}coreChargePowerRow`, {
                    power: uP(Pw.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const xK = "buildAFactory2Game:";

    function GK(ww) {
      let {
        def: Pw,
        reached: Uw,
        banked: Fw,
        itemNames: Dw
      } = ww;
      const {
        t: uw
      } = (0, hD.F)();
      return (0, Lu.jsx)("ul", {
        className: "Baf2CoreCost",
        children: Pw.cost.map((ww => {
          let {
            item: Pw,
            amount: jw
          } = ww;
          const pw = Uw ? 0 : Fw(Pw);
          return (0, Lu.jsx)("li", {
            children: (0, Lu.jsx)(WK, {
              item: Pw,
              itemNames: Dw,
              children: (0, Lu.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: pw > 0 ? uw(`${xK}coreBankedFor`, {
                  amount: String(pw),
                  total: String(jw)
                }) : `\xd7${jw}`
              })
            })
          }, Pw)
        }))
      })
    }

    function vK(ww, Pw) {
      if (Pw >= Kw()) return ww(`${xK}coreMaxTier`);
      const Uw = Lw[Pw + 1];
      return Uw && !Uw.startsWith("upgradeCore") ? ww(`${xK}coreGateQuest`, {
        quest: ww(`${xK}quest_${Uw}`)
      }) : ww(`${xK}coreGateClosed`)
    }

    function CK() {
      const {
        t: ww
      } = (0, hD.F)(), Pw = Wj(), Uw = (0, Fw.useRef)(null), Dw = (0, Fw.useRef)(Date.now());
      return HL(!0, Uw), (0, Lu.jsx)("div", {
        ref: Uw,
        className: "Baf2CoreGrow",
        children: (0, Lu.jsx)(jj.n, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - Dw.current >= 600 && Pw.send(nw, {
              baf2CoreAction: "submit"
            })
          },
          children: ww(`${xK}coreGrow`)
        })
      })
    }

    function yK(ww) {
      let {
        message: Pw,
        itemNames: Uw,
        next: Fw
      } = ww;
      const Dw = Wj(),
        {
          t: uw
        } = (0, hD.F)(),
        jw = Pw.baf2CoreTier,
        pw = Pw.baf2CoreReady,
        ow = Pw.baf2CoreNeeds.filter((ww => {
          let [, Pw, Uw, Fw] = ww;
          return Fw > 0 && Pw < Uw
        })),
        Lw = Pw.baf2CoreNeeds.every((ww => {
          let [, Pw, Uw] = ww;
          return Pw >= Uw
        })),
        Kw = Pw.baf2CoreKeep;
      return (0, Lu.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, Lu.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [pw && (0, Lu.jsx)(CK, {}), (0, Lu.jsx)("h3", {
            children: uw(`${xK}coreBring`)
          }), (0, Lu.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: Pw.baf2CoreNeeds.map((ww => {
              let [Pw, Fw, jw, pw] = ww;
              return (0, Lu.jsxs)("li", {
                className: KD()({
                  Done: Fw >= jw
                }),
                children: [(0, Lu.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, Lu.jsx)(ZD.e, {
                    itemName: Pw,
                    amount: 0
                  })
                }), (0, Lu.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, Lu.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, Lu.jsx)(gD.d, {
                      text: Uw[Pw]
                    }), (0, Lu.jsxs)("span", {
                      children: [Fw, "/", jw]
                    })]
                  }), (0, Lu.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, Lu.jsx)("div", {
                      style: {
                        width: 100 * Fw / jw + "%"
                      }
                    }), pw > 0 && (0, Lu.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * pw / jw + "%"
                      }
                    })]
                  })]
                }), pw > 0 && Fw < jw && (0, Lu.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    Dw.send(nw, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: Pw
                    })
                  },
                  children: uw(`${xK}coreDeposit`, {
                    amount: String(pw)
                  })
                })]
              }, Pw)
            }))
          }), Pw.baf2CoreCharge && (0, Lu.jsx)(iK, {
            charge: Pw.baf2CoreCharge,
            hint: Pw.baf2CoreChargeHint,
            itemNames: Uw
          }), !pw && ow.length > 1 && (0, Lu.jsx)(jj.n, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              Dw.send(nw, {
                baf2CoreAction: "submit"
              })
            },
            children: uw(`${xK}coreHandOver`)
          }), !pw && void 0 !== Kw && (0, Lu.jsx)("p", {
            className: "Baf2CoreHint",
            children: uw(`${xK}coreKeepRest`, {
              item: (0, OD.e)(uw, Kw)
            })
          }), !pw && !Lw && 0 === ow.length && void 0 === Kw && (0, Lu.jsx)("p", {
            className: "Baf2CoreHint",
            children: uw(`${xK}coreNothingHeld`)
          }), (0, Lu.jsx)(fK, {
            message: Pw,
            itemNames: Uw
          })]
        }), (0, Lu.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Lu.jsx)("h3", {
            children: uw(`${xK}coreRewards`)
          }), (0, Lu.jsx)(AK, {
            def: Fw,
            tier: jw + 1,
            itemNames: Uw
          })]
        })]
      })
    }

    function RK(ww) {
      let {
        message: Pw,
        itemNames: Uw,
        shown: Fw
      } = ww;
      const {
        t: Dw
      } = (0, hD.F)(), uw = Pw.baf2CoreTier, jw = gw(Fw), pw = Fw <= uw, ow = new Map(Pw.baf2CoreBanked), Lw = !Ww(uw, sw(Pw)) && Fw === uw;
      return (0, Lu.jsxs)("div", {
        className: KD()("Baf2CoreBody", {
          Locked: !pw
        }),
        children: [(0, Lu.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Lu.jsx)("h3", {
            children: Dw(pw ? `${xK}coreItTook` : `${xK}coreItNeeds`)
          }), 0 === jw.cost.length && (0, Lu.jsx)("p", {
            className: "Baf2CoreHint",
            children: Dw(`${xK}coreTierStart`)
          }), jw.cost.length > 0 && (0, Lu.jsx)(GK, {
            def: jw,
            reached: pw,
            banked: ww => {
              var Pw;
              return function(ww, Pw, Uw, Fw) {
                let Dw = ww;
                for (let jw = Pw + 2; jw <= Uw; jw++) {
                  var uw;
                  const ww = gw(jw).cost.find((ww => ww.item === Fw)),
                    Pw = Math.min(Dw, null !== (uw = null === ww || void 0 === ww ? void 0 : ww.amount) && void 0 !== uw ? uw : 0);
                  if (jw === Uw) return Pw;
                  Dw -= Pw
                }
                return 0
              }(null !== (Pw = ow.get(ww)) && void 0 !== Pw ? Pw : 0, uw, Fw, ww)
            },
            itemNames: Uw
          }), jw.charge && (0, Lu.jsx)(kK, {
            charge: jw.charge,
            reached: pw,
            itemNames: Uw
          }), Lw && (0, Lu.jsxs)(Lu.Fragment, {
            children: [(0, Lu.jsx)("p", {
              className: "Baf2CoreHint",
              children: vK(Dw, uw)
            }), (0, Lu.jsx)(fK, {
              message: Pw,
              itemNames: Uw
            })]
          })]
        }), (0, Lu.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Lu.jsx)("h3", {
            children: Dw(pw ? `${xK}coreGave` : `${xK}coreLockedRewards`)
          }), (0, Lu.jsx)(AK, {
            def: jw,
            tier: Fw,
            itemNames: Uw
          })]
        })]
      })
    }

    function OK(ww, Pw) {
      const {
        key: Uw,
        params: Fw
      } = Qw(Pw - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return ww(`${xK}${Uw}`, Fw)
    }
    const cK = "buildAFactory2Game:",
      TK = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      JK = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function VK(ww) {
      let {
        view: Pw,
        close: Uw,
        askIslands: Dw
      } = ww;
      const {
        t: uw
      } = (0, hD.F)(), [jw, pw] = (0, Fw.useState)(!1);
      (0, Fw.useEffect)((() => {
        if (!jw) return;
        const ww = window.setTimeout((() => {
          pw(!1)
        }), AD.b);
        return () => {
          window.clearTimeout(ww)
        }
      }), [jw]);
      const {
        message: ow,
        itemNames: Lw
      } = Pw, Kw = ow.baf2CoreTier, tw = gw(Kw), ew = Ww(Kw, sw(ow)), [Ew, Zw] = ow.baf2CoreMachines, [nw, aw] = ow.baf2CoreBelts, Aw = ow.baf2CoreStorage, lw = ow.baf2CoreReady, [dw, Hw] = (0, Fw.useState)(null), qw = (null === dw || void 0 === dw ? void 0 : dw.at) === Kw && dw.ready === lw ? dw.tier : ew ? Kw + 1 : Kw;
      let Mw = "coreTierLocked";
      qw <= Kw ? Mw = "coreTierReached" : qw === Kw + 1 && (Mw = "coreTierNext");
      const mw = uw(`${cK}${gw(qw).nameKey}`),
        fw = qw === Kw + 1 ? ew : null,
        Bw = Qw(qw, {
          tier: Mw,
          stage: TK[Mw],
          atomic: JK[Mw]
        }),
        zw = uw(`${cK}${Bw.key}`, {
          ...Bw.params,
          name: mw
        }),
        Yw = Qw(Kw, hw),
        Sw = uw(`${cK}${Yw.key}`, {
          ...Yw.params,
          name: uw(`${cK}${tw.nameKey}`)
        });
      return (0, Lu.jsx)(uj.e, {
        close: Uw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, Lu.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, Lu.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Lu.jsxs)("div", {
              children: [(0, Lu.jsx)("h2", {
                id: "baf2CoreTitle",
                children: uw(`${cK}coreTitle`)
              }), void 0 !== ow.baf2CoreIslandName && (0, Lu.jsx)("p", {
                className: "Baf2CoreIsland",
                children: ow.baf2CoreIslandName
              }), (0, Lu.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, Lu.jsx)("span", {
                  children: Sw
                }), (0, Lu.jsx)("span", {
                  className: KD()({
                    Full: Ew >= Zw
                  }),
                  children: uw(`${cK}coreMachineCount`, {
                    amount: String(Ew),
                    total: String(Zw)
                  })
                }), (0, Lu.jsx)("span", {
                  className: KD()({
                    Full: nw >= aw
                  }),
                  children: uw(`${cK}coreBeltCount`, {
                    amount: String(nw),
                    total: String(aw)
                  })
                }), void 0 !== Aw && (0, Lu.jsx)("span", {
                  className: KD()({
                    Full: Aw[0] >= Aw[1]
                  }),
                  children: uw(`${cK}coreStorageCount`, {
                    amount: String(Aw[0]),
                    total: String(Aw[1])
                  })
                })]
              })]
            }), (0, Lu.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [ow.baf2CoreIslands && (0, Lu.jsx)(jj.g, {
                className: "Baf2CoreIslandsButton",
                disabled: jw,
                onClick: () => {
                  pw(!0), Dw()
                },
                children: uw(`${cK}islandsOpenButton`)
              }), (0, Lu.jsx)(jj.l, {
                onClick: Uw
              })]
            })]
          }), (0, Lu.jsx)(ZK, {
            tier: Kw,
            shown: qw,
            LQ: ww => {
              Hw({
                tier: ww,
                at: Kw,
                ready: lw
              })
            }
          }), (0, Lu.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [zw, qw > Kw + 1 && (0, Lu.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: OK(uw, qw)
            })]
          }), 6 === qw && qw > Kw && (0, Lu.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: uw(`${cK}coreStagesNote`)
          }), 11 === qw && qw > Kw && (0, Lu.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: uw(`${cK}coreAtomicNote`)
          }), fw && (0, Lu.jsx)(yK, {
            message: ow,
            itemNames: Lw,
            next: fw
          }), !fw && (0, Lu.jsx)(RK, {
            message: ow,
            itemNames: Lw,
            shown: qw
          })]
        })
      })
    }
    const rK = {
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
    const IK = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: VD,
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

    function XK(ww) {
      return ww.baf2DropCometOreOnly ? "dropCometOre" : ww.baf2DropCometIsotope ? "seed" === ww.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function NK(ww) {
      let {
        message: Pw,
        quests: Uw,
        close: Dw,
        leave: uw
      } = ww;
      const jw = Wj(),
        {
          t: pw
        } = (0, hD.F)(),
        ow = (0, iL.m)(lD, Uw.get()),
        Lw = function(ww) {
          var Pw;
          if (!fw(ww.tutorial)) return null;
          const Uw = ww.rows.find((ww => ww.current)),
            Fw = Uw ? rK[Uw.key] : void 0;
          return null !== (Pw = null !== Fw && void 0 !== Fw ? Fw : ww.side ? rK[ww.side.row.key] : void 0) && void 0 !== Pw ? Pw : null
        }(ow),
        Kw = null === ow.tier || XD(ow.tier),
        tw = Kw ? IK : IK.filter((ww => {
          let {
            item: Pw
          } = ww;
          return Pw !== VD
        })),
        [ew, Qw] = (0, Fw.useState)(null),
        hw = null !== ew && void 0 !== ew ? ew : !Pw.baf2DropFoundSalvage && Kw,
        Ew = Pw.baf2DropRuinDistance,
        Zw = Pw.baf2DropComet,
        gw = Pw.baf2DropOldWorks,
        Ww = Pw.baf2DropGrove,
        nw = function(ww) {
          return 2 + Number(void 0 !== ww.baf2DropComet) + Number(!!ww.baf2DropOwedComet || void 0 !== ww.baf2DropOwedWaitMinutes) + Number(void 0 !== ww.baf2DropDigDistance) + Number(void 0 !== ww.baf2DropOldWorks) + Number(void 0 !== ww.baf2DropGrove)
        }(Pw),
        sw = ww => {
          jw.send("baf2Drop", {
            baf2DropTo: ww
          }), uw()
        };
      let aw = pw("buildAFactory2Game:dropRuinNone");
      if (null !== Ew) {
        let ww = Pw.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        Pw.baf2DropRuinOldWorks && (ww = "dropRuinOldWorks");
        const Uw = void 0 === Pw.baf2DropRuinCluster ? pw("buildAFactory2Game:dropRuinOpen") : pw("buildAFactory2Game:dropRuinCluster", {
          count: String(Pw.baf2DropRuinCluster)
        });
        aw = `${pw(`buildAFactory2Game:${ww}`,{distance:String(Ew)})} ${Uw}`
      }
      let Aw = pw("buildAFactory2Game:dropBelowDescription");
      void 0 !== Pw.baf2DropBelowLook && (Aw = pw("buildAFactory2Game:dropBelowLook", {
        look: pw(Pw.baf2DropBelowLook)
      }));
      const lw = "buildAFactory2Game:wildsRegion_survivorGrove" === Pw.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        dw = pu(pw, 60 * function(ww) {
          const [Pw, Uw] = (0, Fw.useState)((() => Date.now())), [Dw, uw] = (0, Fw.useState)(Pw);
          return (0, Fw.useEffect)((() => {
            const ww = Date.now();
            Uw(ww), uw(ww)
          }), [ww]), (0, Fw.useEffect)((() => {
            const ww = window.setInterval((() => {
              uw(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(ww)
            }
          }), []), Math.max(1, ww.baf2DropRenewMinutes - Math.floor((Dw - Pw) / 6e4))
        }(Pw)),
        Hw = function(ww, Pw, Uw) {
          return "ruin" === ww && !Uw || "owed" === ww && !Pw.baf2DropOwedComet ? null : ww
        }(Lw, Pw, null !== Ew),
        qw = function(ww) {
          for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
          return KD()("Baf2DropTile", ...Uw, {
            Wanted: Hw === ww
          })
        };
      return (0, Lu.jsx)(uj.e, {
        close: Dw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Lu.jsxs)("section", {
          className: KD()("Baf2Panel Baf2DropMap", {
            Many: nw >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, Lu.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Lu.jsxs)("div", {
              children: [(0, Lu.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: pw("buildAFactory2Game:dropMapTitle")
              }), (0, Lu.jsx)("p", {
                children: pw("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, Lu.jsx)(jj.l, {
              onClick: Dw
            })]
          }), (0, Lu.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Zw && (0, Lu.jsxs)(jj.F, {
              className: qw("comet", "Baf2DropComet"),
              onClick: () => {
                sw("comet")
              },
              children: [(0, Lu.jsx)("strong", {
                children: pw("buildAFactory2Game:dropComet")
              }), (0, Lu.jsx)("span", {
                children: pw(`buildAFactory2Game:${XK(Pw)}`, {
                  distance: String(Zw)
                })
              })]
            }), Pw.baf2DropOwedComet && (0, Lu.jsxs)(jj.F, {
              className: qw("owed", "Baf2DropComet"),
              onClick: () => {
                sw("owed")
              },
              children: [(0, Lu.jsx)("strong", {
                children: pw("buildAFactory2Game:dropOwedComet")
              }), (0, Lu.jsx)("span", {
                children: Pw.baf2DropOwedIsotope ? pw("buildAFactory2Game:dropOwedIsotopeDescription") : pw("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== Pw.baf2DropOwedWaitMinutes && (0, Lu.jsxs)(jj.F, {
              className: qw("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, Lu.jsx)("strong", {
                children: pw("buildAFactory2Game:dropOwedComet")
              }), (0, Lu.jsx)("span", {
                children: pw("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(Pw.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, Lu.jsxs)(jj.g, {
              className: qw("below"),
              onClick: () => {
                sw("below")
              },
              children: [(0, Lu.jsx)("strong", {
                children: pw("buildAFactory2Game:dropBelow")
              }), (0, Lu.jsx)("span", {
                children: Aw
              })]
            }), void 0 !== Pw.baf2DropDigDistance && (0, Lu.jsxs)(jj.r, {
              className: qw("dig"),
              onClick: () => {
                sw("dig")
              },
              children: [(0, Lu.jsx)("strong", {
                children: pw("buildAFactory2Game:dropDig")
              }), (0, Lu.jsx)("span", {
                children: pw("buildAFactory2Game:dropDigDescription", {
                  distance: String(Pw.baf2DropDigDistance),
                  y: ju(Pw.baf2DropDigY)
                })
              })]
            }), void 0 !== Ww && (0, Lu.jsxs)(jj.r, {
              className: qw("grove", "Baf2DropGrove"),
              onClick: () => {
                sw("grove")
              },
              children: [(0, Lu.jsx)("strong", {
                children: pw("buildAFactory2Game:dropGrove")
              }), (0, Lu.jsx)("span", {
                children: pw(`buildAFactory2Game:${lw}`, {
                  distance: String(Ww)
                })
              })]
            }), (0, Lu.jsxs)(jj.n, {
              className: qw("ruin"),
              disabled: null === Ew,
              onClick: () => {
                sw("ruin")
              },
              children: [(0, Lu.jsx)("strong", {
                children: pw("buildAFactory2Game:dropRuin")
              }), (0, Lu.jsx)("span", {
                children: aw
              })]
            }), void 0 !== gw && (0, Lu.jsxs)(jj.P, {
              className: qw("works"),
              onClick: () => {
                sw("works")
              },
              children: [(0, Lu.jsx)("strong", {
                children: pw("buildAFactory2Game:dropOldWorks")
              }), (0, Lu.jsx)("span", {
                children: pw("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(gw)
                })
              })]
            })]
          }), (0, Lu.jsx)("p", {
            className: "Baf2DropRenew",
            children: pw("buildAFactory2Game:dropRenew", {
              time: dw
            })
          }), (0, Lu.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: hw,
            onToggle: ww => {
              ww.currentTarget.open !== hw && Qw(ww.currentTarget.open)
            },
            children: [(0, Lu.jsx)("summary", {
              children: pw("buildAFactory2Game:dropSalvageWhat")
            }), (0, Lu.jsx)("p", {
              children: pw("buildAFactory2Game:dropSalvageIntro")
            }), (0, Lu.jsx)("ul", {
              children: tw.map((ww => {
                let {
                  item: Pw,
                  nameKey: Uw,
                  useKey: Fw,
                  params: Dw
                } = ww;
                return (0, Lu.jsxs)("li", {
                  children: [(0, Lu.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, Lu.jsx)(ZD.e, {
                      itemName: Pw,
                      amount: 0
                    })
                  }), (0, Lu.jsxs)("span", {
                    children: [(0, Lu.jsx)("strong", {
                      children: pw(Uw)
                    }), ": ", pw(Fw, Dw)]
                  })]
                }, Pw)
              }))
            })]
          })]
        })
      })
    }
    const bK = "buildAFactory2Game:";

    function wt(ww, Pw) {
      return ww.sendIslandEdit(FP, {
        baf2CoopAction: "leave",
        baf2IslandId: Pw.baf2IslandId
      })
    }

    function Pt(ww) {
      let {
        card: Pw,
        canRename: Uw,
        done: Dw,
        t: uw
      } = ww;
      const jw = Wj(),
        [pw, ow] = (0, Fw.useState)(Pw.baf2IslandName),
        Lw = PL(pw),
        Kw = "" === Lw || UL(Lw),
        tw = () => {
          !Kw && Uw && (Lw !== Pw.baf2IslandName ? Dw(jw.sendIslandEdit(UP, {
            baf2IslandsAction: "rename",
            baf2IslandId: Pw.baf2IslandId,
            baf2IslandName: Lw
          })) : Dw(null))
        },
        ew = () => {
          Dw(null)
        };
      return (0, Lu.jsxs)("div", {
        className: "Baf2IslandForm",
        ...lL(ew),
        children: [(0, Lu.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [uw(`${bK}islandsRenameLabel`), (0, Lu.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: pw,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: dL,
            onChange: ww => {
              ow(ww.target.value)
            },
            ...AL(tw, ew)
          })]
        }), "" === Lw && (0, Lu.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: uw(`${bK}islandsRenameEmpty`)
        }), UL(Lw) && (0, Lu.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: uw(`${bK}islandsNameReserved`)
        }), (0, Lu.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Lu.jsx)(jj.r, {
            disabled: Kw || !Uw,
            onClick: tw,
            children: uw(`${bK}islandsRenameSave`)
          }), (0, Lu.jsx)(jj.g, {
            onClick: ew,
            children: uw(`${bK}islandsCancel`)
          })]
        })]
      })
    }

    function Ut(ww) {
      let {
        card: Pw,
        canDelete: Uw,
        done: Dw,
        t: uw
      } = ww;
      const jw = Wj(),
        [pw, ow] = (0, Fw.useState)(""),
        Lw = function(ww, Pw) {
          return PL(ww).toLowerCase() === PL(Pw).toLowerCase()
        }(pw, Pw.baf2IslandName),
        Kw = () => {
          Lw && Uw && Dw(jw.sendIslandEdit(UP, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: Pw.baf2IslandId
          }))
        },
        tw = () => {
          Dw(null)
        },
        ew = eL("name"),
        [Qw, hw = ""] = uw(`${bK}islandsDeleteConfirm`, {
          name: ew
        }).split(ew);
      return (0, Lu.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...lL(tw),
        children: [(0, Lu.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, Lu.jsxs)("span", {
            children: [Qw, (0, Lu.jsx)("strong", {
              children: Pw.baf2IslandName
            }), hw]
          }), (0, Lu.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: pw,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: dL,
            onChange: ww => {
              ow(ww.target.value)
            },
            ...AL(Kw, tw)
          })]
        }), WL(Pw) && (0, Lu.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: uw(`${bK}islandsDeleteLeftBack`)
        }), (0, Lu.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Lu.jsx)(jj.P, {
            disabled: !Lw || !Uw,
            onClick: Kw,
            children: uw(`${bK}islandsDeleteForGood`)
          }), (0, Lu.jsx)(jj.g, {
            onClick: tw,
            children: uw(`${bK}islandsCancel`)
          })]
        })]
      })
    }

    function Ft(ww) {
      let {
        members: Pw,
        t: Uw
      } = ww;
      const Fw = Pw.length;
      return (0, Lu.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, Lu.jsxs)("span", {
          children: [1 === Fw ? Uw(`${bK}islandsPlayersOne`) : Uw(`${bK}islandsPlayers`, {
            count: String(Fw)
          }), " "]
        }), Pw.map(((ww, Pw) => (0, Lu.jsxs)("span", {
          className: KD()("Baf2IslandMember", {
            Here: ww.baf2MemberHere
          }),
          title: ww.baf2MemberHere ? Uw(`${bK}islandsPlayerHere`) : void 0,
          children: [ww.baf2MemberName, Pw < Fw - 1 ? ", " : ""]
        }, ww.baf2MemberKey)))]
      })
    }

    function Dt(ww) {
      let {
        card: Pw,
        answered: Uw,
        nowMs: Dw,
        t: uw
      } = ww;
      const jw = Wj(),
        [pw, ow] = (0, Fw.useState)(new Map),
        Lw = WL(Pw);
      if (!Lw) return null;
      return (0, Lu.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, Lu.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: uw(`${bK}islandsLeftTitle`)
        }), (0, Lu.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Lw.left.map((ww => {
            const Fw = ww.baf2LeftKey,
              Kw = sL(pw.get(Fw), Uw, Dw),
              tw = function(ww) {
                return 1 === ww ? [`${Xo}islandsLeftItemsOne`] : [`${Xo}islandsLeftItems`, {
                  count: String(ww)
                }]
              }(ww.baf2LeftItems);
            return (0, Lu.jsx)("li", {
              className: KD()("Baf2IslandPerson", {
                Pending: Kw
              }),
              children: (0, Lu.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Lu.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ww.baf2LeftName
                }), (0, Lu.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: uw(tw[0], tw[1])
                }), Lw.claim && (0, Lu.jsx)(jj.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: Kw,
                  onClick: () => {
                    (ww => {
                      const Uw = jw.sendIslandEdit(FP, {
                        baf2CoopAction: "claim",
                        baf2IslandId: Pw.baf2IslandId,
                        baf2LeftKey: ww
                      });
                      ow((Pw => new Map(Pw).set(ww, {
                        atMs: Date.now(),
                        answer: Uw
                      })))
                    })(Fw)
                  },
                  children: uw(`${bK}islandsClaim`)
                })]
              })
            }, Fw)
          }))
        }), Lw.goThere && (0, Lu.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: uw(`${bK}islandsClaimGoThere`)
        })]
      })
    }

    function ut(ww) {
      let {
        card: Pw,
        view: Uw,
        blocked: Dw,
        maxIslands: uw,
        answered: jw,
        nowMs: pw,
        done: ow,
        openSocial: Lw,
        t: Kw
      } = ww;
      const tw = Wj(),
        [ew, Qw] = (0, Fw.useState)(new Map),
        [hw, Ew] = (0, Fw.useState)(new Map),
        [Zw, gw] = (0, Fw.useState)(null),
        Ww = (0, Fw.useRef)(null);
      mL(Ww);
      const nw = Pw.baf2IslandId,
        sw = Pw.baf2IslandCoop,
        aw = null !== sw && void 0 !== sw && sw.baf2CoopMembers.some((ww => ww.baf2MemberKey === Zw)) ? Zw : null,
        Aw = function(ww, Pw) {
          const Uw = ww.baf2IslandCoop;
          return Uw && nL(Uw) || null !== Pw ? void 0 : ww.baf2IslandInvitable
        }(Pw, Dw),
        lw = function(ww, Pw) {
          const Uw = ww.baf2IslandCoop;
          return Uw && nL(Uw) ? {
            key: `${Xo}islandsCoopFull`,
            params: {
              max: String(Uw.baf2CoopMax)
            }
          } : void 0 !== ww.baf2IslandInvitable && null === Pw || Uw && !Uw.baf2CoopManageHere ? null : "degraded" === Pw || "stuck" === Pw ? {
            key: `${Xo}islandsInviteNotLoaded`
          } : null === Pw || function(ww) {
            return "notHome" === ww || "wilds" === ww || "visiting" === ww
          }(Pw) || jL(Pw) ? {
            key: `${Xo}islandsInviteGoThere`
          } : {
            key: `${Xo}islandsInviteBusy`
          }
        }(Pw, Dw),
        dw = () => {
          var ww;
          gw(null), null === (ww = Ww.current) || void 0 === ww || ww.focus()
        };
      return (0, Lu.jsxs)("div", {
        ref: Ww,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...lL(null === aw ? ow : dw),
        children: [sw && (0, Lu.jsxs)(Lu.Fragment, {
          children: [(0, Lu.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Kw(`${bK}islandsPlayersTitle`, {
              count: String(sw.baf2CoopMembers.length),
              max: String(sw.baf2CoopMax)
            })
          }), (0, Lu.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: sw.baf2CoopMembers.map(((ww, Pw) => {
              const Fw = ww.baf2MemberKey,
                Dw = sL(ew.get(Fw), jw, pw);
              return (0, Lu.jsxs)("li", {
                className: KD()("Baf2IslandPerson", {
                  Pending: Dw
                }),
                children: [(0, Lu.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, Lu.jsx)("span", {
                    className: KD()("Baf2IslandPersonName", {
                      Here: ww.baf2MemberHere
                    }),
                    children: ww.baf2MemberName
                  }), ww.baf2MemberHere && (0, Lu.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Kw(`${bK}islandsPlayerHere`)
                  }), 0 === Pw && (0, Lu.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Kw(`${bK}islandsPlayerOwner`)
                  }), Uw.remove && Pw > 0 && !Dw && aw !== Fw && (0, Lu.jsx)(jj.T, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var ww;
                      gw(Fw), null === (ww = Ww.current) || void 0 === ww || ww.focus()
                    },
                    children: Kw(`${bK}islandsRemove`)
                  })]
                }), aw === Fw && (0, Lu.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, Lu.jsx)("p", {
                    children: QL(Kw, `${bK}islandsRemoveConfirm`, {
                      player: ww.baf2MemberName
                    })
                  }), (0, Lu.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, Lu.jsx)(jj.P, {
                      onClick: () => {
                        (ww => {
                          const Pw = tw.sendIslandEdit(FP, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: nw,
                            baf2MemberKey: ww.baf2MemberKey
                          });
                          Qw((Uw => new Map(Uw).set(ww.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: Pw
                          }))), dw()
                        })(ww)
                      },
                      children: Kw(`${bK}islandsRemoveYes`)
                    }), (0, Lu.jsx)(jj.g, {
                      onClick: dw,
                      children: Kw(`${bK}islandsCancel`)
                    })]
                  })]
                })]
              }, Fw)
            }))
          })]
        }), (void 0 !== Aw || null !== lw) && (0, Lu.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Kw(`${bK}islandsInviteTitle`)
        }), !sw && (void 0 !== Aw || null !== lw) && (0, Lu.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Kw(`${bK}islandsInviteShareNote`)
        }), 0 === (null === Aw || void 0 === Aw ? void 0 : Aw.length) && (0, Lu.jsx)(jt, {
          openSocial: Lw,
          t: Kw
        }), void 0 !== Aw && Aw.length > 0 && (0, Lu.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Aw.map((ww => {
            const Pw = !0 === ww.baf2InvitableSent || sL(hw.get(ww.baf2InvitableId), jw, pw);
            return (0, Lu.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, Lu.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Lu.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ww.baf2InvitableName
                }), ww.baf2InvitableFull && !Pw && (0, Lu.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Kw(`${bK}islandsInviteTheirFull`, {
                    max: String(uw)
                  })
                }), (Pw || !ww.baf2InvitableFull) && (0, Lu.jsx)(jj.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: Pw,
                  onClick: () => {
                    (ww => {
                      const Pw = tw.sendIslandEdit(FP, {
                        baf2CoopAction: "invite",
                        baf2IslandId: nw,
                        baf2InvitableId: ww
                      });
                      Ew((Uw => new Map(Uw).set(ww, {
                        atMs: Date.now(),
                        answer: Pw
                      })))
                    })(ww.baf2InvitableId)
                  },
                  children: Kw(Pw ? `${bK}islandsInvited` : `${bK}islandsInvite`)
                })]
              })
            }, ww.baf2InvitableId)
          }))
        }), lw && (0, Lu.jsx)(zL, {
          note: lw,
          t: Kw
        }), (0, Lu.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Lu.jsx)(jj.g, {
            onClick: ow,
            children: Kw(`${bK}islandsDone`)
          })
        })]
      })
    }

    function jt(ww) {
      let {
        openSocial: Pw,
        t: Uw
      } = ww;
      return (0, Lu.jsxs)(Lu.Fragment, {
        children: [(0, Lu.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Uw(Pw ? `${bK}islandsInviteNobody` : `${bK}islandsInviteNobodyGuest`)
        }), Pw && (0, Lu.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Lu.jsx)(jj.g, {
            onClick: Pw,
            children: Uw("socialBar:social")
          })
        })]
      })
    }

    function pt(ww) {
      let {
        className: Pw,
        text: Uw,
        ConfirmButton: Dw,
        confirmLabel: uw,
        canConfirm: jw,
        send: pw,
        done: ow,
        t: Lw
      } = ww;
      const Kw = (0, Fw.useRef)(null);
      mL(Kw);
      const tw = () => {
        ow(null)
      };
      return (0, Lu.jsxs)("div", {
        ref: Kw,
        tabIndex: -1,
        className: KD()("Baf2IslandForm", Pw),
        ...lL(tw),
        children: [(0, Lu.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Uw
        }), (0, Lu.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Lu.jsx)(Dw, {
            disabled: !jw,
            onClick: () => {
              jw && ow(pw())
            },
            children: uw
          }), (0, Lu.jsx)(jj.g, {
            onClick: tw,
            children: Lw(`${bK}islandsCancel`)
          })]
        })]
      })
    }

    function ot(ww) {
      return "hidden" !== ww
    }

    function Lt(ww) {
      var Pw, Uw;
      let {
        card: Dw,
        keepOwn: uw,
        blocked: jw,
        maxIslands: pw,
        serverNowMs: ow,
        nowMs: Lw,
        actions: Kw,
        full: tw,
        waits: ew,
        answered: Qw,
        mode: hw,
        setMode: Ew,
        pending: Zw,
        onSent: gw,
        switchTo: Ww,
        leave: nw,
        coopOn: sw,
        openSocial: aw,
        t: Aw
      } = ww;
      const lw = Wj(),
        dw = Dw.baf2IslandActive,
        Hw = dw ? null : function(ww, Pw) {
          if (ww <= 0) return null;
          const Uw = Pw - ww;
          if (Uw < Uu) return [`${Xo}islandsPlayedJustNow`];
          if (Uw < No) return [`${Xo}islandsPlayedMinutes`, {
            minutes: String(Math.floor(Uw / Uu))
          }];
          if (Uw < bo) return [`${Xo}islandsPlayedHours`, {
            hours: String(Math.floor(Uw / No))
          }];
          const Fw = Math.floor(Uw / bo);
          return 1 === Fw ? [`${Xo}islandsPlayedDay`] : [`${Xo}islandsPlayedDays`, {
            days: String(Fw)
          }]
        }(Dw.baf2IslandLastPlayedMs, ow),
        qw = void 0 === (Mw = Dw.baf2IslandItems) ? null : 0 === Mw ? [`${Xo}islandsItemsNone`] : 1 === Mw ? [`${Xo}islandsItemsOne`] : [`${Xo}islandsItems`, {
          count: String(Mw)
        }];
      var Mw;
      const mw = function(ww) {
          return ww ? 1 === ww ? [`${Xo}islandsWaitingOne`] : [`${Xo}islandsWaiting`, {
            count: String(ww)
          }] : null
        }(Dw.baf2IslandWaiting),
        fw = Dw.baf2IslandUnreadable,
        Bw = Dw.baf2IslandCoop,
        zw = gL(Dw, Kw, uw, tw, sw, jw),
        Yw = (0, Fw.useRef)(null);
      HL(null !== hw, Yw);
      const Sw = () => {
          var ww;
          Ew(null), null === (ww = Yw.current) || void 0 === ww || ww.focus()
        },
        iw = (ww, Pw) => {
          Sw(), null !== ww && gw(ww, Pw)
        },
        kw = (ww, Pw) => Aw(`${bK}${ww}`, {
          time: pu(Aw, Pw)
        });
      return (0, Lu.jsxs)("li", {
        ref: Yw,
        tabIndex: -1,
        className: KD()("Baf2IslandCard", {
          Active: dw,
          Pending: Zw,
          Shared: void 0 !== Bw
        }),
        children: [(0, Lu.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, Lu.jsx)("strong", {
            className: "Baf2IslandName",
            children: Dw.baf2IslandName
          }), dw && (0, Lu.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Aw(`${bK}islandsOnThis`)
          }), Bw && (0, Lu.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Aw(`${bK}islandsShared`)
          })]
        }), "member" === (null === Bw || void 0 === Bw ? void 0 : Bw.baf2CoopRole) && (0, Lu.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: QL(Aw, `${bK}islandsSharedBy`, {
            owner: Bw.baf2CoopOwner
          })
        }), void 0 !== fw && (0, Lu.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Aw("newer" === fw ? `${bK}islandsUnreadable` : `${bK}islandsDamaged`)
        }), "corrupt" === fw && tw && (0, Lu.jsx)("p", {
          className: "Baf2IslandStats",
          children: Aw(`${bK}islandsDamagedFull`)
        }), void 0 === fw && (0, Lu.jsxs)(Lu.Fragment, {
          children: [(0, Lu.jsx)(BL, {
            tier: Dw.baf2IslandTier,
            t: Aw
          }), (0, Lu.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, Lu.jsx)("span", {
              children: 1 === Dw.baf2IslandQuestsDone ? Aw(`${bK}islandsQuestsDoneOne`) : Aw(`${bK}islandsQuestsDone`, {
                count: String(Dw.baf2IslandQuestsDone)
              })
            }), (0, Lu.jsx)("span", {
              children: 1 === Dw.baf2IslandMachines ? Aw(`${bK}islandsMachinesOne`) : Aw(`${bK}islandsMachines`, {
                count: String(Dw.baf2IslandMachines)
              })
            }), qw && (0, Lu.jsx)("span", {
              children: Aw(qw[0], qw[1])
            }), mw && (0, Lu.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Aw(mw[0], mw[1])
            }), Hw && (0, Lu.jsx)("span", {
              children: Aw(Hw[0], Hw[1])
            })]
          })]
        }), Bw && void 0 === Bw.baf2CoopState && "people" !== hw && (0, Lu.jsx)(Ft, {
          members: Bw.baf2CoopMembers,
          t: Aw
        }), null === hw && (0, Lu.jsx)(Dt, {
          card: Dw,
          answered: Qw,
          nowMs: Lw,
          t: Aw
        }), zw.note && (0, Lu.jsx)(zL, {
          note: zw.note,
          className: KD()({
            Unreachable: void 0 !== (null === Bw || void 0 === Bw ? void 0 : Bw.baf2CoopState)
          }),
          t: Aw
        }), "rename" === hw && (0, Lu.jsx)(Pt, {
          card: Dw,
          canRename: "enabled" === zw.rename,
          done: iw,
          t: Aw
        }), "delete" === hw && (0, Lu.jsx)(Ut, {
          card: Dw,
          canDelete: "enabled" === zw.delete,
          done: ww => {
            iw(ww, Bw ? "delete" : void 0)
          },
          t: Aw
        }), "people" === hw && (0, Lu.jsx)(ut, {
          card: Dw,
          view: zw,
          blocked: jw,
          maxIslands: pw,
          answered: Qw,
          nowMs: Lw,
          done: Sw,
          openSocial: aw,
          t: Aw
        }), "leave" === hw && (0, Lu.jsx)(pt, {
          className: "Leave",
          text: QL(Aw, `${bK}islandsLeaveConfirm`, {
            island: Dw.baf2IslandName,
            owner: null !== (Pw = null === (Uw = Dw.baf2IslandCoop) || void 0 === Uw ? void 0 : Uw.baf2CoopOwner) && void 0 !== Pw ? Pw : ""
          }),
          ConfirmButton: jj.P,
          confirmLabel: Aw(`${bK}islandsLeaveYes`),
          canConfirm: "enabled" === zw.leave,
          send: () => wt(lw, Dw),
          done: ww => {
            iw(ww, "leave"), null !== ww && dw && nw()
          },
          t: Aw
        }), "unshare" === hw && (0, Lu.jsx)(pt, {
          className: "Unshare",
          text: QL(Aw, `${bK}islandsStopSharingConfirm`, {
            island: Dw.baf2IslandName
          }),
          ConfirmButton: jj.r,
          confirmLabel: Aw(`${bK}islandsStopSharing`),
          canConfirm: "enabled" === zw.unshare,
          send: () => lw.sendIslandEdit(FP, {
            baf2CoopAction: "unshare",
            baf2IslandId: Dw.baf2IslandId
          }),
          done: ww => {
            iw(ww), null !== ww && nw()
          },
          t: Aw
        }), null === hw && !Zw && (0, Lu.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Dw.baf2IslandName,
          children: [ot(zw.switch) && (0, Lu.jsx)(jj.r, {
            disabled: "enabled" !== zw.switch,
            onClick: Ww,
            children: "tryAgain" === zw.switchLabel ? Aw(`${bK}islandsTryAgain`) : ew.switch > 0 ? kw("islandsSwitchIn", ew.switch) : Aw(`${bK}islandsSwitch`)
          }), ot(zw.rename) && (0, Lu.jsx)(jj.g, {
            disabled: "enabled" !== zw.rename,
            onClick: () => {
              Ew("rename")
            },
            children: Aw(`${bK}islandsRename`)
          }), ot(zw.people) && (0, Lu.jsx)(jj.g, {
            disabled: "enabled" !== zw.people,
            onClick: () => {
              Ew("people")
            },
            children: Aw("players" === zw.peopleLabel ? `${bK}islandsPlayersButton` : `${bK}islandsInviteButton`)
          }), ot(zw.unshare) && (0, Lu.jsx)(jj.g, {
            disabled: "enabled" !== zw.unshare,
            onClick: () => {
              Ew("unshare")
            },
            children: Aw(`${bK}islandsStopSharing`)
          }), ot(zw.dismiss) && (0, Lu.jsx)(jj.g, {
            disabled: "enabled" !== zw.dismiss,
            onClick: () => {
              gw(wt(lw, Dw), "dismiss"), dw && nw()
            },
            children: Aw(`${bK}islandsDismiss`)
          }), ot(zw.leave) && (0, Lu.jsx)(jj.T, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== zw.leave,
            onClick: () => {
              Ew("leave")
            },
            children: dw && ew.switch > 0 ? kw("islandsLeaveIn", ew.switch) : Aw(`${bK}islandsLeave`)
          }), ot(zw.delete) && (0, Lu.jsx)(jj.T, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== zw.delete,
            onClick: () => {
              Ew("delete")
            },
            children: ew.change > 0 && zw.deleteWaits ? kw("islandsDeleteIn", ew.change) : Aw(`${bK}islandsDelete`)
          })]
        })]
      })
    }
    const Kt = "buildAFactory2Game:";

    function tt(ww) {
      let {
        invite: Pw,
        actions: Uw,
        full: Dw,
        maxIslands: uw,
        waitSeconds: jw,
        focus: pw,
        focused: ow,
        join: Lw,
        decline: Kw,
        t: tw
      } = ww;
      const [ew, Qw] = (0, Fw.useState)(!1), hw = (0, Fw.useRef)(null);
      HL(ew, hw), (0, Fw.useEffect)((() => {
        var ww;
        pw && (Qw(!0), null === (ww = hw.current) || void 0 === ww || ww.focus(), ow())
      }), [pw, ow]);
      const Ew = function(ww, Pw, Uw, Fw, Dw) {
          return Uw ? {
            join: !1,
            note: {
              key: `${Xo}islandsJoinTooMany`,
              params: {
                max: String(Fw)
              }
            }
          } : ww.baf2InvitePlayers >= Dw ? {
            join: !1,
            note: {
              key: `${Xo}islandsJoinFull`
            }
          } : {
            join: Pw.switch,
            note: null
          }
        }(Pw, Uw, Dw, uw, 10),
        Zw = Pw.baf2InviteIsland,
        gw = Pw.baf2InvitePlayers,
        Ww = () => {
          var ww;
          Qw(!1), null === (ww = hw.current) || void 0 === ww || ww.focus()
        },
        nw = jw > 0 && null === Ew.note ? tw(`${Kt}islandsJoinIn`, {
          time: pu(tw, jw)
        }) : tw(`${Kt}islandsJoin`);
      return (0, Lu.jsxs)("li", {
        ref: hw,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...ew ? lL(Ww) : {},
        children: [(0, Lu.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, Lu.jsx)("strong", {
            className: "Baf2IslandName",
            children: Zw
          })
        }), (0, Lu.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: QL(tw, `${Kt}islandsInvitedBy`, {
            owner: Pw.baf2InviteOwner
          })
        }), (0, Lu.jsx)(BL, {
          tier: Pw.baf2InviteTier,
          t: tw
        }), (0, Lu.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, Lu.jsx)("span", {
            children: 1 === gw ? tw(`${Kt}islandsPlayersCountOne`) : tw(`${Kt}islandsPlayersCount`, {
              count: String(gw)
            })
          })
        }), Ew.note && (0, Lu.jsx)(zL, {
          note: Ew.note,
          t: tw
        }), ew && (0, Lu.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: QL(tw, `${Kt}islandsJoinConfirm`, {
            island: Zw
          })
        }), !ew && (0, Lu.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Zw,
          children: [(0, Lu.jsx)(jj.r, {
            disabled: !Ew.join,
            onClick: () => {
              var ww;
              Qw(!0), null === (ww = hw.current) || void 0 === ww || ww.focus()
            },
            children: nw
          }), (0, Lu.jsx)(jj.g, {
            onClick: Kw,
            children: tw(`${Kt}islandsDecline`)
          })]
        }), ew && (0, Lu.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Lu.jsx)(jj.r, {
            disabled: !Ew.join,
            onClick: Lw,
            children: tw(`${Kt}islandsJoinYes`)
          }), (0, Lu.jsx)(jj.g, {
            onClick: Ww,
            children: tw(`${Kt}islandsCancel`)
          })]
        })]
      })
    }

    function et(ww) {
      let {
        invites: Pw,
        actions: Uw,
        full: Fw,
        maxIslands: Dw,
        waitSeconds: uw,
        focus: jw,
        focused: pw,
        leave: ow,
        declined: Lw,
        t: Kw
      } = ww;
      const tw = Wj();
      return (0, Lu.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, Lu.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Kw(`${Kt}islandsInvitesTitle`)
        }), (0, Lu.jsx)("ul", {
          className: "Baf2IslandCards",
          children: Pw.map((ww => {
            const Pw = ww.baf2InviteId;
            return (0, Lu.jsx)(tt, {
              invite: ww,
              actions: Uw,
              full: Fw,
              maxIslands: Dw,
              waitSeconds: uw,
              focus: jw === Pw,
              focused: pw,
              join: () => {
                tw.send(FP, {
                  baf2CoopAction: "accept",
                  baf2InviteId: Pw
                }), ow()
              },
              decline: () => {
                tw.send(FP, {
                  baf2CoopAction: "decline",
                  baf2InviteId: Pw
                }), Lw(Pw)
              },
              t: Kw
            }, Pw)
          }))
        })]
      })
    }
    const Qt = "buildAFactory2Game:";

    function ht(ww) {
      let {
        cards: Pw,
        activeName: Uw,
        canStart: Dw,
        waitSeconds: uw,
        leave: jw,
        t: pw
      } = ww;
      const ow = Wj(),
        [Lw, Kw] = (0, Fw.useState)(!1),
        [tw, ew] = (0, Fw.useState)(""),
        Qw = (0, Fw.useRef)(null);
      HL(Lw, Qw), (0, Fw.useEffect)((() => {
        var ww;
        Lw && (null === (ww = Qw.current) || void 0 === ww || ww.focus())
      }), [Lw]);
      const hw = FL(Pw),
        Ew = PL(tw),
        Zw = UL(Ew),
        gw = () => {
          Dw && !Zw && (ow.send(UP, {
            baf2IslandsAction: "new",
            baf2IslandName: Ew === hw ? "" : Ew
          }), jw())
        },
        Ww = () => {
          var ww;
          Kw(!1), null === (ww = Qw.current) || void 0 === ww || ww.focus()
        };
      return (0, Lu.jsxs)("li", {
        ref: Qw,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...Lw ? lL(Ww) : {},
        children: [(0, Lu.jsx)("strong", {
          className: "Baf2IslandName",
          children: pw(`${Qt}islandsNewTitle`)
        }), !Lw && (0, Lu.jsx)("p", {
          className: "Baf2IslandStats",
          children: pw(`${Qt}islandsNewNote`)
        }), Lw && (0, Lu.jsxs)(Lu.Fragment, {
          children: [(0, Lu.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: QL(pw, `${Qt}islandsNewConfirm`, {
              name: Uw
            })
          }), (0, Lu.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [pw(`${Qt}islandsNewNameLabel`), (0, Lu.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: tw,
              placeholder: hw,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: dL,
              onChange: ww => {
                ew(ww.target.value)
              },
              ...AL(gw, Ww)
            })]
          }), Zw && (0, Lu.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: pw(`${Qt}islandsNameReserved`)
          })]
        }), (0, Lu.jsxs)("div", {
          className: KD()("Baf2IslandButtons", {
            Stacked: Lw
          }),
          children: [(0, Lu.jsx)(jj.r, {
            disabled: !Dw || Lw && Zw,
            onClick: () => {
              if (!Lw) return ew(hw), void Kw(!0);
              gw()
            },
            children: uw > 0 ? pw(`${Qt}islandsNewIn`, {
              time: pu(pw, uw)
            }) : pw(Lw ? `${Qt}islandsNewConfirmButton` : `${Qt}islandsNew`)
          }), Lw && (0, Lu.jsx)(jj.g, {
            onClick: Ww,
            children: pw(`${Qt}islandsCancel`)
          })]
        })]
      })
    }

    function Et(ww) {
      var Pw, Uw;
      let {
        message: Dw,
        arrivedAtMs: uw,
        close: jw,
        leave: pw,
        openSocial: ow
      } = ww;
      const Lw = Wj(),
        {
          t: Kw
        } = (0, hD.F)(),
        tw = fL(1e3),
        [ew, Qw] = (0, Fw.useState)(null),
        [hw, Ew] = (0, Fw.useState)(new Map),
        [Zw, gw] = (0, Fw.useState)(new Set),
        Ww = Dw.baf2IslandCards,
        nw = function(ww, Pw, Uw, Fw) {
          return (null !== ww && void 0 !== ww ? ww : []).filter((ww => Pw + ww.baf2InviteLeftMs > Uw && !Fw.has(ww.baf2InviteId)))
        }(Dw.baf2IslandsInvites, uw, tw, Zw),
        sw = nw.map((ww => ww.baf2InviteId)).join(" "),
        aw = (0, Fw.useRef)(null),
        Aw = qL(aw);
      ML(), (0, Fw.useEffect)((() => {
        var ww, Pw;
        null !== (ww = aw.current) && void 0 !== ww && ww.contains(document.activeElement) || (null === (Pw = aw.current) || void 0 === Pw || Pw.focus())
      }), [Dw, sw]), (0, Fw.useEffect)((() => {
        Ew((ww => function(ww, Pw, Uw, Fw) {
          const Dw = new Map;
          for (const uw of Pw) {
            const Pw = ww.get(uw.baf2IslandId);
            Pw && (void 0 !== Pw.untilGone || Fw < Pw.answer) && KL(Pw, uw, Uw) && Dw.set(uw.baf2IslandId, Pw)
          }
          return Dw.size === ww.size ? ww : Dw
        }(ww, Dw.baf2IslandCards, Date.now(), Dw.baf2IslandsAnswered)))
      }), [Dw]);
      const lw = wL(uw, Dw.baf2IslandsWaitMs, tw),
        dw = Dw.baf2IslandsBlocked,
        Hw = pL(dw, lw),
        qw = function(ww, Pw) {
          const Uw = pL(ww, 0);
          return {
            switch: Uw.switch ? Pw : 0,
            change: Uw.change ? Pw : 0
          }
        }(dw, lw),
        Mw = Ww.length >= Dw.baf2IslandsMax,
        mw = Ww.length > 0,
        fw = function(ww, Pw, Uw) {
          return ww + Math.max(0, Uw - Pw)
        }(Dw.baf2IslandsNowMs, uw, tw),
        Bw = null !== (Pw = null === (Uw = Ww.find((ww => ww.baf2IslandActive))) || void 0 === Uw ? void 0 : Uw.baf2IslandName) && void 0 !== Pw ? Pw : "",
        zw = function(ww) {
          const Pw = ww.filter(ZL).length;
          return Pw <= 1 && Pw < ww.length
        }(Ww),
        Yw = !0 === Dw.baf2IslandsCoop,
        Sw = function(ww, Pw) {
          const Uw = ww.find((ww => ww.baf2IslandActive)),
            Fw = null === Uw || void 0 === Uw ? void 0 : Uw.baf2IslandCoop;
          return Uw && "member" === (null === Fw || void 0 === Fw ? void 0 : Fw.baf2CoopRole) ? {
            key: `${Xo}islandsKeepOwnMember`,
            names: {
              owner: Fw.baf2CoopOwner,
              island: Uw.baf2IslandName
            }
          } : {
            key: Pw ? `${Xo}islandsKeepOwn` : `${Xo}islandsKeepOwnSolo`
          }
        }(Ww, Yw),
        [iw, kw] = (0, Fw.useState)(null);
      (0, Fw.useEffect)((() => {
        void 0 !== Dw.baf2IslandsFocusInvite && kw(Dw.baf2IslandsFocusInvite)
      }), [Dw]);
      const xw = (0, Fw.useCallback)((() => {
          kw(null)
        }), []),
        Gw = ew ? Ww.find((ww => ww.baf2IslandId === ew.id)) : void 0,
        vw = ew && Gw && "hidden" !== gL(Gw, Hw, zw, Mw, Yw, dw)[ew.mode] ? ew : null;
      return (0, Lu.jsx)(uj.e, {
        close: jw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Lu.jsxs)("section", {
          ref: aw,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Aw ? {
            marginTop: `${Aw.marginTop}px`,
            maxHeight: `${Aw.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, Lu.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Lu.jsxs)("div", {
              children: [(0, Lu.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Kw(`${Qt}islandsTitle`)
              }), mw && (0, Lu.jsx)("p", {
                children: Kw(`${Qt}islandsSubtitle`, {
                  count: String(Ww.length),
                  max: String(Dw.baf2IslandsMax)
                })
              })]
            }), (0, Lu.jsx)(jj.l, {
              ariaLabel: Kw(`${Qt}islandsClose`),
              onClick: jw
            })]
          }), (0, Lu.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== dw && (0, Lu.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: QL(Kw, DL(dw, uL(Ww)), {
                island: Bw
              })
            }), mw && nw.length > 0 && (0, Lu.jsx)(et, {
              invites: nw,
              actions: Hw,
              full: Mw,
              maxIslands: Dw.baf2IslandsMax,
              waitSeconds: qw.switch,
              focus: iw,
              focused: xw,
              leave: pw,
              declined: ww => {
                gw((Pw => new Set(Pw).add(ww)))
              },
              t: Kw
            }), mw && (0, Lu.jsxs)(Lu.Fragment, {
              children: [Mw && (0, Lu.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Kw(`${Qt}islandsFull`, {
                  max: String(Dw.baf2IslandsMax)
                })
              }), (0, Lu.jsx)("p", {
                className: "Baf2IslandsNote",
                children: QL(Kw, Sw.key, Sw.names)
              }), (0, Lu.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [Ww.map((ww => {
                  const Pw = ww.baf2IslandId;
                  return (0, Lu.jsx)(Lt, {
                    card: ww,
                    keepOwn: zw,
                    coopOn: Yw,
                    openSocial: ow,
                    blocked: dw,
                    maxIslands: Dw.baf2IslandsMax,
                    serverNowMs: fw,
                    nowMs: tw,
                    actions: Hw,
                    full: Mw,
                    waits: qw,
                    answered: Dw.baf2IslandsAnswered,
                    mode: (null === vw || void 0 === vw ? void 0 : vw.id) === Pw ? vw.mode : null,
                    setMode: ww => {
                      Qw(null === ww ? null : {
                        id: Pw,
                        mode: ww
                      })
                    },
                    pending: KL(hw.get(Pw), ww, tw),
                    onSent: (Uw, Fw) => {
                      Ew((Dw => {
                        const uw = {
                          atMs: Date.now(),
                          from: ww.baf2IslandName,
                          answer: Uw
                        };
                        return new Map(Dw).set(Pw, Fw ? {
                          ...uw,
                          untilGone: Fw
                        } : uw)
                      }))
                    },
                    leave: pw,
                    switchTo: () => {
                      Lw.send(UP, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: Pw
                      }), pw()
                    },
                    t: Kw
                  }, Pw)
                })), !Mw && (0, Lu.jsx)(ht, {
                  cards: Ww,
                  activeName: Bw,
                  canStart: Hw.change,
                  waitSeconds: qw.change,
                  leave: pw,
                  t: Kw
                })]
              })]
            })]
          })]
        })
      })
    }
    var Zt = Uw(5074);
    const gt = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        tu: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Wt = Object.keys(gt),
      nt = new Set([...Object.keys(vP), ...[...dP.Press.recipes, ...dP["Wire Mill"].recipes].map((ww => ww.output))]),
      st = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      At = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      lt = / Bar$|Alloy$/,
      dt = /Porkchop|Beef|Mutton|Venison|Steak/,
      Ht = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const qt = (0, Fw.memo)((function(ww) {
      let {
        item: Pw,
        name: Uw,
        amount: Fw,
        selected: Dw,
        small: uw,
        onPick: jw
      } = ww;
      return (0, Lu.jsxs)("button", {
        type: "button",
        className: KD()("Baf2TermTile", {
          On: Dw,
          Small: uw
        }),
        "aria-label": `${Uw}: ${Fw}`,
        "aria-pressed": Dw,
        onClick: () => {
          jw(Pw)
        },
        children: [(0, Lu.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, Lu.jsx)(ZD.e, {
            itemName: Pw,
            amount: 0
          })
        }), (0, Lu.jsx)("span", {
          className: "Baf2TermCount",
          children: uu(Fw, 1e4)
        }), !uw && (0, Lu.jsx)("span", {
          className: "Baf2TermName",
          children: Uw
        })]
      })
    }));

    function Mt(ww) {
      let {
        store: Pw,
        close: Uw,
        send: Dw
      } = ww;
      const {
        t: uw
      } = (0, hD.F)(), {
        isTouchScreen: jw
      } = (0, uD.p)(["isTouchScreen"]);
      ! function(ww) {
        const [Pw, Uw] = (0, Fw.useState)(ww.version);
        (0, Fw.useEffect)((() => (Uw(ww.version), ww.subscribe((() => {
          Uw(ww.version)
        })))), [ww])
      }(Pw);
      const [pw, ow] = (0, Fw.useState)("all"), [Lw, Kw] = (0, Fw.useState)(!1), [tw, ew] = (0, Fw.useState)(""), [Qw, hw] = (0, Fw.useState)(""), [Ew, Zw] = (0, Fw.useState)(null), [gw, Ww] = (0, Fw.useState)(!1), [nw, sw, aw] = function() {
        const ww = (0, Fw.useRef)(null),
          [Pw, Uw] = (0, Fw.useState)(!1),
          Dw = () => {
            const Pw = ww.current;
            Uw(null !== Pw && Pw.scrollLeft + Pw.clientWidth < Pw.scrollWidth - 1)
          };
        return (0, Fw.useEffect)(Dw), (0, Fw.useEffect)((() => {
          const Pw = ww.current;
          if (!Pw) return;
          const Uw = new ResizeObserver(Dw);
          return Uw.observe(Pw), () => {
            Uw.disconnect()
          }
        }), []), [ww, Pw, Dw]
      }(), Aw = (0, Fw.useMemo)((() => new Map), [uw]), lw = ww => {
        let Pw = Aw.get(ww);
        return void 0 === Pw && (Pw = function(ww, Pw) {
          const Uw = /^(.+) \((.+)\)$/.exec(ww);
          return Uw ? Pw(Uw[2], Uw[1]) : ww
        }((0, OD.e)(uw, ww), ((ww, Pw) => uw("buildAFactory2Game:terminalTileKind", {
          kind: ww,
          base: Pw
        }))), Aw.set(ww, Pw)), Pw
      }, dw = Pw.isReadOnly(), Hw = gw && !dw, qw = Pw.recent(), Mw = Pw.items(), mw = Qw.trim().toLowerCase(), fw = Hw ? Pw.heldItems(Ew) : ("recent" === pw ? qw : Mw).filter((ww => {
        const Pw = lw(ww);
        return ("all" === pw || "recent" === pw || function(ww) {
          return ND(ww) ? "farm" : st.test(ww) ? "nuclear" : lt.test(ww) ? "bars" : dt.test(ww) ? "farm" : At.test(ww) ? "tu" : nt.has(ww) ? "parts" : Ht.test(ww) ? "farm" : "other"
        }(ww) === pw) && ("" === mw || Pw.toLowerCase().includes(mw)) && ("" === tw || Pw.toUpperCase().startsWith(tw))
      })), Bw = new Set(Mw.map((ww => lw(ww).charAt(0).toUpperCase()))), zw = ww => Hw ? Pw.heldAmount(ww) : Pw.amount(ww), Yw = !Hw && "recent" !== pw && qw.length > 0, Sw = function(ww, Pw) {
        return null !== ww && Pw.includes(ww) ? ww : null
      }(Ew, Yw ? [...fw, ...qw] : fw), iw = null === Sw ? 0 : Pw.amount(Sw), kw = null === Sw ? 0 : zw(Sw), xw = (0, Fw.useCallback)((ww => {
        Zw((Pw => Pw === ww ? null : ww))
      }), []), Gw = ww => kw > 0 || Hw && null === Sw && "fill" === ww && fw.length > 0, vw = Hw ? [
        ["one", uw("buildAFactory2Game:terminalStoreOne")],
        ["stack", uw("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", uw(null === Sw ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", uw("buildAFactory2Game:terminalTakeOne")],
        ["stack", uw("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", uw("buildAFactory2Game:terminalFill")]
      ], Cw = Hw ? uw("buildAFactory2Game:terminalStoreEmpty") : "" !== tw ? uw("buildAFactory2Game:terminalEmptyLetter", {
        letter: tw
      }) : "" !== mw ? uw("buildAFactory2Game:terminalEmptySearch", {
        query: Qw
      }) : uw("buildAFactory2Game:terminalEmpty");
      return (0, Lu.jsx)(uj.e, {
        close: Uw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, Lu.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, Lu.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Lu.jsxs)("div", {
              children: [(0, Lu.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: uw(Pw.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, Lu.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, Lu.jsx)("span", {
                  className: KD()({
                    Off: Hw
                  }),
                  children: uw("buildAFactory2Game:terminalSubtitle", {
                    count: String(Pw.siloCount())
                  })
                }), !dw && (0, Lu.jsx)("span", {
                  className: KD()({
                    Off: !Hw
                  }),
                  children: uw("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !dw && (0, Lu.jsx)(Zt.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: uw("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: uw("buildAFactory2Game:terminalModeStore")
              }],
              value: Hw ? "store" : "take",
              onChange: ww => {
                Ww("store" === ww), Zw(null)
              },
              ariaLabel: uw("buildAFactory2Game:terminalModes")
            }), (0, Lu.jsx)(jj.l, {
              onClick: Uw
            })]
          }), (0, Lu.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, Lu.jsxs)("div", {
              className: KD()("Baf2TermTools", {
                Hidden: Hw
              }),
              children: [(0, Lu.jsx)("div", {
                ref: nw,
                className: KD()("Baf2TermChips", {
                  MoreRight: sw
                }),
                onScroll: aw,
                children: Lw ? (0, Lu.jsxs)(Lu.Fragment, {
                  children: [(0, Lu.jsx)("button", {
                    type: "button",
                    "aria-label": uw("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Kw(!1), ew("")
                    },
                    children: "\u2190"
                  }), [...Bw].sort().map((ww => (0, Lu.jsx)("button", {
                    type: "button",
                    className: KD()({
                      On: tw === ww
                    }),
                    onClick: () => {
                      ew(tw === ww ? "" : ww)
                    },
                    children: ww
                  }, ww)))]
                }) : (0, Lu.jsxs)(Lu.Fragment, {
                  children: [(0, Lu.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Kw(!0)
                    },
                    children: uw("buildAFactory2Game:terminalLetters")
                  }), Wt.map((ww => (0, Lu.jsx)("button", {
                    type: "button",
                    className: KD()({
                      On: pw === ww
                    }),
                    onClick: () => {
                      ow(ww)
                    },
                    children: uw(gt[ww])
                  }, ww)))]
                })
              }), !jw && (0, Lu.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Qw,
                placeholder: uw("buildAFactory2Game:terminalSearch"),
                "aria-label": uw("buildAFactory2Game:terminalSearch"),
                onChange: ww => {
                  hw(ww.target.value)
                },
                onKeyDown: ww => {
                  ww.stopPropagation()
                }
              }), (0, Lu.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": uw("buildAFactory2Game:terminalResort"),
                title: uw("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  Pw.resort()
                },
                children: "\u21c5"
              })]
            }), Yw && (0, Lu.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, Lu.jsx)("span", {
                children: uw(gt.recent)
              }), qw.map((ww => (0, Lu.jsx)(qt, {
                item: ww,
                name: lw(ww),
                amount: Pw.amount(ww),
                selected: Sw === ww,
                small: !0,
                onPick: xw
              }, ww)))]
            }), (0, Lu.jsx)("div", {
              className: "Baf2TermTiles",
              children: fw.length > 0 ? fw.map((ww => (0, Lu.jsx)(qt, {
                item: ww,
                name: lw(ww),
                amount: zw(ww),
                selected: Sw === ww,
                onPick: xw
              }, ww))) : (0, Lu.jsx)("p", {
                className: "Baf2TermEmpty",
                children: Cw
              })
            }), (0, Lu.jsxs)("div", {
              className: KD()("Baf2TermActions", {
                Hidden: Hw && 0 === fw.length
              }),
              children: [(0, Lu.jsx)("span", {
                className: "Baf2TermPicked",
                children: dw ? (0, Lu.jsxs)(Lu.Fragment, {
                  children: [null !== Sw && iw > 0 ? lw(Sw) : uw("buildAFactory2Game:terminalVisiting"), (0, Lu.jsx)("small", {
                    children: uw("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== Sw ? (0, Lu.jsxs)(Lu.Fragment, {
                  children: [lw(Sw), (0, Lu.jsx)("small", {
                    children: uw("buildAFactory2Game:terminalStored", {
                      amount: iw.toLocaleString()
                    })
                  })]
                }) : uw(Hw ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !dw && vw.map((ww => {
                let [Uw, Fw] = ww;
                const uw = "fill" === Uw ? jj.n : jj.g;
                return (0, Lu.jsx)(uw, {
                  className: "Baf2TermTake",
                  disabled: !Gw(Uw),
                  onClick: () => {
                    (ww => {
                      Gw(ww) && Dw(null === Sw ? Pw.putAll() : Hw ? Pw.put(ww, Sw) : Pw.take(ww, Sw))
                    })(Uw)
                  },
                  children: Fw
                }, Uw)
              }))]
            })]
          })]
        })
      })
    }

    function mt(ww) {
      let {
        kind: Pw,
        icon: Uw,
        label: Fw,
        number: Dw,
        preview: uw,
        note: jw,
        tone: pw = null,
        share: ow,
        onExplain: Lw
      } = ww;
      return (0, Lu.jsxs)("button", {
        type: "button",
        className: KD()("NxLane", Pw, {
          Warn: "warn" === pw,
          Danger: "danger" === pw
        }),
        onClick: Lw,
        children: [(0, Lu.jsxs)("span", {
          className: "NxLaneHead",
          children: [Uw, (0, Lu.jsx)("span", {
            className: "NxLaneLabel",
            children: Fw
          })]
        }), (0, Lu.jsxs)("span", {
          className: "NxLaneNum",
          children: [Dw, uw && (0, Lu.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", uw]
          })]
        }), (0, Lu.jsx)("span", {
          className: "NxLaneNote",
          children: jw
        }), void 0 !== ow && (0, Lu.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, ow)) + "%"
          }
        })]
      })
    }

    function ft(ww) {
      let {
        kind: Pw,
        step: Uw,
        short: Fw,
        planned: Dw
      } = ww;
      return (0, Lu.jsx)("i", {
        className: KD()("NxPipe", Pw, `Step${Uw}`, {
          Short: Fw,
          Planned: Dw
        }),
        "aria-hidden": "true"
      })
    }

    function Bt(ww) {
      let {
        max: Pw,
        bands: Uw,
        ticks: Fw,
        now: Dw,
        settle: uw,
        settleTone: jw,
        onExplain: pw
      } = ww;
      const ow = ww => Math.max(0, Math.min(Pw, ww)) / Pw * 100 + "%";
      let Lw = 0;
      return (0, Lu.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: pw,
        children: [(0, Lu.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [Uw.map((ww => {
            const Pw = {
              bottom: ow(Lw),
              height: `calc(${ow(ww.upTo)} - ${ow(Lw)})`
            };
            return Lw = ww.upTo, (0, Lu.jsx)("i", {
              className: KD()("NxGaugeBand", ww.kind),
              style: Pw
            }, ww.kind)
          })), null !== Dw && (0, Lu.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: ow(Dw)
            }
          }), void 0 !== uw && null !== uw && (0, Lu.jsx)("i", {
            className: KD()("NxGaugeSettle", {
              Bad: "bad" === jw
            }),
            style: {
              bottom: ow(uw)
            }
          })]
        }), (0, Lu.jsx)("span", {
          className: "NxGaugeTicks",
          children: Fw.map((ww => (0, Lu.jsx)("small", {
            style: {
              bottom: ow(ww)
            },
            children: ww
          }, ww)))
        })]
      })
    }

    function zt(ww) {
      const [Pw, Uw] = (0, Fw.useState)(null), [Dw, uw] = (0, Fw.useState)((() => {
        try {
          return null === window.localStorage.getItem(ww)
        } catch {
          return !1
        }
      })), jw = (0, Fw.useRef)(null);
      (0, Fw.useEffect)((() => () => {
        null !== jw.current && clearTimeout(jw.current)
      }), []);
      const pw = (0, Fw.useCallback)((Pw => {
          Uw(Pw), uw(!1);
          try {
            window.localStorage.setItem(ww, "1")
          } catch {}
          null !== jw.current && clearTimeout(jw.current), jw.current = setTimeout((() => {
            jw.current = null, Uw(null)
          }), 5e3)
        }), [ww]),
        ow = (0, Fw.useCallback)(((Pw, Uw) => {
          const Fw = `${ww}:${Pw}`;
          try {
            if (null !== window.localStorage.getItem(Fw)) return;
            window.localStorage.setItem(Fw, "1")
          } catch {
            return
          }
          pw(Uw)
        }), [pw, ww]);
      return {
        explained: Pw,
        hinting: Dw,
        explain: pw,
        explainOnce: ow
      }
    }

    function Yt(ww) {
      let {
        text: Pw,
        tone: Uw,
        explained: Fw
      } = ww;
      return (0, Lu.jsxs)("p", {
        className: KD()("NxStatus", null === Fw ? Uw : "Explain"),
        "aria-live": "polite",
        children: [null !== Fw && (0, Lu.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== Fw && void 0 !== Fw ? Fw : Pw]
      })
    }
    const St = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function it(ww, Pw) {
      const Uw = Number(ww[Pw]);
      return 1 === Uw || 2 === Uw || 3 === Uw ? Uw : 0
    }

    function kt(ww) {
      return !!Uo("reactor", ww.baf2RxNeed) || void 0 !== ww.baf2RxLayout && ww.baf2RxNeed.some((ww => {
        let [Pw, Uw] = ww;
        return Uw > 0 && St.includes(Pw)
      }))
    }
    const xt = "buildAFactory2Game:";

    function Gt(ww) {
      let {
        status: Pw,
        store: Uw,
        busy: Fw
      } = ww;
      const {
        t: Dw
      } = (0, hD.F)();
      return function(ww) {
        return 0 !== (ww.baf2RxFlags & kw) && (!ww.baf2RxFormed || void 0 !== ww.baf2RxLayout)
      }(Pw) ? (0, Lu.jsx)(jj.n, {
        disabled: !kt(Pw) || Fw,
        onClick: () => {
          Uw.tap("fill", (() => {
            Uw.send("fill")
          }))
        },
        children: Dw(void 0 !== Pw.baf2RxLayout ? `${xt}rxFillLayout` : `${xt}rxFill`)
      }) : null
    }

    function vt(ww) {
      let {
        status: Pw,
        store: Uw,
        readOnly: Dw,
        bare: uw = !1
      } = ww;
      const {
        t: jw
      } = (0, hD.F)(), pw = Pw.baf2RxLayout, [ow, Lw, Kw] = Pw.baf2RxDims, tw = (0, Fw.useMemo)((() => {
        if (void 0 === pw) return 0;
        const ww = Uint8Array.from(pw, ((ww, Pw) => it(pw, Pw)));
        return Yp([ow - 2, Lw - 2, Kw - 2], ww).max
      }), [pw, ow, Lw, Kw]);
      return void 0 === pw ? null : (0, Lu.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!uw && (0, Lu.jsx)("span", {
          className: "Baf2RxHint",
          children: jw(`${xt}rxLayoutLine`, {
            amount: Lo(tw)
          })
        }), !Dw && (0, Lu.jsx)(jj.g, {
          onClick: () => {
            Uw.send("layout", 0)
          },
          children: jw(`${xt}rxLayoutHide`)
        })]
      })
    }
    const Ct = "buildAFactory2Game:",
      yt = {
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

    function Rt(ww) {
      let {
        id: Pw,
        title: Uw,
        body: Fw,
        bodyParams: Dw,
        yes: uw,
        cancel: jw,
        confirm: pw
      } = ww;
      const {
        t: ow
      } = (0, hD.F)();
      return (0, Lu.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": Pw,
        children: [(0, Lu.jsx)("h3", {
          id: Pw,
          children: ow(Uw)
        }), (0, Lu.jsx)("p", {
          children: ow(Fw, Dw)
        }), (0, Lu.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, Lu.jsx)(jj.k, {
            onClick: jw,
            children: ow(`${Ct}rxCancel`)
          }), (0, Lu.jsx)(jj.P, {
            onClick: pw,
            children: ow(uw)
          })]
        })]
      })
    }

    function Ot(ww) {
      const [Pw, Uw] = (0, Fw.useState)((() => ww.get()));
      return (0, Fw.useEffect)((() => (Uw(ww.get()), ww.subscribe((() => {
        Uw(ww.get())
      })))), [ww]), Pw
    }

    function ct(ww) {
      let {
        kind: Pw,
        cap: Uw,
        busy: Dw = !1,
        whyNot: uw = null,
        apart: jw
      } = ww;
      const {
        t: pw
      } = (0, hD.F)(), [ow, Lw] = (0, Fw.useState)(!1), Kw = null !== uw, tw = (0, Fw.useRef)(null);
      if ((0, Fw.useEffect)((() => {
          Kw && Lw(!1)
        }), [Kw]), (0, Fw.useLayoutEffect)((() => {
          var ww;
          const Pw = null === (ww = tw.current) || void 0 === ww ? void 0 : ww.firstElementChild;
          Kw ? null === Pw || void 0 === Pw || Pw.setAttribute("aria-disabled", "true") : Dw || null === Pw || void 0 === Pw || Pw.removeAttribute("aria-disabled")
        })), !ow || Kw) return (0, Lu.jsx)("span", {
        ref: tw,
        className: "Baf2RxApartWrap",
        children: (0, Lu.jsx)(jj.k, {
          disabled: Dw,
          className: KD()({
            Baf2RxNotYet: Kw
          }),
          onClick: () => {
            uw ? uw() : Lw(!0)
          },
          children: pw(`${Ct}rxApart`)
        })
      });
      const ew = "battery" === Pw,
        Qw = void 0 === Uw ? `${Ct}batApartConfirmBodyPlan` : `${Ct}batApartConfirmBody`;
      return (0, Lu.jsx)(Rt, {
        id: `baf2ApartTitle_${Pw}`,
        title: ew ? `${Ct}batApartConfirmTitle` : `${Ct}rxApartConfirmTitle`,
        body: ew ? Qw : `${Ct}rxApartConfirmBody`,
        bodyParams: void 0 === Uw ? void 0 : {
          cap: Uw
        },
        yes: `${Ct}rxApart`,
        cancel: () => {
          Lw(!1)
        },
        confirm: () => {
          Lw(!1), jw()
        }
      })
    }

    function Tt(ww) {
      let {
        mood: Pw,
        big: Uw
      } = ww;
      const Fw = yt[Pw],
        Dw = [];
      return Fw.rows.forEach(((ww, Pw) => {
        for (let Uw = 0; Uw < ww.length; Uw++) "." !== ww[Uw] && Dw.push((0, Lu.jsx)("rect", {
          x: Uw + 1,
          y: Pw + 1,
          width: 1,
          height: 1,
          fill: "w" === ww[Uw] ? "#8fd3ff" : Fw.colour
        }, `${Uw},${Pw}`))
      })), (0, Lu.jsxs)("svg", {
        className: KD()("Baf2RxFace", {
          Big: Uw,
          Alarm: "alarm" === Pw
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, Lu.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, Lu.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), Dw]
      })
    }

    function Jt(ww) {
      return Du(ww, "+").replace("+", "")
    }

    function Vt(ww) {
      let {
        kind: Pw,
        dims: Uw,
        cap: Fw,
        disabled: Dw,
        compact: uw,
        resize: jw
      } = ww;
      const {
        t: pw
      } = (0, hD.F)(), {
        min: ow,
        max: Lw
      } = fU(Pw), Kw = Math.min(Fw, Lw), tw = [`${Ct}rxWide`, `${Ct}rxTall`, `${Ct}rxDeep`], ew = {
        w: String(Uw[0]),
        h: String(Uw[1]),
        d: String(Uw[2]),
        blocks: String(oo(Pw, Uw))
      };
      return (0, Lu.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, Lu.jsx)("div", {
          className: "Baf2RxSteppers",
          children: Uw.map(((ww, Pw) => {
            const uw = Fw => {
                const Dw = [Uw[0], Uw[1], Uw[2]];
                Dw[Pw] = ww + Fw, jw(Dw)
              },
              ew = ww >= Kw;
            return (0, Lu.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, Lu.jsx)("button", {
                type: "button",
                "aria-label": pw(`${Ct}rxSmaller`),
                disabled: Dw || ww <= ow,
                onClick: () => {
                  uw(-1)
                },
                children: "\u2212"
              }), (0, Lu.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [ww, (0, Lu.jsx)("small", {
                  children: pw(tw[Pw])
                })]
              }), (0, Lu.jsx)("button", {
                type: "button",
                "aria-label": pw(`${Ct}rxBigger`),
                disabled: Dw || ew,
                onClick: () => {
                  uw(1)
                },
                children: ew && Fw < Lw ? "\ud83d\udd12" : "+"
              })]
            }, tw[Pw])
          }))
        }), !uw && (0, Lu.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === Pw ? pw(`${Ct}rxSizeLine`, {
            ...ew,
            water: String(po(Uw))
          }) : pw(`${Ct}batSizeLine`, ew)
        })]
      })
    }

    function rt(ww) {
      let {
        on: Pw,
        label: Uw,
        disabled: Fw,
        locked: Dw,
        pending: uw,
        toggle: jw
      } = ww;
      return (0, Lu.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": Pw,
        disabled: Fw,
        "aria-disabled": Dw || void 0,
        className: KD()("Baf2RxSwitch", {
          On: Pw,
          Locked: Dw,
          Pending: uw
        }),
        onClick: jw,
        children: [(0, Lu.jsx)("span", {
          className: "Baf2RxKnob"
        }), Uw]
      })
    }
    const It = "buildAFactory2Game:",
      Xt = .95;

    function Nt(ww, Pw) {
      return 0 !== (ww.baf2RxFlags & Pw)
    }

    function bt(ww) {
      return "cryo" === ww ? jP.l : jP.o
    }

    function we(ww) {
      var Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw;
      return ww.baf2RxCryo ? {
        pe: "cryo",
        usePerS: null !== (Dw = ww.baf2RxCryoUse) && void 0 !== Dw ? Dw : 0,
        needPerS: null !== (uw = ww.baf2RxCryoNeed) && void 0 !== uw ? uw : 0,
        inPerS: null !== (jw = ww.baf2RxCryoIn) && void 0 !== jw ? jw : 0,
        stored: null !== (pw = ww.baf2RxCryoStored) && void 0 !== pw ? pw : 0,
        makersShort: null !== (ow = ww.baf2RxMixersShort) && void 0 !== ow ? ow : 0,
        waterBeside: null !== (Lw = ww.baf2RxWaterUse) && void 0 !== Lw ? Lw : 0,
        pct: ww.baf2RxWater
      } : {
        pe: "water",
        usePerS: null !== (Pw = ww.baf2RxWaterUse) && void 0 !== Pw ? Pw : 0,
        needPerS: null !== (Uw = ww.baf2RxWaterNeed) && void 0 !== Uw ? Uw : 0,
        inPerS: ww.baf2RxWaterIn,
        stored: ww.baf2RxWaterStored,
        makersShort: null !== (Fw = ww.baf2RxCondensersShort) && void 0 !== Fw ? Fw : 0,
        waterBeside: 0,
        pct: ww.baf2RxWater
      }
    }

    function Pe(ww) {
      const Pw = "running" === ww.baf2RxState || "idle" === ww.baf2RxState;
      return ww.baf2RxFormed && ww.baf2RxTarget !== ww.baf2RxThrottle && Pw ? Ue(ww, ww.baf2RxTarget) : null
    }

    function Ue(ww, Pw) {
      const [Uw, Fw, Dw, , , , uw, , jw] = ww.baf2RxStats, pw = Nt(ww, Sw), ow = we(ww), Lw = ow.pct / 100, {
        gen: Kw,
        out: tw,
        load: ew
      } = function(ww, Pw, Uw, Fw) {
        const Dw = Uw ? Hp : 1,
          uw = Math.min(ww.fuelHeat * Dw * Math.max(0, Math.min(1, Pw)), ww.size * Dw);
        return {
          gen: uw,
          out: uw,
          load: cp(uw, ww.cooling, Fw)
        }
      }({
        fuelHeat: Uw,
        cooling: Fw,
        size: Dw
      }, Pw / 100, pw, Lw), Qw = Jp(uw || zp(...ww.baf2RxDims)), hw = ww.baf2RxHeat, Ew = Math.abs(ew - hw), Zw = function(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jP.o;
        const uw = Uw ? Hp : 1,
          jw = Math.min(ww.fuelHeat * uw * Pw / 100, ww.size * uw),
          pw = jw,
          ow = ww.fuelHeat * uw,
          Lw = ww.cooling * Op(Fw.pct / 100),
          Kw = ow > 0 && Lw < ww.size * uw ? Math.floor(100 * Lw / ow) : 100,
          tw = jw * Dw - Fw.inPerS;
        return {
          out: pw,
          hotAbove: Kw >= 100 ? null : Math.max(0, Kw),
          waterSecs: Fw.pct >= 100 && tw > 1e-6 ? Math.max(0, Fw.stored) / tw : null
        }
      }({
        fuelHeat: Uw,
        cooling: Fw,
        size: Dw
      }, Pw, pw, {
        pct: ow.pct,
        inPerS: ow.inPerS,
        stored: ow.stored
      }, bt(ow.pe));
      return {
        pct: Pw,
        out: tw,
        coolPerS: Kw * bt(ow.pe),
        pelletsPerMin: jw > 0 ? tw / jw * 60 : 0,
        settle: ew,
        settleS: Ew > 2 ? Qw * Math.log(Ew / 2) : 0,
        overheatS: ew > 100 && hw < 100 ? Qw * Math.log((ew - hw) / (ew - 100)) : null,
        hotAbove: Zw.hotAbove,
        coolantSecs: Zw.waterSecs
      }
    }

    function Fe(ww) {
      return ww.baf2RxThrottle <= 0 && "running" !== ww.baf2RxState ? 0 : Ue(ww, ww.baf2RxTarget).pelletsPerMin / 60
    }

    function De(ww, Pw) {
      if (ww <= 0 || Pw <= 0) return 0;
      const Uw = ww / Pw;
      return Uw < .25 ? 1 : Uw < .5 ? 2 : Uw < .8 ? 3 : 4
    }

    function ue(ww, Pw) {
      const Uw = {};
      for (const [Fw, Dw] of Object.entries(Pw.params)) Uw[Fw] = "time" === Fw ? pu(ww, Dw) : "amount" === Fw ? Lo(Dw) : String(Math.round(Dw));
      return ww(Pw.key, Uw)
    }

    function je(ww, Pw) {
      return {
        key: `${It}${ww}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: Pw
      }
    }

    function pe(ww) {
      var Pw;
      const Uw = Nt(ww, Sw),
        Fw = "running" === ww.baf2RxState,
        Dw = Xp(ww),
        uw = ww.baf2RxHeat;
      var jw;
      if (Fw && uw > lp) return {
        key: null !== (jw = Dw.fix) && void 0 !== jw ? jw : `${It}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const pw = Fw ? Ue(ww, ww.baf2RxTarget).coolantSecs : null,
        ow = "cryo" === we(ww).pe;
      if (null !== pw && pw >= 1 && pw <= 30) return je(ow ? "rxWarnCryo" : "rxWarnWater", "bad");
      const Lw = fp(zp(...ww.baf2RxDims)).waste,
        Kw = Fw ? Fo(ww, Lw, Fe(ww)).fullInS : null;
      if (null !== Kw && Kw <= 120 && ww.baf2RxWaste >= .5 * Lw) return je("rxWarnWaste", "warn");
      if (null !== pw && pw >= 1) return je(ow ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: pw
      });
      const tw = "noWater" === ww.baf2RxState && uw > lp;
      if (ww.baf2RxDamage >= 1 && !tw) return je("rxDamagedHeals", "warn", {
        pct: ww.baf2RxDamage
      });
      if (ww.baf2RxCryoCut) return je("rxFix_cryoCut", "warn");
      const ew = we(ww);
      if ("noWater" === ww.baf2RxState && "cryo" === ew.pe) return je("noWater" === ww.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Qw = Dw.fix === `${It}rxFix_scramCool` || "idle" === ww.baf2RxState && ww.baf2RxTarget <= 0;
      if (Qw && ww.baf2RxFuel <= 0) return je("rxFix_noFuel", "warn");
      if (Qw && ww.baf2RxWaterIn <= 0 && (null !== (Pw = ww.baf2RxCryoIn) && void 0 !== Pw ? Pw : 0) <= 0) return je("rxFix_noWater", "warn");
      const hw = Dw.fix === `${It}rxFix_scramCool` ? bp(ww) : null;
      if (null !== hw) return {
        key: hw.key,
        params: {
          amount: hw.amount
        },
        tone: "info"
      };
      if ("running" !== ww.baf2RxState && "idle" !== ww.baf2RxState && null !== Dw.fix) return {
        key: Dw.fix,
        params: {},
        tone: "scram" === ww.baf2RxState ? "info" : tw ? "bad" : "warn"
      };
      var Ew;
      if ("idle" === ww.baf2RxState && ww.baf2RxTarget <= 0) return {
        key: null !== (Ew = Dw.fix) && void 0 !== Ew ? Ew : `${It}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Zw = ww.baf2RxCryoStarved;
      if ("cryo" === ew.pe && Zw && ew.needPerS > 0 && ew.usePerS < Xt * ew.needPerS) return je("noWater" === Zw ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const gw = "cryo" === ew.pe,
        Ww = ew.needPerS > 0 && ew.usePerS < Xt * ew.needPerS;
      if (gw ? Ww || ew.makersShort > 0 && ew.pct < 100 : ew.pct < 100) {
        const Pw = gw && Ww ? Math.floor(100 * ew.usePerS / ew.needPerS) : Math.min(100, ew.pct);
        if (ew.makersShort > 0) {
          return je(`${gw?"rxCryoShortLine":"rxWaterShortLine"}${1===ew.makersShort?"One":""}${!gw&&ww.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: Pw,
            count: ew.makersShort
          })
        }
        return je(gw ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: Pw
        })
      }
      const nw = function(ww) {
        const [Pw, Uw, Fw] = ww.baf2RxStats, Dw = we(ww), uw = Tp({
          fuelHeat: Pw,
          cooling: Uw,
          size: Fw
        }, "cryo" === Dw.pe ? jP.f : 1, !0);
        return Math.max(0, uw * bt(Dw.pe) - Dw.inPerS)
      }(ww);
      if (Uw && nw > 0) return je("cryo" === ew.pe ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(nw)
      });
      if (uw >= yp) return je("rxHotLine", "warn");
      const sw = Ue(ww, ww.baf2RxTarget);
      var aw;
      if (null !== sw.overheatS) return je("rxWillOverheat", "bad", {
        pct: ww.baf2RxTarget,
        time: sw.overheatS,
        safe: null !== (aw = sw.hotAbove) && void 0 !== aw ? aw : 100
      });
      if (Math.abs(sw.settle - uw) >= 3) return je("rxSettling", "info", {
        pct: ww.baf2RxTarget,
        heat: Math.round(sw.settle),
        time: sw.settleS
      });
      const Aw = bp(ww);
      if (null !== Aw) return {
        key: Aw.key,
        params: {
          amount: Aw.amount
        },
        tone: "info"
      };
      const lw = function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== Pw && ("running" !== Pw || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === ww.rods ? `${Vp}rxLimitNoRods` : `${Vp}rxLimit_${Cp(ww)}`
      }({
        rods: ww.baf2RxStats[3],
        ...Np(ww)
      }, ww.baf2RxState, ww.baf2RxOut >= Xt * ww.baf2RxMaxNow, !1);
      if (lw === `${It}rxLimit_size`) {
        const [Pw, , Uw, Fw] = ww.baf2RxStats, Dw = Fw > 0 && Pw > 0 ? Math.ceil(Uw / (Pw / Fw) - 1e-9) : Fw, uw = ww.baf2RxDims.every((ww => ww >= fU("reactor").max));
        if (Dw < Fw) return je(uw ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: Dw,
          have: Fw
        });
        if (uw) return je("rxLimit_sizeMax", "info")
      }
      return null !== lw ? {
        key: lw,
        params: {},
        tone: "info"
      } : je("rxSteady", "ok", {
        pct: ww.baf2RxTarget
      })
    }

    function oe(ww) {
      var Pw;
      if (ww.melted) return je("rxMeltedBody", "bad");
      if (-1 === ww.bad) return je("rxFix_noRoom", "warn");
      if (ww.bad > 0) return je(1 === ww.bad ? "rxBadOne" : "rxBad", "warn", {
        count: ww.bad
      });
      if (ww.left > 0) {
        const Pw = 1 === ww.left ? "One" : "";
        return je(ww.canFill ? `rxPlanLeft${Pw}` : `rxPlanLeftNoFill${Pw}`, "info", {
          count: ww.left
        })
      }
      if (0 === ww.rods) return je("rxLimitNoRods", "warn");
      const Uw = null !== (Pw = ww.idle) && void 0 !== Pw ? Pw : 0;
      return Uw > 0 ? je(1 === Uw ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: Uw
      }) : je("rxPlanReady", "ok")
    }

    function Le(ww) {
      return Math.floor(Math.max(0, ww[1] - 1) / 2)
    }

    function Ke(ww) {
      if (ww >= ip && ww < kp) {
        const Pw = ww - ip;
        return {
          key: 0 === Pw ? `${It}rxWhy_rodAlone` : 1 === Pw ? `${It}rxWhy_rodOne` : `${It}rxWhy_rod`,
          params: {
            count: String(Pw),
            heat: String(Ep * (1 + Zp * Pw))
          }
        }
      }
      return ww === kp ? {
        key: `${It}rxWhy_channel`,
        params: {
          amount: String(Wp)
        }
      } : ww === xp ? {
        key: `${It}rxWhy_deadChannel`,
        params: {}
      } : ww === Gp ? {
        key: `${It}rxWhy_graphite`,
        params: {}
      } : {
        key: `${It}rxWhy_core`,
        params: {}
      }
    }
    const te = "buildAFactory2Game:";

    function ee(ww, Pw) {
      return 0 !== (ww.baf2RxFlags & Pw)
    }

    function Qe(ww) {
      let {
        status: Pw,
        pending: Uw,
        store: Fw,
        explain: Dw
      } = ww;
      const {
        t: uw
      } = (0, hD.F)(), jw = ee(Pw, Yw), pw = Pw.baf2RxTarget, ow = Pw.baf2RxThrottle, Lw = function(ww) {
        return {
          press: () => {
            ww.throttlePress()
          },
          drag: Pw => {
            ww.throttleDrag(Pw)
          },
          release: () => {
            ww.throttleRelease()
          }
        }
      }(Fw), Kw = null === (tw = Ue(Pw, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, tw - 10),
        red: tw
      };
      var tw;
      return (0, Lu.jsxs)("div", {
        className: KD()("Baf2RxThrottle", {
          Off: jw
        }),
        onClick: () => {
          jw && Dw(`${te}rxWhy_startFirst`)
        },
        children: [(0, Lu.jsx)("span", {
          className: "HideNarrow",
          children: uw(`${te}rxThrottle`)
        }), (0, Lu.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, Lu.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: pw,
            disabled: jw,
            style: jw ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": uw(`${te}rxThrottle`),
            onPointerDown: () => {
              Lw.press();
              const ww = () => {
                window.removeEventListener("pointerup", ww), window.removeEventListener("pointercancel", ww), Lw.release()
              };
              window.addEventListener("pointerup", ww), window.addEventListener("pointercancel", ww)
            },
            onKeyUp: Lw.release,
            onChange: ww => {
              Lw.drag(Number(ww.target.value))
            }
          }), (0, Lu.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Kw.amber}%, #ffb020 ${Kw.amber}% ${Kw.red}%, #ff3b30 ${Kw.red}%)`
            },
            "aria-hidden": "true"
          }), (0, Lu.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${ow}% + ${8*(1-ow/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, Lu.jsxs)("b", {
          children: [`${pw}%`, (0, Lu.jsx)("i", {
            className: KD()("Baf2RxPendingDot", {
              On: Uw
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function he(ww) {
      let {
        status: Pw
      } = ww;
      const {
        t: Uw
      } = (0, hD.F)(), Fw = Ue(Pw, Pw.baf2RxTarget), Dw = we(Pw).pe, uw = Uw("cryo" === Dw ? `${te}rxRateCryo` : `${te}rxRateWater`, {
        rate: Jt(Fw.coolPerS)
      }), jw = Uw(`${te}rxChain`, {
        pct: String(Pw.baf2RxTarget),
        out: Lo(Fw.out),
        heat: String(Math.round(Fw.settle)),
        coolant: uw
      }), pw = null !== Fw.coolantSecs ? Fw.coolantSecs >= 1 ? Uw("cryo" === Dw ? `${te}rxThrottleCryoOut` : `${te}rxThrottleWaterOut`, {
        time: pu(Uw, Fw.coolantSecs)
      }) : Uw("cryo" === Dw ? `${te}rxThrottleCryoDry` : `${te}rxThrottleWaterDry`) : null;
      return (0, Lu.jsxs)("p", {
        className: "Baf2RxChain",
        children: [jw, null !== pw ? (0, Lu.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", pw]
        }) : (0, Lu.jsxs)("span", {
          children: [" \xb7 ", Uw(`${te}rxChainPellets`, {
            amount: Ko(Fw.pelletsPerMin)
          })]
        })]
      })
    }

    function Ee(ww) {
      let {
        view: Pw,
        store: Uw,
        explain: Dw,
        explainOnce: uw
      } = ww;
      const {
        t: jw
      } = (0, hD.F)(), {
        status: pw
      } = Pw, [ow, Lw] = (0, Fw.useState)(!1), Kw = ee(pw, Yw), ew = ee(pw, Sw), Qw = !ee(pw, xw), hw = pw.baf2RxHeat > 100;
      return (0, Lu.jsxs)(Lu.Fragment, {
        children: [(0, Lu.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, Lu.jsx)(Qe, {
            status: pw,
            pending: Pw.throttlePending,
            store: Uw,
            explain: Dw
          }), (0, Lu.jsx)(rt, {
            on: ew,
            label: ew ? jw(`${te}rxOdLeft`, {
              time: pu(jw, pw.baf2RxOdLeft)
            }) : jw(`${te}rxOverdrive`),
            locked: Qw,
            pending: 0 !== (Pw.pendingFlags & Sw),
            toggle: () => {
              Qw ? Dw(`${te}rxOverdriveTier`, {
                amount: String(tw(13))
              }) : ew ? Uw.setFlag(Sw, !1) : Pw.odConfirmed ? Uw.setFlag(Sw, !0) : Lw(!0)
            }
          }), Kw || Pw.startGuard ? (0, Lu.jsx)(jj.r, {
            disabled: Pw.busy.has("start") || Pw.startGuard,
            onClick: () => {
              Uw.tap("start", (() => {
                Uw.setFlag(Yw, !1)
              }))
            },
            children: jw(Pw.startGuard ? `${te}rxStarting` : `${te}rxStart`)
          }) : (0, Lu.jsx)("span", {
            className: KD()("Baf2RxScram", {
              Pulse: hw
            }),
            children: (0, Lu.jsx)(jj.P, {
              onClick: () => {
                Uw.shutDown()
              },
              children: jw(`${te}rxScram`)
            })
          })]
        }), (0, Lu.jsx)(he, {
          status: pw
        }), ow && (0, Lu.jsx)(Rt, {
          id: "baf2RxOdTitle",
          title: `${te}rxOdConfirmTitle`,
          body: `${te}rxOdConfirmBody`,
          yes: `${te}rxOdConfirm`,
          cancel: () => {
            Lw(!1)
          },
          confirm: () => {
            Lw(!1), Uw.tap("odConfirm", (() => {
              Uw.confirmOverdrive(), Uw.setFlag(Sw, !0)
            })), uw(`${te}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Ze(ww) {
      let {
        view: Pw,
        store: Uw,
        keepSize: Fw
      } = ww;
      const {
        t: Dw
      } = (0, hD.F)(), {
        status: uw
      } = Pw;
      return (0, Lu.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, Lu.jsx)(Vt, {
          kind: "reactor",
          dims: Pw.dims,
          cap: uw.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: ww => {
            Uw.resize(ww)
          }
        }), Fw ? (0, Lu.jsx)(jj.k, {
          onClick: Fw,
          children: Dw(`${te}rxKeepSize`)
        }) : (0, Lu.jsxs)(Lu.Fragment, {
          children: [(0, Lu.jsx)(rt, {
            on: Pw.guide,
            label: Dw(`${te}rxGuide`),
            toggle: () => {
              Uw.toggleGuide()
            }
          }), ee(uw, vw) && (0, Lu.jsx)(rt, {
            on: Pw.starter,
            label: Dw(`${te}rxStarter`),
            toggle: () => {
              Uw.toggleStarter()
            }
          }), (0, Lu.jsx)(Gt, {
            status: uw,
            store: Uw,
            busy: Pw.busy.has("fill")
          })]
        })]
      })
    }

    function ge(ww) {
      let {
        need: Pw,
        kind: Uw = "reactor",
        explain: Fw
      } = ww;
      const {
        t: Dw
      } = (0, hD.F)(), uw = Pw.length <= 3, jw = Pw.reduce(((ww, Pw) => {
        let [, Uw] = Pw;
        return ww + Uw
      }), 0);
      return (0, Lu.jsxs)("div", {
        className: KD()("Baf2RxParts", {
          Compact: !uw
        }),
        onClick: () => {
          Fw("battery" === Uw ? `${te}batWhy_store` : `${te}rxShellHint`)
        },
        children: [jw > 0 && (0, Lu.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === jw ? Dw(`${te}rxBlocksOne`) : Dw(`${te}rxBlocks`, {
            blocks: String(jw)
          })
        }), 0 === Pw.length ? (0, Lu.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: Dw("battery" === Uw ? `${te}batPartsDone` : `${te}rxShellDone`)
        }) : Po(Pw).map((ww => {
          let [Pw, Uw, Fw] = ww;
          const jw = function(ww) {
            const Pw = jo[ww];
            if (void 0 === Pw) return null;
            const [Uw, Fw, Dw] = Do[Pw].colour.map((ww => Math.round(255 * ww)));
            return `rgb(${Uw}, ${Fw}, ${Dw})`
          }(Pw);
          return (0, Lu.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, OD.e)(Dw, Pw),
            children: [(0, Lu.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === jw ? {
                visibility: "hidden"
              } : {
                background: jw
              },
              title: Dw(`${te}rxShopGhost`)
            }), (0, Lu.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, Lu.jsx)(ZD.e, {
                itemName: Pw,
                amount: 0
              })
            }), (0, Lu.jsx)("span", {
              className: "Baf2RxChipName",
              children: uw ? `${Uw} ${pw=(0,OD.e)(Dw,Pw),pw.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Uw
            }), Fw >= Uw ? (0, Lu.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, Lu.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: uw ? Dw(`${te}rxShopShort`, {
                count: String(Uw - Fw)
              }) : "\u2212" + (Uw - Fw)
            })]
          }, Pw);
          var pw
        }))]
      })
    }
    const We = "buildAFactory2Game:";

    function ne(ww) {
      var Pw, Uw, Dw, uw, jw, pw, ow;
      let {
        store: Lw,
        close: Kw
      } = ww;
      const {
        t: tw
      } = (0, hD.F)(), ew = Wj(), Qw = Ot(Lw), {
        explained: hw,
        explain: Ew
      } = zt("baf2RxExplained"), Zw = (0, Fw.useCallback)(((ww, Pw) => {
        Ew(tw(ww, Pw))
      }), [Ew, tw]), gw = null === Qw || void 0 === Qw ? void 0 : Qw.status, Ww = !0 === (null === gw || void 0 === gw ? void 0 : gw.baf2BatReadOnly), nw = ww => {
        gw && ew.send(Bw, zw(gw.baf2BatAt, ww))
      }, [sw, aw, Aw] = null !== (Pw = null === Qw || void 0 === Qw ? void 0 : Qw.dims) && void 0 !== Pw ? Pw : [0, 0, 0], lw = Lo(null !== (Uw = null === Qw || void 0 === Qw ? void 0 : Qw.capacity) && void 0 !== Uw ? Uw : 0), dw = !0 === (null === gw || void 0 === gw ? void 0 : gw.baf2BatFormed), Hw = null !== (Dw = null === gw || void 0 === gw ? void 0 : gw.baf2BatStored) && void 0 !== Dw ? Dw : 0, qw = Math.max(1, null !== (uw = null === gw || void 0 === gw ? void 0 : gw.baf2BatIslandCap) && void 0 !== uw ? uw : 1), Mw = Math.min(100, 100 * Hw / qw), mw = null === gw || void 0 === gw ? void 0 : gw.baf2BatNetPerS, fw = function(ww, Pw, Uw) {
        return Uw > 0 && Pw >= Uw ? "full" : void 0 !== ww && ww >= .05 ? "charging" : void 0 !== ww && ww <= -.05 && Pw > 0 ? "draining" : "steady"
      }(mw, Hw, null !== (jw = null === gw || void 0 === gw ? void 0 : gw.baf2BatIslandCap) && void 0 !== jw ? jw : 0), Yw = null !== (pw = null === gw || void 0 === gw ? void 0 : gw.baf2BatMadePerS) && void 0 !== pw ? pw : 0, Sw = null !== (ow = null === gw || void 0 === gw ? void 0 : gw.baf2BatUsedPerS) && void 0 !== ow ? ow : 0;
      let iw, kw = {},
        xw = "info";
      if (gw)
        if (dw) "charging" === fw ? (iw = `${We}batLine_charging`, kw = {
          time: pu(tw, (qw - Hw) / Math.max(.05, null !== mw && void 0 !== mw ? mw : 0))
        }, xw = "ok") : "draining" === fw ? (iw = `${We}batLine_draining`, kw = {
          time: pu(tw, Hw / Math.max(.05, -(null !== mw && void 0 !== mw ? mw : 0)))
        }, xw = "warn") : iw = "full" === fw ? `${We}batLine_full` : Hw <= 0 && Sw > 0 ? `${We}batLine_empty` : `${We}batLine_steady`;
        else {
          var Gw;
          const ww = oe({
            left: gw.baf2BatNeed.reduce(((ww, Pw) => {
              let [, Uw] = Pw;
              return ww + Uw
            }), 0),
            bad: gw.baf2BatBad,
            rods: 1,
            canFill: !0 === gw.baf2BatCanFill,
            melted: !1
          });
          iw = ww.key, kw = {
            count: String(null !== (Gw = ww.params.count) && void 0 !== Gw ? Gw : 0)
          }, xw = ww.tone
        }
      else iw = `${We}batLine_steady`;
      const vw = Math.max(Yw, Sw, 1);
      return (0, Lu.jsx)(uj.e, {
        close: Kw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Lu.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, Lu.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Lu.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Lu.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Lu.jsx)(ZD.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, Lu.jsxs)("div", {
                children: [(0, Lu.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: tw(`${We}batTitle`)
                }), gw && (0, Lu.jsxs)("p", {
                  className: KD()("Baf2RxSubtitle", {
                    good: dw && "charging" === fw,
                    warn: dw && "draining" === fw
                  }),
                  children: [sw, "\xd7", aw, "\xd7", Aw, " \xb7 ", tw(dw ? `${We}batState_${fw}` : `${We}rxSubPlanShort`)]
                })]
              })]
            }), (0, Lu.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [gw && !Ww && (0, Lu.jsx)(ct, {
                kind: "battery",
                cap: dw ? lw : void 0,
                busy: null === Qw || void 0 === Qw ? void 0 : Qw.busy.has("apart"),
                apart: () => {
                  Lw.tap("apart", (() => {
                    nw("apart")
                  }))
                }
              }), (0, Lu.jsx)(jj.l, {
                onClick: Kw
              })]
            })]
          }), Qw && gw && (0, Lu.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, Lu.jsxs)("div", {
              className: KD()("Baf2RxFlow Baf2BatFlow", {
                Plan: !dw
              }),
              children: [(0, Lu.jsx)(mt, {
                kind: "Power",
                label: tw(`${We}batMade`),
                number: dw ? `\u26a1 ${Lo(Yw)}/s` : "\u2014",
                note: tw(`${We}batMadeNote`),
                share: dw ? Yw / vw : void 0,
                onExplain: () => {
                  Zw(`${We}batWhy_made`)
                }
              }), (0, Lu.jsx)(ft, {
                kind: "Power",
                step: dw ? De(Yw, vw) : 0,
                planned: !dw
              }), (0, Lu.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Zw(`${We}batWhy_store`)
                },
                children: [(0, Lu.jsx)(Bt, {
                  max: 100,
                  bands: [{
                    upTo: dw ? Mw : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, Lu.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, Lu.jsx)("b", {
                    className: "Baf2BatStored",
                    children: dw ? tw(`${We}batStoredOf`, {
                      amount: Lo(Hw),
                      cap: Lo(gw.baf2BatIslandCap)
                    }) : tw(`${We}batWillHold`, {
                      cap: lw
                    })
                  }), (0, Lu.jsx)("span", {
                    children: tw(`${We}batAdds`, {
                      cap: lw
                    })
                  }), dw && (0, Lu.jsx)("small", {
                    children: tw(`${We}batBreakNote`, {
                      cap: lw
                    })
                  })]
                })]
              }), (0, Lu.jsx)(ft, {
                kind: "Power",
                step: dw ? De(Sw, vw) : 0,
                planned: !dw
              }), (0, Lu.jsx)(mt, {
                kind: "Power",
                label: tw(`${We}batUsed`),
                number: dw ? `\u26a1 ${Lo(Sw)}/s` : "\u2014",
                note: tw(`${We}batUsedNote`),
                share: dw ? Sw / vw : void 0,
                onExplain: () => {
                  Zw(`${We}batWhy_used`)
                }
              })]
            }), (0, Lu.jsx)(Yt, {
              text: tw(iw, kw),
              tone: xw,
              explained: hw
            }), Ww ? (0, Lu.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: tw(`${We}rxNotYours`)
            }) : !dw && (0, Lu.jsxs)(Lu.Fragment, {
              children: [(0, Lu.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, Lu.jsx)(Vt, {
                  kind: "battery",
                  dims: Qw.dims,
                  cap: gw.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: ww => {
                    Lw.resize(ww)
                  }
                }), (0, Lu.jsx)(rt, {
                  on: Qw.guide,
                  label: tw(`${We}rxGuide`),
                  toggle: () => {
                    Lw.toggleGuide()
                  }
                }), gw.baf2BatCanFill && (0, Lu.jsx)(jj.n, {
                  disabled: !Uo("battery", gw.baf2BatNeed) || Qw.busy.has("fill"),
                  onClick: () => {
                    Lw.tap("fill", (() => {
                      nw("fill")
                    }))
                  },
                  children: tw(`${We}rxFill`)
                })]
              }), (0, Lu.jsx)(ge, {
                need: gw.baf2BatNeed,
                kind: "battery",
                explain: Zw
              })]
            })]
          })]
        })
      })
    }
    const se = "buildAFactory2Game:",
      ae = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Ae(ww, Pw) {
      return ww === Sp ? null : Pw ? "#4a4440" : ww < kp ? ae[ww - ip] : ww === kp ? "#3fd0f0" : ww === xp ? "#2c3e4c" : "#55585e"
    }

    function le(ww) {
      let {
        inner: Pw,
        looks: Uw,
        layer: Fw,
        setLayer: Dw,
        glow: uw,
        melted: jw,
        explain: pw
      } = ww;
      const {
        t: ow
      } = (0, hD.F)(), [Lw, Kw, tw] = Pw, ew = Math.max(0, Math.min(Kw - 1, Fw)), Qw = [];
      for (let Ew = 0; Ew < tw; Ew++)
        for (let ww = 0; ww < Lw; ww++) {
          var hw;
          const Pw = null !== (hw = Uw[(ew * tw + Ew) * Lw + ww]) && void 0 !== hw ? hw : Sp,
            Fw = Ae(Pw, jw),
            Dw = Pw >= ip && Pw < kp;
          Qw.push(null === Fw ? (0, Lu.jsx)("circle", {
            cx: ww + .5,
            cy: Ew + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${ww},${Ew}`) : (0, Lu.jsx)("rect", {
            x: ww + .06,
            y: Ew + .06,
            width: .88,
            height: .88,
            fill: Fw,
            opacity: Dw && !jw ? .5 + .5 * uw : 1,
            onClick: ww => {
              ww.stopPropagation();
              const Uw = Ke(Pw);
              pw(Uw.key, Uw.params)
            }
          }, `${ww},${Ew}`))
        }
      return (0, Lu.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, Lu.jsx)("svg", {
          className: KD()("Baf2RxMapGrid", {
            Melted: jw
          }),
          viewBox: `0 0 ${Math.max(1,Lw)} ${Math.max(1,tw)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": ow(`${se}rxWhy_core`),
          onClick: () => {
            pw(`${se}rxWhy_core`, {})
          },
          children: Qw
        }), Kw > 1 && (0, Lu.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, Lu.jsx)("button", {
            type: "button",
            "aria-label": ow(`${se}rxLayerDown`),
            disabled: ew <= 0,
            onClick: () => {
              Dw(ew - 1)
            },
            children: "\u25bc"
          }), (0, Lu.jsxs)("span", {
            children: [(0, Lu.jsx)("span", {
              className: "HideNarrow",
              children: ow(`${se}rxLayer`, {
                n: String(ew + 1),
                of: String(Kw)
              })
            }), (0, Lu.jsx)("span", {
              className: "ShowNarrow",
              children: ow(`${se}rxLayerShort`, {
                n: String(ew + 1),
                of: String(Kw)
              })
            })]
          }), (0, Lu.jsx)("button", {
            type: "button",
            "aria-label": ow(`${se}rxLayerUp`),
            disabled: ew >= Kw - 1,
            onClick: () => {
              Dw(ew + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const de = "buildAFactory2Game:",
      He = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: dp,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: Ip,
        kind: "red"
      }],
      qe = [50, dp, 100];

    function Me(ww) {
      let {
        stats: Pw,
        t: Uw,
        explain: Fw
      } = ww;
      const Dw = Cp(Pw),
        uw = Math.max(1, Pw.fuelHeat, Pw.cooling, Pw.size),
        jw = [
          ["fuel", `${de}rxBarRods`, Pw.fuelHeat],
          ["cooling", `${de}rxBarCooling`, Pw.cooling],
          ["size", `${de}rxBarSize`, Pw.size]
        ];
      return (0, Lu.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          Fw(`${de}rxWhy_bars`)
        },
        children: [(0, Lu.jsx)("span", {
          className: "Baf2RxMostLine",
          children: Uw(`${de}rxMost`, {
            amount: Lo(Math.min(Pw.fuelHeat, Pw.cooling, Pw.size))
          })
        }), (0, Lu.jsx)("span", {
          className: "Baf2RxMostBars",
          children: jw.map((ww => {
            let [Pw, Fw, jw] = ww;
            return (0, Lu.jsxs)("span", {
              className: KD()("Baf2RxMostBar", Pw, {
                Low: Pw === Dw
              }),
              children: [(0, Lu.jsx)("small", {
                children: Uw(Fw)
              }), (0, Lu.jsx)("i", {
                children: (0, Lu.jsx)("b", {
                  style: {
                    width: 100 * jw / uw + "%"
                  }
                })
              })]
            }, Pw)
          }))
        })]
      })
    }

    function me(ww) {
      var Pw;
      let {
        view: Uw,
        heat: Dw,
        settle: uw,
        settleLine: jw,
        settleBad: pw,
        explain: ow
      } = ww;
      const {
        t: Lw
      } = (0, hD.F)(), {
        status: Kw
      } = Uw, tw = Kw.baf2RxAt.join(","), [ew, Qw] = (0, Fw.useState)((() => Le(Uw.inner)));
      (0, Fw.useEffect)((() => {
        Qw(Le(Uw.inner))
      }), [tw, Uw.inner[1]]);
      const hw = null !== (Pw = Uw.plan) && void 0 !== Pw ? Pw : Np(Kw),
        Ew = Uw.plan ? Uw.plan.powerPerUnit : Kw.baf2RxStats[8],
        Zw = null === Dw ? null : "alarm" === (gw = rp(Kw)) ? "red" : "hot" === gw ? "hot" : "warm" === gw ? "warm" : "cold";
      var gw;
      const Ww = !Kw.baf2RxFormed && function(ww, Pw) {
          return 0 !== (ww.baf2RxFlags & Pw)
        }(Kw, iw),
        nw = Kw.baf2RxDamage,
        sw = Kw.baf2RxDamageTrend;
      return (0, Lu.jsxs)("div", {
        className: KD()("Baf2RxCore", null !== Zw && void 0 !== Zw ? Zw : "plan"),
        children: [(0, Lu.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, Lu.jsx)(le, {
            inner: Uw.inner,
            looks: Uw.looks,
            layer: ew,
            setLayer: Qw,
            glow: Kw.baf2RxFormed ? Kw.baf2RxThrottle / 100 : 1,
            melted: Ww,
            explain: ow
          }), (0, Lu.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              ow(`${de}rxWhy_heat`)
            },
            children: [null !== Dw ? (0, Lu.jsxs)(Lu.Fragment, {
              children: [(0, Lu.jsx)("b", {
                children: Lw(`${de}rxHeatPct`, {
                  pct: String(Dw)
                })
              }), (0, Lu.jsx)("span", {
                className: KD()("Baf2RxBand", Zw),
                children: Lw(`${de}rxBand_${Zw}`)
              })]
            }) : (0, Lu.jsx)("b", {
              children: Lw(`${de}rxHeat`)
            }), null !== jw && (0, Lu.jsx)("span", {
              className: KD()("Baf2RxSettle", {
                Bad: pw
              }),
              children: jw
            }), nw >= 1 && (0, Lu.jsxs)("span", {
              className: KD()("Baf2RxDamage", sw),
              children: [Lw(`${de}rxDamageLine`, {
                pct: String(nw)
              }), " \xb7 ", Lw(`${de}rxDamage_${sw}`), (0, Lu.jsx)("i", {
                children: (0, Lu.jsx)("b", {
                  style: {
                    width: `${Math.min(100,nw)}%`
                  }
                })
              })]
            })]
          }), (0, Lu.jsx)(Bt, {
            max: Ip,
            bands: He,
            ticks: qe,
            now: Dw,
            settle: uw,
            settleTone: pw ? "bad" : null,
            onExplain: () => {
              ow(`${de}rxWhy_heat`)
            }
          })]
        }), (0, Lu.jsx)(Me, {
          stats: hw,
          t: Lw,
          explain: ow
        }), Ew > 0 && (0, Lu.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            ow(`${de}rxWhy_perPellet`)
          },
          children: Lw(`${de}rxPerPellet`, {
            amount: Lo(Ew)
          })
        })]
      })
    }

    function fe(ww, Pw) {
      var Uw;
      if (!ww.baf2RxStore) return {
        note: Pw(`${de}rxUpTo`, {
          amount: Lo(ww.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [Fw, Dw] = ww.baf2RxStore, uw = Dw > 0 ? Fw / Dw : 0, jw = String(Math.floor(100 * uw)), pw = null !== (Uw = ww.baf2RxStoreNetPerS) && void 0 !== Uw ? Uw : 0, ow = function(ww) {
        var Pw, Uw;
        const [Fw, Dw] = null !== (Pw = ww.baf2RxStore) && void 0 !== Pw ? Pw : [0, 0], uw = null !== (Uw = ww.baf2RxStoreNetPerS) && void 0 !== Uw ? Uw : 0;
        return Dw > 0 && Fw >= Dw - 1 ? "running" === ww.baf2RxState ? `${It}rxStoreFull` : `${It}rxStoreFullOnly` : uw > .05 ? `${It}rxStoreLine` : uw < -.05 ? "running" === ww.baf2RxState ? `${It}rxStoreUsesMore` : `${It}rxStoreDraining` : `${It}rxStorePct`
      }(ww);
      return {
        note: Pw(ow, ow === `${de}rxStoreLine` ? {
          pct: jw,
          time: pu(Pw, (Dw - Fw) / pw)
        } : {
          pct: jw
        }),
        share: uw
      }
    }

    function Be(ww) {
      let {
        view: Pw,
        explain: Uw,
        preview: Fw
      } = ww;
      const {
        t: Dw
      } = (0, hD.F)(), {
        status: uw
      } = Pw, jw = fp(zp(...Pw.dims)), pw = Fe(uw), ow = Math.min(Math.round(uw.baf2RxFuel), jw.fuel), Lw = "running" === uw.baf2RxState, Kw = Lw ? De(uw.baf2RxOut, uw.baf2RxMaxNow) : 0, tw = function(ww, Pw, Uw) {
        const Fw = we(ww),
          Dw = "cryo" === Fw.pe,
          uw = Uw ? Uw.coolantSecs : Fw.pct >= 100 && ww.baf2RxOut >= 1 ? Ue(ww, ww.baf2RxThrottle).coolantSecs : null;
        let jw, pw = !1;
        if (Fw.pct < 100) {
          const Uw = 1 === Fw.makersShort,
            uw = !Dw && ww.baf2RxCryoOpen ? "OrCryo" : "";
          jw = Fw.makersShort > 0 ? Pw(Dw ? `${de}rxCryoAddMixer${Uw?"":"s"}` : `${de}rxWaterAddCondenser${Uw?"":"s"}${uw}`, {
            count: String(Fw.makersShort)
          }) : Pw(`${de}rxWaterNeeds`, {
            rate: Jt(Fw.needPerS)
          })
        } else if (null !== uw) jw = Pw(`${de}rxWaterRunsOut`, {
          time: pu(Pw, uw)
        });
        else if (Fw.waterBeside > 0) jw = Pw(`${de}rxCryoPlusWater`, {
          rate: Jt(Fw.waterBeside)
        });
        else {
          const ww = function(ww) {
            return ww.inPerS <= 0 ? "rxWaterNoSupply" : ww.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(Fw);
          pw = "rxWaterNoSupply" === ww, jw = Pw(`${de}${ww}`, {
            amount: Lo(Fw.stored)
          })
        }
        return {
          kind: Dw ? "Cryo" : "Water",
          label: Pw(Dw ? `${de}rxCryo` : `${de}rxWater`),
          number: `${Jt(Fw.usePerS)}/s`,
          preview: Uw ? `${Jt(Uw.coolPerS)}/s` : null,
          note: jw,
          tone: "noWater" === ww.baf2RxState ? "danger" : pw ? "warn" : (ow = Fw.pct, Lw = uw, ow < 100 ? "danger" : null === Lw ? null : Lw < 300 ? "danger" : "warn"),
          share: Fw.pct / 100,
          why: Dw ? `${de}rxWhy_cryo` : `${de}rxWhy_water`,
          short: Fw.pct < 100
        };
        var ow, Lw
      }(uw, Dw, Fw), ew = Fo(uw, jw.waste, pw), Qw = fe(uw, Dw), hw = Ue(uw, uw.baf2RxTarget), Ew = Lw && Math.abs(hw.settle - uw.baf2RxHeat) >= 3, Zw = Fw ? Fw.pelletsPerMin / 60 : null;
      return (0, Lu.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, Lu.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Lu.jsx)(mt, {
            kind: "Fuel",
            label: Dw(`${de}rxFuel`),
            number: String(ow),
            preview: null !== Zw && Zw > 0 && uw.baf2RxFuel > 0 ? pu(Dw, uw.baf2RxFuel / Zw) : null,
            note: uw.baf2RxFuel <= 0 ? Dw(`${de}rxFuelEmpty`) : pw > 0 ? Dw(`${de}rxFuelLeft`, {
              time: pu(Dw, uw.baf2RxFuel / pw)
            }) : Dw(1 === ow ? `${de}rxFuelPellet` : `${de}rxFuelPellets`),
            tone: "noFuel" === uw.baf2RxState ? "danger" : uw.baf2RxFuel < 2 ? "warn" : null,
            share: uw.baf2RxFuel / jw.fuel,
            onExplain: () => {
              Uw(`${de}rxWhy_fuel`)
            }
          }), (0, Lu.jsx)(mt, {
            kind: tw.kind,
            label: tw.label,
            number: tw.number,
            preview: tw.preview,
            note: tw.note,
            tone: tw.tone,
            share: tw.share,
            onExplain: () => {
              Uw(tw.why)
            }
          })]
        }), (0, Lu.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Lu.jsx)(ft, {
            kind: "Fuel",
            step: Kw,
            short: "noFuel" === uw.baf2RxState
          }), (0, Lu.jsx)(ft, {
            kind: tw.kind,
            step: Kw,
            short: tw.short || "noWater" === uw.baf2RxState
          })]
        }), (0, Lu.jsx)(me, {
          view: Pw,
          heat: uw.baf2RxHeat,
          settle: Math.min(Ip, hw.settle),
          settleLine: Ew ? Dw(`${de}rxHeatSettles`, {
            pct: String(Math.round(hw.settle)),
            time: pu(Dw, hw.settleS)
          }) : null,
          settleBad: hw.settle > 100,
          explain: Uw
        }), (0, Lu.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Lu.jsx)(ft, {
            kind: "Power",
            step: Kw
          }), (0, Lu.jsx)(ft, {
            kind: "Waste",
            step: Lw && uw.baf2RxFuel - uw.baf2RxPu > 0 ? Kw : 0,
            short: ew.full
          })]
        }), (0, Lu.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Lu.jsx)(mt, {
            kind: "Power",
            label: Dw(`${de}rxPowerOut`),
            number: `\u26a1 ${Lo(uw.baf2RxOut)}/s`,
            preview: Fw ? Lo(Fw.out) : null,
            note: Qw.note,
            share: Qw.share,
            onExplain: () => {
              Uw(`${de}rxWhy_power`)
            }
          }), (0, Lu.jsx)(mt, {
            kind: "Waste",
            label: Dw(`${de}rxWaste`),
            number: `${Math.floor(uw.baf2RxWaste)}/${jw.waste}`,
            note: ew.full ? Dw(`${de}rxWasteFull`) : null !== ew.fullInS ? Dw(`${de}rxWasteFullIn`, {
              time: pu(Dw, ew.fullInS)
            }) : Dw(`${de}rxWasteSpent`),
            tone: "wasteFull" === uw.baf2RxState ? "danger" : ew.full ? "warn" : null,
            share: uw.baf2RxWaste / jw.waste,
            onExplain: () => {
              Uw(`${de}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function ze(ww) {
      let {
        view: Pw,
        explain: Uw
      } = ww;
      const {
        t: Fw
      } = (0, hD.F)(), Dw = Pw.plan;
      if (!Dw) return null;
      const uw = Dw.fuelHeat <= 0 ? null : Dw.cooling > 0 ? Math.min(Ip, 100 * Dw.fuelHeat / Dw.cooling) : Ip,
        jw = Fw(`${de}rxPlanAtFull`);
      return (0, Lu.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, Lu.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Lu.jsx)(mt, {
            kind: "Fuel",
            label: Fw(`${de}rxFuel`),
            number: Fw(`${de}rxPlanPerMin`, {
              amount: Ko(Dw.pelletsPerMin)
            }),
            note: Fw(`${de}rxPlanPellets`),
            onExplain: () => {
              Uw(`${de}rxWhy_fuel`)
            }
          }), (0, Lu.jsx)(mt, {
            kind: "Water",
            label: Fw(`${de}rxWater`),
            number: `${Jt(Dw.waterPerS)}/s`,
            note: Pw.status.baf2RxCryoOpen && Dw.waterPerS > 0 ? Fw(`${de}rxPlanOrCryo`, {
              rate: Jt(Tp(Dw, jP.f) * jP.l)
            }) : jw,
            onExplain: () => {
              Uw(`${de}rxWhy_water`)
            }
          })]
        }), (0, Lu.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Lu.jsx)(ft, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, Lu.jsx)(ft, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, Lu.jsx)(me, {
          view: Pw,
          heat: null,
          settle: uw,
          settleLine: null === uw ? null : Fw(`${de}rxPlanHeat`, {
            pct: String(Math.round(uw))
          }),
          settleBad: null !== uw && uw > 100,
          explain: Uw
        }), (0, Lu.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Lu.jsx)(ft, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, Lu.jsx)(ft, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, Lu.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Lu.jsx)(mt, {
            kind: "Power",
            label: Fw(`${de}rxPowerOut`),
            number: `\u26a1 ${Lo(Dw.max)}/s`,
            note: jw,
            onExplain: () => {
              Uw(`${de}rxWhy_power`)
            }
          }), (0, Lu.jsx)(mt, {
            kind: "Waste",
            label: Fw(`${de}rxWaste`),
            number: Fw(`${de}rxPlanPerMin`, {
              amount: Ko(Dw.pelletsPerMin)
            }),
            note: Fw(`${de}rxWasteSpent`),
            onExplain: () => {
              Uw(`${de}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Ye = "buildAFactory2Game:";

    function Se(ww, Pw) {
      return 0 !== (ww.baf2RxFlags & Pw)
    }

    function ie(ww) {
      var Pw, Uw;
      let {
        store: Dw,
        close: uw
      } = ww;
      const {
        t: jw
      } = (0, hD.F)(), pw = Ot(Dw), {
        explained: ow,
        hinting: Lw,
        explain: Kw,
        explainOnce: tw
      } = zt("baf2RxExplained"), ew = (0, Fw.useCallback)(((ww, Pw) => {
        Kw(jw(ww, Pw))
      }), [Kw, jw]), Qw = (0, Fw.useCallback)(((ww, Pw) => {
        tw(ww, jw(ww, Pw))
      }), [tw, jw]), [hw, Ew] = (0, Fw.useState)(!1), [Zw, gw] = (0, Fw.useState)(!1), Ww = null === pw || void 0 === pw ? void 0 : pw.status, nw = null === Ww || void 0 === Ww ? void 0 : Ww.baf2RxAt.join(","), sw = !0 === (null === Ww || void 0 === Ww ? void 0 : Ww.baf2RxFormed);
      (0, Fw.useEffect)((() => {
        gw(!1), Ew(!1)
      }), [nw, sw]), (0, Fw.useEffect)((() => () => {
        Dw.closed()
      }), [Dw]);
      const aw = void 0 !== Ww && Se(Ww, Gw),
        Aw = Ww ? sw ? rp(Ww) : null !== pw && void 0 !== pw && pw.plan ? function(ww, Pw) {
          if (ww <= 0) return "off";
          if (Pw <= 0) return "alarm";
          const Uw = 100 * ww / Pw;
          return Uw < 50 ? "calm" : Uw < yp ? "warm" : Uw <= 100 ? "hot" : "alarm"
        }(pw.plan.fuelHeat, pw.plan.cooling) : "off" : "off",
        lw = Ww ? Xp(Ww) : null,
        dw = pw ? sw ? pe(pw.status) : function(ww) {
          var Pw, Uw;
          const {
            status: Fw
          } = ww;
          return oe({
            left: Fw.baf2RxNeed.reduce(((ww, Pw) => {
              let [, Uw] = Pw;
              return ww + Uw
            }), 0),
            bad: Fw.baf2RxBad,
            rods: null !== (Pw = null === (Uw = ww.plan) || void 0 === Uw ? void 0 : Uw.rods) && void 0 !== Pw ? Pw : 0,
            canFill: Se(Fw, kw),
            melted: Se(Fw, iw),
            idle: ww.looks.reduce(((ww, Pw) => ww + (Pw === xp ? 1 : 0)), 0)
          })
        }(pw) : null,
        Hw = Lw && null !== dw && ("ok" === dw.tone || "info" === dw.tone),
        qw = Ww ? function(ww) {
          const Pw = 0 !== (ww.baf2RxFlags & Yw),
            Uw = ww.baf2RxHeat < qp;
          return 0 !== (ww.baf2RxFlags & iw) || Uw && (Pw || !ww.baf2RxFormed) ? null : ww.baf2RxFormed && !Pw ? {
            key: `${Vp}rxApartScram`,
            params: {}
          } : {
            key: `${Vp}rxApartCooling`,
            params: {
              pct: String(qp)
            }
          }
        }(Ww) : null,
        [Mw, mw, fw] = null !== (Pw = null === pw || void 0 === pw ? void 0 : pw.dims) && void 0 !== Pw ? Pw : [0, 0, 0],
        Bw = `${Mw}\xd7${mw}\xd7${fw}`;
      return (0, Lu.jsx)(uj.e, {
        close: uw,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Lu.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, Lu.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Lu.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Lu.jsx)(Tt, {
                mood: Aw
              }), (0, Lu.jsxs)("div", {
                children: [(0, Lu.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: jw(`${Ye}rxTitle`)
                }), pw && (0, Lu.jsxs)("p", {
                  className: KD()("Baf2RxSubtitle", sw && (null === lw || void 0 === lw ? void 0 : lw.tone)),
                  children: [sw && !aw ? (0, Lu.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": jw(`${Ye}rxChangeSize`),
                    onClick: () => {
                      if (!Ww) return;
                      const ww = Se(Ww, Yw);
                      var Pw;
                      (Pw = {
                        scram: ww,
                        heat: Ww.baf2RxHeat
                      }).scram && Pw.heat < qp ? Ew(!0) : ew(ww ? `${Ye}rxResizeCooling` : `${Ye}rxResizeHot`, {
                        pct: String(qp)
                      })
                    },
                    children: [Bw, " \u270e"]
                  }) : Bw, " \xb7 ", jw(sw ? null !== (Uw = null === lw || void 0 === lw ? void 0 : lw.label) && void 0 !== Uw ? Uw : `${Ye}rxState_running` : `${Ye}rxSubPlanShort`)]
                })]
              })]
            }), (0, Lu.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [pw && !aw && (0, Lu.jsx)(ct, {
                kind: "reactor",
                busy: pw.busy.has("apart"),
                whyNot: qw ? () => {
                  ew(qw.key, qw.params)
                } : null,
                apart: () => {
                  Dw.tap("apart", (() => {
                    Dw.send("apart")
                  }))
                }
              }), (0, Lu.jsx)(jj.l, {
                onClick: uw
              })]
            })]
          }), pw && dw && (0, Lu.jsxs)("div", {
            className: "Baf2RxBody",
            children: [sw ? (0, Lu.jsx)(Be, {
              view: pw,
              explain: ew,
              preview: Pe(pw.status)
            }) : (0, Lu.jsx)(ze, {
              view: pw,
              explain: ew
            }), (0, Lu.jsx)(Yt, {
              text: Hw ? `${ue(jw,dw)} ${jw(`${Ye}rxTapHint`)}` : ue(jw, dw),
              tone: dw.tone,
              explained: ow
            }), aw ? (0, Lu.jsxs)(Lu.Fragment, {
              children: [(0, Lu.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: jw(`${Ye}rxNotYours`)
              }), (0, Lu.jsx)(vt, {
                status: pw.status,
                store: Dw,
                readOnly: !0
              })]
            }) : sw && !Zw ? (0, Lu.jsxs)(Lu.Fragment, {
              children: [(0, Lu.jsx)(Ee, {
                view: pw,
                store: Dw,
                explain: ew,
                explainOnce: Qw
              }), void 0 !== pw.status.baf2RxLayout && kt(pw.status) && (0, Lu.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, Lu.jsx)(vt, {
                  status: pw.status,
                  store: Dw,
                  readOnly: !1,
                  bare: !0
                }), (0, Lu.jsx)(Gt, {
                  status: pw.status,
                  store: Dw,
                  busy: pw.busy.has("fill")
                })]
              })]
            }) : (0, Lu.jsxs)(Lu.Fragment, {
              children: [(0, Lu.jsx)(Ze, {
                view: pw,
                store: Dw,
                keepSize: sw ? () => {
                  gw(!1)
                } : void 0
              }), wo(pw.dims, pw.status.baf2RxDims) && (0, Lu.jsx)(ge, {
                need: pw.status.baf2RxNeed,
                explain: ew
              }), (0, Lu.jsx)(vt, {
                status: pw.status,
                store: Dw,
                readOnly: !1
              })]
            }), hw && (0, Lu.jsx)(Rt, {
              id: "baf2ResizeTitle",
              title: `${Ye}rxResizeConfirmTitle`,
              body: `${Ye}rxResizeConfirmBody`,
              yes: `${Ye}rxChangeSize`,
              cancel: () => {
                Ew(!1)
              },
              confirm: () => {
                Ew(!1), gw(!0)
              }
            })]
          })]
        })
      })
    }
    class ke {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(ww) {
        this.view = ww;
        for (const Pw of this.listeners) Pw()
      }
      get() {
        return this.view
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
    }

    function xe(ww) {
      let {
        requests: Pw,
        store: Uw,
        power: Dw,
        water: uw,
        reactor: jw,
        battery: pw,
        collider: ow,
        terminal: Lw,
        quests: Kw,
        tutorial: tw,
        close: ew,
        leave: Qw,
        askIslands: hw,
        showCore: Ew,
        openSocial: Zw
      } = ww;
      const {
        userContext: gw
      } = (0, Qp.b)(), Ww = ep.featureFlags.useSocialFeatures && gw.isLoggedIn(), [nw, sw] = (0, Fw.useState)((() => Uw.get()));
      (0, Fw.useEffect)((() => Uw.subscribe((() => {
        sw(Uw.get())
      }))), [Uw]);
      const aw = "islands" === (null === nw || void 0 === nw ? void 0 : nw.kind) ? nw.backToCore : void 0;
      return (0, Lu.jsxs)(Vj, {
        requests: Pw,
        children: ["core" === (null === nw || void 0 === nw ? void 0 : nw.kind) && (0, Lu.jsx)(VK, {
          view: nw.core,
          close: ew,
          askIslands: hw
        }), "dropMap" === (null === nw || void 0 === nw ? void 0 : nw.kind) && (0, Lu.jsx)(NK, {
          message: nw.dropMap,
          quests: Kw,
          close: ew,
          leave: Qw
        }), "islands" === (null === nw || void 0 === nw ? void 0 : nw.kind) && (0, Lu.jsx)(Et, {
          message: nw.islands,
          arrivedAtMs: nw.arrivedAtMs,
          close: aw ? () => {
            Ew(aw)
          } : ew,
          leave: Qw,
          openSocial: Ww ? Zw : null
        }), "quests" === (null === nw || void 0 === nw ? void 0 : nw.kind) && (0, Lu.jsx)(eK, {
          store: Kw,
          tutorial: tw,
          close: ew
        }), "transfer" === (null === nw || void 0 === nw ? void 0 : nw.kind) && (0, Lu.jsx)(SL, {
          message: nw.transfer,
          arrivedAtMs: nw.arrivedAtMs,
          close: ew,
          leave: Qw
        }), "power" === (null === nw || void 0 === nw ? void 0 : nw.kind) && (0, Lu.jsx)(hj, {
          store: Dw,
          close: ew
        }), "water" === (null === nw || void 0 === nw ? void 0 : nw.kind) && (0, Lu.jsx)(Jj, {
          store: uw,
          close: ew
        }), "reactor" === (null === nw || void 0 === nw ? void 0 : nw.kind) && (0, Lu.jsx)(ie, {
          store: jw,
          close: ew
        }), "battery" === (null === nw || void 0 === nw ? void 0 : nw.kind) && (0, Lu.jsx)(ne, {
          store: pw,
          close: ew
        }), "collider" === (null === nw || void 0 === nw ? void 0 : nw.kind) && (0, Lu.jsx)(Io, {
          store: ow,
          close: ew
        }), "terminal" === (null === nw || void 0 === nw ? void 0 : nw.kind) && (0, Lu.jsx)(Mt, {
          store: Lw,
          close: ew,
          send: ww => {
            Pw.send(pP, ww)
          }
        })]
      })
    }
    var Ge = Uw(66406);

    function ve(ww, Pw) {
      return ww.distSq - Pw.distSq
    }
    class Ce {
      constructor() {
        this.list = [], this.pool = []
      }
      add(ww, Pw, Uw, Fw) {
        let Dw = this.pool[this.list.length];
        Dw || (Dw = {
          x: 0,
          y: 0,
          distSq: 0,
          element: Pw,
          liftRem: Uw,
          dot: Fw
        }, this.pool.push(Dw)), Dw.x = ww.x, Dw.y = ww.y, Dw.distSq = ww.distSq, Dw.element = Pw, Dw.liftRem = Uw, Dw.dot = Fw, this.list.push(Dw)
      }
    }
    class ye {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = ww, this.sizes = new WeakMap, this.observer = new ResizeObserver((ww => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const Pw of ww) {
            const ww = Pw.borderBoxSize[0];
            "dot" !== Pw.target.dataset.crowded && 0 !== ww.inlineSize && 0 !== ww.blockSize && this.sizes.set(Pw.target, {
              width: ww.inlineSize,
              height: ww.blockSize
            })
          }
        })), this.remPx = 16, this.Qt = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.zW = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.zW)
      }
      observe(ww) {
        this.observer.observe(ww)
      }
      unobserve(ww) {
        this.observer.unobserve(ww)
      }
      run(ww) {
        const Pw = ww.list;
        Pw.sort(ve);
        const Uw = this.pxPerVw,
          Fw = this.pxPerVh;
        this.Qt.length = 0, this.hud && this.Qt.push(...this.hud.boxes(performance.now()));
        for (const uw of Pw) {
          var Dw;
          const ww = this.sizes.get(uw.element);
          let Pw = "no";
          if (ww && ww.width > 0) {
            const Dw = uw.x * Uw,
              jw = uw.y * Fw - uw.liftRem * this.remPx;
            this.fit(Dw, jw, ww.width, ww.height) || (Pw = uw.dot && this.fit(Dw, jw, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (Dw = uw.element.dataset.crowded) && void 0 !== Dw ? Dw : "no") !== Pw && ("no" === Pw ? delete uw.element.dataset.crowded : uw.element.dataset.crowded = Pw), "hidden" !== Pw && (0, Ge.e)(uw.element, uw.x, uw.y)
        }
        Pw.length = 0
      }
      fit(ww, Pw, Uw, Fw) {
        const Dw = ww - Uw / 2,
          uw = ww + Uw / 2,
          jw = Pw - Fw,
          pw = this.Qt;
        for (let ow = 0; ow < pw.length; ow += 4)
          if (Dw < pw[ow + 1] - 2 && uw > pw[ow] + 2 && jw < pw[ow + 3] - 2 && Pw > pw[ow + 2] + 2) return !1;
        return pw.push(Dw, uw, jw, Pw), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.zW)
      }
    }
    const Re = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class Oe {
      constructor() {
        this.cards = Re.map((ww => document.getElementsByClassName(ww))), this.watched = Re.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(ww) {
        ww - this.refreshedAt > 1e3 && (this.refreshedAt = ww, this.stale = !0);
        for (let Uw = 0; Uw < this.cards.length; Uw++) {
          var Pw;
          const ww = null !== (Pw = this.cards[Uw][0]) && void 0 !== Pw ? Pw : null;
          ww !== this.watched[Uw] && this.watch(Uw, ww)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let ww = 0; ww < this.watched.length; ww++) this.watch(ww, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const ww = this.list;
        ww.length = 0;
        for (const Pw of this.watched) {
          if (!Pw || Pw.closest(".NoRoom")) continue;
          const Uw = Pw.getBoundingClientRect();
          let Fw = Uw.top,
            Dw = Uw.bottom;
          if (Pw === this.watched[0] && this.hud) {
            const ww = this.hud.getBoundingClientRect();
            Fw = Math.max(Fw, ww.top), Dw = Math.min(Dw, ww.bottom)
          }
          Uw.width > 0 && Dw > Fw && ww.push(Uw.left, Uw.right, Fw, Dw)
        }
      }
      watch(ww, Pw) {
        const Uw = this.watched[ww];
        var Fw, Dw;
        (Uw && this.sizes.unobserve(Uw), this.watched[ww] = Pw, this.stale = !0, Pw && this.sizes.observe(Pw), 0 === ww) && (null === (Fw = this.hud) || void 0 === Fw || Fw.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Dw = null === Pw || void 0 === Pw ? void 0 : Pw.closest(".Baf2QuestHud")) && void 0 !== Dw ? Dw : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var ce = Uw(66415);
    class Te {
      constructor(ww) {
        this.onElement = ww, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(ww) {
        const Pw = [];
        for (let Uw = 0; Uw + 4 < ww.length; Uw += 5) {
          const Fw = [ww[Uw], ww[Uw + 1], ww[Uw + 2]];
          Pw.push({
            key: Fw.join(","),
            pos: Fw,
            status: TF[ww[Uw + 3]],
            kind: WP[ww[Uw + 4]]
          })
        }
        this.markers = Pw, this.keys = new Set(Pw.map((ww => {
          let {
            key: Pw
          } = ww;
          return Pw
        }))), this.notify()
      }
      covers(ww) {
        return this.keys.has(ww)
      }
      get() {
        return this.markers
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      bind(ww) {
        let Pw = this.refs.get(ww);
        return Pw || (Pw = Pw => {
          const Uw = this.elements.get(ww);
          var Fw, Dw;
          Uw && (null === (Fw = this.onElement) || void 0 === Fw || Fw.call(this, Uw, !1));
          Pw ? (this.elements.set(ww, Pw), null === (Dw = this.onElement) || void 0 === Dw || Dw.call(this, Pw, !0)) : (this.elements.delete(ww), this.refs.delete(ww))
        }, this.refs.set(ww, Pw)), Pw
      }
      onAfterRender(ww, Pw, Uw) {
        for (const Fw of this.markers) {
          const Dw = this.elements.get(Fw.key);
          if (!Dw) continue;
          const uw = (0, ce.b)(Dw, ww, Pw, Fw.pos, 1.05, 24);
          uw && Uw.add(uw, Dw, .45, !0)
        }
      }
      notify() {
        for (const ww of this.listeners) ww()
      }
    }
    const Je = {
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
    const Ve = (0, Fw.memo)((function(ww) {
        let {
          status: Pw,
          kind: Uw,
          bindRef: Fw
        } = ww;
        const {
          t: Dw
        } = (0, hD.F)(), uw = function(ww, Pw) {
          var Uw;
          if ("noFuel" === ww) {
            var Fw, Dw;
            const ww = null === (Fw = dP[Pw]) || void 0 === Fw || null === (Dw = Fw.fuels) || void 0 === Dw ? void 0 : Dw.find((ww => VP.includes(ww)));
            return null !== ww && void 0 !== ww ? ww : Je.noFuel
          }
          return void 0 !== (null === (Uw = dP[Pw]) || void 0 === Uw ? void 0 : Uw.cryoMade) ? "noOutlet" === ww ? "Fluid Pipe" : "noInput" === ww ? "Biomass" : Je[ww] : Je[ww]
        }(Pw, Uw);
        return (0, Lu.jsxs)("div", {
          className: KD()("Baf2StallMarker", Pw),
          ref: Fw,
          hidden: !0,
          children: [uw && (0, Lu.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, Lu.jsx)(ZD.e, {
              itemName: uw,
              amount: 0
            })
          }), (0, Lu.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === Pw ? "?" : "!"
          }), (0, Lu.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: Dw(`buildAFactory2Game:stallTag_${Pw}`)
          })]
        })
      })),
      re = (0, Fw.memo)((function(ww) {
        let {
          controller: Pw
        } = ww;
        const [Uw, Dw] = (0, Fw.useState)((() => Pw.get()));
        return (0, Fw.useEffect)((() => (Dw(Pw.get()), Pw.subscribe((() => {
          Dw(Pw.get())
        })))), [Pw]), (0, Lu.jsx)("div", {
          className: "Baf2StallMarkers",
          children: Uw.map((ww => (0, Lu.jsx)(Ve, {
            status: ww.status,
            kind: ww.kind,
            bindRef: Pw.bind(ww.key)
          }, ww.key)))
        })
      })),
      Ie = jU.j + 150;
    class Xe {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(ww, Pw) {
        const Uw = Pw - ww;
        null === this.offset || Uw < this.offset ? this.offset = Uw : this.offset = Math.min(Uw, this.offset + .02 * (Pw - this.sampledAt)), this.sampledAt = Pw
      }
      toLocal(ww) {
        var Pw;
        return ww + (null !== (Pw = this.offset) && void 0 !== Pw ? Pw : 0) + Ie
      }
    }
    var Ne = Uw(66422);
    const be = 15 * Math.PI / 180,
      wQ = Math.SQRT2,
      PQ = [4, 2];

    function UQ(ww, Pw) {
      const Uw = [1 / 0, 1 / 0, 1 / 0],
        Fw = [-1 / 0, -1 / 0, -1 / 0];
      for (const ow of ww)
        for (let ww = 0; ww < 3; ww++) Uw[ww] = Math.min(Uw[ww], ow[ww]), Fw[ww] = Math.max(Fw[ww], ow[ww]);
      const Dw = (Uw[0] + Fw[0]) / 2,
        uw = (Uw[1] + Fw[1]) / 2,
        jw = (Uw[2] + Fw[2]) / 2;
      let pw = 0;
      for (const ow of ww) pw = Math.max(pw, Math.hypot(ow[0] - Dw, ow[1] - uw, ow[2] - jw));
      return {
        x: Dw,
        y: uw,
        z: jw,
        r: pw + Pw
      }
    }

    function FQ(ww, Pw, Uw) {
      const Fw = Pw.x - ww.x,
        Dw = Pw.y - ww.y,
        uw = Pw.z - ww.z,
        jw = Math.sqrt(Fw * Fw + Dw * Dw + uw * uw);
      if (jw <= Pw.r + 8) return 1;
      const pw = Pw.r / jw,
        ow = Math.sqrt(1 - pw * pw),
        Lw = ow < -ww.cosHalf,
        Kw = (Fw * ww.dx + Dw * ww.dy + uw * ww.dz) / jw;
      if (!Lw && Kw < ww.cosHalf * ow - ww.sinHalf * pw) return 0;
      const tw = Uw * wQ * ww.frameMs * ww.pxPerBlock / (jw - Pw.r);
      for (let ew = 0; ew < PQ.length; ew++)
        if (tw * PQ[ew] <= 1) return PQ[ew];
      return 1
    }

    function DQ(ww, Pw) {
      return {
        name: ww,
        at: Pw,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const uQ = [0, 0, 0];

    function jQ(ww, Pw, Uw) {
      let [, Fw, Dw, uw, jw, pw] = Pw;
      const ow = jU.e * (null !== jw && void 0 !== jw ? jw : 1),
        Lw = [];
      for (let Qw = 0; Qw < Fw.length; Qw += 3) Lw.push([Fw[Qw] + .5, Fw[Qw + 1] + .65, Fw[Qw + 2] + .5]);
      const Kw = [];
      for (let Qw = 0; Qw < Lw.length - 1; Qw++) {
        const [ww, Pw] = [Lw[Qw], Lw[Qw + 1]];
        Kw.push([(ww[0] + Pw[0]) / 2, (ww[1] + Pw[1]) / 2, (ww[2] + Pw[2]) / 2])
      }
      const tw = Lw.slice(1, -1),
        ew = new Uint8Array(tw.length);
      for (const Qw of null !== pw && void 0 !== pw ? pw : []) ew[Qw >> 1] |= 1 & Qw ? 2 : 1;
      return {
        island: ww,
        length: tw.length,
        loop: uw,
        cellsPerMs: ow,
        edges: Kw,
        nQ: tw,
        bounds: UQ([...Kw, ...tw], .3),
        changed: !0,
        culled: !1,
        hide: ew,
        items: Dw.map((ww => {
          let [Pw, Fw] = ww;
          return DQ(Pw, (0, jU.C)(Pw, Fw, Uw, ow).at)
        }))
      }
    }

    function pQ(ww, Pw) {
      const {
        items: Uw
      } = ww;
      if (0 === Uw.length) return;
      const Fw = ww.length / ww.cellsPerMs,
        Dw = Math.floor((Pw - Uw[0].at) / Fw) - 1;
      if (Dw > 0)
        for (const uw of Uw) uw.at += Dw * Fw
    }

    function oQ(ww, Pw) {
      const Uw = Math.min(Math.floor(Pw), ww.length - 1),
        Fw = ww.hide[Uw];
      return 0 !== Fw && 0 !== (Fw & (Pw - Uw < .5 ? 1 : 2))
    }

    function LQ(ww, Pw) {
      const Uw = Math.min(Math.floor(Pw), ww.length - 1),
        Fw = Pw - Uw,
        Dw = Fw < .5,
        uw = Dw ? ww.edges[Uw] : ww.nQ[Uw],
        jw = Dw ? ww.nQ[Uw] : ww.edges[Uw + 1],
        pw = Dw ? 2 * Fw : 2 * Fw - 1;
      uQ[0] = uw[0] + (jw[0] - uw[0]) * pw, uQ[1] = uw[1] + (jw[1] - uw[1]) * pw, uQ[2] = uw[2] + (jw[2] - uw[2]) * pw
    }
    const KQ = Math.PI / 4;
    class tQ {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new Xe, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.zW = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(ww) {
        const Pw = performance.now();
        this.clock.sample(ww.baf2BeltLinesAt, Pw), this.queue(ww.baf2BeltLinesAt, ww, 0, null, null, 0), this.applyDue(Pw)
      }
      onMoves(ww) {
        const Pw = performance.now(),
          Uw = ww.baf2BeltMovesAt;
        this.clock.sample(Uw, Pw);
        for (const [Fw, Dw, uw, jw] of ww.baf2BeltMoveList) null === Dw ? this.queue(Uw - uw, null, Fw, null, null, null !== jw && void 0 !== jw ? jw : 0) : this.queue(Uw - uw, null, Fw, Dw, null !== jw && void 0 !== jw ? jw : null, 0);
        this.applyDue(Pw)
      }
      start(ww) {
        this.pool = new Ne.e(ww, {
          scale: .3,
          yaw: KQ
        }, 64), this.zW(), window.addEventListener("resize", this.zW)
      }
      onAfterRender(ww) {
        const {
          pool: Pw
        } = this;
        if (!Pw) return;
        const Uw = performance.now(),
          Fw = Uw - this.lastRenderAt;
        this.lastRenderAt = Uw, Fw < 100 && (this.frameMs += .1 * (Fw - this.frameMs));
        const Dw = Uw + this.frameMs;
        this.applyDue(Dw);
        const uw = ww.cameraPosition,
          jw = Pw.follow(uw);
        this.setView(ww, uw);
        const pw = this.frame++;
        for (let ow = 0; ow < this.shown.length; ow++) {
          const ww = this.shown[ow],
            Uw = FQ(this.view, ww.bounds, ww.cellsPerMs),
            Fw = ww.culled && 0 !== Uw;
          if (ww.culled = 0 === Uw, !jw && !ww.changed && !Fw && (0 === Uw || (pw + ow) % Uw !== 0)) continue;
          ww.changed = !1, ww.loop && (pQ(ww, Dw), (0, jU.z)(ww.items, ww.length, Dw, ww.cellsPerMs));
          let uw = ww.length;
          for (let pw = 0; pw < ww.items.length; pw++) {
            const Uw = ww.items[pw],
              Fw = (0, jU.F)(Uw.at, uw, Dw, ww.cellsPerMs);
            if (uw = Fw - jU.q, oQ(ww, Fw)) {
              null === Uw.kind || Uw.hidden || (Uw.kind.hide(Uw.slot), Uw.hidden = !0);
              continue
            }
            let ow = Uw.kind;
            if (null === ow) {
              if (ow = Pw.kindOf(Uw.name), null === ow) continue;
              Uw.kind = ow, Uw.slot = ow.take(), Uw.hidden = !0, Uw.drawn = NaN
            } else if (Fw === Uw.drawn && !Uw.hidden && !jw) continue;
            LQ(ww, Fw), ow.write(Uw.slot, uQ[0], uQ[1], uQ[2]), Uw.hidden = !1, Uw.drawn = Fw
          }
        }
        Pw.commit()
      }
      dispose() {
        var ww;
        window.removeEventListener("resize", this.zW), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (ww = this.pool) || void 0 === ww || ww.dispose(), this.pool = null
      }
      setView(ww, Pw) {
        const {
          cameraDir: Uw,
          lastDir: Fw
        } = this, Dw = ww.cameraDirection;
        for (let Kw = 0; Kw < 3; Kw++) Fw[Kw] = Uw[Kw], Uw[Kw] = Dw[Kw];
        const uw = Uw[0] * Fw[0] + Uw[1] * Fw[1] + Uw[2] * Fw[2],
          jw = Number.isNaN(uw) ? 0 : Math.acos(Math.min(1, Math.max(-1, uw))),
          {
            width: pw,
            height: ow
          } = this,
          Lw = ww.tanHalfFovX;
        ! function(ww, Pw, Uw, Fw, Dw, uw, jw) {
          let pw = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          ww.x = Pw[0], ww.y = Pw[1], ww.z = Pw[2], ww.dx = Uw[0], ww.dy = Uw[1], ww.dz = Uw[2];
          const ow = Math.min(Math.PI, Math.atan(Math.sqrt(Fw * Fw + Dw * Dw)) + be + pw);
          ww.cosHalf = Math.cos(ow), ww.sinHalf = Math.sin(ow), ww.pxPerBlock = uw / (2 * Dw), ww.frameMs = jw
        }(this.view, Pw, Uw, Lw, Lw * ow / pw, ow * window.devicePixelRatio, this.frameMs, jw)
      }
      queue(ww, Pw, Uw, Fw, Dw, uw) {
        const jw = Math.max(this.clock.toLocal(ww), this.lastPendingAt);
        this.lastPendingAt = jw, this.pending.push({
          at: jw,
          lines: Pw,
          line: Uw,
          name: Fw,
          pos: Dw,
          idx: uw
        })
      }
      applyDue(ww) {
        const {
          pending: Pw
        } = this;
        for (; this.pendingHead < Pw.length && Pw[this.pendingHead].at <= ww;) {
          const ww = Pw[this.pendingHead++];
          if (ww.lines) this.applyLines(ww.lines, ww.at), ww.lines = null;
          else {
            const Pw = this.lines.get(ww.line);
            Pw && this.applyMove(Pw, ww, ww.at)
          }
        }
        this.pendingHead === Pw.length ? (Pw.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Pw.length && (Pw.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(ww, Pw) {
        this.clearIsland(ww.baf2BeltIsland);
        for (const Uw of ww.baf2BeltLineList) this.lines.set(Uw[0], jQ(ww.baf2BeltIsland, Uw, Pw));
        this.shown = [...this.lines.values()]
      }
      applyMove(ww, Pw, Uw) {
        let {
          name: Fw,
          pos: Dw,
          idx: uw
        } = Pw;
        ww.changed = !0, ww.loop && (pQ(ww, Uw), (0, jU.z)(ww.items, ww.length, Uw, ww.cellsPerMs)), null !== Fw && null !== Dw ? (0, jU.A)(ww.items, ww.length, DQ(Fw, Uw), Dw, Uw, ww.cellsPerMs) : null !== Fw ? ww.items.push(DQ(Fw, Uw)) : ww.items.length > uw && this.release((0, jU.H)(ww.items, ww.length, Uw, ww.cellsPerMs, uw))
      }
      clearIsland(ww) {
        for (const [Pw, Uw] of this.lines)
          if (Uw.island === ww) {
            for (const ww of Uw.items) this.release(ww);
            this.lines.delete(Pw)
          }
      }
      release(ww) {
        null !== ww.kind && (ww.kind.release(ww.slot), ww.kind = null, ww.slot = -1, ww.hidden = !0, ww.drawn = NaN)
      }
    }
    var eQ = Uw(41992),
      QQ = Uw(66426);

    function hQ(ww) {
      let {
        depth: Pw,
        store: Uw,
        t: Dw
      } = ww;
      const uw = function(ww) {
        const [Pw, Uw] = (0, Fw.useState)(ww.lastPlayerY());
        return (0, iL.i)(dD, Uw), (0, Fw.useEffect)((() => {
          Uw(ww.lastPlayerY())
        }), [ww]), Pw
      }(Uw);
      if (null === uw) return null;
      const [jw, pw] = Pw, ow = uw > jw ? jw : null !== pw && uw < pw ? pw : null, Lw = {
        y: ju(uw),
        target: null === ow ? "" : ju(ow)
      };
      return (0, Lu.jsx)("span", {
        className: KD()("Baf2QuestDepth", {
          Reached: null === ow
        }),
        children: Dw(`${vL}${null===ow?"questDepthReached":"questDepth"}`, Lw)
      })
    }

    function EQ(ww) {
      let {
        also: Pw,
        view: Uw,
        t: Fw
      } = ww;
      return (0, Lu.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, Lu.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, Lu.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Lu.jsx)("strong", {
            children: Fw(`${vL}questAlsoDownHere`)
          }), (0, Lu.jsx)("span", {
            className: "Baf2QuestChips",
            children: Pw.map((ww => {
              let [Pw, Dw, uw, jw] = ww;
              return (0, Lu.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": Fw(`${vL}questAlsoItem`, {
                  item: yL(Fw, Uw.itemNames[Pw], Pw),
                  have: String(Dw),
                  need: String(uw)
                }),
                children: [(0, Lu.jsx)(cL, {
                  item: Pw
                }), (0, Lu.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${Dw}/${uw}`
                }), null !== jw && (0, Lu.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: Fw(`${vL}questAlsoDepth`, {
                    y: ju(jw)
                  })
                })]
              }, Pw)
            }))
          })]
        })]
      })
    }

    function ZQ(ww) {
      const Pw = ww.firstElementChild,
        Uw = Pw ? Pw.scrollHeight - Pw.clientHeight : 0;
      return ww.getBoundingClientRect().height + Math.max(0, Uw)
    }

    function gQ(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (Pw.every((Pw => Pw.bottom <= ww))) return ww;
      let Fw = 0;
      for (const {
          bottom: Dw
        }
        of Pw) {
        if (Dw > ww + Uw || Dw <= Fw) continue;
        Pw.some((ww => ww.top < Dw - .5 && ww.bottom > Dw + .5)) || (Fw = Dw)
      }
      return Fw > 0 ? Fw : ww
    }

    function WQ(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
      const Uw = ww.getBoundingClientRect().top,
        Fw = [],
        Dw = document.createTreeWalker(Pw, NodeFilter.SHOW_TEXT),
        uw = document.createRange(),
        jw = ww => {
          ww.height > 0 && Fw.push({
            top: ww.top - Uw,
            bottom: ww.bottom - Uw
          })
        };
      for (let Lw = Dw.nextNode(); Lw; Lw = Dw.nextNode()) {
        var pw, ow;
        if (null !== (pw = Lw.textContent) && void 0 !== pw && pw.trim() && (null === (ow = Lw.parentElement) || void 0 === ow || !ow.closest(".Baf2QuestStepMark"))) {
          uw.selectNodeContents(Lw);
          for (const ww of uw.getClientRects()) jw(ww)
        }
      }
      for (const Lw of Pw.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) jw(Lw.getBoundingClientRect());
      return Fw
    }
    var nQ = Uw(6312);

    function sQ(ww) {
      let {
        expanded: Pw,
        inventoryOpen: Uw,
        children: Dw
      } = ww;
      const uw = (0, Fw.useRef)(null);
      return (0, Fw.useEffect)((() => {
        const ww = uw.current,
          Fw = null === ww || void 0 === ww ? void 0 : ww.closest(".RightElements"),
          Dw = null === ww || void 0 === ww ? void 0 : ww.firstElementChild;
        if (!ww || !Fw || !Dw) return;
        return (0, QQ.c)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [Fw, Dw], (() => {
          const uw = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === uw.length) return;
          const jw = Math.max(...uw.map((ww => ww.getBoundingClientRect().bottom))),
            pw = Fw.getBoundingClientRect(),
            ow = Uw ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (ow) {
            const Pw = parseFloat(getComputedStyle(Dw).marginLeft) + parseFloat(getComputedStyle(Dw).marginRight),
              Uw = pw.right - ow.getBoundingClientRect().right - 8 - Pw;
            ww.style.setProperty("--baf2-quest-room", `${Uw}px`), ww.classList.toggle("NoRoom", Uw < 150)
          } else ww.style.removeProperty("--baf2-quest-room"), ww.classList.remove("NoRoom");
          const Lw = jw - pw.top + 8,
            Kw = function(ww, Pw, Uw) {
              const Fw = Pw.getBoundingClientRect(),
                Dw = ww.getBoundingClientRect(),
                uw = (0, nQ.o)(Dw.left, Dw.right, Fw.top + Uw);
              if (null !== uw && uw < Fw.bottom) return uw - Fw.top;
              return Fw.height - (parseFloat(getComputedStyle(Pw).paddingBottom) || 0)
            }(ww, Fw, Lw) - 8,
            tw = window.innerHeight / 2 - pw.top;
          ww.classList.remove("Tight");
          const ew = ZQ(Dw),
            {
              top: Qw,
              maxHeight: hw
            } = function(ww, Pw, Uw, Fw, Dw) {
              const uw = Math.min(Uw, Math.max(0, Pw - ww)),
                jw = Dw ? ww : Math.max(ww, Math.min(Fw - uw / 2, Pw - uw));
              return {
                top: jw,
                maxHeight: Math.max(0, Pw - jw)
              }
            }(Lw, Kw, ew, tw, (0, ou.c)());
          let Ew = hw;
          if (!Pw && ew > hw) {
            Ew = ew <= hw + 8 ? ew : gQ(hw, WQ(Dw), 8);
            const Pw = Dw.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (Pw && WQ(Dw, Pw).some((ww => ww.bottom > Ew))) {
              ww.classList.add("Tight");
              const Pw = ZQ(Dw);
              Ew = Pw <= hw + 8 ? Pw : gQ(hw, WQ(Dw), 8)
            }
          }
          ww.style.top = `${Qw}px`, ww.style.maxHeight = `${Ew}px`
        }))
      }), [Uw, Pw]), (0, Lu.jsx)("div", {
        ref: uw,
        className: KD()("Baf2QuestHud", {
          Expanded: Pw
        }),
        children: Dw
      })
    }

    function aQ(ww) {
      let {
        amount: Pw,
        t: Uw
      } = ww;
      return (0, Lu.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, Lu.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, Lu.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: Uw(`${vL}questStepsDone`, {
            amount: String(Pw)
          })
        })]
      })
    }

    function AQ(ww) {
      let {
        pulse: Pw
      } = ww;
      return 0 === Pw ? null : (0, Lu.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, Pw)
    }

    function lQ(ww) {
      var Pw;
      let {
        store: Uw
      } = ww;
      const Dw = (0, iL.m)(lD, Uw.get()),
        [uw, jw] = (0, Fw.useState)(!1),
        {
          t: pw
        } = (0, hD.F)(),
        ow = (0, ou.f)(),
        Lw = (0, pD.i)(),
        Kw = "inventory" === (0, oD.n)(Lw),
        tw = Lw.length > 0 && !Kw;
      if (! function(ww) {
          return null !== ww.name || null !== ww.side
        }(Dw) || tw || "off" === Dw.tutorial) return null;
      const ew = BD(Dw.rows),
        Qw = ew.filter((ww => ww.done)).length,
        hw = function(ww, Pw) {
          const Uw = SD(ww);
          let Fw = 0;
          return ww.filter(((ww, Dw) => !!ww.justFinished || !(ww.done || Dw < Uw || Fw > Pw) && (Fw++, !0)))
        }(Dw.rows, ow ? 0 : 2),
        Ew = ow ? hw : function(ww, Pw) {
          const Uw = Pw.filter((ww => !ww.justFinished));
          if (Uw.length < 2) return [...Pw];
          const Fw = ww.indexOf(Uw[0]),
            Dw = ww.indexOf(Uw[Uw.length - 1]),
            uw = new Set(BD(ww));
          return ww.filter(((ww, Uw) => Pw.includes(ww) || ww.done && uw.has(ww) && Uw > Fw && Uw < Dw))
        }(Dw.rows, hw),
        Zw = uw ? Dw.rows : Ew,
        gw = uw || ow ? [] : function(ww, Pw) {
          const Uw = new Array(Pw.length + 1).fill(0),
            Fw = new Set(BD(ww));
          let Dw = 0;
          for (const uw of ww) Dw < Pw.length && uw === Pw[Dw] ? Dw++ : uw.done && Fw.has(uw) && Uw[Dw]++;
          return Uw
        }(Dw.rows, Ew),
        Ww = uw || Ew.length < Dw.rows.length || null !== Dw.reward,
        nw = fD(Dw),
        sw = nw ? pw(`${vL}questLineComplete`) : Dw.tier ? VL(pw, Dw.tier) : pw(`${vL}currentQuest`),
        aw = function(ww) {
          var Pw, Uw;
          if (fD(ww)) return null;
          const Fw = null === (Pw = ww.chapters) || void 0 === Pw ? void 0 : Pw.find((Pw => {
            let [Uw] = Pw;
            return Uw === ww.tier
          }));
          if (!Fw) return null;
          const Dw = Fw[1].filter((ww => !ww[4]));
          if (0 === Dw.length) return null;
          const uw = null === (Uw = ww.name) || void 0 === Uw ? void 0 : Uw[0],
            jw = ww => Dw.findIndex((Pw => Pw[0] === uw && (!ww || !Pw[3]))),
            pw = jw(!0),
            ow = pw >= 0 ? pw : jw(!1);
          if (ow >= 0) return [ow + 1, Dw.length];
          const Lw = Dw.filter((ww => ww[3])).length;
          return [Math.min(Lw + 1, Dw.length), Dw.length]
        }(Dw);
      return (0, Lu.jsx)(eQ.f, {
        placement: "topRight",
        children: (0, Lu.jsx)(sQ, {
          expanded: uw,
          inventoryOpen: Kw,
          children: (0, Lu.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: CL,
            children: [null !== Dw.name && (0, Lu.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, Lu.jsx)(AQ, {
                pulse: Dw.pulse
              }), (0, Lu.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, Lu.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [sw, aw && (0, Lu.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": pw(`${vL}questPlaceLabel`, {
                      n: String(aw[0]),
                      total: String(aw[1])
                    }),
                    children: pw(`${vL}questPlace`, {
                      n: String(aw[0]),
                      total: String(aw[1])
                    })
                  }), Dw.tier && Dw.core && !nw && (0, Lu.jsx)(rL, {
                    core: Dw.core,
                    t: pw
                  })]
                })
              }), (0, Lu.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: pw(`${vL}${Dw.name[0]}`, RL(Dw.name[1]))
              }), (ew.length > 1 || Ww) && (0, Lu.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [ew.length > 1 && (0, Lu.jsx)(IL, {
                  rows: ew,
                  t: pw
                }), Ww && (0, Lu.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": uw,
                  onClick: () => {
                    jw(!uw)
                  },
                  children: [(0, Lu.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: pw(`${vL}questStepsToggle`, {
                      done: String(Qw),
                      total: String(ew.length)
                    })
                  }), (0, Lu.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: uw ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, Lu.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Zw.map(((ww, Pw) => {
                  var uw;
                  const jw = ww.current && Dw.depth;
                  return (0, Lu.jsxs)(Fw.Fragment, {
                    children: [(null !== (uw = gw[Pw]) && void 0 !== uw ? uw : 0) > 0 && (0, Lu.jsx)(aQ, {
                      amount: gw[Pw],
                      t: pw
                    }), (0, Lu.jsx)(XL, {
                      row: ww,
                      view: Dw,
                      t: pw,
                      extra: jw && (0, Lu.jsx)(hQ, {
                        depth: jw,
                        store: Uw,
                        t: pw
                      })
                    })]
                  }, ww.id)
                })), (null !== (Pw = gw[Zw.length]) && void 0 !== Pw ? Pw : 0) > 0 && (0, Lu.jsx)(aQ, {
                  amount: gw[Zw.length],
                  t: pw
                }), Dw.also.length > 0 && (0, Lu.jsx)(EQ, {
                  also: Dw.also,
                  view: Dw,
                  t: pw
                })]
              }), uw && Dw.reward && (0, Lu.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [pw(`${vL}questReward`), (0, Lu.jsx)(cL, {
                  item: Dw.reward
                }), yL(pw, Dw.itemNames[Dw.reward], Dw.reward)]
              })]
            }), Dw.side && (0, Lu.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [MD(Dw, Date.now()) && (0, Lu.jsx)(AQ, {
                pulse: Dw.sideCameUpAt
              }), (0, Lu.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: pw(`${vL}questSide`)
              }), (0, Lu.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: pw(`${vL}${Dw.side.name[0]}`, RL(Dw.side.name[1]))
              }), (0, Lu.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, Lu.jsx)(XL, {
                  row: Dw.side.row,
                  view: Dw,
                  t: pw
                })
              })]
            })]
          })
        })
      })
    }
    const dQ = "baf2ToastView";
    class HQ {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = ww, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: ww,
          holdMs: Pw
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const ww = this.dropCovered();
          ww && this.show(ww.message, ww.holdMs)
        }), 250));
        const Uw = this.dropCovered();
        null !== Uw && (Uw.holdMs > 0 || "baf2ToastCelebrate" === Uw.message.baf2ToastStyle) && "baf2ToastCelebrate" !== ww.baf2ToastStyle && this.show(Uw.message, Uw.holdMs);
        const Fw = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== ww.baf2ToastStyle && Fw > 0) return this.pending = {
          message: ww,
          holdMs: Pw
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const ww = this.pending;
          this.pending = null, ww && this.present(ww.message, ww.holdMs)
        }), Fw));
        this.present(ww, Pw)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(ww, Pw) {
        this.clearTimers(), this.pending = null;
        const Uw = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: ww.baf2ToastText,
          style: ww.baf2ToastStyle,
          swapped: Uw,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === ww.baf2ToastStyle ? 1500 : Pw), this.Kt();
        const Fw = Math.min(8e3, Math.max(1e3, ww.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), Fw)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Kt(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Kt()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const ww = this.covering;
        return this.covering = null, ww
      }
      Kt() {
        sD.l.Kt(dQ, this.view, !0)
      }
    }
    var qQ = Uw(97);
    const MQ = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function mQ(ww) {
      let {
        store: Pw
      } = ww;
      const Uw = (0, iL.m)(dQ, Pw.get()),
        Fw = null !== (0, pD.p)(),
        Dw = Uw && (0, Lu.jsxs)("div", {
          className: KD()("Baf2Toast", MQ[Uw.style], {
            Swapped: Uw.swapped,
            Leaving: Uw.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === Uw.style && (0, Lu.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, Lu.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, Lu.jsx)(gD.d, {
              text: Uw.text
            })
          })]
        }, Uw.id);
      return Fw ? (0, qQ.createPortal)((0, Lu.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Dw
      }), document.body) : (0, Lu.jsx)(eQ.f, {
        children: Dw
      })
    }
    const fQ = "baf2AreaView";
    class BQ {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(ww, Pw) {
        Pw && function(ww) {
          return "home" === ww.baf2AreaPlace && void 0 !== ww.baf2AreaNameText
        }(ww) ? this.held = ww : this.show(ww)
      }
      release() {
        const ww = this.held;
        null !== ww && this.show(ww)
      }
      show(ww) {
        this.clearTimer(), this.held = null;
        const Pw = void 0 === ww.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: ww,
          ms: Pw
        }, this.Kt(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Kt()
        }), Pw)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Kt() {
        sD.l.Kt(fQ, this.view, !0)
      }
    }

    function zQ(ww) {
      var Pw;
      let {
        store: Uw
      } = ww;
      const {
        t: Fw
      } = (0, hD.F)(), Dw = (0, iL.m)(fQ, Uw.get());
      if (!Dw) return null;
      const {
        area: uw
      } = Dw, jw = uw.baf2AreaResetMinutes;
      return (0, Lu.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": uw.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Dw.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Lu.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), uw.baf2AreaHeading && (0, Lu.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: Fw(uw.baf2AreaHeading)
        }), (0, Lu.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (Pw = uw.baf2AreaNameText) && void 0 !== Pw ? Pw : Fw(uw.baf2AreaName)
        }), uw.baf2AreaNote && (0, Lu.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: Fw(uw.baf2AreaNote)
        }), void 0 !== jw && (0, Lu.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: Fw("buildAFactory2Game:areaWildsReset", {
            time: pu(Fw, 60 * jw)
          })
        })]
      }, Dw.id)
    }
    const YQ = "baf2GearGauge";
    class SQ {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      oe(ww) {
        var Pw;
        if (this.clearLinger(), null === ww.gearPowerKind) return void this.set(null);
        const Uw = "jetpack" === ww.gearPowerKind && (Fw = ww.gearChargeState, Dw = ww.gearCharge, "flying" === Fw || "charging" === Fw || "outOfCharge" === Fw || "ceiling" === Fw || "offPlot" === Fw || "noPower" === Fw && Dw <= 0);
        var Fw, Dw;
        const uw = !0 === (null === (Pw = this.view) || void 0 === Pw ? void 0 : Pw.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          jw = Uw || "jetpack" === ww.gearPowerKind && uw;
        this.set({
          gauge: ww,
          jetShown: jw
        }), jw && !Uw && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(ww) {
        this.view = ww, sD.l.Kt(YQ, ww, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const iQ = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function kQ(ww) {
      let {
        store: Pw
      } = ww;
      const Uw = (0, iL.m)(YQ, Pw.get());
      return Uw ? "jetpack" === Uw.gauge.gearPowerKind ? (0, Lu.jsx)(xQ, {
        view: Uw
      }) : (0, Lu.jsx)(GQ, {
        gauge: Uw.gauge
      }) : null
    }

    function xQ(ww) {
      let {
        view: Pw
      } = ww;
      const {
        t: Uw
      } = (0, hD.F)(), {
        gauge: Fw
      } = Pw, Dw = Fw.gearChargeMax > 0 ? Math.max(0, Math.min(1, Fw.gearCharge / Fw.gearChargeMax)) : 0, uw = iQ[Fw.gearChargeState], jw = uw ? Uw(uw) : null;
      return (0, Lu.jsxs)("div", {
        className: KD()("Baf2JetArc", {
          Shown: Pw.jetShown,
          Low: Dw < .2,
          Warm: Dw >= .2 && Dw < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - Dw)
        },
        "aria-hidden": !Pw.jetShown,
        children: [(0, Lu.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, Lu.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: vQ,
            pathLength: 100
          }), (0, Lu.jsx)("path", {
            className: "Baf2JetArcFill",
            d: vQ,
            pathLength: 100
          })]
        }), (0, Lu.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * Dw), "%"]
        }), jw && (0, Lu.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: jw
        })]
      })
    }

    function GQ(ww) {
      let {
        gauge: Pw
      } = ww;
      const {
        t: Uw
      } = (0, hD.F)(), Fw = function(ww, Pw) {
        switch (Pw.gearPowerKind) {
          case "skyPack":
            return ww("buildAFactory2Game:gearSkyPack", {
              charge: Pw.gearCharge,
              max: Pw.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return ww("buildAFactory2Game:gearIslandDraw", {
              power: uP(Pw.gearIslandPower),
              cost: uP(Pw.gearCostPerUse)
            });
          case "barrier":
            return ww("buildAFactory2Game:gearBarrier", {
              shield: Math.round(Pw.gearCharge),
              max: Pw.gearChargeMax,
              power: uP(Pw.gearIslandPower)
            });
          default:
            return null
        }
      }(Uw, Pw);
      return null === Fw ? null : (0, Lu.jsx)(eQ.f, {
        children: (0, Lu.jsx)("div", {
          className: KD()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === Pw.gearChargeState || "outOfCharge" === Pw.gearChargeState
          }),
          role: "status",
          children: Fw
        })
      })
    }
    const vQ = (() => {
      const ww = ww => {
        const Pw = ww * Math.PI / 180;
        return `${(40*Math.cos(Pw)).toFixed(2)} ${(40*Math.sin(Pw)).toFixed(2)}`
      };
      return `M ${ww(160)} A 40 40 0 1 1 ${ww(380)}`
    })();
    class CQ {
      constructor(ww) {
        this.onElement = ww, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      oe(ww) {
        let Pw = ww.baf2LabelsReset || ww.baf2LabelsIsland !== this.island;
        Pw && (this.labels.clear(), this.island = ww.baf2LabelsIsland);
        for (const [Uw, Fw, Dw, uw, jw] of ww.baf2LabelsList) {
          const ww = `${Uw},${Fw},${Dw}`,
            pw = this.labels.get(ww);
          null === uw ? Pw = this.labels.delete(ww) || Pw : pw && pw.item === uw && (pw.count === jw || pw.count >= 0 && jw >= 0) ? pw.count !== jw && (pw.count = jw, this.writeCount(ww, jw)) : (this.labels.set(ww, {
            key: ww,
            pos: [Uw, Fw, Dw],
            item: uw,
            count: jw
          }), this.writeCount(ww, jw), Pw = !0)
        }
        if (this.changes++, Pw) {
          this.snapshot = [...this.labels.values()];
          for (const ww of this.listeners) ww()
        }
      }
      bindCount(ww) {
        const Pw = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${ww}`;
        let Uw = this.countRefs.get(Pw);
        return Uw || (Uw = Uw => {
          var Fw, Dw;
          Uw ? (this.countElements.set(Pw, Uw), this.writeCount(ww, null !== (Fw = null === (Dw = this.labels.get(ww)) || void 0 === Dw ? void 0 : Dw.count) && void 0 !== Fw ? Fw : -1)) : (this.countElements.delete(Pw), this.countRefs.delete(Pw))
        }, this.countRefs.set(Pw, Uw)), Uw
      }
      setCountWords(ww) {
        this.countWords = ww;
        for (const [Pw, Uw] of this.labels) this.writePart(`words|${Pw}`, ww(Uw.count), Uw.count)
      }
      writeCount(ww, Pw) {
        this.writePart(`bare|${ww}`, uu(Pw), Pw), this.countElements.has(`words|${ww}`) && this.writePart(`words|${ww}`, this.countWords(Pw), Pw)
      }
      writePart(ww, Pw, Uw) {
        const Fw = this.countElements.get(ww);
        if (!Fw || Uw < 0) return;
        const Dw = Fw.firstChild;
        Dw && 3 === Dw.nodeType && !Dw.nextSibling ? Dw.nodeValue !== Pw && (Dw.nodeValue = Pw) : Fw.textContent !== Pw && (Fw.textContent = Pw)
      }
      list() {
        return this.snapshot
      }
      at(ww) {
        return this.labels.get(`${ww[0]},${ww[1]},${ww[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      bind(ww) {
        let Pw = this.refs.get(ww);
        return Pw || (Pw = Pw => {
          const Uw = this.elements.get(ww);
          var Fw, Dw;
          Uw && (null === (Fw = this.onElement) || void 0 === Fw || Fw.call(this, Uw, !1));
          Pw ? (this.elements.set(ww, Pw), null === (Dw = this.onElement) || void 0 === Dw || Dw.call(this, Pw, !0)) : (this.elements.delete(ww), this.refs.delete(ww))
        }, this.refs.set(ww, Pw)), Pw
      }
      onAfterRender(ww, Pw, Uw, Fw) {
        for (const Dw of this.snapshot) {
          const uw = this.elements.get(Dw.key);
          if (!uw) continue;
          if (Fw(Dw.key)) {
            (0, Ge.f)(uw, !0);
            continue
          }
          const jw = (0, ce.b)(uw, ww, Pw, Dw.pos, 1.1, 24);
          jw && Uw.add(jw, uw, 0, !1)
        }
      }
    }
    const yQ = (0, Fw.memo)((function(ww) {
        let {
          item: Pw
        } = ww;
        return (0, Lu.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, Lu.jsx)(ZD.e, {
            itemName: Pw,
            amount: 0
          })
        })
      })),
      RQ = (0, Fw.memo)((function(ww) {
        let {
          label: Pw,
          bindRef: Uw,
          countRef: Fw,
          wordsRef: Dw
        } = ww;
        return (0, Lu.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: Uw,
          hidden: !0,
          children: [(0, Lu.jsx)(yQ, {
            item: Pw.item
          }), Pw.count >= 0 && (0, Lu.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, Lu.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: Dw
            }), (0, Lu.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: Fw
            })]
          })]
        })
      })),
      OQ = (0, Fw.memo)((function(ww) {
        let {
          store: Pw
        } = ww;
        const {
          t: Uw
        } = (0, hD.F)(), [Dw, uw] = (0, Fw.useState)((() => Pw.list()));
        return (0, Fw.useEffect)((() => (uw(Pw.list()), Pw.subscribe((() => {
          uw(Pw.list())
        })))), [Pw]), (0, Fw.useEffect)((() => {
          Pw.setCountWords((ww => Uw("buildAFactory2Game:labelSiloCount", {
            count: uu(ww)
          })))
        }), [Pw, Uw]), (0, Lu.jsx)("div", {
          className: "Baf2IslandLabels",
          children: Dw.map((ww => -2 === ww.count ? null : (0, Lu.jsx)(RQ, {
            label: ww,
            bindRef: Pw.bind(ww.key),
            countRef: Pw.bindCount(ww.key),
            wordsRef: Pw.bindCount(ww.key, "words")
          }, ww.key)))
        })
      })),
      cQ = {
        read: () => !0,
        write: () => {}
      };

    function TQ(ww) {
      return `${ww[0]},${ww[1]},${ww[2]}`
    }

    function JQ(ww) {
      let [Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw, tw, ew] = ww;
      const Qw = void 0 === tw || void 0 === ew ? function(ww) {
        return [Math.floor((ww - 1) / 2), 0]
      }(uw) : [tw, ew];
      return {
        kind: 0 === ow ? "reactor" : "battery",
        box: YU([Pw, Uw, Fw], Dw, uw, jw, pw, Qw),
        formed: 1 === Lw,
        level: Kw
      }
    }
    class VQ {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cQ;
        this.guideSetting = ww, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = ww.read()
      }
      oe(ww) {
        var Pw;
        const Uw = new Map;
        for (const Fw of ww.baf2RxPlanList) {
          const ww = JQ(Fw);
          Uw.set(TQ(ww.box.ctrl), ww)
        }
        this.plans = Uw, this.layouts = new Map((null !== (Pw = ww.baf2RxLayouts) && void 0 !== Pw ? Pw : []).map((ww => {
          let [Pw, Uw, Fw, Dw] = ww;
          return [TQ([Pw, Uw, Fw]), Dw]
        }))), this.predicted.clear(), ww.baf2RxFormedAt && (this.formed = {
          ctrl: ww.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const Fw of [...this.startersOff]) {
          const ww = Uw.get(Fw);
          ww && !ww.formed || this.startersOff.delete(Fw)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((ww => this.planByKey(ww)))
      }
      planAt(ww) {
        return this.planByKey(TQ(ww))
      }
      predictSize(ww, Pw) {
        this.predicted.set(TQ(ww), Pw), this.changed()
      }
      unpredict(ww) {
        this.predicted.delete(TQ(ww)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(ww) {
        var Pw;
        const Uw = TQ(ww);
        return this.predicted.has(Uw) ? null : null !== (Pw = this.layouts.get(Uw)) && void 0 !== Pw ? Pw : null
      }
      showsStarter(ww) {
        return !this.startersOff.has(TQ(ww))
      }
      setStarter(ww, Pw) {
        const Uw = TQ(ww);
        Pw ? this.startersOff.delete(Uw) : this.startersOff.add(Uw), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(ww) {
        this.guide = ww, this.guideSetting.write(ww), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(ww) {
        const Pw = this.plans.get(ww);
        if (!Pw) return null;
        const Uw = this.predicted.get(ww);
        return Uw ? {
          ...Pw,
          box: iU(Pw.box, Pw.kind, Uw[0], Uw[1], Uw[2])
        } : Pw
      }
      changed() {
        this.version++;
        for (const ww of this.listeners) ww()
      }
    }
    var rQ = Uw(958),
      IQ = Uw(66223);

    function XQ(ww, Pw) {
      const Uw = ww.w - 2,
        Fw = ww.d - 2;
      return 1 === function(ww, Pw, Uw, Fw) {
        const [Dw, uw, jw] = ww;
        if (Number(Dw <= 2) + Number(uw <= 2) + Number(jw <= 2) >= 2) return function(ww, Pw, Uw) {
          return (ww + Pw + Uw) % 2 === 0 ? 1 : 3
        }(Pw, Uw, Fw);
        const [pw, ow] = Dw >= uw && Dw >= jw ? [Uw, Fw] : uw >= jw ? [Pw, Fw] : [Pw, Uw];
        return pw % 2 === 0 && ow % 2 === 0 ? 1 : 3
      }([Uw, ww.h - 2, Fw], Pw % Uw, Math.floor(Pw / (Uw * Fw)), Math.floor(Pw / Uw) % Fw) ? "rod" : "channel"
    }

    function NQ(ww, Pw, Uw) {
      if ("reactor" !== ww.kind || ww.formed || !Pw) return !1;
      const Fw = GU(ww.box);
      for (let Dw = 0; Dw < Fw; Dw++) {
        const ww = Uw(Dw);
        if (null !== ww && sU(ww)) return !1
      }
      return !0
    }

    function bQ(ww, Pw, Uw, Fw, Dw) {
      var uw;
      let jw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const pw = cU(ww.box, Pw),
        ow = rU(ww.kind, pw, Uw);
      if ("wrong" === ow || "blocked" === ow) return "wrong";
      if (!Dw) return null;
      if ("inside" === pw && "reactor" === ww.kind && "Air" === aU(Uw)) {
        if (null !== jw) {
          var Lw;
          const Uw = St[it(jw, TU(ww.box, Pw))];
          return Uw && null !== (Lw = uo(Uw)) && void 0 !== Lw ? Lw : null
        }
        if (Fw) return XQ(ww.box, TU(ww.box, Pw))
      }
      if ("missing" !== ow) return null;
      const Kw = IU(ww.kind, pw);
      return null === Kw ? null : null !== (uw = uo(Kw)) && void 0 !== uw ? uw : null
    }
    const wh = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Ph(ww, Pw, Uw) {
      const Fw = Uw => {
        const Fw = Pw(RU(ww.box, Uw));
        return null !== Fw && function(ww, Pw) {
          return "reactor" !== ww.kind || Pw !== CU(ww.box) && "inside" !== cU(ww.box, Pw)
        }(ww, Uw) && "ok" !== rU(ww.kind, cU(ww.box, Uw), Fw)
      };
      if (Uw) {
        const uw = OU(ww.box, [Math.floor(Uw[0]), Math.floor(Uw[1]), Math.floor(Uw[2])]);
        if (uw >= 0 && (Fw(uw) || (Dw = uw, "reactor" === ww.kind && "inside" === cU(ww.box, Dw) && "Air" === Pw(RU(ww.box, Dw))))) return uw
      }
      var Dw;
      const uw = GU(ww.box);
      for (let jw = 0; jw < uw; jw++)
        if (Fw(jw)) return jw;
      return -1
    }

    function Uh(ww, Pw) {
      return Math.floor(Pw / (ww.w * ww.d))
    }

    function Fh(ww, Pw, Uw) {
      return Uw >= 0 && Uh(ww, Pw) > Uh(ww, Uw)
    }

    function Dh(ww, Pw) {
      return Pw >= 0 && ww.h >= 3 && Uh(ww, Pw) === ww.h - 1
    }

    function uh(ww) {
      const Pw = aU(ww);
      return Pw === LU || "Collider" === Pw || "Laser" === Pw || Pw.startsWith("_Collider ")
    }

    function jh(ww, Pw, Uw, Fw) {
      if (Fw(ww)) return null;
      if (!wh.every((Pw => {
          let [Fw, Dw, uw] = Pw;
          const jw = Uw([ww[0] + Fw, ww[1] + Dw, ww[2] + uw]);
          return null !== jw && !mU("reactor", jw) && "reactor" !== AU(jw)
        }))) return null;
      const Dw = fU("reactor").min,
        uw = YU([ww[0], ww[1], ww[2]], function(ww, Pw) {
          const Uw = Pw[0] - (ww[0] + .5),
            Fw = Pw[2] - (ww[2] + .5);
          return Math.abs(Uw) >= Math.abs(Fw) ? Uw >= 0 ? 2 : 4 : Fw >= 0 ? 1 : 3
        }(ww, Pw), Dw, Dw, Dw, SU("reactor", Dw)),
        jw = CU(uw);
      let pw = !0;
      for (let ow = 0; ow < GU(uw) && pw; ow++) {
        if (ow === jw) continue;
        const ww = RU(uw, ow),
          Pw = Uw(ww);
        pw = !Fw(ww) && (null === Pw || !uh(Pw))
      }
      return {
        box: uw,
        fits: pw
      }
    }
    const ph = Do,
      oh = "baf2Goal",
      Lh = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      Kh = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      th = .4;

    function eh(ww, Pw) {
      let [Uw, Fw, Dw] = ww;
      const uw = (0, IQ.r)([Uw - .02, Fw - .02, Dw - .02], [Uw + 1.02, Fw + 1.02, Dw + 1.02], .07);
      return Pw && (uw.push([
        [Uw + .5, Fw + 1 + .7, Dw + .5],
        [.08, 1.4, .08]
      ]), uw.push([
        [Uw + .5, Fw + 1 + 1.4 + .2, Dw + .5],
        [th, th, th]
      ])), uw
    }

    function Qh(ww, Pw) {
      let [Uw, Fw, Dw] = Pw;
      return ww.isBlockInLoadedChunk(Uw, Fw, Dw) ? ww.blockIdToBlockName(ww.getBlockId(Uw, Fw, Dw)) : null
    }
    let hh = null;
    const Eh = new Set;
    let Zh = null;

    function gh(ww) {
      hh = ww;
      for (const Pw of Eh) Pw(ww)
    }
    class Wh {
      constructor(ww) {
        var Pw;
        this.plans = ww, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (Pw = ww => {
          var Pw, Uw;
          this.setGoal(null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.goal) && void 0 !== Pw ? Pw : null, null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.startsBattery) && void 0 !== Uw && Uw)
        }, Zh ??= [sD.l.subscribe("setDirectionArrow", (ww => {
          let {
            id: Pw,
            position: Uw,
            text: Fw
          } = ww;
          Pw === oh && gh({
            goal: [Math.floor(Uw[0]), Math.floor(Uw[1]), Math.floor(Uw[2])],
            startsBattery: JSON.stringify(null !== Fw && void 0 !== Fw ? Fw : null).includes("arrowStartBattery")
          })
        })), sD.l.subscribe("clearDirectionArrow", (ww => {
          let {
            id: Pw
          } = ww;
          null !== Pw && Pw !== oh || gh(null)
        }))], Eh.add(Pw), Pw(hh), () => {
          Eh.delete(Pw)
        })
      }
      onAfterRender(ww, Pw) {
        const Uw = performance.now();
        if (this.cues.length > 0) {
          const Pw = .55 + .45 * Math.sin(Uw / 1100 * Math.PI * 2);
          for (const Uw of this.cues) ww.setGameMesh(Uw, {
            visibility: Pw
          })
        }
        if (Uw - this.lastCheckMs < 150) return;
        this.lastCheckMs = Uw;
        const Fw = this.plans.all().filter((ww => {
            const [Uw, Fw, Dw] = ww.box.ctrl;
            return (!ww.formed || null !== this.plans.layoutOf(ww.box.ctrl)) && (Uw - Pw[0]) ** 2 + (Fw - Pw[1]) ** 2 + (Dw - Pw[2]) ** 2 <= 2304
          })),
          Dw = function(ww, Pw) {
            const Uw = rQ.h.ft,
              Fw = new Map;
            for (const uw of Pw) {
              const Pw = RU(uw.box, 0),
                jw = RU(uw.box, GU(uw.box) - 1),
                pw = [Math.min(Pw[0], jw[0]), Math.min(Pw[1], jw[1]), Math.min(Pw[2], jw[2])].map((ww => Math.floor(ww / Uw))),
                ow = [Math.max(Pw[0], jw[0]), Math.max(Pw[1], jw[1]), Math.max(Pw[2], jw[2])].map((ww => Math.floor(ww / Uw)));
              for (let Uw = pw[0]; Uw <= ow[0]; Uw++)
                for (let Pw = pw[1]; Pw <= ow[1]; Pw++)
                  for (let uw = pw[2]; uw <= ow[2]; uw++) {
                    var Dw;
                    Fw.set(`${Uw},${Pw},${uw}`, null !== (Dw = ww.getChunkVersion(Uw, Pw, uw)) && void 0 !== Dw ? Dw : -1)
                  }
            }
            return Fw
          }(ww, Fw);
        this.plans.getVersion() === this.storeVersion && (function(ww, Pw) {
          if (ww.size !== Pw.size) return !1;
          for (const [Uw, Fw] of ww)
            if (Pw.get(Uw) !== Fw) return !1;
          return !0
        }(Dw, this.chunkVersions) || Uw - this.lastRescanMs < 600) || (this.lastRescanMs = Uw, this.storeVersion = this.plans.getVersion(), this.chunkVersions = Dw, this.redraw(ww, Fw))
      }
      dispose(ww) {
        this.unwatch(), hh = null, this.clearMeshes(ww), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(ww, Pw) {
        var Uw;
        (null === ww || void 0 === ww ? void 0 : ww.join()) === (null === (Uw = this.goal) || void 0 === Uw ? void 0 : Uw.join()) && Pw === this.startsBattery || (this.goal = ww, this.startsBattery = Pw, this.storeVersion = -1)
      }
      redraw(ww, Pw) {
        const Uw = Pw => Qh(ww, Pw),
          Fw = new Map,
          Dw = [],
          uw = this.plans.guideOn();
        for (const Lw of Pw) {
          const ww = uw && NQ(Lw, this.plans.showsStarter(Lw.box.ctrl), (ww => Uw(RU(Lw.box, ww)))),
            Pw = "reactor" === Lw.kind ? this.plans.layoutOf(Lw.box.ctrl) : null,
            jw = uw && !Lw.formed ? Ph(Lw, Uw, this.goal) : -1;
          jw >= 0 && Dw.push([RU(Lw.box, jw), Dh(Lw.box, jw)]);
          const pw = GU(Lw.box);
          for (let Dw = 0; Dw < pw; Dw++) {
            const pw = RU(Lw.box, Dw),
              ow = Uw(pw),
              Kw = null === ow ? null : bQ(Lw, Dw, ow, ww, uw, Pw);
            if (null !== Kw) {
              const ww = "wrong" !== Kw && Fh(Lw.box, Dw, jw),
                Pw = ww ? `${Kw}Dim` : Kw;
              let Uw = Fw.get(Pw);
              Uw || (Uw = {
                draw: {
                  ghost: Kw,
                  dim: ww
                },
                list: []
              }, Fw.set(Pw, Uw)), Uw.list.push(pw)
            }
          }
        }
        if (uw && this.startsBattery && this.goal) {
          const [ww, Pw, Dw] = this.goal, uw = [];
          for (const [Fw, jw, pw] of Lh) {
            const ow = [ww + Fw, Pw + jw, Dw + pw];
            "Air" === Uw(ow) && uw.push(ow)
          }
          if (uw.length > 0) {
            var jw;
            const ww = null !== (jw = Fw.get("cell")) && void 0 !== jw ? jw : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            ww.list.push(...uw), Fw.set("cell", ww)
          }
        }
        const pw = [...Fw.keys()].sort(),
          ow = [...pw.map((ww => `${ww}:${Fw.get(ww).list.join(";")}`)), `cue:${Dw.join(";")}`].join("|");
        if (ow !== this.shownKey) {
          this.shownKey = ow, this.clearMeshes(ww);
          for (const Pw of pw) {
            const {
              draw: Uw,
              list: Dw
            } = Fw.get(Pw);
            this.meshes.push(this.build(ww, Uw, Dw))
          }
          for (const [Pw, Uw] of Dw) this.cues.push((0, IQ.n)(ww, eh(Pw, Uw), Kh))
        }
      }
      build(ww, Pw, Uw) {
        let {
          ghost: Fw,
          dim: Dw
        } = Pw;
        const {
          size: uw,
          colour: jw,
          alpha: pw
        } = ph[Fw], ow = Uw[0], Lw = [], Kw = [];
        for (const [tw, ew, Qw] of Uw)(0, IQ.i)(Lw, Kw, [tw - ow[0] + .5, ew - ow[1] + .5, Qw - ow[2] + .5], [uw, uw, uw]);
        return ww.createGameMesh({
          positions: Lw,
          indices: Kw
        }, {
          rgb: jw,
          alpha: pw * (Dw ? .3 : 1)
        }, ow)
      }
      clearMeshes(ww) {
        for (const Pw of [...this.meshes, ...this.cues]) ww.disposeGameMesh(Pw);
        this.meshes = [], this.cues = []
      }
    }
    const nh = [.56, .83, 1],
      sh = [1, .3, .25];
    class ah {
      constructor(ww) {
        this.plans = ww, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ww, Pw, Uw) {
        var Fw;
        const Dw = performance.now();
        if (Dw - this.lastCheckMs < 150) return;
        this.lastCheckMs = Dw;
        const uw = Pw => Qh(ww, Pw),
          jw = null === (Fw = ww.oR(Pw)) || void 0 === Fw ? void 0 : Fw.name,
          pw = jw && "Reactor Frame" === aU(jw) ? ww.getTargetedBlock() : null,
          ow = pw ? [pw.lQ[0], pw.lQ[1], pw.lQ[2]] : null,
          Lw = null !== ow && "Air" === uw(ow) && ow.every(((ww, Pw) => Math.abs(ww + .5 - Uw[Pw]) <= 8)) ? jh(ow, Uw, uw, (ww => this.inPlan(ww))) : null,
          Kw = Lw ? `${Lw.box.ctrl.join()}|${Lw.box.rot}|${Lw.fits}` : "";
        Kw !== this.shownKey && this.show(ww, Kw, Lw)
      }
      dispose(ww) {
        this.clear(ww), this.shownKey = ""
      }
      inPlan(ww) {
        return this.plans.all().some((Pw => OU(Pw.box, ww) >= 0))
      }
      show(ww, Pw, Uw) {
        if (this.clear(ww), this.shownKey = Pw, !Uw) return;
        const {
          box: Fw,
          fits: Dw
        } = Uw, uw = Dw ? nh : sh, {
          lo: jw,
          hi: pw
        } = to(Fw);
        this.meshes.push((0, IQ.n)(ww, (0, IQ.r)(jw, pw, .05), {
          rgb: uw,
          alpha: 1
        }));
        const ow = [],
          Lw = RU(Fw, 0)[1];
        for (let Kw = 0; Kw < Fw.w * Fw.d; Kw++) {
          const [ww, , Pw] = RU(Fw, Kw);
          ow.push([
            [ww + .5, Lw + .02 + .01, Pw + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, IQ.n)(ww, ow, {
          rgb: uw,
          alpha: .25
        }))
      }
      clear(ww) {
        for (const Pw of this.meshes) ww.disposeGameMesh(Pw);
        this.meshes = []
      }
    }
    const Ah = "buildAFactory2Game:";

    function lh(ww, Pw, Uw) {
      const Fw = ww => {
          const [Uw, Fw, Dw] = ww.box.ctrl;
          return Uw === Pw[0] && Fw === Pw[1] && Dw === Pw[2]
        },
        Dw = ww.find((ww => Fw(ww) || OU(ww.box, Pw) >= 0));
      if (!Dw) return null;
      const uw = function(ww, Pw, Uw) {
        const {
          w: Fw,
          h: Dw,
          d: uw
        } = ww.box, jw = "reactor" === ww.kind ? `${Ah}rxTitle` : `${Ah}batTitle`;
        if (ww.formed) return {
          key: `${Ah}lookPlanFormed`,
          kindKey: jw,
          w: Fw,
          h: Dw,
          d: uw,
          count: 0
        };
        let pw = 0,
          ow = 0;
        for (let Kw = 0; Kw < GU(ww.box); Kw++) {
          const Pw = Uw(RU(ww.box, Kw)),
            Fw = null === Pw ? "ok" : rU(ww.kind, cU(ww.box, Kw), Pw);
          pw += "missing" === Fw ? 1 : 0, ow += "wrong" === Fw || "blocked" === Fw ? 1 : 0
        }
        const Lw = function(ww, Pw, Uw) {
          if (Pw < 0 || null === Uw) return;
          const Fw = cU(ww.box, Pw),
            Dw = rU(ww.kind, Fw, Uw);
          return "blocked" === Dw ? `${Ah}lookWhy_blocked` : "wrong" === Dw ? "ctrl" === Fw ? `${Ah}lookWhy_ctrl` : `${Ah}lookWhy_reactor_${Fw}` : void 0
        }(ww, OU(ww.box, Pw), Uw([Pw[0], Pw[1], Pw[2]]));
        if (pw > 0) return {
          key: `${Ah}lookPlanToBuild`,
          kindKey: jw,
          w: Fw,
          h: Dw,
          d: uw,
          count: pw,
          why: Lw
        };
        if (ow > 0) return {
          key: `${Ah}lookPlanTakeOut`,
          kindKey: jw,
          w: Fw,
          h: Dw,
          d: uw,
          count: ow,
          why: Lw
        };
        return {
          key: "reactor" === ww.kind ? `${Ah}lookPlanNoRods` : `${Ah}lookPlanDone`,
          kindKey: jw,
          w: Fw,
          h: Dw,
          d: uw,
          count: 0
        }
      }(Dw, Pw, Uw);
      return "reactor" === Dw.kind && Fw(Dw) ? {
        ...uw,
        ctrl: !0
      } : uw
    }

    function dh(ww, Pw) {
      return ww === Pw || null !== ww && null !== Pw && ww.key === Pw.key && ww.kindKey === Pw.kindKey && ww.w === Pw.w && ww.h === Pw.h && ww.d === Pw.d && ww.count === Pw.count && ww.why === Pw.why && ww.ctrl === Pw.ctrl
    }

    function Hh() {
      return performance.now()
    }
    class qh {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hh;
        this.now = ww, this.sentAt = void 0, this.sentAt = ww()
      }
      answered() {
        return this.age() > AD.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class Mh {
      constructor() {
        this.echoes = []
      }
      add(ww) {
        this.echoes = this.echoes.filter((ww => !ww.answered())), this.echoes.push(ww)
      }
      answered() {
        var ww, Pw;
        return null === (ww = null === (Pw = this.echoes.at(-1)) || void 0 === Pw ? void 0 : Pw.answered()) || void 0 === ww || ww
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((ww => ww.answered()))
      }
      age() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.echoes.at(-1)) || void 0 === Pw ? void 0 : Pw.age()) && void 0 !== ww ? ww : null
      }
      clear() {
        this.echoes = []
      }
    }
    class mh {
      constructor(ww) {
        this.send = ww, this.value = null, this.sent = null, this.echoes = new Mh, this.down = !1, this.timer = null
      }
      shown(ww) {
        return null === this.value ? ww : this.down || this.value !== this.sent ? this.value : ww === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), ww) : this.value
      }
      pendingFor(ww) {
        return null !== this.value && this.value === this.sent && ww !== this.value ? this.echoes.age() : null
      }
      assume(ww, Pw) {
        this.disarm(), this.down = !1, this.value = ww, this.sent = ww, this.echoes.clear(), this.echoes.add(Pw)
      }
      press() {
        this.down = !0
      }
      drag(ww) {
        this.value = ww, this.arm(this.down ? 1e3 : 400)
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
      arm(ww) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), ww)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class fh {
      constructor() {
        this.pending = new Map
      }
      set(ww, Pw, Uw) {
        var Fw;
        const Dw = null !== (Fw = this.pending.get(ww)) && void 0 !== Fw ? Fw : {
          on: Pw,
          echoes: new Mh
        };
        Dw.on = Pw, Dw.echoes.add(Uw), this.pending.set(ww, Dw)
      }
      shown(ww) {
        let Pw = ww;
        for (const [Uw, {
            on: Fw,
            echoes: Dw
          }] of this.pending) 0 !== (ww & Uw) === Fw && Dw.agreeCounts() || Dw.answered() ? this.pending.delete(Uw) : Pw = Fw ? Pw | Uw : Pw & ~Uw;
        return Pw
      }
      pendingMask() {
        let ww = 0;
        for (const Pw of this.pending.keys()) ww |= Pw;
        return ww
      }
      pendingFor(ww) {
        let Pw = null;
        for (const [Fw, {
            on: Dw,
            echoes: uw
          }] of this.pending) {
          if (void 0 !== ww && 0 !== (ww & Fw) === Dw) continue;
          const jw = uw.age();
          var Uw;
          if (null !== jw) Pw = Math.max(null !== (Uw = Pw) && void 0 !== Uw ? Uw : 0, jw)
        }
        return Pw
      }
      clear() {
        this.pending.clear()
      }
    }
    class Bh {
      constructor() {
        this.dims = null, this.echoes = new Mh, this.unmet = null
      }
      shown(ww) {
        var Pw;
        return this.dims && (zh(this.dims, ww) && this.echoes.agreeCounts() || this.echoes.answered()) && (zh(this.dims, ww) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Pw = this.dims) && void 0 !== Pw ? Pw : ww
      }
      takeUnmet() {
        const ww = this.unmet;
        return this.unmet = null, ww
      }
      set(ww, Pw) {
        this.dims = ww, this.echoes.add(Pw)
      }
      pendingFor(ww) {
        return null === this.dims || ww && zh(this.dims, ww) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function zh(ww, Pw) {
      return ww[0] === Pw[0] && ww[1] === Pw[1] && ww[2] === Pw[2]
    }
    class Yh {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hh;
        this.now = ww, this.taps = new Map
      }
      tap(ww, Pw, Uw) {
        return !this.busy(ww) && (this.taps.set(ww, {
          at: this.now(),
          done: Pw
        }), Uw(), !0)
      }
      settle(ww) {
        for (const [Pw, Uw] of [...this.taps]) Uw.done(ww) && this.taps.delete(Pw)
      }
      busy(ww) {
        const Pw = this.taps.get(ww);
        return !!Pw && (!(this.now() - Pw.at >= AD.b) || (this.taps.delete(ww), !1))
      }
      busyIds() {
        const ww = new Set;
        for (const Pw of [...this.taps.keys()]) this.busy(Pw) && ww.add(Pw);
        return ww
      }
      clear() {
        this.taps.clear()
      }
    }

    function Sh() {
      return performance.now()
    }

    function ih(ww) {
      const Pw = ww.baf2RxNeed.map((ww => {
        let [Pw, Uw] = ww;
        return [Pw, Uw]
      }));
      return JSON.stringify([ww.baf2RxFormed, Pw, ww.baf2RxBad, ww.baf2RxCells])
    }

    function kh(ww, Pw) {
      const Uw = 0 !== (Pw & Yw),
        Fw = 0 !== (ww.baf2RxFlags & Yw);
      return !Uw || Fw || "running" !== ww.baf2RxState && "idle" !== ww.baf2RxState ? !Uw && Fw && "scram" === ww.baf2RxState && ww.baf2RxFuel > 0 ? "idle" : ww.baf2RxState : "scram"
    }

    function xh(ww) {
      return JSON.stringify([ww.baf2BatFormed, ww.baf2BatNeed, ww.baf2BatBad])
    }

    function Gh(ww) {
      return ww.join(",")
    }
    class vh {
      constructor() {
        this.listeners = new Set
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      notify() {
        for (const ww of this.listeners) ww()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class Ch {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(ww, Pw) {
        this.lastAt = ww, this.lastUntil = ww + Pw
      }
      answered(ww) {
        return this.lastAt >= ww || ww < this.lastUntil
      }
    }
    class yh {
      constructor(ww, Pw) {
        this.send = ww, this.now = Pw, this.hold = new Bh, this.picked = null, this.notTaken = null
      }
      shown(ww) {
        const Pw = this.hold.shown(ww);
        if (this.hold.takeUnmet() && this.picked) {
          var Uw;
          const {
            plans: Pw,
            ctrl: Fw,
            at: Dw
          } = this.picked;
          this.picked = null, Pw.unpredict(Fw), null === (Uw = this.notTaken) || void 0 === Uw || Uw.call(this, ww, Dw)
        }
        return Pw
      }
      pendingFor(ww) {
        return this.hold.pendingFor(ww)
      }
      LQ(ww, Pw, Uw) {
        ww.predictSize(Pw, Uw), this.picked = {
          plans: ww,
          ctrl: Pw,
          at: this.now()
        }, this.send(zw(Pw, "plan", ...Uw)), this.hold.set(Uw, new qh(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Rh {
      constructor(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Sh;
        this.plans = ww, this.readInterior = Pw, this.sendRequest = Uw, this.now = Fw, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new fh, this.throttle = void 0, this.oneShots = void 0, this.listeners = new vh, this.redraw = null, this.size = new yh(Uw, Fw), this.oneShots = new Yh(Fw), this.throttle = new mh((ww => this.sendEchoed("throttle", ww)))
      }
      set(ww) {
        !ww.baf2RxOpen && this.raw && Gh(this.raw.baf2RxAt) === Gh(ww.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(ww), this.Kt(ww)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ww) {
        this.size.notTaken = ww
      }
      resize(ww) {
        this.raw && (this.size.LQ(this.plans, this.raw.baf2RxAt, ww), this.Kt(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const ww = this.raw.baf2RxAt;
        this.plans.setStarter(ww, !this.plans.showsStarter(ww)), this.Kt(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Kt(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Kt(this.raw)
      }
      send(ww) {
        if (this.raw) {
          for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
          this.sendRequest(zw(this.raw.baf2RxAt, ww, ...Uw))
        }
      }
      tap(ww, Pw) {
        this.raw && this.oneShots.tap(ww, function(ww, Pw) {
          if ("start" === ww) return ww => 0 === (ww.baf2RxFlags & Yw);
          if ("odConfirm" === ww) return ww => 0 !== (ww.baf2RxFlags & Sw);
          const Uw = ih(Pw);
          return ww => ih(ww) !== Uw
        }(ww, this.raw), Pw) && ("start" === ww && (this.startedAt = this.now()), this.Kt(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(Yw, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(ww, Pw) {
        if (!this.raw) return;
        const Uw = ww === Yw ? this.sendEchoed(Pw ? "scram" : "start") : this.sendEchoed("od", Pw ? 1 : 0);
        this.flags.set(ww, Pw, Uw), Pw && ww === Yw && this.throttle.assume(0, Uw), this.Kt(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(ww) {
        this.throttle.drag(ww), this.raw && this.Kt(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Kt(this.raw)
      }
      subscribe(ww) {
        return this.listeners.subscribe(ww)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(ww) {
        for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
        return this.sendRequest(zw(this.raw.baf2RxAt, ww, ...Uw)), new qh(this.now)
      }
      Kt(ww) {
        var Pw;
        this.raw = ww;
        const Uw = this.flags.shown(ww.baf2RxFlags),
          Fw = {
            ...ww,
            baf2RxFlags: Uw,
            baf2RxTarget: this.throttle.shown(ww.baf2RxTarget),
            baf2RxState: kh(ww, Uw)
          },
          Dw = this.size.shown(Fw.baf2RxDims),
          uw = this.throttle.pendingFor(),
          jw = [this.throttle.pendingFor(ww.baf2RxTarget), this.flags.pendingFor(ww.baf2RxFlags), this.size.pendingFor(ww.baf2RxDims)].some((ww => null !== ww)),
          pw = this.oneShots.busyIds(),
          ow = Fw.baf2RxAt;
        let Lw, Kw, tw = null,
          ew = [Math.max(0, Dw[0] - 2), Math.max(0, Dw[1] - 2), Math.max(0, Dw[2] - 2)];
        if (Fw.baf2RxFormed) {
          const [ww, Pw, Uw] = Fw.baf2RxDims;
          ew = [Math.max(0, ww - 2), Math.max(0, Pw - 2), Math.max(0, Uw - 2)], Lw = Array.from(Fw.baf2RxCells, Number), Kw = `${ew.join(",")}:${Fw.baf2RxCells}`
        } else {
          var Qw;
          const ww = null === (Qw = this.plans.planAt(ow)) || void 0 === Qw ? void 0 : Qw.box,
            Pw = ww ? iU(ww, "reactor", ...Dw) : YU(ow, 1, ...Dw, SU("reactor", Dw[0])),
            Uw = this.readInterior(Pw);
          tw = Yp(ew, Uw), Lw = Uw, Kw = `${ew.join(",")}:${Uw.join("")}`
        }(null === (Pw = this.looksOf) || void 0 === Pw ? void 0 : Pw.key) !== Kw && (this.looksOf = {
          key: Kw,
          looks: vp(ew, Lw)
        }), this.view = {
          status: Fw,
          dims: Dw,
          plan: tw,
          inner: ew,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(ow),
          odConfirmed: this.odConfirmed || 0 !== (Fw.baf2RxFlags & Cw),
          guide: this.plans.guideOn(),
          throttlePending: null !== uw,
          pendingFlags: this.flags.pendingMask(),
          busy: pw,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (jw || pw.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Kt(this.raw)
        }), 250))
      }
    }
    class Oh {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sh;
        this.plans = ww, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new vh, this.redraw = null, this.size = new yh(Pw, Uw), this.oneShots = new Yh(Uw)
      }
      set(ww) {
        !ww.baf2BatOpen && this.view && Gh(this.view.status.baf2BatAt) === Gh(ww.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(ww), this.Kt(ww)
      }
      tap(ww, Pw) {
        if (!this.view) return;
        const Uw = xh(this.view.status);
        this.oneShots.tap(ww, (ww => xh(ww) !== Uw), Pw) && this.Kt(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ww) {
        this.size.notTaken = ww
      }
      resize(ww) {
        this.view && (this.size.LQ(this.plans, this.view.status.baf2BatAt, ww), this.Kt(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Kt(this.view.status)
      }
      subscribe(ww) {
        return this.listeners.subscribe(ww)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Kt(ww) {
        const Pw = this.size.shown(ww.baf2BatDims),
          Uw = this.oneShots.busyIds();
        this.view = {
          status: ww,
          dims: Pw,
          capacity: wo(Pw, ww.baf2BatDims) ? ww.baf2BatCapacity : Rp(...Pw),
          guide: this.plans.guideOn(),
          busy: Uw
        }, this.listeners.notify(), Uw.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Kt(this.view.status)
        }), 250))
      }
    }
    const ch = "buildAFactory2Game:";

    function Th() {
      var ww;
      const Pw = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!Pw) return null;
      const Uw = Pw.querySelector(".ExitButton");
      return function(ww, Pw) {
        const Uw = Pw ? Pw.left - 8 : ww.right;
        return {
          left: ww.left,
          top: ww.top,
          width: Math.max(0, Uw - ww.left),
          height: ww.height
        }
      }(Pw.getBoundingClientRect(), null !== (ww = null === Uw || void 0 === Uw ? void 0 : Uw.getBoundingClientRect()) && void 0 !== ww ? ww : null)
    }
    const Jh = (0, Fw.memo)((function(ww) {
      let {
        store: Pw
      } = ww;
      const {
        t: Uw
      } = (0, hD.F)(), [Dw, uw] = (0, Fw.useState)((() => Pw.get())), [jw, pw] = (0, Fw.useState)((() => performance.now()));
      (0, Fw.useEffect)((() => (uw(Pw.get()), Pw.subscribe((() => {
        uw(Pw.get()), pw(performance.now())
      })))), [Pw]);
      const {
        alarm: ow,
        boomAt: Lw
      } = Dw, Kw = null !== ow && null !== ow.secs, [tw, ew] = (0, Fw.useState)(null);
      (0, Fw.useEffect)((() => {
        if (!Kw) return;
        ew(Th());
        const ww = setInterval((() => {
          pw(performance.now()), ew(Th())
        }), 250);
        return () => {
          clearInterval(ww)
        }
      }), [Kw]);
      const [Qw, hw] = (0, Fw.useState)(!1);
      return (0, Fw.useEffect)((() => {
        if (Lw === -1 / 0) return;
        hw(!0);
        const ww = setTimeout((() => {
          hw(!1)
        }), 1300);
        return () => {
          clearTimeout(ww)
        }
      }), [Lw]), (0, Lu.jsxs)(Lu.Fragment, {
        children: [null !== ow && (0, Lu.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: Uw(ow.hot ? `${ch}rxAlarmSiren` : `${ch}rxAlarmDamaged`, {
            amount: String(ow.damage)
          })
        }), null !== ow && null !== ow.secs && (0, Lu.jsx)("div", {
          className: tw ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== tw && void 0 !== tw ? tw : void 0,
          "aria-live": "assertive",
          children: Uw(`${ch}rxAlarmCountdown`, {
            amount: String((Ew = ow.secs, Zw = jw - ow.receivedAt, Math.max(1, Math.ceil(Ew - Zw / 1e3))))
          })
        }), Qw && (0, Lu.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Ew, Zw
    }));
    class Vh {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      oe(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Uw = ww.baf2RxAlarmAt.join(",");
        let Fw = this.snapshot.boomAt;
        if (ww.baf2RxAlarmBoom) this.byReactor.delete(Uw), Fw = Pw;
        else if (ww.baf2RxAlarmDamage <= 0) this.byReactor.delete(Uw);
        else {
          var Dw;
          this.byReactor.set(Uw, {
            damage: ww.baf2RxAlarmDamage,
            secs: null !== (Dw = ww.baf2RxAlarmSecs) && void 0 !== Dw ? Dw : null,
            hot: !0 === ww.baf2RxAlarmHot,
            receivedAt: Pw
          })
        }
        this.Kt(Fw)
      }
      retain(ww) {
        let Pw = !1;
        for (const Uw of [...this.byReactor.keys()]) ww.has(Uw) || (this.byReactor.delete(Uw), Pw = !0);
        Pw && this.Kt(this.snapshot.boomAt)
      }
      has(ww) {
        return this.byReactor.has(ww)
      }
      get() {
        return this.snapshot
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Kt(ww) {
        let Pw = null;
        for (const Uw of this.byReactor.values())(!Pw || Uw.damage > Pw.damage) && (Pw = Uw);
        this.snapshot = {
          alarm: Pw,
          boomAt: ww
        };
        for (const Uw of this.listeners) Uw()
      }
    }
    const rh = {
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

    function Ih(ww) {
      return [ww[0], ww[1], ww[2]]
    }

    function Xh(ww) {
      return `${ww[0]},${ww[1]},${ww[2]}`
    }
    class Nh {
      constructor(ww) {
        if (this.plans = ww, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var ww;
            return {
              active: this.glows.flatMap((ww => {
                let {
                  record: Pw
                } = ww;
                return Pw ? [Pw] : []
              })),
              log: [...null !== (ww = this.devLog) && void 0 !== ww ? ww : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var ww;
        return null !== (ww = this.devLog) && void 0 !== ww ? ww : []
      }
      check(ww, Pw, Uw) {
        const Fw = new Set(Pw.map((ww => Xh(ww.box.ctrl))));
        for (const jw of function(ww, Pw) {
            const Uw = [],
              Fw = new Map(ww);
            ww.clear();
            for (const Dw of Pw) {
              const Pw = TQ(Dw.box.ctrl),
                uw = Dw.formed ? Dw.level : 0;
              ww.set(Pw, uw), uw > 0 && 0 === Fw.get(Pw) && Uw.push(Dw)
            }
            return Uw
          }(this.levels, this.plans.all())) Fw.has(Xh(jw.box.ctrl)) && this.show(ww, jw, "on", Uw);
        const Dw = this.plans.lastFormed();
        if (null === Dw || Dw.receivedAt <= this.flashedAt) return null;
        this.flashedAt = Dw.receivedAt;
        const uw = function(ww, Pw) {
          var Uw;
          const Fw = TQ(ww);
          return null !== (Uw = Pw.find((ww => TQ(ww.box.ctrl) === Fw))) && void 0 !== Uw ? Uw : null
        }(Dw.ctrl, Pw);
        return uw && this.show(ww, uw, "formed", Uw), uw
      }
      fade(ww, Pw) {
        0 !== this.glows.length && (this.glows = this.glows.filter((Uw => {
          let {
            mesh: Fw,
            glow: Dw,
            startMs: uw,
            record: jw
          } = Uw;
          const pw = (Pw - uw) / rh[Dw].ms;
          return pw >= 1 ? (ww.disposeGameMesh(Fw), jw && (jw.endMs = Pw), !1) : (ww.setGameMesh(Fw, {
            visibility: "formed" === Dw ? 1 - pw : Math.sin(Math.PI * pw)
          }), !0)
        })))
      }
      dispose(ww) {
        for (const {
            mesh: Uw
          }
          of this.glows) ww.disposeGameMesh(Uw);
        this.glows = [], this.levels.clear();
        const Pw = "undefined" !== typeof window ? window : null;
        (null === Pw || void 0 === Pw ? void 0 : Pw.baf2Glows) === this.devAccessor && delete Pw.baf2Glows
      }
      show(ww, Pw, Uw, Fw) {
        const {
          lo: Dw,
          hi: uw
        } = to(Pw.box);
        let jw = null;
        this.devLog && (jw = {
          glow: Uw,
          ctrl: Ih(Pw.box.ctrl),
          lo: Ih(Dw),
          hi: Ih(uw),
          startMs: Fw,
          endMs: null
        }, this.devLog.push(jw), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(ww, Uw, (0, IQ.r)(Dw, uw, rh[Uw].thick)),
          glow: Uw,
          startMs: Fw,
          record: jw
        })
      }
      build(ww, Pw, Uw) {
        const Fw = (0, IQ.n)(ww, Uw, {
          rgb: rh[Pw].colour,
          alpha: 1
        });
        return ww.setGameMesh(Fw, {
          visibility: 0
        }), Fw
      }
    }
    const bh = 1 / .6,
      wE = {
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
        blendMode: hp.g.Standard,
        soft: !0
      },
      PE = {
        ...wE,
        size: [.25, .4],
        count: 2
      };

    function UE(ww) {
      return {
        colours: [ww, ww],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: hp.g.Add,
        soft: !1
      }
    }
    const FE = UE([150, 225, 255]),
      DE = UE([185, 145, 255]),
      uE = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function jE(ww) {
      const Pw = dP[ww];
      return null === Pw.fuelSlot || rP(Pw) ? uE.includes(ww) ? DE : FE : wE
    }
    const pE = {
        kind: "smokePuff"
      },
      oE = [.2, .025, .2];

    function LE(ww, Pw) {
      const [
        [Uw, Fw, Dw],
        [uw, jw, pw]
      ] = ww.colours;
      return {
        texture: ww.soft ? pE : "square_particle",
        capacity: Pw,
        minLifeTime: ww.life[0] / bh,
        maxLifeTime: ww.life[1] / bh,
        minEmitPower: ww.power[0] * bh,
        maxEmitPower: ww.power[1] * bh,
        minSize: ww.size[0],
        maxSize: ww.size[1],
        emitRate: 0,
        gravity: [0, ww.lift * bh * bh, 0],
        dir1: [-ww.spread, 1, -ww.spread],
        dir2: [ww.spread, 1, ww.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Uw, Fw, Dw, ww.alpha],
          maxColor: [uw, jw, pw, ww.alpha]
        }, {
          timeFraction: 1,
          minColor: [Uw, Fw, Dw, 0],
          maxColor: [uw, jw, pw, 0]
        }],
        blendMode: ww.blendMode
      }
    }
    class KE {
      constructor(ww) {
        this.fixed = ww, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(ww, Pw, Uw) {
        var Fw;
        if (Uw === this.lastFrame) return !1;
        this.lastFrame = Uw;
        const Dw = this.at;
        Dw[0] = Pw[0] + .5, Dw[1] = Pw[1] + 1.025, Dw[2] = Pw[2] + .5;
        const uw = null !== (Fw = this.fixed) && void 0 !== Fw ? Fw : pw() ? PE : wE;
        let jw = this.particles.get(uw);
        return jw || (jw = ww.createParticles(function(ww) {
          return LE(ww, Math.ceil(12 * ww.count * ww.life[1]) + ww.count)
        }(uw), {
          pos: Dw,
          half: oE
        }), this.particles.set(uw, jw)), jw.moveTo(Dw), jw.emit(uw.count), !0
      }
      dispose() {
        for (const ww of this.particles.values()) ww.stop();
        this.particles.clear()
      }
    }
    class tE {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(ww) {
        this.indexed = !0;
        for (const Pw of WP) {
          const Uw = jE(Pw);
          for (let Fw = 1; Fw <= 4; Fw++) {
            const Dw = ww.blockNameToBlockId(`${Pw}|meta|rot${Fw}|Running`, !0);
            if (null === Dw) continue;
            let uw = this.pufferIndexByStyle.get(Uw);
            void 0 === uw && (uw = this.pufferList.push(new KE(Uw === wE ? null : Uw)) - 1, this.pufferIndexByStyle.set(Uw, uw)), this.pufferIndexById[Dw] = uw + 1
          }
        }
      }
      onAfterRender(ww, Pw) {
        this.indexed || this.index(ww);
        const Uw = performance.now(),
          Fw = 0 === this.lastMs ? 0 : Math.min(Uw - this.lastMs, 250) / 1e3;
        this.lastMs = Uw, this.frame++, ww.particlesEnabled() ? (this.scan(ww, Pw), this.puff(ww, Fw)) : this.sources = []
      }
      dispose() {
        for (const ww of this.pufferList) ww.dispose();
        this.sources = [], this.found = []
      }
      scan(ww, Pw) {
        0 === this.scanRow && (this.origin = [Math.floor(Pw[0]) - 12, Math.floor(Pw[1]) - 6, Math.floor(Pw[2]) - 12]);
        const Uw = Math.min(this.scanRow + 16, 325),
          [Fw, Dw, uw] = this.origin,
          jw = this.hits;
        jw.length = 0;
        for (let pw = this.scanRow; pw < Uw; pw++) {
          const Pw = Fw + pw % 25,
            Uw = Dw + Math.floor(pw / 25);
          ww.scanBlocks(Pw, Uw, uw, Pw + 1, Uw + 1, uw + 25, this.pufferIndexById, jw)
        }
        for (let pw = 0; pw < jw.length; pw += 4) {
          const ww = jw[pw + 3];
          this.found.push({
            pos: [jw[pw], jw[pw + 1], jw[pw + 2]],
            Kj: ww,
            puffer: this.pufferList[this.pufferIndexById[ww] - 1]
          })
        }
        this.scanRow = Uw, 325 === Uw && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(ww, Pw) {
        const Uw = this.sources.length;
        if (0 !== Uw) {
          this.budget = Math.min(this.budget + Math.min(Uw / 1.2, 12) * Pw, 2);
          for (let Pw = 0; Pw < Uw && this.budget >= 1; Pw++) {
            const Pw = this.sources[this.cursor % Uw];
            this.cursor = (this.cursor + 1) % Uw, ww.getBlockId(Pw.pos[0], Pw.pos[1], Pw.pos[2]) === Pw.Kj && (Pw.puffer.puff(ww, Pw.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const eE = {
        ...UE([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      QE = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function hE(ww) {
      return 0 === ww.spots.length ? 0 : Math.min(1 * ww.level, 4)
    }

    function EE(ww) {
      return 0 === ww.glass.length ? 0 : Math.min(.75 * ww.level, 3)
    }

    function ZE(ww) {
      return `${ww.ctrl.join(",")}:${ww.rot}:${ww.cu},${ww.cv}:${ww.w},${ww.h},${ww.d}`
    }

    function gE(ww, Pw) {
      const Uw = Pw.w - 2,
        Fw = Pw.h - 2,
        Dw = Pw.d - 2,
        uw = [];
      for (let jw = 0; jw < Uw * Fw * Dw; jw++) {
        const pw = jw % Uw,
          ow = Math.floor(jw / Uw) % Dw,
          Lw = Math.floor(jw / (Uw * Dw));
        if (pw > 0 && pw < Uw - 1 && ow > 0 && ow < Dw - 1 && Lw > 0 && Lw < Fw - 1) continue;
        const Kw = RU(Pw, JU(Pw, jw)),
          tw = Qh(ww, Kw);
        if (null !== tw && "Fuel Rod" === aU(tw))
          for (const Pw of QE) {
            const Uw = [Kw[0] + Pw[0], Kw[1] + Pw[1], Kw[2] + Pw[2]];
            nE(ww, Uw) && uw.push(sE(Uw, Pw))
          }
      }
      return uw
    }

    function WE(ww, Pw) {
      const {
        lo: Uw,
        hi: Fw
      } = to(Pw), Dw = [];
      for (let uw = Uw[0]; uw < Fw[0]; uw++)
        for (let Pw = Uw[1]; Pw < Fw[1]; Pw++) {
          const jw = uw === Uw[0] || uw === Fw[0] - 1 || Pw === Uw[1] || Pw === Fw[1] - 1 ? 1 : Math.max(1, Fw[2] - 1 - Uw[2]);
          for (let pw = Uw[2]; pw < Fw[2]; pw += jw) {
            const jw = [uw, Pw, pw];
            if (!nE(ww, jw)) continue;
            const ow = uw === Uw[0] ? QE[1] : uw === Fw[0] - 1 ? QE[0] : pw === Uw[2] ? QE[5] : pw === Fw[2] - 1 ? QE[4] : Pw === Uw[1] ? QE[3] : QE[2];
            Dw.push(sE(jw, ow))
          }
        }
      return Dw
    }

    function nE(ww, Pw) {
      const Uw = Qh(ww, Pw);
      return null !== Uw && "Reactor Glass" === aU(Uw)
    }

    function sE(ww, Pw) {
      return [
        [ww[0] + .5 + .55 * Pw[0], ww[1] + .5 + .55 * Pw[1], ww[2] + .5 + .55 * Pw[2]],
        [0 === Pw[0] ? .4 : .02, 0 === Pw[1] ? .4 : .02, 0 === Pw[2] ? .4 : .02]
      ]
    }
    class aE {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(ww, Pw, Uw, Fw) {
        const Dw = [],
          uw = new Set;
        for (const Lw of Pw) {
          var jw, pw, ow;
          const {
            box: Pw
          } = Lw;
          if ("reactor" !== Lw.kind || Lw.level <= 0 || (Pw.ctrl[0] - Uw[0]) ** 2 + (Pw.ctrl[1] - Uw[1]) ** 2 + (Pw.ctrl[2] - Uw[2]) ** 2 > 576) continue;
          const Kw = ZE(Pw);
          uw.add(Kw);
          let tw = this.spots.get(Kw);
          if ((!tw || Fw - tw.at > 3e3) && (tw = {
              at: Fw,
              spots: gE(ww, Pw),
              glass: WE(ww, Pw)
            }, this.spots.set(Kw, tw)), 0 === tw.spots.length && 0 === tw.glass.length) continue;
          const ew = this.sparking.find((ww => ww.key === Kw));
          Dw.push({
            key: Kw,
            level: Lw.level,
            spots: tw.spots,
            glass: tw.glass,
            budget: null !== (jw = null === ew || void 0 === ew ? void 0 : ew.budget) && void 0 !== jw ? jw : 0,
            cursor: null !== (pw = null === ew || void 0 === ew ? void 0 : ew.cursor) && void 0 !== pw ? pw : 0,
            glassBudget: null !== (ow = null === ew || void 0 === ew ? void 0 : ew.glassBudget) && void 0 !== ow ? ow : 0
          })
        }
        for (const Lw of this.spots.keys()) uw.has(Lw) || this.spots.delete(Lw);
        this.sparking = Dw
      }
      emit(ww, Pw, Uw) {
        var Fw;
        if (0 === this.sparking.length || !ww.particlesEnabled() || Uw === this.lastFrame) return;
        this.lastFrame = Uw;
        let Dw = 0,
          uw = 0;
        for (const hw of this.sparking) Dw += hE(hw), uw += EE(hw);
        const jw = Dw > 8 ? 8 / Dw : 1,
          pw = uw > 6 ? 6 / uw : 1;
        let ow, Lw = null,
          Kw = null;
        for (const hw of this.sparking) hw.budget = Math.min(hw.budget + hE(hw) * jw * Pw, 2), hw.budget >= 1 && (!Lw || hw.budget > Lw.budget) && (Lw = hw), hw.glassBudget = Math.min(hw.glassBudget + EE(hw) * pw * Pw, 2), hw.glassBudget >= 1 && (!Kw || hw.glassBudget > Kw.glassBudget) && (Kw = hw);
        if (Lw) Lw.budget--, ow = Lw.spots[Lw.cursor++ % Lw.spots.length];
        else {
          if (!Kw) return;
          Kw.glassBudget--, ow = Kw.glass[Math.floor(Math.random() * Kw.glass.length)]
        }
        const [tw, ew] = ow, Qw = null !== (Fw = this.emitter) && void 0 !== Fw ? Fw : this.create(ww, tw, ew);
        Qw.moveTo(tw, ew), Qw.emit(eE.count)
      }
      dispose() {
        var ww;
        null === (ww = this.emitter) || void 0 === ww || ww.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(ww, Pw, Uw) {
        const Fw = Math.ceil(14 * eE.count * eE.life[1]) + eE.count;
        return this.emitter = ww.createParticles(LE(eE, Fw), {
          pos: Pw,
          half: Uw
        }), this.emitter
      }
    }
    const AE = [2, 3.2],
      lE = 1 / 3,
      dE = 1 / .6,
      HE = {
        texture: pE,
        capacity: Math.ceil(18 * AE[1]) + 4,
        minLifeTime: AE[0] / dE,
        maxLifeTime: AE[1] / dE,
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
        blendMode: hp.g.Standard
      };
    class qE {
      constructor(ww) {
        this.plans = ww, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new aE, this.frame = 0, this.outline = new Nh(ww)
      }
      onAfterRender(ww, Pw, Uw) {
        const Fw = performance.now(),
          Dw = 0 === this.lastMs ? 0 : Math.min(Fw - this.lastMs, 250) / 1e3;
        if (this.lastMs = Fw, this.outline.fade(ww, Fw), this.puff(ww, Dw, Uw), this.sparks.emit(ww, Dw, this.frame++), Fw - this.lastCheckMs < 150) return;
        this.lastCheckMs = Fw;
        const uw = this.plans.all().filter((ww => ww.formed && ME(ww.box.ctrl, Uw) <= 4096));
        this.plumes = uw.filter((ww => "reactor" === ww.kind && ww.level > 0)).map((ww => ({
          box: ww.box,
          level: ww.level
        }))), this.updateHums(ww, Pw, uw, Uw), this.sparks.update(ww, uw, Uw, Fw), this.chimeFormed(ww, Pw, uw, Fw)
      }
      dispose(ww) {
        var Pw;
        this.outline.dispose(ww), null === (Pw = this.steam) || void 0 === Pw || Pw.dispose(), this.steam = null, this.sparks.dispose();
        for (const Uw of this.hums.values()) Uw.stop();
        this.hums.clear()
      }
      chimeFormed(ww, Pw, Uw, Fw) {
        const Dw = this.outline.check(ww, Uw, Fw);
        Dw && ww.playSound(Pw, "exp_levelup", .6, 1, {
          TF: [Dw.box.ctrl[0] + .5, Dw.box.ctrl[1], Dw.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(ww, Pw, Uw) {
        const Fw = this.plumes;
        if (0 === Fw.length || !ww.particlesEnabled()) return void(this.plumeBudget = 0);
        const Dw = Fw.reduce(((ww, Pw) => ww + 3 * Pw.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + Dw * Pw, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let uw = this.plumeCursor % (Dw / 3);
        this.plumeCursor++;
        let jw = Fw[0];
        for (const tw of Fw) {
          if (uw < tw.level) {
            jw = tw;
            break
          }
          uw -= tw.level
        }
        const {
          lo: pw,
          hi: ow
        } = to(jw.box);
        if (function(ww, Pw, Uw) {
            const Fw = Math.max(ww[0] - Uw[0], 0, Uw[0] - Pw[0]),
              Dw = Math.max(ww[2] - Uw[2], 0, Uw[2] - Pw[2]);
            return Math.hypot(Fw, Uw[1] - Pw[1], Dw)
          }(pw, ow, Uw) < 6 && Math.random() > lE) return;
        const Lw = [(pw[0] + ow[0]) / 2, ow[1] + .05, (pw[2] + ow[2]) / 2],
          Kw = [(ow[0] - pw[0]) / 2 - .5, .05, (ow[2] - pw[2]) / 2 - .5];
        this.steam ??= ww.createParticles(HE, {
          pos: Lw,
          half: Kw
        }), this.steam.moveTo(Lw, Kw), this.steam.emit(1)
      }
      updateHums(ww, Pw, Uw, Fw) {
        const Dw = new Map;
        for (const jw of Uw) "reactor" === jw.kind && jw.level > 0 && ME(jw.box.ctrl, Fw) <= 576 && Dw.set(`${uw=jw.box.ctrl,`${uw[0]},${uw[1]},${uw[2]}`}:${jw.level}`, jw);
        var uw;
        for (const [jw, pw] of this.hums) Dw.has(jw) || (pw.stop(), this.hums.delete(jw));
        for (const [jw, pw] of Dw) {
          if (this.hums.has(jw)) continue;
          const {
            lo: Uw,
            hi: Fw
          } = to(pw.box), Dw = [(Uw[0] + Fw[0]) / 2, Uw[1], (Uw[2] + Fw[2]) / 2], uw = ww.playSound(Pw, "rocketEngineLoop", .08 + .06 * pw.level, .55, {
            TF: Dw,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          uw && this.hums.set(jw, uw)
        }
      }
    }

    function ME(ww, Pw) {
      return (ww[0] - Pw[0]) ** 2 + (ww[1] - Pw[1]) ** 2 + (ww[2] - Pw[2]) ** 2
    }
    class mE {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      oe(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const Fw = [ww.baf2BombAt[0], ww.baf2BombAt[1], ww.baf2BombAt[2]],
          Dw = ww.baf2BombR;
        if (ww.baf2BombBoom) {
          const ww = Math.hypot(Pw[0] - Fw[0], Pw[1] - Fw[1], Pw[2] - Fw[2]);
          this.Kt({
            fuse: null,
            blast: {
              at: Fw,
              r: Dw,
              receivedAt: Uw,
              distance: ww,
              flash: ww <= 3 * Dw
            }
          })
        } else this.Kt({
          ...this.snapshot,
          fuse: ww.baf2BombMs > 0 ? {
            at: Fw,
            r: Dw,
            endsAt: Uw + ww.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Kt(ww) {
        this.snapshot = ww;
        for (const Pw of this.listeners) Pw()
      }
    }
    const fE = (0, Fw.memo)((function(ww) {
      var Pw;
      let {
        store: Uw
      } = ww;
      const {
        t: Dw
      } = (0, hD.F)(), [uw, jw] = (0, Fw.useState)((() => Uw.get())), [pw, ow] = (0, Fw.useState)((() => performance.now()));
      (0, Fw.useEffect)((() => (jw(Uw.get()), Uw.subscribe((() => {
        jw(Uw.get()), ow(performance.now())
      })))), [Uw]);
      const {
        fuse: Lw,
        blast: Kw
      } = uw;
      (0, Fw.useEffect)((() => {
        if (!Lw) return;
        const ww = setInterval((() => {
          ow(performance.now())
        }), 250);
        return () => {
          clearInterval(ww)
        }
      }), [Lw]);
      const [tw, ew] = (0, Fw.useState)(!1);
      (0, Fw.useEffect)((() => {
        if (null === Kw || void 0 === Kw || !Kw.flash) return;
        ew(!0);
        const ww = setTimeout((() => {
          ew(!1)
        }), 2500);
        return () => {
          clearTimeout(ww)
        }
      }), [Kw]);
      const Qw = Lw ? function(ww, Pw) {
        return ww.endsAt <= Pw ? 0 : Math.ceil((ww.endsAt - Pw) / 1e3)
      }(Lw, pw) : 0;
      return (0, Lu.jsxs)(Lu.Fragment, {
        children: [Qw > 0 && (0, Lu.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: Dw("buildAFactory2Game:bombCountdown", {
            amount: String(Qw),
            radius: String(null !== (Pw = null === Lw || void 0 === Lw ? void 0 : Lw.r) && void 0 !== Pw ? Pw : 0)
          })
        }), tw && (0, Lu.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function BE(ww) {
      const Pw = Math.min(4, Math.max(1, ww / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * ww / 4)),
        capSpread: Math.min(5 * ww / 8, 24 * Pw),
        capThick: 6 * Pw,
        stemHalfWidth: 3 * Pw,
        puffScale: Pw
      }
    }
    class zE {
      constructor() {
        this.held = !1
      }
      hold(ww) {
        ww.getCameraFar() < 1e3 && (ww.setCameraFar(1e3), this.held = !0)
      }
      release(ww) {
        this.held && (this.held = !1, ww.setCameraFar(null))
      }
    }
    const YE = 1 / .6,
      SE = [.2, .1, .2],
      iE = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      kE = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: hp.g.Standard,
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
      xE = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: hp.g.Standard,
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
      GE = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: hp.g.Standard,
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
      vE = {
        texture: pE,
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
        blendMode: hp.g.Add
      };
    class CE {
      constructor(ww) {
        this.store = ww, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new zE, this.timers = []
      }
      onAfterRender(ww, Pw) {
        const Uw = performance.now(),
          Fw = 0 === this.lastMs ? 0 : Math.min(Uw - this.lastMs, 250) / 1e3;
        this.lastMs = Uw;
        const {
          fuse: Dw,
          blast: uw
        } = this.store.get();
        null !== uw && uw !== this.shownBlast && (this.shownBlast = uw, this.startBlast(ww, Pw, uw, Uw));
        const jw = ww.particlesEnabled();
        null !== Dw && Dw.endsAt > Uw && jw ? this.emitBeacon(ww, Dw, Fw, Uw) : this.beaconBudget = 0, null !== this.cloud && (Uw - this.cloud.startMs > 33e3 ? this.disposeCloud(ww) : (this.far.hold(ww), jw && this.emitCloud(ww, Fw, Uw)))
      }
      dispose(ww) {
        var Pw;
        null === (Pw = this.beacon) || void 0 === Pw || Pw.dispose(), this.beacon = null, this.disposeCloud(ww);
        for (const Uw of this.timers) clearTimeout(Uw);
        this.timers.length = 0
      }
      emitBeacon(ww, Pw, Uw, Fw) {
        const Dw = Pw.endsAt - Fw < 5e3 ? 350 : 1e3,
          uw = .5 + .5 * Math.sin(2 * Math.PI * Fw / Dw);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * uw * Uw, 4), this.beaconBudget < 1) return;
        const jw = Math.floor(this.beaconBudget);
        this.beaconBudget -= jw;
        const [pw, ow, Lw] = Pw.at, Kw = [pw + .5, ow + 1.1, Lw + .5];
        this.beacon ??= ww.createParticles(vE, {
          pos: Kw,
          half: SE
        }), this.beacon.moveTo(Kw), this.beacon.emit(jw)
      }
      startBlast(ww, Pw, Uw, Fw) {
        var Dw;
        null === (Dw = this.beacon) || void 0 === Dw || Dw.dispose(), this.beacon = null, this.disposeCloud(ww);
        const uw = (0, ep.isMobile)() ? .5 : 1;
        this.streams = [kE, xE, GE].map((ww => {
          const Pw = Math.round(ww.count * uw);
          return {
            spec: ww,
            particles: null,
            rate: Pw / ((ww.toMs - ww.fromMs) / 1e3),
            budget: 0,
            left: Pw
          }
        })), this.cloud = {
          blast: Uw,
          startMs: Fw
        };
        const jw = Math.max(.25, 1 - Uw.distance / (6 * Uw.r)),
          pw = Uw.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [Uw, Fw, Dw] of iE) RE(ww, Pw, Uw, jw * Fw, Dw)
        }), pw))
      }
      emitCloud(ww, Pw, Uw) {
        const {
          blast: Fw,
          startMs: Dw
        } = this.cloud, uw = Uw - Dw, [jw, pw, ow] = Fw.at, Lw = BE(Fw.r);
        for (const Kw of this.streams) {
          const {
            spec: Uw
          } = Kw;
          if (Kw.left <= 0 || uw < Uw.fromMs) continue;
          Kw.budget += Kw.rate * Pw;
          const Dw = Math.min(Math.floor(Kw.budget), Kw.left);
          if (Dw < 1) continue;
          Kw.budget -= Dw, Kw.left -= Dw;
          const tw = Kw.particles ??= this.createStream(ww, Uw, Fw);
          if (Uw === kE) {
            const ww = Lw.stemHalfWidth;
            tw.moveTo([jw, pw + 1, ow], [ww, 1, ww])
          } else if (Uw === xE) {
            const ww = Lw.capSpread * Math.min(1, (uw - Uw.fromMs) / 3e3),
              Pw = Math.sqrt(Math.random()),
              Fw = 2 * Math.random() * Math.PI,
              Dw = Math.cos(Fw) * Pw,
              Kw = Math.sin(Fw) * Pw,
              ew = jw + Dw * ww,
              Qw = ow + Kw * ww,
              hw = Lw.capThick,
              Ew = pw + Lw.capHeight + hw * (1 - Pw * Pw) * 2;
            tw.setDirections([.7 * Dw, .05, .7 * Kw], [Dw, .2, Kw]), tw.moveTo([ew, Ew, Qw], [hw, hw, hw])
          } else {
            this.ringAngle += 2.39996;
            const ww = Math.cos(this.ringAngle),
              Pw = Math.sin(this.ringAngle);
            tw.setDirections([ww, .05, Pw], [ww, .1, Pw]), tw.moveTo([jw + 2 * ww, pw + .5, ow + 2 * Pw], [0, .5, 0])
          }
          tw.emit(Dw)
        }
      }
      createStream(ww, Pw, Uw) {
        const {
          r: Fw
        } = Uw, Dw = Math.max(Pw.life[0], Fw / 25), uw = Pw === GE ? [.9 * Dw, Dw] : Pw.life, jw = BE(Fw), pw = Pw === GE ? 1 : jw.puffScale, ow = {
          texture: pE,
          capacity: Pw.count + 4,
          minLifeTime: uw[0] / YE,
          maxLifeTime: uw[1] / YE,
          minSize: Pw.size[0] * pw,
          maxSize: Pw.size[1] * pw,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, Pw.gravity * YE * YE, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: Pw.from[0],
            maxColor: Pw.from[1]
          }, {
            timeFraction: .6,
            minColor: yE(Pw.from[0], Pw.to[0]),
            maxColor: yE(Pw.from[1], Pw.to[1])
          }, {
            timeFraction: 1,
            minColor: Pw.to[0],
            maxColor: Pw.to[1]
          }],
          blendMode: Pw.blend
        };
        if (Pw === kE) {
          const ww = jw.capHeight / ((uw[0] + uw[1]) / 2);
          ow.minEmitPower = .9 * ww * YE, ow.maxEmitPower = 1.05 * ww * YE, ow.dir1 = [-.1, 1, -.1], ow.dir2 = [.1, 1, .1]
        } else Pw === xE ? (ow.minEmitPower = 1.2, ow.maxEmitPower = 2, ow.dir1 = [-1, .05, -1], ow.dir2 = [1, .2, 1]) : (ow.minEmitPower = 39.583333333333336, ow.maxEmitPower = 41.66666666666667, ow.dir1 = [1, 0, 0], ow.dir2 = [1, 0, 0]);
        return ww.createParticles(ow, {
          pos: Uw.at
        })
      }
      disposeCloud(ww) {
        for (const Uw of this.streams) {
          var Pw;
          null === (Pw = Uw.particles) || void 0 === Pw || Pw.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(ww)
      }
    }

    function yE(ww, Pw) {
      return [(ww[0] + Pw[0]) / 2, (ww[1] + Pw[1]) / 2, (ww[2] + Pw[2]) / 2, .75 * ww[3]]
    }

    function RE(ww, Pw, Uw, Fw, Dw) {
      try {
        ww.playSound(Pw, Uw, Fw, Dw)
      } catch (uw) {
        console.error(uw)
      }
    }
    const OE = {
        capacity: 720,
        perS: 100
      },
      cE = {
        capacity: 320,
        perS: 44
      };
    class TE {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(ww, Pw) {
        this.zone = {
          centre: [...ww.centre],
          r: ww.r,
          band: ww.band ? [ww.band[0], ww.band[1]] : void 0
        }, this.endsAt = Pw
      }
      stop() {
        this.zone = null
      }
      oe(ww, Pw) {
        const {
          baf2FalloutMs: Uw,
          baf2FalloutAt: Fw,
          baf2FalloutR: Dw,
          baf2FalloutY: uw
        } = ww;
        Uw > 0 && Fw && void 0 !== Dw ? this.start({
          centre: Fw,
          r: Dw,
          band: uw
        }, Pw + Uw) : this.stop()
      }
      perS(ww, Pw, Uw) {
        const Fw = this.zone;
        if (!Fw) return 0;
        const Dw = this.endsAt - ww;
        return Dw <= 0 ? (this.zone = null, 0) : Fw.band && (Pw[1] < Fw.band[0] || Pw[1] > Fw.band[1]) || Math.hypot(Pw[0] - Fw.centre[0], Pw[2] - Fw.centre[2]) > Fw.r ? 0 : Uw.perS * Math.min(1, Dw / 5e3)
      }
    }
    const JE = [5, 7],
      VE = [24, 8, 24],
      rE = .5,
      IE = 1 / .6,
      XE = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class NE {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ep.isMobile)();
        this.state = new TE, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(ww) {
          return ww ? cE : OE
        }(ww)
      }
      startFallout(ww, Pw) {
        this.state.start(ww, Pw)
      }
      stopFallout() {
        this.state.stop()
      }
      oe(ww) {
        this.state.oe(ww, performance.now())
      }
      onAfterRender(ww, Pw) {
        var Uw;
        const Fw = performance.now(),
          Dw = 0 === this.lastMs ? 0 : Math.min(Fw - this.lastMs, 250) / 1e3;
        this.lastMs = Fw;
        const uw = this.state.perS(Fw, Pw, this.tier);
        if (uw <= 0 || !ww.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + uw * Dw, uw / 4);
        const jw = Math.floor(this.budget);
        if (jw < 1) return;
        this.budget -= jw;
        const pw = this.at;
        pw[0] = Pw[0], pw[1] = Pw[1] + 12, pw[2] = Pw[2];
        const ow = null !== (Uw = this.systems) && void 0 !== Uw ? Uw : this.create(ww, pw),
          Lw = this.amounts;
        Lw[0] = 0, Lw[1] = 0;
        for (let Kw = 0; Kw < jw; Kw++) Lw[Math.random() < .3 ? 1 : 0]++;
        for (let Kw = 0; Kw < ow.length; Kw++) Lw[Kw] > 0 && (ow[Kw].moveTo(pw, VE), ow[Kw].emit(Lw[Kw]))
      }
      dispose() {
        for (const Pw of null !== (ww = this.systems) && void 0 !== ww ? ww : []) {
          var ww;
          Pw.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(ww, Pw) {
        return this.systems = XE.map((Uw => {
          let {
            rgba: [Fw, Dw, uw, jw],
            share: pw
          } = Uw;
          const ow = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * pw),
            minLifeTime: JE[0] / IE,
            maxLifeTime: JE[1] / IE,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [rE, -1, rE],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Fw, Dw, uw, 0]
            }, {
              timeFraction: .15,
              minColor: [Fw, Dw, uw, jw]
            }, {
              timeFraction: .8,
              minColor: [Fw, Dw, uw, jw]
            }, {
              timeFraction: 1,
              minColor: [Fw, Dw, uw, 0]
            }],
            blendMode: hp.g.Standard
          };
          return ww.createParticles(ow, {
            pos: Pw,
            half: VE
          })
        })), this.systems
      }
    }
    const bE = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function wZ(ww) {
      const Pw = /\|rot(\d)/.exec(ww);
      return bE[Pw ? Number(Pw[1]) : 1]
    }
    var PZ = Uw(789),
      UZ = Uw(45566);
    const FZ = new Set(PZ.p);

    function DZ(ww) {
      if (-2 !== ww.count) return null;
      const Pw = Nw(ww.item);
      return null !== Pw && FZ.has(Pw) ? Pw : null
    }

    function uZ(ww) {
      const {
        width: Pw,
        height: Uw
      } = (0, UZ.d)(ww).hitBoxDimensions;
      return .55 / Math.max(Pw, Uw)
    }

    function jZ(ww, Pw, Uw) {
      if (!Uw) return !1;
      const Fw = ww[0] + .5 - Pw[0],
        Dw = ww[1] + .5 - Pw[1],
        uw = ww[2] + .5 - Pw[2];
      return Fw * Fw + Dw * Dw + uw * uw <= 576
    }

    function pZ(ww, Pw) {
      return Math.atan2(ww[0], ww[2]) + Math.PI + Pw
    }

    function oZ(ww, Pw) {
      const Uw = 2 * Math.PI;
      return (ww + Uw * Pw / 1e4) % Uw
    }
    class LZ {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = ww, this.now = Pw, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = ww.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(ww, Pw) {
        if (0 === this.farms.size) return;
        const Uw = this.now(),
          Fw = Number.isNaN(this.frameMs) ? 0 : Math.min(Uw - this.frameMs, 100);
        this.frameMs = Uw, Uw - this.checkedMs >= 1e3 && (this.checkedMs = Uw, this.check(ww, Pw));
        for (const Dw of this.farms.values()) Dw.shown && Dw.running && null !== Dw.model && Fw > 0 && (Dw.spin = oZ(Dw.spin, Fw), Dw.model.setPose(Dw.feet, pZ(Dw.front, Dw.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const ww of this.farms.values()) this.drop(ww);
        this.farms.clear()
      }
      sync() {
        const ww = new Set;
        for (const Pw of this.labels.list()) {
          const Uw = DZ(Pw);
          if (null === Uw) continue;
          ww.add(Pw.key);
          const Fw = this.farms.get(Pw.key);
          if ((null === Fw || void 0 === Fw ? void 0 : Fw.mob) === Uw) continue;
          Fw && this.drop(Fw);
          const [Dw, uw, jw] = Pw.pos;
          this.farms.set(Pw.key, {
            pos: Pw.pos,
            feet: [Dw + .5, uw + 1, jw + .5],
            mob: Uw,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [Pw, Uw] of this.farms) ww.has(Pw) || (this.drop(Uw), this.farms.delete(Pw));
        this.checkedMs = -1 / 0
      }
      check(ww, Pw) {
        for (const Uw of this.farms.values()) {
          const [Fw, Dw, uw] = Uw.pos, jw = Qh(ww, Uw.pos);
          null !== jw && aU(jw) === Ow && jZ(Uw.pos, Pw, "Air" === Qh(ww, [Fw, Dw + 1, uw])) ? (Uw.running = jw.endsWith("|Running"), Uw.front = wZ(jw), null === Uw.model && (Uw.model = ww.createMobModel(Uw.mob, uZ(Uw.mob)), null === Uw.model) || (Uw.model.setPose(Uw.feet, pZ(Uw.front, Uw.spin)), Uw.shown || (Uw.model.setVisible(!0), Uw.shown = !0))) : (Uw.shown && null !== Uw.model && Uw.model.setVisible(!1), Uw.shown = !1)
        }
      }
      drop(ww) {
        var Pw;
        null === (Pw = ww.model) || void 0 === Pw || Pw.dispose(), ww.model = null, ww.shown = !1
      }
    }
    class KZ {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(ww) {
        var Pw;
        this.island = ww.baf2ColIsland, this.islandSite = (Pw = ww.baf2ColSite) && 8 === Pw.length ? {
          spawnXZ: [Pw[0], Pw[1]],
          coreXZ: [Pw[2], Pw[3]],
          minXZ: [Pw[4], Pw[5]],
          maxXZ: [Pw[6], Pw[7]]
        } : null, this.views = ww.baf2ColList.map((ww => ({
          entry: tP(ww)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(ww) {
        this.status = ww, this.emit()
      }
      onOpen(ww) {
        this.openHeld = ww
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
        return this.views.map((ww => ww.entry))
      }
      entryAtRoot(ww) {
        var Pw;
        return null === (Pw = this.views.find((Pw => {
          let {
            entry: Uw
          } = Pw;
          return Uw.focus[0] === ww[0] && Uw.focus[1] === ww[1] + 1 && Uw.focus[2] === ww[2]
        }))) || void 0 === Pw ? void 0 : Pw.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(ww, Pw) {
        return Zo(this.entries(), ww, Pw)
      }
      lookSource() {
        return {
          handles: ww => FF(ww) >= 0 || DF(ww),
          line: (ww, Pw) => this.lookLine(ww, Pw),
          version: () => this.beamsVersion
        }
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const ww of this.listeners) ww()
      }
    }
    const tZ = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((ww => ww / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((ww => [ww, ww + 1, ww + 2, ww, ww + 2, ww + 3]))
    };

    function eZ(ww, Pw, Uw, Fw, Dw, uw, jw) {
      let pw = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const ow = Math.cos(pw),
        Lw = Math.sin(pw),
        Kw = ww.positions.length / 3,
        {
          positions: tw,
          indices: ew
        } = tZ;
      for (let Qw = 0; Qw < tw.length; Qw += 3) {
        const pw = tw[Qw] * Dw,
          Kw = tw[Qw + 2] * jw;
        ww.positions.push(Pw + pw * ow + Kw * Lw, Uw + tw[Qw + 1] * uw, Fw - pw * Lw + Kw * ow)
      }
      for (const Qw of ew) ww.indices.push(Kw + Qw)
    }

    function QZ(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return Pw < 1 ? {
        rgb: ww,
        alpha: Pw
      } : {
        rgb: ww,
        alpha: 1,
        opaque: !0
      }
    }
    class hZ {
      constructor(ww, Pw) {
        this.style = ww, this.perSource = Pw, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(ww) {
        this.sources = ww, 0 === ww.length && (this.budget = 0)
      }
      yt(ww, Pw, Uw) {
        const Fw = this.sources.length;
        if (0 !== Fw) {
          var Dw, uw;
          this.budget = Math.min(this.budget + (Dw = Fw, uw = this.perSource, Math.min(Dw * uw, Yo) * Pw), 2);
          for (let Pw = 0; Pw < Fw && this.budget >= 1; Pw++) {
            const Pw = this.sources[this.cursor % Fw];
            this.cursor = (this.cursor + 1) % Fw;
            if (!(Math.max(Math.abs(Pw.x - Uw[0]), Math.abs(Pw.y - Uw[1]), Math.abs(Pw.z - Uw[2])) > 32)) return this.puff(ww, Pw), void this.budget--
          }
        }
      }
      dispose() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.dispose(), this.particles = null, this.sources = []
      }
      puff(ww, Pw) {
        let {
          x: Uw,
          y: Fw,
          z: Dw,
          h: uw,
          faces: jw
        } = Pw;
        const pw = function(ww, Pw, Uw, Fw, Dw) {
            const [uw, jw, pw] = Dw[Math.floor(Math.random() * Dw.length)], ow = .04, Lw = (ww, Pw, Uw) => ww > 0 ? Pw + Uw + ow : ww < 0 ? Pw - ow : Pw + .1, Kw = (ww, Pw, Uw) => ww > 0 ? Pw + Uw + ow : ww < 0 ? Pw - ow : Pw + Uw - .1, tw = [Lw(uw, ww, 1), Lw(jw, Pw, Fw), Lw(pw, Uw, 1)], ew = [Kw(uw, ww, 1), Kw(jw, Pw, Fw), Kw(pw, Uw, 1)];
            return {
              pos: [(tw[0] + ew[0]) / 2, (tw[1] + ew[1]) / 2, (tw[2] + ew[2]) / 2],
              half: [(ew[0] - tw[0]) / 2, (ew[1] - tw[1]) / 2, (ew[2] - tw[2]) / 2],
              out: [uw, jw, pw]
            }
          }(Uw, Fw, Dw, uw, jw),
          {
            style: ow
          } = this,
          Lw = this.particles ??= ww.createParticles(LE(ow, Math.ceil(ow.count * Yo * ow.life[1]) + 4), pw);
        Lw.moveTo(pw.pos, pw.half);
        const [Kw, tw, ew] = pw.out, Qw = ow.spread;
        Lw.setDirections([Kw - Qw, .6 + tw, ew - Qw], [Kw + Qw, 1 + tw, ew + Qw]), Lw.emit(ow.count)
      }
    }
    const EZ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class ZZ {
      constructor() {
        this.green = new hZ(io.green, Bo), this.pink = new hZ(io.pink, zo), this.colliders = [], this.lastMs = 0
      }
      setSources(ww) {
        this.colliders = ww;
        const Pw = [],
          Uw = [];
        for (const Fw of ww) {
          const [ww, Dw, uw] = Fw.focus;
          Pw.push({
            x: ww,
            y: Dw - 1,
            z: uw,
            h: 2,
            faces: EZ
          });
          for (let Pw = 0; Pw < 4; Pw++) {
            if (!Fw.live[Pw]) continue;
            const [ww, Dw, uw] = pF(Fw.focus, Pw, XU.LASER_D), [jw, , pw] = jF[Pw], ow = EZ.filter((ww => ww[0] !== jw || ww[2] !== pw || 0 !== ww[1]));
            Uw.push({
              x: ww,
              y: Dw,
              z: uw,
              h: 1,
              faces: ow
            })
          }
        }
        this.green.setSources(Pw), this.pink.setSources(Uw)
      }
      onAfterRender(ww) {
        const Pw = performance.now(),
          Uw = 0 === this.lastMs ? 0 : Math.min(Pw - this.lastMs, 250) / 1e3;
        if (this.lastMs = Pw, 0 === this.colliders.length || !ww.particlesEnabled()) return;
        const Fw = ww.getCameraPosition();
        this.green.yt(ww, Uw, Fw), this.pink.yt(ww, Uw, Fw)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const gZ = 1.04,
      WZ = QZ([1, 120 / 255, 220 / 255]),
      nZ = QZ([1, .25, .25], .35);
    class sZ {
      constructor(ww) {
        this.store = ww, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new ZZ
      }
      onAfterRender(ww) {
        this.store.version() !== this.builtVersion && this.rebuild(ww);
        const Pw = performance.now();
        for (const Uw of this.beams) {
          const Fw = 1 + .35 * Math.sin(Pw / 700 * Math.PI * 2 + Uw.phase);
          ww.setGameMesh(Uw.mesh, {
            scale: [Uw.alongX ? 1 : Fw, Fw, Uw.alongX ? Fw : 1]
          })
        }
        this.glow.onAfterRender(ww)
      }
      dispose(ww) {
        this.clear(ww), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(ww) {
        this.clear(ww), this.builtVersion = this.store.version();
        const Pw = [];
        for (const {
            entry: Uw
          }
          of this.store.colliders()) Uw.on && Uw.live.some(Boolean) && (this.addBeams(ww, Uw), Pw.push(Uw)), Uw.blockers.length > 0 && this.addMarkers(ww, Uw);
        this.glow.setSources(Pw)
      }
      addBeams(ww, Pw) {
        const [Uw, Fw, Dw] = Pw.focus, uw = fo - .25, jw = (.25 + fo) / 2;
        for (let pw = 0; pw < 4; pw++) {
          if (!Pw.live[pw]) continue;
          const [ow, , Lw] = jF[pw], Kw = 0 !== ow, tw = {
            positions: [],
            indices: []
          };
          eZ(tw, 0, 0, 0, Kw ? uw : .2, .2, Kw ? .2 : uw);
          const ew = [Uw + .5 + ow * jw, Fw + .5, Dw + .5 + Lw * jw],
            Qw = ww.createGameMesh(tw, WZ, ew);
          this.meshes.push(Qw), this.beams.push({
            mesh: Qw,
            alongX: Kw,
            phase: pw * Math.PI / 2
          })
        }
      }
      addMarkers(ww, Pw) {
        const Uw = Pw.blockers[0],
          Fw = {
            positions: [],
            indices: []
          };
        for (const [Dw, uw, jw] of Pw.blockers) eZ(Fw, Dw - Uw[0] + .5, uw - Uw[1] + .5, jw - Uw[2] + .5, gZ, gZ, gZ);
        this.meshes.push(ww.createGameMesh(Fw, nZ, Uw))
      }
      clear(ww) {
        for (const Pw of this.meshes) ww.disposeGameMesh(Pw);
        this.meshes = [], this.beams = []
      }
    }
    const aZ = [.56, .83, 1],
      AZ = [1, .73, .08],
      lZ = [1, .25, .25],
      dZ = [.85, .85, .85],
      HZ = [.3, .45, .6];

    function qZ(ww, Pw, Uw, Fw) {
      let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const jw = Dw / 2,
        pw = Dw + uw;
      for (const ow of [-jw, jw])
        for (const Dw of [-jw, jw]) eZ(ww, Pw, Uw + ow, Fw + Dw, pw, uw, uw), eZ(ww, Pw + ow, Uw, Fw + Dw, uw, pw, uw), eZ(ww, Pw + ow, Uw + Dw, Fw, uw, uw, pw)
    }

    function MZ(ww) {
      return Pw => ww.isBlockInLoadedChunk(Pw[0], Pw[1], Pw[2]) && 0 === ww.getBlockId(Pw[0], Pw[1], Pw[2])
    }

    function mZ(ww) {
      return ww.map((ww => {
        let {
          free: Pw,
          blocked: Uw,
          gaps: Fw,
          supports: Dw
        } = ww;
        return `${Pw.join(";")}|${Uw.join(";")}|${Fw.join(";")}|${Dw.join(";")}`
      })).join("/")
    }

    function fZ(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const uw = Pw[0],
        jw = {
          positions: [],
          indices: []
        };
      for (const [pw, ow, Lw] of Pw) qZ(jw, pw - uw[0] + .5, ow - uw[1] + .5, Lw - uw[2] + .5, Fw, Dw);
      return ww.createGameMesh(jw, Uw, uw)
    }
    class BZ {
      constructor(ww) {
        this.store = ww, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ww, Pw, Uw) {
        var Fw;
        const Dw = null === (Fw = ww.oR(Pw)) || void 0 === Fw ? void 0 : Fw.name;
        if (Dw !== bU && Dw !== NU) return void("" !== this.shownKey && this.show(ww, "", []));
        const uw = performance.now();
        if (uw - this.lastCheckMs >= 200 && (this.lastCheckMs = uw, Dw === bU ? this.check(ww, Uw) : this.preview(ww, Uw)), this.pulses.length > 0) {
          const Pw = 1 + .12 * Math.sin(uw / 1e3 * 1.25 * Math.PI * 2),
            Uw = [Pw, Pw, Pw];
          for (const Fw of this.pulses) ww.setGameMesh(Fw, {
            scale: Uw
          })
        }
      }
      dispose(ww) {
        this.clear(ww), this.shownKey = ""
      }
      check(ww, Pw) {
        const Uw = MZ(ww),
          Fw = [];
        for (const {
            entry: uw
          }
          of this.store.colliders()) {
          uw.focus.every(((ww, Uw) => Math.abs(ww + .5 - Pw[Uw]) <= XU.GHOST_REACH)) && Fw.push(mo(uw, Uw))
        }
        const Dw = mZ(Fw);
        Dw !== this.shownKey && this.show(ww, Dw, Fw)
      }
      preview(ww, Pw) {
        const Uw = ww.getTargetedBlock(),
          Fw = Uw ? [Uw.lQ[0], Uw.lQ[1], Uw.lQ[2]] : null,
          Dw = null !== Fw && Fw.every(((ww, Uw) => Math.abs(ww + .5 - Pw[Uw]) <= 8)),
          uw = this.store.site(),
          jw = Dw && uw ? function(ww, Pw, Uw) {
            const Fw = uF(ww);
            if (!Fw.every(Pw)) return null;
            const Dw = KF(ww, Uw);
            return {
              column: Fw,
              spots: mo({
                focus: Fw[1],
                lasers: [!1, !1, !1, !1],
                open: Dw,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, Pw),
              fits: Dw.filter(Boolean).length >= XU.MIN_SPOTS
            }
          }(Fw, MZ(ww), uw) : null,
          pw = jw ? [jw.spots] : [],
          ow = jw ? `preview ${Fw.join(",")}|${jw.fits}|${mZ(pw)}` : "";
        var Lw, Kw;
        ow !== this.shownKey && this.show(ww, ow, pw, null !== (Lw = null === jw || void 0 === jw ? void 0 : jw.column) && void 0 !== Lw ? Lw : [], null === (Kw = null === jw || void 0 === jw ? void 0 : jw.fits) || void 0 === Kw || Kw)
      }
      show(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          Dw = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(ww), this.shownKey = Pw, Fw.length > 0 && this.meshes.push(fZ(ww, Fw, QZ(Dw ? dZ : lZ)));
        for (const {
            free: uw,
            blocked: jw,
            gaps: pw,
            supports: ow
          }
          of Uw) {
          for (const [Pw, Uw, Fw] of uw) {
            const Dw = {
              positions: [],
              indices: []
            };
            qZ(Dw, 0, 0, 0);
            const uw = ww.createGameMesh(Dw, QZ(aZ), [Pw + .5, Uw + .5, Fw + .5]);
            this.meshes.push(uw), this.pulses.push(uw)
          }
          jw.length > 0 && this.meshes.push(fZ(ww, jw, QZ(AZ))), pw.length > 0 && this.meshes.push(fZ(ww, pw, QZ(lZ), 1.06, .07)), ow.length > 0 && this.meshes.push(fZ(ww, ow, QZ(HZ)))
        }
      }
      clear(ww) {
        for (const Pw of this.meshes) ww.disposeGameMesh(Pw);
        this.meshes = [], this.pulses = []
      }
    }
    class zZ {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(ww) {
        if (!ww.baf2TermOpen) return !1;
        ww.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [Pw, Uw] of ww.baf2TermItems) Uw > 0 ? this.stored.set(Pw, Uw) : this.stored.delete(Pw);
        if (ww.baf2TermHeld && (this.held = new Map(ww.baf2TermHeld)), this.pending = this.pending.filter((Pw => Pw.seq > ww.baf2TermAcked)), this.silos = ww.baf2TermSilos, this.readOnly = ww.baf2TermReadOnly, this.pocket = !0 === ww.baf2TermPocket, ww.baf2TermReset) this.resort();
        else {
          const ww = new Set(this.order);
          for (const Pw of this.stored.keys()) ww.has(Pw) || this.order.push(Pw)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((ww, Pw) => this.amount(Pw) - this.amount(ww) || ww.localeCompare(Pw))), this.changed()
      }
      take(ww, Pw) {
        const Uw = oP(ww, this.amount(Pw));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Pw,
          amount: Uw,
          put: !1
        }), this.recents = [Pw, ...this.recents.filter((ww => ww !== Pw))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ww,
          baf2TerminalItem: Pw
        }
      }
      put(ww, Pw) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Pw,
          amount: oP(ww, this.heldAmount(Pw)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ww,
          baf2TerminalItem: Pw
        }
      }
      putAll() {
        this.seq++;
        for (const ww of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: ww,
          amount: this.heldAmount(ww),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(ww) {
        var Pw;
        let Uw = null !== (Pw = this.stored.get(ww)) && void 0 !== Pw ? Pw : 0;
        for (const Fw of this.pending) Fw.item === ww && (Uw += Fw.put ? Fw.amount : -Fw.amount);
        return Math.max(0, Uw)
      }
      heldAmount(ww) {
        var Pw;
        let Uw = null !== (Pw = this.held.get(ww)) && void 0 !== Pw ? Pw : 0;
        for (const Fw of this.pending) Fw.put && Fw.item === ww && (Uw -= Fw.amount);
        return Math.max(0, Uw)
      }
      heldItems() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((Pw => Pw === ww || this.heldAmount(Pw) > 0))
      }
      items() {
        return this.order.filter((ww => this.amount(ww) > 0))
      }
      recent() {
        return this.recents.filter((ww => this.amount(ww) > 0))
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
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      changed() {
        this.version++;
        for (const ww of this.listeners) ww()
      }
    }
    var YZ = Uw(45526);
    const SZ = {
      isBlock: ww => void 0 !== Mw.h[ww],
      harvestType: ww => {
        var Pw;
        return null === (Pw = Mw.h[ww]) || void 0 === Pw ? void 0 : Pw.harvestType
      },
      harvestLevel: ww => {
        var Pw;
        return null === (Pw = Mw.h[ww]) || void 0 === Pw ? void 0 : Pw.harvestLevel
      },
      dropsNothing: ww => {
        var Pw;
        return null === (null === (Pw = Mw.h[ww]) || void 0 === Pw ? void 0 : Pw.drops)
      },
      displayName: ww => {
        var Pw;
        return null === (Pw = fj.h[ww]) || void 0 === Pw ? void 0 : Pw.displayName
      },
      description: ww => {
        var Pw;
        return null === (Pw = fj.h[ww]) || void 0 === Pw ? void 0 : Pw.description
      },
      harvests: ww => {
        var Pw;
        return null === (Pw = fj.h[ww]) || void 0 === Pw ? void 0 : Pw.harvests
      },
      level: ww => {
        var Pw;
        return null === (Pw = fj.h[ww]) || void 0 === Pw ? void 0 : Pw.level
      }
    };

    function iZ(ww, Pw, Uw) {
      return function(ww, Pw, Uw, Fw) {
        var Dw, uw;
        const jw = Pw.split("|")[0],
          pw = ww.isBlock(Pw) ? Pw : ww.isBlock(jw) ? jw : null;
        if (null === pw || "rock" !== ww.harvestType(pw) || ww.dropsNothing(pw) && !qF.has(jw)) return null;
        const ow = Uw && "rock" === ww.harvests(Uw) ? null !== (Dw = ww.level(Uw)) && void 0 !== Dw ? Dw : 0 : null,
          Lw = null !== (uw = null !== Fw && void 0 !== Fw ? Fw : ww.harvestLevel(pw)) && void 0 !== uw ? uw : 0;
        return (null !== ow ? Lw <= ow : 0 === ww.harvestLevel(pw)) ? null : gF(ww, Lw)
      }(SZ, ww, Pw, Uw)
    }

    function kZ(ww, Pw) {
      return function(ww, Pw, Uw) {
        if (Pw === ZF[0]) return [(0, Rw.qd)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, Rw.z.whiteUiText)];
        const Fw = Uw.split("|")[0],
          Dw = ww.isBlock(Fw) ? ww.displayName(Fw) : void 0,
          uw = "string" === typeof Dw ? Dw : Dw && "translationKey" in Dw ? `$t(${Dw.translationKey})` : Fw;
        return [(0, Rw.qd)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: uw
          }
        }, Rw.z.whiteUiText), (0, Rw.qd)({
          translationKey: `item:${(0,Rw.Jd)(Pw)}`
        }, Rw.z.yellowUiText)]
      }(SZ, ww, Pw)
    }
    const xZ = "buildAFactory2Game:";
    const GZ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function vZ(ww) {
      return ww.endsWith(" Ore")
    }
    const CZ = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      yZ = [],
      RZ = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: CZ,
        plan: null,
        atomic: yZ
      },
      OZ = "buildAFactory2Game:",
      cZ = new Set(["Splitter", "Sorting Gate"]),
      TZ = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class JZ {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = ww, this.planAt = Pw, this.tierOf = Uw, this.Kj = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = RZ, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(ww, Pw, Uw) {
        var Fw, Dw, uw;
        let jw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const pw = null !== (Fw = null === (Dw = ww.oR(Pw)) || void 0 === Dw ? void 0 : Dw.name) && void 0 !== Fw ? Fw : null,
          ow = ww.isPlayerCrouching(Pw),
          Lw = 0 === Uw ? null : this.resolve(ww, Uw),
          Kw = null !== Lw && null !== jw && cZ.has(Lw.rootName) && function(ww, Pw) {
            return TZ.some((Uw => {
              let [Fw, Dw] = Uw;
              const uw = ww.getBlockId(Pw[0] + Fw, Pw[1], Pw[2] + Dw);
              return 0 !== uw && "Express Belt" === ww.getMetaInfo(uw).rootName
            }))
          }(ww, jw),
          tw = this.updatePlan(0 === Uw ? null : jw),
          ew = this.tierOf(),
          Qw = null === jw ? null : (0, YZ.f)(Uw),
          hw = null !== Qw && null !== jw && (0, YZ.i)(function(ww) {
            return (Pw, Uw, Fw) => ww.getBlockId(Pw, Uw, Fw)
          }(ww), jw[0], jw[1], jw[2], Qw),
          Ew = this.readAfloat(ww, Uw, jw);
        if (Uw === this.Kj && hw === this.missesMaker && Ew === this.afloat && pw === this.held && ow === this.crouching && Kw === this.express && ew === this.tier && !tw && (!this.targetsLive || !this.liveMoved(jw))) return;
        this.Kj = Uw, this.missesMaker = hw, this.afloat = Ew, this.held = pw, this.crouching = ow, this.express = Kw;
        const Zw = Kw && Lw ? function(ww) {
          if (null === ww.info) return null;
          return ww.express ??= {
            ...ww.info,
            detail: `${OZ}lookKeepsUpExpress`,
            detailItem: null
          }, ww.express
        }(Lw) : null !== Lw && hw && null !== Qw ? this.besideMaker(Lw, Uw, Qw) : null !== Lw && Ew ? this.hanging(Lw) : null !== (uw = null === Lw || void 0 === Lw ? void 0 : Lw.info) && void 0 !== uw ? uw : null;
        this.tier = ew;
        const gw = Lw && Zw ? function(ww, Pw) {
          var Uw, Fw;
          const Dw = Mw.h[ww];
          if (!ww.endsWith(" Ore") || "rock" !== (null === Dw || void 0 === Dw ? void 0 : Dw.harvestType) || 0 === Dw.harvestLevel) return null;
          const uw = null !== (Uw = Dw.harvestLevel) && void 0 !== Uw ? Uw : 0,
            jw = Pw ? fj.h[Pw] : void 0;
          if ("rock" === (null === jw || void 0 === jw ? void 0 : jw.harvests) && (null !== (Fw = jw.level) && void 0 !== Fw ? Fw : 0) >= uw) return null;
          const pw = (ow = uw, gF(SZ, ow));
          var ow;
          if (null === pw) return null;
          const Lw = (0, OD.b)(pw),
            Kw = /^[AEIOU]/.test(pw) ? "An" : "";
          if ("rock" === (null === jw || void 0 === jw ? void 0 : jw.harvests) && Pw) return {
            key: `${OZ}lookToolTooWeak${Kw}`,
            held: (0, OD.b)(Pw),
            needed: Lw
          };
          return {
            key: pw === ZF[0] ? `${OZ}lookNeedAnyPickaxe` : `${OZ}lookNeedPickaxe${Kw}`,
            held: null,
            needed: Lw
          }
        }(Lw.rootName, pw) : null;
        this.targetsLive = !0 === (null === Lw || void 0 === Lw ? void 0 : Lw.live) && null !== jw;
        let Ww = null;
        this.targetsLive && Lw && jw && this.live && (this.livePos[0] = jw[0], this.livePos[1] = jw[1], this.livePos[2] = jw[2], this.liveVersion = this.live.version(), Ww = this.live.line(Lw.rootName, jw));
        const nw = null === Zw ? CZ : function(ww, Pw, Uw) {
            const Fw = function(ww, Pw, Uw) {
              const Fw = lU(ww);
              if (null === Fw) return null;
              const Dw = `${xZ}lookPortMode_${Fw}`,
                uw = fF(Pw);
              if (uw && Uw) return {
                mode: null,
                detail: Dw,
                next: `${xZ}lookWrenchPickUp`,
                nextState: null
              };
              const jw = dU(ww),
                pw = null === jw ? null : lU(jw);
              return null === pw ? {
                mode: null,
                detail: Dw,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: Dw,
                next: uw ? `${xZ}lookWrenchNext` : `${xZ}lookPortWrench`,
                nextState: `${xZ}lookPortState_${pw}`
              }
            }(ww, Pw, Uw);
            if (null !== Fw) return Fw;
            const Dw = cF(ww, Pw, Uw);
            return null === Dw.mode && null === Dw.next ? CZ : Dw
          }(ww.blockIdToBlockName(Uw), pw, ow),
          sw = this.plan,
          aw = Lw && Zw ? this.rowsOf(Lw.rootName, ew) : yZ,
          Aw = this.snapshot;
        if (!(null === Zw ? !Aw.visible : Aw.visible && Zw === Aw.info && (lw = gw, dw = Aw.tool, lw === dw || null !== lw && null !== dw && lw.key === dw.key && lw.held === dw.held && lw.needed === dw.needed) && function(ww, Pw) {
            return ww === Pw || null !== ww && null !== Pw && ww.key === Pw.key && JSON.stringify([ww.params, ww.keys]) === JSON.stringify([Pw.params, Pw.keys])
          }(Ww, Aw.live) && function(ww, Pw) {
            return ww.mode === Pw.mode && ww.detail === Pw.detail && ww.next === Pw.next && ww.nextState === Pw.nextState
          }(nw, Aw.wrench) && dh(sw, Aw.plan) && aw === Aw.atomic)) {
          var lw, dw;
          this.snapshot = null === Zw ? {
            ...Aw,
            visible: !1
          } : {
            info: Zw,
            visible: !0,
            tool: gw,
            live: Ww,
            wrench: nw,
            plan: sw,
            atomic: aw
          };
          for (const ww of this.listeners) ww()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = RZ, this.Kj = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(ww, Pw, Uw) {
        if (null === Uw || 0 === Pw || !pw() || !vZ(this.resolve(ww, Pw).rootName)) return !1;
        const Fw = `${Uw[0]},${Uw[1]},${Uw[2]},${Pw}`,
          Dw = performance.now();
        return Fw === this.afloatKey && Dw - this.afloatAt < VZ ? this.afloat : (this.afloatKey = Fw, this.afloatAt = Dw, function(ww, Pw) {
          for (const [Uw, Fw, Dw] of GZ) {
            const uw = Pw(ww[0] + Uw, ww[1] + Fw, ww[2] + Dw);
            if (void 0 === uw || null !== uw && !vZ(uw)) return !1
          }
          return !0
        }(Uw, ((Pw, Uw, Fw) => function(ww, Pw, Uw, Fw) {
          if (!ww.isBlockInLoadedChunk(Pw, Uw, Fw)) return;
          const Dw = ww.getBlockId(Pw, Uw, Fw);
          return 0 === Dw ? null : ww.getMetaInfo(Dw).rootName
        }(ww, Pw, Uw, Fw))))
      }
      liveMoved(ww) {
        var Pw;
        const {
          livePos: Uw
        } = this;
        return null === ww || ww[0] !== Uw[0] || ww[1] !== Uw[1] || ww[2] !== Uw[2] || (null === (Pw = this.live) || void 0 === Pw ? void 0 : Pw.version()) !== this.liveVersion
      }
      updatePlan(ww) {
        const Pw = null === ww ? "" : ww.join(","),
          Uw = performance.now();
        if (Pw === this.planPos && Uw - this.planMs < 250) return !1;
        this.planPos = Pw, this.planMs = Uw;
        const Fw = null === ww ? null : this.planAt([ww[0], ww[1], ww[2]]),
          Dw = !dh(Fw, this.plan);
        return this.plan = Fw, Dw
      }
      besideMaker(ww, Pw, Uw) {
        let {
          info: Fw
        } = ww;
        if (null === Fw) return null;
        let Dw = this.besideMakerById.get(Pw);
        if (void 0 === Dw) {
          const ww = "cryo" === Uw ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          Dw = {
            ...Fw,
            detail: `${OZ}${ww}`,
            detailItem: null
          }, this.besideMakerById.set(Pw, Dw)
        }
        return Dw
      }
      hanging(ww) {
        let {
          info: Pw,
          rootName: Uw
        } = ww;
        if (null === Pw) return null;
        let Fw = this.afloatByRoot.get(Uw);
        return void 0 === Fw && (Fw = {
          ...Pw,
          detail: `${OZ}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(Uw, Fw)), Fw
      }
      rowsOf(ww, Pw) {
        if (null === Pw) return yZ;
        const Uw = `${ww}|${Pw}`;
        let Fw = this.rowsByKey.get(Uw);
        if (void 0 === Fw) {
          const Dw = function(ww, Pw) {
            var Uw;
            if (!(ww in dP)) return [];
            const Fw = null !== (Uw = HP[ww]) && void 0 !== Uw ? Uw : [],
              Dw = new Map;
            for (const jw of Hu(ww, Pw))
              if ((Fw.includes(jw) || du(jw.output) && Au(jw.output) > DP(ww)) && Au(jw.output) <= Pw) {
                var uw;
                const ww = null !== (uw = Dw.get(jw.output)) && void 0 !== uw ? uw : [];
                ww.push(jw.input), Dw.set(jw.output, ww)
              } return Mu([...Dw], (ww => {
              let [Pw] = ww;
              return -Au(Pw)
            })).map((ww => {
              let [Pw, Uw] = ww;
              return {
                output: Pw,
                inputs: Uw
              }
            }))
          }(ww, Pw);
          Fw = Dw.length > 0 ? Dw : yZ, this.rowsByKey.set(Uw, Fw)
        }
        return Fw
      }
      resolve(ww, Pw) {
        const {
          rootId: Uw,
          rootName: Fw
        } = ww.getMetaInfo(Pw), Dw = (0, uU.j)(Fw) ? Pw : Uw;
        let uw = this.byRootId.get(Dw);
        const jw = pw();
        if (void 0 === uw || uw.nuclear !== jw) {
          var ow;
          const Uw = function(ww) {
            return dF(SZ, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww)
          }(Fw, ww.blockIdToBlockName(Pw));
          uw = {
            info: Uw,
            rootName: Fw,
            live: null !== Uw && !0 === (null === (ow = this.live) || void 0 === ow ? void 0 : ow.handles(Fw)),
            nuclear: jw
          }, this.byRootId.set(Dw, uw)
        }
        return uw
      }
    }
    const VZ = 500;
    var rZ = Uw(42038);
    const IZ = (0, Fw.memo)((function(ww) {
        var Pw, Uw;
        let {
          store: Dw
        } = ww;
        const {
          t: uw
        } = (0, hD.F)(), [jw, pw] = (0, Fw.useState)(null), {
          top: ow
        } = (0, rZ.A)(jw), [Lw, Kw] = (0, Fw.useState)((() => Dw.get()));
        (0, Fw.useEffect)((() => (Kw(Dw.get()), Dw.subscribe((() => {
          Kw(Dw.get())
        })))), [Dw]);
        const tw = null !== Lw.info;
        (0, Fw.useEffect)((() => {
          if (null === ow || !tw) return;
          const ww = document.documentElement;
          return ww.style.setProperty("--baf2-look-target-top", `${ow}px`), () => {
            ww.style.removeProperty("--baf2-look-target-top")
          }
        }), [ow, tw]);
        const {
          isTouchScreen: ew
        } = (0, uD.p)(["isTouchScreen"]), Qw = (0, pD.i)().length > 0, {
          info: hw,
          tool: Ew,
          live: Zw,
          wrench: gw,
          atomic: Ww
        } = Lw, nw = Lw.visible && !Qw;
        if (null === hw) return null;
        const sw = null !== gw.detail ? uw(gw.detail) : null !== (Pw = Lw.plan) && void 0 !== Pw && Pw.ctrl ? uw("buildAFactory2Game:lookPlanCtrl") : null !== hw.detail ? uw(hw.detail, null === hw.detailItem ? void 0 : {
          item: uw(hw.detailItem)
        }) : null;
        return (0, Lu.jsxs)("div", {
          ref: pw,
          className: KD()("Baf2LookTarget", {
            Visible: nw
          }),
          style: null === ow ? void 0 : {
            top: ow
          },
          "aria-hidden": !nw,
          children: [(0, Lu.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: uw(hw.name)
          }), null !== Lw.plan && (0, Lu.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: uw(Lw.plan.key, {
              kind: uw(Lw.plan.kindKey),
              w: String(Lw.plan.w),
              h: String(Lw.plan.h),
              d: String(Lw.plan.d),
              count: String(Lw.plan.count)
            })
          }), void 0 !== (null === (Uw = Lw.plan) || void 0 === Uw ? void 0 : Uw.why) && (0, Lu.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: uw(Lw.plan.why)
          }), null !== gw.mode && (0, Lu.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: uw(gw.mode)
          }), null !== Ew ? (0, Lu.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: uw(Ew.key, {
              item: uw(Ew.needed),
              held: null === Ew.held ? "" : uw(Ew.held)
            })
          }) : null !== Zw ? (0, Lu.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: uw(Zw.key, ko(uw, Zw))
          }) : null !== sw && (0, Lu.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: sw
          }), Ww.length > 0 && (0, Lu.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: uw("buildAFactory2Game:lookAtomicRecipes", {
              list: Ww.map((ww => {
                let {
                  output: Pw,
                  inputs: Uw
                } = ww;
                const Fw = Uw.length > 1 ? ` ${uw("buildAFactory2Game:recipeMore",{count:String(Uw.length-1)})}` : "";
                return `${uw((0,OD.b)(Uw[0]))}${Fw} \u2192 ${uw((0,OD.b)(Pw))}`
              })).join(", ")
            })
          }), null !== gw.next && (0, Lu.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: uw(gw.next, {
              state: null === gw.nextState ? "" : uw(gw.nextState),
              use: uw(ew ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      XZ = [],
      NZ = [
        [0, -1, 0]
      ];

    function bZ(ww) {
      const Pw = [ww];
      for (let Uw = 1; Uw <= 4; Uw++) Uw > 1 && Pw.push(`${ww}|meta|rot${Uw}`), Pw.push(`${ww}|meta|rot${Uw}|Running`);
      return Pw
    }

    function wg(ww, Pw) {
      return [Math.floor(ww[0] / Pw), Math.floor(ww[1] / Pw), Math.floor(ww[2] / Pw)]
    }

    function Pg(ww, Pw, Uw) {
      return `${ww},${Pw},${Uw}`
    }

    function Ug(ww) {
      const Pw = ww.split("|")[0];
      if (!wU(Pw)) return XZ;
      const Uw = dP[Pw];
      if (TP(Uw)) return NZ;
      const Fw = wZ(ww);
      return JP(Uw) ? [
        [-Fw[0], -Fw[1], -Fw[2]]
      ] : tD(Uw) ? function(ww, Pw) {
        const Uw = ww[0] - 2 * Pw[0],
          Fw = ww[2] - 2 * Pw[2],
          Dw = [];
        for (let uw = -1; uw <= 1; uw++)
          for (let Pw = -1; Pw <= 1; Pw++) Dw.push([Uw + uw, ww[1], Fw + Pw]);
        return Dw
      }([0, 0, 0], Fw) : XZ
    }
    const Fg = [.5, .5, .5],
      Dg = [.2, .8, .3],
      ug = [.45, 1, .5];
    class jg {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(ww) {
        this.indexed = !0;
        for (const Pw of WP)
          for (const Uw of bZ(Pw)) {
            const Pw = ww.blockNameToBlockId(Uw, !0),
              Fw = Ug(Uw);
            null !== Pw && Fw.length > 0 && (this.offsetsList.push(Fw), this.offsetsIndexById[Pw] = this.offsetsList.length)
          }
      }
      onAfterRender(ww, Pw) {
        this.indexed || this.index(ww);
        const Uw = performance.now();
        if (Uw - this.lastCheckMs < 100) return;
        this.lastCheckMs = Uw, this.checks++;
        const Fw = rQ.h.ft,
          [Dw, uw, jw] = wg(Pw, Fw);
        let pw = !1;
        const ow = [];
        let Lw = 0;
        for (let Kw = Dw - 2; Kw <= Dw + 2; Kw++)
          for (let Pw = uw - 1; Pw <= uw + 1; Pw++)
            for (let Dw = jw - 2; Dw <= jw + 2; Dw++) {
              const uw = Lw++,
                jw = Pg(Kw, Pw, Dw),
                tw = ww.getChunkVersion(Kw, Pw, Dw);
              let ew = this.chunks.get(jw);
              null !== tw ? (ew || (ew = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(jw, ew)), ew.seenAt = this.checks, ew.checkedVersion !== tw && (ew.checkedVersion = tw, pw = !0), ew.scannedVersion !== tw && Uw - ew.scannedAt >= 500 && ow.push({
                slot: uw,
                entry: ew,
                origin: [Kw * Fw, Pw * Fw, Dw * Fw]
              })) : (pw ||= void 0 !== ew, this.chunks.delete(jw))
            }
        this.scanDue(ww, ow) && (pw = !0);
        for (const [Kw, tw] of this.chunks) tw.seenAt !== this.checks && (pw ||= tw.machines.length > 0, this.chunks.delete(Kw));
        for (const Kw of this.chunks.values())
          for (const [Pw, Uw, Fw] of Kw.cellChunks)(Math.abs(Pw - Dw) > 2 || Math.abs(Uw - uw) > 1 || Math.abs(Fw - jw) > 2) && this.watchCellChunk(ww, Pw, Uw, Fw) && (pw = !0);
        for (const [Kw, tw] of this.cellChunks) tw.seenAt !== this.checks && this.cellChunks.delete(Kw);
        pw && this.refresh(ww)
      }
      dispose(ww) {
        this.clearMeshes(ww), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(ww, Pw) {
        const Uw = Math.max(Pw.findIndex((ww => {
          let {
            slot: Pw
          } = ww;
          return Pw >= this.scanFrom
        })), 0);
        let Fw = 96;
        for (let Dw = 0; Dw < Pw.length; Dw++) {
          const {
            slot: uw,
            entry: jw,
            origin: pw
          } = Pw[(Uw + Dw) % Pw.length];
          if (Fw -= this.scan(ww, jw, pw), Fw <= 0) {
            this.scanFrom = uw + 1;
            break
          }
        }
        return Pw.length > 0
      }
      scan(ww, Pw, Uw) {
        let [Fw, Dw, uw] = Uw;
        const jw = rQ.h.ft,
          pw = this.hits;
        pw.length = 0;
        const ow = ww.scanBlocks(Fw, Dw, uw, Fw + jw, Dw + jw, uw + jw, this.offsetsIndexById, pw),
          Lw = [];
        for (let Kw = 0; Kw < pw.length; Kw += 4) Lw.push({
          pos: [pw[Kw], pw[Kw + 1], pw[Kw + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[pw[Kw + 3]] - 1]
        });
        return Pw.machines = Lw, Pw.cellChunks = function(ww, Pw) {
          const Uw = new Set,
            Fw = [];
          for (const {
              pos: Dw,
              offsets: uw
            }
            of ww)
            for (const [ww, jw, pw] of uw) {
              const uw = wg([Dw[0] + ww, Dw[1] + jw, Dw[2] + pw], Pw),
                ow = Pg(...uw);
              Uw.has(ow) || (Uw.add(ow), Fw.push(uw))
            }
          return Fw
        }(Lw, jw), Pw.scannedVersion = Pw.checkedVersion, Pw.scannedAt = performance.now(), Math.max(ow, 1)
      }
      watchCellChunk(ww, Pw, Uw, Fw) {
        const Dw = Pg(Pw, Uw, Fw),
          uw = ww.getChunkVersion(Pw, Uw, Fw),
          jw = this.cellChunks.get(Dw);
        return null === uw ? this.cellChunks.delete(Dw) : (null === jw || void 0 === jw ? void 0 : jw.version) === uw ? (jw.seenAt = this.checks, !1) : (this.cellChunks.set(Dw, {
          version: uw,
          seenAt: this.checks
        }), !0)
      }
      refresh(ww) {
        const Pw = function(ww, Pw) {
            const Uw = new Set,
              Fw = [];
            for (const {
                pos: Dw,
                offsets: uw
              }
              of ww)
              for (const [ww, jw, pw] of uw) {
                const uw = Dw[0] + ww,
                  ow = Dw[1] + jw,
                  Lw = Dw[2] + pw,
                  Kw = `${uw},${ow},${Lw}`;
                Uw.has(Kw) || (Uw.add(Kw), Pw(uw, ow, Lw) && Fw.push([uw, ow, Lw]))
              }
            return Fw
          }([...this.chunks.values()].flatMap((ww => ww.machines)), ((Pw, Uw, Fw) => ww.isBlockInLoadedChunk(Pw, Uw, Fw) && 0 === ww.getBlockId(Pw, Uw, Fw))),
          Uw = Pw.join(";");
        Uw !== this.shownKey && (this.shownKey = Uw, this.clearMeshes(ww), Pw.length > 0 && (this.meshes = [this.build(ww, Pw, !1), this.build(ww, Pw, !0)]))
      }
      build(ww, Pw, Uw) {
        const Fw = Pw[0],
          Dw = [],
          uw = [];
        for (const [jw, pw, ow] of Pw)(0, IQ.e)(Dw, uw, [jw - Fw[0] + .5, pw - Fw[1] + .5, ow - Fw[2] + .5], Fg, Uw);
        return ww.createGameMesh({
          positions: Dw,
          indices: uw
        }, {
          rgb: Uw ? ug : Dg,
          alpha: .4
        }, Fw)
      }
      clearMeshes(ww) {
        for (const Pw of this.meshes) ww.disposeGameMesh(Pw);
        this.meshes = []
      }
    }
    const pg = 1 / .6,
      og = 200,
      Lg = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      Kg = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      tg = 2 * Math.PI / 3;
    class eg {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lg;
        this.style = ww, this.particles = null, this.points = new Float32Array(800), this.budget = og, this.lastMs = 0
      }
      static blade() {
        return new eg(Kg)
      }
      oe(ww, Pw) {
        const Uw = Math.min(Pw.arcStruck, Pw.arcPoints.length);
        this.draw(ww, [Pw.arcFrom, ...Pw.arcPoints], Pw.arcPoints.slice(0, Uw))
      }
      onBlade(ww, Pw) {
        const [Uw, Fw, Dw] = Pw.bladeCentre, [uw, jw] = Pw.bladeFacing, pw = Uw - 1.5 * uw, ow = Dw - 1.5 * jw, Lw = Math.atan2(jw, uw), Kw = [];
        for (let tw = 0; tw <= 8; tw++) {
          const ww = Lw - tg / 2 + tg * tw / 8;
          Kw.push([pw + 2.5 * Math.cos(ww), Fw, ow + 2.5 * Math.sin(ww)])
        }
        this.draw(ww, Kw, Pw.bladeStruck)
      }
      dispose() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.stop(), this.particles = null
      }
      draw(ww, Pw, Uw) {
        if (!ww.particlesEnabled() || Pw.length < 2) return;
        const Fw = performance.now();
        this.budget = Math.min(og, this.budget + (Fw - this.lastMs) / 1e3 * og), this.lastMs = Fw;
        const Dw = [];
        let uw = 0,
          jw = Pw[0];
        for (const gw of Pw.slice(1)) {
          const ww = Math.min(48, Math.round(Math.hypot(gw[0] - jw[0], gw[1] - jw[1], gw[2] - jw[2]) * this.style.perBlock));
          Dw.push([jw, gw, ww]), uw += ww, jw = gw
        }
        const pw = Uw.length;
        uw += 10 * pw;
        const ow = uw > this.budget ? this.budget / uw : 1;
        if (0 === uw || ow * uw < 1) return;
        const Lw = Pw[0],
          [Kw, tw, ew] = Lw,
          Qw = this.points;
        let hw = 0;
        const Ew = (ww, Pw, Uw, Fw) => {
          const Dw = 4 * hw;
          Qw[Dw] = ww - Kw, Qw[Dw + 1] = Pw - tw, Qw[Dw + 2] = Uw - ew, Qw[Dw + 3] = Fw, hw++
        };
        Dw.forEach(((ww, Pw) => {
          let [Uw, Fw, Dw] = ww;
          const uw = Math.min(Math.floor(Dw * ow), og - hw),
            jw = Math.hypot(Fw[0] - Uw[0], Fw[1] - Uw[1], Fw[2] - Uw[2]),
            pw = 0 === Pw && jw > 0 ? Math.min(.5, .1 * jw) / jw : 0;
          for (let ow = 0; ow < uw; ow++) {
            const ww = pw + (ow + .5) / uw * (1 - pw);
            Ew(Uw[0] + (Fw[0] - Uw[0]) * ww, Uw[1] + (Fw[1] - Uw[1]) * ww, Uw[2] + (Fw[2] - Uw[2]) * ww, .15)
          }
        }));
        const Zw = Math.floor(10 * ow);
        for (let gw = 0; gw < pw; gw++) {
          const [ww, Pw, Fw] = Uw[gw];
          for (let Uw = 0; Uw < Zw && hw < og; Uw++) Ew(ww, Pw, Fw, 2.5)
        }
        this.budget -= hw, this.particles ??= ww.createParticles(function(ww) {
          const [Pw, Uw] = ww.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: ww.life[0] / pg,
            maxLifeTime: ww.life[1] / pg,
            minSize: ww.size[0],
            maxSize: ww.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [Pw[0], Pw[1], Pw[2], 1],
              maxColor: [Uw[0], Uw[1], Uw[2], 1]
            }, {
              timeFraction: 1,
              minColor: [Pw[0], Pw[1], Pw[2], 0],
              maxColor: [Uw[0], Uw[1], Uw[2], 0]
            }],
            blendMode: hp.g.Add
          }
        }(this.style), {
          pos: Lw
        }), this.particles.emitPoints(Lw, Qw, hw)
      }
    }
    const Qg = new Set(["Sky Spring"]);

    function hg(ww, Pw, Uw) {
      const Fw = ww.split("|")[0];
      return "Air" !== Pw || Uw || ! function(ww) {
        const Pw = ww.split("|")[0];
        return void 0 !== XP[Pw] || Qg.has(Pw)
      }(Fw) ? null : ww
    }
    class Eg {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(ww) {
        const Pw = ww - this.lastTapAt >= 300;
        return this.lastTapAt = ww, Pw
      }
    }
    class Zg {
      constructor() {
        this.presses = new Eg, this.predicted = null
      }
      tap(ww, Pw) {
        const Uw = this.presses.isNewPress(Pw);
        return Uw && (this.predicted = {
          station: ww,
          at: Pw
        }), Uw
      }
      consumeServerOpen(ww, Pw) {
        const Uw = this.predicted;
        return !(null === Uw || Uw.station !== ww || Pw - Uw.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class gg {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(ww, Pw) {
        return ww && (this.thrustAt = Pw), Pw - this.thrustAt < 200
      }
    }
    const Wg = [.1, .05, .1],
      ng = {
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
        blendMode: hp.g.OneOne
      };
    class sg {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new gg, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      oe(ww, Pw) {
        for (const [Uw, Fw] of Pw.baf2JetFlames) ww.isLocalPlayer(Uw) || (Fw ? this.lit.add(Uw) : this.lit.delete(Uw))
      }
      onAfterRender(ww, Pw) {
        const Uw = performance.now(),
          Fw = this.hold.lit(this.selfThrusting(ww, Pw), Uw);
        for (const [Dw, uw] of this.flames)(Dw === Pw ? Fw : this.lit.has(Dw)) || this.setEmitting(uw, !1), Dw === Pw || ww.getPositionView(Dw) ? !uw.emitting && Uw - uw.offAt >= 1300 && (uw.particles.stop(), this.flames.delete(Dw)) : (uw.particles.dispose(), this.flames.delete(Dw), this.lit.delete(Dw));
        Fw && this.draw(ww, Pw, Pw);
        for (const Dw of this.lit) this.draw(ww, Pw, Dw)
      }
      dispose() {
        for (const ww of this.flames.values()) ww.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(ww, Pw) {
        var Uw;
        const Fw = ww.getLocalPlayerMovement();
        return !!Fw && (null !== (Dw = {
          option: null !== (Uw = ww.getClientOption(Pw, "jumpHoldThrust")) && void 0 !== Uw ? Uw : null,
          jumping: Fw.jumpHeld,
          onGround: Fw.onGround,
          alive: ww.isAlive(Pw)
        }).option && Dw.option.maxUpSpeed >= 0 && Dw.jumping && !Dw.onGround && Dw.alive);
        var Dw
      }
      draw(ww, Pw, Uw) {
        var Fw, Dw;
        const uw = this.pos;
        if (!ww.readDrawnPosition(Uw, uw)) return;
        const jw = ww.readDrawnPosition(Pw, this.camera) ? this.camera : uw;
        if (!((uw[0] - jw[0]) ** 2 + (uw[1] - jw[1]) ** 2 + (uw[2] - jw[2]) ** 2 < 1600) || !ww.particlesEnabled()) {
          const ww = this.flames.get(Uw);
          return void(ww && this.setEmitting(ww, !1))
        }
        const pw = null !== (Fw = this.flames.get(Uw)) && void 0 !== Fw ? Fw : this.create(ww, Uw, uw),
          ow = null !== (Dw = ww.getDrawnHeading(Uw)) && void 0 !== Dw ? Dw : 0,
          Lw = this.at;
        Lw[0] = uw[0] - .35 * Math.sin(ow), Lw[1] = uw[1] + 1.05, Lw[2] = uw[2] - .35 * Math.cos(ow), pw.particles.moveTo(Lw), this.setEmitting(pw, !0)
      }
      setEmitting(ww, Pw) {
        ww.emitting !== Pw && (ww.emitting = Pw, Pw || (ww.offAt = performance.now()), ww.particles.setEmitRate(Pw ? 60 : 0))
      }
      create(ww, Pw, Uw) {
        const Fw = {
          particles: ww.createParticles(ng, {
            pos: Uw,
            half: Wg
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(Pw, Fw), Fw
      }
    }

    function ag(ww) {
      return "Reactor Frame" === VU("reactor", ww)
    }

    function Ag(ww) {
      return mU("reactor", ww) && !ag(ww) && (ww.startsWith("Reactor Glass") || ww.startsWith("Reactor Port"))
    }
    const lg = "baf2Goal";
    class dg {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [sD.l.subscribe("setDirectionArrow", (ww => {
          let {
            id: Pw,
            position: Uw
          } = ww;
          Pw === lg && (this.goal = Uw, this.checkedAt = -1 / 0)
        })), sD.l.subscribe("clearDirectionArrow", (ww => {
          let {
            id: Pw
          } = ww;
          null !== Pw && Pw !== lg || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const ww of this.subs) sD.l.unsubscribe(ww)
      }
      sideOf(ww, Pw, Uw, Fw) {
        const Dw = this.goal;
        if (!Dw) return 0;
        Uw - this.checkedAt > 1e3 && (this.checkedAt = Uw, this.open = function(ww, Pw) {
          const [Uw, Fw, Dw] = ww.map(Math.floor);
          if (!Ag(Pw(Uw, Fw, Dw))) return null;
          for (const [uw, jw] of [
              [1, 0],
              [0, 1]
            ]) {
            const ww = Pw(Uw + uw, Fw, Dw + jw),
              pw = Pw(Uw - uw, Fw, Dw - jw);
            if (ag(pw) && Ag(ww)) return [uw, 0, jw];
            if (ag(ww) && Ag(pw)) return [0 - uw, 0, 0 - jw]
          }
          return null
        }(Dw, ((Pw, Uw, Fw) => ww.blockIdToBlockName(ww.getBlockId(Pw, Uw, Fw)))));
        const uw = this.open;
        if (!uw) return 0;
        const jw = Fw(Dw);
        if (Math.abs(jw.x - Pw.x) > .05 || Math.abs(jw.y - Pw.y) > .05) return 0;
        const pw = Fw([Dw[0] + uw[0], Dw[1], Dw[2] + uw[2]]).x - jw.x;
        return Math.abs(pw) < .3 ? 0 : pw > 0 ? 1 : -1
      }
    }
    class Hg {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new dg, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.oQ = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.zW = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((ww => {
          for (const Pw of ww) Pw.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Pw.target, Pw.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.oQ || this.clear()
        }, window.addEventListener("resize", this.zW)
      }
      onAfterRender(ww, Pw) {
        var Uw;
        this.api = ww, this.project = null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.projectWorldPosToScreenPos) && void 0 !== Uw ? Uw : null, this.queued || this.oQ || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.oQ = !0;
        for (const ww of this.moved.keys()) ww.style.transform = "";
        this.moved.clear();
        for (const ww of this.sideLabels.keys()) ww.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.zW)
      }
      clear() {
        for (const uw of this.moved.keys()) uw.isConnected || this.moved.delete(uw);
        for (const uw of this.sideLabels.keys()) uw.isConnected || this.sideLabels.delete(uw);
        if (0 === this.arrows.length) return;
        const ww = performance.now(),
          Pw = ww - this.refreshedAt > 1e3;
        Pw && (this.refreshedAt = ww, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const Uw = this.trackerBox(),
          Fw = this.barsBox(),
          Dw = this.toastBox(Pw);
        (Uw || Fw || Dw) && Pw && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let uw = 0; uw < this.arrows.length; uw++) {
          const Pw = this.arrows[uw];
          this.labelOffsets.set(Pw, this.runLabelAside(Pw, ww));
          const jw = (Uw ? this.shiftLeftOf(Pw, Uw) : 0) || this.shiftOnScreen(Pw),
            pw = Math.min(Fw ? this.liftAbove(Pw, Fw, jw) : 0, Dw ? this.liftAbove(Pw, Dw, jw) : 0),
            ow = this.moved.get(Pw);
          if (0 !== jw || 0 !== pw) {
            const ww = 0 === pw ? `translateX(${jw}px)` : `translate(${jw}px, ${pw}px)`;
            ow !== ww && (Pw.style.transform = ww, this.moved.set(Pw, ww))
          } else void 0 !== ow && (Pw.style.transform = "", this.moved.delete(Pw))
        }
      }
      trackerBox() {
        var ww, Pw;
        const Uw = null !== (ww = this.tracker) && void 0 !== ww && ww.isConnected ? this.tracker : null !== (Pw = this.trackers[0]) && void 0 !== Pw ? Pw : null;
        if (Uw !== this.tracker && this.watch(Uw), this.boxStale && Uw) {
          var Fw, Dw, uw;
          this.boxStale = !1;
          const ww = Uw.closest(".NoRoom") ? null : Uw.getBoundingClientRect(),
            Pw = ww && ww.width > 0 ? null === (Fw = this.hud) || void 0 === Fw ? void 0 : Fw.getBoundingClientRect() : void 0,
            jw = ww && Pw ? Math.max(ww.top, Pw.top) : null !== (Dw = null === ww || void 0 === ww ? void 0 : ww.top) && void 0 !== Dw ? Dw : 0,
            pw = ww && Pw ? Math.min(ww.bottom, Pw.bottom) : null !== (uw = null === ww || void 0 === ww ? void 0 : ww.bottom) && void 0 !== uw ? uw : 0;
          this.box = ww && ww.width > 0 && pw > jw ? {
            left: ww.left,
            top: jw,
            right: ww.right,
            bottom: pw
          } : null
        }
        return Uw ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var ww;
          this.barsStale = !1;
          const Pw = null === (ww = this.statBars[0]) || void 0 === ww ? void 0 : ww.getBoundingClientRect();
          this.bars = Pw && Pw.width > 0 && Pw.height > 0 ? {
            left: Pw.left,
            top: Pw.top,
            right: Pw.right,
            bottom: Pw.bottom
          } : null
        }
        return this.bars
      }
      toastBox(ww) {
        var Pw;
        const Uw = null !== (Pw = this.toasts[0]) && void 0 !== Pw ? Pw : null;
        if (Uw !== this.toastEl || ww && Uw) {
          this.toastEl = Uw;
          const ww = null === Uw || void 0 === Uw ? void 0 : Uw.getBoundingClientRect();
          this.toast = ww && ww.width > 0 && ww.height > 0 ? {
            left: ww.left,
            top: ww.top,
            right: ww.right,
            bottom: ww.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(ww, Pw, Uw) {
        var Fw;
        const Dw = this.anchorOf(ww);
        if (!Dw) return 0;
        const uw = Dw.x + Uw + (null !== (Fw = this.labelOffsets.get(ww)) && void 0 !== Fw ? Fw : 0),
          {
            halfWidth: jw,
            labelled: pw
          } = this.extentOf(ww),
          ow = Dw.y + this.em * (pw ? 6.2 : 3);
        return ow < Pw.top - 6 || uw + jw < Pw.left - 6 || uw - jw > Pw.right + 6 ? 0 : Pw.top - 6 - ow
      }
      watch(ww) {
        var Pw, Uw;
        this.tracker && this.sizes.unobserve(this.tracker), null === (Pw = this.hud) || void 0 === Pw || Pw.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ww, this.hud = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.closest(".Baf2QuestHud")) && void 0 !== Uw ? Uw : null, this.box = null, this.boxStale = !0, ww && this.sizes.observe(ww), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(ww, Pw) {
        var Uw;
        const Fw = this.anchorOf(ww);
        if (!Fw) return 0;
        const {
          y: Dw
        } = Fw, uw = Fw.x + (null !== (Uw = this.labelOffsets.get(ww)) && void 0 !== Uw ? Uw : 0), jw = this.em, {
          halfWidth: pw,
          labelled: ow
        } = this.extentOf(ww), Lw = Dw - jw, Kw = uw + pw;
        return Dw + jw * (ow ? 6.2 : 3) < Pw.top || Lw > Pw.bottom || Kw < Pw.left - 6 || uw - pw > Pw.right ? 0 : Math.max(Pw.left - 6 - Kw, 6 - (uw - pw))
      }
      shiftOnScreen(ww) {
        var Pw;
        const Uw = this.anchorOf(ww);
        if (!Uw) return 0;
        const {
          halfWidth: Fw
        } = this.extentOf(ww), Dw = Uw.x + (null !== (Pw = this.labelOffsets.get(ww)) && void 0 !== Pw ? Pw : 0), uw = Dw + Fw - (this.innerWidth - 6);
        return uw > 0 ? -uw : Math.max(0, 6 - (Dw - Fw))
      }
      runLabelAside(ww, Pw) {
        var Uw;
        let Fw = null;
        for (let jw = 0; jw < ww.children.length; jw++) ww.children[jw].classList.contains("DirectionArrowLabel") && (Fw = ww.children[jw]);
        if (!Fw) return 0;
        const Dw = ww.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ww) : null,
          uw = (Dw && this.api ? this.side.sideOf(this.api, {
            x: Dw.x / this.innerWidth * 100,
            y: Dw.y / this.innerHeight * 100
          }, Pw, this.project) : 0) * this.halfWidthOf(Fw);
        return uw !== (null !== (Uw = this.sideLabels.get(Fw)) && void 0 !== Uw ? Uw : 0) && (Fw.style.transform = 0 === uw ? "" : `translateX(-50%) translateX(${uw}px)`, 0 === uw ? this.sideLabels.delete(Fw) : this.sideLabels.set(Fw, uw)), uw
      }
      extentOf(ww) {
        let Pw = this.em,
          Uw = !1;
        for (let Fw = 0; Fw < ww.children.length; Fw++) {
          const Dw = ww.children[Fw],
            uw = Dw.classList.contains("DirectionArrowLabel");
          Uw ||= uw, (uw || Dw.classList.contains("DirectionArrowDistance")) && (Pw = Math.max(Pw, this.halfWidthOf(Dw)))
        }
        return {
          halfWidth: Pw,
          labelled: Uw
        }
      }
      halfWidthOf(ww) {
        let Pw = this.halfWidths.get(ww);
        return void 0 === Pw && (Pw = ww.offsetWidth / 2, this.halfWidths.set(ww, Pw), this.sizes.observe(ww), this.labels.add(ww)), Pw
      }
      forgetGoneLabels() {
        for (const ww of this.labels) ww.isConnected || (this.sizes.unobserve(ww), this.halfWidths.delete(ww), this.labels.delete(ww))
      }
      anchorOf(ww) {
        const Pw = ww.style.translate,
          Uw = this.anchors.get(ww);
        if (Uw && Uw.translate === Pw && Uw.innerWidth === this.innerWidth && Uw.innerHeight === this.innerHeight) return Uw;
        const Fw = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Pw);
        if (!Fw) return null;
        const Dw = {
          translate: Pw,
          x: parseFloat(Fw[1]) / 100 * this.innerWidth,
          y: parseFloat(Fw[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(ww, Dw), Dw
      }
    }
    const qg = "Baf2ArrowText";

    function Mg(ww, Pw) {
      const Uw = ww.rows.find((ww => ww.current));
      return fw(ww.tutorial) && null !== Uw && void 0 !== Uw && Uw.item && zD(Uw) && Hw(Uw.item).includes(Pw) ? Uw.item : null
    }
    const mg = new class {
      constructor(ww) {
        this.select = ww, this.picks = new Map
      }
      open(ww, Pw, Uw) {
        const Fw = Mg(Pw, ww);
        null !== Fw && this.LQ(ww, Fw, Uw)
      }
      follow(ww, Pw) {
        if (pw())
          for (const [Uw, {
              item: Fw,
              had: Dw
            }] of this.picks) {
            const uw = Mg(ww, Uw);
            uw !== Fw && (null !== uw && Pw(Fw) > Dw ? this.LQ(Uw, uw, Pw) : this.picks.delete(Uw))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      LQ(ww, Pw, Uw) {
        this.picks.set(ww, {
          item: Pw,
          had: Uw(Pw)
        }), this.select(ww, Pw)
      }
    }(aD.p);

    function fg(ww) {
      return Pw => {
        let Uw = 0;
        for (const Fw of ww.getInventoryItems())(null === Fw || void 0 === Fw ? void 0 : Fw.name) === Pw && (Uw += null === Fw.amount ? 1 : Math.max(Fw.amount, 0));
        return Uw
      }
    }

    function Bg(ww, Pw, Uw, Fw) {
      var Dw;
      ww.getClientOption(Pw, "canCraft") && "inventory" !== (null === (Dw = pD.b.topDialog()) || void 0 === Dw ? void 0 : Dw.menu) && (mg.open(Uw, Fw.get(), fg(ww)), pD.b.toggleDialog("inventory", Uw))
    }
    let zg = null,
      Yg = !1;

    function Sg(ww) {
      const Pw = (0, ou.c)();
      ww === zg && Pw === Yg || (zg = ww, Yg = Pw, (0, aD.t)(function(ww, Pw) {
        const Uw = new Map;
        for (let Fw = ww + 1; Fw <= Dw.length; Fw++) {
          const Dw = mu(Fw, ww, Pw);
          if (Dw)
            for (const Pw of gw(Fw).unlocks) Uw.set(Pw, {
              ...Dw,
              stepsAway: Fw - ww
            })
        }
        return Uw
      }(ww, Pw)))
    }

    function ig() {
      return (0, aD.x)(Mu(Object.keys(dw), Au)), () => {
        (0, aD.x)([])
      }
    }

    function kg(ww, Pw, Uw) {
      var Fw, Dw;
      const uw = ww.getTargetedBlock();
      if (!uw || ! function(ww, Pw, Uw) {
          if ("Chest" !== Pw) return !1;
          const Fw = ww.split("|")[0];
          if (!wU(Fw) || 0 === dP[Fw].outputSlots.length) return !1;
          const Dw = wZ(ww);
          return Uw[0] === Dw[0] && Uw[1] === Dw[1] && Uw[2] === Dw[2]
        }(Uw, null === (Fw = ww.oR(Pw)) || void 0 === Fw ? void 0 : Fw.name, uw.normal)) return !1;
      const [jw, pw, ow] = uw.lQ, Lw = ww.getBlockId(jw, pw, ow);
      return 0 === Lw || !0 === (null === (Dw = Mw.h[Lw]) || void 0 === Dw ? void 0 : Dw.canBePlacedOver)
    }
    var xg = Uw(12782);
    const Gg = new Set(jU.d);
    class vg {
      constructor(ww) {
        this.toasts = ww, this.lastAt = -1 / 0
      }
      onAltAction(ww, Pw, Uw) {
        const Fw = ww.getTargetedBlock();
        if (!Fw || function(ww) {
            const Pw = ww.split("|")[0];
            return wU(Pw) || null !== hF(Pw) || Aw(Pw) || jU.d.includes(Pw)
          }(Uw) && !Gg.has(Uw.split("|")[0])) return;
        const Dw = ww.oR(Pw);
        if (!Dw || !Gg.has(Dw.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const uw = Dw.typeObj.id,
          [jw, pw, ow] = Fw.lQ,
          Lw = ww.getBlockId(jw, pw, ow),
          Kw = Mw.h[Lw];
        (0 === Lw || null !== Kw && void 0 !== Kw && Kw.pe || null !== Kw && void 0 !== Kw && Kw.canBePlacedOver) && ww.isSolidToPlayerBlockId(uw) && ww.canModifyBlockAt(jw, pw, ow) && ww.RPw(jw, pw, ow, uw) && !ww.RPw(jw, pw, ow, uw, Pw) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, Rw.qd)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, Rw.z.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class Cg {
      constructor(ww) {
        this.show = ww, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(ww, Pw, Uw) {
        var Fw;
        if (!Pw) return this.started = null, void this.gatedThisHold.clear();
        if (!ww) return void(this.started = null);
        const Dw = `${ww.x},${ww.y},${ww.z},${ww.held}`;
        if (Dw === this.started) return;
        this.started = Dw;
        const uw = HF(ww.y) ? iZ(ww.block, ww.held, ww.level) : null;
        if (null === uw || this.gatedThisHold.has(Dw)) return;
        this.gatedThisHold.add(Dw);
        const jw = ww.block.split("|")[0];
        Uw - (null !== (Fw = this.hintedAt.get(jw)) && void 0 !== Fw ? Fw : -1 / 0) < 5e3 || (this.hintedAt.set(jw, Uw), this.show({
          baf2ToastText: kZ(uw, ww.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var yg = Uw(36);

    function Rg(ww, Pw) {
      const Uw = [...ww.baf2CoreBankPaused];
      for (const [Dw] of ww.baf2CoreBanked) Uw.push(Dw);
      for (const jw of Dw) {
        for (const {
            item: ww
          }
          of jw.cost) Uw.push(ww);
        for (const ww of jw.newDeposits) Uw.push(ww.block);
        for (const ww of jw.unlocks) Uw.push(ww, qw(ww));
        jw.reward && Uw.push(jw.reward);
        for (const {
            item: ww
          }
          of null !== (Fw = null === (uw = jw.charge) || void 0 === uw ? void 0 : uw.items) && void 0 !== Fw ? Fw : []) {
          var Fw, uw;
          Uw.push(ww)
        }
      }
      return {
        message: ww,
        itemNames: Pw([...new Set(Uw)])
      }
    }
    const Og = "baf2MultiblockGuide";
    const cg = new Map;
    const Tg = function(ww, Pw, Uw, Dw) {
      let {
        localPlayerId: uw
      } = Dw;
      const jw = new rj,
        pw = new ke,
        Lw = new Oe,
        Kw = new ye(Lw),
        tw = (ww, Pw) => {
          Pw ? Kw.observe(ww) : Kw.unobserve(ww)
        },
        ew = new Ce,
        Qw = new Te(tw),
        hw = ww => Qw.covers(ww),
        Ew = new tQ;
      let Zw;
      const gw = new Zj(((ww, Pw) => {
          Zw.sendMessageToServer(ww, Pw)
        })),
        Ww = () => {
          gw.send("baf2QuestBookRequest", null)
        },
        sw = ww => {
          gw.send(Bw, ww)
        },
        aw = ww => function(ww, Pw, Uw) {
          const Fw = {};
          for (const Dw of Uw) {
            let Uw = cg.get(Dw);
            void 0 === Uw && (Uw = ww.getItemStat(Pw, Dw, "displayName"), cg.set(Dw, Uw)), Fw[Dw] = Uw
          }
          return Fw
        }(Zw, uw, ww),
        lw = new qD(Ww),
        dw = new HQ((() => uD.d.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        Hw = new DK(gw, lw, dw),
        qw = new BQ,
        mw = new vg(dw),
        fw = new Cg((ww => {
          dw.show(ww, ww.baf2ToastMs)
        })),
        Yw = new CQ(tw),
        Sw = new LZ(Yw),
        iw = new oj,
        kw = new zZ,
        xw = new Yj,
        Gw = new VQ({
          read: () => !1 !== yg.h.getItem(Og),
          write: ww => {
            yg.h.setItem(Og, ww)
          }
        }),
        vw = new Wh(Gw),
        Cw = new ah(Gw),
        yw = new Rh(Gw, (ww => function(ww, Pw) {
          const Uw = zp(Pw.w, Pw.h, Pw.d),
            Fw = new Uint8Array(Uw);
          for (let Dw = 0; Dw < Uw; Dw++) {
            const Uw = Qh(ww, RU(Pw, JU(Pw, Dw)));
            Fw[Dw] = null === Uw ? 0 : Mp(Uw)
          }
          return Fw
        }(Zw, ww)), sw),
        Tw = new Oh(Gw, sw),
        Jw = new Ch,
        Vw = (ww, Pw) => {
          let [Uw, Fw, Dw] = ww;
          Jw.answered(Pw) || dw.show({
            baf2ToastText: [(0, Rw.qd)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: Uw,
                h: Fw,
                d: Dw
              }
            }, Rw.z.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      yw.onSizeNotTaken(Vw), Tw.onSizeNotTaken(Vw);
      const rw = new Vh,
        Iw = new qE(Gw),
        bw = new mE,
        wP = new CE(bw),
        PP = new NE,
        FP = new KZ,
        DP = new sZ(FP),
        uP = new BZ(FP),
        oP = FP.lookSource(),
        LP = new JZ({
          handles: ww => oP.handles(ww) || ww === Ow,
          line: (ww, Pw) => ww === Ow ? function(ww, Pw, Uw) {
            var Fw;
            const Dw = Nw(null === (Fw = Pw.at(Uw)) || void 0 === Fw ? void 0 : Fw.item);
            return null === Dw ? {
              key: `${OZ}lookFarmEmpty`
            } : {
              key: ww.blockIdToBlockName(ww.getBlockId(Uw[0], Uw[1], Uw[2])).endsWith("|Running") ? `${OZ}lookFarmRunning` : `${OZ}lookFarmWaiting`,
              keys: {
                mob: Xw(Dw)
              }
            }
          }(Zw, Yw, Pw) : oP.line(ww, Pw),
          version: () => oP.version() + Yw.version()
        }, (ww => lh(Gw.all(), ww, (ww => Qh(Zw, ww)))), (() => lw.get().tier)),
        KP = new tE,
        tP = new jg,
        QP = new eg,
        hP = eg.blade(),
        EP = new sg,
        ZP = new SQ,
        gP = new Hg,
        nP = new Zg,
        sP = new Eg;
      let aP = -1 / 0,
        AP = -1 / 0,
        lP = -1 / 0;
      const HP = () => {
          gw.send(UP, {
            baf2IslandsAction: "close"
          }), lP = Date.now()
        },
        qP = [];

      function MP(ww) {
        var Pw, Uw, Fw, Dw, uw, jw, ow;
        "core" === (null === (Pw = pw.get()) || void 0 === Pw ? void 0 : Pw.kind) && "core" !== (null === ww || void 0 === ww ? void 0 : ww.kind) && gw.send(nw, {
          baf2CoreAction: "close"
        }), "power" === (null === (Uw = pw.get()) || void 0 === Uw ? void 0 : Uw.kind) && "power" !== (null === ww || void 0 === ww ? void 0 : ww.kind) && gw.send("baf2PowerClose", null), "water" === (null === (Fw = pw.get()) || void 0 === Fw ? void 0 : Fw.kind) && "water" !== (null === ww || void 0 === ww ? void 0 : ww.kind) && gw.send(jP.y, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (Dw = pw.get()) || void 0 === Dw ? void 0 : Dw.kind) && "terminal" !== (null === ww || void 0 === ww ? void 0 : ww.kind) && gw.send(pP, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (uw = pw.get()) || void 0 === uw ? void 0 : uw.kind) && "islands" !== (null === ww || void 0 === ww ? void 0 : ww.kind) && HP();
        const Lw = FP.getStatus();
        "collider" === (null === (jw = pw.get()) || void 0 === jw ? void 0 : jw.kind) && "collider" !== (null === ww || void 0 === ww ? void 0 : ww.kind) && Lw && gw.send(eP, {
          baf2ColAt: Lw.baf2ColAt,
          baf2ColAction: "close"
        });
        const Kw = ww => "reactor" === ww || "battery" === ww;
        if (Kw(null === (ow = pw.get()) || void 0 === ow ? void 0 : ow.kind) && !Kw(null === ww || void 0 === ww ? void 0 : ww.kind)) {
          var tw, ew, Qw;
          const ww = "reactor" === (null === (tw = pw.get()) || void 0 === tw ? void 0 : tw.kind) ? null === (ew = yw.get()) || void 0 === ew ? void 0 : ew.status.baf2RxAt : null === (Qw = Tw.get()) || void 0 === Qw ? void 0 : Qw.status.baf2BatAt;
          ww && sw(zw(ww, "close"))
        }
        "quests" === (null === ww || void 0 === ww ? void 0 : ww.kind) && Ww(), pw.set(ww), null === ww && qw.release()
      }

      function mP() {
        (0, DD.o)(), MP(null)
      }
      let fP = new Set,
        BP = !1;
      const zP = {
        onCreate: ww => {
          Zw = ww, Zw.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const Pw of WP) {
            const ww = dP[Pw].inputSlots ? tp(jw) : op(Pw, jw, iw, gw);
            qP.push((0, UD.f)(Pw, ww))
          }
          qP.push((0, DD.W)((0, Fw.createElement)(Fw.Fragment, null, (0, Fw.createElement)(re, {
            controller: Qw
          }), (0, Fw.createElement)(OQ, {
            store: Yw
          }), (0, Fw.createElement)(IZ, {
            store: LP
          }), (0, Fw.createElement)(lQ, {
            store: lw
          }), (0, Fw.createElement)(mQ, {
            store: dw
          }), (0, Fw.createElement)(zQ, {
            store: qw
          }), (0, Fw.createElement)(kQ, {
            store: ZP
          }), (0, Fw.createElement)(Jh, {
            store: rw
          }), (0, Fw.createElement)(fE, {
            store: bw
          })), {
            content: (0, Fw.createElement)(xe, {
              requests: gw,
              store: pw,
              power: iw,
              water: xw,
              reactor: yw,
              battery: Tw,
              collider: FP,
              terminal: kw,
              quests: lw,
              tutorial: Hw,
              close: DD.s,
              leave: () => {
                qw.dropHeld(), (0, DD.o)()
              },
              askIslands: () => {
                lP = -1 / 0, aP = Date.now(), gw.send(UP, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, DD.o)(), pD.b.openPage(UU.p.SOCIAL)
              },
              showCore: ww => {
                MP({
                  kind: "core",
                  core: ww
                }), gw.send(nw, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              MP(null)
            }
          })), qP.push((0, FD.t)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              MP({
                kind: "quests"
              }), (0, DD.K)()
            }
          })), qP.push(function(ww, Pw) {
            let Uw = null,
              Fw = () => {};
            const Dw = Pw => {
              var Dw;
              let {
                tutorial: uw,
                tutorialKnown: jw
              } = Pw;
              (null === (Dw = Uw) || void 0 === Dw ? void 0 : Dw.tutorial) === uw && Uw.tutorialKnown === jw || (Uw = {
                tutorial: uw,
                tutorialKnown: jw
              }, Fw = (0, FD.t)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: UK[uw],
                icon: {
                  kind: "icon",
                  name: PK[uw]
                },
                iconOnly: !0,
                disabled: !jw,
                className: "Baf2TutorialButton",
                onClick: () => {
                  ww.next()
                }
              }))
            };
            Dw(Pw.get());
            const uw = sD.l.subscribe(lD, Dw);
            return () => {
              sD.l.unsubscribe(uw), Fw()
            }
          }(Hw, lw)), BP = !1, qP.push((0, ou.i)((() => {
            null !== zg && Sg(zg)
          }))), qP.push(ig()), qP.push(yD()), qP.push(function(ww) {
            const Pw = fg(ww),
              Uw = sD.l.subscribe(lD, (ww => {
                mg.follow(ww, Pw)
              }));
            return () => {
              sD.l.unsubscribe(Uw), mg.clear()
            }
          }(Zw)), qP.push(function() {
            const ww = document.documentElement,
              Pw = (0, QQ.c)(".InvenBodyRight", [], (() => {
                const Pw = document.querySelector(".InvenBodyRight");
                Pw && ww.style.setProperty("--baf2-backpack-width", `${Pw.offsetWidth}px`)
              }));
            return () => {
              Pw(), ww.style.removeProperty("--baf2-backpack-width")
            }
          }()), qP.push(function() {
            const ww = document.documentElement;
            return ww.classList.add(qg), () => {
              ww.classList.remove(qg)
            }
          }()), qP.push((() => {
            Kw.dispose(), Lw.dispose()
          })), Ew.start(Zw), qP.push((() => {
            Ew.dispose(), EP.dispose(), Sw.dispose()
          }))
        },
        onClose: () => {
          (0, aD.w)([]), vD = null, GD = new Set, zg = null, (0, aD.t)(new Map), cg.clear();
          for (const ww of qP) ww();
          lw.dispose(), LP.dispose(), dw.dispose(), qw.dispose(), KP.dispose(), tP.dispose(Zw), vw.dispose(Zw), Cw.dispose(Zw), Iw.dispose(Zw), wP.dispose(Zw), bw.dispose(), PP.dispose(), Gw.dispose(), yw.dispose(), Tw.dispose(), rw.dispose(), QP.dispose(), hP.dispose(), ZP.dispose(), DP.dispose(Zw), uP.dispose(Zw), FP.dispose(), gP.dispose()
        },
        onAfterRender: (ww, Pw) => {
          var Uw, Fw, Dw;
          try {
            Ew.onAfterRender(Pw)
          } catch (Lw) {
            console.error("Error drawing BAF2 belt items", Lw)
          }
          try {
            EP.onAfterRender(Zw, uw)
          } catch (Lw) {
            console.error("Error drawing BAF2 jet flames", Lw)
          }
          BP || (BP = !0, gw.send("baf2ClientReady", null));
          const jw = Zw.getPositionView(uw);
          Qw.onAfterRender(Pw, jw, ew), Yw.onAfterRender(Pw, jw, ew, hw), Kw.run(ew), KP.onAfterRender(Zw, jw), tP.onAfterRender(Zw, jw), Sw.onAfterRender(Zw, jw), vw.onAfterRender(Zw, jw), Cw.onAfterRender(Zw, uw, jw), Iw.onAfterRender(Zw, uw, jw), wP.onAfterRender(Zw, uw), PP.onAfterRender(Zw, jw), lw.onPlayerY(jw[1]), DP.onAfterRender(Zw), uP.onAfterRender(Zw, uw, jw);
          const ow = Zw.getTargetedBlock();
          LP.onAfterRender(Zw, uw, null !== (Uw = null === ow || void 0 === ow ? void 0 : ow.JR) && void 0 !== Uw ? Uw : 0, null !== (Fw = null === ow || void 0 === ow ? void 0 : ow.position) && void 0 !== Fw ? Fw : null), gP.onAfterRender(Zw, Pw), fw.onMining(function(ww, Pw) {
            var Uw, Fw;
            const Dw = ww.getMiningBlock();
            if (!Dw) return null;
            const uw = (0, Mw.e)(ww.getBlockId(Dw[0], Dw[1], Dw[2])),
              jw = null !== (Uw = null === (Fw = ww.oR(Pw)) || void 0 === Fw ? void 0 : Fw.name) && void 0 !== Uw ? Uw : null,
              pw = ww.getItemStat(Pw, uw.split("|")[0], "harvestLevel");
            return {
              block: uw,
              x: Dw[0],
              y: Dw[1],
              z: Dw[2],
              held: jw,
              level: pw
            }
          }(Zw, uw), Zw.isMining(), performance.now()), "dropMap" === (null === (Dw = pw.get()) || void 0 === Dw ? void 0 : Dw.kind) && HF(jw[1]) && mP()
        },
        onPlayerChangeBlock: (ww, Pw, Uw, Fw, Dw, jw) => {
          ww === uw && function(ww, Pw, Uw, Fw, Dw, uw, jw) {
            const pw = hg(uw, jw, ww.isPlayerCrouching(Pw));
            if (null === pw) return;
            if (ww.Qe(Uw, Fw, Dw, pw), !ww.getClientOption(Pw, "canPickUpItems")) return;
            const ow = XP[pw.split("|")[0]];
            var Lw, Kw, tw;
            void 0 !== ow && (Lw = ww.getInventoryItems(), Kw = ow, tw = rQ.h.maxItemStackSize, ww.getInventoryFreeSlotCount(Pw) > 0 || Lw.some((ww => null !== ww && ww.name === Kw && null !== ww.amount && ww.amount < tw))) && ww.playSound(Pw, (0, xg.e)("pickUp"), .5, 1)
          }(Zw, ww, Pw, Uw, Fw, Dw, jw)
        },
        onPlayerAltAction: (ww, Pw, Uw, Fw, Dw) => {
          var jw, pw;
          if (!Zw.getClientOption(uw, "canPickUpItems")) return;
          const ow = null !== (jw = null === (pw = Zw.oR(uw)) || void 0 === pw ? void 0 : pw.name) && void 0 !== jw ? jw : null,
            Lw = function(ww, Pw) {
              const Uw = ww.split("|")[0];
              return Aw(Uw) && Pw !== JF && "Sky Pack" !== Pw ? Uw : null
            }(Dw, ow);
          if (null !== Lw) return void(nP.tap(Lw, performance.now()) && Bg(Zw, uw, Lw, lw));
          if (!fF(ow)) return;
          const Kw = sP.isNewPress(performance.now()),
            tw = function(ww, Pw, Uw) {
              return !fF(Pw) || Uw ? null : vF(ww)
            }(Dw, ow, Zw.isPlayerCrouching(uw));
          null !== tw && Kw && Zw.Qe(Pw, Uw, Fw, tw)
        },
        onPlayerAttemptAltAction: (ww, Pw, Uw, Fw, Dw) => {
          if (function(ww, Pw, Uw, Fw, Dw) {
              "Workbench" === Fw.split("|")[0] && ww.getClientOption(Uw, "canCraft") && (mg.open("Workbench", Dw.get(), fg(ww)), Pw.send("baf2WorkbenchOpened", null))
            }(Zw, gw, uw, Dw, lw), kg(Zw, uw, Dw)) return "preventAction";
          mw.onAltAction(Zw, uw, Dw)
        },
        onReceivedMessageFromServer: (ww, Pw) => {
          if ("baf2MachineStatus" === ww) {
            var Uw, Fw, Dw, Lw, Kw, tw, ew, hw, Ww, nw, sw, Aw, Hw, Mw, mw, fw;
            const ww = Pw,
              uw = ww.baf2MachineTaught;
            jw.set(ww.baf2MachinePos, {
              status: ww.baf2MachineStatus,
              power: null !== (Uw = ww.baf2MachinePower) && void 0 !== Uw ? Uw : null,
              opLeftMs: null !== (Fw = ww.baf2MachineOpLeftMs) && void 0 !== Fw ? Fw : null,
              dug: ww.baf2MachineYield ? {
                item: ww.baf2MachineYield,
                name: aw([ww.baf2MachineYield])[ww.baf2MachineYield]
              } : null,
              powerCap: null !== (Dw = ww.baf2MachinePowerCap) && void 0 !== Dw ? Dw : null,
              powerRates: null !== (Lw = ww.baf2MachinePowerRates) && void 0 !== Lw ? Lw : null,
              coupled: !0 === ww.baf2MachineCoupled,
              couplerLevel: null !== (Kw = ww.baf2MachineCoupler) && void 0 !== Kw ? Kw : 1,
              taught: uw,
              taughtName: uw ? aw([uw])[uw] : null,
              tier: null !== (tw = ww.baf2MachineTier) && void 0 !== tw ? tw : null,
              input: null !== (ew = ww.baf2MachineInput) && void 0 !== ew ? ew : null,
              inertCoupler: null !== (hw = ww.baf2MachineInertCoupler) && void 0 !== hw ? hw : null,
              inputShort: null !== (Ww = ww.baf2MachineInputShort) && void 0 !== Ww ? Ww : null,
              field: null !== (nw = ww.baf2MachineField) && void 0 !== nw ? nw : null,
              noSeeds: !0 === ww.baf2MachineNoSeeds,
              fuelFed: !0 === ww.baf2MachineFuelFed,
              fuelFeeds: !0 === ww.baf2MachineFuelFeeds,
              coreFull: !0 === ww.baf2MachineCoreFull,
              waterUnpowered: !0 === ww.baf2MachineWaterUnpowered,
              powerShort: !0 === ww.baf2MachinePowerShort,
              powerWait: !0 === ww.baf2MachinePowerWait,
              reactorPowered: !0 === ww.baf2MachineReactorPowered,
              fuelLeftMs: null !== (sw = ww.baf2MachineFuelLeftMs) && void 0 !== sw ? sw : null,
              burning: null !== (Aw = ww.baf2MachineBurning) && void 0 !== Aw ? Aw : null,
              fuelKeep: null !== (Hw = ww.baf2MachineFuelKeep) && void 0 !== Hw ? Hw : null,
              water: null !== (Mw = ww.baf2MachineWater) && void 0 !== Mw ? Mw : null,
              farm: null !== (mw = ww.baf2MachineFarm) && void 0 !== mw ? mw : null,
              cryo: null !== (fw = ww.baf2MachineCryo) && void 0 !== fw ? fw : null
            })
          } else if ("baf2StationOpen" === ww) {
            const ww = Pw.baf2Station;
            nP.consumeServerOpen(ww, performance.now()) || Bg(Zw, uw, ww, lw)
          } else if ("baf2Power" === ww) {
            const ww = Pw;
            iw.set(ww), ww.baf2PowerOpen && (MP({
              kind: "power"
            }), (0, DD.K)())
          } else if (ww === jP.v) {
            const ww = Pw;
            xw.set(ww), ww.baf2WaterOpen && (MP({
              kind: "water"
            }), (0, DD.K)())
          } else if ("baf2RxPlans" === ww) {
            var Bw, zw, Sw;
            const ww = Pw;
            Gw.oe(ww);
            const Uw = new Set(ww.baf2RxPlanList.map((ww => {
              let [Pw, Uw, Fw] = ww;
              return `${Pw},${Uw},${Fw}`
            })));
            rw.retain(Uw);
            const Fw = null === (Bw = pw.get()) || void 0 === Bw ? void 0 : Bw.kind,
              Dw = "reactor" === Fw ? null === (zw = yw.get()) || void 0 === zw ? void 0 : zw.status.baf2RxAt : "battery" === Fw ? null === (Sw = Tw.get()) || void 0 === Sw ? void 0 : Sw.status.baf2BatAt : void 0;
            Dw && fP.has(Dw.join(",")) && !Uw.has(Dw.join(",")) && mP(), fP = Uw
          } else if ("baf2RxStatus" === ww) {
            const ww = Pw;
            yw.set(ww), ww.baf2RxOpen && (MP({
              kind: "reactor"
            }), (0, DD.K)())
          } else if ("baf2BatStatus" === ww) {
            const ww = Pw;
            Tw.set(ww), ww.baf2BatOpen && (MP({
              kind: "battery"
            }), (0, DD.K)())
          } else if ("baf2RxAlarm" === ww) rw.oe(Pw);
          else if ("baf2Bomb" === ww) bw.oe(Pw, Zw.getPositionView(uw));
          else if ("baf2Fallout" === ww) PP.oe(Pw);
          else if ("baf2ColBeams" === ww) FP.onBeams(Pw);
          else if ("baf2ColStatus" === ww) {
            const ww = Pw;
            var vw, Cw;
            if (FP.onStatus(ww), ww.baf2ColOpen) FP.onOpen(null !== (vw = null === (Cw = Zw.oR(uw)) || void 0 === Cw ? void 0 : Cw.name) && void 0 !== vw ? vw : null), MP({
              kind: "collider"
            }), (0, DD.K)()
          } else if ("baf2Terminal" === ww) {
            const ww = Pw;
            var Rw;
            if (kw.apply(ww)) ww.baf2TermReset && (MP({
              kind: "terminal"
            }), (0, DD.K)());
            else "terminal" === (null === (Rw = pw.get()) || void 0 === Rw ? void 0 : Rw.kind) && (pw.set(null), (0, DD.o)())
          } else if ("baf2Core" === ww) {
            var Ow;
            const ww = Pw;
            if (ow(!0 === ww.baf2CoreNuclear), function(ww, Pw) {
                return "core" === (null === ww || void 0 === ww ? void 0 : ww.kind) && Pw.baf2CoreTier > ww.core.message.baf2CoreTier
              }(pw.get(), ww)) return void(0, DD.o)();
            if (ww.baf2CoreRefresh && "core" !== (null === (Ow = pw.get()) || void 0 === Ow ? void 0 : Ow.kind)) return;
            MP({
              kind: "core",
              core: Rg(ww, aw)
            }), ww.baf2CoreRefresh || (0, DD.K)()
          } else if ("baf2WrenchUndo" === ww) {
            const {
              baf2WrenchPos: ww,
              baf2WrenchBlock: Uw
            } = Pw;
            Zw.Qe(ww[0], ww[1], ww[2], Uw)
          } else if ("baf2Toast" === ww) {
            const ww = Pw;
            Jw.heard(performance.now(), ww.baf2ToastMs), dw.show(ww)
          } else if ("baf2Area" === ww) qw.arrive(Pw, null !== pw.get());
          else if ("baf2Quest" === ww) {
            const ww = Pw;
            ow(!0 === ww.baf2QuestNuclear), lw.set(ww, function(ww, Pw) {
              var Uw, Fw, Dw, uw, jw;
              const pw = [];
              for (const [, , Kw, , , , , , tw, ew] of ww.baf2QuestSteps) null !== Kw && pw.push(Kw), pw.push(...null !== tw && void 0 !== tw ? tw : [], ...null !== ew && void 0 !== ew ? ew : []);
              ww.baf2QuestReward && pw.push(ww.baf2QuestReward);
              const ow = null === (Uw = ww.baf2QuestSide) || void 0 === Uw ? void 0 : Uw[2][2];
              ow && pw.push(ow), pw.push(...null !== (Fw = null === (Dw = ww.baf2QuestSide) || void 0 === Dw ? void 0 : Dw[2][8]) && void 0 !== Fw ? Fw : [], ...null !== (uw = null === (jw = ww.baf2QuestSide) || void 0 === jw ? void 0 : jw[2][9]) && void 0 !== uw ? uw : []);
              for (const [Kw] of null !== (Lw = ww.baf2QuestAlso) && void 0 !== Lw ? Lw : []) {
                var Lw;
                pw.push(Kw)
              }
              return Pw(pw)
            }(ww, aw)), Sg(ww.baf2QuestTier)
          } else if ("baf2Route" === ww) ! function(ww, Pw) {
            let {
              baf2RouteCells: Uw,
              baf2RouteInto: Fw
            } = Pw;
            0 !== Uw.length && Fw ? ww.setRouteChevrons({
              cells: Uw.map(((ww, Pw) => {
                const [Dw, , uw] = function(ww, Pw, Uw) {
                  const Fw = Uw + 1 < ww.length ? ww[Uw + 1] : Pw;
                  return [Fw[0] - ww[Uw][0], 0, Fw[2] - ww[Uw][2]]
                }(Uw, Fw, Pw);
                return {
                  pos: ww,
                  way: [Dw, uw]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : ww.setRouteChevrons(null)
          }(Zw, Pw);
          else if ("baf2QuestBook" === ww) lw.setBook(Pw);
          else if ("baf2Stalls" === ww) Qw.set(Pw.baf2StallCells);
          else if (ww === jU.m) Ew.onMoves(Pw);
          else if (ww === jU.i) Ew.onLines(Pw);
          else if ("baf2Labels" === ww) Yw.oe(Pw);
          else if ("baf2DropMap" === ww) MP({
            kind: "dropMap",
            dropMap: Pw
          }), (0, DD.K)();
          else if ("baf2Islands" === ww) {
            var Vw, Iw;
            const ww = Pw;
            if (gw.syncIslandEdits(ww.baf2IslandsAnswered), !ww.baf2IslandsOpen && "islands" !== (null === (Vw = pw.get()) || void 0 === Vw ? void 0 : Vw.kind)) return;
            if (ww.baf2IslandsOpen) {
              var Xw, Nw;
              const Pw = pD.b.stack(),
                Uw = "other" !== (tP = {
                  askedAtMs: aP,
                  reaskedAtMs: AP,
                  nowMs: Date.now(),
                  panel: null !== (Xw = null === (Nw = pw.get()) || void 0 === Nw ? void 0 : Nw.kind) && void 0 !== Xw ? Xw : null,
                  inGameMenu: (0, oD.n)(Pw),
                  everythingMenu: (0, oD.i)(Pw, UU.p.SHOP) ? "shop" : (0, oD.f)(Pw) ? "other" : null,
                  focusInvite: void 0 !== ww.baf2IslandsFocusInvite
                }).everythingMenu && (!!tP.focusInvite || "islands" === tP.panel && "clientGame" === tP.inGameMenu || !(tP.nowMs - tP.reaskedAtMs < AD.b) && (tP.nowMs - tP.askedAtMs < AD.b ? "core" === tP.panel && "clientGame" === tP.inGameMenu && null === tP.everythingMenu : "shop" === tP.everythingMenu || null === tP.inGameMenu));
              if (aP = -1 / 0, AP = -1 / 0, !Uw) return void HP()
            }
            const Uw = (pP = ww.baf2IslandsOpen, oP = "islands" === (null === (Iw = pw.get()) || void 0 === Iw ? void 0 : Iw.kind), LP = lP, KP = Date.now(), pP && !oP && KP - LP < AD.b);
            var wP;
            if (MP({
                kind: "islands",
                islands: ww,
                arrivedAtMs: Date.now(),
                backToCore: tL(pw.get())
              }), Uw && (lP = -1 / 0, AP = Date.now(), gw.send(UP, {
                baf2IslandsAction: "open"
              })), ww.baf2IslandsOpen) "clientGame" !== (null === (wP = pD.b.topDialog()) || void 0 === wP ? void 0 : wP.menu) && (0, jD.i)(), (0, DD.K)()
          } else if ("baf2CoopTransfer" === ww) {
            var DP;
            const ww = Pw;
            ww.baf2TransferOn ? (MP({
              kind: "transfer",
              transfer: ww,
              arrivedAtMs: Date.now()
            }), (0, DD.K)()) : "transfer" === (null === (DP = pw.get()) || void 0 === DP ? void 0 : DP.kind) && (0, DD.o)()
          } else if ("baf2IslandLeft" === ww) {
            var uP;
            qw.dropHeld(), null !== pw.get() && mP(), "inventory" === (null === (uP = pD.b.topDialog()) || void 0 === uP ? void 0 : uP.menu) && (0, jD.i)()
          } else "baf2Arc" === ww ? QP.oe(Zw, Pw) : "baf2Blade" === ww ? hP.onBlade(Zw, Pw) : "baf2JetFlame" === ww ? EP.oe(Zw, Pw) : "baf2GearPower" === ww && ZP.oe(Pw);
          var pP, oP, LP, KP, tP
        }
      };
      return zP
    }
  },
  66400: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      e: () => pw
    });
    var Fw = Uw(472),
      Dw = Uw(38707),
      uw = Uw(6183);

    function jw(ww) {
      const Pw = (0, uw.d)(ww);
      return (0, Fw.Xb)(ww, void 0 === Pw ? void 0 : (0, Dw.displayNameOf)(Pw))
    }

    function pw(ww, Pw) {
      return ww(jw(Pw))
    }
  },
  66426: (ww, Pw, Uw) => {
    function Fw(ww, Pw, Uw) {
      const Fw = new Set,
        Dw = new ResizeObserver(Uw),
        uw = () => {
          const Pw = new Set(document.querySelectorAll(ww));
          let uw = !1;
          for (const ww of Fw) Pw.has(ww) || (Dw.unobserve(ww), Fw.delete(ww), uw = !0);
          for (const ww of Pw) Fw.has(ww) || (Dw.observe(ww), jw.observe(ww, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Fw.add(ww));
          uw && Uw()
        },
        jw = new MutationObserver((Pw => {
          Pw.some((ww => "attributes" === ww.type)) && Uw(), Pw.some((Pw => function(ww, Pw, Uw) {
            if ("childList" !== ww.type) return !1;
            for (const Fw of ww.addedNodes)
              if (Fw instanceof Element && (Fw.matches(Pw) || Fw.querySelector(Pw))) return !0;
            for (const Fw of ww.removedNodes)
              if (Fw instanceof Element)
                for (const ww of Uw)
                  if (Fw.contains(ww)) return !0;
            return !1
          }(Pw, ww, Fw))) && uw()
        }));
      jw.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const pw of Pw) Dw.observe(pw);
      return window.addEventListener("resize", Uw), uw(), Uw(), () => {
        Dw.disconnect(), jw.disconnect(), window.removeEventListener("resize", Uw)
      }
    }
    Uw.d(Pw, {
      c: () => Fw
    })
  },
  66403: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      f: () => pw,
      i: () => jw
    });
    var Fw = Uw(1185);
    const Dw = "(max-height: 420px), (max-width: 650px)";

    function uw() {
      return (0, Fw.d)(Dw)
    }

    function jw(ww) {
      return (0, Fw.j)(Dw, ww)
    }

    function pw() {
      return (0, Fw.h)(Dw)
    }
  },
  45566: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => hw
    });
    var Fw = Uw(958),
      Dw = Uw(45352);
    const uw = 1.2,
      jw = {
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
        Lt: .5,
        iFw: !1
      },
      pw = {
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
        Lt: .5,
        iFw: !1
      },
      ow = {
        physicsBodyDimensions: {
          width: Fw.h.UQ,
          height: Fw.h.FQ
        },
        hitBoxDimensions: {
          width: Fw.h.UQ + .4,
          height: Fw.h.FQ + .6
        },
        eyeHeight: Fw.h.FQ * Fw.h.playerEyeToHeightRatio,
        rideHeight: Fw.h.FQ - .3,
        Lt: .5,
        iFw: !1
      },
      Lw = {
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
        Lt: .5,
        iFw: !1
      },
      Kw = {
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
        Lt: .5,
        iFw: !1
      },
      tw = {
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
        Lt: .5,
        iFw: !1
      },
      ew = {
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
        Lt: .5,
        iFw: !1
      },
      Qw = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Fw.h.UQ,
            height: Fw.h.FQ
          },
          hitBoxDimensions: {
            width: Fw.h.UQ + .4,
            height: Fw.h.FQ + .6
          },
          eyeHeight: Fw.h.FQ * Fw.h.playerEyeToHeightRatio,
          rideHeight: Fw.h.FQ - .1,
          Lt: Dw.e.Lt,
          iFw: !0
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
        },
        Camel: {
          modelScale: uw,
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
        },
        "Cave Golem": jw,
        "Draugr Zombie": {
          ...ow,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": ow,
        "Frost Golem": jw,
        "Frost Zombie": {
          ...ow,
          defaultPose: "zombie"
        },
        "Frost Skeleton": ow,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Fw.h.UQ,
            height: Fw.h.FQ
          },
          hitBoxDimensions: {
            width: Fw.h.UQ + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Lt: .5,
          iFw: !1
        },
        Wolf: Lw,
        Bear: Kw,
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
          Lt: .5,
          iFw: !1
        },
        Stag: tw,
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
          Lt: .5,
          iFw: !1
        },
        Gorilla: ew,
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
          Lt: .5,
          iFw: !1
        },
        "Draugr Huntress": ow,
        "Magma Golem": jw,
        "Spirit Golem": jw,
        "Spirit Wolf": Lw,
        "Spirit Bear": Kw,
        "Spirit Stag": tw,
        "Spirit Gorilla": ew,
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Fw.h.UQ,
            height: Fw.h.FQ
          },
          hitBoxDimensions: {
            width: Fw.h.UQ + .4,
            height: Fw.h.FQ + .6
          },
          eyeHeight: Fw.h.FQ * Fw.h.playerEyeToHeightRatio,
          rideHeight: Fw.h.FQ - .1,
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Fw.h.UQ,
            height: Fw.h.FQ
          },
          hitBoxDimensions: {
            width: Fw.h.UQ + .4,
            height: Fw.h.FQ + .6
          },
          eyeHeight: Fw.h.FQ * Fw.h.playerEyeToHeightRatio,
          rideHeight: Fw.h.FQ - .1,
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
        },
        Zombie: {
          ...ow,
          defaultPose: "zombie"
        },
        Skeleton: ow,
        Mummy: {
          ...ow,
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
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
          Lt: .5,
          iFw: !1
        },
        "Iron Guardian": pw,
        "Gold Guardian": pw,
        "Diamond Guardian": pw,
        "Moonstone Guardian": pw,
        "Iron Goofy Golem": pw,
        "Gold Goofy Golem": pw,
        "Diamond Goofy Golem": pw,
        "Moonstone Goofy Golem": pw,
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
          Lt: .5,
          iFw: !1
        }
      };

    function hw(ww) {
      return Qw[ww]
    }
  },
  45532: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      C: () => aw,
      F: () => sw,
      I: () => ew,
      K: () => Ew,
      N: () => gw,
      P: () => Dw,
      d: () => Kw,
      f: () => ow,
      h: () => nw,
      i: () => Lw,
      l: () => pw,
      o: () => jw,
      p: () => uw,
      s: () => Qw,
      v: () => Aw,
      y: () => lw
    });
    var Fw = Uw(12897);

    function Dw(ww) {
      return Math.floor(ww).toLocaleString("en-US")
    }
    const uw = 2e3,
      jw = .005,
      pw = .001,
      ow = 2,
      Lw = "Fluid Tank",
      Kw = "Coolant Mixer",
      tw = 144;

    function ew(ww) {
      const Pw = ww.split("|")[0];
      return (0, Fw.j)(Pw) ? Pw === Fw.b ? "cryo" : "water" : null
    }
    const Qw = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      hw = 63;

    function Ew(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Uw = Pw ? function(ww, Pw, Uw) {
        const Fw = Qw.findIndex((Fw => {
          let [Dw, uw, jw] = Fw;
          return Dw === ww && uw === Pw && jw === Uw
        }));
        return Fw < 0 ? 0 : 1 << Fw
      }(Pw[0], Pw[1], Pw[2]) : 0;
      return "maker" === ww ? {
        kind: ww,
        faces: Uw
      } : "user" === ww ? {
        kind: ww,
        faces: hw & ~Uw
      } : {
        kind: ww,
        faces: hw
      }
    }

    function Zw(ww) {
      return "pipe" === ww || "tank" === ww || "maker" === ww
    }

    function gw(ww, Pw, Uw) {
      return 0 !== (ww.faces & 1 << Uw) && 0 !== (Pw.faces & 1 << (1 ^ Uw)) && (Zw(ww.kind) || Zw(Pw.kind))
    }
    const Ww = (ww, Pw, Uw, Fw) => ({
        input: ww,
        inputAmount: Fw,
        output: Pw,
        outputAmount: Uw
      }),
      nw = {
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
          recipes: [Ww("Uranium Grit", "Uranium Pellet", 1, 12), Ww("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Ww("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: tw,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function sw(ww, Pw) {
      return 1e3 * (null !== Pw && void 0 !== Pw ? Pw : 0) / ww.opMs
    }

    function aw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Uw = sw(nw["Coolant Mixer"], tw) * Pw;
      return ww <= 0 ? 0 : Math.ceil(ww / Uw - 1e-9)
    }
    const Aw = "baf2Water",
      lw = "baf2WaterRequest"
  },
  42622: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = {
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
  45526: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Hw,
      f: () => sw,
      i: () => nw
    });
    var Fw = Uw(12813),
      Dw = Uw(12837),
      uw = Uw(12897),
      jw = Uw(45532),
      pw = Uw(12887);
    const ow = (0, jw.K)("pipe"),
      Lw = (0, jw.K)("tank"),
      Kw = (0, jw.K)("port"),
      tw = "Reactor Port";

    function ew(ww, Pw, Uw) {
      const Fw = new Set([uw.e, uw.b, tw, ...Pw, ...Uw, ...ww ? [jw.i] : []]);
      return {
        makers: new Set(Pw),
        roots: Fw
      }
    }
    const Qw = {
        water: ew(!0, ["Condenser"], ["Centrifuge", "Synthesizer", jw.d]),
        cryo: ew(!1, [jw.d], [])
      },
      hw = new Set([...Qw.water.roots, ...Qw.cryo.roots]),
      Ew = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Zw = Dw.f.map((ww => Ew[ww])),
      gw = Zw.map((ww => {
        let [Pw, Uw, Fw] = ww;
        return jw.s.findIndex((ww => {
          let [Dw, uw, jw] = ww;
          return Dw === Pw && uw === Uw && jw === Fw
        }))
      }));

    function Ww(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Uw = Fw.h[ww],
        Dw = null === Uw || void 0 === Uw ? void 0 : Uw.meta.rootName,
        ew = Qw[Pw];
      if (!Dw || !ew.roots.has(Dw)) return null;
      if ((0, uw.j)(Dw)) return (0, jw.I)(Uw.name) === Pw ? ow : null;
      if (Dw === jw.i) return Lw;
      if (Dw === tw) return Uw.name.endsWith("|Water") ? Kw : null;
      const [hw, Ew] = pw.g[(Uw.meta.rot || 1) - 1];
      return (0, jw.K)(ew.makers.has(Dw) ? "maker" : "user", [-hw, 0, -Ew])
    }

    function nw(ww, Pw, Uw, Dw) {
      let uw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: pw
      } = Qw[uw];
      return Zw.some(((Lw, Kw) => {
        var tw, ew;
        let [Qw, hw, Ew] = Lw;
        const Zw = ww(Pw + Qw, Uw + hw, Dw + Ew),
          nw = Ww(Zw, uw);
        return null !== nw && pw.has(null !== (tw = null === (ew = Fw.h[Zw]) || void 0 === ew ? void 0 : ew.meta.rootName) && void 0 !== tw ? tw : "") && !(0, jw.N)(ow, nw, gw[Kw])
      }))
    }

    function sw(ww) {
      const Pw = Fw.h[ww];
      return Pw ? (0, jw.I)(Pw.name) : null
    }
    let aw = null;

    function Aw(ww) {
      if (!aw) {
        aw = new Map;
        for (const ww of ["water", "cryo"])
          for (let Pw = 0; Pw < 64; Pw++)
            for (const Uw of [!1, !0]) aw.set((0, uw.k)(ww, Pw, Uw), {
              pe: ww,
              mask: Pw,
              full: Uw
            })
      }
      return aw.get(ww)
    }
    const lw = new Map(Array.from({
      length: uw.g + 1
    }, ((ww, Pw) => [(0, uw.n)(Pw), Pw])));

    function dw(ww, Pw, Uw, Dw, uw, jw) {
      return Zw.some(((pw, ow) => {
        var Lw, Kw, tw;
        let [ew, Qw, hw] = pw;
        if (0 === (jw >> ow & 1)) return !1;
        const Ew = null !== (Lw = null === (Kw = Fw.h[ww(Pw + ew, Uw + Qw, Dw + hw)]) || void 0 === Kw ? void 0 : Kw.name) && void 0 !== Lw ? Lw : "",
          Zw = Aw(Ew);
        return Zw ? Zw.pe === uw && Zw.full : (null !== (tw = function(ww) {
          var Pw;
          return null !== (Pw = lw.get(ww)) && void 0 !== Pw ? Pw : null
        }(Ew)) && void 0 !== tw ? tw : 0) > 0
      }))
    }
    class Hw {
      constructor() {
        this.reshapeOffsets = Zw
      }
      handles(ww) {
        return null !== sw(ww)
      }
      affects(ww) {
        var Pw, Uw;
        return hw.has(null !== (Pw = null === (Uw = Fw.h[ww]) || void 0 === Uw ? void 0 : Uw.meta.rootName) && void 0 !== Pw ? Pw : "")
      }
      placedBy(ww) {
        var Pw;
        return (null === (Pw = Fw.h[ww]) || void 0 === Pw ? void 0 : Pw.meta.rootName) === uw.b ? uw.e : null
      }
      shape(ww, Pw, Uw, Dw, pw, Lw) {
        var Kw, tw, ew;
        const Qw = null !== (Kw = null === (tw = Fw.h[pw]) || void 0 === tw ? void 0 : tw.name) && void 0 !== Kw ? Kw : "",
          hw = Lw || Qw !== uw.e ? null !== (ew = (0, jw.I)(Qw)) && void 0 !== ew ? ew : "water" : function(ww, Pw, Uw, Fw) {
            return Zw.some(((Dw, uw) => {
              let [pw, Lw, Kw] = Dw;
              const tw = Ww(ww(Pw + pw, Uw + Lw, Fw + Kw), "cryo");
              return null !== tw && "port" !== tw.kind && (0, jw.N)(ow, tw, gw[uw])
            })) ? "cryo" : "water"
          }(ww, Pw, Uw, Dw),
          Ew = function(ww, Pw, Uw, Fw) {
            let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              uw = 0;
            return Zw.forEach(((pw, Lw) => {
              let [Kw, tw, ew] = pw;
              const Qw = Ww(ww(Pw + Kw, Uw + tw, Fw + ew), Dw);
              Qw && (0, jw.N)(ow, Qw, gw[Lw]) && (uw |= 1 << Lw)
            })), uw
          }(ww, Pw, Uw, Dw, hw),
          nw = Lw ? function(ww) {
            var Pw;
            return !0 === (null === (Pw = Aw(ww)) || void 0 === Pw ? void 0 : Pw.full)
          }(Qw) : dw(ww, Pw, Uw, Dw, hw, Ew);
        return (0, Fw.k)((0, uw.k)(hw, Ew, nw))
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);