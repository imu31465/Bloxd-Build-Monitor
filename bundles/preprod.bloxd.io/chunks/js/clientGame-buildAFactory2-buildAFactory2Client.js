export const id = 12;
export const ids = [12];
export const modules = {
  40108: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk,
      d: () => Tk
    });
    const Xk = new Map;

    function Sk(kk) {
      var ek;
      return null === kk ? null : null !== (ek = Xk.get(kk)) && void 0 !== ek ? ek : null
    }

    function Tk(kk, ek) {
      return Xk.set(kk, ek), () => {
        Xk.get(kk) === ek && Xk.delete(kk)
      }
    }
  },
  66373: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk
    });
    var Xk = Ck(46025);
    const Sk = [0, 0, 0];
    class Tk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk;
        this.pool = kk, this.origin = ek, this.count = 0, this.free = []
      }
      take() {
        var kk;
        const ek = null !== (kk = this.free.pop()) && void 0 !== kk ? kk : this.count++;
        return ek >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, ek + 1)), this.hide(ek), ek
      }
      release(kk) {
        this.hide(kk), this.free.push(kk)
      }
      write(kk, ek, Ck, Sk) {
        const {
          records: Tk
        } = this.pool, {
          origin: wk
        } = this, ik = kk * Xk.b;
        Tk[ik] = ek - wk[0], Tk[ik + 1] = Ck - wk[1], Tk[ik + 2] = Sk - wk[2], Tk[ik + Xk.e] = 0, this.pool.markDirty(kk)
      }
      hide(kk) {
        this.pool.records[kk * Xk.b + Xk.e] = 1, this.pool.markDirty(kk)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class wk {
      constructor(kk, ek, Ck) {
        this.api = kk, this.model = ek, this.initialCapacity = Ck, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(kk) {
        let ek = this.kinds.get(kk);
        if (void 0 === ek) {
          const Ck = this.api.createInstancePool({
            ...this.model,
            item: kk
          }, this.initialCapacity);
          null === Ck || void 0 === Ck || Ck.setOrigin(this.origin[0], this.origin[1], this.origin[2]), ek = Ck && new Tk(Ck, this.origin), this.kinds.set(kk, ek)
        }
        return ek
      }
      follow(kk) {
        const {
          origin: ek
        } = this;
        if (Math.abs(kk[0] - ek[0]) <= 512 && Math.abs(kk[1] - ek[1]) <= 512 && Math.abs(kk[2] - ek[2]) <= 512) return !1;
        ek[0] = Math.floor(kk[0]), ek[1] = Math.floor(kk[1]), ek[2] = Math.floor(kk[2]);
        for (const Ck of this.kinds.values()) null === Ck || void 0 === Ck || Ck.pool.setOrigin(ek[0], ek[1], ek[2]);
        return !0
      }
      commit() {
        for (const kk of this.kinds.values()) null === kk || void 0 === kk || kk.commit()
      }
      dispose() {
        for (const kk of this.kinds.values()) null === kk || void 0 === kk || kk.dispose();
        this.kinds.clear()
      }
    }
  },
  66331: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => NP
    });
    var Xk = Ck(62);
    const Sk = [{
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
      Tk = 10;
    let wk = !0;

    function ik() {
      return wk
    }

    function Gk(kk) {
      wk = kk
    }
    const Vk = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Yk() {
      return wk ? Sk.length : Tk
    }

    function dk(kk) {
      var ek, Ck;
      return null !== (ek = null === (Ck = Sk[kk - 1]) || void 0 === Ck ? void 0 : Ck.reactorTier) && void 0 !== ek ? ek : 0
    }

    function uk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dk(kk) > 0;
      return Ck && !wk ? "hidden" : kk <= ek ? "open" : Ck ? ek < 5 ? "hidden" : ek < Tk ? "teaser" : "locked" : "locked"
    }

    function Kk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: Xk,
        n: Sk
      } = Pk(kk);
      return {
        key: ek[Xk],
        params: {
          [Xk]: Ck ? String(Sk) : Sk
        }
      }
    }
    const Qk = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function Jk(kk, ek) {
      return dk(kk) > 0 && ek < Tk
    }

    function Pk(kk) {
      const ek = dk(kk);
      if (ek > 0) return {
        kind: "atomic",
        n: ek,
        short: `A${ek}`
      };
      const Ck = function(kk) {
        return kk >= 6 && kk <= 10 ? kk - 6 + 1 : 0
      }(kk);
      return Ck > 0 ? {
        kind: "stage",
        n: Ck,
        short: `S${Ck}`
      } : {
        kind: "tier",
        n: kk,
        short: String(kk)
      }
    }

    function xk(kk) {
      return Sk[Math.max(1, Math.min(kk, Sk.length)) - 1]
    }

    function ck(kk, ek) {
      return kk < ek ? function(kk) {
        var ek;
        return null !== (ek = Sk[kk]) && void 0 !== ek ? ek : null
      }(kk) : null
    }
    const Ak = "baf2CoreRequest";

    function yk(kk) {
      var ek;
      return null !== (ek = kk.baf2CoreOpen) && void 0 !== ek ? ek : Tk
    }
    const Uk = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Rk(kk) {
      return Uk.includes(kk)
    }
    const lk = (kk, ek) => ek.map((ek => [ek, [kk]])),
      pk = Object.fromEntries([...lk("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...lk("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...lk("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...lk("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...lk("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...lk("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...lk("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...lk("Parts Bench", ["Focus Lens"]), ...lk("Machine Bench", ["Laser", "Collider"]), ...lk("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...lk("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...lk("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...lk("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...lk("Tool Bench", ["Mob Cage"]), ...lk("Tool Bench", ["Pocket Terminal"]), ...lk("Tool Bench", ["Comet Beacon"]), ...lk("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function nk(kk) {
      var ek;
      return null !== (ek = pk[kk]) && void 0 !== ek ? ek : ["Workbench"]
    }

    function fk(kk) {
      return nk(kk)[0]
    }
    Sk.slice(1).map(((kk, ek) => `Core Tier ${ek+2}`));
    var Zk = Ck(10567);
    const ak = ["on", "hud", "off"];

    function qk(kk) {
      return "on" === kk
    }
    const bk = "baf2RxRequest";

    function rk(kk, ek) {
      for (var Ck = arguments.length, Xk = new Array(Ck > 2 ? Ck - 2 : 0), Sk = 2; Sk < Ck; Sk++) Xk[Sk - 2] = arguments[Sk];
      return {
        baf2RxAt: [kk[0], kk[1], kk[2]],
        baf2RxVerb: ek,
        baf2RxArgs: Xk
      }
    }
    const Mk = 2,
      jk = 4,
      Lk = 8,
      zk = 16,
      hk = 32,
      Dk = 64,
      Ek = 128,
      sk = 256,
      Ik = 512;
    var tk = Ck(156);
    const Wk = "Mob Farm",
      Hk = {
        Pig: 1,
        Cow: 1,
        Sheep: 1,
        Deer: 1,
        Stag: 1,
        "Draugr Zombie": 2,
        "Draugr Skeleton": 2,
        "Draugr Huntress": 2,
        "Cave Golem": 3,
        "Magma Golem": 3
      },
      vk = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      mk = {
        1: 20,
        2: 60,
        3: 120
      },
      Ok = "Caged ",
      gk = " Spawner Block";

    function Nk(kk) {
      return `lifeform:${(0,tk.rd)(kk)}`
    }

    function Bk(kk) {
      if (!kk) return null;
      if (kk.startsWith(Ok)) {
        const ek = kk.slice(6);
        return vk.includes(ek) ? ek : null
      }
      if (kk.endsWith(gk)) {
        const ek = kk.slice(0, -14);
        return void 0 !== Hk[ek] ? ek : null
      }
      return null
    }

    function Fk(kk) {
      return !0 === kk.mobFarm
    }

    function ke(kk, ek) {
      return mk[Hk[ek]] * kk.opMs / 1e3
    }
    const ee = new Map;
    const Ce = "baf2IslandsRequest",
      Xe = "baf2CoopRequest";

    function Se(kk) {
      const ek = Sk.findIndex((ek => ek.unlocks.includes(kk)));
      return ek < 0 ? 1 : ek + 1
    }

    function oe(kk) {
      return Math.floor(kk).toLocaleString("en-US")
    }
    var Te = Ck(66351);
    const we = "baf2TerminalRequest";

    function ie(kk, ek) {
      const Ck = "number" === typeof kk ? kk : "one" === kk ? 1 : "stack" === kk ? 99 : ek;
      return Math.min(ek, Ck)
    }
    const Ge = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Ve(kk) {
      return [0, 1, 2, 3].map((ek => 0 !== (kk & 1 << ek)))
    }

    function Ye(kk) {
      const ek = [];
      for (let Ck = 8; Ck + 2 < kk.length; Ck += 3) ek.push([kk[Ck], kk[Ck + 1], kk[Ck + 2]]);
      return {
        focus: [kk[0], kk[1], kk[2]],
        lasers: Ve(kk[3]),
        open: Ve(kk[4]),
        live: Ve(kk[5]),
        on: 1 === kk[6],
        state: Ge[kk[7]],
        blockers: ek
      }
    }
    const de = "baf2ColRequest",
      ue = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Ke = [{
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
    const Qe = "Biomass",
      Je = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function Pe(kk) {
      return {
        input: Qe,
        inputAmount: 1,
        output: kk,
        outputAmount: 1
      }
    }
    const xe = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      ce = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Ae = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      ye = function(kk, ek) {
        return {
          input: kk,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: ek,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      Ue = function(kk, ek) {
        return {
          ...ye(kk, ek, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      Re = ce.map((kk => Ue(kk, "Biomass", 2))),
      le = {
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
          recipes: [ye("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), ye("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), ye("Raw Gold", "Gold Grit", 2), ye("Messy Stone", "Sand"), ye("Gravel", "Sand"), ye("Raw Voltite", "Voltite Dust", 2), ye("Moonstone", "Moonstone Dust", 4), ye("Wheat Seeds", "Fertiliser"), ye("Raw Uranium", "Uranium Grit", 2), Ue("Mossy Messy Stone", "Sand"), ...Re],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [ye("Iron Grit", "Iron Bar"), ye("Copper Grit", "Copper Bar"), ye("Gold Grit", "Gold Bar"), ye("Raw Iron", "Iron Bar"), ye("Raw Copper", "Copper Bar"), ye("Raw Gold", "Gold Bar"), ye("Sand", "Glass"), ye("Messy Stone", "Stone"), ...tk.Cc.map((kk => ye(kk, "Charcoal", 1, 4))), ye("Wheat", "Bread", 1, 2), ...ce.map(((kk, ek) => Ue(kk, Ae[ek])))],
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
          recipes: [ye("Iron Bar", "Iron Plate"), ye("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [ye("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [ye("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [ye("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), ye("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), ye("Raw Gold", "Gold Grit", 3), ye("Raw Voltite", "Voltite Dust", 3), ye("Messy Stone", "Sand", 2), ye("Gravel", "Sand", 2), ye("Moonstone", "Moonstone Dust", 6), ye("Raw Uranium", "Uranium Grit", 3), Ue("Mossy Messy Stone", "Sand", 2), ...Re],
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
          table: ue
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [ye("Coal", "Diamond", 1, 24), ye("Voltite Dust", "Moonstone", 1, 12)],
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
        ...Te.f
      },
      pe = {
        Crusher: [ye("Spent Pellet", "Glow Dust"), ye("Wheat Seeds", "Biomass"), ye("Wheat", "Biomass"), ye("Dead Bush", "Biomass"), ye("Dusk Moss", "Biomass"), ye("Rotten Flesh", "Biomass"), ye("Bone", "Biomass", 2)],
        "Shatter Mill": [ye("Spent Pellet", "Glow Dust"), ye("Wheat Seeds", "Biomass"), ye("Wheat", "Biomass"), ye("Dead Bush", "Biomass"), ye("Dusk Moss", "Biomass"), ye("Rotten Flesh", "Biomass"), ye("Bone", "Biomass", 2), ...tk.Cc.map((kk => ye(kk, "Biomass")))],
        Smelter: [ye("Biomass", "Fertiliser", 2)],
        Press: [ye("Coal", "Graphite", 1, 4)]
      },
      ne = "Power Coupler",
      fe = "Advanced Coupler",
      Ze = "Nova Coupler",
      ae = [{
        item: ne,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: fe,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: Ze,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const qe = new Map;

    function be(kk) {
      var ek, Ck;
      return null !== (ek = null !== (Ck = kk.fuelSlot) && void 0 !== Ck ? Ck : kk.couplerSlot) && void 0 !== ek ? ek : null
    }

    function re(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!kk.couplable) throw new Error(`${kk.kind} takes no Power Coupler`);
      let Ck = qe.get(kk);
      Ck || (Ck = [], qe.set(kk, Ck));
      let Xk = Ck[ek];
      if (!Xk) {
        var Sk;
        const {
          divisor: Tk,
          powerPerS: wk
        } = ae[ek - 1], ik = kk.opMs / Tk, Gk = void 0 !== kk.fluidMade || void 0 !== kk.cryoMade ? kk.powerPerOp : wk * ik / 1e3;
        Xk = {
          ...kk,
          fuelSlot: null,
          couplerSlot: null !== (Sk = be(kk)) && void 0 !== Sk ? Sk : void 0,
          opMs: ik,
          powerPerOp: Gk,
          coupled: !0
        }, ek > 1 && (Xk = {
          ...Xk,
          couplerLevel: ek
        }), Ck[ek] = Xk
      }
      return Xk
    }
    const Me = new Map;
    const je = new Map;

    function Le(kk, ek) {
      if (null === ek || (Ck = ek, !Je.includes(Ck))) return kk;
      var Ck;
      let Xk = je.get(ek);
      return Xk || (Xk = {
        ...kk,
        recipes: [Pe(ek)]
      }, je.set(ek, Xk)), Xk
    }

    function ze(kk) {
      return !0 === kk.synth
    }
    const he = (kk, ek, Ck, Xk) => ({
        output: kk,
        outputAmount: ek,
        tier: Ck,
        inputs: Xk.map((kk => {
          let [ek, Ck] = kk;
          return {
            item: ek,
            amount: Ck
          }
        }))
      }),
      De = Object.fromEntries([he("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), he("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), he("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), he("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), he("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), he("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), he("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), he("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), he("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), he("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), he("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), he("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), he("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), he("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), he("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), he("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), he("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), he("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), he("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), he("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), he("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), he("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), he("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), he("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), he("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), he("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), he("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), he("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), he("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), he("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((kk => [kk.output, kk]))),
      Ee = new Map;

    function se(kk, ek) {
      let Ck = le[kk];
      if (ek.atomic && (Ck = function(kk) {
          const ek = pe[kk.kind];
          if (!ek) return kk;
          let Ck = Me.get(kk.kind);
          if (!Ck) {
            const Xk = new Set(ek.map((kk => kk.input))),
              Sk = kk.recipes.filter((kk => !Xk.has(kk.input)));
            Ck = {
              ...kk,
              recipes: [...Sk, ...ek]
            }, Me.set(kk.kind, Ck)
          }
          return Ck
        }(Ck)), Ck.synth) return Le(Ck, ek.taught);
      if (ek.coupled && Ck.couplable) return re(Ck, ek.level);
      const Xk = Ck.inputSlots && null !== ek.taught ? De[ek.taught] : void 0;
      if (!Xk) return Ck;
      const Sk = `${kk}|${Xk.output}`;
      let Tk = Ee.get(Sk);
      return Tk || (Tk = {
        ...Ck,
        bench: Xk
      }, Ee.set(Sk, Tk)), Tk
    }
    const Ie = ["Diamond", "Moonstone"];

    function te(kk) {
      return new Set(kk.flatMap((kk => kk.bonus ? [kk.output, kk.bonus.item] : [kk.output])).filter((kk => !Ie.includes(kk))))
    }
    const We = Object.values(le).flatMap((kk => kk.recipes));
    te(We.filter((kk => !0 !== kk.nuclear))), te([...We.filter((kk => !0 === kk.nuclear)), ...Object.values(pe).flat()]);

    function He(kk) {
      return null === kk.inputSlot && void 0 === kk.inputSlots && void 0 === kk.powerMade && void 0 === kk.fluidMade && !kk.treeCutter && void 0 === kk.table
    }

    function ve(kk) {
      return !0 === kk.treeCutter
    }
    const me = ["Voltite Cell"];

    function Oe(kk) {
      var ek, Ck;
      return null !== (ek = null === (Ck = kk.fuels) || void 0 === Ck ? void 0 : Ck.some((kk => me.includes(kk)))) && void 0 !== ek && ek
    }
    const ge = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(tk.Cc.map((kk => [kk, 8e3]))),
        ...Object.fromEntries(tk.Qc.map((kk => [kk, 2e3]))),
        "Voltite Cell": 12e4
      },
      Ne = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Be = {
        "Uranium Deposit": 4e3
      };

    function Fe(kk) {
      var ek;
      return null !== (ek = Object.keys(Ne).find((ek => Ne[ek] === kk))) && void 0 !== ek ? ek : null
    }

    function kC(kk) {
      return xe.includes(kk)
    }

    function eC(kk) {
      return !0 !== kk.nuclear || ik()
    }
    var CC = Ck(447);
    var XC = Ck(10639),
      SC = Ck(10573),
      oC = Ck(10648),
      TC = Ck(10635);
    const wC = "Reactor Controller",
      iC = "Reactor Port",
      GC = "Battery Cell",
      VC = ["fuel", "water", "waste"],
      YC = {
        fuel: iC,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      dC = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      uC = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      KC = "Reactor Frame",
      QC = "Reactor Glass",
      JC = {
        edge: [KC],
        cap: [QC, iC],
        wall: [QC, iC],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [wC]
      },
      PC = {
        edge: [GC],
        cap: [GC],
        wall: [GC],
        inside: [GC],
        ctrl: [GC]
      },
      xC = ["edge", "cap", "wall", "inside"],
      cC = ["Reactor Slag"];

    function AC(kk) {
      return cC.includes(yC(kk))
    }

    function yC(kk) {
      const ek = kk.indexOf("|");
      return ek < 0 ? kk : kk.slice(0, ek)
    }

    function UC(kk) {
      return yC(kk) === wC ? "reactor" : null
    }

    function RC(kk) {
      return yC(kk) !== iC ? null : kk.endsWith("|Water") ? "water" : kk.endsWith("|Waste") ? "waste" : "fuel"
    }

    function lC(kk) {
      const ek = RC(kk);
      return null === ek ? null : fC(YC[VC[(VC.indexOf(ek) + 1) % VC.length]], function(kk) {
        return kk.includes(pC)
      }(kk))
    }
    const pC = "|meta|rot1|Formed",
      nC = new Set([KC, QC, iC]);

    function fC(kk, ek) {
      var Ck;
      const Xk = yC(kk);
      if (!nC.has(Xk)) return kk;
      if (Xk !== iC) return ek ? Xk + pC : Xk;
      const Sk = null !== (Ck = RC(kk)) && void 0 !== Ck ? Ck : "fuel";
      return ek ? "fuel" === Sk ? Xk + pC : `${Xk}${pC}|${"water"===Sk?"Water":"Waste"}` : YC[Sk]
    }

    function ZC(kk, ek) {
      const Ck = mC(kk, ek);
      if ("Air" === Ck) return !1;
      const Xk = "reactor" === kk ? JC : PC;
      return xC.some((kk => Xk[kk].includes(Ck))) || "reactor" === kk && cC.includes(Ck)
    }

    function aC(kk) {
      return uC[kk]
    }

    function qC(kk) {
      var ek;
      return null !== (ek = dC[kk]) && void 0 !== ek ? ek : dC[1]
    }

    function bC(kk) {
      const [ek, , Ck] = qC(kk);
      return [Ck, 0, -ek]
    }

    function rC(kk, ek, Ck, Xk, Sk, Tk) {
      return {
        ctrl: [kk[0], kk[1], kk[2]],
        rot: dC[ek] ? ek : 1,
        w: Ck,
        h: Xk,
        d: Sk,
        cu: Tk[0],
        cv: Tk[1]
      }
    }

    function MC(kk, ek) {
      return "reactor" === kk ? [Math.floor((ek - 1) / 2), 0] : [0, 0]
    }

    function jC(kk, ek, Ck, Xk, Sk) {
      let Tk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk.rot;
      if (Ck === kk.w && Xk === kk.h && Sk === kk.d && Tk === kk.rot) return kk;
      const [wk] = MC(ek, kk.w);
      if (kk.cu === wk && kk.cv <= 1) return rC(kk.ctrl, Tk, Ck, Xk, Sk, MC(ek, Ck));
      const ik = (kk, ek) => Math.max(1, Math.min(ek, kk));
      return rC(kk.ctrl, Tk, Ck, Xk, Sk, [ik(kk.cu, Ck - 2), 0 === kk.cv ? 0 : ik(kk.cv, Xk - 2)])
    }
    const LC = 11,
      zC = 2 * LC + 1;
    new Uint8Array(zC * zC * zC);

    function hC(kk) {
      return kk.w * kk.h * kk.d
    }

    function DC(kk) {
      const ek = bC(kk.rot);
      return [kk.ctrl[0] - ek[0] * kk.cu, kk.ctrl[1] - kk.cv, kk.ctrl[2] - ek[2] * kk.cu]
    }

    function EC(kk) {
      return kk.cv * kk.d * kk.w + kk.cu
    }

    function sC(kk, ek) {
      const Ck = ek % kk.w,
        Xk = Math.floor(ek / kk.w) % kk.d;
      return [Ck, Math.floor(ek / (kk.w * kk.d)), Xk]
    }

    function IC(kk, ek) {
      const [Ck, Xk, Sk] = sC(kk, ek), Tk = DC(kk), wk = qC(kk.rot), ik = bC(kk.rot);
      return [Tk[0] + ik[0] * Ck - wk[0] * Sk, Tk[1] + Xk, Tk[2] + ik[2] * Ck - wk[2] * Sk]
    }

    function tC(kk, ek) {
      const Ck = DC(kk),
        Xk = qC(kk.rot),
        Sk = bC(kk.rot),
        Tk = ek[0] - Ck[0],
        wk = ek[2] - Ck[2],
        ik = Tk * Sk[0] + wk * Sk[2],
        Gk = -(Tk * Xk[0] + wk * Xk[2]),
        Vk = ek[1] - Ck[1];
      return ik < 0 || ik >= kk.w || Vk < 0 || Vk >= kk.h || Gk < 0 || Gk >= kk.d ? -1 : (Vk * kk.d + Gk) * kk.w + ik
    }

    function WC(kk, ek) {
      if (ek === EC(kk)) return "ctrl";
      const [Ck, Xk, Sk] = sC(kk, ek), Tk = 0 === Xk || Xk === kk.h - 1, wk = Number(0 === Ck || Ck === kk.w - 1) + Number(Tk) + Number(0 === Sk || Sk === kk.d - 1);
      return wk >= 2 ? "edge" : 1 === wk ? Tk ? "cap" : "wall" : "inside"
    }

    function HC(kk, ek) {
      const [Ck, Xk, Sk] = sC(kk, ek);
      return 0 === Ck || Ck === kk.w - 1 || 0 === Xk || Xk === kk.h - 1 || 0 === Sk || Sk === kk.d - 1 ? -1 : ((Xk - 1) * (kk.d - 2) + (Sk - 1)) * (kk.w - 2) + (Ck - 1)
    }

    function vC(kk, ek) {
      const Ck = kk.w - 2,
        Xk = kk.d - 2,
        Sk = ek % Ck + 1,
        Tk = Math.floor(ek / Ck) % Xk + 1;
      return ((Math.floor(ek / (Ck * Xk)) + 1) * kk.d + Tk) * kk.w + Sk
    }

    function mC(kk, ek) {
      const Ck = yC(ek);
      return "reactor" === kk && Ck === wC ? KC : Ck
    }

    function OC(kk, ek, Ck) {
      const Xk = "ctrl" === ek ? yC(Ck) : mC(kk, Ck);
      return ("reactor" === kk ? JC : PC)[ek].includes(Xk) ? "ok" : "Air" === Xk ? "missing" : ZC(kk, Ck) ? "wrong" : "blocked"
    }

    function gC(kk, ek) {
      return "battery" === kk ? GC : "inside" === ek ? null : function(kk, ek) {
        if ("inside" === ek || "ctrl" === ek || "battery" === kk) return null;
        return "edge" === ek ? KC : QC
      }(kk, ek)
    }
    const NC = {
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
      BC = "Collider",
      FC = "Laser",
      kX = "Star Alloy",
      eX = "Glow Dust",
      CX = [BC, "_Collider Focus"];

    function XX(kk) {
      return CX.indexOf(yC(kk))
    }

    function SX(kk) {
      return yC(kk) === FC
    }

    function oX(kk) {
      return [
        [kk[0], kk[1], kk[2]],
        [kk[0], kk[1] + 1, kk[2]]
      ]
    }
    const TX = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function wX(kk, ek, Ck) {
      const Xk = TX[ek];
      return [kk[0] + Xk[0] * Ck, kk[1], kk[2] + Xk[2] * Ck]
    }

    function iX(kk, ek) {
      if (ek[1] !== kk[1]) return null;
      const Ck = ek[0] - kk[0],
        Xk = ek[2] - kk[2];
      if (0 !== Ck === (0 !== Xk)) return null;
      const Sk = Math.abs(Ck + Xk);
      if (Sk > NC.LASER_D) return null;
      return {
        dir: Xk < 0 ? 0 : Ck > 0 ? 1 : Xk > 0 ? 2 : 3,
        ki: Sk
      }
    }

    function GX(kk, ek, Ck) {
      const Xk = ek => Math.abs(kk[0] - ek[0]) <= 1 && Math.abs(kk[1] - ek[1]) <= 1;
      return Xk(ek) || Xk(Ck)
    }

    function VX(kk, ek) {
      return function(kk, ek, Ck, Xk) {
        return [0, 1, 2, 3].map((Sk => {
          for (let Tk = 1; Tk <= NC.LASER_D; Tk++) {
            const wk = wX(kk, Sk, Tk);
            if (GX([wk[0], wk[2]], ek, Ck) || !Xk(wk)) return !1
          }
          return !0
        }))
      }(oX(kk)[1], ek.spawnXZ, ek.coreXZ, (kk => kk[1] >= XC.j && kk[1] < XC.j + XC.n && kk[0] >= ek.minXZ[0] && kk[0] <= ek.maxXZ[0] && kk[2] >= ek.minXZ[1] && kk[2] <= ek.maxXZ[1]))
    }
    const YX = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function dX(kk) {
      return Math.max(48 + 16 * kk, xk(kk).machineAllowance)
    }
    const uX = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function KX(kk) {
      const ek = kk.split("|")[0];
      return uX.includes(ek) ? "Solar Panel" : ek === oC.b ? "Fluid Pipe" : XX(ek) >= 0 ? "Collider" : (Ck = ek, YX.includes(Ck) ? ek : null);
      var Ck
    }
    const QX = "buildAFactory2Game:solarPanelDescription";
    const JX = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function PX(kk, ek) {
      var Ck;
      return null !== (Ck = JX.find((Ck => {
        var Xk;
        return (null !== (Xk = kk.level(Ck)) && void 0 !== Xk ? Xk : 0) >= ek
      }))) && void 0 !== Ck ? Ck : null
    }
    const xX = "buildAFactory2Game:";
    let cX = null;
    const AX = {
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
      yX = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      UX = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      RX = {
        "Loot Chest": `${xX}lookRuinChestName`
      };

    function lX(kk, ek) {
      var Ck, Xk, Sk;
      let Tk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ek;
      if ("Solar Panel" === KX(ek)) return {
        name: (0, tk.ud)(kk.displayName("Solar Panel")),
        detail: QX,
        detailItem: null
      };
      const wk = ek.endsWith(" Ore"),
        Gk = (cX ??= new Set([...Object.keys((0, SC.i)()), ...Object.keys((0, oC.r)())].map((kk => kk.split("|")[0]))), cX).has(ek),
        Vk = wk || Gk ? null : function(kk) {
          var ek;
          return kk.endsWith(" Log") && !kk.startsWith("Barkless ") ? "lookLog" : kk.endsWith(" Sapling") ? "lookSapling" : kk.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (ek = AX[kk]) && void 0 !== ek ? ek : null
        }(ek);
      if (!kk.isBlock(ek) || !wk && !Gk && null === Vk) return null;
      const Yk = null !== (Ck = RX[ek]) && void 0 !== Ck ? Ck : (0, tk.Mb)(ek, null !== (Xk = kk.displayName(Tk)) && void 0 !== Xk ? Xk : kk.displayName(ek));
      if (null !== Vk) return {
        name: Yk,
        detail: `${xX}${Vk}`,
        detailItem: null
      };
      const dk = null !== (Sk = yX[ek]) && void 0 !== Sk ? Sk : ik() ? UX[ek] : void 0;
      if (Gk && void 0 !== dk) return {
        name: Yk,
        detail: `${xX}${dk}`,
        detailItem: null
      };
      const uk = Ne[ek];
      if (void 0 !== uk) return {
        name: Yk,
        detail: `${xX}lookDeposit`,
        detailItem: (0, tk.Mb)(uk, kk.displayName(uk))
      };
      const Kk = kk.harvestLevel(ek);
      if (wk && "rock" === kk.harvestType(ek) && 0 !== Kk) {
        const ek = PX(kk, null !== Kk && void 0 !== Kk ? Kk : 0);
        if (ek === JX[0]) return {
          name: Yk,
          detail: `${xX}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== ek) return {
          name: Yk,
          detail: `${xX}lookPickaxe`,
          detailItem: (0, tk.Mb)(ek, kk.displayName(ek))
        }
      }
      return {
        name: Yk,
        detail: (0, tk.ud)(kk.description(ek)),
        detailItem: null
      }
    }

    function pX(kk) {
      return kk < XC.j - 24
    }
    const nX = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const fX = "Wrench",
      ZX = "Nova Wrench";

    function aX(kk) {
      return kk === fX || kk === ZX
    }
    const qX = [...XC.H, "Belt Lift", "Belt Drop"];
    const bX = ["Belt Lift", "Belt Drop"],
      rX = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function MX(kk) {
      return kk.split("|")[0]
    }

    function jX(kk) {
      const ek = /\|rot(\d)/.exec(kk);
      return ek ? Number(ek[1]) : 1
    }

    function LX(kk) {
      return kk % 4 + 1
    }

    function zX(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === ek && "" === Ck ? kk : `${kk}|meta|rot${ek}${Ck}`
    }

    function hX(kk) {
      return MX(kk) === XC.v ? (0, XC.N)(kk) ? "gateRight" : "gateLeft" : (0, XC.Q)(kk)
    }

    function DX(kk) {
      const ek = MX(kk),
        Ck = jX(kk);
      if (XC.H.includes(ek)) return (0, XC.J)(ek, LX(Ck), null);
      if (ek === XC.e) return (0, XC.W)(LX(Ck), (0, XC.P)(kk));
      if (ek === XC.z) {
        const Xk = rX[(0, XC.Q)(kk)];
        return null === Xk ? zX(ek, LX(Ck)) : zX(ek, Ck, XC.C[Xk])
      }
      return ek === XC.v ? (0, XC.N)(kk) ? zX(ek, LX(Ck)) : zX(ek, Ck, XC.g) : TC.b.includes(ek) && !bX.includes(ek) || kC(ek) ? zX(ek, LX(Ck)) : null
    }

    function EX(kk) {
      return TC.b.includes(kk) || kC(kk) || null !== KX(kk)
    }

    function sX(kk) {
      return "Solar Panel" === KX(kk)
    }
    const IX = "buildAFactory2Game:",
      tX = {
        leftFront: `${IX}lookSplitDetail_leftFront`,
        frontRight: `${IX}lookSplitDetail_frontRight`,
        gateRight: `${IX}lookGateDetail_gateRight`
      };

    function WX(kk, ek) {
      var Ck;
      let Xk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Sk = hX(kk),
        Tk = null === Sk ? null : `${IX}${Sk.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${Sk}`,
        wk = null === Sk ? null : null !== (Ck = tX[Sk]) && void 0 !== Ck ? Ck : null;
      if (aX(ek) && Xk) {
        const Ck = MX(kk);
        return ek === ZX && ik() && function(kk) {
          return qX.includes(MX(kk))
        }(kk) ? {
          mode: Tk,
          detail: wk,
          next: `${IX}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Tk,
          detail: wk,
          next: EX(Ck) && !sX(Ck) ? `${IX}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const Gk = aX(ek) ? DX(kk) : null;
      if (null === Gk) return {
        mode: Tk,
        detail: wk,
        next: null,
        nextState: null
      };
      const Vk = hX(Gk);
      return null === Vk || jX(Gk) !== jX(kk) ? {
        mode: Tk,
        detail: wk,
        next: `${IX}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Tk,
        detail: wk,
        next: `${IX}lookWrenchNext`,
        nextState: `${IX}lookWrenchState_${Vk}`
      }
    }
    const HX = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const vX = "Arc Caster",
      mX = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      OX = (Object.values(mX), "Jet Chestplate"),
      gX = "Nova Jet Chestplate",
      NX = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      BX = Object.values(NX);

    function FX(kk, ek, Ck) {
      return Math.min(function(kk) {
        return ik() && dk(kk) >= 5 ? 20 : 10
      }(Ck), Math.floor(function(kk, ek) {
        return Math.max(0, kk) + (ik() ? Math.max(0, ek) : 0)
      }(kk, ek) / 5))
    }

    function kS(kk, ek, Ck) {
      const Xk = FX(ek, Ck, kk),
        Sk = dk(kk),
        Tk = (Sk >= 3 ? 55 : Sk >= 1 ? 50 : kk >= 8 ? 45 : 30) + Xk,
        wk = Math.max(100 + Xk, 2 * Tk);
      return {
        arcDamage: Tk,
        arcPierce: kk >= 7 ? 2 : 1,
        arcChain: kk >= 10,
        barrierMax: (Sk >= 4 ? 100 : Sk >= 2 ? 90 : kk >= 9 ? 80 : kk >= 6 ? 60 : 40) + 5 * Xk,
        barrierRegenPerS: Sk >= 5 ? 20 : kk >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * Xk,
        novaShieldRegenPerS: 32,
        bladeDamage: wk,
        bladePunch: Math.round(.5 * wk),
        forgeRank: Xk
      }
    }
    const eS = {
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
    var CS = Ck(40108),
      XS = Ck(4796),
      SS = Ck(4791),
      oS = Ck(21),
      TS = Ck(2251),
      wS = Ck(1369),
      iS = Ck(1386),
      GS = Ck(1363),
      VS = Ck.n(GS);

    function YS(kk) {
      return !0 === kk.field
    }
    const dS = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function uS(kk) {
      return dS.has(kk) ? `buildAFactory2Game:itemPlural_${(0,tk.rd)(kk)}` : null
    }
    var KS = Ck(1510),
      QS = Ck(1917),
      JS = Ck(2921),
      PS = Ck(2721),
      xS = Ck(1941),
      cS = Ck(43173),
      AS = Ck(26),
      yS = Ck(43165),
      US = Ck(46041);
    const RS = "baf2QuestView",
      lS = "baf2PlayerY",
      pS = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class nS {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = kk, this.view = {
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
      set(kk, ek) {
        var Ck, Xk, Sk, Tk, wk, ik, Gk, Vk;
        const Yk = JSON.stringify(kk.baf2QuestName) === JSON.stringify(this.view.name),
          dk = new Set(this.view.rows.filter((kk => kk.done)).map((kk => kk.id))),
          uk = new Set(this.view.rows.filter((kk => kk.justFinished)).map((kk => kk.id))),
          Kk = kk.baf2QuestSide,
          Qk = null !== Kk && !0 === kk.baf2QuestSideFocus;
        let Jk = !1,
          Pk = 0;
        const xk = kk.baf2QuestSteps.map((kk => {
            const ek = jS(kk, pS.has(kk[0]) ? kk[0] : "" + Pk++),
              Ck = Yk && ek.done && !dk.has(ek.id);
            return ek.justFinished = Ck || Yk && ek.done && uk.has(ek.id), Jk ||= Ck, ek
          })),
          ck = MS(xk);
        ck >= 0 && !Qk && (xk[ck].current = !0);
        const Ak = !Yk && null !== kk.baf2QuestName,
          yk = JSON.stringify(Kk && [Kk[0], Kk[1]]),
          Uk = yk === JSON.stringify(null !== (Ck = null === (Xk = this.view.side) || void 0 === Xk ? void 0 : Xk.name) && void 0 !== Ck ? Ck : null),
          Rk = null !== Kk && !this.sidesSeen.has(yk);
        Rk && this.sidesSeen.add(yk), this.serverTutorial = null !== (Sk = kk.baf2QuestTutorial) && void 0 !== Sk ? Sk : "on", (null !== (Tk = kk.baf2QuestTutorialSeq) && void 0 !== Tk ? Tk : 0) >= this.pickSeq && this.endPick();
        const lk = !Yk || !Uk || kk.baf2QuestTier !== this.view.tier;
        this.view = {
          name: kk.baf2QuestName,
          rows: xk,
          reward: kk.baf2QuestReward,
          goal: kk.baf2QuestGoal,
          pulse: this.view.pulse + (Jk || Ak ? 1 : 0),
          itemNames: ek,
          side: Kk && {
            name: [Kk[0], Kk[1]],
            row: {
              ...jS(Kk[2], "side"),
              current: Qk
            },
            goal: null !== (wk = Kk[3]) && void 0 !== wk ? wk : null
          },
          sideCameUpAt: Rk ? Date.now() : this.view.sideCameUpAt,
          tier: kk.baf2QuestTier,
          core: kk.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (ik = kk.baf2QuestAlso) && void 0 !== ik ? ik : [],
          depth: null !== (Gk = kk.baf2QuestDepth) && void 0 !== Gk ? Gk : null,
          tutorial: null !== (Vk = this.pickedTutorial) && void 0 !== Vk ? Vk : this.serverTutorial,
          tutorialKnown: !0
        }, this.Xd(), Jk && this.scheduleClear(), lk && this.requestBook()
      }
      setTutorial(kk) {
        return this.endPick(), this.pickedTutorial = kk, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Xd()
        }), US.c), this.view = {
          ...this.view,
          tutorial: kk
        }, this.Xd(), this.pickSeq
      }
      onPlayerY(kk) {
        const ek = Math.floor(kk);
        ek !== this.playerY && (this.playerY = ek, this.view.depth && AS.k.Xd(lS, ek))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(kk) {
        this.view = {
          ...this.view,
          chapters: kk.baf2BookChapters
        }, this.Xd()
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
            rows: this.view.rows.map((kk => kk.justFinished ? {
              ...kk,
              justFinished: !1
            } : kk))
          }, this.Xd()
        }), 2400)
      }
      Xd() {
        AS.k.Xd(RS, this.view, !0)
      }
    }

    function fS(kk, ek) {
      return kk.sideCameUpAt > 0 && ek - kk.sideCameUpAt < 2400
    }

    function ZS(kk) {
      return (null === kk.name || aS(kk)) && null === kk.side && null !== kk.chapters
    }

    function aS(kk) {
      var ek;
      return "quest_forgeOngoing" === (null === (ek = kk.name) || void 0 === ek ? void 0 : ek[0])
    }

    function qS(kk) {
      return kk.filter((kk => !pS.has(kk.key)))
    }

    function bS(kk) {
      return kk.key.startsWith("stepCraft")
    }

    function rS(kk, ek) {
      const Ck = new Set,
        Xk = kk.side ? [...kk.rows, kk.side.row] : kk.rows;
      for (const Tk of Xk)
        if (!Tk.done) {
          !Tk.item || ek && !bS(Tk) || Ck.add(Tk.item);
          for (const [kk, ek, Xk] of null !== (Sk = Tk.chips) && void 0 !== Sk ? Sk : []) {
            var Sk;
            ek < Xk && Ck.add(kk)
          }
        } return Ck
    }

    function MS(kk) {
      const ek = kk.findIndex((kk => !kk.done && !kk.away));
      return ek >= 0 ? ek : kk.findIndex((kk => !kk.done))
    }

    function jS(kk, ek) {
      let [Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk] = kk;
      return {
        id: ek,
        key: Ck,
        params: Xk,
        item: Sk,
        amount: Tk,
        total: wk,
        done: ik,
        chips: null !== Gk && void 0 !== Gk ? Gk : null,
        current: !1,
        away: !0 === Vk,
        madeFor: null !== Yk && void 0 !== Yk ? Yk : [],
        also: null !== dk && void 0 !== dk ? dk : [],
        justFinished: !1
      }
    }
    const LS = "baf2QuestItems",
      zS = new Set;
    let hS = new Set,
      DS = null;

    function ES(kk) {
      var ek;
      const Ck = qk(kk.tutorial),
        Xk = Ck ? rS(kk, !0) : zS;
      "inventory" === (null === (ek = wS.g.topDialog()) || void 0 === ek ? void 0 : ek.menu) ? (DS = null, (0, yS.t)(Xk)) : DS = Xk;
      const Sk = Ck ? rS(kk, !1) : zS;
      (0, cS.b)(Sk, hS) || (hS = Sk, AS.k.Xd(LS, hS))
    }

    function sS() {
      const kk = AS.k.subscribe(RS, ES),
        ek = AS.k.subscribe("appManagerUpdated|menuStack", (kk => {
          "inventory" === (0, iS.x)(kk) && (() => {
            if (DS) {
              const kk = DS;
              DS = null, (0, yS.t)(kk)
            }
          })()
        }));
      return () => {
        AS.k.unsubscribe(kk), AS.k.unsubscribe(ek)
      }
    }

    function IS() {
      return (0, xS.d)(LS, (() => hS))
    }
    var tS = Ck(66340);
    const WS = [{
      item: "Relay Coil",
      amount: 2,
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

    function HS(kk, ek) {
      return [`Deposit Seed (${kk})`, {
        item: Ne[`${kk} Deposit`],
        amount: ek
      }]
    }
    const vS = Object.fromEntries([HS("Coal", 8), HS("Iron", 8), HS("Copper", 8), HS("Gold", 6), HS("Voltite", 4), HS("Uranium", 4)]),
      mS = "Relay Coil",
      OS = new Map;

    function gS(kk) {
      let ek = OS.get(kk);
      if (!ek) {
        const Ck = Math.max(1, kk);
        ek = WS.filter((kk => {
          var ek;
          return Ck >= kk.fromTier && Ck <= (null !== (ek = kk.untilTier) && void 0 !== ek ? ek : 1 / 0)
        })).map((kk => kk.later && Ck >= kk.later.tier ? {
          ...kk,
          weight: kk.later.weight
        } : kk)), OS.set(kk, ek)
      }
      return ek
    }

    function NS(kk) {
      return gS(kk).some((kk => {
        let {
          item: ek
        } = kk;
        return ek === mS
      }))
    }

    function BS(kk) {
      return kk.startsWith("Deposit Seed (")
    }

    function FS(kk, ek) {
      const Ck = gS(kk);
      return ek ? Ck.filter((kk => ek(kk.item))) : Ck
    }

    function ko(kk) {
      return kk.reduce(((kk, ek) => kk + ek.weight), 0)
    }

    function eo(kk, ek) {
      const Ck = FS(kk, ek),
        Xk = ko(Ck);
      return Ck.map((kk => ({
        find: kk,
        chance: kk.weight / Xk
      })))
    }
    const Co = 6e4,
      Xo = new Intl.NumberFormat("en-US");

    function So(kk, ek) {
      const Ck = kk >= 10 ? Math.round(kk) : Math.round(10 * kk) / 10;
      return 0 === Ck ? "0" : `${ek}${Xo.format(Ck)}`
    }

    function oo(kk) {
      return kk < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? Xo.format(kk) : kk < 1e6 ? `${kk<1e5?Math.floor(kk/100)/10:Math.floor(kk/1e3)}k` : Math.floor(kk / 1e5) / 10 + "M"
    }

    function To(kk) {
      return kk < 0 ? "\u2212" + -kk : String(kk)
    }

    function wo(kk, ek) {
      const Ck = Math.max(1, Math.round(ek));
      if (Ck < 60) return kk("buildAFactory2Game:durationSeconds", {
        seconds: String(Ck)
      });
      const Xk = Math.round(Ck / 60);
      if (Xk < 60) return kk("buildAFactory2Game:durationMinutes", {
        minutes: String(Xk)
      });
      const Sk = String(Math.floor(Xk / 60));
      return Xk % 60 === 0 ? kk("buildAFactory2Game:durationWholeHours", {
        hours: Sk
      }) : kk("buildAFactory2Game:durationHours", {
        hours: Sk,
        minutes: String(Xk % 60)
      })
    }
    var io = Ck(66346),
      Go = Ck(1402);

    function Vo(kk, ek) {
      return null !== kk && kk > ek + 1
    }

    function Yo(kk) {
      const ek = 100 * kk;
      return String(ek <= 0 || ek >= 1 ? Math.round(ek) : Math.max(.1, Math.round(10 * ek) / 10))
    }

    function uo(kk) {
      let {
        item: ek,
        amount: Ck
      } = kk;
      return (0, Go.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, Go.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, Go.jsx)(JS.d, {
            itemName: ek,
            amount: 0
          })
        }), Ck > 1 && (0, Go.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", Ck]
        })]
      })
    }

    function Ko(kk) {
      let {
        label: ek,
        names: Ck
      } = kk;
      const [Sk, Tk] = (0, Xk.useState)(!1), wk = Ck.join(" / ");
      return (0, Go.jsxs)(Go.Fragment, {
        children: [(0, Go.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: wk,
          "aria-expanded": Sk,
          onClick: () => {
            Tk(!Sk)
          },
          children: ek
        }), Sk && (0, Go.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: wk
        })]
      })
    }

    function Qo(kk) {
      let {
        tier: ek
      } = kk;
      const {
        t: Ck
      } = (0, KS.D)(), {
        key: Xk,
        params: Sk
      } = Kk(ek, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Tk = Ck(`buildAFactory2Game:${Xk}`, Sk);
      return (0, Go.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, Go.jsx)(QS.c, {
          name: "lock"
        }), Tk]
      })
    }
    const Jo = (0, Xk.createContext)(null);

    function Po() {
      const {
        t: kk
      } = (0, KS.D)(), ek = (0, Xk.useContext)(Jo);
      return (0, Xk.useEffect)((() => null === ek || void 0 === ek ? void 0 : ek()), [ek]), (0, Go.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: kk("buildAFactory2Game:recipeForQuest"),
        "aria-label": kk("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function xo(kk) {
      let {
        title: ek,
        count: Ck,
        children: Sk,
        startOpen: Tk = !0
      } = kk;
      const {
        t: wk
      } = (0, KS.D)(), [ik, Gk] = (0, Xk.useState)((() => Tk && !(0, io.c)())), [Vk, Yk] = (0, Xk.useState)(0), dk = (0, Xk.useCallback)((() => (Yk((kk => kk + 1)), () => {
        Yk((kk => kk - 1))
      })), []);
      return (0, Go.jsxs)("div", {
        className: VS()("Baf2Recipes", {
          Open: ik
        }),
        children: [(0, Go.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            Gk(!ik)
          },
          "aria-expanded": ik,
          children: [wk("buildAFactory2Game:recipesToggle", {
            title: ek,
            count: String(Ck)
          }), (0, Go.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: ik ? "\u25be" : "\u25b8"
          })]
        }), ik && (0, Go.jsxs)(Jo.Provider, {
          value: dk,
          children: [(0, Go.jsx)("ul", {
            className: "Baf2RecipeList",
            children: Sk
          }), Vk > 0 && (0, Go.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, Go.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), wk("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const co = "buildAFactory2Game:",
      Ao = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const yo = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      Uo = {
        "Uranium Grit": Tk,
        "Raw Uranium": Tk
      };

    function Ro(kk) {
      var ek;
      return null !== (ek = Uo[kk]) && void 0 !== ek ? ek : Math.max(Se(kk), yo[kk] ? Se(yo[kk]) : 1, function(kk) {
        const ek = Sk.findIndex((ek => ek.cost.some((ek => ek.item === kk))));
        return ek > Tk ? ek : 1
      }(kk))
    }

    function po(kk, ek) {
      return no(ek) ? Ro(ek) : function(kk) {
        if (Ao.has(kk)) return 1;
        const ek = Sk.findIndex((ek => ek.newDeposits.some((ek => {
          let {
            block: Ck
          } = ek;
          return Ck === kk
        }))));
        return ek < 0 ? 1 : ek + 1
      }(kk)
    }

    function no(kk) {
      return kk in Uo || dk(Ro(kk)) > 0
    }

    function fo(kk, ek) {
      return se(kk, {
        coupled: !1,
        taught: null,
        atomic: ik() && ek >= 11
      }).recipes
    }

    function Zo(kk, ek) {
      const Ck = uk(kk, ek, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dk(kk) > 0);
      return "open" === Ck || "locked" === Ck
    }

    function ao(kk, ek) {
      return kk.map(((kk, Ck) => ({
        value: kk,
        idx: Ck,
        tier: ek(kk)
      }))).sort(((kk, ek) => kk.tier - ek.tier || kk.idx - ek.idx)).map((kk => {
        let {
          value: ek
        } = kk;
        return ek
      }))
    }

    function qo(kk, ek, Ck) {
      const Xk = uk(kk, ek);
      if ("hidden" === Xk || "open" === Xk) return null;
      if ("teaser" === Xk) return {
        tag: {
          translationKey: `${co}${Ck?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${co}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const Sk = Kk(kk, {
          tier: Ck ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Tk = Kk(kk, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${co}${Sk.key}`,
          params: Sk.params
        },
        reason: {
          translationKey: `${co}${Tk.key}`,
          params: Tk.params
        }
      }
    }

    function bo(kk) {
      return !BS(kk)
    }

    function ro(kk) {
      let {
        seconds: ek
      } = kk;
      const {
        t: Ck
      } = (0, KS.D)();
      return (0, Go.jsx)(xo, {
        title: Ck("buildAFactory2Game:recipesCuts", {
          seconds: ek
        }),
        count: 1,
        children: (0, Go.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Go.jsx)(uo, {
            item: "Maple Sapling",
            amount: 1
          }), (0, Go.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Go.jsx)(uo, {
            item: "Maple Log",
            amount: 1
          }), (0, Go.jsx)("span", {
            className: "Baf2RecipeName",
            children: Ck("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function Mo(kk) {
      let {
        fertilised: ek
      } = kk;
      const {
        t: Ck
      } = (0, KS.D)();
      return (0, Go.jsxs)(xo, {
        title: Ck("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, Go.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Go.jsx)(uo, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Go.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Go.jsx)(uo, {
            item: "Wheat",
            amount: 1
          }), (0, Go.jsx)(uo, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Go.jsx)("span", {
            className: "Baf2RecipeName",
            children: Ck("buildAFactory2Game:recipeField")
          })]
        }), (0, Go.jsxs)("li", {
          className: VS()("Baf2Recipe", {
            InUse: ek
          }),
          children: [(0, Go.jsx)(uo, {
            item: "Fertiliser",
            amount: 1
          }), (0, Go.jsx)("span", {
            className: "Baf2RecipeName",
            children: Ck("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function jo(kk) {
      let {
        tier: ek,
        seconds: Ck
      } = kk;
      const {
        t: Xk
      } = (0, KS.D)(), Sk = function(kk) {
        return kk >= 5 ? Ke : ue
      }(ek);
      return (0, Go.jsx)(xo, {
        title: Xk("buildAFactory2Game:recipesBringsUp", {
          seconds: Ck
        }),
        count: Sk.length,
        children: Sk.map((kk => {
          let {
            item: ek,
            chance: Ck
          } = kk;
          return (0, Go.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Go.jsx)(uo, {
              item: ek,
              amount: 1
            }), (0, Go.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tS.g)(Xk, ek)
            }), (0, Go.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Xk("buildAFactory2Game:recipeChance", {
                percent: Yo(Ck)
              })
            })]
          }, ek)
        }))
      })
    }

    function Lo(kk) {
      let {
        tier: ek,
        seconds: Ck,
        noSeeds: Xk
      } = kk;
      const {
        t: Sk
      } = (0, KS.D)(), Tk = IS(), wk = eo(ek, Xk ? bo : void 0), ik = Xk && eo(ek).length > wk.length, Gk = NS(ek);
      return (0, Go.jsxs)(xo, {
        title: Sk("buildAFactory2Game:recipesRecycles", {
          seconds: Ck
        }),
        count: wk.length,
        children: [wk.map((kk => {
          let {
            find: ek,
            chance: Ck
          } = kk;
          return (0, Go.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Tk.has(ek.item) && (0, Go.jsx)(Po, {}), (0, Go.jsx)(uo, {
              item: ek.item,
              amount: ek.amount
            }), (0, Go.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tS.g)(Sk, ek.item)
            }), (0, Go.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Sk("buildAFactory2Game:recipeChance", {
                percent: Yo(Ck)
              })
            })]
          }, ek.item)
        })), ik && (0, Go.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Go.jsx)("span", {
            className: "Baf2RecipeName",
            children: Sk("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), Gk && (0, Go.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Go.jsx)("span", {
            className: "Baf2RecipeName",
            children: Sk("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function zo(kk) {
      let {
        tier: ek,
        seconds: Ck
      } = kk;
      const {
        t: Xk
      } = (0, KS.D)(), Sk = Object.entries(vS).filter((kk => {
        let [, {
          item: Ck
        }] = kk;
        return Zo(Ro(Ck), ek, no(Ck))
      }));
      return (0, Go.jsx)(xo, {
        title: Xk("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: Ck
        }),
        count: Sk.length,
        children: Sk.map((kk => {
          let [ek, {
            item: Ck,
            amount: Sk
          }] = kk;
          return (0, Go.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Go.jsx)(uo, {
              item: ek,
              amount: 1
            }), (0, Go.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Go.jsx)(uo, {
              item: Ck,
              amount: Sk
            }), (0, Go.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tS.g)(Xk, Ck)
            })]
          }, ek)
        }))
      })
    }

    function ho(kk) {
      let {
        tier: ek,
        seconds: Ck
      } = kk;
      const {
        t: Xk
      } = (0, KS.D)(), Sk = IS(), Tk = ao(Object.entries(Ne).filter((kk => {
        let [Ck, Xk] = kk;
        return Zo(po(Ck, Xk), ek, no(Xk))
      })), (kk => {
        let [ek, Ck] = kk;
        return po(ek, Ck)
      }));
      return (0, Go.jsx)(xo, {
        title: Xk("buildAFactory2Game:recipesDigs", {
          seconds: Ck
        }),
        count: Tk.length,
        children: Tk.map((kk => {
          let [Ck, Tk] = kk;
          const wk = po(Ck, Tk),
            ik = wk > ek ? wk : null,
            Gk = Be[Ck],
            Vk = null === ik && Sk.has(Tk);
          return (0, Go.jsxs)("li", {
            className: VS()("Baf2Recipe", {
              Locked: null !== ik,
              Far: Vo(ik, ek)
            }),
            children: [Vk && (0, Go.jsx)(Po, {}), (0, Go.jsx)(uo, {
              item: Ck,
              amount: 1
            }), (0, Go.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Go.jsx)(uo, {
              item: Tk,
              amount: 1
            }), (0, Go.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tS.g)(Xk, Tk)
            }), void 0 !== Gk && (0, Go.jsx)("span", {
              className: "Baf2RecipeMore",
              children: Xk("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / Gk)
              })
            }), null !== ik && (0, Go.jsx)(Qo, {
              tier: ik
            })]
          }, Ck)
        }))
      })
    }

    function Do(kk) {
      var ek;
      let {
        def: Ck,
        seconds: Xk
      } = kk;
      const {
        t: Sk
      } = (0, KS.D)();
      return (0, Go.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Go.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (ek = Ck.fuels) && void 0 !== ek ? ek : []).map((kk => (0, Go.jsx)(uo, {
            item: kk,
            amount: 1
          }, kk))), (0, Go.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Go.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Go.jsx)(QS.c, {
              name: "bolt"
            }), Sk("buildAFactory2Game:recipePower", {
              power: oe(Ck.powerMade),
              seconds: Xk
            })]
          })]
        })
      })
    }

    function Eo(kk) {
      let {
        def: ek
      } = kk;
      const {
        t: Ck
      } = (0, KS.D)();
      return (0, Go.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Go.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Go.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Go.jsx)(QS.c, {
              name: "bolt"
            }), Ck("buildAFactory2Game:recipeMixer", {
              cryo: So((0, Te.H)(ek, ek.cryoMade), "")
            })]
          })
        })
      })
    }

    function so(kk) {
      let {
        def: ek
      } = kk;
      const {
        t: Ck
      } = (0, KS.D)();
      return (0, Go.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Go.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Go.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Go.jsx)(QS.c, {
              name: "bolt"
            }), Ck("buildAFactory2Game:recipeCondenser", {
              power: So((0, Te.H)(ek, ek.powerPerOp), ""),
              water: So((0, Te.H)(ek, ek.fluidMade), "")
            })]
          })
        })
      })
    }

    function Io(kk) {
      let {
        kind: ek,
        def: Ck,
        input: Xk,
        tier: Sk,
        noSeeds: Tk = !1
      } = kk;
      const wk = String(Ck.opMs / 1e3);
      return ve(Ck) ? (0, Go.jsx)(ro, {
        seconds: wk
      }) : Ck.field ? (0, Go.jsx)(Mo, {
        fertilised: null !== Xk
      }) : Ck.table ? (0, Go.jsx)(jo, {
        tier: Sk,
        seconds: wk
      }) : Ck.recycles ? (0, Go.jsxs)(Go.Fragment, {
        children: [(0, Go.jsx)(Lo, {
          tier: Sk,
          seconds: wk,
          noSeeds: Tk
        }), (0, Go.jsx)(zo, {
          tier: Sk,
          seconds: wk
        })]
      }) : He(Ck) ? (0, Go.jsx)(ho, {
        tier: Sk,
        seconds: wk
      }) : void 0 !== Ck.fluidMade ? (0, Go.jsx)(so, {
        def: Ck
      }) : void 0 !== Ck.cryoMade ? (0, Go.jsx)(Eo, {
        def: Ck
      }) : void 0 !== Ck.powerMade ? (0, Go.jsx)(Do, {
        def: Ck,
        seconds: wk
      }) : (0, Go.jsx)(to, {
        kind: ek,
        input: Xk,
        tier: Sk,
        seconds: wk
      })
    }

    function to(kk) {
      let {
        kind: ek,
        input: Ck,
        tier: Xk,
        seconds: Sk
      } = kk;
      const {
        t: Tk
      } = (0, KS.D)(), wk = IS(), ik = ao(function(kk) {
        const ek = new Map;
        for (const Sk of kk) {
          var Ck, Xk;
          const kk = [Sk.output, Sk.outputAmount, Sk.inputAmount, null === (Ck = Sk.bonus) || void 0 === Ck ? void 0 : Ck.item, null === (Xk = Sk.bonus) || void 0 === Xk ? void 0 : Xk.chance].join("|"),
            Tk = ek.get(kk);
          Tk ? Tk.inputs.push(Sk.input) : ek.set(kk, {
            inputs: [Sk.input],
            inputAmount: Sk.inputAmount,
            output: Sk.output,
            outputAmount: Sk.outputAmount,
            bonus: Sk.bonus
          })
        }
        return [...ek.values()]
      }(fo(ek, Xk).filter(eC)), (kk => Ro(kk.output))).filter((kk => Zo(Ro(kk.output), Xk, no(kk.output))));
      return (0, Go.jsx)(xo, {
        title: Tk("buildAFactory2Game:recipesEach", {
          seconds: Sk
        }),
        count: ik.length,
        children: ik.map((kk => {
          const ek = null !== Ck && kk.inputs.includes(Ck),
            Sk = kk.inputs.length > 3 ? [ek ? Ck : kk.inputs[0]] : kk.inputs,
            ik = Ro(kk.output) > Xk ? Ro(kk.output) : null,
            Gk = null === ik && wk.has(kk.output);
          return (0, Go.jsxs)("li", {
            className: VS()("Baf2Recipe", {
              InUse: ek,
              Locked: null !== ik,
              Far: Vo(ik, Xk)
            }),
            children: [Gk && (0, Go.jsx)(Po, {}), Sk.map(((ek, Ck) => (0, Go.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [Ck > 0 && (0, Go.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, Go.jsx)(uo, {
                item: ek,
                amount: kk.inputAmount
              })]
            }, ek))), Sk.length < kk.inputs.length && (0, Go.jsx)(Ko, {
              label: Tk("buildAFactory2Game:recipeMore", {
                count: String(kk.inputs.length - Sk.length)
              }),
              names: kk.inputs.filter((kk => !Sk.includes(kk))).map((kk => (0, tS.g)(Tk, kk)))
            }), (0, Go.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Go.jsx)(uo, {
              item: kk.output,
              amount: kk.outputAmount
            }), (0, Go.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tS.g)(Tk, kk.output)
            }), kk.bonus && (0, Go.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Tk("buildAFactory2Game:recipeBonus", {
                percent: Yo(kk.bonus.chance)
              }), (0, Go.jsx)(uo, {
                item: kk.bonus.item,
                amount: 1
              })]
            }), null !== ik && (0, Go.jsx)(Qo, {
              tier: ik
            })]
          }, `${kk.output}|${kk.inputs[0]}`)
        }))
      })
    }

    function Wo(kk) {
      let {
        taught: ek,
        tier: Ck
      } = kk;
      const {
        t: Xk
      } = (0, KS.D)(), Sk = IS(), Tk = ao(Object.values(De), (kk => kk.tier)).filter((kk => Zo(kk.tier, Ck)));
      return (0, Go.jsx)(xo, {
        title: Xk("buildAFactory2Game:benchCanMake"),
        count: Tk.length,
        startOpen: !1,
        children: Tk.map((kk => {
          const Tk = kk.tier > Ck,
            wk = !Tk && Sk.has(kk.output);
          return (0, Go.jsxs)("li", {
            className: VS()("Baf2Recipe", {
              InUse: kk.output === ek,
              Locked: Tk,
              Far: Vo(Tk ? kk.tier : null, Ck)
            }),
            children: [wk && (0, Go.jsx)(Po, {}), (0, Go.jsx)(uo, {
              item: kk.output,
              amount: kk.outputAmount
            }), (0, Go.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tS.g)(Xk, kk.output)
            }), (0, Go.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), kk.inputs.map((kk => (0, Go.jsx)(uo, {
              item: kk.item,
              amount: kk.amount
            }, kk.item))), Tk && (0, Go.jsx)(Qo, {
              tier: kk.tier
            })]
          }, kk.output)
        }))
      })
    }
    var Ho, vo, mo, Oo, go;
    const No = le.Generator,
      Bo = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Fo = 1e3 * (null !== (Ho = No.powerMade) && void 0 !== Ho ? Ho : 0) / No.opMs,
      kT = Math.min(...(null !== (vo = No.fuels) && void 0 !== vo ? vo : []).map((kk => ge[kk]))) / 1e3,
      eT = le["Volt Engine"],
      CT = 1e3 * (null !== (mo = eT.powerMade) && void 0 !== mo ? mo : 0) / eT.opMs,
      XT = ge[null !== (Oo = null === (go = eT.fuels) || void 0 === go ? void 0 : go[0]) && void 0 !== Oo ? Oo : ""] / 1e3;

    function ST(kk) {
      let {
        item: ek,
        label: Ck,
        value: Xk,
        note: Sk,
        dim: Tk
      } = kk;
      return (0, Go.jsxs)("li", {
        className: VS()("Baf2PowerRow", {
          Dim: Tk
        }),
        children: [(0, Go.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, Go.jsx)(JS.d, {
            itemName: ek,
            amount: 0
          })
        }), (0, Go.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, Go.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: Ck
          }), Sk && (0, Go.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: Sk
          })]
        }), (0, Go.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: Xk
        })]
      })
    }

    function oT(kk, ek, Ck, Xk) {
      var Sk;
      const Tk = void 0 === Xk ? le[kk] : function(kk, ek) {
          if (null === ek) return kk;
          let Ck = ee.get(ek);
          return Ck || (Ck = {
            ...kk,
            powerPerOp: ke(kk, ek),
            farmMob: ek
          }, ee.set(ek, Ck)), Ck
        }(le[kk], Xk),
        wk = ek && Tk.couplable ? re(Tk, Ck) : Tk;
      return 1e3 * (null !== (Sk = wk.powerPerOp) && void 0 !== Sk ? Sk : 0) / wk.opMs
    }

    function TT(kk) {
      var ek, Ck, Xk, Sk, Tk, wk, ik, Gk;
      let {
        message: Vk
      } = kk;
      const {
        t: Yk
      } = (0, KS.D)(), dk = (kk, ek) => Yk("buildAFactory2Game:powerPerSecond", {
        rate: So(kk, ek)
      }), [uk, Kk] = Vk.baf2PowerGenerators, Qk = Vk.baf2PowerGeneratorFuel, Jk = Vk.baf2PowerSunPanels, Pk = null !== (ek = Vk.baf2PowerSunShare) && void 0 !== ek ? ek : 1, xk = Vk.baf2PowerVaults, ck = Vk.baf2PowerUsers, [Ak, yk] = null !== (Ck = Vk.baf2PowerEngines) && void 0 !== Ck ? Ck : [0, 0], Uk = null !== (Xk = Vk.baf2PowerEngineCells) && void 0 !== Xk ? Xk : 0, Rk = null !== (Sk = Vk.baf2PowerPads) && void 0 !== Sk ? Sk : 0, lk = null !== (Tk = Vk.baf2PowerCharge) && void 0 !== Tk ? Tk : 0, [pk, nk] = null !== (wk = Vk.baf2PowerReactors) && void 0 !== wk ? wk : [0, 0], [fk, Zk] = null !== (ik = Vk.baf2PowerBatteries) && void 0 !== ik ? ik : [0, 0];
      let ak = Yk("buildAFactory2Game:powerEngineCells", {
        amount: String(Uk)
      });
      Uk > 0 && yk > 0 && (ak = Yk("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(Uk),
        time: wo(Yk, Uk * XT / yk)
      }));
      let qk = Yk("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Qk)
      });
      Qk > 0 && Kk > 0 && (qk = Yk("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Qk),
        time: wo(Yk, Qk * kT / Kk)
      }));
      const bk = uk + Ak + Jk + pk;
      return (0, Go.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, Go.jsxs)("section", {
          children: [(0, Go.jsxs)("h3", {
            children: [Yk("buildAFactory2Game:powerMaking"), (0, Go.jsx)("span", {
              children: dk(Vk.baf2PowerMadePerS, "+")
            })]
          }), (0, Go.jsxs)("ul", {
            children: [0 === bk && (0, Go.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Yk("buildAFactory2Game:powerNoMakers")
            }), uk > 0 && (0, Go.jsx)(ST, {
              item: "Generator",
              label: `${(0,tS.g)(Yk,"Generator")} \xd7${uk}`,
              note: `${Yk("buildAFactory2Game:powerRunning",{amount:String(Kk)})} \xb7 ${qk}`,
              value: dk(Kk * Fo, "+"),
              dim: 0 === Kk
            }), Ak > 0 && (0, Go.jsx)(ST, {
              item: "Volt Engine",
              label: `${(0,tS.g)(Yk,"Volt Engine")} \xd7${Ak}`,
              note: `${Yk("buildAFactory2Game:powerRunning",{amount:String(yk)})} \xb7 ${ak}`,
              value: dk(yk * CT, "+"),
              dim: 0 === yk
            }), Jk > 0 && (0, Go.jsx)(ST, {
              item: "Solar Panel",
              label: `${(0,tS.g)(Yk,"Solar Panel")} \xd7${Jk}`,
              note: Yk(Pk < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: dk(4 * Jk * Pk, "+")
            }), pk > 0 && (0, Go.jsx)(ST, {
              item: "Reactor Frame",
              label: `${Yk("buildAFactory2Game:powerReactors")} \xd7${pk}`,
              note: Yk("buildAFactory2Game:powerRunning", {
                amount: String(nk)
              }),
              value: dk(null !== (Gk = Vk.baf2PowerReactorPerS) && void 0 !== Gk ? Gk : 0, "+"),
              dim: 0 === nk
            })]
          })]
        }), (0, Go.jsxs)("section", {
          children: [(0, Go.jsxs)("h3", {
            children: [Yk("buildAFactory2Game:powerStorage"), (0, Go.jsx)("span", {
              children: oe(Vk.baf2PowerCap)
            })]
          }), (xk > 0 || fk > 0) && (0, Go.jsxs)("ul", {
            children: [xk > 0 && (0, Go.jsx)(ST, {
              item: "Charge Vault",
              label: `${(0,tS.g)(Yk,"Charge Vault")} \xd7${xk}`,
              value: `+${oe(8e3*xk)}`
            }), fk > 0 && (0, Go.jsx)(ST, {
              item: "Battery Cell",
              label: `${Yk("buildAFactory2Game:powerBatteries")} \xd7${fk}`,
              value: `+${oe(Zk)}`
            })]
          })]
        }), (0, Go.jsxs)("section", {
          children: [(0, Go.jsxs)("h3", {
            children: [Yk("buildAFactory2Game:powerUsing"), (0, Go.jsx)("span", {
              children: dk(Vk.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, Go.jsxs)("ul", {
            children: [0 === ck.length && 0 === Rk && 0 === lk && (0, Go.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Yk("buildAFactory2Game:powerNoUsers")
            }), ck.map((kk => {
              let [ek, Ck, Xk, Sk, Tk = 1, wk] = kk, ik = Ck ? Yk(Bo[Tk - 1], {
                name: (0, tS.g)(Yk, ek)
              }) : (0, tS.g)(Yk, ek);
              return void 0 !== wk && (ik = Yk("buildAFactory2Game:powerFarmName", {
                name: ik,
                mob: Yk(Nk(wk))
              })), (0, Go.jsx)(ST, {
                item: ek,
                label: `${ik} \xd7${Xk}`,
                note: Yk("buildAFactory2Game:powerRunning", {
                  amount: String(Sk)
                }),
                value: Sk > 0 ? dk(Sk * oT(ek, Ck, Tk, wk), "\u2212") : Yk("buildAFactory2Game:powerIdle"),
                dim: 0 === Sk
              }, `${ek}|${Ck}|${Tk}|${wk}`)
            })), Rk > 0 && (0, Go.jsx)(ST, {
              item: "Charging Pad",
              label: `${(0,tS.g)(Yk,"Charging Pad")} \xd7${Rk}`,
              value: Yk("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), lk > 0 && (0, Go.jsx)(ST, {
              item: "Homestead Core",
              label: Yk("buildAFactory2Game:powerCharge"),
              value: dk(lk, "\u2212")
            }), Vk.baf2PowerStarved > 0 && (0, Go.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, Go.jsx)(QS.c, {
                name: "triangle-exclamation"
              }), Yk("buildAFactory2Game:powerStarved", {
                amount: String(Vk.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var wT = Ck(7714),
      iT = Ck(2007),
      GT = Ck(7345);
    class VT extends GT.d {}

    function YT(kk, ek) {
      const Ck = () => {
          const Ck = kk.get();
          if (!Ck || !ek) return Ck;
          const [Xk, Sk, Tk] = Ck.baf2PowerAt;
          return Xk === ek[0] && Sk === ek[1] && Tk === ek[2] ? Ck : null
        },
        [Sk, Tk] = (0, Xk.useState)(Ck);
      return (0, Xk.useEffect)((() => (Tk(Ck()), kk.subscribe((() => {
        Tk(Ck())
      })))), [kk, ...null !== ek && void 0 !== ek ? ek : []]), Sk
    }

    function dT(kk) {
      return {
        stored: kk.baf2PowerStored,
        cap: kk.baf2PowerCap,
        madePerS: kk.baf2PowerMadePerS,
        usedPerS: kk.baf2PowerUsedPerS
      }
    }

    function uT(kk) {
      let {
        stored: ek,
        cap: Ck
      } = kk;
      return (0, Go.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, Go.jsx)("div", {
          style: {
            width: `${Math.min(100,100*ek/Math.max(1,Ck))}%`
          }
        })
      })
    }

    function KT(kk) {
      let {
        figures: ek,
        labelled: Ck = !1
      } = kk;
      const {
        t: Xk
      } = (0, KS.D)(), Sk = ek.madePerS - ek.usedPerS, {
        text: Tk,
        draining: wk
      } = function(kk, ek) {
        let {
          stored: Ck,
          cap: Xk,
          madePerS: Sk,
          usedPerS: Tk
        } = ek;
        const wk = Sk - Tk;
        return Ck >= Xk ? {
          text: kk("buildAFactory2Game:powerFull"),
          draining: !1
        } : wk > .05 ? {
          text: kk("buildAFactory2Game:powerFullIn", {
            time: wo(kk, (Xk - Ck) / wk)
          }),
          draining: !1
        } : wk < -.05 ? {
          text: kk("buildAFactory2Game:powerEmptyIn", {
            time: wo(kk, Ck / -wk)
          }),
          draining: !0
        } : {
          text: kk("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(Xk, ek);
      return (0, Go.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, Go.jsx)(uT, {
          stored: ek.stored,
          cap: ek.cap
        }), (0, Go.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, Go.jsx)("span", {
            children: Xk(Ck ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: oe(ek.stored),
              cap: oe(ek.cap)
            })
          }), (0, Go.jsxs)("span", {
            className: VS()("Baf2PowerNet", {
              Draining: wk
            }),
            children: [Xk("buildAFactory2Game:powerPerSecond", {
              rate: So(Math.abs(Sk), Sk < 0 ? "\u2212" : "+")
            }), " \xb7 ", Tk]
          })]
        })]
      })
    }

    function QT(kk) {
      let {
        stored: ek,
        cap: Ck,
        rates: Xk
      } = kk;
      const {
        t: Sk
      } = (0, KS.D)();
      return Xk ? (0, Go.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Go.jsx)(KT, {
          figures: {
            stored: ek,
            cap: Ck,
            madePerS: Xk[0],
            usedPerS: Xk[1]
          },
          labelled: !0
        })
      }) : (0, Go.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Go.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, Go.jsx)(uT, {
            stored: ek,
            cap: Ck
          }), (0, Go.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, Go.jsx)("span", {
              children: Sk("buildAFactory2Game:powerStoredLabelled", {
                stored: oe(ek),
                cap: oe(Ck)
              })
            })
          })]
        })
      })
    }

    function JT(kk) {
      let {
        store: ek,
        close: Ck
      } = kk;
      const {
        t: Xk
      } = (0, KS.D)(), Sk = YT(ek);
      return (0, Go.jsx)(wT.e, {
        close: Ck,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Go.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, Go.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Go.jsxs)("div", {
              children: [(0, Go.jsx)("h2", {
                id: "baf2PowerTitle",
                children: Xk("buildAFactory2Game:powerTitle")
              }), (0, Go.jsx)("p", {
                children: Xk("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, Go.jsx)(iT.h, {
              onClick: Ck
            })]
          }), Sk && (0, Go.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, Go.jsx)(KT, {
              figures: dT(Sk)
            }), (0, Go.jsx)(TT, {
              message: Sk
            })]
          })]
        })
      })
    }

    function PT(kk) {
      var ek;
      let {
        kind: Ck,
        def: Sk,
        CT: Tk,
        power: wk,
        stored: ik,
        cap: Gk
      } = kk;
      const {
        t: Vk
      } = (0, KS.D)(), Yk = YT(wk, Tk), [dk, uk] = (0, Xk.useState)(!1);
      return (0, Go.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, Go.jsx)(Io, {
          kind: Ck,
          def: Sk,
          input: null,
          tier: null !== (ek = null === Yk || void 0 === Yk ? void 0 : Yk.baf2PowerTier) && void 0 !== ek ? ek : 1
        }), (0, Go.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: Vk("buildAFactory2Game:powerTitle")
        }), Yk && (0, Go.jsx)(KT, {
          figures: dT(Yk)
        }), !Yk && (0, Go.jsx)(QT, {
          stored: ik,
          cap: Gk,
          rates: null
        }), Yk && (0, Go.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            uk(!dk)
          },
          "aria-expanded": dk,
          children: Vk(dk ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Yk && dk && (0, Go.jsx)(TT, {
          message: Yk
        })]
      })
    }
    class xT {
      constructor(kk) {
        this.sendMessageToServer = kk, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(kk, ek) {
        this.sendMessageToServer(kk, ek)
      }
      sendIslandEdit(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = Ck, this.send(kk, ek), this.islandEdits.count
      }
      syncIslandEdits(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: Ck
        } = this, Xk = ek - Ck.lastAtMs < US.c;
        Ck.count = Xk ? Math.max(Ck.count, kk) : kk
      }
    }
    const cT = (0, Xk.createContext)(null);

    function AT() {
      const kk = (0, Xk.useContext)(cT);
      if (!kk) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return kk
    }

    function yT(kk, ek) {
      return null !== ek && void 0 !== ek ? ek : 1 === kk
    }

    function UT(kk, ek) {
      return kk.every((kk => {
        var Ck;
        let [Xk, , Sk] = kk;
        return !yT(Sk, null === (Ck = ek.get(Xk)) || void 0 === Ck ? void 0 : Ck.od)
      }))
    }

    function RT(kk, ek, Ck) {
      if (0 === kk.size) return kk;
      const Xk = new Map(kk);
      for (const [Sk, Tk] of kk) {
        const kk = ek.find((kk => {
          let [ek] = kk;
          return ek === Sk
        }));
        (!kk || Tk.od === (1 === kk[2]) || Tk.atMs < Ck) && Xk.delete(Sk)
      }
      return Xk
    }

    function lT(kk) {
      var ek;
      let {
        CT: Ck,
        input: Sk,
        drops: Tk,
        seconds: wk
      } = kk;
      const {
        t: ik
      } = (0, KS.D)(), Gk = AT(), [Vk, Yk] = (0, Xk.useState)(new Map);
      (0, Xk.useEffect)((() => {
        Tk && Yk((kk => RT(kk, Tk, Date.now() - US.c)))
      }), [Tk]), (0, Xk.useEffect)((() => {
        const kk = function(kk, ek) {
          let Ck = null;
          for (const {
              atMs: Xk
            }
            of kk.values()) Ck = null === Ck ? Xk : Math.min(Ck, Xk);
          return null === Ck ? null : Ck + ek
        }(Vk, US.c);
        if (null === kk || !Tk) return;
        const ek = setTimeout((() => {
          Yk((kk => RT(kk, Tk, Date.now() - US.c)))
        }), Math.max(0, kk - Date.now()) + 1);
        return () => {
          clearTimeout(ek)
        }
      }), [Vk, Tk]);
      const dk = Bk(Sk),
        uk = null !== dk && null !== Tk && UT(Tk, Vk),
        Kk = function(kk, ek, Ck) {
          return null === kk || null === ek || UT(ek, Ck) ? 0 : mk[Hk[kk]]
        }(dk, Tk, Vk);
      return (0, Go.jsxs)(xo, {
        title: ik("buildAFactory2Game:farmDropsTitle", {
          seconds: wk
        }),
        count: null !== (ek = null === Tk || void 0 === Tk ? void 0 : Tk.length) && void 0 !== ek ? ek : 0,
        children: [Kk > 0 && (0, Go.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: ik("buildAFactory2Game:farmDropsPower", {
            power: String(Kk)
          })
        }), (null === dk || !Tk) && (0, Go.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: ik("buildAFactory2Game:farmDropsEmpty")
        }), uk && (0, Go.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: ik("buildAFactory2Game:farmDropsAllVoided")
        }), null !== dk && (null === Tk || void 0 === Tk ? void 0 : Tk.map((kk => {
          var ek;
          let [Xk, Sk, Tk] = kk;
          const wk = Sk < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            dk = yT(Tk, null === (ek = Vk.get(Xk)) || void 0 === ek ? void 0 : ek.od);
          return (0, Go.jsxs)("li", {
            className: VS()("Baf2Recipe Baf2FarmDrop", {
              Voided: !dk
            }),
            children: [(0, Go.jsx)(uo, {
              item: Xk,
              amount: 1
            }), (0, Go.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tS.g)(ik, Xk)
            }), (0, Go.jsx)("span", {
              className: "Baf2FarmRate",
              children: ik(wk, {
                amount: String(Sk)
              })
            }), (0, Go.jsx)("button", {
              type: "button",
              className: VS()("Baf2FarmToggle SmallTextBold", {
                Kept: dk
              }),
              "aria-pressed": dk,
              onClick: () => {
                Yk(new Map(Vk).set(Xk, {
                  od: !dk,
                  atMs: Date.now()
                })), Gk.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [Ck[0], Ck[1], Ck[2]],
                  baf2FarmVoidItem: Xk
                })
              },
              children: ik(dk ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, Xk)
        })))]
      })
    }
    var pT;
    const nT = String(null !== (pT = le.Synthesizer.waterPerOp) && void 0 !== pT ? pT : 0);

    function fT(kk) {
      let {
        CT: ek,
        taught: Ck
      } = kk;
      const {
        t: Sk
      } = (0, KS.D)(), Tk = AT(), [wk, ik] = (0, Xk.useState)(null);
      (0, Xk.useEffect)((() => {
        null !== wk && Ck === wk && ik(null)
      }), [wk, Ck]);
      const Gk = null !== wk && void 0 !== wk ? wk : Ck;
      let Vk = Sk("buildAFactory2Game:synthPick");
      return null !== Gk && (Vk = Sk("buildAFactory2Game:synthGrows", {
        name: (0, tS.g)(Sk, Gk),
        input: (0, tS.g)(Sk, Qe),
        water: nT
      })), (0, Go.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, Go.jsx)("div", {
          className: VS()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === Gk
          }),
          children: Vk
        }), (0, Go.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: Je.map(((kk, Ck) => {
            const Xk = (0, tS.g)(Sk, kk),
              wk = kk === Gk;
            return (0, Go.jsx)("li", {
              children: (0, Go.jsx)("button", {
                type: "button",
                className: VS()("Baf2SynthTile", {
                  Selected: wk
                }),
                title: Xk,
                "aria-label": Xk,
                "aria-pressed": wk,
                onClick: () => {
                  wk || (ik(kk), Tk.send("baf2Synth", {
                    baf2SynthAt: [ek[0], ek[1], ek[2]],
                    baf2SynthChoice: Ck
                  }))
                },
                children: (0, Go.jsx)(JS.d, {
                  itemName: kk,
                  amount: 0
                })
              })
            }, kk)
          }))
        })]
      })
    }
    const ZT = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function aT(kk) {
      let {
        kind: ek,
        tier: Ck,
        coupled: Xk,
        level: Sk,
        slot: Tk
      } = kk;
      const {
        t: wk
      } = (0, KS.D)(), Gk = Se(ne);
      if (!Xk && null !== Ck && Ck < Gk) return (0, Go.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, Go.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, Go.jsx)(QS.c, {
            name: "lock"
          })
        }), (0, Go.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: wk("buildAFactory2Game:upgradeLocked")
        }), (0, Go.jsx)("span", {
          className: "Baf2TierTag",
          children: wk("buildAFactory2Game:tierTag", {
            tier: String(Gk)
          })
        })]
      });
      const Vk = function(kk, ek) {
          if (ik() && "Crusher" !== kk && null !== ek) {
            if (qT(Ze, ek)) return {
              item: Ze,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (qT(fe, ek)) return {
              item: fe,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: ne,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(ek, Ck),
        Yk = wk(Xk ? ZT[Sk - 1] : Vk.emptyKey),
        dk = null !== Ck ? function(kk, ek, Ck, Xk) {
          if (!ik() || !Ck || "Crusher" === kk || ek < 10) return null;
          const Sk = Se(Ze);
          if (Xk < 3 && Sk > 1 && (2 === Xk || ek >= Sk)) return {
            tier: Sk,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Tk = Se(fe);
          if (1 === Xk && Tk > 1) return {
            tier: Tk,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(ek, Ck, Xk, Sk) : null;
      return (0, Go.jsxs)("div", {
        className: VS()("Baf2UpgradeSocket", {
          Fitted: Xk
        }),
        children: [(0, Go.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [Xk && Tk, !Xk && (0, Go.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, Go.jsx)(JS.d, {
              itemName: Vk.item,
              amount: 0
            })
          })]
        }), (0, Go.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, Go.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: wk("buildAFactory2Game:upgradeTitle")
          }), (0, Go.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Yk
          }), Xk && Sk >= 2 && "Crusher" === ek && (0, Go.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: wk("buildAFactory2Game:couplerCrusherHint")
          }), dk && null !== Ck && Ck < dk.tier && (0, Go.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, Go.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, Go.jsx)(QS.c, {
                name: "lock"
              })
            }), wk(dk.lockedKey), (0, Go.jsx)("span", {
              className: "Baf2TierTag",
              children: wk("buildAFactory2Game:tierTag", {
                tier: String(dk.tier)
              })
            })]
          }), dk && null !== Ck && Ck >= dk.tier && (0, Go.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: wk(dk.nextKey)
          })]
        })]
      })
    }

    function qT(kk, ek) {
      const Ck = Se(kk);
      return Ck > 1 && ek >= Ck
    }
    var bT = Ck(10561);
    const rT = (0, Te.H)(le.Condenser, le.Condenser.fluidMade),
      MT = .05;
    class jT extends GT.d {}

    function LT(kk) {
      return So(kk, "")
    }

    function zT(kk, ek, Ck) {
      return kk(ek ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: Ck
      })
    }

    function hT(kk, ek, Ck, Xk) {
      return Ck <= MT && Xk <= MT ? null : Xk <= MT || Ck <= MT ? zT(kk, ek, Xk <= MT ? So(Ck, "+") : So(Xk, "\u2212")) : kk(ek ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: LT(Ck),
        used: LT(Xk)
      })
    }

    function DT(kk, ek) {
      return Math.min(100, 100 * kk / Math.max(1, ek))
    }

    function ET(kk) {
      let {
        stored: ek,
        cap: Ck,
        netPerS: Xk,
        rates: Sk,
        cryo: Tk
      } = kk;
      const {
        t: wk
      } = (0, KS.D)(), ik = function(kk, ek, Ck, Xk) {
        return Ck <= 0 ? kk("buildAFactory2Game:waterNoStorage") : ek >= Ck ? kk("buildAFactory2Game:powerFull") : Xk > MT ? kk("buildAFactory2Game:powerFullIn", {
          time: wo(kk, (Ck - ek) / Xk)
        }) : Xk < -.05 ? ek <= 0 ? kk("buildAFactory2Game:waterEmpty") : kk("buildAFactory2Game:powerEmptyIn", {
          time: wo(kk, ek / -Xk)
        }) : kk("buildAFactory2Game:powerSteady")
      }(wk, ek, Ck, Xk), Gk = Ck > 0 && ek < Ck && Math.abs(Xk) <= MT, Vk = wk(Tk ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Yk = null !== Sk ? `${Sk} \xb7 ${ik}` : Gk ? Vk : `${Vk} \xb7 ${ik}`;
      return (0, Go.jsxs)(Go.Fragment, {
        children: [(0, Go.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, Go.jsx)("div", {
            style: {
              width: `${DT(ek,Ck)}%`
            }
          })
        }), (0, Go.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, Go.jsx)("span", {
            children: Ck > 0 && wk("buildAFactory2Game:powerStored", {
              stored: (0, Te.M)(ek),
              cap: (0, Te.M)(Ck)
            })
          }), (0, Go.jsx)("span", {
            className: VS()("Baf2WaterNet", {
              Draining: Xk < -.05
            }),
            children: Yk
          })]
        })]
      })
    }

    function sT(kk) {
      let {
        water: ek,
        at: Ck,
        side: Xk = null
      } = kk;
      const {
        t: Sk
      } = (0, KS.D)(), Tk = AT(), [wk, ik, Gk] = ek;
      return (0, Go.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, Go.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, Go.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: Sk(null === Xk ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${Xk}`)
          }), (0, Go.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Tk.send(Te.C, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [Ck[0], Ck[1], Ck[2]],
                baf2WaterOpenCryo: "cryoOut" === Xk
              })
            },
            children: Sk("buildAFactory2Game:waterDetails")
          })]
        }), (0, Go.jsx)(ET, {
          stored: wk,
          cap: ik,
          netPerS: Gk,
          rates: zT(Sk, "cryoOut" === Xk, So(Math.abs(Gk), Gk < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === Xk
        })]
      })
    }

    function IT(kk, ek) {
      var Ck, Xk, Sk;
      const Tk = !0 === ek.baf2WaterCryo,
        wk = null !== (Ck = null === (Xk = ek.baf2WaterMakers.find((kk => kk[0] === (Tk ? Te.d : "Condenser")))) || void 0 === Xk ? void 0 : Xk[1]) && void 0 !== Ck ? Ck : 0,
        ik = [],
        Gk = (ek, Ck, Xk) => {
          ek > 0 && ik.push(kk(1 === ek ? Ck : Xk, {
            count: String(ek)
          }))
        };
      return Tk ? Gk(wk, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : Gk(wk, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), Gk(null !== (Sk = ek.baf2WaterPipes) && void 0 !== Sk ? Sk : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), Gk(ek.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), ik.join(" \xb7 ")
    }

    function tT(kk, ek) {
      if (!0 === ek.baf2WaterCryo) return function(kk, ek) {
        const Ck = le[Te.d];
        switch (ek.baf2WaterThis) {
          case "pipe":
            return {
              text: kk("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: kk("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: kk("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: kk("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: kk("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: kk("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: kk("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var Xk;
            const [Sk, Tk] = null !== (Xk = ek.baf2WaterThisRates) && void 0 !== Xk ? Xk : [(0, Te.H)(Ck, Ck.cryoMade), (0, Te.H)(Ck, Ck.powerPerOp)];
            return !0 === ek.baf2WaterDriven ? {
              text: kk("buildAFactory2Game:cryoThisMixerDriven", {
                rate: LT(Sk)
              }),
              bad: !1
            } : {
              text: kk("buildAFactory2Game:cryoThisMixer", {
                rate: LT(Sk),
                power: LT(Tk)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: kk("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(kk, ek);
      const Ck = !0 === ek.baf2WaterDriven,
        Xk = le.Condenser;
      switch (ek.baf2WaterThis) {
        case "pipe":
          return {
            text: kk("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: kk("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: kk("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: kk("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: kk("buildAFactory2Game:waterThisTank", {
              tank: (0, Te.M)(Te.r),
              cap: (0, Te.M)(ek.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var Sk;
          const [Tk, wk] = null !== (Sk = ek.baf2WaterThisRates) && void 0 !== Sk ? Sk : [rT, (0, Te.H)(Xk, Xk.powerPerOp)];
          return Ck ? {
            text: kk("buildAFactory2Game:waterThisCondenserDriven", {
              rate: LT(Tk)
            }),
            bad: !1
          } : {
            text: kk("buildAFactory2Game:waterThisCondenser", {
              rate: LT(Tk),
              power: LT(wk)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: kk("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function WT(kk, ek) {
      const Ck = ek.baf2WaterMakers.some((kk => !0 === kk[5]));
      if (!0 === ek.baf2WaterCryo) {
        const Xk = ek.baf2WaterUsedPerS - ek.baf2WaterMadePerS,
          Sk = Ck || Xk <= MT ? 0 : (0, Te.G)(Xk);
        return 0 === Sk ? null : Sk > 1 ? kk("buildAFactory2Game:cryoNextMixers", {
          mixers: String(Sk)
        }) : kk("buildAFactory2Game:cryoNextOne")
      }
      const Xk = Ck ? null : function(kk, ek) {
        const Ck = ek - kk;
        return Ck <= MT ? null : Math.ceil(Ck / rT)
      }(ek.baf2WaterMadePerS, ek.baf2WaterUsedPerS);
      return null === Xk ? null : Xk > 1 ? kk("buildAFactory2Game:waterNextCondensers", {
        condensers: String(Xk)
      }) : kk("buildAFactory2Game:waterNextOne")
    }

    function HT(kk) {
      let {
        item: ek,
        label: Ck,
        note: Xk,
        value: Sk,
        dim: Tk,
        bad: wk
      } = kk;
      return (0, Go.jsxs)("li", {
        className: VS()("Baf2WaterRow", {
          Dim: Tk,
          Bad: wk
        }),
        children: [(0, Go.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, Go.jsx)(JS.d, {
            itemName: ek,
            amount: 0
          })
        }), (0, Go.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, Go.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: Ck
          }), Xk && (0, Go.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: Xk
          })]
        }), (0, Go.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: Sk
        })]
      })
    }

    function vT(kk) {
      return bT.e[kk] ? kk : "Reactor Port"
    }

    function mT(kk) {
      let {
        message: ek
      } = kk;
      const {
        t: Ck
      } = (0, KS.D)(), Xk = !0 === ek.baf2WaterCryo, Sk = (kk, ek) => zT(Ck, Xk, So(kk, ek));
      return (0, Go.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, Go.jsxs)("section", {
          children: [(0, Go.jsxs)("h3", {
            children: [Ck("buildAFactory2Game:waterMakes"), (0, Go.jsx)("span", {
              children: Sk(ek.baf2WaterMadePerS, "+")
            })]
          }), (0, Go.jsxs)("ul", {
            children: [0 === ek.baf2WaterMakers.length && (0, Go.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Ck(Xk ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), ek.baf2WaterMakers.map((kk => {
              let [ek, Xk, Tk, wk, ik, Gk] = kk;
              const Vk = Ck("buildAFactory2Game:powerRunning", {
                amount: String(Tk)
              });
              let Yk = ik > 0 ? Ck("buildAFactory2Game:waterMakerPower", {
                running: Vk,
                power: LT(ik)
              }) : Vk;
              return Gk && (Yk = Ck(0 === Tk && wk <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, Go.jsx)(HT, {
                item: ek,
                label: `${(0,tS.g)(Ck,ek)} \xd7${Xk}`,
                note: Yk,
                value: Tk > 0 || Gk && wk > 0 ? Sk(wk, "+") : Ck("buildAFactory2Game:powerIdle"),
                dim: 0 === Tk && !Gk,
                bad: Gk
              }, ek)
            }))]
          })]
        }), (0, Go.jsxs)("section", {
          children: [(0, Go.jsxs)("h3", {
            children: [Ck("buildAFactory2Game:waterUses"), (0, Go.jsx)("span", {
              children: Sk(ek.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, Go.jsxs)("ul", {
            children: [0 === ek.baf2WaterUsers.length && (0, Go.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Ck(Xk ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), ek.baf2WaterUsers.map((kk => {
              let [ek, Xk, Tk, wk] = kk;
              const ik = bT.e[ek] ? (0, tS.g)(Ck, ek) : ek;
              return (0, Go.jsx)(HT, {
                item: vT(ek),
                label: Xk > 1 ? `${ik} \xd7${Xk}` : ik,
                note: wk ? Ck("buildAFactory2Game:waterPortFirst") : void 0,
                value: Tk > 0 ? Sk(Tk, "\u2212") : Ck("buildAFactory2Game:powerIdle"),
                dim: 0 === Tk
              }, ek)
            }))]
          })]
        })]
      })
    }

    function OT(kk) {
      var ek, Ck, Xk, Sk, Tk;
      let {
        store: wk,
        close: ik
      } = kk;
      const {
        t: Gk
      } = (0, KS.D)(), Vk = (0, GT.f)(wk), Yk = null !== (ek = null === Vk || void 0 === Vk ? void 0 : Vk.baf2WaterStored) && void 0 !== ek ? ek : 0, dk = null !== (Ck = null === Vk || void 0 === Vk ? void 0 : Vk.baf2WaterCap) && void 0 !== Ck ? Ck : 0, uk = null !== (Xk = null === Vk || void 0 === Vk ? void 0 : Vk.baf2WaterMadePerS) && void 0 !== Xk ? Xk : 0, Kk = null !== (Sk = null === Vk || void 0 === Vk ? void 0 : Vk.baf2WaterUsedPerS) && void 0 !== Sk ? Sk : 0, Qk = null !== (Tk = null === Vk || void 0 === Vk ? void 0 : Vk.baf2WaterNetPerS) && void 0 !== Tk ? Tk : uk - Kk, Jk = Vk && tT(Gk, Vk), Pk = Vk && WT(Gk, Vk), xk = !0 === (null === Vk || void 0 === Vk ? void 0 : Vk.baf2WaterCryo);
      return (0, Go.jsx)(wT.e, {
        close: ik,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Go.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, Go.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Go.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== Vk && dk <= 0 ? (0, Go.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, Go.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, Go.jsx)(JS.d, {
                  itemName: xk ? oC.e : Te.i,
                  amount: 0
                })
              }), (0, Go.jsxs)("div", {
                children: [(0, Go.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Gk(xk ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), Vk && (0, Go.jsx)("p", {
                  children: IT(Gk, Vk)
                })]
              })]
            }), (0, Go.jsx)(iT.h, {
              onClick: ik
            })]
          }), Vk && Jk && (0, Go.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, Go.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, Go.jsx)(ET, {
                stored: Yk,
                cap: dk,
                netPerS: Qk,
                cryo: xk,
                rates: hT(Gk, xk, uk, Kk)
              })
            }), (0, Go.jsx)("div", {
              className: VS()("Baf2WaterThis", {
                Bad: Jk.bad
              }),
              children: Jk.text
            }), Vk.baf2WaterDriven && (0, Go.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, Go.jsx)(QS.c, {
                name: "bolt"
              }), Gk(xk ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Pk && (0, Go.jsx)("p", {
              className: "Baf2WaterNext",
              children: Pk
            }), (0, Go.jsx)(mT, {
              message: Vk
            })]
          })]
        })
      })
    }

    function gT(kk) {
      let {
        requests: ek,
        children: Ck
      } = kk;
      return (0, Go.jsx)(cT.Provider, {
        value: ek,
        children: (0, Go.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: kk => {
            kk.repeat && "Enter" === kk.key && (kk.preventDefault(), kk.stopPropagation())
          },
          children: Ck
        })
      })
    }
    class NT {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(kk, ek) {
        const Ck = this.get(kk);
        Ck && null === ek.opLeftMs && null === ek.fuelLeftMs && ek.status === Ck.status ? ek = {
          ...ek,
          opLeftMs: Ck.opLeftMs,
          fuelLeftMs: Ck.fuelLeftMs,
          burning: Ck.burning
        } : this.updates++, this.pos = kk, this.view = ek;
        for (const Xk of this.listeners) Xk()
      }
      get(kk) {
        return null !== this.pos && this.pos[0] === kk[0] && this.pos[1] === kk[1] && this.pos[2] === kk[2] ? this.view : null
      }
      forget(kk) {
        null !== this.get(kk) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
    }

    function BT(kk, ek, Ck, Xk) {
      return "noFuel" === ek && Xk && !Oe(le[kk]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === ek && !0 === (null === Ck || void 0 === Ck ? void 0 : Ck.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === ek && !0 === (null === Ck || void 0 === Ck ? void 0 : Ck.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === ek && !0 === (null === Ck || void 0 === Ck ? void 0 : Ck.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === ek && !0 === (null === Ck || void 0 === Ck ? void 0 : Ck.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : FT(ek, Ck) ? "buildAFactory2Game:machineStatus_noInputShort" : function(kk, ek) {
        const Ck = le[kk];
        if ("noFuel" === ek && void 0 !== Ck.fuels) return Oe(Ck) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (Ck.mobFarm && ("noInput" === ek || "badInput" === ek)) return `buildAFactory2Game:machineStatus_${ek}MobFarm`;
        if ("outputFull" === ek && (void 0 !== Ck.table || Ck.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === ek && ze(Ck)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== Ck.cryoMade && ("noInput" === ek || "noOutlet" === ek || "fluidFull" === ek)) return `buildAFactory2Game:machineStatus_${ek}Mixer`;
        return `buildAFactory2Game:machineStatus_${ek}`
      }(kk, ek)
    }

    function FT(kk, ek) {
      return "noInput" === kk && null !== ek && void 0 !== ek && ek.input && ek.inputShort ? {
        input: ek.input,
        short: ek.inputShort
      } : null
    }

    function kw(kk) {
      return YS(kk) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== kk.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function ew(kk) {
      const ek = (0, tk.rd)(kk);
      return `Baf2Pane Baf2Pane${ek.charAt(0).toUpperCase()}${ek.slice(1)}`
    }

    function Cw(kk, ek) {
      const [Ck, Sk] = (0, Xk.useState)((() => kk.get(ek)));
      return (0, Xk.useEffect)((() => {
        Sk(kk.get(ek));
        const Ck = kk.subscribe((() => {
          Sk(kk.get(ek))
        }));
        return () => {
          Ck(), kk.forget(ek)
        }
      }), [kk, ...ek]), Ck
    }

    function Xw(kk, ek, Ck, Xk) {
      const Sk = le[kk],
        Tk = ek && Sk.couplable ? re(Sk, Ck) : Sk,
        wk = null !== Xk && He(Tk) ? function(kk, ek) {
          var Ck;
          return null !== (Ck = null !== ek && He(kk) ? Be[ek] : void 0) && void 0 !== Ck ? Ck : kk.opMs
        }(Tk, Fe(Xk)) : Tk.opMs;
      return wk === Tk.opMs ? Tk : {
        ...Tk,
        opMs: wk
      }
    }

    function Sw(kk) {
      let {
        running: ek,
        opMs: Ck,
        opLeftMs: Xk,
        updateCount: Sk
      } = kk;
      return (0, Go.jsx)("div", {
        className: VS()("Baf2MachineProgress", {
          Running: ek
        }),
        children: (0, Go.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: Ck / 1e3 + "s",
            animationDelay: null === Xk ? void 0 : (Xk - Ck) / 1e3 + "s"
          }
        }, Sk)
      })
    }

    function ow(kk) {
      let {
        running: ek,
        leftMs: Ck,
        periodMs: Xk,
        updateCount: Sk
      } = kk;
      const {
        t: Tk
      } = (0, KS.D)(), wk = Math.min(Math.max(null !== Ck && void 0 !== Ck ? Ck : 0, 0), Xk), ik = ek && wk > 0, Gk = Tk("buildAFactory2Game:machineBarFuel");
      return (0, Go.jsx)("div", {
        className: VS()("Baf2FuelBurn", {
          Draining: ik
        }),
        role: "img",
        title: Gk,
        "aria-label": Gk,
        children: (0, Go.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: ik ? {
            animationDuration: Xk / 1e3 + "s",
            animationDelay: (wk - Xk) / 1e3 + "s"
          } : {
            transform: `scaleY(${wk/Xk})`
          }
        }, Sk)
      })
    }

    function Tw(kk, ek, Ck) {
      let [Xk, Sk] = Ck;
      const Tk = 1 !== Xk ? uS(ek) : null;
      return {
        amount: Xk,
        have: Sk,
        item: kk(Tk || (0, tS.d)(ek))
      }
    }

    function ww(kk) {
      return He(kk) ? "buildAFactory2Game:machineBarMining" : ve(kk) ? "buildAFactory2Game:machineBarCutting" : void 0 !== kk.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function iw(kk) {
      var ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk, Pk, xk, ck, Ak;
      let {
        kind: yk,
        CT: Uk,
        store: Rk,
        power: lk,
        renderSlot: pk
      } = kk;
      const {
        t: nk
      } = (0, KS.D)(), fk = Cw(Rk, Uk), Zk = le[yk], ak = null !== (ek = null === fk || void 0 === fk ? void 0 : fk.coupled) && void 0 !== ek && ek, qk = null !== (Ck = null === fk || void 0 === fk ? void 0 : fk.couplerLevel) && void 0 !== Ck ? Ck : 1, bk = Xw(yk, ak, qk, null !== (Xk = null === fk || void 0 === fk || null === (Sk = fk.dug) || void 0 === Sk ? void 0 : Sk.item) && void 0 !== Xk ? Xk : null), rk = null !== (Tk = null === fk || void 0 === fk ? void 0 : fk.status) && void 0 !== Tk ? Tk : null, Mk = null !== (wk = null === fk || void 0 === fk ? void 0 : fk.power) && void 0 !== wk ? wk : null, jk = null !== (ik = null === fk || void 0 === fk ? void 0 : fk.opLeftMs) && void 0 !== ik ? ik : null, Lk = null !== (Gk = null === fk || void 0 === fk ? void 0 : fk.dug) && void 0 !== Gk ? Gk : null, zk = null !== Lk && He(Zk) ? Be[null !== (Vk = Fe(Lk.item)) && void 0 !== Vk ? Vk : ""] : void 0, hk = void 0 === zk ? null : 6e4 / zk, Dk = null !== (Yk = null === fk || void 0 === fk ? void 0 : fk.powerCap) && void 0 !== Yk ? Yk : 4e3, Ek = null !== (dk = null === fk || void 0 === fk ? void 0 : fk.tier) && void 0 !== dk ? dk : null, sk = void 0 !== bk.powerMade, Ik = null !== Zk.fuelSlot ? pk(Zk.fuelSlot) : null, tk = be(Zk), Wk = !ak && !0 === (null === fk || void 0 === fk ? void 0 : fk.fuelFed), Hk = !ak && !0 === (null === fk || void 0 === fk ? void 0 : fk.fuelFeeds), vk = null !== Zk.fuelSlot && !ak, mk = null !== (uk = null === fk || void 0 === fk ? void 0 : fk.fuelLeftMs) && void 0 !== uk ? uk : null, Ok = function(kk, ek, Ck) {
        var Xk;
        const Sk = null === ek ? void 0 : ge[ek];
        return Math.max(null !== (Xk = null !== Sk && void 0 !== Sk ? Sk : Ck) && void 0 !== Xk ? Xk : 0, kk.opMs)
      }(bk, null !== (Kk = null === fk || void 0 === fk ? void 0 : fk.burning) && void 0 !== Kk ? Kk : null, mk), gk = null !== (Qk = null === fk || void 0 === fk ? void 0 : fk.fuelKeep) && void 0 !== Qk ? Qk : null, Nk = null === rk ? null : BT(yk, rk, fk, Wk), Bk = null === rk ? null : FT(rk, fk);
      return (0, Go.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, Go.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Go.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: nk((0, tS.d)(yk))
          }), Lk && (0, Go.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [nk("Tree Cutter" === yk ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, Go.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Go.jsx)(JS.d, {
                itemName: Lk.item,
                amount: 0
              })
            }), (0, Go.jsx)(PS.c, {
              text: Lk.name
            })]
          }), null !== hk && (0, Go.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: nk("buildAFactory2Game:machineDigsFixed", {
              perMin: String(hk)
            })
          }), (null === fk || void 0 === fk ? void 0 : fk.field) && (0, Go.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, Go.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Go.jsx)(JS.d, {
                itemName: "Wheat",
                amount: 0
              })
            }), nk("buildAFactory2Game:machineField", {
              planted: String(fk.field[0]),
              ripe: String(fk.field[1])
            })]
          }), (0, Go.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Go.jsxs)("div", {
              className: VS()("Baf2MachineColumn", {
                Baf2Burns: vk
              }),
              children: [null !== bk.inputSlot && (0, Go.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, Go.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: nk(kw(bk))
                }), pk(bk.inputSlot)]
              }), null !== Zk.fuelSlot && !ak && (0, Go.jsxs)("div", {
                className: VS()("Baf2MachineSlot", {
                  Baf2FuelFed: Wk
                }),
                children: [(0, Go.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [Wk && (0, Go.jsx)(QS.c, {
                    name: "fire"
                  }), nk("buildAFactory2Game:machineFuel")]
                }), (0, Go.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, Go.jsx)(ow, {
                    running: "running" === rk,
                    leftMs: mk,
                    periodMs: Ok,
                    updateCount: Rk.updateCount
                  }), Ik]
                })]
              }), null !== Zk.fuelSlot && ak && (0, Go.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, Go.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: nk("buildAFactory2Game:machineFuel")
                }), (0, Go.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: nk("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": nk("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, Go.jsx)(QS.c, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, Go.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, Go.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: nk(ww(bk))
              }), (0, Go.jsx)(Sw, {
                running: "running" === rk,
                opMs: bk.opMs,
                opLeftMs: jk,
                updateCount: Rk.updateCount
              })]
            }), bk.outputSlots.length > 0 && (0, Go.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Go.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: nk("buildAFactory2Game:machineOutput")
              }), (0, Go.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: bk.outputSlots.map((kk => (0, Go.jsx)("div", {
                  children: pk(kk)
                }, kk)))
              })]
            }), null !== Mk && sk && (0, Go.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, Go.jsx)("div", {
                style: {
                  height: 100 * Mk / Dk + "%"
                }
              })
            })]
          }), vk && null !== gk && (0, Go.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Go.jsx)(QS.c, {
              name: "arrows-rotate"
            }), nk(ve(bk) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(gk)
            })]
          }), (Wk || Hk) && (0, Go.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Go.jsx)(QS.c, {
              name: "fire"
            }), nk(Wk ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), Zk.couplable && (0, Go.jsx)(aT, {
            kind: yk,
            tier: Ek,
            coupled: ak,
            level: qk,
            slot: tk === Zk.fuelSlot ? Ik : null !== tk ? pk(tk) : null
          }), null !== Mk && !sk && !0 === (null === fk || void 0 === fk ? void 0 : fk.reactorPowered) && (0, Go.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: nk("buildAFactory2Game:machineReactorPowered")
          }), null !== Mk && !sk && !0 !== (null === fk || void 0 === fk ? void 0 : fk.reactorPowered) && (0, Go.jsx)(QT, {
            stored: Mk,
            cap: Dk,
            rates: null !== (Jk = null === fk || void 0 === fk ? void 0 : fk.powerRates) && void 0 !== Jk ? Jk : null
          }), (null === fk || void 0 === fk ? void 0 : fk.water) && (0, Go.jsx)(sT, {
            water: fk.water,
            at: Uk,
            side: fk.cryo ? "waterIn" : null
          }), (null === fk || void 0 === fk ? void 0 : fk.cryo) && (0, Go.jsx)(sT, {
            water: fk.cryo,
            at: Uk,
            side: "cryoOut"
          }), null !== fk && void 0 !== fk && fk.inertCoupler ? (0, Go.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: nk("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, tS.g)(nk, fk.inertCoupler)
            })
          }) : null !== Nk && (0, Go.jsx)("div", {
            className: VS()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== rk
            }),
            children: nk(Nk, Bk ? Tw(nk, Bk.input, Bk.short) : void 0)
          })]
        }), (0, Go.jsxs)("div", {
          className: VS()("Baf2MachineSide", {
            Baf2SynthSide: ze(Zk)
          }),
          children: [ze(Zk) && (0, Go.jsx)(fT, {
            CT: Uk,
            taught: null !== (Pk = null === fk || void 0 === fk ? void 0 : fk.taught) && void 0 !== Pk ? Pk : null
          }, Uk.join(",")), sk && (0, Go.jsx)(PT, {
            kind: yk,
            def: bk,
            CT: Uk,
            power: lk,
            stored: null !== Mk && void 0 !== Mk ? Mk : 0,
            cap: Dk
          }), Fk(Zk) && (0, Go.jsx)(lT, {
            CT: Uk,
            input: null !== (xk = null === fk || void 0 === fk ? void 0 : fk.input) && void 0 !== xk ? xk : null,
            drops: null !== (ck = null === fk || void 0 === fk ? void 0 : fk.farm) && void 0 !== ck ? ck : null,
            seconds: String(bk.opMs / 1e3)
          }), !sk && !Fk(Zk) && !ze(Zk) && (0, Go.jsx)(Io, {
            kind: yk,
            def: bk,
            input: null !== (Ak = null === fk || void 0 === fk ? void 0 : fk.input) && void 0 !== Ak ? Ak : null,
            tier: null !== Ek && void 0 !== Ek ? Ek : 1,
            noSeeds: !0 === (null === fk || void 0 === fk ? void 0 : fk.noSeeds)
          })]
        })]
      })
    }

    function Gw(kk, ek, Ck, Xk) {
      var Sk;
      const Tk = le[kk],
        wk = [Tk.inputSlot, Tk.fuelSlot, ...null !== (Sk = Tk.inputSlots) && void 0 !== Sk ? Sk : []].filter((kk => null !== kk));
      return {
        render: Sk => {
          let {
            CT: Tk,
            renderSlot: wk
          } = Sk;
          return (0, Go.jsx)(gT, {
            requests: Xk,
            children: (0, Go.jsx)(iw, {
              kind: kk,
              CT: Tk,
              store: ek,
              power: Ck,
              renderSlot: wk
            })
          })
        },
        quickMoveRange: wk.length > 0 ? [Math.min(...wk), Math.max(...wk) + 1] : [0, 0],
        className: ew(kk)
      }
    }
    const Vw = "Assembler";

    function Yw(kk) {
      var ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk;
      let {
        CT: Yk,
        store: dk,
        renderSlot: uk
      } = kk;
      const {
        t: Kk
      } = (0, KS.D)(), Qk = Cw(dk, Yk), Jk = null !== (ek = null === Qk || void 0 === Qk ? void 0 : Qk.tier) && void 0 !== ek ? ek : 1, Pk = null !== (Ck = null === Qk || void 0 === Qk ? void 0 : Qk.taught) && void 0 !== Ck ? Ck : null, xk = se(Vw, {
        coupled: !1,
        taught: Pk
      }), ck = null !== (Xk = xk.bench) && void 0 !== Xk ? Xk : null, Ak = null !== (Sk = null === Qk || void 0 === Qk ? void 0 : Qk.status) && void 0 !== Sk ? Sk : null, yk = null !== (Tk = null === Qk || void 0 === Qk ? void 0 : Qk.power) && void 0 !== Tk ? Tk : null, Uk = null !== (wk = null === Qk || void 0 === Qk ? void 0 : Qk.powerCap) && void 0 !== wk ? wk : 4e3;
      return (0, Go.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, Go.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Go.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Kk((0, tS.d)(Vw))
          }), ck && (0, Go.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Kk("buildAFactory2Game:benchMakes"), (0, Go.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, Go.jsx)(JS.d, {
                itemName: ck.output,
                amount: 0
              })
            }), (null === Qk || void 0 === Qk ? void 0 : Qk.taughtName) && (0, Go.jsx)(PS.c, {
              text: Qk.taughtName
            }), ck.outputAmount > 1 && (0, Go.jsxs)("span", {
              children: ["\xd7", ck.outputAmount]
            })]
          }), !ck && (0, Go.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Kk("buildAFactory2Game:benchTeachHint")
          }), (0, Go.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Go.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (ik = xk.inputSlots) && void 0 !== ik ? ik : []).map(((kk, ek) => {
                const Ck = null === ck || void 0 === ck ? void 0 : ck.inputs[ek];
                return (0, Go.jsxs)("div", {
                  className: VS()("Baf2BenchInput", {
                    Spare: !Ck
                  }),
                  children: [(0, Go.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [uk(kk), Ck && (0, Go.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, Go.jsx)(JS.d, {
                        itemName: Ck.item,
                        amount: 0
                      })
                    })]
                  }), (0, Go.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: Ck ? `\xd7${Ck.amount}` : "\xa0"
                  })]
                }, kk)
              }))
            }), (0, Go.jsx)(Sw, {
              running: "running" === Ak,
              opMs: xk.opMs,
              opLeftMs: null !== (Gk = null === Qk || void 0 === Qk ? void 0 : Qk.opLeftMs) && void 0 !== Gk ? Gk : null,
              updateCount: dk.updateCount
            }), (0, Go.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Go.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Kk("buildAFactory2Game:machineOutput")
              }), (0, Go.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: xk.outputSlots.map((kk => (0, Go.jsx)("div", {
                  children: uk(kk)
                }, kk)))
              })]
            })]
          }), null !== yk && (0, Go.jsx)(QT, {
            stored: yk,
            cap: Uk,
            rates: null !== (Vk = null === Qk || void 0 === Qk ? void 0 : Qk.powerRates) && void 0 !== Vk ? Vk : null
          }), null !== Ak && (0, Go.jsx)("div", {
            className: VS()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Ak
            }),
            children: Kk(BT(Vw, Ak, Qk, !1))
          }), ck && ck.inputs.length > 1 && (0, Go.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Kk("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, Go.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, Go.jsx)(Wo, {
            taught: Pk,
            tier: Jk
          }), ck && (0, Go.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Kk("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function dw(kk) {
      var ek;
      const Ck = null !== (ek = le[Vw].inputSlots) && void 0 !== ek ? ek : [];
      return {
        render: ek => {
          let {
            CT: Ck,
            renderSlot: Xk
          } = ek;
          return (0, Go.jsx)(Yw, {
            CT: Ck,
            store: kk,
            renderSlot: Xk
          })
        },
        quickMoveRange: [Math.min(...Ck), Math.max(...Ck) + 1],
        className: ew(Vw)
      }
    }
    var uw = Ck(116),
      Kw = Ck(1414),
      Qw = Ck(4162);
    const Jw = 600,
      Pw = .5,
      xw = 4,
      Aw = 1200,
      yw = 140,
      Uw = 100,
      Rw = 32,
      lw = 16,
      pw = 100.5,
      nw = 90,
      fw = 1.5,
      Zw = 50;

    function aw(kk) {
      switch (yC(kk)) {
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
    const qw = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function bw(kk) {
      const ek = Math.ceil(60 * kk / Uw);
      return {
        fuel: Math.max(Rw, ek),
        waste: Math.max(lw, ek)
      }
    }

    function rw(kk, ek, Ck) {
      const [Xk, Sk, Tk] = [kk - 2, ek - 2, Ck - 2];
      return 2 * (Xk * Sk + Sk * Tk + Tk * Xk) * yw
    }

    function Mw(kk, ek, Ck) {
      return Math.max(0, kk - 2) * Math.max(0, ek - 2) * Math.max(0, Ck - 2)
    }

    function jw(kk, ek) {
      const [Ck, Xk, Sk] = kk, Tk = Ck * Xk * Sk, wk = new Float32Array(Tk);
      let ik = 0,
        Gk = 0,
        Vk = 0,
        Yk = 0,
        dk = 0;
      const uk = (kk, Tk, wk) => kk < 0 || kk >= Ck || Tk < 0 || Tk >= Xk || wk < 0 || wk >= Sk ? 0 : ek[(Tk * Sk + wk) * Ck + kk];
      for (let Pk = 0; Pk < Xk; Pk++)
        for (let kk = 0; kk < Sk; kk++)
          for (let Xk = 0; Xk < Ck; Xk++) {
            const Tk = (Pk * Sk + kk) * Ck + Xk,
              Kk = ek[Tk];
            if (1 === Kk) {
              ik++;
              let ek = 0;
              for (const [Ck, Sk, Tk] of qw) {
                const wk = uk(Xk + Ck, Pk + Sk, kk + Tk);
                1 !== wk && 2 !== wk || ek++
              }
              wk[Tk] = Jw * (1 + Pw * Math.min(ek, xw)), Yk += wk[Tk]
            } else if (2 === Kk) Gk++;
            else if (3 === Kk) {
              Vk++;
              qw.some((ek => {
                let [Ck, Sk, Tk] = ek;
                return 1 === uk(Xk + Ck, Pk + Sk, kk + Tk)
              })) && (dk += Aw)
            }
          }
      const Kk = rw(Ck + 2, Xk + 2, Sk + 2),
        Qk = Math.min(Yk, dk, Kk),
        Jk = ik > 0 ? Yk * Uw / ik : 0;
      return {
        rods: ik,
        graphite: Gk,
        channels: Vk,
        fuelHeat: Yk,
        cooling: dk,
        size: Kk,
        max: Qk,
        vol: Tk,
        powerPerUnit: Jk,
        pelletsPerMin: Jk > 0 ? Qk / Jk * 60 : 0,
        waterPerS: Qk * Te.n,
        rodHeat: wk
      }
    }
    const Lw = 0,
      zw = 1,
      hw = 6,
      Dw = 7,
      Ew = 8;

    function sw(kk, ek) {
      const [Ck, Xk, Sk] = kk, Tk = new Uint8Array(Ck * Xk * Sk), wk = (kk, Tk, wk) => kk < 0 || kk >= Ck || Tk < 0 || Tk >= Xk || wk < 0 || wk >= Sk ? 0 : ek[(Tk * Sk + wk) * Ck + kk];
      for (let ik = 0; ik < Xk; ik++)
        for (let kk = 0; kk < Sk; kk++)
          for (let Xk = 0; Xk < Ck; Xk++) {
            const Gk = (ik * Sk + kk) * Ck + Xk,
              Vk = ek[Gk];
            if (1 === Vk) {
              let ek = 0;
              for (const [Ck, Sk, Tk] of qw) {
                const Gk = wk(Xk + Ck, ik + Sk, kk + Tk);
                ek += 1 === Gk || 2 === Gk ? 1 : 0
              }
              Tk[Gk] = zw + Math.min(ek, xw)
            } else if (3 === Vk) {
              const ek = qw.some((ek => {
                let [Ck, Sk, Tk] = ek;
                return 1 === wk(Xk + Ck, ik + Sk, kk + Tk)
              }));
              Tk[Gk] = ek ? hw : Dw
            } else 2 === Vk && (Tk[Gk] = Ew)
          }
      return Tk
    }

    function Iw(kk) {
      return kk.fuelHeat <= kk.cooling && kk.fuelHeat <= kk.size ? "fuel" : kk.cooling <= kk.size ? "cooling" : "size"
    }
    const tw = nw;

    function Ww(kk, ek, Ck) {
      return Math.round(kk * ek * Ck * 25e3 * (1 + .25 * (Math.min(kk, ek, Ck) - 2)))
    }

    function Hw(kk) {
      return Math.max(0, Math.min(Te.e, kk))
    }

    function vw(kk, ek, Ck) {
      const Xk = ek * Hw(Ck);
      return kk <= 0 ? 0 : Xk > 0 ? Math.min(200, 100 * kk / Xk) : 200
    }

    function mw(kk, ek) {
      const Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? fw : 1;
      return Math.min(kk.fuelHeat * Ck, kk.cooling * Hw(ek), kk.size * Ck)
    }

    function Ow(kk) {
      return 2 + kk / 10
    }
    const gw = "buildAFactory2Game:";

    function Nw(kk) {
      var ek;
      return null !== (ek = kk.baf2RxMood) && void 0 !== ek ? ek : function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const Ck = [
          ["calm", 50],
          ["warm", tw],
          ["hot", pw]
        ];
        for (const [Xk, Sk] of Ck)
          if (kk < Sk + (Xk === ek ? 3 : 0)) return Xk;
        return "alarm"
      }(kk.baf2RxHeat)
    }
    const Bw = 120;

    function Fw(kk) {
      const ek = kk.baf2RxState;
      if ("running" === ek && kk.baf2RxHeat > pw) return {
        label: `${gw}rxState_tooHot`,
        tone: "bad",
        fix: `${gw}rxFix_tooHot`
      };
      switch (ek) {
        case "running":
          return {
            label: `${gw}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${gw}rxState_idle`, tone: "off", fix: `${gw}rxFix_idle`
          };
        case "scram":
          return {
            label: `${gw}rxState_scram`, tone: "off", fix: kk.baf2RxHeat < Zw ? `${gw}rxFix_scramCool` : `${gw}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${gw}rxState_${ek}`, tone: "off", fix: `${gw}rxFix_${ek}`
          };
        case "melted":
          return {
            label: `${gw}rxState_melted`, tone: "bad", fix: `${gw}rxFix_melted`
          };
        default:
          return {
            label: `${gw}rxState_${ek}`, tone: "warn", fix: `${gw}rxFix_${ek}`
          }
      }
    }

    function ki(kk) {
      const [ek, Ck, Xk] = kk.baf2RxStats;
      return {
        fuelHeat: ek,
        cooling: Ck * (kk.baf2RxCryo ? Math.max(1, Hw(kk.baf2RxWater / 100)) : 1),
        size: Xk
      }
    }

    function ei(kk) {
      var ek;
      const Ck = "idle" === kk.baf2RxState || "running" === kk.baf2RxState && kk.baf2RxHeat <= pw || "scram" === kk.baf2RxState && kk.baf2RxHeat < Zw;
      if (0 === (kk.baf2RxFlags & Ik) || !kk.baf2RxFormed || !Ck) return null;
      const {
        fuelHeat: Xk,
        cooling: Sk,
        size: Tk
      } = ki(kk), wk = Math.min(Xk, Sk, Tk), ik = Iw({
        fuelHeat: Xk,
        cooling: Sk,
        size: Tk
      }), Gk = "cooling" === ik && !0 === kk.baf2RxCryoOpen && !kk.baf2RxCryo, Vk = null !== (ek = kk.baf2RxCells) && void 0 !== ek ? ek : "", Yk = ("fuel" === ik || "cooling" === ik && !0 === kk.baf2RxCryo) && Vk.length > 0 && !Vk.includes(String(0)), dk = Gk ? "Cryo" : "scram" === kk.baf2RxState ? "Off" : "";
      return wk < 12e3 ? {
        key: `${gw}rxGrow_${Yk?"full":ik}${dk}`,
        amount: wk
      } : null
    }

    function Ci(kk, ek) {
      return kk[0] === ek[0] && kk[1] === ek[1] && kk[2] === ek[2]
    }

    function Xi(kk) {
      return [...kk].sort(((kk, ek) => Number(ek[2] < ek[1]) - Number(kk[2] < kk[1])))
    }

    function Si(kk, ek) {
      return ek.some((ek => {
        let [Ck, Xk] = ek;
        return !(Xk <= 0) && ["edge", "cap", "wall", "inside"].some((ek => Ck === gC(kk, ek)))
      }))
    }

    function oi(kk, ek, Ck) {
      const Xk = kk.baf2RxFuel - kk.baf2RxPu > 0 ? Ck : 0;
      return {
        full: kk.baf2RxWaste > ek - 3,
        fullInS: Xk > 0 ? Math.max(0, ek - kk.baf2RxWaste) / Xk : null
      }
    }
    const Ti = {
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

    function wi(kk) {
      return ii[kk]
    }
    const ii = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function Gi(kk) {
      let [ek, Ck, Xk] = kk;
      return Math.ceil(rw(ek, Ck, Xk) * Te.n)
    }

    function Vi(kk, ek) {
      return "battery" === kk ? ek[0] * ek[1] * ek[2] : function(kk) {
        let [ek, Ck, Xk] = kk;
        return ek * Ck * Xk - Math.max(0, ek - 2) * Math.max(0, Ck - 2) * Math.max(0, Xk - 2)
      }(ek) - 1
    }

    function Yi(kk) {
      const ek = Math.max(0, kk);
      if (ek < 10) return String(Math.round(10 * ek) / 10);
      if (ek < 1e4) return Math.round(ek).toLocaleString("en-US");
      if (ek < 1e6) return `${ek<1e5?(Math.floor(ek/100)/10).toFixed(1):Math.floor(ek/1e3)}k`;
      const Ck = ek / 1e6;
      return `${Ck<10?(Math.floor(100*Ck)/100).toFixed(2):Ck<100?(Math.floor(10*Ck)/10).toFixed(1):Math.floor(Ck)}M`
    }

    function di(kk) {
      return kk <= 0 ? "0" : kk >= 10 ? String(Math.round(kk)) : kk.toFixed(kk >= 1 ? 1 : 2)
    }

    function ui(kk) {
      const ek = IC(kk, 0),
        Ck = IC(kk, hC(kk) - 1);
      return {
        lo: [Math.min(ek[0], Ck[0]), Math.min(ek[1], Ck[1]), Math.min(ek[2], Ck[2])],
        hi: [Math.max(ek[0], Ck[0]) + 1, Math.max(ek[1], Ck[1]) + 1, Math.max(ek[2], Ck[2]) + 1]
      }
    }
    const Ki = "buildAFactory2Game:",
      Qi = [`${Ki}colNorth`, `${Ki}colEast`, `${Ki}colSouth`, `${Ki}colWest`];

    function Ji(kk) {
      return function(kk) {
        if (!Number.isFinite(kk)) return "";
        const ek = Math.max(1, Math.round(kk));
        if (ek < 60) return `${ek}s`;
        const Ck = ek % 60;
        return 0 === Ck ? ek / 60 + "m" : `${Math.floor(ek/60)}m ${Ck}s`
      }(function(kk) {
        const ek = NC.FOCUS_BY_LASERS[Math.max(0, Math.min(4, kk))];
        return ek > 0 ? NC.NOVA_FOCUS / ek : 1 / 0
      }(kk))
    }

    function Pi(kk) {
      const ek = Math.abs(Math.round(kk));
      return ek < 1e3 ? Math.round(kk).toLocaleString("en-US") : ek < 1e6 ? `${ek<1e5?(kk/1e3).toFixed(1).replace(/\.0$/,""):Math.round(kk/1e3)}k` : `${(kk/1e6).toFixed(ek<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function xi(kk, ek, Ck) {
      if (XX(ek) >= 0) {
        const ek = function(kk, ek) {
          return kk.find((kk => {
            let {
              focus: Ck
            } = kk;
            return Ck[0] === ek[0] && Ck[2] === ek[2] && (ek[1] === Ck[1] || ek[1] === Ck[1] - 1)
          }))
        }(kk, Ck);
        if (!ek) return null;
        const Sk = function(kk) {
          let ek = 0,
            Ck = 0;
          for (let Xk = 0; Xk < 4; Xk++) ek += kk.laser[Xk] ? 1 : 0, Ck += kk.live[Xk] ? 1 : 0;
          return {
            lasers: ek,
            live: Ck,
            focusPerS: NC.FOCUS_BY_LASERS[Ck],
            drawPerS: NC.LASER_DRAW * Ck
          }
        }({
          laser: ek.lasers,
          live: ek.live
        });
        if (0 === Sk.lasers || "noLasers" === ek.state) return {
          key: `${Ki}lookColNoLasers`
        };
        if (0 === Sk.live) return {
          key: `${Ki}lookColOff_blocked`
        };
        if (!(ek.on && Sk.live > 0) && ("running" !== (Xk = ek.state) && "slowed" !== Xk)) return {
          key: `${Ki}lookColOff_${ek.state}`
        };
        if (Sk.live < Sk.lasers) return {
          key: `${Ki}lookColLasersSome`,
          params: {
            lasers: String(Sk.lasers),
            live: String(Sk.live)
          }
        };
        const Tk = ek.open.filter(Boolean).length;
        return Tk < 4 ? {
          key: `${Ki}lookColLasersSpots`,
          params: {
            live: String(Sk.live),
            spots: String(Tk),
            time: Ji(Sk.live)
          }
        } : {
          key: `${Ki}lookColLasers`,
          params: {
            live: String(Sk.live),
            time: Ji(Sk.live)
          }
        }
      }
      var Xk;
      if (!SX(ek)) return null;
      const Sk = function(kk, ek) {
        for (const Ck of kk) {
          const kk = iX(Ck.focus, [ek[0], ek[1], ek[2]]);
          if (kk && kk.ki === NC.LASER_D && Ck.lasers[kk.dir]) return {
            entry: Ck,
            dir: kk.dir
          }
        }
        return null
      }(kk, Ck);
      if (!Sk) return {
        key: `${Ki}lookLaserNoCollider`
      };
      const {
        entry: Tk,
        dir: wk
      } = Sk;
      return Tk.open[wk] ? Tk.live[wk] ? {
        key: Tk.on ? `${Ki}lookLaserFiring` : `${Ki}lookLaserReady`
      } : {
        key: `${Ki}lookLaserBlocked`
      } : {
        key: `${Ki}lookLaserClosed`
      }
    }

    function ci(kk, ek) {
      const Ck = [];
      for (let Xk = 1; Xk < NC.LASER_D; Xk++) kk & 1 << ek * (NC.LASER_D - 1) + Xk - 1 && Ck.push(Xk);
      return Ck
    }
    const Ai = {
      firing: `${Ki}colSlotFiring`,
      ready: `${Ki}colSlotReady`,
      blocked: `${Ki}colSlotBlocked`,
      empty: `${Ki}colSlotEmpty`,
      closed: `${Ki}colSlotClosed`
    };

    function yi(kk, ek, Ck, Xk) {
      let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Tk = Ve(kk),
        wk = Ve(ek),
        ik = Ve(Ck),
        Gk = ik.filter(Boolean).length,
        Vk = Tk.filter(Boolean).length,
        Yk = [0, 1, 2, 3].map((kk => wk[kk] ? Tk[kk] ? ik[kk] ? Xk ? "firing" : "ready" : "blocked" : (kk => ci(Sk, kk).length > 0)(kk) ? "blocked" : "empty" : "closed")),
        dk = Yk.indexOf("blocked"),
        uk = dk < 0 && Vk > 0 ? Yk.indexOf("empty") : -1;
      return Yk.map(((kk, ek) => {
        const Ck = ek === dk ? {
          key: `${Ki}colSlotClear`
        } : ek === uk ? {
          key: `${Ki}colSlotAdd`,
          params: {
            time: Ji(Math.min(4, Gk + 1))
          }
        } : null;
        return {
          dir: ek,
          tone: kk,
          title: {
            key: "blocked" !== kk || Tk[ek] ? Ai[kk] : `${Ki}colSlotGap`,
            keys: {
              dir: Qi[ek]
            }
          },
          hint: Ck
        }
      }))
    }

    function Ui(kk) {
      var ek;
      return "noPower" === kk.baf2ColState && kk.baf2ColRxState ? Fw({
        baf2RxState: kk.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (ek = kk.baf2ColRxHeat) && void 0 !== ek ? ek : 0
      }) : null
    }

    function Ri(kk) {
      const ek = Ve(kk.baf2ColSpots).filter(Boolean).length,
        Ck = Ve(kk.baf2ColLive);
      let Xk = 0,
        Sk = 0;
      return Ve(kk.baf2ColLasers).forEach(((kk, ek) => {
        kk && (Xk++, Sk += Ck[ek] ? 0 : 1)
      })), Sk > 0 ? {
        key: `${Ki}colSubSome`,
        params: {
          blocked: String(Sk),
          lasers: String(Xk)
        }
      } : ek < 4 ? {
        key: `${Ki}colSubSpots`,
        params: {
          lasers: String(Xk),
          spots: String(ek)
        }
      } : {
        key: `${Ki}colSub`,
        params: {
          lasers: String(Xk)
        }
      }
    }

    function li(kk) {
      const ek = Ui(kk);
      if ("idle" === kk.baf2ColRxState && ek) return {
        key: `${Ki}colState_noPowerIdle`
      };
      if (ek) return {
        key: `${Ki}colState_noPowerReactor`,
        keys: {
          state: ek.label
        }
      };
      if ("noInput" !== kk.baf2ColState) return {
        key: `${Ki}colState_${kk.baf2ColState}`
      };
      const Ck = String(Math.max(0, NC.NOVA_SA - kk.baf2ColSa)),
        Xk = String(Math.max(0, NC.NOVA_GD - kk.baf2ColGd));
      return "0" !== Ck && "0" !== Xk ? {
        key: `${Ki}colState_noInput`,
        params: {
          sa: Ck,
          gd: Xk
        }
      } : "0" !== Ck ? {
        key: `${Ki}colState_noStarAlloy`,
        params: {
          sa: Ck
        }
      } : "0" !== Xk ? {
        key: `${Ki}colState_noGlowDust`,
        params: {
          gd: Xk
        }
      } : {
        key: `${Ki}colState_running`
      }
    }

    function ni(kk) {
      return kk.baf2ColP < 0 ? `${Ki}colNext` : function(kk) {
        const ek = kk.baf2ColState;
        return kk.baf2ColP >= 0 && ("blocked" === ek || "noLasers" === ek || "noPower" === ek)
      }(kk) ? `${Ki}colStalled` : null === fi(kk) ? `${Ki}colMaking` : `${Ki}colNovaIn`
    }

    function fi(kk) {
      if (kk.baf2ColP < 0 || kk.baf2ColWant <= 0) return null;
      const ek = kk.baf2ColFocusPerS * Math.min(1, kk.baf2ColDraw / kk.baf2ColWant);
      return ek > 0 ? Math.max(0, NC.NOVA_FOCUS - kk.baf2ColP) / ek : null
    }

    function Zi(kk, ek) {
      const Ck = [];
      for (let Xk = 1; Xk <= 3; Xk++) {
        const Sk = [kk[0], kk[1] - Xk, kk[2]];
        if (!ek(Sk)) return Ck;
        Ck.push(Sk)
      }
      return []
    }

    function ai(kk, ek) {
      const Ck = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let Xk = 0; Xk < 4; Xk++) {
        const Sk = Xk,
          Tk = wX(kk.focus, Sk, NC.LASER_D);
        if (kk.lasers[Xk] || !kk.open[Xk] || !ek(Tk)) continue;
        const wk = [];
        for (let Ck = 1; Ck < NC.LASER_D; Ck++) {
          const Xk = wX(kk.focus, Sk, Ck);
          ek(Xk) || wk.push(Xk)
        }
        Ck.supports.push(...Zi(Tk, ek)), 0 === wk.length ? Ck.free.push(Tk) : (Ck.blocked.push(Tk), Ck.gaps.push(...wk))
      }
      return Ck
    }
    const qi = NC.LASER_D - .25,
      bi = 4,
      ri = 2,
      Mi = 16;
    const ji = {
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
        blendMode: Qw.c.Standard,
        soft: !0
      },
      Li = {
        green: ji,
        pink: {
          ...ji,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function zi(kk, ek) {
      const Ck = {
        ...ek.params
      };
      for (const [Sk, Tk] of Object.entries(null !== (Xk = ek.keys) && void 0 !== Xk ? Xk : {})) {
        var Xk;
        Ck[Sk] = kk(Tk)
      }
      return Ck
    }
    const Di = "buildAFactory2Game:",
      Ei = 2 * NC.LASER_D + 1,
      si = NC.LASER_D;

    function Ii(kk) {
      return kk(`${Di}colFocusTip`, {
        need: Pi(NC.NOVA_FOCUS)
      })
    }

    function ti(kk, ek) {
      return kk(ek.key, zi(kk, ek))
    }

    function Wi(kk) {
      const ek = kk.getStatus();
      return {
        status: ek,
        entry: ek ? kk.entryAtRoot(ek.baf2ColAt) : void 0
      }
    }

    function Hi(kk, ek) {
      return {
        left: 100 * (si + kk) / Ei + "%",
        top: 100 * (si + ek) / Ei + "%"
      }
    }

    function vi(kk) {
      let {
        status: ek,
        entry: Ck
      } = kk;
      const Xk = Ve(ek.baf2ColLasers),
        Sk = Ve(ek.baf2ColSpots),
        Tk = Ve(ek.baf2ColLive),
        wk = !0 === (null === Ck || void 0 === Ck ? void 0 : Ck.on),
        ik = NC.LASER_D,
        Gk = [];
      for (let Kk = 0; Kk < 4; Kk++) {
        const [kk, , ek] = TX[Kk];
        if (Tk[Kk]) {
          const Ck = 100 * (ik - 1) / Ei,
            Xk = kk + ek > 0 ? 100 * (si + 1) / Ei : 100 * (si - (ik - 1)) / Ei,
            Sk = 100 * (si + .35) / Ei,
            Tk = 30 / Ei,
            Vk = 0 !== kk ? {
              left: `${Xk}%`,
              width: `${Ck}%`,
              top: `${Sk}%`,
              height: `${Tk}%`
            } : {
              top: `${Xk}%`,
              height: `${Ck}%`,
              left: `${Sk}%`,
              width: `${Tk}%`
            };
          Gk.push((0, Go.jsx)("i", {
            className: VS()("Baf2ColDiagramBeam", {
              Off: !wk
            }),
            style: Vk
          }, `beam${Kk}`))
        }
        const Ck = Xk[Kk] ? "Baf2ColDiagramLaser" : Sk[Kk] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        Gk.push((0, Go.jsx)("i", {
          className: Ck,
          style: Hi(kk * ik, ek * ik)
        }, `spot${Kk}`))
      }
      for (let Kk = 0; Kk < 4; Kk++) {
        if (Xk[Kk] || !Sk[Kk]) continue;
        const [kk, , Ck] = TX[Kk];
        for (const Xk of ci(null !== (Vk = ek.baf2ColGaps) && void 0 !== Vk ? Vk : 0, Kk)) {
          var Vk;
          Gk.push((0, Go.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: Hi(kk * Xk, Ck * Xk)
          }, `gap${Kk},${Xk}`))
        }
      }
      for (const [Kk, , Qk] of null !== (Yk = null === Ck || void 0 === Ck ? void 0 : Ck.blockers) && void 0 !== Yk ? Yk : []) {
        var Yk, dk, uk;
        const kk = Kk - (null !== (dk = null === Ck || void 0 === Ck ? void 0 : Ck.focus[0]) && void 0 !== dk ? dk : 0),
          ek = Qk - (null !== (uk = null === Ck || void 0 === Ck ? void 0 : Ck.focus[2]) && void 0 !== uk ? uk : 0);
        Gk.push((0, Go.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: Hi(kk, ek)
        }, `block${kk},${ek}`))
      }
      return (0, Go.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [Gk, (0, Go.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function mi(kk) {
      let {
        status: ek
      } = kk;
      const {
        t: Ck
      } = (0, KS.D)(), Xk = Ve(ek.baf2ColLive).filter(Boolean).length;
      return (0, Go.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, Go.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Ii(Ck),
          children: Ck(`${Di}colLadder`)
        }), (0, Go.jsx)("ul", {
          children: [1, 2, 3, 4].map((kk => (0, Go.jsx)("li", {
            className: VS()({
              On: kk === Xk
            }),
            children: Ck(`${Di}colLadderChip`, {
              lasers: String(kk),
              time: Ji(kk)
            })
          }, kk)))
        })]
      })
    }

    function Oi(kk) {
      let {
        item: ek,
        held: Ck,
        need: Xk,
        cap: Sk
      } = kk;
      const {
        t: Tk
      } = (0, KS.D)(), wk = Math.min(Ck, Xk);
      return (0, Go.jsxs)("li", {
        className: VS()("Baf2ColTile", {
          Short: Ck < Xk
        }),
        children: [(0, Go.jsx)(gi, {
          item: ek
        }), (0, Go.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Tk(`${Di}colOutOf`, {
            amount: String(wk),
            cap: String(Xk)
          })
        }), (0, Go.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, Go.jsx)("i", {
            style: {
              width: 100 * wk / Xk + "%"
            }
          })
        }), Ck > Xk && (0, Go.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Tk(`${Di}colIntakeHeld`, {
            amount: String(Ck),
            cap: String(Sk)
          })
        })]
      })
    }

    function gi(kk) {
      let {
        item: ek
      } = kk;
      const {
        t: Ck
      } = (0, KS.D)();
      return (0, Go.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, Go.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, Go.jsx)(JS.d, {
            itemName: ek,
            amount: 0
          })
        }), (0, Go.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, tS.g)(Ck, ek)
        })]
      })
    }

    function Ni(kk) {
      switch (kk.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function Bi(kk) {
      var ek, Ck, Sk;
      let {
        store: Tk,
        close: wk
      } = kk;
      const {
        t: ik
      } = (0, KS.D)(), Gk = AT(), {
        status: Vk,
        entry: Yk
      } = function(kk) {
        const [ek, Ck] = (0, Xk.useState)((() => Wi(kk)));
        return (0, Xk.useEffect)((() => (Ck(Wi(kk)), kk.subscribe((() => {
          Ck(Wi(kk))
        })))), [kk]), ek
      }(Tk), [dk, uk] = (0, Xk.useState)(null), Kk = null === Vk || void 0 === Vk ? void 0 : Vk.baf2ColHold;
      (0, Xk.useEffect)((() => {
        uk(null)
      }), [Kk]);
      const Qk = (0, Xk.useRef)({
          p: -1,
          n: 0
        }),
        Jk = null !== (ek = null === Vk || void 0 === Vk ? void 0 : Vk.baf2ColP) && void 0 !== ek ? ek : -1;
      Jk < Qk.current.p && Qk.current.n++, Qk.current.p = Jk;
      const Pk = (0, Xk.useRef)(null),
        [xk] = (0, Xk.useState)((() => {
          return (kk = Tk.heldAtOpen()) === kX || kk === eX ? {
            key: `${Ki}colBeltItIn`,
            item: kk
          } : null;
          var kk
        }));
      if (!Vk) return null;
      const ck = Vk.baf2ColMember,
        Ak = Vk.baf2ColP >= 0,
        yk = function(kk, ek) {
          if (kk.baf2ColP >= 0 && kk.baf2ColDraw > 0) {
            const ek = kk.baf2ColWant > 0 ? Math.min(1, kk.baf2ColDraw / kk.baf2ColWant) : 0;
            return {
              focus: kk.baf2ColFocusPerS * ek,
              draw: kk.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === kk.baf2ColState && ek && ek.draw > 0 ? {
            ...ek,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(Vk, Pk.current);
      Pk.current = yk.draw > 0 ? yk : null;
      const Uk = "slowed" === Vk.baf2ColState || "noPower" === Vk.baf2ColState,
        Rk = fi(Vk),
        lk = null !== dk && void 0 !== dk ? dk : Vk.baf2ColHold,
        pk = function(kk) {
          var ek, Ck;
          return "idle" === kk.baf2ColRxState ? null : null !== (ek = null === (Ck = Ui(kk)) || void 0 === Ck ? void 0 : Ck.fix) && void 0 !== ek ? ek : null
        }(Vk),
        nk = null === pk && null === xk ? function(kk) {
          var ek;
          const Ck = kk.baf2ColSentTo;
          if (!Ck) return null;
          const Xk = null !== (ek = kk.baf2ColSentHeld) && void 0 !== ek ? ek : null;
          return {
            key: null === Xk ? `${Ki}colNovaSentToMachine` : `${Ki}colNovaSentTo`,
            target: Ck,
            held: Xk
          }
        }(Vk) : null,
        fk = Ak ? ik(`${Di}colFocusOf`, {
          focus: Pi(Vk.baf2ColP),
          need: Pi(NC.NOVA_FOCUS)
        }) : null;
      return (0, Go.jsx)(wT.e, {
        close: wk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, Go.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, Go.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Go.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, Go.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Go.jsx)(JS.d, {
                  itemName: BC,
                  amount: 0
                })
              }), (0, Go.jsxs)("div", {
                children: [(0, Go.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, tS.g)(ik, BC)
                }), (0, Go.jsx)("p", {
                  children: ti(ik, Ri(Vk))
                })]
              })]
            }), (0, Go.jsx)(iT.h, {
              onClick: wk
            })]
          }), (0, Go.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, Go.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, Go.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, Go.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: ik(ni(Vk), {
                    time: null === Rk ? "" : wo(ik, Rk)
                  })
                }), (0, Go.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, Go.jsx)("i", {
                    style: {
                      width: (Ak ? 100 * Vk.baf2ColP / NC.NOVA_FOCUS : 0) + "%"
                    }
                  }, Qk.current.n)
                }), (0, Go.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, Go.jsxs)("span", {
                    title: Ii(ik),
                    children: [(0, Go.jsx)("b", {
                      children: Pi(yk.focus)
                    }), " ", ik(`${Di}colFocusPerS`)]
                  }), (0, Go.jsxs)("span", {
                    className: VS()("Baf2ColDraw", {
                      Short: Uk
                    }),
                    children: [(0, Go.jsx)(QS.c, {
                      name: "bolt"
                    }), Uk ? ik(`${Di}colDrawOf`, {
                      draw: Pi(Vk.baf2ColDraw),
                      want: Pi(Vk.baf2ColWant)
                    }) : ik(`${Di}colPowerPerS`, {
                      rate: Pi(yk.draw)
                    })]
                  }), null !== fk && (0, Go.jsx)("span", {
                    className: "Soft",
                    children: fk
                  })]
                })]
              }), (0, Go.jsx)("p", {
                className: VS()("Baf2ColState", Ni(Vk)),
                children: ti(ik, li(Vk))
              }), null !== pk && (0, Go.jsx)("p", {
                className: "Baf2ColStateFix",
                children: ik(pk)
              }), null === pk && null !== xk && (0, Go.jsx)("p", {
                className: "Baf2ColStateFix",
                children: ik(xk.key, {
                  item: (0, tS.g)(ik, xk.item)
                })
              }), nk && (0, Go.jsx)("p", {
                className: "Baf2ColStateFix",
                children: ik(nk.key, {
                  target: (0, tS.g)(ik, nk.target),
                  amount: String(null !== (Ck = nk.held) && void 0 !== Ck ? Ck : 0)
                })
              }), (0, Go.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, Go.jsx)(Oi, {
                  item: kX,
                  held: Vk.baf2ColSa,
                  need: NC.NOVA_SA,
                  cap: NC.SA_CAP
                }), (0, Go.jsx)(Oi, {
                  item: eX,
                  held: Vk.baf2ColGd,
                  need: NC.NOVA_GD,
                  cap: NC.GD_CAP
                }), (0, Go.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, Go.jsx)(gi, {
                    item: "Nova Matter"
                  }), (0, Go.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: ik(`${Di}colNovaHeld`, {
                      amount: String(Vk.baf2ColOut),
                      cap: String(NC.OUT_CAP)
                    })
                  }), ck && (0, Go.jsx)(iT.i, {
                    className: "Baf2ColTake",
                    disabled: 0 === Vk.baf2ColOut,
                    onClick: () => {
                      Gk.send(de, {
                        baf2ColAt: Vk.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: ik(`${Di}colTake`)
                  })]
                })]
              }), ck && (0, Go.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": lk,
                className: VS()("Baf2ColHold", {
                  On: lk
                }),
                onClick: kk => {
                  kk.detail > 0 && kk.currentTarget.blur(), uk(!lk), Gk.send(de, {
                    baf2ColAt: Vk.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !lk
                  })
                },
                children: [(0, Go.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, Go.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, Go.jsx)("b", {
                    children: ik(`${Di}colHold`)
                  }), (0, Go.jsx)("span", {
                    children: ik(`${Di}colHoldNote`)
                  })]
                })]
              })]
            }), (0, Go.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, Go.jsx)(vi, {
                status: Vk,
                entry: Yk
              }), (0, Go.jsx)("ul", {
                className: "Baf2ColSlots",
                children: yi(Vk.baf2ColLasers, Vk.baf2ColSpots, Vk.baf2ColLive, yk.beamsOn, null !== (Sk = Vk.baf2ColGaps) && void 0 !== Sk ? Sk : 0).map((kk => (0, Go.jsxs)("li", {
                  className: kk.tone,
                  children: [(0, Go.jsx)("b", {
                    children: ti(ik, kk.title)
                  }), null !== kk.hint && (0, Go.jsx)("span", {
                    children: ti(ik, kk.hint)
                  })]
                }, kk.dir)))
              }), (0, Go.jsx)(mi, {
                status: Vk
              })]
            })]
          })]
        })
      })
    }
    const Fi = "buildAFactory2Game:",
      kG = 36e5,
      eG = 864e5;

    function CG(kk, ek, Ck) {
      return Math.max(0, Math.ceil((kk + ek - Math.max(Ck, kk)) / 1e3))
    }

    function XG(kk) {
      return kk.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function SG(kk) {
      return "Homestead" === kk
    }

    function oG(kk) {
      return function(kk) {
        let ek = 0;
        for (const Ck of kk) {
          const kk = /^Island ([1-9]\d{0,5})$/.exec(Ck);
          kk && (ek = Math.max(ek, Number(kk[1])))
        }
        return `Island ${ek+1}`
      }(kk.map((kk => kk.baf2IslandName)))
    }

    function TG(kk, ek) {
      return function(kk) {
        return `${Fi}islandsBlocked${kk[0].toUpperCase()}${kk.slice(1)}`
      }("degraded" === kk && 0 === ek ? "stuck" : kk)
    }

    function wG(kk) {
      return kk.filter((kk => {
        var ek;
        return !kk.baf2IslandActive && void 0 === kk.baf2IslandUnreadable && void 0 === (null === (ek = kk.baf2IslandCoop) || void 0 === ek ? void 0 : ek.baf2CoopState)
      })).length
    }

    function iG(kk) {
      return "coopMoving" === kk || "coopUnreachable" === kk
    }

    function GG(kk, ek) {
      const Ck = ek > 0;
      return {
        change: null === kk && !Ck,
        switch: (null === kk || "degraded" === kk || iG(kk)) && !Ck,
        rename: "loading" !== kk && "degraded" !== kk && "stuck" !== kk
      }
    }

    function VG(kk, ek) {
      return void 0 === kk || "corrupt" === kk && ek
    }
    const YG = US.c + 15e3;

    function dG(kk, ek, Ck) {
      if (null !== kk && void 0 !== kk && kk.untilGone) {
        var Xk;
        return !("dismiss" === kk.untilGone && void 0 === (null === (Xk = ek.baf2IslandCoop) || void 0 === Xk ? void 0 : Xk.baf2CoopState)) && Ck - kk.atMs < YG
      }
      return void 0 !== kk && Ck - kk.atMs < US.c && ek.baf2IslandName === kk.from
    }

    function uG(kk) {
      return "core" === (null === kk || void 0 === kk ? void 0 : kk.kind) ? kk.core : "islands" === (null === kk || void 0 === kk ? void 0 : kk.kind) ? kk.backToCore : void 0
    }

    function KG(kk) {
      return `\0${kk}\0`
    }

    function QG(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Xk = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Tk of Object.keys(Ck)) Xk[Tk] = KG(Tk);
      let Sk = Object.keys(Xk).length > 0 ? kk(ek, Xk) : kk(ek);
      for (const [Tk, wk] of Object.entries(Ck)) Sk = Sk.split(KG(Tk)).join(wk);
      return Sk
    }

    function JG(kk, ek) {
      return kk ? ek ? "enabled" : "disabled" : "hidden"
    }
    const PG = {
      removed: `${Fi}islandsCoopRemoved`,
      deleted: `${Fi}islandsCoopDeleted`,
      notReady: `${Fi}islandsCoopNotReady`,
      gone: `${Fi}islandsCoopGone`
    };

    function xG(kk) {
      var ek;
      return "member" !== (null === (ek = kk.baf2IslandCoop) || void 0 === ek ? void 0 : ek.baf2CoopRole) && "newer" !== kk.baf2IslandUnreadable
    }

    function cG(kk, ek, Ck, Xk, Sk, Tk) {
      const wk = kk.baf2IslandActive,
        ik = kk.baf2IslandUnreadable,
        Gk = kk.baf2IslandCoop,
        Vk = function(kk, ek, Ck) {
          return {
            switch: kk.switch && void 0 === ek,
            delete: kk.change && VG(ek, Ck)
          }
        }(ek, ik, Xk),
        Yk = wk && void 0 !== Gk && void 0 === Gk.baf2CoopState && "coopUnreachable" === Tk,
        dk = {
          switch: JG((!wk || Yk) && void 0 === ik, Yk || Vk.switch),
          switchLabel: Yk ? "tryAgain" : "switch",
          rename: JG(!0, ek.rename),
          delete: JG(!wk, Vk.delete),
          deleteWaits: !wk && VG(ik, Xk),
          people: JG(void 0 !== kk.baf2IslandInvitable || Sk && wk && void 0 === ik && void 0 === Gk, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        uk = !wk && Vk.delete;
      if (void 0 === Gk) return Ck ? {
        ...dk,
        delete: JG(!wk, !1),
        deleteWaits: !1,
        note: uk ? {
          key: `${Fi}islandsCoopKeepOwn`
        } : null
      } : dk;
      const Kk = Gk.baf2CoopState,
        Qk = Gk.baf2CoopMembers.length > 1,
        Jk = {
          ...dk,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Kk && "member" === Gk.baf2CoopRole) return {
        ...Jk,
        dismiss: JG(!0, ek.rename),
        note: {
          key: PG[Kk],
          names: {
            owner: Gk.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Kk) {
        let kk = {
          key: `${Fi}islandsCoopOwnLost`
        };
        return uk && Qk ? kk = {
          key: `${Fi}islandsCoopDeleteMembers`
        } : uk && Ck && (kk = {
          key: `${Fi}islandsCoopKeepOwn`
        }), {
          ...Jk,
          delete: JG(!wk, Vk.delete && !Qk && !Ck),
          deleteWaits: dk.deleteWaits && !Qk && !Ck,
          note: kk
        }
      }
      if ("member" === Gk.baf2CoopRole) return {
        ...dk,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: JG(!0, wk ? ek.switch : ek.rename)
      };
      const Pk = Gk.baf2CoopManageHere;
      let xk = null;
      var ck;
      Pk || wk ? uk && Qk ? xk = {
        key: `${Fi}islandsCoopDeleteMembers`
      } : uk && Ck && (xk = {
        key: `${Fi}islandsCoopKeepOwn`
      }) : xk = {
        key: null !== (ck = Gk.baf2CoopLeft) && void 0 !== ck && ck.length ? `${Fi}islandsCoopManageThereClaim` : `${Fi}islandsCoopManageThere`
      };
      return {
        ...dk,
        rename: JG(!0, ek.rename && Pk),
        delete: JG(!wk, Vk.delete && !Qk && !Ck),
        deleteWaits: dk.deleteWaits && !Qk && !Ck,
        people: "enabled",
        peopleLabel: "players",
        unshare: JG(Pk && wk && !Qk, ek.change),
        remove: Pk,
        note: xk
      }
    }

    function AG(kk) {
      var ek;
      const Ck = kk.baf2IslandCoop;
      if ("owner" !== (null === Ck || void 0 === Ck ? void 0 : Ck.baf2CoopRole) || void 0 !== Ck.baf2CoopState || null === (ek = Ck.baf2CoopLeft) || void 0 === ek || !ek.length) return null;
      const Xk = kk.baf2IslandActive && Ck.baf2CoopManageHere;
      return {
        left: Ck.baf2CoopLeft,
        claim: Xk,
        goThere: !Xk && Ck.baf2CoopManageHere
      }
    }

    function yG(kk) {
      return kk.baf2CoopMembers.length >= kk.baf2CoopMax
    }

    function UG(kk, ek, Ck) {
      return void 0 !== kk && ek < kk.answer && Ck - kk.atMs < US.c
    }
    const RG = "buildAFactory2Game:";

    function lG(kk, ek) {
      return {
        onKeyDown: Ck => {
          Ck.stopPropagation(), Ck.nativeEvent.isComposing || 229 === Ck.nativeEvent.keyCode || ("Enter" === Ck.key ? (Ck.preventDefault(), kk()) : "Escape" === Ck.key && (Ck.preventDefault(), ek()))
        }
      }
    }

    function pG(kk) {
      return {
        onKeyDown: ek => {
          "Escape" !== ek.key || ek.nativeEvent.isComposing || (ek.preventDefault(), ek.stopPropagation(), kk())
        }
      }
    }

    function nG(kk) {
      kk.currentTarget.select()
    }

    function fG(kk, ek) {
      (0, Xk.useEffect)((() => {
        var Ck;
        kk && (null === (Ck = ek.current) || void 0 === Ck || Ck.scrollIntoView({
          block: "nearest"
        }))
      }), [kk, ek])
    }

    function ZG(kk) {
      const [ek, Ck] = (0, Xk.useState)(null);
      return (0, Xk.useEffect)((() => {
        const ek = document.querySelector(".UiRequests"),
          Xk = kk.current;
        if (!ek || !Xk || "undefined" === typeof ResizeObserver) return;
        const Sk = () => {
          const kk = ek.getBoundingClientRect(),
            Sk = Xk.getBoundingClientRect(),
            Tk = Xk.parentElement,
            wk = Tk && parseFloat(getComputedStyle(Tk).paddingTop) || 0,
            ik = function(kk, ek, Ck, Xk) {
              if (!kk || kk.height <= 0 || kk.right <= ek.left || kk.left >= ek.right) return null;
              const Sk = Math.max(Xk, kk.bottom + 8);
              return {
                marginTop: Math.round(Sk - Xk),
                maxHeight: Math.max(0, Math.floor(Ck - Sk - Xk))
              }
            }(kk, Sk, window.innerHeight, wk);
          Ck((kk => (null === kk || void 0 === kk ? void 0 : kk.marginTop) === (null === ik || void 0 === ik ? void 0 : ik.marginTop) && (null === kk || void 0 === kk ? void 0 : kk.maxHeight) === (null === ik || void 0 === ik ? void 0 : ik.maxHeight) ? kk : ik))
        };
        Sk();
        const Tk = new ResizeObserver(Sk);
        return Tk.observe(ek), window.addEventListener("resize", Sk), () => {
          Tk.disconnect(), window.removeEventListener("resize", Sk)
        }
      }), [kk]), ek
    }

    function aG() {
      (0, Xk.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function qG(kk) {
      (0, Xk.useEffect)((() => {
        var ek;
        null === (ek = kk.current) || void 0 === ek || ek.focus()
      }), [kk])
    }

    function bG(kk) {
      const [ek, Ck] = (0, Xk.useState)(Date.now);
      return (0, Xk.useEffect)((() => {
        const ek = window.setInterval((() => {
          Ck(Date.now())
        }), kk);
        return () => {
          window.clearInterval(ek)
        }
      }), [kk]), ek
    }

    function rG(kk) {
      let {
        tier: ek,
        t: Ck
      } = kk;
      const {
        kind: Xk,
        short: Sk
      } = Pk(ek), Tk = Kk(ek, Qk), wk = Ck(`${RG}${Tk.key}`, {
        ...Tk.params,
        name: Ck(`${RG}${xk(ek).nameKey}`)
      });
      return (0, Go.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, Go.jsx)("span", {
          className: VS()("Baf2IslandTierPip", {
            Stage: "tier" !== Xk
          }),
          "aria-hidden": "true",
          children: Sk
        }), wk]
      })
    }

    function MG(kk) {
      let {
        note: ek,
        className: Ck,
        t: Xk
      } = kk;
      return (0, Go.jsx)("p", {
        className: VS()("Baf2IslandNote", Ck),
        children: QG(Xk, ek.key, ek.names, ek.params)
      })
    }
    const jG = "buildAFactory2Game:";

    function LG(kk) {
      let {
        message: ek,
        arrivedAtMs: Ck,
        close: Sk,
        leave: Tk
      } = kk;
      const wk = AT(),
        {
          t: ik
        } = (0, KS.D)(),
        Gk = bG(1e3),
        Vk = (0, Xk.useRef)(null);
      aG(), (0, Xk.useEffect)((() => {
        var kk;
        null === (kk = Vk.current) || void 0 === kk || kk.focus()
      }), []);
      const Yk = CG(Ck, ek.baf2TransferInMs, Gk),
        dk = Ck + ek.baf2TransferInMs - 1e3,
        [uk, Kk] = (0, Xk.useState)(null);
      (0, Xk.useEffect)((() => {
        const kk = window.setTimeout((() => {
          Kk(dk)
        }), Math.max(0, dk - Date.now()));
        return () => {
          window.clearTimeout(kk)
        }
      }), [dk]);
      const Qk = uk === dk || Gk >= dk,
        Jk = ek.baf2TransferIsland,
        Pk = ek.baf2TransferOwner;
      return (0, Go.jsx)(wT.e, {
        close: Sk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Go.jsxs)("section", {
          ref: Vk,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, Go.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Go.jsxs)("div", {
              children: [(0, Go.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Pk ? QG(ik, `${jG}islandsTransferOwn`, {
                  island: Jk
                }) : QG(ik, `${jG}islandsTransfer`, {
                  island: Jk,
                  owner: Pk
                })
              }), (0, Go.jsx)("p", {
                children: Qk ? ik(`${jG}islandsTransferNow`) : ik(`${jG}islandsTransferIn`, {
                  time: wo(ik, Yk)
                })
              })]
            }), (0, Go.jsx)(iT.h, {
              ariaLabel: ik(`${jG}islandsClose`),
              onClick: Sk
            })]
          }), !Qk && (0, Go.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, Go.jsx)("p", {
              className: "Baf2TransferNote",
              children: ik(`${jG}islandsTransferNote`)
            }), (0, Go.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, Go.jsx)(iT.d, {
                onClick: () => {
                  wk.send(Xe, {
                    baf2CoopAction: "stay"
                  }), Tk()
                },
                children: ik(`${jG}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var zG = Ck(1994),
      hG = Ck(1427),
      DG = Ck.n(hG);
    const EG = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const sG = "buildAFactory2Game:",
      IG = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function tG(kk, ek, Ck) {
      return void 0 === ek ? Ck : "string" === typeof ek ? ek : Array.isArray(ek) ? ek.map((ek => "string" === typeof ek ? ek : "translationKey" in ek ? kk(ek.translationKey) : "")).join("") : kk(ek.translationKey)
    }

    function WG(kk) {
      const ek = {};
      for (const [Ck, Xk] of Object.entries(null !== kk && void 0 !== kk ? kk : {})) ek[Ck] = Xk < 0 ? To(Xk) : Xk.toLocaleString("en-US");
      return ek
    }

    function HG(kk, ek) {
      const Ck = ek ? "touch" : "mouse";
      return {
        use: kk(`${sG}lookUse_${Ck}`),
        Use: kk(`${sG}lookUseStart_${Ck}`)
      }
    }
    const vG = (0, Xk.memo)((function(kk) {
      let {
        item: ek
      } = kk;
      return (0, Go.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, Go.jsx)(JS.d, {
          itemName: ek,
          amount: 0
        })
      })
    }));

    function mG(kk) {
      let {
        label: ek,
        percent: Ck,
        progress: Xk
      } = kk;
      return (0, Go.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, Go.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${ek}: ${Xk}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Ck,
          children: (0, Go.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${Ck}%`
            }
          })
        }), (0, Go.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: Xk
        })]
      })
    }

    function OG(kk) {
      let {
        chips: ek
      } = kk;
      return (0, Go.jsx)("span", {
        className: "Baf2QuestChips",
        children: ek.map((kk => {
          let [ek, Ck, Xk] = kk;
          const Sk = Ck >= Xk;
          return (0, Go.jsxs)("span", {
            className: VS()("Baf2QuestChip", {
              Met: Sk
            }),
            children: [(0, Go.jsx)(vG, {
              item: ek
            }), (0, Go.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: Sk ? `\u2713${Xk}` : `${Ck}/${Xk}`
            })]
          }, ek)
        }))
      })
    }

    function gG(kk, ek) {
      const {
        key: Ck,
        params: Xk
      } = Kk(ek, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return kk(`${sG}${Ck}`, {
        ...Xk,
        name: kk(`${sG}${xk(ek).nameKey}`)
      })
    }

    function NG(kk) {
      let {
        core: ek,
        t: Ck
      } = kk;
      const [Xk, Sk] = ek, Tk = Sk > 0 ? Math.floor(100 * Xk / Sk) : 100;
      return (0, Go.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": Ck(`${sG}questCoreLabel`, {
          have: String(Xk),
          need: String(Sk)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Tk,
        children: [(0, Go.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: Ck(`${sG}questCore`, {
            percent: String(Tk)
          })
        }), (0, Go.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, Go.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Tk}%`
            }
          })
        })]
      })
    }

    function BG(kk) {
      let {
        rows: ek,
        t: Ck
      } = kk;
      const Xk = ek.filter((kk => kk.done)).length;
      return (0, Go.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": Ck(`${sG}questStepsProgress`, {
          done: String(Xk),
          total: String(ek.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": ek.length,
        "aria-valuenow": Xk,
        children: ek.map((kk => (0, Go.jsx)("span", {
          className: VS()("Baf2QuestSegment", {
            Done: kk.done,
            Current: kk.current
          })
        }, kk.id)))
      })
    }
    const FG = (0, Xk.memo)(eV, kV);

    function kV(kk, ek) {
      const Ck = Ck => kk.view.itemNames[Ck] === ek.view.itemNames[Ck];
      return kk.t === ek.t && kk.extra === ek.extra && (null === kk.row.item || Ck(kk.row.item)) && kk.row.madeFor.every(Ck) && kk.row.also.every(Ck) && DG()(kk.row, ek.row)
    }

    function eV(kk) {
      let {
        row: ek,
        view: Ck,
        t: Xk,
        extra: Sk
      } = kk;
      const {
        isTouchScreen: Tk
      } = (0, oS.r)(["isTouchScreen"]), wk = ek.item ? function(kk, ek, Ck) {
        return 1 !== Ck && EG.has(kk) ? uS(ek) : null
      }(ek.key, ek.item, ek.total) : null, ik = wk ? Xk(wk) : ek.item ? tG(Xk, Ck.itemNames[ek.item], ek.item) : "", Gk = ek.also.map((kk => tG(Xk, Ck.itemNames[kk], kk))), Vk = Gk.join(", "), Yk = function(kk, ek) {
        var Ck;
        return ek.length < 2 ? null !== (Ck = ek[0]) && void 0 !== Ck ? Ck : "" : kk(`${sG}listAnd`, {
          rest: ek.slice(0, -1).join(kk(`${sG}listComma`)),
          last: ek[ek.length - 1]
        })
      }(Xk, [ik, ...Gk]), dk = Xk(`${sG}${ek.key}`, {
        ...HG(Xk, Tk),
        ...WG(ek.params),
        item: ik,
        also: Vk,
        itemList: Yk,
        total: String(ek.total)
      }), [uk, ...Kk] = dk.split("\n"), Qk = ek.total > 1 && !ek.done && !ek.away;
      return (0, Go.jsxs)("li", {
        className: VS()("Baf2QuestStep", {
          Done: ek.done,
          Current: ek.current,
          JustFinished: ek.justFinished,
          Away: ek.away
        }),
        children: [!ek.done && null !== ek.item && (0, Go.jsx)(vG, {
          item: ek.item
        }), (ek.done || null === ek.item) && (0, Go.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: ek.done ? "\u2713" : "\u25cb"
        }), (0, Go.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Go.jsx)("strong", {
            children: uk
          }), Kk.length > 0 && (0, Go.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Kk.join(" ")
          }), !ek.done && ek.madeFor.length > 0 && (0, Go.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Xk("buildAFactory2Game:questRowFor", {
              items: ek.madeFor.map((kk => tG(Xk, Ck.itemNames[kk], kk))).join(" \u2192 ")
            })
          }), Qk && (0, Go.jsx)(mG, {
            label: uk,
            percent: Math.round(100 * ek.amount / ek.total),
            progress: `${ek.amount.toLocaleString("en-US")}/${ek.total.toLocaleString("en-US")}`
          }), !ek.done && !ek.away && ek.chips && ek.chips.length > 0 && (0, Go.jsx)(OG, {
            chips: ek.chips
          }), Sk]
        })]
      })
    }
    const CV = "buildAFactory2Game:",
      XV = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      SV = {
        on: `${CV}tutorialButtonOn`,
        hud: `${CV}tutorialButtonHud`,
        off: `${CV}tutorialButtonOff`
      },
      oV = {
        on: `${CV}tutorialPickedOn`,
        hud: `${CV}tutorialPickedHud`,
        off: `${CV}tutorialPickedOff`
      };
    class TV {
      constructor(kk, ek, Ck) {
        this.requests = kk, this.quests = ek, this.toasts = Ck
      }
      next() {
        const kk = function(kk) {
            return ak[(ak.indexOf(kk) + 1) % ak.length]
          }(this.quests.get().tutorial),
          ek = this.quests.setTutorial(kk);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: kk,
          baf2TutorialSeq: ek
        }), this.toasts.show({
          baf2ToastText: [(0, tk.bd)({
            translationKey: oV[kk]
          }, tk.x.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function wV(kk, ek) {
      let [Ck, Xk] = ek;
      return kk(`${sG}${Ck}`, WG(Xk))
    }

    function iV(kk) {
      let [ek, Ck] = kk;
      return ek + JSON.stringify(Ck)
    }

    function GV(kk) {
      let {
        goal: ek,
        t: Ck
      } = kk;
      return ek ? (0, Go.jsx)("span", {
        className: "Baf2BookGoal",
        children: Ck(`${sG}${ek}`)
      }) : null
    }

    function VV(kk) {
      let {
        view: ek,
        t: Ck
      } = kk;
      if (!ek.name) return null;
      const Xk = qS(ek.rows);
      return (0, Go.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, Go.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: Ck(`${sG}currentQuest`)
        }), (0, Go.jsx)("strong", {
          className: "Baf2BookTitle",
          children: wV(Ck, ek.name)
        }), (0, Go.jsx)(GV, {
          goal: ek.goal,
          t: Ck
        }), Xk.length > 1 && (0, Go.jsx)(BG, {
          rows: Xk,
          t: Ck
        }), (0, Go.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: ek.rows.map((kk => (0, Go.jsx)(FG, {
            row: kk,
            view: ek,
            t: Ck
          }, kk.id)))
        }), ek.reward && (0, Go.jsxs)("span", {
          className: "Baf2BookReward",
          children: [Ck(`${sG}questReward`), (0, Go.jsx)(vG, {
            item: ek.reward
          }), tG(Ck, ek.itemNames[ek.reward], ek.reward)]
        })]
      })
    }

    function YV(kk) {
      let {
        quest: ek,
        upcoming: Ck,
        t: Xk
      } = kk;
      return (0, Go.jsxs)("li", {
        className: VS()("Baf2BookQuest", {
          Done: ek[3],
          Upcoming: Ck
        }),
        children: [(0, Go.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: ek[3] ? "\u2713" : "\u25cb"
        }), (0, Go.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, Go.jsx)("strong", {
            className: "Baf2BookTitle",
            children: wV(Xk, ek)
          }), (0, Go.jsx)(GV, {
            goal: ek[2],
            t: Xk
          })]
        })]
      })
    }

    function dV(kk) {
      let {
        done: ek,
        total: Ck,
        t: Xk
      } = kk;
      const Sk = Ck > 0 ? Math.round(100 * ek / Ck) : 0,
        Tk = Xk(`${sG}questBookChapterProgress`, {
          done: String(ek),
          total: String(Ck)
        });
      return (0, Go.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, Go.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Tk,
          "aria-valuemin": 0,
          "aria-valuemax": Ck,
          "aria-valuenow": ek,
          children: (0, Go.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${Sk}%`
            }
          })
        }), (0, Go.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Tk
        })]
      })
    }

    function uV(kk) {
      let {
        view: ek,
        tier: Ck,
        quests: Xk,
        t: Sk
      } = kk;
      const Tk = Ck === ek.tier,
        wk = (null !== Xk && void 0 !== Xk ? Xk : []).filter((kk => !kk[4])),
        ik = (null !== Xk && void 0 !== Xk ? Xk : []).filter((kk => kk[4])),
        Gk = wk.filter((kk => kk[3])).length,
        Vk = Tk && ek.name ? iV(ek.name) : null,
        Yk = wk.findIndex((kk => !kk[3] && iV(kk) === Vk));
      return (0, Go.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, Go.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, Go.jsx)("h3", {
            children: gG(Sk, Ck)
          }), wk.length > 0 && (0, Go.jsx)(dV, {
            done: Gk,
            total: wk.length,
            t: Sk
          }), Tk && ek.core && (0, Go.jsx)(NG, {
            core: ek.core,
            t: Sk
          })]
        }), (0, Go.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === Xk && Tk && (0, Go.jsx)(VV, {
            view: ek,
            t: Sk
          }), wk.map(((kk, Ck) => Ck === Yk ? (0, Go.jsx)(VV, {
            view: ek,
            t: Sk
          }, iV(kk)) : (0, Go.jsx)(YV, {
            quest: kk,
            upcoming: !kk[3],
            t: Sk
          }, iV(kk))))]
        }), Tk && ek.side && (0, Go.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, Go.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: Sk(`${sG}questSide`)
          }), (0, Go.jsx)("strong", {
            className: "Baf2BookTitle",
            children: wV(Sk, ek.side.name)
          }), (0, Go.jsx)(GV, {
            goal: ek.side.goal,
            t: Sk
          }), (0, Go.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, Go.jsx)(FG, {
              row: ek.side.row,
              view: ek,
              t: Sk
            })
          })]
        }), ik.length > 0 && (0, Go.jsxs)(Go.Fragment, {
          children: [(0, Go.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: Sk(`${sG}questBookSidesDone`)
          }), (0, Go.jsx)("ol", {
            className: "Baf2BookQuests",
            children: ik.map((kk => (0, Go.jsx)(YV, {
              quest: kk,
              upcoming: !1,
              t: Sk
            }, iV(kk))))
          })]
        })]
      })
    }

    function KV(kk) {
      var ek, Ck, Tk;
      let {
        store: wk,
        tutorial: ik,
        close: Gk
      } = kk;
      const {
        t: Vk
      } = (0, KS.D)(), dk = (0, zG.i)(RS, wk.get()), uk = null !== (ek = dk.tier) && void 0 !== ek ? ek : 1, [Kk, Qk] = (0, Xk.useState)(null), xk = (null === Kk || void 0 === Kk ? void 0 : Kk.at) === uk ? Kk.tier : uk, ck = (0, Xk.useRef)(null), Ak = null !== dk.chapters;
      (0, Xk.useEffect)((() => {
        var kk;
        ck.current && (ck.current.scrollTop = 0);
        const ek = null === (kk = ck.current) || void 0 === kk ? void 0 : kk.querySelector(".Baf2BookQuest.Current");
        if (ck.current && ek) {
          const kk = ek.getBoundingClientRect().bottom - ck.current.getBoundingClientRect().bottom;
          kk > 0 && (ck.current.scrollTop += Math.min(kk, ek.getBoundingClientRect().top - ck.current.getBoundingClientRect().top))
        }
      }), [xk, Ak]);
      const yk = null === (Ck = dk.chapters) || void 0 === Ck ? void 0 : Ck.find((kk => {
        let [ek] = kk;
        return ek === xk
      }));
      return (0, Go.jsx)(wT.e, {
        close: Gk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Go.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: IG,
          children: [(0, Go.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Go.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: Vk(`${sG}questBookTitle`)
            }), (0, Go.jsx)(iT.i, {
              className: "Baf2BookTutorialButton",
              disabled: !dk.tutorialKnown,
              ariaLabel: Vk(SV[dk.tutorial]),
              title: Vk(SV[dk.tutorial]),
              onClick: () => {
                ik.next()
              },
              children: (0, Go.jsx)(QS.c, {
                name: XV[dk.tutorial]
              })
            }), (0, Go.jsx)(iT.h, {
              onClick: Gk
            })]
          }), (0, Go.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": Vk(`${sG}questBookChapters`),
            "data-pad-initial-area": !0,
            children: Sk.slice(0, Yk()).map(((kk, ek) => {
              const Ck = ek + 1,
                {
                  kind: Xk,
                  short: Sk
                } = Pk(Ck),
                Tk = Jk(Ck, uk),
                wk = Tk ? Vk(`${sG}coreAtomicHidden`) : gG(Vk, Ck);
              return (0, Go.jsx)("li", {
                children: (0, Go.jsx)("button", {
                  type: "button",
                  className: VS()({
                    Stage: "tier" !== Xk,
                    Atomic: "atomic" === Xk,
                    Current: Ck === uk,
                    Selected: Ck === xk
                  }),
                  disabled: Ck > uk,
                  "aria-pressed": Ck === xk,
                  "aria-label": wk,
                  title: Tk ? void 0 : wk,
                  onClick: () => {
                    Qk({
                      tier: Ck,
                      at: uk
                    })
                  },
                  children: Tk ? "?" : Sk
                })
              }, kk.nameKey)
            }))
          }), (0, Go.jsxs)("div", {
            ref: ck,
            className: "Baf2BookBody",
            children: [ZS(dk) && xk === uk && (0, Go.jsx)("p", {
              className: "Baf2BookEmpty",
              children: Vk(`${sG}questBookAllDone`)
            }), (0, Go.jsx)(uV, {
              view: dk,
              tier: xk,
              quests: null !== (Tk = null === yk || void 0 === yk ? void 0 : yk[1]) && void 0 !== Tk ? Tk : null,
              t: Vk
            })]
          })]
        })
      })
    }
    const QV = "buildAFactory2Game:";

    function JV(kk) {
      let {
        tiers: ek,
        from: Ck,
        tier: Xk,
        shown: Sk,
        nK: Tk
      } = kk;
      const {
        t: wk
      } = (0, KS.D)(), ik = ek.map(((kk, ek) => {
        const ik = Ck + ek,
          {
            kind: Gk,
            short: Vk
          } = Pk(ik),
          Yk = Jk(ik, Xk);
        return (0, Go.jsx)("li", {
          children: (0, Go.jsx)("button", {
            type: "button",
            className: VS()({
              Stage: "tier" !== Gk,
              Silhouette: Yk,
              Reached: ik <= Xk,
              Current: ik === Xk,
              Next: ik === Xk + 1,
              Selected: ik === Sk
            }),
            disabled: Yk,
            "aria-pressed": ik === Sk,
            "aria-label": Yk ? wk(`${QV}coreAtomicHidden`) : void 0,
            title: Yk ? void 0 : wk(`${QV}${kk.nameKey}`),
            onClick: () => {
              Tk(ik)
            },
            children: Yk ? "?" : Vk
          })
        }, kk.nameKey)
      }));
      return (0, Go.jsx)(Go.Fragment, {
        children: ik
      })
    }

    function PV(kk) {
      let {
        id: ek,
        label: Ck,
        tiers: Xk,
        from: Sk,
        ...Tk
      } = kk;
      return (0, Go.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, Go.jsx)("span", {
          id: ek,
          className: "Baf2CoreLadderLabel",
          children: Ck
        }), (0, Go.jsx)("ol", {
          "aria-labelledby": ek,
          children: (0, Go.jsx)(JV, {
            ...Tk,
            tiers: Xk,
            from: Sk
          })
        })]
      })
    }

    function xV(kk) {
      const {
        t: ek
      } = (0, KS.D)(), Ck = Sk.findIndex((kk => void 0 !== kk.stage)), Xk = Sk.findIndex((kk => void 0 !== kk.reactorTier)), Tk = Ck < 0 ? Sk : Sk.slice(0, Ck), wk = Ck < 0 ? [] : Sk.slice(Ck, Xk < 0 ? void 0 : Xk), Gk = Xk < 0 || !ik() ? [] : Sk.slice(Xk);
      return (0, Go.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, Go.jsx)(PV, {
          ...kk,
          id: "baf2CoreTiersLabel",
          label: ek(`${QV}coreTiersLabel`),
          tiers: Tk,
          from: 1
        }), wk.length > 0 && (0, Go.jsx)(PV, {
          ...kk,
          id: "baf2CoreStagesLabel",
          label: ek(`${QV}coreStagesLabel`),
          tiers: wk,
          from: Ck + 1
        }), Gk.length > 0 && (0, Go.jsx)(PV, {
          ...kk,
          id: "baf2CoreAtomicLabel",
          label: ek(`${QV}coreAtomicLabel`),
          tiers: Gk,
          from: Xk + 1
        })]
      })
    }
    const cV = "buildAFactory2Game:";

    function AV(kk) {
      let {
        item: ek,
        itemNames: Ck,
        children: Xk
      } = kk;
      return (0, Go.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Go.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Go.jsx)(JS.d, {
            itemName: ek,
            amount: 0
          })
        }), (0, Go.jsx)(PS.c, {
          text: Ck[ek]
        }), Xk]
      })
    }

    function yV(kk) {
      const ek = new Map;
      for (const {
          block: Xk
        }
        of kk.newDeposits) {
        var Ck;
        ek.set(Xk, (null !== (Ck = ek.get(Xk)) && void 0 !== Ck ? Ck : 0) + 1)
      }
      return [...ek]
    }

    function UV(kk) {
      let {
        value: ek,
        label: Ck,
        more: Xk
      } = kk;
      return (0, Go.jsxs)("li", {
        children: [(0, Go.jsx)("strong", {
          children: ek
        }), (0, Go.jsx)("span", {
          children: Ck
        }), Xk > 0 && (0, Go.jsxs)("em", {
          children: ["+", Xk]
        })]
      })
    }

    function RV(kk) {
      let {
        items: ek,
        itemNames: Ck
      } = kk;
      const {
        t: Sk
      } = (0, KS.D)(), [Tk, wk] = (0, Xk.useState)(null), ik = null !== Tk && ek.includes(Tk) ? Tk : null;
      return (0, Go.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, Go.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: Sk(`${cV}coreRewardUnlocks`)
        }), (0, Go.jsx)("ul", {
          children: ek.map((kk => (0, Go.jsx)("li", {
            children: (0, Go.jsx)("button", {
              type: "button",
              className: VS()("Baf2PanelIcon", {
                Picked: kk === ik
              }),
              title: (0, tS.g)(Sk, kk),
              "aria-label": (0, tS.g)(Sk, kk),
              "aria-pressed": kk === ik,
              onClick: () => {
                wk(kk === ik ? null : kk)
              },
              children: (0, Go.jsx)(JS.d, {
                itemName: kk,
                amount: 0
              })
            })
          }, kk)))
        }), (0, Go.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== ik && (0, Go.jsxs)(Go.Fragment, {
            children: [(0, Go.jsx)(PS.c, {
              text: Ck[ik]
            }), " \xb7 ", (0, Go.jsx)(PS.c, {
              text: Ck[fk(ik)]
            })]
          }), null === ik && Sk(`${cV}coreRecipeTap`)]
        })]
      })
    }

    function lV(kk) {
      var ek, Ck;
      let {
        def: Xk,
        tier: Sk,
        itemNames: Tk
      } = kk;
      const {
        t: wk
      } = (0, KS.D)(), ik = Sk > 1 ? xk(Sk - 1) : void 0, Gk = Math.round(2 * Xk.islandRadius), Vk = ik ? Math.round(2 * ik.islandRadius) : Gk, Yk = Sk >= 3 ? dX(Sk) : null;
      return (0, Go.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, Go.jsxs)("ul", {
          className: VS()("Baf2CoreStats", {
            Four: null !== Yk
          }),
          children: [(0, Go.jsx)(UV, {
            value: `${Gk}\xd7${Gk}`,
            label: wk(`${cV}coreStatIsland`),
            more: Gk - Vk
          }), (0, Go.jsx)(UV, {
            value: String(Xk.machineAllowance),
            label: wk(`${cV}coreStatMachines`),
            more: Xk.machineAllowance - (null !== (ek = null === ik || void 0 === ik ? void 0 : ik.machineAllowance) && void 0 !== ek ? ek : Xk.machineAllowance)
          }), (0, Go.jsx)(UV, {
            value: String(Xk.beltAllowance),
            label: wk(`${cV}coreStatBelts`),
            more: Xk.beltAllowance - (null !== (Ck = null === ik || void 0 === ik ? void 0 : ik.beltAllowance) && void 0 !== Ck ? Ck : Xk.beltAllowance)
          }), null !== Yk && (0, Go.jsx)(UV, {
            value: String(Yk),
            label: wk(`${cV}coreStatStorage`),
            more: Yk - (ik ? dX(Sk - 1) : Yk)
          })]
        }), Xk.reward && (0, Go.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Go.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: wk(`${cV}coreRewardItem`)
          }), (0, Go.jsx)(AV, {
            item: Xk.reward,
            itemNames: Tk
          })]
        }), Xk.newDeposits.length > 0 && (0, Go.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Go.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: wk(Xk.newDeposits.length > 1 ? `${cV}coreRewardDeposits` : `${cV}coreRewardDeposit`)
          }), yV(Xk).map((kk => {
            let [ek, Ck] = kk;
            return (0, Go.jsx)(AV, {
              item: ek,
              itemNames: Tk,
              children: Ck > 1 && ` \xd7${Ck}`
            }, ek)
          }))]
        }), Xk.unlocks.length > 0 && (0, Go.jsx)(RV, {
          items: Xk.unlocks,
          itemNames: Tk
        }), (0, Go.jsx)(pV, {
          tier: Sk
        })]
      })
    }

    function pV(kk) {
      let {
        tier: ek
      } = kk;
      const {
        t: Ck
      } = (0, KS.D)(), Xk = eS[ek];
      if (!Xk) return null;
      const Sk = kS(ek, 0, 0).barrierMax !== kS(ek - 1, 0, 0).barrierMax;
      return (0, Go.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Go.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Go.jsx)(JS.d, {
            itemName: Sk ? mX.Chestplate : vX,
            amount: 0
          })
        }), Ck(`${cV}gearPerkLine`, {
          perk: Ck(`${cV}${Xk}`)
        })]
      })
    }

    function nV(kk, ek) {
      return null === kk ? ek : kk.value
    }

    function fV(kk, ek, Ck, Xk) {
      return null === kk || Ck - kk.atMs >= Xk ? null : Object.is(kk.value, ek) ? kk.armed ? null : kk : kk.armed ? kk : {
        ...kk,
        armed: !0
      }
    }

    function ZV(kk, ek) {
      const Ck = ek.filter((ek => {
        var Ck;
        return !1 !== (null === (Ck = kk.get(ek)) || void 0 === Ck ? void 0 : Ck.value)
      }));
      for (const [Xk, Sk] of kk) Sk.value && !ek.includes(Xk) && Ck.push(Xk);
      return Ck
    }

    function aV(kk, ek) {
      const [Ck, Sk] = (0, Xk.useState)((() => new Map)), Tk = () => {
        Sk((ek => function(kk, ek, Ck, Xk) {
          var Sk;
          let Tk = null;
          for (const [wk, ik] of kk) {
            const Sk = fV(ik, ek(wk), Ck, Xk);
            Sk !== ik && (Tk ??= new Map(kk), null === Sk ? Tk.delete(wk) : Tk.set(wk, Sk))
          }
          return null !== (Sk = Tk) && void 0 !== Sk ? Sk : kk
        }(ek, kk, Date.now(), US.c)))
      };
      (0, Xk.useEffect)((() => {
        Tk()
      }), [ek]), (0, Xk.useEffect)((() => {
        if (0 === Ck.size) return;
        const kk = Math.min(...[...Ck.values()].map((kk => kk.atMs))),
          ek = setTimeout(Tk, Math.max(0, kk + US.c - Date.now()) + 1);
        return () => {
          clearTimeout(ek)
        }
      }), [Ck, ek]);
      return [Ck, (ek, Ck) => {
        Sk((Xk => {
          const Sk = new Map(Xk);
          return Sk.set(ek, function(kk, ek, Ck) {
            return {
              value: kk,
              atMs: Ck,
              armed: !Object.is(kk, ek)
            }
          }(Ck, kk(ek), Date.now())), Sk
        }))
      }]
    }
    const qV = "buildAFactory2Game:";

    function bV(kk) {
      let {
        message: ek,
        itemNames: Ck
      } = kk;
      const Sk = AT(),
        {
          t: Tk
        } = (0, KS.D)(),
        [wk, ik] = (0, Xk.useState)(!1),
        [Gk, Vk] = function(kk) {
          const [ek, Ck] = aV((ek => kk.includes(ek)), kk);
          return [ZV(ek, kk), Ck]
        }(ek.baf2CoreBankPaused),
        Yk = new Set(Gk),
        dk = [...ek.baf2CoreBanked];
      for (const Xk of Yk) dk.some((kk => {
        let [ek] = kk;
        return ek === Xk
      })) || dk.push([Xk, 0]);
      return 0 === dk.length ? null : (0, Go.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, Go.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": wk,
          onClick: () => {
            ik(!wk)
          },
          children: [(0, Go.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Tk(`${qV}coreBankedLater`)
          }), (0, Go.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: dk.map((kk => {
              let [ek, Ck] = kk;
              const Xk = Yk.has(ek);
              return (0, Go.jsxs)("span", {
                className: VS()({
                  Paused: Xk
                }),
                title: Xk ? Tk(`${qV}coreBankPausedTag`) : void 0,
                children: [(0, Go.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, Go.jsx)(JS.d, {
                    itemName: ek,
                    amount: 0
                  })
                }), Ck, Xk && (0, Go.jsx)(QS.c, {
                  name: "pause"
                })]
              }, ek)
            }))
          }), (0, Go.jsx)(QS.c, {
            name: wk ? "angle-up" : "angle-down"
          })]
        }), wk && (0, Go.jsxs)(Go.Fragment, {
          children: [(0, Go.jsx)("ul", {
            children: dk.map((kk => {
              let [ek, Xk] = kk;
              const wk = Yk.has(ek);
              return (0, Go.jsxs)("li", {
                children: [(0, Go.jsxs)(AV, {
                  item: ek,
                  itemNames: Ck,
                  children: [(0, Go.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: Xk
                  }), wk && (0, Go.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Tk(`${qV}coreBankPausedTag`)
                  })]
                }), (0, Go.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, Go.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === Xk,
                    onClick: () => {
                      Sk.send(Ak, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: ek,
                        baf2CoreAmount: Xk
                      })
                    },
                    children: Tk(`${qV}coreTake`)
                  }), (0, Go.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      Sk.send(Ak, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: ek
                      }), Vk(ek, !wk)
                    },
                    children: Tk(wk ? `${qV}coreBankResume` : `${qV}coreBankStop`)
                  })]
                })]
              }, ek)
            }))
          }), (0, Go.jsx)("p", {
            className: "Baf2CoreHint",
            children: Tk(`${qV}coreBankNote`)
          })]
        })]
      })
    }
    const rV = "buildAFactory2Game:";

    function MV(kk) {
      const ek = Math.max(0, Math.floor(kk));
      return `${Math.floor(ek/60)}:${String(ek%60).padStart(2,"0")}`
    }

    function jV(kk) {
      let {
        item: ek
      } = kk;
      return (0, Go.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, Go.jsx)(JS.d, {
          itemName: ek,
          amount: 0
        })
      })
    }

    function LV() {
      return (0, Go.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, Go.jsx)(QS.c, {
          name: "bolt"
        })
      })
    }

    function zV(kk) {
      let {
        charge: ek,
        hint: Ck,
        itemNames: Xk
      } = kk;
      const Sk = AT(),
        {
          t: Tk
        } = (0, KS.D)(),
        [wk, ik, Gk, Vk, Yk, dk, uk] = ek,
        [Kk, Qk] = function(kk) {
          var ek;
          const [Ck, Xk] = aV((() => kk), kk);
          return [nV(null !== (ek = Ck.get("")) && void 0 !== ek ? ek : null, kk), kk => {
            Xk("", kk)
          }]
        }(uk),
        Jk = Kk === uk ? dk : !Kk,
        Pk = Vk >= Yk,
        xk = wk.find((kk => {
          let [, ek, Ck] = kk;
          return Ck < .9 * ek
        }));
      let ck = `${rV}coreChargeWaiting`,
        yk = {};
      return Pk ? ck = `${rV}coreChargeDone` : Kk ? ck = `${rV}coreChargeStopped` : Jk && Ck ? (ck = `${rV}${Ck[0]}`, yk = {
        item: (0, tS.g)(Tk, Ck[1])
      }) : Jk && xk ? (ck = `${rV}coreChargeShort`, yk = {
        item: (0, tS.g)(Tk, xk[0])
      }) : Jk && ik > 0 && !Gk ? ck = `${rV}coreChargePower` : Jk && (ck = `${rV}coreChargeRunning`), (0, Go.jsxs)("div", {
        className: VS()("Baf2CoreCharge", {
          Waiting: !Jk && !Pk,
          Done: Pk
        }),
        children: [(0, Go.jsxs)("h4", {
          children: [Tk(`${rV}coreChargeTitle`), (0, Go.jsx)("span", {
            children: Tk(`${rV}coreChargeProgress`, {
              done: MV(Vk),
              need: MV(Yk)
            })
          })]
        }), (0, Go.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, Go.jsx)("div", {
            style: {
              width: 100 * Math.min(Vk, Yk) / Yk + "%"
            }
          })
        }), (0, Go.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [wk.map((kk => {
            var ek;
            let [Ck, Sk, wk] = kk;
            const ik = wk >= .9 * Sk;
            return (0, Go.jsxs)("li", {
              className: VS()({
                Done: ik,
                Short: Jk && !ik
              }),
              children: [(0, Go.jsx)(jV, {
                item: Ck
              }), (0, Go.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, Go.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Go.jsx)(PS.c, {
                    text: null !== (ek = Xk[Ck]) && void 0 !== ek ? ek : Ck
                  }), (0, Go.jsx)("span", {
                    children: Tk(`${rV}coreChargeItem`, {
                      now: String(wk),
                      need: String(Sk)
                    })
                  })]
                }), (0, Go.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, Go.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*wk/Sk)}%`
                    }
                  })
                })]
              })]
            }, Ck)
          })), ik > 0 && (0, Go.jsxs)("li", {
            className: VS()("Baf2CoreChargePower", {
              Short: Jk && !Gk
            }),
            children: [(0, Go.jsx)(LV, {}), (0, Go.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Go.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Go.jsx)("span", {
                  children: Tk(`${rV}coreChargePowerRow`, {
                    power: oe(ik)
                  })
                })
              })
            })]
          })]
        }), (0, Go.jsx)("p", {
          className: "Baf2CoreHint",
          children: Tk(ck, yk)
        }), !Pk && (Jk || Kk) && (0, Go.jsx)("button", {
          type: "button",
          className: VS()("Baf2CoreChargeToggle", {
            Stopped: Kk
          }),
          onClick: () => {
            Sk.send(Ak, {
              baf2CoreAction: "chargePause"
            }), Qk(!Kk)
          },
          children: Tk(Kk ? `${rV}coreChargeRestart` : `${rV}coreChargeStop`)
        })]
      })
    }

    function hV(kk) {
      let {
        charge: ek,
        reached: Ck,
        itemNames: Xk
      } = kk;
      const {
        t: Sk
      } = (0, KS.D)();
      return (0, Go.jsxs)("div", {
        className: VS()("Baf2CoreCharge", {
          Done: Ck
        }),
        children: [(0, Go.jsxs)("h4", {
          children: [Sk(`${rV}coreChargeTitle`), (0, Go.jsx)("span", {
            children: Sk(`${rV}coreChargeSpecTime`, {
              time: MV(ek.seconds)
            })
          })]
        }), (0, Go.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [ek.items.map((kk => {
            var ek;
            let {
              item: Tk,
              amount: wk
            } = kk;
            return (0, Go.jsxs)("li", {
              className: VS()({
                Done: Ck
              }),
              children: [(0, Go.jsx)(jV, {
                item: Tk
              }), (0, Go.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, Go.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Go.jsx)(PS.c, {
                    text: null !== (ek = Xk[Tk]) && void 0 !== ek ? ek : Tk
                  }), (0, Go.jsx)("span", {
                    children: Sk(`${rV}coreChargeSpecItem`, {
                      need: String(wk)
                    })
                  })]
                })
              })]
            }, Tk)
          })), ek.powerPerS > 0 && (0, Go.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, Go.jsx)(LV, {}), (0, Go.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Go.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Go.jsx)("span", {
                  children: Sk(`${rV}coreChargePowerRow`, {
                    power: oe(ek.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const DV = "buildAFactory2Game:";

    function EV(kk) {
      let {
        def: ek,
        reached: Ck,
        banked: Xk,
        itemNames: Sk
      } = kk;
      const {
        t: Tk
      } = (0, KS.D)();
      return (0, Go.jsx)("ul", {
        className: "Baf2CoreCost",
        children: ek.cost.map((kk => {
          let {
            item: ek,
            amount: wk
          } = kk;
          const ik = Ck ? 0 : Xk(ek);
          return (0, Go.jsx)("li", {
            children: (0, Go.jsx)(AV, {
              item: ek,
              itemNames: Sk,
              children: (0, Go.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: ik > 0 ? Tk(`${DV}coreBankedFor`, {
                  amount: String(ik),
                  total: String(wk)
                }) : `\xd7${wk}`
              })
            })
          }, ek)
        }))
      })
    }

    function sV(kk, ek) {
      if (ek >= Yk()) return kk(`${DV}coreMaxTier`);
      const Ck = Vk[ek + 1];
      return Ck && !Ck.startsWith("upgradeCore") ? kk(`${DV}coreGateQuest`, {
        quest: kk(`${DV}quest_${Ck}`)
      }) : kk(`${DV}coreGateClosed`)
    }

    function IV() {
      const {
        t: kk
      } = (0, KS.D)(), ek = AT(), Ck = (0, Xk.useRef)(null), Sk = (0, Xk.useRef)(Date.now());
      return fG(!0, Ck), (0, Go.jsx)("div", {
        ref: Ck,
        className: "Baf2CoreGrow",
        children: (0, Go.jsx)(iT.i, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - Sk.current >= 600 && ek.send(Ak, {
              baf2CoreAction: "submit"
            })
          },
          children: kk(`${DV}coreGrow`)
        })
      })
    }

    function tV(kk) {
      let {
        message: ek,
        itemNames: Ck,
        next: Xk
      } = kk;
      const Sk = AT(),
        {
          t: Tk
        } = (0, KS.D)(),
        wk = ek.baf2CoreTier,
        ik = ek.baf2CoreReady,
        Gk = ek.baf2CoreNeeds.filter((kk => {
          let [, ek, Ck, Xk] = kk;
          return Xk > 0 && ek < Ck
        })),
        Vk = ek.baf2CoreNeeds.every((kk => {
          let [, ek, Ck] = kk;
          return ek >= Ck
        })),
        Yk = ek.baf2CoreKeep;
      return (0, Go.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, Go.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [ik && (0, Go.jsx)(IV, {}), (0, Go.jsx)("h3", {
            children: Tk(`${DV}coreBring`)
          }), (0, Go.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: ek.baf2CoreNeeds.map((kk => {
              let [ek, Xk, wk, ik] = kk;
              return (0, Go.jsxs)("li", {
                className: VS()({
                  Done: Xk >= wk
                }),
                children: [(0, Go.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, Go.jsx)(JS.d, {
                    itemName: ek,
                    amount: 0
                  })
                }), (0, Go.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, Go.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, Go.jsx)(PS.c, {
                      text: Ck[ek]
                    }), (0, Go.jsxs)("span", {
                      children: [Xk, "/", wk]
                    })]
                  }), (0, Go.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, Go.jsx)("div", {
                      style: {
                        width: 100 * Xk / wk + "%"
                      }
                    }), ik > 0 && (0, Go.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * ik / wk + "%"
                      }
                    })]
                  })]
                }), ik > 0 && Xk < wk && (0, Go.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    Sk.send(Ak, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: ek
                    })
                  },
                  children: Tk(`${DV}coreDeposit`, {
                    amount: String(ik)
                  })
                })]
              }, ek)
            }))
          }), ek.baf2CoreCharge && (0, Go.jsx)(zV, {
            charge: ek.baf2CoreCharge,
            hint: ek.baf2CoreChargeHint,
            itemNames: Ck
          }), !ik && Gk.length > 1 && (0, Go.jsx)(iT.i, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              Sk.send(Ak, {
                baf2CoreAction: "submit"
              })
            },
            children: Tk(`${DV}coreHandOver`)
          }), !ik && void 0 !== Yk && (0, Go.jsx)("p", {
            className: "Baf2CoreHint",
            children: Tk(`${DV}coreKeepRest`, {
              item: (0, tS.g)(Tk, Yk)
            })
          }), !ik && !Vk && 0 === Gk.length && void 0 === Yk && (0, Go.jsx)("p", {
            className: "Baf2CoreHint",
            children: Tk(`${DV}coreNothingHeld`)
          }), (0, Go.jsx)(bV, {
            message: ek,
            itemNames: Ck
          })]
        }), (0, Go.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Go.jsx)("h3", {
            children: Tk(`${DV}coreRewards`)
          }), (0, Go.jsx)(lV, {
            def: Xk,
            tier: wk + 1,
            itemNames: Ck
          })]
        })]
      })
    }

    function WV(kk) {
      let {
        message: ek,
        itemNames: Ck,
        shown: Xk
      } = kk;
      const {
        t: Sk
      } = (0, KS.D)(), Tk = ek.baf2CoreTier, wk = xk(Xk), ik = Xk <= Tk, Gk = new Map(ek.baf2CoreBanked), Vk = !ck(Tk, yk(ek)) && Xk === Tk;
      return (0, Go.jsxs)("div", {
        className: VS()("Baf2CoreBody", {
          Locked: !ik
        }),
        children: [(0, Go.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Go.jsx)("h3", {
            children: Sk(ik ? `${DV}coreItTook` : `${DV}coreItNeeds`)
          }), 0 === wk.cost.length && (0, Go.jsx)("p", {
            className: "Baf2CoreHint",
            children: Sk(`${DV}coreTierStart`)
          }), wk.cost.length > 0 && (0, Go.jsx)(EV, {
            def: wk,
            reached: ik,
            banked: kk => {
              var ek;
              return function(kk, ek, Ck, Xk) {
                let Sk = kk;
                for (let wk = ek + 2; wk <= Ck; wk++) {
                  var Tk;
                  const kk = xk(wk).cost.find((kk => kk.item === Xk)),
                    ek = Math.min(Sk, null !== (Tk = null === kk || void 0 === kk ? void 0 : kk.amount) && void 0 !== Tk ? Tk : 0);
                  if (wk === Ck) return ek;
                  Sk -= ek
                }
                return 0
              }(null !== (ek = Gk.get(kk)) && void 0 !== ek ? ek : 0, Tk, Xk, kk)
            },
            itemNames: Ck
          }), wk.charge && (0, Go.jsx)(hV, {
            charge: wk.charge,
            reached: ik,
            itemNames: Ck
          }), Vk && (0, Go.jsxs)(Go.Fragment, {
            children: [(0, Go.jsx)("p", {
              className: "Baf2CoreHint",
              children: sV(Sk, Tk)
            }), (0, Go.jsx)(bV, {
              message: ek,
              itemNames: Ck
            })]
          })]
        }), (0, Go.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Go.jsx)("h3", {
            children: Sk(ik ? `${DV}coreGave` : `${DV}coreLockedRewards`)
          }), (0, Go.jsx)(lV, {
            def: wk,
            tier: Xk,
            itemNames: Ck
          })]
        })]
      })
    }

    function HV(kk, ek) {
      const {
        key: Ck,
        params: Xk
      } = Kk(ek - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return kk(`${DV}${Ck}`, Xk)
    }
    const vV = "buildAFactory2Game:",
      mV = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      OV = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function gV(kk) {
      let {
        view: ek,
        close: Ck,
        askIslands: Sk
      } = kk;
      const {
        t: Tk
      } = (0, KS.D)(), [wk, ik] = (0, Xk.useState)(!1);
      (0, Xk.useEffect)((() => {
        if (!wk) return;
        const kk = window.setTimeout((() => {
          ik(!1)
        }), US.c);
        return () => {
          window.clearTimeout(kk)
        }
      }), [wk]);
      const {
        message: Gk,
        itemNames: Vk
      } = ek, Yk = Gk.baf2CoreTier, dk = xk(Yk), uk = ck(Yk, yk(Gk)), [Jk, Pk] = Gk.baf2CoreMachines, [Ak, Uk] = Gk.baf2CoreBelts, Rk = Gk.baf2CoreStorage, lk = Gk.baf2CoreReady, [pk, nk] = (0, Xk.useState)(null), fk = (null === pk || void 0 === pk ? void 0 : pk.at) === Yk && pk.ready === lk ? pk.tier : uk ? Yk + 1 : Yk;
      let Zk = "coreTierLocked";
      fk <= Yk ? Zk = "coreTierReached" : fk === Yk + 1 && (Zk = "coreTierNext");
      const ak = Tk(`${vV}${xk(fk).nameKey}`),
        qk = fk === Yk + 1 ? uk : null,
        bk = Kk(fk, {
          tier: Zk,
          stage: mV[Zk],
          atomic: OV[Zk]
        }),
        rk = Tk(`${vV}${bk.key}`, {
          ...bk.params,
          name: ak
        }),
        Mk = Kk(Yk, Qk),
        jk = Tk(`${vV}${Mk.key}`, {
          ...Mk.params,
          name: Tk(`${vV}${dk.nameKey}`)
        });
      return (0, Go.jsx)(wT.e, {
        close: Ck,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, Go.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, Go.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Go.jsxs)("div", {
              children: [(0, Go.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Tk(`${vV}coreTitle`)
              }), void 0 !== Gk.baf2CoreIslandName && (0, Go.jsx)("p", {
                className: "Baf2CoreIsland",
                children: Gk.baf2CoreIslandName
              }), (0, Go.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, Go.jsx)("span", {
                  children: jk
                }), (0, Go.jsx)("span", {
                  className: VS()({
                    Full: Jk >= Pk
                  }),
                  children: Tk(`${vV}coreMachineCount`, {
                    amount: String(Jk),
                    total: String(Pk)
                  })
                }), (0, Go.jsx)("span", {
                  className: VS()({
                    Full: Ak >= Uk
                  }),
                  children: Tk(`${vV}coreBeltCount`, {
                    amount: String(Ak),
                    total: String(Uk)
                  })
                }), void 0 !== Rk && (0, Go.jsx)("span", {
                  className: VS()({
                    Full: Rk[0] >= Rk[1]
                  }),
                  children: Tk(`${vV}coreStorageCount`, {
                    amount: String(Rk[0]),
                    total: String(Rk[1])
                  })
                })]
              })]
            }), (0, Go.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [Gk.baf2CoreIslands && (0, Go.jsx)(iT.d, {
                className: "Baf2CoreIslandsButton",
                disabled: wk,
                onClick: () => {
                  ik(!0), Sk()
                },
                children: Tk(`${vV}islandsOpenButton`)
              }), (0, Go.jsx)(iT.h, {
                onClick: Ck
              })]
            })]
          }), (0, Go.jsx)(xV, {
            tier: Yk,
            shown: fk,
            nK: kk => {
              nk({
                tier: kk,
                at: Yk,
                ready: lk
              })
            }
          }), (0, Go.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [rk, fk > Yk + 1 && (0, Go.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: HV(Tk, fk)
            })]
          }), 6 === fk && fk > Yk && (0, Go.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Tk(`${vV}coreStagesNote`)
          }), 11 === fk && fk > Yk && (0, Go.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Tk(`${vV}coreAtomicNote`)
          }), qk && (0, Go.jsx)(tV, {
            message: Gk,
            itemNames: Vk,
            next: qk
          }), !qk && (0, Go.jsx)(WV, {
            message: Gk,
            itemNames: Vk,
            shown: fk
          })]
        })
      })
    }
    const NV = {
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
    const BV = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: mS,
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

    function FV(kk) {
      return kk.baf2DropCometOreOnly ? "dropCometOre" : kk.baf2DropCometIsotope ? "seed" === kk.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function kY(kk) {
      let {
        message: ek,
        quests: Ck,
        close: Sk,
        leave: Tk
      } = kk;
      const wk = AT(),
        {
          t: ik
        } = (0, KS.D)(),
        Gk = (0, zG.i)(RS, Ck.get()),
        Vk = function(kk) {
          var ek;
          if (!qk(kk.tutorial)) return null;
          const Ck = kk.rows.find((kk => kk.current)),
            Xk = Ck ? NV[Ck.key] : void 0;
          return null !== (ek = null !== Xk && void 0 !== Xk ? Xk : kk.side ? NV[kk.side.row.key] : void 0) && void 0 !== ek ? ek : null
        }(Gk),
        Yk = null === Gk.tier || NS(Gk.tier),
        dk = Yk ? BV : BV.filter((kk => {
          let {
            item: ek
          } = kk;
          return ek !== mS
        })),
        [uk, Kk] = (0, Xk.useState)(null),
        Qk = null !== uk && void 0 !== uk ? uk : !ek.baf2DropFoundSalvage && Yk,
        Jk = ek.baf2DropRuinDistance,
        Pk = ek.baf2DropComet,
        xk = ek.baf2DropOldWorks,
        ck = ek.baf2DropGrove,
        Ak = function(kk) {
          return 2 + Number(void 0 !== kk.baf2DropComet) + Number(!!kk.baf2DropOwedComet || void 0 !== kk.baf2DropOwedWaitMinutes) + Number(void 0 !== kk.baf2DropDigDistance) + Number(void 0 !== kk.baf2DropOldWorks) + Number(void 0 !== kk.baf2DropGrove)
        }(ek),
        yk = kk => {
          wk.send("baf2Drop", {
            baf2DropTo: kk
          }), Tk()
        };
      let Uk = ik("buildAFactory2Game:dropRuinNone");
      if (null !== Jk) {
        let kk = ek.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        ek.baf2DropRuinOldWorks && (kk = "dropRuinOldWorks");
        const Ck = void 0 === ek.baf2DropRuinCluster ? ik("buildAFactory2Game:dropRuinOpen") : ik("buildAFactory2Game:dropRuinCluster", {
          count: String(ek.baf2DropRuinCluster)
        });
        Uk = `${ik(`buildAFactory2Game:${kk}`,{distance:String(Jk)})} ${Ck}`
      }
      let Rk = ik("buildAFactory2Game:dropBelowDescription");
      void 0 !== ek.baf2DropBelowLook && (Rk = ik("buildAFactory2Game:dropBelowLook", {
        look: ik(ek.baf2DropBelowLook)
      }));
      const lk = "buildAFactory2Game:wildsRegion_survivorGrove" === ek.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        pk = wo(ik, 60 * function(kk) {
          const [ek, Ck] = (0, Xk.useState)((() => Date.now())), [Sk, Tk] = (0, Xk.useState)(ek);
          return (0, Xk.useEffect)((() => {
            const kk = Date.now();
            Ck(kk), Tk(kk)
          }), [kk]), (0, Xk.useEffect)((() => {
            const kk = window.setInterval((() => {
              Tk(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(kk)
            }
          }), []), Math.max(1, kk.baf2DropRenewMinutes - Math.floor((Sk - ek) / 6e4))
        }(ek)),
        nk = function(kk, ek, Ck) {
          return "ruin" === kk && !Ck || "owed" === kk && !ek.baf2DropOwedComet ? null : kk
        }(Vk, ek, null !== Jk),
        fk = function(kk) {
          for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
          return VS()("Baf2DropTile", ...Ck, {
            Wanted: nk === kk
          })
        };
      return (0, Go.jsx)(wT.e, {
        close: Sk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Go.jsxs)("section", {
          className: VS()("Baf2Panel Baf2DropMap", {
            Many: Ak >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, Go.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Go.jsxs)("div", {
              children: [(0, Go.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: ik("buildAFactory2Game:dropMapTitle")
              }), (0, Go.jsx)("p", {
                children: ik("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, Go.jsx)(iT.h, {
              onClick: Sk
            })]
          }), (0, Go.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Pk && (0, Go.jsxs)(iT.B, {
              className: fk("comet", "Baf2DropComet"),
              onClick: () => {
                yk("comet")
              },
              children: [(0, Go.jsx)("strong", {
                children: ik("buildAFactory2Game:dropComet")
              }), (0, Go.jsx)("span", {
                children: ik(`buildAFactory2Game:${FV(ek)}`, {
                  distance: String(Pk)
                })
              })]
            }), ek.baf2DropOwedComet && (0, Go.jsxs)(iT.B, {
              className: fk("owed", "Baf2DropComet"),
              onClick: () => {
                yk("owed")
              },
              children: [(0, Go.jsx)("strong", {
                children: ik("buildAFactory2Game:dropOwedComet")
              }), (0, Go.jsx)("span", {
                children: ek.baf2DropOwedIsotope ? ik("buildAFactory2Game:dropOwedIsotopeDescription") : ik("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== ek.baf2DropOwedWaitMinutes && (0, Go.jsxs)(iT.B, {
              className: fk("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, Go.jsx)("strong", {
                children: ik("buildAFactory2Game:dropOwedComet")
              }), (0, Go.jsx)("span", {
                children: ik("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(ek.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, Go.jsxs)(iT.d, {
              className: fk("below"),
              onClick: () => {
                yk("below")
              },
              children: [(0, Go.jsx)("strong", {
                children: ik("buildAFactory2Game:dropBelow")
              }), (0, Go.jsx)("span", {
                children: Rk
              })]
            }), void 0 !== ek.baf2DropDigDistance && (0, Go.jsxs)(iT.n, {
              className: fk("dig"),
              onClick: () => {
                yk("dig")
              },
              children: [(0, Go.jsx)("strong", {
                children: ik("buildAFactory2Game:dropDig")
              }), (0, Go.jsx)("span", {
                children: ik("buildAFactory2Game:dropDigDescription", {
                  distance: String(ek.baf2DropDigDistance),
                  y: To(ek.baf2DropDigY)
                })
              })]
            }), void 0 !== ck && (0, Go.jsxs)(iT.n, {
              className: fk("grove", "Baf2DropGrove"),
              onClick: () => {
                yk("grove")
              },
              children: [(0, Go.jsx)("strong", {
                children: ik("buildAFactory2Game:dropGrove")
              }), (0, Go.jsx)("span", {
                children: ik(`buildAFactory2Game:${lk}`, {
                  distance: String(ck)
                })
              })]
            }), (0, Go.jsxs)(iT.i, {
              className: fk("ruin"),
              disabled: null === Jk,
              onClick: () => {
                yk("ruin")
              },
              children: [(0, Go.jsx)("strong", {
                children: ik("buildAFactory2Game:dropRuin")
              }), (0, Go.jsx)("span", {
                children: Uk
              })]
            }), void 0 !== xk && (0, Go.jsxs)(iT.S, {
              className: fk("works"),
              onClick: () => {
                yk("works")
              },
              children: [(0, Go.jsx)("strong", {
                children: ik("buildAFactory2Game:dropOldWorks")
              }), (0, Go.jsx)("span", {
                children: ik("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(xk)
                })
              })]
            })]
          }), (0, Go.jsx)("p", {
            className: "Baf2DropRenew",
            children: ik("buildAFactory2Game:dropRenew", {
              time: pk
            })
          }), (0, Go.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Qk,
            onToggle: kk => {
              kk.currentTarget.open !== Qk && Kk(kk.currentTarget.open)
            },
            children: [(0, Go.jsx)("summary", {
              children: ik("buildAFactory2Game:dropSalvageWhat")
            }), (0, Go.jsx)("p", {
              children: ik("buildAFactory2Game:dropSalvageIntro")
            }), (0, Go.jsx)("ul", {
              children: dk.map((kk => {
                let {
                  item: ek,
                  nameKey: Ck,
                  useKey: Xk,
                  params: Sk
                } = kk;
                return (0, Go.jsxs)("li", {
                  children: [(0, Go.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, Go.jsx)(JS.d, {
                      itemName: ek,
                      amount: 0
                    })
                  }), (0, Go.jsxs)("span", {
                    children: [(0, Go.jsx)("strong", {
                      children: ik(Ck)
                    }), ": ", ik(Xk, Sk)]
                  })]
                }, ek)
              }))
            })]
          })]
        })
      })
    }
    const eY = "buildAFactory2Game:";

    function CY(kk, ek) {
      return kk.sendIslandEdit(Xe, {
        baf2CoopAction: "leave",
        baf2IslandId: ek.baf2IslandId
      })
    }

    function XY(kk) {
      let {
        card: ek,
        canRename: Ck,
        done: Sk,
        t: Tk
      } = kk;
      const wk = AT(),
        [ik, Gk] = (0, Xk.useState)(ek.baf2IslandName),
        Vk = XG(ik),
        Yk = "" === Vk || SG(Vk),
        dk = () => {
          !Yk && Ck && (Vk !== ek.baf2IslandName ? Sk(wk.sendIslandEdit(Ce, {
            baf2IslandsAction: "rename",
            baf2IslandId: ek.baf2IslandId,
            baf2IslandName: Vk
          })) : Sk(null))
        },
        uk = () => {
          Sk(null)
        };
      return (0, Go.jsxs)("div", {
        className: "Baf2IslandForm",
        ...pG(uk),
        children: [(0, Go.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Tk(`${eY}islandsRenameLabel`), (0, Go.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: ik,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: nG,
            onChange: kk => {
              Gk(kk.target.value)
            },
            ...lG(dk, uk)
          })]
        }), "" === Vk && (0, Go.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Tk(`${eY}islandsRenameEmpty`)
        }), SG(Vk) && (0, Go.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Tk(`${eY}islandsNameReserved`)
        }), (0, Go.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Go.jsx)(iT.n, {
            disabled: Yk || !Ck,
            onClick: dk,
            children: Tk(`${eY}islandsRenameSave`)
          }), (0, Go.jsx)(iT.d, {
            onClick: uk,
            children: Tk(`${eY}islandsCancel`)
          })]
        })]
      })
    }

    function SY(kk) {
      let {
        card: ek,
        canDelete: Ck,
        done: Sk,
        t: Tk
      } = kk;
      const wk = AT(),
        [ik, Gk] = (0, Xk.useState)(""),
        Vk = function(kk, ek) {
          return XG(kk).toLowerCase() === XG(ek).toLowerCase()
        }(ik, ek.baf2IslandName),
        Yk = () => {
          Vk && Ck && Sk(wk.sendIslandEdit(Ce, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: ek.baf2IslandId
          }))
        },
        dk = () => {
          Sk(null)
        },
        uk = KG("name"),
        [Kk, Qk = ""] = Tk(`${eY}islandsDeleteConfirm`, {
          name: uk
        }).split(uk);
      return (0, Go.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...pG(dk),
        children: [(0, Go.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, Go.jsxs)("span", {
            children: [Kk, (0, Go.jsx)("strong", {
              children: ek.baf2IslandName
            }), Qk]
          }), (0, Go.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: ik,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: nG,
            onChange: kk => {
              Gk(kk.target.value)
            },
            ...lG(Yk, dk)
          })]
        }), AG(ek) && (0, Go.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Tk(`${eY}islandsDeleteLeftBack`)
        }), (0, Go.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Go.jsx)(iT.S, {
            disabled: !Vk || !Ck,
            onClick: Yk,
            children: Tk(`${eY}islandsDeleteForGood`)
          }), (0, Go.jsx)(iT.d, {
            onClick: dk,
            children: Tk(`${eY}islandsCancel`)
          })]
        })]
      })
    }

    function oY(kk) {
      let {
        members: ek,
        t: Ck
      } = kk;
      const Xk = ek.length;
      return (0, Go.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, Go.jsxs)("span", {
          children: [1 === Xk ? Ck(`${eY}islandsPlayersOne`) : Ck(`${eY}islandsPlayers`, {
            count: String(Xk)
          }), " "]
        }), ek.map(((kk, ek) => (0, Go.jsxs)("span", {
          className: VS()("Baf2IslandMember", {
            Here: kk.baf2MemberHere
          }),
          title: kk.baf2MemberHere ? Ck(`${eY}islandsPlayerHere`) : void 0,
          children: [kk.baf2MemberName, ek < Xk - 1 ? ", " : ""]
        }, kk.baf2MemberKey)))]
      })
    }

    function TY(kk) {
      let {
        card: ek,
        answered: Ck,
        nowMs: Sk,
        t: Tk
      } = kk;
      const wk = AT(),
        [ik, Gk] = (0, Xk.useState)(new Map),
        Vk = AG(ek);
      if (!Vk) return null;
      return (0, Go.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, Go.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Tk(`${eY}islandsLeftTitle`)
        }), (0, Go.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Vk.left.map((kk => {
            const Xk = kk.baf2LeftKey,
              Yk = UG(ik.get(Xk), Ck, Sk),
              dk = function(kk) {
                return 1 === kk ? [`${Fi}islandsLeftItemsOne`] : [`${Fi}islandsLeftItems`, {
                  count: String(kk)
                }]
              }(kk.baf2LeftItems);
            return (0, Go.jsx)("li", {
              className: VS()("Baf2IslandPerson", {
                Pending: Yk
              }),
              children: (0, Go.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Go.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: kk.baf2LeftName
                }), (0, Go.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Tk(dk[0], dk[1])
                }), Vk.claim && (0, Go.jsx)(iT.n, {
                  className: "Baf2IslandPersonButton",
                  disabled: Yk,
                  onClick: () => {
                    (kk => {
                      const Ck = wk.sendIslandEdit(Xe, {
                        baf2CoopAction: "claim",
                        baf2IslandId: ek.baf2IslandId,
                        baf2LeftKey: kk
                      });
                      Gk((ek => new Map(ek).set(kk, {
                        atMs: Date.now(),
                        answer: Ck
                      })))
                    })(Xk)
                  },
                  children: Tk(`${eY}islandsClaim`)
                })]
              })
            }, Xk)
          }))
        }), Vk.goThere && (0, Go.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Tk(`${eY}islandsClaimGoThere`)
        })]
      })
    }

    function wY(kk) {
      let {
        card: ek,
        view: Ck,
        blocked: Sk,
        maxIslands: Tk,
        answered: wk,
        nowMs: ik,
        done: Gk,
        openSocial: Vk,
        t: Yk
      } = kk;
      const dk = AT(),
        [uk, Kk] = (0, Xk.useState)(new Map),
        [Qk, Jk] = (0, Xk.useState)(new Map),
        [Pk, xk] = (0, Xk.useState)(null),
        ck = (0, Xk.useRef)(null);
      qG(ck);
      const Ak = ek.baf2IslandId,
        yk = ek.baf2IslandCoop,
        Uk = null !== yk && void 0 !== yk && yk.baf2CoopMembers.some((kk => kk.baf2MemberKey === Pk)) ? Pk : null,
        Rk = function(kk, ek) {
          const Ck = kk.baf2IslandCoop;
          return Ck && yG(Ck) || null !== ek ? void 0 : kk.baf2IslandInvitable
        }(ek, Sk),
        lk = function(kk, ek) {
          const Ck = kk.baf2IslandCoop;
          return Ck && yG(Ck) ? {
            key: `${Fi}islandsCoopFull`,
            params: {
              max: String(Ck.baf2CoopMax)
            }
          } : void 0 !== kk.baf2IslandInvitable && null === ek || Ck && !Ck.baf2CoopManageHere ? null : "degraded" === ek || "stuck" === ek ? {
            key: `${Fi}islandsInviteNotLoaded`
          } : null === ek || function(kk) {
            return "notHome" === kk || "wilds" === kk || "visiting" === kk
          }(ek) || iG(ek) ? {
            key: `${Fi}islandsInviteGoThere`
          } : {
            key: `${Fi}islandsInviteBusy`
          }
        }(ek, Sk),
        pk = () => {
          var kk;
          xk(null), null === (kk = ck.current) || void 0 === kk || kk.focus()
        };
      return (0, Go.jsxs)("div", {
        ref: ck,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...pG(null === Uk ? Gk : pk),
        children: [yk && (0, Go.jsxs)(Go.Fragment, {
          children: [(0, Go.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Yk(`${eY}islandsPlayersTitle`, {
              count: String(yk.baf2CoopMembers.length),
              max: String(yk.baf2CoopMax)
            })
          }), (0, Go.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: yk.baf2CoopMembers.map(((kk, ek) => {
              const Xk = kk.baf2MemberKey,
                Sk = UG(uk.get(Xk), wk, ik);
              return (0, Go.jsxs)("li", {
                className: VS()("Baf2IslandPerson", {
                  Pending: Sk
                }),
                children: [(0, Go.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, Go.jsx)("span", {
                    className: VS()("Baf2IslandPersonName", {
                      Here: kk.baf2MemberHere
                    }),
                    children: kk.baf2MemberName
                  }), kk.baf2MemberHere && (0, Go.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Yk(`${eY}islandsPlayerHere`)
                  }), 0 === ek && (0, Go.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Yk(`${eY}islandsPlayerOwner`)
                  }), Ck.remove && ek > 0 && !Sk && Uk !== Xk && (0, Go.jsx)(iT.V, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var kk;
                      xk(Xk), null === (kk = ck.current) || void 0 === kk || kk.focus()
                    },
                    children: Yk(`${eY}islandsRemove`)
                  })]
                }), Uk === Xk && (0, Go.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, Go.jsx)("p", {
                    children: QG(Yk, `${eY}islandsRemoveConfirm`, {
                      player: kk.baf2MemberName
                    })
                  }), (0, Go.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, Go.jsx)(iT.S, {
                      onClick: () => {
                        (kk => {
                          const ek = dk.sendIslandEdit(Xe, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: Ak,
                            baf2MemberKey: kk.baf2MemberKey
                          });
                          Kk((Ck => new Map(Ck).set(kk.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: ek
                          }))), pk()
                        })(kk)
                      },
                      children: Yk(`${eY}islandsRemoveYes`)
                    }), (0, Go.jsx)(iT.d, {
                      onClick: pk,
                      children: Yk(`${eY}islandsCancel`)
                    })]
                  })]
                })]
              }, Xk)
            }))
          })]
        }), (void 0 !== Rk || null !== lk) && (0, Go.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Yk(`${eY}islandsInviteTitle`)
        }), !yk && (void 0 !== Rk || null !== lk) && (0, Go.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Yk(`${eY}islandsInviteShareNote`)
        }), 0 === (null === Rk || void 0 === Rk ? void 0 : Rk.length) && (0, Go.jsx)(iY, {
          openSocial: Vk,
          t: Yk
        }), void 0 !== Rk && Rk.length > 0 && (0, Go.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Rk.map((kk => {
            const ek = !0 === kk.baf2InvitableSent || UG(Qk.get(kk.baf2InvitableId), wk, ik);
            return (0, Go.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, Go.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Go.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: kk.baf2InvitableName
                }), kk.baf2InvitableFull && !ek && (0, Go.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Yk(`${eY}islandsInviteTheirFull`, {
                    max: String(Tk)
                  })
                }), (ek || !kk.baf2InvitableFull) && (0, Go.jsx)(iT.n, {
                  className: "Baf2IslandPersonButton",
                  disabled: ek,
                  onClick: () => {
                    (kk => {
                      const ek = dk.sendIslandEdit(Xe, {
                        baf2CoopAction: "invite",
                        baf2IslandId: Ak,
                        baf2InvitableId: kk
                      });
                      Jk((Ck => new Map(Ck).set(kk, {
                        atMs: Date.now(),
                        answer: ek
                      })))
                    })(kk.baf2InvitableId)
                  },
                  children: Yk(ek ? `${eY}islandsInvited` : `${eY}islandsInvite`)
                })]
              })
            }, kk.baf2InvitableId)
          }))
        }), lk && (0, Go.jsx)(MG, {
          note: lk,
          t: Yk
        }), (0, Go.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Go.jsx)(iT.d, {
            onClick: Gk,
            children: Yk(`${eY}islandsDone`)
          })
        })]
      })
    }

    function iY(kk) {
      let {
        openSocial: ek,
        t: Ck
      } = kk;
      return (0, Go.jsxs)(Go.Fragment, {
        children: [(0, Go.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ck(ek ? `${eY}islandsInviteNobody` : `${eY}islandsInviteNobodyGuest`)
        }), ek && (0, Go.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Go.jsx)(iT.d, {
            onClick: ek,
            children: Ck("socialBar:social")
          })
        })]
      })
    }

    function GY(kk) {
      let {
        className: ek,
        text: Ck,
        ConfirmButton: Sk,
        confirmLabel: Tk,
        canConfirm: wk,
        send: ik,
        done: Gk,
        t: Vk
      } = kk;
      const Yk = (0, Xk.useRef)(null);
      qG(Yk);
      const dk = () => {
        Gk(null)
      };
      return (0, Go.jsxs)("div", {
        ref: Yk,
        tabIndex: -1,
        className: VS()("Baf2IslandForm", ek),
        ...pG(dk),
        children: [(0, Go.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Ck
        }), (0, Go.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Go.jsx)(Sk, {
            disabled: !wk,
            onClick: () => {
              wk && Gk(ik())
            },
            children: Tk
          }), (0, Go.jsx)(iT.d, {
            onClick: dk,
            children: Vk(`${eY}islandsCancel`)
          })]
        })]
      })
    }

    function VY(kk) {
      return "hidden" !== kk
    }

    function YY(kk) {
      var ek, Ck;
      let {
        card: Sk,
        keepOwn: Tk,
        blocked: wk,
        maxIslands: ik,
        serverNowMs: Gk,
        nowMs: Vk,
        actions: Yk,
        full: dk,
        waits: uk,
        answered: Kk,
        mode: Qk,
        setMode: Jk,
        pending: Pk,
        onSent: xk,
        switchTo: ck,
        leave: Ak,
        coopOn: yk,
        openSocial: Uk,
        t: Rk
      } = kk;
      const lk = AT(),
        pk = Sk.baf2IslandActive,
        nk = pk ? null : function(kk, ek) {
          if (kk <= 0) return null;
          const Ck = ek - kk;
          if (Ck < Co) return [`${Fi}islandsPlayedJustNow`];
          if (Ck < kG) return [`${Fi}islandsPlayedMinutes`, {
            minutes: String(Math.floor(Ck / Co))
          }];
          if (Ck < eG) return [`${Fi}islandsPlayedHours`, {
            hours: String(Math.floor(Ck / kG))
          }];
          const Xk = Math.floor(Ck / eG);
          return 1 === Xk ? [`${Fi}islandsPlayedDay`] : [`${Fi}islandsPlayedDays`, {
            days: String(Xk)
          }]
        }(Sk.baf2IslandLastPlayedMs, Gk),
        fk = void 0 === (Zk = Sk.baf2IslandItems) ? null : 0 === Zk ? [`${Fi}islandsItemsNone`] : 1 === Zk ? [`${Fi}islandsItemsOne`] : [`${Fi}islandsItems`, {
          count: String(Zk)
        }];
      var Zk;
      const ak = function(kk) {
          return kk ? 1 === kk ? [`${Fi}islandsWaitingOne`] : [`${Fi}islandsWaiting`, {
            count: String(kk)
          }] : null
        }(Sk.baf2IslandWaiting),
        qk = Sk.baf2IslandUnreadable,
        bk = Sk.baf2IslandCoop,
        rk = cG(Sk, Yk, Tk, dk, yk, wk),
        Mk = (0, Xk.useRef)(null);
      fG(null !== Qk, Mk);
      const jk = () => {
          var kk;
          Jk(null), null === (kk = Mk.current) || void 0 === kk || kk.focus()
        },
        Lk = (kk, ek) => {
          jk(), null !== kk && xk(kk, ek)
        },
        zk = (kk, ek) => Rk(`${eY}${kk}`, {
          time: wo(Rk, ek)
        });
      return (0, Go.jsxs)("li", {
        ref: Mk,
        tabIndex: -1,
        className: VS()("Baf2IslandCard", {
          Active: pk,
          Pending: Pk,
          Shared: void 0 !== bk
        }),
        children: [(0, Go.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, Go.jsx)("strong", {
            className: "Baf2IslandName",
            children: Sk.baf2IslandName
          }), pk && (0, Go.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Rk(`${eY}islandsOnThis`)
          }), bk && (0, Go.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Rk(`${eY}islandsShared`)
          })]
        }), "member" === (null === bk || void 0 === bk ? void 0 : bk.baf2CoopRole) && (0, Go.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: QG(Rk, `${eY}islandsSharedBy`, {
            owner: bk.baf2CoopOwner
          })
        }), void 0 !== qk && (0, Go.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Rk("newer" === qk ? `${eY}islandsUnreadable` : `${eY}islandsDamaged`)
        }), "corrupt" === qk && dk && (0, Go.jsx)("p", {
          className: "Baf2IslandStats",
          children: Rk(`${eY}islandsDamagedFull`)
        }), void 0 === qk && (0, Go.jsxs)(Go.Fragment, {
          children: [(0, Go.jsx)(rG, {
            tier: Sk.baf2IslandTier,
            t: Rk
          }), (0, Go.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, Go.jsx)("span", {
              children: 1 === Sk.baf2IslandQuestsDone ? Rk(`${eY}islandsQuestsDoneOne`) : Rk(`${eY}islandsQuestsDone`, {
                count: String(Sk.baf2IslandQuestsDone)
              })
            }), (0, Go.jsx)("span", {
              children: 1 === Sk.baf2IslandMachines ? Rk(`${eY}islandsMachinesOne`) : Rk(`${eY}islandsMachines`, {
                count: String(Sk.baf2IslandMachines)
              })
            }), fk && (0, Go.jsx)("span", {
              children: Rk(fk[0], fk[1])
            }), ak && (0, Go.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Rk(ak[0], ak[1])
            }), nk && (0, Go.jsx)("span", {
              children: Rk(nk[0], nk[1])
            })]
          })]
        }), bk && void 0 === bk.baf2CoopState && "people" !== Qk && (0, Go.jsx)(oY, {
          members: bk.baf2CoopMembers,
          t: Rk
        }), null === Qk && (0, Go.jsx)(TY, {
          card: Sk,
          answered: Kk,
          nowMs: Vk,
          t: Rk
        }), rk.note && (0, Go.jsx)(MG, {
          note: rk.note,
          className: VS()({
            Unreachable: void 0 !== (null === bk || void 0 === bk ? void 0 : bk.baf2CoopState)
          }),
          t: Rk
        }), "rename" === Qk && (0, Go.jsx)(XY, {
          card: Sk,
          canRename: "enabled" === rk.rename,
          done: Lk,
          t: Rk
        }), "delete" === Qk && (0, Go.jsx)(SY, {
          card: Sk,
          canDelete: "enabled" === rk.delete,
          done: kk => {
            Lk(kk, bk ? "delete" : void 0)
          },
          t: Rk
        }), "people" === Qk && (0, Go.jsx)(wY, {
          card: Sk,
          view: rk,
          blocked: wk,
          maxIslands: ik,
          answered: Kk,
          nowMs: Vk,
          done: jk,
          openSocial: Uk,
          t: Rk
        }), "leave" === Qk && (0, Go.jsx)(GY, {
          className: "Leave",
          text: QG(Rk, `${eY}islandsLeaveConfirm`, {
            island: Sk.baf2IslandName,
            owner: null !== (ek = null === (Ck = Sk.baf2IslandCoop) || void 0 === Ck ? void 0 : Ck.baf2CoopOwner) && void 0 !== ek ? ek : ""
          }),
          ConfirmButton: iT.S,
          confirmLabel: Rk(`${eY}islandsLeaveYes`),
          canConfirm: "enabled" === rk.leave,
          send: () => CY(lk, Sk),
          done: kk => {
            Lk(kk, "leave"), null !== kk && pk && Ak()
          },
          t: Rk
        }), "unshare" === Qk && (0, Go.jsx)(GY, {
          className: "Unshare",
          text: QG(Rk, `${eY}islandsStopSharingConfirm`, {
            island: Sk.baf2IslandName
          }),
          ConfirmButton: iT.n,
          confirmLabel: Rk(`${eY}islandsStopSharing`),
          canConfirm: "enabled" === rk.unshare,
          send: () => lk.sendIslandEdit(Xe, {
            baf2CoopAction: "unshare",
            baf2IslandId: Sk.baf2IslandId
          }),
          done: kk => {
            Lk(kk), null !== kk && Ak()
          },
          t: Rk
        }), null === Qk && !Pk && (0, Go.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Sk.baf2IslandName,
          children: [VY(rk.switch) && (0, Go.jsx)(iT.n, {
            disabled: "enabled" !== rk.switch,
            onClick: ck,
            children: "tryAgain" === rk.switchLabel ? Rk(`${eY}islandsTryAgain`) : uk.switch > 0 ? zk("islandsSwitchIn", uk.switch) : Rk(`${eY}islandsSwitch`)
          }), VY(rk.rename) && (0, Go.jsx)(iT.d, {
            disabled: "enabled" !== rk.rename,
            onClick: () => {
              Jk("rename")
            },
            children: Rk(`${eY}islandsRename`)
          }), VY(rk.people) && (0, Go.jsx)(iT.d, {
            disabled: "enabled" !== rk.people,
            onClick: () => {
              Jk("people")
            },
            children: Rk("players" === rk.peopleLabel ? `${eY}islandsPlayersButton` : `${eY}islandsInviteButton`)
          }), VY(rk.unshare) && (0, Go.jsx)(iT.d, {
            disabled: "enabled" !== rk.unshare,
            onClick: () => {
              Jk("unshare")
            },
            children: Rk(`${eY}islandsStopSharing`)
          }), VY(rk.dismiss) && (0, Go.jsx)(iT.d, {
            disabled: "enabled" !== rk.dismiss,
            onClick: () => {
              xk(CY(lk, Sk), "dismiss"), pk && Ak()
            },
            children: Rk(`${eY}islandsDismiss`)
          }), VY(rk.leave) && (0, Go.jsx)(iT.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== rk.leave,
            onClick: () => {
              Jk("leave")
            },
            children: pk && uk.switch > 0 ? zk("islandsLeaveIn", uk.switch) : Rk(`${eY}islandsLeave`)
          }), VY(rk.delete) && (0, Go.jsx)(iT.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== rk.delete,
            onClick: () => {
              Jk("delete")
            },
            children: uk.change > 0 && rk.deleteWaits ? zk("islandsDeleteIn", uk.change) : Rk(`${eY}islandsDelete`)
          })]
        })]
      })
    }
    const dY = "buildAFactory2Game:";

    function uY(kk) {
      let {
        invite: ek,
        actions: Ck,
        full: Sk,
        maxIslands: Tk,
        waitSeconds: wk,
        focus: ik,
        focused: Gk,
        join: Vk,
        decline: Yk,
        t: dk
      } = kk;
      const [uk, Kk] = (0, Xk.useState)(!1), Qk = (0, Xk.useRef)(null);
      fG(uk, Qk), (0, Xk.useEffect)((() => {
        var kk;
        ik && (Kk(!0), null === (kk = Qk.current) || void 0 === kk || kk.focus(), Gk())
      }), [ik, Gk]);
      const Jk = function(kk, ek, Ck, Xk, Sk) {
          return Ck ? {
            join: !1,
            note: {
              key: `${Fi}islandsJoinTooMany`,
              params: {
                max: String(Xk)
              }
            }
          } : kk.baf2InvitePlayers >= Sk ? {
            join: !1,
            note: {
              key: `${Fi}islandsJoinFull`
            }
          } : {
            join: ek.switch,
            note: null
          }
        }(ek, Ck, Sk, Tk, 10),
        Pk = ek.baf2InviteIsland,
        xk = ek.baf2InvitePlayers,
        ck = () => {
          var kk;
          Kk(!1), null === (kk = Qk.current) || void 0 === kk || kk.focus()
        },
        Ak = wk > 0 && null === Jk.note ? dk(`${dY}islandsJoinIn`, {
          time: wo(dk, wk)
        }) : dk(`${dY}islandsJoin`);
      return (0, Go.jsxs)("li", {
        ref: Qk,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...uk ? pG(ck) : {},
        children: [(0, Go.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, Go.jsx)("strong", {
            className: "Baf2IslandName",
            children: Pk
          })
        }), (0, Go.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: QG(dk, `${dY}islandsInvitedBy`, {
            owner: ek.baf2InviteOwner
          })
        }), (0, Go.jsx)(rG, {
          tier: ek.baf2InviteTier,
          t: dk
        }), (0, Go.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, Go.jsx)("span", {
            children: 1 === xk ? dk(`${dY}islandsPlayersCountOne`) : dk(`${dY}islandsPlayersCount`, {
              count: String(xk)
            })
          })
        }), Jk.note && (0, Go.jsx)(MG, {
          note: Jk.note,
          t: dk
        }), uk && (0, Go.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: QG(dk, `${dY}islandsJoinConfirm`, {
            island: Pk
          })
        }), !uk && (0, Go.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Pk,
          children: [(0, Go.jsx)(iT.n, {
            disabled: !Jk.join,
            onClick: () => {
              var kk;
              Kk(!0), null === (kk = Qk.current) || void 0 === kk || kk.focus()
            },
            children: Ak
          }), (0, Go.jsx)(iT.d, {
            onClick: Yk,
            children: dk(`${dY}islandsDecline`)
          })]
        }), uk && (0, Go.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Go.jsx)(iT.n, {
            disabled: !Jk.join,
            onClick: Vk,
            children: dk(`${dY}islandsJoinYes`)
          }), (0, Go.jsx)(iT.d, {
            onClick: ck,
            children: dk(`${dY}islandsCancel`)
          })]
        })]
      })
    }

    function KY(kk) {
      let {
        invites: ek,
        actions: Ck,
        full: Xk,
        maxIslands: Sk,
        waitSeconds: Tk,
        focus: wk,
        focused: ik,
        leave: Gk,
        declined: Vk,
        t: Yk
      } = kk;
      const dk = AT();
      return (0, Go.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, Go.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Yk(`${dY}islandsInvitesTitle`)
        }), (0, Go.jsx)("ul", {
          className: "Baf2IslandCards",
          children: ek.map((kk => {
            const ek = kk.baf2InviteId;
            return (0, Go.jsx)(uY, {
              invite: kk,
              actions: Ck,
              full: Xk,
              maxIslands: Sk,
              waitSeconds: Tk,
              focus: wk === ek,
              focused: ik,
              join: () => {
                dk.send(Xe, {
                  baf2CoopAction: "accept",
                  baf2InviteId: ek
                }), Gk()
              },
              decline: () => {
                dk.send(Xe, {
                  baf2CoopAction: "decline",
                  baf2InviteId: ek
                }), Vk(ek)
              },
              t: Yk
            }, ek)
          }))
        })]
      })
    }
    const QY = "buildAFactory2Game:";

    function JY(kk) {
      let {
        cards: ek,
        activeName: Ck,
        canStart: Sk,
        waitSeconds: Tk,
        leave: wk,
        t: ik
      } = kk;
      const Gk = AT(),
        [Vk, Yk] = (0, Xk.useState)(!1),
        [dk, uk] = (0, Xk.useState)(""),
        Kk = (0, Xk.useRef)(null);
      fG(Vk, Kk), (0, Xk.useEffect)((() => {
        var kk;
        Vk && (null === (kk = Kk.current) || void 0 === kk || kk.focus())
      }), [Vk]);
      const Qk = oG(ek),
        Jk = XG(dk),
        Pk = SG(Jk),
        xk = () => {
          Sk && !Pk && (Gk.send(Ce, {
            baf2IslandsAction: "new",
            baf2IslandName: Jk === Qk ? "" : Jk
          }), wk())
        },
        ck = () => {
          var kk;
          Yk(!1), null === (kk = Kk.current) || void 0 === kk || kk.focus()
        };
      return (0, Go.jsxs)("li", {
        ref: Kk,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...Vk ? pG(ck) : {},
        children: [(0, Go.jsx)("strong", {
          className: "Baf2IslandName",
          children: ik(`${QY}islandsNewTitle`)
        }), !Vk && (0, Go.jsx)("p", {
          className: "Baf2IslandStats",
          children: ik(`${QY}islandsNewNote`)
        }), Vk && (0, Go.jsxs)(Go.Fragment, {
          children: [(0, Go.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: QG(ik, `${QY}islandsNewConfirm`, {
              name: Ck
            })
          }), (0, Go.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [ik(`${QY}islandsNewNameLabel`), (0, Go.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: dk,
              placeholder: Qk,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: nG,
              onChange: kk => {
                uk(kk.target.value)
              },
              ...lG(xk, ck)
            })]
          }), Pk && (0, Go.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: ik(`${QY}islandsNameReserved`)
          })]
        }), (0, Go.jsxs)("div", {
          className: VS()("Baf2IslandButtons", {
            Stacked: Vk
          }),
          children: [(0, Go.jsx)(iT.n, {
            disabled: !Sk || Vk && Pk,
            onClick: () => {
              if (!Vk) return uk(Qk), void Yk(!0);
              xk()
            },
            children: Tk > 0 ? ik(`${QY}islandsNewIn`, {
              time: wo(ik, Tk)
            }) : ik(Vk ? `${QY}islandsNewConfirmButton` : `${QY}islandsNew`)
          }), Vk && (0, Go.jsx)(iT.d, {
            onClick: ck,
            children: ik(`${QY}islandsCancel`)
          })]
        })]
      })
    }

    function PY(kk) {
      var ek, Ck;
      let {
        message: Sk,
        arrivedAtMs: Tk,
        close: wk,
        leave: ik,
        openSocial: Gk
      } = kk;
      const Vk = AT(),
        {
          t: Yk
        } = (0, KS.D)(),
        dk = bG(1e3),
        [uk, Kk] = (0, Xk.useState)(null),
        [Qk, Jk] = (0, Xk.useState)(new Map),
        [Pk, xk] = (0, Xk.useState)(new Set),
        ck = Sk.baf2IslandCards,
        Ak = function(kk, ek, Ck, Xk) {
          return (null !== kk && void 0 !== kk ? kk : []).filter((kk => ek + kk.baf2InviteLeftMs > Ck && !Xk.has(kk.baf2InviteId)))
        }(Sk.baf2IslandsInvites, Tk, dk, Pk),
        yk = Ak.map((kk => kk.baf2InviteId)).join(" "),
        Uk = (0, Xk.useRef)(null),
        Rk = ZG(Uk);
      aG(), (0, Xk.useEffect)((() => {
        var kk, ek;
        null !== (kk = Uk.current) && void 0 !== kk && kk.contains(document.activeElement) || (null === (ek = Uk.current) || void 0 === ek || ek.focus())
      }), [Sk, yk]), (0, Xk.useEffect)((() => {
        Jk((kk => function(kk, ek, Ck, Xk) {
          const Sk = new Map;
          for (const Tk of ek) {
            const ek = kk.get(Tk.baf2IslandId);
            ek && (void 0 !== ek.untilGone || Xk < ek.answer) && dG(ek, Tk, Ck) && Sk.set(Tk.baf2IslandId, ek)
          }
          return Sk.size === kk.size ? kk : Sk
        }(kk, Sk.baf2IslandCards, Date.now(), Sk.baf2IslandsAnswered)))
      }), [Sk]);
      const lk = CG(Tk, Sk.baf2IslandsWaitMs, dk),
        pk = Sk.baf2IslandsBlocked,
        nk = GG(pk, lk),
        fk = function(kk, ek) {
          const Ck = GG(kk, 0);
          return {
            switch: Ck.switch ? ek : 0,
            change: Ck.change ? ek : 0
          }
        }(pk, lk),
        Zk = ck.length >= Sk.baf2IslandsMax,
        ak = ck.length > 0,
        qk = function(kk, ek, Ck) {
          return kk + Math.max(0, Ck - ek)
        }(Sk.baf2IslandsNowMs, Tk, dk),
        bk = null !== (ek = null === (Ck = ck.find((kk => kk.baf2IslandActive))) || void 0 === Ck ? void 0 : Ck.baf2IslandName) && void 0 !== ek ? ek : "",
        rk = function(kk) {
          const ek = kk.filter(xG).length;
          return ek <= 1 && ek < kk.length
        }(ck),
        Mk = !0 === Sk.baf2IslandsCoop,
        jk = function(kk, ek) {
          const Ck = kk.find((kk => kk.baf2IslandActive)),
            Xk = null === Ck || void 0 === Ck ? void 0 : Ck.baf2IslandCoop;
          return Ck && "member" === (null === Xk || void 0 === Xk ? void 0 : Xk.baf2CoopRole) ? {
            key: `${Fi}islandsKeepOwnMember`,
            names: {
              owner: Xk.baf2CoopOwner,
              island: Ck.baf2IslandName
            }
          } : {
            key: ek ? `${Fi}islandsKeepOwn` : `${Fi}islandsKeepOwnSolo`
          }
        }(ck, Mk),
        [Lk, zk] = (0, Xk.useState)(null);
      (0, Xk.useEffect)((() => {
        void 0 !== Sk.baf2IslandsFocusInvite && zk(Sk.baf2IslandsFocusInvite)
      }), [Sk]);
      const hk = (0, Xk.useCallback)((() => {
          zk(null)
        }), []),
        Dk = uk ? ck.find((kk => kk.baf2IslandId === uk.id)) : void 0,
        Ek = uk && Dk && "hidden" !== cG(Dk, nk, rk, Zk, Mk, pk)[uk.mode] ? uk : null;
      return (0, Go.jsx)(wT.e, {
        close: wk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Go.jsxs)("section", {
          ref: Uk,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Rk ? {
            marginTop: `${Rk.marginTop}px`,
            maxHeight: `${Rk.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, Go.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Go.jsxs)("div", {
              children: [(0, Go.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Yk(`${QY}islandsTitle`)
              }), ak && (0, Go.jsx)("p", {
                children: Yk(`${QY}islandsSubtitle`, {
                  count: String(ck.length),
                  max: String(Sk.baf2IslandsMax)
                })
              })]
            }), (0, Go.jsx)(iT.h, {
              ariaLabel: Yk(`${QY}islandsClose`),
              onClick: wk
            })]
          }), (0, Go.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== pk && (0, Go.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: QG(Yk, TG(pk, wG(ck)), {
                island: bk
              })
            }), ak && Ak.length > 0 && (0, Go.jsx)(KY, {
              invites: Ak,
              actions: nk,
              full: Zk,
              maxIslands: Sk.baf2IslandsMax,
              waitSeconds: fk.switch,
              focus: Lk,
              focused: hk,
              leave: ik,
              declined: kk => {
                xk((ek => new Set(ek).add(kk)))
              },
              t: Yk
            }), ak && (0, Go.jsxs)(Go.Fragment, {
              children: [Zk && (0, Go.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Yk(`${QY}islandsFull`, {
                  max: String(Sk.baf2IslandsMax)
                })
              }), (0, Go.jsx)("p", {
                className: "Baf2IslandsNote",
                children: QG(Yk, jk.key, jk.names)
              }), (0, Go.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [ck.map((kk => {
                  const ek = kk.baf2IslandId;
                  return (0, Go.jsx)(YY, {
                    card: kk,
                    keepOwn: rk,
                    coopOn: Mk,
                    openSocial: Gk,
                    blocked: pk,
                    maxIslands: Sk.baf2IslandsMax,
                    serverNowMs: qk,
                    nowMs: dk,
                    actions: nk,
                    full: Zk,
                    waits: fk,
                    answered: Sk.baf2IslandsAnswered,
                    mode: (null === Ek || void 0 === Ek ? void 0 : Ek.id) === ek ? Ek.mode : null,
                    setMode: kk => {
                      Kk(null === kk ? null : {
                        id: ek,
                        mode: kk
                      })
                    },
                    pending: dG(Qk.get(ek), kk, dk),
                    onSent: (Ck, Xk) => {
                      Jk((Sk => {
                        const Tk = {
                          atMs: Date.now(),
                          from: kk.baf2IslandName,
                          answer: Ck
                        };
                        return new Map(Sk).set(ek, Xk ? {
                          ...Tk,
                          untilGone: Xk
                        } : Tk)
                      }))
                    },
                    leave: ik,
                    switchTo: () => {
                      Vk.send(Ce, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: ek
                      }), ik()
                    },
                    t: Yk
                  }, ek)
                })), !Zk && (0, Go.jsx)(JY, {
                  cards: ck,
                  activeName: bk,
                  canStart: nk.change,
                  waitSeconds: fk.change,
                  leave: ik,
                  t: Yk
                })]
              })]
            })]
          })]
        })
      })
    }
    var xY = Ck(5670);
    const cY = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        se: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      AY = Object.keys(cY),
      yY = new Set([...Object.keys(De), ...[...le.Press.recipes, ...le["Wire Mill"].recipes].map((kk => kk.output))]),
      UY = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      RY = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      lY = / Bar$|Alloy$/,
      pY = /Porkchop|Beef|Mutton|Venison|Steak/,
      nY = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const fY = (0, Xk.memo)((function(kk) {
      let {
        item: ek,
        name: Ck,
        amount: Xk,
        selected: Sk,
        small: Tk,
        onPick: wk
      } = kk;
      return (0, Go.jsxs)("button", {
        type: "button",
        className: VS()("Baf2TermTile", {
          On: Sk,
          Small: Tk
        }),
        "aria-label": `${Ck}: ${Xk}`,
        "aria-pressed": Sk,
        onClick: () => {
          wk(ek)
        },
        children: [(0, Go.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, Go.jsx)(JS.d, {
            itemName: ek,
            amount: 0
          })
        }), (0, Go.jsx)("span", {
          className: "Baf2TermCount",
          children: oo(Xk, 1e4)
        }), !Tk && (0, Go.jsx)("span", {
          className: "Baf2TermName",
          children: Ck
        })]
      })
    }));

    function ZY(kk) {
      let {
        store: ek,
        close: Ck,
        send: Sk
      } = kk;
      const {
        t: Tk
      } = (0, KS.D)(), {
        isTouchScreen: wk
      } = (0, oS.r)(["isTouchScreen"]);
      ! function(kk) {
        const [ek, Ck] = (0, Xk.useState)(kk.version);
        (0, Xk.useEffect)((() => (Ck(kk.version), kk.subscribe((() => {
          Ck(kk.version)
        })))), [kk])
      }(ek);
      const [ik, Gk] = (0, Xk.useState)("all"), [Vk, Yk] = (0, Xk.useState)(!1), [dk, uk] = (0, Xk.useState)(""), [Kk, Qk] = (0, Xk.useState)(""), [Jk, Pk] = (0, Xk.useState)(null), [xk, ck] = (0, Xk.useState)(!1), [Ak, yk, Uk] = function() {
        const kk = (0, Xk.useRef)(null),
          [ek, Ck] = (0, Xk.useState)(!1),
          Sk = () => {
            const ek = kk.current;
            Ck(null !== ek && ek.scrollLeft + ek.clientWidth < ek.scrollWidth - 1)
          };
        return (0, Xk.useEffect)(Sk), (0, Xk.useEffect)((() => {
          const ek = kk.current;
          if (!ek) return;
          const Ck = new ResizeObserver(Sk);
          return Ck.observe(ek), () => {
            Ck.disconnect()
          }
        }), []), [kk, ek, Sk]
      }(), Rk = (0, Xk.useMemo)((() => new Map), [Tk]), lk = kk => {
        let ek = Rk.get(kk);
        return void 0 === ek && (ek = function(kk, ek) {
          const Ck = /^(.+) \((.+)\)$/.exec(kk);
          return Ck ? ek(Ck[2], Ck[1]) : kk
        }((0, tS.g)(Tk, kk), ((kk, ek) => Tk("buildAFactory2Game:terminalTileKind", {
          kind: kk,
          base: ek
        }))), Rk.set(kk, ek)), ek
      }, pk = ek.isReadOnly(), nk = xk && !pk, fk = ek.recent(), Zk = ek.items(), ak = Kk.trim().toLowerCase(), qk = nk ? ek.heldItems(Jk) : ("recent" === ik ? fk : Zk).filter((kk => {
        const ek = lk(kk);
        return ("all" === ik || "recent" === ik || function(kk) {
          return BS(kk) ? "farm" : UY.test(kk) ? "nuclear" : lY.test(kk) ? "bars" : pY.test(kk) ? "farm" : RY.test(kk) ? "se" : yY.has(kk) ? "parts" : nY.test(kk) ? "farm" : "other"
        }(kk) === ik) && ("" === ak || ek.toLowerCase().includes(ak)) && ("" === dk || ek.toUpperCase().startsWith(dk))
      })), bk = new Set(Zk.map((kk => lk(kk).charAt(0).toUpperCase()))), rk = kk => nk ? ek.heldAmount(kk) : ek.amount(kk), Mk = !nk && "recent" !== ik && fk.length > 0, jk = function(kk, ek) {
        return null !== kk && ek.includes(kk) ? kk : null
      }(Jk, Mk ? [...qk, ...fk] : qk), Lk = null === jk ? 0 : ek.amount(jk), zk = null === jk ? 0 : rk(jk), hk = (0, Xk.useCallback)((kk => {
        Pk((ek => ek === kk ? null : kk))
      }), []), Dk = kk => zk > 0 || nk && null === jk && "fill" === kk && qk.length > 0, Ek = nk ? [
        ["one", Tk("buildAFactory2Game:terminalStoreOne")],
        ["stack", Tk("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Tk(null === jk ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Tk("buildAFactory2Game:terminalTakeOne")],
        ["stack", Tk("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Tk("buildAFactory2Game:terminalFill")]
      ], sk = nk ? Tk("buildAFactory2Game:terminalStoreEmpty") : "" !== dk ? Tk("buildAFactory2Game:terminalEmptyLetter", {
        letter: dk
      }) : "" !== ak ? Tk("buildAFactory2Game:terminalEmptySearch", {
        query: Kk
      }) : Tk("buildAFactory2Game:terminalEmpty");
      return (0, Go.jsx)(wT.e, {
        close: Ck,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, Go.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, Go.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Go.jsxs)("div", {
              children: [(0, Go.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Tk(ek.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, Go.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, Go.jsx)("span", {
                  className: VS()({
                    Off: nk
                  }),
                  children: Tk("buildAFactory2Game:terminalSubtitle", {
                    count: String(ek.siloCount())
                  })
                }), !pk && (0, Go.jsx)("span", {
                  className: VS()({
                    Off: !nk
                  }),
                  children: Tk("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !pk && (0, Go.jsx)(xY.e, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Tk("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Tk("buildAFactory2Game:terminalModeStore")
              }],
              value: nk ? "store" : "take",
              onChange: kk => {
                ck("store" === kk), Pk(null)
              },
              ariaLabel: Tk("buildAFactory2Game:terminalModes")
            }), (0, Go.jsx)(iT.h, {
              onClick: Ck
            })]
          }), (0, Go.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, Go.jsxs)("div", {
              className: VS()("Baf2TermTools", {
                Hidden: nk
              }),
              children: [(0, Go.jsx)("div", {
                ref: Ak,
                className: VS()("Baf2TermChips", {
                  MoreRight: yk
                }),
                onScroll: Uk,
                children: Vk ? (0, Go.jsxs)(Go.Fragment, {
                  children: [(0, Go.jsx)("button", {
                    type: "button",
                    "aria-label": Tk("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Yk(!1), uk("")
                    },
                    children: "\u2190"
                  }), [...bk].sort().map((kk => (0, Go.jsx)("button", {
                    type: "button",
                    className: VS()({
                      On: dk === kk
                    }),
                    onClick: () => {
                      uk(dk === kk ? "" : kk)
                    },
                    children: kk
                  }, kk)))]
                }) : (0, Go.jsxs)(Go.Fragment, {
                  children: [(0, Go.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Yk(!0)
                    },
                    children: Tk("buildAFactory2Game:terminalLetters")
                  }), AY.map((kk => (0, Go.jsx)("button", {
                    type: "button",
                    className: VS()({
                      On: ik === kk
                    }),
                    onClick: () => {
                      Gk(kk)
                    },
                    children: Tk(cY[kk])
                  }, kk)))]
                })
              }), !wk && (0, Go.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Kk,
                placeholder: Tk("buildAFactory2Game:terminalSearch"),
                "aria-label": Tk("buildAFactory2Game:terminalSearch"),
                onChange: kk => {
                  Qk(kk.target.value)
                },
                onKeyDown: kk => {
                  kk.stopPropagation()
                }
              }), (0, Go.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Tk("buildAFactory2Game:terminalResort"),
                title: Tk("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  ek.resort()
                },
                children: "\u21c5"
              })]
            }), Mk && (0, Go.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, Go.jsx)("span", {
                children: Tk(cY.recent)
              }), fk.map((kk => (0, Go.jsx)(fY, {
                item: kk,
                name: lk(kk),
                amount: ek.amount(kk),
                selected: jk === kk,
                small: !0,
                onPick: hk
              }, kk)))]
            }), (0, Go.jsx)("div", {
              className: "Baf2TermTiles",
              children: qk.length > 0 ? qk.map((kk => (0, Go.jsx)(fY, {
                item: kk,
                name: lk(kk),
                amount: rk(kk),
                selected: jk === kk,
                onPick: hk
              }, kk))) : (0, Go.jsx)("p", {
                className: "Baf2TermEmpty",
                children: sk
              })
            }), (0, Go.jsxs)("div", {
              className: VS()("Baf2TermActions", {
                Hidden: nk && 0 === qk.length
              }),
              children: [(0, Go.jsx)("span", {
                className: "Baf2TermPicked",
                children: pk ? (0, Go.jsxs)(Go.Fragment, {
                  children: [null !== jk && Lk > 0 ? lk(jk) : Tk("buildAFactory2Game:terminalVisiting"), (0, Go.jsx)("small", {
                    children: Tk("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== jk ? (0, Go.jsxs)(Go.Fragment, {
                  children: [lk(jk), (0, Go.jsx)("small", {
                    children: Tk("buildAFactory2Game:terminalStored", {
                      amount: Lk.toLocaleString()
                    })
                  })]
                }) : Tk(nk ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !pk && Ek.map((kk => {
                let [Ck, Xk] = kk;
                const Tk = "fill" === Ck ? iT.i : iT.d;
                return (0, Go.jsx)(Tk, {
                  className: "Baf2TermTake",
                  disabled: !Dk(Ck),
                  onClick: () => {
                    (kk => {
                      Dk(kk) && Sk(null === jk ? ek.putAll() : nk ? ek.put(kk, jk) : ek.take(kk, jk))
                    })(Ck)
                  },
                  children: Xk
                }, Ck)
              }))]
            })]
          })]
        })
      })
    }

    function aY(kk) {
      let {
        kind: ek,
        icon: Ck,
        label: Xk,
        number: Sk,
        preview: Tk,
        note: wk,
        tone: ik = null,
        share: Gk,
        onExplain: Vk
      } = kk;
      return (0, Go.jsxs)("button", {
        type: "button",
        className: VS()("NxLane", ek, {
          Warn: "warn" === ik,
          Danger: "danger" === ik
        }),
        onClick: Vk,
        children: [(0, Go.jsxs)("span", {
          className: "NxLaneHead",
          children: [Ck, (0, Go.jsx)("span", {
            className: "NxLaneLabel",
            children: Xk
          })]
        }), (0, Go.jsxs)("span", {
          className: "NxLaneNum",
          children: [Sk, Tk && (0, Go.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Tk]
          })]
        }), (0, Go.jsx)("span", {
          className: "NxLaneNote",
          children: wk
        }), void 0 !== Gk && (0, Go.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, Gk)) + "%"
          }
        })]
      })
    }

    function qY(kk) {
      let {
        kind: ek,
        step: Ck,
        short: Xk,
        planned: Sk
      } = kk;
      return (0, Go.jsx)("i", {
        className: VS()("NxPipe", ek, `Step${Ck}`, {
          Short: Xk,
          Planned: Sk
        }),
        "aria-hidden": "true"
      })
    }

    function bY(kk) {
      let {
        max: ek,
        bands: Ck,
        ticks: Xk,
        now: Sk,
        settle: Tk,
        settleTone: wk,
        onExplain: ik
      } = kk;
      const Gk = kk => Math.max(0, Math.min(ek, kk)) / ek * 100 + "%";
      let Vk = 0;
      return (0, Go.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: ik,
        children: [(0, Go.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [Ck.map((kk => {
            const ek = {
              bottom: Gk(Vk),
              height: `calc(${Gk(kk.upTo)} - ${Gk(Vk)})`
            };
            return Vk = kk.upTo, (0, Go.jsx)("i", {
              className: VS()("NxGaugeBand", kk.kind),
              style: ek
            }, kk.kind)
          })), null !== Sk && (0, Go.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: Gk(Sk)
            }
          }), void 0 !== Tk && null !== Tk && (0, Go.jsx)("i", {
            className: VS()("NxGaugeSettle", {
              Bad: "bad" === wk
            }),
            style: {
              bottom: Gk(Tk)
            }
          })]
        }), (0, Go.jsx)("span", {
          className: "NxGaugeTicks",
          children: Xk.map((kk => (0, Go.jsx)("small", {
            style: {
              bottom: Gk(kk)
            },
            children: kk
          }, kk)))
        })]
      })
    }

    function rY(kk) {
      const [ek, Ck] = (0, Xk.useState)(null), [Sk, Tk] = (0, Xk.useState)((() => {
        try {
          return null === window.localStorage.getItem(kk)
        } catch {
          return !1
        }
      })), wk = (0, Xk.useRef)(null);
      (0, Xk.useEffect)((() => () => {
        null !== wk.current && clearTimeout(wk.current)
      }), []);
      const ik = (0, Xk.useCallback)((ek => {
          Ck(ek), Tk(!1);
          try {
            window.localStorage.setItem(kk, "1")
          } catch {}
          null !== wk.current && clearTimeout(wk.current), wk.current = setTimeout((() => {
            wk.current = null, Ck(null)
          }), 5e3)
        }), [kk]),
        Gk = (0, Xk.useCallback)(((ek, Ck) => {
          const Xk = `${kk}:${ek}`;
          try {
            if (null !== window.localStorage.getItem(Xk)) return;
            window.localStorage.setItem(Xk, "1")
          } catch {
            return
          }
          ik(Ck)
        }), [ik, kk]);
      return {
        explained: ek,
        hinting: Sk,
        explain: ik,
        explainOnce: Gk
      }
    }

    function MY(kk) {
      let {
        text: ek,
        tone: Ck,
        explained: Xk
      } = kk;
      return (0, Go.jsxs)("p", {
        className: VS()("NxStatus", null === Xk ? Ck : "Explain"),
        "aria-live": "polite",
        children: [null !== Xk && (0, Go.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== Xk && void 0 !== Xk ? Xk : ek]
      })
    }
    const jY = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function LY(kk, ek) {
      const Ck = Number(kk[ek]);
      return 1 === Ck || 2 === Ck || 3 === Ck ? Ck : 0
    }

    function zY(kk) {
      return !!Si("reactor", kk.baf2RxNeed) || void 0 !== kk.baf2RxLayout && kk.baf2RxNeed.some((kk => {
        let [ek, Ck] = kk;
        return Ck > 0 && jY.includes(ek)
      }))
    }
    const hY = "buildAFactory2Game:";

    function DY(kk) {
      let {
        status: ek,
        store: Ck,
        busy: Xk
      } = kk;
      const {
        t: Sk
      } = (0, KS.D)();
      return function(kk) {
        return 0 !== (kk.baf2RxFlags & zk) && (!kk.baf2RxFormed || void 0 !== kk.baf2RxLayout)
      }(ek) ? (0, Go.jsx)(iT.i, {
        disabled: !zY(ek) || Xk,
        onClick: () => {
          Ck.tap("fill", (() => {
            Ck.send("fill")
          }))
        },
        children: Sk(void 0 !== ek.baf2RxLayout ? `${hY}rxFillLayout` : `${hY}rxFill`)
      }) : null
    }

    function EY(kk) {
      let {
        status: ek,
        store: Ck,
        readOnly: Sk,
        bare: Tk = !1
      } = kk;
      const {
        t: wk
      } = (0, KS.D)(), ik = ek.baf2RxLayout, [Gk, Vk, Yk] = ek.baf2RxDims, dk = (0, Xk.useMemo)((() => {
        if (void 0 === ik) return 0;
        const kk = Uint8Array.from(ik, ((kk, ek) => LY(ik, ek)));
        return jw([Gk - 2, Vk - 2, Yk - 2], kk).max
      }), [ik, Gk, Vk, Yk]);
      return void 0 === ik ? null : (0, Go.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Tk && (0, Go.jsx)("span", {
          className: "Baf2RxHint",
          children: wk(`${hY}rxLayoutLine`, {
            amount: Yi(dk)
          })
        }), !Sk && (0, Go.jsx)(iT.d, {
          onClick: () => {
            Ck.send("layout", 0)
          },
          children: wk(`${hY}rxLayoutHide`)
        })]
      })
    }
    const sY = "buildAFactory2Game:",
      IY = {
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

    function tY(kk) {
      let {
        id: ek,
        title: Ck,
        body: Xk,
        bodyParams: Sk,
        yes: Tk,
        cancel: wk,
        confirm: ik
      } = kk;
      const {
        t: Gk
      } = (0, KS.D)();
      return (0, Go.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": ek,
        children: [(0, Go.jsx)("h3", {
          id: ek,
          children: Gk(Ck)
        }), (0, Go.jsx)("p", {
          children: Gk(Xk, Sk)
        }), (0, Go.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, Go.jsx)(iT.g, {
            onClick: wk,
            children: Gk(`${sY}rxCancel`)
          }), (0, Go.jsx)(iT.S, {
            onClick: ik,
            children: Gk(Tk)
          })]
        })]
      })
    }

    function WY(kk) {
      const [ek, Ck] = (0, Xk.useState)((() => kk.get()));
      return (0, Xk.useEffect)((() => (Ck(kk.get()), kk.subscribe((() => {
        Ck(kk.get())
      })))), [kk]), ek
    }

    function HY(kk) {
      let {
        kind: ek,
        cap: Ck,
        busy: Sk = !1,
        whyNot: Tk = null,
        apart: wk
      } = kk;
      const {
        t: ik
      } = (0, KS.D)(), [Gk, Vk] = (0, Xk.useState)(!1), Yk = null !== Tk, dk = (0, Xk.useRef)(null);
      if ((0, Xk.useEffect)((() => {
          Yk && Vk(!1)
        }), [Yk]), (0, Xk.useLayoutEffect)((() => {
          var kk;
          const ek = null === (kk = dk.current) || void 0 === kk ? void 0 : kk.firstElementChild;
          Yk ? null === ek || void 0 === ek || ek.setAttribute("aria-disabled", "true") : Sk || null === ek || void 0 === ek || ek.removeAttribute("aria-disabled")
        })), !Gk || Yk) return (0, Go.jsx)("span", {
        ref: dk,
        className: "Baf2RxApartWrap",
        children: (0, Go.jsx)(iT.g, {
          disabled: Sk,
          className: VS()({
            Baf2RxNotYet: Yk
          }),
          onClick: () => {
            Tk ? Tk() : Vk(!0)
          },
          children: ik(`${sY}rxApart`)
        })
      });
      const uk = "battery" === ek,
        Kk = void 0 === Ck ? `${sY}batApartConfirmBodyPlan` : `${sY}batApartConfirmBody`;
      return (0, Go.jsx)(tY, {
        id: `baf2ApartTitle_${ek}`,
        title: uk ? `${sY}batApartConfirmTitle` : `${sY}rxApartConfirmTitle`,
        body: uk ? Kk : `${sY}rxApartConfirmBody`,
        bodyParams: void 0 === Ck ? void 0 : {
          cap: Ck
        },
        yes: `${sY}rxApart`,
        cancel: () => {
          Vk(!1)
        },
        confirm: () => {
          Vk(!1), wk()
        }
      })
    }

    function vY(kk) {
      let {
        mood: ek,
        big: Ck
      } = kk;
      const Xk = IY[ek],
        Sk = [];
      return Xk.rows.forEach(((kk, ek) => {
        for (let Ck = 0; Ck < kk.length; Ck++) "." !== kk[Ck] && Sk.push((0, Go.jsx)("rect", {
          x: Ck + 1,
          y: ek + 1,
          width: 1,
          height: 1,
          fill: "w" === kk[Ck] ? "#8fd3ff" : Xk.colour
        }, `${Ck},${ek}`))
      })), (0, Go.jsxs)("svg", {
        className: VS()("Baf2RxFace", {
          Big: Ck,
          Alarm: "alarm" === ek
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, Go.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, Go.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), Sk]
      })
    }

    function mY(kk) {
      return So(kk, "+").replace("+", "")
    }

    function OY(kk) {
      let {
        kind: ek,
        dims: Ck,
        cap: Xk,
        disabled: Sk,
        compact: Tk,
        resize: wk
      } = kk;
      const {
        t: ik
      } = (0, KS.D)(), {
        min: Gk,
        max: Vk
      } = aC(ek), Yk = Math.min(Xk, Vk), dk = [`${sY}rxWide`, `${sY}rxTall`, `${sY}rxDeep`], uk = {
        w: String(Ck[0]),
        h: String(Ck[1]),
        d: String(Ck[2]),
        blocks: String(Vi(ek, Ck))
      };
      return (0, Go.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, Go.jsx)("div", {
          className: "Baf2RxSteppers",
          children: Ck.map(((kk, ek) => {
            const Tk = Xk => {
                const Sk = [Ck[0], Ck[1], Ck[2]];
                Sk[ek] = kk + Xk, wk(Sk)
              },
              uk = kk >= Yk;
            return (0, Go.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, Go.jsx)("button", {
                type: "button",
                "aria-label": ik(`${sY}rxSmaller`),
                disabled: Sk || kk <= Gk,
                onClick: () => {
                  Tk(-1)
                },
                children: "\u2212"
              }), (0, Go.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [kk, (0, Go.jsx)("small", {
                  children: ik(dk[ek])
                })]
              }), (0, Go.jsx)("button", {
                type: "button",
                "aria-label": ik(`${sY}rxBigger`),
                disabled: Sk || uk,
                onClick: () => {
                  Tk(1)
                },
                children: uk && Xk < Vk ? "\ud83d\udd12" : "+"
              })]
            }, dk[ek])
          }))
        }), !Tk && (0, Go.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === ek ? ik(`${sY}rxSizeLine`, {
            ...uk,
            water: String(Gi(Ck))
          }) : ik(`${sY}batSizeLine`, uk)
        })]
      })
    }

    function gY(kk) {
      let {
        on: ek,
        label: Ck,
        disabled: Xk,
        locked: Sk,
        pending: Tk,
        toggle: wk
      } = kk;
      return (0, Go.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": ek,
        disabled: Xk,
        "aria-disabled": Sk || void 0,
        className: VS()("Baf2RxSwitch", {
          On: ek,
          Locked: Sk,
          Pending: Tk
        }),
        onClick: wk,
        children: [(0, Go.jsx)("span", {
          className: "Baf2RxKnob"
        }), Ck]
      })
    }
    const NY = "buildAFactory2Game:",
      BY = .95;

    function FY(kk, ek) {
      return 0 !== (kk.baf2RxFlags & ek)
    }

    function kd(kk) {
      return "cryo" === kk ? Te.k : Te.n
    }

    function ed(kk) {
      var ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk;
      return kk.baf2RxCryo ? {
        Md: "cryo",
        usePerS: null !== (Sk = kk.baf2RxCryoUse) && void 0 !== Sk ? Sk : 0,
        needPerS: null !== (Tk = kk.baf2RxCryoNeed) && void 0 !== Tk ? Tk : 0,
        inPerS: null !== (wk = kk.baf2RxCryoIn) && void 0 !== wk ? wk : 0,
        stored: null !== (ik = kk.baf2RxCryoStored) && void 0 !== ik ? ik : 0,
        makersShort: null !== (Gk = kk.baf2RxMixersShort) && void 0 !== Gk ? Gk : 0,
        waterBeside: null !== (Vk = kk.baf2RxWaterUse) && void 0 !== Vk ? Vk : 0,
        pct: kk.baf2RxWater
      } : {
        Md: "water",
        usePerS: null !== (ek = kk.baf2RxWaterUse) && void 0 !== ek ? ek : 0,
        needPerS: null !== (Ck = kk.baf2RxWaterNeed) && void 0 !== Ck ? Ck : 0,
        inPerS: kk.baf2RxWaterIn,
        stored: kk.baf2RxWaterStored,
        makersShort: null !== (Xk = kk.baf2RxCondensersShort) && void 0 !== Xk ? Xk : 0,
        waterBeside: 0,
        pct: kk.baf2RxWater
      }
    }

    function Cd(kk) {
      const ek = "running" === kk.baf2RxState || "idle" === kk.baf2RxState;
      return kk.baf2RxFormed && kk.baf2RxTarget !== kk.baf2RxThrottle && ek ? Xd(kk, kk.baf2RxTarget) : null
    }

    function Xd(kk, ek) {
      const [Ck, Xk, Sk, , , , Tk, , wk] = kk.baf2RxStats, ik = FY(kk, jk), Gk = ed(kk), Vk = Gk.pct / 100, {
        gen: Yk,
        out: dk,
        load: uk
      } = function(kk, ek, Ck, Xk) {
        const Sk = Ck ? fw : 1,
          Tk = Math.min(kk.fuelHeat * Sk * Math.max(0, Math.min(1, ek)), kk.size * Sk);
        return {
          gen: Tk,
          out: Tk,
          load: vw(Tk, kk.cooling, Xk)
        }
      }({
        fuelHeat: Ck,
        cooling: Xk,
        size: Sk
      }, ek / 100, ik, Vk), Kk = Ow(Tk || Mw(...kk.baf2RxDims)), Qk = kk.baf2RxHeat, Jk = Math.abs(uk - Qk), Pk = function(kk, ek, Ck, Xk) {
        let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Te.n;
        const Tk = Ck ? fw : 1,
          wk = Math.min(kk.fuelHeat * Tk * ek / 100, kk.size * Tk),
          ik = wk,
          Gk = kk.fuelHeat * Tk,
          Vk = kk.cooling * Hw(Xk.pct / 100),
          Yk = Gk > 0 && Vk < kk.size * Tk ? Math.floor(100 * Vk / Gk) : 100,
          dk = wk * Sk - Xk.inPerS;
        return {
          out: ik,
          hotAbove: Yk >= 100 ? null : Math.max(0, Yk),
          waterSecs: Xk.pct >= 100 && dk > 1e-6 ? Math.max(0, Xk.stored) / dk : null
        }
      }({
        fuelHeat: Ck,
        cooling: Xk,
        size: Sk
      }, ek, ik, {
        pct: Gk.pct,
        inPerS: Gk.inPerS,
        stored: Gk.stored
      }, kd(Gk.Md));
      return {
        pct: ek,
        out: dk,
        coolPerS: Yk * kd(Gk.Md),
        pelletsPerMin: wk > 0 ? dk / wk * 60 : 0,
        settle: uk,
        settleS: Jk > 2 ? Kk * Math.log(Jk / 2) : 0,
        overheatS: uk > 100 && Qk < 100 ? Kk * Math.log((uk - Qk) / (uk - 100)) : null,
        hotAbove: Pk.hotAbove,
        coolantSecs: Pk.waterSecs
      }
    }

    function Sd(kk) {
      return kk.baf2RxThrottle <= 0 && "running" !== kk.baf2RxState ? 0 : Xd(kk, kk.baf2RxTarget).pelletsPerMin / 60
    }

    function od(kk, ek) {
      if (kk <= 0 || ek <= 0) return 0;
      const Ck = kk / ek;
      return Ck < .25 ? 1 : Ck < .5 ? 2 : Ck < .8 ? 3 : 4
    }

    function Td(kk, ek) {
      const Ck = {};
      for (const [Xk, Sk] of Object.entries(ek.params)) Ck[Xk] = "time" === Xk ? wo(kk, Sk) : "amount" === Xk ? Yi(Sk) : String(Math.round(Sk));
      return kk(ek.key, Ck)
    }

    function wd(kk, ek) {
      return {
        key: `${NY}${kk}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: ek
      }
    }

    function Gd(kk) {
      var ek;
      const Ck = FY(kk, jk),
        Xk = "running" === kk.baf2RxState,
        Sk = Fw(kk),
        Tk = kk.baf2RxHeat;
      var wk;
      if (Xk && Tk > pw) return {
        key: null !== (wk = Sk.fix) && void 0 !== wk ? wk : `${NY}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const ik = Xk ? Xd(kk, kk.baf2RxTarget).coolantSecs : null,
        Gk = "cryo" === ed(kk).Md;
      if (null !== ik && ik >= 1 && ik <= 30) return wd(Gk ? "rxWarnCryo" : "rxWarnWater", "bad");
      const Vk = bw(Mw(...kk.baf2RxDims)).waste,
        Yk = Xk ? oi(kk, Vk, Sd(kk)).fullInS : null;
      if (null !== Yk && Yk <= 120 && kk.baf2RxWaste >= .5 * Vk) return wd("rxWarnWaste", "warn");
      if (null !== ik && ik >= 1) return wd(Gk ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: ik
      });
      const dk = "noWater" === kk.baf2RxState && Tk > pw;
      if (kk.baf2RxDamage >= 1 && !dk) return wd("rxDamagedHeals", "warn", {
        pct: kk.baf2RxDamage
      });
      if (kk.baf2RxCryoCut) return wd("rxFix_cryoCut", "warn");
      const uk = ed(kk);
      if ("noWater" === kk.baf2RxState && "cryo" === uk.Md) return wd("noWater" === kk.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Kk = Sk.fix === `${NY}rxFix_scramCool` || "idle" === kk.baf2RxState && kk.baf2RxTarget <= 0;
      if (Kk && kk.baf2RxFuel <= 0) return wd("rxFix_noFuel", "warn");
      if (Kk && kk.baf2RxWaterIn <= 0 && (null !== (ek = kk.baf2RxCryoIn) && void 0 !== ek ? ek : 0) <= 0) return wd("rxFix_noWater", "warn");
      const Qk = Sk.fix === `${NY}rxFix_scramCool` ? ei(kk) : null;
      if (null !== Qk) return {
        key: Qk.key,
        params: {
          amount: Qk.amount
        },
        tone: "info"
      };
      if ("running" !== kk.baf2RxState && "idle" !== kk.baf2RxState && null !== Sk.fix) return {
        key: Sk.fix,
        params: {},
        tone: "scram" === kk.baf2RxState ? "info" : dk ? "bad" : "warn"
      };
      var Jk;
      if ("idle" === kk.baf2RxState && kk.baf2RxTarget <= 0) return {
        key: null !== (Jk = Sk.fix) && void 0 !== Jk ? Jk : `${NY}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Pk = kk.baf2RxCryoStarved;
      if ("cryo" === uk.Md && Pk && uk.needPerS > 0 && uk.usePerS < BY * uk.needPerS) return wd("noWater" === Pk ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const xk = "cryo" === uk.Md,
        ck = uk.needPerS > 0 && uk.usePerS < BY * uk.needPerS;
      if (xk ? ck || uk.makersShort > 0 && uk.pct < 100 : uk.pct < 100) {
        const ek = xk && ck ? Math.floor(100 * uk.usePerS / uk.needPerS) : Math.min(100, uk.pct);
        if (uk.makersShort > 0) {
          return wd(`${xk?"rxCryoShortLine":"rxWaterShortLine"}${1===uk.makersShort?"One":""}${!xk&&kk.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: ek,
            count: uk.makersShort
          })
        }
        return wd(xk ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: ek
        })
      }
      const Ak = function(kk) {
        const [ek, Ck, Xk] = kk.baf2RxStats, Sk = ed(kk), Tk = mw({
          fuelHeat: ek,
          cooling: Ck,
          size: Xk
        }, "cryo" === Sk.Md ? Te.e : 1, !0);
        return Math.max(0, Tk * kd(Sk.Md) - Sk.inPerS)
      }(kk);
      if (Ck && Ak > 0) return wd("cryo" === uk.Md ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(Ak)
      });
      if (Tk >= tw) return wd("rxHotLine", "warn");
      const yk = Xd(kk, kk.baf2RxTarget);
      var Uk;
      if (null !== yk.overheatS) return wd("rxWillOverheat", "bad", {
        pct: kk.baf2RxTarget,
        time: yk.overheatS,
        safe: null !== (Uk = yk.hotAbove) && void 0 !== Uk ? Uk : 100
      });
      if (Math.abs(yk.settle - Tk) >= 3) return wd("rxSettling", "info", {
        pct: kk.baf2RxTarget,
        heat: Math.round(yk.settle),
        time: yk.settleS
      });
      const Rk = ei(kk);
      if (null !== Rk) return {
        key: Rk.key,
        params: {
          amount: Rk.amount
        },
        tone: "info"
      };
      const lk = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== ek && ("running" !== ek || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === kk.rods ? `${gw}rxLimitNoRods` : `${gw}rxLimit_${Iw(kk)}`
      }({
        rods: kk.baf2RxStats[3],
        ...ki(kk)
      }, kk.baf2RxState, kk.baf2RxOut >= BY * kk.baf2RxMaxNow, !1);
      if (lk === `${NY}rxLimit_size`) {
        const [ek, , Ck, Xk] = kk.baf2RxStats, Sk = Xk > 0 && ek > 0 ? Math.ceil(Ck / (ek / Xk) - 1e-9) : Xk, Tk = kk.baf2RxDims.every((kk => kk >= aC("reactor").max));
        if (Sk < Xk) return wd(Tk ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: Sk,
          have: Xk
        });
        if (Tk) return wd("rxLimit_sizeMax", "info")
      }
      return null !== lk ? {
        key: lk,
        params: {},
        tone: "info"
      } : wd("rxSteady", "ok", {
        pct: kk.baf2RxTarget
      })
    }

    function Vd(kk) {
      var ek;
      if (kk.melted) return wd("rxMeltedBody", "bad");
      if (-1 === kk.bad) return wd("rxFix_noRoom", "warn");
      if (kk.bad > 0) return wd(1 === kk.bad ? "rxBadOne" : "rxBad", "warn", {
        count: kk.bad
      });
      if (kk.left > 0) {
        const ek = 1 === kk.left ? "One" : "";
        return wd(kk.canFill ? `rxPlanLeft${ek}` : `rxPlanLeftNoFill${ek}`, "info", {
          count: kk.left
        })
      }
      if (0 === kk.rods) return wd("rxLimitNoRods", "warn");
      const Ck = null !== (ek = kk.idle) && void 0 !== ek ? ek : 0;
      return Ck > 0 ? wd(1 === Ck ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: Ck
      }) : wd("rxPlanReady", "ok")
    }

    function Yd(kk) {
      return Math.floor(Math.max(0, kk[1] - 1) / 2)
    }

    function dd(kk) {
      if (kk >= zw && kk < hw) {
        const ek = kk - zw;
        return {
          key: 0 === ek ? `${NY}rxWhy_rodAlone` : 1 === ek ? `${NY}rxWhy_rodOne` : `${NY}rxWhy_rod`,
          params: {
            count: String(ek),
            heat: String(Jw * (1 + Pw * ek))
          }
        }
      }
      return kk === hw ? {
        key: `${NY}rxWhy_channel`,
        params: {
          amount: String(Aw)
        }
      } : kk === Dw ? {
        key: `${NY}rxWhy_deadChannel`,
        params: {}
      } : kk === Ew ? {
        key: `${NY}rxWhy_graphite`,
        params: {}
      } : {
        key: `${NY}rxWhy_core`,
        params: {}
      }
    }
    const ud = "buildAFactory2Game:";

    function Kd(kk, ek) {
      return 0 !== (kk.baf2RxFlags & ek)
    }

    function Qd(kk) {
      let {
        status: ek,
        pending: Ck,
        store: Xk,
        explain: Sk
      } = kk;
      const {
        t: Tk
      } = (0, KS.D)(), wk = Kd(ek, Mk), ik = ek.baf2RxTarget, Gk = ek.baf2RxThrottle, Vk = function(kk) {
        return {
          press: () => {
            kk.throttlePress()
          },
          drag: ek => {
            kk.throttleDrag(ek)
          },
          release: () => {
            kk.throttleRelease()
          }
        }
      }(Xk), Yk = null === (dk = Xd(ek, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, dk - 10),
        red: dk
      };
      var dk;
      return (0, Go.jsxs)("div", {
        className: VS()("Baf2RxThrottle", {
          Off: wk
        }),
        "data-click-sound": wk ? "on" : void 0,
        onClick: () => {
          wk && Sk(`${ud}rxWhy_startFirst`)
        },
        children: [(0, Go.jsx)("span", {
          className: "HideNarrow",
          children: Tk(`${ud}rxThrottle`)
        }), (0, Go.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, Go.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: ik,
            disabled: wk,
            style: wk ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Tk(`${ud}rxThrottle`),
            onPointerDown: () => {
              Vk.press();
              const kk = () => {
                window.removeEventListener("pointerup", kk), window.removeEventListener("pointercancel", kk), Vk.release()
              };
              window.addEventListener("pointerup", kk), window.addEventListener("pointercancel", kk)
            },
            onKeyUp: Vk.release,
            onChange: kk => {
              Vk.drag(Number(kk.target.value))
            }
          }), (0, Go.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Yk.amber}%, #ffb020 ${Yk.amber}% ${Yk.red}%, #ff3b30 ${Yk.red}%)`
            },
            "aria-hidden": "true"
          }), (0, Go.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${Gk}% + ${8*(1-Gk/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, Go.jsxs)("b", {
          children: [`${ik}%`, (0, Go.jsx)("i", {
            className: VS()("Baf2RxPendingDot", {
              On: Ck
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function Jd(kk) {
      let {
        status: ek
      } = kk;
      const {
        t: Ck
      } = (0, KS.D)(), Xk = Xd(ek, ek.baf2RxTarget), Sk = ed(ek).Md, Tk = Ck("cryo" === Sk ? `${ud}rxRateCryo` : `${ud}rxRateWater`, {
        rate: mY(Xk.coolPerS)
      }), wk = Ck(`${ud}rxChain`, {
        pct: String(ek.baf2RxTarget),
        out: Yi(Xk.out),
        heat: String(Math.round(Xk.settle)),
        coolant: Tk
      }), ik = null !== Xk.coolantSecs ? Xk.coolantSecs >= 1 ? Ck("cryo" === Sk ? `${ud}rxThrottleCryoOut` : `${ud}rxThrottleWaterOut`, {
        time: wo(Ck, Xk.coolantSecs)
      }) : Ck("cryo" === Sk ? `${ud}rxThrottleCryoDry` : `${ud}rxThrottleWaterDry`) : null;
      return (0, Go.jsxs)("p", {
        className: "Baf2RxChain",
        children: [wk, null !== ik ? (0, Go.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", ik]
        }) : (0, Go.jsxs)("span", {
          children: [" \xb7 ", Ck(`${ud}rxChainPellets`, {
            amount: di(Xk.pelletsPerMin)
          })]
        })]
      })
    }

    function Pd(kk) {
      let {
        view: ek,
        store: Ck,
        explain: Sk,
        explainOnce: Tk
      } = kk;
      const {
        t: wk
      } = (0, KS.D)(), {
        status: ik
      } = ek, [Gk, Vk] = (0, Xk.useState)(!1), Yk = Kd(ik, Mk), uk = Kd(ik, jk), Kk = !Kd(ik, hk), Qk = ik.baf2RxHeat > 100;
      return (0, Go.jsxs)(Go.Fragment, {
        children: [(0, Go.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, Go.jsx)(Qd, {
            status: ik,
            pending: ek.throttlePending,
            store: Ck,
            explain: Sk
          }), (0, Go.jsx)(gY, {
            on: uk,
            label: uk ? wk(`${ud}rxOdLeft`, {
              time: wo(wk, ik.baf2RxOdLeft)
            }) : wk(`${ud}rxOverdrive`),
            locked: Kk,
            pending: 0 !== (ek.pendingFlags & jk),
            toggle: () => {
              Kk ? Sk(`${ud}rxOverdriveTier`, {
                amount: String(dk(13))
              }) : uk ? Ck.setFlag(jk, !1) : ek.odConfirmed ? Ck.setFlag(jk, !0) : Vk(!0)
            }
          }), Yk || ek.startGuard ? (0, Go.jsx)(iT.n, {
            disabled: ek.busy.has("start") || ek.startGuard,
            onClick: () => {
              Ck.tap("start", (() => {
                Ck.setFlag(Mk, !1)
              }))
            },
            children: wk(ek.startGuard ? `${ud}rxStarting` : `${ud}rxStart`)
          }) : (0, Go.jsx)("span", {
            className: VS()("Baf2RxScram", {
              Pulse: Qk
            }),
            children: (0, Go.jsx)(iT.S, {
              onClick: () => {
                Ck.shutDown()
              },
              children: wk(`${ud}rxScram`)
            })
          })]
        }), (0, Go.jsx)(Jd, {
          status: ik
        }), Gk && (0, Go.jsx)(tY, {
          id: "baf2RxOdTitle",
          title: `${ud}rxOdConfirmTitle`,
          body: `${ud}rxOdConfirmBody`,
          yes: `${ud}rxOdConfirm`,
          cancel: () => {
            Vk(!1)
          },
          confirm: () => {
            Vk(!1), Ck.tap("odConfirm", (() => {
              Ck.confirmOverdrive(), Ck.setFlag(jk, !0)
            })), Tk(`${ud}rxWhy_overdrive`)
          }
        })]
      })
    }

    function xd(kk) {
      let {
        view: ek,
        store: Ck,
        keepSize: Xk
      } = kk;
      const {
        t: Sk
      } = (0, KS.D)(), {
        status: Tk
      } = ek;
      return (0, Go.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, Go.jsx)(OY, {
          kind: "reactor",
          dims: ek.dims,
          cap: Tk.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: kk => {
            Ck.resize(kk)
          }
        }), Xk ? (0, Go.jsx)(iT.g, {
          onClick: Xk,
          children: Sk(`${ud}rxKeepSize`)
        }) : (0, Go.jsxs)(Go.Fragment, {
          children: [(0, Go.jsx)(gY, {
            on: ek.guide,
            label: Sk(`${ud}rxGuide`),
            toggle: () => {
              Ck.toggleGuide()
            }
          }), Kd(Tk, Ek) && (0, Go.jsx)(gY, {
            on: ek.starter,
            label: Sk(`${ud}rxStarter`),
            toggle: () => {
              Ck.toggleStarter()
            }
          }), (0, Go.jsx)(DY, {
            status: Tk,
            store: Ck,
            busy: ek.busy.has("fill")
          })]
        })]
      })
    }

    function cd(kk) {
      let {
        need: ek,
        kind: Ck = "reactor",
        explain: Xk
      } = kk;
      const {
        t: Sk
      } = (0, KS.D)(), Tk = ek.length <= 3, wk = ek.reduce(((kk, ek) => {
        let [, Ck] = ek;
        return kk + Ck
      }), 0);
      return (0, Go.jsxs)("div", {
        className: VS()("Baf2RxParts", {
          Compact: !Tk
        }),
        "data-click-sound": "on",
        onClick: () => {
          Xk("battery" === Ck ? `${ud}batWhy_store` : `${ud}rxShellHint`)
        },
        children: [wk > 0 && (0, Go.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === wk ? Sk(`${ud}rxBlocksOne`) : Sk(`${ud}rxBlocks`, {
            blocks: String(wk)
          })
        }), 0 === ek.length ? (0, Go.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: Sk("battery" === Ck ? `${ud}batPartsDone` : `${ud}rxShellDone`)
        }) : Xi(ek).map((kk => {
          let [ek, Ck, Xk] = kk;
          const wk = function(kk) {
            const ek = ii[kk];
            if (void 0 === ek) return null;
            const [Ck, Xk, Sk] = Ti[ek].colour.map((kk => Math.round(255 * kk)));
            return `rgb(${Ck}, ${Xk}, ${Sk})`
          }(ek);
          return (0, Go.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, tS.g)(Sk, ek),
            children: [(0, Go.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === wk ? {
                visibility: "hidden"
              } : {
                background: wk
              },
              title: Sk(`${ud}rxShopGhost`)
            }), (0, Go.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, Go.jsx)(JS.d, {
                itemName: ek,
                amount: 0
              })
            }), (0, Go.jsx)("span", {
              className: "Baf2RxChipName",
              children: Tk ? `${Ck} ${ik=(0,tS.g)(Sk,ek),ik.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Ck
            }), Xk >= Ck ? (0, Go.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, Go.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Tk ? Sk(`${ud}rxShopShort`, {
                count: String(Ck - Xk)
              }) : "\u2212" + (Ck - Xk)
            })]
          }, ek);
          var ik
        }))]
      })
    }
    const Ad = "buildAFactory2Game:";

    function yd(kk) {
      var ek, Ck, Sk, Tk, wk, ik, Gk;
      let {
        store: Vk,
        close: Yk
      } = kk;
      const {
        t: dk
      } = (0, KS.D)(), uk = AT(), Kk = WY(Vk), {
        explained: Qk,
        explain: Jk
      } = rY("baf2RxExplained"), Pk = (0, Xk.useCallback)(((kk, ek) => {
        Jk(dk(kk, ek))
      }), [Jk, dk]), xk = null === Kk || void 0 === Kk ? void 0 : Kk.status, ck = !0 === (null === xk || void 0 === xk ? void 0 : xk.baf2BatReadOnly), Ak = kk => {
        xk && uk.send(bk, rk(xk.baf2BatAt, kk))
      }, [yk, Uk, Rk] = null !== (ek = null === Kk || void 0 === Kk ? void 0 : Kk.dims) && void 0 !== ek ? ek : [0, 0, 0], lk = Yi(null !== (Ck = null === Kk || void 0 === Kk ? void 0 : Kk.capacity) && void 0 !== Ck ? Ck : 0), pk = !0 === (null === xk || void 0 === xk ? void 0 : xk.baf2BatFormed), nk = null !== (Sk = null === xk || void 0 === xk ? void 0 : xk.baf2BatStored) && void 0 !== Sk ? Sk : 0, fk = Math.max(1, null !== (Tk = null === xk || void 0 === xk ? void 0 : xk.baf2BatIslandCap) && void 0 !== Tk ? Tk : 1), Zk = Math.min(100, 100 * nk / fk), ak = null === xk || void 0 === xk ? void 0 : xk.baf2BatNetPerS, qk = function(kk, ek, Ck) {
        return Ck > 0 && ek >= Ck ? "full" : void 0 !== kk && kk >= .05 ? "charging" : void 0 !== kk && kk <= -.05 && ek > 0 ? "draining" : "steady"
      }(ak, nk, null !== (wk = null === xk || void 0 === xk ? void 0 : xk.baf2BatIslandCap) && void 0 !== wk ? wk : 0), Mk = null !== (ik = null === xk || void 0 === xk ? void 0 : xk.baf2BatMadePerS) && void 0 !== ik ? ik : 0, jk = null !== (Gk = null === xk || void 0 === xk ? void 0 : xk.baf2BatUsedPerS) && void 0 !== Gk ? Gk : 0;
      let Lk, zk = {},
        hk = "info";
      if (xk)
        if (pk) "charging" === qk ? (Lk = `${Ad}batLine_charging`, zk = {
          time: wo(dk, (fk - nk) / Math.max(.05, null !== ak && void 0 !== ak ? ak : 0))
        }, hk = "ok") : "draining" === qk ? (Lk = `${Ad}batLine_draining`, zk = {
          time: wo(dk, nk / Math.max(.05, -(null !== ak && void 0 !== ak ? ak : 0)))
        }, hk = "warn") : Lk = "full" === qk ? `${Ad}batLine_full` : nk <= 0 && jk > 0 ? `${Ad}batLine_empty` : `${Ad}batLine_steady`;
        else {
          var Dk;
          const kk = Vd({
            left: xk.baf2BatNeed.reduce(((kk, ek) => {
              let [, Ck] = ek;
              return kk + Ck
            }), 0),
            bad: xk.baf2BatBad,
            rods: 1,
            canFill: !0 === xk.baf2BatCanFill,
            melted: !1
          });
          Lk = kk.key, zk = {
            count: String(null !== (Dk = kk.params.count) && void 0 !== Dk ? Dk : 0)
          }, hk = kk.tone
        }
      else Lk = `${Ad}batLine_steady`;
      const Ek = Math.max(Mk, jk, 1);
      return (0, Go.jsx)(wT.e, {
        close: Yk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Go.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, Go.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Go.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Go.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Go.jsx)(JS.d, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, Go.jsxs)("div", {
                children: [(0, Go.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: dk(`${Ad}batTitle`)
                }), xk && (0, Go.jsxs)("p", {
                  className: VS()("Baf2RxSubtitle", {
                    good: pk && "charging" === qk,
                    warn: pk && "draining" === qk
                  }),
                  children: [yk, "\xd7", Uk, "\xd7", Rk, " \xb7 ", dk(pk ? `${Ad}batState_${qk}` : `${Ad}rxSubPlanShort`)]
                })]
              })]
            }), (0, Go.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [xk && !ck && (0, Go.jsx)(HY, {
                kind: "battery",
                cap: pk ? lk : void 0,
                busy: null === Kk || void 0 === Kk ? void 0 : Kk.busy.has("apart"),
                apart: () => {
                  Vk.tap("apart", (() => {
                    Ak("apart")
                  }))
                }
              }), (0, Go.jsx)(iT.h, {
                onClick: Yk
              })]
            })]
          }), Kk && xk && (0, Go.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, Go.jsxs)("div", {
              className: VS()("Baf2RxFlow Baf2BatFlow", {
                Plan: !pk
              }),
              children: [(0, Go.jsx)(aY, {
                kind: "Power",
                label: dk(`${Ad}batMade`),
                number: pk ? `\u26a1 ${Yi(Mk)}/s` : "\u2014",
                note: dk(`${Ad}batMadeNote`),
                share: pk ? Mk / Ek : void 0,
                onExplain: () => {
                  Pk(`${Ad}batWhy_made`)
                }
              }), (0, Go.jsx)(qY, {
                kind: "Power",
                step: pk ? od(Mk, Ek) : 0,
                planned: !pk
              }), (0, Go.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                "data-click-sound": "on",
                onClick: () => {
                  Pk(`${Ad}batWhy_store`)
                },
                children: [(0, Go.jsx)(bY, {
                  max: 100,
                  bands: [{
                    upTo: pk ? Zk : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, Go.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, Go.jsx)("b", {
                    className: "Baf2BatStored",
                    children: pk ? dk(`${Ad}batStoredOf`, {
                      amount: Yi(nk),
                      cap: Yi(xk.baf2BatIslandCap)
                    }) : dk(`${Ad}batWillHold`, {
                      cap: lk
                    })
                  }), (0, Go.jsx)("span", {
                    children: dk(`${Ad}batAdds`, {
                      cap: lk
                    })
                  }), pk && (0, Go.jsx)("small", {
                    children: dk(`${Ad}batBreakNote`, {
                      cap: lk
                    })
                  })]
                })]
              }), (0, Go.jsx)(qY, {
                kind: "Power",
                step: pk ? od(jk, Ek) : 0,
                planned: !pk
              }), (0, Go.jsx)(aY, {
                kind: "Power",
                label: dk(`${Ad}batUsed`),
                number: pk ? `\u26a1 ${Yi(jk)}/s` : "\u2014",
                note: dk(`${Ad}batUsedNote`),
                share: pk ? jk / Ek : void 0,
                onExplain: () => {
                  Pk(`${Ad}batWhy_used`)
                }
              })]
            }), (0, Go.jsx)(MY, {
              text: dk(Lk, zk),
              tone: hk,
              explained: Qk
            }), ck ? (0, Go.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: dk(`${Ad}rxNotYours`)
            }) : !pk && (0, Go.jsxs)(Go.Fragment, {
              children: [(0, Go.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, Go.jsx)(OY, {
                  kind: "battery",
                  dims: Kk.dims,
                  cap: xk.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: kk => {
                    Vk.resize(kk)
                  }
                }), (0, Go.jsx)(gY, {
                  on: Kk.guide,
                  label: dk(`${Ad}rxGuide`),
                  toggle: () => {
                    Vk.toggleGuide()
                  }
                }), xk.baf2BatCanFill && (0, Go.jsx)(iT.i, {
                  disabled: !Si("battery", xk.baf2BatNeed) || Kk.busy.has("fill"),
                  onClick: () => {
                    Vk.tap("fill", (() => {
                      Ak("fill")
                    }))
                  },
                  children: dk(`${Ad}rxFill`)
                })]
              }), (0, Go.jsx)(cd, {
                need: xk.baf2BatNeed,
                kind: "battery",
                explain: Pk
              })]
            })]
          })]
        })
      })
    }
    const Ud = "buildAFactory2Game:",
      Rd = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function ld(kk, ek) {
      return kk === Lw ? null : ek ? "#4a4440" : kk < hw ? Rd[kk - zw] : kk === hw ? "#3fd0f0" : kk === Dw ? "#2c3e4c" : "#55585e"
    }

    function pd(kk) {
      let {
        inner: ek,
        looks: Ck,
        layer: Xk,
        setLayer: Sk,
        glow: Tk,
        melted: wk,
        explain: ik
      } = kk;
      const {
        t: Gk
      } = (0, KS.D)(), [Vk, Yk, dk] = ek, uk = Math.max(0, Math.min(Yk - 1, Xk)), Kk = [];
      for (let Jk = 0; Jk < dk; Jk++)
        for (let kk = 0; kk < Vk; kk++) {
          var Qk;
          const ek = null !== (Qk = Ck[(uk * dk + Jk) * Vk + kk]) && void 0 !== Qk ? Qk : Lw,
            Xk = ld(ek, wk),
            Sk = ek >= zw && ek < hw;
          Kk.push(null === Xk ? (0, Go.jsx)("circle", {
            cx: kk + .5,
            cy: Jk + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${kk},${Jk}`) : (0, Go.jsx)("rect", {
            x: kk + .06,
            y: Jk + .06,
            width: .88,
            height: .88,
            fill: Xk,
            opacity: Sk && !wk ? .5 + .5 * Tk : 1,
            "data-click-sound": "on",
            onClick: kk => {
              kk.stopPropagation();
              const Ck = dd(ek);
              ik(Ck.key, Ck.params)
            }
          }, `${kk},${Jk}`))
        }
      return (0, Go.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, Go.jsx)("svg", {
          className: VS()("Baf2RxMapGrid", {
            Melted: wk
          }),
          "data-click-sound": "on",
          viewBox: `0 0 ${Math.max(1,Vk)} ${Math.max(1,dk)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": Gk(`${Ud}rxWhy_core`),
          onClick: () => {
            ik(`${Ud}rxWhy_core`, {})
          },
          children: Kk
        }), Yk > 1 && (0, Go.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, Go.jsx)("button", {
            type: "button",
            "aria-label": Gk(`${Ud}rxLayerDown`),
            disabled: uk <= 0,
            onClick: () => {
              Sk(uk - 1)
            },
            children: "\u25bc"
          }), (0, Go.jsxs)("span", {
            children: [(0, Go.jsx)("span", {
              className: "HideNarrow",
              children: Gk(`${Ud}rxLayer`, {
                n: String(uk + 1),
                of: String(Yk)
              })
            }), (0, Go.jsx)("span", {
              className: "ShowNarrow",
              children: Gk(`${Ud}rxLayerShort`, {
                n: String(uk + 1),
                of: String(Yk)
              })
            })]
          }), (0, Go.jsx)("button", {
            type: "button",
            "aria-label": Gk(`${Ud}rxLayerUp`),
            disabled: uk >= Yk - 1,
            onClick: () => {
              Sk(uk + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const nd = "buildAFactory2Game:",
      fd = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: nw,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: Bw,
        kind: "red"
      }],
      Zd = [50, nw, 100];

    function qd(kk) {
      let {
        stats: ek,
        t: Ck,
        explain: Xk
      } = kk;
      const Sk = Iw(ek),
        Tk = Math.max(1, ek.fuelHeat, ek.cooling, ek.size),
        wk = [
          ["fuel", `${nd}rxBarRods`, ek.fuelHeat],
          ["cooling", `${nd}rxBarCooling`, ek.cooling],
          ["size", `${nd}rxBarSize`, ek.size]
        ];
      return (0, Go.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          Xk(`${nd}rxWhy_bars`)
        },
        children: [(0, Go.jsx)("span", {
          className: "Baf2RxMostLine",
          children: Ck(`${nd}rxMost`, {
            amount: Yi(Math.min(ek.fuelHeat, ek.cooling, ek.size))
          })
        }), (0, Go.jsx)("span", {
          className: "Baf2RxMostBars",
          children: wk.map((kk => {
            let [ek, Xk, wk] = kk;
            return (0, Go.jsxs)("span", {
              className: VS()("Baf2RxMostBar", ek, {
                Low: ek === Sk
              }),
              children: [(0, Go.jsx)("small", {
                children: Ck(Xk)
              }), (0, Go.jsx)("i", {
                children: (0, Go.jsx)("b", {
                  style: {
                    width: 100 * wk / Tk + "%"
                  }
                })
              })]
            }, ek)
          }))
        })]
      })
    }

    function bd(kk) {
      var ek;
      let {
        view: Ck,
        heat: Sk,
        settle: Tk,
        settleLine: wk,
        settleBad: ik,
        explain: Gk
      } = kk;
      const {
        t: Vk
      } = (0, KS.D)(), {
        status: Yk
      } = Ck, dk = Yk.baf2RxAt.join(","), [uk, Kk] = (0, Xk.useState)((() => Yd(Ck.inner)));
      (0, Xk.useEffect)((() => {
        Kk(Yd(Ck.inner))
      }), [dk, Ck.inner[1]]);
      const Qk = null !== (ek = Ck.plan) && void 0 !== ek ? ek : ki(Yk),
        Jk = Ck.plan ? Ck.plan.powerPerUnit : Yk.baf2RxStats[8],
        Pk = null === Sk ? null : "alarm" === (xk = Nw(Yk)) ? "red" : "hot" === xk ? "hot" : "warm" === xk ? "warm" : "cold";
      var xk;
      const ck = !Yk.baf2RxFormed && function(kk, ek) {
          return 0 !== (kk.baf2RxFlags & ek)
        }(Yk, Lk),
        Ak = Yk.baf2RxDamage,
        yk = Yk.baf2RxDamageTrend;
      return (0, Go.jsxs)("div", {
        className: VS()("Baf2RxCore", null !== Pk && void 0 !== Pk ? Pk : "plan"),
        children: [(0, Go.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, Go.jsx)(pd, {
            inner: Ck.inner,
            looks: Ck.looks,
            layer: uk,
            setLayer: Kk,
            glow: Yk.baf2RxFormed ? Yk.baf2RxThrottle / 100 : 1,
            melted: ck,
            explain: Gk
          }), (0, Go.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              Gk(`${nd}rxWhy_heat`)
            },
            children: [null !== Sk ? (0, Go.jsxs)(Go.Fragment, {
              children: [(0, Go.jsx)("b", {
                children: Vk(`${nd}rxHeatPct`, {
                  pct: String(Sk)
                })
              }), (0, Go.jsx)("span", {
                className: VS()("Baf2RxBand", Pk),
                children: Vk(`${nd}rxBand_${Pk}`)
              })]
            }) : (0, Go.jsx)("b", {
              children: Vk(`${nd}rxHeat`)
            }), null !== wk && (0, Go.jsx)("span", {
              className: VS()("Baf2RxSettle", {
                Bad: ik
              }),
              children: wk
            }), Ak >= 1 && (0, Go.jsxs)("span", {
              className: VS()("Baf2RxDamage", yk),
              children: [Vk(`${nd}rxDamageLine`, {
                pct: String(Ak)
              }), " \xb7 ", Vk(`${nd}rxDamage_${yk}`), (0, Go.jsx)("i", {
                children: (0, Go.jsx)("b", {
                  style: {
                    width: `${Math.min(100,Ak)}%`
                  }
                })
              })]
            })]
          }), (0, Go.jsx)(bY, {
            max: Bw,
            bands: fd,
            ticks: Zd,
            now: Sk,
            settle: Tk,
            settleTone: ik ? "bad" : null,
            onExplain: () => {
              Gk(`${nd}rxWhy_heat`)
            }
          })]
        }), (0, Go.jsx)(qd, {
          stats: Qk,
          t: Vk,
          explain: Gk
        }), Jk > 0 && (0, Go.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            Gk(`${nd}rxWhy_perPellet`)
          },
          children: Vk(`${nd}rxPerPellet`, {
            amount: Yi(Jk)
          })
        })]
      })
    }

    function rd(kk, ek) {
      var Ck;
      if (!kk.baf2RxStore) return {
        note: ek(`${nd}rxUpTo`, {
          amount: Yi(kk.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [Xk, Sk] = kk.baf2RxStore, Tk = Sk > 0 ? Xk / Sk : 0, wk = String(Math.floor(100 * Tk)), ik = null !== (Ck = kk.baf2RxStoreNetPerS) && void 0 !== Ck ? Ck : 0, Gk = function(kk) {
        var ek, Ck;
        const [Xk, Sk] = null !== (ek = kk.baf2RxStore) && void 0 !== ek ? ek : [0, 0], Tk = null !== (Ck = kk.baf2RxStoreNetPerS) && void 0 !== Ck ? Ck : 0;
        return Sk > 0 && Xk >= Sk - 1 ? "running" === kk.baf2RxState ? `${NY}rxStoreFull` : `${NY}rxStoreFullOnly` : Tk > .05 ? `${NY}rxStoreLine` : Tk < -.05 ? "running" === kk.baf2RxState ? `${NY}rxStoreUsesMore` : `${NY}rxStoreDraining` : `${NY}rxStorePct`
      }(kk);
      return {
        note: ek(Gk, Gk === `${nd}rxStoreLine` ? {
          pct: wk,
          time: wo(ek, (Sk - Xk) / ik)
        } : {
          pct: wk
        }),
        share: Tk
      }
    }

    function Md(kk) {
      let {
        view: ek,
        explain: Ck,
        preview: Xk
      } = kk;
      const {
        t: Sk
      } = (0, KS.D)(), {
        status: Tk
      } = ek, wk = bw(Mw(...ek.dims)), ik = Sd(Tk), Gk = Math.min(Math.round(Tk.baf2RxFuel), wk.fuel), Vk = "running" === Tk.baf2RxState, Yk = Vk ? od(Tk.baf2RxOut, Tk.baf2RxMaxNow) : 0, dk = function(kk, ek, Ck) {
        const Xk = ed(kk),
          Sk = "cryo" === Xk.Md,
          Tk = Ck ? Ck.coolantSecs : Xk.pct >= 100 && kk.baf2RxOut >= 1 ? Xd(kk, kk.baf2RxThrottle).coolantSecs : null;
        let wk, ik = !1;
        if (Xk.pct < 100) {
          const Ck = 1 === Xk.makersShort,
            Tk = !Sk && kk.baf2RxCryoOpen ? "OrCryo" : "";
          wk = Xk.makersShort > 0 ? ek(Sk ? `${nd}rxCryoAddMixer${Ck?"":"s"}` : `${nd}rxWaterAddCondenser${Ck?"":"s"}${Tk}`, {
            count: String(Xk.makersShort)
          }) : ek(`${nd}rxWaterNeeds`, {
            rate: mY(Xk.needPerS)
          })
        } else if (null !== Tk) wk = ek(`${nd}rxWaterRunsOut`, {
          time: wo(ek, Tk)
        });
        else if (Xk.waterBeside > 0) wk = ek(`${nd}rxCryoPlusWater`, {
          rate: mY(Xk.waterBeside)
        });
        else {
          const kk = function(kk) {
            return kk.inPerS <= 0 ? "rxWaterNoSupply" : kk.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(Xk);
          ik = "rxWaterNoSupply" === kk, wk = ek(`${nd}${kk}`, {
            amount: Yi(Xk.stored)
          })
        }
        return {
          kind: Sk ? "Cryo" : "Water",
          label: ek(Sk ? `${nd}rxCryo` : `${nd}rxWater`),
          number: `${mY(Xk.usePerS)}/s`,
          preview: Ck ? `${mY(Ck.coolPerS)}/s` : null,
          note: wk,
          tone: "noWater" === kk.baf2RxState ? "danger" : ik ? "warn" : (Gk = Xk.pct, Vk = Tk, Gk < 100 ? "danger" : null === Vk ? null : Vk < 300 ? "danger" : "warn"),
          share: Xk.pct / 100,
          why: Sk ? `${nd}rxWhy_cryo` : `${nd}rxWhy_water`,
          short: Xk.pct < 100
        };
        var Gk, Vk
      }(Tk, Sk, Xk), uk = oi(Tk, wk.waste, ik), Kk = rd(Tk, Sk), Qk = Xd(Tk, Tk.baf2RxTarget), Jk = Vk && Math.abs(Qk.settle - Tk.baf2RxHeat) >= 3, Pk = Xk ? Xk.pelletsPerMin / 60 : null;
      return (0, Go.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, Go.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Go.jsx)(aY, {
            kind: "Fuel",
            label: Sk(`${nd}rxFuel`),
            number: String(Gk),
            preview: null !== Pk && Pk > 0 && Tk.baf2RxFuel > 0 ? wo(Sk, Tk.baf2RxFuel / Pk) : null,
            note: Tk.baf2RxFuel <= 0 ? Sk(`${nd}rxFuelEmpty`) : ik > 0 ? Sk(`${nd}rxFuelLeft`, {
              time: wo(Sk, Tk.baf2RxFuel / ik)
            }) : Sk(1 === Gk ? `${nd}rxFuelPellet` : `${nd}rxFuelPellets`),
            tone: "noFuel" === Tk.baf2RxState ? "danger" : Tk.baf2RxFuel < 2 ? "warn" : null,
            share: Tk.baf2RxFuel / wk.fuel,
            onExplain: () => {
              Ck(`${nd}rxWhy_fuel`)
            }
          }), (0, Go.jsx)(aY, {
            kind: dk.kind,
            label: dk.label,
            number: dk.number,
            preview: dk.preview,
            note: dk.note,
            tone: dk.tone,
            share: dk.share,
            onExplain: () => {
              Ck(dk.why)
            }
          })]
        }), (0, Go.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Go.jsx)(qY, {
            kind: "Fuel",
            step: Yk,
            short: "noFuel" === Tk.baf2RxState
          }), (0, Go.jsx)(qY, {
            kind: dk.kind,
            step: Yk,
            short: dk.short || "noWater" === Tk.baf2RxState
          })]
        }), (0, Go.jsx)(bd, {
          view: ek,
          heat: Tk.baf2RxHeat,
          settle: Math.min(Bw, Qk.settle),
          settleLine: Jk ? Sk(`${nd}rxHeatSettles`, {
            pct: String(Math.round(Qk.settle)),
            time: wo(Sk, Qk.settleS)
          }) : null,
          settleBad: Qk.settle > 100,
          explain: Ck
        }), (0, Go.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Go.jsx)(qY, {
            kind: "Power",
            step: Yk
          }), (0, Go.jsx)(qY, {
            kind: "Waste",
            step: Vk && Tk.baf2RxFuel - Tk.baf2RxPu > 0 ? Yk : 0,
            short: uk.full
          })]
        }), (0, Go.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Go.jsx)(aY, {
            kind: "Power",
            label: Sk(`${nd}rxPowerOut`),
            number: `\u26a1 ${Yi(Tk.baf2RxOut)}/s`,
            preview: Xk ? Yi(Xk.out) : null,
            note: Kk.note,
            share: Kk.share,
            onExplain: () => {
              Ck(`${nd}rxWhy_power`)
            }
          }), (0, Go.jsx)(aY, {
            kind: "Waste",
            label: Sk(`${nd}rxWaste`),
            number: `${Math.floor(Tk.baf2RxWaste)}/${wk.waste}`,
            note: uk.full ? Sk(`${nd}rxWasteFull`) : null !== uk.fullInS ? Sk(`${nd}rxWasteFullIn`, {
              time: wo(Sk, uk.fullInS)
            }) : Sk(`${nd}rxWasteSpent`),
            tone: "wasteFull" === Tk.baf2RxState ? "danger" : uk.full ? "warn" : null,
            share: Tk.baf2RxWaste / wk.waste,
            onExplain: () => {
              Ck(`${nd}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function jd(kk) {
      let {
        view: ek,
        explain: Ck
      } = kk;
      const {
        t: Xk
      } = (0, KS.D)(), Sk = ek.plan;
      if (!Sk) return null;
      const Tk = Sk.fuelHeat <= 0 ? null : Sk.cooling > 0 ? Math.min(Bw, 100 * Sk.fuelHeat / Sk.cooling) : Bw,
        wk = Xk(`${nd}rxPlanAtFull`);
      return (0, Go.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, Go.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Go.jsx)(aY, {
            kind: "Fuel",
            label: Xk(`${nd}rxFuel`),
            number: Xk(`${nd}rxPlanPerMin`, {
              amount: di(Sk.pelletsPerMin)
            }),
            note: Xk(`${nd}rxPlanPellets`),
            onExplain: () => {
              Ck(`${nd}rxWhy_fuel`)
            }
          }), (0, Go.jsx)(aY, {
            kind: "Water",
            label: Xk(`${nd}rxWater`),
            number: `${mY(Sk.waterPerS)}/s`,
            note: ek.status.baf2RxCryoOpen && Sk.waterPerS > 0 ? Xk(`${nd}rxPlanOrCryo`, {
              rate: mY(mw(Sk, Te.e) * Te.k)
            }) : wk,
            onExplain: () => {
              Ck(`${nd}rxWhy_water`)
            }
          })]
        }), (0, Go.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Go.jsx)(qY, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, Go.jsx)(qY, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, Go.jsx)(bd, {
          view: ek,
          heat: null,
          settle: Tk,
          settleLine: null === Tk ? null : Xk(`${nd}rxPlanHeat`, {
            pct: String(Math.round(Tk))
          }),
          settleBad: null !== Tk && Tk > 100,
          explain: Ck
        }), (0, Go.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Go.jsx)(qY, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, Go.jsx)(qY, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, Go.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Go.jsx)(aY, {
            kind: "Power",
            label: Xk(`${nd}rxPowerOut`),
            number: `\u26a1 ${Yi(Sk.max)}/s`,
            note: wk,
            onExplain: () => {
              Ck(`${nd}rxWhy_power`)
            }
          }), (0, Go.jsx)(aY, {
            kind: "Waste",
            label: Xk(`${nd}rxWaste`),
            number: Xk(`${nd}rxPlanPerMin`, {
              amount: di(Sk.pelletsPerMin)
            }),
            note: Xk(`${nd}rxWasteSpent`),
            onExplain: () => {
              Ck(`${nd}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Ld = "buildAFactory2Game:";

    function zd(kk, ek) {
      return 0 !== (kk.baf2RxFlags & ek)
    }

    function hd(kk) {
      var ek, Ck;
      let {
        store: Sk,
        close: Tk
      } = kk;
      const {
        t: wk
      } = (0, KS.D)(), ik = WY(Sk), {
        explained: Gk,
        hinting: Vk,
        explain: Yk,
        explainOnce: dk
      } = rY("baf2RxExplained"), uk = (0, Xk.useCallback)(((kk, ek) => {
        Yk(wk(kk, ek))
      }), [Yk, wk]), Kk = (0, Xk.useCallback)(((kk, ek) => {
        dk(kk, wk(kk, ek))
      }), [dk, wk]), [Qk, Jk] = (0, Xk.useState)(!1), [Pk, xk] = (0, Xk.useState)(!1), ck = null === ik || void 0 === ik ? void 0 : ik.status, Ak = null === ck || void 0 === ck ? void 0 : ck.baf2RxAt.join(","), yk = !0 === (null === ck || void 0 === ck ? void 0 : ck.baf2RxFormed);
      (0, Xk.useEffect)((() => {
        xk(!1), Jk(!1)
      }), [Ak, yk]), (0, Xk.useEffect)((() => () => {
        Sk.closed()
      }), [Sk]);
      const Uk = void 0 !== ck && zd(ck, Dk),
        Rk = ck ? yk ? Nw(ck) : null !== ik && void 0 !== ik && ik.plan ? function(kk, ek) {
          if (kk <= 0) return "off";
          if (ek <= 0) return "alarm";
          const Ck = 100 * kk / ek;
          return Ck < 50 ? "calm" : Ck < tw ? "warm" : Ck <= 100 ? "hot" : "alarm"
        }(ik.plan.fuelHeat, ik.plan.cooling) : "off" : "off",
        lk = ck ? Fw(ck) : null,
        pk = ik ? yk ? Gd(ik.status) : function(kk) {
          var ek, Ck;
          const {
            status: Xk
          } = kk;
          return Vd({
            left: Xk.baf2RxNeed.reduce(((kk, ek) => {
              let [, Ck] = ek;
              return kk + Ck
            }), 0),
            bad: Xk.baf2RxBad,
            rods: null !== (ek = null === (Ck = kk.plan) || void 0 === Ck ? void 0 : Ck.rods) && void 0 !== ek ? ek : 0,
            canFill: zd(Xk, zk),
            melted: zd(Xk, Lk),
            idle: kk.looks.reduce(((kk, ek) => kk + (ek === Dw ? 1 : 0)), 0)
          })
        }(ik) : null,
        nk = Vk && null !== pk && ("ok" === pk.tone || "info" === pk.tone),
        fk = ck ? function(kk) {
          const ek = 0 !== (kk.baf2RxFlags & Mk),
            Ck = kk.baf2RxHeat < Zw;
          return 0 !== (kk.baf2RxFlags & Lk) || Ck && (ek || !kk.baf2RxFormed) ? null : kk.baf2RxFormed && !ek ? {
            key: `${gw}rxApartScram`,
            params: {}
          } : {
            key: `${gw}rxApartCooling`,
            params: {
              pct: String(Zw)
            }
          }
        }(ck) : null,
        [Zk, ak, qk] = null !== (ek = null === ik || void 0 === ik ? void 0 : ik.dims) && void 0 !== ek ? ek : [0, 0, 0],
        bk = `${Zk}\xd7${ak}\xd7${qk}`;
      return (0, Go.jsx)(wT.e, {
        close: Tk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Go.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, Go.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Go.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Go.jsx)(vY, {
                mood: Rk
              }), (0, Go.jsxs)("div", {
                children: [(0, Go.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: wk(`${Ld}rxTitle`)
                }), ik && (0, Go.jsxs)("p", {
                  className: VS()("Baf2RxSubtitle", yk && (null === lk || void 0 === lk ? void 0 : lk.tone)),
                  children: [yk && !Uk ? (0, Go.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": wk(`${Ld}rxChangeSize`),
                    onClick: () => {
                      if (!ck) return;
                      const kk = zd(ck, Mk);
                      var ek;
                      (ek = {
                        scram: kk,
                        heat: ck.baf2RxHeat
                      }).scram && ek.heat < Zw ? Jk(!0) : uk(kk ? `${Ld}rxResizeCooling` : `${Ld}rxResizeHot`, {
                        pct: String(Zw)
                      })
                    },
                    children: [bk, " \u270e"]
                  }) : bk, " \xb7 ", wk(yk ? null !== (Ck = null === lk || void 0 === lk ? void 0 : lk.label) && void 0 !== Ck ? Ck : `${Ld}rxState_running` : `${Ld}rxSubPlanShort`)]
                })]
              })]
            }), (0, Go.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [ik && !Uk && (0, Go.jsx)(HY, {
                kind: "reactor",
                busy: ik.busy.has("apart"),
                whyNot: fk ? () => {
                  uk(fk.key, fk.params)
                } : null,
                apart: () => {
                  Sk.tap("apart", (() => {
                    Sk.send("apart")
                  }))
                }
              }), (0, Go.jsx)(iT.h, {
                onClick: Tk
              })]
            })]
          }), ik && pk && (0, Go.jsxs)("div", {
            className: "Baf2RxBody",
            children: [yk ? (0, Go.jsx)(Md, {
              view: ik,
              explain: uk,
              preview: Cd(ik.status)
            }) : (0, Go.jsx)(jd, {
              view: ik,
              explain: uk
            }), (0, Go.jsx)(MY, {
              text: nk ? `${Td(wk,pk)} ${wk(`${Ld}rxTapHint`)}` : Td(wk, pk),
              tone: pk.tone,
              explained: Gk
            }), Uk ? (0, Go.jsxs)(Go.Fragment, {
              children: [(0, Go.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: wk(`${Ld}rxNotYours`)
              }), (0, Go.jsx)(EY, {
                status: ik.status,
                store: Sk,
                readOnly: !0
              })]
            }) : yk && !Pk ? (0, Go.jsxs)(Go.Fragment, {
              children: [(0, Go.jsx)(Pd, {
                view: ik,
                store: Sk,
                explain: uk,
                explainOnce: Kk
              }), void 0 !== ik.status.baf2RxLayout && zY(ik.status) && (0, Go.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, Go.jsx)(EY, {
                  status: ik.status,
                  store: Sk,
                  readOnly: !1,
                  bare: !0
                }), (0, Go.jsx)(DY, {
                  status: ik.status,
                  store: Sk,
                  busy: ik.busy.has("fill")
                })]
              })]
            }) : (0, Go.jsxs)(Go.Fragment, {
              children: [(0, Go.jsx)(xd, {
                view: ik,
                store: Sk,
                keepSize: yk ? () => {
                  xk(!1)
                } : void 0
              }), Ci(ik.dims, ik.status.baf2RxDims) && (0, Go.jsx)(cd, {
                need: ik.status.baf2RxNeed,
                explain: uk
              }), (0, Go.jsx)(EY, {
                status: ik.status,
                store: Sk,
                readOnly: !1
              })]
            }), Qk && (0, Go.jsx)(tY, {
              id: "baf2ResizeTitle",
              title: `${Ld}rxResizeConfirmTitle`,
              body: `${Ld}rxResizeConfirmBody`,
              yes: `${Ld}rxChangeSize`,
              cancel: () => {
                Jk(!1)
              },
              confirm: () => {
                Jk(!1), xk(!0)
              }
            })]
          })]
        })
      })
    }
    class Dd {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(kk) {
        this.view = kk;
        for (const ek of this.listeners) ek()
      }
      get() {
        return this.view
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
    }

    function Ed(kk) {
      let {
        requests: ek,
        store: Ck,
        power: Sk,
        water: Tk,
        reactor: wk,
        battery: ik,
        collider: Gk,
        terminal: Vk,
        quests: Yk,
        tutorial: dk,
        close: uk,
        leave: Kk,
        askIslands: Qk,
        showCore: Jk,
        openSocial: Pk
      } = kk;
      const {
        userContext: xk
      } = (0, Kw.b)(), ck = uw.featureFlags.useSocialFeatures && xk.isLoggedIn(), [Ak, yk] = (0, Xk.useState)((() => Ck.get()));
      (0, Xk.useEffect)((() => Ck.subscribe((() => {
        yk(Ck.get())
      }))), [Ck]);
      const Uk = "islands" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) ? Ak.backToCore : void 0;
      return (0, Go.jsxs)(gT, {
        requests: ek,
        children: ["core" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) && (0, Go.jsx)(gV, {
          view: Ak.core,
          close: uk,
          askIslands: Qk
        }), "dropMap" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) && (0, Go.jsx)(kY, {
          message: Ak.dropMap,
          quests: Yk,
          close: uk,
          leave: Kk
        }), "islands" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) && (0, Go.jsx)(PY, {
          message: Ak.islands,
          arrivedAtMs: Ak.arrivedAtMs,
          close: Uk ? () => {
            Jk(Uk)
          } : uk,
          leave: Kk,
          openSocial: ck ? Pk : null
        }), "quests" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) && (0, Go.jsx)(KV, {
          store: Yk,
          tutorial: dk,
          close: uk
        }), "transfer" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) && (0, Go.jsx)(LG, {
          message: Ak.transfer,
          arrivedAtMs: Ak.arrivedAtMs,
          close: uk,
          leave: Kk
        }), "power" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) && (0, Go.jsx)(JT, {
          store: Sk,
          close: uk
        }), "water" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) && (0, Go.jsx)(OT, {
          store: Tk,
          close: uk
        }), "reactor" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) && (0, Go.jsx)(hd, {
          store: wk,
          close: uk
        }), "battery" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) && (0, Go.jsx)(yd, {
          store: ik,
          close: uk
        }), "collider" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) && (0, Go.jsx)(Bi, {
          store: Gk,
          close: uk
        }), "terminal" === (null === Ak || void 0 === Ak ? void 0 : Ak.kind) && (0, Go.jsx)(ZY, {
          store: Vk,
          close: uk,
          send: kk => {
            ek.send(we, kk)
          }
        })]
      })
    }
    var sd = Ck(66359);

    function Id(kk, ek) {
      return kk.distSq - ek.distSq
    }
    class td {
      constructor() {
        this.list = [], this.pool = []
      }
      add(kk, ek, Ck, Xk) {
        let Sk = this.pool[this.list.length];
        Sk || (Sk = {
          x: 0,
          y: 0,
          distSq: 0,
          element: ek,
          liftRem: Ck,
          dot: Xk
        }, this.pool.push(Sk)), Sk.x = kk.x, Sk.y = kk.y, Sk.distSq = kk.distSq, Sk.element = ek, Sk.liftRem = Ck, Sk.dot = Xk, this.list.push(Sk)
      }
    }
    class Wd {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = kk, this.sizes = new WeakMap, this.observer = new ResizeObserver((kk => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const ek of kk) {
            const kk = ek.borderBoxSize[0];
            "dot" !== ek.target.dataset.crowded && 0 !== kk.inlineSize && 0 !== kk.blockSize && this.sizes.set(ek.target, {
              width: kk.inlineSize,
              height: kk.blockSize
            })
          }
        })), this.remPx = 16, this.od = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.Nx = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.Nx)
      }
      observe(kk) {
        this.observer.observe(kk)
      }
      unobserve(kk) {
        this.observer.unobserve(kk)
      }
      run(kk) {
        const ek = kk.list;
        ek.sort(Id);
        const Ck = this.pxPerVw,
          Xk = this.pxPerVh;
        this.od.length = 0, this.hud && this.od.push(...this.hud.boxes(performance.now()));
        for (const Tk of ek) {
          var Sk;
          const kk = this.sizes.get(Tk.element);
          let ek = "no";
          if (kk && kk.width > 0) {
            const Sk = Tk.x * Ck,
              wk = Tk.y * Xk - Tk.liftRem * this.remPx;
            this.fit(Sk, wk, kk.width, kk.height) || (ek = Tk.dot && this.fit(Sk, wk, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (Sk = Tk.element.dataset.crowded) && void 0 !== Sk ? Sk : "no") !== ek && ("no" === ek ? delete Tk.element.dataset.crowded : Tk.element.dataset.crowded = ek), "hidden" !== ek && (0, sd.d)(Tk.element, Tk.x, Tk.y)
        }
        ek.length = 0
      }
      fit(kk, ek, Ck, Xk) {
        const Sk = kk - Ck / 2,
          Tk = kk + Ck / 2,
          wk = ek - Xk,
          ik = this.od;
        for (let Gk = 0; Gk < ik.length; Gk += 4)
          if (Sk < ik[Gk + 1] - 2 && Tk > ik[Gk] + 2 && wk < ik[Gk + 3] - 2 && ek > ik[Gk + 2] + 2) return !1;
        return ik.push(Sk, Tk, wk, ek), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.Nx)
      }
    }
    const Hd = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class vd {
      constructor() {
        this.cards = Hd.map((kk => document.getElementsByClassName(kk))), this.watched = Hd.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(kk) {
        kk - this.refreshedAt > 1e3 && (this.refreshedAt = kk, this.stale = !0);
        for (let Ck = 0; Ck < this.cards.length; Ck++) {
          var ek;
          const kk = null !== (ek = this.cards[Ck][0]) && void 0 !== ek ? ek : null;
          kk !== this.watched[Ck] && this.watch(Ck, kk)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let kk = 0; kk < this.watched.length; kk++) this.watch(kk, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const kk = this.list;
        kk.length = 0;
        for (const ek of this.watched) {
          if (!ek || ek.closest(".NoRoom")) continue;
          const Ck = ek.getBoundingClientRect();
          let Xk = Ck.top,
            Sk = Ck.bottom;
          if (ek === this.watched[0] && this.hud) {
            const kk = this.hud.getBoundingClientRect();
            Xk = Math.max(Xk, kk.top), Sk = Math.min(Sk, kk.bottom)
          }
          Ck.width > 0 && Sk > Xk && kk.push(Ck.left, Ck.right, Xk, Sk)
        }
      }
      watch(kk, ek) {
        const Ck = this.watched[kk];
        var Xk, Sk;
        (Ck && this.sizes.unobserve(Ck), this.watched[kk] = ek, this.stale = !0, ek && this.sizes.observe(ek), 0 === kk) && (null === (Xk = this.hud) || void 0 === Xk || Xk.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Sk = null === ek || void 0 === ek ? void 0 : ek.closest(".Baf2QuestHud")) && void 0 !== Sk ? Sk : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var md = Ck(66366);
    class Od {
      constructor(kk) {
        this.onElement = kk, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(kk) {
        const ek = [];
        for (let Ck = 0; Ck + 4 < kk.length; Ck += 5) {
          const Xk = [kk[Ck], kk[Ck + 1], kk[Ck + 2]];
          ek.push({
            key: Xk.join(","),
            pos: Xk,
            status: HX[kk[Ck + 3]],
            kind: xe[kk[Ck + 4]]
          })
        }
        this.markers = ek, this.keys = new Set(ek.map((kk => {
          let {
            key: ek
          } = kk;
          return ek
        }))), this.notify()
      }
      covers(kk) {
        return this.keys.has(kk)
      }
      get() {
        return this.markers
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      bind(kk) {
        let ek = this.refs.get(kk);
        return ek || (ek = ek => {
          const Ck = this.elements.get(kk);
          var Xk, Sk;
          Ck && (null === (Xk = this.onElement) || void 0 === Xk || Xk.call(this, Ck, !1));
          ek ? (this.elements.set(kk, ek), null === (Sk = this.onElement) || void 0 === Sk || Sk.call(this, ek, !0)) : (this.elements.delete(kk), this.refs.delete(kk))
        }, this.refs.set(kk, ek)), ek
      }
      onAfterRender(kk, ek, Ck) {
        for (const Xk of this.markers) {
          const Sk = this.elements.get(Xk.key);
          if (!Sk) continue;
          const Tk = (0, md.d)(Sk, kk, ek, Xk.pos, 1.05, 24);
          Tk && Ck.add(Tk, Sk, .45, !0)
        }
      }
      notify() {
        for (const kk of this.listeners) kk()
      }
    }
    const gd = {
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
    const Nd = (0, Xk.memo)((function(kk) {
        let {
          status: ek,
          kind: Ck,
          bindRef: Xk
        } = kk;
        const {
          t: Sk
        } = (0, KS.D)(), Tk = function(kk, ek) {
          var Ck;
          if ("noFuel" === kk) {
            var Xk, Sk;
            const kk = null === (Xk = le[ek]) || void 0 === Xk || null === (Sk = Xk.fuels) || void 0 === Sk ? void 0 : Sk.find((kk => me.includes(kk)));
            return null !== kk && void 0 !== kk ? kk : gd.noFuel
          }
          return void 0 !== (null === (Ck = le[ek]) || void 0 === Ck ? void 0 : Ck.cryoMade) ? "noOutlet" === kk ? "Fluid Pipe" : "noInput" === kk ? "Biomass" : gd[kk] : gd[kk]
        }(ek, Ck);
        return (0, Go.jsxs)("div", {
          className: VS()("Baf2StallMarker", ek),
          ref: Xk,
          hidden: !0,
          children: [Tk && (0, Go.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, Go.jsx)(JS.d, {
              itemName: Tk,
              amount: 0
            })
          }), (0, Go.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === ek ? "?" : "!"
          }), (0, Go.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: Sk(`buildAFactory2Game:stallTag_${ek}`)
          })]
        })
      })),
      Bd = (0, Xk.memo)((function(kk) {
        let {
          controller: ek
        } = kk;
        const [Ck, Sk] = (0, Xk.useState)((() => ek.get()));
        return (0, Xk.useEffect)((() => (Sk(ek.get()), ek.subscribe((() => {
          Sk(ek.get())
        })))), [ek]), (0, Go.jsx)("div", {
          className: "Baf2StallMarkers",
          children: Ck.map((kk => (0, Go.jsx)(Nd, {
            status: kk.status,
            kind: kk.kind,
            bindRef: ek.bind(kk.key)
          }, kk.key)))
        })
      })),
      Fd = TC.h + 150;
    class ku {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(kk, ek) {
        const Ck = ek - kk;
        null === this.offset || Ck < this.offset ? this.offset = Ck : this.offset = Math.min(Ck, this.offset + .02 * (ek - this.sampledAt)), this.sampledAt = ek
      }
      toLocal(kk) {
        var ek;
        return kk + (null !== (ek = this.offset) && void 0 !== ek ? ek : 0) + Fd
      }
    }
    var eu = Ck(66373);
    const Cu = 15 * Math.PI / 180,
      Xu = Math.SQRT2,
      Su = [4, 2];

    function ou(kk, ek) {
      const Ck = [1 / 0, 1 / 0, 1 / 0],
        Xk = [-1 / 0, -1 / 0, -1 / 0];
      for (const Gk of kk)
        for (let kk = 0; kk < 3; kk++) Ck[kk] = Math.min(Ck[kk], Gk[kk]), Xk[kk] = Math.max(Xk[kk], Gk[kk]);
      const Sk = (Ck[0] + Xk[0]) / 2,
        Tk = (Ck[1] + Xk[1]) / 2,
        wk = (Ck[2] + Xk[2]) / 2;
      let ik = 0;
      for (const Gk of kk) ik = Math.max(ik, Math.hypot(Gk[0] - Sk, Gk[1] - Tk, Gk[2] - wk));
      return {
        x: Sk,
        y: Tk,
        z: wk,
        r: ik + ek
      }
    }

    function Tu(kk, ek, Ck) {
      const Xk = ek.x - kk.x,
        Sk = ek.y - kk.y,
        Tk = ek.z - kk.z,
        wk = Math.sqrt(Xk * Xk + Sk * Sk + Tk * Tk);
      if (wk <= ek.r + 8) return 1;
      const ik = ek.r / wk,
        Gk = Math.sqrt(1 - ik * ik),
        Vk = Gk < -kk.cosHalf,
        Yk = (Xk * kk.dx + Sk * kk.dy + Tk * kk.dz) / wk;
      if (!Vk && Yk < kk.cosHalf * Gk - kk.sinHalf * ik) return 0;
      const dk = Ck * Xu * kk.frameMs * kk.pxPerBlock / (wk - ek.r);
      for (let uk = 0; uk < Su.length; uk++)
        if (dk * Su[uk] <= 1) return Su[uk];
      return 1
    }

    function wu(kk, ek) {
      return {
        name: kk,
        at: ek,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const iu = [0, 0, 0];

    function Gu(kk, ek, Ck) {
      let [, Xk, Sk, Tk, wk, ik] = ek;
      const Gk = TC.d * (null !== wk && void 0 !== wk ? wk : 1),
        Vk = [];
      for (let Kk = 0; Kk < Xk.length; Kk += 3) Vk.push([Xk[Kk] + .5, Xk[Kk + 1] + .65, Xk[Kk + 2] + .5]);
      const Yk = [];
      for (let Kk = 0; Kk < Vk.length - 1; Kk++) {
        const [kk, ek] = [Vk[Kk], Vk[Kk + 1]];
        Yk.push([(kk[0] + ek[0]) / 2, (kk[1] + ek[1]) / 2, (kk[2] + ek[2]) / 2])
      }
      const dk = Vk.slice(1, -1),
        uk = new Uint8Array(dk.length);
      for (const Kk of null !== ik && void 0 !== ik ? ik : []) uk[Kk >> 1] |= 1 & Kk ? 2 : 1;
      return {
        island: kk,
        length: dk.length,
        loop: Tk,
        cellsPerMs: Gk,
        edges: Yk,
        dL: dk,
        bounds: ou([...Yk, ...dk], .3),
        changed: !0,
        culled: !1,
        hide: uk,
        items: Sk.map((kk => {
          let [ek, Xk] = kk;
          return wu(ek, (0, TC.D)(ek, Xk, Ck, Gk).at)
        }))
      }
    }

    function Vu(kk, ek) {
      const {
        items: Ck
      } = kk;
      if (0 === Ck.length) return;
      const Xk = kk.length / kk.cellsPerMs,
        Sk = Math.floor((ek - Ck[0].at) / Xk) - 1;
      if (Sk > 0)
        for (const Tk of Ck) Tk.at += Sk * Xk
    }

    function Yu(kk, ek) {
      const Ck = Math.min(Math.floor(ek), kk.length - 1),
        Xk = kk.hide[Ck];
      return 0 !== Xk && 0 !== (Xk & (ek - Ck < .5 ? 1 : 2))
    }

    function du(kk, ek) {
      const Ck = Math.min(Math.floor(ek), kk.length - 1),
        Xk = ek - Ck,
        Sk = Xk < .5,
        Tk = Sk ? kk.edges[Ck] : kk.dL[Ck],
        wk = Sk ? kk.dL[Ck] : kk.edges[Ck + 1],
        ik = Sk ? 2 * Xk : 2 * Xk - 1;
      iu[0] = Tk[0] + (wk[0] - Tk[0]) * ik, iu[1] = Tk[1] + (wk[1] - Tk[1]) * ik, iu[2] = Tk[2] + (wk[2] - Tk[2]) * ik
    }
    const uu = Math.PI / 4;
    class Ku {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new ku, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.Nx = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(kk) {
        const ek = performance.now();
        this.clock.sample(kk.baf2BeltLinesAt, ek), this.queue(kk.baf2BeltLinesAt, kk, 0, null, null, 0), this.applyDue(ek)
      }
      onMoves(kk) {
        const ek = performance.now(),
          Ck = kk.baf2BeltMovesAt;
        this.clock.sample(Ck, ek);
        for (const [Xk, Sk, Tk, wk] of kk.baf2BeltMoveList) null === Sk ? this.queue(Ck - Tk, null, Xk, null, null, null !== wk && void 0 !== wk ? wk : 0) : this.queue(Ck - Tk, null, Xk, Sk, null !== wk && void 0 !== wk ? wk : null, 0);
        this.applyDue(ek)
      }
      start(kk) {
        this.pool = new eu.e(kk, {
          scale: .3,
          yaw: uu
        }, 64), this.Nx(), window.addEventListener("resize", this.Nx)
      }
      onAfterRender(kk) {
        const {
          pool: ek
        } = this;
        if (!ek) return;
        const Ck = performance.now(),
          Xk = Ck - this.lastRenderAt;
        this.lastRenderAt = Ck, Xk < 100 && (this.frameMs += .1 * (Xk - this.frameMs));
        const Sk = Ck + this.frameMs;
        this.applyDue(Sk);
        const Tk = kk.cameraPosition,
          wk = ek.follow(Tk);
        this.setView(kk, Tk);
        const ik = this.frame++;
        for (let Gk = 0; Gk < this.shown.length; Gk++) {
          const kk = this.shown[Gk],
            Ck = Tu(this.view, kk.bounds, kk.cellsPerMs),
            Xk = kk.culled && 0 !== Ck;
          if (kk.culled = 0 === Ck, !wk && !kk.changed && !Xk && (0 === Ck || (ik + Gk) % Ck !== 0)) continue;
          kk.changed = !1, kk.loop && (Vu(kk, Sk), (0, TC.v)(kk.items, kk.length, Sk, kk.cellsPerMs));
          let Tk = kk.length;
          for (let ik = 0; ik < kk.items.length; ik++) {
            const Ck = kk.items[ik],
              Xk = (0, TC.F)(Ck.at, Tk, Sk, kk.cellsPerMs);
            if (Tk = Xk - TC.m, Yu(kk, Xk)) {
              null === Ck.kind || Ck.hidden || (Ck.kind.hide(Ck.slot), Ck.hidden = !0);
              continue
            }
            let Gk = Ck.kind;
            if (null === Gk) {
              if (Gk = ek.kindOf(Ck.name), null === Gk) continue;
              Ck.kind = Gk, Ck.slot = Gk.take(), Ck.hidden = !0, Ck.drawn = NaN
            } else if (Xk === Ck.drawn && !Ck.hidden && !wk) continue;
            du(kk, Xk), Gk.write(Ck.slot, iu[0], iu[1], iu[2]), Ck.hidden = !1, Ck.drawn = Xk
          }
        }
        ek.commit()
      }
      dispose() {
        var kk;
        window.removeEventListener("resize", this.Nx), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (kk = this.pool) || void 0 === kk || kk.dispose(), this.pool = null
      }
      setView(kk, ek) {
        const {
          cameraDir: Ck,
          lastDir: Xk
        } = this, Sk = kk.cameraDirection;
        for (let Yk = 0; Yk < 3; Yk++) Xk[Yk] = Ck[Yk], Ck[Yk] = Sk[Yk];
        const Tk = Ck[0] * Xk[0] + Ck[1] * Xk[1] + Ck[2] * Xk[2],
          wk = Number.isNaN(Tk) ? 0 : Math.acos(Math.min(1, Math.max(-1, Tk))),
          {
            width: ik,
            height: Gk
          } = this,
          Vk = kk.tanHalfFovX;
        ! function(kk, ek, Ck, Xk, Sk, Tk, wk) {
          let ik = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          kk.x = ek[0], kk.y = ek[1], kk.z = ek[2], kk.dx = Ck[0], kk.dy = Ck[1], kk.dz = Ck[2];
          const Gk = Math.min(Math.PI, Math.atan(Math.sqrt(Xk * Xk + Sk * Sk)) + Cu + ik);
          kk.cosHalf = Math.cos(Gk), kk.sinHalf = Math.sin(Gk), kk.pxPerBlock = Tk / (2 * Sk), kk.frameMs = wk
        }(this.view, ek, Ck, Vk, Vk * Gk / ik, Gk * window.devicePixelRatio, this.frameMs, wk)
      }
      queue(kk, ek, Ck, Xk, Sk, Tk) {
        const wk = Math.max(this.clock.toLocal(kk), this.lastPendingAt);
        this.lastPendingAt = wk, this.pending.push({
          at: wk,
          lines: ek,
          line: Ck,
          name: Xk,
          pos: Sk,
          idx: Tk
        })
      }
      applyDue(kk) {
        const {
          pending: ek
        } = this;
        for (; this.pendingHead < ek.length && ek[this.pendingHead].at <= kk;) {
          const kk = ek[this.pendingHead++];
          if (kk.lines) this.applyLines(kk.lines, kk.at), kk.lines = null;
          else {
            const ek = this.lines.get(kk.line);
            ek && this.applyMove(ek, kk, kk.at)
          }
        }
        this.pendingHead === ek.length ? (ek.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > ek.length && (ek.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(kk, ek) {
        this.clearIsland(kk.baf2BeltIsland);
        for (const Ck of kk.baf2BeltLineList) this.lines.set(Ck[0], Gu(kk.baf2BeltIsland, Ck, ek));
        this.shown = [...this.lines.values()]
      }
      applyMove(kk, ek, Ck) {
        let {
          name: Xk,
          pos: Sk,
          idx: Tk
        } = ek;
        kk.changed = !0, kk.loop && (Vu(kk, Ck), (0, TC.v)(kk.items, kk.length, Ck, kk.cellsPerMs)), null !== Xk && null !== Sk ? (0, TC.z)(kk.items, kk.length, wu(Xk, Ck), Sk, Ck, kk.cellsPerMs) : null !== Xk ? kk.items.push(wu(Xk, Ck)) : kk.items.length > Tk && this.release((0, TC.I)(kk.items, kk.length, Ck, kk.cellsPerMs, Tk))
      }
      clearIsland(kk) {
        for (const [ek, Ck] of this.lines)
          if (Ck.island === kk) {
            for (const kk of Ck.items) this.release(kk);
            this.lines.delete(ek)
          }
      }
      release(kk) {
        null !== kk.kind && (kk.kind.release(kk.slot), kk.kind = null, kk.slot = -1, kk.hidden = !0, kk.drawn = NaN)
      }
    }
    var Qu = Ck(43062),
      Ju = Ck(66382);

    function Pu(kk) {
      let {
        depth: ek,
        store: Ck,
        t: Sk
      } = kk;
      const Tk = function(kk) {
        const [ek, Ck] = (0, Xk.useState)(kk.lastPlayerY());
        return (0, zG.h)(lS, Ck), (0, Xk.useEffect)((() => {
          Ck(kk.lastPlayerY())
        }), [kk]), ek
      }(Ck);
      if (null === Tk) return null;
      const [wk, ik] = ek, Gk = Tk > wk ? wk : null !== ik && Tk < ik ? ik : null, Vk = {
        y: To(Tk),
        target: null === Gk ? "" : To(Gk)
      };
      return (0, Go.jsx)("span", {
        className: VS()("Baf2QuestDepth", {
          Reached: null === Gk
        }),
        children: Sk(`${sG}${null===Gk?"questDepthReached":"questDepth"}`, Vk)
      })
    }

    function xu(kk) {
      let {
        also: ek,
        view: Ck,
        t: Xk
      } = kk;
      return (0, Go.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, Go.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, Go.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Go.jsx)("strong", {
            children: Xk(`${sG}questAlsoDownHere`)
          }), (0, Go.jsx)("span", {
            className: "Baf2QuestChips",
            children: ek.map((kk => {
              let [ek, Sk, Tk, wk] = kk;
              return (0, Go.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": Xk(`${sG}questAlsoItem`, {
                  item: tG(Xk, Ck.itemNames[ek], ek),
                  have: String(Sk),
                  need: String(Tk)
                }),
                children: [(0, Go.jsx)(vG, {
                  item: ek
                }), (0, Go.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${Sk}/${Tk}`
                }), null !== wk && (0, Go.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: Xk(`${sG}questAlsoDepth`, {
                    y: To(wk)
                  })
                })]
              }, ek)
            }))
          })]
        })]
      })
    }

    function cu(kk) {
      const ek = kk.firstElementChild,
        Ck = ek ? ek.scrollHeight - ek.clientHeight : 0;
      return kk.getBoundingClientRect().height + Math.max(0, Ck)
    }

    function Au(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ek.every((ek => ek.bottom <= kk))) return kk;
      let Xk = 0;
      for (const {
          bottom: Sk
        }
        of ek) {
        if (Sk > kk + Ck || Sk <= Xk) continue;
        ek.some((kk => kk.top < Sk - .5 && kk.bottom > Sk + .5)) || (Xk = Sk)
      }
      return Xk > 0 ? Xk : kk
    }

    function yu(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
      const Ck = kk.getBoundingClientRect().top,
        Xk = [],
        Sk = document.createTreeWalker(ek, NodeFilter.SHOW_TEXT),
        Tk = document.createRange(),
        wk = kk => {
          kk.height > 0 && Xk.push({
            top: kk.top - Ck,
            bottom: kk.bottom - Ck
          })
        };
      for (let Vk = Sk.nextNode(); Vk; Vk = Sk.nextNode()) {
        var ik, Gk;
        if (null !== (ik = Vk.textContent) && void 0 !== ik && ik.trim() && (null === (Gk = Vk.parentElement) || void 0 === Gk || !Gk.closest(".Baf2QuestStepMark"))) {
          Tk.selectNodeContents(Vk);
          for (const kk of Tk.getClientRects()) wk(kk)
        }
      }
      for (const Vk of ek.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) wk(Vk.getBoundingClientRect());
      return Xk
    }
    var Uu = Ck(7059),
      Ru = Ck(7606);

    function lu(kk) {
      let {
        expanded: ek,
        inventoryOpen: Ck,
        children: Sk
      } = kk;
      const Tk = (0, Xk.useRef)(null);
      return (0, Xk.useEffect)((() => {
        const kk = Tk.current,
          Xk = null === kk || void 0 === kk ? void 0 : kk.closest(".RightElements"),
          Sk = null === kk || void 0 === kk ? void 0 : kk.firstElementChild;
        if (!kk || !Xk || !Sk) return;
        const wk = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          ik = `${wk}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, Ju.d)(ik, [Xk, Sk], (() => {
          const Tk = [...document.querySelectorAll(wk)];
          if (0 === Tk.length && !(0, Ru.h)()) return;
          const ik = Xk.getBoundingClientRect(),
            Gk = 0 === Tk.length ? ik.top : Math.max(...Tk.map((kk => kk.getBoundingClientRect().bottom))),
            Vk = Ck ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Vk) {
            const ek = parseFloat(getComputedStyle(Sk).marginLeft) + parseFloat(getComputedStyle(Sk).marginRight),
              Ck = ik.right - Vk.getBoundingClientRect().right - 8 - ek;
            kk.style.setProperty("--baf2-quest-room", `${Ck}px`), kk.classList.toggle("NoRoom", Ck < 150)
          } else kk.style.removeProperty("--baf2-quest-room"), kk.classList.remove("NoRoom");
          const Yk = Gk - ik.top + 8,
            dk = function(kk, ek, Ck) {
              const Xk = ek.getBoundingClientRect(),
                Sk = kk.getBoundingClientRect(),
                Tk = (0, Uu.o)(Sk.left, Sk.right, Xk.top + Ck);
              if (null !== Tk && Tk < Xk.bottom) return Tk - Xk.top;
              return Xk.height - (parseFloat(getComputedStyle(ek).paddingBottom) || 0)
            }(kk, Xk, Yk) - 8,
            uk = window.innerHeight / 2 - ik.top;
          kk.classList.remove("Tight");
          const Kk = cu(Sk),
            {
              top: Qk,
              maxHeight: Jk
            } = function(kk, ek, Ck, Xk, Sk) {
              const Tk = Math.min(Ck, Math.max(0, ek - kk)),
                wk = Sk ? kk : Math.max(kk, Math.min(Xk - Tk / 2, ek - Tk));
              return {
                top: wk,
                maxHeight: Math.max(0, ek - wk)
              }
            }(Yk, dk, Kk, uk, (0, io.c)());
          let Pk = Jk;
          if (!ek && Kk > Jk) {
            Pk = Kk <= Jk + 8 ? Kk : Au(Jk, yu(Sk), 8);
            const ek = Sk.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (ek && yu(Sk, ek).some((kk => kk.bottom > Pk))) {
              kk.classList.add("Tight");
              const ek = cu(Sk);
              Pk = ek <= Jk + 8 ? ek : Au(Jk, yu(Sk), 8)
            }
          }
          kk.style.top = `${Qk}px`, kk.style.maxHeight = `${Pk}px`
        }))
      }), [Ck, ek]), (0, Go.jsx)("div", {
        ref: Tk,
        className: VS()("Baf2QuestHud", {
          Expanded: ek
        }),
        children: Sk
      })
    }

    function pu(kk) {
      let {
        amount: ek,
        t: Ck
      } = kk;
      return (0, Go.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, Go.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, Go.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: Ck(`${sG}questStepsDone`, {
            amount: String(ek)
          })
        })]
      })
    }

    function nu(kk) {
      let {
        pulse: ek
      } = kk;
      return 0 === ek ? null : (0, Go.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, ek)
    }

    function fu(kk) {
      var ek;
      let {
        store: Ck
      } = kk;
      const Sk = (0, zG.i)(RS, Ck.get()),
        [Tk, wk] = (0, Xk.useState)(!1),
        {
          t: ik
        } = (0, KS.D)(),
        Gk = (0, io.e)(),
        Vk = (0, wS.m)(),
        Yk = "inventory" === (0, iS.x)(Vk),
        dk = Vk.length > 0 && !Yk;
      if (! function(kk) {
          return null !== kk.name || null !== kk.side
        }(Sk) || dk || "off" === Sk.tutorial) return null;
      const uk = qS(Sk.rows),
        Kk = uk.filter((kk => kk.done)).length,
        Qk = function(kk, ek) {
          const Ck = MS(kk);
          let Xk = 0;
          return kk.filter(((kk, Sk) => !!kk.justFinished || !(kk.done || Sk < Ck || Xk > ek) && (Xk++, !0)))
        }(Sk.rows, Gk ? 0 : 2),
        Jk = Gk ? Qk : function(kk, ek) {
          const Ck = ek.filter((kk => !kk.justFinished));
          if (Ck.length < 2) return [...ek];
          const Xk = kk.indexOf(Ck[0]),
            Sk = kk.indexOf(Ck[Ck.length - 1]),
            Tk = new Set(qS(kk));
          return kk.filter(((kk, Ck) => ek.includes(kk) || kk.done && Tk.has(kk) && Ck > Xk && Ck < Sk))
        }(Sk.rows, Qk),
        Pk = Tk ? Sk.rows : Jk,
        xk = Tk || Gk ? [] : function(kk, ek) {
          const Ck = new Array(ek.length + 1).fill(0),
            Xk = new Set(qS(kk));
          let Sk = 0;
          for (const Tk of kk) Sk < ek.length && Tk === ek[Sk] ? Sk++ : Tk.done && Xk.has(Tk) && Ck[Sk]++;
          return Ck
        }(Sk.rows, Jk),
        ck = Tk || Jk.length < Sk.rows.length || null !== Sk.reward,
        Ak = aS(Sk),
        yk = Ak ? ik(`${sG}questLineComplete`) : Sk.tier ? gG(ik, Sk.tier) : ik(`${sG}currentQuest`),
        Uk = function(kk) {
          var ek, Ck;
          if (aS(kk)) return null;
          const Xk = null === (ek = kk.chapters) || void 0 === ek ? void 0 : ek.find((ek => {
            let [Ck] = ek;
            return Ck === kk.tier
          }));
          if (!Xk) return null;
          const Sk = Xk[1].filter((kk => !kk[4]));
          if (0 === Sk.length) return null;
          const Tk = null === (Ck = kk.name) || void 0 === Ck ? void 0 : Ck[0],
            wk = kk => Sk.findIndex((ek => ek[0] === Tk && (!kk || !ek[3]))),
            ik = wk(!0),
            Gk = ik >= 0 ? ik : wk(!1);
          if (Gk >= 0) return [Gk + 1, Sk.length];
          const Vk = Sk.filter((kk => kk[3])).length;
          return [Math.min(Vk + 1, Sk.length), Sk.length]
        }(Sk);
      return (0, Go.jsx)(Qu.f, {
        placement: "topRight",
        children: (0, Go.jsx)(lu, {
          expanded: Tk,
          inventoryOpen: Yk,
          children: (0, Go.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: IG,
            children: [null !== Sk.name && (0, Go.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, Go.jsx)(nu, {
                pulse: Sk.pulse
              }), (0, Go.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, Go.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [yk, Uk && (0, Go.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": ik(`${sG}questPlaceLabel`, {
                      n: String(Uk[0]),
                      total: String(Uk[1])
                    }),
                    children: ik(`${sG}questPlace`, {
                      n: String(Uk[0]),
                      total: String(Uk[1])
                    })
                  }), Sk.tier && Sk.core && !Ak && (0, Go.jsx)(NG, {
                    core: Sk.core,
                    t: ik
                  })]
                })
              }), (0, Go.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: ik(`${sG}${Sk.name[0]}`, WG(Sk.name[1]))
              }), (uk.length > 1 || ck) && (0, Go.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [uk.length > 1 && (0, Go.jsx)(BG, {
                  rows: uk,
                  t: ik
                }), ck && (0, Go.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Tk,
                  onClick: () => {
                    wk(!Tk)
                  },
                  children: [(0, Go.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: ik(`${sG}questStepsToggle`, {
                      done: String(Kk),
                      total: String(uk.length)
                    })
                  }), (0, Go.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Tk ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, Go.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Pk.map(((kk, ek) => {
                  var Tk;
                  const wk = kk.current && Sk.depth;
                  return (0, Go.jsxs)(Xk.Fragment, {
                    children: [(null !== (Tk = xk[ek]) && void 0 !== Tk ? Tk : 0) > 0 && (0, Go.jsx)(pu, {
                      amount: xk[ek],
                      t: ik
                    }), (0, Go.jsx)(FG, {
                      row: kk,
                      view: Sk,
                      t: ik,
                      extra: wk && (0, Go.jsx)(Pu, {
                        depth: wk,
                        store: Ck,
                        t: ik
                      })
                    })]
                  }, kk.id)
                })), (null !== (ek = xk[Pk.length]) && void 0 !== ek ? ek : 0) > 0 && (0, Go.jsx)(pu, {
                  amount: xk[Pk.length],
                  t: ik
                }), Sk.also.length > 0 && (0, Go.jsx)(xu, {
                  also: Sk.also,
                  view: Sk,
                  t: ik
                })]
              }), Tk && Sk.reward && (0, Go.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [ik(`${sG}questReward`), (0, Go.jsx)(vG, {
                  item: Sk.reward
                }), tG(ik, Sk.itemNames[Sk.reward], Sk.reward)]
              })]
            }), Sk.side && (0, Go.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [fS(Sk, Date.now()) && (0, Go.jsx)(nu, {
                pulse: Sk.sideCameUpAt
              }), (0, Go.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: ik(`${sG}questSide`)
              }), (0, Go.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: ik(`${sG}${Sk.side.name[0]}`, WG(Sk.side.name[1]))
              }), (0, Go.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, Go.jsx)(FG, {
                  row: Sk.side.row,
                  view: Sk,
                  t: ik
                })
              })]
            })]
          })
        })
      })
    }
    const Zu = "baf2ToastView";
    class au {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = kk, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: kk,
          holdMs: ek
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const kk = this.dropCovered();
          kk && this.show(kk.message, kk.holdMs)
        }), 250));
        const Ck = this.dropCovered();
        null !== Ck && (Ck.holdMs > 0 || "baf2ToastCelebrate" === Ck.message.baf2ToastStyle) && "baf2ToastCelebrate" !== kk.baf2ToastStyle && this.show(Ck.message, Ck.holdMs);
        const Xk = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== kk.baf2ToastStyle && Xk > 0) return this.pending = {
          message: kk,
          holdMs: ek
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const kk = this.pending;
          this.pending = null, kk && this.present(kk.message, kk.holdMs)
        }), Xk));
        this.present(kk, ek)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(kk, ek) {
        this.clearTimers(), this.pending = null;
        const Ck = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: kk.baf2ToastText,
          style: kk.baf2ToastStyle,
          swapped: Ck,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === kk.baf2ToastStyle ? 1500 : ek), this.Xd();
        const Xk = Math.min(8e3, Math.max(1e3, kk.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), Xk)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Xd(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Xd()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const kk = this.covering;
        return this.covering = null, kk
      }
      Xd() {
        AS.k.Xd(Zu, this.view, !0)
      }
    }
    var qu = Ck(83),
      bu = Ck(2002);
    const ru = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function Mu(kk) {
      let {
        store: ek
      } = kk;
      const Ck = (0, zG.i)(Zu, ek.get()),
        Xk = null !== (0, wS.u)(),
        Sk = Ck && (0, Go.jsxs)("div", {
          className: VS()("Baf2Toast", ru[Ck.style], {
            Swapped: Ck.swapped,
            Leaving: Ck.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === Ck.style && (0, Go.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, Go.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, Go.jsx)(PS.c, {
              text: Ck.text
            })
          })]
        }, Ck.id);
      return Xk ? (0, qu.createPortal)((0, Go.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Sk
      }), (0, bu.d)()) : (0, Go.jsx)(Qu.f, {
        children: Sk
      })
    }
    const ju = "baf2AreaView";
    class Lu {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(kk, ek) {
        ek && function(kk) {
          return "home" === kk.baf2AreaPlace && void 0 !== kk.baf2AreaNameText
        }(kk) ? this.held = kk : this.show(kk)
      }
      release() {
        const kk = this.held;
        null !== kk && this.show(kk)
      }
      show(kk) {
        this.clearTimer(), this.held = null;
        const ek = void 0 === kk.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: kk,
          ms: ek
        }, this.Xd(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Xd()
        }), ek)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Xd() {
        AS.k.Xd(ju, this.view, !0)
      }
    }

    function zu(kk) {
      var ek;
      let {
        store: Ck
      } = kk;
      const {
        t: Xk
      } = (0, KS.D)(), Sk = (0, zG.i)(ju, Ck.get());
      if (!Sk) return null;
      const {
        area: Tk
      } = Sk, wk = Tk.baf2AreaResetMinutes;
      return (0, Go.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Tk.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Sk.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Go.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Tk.baf2AreaHeading && (0, Go.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: Xk(Tk.baf2AreaHeading)
        }), (0, Go.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (ek = Tk.baf2AreaNameText) && void 0 !== ek ? ek : Xk(Tk.baf2AreaName)
        }), Tk.baf2AreaNote && (0, Go.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: Xk(Tk.baf2AreaNote)
        }), void 0 !== wk && (0, Go.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: Xk("buildAFactory2Game:areaWildsReset", {
            time: wo(Xk, 60 * wk)
          })
        })]
      }, Sk.id)
    }
    const hu = "baf2GearGauge";
    class Du {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      jd(kk) {
        var ek;
        if (this.clearLinger(), null === kk.gearPowerKind) return void this.set(null);
        const Ck = "jetpack" === kk.gearPowerKind && (Xk = kk.gearChargeState, Sk = kk.gearCharge, "flying" === Xk || "charging" === Xk || "outOfCharge" === Xk || "ceiling" === Xk || "offPlot" === Xk || "noPower" === Xk && Sk <= 0);
        var Xk, Sk;
        const Tk = !0 === (null === (ek = this.view) || void 0 === ek ? void 0 : ek.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          wk = Ck || "jetpack" === kk.gearPowerKind && Tk;
        this.set({
          gauge: kk,
          jetShown: wk
        }), wk && !Ck && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(kk) {
        this.view = kk, AS.k.Xd(hu, kk, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const Eu = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function su(kk) {
      let {
        store: ek
      } = kk;
      const Ck = (0, zG.i)(hu, ek.get());
      return Ck ? "jetpack" === Ck.gauge.gearPowerKind ? (0, Go.jsx)(Iu, {
        view: Ck
      }) : (0, Go.jsx)(tu, {
        gauge: Ck.gauge
      }) : null
    }

    function Iu(kk) {
      let {
        view: ek
      } = kk;
      const {
        t: Ck
      } = (0, KS.D)(), {
        gauge: Xk
      } = ek, Sk = Xk.gearChargeMax > 0 ? Math.max(0, Math.min(1, Xk.gearCharge / Xk.gearChargeMax)) : 0, Tk = Eu[Xk.gearChargeState], wk = Tk ? Ck(Tk) : null;
      return (0, Go.jsxs)("div", {
        className: VS()("Baf2JetArc", {
          Shown: ek.jetShown,
          Low: Sk < .2,
          Warm: Sk >= .2 && Sk < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - Sk)
        },
        "aria-hidden": !ek.jetShown,
        children: [(0, Go.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, Go.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: Wu,
            pathLength: 100
          }), (0, Go.jsx)("path", {
            className: "Baf2JetArcFill",
            d: Wu,
            pathLength: 100
          })]
        }), (0, Go.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * Sk), "%"]
        }), wk && (0, Go.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: wk
        })]
      })
    }

    function tu(kk) {
      let {
        gauge: ek
      } = kk;
      const {
        t: Ck
      } = (0, KS.D)(), Xk = function(kk, ek) {
        switch (ek.gearPowerKind) {
          case "skyPack":
            return kk("buildAFactory2Game:gearSkyPack", {
              charge: ek.gearCharge,
              max: ek.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return kk("buildAFactory2Game:gearIslandDraw", {
              power: oe(ek.gearIslandPower),
              cost: oe(ek.gearCostPerUse)
            });
          case "barrier":
            return kk("buildAFactory2Game:gearBarrier", {
              shield: Math.round(ek.gearCharge),
              max: ek.gearChargeMax,
              power: oe(ek.gearIslandPower)
            });
          default:
            return null
        }
      }(Ck, ek);
      return null === Xk ? null : (0, Go.jsx)(Qu.f, {
        children: (0, Go.jsx)("div", {
          className: VS()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === ek.gearChargeState || "outOfCharge" === ek.gearChargeState
          }),
          role: "status",
          children: Xk
        })
      })
    }
    const Wu = (() => {
      const kk = kk => {
        const ek = kk * Math.PI / 180;
        return `${(40*Math.cos(ek)).toFixed(2)} ${(40*Math.sin(ek)).toFixed(2)}`
      };
      return `M ${kk(160)} A 40 40 0 1 1 ${kk(380)}`
    })();
    class Hu {
      constructor(kk) {
        this.onElement = kk, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      jd(kk) {
        let ek = kk.baf2LabelsReset || kk.baf2LabelsIsland !== this.island;
        ek && (this.labels.clear(), this.island = kk.baf2LabelsIsland);
        for (const [Ck, Xk, Sk, Tk, wk] of kk.baf2LabelsList) {
          const kk = `${Ck},${Xk},${Sk}`,
            ik = this.labels.get(kk);
          null === Tk ? ek = this.labels.delete(kk) || ek : ik && ik.item === Tk && (ik.count === wk || ik.count >= 0 && wk >= 0) ? ik.count !== wk && (ik.count = wk, this.writeCount(kk, wk)) : (this.labels.set(kk, {
            key: kk,
            pos: [Ck, Xk, Sk],
            item: Tk,
            count: wk
          }), this.writeCount(kk, wk), ek = !0)
        }
        if (this.changes++, ek) {
          this.snapshot = [...this.labels.values()];
          for (const kk of this.listeners) kk()
        }
      }
      bindCount(kk) {
        const ek = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${kk}`;
        let Ck = this.countRefs.get(ek);
        return Ck || (Ck = Ck => {
          var Xk, Sk;
          Ck ? (this.countElements.set(ek, Ck), this.writeCount(kk, null !== (Xk = null === (Sk = this.labels.get(kk)) || void 0 === Sk ? void 0 : Sk.count) && void 0 !== Xk ? Xk : -1)) : (this.countElements.delete(ek), this.countRefs.delete(ek))
        }, this.countRefs.set(ek, Ck)), Ck
      }
      setCountWords(kk) {
        this.countWords = kk;
        for (const [ek, Ck] of this.labels) this.writePart(`words|${ek}`, kk(Ck.count), Ck.count)
      }
      writeCount(kk, ek) {
        this.writePart(`bare|${kk}`, oo(ek), ek), this.countElements.has(`words|${kk}`) && this.writePart(`words|${kk}`, this.countWords(ek), ek)
      }
      writePart(kk, ek, Ck) {
        const Xk = this.countElements.get(kk);
        if (!Xk || Ck < 0) return;
        const Sk = Xk.firstChild;
        Sk && 3 === Sk.nodeType && !Sk.nextSibling ? Sk.nodeValue !== ek && (Sk.nodeValue = ek) : Xk.textContent !== ek && (Xk.textContent = ek)
      }
      list() {
        return this.snapshot
      }
      at(kk) {
        return this.labels.get(`${kk[0]},${kk[1]},${kk[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      bind(kk) {
        let ek = this.refs.get(kk);
        return ek || (ek = ek => {
          const Ck = this.elements.get(kk);
          var Xk, Sk;
          Ck && (null === (Xk = this.onElement) || void 0 === Xk || Xk.call(this, Ck, !1));
          ek ? (this.elements.set(kk, ek), null === (Sk = this.onElement) || void 0 === Sk || Sk.call(this, ek, !0)) : (this.elements.delete(kk), this.refs.delete(kk))
        }, this.refs.set(kk, ek)), ek
      }
      onAfterRender(kk, ek, Ck, Xk) {
        for (const Sk of this.snapshot) {
          const Tk = this.elements.get(Sk.key);
          if (!Tk) continue;
          if (Xk(Sk.key)) {
            (0, sd.g)(Tk, !0);
            continue
          }
          const wk = (0, md.d)(Tk, kk, ek, Sk.pos, 1.1, 24);
          wk && Ck.add(wk, Tk, 0, !1)
        }
      }
    }
    const vu = (0, Xk.memo)((function(kk) {
        let {
          item: ek
        } = kk;
        return (0, Go.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, Go.jsx)(JS.d, {
            itemName: ek,
            amount: 0
          })
        })
      })),
      mu = (0, Xk.memo)((function(kk) {
        let {
          label: ek,
          bindRef: Ck,
          countRef: Xk,
          wordsRef: Sk
        } = kk;
        return (0, Go.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: Ck,
          hidden: !0,
          children: [(0, Go.jsx)(vu, {
            item: ek.item
          }), ek.count >= 0 && (0, Go.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, Go.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: Sk
            }), (0, Go.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: Xk
            })]
          })]
        })
      })),
      Ou = (0, Xk.memo)((function(kk) {
        let {
          store: ek
        } = kk;
        const {
          t: Ck
        } = (0, KS.D)(), [Sk, Tk] = (0, Xk.useState)((() => ek.list()));
        return (0, Xk.useEffect)((() => (Tk(ek.list()), ek.subscribe((() => {
          Tk(ek.list())
        })))), [ek]), (0, Xk.useEffect)((() => {
          ek.setCountWords((kk => Ck("buildAFactory2Game:labelSiloCount", {
            count: oo(kk)
          })))
        }), [ek, Ck]), (0, Go.jsx)("div", {
          className: "Baf2IslandLabels",
          children: Sk.map((kk => -2 === kk.count ? null : (0, Go.jsx)(mu, {
            label: kk,
            bindRef: ek.bind(kk.key),
            countRef: ek.bindCount(kk.key),
            wordsRef: ek.bindCount(kk.key, "words")
          }, kk.key)))
        })
      })),
      gu = {
        read: () => !0,
        write: () => {}
      };

    function Nu(kk) {
      return `${kk[0]},${kk[1]},${kk[2]}`
    }

    function Bu(kk) {
      let [ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk, uk] = kk;
      const Kk = void 0 === dk || void 0 === uk ? function(kk) {
        return [Math.floor((kk - 1) / 2), 0]
      }(Tk) : [dk, uk];
      return {
        kind: 0 === Gk ? "reactor" : "battery",
        box: rC([ek, Ck, Xk], Sk, Tk, wk, ik, Kk),
        formed: 1 === Vk,
        level: Yk
      }
    }
    class Fu {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gu;
        this.guideSetting = kk, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = kk.read()
      }
      jd(kk) {
        var ek;
        const Ck = new Map;
        for (const Xk of kk.baf2RxPlanList) {
          const kk = Bu(Xk);
          Ck.set(Nu(kk.box.ctrl), kk)
        }
        this.plans = Ck, this.layouts = new Map((null !== (ek = kk.baf2RxLayouts) && void 0 !== ek ? ek : []).map((kk => {
          let [ek, Ck, Xk, Sk] = kk;
          return [Nu([ek, Ck, Xk]), Sk]
        }))), this.predicted.clear(), kk.baf2RxFormedAt && (this.formed = {
          ctrl: kk.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const Xk of [...this.startersOff]) {
          const kk = Ck.get(Xk);
          kk && !kk.formed || this.startersOff.delete(Xk)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((kk => this.planByKey(kk)))
      }
      planAt(kk) {
        return this.planByKey(Nu(kk))
      }
      predictSize(kk, ek) {
        this.predicted.set(Nu(kk), ek), this.changed()
      }
      unpredict(kk) {
        this.predicted.delete(Nu(kk)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(kk) {
        var ek;
        const Ck = Nu(kk);
        return this.predicted.has(Ck) ? null : null !== (ek = this.layouts.get(Ck)) && void 0 !== ek ? ek : null
      }
      showsStarter(kk) {
        return !this.startersOff.has(Nu(kk))
      }
      setStarter(kk, ek) {
        const Ck = Nu(kk);
        ek ? this.startersOff.delete(Ck) : this.startersOff.add(Ck), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(kk) {
        this.guide = kk, this.guideSetting.write(kk), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(kk) {
        const ek = this.plans.get(kk);
        if (!ek) return null;
        const Ck = this.predicted.get(kk);
        return Ck ? {
          ...ek,
          box: jC(ek.box, ek.kind, Ck[0], Ck[1], Ck[2])
        } : ek
      }
      changed() {
        this.version++;
        for (const kk of this.listeners) kk()
      }
    }
    var kK = Ck(900),
      eK = Ck(66154);

    function CK(kk, ek) {
      const Ck = kk.w - 2,
        Xk = kk.d - 2;
      return 1 === function(kk, ek, Ck, Xk) {
        const [Sk, Tk, wk] = kk;
        if (Number(Sk <= 2) + Number(Tk <= 2) + Number(wk <= 2) >= 2) return function(kk, ek, Ck) {
          return (kk + ek + Ck) % 2 === 0 ? 1 : 3
        }(ek, Ck, Xk);
        const [ik, Gk] = Sk >= Tk && Sk >= wk ? [Ck, Xk] : Tk >= wk ? [ek, Xk] : [ek, Ck];
        return ik % 2 === 0 && Gk % 2 === 0 ? 1 : 3
      }([Ck, kk.h - 2, Xk], ek % Ck, Math.floor(ek / (Ck * Xk)), Math.floor(ek / Ck) % Xk) ? "rod" : "channel"
    }

    function XK(kk, ek, Ck) {
      if ("reactor" !== kk.kind || kk.formed || !ek) return !1;
      const Xk = hC(kk.box);
      for (let Sk = 0; Sk < Xk; Sk++) {
        const kk = Ck(Sk);
        if (null !== kk && AC(kk)) return !1
      }
      return !0
    }

    function SK(kk, ek, Ck, Xk, Sk) {
      var Tk;
      let wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const ik = WC(kk.box, ek),
        Gk = OC(kk.kind, ik, Ck);
      if ("wrong" === Gk || "blocked" === Gk) return "wrong";
      if (!Sk) return null;
      if ("inside" === ik && "reactor" === kk.kind && "Air" === yC(Ck)) {
        if (null !== wk) {
          var Vk;
          const Ck = jY[LY(wk, HC(kk.box, ek))];
          return Ck && null !== (Vk = wi(Ck)) && void 0 !== Vk ? Vk : null
        }
        if (Xk) return CK(kk.box, HC(kk.box, ek))
      }
      if ("missing" !== Gk) return null;
      const Yk = gC(kk.kind, ik);
      return null === Yk ? null : null !== (Tk = wi(Yk)) && void 0 !== Tk ? Tk : null
    }
    const oK = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function TK(kk, ek, Ck) {
      const Xk = Ck => {
        const Xk = ek(IC(kk.box, Ck));
        return null !== Xk && function(kk, ek) {
          return "reactor" !== kk.kind || ek !== EC(kk.box) && "inside" !== WC(kk.box, ek)
        }(kk, Ck) && "ok" !== OC(kk.kind, WC(kk.box, Ck), Xk)
      };
      if (Ck) {
        const Tk = tC(kk.box, [Math.floor(Ck[0]), Math.floor(Ck[1]), Math.floor(Ck[2])]);
        if (Tk >= 0 && (Xk(Tk) || (Sk = Tk, "reactor" === kk.kind && "inside" === WC(kk.box, Sk) && "Air" === ek(IC(kk.box, Sk))))) return Tk
      }
      var Sk;
      const Tk = hC(kk.box);
      for (let wk = 0; wk < Tk; wk++)
        if (Xk(wk)) return wk;
      return -1
    }

    function wK(kk, ek) {
      return Math.floor(ek / (kk.w * kk.d))
    }

    function iK(kk, ek, Ck) {
      return Ck >= 0 && wK(kk, ek) > wK(kk, Ck)
    }

    function GK(kk, ek) {
      return ek >= 0 && kk.h >= 3 && wK(kk, ek) === kk.h - 1
    }

    function VK(kk) {
      const ek = yC(kk);
      return ek === GC || "Collider" === ek || "Laser" === ek || ek.startsWith("_Collider ")
    }

    function YK(kk, ek, Ck, Xk) {
      if (Xk(kk)) return null;
      if (!oK.every((ek => {
          let [Xk, Sk, Tk] = ek;
          const wk = Ck([kk[0] + Xk, kk[1] + Sk, kk[2] + Tk]);
          return null !== wk && !ZC("reactor", wk) && "reactor" !== UC(wk)
        }))) return null;
      const Sk = aC("reactor").min,
        Tk = rC([kk[0], kk[1], kk[2]], function(kk, ek) {
          const Ck = ek[0] - (kk[0] + .5),
            Xk = ek[2] - (kk[2] + .5);
          return Math.abs(Ck) >= Math.abs(Xk) ? Ck >= 0 ? 2 : 4 : Xk >= 0 ? 1 : 3
        }(kk, ek), Sk, Sk, Sk, MC("reactor", Sk)),
        wk = EC(Tk);
      let ik = !0;
      for (let Gk = 0; Gk < hC(Tk) && ik; Gk++) {
        if (Gk === wk) continue;
        const kk = IC(Tk, Gk),
          ek = Ck(kk);
        ik = !Xk(kk) && (null === ek || !VK(ek))
      }
      return {
        box: Tk,
        fits: ik
      }
    }
    const dK = Ti,
      uK = "baf2Goal",
      KK = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      QK = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      JK = .4;

    function PK(kk, ek) {
      let [Ck, Xk, Sk] = kk;
      const Tk = (0, eK.u)([Ck - .02, Xk - .02, Sk - .02], [Ck + 1.02, Xk + 1.02, Sk + 1.02], .07);
      return ek && (Tk.push([
        [Ck + .5, Xk + 1 + .7, Sk + .5],
        [.08, 1.4, .08]
      ]), Tk.push([
        [Ck + .5, Xk + 1 + 1.4 + .2, Sk + .5],
        [JK, JK, JK]
      ])), Tk
    }

    function xK(kk, ek) {
      let [Ck, Xk, Sk] = ek;
      return kk.isBlockInLoadedChunk(Ck, Xk, Sk) ? kk.blockIdToBlockName(kk.getBlockId(Ck, Xk, Sk)) : null
    }
    let cK = null;
    const AK = new Set;
    let yK = null;

    function UK(kk) {
      cK = kk;
      for (const ek of AK) ek(kk)
    }
    class RK {
      constructor(kk) {
        var ek;
        this.plans = kk, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (ek = kk => {
          var ek, Ck;
          this.setGoal(null !== (ek = null === kk || void 0 === kk ? void 0 : kk.goal) && void 0 !== ek ? ek : null, null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.startsBattery) && void 0 !== Ck && Ck)
        }, yK ??= [AS.k.subscribe("setDirectionArrow", (kk => {
          let {
            id: ek,
            position: Ck,
            text: Xk
          } = kk;
          ek === uK && UK({
            goal: [Math.floor(Ck[0]), Math.floor(Ck[1]), Math.floor(Ck[2])],
            startsBattery: JSON.stringify(null !== Xk && void 0 !== Xk ? Xk : null).includes("arrowStartBattery")
          })
        })), AS.k.subscribe("clearDirectionArrow", (kk => {
          let {
            id: ek
          } = kk;
          null !== ek && ek !== uK || UK(null)
        }))], AK.add(ek), ek(cK), () => {
          AK.delete(ek)
        })
      }
      onAfterRender(kk, ek) {
        const Ck = performance.now();
        if (this.cues.length > 0) {
          const ek = .55 + .45 * Math.sin(Ck / 1100 * Math.PI * 2);
          for (const Ck of this.cues) kk.setGameMesh(Ck, {
            visibility: ek
          })
        }
        if (Ck - this.lastCheckMs < 150) return;
        this.lastCheckMs = Ck;
        const Xk = this.plans.all().filter((kk => {
            const [Ck, Xk, Sk] = kk.box.ctrl;
            return (!kk.formed || null !== this.plans.layoutOf(kk.box.ctrl)) && (Ck - ek[0]) ** 2 + (Xk - ek[1]) ** 2 + (Sk - ek[2]) ** 2 <= 2304
          })),
          Sk = function(kk, ek) {
            const Ck = kK.k.Jd,
              Xk = new Map;
            for (const Tk of ek) {
              const ek = IC(Tk.box, 0),
                wk = IC(Tk.box, hC(Tk.box) - 1),
                ik = [Math.min(ek[0], wk[0]), Math.min(ek[1], wk[1]), Math.min(ek[2], wk[2])].map((kk => Math.floor(kk / Ck))),
                Gk = [Math.max(ek[0], wk[0]), Math.max(ek[1], wk[1]), Math.max(ek[2], wk[2])].map((kk => Math.floor(kk / Ck)));
              for (let Ck = ik[0]; Ck <= Gk[0]; Ck++)
                for (let ek = ik[1]; ek <= Gk[1]; ek++)
                  for (let Tk = ik[2]; Tk <= Gk[2]; Tk++) {
                    var Sk;
                    Xk.set(`${Ck},${ek},${Tk}`, null !== (Sk = kk.getChunkVersion(Ck, ek, Tk)) && void 0 !== Sk ? Sk : -1)
                  }
            }
            return Xk
          }(kk, Xk);
        this.plans.getVersion() === this.storeVersion && (function(kk, ek) {
          if (kk.size !== ek.size) return !1;
          for (const [Ck, Xk] of kk)
            if (ek.get(Ck) !== Xk) return !1;
          return !0
        }(Sk, this.chunkVersions) || Ck - this.lastRescanMs < 600) || (this.lastRescanMs = Ck, this.storeVersion = this.plans.getVersion(), this.chunkVersions = Sk, this.redraw(kk, Xk))
      }
      dispose(kk) {
        this.unwatch(), cK = null, this.clearMeshes(kk), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(kk, ek) {
        var Ck;
        (null === kk || void 0 === kk ? void 0 : kk.join()) === (null === (Ck = this.goal) || void 0 === Ck ? void 0 : Ck.join()) && ek === this.startsBattery || (this.goal = kk, this.startsBattery = ek, this.storeVersion = -1)
      }
      redraw(kk, ek) {
        const Ck = ek => xK(kk, ek),
          Xk = new Map,
          Sk = [],
          Tk = this.plans.guideOn();
        for (const Vk of ek) {
          const kk = Tk && XK(Vk, this.plans.showsStarter(Vk.box.ctrl), (kk => Ck(IC(Vk.box, kk)))),
            ek = "reactor" === Vk.kind ? this.plans.layoutOf(Vk.box.ctrl) : null,
            wk = Tk && !Vk.formed ? TK(Vk, Ck, this.goal) : -1;
          wk >= 0 && Sk.push([IC(Vk.box, wk), GK(Vk.box, wk)]);
          const ik = hC(Vk.box);
          for (let Sk = 0; Sk < ik; Sk++) {
            const ik = IC(Vk.box, Sk),
              Gk = Ck(ik),
              Yk = null === Gk ? null : SK(Vk, Sk, Gk, kk, Tk, ek);
            if (null !== Yk) {
              const kk = "wrong" !== Yk && iK(Vk.box, Sk, wk),
                ek = kk ? `${Yk}Dim` : Yk;
              let Ck = Xk.get(ek);
              Ck || (Ck = {
                draw: {
                  ghost: Yk,
                  dim: kk
                },
                list: []
              }, Xk.set(ek, Ck)), Ck.list.push(ik)
            }
          }
        }
        if (Tk && this.startsBattery && this.goal) {
          const [kk, ek, Sk] = this.goal, Tk = [];
          for (const [Xk, wk, ik] of KK) {
            const Gk = [kk + Xk, ek + wk, Sk + ik];
            "Air" === Ck(Gk) && Tk.push(Gk)
          }
          if (Tk.length > 0) {
            var wk;
            const kk = null !== (wk = Xk.get("cell")) && void 0 !== wk ? wk : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            kk.list.push(...Tk), Xk.set("cell", kk)
          }
        }
        const ik = [...Xk.keys()].sort(),
          Gk = [...ik.map((kk => `${kk}:${Xk.get(kk).list.join(";")}`)), `cue:${Sk.join(";")}`].join("|");
        if (Gk !== this.shownKey) {
          this.shownKey = Gk, this.clearMeshes(kk);
          for (const ek of ik) {
            const {
              draw: Ck,
              list: Sk
            } = Xk.get(ek);
            this.meshes.push(this.build(kk, Ck, Sk))
          }
          for (const [ek, Ck] of Sk) this.cues.push((0, eK.m)(kk, PK(ek, Ck), QK))
        }
      }
      build(kk, ek, Ck) {
        let {
          ghost: Xk,
          dim: Sk
        } = ek;
        const {
          size: Tk,
          colour: wk,
          alpha: ik
        } = dK[Xk], Gk = Ck[0], Vk = [], Yk = [];
        for (const [dk, uk, Kk] of Ck)(0, eK.j)(Vk, Yk, [dk - Gk[0] + .5, uk - Gk[1] + .5, Kk - Gk[2] + .5], [Tk, Tk, Tk]);
        return kk.createGameMesh({
          positions: Vk,
          indices: Yk
        }, {
          rgb: wk,
          alpha: ik * (Sk ? .3 : 1)
        }, Gk)
      }
      clearMeshes(kk) {
        for (const ek of [...this.meshes, ...this.cues]) kk.disposeGameMesh(ek);
        this.meshes = [], this.cues = []
      }
    }
    const lK = [.56, .83, 1],
      pK = [1, .3, .25];
    class nK {
      constructor(kk) {
        this.plans = kk, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(kk, ek, Ck) {
        var Xk;
        const Sk = performance.now();
        if (Sk - this.lastCheckMs < 150) return;
        this.lastCheckMs = Sk;
        const Tk = ek => xK(kk, ek),
          wk = null === (Xk = kk.zW(ek)) || void 0 === Xk ? void 0 : Xk.name,
          ik = wk && "Reactor Frame" === yC(wk) ? kk.getTargetedBlock() : null,
          Gk = ik ? [ik.iL[0], ik.iL[1], ik.iL[2]] : null,
          Vk = null !== Gk && "Air" === Tk(Gk) && Gk.every(((kk, ek) => Math.abs(kk + .5 - Ck[ek]) <= 8)) ? YK(Gk, Ck, Tk, (kk => this.inPlan(kk))) : null,
          Yk = Vk ? `${Vk.box.ctrl.join()}|${Vk.box.rot}|${Vk.fits}` : "";
        Yk !== this.shownKey && this.show(kk, Yk, Vk)
      }
      dispose(kk) {
        this.clear(kk), this.shownKey = ""
      }
      inPlan(kk) {
        return this.plans.all().some((ek => tC(ek.box, kk) >= 0))
      }
      show(kk, ek, Ck) {
        if (this.clear(kk), this.shownKey = ek, !Ck) return;
        const {
          box: Xk,
          fits: Sk
        } = Ck, Tk = Sk ? lK : pK, {
          lo: wk,
          hi: ik
        } = ui(Xk);
        this.meshes.push((0, eK.m)(kk, (0, eK.u)(wk, ik, .05), {
          rgb: Tk,
          alpha: 1
        }));
        const Gk = [],
          Vk = IC(Xk, 0)[1];
        for (let Yk = 0; Yk < Xk.w * Xk.d; Yk++) {
          const [kk, , ek] = IC(Xk, Yk);
          Gk.push([
            [kk + .5, Vk + .02 + .01, ek + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, eK.m)(kk, Gk, {
          rgb: Tk,
          alpha: .25
        }))
      }
      clear(kk) {
        for (const ek of this.meshes) kk.disposeGameMesh(ek);
        this.meshes = []
      }
    }
    const fK = "buildAFactory2Game:";

    function ZK(kk, ek, Ck) {
      const Xk = kk => {
          const [Ck, Xk, Sk] = kk.box.ctrl;
          return Ck === ek[0] && Xk === ek[1] && Sk === ek[2]
        },
        Sk = kk.find((kk => Xk(kk) || tC(kk.box, ek) >= 0));
      if (!Sk) return null;
      const Tk = function(kk, ek, Ck) {
        const {
          w: Xk,
          h: Sk,
          d: Tk
        } = kk.box, wk = "reactor" === kk.kind ? `${fK}rxTitle` : `${fK}batTitle`;
        if (kk.formed) return {
          key: `${fK}lookPlanFormed`,
          kindKey: wk,
          w: Xk,
          h: Sk,
          d: Tk,
          count: 0
        };
        let ik = 0,
          Gk = 0;
        for (let Yk = 0; Yk < hC(kk.box); Yk++) {
          const ek = Ck(IC(kk.box, Yk)),
            Xk = null === ek ? "ok" : OC(kk.kind, WC(kk.box, Yk), ek);
          ik += "missing" === Xk ? 1 : 0, Gk += "wrong" === Xk || "blocked" === Xk ? 1 : 0
        }
        const Vk = function(kk, ek, Ck) {
          if (ek < 0 || null === Ck) return;
          const Xk = WC(kk.box, ek),
            Sk = OC(kk.kind, Xk, Ck);
          return "blocked" === Sk ? `${fK}lookWhy_blocked` : "wrong" === Sk ? "ctrl" === Xk ? `${fK}lookWhy_ctrl` : `${fK}lookWhy_reactor_${Xk}` : void 0
        }(kk, tC(kk.box, ek), Ck([ek[0], ek[1], ek[2]]));
        if (ik > 0) return {
          key: `${fK}lookPlanToBuild`,
          kindKey: wk,
          w: Xk,
          h: Sk,
          d: Tk,
          count: ik,
          why: Vk
        };
        if (Gk > 0) return {
          key: `${fK}lookPlanTakeOut`,
          kindKey: wk,
          w: Xk,
          h: Sk,
          d: Tk,
          count: Gk,
          why: Vk
        };
        return {
          key: "reactor" === kk.kind ? `${fK}lookPlanNoRods` : `${fK}lookPlanDone`,
          kindKey: wk,
          w: Xk,
          h: Sk,
          d: Tk,
          count: 0
        }
      }(Sk, ek, Ck);
      return "reactor" === Sk.kind && Xk(Sk) ? {
        ...Tk,
        ctrl: !0
      } : Tk
    }

    function aK(kk, ek) {
      return kk === ek || null !== kk && null !== ek && kk.key === ek.key && kk.kindKey === ek.kindKey && kk.w === ek.w && kk.h === ek.h && kk.d === ek.d && kk.count === ek.count && kk.why === ek.why && kk.ctrl === ek.ctrl
    }

    function qK() {
      return performance.now()
    }
    class bK {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qK;
        this.now = kk, this.sentAt = void 0, this.sentAt = kk()
      }
      answered() {
        return this.age() > US.c
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class rK {
      constructor() {
        this.echoes = []
      }
      add(kk) {
        this.echoes = this.echoes.filter((kk => !kk.answered())), this.echoes.push(kk)
      }
      answered() {
        var kk, ek;
        return null === (kk = null === (ek = this.echoes.at(-1)) || void 0 === ek ? void 0 : ek.answered()) || void 0 === kk || kk
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((kk => kk.answered()))
      }
      age() {
        var kk, ek;
        return null !== (kk = null === (ek = this.echoes.at(-1)) || void 0 === ek ? void 0 : ek.age()) && void 0 !== kk ? kk : null
      }
      clear() {
        this.echoes = []
      }
    }
    class MK {
      constructor(kk) {
        this.send = kk, this.value = null, this.sent = null, this.echoes = new rK, this.down = !1, this.timer = null
      }
      shown(kk) {
        return null === this.value ? kk : this.down || this.value !== this.sent ? this.value : kk === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), kk) : this.value
      }
      pendingFor(kk) {
        return null !== this.value && this.value === this.sent && kk !== this.value ? this.echoes.age() : null
      }
      assume(kk, ek) {
        this.disarm(), this.down = !1, this.value = kk, this.sent = kk, this.echoes.clear(), this.echoes.add(ek)
      }
      press() {
        this.down = !0
      }
      drag(kk) {
        this.value = kk, this.arm(this.down ? 1e3 : 400)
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
      arm(kk) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), kk)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class jK {
      constructor() {
        this.pending = new Map
      }
      set(kk, ek, Ck) {
        var Xk;
        const Sk = null !== (Xk = this.pending.get(kk)) && void 0 !== Xk ? Xk : {
          on: ek,
          echoes: new rK
        };
        Sk.on = ek, Sk.echoes.add(Ck), this.pending.set(kk, Sk)
      }
      shown(kk) {
        let ek = kk;
        for (const [Ck, {
            on: Xk,
            echoes: Sk
          }] of this.pending) 0 !== (kk & Ck) === Xk && Sk.agreeCounts() || Sk.answered() ? this.pending.delete(Ck) : ek = Xk ? ek | Ck : ek & ~Ck;
        return ek
      }
      pendingMask() {
        let kk = 0;
        for (const ek of this.pending.keys()) kk |= ek;
        return kk
      }
      pendingFor(kk) {
        let ek = null;
        for (const [Xk, {
            on: Sk,
            echoes: Tk
          }] of this.pending) {
          if (void 0 !== kk && 0 !== (kk & Xk) === Sk) continue;
          const wk = Tk.age();
          var Ck;
          if (null !== wk) ek = Math.max(null !== (Ck = ek) && void 0 !== Ck ? Ck : 0, wk)
        }
        return ek
      }
      clear() {
        this.pending.clear()
      }
    }
    class LK {
      constructor() {
        this.dims = null, this.echoes = new rK, this.unmet = null
      }
      shown(kk) {
        var ek;
        return this.dims && (zK(this.dims, kk) && this.echoes.agreeCounts() || this.echoes.answered()) && (zK(this.dims, kk) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (ek = this.dims) && void 0 !== ek ? ek : kk
      }
      takeUnmet() {
        const kk = this.unmet;
        return this.unmet = null, kk
      }
      set(kk, ek) {
        this.dims = kk, this.echoes.add(ek)
      }
      pendingFor(kk) {
        return null === this.dims || kk && zK(this.dims, kk) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function zK(kk, ek) {
      return kk[0] === ek[0] && kk[1] === ek[1] && kk[2] === ek[2]
    }
    class hK {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qK;
        this.now = kk, this.taps = new Map
      }
      tap(kk, ek, Ck) {
        return !this.busy(kk) && (this.taps.set(kk, {
          at: this.now(),
          done: ek
        }), Ck(), !0)
      }
      settle(kk) {
        for (const [ek, Ck] of [...this.taps]) Ck.done(kk) && this.taps.delete(ek)
      }
      busy(kk) {
        const ek = this.taps.get(kk);
        return !!ek && (!(this.now() - ek.at >= US.c) || (this.taps.delete(kk), !1))
      }
      busyIds() {
        const kk = new Set;
        for (const ek of [...this.taps.keys()]) this.busy(ek) && kk.add(ek);
        return kk
      }
      clear() {
        this.taps.clear()
      }
    }

    function DK() {
      return performance.now()
    }

    function EK(kk) {
      const ek = kk.baf2RxNeed.map((kk => {
        let [ek, Ck] = kk;
        return [ek, Ck]
      }));
      return JSON.stringify([kk.baf2RxFormed, ek, kk.baf2RxBad, kk.baf2RxCells])
    }

    function sK(kk, ek) {
      const Ck = 0 !== (ek & Mk),
        Xk = 0 !== (kk.baf2RxFlags & Mk);
      return !Ck || Xk || "running" !== kk.baf2RxState && "idle" !== kk.baf2RxState ? !Ck && Xk && "scram" === kk.baf2RxState && kk.baf2RxFuel > 0 ? "idle" : kk.baf2RxState : "scram"
    }

    function IK(kk) {
      return JSON.stringify([kk.baf2BatFormed, kk.baf2BatNeed, kk.baf2BatBad])
    }

    function tK(kk) {
      return kk.join(",")
    }
    class WK {
      constructor() {
        this.listeners = new Set
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      notify() {
        for (const kk of this.listeners) kk()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class HK {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(kk, ek) {
        this.lastAt = kk, this.lastUntil = kk + ek
      }
      answered(kk) {
        return this.lastAt >= kk || kk < this.lastUntil
      }
    }
    class vK {
      constructor(kk, ek) {
        this.send = kk, this.now = ek, this.hold = new LK, this.picked = null, this.notTaken = null
      }
      shown(kk) {
        const ek = this.hold.shown(kk);
        if (this.hold.takeUnmet() && this.picked) {
          var Ck;
          const {
            plans: ek,
            ctrl: Xk,
            at: Sk
          } = this.picked;
          this.picked = null, ek.unpredict(Xk), null === (Ck = this.notTaken) || void 0 === Ck || Ck.call(this, kk, Sk)
        }
        return ek
      }
      pendingFor(kk) {
        return this.hold.pendingFor(kk)
      }
      nK(kk, ek, Ck) {
        kk.predictSize(ek, Ck), this.picked = {
          plans: kk,
          ctrl: ek,
          at: this.now()
        }, this.send(rk(ek, "plan", ...Ck)), this.hold.set(Ck, new bK(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class mK {
      constructor(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DK;
        this.plans = kk, this.readInterior = ek, this.sendRequest = Ck, this.now = Xk, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new jK, this.throttle = void 0, this.oneShots = void 0, this.listeners = new WK, this.redraw = null, this.size = new vK(Ck, Xk), this.oneShots = new hK(Xk), this.throttle = new MK((kk => this.sendEchoed("throttle", kk)))
      }
      set(kk) {
        !kk.baf2RxOpen && this.raw && tK(this.raw.baf2RxAt) === tK(kk.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(kk), this.Xd(kk)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(kk) {
        this.size.notTaken = kk
      }
      resize(kk) {
        this.raw && (this.size.nK(this.plans, this.raw.baf2RxAt, kk), this.Xd(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const kk = this.raw.baf2RxAt;
        this.plans.setStarter(kk, !this.plans.showsStarter(kk)), this.Xd(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Xd(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Xd(this.raw)
      }
      send(kk) {
        if (this.raw) {
          for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
          this.sendRequest(rk(this.raw.baf2RxAt, kk, ...Ck))
        }
      }
      tap(kk, ek) {
        this.raw && this.oneShots.tap(kk, function(kk, ek) {
          if ("start" === kk) return kk => 0 === (kk.baf2RxFlags & Mk);
          if ("odConfirm" === kk) return kk => 0 !== (kk.baf2RxFlags & jk);
          const Ck = EK(ek);
          return kk => EK(kk) !== Ck
        }(kk, this.raw), ek) && ("start" === kk && (this.startedAt = this.now()), this.Xd(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(Mk, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(kk, ek) {
        if (!this.raw) return;
        const Ck = kk === Mk ? this.sendEchoed(ek ? "scram" : "start") : this.sendEchoed("od", ek ? 1 : 0);
        this.flags.set(kk, ek, Ck), ek && kk === Mk && this.throttle.assume(0, Ck), this.Xd(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(kk) {
        this.throttle.drag(kk), this.raw && this.Xd(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Xd(this.raw)
      }
      subscribe(kk) {
        return this.listeners.subscribe(kk)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(kk) {
        for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
        return this.sendRequest(rk(this.raw.baf2RxAt, kk, ...Ck)), new bK(this.now)
      }
      Xd(kk) {
        var ek;
        this.raw = kk;
        const Ck = this.flags.shown(kk.baf2RxFlags),
          Xk = {
            ...kk,
            baf2RxFlags: Ck,
            baf2RxTarget: this.throttle.shown(kk.baf2RxTarget),
            baf2RxState: sK(kk, Ck)
          },
          Sk = this.size.shown(Xk.baf2RxDims),
          Tk = this.throttle.pendingFor(),
          wk = [this.throttle.pendingFor(kk.baf2RxTarget), this.flags.pendingFor(kk.baf2RxFlags), this.size.pendingFor(kk.baf2RxDims)].some((kk => null !== kk)),
          ik = this.oneShots.busyIds(),
          Gk = Xk.baf2RxAt;
        let Vk, Yk, dk = null,
          uk = [Math.max(0, Sk[0] - 2), Math.max(0, Sk[1] - 2), Math.max(0, Sk[2] - 2)];
        if (Xk.baf2RxFormed) {
          const [kk, ek, Ck] = Xk.baf2RxDims;
          uk = [Math.max(0, kk - 2), Math.max(0, ek - 2), Math.max(0, Ck - 2)], Vk = Array.from(Xk.baf2RxCells, Number), Yk = `${uk.join(",")}:${Xk.baf2RxCells}`
        } else {
          var Kk;
          const kk = null === (Kk = this.plans.planAt(Gk)) || void 0 === Kk ? void 0 : Kk.box,
            ek = kk ? jC(kk, "reactor", ...Sk) : rC(Gk, 1, ...Sk, MC("reactor", Sk[0])),
            Ck = this.readInterior(ek);
          dk = jw(uk, Ck), Vk = Ck, Yk = `${uk.join(",")}:${Ck.join("")}`
        }(null === (ek = this.looksOf) || void 0 === ek ? void 0 : ek.key) !== Yk && (this.looksOf = {
          key: Yk,
          looks: sw(uk, Vk)
        }), this.view = {
          status: Xk,
          dims: Sk,
          plan: dk,
          inner: uk,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(Gk),
          odConfirmed: this.odConfirmed || 0 !== (Xk.baf2RxFlags & sk),
          guide: this.plans.guideOn(),
          throttlePending: null !== Tk,
          pendingFlags: this.flags.pendingMask(),
          busy: ik,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (wk || ik.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Xd(this.raw)
        }), 250))
      }
    }
    class OK {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DK;
        this.plans = kk, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new WK, this.redraw = null, this.size = new vK(ek, Ck), this.oneShots = new hK(Ck)
      }
      set(kk) {
        !kk.baf2BatOpen && this.view && tK(this.view.status.baf2BatAt) === tK(kk.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(kk), this.Xd(kk)
      }
      tap(kk, ek) {
        if (!this.view) return;
        const Ck = IK(this.view.status);
        this.oneShots.tap(kk, (kk => IK(kk) !== Ck), ek) && this.Xd(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(kk) {
        this.size.notTaken = kk
      }
      resize(kk) {
        this.view && (this.size.nK(this.plans, this.view.status.baf2BatAt, kk), this.Xd(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Xd(this.view.status)
      }
      subscribe(kk) {
        return this.listeners.subscribe(kk)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Xd(kk) {
        const ek = this.size.shown(kk.baf2BatDims),
          Ck = this.oneShots.busyIds();
        this.view = {
          status: kk,
          dims: ek,
          capacity: Ci(ek, kk.baf2BatDims) ? kk.baf2BatCapacity : Ww(...ek),
          guide: this.plans.guideOn(),
          busy: Ck
        }, this.listeners.notify(), Ck.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Xd(this.view.status)
        }), 250))
      }
    }
    const gK = "buildAFactory2Game:";

    function NK() {
      var kk;
      const ek = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!ek) return null;
      const Ck = ek.querySelector(".ExitButton");
      return function(kk, ek) {
        const Ck = ek ? ek.left - 8 : kk.right;
        return {
          left: kk.left,
          top: kk.top,
          width: Math.max(0, Ck - kk.left),
          height: kk.height
        }
      }(ek.getBoundingClientRect(), null !== (kk = null === Ck || void 0 === Ck ? void 0 : Ck.getBoundingClientRect()) && void 0 !== kk ? kk : null)
    }
    const BK = (0, Xk.memo)((function(kk) {
      let {
        store: ek
      } = kk;
      const {
        t: Ck
      } = (0, KS.D)(), [Sk, Tk] = (0, Xk.useState)((() => ek.get())), [wk, ik] = (0, Xk.useState)((() => performance.now()));
      (0, Xk.useEffect)((() => (Tk(ek.get()), ek.subscribe((() => {
        Tk(ek.get()), ik(performance.now())
      })))), [ek]);
      const {
        alarm: Gk,
        boomAt: Vk
      } = Sk, Yk = null !== Gk && null !== Gk.secs, [dk, uk] = (0, Xk.useState)(null);
      (0, Xk.useEffect)((() => {
        if (!Yk) return;
        uk(NK());
        const kk = setInterval((() => {
          ik(performance.now()), uk(NK())
        }), 250);
        return () => {
          clearInterval(kk)
        }
      }), [Yk]);
      const [Kk, Qk] = (0, Xk.useState)(!1);
      return (0, Xk.useEffect)((() => {
        if (Vk === -1 / 0) return;
        Qk(!0);
        const kk = setTimeout((() => {
          Qk(!1)
        }), 1300);
        return () => {
          clearTimeout(kk)
        }
      }), [Vk]), (0, Go.jsxs)(Go.Fragment, {
        children: [null !== Gk && (0, Go.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: Ck(Gk.hot ? `${gK}rxAlarmSiren` : `${gK}rxAlarmDamaged`, {
            amount: String(Gk.damage)
          })
        }), null !== Gk && null !== Gk.secs && (0, Go.jsx)("div", {
          className: dk ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== dk && void 0 !== dk ? dk : void 0,
          "aria-live": "assertive",
          children: Ck(`${gK}rxAlarmCountdown`, {
            amount: String((Jk = Gk.secs, Pk = wk - Gk.receivedAt, Math.max(1, Math.ceil(Jk - Pk / 1e3))))
          })
        }), Kk && (0, Go.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Jk, Pk
    }));
    class FK {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      jd(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Ck = kk.baf2RxAlarmAt.join(",");
        let Xk = this.snapshot.boomAt;
        if (kk.baf2RxAlarmBoom) this.byReactor.delete(Ck), Xk = ek;
        else if (kk.baf2RxAlarmDamage <= 0) this.byReactor.delete(Ck);
        else {
          var Sk;
          this.byReactor.set(Ck, {
            damage: kk.baf2RxAlarmDamage,
            secs: null !== (Sk = kk.baf2RxAlarmSecs) && void 0 !== Sk ? Sk : null,
            hot: !0 === kk.baf2RxAlarmHot,
            receivedAt: ek
          })
        }
        this.Xd(Xk)
      }
      retain(kk) {
        let ek = !1;
        for (const Ck of [...this.byReactor.keys()]) kk.has(Ck) || (this.byReactor.delete(Ck), ek = !0);
        ek && this.Xd(this.snapshot.boomAt)
      }
      has(kk) {
        return this.byReactor.has(kk)
      }
      get() {
        return this.snapshot
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Xd(kk) {
        let ek = null;
        for (const Ck of this.byReactor.values())(!ek || Ck.damage > ek.damage) && (ek = Ck);
        this.snapshot = {
          alarm: ek,
          boomAt: kk
        };
        for (const Ck of this.listeners) Ck()
      }
    }
    const kQ = {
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

    function eQ(kk) {
      return [kk[0], kk[1], kk[2]]
    }

    function CQ(kk) {
      return `${kk[0]},${kk[1]},${kk[2]}`
    }
    class XQ {
      constructor(kk) {
        if (this.plans = kk, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var kk;
            return {
              active: this.glows.flatMap((kk => {
                let {
                  record: ek
                } = kk;
                return ek ? [ek] : []
              })),
              log: [...null !== (kk = this.devLog) && void 0 !== kk ? kk : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var kk;
        return null !== (kk = this.devLog) && void 0 !== kk ? kk : []
      }
      check(kk, ek, Ck) {
        const Xk = new Set(ek.map((kk => CQ(kk.box.ctrl))));
        for (const wk of function(kk, ek) {
            const Ck = [],
              Xk = new Map(kk);
            kk.clear();
            for (const Sk of ek) {
              const ek = Nu(Sk.box.ctrl),
                Tk = Sk.formed ? Sk.level : 0;
              kk.set(ek, Tk), Tk > 0 && 0 === Xk.get(ek) && Ck.push(Sk)
            }
            return Ck
          }(this.levels, this.plans.all())) Xk.has(CQ(wk.box.ctrl)) && this.show(kk, wk, "on", Ck);
        const Sk = this.plans.lastFormed();
        if (null === Sk || Sk.receivedAt <= this.flashedAt) return null;
        this.flashedAt = Sk.receivedAt;
        const Tk = function(kk, ek) {
          var Ck;
          const Xk = Nu(kk);
          return null !== (Ck = ek.find((kk => Nu(kk.box.ctrl) === Xk))) && void 0 !== Ck ? Ck : null
        }(Sk.ctrl, ek);
        return Tk && this.show(kk, Tk, "formed", Ck), Tk
      }
      fade(kk, ek) {
        0 !== this.glows.length && (this.glows = this.glows.filter((Ck => {
          let {
            mesh: Xk,
            glow: Sk,
            startMs: Tk,
            record: wk
          } = Ck;
          const ik = (ek - Tk) / kQ[Sk].ms;
          return ik >= 1 ? (kk.disposeGameMesh(Xk), wk && (wk.endMs = ek), !1) : (kk.setGameMesh(Xk, {
            visibility: "formed" === Sk ? 1 - ik : Math.sin(Math.PI * ik)
          }), !0)
        })))
      }
      dispose(kk) {
        for (const {
            mesh: Ck
          }
          of this.glows) kk.disposeGameMesh(Ck);
        this.glows = [], this.levels.clear();
        const ek = "undefined" !== typeof window ? window : null;
        (null === ek || void 0 === ek ? void 0 : ek.baf2Glows) === this.devAccessor && delete ek.baf2Glows
      }
      show(kk, ek, Ck, Xk) {
        const {
          lo: Sk,
          hi: Tk
        } = ui(ek.box);
        let wk = null;
        this.devLog && (wk = {
          glow: Ck,
          ctrl: eQ(ek.box.ctrl),
          lo: eQ(Sk),
          hi: eQ(Tk),
          startMs: Xk,
          endMs: null
        }, this.devLog.push(wk), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(kk, Ck, (0, eK.u)(Sk, Tk, kQ[Ck].thick)),
          glow: Ck,
          startMs: Xk,
          record: wk
        })
      }
      build(kk, ek, Ck) {
        const Xk = (0, eK.m)(kk, Ck, {
          rgb: kQ[ek].colour,
          alpha: 1
        });
        return kk.setGameMesh(Xk, {
          visibility: 0
        }), Xk
      }
    }
    const SQ = 1 / .6,
      oQ = {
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
        blendMode: Qw.c.Standard,
        soft: !0
      },
      TQ = {
        ...oQ,
        size: [.25, .4],
        count: 2
      };

    function wQ(kk) {
      return {
        colours: [kk, kk],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Qw.c.Add,
        soft: !1
      }
    }
    const iQ = wQ([150, 225, 255]),
      GQ = wQ([185, 145, 255]),
      VQ = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function YQ(kk) {
      const ek = le[kk];
      return null === ek.fuelSlot || Oe(ek) ? VQ.includes(kk) ? GQ : iQ : oQ
    }
    const dQ = {
        kind: "smokePuff"
      },
      uQ = [.2, .025, .2];

    function KQ(kk, ek) {
      const [
        [Ck, Xk, Sk],
        [Tk, wk, ik]
      ] = kk.colours;
      return {
        texture: kk.soft ? dQ : "square_particle",
        capacity: ek,
        minLifeTime: kk.life[0] / SQ,
        maxLifeTime: kk.life[1] / SQ,
        minEmitPower: kk.power[0] * SQ,
        maxEmitPower: kk.power[1] * SQ,
        minSize: kk.size[0],
        maxSize: kk.size[1],
        emitRate: 0,
        gravity: [0, kk.lift * SQ * SQ, 0],
        dir1: [-kk.spread, 1, -kk.spread],
        dir2: [kk.spread, 1, kk.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Ck, Xk, Sk, kk.alpha],
          maxColor: [Tk, wk, ik, kk.alpha]
        }, {
          timeFraction: 1,
          minColor: [Ck, Xk, Sk, 0],
          maxColor: [Tk, wk, ik, 0]
        }],
        blendMode: kk.blendMode
      }
    }
    class QQ {
      constructor(kk) {
        this.fixed = kk, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(kk, ek, Ck) {
        var Xk;
        if (Ck === this.lastFrame) return !1;
        this.lastFrame = Ck;
        const Sk = this.at;
        Sk[0] = ek[0] + .5, Sk[1] = ek[1] + 1.025, Sk[2] = ek[2] + .5;
        const Tk = null !== (Xk = this.fixed) && void 0 !== Xk ? Xk : ik() ? TQ : oQ;
        let wk = this.particles.get(Tk);
        return wk || (wk = kk.createParticles(function(kk) {
          return KQ(kk, Math.ceil(12 * kk.count * kk.life[1]) + kk.count)
        }(Tk), {
          pos: Sk,
          half: uQ
        }), this.particles.set(Tk, wk)), wk.moveTo(Sk), wk.emit(Tk.count), !0
      }
      dispose() {
        for (const kk of this.particles.values()) kk.stop();
        this.particles.clear()
      }
    }
    class JQ {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(kk) {
        this.indexed = !0;
        for (const ek of xe) {
          const Ck = YQ(ek);
          for (let Xk = 1; Xk <= 4; Xk++) {
            const Sk = kk.blockNameToBlockId(`${ek}|meta|rot${Xk}|Running`, !0);
            if (null === Sk) continue;
            let Tk = this.pufferIndexByStyle.get(Ck);
            void 0 === Tk && (Tk = this.pufferList.push(new QQ(Ck === oQ ? null : Ck)) - 1, this.pufferIndexByStyle.set(Ck, Tk)), this.pufferIndexById[Sk] = Tk + 1
          }
        }
      }
      onAfterRender(kk, ek) {
        this.indexed || this.index(kk);
        const Ck = performance.now(),
          Xk = 0 === this.lastMs ? 0 : Math.min(Ck - this.lastMs, 250) / 1e3;
        this.lastMs = Ck, this.frame++, kk.particlesEnabled() ? (this.scan(kk, ek), this.puff(kk, Xk)) : this.sources = []
      }
      dispose() {
        for (const kk of this.pufferList) kk.dispose();
        this.sources = [], this.found = []
      }
      scan(kk, ek) {
        0 === this.scanRow && (this.origin = [Math.floor(ek[0]) - 12, Math.floor(ek[1]) - 6, Math.floor(ek[2]) - 12]);
        const Ck = Math.min(this.scanRow + 16, 325),
          [Xk, Sk, Tk] = this.origin,
          wk = this.hits;
        wk.length = 0;
        for (let ik = this.scanRow; ik < Ck; ik++) {
          const ek = Xk + ik % 25,
            Ck = Sk + Math.floor(ik / 25);
          kk.scanBlocks(ek, Ck, Tk, ek + 1, Ck + 1, Tk + 25, this.pufferIndexById, wk)
        }
        for (let ik = 0; ik < wk.length; ik += 4) {
          const kk = wk[ik + 3];
          this.found.push({
            pos: [wk[ik], wk[ik + 1], wk[ik + 2]],
            Ei: kk,
            puffer: this.pufferList[this.pufferIndexById[kk] - 1]
          })
        }
        this.scanRow = Ck, 325 === Ck && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(kk, ek) {
        const Ck = this.sources.length;
        if (0 !== Ck) {
          this.budget = Math.min(this.budget + Math.min(Ck / 1.2, 12) * ek, 2);
          for (let ek = 0; ek < Ck && this.budget >= 1; ek++) {
            const ek = this.sources[this.cursor % Ck];
            this.cursor = (this.cursor + 1) % Ck, kk.getBlockId(ek.pos[0], ek.pos[1], ek.pos[2]) === ek.Ei && (ek.puffer.puff(kk, ek.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const PQ = {
        ...wQ([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      xQ = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function cQ(kk) {
      return 0 === kk.spots.length ? 0 : Math.min(1 * kk.level, 4)
    }

    function AQ(kk) {
      return 0 === kk.glass.length ? 0 : Math.min(.75 * kk.level, 3)
    }

    function yQ(kk) {
      return `${kk.ctrl.join(",")}:${kk.rot}:${kk.cu},${kk.cv}:${kk.w},${kk.h},${kk.d}`
    }

    function UQ(kk, ek) {
      const Ck = ek.w - 2,
        Xk = ek.h - 2,
        Sk = ek.d - 2,
        Tk = [];
      for (let wk = 0; wk < Ck * Xk * Sk; wk++) {
        const ik = wk % Ck,
          Gk = Math.floor(wk / Ck) % Sk,
          Vk = Math.floor(wk / (Ck * Sk));
        if (ik > 0 && ik < Ck - 1 && Gk > 0 && Gk < Sk - 1 && Vk > 0 && Vk < Xk - 1) continue;
        const Yk = IC(ek, vC(ek, wk)),
          dk = xK(kk, Yk);
        if (null !== dk && "Fuel Rod" === yC(dk))
          for (const ek of xQ) {
            const Ck = [Yk[0] + ek[0], Yk[1] + ek[1], Yk[2] + ek[2]];
            lQ(kk, Ck) && Tk.push(pQ(Ck, ek))
          }
      }
      return Tk
    }

    function RQ(kk, ek) {
      const {
        lo: Ck,
        hi: Xk
      } = ui(ek), Sk = [];
      for (let Tk = Ck[0]; Tk < Xk[0]; Tk++)
        for (let ek = Ck[1]; ek < Xk[1]; ek++) {
          const wk = Tk === Ck[0] || Tk === Xk[0] - 1 || ek === Ck[1] || ek === Xk[1] - 1 ? 1 : Math.max(1, Xk[2] - 1 - Ck[2]);
          for (let ik = Ck[2]; ik < Xk[2]; ik += wk) {
            const wk = [Tk, ek, ik];
            if (!lQ(kk, wk)) continue;
            const Gk = Tk === Ck[0] ? xQ[1] : Tk === Xk[0] - 1 ? xQ[0] : ik === Ck[2] ? xQ[5] : ik === Xk[2] - 1 ? xQ[4] : ek === Ck[1] ? xQ[3] : xQ[2];
            Sk.push(pQ(wk, Gk))
          }
        }
      return Sk
    }

    function lQ(kk, ek) {
      const Ck = xK(kk, ek);
      return null !== Ck && "Reactor Glass" === yC(Ck)
    }

    function pQ(kk, ek) {
      return [
        [kk[0] + .5 + .55 * ek[0], kk[1] + .5 + .55 * ek[1], kk[2] + .5 + .55 * ek[2]],
        [0 === ek[0] ? .4 : .02, 0 === ek[1] ? .4 : .02, 0 === ek[2] ? .4 : .02]
      ]
    }
    class nQ {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(kk, ek, Ck, Xk) {
        const Sk = [],
          Tk = new Set;
        for (const Vk of ek) {
          var wk, ik, Gk;
          const {
            box: ek
          } = Vk;
          if ("reactor" !== Vk.kind || Vk.level <= 0 || (ek.ctrl[0] - Ck[0]) ** 2 + (ek.ctrl[1] - Ck[1]) ** 2 + (ek.ctrl[2] - Ck[2]) ** 2 > 576) continue;
          const Yk = yQ(ek);
          Tk.add(Yk);
          let dk = this.spots.get(Yk);
          if ((!dk || Xk - dk.at > 3e3) && (dk = {
              at: Xk,
              spots: UQ(kk, ek),
              glass: RQ(kk, ek)
            }, this.spots.set(Yk, dk)), 0 === dk.spots.length && 0 === dk.glass.length) continue;
          const uk = this.sparking.find((kk => kk.key === Yk));
          Sk.push({
            key: Yk,
            level: Vk.level,
            spots: dk.spots,
            glass: dk.glass,
            budget: null !== (wk = null === uk || void 0 === uk ? void 0 : uk.budget) && void 0 !== wk ? wk : 0,
            cursor: null !== (ik = null === uk || void 0 === uk ? void 0 : uk.cursor) && void 0 !== ik ? ik : 0,
            glassBudget: null !== (Gk = null === uk || void 0 === uk ? void 0 : uk.glassBudget) && void 0 !== Gk ? Gk : 0
          })
        }
        for (const Vk of this.spots.keys()) Tk.has(Vk) || this.spots.delete(Vk);
        this.sparking = Sk
      }
      emit(kk, ek, Ck) {
        var Xk;
        if (0 === this.sparking.length || !kk.particlesEnabled() || Ck === this.lastFrame) return;
        this.lastFrame = Ck;
        let Sk = 0,
          Tk = 0;
        for (const Qk of this.sparking) Sk += cQ(Qk), Tk += AQ(Qk);
        const wk = Sk > 8 ? 8 / Sk : 1,
          ik = Tk > 6 ? 6 / Tk : 1;
        let Gk, Vk = null,
          Yk = null;
        for (const Qk of this.sparking) Qk.budget = Math.min(Qk.budget + cQ(Qk) * wk * ek, 2), Qk.budget >= 1 && (!Vk || Qk.budget > Vk.budget) && (Vk = Qk), Qk.glassBudget = Math.min(Qk.glassBudget + AQ(Qk) * ik * ek, 2), Qk.glassBudget >= 1 && (!Yk || Qk.glassBudget > Yk.glassBudget) && (Yk = Qk);
        if (Vk) Vk.budget--, Gk = Vk.spots[Vk.cursor++ % Vk.spots.length];
        else {
          if (!Yk) return;
          Yk.glassBudget--, Gk = Yk.glass[Math.floor(Math.random() * Yk.glass.length)]
        }
        const [dk, uk] = Gk, Kk = null !== (Xk = this.emitter) && void 0 !== Xk ? Xk : this.create(kk, dk, uk);
        Kk.moveTo(dk, uk), Kk.emit(PQ.count)
      }
      dispose() {
        var kk;
        null === (kk = this.emitter) || void 0 === kk || kk.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(kk, ek, Ck) {
        const Xk = Math.ceil(14 * PQ.count * PQ.life[1]) + PQ.count;
        return this.emitter = kk.createParticles(KQ(PQ, Xk), {
          pos: ek,
          half: Ck
        }), this.emitter
      }
    }
    const fQ = [2, 3.2],
      ZQ = 1 / 3,
      aQ = 1 / .6,
      qQ = {
        texture: dQ,
        capacity: Math.ceil(18 * fQ[1]) + 4,
        minLifeTime: fQ[0] / aQ,
        maxLifeTime: fQ[1] / aQ,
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
        blendMode: Qw.c.Standard
      };
    class bQ {
      constructor(kk) {
        this.plans = kk, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new nQ, this.frame = 0, this.outline = new XQ(kk)
      }
      onAfterRender(kk, ek, Ck) {
        const Xk = performance.now(),
          Sk = 0 === this.lastMs ? 0 : Math.min(Xk - this.lastMs, 250) / 1e3;
        if (this.lastMs = Xk, this.outline.fade(kk, Xk), this.puff(kk, Sk, Ck), this.sparks.emit(kk, Sk, this.frame++), Xk - this.lastCheckMs < 150) return;
        this.lastCheckMs = Xk;
        const Tk = this.plans.all().filter((kk => kk.formed && rQ(kk.box.ctrl, Ck) <= 4096));
        this.plumes = Tk.filter((kk => "reactor" === kk.kind && kk.level > 0)).map((kk => ({
          box: kk.box,
          level: kk.level
        }))), this.updateHums(kk, ek, Tk, Ck), this.sparks.update(kk, Tk, Ck, Xk), this.chimeFormed(kk, ek, Tk, Xk)
      }
      dispose(kk) {
        var ek;
        this.outline.dispose(kk), null === (ek = this.steam) || void 0 === ek || ek.dispose(), this.steam = null, this.sparks.dispose();
        for (const Ck of this.hums.values()) Ck.stop();
        this.hums.clear()
      }
      chimeFormed(kk, ek, Ck, Xk) {
        const Sk = this.outline.check(kk, Ck, Xk);
        Sk && kk.playSound(ek, "exp_levelup", .6, 1, {
          kX: [Sk.box.ctrl[0] + .5, Sk.box.ctrl[1], Sk.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(kk, ek, Ck) {
        const Xk = this.plumes;
        if (0 === Xk.length || !kk.particlesEnabled()) return void(this.plumeBudget = 0);
        const Sk = Xk.reduce(((kk, ek) => kk + 3 * ek.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + Sk * ek, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Tk = this.plumeCursor % (Sk / 3);
        this.plumeCursor++;
        let wk = Xk[0];
        for (const dk of Xk) {
          if (Tk < dk.level) {
            wk = dk;
            break
          }
          Tk -= dk.level
        }
        const {
          lo: ik,
          hi: Gk
        } = ui(wk.box);
        if (function(kk, ek, Ck) {
            const Xk = Math.max(kk[0] - Ck[0], 0, Ck[0] - ek[0]),
              Sk = Math.max(kk[2] - Ck[2], 0, Ck[2] - ek[2]);
            return Math.hypot(Xk, Ck[1] - ek[1], Sk)
          }(ik, Gk, Ck) < 6 && Math.random() > ZQ) return;
        const Vk = [(ik[0] + Gk[0]) / 2, Gk[1] + .05, (ik[2] + Gk[2]) / 2],
          Yk = [(Gk[0] - ik[0]) / 2 - .5, .05, (Gk[2] - ik[2]) / 2 - .5];
        this.steam ??= kk.createParticles(qQ, {
          pos: Vk,
          half: Yk
        }), this.steam.moveTo(Vk, Yk), this.steam.emit(1)
      }
      updateHums(kk, ek, Ck, Xk) {
        const Sk = new Map;
        for (const wk of Ck) "reactor" === wk.kind && wk.level > 0 && rQ(wk.box.ctrl, Xk) <= 576 && Sk.set(`${Tk=wk.box.ctrl,`${Tk[0]},${Tk[1]},${Tk[2]}`}:${wk.level}`, wk);
        var Tk;
        for (const [wk, ik] of this.hums) Sk.has(wk) || (ik.stop(), this.hums.delete(wk));
        for (const [wk, ik] of Sk) {
          if (this.hums.has(wk)) continue;
          const {
            lo: Ck,
            hi: Xk
          } = ui(ik.box), Sk = [(Ck[0] + Xk[0]) / 2, Ck[1], (Ck[2] + Xk[2]) / 2], Tk = kk.playSound(ek, "rocketEngineLoop", .08 + .06 * ik.level, .55, {
            kX: Sk,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Tk && this.hums.set(wk, Tk)
        }
      }
    }

    function rQ(kk, ek) {
      return (kk[0] - ek[0]) ** 2 + (kk[1] - ek[1]) ** 2 + (kk[2] - ek[2]) ** 2
    }
    class MQ {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      jd(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const Xk = [kk.baf2BombAt[0], kk.baf2BombAt[1], kk.baf2BombAt[2]],
          Sk = kk.baf2BombR;
        if (kk.baf2BombBoom) {
          const kk = Math.hypot(ek[0] - Xk[0], ek[1] - Xk[1], ek[2] - Xk[2]);
          this.Xd({
            fuse: null,
            blast: {
              at: Xk,
              r: Sk,
              receivedAt: Ck,
              distance: kk,
              flash: kk <= 3 * Sk
            }
          })
        } else this.Xd({
          ...this.snapshot,
          fuse: kk.baf2BombMs > 0 ? {
            at: Xk,
            r: Sk,
            endsAt: Ck + kk.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Xd(kk) {
        this.snapshot = kk;
        for (const ek of this.listeners) ek()
      }
    }
    const jQ = (0, Xk.memo)((function(kk) {
      var ek;
      let {
        store: Ck
      } = kk;
      const {
        t: Sk
      } = (0, KS.D)(), [Tk, wk] = (0, Xk.useState)((() => Ck.get())), [ik, Gk] = (0, Xk.useState)((() => performance.now()));
      (0, Xk.useEffect)((() => (wk(Ck.get()), Ck.subscribe((() => {
        wk(Ck.get()), Gk(performance.now())
      })))), [Ck]);
      const {
        fuse: Vk,
        blast: Yk
      } = Tk;
      (0, Xk.useEffect)((() => {
        if (!Vk) return;
        const kk = setInterval((() => {
          Gk(performance.now())
        }), 250);
        return () => {
          clearInterval(kk)
        }
      }), [Vk]);
      const [dk, uk] = (0, Xk.useState)(!1);
      (0, Xk.useEffect)((() => {
        if (null === Yk || void 0 === Yk || !Yk.flash) return;
        uk(!0);
        const kk = setTimeout((() => {
          uk(!1)
        }), 2500);
        return () => {
          clearTimeout(kk)
        }
      }), [Yk]);
      const Kk = Vk ? function(kk, ek) {
        return kk.endsAt <= ek ? 0 : Math.ceil((kk.endsAt - ek) / 1e3)
      }(Vk, ik) : 0;
      return (0, Go.jsxs)(Go.Fragment, {
        children: [Kk > 0 && (0, Go.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: Sk("buildAFactory2Game:bombCountdown", {
            amount: String(Kk),
            radius: String(null !== (ek = null === Vk || void 0 === Vk ? void 0 : Vk.r) && void 0 !== ek ? ek : 0)
          })
        }), dk && (0, Go.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function LQ(kk) {
      const ek = Math.min(4, Math.max(1, kk / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * kk / 4)),
        capSpread: Math.min(5 * kk / 8, 24 * ek),
        capThick: 6 * ek,
        stemHalfWidth: 3 * ek,
        puffScale: ek
      }
    }
    class zQ {
      constructor() {
        this.held = !1
      }
      hold(kk) {
        kk.getCameraFar() < 1e3 && (kk.setCameraFar(1e3), this.held = !0)
      }
      release(kk) {
        this.held && (this.held = !1, kk.setCameraFar(null))
      }
    }
    const hQ = 1 / .6,
      DQ = [.2, .1, .2],
      EQ = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      sQ = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Qw.c.Standard,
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
      IQ = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Qw.c.Standard,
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
      tQ = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Qw.c.Standard,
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
      WQ = {
        texture: dQ,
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
        blendMode: Qw.c.Add
      };
    class HQ {
      constructor(kk) {
        this.store = kk, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new zQ, this.timers = []
      }
      onAfterRender(kk, ek) {
        const Ck = performance.now(),
          Xk = 0 === this.lastMs ? 0 : Math.min(Ck - this.lastMs, 250) / 1e3;
        this.lastMs = Ck;
        const {
          fuse: Sk,
          blast: Tk
        } = this.store.get();
        null !== Tk && Tk !== this.shownBlast && (this.shownBlast = Tk, this.startBlast(kk, ek, Tk, Ck));
        const wk = kk.particlesEnabled();
        null !== Sk && Sk.endsAt > Ck && wk ? this.emitBeacon(kk, Sk, Xk, Ck) : this.beaconBudget = 0, null !== this.cloud && (Ck - this.cloud.startMs > 33e3 ? this.disposeCloud(kk) : (this.far.hold(kk), wk && this.emitCloud(kk, Xk, Ck)))
      }
      dispose(kk) {
        var ek;
        null === (ek = this.beacon) || void 0 === ek || ek.dispose(), this.beacon = null, this.disposeCloud(kk);
        for (const Ck of this.timers) clearTimeout(Ck);
        this.timers.length = 0
      }
      emitBeacon(kk, ek, Ck, Xk) {
        const Sk = ek.endsAt - Xk < 5e3 ? 350 : 1e3,
          Tk = .5 + .5 * Math.sin(2 * Math.PI * Xk / Sk);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Tk * Ck, 4), this.beaconBudget < 1) return;
        const wk = Math.floor(this.beaconBudget);
        this.beaconBudget -= wk;
        const [ik, Gk, Vk] = ek.at, Yk = [ik + .5, Gk + 1.1, Vk + .5];
        this.beacon ??= kk.createParticles(WQ, {
          pos: Yk,
          half: DQ
        }), this.beacon.moveTo(Yk), this.beacon.emit(wk)
      }
      startBlast(kk, ek, Ck, Xk) {
        var Sk;
        null === (Sk = this.beacon) || void 0 === Sk || Sk.dispose(), this.beacon = null, this.disposeCloud(kk);
        const Tk = (0, uw.isMobile)() ? .5 : 1;
        this.streams = [sQ, IQ, tQ].map((kk => {
          const ek = Math.round(kk.count * Tk);
          return {
            spec: kk,
            particles: null,
            rate: ek / ((kk.toMs - kk.fromMs) / 1e3),
            budget: 0,
            left: ek
          }
        })), this.cloud = {
          blast: Ck,
          startMs: Xk
        };
        const wk = Math.max(.25, 1 - Ck.distance / (6 * Ck.r)),
          ik = Ck.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [Ck, Xk, Sk] of EQ) mQ(kk, ek, Ck, wk * Xk, Sk)
        }), ik))
      }
      emitCloud(kk, ek, Ck) {
        const {
          blast: Xk,
          startMs: Sk
        } = this.cloud, Tk = Ck - Sk, [wk, ik, Gk] = Xk.at, Vk = LQ(Xk.r);
        for (const Yk of this.streams) {
          const {
            spec: Ck
          } = Yk;
          if (Yk.left <= 0 || Tk < Ck.fromMs) continue;
          Yk.budget += Yk.rate * ek;
          const Sk = Math.min(Math.floor(Yk.budget), Yk.left);
          if (Sk < 1) continue;
          Yk.budget -= Sk, Yk.left -= Sk;
          const dk = Yk.particles ??= this.createStream(kk, Ck, Xk);
          if (Ck === sQ) {
            const kk = Vk.stemHalfWidth;
            dk.moveTo([wk, ik + 1, Gk], [kk, 1, kk])
          } else if (Ck === IQ) {
            const kk = Vk.capSpread * Math.min(1, (Tk - Ck.fromMs) / 3e3),
              ek = Math.sqrt(Math.random()),
              Xk = 2 * Math.random() * Math.PI,
              Sk = Math.cos(Xk) * ek,
              Yk = Math.sin(Xk) * ek,
              uk = wk + Sk * kk,
              Kk = Gk + Yk * kk,
              Qk = Vk.capThick,
              Jk = ik + Vk.capHeight + Qk * (1 - ek * ek) * 2;
            dk.setDirections([.7 * Sk, .05, .7 * Yk], [Sk, .2, Yk]), dk.moveTo([uk, Jk, Kk], [Qk, Qk, Qk])
          } else {
            this.ringAngle += 2.39996;
            const kk = Math.cos(this.ringAngle),
              ek = Math.sin(this.ringAngle);
            dk.setDirections([kk, .05, ek], [kk, .1, ek]), dk.moveTo([wk + 2 * kk, ik + .5, Gk + 2 * ek], [0, .5, 0])
          }
          dk.emit(Sk)
        }
      }
      createStream(kk, ek, Ck) {
        const {
          r: Xk
        } = Ck, Sk = Math.max(ek.life[0], Xk / 25), Tk = ek === tQ ? [.9 * Sk, Sk] : ek.life, wk = LQ(Xk), ik = ek === tQ ? 1 : wk.puffScale, Gk = {
          texture: dQ,
          capacity: ek.count + 4,
          minLifeTime: Tk[0] / hQ,
          maxLifeTime: Tk[1] / hQ,
          minSize: ek.size[0] * ik,
          maxSize: ek.size[1] * ik,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, ek.gravity * hQ * hQ, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: ek.from[0],
            maxColor: ek.from[1]
          }, {
            timeFraction: .6,
            minColor: vQ(ek.from[0], ek.to[0]),
            maxColor: vQ(ek.from[1], ek.to[1])
          }, {
            timeFraction: 1,
            minColor: ek.to[0],
            maxColor: ek.to[1]
          }],
          blendMode: ek.blend
        };
        if (ek === sQ) {
          const kk = wk.capHeight / ((Tk[0] + Tk[1]) / 2);
          Gk.minEmitPower = .9 * kk * hQ, Gk.maxEmitPower = 1.05 * kk * hQ, Gk.dir1 = [-.1, 1, -.1], Gk.dir2 = [.1, 1, .1]
        } else ek === IQ ? (Gk.minEmitPower = 1.2, Gk.maxEmitPower = 2, Gk.dir1 = [-1, .05, -1], Gk.dir2 = [1, .2, 1]) : (Gk.minEmitPower = 39.583333333333336, Gk.maxEmitPower = 41.66666666666667, Gk.dir1 = [1, 0, 0], Gk.dir2 = [1, 0, 0]);
        return kk.createParticles(Gk, {
          pos: Ck.at
        })
      }
      disposeCloud(kk) {
        for (const Ck of this.streams) {
          var ek;
          null === (ek = Ck.particles) || void 0 === ek || ek.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(kk)
      }
    }

    function vQ(kk, ek) {
      return [(kk[0] + ek[0]) / 2, (kk[1] + ek[1]) / 2, (kk[2] + ek[2]) / 2, .75 * kk[3]]
    }

    function mQ(kk, ek, Ck, Xk, Sk) {
      try {
        kk.playSound(ek, Ck, Xk, Sk)
      } catch (Tk) {
        console.error(Tk)
      }
    }
    const OQ = {
        capacity: 720,
        perS: 100
      },
      gQ = {
        capacity: 320,
        perS: 44
      };
    class NQ {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(kk, ek) {
        this.zone = {
          centre: [...kk.centre],
          r: kk.r,
          band: kk.band ? [kk.band[0], kk.band[1]] : void 0
        }, this.endsAt = ek
      }
      stop() {
        this.zone = null
      }
      jd(kk, ek) {
        const {
          baf2FalloutMs: Ck,
          baf2FalloutAt: Xk,
          baf2FalloutR: Sk,
          baf2FalloutY: Tk
        } = kk;
        Ck > 0 && Xk && void 0 !== Sk ? this.start({
          centre: Xk,
          r: Sk,
          band: Tk
        }, ek + Ck) : this.stop()
      }
      perS(kk, ek, Ck) {
        const Xk = this.zone;
        if (!Xk) return 0;
        const Sk = this.endsAt - kk;
        return Sk <= 0 ? (this.zone = null, 0) : Xk.band && (ek[1] < Xk.band[0] || ek[1] > Xk.band[1]) || Math.hypot(ek[0] - Xk.centre[0], ek[2] - Xk.centre[2]) > Xk.r ? 0 : Ck.perS * Math.min(1, Sk / 5e3)
      }
    }
    const BQ = [5, 7],
      FQ = [24, 8, 24],
      kJ = .5,
      eJ = 1 / .6,
      CJ = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class XJ {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uw.isMobile)();
        this.state = new NQ, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(kk) {
          return kk ? gQ : OQ
        }(kk)
      }
      startFallout(kk, ek) {
        this.state.start(kk, ek)
      }
      stopFallout() {
        this.state.stop()
      }
      jd(kk) {
        this.state.jd(kk, performance.now())
      }
      onAfterRender(kk, ek) {
        var Ck;
        const Xk = performance.now(),
          Sk = 0 === this.lastMs ? 0 : Math.min(Xk - this.lastMs, 250) / 1e3;
        this.lastMs = Xk;
        const Tk = this.state.perS(Xk, ek, this.tier);
        if (Tk <= 0 || !kk.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Tk * Sk, Tk / 4);
        const wk = Math.floor(this.budget);
        if (wk < 1) return;
        this.budget -= wk;
        const ik = this.at;
        ik[0] = ek[0], ik[1] = ek[1] + 12, ik[2] = ek[2];
        const Gk = null !== (Ck = this.systems) && void 0 !== Ck ? Ck : this.create(kk, ik),
          Vk = this.amounts;
        Vk[0] = 0, Vk[1] = 0;
        for (let Yk = 0; Yk < wk; Yk++) Vk[Math.random() < .3 ? 1 : 0]++;
        for (let Yk = 0; Yk < Gk.length; Yk++) Vk[Yk] > 0 && (Gk[Yk].moveTo(ik, FQ), Gk[Yk].emit(Vk[Yk]))
      }
      dispose() {
        for (const ek of null !== (kk = this.systems) && void 0 !== kk ? kk : []) {
          var kk;
          ek.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(kk, ek) {
        return this.systems = CJ.map((Ck => {
          let {
            rgba: [Xk, Sk, Tk, wk],
            share: ik
          } = Ck;
          const Gk = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * ik),
            minLifeTime: BQ[0] / eJ,
            maxLifeTime: BQ[1] / eJ,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [kJ, -1, kJ],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Xk, Sk, Tk, 0]
            }, {
              timeFraction: .15,
              minColor: [Xk, Sk, Tk, wk]
            }, {
              timeFraction: .8,
              minColor: [Xk, Sk, Tk, wk]
            }, {
              timeFraction: 1,
              minColor: [Xk, Sk, Tk, 0]
            }],
            blendMode: Qw.c.Standard
          };
          return kk.createParticles(Gk, {
            pos: ek,
            half: FQ
          })
        })), this.systems
      }
    }
    const SJ = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function oJ(kk) {
      const ek = /\|rot(\d)/.exec(kk);
      return SJ[ek ? Number(ek[1]) : 1]
    }
    var TJ = Ck(428),
      wJ = Ck(66389);
    const iJ = new Set(TJ.k);

    function GJ(kk) {
      if (-2 !== kk.count) return null;
      const ek = Bk(kk.item);
      return null !== ek && iJ.has(ek) ? ek : null
    }

    function VJ(kk) {
      const {
        width: ek,
        height: Ck
      } = (0, wJ.b)(kk).hitBoxDimensions;
      return .55 / Math.max(ek, Ck)
    }

    function YJ(kk, ek, Ck) {
      if (!Ck) return !1;
      const Xk = kk[0] + .5 - ek[0],
        Sk = kk[1] + .5 - ek[1],
        Tk = kk[2] + .5 - ek[2];
      return Xk * Xk + Sk * Sk + Tk * Tk <= 576
    }

    function dJ(kk, ek) {
      return Math.atan2(kk[0], kk[2]) + Math.PI + ek
    }

    function uJ(kk, ek) {
      const Ck = 2 * Math.PI;
      return (kk + Ck * ek / 1e4) % Ck
    }
    class KJ {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = kk, this.now = ek, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = kk.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(kk, ek) {
        if (0 === this.farms.size) return;
        const Ck = this.now(),
          Xk = Number.isNaN(this.frameMs) ? 0 : Math.min(Ck - this.frameMs, 100);
        this.frameMs = Ck, Ck - this.checkedMs >= 1e3 && (this.checkedMs = Ck, this.check(kk, ek));
        for (const Sk of this.farms.values()) Sk.shown && Sk.running && null !== Sk.model && Xk > 0 && (Sk.spin = uJ(Sk.spin, Xk), Sk.model.setPose(Sk.feet, dJ(Sk.front, Sk.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const kk of this.farms.values()) this.drop(kk);
        this.farms.clear()
      }
      sync() {
        const kk = new Set;
        for (const ek of this.labels.list()) {
          const Ck = GJ(ek);
          if (null === Ck) continue;
          kk.add(ek.key);
          const Xk = this.farms.get(ek.key);
          if ((null === Xk || void 0 === Xk ? void 0 : Xk.mob) === Ck) continue;
          Xk && this.drop(Xk);
          const [Sk, Tk, wk] = ek.pos;
          this.farms.set(ek.key, {
            pos: ek.pos,
            feet: [Sk + .5, Tk + 1, wk + .5],
            mob: Ck,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [ek, Ck] of this.farms) kk.has(ek) || (this.drop(Ck), this.farms.delete(ek));
        this.checkedMs = -1 / 0
      }
      check(kk, ek) {
        for (const Ck of this.farms.values()) {
          const [Xk, Sk, Tk] = Ck.pos, wk = xK(kk, Ck.pos);
          null !== wk && yC(wk) === Wk && YJ(Ck.pos, ek, "Air" === xK(kk, [Xk, Sk + 1, Tk])) ? (Ck.running = wk.endsWith("|Running"), Ck.front = oJ(wk), null === Ck.model && (Ck.model = kk.createMobModel(Ck.mob, VJ(Ck.mob)), null === Ck.model) || (Ck.model.setPose(Ck.feet, dJ(Ck.front, Ck.spin)), Ck.shown || (Ck.model.setVisible(!0), Ck.shown = !0))) : (Ck.shown && null !== Ck.model && Ck.model.setVisible(!1), Ck.shown = !1)
        }
      }
      drop(kk) {
        var ek;
        null === (ek = kk.model) || void 0 === ek || ek.dispose(), kk.model = null, kk.shown = !1
      }
    }
    class QJ {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(kk) {
        var ek;
        this.island = kk.baf2ColIsland, this.islandSite = (ek = kk.baf2ColSite) && 8 === ek.length ? {
          spawnXZ: [ek[0], ek[1]],
          coreXZ: [ek[2], ek[3]],
          minXZ: [ek[4], ek[5]],
          maxXZ: [ek[6], ek[7]]
        } : null, this.views = kk.baf2ColList.map((kk => ({
          entry: Ye(kk)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(kk) {
        this.status = kk, this.emit()
      }
      onOpen(kk) {
        this.openHeld = kk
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
        return this.views.map((kk => kk.entry))
      }
      entryAtRoot(kk) {
        var ek;
        return null === (ek = this.views.find((ek => {
          let {
            entry: Ck
          } = ek;
          return Ck.focus[0] === kk[0] && Ck.focus[1] === kk[1] + 1 && Ck.focus[2] === kk[2]
        }))) || void 0 === ek ? void 0 : ek.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(kk, ek) {
        return xi(this.entries(), kk, ek)
      }
      lookSource() {
        return {
          handles: kk => XX(kk) >= 0 || SX(kk),
          line: (kk, ek) => this.lookLine(kk, ek),
          version: () => this.beamsVersion
        }
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const kk of this.listeners) kk()
      }
    }
    const JJ = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((kk => kk / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((kk => [kk, kk + 1, kk + 2, kk, kk + 2, kk + 3]))
    };

    function PJ(kk, ek, Ck, Xk, Sk, Tk, wk) {
      let ik = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const Gk = Math.cos(ik),
        Vk = Math.sin(ik),
        Yk = kk.positions.length / 3,
        {
          positions: dk,
          indices: uk
        } = JJ;
      for (let Kk = 0; Kk < dk.length; Kk += 3) {
        const ik = dk[Kk] * Sk,
          Yk = dk[Kk + 2] * wk;
        kk.positions.push(ek + ik * Gk + Yk * Vk, Ck + dk[Kk + 1] * Tk, Xk - ik * Vk + Yk * Gk)
      }
      for (const Kk of uk) kk.indices.push(Yk + Kk)
    }

    function xJ(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return ek < 1 ? {
        rgb: kk,
        alpha: ek
      } : {
        rgb: kk,
        alpha: 1,
        opaque: !0
      }
    }
    class cJ {
      constructor(kk, ek) {
        this.style = kk, this.perSource = ek, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(kk) {
        this.sources = kk, 0 === kk.length && (this.budget = 0)
      }
      pd(kk, ek, Ck) {
        const Xk = this.sources.length;
        if (0 !== Xk) {
          var Sk, Tk;
          this.budget = Math.min(this.budget + (Sk = Xk, Tk = this.perSource, Math.min(Sk * Tk, Mi) * ek), 2);
          for (let ek = 0; ek < Xk && this.budget >= 1; ek++) {
            const ek = this.sources[this.cursor % Xk];
            this.cursor = (this.cursor + 1) % Xk;
            if (!(Math.max(Math.abs(ek.x - Ck[0]), Math.abs(ek.y - Ck[1]), Math.abs(ek.z - Ck[2])) > 32)) return this.puff(kk, ek), void this.budget--
          }
        }
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.dispose(), this.particles = null, this.sources = []
      }
      puff(kk, ek) {
        let {
          x: Ck,
          y: Xk,
          z: Sk,
          h: Tk,
          faces: wk
        } = ek;
        const ik = function(kk, ek, Ck, Xk, Sk) {
            const [Tk, wk, ik] = Sk[Math.floor(Math.random() * Sk.length)], Gk = .04, Vk = (kk, ek, Ck) => kk > 0 ? ek + Ck + Gk : kk < 0 ? ek - Gk : ek + .1, Yk = (kk, ek, Ck) => kk > 0 ? ek + Ck + Gk : kk < 0 ? ek - Gk : ek + Ck - .1, dk = [Vk(Tk, kk, 1), Vk(wk, ek, Xk), Vk(ik, Ck, 1)], uk = [Yk(Tk, kk, 1), Yk(wk, ek, Xk), Yk(ik, Ck, 1)];
            return {
              pos: [(dk[0] + uk[0]) / 2, (dk[1] + uk[1]) / 2, (dk[2] + uk[2]) / 2],
              half: [(uk[0] - dk[0]) / 2, (uk[1] - dk[1]) / 2, (uk[2] - dk[2]) / 2],
              out: [Tk, wk, ik]
            }
          }(Ck, Xk, Sk, Tk, wk),
          {
            style: Gk
          } = this,
          Vk = this.particles ??= kk.createParticles(KQ(Gk, Math.ceil(Gk.count * Mi * Gk.life[1]) + 4), ik);
        Vk.moveTo(ik.pos, ik.half);
        const [Yk, dk, uk] = ik.out, Kk = Gk.spread;
        Vk.setDirections([Yk - Kk, .6 + dk, uk - Kk], [Yk + Kk, 1 + dk, uk + Kk]), Vk.emit(Gk.count)
      }
    }
    const AJ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class yJ {
      constructor() {
        this.green = new cJ(Li.green, bi), this.pink = new cJ(Li.pink, ri), this.colliders = [], this.lastMs = 0
      }
      setSources(kk) {
        this.colliders = kk;
        const ek = [],
          Ck = [];
        for (const Xk of kk) {
          const [kk, Sk, Tk] = Xk.focus;
          ek.push({
            x: kk,
            y: Sk - 1,
            z: Tk,
            h: 2,
            faces: AJ
          });
          for (let ek = 0; ek < 4; ek++) {
            if (!Xk.live[ek]) continue;
            const [kk, Sk, Tk] = wX(Xk.focus, ek, NC.LASER_D), [wk, , ik] = TX[ek], Gk = AJ.filter((kk => kk[0] !== wk || kk[2] !== ik || 0 !== kk[1]));
            Ck.push({
              x: kk,
              y: Sk,
              z: Tk,
              h: 1,
              faces: Gk
            })
          }
        }
        this.green.setSources(ek), this.pink.setSources(Ck)
      }
      onAfterRender(kk) {
        const ek = performance.now(),
          Ck = 0 === this.lastMs ? 0 : Math.min(ek - this.lastMs, 250) / 1e3;
        if (this.lastMs = ek, 0 === this.colliders.length || !kk.particlesEnabled()) return;
        const Xk = kk.getCameraPosition();
        this.green.pd(kk, Ck, Xk), this.pink.pd(kk, Ck, Xk)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const UJ = 1.04,
      RJ = xJ([1, 120 / 255, 220 / 255]),
      lJ = xJ([1, .25, .25], .35);
    class pJ {
      constructor(kk) {
        this.store = kk, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new yJ
      }
      onAfterRender(kk) {
        this.store.version() !== this.builtVersion && this.rebuild(kk);
        const ek = performance.now();
        for (const Ck of this.beams) {
          const Xk = 1 + .35 * Math.sin(ek / 700 * Math.PI * 2 + Ck.phase);
          kk.setGameMesh(Ck.mesh, {
            scale: [Ck.alongX ? 1 : Xk, Xk, Ck.alongX ? Xk : 1]
          })
        }
        this.glow.onAfterRender(kk)
      }
      dispose(kk) {
        this.clear(kk), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(kk) {
        this.clear(kk), this.builtVersion = this.store.version();
        const ek = [];
        for (const {
            entry: Ck
          }
          of this.store.colliders()) Ck.on && Ck.live.some(Boolean) && (this.addBeams(kk, Ck), ek.push(Ck)), Ck.blockers.length > 0 && this.addMarkers(kk, Ck);
        this.glow.setSources(ek)
      }
      addBeams(kk, ek) {
        const [Ck, Xk, Sk] = ek.focus, Tk = qi - .25, wk = (.25 + qi) / 2;
        for (let ik = 0; ik < 4; ik++) {
          if (!ek.live[ik]) continue;
          const [Gk, , Vk] = TX[ik], Yk = 0 !== Gk, dk = {
            positions: [],
            indices: []
          };
          PJ(dk, 0, 0, 0, Yk ? Tk : .2, .2, Yk ? .2 : Tk);
          const uk = [Ck + .5 + Gk * wk, Xk + .5, Sk + .5 + Vk * wk],
            Kk = kk.createGameMesh(dk, RJ, uk);
          this.meshes.push(Kk), this.beams.push({
            mesh: Kk,
            alongX: Yk,
            phase: ik * Math.PI / 2
          })
        }
      }
      addMarkers(kk, ek) {
        const Ck = ek.blockers[0],
          Xk = {
            positions: [],
            indices: []
          };
        for (const [Sk, Tk, wk] of ek.blockers) PJ(Xk, Sk - Ck[0] + .5, Tk - Ck[1] + .5, wk - Ck[2] + .5, UJ, UJ, UJ);
        this.meshes.push(kk.createGameMesh(Xk, lJ, Ck))
      }
      clear(kk) {
        for (const ek of this.meshes) kk.disposeGameMesh(ek);
        this.meshes = [], this.beams = []
      }
    }
    const nJ = [.56, .83, 1],
      fJ = [1, .73, .08],
      ZJ = [1, .25, .25],
      aJ = [.85, .85, .85],
      qJ = [.3, .45, .6];

    function bJ(kk, ek, Ck, Xk) {
      let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Tk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const wk = Sk / 2,
        ik = Sk + Tk;
      for (const Gk of [-wk, wk])
        for (const Sk of [-wk, wk]) PJ(kk, ek, Ck + Gk, Xk + Sk, ik, Tk, Tk), PJ(kk, ek + Gk, Ck, Xk + Sk, Tk, ik, Tk), PJ(kk, ek + Gk, Ck + Sk, Xk, Tk, Tk, ik)
    }

    function rJ(kk) {
      return ek => kk.isBlockInLoadedChunk(ek[0], ek[1], ek[2]) && 0 === kk.getBlockId(ek[0], ek[1], ek[2])
    }

    function MJ(kk) {
      return kk.map((kk => {
        let {
          free: ek,
          blocked: Ck,
          gaps: Xk,
          supports: Sk
        } = kk;
        return `${ek.join(";")}|${Ck.join(";")}|${Xk.join(";")}|${Sk.join(";")}`
      })).join("/")
    }

    function jJ(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Tk = ek[0],
        wk = {
          positions: [],
          indices: []
        };
      for (const [ik, Gk, Vk] of ek) bJ(wk, ik - Tk[0] + .5, Gk - Tk[1] + .5, Vk - Tk[2] + .5, Xk, Sk);
      return kk.createGameMesh(wk, Ck, Tk)
    }
    class LJ {
      constructor(kk) {
        this.store = kk, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(kk, ek, Ck) {
        var Xk;
        const Sk = null === (Xk = kk.zW(ek)) || void 0 === Xk ? void 0 : Xk.name;
        if (Sk !== FC && Sk !== BC) return void("" !== this.shownKey && this.show(kk, "", []));
        const Tk = performance.now();
        if (Tk - this.lastCheckMs >= 200 && (this.lastCheckMs = Tk, Sk === FC ? this.check(kk, Ck) : this.preview(kk, Ck)), this.pulses.length > 0) {
          const ek = 1 + .12 * Math.sin(Tk / 1e3 * 1.25 * Math.PI * 2),
            Ck = [ek, ek, ek];
          for (const Xk of this.pulses) kk.setGameMesh(Xk, {
            scale: Ck
          })
        }
      }
      dispose(kk) {
        this.clear(kk), this.shownKey = ""
      }
      check(kk, ek) {
        const Ck = rJ(kk),
          Xk = [];
        for (const {
            entry: Tk
          }
          of this.store.colliders()) {
          Tk.focus.every(((kk, Ck) => Math.abs(kk + .5 - ek[Ck]) <= NC.GHOST_REACH)) && Xk.push(ai(Tk, Ck))
        }
        const Sk = MJ(Xk);
        Sk !== this.shownKey && this.show(kk, Sk, Xk)
      }
      preview(kk, ek) {
        const Ck = kk.getTargetedBlock(),
          Xk = Ck ? [Ck.iL[0], Ck.iL[1], Ck.iL[2]] : null,
          Sk = null !== Xk && Xk.every(((kk, Ck) => Math.abs(kk + .5 - ek[Ck]) <= 8)),
          Tk = this.store.site(),
          wk = Sk && Tk ? function(kk, ek, Ck) {
            const Xk = oX(kk);
            if (!Xk.every(ek)) return null;
            const Sk = VX(kk, Ck);
            return {
              column: Xk,
              spots: ai({
                focus: Xk[1],
                lasers: [!1, !1, !1, !1],
                open: Sk,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, ek),
              fits: Sk.filter(Boolean).length >= NC.MIN_SPOTS
            }
          }(Xk, rJ(kk), Tk) : null,
          ik = wk ? [wk.spots] : [],
          Gk = wk ? `preview ${Xk.join(",")}|${wk.fits}|${MJ(ik)}` : "";
        var Vk, Yk;
        Gk !== this.shownKey && this.show(kk, Gk, ik, null !== (Vk = null === wk || void 0 === wk ? void 0 : wk.column) && void 0 !== Vk ? Vk : [], null === (Yk = null === wk || void 0 === wk ? void 0 : wk.fits) || void 0 === Yk || Yk)
      }
      show(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          Sk = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(kk), this.shownKey = ek, Xk.length > 0 && this.meshes.push(jJ(kk, Xk, xJ(Sk ? aJ : ZJ)));
        for (const {
            free: Tk,
            blocked: wk,
            gaps: ik,
            supports: Gk
          }
          of Ck) {
          for (const [ek, Ck, Xk] of Tk) {
            const Sk = {
              positions: [],
              indices: []
            };
            bJ(Sk, 0, 0, 0);
            const Tk = kk.createGameMesh(Sk, xJ(nJ), [ek + .5, Ck + .5, Xk + .5]);
            this.meshes.push(Tk), this.pulses.push(Tk)
          }
          wk.length > 0 && this.meshes.push(jJ(kk, wk, xJ(fJ))), ik.length > 0 && this.meshes.push(jJ(kk, ik, xJ(ZJ), 1.06, .07)), Gk.length > 0 && this.meshes.push(jJ(kk, Gk, xJ(qJ)))
        }
      }
      clear(kk) {
        for (const ek of this.meshes) kk.disposeGameMesh(ek);
        this.meshes = [], this.pulses = []
      }
    }
    class zJ {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(kk) {
        if (!kk.baf2TermOpen) return !1;
        kk.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [ek, Ck] of kk.baf2TermItems) Ck > 0 ? this.stored.set(ek, Ck) : this.stored.delete(ek);
        if (kk.baf2TermHeld && (this.held = new Map(kk.baf2TermHeld)), this.pending = this.pending.filter((ek => ek.seq > kk.baf2TermAcked)), this.silos = kk.baf2TermSilos, this.readOnly = kk.baf2TermReadOnly, this.pocket = !0 === kk.baf2TermPocket, kk.baf2TermReset) this.resort();
        else {
          const kk = new Set(this.order);
          for (const ek of this.stored.keys()) kk.has(ek) || this.order.push(ek)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((kk, ek) => this.amount(ek) - this.amount(kk) || kk.localeCompare(ek))), this.changed()
      }
      take(kk, ek) {
        const Ck = ie(kk, this.amount(ek));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: ek,
          amount: Ck,
          put: !1
        }), this.recents = [ek, ...this.recents.filter((kk => kk !== ek))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: kk,
          baf2TerminalItem: ek
        }
      }
      put(kk, ek) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: ek,
          amount: ie(kk, this.heldAmount(ek)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: kk,
          baf2TerminalItem: ek
        }
      }
      putAll() {
        this.seq++;
        for (const kk of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: kk,
          amount: this.heldAmount(kk),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(kk) {
        var ek;
        let Ck = null !== (ek = this.stored.get(kk)) && void 0 !== ek ? ek : 0;
        for (const Xk of this.pending) Xk.item === kk && (Ck += Xk.put ? Xk.amount : -Xk.amount);
        return Math.max(0, Ck)
      }
      heldAmount(kk) {
        var ek;
        let Ck = null !== (ek = this.held.get(kk)) && void 0 !== ek ? ek : 0;
        for (const Xk of this.pending) Xk.put && Xk.item === kk && (Ck -= Xk.amount);
        return Math.max(0, Ck)
      }
      heldItems() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((ek => ek === kk || this.heldAmount(ek) > 0))
      }
      items() {
        return this.order.filter((kk => this.amount(kk) > 0))
      }
      recent() {
        return this.recents.filter((kk => this.amount(kk) > 0))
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
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      changed() {
        this.version++;
        for (const kk of this.listeners) kk()
      }
    }
    var hJ = Ck(66395);
    const DJ = {
      isBlock: kk => void 0 !== Zk.h[kk],
      harvestType: kk => {
        var ek;
        return null === (ek = Zk.h[kk]) || void 0 === ek ? void 0 : ek.harvestType
      },
      harvestLevel: kk => {
        var ek;
        return null === (ek = Zk.h[kk]) || void 0 === ek ? void 0 : ek.harvestLevel
      },
      dropsNothing: kk => {
        var ek;
        return null === (null === (ek = Zk.h[kk]) || void 0 === ek ? void 0 : ek.drops)
      },
      displayName: kk => {
        var ek;
        return null === (ek = bT.e[kk]) || void 0 === ek ? void 0 : ek.displayName
      },
      description: kk => {
        var ek;
        return null === (ek = bT.e[kk]) || void 0 === ek ? void 0 : ek.description
      },
      harvests: kk => {
        var ek;
        return null === (ek = bT.e[kk]) || void 0 === ek ? void 0 : ek.harvests
      },
      level: kk => {
        var ek;
        return null === (ek = bT.e[kk]) || void 0 === ek ? void 0 : ek.level
      }
    };

    function EJ(kk, ek, Ck) {
      return function(kk, ek, Ck, Xk) {
        var Sk, Tk;
        const wk = ek.split("|")[0],
          ik = kk.isBlock(ek) ? ek : kk.isBlock(wk) ? wk : null;
        if (null === ik || "rock" !== kk.harvestType(ik) || kk.dropsNothing(ik) && !nX.has(wk)) return null;
        const Gk = Ck && "rock" === kk.harvests(Ck) ? null !== (Sk = kk.level(Ck)) && void 0 !== Sk ? Sk : 0 : null,
          Vk = null !== (Tk = null !== Xk && void 0 !== Xk ? Xk : kk.harvestLevel(ik)) && void 0 !== Tk ? Tk : 0;
        return (null !== Gk ? Vk <= Gk : 0 === kk.harvestLevel(ik)) ? null : PX(kk, Vk)
      }(DJ, kk, ek, Ck)
    }

    function sJ(kk, ek) {
      return function(kk, ek, Ck) {
        if (ek === JX[0]) return [(0, tk.bd)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, tk.x.whiteUiText)];
        const Xk = Ck.split("|")[0],
          Sk = kk.isBlock(Xk) ? kk.displayName(Xk) : void 0,
          Tk = "string" === typeof Sk ? Sk : Sk && "translationKey" in Sk ? `$t(${Sk.translationKey})` : Xk;
        return [(0, tk.bd)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Tk
          }
        }, tk.x.whiteUiText), (0, tk.bd)({
          translationKey: `item:${(0,tk.rd)(ek)}`
        }, tk.x.yellowUiText)]
      }(DJ, kk, ek)
    }
    const IJ = "buildAFactory2Game:";
    const tJ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function WJ(kk) {
      return kk.endsWith(" Ore")
    }
    const HJ = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      vJ = [],
      mJ = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: HJ,
        plan: null,
        atomic: vJ
      },
      OJ = "buildAFactory2Game:",
      gJ = new Set(["Splitter", "Sorting Gate"]),
      NJ = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class BJ {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = kk, this.planAt = ek, this.tierOf = Ck, this.Ei = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = mJ, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(kk, ek, Ck) {
        var Xk, Sk, Tk;
        let wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const ik = null !== (Xk = null === (Sk = kk.zW(ek)) || void 0 === Sk ? void 0 : Sk.name) && void 0 !== Xk ? Xk : null,
          Gk = kk.isPlayerCrouching(ek),
          Vk = 0 === Ck ? null : this.resolve(kk, Ck),
          Yk = null !== Vk && null !== wk && gJ.has(Vk.rootName) && function(kk, ek) {
            return NJ.some((Ck => {
              let [Xk, Sk] = Ck;
              const Tk = kk.getBlockId(ek[0] + Xk, ek[1], ek[2] + Sk);
              return 0 !== Tk && "Express Belt" === kk.getMetaInfo(Tk).rootName
            }))
          }(kk, wk),
          dk = this.updatePlan(0 === Ck ? null : wk),
          uk = this.tierOf(),
          Kk = null === wk ? null : (0, hJ.f)(Ck),
          Qk = null !== Kk && null !== wk && (0, hJ.h)(function(kk) {
            return (ek, Ck, Xk) => kk.getBlockId(ek, Ck, Xk)
          }(kk), wk[0], wk[1], wk[2], Kk),
          Jk = this.readAfloat(kk, Ck, wk);
        if (Ck === this.Ei && Qk === this.missesMaker && Jk === this.afloat && ik === this.held && Gk === this.crouching && Yk === this.express && uk === this.tier && !dk && (!this.targetsLive || !this.liveMoved(wk))) return;
        this.Ei = Ck, this.missesMaker = Qk, this.afloat = Jk, this.held = ik, this.crouching = Gk, this.express = Yk;
        const Pk = Yk && Vk ? function(kk) {
          if (null === kk.info) return null;
          return kk.express ??= {
            ...kk.info,
            detail: `${OJ}lookKeepsUpExpress`,
            detailItem: null
          }, kk.express
        }(Vk) : null !== Vk && Qk && null !== Kk ? this.besideMaker(Vk, Ck, Kk) : null !== Vk && Jk ? this.hanging(Vk) : null !== (Tk = null === Vk || void 0 === Vk ? void 0 : Vk.info) && void 0 !== Tk ? Tk : null;
        this.tier = uk;
        const xk = Vk && Pk ? function(kk, ek) {
          var Ck, Xk;
          const Sk = Zk.h[kk];
          if (!kk.endsWith(" Ore") || "rock" !== (null === Sk || void 0 === Sk ? void 0 : Sk.harvestType) || 0 === Sk.harvestLevel) return null;
          const Tk = null !== (Ck = Sk.harvestLevel) && void 0 !== Ck ? Ck : 0,
            wk = ek ? bT.e[ek] : void 0;
          if ("rock" === (null === wk || void 0 === wk ? void 0 : wk.harvests) && (null !== (Xk = wk.level) && void 0 !== Xk ? Xk : 0) >= Tk) return null;
          const ik = (Gk = Tk, PX(DJ, Gk));
          var Gk;
          if (null === ik) return null;
          const Vk = (0, tS.d)(ik),
            Yk = /^[AEIOU]/.test(ik) ? "An" : "";
          if ("rock" === (null === wk || void 0 === wk ? void 0 : wk.harvests) && ek) return {
            key: `${OJ}lookToolTooWeak${Yk}`,
            held: (0, tS.d)(ek),
            needed: Vk
          };
          return {
            key: ik === JX[0] ? `${OJ}lookNeedAnyPickaxe` : `${OJ}lookNeedPickaxe${Yk}`,
            held: null,
            needed: Vk
          }
        }(Vk.rootName, ik) : null;
        this.targetsLive = !0 === (null === Vk || void 0 === Vk ? void 0 : Vk.live) && null !== wk;
        let ck = null;
        this.targetsLive && Vk && wk && this.live && (this.livePos[0] = wk[0], this.livePos[1] = wk[1], this.livePos[2] = wk[2], this.liveVersion = this.live.version(), ck = this.live.line(Vk.rootName, wk));
        const Ak = null === Pk ? HJ : function(kk, ek, Ck) {
            const Xk = function(kk, ek, Ck) {
              const Xk = RC(kk);
              if (null === Xk) return null;
              const Sk = `${IJ}lookPortMode_${Xk}`,
                Tk = aX(ek);
              if (Tk && Ck) return {
                mode: null,
                detail: Sk,
                next: `${IJ}lookWrenchPickUp`,
                nextState: null
              };
              const wk = lC(kk),
                ik = null === wk ? null : RC(wk);
              return null === ik ? {
                mode: null,
                detail: Sk,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: Sk,
                next: Tk ? `${IJ}lookWrenchNext` : `${IJ}lookPortWrench`,
                nextState: `${IJ}lookPortState_${ik}`
              }
            }(kk, ek, Ck);
            if (null !== Xk) return Xk;
            const Sk = WX(kk, ek, Ck);
            return null === Sk.mode && null === Sk.next ? HJ : Sk
          }(kk.blockIdToBlockName(Ck), ik, Gk),
          yk = this.plan,
          Uk = Vk && Pk ? this.rowsOf(Vk.rootName, uk) : vJ,
          Rk = this.snapshot;
        if (!(null === Pk ? !Rk.visible : Rk.visible && Pk === Rk.info && (lk = xk, pk = Rk.tool, lk === pk || null !== lk && null !== pk && lk.key === pk.key && lk.held === pk.held && lk.needed === pk.needed) && function(kk, ek) {
            return kk === ek || null !== kk && null !== ek && kk.key === ek.key && JSON.stringify([kk.params, kk.keys]) === JSON.stringify([ek.params, ek.keys])
          }(ck, Rk.live) && function(kk, ek) {
            return kk.mode === ek.mode && kk.detail === ek.detail && kk.next === ek.next && kk.nextState === ek.nextState
          }(Ak, Rk.wrench) && aK(yk, Rk.plan) && Uk === Rk.atomic)) {
          var lk, pk;
          this.snapshot = null === Pk ? {
            ...Rk,
            visible: !1
          } : {
            info: Pk,
            visible: !0,
            tool: xk,
            live: ck,
            wrench: Ak,
            plan: yk,
            atomic: Uk
          };
          for (const kk of this.listeners) kk()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = mJ, this.Ei = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(kk, ek, Ck) {
        if (null === Ck || 0 === ek || !ik() || !WJ(this.resolve(kk, ek).rootName)) return !1;
        const Xk = `${Ck[0]},${Ck[1]},${Ck[2]},${ek}`,
          Sk = performance.now();
        return Xk === this.afloatKey && Sk - this.afloatAt < FJ ? this.afloat : (this.afloatKey = Xk, this.afloatAt = Sk, function(kk, ek) {
          for (const [Ck, Xk, Sk] of tJ) {
            const Tk = ek(kk[0] + Ck, kk[1] + Xk, kk[2] + Sk);
            if (void 0 === Tk || null !== Tk && !WJ(Tk)) return !1
          }
          return !0
        }(Ck, ((ek, Ck, Xk) => function(kk, ek, Ck, Xk) {
          if (!kk.isBlockInLoadedChunk(ek, Ck, Xk)) return;
          const Sk = kk.getBlockId(ek, Ck, Xk);
          return 0 === Sk ? null : kk.getMetaInfo(Sk).rootName
        }(kk, ek, Ck, Xk))))
      }
      liveMoved(kk) {
        var ek;
        const {
          livePos: Ck
        } = this;
        return null === kk || kk[0] !== Ck[0] || kk[1] !== Ck[1] || kk[2] !== Ck[2] || (null === (ek = this.live) || void 0 === ek ? void 0 : ek.version()) !== this.liveVersion
      }
      updatePlan(kk) {
        const ek = null === kk ? "" : kk.join(","),
          Ck = performance.now();
        if (ek === this.planPos && Ck - this.planMs < 250) return !1;
        this.planPos = ek, this.planMs = Ck;
        const Xk = null === kk ? null : this.planAt([kk[0], kk[1], kk[2]]),
          Sk = !aK(Xk, this.plan);
        return this.plan = Xk, Sk
      }
      besideMaker(kk, ek, Ck) {
        let {
          info: Xk
        } = kk;
        if (null === Xk) return null;
        let Sk = this.besideMakerById.get(ek);
        if (void 0 === Sk) {
          const kk = "cryo" === Ck ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          Sk = {
            ...Xk,
            detail: `${OJ}${kk}`,
            detailItem: null
          }, this.besideMakerById.set(ek, Sk)
        }
        return Sk
      }
      hanging(kk) {
        let {
          info: ek,
          rootName: Ck
        } = kk;
        if (null === ek) return null;
        let Xk = this.afloatByRoot.get(Ck);
        return void 0 === Xk && (Xk = {
          ...ek,
          detail: `${OJ}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(Ck, Xk)), Xk
      }
      rowsOf(kk, ek) {
        if (null === ek) return vJ;
        const Ck = `${kk}|${ek}`;
        let Xk = this.rowsByKey.get(Ck);
        if (void 0 === Xk) {
          const Sk = function(kk, ek) {
            var Ck;
            if (!(kk in le)) return [];
            const Xk = null !== (Ck = pe[kk]) && void 0 !== Ck ? Ck : [],
              Sk = new Map;
            for (const wk of fo(kk, ek))
              if ((Xk.includes(wk) || no(wk.output) && Ro(wk.output) > Se(kk)) && Ro(wk.output) <= ek) {
                var Tk;
                const kk = null !== (Tk = Sk.get(wk.output)) && void 0 !== Tk ? Tk : [];
                kk.push(wk.input), Sk.set(wk.output, kk)
              } return ao([...Sk], (kk => {
              let [ek] = kk;
              return -Ro(ek)
            })).map((kk => {
              let [ek, Ck] = kk;
              return {
                output: ek,
                inputs: Ck
              }
            }))
          }(kk, ek);
          Xk = Sk.length > 0 ? Sk : vJ, this.rowsByKey.set(Ck, Xk)
        }
        return Xk
      }
      resolve(kk, ek) {
        const {
          rootId: Ck,
          rootName: Xk
        } = kk.getMetaInfo(ek), Sk = (0, oC.i)(Xk) ? ek : Ck;
        let Tk = this.byRootId.get(Sk);
        const wk = ik();
        if (void 0 === Tk || Tk.nuclear !== wk) {
          var Gk;
          const Ck = function(kk) {
            return lX(DJ, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk)
          }(Xk, kk.blockIdToBlockName(ek));
          Tk = {
            info: Ck,
            rootName: Xk,
            live: null !== Ck && !0 === (null === (Gk = this.live) || void 0 === Gk ? void 0 : Gk.handles(Xk)),
            nuclear: wk
          }, this.byRootId.set(Sk, Tk)
        }
        return Tk
      }
    }
    const FJ = 500;
    var kP = Ck(7323);
    const eP = (0, Xk.memo)((function(kk) {
        var ek, Ck;
        let {
          store: Sk
        } = kk;
        const {
          t: Tk
        } = (0, KS.D)(), [wk, ik] = (0, Xk.useState)(null), {
          top: Gk
        } = (0, kP.O)(wk), [Vk, Yk] = (0, Xk.useState)((() => Sk.get()));
        (0, Xk.useEffect)((() => (Yk(Sk.get()), Sk.subscribe((() => {
          Yk(Sk.get())
        })))), [Sk]);
        const dk = null !== Vk.info;
        (0, Xk.useEffect)((() => {
          if (null === Gk || !dk) return;
          const kk = document.documentElement;
          return kk.style.setProperty("--baf2-look-target-top", `${Gk}px`), () => {
            kk.style.removeProperty("--baf2-look-target-top")
          }
        }), [Gk, dk]);
        const {
          isTouchScreen: uk
        } = (0, oS.r)(["isTouchScreen"]), Kk = (0, wS.m)().length > 0, {
          info: Qk,
          tool: Jk,
          live: Pk,
          wrench: xk,
          atomic: ck
        } = Vk, Ak = Vk.visible && !Kk;
        if (null === Qk) return null;
        const yk = null !== xk.detail ? Tk(xk.detail) : null !== (ek = Vk.plan) && void 0 !== ek && ek.ctrl ? Tk("buildAFactory2Game:lookPlanCtrl") : null !== Qk.detail ? Tk(Qk.detail, null === Qk.detailItem ? void 0 : {
          item: Tk(Qk.detailItem)
        }) : null;
        return (0, Go.jsxs)("div", {
          ref: ik,
          className: VS()("Baf2LookTarget", {
            Visible: Ak
          }),
          style: null === Gk ? void 0 : {
            top: Gk
          },
          "aria-hidden": !Ak,
          children: [(0, Go.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: Tk(Qk.name)
          }), null !== Vk.plan && (0, Go.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Tk(Vk.plan.key, {
              kind: Tk(Vk.plan.kindKey),
              w: String(Vk.plan.w),
              h: String(Vk.plan.h),
              d: String(Vk.plan.d),
              count: String(Vk.plan.count)
            })
          }), void 0 !== (null === (Ck = Vk.plan) || void 0 === Ck ? void 0 : Ck.why) && (0, Go.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Tk(Vk.plan.why)
          }), null !== xk.mode && (0, Go.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Tk(xk.mode)
          }), null !== Jk ? (0, Go.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Tk(Jk.key, {
              item: Tk(Jk.needed),
              held: null === Jk.held ? "" : Tk(Jk.held)
            })
          }) : null !== Pk ? (0, Go.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Tk(Pk.key, zi(Tk, Pk))
          }) : null !== yk && (0, Go.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: yk
          }), ck.length > 0 && (0, Go.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Tk("buildAFactory2Game:lookAtomicRecipes", {
              list: ck.map((kk => {
                let {
                  output: ek,
                  inputs: Ck
                } = kk;
                const Xk = Ck.length > 1 ? ` ${Tk("buildAFactory2Game:recipeMore",{count:String(Ck.length-1)})}` : "";
                return `${Tk((0,tS.d)(Ck[0]))}${Xk} \u2192 ${Tk((0,tS.d)(ek))}`
              })).join(", ")
            })
          }), null !== xk.next && (0, Go.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Tk(xk.next, {
              state: null === xk.nextState ? "" : Tk(xk.nextState),
              use: Tk(uk ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      CP = [],
      XP = [
        [0, -1, 0]
      ];

    function SP(kk) {
      const ek = [kk];
      for (let Ck = 1; Ck <= 4; Ck++) Ck > 1 && ek.push(`${kk}|meta|rot${Ck}`), ek.push(`${kk}|meta|rot${Ck}|Running`);
      return ek
    }

    function oP(kk, ek) {
      return [Math.floor(kk[0] / ek), Math.floor(kk[1] / ek), Math.floor(kk[2] / ek)]
    }

    function TP(kk, ek, Ck) {
      return `${kk},${ek},${Ck}`
    }

    function wP(kk) {
      const ek = kk.split("|")[0];
      if (!kC(ek)) return CP;
      const Ck = le[ek];
      if (He(Ck)) return XP;
      const Xk = oJ(kk);
      return ve(Ck) ? [
        [-Xk[0], -Xk[1], -Xk[2]]
      ] : YS(Ck) ? function(kk, ek) {
        const Ck = kk[0] - 2 * ek[0],
          Xk = kk[2] - 2 * ek[2],
          Sk = [];
        for (let Tk = -1; Tk <= 1; Tk++)
          for (let ek = -1; ek <= 1; ek++) Sk.push([Ck + Tk, kk[1], Xk + ek]);
        return Sk
      }([0, 0, 0], Xk) : CP
    }
    const iP = [.5, .5, .5],
      GP = [.2, .8, .3],
      VP = [.45, 1, .5];
    class YP {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(kk) {
        this.indexed = !0;
        for (const ek of xe)
          for (const Ck of SP(ek)) {
            const ek = kk.blockNameToBlockId(Ck, !0),
              Xk = wP(Ck);
            null !== ek && Xk.length > 0 && (this.offsetsList.push(Xk), this.offsetsIndexById[ek] = this.offsetsList.length)
          }
      }
      onAfterRender(kk, ek) {
        this.indexed || this.index(kk);
        const Ck = performance.now();
        if (Ck - this.lastCheckMs < 100) return;
        this.lastCheckMs = Ck, this.checks++;
        const Xk = kK.k.Jd,
          [Sk, Tk, wk] = oP(ek, Xk);
        let ik = !1;
        const Gk = [];
        let Vk = 0;
        for (let Yk = Sk - 2; Yk <= Sk + 2; Yk++)
          for (let ek = Tk - 1; ek <= Tk + 1; ek++)
            for (let Sk = wk - 2; Sk <= wk + 2; Sk++) {
              const Tk = Vk++,
                wk = TP(Yk, ek, Sk),
                dk = kk.getChunkVersion(Yk, ek, Sk);
              let uk = this.chunks.get(wk);
              null !== dk ? (uk || (uk = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(wk, uk)), uk.seenAt = this.checks, uk.checkedVersion !== dk && (uk.checkedVersion = dk, ik = !0), uk.scannedVersion !== dk && Ck - uk.scannedAt >= 500 && Gk.push({
                slot: Tk,
                entry: uk,
                origin: [Yk * Xk, ek * Xk, Sk * Xk]
              })) : (ik ||= void 0 !== uk, this.chunks.delete(wk))
            }
        this.scanDue(kk, Gk) && (ik = !0);
        for (const [Yk, dk] of this.chunks) dk.seenAt !== this.checks && (ik ||= dk.machines.length > 0, this.chunks.delete(Yk));
        for (const Yk of this.chunks.values())
          for (const [ek, Ck, Xk] of Yk.cellChunks)(Math.abs(ek - Sk) > 2 || Math.abs(Ck - Tk) > 1 || Math.abs(Xk - wk) > 2) && this.watchCellChunk(kk, ek, Ck, Xk) && (ik = !0);
        for (const [Yk, dk] of this.cellChunks) dk.seenAt !== this.checks && this.cellChunks.delete(Yk);
        ik && this.refresh(kk)
      }
      dispose(kk) {
        this.clearMeshes(kk), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(kk, ek) {
        const Ck = Math.max(ek.findIndex((kk => {
          let {
            slot: ek
          } = kk;
          return ek >= this.scanFrom
        })), 0);
        let Xk = 96;
        for (let Sk = 0; Sk < ek.length; Sk++) {
          const {
            slot: Tk,
            entry: wk,
            origin: ik
          } = ek[(Ck + Sk) % ek.length];
          if (Xk -= this.scan(kk, wk, ik), Xk <= 0) {
            this.scanFrom = Tk + 1;
            break
          }
        }
        return ek.length > 0
      }
      scan(kk, ek, Ck) {
        let [Xk, Sk, Tk] = Ck;
        const wk = kK.k.Jd,
          ik = this.hits;
        ik.length = 0;
        const Gk = kk.scanBlocks(Xk, Sk, Tk, Xk + wk, Sk + wk, Tk + wk, this.offsetsIndexById, ik),
          Vk = [];
        for (let Yk = 0; Yk < ik.length; Yk += 4) Vk.push({
          pos: [ik[Yk], ik[Yk + 1], ik[Yk + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[ik[Yk + 3]] - 1]
        });
        return ek.machines = Vk, ek.cellChunks = function(kk, ek) {
          const Ck = new Set,
            Xk = [];
          for (const {
              pos: Sk,
              offsets: Tk
            }
            of kk)
            for (const [kk, wk, ik] of Tk) {
              const Tk = oP([Sk[0] + kk, Sk[1] + wk, Sk[2] + ik], ek),
                Gk = TP(...Tk);
              Ck.has(Gk) || (Ck.add(Gk), Xk.push(Tk))
            }
          return Xk
        }(Vk, wk), ek.scannedVersion = ek.checkedVersion, ek.scannedAt = performance.now(), Math.max(Gk, 1)
      }
      watchCellChunk(kk, ek, Ck, Xk) {
        const Sk = TP(ek, Ck, Xk),
          Tk = kk.getChunkVersion(ek, Ck, Xk),
          wk = this.cellChunks.get(Sk);
        return null === Tk ? this.cellChunks.delete(Sk) : (null === wk || void 0 === wk ? void 0 : wk.version) === Tk ? (wk.seenAt = this.checks, !1) : (this.cellChunks.set(Sk, {
          version: Tk,
          seenAt: this.checks
        }), !0)
      }
      refresh(kk) {
        const ek = function(kk, ek) {
            const Ck = new Set,
              Xk = [];
            for (const {
                pos: Sk,
                offsets: Tk
              }
              of kk)
              for (const [kk, wk, ik] of Tk) {
                const Tk = Sk[0] + kk,
                  Gk = Sk[1] + wk,
                  Vk = Sk[2] + ik,
                  Yk = `${Tk},${Gk},${Vk}`;
                Ck.has(Yk) || (Ck.add(Yk), ek(Tk, Gk, Vk) && Xk.push([Tk, Gk, Vk]))
              }
            return Xk
          }([...this.chunks.values()].flatMap((kk => kk.machines)), ((ek, Ck, Xk) => kk.isBlockInLoadedChunk(ek, Ck, Xk) && 0 === kk.getBlockId(ek, Ck, Xk))),
          Ck = ek.join(";");
        Ck !== this.shownKey && (this.shownKey = Ck, this.clearMeshes(kk), ek.length > 0 && (this.meshes = [this.build(kk, ek, !1), this.build(kk, ek, !0)]))
      }
      build(kk, ek, Ck) {
        const Xk = ek[0],
          Sk = [],
          Tk = [];
        for (const [wk, ik, Gk] of ek)(0, eK.f)(Sk, Tk, [wk - Xk[0] + .5, ik - Xk[1] + .5, Gk - Xk[2] + .5], iP, Ck);
        return kk.createGameMesh({
          positions: Sk,
          indices: Tk
        }, {
          rgb: Ck ? VP : GP,
          alpha: .4
        }, Xk)
      }
      clearMeshes(kk) {
        for (const ek of this.meshes) kk.disposeGameMesh(ek);
        this.meshes = []
      }
    }
    const dP = 1 / .6,
      uP = 200,
      KP = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      QP = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      JP = 2 * Math.PI / 3;
    class PP {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KP;
        this.style = kk, this.particles = null, this.points = new Float32Array(800), this.budget = uP, this.lastMs = 0
      }
      static blade() {
        return new PP(QP)
      }
      jd(kk, ek) {
        const Ck = Math.min(ek.arcStruck, ek.arcPoints.length);
        this.draw(kk, [ek.arcFrom, ...ek.arcPoints], ek.arcPoints.slice(0, Ck))
      }
      onBlade(kk, ek) {
        const [Ck, Xk, Sk] = ek.bladeCentre, [Tk, wk] = ek.bladeFacing, ik = Ck - 1.5 * Tk, Gk = Sk - 1.5 * wk, Vk = Math.atan2(wk, Tk), Yk = [];
        for (let dk = 0; dk <= 8; dk++) {
          const kk = Vk - JP / 2 + JP * dk / 8;
          Yk.push([ik + 2.5 * Math.cos(kk), Xk, Gk + 2.5 * Math.sin(kk)])
        }
        this.draw(kk, Yk, ek.bladeStruck)
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null
      }
      draw(kk, ek, Ck) {
        if (!kk.particlesEnabled() || ek.length < 2) return;
        const Xk = performance.now();
        this.budget = Math.min(uP, this.budget + (Xk - this.lastMs) / 1e3 * uP), this.lastMs = Xk;
        const Sk = [];
        let Tk = 0,
          wk = ek[0];
        for (const xk of ek.slice(1)) {
          const kk = Math.min(48, Math.round(Math.hypot(xk[0] - wk[0], xk[1] - wk[1], xk[2] - wk[2]) * this.style.perBlock));
          Sk.push([wk, xk, kk]), Tk += kk, wk = xk
        }
        const ik = Ck.length;
        Tk += 10 * ik;
        const Gk = Tk > this.budget ? this.budget / Tk : 1;
        if (0 === Tk || Gk * Tk < 1) return;
        const Vk = ek[0],
          [Yk, dk, uk] = Vk,
          Kk = this.points;
        let Qk = 0;
        const Jk = (kk, ek, Ck, Xk) => {
          const Sk = 4 * Qk;
          Kk[Sk] = kk - Yk, Kk[Sk + 1] = ek - dk, Kk[Sk + 2] = Ck - uk, Kk[Sk + 3] = Xk, Qk++
        };
        Sk.forEach(((kk, ek) => {
          let [Ck, Xk, Sk] = kk;
          const Tk = Math.min(Math.floor(Sk * Gk), uP - Qk),
            wk = Math.hypot(Xk[0] - Ck[0], Xk[1] - Ck[1], Xk[2] - Ck[2]),
            ik = 0 === ek && wk > 0 ? Math.min(.5, .1 * wk) / wk : 0;
          for (let Gk = 0; Gk < Tk; Gk++) {
            const kk = ik + (Gk + .5) / Tk * (1 - ik);
            Jk(Ck[0] + (Xk[0] - Ck[0]) * kk, Ck[1] + (Xk[1] - Ck[1]) * kk, Ck[2] + (Xk[2] - Ck[2]) * kk, .15)
          }
        }));
        const Pk = Math.floor(10 * Gk);
        for (let xk = 0; xk < ik; xk++) {
          const [kk, ek, Xk] = Ck[xk];
          for (let Ck = 0; Ck < Pk && Qk < uP; Ck++) Jk(kk, ek, Xk, 2.5)
        }
        this.budget -= Qk, this.particles ??= kk.createParticles(function(kk) {
          const [ek, Ck] = kk.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: kk.life[0] / dP,
            maxLifeTime: kk.life[1] / dP,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [ek[0], ek[1], ek[2], 1],
              maxColor: [Ck[0], Ck[1], Ck[2], 1]
            }, {
              timeFraction: 1,
              minColor: [ek[0], ek[1], ek[2], 0],
              maxColor: [Ck[0], Ck[1], Ck[2], 0]
            }],
            blendMode: Qw.c.Add
          }
        }(this.style), {
          pos: Vk
        }), this.particles.emitPoints(Vk, Kk, Qk)
      }
    }
    const xP = new Set(["Sky Spring"]);

    function cP(kk, ek, Ck) {
      const Xk = kk.split("|")[0];
      return "Air" !== ek || Ck || ! function(kk) {
        const ek = kk.split("|")[0];
        return void 0 !== Ne[ek] || xP.has(ek)
      }(Xk) ? null : kk
    }
    class AP {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(kk) {
        const ek = kk - this.lastTapAt >= 300;
        return this.lastTapAt = kk, ek
      }
    }
    class yP {
      constructor() {
        this.presses = new AP, this.predicted = null
      }
      tap(kk, ek) {
        const Ck = this.presses.isNewPress(ek);
        return Ck && (this.predicted = {
          station: kk,
          at: ek
        }), Ck
      }
      consumeServerOpen(kk, ek) {
        const Ck = this.predicted;
        return !(null === Ck || Ck.station !== kk || ek - Ck.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class UP {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(kk, ek) {
        return kk && (this.thrustAt = ek), ek - this.thrustAt < 200
      }
    }
    const RP = [.1, .05, .1],
      lP = {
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
        blendMode: Qw.c.OneOne
      };
    class pP {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new UP, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      jd(kk, ek) {
        for (const [Ck, Xk] of ek.baf2JetFlames) kk.isLocalPlayer(Ck) || (Xk ? this.lit.add(Ck) : this.lit.delete(Ck))
      }
      onAfterRender(kk, ek) {
        const Ck = performance.now(),
          Xk = this.hold.lit(this.selfThrusting(kk, ek), Ck);
        for (const [Sk, Tk] of this.flames)(Sk === ek ? Xk : this.lit.has(Sk)) || this.setEmitting(Tk, !1), Sk === ek || kk.getPositionView(Sk) ? !Tk.emitting && Ck - Tk.offAt >= 1300 && (Tk.particles.stop(), this.flames.delete(Sk)) : (Tk.particles.dispose(), this.flames.delete(Sk), this.lit.delete(Sk));
        Xk && this.draw(kk, ek, ek);
        for (const Sk of this.lit) this.draw(kk, ek, Sk)
      }
      dispose() {
        for (const kk of this.flames.values()) kk.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(kk, ek) {
        var Ck;
        const Xk = kk.getLocalPlayerMovement();
        return !!Xk && (null !== (Sk = {
          option: null !== (Ck = kk.getClientOption(ek, "jumpHoldThrust")) && void 0 !== Ck ? Ck : null,
          jumping: Xk.jumpHeld,
          onGround: Xk.onGround,
          alive: kk.isAlive(ek)
        }).option && Sk.option.maxUpSpeed >= 0 && Sk.jumping && !Sk.onGround && Sk.alive);
        var Sk
      }
      draw(kk, ek, Ck) {
        var Xk, Sk;
        const Tk = this.pos;
        if (!kk.readDrawnPosition(Ck, Tk)) return;
        const wk = kk.readDrawnPosition(ek, this.camera) ? this.camera : Tk;
        if (!((Tk[0] - wk[0]) ** 2 + (Tk[1] - wk[1]) ** 2 + (Tk[2] - wk[2]) ** 2 < 1600) || !kk.particlesEnabled()) {
          const kk = this.flames.get(Ck);
          return void(kk && this.setEmitting(kk, !1))
        }
        const ik = null !== (Xk = this.flames.get(Ck)) && void 0 !== Xk ? Xk : this.create(kk, Ck, Tk),
          Gk = null !== (Sk = kk.getDrawnHeading(Ck)) && void 0 !== Sk ? Sk : 0,
          Vk = this.at;
        Vk[0] = Tk[0] - .35 * Math.sin(Gk), Vk[1] = Tk[1] + 1.05, Vk[2] = Tk[2] - .35 * Math.cos(Gk), ik.particles.moveTo(Vk), this.setEmitting(ik, !0)
      }
      setEmitting(kk, ek) {
        kk.emitting !== ek && (kk.emitting = ek, ek || (kk.offAt = performance.now()), kk.particles.setEmitRate(ek ? 60 : 0))
      }
      create(kk, ek, Ck) {
        const Xk = {
          particles: kk.createParticles(lP, {
            pos: Ck,
            half: RP
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(ek, Xk), Xk
      }
    }

    function nP(kk) {
      return "Reactor Frame" === mC("reactor", kk)
    }

    function fP(kk) {
      return ZC("reactor", kk) && !nP(kk) && (kk.startsWith("Reactor Glass") || kk.startsWith("Reactor Port"))
    }
    const ZP = "baf2Goal";
    class aP {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [AS.k.subscribe("setDirectionArrow", (kk => {
          let {
            id: ek,
            position: Ck
          } = kk;
          ek === ZP && (this.goal = Ck, this.checkedAt = -1 / 0)
        })), AS.k.subscribe("clearDirectionArrow", (kk => {
          let {
            id: ek
          } = kk;
          null !== ek && ek !== ZP || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const kk of this.subs) AS.k.unsubscribe(kk)
      }
      sideOf(kk, ek, Ck, Xk) {
        const Sk = this.goal;
        if (!Sk) return 0;
        Ck - this.checkedAt > 1e3 && (this.checkedAt = Ck, this.open = function(kk, ek) {
          const [Ck, Xk, Sk] = kk.map(Math.floor);
          if (!fP(ek(Ck, Xk, Sk))) return null;
          for (const [Tk, wk] of [
              [1, 0],
              [0, 1]
            ]) {
            const kk = ek(Ck + Tk, Xk, Sk + wk),
              ik = ek(Ck - Tk, Xk, Sk - wk);
            if (nP(ik) && fP(kk)) return [Tk, 0, wk];
            if (nP(kk) && fP(ik)) return [0 - Tk, 0, 0 - wk]
          }
          return null
        }(Sk, ((ek, Ck, Xk) => kk.blockIdToBlockName(kk.getBlockId(ek, Ck, Xk)))));
        const Tk = this.open;
        if (!Tk) return 0;
        const wk = Xk(Sk);
        if (Math.abs(wk.x - ek.x) > .05 || Math.abs(wk.y - ek.y) > .05) return 0;
        const ik = Xk([Sk[0] + Tk[0], Sk[1], Sk[2] + Tk[2]]).x - wk.x;
        return Math.abs(ik) < .3 ? 0 : ik > 0 ? 1 : -1
      }
    }
    class qP {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new aP, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.pK = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.Nx = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((kk => {
          for (const ek of kk) ek.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(ek.target, ek.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.pK || this.clear()
        }, window.addEventListener("resize", this.Nx)
      }
      onAfterRender(kk, ek) {
        var Ck;
        this.api = kk, this.project = null !== (Ck = null === ek || void 0 === ek ? void 0 : ek.projectWorldPosToScreenPos) && void 0 !== Ck ? Ck : null, this.queued || this.pK || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.pK = !0;
        for (const kk of this.moved.keys()) kk.style.transform = "";
        this.moved.clear();
        for (const kk of this.sideLabels.keys()) kk.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.Nx)
      }
      clear() {
        for (const Tk of this.moved.keys()) Tk.isConnected || this.moved.delete(Tk);
        for (const Tk of this.sideLabels.keys()) Tk.isConnected || this.sideLabels.delete(Tk);
        if (0 === this.arrows.length) return;
        const kk = performance.now(),
          ek = kk - this.refreshedAt > 1e3;
        ek && (this.refreshedAt = kk, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const Ck = this.trackerBox(),
          Xk = this.barsBox(),
          Sk = this.toastBox(ek);
        (Ck || Xk || Sk) && ek && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Tk = 0; Tk < this.arrows.length; Tk++) {
          const ek = this.arrows[Tk];
          this.labelOffsets.set(ek, this.runLabelAside(ek, kk));
          const wk = (Ck ? this.shiftLeftOf(ek, Ck) : 0) || this.shiftOnScreen(ek),
            ik = Math.min(Xk ? this.liftAbove(ek, Xk, wk) : 0, Sk ? this.liftAbove(ek, Sk, wk) : 0),
            Gk = this.moved.get(ek);
          if (0 !== wk || 0 !== ik) {
            const kk = 0 === ik ? `translateX(${wk}px)` : `translate(${wk}px, ${ik}px)`;
            Gk !== kk && (ek.style.transform = kk, this.moved.set(ek, kk))
          } else void 0 !== Gk && (ek.style.transform = "", this.moved.delete(ek))
        }
      }
      trackerBox() {
        var kk, ek;
        const Ck = null !== (kk = this.tracker) && void 0 !== kk && kk.isConnected ? this.tracker : null !== (ek = this.trackers[0]) && void 0 !== ek ? ek : null;
        if (Ck !== this.tracker && this.watch(Ck), this.boxStale && Ck) {
          var Xk, Sk, Tk;
          this.boxStale = !1;
          const kk = Ck.closest(".NoRoom") ? null : Ck.getBoundingClientRect(),
            ek = kk && kk.width > 0 ? null === (Xk = this.hud) || void 0 === Xk ? void 0 : Xk.getBoundingClientRect() : void 0,
            wk = kk && ek ? Math.max(kk.top, ek.top) : null !== (Sk = null === kk || void 0 === kk ? void 0 : kk.top) && void 0 !== Sk ? Sk : 0,
            ik = kk && ek ? Math.min(kk.bottom, ek.bottom) : null !== (Tk = null === kk || void 0 === kk ? void 0 : kk.bottom) && void 0 !== Tk ? Tk : 0;
          this.box = kk && kk.width > 0 && ik > wk ? {
            left: kk.left,
            top: wk,
            right: kk.right,
            bottom: ik
          } : null
        }
        return Ck ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var kk;
          this.barsStale = !1;
          const ek = null === (kk = this.statBars[0]) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
          this.bars = ek && ek.width > 0 && ek.height > 0 ? {
            left: ek.left,
            top: ek.top,
            right: ek.right,
            bottom: ek.bottom
          } : null
        }
        return this.bars
      }
      toastBox(kk) {
        var ek;
        const Ck = null !== (ek = this.toasts[0]) && void 0 !== ek ? ek : null;
        if (Ck !== this.toastEl || kk && Ck) {
          this.toastEl = Ck;
          const kk = null === Ck || void 0 === Ck ? void 0 : Ck.getBoundingClientRect();
          this.toast = kk && kk.width > 0 && kk.height > 0 ? {
            left: kk.left,
            top: kk.top,
            right: kk.right,
            bottom: kk.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(kk, ek, Ck) {
        var Xk;
        const Sk = this.anchorOf(kk);
        if (!Sk) return 0;
        const Tk = Sk.x + Ck + (null !== (Xk = this.labelOffsets.get(kk)) && void 0 !== Xk ? Xk : 0),
          {
            halfWidth: wk,
            labelled: ik
          } = this.extentOf(kk),
          Gk = Sk.y + this.em * (ik ? 6.2 : 3);
        return Gk < ek.top - 6 || Tk + wk < ek.left - 6 || Tk - wk > ek.right + 6 ? 0 : ek.top - 6 - Gk
      }
      watch(kk) {
        var ek, Ck;
        this.tracker && this.sizes.unobserve(this.tracker), null === (ek = this.hud) || void 0 === ek || ek.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = kk, this.hud = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.closest(".Baf2QuestHud")) && void 0 !== Ck ? Ck : null, this.box = null, this.boxStale = !0, kk && this.sizes.observe(kk), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(kk, ek) {
        var Ck;
        const Xk = this.anchorOf(kk);
        if (!Xk) return 0;
        const {
          y: Sk
        } = Xk, Tk = Xk.x + (null !== (Ck = this.labelOffsets.get(kk)) && void 0 !== Ck ? Ck : 0), wk = this.em, {
          halfWidth: ik,
          labelled: Gk
        } = this.extentOf(kk), Vk = Sk - wk, Yk = Tk + ik;
        return Sk + wk * (Gk ? 6.2 : 3) < ek.top || Vk > ek.bottom || Yk < ek.left - 6 || Tk - ik > ek.right ? 0 : Math.max(ek.left - 6 - Yk, 6 - (Tk - ik))
      }
      shiftOnScreen(kk) {
        var ek;
        const Ck = this.anchorOf(kk);
        if (!Ck) return 0;
        const {
          halfWidth: Xk
        } = this.extentOf(kk), Sk = Ck.x + (null !== (ek = this.labelOffsets.get(kk)) && void 0 !== ek ? ek : 0), Tk = Sk + Xk - (this.innerWidth - 6);
        return Tk > 0 ? -Tk : Math.max(0, 6 - (Sk - Xk))
      }
      runLabelAside(kk, ek) {
        var Ck;
        let Xk = null;
        for (let wk = 0; wk < kk.children.length; wk++) kk.children[wk].classList.contains("DirectionArrowLabel") && (Xk = kk.children[wk]);
        if (!Xk) return 0;
        const Sk = kk.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(kk) : null,
          Tk = (Sk && this.api ? this.side.sideOf(this.api, {
            x: Sk.x / this.innerWidth * 100,
            y: Sk.y / this.innerHeight * 100
          }, ek, this.project) : 0) * this.halfWidthOf(Xk);
        return Tk !== (null !== (Ck = this.sideLabels.get(Xk)) && void 0 !== Ck ? Ck : 0) && (Xk.style.transform = 0 === Tk ? "" : `translateX(-50%) translateX(${Tk}px)`, 0 === Tk ? this.sideLabels.delete(Xk) : this.sideLabels.set(Xk, Tk)), Tk
      }
      extentOf(kk) {
        let ek = this.em,
          Ck = !1;
        for (let Xk = 0; Xk < kk.children.length; Xk++) {
          const Sk = kk.children[Xk],
            Tk = Sk.classList.contains("DirectionArrowLabel");
          Ck ||= Tk, (Tk || Sk.classList.contains("DirectionArrowDistance")) && (ek = Math.max(ek, this.halfWidthOf(Sk)))
        }
        return {
          halfWidth: ek,
          labelled: Ck
        }
      }
      halfWidthOf(kk) {
        let ek = this.halfWidths.get(kk);
        return void 0 === ek && (ek = kk.offsetWidth / 2, this.halfWidths.set(kk, ek), this.sizes.observe(kk), this.labels.add(kk)), ek
      }
      forgetGoneLabels() {
        for (const kk of this.labels) kk.isConnected || (this.sizes.unobserve(kk), this.halfWidths.delete(kk), this.labels.delete(kk))
      }
      anchorOf(kk) {
        const ek = kk.style.translate,
          Ck = this.anchors.get(kk);
        if (Ck && Ck.translate === ek && Ck.innerWidth === this.innerWidth && Ck.innerHeight === this.innerHeight) return Ck;
        const Xk = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(ek);
        if (!Xk) return null;
        const Sk = {
          translate: ek,
          x: parseFloat(Xk[1]) / 100 * this.innerWidth,
          y: parseFloat(Xk[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(kk, Sk), Sk
      }
    }
    const bP = "Baf2ArrowText";

    function rP(kk, ek) {
      const Ck = kk.rows.find((kk => kk.current));
      return qk(kk.tutorial) && null !== Ck && void 0 !== Ck && Ck.item && bS(Ck) && nk(Ck.item).includes(ek) ? Ck.item : null
    }
    const MP = new class {
      constructor(kk) {
        this.select = kk, this.picks = new Map
      }
      open(kk, ek, Ck) {
        const Xk = rP(ek, kk);
        null !== Xk && this.nK(kk, Xk, Ck)
      }
      follow(kk, ek) {
        if (ik())
          for (const [Ck, {
              item: Xk,
              had: Sk
            }] of this.picks) {
            const Tk = rP(kk, Ck);
            Tk !== Xk && (null !== Tk && ek(Xk) > Sk ? this.nK(Ck, Tk, ek) : this.picks.delete(Ck))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      nK(kk, ek, Ck) {
        this.picks.set(kk, {
          item: ek,
          had: Ck(ek)
        }), this.select(kk, ek)
      }
    }(yS.o);

    function jP(kk) {
      return ek => {
        let Ck = 0;
        for (const Xk of kk.getInventoryItems())(null === Xk || void 0 === Xk ? void 0 : Xk.name) === ek && (Ck += null === Xk.amount ? 1 : Math.max(Xk.amount, 0));
        return Ck
      }
    }

    function LP(kk, ek, Ck, Xk) {
      var Sk;
      kk.getClientOption(ek, "canCraft") && "inventory" !== (null === (Sk = wS.g.topDialog()) || void 0 === Sk ? void 0 : Sk.menu) && (MP.open(Ck, Xk.get(), jP(kk)), wS.g.toggleDialog("inventory", Ck))
    }
    let zP = null,
      hP = !1;

    function DP(kk) {
      const ek = (0, io.c)();
      kk === zP && ek === hP || (zP = kk, hP = ek, (0, yS.s)(function(kk, ek) {
        const Ck = new Map;
        for (let Xk = kk + 1; Xk <= Sk.length; Xk++) {
          const Sk = qo(Xk, kk, ek);
          if (Sk)
            for (const ek of xk(Xk).unlocks) Ck.set(ek, {
              ...Sk,
              stepsAway: Xk - kk
            })
        }
        return Ck
      }(kk, ek)))
    }

    function EP() {
      return (0, yS.w)(ao(Object.keys(pk), Ro)), () => {
        (0, yS.w)([])
      }
    }

    function sP(kk, ek, Ck) {
      var Xk, Sk;
      const Tk = kk.getTargetedBlock();
      if (!Tk || ! function(kk, ek, Ck) {
          if ("Chest" !== ek) return !1;
          const Xk = kk.split("|")[0];
          if (!kC(Xk) || 0 === le[Xk].outputSlots.length) return !1;
          const Sk = oJ(kk);
          return Ck[0] === Sk[0] && Ck[1] === Sk[1] && Ck[2] === Sk[2]
        }(Ck, null === (Xk = kk.zW(ek)) || void 0 === Xk ? void 0 : Xk.name, Tk.normal)) return !1;
      const [wk, ik, Gk] = Tk.iL, Vk = kk.getBlockId(wk, ik, Gk);
      return 0 === Vk || !0 === (null === (Sk = Zk.h[Vk]) || void 0 === Sk ? void 0 : Sk.canBePlacedOver)
    }
    var IP = Ck(14288);
    const tP = new Set(TC.b);
    class WP {
      constructor(kk) {
        this.toasts = kk, this.lastAt = -1 / 0
      }
      onAltAction(kk, ek, Ck) {
        const Xk = kk.getTargetedBlock();
        if (!Xk || function(kk) {
            const ek = kk.split("|")[0];
            return kC(ek) || null !== KX(ek) || Rk(ek) || TC.b.includes(ek)
          }(Ck) && !tP.has(Ck.split("|")[0])) return;
        const Sk = kk.zW(ek);
        if (!Sk || !tP.has(Sk.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Tk = Sk.typeObj.id,
          [wk, ik, Gk] = Xk.iL,
          Vk = kk.getBlockId(wk, ik, Gk),
          Yk = Zk.h[Vk];
        (0 === Vk || null !== Yk && void 0 !== Yk && Yk.Md || null !== Yk && void 0 !== Yk && Yk.canBePlacedOver) && kk.isSolidToPlayerBlockId(Tk) && kk.canModifyBlockAt(wk, ik, Gk) && kk.hek(wk, ik, Gk, Tk) && !kk.hek(wk, ik, Gk, Tk, ek) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, tk.bd)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, tk.x.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class HP {
      constructor(kk) {
        this.show = kk, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(kk, ek, Ck) {
        var Xk;
        if (!ek) return this.started = null, void this.gatedThisHold.clear();
        if (!kk) return void(this.started = null);
        const Sk = `${kk.x},${kk.y},${kk.z},${kk.held}`;
        if (Sk === this.started) return;
        this.started = Sk;
        const Tk = pX(kk.y) ? EJ(kk.block, kk.held, kk.level) : null;
        if (null === Tk || this.gatedThisHold.has(Sk)) return;
        this.gatedThisHold.add(Sk);
        const wk = kk.block.split("|")[0];
        Ck - (null !== (Xk = this.hintedAt.get(wk)) && void 0 !== Xk ? Xk : -1 / 0) < 5e3 || (this.hintedAt.set(wk, Ck), this.show({
          baf2ToastText: sJ(Tk, kk.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var vP = Ck(34);

    function mP(kk, ek) {
      const Ck = [...kk.baf2CoreBankPaused];
      for (const [Sk] of kk.baf2CoreBanked) Ck.push(Sk);
      for (const wk of Sk) {
        for (const {
            item: kk
          }
          of wk.cost) Ck.push(kk);
        for (const kk of wk.newDeposits) Ck.push(kk.block);
        for (const kk of wk.unlocks) Ck.push(kk, fk(kk));
        wk.reward && Ck.push(wk.reward);
        for (const {
            item: kk
          }
          of null !== (Xk = null === (Tk = wk.charge) || void 0 === Tk ? void 0 : Tk.items) && void 0 !== Xk ? Xk : []) {
          var Xk, Tk;
          Ck.push(kk)
        }
      }
      return {
        message: kk,
        itemNames: ek([...new Set(Ck)])
      }
    }
    const OP = "baf2MultiblockGuide";
    const gP = new Map;
    const NP = function(kk, ek, Ck, Sk) {
      let {
        localPlayerId: Tk
      } = Sk;
      const wk = new NT,
        ik = new Dd,
        Vk = new vd,
        Yk = new Wd(Vk),
        dk = (kk, ek) => {
          ek ? Yk.observe(kk) : Yk.unobserve(kk)
        },
        uk = new td,
        Kk = new Od(dk),
        Qk = kk => Kk.covers(kk),
        Jk = new Ku;
      let Pk;
      const xk = new xT(((kk, ek) => {
          Pk.sendMessageToServer(kk, ek)
        })),
        ck = () => {
          xk.send("baf2QuestBookRequest", null)
        },
        yk = kk => {
          xk.send(bk, kk)
        },
        Uk = kk => function(kk, ek, Ck) {
          const Xk = {};
          for (const Sk of Ck) {
            let Ck = gP.get(Sk);
            void 0 === Ck && (Ck = kk.getItemStat(ek, Sk, "displayName"), gP.set(Sk, Ck)), Xk[Sk] = Ck
          }
          return Xk
        }(Pk, Tk, kk),
        lk = new nS(ck),
        pk = new au((() => oS.b.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        nk = new TV(xk, lk, pk),
        fk = new Lu,
        ak = new WP(pk),
        qk = new HP((kk => {
          pk.show(kk, kk.baf2ToastMs)
        })),
        Mk = new Hu(dk),
        jk = new KJ(Mk),
        Lk = new VT,
        zk = new zJ,
        hk = new jT,
        Dk = new Fu({
          read: () => !1 !== vP.f.getItem(OP),
          write: kk => {
            vP.f.setItem(OP, kk)
          }
        }),
        Ek = new RK(Dk),
        sk = new nK(Dk),
        Ik = new mK(Dk, (kk => function(kk, ek) {
          const Ck = Mw(ek.w, ek.h, ek.d),
            Xk = new Uint8Array(Ck);
          for (let Sk = 0; Sk < Ck; Sk++) {
            const Ck = xK(kk, IC(ek, vC(ek, Sk)));
            Xk[Sk] = null === Ck ? 0 : aw(Ck)
          }
          return Xk
        }(Pk, kk)), yk),
        Hk = new OK(Dk, yk),
        vk = new HK,
        mk = (kk, ek) => {
          let [Ck, Xk, Sk] = kk;
          vk.answered(ek) || pk.show({
            baf2ToastText: [(0, tk.bd)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: Ck,
                h: Xk,
                d: Sk
              }
            }, tk.x.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      Ik.onSizeNotTaken(mk), Hk.onSizeNotTaken(mk);
      const Ok = new FK,
        gk = new bQ(Dk),
        Fk = new MQ,
        ke = new HQ(Fk),
        ee = new XJ,
        Xe = new QJ,
        Se = new pJ(Xe),
        oe = new LJ(Xe),
        ie = Xe.lookSource(),
        Ge = new BJ({
          handles: kk => ie.handles(kk) || kk === Wk,
          line: (kk, ek) => kk === Wk ? function(kk, ek, Ck) {
            var Xk;
            const Sk = Bk(null === (Xk = ek.at(Ck)) || void 0 === Xk ? void 0 : Xk.item);
            return null === Sk ? {
              key: `${OJ}lookFarmEmpty`
            } : {
              key: kk.blockIdToBlockName(kk.getBlockId(Ck[0], Ck[1], Ck[2])).endsWith("|Running") ? `${OJ}lookFarmRunning` : `${OJ}lookFarmWaiting`,
              keys: {
                mob: Nk(Sk)
              }
            }
          }(Pk, Mk, ek) : ie.line(kk, ek),
          version: () => ie.version() + Mk.version()
        }, (kk => ZK(Dk.all(), kk, (kk => xK(Pk, kk)))), (() => lk.get().tier)),
        Ve = new JQ,
        Ye = new YP,
        ue = new PP,
        Ke = PP.blade(),
        Qe = new pP,
        Je = new Du,
        Pe = new qP,
        ce = new yP,
        Ae = new AP;
      let ye = -1 / 0,
        Ue = -1 / 0,
        Re = -1 / 0;
      const pe = () => {
          xk.send(Ce, {
            baf2IslandsAction: "close"
          }), Re = Date.now()
        },
        ne = [];

      function fe(kk) {
        var ek, Ck, Xk, Sk, Tk, wk, Gk;
        "core" === (null === (ek = ik.get()) || void 0 === ek ? void 0 : ek.kind) && "core" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && xk.send(Ak, {
          baf2CoreAction: "close"
        }), "power" === (null === (Ck = ik.get()) || void 0 === Ck ? void 0 : Ck.kind) && "power" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && xk.send("baf2PowerClose", null), "water" === (null === (Xk = ik.get()) || void 0 === Xk ? void 0 : Xk.kind) && "water" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && xk.send(Te.C, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (Sk = ik.get()) || void 0 === Sk ? void 0 : Sk.kind) && "terminal" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && xk.send(we, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (Tk = ik.get()) || void 0 === Tk ? void 0 : Tk.kind) && "islands" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && pe();
        const Vk = Xe.getStatus();
        "collider" === (null === (wk = ik.get()) || void 0 === wk ? void 0 : wk.kind) && "collider" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && Vk && xk.send(de, {
          baf2ColAt: Vk.baf2ColAt,
          baf2ColAction: "close"
        });
        const Yk = kk => "reactor" === kk || "battery" === kk;
        if (Yk(null === (Gk = ik.get()) || void 0 === Gk ? void 0 : Gk.kind) && !Yk(null === kk || void 0 === kk ? void 0 : kk.kind)) {
          var dk, uk, Kk;
          const kk = "reactor" === (null === (dk = ik.get()) || void 0 === dk ? void 0 : dk.kind) ? null === (uk = Ik.get()) || void 0 === uk ? void 0 : uk.status.baf2RxAt : null === (Kk = Hk.get()) || void 0 === Kk ? void 0 : Kk.status.baf2BatAt;
          kk && yk(rk(kk, "close"))
        }
        "quests" === (null === kk || void 0 === kk ? void 0 : kk.kind) && ck(), ik.set(kk), null === kk && fk.release()
      }

      function Ze() {
        (0, SS.m)(), fe(null)
      }
      let ae = new Set,
        qe = !1;
      const be = {
        onCreate: kk => {
          Pk = kk, Pk.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const ek of xe) {
            const kk = le[ek].inputSlots ? dw(wk) : Gw(ek, wk, Lk, xk);
            ne.push((0, CS.d)(ek, kk))
          }
          ne.push((0, SS.P)((0, Xk.createElement)(Xk.Fragment, null, (0, Xk.createElement)(Bd, {
            controller: Kk
          }), (0, Xk.createElement)(Ou, {
            store: Mk
          }), (0, Xk.createElement)(eP, {
            store: Ge
          }), (0, Xk.createElement)(fu, {
            store: lk
          }), (0, Xk.createElement)(Mu, {
            store: pk
          }), (0, Xk.createElement)(zu, {
            store: fk
          }), (0, Xk.createElement)(su, {
            store: Je
          }), (0, Xk.createElement)(BK, {
            store: Ok
          }), (0, Xk.createElement)(jQ, {
            store: Fk
          })), {
            content: (0, Xk.createElement)(Ed, {
              requests: xk,
              store: ik,
              power: Lk,
              water: hk,
              reactor: Ik,
              battery: Hk,
              collider: Xe,
              terminal: zk,
              quests: lk,
              tutorial: nk,
              close: SS.p,
              leave: () => {
                fk.dropHeld(), (0, SS.m)()
              },
              askIslands: () => {
                Re = -1 / 0, ye = Date.now(), xk.send(Ce, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, SS.m)(), wS.g.openPage(CC.q.SOCIAL)
              },
              showCore: kk => {
                fe({
                  kind: "core",
                  core: kk
                }), xk.send(Ak, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              fe(null)
            }
          })), ne.push((0, XS.r)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              fe({
                kind: "quests"
              }), (0, SS.A)()
            }
          })), ne.push(function(kk, ek) {
            let Ck = null,
              Xk = () => {};
            const Sk = ek => {
              var Sk;
              let {
                tutorial: Tk,
                tutorialKnown: wk
              } = ek;
              (null === (Sk = Ck) || void 0 === Sk ? void 0 : Sk.tutorial) === Tk && Ck.tutorialKnown === wk || (Ck = {
                tutorial: Tk,
                tutorialKnown: wk
              }, Xk = (0, XS.r)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: SV[Tk],
                icon: {
                  kind: "icon",
                  name: XV[Tk]
                },
                iconOnly: !0,
                disabled: !wk,
                className: "Baf2TutorialButton",
                onClick: () => {
                  kk.next()
                }
              }))
            };
            Sk(ek.get());
            const Tk = AS.k.subscribe(RS, Sk);
            return () => {
              AS.k.unsubscribe(Tk), Xk()
            }
          }(nk, lk)), qe = !1, ne.push((0, io.g)((() => {
            null !== zP && DP(zP)
          }))), ne.push(EP()), ne.push(sS()), ne.push(function(kk) {
            const ek = jP(kk),
              Ck = AS.k.subscribe(RS, (kk => {
                MP.follow(kk, ek)
              }));
            return () => {
              AS.k.unsubscribe(Ck), MP.clear()
            }
          }(Pk)), ne.push(function() {
            const kk = document.documentElement,
              ek = (0, Ju.d)(".InvenBodyRight", [], (() => {
                const ek = document.querySelector(".InvenBodyRight");
                ek && kk.style.setProperty("--baf2-backpack-width", `${ek.offsetWidth}px`)
              }));
            return () => {
              ek(), kk.style.removeProperty("--baf2-backpack-width")
            }
          }()), ne.push(function() {
            const kk = document.documentElement;
            return kk.classList.add(bP), () => {
              kk.classList.remove(bP)
            }
          }()), ne.push((() => {
            Yk.dispose(), Vk.dispose()
          })), Jk.start(Pk), ne.push((() => {
            Jk.dispose(), Qe.dispose(), jk.dispose()
          }))
        },
        onClose: () => {
          (0, yS.t)([]), DS = null, hS = new Set, zP = null, (0, yS.s)(new Map), gP.clear();
          for (const kk of ne) kk();
          lk.dispose(), Ge.dispose(), pk.dispose(), fk.dispose(), Ve.dispose(), Ye.dispose(Pk), Ek.dispose(Pk), sk.dispose(Pk), gk.dispose(Pk), ke.dispose(Pk), Fk.dispose(), ee.dispose(), Dk.dispose(), Ik.dispose(), Hk.dispose(), Ok.dispose(), ue.dispose(), Ke.dispose(), Je.dispose(), Se.dispose(Pk), oe.dispose(Pk), Xe.dispose(), Pe.dispose()
        },
        onAfterRender: (kk, ek) => {
          var Ck, Xk, Sk;
          try {
            Jk.onAfterRender(ek)
          } catch (Vk) {
            console.error("Error drawing BAF2 belt items", Vk)
          }
          try {
            Qe.onAfterRender(Pk, Tk)
          } catch (Vk) {
            console.error("Error drawing BAF2 jet flames", Vk)
          }
          qe || (qe = !0, xk.send("baf2ClientReady", null));
          const wk = Pk.getPositionView(Tk);
          Kk.onAfterRender(ek, wk, uk), Mk.onAfterRender(ek, wk, uk, Qk), Yk.run(uk), Ve.onAfterRender(Pk, wk), Ye.onAfterRender(Pk, wk), jk.onAfterRender(Pk, wk), Ek.onAfterRender(Pk, wk), sk.onAfterRender(Pk, Tk, wk), gk.onAfterRender(Pk, Tk, wk), ke.onAfterRender(Pk, Tk), ee.onAfterRender(Pk, wk), lk.onPlayerY(wk[1]), Se.onAfterRender(Pk), oe.onAfterRender(Pk, Tk, wk);
          const Gk = Pk.getTargetedBlock();
          Ge.onAfterRender(Pk, Tk, null !== (Ck = null === Gk || void 0 === Gk ? void 0 : Gk.jH) && void 0 !== Ck ? Ck : 0, null !== (Xk = null === Gk || void 0 === Gk ? void 0 : Gk.position) && void 0 !== Xk ? Xk : null), Pe.onAfterRender(Pk, ek), qk.onMining(function(kk, ek) {
            var Ck, Xk;
            const Sk = kk.getMiningBlock();
            if (!Sk) return null;
            const Tk = (0, Zk.f)(kk.getBlockId(Sk[0], Sk[1], Sk[2])),
              wk = null !== (Ck = null === (Xk = kk.zW(ek)) || void 0 === Xk ? void 0 : Xk.name) && void 0 !== Ck ? Ck : null,
              ik = kk.getItemStat(ek, Tk.split("|")[0], "harvestLevel");
            return {
              block: Tk,
              x: Sk[0],
              y: Sk[1],
              z: Sk[2],
              held: wk,
              level: ik
            }
          }(Pk, Tk), Pk.isMining(), performance.now()), "dropMap" === (null === (Sk = ik.get()) || void 0 === Sk ? void 0 : Sk.kind) && pX(wk[1]) && Ze()
        },
        onPlayerChangeBlock: (kk, ek, Ck, Xk, Sk, wk) => {
          kk === Tk && function(kk, ek, Ck, Xk, Sk, Tk, wk) {
            const ik = cP(Tk, wk, kk.isPlayerCrouching(ek));
            if (null === ik) return;
            if (kk.Ed(Ck, Xk, Sk, ik), !kk.getClientOption(ek, "canPickUpItems")) return;
            const Gk = Ne[ik.split("|")[0]];
            var Vk, Yk, dk;
            void 0 !== Gk && (Vk = kk.getInventoryItems(), Yk = Gk, dk = kK.k.maxItemStackSize, kk.getInventoryFreeSlotCount(ek) > 0 || Vk.some((kk => null !== kk && kk.name === Yk && null !== kk.amount && kk.amount < dk))) && kk.playSound(ek, (0, IP.d)("pickUp"), .5, 1)
          }(Pk, kk, ek, Ck, Xk, Sk, wk)
        },
        onPlayerAltAction: (kk, ek, Ck, Xk, Sk) => {
          var wk, ik;
          if (!Pk.getClientOption(Tk, "canPickUpItems")) return;
          const Gk = null !== (wk = null === (ik = Pk.zW(Tk)) || void 0 === ik ? void 0 : ik.name) && void 0 !== wk ? wk : null,
            Vk = function(kk, ek) {
              const Ck = kk.split("|")[0];
              return Rk(Ck) && ek !== vX && "Sky Pack" !== ek ? Ck : null
            }(Sk, Gk);
          if (null !== Vk) return void(ce.tap(Vk, performance.now()) && LP(Pk, Tk, Vk, lk));
          if (!aX(Gk)) return;
          const Yk = Ae.isNewPress(performance.now()),
            dk = function(kk, ek, Ck) {
              return !aX(ek) || Ck ? null : DX(kk)
            }(Sk, Gk, Pk.isPlayerCrouching(Tk));
          null !== dk && Yk && Pk.Ed(ek, Ck, Xk, dk)
        },
        onPlayerAttemptAltAction: (kk, ek, Ck, Xk, Sk) => {
          if (function(kk, ek, Ck, Xk, Sk) {
              "Workbench" === Xk.split("|")[0] && kk.getClientOption(Ck, "canCraft") && (MP.open("Workbench", Sk.get(), jP(kk)), ek.send("baf2WorkbenchOpened", null))
            }(Pk, xk, Tk, Sk, lk), sP(Pk, Tk, Sk)) return "preventAction";
          ak.onAltAction(Pk, Tk, Sk)
        },
        onReceivedMessageFromServer: (kk, ek) => {
          if ("baf2MachineStatus" === kk) {
            var Ck, Xk, Sk, Vk, Yk, dk, uk, Qk, ck, Ak, yk, Rk, nk, Zk, ak, qk;
            const kk = ek,
              Tk = kk.baf2MachineTaught;
            wk.set(kk.baf2MachinePos, {
              status: kk.baf2MachineStatus,
              power: null !== (Ck = kk.baf2MachinePower) && void 0 !== Ck ? Ck : null,
              opLeftMs: null !== (Xk = kk.baf2MachineOpLeftMs) && void 0 !== Xk ? Xk : null,
              dug: kk.baf2MachineYield ? {
                item: kk.baf2MachineYield,
                name: Uk([kk.baf2MachineYield])[kk.baf2MachineYield]
              } : null,
              powerCap: null !== (Sk = kk.baf2MachinePowerCap) && void 0 !== Sk ? Sk : null,
              powerRates: null !== (Vk = kk.baf2MachinePowerRates) && void 0 !== Vk ? Vk : null,
              coupled: !0 === kk.baf2MachineCoupled,
              couplerLevel: null !== (Yk = kk.baf2MachineCoupler) && void 0 !== Yk ? Yk : 1,
              taught: Tk,
              taughtName: Tk ? Uk([Tk])[Tk] : null,
              tier: null !== (dk = kk.baf2MachineTier) && void 0 !== dk ? dk : null,
              input: null !== (uk = kk.baf2MachineInput) && void 0 !== uk ? uk : null,
              inertCoupler: null !== (Qk = kk.baf2MachineInertCoupler) && void 0 !== Qk ? Qk : null,
              inputShort: null !== (ck = kk.baf2MachineInputShort) && void 0 !== ck ? ck : null,
              field: null !== (Ak = kk.baf2MachineField) && void 0 !== Ak ? Ak : null,
              noSeeds: !0 === kk.baf2MachineNoSeeds,
              fuelFed: !0 === kk.baf2MachineFuelFed,
              fuelFeeds: !0 === kk.baf2MachineFuelFeeds,
              coreFull: !0 === kk.baf2MachineCoreFull,
              waterUnpowered: !0 === kk.baf2MachineWaterUnpowered,
              powerShort: !0 === kk.baf2MachinePowerShort,
              powerWait: !0 === kk.baf2MachinePowerWait,
              reactorPowered: !0 === kk.baf2MachineReactorPowered,
              fuelLeftMs: null !== (yk = kk.baf2MachineFuelLeftMs) && void 0 !== yk ? yk : null,
              burning: null !== (Rk = kk.baf2MachineBurning) && void 0 !== Rk ? Rk : null,
              fuelKeep: null !== (nk = kk.baf2MachineFuelKeep) && void 0 !== nk ? nk : null,
              water: null !== (Zk = kk.baf2MachineWater) && void 0 !== Zk ? Zk : null,
              farm: null !== (ak = kk.baf2MachineFarm) && void 0 !== ak ? ak : null,
              cryo: null !== (qk = kk.baf2MachineCryo) && void 0 !== qk ? qk : null
            })
          } else if ("baf2StationOpen" === kk) {
            const kk = ek.baf2Station;
            ce.consumeServerOpen(kk, performance.now()) || LP(Pk, Tk, kk, lk)
          } else if ("baf2Power" === kk) {
            const kk = ek;
            Lk.set(kk), kk.baf2PowerOpen && (fe({
              kind: "power"
            }), (0, SS.A)())
          } else if (kk === Te.z) {
            const kk = ek;
            hk.set(kk), kk.baf2WaterOpen && (fe({
              kind: "water"
            }), (0, SS.A)())
          } else if ("baf2RxPlans" === kk) {
            var bk, rk, jk;
            const kk = ek;
            Dk.jd(kk);
            const Ck = new Set(kk.baf2RxPlanList.map((kk => {
              let [ek, Ck, Xk] = kk;
              return `${ek},${Ck},${Xk}`
            })));
            Ok.retain(Ck);
            const Xk = null === (bk = ik.get()) || void 0 === bk ? void 0 : bk.kind,
              Sk = "reactor" === Xk ? null === (rk = Ik.get()) || void 0 === rk ? void 0 : rk.status.baf2RxAt : "battery" === Xk ? null === (jk = Hk.get()) || void 0 === jk ? void 0 : jk.status.baf2BatAt : void 0;
            Sk && ae.has(Sk.join(",")) && !Ck.has(Sk.join(",")) && Ze(), ae = Ck
          } else if ("baf2RxStatus" === kk) {
            const kk = ek;
            Ik.set(kk), kk.baf2RxOpen && (fe({
              kind: "reactor"
            }), (0, SS.A)())
          } else if ("baf2BatStatus" === kk) {
            const kk = ek;
            Hk.set(kk), kk.baf2BatOpen && (fe({
              kind: "battery"
            }), (0, SS.A)())
          } else if ("baf2RxAlarm" === kk) Ok.jd(ek);
          else if ("baf2Bomb" === kk) Fk.jd(ek, Pk.getPositionView(Tk));
          else if ("baf2Fallout" === kk) ee.jd(ek);
          else if ("baf2ColBeams" === kk) Xe.onBeams(ek);
          else if ("baf2ColStatus" === kk) {
            const kk = ek;
            var Ek, sk;
            if (Xe.onStatus(kk), kk.baf2ColOpen) Xe.onOpen(null !== (Ek = null === (sk = Pk.zW(Tk)) || void 0 === sk ? void 0 : sk.name) && void 0 !== Ek ? Ek : null), fe({
              kind: "collider"
            }), (0, SS.A)()
          } else if ("baf2Terminal" === kk) {
            const kk = ek;
            var tk;
            if (zk.apply(kk)) kk.baf2TermReset && (fe({
              kind: "terminal"
            }), (0, SS.A)());
            else "terminal" === (null === (tk = ik.get()) || void 0 === tk ? void 0 : tk.kind) && (ik.set(null), (0, SS.m)())
          } else if ("baf2Core" === kk) {
            var Wk;
            const kk = ek;
            if (Gk(!0 === kk.baf2CoreNuclear), function(kk, ek) {
                return "core" === (null === kk || void 0 === kk ? void 0 : kk.kind) && ek.baf2CoreTier > kk.core.message.baf2CoreTier
              }(ik.get(), kk)) return void(0, SS.m)();
            if (kk.baf2CoreRefresh && "core" !== (null === (Wk = ik.get()) || void 0 === Wk ? void 0 : Wk.kind)) return;
            fe({
              kind: "core",
              core: mP(kk, Uk)
            }), kk.baf2CoreRefresh || (0, SS.A)()
          } else if ("baf2WrenchUndo" === kk) {
            const {
              baf2WrenchPos: kk,
              baf2WrenchBlock: Ck
            } = ek;
            Pk.Ed(kk[0], kk[1], kk[2], Ck)
          } else if ("baf2Toast" === kk) {
            const kk = ek;
            vk.heard(performance.now(), kk.baf2ToastMs), pk.show(kk)
          } else if ("baf2Area" === kk) fk.arrive(ek, null !== ik.get());
          else if ("baf2Quest" === kk) {
            const kk = ek;
            Gk(!0 === kk.baf2QuestNuclear), lk.set(kk, function(kk, ek) {
              var Ck, Xk, Sk, Tk, wk;
              const ik = [];
              for (const [, , Yk, , , , , , dk, uk] of kk.baf2QuestSteps) null !== Yk && ik.push(Yk), ik.push(...null !== dk && void 0 !== dk ? dk : [], ...null !== uk && void 0 !== uk ? uk : []);
              kk.baf2QuestReward && ik.push(kk.baf2QuestReward);
              const Gk = null === (Ck = kk.baf2QuestSide) || void 0 === Ck ? void 0 : Ck[2][2];
              Gk && ik.push(Gk), ik.push(...null !== (Xk = null === (Sk = kk.baf2QuestSide) || void 0 === Sk ? void 0 : Sk[2][8]) && void 0 !== Xk ? Xk : [], ...null !== (Tk = null === (wk = kk.baf2QuestSide) || void 0 === wk ? void 0 : wk[2][9]) && void 0 !== Tk ? Tk : []);
              for (const [Yk] of null !== (Vk = kk.baf2QuestAlso) && void 0 !== Vk ? Vk : []) {
                var Vk;
                ik.push(Yk)
              }
              return ek(ik)
            }(kk, Uk)), DP(kk.baf2QuestTier)
          } else if ("baf2Route" === kk) ! function(kk, ek) {
            let {
              baf2RouteCells: Ck,
              baf2RouteInto: Xk
            } = ek;
            0 !== Ck.length && Xk ? kk.setRouteChevrons({
              cells: Ck.map(((kk, ek) => {
                const [Sk, , Tk] = function(kk, ek, Ck) {
                  const Xk = Ck + 1 < kk.length ? kk[Ck + 1] : ek;
                  return [Xk[0] - kk[Ck][0], 0, Xk[2] - kk[Ck][2]]
                }(Ck, Xk, ek);
                return {
                  pos: kk,
                  way: [Sk, Tk]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : kk.setRouteChevrons(null)
          }(Pk, ek);
          else if ("baf2QuestBook" === kk) lk.setBook(ek);
          else if ("baf2Stalls" === kk) Kk.set(ek.baf2StallCells);
          else if (kk === TC.i) Jk.onMoves(ek);
          else if (kk === TC.e) Jk.onLines(ek);
          else if ("baf2Labels" === kk) Mk.jd(ek);
          else if ("baf2DropMap" === kk) fe({
            kind: "dropMap",
            dropMap: ek
          }), (0, SS.A)();
          else if ("baf2Islands" === kk) {
            var mk, gk;
            const kk = ek;
            if (xk.syncIslandEdits(kk.baf2IslandsAnswered), !kk.baf2IslandsOpen && "islands" !== (null === (mk = ik.get()) || void 0 === mk ? void 0 : mk.kind)) return;
            if (kk.baf2IslandsOpen) {
              var Nk, Bk;
              const ek = wS.g.stack(),
                Ck = "other" !== (Ye = {
                  askedAtMs: ye,
                  reaskedAtMs: Ue,
                  nowMs: Date.now(),
                  panel: null !== (Nk = null === (Bk = ik.get()) || void 0 === Bk ? void 0 : Bk.kind) && void 0 !== Nk ? Nk : null,
                  inGameMenu: (0, iS.x)(ek),
                  everythingMenu: (0, iS.k)(ek, CC.q.SHOP) ? "shop" : (0, iS.e)(ek) ? "other" : null,
                  focusInvite: void 0 !== kk.baf2IslandsFocusInvite
                }).everythingMenu && (!!Ye.focusInvite || "islands" === Ye.panel && "clientGame" === Ye.inGameMenu || !(Ye.nowMs - Ye.reaskedAtMs < US.c) && (Ye.nowMs - Ye.askedAtMs < US.c ? "core" === Ye.panel && "clientGame" === Ye.inGameMenu && null === Ye.everythingMenu : "shop" === Ye.everythingMenu || null === Ye.inGameMenu));
              if (ye = -1 / 0, Ue = -1 / 0, !Ck) return void pe()
            }
            const Ck = (we = kk.baf2IslandsOpen, ie = "islands" === (null === (gk = ik.get()) || void 0 === gk ? void 0 : gk.kind), Ge = Re, Ve = Date.now(), we && !ie && Ve - Ge < US.c);
            var ke;
            if (fe({
                kind: "islands",
                islands: kk,
                arrivedAtMs: Date.now(),
                backToCore: uG(ik.get())
              }), Ck && (Re = -1 / 0, Ue = Date.now(), xk.send(Ce, {
                baf2IslandsAction: "open"
              })), kk.baf2IslandsOpen) "clientGame" !== (null === (ke = wS.g.topDialog()) || void 0 === ke ? void 0 : ke.menu) && (0, TS.i)(), (0, SS.A)()
          } else if ("baf2CoopTransfer" === kk) {
            var Se;
            const kk = ek;
            kk.baf2TransferOn ? (fe({
              kind: "transfer",
              transfer: kk,
              arrivedAtMs: Date.now()
            }), (0, SS.A)()) : "transfer" === (null === (Se = ik.get()) || void 0 === Se ? void 0 : Se.kind) && (0, SS.m)()
          } else if ("baf2IslandLeft" === kk) {
            var oe;
            fk.dropHeld(), null !== ik.get() && Ze(), "inventory" === (null === (oe = wS.g.topDialog()) || void 0 === oe ? void 0 : oe.menu) && (0, TS.i)()
          } else "baf2Arc" === kk ? ue.jd(Pk, ek) : "baf2Blade" === kk ? Ke.onBlade(Pk, ek) : "baf2JetFlame" === kk ? Qe.jd(Pk, ek) : "baf2GearPower" === kk && Je.jd(ek);
          var we, ie, Ge, Ve, Ye
        }
      };
      return be
    }
  },
  66340: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      g: () => ik
    });
    var Xk = Ck(156),
      Sk = Ck(40128),
      Tk = Ck(6931);

    function wk(kk) {
      const ek = (0, Tk.d)(kk);
      return (0, Xk.Mb)(kk, void 0 === ek ? void 0 : (0, Sk.displayNameOf)(ek))
    }

    function ik(kk, ek) {
      return kk(wk(ek))
    }
  },
  66382: (kk, ek, Ck) => {
    function Xk(kk, ek, Ck) {
      const Xk = new Set,
        Sk = new ResizeObserver(Ck),
        Tk = () => {
          const ek = new Set(document.querySelectorAll(kk));
          let Tk = !1;
          for (const kk of Xk) ek.has(kk) || (Sk.unobserve(kk), Xk.delete(kk), Tk = !0);
          for (const kk of ek) Xk.has(kk) || (Sk.observe(kk), wk.observe(kk, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Xk.add(kk));
          Tk && Ck()
        },
        wk = new MutationObserver((ek => {
          ek.some((kk => "attributes" === kk.type)) && Ck(), ek.some((ek => function(kk, ek, Ck) {
            if ("childList" !== kk.type) return !1;
            for (const Xk of kk.addedNodes)
              if (Xk instanceof Element && (Xk.matches(ek) || Xk.querySelector(ek))) return !0;
            for (const Xk of kk.removedNodes)
              if (Xk instanceof Element)
                for (const kk of Ck)
                  if (Xk.contains(kk)) return !0;
            return !1
          }(ek, kk, Xk))) && Tk()
        }));
      wk.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const ik of ek) Sk.observe(ik);
      return window.addEventListener("resize", Ck), Tk(), Ck(), () => {
        Sk.disconnect(), wk.disconnect(), window.removeEventListener("resize", Ck)
      }
    }
    Ck.d(ek, {
      d: () => Xk
    })
  },
  66346: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      e: () => ik,
      g: () => wk
    });
    var Xk = Ck(1179);
    const Sk = "(max-height: 420px), (max-width: 650px)";

    function Tk() {
      return (0, Xk.c)(Sk)
    }

    function wk(kk) {
      return (0, Xk.e)(Sk, kk)
    }

    function ik() {
      return (0, Xk.d)(Sk)
    }
  },
  66389: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Qk
    });
    var Xk = Ck(900),
      Sk = Ck(54924);
    const Tk = 1.2,
      wk = {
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
        DG: .5,
        jCk: !1
      },
      ik = {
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
        DG: .5,
        jCk: !1
      },
      Gk = {
        physicsBodyDimensions: {
          width: Xk.k.cK,
          height: Xk.k.AK
        },
        hitBoxDimensions: {
          width: Xk.k.cK + .4,
          height: Xk.k.AK + .6
        },
        eyeHeight: Xk.k.AK * Xk.k.playerEyeToHeightRatio,
        rideHeight: Xk.k.AK - .3,
        DG: .5,
        jCk: !1
      },
      Vk = {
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
        DG: .5,
        jCk: !1
      },
      Yk = {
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
        DG: .5,
        jCk: !1
      },
      dk = {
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
        DG: .5,
        jCk: !1
      },
      uk = {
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
        DG: .5,
        jCk: !1
      },
      Kk = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Xk.k.cK,
            height: Xk.k.AK
          },
          hitBoxDimensions: {
            width: Xk.k.cK + .4,
            height: Xk.k.AK + .6
          },
          eyeHeight: Xk.k.AK * Xk.k.playerEyeToHeightRatio,
          rideHeight: Xk.k.AK - .1,
          DG: Sk.c.DG,
          jCk: !0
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
        },
        Camel: {
          modelScale: Tk,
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
        },
        "Cave Golem": wk,
        "Draugr Zombie": {
          ...Gk,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Gk,
        "Frost Golem": wk,
        "Frost Zombie": {
          ...Gk,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Gk,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Xk.k.cK,
            height: Xk.k.AK
          },
          hitBoxDimensions: {
            width: Xk.k.cK + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          DG: .5,
          jCk: !1
        },
        Wolf: Vk,
        Bear: Yk,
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
          DG: .5,
          jCk: !1
        },
        Stag: dk,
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
          DG: .5,
          jCk: !1
        },
        Gorilla: uk,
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
          DG: .5,
          jCk: !1
        },
        "Draugr Huntress": Gk,
        "Magma Golem": wk,
        "Spirit Golem": wk,
        "Spirit Wolf": Vk,
        "Spirit Bear": Yk,
        "Spirit Stag": dk,
        "Spirit Gorilla": uk,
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Xk.k.cK,
            height: Xk.k.AK
          },
          hitBoxDimensions: {
            width: Xk.k.cK + .4,
            height: Xk.k.AK + .6
          },
          eyeHeight: Xk.k.AK * Xk.k.playerEyeToHeightRatio,
          rideHeight: Xk.k.AK - .1,
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Xk.k.cK,
            height: Xk.k.AK
          },
          hitBoxDimensions: {
            width: Xk.k.cK + .4,
            height: Xk.k.AK + .6
          },
          eyeHeight: Xk.k.AK * Xk.k.playerEyeToHeightRatio,
          rideHeight: Xk.k.AK - .1,
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
        },
        Zombie: {
          ...Gk,
          defaultPose: "zombie"
        },
        Skeleton: Gk,
        Mummy: {
          ...Gk,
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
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
          DG: .5,
          jCk: !1
        },
        "Iron Guardian": ik,
        "Gold Guardian": ik,
        "Diamond Guardian": ik,
        "Moonstone Guardian": ik,
        "Iron Goofy Golem": ik,
        "Gold Goofy Golem": ik,
        "Diamond Goofy Golem": ik,
        "Moonstone Goofy Golem": ik,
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
          DG: .5,
          jCk: !1
        }
      };

    function Qk(kk) {
      return Kk[kk]
    }
  },
  10709: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = {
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);