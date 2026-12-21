export const id = 13;
export const ids = [13];
export const modules = {
  39096: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      g: () => Qk
    });
    const rk = new Map;

    function Yk(kk) {
      var Rk;
      return null === kk ? null : null !== (Rk = rk.get(kk)) && void 0 !== Rk ? Rk : null
    }

    function Qk(kk, Rk) {
      return rk.set(kk, Rk), () => {
        rk.get(kk) === Rk && rk.delete(kk)
      }
    }
  },
  66349: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(46387);
    const Yk = [0, 0, 0];
    class Qk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk;
        this.pool = kk, this.origin = Rk, this.count = 0, this.free = []
      }
      take() {
        var kk;
        const Rk = null !== (kk = this.free.pop()) && void 0 !== kk ? kk : this.count++;
        return Rk >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Rk + 1)), this.hide(Rk), Rk
      }
      release(kk) {
        this.hide(kk), this.free.push(kk)
      }
      write(kk, Rk, jk, Yk) {
        const {
          records: Qk
        } = this.pool, {
          origin: wk
        } = this, Tk = kk * rk.b;
        Qk[Tk] = Rk - wk[0], Qk[Tk + 1] = jk - wk[1], Qk[Tk + 2] = Yk - wk[2], Qk[Tk + rk.d] = 0, this.pool.markDirty(kk)
      }
      hide(kk) {
        this.pool.records[kk * rk.b + rk.d] = 1, this.pool.markDirty(kk)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class wk {
      constructor(kk, Rk, jk) {
        this.api = kk, this.model = Rk, this.initialCapacity = jk, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(kk) {
        let Rk = this.kinds.get(kk);
        if (void 0 === Rk) {
          const jk = this.api.createInstancePool({
            ...this.model,
            item: kk
          }, this.initialCapacity);
          null === jk || void 0 === jk || jk.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Rk = jk && new Qk(jk, this.origin), this.kinds.set(kk, Rk)
        }
        return Rk
      }
      follow(kk) {
        const {
          origin: Rk
        } = this;
        if (Math.abs(kk[0] - Rk[0]) <= 512 && Math.abs(kk[1] - Rk[1]) <= 512 && Math.abs(kk[2] - Rk[2]) <= 512) return !1;
        Rk[0] = Math.floor(kk[0]), Rk[1] = Math.floor(kk[1]), Rk[2] = Math.floor(kk[2]);
        for (const jk of this.kinds.values()) null === jk || void 0 === jk || jk.pool.setOrigin(Rk[0], Rk[1], Rk[2]);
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
  66326: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => sb
    });
    var rk = jk(76);
    const Yk = [{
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
      Qk = 10;
    let wk = !0;

    function Tk() {
      return wk
    }

    function ck(kk) {
      wk = kk
    }
    const yk = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Uk() {
      return wk ? Yk.length : Qk
    }

    function Ak(kk) {
      var Rk, jk;
      return null !== (Rk = null === (jk = Yk[kk - 1]) || void 0 === jk ? void 0 : jk.reactorTier) && void 0 !== Rk ? Rk : 0
    }

    function Ck(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ak(kk) > 0;
      return jk && !wk ? "hidden" : kk <= Rk ? "open" : jk ? Rk < 5 ? "hidden" : Rk < Qk ? "teaser" : "locked" : "locked"
    }

    function Ek(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: rk,
        n: Yk
      } = Dk(kk);
      return {
        key: Rk[rk],
        params: {
          [rk]: jk ? String(Yk) : Yk
        }
      }
    }
    const Gk = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function Lk(kk, Rk) {
      return Ak(kk) > 0 && Rk < Qk
    }

    function Dk(kk) {
      const Rk = Ak(kk);
      if (Rk > 0) return {
        kind: "atomic",
        n: Rk,
        short: `A${Rk}`
      };
      const jk = function(kk) {
        return kk >= 6 && kk <= 10 ? kk - 6 + 1 : 0
      }(kk);
      return jk > 0 ? {
        kind: "stage",
        n: jk,
        short: `S${jk}`
      } : {
        kind: "tier",
        n: kk,
        short: String(kk)
      }
    }

    function bk(kk) {
      return Yk[Math.max(1, Math.min(kk, Yk.length)) - 1]
    }

    function Bk(kk, Rk) {
      return kk < Rk ? function(kk) {
        var Rk;
        return null !== (Rk = Yk[kk]) && void 0 !== Rk ? Rk : null
      }(kk) : null
    }
    const Ik = "baf2CoreRequest";

    function dk(kk) {
      var Rk;
      return null !== (Rk = kk.baf2CoreOpen) && void 0 !== Rk ? Rk : Qk
    }
    const lk = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Sk(kk) {
      return lk.includes(kk)
    }
    const qk = (kk, Rk) => Rk.map((Rk => [Rk, [kk]])),
      nk = Object.fromEntries([...qk("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...qk("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...qk("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...qk("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...qk("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...qk("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...qk("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...qk("Parts Bench", ["Focus Lens"]), ...qk("Machine Bench", ["Laser", "Collider"]), ...qk("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...qk("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...qk("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...qk("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...qk("Tool Bench", ["Mob Cage"]), ...qk("Tool Bench", ["Pocket Terminal"]), ...qk("Tool Bench", ["Comet Beacon"]), ...qk("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function Kk(kk) {
      var Rk;
      return null !== (Rk = nk[kk]) && void 0 !== Rk ? Rk : ["Workbench"]
    }

    function ak(kk) {
      return Kk(kk)[0]
    }
    Yk.slice(1).map(((kk, Rk) => `Core Tier ${Rk+2}`));
    var pk = jk(9674);
    const zk = ["on", "hud", "off"];

    function Fk(kk) {
      return "on" === kk
    }
    const Hk = "baf2RxRequest";

    function Zk(kk, Rk) {
      for (var jk = arguments.length, rk = new Array(jk > 2 ? jk - 2 : 0), Yk = 2; Yk < jk; Yk++) rk[Yk - 2] = arguments[Yk];
      return {
        baf2RxAt: [kk[0], kk[1], kk[2]],
        baf2RxVerb: Rk,
        baf2RxArgs: rk
      }
    }
    const tk = 2,
      Xk = 4,
      xk = 8,
      Jk = 16,
      Nk = 32,
      vk = 64,
      fk = 128,
      ik = 256,
      Vk = 512;
    var sk = jk(472);
    const uk = "Mob Farm",
      Pk = {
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
      mk = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      hk = {
        1: 20,
        2: 60,
        3: 120
      },
      gk = "Caged ",
      ek = " Spawner Block";

    function Wk(kk) {
      return `lifeform:${(0,sk.Qd)(kk)}`
    }

    function Ok(kk) {
      if (!kk) return null;
      if (kk.startsWith(gk)) {
        const Rk = kk.slice(6);
        return mk.includes(Rk) ? Rk : null
      }
      if (kk.endsWith(ek)) {
        const Rk = kk.slice(0, -14);
        return void 0 !== Pk[Rk] ? Rk : null
      }
      return null
    }

    function Mk(kk) {
      return !0 === kk.mobFarm
    }

    function kR(kk, Rk) {
      return hk[Pk[Rk]] * kk.opMs / 1e3
    }
    const RR = new Map;
    const jR = "baf2IslandsRequest",
      rR = "baf2CoopRequest";

    function YR(kk) {
      const Rk = Yk.findIndex((Rk => Rk.unlocks.includes(kk)));
      return Rk < 0 ? 1 : Rk + 1
    }

    function QR(kk) {
      return Math.floor(kk).toLocaleString("en-US")
    }
    var wR = jk(45557);
    const TR = "baf2TerminalRequest";

    function cR(kk, Rk) {
      const jk = "number" === typeof kk ? kk : "one" === kk ? 1 : "stack" === kk ? 99 : Rk;
      return Math.min(Rk, jk)
    }
    const yR = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function UR(kk) {
      return [0, 1, 2, 3].map((Rk => 0 !== (kk & 1 << Rk)))
    }

    function AR(kk) {
      const Rk = [];
      for (let jk = 8; jk + 2 < kk.length; jk += 3) Rk.push([kk[jk], kk[jk + 1], kk[jk + 2]]);
      return {
        focus: [kk[0], kk[1], kk[2]],
        lasers: UR(kk[3]),
        open: UR(kk[4]),
        live: UR(kk[5]),
        on: 1 === kk[6],
        state: yR[kk[7]],
        blockers: Rk
      }
    }
    const CR = "baf2ColRequest",
      ER = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      GR = [{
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
    const LR = "Biomass",
      DR = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function bR(kk) {
      return {
        input: LR,
        inputAmount: 1,
        output: kk,
        outputAmount: 1
      }
    }
    const BR = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      IR = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      dR = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      lR = function(kk, Rk) {
        return {
          input: kk,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: Rk,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      SR = function(kk, Rk) {
        return {
          ...lR(kk, Rk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      qR = IR.map((kk => SR(kk, "Biomass", 2))),
      nR = {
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
          recipes: [lR("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), lR("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), lR("Raw Gold", "Gold Grit", 2), lR("Messy Stone", "Sand"), lR("Gravel", "Sand"), lR("Raw Voltite", "Voltite Dust", 2), lR("Moonstone", "Moonstone Dust", 4), lR("Wheat Seeds", "Fertiliser"), lR("Raw Uranium", "Uranium Grit", 2), SR("Mossy Messy Stone", "Sand"), ...qR],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [lR("Iron Grit", "Iron Bar"), lR("Copper Grit", "Copper Bar"), lR("Gold Grit", "Gold Bar"), lR("Raw Iron", "Iron Bar"), lR("Raw Copper", "Copper Bar"), lR("Raw Gold", "Gold Bar"), lR("Sand", "Glass"), lR("Messy Stone", "Stone"), ...sk.bd.map((kk => lR(kk, "Charcoal", 1, 4))), lR("Wheat", "Bread", 1, 2), ...IR.map(((kk, Rk) => SR(kk, dR[Rk])))],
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
          recipes: [lR("Iron Bar", "Iron Plate"), lR("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [lR("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [lR("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [lR("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), lR("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), lR("Raw Gold", "Gold Grit", 3), lR("Raw Voltite", "Voltite Dust", 3), lR("Messy Stone", "Sand", 2), lR("Gravel", "Sand", 2), lR("Moonstone", "Moonstone Dust", 6), lR("Raw Uranium", "Uranium Grit", 3), SR("Mossy Messy Stone", "Sand", 2), ...qR],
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
          table: ER
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [lR("Coal", "Diamond", 1, 24), lR("Voltite Dust", "Moonstone", 1, 12)],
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
        ...wR.i
      },
      KR = {
        Crusher: [lR("Spent Pellet", "Glow Dust"), lR("Wheat Seeds", "Biomass"), lR("Wheat", "Biomass"), lR("Dead Bush", "Biomass"), lR("Dusk Moss", "Biomass"), lR("Rotten Flesh", "Biomass"), lR("Bone", "Biomass", 2)],
        "Shatter Mill": [lR("Spent Pellet", "Glow Dust"), lR("Wheat Seeds", "Biomass"), lR("Wheat", "Biomass"), lR("Dead Bush", "Biomass"), lR("Dusk Moss", "Biomass"), lR("Rotten Flesh", "Biomass"), lR("Bone", "Biomass", 2), ...sk.bd.map((kk => lR(kk, "Biomass")))],
        Smelter: [lR("Biomass", "Fertiliser", 2)],
        Press: [lR("Coal", "Graphite", 1, 4)]
      },
      aR = "Power Coupler",
      pR = "Advanced Coupler",
      zR = "Nova Coupler",
      FR = [{
        item: aR,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: pR,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: zR,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const HR = new Map;

    function ZR(kk) {
      var Rk, jk;
      return null !== (Rk = null !== (jk = kk.fuelSlot) && void 0 !== jk ? jk : kk.couplerSlot) && void 0 !== Rk ? Rk : null
    }

    function oR(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!kk.couplable) throw new Error(`${kk.kind} takes no Power Coupler`);
      let jk = HR.get(kk);
      jk || (jk = [], HR.set(kk, jk));
      let rk = jk[Rk];
      if (!rk) {
        var Yk;
        const {
          divisor: Qk,
          powerPerS: wk
        } = FR[Rk - 1], Tk = kk.opMs / Qk, ck = void 0 !== kk.fluidMade || void 0 !== kk.cryoMade ? kk.powerPerOp : wk * Tk / 1e3;
        rk = {
          ...kk,
          fuelSlot: null,
          couplerSlot: null !== (Yk = ZR(kk)) && void 0 !== Yk ? Yk : void 0,
          opMs: Tk,
          powerPerOp: ck,
          coupled: !0
        }, Rk > 1 && (rk = {
          ...rk,
          couplerLevel: Rk
        }), jk[Rk] = rk
      }
      return rk
    }
    const tR = new Map;
    const XR = new Map;

    function xR(kk, Rk) {
      if (null === Rk || (jk = Rk, !DR.includes(jk))) return kk;
      var jk;
      let rk = XR.get(Rk);
      return rk || (rk = {
        ...kk,
        recipes: [bR(Rk)]
      }, XR.set(Rk, rk)), rk
    }

    function JR(kk) {
      return !0 === kk.synth
    }
    const NR = (kk, Rk, jk, rk) => ({
        output: kk,
        outputAmount: Rk,
        tier: jk,
        inputs: rk.map((kk => {
          let [Rk, jk] = kk;
          return {
            item: Rk,
            amount: jk
          }
        }))
      }),
      vR = Object.fromEntries([NR("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), NR("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), NR("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), NR("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), NR("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), NR("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), NR("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), NR("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), NR("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), NR("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), NR("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), NR("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), NR("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), NR("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), NR("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), NR("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), NR("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), NR("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), NR("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), NR("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), NR("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), NR("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), NR("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), NR("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), NR("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), NR("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), NR("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), NR("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), NR("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), NR("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((kk => [kk.output, kk]))),
      fR = new Map;

    function iR(kk, Rk) {
      let jk = nR[kk];
      if (Rk.atomic && (jk = function(kk) {
          const Rk = KR[kk.kind];
          if (!Rk) return kk;
          let jk = tR.get(kk.kind);
          if (!jk) {
            const rk = new Set(Rk.map((kk => kk.input))),
              Yk = kk.recipes.filter((kk => !rk.has(kk.input)));
            jk = {
              ...kk,
              recipes: [...Yk, ...Rk]
            }, tR.set(kk.kind, jk)
          }
          return jk
        }(jk)), jk.synth) return xR(jk, Rk.taught);
      if (Rk.coupled && jk.couplable) return oR(jk, Rk.level);
      const rk = jk.inputSlots && null !== Rk.taught ? vR[Rk.taught] : void 0;
      if (!rk) return jk;
      const Yk = `${kk}|${rk.output}`;
      let Qk = fR.get(Yk);
      return Qk || (Qk = {
        ...jk,
        bench: rk
      }, fR.set(Yk, Qk)), Qk
    }
    const VR = ["Diamond", "Moonstone"];

    function sR(kk) {
      return new Set(kk.flatMap((kk => kk.bonus ? [kk.output, kk.bonus.item] : [kk.output])).filter((kk => !VR.includes(kk))))
    }
    const uR = Object.values(nR).flatMap((kk => kk.recipes));
    sR(uR.filter((kk => !0 !== kk.nuclear))), sR([...uR.filter((kk => !0 === kk.nuclear)), ...Object.values(KR).flat()]);

    function PR(kk) {
      return null === kk.inputSlot && void 0 === kk.inputSlots && void 0 === kk.powerMade && void 0 === kk.fluidMade && !kk.treeCutter && void 0 === kk.table
    }

    function mR(kk) {
      return !0 === kk.treeCutter
    }
    const hR = ["Voltite Cell"];

    function gR(kk) {
      var Rk, jk;
      return null !== (Rk = null === (jk = kk.fuels) || void 0 === jk ? void 0 : jk.some((kk => hR.includes(kk)))) && void 0 !== Rk && Rk
    }
    const eR = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(sk.bd.map((kk => [kk, 8e3]))),
        ...Object.fromEntries(sk.sd.map((kk => [kk, 2e3]))),
        "Voltite Cell": 12e4
      },
      WR = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      OR = {
        "Uranium Deposit": 4e3
      };

    function MR(kk) {
      var Rk;
      return null !== (Rk = Object.keys(WR).find((Rk => WR[Rk] === kk))) && void 0 !== Rk ? Rk : null
    }

    function kj(kk) {
      return BR.includes(kk)
    }

    function Rj(kk) {
      return !0 !== kk.nuclear || Tk()
    }
    var jj = jk(460);
    var rj = jk(9749),
      Yj = jk(9689),
      Qj = jk(9755),
      wj = jk(9740);
    const Tj = "Reactor Controller",
      cj = "Reactor Port",
      yj = "Battery Cell",
      Uj = ["fuel", "water", "waste"],
      Aj = {
        fuel: cj,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      Cj = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      Ej = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Gj = "Reactor Frame",
      Lj = "Reactor Glass",
      Dj = {
        edge: [Gj],
        cap: [Lj, cj],
        wall: [Lj, cj],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [Tj]
      },
      bj = {
        edge: [yj],
        cap: [yj],
        wall: [yj],
        inside: [yj],
        ctrl: [yj]
      },
      Bj = ["edge", "cap", "wall", "inside"],
      Ij = ["Reactor Slag"];

    function dj(kk) {
      return Ij.includes(lj(kk))
    }

    function lj(kk) {
      const Rk = kk.indexOf("|");
      return Rk < 0 ? kk : kk.slice(0, Rk)
    }

    function Sj(kk) {
      return lj(kk) === Tj ? "reactor" : null
    }

    function qj(kk) {
      return lj(kk) !== cj ? null : kk.endsWith("|Water") ? "water" : kk.endsWith("|Waste") ? "waste" : "fuel"
    }

    function nj(kk) {
      const Rk = qj(kk);
      return null === Rk ? null : pj(Aj[Uj[(Uj.indexOf(Rk) + 1) % Uj.length]], function(kk) {
        return kk.includes(Kj)
      }(kk))
    }
    const Kj = "|meta|rot1|Formed",
      aj = new Set([Gj, Lj, cj]);

    function pj(kk, Rk) {
      var jk;
      const rk = lj(kk);
      if (!aj.has(rk)) return kk;
      if (rk !== cj) return Rk ? rk + Kj : rk;
      const Yk = null !== (jk = qj(kk)) && void 0 !== jk ? jk : "fuel";
      return Rk ? "fuel" === Yk ? rk + Kj : `${rk}${Kj}|${"water"===Yk?"Water":"Waste"}` : Aj[Yk]
    }

    function zj(kk, Rk) {
      const jk = hj(kk, Rk);
      if ("Air" === jk) return !1;
      const rk = "reactor" === kk ? Dj : bj;
      return Bj.some((kk => rk[kk].includes(jk))) || "reactor" === kk && Ij.includes(jk)
    }

    function Fj(kk) {
      return Ej[kk]
    }

    function Hj(kk) {
      var Rk;
      return null !== (Rk = Cj[kk]) && void 0 !== Rk ? Rk : Cj[1]
    }

    function Zj(kk) {
      const [Rk, , jk] = Hj(kk);
      return [jk, 0, -Rk]
    }

    function oj(kk, Rk, jk, rk, Yk, Qk) {
      return {
        ctrl: [kk[0], kk[1], kk[2]],
        rot: Cj[Rk] ? Rk : 1,
        w: jk,
        h: rk,
        d: Yk,
        cu: Qk[0],
        cv: Qk[1]
      }
    }

    function tj(kk, Rk) {
      return "reactor" === kk ? [Math.floor((Rk - 1) / 2), 0] : [0, 0]
    }

    function Xj(kk, Rk, jk, rk, Yk) {
      let Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk.rot;
      if (jk === kk.w && rk === kk.h && Yk === kk.d && Qk === kk.rot) return kk;
      const [wk] = tj(Rk, kk.w);
      if (kk.cu === wk && kk.cv <= 1) return oj(kk.ctrl, Qk, jk, rk, Yk, tj(Rk, jk));
      const Tk = (kk, Rk) => Math.max(1, Math.min(Rk, kk));
      return oj(kk.ctrl, Qk, jk, rk, Yk, [Tk(kk.cu, jk - 2), 0 === kk.cv ? 0 : Tk(kk.cv, rk - 2)])
    }
    const xj = 11,
      Jj = 2 * xj + 1;
    new Uint8Array(Jj * Jj * Jj);

    function Nj(kk) {
      return kk.w * kk.h * kk.d
    }

    function vj(kk) {
      const Rk = Zj(kk.rot);
      return [kk.ctrl[0] - Rk[0] * kk.cu, kk.ctrl[1] - kk.cv, kk.ctrl[2] - Rk[2] * kk.cu]
    }

    function fj(kk) {
      return kk.cv * kk.d * kk.w + kk.cu
    }

    function ij(kk, Rk) {
      const jk = Rk % kk.w,
        rk = Math.floor(Rk / kk.w) % kk.d;
      return [jk, Math.floor(Rk / (kk.w * kk.d)), rk]
    }

    function Vj(kk, Rk) {
      const [jk, rk, Yk] = ij(kk, Rk), Qk = vj(kk), wk = Hj(kk.rot), Tk = Zj(kk.rot);
      return [Qk[0] + Tk[0] * jk - wk[0] * Yk, Qk[1] + rk, Qk[2] + Tk[2] * jk - wk[2] * Yk]
    }

    function sj(kk, Rk) {
      const jk = vj(kk),
        rk = Hj(kk.rot),
        Yk = Zj(kk.rot),
        Qk = Rk[0] - jk[0],
        wk = Rk[2] - jk[2],
        Tk = Qk * Yk[0] + wk * Yk[2],
        ck = -(Qk * rk[0] + wk * rk[2]),
        yk = Rk[1] - jk[1];
      return Tk < 0 || Tk >= kk.w || yk < 0 || yk >= kk.h || ck < 0 || ck >= kk.d ? -1 : (yk * kk.d + ck) * kk.w + Tk
    }

    function uj(kk, Rk) {
      if (Rk === fj(kk)) return "ctrl";
      const [jk, rk, Yk] = ij(kk, Rk), Qk = 0 === rk || rk === kk.h - 1, wk = Number(0 === jk || jk === kk.w - 1) + Number(Qk) + Number(0 === Yk || Yk === kk.d - 1);
      return wk >= 2 ? "edge" : 1 === wk ? Qk ? "cap" : "wall" : "inside"
    }

    function Pj(kk, Rk) {
      const [jk, rk, Yk] = ij(kk, Rk);
      return 0 === jk || jk === kk.w - 1 || 0 === rk || rk === kk.h - 1 || 0 === Yk || Yk === kk.d - 1 ? -1 : ((rk - 1) * (kk.d - 2) + (Yk - 1)) * (kk.w - 2) + (jk - 1)
    }

    function mj(kk, Rk) {
      const jk = kk.w - 2,
        rk = kk.d - 2,
        Yk = Rk % jk + 1,
        Qk = Math.floor(Rk / jk) % rk + 1;
      return ((Math.floor(Rk / (jk * rk)) + 1) * kk.d + Qk) * kk.w + Yk
    }

    function hj(kk, Rk) {
      const jk = lj(Rk);
      return "reactor" === kk && jk === Tj ? Gj : jk
    }

    function gj(kk, Rk, jk) {
      const rk = "ctrl" === Rk ? lj(jk) : hj(kk, jk);
      return ("reactor" === kk ? Dj : bj)[Rk].includes(rk) ? "ok" : "Air" === rk ? "missing" : zj(kk, jk) ? "wrong" : "blocked"
    }

    function ej(kk, Rk) {
      return "battery" === kk ? yj : "inside" === Rk ? null : function(kk, Rk) {
        if ("inside" === Rk || "ctrl" === Rk || "battery" === kk) return null;
        return "edge" === Rk ? Gj : Lj
      }(kk, Rk)
    }
    const Wj = {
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
      Oj = "Collider",
      Mj = "Laser",
      kr = "Star Alloy",
      Rr = "Glow Dust",
      jr = [Oj, "_Collider Focus"];

    function rr(kk) {
      return jr.indexOf(lj(kk))
    }

    function Yr(kk) {
      return lj(kk) === Mj
    }

    function Qr(kk) {
      return [
        [kk[0], kk[1], kk[2]],
        [kk[0], kk[1] + 1, kk[2]]
      ]
    }
    const wr = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Tr(kk, Rk, jk) {
      const rk = wr[Rk];
      return [kk[0] + rk[0] * jk, kk[1], kk[2] + rk[2] * jk]
    }

    function cr(kk, Rk) {
      if (Rk[1] !== kk[1]) return null;
      const jk = Rk[0] - kk[0],
        rk = Rk[2] - kk[2];
      if (0 !== jk === (0 !== rk)) return null;
      const Yk = Math.abs(jk + rk);
      if (Yk > Wj.LASER_D) return null;
      return {
        dir: rk < 0 ? 0 : jk > 0 ? 1 : rk > 0 ? 2 : 3,
        MT: Yk
      }
    }

    function yr(kk, Rk, jk) {
      const rk = Rk => Math.abs(kk[0] - Rk[0]) <= 1 && Math.abs(kk[1] - Rk[1]) <= 1;
      return rk(Rk) || rk(jk)
    }

    function Ur(kk, Rk) {
      return function(kk, Rk, jk, rk) {
        return [0, 1, 2, 3].map((Yk => {
          for (let Qk = 1; Qk <= Wj.LASER_D; Qk++) {
            const wk = Tr(kk, Yk, Qk);
            if (yr([wk[0], wk[2]], Rk, jk) || !rk(wk)) return !1
          }
          return !0
        }))
      }(Qr(kk)[1], Rk.spawnXZ, Rk.coreXZ, (kk => kk[1] >= rj.q && kk[1] < rj.q + rj.r && kk[0] >= Rk.minXZ[0] && kk[0] <= Rk.maxXZ[0] && kk[2] >= Rk.minXZ[1] && kk[2] <= Rk.maxXZ[1]))
    }
    const Ar = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Cr(kk) {
      return Math.max(48 + 16 * kk, bk(kk).machineAllowance)
    }
    const Er = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Gr(kk) {
      const Rk = kk.split("|")[0];
      return Er.includes(Rk) ? "Solar Panel" : Rk === Qj.b ? "Fluid Pipe" : rr(Rk) >= 0 ? "Collider" : (jk = Rk, Ar.includes(jk) ? Rk : null);
      var jk
    }
    const Lr = "buildAFactory2Game:solarPanelDescription";
    const Dr = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function br(kk, Rk) {
      var jk;
      return null !== (jk = Dr.find((jk => {
        var rk;
        return (null !== (rk = kk.level(jk)) && void 0 !== rk ? rk : 0) >= Rk
      }))) && void 0 !== jk ? jk : null
    }
    const Br = "buildAFactory2Game:";
    let Ir = null;
    const dr = {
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
      lr = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      Sr = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      qr = {
        "Loot Chest": `${Br}lookRuinChestName`
      };

    function nr(kk, Rk) {
      var jk, rk, Yk;
      let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rk;
      if ("Solar Panel" === Gr(Rk)) return {
        name: (0, sk.Td)(kk.displayName("Solar Panel")),
        detail: Lr,
        detailItem: null
      };
      const wk = Rk.endsWith(" Ore"),
        ck = (Ir ??= new Set([...Object.keys((0, Yj.h)()), ...Object.keys((0, Qj.n)())].map((kk => kk.split("|")[0]))), Ir).has(Rk),
        yk = wk || ck ? null : function(kk) {
          var Rk;
          return kk.endsWith(" Log") && !kk.startsWith("Barkless ") ? "lookLog" : kk.endsWith(" Sapling") ? "lookSapling" : kk.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Rk = dr[kk]) && void 0 !== Rk ? Rk : null
        }(Rk);
      if (!kk.isBlock(Rk) || !wk && !ck && null === yk) return null;
      const Uk = null !== (jk = qr[Rk]) && void 0 !== jk ? jk : (0, sk.Wb)(Rk, null !== (rk = kk.displayName(Qk)) && void 0 !== rk ? rk : kk.displayName(Rk));
      if (null !== yk) return {
        name: Uk,
        detail: `${Br}${yk}`,
        detailItem: null
      };
      const Ak = null !== (Yk = lr[Rk]) && void 0 !== Yk ? Yk : Tk() ? Sr[Rk] : void 0;
      if (ck && void 0 !== Ak) return {
        name: Uk,
        detail: `${Br}${Ak}`,
        detailItem: null
      };
      const Ck = WR[Rk];
      if (void 0 !== Ck) return {
        name: Uk,
        detail: `${Br}lookDeposit`,
        detailItem: (0, sk.Wb)(Ck, kk.displayName(Ck))
      };
      const Ek = kk.harvestLevel(Rk);
      if (wk && "rock" === kk.harvestType(Rk) && 0 !== Ek) {
        const Rk = br(kk, null !== Ek && void 0 !== Ek ? Ek : 0);
        if (Rk === Dr[0]) return {
          name: Uk,
          detail: `${Br}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== Rk) return {
          name: Uk,
          detail: `${Br}lookPickaxe`,
          detailItem: (0, sk.Wb)(Rk, kk.displayName(Rk))
        }
      }
      return {
        name: Uk,
        detail: (0, sk.Td)(kk.description(Rk)),
        detailItem: null
      }
    }

    function Kr(kk) {
      return kk < rj.q - 24
    }
    const ar = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const pr = "Wrench",
      zr = "Nova Wrench";

    function Fr(kk) {
      return kk === pr || kk === zr
    }
    const Hr = [...rj.G, "Belt Lift", "Belt Drop"];
    const Zr = ["Belt Lift", "Belt Drop"],
      or = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function tr(kk) {
      return kk.split("|")[0]
    }

    function Xr(kk) {
      const Rk = /\|rot(\d)/.exec(kk);
      return Rk ? Number(Rk[1]) : 1
    }

    function xr(kk) {
      return kk % 4 + 1
    }

    function Jr(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === Rk && "" === jk ? kk : `${kk}|meta|rot${Rk}${jk}`
    }

    function Nr(kk) {
      return tr(kk) === rj.u ? (0, rj.M)(kk) ? "gateRight" : "gateLeft" : (0, rj.R)(kk)
    }

    function vr(kk) {
      const Rk = tr(kk),
        jk = Xr(kk);
      if (rj.G.includes(Rk)) return (0, rj.I)(Rk, xr(jk), null);
      if (Rk === rj.j) return (0, rj.T)(xr(jk), (0, rj.O)(kk));
      if (Rk === rj.y) {
        const rk = or[(0, rj.R)(kk)];
        return null === rk ? Jr(Rk, xr(jk)) : Jr(Rk, jk, rj.B[rk])
      }
      return Rk === rj.u ? (0, rj.M)(kk) ? Jr(Rk, xr(jk)) : Jr(Rk, jk, rj.o) : wj.e.includes(Rk) && !Zr.includes(Rk) || kj(Rk) ? Jr(Rk, xr(jk)) : null
    }

    function fr(kk) {
      return wj.e.includes(kk) || kj(kk) || null !== Gr(kk)
    }

    function ir(kk) {
      return "Solar Panel" === Gr(kk)
    }
    const Vr = "buildAFactory2Game:",
      sr = {
        leftFront: `${Vr}lookSplitDetail_leftFront`,
        frontRight: `${Vr}lookSplitDetail_frontRight`,
        gateRight: `${Vr}lookGateDetail_gateRight`
      };

    function ur(kk, Rk) {
      var jk;
      let rk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Yk = Nr(kk),
        Qk = null === Yk ? null : `${Vr}${Yk.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${Yk}`,
        wk = null === Yk ? null : null !== (jk = sr[Yk]) && void 0 !== jk ? jk : null;
      if (Fr(Rk) && rk) {
        const jk = tr(kk);
        return Rk === zr && Tk() && function(kk) {
          return Hr.includes(tr(kk))
        }(kk) ? {
          mode: Qk,
          detail: wk,
          next: `${Vr}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Qk,
          detail: wk,
          next: fr(jk) && !ir(jk) ? `${Vr}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const ck = Fr(Rk) ? vr(kk) : null;
      if (null === ck) return {
        mode: Qk,
        detail: wk,
        next: null,
        nextState: null
      };
      const yk = Nr(ck);
      return null === yk || Xr(ck) !== Xr(kk) ? {
        mode: Qk,
        detail: wk,
        next: `${Vr}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Qk,
        detail: wk,
        next: `${Vr}lookWrenchNext`,
        nextState: `${Vr}lookWrenchState_${yk}`
      }
    }
    const Pr = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const mr = "Arc Caster",
      hr = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      gr = (Object.values(hr), "Jet Chestplate"),
      er = "Nova Jet Chestplate",
      Wr = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Or = Object.values(Wr);

    function Mr(kk, Rk, jk) {
      return Math.min(function(kk) {
        return Tk() && Ak(kk) >= 5 ? 20 : 10
      }(jk), Math.floor(function(kk, Rk) {
        return Math.max(0, kk) + (Tk() ? Math.max(0, Rk) : 0)
      }(kk, Rk) / 5))
    }

    function kY(kk, Rk, jk) {
      const rk = Mr(Rk, jk, kk),
        Yk = Ak(kk),
        Qk = (Yk >= 3 ? 55 : Yk >= 1 ? 50 : kk >= 8 ? 45 : 30) + rk,
        wk = Math.max(100 + rk, 2 * Qk);
      return {
        arcDamage: Qk,
        arcPierce: kk >= 7 ? 2 : 1,
        arcChain: kk >= 10,
        barrierMax: (Yk >= 4 ? 100 : Yk >= 2 ? 90 : kk >= 9 ? 80 : kk >= 6 ? 60 : 40) + 5 * rk,
        barrierRegenPerS: Yk >= 5 ? 20 : kk >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * rk,
        novaShieldRegenPerS: 32,
        bladeDamage: wk,
        bladePunch: Math.round(.5 * wk),
        forgeRank: rk
      }
    }
    const RY = {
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
    var jY = jk(39096),
      rY = jk(4349),
      YY = jk(4343),
      QY = jk(21),
      wY = jk(2194),
      TY = jk(1386),
      cY = jk(1397),
      yY = jk(1383),
      UY = jk.n(yY);

    function AY(kk) {
      return !0 === kk.field
    }
    const CY = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function EY(kk) {
      return CY.has(kk) ? `buildAFactory2Game:itemPlural_${(0,sk.Qd)(kk)}` : null
    }
    var GY = jk(1528),
      LY = jk(1867),
      DY = jk(2757),
      bY = jk(2571),
      BY = jk(1894),
      IY = jk(42362),
      dY = jk(29),
      lY = jk(42357),
      SY = jk(46397);
    const qY = "baf2QuestView",
      nY = "baf2PlayerY",
      KY = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class aY {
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
      set(kk, Rk) {
        var jk, rk, Yk, Qk, wk, Tk, ck, yk;
        const Uk = JSON.stringify(kk.baf2QuestName) === JSON.stringify(this.view.name),
          Ak = new Set(this.view.rows.filter((kk => kk.done)).map((kk => kk.id))),
          Ck = new Set(this.view.rows.filter((kk => kk.justFinished)).map((kk => kk.id))),
          Ek = kk.baf2QuestSide,
          Gk = null !== Ek && !0 === kk.baf2QuestSideFocus;
        let Lk = !1,
          Dk = 0;
        const bk = kk.baf2QuestSteps.map((kk => {
            const Rk = XY(kk, KY.has(kk[0]) ? kk[0] : "" + Dk++),
              jk = Uk && Rk.done && !Ak.has(Rk.id);
            return Rk.justFinished = jk || Uk && Rk.done && Ck.has(Rk.id), Lk ||= jk, Rk
          })),
          Bk = tY(bk);
        Bk >= 0 && !Gk && (bk[Bk].current = !0);
        const Ik = !Uk && null !== kk.baf2QuestName,
          dk = JSON.stringify(Ek && [Ek[0], Ek[1]]),
          lk = dk === JSON.stringify(null !== (jk = null === (rk = this.view.side) || void 0 === rk ? void 0 : rk.name) && void 0 !== jk ? jk : null),
          Sk = null !== Ek && !this.sidesSeen.has(dk);
        Sk && this.sidesSeen.add(dk), this.serverTutorial = null !== (Yk = kk.baf2QuestTutorial) && void 0 !== Yk ? Yk : "on", (null !== (Qk = kk.baf2QuestTutorialSeq) && void 0 !== Qk ? Qk : 0) >= this.pickSeq && this.endPick();
        const qk = !Uk || !lk || kk.baf2QuestTier !== this.view.tier;
        this.view = {
          name: kk.baf2QuestName,
          rows: bk,
          reward: kk.baf2QuestReward,
          goal: kk.baf2QuestGoal,
          pulse: this.view.pulse + (Lk || Ik ? 1 : 0),
          itemNames: Rk,
          side: Ek && {
            name: [Ek[0], Ek[1]],
            row: {
              ...XY(Ek[2], "side"),
              current: Gk
            },
            goal: null !== (wk = Ek[3]) && void 0 !== wk ? wk : null
          },
          sideCameUpAt: Sk ? Date.now() : this.view.sideCameUpAt,
          tier: kk.baf2QuestTier,
          core: kk.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Tk = kk.baf2QuestAlso) && void 0 !== Tk ? Tk : [],
          depth: null !== (ck = kk.baf2QuestDepth) && void 0 !== ck ? ck : null,
          tutorial: null !== (yk = this.pickedTutorial) && void 0 !== yk ? yk : this.serverTutorial,
          tutorialKnown: !0
        }, this.EA(), Lk && this.scheduleClear(), qk && this.requestBook()
      }
      setTutorial(kk) {
        return this.endPick(), this.pickedTutorial = kk, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.EA()
        }), SY.d), this.view = {
          ...this.view,
          tutorial: kk
        }, this.EA(), this.pickSeq
      }
      onPlayerY(kk) {
        const Rk = Math.floor(kk);
        Rk !== this.playerY && (this.playerY = Rk, this.view.depth && dY.l.EA(nY, Rk))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(kk) {
        this.view = {
          ...this.view,
          chapters: kk.baf2BookChapters
        }, this.EA()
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
          }, this.EA()
        }), 2400)
      }
      EA() {
        dY.l.EA(qY, this.view, !0)
      }
    }

    function pY(kk, Rk) {
      return kk.sideCameUpAt > 0 && Rk - kk.sideCameUpAt < 2400
    }

    function zY(kk) {
      return (null === kk.name || FY(kk)) && null === kk.side && null !== kk.chapters
    }

    function FY(kk) {
      var Rk;
      return "quest_forgeOngoing" === (null === (Rk = kk.name) || void 0 === Rk ? void 0 : Rk[0])
    }

    function HY(kk) {
      return kk.filter((kk => !KY.has(kk.key)))
    }

    function ZY(kk) {
      return kk.key.startsWith("stepCraft")
    }

    function oY(kk, Rk) {
      const jk = new Set,
        rk = kk.side ? [...kk.rows, kk.side.row] : kk.rows;
      for (const Qk of rk)
        if (!Qk.done) {
          !Qk.item || Rk && !ZY(Qk) || jk.add(Qk.item);
          for (const [kk, Rk, rk] of null !== (Yk = Qk.chips) && void 0 !== Yk ? Yk : []) {
            var Yk;
            Rk < rk && jk.add(kk)
          }
        } return jk
    }

    function tY(kk) {
      const Rk = kk.findIndex((kk => !kk.done && !kk.away));
      return Rk >= 0 ? Rk : kk.findIndex((kk => !kk.done))
    }

    function XY(kk, Rk) {
      let [jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak] = kk;
      return {
        id: Rk,
        key: jk,
        params: rk,
        item: Yk,
        amount: Qk,
        total: wk,
        done: Tk,
        chips: null !== ck && void 0 !== ck ? ck : null,
        current: !1,
        away: !0 === yk,
        madeFor: null !== Uk && void 0 !== Uk ? Uk : [],
        also: null !== Ak && void 0 !== Ak ? Ak : [],
        justFinished: !1
      }
    }
    const xY = "baf2QuestItems",
      JY = new Set;
    let NY = new Set,
      vY = null;

    function fY(kk) {
      var Rk;
      const jk = Fk(kk.tutorial),
        rk = jk ? oY(kk, !0) : JY;
      "inventory" === (null === (Rk = TY.g.topDialog()) || void 0 === Rk ? void 0 : Rk.menu) ? (vY = null, (0, lY.s)(rk)) : vY = rk;
      const Yk = jk ? oY(kk, !1) : JY;
      (0, IY.d)(Yk, NY) || (NY = Yk, dY.l.EA(xY, NY))
    }

    function iY() {
      const kk = dY.l.subscribe(qY, fY),
        Rk = dY.l.subscribe("appManagerUpdated|menuStack", (kk => {
          "inventory" === (0, cY.o)(kk) && (() => {
            if (vY) {
              const kk = vY;
              vY = null, (0, lY.s)(kk)
            }
          })()
        }));
      return () => {
        dY.l.unsubscribe(kk), dY.l.unsubscribe(Rk)
      }
    }

    function VY() {
      return (0, BY.b)(xY, (() => NY))
    }
    var sY = jk(66330);
    const uY = [{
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

    function PY(kk, Rk) {
      return [`Deposit Seed (${kk})`, {
        item: WR[`${kk} Deposit`],
        amount: Rk
      }]
    }
    const mY = Object.fromEntries([PY("Coal", 8), PY("Iron", 8), PY("Copper", 8), PY("Gold", 6), PY("Voltite", 4), PY("Uranium", 4)]),
      hY = "Relay Coil",
      gY = new Map;

    function eY(kk) {
      let Rk = gY.get(kk);
      if (!Rk) {
        const jk = Math.max(1, kk);
        Rk = uY.filter((kk => {
          var Rk;
          return jk >= kk.fromTier && jk <= (null !== (Rk = kk.untilTier) && void 0 !== Rk ? Rk : 1 / 0)
        })).map((kk => kk.later && jk >= kk.later.tier ? {
          ...kk,
          weight: kk.later.weight
        } : kk)), gY.set(kk, Rk)
      }
      return Rk
    }

    function WY(kk) {
      return eY(kk).some((kk => {
        let {
          item: Rk
        } = kk;
        return Rk === hY
      }))
    }

    function OY(kk, Rk) {
      var jk, rk;
      const Yk = null !== (jk = null === (rk = uY.find((Rk => Rk.item === kk))) || void 0 === rk ? void 0 : rk.amount) && void 0 !== jk ? jk : 1;
      return Rk && kk === hY ? 2 * Yk : Yk
    }

    function MY(kk) {
      return kk.startsWith("Deposit Seed (")
    }

    function kQ(kk, Rk) {
      const jk = eY(kk);
      return Rk ? jk.filter((kk => Rk(kk.item))) : jk
    }

    function RQ(kk) {
      return kk.reduce(((kk, Rk) => kk + Rk.weight), 0)
    }

    function jQ(kk, Rk) {
      const jk = kQ(kk, Rk),
        rk = RQ(jk);
      return jk.map((kk => ({
        find: kk,
        chance: kk.weight / rk
      })))
    }
    const rQ = 6e4,
      YQ = new Intl.NumberFormat("en-US");

    function QQ(kk, Rk) {
      const jk = kk >= 10 ? Math.round(kk) : Math.round(10 * kk) / 10;
      return 0 === jk ? "0" : `${Rk}${YQ.format(jk)}`
    }

    function wQ(kk) {
      return kk < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? YQ.format(kk) : kk < 1e6 ? `${kk<1e5?Math.floor(kk/100)/10:Math.floor(kk/1e3)}k` : Math.floor(kk / 1e5) / 10 + "M"
    }

    function TQ(kk) {
      return kk < 0 ? "\u2212" + -kk : String(kk)
    }

    function cQ(kk, Rk) {
      const jk = Math.max(1, Math.round(Rk));
      if (jk < 60) return kk("buildAFactory2Game:durationSeconds", {
        seconds: String(jk)
      });
      const rk = Math.round(jk / 60);
      if (rk < 60) return kk("buildAFactory2Game:durationMinutes", {
        minutes: String(rk)
      });
      const Yk = String(Math.floor(rk / 60));
      return rk % 60 === 0 ? kk("buildAFactory2Game:durationWholeHours", {
        hours: Yk
      }) : kk("buildAFactory2Game:durationHours", {
        hours: Yk,
        minutes: String(rk % 60)
      })
    }
    var yQ = jk(66336),
      UQ = jk(1413);

    function AQ(kk, Rk) {
      return null !== kk && kk > Rk + 1
    }

    function CQ(kk) {
      const Rk = 100 * kk;
      return String(Rk <= 0 || Rk >= 1 ? Math.round(Rk) : Math.max(.1, Math.round(10 * Rk) / 10))
    }

    function EQ(kk) {
      let {
        item: Rk,
        amount: jk
      } = kk;
      return (0, UQ.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, UQ.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, UQ.jsx)(DY.c, {
            itemName: Rk,
            amount: 0
          })
        }), jk > 1 && (0, UQ.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", jk]
        })]
      })
    }

    function GQ(kk) {
      let {
        label: Rk,
        names: jk
      } = kk;
      const [Yk, Qk] = (0, rk.useState)(!1), wk = jk.join(" / ");
      return (0, UQ.jsxs)(UQ.Fragment, {
        children: [(0, UQ.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: wk,
          "aria-expanded": Yk,
          onClick: () => {
            Qk(!Yk)
          },
          children: Rk
        }), Yk && (0, UQ.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: wk
        })]
      })
    }

    function LQ(kk) {
      let {
        tier: Rk
      } = kk;
      const {
        t: jk
      } = (0, GY.D)(), {
        key: rk,
        params: Yk
      } = Ek(Rk, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Qk = jk(`buildAFactory2Game:${rk}`, Yk);
      return (0, UQ.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, UQ.jsx)(LY.e, {
          name: "lock"
        }), Qk]
      })
    }
    const DQ = (0, rk.createContext)(null);

    function bQ() {
      const {
        t: kk
      } = (0, GY.D)(), Rk = (0, rk.useContext)(DQ);
      return (0, rk.useEffect)((() => null === Rk || void 0 === Rk ? void 0 : Rk()), [Rk]), (0, UQ.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: kk("buildAFactory2Game:recipeForQuest"),
        "aria-label": kk("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function BQ(kk) {
      let {
        title: Rk,
        count: jk,
        children: Yk,
        startOpen: Qk = !0
      } = kk;
      const {
        t: wk
      } = (0, GY.D)(), [Tk, ck] = (0, rk.useState)((() => Qk && !(0, yQ.c)())), [yk, Uk] = (0, rk.useState)(0), Ak = (0, rk.useCallback)((() => (Uk((kk => kk + 1)), () => {
        Uk((kk => kk - 1))
      })), []);
      return (0, UQ.jsxs)("div", {
        className: UY()("Baf2Recipes", {
          Open: Tk
        }),
        children: [(0, UQ.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            ck(!Tk)
          },
          "aria-expanded": Tk,
          children: [wk("buildAFactory2Game:recipesToggle", {
            title: Rk,
            count: String(jk)
          }), (0, UQ.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Tk ? "\u25be" : "\u25b8"
          })]
        }), Tk && (0, UQ.jsxs)(DQ.Provider, {
          value: Ak,
          children: [(0, UQ.jsx)("ul", {
            className: "Baf2RecipeList",
            children: Yk
          }), yk > 0 && (0, UQ.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, UQ.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), wk("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const IQ = "buildAFactory2Game:",
      dQ = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const lQ = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      SQ = {
        "Uranium Grit": Qk,
        "Raw Uranium": Qk
      };

    function qQ(kk) {
      var Rk;
      return null !== (Rk = SQ[kk]) && void 0 !== Rk ? Rk : Math.max(YR(kk), lQ[kk] ? YR(lQ[kk]) : 1, function(kk) {
        const Rk = Yk.findIndex((Rk => Rk.cost.some((Rk => Rk.item === kk))));
        return Rk > Qk ? Rk : 1
      }(kk))
    }

    function nQ(kk, Rk) {
      return KQ(Rk) ? qQ(Rk) : function(kk) {
        if (dQ.has(kk)) return 1;
        const Rk = Yk.findIndex((Rk => Rk.newDeposits.some((Rk => {
          let {
            block: jk
          } = Rk;
          return jk === kk
        }))));
        return Rk < 0 ? 1 : Rk + 1
      }(kk)
    }

    function KQ(kk) {
      return kk in SQ || Ak(qQ(kk)) > 0
    }

    function aQ(kk, Rk) {
      return iR(kk, {
        coupled: !1,
        taught: null,
        atomic: Tk() && Rk >= 11
      }).recipes
    }

    function pQ(kk, Rk) {
      const jk = Ck(kk, Rk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ak(kk) > 0);
      return "open" === jk || "locked" === jk
    }

    function zQ(kk, Rk) {
      return kk.map(((kk, jk) => ({
        value: kk,
        idx: jk,
        tier: Rk(kk)
      }))).sort(((kk, Rk) => kk.tier - Rk.tier || kk.idx - Rk.idx)).map((kk => {
        let {
          value: Rk
        } = kk;
        return Rk
      }))
    }

    function FQ(kk, Rk, jk) {
      const rk = Ck(kk, Rk);
      if ("hidden" === rk || "open" === rk) return null;
      if ("teaser" === rk) return {
        tag: {
          translationKey: `${IQ}${jk?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${IQ}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const Yk = Ek(kk, {
          tier: jk ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Qk = Ek(kk, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${IQ}${Yk.key}`,
          params: Yk.params
        },
        reason: {
          translationKey: `${IQ}${Qk.key}`,
          params: Qk.params
        }
      }
    }

    function HQ(kk) {
      return !MY(kk)
    }

    function ZQ(kk) {
      let {
        seconds: Rk
      } = kk;
      const {
        t: jk
      } = (0, GY.D)();
      return (0, UQ.jsx)(BQ, {
        title: jk("buildAFactory2Game:recipesCuts", {
          seconds: Rk
        }),
        count: 1,
        children: (0, UQ.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, UQ.jsx)(EQ, {
            item: "Maple Sapling",
            amount: 1
          }), (0, UQ.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, UQ.jsx)(EQ, {
            item: "Maple Log",
            amount: 1
          }), (0, UQ.jsx)("span", {
            className: "Baf2RecipeName",
            children: jk("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function oQ(kk) {
      let {
        fertilised: Rk
      } = kk;
      const {
        t: jk
      } = (0, GY.D)();
      return (0, UQ.jsxs)(BQ, {
        title: jk("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, UQ.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, UQ.jsx)(EQ, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, UQ.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, UQ.jsx)(EQ, {
            item: "Wheat",
            amount: 1
          }), (0, UQ.jsx)(EQ, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, UQ.jsx)("span", {
            className: "Baf2RecipeName",
            children: jk("buildAFactory2Game:recipeField")
          })]
        }), (0, UQ.jsxs)("li", {
          className: UY()("Baf2Recipe", {
            InUse: Rk
          }),
          children: [(0, UQ.jsx)(EQ, {
            item: "Fertiliser",
            amount: 1
          }), (0, UQ.jsx)("span", {
            className: "Baf2RecipeName",
            children: jk("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function tQ(kk) {
      let {
        tier: Rk,
        seconds: jk
      } = kk;
      const {
        t: rk
      } = (0, GY.D)(), Yk = function(kk) {
        return kk >= 5 ? GR : ER
      }(Rk);
      return (0, UQ.jsx)(BQ, {
        title: rk("buildAFactory2Game:recipesBringsUp", {
          seconds: jk
        }),
        count: Yk.length,
        children: Yk.map((kk => {
          let {
            item: Rk,
            chance: jk
          } = kk;
          return (0, UQ.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, UQ.jsx)(EQ, {
              item: Rk,
              amount: 1
            }), (0, UQ.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, sY.e)(rk, Rk)
            }), (0, UQ.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: rk("buildAFactory2Game:recipeChance", {
                percent: CQ(jk)
              })
            })]
          }, Rk)
        }))
      })
    }

    function XQ(kk) {
      let {
        tier: Rk,
        seconds: jk,
        noSeeds: rk,
        doubleRelay: Yk
      } = kk;
      const {
        t: Qk
      } = (0, GY.D)(), wk = VY(), Tk = jQ(Rk, rk ? HQ : void 0), ck = rk && jQ(Rk).length > Tk.length, yk = WY(Rk);
      return (0, UQ.jsxs)(BQ, {
        title: Qk("buildAFactory2Game:recipesRecycles", {
          seconds: jk
        }),
        count: Tk.length,
        children: [Tk.map((kk => {
          let {
            find: Rk,
            chance: jk
          } = kk;
          return (0, UQ.jsxs)("li", {
            className: "Baf2Recipe",
            children: [wk.has(Rk.item) && (0, UQ.jsx)(bQ, {}), (0, UQ.jsx)(EQ, {
              item: Rk.item,
              amount: OY(Rk.item, Yk)
            }), (0, UQ.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, sY.e)(Qk, Rk.item)
            }), (0, UQ.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Qk("buildAFactory2Game:recipeChance", {
                percent: CQ(jk)
              })
            })]
          }, Rk.item)
        })), ck && (0, UQ.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, UQ.jsx)("span", {
            className: "Baf2RecipeName",
            children: Qk("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), yk && (0, UQ.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, UQ.jsx)("span", {
            className: "Baf2RecipeName",
            children: Qk("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function xQ(kk) {
      let {
        tier: Rk,
        seconds: jk
      } = kk;
      const {
        t: rk
      } = (0, GY.D)(), Yk = Object.entries(mY).filter((kk => {
        let [, {
          item: jk
        }] = kk;
        return pQ(qQ(jk), Rk, KQ(jk))
      }));
      return (0, UQ.jsx)(BQ, {
        title: rk("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: jk
        }),
        count: Yk.length,
        children: Yk.map((kk => {
          let [Rk, {
            item: jk,
            amount: Yk
          }] = kk;
          return (0, UQ.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, UQ.jsx)(EQ, {
              item: Rk,
              amount: 1
            }), (0, UQ.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, UQ.jsx)(EQ, {
              item: jk,
              amount: Yk
            }), (0, UQ.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, sY.e)(rk, jk)
            })]
          }, Rk)
        }))
      })
    }

    function JQ(kk) {
      let {
        tier: Rk,
        seconds: jk
      } = kk;
      const {
        t: rk
      } = (0, GY.D)(), Yk = VY(), Qk = zQ(Object.entries(WR).filter((kk => {
        let [jk, rk] = kk;
        return pQ(nQ(jk, rk), Rk, KQ(rk))
      })), (kk => {
        let [Rk, jk] = kk;
        return nQ(Rk, jk)
      }));
      return (0, UQ.jsx)(BQ, {
        title: rk("buildAFactory2Game:recipesDigs", {
          seconds: jk
        }),
        count: Qk.length,
        children: Qk.map((kk => {
          let [jk, Qk] = kk;
          const wk = nQ(jk, Qk),
            Tk = wk > Rk ? wk : null,
            ck = OR[jk],
            yk = null === Tk && Yk.has(Qk);
          return (0, UQ.jsxs)("li", {
            className: UY()("Baf2Recipe", {
              Locked: null !== Tk,
              Far: AQ(Tk, Rk)
            }),
            children: [yk && (0, UQ.jsx)(bQ, {}), (0, UQ.jsx)(EQ, {
              item: jk,
              amount: 1
            }), (0, UQ.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, UQ.jsx)(EQ, {
              item: Qk,
              amount: 1
            }), (0, UQ.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, sY.e)(rk, Qk)
            }), void 0 !== ck && (0, UQ.jsx)("span", {
              className: "Baf2RecipeMore",
              children: rk("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / ck)
              })
            }), null !== Tk && (0, UQ.jsx)(LQ, {
              tier: Tk
            })]
          }, jk)
        }))
      })
    }

    function NQ(kk) {
      var Rk;
      let {
        def: jk,
        seconds: rk
      } = kk;
      const {
        t: Yk
      } = (0, GY.D)();
      return (0, UQ.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, UQ.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (Rk = jk.fuels) && void 0 !== Rk ? Rk : []).map((kk => (0, UQ.jsx)(EQ, {
            item: kk,
            amount: 1
          }, kk))), (0, UQ.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, UQ.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, UQ.jsx)(LY.e, {
              name: "bolt"
            }), Yk("buildAFactory2Game:recipePower", {
              power: QR(jk.powerMade),
              seconds: rk
            })]
          })]
        })
      })
    }

    function vQ(kk) {
      let {
        def: Rk
      } = kk;
      const {
        t: jk
      } = (0, GY.D)();
      return (0, UQ.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, UQ.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, UQ.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, UQ.jsx)(LY.e, {
              name: "bolt"
            }), jk("buildAFactory2Game:recipeMixer", {
              cryo: QQ((0, wR.C)(Rk, Rk.cryoMade), "")
            })]
          })
        })
      })
    }

    function fQ(kk) {
      let {
        def: Rk
      } = kk;
      const {
        t: jk
      } = (0, GY.D)();
      return (0, UQ.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, UQ.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, UQ.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, UQ.jsx)(LY.e, {
              name: "bolt"
            }), jk("buildAFactory2Game:recipeCondenser", {
              power: QQ((0, wR.C)(Rk, Rk.powerPerOp), ""),
              water: QQ((0, wR.C)(Rk, Rk.fluidMade), "")
            })]
          })
        })
      })
    }

    function iQ(kk) {
      let {
        kind: Rk,
        def: jk,
        input: rk,
        tier: Yk,
        noSeeds: Qk = !1,
        doubleRelay: wk = !1
      } = kk;
      const Tk = String(jk.opMs / 1e3);
      return mR(jk) ? (0, UQ.jsx)(ZQ, {
        seconds: Tk
      }) : jk.field ? (0, UQ.jsx)(oQ, {
        fertilised: null !== rk
      }) : jk.table ? (0, UQ.jsx)(tQ, {
        tier: Yk,
        seconds: Tk
      }) : jk.recycles ? (0, UQ.jsxs)(UQ.Fragment, {
        children: [(0, UQ.jsx)(XQ, {
          tier: Yk,
          seconds: Tk,
          noSeeds: Qk,
          doubleRelay: wk
        }), (0, UQ.jsx)(xQ, {
          tier: Yk,
          seconds: Tk
        })]
      }) : PR(jk) ? (0, UQ.jsx)(JQ, {
        tier: Yk,
        seconds: Tk
      }) : void 0 !== jk.fluidMade ? (0, UQ.jsx)(fQ, {
        def: jk
      }) : void 0 !== jk.cryoMade ? (0, UQ.jsx)(vQ, {
        def: jk
      }) : void 0 !== jk.powerMade ? (0, UQ.jsx)(NQ, {
        def: jk,
        seconds: Tk
      }) : (0, UQ.jsx)(VQ, {
        kind: Rk,
        input: rk,
        tier: Yk,
        seconds: Tk
      })
    }

    function VQ(kk) {
      let {
        kind: Rk,
        input: jk,
        tier: rk,
        seconds: Yk
      } = kk;
      const {
        t: Qk
      } = (0, GY.D)(), wk = VY(), Tk = zQ(function(kk) {
        const Rk = new Map;
        for (const Yk of kk) {
          var jk, rk;
          const kk = [Yk.output, Yk.outputAmount, Yk.inputAmount, null === (jk = Yk.bonus) || void 0 === jk ? void 0 : jk.item, null === (rk = Yk.bonus) || void 0 === rk ? void 0 : rk.chance].join("|"),
            Qk = Rk.get(kk);
          Qk ? Qk.inputs.push(Yk.input) : Rk.set(kk, {
            inputs: [Yk.input],
            inputAmount: Yk.inputAmount,
            output: Yk.output,
            outputAmount: Yk.outputAmount,
            bonus: Yk.bonus
          })
        }
        return [...Rk.values()]
      }(aQ(Rk, rk).filter(Rj)), (kk => qQ(kk.output))).filter((kk => pQ(qQ(kk.output), rk, KQ(kk.output))));
      return (0, UQ.jsx)(BQ, {
        title: Qk("buildAFactory2Game:recipesEach", {
          seconds: Yk
        }),
        count: Tk.length,
        children: Tk.map((kk => {
          const Rk = null !== jk && kk.inputs.includes(jk),
            Yk = kk.inputs.length > 3 ? [Rk ? jk : kk.inputs[0]] : kk.inputs,
            Tk = qQ(kk.output) > rk ? qQ(kk.output) : null,
            ck = null === Tk && wk.has(kk.output);
          return (0, UQ.jsxs)("li", {
            className: UY()("Baf2Recipe", {
              InUse: Rk,
              Locked: null !== Tk,
              Far: AQ(Tk, rk)
            }),
            children: [ck && (0, UQ.jsx)(bQ, {}), Yk.map(((Rk, jk) => (0, UQ.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [jk > 0 && (0, UQ.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, UQ.jsx)(EQ, {
                item: Rk,
                amount: kk.inputAmount
              })]
            }, Rk))), Yk.length < kk.inputs.length && (0, UQ.jsx)(GQ, {
              label: Qk("buildAFactory2Game:recipeMore", {
                count: String(kk.inputs.length - Yk.length)
              }),
              names: kk.inputs.filter((kk => !Yk.includes(kk))).map((kk => (0, sY.e)(Qk, kk)))
            }), (0, UQ.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, UQ.jsx)(EQ, {
              item: kk.output,
              amount: kk.outputAmount
            }), (0, UQ.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, sY.e)(Qk, kk.output)
            }), kk.bonus && (0, UQ.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Qk("buildAFactory2Game:recipeBonus", {
                percent: CQ(kk.bonus.chance)
              }), (0, UQ.jsx)(EQ, {
                item: kk.bonus.item,
                amount: 1
              })]
            }), null !== Tk && (0, UQ.jsx)(LQ, {
              tier: Tk
            })]
          }, `${kk.output}|${kk.inputs[0]}`)
        }))
      })
    }

    function sQ(kk) {
      let {
        taught: Rk,
        tier: jk
      } = kk;
      const {
        t: rk
      } = (0, GY.D)(), Yk = VY(), Qk = zQ(Object.values(vR), (kk => kk.tier)).filter((kk => pQ(kk.tier, jk)));
      return (0, UQ.jsx)(BQ, {
        title: rk("buildAFactory2Game:benchCanMake"),
        count: Qk.length,
        startOpen: !1,
        children: Qk.map((kk => {
          const Qk = kk.tier > jk,
            wk = !Qk && Yk.has(kk.output);
          return (0, UQ.jsxs)("li", {
            className: UY()("Baf2Recipe", {
              InUse: kk.output === Rk,
              Locked: Qk,
              Far: AQ(Qk ? kk.tier : null, jk)
            }),
            children: [wk && (0, UQ.jsx)(bQ, {}), (0, UQ.jsx)(EQ, {
              item: kk.output,
              amount: kk.outputAmount
            }), (0, UQ.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, sY.e)(rk, kk.output)
            }), (0, UQ.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), kk.inputs.map((kk => (0, UQ.jsx)(EQ, {
              item: kk.item,
              amount: kk.amount
            }, kk.item))), Qk && (0, UQ.jsx)(LQ, {
              tier: kk.tier
            })]
          }, kk.output)
        }))
      })
    }
    var uQ, PQ, mQ, hQ, gQ;
    const eQ = nR.Generator,
      WQ = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      OQ = 1e3 * (null !== (uQ = eQ.powerMade) && void 0 !== uQ ? uQ : 0) / eQ.opMs,
      MQ = Math.min(...(null !== (PQ = eQ.fuels) && void 0 !== PQ ? PQ : []).map((kk => eR[kk]))) / 1e3,
      kw = nR["Volt Engine"],
      Rw = 1e3 * (null !== (mQ = kw.powerMade) && void 0 !== mQ ? mQ : 0) / kw.opMs,
      jw = eR[null !== (hQ = null === (gQ = kw.fuels) || void 0 === gQ ? void 0 : gQ[0]) && void 0 !== hQ ? hQ : ""] / 1e3;

    function rw(kk) {
      let {
        item: Rk,
        label: jk,
        value: rk,
        note: Yk,
        dim: Qk
      } = kk;
      return (0, UQ.jsxs)("li", {
        className: UY()("Baf2PowerRow", {
          Dim: Qk
        }),
        children: [(0, UQ.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, UQ.jsx)(DY.c, {
            itemName: Rk,
            amount: 0
          })
        }), (0, UQ.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, UQ.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: jk
          }), Yk && (0, UQ.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: Yk
          })]
        }), (0, UQ.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: rk
        })]
      })
    }

    function Yw(kk, Rk, jk, rk) {
      var Yk;
      const Qk = void 0 === rk ? nR[kk] : function(kk, Rk) {
          if (null === Rk) return kk;
          let jk = RR.get(Rk);
          return jk || (jk = {
            ...kk,
            powerPerOp: kR(kk, Rk),
            farmMob: Rk
          }, RR.set(Rk, jk)), jk
        }(nR[kk], rk),
        wk = Rk && Qk.couplable ? oR(Qk, jk) : Qk;
      return 1e3 * (null !== (Yk = wk.powerPerOp) && void 0 !== Yk ? Yk : 0) / wk.opMs
    }

    function Qw(kk) {
      var Rk, jk, rk, Yk, Qk, wk, Tk, ck;
      let {
        message: yk
      } = kk;
      const {
        t: Uk
      } = (0, GY.D)(), Ak = (kk, Rk) => Uk("buildAFactory2Game:powerPerSecond", {
        rate: QQ(kk, Rk)
      }), [Ck, Ek] = yk.baf2PowerGenerators, Gk = yk.baf2PowerGeneratorFuel, Lk = yk.baf2PowerSunPanels, Dk = null !== (Rk = yk.baf2PowerSunShare) && void 0 !== Rk ? Rk : 1, bk = yk.baf2PowerVaults, Bk = yk.baf2PowerUsers, [Ik, dk] = null !== (jk = yk.baf2PowerEngines) && void 0 !== jk ? jk : [0, 0], lk = null !== (rk = yk.baf2PowerEngineCells) && void 0 !== rk ? rk : 0, Sk = null !== (Yk = yk.baf2PowerPads) && void 0 !== Yk ? Yk : 0, qk = null !== (Qk = yk.baf2PowerCharge) && void 0 !== Qk ? Qk : 0, [nk, Kk] = null !== (wk = yk.baf2PowerReactors) && void 0 !== wk ? wk : [0, 0], [ak, pk] = null !== (Tk = yk.baf2PowerBatteries) && void 0 !== Tk ? Tk : [0, 0];
      let zk = Uk("buildAFactory2Game:powerEngineCells", {
        amount: String(lk)
      });
      lk > 0 && dk > 0 && (zk = Uk("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(lk),
        time: cQ(Uk, lk * jw / dk)
      }));
      let Fk = Uk("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Gk)
      });
      Gk > 0 && Ek > 0 && (Fk = Uk("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Gk),
        time: cQ(Uk, Gk * MQ / Ek)
      }));
      const Hk = Ck + Ik + Lk + nk;
      return (0, UQ.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, UQ.jsxs)("section", {
          children: [(0, UQ.jsxs)("h3", {
            children: [Uk("buildAFactory2Game:powerMaking"), (0, UQ.jsx)("span", {
              children: Ak(yk.baf2PowerMadePerS, "+")
            })]
          }), (0, UQ.jsxs)("ul", {
            children: [0 === Hk && (0, UQ.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Uk("buildAFactory2Game:powerNoMakers")
            }), Ck > 0 && (0, UQ.jsx)(rw, {
              item: "Generator",
              label: `${(0,sY.e)(Uk,"Generator")} \xd7${Ck}`,
              note: `${Uk("buildAFactory2Game:powerRunning",{amount:String(Ek)})} \xb7 ${Fk}`,
              value: Ak(Ek * OQ, "+"),
              dim: 0 === Ek
            }), Ik > 0 && (0, UQ.jsx)(rw, {
              item: "Volt Engine",
              label: `${(0,sY.e)(Uk,"Volt Engine")} \xd7${Ik}`,
              note: `${Uk("buildAFactory2Game:powerRunning",{amount:String(dk)})} \xb7 ${zk}`,
              value: Ak(dk * Rw, "+"),
              dim: 0 === dk
            }), Lk > 0 && (0, UQ.jsx)(rw, {
              item: "Solar Panel",
              label: `${(0,sY.e)(Uk,"Solar Panel")} \xd7${Lk}`,
              note: Uk(Dk < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: Ak(4 * Lk * Dk, "+")
            }), nk > 0 && (0, UQ.jsx)(rw, {
              item: "Reactor Frame",
              label: `${Uk("buildAFactory2Game:powerReactors")} \xd7${nk}`,
              note: Uk("buildAFactory2Game:powerRunning", {
                amount: String(Kk)
              }),
              value: Ak(null !== (ck = yk.baf2PowerReactorPerS) && void 0 !== ck ? ck : 0, "+"),
              dim: 0 === Kk
            })]
          })]
        }), (0, UQ.jsxs)("section", {
          children: [(0, UQ.jsxs)("h3", {
            children: [Uk("buildAFactory2Game:powerStorage"), (0, UQ.jsx)("span", {
              children: QR(yk.baf2PowerCap)
            })]
          }), (bk > 0 || ak > 0) && (0, UQ.jsxs)("ul", {
            children: [bk > 0 && (0, UQ.jsx)(rw, {
              item: "Charge Vault",
              label: `${(0,sY.e)(Uk,"Charge Vault")} \xd7${bk}`,
              value: `+${QR(8e3*bk)}`
            }), ak > 0 && (0, UQ.jsx)(rw, {
              item: "Battery Cell",
              label: `${Uk("buildAFactory2Game:powerBatteries")} \xd7${ak}`,
              value: `+${QR(pk)}`
            })]
          })]
        }), (0, UQ.jsxs)("section", {
          children: [(0, UQ.jsxs)("h3", {
            children: [Uk("buildAFactory2Game:powerUsing"), (0, UQ.jsx)("span", {
              children: Ak(yk.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, UQ.jsxs)("ul", {
            children: [0 === Bk.length && 0 === Sk && 0 === qk && (0, UQ.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Uk("buildAFactory2Game:powerNoUsers")
            }), Bk.map((kk => {
              let [Rk, jk, rk, Yk, Qk = 1, wk] = kk, Tk = jk ? Uk(WQ[Qk - 1], {
                name: (0, sY.e)(Uk, Rk)
              }) : (0, sY.e)(Uk, Rk);
              return void 0 !== wk && (Tk = Uk("buildAFactory2Game:powerFarmName", {
                name: Tk,
                mob: Uk(Wk(wk))
              })), (0, UQ.jsx)(rw, {
                item: Rk,
                label: `${Tk} \xd7${rk}`,
                note: Uk("buildAFactory2Game:powerRunning", {
                  amount: String(Yk)
                }),
                value: Yk > 0 ? Ak(Yk * Yw(Rk, jk, Qk, wk), "\u2212") : Uk("buildAFactory2Game:powerIdle"),
                dim: 0 === Yk
              }, `${Rk}|${jk}|${Qk}|${wk}`)
            })), Sk > 0 && (0, UQ.jsx)(rw, {
              item: "Charging Pad",
              label: `${(0,sY.e)(Uk,"Charging Pad")} \xd7${Sk}`,
              value: Uk("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), qk > 0 && (0, UQ.jsx)(rw, {
              item: "Homestead Core",
              label: Uk("buildAFactory2Game:powerCharge"),
              value: Ak(qk, "\u2212")
            }), yk.baf2PowerStarved > 0 && (0, UQ.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, UQ.jsx)(LY.e, {
                name: "triangle-exclamation"
              }), Uk("buildAFactory2Game:powerStarved", {
                amount: String(yk.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var ww = jk(6988),
      Tw = jk(1970),
      yw = jk(6672);
    class Uw extends yw.e {}

    function Aw(kk, Rk) {
      const jk = () => {
          const jk = kk.get();
          if (!jk || !Rk) return jk;
          const [rk, Yk, Qk] = jk.baf2PowerAt;
          return rk === Rk[0] && Yk === Rk[1] && Qk === Rk[2] ? jk : null
        },
        [Yk, Qk] = (0, rk.useState)(jk);
      return (0, rk.useEffect)((() => (Qk(jk()), kk.subscribe((() => {
        Qk(jk())
      })))), [kk, ...null !== Rk && void 0 !== Rk ? Rk : []]), Yk
    }

    function Cw(kk) {
      return {
        stored: kk.baf2PowerStored,
        cap: kk.baf2PowerCap,
        madePerS: kk.baf2PowerMadePerS,
        usedPerS: kk.baf2PowerUsedPerS
      }
    }

    function Ew(kk) {
      let {
        stored: Rk,
        cap: jk
      } = kk;
      return (0, UQ.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, UQ.jsx)("div", {
          style: {
            width: `${Math.min(100,100*Rk/Math.max(1,jk))}%`
          }
        })
      })
    }

    function Gw(kk) {
      let {
        figures: Rk,
        labelled: jk = !1
      } = kk;
      const {
        t: rk
      } = (0, GY.D)(), Yk = Rk.madePerS - Rk.usedPerS, {
        text: Qk,
        draining: wk
      } = function(kk, Rk) {
        let {
          stored: jk,
          cap: rk,
          madePerS: Yk,
          usedPerS: Qk
        } = Rk;
        const wk = Yk - Qk;
        return jk >= rk ? {
          text: kk("buildAFactory2Game:powerFull"),
          draining: !1
        } : wk > .05 ? {
          text: kk("buildAFactory2Game:powerFullIn", {
            time: cQ(kk, (rk - jk) / wk)
          }),
          draining: !1
        } : wk < -.05 ? {
          text: kk("buildAFactory2Game:powerEmptyIn", {
            time: cQ(kk, jk / -wk)
          }),
          draining: !0
        } : {
          text: kk("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(rk, Rk);
      return (0, UQ.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, UQ.jsx)(Ew, {
          stored: Rk.stored,
          cap: Rk.cap
        }), (0, UQ.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, UQ.jsx)("span", {
            children: rk(jk ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: QR(Rk.stored),
              cap: QR(Rk.cap)
            })
          }), (0, UQ.jsxs)("span", {
            className: UY()("Baf2PowerNet", {
              Draining: wk
            }),
            children: [rk("buildAFactory2Game:powerPerSecond", {
              rate: QQ(Math.abs(Yk), Yk < 0 ? "\u2212" : "+")
            }), " \xb7 ", Qk]
          })]
        })]
      })
    }

    function Lw(kk) {
      let {
        stored: Rk,
        cap: jk,
        rates: rk
      } = kk;
      const {
        t: Yk
      } = (0, GY.D)();
      return rk ? (0, UQ.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, UQ.jsx)(Gw, {
          figures: {
            stored: Rk,
            cap: jk,
            madePerS: rk[0],
            usedPerS: rk[1]
          },
          labelled: !0
        })
      }) : (0, UQ.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, UQ.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, UQ.jsx)(Ew, {
            stored: Rk,
            cap: jk
          }), (0, UQ.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, UQ.jsx)("span", {
              children: Yk("buildAFactory2Game:powerStoredLabelled", {
                stored: QR(Rk),
                cap: QR(jk)
              })
            })
          })]
        })
      })
    }

    function Dw(kk) {
      let {
        store: Rk,
        close: jk
      } = kk;
      const {
        t: rk
      } = (0, GY.D)(), Yk = Aw(Rk);
      return (0, UQ.jsx)(ww.e, {
        close: jk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, UQ.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, UQ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UQ.jsxs)("div", {
              children: [(0, UQ.jsx)("h2", {
                id: "baf2PowerTitle",
                children: rk("buildAFactory2Game:powerTitle")
              }), (0, UQ.jsx)("p", {
                children: rk("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, UQ.jsx)(Tw.f, {
              onClick: jk
            })]
          }), Yk && (0, UQ.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, UQ.jsx)(Gw, {
              figures: Cw(Yk)
            }), (0, UQ.jsx)(Qw, {
              message: Yk
            })]
          })]
        })
      })
    }

    function bw(kk) {
      var Rk;
      let {
        kind: jk,
        def: Yk,
        BR: Qk,
        power: wk,
        stored: Tk,
        cap: ck
      } = kk;
      const {
        t: yk
      } = (0, GY.D)(), Uk = Aw(wk, Qk), [Ak, Ck] = (0, rk.useState)(!1);
      return (0, UQ.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, UQ.jsx)(iQ, {
          kind: jk,
          def: Yk,
          input: null,
          tier: null !== (Rk = null === Uk || void 0 === Uk ? void 0 : Uk.baf2PowerTier) && void 0 !== Rk ? Rk : 1
        }), (0, UQ.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: yk("buildAFactory2Game:powerTitle")
        }), Uk && (0, UQ.jsx)(Gw, {
          figures: Cw(Uk)
        }), !Uk && (0, UQ.jsx)(Lw, {
          stored: Tk,
          cap: ck,
          rates: null
        }), Uk && (0, UQ.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            Ck(!Ak)
          },
          "aria-expanded": Ak,
          children: yk(Ak ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Uk && Ak && (0, UQ.jsx)(Qw, {
          message: Uk
        })]
      })
    }
    class Bw {
      constructor(kk) {
        this.sendMessageToServer = kk, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(kk, Rk) {
        this.sendMessageToServer(kk, Rk)
      }
      sendIslandEdit(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = jk, this.send(kk, Rk), this.islandEdits.count
      }
      syncIslandEdits(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: jk
        } = this, rk = Rk - jk.lastAtMs < SY.d;
        jk.count = rk ? Math.max(jk.count, kk) : kk
      }
    }
    const Iw = (0, rk.createContext)(null);

    function dw() {
      const kk = (0, rk.useContext)(Iw);
      if (!kk) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return kk
    }

    function lw(kk, Rk) {
      return null !== Rk && void 0 !== Rk ? Rk : 1 === kk
    }

    function Sw(kk, Rk) {
      return kk.every((kk => {
        var jk;
        let [rk, , Yk] = kk;
        return !lw(Yk, null === (jk = Rk.get(rk)) || void 0 === jk ? void 0 : jk.DA)
      }))
    }

    function qw(kk, Rk, jk) {
      if (0 === kk.size) return kk;
      const rk = new Map(kk);
      for (const [Yk, Qk] of kk) {
        const kk = Rk.find((kk => {
          let [Rk] = kk;
          return Rk === Yk
        }));
        (!kk || Qk.DA === (1 === kk[2]) || Qk.atMs < jk) && rk.delete(Yk)
      }
      return rk
    }

    function nw(kk) {
      var Rk;
      let {
        BR: jk,
        input: Yk,
        drops: Qk,
        seconds: wk
      } = kk;
      const {
        t: Tk
      } = (0, GY.D)(), ck = dw(), [yk, Uk] = (0, rk.useState)(new Map);
      (0, rk.useEffect)((() => {
        Qk && Uk((kk => qw(kk, Qk, Date.now() - SY.d)))
      }), [Qk]), (0, rk.useEffect)((() => {
        const kk = function(kk, Rk) {
          let jk = null;
          for (const {
              atMs: rk
            }
            of kk.values()) jk = null === jk ? rk : Math.min(jk, rk);
          return null === jk ? null : jk + Rk
        }(yk, SY.d);
        if (null === kk || !Qk) return;
        const Rk = setTimeout((() => {
          Uk((kk => qw(kk, Qk, Date.now() - SY.d)))
        }), Math.max(0, kk - Date.now()) + 1);
        return () => {
          clearTimeout(Rk)
        }
      }), [yk, Qk]);
      const Ak = Ok(Yk),
        Ck = null !== Ak && null !== Qk && Sw(Qk, yk),
        Ek = function(kk, Rk, jk) {
          return null === kk || null === Rk || Sw(Rk, jk) ? 0 : hk[Pk[kk]]
        }(Ak, Qk, yk);
      return (0, UQ.jsxs)(BQ, {
        title: Tk("buildAFactory2Game:farmDropsTitle", {
          seconds: wk
        }),
        count: null !== (Rk = null === Qk || void 0 === Qk ? void 0 : Qk.length) && void 0 !== Rk ? Rk : 0,
        children: [Ek > 0 && (0, UQ.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Tk("buildAFactory2Game:farmDropsPower", {
            power: String(Ek)
          })
        }), (null === Ak || !Qk) && (0, UQ.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Tk("buildAFactory2Game:farmDropsEmpty")
        }), Ck && (0, UQ.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Tk("buildAFactory2Game:farmDropsAllVoided")
        }), null !== Ak && (null === Qk || void 0 === Qk ? void 0 : Qk.map((kk => {
          var Rk;
          let [rk, Yk, Qk] = kk;
          const wk = Yk < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            Ak = lw(Qk, null === (Rk = yk.get(rk)) || void 0 === Rk ? void 0 : Rk.DA);
          return (0, UQ.jsxs)("li", {
            className: UY()("Baf2Recipe Baf2FarmDrop", {
              Voided: !Ak
            }),
            children: [(0, UQ.jsx)(EQ, {
              item: rk,
              amount: 1
            }), (0, UQ.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, sY.e)(Tk, rk)
            }), (0, UQ.jsx)("span", {
              className: "Baf2FarmRate",
              children: Tk(wk, {
                amount: String(Yk)
              })
            }), (0, UQ.jsx)("button", {
              type: "button",
              className: UY()("Baf2FarmToggle SmallTextBold", {
                Kept: Ak
              }),
              "aria-pressed": Ak,
              onClick: () => {
                Uk(new Map(yk).set(rk, {
                  DA: !Ak,
                  atMs: Date.now()
                })), ck.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [jk[0], jk[1], jk[2]],
                  baf2FarmVoidItem: rk
                })
              },
              children: Tk(Ak ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, rk)
        })))]
      })
    }
    var Kw;
    const aw = String(null !== (Kw = nR.Synthesizer.waterPerOp) && void 0 !== Kw ? Kw : 0);

    function pw(kk) {
      let {
        BR: Rk,
        taught: jk
      } = kk;
      const {
        t: Yk
      } = (0, GY.D)(), Qk = dw(), [wk, Tk] = (0, rk.useState)(null);
      (0, rk.useEffect)((() => {
        null !== wk && jk === wk && Tk(null)
      }), [wk, jk]);
      const ck = null !== wk && void 0 !== wk ? wk : jk;
      let yk = Yk("buildAFactory2Game:synthPick");
      return null !== ck && (yk = Yk("buildAFactory2Game:synthGrows", {
        name: (0, sY.e)(Yk, ck),
        input: (0, sY.e)(Yk, LR),
        water: aw
      })), (0, UQ.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, UQ.jsx)("div", {
          className: UY()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === ck
          }),
          children: yk
        }), (0, UQ.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: DR.map(((kk, jk) => {
            const rk = (0, sY.e)(Yk, kk),
              wk = kk === ck;
            return (0, UQ.jsx)("li", {
              children: (0, UQ.jsx)("button", {
                type: "button",
                className: UY()("Baf2SynthTile", {
                  Selected: wk
                }),
                title: rk,
                "aria-label": rk,
                "aria-pressed": wk,
                onClick: () => {
                  wk || (Tk(kk), Qk.send("baf2Synth", {
                    baf2SynthAt: [Rk[0], Rk[1], Rk[2]],
                    baf2SynthChoice: jk
                  }))
                },
                children: (0, UQ.jsx)(DY.c, {
                  itemName: kk,
                  amount: 0
                })
              })
            }, kk)
          }))
        })]
      })
    }
    const zw = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function Fw(kk) {
      let {
        kind: Rk,
        tier: jk,
        coupled: rk,
        level: Yk,
        slot: Qk
      } = kk;
      const {
        t: wk
      } = (0, GY.D)(), ck = YR(aR);
      if (!rk && null !== jk && jk < ck) return (0, UQ.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, UQ.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, UQ.jsx)(LY.e, {
            name: "lock"
          })
        }), (0, UQ.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: wk("buildAFactory2Game:upgradeLocked")
        }), (0, UQ.jsx)("span", {
          className: "Baf2TierTag",
          children: wk("buildAFactory2Game:tierTag", {
            tier: String(ck)
          })
        })]
      });
      const yk = function(kk, Rk) {
          if (Tk() && "Crusher" !== kk && null !== Rk) {
            if (Hw(zR, Rk)) return {
              item: zR,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (Hw(pR, Rk)) return {
              item: pR,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: aR,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(Rk, jk),
        Uk = wk(rk ? zw[Yk - 1] : yk.emptyKey),
        Ak = null !== jk ? function(kk, Rk, jk, rk) {
          if (!Tk() || !jk || "Crusher" === kk || Rk < 10) return null;
          const Yk = YR(zR);
          if (rk < 3 && Yk > 1 && (2 === rk || Rk >= Yk)) return {
            tier: Yk,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Qk = YR(pR);
          if (1 === rk && Qk > 1) return {
            tier: Qk,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(Rk, jk, rk, Yk) : null;
      return (0, UQ.jsxs)("div", {
        className: UY()("Baf2UpgradeSocket", {
          Fitted: rk
        }),
        children: [(0, UQ.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [rk && Qk, !rk && (0, UQ.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, UQ.jsx)(DY.c, {
              itemName: yk.item,
              amount: 0
            })
          })]
        }), (0, UQ.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, UQ.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: wk("buildAFactory2Game:upgradeTitle")
          }), (0, UQ.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Uk
          }), rk && Yk >= 2 && "Crusher" === Rk && (0, UQ.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: wk("buildAFactory2Game:couplerCrusherHint")
          }), Ak && null !== jk && jk < Ak.tier && (0, UQ.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, UQ.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, UQ.jsx)(LY.e, {
                name: "lock"
              })
            }), wk(Ak.lockedKey), (0, UQ.jsx)("span", {
              className: "Baf2TierTag",
              children: wk("buildAFactory2Game:tierTag", {
                tier: String(Ak.tier)
              })
            })]
          }), Ak && null !== jk && jk >= Ak.tier && (0, UQ.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: wk(Ak.nextKey)
          })]
        })]
      })
    }

    function Hw(kk, Rk) {
      const jk = YR(kk);
      return jk > 1 && Rk >= jk
    }
    var Zw = jk(9670);
    const ow = (0, wR.C)(nR.Condenser, nR.Condenser.fluidMade),
      tw = .05;
    class Xw extends yw.e {}

    function xw(kk) {
      return QQ(kk, "")
    }

    function Jw(kk, Rk, jk) {
      return kk(Rk ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: jk
      })
    }

    function Nw(kk, Rk, jk, rk) {
      return jk <= tw && rk <= tw ? null : rk <= tw || jk <= tw ? Jw(kk, Rk, rk <= tw ? QQ(jk, "+") : QQ(rk, "\u2212")) : kk(Rk ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: xw(jk),
        used: xw(rk)
      })
    }

    function vw(kk, Rk) {
      return Math.min(100, 100 * kk / Math.max(1, Rk))
    }

    function fw(kk) {
      let {
        stored: Rk,
        cap: jk,
        netPerS: rk,
        rates: Yk,
        cryo: Qk
      } = kk;
      const {
        t: wk
      } = (0, GY.D)(), Tk = function(kk, Rk, jk, rk) {
        return jk <= 0 ? kk("buildAFactory2Game:waterNoStorage") : Rk >= jk ? kk("buildAFactory2Game:powerFull") : rk > tw ? kk("buildAFactory2Game:powerFullIn", {
          time: cQ(kk, (jk - Rk) / rk)
        }) : rk < -.05 ? Rk <= 0 ? kk("buildAFactory2Game:waterEmpty") : kk("buildAFactory2Game:powerEmptyIn", {
          time: cQ(kk, Rk / -rk)
        }) : kk("buildAFactory2Game:powerSteady")
      }(wk, Rk, jk, rk), ck = jk > 0 && Rk < jk && Math.abs(rk) <= tw, yk = wk(Qk ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Uk = null !== Yk ? `${Yk} \xb7 ${Tk}` : ck ? yk : `${yk} \xb7 ${Tk}`;
      return (0, UQ.jsxs)(UQ.Fragment, {
        children: [(0, UQ.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, UQ.jsx)("div", {
            style: {
              width: `${vw(Rk,jk)}%`
            }
          })
        }), (0, UQ.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, UQ.jsx)("span", {
            children: jk > 0 && wk("buildAFactory2Game:powerStored", {
              stored: (0, wR.N)(Rk),
              cap: (0, wR.N)(jk)
            })
          }), (0, UQ.jsx)("span", {
            className: UY()("Baf2WaterNet", {
              Draining: rk < -.05
            }),
            children: Uk
          })]
        })]
      })
    }

    function iw(kk) {
      let {
        water: Rk,
        at: jk,
        side: rk = null
      } = kk;
      const {
        t: Yk
      } = (0, GY.D)(), Qk = dw(), [wk, Tk, ck] = Rk;
      return (0, UQ.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, UQ.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, UQ.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: Yk(null === rk ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${rk}`)
          }), (0, UQ.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Qk.send(wR.y, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [jk[0], jk[1], jk[2]],
                baf2WaterOpenCryo: "cryoOut" === rk
              })
            },
            children: Yk("buildAFactory2Game:waterDetails")
          })]
        }), (0, UQ.jsx)(fw, {
          stored: wk,
          cap: Tk,
          netPerS: ck,
          rates: Jw(Yk, "cryoOut" === rk, QQ(Math.abs(ck), ck < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === rk
        })]
      })
    }

    function Vw(kk, Rk) {
      var jk, rk, Yk;
      const Qk = !0 === Rk.baf2WaterCryo,
        wk = null !== (jk = null === (rk = Rk.baf2WaterMakers.find((kk => kk[0] === (Qk ? wR.d : "Condenser")))) || void 0 === rk ? void 0 : rk[1]) && void 0 !== jk ? jk : 0,
        Tk = [],
        ck = (Rk, jk, rk) => {
          Rk > 0 && Tk.push(kk(1 === Rk ? jk : rk, {
            count: String(Rk)
          }))
        };
      return Qk ? ck(wk, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : ck(wk, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), ck(null !== (Yk = Rk.baf2WaterPipes) && void 0 !== Yk ? Yk : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), ck(Rk.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Tk.join(" \xb7 ")
    }

    function sw(kk, Rk) {
      if (!0 === Rk.baf2WaterCryo) return function(kk, Rk) {
        const jk = nR[wR.d];
        switch (Rk.baf2WaterThis) {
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
            var rk;
            const [Yk, Qk] = null !== (rk = Rk.baf2WaterThisRates) && void 0 !== rk ? rk : [(0, wR.C)(jk, jk.cryoMade), (0, wR.C)(jk, jk.powerPerOp)];
            return !0 === Rk.baf2WaterDriven ? {
              text: kk("buildAFactory2Game:cryoThisMixerDriven", {
                rate: xw(Yk)
              }),
              bad: !1
            } : {
              text: kk("buildAFactory2Game:cryoThisMixer", {
                rate: xw(Yk),
                power: xw(Qk)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: kk("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(kk, Rk);
      const jk = !0 === Rk.baf2WaterDriven,
        rk = nR.Condenser;
      switch (Rk.baf2WaterThis) {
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
              tank: (0, wR.N)(wR.q),
              cap: (0, wR.N)(Rk.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var Yk;
          const [Qk, wk] = null !== (Yk = Rk.baf2WaterThisRates) && void 0 !== Yk ? Yk : [ow, (0, wR.C)(rk, rk.powerPerOp)];
          return jk ? {
            text: kk("buildAFactory2Game:waterThisCondenserDriven", {
              rate: xw(Qk)
            }),
            bad: !1
          } : {
            text: kk("buildAFactory2Game:waterThisCondenser", {
              rate: xw(Qk),
              power: xw(wk)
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

    function uw(kk, Rk) {
      const jk = Rk.baf2WaterMakers.some((kk => !0 === kk[5]));
      if (!0 === Rk.baf2WaterCryo) {
        const rk = Rk.baf2WaterUsedPerS - Rk.baf2WaterMadePerS,
          Yk = jk || rk <= tw ? 0 : (0, wR.z)(rk);
        return 0 === Yk ? null : Yk > 1 ? kk("buildAFactory2Game:cryoNextMixers", {
          mixers: String(Yk)
        }) : kk("buildAFactory2Game:cryoNextOne")
      }
      const rk = jk ? null : function(kk, Rk) {
        const jk = Rk - kk;
        return jk <= tw ? null : Math.ceil(jk / ow)
      }(Rk.baf2WaterMadePerS, Rk.baf2WaterUsedPerS);
      return null === rk ? null : rk > 1 ? kk("buildAFactory2Game:waterNextCondensers", {
        condensers: String(rk)
      }) : kk("buildAFactory2Game:waterNextOne")
    }

    function Pw(kk) {
      let {
        item: Rk,
        label: jk,
        note: rk,
        value: Yk,
        dim: Qk,
        bad: wk
      } = kk;
      return (0, UQ.jsxs)("li", {
        className: UY()("Baf2WaterRow", {
          Dim: Qk,
          Bad: wk
        }),
        children: [(0, UQ.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, UQ.jsx)(DY.c, {
            itemName: Rk,
            amount: 0
          })
        }), (0, UQ.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, UQ.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: jk
          }), rk && (0, UQ.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: rk
          })]
        }), (0, UQ.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: Yk
        })]
      })
    }

    function mw(kk) {
      return Zw.l[kk] ? kk : "Reactor Port"
    }

    function hw(kk) {
      let {
        message: Rk
      } = kk;
      const {
        t: jk
      } = (0, GY.D)(), rk = !0 === Rk.baf2WaterCryo, Yk = (kk, Rk) => Jw(jk, rk, QQ(kk, Rk));
      return (0, UQ.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, UQ.jsxs)("section", {
          children: [(0, UQ.jsxs)("h3", {
            children: [jk("buildAFactory2Game:waterMakes"), (0, UQ.jsx)("span", {
              children: Yk(Rk.baf2WaterMadePerS, "+")
            })]
          }), (0, UQ.jsxs)("ul", {
            children: [0 === Rk.baf2WaterMakers.length && (0, UQ.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: jk(rk ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), Rk.baf2WaterMakers.map((kk => {
              let [Rk, rk, Qk, wk, Tk, ck] = kk;
              const yk = jk("buildAFactory2Game:powerRunning", {
                amount: String(Qk)
              });
              let Uk = Tk > 0 ? jk("buildAFactory2Game:waterMakerPower", {
                running: yk,
                power: xw(Tk)
              }) : yk;
              return ck && (Uk = jk(0 === Qk && wk <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, UQ.jsx)(Pw, {
                item: Rk,
                label: `${(0,sY.e)(jk,Rk)} \xd7${rk}`,
                note: Uk,
                value: Qk > 0 || ck && wk > 0 ? Yk(wk, "+") : jk("buildAFactory2Game:powerIdle"),
                dim: 0 === Qk && !ck,
                bad: ck
              }, Rk)
            }))]
          })]
        }), (0, UQ.jsxs)("section", {
          children: [(0, UQ.jsxs)("h3", {
            children: [jk("buildAFactory2Game:waterUses"), (0, UQ.jsx)("span", {
              children: Yk(Rk.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, UQ.jsxs)("ul", {
            children: [0 === Rk.baf2WaterUsers.length && (0, UQ.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: jk(rk ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), Rk.baf2WaterUsers.map((kk => {
              let [Rk, rk, Qk, wk] = kk;
              const Tk = Zw.l[Rk] ? (0, sY.e)(jk, Rk) : Rk;
              return (0, UQ.jsx)(Pw, {
                item: mw(Rk),
                label: rk > 1 ? `${Tk} \xd7${rk}` : Tk,
                note: wk ? jk("buildAFactory2Game:waterPortFirst") : void 0,
                value: Qk > 0 ? Yk(Qk, "\u2212") : jk("buildAFactory2Game:powerIdle"),
                dim: 0 === Qk
              }, Rk)
            }))]
          })]
        })]
      })
    }

    function gw(kk) {
      var Rk, jk, rk, Yk, Qk;
      let {
        store: wk,
        close: Tk
      } = kk;
      const {
        t: ck
      } = (0, GY.D)(), yk = (0, yw.g)(wk), Uk = null !== (Rk = null === yk || void 0 === yk ? void 0 : yk.baf2WaterStored) && void 0 !== Rk ? Rk : 0, Ak = null !== (jk = null === yk || void 0 === yk ? void 0 : yk.baf2WaterCap) && void 0 !== jk ? jk : 0, Ck = null !== (rk = null === yk || void 0 === yk ? void 0 : yk.baf2WaterMadePerS) && void 0 !== rk ? rk : 0, Ek = null !== (Yk = null === yk || void 0 === yk ? void 0 : yk.baf2WaterUsedPerS) && void 0 !== Yk ? Yk : 0, Gk = null !== (Qk = null === yk || void 0 === yk ? void 0 : yk.baf2WaterNetPerS) && void 0 !== Qk ? Qk : Ck - Ek, Lk = yk && sw(ck, yk), Dk = yk && uw(ck, yk), bk = !0 === (null === yk || void 0 === yk ? void 0 : yk.baf2WaterCryo);
      return (0, UQ.jsx)(ww.e, {
        close: Tk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, UQ.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, UQ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UQ.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== yk && Ak <= 0 ? (0, UQ.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, UQ.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, UQ.jsx)(DY.c, {
                  itemName: bk ? Qj.f : wR.j,
                  amount: 0
                })
              }), (0, UQ.jsxs)("div", {
                children: [(0, UQ.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: ck(bk ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), yk && (0, UQ.jsx)("p", {
                  children: Vw(ck, yk)
                })]
              })]
            }), (0, UQ.jsx)(Tw.f, {
              onClick: Tk
            })]
          }), yk && Lk && (0, UQ.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, UQ.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, UQ.jsx)(fw, {
                stored: Uk,
                cap: Ak,
                netPerS: Gk,
                cryo: bk,
                rates: Nw(ck, bk, Ck, Ek)
              })
            }), (0, UQ.jsx)("div", {
              className: UY()("Baf2WaterThis", {
                Bad: Lk.bad
              }),
              children: Lk.text
            }), yk.baf2WaterDriven && (0, UQ.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, UQ.jsx)(LY.e, {
                name: "bolt"
              }), ck(bk ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Dk && (0, UQ.jsx)("p", {
              className: "Baf2WaterNext",
              children: Dk
            }), (0, UQ.jsx)(hw, {
              message: yk
            })]
          })]
        })
      })
    }

    function ew(kk) {
      let {
        requests: Rk,
        children: jk
      } = kk;
      return (0, UQ.jsx)(Iw.Provider, {
        value: Rk,
        children: (0, UQ.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: kk => {
            kk.repeat && "Enter" === kk.key && (kk.preventDefault(), kk.stopPropagation())
          },
          children: jk
        })
      })
    }
    class Ww {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(kk, Rk) {
        const jk = this.get(kk);
        jk && null === Rk.opLeftMs && null === Rk.fuelLeftMs && Rk.status === jk.status ? Rk = {
          ...Rk,
          opLeftMs: jk.opLeftMs,
          fuelLeftMs: jk.fuelLeftMs,
          burning: jk.burning
        } : this.updates++, this.pos = kk, this.view = Rk;
        for (const rk of this.listeners) rk()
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

    function Ow(kk, Rk, jk, rk) {
      return "noFuel" === Rk && rk && !gR(nR[kk]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === Rk && !0 === (null === jk || void 0 === jk ? void 0 : jk.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === Rk && !0 === (null === jk || void 0 === jk ? void 0 : jk.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === Rk && !0 === (null === jk || void 0 === jk ? void 0 : jk.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === Rk && !0 === (null === jk || void 0 === jk ? void 0 : jk.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : Mw(Rk, jk) ? "buildAFactory2Game:machineStatus_noInputShort" : function(kk, Rk) {
        const jk = nR[kk];
        if ("noFuel" === Rk && void 0 !== jk.fuels) return gR(jk) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (jk.mobFarm && ("noInput" === Rk || "badInput" === Rk)) return `buildAFactory2Game:machineStatus_${Rk}MobFarm`;
        if ("outputFull" === Rk && (void 0 !== jk.table || jk.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === Rk && JR(jk)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== jk.cryoMade && ("noInput" === Rk || "noOutlet" === Rk || "fluidFull" === Rk)) return `buildAFactory2Game:machineStatus_${Rk}Mixer`;
        return `buildAFactory2Game:machineStatus_${Rk}`
      }(kk, Rk)
    }

    function Mw(kk, Rk) {
      return "noInput" === kk && null !== Rk && void 0 !== Rk && Rk.input && Rk.inputShort ? {
        input: Rk.input,
        short: Rk.inputShort
      } : null
    }

    function kT(kk) {
      return AY(kk) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== kk.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function RT(kk) {
      const Rk = (0, sk.Qd)(kk);
      return `Baf2Pane Baf2Pane${Rk.charAt(0).toUpperCase()}${Rk.slice(1)}`
    }

    function jT(kk, Rk) {
      const [jk, Yk] = (0, rk.useState)((() => kk.get(Rk)));
      return (0, rk.useEffect)((() => {
        Yk(kk.get(Rk));
        const jk = kk.subscribe((() => {
          Yk(kk.get(Rk))
        }));
        return () => {
          jk(), kk.forget(Rk)
        }
      }), [kk, ...Rk]), jk
    }

    function rT(kk, Rk, jk, rk) {
      const Yk = nR[kk],
        Qk = Rk && Yk.couplable ? oR(Yk, jk) : Yk,
        wk = null !== rk && PR(Qk) ? function(kk, Rk) {
          var jk;
          return null !== (jk = null !== Rk && PR(kk) ? OR[Rk] : void 0) && void 0 !== jk ? jk : kk.opMs
        }(Qk, MR(rk)) : Qk.opMs;
      return wk === Qk.opMs ? Qk : {
        ...Qk,
        opMs: wk
      }
    }

    function YT(kk) {
      let {
        running: Rk,
        opMs: jk,
        opLeftMs: rk,
        updateCount: Yk
      } = kk;
      return (0, UQ.jsx)("div", {
        className: UY()("Baf2MachineProgress", {
          Running: Rk
        }),
        children: (0, UQ.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: jk / 1e3 + "s",
            animationDelay: null === rk ? void 0 : (rk - jk) / 1e3 + "s"
          }
        }, Yk)
      })
    }

    function QT(kk) {
      let {
        running: Rk,
        leftMs: jk,
        periodMs: rk,
        updateCount: Yk
      } = kk;
      const {
        t: Qk
      } = (0, GY.D)(), wk = Math.min(Math.max(null !== jk && void 0 !== jk ? jk : 0, 0), rk), Tk = Rk && wk > 0, ck = Qk("buildAFactory2Game:machineBarFuel");
      return (0, UQ.jsx)("div", {
        className: UY()("Baf2FuelBurn", {
          Draining: Tk
        }),
        role: "img",
        title: ck,
        "aria-label": ck,
        children: (0, UQ.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Tk ? {
            animationDuration: rk / 1e3 + "s",
            animationDelay: (wk - rk) / 1e3 + "s"
          } : {
            transform: `scaleY(${wk/rk})`
          }
        }, Yk)
      })
    }

    function wT(kk, Rk, jk) {
      let [rk, Yk] = jk;
      const Qk = 1 !== rk ? EY(Rk) : null;
      return {
        amount: rk,
        have: Yk,
        item: kk(Qk || (0, sY.b)(Rk))
      }
    }

    function TT(kk) {
      return PR(kk) ? "buildAFactory2Game:machineBarMining" : mR(kk) ? "buildAFactory2Game:machineBarCutting" : void 0 !== kk.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function cT(kk) {
      var Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak, Ck, Ek, Gk, Lk, Dk, bk, Bk, Ik;
      let {
        kind: dk,
        BR: lk,
        store: Sk,
        power: qk,
        renderSlot: nk
      } = kk;
      const {
        t: Kk
      } = (0, GY.D)(), ak = jT(Sk, lk), pk = nR[dk], zk = null !== (Rk = null === ak || void 0 === ak ? void 0 : ak.coupled) && void 0 !== Rk && Rk, Fk = null !== (jk = null === ak || void 0 === ak ? void 0 : ak.couplerLevel) && void 0 !== jk ? jk : 1, Hk = rT(dk, zk, Fk, null !== (rk = null === ak || void 0 === ak || null === (Yk = ak.dug) || void 0 === Yk ? void 0 : Yk.item) && void 0 !== rk ? rk : null), Zk = null !== (Qk = null === ak || void 0 === ak ? void 0 : ak.status) && void 0 !== Qk ? Qk : null, tk = null !== (wk = null === ak || void 0 === ak ? void 0 : ak.power) && void 0 !== wk ? wk : null, Xk = null !== (Tk = null === ak || void 0 === ak ? void 0 : ak.opLeftMs) && void 0 !== Tk ? Tk : null, xk = null !== (ck = null === ak || void 0 === ak ? void 0 : ak.dug) && void 0 !== ck ? ck : null, Jk = null !== xk && PR(pk) ? OR[null !== (yk = MR(xk.item)) && void 0 !== yk ? yk : ""] : void 0, Nk = void 0 === Jk ? null : 6e4 / Jk, vk = null !== (Uk = null === ak || void 0 === ak ? void 0 : ak.powerCap) && void 0 !== Uk ? Uk : 4e3, fk = null !== (Ak = null === ak || void 0 === ak ? void 0 : ak.tier) && void 0 !== Ak ? Ak : null, ik = void 0 !== Hk.powerMade, Vk = null !== pk.fuelSlot ? nk(pk.fuelSlot) : null, sk = ZR(pk), uk = !zk && !0 === (null === ak || void 0 === ak ? void 0 : ak.fuelFed), Pk = !zk && !0 === (null === ak || void 0 === ak ? void 0 : ak.fuelFeeds), mk = null !== pk.fuelSlot && !zk, hk = null !== (Ck = null === ak || void 0 === ak ? void 0 : ak.fuelLeftMs) && void 0 !== Ck ? Ck : null, gk = function(kk, Rk, jk) {
        var rk;
        const Yk = null === Rk ? void 0 : eR[Rk];
        return Math.max(null !== (rk = null !== Yk && void 0 !== Yk ? Yk : jk) && void 0 !== rk ? rk : 0, kk.opMs)
      }(Hk, null !== (Ek = null === ak || void 0 === ak ? void 0 : ak.burning) && void 0 !== Ek ? Ek : null, hk), ek = null !== (Gk = null === ak || void 0 === ak ? void 0 : ak.fuelKeep) && void 0 !== Gk ? Gk : null, Wk = null === Zk ? null : Ow(dk, Zk, ak, uk), Ok = null === Zk ? null : Mw(Zk, ak);
      return (0, UQ.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, UQ.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, UQ.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Kk((0, sY.b)(dk))
          }), xk && (0, UQ.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [Kk("Tree Cutter" === dk ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, UQ.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, UQ.jsx)(DY.c, {
                itemName: xk.item,
                amount: 0
              })
            }), (0, UQ.jsx)(bY.e, {
              text: xk.name
            })]
          }), null !== Nk && (0, UQ.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: Kk("buildAFactory2Game:machineDigsFixed", {
              perMin: String(Nk)
            })
          }), (null === ak || void 0 === ak ? void 0 : ak.field) && (0, UQ.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, UQ.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, UQ.jsx)(DY.c, {
                itemName: "Wheat",
                amount: 0
              })
            }), Kk("buildAFactory2Game:machineField", {
              planted: String(ak.field[0]),
              ripe: String(ak.field[1])
            })]
          }), (0, UQ.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, UQ.jsxs)("div", {
              className: UY()("Baf2MachineColumn", {
                Baf2Burns: mk
              }),
              children: [null !== Hk.inputSlot && (0, UQ.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, UQ.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Kk(kT(Hk))
                }), nk(Hk.inputSlot)]
              }), null !== pk.fuelSlot && !zk && (0, UQ.jsxs)("div", {
                className: UY()("Baf2MachineSlot", {
                  Baf2FuelFed: uk
                }),
                children: [(0, UQ.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [uk && (0, UQ.jsx)(LY.e, {
                    name: "fire"
                  }), Kk("buildAFactory2Game:machineFuel")]
                }), (0, UQ.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, UQ.jsx)(QT, {
                    running: "running" === Zk,
                    leftMs: hk,
                    periodMs: gk,
                    updateCount: Sk.updateCount
                  }), Vk]
                })]
              }), null !== pk.fuelSlot && zk && (0, UQ.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, UQ.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Kk("buildAFactory2Game:machineFuel")
                }), (0, UQ.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: Kk("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": Kk("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, UQ.jsx)(LY.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, UQ.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, UQ.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Kk(TT(Hk))
              }), (0, UQ.jsx)(YT, {
                running: "running" === Zk,
                opMs: Hk.opMs,
                opLeftMs: Xk,
                updateCount: Sk.updateCount
              })]
            }), Hk.outputSlots.length > 0 && (0, UQ.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, UQ.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Kk("buildAFactory2Game:machineOutput")
              }), (0, UQ.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Hk.outputSlots.map((kk => (0, UQ.jsx)("div", {
                  children: nk(kk)
                }, kk)))
              })]
            }), null !== tk && ik && (0, UQ.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, UQ.jsx)("div", {
                style: {
                  height: 100 * tk / vk + "%"
                }
              })
            })]
          }), mk && null !== ek && (0, UQ.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, UQ.jsx)(LY.e, {
              name: "arrows-rotate"
            }), Kk(mR(Hk) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(ek)
            })]
          }), (uk || Pk) && (0, UQ.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, UQ.jsx)(LY.e, {
              name: "fire"
            }), Kk(uk ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), pk.couplable && (0, UQ.jsx)(Fw, {
            kind: dk,
            tier: fk,
            coupled: zk,
            level: Fk,
            slot: sk === pk.fuelSlot ? Vk : null !== sk ? nk(sk) : null
          }), null !== tk && !ik && !0 === (null === ak || void 0 === ak ? void 0 : ak.reactorPowered) && (0, UQ.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: Kk("buildAFactory2Game:machineReactorPowered")
          }), null !== tk && !ik && !0 !== (null === ak || void 0 === ak ? void 0 : ak.reactorPowered) && (0, UQ.jsx)(Lw, {
            stored: tk,
            cap: vk,
            rates: null !== (Lk = null === ak || void 0 === ak ? void 0 : ak.powerRates) && void 0 !== Lk ? Lk : null
          }), (null === ak || void 0 === ak ? void 0 : ak.water) && (0, UQ.jsx)(iw, {
            water: ak.water,
            at: lk,
            side: ak.cryo ? "waterIn" : null
          }), (null === ak || void 0 === ak ? void 0 : ak.cryo) && (0, UQ.jsx)(iw, {
            water: ak.cryo,
            at: lk,
            side: "cryoOut"
          }), null !== ak && void 0 !== ak && ak.inertCoupler ? (0, UQ.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: Kk("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, sY.e)(Kk, ak.inertCoupler)
            })
          }) : null !== Wk && (0, UQ.jsx)("div", {
            className: UY()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Zk
            }),
            children: Kk(Wk, Ok ? wT(Kk, Ok.input, Ok.short) : void 0)
          })]
        }), (0, UQ.jsxs)("div", {
          className: UY()("Baf2MachineSide", {
            Baf2SynthSide: JR(pk)
          }),
          children: [JR(pk) && (0, UQ.jsx)(pw, {
            BR: lk,
            taught: null !== (Dk = null === ak || void 0 === ak ? void 0 : ak.taught) && void 0 !== Dk ? Dk : null
          }, lk.join(",")), ik && (0, UQ.jsx)(bw, {
            kind: dk,
            def: Hk,
            BR: lk,
            power: qk,
            stored: null !== tk && void 0 !== tk ? tk : 0,
            cap: vk
          }), Mk(pk) && (0, UQ.jsx)(nw, {
            BR: lk,
            input: null !== (bk = null === ak || void 0 === ak ? void 0 : ak.input) && void 0 !== bk ? bk : null,
            drops: null !== (Bk = null === ak || void 0 === ak ? void 0 : ak.farm) && void 0 !== Bk ? Bk : null,
            seconds: String(Hk.opMs / 1e3)
          }), !ik && !Mk(pk) && !JR(pk) && (0, UQ.jsx)(iQ, {
            kind: dk,
            def: Hk,
            input: null !== (Ik = null === ak || void 0 === ak ? void 0 : ak.input) && void 0 !== Ik ? Ik : null,
            tier: null !== fk && void 0 !== fk ? fk : 1,
            noSeeds: !0 === (null === ak || void 0 === ak ? void 0 : ak.noSeeds),
            doubleRelay: !0 === (null === ak || void 0 === ak ? void 0 : ak.doubleRelay)
          })]
        })]
      })
    }

    function yT(kk, Rk, jk, rk) {
      var Yk;
      const Qk = nR[kk],
        wk = [Qk.inputSlot, Qk.fuelSlot, ...null !== (Yk = Qk.inputSlots) && void 0 !== Yk ? Yk : []].filter((kk => null !== kk));
      return {
        render: Yk => {
          let {
            BR: Qk,
            renderSlot: wk
          } = Yk;
          return (0, UQ.jsx)(ew, {
            requests: rk,
            children: (0, UQ.jsx)(cT, {
              kind: kk,
              BR: Qk,
              store: Rk,
              power: jk,
              renderSlot: wk
            })
          })
        },
        quickMoveRange: wk.length > 0 ? [Math.min(...wk), Math.max(...wk) + 1] : [0, 0],
        className: RT(kk)
      }
    }
    const UT = "Assembler";

    function AT(kk) {
      var Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk;
      let {
        BR: Uk,
        store: Ak,
        renderSlot: Ck
      } = kk;
      const {
        t: Ek
      } = (0, GY.D)(), Gk = jT(Ak, Uk), Lk = null !== (Rk = null === Gk || void 0 === Gk ? void 0 : Gk.tier) && void 0 !== Rk ? Rk : 1, Dk = null !== (jk = null === Gk || void 0 === Gk ? void 0 : Gk.taught) && void 0 !== jk ? jk : null, bk = iR(UT, {
        coupled: !1,
        taught: Dk
      }), Bk = null !== (rk = bk.bench) && void 0 !== rk ? rk : null, Ik = null !== (Yk = null === Gk || void 0 === Gk ? void 0 : Gk.status) && void 0 !== Yk ? Yk : null, dk = null !== (Qk = null === Gk || void 0 === Gk ? void 0 : Gk.power) && void 0 !== Qk ? Qk : null, lk = null !== (wk = null === Gk || void 0 === Gk ? void 0 : Gk.powerCap) && void 0 !== wk ? wk : 4e3;
      return (0, UQ.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, UQ.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, UQ.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Ek((0, sY.b)(UT))
          }), Bk && (0, UQ.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Ek("buildAFactory2Game:benchMakes"), (0, UQ.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, UQ.jsx)(DY.c, {
                itemName: Bk.output,
                amount: 0
              })
            }), (null === Gk || void 0 === Gk ? void 0 : Gk.taughtName) && (0, UQ.jsx)(bY.e, {
              text: Gk.taughtName
            }), Bk.outputAmount > 1 && (0, UQ.jsxs)("span", {
              children: ["\xd7", Bk.outputAmount]
            })]
          }), !Bk && (0, UQ.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Ek("buildAFactory2Game:benchTeachHint")
          }), (0, UQ.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, UQ.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Tk = bk.inputSlots) && void 0 !== Tk ? Tk : []).map(((kk, Rk) => {
                const jk = null === Bk || void 0 === Bk ? void 0 : Bk.inputs[Rk];
                return (0, UQ.jsxs)("div", {
                  className: UY()("Baf2BenchInput", {
                    Spare: !jk
                  }),
                  children: [(0, UQ.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [Ck(kk), jk && (0, UQ.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, UQ.jsx)(DY.c, {
                        itemName: jk.item,
                        amount: 0
                      })
                    })]
                  }), (0, UQ.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: jk ? `\xd7${jk.amount}` : "\xa0"
                  })]
                }, kk)
              }))
            }), (0, UQ.jsx)(YT, {
              running: "running" === Ik,
              opMs: bk.opMs,
              opLeftMs: null !== (ck = null === Gk || void 0 === Gk ? void 0 : Gk.opLeftMs) && void 0 !== ck ? ck : null,
              updateCount: Ak.updateCount
            }), (0, UQ.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, UQ.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Ek("buildAFactory2Game:machineOutput")
              }), (0, UQ.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: bk.outputSlots.map((kk => (0, UQ.jsx)("div", {
                  children: Ck(kk)
                }, kk)))
              })]
            })]
          }), null !== dk && (0, UQ.jsx)(Lw, {
            stored: dk,
            cap: lk,
            rates: null !== (yk = null === Gk || void 0 === Gk ? void 0 : Gk.powerRates) && void 0 !== yk ? yk : null
          }), null !== Ik && (0, UQ.jsx)("div", {
            className: UY()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Ik
            }),
            children: Ek(Ow(UT, Ik, Gk, !1))
          }), Bk && Bk.inputs.length > 1 && (0, UQ.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Ek("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, UQ.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, UQ.jsx)(sQ, {
            taught: Dk,
            tier: Lk
          }), Bk && (0, UQ.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Ek("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function CT(kk) {
      var Rk;
      const jk = null !== (Rk = nR[UT].inputSlots) && void 0 !== Rk ? Rk : [];
      return {
        render: Rk => {
          let {
            BR: jk,
            renderSlot: rk
          } = Rk;
          return (0, UQ.jsx)(AT, {
            BR: jk,
            store: kk,
            renderSlot: rk
          })
        },
        quickMoveRange: [Math.min(...jk), Math.max(...jk) + 1],
        className: RT(UT)
      }
    }
    var ET = jk(117),
      GT = jk(1454),
      LT = jk(3992);
    const DT = 600,
      bT = .5,
      BT = 4,
      IT = 1200,
      dT = 140,
      lT = 100,
      ST = 32,
      qT = 16,
      nT = 100.5,
      KT = 90,
      aT = 1.5,
      pT = 50;

    function zT(kk) {
      switch (lj(kk)) {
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
    const FT = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function HT(kk) {
      const Rk = Math.ceil(60 * kk / lT);
      return {
        fuel: Math.max(ST, Rk),
        waste: Math.max(qT, Rk)
      }
    }

    function ZT(kk, Rk, jk) {
      const [rk, Yk, Qk] = [kk - 2, Rk - 2, jk - 2];
      return 2 * (rk * Yk + Yk * Qk + Qk * rk) * dT
    }

    function oT(kk, Rk, jk) {
      return Math.max(0, kk - 2) * Math.max(0, Rk - 2) * Math.max(0, jk - 2)
    }

    function tT(kk, Rk) {
      const [jk, rk, Yk] = kk, Qk = jk * rk * Yk, wk = new Float32Array(Qk);
      let Tk = 0,
        ck = 0,
        yk = 0,
        Uk = 0,
        Ak = 0;
      const Ck = (kk, Qk, wk) => kk < 0 || kk >= jk || Qk < 0 || Qk >= rk || wk < 0 || wk >= Yk ? 0 : Rk[(Qk * Yk + wk) * jk + kk];
      for (let Dk = 0; Dk < rk; Dk++)
        for (let kk = 0; kk < Yk; kk++)
          for (let rk = 0; rk < jk; rk++) {
            const Qk = (Dk * Yk + kk) * jk + rk,
              Ek = Rk[Qk];
            if (1 === Ek) {
              Tk++;
              let Rk = 0;
              for (const [jk, Yk, Qk] of FT) {
                const wk = Ck(rk + jk, Dk + Yk, kk + Qk);
                1 !== wk && 2 !== wk || Rk++
              }
              wk[Qk] = DT * (1 + bT * Math.min(Rk, BT)), Uk += wk[Qk]
            } else if (2 === Ek) ck++;
            else if (3 === Ek) {
              yk++;
              FT.some((Rk => {
                let [jk, Yk, Qk] = Rk;
                return 1 === Ck(rk + jk, Dk + Yk, kk + Qk)
              })) && (Ak += IT)
            }
          }
      const Ek = ZT(jk + 2, rk + 2, Yk + 2),
        Gk = Math.min(Uk, Ak, Ek),
        Lk = Tk > 0 ? Uk * lT / Tk : 0;
      return {
        rods: Tk,
        graphite: ck,
        channels: yk,
        fuelHeat: Uk,
        cooling: Ak,
        size: Ek,
        max: Gk,
        vol: Qk,
        powerPerUnit: Lk,
        pelletsPerMin: Lk > 0 ? Gk / Lk * 60 : 0,
        waterPerS: Gk * wR.p,
        rodHeat: wk
      }
    }
    const XT = 0,
      xT = 1,
      JT = 6,
      NT = 7,
      vT = 8;

    function fT(kk, Rk) {
      const [jk, rk, Yk] = kk, Qk = new Uint8Array(jk * rk * Yk), wk = (kk, Qk, wk) => kk < 0 || kk >= jk || Qk < 0 || Qk >= rk || wk < 0 || wk >= Yk ? 0 : Rk[(Qk * Yk + wk) * jk + kk];
      for (let Tk = 0; Tk < rk; Tk++)
        for (let kk = 0; kk < Yk; kk++)
          for (let rk = 0; rk < jk; rk++) {
            const ck = (Tk * Yk + kk) * jk + rk,
              yk = Rk[ck];
            if (1 === yk) {
              let Rk = 0;
              for (const [jk, Yk, Qk] of FT) {
                const ck = wk(rk + jk, Tk + Yk, kk + Qk);
                Rk += 1 === ck || 2 === ck ? 1 : 0
              }
              Qk[ck] = xT + Math.min(Rk, BT)
            } else if (3 === yk) {
              const Rk = FT.some((Rk => {
                let [jk, Yk, Qk] = Rk;
                return 1 === wk(rk + jk, Tk + Yk, kk + Qk)
              }));
              Qk[ck] = Rk ? JT : NT
            } else 2 === yk && (Qk[ck] = vT)
          }
      return Qk
    }

    function iT(kk) {
      return kk.fuelHeat <= kk.cooling && kk.fuelHeat <= kk.size ? "fuel" : kk.cooling <= kk.size ? "cooling" : "size"
    }
    const VT = KT;

    function sT(kk, Rk, jk) {
      return Math.round(kk * Rk * jk * 25e3 * (1 + .25 * (Math.min(kk, Rk, jk) - 2)))
    }

    function uT(kk) {
      return Math.max(0, Math.min(wR.f, kk))
    }

    function PT(kk, Rk, jk) {
      const rk = Rk * uT(jk);
      return kk <= 0 ? 0 : rk > 0 ? Math.min(200, 100 * kk / rk) : 200
    }

    function mT(kk, Rk) {
      const jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? aT : 1;
      return Math.min(kk.fuelHeat * jk, kk.cooling * uT(Rk), kk.size * jk)
    }

    function hT(kk) {
      return 2 + kk / 10
    }
    const gT = "buildAFactory2Game:";

    function eT(kk) {
      var Rk;
      return null !== (Rk = kk.baf2RxMood) && void 0 !== Rk ? Rk : function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const jk = [
          ["calm", 50],
          ["warm", VT],
          ["hot", nT]
        ];
        for (const [rk, Yk] of jk)
          if (kk < Yk + (rk === Rk ? 3 : 0)) return rk;
        return "alarm"
      }(kk.baf2RxHeat)
    }
    const WT = 120;

    function OT(kk) {
      const Rk = kk.baf2RxState;
      if ("running" === Rk && kk.baf2RxHeat > nT) return {
        label: `${gT}rxState_tooHot`,
        tone: "bad",
        fix: `${gT}rxFix_tooHot`
      };
      switch (Rk) {
        case "running":
          return {
            label: `${gT}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${gT}rxState_idle`, tone: "off", fix: `${gT}rxFix_idle`
          };
        case "scram":
          return {
            label: `${gT}rxState_scram`, tone: "off", fix: kk.baf2RxHeat < pT ? `${gT}rxFix_scramCool` : `${gT}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${gT}rxState_${Rk}`, tone: "off", fix: `${gT}rxFix_${Rk}`
          };
        case "melted":
          return {
            label: `${gT}rxState_melted`, tone: "bad", fix: `${gT}rxFix_melted`
          };
        default:
          return {
            label: `${gT}rxState_${Rk}`, tone: "warn", fix: `${gT}rxFix_${Rk}`
          }
      }
    }

    function MT(kk) {
      const [Rk, jk, rk] = kk.baf2RxStats;
      return {
        fuelHeat: Rk,
        cooling: jk * (kk.baf2RxCryo ? Math.max(1, uT(kk.baf2RxWater / 100)) : 1),
        size: rk
      }
    }

    function kc(kk) {
      var Rk;
      const jk = "idle" === kk.baf2RxState || "running" === kk.baf2RxState && kk.baf2RxHeat <= nT || "scram" === kk.baf2RxState && kk.baf2RxHeat < pT;
      if (0 === (kk.baf2RxFlags & Vk) || !kk.baf2RxFormed || !jk) return null;
      const {
        fuelHeat: rk,
        cooling: Yk,
        size: Qk
      } = MT(kk), wk = Math.min(rk, Yk, Qk), Tk = iT({
        fuelHeat: rk,
        cooling: Yk,
        size: Qk
      }), ck = "cooling" === Tk && !0 === kk.baf2RxCryoOpen && !kk.baf2RxCryo, yk = null !== (Rk = kk.baf2RxCells) && void 0 !== Rk ? Rk : "", Uk = ("fuel" === Tk || "cooling" === Tk && !0 === kk.baf2RxCryo) && yk.length > 0 && !yk.includes(String(0)), Ak = ck ? "Cryo" : "scram" === kk.baf2RxState ? "Off" : "";
      return wk < 12e3 ? {
        key: `${gT}rxGrow_${Uk?"full":Tk}${Ak}`,
        amount: wk
      } : null
    }

    function Rc(kk, Rk) {
      return kk[0] === Rk[0] && kk[1] === Rk[1] && kk[2] === Rk[2]
    }

    function jc(kk) {
      return [...kk].sort(((kk, Rk) => Number(Rk[2] < Rk[1]) - Number(kk[2] < kk[1])))
    }

    function rc(kk, Rk) {
      return Rk.some((Rk => {
        let [jk, rk] = Rk;
        return !(rk <= 0) && ["edge", "cap", "wall", "inside"].some((Rk => jk === ej(kk, Rk)))
      }))
    }

    function Yc(kk, Rk, jk) {
      const rk = kk.baf2RxFuel - kk.baf2RxPu > 0 ? jk : 0;
      return {
        full: kk.baf2RxWaste > Rk - 3,
        fullInS: rk > 0 ? Math.max(0, Rk - kk.baf2RxWaste) / rk : null
      }
    }
    const Qc = {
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

    function wc(kk) {
      return Tc[kk]
    }
    const Tc = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function cc(kk) {
      let [Rk, jk, rk] = kk;
      return Math.ceil(ZT(Rk, jk, rk) * wR.p)
    }

    function yc(kk, Rk) {
      return "battery" === kk ? Rk[0] * Rk[1] * Rk[2] : function(kk) {
        let [Rk, jk, rk] = kk;
        return Rk * jk * rk - Math.max(0, Rk - 2) * Math.max(0, jk - 2) * Math.max(0, rk - 2)
      }(Rk) - 1
    }

    function Uc(kk) {
      const Rk = Math.max(0, kk);
      if (Rk < 10) return String(Math.round(10 * Rk) / 10);
      if (Rk < 1e4) return Math.round(Rk).toLocaleString("en-US");
      if (Rk < 1e6) return `${Rk<1e5?(Math.floor(Rk/100)/10).toFixed(1):Math.floor(Rk/1e3)}k`;
      const jk = Rk / 1e6;
      return `${jk<10?(Math.floor(100*jk)/100).toFixed(2):jk<100?(Math.floor(10*jk)/10).toFixed(1):Math.floor(jk)}M`
    }

    function Ac(kk) {
      return kk <= 0 ? "0" : kk >= 10 ? String(Math.round(kk)) : kk.toFixed(kk >= 1 ? 1 : 2)
    }

    function Cc(kk) {
      const Rk = Vj(kk, 0),
        jk = Vj(kk, Nj(kk) - 1);
      return {
        lo: [Math.min(Rk[0], jk[0]), Math.min(Rk[1], jk[1]), Math.min(Rk[2], jk[2])],
        hi: [Math.max(Rk[0], jk[0]) + 1, Math.max(Rk[1], jk[1]) + 1, Math.max(Rk[2], jk[2]) + 1]
      }
    }
    const Ec = "buildAFactory2Game:",
      Gc = [`${Ec}colNorth`, `${Ec}colEast`, `${Ec}colSouth`, `${Ec}colWest`];

    function Lc(kk) {
      return function(kk) {
        if (!Number.isFinite(kk)) return "";
        const Rk = Math.max(1, Math.round(kk));
        if (Rk < 60) return `${Rk}s`;
        const jk = Rk % 60;
        return 0 === jk ? Rk / 60 + "m" : `${Math.floor(Rk/60)}m ${jk}s`
      }(function(kk) {
        const Rk = Wj.FOCUS_BY_LASERS[Math.max(0, Math.min(4, kk))];
        return Rk > 0 ? Wj.NOVA_FOCUS / Rk : 1 / 0
      }(kk))
    }

    function Dc(kk) {
      const Rk = Math.abs(Math.round(kk));
      return Rk < 1e3 ? Math.round(kk).toLocaleString("en-US") : Rk < 1e6 ? `${Rk<1e5?(kk/1e3).toFixed(1).replace(/\.0$/,""):Math.round(kk/1e3)}k` : `${(kk/1e6).toFixed(Rk<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function bc(kk, Rk, jk) {
      if (rr(Rk) >= 0) {
        const Rk = function(kk, Rk) {
          return kk.find((kk => {
            let {
              focus: jk
            } = kk;
            return jk[0] === Rk[0] && jk[2] === Rk[2] && (Rk[1] === jk[1] || Rk[1] === jk[1] - 1)
          }))
        }(kk, jk);
        if (!Rk) return null;
        const Yk = function(kk) {
          let Rk = 0,
            jk = 0;
          for (let rk = 0; rk < 4; rk++) Rk += kk.laser[rk] ? 1 : 0, jk += kk.live[rk] ? 1 : 0;
          return {
            lasers: Rk,
            live: jk,
            focusPerS: Wj.FOCUS_BY_LASERS[jk],
            drawPerS: Wj.LASER_DRAW * jk
          }
        }({
          laser: Rk.lasers,
          live: Rk.live
        });
        if (0 === Yk.lasers || "noLasers" === Rk.state) return {
          key: `${Ec}lookColNoLasers`
        };
        if (0 === Yk.live) return {
          key: `${Ec}lookColOff_blocked`
        };
        if (!(Rk.on && Yk.live > 0) && ("running" !== (rk = Rk.state) && "slowed" !== rk)) return {
          key: `${Ec}lookColOff_${Rk.state}`
        };
        if (Yk.live < Yk.lasers) return {
          key: `${Ec}lookColLasersSome`,
          params: {
            lasers: String(Yk.lasers),
            live: String(Yk.live)
          }
        };
        const Qk = Rk.open.filter(Boolean).length;
        return Qk < 4 ? {
          key: `${Ec}lookColLasersSpots`,
          params: {
            live: String(Yk.live),
            spots: String(Qk),
            time: Lc(Yk.live)
          }
        } : {
          key: `${Ec}lookColLasers`,
          params: {
            live: String(Yk.live),
            time: Lc(Yk.live)
          }
        }
      }
      var rk;
      if (!Yr(Rk)) return null;
      const Yk = function(kk, Rk) {
        for (const jk of kk) {
          const kk = cr(jk.focus, [Rk[0], Rk[1], Rk[2]]);
          if (kk && kk.MT === Wj.LASER_D && jk.lasers[kk.dir]) return {
            entry: jk,
            dir: kk.dir
          }
        }
        return null
      }(kk, jk);
      if (!Yk) return {
        key: `${Ec}lookLaserNoCollider`
      };
      const {
        entry: Qk,
        dir: wk
      } = Yk;
      return Qk.open[wk] ? Qk.live[wk] ? {
        key: Qk.on ? `${Ec}lookLaserFiring` : `${Ec}lookLaserReady`
      } : {
        key: `${Ec}lookLaserBlocked`
      } : {
        key: `${Ec}lookLaserClosed`
      }
    }

    function Bc(kk, Rk) {
      const jk = [];
      for (let rk = 1; rk < Wj.LASER_D; rk++) kk & 1 << Rk * (Wj.LASER_D - 1) + rk - 1 && jk.push(rk);
      return jk
    }
    const Ic = {
      firing: `${Ec}colSlotFiring`,
      ready: `${Ec}colSlotReady`,
      blocked: `${Ec}colSlotBlocked`,
      empty: `${Ec}colSlotEmpty`,
      closed: `${Ec}colSlotClosed`
    };

    function dc(kk, Rk, jk, rk) {
      let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Qk = UR(kk),
        wk = UR(Rk),
        Tk = UR(jk),
        ck = Tk.filter(Boolean).length,
        yk = Qk.filter(Boolean).length,
        Uk = [0, 1, 2, 3].map((kk => wk[kk] ? Qk[kk] ? Tk[kk] ? rk ? "firing" : "ready" : "blocked" : (kk => Bc(Yk, kk).length > 0)(kk) ? "blocked" : "empty" : "closed")),
        Ak = Uk.indexOf("blocked"),
        Ck = Ak < 0 && yk > 0 ? Uk.indexOf("empty") : -1;
      return Uk.map(((kk, Rk) => {
        const jk = Rk === Ak ? {
          key: `${Ec}colSlotClear`
        } : Rk === Ck ? {
          key: `${Ec}colSlotAdd`,
          params: {
            time: Lc(Math.min(4, ck + 1))
          }
        } : null;
        return {
          dir: Rk,
          tone: kk,
          title: {
            key: "blocked" !== kk || Qk[Rk] ? Ic[kk] : `${Ec}colSlotGap`,
            keys: {
              dir: Gc[Rk]
            }
          },
          hint: jk
        }
      }))
    }

    function lc(kk) {
      var Rk;
      return "noPower" === kk.baf2ColState && kk.baf2ColRxState ? OT({
        baf2RxState: kk.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (Rk = kk.baf2ColRxHeat) && void 0 !== Rk ? Rk : 0
      }) : null
    }

    function Sc(kk) {
      const Rk = UR(kk.baf2ColSpots).filter(Boolean).length,
        jk = UR(kk.baf2ColLive);
      let rk = 0,
        Yk = 0;
      return UR(kk.baf2ColLasers).forEach(((kk, Rk) => {
        kk && (rk++, Yk += jk[Rk] ? 0 : 1)
      })), Yk > 0 ? {
        key: `${Ec}colSubSome`,
        params: {
          blocked: String(Yk),
          lasers: String(rk)
        }
      } : Rk < 4 ? {
        key: `${Ec}colSubSpots`,
        params: {
          lasers: String(rk),
          spots: String(Rk)
        }
      } : {
        key: `${Ec}colSub`,
        params: {
          lasers: String(rk)
        }
      }
    }

    function qc(kk) {
      const Rk = lc(kk);
      if ("idle" === kk.baf2ColRxState && Rk) return {
        key: `${Ec}colState_noPowerIdle`
      };
      if (Rk) return {
        key: `${Ec}colState_noPowerReactor`,
        keys: {
          state: Rk.label
        }
      };
      if ("noInput" !== kk.baf2ColState) return {
        key: `${Ec}colState_${kk.baf2ColState}`
      };
      const jk = String(Math.max(0, Wj.NOVA_SA - kk.baf2ColSa)),
        rk = String(Math.max(0, Wj.NOVA_GD - kk.baf2ColGd));
      return "0" !== jk && "0" !== rk ? {
        key: `${Ec}colState_noInput`,
        params: {
          sa: jk,
          gd: rk
        }
      } : "0" !== jk ? {
        key: `${Ec}colState_noStarAlloy`,
        params: {
          sa: jk
        }
      } : "0" !== rk ? {
        key: `${Ec}colState_noGlowDust`,
        params: {
          gd: rk
        }
      } : {
        key: `${Ec}colState_running`
      }
    }

    function nc(kk) {
      return kk.baf2ColP < 0 ? `${Ec}colNext` : function(kk) {
        const Rk = kk.baf2ColState;
        return kk.baf2ColP >= 0 && ("blocked" === Rk || "noLasers" === Rk || "noPower" === Rk)
      }(kk) ? `${Ec}colStalled` : null === Kc(kk) ? `${Ec}colMaking` : `${Ec}colNovaIn`
    }

    function Kc(kk) {
      if (kk.baf2ColP < 0 || kk.baf2ColWant <= 0) return null;
      const Rk = kk.baf2ColFocusPerS * Math.min(1, kk.baf2ColDraw / kk.baf2ColWant);
      return Rk > 0 ? Math.max(0, Wj.NOVA_FOCUS - kk.baf2ColP) / Rk : null
    }

    function ac(kk, Rk) {
      const jk = [];
      for (let rk = 1; rk <= 3; rk++) {
        const Yk = [kk[0], kk[1] - rk, kk[2]];
        if (!Rk(Yk)) return jk;
        jk.push(Yk)
      }
      return []
    }

    function pc(kk, Rk) {
      const jk = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let rk = 0; rk < 4; rk++) {
        const Yk = rk,
          Qk = Tr(kk.focus, Yk, Wj.LASER_D);
        if (kk.lasers[rk] || !kk.open[rk] || !Rk(Qk)) continue;
        const wk = [];
        for (let jk = 1; jk < Wj.LASER_D; jk++) {
          const rk = Tr(kk.focus, Yk, jk);
          Rk(rk) || wk.push(rk)
        }
        jk.supports.push(...ac(Qk, Rk)), 0 === wk.length ? jk.free.push(Qk) : (jk.blocked.push(Qk), jk.gaps.push(...wk))
      }
      return jk
    }
    const zc = Wj.LASER_D - .25,
      Fc = 4,
      Hc = 2,
      Zc = 16;
    const oc = {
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
        blendMode: LT.g.Standard,
        soft: !0
      },
      tc = {
        green: oc,
        pink: {
          ...oc,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function Xc(kk, Rk) {
      const jk = {
        ...Rk.params
      };
      for (const [Yk, Qk] of Object.entries(null !== (rk = Rk.keys) && void 0 !== rk ? rk : {})) {
        var rk;
        jk[Yk] = kk(Qk)
      }
      return jk
    }
    const xc = "buildAFactory2Game:",
      Jc = 2 * Wj.LASER_D + 1,
      Nc = Wj.LASER_D;

    function vc(kk) {
      return kk(`${xc}colFocusTip`, {
        need: Dc(Wj.NOVA_FOCUS)
      })
    }

    function fc(kk, Rk) {
      return kk(Rk.key, Xc(kk, Rk))
    }

    function ic(kk) {
      const Rk = kk.getStatus();
      return {
        status: Rk,
        entry: Rk ? kk.entryAtRoot(Rk.baf2ColAt) : void 0
      }
    }

    function Vc(kk, Rk) {
      return {
        left: 100 * (Nc + kk) / Jc + "%",
        top: 100 * (Nc + Rk) / Jc + "%"
      }
    }

    function sc(kk) {
      let {
        status: Rk,
        entry: jk
      } = kk;
      const rk = UR(Rk.baf2ColLasers),
        Yk = UR(Rk.baf2ColSpots),
        Qk = UR(Rk.baf2ColLive),
        wk = !0 === (null === jk || void 0 === jk ? void 0 : jk.on),
        Tk = Wj.LASER_D,
        ck = [];
      for (let Ek = 0; Ek < 4; Ek++) {
        const [kk, , Rk] = wr[Ek];
        if (Qk[Ek]) {
          const jk = 100 * (Tk - 1) / Jc,
            rk = kk + Rk > 0 ? 100 * (Nc + 1) / Jc : 100 * (Nc - (Tk - 1)) / Jc,
            Yk = 100 * (Nc + .35) / Jc,
            Qk = 30 / Jc,
            yk = 0 !== kk ? {
              left: `${rk}%`,
              width: `${jk}%`,
              top: `${Yk}%`,
              height: `${Qk}%`
            } : {
              top: `${rk}%`,
              height: `${jk}%`,
              left: `${Yk}%`,
              width: `${Qk}%`
            };
          ck.push((0, UQ.jsx)("i", {
            className: UY()("Baf2ColDiagramBeam", {
              Off: !wk
            }),
            style: yk
          }, `beam${Ek}`))
        }
        const jk = rk[Ek] ? "Baf2ColDiagramLaser" : Yk[Ek] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        ck.push((0, UQ.jsx)("i", {
          className: jk,
          style: Vc(kk * Tk, Rk * Tk)
        }, `spot${Ek}`))
      }
      for (let Ek = 0; Ek < 4; Ek++) {
        if (rk[Ek] || !Yk[Ek]) continue;
        const [kk, , jk] = wr[Ek];
        for (const rk of Bc(null !== (yk = Rk.baf2ColGaps) && void 0 !== yk ? yk : 0, Ek)) {
          var yk;
          ck.push((0, UQ.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: Vc(kk * rk, jk * rk)
          }, `gap${Ek},${rk}`))
        }
      }
      for (const [Ek, , Gk] of null !== (Uk = null === jk || void 0 === jk ? void 0 : jk.blockers) && void 0 !== Uk ? Uk : []) {
        var Uk, Ak, Ck;
        const kk = Ek - (null !== (Ak = null === jk || void 0 === jk ? void 0 : jk.focus[0]) && void 0 !== Ak ? Ak : 0),
          Rk = Gk - (null !== (Ck = null === jk || void 0 === jk ? void 0 : jk.focus[2]) && void 0 !== Ck ? Ck : 0);
        ck.push((0, UQ.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: Vc(kk, Rk)
        }, `block${kk},${Rk}`))
      }
      return (0, UQ.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [ck, (0, UQ.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function uc(kk) {
      let {
        status: Rk
      } = kk;
      const {
        t: jk
      } = (0, GY.D)(), rk = UR(Rk.baf2ColLive).filter(Boolean).length;
      return (0, UQ.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, UQ.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: vc(jk),
          children: jk(`${xc}colLadder`)
        }), (0, UQ.jsx)("ul", {
          children: [1, 2, 3, 4].map((kk => (0, UQ.jsx)("li", {
            className: UY()({
              On: kk === rk
            }),
            children: jk(`${xc}colLadderChip`, {
              lasers: String(kk),
              time: Lc(kk)
            })
          }, kk)))
        })]
      })
    }

    function Pc(kk) {
      let {
        item: Rk,
        held: jk,
        need: rk,
        cap: Yk
      } = kk;
      const {
        t: Qk
      } = (0, GY.D)(), wk = Math.min(jk, rk);
      return (0, UQ.jsxs)("li", {
        className: UY()("Baf2ColTile", {
          Short: jk < rk
        }),
        children: [(0, UQ.jsx)(mc, {
          item: Rk
        }), (0, UQ.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Qk(`${xc}colOutOf`, {
            amount: String(wk),
            cap: String(rk)
          })
        }), (0, UQ.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, UQ.jsx)("i", {
            style: {
              width: 100 * wk / rk + "%"
            }
          })
        }), jk > rk && (0, UQ.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Qk(`${xc}colIntakeHeld`, {
            amount: String(jk),
            cap: String(Yk)
          })
        })]
      })
    }

    function mc(kk) {
      let {
        item: Rk
      } = kk;
      const {
        t: jk
      } = (0, GY.D)();
      return (0, UQ.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, UQ.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, UQ.jsx)(DY.c, {
            itemName: Rk,
            amount: 0
          })
        }), (0, UQ.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, sY.e)(jk, Rk)
        })]
      })
    }

    function hc(kk) {
      switch (kk.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function gc(kk) {
      var Rk, jk, Yk;
      let {
        store: Qk,
        close: wk
      } = kk;
      const {
        t: Tk
      } = (0, GY.D)(), ck = dw(), {
        status: yk,
        entry: Uk
      } = function(kk) {
        const [Rk, jk] = (0, rk.useState)((() => ic(kk)));
        return (0, rk.useEffect)((() => (jk(ic(kk)), kk.subscribe((() => {
          jk(ic(kk))
        })))), [kk]), Rk
      }(Qk), [Ak, Ck] = (0, rk.useState)(null), Ek = null === yk || void 0 === yk ? void 0 : yk.baf2ColHold;
      (0, rk.useEffect)((() => {
        Ck(null)
      }), [Ek]);
      const Gk = (0, rk.useRef)({
          p: -1,
          n: 0
        }),
        Lk = null !== (Rk = null === yk || void 0 === yk ? void 0 : yk.baf2ColP) && void 0 !== Rk ? Rk : -1;
      Lk < Gk.current.p && Gk.current.n++, Gk.current.p = Lk;
      const Dk = (0, rk.useRef)(null),
        [bk] = (0, rk.useState)((() => {
          return (kk = Qk.heldAtOpen()) === kr || kk === Rr ? {
            key: `${Ec}colBeltItIn`,
            item: kk
          } : null;
          var kk
        }));
      if (!yk) return null;
      const Bk = yk.baf2ColMember,
        Ik = yk.baf2ColP >= 0,
        dk = function(kk, Rk) {
          if (kk.baf2ColP >= 0 && kk.baf2ColDraw > 0) {
            const Rk = kk.baf2ColWant > 0 ? Math.min(1, kk.baf2ColDraw / kk.baf2ColWant) : 0;
            return {
              focus: kk.baf2ColFocusPerS * Rk,
              draw: kk.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === kk.baf2ColState && Rk && Rk.draw > 0 ? {
            ...Rk,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(yk, Dk.current);
      Dk.current = dk.draw > 0 ? dk : null;
      const lk = "slowed" === yk.baf2ColState || "noPower" === yk.baf2ColState,
        Sk = Kc(yk),
        qk = null !== Ak && void 0 !== Ak ? Ak : yk.baf2ColHold,
        nk = function(kk) {
          var Rk, jk;
          return "idle" === kk.baf2ColRxState ? null : null !== (Rk = null === (jk = lc(kk)) || void 0 === jk ? void 0 : jk.fix) && void 0 !== Rk ? Rk : null
        }(yk),
        Kk = null === nk && null === bk ? function(kk) {
          var Rk;
          const jk = kk.baf2ColSentTo;
          if (!jk) return null;
          const rk = null !== (Rk = kk.baf2ColSentHeld) && void 0 !== Rk ? Rk : null;
          return {
            key: null === rk ? `${Ec}colNovaSentToMachine` : `${Ec}colNovaSentTo`,
            target: jk,
            held: rk
          }
        }(yk) : null,
        ak = Ik ? Tk(`${xc}colFocusOf`, {
          focus: Dc(yk.baf2ColP),
          need: Dc(Wj.NOVA_FOCUS)
        }) : null;
      return (0, UQ.jsx)(ww.e, {
        close: wk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, UQ.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, UQ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UQ.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, UQ.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, UQ.jsx)(DY.c, {
                  itemName: Oj,
                  amount: 0
                })
              }), (0, UQ.jsxs)("div", {
                children: [(0, UQ.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, sY.e)(Tk, Oj)
                }), (0, UQ.jsx)("p", {
                  children: fc(Tk, Sc(yk))
                })]
              })]
            }), (0, UQ.jsx)(Tw.f, {
              onClick: wk
            })]
          }), (0, UQ.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, UQ.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, UQ.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, UQ.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Tk(nc(yk), {
                    time: null === Sk ? "" : cQ(Tk, Sk)
                  })
                }), (0, UQ.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, UQ.jsx)("i", {
                    style: {
                      width: (Ik ? 100 * yk.baf2ColP / Wj.NOVA_FOCUS : 0) + "%"
                    }
                  }, Gk.current.n)
                }), (0, UQ.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, UQ.jsxs)("span", {
                    title: vc(Tk),
                    children: [(0, UQ.jsx)("b", {
                      children: Dc(dk.focus)
                    }), " ", Tk(`${xc}colFocusPerS`)]
                  }), (0, UQ.jsxs)("span", {
                    className: UY()("Baf2ColDraw", {
                      Short: lk
                    }),
                    children: [(0, UQ.jsx)(LY.e, {
                      name: "bolt"
                    }), lk ? Tk(`${xc}colDrawOf`, {
                      draw: Dc(yk.baf2ColDraw),
                      want: Dc(yk.baf2ColWant)
                    }) : Tk(`${xc}colPowerPerS`, {
                      rate: Dc(dk.draw)
                    })]
                  }), null !== ak && (0, UQ.jsx)("span", {
                    className: "Soft",
                    children: ak
                  })]
                })]
              }), (0, UQ.jsx)("p", {
                className: UY()("Baf2ColState", hc(yk)),
                children: fc(Tk, qc(yk))
              }), null !== nk && (0, UQ.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Tk(nk)
              }), null === nk && null !== bk && (0, UQ.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Tk(bk.key, {
                  item: (0, sY.e)(Tk, bk.item)
                })
              }), Kk && (0, UQ.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Tk(Kk.key, {
                  target: (0, sY.e)(Tk, Kk.target),
                  amount: String(null !== (jk = Kk.held) && void 0 !== jk ? jk : 0)
                })
              }), (0, UQ.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, UQ.jsx)(Pc, {
                  item: kr,
                  held: yk.baf2ColSa,
                  need: Wj.NOVA_SA,
                  cap: Wj.SA_CAP
                }), (0, UQ.jsx)(Pc, {
                  item: Rr,
                  held: yk.baf2ColGd,
                  need: Wj.NOVA_GD,
                  cap: Wj.GD_CAP
                }), (0, UQ.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, UQ.jsx)(mc, {
                    item: "Nova Matter"
                  }), (0, UQ.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Tk(`${xc}colNovaHeld`, {
                      amount: String(yk.baf2ColOut),
                      cap: String(Wj.OUT_CAP)
                    })
                  }), Bk && (0, UQ.jsx)(Tw.j, {
                    className: "Baf2ColTake",
                    disabled: 0 === yk.baf2ColOut,
                    onClick: () => {
                      ck.send(CR, {
                        baf2ColAt: yk.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: Tk(`${xc}colTake`)
                  })]
                })]
              }), Bk && (0, UQ.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": qk,
                className: UY()("Baf2ColHold", {
                  On: qk
                }),
                onClick: kk => {
                  kk.detail > 0 && kk.currentTarget.blur(), Ck(!qk), ck.send(CR, {
                    baf2ColAt: yk.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !qk
                  })
                },
                children: [(0, UQ.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, UQ.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, UQ.jsx)("b", {
                    children: Tk(`${xc}colHold`)
                  }), (0, UQ.jsx)("span", {
                    children: Tk(`${xc}colHoldNote`)
                  })]
                })]
              })]
            }), (0, UQ.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, UQ.jsx)(sc, {
                status: yk,
                entry: Uk
              }), (0, UQ.jsx)("ul", {
                className: "Baf2ColSlots",
                children: dc(yk.baf2ColLasers, yk.baf2ColSpots, yk.baf2ColLive, dk.beamsOn, null !== (Yk = yk.baf2ColGaps) && void 0 !== Yk ? Yk : 0).map((kk => (0, UQ.jsxs)("li", {
                  className: kk.tone,
                  children: [(0, UQ.jsx)("b", {
                    children: fc(Tk, kk.title)
                  }), null !== kk.hint && (0, UQ.jsx)("span", {
                    children: fc(Tk, kk.hint)
                  })]
                }, kk.dir)))
              }), (0, UQ.jsx)(uc, {
                status: yk
              })]
            })]
          })]
        })
      })
    }
    const ec = "buildAFactory2Game:",
      Wc = 36e5,
      Oc = 864e5;

    function Mc(kk, Rk, jk) {
      return Math.max(0, Math.ceil((kk + Rk - Math.max(jk, kk)) / 1e3))
    }

    function ky(kk) {
      return kk.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function Ry(kk) {
      return "Homestead" === kk
    }

    function jy(kk) {
      return function(kk) {
        let Rk = 0;
        for (const jk of kk) {
          const kk = /^Island ([1-9]\d{0,5})$/.exec(jk);
          kk && (Rk = Math.max(Rk, Number(kk[1])))
        }
        return `Island ${Rk+1}`
      }(kk.map((kk => kk.baf2IslandName)))
    }

    function ry(kk, Rk) {
      return function(kk) {
        return `${ec}islandsBlocked${kk[0].toUpperCase()}${kk.slice(1)}`
      }("degraded" === kk && 0 === Rk ? "stuck" : kk)
    }

    function Yy(kk) {
      return kk.filter((kk => {
        var Rk;
        return !kk.baf2IslandActive && void 0 === kk.baf2IslandUnreadable && void 0 === (null === (Rk = kk.baf2IslandCoop) || void 0 === Rk ? void 0 : Rk.baf2CoopState)
      })).length
    }

    function Qy(kk) {
      return "coopMoving" === kk || "coopUnreachable" === kk
    }

    function wy(kk, Rk) {
      const jk = Rk > 0;
      return {
        change: null === kk && !jk,
        switch: (null === kk || "degraded" === kk || Qy(kk)) && !jk,
        rename: "loading" !== kk && "degraded" !== kk && "stuck" !== kk
      }
    }

    function Ty(kk, Rk) {
      return void 0 === kk || "corrupt" === kk && Rk
    }
    const cy = SY.d + 15e3;

    function yy(kk, Rk, jk) {
      if (null !== kk && void 0 !== kk && kk.untilGone) {
        var rk;
        return !("dismiss" === kk.untilGone && void 0 === (null === (rk = Rk.baf2IslandCoop) || void 0 === rk ? void 0 : rk.baf2CoopState)) && jk - kk.atMs < cy
      }
      return void 0 !== kk && jk - kk.atMs < SY.d && Rk.baf2IslandName === kk.from
    }

    function Uy(kk) {
      return "core" === (null === kk || void 0 === kk ? void 0 : kk.kind) ? kk.core : "islands" === (null === kk || void 0 === kk ? void 0 : kk.kind) ? kk.backToCore : void 0
    }

    function Ay(kk) {
      return `\0${kk}\0`
    }

    function Cy(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const rk = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Qk of Object.keys(jk)) rk[Qk] = Ay(Qk);
      let Yk = Object.keys(rk).length > 0 ? kk(Rk, rk) : kk(Rk);
      for (const [Qk, wk] of Object.entries(jk)) Yk = Yk.split(Ay(Qk)).join(wk);
      return Yk
    }

    function Ey(kk, Rk) {
      return kk ? Rk ? "enabled" : "disabled" : "hidden"
    }
    const Gy = {
      removed: `${ec}islandsCoopRemoved`,
      deleted: `${ec}islandsCoopDeleted`,
      notReady: `${ec}islandsCoopNotReady`,
      gone: `${ec}islandsCoopGone`
    };

    function Ly(kk) {
      var Rk;
      return "member" !== (null === (Rk = kk.baf2IslandCoop) || void 0 === Rk ? void 0 : Rk.baf2CoopRole) && "newer" !== kk.baf2IslandUnreadable
    }

    function Dy(kk, Rk, jk, rk, Yk, Qk) {
      const wk = kk.baf2IslandActive,
        Tk = kk.baf2IslandUnreadable,
        ck = kk.baf2IslandCoop,
        yk = function(kk, Rk, jk) {
          return {
            switch: kk.switch && void 0 === Rk,
            delete: kk.change && Ty(Rk, jk)
          }
        }(Rk, Tk, rk),
        Uk = wk && void 0 !== ck && void 0 === ck.baf2CoopState && "coopUnreachable" === Qk,
        Ak = {
          switch: Ey((!wk || Uk) && void 0 === Tk, Uk || yk.switch),
          switchLabel: Uk ? "tryAgain" : "switch",
          rename: Ey(!0, Rk.rename),
          delete: Ey(!wk, yk.delete),
          deleteWaits: !wk && Ty(Tk, rk),
          people: Ey(void 0 !== kk.baf2IslandInvitable || Yk && wk && void 0 === Tk && void 0 === ck, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        Ck = !wk && yk.delete;
      if (void 0 === ck) return jk ? {
        ...Ak,
        delete: Ey(!wk, !1),
        deleteWaits: !1,
        note: Ck ? {
          key: `${ec}islandsCoopKeepOwn`
        } : null
      } : Ak;
      const Ek = ck.baf2CoopState,
        Gk = ck.baf2CoopMembers.length > 1,
        Lk = {
          ...Ak,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Ek && "member" === ck.baf2CoopRole) return {
        ...Lk,
        dismiss: Ey(!0, Rk.rename),
        note: {
          key: Gy[Ek],
          names: {
            owner: ck.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Ek) {
        let kk = {
          key: `${ec}islandsCoopOwnLost`
        };
        return Ck && Gk ? kk = {
          key: `${ec}islandsCoopDeleteMembers`
        } : Ck && jk && (kk = {
          key: `${ec}islandsCoopKeepOwn`
        }), {
          ...Lk,
          delete: Ey(!wk, yk.delete && !Gk && !jk),
          deleteWaits: Ak.deleteWaits && !Gk && !jk,
          note: kk
        }
      }
      if ("member" === ck.baf2CoopRole) return {
        ...Ak,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: Ey(!0, wk ? Rk.switch : Rk.rename)
      };
      const Dk = ck.baf2CoopManageHere;
      let bk = null;
      var Bk;
      Dk || wk ? Ck && Gk ? bk = {
        key: `${ec}islandsCoopDeleteMembers`
      } : Ck && jk && (bk = {
        key: `${ec}islandsCoopKeepOwn`
      }) : bk = {
        key: null !== (Bk = ck.baf2CoopLeft) && void 0 !== Bk && Bk.length ? `${ec}islandsCoopManageThereClaim` : `${ec}islandsCoopManageThere`
      };
      return {
        ...Ak,
        rename: Ey(!0, Rk.rename && Dk),
        delete: Ey(!wk, yk.delete && !Gk && !jk),
        deleteWaits: Ak.deleteWaits && !Gk && !jk,
        people: "enabled",
        peopleLabel: "players",
        unshare: Ey(Dk && wk && !Gk, Rk.change),
        remove: Dk,
        note: bk
      }
    }

    function by(kk) {
      var Rk;
      const jk = kk.baf2IslandCoop;
      if ("owner" !== (null === jk || void 0 === jk ? void 0 : jk.baf2CoopRole) || void 0 !== jk.baf2CoopState || null === (Rk = jk.baf2CoopLeft) || void 0 === Rk || !Rk.length) return null;
      const rk = kk.baf2IslandActive && jk.baf2CoopManageHere;
      return {
        left: jk.baf2CoopLeft,
        claim: rk,
        goThere: !rk && jk.baf2CoopManageHere
      }
    }

    function By(kk) {
      return kk.baf2CoopMembers.length >= kk.baf2CoopMax
    }

    function Iy(kk, Rk, jk) {
      return void 0 !== kk && Rk < kk.answer && jk - kk.atMs < SY.d
    }
    const dy = "buildAFactory2Game:";

    function ly(kk, Rk) {
      return {
        onKeyDown: jk => {
          jk.stopPropagation(), jk.nativeEvent.isComposing || 229 === jk.nativeEvent.keyCode || ("Enter" === jk.key ? (jk.preventDefault(), kk()) : "Escape" === jk.key && (jk.preventDefault(), Rk()))
        }
      }
    }

    function Sy(kk) {
      return {
        onKeyDown: Rk => {
          "Escape" !== Rk.key || Rk.nativeEvent.isComposing || (Rk.preventDefault(), Rk.stopPropagation(), kk())
        }
      }
    }

    function qy(kk) {
      kk.currentTarget.select()
    }

    function ny(kk, Rk) {
      (0, rk.useEffect)((() => {
        var jk;
        kk && (null === (jk = Rk.current) || void 0 === jk || jk.scrollIntoView({
          block: "nearest"
        }))
      }), [kk, Rk])
    }

    function Ky(kk) {
      const [Rk, jk] = (0, rk.useState)(null);
      return (0, rk.useEffect)((() => {
        const Rk = document.querySelector(".UiRequests"),
          rk = kk.current;
        if (!Rk || !rk || "undefined" === typeof ResizeObserver) return;
        const Yk = () => {
          const kk = Rk.getBoundingClientRect(),
            Yk = rk.getBoundingClientRect(),
            Qk = rk.parentElement,
            wk = Qk && parseFloat(getComputedStyle(Qk).paddingTop) || 0,
            Tk = function(kk, Rk, jk, rk) {
              if (!kk || kk.height <= 0 || kk.right <= Rk.left || kk.left >= Rk.right) return null;
              const Yk = Math.max(rk, kk.bottom + 8);
              return {
                marginTop: Math.round(Yk - rk),
                maxHeight: Math.max(0, Math.floor(jk - Yk - rk))
              }
            }(kk, Yk, window.innerHeight, wk);
          jk((kk => (null === kk || void 0 === kk ? void 0 : kk.marginTop) === (null === Tk || void 0 === Tk ? void 0 : Tk.marginTop) && (null === kk || void 0 === kk ? void 0 : kk.maxHeight) === (null === Tk || void 0 === Tk ? void 0 : Tk.maxHeight) ? kk : Tk))
        };
        Yk();
        const Qk = new ResizeObserver(Yk);
        return Qk.observe(Rk), window.addEventListener("resize", Yk), () => {
          Qk.disconnect(), window.removeEventListener("resize", Yk)
        }
      }), [kk]), Rk
    }

    function ay() {
      (0, rk.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function py(kk) {
      (0, rk.useEffect)((() => {
        var Rk;
        null === (Rk = kk.current) || void 0 === Rk || Rk.focus()
      }), [kk])
    }

    function zy(kk) {
      const [Rk, jk] = (0, rk.useState)(Date.now);
      return (0, rk.useEffect)((() => {
        const Rk = window.setInterval((() => {
          jk(Date.now())
        }), kk);
        return () => {
          window.clearInterval(Rk)
        }
      }), [kk]), Rk
    }

    function Fy(kk) {
      let {
        tier: Rk,
        t: jk
      } = kk;
      const {
        kind: rk,
        short: Yk
      } = Dk(Rk), Qk = Ek(Rk, Gk), wk = jk(`${dy}${Qk.key}`, {
        ...Qk.params,
        name: jk(`${dy}${bk(Rk).nameKey}`)
      });
      return (0, UQ.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, UQ.jsx)("span", {
          className: UY()("Baf2IslandTierPip", {
            Stage: "tier" !== rk
          }),
          "aria-hidden": "true",
          children: Yk
        }), wk]
      })
    }

    function Hy(kk) {
      let {
        note: Rk,
        className: jk,
        t: rk
      } = kk;
      return (0, UQ.jsx)("p", {
        className: UY()("Baf2IslandNote", jk),
        children: Cy(rk, Rk.key, Rk.names, Rk.params)
      })
    }
    const Zy = "buildAFactory2Game:";

    function oy(kk) {
      let {
        message: Rk,
        arrivedAtMs: jk,
        close: Yk,
        leave: Qk
      } = kk;
      const wk = dw(),
        {
          t: Tk
        } = (0, GY.D)(),
        ck = zy(1e3),
        yk = (0, rk.useRef)(null);
      ay(), (0, rk.useEffect)((() => {
        var kk;
        null === (kk = yk.current) || void 0 === kk || kk.focus()
      }), []);
      const Uk = Mc(jk, Rk.baf2TransferInMs, ck),
        Ak = jk + Rk.baf2TransferInMs - 1e3,
        [Ck, Ek] = (0, rk.useState)(null);
      (0, rk.useEffect)((() => {
        const kk = window.setTimeout((() => {
          Ek(Ak)
        }), Math.max(0, Ak - Date.now()));
        return () => {
          window.clearTimeout(kk)
        }
      }), [Ak]);
      const Gk = Ck === Ak || ck >= Ak,
        Lk = Rk.baf2TransferIsland,
        Dk = Rk.baf2TransferOwner;
      return (0, UQ.jsx)(ww.e, {
        close: Yk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, UQ.jsxs)("section", {
          ref: yk,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, UQ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UQ.jsxs)("div", {
              children: [(0, UQ.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Dk ? Cy(Tk, `${Zy}islandsTransferOwn`, {
                  island: Lk
                }) : Cy(Tk, `${Zy}islandsTransfer`, {
                  island: Lk,
                  owner: Dk
                })
              }), (0, UQ.jsx)("p", {
                children: Gk ? Tk(`${Zy}islandsTransferNow`) : Tk(`${Zy}islandsTransferIn`, {
                  time: cQ(Tk, Uk)
                })
              })]
            }), (0, UQ.jsx)(Tw.f, {
              ariaLabel: Tk(`${Zy}islandsClose`),
              onClick: Yk
            })]
          }), !Gk && (0, UQ.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, UQ.jsx)("p", {
              className: "Baf2TransferNote",
              children: Tk(`${Zy}islandsTransferNote`)
            }), (0, UQ.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, UQ.jsx)(Tw.d, {
                onClick: () => {
                  wk.send(rR, {
                    baf2CoopAction: "stay"
                  }), Qk()
                },
                children: Tk(`${Zy}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var ty = jk(1963),
      Xy = jk(1465),
      xy = jk.n(Xy);
    const Jy = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const Ny = "buildAFactory2Game:",
      vy = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function fy(kk, Rk, jk) {
      return void 0 === Rk ? jk : "string" === typeof Rk ? Rk : Array.isArray(Rk) ? Rk.map((Rk => "string" === typeof Rk ? Rk : "translationKey" in Rk ? kk(Rk.translationKey) : "")).join("") : kk(Rk.translationKey)
    }

    function iy(kk) {
      const Rk = {};
      for (const [jk, rk] of Object.entries(null !== kk && void 0 !== kk ? kk : {})) Rk[jk] = rk < 0 ? TQ(rk) : rk.toLocaleString("en-US");
      return Rk
    }

    function Vy(kk, Rk) {
      const jk = Rk ? "touch" : "mouse";
      return {
        use: kk(`${Ny}lookUse_${jk}`),
        Use: kk(`${Ny}lookUseStart_${jk}`)
      }
    }
    const sy = (0, rk.memo)((function(kk) {
      let {
        item: Rk
      } = kk;
      return (0, UQ.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, UQ.jsx)(DY.c, {
          itemName: Rk,
          amount: 0
        })
      })
    }));

    function uy(kk) {
      let {
        label: Rk,
        percent: jk,
        progress: rk
      } = kk;
      return (0, UQ.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, UQ.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${Rk}: ${rk}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": jk,
          children: (0, UQ.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${jk}%`
            }
          })
        }), (0, UQ.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: rk
        })]
      })
    }

    function Py(kk) {
      let {
        chips: Rk
      } = kk;
      return (0, UQ.jsx)("span", {
        className: "Baf2QuestChips",
        children: Rk.map((kk => {
          let [Rk, jk, rk] = kk;
          const Yk = jk >= rk;
          return (0, UQ.jsxs)("span", {
            className: UY()("Baf2QuestChip", {
              Met: Yk
            }),
            children: [(0, UQ.jsx)(sy, {
              item: Rk
            }), (0, UQ.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: Yk ? `\u2713${rk}` : `${jk}/${rk}`
            })]
          }, Rk)
        }))
      })
    }

    function my(kk, Rk) {
      const {
        key: jk,
        params: rk
      } = Ek(Rk, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return kk(`${Ny}${jk}`, {
        ...rk,
        name: kk(`${Ny}${bk(Rk).nameKey}`)
      })
    }

    function hy(kk) {
      let {
        core: Rk,
        t: jk
      } = kk;
      const [rk, Yk] = Rk, Qk = Yk > 0 ? Math.floor(100 * rk / Yk) : 100;
      return (0, UQ.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": jk(`${Ny}questCoreLabel`, {
          have: String(rk),
          need: String(Yk)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Qk,
        children: [(0, UQ.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: jk(`${Ny}questCore`, {
            percent: String(Qk)
          })
        }), (0, UQ.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, UQ.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Qk}%`
            }
          })
        })]
      })
    }

    function gy(kk) {
      let {
        rows: Rk,
        t: jk
      } = kk;
      const rk = Rk.filter((kk => kk.done)).length;
      return (0, UQ.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": jk(`${Ny}questStepsProgress`, {
          done: String(rk),
          total: String(Rk.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": Rk.length,
        "aria-valuenow": rk,
        children: Rk.map((kk => (0, UQ.jsx)("span", {
          className: UY()("Baf2QuestSegment", {
            Done: kk.done,
            Current: kk.current
          })
        }, kk.id)))
      })
    }
    const ey = (0, rk.memo)(Oy, Wy);

    function Wy(kk, Rk) {
      const jk = jk => kk.view.itemNames[jk] === Rk.view.itemNames[jk];
      return kk.t === Rk.t && kk.extra === Rk.extra && (null === kk.row.item || jk(kk.row.item)) && kk.row.madeFor.every(jk) && kk.row.also.every(jk) && xy()(kk.row, Rk.row)
    }

    function Oy(kk) {
      let {
        row: Rk,
        view: jk,
        t: rk,
        extra: Yk
      } = kk;
      const {
        isTouchScreen: Qk
      } = (0, QY.p)(["isTouchScreen"]), wk = Rk.item ? function(kk, Rk, jk) {
        return 1 !== jk && Jy.has(kk) ? EY(Rk) : null
      }(Rk.key, Rk.item, Rk.total) : null, Tk = wk ? rk(wk) : Rk.item ? fy(rk, jk.itemNames[Rk.item], Rk.item) : "", ck = Rk.also.map((kk => fy(rk, jk.itemNames[kk], kk))), yk = ck.join(", "), Uk = function(kk, Rk) {
        var jk;
        return Rk.length < 2 ? null !== (jk = Rk[0]) && void 0 !== jk ? jk : "" : kk(`${Ny}listAnd`, {
          rest: Rk.slice(0, -1).join(kk(`${Ny}listComma`)),
          last: Rk[Rk.length - 1]
        })
      }(rk, [Tk, ...ck]), Ak = rk(`${Ny}${Rk.key}`, {
        ...Vy(rk, Qk),
        ...iy(Rk.params),
        item: Tk,
        also: yk,
        itemList: Uk,
        total: String(Rk.total)
      }), [Ck, ...Ek] = Ak.split("\n"), Gk = Rk.total > 1 && !Rk.done && !Rk.away;
      return (0, UQ.jsxs)("li", {
        className: UY()("Baf2QuestStep", {
          Done: Rk.done,
          Current: Rk.current,
          JustFinished: Rk.justFinished,
          Away: Rk.away
        }),
        children: [!Rk.done && null !== Rk.item && (0, UQ.jsx)(sy, {
          item: Rk.item
        }), (Rk.done || null === Rk.item) && (0, UQ.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: Rk.done ? "\u2713" : "\u25cb"
        }), (0, UQ.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, UQ.jsx)("strong", {
            children: Ck
          }), Ek.length > 0 && (0, UQ.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Ek.join(" ")
          }), !Rk.done && Rk.madeFor.length > 0 && (0, UQ.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: rk("buildAFactory2Game:questRowFor", {
              items: Rk.madeFor.map((kk => fy(rk, jk.itemNames[kk], kk))).join(" \u2192 ")
            })
          }), Gk && (0, UQ.jsx)(uy, {
            label: Ck,
            percent: Math.round(100 * Rk.amount / Rk.total),
            progress: `${Rk.amount.toLocaleString("en-US")}/${Rk.total.toLocaleString("en-US")}`
          }), !Rk.done && !Rk.away && Rk.chips && Rk.chips.length > 0 && (0, UQ.jsx)(Py, {
            chips: Rk.chips
          }), Yk]
        })]
      })
    }
    const My = "buildAFactory2Game:",
      kU = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      RU = {
        on: `${My}tutorialButtonOn`,
        hud: `${My}tutorialButtonHud`,
        off: `${My}tutorialButtonOff`
      },
      jU = {
        on: `${My}tutorialPickedOn`,
        hud: `${My}tutorialPickedHud`,
        off: `${My}tutorialPickedOff`
      };
    class rU {
      constructor(kk, Rk, jk) {
        this.requests = kk, this.quests = Rk, this.toasts = jk
      }
      next() {
        const kk = function(kk) {
            return zk[(zk.indexOf(kk) + 1) % zk.length]
          }(this.quests.get().tutorial),
          Rk = this.quests.setTutorial(kk);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: kk,
          baf2TutorialSeq: Rk
        }), this.toasts.show({
          baf2ToastText: [(0, sk.Ad)({
            translationKey: jU[kk]
          }, sk.B.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function YU(kk, Rk) {
      let [jk, rk] = Rk;
      return kk(`${Ny}${jk}`, iy(rk))
    }

    function QU(kk) {
      let [Rk, jk] = kk;
      return Rk + JSON.stringify(jk)
    }

    function wU(kk) {
      let {
        goal: Rk,
        t: jk
      } = kk;
      return Rk ? (0, UQ.jsx)("span", {
        className: "Baf2BookGoal",
        children: jk(`${Ny}${Rk}`)
      }) : null
    }

    function TU(kk) {
      let {
        view: Rk,
        t: jk
      } = kk;
      if (!Rk.name) return null;
      const rk = HY(Rk.rows);
      return (0, UQ.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, UQ.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: jk(`${Ny}currentQuest`)
        }), (0, UQ.jsx)("strong", {
          className: "Baf2BookTitle",
          children: YU(jk, Rk.name)
        }), (0, UQ.jsx)(wU, {
          goal: Rk.goal,
          t: jk
        }), rk.length > 1 && (0, UQ.jsx)(gy, {
          rows: rk,
          t: jk
        }), (0, UQ.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: Rk.rows.map((kk => (0, UQ.jsx)(ey, {
            row: kk,
            view: Rk,
            t: jk
          }, kk.id)))
        }), Rk.reward && (0, UQ.jsxs)("span", {
          className: "Baf2BookReward",
          children: [jk(`${Ny}questReward`), (0, UQ.jsx)(sy, {
            item: Rk.reward
          }), fy(jk, Rk.itemNames[Rk.reward], Rk.reward)]
        })]
      })
    }

    function cU(kk) {
      let {
        quest: Rk,
        upcoming: jk,
        t: rk
      } = kk;
      return (0, UQ.jsxs)("li", {
        className: UY()("Baf2BookQuest", {
          Done: Rk[3],
          Upcoming: jk
        }),
        children: [(0, UQ.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: Rk[3] ? "\u2713" : "\u25cb"
        }), (0, UQ.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, UQ.jsx)("strong", {
            className: "Baf2BookTitle",
            children: YU(rk, Rk)
          }), (0, UQ.jsx)(wU, {
            goal: Rk[2],
            t: rk
          })]
        })]
      })
    }

    function yU(kk) {
      let {
        done: Rk,
        total: jk,
        t: rk
      } = kk;
      const Yk = jk > 0 ? Math.round(100 * Rk / jk) : 0,
        Qk = rk(`${Ny}questBookChapterProgress`, {
          done: String(Rk),
          total: String(jk)
        });
      return (0, UQ.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, UQ.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Qk,
          "aria-valuemin": 0,
          "aria-valuemax": jk,
          "aria-valuenow": Rk,
          children: (0, UQ.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${Yk}%`
            }
          })
        }), (0, UQ.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Qk
        })]
      })
    }

    function UU(kk) {
      let {
        view: Rk,
        tier: jk,
        quests: rk,
        t: Yk
      } = kk;
      const Qk = jk === Rk.tier,
        wk = (null !== rk && void 0 !== rk ? rk : []).filter((kk => !kk[4])),
        Tk = (null !== rk && void 0 !== rk ? rk : []).filter((kk => kk[4])),
        ck = wk.filter((kk => kk[3])).length,
        yk = Qk && Rk.name ? QU(Rk.name) : null,
        Uk = wk.findIndex((kk => !kk[3] && QU(kk) === yk));
      return (0, UQ.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, UQ.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, UQ.jsx)("h3", {
            children: my(Yk, jk)
          }), wk.length > 0 && (0, UQ.jsx)(yU, {
            done: ck,
            total: wk.length,
            t: Yk
          }), Qk && Rk.core && (0, UQ.jsx)(hy, {
            core: Rk.core,
            t: Yk
          })]
        }), (0, UQ.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === rk && Qk && (0, UQ.jsx)(TU, {
            view: Rk,
            t: Yk
          }), wk.map(((kk, jk) => jk === Uk ? (0, UQ.jsx)(TU, {
            view: Rk,
            t: Yk
          }, QU(kk)) : (0, UQ.jsx)(cU, {
            quest: kk,
            upcoming: !kk[3],
            t: Yk
          }, QU(kk))))]
        }), Qk && Rk.side && (0, UQ.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, UQ.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: Yk(`${Ny}questSide`)
          }), (0, UQ.jsx)("strong", {
            className: "Baf2BookTitle",
            children: YU(Yk, Rk.side.name)
          }), (0, UQ.jsx)(wU, {
            goal: Rk.side.goal,
            t: Yk
          }), (0, UQ.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, UQ.jsx)(ey, {
              row: Rk.side.row,
              view: Rk,
              t: Yk
            })
          })]
        }), Tk.length > 0 && (0, UQ.jsxs)(UQ.Fragment, {
          children: [(0, UQ.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: Yk(`${Ny}questBookSidesDone`)
          }), (0, UQ.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Tk.map((kk => (0, UQ.jsx)(cU, {
              quest: kk,
              upcoming: !1,
              t: Yk
            }, QU(kk))))
          })]
        })]
      })
    }

    function AU(kk) {
      var Rk, jk, Qk;
      let {
        store: wk,
        tutorial: Tk,
        close: ck
      } = kk;
      const {
        t: yk
      } = (0, GY.D)(), Ak = (0, ty.h)(qY, wk.get()), Ck = null !== (Rk = Ak.tier) && void 0 !== Rk ? Rk : 1, [Ek, Gk] = (0, rk.useState)(null), bk = (null === Ek || void 0 === Ek ? void 0 : Ek.at) === Ck ? Ek.tier : Ck, Bk = (0, rk.useRef)(null), Ik = null !== Ak.chapters;
      (0, rk.useEffect)((() => {
        var kk;
        Bk.current && (Bk.current.scrollTop = 0);
        const Rk = null === (kk = Bk.current) || void 0 === kk ? void 0 : kk.querySelector(".Baf2BookQuest.Current");
        if (Bk.current && Rk) {
          const kk = Rk.getBoundingClientRect().bottom - Bk.current.getBoundingClientRect().bottom;
          kk > 0 && (Bk.current.scrollTop += Math.min(kk, Rk.getBoundingClientRect().top - Bk.current.getBoundingClientRect().top))
        }
      }), [bk, Ik]);
      const dk = null === (jk = Ak.chapters) || void 0 === jk ? void 0 : jk.find((kk => {
        let [Rk] = kk;
        return Rk === bk
      }));
      return (0, UQ.jsx)(ww.e, {
        close: ck,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, UQ.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: vy,
          children: [(0, UQ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UQ.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: yk(`${Ny}questBookTitle`)
            }), (0, UQ.jsx)(Tw.j, {
              className: "Baf2BookTutorialButton",
              disabled: !Ak.tutorialKnown,
              ariaLabel: yk(RU[Ak.tutorial]),
              title: yk(RU[Ak.tutorial]),
              onClick: () => {
                Tk.next()
              },
              children: (0, UQ.jsx)(LY.e, {
                name: kU[Ak.tutorial]
              })
            }), (0, UQ.jsx)(Tw.f, {
              onClick: ck
            })]
          }), (0, UQ.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": yk(`${Ny}questBookChapters`),
            "data-pad-initial-area": !0,
            children: Yk.slice(0, Uk()).map(((kk, Rk) => {
              const jk = Rk + 1,
                {
                  kind: rk,
                  short: Yk
                } = Dk(jk),
                Qk = Lk(jk, Ck),
                wk = Qk ? yk(`${Ny}coreAtomicHidden`) : my(yk, jk);
              return (0, UQ.jsx)("li", {
                children: (0, UQ.jsx)("button", {
                  type: "button",
                  className: UY()({
                    Stage: "tier" !== rk,
                    Atomic: "atomic" === rk,
                    Current: jk === Ck,
                    Selected: jk === bk
                  }),
                  disabled: jk > Ck,
                  "aria-pressed": jk === bk,
                  "aria-label": wk,
                  title: Qk ? void 0 : wk,
                  onClick: () => {
                    Gk({
                      tier: jk,
                      at: Ck
                    })
                  },
                  children: Qk ? "?" : Yk
                })
              }, kk.nameKey)
            }))
          }), (0, UQ.jsxs)("div", {
            ref: Bk,
            className: "Baf2BookBody",
            children: [zY(Ak) && bk === Ck && (0, UQ.jsx)("p", {
              className: "Baf2BookEmpty",
              children: yk(`${Ny}questBookAllDone`)
            }), (0, UQ.jsx)(UU, {
              view: Ak,
              tier: bk,
              quests: null !== (Qk = null === dk || void 0 === dk ? void 0 : dk[1]) && void 0 !== Qk ? Qk : null,
              t: yk
            })]
          })]
        })
      })
    }
    const CU = "buildAFactory2Game:";

    function EU(kk) {
      let {
        tiers: Rk,
        from: jk,
        tier: rk,
        shown: Yk,
        lE: Qk
      } = kk;
      const {
        t: wk
      } = (0, GY.D)(), Tk = Rk.map(((kk, Rk) => {
        const Tk = jk + Rk,
          {
            kind: ck,
            short: yk
          } = Dk(Tk),
          Uk = Lk(Tk, rk);
        return (0, UQ.jsx)("li", {
          children: (0, UQ.jsx)("button", {
            type: "button",
            className: UY()({
              Stage: "tier" !== ck,
              Silhouette: Uk,
              Reached: Tk <= rk,
              Current: Tk === rk,
              Next: Tk === rk + 1,
              Selected: Tk === Yk
            }),
            disabled: Uk,
            "aria-pressed": Tk === Yk,
            "aria-label": Uk ? wk(`${CU}coreAtomicHidden`) : void 0,
            title: Uk ? void 0 : wk(`${CU}${kk.nameKey}`),
            onClick: () => {
              Qk(Tk)
            },
            children: Uk ? "?" : yk
          })
        }, kk.nameKey)
      }));
      return (0, UQ.jsx)(UQ.Fragment, {
        children: Tk
      })
    }

    function GU(kk) {
      let {
        id: Rk,
        label: jk,
        tiers: rk,
        from: Yk,
        ...Qk
      } = kk;
      return (0, UQ.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, UQ.jsx)("span", {
          id: Rk,
          className: "Baf2CoreLadderLabel",
          children: jk
        }), (0, UQ.jsx)("ol", {
          "aria-labelledby": Rk,
          children: (0, UQ.jsx)(EU, {
            ...Qk,
            tiers: rk,
            from: Yk
          })
        })]
      })
    }

    function LU(kk) {
      const {
        t: Rk
      } = (0, GY.D)(), jk = Yk.findIndex((kk => void 0 !== kk.stage)), rk = Yk.findIndex((kk => void 0 !== kk.reactorTier)), Qk = jk < 0 ? Yk : Yk.slice(0, jk), wk = jk < 0 ? [] : Yk.slice(jk, rk < 0 ? void 0 : rk), ck = rk < 0 || !Tk() ? [] : Yk.slice(rk);
      return (0, UQ.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, UQ.jsx)(GU, {
          ...kk,
          id: "baf2CoreTiersLabel",
          label: Rk(`${CU}coreTiersLabel`),
          tiers: Qk,
          from: 1
        }), wk.length > 0 && (0, UQ.jsx)(GU, {
          ...kk,
          id: "baf2CoreStagesLabel",
          label: Rk(`${CU}coreStagesLabel`),
          tiers: wk,
          from: jk + 1
        }), ck.length > 0 && (0, UQ.jsx)(GU, {
          ...kk,
          id: "baf2CoreAtomicLabel",
          label: Rk(`${CU}coreAtomicLabel`),
          tiers: ck,
          from: rk + 1
        })]
      })
    }
    const DU = "buildAFactory2Game:";

    function bU(kk) {
      let {
        item: Rk,
        itemNames: jk,
        children: rk
      } = kk;
      return (0, UQ.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, UQ.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, UQ.jsx)(DY.c, {
            itemName: Rk,
            amount: 0
          })
        }), (0, UQ.jsx)(bY.e, {
          text: jk[Rk]
        }), rk]
      })
    }

    function BU(kk) {
      const Rk = new Map;
      for (const {
          block: rk
        }
        of kk.newDeposits) {
        var jk;
        Rk.set(rk, (null !== (jk = Rk.get(rk)) && void 0 !== jk ? jk : 0) + 1)
      }
      return [...Rk]
    }

    function IU(kk) {
      let {
        value: Rk,
        label: jk,
        more: rk
      } = kk;
      return (0, UQ.jsxs)("li", {
        children: [(0, UQ.jsx)("strong", {
          children: Rk
        }), (0, UQ.jsx)("span", {
          children: jk
        }), rk > 0 && (0, UQ.jsxs)("em", {
          children: ["+", rk]
        })]
      })
    }

    function dU(kk) {
      let {
        items: Rk,
        itemNames: jk
      } = kk;
      const {
        t: Yk
      } = (0, GY.D)(), [Qk, wk] = (0, rk.useState)(null), Tk = null !== Qk && Rk.includes(Qk) ? Qk : null;
      return (0, UQ.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, UQ.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: Yk(`${DU}coreRewardUnlocks`)
        }), (0, UQ.jsx)("ul", {
          children: Rk.map((kk => (0, UQ.jsx)("li", {
            children: (0, UQ.jsx)("button", {
              type: "button",
              className: UY()("Baf2PanelIcon", {
                Picked: kk === Tk
              }),
              title: (0, sY.e)(Yk, kk),
              "aria-label": (0, sY.e)(Yk, kk),
              "aria-pressed": kk === Tk,
              onClick: () => {
                wk(kk === Tk ? null : kk)
              },
              children: (0, UQ.jsx)(DY.c, {
                itemName: kk,
                amount: 0
              })
            })
          }, kk)))
        }), (0, UQ.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Tk && (0, UQ.jsxs)(UQ.Fragment, {
            children: [(0, UQ.jsx)(bY.e, {
              text: jk[Tk]
            }), " \xb7 ", (0, UQ.jsx)(bY.e, {
              text: jk[ak(Tk)]
            })]
          }), null === Tk && Yk(`${DU}coreRecipeTap`)]
        })]
      })
    }

    function lU(kk) {
      var Rk, jk;
      let {
        def: rk,
        tier: Yk,
        itemNames: Qk
      } = kk;
      const {
        t: wk
      } = (0, GY.D)(), Tk = Yk > 1 ? bk(Yk - 1) : void 0, ck = Math.round(2 * rk.islandRadius), yk = Tk ? Math.round(2 * Tk.islandRadius) : ck, Uk = Yk >= 3 ? Cr(Yk) : null;
      return (0, UQ.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, UQ.jsxs)("ul", {
          className: UY()("Baf2CoreStats", {
            Four: null !== Uk
          }),
          children: [(0, UQ.jsx)(IU, {
            value: `${ck}\xd7${ck}`,
            label: wk(`${DU}coreStatIsland`),
            more: ck - yk
          }), (0, UQ.jsx)(IU, {
            value: String(rk.machineAllowance),
            label: wk(`${DU}coreStatMachines`),
            more: rk.machineAllowance - (null !== (Rk = null === Tk || void 0 === Tk ? void 0 : Tk.machineAllowance) && void 0 !== Rk ? Rk : rk.machineAllowance)
          }), (0, UQ.jsx)(IU, {
            value: String(rk.beltAllowance),
            label: wk(`${DU}coreStatBelts`),
            more: rk.beltAllowance - (null !== (jk = null === Tk || void 0 === Tk ? void 0 : Tk.beltAllowance) && void 0 !== jk ? jk : rk.beltAllowance)
          }), null !== Uk && (0, UQ.jsx)(IU, {
            value: String(Uk),
            label: wk(`${DU}coreStatStorage`),
            more: Uk - (Tk ? Cr(Yk - 1) : Uk)
          })]
        }), rk.reward && (0, UQ.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, UQ.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: wk(`${DU}coreRewardItem`)
          }), (0, UQ.jsx)(bU, {
            item: rk.reward,
            itemNames: Qk
          })]
        }), rk.newDeposits.length > 0 && (0, UQ.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, UQ.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: wk(rk.newDeposits.length > 1 ? `${DU}coreRewardDeposits` : `${DU}coreRewardDeposit`)
          }), BU(rk).map((kk => {
            let [Rk, jk] = kk;
            return (0, UQ.jsx)(bU, {
              item: Rk,
              itemNames: Qk,
              children: jk > 1 && ` \xd7${jk}`
            }, Rk)
          }))]
        }), rk.unlocks.length > 0 && (0, UQ.jsx)(dU, {
          items: rk.unlocks,
          itemNames: Qk
        }), (0, UQ.jsx)(SU, {
          tier: Yk
        })]
      })
    }

    function SU(kk) {
      let {
        tier: Rk
      } = kk;
      const {
        t: jk
      } = (0, GY.D)(), rk = RY[Rk];
      if (!rk) return null;
      const Yk = kY(Rk, 0, 0).barrierMax !== kY(Rk - 1, 0, 0).barrierMax;
      return (0, UQ.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, UQ.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, UQ.jsx)(DY.c, {
            itemName: Yk ? hr.Chestplate : mr,
            amount: 0
          })
        }), jk(`${DU}gearPerkLine`, {
          perk: jk(`${DU}${rk}`)
        })]
      })
    }

    function qU(kk, Rk) {
      return null === kk ? Rk : kk.value
    }

    function nU(kk, Rk, jk, rk) {
      return null === kk || jk - kk.atMs >= rk ? null : Object.is(kk.value, Rk) ? kk.armed ? null : kk : kk.armed ? kk : {
        ...kk,
        armed: !0
      }
    }

    function KU(kk, Rk) {
      const jk = Rk.filter((Rk => {
        var jk;
        return !1 !== (null === (jk = kk.get(Rk)) || void 0 === jk ? void 0 : jk.value)
      }));
      for (const [rk, Yk] of kk) Yk.value && !Rk.includes(rk) && jk.push(rk);
      return jk
    }

    function aU(kk, Rk) {
      const [jk, Yk] = (0, rk.useState)((() => new Map)), Qk = () => {
        Yk((Rk => function(kk, Rk, jk, rk) {
          var Yk;
          let Qk = null;
          for (const [wk, Tk] of kk) {
            const Yk = nU(Tk, Rk(wk), jk, rk);
            Yk !== Tk && (Qk ??= new Map(kk), null === Yk ? Qk.delete(wk) : Qk.set(wk, Yk))
          }
          return null !== (Yk = Qk) && void 0 !== Yk ? Yk : kk
        }(Rk, kk, Date.now(), SY.d)))
      };
      (0, rk.useEffect)((() => {
        Qk()
      }), [Rk]), (0, rk.useEffect)((() => {
        if (0 === jk.size) return;
        const kk = Math.min(...[...jk.values()].map((kk => kk.atMs))),
          Rk = setTimeout(Qk, Math.max(0, kk + SY.d - Date.now()) + 1);
        return () => {
          clearTimeout(Rk)
        }
      }), [jk, Rk]);
      return [jk, (Rk, jk) => {
        Yk((rk => {
          const Yk = new Map(rk);
          return Yk.set(Rk, function(kk, Rk, jk) {
            return {
              value: kk,
              atMs: jk,
              armed: !Object.is(kk, Rk)
            }
          }(jk, kk(Rk), Date.now())), Yk
        }))
      }]
    }
    const pU = "buildAFactory2Game:";

    function zU(kk) {
      let {
        message: Rk,
        itemNames: jk
      } = kk;
      const Yk = dw(),
        {
          t: Qk
        } = (0, GY.D)(),
        [wk, Tk] = (0, rk.useState)(!1),
        [ck, yk] = function(kk) {
          const [Rk, jk] = aU((Rk => kk.includes(Rk)), kk);
          return [KU(Rk, kk), jk]
        }(Rk.baf2CoreBankPaused),
        Uk = new Set(ck),
        Ak = [...Rk.baf2CoreBanked];
      for (const rk of Uk) Ak.some((kk => {
        let [Rk] = kk;
        return Rk === rk
      })) || Ak.push([rk, 0]);
      return 0 === Ak.length ? null : (0, UQ.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, UQ.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": wk,
          onClick: () => {
            Tk(!wk)
          },
          children: [(0, UQ.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Qk(`${pU}coreBankedLater`)
          }), (0, UQ.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: Ak.map((kk => {
              let [Rk, jk] = kk;
              const rk = Uk.has(Rk);
              return (0, UQ.jsxs)("span", {
                className: UY()({
                  Paused: rk
                }),
                title: rk ? Qk(`${pU}coreBankPausedTag`) : void 0,
                children: [(0, UQ.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, UQ.jsx)(DY.c, {
                    itemName: Rk,
                    amount: 0
                  })
                }), jk, rk && (0, UQ.jsx)(LY.e, {
                  name: "pause"
                })]
              }, Rk)
            }))
          }), (0, UQ.jsx)(LY.e, {
            name: wk ? "angle-up" : "angle-down"
          })]
        }), wk && (0, UQ.jsxs)(UQ.Fragment, {
          children: [(0, UQ.jsx)("ul", {
            children: Ak.map((kk => {
              let [Rk, rk] = kk;
              const wk = Uk.has(Rk);
              return (0, UQ.jsxs)("li", {
                children: [(0, UQ.jsxs)(bU, {
                  item: Rk,
                  itemNames: jk,
                  children: [(0, UQ.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: rk
                  }), wk && (0, UQ.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Qk(`${pU}coreBankPausedTag`)
                  })]
                }), (0, UQ.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, UQ.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === rk,
                    onClick: () => {
                      Yk.send(Ik, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: Rk,
                        baf2CoreAmount: rk
                      })
                    },
                    children: Qk(`${pU}coreTake`)
                  }), (0, UQ.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      Yk.send(Ik, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: Rk
                      }), yk(Rk, !wk)
                    },
                    children: Qk(wk ? `${pU}coreBankResume` : `${pU}coreBankStop`)
                  })]
                })]
              }, Rk)
            }))
          }), (0, UQ.jsx)("p", {
            className: "Baf2CoreHint",
            children: Qk(`${pU}coreBankNote`)
          })]
        })]
      })
    }
    const FU = "buildAFactory2Game:";

    function HU(kk) {
      const Rk = Math.max(0, Math.floor(kk));
      return `${Math.floor(Rk/60)}:${String(Rk%60).padStart(2,"0")}`
    }

    function ZU(kk) {
      let {
        item: Rk
      } = kk;
      return (0, UQ.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, UQ.jsx)(DY.c, {
          itemName: Rk,
          amount: 0
        })
      })
    }

    function oU() {
      return (0, UQ.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, UQ.jsx)(LY.e, {
          name: "bolt"
        })
      })
    }

    function tU(kk) {
      let {
        charge: Rk,
        hint: jk,
        itemNames: rk
      } = kk;
      const Yk = dw(),
        {
          t: Qk
        } = (0, GY.D)(),
        [wk, Tk, ck, yk, Uk, Ak, Ck] = Rk,
        [Ek, Gk] = function(kk) {
          var Rk;
          const [jk, rk] = aU((() => kk), kk);
          return [qU(null !== (Rk = jk.get("")) && void 0 !== Rk ? Rk : null, kk), kk => {
            rk("", kk)
          }]
        }(Ck),
        Lk = Ek === Ck ? Ak : !Ek,
        Dk = yk >= Uk,
        bk = wk.find((kk => {
          let [, Rk, jk] = kk;
          return jk < .9 * Rk
        }));
      let Bk = `${FU}coreChargeWaiting`,
        dk = {};
      return Dk ? Bk = `${FU}coreChargeDone` : Ek ? Bk = `${FU}coreChargeStopped` : Lk && jk ? (Bk = `${FU}${jk[0]}`, dk = {
        item: (0, sY.e)(Qk, jk[1])
      }) : Lk && bk ? (Bk = `${FU}coreChargeShort`, dk = {
        item: (0, sY.e)(Qk, bk[0])
      }) : Lk && Tk > 0 && !ck ? Bk = `${FU}coreChargePower` : Lk && (Bk = `${FU}coreChargeRunning`), (0, UQ.jsxs)("div", {
        className: UY()("Baf2CoreCharge", {
          Waiting: !Lk && !Dk,
          Done: Dk
        }),
        children: [(0, UQ.jsxs)("h4", {
          children: [Qk(`${FU}coreChargeTitle`), (0, UQ.jsx)("span", {
            children: Qk(`${FU}coreChargeProgress`, {
              done: HU(yk),
              need: HU(Uk)
            })
          })]
        }), (0, UQ.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, UQ.jsx)("div", {
            style: {
              width: 100 * Math.min(yk, Uk) / Uk + "%"
            }
          })
        }), (0, UQ.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [wk.map((kk => {
            var Rk;
            let [jk, Yk, wk] = kk;
            const Tk = wk >= .9 * Yk;
            return (0, UQ.jsxs)("li", {
              className: UY()({
                Done: Tk,
                Short: Lk && !Tk
              }),
              children: [(0, UQ.jsx)(ZU, {
                item: jk
              }), (0, UQ.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, UQ.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, UQ.jsx)(bY.e, {
                    text: null !== (Rk = rk[jk]) && void 0 !== Rk ? Rk : jk
                  }), (0, UQ.jsx)("span", {
                    children: Qk(`${FU}coreChargeItem`, {
                      now: String(wk),
                      need: String(Yk)
                    })
                  })]
                }), (0, UQ.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, UQ.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*wk/Yk)}%`
                    }
                  })
                })]
              })]
            }, jk)
          })), Tk > 0 && (0, UQ.jsxs)("li", {
            className: UY()("Baf2CoreChargePower", {
              Short: Lk && !ck
            }),
            children: [(0, UQ.jsx)(oU, {}), (0, UQ.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, UQ.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, UQ.jsx)("span", {
                  children: Qk(`${FU}coreChargePowerRow`, {
                    power: QR(Tk)
                  })
                })
              })
            })]
          })]
        }), (0, UQ.jsx)("p", {
          className: "Baf2CoreHint",
          children: Qk(Bk, dk)
        }), !Dk && (Lk || Ek) && (0, UQ.jsx)("button", {
          type: "button",
          className: UY()("Baf2CoreChargeToggle", {
            Stopped: Ek
          }),
          onClick: () => {
            Yk.send(Ik, {
              baf2CoreAction: "chargePause"
            }), Gk(!Ek)
          },
          children: Qk(Ek ? `${FU}coreChargeRestart` : `${FU}coreChargeStop`)
        })]
      })
    }

    function XU(kk) {
      let {
        charge: Rk,
        reached: jk,
        itemNames: rk
      } = kk;
      const {
        t: Yk
      } = (0, GY.D)();
      return (0, UQ.jsxs)("div", {
        className: UY()("Baf2CoreCharge", {
          Done: jk
        }),
        children: [(0, UQ.jsxs)("h4", {
          children: [Yk(`${FU}coreChargeTitle`), (0, UQ.jsx)("span", {
            children: Yk(`${FU}coreChargeSpecTime`, {
              time: HU(Rk.seconds)
            })
          })]
        }), (0, UQ.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Rk.items.map((kk => {
            var Rk;
            let {
              item: Qk,
              amount: wk
            } = kk;
            return (0, UQ.jsxs)("li", {
              className: UY()({
                Done: jk
              }),
              children: [(0, UQ.jsx)(ZU, {
                item: Qk
              }), (0, UQ.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, UQ.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, UQ.jsx)(bY.e, {
                    text: null !== (Rk = rk[Qk]) && void 0 !== Rk ? Rk : Qk
                  }), (0, UQ.jsx)("span", {
                    children: Yk(`${FU}coreChargeSpecItem`, {
                      need: String(wk)
                    })
                  })]
                })
              })]
            }, Qk)
          })), Rk.powerPerS > 0 && (0, UQ.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, UQ.jsx)(oU, {}), (0, UQ.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, UQ.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, UQ.jsx)("span", {
                  children: Yk(`${FU}coreChargePowerRow`, {
                    power: QR(Rk.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const xU = "buildAFactory2Game:";

    function JU(kk) {
      let {
        def: Rk,
        reached: jk,
        banked: rk,
        itemNames: Yk
      } = kk;
      const {
        t: Qk
      } = (0, GY.D)();
      return (0, UQ.jsx)("ul", {
        className: "Baf2CoreCost",
        children: Rk.cost.map((kk => {
          let {
            item: Rk,
            amount: wk
          } = kk;
          const Tk = jk ? 0 : rk(Rk);
          return (0, UQ.jsx)("li", {
            children: (0, UQ.jsx)(bU, {
              item: Rk,
              itemNames: Yk,
              children: (0, UQ.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Tk > 0 ? Qk(`${xU}coreBankedFor`, {
                  amount: String(Tk),
                  total: String(wk)
                }) : `\xd7${wk}`
              })
            })
          }, Rk)
        }))
      })
    }

    function NU(kk, Rk) {
      if (Rk >= Uk()) return kk(`${xU}coreMaxTier`);
      const jk = yk[Rk + 1];
      return jk && !jk.startsWith("upgradeCore") ? kk(`${xU}coreGateQuest`, {
        quest: kk(`${xU}quest_${jk}`)
      }) : kk(`${xU}coreGateClosed`)
    }

    function vU() {
      const {
        t: kk
      } = (0, GY.D)(), Rk = dw(), jk = (0, rk.useRef)(null), Yk = (0, rk.useRef)(Date.now());
      return ny(!0, jk), (0, UQ.jsx)("div", {
        ref: jk,
        className: "Baf2CoreGrow",
        children: (0, UQ.jsx)(Tw.j, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - Yk.current >= 600 && Rk.send(Ik, {
              baf2CoreAction: "submit"
            })
          },
          children: kk(`${xU}coreGrow`)
        })
      })
    }

    function fU(kk) {
      let {
        message: Rk,
        itemNames: jk,
        next: rk
      } = kk;
      const Yk = dw(),
        {
          t: Qk
        } = (0, GY.D)(),
        wk = Rk.baf2CoreTier,
        Tk = Rk.baf2CoreReady,
        ck = Rk.baf2CoreNeeds.filter((kk => {
          let [, Rk, jk, rk] = kk;
          return rk > 0 && Rk < jk
        })),
        yk = Rk.baf2CoreNeeds.every((kk => {
          let [, Rk, jk] = kk;
          return Rk >= jk
        })),
        Uk = Rk.baf2CoreKeep;
      return (0, UQ.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, UQ.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Tk && (0, UQ.jsx)(vU, {}), (0, UQ.jsx)("h3", {
            children: Qk(`${xU}coreBring`)
          }), (0, UQ.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: Rk.baf2CoreNeeds.map((kk => {
              let [Rk, rk, wk, Tk] = kk;
              return (0, UQ.jsxs)("li", {
                className: UY()({
                  Done: rk >= wk
                }),
                children: [(0, UQ.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, UQ.jsx)(DY.c, {
                    itemName: Rk,
                    amount: 0
                  })
                }), (0, UQ.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, UQ.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, UQ.jsx)(bY.e, {
                      text: jk[Rk]
                    }), (0, UQ.jsxs)("span", {
                      children: [rk, "/", wk]
                    })]
                  }), (0, UQ.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, UQ.jsx)("div", {
                      style: {
                        width: 100 * rk / wk + "%"
                      }
                    }), Tk > 0 && (0, UQ.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Tk / wk + "%"
                      }
                    })]
                  })]
                }), Tk > 0 && rk < wk && (0, UQ.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    Yk.send(Ik, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: Rk
                    })
                  },
                  children: Qk(`${xU}coreDeposit`, {
                    amount: String(Tk)
                  })
                })]
              }, Rk)
            }))
          }), Rk.baf2CoreCharge && (0, UQ.jsx)(tU, {
            charge: Rk.baf2CoreCharge,
            hint: Rk.baf2CoreChargeHint,
            itemNames: jk
          }), !Tk && ck.length > 1 && (0, UQ.jsx)(Tw.j, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              Yk.send(Ik, {
                baf2CoreAction: "submit"
              })
            },
            children: Qk(`${xU}coreHandOver`)
          }), !Tk && void 0 !== Uk && (0, UQ.jsx)("p", {
            className: "Baf2CoreHint",
            children: Qk(`${xU}coreKeepRest`, {
              item: (0, sY.e)(Qk, Uk)
            })
          }), !Tk && !yk && 0 === ck.length && void 0 === Uk && (0, UQ.jsx)("p", {
            className: "Baf2CoreHint",
            children: Qk(`${xU}coreNothingHeld`)
          }), (0, UQ.jsx)(zU, {
            message: Rk,
            itemNames: jk
          })]
        }), (0, UQ.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, UQ.jsx)("h3", {
            children: Qk(`${xU}coreRewards`)
          }), (0, UQ.jsx)(lU, {
            def: rk,
            tier: wk + 1,
            itemNames: jk
          })]
        })]
      })
    }

    function iU(kk) {
      let {
        message: Rk,
        itemNames: jk,
        shown: rk
      } = kk;
      const {
        t: Yk
      } = (0, GY.D)(), Qk = Rk.baf2CoreTier, wk = bk(rk), Tk = rk <= Qk, ck = new Map(Rk.baf2CoreBanked), yk = !Bk(Qk, dk(Rk)) && rk === Qk;
      return (0, UQ.jsxs)("div", {
        className: UY()("Baf2CoreBody", {
          Locked: !Tk
        }),
        children: [(0, UQ.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, UQ.jsx)("h3", {
            children: Yk(Tk ? `${xU}coreItTook` : `${xU}coreItNeeds`)
          }), 0 === wk.cost.length && (0, UQ.jsx)("p", {
            className: "Baf2CoreHint",
            children: Yk(`${xU}coreTierStart`)
          }), wk.cost.length > 0 && (0, UQ.jsx)(JU, {
            def: wk,
            reached: Tk,
            banked: kk => {
              var Rk;
              return function(kk, Rk, jk, rk) {
                let Yk = kk;
                for (let wk = Rk + 2; wk <= jk; wk++) {
                  var Qk;
                  const kk = bk(wk).cost.find((kk => kk.item === rk)),
                    Rk = Math.min(Yk, null !== (Qk = null === kk || void 0 === kk ? void 0 : kk.amount) && void 0 !== Qk ? Qk : 0);
                  if (wk === jk) return Rk;
                  Yk -= Rk
                }
                return 0
              }(null !== (Rk = ck.get(kk)) && void 0 !== Rk ? Rk : 0, Qk, rk, kk)
            },
            itemNames: jk
          }), wk.charge && (0, UQ.jsx)(XU, {
            charge: wk.charge,
            reached: Tk,
            itemNames: jk
          }), yk && (0, UQ.jsxs)(UQ.Fragment, {
            children: [(0, UQ.jsx)("p", {
              className: "Baf2CoreHint",
              children: NU(Yk, Qk)
            }), (0, UQ.jsx)(zU, {
              message: Rk,
              itemNames: jk
            })]
          })]
        }), (0, UQ.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, UQ.jsx)("h3", {
            children: Yk(Tk ? `${xU}coreGave` : `${xU}coreLockedRewards`)
          }), (0, UQ.jsx)(lU, {
            def: wk,
            tier: rk,
            itemNames: jk
          })]
        })]
      })
    }

    function VU(kk, Rk) {
      const {
        key: jk,
        params: rk
      } = Ek(Rk - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return kk(`${xU}${jk}`, rk)
    }
    const sU = "buildAFactory2Game:",
      uU = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      PU = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function mU(kk) {
      let {
        view: Rk,
        close: jk,
        askIslands: Yk
      } = kk;
      const {
        t: Qk
      } = (0, GY.D)(), [wk, Tk] = (0, rk.useState)(!1);
      (0, rk.useEffect)((() => {
        if (!wk) return;
        const kk = window.setTimeout((() => {
          Tk(!1)
        }), SY.d);
        return () => {
          window.clearTimeout(kk)
        }
      }), [wk]);
      const {
        message: ck,
        itemNames: yk
      } = Rk, Uk = ck.baf2CoreTier, Ak = bk(Uk), Ck = Bk(Uk, dk(ck)), [Lk, Dk] = ck.baf2CoreMachines, [Ik, lk] = ck.baf2CoreBelts, Sk = ck.baf2CoreStorage, qk = ck.baf2CoreReady, [nk, Kk] = (0, rk.useState)(null), ak = (null === nk || void 0 === nk ? void 0 : nk.at) === Uk && nk.ready === qk ? nk.tier : Ck ? Uk + 1 : Uk;
      let pk = "coreTierLocked";
      ak <= Uk ? pk = "coreTierReached" : ak === Uk + 1 && (pk = "coreTierNext");
      const zk = Qk(`${sU}${bk(ak).nameKey}`),
        Fk = ak === Uk + 1 ? Ck : null,
        Hk = Ek(ak, {
          tier: pk,
          stage: uU[pk],
          atomic: PU[pk]
        }),
        Zk = Qk(`${sU}${Hk.key}`, {
          ...Hk.params,
          name: zk
        }),
        tk = Ek(Uk, Gk),
        Xk = Qk(`${sU}${tk.key}`, {
          ...tk.params,
          name: Qk(`${sU}${Ak.nameKey}`)
        });
      return (0, UQ.jsx)(ww.e, {
        close: jk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, UQ.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, UQ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UQ.jsxs)("div", {
              children: [(0, UQ.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Qk(`${sU}coreTitle`)
              }), void 0 !== ck.baf2CoreIslandName && (0, UQ.jsx)("p", {
                className: "Baf2CoreIsland",
                children: ck.baf2CoreIslandName
              }), (0, UQ.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, UQ.jsx)("span", {
                  children: Xk
                }), (0, UQ.jsx)("span", {
                  className: UY()({
                    Full: Lk >= Dk
                  }),
                  children: Qk(`${sU}coreMachineCount`, {
                    amount: String(Lk),
                    total: String(Dk)
                  })
                }), (0, UQ.jsx)("span", {
                  className: UY()({
                    Full: Ik >= lk
                  }),
                  children: Qk(`${sU}coreBeltCount`, {
                    amount: String(Ik),
                    total: String(lk)
                  })
                }), void 0 !== Sk && (0, UQ.jsx)("span", {
                  className: UY()({
                    Full: Sk[0] >= Sk[1]
                  }),
                  children: Qk(`${sU}coreStorageCount`, {
                    amount: String(Sk[0]),
                    total: String(Sk[1])
                  })
                })]
              })]
            }), (0, UQ.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [ck.baf2CoreIslands && (0, UQ.jsx)(Tw.d, {
                className: "Baf2CoreIslandsButton",
                disabled: wk,
                onClick: () => {
                  Tk(!0), Yk()
                },
                children: Qk(`${sU}islandsOpenButton`)
              }), (0, UQ.jsx)(Tw.f, {
                onClick: jk
              })]
            })]
          }), (0, UQ.jsx)(LU, {
            tier: Uk,
            shown: ak,
            lE: kk => {
              Kk({
                tier: kk,
                at: Uk,
                ready: qk
              })
            }
          }), (0, UQ.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Zk, ak > Uk + 1 && (0, UQ.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: VU(Qk, ak)
            })]
          }), 6 === ak && ak > Uk && (0, UQ.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Qk(`${sU}coreStagesNote`)
          }), 11 === ak && ak > Uk && (0, UQ.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Qk(`${sU}coreAtomicNote`)
          }), Fk && (0, UQ.jsx)(fU, {
            message: ck,
            itemNames: yk,
            next: Fk
          }), !Fk && (0, UQ.jsx)(iU, {
            message: ck,
            itemNames: yk,
            shown: ak
          })]
        })
      })
    }
    const hU = {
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
    const gU = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: hY,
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

    function eU(kk) {
      return kk.baf2DropCometOreOnly ? "dropCometOre" : kk.baf2DropCometIsotope ? "seed" === kk.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function WU(kk) {
      let {
        message: Rk,
        quests: jk,
        close: Yk,
        leave: Qk
      } = kk;
      const wk = dw(),
        {
          t: Tk
        } = (0, GY.D)(),
        ck = (0, ty.h)(qY, jk.get()),
        yk = function(kk) {
          var Rk;
          if (!Fk(kk.tutorial)) return null;
          const jk = kk.rows.find((kk => kk.current)),
            rk = jk ? hU[jk.key] : void 0;
          return null !== (Rk = null !== rk && void 0 !== rk ? rk : kk.side ? hU[kk.side.row.key] : void 0) && void 0 !== Rk ? Rk : null
        }(ck),
        Uk = null === ck.tier || WY(ck.tier),
        Ak = Uk ? gU : gU.filter((kk => {
          let {
            item: Rk
          } = kk;
          return Rk !== hY
        })),
        [Ck, Ek] = (0, rk.useState)(null),
        Gk = null !== Ck && void 0 !== Ck ? Ck : !Rk.baf2DropFoundSalvage && Uk,
        Lk = Rk.baf2DropRuinDistance,
        Dk = Rk.baf2DropComet,
        bk = Rk.baf2DropOldWorks,
        Bk = Rk.baf2DropGrove,
        Ik = function(kk) {
          return 2 + Number(void 0 !== kk.baf2DropComet) + Number(!!kk.baf2DropOwedComet || void 0 !== kk.baf2DropOwedWaitMinutes) + Number(void 0 !== kk.baf2DropDigDistance) + Number(void 0 !== kk.baf2DropOldWorks) + Number(void 0 !== kk.baf2DropGrove)
        }(Rk),
        dk = kk => {
          wk.send("baf2Drop", {
            baf2DropTo: kk
          }), Qk()
        };
      let lk = Tk("buildAFactory2Game:dropRuinNone");
      if (null !== Lk) {
        let kk = Rk.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        Rk.baf2DropRuinOldWorks && (kk = "dropRuinOldWorks");
        const jk = void 0 === Rk.baf2DropRuinCluster ? Tk("buildAFactory2Game:dropRuinOpen") : Tk("buildAFactory2Game:dropRuinCluster", {
          count: String(Rk.baf2DropRuinCluster)
        });
        lk = `${Tk(`buildAFactory2Game:${kk}`,{distance:String(Lk)})} ${jk}`
      }
      let Sk = Tk("buildAFactory2Game:dropBelowDescription");
      void 0 !== Rk.baf2DropBelowLook && (Sk = Tk("buildAFactory2Game:dropBelowLook", {
        look: Tk(Rk.baf2DropBelowLook)
      }));
      const qk = "buildAFactory2Game:wildsRegion_survivorGrove" === Rk.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        nk = cQ(Tk, 60 * function(kk) {
          const [Rk, jk] = (0, rk.useState)((() => Date.now())), [Yk, Qk] = (0, rk.useState)(Rk);
          return (0, rk.useEffect)((() => {
            const kk = Date.now();
            jk(kk), Qk(kk)
          }), [kk]), (0, rk.useEffect)((() => {
            const kk = window.setInterval((() => {
              Qk(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(kk)
            }
          }), []), Math.max(1, kk.baf2DropRenewMinutes - Math.floor((Yk - Rk) / 6e4))
        }(Rk)),
        Kk = function(kk, Rk, jk) {
          return "ruin" === kk && !jk || "owed" === kk && !Rk.baf2DropOwedComet ? null : kk
        }(yk, Rk, null !== Lk),
        ak = function(kk) {
          for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
          return UY()("Baf2DropTile", ...jk, {
            Wanted: Kk === kk
          })
        };
      return (0, UQ.jsx)(ww.e, {
        close: Yk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, UQ.jsxs)("section", {
          className: UY()("Baf2Panel Baf2DropMap", {
            Many: Ik >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, UQ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UQ.jsxs)("div", {
              children: [(0, UQ.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Tk("buildAFactory2Game:dropMapTitle")
              }), (0, UQ.jsx)("p", {
                children: Tk("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, UQ.jsx)(Tw.f, {
              onClick: Yk
            })]
          }), (0, UQ.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Dk && (0, UQ.jsxs)(Tw.F, {
              className: ak("comet", "Baf2DropComet"),
              onClick: () => {
                dk("comet")
              },
              children: [(0, UQ.jsx)("strong", {
                children: Tk("buildAFactory2Game:dropComet")
              }), (0, UQ.jsx)("span", {
                children: Tk(`buildAFactory2Game:${eU(Rk)}`, {
                  distance: String(Dk)
                })
              })]
            }), Rk.baf2DropOwedComet && (0, UQ.jsxs)(Tw.F, {
              className: ak("owed", "Baf2DropComet"),
              onClick: () => {
                dk("owed")
              },
              children: [(0, UQ.jsx)("strong", {
                children: Tk("buildAFactory2Game:dropOwedComet")
              }), (0, UQ.jsx)("span", {
                children: Rk.baf2DropOwedIsotope ? Tk("buildAFactory2Game:dropOwedIsotopeDescription") : Tk("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== Rk.baf2DropOwedWaitMinutes && (0, UQ.jsxs)(Tw.F, {
              className: ak("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, UQ.jsx)("strong", {
                children: Tk("buildAFactory2Game:dropOwedComet")
              }), (0, UQ.jsx)("span", {
                children: Tk("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(Rk.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, UQ.jsxs)(Tw.d, {
              className: ak("below"),
              onClick: () => {
                dk("below")
              },
              children: [(0, UQ.jsx)("strong", {
                children: Tk("buildAFactory2Game:dropBelow")
              }), (0, UQ.jsx)("span", {
                children: Sk
              })]
            }), void 0 !== Rk.baf2DropDigDistance && (0, UQ.jsxs)(Tw.q, {
              className: ak("dig"),
              onClick: () => {
                dk("dig")
              },
              children: [(0, UQ.jsx)("strong", {
                children: Tk("buildAFactory2Game:dropDig")
              }), (0, UQ.jsx)("span", {
                children: Tk("buildAFactory2Game:dropDigDescription", {
                  distance: String(Rk.baf2DropDigDistance),
                  y: TQ(Rk.baf2DropDigY)
                })
              })]
            }), void 0 !== Bk && (0, UQ.jsxs)(Tw.q, {
              className: ak("grove", "Baf2DropGrove"),
              onClick: () => {
                dk("grove")
              },
              children: [(0, UQ.jsx)("strong", {
                children: Tk("buildAFactory2Game:dropGrove")
              }), (0, UQ.jsx)("span", {
                children: Tk(`buildAFactory2Game:${qk}`, {
                  distance: String(Bk)
                })
              })]
            }), (0, UQ.jsxs)(Tw.j, {
              className: ak("ruin"),
              disabled: null === Lk,
              onClick: () => {
                dk("ruin")
              },
              children: [(0, UQ.jsx)("strong", {
                children: Tk("buildAFactory2Game:dropRuin")
              }), (0, UQ.jsx)("span", {
                children: lk
              })]
            }), void 0 !== bk && (0, UQ.jsxs)(Tw.T, {
              className: ak("works"),
              onClick: () => {
                dk("works")
              },
              children: [(0, UQ.jsx)("strong", {
                children: Tk("buildAFactory2Game:dropOldWorks")
              }), (0, UQ.jsx)("span", {
                children: Tk("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(bk)
                })
              })]
            })]
          }), (0, UQ.jsx)("p", {
            className: "Baf2DropRenew",
            children: Tk("buildAFactory2Game:dropRenew", {
              time: nk
            })
          }), (0, UQ.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Gk,
            onToggle: kk => {
              kk.currentTarget.open !== Gk && Ek(kk.currentTarget.open)
            },
            children: [(0, UQ.jsx)("summary", {
              children: Tk("buildAFactory2Game:dropSalvageWhat")
            }), (0, UQ.jsx)("p", {
              children: Tk("buildAFactory2Game:dropSalvageIntro")
            }), (0, UQ.jsx)("ul", {
              children: Ak.map((kk => {
                let {
                  item: Rk,
                  nameKey: jk,
                  useKey: rk,
                  params: Yk
                } = kk;
                return (0, UQ.jsxs)("li", {
                  children: [(0, UQ.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, UQ.jsx)(DY.c, {
                      itemName: Rk,
                      amount: 0
                    })
                  }), (0, UQ.jsxs)("span", {
                    children: [(0, UQ.jsx)("strong", {
                      children: Tk(jk)
                    }), ": ", Tk(rk, Yk)]
                  })]
                }, Rk)
              }))
            })]
          })]
        })
      })
    }
    const OU = "buildAFactory2Game:";

    function MU(kk, Rk) {
      return kk.sendIslandEdit(rR, {
        baf2CoopAction: "leave",
        baf2IslandId: Rk.baf2IslandId
      })
    }

    function kA(kk) {
      let {
        card: Rk,
        canRename: jk,
        done: Yk,
        t: Qk
      } = kk;
      const wk = dw(),
        [Tk, ck] = (0, rk.useState)(Rk.baf2IslandName),
        yk = ky(Tk),
        Uk = "" === yk || Ry(yk),
        Ak = () => {
          !Uk && jk && (yk !== Rk.baf2IslandName ? Yk(wk.sendIslandEdit(jR, {
            baf2IslandsAction: "rename",
            baf2IslandId: Rk.baf2IslandId,
            baf2IslandName: yk
          })) : Yk(null))
        },
        Ck = () => {
          Yk(null)
        };
      return (0, UQ.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Sy(Ck),
        children: [(0, UQ.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Qk(`${OU}islandsRenameLabel`), (0, UQ.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Tk,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: qy,
            onChange: kk => {
              ck(kk.target.value)
            },
            ...ly(Ak, Ck)
          })]
        }), "" === yk && (0, UQ.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Qk(`${OU}islandsRenameEmpty`)
        }), Ry(yk) && (0, UQ.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Qk(`${OU}islandsNameReserved`)
        }), (0, UQ.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, UQ.jsx)(Tw.q, {
            disabled: Uk || !jk,
            onClick: Ak,
            children: Qk(`${OU}islandsRenameSave`)
          }), (0, UQ.jsx)(Tw.d, {
            onClick: Ck,
            children: Qk(`${OU}islandsCancel`)
          })]
        })]
      })
    }

    function RA(kk) {
      let {
        card: Rk,
        canDelete: jk,
        done: Yk,
        t: Qk
      } = kk;
      const wk = dw(),
        [Tk, ck] = (0, rk.useState)(""),
        yk = function(kk, Rk) {
          return ky(kk).toLowerCase() === ky(Rk).toLowerCase()
        }(Tk, Rk.baf2IslandName),
        Uk = () => {
          yk && jk && Yk(wk.sendIslandEdit(jR, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: Rk.baf2IslandId
          }))
        },
        Ak = () => {
          Yk(null)
        },
        Ck = Ay("name"),
        [Ek, Gk = ""] = Qk(`${OU}islandsDeleteConfirm`, {
          name: Ck
        }).split(Ck);
      return (0, UQ.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Sy(Ak),
        children: [(0, UQ.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, UQ.jsxs)("span", {
            children: [Ek, (0, UQ.jsx)("strong", {
              children: Rk.baf2IslandName
            }), Gk]
          }), (0, UQ.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Tk,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: qy,
            onChange: kk => {
              ck(kk.target.value)
            },
            ...ly(Uk, Ak)
          })]
        }), by(Rk) && (0, UQ.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Qk(`${OU}islandsDeleteLeftBack`)
        }), (0, UQ.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, UQ.jsx)(Tw.T, {
            disabled: !yk || !jk,
            onClick: Uk,
            children: Qk(`${OU}islandsDeleteForGood`)
          }), (0, UQ.jsx)(Tw.d, {
            onClick: Ak,
            children: Qk(`${OU}islandsCancel`)
          })]
        })]
      })
    }

    function jA(kk) {
      let {
        members: Rk,
        t: jk
      } = kk;
      const rk = Rk.length;
      return (0, UQ.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, UQ.jsxs)("span", {
          children: [1 === rk ? jk(`${OU}islandsPlayersOne`) : jk(`${OU}islandsPlayers`, {
            count: String(rk)
          }), " "]
        }), Rk.map(((kk, Rk) => (0, UQ.jsxs)("span", {
          className: UY()("Baf2IslandMember", {
            Here: kk.baf2MemberHere
          }),
          title: kk.baf2MemberHere ? jk(`${OU}islandsPlayerHere`) : void 0,
          children: [kk.baf2MemberName, Rk < rk - 1 ? ", " : ""]
        }, kk.baf2MemberKey)))]
      })
    }

    function rA(kk) {
      let {
        card: Rk,
        answered: jk,
        nowMs: Yk,
        t: Qk
      } = kk;
      const wk = dw(),
        [Tk, ck] = (0, rk.useState)(new Map),
        yk = by(Rk);
      if (!yk) return null;
      return (0, UQ.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, UQ.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Qk(`${OU}islandsLeftTitle`)
        }), (0, UQ.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: yk.left.map((kk => {
            const rk = kk.baf2LeftKey,
              Uk = Iy(Tk.get(rk), jk, Yk),
              Ak = function(kk) {
                return 1 === kk ? [`${ec}islandsLeftItemsOne`] : [`${ec}islandsLeftItems`, {
                  count: String(kk)
                }]
              }(kk.baf2LeftItems);
            return (0, UQ.jsx)("li", {
              className: UY()("Baf2IslandPerson", {
                Pending: Uk
              }),
              children: (0, UQ.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, UQ.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: kk.baf2LeftName
                }), (0, UQ.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Qk(Ak[0], Ak[1])
                }), yk.claim && (0, UQ.jsx)(Tw.q, {
                  className: "Baf2IslandPersonButton",
                  disabled: Uk,
                  onClick: () => {
                    (kk => {
                      const jk = wk.sendIslandEdit(rR, {
                        baf2CoopAction: "claim",
                        baf2IslandId: Rk.baf2IslandId,
                        baf2LeftKey: kk
                      });
                      ck((Rk => new Map(Rk).set(kk, {
                        atMs: Date.now(),
                        answer: jk
                      })))
                    })(rk)
                  },
                  children: Qk(`${OU}islandsClaim`)
                })]
              })
            }, rk)
          }))
        }), yk.goThere && (0, UQ.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Qk(`${OU}islandsClaimGoThere`)
        })]
      })
    }

    function YA(kk) {
      let {
        card: Rk,
        view: jk,
        blocked: Yk,
        maxIslands: Qk,
        answered: wk,
        nowMs: Tk,
        done: ck,
        openSocial: yk,
        t: Uk
      } = kk;
      const Ak = dw(),
        [Ck, Ek] = (0, rk.useState)(new Map),
        [Gk, Lk] = (0, rk.useState)(new Map),
        [Dk, bk] = (0, rk.useState)(null),
        Bk = (0, rk.useRef)(null);
      py(Bk);
      const Ik = Rk.baf2IslandId,
        dk = Rk.baf2IslandCoop,
        lk = null !== dk && void 0 !== dk && dk.baf2CoopMembers.some((kk => kk.baf2MemberKey === Dk)) ? Dk : null,
        Sk = function(kk, Rk) {
          const jk = kk.baf2IslandCoop;
          return jk && By(jk) || null !== Rk ? void 0 : kk.baf2IslandInvitable
        }(Rk, Yk),
        qk = function(kk, Rk) {
          const jk = kk.baf2IslandCoop;
          return jk && By(jk) ? {
            key: `${ec}islandsCoopFull`,
            params: {
              max: String(jk.baf2CoopMax)
            }
          } : void 0 !== kk.baf2IslandInvitable && null === Rk || jk && !jk.baf2CoopManageHere ? null : "degraded" === Rk || "stuck" === Rk ? {
            key: `${ec}islandsInviteNotLoaded`
          } : null === Rk || function(kk) {
            return "notHome" === kk || "wilds" === kk || "visiting" === kk
          }(Rk) || Qy(Rk) ? {
            key: `${ec}islandsInviteGoThere`
          } : {
            key: `${ec}islandsInviteBusy`
          }
        }(Rk, Yk),
        nk = () => {
          var kk;
          bk(null), null === (kk = Bk.current) || void 0 === kk || kk.focus()
        };
      return (0, UQ.jsxs)("div", {
        ref: Bk,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Sy(null === lk ? ck : nk),
        children: [dk && (0, UQ.jsxs)(UQ.Fragment, {
          children: [(0, UQ.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Uk(`${OU}islandsPlayersTitle`, {
              count: String(dk.baf2CoopMembers.length),
              max: String(dk.baf2CoopMax)
            })
          }), (0, UQ.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: dk.baf2CoopMembers.map(((kk, Rk) => {
              const rk = kk.baf2MemberKey,
                Yk = Iy(Ck.get(rk), wk, Tk);
              return (0, UQ.jsxs)("li", {
                className: UY()("Baf2IslandPerson", {
                  Pending: Yk
                }),
                children: [(0, UQ.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, UQ.jsx)("span", {
                    className: UY()("Baf2IslandPersonName", {
                      Here: kk.baf2MemberHere
                    }),
                    children: kk.baf2MemberName
                  }), kk.baf2MemberHere && (0, UQ.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Uk(`${OU}islandsPlayerHere`)
                  }), 0 === Rk && (0, UQ.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Uk(`${OU}islandsPlayerOwner`)
                  }), jk.remove && Rk > 0 && !Yk && lk !== rk && (0, UQ.jsx)(Tw.V, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var kk;
                      bk(rk), null === (kk = Bk.current) || void 0 === kk || kk.focus()
                    },
                    children: Uk(`${OU}islandsRemove`)
                  })]
                }), lk === rk && (0, UQ.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, UQ.jsx)("p", {
                    children: Cy(Uk, `${OU}islandsRemoveConfirm`, {
                      player: kk.baf2MemberName
                    })
                  }), (0, UQ.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, UQ.jsx)(Tw.T, {
                      onClick: () => {
                        (kk => {
                          const Rk = Ak.sendIslandEdit(rR, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: Ik,
                            baf2MemberKey: kk.baf2MemberKey
                          });
                          Ek((jk => new Map(jk).set(kk.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: Rk
                          }))), nk()
                        })(kk)
                      },
                      children: Uk(`${OU}islandsRemoveYes`)
                    }), (0, UQ.jsx)(Tw.d, {
                      onClick: nk,
                      children: Uk(`${OU}islandsCancel`)
                    })]
                  })]
                })]
              }, rk)
            }))
          })]
        }), (void 0 !== Sk || null !== qk) && (0, UQ.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Uk(`${OU}islandsInviteTitle`)
        }), !dk && (void 0 !== Sk || null !== qk) && (0, UQ.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Uk(`${OU}islandsInviteShareNote`)
        }), 0 === (null === Sk || void 0 === Sk ? void 0 : Sk.length) && (0, UQ.jsx)(QA, {
          openSocial: yk,
          t: Uk
        }), void 0 !== Sk && Sk.length > 0 && (0, UQ.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Sk.map((kk => {
            const Rk = !0 === kk.baf2InvitableSent || Iy(Gk.get(kk.baf2InvitableId), wk, Tk);
            return (0, UQ.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, UQ.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, UQ.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: kk.baf2InvitableName
                }), kk.baf2InvitableFull && !Rk && (0, UQ.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Uk(`${OU}islandsInviteTheirFull`, {
                    max: String(Qk)
                  })
                }), (Rk || !kk.baf2InvitableFull) && (0, UQ.jsx)(Tw.q, {
                  className: "Baf2IslandPersonButton",
                  disabled: Rk,
                  onClick: () => {
                    (kk => {
                      const Rk = Ak.sendIslandEdit(rR, {
                        baf2CoopAction: "invite",
                        baf2IslandId: Ik,
                        baf2InvitableId: kk
                      });
                      Lk((jk => new Map(jk).set(kk, {
                        atMs: Date.now(),
                        answer: Rk
                      })))
                    })(kk.baf2InvitableId)
                  },
                  children: Uk(Rk ? `${OU}islandsInvited` : `${OU}islandsInvite`)
                })]
              })
            }, kk.baf2InvitableId)
          }))
        }), qk && (0, UQ.jsx)(Hy, {
          note: qk,
          t: Uk
        }), (0, UQ.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, UQ.jsx)(Tw.d, {
            onClick: ck,
            children: Uk(`${OU}islandsDone`)
          })
        })]
      })
    }

    function QA(kk) {
      let {
        openSocial: Rk,
        t: jk
      } = kk;
      return (0, UQ.jsxs)(UQ.Fragment, {
        children: [(0, UQ.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: jk(Rk ? `${OU}islandsInviteNobody` : `${OU}islandsInviteNobodyGuest`)
        }), Rk && (0, UQ.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, UQ.jsx)(Tw.d, {
            onClick: Rk,
            children: jk("socialBar:social")
          })
        })]
      })
    }

    function wA(kk) {
      let {
        className: Rk,
        text: jk,
        ConfirmButton: Yk,
        confirmLabel: Qk,
        canConfirm: wk,
        send: Tk,
        done: ck,
        t: yk
      } = kk;
      const Uk = (0, rk.useRef)(null);
      py(Uk);
      const Ak = () => {
        ck(null)
      };
      return (0, UQ.jsxs)("div", {
        ref: Uk,
        tabIndex: -1,
        className: UY()("Baf2IslandForm", Rk),
        ...Sy(Ak),
        children: [(0, UQ.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: jk
        }), (0, UQ.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, UQ.jsx)(Yk, {
            disabled: !wk,
            onClick: () => {
              wk && ck(Tk())
            },
            children: Qk
          }), (0, UQ.jsx)(Tw.d, {
            onClick: Ak,
            children: yk(`${OU}islandsCancel`)
          })]
        })]
      })
    }

    function TA(kk) {
      return "hidden" !== kk
    }

    function cA(kk) {
      var Rk, jk;
      let {
        card: Yk,
        keepOwn: Qk,
        blocked: wk,
        maxIslands: Tk,
        serverNowMs: ck,
        nowMs: yk,
        actions: Uk,
        full: Ak,
        waits: Ck,
        answered: Ek,
        mode: Gk,
        setMode: Lk,
        pending: Dk,
        onSent: bk,
        switchTo: Bk,
        leave: Ik,
        coopOn: dk,
        openSocial: lk,
        t: Sk
      } = kk;
      const qk = dw(),
        nk = Yk.baf2IslandActive,
        Kk = nk ? null : function(kk, Rk) {
          if (kk <= 0) return null;
          const jk = Rk - kk;
          if (jk < rQ) return [`${ec}islandsPlayedJustNow`];
          if (jk < Wc) return [`${ec}islandsPlayedMinutes`, {
            minutes: String(Math.floor(jk / rQ))
          }];
          if (jk < Oc) return [`${ec}islandsPlayedHours`, {
            hours: String(Math.floor(jk / Wc))
          }];
          const rk = Math.floor(jk / Oc);
          return 1 === rk ? [`${ec}islandsPlayedDay`] : [`${ec}islandsPlayedDays`, {
            days: String(rk)
          }]
        }(Yk.baf2IslandLastPlayedMs, ck),
        ak = void 0 === (pk = Yk.baf2IslandItems) ? null : 0 === pk ? [`${ec}islandsItemsNone`] : 1 === pk ? [`${ec}islandsItemsOne`] : [`${ec}islandsItems`, {
          count: String(pk)
        }];
      var pk;
      const zk = function(kk) {
          return kk ? 1 === kk ? [`${ec}islandsWaitingOne`] : [`${ec}islandsWaiting`, {
            count: String(kk)
          }] : null
        }(Yk.baf2IslandWaiting),
        Fk = Yk.baf2IslandUnreadable,
        Hk = Yk.baf2IslandCoop,
        Zk = Dy(Yk, Uk, Qk, Ak, dk, wk),
        tk = (0, rk.useRef)(null);
      ny(null !== Gk, tk);
      const Xk = () => {
          var kk;
          Lk(null), null === (kk = tk.current) || void 0 === kk || kk.focus()
        },
        xk = (kk, Rk) => {
          Xk(), null !== kk && bk(kk, Rk)
        },
        Jk = (kk, Rk) => Sk(`${OU}${kk}`, {
          time: cQ(Sk, Rk)
        });
      return (0, UQ.jsxs)("li", {
        ref: tk,
        tabIndex: -1,
        className: UY()("Baf2IslandCard", {
          Active: nk,
          Pending: Dk,
          Shared: void 0 !== Hk
        }),
        children: [(0, UQ.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, UQ.jsx)("strong", {
            className: "Baf2IslandName",
            children: Yk.baf2IslandName
          }), nk && (0, UQ.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Sk(`${OU}islandsOnThis`)
          }), Hk && (0, UQ.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Sk(`${OU}islandsShared`)
          })]
        }), "member" === (null === Hk || void 0 === Hk ? void 0 : Hk.baf2CoopRole) && (0, UQ.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Cy(Sk, `${OU}islandsSharedBy`, {
            owner: Hk.baf2CoopOwner
          })
        }), void 0 !== Fk && (0, UQ.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Sk("newer" === Fk ? `${OU}islandsUnreadable` : `${OU}islandsDamaged`)
        }), "corrupt" === Fk && Ak && (0, UQ.jsx)("p", {
          className: "Baf2IslandStats",
          children: Sk(`${OU}islandsDamagedFull`)
        }), void 0 === Fk && (0, UQ.jsxs)(UQ.Fragment, {
          children: [(0, UQ.jsx)(Fy, {
            tier: Yk.baf2IslandTier,
            t: Sk
          }), (0, UQ.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, UQ.jsx)("span", {
              children: 1 === Yk.baf2IslandQuestsDone ? Sk(`${OU}islandsQuestsDoneOne`) : Sk(`${OU}islandsQuestsDone`, {
                count: String(Yk.baf2IslandQuestsDone)
              })
            }), (0, UQ.jsx)("span", {
              children: 1 === Yk.baf2IslandMachines ? Sk(`${OU}islandsMachinesOne`) : Sk(`${OU}islandsMachines`, {
                count: String(Yk.baf2IslandMachines)
              })
            }), ak && (0, UQ.jsx)("span", {
              children: Sk(ak[0], ak[1])
            }), zk && (0, UQ.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Sk(zk[0], zk[1])
            }), Kk && (0, UQ.jsx)("span", {
              children: Sk(Kk[0], Kk[1])
            })]
          })]
        }), Hk && void 0 === Hk.baf2CoopState && "people" !== Gk && (0, UQ.jsx)(jA, {
          members: Hk.baf2CoopMembers,
          t: Sk
        }), null === Gk && (0, UQ.jsx)(rA, {
          card: Yk,
          answered: Ek,
          nowMs: yk,
          t: Sk
        }), Zk.note && (0, UQ.jsx)(Hy, {
          note: Zk.note,
          className: UY()({
            Unreachable: void 0 !== (null === Hk || void 0 === Hk ? void 0 : Hk.baf2CoopState)
          }),
          t: Sk
        }), "rename" === Gk && (0, UQ.jsx)(kA, {
          card: Yk,
          canRename: "enabled" === Zk.rename,
          done: xk,
          t: Sk
        }), "delete" === Gk && (0, UQ.jsx)(RA, {
          card: Yk,
          canDelete: "enabled" === Zk.delete,
          done: kk => {
            xk(kk, Hk ? "delete" : void 0)
          },
          t: Sk
        }), "people" === Gk && (0, UQ.jsx)(YA, {
          card: Yk,
          view: Zk,
          blocked: wk,
          maxIslands: Tk,
          answered: Ek,
          nowMs: yk,
          done: Xk,
          openSocial: lk,
          t: Sk
        }), "leave" === Gk && (0, UQ.jsx)(wA, {
          className: "Leave",
          text: Cy(Sk, `${OU}islandsLeaveConfirm`, {
            island: Yk.baf2IslandName,
            owner: null !== (Rk = null === (jk = Yk.baf2IslandCoop) || void 0 === jk ? void 0 : jk.baf2CoopOwner) && void 0 !== Rk ? Rk : ""
          }),
          ConfirmButton: Tw.T,
          confirmLabel: Sk(`${OU}islandsLeaveYes`),
          canConfirm: "enabled" === Zk.leave,
          send: () => MU(qk, Yk),
          done: kk => {
            xk(kk, "leave"), null !== kk && nk && Ik()
          },
          t: Sk
        }), "unshare" === Gk && (0, UQ.jsx)(wA, {
          className: "Unshare",
          text: Cy(Sk, `${OU}islandsStopSharingConfirm`, {
            island: Yk.baf2IslandName
          }),
          ConfirmButton: Tw.q,
          confirmLabel: Sk(`${OU}islandsStopSharing`),
          canConfirm: "enabled" === Zk.unshare,
          send: () => qk.sendIslandEdit(rR, {
            baf2CoopAction: "unshare",
            baf2IslandId: Yk.baf2IslandId
          }),
          done: kk => {
            xk(kk), null !== kk && Ik()
          },
          t: Sk
        }), null === Gk && !Dk && (0, UQ.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Yk.baf2IslandName,
          children: [TA(Zk.switch) && (0, UQ.jsx)(Tw.q, {
            disabled: "enabled" !== Zk.switch,
            onClick: Bk,
            children: "tryAgain" === Zk.switchLabel ? Sk(`${OU}islandsTryAgain`) : Ck.switch > 0 ? Jk("islandsSwitchIn", Ck.switch) : Sk(`${OU}islandsSwitch`)
          }), TA(Zk.rename) && (0, UQ.jsx)(Tw.d, {
            disabled: "enabled" !== Zk.rename,
            onClick: () => {
              Lk("rename")
            },
            children: Sk(`${OU}islandsRename`)
          }), TA(Zk.people) && (0, UQ.jsx)(Tw.d, {
            disabled: "enabled" !== Zk.people,
            onClick: () => {
              Lk("people")
            },
            children: Sk("players" === Zk.peopleLabel ? `${OU}islandsPlayersButton` : `${OU}islandsInviteButton`)
          }), TA(Zk.unshare) && (0, UQ.jsx)(Tw.d, {
            disabled: "enabled" !== Zk.unshare,
            onClick: () => {
              Lk("unshare")
            },
            children: Sk(`${OU}islandsStopSharing`)
          }), TA(Zk.dismiss) && (0, UQ.jsx)(Tw.d, {
            disabled: "enabled" !== Zk.dismiss,
            onClick: () => {
              bk(MU(qk, Yk), "dismiss"), nk && Ik()
            },
            children: Sk(`${OU}islandsDismiss`)
          }), TA(Zk.leave) && (0, UQ.jsx)(Tw.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Zk.leave,
            onClick: () => {
              Lk("leave")
            },
            children: nk && Ck.switch > 0 ? Jk("islandsLeaveIn", Ck.switch) : Sk(`${OU}islandsLeave`)
          }), TA(Zk.delete) && (0, UQ.jsx)(Tw.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Zk.delete,
            onClick: () => {
              Lk("delete")
            },
            children: Ck.change > 0 && Zk.deleteWaits ? Jk("islandsDeleteIn", Ck.change) : Sk(`${OU}islandsDelete`)
          })]
        })]
      })
    }
    const yA = "buildAFactory2Game:";

    function UA(kk) {
      let {
        invite: Rk,
        actions: jk,
        full: Yk,
        maxIslands: Qk,
        waitSeconds: wk,
        focus: Tk,
        focused: ck,
        join: yk,
        decline: Uk,
        t: Ak
      } = kk;
      const [Ck, Ek] = (0, rk.useState)(!1), Gk = (0, rk.useRef)(null);
      ny(Ck, Gk), (0, rk.useEffect)((() => {
        var kk;
        Tk && (Ek(!0), null === (kk = Gk.current) || void 0 === kk || kk.focus(), ck())
      }), [Tk, ck]);
      const Lk = function(kk, Rk, jk, rk, Yk) {
          return jk ? {
            join: !1,
            note: {
              key: `${ec}islandsJoinTooMany`,
              params: {
                max: String(rk)
              }
            }
          } : kk.baf2InvitePlayers >= Yk ? {
            join: !1,
            note: {
              key: `${ec}islandsJoinFull`
            }
          } : {
            join: Rk.switch,
            note: null
          }
        }(Rk, jk, Yk, Qk, 10),
        Dk = Rk.baf2InviteIsland,
        bk = Rk.baf2InvitePlayers,
        Bk = () => {
          var kk;
          Ek(!1), null === (kk = Gk.current) || void 0 === kk || kk.focus()
        },
        Ik = wk > 0 && null === Lk.note ? Ak(`${yA}islandsJoinIn`, {
          time: cQ(Ak, wk)
        }) : Ak(`${yA}islandsJoin`);
      return (0, UQ.jsxs)("li", {
        ref: Gk,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...Ck ? Sy(Bk) : {},
        children: [(0, UQ.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, UQ.jsx)("strong", {
            className: "Baf2IslandName",
            children: Dk
          })
        }), (0, UQ.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Cy(Ak, `${yA}islandsInvitedBy`, {
            owner: Rk.baf2InviteOwner
          })
        }), (0, UQ.jsx)(Fy, {
          tier: Rk.baf2InviteTier,
          t: Ak
        }), (0, UQ.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, UQ.jsx)("span", {
            children: 1 === bk ? Ak(`${yA}islandsPlayersCountOne`) : Ak(`${yA}islandsPlayersCount`, {
              count: String(bk)
            })
          })
        }), Lk.note && (0, UQ.jsx)(Hy, {
          note: Lk.note,
          t: Ak
        }), Ck && (0, UQ.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Cy(Ak, `${yA}islandsJoinConfirm`, {
            island: Dk
          })
        }), !Ck && (0, UQ.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Dk,
          children: [(0, UQ.jsx)(Tw.q, {
            disabled: !Lk.join,
            onClick: () => {
              var kk;
              Ek(!0), null === (kk = Gk.current) || void 0 === kk || kk.focus()
            },
            children: Ik
          }), (0, UQ.jsx)(Tw.d, {
            onClick: Uk,
            children: Ak(`${yA}islandsDecline`)
          })]
        }), Ck && (0, UQ.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, UQ.jsx)(Tw.q, {
            disabled: !Lk.join,
            onClick: yk,
            children: Ak(`${yA}islandsJoinYes`)
          }), (0, UQ.jsx)(Tw.d, {
            onClick: Bk,
            children: Ak(`${yA}islandsCancel`)
          })]
        })]
      })
    }

    function AA(kk) {
      let {
        invites: Rk,
        actions: jk,
        full: rk,
        maxIslands: Yk,
        waitSeconds: Qk,
        focus: wk,
        focused: Tk,
        leave: ck,
        declined: yk,
        t: Uk
      } = kk;
      const Ak = dw();
      return (0, UQ.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, UQ.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Uk(`${yA}islandsInvitesTitle`)
        }), (0, UQ.jsx)("ul", {
          className: "Baf2IslandCards",
          children: Rk.map((kk => {
            const Rk = kk.baf2InviteId;
            return (0, UQ.jsx)(UA, {
              invite: kk,
              actions: jk,
              full: rk,
              maxIslands: Yk,
              waitSeconds: Qk,
              focus: wk === Rk,
              focused: Tk,
              join: () => {
                Ak.send(rR, {
                  baf2CoopAction: "accept",
                  baf2InviteId: Rk
                }), ck()
              },
              decline: () => {
                Ak.send(rR, {
                  baf2CoopAction: "decline",
                  baf2InviteId: Rk
                }), yk(Rk)
              },
              t: Uk
            }, Rk)
          }))
        })]
      })
    }
    const CA = "buildAFactory2Game:";

    function EA(kk) {
      let {
        cards: Rk,
        activeName: jk,
        canStart: Yk,
        waitSeconds: Qk,
        leave: wk,
        t: Tk
      } = kk;
      const ck = dw(),
        [yk, Uk] = (0, rk.useState)(!1),
        [Ak, Ck] = (0, rk.useState)(""),
        Ek = (0, rk.useRef)(null);
      ny(yk, Ek), (0, rk.useEffect)((() => {
        var kk;
        yk && (null === (kk = Ek.current) || void 0 === kk || kk.focus())
      }), [yk]);
      const Gk = jy(Rk),
        Lk = ky(Ak),
        Dk = Ry(Lk),
        bk = () => {
          Yk && !Dk && (ck.send(jR, {
            baf2IslandsAction: "new",
            baf2IslandName: Lk === Gk ? "" : Lk
          }), wk())
        },
        Bk = () => {
          var kk;
          Uk(!1), null === (kk = Ek.current) || void 0 === kk || kk.focus()
        };
      return (0, UQ.jsxs)("li", {
        ref: Ek,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...yk ? Sy(Bk) : {},
        children: [(0, UQ.jsx)("strong", {
          className: "Baf2IslandName",
          children: Tk(`${CA}islandsNewTitle`)
        }), !yk && (0, UQ.jsx)("p", {
          className: "Baf2IslandStats",
          children: Tk(`${CA}islandsNewNote`)
        }), yk && (0, UQ.jsxs)(UQ.Fragment, {
          children: [(0, UQ.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: Cy(Tk, `${CA}islandsNewConfirm`, {
              name: jk
            })
          }), (0, UQ.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Tk(`${CA}islandsNewNameLabel`), (0, UQ.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: Ak,
              placeholder: Gk,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: qy,
              onChange: kk => {
                Ck(kk.target.value)
              },
              ...ly(bk, Bk)
            })]
          }), Dk && (0, UQ.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Tk(`${CA}islandsNameReserved`)
          })]
        }), (0, UQ.jsxs)("div", {
          className: UY()("Baf2IslandButtons", {
            Stacked: yk
          }),
          children: [(0, UQ.jsx)(Tw.q, {
            disabled: !Yk || yk && Dk,
            onClick: () => {
              if (!yk) return Ck(Gk), void Uk(!0);
              bk()
            },
            children: Qk > 0 ? Tk(`${CA}islandsNewIn`, {
              time: cQ(Tk, Qk)
            }) : Tk(yk ? `${CA}islandsNewConfirmButton` : `${CA}islandsNew`)
          }), yk && (0, UQ.jsx)(Tw.d, {
            onClick: Bk,
            children: Tk(`${CA}islandsCancel`)
          })]
        })]
      })
    }

    function GA(kk) {
      var Rk, jk;
      let {
        message: Yk,
        arrivedAtMs: Qk,
        close: wk,
        leave: Tk,
        openSocial: ck
      } = kk;
      const yk = dw(),
        {
          t: Uk
        } = (0, GY.D)(),
        Ak = zy(1e3),
        [Ck, Ek] = (0, rk.useState)(null),
        [Gk, Lk] = (0, rk.useState)(new Map),
        [Dk, bk] = (0, rk.useState)(new Set),
        Bk = Yk.baf2IslandCards,
        Ik = function(kk, Rk, jk, rk) {
          return (null !== kk && void 0 !== kk ? kk : []).filter((kk => Rk + kk.baf2InviteLeftMs > jk && !rk.has(kk.baf2InviteId)))
        }(Yk.baf2IslandsInvites, Qk, Ak, Dk),
        dk = Ik.map((kk => kk.baf2InviteId)).join(" "),
        lk = (0, rk.useRef)(null),
        Sk = Ky(lk);
      ay(), (0, rk.useEffect)((() => {
        var kk, Rk;
        null !== (kk = lk.current) && void 0 !== kk && kk.contains(document.activeElement) || (null === (Rk = lk.current) || void 0 === Rk || Rk.focus())
      }), [Yk, dk]), (0, rk.useEffect)((() => {
        Lk((kk => function(kk, Rk, jk, rk) {
          const Yk = new Map;
          for (const Qk of Rk) {
            const Rk = kk.get(Qk.baf2IslandId);
            Rk && (void 0 !== Rk.untilGone || rk < Rk.answer) && yy(Rk, Qk, jk) && Yk.set(Qk.baf2IslandId, Rk)
          }
          return Yk.size === kk.size ? kk : Yk
        }(kk, Yk.baf2IslandCards, Date.now(), Yk.baf2IslandsAnswered)))
      }), [Yk]);
      const qk = Mc(Qk, Yk.baf2IslandsWaitMs, Ak),
        nk = Yk.baf2IslandsBlocked,
        Kk = wy(nk, qk),
        ak = function(kk, Rk) {
          const jk = wy(kk, 0);
          return {
            switch: jk.switch ? Rk : 0,
            change: jk.change ? Rk : 0
          }
        }(nk, qk),
        pk = Bk.length >= Yk.baf2IslandsMax,
        zk = Bk.length > 0,
        Fk = function(kk, Rk, jk) {
          return kk + Math.max(0, jk - Rk)
        }(Yk.baf2IslandsNowMs, Qk, Ak),
        Hk = null !== (Rk = null === (jk = Bk.find((kk => kk.baf2IslandActive))) || void 0 === jk ? void 0 : jk.baf2IslandName) && void 0 !== Rk ? Rk : "",
        Zk = function(kk) {
          const Rk = kk.filter(Ly).length;
          return Rk <= 1 && Rk < kk.length
        }(Bk),
        tk = !0 === Yk.baf2IslandsCoop,
        Xk = function(kk, Rk) {
          const jk = kk.find((kk => kk.baf2IslandActive)),
            rk = null === jk || void 0 === jk ? void 0 : jk.baf2IslandCoop;
          return jk && "member" === (null === rk || void 0 === rk ? void 0 : rk.baf2CoopRole) ? {
            key: `${ec}islandsKeepOwnMember`,
            names: {
              owner: rk.baf2CoopOwner,
              island: jk.baf2IslandName
            }
          } : {
            key: Rk ? `${ec}islandsKeepOwn` : `${ec}islandsKeepOwnSolo`
          }
        }(Bk, tk),
        [xk, Jk] = (0, rk.useState)(null);
      (0, rk.useEffect)((() => {
        void 0 !== Yk.baf2IslandsFocusInvite && Jk(Yk.baf2IslandsFocusInvite)
      }), [Yk]);
      const Nk = (0, rk.useCallback)((() => {
          Jk(null)
        }), []),
        vk = Ck ? Bk.find((kk => kk.baf2IslandId === Ck.id)) : void 0,
        fk = Ck && vk && "hidden" !== Dy(vk, Kk, Zk, pk, tk, nk)[Ck.mode] ? Ck : null;
      return (0, UQ.jsx)(ww.e, {
        close: wk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, UQ.jsxs)("section", {
          ref: lk,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Sk ? {
            marginTop: `${Sk.marginTop}px`,
            maxHeight: `${Sk.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, UQ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UQ.jsxs)("div", {
              children: [(0, UQ.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Uk(`${CA}islandsTitle`)
              }), zk && (0, UQ.jsx)("p", {
                children: Uk(`${CA}islandsSubtitle`, {
                  count: String(Bk.length),
                  max: String(Yk.baf2IslandsMax)
                })
              })]
            }), (0, UQ.jsx)(Tw.f, {
              ariaLabel: Uk(`${CA}islandsClose`),
              onClick: wk
            })]
          }), (0, UQ.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== nk && (0, UQ.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: Cy(Uk, ry(nk, Yy(Bk)), {
                island: Hk
              })
            }), zk && Ik.length > 0 && (0, UQ.jsx)(AA, {
              invites: Ik,
              actions: Kk,
              full: pk,
              maxIslands: Yk.baf2IslandsMax,
              waitSeconds: ak.switch,
              focus: xk,
              focused: Nk,
              leave: Tk,
              declined: kk => {
                bk((Rk => new Set(Rk).add(kk)))
              },
              t: Uk
            }), zk && (0, UQ.jsxs)(UQ.Fragment, {
              children: [pk && (0, UQ.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Uk(`${CA}islandsFull`, {
                  max: String(Yk.baf2IslandsMax)
                })
              }), (0, UQ.jsx)("p", {
                className: "Baf2IslandsNote",
                children: Cy(Uk, Xk.key, Xk.names)
              }), (0, UQ.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [Bk.map((kk => {
                  const Rk = kk.baf2IslandId;
                  return (0, UQ.jsx)(cA, {
                    card: kk,
                    keepOwn: Zk,
                    coopOn: tk,
                    openSocial: ck,
                    blocked: nk,
                    maxIslands: Yk.baf2IslandsMax,
                    serverNowMs: Fk,
                    nowMs: Ak,
                    actions: Kk,
                    full: pk,
                    waits: ak,
                    answered: Yk.baf2IslandsAnswered,
                    mode: (null === fk || void 0 === fk ? void 0 : fk.id) === Rk ? fk.mode : null,
                    setMode: kk => {
                      Ek(null === kk ? null : {
                        id: Rk,
                        mode: kk
                      })
                    },
                    pending: yy(Gk.get(Rk), kk, Ak),
                    onSent: (jk, rk) => {
                      Lk((Yk => {
                        const Qk = {
                          atMs: Date.now(),
                          from: kk.baf2IslandName,
                          answer: jk
                        };
                        return new Map(Yk).set(Rk, rk ? {
                          ...Qk,
                          untilGone: rk
                        } : Qk)
                      }))
                    },
                    leave: Tk,
                    switchTo: () => {
                      yk.send(jR, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: Rk
                      }), Tk()
                    },
                    t: Uk
                  }, Rk)
                })), !pk && (0, UQ.jsx)(EA, {
                  cards: Bk,
                  activeName: Hk,
                  canStart: Kk.change,
                  waitSeconds: ak.change,
                  leave: Tk,
                  t: Uk
                })]
              })]
            })]
          })]
        })
      })
    }
    var LA = jk(5055);
    const DA = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        yj: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      bA = Object.keys(DA),
      BA = new Set([...Object.keys(vR), ...[...nR.Press.recipes, ...nR["Wire Mill"].recipes].map((kk => kk.output))]),
      IA = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      dA = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      lA = / Bar$|Alloy$/,
      SA = /Porkchop|Beef|Mutton|Venison|Steak/,
      qA = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const nA = (0, rk.memo)((function(kk) {
      let {
        item: Rk,
        name: jk,
        amount: rk,
        selected: Yk,
        small: Qk,
        onPick: wk
      } = kk;
      return (0, UQ.jsxs)("button", {
        type: "button",
        className: UY()("Baf2TermTile", {
          On: Yk,
          Small: Qk
        }),
        "aria-label": `${jk}: ${rk}`,
        "aria-pressed": Yk,
        onClick: () => {
          wk(Rk)
        },
        children: [(0, UQ.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, UQ.jsx)(DY.c, {
            itemName: Rk,
            amount: 0
          })
        }), (0, UQ.jsx)("span", {
          className: "Baf2TermCount",
          children: wQ(rk, 1e4)
        }), !Qk && (0, UQ.jsx)("span", {
          className: "Baf2TermName",
          children: jk
        })]
      })
    }));

    function KA(kk) {
      let {
        store: Rk,
        close: jk,
        send: Yk
      } = kk;
      const {
        t: Qk
      } = (0, GY.D)(), {
        isTouchScreen: wk
      } = (0, QY.p)(["isTouchScreen"]);
      ! function(kk) {
        const [Rk, jk] = (0, rk.useState)(kk.version);
        (0, rk.useEffect)((() => (jk(kk.version), kk.subscribe((() => {
          jk(kk.version)
        })))), [kk])
      }(Rk);
      const [Tk, ck] = (0, rk.useState)("all"), [yk, Uk] = (0, rk.useState)(!1), [Ak, Ck] = (0, rk.useState)(""), [Ek, Gk] = (0, rk.useState)(""), [Lk, Dk] = (0, rk.useState)(null), [bk, Bk] = (0, rk.useState)(!1), [Ik, dk, lk] = function() {
        const kk = (0, rk.useRef)(null),
          [Rk, jk] = (0, rk.useState)(!1),
          Yk = () => {
            const Rk = kk.current;
            jk(null !== Rk && Rk.scrollLeft + Rk.clientWidth < Rk.scrollWidth - 1)
          };
        return (0, rk.useEffect)(Yk), (0, rk.useEffect)((() => {
          const Rk = kk.current;
          if (!Rk) return;
          const jk = new ResizeObserver(Yk);
          return jk.observe(Rk), () => {
            jk.disconnect()
          }
        }), []), [kk, Rk, Yk]
      }(), Sk = (0, rk.useMemo)((() => new Map), [Qk]), qk = kk => {
        let Rk = Sk.get(kk);
        return void 0 === Rk && (Rk = function(kk, Rk) {
          const jk = /^(.+) \((.+)\)$/.exec(kk);
          return jk ? Rk(jk[2], jk[1]) : kk
        }((0, sY.e)(Qk, kk), ((kk, Rk) => Qk("buildAFactory2Game:terminalTileKind", {
          kind: kk,
          base: Rk
        }))), Sk.set(kk, Rk)), Rk
      }, nk = Rk.isReadOnly(), Kk = bk && !nk, ak = Rk.recent(), pk = Rk.items(), zk = Ek.trim().toLowerCase(), Fk = Kk ? Rk.heldItems(Lk) : ("recent" === Tk ? ak : pk).filter((kk => {
        const Rk = qk(kk);
        return ("all" === Tk || "recent" === Tk || function(kk) {
          return MY(kk) ? "farm" : IA.test(kk) ? "nuclear" : lA.test(kk) ? "bars" : SA.test(kk) ? "farm" : dA.test(kk) ? "yj" : BA.has(kk) ? "parts" : qA.test(kk) ? "farm" : "other"
        }(kk) === Tk) && ("" === zk || Rk.toLowerCase().includes(zk)) && ("" === Ak || Rk.toUpperCase().startsWith(Ak))
      })), Hk = new Set(pk.map((kk => qk(kk).charAt(0).toUpperCase()))), Zk = kk => Kk ? Rk.heldAmount(kk) : Rk.amount(kk), tk = !Kk && "recent" !== Tk && ak.length > 0, Xk = function(kk, Rk) {
        return null !== kk && Rk.includes(kk) ? kk : null
      }(Lk, tk ? [...Fk, ...ak] : Fk), xk = null === Xk ? 0 : Rk.amount(Xk), Jk = null === Xk ? 0 : Zk(Xk), Nk = (0, rk.useCallback)((kk => {
        Dk((Rk => Rk === kk ? null : kk))
      }), []), vk = kk => Jk > 0 || Kk && null === Xk && "fill" === kk && Fk.length > 0, fk = Kk ? [
        ["one", Qk("buildAFactory2Game:terminalStoreOne")],
        ["stack", Qk("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Qk(null === Xk ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Qk("buildAFactory2Game:terminalTakeOne")],
        ["stack", Qk("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Qk("buildAFactory2Game:terminalFill")]
      ], ik = Kk ? Qk("buildAFactory2Game:terminalStoreEmpty") : "" !== Ak ? Qk("buildAFactory2Game:terminalEmptyLetter", {
        letter: Ak
      }) : "" !== zk ? Qk("buildAFactory2Game:terminalEmptySearch", {
        query: Ek
      }) : Qk("buildAFactory2Game:terminalEmpty");
      return (0, UQ.jsx)(ww.e, {
        close: jk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, UQ.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, UQ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UQ.jsxs)("div", {
              children: [(0, UQ.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Qk(Rk.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, UQ.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, UQ.jsx)("span", {
                  className: UY()({
                    Off: Kk
                  }),
                  children: Qk("buildAFactory2Game:terminalSubtitle", {
                    count: String(Rk.siloCount())
                  })
                }), !nk && (0, UQ.jsx)("span", {
                  className: UY()({
                    Off: !Kk
                  }),
                  children: Qk("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !nk && (0, UQ.jsx)(LA.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Qk("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Qk("buildAFactory2Game:terminalModeStore")
              }],
              value: Kk ? "store" : "take",
              onChange: kk => {
                Bk("store" === kk), Dk(null)
              },
              ariaLabel: Qk("buildAFactory2Game:terminalModes")
            }), (0, UQ.jsx)(Tw.f, {
              onClick: jk
            })]
          }), (0, UQ.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, UQ.jsxs)("div", {
              className: UY()("Baf2TermTools", {
                Hidden: Kk
              }),
              children: [(0, UQ.jsx)("div", {
                ref: Ik,
                className: UY()("Baf2TermChips", {
                  MoreRight: dk
                }),
                onScroll: lk,
                children: yk ? (0, UQ.jsxs)(UQ.Fragment, {
                  children: [(0, UQ.jsx)("button", {
                    type: "button",
                    "aria-label": Qk("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Uk(!1), Ck("")
                    },
                    children: "\u2190"
                  }), [...Hk].sort().map((kk => (0, UQ.jsx)("button", {
                    type: "button",
                    className: UY()({
                      On: Ak === kk
                    }),
                    onClick: () => {
                      Ck(Ak === kk ? "" : kk)
                    },
                    children: kk
                  }, kk)))]
                }) : (0, UQ.jsxs)(UQ.Fragment, {
                  children: [(0, UQ.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Uk(!0)
                    },
                    children: Qk("buildAFactory2Game:terminalLetters")
                  }), bA.map((kk => (0, UQ.jsx)("button", {
                    type: "button",
                    className: UY()({
                      On: Tk === kk
                    }),
                    onClick: () => {
                      ck(kk)
                    },
                    children: Qk(DA[kk])
                  }, kk)))]
                })
              }), !wk && (0, UQ.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Ek,
                placeholder: Qk("buildAFactory2Game:terminalSearch"),
                "aria-label": Qk("buildAFactory2Game:terminalSearch"),
                onChange: kk => {
                  Gk(kk.target.value)
                },
                onKeyDown: kk => {
                  kk.stopPropagation()
                }
              }), (0, UQ.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Qk("buildAFactory2Game:terminalResort"),
                title: Qk("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  Rk.resort()
                },
                children: "\u21c5"
              })]
            }), tk && (0, UQ.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, UQ.jsx)("span", {
                children: Qk(DA.recent)
              }), ak.map((kk => (0, UQ.jsx)(nA, {
                item: kk,
                name: qk(kk),
                amount: Rk.amount(kk),
                selected: Xk === kk,
                small: !0,
                onPick: Nk
              }, kk)))]
            }), (0, UQ.jsx)("div", {
              className: "Baf2TermTiles",
              children: Fk.length > 0 ? Fk.map((kk => (0, UQ.jsx)(nA, {
                item: kk,
                name: qk(kk),
                amount: Zk(kk),
                selected: Xk === kk,
                onPick: Nk
              }, kk))) : (0, UQ.jsx)("p", {
                className: "Baf2TermEmpty",
                children: ik
              })
            }), (0, UQ.jsxs)("div", {
              className: UY()("Baf2TermActions", {
                Hidden: Kk && 0 === Fk.length
              }),
              children: [(0, UQ.jsx)("span", {
                className: "Baf2TermPicked",
                children: nk ? (0, UQ.jsxs)(UQ.Fragment, {
                  children: [null !== Xk && xk > 0 ? qk(Xk) : Qk("buildAFactory2Game:terminalVisiting"), (0, UQ.jsx)("small", {
                    children: Qk("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== Xk ? (0, UQ.jsxs)(UQ.Fragment, {
                  children: [qk(Xk), (0, UQ.jsx)("small", {
                    children: Qk("buildAFactory2Game:terminalStored", {
                      amount: xk.toLocaleString()
                    })
                  })]
                }) : Qk(Kk ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !nk && fk.map((kk => {
                let [jk, rk] = kk;
                const Qk = "fill" === jk ? Tw.j : Tw.d;
                return (0, UQ.jsx)(Qk, {
                  className: "Baf2TermTake",
                  disabled: !vk(jk),
                  onClick: () => {
                    (kk => {
                      vk(kk) && Yk(null === Xk ? Rk.putAll() : Kk ? Rk.put(kk, Xk) : Rk.take(kk, Xk))
                    })(jk)
                  },
                  children: rk
                }, jk)
              }))]
            })]
          })]
        })
      })
    }

    function aA(kk) {
      let {
        kind: Rk,
        icon: jk,
        label: rk,
        number: Yk,
        preview: Qk,
        note: wk,
        tone: Tk = null,
        share: ck,
        onExplain: yk
      } = kk;
      return (0, UQ.jsxs)("button", {
        type: "button",
        className: UY()("NxLane", Rk, {
          Warn: "warn" === Tk,
          Danger: "danger" === Tk
        }),
        onClick: yk,
        children: [(0, UQ.jsxs)("span", {
          className: "NxLaneHead",
          children: [jk, (0, UQ.jsx)("span", {
            className: "NxLaneLabel",
            children: rk
          })]
        }), (0, UQ.jsxs)("span", {
          className: "NxLaneNum",
          children: [Yk, Qk && (0, UQ.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Qk]
          })]
        }), (0, UQ.jsx)("span", {
          className: "NxLaneNote",
          children: wk
        }), void 0 !== ck && (0, UQ.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, ck)) + "%"
          }
        })]
      })
    }

    function pA(kk) {
      let {
        kind: Rk,
        step: jk,
        short: rk,
        planned: Yk
      } = kk;
      return (0, UQ.jsx)("i", {
        className: UY()("NxPipe", Rk, `Step${jk}`, {
          Short: rk,
          Planned: Yk
        }),
        "aria-hidden": "true"
      })
    }

    function zA(kk) {
      let {
        max: Rk,
        bands: jk,
        ticks: rk,
        now: Yk,
        settle: Qk,
        settleTone: wk,
        onExplain: Tk
      } = kk;
      const ck = kk => Math.max(0, Math.min(Rk, kk)) / Rk * 100 + "%";
      let yk = 0;
      return (0, UQ.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Tk,
        children: [(0, UQ.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [jk.map((kk => {
            const Rk = {
              bottom: ck(yk),
              height: `calc(${ck(kk.upTo)} - ${ck(yk)})`
            };
            return yk = kk.upTo, (0, UQ.jsx)("i", {
              className: UY()("NxGaugeBand", kk.kind),
              style: Rk
            }, kk.kind)
          })), null !== Yk && (0, UQ.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: ck(Yk)
            }
          }), void 0 !== Qk && null !== Qk && (0, UQ.jsx)("i", {
            className: UY()("NxGaugeSettle", {
              Bad: "bad" === wk
            }),
            style: {
              bottom: ck(Qk)
            }
          })]
        }), (0, UQ.jsx)("span", {
          className: "NxGaugeTicks",
          children: rk.map((kk => (0, UQ.jsx)("small", {
            style: {
              bottom: ck(kk)
            },
            children: kk
          }, kk)))
        })]
      })
    }

    function FA(kk) {
      const [Rk, jk] = (0, rk.useState)(null), [Yk, Qk] = (0, rk.useState)((() => {
        try {
          return null === window.localStorage.getItem(kk)
        } catch {
          return !1
        }
      })), wk = (0, rk.useRef)(null);
      (0, rk.useEffect)((() => () => {
        null !== wk.current && clearTimeout(wk.current)
      }), []);
      const Tk = (0, rk.useCallback)((Rk => {
          jk(Rk), Qk(!1);
          try {
            window.localStorage.setItem(kk, "1")
          } catch {}
          null !== wk.current && clearTimeout(wk.current), wk.current = setTimeout((() => {
            wk.current = null, jk(null)
          }), 5e3)
        }), [kk]),
        ck = (0, rk.useCallback)(((Rk, jk) => {
          const rk = `${kk}:${Rk}`;
          try {
            if (null !== window.localStorage.getItem(rk)) return;
            window.localStorage.setItem(rk, "1")
          } catch {
            return
          }
          Tk(jk)
        }), [Tk, kk]);
      return {
        explained: Rk,
        hinting: Yk,
        explain: Tk,
        explainOnce: ck
      }
    }

    function HA(kk) {
      let {
        text: Rk,
        tone: jk,
        explained: rk
      } = kk;
      return (0, UQ.jsxs)("p", {
        className: UY()("NxStatus", null === rk ? jk : "Explain"),
        "aria-live": "polite",
        children: [null !== rk && (0, UQ.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== rk && void 0 !== rk ? rk : Rk]
      })
    }
    const ZA = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function oA(kk, Rk) {
      const jk = Number(kk[Rk]);
      return 1 === jk || 2 === jk || 3 === jk ? jk : 0
    }

    function tA(kk) {
      return !!rc("reactor", kk.baf2RxNeed) || void 0 !== kk.baf2RxLayout && kk.baf2RxNeed.some((kk => {
        let [Rk, jk] = kk;
        return jk > 0 && ZA.includes(Rk)
      }))
    }
    const XA = "buildAFactory2Game:";

    function xA(kk) {
      let {
        status: Rk,
        store: jk,
        busy: rk
      } = kk;
      const {
        t: Yk
      } = (0, GY.D)();
      return function(kk) {
        return 0 !== (kk.baf2RxFlags & Jk) && (!kk.baf2RxFormed || void 0 !== kk.baf2RxLayout)
      }(Rk) ? (0, UQ.jsx)(Tw.j, {
        disabled: !tA(Rk) || rk,
        onClick: () => {
          jk.tap("fill", (() => {
            jk.send("fill")
          }))
        },
        children: Yk(void 0 !== Rk.baf2RxLayout ? `${XA}rxFillLayout` : `${XA}rxFill`)
      }) : null
    }

    function JA(kk) {
      let {
        status: Rk,
        store: jk,
        readOnly: Yk,
        bare: Qk = !1
      } = kk;
      const {
        t: wk
      } = (0, GY.D)(), Tk = Rk.baf2RxLayout, [ck, yk, Uk] = Rk.baf2RxDims, Ak = (0, rk.useMemo)((() => {
        if (void 0 === Tk) return 0;
        const kk = Uint8Array.from(Tk, ((kk, Rk) => oA(Tk, Rk)));
        return tT([ck - 2, yk - 2, Uk - 2], kk).max
      }), [Tk, ck, yk, Uk]);
      return void 0 === Tk ? null : (0, UQ.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Qk && (0, UQ.jsx)("span", {
          className: "Baf2RxHint",
          children: wk(`${XA}rxLayoutLine`, {
            amount: Uc(Ak)
          })
        }), !Yk && (0, UQ.jsx)(Tw.d, {
          onClick: () => {
            jk.send("layout", 0)
          },
          children: wk(`${XA}rxLayoutHide`)
        })]
      })
    }
    const NA = "buildAFactory2Game:",
      vA = {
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

    function fA(kk) {
      let {
        id: Rk,
        title: jk,
        body: rk,
        bodyParams: Yk,
        yes: Qk,
        cancel: wk,
        confirm: Tk
      } = kk;
      const {
        t: ck
      } = (0, GY.D)();
      return (0, UQ.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": Rk,
        children: [(0, UQ.jsx)("h3", {
          id: Rk,
          children: ck(jk)
        }), (0, UQ.jsx)("p", {
          children: ck(rk, Yk)
        }), (0, UQ.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, UQ.jsx)(Tw.e, {
            onClick: wk,
            children: ck(`${NA}rxCancel`)
          }), (0, UQ.jsx)(Tw.T, {
            onClick: Tk,
            children: ck(Qk)
          })]
        })]
      })
    }

    function iA(kk) {
      const [Rk, jk] = (0, rk.useState)((() => kk.get()));
      return (0, rk.useEffect)((() => (jk(kk.get()), kk.subscribe((() => {
        jk(kk.get())
      })))), [kk]), Rk
    }

    function VA(kk) {
      let {
        kind: Rk,
        cap: jk,
        busy: Yk = !1,
        whyNot: Qk = null,
        apart: wk
      } = kk;
      const {
        t: Tk
      } = (0, GY.D)(), [ck, yk] = (0, rk.useState)(!1), Uk = null !== Qk, Ak = (0, rk.useRef)(null);
      if ((0, rk.useEffect)((() => {
          Uk && yk(!1)
        }), [Uk]), (0, rk.useLayoutEffect)((() => {
          var kk;
          const Rk = null === (kk = Ak.current) || void 0 === kk ? void 0 : kk.firstElementChild;
          Uk ? null === Rk || void 0 === Rk || Rk.setAttribute("aria-disabled", "true") : Yk || null === Rk || void 0 === Rk || Rk.removeAttribute("aria-disabled")
        })), !ck || Uk) return (0, UQ.jsx)("span", {
        ref: Ak,
        className: "Baf2RxApartWrap",
        children: (0, UQ.jsx)(Tw.e, {
          disabled: Yk,
          className: UY()({
            Baf2RxNotYet: Uk
          }),
          onClick: () => {
            Qk ? Qk() : yk(!0)
          },
          children: Tk(`${NA}rxApart`)
        })
      });
      const Ck = "battery" === Rk,
        Ek = void 0 === jk ? `${NA}batApartConfirmBodyPlan` : `${NA}batApartConfirmBody`;
      return (0, UQ.jsx)(fA, {
        id: `baf2ApartTitle_${Rk}`,
        title: Ck ? `${NA}batApartConfirmTitle` : `${NA}rxApartConfirmTitle`,
        body: Ck ? Ek : `${NA}rxApartConfirmBody`,
        bodyParams: void 0 === jk ? void 0 : {
          cap: jk
        },
        yes: `${NA}rxApart`,
        cancel: () => {
          yk(!1)
        },
        confirm: () => {
          yk(!1), wk()
        }
      })
    }

    function sA(kk) {
      let {
        mood: Rk,
        big: jk
      } = kk;
      const rk = vA[Rk],
        Yk = [];
      return rk.rows.forEach(((kk, Rk) => {
        for (let jk = 0; jk < kk.length; jk++) "." !== kk[jk] && Yk.push((0, UQ.jsx)("rect", {
          x: jk + 1,
          y: Rk + 1,
          width: 1,
          height: 1,
          fill: "w" === kk[jk] ? "#8fd3ff" : rk.colour
        }, `${jk},${Rk}`))
      })), (0, UQ.jsxs)("svg", {
        className: UY()("Baf2RxFace", {
          Big: jk,
          Alarm: "alarm" === Rk
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, UQ.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, UQ.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), Yk]
      })
    }

    function uA(kk) {
      return QQ(kk, "+").replace("+", "")
    }

    function PA(kk) {
      let {
        kind: Rk,
        dims: jk,
        cap: rk,
        disabled: Yk,
        compact: Qk,
        resize: wk
      } = kk;
      const {
        t: Tk
      } = (0, GY.D)(), {
        min: ck,
        max: yk
      } = Fj(Rk), Uk = Math.min(rk, yk), Ak = [`${NA}rxWide`, `${NA}rxTall`, `${NA}rxDeep`], Ck = {
        w: String(jk[0]),
        h: String(jk[1]),
        d: String(jk[2]),
        blocks: String(yc(Rk, jk))
      };
      return (0, UQ.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, UQ.jsx)("div", {
          className: "Baf2RxSteppers",
          children: jk.map(((kk, Rk) => {
            const Qk = rk => {
                const Yk = [jk[0], jk[1], jk[2]];
                Yk[Rk] = kk + rk, wk(Yk)
              },
              Ck = kk >= Uk;
            return (0, UQ.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, UQ.jsx)("button", {
                type: "button",
                "aria-label": Tk(`${NA}rxSmaller`),
                disabled: Yk || kk <= ck,
                onClick: () => {
                  Qk(-1)
                },
                children: "\u2212"
              }), (0, UQ.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [kk, (0, UQ.jsx)("small", {
                  children: Tk(Ak[Rk])
                })]
              }), (0, UQ.jsx)("button", {
                type: "button",
                "aria-label": Tk(`${NA}rxBigger`),
                disabled: Yk || Ck,
                onClick: () => {
                  Qk(1)
                },
                children: Ck && rk < yk ? "\ud83d\udd12" : "+"
              })]
            }, Ak[Rk])
          }))
        }), !Qk && (0, UQ.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === Rk ? Tk(`${NA}rxSizeLine`, {
            ...Ck,
            water: String(cc(jk))
          }) : Tk(`${NA}batSizeLine`, Ck)
        })]
      })
    }

    function mA(kk) {
      let {
        on: Rk,
        label: jk,
        disabled: rk,
        locked: Yk,
        pending: Qk,
        toggle: wk
      } = kk;
      return (0, UQ.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": Rk,
        disabled: rk,
        "aria-disabled": Yk || void 0,
        className: UY()("Baf2RxSwitch", {
          On: Rk,
          Locked: Yk,
          Pending: Qk
        }),
        onClick: wk,
        children: [(0, UQ.jsx)("span", {
          className: "Baf2RxKnob"
        }), jk]
      })
    }
    const hA = "buildAFactory2Game:",
      gA = .95;

    function eA(kk, Rk) {
      return 0 !== (kk.baf2RxFlags & Rk)
    }

    function WA(kk) {
      return "cryo" === kk ? wR.n : wR.p
    }

    function OA(kk) {
      var Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk;
      return kk.baf2RxCryo ? {
        yC: "cryo",
        usePerS: null !== (Yk = kk.baf2RxCryoUse) && void 0 !== Yk ? Yk : 0,
        needPerS: null !== (Qk = kk.baf2RxCryoNeed) && void 0 !== Qk ? Qk : 0,
        inPerS: null !== (wk = kk.baf2RxCryoIn) && void 0 !== wk ? wk : 0,
        stored: null !== (Tk = kk.baf2RxCryoStored) && void 0 !== Tk ? Tk : 0,
        makersShort: null !== (ck = kk.baf2RxMixersShort) && void 0 !== ck ? ck : 0,
        waterBeside: null !== (yk = kk.baf2RxWaterUse) && void 0 !== yk ? yk : 0,
        pct: kk.baf2RxWater
      } : {
        yC: "water",
        usePerS: null !== (Rk = kk.baf2RxWaterUse) && void 0 !== Rk ? Rk : 0,
        needPerS: null !== (jk = kk.baf2RxWaterNeed) && void 0 !== jk ? jk : 0,
        inPerS: kk.baf2RxWaterIn,
        stored: kk.baf2RxWaterStored,
        makersShort: null !== (rk = kk.baf2RxCondensersShort) && void 0 !== rk ? rk : 0,
        waterBeside: 0,
        pct: kk.baf2RxWater
      }
    }

    function MA(kk) {
      const Rk = "running" === kk.baf2RxState || "idle" === kk.baf2RxState;
      return kk.baf2RxFormed && kk.baf2RxTarget !== kk.baf2RxThrottle && Rk ? kC(kk, kk.baf2RxTarget) : null
    }

    function kC(kk, Rk) {
      const [jk, rk, Yk, , , , Qk, , wk] = kk.baf2RxStats, Tk = eA(kk, Xk), ck = OA(kk), yk = ck.pct / 100, {
        gen: Uk,
        out: Ak,
        load: Ck
      } = function(kk, Rk, jk, rk) {
        const Yk = jk ? aT : 1,
          Qk = Math.min(kk.fuelHeat * Yk * Math.max(0, Math.min(1, Rk)), kk.size * Yk);
        return {
          gen: Qk,
          out: Qk,
          load: PT(Qk, kk.cooling, rk)
        }
      }({
        fuelHeat: jk,
        cooling: rk,
        size: Yk
      }, Rk / 100, Tk, yk), Ek = hT(Qk || oT(...kk.baf2RxDims)), Gk = kk.baf2RxHeat, Lk = Math.abs(Ck - Gk), Dk = function(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : wR.p;
        const Qk = jk ? aT : 1,
          wk = Math.min(kk.fuelHeat * Qk * Rk / 100, kk.size * Qk),
          Tk = wk,
          ck = kk.fuelHeat * Qk,
          yk = kk.cooling * uT(rk.pct / 100),
          Uk = ck > 0 && yk < kk.size * Qk ? Math.floor(100 * yk / ck) : 100,
          Ak = wk * Yk - rk.inPerS;
        return {
          out: Tk,
          hotAbove: Uk >= 100 ? null : Math.max(0, Uk),
          waterSecs: rk.pct >= 100 && Ak > 1e-6 ? Math.max(0, rk.stored) / Ak : null
        }
      }({
        fuelHeat: jk,
        cooling: rk,
        size: Yk
      }, Rk, Tk, {
        pct: ck.pct,
        inPerS: ck.inPerS,
        stored: ck.stored
      }, WA(ck.yC));
      return {
        pct: Rk,
        out: Ak,
        coolPerS: Uk * WA(ck.yC),
        pelletsPerMin: wk > 0 ? Ak / wk * 60 : 0,
        settle: Ck,
        settleS: Lk > 2 ? Ek * Math.log(Lk / 2) : 0,
        overheatS: Ck > 100 && Gk < 100 ? Ek * Math.log((Ck - Gk) / (Ck - 100)) : null,
        hotAbove: Dk.hotAbove,
        coolantSecs: Dk.waterSecs
      }
    }

    function RC(kk) {
      return kk.baf2RxThrottle <= 0 && "running" !== kk.baf2RxState ? 0 : kC(kk, kk.baf2RxTarget).pelletsPerMin / 60
    }

    function jC(kk, Rk) {
      if (kk <= 0 || Rk <= 0) return 0;
      const jk = kk / Rk;
      return jk < .25 ? 1 : jk < .5 ? 2 : jk < .8 ? 3 : 4
    }

    function rC(kk, Rk) {
      const jk = {};
      for (const [rk, Yk] of Object.entries(Rk.params)) jk[rk] = "time" === rk ? cQ(kk, Yk) : "amount" === rk ? Uc(Yk) : String(Math.round(Yk));
      return kk(Rk.key, jk)
    }

    function YC(kk, Rk) {
      return {
        key: `${hA}${kk}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: Rk
      }
    }

    function QC(kk) {
      var Rk;
      const jk = eA(kk, Xk),
        rk = "running" === kk.baf2RxState,
        Yk = OT(kk),
        Qk = kk.baf2RxHeat;
      var wk;
      if (rk && Qk > nT) return {
        key: null !== (wk = Yk.fix) && void 0 !== wk ? wk : `${hA}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Tk = rk ? kC(kk, kk.baf2RxTarget).coolantSecs : null,
        ck = "cryo" === OA(kk).yC;
      if (null !== Tk && Tk >= 1 && Tk <= 30) return YC(ck ? "rxWarnCryo" : "rxWarnWater", "bad");
      const yk = HT(oT(...kk.baf2RxDims)).waste,
        Uk = rk ? Yc(kk, yk, RC(kk)).fullInS : null;
      if (null !== Uk && Uk <= 120 && kk.baf2RxWaste >= .5 * yk) return YC("rxWarnWaste", "warn");
      if (null !== Tk && Tk >= 1) return YC(ck ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Tk
      });
      const Ak = "noWater" === kk.baf2RxState && Qk > nT;
      if (kk.baf2RxDamage >= 1 && !Ak) return YC("rxDamagedHeals", "warn", {
        pct: kk.baf2RxDamage
      });
      if (kk.baf2RxCryoCut) return YC("rxFix_cryoCut", "warn");
      const Ck = OA(kk);
      if ("noWater" === kk.baf2RxState && "cryo" === Ck.yC) return YC("noWater" === kk.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Ek = Yk.fix === `${hA}rxFix_scramCool` || "idle" === kk.baf2RxState && kk.baf2RxTarget <= 0;
      if (Ek && kk.baf2RxFuel <= 0) return YC("rxFix_noFuel", "warn");
      if (Ek && kk.baf2RxWaterIn <= 0 && (null !== (Rk = kk.baf2RxCryoIn) && void 0 !== Rk ? Rk : 0) <= 0) return YC("rxFix_noWater", "warn");
      const Gk = Yk.fix === `${hA}rxFix_scramCool` ? kc(kk) : null;
      if (null !== Gk) return {
        key: Gk.key,
        params: {
          amount: Gk.amount
        },
        tone: "info"
      };
      if ("running" !== kk.baf2RxState && "idle" !== kk.baf2RxState && null !== Yk.fix) return {
        key: Yk.fix,
        params: {},
        tone: "scram" === kk.baf2RxState ? "info" : Ak ? "bad" : "warn"
      };
      var Lk;
      if ("idle" === kk.baf2RxState && kk.baf2RxTarget <= 0) return {
        key: null !== (Lk = Yk.fix) && void 0 !== Lk ? Lk : `${hA}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Dk = kk.baf2RxCryoStarved;
      if ("cryo" === Ck.yC && Dk && Ck.needPerS > 0 && Ck.usePerS < gA * Ck.needPerS) return YC("noWater" === Dk ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const bk = "cryo" === Ck.yC,
        Bk = Ck.needPerS > 0 && Ck.usePerS < gA * Ck.needPerS;
      if (bk ? Bk || Ck.makersShort > 0 && Ck.pct < 100 : Ck.pct < 100) {
        const Rk = bk && Bk ? Math.floor(100 * Ck.usePerS / Ck.needPerS) : Math.min(100, Ck.pct);
        if (Ck.makersShort > 0) {
          return YC(`${bk?"rxCryoShortLine":"rxWaterShortLine"}${1===Ck.makersShort?"One":""}${!bk&&kk.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: Rk,
            count: Ck.makersShort
          })
        }
        return YC(bk ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: Rk
        })
      }
      const Ik = function(kk) {
        const [Rk, jk, rk] = kk.baf2RxStats, Yk = OA(kk), Qk = mT({
          fuelHeat: Rk,
          cooling: jk,
          size: rk
        }, "cryo" === Yk.yC ? wR.f : 1, !0);
        return Math.max(0, Qk * WA(Yk.yC) - Yk.inPerS)
      }(kk);
      if (jk && Ik > 0) return YC("cryo" === Ck.yC ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(Ik)
      });
      if (Qk >= VT) return YC("rxHotLine", "warn");
      const dk = kC(kk, kk.baf2RxTarget);
      var lk;
      if (null !== dk.overheatS) return YC("rxWillOverheat", "bad", {
        pct: kk.baf2RxTarget,
        time: dk.overheatS,
        safe: null !== (lk = dk.hotAbove) && void 0 !== lk ? lk : 100
      });
      if (Math.abs(dk.settle - Qk) >= 3) return YC("rxSettling", "info", {
        pct: kk.baf2RxTarget,
        heat: Math.round(dk.settle),
        time: dk.settleS
      });
      const Sk = kc(kk);
      if (null !== Sk) return {
        key: Sk.key,
        params: {
          amount: Sk.amount
        },
        tone: "info"
      };
      const qk = function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== Rk && ("running" !== Rk || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === kk.rods ? `${gT}rxLimitNoRods` : `${gT}rxLimit_${iT(kk)}`
      }({
        rods: kk.baf2RxStats[3],
        ...MT(kk)
      }, kk.baf2RxState, kk.baf2RxOut >= gA * kk.baf2RxMaxNow, !1);
      if (qk === `${hA}rxLimit_size`) {
        const [Rk, , jk, rk] = kk.baf2RxStats, Yk = rk > 0 && Rk > 0 ? Math.ceil(jk / (Rk / rk) - 1e-9) : rk, Qk = kk.baf2RxDims.every((kk => kk >= Fj("reactor").max));
        if (Yk < rk) return YC(Qk ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: Yk,
          have: rk
        });
        if (Qk) return YC("rxLimit_sizeMax", "info")
      }
      return null !== qk ? {
        key: qk,
        params: {},
        tone: "info"
      } : YC("rxSteady", "ok", {
        pct: kk.baf2RxTarget
      })
    }

    function wC(kk) {
      var Rk;
      if (kk.melted) return YC("rxMeltedBody", "bad");
      if (-1 === kk.bad) return YC("rxFix_noRoom", "warn");
      if (kk.bad > 0) return YC(1 === kk.bad ? "rxBadOne" : "rxBad", "warn", {
        count: kk.bad
      });
      if (kk.left > 0) {
        const Rk = 1 === kk.left ? "One" : "";
        return YC(kk.canFill ? `rxPlanLeft${Rk}` : `rxPlanLeftNoFill${Rk}`, "info", {
          count: kk.left
        })
      }
      if (0 === kk.rods) return YC("rxLimitNoRods", "warn");
      const jk = null !== (Rk = kk.idle) && void 0 !== Rk ? Rk : 0;
      return jk > 0 ? YC(1 === jk ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: jk
      }) : YC("rxPlanReady", "ok")
    }

    function TC(kk) {
      return Math.floor(Math.max(0, kk[1] - 1) / 2)
    }

    function cC(kk) {
      if (kk >= xT && kk < JT) {
        const Rk = kk - xT;
        return {
          key: 0 === Rk ? `${hA}rxWhy_rodAlone` : 1 === Rk ? `${hA}rxWhy_rodOne` : `${hA}rxWhy_rod`,
          params: {
            count: String(Rk),
            heat: String(DT * (1 + bT * Rk))
          }
        }
      }
      return kk === JT ? {
        key: `${hA}rxWhy_channel`,
        params: {
          amount: String(IT)
        }
      } : kk === NT ? {
        key: `${hA}rxWhy_deadChannel`,
        params: {}
      } : kk === vT ? {
        key: `${hA}rxWhy_graphite`,
        params: {}
      } : {
        key: `${hA}rxWhy_core`,
        params: {}
      }
    }
    const yC = "buildAFactory2Game:";

    function UC(kk, Rk) {
      return 0 !== (kk.baf2RxFlags & Rk)
    }

    function AC(kk) {
      let {
        status: Rk,
        pending: jk,
        store: rk,
        explain: Yk
      } = kk;
      const {
        t: Qk
      } = (0, GY.D)(), wk = UC(Rk, tk), Tk = Rk.baf2RxTarget, ck = Rk.baf2RxThrottle, yk = function(kk) {
        return {
          press: () => {
            kk.throttlePress()
          },
          drag: Rk => {
            kk.throttleDrag(Rk)
          },
          release: () => {
            kk.throttleRelease()
          }
        }
      }(rk), Uk = null === (Ak = kC(Rk, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, Ak - 10),
        red: Ak
      };
      var Ak;
      return (0, UQ.jsxs)("div", {
        className: UY()("Baf2RxThrottle", {
          Off: wk
        }),
        onClick: () => {
          wk && Yk(`${yC}rxWhy_startFirst`)
        },
        children: [(0, UQ.jsx)("span", {
          className: "HideNarrow",
          children: Qk(`${yC}rxThrottle`)
        }), (0, UQ.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, UQ.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Tk,
            disabled: wk,
            style: wk ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Qk(`${yC}rxThrottle`),
            onPointerDown: () => {
              yk.press();
              const kk = () => {
                window.removeEventListener("pointerup", kk), window.removeEventListener("pointercancel", kk), yk.release()
              };
              window.addEventListener("pointerup", kk), window.addEventListener("pointercancel", kk)
            },
            onKeyUp: yk.release,
            onChange: kk => {
              yk.drag(Number(kk.target.value))
            }
          }), (0, UQ.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Uk.amber}%, #ffb020 ${Uk.amber}% ${Uk.red}%, #ff3b30 ${Uk.red}%)`
            },
            "aria-hidden": "true"
          }), (0, UQ.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${ck}% + ${8*(1-ck/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, UQ.jsxs)("b", {
          children: [`${Tk}%`, (0, UQ.jsx)("i", {
            className: UY()("Baf2RxPendingDot", {
              On: jk
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function CC(kk) {
      let {
        status: Rk
      } = kk;
      const {
        t: jk
      } = (0, GY.D)(), rk = kC(Rk, Rk.baf2RxTarget), Yk = OA(Rk).yC, Qk = jk("cryo" === Yk ? `${yC}rxRateCryo` : `${yC}rxRateWater`, {
        rate: uA(rk.coolPerS)
      }), wk = jk(`${yC}rxChain`, {
        pct: String(Rk.baf2RxTarget),
        out: Uc(rk.out),
        heat: String(Math.round(rk.settle)),
        coolant: Qk
      }), Tk = null !== rk.coolantSecs ? rk.coolantSecs >= 1 ? jk("cryo" === Yk ? `${yC}rxThrottleCryoOut` : `${yC}rxThrottleWaterOut`, {
        time: cQ(jk, rk.coolantSecs)
      }) : jk("cryo" === Yk ? `${yC}rxThrottleCryoDry` : `${yC}rxThrottleWaterDry`) : null;
      return (0, UQ.jsxs)("p", {
        className: "Baf2RxChain",
        children: [wk, null !== Tk ? (0, UQ.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Tk]
        }) : (0, UQ.jsxs)("span", {
          children: [" \xb7 ", jk(`${yC}rxChainPellets`, {
            amount: Ac(rk.pelletsPerMin)
          })]
        })]
      })
    }

    function EC(kk) {
      let {
        view: Rk,
        store: jk,
        explain: Yk,
        explainOnce: Qk
      } = kk;
      const {
        t: wk
      } = (0, GY.D)(), {
        status: Tk
      } = Rk, [ck, yk] = (0, rk.useState)(!1), Uk = UC(Tk, tk), Ck = UC(Tk, Xk), Ek = !UC(Tk, Nk), Gk = Tk.baf2RxHeat > 100;
      return (0, UQ.jsxs)(UQ.Fragment, {
        children: [(0, UQ.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, UQ.jsx)(AC, {
            status: Tk,
            pending: Rk.throttlePending,
            store: jk,
            explain: Yk
          }), (0, UQ.jsx)(mA, {
            on: Ck,
            label: Ck ? wk(`${yC}rxOdLeft`, {
              time: cQ(wk, Tk.baf2RxOdLeft)
            }) : wk(`${yC}rxOverdrive`),
            locked: Ek,
            pending: 0 !== (Rk.pendingFlags & Xk),
            toggle: () => {
              Ek ? Yk(`${yC}rxOverdriveTier`, {
                amount: String(Ak(13))
              }) : Ck ? jk.setFlag(Xk, !1) : Rk.odConfirmed ? jk.setFlag(Xk, !0) : yk(!0)
            }
          }), Uk || Rk.startGuard ? (0, UQ.jsx)(Tw.q, {
            disabled: Rk.busy.has("start") || Rk.startGuard,
            onClick: () => {
              jk.tap("start", (() => {
                jk.setFlag(tk, !1)
              }))
            },
            children: wk(Rk.startGuard ? `${yC}rxStarting` : `${yC}rxStart`)
          }) : (0, UQ.jsx)("span", {
            className: UY()("Baf2RxScram", {
              Pulse: Gk
            }),
            children: (0, UQ.jsx)(Tw.T, {
              onClick: () => {
                jk.shutDown()
              },
              children: wk(`${yC}rxScram`)
            })
          })]
        }), (0, UQ.jsx)(CC, {
          status: Tk
        }), ck && (0, UQ.jsx)(fA, {
          id: "baf2RxOdTitle",
          title: `${yC}rxOdConfirmTitle`,
          body: `${yC}rxOdConfirmBody`,
          yes: `${yC}rxOdConfirm`,
          cancel: () => {
            yk(!1)
          },
          confirm: () => {
            yk(!1), jk.tap("odConfirm", (() => {
              jk.confirmOverdrive(), jk.setFlag(Xk, !0)
            })), Qk(`${yC}rxWhy_overdrive`)
          }
        })]
      })
    }

    function GC(kk) {
      let {
        view: Rk,
        store: jk,
        keepSize: rk
      } = kk;
      const {
        t: Yk
      } = (0, GY.D)(), {
        status: Qk
      } = Rk;
      return (0, UQ.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, UQ.jsx)(PA, {
          kind: "reactor",
          dims: Rk.dims,
          cap: Qk.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: kk => {
            jk.resize(kk)
          }
        }), rk ? (0, UQ.jsx)(Tw.e, {
          onClick: rk,
          children: Yk(`${yC}rxKeepSize`)
        }) : (0, UQ.jsxs)(UQ.Fragment, {
          children: [(0, UQ.jsx)(mA, {
            on: Rk.guide,
            label: Yk(`${yC}rxGuide`),
            toggle: () => {
              jk.toggleGuide()
            }
          }), UC(Qk, fk) && (0, UQ.jsx)(mA, {
            on: Rk.starter,
            label: Yk(`${yC}rxStarter`),
            toggle: () => {
              jk.toggleStarter()
            }
          }), (0, UQ.jsx)(xA, {
            status: Qk,
            store: jk,
            busy: Rk.busy.has("fill")
          })]
        })]
      })
    }

    function LC(kk) {
      let {
        need: Rk,
        kind: jk = "reactor",
        explain: rk
      } = kk;
      const {
        t: Yk
      } = (0, GY.D)(), Qk = Rk.length <= 3, wk = Rk.reduce(((kk, Rk) => {
        let [, jk] = Rk;
        return kk + jk
      }), 0);
      return (0, UQ.jsxs)("div", {
        className: UY()("Baf2RxParts", {
          Compact: !Qk
        }),
        onClick: () => {
          rk("battery" === jk ? `${yC}batWhy_store` : `${yC}rxShellHint`)
        },
        children: [wk > 0 && (0, UQ.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === wk ? Yk(`${yC}rxBlocksOne`) : Yk(`${yC}rxBlocks`, {
            blocks: String(wk)
          })
        }), 0 === Rk.length ? (0, UQ.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: Yk("battery" === jk ? `${yC}batPartsDone` : `${yC}rxShellDone`)
        }) : jc(Rk).map((kk => {
          let [Rk, jk, rk] = kk;
          const wk = function(kk) {
            const Rk = Tc[kk];
            if (void 0 === Rk) return null;
            const [jk, rk, Yk] = Qc[Rk].colour.map((kk => Math.round(255 * kk)));
            return `rgb(${jk}, ${rk}, ${Yk})`
          }(Rk);
          return (0, UQ.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, sY.e)(Yk, Rk),
            children: [(0, UQ.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === wk ? {
                visibility: "hidden"
              } : {
                background: wk
              },
              title: Yk(`${yC}rxShopGhost`)
            }), (0, UQ.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, UQ.jsx)(DY.c, {
                itemName: Rk,
                amount: 0
              })
            }), (0, UQ.jsx)("span", {
              className: "Baf2RxChipName",
              children: Qk ? `${jk} ${Tk=(0,sY.e)(Yk,Rk),Tk.replace(/^(Reactor|Battery) (?=\S)/,"")}` : jk
            }), rk >= jk ? (0, UQ.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, UQ.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Qk ? Yk(`${yC}rxShopShort`, {
                count: String(jk - rk)
              }) : "\u2212" + (jk - rk)
            })]
          }, Rk);
          var Tk
        }))]
      })
    }
    const DC = "buildAFactory2Game:";

    function bC(kk) {
      var Rk, jk, Yk, Qk, wk, Tk, ck;
      let {
        store: yk,
        close: Uk
      } = kk;
      const {
        t: Ak
      } = (0, GY.D)(), Ck = dw(), Ek = iA(yk), {
        explained: Gk,
        explain: Lk
      } = FA("baf2RxExplained"), Dk = (0, rk.useCallback)(((kk, Rk) => {
        Lk(Ak(kk, Rk))
      }), [Lk, Ak]), bk = null === Ek || void 0 === Ek ? void 0 : Ek.status, Bk = !0 === (null === bk || void 0 === bk ? void 0 : bk.baf2BatReadOnly), Ik = kk => {
        bk && Ck.send(Hk, Zk(bk.baf2BatAt, kk))
      }, [dk, lk, Sk] = null !== (Rk = null === Ek || void 0 === Ek ? void 0 : Ek.dims) && void 0 !== Rk ? Rk : [0, 0, 0], qk = Uc(null !== (jk = null === Ek || void 0 === Ek ? void 0 : Ek.capacity) && void 0 !== jk ? jk : 0), nk = !0 === (null === bk || void 0 === bk ? void 0 : bk.baf2BatFormed), Kk = null !== (Yk = null === bk || void 0 === bk ? void 0 : bk.baf2BatStored) && void 0 !== Yk ? Yk : 0, ak = Math.max(1, null !== (Qk = null === bk || void 0 === bk ? void 0 : bk.baf2BatIslandCap) && void 0 !== Qk ? Qk : 1), pk = Math.min(100, 100 * Kk / ak), zk = null === bk || void 0 === bk ? void 0 : bk.baf2BatNetPerS, Fk = function(kk, Rk, jk) {
        return jk > 0 && Rk >= jk ? "full" : void 0 !== kk && kk >= .05 ? "charging" : void 0 !== kk && kk <= -.05 && Rk > 0 ? "draining" : "steady"
      }(zk, Kk, null !== (wk = null === bk || void 0 === bk ? void 0 : bk.baf2BatIslandCap) && void 0 !== wk ? wk : 0), tk = null !== (Tk = null === bk || void 0 === bk ? void 0 : bk.baf2BatMadePerS) && void 0 !== Tk ? Tk : 0, Xk = null !== (ck = null === bk || void 0 === bk ? void 0 : bk.baf2BatUsedPerS) && void 0 !== ck ? ck : 0;
      let xk, Jk = {},
        Nk = "info";
      if (bk)
        if (nk) "charging" === Fk ? (xk = `${DC}batLine_charging`, Jk = {
          time: cQ(Ak, (ak - Kk) / Math.max(.05, null !== zk && void 0 !== zk ? zk : 0))
        }, Nk = "ok") : "draining" === Fk ? (xk = `${DC}batLine_draining`, Jk = {
          time: cQ(Ak, Kk / Math.max(.05, -(null !== zk && void 0 !== zk ? zk : 0)))
        }, Nk = "warn") : xk = "full" === Fk ? `${DC}batLine_full` : Kk <= 0 && Xk > 0 ? `${DC}batLine_empty` : `${DC}batLine_steady`;
        else {
          var vk;
          const kk = wC({
            left: bk.baf2BatNeed.reduce(((kk, Rk) => {
              let [, jk] = Rk;
              return kk + jk
            }), 0),
            bad: bk.baf2BatBad,
            rods: 1,
            canFill: !0 === bk.baf2BatCanFill,
            melted: !1
          });
          xk = kk.key, Jk = {
            count: String(null !== (vk = kk.params.count) && void 0 !== vk ? vk : 0)
          }, Nk = kk.tone
        }
      else xk = `${DC}batLine_steady`;
      const fk = Math.max(tk, Xk, 1);
      return (0, UQ.jsx)(ww.e, {
        close: Uk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, UQ.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, UQ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UQ.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, UQ.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, UQ.jsx)(DY.c, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, UQ.jsxs)("div", {
                children: [(0, UQ.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: Ak(`${DC}batTitle`)
                }), bk && (0, UQ.jsxs)("p", {
                  className: UY()("Baf2RxSubtitle", {
                    good: nk && "charging" === Fk,
                    warn: nk && "draining" === Fk
                  }),
                  children: [dk, "\xd7", lk, "\xd7", Sk, " \xb7 ", Ak(nk ? `${DC}batState_${Fk}` : `${DC}rxSubPlanShort`)]
                })]
              })]
            }), (0, UQ.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [bk && !Bk && (0, UQ.jsx)(VA, {
                kind: "battery",
                cap: nk ? qk : void 0,
                busy: null === Ek || void 0 === Ek ? void 0 : Ek.busy.has("apart"),
                apart: () => {
                  yk.tap("apart", (() => {
                    Ik("apart")
                  }))
                }
              }), (0, UQ.jsx)(Tw.f, {
                onClick: Uk
              })]
            })]
          }), Ek && bk && (0, UQ.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, UQ.jsxs)("div", {
              className: UY()("Baf2RxFlow Baf2BatFlow", {
                Plan: !nk
              }),
              children: [(0, UQ.jsx)(aA, {
                kind: "Power",
                label: Ak(`${DC}batMade`),
                number: nk ? `\u26a1 ${Uc(tk)}/s` : "\u2014",
                note: Ak(`${DC}batMadeNote`),
                share: nk ? tk / fk : void 0,
                onExplain: () => {
                  Dk(`${DC}batWhy_made`)
                }
              }), (0, UQ.jsx)(pA, {
                kind: "Power",
                step: nk ? jC(tk, fk) : 0,
                planned: !nk
              }), (0, UQ.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Dk(`${DC}batWhy_store`)
                },
                children: [(0, UQ.jsx)(zA, {
                  max: 100,
                  bands: [{
                    upTo: nk ? pk : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, UQ.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, UQ.jsx)("b", {
                    className: "Baf2BatStored",
                    children: nk ? Ak(`${DC}batStoredOf`, {
                      amount: Uc(Kk),
                      cap: Uc(bk.baf2BatIslandCap)
                    }) : Ak(`${DC}batWillHold`, {
                      cap: qk
                    })
                  }), (0, UQ.jsx)("span", {
                    children: Ak(`${DC}batAdds`, {
                      cap: qk
                    })
                  }), nk && (0, UQ.jsx)("small", {
                    children: Ak(`${DC}batBreakNote`, {
                      cap: qk
                    })
                  })]
                })]
              }), (0, UQ.jsx)(pA, {
                kind: "Power",
                step: nk ? jC(Xk, fk) : 0,
                planned: !nk
              }), (0, UQ.jsx)(aA, {
                kind: "Power",
                label: Ak(`${DC}batUsed`),
                number: nk ? `\u26a1 ${Uc(Xk)}/s` : "\u2014",
                note: Ak(`${DC}batUsedNote`),
                share: nk ? Xk / fk : void 0,
                onExplain: () => {
                  Dk(`${DC}batWhy_used`)
                }
              })]
            }), (0, UQ.jsx)(HA, {
              text: Ak(xk, Jk),
              tone: Nk,
              explained: Gk
            }), Bk ? (0, UQ.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: Ak(`${DC}rxNotYours`)
            }) : !nk && (0, UQ.jsxs)(UQ.Fragment, {
              children: [(0, UQ.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, UQ.jsx)(PA, {
                  kind: "battery",
                  dims: Ek.dims,
                  cap: bk.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: kk => {
                    yk.resize(kk)
                  }
                }), (0, UQ.jsx)(mA, {
                  on: Ek.guide,
                  label: Ak(`${DC}rxGuide`),
                  toggle: () => {
                    yk.toggleGuide()
                  }
                }), bk.baf2BatCanFill && (0, UQ.jsx)(Tw.j, {
                  disabled: !rc("battery", bk.baf2BatNeed) || Ek.busy.has("fill"),
                  onClick: () => {
                    yk.tap("fill", (() => {
                      Ik("fill")
                    }))
                  },
                  children: Ak(`${DC}rxFill`)
                })]
              }), (0, UQ.jsx)(LC, {
                need: bk.baf2BatNeed,
                kind: "battery",
                explain: Dk
              })]
            })]
          })]
        })
      })
    }
    const BC = "buildAFactory2Game:",
      IC = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function dC(kk, Rk) {
      return kk === XT ? null : Rk ? "#4a4440" : kk < JT ? IC[kk - xT] : kk === JT ? "#3fd0f0" : kk === NT ? "#2c3e4c" : "#55585e"
    }

    function lC(kk) {
      let {
        inner: Rk,
        looks: jk,
        layer: rk,
        setLayer: Yk,
        glow: Qk,
        melted: wk,
        explain: Tk
      } = kk;
      const {
        t: ck
      } = (0, GY.D)(), [yk, Uk, Ak] = Rk, Ck = Math.max(0, Math.min(Uk - 1, rk)), Ek = [];
      for (let Lk = 0; Lk < Ak; Lk++)
        for (let kk = 0; kk < yk; kk++) {
          var Gk;
          const Rk = null !== (Gk = jk[(Ck * Ak + Lk) * yk + kk]) && void 0 !== Gk ? Gk : XT,
            rk = dC(Rk, wk),
            Yk = Rk >= xT && Rk < JT;
          Ek.push(null === rk ? (0, UQ.jsx)("circle", {
            cx: kk + .5,
            cy: Lk + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${kk},${Lk}`) : (0, UQ.jsx)("rect", {
            x: kk + .06,
            y: Lk + .06,
            width: .88,
            height: .88,
            fill: rk,
            opacity: Yk && !wk ? .5 + .5 * Qk : 1,
            onClick: kk => {
              kk.stopPropagation();
              const jk = cC(Rk);
              Tk(jk.key, jk.params)
            }
          }, `${kk},${Lk}`))
        }
      return (0, UQ.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, UQ.jsx)("svg", {
          className: UY()("Baf2RxMapGrid", {
            Melted: wk
          }),
          viewBox: `0 0 ${Math.max(1,yk)} ${Math.max(1,Ak)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": ck(`${BC}rxWhy_core`),
          onClick: () => {
            Tk(`${BC}rxWhy_core`, {})
          },
          children: Ek
        }), Uk > 1 && (0, UQ.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, UQ.jsx)("button", {
            type: "button",
            "aria-label": ck(`${BC}rxLayerDown`),
            disabled: Ck <= 0,
            onClick: () => {
              Yk(Ck - 1)
            },
            children: "\u25bc"
          }), (0, UQ.jsxs)("span", {
            children: [(0, UQ.jsx)("span", {
              className: "HideNarrow",
              children: ck(`${BC}rxLayer`, {
                n: String(Ck + 1),
                of: String(Uk)
              })
            }), (0, UQ.jsx)("span", {
              className: "ShowNarrow",
              children: ck(`${BC}rxLayerShort`, {
                n: String(Ck + 1),
                of: String(Uk)
              })
            })]
          }), (0, UQ.jsx)("button", {
            type: "button",
            "aria-label": ck(`${BC}rxLayerUp`),
            disabled: Ck >= Uk - 1,
            onClick: () => {
              Yk(Ck + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const SC = "buildAFactory2Game:",
      qC = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: KT,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: WT,
        kind: "red"
      }],
      nC = [50, KT, 100];

    function KC(kk) {
      let {
        stats: Rk,
        t: jk,
        explain: rk
      } = kk;
      const Yk = iT(Rk),
        Qk = Math.max(1, Rk.fuelHeat, Rk.cooling, Rk.size),
        wk = [
          ["fuel", `${SC}rxBarRods`, Rk.fuelHeat],
          ["cooling", `${SC}rxBarCooling`, Rk.cooling],
          ["size", `${SC}rxBarSize`, Rk.size]
        ];
      return (0, UQ.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          rk(`${SC}rxWhy_bars`)
        },
        children: [(0, UQ.jsx)("span", {
          className: "Baf2RxMostLine",
          children: jk(`${SC}rxMost`, {
            amount: Uc(Math.min(Rk.fuelHeat, Rk.cooling, Rk.size))
          })
        }), (0, UQ.jsx)("span", {
          className: "Baf2RxMostBars",
          children: wk.map((kk => {
            let [Rk, rk, wk] = kk;
            return (0, UQ.jsxs)("span", {
              className: UY()("Baf2RxMostBar", Rk, {
                Low: Rk === Yk
              }),
              children: [(0, UQ.jsx)("small", {
                children: jk(rk)
              }), (0, UQ.jsx)("i", {
                children: (0, UQ.jsx)("b", {
                  style: {
                    width: 100 * wk / Qk + "%"
                  }
                })
              })]
            }, Rk)
          }))
        })]
      })
    }

    function aC(kk) {
      var Rk;
      let {
        view: jk,
        heat: Yk,
        settle: Qk,
        settleLine: wk,
        settleBad: Tk,
        explain: ck
      } = kk;
      const {
        t: yk
      } = (0, GY.D)(), {
        status: Uk
      } = jk, Ak = Uk.baf2RxAt.join(","), [Ck, Ek] = (0, rk.useState)((() => TC(jk.inner)));
      (0, rk.useEffect)((() => {
        Ek(TC(jk.inner))
      }), [Ak, jk.inner[1]]);
      const Gk = null !== (Rk = jk.plan) && void 0 !== Rk ? Rk : MT(Uk),
        Lk = jk.plan ? jk.plan.powerPerUnit : Uk.baf2RxStats[8],
        Dk = null === Yk ? null : "alarm" === (bk = eT(Uk)) ? "red" : "hot" === bk ? "hot" : "warm" === bk ? "warm" : "cold";
      var bk;
      const Bk = !Uk.baf2RxFormed && function(kk, Rk) {
          return 0 !== (kk.baf2RxFlags & Rk)
        }(Uk, xk),
        Ik = Uk.baf2RxDamage,
        dk = Uk.baf2RxDamageTrend;
      return (0, UQ.jsxs)("div", {
        className: UY()("Baf2RxCore", null !== Dk && void 0 !== Dk ? Dk : "plan"),
        children: [(0, UQ.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, UQ.jsx)(lC, {
            inner: jk.inner,
            looks: jk.looks,
            layer: Ck,
            setLayer: Ek,
            glow: Uk.baf2RxFormed ? Uk.baf2RxThrottle / 100 : 1,
            melted: Bk,
            explain: ck
          }), (0, UQ.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              ck(`${SC}rxWhy_heat`)
            },
            children: [null !== Yk ? (0, UQ.jsxs)(UQ.Fragment, {
              children: [(0, UQ.jsx)("b", {
                children: yk(`${SC}rxHeatPct`, {
                  pct: String(Yk)
                })
              }), (0, UQ.jsx)("span", {
                className: UY()("Baf2RxBand", Dk),
                children: yk(`${SC}rxBand_${Dk}`)
              })]
            }) : (0, UQ.jsx)("b", {
              children: yk(`${SC}rxHeat`)
            }), null !== wk && (0, UQ.jsx)("span", {
              className: UY()("Baf2RxSettle", {
                Bad: Tk
              }),
              children: wk
            }), Ik >= 1 && (0, UQ.jsxs)("span", {
              className: UY()("Baf2RxDamage", dk),
              children: [yk(`${SC}rxDamageLine`, {
                pct: String(Ik)
              }), " \xb7 ", yk(`${SC}rxDamage_${dk}`), (0, UQ.jsx)("i", {
                children: (0, UQ.jsx)("b", {
                  style: {
                    width: `${Math.min(100,Ik)}%`
                  }
                })
              })]
            })]
          }), (0, UQ.jsx)(zA, {
            max: WT,
            bands: qC,
            ticks: nC,
            now: Yk,
            settle: Qk,
            settleTone: Tk ? "bad" : null,
            onExplain: () => {
              ck(`${SC}rxWhy_heat`)
            }
          })]
        }), (0, UQ.jsx)(KC, {
          stats: Gk,
          t: yk,
          explain: ck
        }), Lk > 0 && (0, UQ.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            ck(`${SC}rxWhy_perPellet`)
          },
          children: yk(`${SC}rxPerPellet`, {
            amount: Uc(Lk)
          })
        })]
      })
    }

    function pC(kk, Rk) {
      var jk;
      if (!kk.baf2RxStore) return {
        note: Rk(`${SC}rxUpTo`, {
          amount: Uc(kk.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [rk, Yk] = kk.baf2RxStore, Qk = Yk > 0 ? rk / Yk : 0, wk = String(Math.floor(100 * Qk)), Tk = null !== (jk = kk.baf2RxStoreNetPerS) && void 0 !== jk ? jk : 0, ck = function(kk) {
        var Rk, jk;
        const [rk, Yk] = null !== (Rk = kk.baf2RxStore) && void 0 !== Rk ? Rk : [0, 0], Qk = null !== (jk = kk.baf2RxStoreNetPerS) && void 0 !== jk ? jk : 0;
        return Yk > 0 && rk >= Yk - 1 ? "running" === kk.baf2RxState ? `${hA}rxStoreFull` : `${hA}rxStoreFullOnly` : Qk > .05 ? `${hA}rxStoreLine` : Qk < -.05 ? "running" === kk.baf2RxState ? `${hA}rxStoreUsesMore` : `${hA}rxStoreDraining` : `${hA}rxStorePct`
      }(kk);
      return {
        note: Rk(ck, ck === `${SC}rxStoreLine` ? {
          pct: wk,
          time: cQ(Rk, (Yk - rk) / Tk)
        } : {
          pct: wk
        }),
        share: Qk
      }
    }

    function zC(kk) {
      let {
        view: Rk,
        explain: jk,
        preview: rk
      } = kk;
      const {
        t: Yk
      } = (0, GY.D)(), {
        status: Qk
      } = Rk, wk = HT(oT(...Rk.dims)), Tk = RC(Qk), ck = Math.min(Math.round(Qk.baf2RxFuel), wk.fuel), yk = "running" === Qk.baf2RxState, Uk = yk ? jC(Qk.baf2RxOut, Qk.baf2RxMaxNow) : 0, Ak = function(kk, Rk, jk) {
        const rk = OA(kk),
          Yk = "cryo" === rk.yC,
          Qk = jk ? jk.coolantSecs : rk.pct >= 100 && kk.baf2RxOut >= 1 ? kC(kk, kk.baf2RxThrottle).coolantSecs : null;
        let wk, Tk = !1;
        if (rk.pct < 100) {
          const jk = 1 === rk.makersShort,
            Qk = !Yk && kk.baf2RxCryoOpen ? "OrCryo" : "";
          wk = rk.makersShort > 0 ? Rk(Yk ? `${SC}rxCryoAddMixer${jk?"":"s"}` : `${SC}rxWaterAddCondenser${jk?"":"s"}${Qk}`, {
            count: String(rk.makersShort)
          }) : Rk(`${SC}rxWaterNeeds`, {
            rate: uA(rk.needPerS)
          })
        } else if (null !== Qk) wk = Rk(`${SC}rxWaterRunsOut`, {
          time: cQ(Rk, Qk)
        });
        else if (rk.waterBeside > 0) wk = Rk(`${SC}rxCryoPlusWater`, {
          rate: uA(rk.waterBeside)
        });
        else {
          const kk = function(kk) {
            return kk.inPerS <= 0 ? "rxWaterNoSupply" : kk.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(rk);
          Tk = "rxWaterNoSupply" === kk, wk = Rk(`${SC}${kk}`, {
            amount: Uc(rk.stored)
          })
        }
        return {
          kind: Yk ? "Cryo" : "Water",
          label: Rk(Yk ? `${SC}rxCryo` : `${SC}rxWater`),
          number: `${uA(rk.usePerS)}/s`,
          preview: jk ? `${uA(jk.coolPerS)}/s` : null,
          note: wk,
          tone: "noWater" === kk.baf2RxState ? "danger" : Tk ? "warn" : (ck = rk.pct, yk = Qk, ck < 100 ? "danger" : null === yk ? null : yk < 300 ? "danger" : "warn"),
          share: rk.pct / 100,
          why: Yk ? `${SC}rxWhy_cryo` : `${SC}rxWhy_water`,
          short: rk.pct < 100
        };
        var ck, yk
      }(Qk, Yk, rk), Ck = Yc(Qk, wk.waste, Tk), Ek = pC(Qk, Yk), Gk = kC(Qk, Qk.baf2RxTarget), Lk = yk && Math.abs(Gk.settle - Qk.baf2RxHeat) >= 3, Dk = rk ? rk.pelletsPerMin / 60 : null;
      return (0, UQ.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, UQ.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, UQ.jsx)(aA, {
            kind: "Fuel",
            label: Yk(`${SC}rxFuel`),
            number: String(ck),
            preview: null !== Dk && Dk > 0 && Qk.baf2RxFuel > 0 ? cQ(Yk, Qk.baf2RxFuel / Dk) : null,
            note: Qk.baf2RxFuel <= 0 ? Yk(`${SC}rxFuelEmpty`) : Tk > 0 ? Yk(`${SC}rxFuelLeft`, {
              time: cQ(Yk, Qk.baf2RxFuel / Tk)
            }) : Yk(1 === ck ? `${SC}rxFuelPellet` : `${SC}rxFuelPellets`),
            tone: "noFuel" === Qk.baf2RxState ? "danger" : Qk.baf2RxFuel < 2 ? "warn" : null,
            share: Qk.baf2RxFuel / wk.fuel,
            onExplain: () => {
              jk(`${SC}rxWhy_fuel`)
            }
          }), (0, UQ.jsx)(aA, {
            kind: Ak.kind,
            label: Ak.label,
            number: Ak.number,
            preview: Ak.preview,
            note: Ak.note,
            tone: Ak.tone,
            share: Ak.share,
            onExplain: () => {
              jk(Ak.why)
            }
          })]
        }), (0, UQ.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, UQ.jsx)(pA, {
            kind: "Fuel",
            step: Uk,
            short: "noFuel" === Qk.baf2RxState
          }), (0, UQ.jsx)(pA, {
            kind: Ak.kind,
            step: Uk,
            short: Ak.short || "noWater" === Qk.baf2RxState
          })]
        }), (0, UQ.jsx)(aC, {
          view: Rk,
          heat: Qk.baf2RxHeat,
          settle: Math.min(WT, Gk.settle),
          settleLine: Lk ? Yk(`${SC}rxHeatSettles`, {
            pct: String(Math.round(Gk.settle)),
            time: cQ(Yk, Gk.settleS)
          }) : null,
          settleBad: Gk.settle > 100,
          explain: jk
        }), (0, UQ.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, UQ.jsx)(pA, {
            kind: "Power",
            step: Uk
          }), (0, UQ.jsx)(pA, {
            kind: "Waste",
            step: yk && Qk.baf2RxFuel - Qk.baf2RxPu > 0 ? Uk : 0,
            short: Ck.full
          })]
        }), (0, UQ.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, UQ.jsx)(aA, {
            kind: "Power",
            label: Yk(`${SC}rxPowerOut`),
            number: `\u26a1 ${Uc(Qk.baf2RxOut)}/s`,
            preview: rk ? Uc(rk.out) : null,
            note: Ek.note,
            share: Ek.share,
            onExplain: () => {
              jk(`${SC}rxWhy_power`)
            }
          }), (0, UQ.jsx)(aA, {
            kind: "Waste",
            label: Yk(`${SC}rxWaste`),
            number: `${Math.floor(Qk.baf2RxWaste)}/${wk.waste}`,
            note: Ck.full ? Yk(`${SC}rxWasteFull`) : null !== Ck.fullInS ? Yk(`${SC}rxWasteFullIn`, {
              time: cQ(Yk, Ck.fullInS)
            }) : Yk(`${SC}rxWasteSpent`),
            tone: "wasteFull" === Qk.baf2RxState ? "danger" : Ck.full ? "warn" : null,
            share: Qk.baf2RxWaste / wk.waste,
            onExplain: () => {
              jk(`${SC}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function FC(kk) {
      let {
        view: Rk,
        explain: jk
      } = kk;
      const {
        t: rk
      } = (0, GY.D)(), Yk = Rk.plan;
      if (!Yk) return null;
      const Qk = Yk.fuelHeat <= 0 ? null : Yk.cooling > 0 ? Math.min(WT, 100 * Yk.fuelHeat / Yk.cooling) : WT,
        wk = rk(`${SC}rxPlanAtFull`);
      return (0, UQ.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, UQ.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, UQ.jsx)(aA, {
            kind: "Fuel",
            label: rk(`${SC}rxFuel`),
            number: rk(`${SC}rxPlanPerMin`, {
              amount: Ac(Yk.pelletsPerMin)
            }),
            note: rk(`${SC}rxPlanPellets`),
            onExplain: () => {
              jk(`${SC}rxWhy_fuel`)
            }
          }), (0, UQ.jsx)(aA, {
            kind: "Water",
            label: rk(`${SC}rxWater`),
            number: `${uA(Yk.waterPerS)}/s`,
            note: Rk.status.baf2RxCryoOpen && Yk.waterPerS > 0 ? rk(`${SC}rxPlanOrCryo`, {
              rate: uA(mT(Yk, wR.f) * wR.n)
            }) : wk,
            onExplain: () => {
              jk(`${SC}rxWhy_water`)
            }
          })]
        }), (0, UQ.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, UQ.jsx)(pA, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, UQ.jsx)(pA, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, UQ.jsx)(aC, {
          view: Rk,
          heat: null,
          settle: Qk,
          settleLine: null === Qk ? null : rk(`${SC}rxPlanHeat`, {
            pct: String(Math.round(Qk))
          }),
          settleBad: null !== Qk && Qk > 100,
          explain: jk
        }), (0, UQ.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, UQ.jsx)(pA, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, UQ.jsx)(pA, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, UQ.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, UQ.jsx)(aA, {
            kind: "Power",
            label: rk(`${SC}rxPowerOut`),
            number: `\u26a1 ${Uc(Yk.max)}/s`,
            note: wk,
            onExplain: () => {
              jk(`${SC}rxWhy_power`)
            }
          }), (0, UQ.jsx)(aA, {
            kind: "Waste",
            label: rk(`${SC}rxWaste`),
            number: rk(`${SC}rxPlanPerMin`, {
              amount: Ac(Yk.pelletsPerMin)
            }),
            note: rk(`${SC}rxWasteSpent`),
            onExplain: () => {
              jk(`${SC}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const HC = "buildAFactory2Game:";

    function ZC(kk, Rk) {
      return 0 !== (kk.baf2RxFlags & Rk)
    }

    function oC(kk) {
      var Rk, jk;
      let {
        store: Yk,
        close: Qk
      } = kk;
      const {
        t: wk
      } = (0, GY.D)(), Tk = iA(Yk), {
        explained: ck,
        hinting: yk,
        explain: Uk,
        explainOnce: Ak
      } = FA("baf2RxExplained"), Ck = (0, rk.useCallback)(((kk, Rk) => {
        Uk(wk(kk, Rk))
      }), [Uk, wk]), Ek = (0, rk.useCallback)(((kk, Rk) => {
        Ak(kk, wk(kk, Rk))
      }), [Ak, wk]), [Gk, Lk] = (0, rk.useState)(!1), [Dk, bk] = (0, rk.useState)(!1), Bk = null === Tk || void 0 === Tk ? void 0 : Tk.status, Ik = null === Bk || void 0 === Bk ? void 0 : Bk.baf2RxAt.join(","), dk = !0 === (null === Bk || void 0 === Bk ? void 0 : Bk.baf2RxFormed);
      (0, rk.useEffect)((() => {
        bk(!1), Lk(!1)
      }), [Ik, dk]), (0, rk.useEffect)((() => () => {
        Yk.closed()
      }), [Yk]);
      const lk = void 0 !== Bk && ZC(Bk, vk),
        Sk = Bk ? dk ? eT(Bk) : null !== Tk && void 0 !== Tk && Tk.plan ? function(kk, Rk) {
          if (kk <= 0) return "off";
          if (Rk <= 0) return "alarm";
          const jk = 100 * kk / Rk;
          return jk < 50 ? "calm" : jk < VT ? "warm" : jk <= 100 ? "hot" : "alarm"
        }(Tk.plan.fuelHeat, Tk.plan.cooling) : "off" : "off",
        qk = Bk ? OT(Bk) : null,
        nk = Tk ? dk ? QC(Tk.status) : function(kk) {
          var Rk, jk;
          const {
            status: rk
          } = kk;
          return wC({
            left: rk.baf2RxNeed.reduce(((kk, Rk) => {
              let [, jk] = Rk;
              return kk + jk
            }), 0),
            bad: rk.baf2RxBad,
            rods: null !== (Rk = null === (jk = kk.plan) || void 0 === jk ? void 0 : jk.rods) && void 0 !== Rk ? Rk : 0,
            canFill: ZC(rk, Jk),
            melted: ZC(rk, xk),
            idle: kk.looks.reduce(((kk, Rk) => kk + (Rk === NT ? 1 : 0)), 0)
          })
        }(Tk) : null,
        Kk = yk && null !== nk && ("ok" === nk.tone || "info" === nk.tone),
        ak = Bk ? function(kk) {
          const Rk = 0 !== (kk.baf2RxFlags & tk),
            jk = kk.baf2RxHeat < pT;
          return 0 !== (kk.baf2RxFlags & xk) || jk && (Rk || !kk.baf2RxFormed) ? null : kk.baf2RxFormed && !Rk ? {
            key: `${gT}rxApartScram`,
            params: {}
          } : {
            key: `${gT}rxApartCooling`,
            params: {
              pct: String(pT)
            }
          }
        }(Bk) : null,
        [pk, zk, Fk] = null !== (Rk = null === Tk || void 0 === Tk ? void 0 : Tk.dims) && void 0 !== Rk ? Rk : [0, 0, 0],
        Hk = `${pk}\xd7${zk}\xd7${Fk}`;
      return (0, UQ.jsx)(ww.e, {
        close: Qk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, UQ.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, UQ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UQ.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, UQ.jsx)(sA, {
                mood: Sk
              }), (0, UQ.jsxs)("div", {
                children: [(0, UQ.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: wk(`${HC}rxTitle`)
                }), Tk && (0, UQ.jsxs)("p", {
                  className: UY()("Baf2RxSubtitle", dk && (null === qk || void 0 === qk ? void 0 : qk.tone)),
                  children: [dk && !lk ? (0, UQ.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": wk(`${HC}rxChangeSize`),
                    onClick: () => {
                      if (!Bk) return;
                      const kk = ZC(Bk, tk);
                      var Rk;
                      (Rk = {
                        scram: kk,
                        heat: Bk.baf2RxHeat
                      }).scram && Rk.heat < pT ? Lk(!0) : Ck(kk ? `${HC}rxResizeCooling` : `${HC}rxResizeHot`, {
                        pct: String(pT)
                      })
                    },
                    children: [Hk, " \u270e"]
                  }) : Hk, " \xb7 ", wk(dk ? null !== (jk = null === qk || void 0 === qk ? void 0 : qk.label) && void 0 !== jk ? jk : `${HC}rxState_running` : `${HC}rxSubPlanShort`)]
                })]
              })]
            }), (0, UQ.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Tk && !lk && (0, UQ.jsx)(VA, {
                kind: "reactor",
                busy: Tk.busy.has("apart"),
                whyNot: ak ? () => {
                  Ck(ak.key, ak.params)
                } : null,
                apart: () => {
                  Yk.tap("apart", (() => {
                    Yk.send("apart")
                  }))
                }
              }), (0, UQ.jsx)(Tw.f, {
                onClick: Qk
              })]
            })]
          }), Tk && nk && (0, UQ.jsxs)("div", {
            className: "Baf2RxBody",
            children: [dk ? (0, UQ.jsx)(zC, {
              view: Tk,
              explain: Ck,
              preview: MA(Tk.status)
            }) : (0, UQ.jsx)(FC, {
              view: Tk,
              explain: Ck
            }), (0, UQ.jsx)(HA, {
              text: Kk ? `${rC(wk,nk)} ${wk(`${HC}rxTapHint`)}` : rC(wk, nk),
              tone: nk.tone,
              explained: ck
            }), lk ? (0, UQ.jsxs)(UQ.Fragment, {
              children: [(0, UQ.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: wk(`${HC}rxNotYours`)
              }), (0, UQ.jsx)(JA, {
                status: Tk.status,
                store: Yk,
                readOnly: !0
              })]
            }) : dk && !Dk ? (0, UQ.jsxs)(UQ.Fragment, {
              children: [(0, UQ.jsx)(EC, {
                view: Tk,
                store: Yk,
                explain: Ck,
                explainOnce: Ek
              }), void 0 !== Tk.status.baf2RxLayout && tA(Tk.status) && (0, UQ.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, UQ.jsx)(JA, {
                  status: Tk.status,
                  store: Yk,
                  readOnly: !1,
                  bare: !0
                }), (0, UQ.jsx)(xA, {
                  status: Tk.status,
                  store: Yk,
                  busy: Tk.busy.has("fill")
                })]
              })]
            }) : (0, UQ.jsxs)(UQ.Fragment, {
              children: [(0, UQ.jsx)(GC, {
                view: Tk,
                store: Yk,
                keepSize: dk ? () => {
                  bk(!1)
                } : void 0
              }), Rc(Tk.dims, Tk.status.baf2RxDims) && (0, UQ.jsx)(LC, {
                need: Tk.status.baf2RxNeed,
                explain: Ck
              }), (0, UQ.jsx)(JA, {
                status: Tk.status,
                store: Yk,
                readOnly: !1
              })]
            }), Gk && (0, UQ.jsx)(fA, {
              id: "baf2ResizeTitle",
              title: `${HC}rxResizeConfirmTitle`,
              body: `${HC}rxResizeConfirmBody`,
              yes: `${HC}rxChangeSize`,
              cancel: () => {
                Lk(!1)
              },
              confirm: () => {
                Lk(!1), bk(!0)
              }
            })]
          })]
        })
      })
    }
    class tC {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(kk) {
        this.view = kk;
        for (const Rk of this.listeners) Rk()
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

    function XC(kk) {
      let {
        requests: Rk,
        store: jk,
        power: Yk,
        water: Qk,
        reactor: wk,
        battery: Tk,
        collider: ck,
        terminal: yk,
        quests: Uk,
        tutorial: Ak,
        close: Ck,
        leave: Ek,
        askIslands: Gk,
        showCore: Lk,
        openSocial: Dk
      } = kk;
      const {
        userContext: bk
      } = (0, GT.d)(), Bk = ET.featureFlags.useSocialFeatures && bk.isLoggedIn(), [Ik, dk] = (0, rk.useState)((() => jk.get()));
      (0, rk.useEffect)((() => jk.subscribe((() => {
        dk(jk.get())
      }))), [jk]);
      const lk = "islands" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind) ? Ik.backToCore : void 0;
      return (0, UQ.jsxs)(ew, {
        requests: Rk,
        children: ["core" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind) && (0, UQ.jsx)(mU, {
          view: Ik.core,
          close: Ck,
          askIslands: Gk
        }), "dropMap" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind) && (0, UQ.jsx)(WU, {
          message: Ik.dropMap,
          quests: Uk,
          close: Ck,
          leave: Ek
        }), "islands" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind) && (0, UQ.jsx)(GA, {
          message: Ik.islands,
          arrivedAtMs: Ik.arrivedAtMs,
          close: lk ? () => {
            Lk(lk)
          } : Ck,
          leave: Ek,
          openSocial: Bk ? Dk : null
        }), "quests" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind) && (0, UQ.jsx)(AU, {
          store: Uk,
          tutorial: Ak,
          close: Ck
        }), "transfer" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind) && (0, UQ.jsx)(oy, {
          message: Ik.transfer,
          arrivedAtMs: Ik.arrivedAtMs,
          close: Ck,
          leave: Ek
        }), "power" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind) && (0, UQ.jsx)(Dw, {
          store: Yk,
          close: Ck
        }), "water" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind) && (0, UQ.jsx)(gw, {
          store: Qk,
          close: Ck
        }), "reactor" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind) && (0, UQ.jsx)(oC, {
          store: wk,
          close: Ck
        }), "battery" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind) && (0, UQ.jsx)(bC, {
          store: Tk,
          close: Ck
        }), "collider" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind) && (0, UQ.jsx)(gc, {
          store: ck,
          close: Ck
        }), "terminal" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind) && (0, UQ.jsx)(KA, {
          store: yk,
          close: Ck,
          send: kk => {
            Rk.send(TR, kk)
          }
        })]
      })
    }
    var xC = jk(66342);

    function JC(kk, Rk) {
      return kk.distSq - Rk.distSq
    }
    class NC {
      constructor() {
        this.list = [], this.pool = []
      }
      add(kk, Rk, jk, rk) {
        let Yk = this.pool[this.list.length];
        Yk || (Yk = {
          x: 0,
          y: 0,
          distSq: 0,
          element: Rk,
          liftRem: jk,
          dot: rk
        }, this.pool.push(Yk)), Yk.x = kk.x, Yk.y = kk.y, Yk.distSq = kk.distSq, Yk.element = Rk, Yk.liftRem = jk, Yk.dot = rk, this.list.push(Yk)
      }
    }
    class vC {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = kk, this.sizes = new WeakMap, this.observer = new ResizeObserver((kk => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const Rk of kk) {
            const kk = Rk.borderBoxSize[0];
            "dot" !== Rk.target.dataset.crowded && 0 !== kk.inlineSize && 0 !== kk.blockSize && this.sizes.set(Rk.target, {
              width: kk.inlineSize,
              height: kk.blockSize
            })
          }
        })), this.remPx = 16, this.DA = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.zB = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.zB)
      }
      observe(kk) {
        this.observer.observe(kk)
      }
      unobserve(kk) {
        this.observer.unobserve(kk)
      }
      run(kk) {
        const Rk = kk.list;
        Rk.sort(JC);
        const jk = this.pxPerVw,
          rk = this.pxPerVh;
        this.DA.length = 0, this.hud && this.DA.push(...this.hud.boxes(performance.now()));
        for (const Qk of Rk) {
          var Yk;
          const kk = this.sizes.get(Qk.element);
          let Rk = "no";
          if (kk && kk.width > 0) {
            const Yk = Qk.x * jk,
              wk = Qk.y * rk - Qk.liftRem * this.remPx;
            this.fit(Yk, wk, kk.width, kk.height) || (Rk = Qk.dot && this.fit(Yk, wk, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (Yk = Qk.element.dataset.crowded) && void 0 !== Yk ? Yk : "no") !== Rk && ("no" === Rk ? delete Qk.element.dataset.crowded : Qk.element.dataset.crowded = Rk), "hidden" !== Rk && (0, xC.c)(Qk.element, Qk.x, Qk.y)
        }
        Rk.length = 0
      }
      fit(kk, Rk, jk, rk) {
        const Yk = kk - jk / 2,
          Qk = kk + jk / 2,
          wk = Rk - rk,
          Tk = this.DA;
        for (let ck = 0; ck < Tk.length; ck += 4)
          if (Yk < Tk[ck + 1] - 2 && Qk > Tk[ck] + 2 && wk < Tk[ck + 3] - 2 && Rk > Tk[ck + 2] + 2) return !1;
        return Tk.push(Yk, Qk, wk, Rk), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.zB)
      }
    }
    const fC = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class iC {
      constructor() {
        this.cards = fC.map((kk => document.getElementsByClassName(kk))), this.watched = fC.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(kk) {
        kk - this.refreshedAt > 1e3 && (this.refreshedAt = kk, this.stale = !0);
        for (let jk = 0; jk < this.cards.length; jk++) {
          var Rk;
          const kk = null !== (Rk = this.cards[jk][0]) && void 0 !== Rk ? Rk : null;
          kk !== this.watched[jk] && this.watch(jk, kk)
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
        for (const Rk of this.watched) {
          if (!Rk || Rk.closest(".NoRoom")) continue;
          const jk = Rk.getBoundingClientRect();
          let rk = jk.top,
            Yk = jk.bottom;
          if (Rk === this.watched[0] && this.hud) {
            const kk = this.hud.getBoundingClientRect();
            rk = Math.max(rk, kk.top), Yk = Math.min(Yk, kk.bottom)
          }
          jk.width > 0 && Yk > rk && kk.push(jk.left, jk.right, rk, Yk)
        }
      }
      watch(kk, Rk) {
        const jk = this.watched[kk];
        var rk, Yk;
        (jk && this.sizes.unobserve(jk), this.watched[kk] = Rk, this.stale = !0, Rk && this.sizes.observe(Rk), 0 === kk) && (null === (rk = this.hud) || void 0 === rk || rk.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Yk = null === Rk || void 0 === Rk ? void 0 : Rk.closest(".Baf2QuestHud")) && void 0 !== Yk ? Yk : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var VC = jk(66345);
    class sC {
      constructor(kk) {
        this.onElement = kk, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(kk) {
        const Rk = [];
        for (let jk = 0; jk + 4 < kk.length; jk += 5) {
          const rk = [kk[jk], kk[jk + 1], kk[jk + 2]];
          Rk.push({
            key: rk.join(","),
            pos: rk,
            status: Pr[kk[jk + 3]],
            kind: BR[kk[jk + 4]]
          })
        }
        this.markers = Rk, this.keys = new Set(Rk.map((kk => {
          let {
            key: Rk
          } = kk;
          return Rk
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
        let Rk = this.refs.get(kk);
        return Rk || (Rk = Rk => {
          const jk = this.elements.get(kk);
          var rk, Yk;
          jk && (null === (rk = this.onElement) || void 0 === rk || rk.call(this, jk, !1));
          Rk ? (this.elements.set(kk, Rk), null === (Yk = this.onElement) || void 0 === Yk || Yk.call(this, Rk, !0)) : (this.elements.delete(kk), this.refs.delete(kk))
        }, this.refs.set(kk, Rk)), Rk
      }
      onAfterRender(kk, Rk, jk) {
        for (const rk of this.markers) {
          const Yk = this.elements.get(rk.key);
          if (!Yk) continue;
          const Qk = (0, VC.e)(Yk, kk, Rk, rk.pos, 1.05, 24);
          Qk && jk.add(Qk, Yk, .45, !0)
        }
      }
      notify() {
        for (const kk of this.listeners) kk()
      }
    }
    const uC = {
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
    const PC = (0, rk.memo)((function(kk) {
        let {
          status: Rk,
          kind: jk,
          bindRef: rk
        } = kk;
        const {
          t: Yk
        } = (0, GY.D)(), Qk = function(kk, Rk) {
          var jk;
          if ("noFuel" === kk) {
            var rk, Yk;
            const kk = null === (rk = nR[Rk]) || void 0 === rk || null === (Yk = rk.fuels) || void 0 === Yk ? void 0 : Yk.find((kk => hR.includes(kk)));
            return null !== kk && void 0 !== kk ? kk : uC.noFuel
          }
          return void 0 !== (null === (jk = nR[Rk]) || void 0 === jk ? void 0 : jk.cryoMade) ? "noOutlet" === kk ? "Fluid Pipe" : "noInput" === kk ? "Biomass" : uC[kk] : uC[kk]
        }(Rk, jk);
        return (0, UQ.jsxs)("div", {
          className: UY()("Baf2StallMarker", Rk),
          ref: rk,
          hidden: !0,
          children: [Qk && (0, UQ.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, UQ.jsx)(DY.c, {
              itemName: Qk,
              amount: 0
            })
          }), (0, UQ.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === Rk ? "?" : "!"
          }), (0, UQ.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: Yk(`buildAFactory2Game:stallTag_${Rk}`)
          })]
        })
      })),
      mC = (0, rk.memo)((function(kk) {
        let {
          controller: Rk
        } = kk;
        const [jk, Yk] = (0, rk.useState)((() => Rk.get()));
        return (0, rk.useEffect)((() => (Yk(Rk.get()), Rk.subscribe((() => {
          Yk(Rk.get())
        })))), [Rk]), (0, UQ.jsx)("div", {
          className: "Baf2StallMarkers",
          children: jk.map((kk => (0, UQ.jsx)(PC, {
            status: kk.status,
            kind: kk.kind,
            bindRef: Rk.bind(kk.key)
          }, kk.key)))
        })
      })),
      hC = wj.m + 150;
    class gC {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(kk, Rk) {
        const jk = Rk - kk;
        null === this.offset || jk < this.offset ? this.offset = jk : this.offset = Math.min(jk, this.offset + .02 * (Rk - this.sampledAt)), this.sampledAt = Rk
      }
      toLocal(kk) {
        var Rk;
        return kk + (null !== (Rk = this.offset) && void 0 !== Rk ? Rk : 0) + hC
      }
    }
    var eC = jk(66349);
    const WC = 15 * Math.PI / 180,
      OC = Math.SQRT2,
      MC = [4, 2];

    function kE(kk, Rk) {
      const jk = [1 / 0, 1 / 0, 1 / 0],
        rk = [-1 / 0, -1 / 0, -1 / 0];
      for (const ck of kk)
        for (let kk = 0; kk < 3; kk++) jk[kk] = Math.min(jk[kk], ck[kk]), rk[kk] = Math.max(rk[kk], ck[kk]);
      const Yk = (jk[0] + rk[0]) / 2,
        Qk = (jk[1] + rk[1]) / 2,
        wk = (jk[2] + rk[2]) / 2;
      let Tk = 0;
      for (const ck of kk) Tk = Math.max(Tk, Math.hypot(ck[0] - Yk, ck[1] - Qk, ck[2] - wk));
      return {
        x: Yk,
        y: Qk,
        z: wk,
        r: Tk + Rk
      }
    }

    function RE(kk, Rk, jk) {
      const rk = Rk.x - kk.x,
        Yk = Rk.y - kk.y,
        Qk = Rk.z - kk.z,
        wk = Math.sqrt(rk * rk + Yk * Yk + Qk * Qk);
      if (wk <= Rk.r + 8) return 1;
      const Tk = Rk.r / wk,
        ck = Math.sqrt(1 - Tk * Tk),
        yk = ck < -kk.cosHalf,
        Uk = (rk * kk.dx + Yk * kk.dy + Qk * kk.dz) / wk;
      if (!yk && Uk < kk.cosHalf * ck - kk.sinHalf * Tk) return 0;
      const Ak = jk * OC * kk.frameMs * kk.pxPerBlock / (wk - Rk.r);
      for (let Ck = 0; Ck < MC.length; Ck++)
        if (Ak * MC[Ck] <= 1) return MC[Ck];
      return 1
    }

    function jE(kk, Rk) {
      return {
        name: kk,
        at: Rk,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const rE = [0, 0, 0];

    function YE(kk, Rk, jk) {
      let [, rk, Yk, Qk, wk, Tk] = Rk;
      const ck = wj.h * (null !== wk && void 0 !== wk ? wk : 1),
        yk = [];
      for (let Ek = 0; Ek < rk.length; Ek += 3) yk.push([rk[Ek] + .5, rk[Ek + 1] + .65, rk[Ek + 2] + .5]);
      const Uk = [];
      for (let Ek = 0; Ek < yk.length - 1; Ek++) {
        const [kk, Rk] = [yk[Ek], yk[Ek + 1]];
        Uk.push([(kk[0] + Rk[0]) / 2, (kk[1] + Rk[1]) / 2, (kk[2] + Rk[2]) / 2])
      }
      const Ak = yk.slice(1, -1),
        Ck = new Uint8Array(Ak.length);
      for (const Ek of null !== Tk && void 0 !== Tk ? Tk : []) Ck[Ek >> 1] |= 1 & Ek ? 2 : 1;
      return {
        island: kk,
        length: Ak.length,
        loop: Qk,
        cellsPerMs: ck,
        edges: Uk,
        EE: Ak,
        bounds: kE([...Uk, ...Ak], .3),
        changed: !0,
        culled: !1,
        hide: Ck,
        items: Yk.map((kk => {
          let [Rk, rk] = kk;
          return jE(Rk, (0, wj.B)(Rk, rk, jk, ck).at)
        }))
      }
    }

    function QE(kk, Rk) {
      const {
        items: jk
      } = kk;
      if (0 === jk.length) return;
      const rk = kk.length / kk.cellsPerMs,
        Yk = Math.floor((Rk - jk[0].at) / rk) - 1;
      if (Yk > 0)
        for (const Qk of jk) Qk.at += Yk * rk
    }

    function wE(kk, Rk) {
      const jk = Math.min(Math.floor(Rk), kk.length - 1),
        rk = kk.hide[jk];
      return 0 !== rk && 0 !== (rk & (Rk - jk < .5 ? 1 : 2))
    }

    function TE(kk, Rk) {
      const jk = Math.min(Math.floor(Rk), kk.length - 1),
        rk = Rk - jk,
        Yk = rk < .5,
        Qk = Yk ? kk.edges[jk] : kk.EE[jk],
        wk = Yk ? kk.EE[jk] : kk.edges[jk + 1],
        Tk = Yk ? 2 * rk : 2 * rk - 1;
      rE[0] = Qk[0] + (wk[0] - Qk[0]) * Tk, rE[1] = Qk[1] + (wk[1] - Qk[1]) * Tk, rE[2] = Qk[2] + (wk[2] - Qk[2]) * Tk
    }
    const cE = Math.PI / 4;
    class yE {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new gC, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.zB = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(kk) {
        const Rk = performance.now();
        this.clock.sample(kk.baf2BeltLinesAt, Rk), this.queue(kk.baf2BeltLinesAt, kk, 0, null, null, 0), this.applyDue(Rk)
      }
      onMoves(kk) {
        const Rk = performance.now(),
          jk = kk.baf2BeltMovesAt;
        this.clock.sample(jk, Rk);
        for (const [rk, Yk, Qk, wk] of kk.baf2BeltMoveList) null === Yk ? this.queue(jk - Qk, null, rk, null, null, null !== wk && void 0 !== wk ? wk : 0) : this.queue(jk - Qk, null, rk, Yk, null !== wk && void 0 !== wk ? wk : null, 0);
        this.applyDue(Rk)
      }
      start(kk) {
        this.pool = new eC.b(kk, {
          scale: .3,
          yaw: cE
        }, 64), this.zB(), window.addEventListener("resize", this.zB)
      }
      onAfterRender(kk) {
        const {
          pool: Rk
        } = this;
        if (!Rk) return;
        const jk = performance.now(),
          rk = jk - this.lastRenderAt;
        this.lastRenderAt = jk, rk < 100 && (this.frameMs += .1 * (rk - this.frameMs));
        const Yk = jk + this.frameMs;
        this.applyDue(Yk);
        const Qk = kk.cameraPosition,
          wk = Rk.follow(Qk);
        this.setView(kk, Qk);
        const Tk = this.frame++;
        for (let ck = 0; ck < this.shown.length; ck++) {
          const kk = this.shown[ck],
            jk = RE(this.view, kk.bounds, kk.cellsPerMs),
            rk = kk.culled && 0 !== jk;
          if (kk.culled = 0 === jk, !wk && !kk.changed && !rk && (0 === jk || (Tk + ck) % jk !== 0)) continue;
          kk.changed = !1, kk.loop && (QE(kk, Yk), (0, wj.x)(kk.items, kk.length, Yk, kk.cellsPerMs));
          let Qk = kk.length;
          for (let Tk = 0; Tk < kk.items.length; Tk++) {
            const jk = kk.items[Tk],
              rk = (0, wj.D)(jk.at, Qk, Yk, kk.cellsPerMs);
            if (Qk = rk - wj.q, wE(kk, rk)) {
              null === jk.kind || jk.hidden || (jk.kind.hide(jk.slot), jk.hidden = !0);
              continue
            }
            let ck = jk.kind;
            if (null === ck) {
              if (ck = Rk.kindOf(jk.name), null === ck) continue;
              jk.kind = ck, jk.slot = ck.take(), jk.hidden = !0, jk.drawn = NaN
            } else if (rk === jk.drawn && !jk.hidden && !wk) continue;
            TE(kk, rk), ck.write(jk.slot, rE[0], rE[1], rE[2]), jk.hidden = !1, jk.drawn = rk
          }
        }
        Rk.commit()
      }
      dispose() {
        var kk;
        window.removeEventListener("resize", this.zB), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (kk = this.pool) || void 0 === kk || kk.dispose(), this.pool = null
      }
      setView(kk, Rk) {
        const {
          cameraDir: jk,
          lastDir: rk
        } = this, Yk = kk.cameraDirection;
        for (let Uk = 0; Uk < 3; Uk++) rk[Uk] = jk[Uk], jk[Uk] = Yk[Uk];
        const Qk = jk[0] * rk[0] + jk[1] * rk[1] + jk[2] * rk[2],
          wk = Number.isNaN(Qk) ? 0 : Math.acos(Math.min(1, Math.max(-1, Qk))),
          {
            width: Tk,
            height: ck
          } = this,
          yk = kk.tanHalfFovX;
        ! function(kk, Rk, jk, rk, Yk, Qk, wk) {
          let Tk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          kk.x = Rk[0], kk.y = Rk[1], kk.z = Rk[2], kk.dx = jk[0], kk.dy = jk[1], kk.dz = jk[2];
          const ck = Math.min(Math.PI, Math.atan(Math.sqrt(rk * rk + Yk * Yk)) + WC + Tk);
          kk.cosHalf = Math.cos(ck), kk.sinHalf = Math.sin(ck), kk.pxPerBlock = Qk / (2 * Yk), kk.frameMs = wk
        }(this.view, Rk, jk, yk, yk * ck / Tk, ck * window.devicePixelRatio, this.frameMs, wk)
      }
      queue(kk, Rk, jk, rk, Yk, Qk) {
        const wk = Math.max(this.clock.toLocal(kk), this.lastPendingAt);
        this.lastPendingAt = wk, this.pending.push({
          at: wk,
          lines: Rk,
          line: jk,
          name: rk,
          pos: Yk,
          idx: Qk
        })
      }
      applyDue(kk) {
        const {
          pending: Rk
        } = this;
        for (; this.pendingHead < Rk.length && Rk[this.pendingHead].at <= kk;) {
          const kk = Rk[this.pendingHead++];
          if (kk.lines) this.applyLines(kk.lines, kk.at), kk.lines = null;
          else {
            const Rk = this.lines.get(kk.line);
            Rk && this.applyMove(Rk, kk, kk.at)
          }
        }
        this.pendingHead === Rk.length ? (Rk.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Rk.length && (Rk.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(kk, Rk) {
        this.clearIsland(kk.baf2BeltIsland);
        for (const jk of kk.baf2BeltLineList) this.lines.set(jk[0], YE(kk.baf2BeltIsland, jk, Rk));
        this.shown = [...this.lines.values()]
      }
      applyMove(kk, Rk, jk) {
        let {
          name: rk,
          pos: Yk,
          idx: Qk
        } = Rk;
        kk.changed = !0, kk.loop && (QE(kk, jk), (0, wj.x)(kk.items, kk.length, jk, kk.cellsPerMs)), null !== rk && null !== Yk ? (0, wj.y)(kk.items, kk.length, jE(rk, jk), Yk, jk, kk.cellsPerMs) : null !== rk ? kk.items.push(jE(rk, jk)) : kk.items.length > Qk && this.release((0, wj.H)(kk.items, kk.length, jk, kk.cellsPerMs, Qk))
      }
      clearIsland(kk) {
        for (const [Rk, jk] of this.lines)
          if (jk.island === kk) {
            for (const kk of jk.items) this.release(kk);
            this.lines.delete(Rk)
          }
      }
      release(kk) {
        null !== kk.kind && (kk.kind.release(kk.slot), kk.kind = null, kk.slot = -1, kk.hidden = !0, kk.drawn = NaN)
      }
    }
    var UE = jk(42236),
      AE = jk(66356);

    function CE(kk) {
      let {
        depth: Rk,
        store: jk,
        t: Yk
      } = kk;
      const Qk = function(kk) {
        const [Rk, jk] = (0, rk.useState)(kk.lastPlayerY());
        return (0, ty.e)(nY, jk), (0, rk.useEffect)((() => {
          jk(kk.lastPlayerY())
        }), [kk]), Rk
      }(jk);
      if (null === Qk) return null;
      const [wk, Tk] = Rk, ck = Qk > wk ? wk : null !== Tk && Qk < Tk ? Tk : null, yk = {
        y: TQ(Qk),
        target: null === ck ? "" : TQ(ck)
      };
      return (0, UQ.jsx)("span", {
        className: UY()("Baf2QuestDepth", {
          Reached: null === ck
        }),
        children: Yk(`${Ny}${null===ck?"questDepthReached":"questDepth"}`, yk)
      })
    }

    function EE(kk) {
      let {
        also: Rk,
        view: jk,
        t: rk
      } = kk;
      return (0, UQ.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, UQ.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, UQ.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, UQ.jsx)("strong", {
            children: rk(`${Ny}questAlsoDownHere`)
          }), (0, UQ.jsx)("span", {
            className: "Baf2QuestChips",
            children: Rk.map((kk => {
              let [Rk, Yk, Qk, wk] = kk;
              return (0, UQ.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": rk(`${Ny}questAlsoItem`, {
                  item: fy(rk, jk.itemNames[Rk], Rk),
                  have: String(Yk),
                  need: String(Qk)
                }),
                children: [(0, UQ.jsx)(sy, {
                  item: Rk
                }), (0, UQ.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${Yk}/${Qk}`
                }), null !== wk && (0, UQ.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: rk(`${Ny}questAlsoDepth`, {
                    y: TQ(wk)
                  })
                })]
              }, Rk)
            }))
          })]
        })]
      })
    }

    function GE(kk) {
      const Rk = kk.firstElementChild,
        jk = Rk ? Rk.scrollHeight - Rk.clientHeight : 0;
      return kk.getBoundingClientRect().height + Math.max(0, jk)
    }

    function LE(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (Rk.every((Rk => Rk.bottom <= kk))) return kk;
      let rk = 0;
      for (const {
          bottom: Yk
        }
        of Rk) {
        if (Yk > kk + jk || Yk <= rk) continue;
        Rk.some((kk => kk.top < Yk - .5 && kk.bottom > Yk + .5)) || (rk = Yk)
      }
      return rk > 0 ? rk : kk
    }

    function DE(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
      const jk = kk.getBoundingClientRect().top,
        rk = [],
        Yk = document.createTreeWalker(Rk, NodeFilter.SHOW_TEXT),
        Qk = document.createRange(),
        wk = kk => {
          kk.height > 0 && rk.push({
            top: kk.top - jk,
            bottom: kk.bottom - jk
          })
        };
      for (let yk = Yk.nextNode(); yk; yk = Yk.nextNode()) {
        var Tk, ck;
        if (null !== (Tk = yk.textContent) && void 0 !== Tk && Tk.trim() && (null === (ck = yk.parentElement) || void 0 === ck || !ck.closest(".Baf2QuestStepMark"))) {
          Qk.selectNodeContents(yk);
          for (const kk of Qk.getClientRects()) wk(kk)
        }
      }
      for (const yk of Rk.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) wk(yk.getBoundingClientRect());
      return rk
    }
    var bE = jk(6423);

    function BE(kk) {
      let {
        expanded: Rk,
        inventoryOpen: jk,
        children: Yk
      } = kk;
      const Qk = (0, rk.useRef)(null);
      return (0, rk.useEffect)((() => {
        const kk = Qk.current,
          rk = null === kk || void 0 === kk ? void 0 : kk.closest(".RightElements"),
          Yk = null === kk || void 0 === kk ? void 0 : kk.firstElementChild;
        if (!kk || !rk || !Yk) return;
        return (0, AE.b)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [rk, Yk], (() => {
          const Qk = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === Qk.length) return;
          const wk = Math.max(...Qk.map((kk => kk.getBoundingClientRect().bottom))),
            Tk = rk.getBoundingClientRect(),
            ck = jk ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (ck) {
            const Rk = parseFloat(getComputedStyle(Yk).marginLeft) + parseFloat(getComputedStyle(Yk).marginRight),
              jk = Tk.right - ck.getBoundingClientRect().right - 8 - Rk;
            kk.style.setProperty("--baf2-quest-room", `${jk}px`), kk.classList.toggle("NoRoom", jk < 150)
          } else kk.style.removeProperty("--baf2-quest-room"), kk.classList.remove("NoRoom");
          const yk = wk - Tk.top + 8,
            Uk = function(kk, Rk, jk) {
              const rk = Rk.getBoundingClientRect(),
                Yk = kk.getBoundingClientRect(),
                Qk = (0, bE.m)(Yk.left, Yk.right, rk.top + jk);
              if (null !== Qk && Qk < rk.bottom) return Qk - rk.top;
              return rk.height - (parseFloat(getComputedStyle(Rk).paddingBottom) || 0)
            }(kk, rk, yk) - 8,
            Ak = window.innerHeight / 2 - Tk.top;
          kk.classList.remove("Tight");
          const Ck = GE(Yk),
            {
              top: Ek,
              maxHeight: Gk
            } = function(kk, Rk, jk, rk, Yk) {
              const Qk = Math.min(jk, Math.max(0, Rk - kk)),
                wk = Yk ? kk : Math.max(kk, Math.min(rk - Qk / 2, Rk - Qk));
              return {
                top: wk,
                maxHeight: Math.max(0, Rk - wk)
              }
            }(yk, Uk, Ck, Ak, (0, yQ.c)());
          let Lk = Gk;
          if (!Rk && Ck > Gk) {
            Lk = Ck <= Gk + 8 ? Ck : LE(Gk, DE(Yk), 8);
            const Rk = Yk.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (Rk && DE(Yk, Rk).some((kk => kk.bottom > Lk))) {
              kk.classList.add("Tight");
              const Rk = GE(Yk);
              Lk = Rk <= Gk + 8 ? Rk : LE(Gk, DE(Yk), 8)
            }
          }
          kk.style.top = `${Ek}px`, kk.style.maxHeight = `${Lk}px`
        }))
      }), [jk, Rk]), (0, UQ.jsx)("div", {
        ref: Qk,
        className: UY()("Baf2QuestHud", {
          Expanded: Rk
        }),
        children: Yk
      })
    }

    function IE(kk) {
      let {
        amount: Rk,
        t: jk
      } = kk;
      return (0, UQ.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, UQ.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, UQ.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: jk(`${Ny}questStepsDone`, {
            amount: String(Rk)
          })
        })]
      })
    }

    function dE(kk) {
      let {
        pulse: Rk
      } = kk;
      return 0 === Rk ? null : (0, UQ.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, Rk)
    }

    function lE(kk) {
      var Rk;
      let {
        store: jk
      } = kk;
      const Yk = (0, ty.h)(qY, jk.get()),
        [Qk, wk] = (0, rk.useState)(!1),
        {
          t: Tk
        } = (0, GY.D)(),
        ck = (0, yQ.e)(),
        yk = (0, TY.l)(),
        Uk = "inventory" === (0, cY.o)(yk),
        Ak = yk.length > 0 && !Uk;
      if (! function(kk) {
          return null !== kk.name || null !== kk.side
        }(Yk) || Ak || "off" === Yk.tutorial) return null;
      const Ck = HY(Yk.rows),
        Ek = Ck.filter((kk => kk.done)).length,
        Gk = function(kk, Rk) {
          const jk = tY(kk);
          let rk = 0;
          return kk.filter(((kk, Yk) => !!kk.justFinished || !(kk.done || Yk < jk || rk > Rk) && (rk++, !0)))
        }(Yk.rows, ck ? 0 : 2),
        Lk = ck ? Gk : function(kk, Rk) {
          const jk = Rk.filter((kk => !kk.justFinished));
          if (jk.length < 2) return [...Rk];
          const rk = kk.indexOf(jk[0]),
            Yk = kk.indexOf(jk[jk.length - 1]),
            Qk = new Set(HY(kk));
          return kk.filter(((kk, jk) => Rk.includes(kk) || kk.done && Qk.has(kk) && jk > rk && jk < Yk))
        }(Yk.rows, Gk),
        Dk = Qk ? Yk.rows : Lk,
        bk = Qk || ck ? [] : function(kk, Rk) {
          const jk = new Array(Rk.length + 1).fill(0),
            rk = new Set(HY(kk));
          let Yk = 0;
          for (const Qk of kk) Yk < Rk.length && Qk === Rk[Yk] ? Yk++ : Qk.done && rk.has(Qk) && jk[Yk]++;
          return jk
        }(Yk.rows, Lk),
        Bk = Qk || Lk.length < Yk.rows.length || null !== Yk.reward,
        Ik = FY(Yk),
        dk = Ik ? Tk(`${Ny}questLineComplete`) : Yk.tier ? my(Tk, Yk.tier) : Tk(`${Ny}currentQuest`),
        lk = function(kk) {
          var Rk, jk;
          if (FY(kk)) return null;
          const rk = null === (Rk = kk.chapters) || void 0 === Rk ? void 0 : Rk.find((Rk => {
            let [jk] = Rk;
            return jk === kk.tier
          }));
          if (!rk) return null;
          const Yk = rk[1].filter((kk => !kk[4]));
          if (0 === Yk.length) return null;
          const Qk = null === (jk = kk.name) || void 0 === jk ? void 0 : jk[0],
            wk = kk => Yk.findIndex((Rk => Rk[0] === Qk && (!kk || !Rk[3]))),
            Tk = wk(!0),
            ck = Tk >= 0 ? Tk : wk(!1);
          if (ck >= 0) return [ck + 1, Yk.length];
          const yk = Yk.filter((kk => kk[3])).length;
          return [Math.min(yk + 1, Yk.length), Yk.length]
        }(Yk);
      return (0, UQ.jsx)(UE.f, {
        placement: "topRight",
        children: (0, UQ.jsx)(BE, {
          expanded: Qk,
          inventoryOpen: Uk,
          children: (0, UQ.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: vy,
            children: [null !== Yk.name && (0, UQ.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, UQ.jsx)(dE, {
                pulse: Yk.pulse
              }), (0, UQ.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, UQ.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [dk, lk && (0, UQ.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Tk(`${Ny}questPlaceLabel`, {
                      n: String(lk[0]),
                      total: String(lk[1])
                    }),
                    children: Tk(`${Ny}questPlace`, {
                      n: String(lk[0]),
                      total: String(lk[1])
                    })
                  }), Yk.tier && Yk.core && !Ik && (0, UQ.jsx)(hy, {
                    core: Yk.core,
                    t: Tk
                  })]
                })
              }), (0, UQ.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Tk(`${Ny}${Yk.name[0]}`, iy(Yk.name[1]))
              }), (Ck.length > 1 || Bk) && (0, UQ.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [Ck.length > 1 && (0, UQ.jsx)(gy, {
                  rows: Ck,
                  t: Tk
                }), Bk && (0, UQ.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Qk,
                  onClick: () => {
                    wk(!Qk)
                  },
                  children: [(0, UQ.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Tk(`${Ny}questStepsToggle`, {
                      done: String(Ek),
                      total: String(Ck.length)
                    })
                  }), (0, UQ.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Qk ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, UQ.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Dk.map(((kk, Rk) => {
                  var Qk;
                  const wk = kk.current && Yk.depth;
                  return (0, UQ.jsxs)(rk.Fragment, {
                    children: [(null !== (Qk = bk[Rk]) && void 0 !== Qk ? Qk : 0) > 0 && (0, UQ.jsx)(IE, {
                      amount: bk[Rk],
                      t: Tk
                    }), (0, UQ.jsx)(ey, {
                      row: kk,
                      view: Yk,
                      t: Tk,
                      extra: wk && (0, UQ.jsx)(CE, {
                        depth: wk,
                        store: jk,
                        t: Tk
                      })
                    })]
                  }, kk.id)
                })), (null !== (Rk = bk[Dk.length]) && void 0 !== Rk ? Rk : 0) > 0 && (0, UQ.jsx)(IE, {
                  amount: bk[Dk.length],
                  t: Tk
                }), Yk.also.length > 0 && (0, UQ.jsx)(EE, {
                  also: Yk.also,
                  view: Yk,
                  t: Tk
                })]
              }), Qk && Yk.reward && (0, UQ.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Tk(`${Ny}questReward`), (0, UQ.jsx)(sy, {
                  item: Yk.reward
                }), fy(Tk, Yk.itemNames[Yk.reward], Yk.reward)]
              })]
            }), Yk.side && (0, UQ.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [pY(Yk, Date.now()) && (0, UQ.jsx)(dE, {
                pulse: Yk.sideCameUpAt
              }), (0, UQ.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Tk(`${Ny}questSide`)
              }), (0, UQ.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Tk(`${Ny}${Yk.side.name[0]}`, iy(Yk.side.name[1]))
              }), (0, UQ.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, UQ.jsx)(ey, {
                  row: Yk.side.row,
                  view: Yk,
                  t: Tk
                })
              })]
            })]
          })
        })
      })
    }
    const SE = "baf2ToastView";
    class qE {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = kk, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: kk,
          holdMs: Rk
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const kk = this.dropCovered();
          kk && this.show(kk.message, kk.holdMs)
        }), 250));
        const jk = this.dropCovered();
        null !== jk && (jk.holdMs > 0 || "baf2ToastCelebrate" === jk.message.baf2ToastStyle) && "baf2ToastCelebrate" !== kk.baf2ToastStyle && this.show(jk.message, jk.holdMs);
        const rk = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== kk.baf2ToastStyle && rk > 0) return this.pending = {
          message: kk,
          holdMs: Rk
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const kk = this.pending;
          this.pending = null, kk && this.present(kk.message, kk.holdMs)
        }), rk));
        this.present(kk, Rk)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(kk, Rk) {
        this.clearTimers(), this.pending = null;
        const jk = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: kk.baf2ToastText,
          style: kk.baf2ToastStyle,
          swapped: jk,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === kk.baf2ToastStyle ? 1500 : Rk), this.EA();
        const rk = Math.min(8e3, Math.max(1e3, kk.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), rk)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.EA(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.EA()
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
      EA() {
        dY.l.EA(SE, this.view, !0)
      }
    }
    var nE = jk(94);
    const KE = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function aE(kk) {
      let {
        store: Rk
      } = kk;
      const jk = (0, ty.h)(SE, Rk.get()),
        rk = null !== (0, TY.q)(),
        Yk = jk && (0, UQ.jsxs)("div", {
          className: UY()("Baf2Toast", KE[jk.style], {
            Swapped: jk.swapped,
            Leaving: jk.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === jk.style && (0, UQ.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, UQ.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, UQ.jsx)(bY.e, {
              text: jk.text
            })
          })]
        }, jk.id);
      return rk ? (0, nE.createPortal)((0, UQ.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Yk
      }), document.body) : (0, UQ.jsx)(UE.f, {
        children: Yk
      })
    }
    const pE = "baf2AreaView";
    class zE {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(kk, Rk) {
        Rk && function(kk) {
          return "home" === kk.baf2AreaPlace && void 0 !== kk.baf2AreaNameText
        }(kk) ? this.held = kk : this.show(kk)
      }
      release() {
        const kk = this.held;
        null !== kk && this.show(kk)
      }
      show(kk) {
        this.clearTimer(), this.held = null;
        const Rk = void 0 === kk.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: kk,
          ms: Rk
        }, this.EA(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.EA()
        }), Rk)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      EA() {
        dY.l.EA(pE, this.view, !0)
      }
    }

    function FE(kk) {
      var Rk;
      let {
        store: jk
      } = kk;
      const {
        t: rk
      } = (0, GY.D)(), Yk = (0, ty.h)(pE, jk.get());
      if (!Yk) return null;
      const {
        area: Qk
      } = Yk, wk = Qk.baf2AreaResetMinutes;
      return (0, UQ.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Qk.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Yk.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, UQ.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Qk.baf2AreaHeading && (0, UQ.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: rk(Qk.baf2AreaHeading)
        }), (0, UQ.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (Rk = Qk.baf2AreaNameText) && void 0 !== Rk ? Rk : rk(Qk.baf2AreaName)
        }), Qk.baf2AreaNote && (0, UQ.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: rk(Qk.baf2AreaNote)
        }), void 0 !== wk && (0, UQ.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: rk("buildAFactory2Game:areaWildsReset", {
            time: cQ(rk, 60 * wk)
          })
        })]
      }, Yk.id)
    }
    const HE = "baf2GearGauge";
    class ZE {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      UC(kk) {
        var Rk;
        if (this.clearLinger(), null === kk.gearPowerKind) return void this.set(null);
        const jk = "jetpack" === kk.gearPowerKind && (rk = kk.gearChargeState, Yk = kk.gearCharge, "flying" === rk || "charging" === rk || "outOfCharge" === rk || "ceiling" === rk || "offPlot" === rk || "noPower" === rk && Yk <= 0);
        var rk, Yk;
        const Qk = !0 === (null === (Rk = this.view) || void 0 === Rk ? void 0 : Rk.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          wk = jk || "jetpack" === kk.gearPowerKind && Qk;
        this.set({
          gauge: kk,
          jetShown: wk
        }), wk && !jk && (this.lingerTimer = setTimeout((() => {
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
        this.view = kk, dY.l.EA(HE, kk, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const oE = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function tE(kk) {
      let {
        store: Rk
      } = kk;
      const jk = (0, ty.h)(HE, Rk.get());
      return jk ? "jetpack" === jk.gauge.gearPowerKind ? (0, UQ.jsx)(XE, {
        view: jk
      }) : (0, UQ.jsx)(xE, {
        gauge: jk.gauge
      }) : null
    }

    function XE(kk) {
      let {
        view: Rk
      } = kk;
      const {
        t: jk
      } = (0, GY.D)(), {
        gauge: rk
      } = Rk, Yk = rk.gearChargeMax > 0 ? Math.max(0, Math.min(1, rk.gearCharge / rk.gearChargeMax)) : 0, Qk = oE[rk.gearChargeState], wk = Qk ? jk(Qk) : null;
      return (0, UQ.jsxs)("div", {
        className: UY()("Baf2JetArc", {
          Shown: Rk.jetShown,
          Low: Yk < .2,
          Warm: Yk >= .2 && Yk < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - Yk)
        },
        "aria-hidden": !Rk.jetShown,
        children: [(0, UQ.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, UQ.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: JE,
            pathLength: 100
          }), (0, UQ.jsx)("path", {
            className: "Baf2JetArcFill",
            d: JE,
            pathLength: 100
          })]
        }), (0, UQ.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * Yk), "%"]
        }), wk && (0, UQ.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: wk
        })]
      })
    }

    function xE(kk) {
      let {
        gauge: Rk
      } = kk;
      const {
        t: jk
      } = (0, GY.D)(), rk = function(kk, Rk) {
        switch (Rk.gearPowerKind) {
          case "skyPack":
            return kk("buildAFactory2Game:gearSkyPack", {
              charge: Rk.gearCharge,
              max: Rk.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return kk("buildAFactory2Game:gearIslandDraw", {
              power: QR(Rk.gearIslandPower),
              cost: QR(Rk.gearCostPerUse)
            });
          case "barrier":
            return kk("buildAFactory2Game:gearBarrier", {
              shield: Math.round(Rk.gearCharge),
              max: Rk.gearChargeMax,
              power: QR(Rk.gearIslandPower)
            });
          default:
            return null
        }
      }(jk, Rk);
      return null === rk ? null : (0, UQ.jsx)(UE.f, {
        children: (0, UQ.jsx)("div", {
          className: UY()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === Rk.gearChargeState || "outOfCharge" === Rk.gearChargeState
          }),
          role: "status",
          children: rk
        })
      })
    }
    const JE = (() => {
      const kk = kk => {
        const Rk = kk * Math.PI / 180;
        return `${(40*Math.cos(Rk)).toFixed(2)} ${(40*Math.sin(Rk)).toFixed(2)}`
      };
      return `M ${kk(160)} A 40 40 0 1 1 ${kk(380)}`
    })();
    class NE {
      constructor(kk) {
        this.onElement = kk, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      UC(kk) {
        let Rk = kk.baf2LabelsReset || kk.baf2LabelsIsland !== this.island;
        Rk && (this.labels.clear(), this.island = kk.baf2LabelsIsland);
        for (const [jk, rk, Yk, Qk, wk] of kk.baf2LabelsList) {
          const kk = `${jk},${rk},${Yk}`,
            Tk = this.labels.get(kk);
          null === Qk ? Rk = this.labels.delete(kk) || Rk : Tk && Tk.item === Qk && (Tk.count === wk || Tk.count >= 0 && wk >= 0) ? Tk.count !== wk && (Tk.count = wk, this.writeCount(kk, wk)) : (this.labels.set(kk, {
            key: kk,
            pos: [jk, rk, Yk],
            item: Qk,
            count: wk
          }), this.writeCount(kk, wk), Rk = !0)
        }
        if (this.changes++, Rk) {
          this.snapshot = [...this.labels.values()];
          for (const kk of this.listeners) kk()
        }
      }
      bindCount(kk) {
        const Rk = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${kk}`;
        let jk = this.countRefs.get(Rk);
        return jk || (jk = jk => {
          var rk, Yk;
          jk ? (this.countElements.set(Rk, jk), this.writeCount(kk, null !== (rk = null === (Yk = this.labels.get(kk)) || void 0 === Yk ? void 0 : Yk.count) && void 0 !== rk ? rk : -1)) : (this.countElements.delete(Rk), this.countRefs.delete(Rk))
        }, this.countRefs.set(Rk, jk)), jk
      }
      setCountWords(kk) {
        this.countWords = kk;
        for (const [Rk, jk] of this.labels) this.writePart(`words|${Rk}`, kk(jk.count), jk.count)
      }
      writeCount(kk, Rk) {
        this.writePart(`bare|${kk}`, wQ(Rk), Rk), this.countElements.has(`words|${kk}`) && this.writePart(`words|${kk}`, this.countWords(Rk), Rk)
      }
      writePart(kk, Rk, jk) {
        const rk = this.countElements.get(kk);
        if (!rk || jk < 0) return;
        const Yk = rk.firstChild;
        Yk && 3 === Yk.nodeType && !Yk.nextSibling ? Yk.nodeValue !== Rk && (Yk.nodeValue = Rk) : rk.textContent !== Rk && (rk.textContent = Rk)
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
        let Rk = this.refs.get(kk);
        return Rk || (Rk = Rk => {
          const jk = this.elements.get(kk);
          var rk, Yk;
          jk && (null === (rk = this.onElement) || void 0 === rk || rk.call(this, jk, !1));
          Rk ? (this.elements.set(kk, Rk), null === (Yk = this.onElement) || void 0 === Yk || Yk.call(this, Rk, !0)) : (this.elements.delete(kk), this.refs.delete(kk))
        }, this.refs.set(kk, Rk)), Rk
      }
      onAfterRender(kk, Rk, jk, rk) {
        for (const Yk of this.snapshot) {
          const Qk = this.elements.get(Yk.key);
          if (!Qk) continue;
          if (rk(Yk.key)) {
            (0, xC.d)(Qk, !0);
            continue
          }
          const wk = (0, VC.e)(Qk, kk, Rk, Yk.pos, 1.1, 24);
          wk && jk.add(wk, Qk, 0, !1)
        }
      }
    }
    const vE = (0, rk.memo)((function(kk) {
        let {
          item: Rk
        } = kk;
        return (0, UQ.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, UQ.jsx)(DY.c, {
            itemName: Rk,
            amount: 0
          })
        })
      })),
      fE = (0, rk.memo)((function(kk) {
        let {
          label: Rk,
          bindRef: jk,
          countRef: rk,
          wordsRef: Yk
        } = kk;
        return (0, UQ.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: jk,
          hidden: !0,
          children: [(0, UQ.jsx)(vE, {
            item: Rk.item
          }), Rk.count >= 0 && (0, UQ.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, UQ.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: Yk
            }), (0, UQ.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: rk
            })]
          })]
        })
      })),
      iE = (0, rk.memo)((function(kk) {
        let {
          store: Rk
        } = kk;
        const {
          t: jk
        } = (0, GY.D)(), [Yk, Qk] = (0, rk.useState)((() => Rk.list()));
        return (0, rk.useEffect)((() => (Qk(Rk.list()), Rk.subscribe((() => {
          Qk(Rk.list())
        })))), [Rk]), (0, rk.useEffect)((() => {
          Rk.setCountWords((kk => jk("buildAFactory2Game:labelSiloCount", {
            count: wQ(kk)
          })))
        }), [Rk, jk]), (0, UQ.jsx)("div", {
          className: "Baf2IslandLabels",
          children: Yk.map((kk => -2 === kk.count ? null : (0, UQ.jsx)(fE, {
            label: kk,
            bindRef: Rk.bind(kk.key),
            countRef: Rk.bindCount(kk.key),
            wordsRef: Rk.bindCount(kk.key, "words")
          }, kk.key)))
        })
      })),
      VE = {
        read: () => !0,
        write: () => {}
      };

    function sE(kk) {
      return `${kk[0]},${kk[1]},${kk[2]}`
    }

    function uE(kk) {
      let [Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak, Ck] = kk;
      const Ek = void 0 === Ak || void 0 === Ck ? function(kk) {
        return [Math.floor((kk - 1) / 2), 0]
      }(Qk) : [Ak, Ck];
      return {
        kind: 0 === ck ? "reactor" : "battery",
        box: oj([Rk, jk, rk], Yk, Qk, wk, Tk, Ek),
        formed: 1 === yk,
        level: Uk
      }
    }
    class PE {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VE;
        this.guideSetting = kk, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = kk.read()
      }
      UC(kk) {
        var Rk;
        const jk = new Map;
        for (const rk of kk.baf2RxPlanList) {
          const kk = uE(rk);
          jk.set(sE(kk.box.ctrl), kk)
        }
        this.plans = jk, this.layouts = new Map((null !== (Rk = kk.baf2RxLayouts) && void 0 !== Rk ? Rk : []).map((kk => {
          let [Rk, jk, rk, Yk] = kk;
          return [sE([Rk, jk, rk]), Yk]
        }))), this.predicted.clear(), kk.baf2RxFormedAt && (this.formed = {
          ctrl: kk.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const rk of [...this.startersOff]) {
          const kk = jk.get(rk);
          kk && !kk.formed || this.startersOff.delete(rk)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((kk => this.planByKey(kk)))
      }
      planAt(kk) {
        return this.planByKey(sE(kk))
      }
      predictSize(kk, Rk) {
        this.predicted.set(sE(kk), Rk), this.changed()
      }
      unpredict(kk) {
        this.predicted.delete(sE(kk)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(kk) {
        var Rk;
        const jk = sE(kk);
        return this.predicted.has(jk) ? null : null !== (Rk = this.layouts.get(jk)) && void 0 !== Rk ? Rk : null
      }
      showsStarter(kk) {
        return !this.startersOff.has(sE(kk))
      }
      setStarter(kk, Rk) {
        const jk = sE(kk);
        Rk ? this.startersOff.delete(jk) : this.startersOff.add(jk), this.changed()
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
        const Rk = this.plans.get(kk);
        if (!Rk) return null;
        const jk = this.predicted.get(kk);
        return jk ? {
          ...Rk,
          box: Xj(Rk.box, Rk.kind, jk[0], jk[1], jk[2])
        } : Rk
      }
      changed() {
        this.version++;
        for (const kk of this.listeners) kk()
      }
    }
    var mE = jk(933),
      hE = jk(66161);

    function gE(kk, Rk) {
      const jk = kk.w - 2,
        rk = kk.d - 2;
      return 1 === function(kk, Rk, jk, rk) {
        const [Yk, Qk, wk] = kk;
        if (Number(Yk <= 2) + Number(Qk <= 2) + Number(wk <= 2) >= 2) return function(kk, Rk, jk) {
          return (kk + Rk + jk) % 2 === 0 ? 1 : 3
        }(Rk, jk, rk);
        const [Tk, ck] = Yk >= Qk && Yk >= wk ? [jk, rk] : Qk >= wk ? [Rk, rk] : [Rk, jk];
        return Tk % 2 === 0 && ck % 2 === 0 ? 1 : 3
      }([jk, kk.h - 2, rk], Rk % jk, Math.floor(Rk / (jk * rk)), Math.floor(Rk / jk) % rk) ? "rod" : "channel"
    }

    function eE(kk, Rk, jk) {
      if ("reactor" !== kk.kind || kk.formed || !Rk) return !1;
      const rk = Nj(kk.box);
      for (let Yk = 0; Yk < rk; Yk++) {
        const kk = jk(Yk);
        if (null !== kk && dj(kk)) return !1
      }
      return !0
    }

    function WE(kk, Rk, jk, rk, Yk) {
      var Qk;
      let wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Tk = uj(kk.box, Rk),
        ck = gj(kk.kind, Tk, jk);
      if ("wrong" === ck || "blocked" === ck) return "wrong";
      if (!Yk) return null;
      if ("inside" === Tk && "reactor" === kk.kind && "Air" === lj(jk)) {
        if (null !== wk) {
          var yk;
          const jk = ZA[oA(wk, Pj(kk.box, Rk))];
          return jk && null !== (yk = wc(jk)) && void 0 !== yk ? yk : null
        }
        if (rk) return gE(kk.box, Pj(kk.box, Rk))
      }
      if ("missing" !== ck) return null;
      const Uk = ej(kk.kind, Tk);
      return null === Uk ? null : null !== (Qk = wc(Uk)) && void 0 !== Qk ? Qk : null
    }
    const OE = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function ME(kk, Rk, jk) {
      const rk = jk => {
        const rk = Rk(Vj(kk.box, jk));
        return null !== rk && function(kk, Rk) {
          return "reactor" !== kk.kind || Rk !== fj(kk.box) && "inside" !== uj(kk.box, Rk)
        }(kk, jk) && "ok" !== gj(kk.kind, uj(kk.box, jk), rk)
      };
      if (jk) {
        const Qk = sj(kk.box, [Math.floor(jk[0]), Math.floor(jk[1]), Math.floor(jk[2])]);
        if (Qk >= 0 && (rk(Qk) || (Yk = Qk, "reactor" === kk.kind && "inside" === uj(kk.box, Yk) && "Air" === Rk(Vj(kk.box, Yk))))) return Qk
      }
      var Yk;
      const Qk = Nj(kk.box);
      for (let wk = 0; wk < Qk; wk++)
        if (rk(wk)) return wk;
      return -1
    }

    function kG(kk, Rk) {
      return Math.floor(Rk / (kk.w * kk.d))
    }

    function RG(kk, Rk, jk) {
      return jk >= 0 && kG(kk, Rk) > kG(kk, jk)
    }

    function jG(kk, Rk) {
      return Rk >= 0 && kk.h >= 3 && kG(kk, Rk) === kk.h - 1
    }

    function rG(kk) {
      const Rk = lj(kk);
      return Rk === yj || "Collider" === Rk || "Laser" === Rk || Rk.startsWith("_Collider ")
    }

    function YG(kk, Rk, jk, rk) {
      if (rk(kk)) return null;
      if (!OE.every((Rk => {
          let [rk, Yk, Qk] = Rk;
          const wk = jk([kk[0] + rk, kk[1] + Yk, kk[2] + Qk]);
          return null !== wk && !zj("reactor", wk) && "reactor" !== Sj(wk)
        }))) return null;
      const Yk = Fj("reactor").min,
        Qk = oj([kk[0], kk[1], kk[2]], function(kk, Rk) {
          const jk = Rk[0] - (kk[0] + .5),
            rk = Rk[2] - (kk[2] + .5);
          return Math.abs(jk) >= Math.abs(rk) ? jk >= 0 ? 2 : 4 : rk >= 0 ? 1 : 3
        }(kk, Rk), Yk, Yk, Yk, tj("reactor", Yk)),
        wk = fj(Qk);
      let Tk = !0;
      for (let ck = 0; ck < Nj(Qk) && Tk; ck++) {
        if (ck === wk) continue;
        const kk = Vj(Qk, ck),
          Rk = jk(kk);
        Tk = !rk(kk) && (null === Rk || !rG(Rk))
      }
      return {
        box: Qk,
        fits: Tk
      }
    }
    const QG = Qc,
      wG = "baf2Goal",
      TG = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      cG = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      yG = .4;

    function UG(kk, Rk) {
      let [jk, rk, Yk] = kk;
      const Qk = (0, hE.v)([jk - .02, rk - .02, Yk - .02], [jk + 1.02, rk + 1.02, Yk + 1.02], .07);
      return Rk && (Qk.push([
        [jk + .5, rk + 1 + .7, Yk + .5],
        [.08, 1.4, .08]
      ]), Qk.push([
        [jk + .5, rk + 1 + 1.4 + .2, Yk + .5],
        [yG, yG, yG]
      ])), Qk
    }

    function AG(kk, Rk) {
      let [jk, rk, Yk] = Rk;
      return kk.isBlockInLoadedChunk(jk, rk, Yk) ? kk.blockIdToBlockName(kk.getBlockId(jk, rk, Yk)) : null
    }
    let CG = null;
    const EG = new Set;
    let GG = null;

    function LG(kk) {
      CG = kk;
      for (const Rk of EG) Rk(kk)
    }
    class DG {
      constructor(kk) {
        var Rk;
        this.plans = kk, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (Rk = kk => {
          var Rk, jk;
          this.setGoal(null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.goal) && void 0 !== Rk ? Rk : null, null !== (jk = null === kk || void 0 === kk ? void 0 : kk.startsBattery) && void 0 !== jk && jk)
        }, GG ??= [dY.l.subscribe("setDirectionArrow", (kk => {
          let {
            id: Rk,
            position: jk,
            text: rk
          } = kk;
          Rk === wG && LG({
            goal: [Math.floor(jk[0]), Math.floor(jk[1]), Math.floor(jk[2])],
            startsBattery: JSON.stringify(null !== rk && void 0 !== rk ? rk : null).includes("arrowStartBattery")
          })
        })), dY.l.subscribe("clearDirectionArrow", (kk => {
          let {
            id: Rk
          } = kk;
          null !== Rk && Rk !== wG || LG(null)
        }))], EG.add(Rk), Rk(CG), () => {
          EG.delete(Rk)
        })
      }
      onAfterRender(kk, Rk) {
        const jk = performance.now();
        if (this.cues.length > 0) {
          const Rk = .55 + .45 * Math.sin(jk / 1100 * Math.PI * 2);
          for (const jk of this.cues) kk.setGameMesh(jk, {
            visibility: Rk
          })
        }
        if (jk - this.lastCheckMs < 150) return;
        this.lastCheckMs = jk;
        const rk = this.plans.all().filter((kk => {
            const [jk, rk, Yk] = kk.box.ctrl;
            return (!kk.formed || null !== this.plans.layoutOf(kk.box.ctrl)) && (jk - Rk[0]) ** 2 + (rk - Rk[1]) ** 2 + (Yk - Rk[2]) ** 2 <= 2304
          })),
          Yk = function(kk, Rk) {
            const jk = mE.e.zA,
              rk = new Map;
            for (const Qk of Rk) {
              const Rk = Vj(Qk.box, 0),
                wk = Vj(Qk.box, Nj(Qk.box) - 1),
                Tk = [Math.min(Rk[0], wk[0]), Math.min(Rk[1], wk[1]), Math.min(Rk[2], wk[2])].map((kk => Math.floor(kk / jk))),
                ck = [Math.max(Rk[0], wk[0]), Math.max(Rk[1], wk[1]), Math.max(Rk[2], wk[2])].map((kk => Math.floor(kk / jk)));
              for (let jk = Tk[0]; jk <= ck[0]; jk++)
                for (let Rk = Tk[1]; Rk <= ck[1]; Rk++)
                  for (let Qk = Tk[2]; Qk <= ck[2]; Qk++) {
                    var Yk;
                    rk.set(`${jk},${Rk},${Qk}`, null !== (Yk = kk.getChunkVersion(jk, Rk, Qk)) && void 0 !== Yk ? Yk : -1)
                  }
            }
            return rk
          }(kk, rk);
        this.plans.getVersion() === this.storeVersion && (function(kk, Rk) {
          if (kk.size !== Rk.size) return !1;
          for (const [jk, rk] of kk)
            if (Rk.get(jk) !== rk) return !1;
          return !0
        }(Yk, this.chunkVersions) || jk - this.lastRescanMs < 600) || (this.lastRescanMs = jk, this.storeVersion = this.plans.getVersion(), this.chunkVersions = Yk, this.redraw(kk, rk))
      }
      dispose(kk) {
        this.unwatch(), CG = null, this.clearMeshes(kk), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(kk, Rk) {
        var jk;
        (null === kk || void 0 === kk ? void 0 : kk.join()) === (null === (jk = this.goal) || void 0 === jk ? void 0 : jk.join()) && Rk === this.startsBattery || (this.goal = kk, this.startsBattery = Rk, this.storeVersion = -1)
      }
      redraw(kk, Rk) {
        const jk = Rk => AG(kk, Rk),
          rk = new Map,
          Yk = [],
          Qk = this.plans.guideOn();
        for (const yk of Rk) {
          const kk = Qk && eE(yk, this.plans.showsStarter(yk.box.ctrl), (kk => jk(Vj(yk.box, kk)))),
            Rk = "reactor" === yk.kind ? this.plans.layoutOf(yk.box.ctrl) : null,
            wk = Qk && !yk.formed ? ME(yk, jk, this.goal) : -1;
          wk >= 0 && Yk.push([Vj(yk.box, wk), jG(yk.box, wk)]);
          const Tk = Nj(yk.box);
          for (let Yk = 0; Yk < Tk; Yk++) {
            const Tk = Vj(yk.box, Yk),
              ck = jk(Tk),
              Uk = null === ck ? null : WE(yk, Yk, ck, kk, Qk, Rk);
            if (null !== Uk) {
              const kk = "wrong" !== Uk && RG(yk.box, Yk, wk),
                Rk = kk ? `${Uk}Dim` : Uk;
              let jk = rk.get(Rk);
              jk || (jk = {
                draw: {
                  ghost: Uk,
                  dim: kk
                },
                list: []
              }, rk.set(Rk, jk)), jk.list.push(Tk)
            }
          }
        }
        if (Qk && this.startsBattery && this.goal) {
          const [kk, Rk, Yk] = this.goal, Qk = [];
          for (const [rk, wk, Tk] of TG) {
            const ck = [kk + rk, Rk + wk, Yk + Tk];
            "Air" === jk(ck) && Qk.push(ck)
          }
          if (Qk.length > 0) {
            var wk;
            const kk = null !== (wk = rk.get("cell")) && void 0 !== wk ? wk : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            kk.list.push(...Qk), rk.set("cell", kk)
          }
        }
        const Tk = [...rk.keys()].sort(),
          ck = [...Tk.map((kk => `${kk}:${rk.get(kk).list.join(";")}`)), `cue:${Yk.join(";")}`].join("|");
        if (ck !== this.shownKey) {
          this.shownKey = ck, this.clearMeshes(kk);
          for (const Rk of Tk) {
            const {
              draw: jk,
              list: Yk
            } = rk.get(Rk);
            this.meshes.push(this.build(kk, jk, Yk))
          }
          for (const [Rk, jk] of Yk) this.cues.push((0, hE.p)(kk, UG(Rk, jk), cG))
        }
      }
      build(kk, Rk, jk) {
        let {
          ghost: rk,
          dim: Yk
        } = Rk;
        const {
          size: Qk,
          colour: wk,
          alpha: Tk
        } = QG[rk], ck = jk[0], yk = [], Uk = [];
        for (const [Ak, Ck, Ek] of jk)(0, hE.j)(yk, Uk, [Ak - ck[0] + .5, Ck - ck[1] + .5, Ek - ck[2] + .5], [Qk, Qk, Qk]);
        return kk.createGameMesh({
          positions: yk,
          indices: Uk
        }, {
          rgb: wk,
          alpha: Tk * (Yk ? .3 : 1)
        }, ck)
      }
      clearMeshes(kk) {
        for (const Rk of [...this.meshes, ...this.cues]) kk.disposeGameMesh(Rk);
        this.meshes = [], this.cues = []
      }
    }
    const bG = [.56, .83, 1],
      BG = [1, .3, .25];
    class IG {
      constructor(kk) {
        this.plans = kk, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(kk, Rk, jk) {
        var rk;
        const Yk = performance.now();
        if (Yk - this.lastCheckMs < 150) return;
        this.lastCheckMs = Yk;
        const Qk = Rk => AG(kk, Rk),
          wk = null === (rk = kk.YV(Rk)) || void 0 === rk ? void 0 : rk.name,
          Tk = wk && "Reactor Frame" === lj(wk) ? kk.getTargetedBlock() : null,
          ck = Tk ? [Tk.KE[0], Tk.KE[1], Tk.KE[2]] : null,
          yk = null !== ck && "Air" === Qk(ck) && ck.every(((kk, Rk) => Math.abs(kk + .5 - jk[Rk]) <= 8)) ? YG(ck, jk, Qk, (kk => this.inPlan(kk))) : null,
          Uk = yk ? `${yk.box.ctrl.join()}|${yk.box.rot}|${yk.fits}` : "";
        Uk !== this.shownKey && this.show(kk, Uk, yk)
      }
      dispose(kk) {
        this.clear(kk), this.shownKey = ""
      }
      inPlan(kk) {
        return this.plans.all().some((Rk => sj(Rk.box, kk) >= 0))
      }
      show(kk, Rk, jk) {
        if (this.clear(kk), this.shownKey = Rk, !jk) return;
        const {
          box: rk,
          fits: Yk
        } = jk, Qk = Yk ? bG : BG, {
          lo: wk,
          hi: Tk
        } = Cc(rk);
        this.meshes.push((0, hE.p)(kk, (0, hE.v)(wk, Tk, .05), {
          rgb: Qk,
          alpha: 1
        }));
        const ck = [],
          yk = Vj(rk, 0)[1];
        for (let Uk = 0; Uk < rk.w * rk.d; Uk++) {
          const [kk, , Rk] = Vj(rk, Uk);
          ck.push([
            [kk + .5, yk + .02 + .01, Rk + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, hE.p)(kk, ck, {
          rgb: Qk,
          alpha: .25
        }))
      }
      clear(kk) {
        for (const Rk of this.meshes) kk.disposeGameMesh(Rk);
        this.meshes = []
      }
    }
    const dG = "buildAFactory2Game:";

    function lG(kk, Rk, jk) {
      const rk = kk => {
          const [jk, rk, Yk] = kk.box.ctrl;
          return jk === Rk[0] && rk === Rk[1] && Yk === Rk[2]
        },
        Yk = kk.find((kk => rk(kk) || sj(kk.box, Rk) >= 0));
      if (!Yk) return null;
      const Qk = function(kk, Rk, jk) {
        const {
          w: rk,
          h: Yk,
          d: Qk
        } = kk.box, wk = "reactor" === kk.kind ? `${dG}rxTitle` : `${dG}batTitle`;
        if (kk.formed) return {
          key: `${dG}lookPlanFormed`,
          kindKey: wk,
          w: rk,
          h: Yk,
          d: Qk,
          count: 0
        };
        let Tk = 0,
          ck = 0;
        for (let Uk = 0; Uk < Nj(kk.box); Uk++) {
          const Rk = jk(Vj(kk.box, Uk)),
            rk = null === Rk ? "ok" : gj(kk.kind, uj(kk.box, Uk), Rk);
          Tk += "missing" === rk ? 1 : 0, ck += "wrong" === rk || "blocked" === rk ? 1 : 0
        }
        const yk = function(kk, Rk, jk) {
          if (Rk < 0 || null === jk) return;
          const rk = uj(kk.box, Rk),
            Yk = gj(kk.kind, rk, jk);
          return "blocked" === Yk ? `${dG}lookWhy_blocked` : "wrong" === Yk ? "ctrl" === rk ? `${dG}lookWhy_ctrl` : `${dG}lookWhy_reactor_${rk}` : void 0
        }(kk, sj(kk.box, Rk), jk([Rk[0], Rk[1], Rk[2]]));
        if (Tk > 0) return {
          key: `${dG}lookPlanToBuild`,
          kindKey: wk,
          w: rk,
          h: Yk,
          d: Qk,
          count: Tk,
          why: yk
        };
        if (ck > 0) return {
          key: `${dG}lookPlanTakeOut`,
          kindKey: wk,
          w: rk,
          h: Yk,
          d: Qk,
          count: ck,
          why: yk
        };
        return {
          key: "reactor" === kk.kind ? `${dG}lookPlanNoRods` : `${dG}lookPlanDone`,
          kindKey: wk,
          w: rk,
          h: Yk,
          d: Qk,
          count: 0
        }
      }(Yk, Rk, jk);
      return "reactor" === Yk.kind && rk(Yk) ? {
        ...Qk,
        ctrl: !0
      } : Qk
    }

    function SG(kk, Rk) {
      return kk === Rk || null !== kk && null !== Rk && kk.key === Rk.key && kk.kindKey === Rk.kindKey && kk.w === Rk.w && kk.h === Rk.h && kk.d === Rk.d && kk.count === Rk.count && kk.why === Rk.why && kk.ctrl === Rk.ctrl
    }

    function qG() {
      return performance.now()
    }
    class nG {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qG;
        this.now = kk, this.sentAt = void 0, this.sentAt = kk()
      }
      answered() {
        return this.age() > SY.d
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class KG {
      constructor() {
        this.echoes = []
      }
      add(kk) {
        this.echoes = this.echoes.filter((kk => !kk.answered())), this.echoes.push(kk)
      }
      answered() {
        var kk, Rk;
        return null === (kk = null === (Rk = this.echoes.at(-1)) || void 0 === Rk ? void 0 : Rk.answered()) || void 0 === kk || kk
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((kk => kk.answered()))
      }
      age() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.echoes.at(-1)) || void 0 === Rk ? void 0 : Rk.age()) && void 0 !== kk ? kk : null
      }
      clear() {
        this.echoes = []
      }
    }
    class aG {
      constructor(kk) {
        this.send = kk, this.value = null, this.sent = null, this.echoes = new KG, this.down = !1, this.timer = null
      }
      shown(kk) {
        return null === this.value ? kk : this.down || this.value !== this.sent ? this.value : kk === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), kk) : this.value
      }
      pendingFor(kk) {
        return null !== this.value && this.value === this.sent && kk !== this.value ? this.echoes.age() : null
      }
      assume(kk, Rk) {
        this.disarm(), this.down = !1, this.value = kk, this.sent = kk, this.echoes.clear(), this.echoes.add(Rk)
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
    class pG {
      constructor() {
        this.pending = new Map
      }
      set(kk, Rk, jk) {
        var rk;
        const Yk = null !== (rk = this.pending.get(kk)) && void 0 !== rk ? rk : {
          on: Rk,
          echoes: new KG
        };
        Yk.on = Rk, Yk.echoes.add(jk), this.pending.set(kk, Yk)
      }
      shown(kk) {
        let Rk = kk;
        for (const [jk, {
            on: rk,
            echoes: Yk
          }] of this.pending) 0 !== (kk & jk) === rk && Yk.agreeCounts() || Yk.answered() ? this.pending.delete(jk) : Rk = rk ? Rk | jk : Rk & ~jk;
        return Rk
      }
      pendingMask() {
        let kk = 0;
        for (const Rk of this.pending.keys()) kk |= Rk;
        return kk
      }
      pendingFor(kk) {
        let Rk = null;
        for (const [rk, {
            on: Yk,
            echoes: Qk
          }] of this.pending) {
          if (void 0 !== kk && 0 !== (kk & rk) === Yk) continue;
          const wk = Qk.age();
          var jk;
          if (null !== wk) Rk = Math.max(null !== (jk = Rk) && void 0 !== jk ? jk : 0, wk)
        }
        return Rk
      }
      clear() {
        this.pending.clear()
      }
    }
    class zG {
      constructor() {
        this.dims = null, this.echoes = new KG, this.unmet = null
      }
      shown(kk) {
        var Rk;
        return this.dims && (FG(this.dims, kk) && this.echoes.agreeCounts() || this.echoes.answered()) && (FG(this.dims, kk) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Rk = this.dims) && void 0 !== Rk ? Rk : kk
      }
      takeUnmet() {
        const kk = this.unmet;
        return this.unmet = null, kk
      }
      set(kk, Rk) {
        this.dims = kk, this.echoes.add(Rk)
      }
      pendingFor(kk) {
        return null === this.dims || kk && FG(this.dims, kk) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function FG(kk, Rk) {
      return kk[0] === Rk[0] && kk[1] === Rk[1] && kk[2] === Rk[2]
    }
    class HG {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qG;
        this.now = kk, this.taps = new Map
      }
      tap(kk, Rk, jk) {
        return !this.busy(kk) && (this.taps.set(kk, {
          at: this.now(),
          done: Rk
        }), jk(), !0)
      }
      settle(kk) {
        for (const [Rk, jk] of [...this.taps]) jk.done(kk) && this.taps.delete(Rk)
      }
      busy(kk) {
        const Rk = this.taps.get(kk);
        return !!Rk && (!(this.now() - Rk.at >= SY.d) || (this.taps.delete(kk), !1))
      }
      busyIds() {
        const kk = new Set;
        for (const Rk of [...this.taps.keys()]) this.busy(Rk) && kk.add(Rk);
        return kk
      }
      clear() {
        this.taps.clear()
      }
    }

    function ZG() {
      return performance.now()
    }

    function oG(kk) {
      const Rk = kk.baf2RxNeed.map((kk => {
        let [Rk, jk] = kk;
        return [Rk, jk]
      }));
      return JSON.stringify([kk.baf2RxFormed, Rk, kk.baf2RxBad, kk.baf2RxCells])
    }

    function tG(kk, Rk) {
      const jk = 0 !== (Rk & tk),
        rk = 0 !== (kk.baf2RxFlags & tk);
      return !jk || rk || "running" !== kk.baf2RxState && "idle" !== kk.baf2RxState ? !jk && rk && "scram" === kk.baf2RxState && kk.baf2RxFuel > 0 ? "idle" : kk.baf2RxState : "scram"
    }

    function XG(kk) {
      return JSON.stringify([kk.baf2BatFormed, kk.baf2BatNeed, kk.baf2BatBad])
    }

    function xG(kk) {
      return kk.join(",")
    }
    class JG {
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
    class NG {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(kk, Rk) {
        this.lastAt = kk, this.lastUntil = kk + Rk
      }
      answered(kk) {
        return this.lastAt >= kk || kk < this.lastUntil
      }
    }
    class vG {
      constructor(kk, Rk) {
        this.send = kk, this.now = Rk, this.hold = new zG, this.picked = null, this.notTaken = null
      }
      shown(kk) {
        const Rk = this.hold.shown(kk);
        if (this.hold.takeUnmet() && this.picked) {
          var jk;
          const {
            plans: Rk,
            ctrl: rk,
            at: Yk
          } = this.picked;
          this.picked = null, Rk.unpredict(rk), null === (jk = this.notTaken) || void 0 === jk || jk.call(this, kk, Yk)
        }
        return Rk
      }
      pendingFor(kk) {
        return this.hold.pendingFor(kk)
      }
      lE(kk, Rk, jk) {
        kk.predictSize(Rk, jk), this.picked = {
          plans: kk,
          ctrl: Rk,
          at: this.now()
        }, this.send(Zk(Rk, "plan", ...jk)), this.hold.set(jk, new nG(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class fG {
      constructor(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZG;
        this.plans = kk, this.readInterior = Rk, this.sendRequest = jk, this.now = rk, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new pG, this.throttle = void 0, this.oneShots = void 0, this.listeners = new JG, this.redraw = null, this.size = new vG(jk, rk), this.oneShots = new HG(rk), this.throttle = new aG((kk => this.sendEchoed("throttle", kk)))
      }
      set(kk) {
        !kk.baf2RxOpen && this.raw && xG(this.raw.baf2RxAt) === xG(kk.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(kk), this.EA(kk)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(kk) {
        this.size.notTaken = kk
      }
      resize(kk) {
        this.raw && (this.size.lE(this.plans, this.raw.baf2RxAt, kk), this.EA(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const kk = this.raw.baf2RxAt;
        this.plans.setStarter(kk, !this.plans.showsStarter(kk)), this.EA(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.EA(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.EA(this.raw)
      }
      send(kk) {
        if (this.raw) {
          for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
          this.sendRequest(Zk(this.raw.baf2RxAt, kk, ...jk))
        }
      }
      tap(kk, Rk) {
        this.raw && this.oneShots.tap(kk, function(kk, Rk) {
          if ("start" === kk) return kk => 0 === (kk.baf2RxFlags & tk);
          if ("odConfirm" === kk) return kk => 0 !== (kk.baf2RxFlags & Xk);
          const jk = oG(Rk);
          return kk => oG(kk) !== jk
        }(kk, this.raw), Rk) && ("start" === kk && (this.startedAt = this.now()), this.EA(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(tk, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(kk, Rk) {
        if (!this.raw) return;
        const jk = kk === tk ? this.sendEchoed(Rk ? "scram" : "start") : this.sendEchoed("od", Rk ? 1 : 0);
        this.flags.set(kk, Rk, jk), Rk && kk === tk && this.throttle.assume(0, jk), this.EA(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(kk) {
        this.throttle.drag(kk), this.raw && this.EA(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.EA(this.raw)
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
        for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
        return this.sendRequest(Zk(this.raw.baf2RxAt, kk, ...jk)), new nG(this.now)
      }
      EA(kk) {
        var Rk;
        this.raw = kk;
        const jk = this.flags.shown(kk.baf2RxFlags),
          rk = {
            ...kk,
            baf2RxFlags: jk,
            baf2RxTarget: this.throttle.shown(kk.baf2RxTarget),
            baf2RxState: tG(kk, jk)
          },
          Yk = this.size.shown(rk.baf2RxDims),
          Qk = this.throttle.pendingFor(),
          wk = [this.throttle.pendingFor(kk.baf2RxTarget), this.flags.pendingFor(kk.baf2RxFlags), this.size.pendingFor(kk.baf2RxDims)].some((kk => null !== kk)),
          Tk = this.oneShots.busyIds(),
          ck = rk.baf2RxAt;
        let yk, Uk, Ak = null,
          Ck = [Math.max(0, Yk[0] - 2), Math.max(0, Yk[1] - 2), Math.max(0, Yk[2] - 2)];
        if (rk.baf2RxFormed) {
          const [kk, Rk, jk] = rk.baf2RxDims;
          Ck = [Math.max(0, kk - 2), Math.max(0, Rk - 2), Math.max(0, jk - 2)], yk = Array.from(rk.baf2RxCells, Number), Uk = `${Ck.join(",")}:${rk.baf2RxCells}`
        } else {
          var Ek;
          const kk = null === (Ek = this.plans.planAt(ck)) || void 0 === Ek ? void 0 : Ek.box,
            Rk = kk ? Xj(kk, "reactor", ...Yk) : oj(ck, 1, ...Yk, tj("reactor", Yk[0])),
            jk = this.readInterior(Rk);
          Ak = tT(Ck, jk), yk = jk, Uk = `${Ck.join(",")}:${jk.join("")}`
        }(null === (Rk = this.looksOf) || void 0 === Rk ? void 0 : Rk.key) !== Uk && (this.looksOf = {
          key: Uk,
          looks: fT(Ck, yk)
        }), this.view = {
          status: rk,
          dims: Yk,
          plan: Ak,
          inner: Ck,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(ck),
          odConfirmed: this.odConfirmed || 0 !== (rk.baf2RxFlags & ik),
          guide: this.plans.guideOn(),
          throttlePending: null !== Qk,
          pendingFlags: this.flags.pendingMask(),
          busy: Tk,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (wk || Tk.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.EA(this.raw)
        }), 250))
      }
    }
    class iG {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZG;
        this.plans = kk, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new JG, this.redraw = null, this.size = new vG(Rk, jk), this.oneShots = new HG(jk)
      }
      set(kk) {
        !kk.baf2BatOpen && this.view && xG(this.view.status.baf2BatAt) === xG(kk.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(kk), this.EA(kk)
      }
      tap(kk, Rk) {
        if (!this.view) return;
        const jk = XG(this.view.status);
        this.oneShots.tap(kk, (kk => XG(kk) !== jk), Rk) && this.EA(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(kk) {
        this.size.notTaken = kk
      }
      resize(kk) {
        this.view && (this.size.lE(this.plans, this.view.status.baf2BatAt, kk), this.EA(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.EA(this.view.status)
      }
      subscribe(kk) {
        return this.listeners.subscribe(kk)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      EA(kk) {
        const Rk = this.size.shown(kk.baf2BatDims),
          jk = this.oneShots.busyIds();
        this.view = {
          status: kk,
          dims: Rk,
          capacity: Rc(Rk, kk.baf2BatDims) ? kk.baf2BatCapacity : sT(...Rk),
          guide: this.plans.guideOn(),
          busy: jk
        }, this.listeners.notify(), jk.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.EA(this.view.status)
        }), 250))
      }
    }
    const VG = "buildAFactory2Game:";

    function sG() {
      var kk;
      const Rk = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!Rk) return null;
      const jk = Rk.querySelector(".ExitButton");
      return function(kk, Rk) {
        const jk = Rk ? Rk.left - 8 : kk.right;
        return {
          left: kk.left,
          top: kk.top,
          width: Math.max(0, jk - kk.left),
          height: kk.height
        }
      }(Rk.getBoundingClientRect(), null !== (kk = null === jk || void 0 === jk ? void 0 : jk.getBoundingClientRect()) && void 0 !== kk ? kk : null)
    }
    const uG = (0, rk.memo)((function(kk) {
      let {
        store: Rk
      } = kk;
      const {
        t: jk
      } = (0, GY.D)(), [Yk, Qk] = (0, rk.useState)((() => Rk.get())), [wk, Tk] = (0, rk.useState)((() => performance.now()));
      (0, rk.useEffect)((() => (Qk(Rk.get()), Rk.subscribe((() => {
        Qk(Rk.get()), Tk(performance.now())
      })))), [Rk]);
      const {
        alarm: ck,
        boomAt: yk
      } = Yk, Uk = null !== ck && null !== ck.secs, [Ak, Ck] = (0, rk.useState)(null);
      (0, rk.useEffect)((() => {
        if (!Uk) return;
        Ck(sG());
        const kk = setInterval((() => {
          Tk(performance.now()), Ck(sG())
        }), 250);
        return () => {
          clearInterval(kk)
        }
      }), [Uk]);
      const [Ek, Gk] = (0, rk.useState)(!1);
      return (0, rk.useEffect)((() => {
        if (yk === -1 / 0) return;
        Gk(!0);
        const kk = setTimeout((() => {
          Gk(!1)
        }), 1300);
        return () => {
          clearTimeout(kk)
        }
      }), [yk]), (0, UQ.jsxs)(UQ.Fragment, {
        children: [null !== ck && (0, UQ.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: jk(ck.hot ? `${VG}rxAlarmSiren` : `${VG}rxAlarmDamaged`, {
            amount: String(ck.damage)
          })
        }), null !== ck && null !== ck.secs && (0, UQ.jsx)("div", {
          className: Ak ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== Ak && void 0 !== Ak ? Ak : void 0,
          "aria-live": "assertive",
          children: jk(`${VG}rxAlarmCountdown`, {
            amount: String((Lk = ck.secs, Dk = wk - ck.receivedAt, Math.max(1, Math.ceil(Lk - Dk / 1e3))))
          })
        }), Ek && (0, UQ.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Lk, Dk
    }));
    class PG {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      UC(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const jk = kk.baf2RxAlarmAt.join(",");
        let rk = this.snapshot.boomAt;
        if (kk.baf2RxAlarmBoom) this.byReactor.delete(jk), rk = Rk;
        else if (kk.baf2RxAlarmDamage <= 0) this.byReactor.delete(jk);
        else {
          var Yk;
          this.byReactor.set(jk, {
            damage: kk.baf2RxAlarmDamage,
            secs: null !== (Yk = kk.baf2RxAlarmSecs) && void 0 !== Yk ? Yk : null,
            hot: !0 === kk.baf2RxAlarmHot,
            receivedAt: Rk
          })
        }
        this.EA(rk)
      }
      retain(kk) {
        let Rk = !1;
        for (const jk of [...this.byReactor.keys()]) kk.has(jk) || (this.byReactor.delete(jk), Rk = !0);
        Rk && this.EA(this.snapshot.boomAt)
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
      EA(kk) {
        let Rk = null;
        for (const jk of this.byReactor.values())(!Rk || jk.damage > Rk.damage) && (Rk = jk);
        this.snapshot = {
          alarm: Rk,
          boomAt: kk
        };
        for (const jk of this.listeners) jk()
      }
    }
    const mG = {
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

    function hG(kk) {
      return [kk[0], kk[1], kk[2]]
    }

    function gG(kk) {
      return `${kk[0]},${kk[1]},${kk[2]}`
    }
    class eG {
      constructor(kk) {
        if (this.plans = kk, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var kk;
            return {
              active: this.glows.flatMap((kk => {
                let {
                  record: Rk
                } = kk;
                return Rk ? [Rk] : []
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
      check(kk, Rk, jk) {
        const rk = new Set(Rk.map((kk => gG(kk.box.ctrl))));
        for (const wk of function(kk, Rk) {
            const jk = [],
              rk = new Map(kk);
            kk.clear();
            for (const Yk of Rk) {
              const Rk = sE(Yk.box.ctrl),
                Qk = Yk.formed ? Yk.level : 0;
              kk.set(Rk, Qk), Qk > 0 && 0 === rk.get(Rk) && jk.push(Yk)
            }
            return jk
          }(this.levels, this.plans.all())) rk.has(gG(wk.box.ctrl)) && this.show(kk, wk, "on", jk);
        const Yk = this.plans.lastFormed();
        if (null === Yk || Yk.receivedAt <= this.flashedAt) return null;
        this.flashedAt = Yk.receivedAt;
        const Qk = function(kk, Rk) {
          var jk;
          const rk = sE(kk);
          return null !== (jk = Rk.find((kk => sE(kk.box.ctrl) === rk))) && void 0 !== jk ? jk : null
        }(Yk.ctrl, Rk);
        return Qk && this.show(kk, Qk, "formed", jk), Qk
      }
      fade(kk, Rk) {
        0 !== this.glows.length && (this.glows = this.glows.filter((jk => {
          let {
            mesh: rk,
            glow: Yk,
            startMs: Qk,
            record: wk
          } = jk;
          const Tk = (Rk - Qk) / mG[Yk].ms;
          return Tk >= 1 ? (kk.disposeGameMesh(rk), wk && (wk.endMs = Rk), !1) : (kk.setGameMesh(rk, {
            visibility: "formed" === Yk ? 1 - Tk : Math.sin(Math.PI * Tk)
          }), !0)
        })))
      }
      dispose(kk) {
        for (const {
            mesh: jk
          }
          of this.glows) kk.disposeGameMesh(jk);
        this.glows = [], this.levels.clear();
        const Rk = "undefined" !== typeof window ? window : null;
        (null === Rk || void 0 === Rk ? void 0 : Rk.baf2Glows) === this.devAccessor && delete Rk.baf2Glows
      }
      show(kk, Rk, jk, rk) {
        const {
          lo: Yk,
          hi: Qk
        } = Cc(Rk.box);
        let wk = null;
        this.devLog && (wk = {
          glow: jk,
          ctrl: hG(Rk.box.ctrl),
          lo: hG(Yk),
          hi: hG(Qk),
          startMs: rk,
          endMs: null
        }, this.devLog.push(wk), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(kk, jk, (0, hE.v)(Yk, Qk, mG[jk].thick)),
          glow: jk,
          startMs: rk,
          record: wk
        })
      }
      build(kk, Rk, jk) {
        const rk = (0, hE.p)(kk, jk, {
          rgb: mG[Rk].colour,
          alpha: 1
        });
        return kk.setGameMesh(rk, {
          visibility: 0
        }), rk
      }
    }
    const WG = 1 / .6,
      OG = {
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
        blendMode: LT.g.Standard,
        soft: !0
      },
      MG = {
        ...OG,
        size: [.25, .4],
        count: 2
      };

    function kL(kk) {
      return {
        colours: [kk, kk],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: LT.g.Add,
        soft: !1
      }
    }
    const RL = kL([150, 225, 255]),
      jL = kL([185, 145, 255]),
      rL = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function YL(kk) {
      const Rk = nR[kk];
      return null === Rk.fuelSlot || gR(Rk) ? rL.includes(kk) ? jL : RL : OG
    }
    const QL = {
        kind: "smokePuff"
      },
      wL = [.2, .025, .2];

    function TL(kk, Rk) {
      const [
        [jk, rk, Yk],
        [Qk, wk, Tk]
      ] = kk.colours;
      return {
        texture: kk.soft ? QL : "square_particle",
        capacity: Rk,
        minLifeTime: kk.life[0] / WG,
        maxLifeTime: kk.life[1] / WG,
        minEmitPower: kk.power[0] * WG,
        maxEmitPower: kk.power[1] * WG,
        minSize: kk.size[0],
        maxSize: kk.size[1],
        emitRate: 0,
        gravity: [0, kk.lift * WG * WG, 0],
        dir1: [-kk.spread, 1, -kk.spread],
        dir2: [kk.spread, 1, kk.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [jk, rk, Yk, kk.alpha],
          maxColor: [Qk, wk, Tk, kk.alpha]
        }, {
          timeFraction: 1,
          minColor: [jk, rk, Yk, 0],
          maxColor: [Qk, wk, Tk, 0]
        }],
        blendMode: kk.blendMode
      }
    }
    class cL {
      constructor(kk) {
        this.fixed = kk, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(kk, Rk, jk) {
        var rk;
        if (jk === this.lastFrame) return !1;
        this.lastFrame = jk;
        const Yk = this.at;
        Yk[0] = Rk[0] + .5, Yk[1] = Rk[1] + 1.025, Yk[2] = Rk[2] + .5;
        const Qk = null !== (rk = this.fixed) && void 0 !== rk ? rk : Tk() ? MG : OG;
        let wk = this.particles.get(Qk);
        return wk || (wk = kk.createParticles(function(kk) {
          return TL(kk, Math.ceil(12 * kk.count * kk.life[1]) + kk.count)
        }(Qk), {
          pos: Yk,
          half: wL
        }), this.particles.set(Qk, wk)), wk.moveTo(Yk), wk.emit(Qk.count), !0
      }
      dispose() {
        for (const kk of this.particles.values()) kk.stop();
        this.particles.clear()
      }
    }
    class yL {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(kk) {
        this.indexed = !0;
        for (const Rk of BR) {
          const jk = YL(Rk);
          for (let rk = 1; rk <= 4; rk++) {
            const Yk = kk.blockNameToBlockId(`${Rk}|meta|rot${rk}|Running`, !0);
            if (null === Yk) continue;
            let Qk = this.pufferIndexByStyle.get(jk);
            void 0 === Qk && (Qk = this.pufferList.push(new cL(jk === OG ? null : jk)) - 1, this.pufferIndexByStyle.set(jk, Qk)), this.pufferIndexById[Yk] = Qk + 1
          }
        }
      }
      onAfterRender(kk, Rk) {
        this.indexed || this.index(kk);
        const jk = performance.now(),
          rk = 0 === this.lastMs ? 0 : Math.min(jk - this.lastMs, 250) / 1e3;
        this.lastMs = jk, this.frame++, kk.particlesEnabled() ? (this.scan(kk, Rk), this.puff(kk, rk)) : this.sources = []
      }
      dispose() {
        for (const kk of this.pufferList) kk.dispose();
        this.sources = [], this.found = []
      }
      scan(kk, Rk) {
        0 === this.scanRow && (this.origin = [Math.floor(Rk[0]) - 12, Math.floor(Rk[1]) - 6, Math.floor(Rk[2]) - 12]);
        const jk = Math.min(this.scanRow + 16, 325),
          [rk, Yk, Qk] = this.origin,
          wk = this.hits;
        wk.length = 0;
        for (let Tk = this.scanRow; Tk < jk; Tk++) {
          const Rk = rk + Tk % 25,
            jk = Yk + Math.floor(Tk / 25);
          kk.scanBlocks(Rk, jk, Qk, Rk + 1, jk + 1, Qk + 25, this.pufferIndexById, wk)
        }
        for (let Tk = 0; Tk < wk.length; Tk += 4) {
          const kk = wk[Tk + 3];
          this.found.push({
            pos: [wk[Tk], wk[Tk + 1], wk[Tk + 2]],
            wT: kk,
            puffer: this.pufferList[this.pufferIndexById[kk] - 1]
          })
        }
        this.scanRow = jk, 325 === jk && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(kk, Rk) {
        const jk = this.sources.length;
        if (0 !== jk) {
          this.budget = Math.min(this.budget + Math.min(jk / 1.2, 12) * Rk, 2);
          for (let Rk = 0; Rk < jk && this.budget >= 1; Rk++) {
            const Rk = this.sources[this.cursor % jk];
            this.cursor = (this.cursor + 1) % jk, kk.getBlockId(Rk.pos[0], Rk.pos[1], Rk.pos[2]) === Rk.wT && (Rk.puffer.puff(kk, Rk.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const UL = {
        ...kL([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      AL = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function CL(kk) {
      return 0 === kk.spots.length ? 0 : Math.min(1 * kk.level, 4)
    }

    function EL(kk) {
      return 0 === kk.glass.length ? 0 : Math.min(.75 * kk.level, 3)
    }

    function GL(kk) {
      return `${kk.ctrl.join(",")}:${kk.rot}:${kk.cu},${kk.cv}:${kk.w},${kk.h},${kk.d}`
    }

    function LL(kk, Rk) {
      const jk = Rk.w - 2,
        rk = Rk.h - 2,
        Yk = Rk.d - 2,
        Qk = [];
      for (let wk = 0; wk < jk * rk * Yk; wk++) {
        const Tk = wk % jk,
          ck = Math.floor(wk / jk) % Yk,
          yk = Math.floor(wk / (jk * Yk));
        if (Tk > 0 && Tk < jk - 1 && ck > 0 && ck < Yk - 1 && yk > 0 && yk < rk - 1) continue;
        const Uk = Vj(Rk, mj(Rk, wk)),
          Ak = AG(kk, Uk);
        if (null !== Ak && "Fuel Rod" === lj(Ak))
          for (const Rk of AL) {
            const jk = [Uk[0] + Rk[0], Uk[1] + Rk[1], Uk[2] + Rk[2]];
            bL(kk, jk) && Qk.push(BL(jk, Rk))
          }
      }
      return Qk
    }

    function DL(kk, Rk) {
      const {
        lo: jk,
        hi: rk
      } = Cc(Rk), Yk = [];
      for (let Qk = jk[0]; Qk < rk[0]; Qk++)
        for (let Rk = jk[1]; Rk < rk[1]; Rk++) {
          const wk = Qk === jk[0] || Qk === rk[0] - 1 || Rk === jk[1] || Rk === rk[1] - 1 ? 1 : Math.max(1, rk[2] - 1 - jk[2]);
          for (let Tk = jk[2]; Tk < rk[2]; Tk += wk) {
            const wk = [Qk, Rk, Tk];
            if (!bL(kk, wk)) continue;
            const ck = Qk === jk[0] ? AL[1] : Qk === rk[0] - 1 ? AL[0] : Tk === jk[2] ? AL[5] : Tk === rk[2] - 1 ? AL[4] : Rk === jk[1] ? AL[3] : AL[2];
            Yk.push(BL(wk, ck))
          }
        }
      return Yk
    }

    function bL(kk, Rk) {
      const jk = AG(kk, Rk);
      return null !== jk && "Reactor Glass" === lj(jk)
    }

    function BL(kk, Rk) {
      return [
        [kk[0] + .5 + .55 * Rk[0], kk[1] + .5 + .55 * Rk[1], kk[2] + .5 + .55 * Rk[2]],
        [0 === Rk[0] ? .4 : .02, 0 === Rk[1] ? .4 : .02, 0 === Rk[2] ? .4 : .02]
      ]
    }
    class IL {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(kk, Rk, jk, rk) {
        const Yk = [],
          Qk = new Set;
        for (const yk of Rk) {
          var wk, Tk, ck;
          const {
            box: Rk
          } = yk;
          if ("reactor" !== yk.kind || yk.level <= 0 || (Rk.ctrl[0] - jk[0]) ** 2 + (Rk.ctrl[1] - jk[1]) ** 2 + (Rk.ctrl[2] - jk[2]) ** 2 > 576) continue;
          const Uk = GL(Rk);
          Qk.add(Uk);
          let Ak = this.spots.get(Uk);
          if ((!Ak || rk - Ak.at > 3e3) && (Ak = {
              at: rk,
              spots: LL(kk, Rk),
              glass: DL(kk, Rk)
            }, this.spots.set(Uk, Ak)), 0 === Ak.spots.length && 0 === Ak.glass.length) continue;
          const Ck = this.sparking.find((kk => kk.key === Uk));
          Yk.push({
            key: Uk,
            level: yk.level,
            spots: Ak.spots,
            glass: Ak.glass,
            budget: null !== (wk = null === Ck || void 0 === Ck ? void 0 : Ck.budget) && void 0 !== wk ? wk : 0,
            cursor: null !== (Tk = null === Ck || void 0 === Ck ? void 0 : Ck.cursor) && void 0 !== Tk ? Tk : 0,
            glassBudget: null !== (ck = null === Ck || void 0 === Ck ? void 0 : Ck.glassBudget) && void 0 !== ck ? ck : 0
          })
        }
        for (const yk of this.spots.keys()) Qk.has(yk) || this.spots.delete(yk);
        this.sparking = Yk
      }
      emit(kk, Rk, jk) {
        var rk;
        if (0 === this.sparking.length || !kk.particlesEnabled() || jk === this.lastFrame) return;
        this.lastFrame = jk;
        let Yk = 0,
          Qk = 0;
        for (const Gk of this.sparking) Yk += CL(Gk), Qk += EL(Gk);
        const wk = Yk > 8 ? 8 / Yk : 1,
          Tk = Qk > 6 ? 6 / Qk : 1;
        let ck, yk = null,
          Uk = null;
        for (const Gk of this.sparking) Gk.budget = Math.min(Gk.budget + CL(Gk) * wk * Rk, 2), Gk.budget >= 1 && (!yk || Gk.budget > yk.budget) && (yk = Gk), Gk.glassBudget = Math.min(Gk.glassBudget + EL(Gk) * Tk * Rk, 2), Gk.glassBudget >= 1 && (!Uk || Gk.glassBudget > Uk.glassBudget) && (Uk = Gk);
        if (yk) yk.budget--, ck = yk.spots[yk.cursor++ % yk.spots.length];
        else {
          if (!Uk) return;
          Uk.glassBudget--, ck = Uk.glass[Math.floor(Math.random() * Uk.glass.length)]
        }
        const [Ak, Ck] = ck, Ek = null !== (rk = this.emitter) && void 0 !== rk ? rk : this.create(kk, Ak, Ck);
        Ek.moveTo(Ak, Ck), Ek.emit(UL.count)
      }
      dispose() {
        var kk;
        null === (kk = this.emitter) || void 0 === kk || kk.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(kk, Rk, jk) {
        const rk = Math.ceil(14 * UL.count * UL.life[1]) + UL.count;
        return this.emitter = kk.createParticles(TL(UL, rk), {
          pos: Rk,
          half: jk
        }), this.emitter
      }
    }
    const dL = [2, 3.2],
      lL = 1 / 3,
      SL = 1 / .6,
      qL = {
        texture: QL,
        capacity: Math.ceil(18 * dL[1]) + 4,
        minLifeTime: dL[0] / SL,
        maxLifeTime: dL[1] / SL,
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
        blendMode: LT.g.Standard
      };
    class nL {
      constructor(kk) {
        this.plans = kk, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new IL, this.frame = 0, this.outline = new eG(kk)
      }
      onAfterRender(kk, Rk, jk) {
        const rk = performance.now(),
          Yk = 0 === this.lastMs ? 0 : Math.min(rk - this.lastMs, 250) / 1e3;
        if (this.lastMs = rk, this.outline.fade(kk, rk), this.puff(kk, Yk, jk), this.sparks.emit(kk, Yk, this.frame++), rk - this.lastCheckMs < 150) return;
        this.lastCheckMs = rk;
        const Qk = this.plans.all().filter((kk => kk.formed && KL(kk.box.ctrl, jk) <= 4096));
        this.plumes = Qk.filter((kk => "reactor" === kk.kind && kk.level > 0)).map((kk => ({
          box: kk.box,
          level: kk.level
        }))), this.updateHums(kk, Rk, Qk, jk), this.sparks.update(kk, Qk, jk, rk), this.chimeFormed(kk, Rk, Qk, rk)
      }
      dispose(kk) {
        var Rk;
        this.outline.dispose(kk), null === (Rk = this.steam) || void 0 === Rk || Rk.dispose(), this.steam = null, this.sparks.dispose();
        for (const jk of this.hums.values()) jk.stop();
        this.hums.clear()
      }
      chimeFormed(kk, Rk, jk, rk) {
        const Yk = this.outline.check(kk, jk, rk);
        Yk && kk.playSound(Rk, "exp_levelup", .6, 1, {
          lk: [Yk.box.ctrl[0] + .5, Yk.box.ctrl[1], Yk.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(kk, Rk, jk) {
        const rk = this.plumes;
        if (0 === rk.length || !kk.particlesEnabled()) return void(this.plumeBudget = 0);
        const Yk = rk.reduce(((kk, Rk) => kk + 3 * Rk.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + Yk * Rk, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Qk = this.plumeCursor % (Yk / 3);
        this.plumeCursor++;
        let wk = rk[0];
        for (const Ak of rk) {
          if (Qk < Ak.level) {
            wk = Ak;
            break
          }
          Qk -= Ak.level
        }
        const {
          lo: Tk,
          hi: ck
        } = Cc(wk.box);
        if (function(kk, Rk, jk) {
            const rk = Math.max(kk[0] - jk[0], 0, jk[0] - Rk[0]),
              Yk = Math.max(kk[2] - jk[2], 0, jk[2] - Rk[2]);
            return Math.hypot(rk, jk[1] - Rk[1], Yk)
          }(Tk, ck, jk) < 6 && Math.random() > lL) return;
        const yk = [(Tk[0] + ck[0]) / 2, ck[1] + .05, (Tk[2] + ck[2]) / 2],
          Uk = [(ck[0] - Tk[0]) / 2 - .5, .05, (ck[2] - Tk[2]) / 2 - .5];
        this.steam ??= kk.createParticles(qL, {
          pos: yk,
          half: Uk
        }), this.steam.moveTo(yk, Uk), this.steam.emit(1)
      }
      updateHums(kk, Rk, jk, rk) {
        const Yk = new Map;
        for (const wk of jk) "reactor" === wk.kind && wk.level > 0 && KL(wk.box.ctrl, rk) <= 576 && Yk.set(`${Qk=wk.box.ctrl,`${Qk[0]},${Qk[1]},${Qk[2]}`}:${wk.level}`, wk);
        var Qk;
        for (const [wk, Tk] of this.hums) Yk.has(wk) || (Tk.stop(), this.hums.delete(wk));
        for (const [wk, Tk] of Yk) {
          if (this.hums.has(wk)) continue;
          const {
            lo: jk,
            hi: rk
          } = Cc(Tk.box), Yk = [(jk[0] + rk[0]) / 2, jk[1], (jk[2] + rk[2]) / 2], Qk = kk.playSound(Rk, "rocketEngineLoop", .08 + .06 * Tk.level, .55, {
            lk: Yk,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Qk && this.hums.set(wk, Qk)
        }
      }
    }

    function KL(kk, Rk) {
      return (kk[0] - Rk[0]) ** 2 + (kk[1] - Rk[1]) ** 2 + (kk[2] - Rk[2]) ** 2
    }
    class aL {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      UC(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const rk = [kk.baf2BombAt[0], kk.baf2BombAt[1], kk.baf2BombAt[2]],
          Yk = kk.baf2BombR;
        if (kk.baf2BombBoom) {
          const kk = Math.hypot(Rk[0] - rk[0], Rk[1] - rk[1], Rk[2] - rk[2]);
          this.EA({
            fuse: null,
            blast: {
              at: rk,
              r: Yk,
              receivedAt: jk,
              distance: kk,
              flash: kk <= 3 * Yk
            }
          })
        } else this.EA({
          ...this.snapshot,
          fuse: kk.baf2BombMs > 0 ? {
            at: rk,
            r: Yk,
            endsAt: jk + kk.baf2BombMs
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
      EA(kk) {
        this.snapshot = kk;
        for (const Rk of this.listeners) Rk()
      }
    }
    const pL = (0, rk.memo)((function(kk) {
      var Rk;
      let {
        store: jk
      } = kk;
      const {
        t: Yk
      } = (0, GY.D)(), [Qk, wk] = (0, rk.useState)((() => jk.get())), [Tk, ck] = (0, rk.useState)((() => performance.now()));
      (0, rk.useEffect)((() => (wk(jk.get()), jk.subscribe((() => {
        wk(jk.get()), ck(performance.now())
      })))), [jk]);
      const {
        fuse: yk,
        blast: Uk
      } = Qk;
      (0, rk.useEffect)((() => {
        if (!yk) return;
        const kk = setInterval((() => {
          ck(performance.now())
        }), 250);
        return () => {
          clearInterval(kk)
        }
      }), [yk]);
      const [Ak, Ck] = (0, rk.useState)(!1);
      (0, rk.useEffect)((() => {
        if (null === Uk || void 0 === Uk || !Uk.flash) return;
        Ck(!0);
        const kk = setTimeout((() => {
          Ck(!1)
        }), 2500);
        return () => {
          clearTimeout(kk)
        }
      }), [Uk]);
      const Ek = yk ? function(kk, Rk) {
        return kk.endsAt <= Rk ? 0 : Math.ceil((kk.endsAt - Rk) / 1e3)
      }(yk, Tk) : 0;
      return (0, UQ.jsxs)(UQ.Fragment, {
        children: [Ek > 0 && (0, UQ.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: Yk("buildAFactory2Game:bombCountdown", {
            amount: String(Ek),
            radius: String(null !== (Rk = null === yk || void 0 === yk ? void 0 : yk.r) && void 0 !== Rk ? Rk : 0)
          })
        }), Ak && (0, UQ.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function zL(kk) {
      const Rk = Math.min(4, Math.max(1, kk / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * kk / 4)),
        capSpread: Math.min(5 * kk / 8, 24 * Rk),
        capThick: 6 * Rk,
        stemHalfWidth: 3 * Rk,
        puffScale: Rk
      }
    }
    class FL {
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
    const HL = 1 / .6,
      ZL = [.2, .1, .2],
      oL = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      tL = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: LT.g.Standard,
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
      XL = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: LT.g.Standard,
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
      xL = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: LT.g.Standard,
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
      JL = {
        texture: QL,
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
        blendMode: LT.g.Add
      };
    class NL {
      constructor(kk) {
        this.store = kk, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new FL, this.timers = []
      }
      onAfterRender(kk, Rk) {
        const jk = performance.now(),
          rk = 0 === this.lastMs ? 0 : Math.min(jk - this.lastMs, 250) / 1e3;
        this.lastMs = jk;
        const {
          fuse: Yk,
          blast: Qk
        } = this.store.get();
        null !== Qk && Qk !== this.shownBlast && (this.shownBlast = Qk, this.startBlast(kk, Rk, Qk, jk));
        const wk = kk.particlesEnabled();
        null !== Yk && Yk.endsAt > jk && wk ? this.emitBeacon(kk, Yk, rk, jk) : this.beaconBudget = 0, null !== this.cloud && (jk - this.cloud.startMs > 33e3 ? this.disposeCloud(kk) : (this.far.hold(kk), wk && this.emitCloud(kk, rk, jk)))
      }
      dispose(kk) {
        var Rk;
        null === (Rk = this.beacon) || void 0 === Rk || Rk.dispose(), this.beacon = null, this.disposeCloud(kk);
        for (const jk of this.timers) clearTimeout(jk);
        this.timers.length = 0
      }
      emitBeacon(kk, Rk, jk, rk) {
        const Yk = Rk.endsAt - rk < 5e3 ? 350 : 1e3,
          Qk = .5 + .5 * Math.sin(2 * Math.PI * rk / Yk);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Qk * jk, 4), this.beaconBudget < 1) return;
        const wk = Math.floor(this.beaconBudget);
        this.beaconBudget -= wk;
        const [Tk, ck, yk] = Rk.at, Uk = [Tk + .5, ck + 1.1, yk + .5];
        this.beacon ??= kk.createParticles(JL, {
          pos: Uk,
          half: ZL
        }), this.beacon.moveTo(Uk), this.beacon.emit(wk)
      }
      startBlast(kk, Rk, jk, rk) {
        var Yk;
        null === (Yk = this.beacon) || void 0 === Yk || Yk.dispose(), this.beacon = null, this.disposeCloud(kk);
        const Qk = (0, ET.isMobile)() ? .5 : 1;
        this.streams = [tL, XL, xL].map((kk => {
          const Rk = Math.round(kk.count * Qk);
          return {
            spec: kk,
            particles: null,
            rate: Rk / ((kk.toMs - kk.fromMs) / 1e3),
            budget: 0,
            left: Rk
          }
        })), this.cloud = {
          blast: jk,
          startMs: rk
        };
        const wk = Math.max(.25, 1 - jk.distance / (6 * jk.r)),
          Tk = jk.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [jk, rk, Yk] of oL) fL(kk, Rk, jk, wk * rk, Yk)
        }), Tk))
      }
      emitCloud(kk, Rk, jk) {
        const {
          blast: rk,
          startMs: Yk
        } = this.cloud, Qk = jk - Yk, [wk, Tk, ck] = rk.at, yk = zL(rk.r);
        for (const Uk of this.streams) {
          const {
            spec: jk
          } = Uk;
          if (Uk.left <= 0 || Qk < jk.fromMs) continue;
          Uk.budget += Uk.rate * Rk;
          const Yk = Math.min(Math.floor(Uk.budget), Uk.left);
          if (Yk < 1) continue;
          Uk.budget -= Yk, Uk.left -= Yk;
          const Ak = Uk.particles ??= this.createStream(kk, jk, rk);
          if (jk === tL) {
            const kk = yk.stemHalfWidth;
            Ak.moveTo([wk, Tk + 1, ck], [kk, 1, kk])
          } else if (jk === XL) {
            const kk = yk.capSpread * Math.min(1, (Qk - jk.fromMs) / 3e3),
              Rk = Math.sqrt(Math.random()),
              rk = 2 * Math.random() * Math.PI,
              Yk = Math.cos(rk) * Rk,
              Uk = Math.sin(rk) * Rk,
              Ck = wk + Yk * kk,
              Ek = ck + Uk * kk,
              Gk = yk.capThick,
              Lk = Tk + yk.capHeight + Gk * (1 - Rk * Rk) * 2;
            Ak.setDirections([.7 * Yk, .05, .7 * Uk], [Yk, .2, Uk]), Ak.moveTo([Ck, Lk, Ek], [Gk, Gk, Gk])
          } else {
            this.ringAngle += 2.39996;
            const kk = Math.cos(this.ringAngle),
              Rk = Math.sin(this.ringAngle);
            Ak.setDirections([kk, .05, Rk], [kk, .1, Rk]), Ak.moveTo([wk + 2 * kk, Tk + .5, ck + 2 * Rk], [0, .5, 0])
          }
          Ak.emit(Yk)
        }
      }
      createStream(kk, Rk, jk) {
        const {
          r: rk
        } = jk, Yk = Math.max(Rk.life[0], rk / 25), Qk = Rk === xL ? [.9 * Yk, Yk] : Rk.life, wk = zL(rk), Tk = Rk === xL ? 1 : wk.puffScale, ck = {
          texture: QL,
          capacity: Rk.count + 4,
          minLifeTime: Qk[0] / HL,
          maxLifeTime: Qk[1] / HL,
          minSize: Rk.size[0] * Tk,
          maxSize: Rk.size[1] * Tk,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, Rk.gravity * HL * HL, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: Rk.from[0],
            maxColor: Rk.from[1]
          }, {
            timeFraction: .6,
            minColor: vL(Rk.from[0], Rk.to[0]),
            maxColor: vL(Rk.from[1], Rk.to[1])
          }, {
            timeFraction: 1,
            minColor: Rk.to[0],
            maxColor: Rk.to[1]
          }],
          blendMode: Rk.blend
        };
        if (Rk === tL) {
          const kk = wk.capHeight / ((Qk[0] + Qk[1]) / 2);
          ck.minEmitPower = .9 * kk * HL, ck.maxEmitPower = 1.05 * kk * HL, ck.dir1 = [-.1, 1, -.1], ck.dir2 = [.1, 1, .1]
        } else Rk === XL ? (ck.minEmitPower = 1.2, ck.maxEmitPower = 2, ck.dir1 = [-1, .05, -1], ck.dir2 = [1, .2, 1]) : (ck.minEmitPower = 39.583333333333336, ck.maxEmitPower = 41.66666666666667, ck.dir1 = [1, 0, 0], ck.dir2 = [1, 0, 0]);
        return kk.createParticles(ck, {
          pos: jk.at
        })
      }
      disposeCloud(kk) {
        for (const jk of this.streams) {
          var Rk;
          null === (Rk = jk.particles) || void 0 === Rk || Rk.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(kk)
      }
    }

    function vL(kk, Rk) {
      return [(kk[0] + Rk[0]) / 2, (kk[1] + Rk[1]) / 2, (kk[2] + Rk[2]) / 2, .75 * kk[3]]
    }

    function fL(kk, Rk, jk, rk, Yk) {
      try {
        kk.playSound(Rk, jk, rk, Yk)
      } catch (Qk) {
        console.error(Qk)
      }
    }
    const iL = {
        capacity: 720,
        perS: 100
      },
      VL = {
        capacity: 320,
        perS: 44
      };
    class sL {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(kk, Rk) {
        this.zone = {
          centre: [...kk.centre],
          r: kk.r,
          band: kk.band ? [kk.band[0], kk.band[1]] : void 0
        }, this.endsAt = Rk
      }
      stop() {
        this.zone = null
      }
      UC(kk, Rk) {
        const {
          baf2FalloutMs: jk,
          baf2FalloutAt: rk,
          baf2FalloutR: Yk,
          baf2FalloutY: Qk
        } = kk;
        jk > 0 && rk && void 0 !== Yk ? this.start({
          centre: rk,
          r: Yk,
          band: Qk
        }, Rk + jk) : this.stop()
      }
      perS(kk, Rk, jk) {
        const rk = this.zone;
        if (!rk) return 0;
        const Yk = this.endsAt - kk;
        return Yk <= 0 ? (this.zone = null, 0) : rk.band && (Rk[1] < rk.band[0] || Rk[1] > rk.band[1]) || Math.hypot(Rk[0] - rk.centre[0], Rk[2] - rk.centre[2]) > rk.r ? 0 : jk.perS * Math.min(1, Yk / 5e3)
      }
    }
    const uL = [5, 7],
      PL = [24, 8, 24],
      mL = .5,
      hL = 1 / .6,
      gL = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class eL {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ET.isMobile)();
        this.state = new sL, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(kk) {
          return kk ? VL : iL
        }(kk)
      }
      startFallout(kk, Rk) {
        this.state.start(kk, Rk)
      }
      stopFallout() {
        this.state.stop()
      }
      UC(kk) {
        this.state.UC(kk, performance.now())
      }
      onAfterRender(kk, Rk) {
        var jk;
        const rk = performance.now(),
          Yk = 0 === this.lastMs ? 0 : Math.min(rk - this.lastMs, 250) / 1e3;
        this.lastMs = rk;
        const Qk = this.state.perS(rk, Rk, this.tier);
        if (Qk <= 0 || !kk.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Qk * Yk, Qk / 4);
        const wk = Math.floor(this.budget);
        if (wk < 1) return;
        this.budget -= wk;
        const Tk = this.at;
        Tk[0] = Rk[0], Tk[1] = Rk[1] + 12, Tk[2] = Rk[2];
        const ck = null !== (jk = this.systems) && void 0 !== jk ? jk : this.create(kk, Tk),
          yk = this.amounts;
        yk[0] = 0, yk[1] = 0;
        for (let Uk = 0; Uk < wk; Uk++) yk[Math.random() < .3 ? 1 : 0]++;
        for (let Uk = 0; Uk < ck.length; Uk++) yk[Uk] > 0 && (ck[Uk].moveTo(Tk, PL), ck[Uk].emit(yk[Uk]))
      }
      dispose() {
        for (const Rk of null !== (kk = this.systems) && void 0 !== kk ? kk : []) {
          var kk;
          Rk.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(kk, Rk) {
        return this.systems = gL.map((jk => {
          let {
            rgba: [rk, Yk, Qk, wk],
            share: Tk
          } = jk;
          const ck = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * Tk),
            minLifeTime: uL[0] / hL,
            maxLifeTime: uL[1] / hL,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [mL, -1, mL],
            colorGradients: [{
              timeFraction: 0,
              minColor: [rk, Yk, Qk, 0]
            }, {
              timeFraction: .15,
              minColor: [rk, Yk, Qk, wk]
            }, {
              timeFraction: .8,
              minColor: [rk, Yk, Qk, wk]
            }, {
              timeFraction: 1,
              minColor: [rk, Yk, Qk, 0]
            }],
            blendMode: LT.g.Standard
          };
          return kk.createParticles(ck, {
            pos: Rk,
            half: PL
          })
        })), this.systems
      }
    }
    const WL = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function OL(kk) {
      const Rk = /\|rot(\d)/.exec(kk);
      return WL[Rk ? Number(Rk[1]) : 1]
    }
    var ML = jk(774),
      kD = jk(45576);
    const RD = new Set(ML.p);

    function jD(kk) {
      if (-2 !== kk.count) return null;
      const Rk = Ok(kk.item);
      return null !== Rk && RD.has(Rk) ? Rk : null
    }

    function rD(kk) {
      const {
        width: Rk,
        height: jk
      } = (0, kD.d)(kk).hitBoxDimensions;
      return .55 / Math.max(Rk, jk)
    }

    function YD(kk, Rk, jk) {
      if (!jk) return !1;
      const rk = kk[0] + .5 - Rk[0],
        Yk = kk[1] + .5 - Rk[1],
        Qk = kk[2] + .5 - Rk[2];
      return rk * rk + Yk * Yk + Qk * Qk <= 576
    }

    function QD(kk, Rk) {
      return Math.atan2(kk[0], kk[2]) + Math.PI + Rk
    }

    function wD(kk, Rk) {
      const jk = 2 * Math.PI;
      return (kk + jk * Rk / 1e4) % jk
    }
    class TD {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = kk, this.now = Rk, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = kk.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(kk, Rk) {
        if (0 === this.farms.size) return;
        const jk = this.now(),
          rk = Number.isNaN(this.frameMs) ? 0 : Math.min(jk - this.frameMs, 100);
        this.frameMs = jk, jk - this.checkedMs >= 1e3 && (this.checkedMs = jk, this.check(kk, Rk));
        for (const Yk of this.farms.values()) Yk.shown && Yk.running && null !== Yk.model && rk > 0 && (Yk.spin = wD(Yk.spin, rk), Yk.model.setPose(Yk.feet, QD(Yk.front, Yk.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const kk of this.farms.values()) this.drop(kk);
        this.farms.clear()
      }
      sync() {
        const kk = new Set;
        for (const Rk of this.labels.list()) {
          const jk = jD(Rk);
          if (null === jk) continue;
          kk.add(Rk.key);
          const rk = this.farms.get(Rk.key);
          if ((null === rk || void 0 === rk ? void 0 : rk.mob) === jk) continue;
          rk && this.drop(rk);
          const [Yk, Qk, wk] = Rk.pos;
          this.farms.set(Rk.key, {
            pos: Rk.pos,
            feet: [Yk + .5, Qk + 1, wk + .5],
            mob: jk,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [Rk, jk] of this.farms) kk.has(Rk) || (this.drop(jk), this.farms.delete(Rk));
        this.checkedMs = -1 / 0
      }
      check(kk, Rk) {
        for (const jk of this.farms.values()) {
          const [rk, Yk, Qk] = jk.pos, wk = AG(kk, jk.pos);
          null !== wk && lj(wk) === uk && YD(jk.pos, Rk, "Air" === AG(kk, [rk, Yk + 1, Qk])) ? (jk.running = wk.endsWith("|Running"), jk.front = OL(wk), null === jk.model && (jk.model = kk.createMobModel(jk.mob, rD(jk.mob)), null === jk.model) || (jk.model.setPose(jk.feet, QD(jk.front, jk.spin)), jk.shown || (jk.model.setVisible(!0), jk.shown = !0))) : (jk.shown && null !== jk.model && jk.model.setVisible(!1), jk.shown = !1)
        }
      }
      drop(kk) {
        var Rk;
        null === (Rk = kk.model) || void 0 === Rk || Rk.dispose(), kk.model = null, kk.shown = !1
      }
    }
    class cD {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(kk) {
        var Rk;
        this.island = kk.baf2ColIsland, this.islandSite = (Rk = kk.baf2ColSite) && 8 === Rk.length ? {
          spawnXZ: [Rk[0], Rk[1]],
          coreXZ: [Rk[2], Rk[3]],
          minXZ: [Rk[4], Rk[5]],
          maxXZ: [Rk[6], Rk[7]]
        } : null, this.views = kk.baf2ColList.map((kk => ({
          entry: AR(kk)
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
        var Rk;
        return null === (Rk = this.views.find((Rk => {
          let {
            entry: jk
          } = Rk;
          return jk.focus[0] === kk[0] && jk.focus[1] === kk[1] + 1 && jk.focus[2] === kk[2]
        }))) || void 0 === Rk ? void 0 : Rk.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(kk, Rk) {
        return bc(this.entries(), kk, Rk)
      }
      lookSource() {
        return {
          handles: kk => rr(kk) >= 0 || Yr(kk),
          line: (kk, Rk) => this.lookLine(kk, Rk),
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
    const yD = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((kk => kk / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((kk => [kk, kk + 1, kk + 2, kk, kk + 2, kk + 3]))
    };

    function UD(kk, Rk, jk, rk, Yk, Qk, wk) {
      let Tk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const ck = Math.cos(Tk),
        yk = Math.sin(Tk),
        Uk = kk.positions.length / 3,
        {
          positions: Ak,
          indices: Ck
        } = yD;
      for (let Ek = 0; Ek < Ak.length; Ek += 3) {
        const Tk = Ak[Ek] * Yk,
          Uk = Ak[Ek + 2] * wk;
        kk.positions.push(Rk + Tk * ck + Uk * yk, jk + Ak[Ek + 1] * Qk, rk - Tk * yk + Uk * ck)
      }
      for (const Ek of Ck) kk.indices.push(Uk + Ek)
    }

    function AD(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return Rk < 1 ? {
        rgb: kk,
        alpha: Rk
      } : {
        rgb: kk,
        alpha: 1,
        opaque: !0
      }
    }
    class CD {
      constructor(kk, Rk) {
        this.style = kk, this.perSource = Rk, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(kk) {
        this.sources = kk, 0 === kk.length && (this.budget = 0)
      }
      vA(kk, Rk, jk) {
        const rk = this.sources.length;
        if (0 !== rk) {
          var Yk, Qk;
          this.budget = Math.min(this.budget + (Yk = rk, Qk = this.perSource, Math.min(Yk * Qk, Zc) * Rk), 2);
          for (let Rk = 0; Rk < rk && this.budget >= 1; Rk++) {
            const Rk = this.sources[this.cursor % rk];
            this.cursor = (this.cursor + 1) % rk;
            if (!(Math.max(Math.abs(Rk.x - jk[0]), Math.abs(Rk.y - jk[1]), Math.abs(Rk.z - jk[2])) > 32)) return this.puff(kk, Rk), void this.budget--
          }
        }
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.dispose(), this.particles = null, this.sources = []
      }
      puff(kk, Rk) {
        let {
          x: jk,
          y: rk,
          z: Yk,
          h: Qk,
          faces: wk
        } = Rk;
        const Tk = function(kk, Rk, jk, rk, Yk) {
            const [Qk, wk, Tk] = Yk[Math.floor(Math.random() * Yk.length)], ck = .04, yk = (kk, Rk, jk) => kk > 0 ? Rk + jk + ck : kk < 0 ? Rk - ck : Rk + .1, Uk = (kk, Rk, jk) => kk > 0 ? Rk + jk + ck : kk < 0 ? Rk - ck : Rk + jk - .1, Ak = [yk(Qk, kk, 1), yk(wk, Rk, rk), yk(Tk, jk, 1)], Ck = [Uk(Qk, kk, 1), Uk(wk, Rk, rk), Uk(Tk, jk, 1)];
            return {
              pos: [(Ak[0] + Ck[0]) / 2, (Ak[1] + Ck[1]) / 2, (Ak[2] + Ck[2]) / 2],
              half: [(Ck[0] - Ak[0]) / 2, (Ck[1] - Ak[1]) / 2, (Ck[2] - Ak[2]) / 2],
              out: [Qk, wk, Tk]
            }
          }(jk, rk, Yk, Qk, wk),
          {
            style: ck
          } = this,
          yk = this.particles ??= kk.createParticles(TL(ck, Math.ceil(ck.count * Zc * ck.life[1]) + 4), Tk);
        yk.moveTo(Tk.pos, Tk.half);
        const [Uk, Ak, Ck] = Tk.out, Ek = ck.spread;
        yk.setDirections([Uk - Ek, .6 + Ak, Ck - Ek], [Uk + Ek, 1 + Ak, Ck + Ek]), yk.emit(ck.count)
      }
    }
    const ED = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class GD {
      constructor() {
        this.green = new CD(tc.green, Fc), this.pink = new CD(tc.pink, Hc), this.colliders = [], this.lastMs = 0
      }
      setSources(kk) {
        this.colliders = kk;
        const Rk = [],
          jk = [];
        for (const rk of kk) {
          const [kk, Yk, Qk] = rk.focus;
          Rk.push({
            x: kk,
            y: Yk - 1,
            z: Qk,
            h: 2,
            faces: ED
          });
          for (let Rk = 0; Rk < 4; Rk++) {
            if (!rk.live[Rk]) continue;
            const [kk, Yk, Qk] = Tr(rk.focus, Rk, Wj.LASER_D), [wk, , Tk] = wr[Rk], ck = ED.filter((kk => kk[0] !== wk || kk[2] !== Tk || 0 !== kk[1]));
            jk.push({
              x: kk,
              y: Yk,
              z: Qk,
              h: 1,
              faces: ck
            })
          }
        }
        this.green.setSources(Rk), this.pink.setSources(jk)
      }
      onAfterRender(kk) {
        const Rk = performance.now(),
          jk = 0 === this.lastMs ? 0 : Math.min(Rk - this.lastMs, 250) / 1e3;
        if (this.lastMs = Rk, 0 === this.colliders.length || !kk.particlesEnabled()) return;
        const rk = kk.getCameraPosition();
        this.green.vA(kk, jk, rk), this.pink.vA(kk, jk, rk)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const LD = 1.04,
      DD = AD([1, 120 / 255, 220 / 255]),
      bD = AD([1, .25, .25], .35);
    class BD {
      constructor(kk) {
        this.store = kk, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new GD
      }
      onAfterRender(kk) {
        this.store.version() !== this.builtVersion && this.rebuild(kk);
        const Rk = performance.now();
        for (const jk of this.beams) {
          const rk = 1 + .35 * Math.sin(Rk / 700 * Math.PI * 2 + jk.phase);
          kk.setGameMesh(jk.mesh, {
            scale: [jk.alongX ? 1 : rk, rk, jk.alongX ? rk : 1]
          })
        }
        this.glow.onAfterRender(kk)
      }
      dispose(kk) {
        this.clear(kk), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(kk) {
        this.clear(kk), this.builtVersion = this.store.version();
        const Rk = [];
        for (const {
            entry: jk
          }
          of this.store.colliders()) jk.on && jk.live.some(Boolean) && (this.addBeams(kk, jk), Rk.push(jk)), jk.blockers.length > 0 && this.addMarkers(kk, jk);
        this.glow.setSources(Rk)
      }
      addBeams(kk, Rk) {
        const [jk, rk, Yk] = Rk.focus, Qk = zc - .25, wk = (.25 + zc) / 2;
        for (let Tk = 0; Tk < 4; Tk++) {
          if (!Rk.live[Tk]) continue;
          const [ck, , yk] = wr[Tk], Uk = 0 !== ck, Ak = {
            positions: [],
            indices: []
          };
          UD(Ak, 0, 0, 0, Uk ? Qk : .2, .2, Uk ? .2 : Qk);
          const Ck = [jk + .5 + ck * wk, rk + .5, Yk + .5 + yk * wk],
            Ek = kk.createGameMesh(Ak, DD, Ck);
          this.meshes.push(Ek), this.beams.push({
            mesh: Ek,
            alongX: Uk,
            phase: Tk * Math.PI / 2
          })
        }
      }
      addMarkers(kk, Rk) {
        const jk = Rk.blockers[0],
          rk = {
            positions: [],
            indices: []
          };
        for (const [Yk, Qk, wk] of Rk.blockers) UD(rk, Yk - jk[0] + .5, Qk - jk[1] + .5, wk - jk[2] + .5, LD, LD, LD);
        this.meshes.push(kk.createGameMesh(rk, bD, jk))
      }
      clear(kk) {
        for (const Rk of this.meshes) kk.disposeGameMesh(Rk);
        this.meshes = [], this.beams = []
      }
    }
    const ID = [.56, .83, 1],
      dD = [1, .73, .08],
      lD = [1, .25, .25],
      SD = [.85, .85, .85],
      qD = [.3, .45, .6];

    function nD(kk, Rk, jk, rk) {
      let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const wk = Yk / 2,
        Tk = Yk + Qk;
      for (const ck of [-wk, wk])
        for (const Yk of [-wk, wk]) UD(kk, Rk, jk + ck, rk + Yk, Tk, Qk, Qk), UD(kk, Rk + ck, jk, rk + Yk, Qk, Tk, Qk), UD(kk, Rk + ck, jk + Yk, rk, Qk, Qk, Tk)
    }

    function KD(kk) {
      return Rk => kk.isBlockInLoadedChunk(Rk[0], Rk[1], Rk[2]) && 0 === kk.getBlockId(Rk[0], Rk[1], Rk[2])
    }

    function aD(kk) {
      return kk.map((kk => {
        let {
          free: Rk,
          blocked: jk,
          gaps: rk,
          supports: Yk
        } = kk;
        return `${Rk.join(";")}|${jk.join(";")}|${rk.join(";")}|${Yk.join(";")}`
      })).join("/")
    }

    function pD(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Qk = Rk[0],
        wk = {
          positions: [],
          indices: []
        };
      for (const [Tk, ck, yk] of Rk) nD(wk, Tk - Qk[0] + .5, ck - Qk[1] + .5, yk - Qk[2] + .5, rk, Yk);
      return kk.createGameMesh(wk, jk, Qk)
    }
    class zD {
      constructor(kk) {
        this.store = kk, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(kk, Rk, jk) {
        var rk;
        const Yk = null === (rk = kk.YV(Rk)) || void 0 === rk ? void 0 : rk.name;
        if (Yk !== Mj && Yk !== Oj) return void("" !== this.shownKey && this.show(kk, "", []));
        const Qk = performance.now();
        if (Qk - this.lastCheckMs >= 200 && (this.lastCheckMs = Qk, Yk === Mj ? this.check(kk, jk) : this.preview(kk, jk)), this.pulses.length > 0) {
          const Rk = 1 + .12 * Math.sin(Qk / 1e3 * 1.25 * Math.PI * 2),
            jk = [Rk, Rk, Rk];
          for (const rk of this.pulses) kk.setGameMesh(rk, {
            scale: jk
          })
        }
      }
      dispose(kk) {
        this.clear(kk), this.shownKey = ""
      }
      check(kk, Rk) {
        const jk = KD(kk),
          rk = [];
        for (const {
            entry: Qk
          }
          of this.store.colliders()) {
          Qk.focus.every(((kk, jk) => Math.abs(kk + .5 - Rk[jk]) <= Wj.GHOST_REACH)) && rk.push(pc(Qk, jk))
        }
        const Yk = aD(rk);
        Yk !== this.shownKey && this.show(kk, Yk, rk)
      }
      preview(kk, Rk) {
        const jk = kk.getTargetedBlock(),
          rk = jk ? [jk.KE[0], jk.KE[1], jk.KE[2]] : null,
          Yk = null !== rk && rk.every(((kk, jk) => Math.abs(kk + .5 - Rk[jk]) <= 8)),
          Qk = this.store.site(),
          wk = Yk && Qk ? function(kk, Rk, jk) {
            const rk = Qr(kk);
            if (!rk.every(Rk)) return null;
            const Yk = Ur(kk, jk);
            return {
              column: rk,
              spots: pc({
                focus: rk[1],
                lasers: [!1, !1, !1, !1],
                open: Yk,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, Rk),
              fits: Yk.filter(Boolean).length >= Wj.MIN_SPOTS
            }
          }(rk, KD(kk), Qk) : null,
          Tk = wk ? [wk.spots] : [],
          ck = wk ? `preview ${rk.join(",")}|${wk.fits}|${aD(Tk)}` : "";
        var yk, Uk;
        ck !== this.shownKey && this.show(kk, ck, Tk, null !== (yk = null === wk || void 0 === wk ? void 0 : wk.column) && void 0 !== yk ? yk : [], null === (Uk = null === wk || void 0 === wk ? void 0 : wk.fits) || void 0 === Uk || Uk)
      }
      show(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          Yk = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(kk), this.shownKey = Rk, rk.length > 0 && this.meshes.push(pD(kk, rk, AD(Yk ? SD : lD)));
        for (const {
            free: Qk,
            blocked: wk,
            gaps: Tk,
            supports: ck
          }
          of jk) {
          for (const [Rk, jk, rk] of Qk) {
            const Yk = {
              positions: [],
              indices: []
            };
            nD(Yk, 0, 0, 0);
            const Qk = kk.createGameMesh(Yk, AD(ID), [Rk + .5, jk + .5, rk + .5]);
            this.meshes.push(Qk), this.pulses.push(Qk)
          }
          wk.length > 0 && this.meshes.push(pD(kk, wk, AD(dD))), Tk.length > 0 && this.meshes.push(pD(kk, Tk, AD(lD), 1.06, .07)), ck.length > 0 && this.meshes.push(pD(kk, ck, AD(qD)))
        }
      }
      clear(kk) {
        for (const Rk of this.meshes) kk.disposeGameMesh(Rk);
        this.meshes = [], this.pulses = []
      }
    }
    class FD {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(kk) {
        if (!kk.baf2TermOpen) return !1;
        kk.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [Rk, jk] of kk.baf2TermItems) jk > 0 ? this.stored.set(Rk, jk) : this.stored.delete(Rk);
        if (kk.baf2TermHeld && (this.held = new Map(kk.baf2TermHeld)), this.pending = this.pending.filter((Rk => Rk.seq > kk.baf2TermAcked)), this.silos = kk.baf2TermSilos, this.readOnly = kk.baf2TermReadOnly, this.pocket = !0 === kk.baf2TermPocket, kk.baf2TermReset) this.resort();
        else {
          const kk = new Set(this.order);
          for (const Rk of this.stored.keys()) kk.has(Rk) || this.order.push(Rk)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((kk, Rk) => this.amount(Rk) - this.amount(kk) || kk.localeCompare(Rk))), this.changed()
      }
      take(kk, Rk) {
        const jk = cR(kk, this.amount(Rk));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Rk,
          amount: jk,
          put: !1
        }), this.recents = [Rk, ...this.recents.filter((kk => kk !== Rk))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: kk,
          baf2TerminalItem: Rk
        }
      }
      put(kk, Rk) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Rk,
          amount: cR(kk, this.heldAmount(Rk)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: kk,
          baf2TerminalItem: Rk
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
        var Rk;
        let jk = null !== (Rk = this.stored.get(kk)) && void 0 !== Rk ? Rk : 0;
        for (const rk of this.pending) rk.item === kk && (jk += rk.put ? rk.amount : -rk.amount);
        return Math.max(0, jk)
      }
      heldAmount(kk) {
        var Rk;
        let jk = null !== (Rk = this.held.get(kk)) && void 0 !== Rk ? Rk : 0;
        for (const rk of this.pending) rk.put && rk.item === kk && (jk -= rk.amount);
        return Math.max(0, jk)
      }
      heldItems() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((Rk => Rk === kk || this.heldAmount(Rk) > 0))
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
    var HD = jk(45552);
    const ZD = {
      isBlock: kk => void 0 !== pk.h[kk],
      harvestType: kk => {
        var Rk;
        return null === (Rk = pk.h[kk]) || void 0 === Rk ? void 0 : Rk.harvestType
      },
      harvestLevel: kk => {
        var Rk;
        return null === (Rk = pk.h[kk]) || void 0 === Rk ? void 0 : Rk.harvestLevel
      },
      dropsNothing: kk => {
        var Rk;
        return null === (null === (Rk = pk.h[kk]) || void 0 === Rk ? void 0 : Rk.drops)
      },
      displayName: kk => {
        var Rk;
        return null === (Rk = Zw.l[kk]) || void 0 === Rk ? void 0 : Rk.displayName
      },
      description: kk => {
        var Rk;
        return null === (Rk = Zw.l[kk]) || void 0 === Rk ? void 0 : Rk.description
      },
      harvests: kk => {
        var Rk;
        return null === (Rk = Zw.l[kk]) || void 0 === Rk ? void 0 : Rk.harvests
      },
      level: kk => {
        var Rk;
        return null === (Rk = Zw.l[kk]) || void 0 === Rk ? void 0 : Rk.level
      }
    };

    function oD(kk, Rk, jk) {
      return function(kk, Rk, jk, rk) {
        var Yk, Qk;
        const wk = Rk.split("|")[0],
          Tk = kk.isBlock(Rk) ? Rk : kk.isBlock(wk) ? wk : null;
        if (null === Tk || "rock" !== kk.harvestType(Tk) || kk.dropsNothing(Tk) && !ar.has(wk)) return null;
        const ck = jk && "rock" === kk.harvests(jk) ? null !== (Yk = kk.level(jk)) && void 0 !== Yk ? Yk : 0 : null,
          yk = null !== (Qk = null !== rk && void 0 !== rk ? rk : kk.harvestLevel(Tk)) && void 0 !== Qk ? Qk : 0;
        return (null !== ck ? yk <= ck : 0 === kk.harvestLevel(Tk)) ? null : br(kk, yk)
      }(ZD, kk, Rk, jk)
    }

    function tD(kk, Rk) {
      return function(kk, Rk, jk) {
        if (Rk === Dr[0]) return [(0, sk.Ad)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, sk.B.whiteUiText)];
        const rk = jk.split("|")[0],
          Yk = kk.isBlock(rk) ? kk.displayName(rk) : void 0,
          Qk = "string" === typeof Yk ? Yk : Yk && "translationKey" in Yk ? `$t(${Yk.translationKey})` : rk;
        return [(0, sk.Ad)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Qk
          }
        }, sk.B.whiteUiText), (0, sk.Ad)({
          translationKey: `item:${(0,sk.Qd)(Rk)}`
        }, sk.B.yellowUiText)]
      }(ZD, kk, Rk)
    }
    const XD = "buildAFactory2Game:";
    const xD = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function JD(kk) {
      return kk.endsWith(" Ore")
    }
    const ND = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      vD = [],
      fD = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: ND,
        plan: null,
        atomic: vD
      },
      iD = "buildAFactory2Game:",
      VD = new Set(["Splitter", "Sorting Gate"]),
      sD = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class uD {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = kk, this.planAt = Rk, this.tierOf = jk, this.wT = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = fD, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(kk, Rk, jk) {
        var rk, Yk, Qk;
        let wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Tk = null !== (rk = null === (Yk = kk.YV(Rk)) || void 0 === Yk ? void 0 : Yk.name) && void 0 !== rk ? rk : null,
          ck = kk.isPlayerCrouching(Rk),
          yk = 0 === jk ? null : this.resolve(kk, jk),
          Uk = null !== yk && null !== wk && VD.has(yk.rootName) && function(kk, Rk) {
            return sD.some((jk => {
              let [rk, Yk] = jk;
              const Qk = kk.getBlockId(Rk[0] + rk, Rk[1], Rk[2] + Yk);
              return 0 !== Qk && "Express Belt" === kk.getMetaInfo(Qk).rootName
            }))
          }(kk, wk),
          Ak = this.updatePlan(0 === jk ? null : wk),
          Ck = this.tierOf(),
          Ek = null === wk ? null : (0, HD.f)(jk),
          Gk = null !== Ek && null !== wk && (0, HD.g)(function(kk) {
            return (Rk, jk, rk) => kk.getBlockId(Rk, jk, rk)
          }(kk), wk[0], wk[1], wk[2], Ek),
          Lk = this.readAfloat(kk, jk, wk);
        if (jk === this.wT && Gk === this.missesMaker && Lk === this.afloat && Tk === this.held && ck === this.crouching && Uk === this.express && Ck === this.tier && !Ak && (!this.targetsLive || !this.liveMoved(wk))) return;
        this.wT = jk, this.missesMaker = Gk, this.afloat = Lk, this.held = Tk, this.crouching = ck, this.express = Uk;
        const Dk = Uk && yk ? function(kk) {
          if (null === kk.info) return null;
          return kk.express ??= {
            ...kk.info,
            detail: `${iD}lookKeepsUpExpress`,
            detailItem: null
          }, kk.express
        }(yk) : null !== yk && Gk && null !== Ek ? this.besideMaker(yk, jk, Ek) : null !== yk && Lk ? this.hanging(yk) : null !== (Qk = null === yk || void 0 === yk ? void 0 : yk.info) && void 0 !== Qk ? Qk : null;
        this.tier = Ck;
        const bk = yk && Dk ? function(kk, Rk) {
          var jk, rk;
          const Yk = pk.h[kk];
          if (!kk.endsWith(" Ore") || "rock" !== (null === Yk || void 0 === Yk ? void 0 : Yk.harvestType) || 0 === Yk.harvestLevel) return null;
          const Qk = null !== (jk = Yk.harvestLevel) && void 0 !== jk ? jk : 0,
            wk = Rk ? Zw.l[Rk] : void 0;
          if ("rock" === (null === wk || void 0 === wk ? void 0 : wk.harvests) && (null !== (rk = wk.level) && void 0 !== rk ? rk : 0) >= Qk) return null;
          const Tk = (ck = Qk, br(ZD, ck));
          var ck;
          if (null === Tk) return null;
          const yk = (0, sY.b)(Tk),
            Uk = /^[AEIOU]/.test(Tk) ? "An" : "";
          if ("rock" === (null === wk || void 0 === wk ? void 0 : wk.harvests) && Rk) return {
            key: `${iD}lookToolTooWeak${Uk}`,
            held: (0, sY.b)(Rk),
            needed: yk
          };
          return {
            key: Tk === Dr[0] ? `${iD}lookNeedAnyPickaxe` : `${iD}lookNeedPickaxe${Uk}`,
            held: null,
            needed: yk
          }
        }(yk.rootName, Tk) : null;
        this.targetsLive = !0 === (null === yk || void 0 === yk ? void 0 : yk.live) && null !== wk;
        let Bk = null;
        this.targetsLive && yk && wk && this.live && (this.livePos[0] = wk[0], this.livePos[1] = wk[1], this.livePos[2] = wk[2], this.liveVersion = this.live.version(), Bk = this.live.line(yk.rootName, wk));
        const Ik = null === Dk ? ND : function(kk, Rk, jk) {
            const rk = function(kk, Rk, jk) {
              const rk = qj(kk);
              if (null === rk) return null;
              const Yk = `${XD}lookPortMode_${rk}`,
                Qk = Fr(Rk);
              if (Qk && jk) return {
                mode: null,
                detail: Yk,
                next: `${XD}lookWrenchPickUp`,
                nextState: null
              };
              const wk = nj(kk),
                Tk = null === wk ? null : qj(wk);
              return null === Tk ? {
                mode: null,
                detail: Yk,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: Yk,
                next: Qk ? `${XD}lookWrenchNext` : `${XD}lookPortWrench`,
                nextState: `${XD}lookPortState_${Tk}`
              }
            }(kk, Rk, jk);
            if (null !== rk) return rk;
            const Yk = ur(kk, Rk, jk);
            return null === Yk.mode && null === Yk.next ? ND : Yk
          }(kk.blockIdToBlockName(jk), Tk, ck),
          dk = this.plan,
          lk = yk && Dk ? this.rowsOf(yk.rootName, Ck) : vD,
          Sk = this.snapshot;
        if (!(null === Dk ? !Sk.visible : Sk.visible && Dk === Sk.info && (qk = bk, nk = Sk.tool, qk === nk || null !== qk && null !== nk && qk.key === nk.key && qk.held === nk.held && qk.needed === nk.needed) && function(kk, Rk) {
            return kk === Rk || null !== kk && null !== Rk && kk.key === Rk.key && JSON.stringify([kk.params, kk.keys]) === JSON.stringify([Rk.params, Rk.keys])
          }(Bk, Sk.live) && function(kk, Rk) {
            return kk.mode === Rk.mode && kk.detail === Rk.detail && kk.next === Rk.next && kk.nextState === Rk.nextState
          }(Ik, Sk.wrench) && SG(dk, Sk.plan) && lk === Sk.atomic)) {
          var qk, nk;
          this.snapshot = null === Dk ? {
            ...Sk,
            visible: !1
          } : {
            info: Dk,
            visible: !0,
            tool: bk,
            live: Bk,
            wrench: Ik,
            plan: dk,
            atomic: lk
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
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = fD, this.wT = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(kk, Rk, jk) {
        if (null === jk || 0 === Rk || !Tk() || !JD(this.resolve(kk, Rk).rootName)) return !1;
        const rk = `${jk[0]},${jk[1]},${jk[2]},${Rk}`,
          Yk = performance.now();
        return rk === this.afloatKey && Yk - this.afloatAt < PD ? this.afloat : (this.afloatKey = rk, this.afloatAt = Yk, function(kk, Rk) {
          for (const [jk, rk, Yk] of xD) {
            const Qk = Rk(kk[0] + jk, kk[1] + rk, kk[2] + Yk);
            if (void 0 === Qk || null !== Qk && !JD(Qk)) return !1
          }
          return !0
        }(jk, ((Rk, jk, rk) => function(kk, Rk, jk, rk) {
          if (!kk.isBlockInLoadedChunk(Rk, jk, rk)) return;
          const Yk = kk.getBlockId(Rk, jk, rk);
          return 0 === Yk ? null : kk.getMetaInfo(Yk).rootName
        }(kk, Rk, jk, rk))))
      }
      liveMoved(kk) {
        var Rk;
        const {
          livePos: jk
        } = this;
        return null === kk || kk[0] !== jk[0] || kk[1] !== jk[1] || kk[2] !== jk[2] || (null === (Rk = this.live) || void 0 === Rk ? void 0 : Rk.version()) !== this.liveVersion
      }
      updatePlan(kk) {
        const Rk = null === kk ? "" : kk.join(","),
          jk = performance.now();
        if (Rk === this.planPos && jk - this.planMs < 250) return !1;
        this.planPos = Rk, this.planMs = jk;
        const rk = null === kk ? null : this.planAt([kk[0], kk[1], kk[2]]),
          Yk = !SG(rk, this.plan);
        return this.plan = rk, Yk
      }
      besideMaker(kk, Rk, jk) {
        let {
          info: rk
        } = kk;
        if (null === rk) return null;
        let Yk = this.besideMakerById.get(Rk);
        if (void 0 === Yk) {
          const kk = "cryo" === jk ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          Yk = {
            ...rk,
            detail: `${iD}${kk}`,
            detailItem: null
          }, this.besideMakerById.set(Rk, Yk)
        }
        return Yk
      }
      hanging(kk) {
        let {
          info: Rk,
          rootName: jk
        } = kk;
        if (null === Rk) return null;
        let rk = this.afloatByRoot.get(jk);
        return void 0 === rk && (rk = {
          ...Rk,
          detail: `${iD}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(jk, rk)), rk
      }
      rowsOf(kk, Rk) {
        if (null === Rk) return vD;
        const jk = `${kk}|${Rk}`;
        let rk = this.rowsByKey.get(jk);
        if (void 0 === rk) {
          const Yk = function(kk, Rk) {
            var jk;
            if (!(kk in nR)) return [];
            const rk = null !== (jk = KR[kk]) && void 0 !== jk ? jk : [],
              Yk = new Map;
            for (const wk of aQ(kk, Rk))
              if ((rk.includes(wk) || KQ(wk.output) && qQ(wk.output) > YR(kk)) && qQ(wk.output) <= Rk) {
                var Qk;
                const kk = null !== (Qk = Yk.get(wk.output)) && void 0 !== Qk ? Qk : [];
                kk.push(wk.input), Yk.set(wk.output, kk)
              } return zQ([...Yk], (kk => {
              let [Rk] = kk;
              return -qQ(Rk)
            })).map((kk => {
              let [Rk, jk] = kk;
              return {
                output: Rk,
                inputs: jk
              }
            }))
          }(kk, Rk);
          rk = Yk.length > 0 ? Yk : vD, this.rowsByKey.set(jk, rk)
        }
        return rk
      }
      resolve(kk, Rk) {
        const {
          rootId: jk,
          rootName: rk
        } = kk.getMetaInfo(Rk), Yk = (0, Qj.i)(rk) ? Rk : jk;
        let Qk = this.byRootId.get(Yk);
        const wk = Tk();
        if (void 0 === Qk || Qk.nuclear !== wk) {
          var ck;
          const jk = function(kk) {
            return nr(ZD, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk)
          }(rk, kk.blockIdToBlockName(Rk));
          Qk = {
            info: jk,
            rootName: rk,
            live: null !== jk && !0 === (null === (ck = this.live) || void 0 === ck ? void 0 : ck.handles(rk)),
            nuclear: wk
          }, this.byRootId.set(Yk, Qk)
        }
        return Qk
      }
    }
    const PD = 500;
    var mD = jk(42278);
    const hD = (0, rk.memo)((function(kk) {
        var Rk, jk;
        let {
          store: Yk
        } = kk;
        const {
          t: Qk
        } = (0, GY.D)(), [wk, Tk] = (0, rk.useState)(null), {
          top: ck
        } = (0, mD.y)(wk), [yk, Uk] = (0, rk.useState)((() => Yk.get()));
        (0, rk.useEffect)((() => (Uk(Yk.get()), Yk.subscribe((() => {
          Uk(Yk.get())
        })))), [Yk]);
        const Ak = null !== yk.info;
        (0, rk.useEffect)((() => {
          if (null === ck || !Ak) return;
          const kk = document.documentElement;
          return kk.style.setProperty("--baf2-look-target-top", `${ck}px`), () => {
            kk.style.removeProperty("--baf2-look-target-top")
          }
        }), [ck, Ak]);
        const {
          isTouchScreen: Ck
        } = (0, QY.p)(["isTouchScreen"]), Ek = (0, TY.l)().length > 0, {
          info: Gk,
          tool: Lk,
          live: Dk,
          wrench: bk,
          atomic: Bk
        } = yk, Ik = yk.visible && !Ek;
        if (null === Gk) return null;
        const dk = null !== bk.detail ? Qk(bk.detail) : null !== (Rk = yk.plan) && void 0 !== Rk && Rk.ctrl ? Qk("buildAFactory2Game:lookPlanCtrl") : null !== Gk.detail ? Qk(Gk.detail, null === Gk.detailItem ? void 0 : {
          item: Qk(Gk.detailItem)
        }) : null;
        return (0, UQ.jsxs)("div", {
          ref: Tk,
          className: UY()("Baf2LookTarget", {
            Visible: Ik
          }),
          style: null === ck ? void 0 : {
            top: ck
          },
          "aria-hidden": !Ik,
          children: [(0, UQ.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: Qk(Gk.name)
          }), null !== yk.plan && (0, UQ.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Qk(yk.plan.key, {
              kind: Qk(yk.plan.kindKey),
              w: String(yk.plan.w),
              h: String(yk.plan.h),
              d: String(yk.plan.d),
              count: String(yk.plan.count)
            })
          }), void 0 !== (null === (jk = yk.plan) || void 0 === jk ? void 0 : jk.why) && (0, UQ.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Qk(yk.plan.why)
          }), null !== bk.mode && (0, UQ.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Qk(bk.mode)
          }), null !== Lk ? (0, UQ.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Qk(Lk.key, {
              item: Qk(Lk.needed),
              held: null === Lk.held ? "" : Qk(Lk.held)
            })
          }) : null !== Dk ? (0, UQ.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Qk(Dk.key, Xc(Qk, Dk))
          }) : null !== dk && (0, UQ.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: dk
          }), Bk.length > 0 && (0, UQ.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Qk("buildAFactory2Game:lookAtomicRecipes", {
              list: Bk.map((kk => {
                let {
                  output: Rk,
                  inputs: jk
                } = kk;
                const rk = jk.length > 1 ? ` ${Qk("buildAFactory2Game:recipeMore",{count:String(jk.length-1)})}` : "";
                return `${Qk((0,sY.b)(jk[0]))}${rk} \u2192 ${Qk((0,sY.b)(Rk))}`
              })).join(", ")
            })
          }), null !== bk.next && (0, UQ.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Qk(bk.next, {
              state: null === bk.nextState ? "" : Qk(bk.nextState),
              use: Qk(Ck ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      gD = [],
      eD = [
        [0, -1, 0]
      ];

    function WD(kk) {
      const Rk = [kk];
      for (let jk = 1; jk <= 4; jk++) jk > 1 && Rk.push(`${kk}|meta|rot${jk}`), Rk.push(`${kk}|meta|rot${jk}|Running`);
      return Rk
    }

    function OD(kk, Rk) {
      return [Math.floor(kk[0] / Rk), Math.floor(kk[1] / Rk), Math.floor(kk[2] / Rk)]
    }

    function MD(kk, Rk, jk) {
      return `${kk},${Rk},${jk}`
    }

    function kb(kk) {
      const Rk = kk.split("|")[0];
      if (!kj(Rk)) return gD;
      const jk = nR[Rk];
      if (PR(jk)) return eD;
      const rk = OL(kk);
      return mR(jk) ? [
        [-rk[0], -rk[1], -rk[2]]
      ] : AY(jk) ? function(kk, Rk) {
        const jk = kk[0] - 2 * Rk[0],
          rk = kk[2] - 2 * Rk[2],
          Yk = [];
        for (let Qk = -1; Qk <= 1; Qk++)
          for (let Rk = -1; Rk <= 1; Rk++) Yk.push([jk + Qk, kk[1], rk + Rk]);
        return Yk
      }([0, 0, 0], rk) : gD
    }
    const Rb = [.5, .5, .5],
      jb = [.2, .8, .3],
      rb = [.45, 1, .5];
    class Yb {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(kk) {
        this.indexed = !0;
        for (const Rk of BR)
          for (const jk of WD(Rk)) {
            const Rk = kk.blockNameToBlockId(jk, !0),
              rk = kb(jk);
            null !== Rk && rk.length > 0 && (this.offsetsList.push(rk), this.offsetsIndexById[Rk] = this.offsetsList.length)
          }
      }
      onAfterRender(kk, Rk) {
        this.indexed || this.index(kk);
        const jk = performance.now();
        if (jk - this.lastCheckMs < 100) return;
        this.lastCheckMs = jk, this.checks++;
        const rk = mE.e.zA,
          [Yk, Qk, wk] = OD(Rk, rk);
        let Tk = !1;
        const ck = [];
        let yk = 0;
        for (let Uk = Yk - 2; Uk <= Yk + 2; Uk++)
          for (let Rk = Qk - 1; Rk <= Qk + 1; Rk++)
            for (let Yk = wk - 2; Yk <= wk + 2; Yk++) {
              const Qk = yk++,
                wk = MD(Uk, Rk, Yk),
                Ak = kk.getChunkVersion(Uk, Rk, Yk);
              let Ck = this.chunks.get(wk);
              null !== Ak ? (Ck || (Ck = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(wk, Ck)), Ck.seenAt = this.checks, Ck.checkedVersion !== Ak && (Ck.checkedVersion = Ak, Tk = !0), Ck.scannedVersion !== Ak && jk - Ck.scannedAt >= 500 && ck.push({
                slot: Qk,
                entry: Ck,
                origin: [Uk * rk, Rk * rk, Yk * rk]
              })) : (Tk ||= void 0 !== Ck, this.chunks.delete(wk))
            }
        this.scanDue(kk, ck) && (Tk = !0);
        for (const [Uk, Ak] of this.chunks) Ak.seenAt !== this.checks && (Tk ||= Ak.machines.length > 0, this.chunks.delete(Uk));
        for (const Uk of this.chunks.values())
          for (const [Rk, jk, rk] of Uk.cellChunks)(Math.abs(Rk - Yk) > 2 || Math.abs(jk - Qk) > 1 || Math.abs(rk - wk) > 2) && this.watchCellChunk(kk, Rk, jk, rk) && (Tk = !0);
        for (const [Uk, Ak] of this.cellChunks) Ak.seenAt !== this.checks && this.cellChunks.delete(Uk);
        Tk && this.refresh(kk)
      }
      dispose(kk) {
        this.clearMeshes(kk), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(kk, Rk) {
        const jk = Math.max(Rk.findIndex((kk => {
          let {
            slot: Rk
          } = kk;
          return Rk >= this.scanFrom
        })), 0);
        let rk = 96;
        for (let Yk = 0; Yk < Rk.length; Yk++) {
          const {
            slot: Qk,
            entry: wk,
            origin: Tk
          } = Rk[(jk + Yk) % Rk.length];
          if (rk -= this.scan(kk, wk, Tk), rk <= 0) {
            this.scanFrom = Qk + 1;
            break
          }
        }
        return Rk.length > 0
      }
      scan(kk, Rk, jk) {
        let [rk, Yk, Qk] = jk;
        const wk = mE.e.zA,
          Tk = this.hits;
        Tk.length = 0;
        const ck = kk.scanBlocks(rk, Yk, Qk, rk + wk, Yk + wk, Qk + wk, this.offsetsIndexById, Tk),
          yk = [];
        for (let Uk = 0; Uk < Tk.length; Uk += 4) yk.push({
          pos: [Tk[Uk], Tk[Uk + 1], Tk[Uk + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Tk[Uk + 3]] - 1]
        });
        return Rk.machines = yk, Rk.cellChunks = function(kk, Rk) {
          const jk = new Set,
            rk = [];
          for (const {
              pos: Yk,
              offsets: Qk
            }
            of kk)
            for (const [kk, wk, Tk] of Qk) {
              const Qk = OD([Yk[0] + kk, Yk[1] + wk, Yk[2] + Tk], Rk),
                ck = MD(...Qk);
              jk.has(ck) || (jk.add(ck), rk.push(Qk))
            }
          return rk
        }(yk, wk), Rk.scannedVersion = Rk.checkedVersion, Rk.scannedAt = performance.now(), Math.max(ck, 1)
      }
      watchCellChunk(kk, Rk, jk, rk) {
        const Yk = MD(Rk, jk, rk),
          Qk = kk.getChunkVersion(Rk, jk, rk),
          wk = this.cellChunks.get(Yk);
        return null === Qk ? this.cellChunks.delete(Yk) : (null === wk || void 0 === wk ? void 0 : wk.version) === Qk ? (wk.seenAt = this.checks, !1) : (this.cellChunks.set(Yk, {
          version: Qk,
          seenAt: this.checks
        }), !0)
      }
      refresh(kk) {
        const Rk = function(kk, Rk) {
            const jk = new Set,
              rk = [];
            for (const {
                pos: Yk,
                offsets: Qk
              }
              of kk)
              for (const [kk, wk, Tk] of Qk) {
                const Qk = Yk[0] + kk,
                  ck = Yk[1] + wk,
                  yk = Yk[2] + Tk,
                  Uk = `${Qk},${ck},${yk}`;
                jk.has(Uk) || (jk.add(Uk), Rk(Qk, ck, yk) && rk.push([Qk, ck, yk]))
              }
            return rk
          }([...this.chunks.values()].flatMap((kk => kk.machines)), ((Rk, jk, rk) => kk.isBlockInLoadedChunk(Rk, jk, rk) && 0 === kk.getBlockId(Rk, jk, rk))),
          jk = Rk.join(";");
        jk !== this.shownKey && (this.shownKey = jk, this.clearMeshes(kk), Rk.length > 0 && (this.meshes = [this.build(kk, Rk, !1), this.build(kk, Rk, !0)]))
      }
      build(kk, Rk, jk) {
        const rk = Rk[0],
          Yk = [],
          Qk = [];
        for (const [wk, Tk, ck] of Rk)(0, hE.f)(Yk, Qk, [wk - rk[0] + .5, Tk - rk[1] + .5, ck - rk[2] + .5], Rb, jk);
        return kk.createGameMesh({
          positions: Yk,
          indices: Qk
        }, {
          rgb: jk ? rb : jb,
          alpha: .4
        }, rk)
      }
      clearMeshes(kk) {
        for (const Rk of this.meshes) kk.disposeGameMesh(Rk);
        this.meshes = []
      }
    }
    const Qb = 1 / .6,
      wb = 200,
      Tb = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      cb = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      yb = 2 * Math.PI / 3;
    class Ub {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tb;
        this.style = kk, this.particles = null, this.points = new Float32Array(800), this.budget = wb, this.lastMs = 0
      }
      static blade() {
        return new Ub(cb)
      }
      UC(kk, Rk) {
        const jk = Math.min(Rk.arcStruck, Rk.arcPoints.length);
        this.draw(kk, [Rk.arcFrom, ...Rk.arcPoints], Rk.arcPoints.slice(0, jk))
      }
      onBlade(kk, Rk) {
        const [jk, rk, Yk] = Rk.bladeCentre, [Qk, wk] = Rk.bladeFacing, Tk = jk - 1.5 * Qk, ck = Yk - 1.5 * wk, yk = Math.atan2(wk, Qk), Uk = [];
        for (let Ak = 0; Ak <= 8; Ak++) {
          const kk = yk - yb / 2 + yb * Ak / 8;
          Uk.push([Tk + 2.5 * Math.cos(kk), rk, ck + 2.5 * Math.sin(kk)])
        }
        this.draw(kk, Uk, Rk.bladeStruck)
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null
      }
      draw(kk, Rk, jk) {
        if (!kk.particlesEnabled() || Rk.length < 2) return;
        const rk = performance.now();
        this.budget = Math.min(wb, this.budget + (rk - this.lastMs) / 1e3 * wb), this.lastMs = rk;
        const Yk = [];
        let Qk = 0,
          wk = Rk[0];
        for (const bk of Rk.slice(1)) {
          const kk = Math.min(48, Math.round(Math.hypot(bk[0] - wk[0], bk[1] - wk[1], bk[2] - wk[2]) * this.style.perBlock));
          Yk.push([wk, bk, kk]), Qk += kk, wk = bk
        }
        const Tk = jk.length;
        Qk += 10 * Tk;
        const ck = Qk > this.budget ? this.budget / Qk : 1;
        if (0 === Qk || ck * Qk < 1) return;
        const yk = Rk[0],
          [Uk, Ak, Ck] = yk,
          Ek = this.points;
        let Gk = 0;
        const Lk = (kk, Rk, jk, rk) => {
          const Yk = 4 * Gk;
          Ek[Yk] = kk - Uk, Ek[Yk + 1] = Rk - Ak, Ek[Yk + 2] = jk - Ck, Ek[Yk + 3] = rk, Gk++
        };
        Yk.forEach(((kk, Rk) => {
          let [jk, rk, Yk] = kk;
          const Qk = Math.min(Math.floor(Yk * ck), wb - Gk),
            wk = Math.hypot(rk[0] - jk[0], rk[1] - jk[1], rk[2] - jk[2]),
            Tk = 0 === Rk && wk > 0 ? Math.min(.5, .1 * wk) / wk : 0;
          for (let ck = 0; ck < Qk; ck++) {
            const kk = Tk + (ck + .5) / Qk * (1 - Tk);
            Lk(jk[0] + (rk[0] - jk[0]) * kk, jk[1] + (rk[1] - jk[1]) * kk, jk[2] + (rk[2] - jk[2]) * kk, .15)
          }
        }));
        const Dk = Math.floor(10 * ck);
        for (let bk = 0; bk < Tk; bk++) {
          const [kk, Rk, rk] = jk[bk];
          for (let jk = 0; jk < Dk && Gk < wb; jk++) Lk(kk, Rk, rk, 2.5)
        }
        this.budget -= Gk, this.particles ??= kk.createParticles(function(kk) {
          const [Rk, jk] = kk.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: kk.life[0] / Qb,
            maxLifeTime: kk.life[1] / Qb,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [Rk[0], Rk[1], Rk[2], 1],
              maxColor: [jk[0], jk[1], jk[2], 1]
            }, {
              timeFraction: 1,
              minColor: [Rk[0], Rk[1], Rk[2], 0],
              maxColor: [jk[0], jk[1], jk[2], 0]
            }],
            blendMode: LT.g.Add
          }
        }(this.style), {
          pos: yk
        }), this.particles.emitPoints(yk, Ek, Gk)
      }
    }
    const Ab = new Set(["Sky Spring"]);

    function Cb(kk, Rk, jk) {
      const rk = kk.split("|")[0];
      return "Air" !== Rk || jk || ! function(kk) {
        const Rk = kk.split("|")[0];
        return void 0 !== WR[Rk] || Ab.has(Rk)
      }(rk) ? null : kk
    }
    class Eb {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(kk) {
        const Rk = kk - this.lastTapAt >= 300;
        return this.lastTapAt = kk, Rk
      }
    }
    class Gb {
      constructor() {
        this.presses = new Eb, this.predicted = null
      }
      tap(kk, Rk) {
        const jk = this.presses.isNewPress(Rk);
        return jk && (this.predicted = {
          station: kk,
          at: Rk
        }), jk
      }
      consumeServerOpen(kk, Rk) {
        const jk = this.predicted;
        return !(null === jk || jk.station !== kk || Rk - jk.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Lb {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(kk, Rk) {
        return kk && (this.thrustAt = Rk), Rk - this.thrustAt < 200
      }
    }
    const Db = [.1, .05, .1],
      bb = {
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
        blendMode: LT.g.OneOne
      };
    class Bb {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Lb, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      UC(kk, Rk) {
        for (const [jk, rk] of Rk.baf2JetFlames) kk.isLocalPlayer(jk) || (rk ? this.lit.add(jk) : this.lit.delete(jk))
      }
      onAfterRender(kk, Rk) {
        const jk = performance.now(),
          rk = this.hold.lit(this.selfThrusting(kk, Rk), jk);
        for (const [Yk, Qk] of this.flames)(Yk === Rk ? rk : this.lit.has(Yk)) || this.setEmitting(Qk, !1), Yk === Rk || kk.getPositionView(Yk) ? !Qk.emitting && jk - Qk.offAt >= 1300 && (Qk.particles.stop(), this.flames.delete(Yk)) : (Qk.particles.dispose(), this.flames.delete(Yk), this.lit.delete(Yk));
        rk && this.draw(kk, Rk, Rk);
        for (const Yk of this.lit) this.draw(kk, Rk, Yk)
      }
      dispose() {
        for (const kk of this.flames.values()) kk.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(kk, Rk) {
        var jk;
        const rk = kk.getLocalPlayerMovement();
        return !!rk && (null !== (Yk = {
          option: null !== (jk = kk.getClientOption(Rk, "jumpHoldThrust")) && void 0 !== jk ? jk : null,
          jumping: rk.jumpHeld,
          onGround: rk.onGround,
          alive: kk.isAlive(Rk)
        }).option && Yk.option.maxUpSpeed >= 0 && Yk.jumping && !Yk.onGround && Yk.alive);
        var Yk
      }
      draw(kk, Rk, jk) {
        var rk, Yk;
        const Qk = this.pos;
        if (!kk.readDrawnPosition(jk, Qk)) return;
        const wk = kk.readDrawnPosition(Rk, this.camera) ? this.camera : Qk;
        if (!((Qk[0] - wk[0]) ** 2 + (Qk[1] - wk[1]) ** 2 + (Qk[2] - wk[2]) ** 2 < 1600) || !kk.particlesEnabled()) {
          const kk = this.flames.get(jk);
          return void(kk && this.setEmitting(kk, !1))
        }
        const Tk = null !== (rk = this.flames.get(jk)) && void 0 !== rk ? rk : this.create(kk, jk, Qk),
          ck = null !== (Yk = kk.getDrawnHeading(jk)) && void 0 !== Yk ? Yk : 0,
          yk = this.at;
        yk[0] = Qk[0] - .35 * Math.sin(ck), yk[1] = Qk[1] + 1.05, yk[2] = Qk[2] - .35 * Math.cos(ck), Tk.particles.moveTo(yk), this.setEmitting(Tk, !0)
      }
      setEmitting(kk, Rk) {
        kk.emitting !== Rk && (kk.emitting = Rk, Rk || (kk.offAt = performance.now()), kk.particles.setEmitRate(Rk ? 60 : 0))
      }
      create(kk, Rk, jk) {
        const rk = {
          particles: kk.createParticles(bb, {
            pos: jk,
            half: Db
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(Rk, rk), rk
      }
    }

    function Ib(kk) {
      return "Reactor Frame" === hj("reactor", kk)
    }

    function db(kk) {
      return zj("reactor", kk) && !Ib(kk) && (kk.startsWith("Reactor Glass") || kk.startsWith("Reactor Port"))
    }
    const lb = "baf2Goal";
    class Sb {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [dY.l.subscribe("setDirectionArrow", (kk => {
          let {
            id: Rk,
            position: jk
          } = kk;
          Rk === lb && (this.goal = jk, this.checkedAt = -1 / 0)
        })), dY.l.subscribe("clearDirectionArrow", (kk => {
          let {
            id: Rk
          } = kk;
          null !== Rk && Rk !== lb || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const kk of this.subs) dY.l.unsubscribe(kk)
      }
      sideOf(kk, Rk, jk, rk) {
        const Yk = this.goal;
        if (!Yk) return 0;
        jk - this.checkedAt > 1e3 && (this.checkedAt = jk, this.open = function(kk, Rk) {
          const [jk, rk, Yk] = kk.map(Math.floor);
          if (!db(Rk(jk, rk, Yk))) return null;
          for (const [Qk, wk] of [
              [1, 0],
              [0, 1]
            ]) {
            const kk = Rk(jk + Qk, rk, Yk + wk),
              Tk = Rk(jk - Qk, rk, Yk - wk);
            if (Ib(Tk) && db(kk)) return [Qk, 0, wk];
            if (Ib(kk) && db(Tk)) return [0 - Qk, 0, 0 - wk]
          }
          return null
        }(Yk, ((Rk, jk, rk) => kk.blockIdToBlockName(kk.getBlockId(Rk, jk, rk)))));
        const Qk = this.open;
        if (!Qk) return 0;
        const wk = rk(Yk);
        if (Math.abs(wk.x - Rk.x) > .05 || Math.abs(wk.y - Rk.y) > .05) return 0;
        const Tk = rk([Yk[0] + Qk[0], Yk[1], Yk[2] + Qk[2]]).x - wk.x;
        return Math.abs(Tk) < .3 ? 0 : Tk > 0 ? 1 : -1
      }
    }
    class qb {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new Sb, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.dE = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.zB = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((kk => {
          for (const Rk of kk) Rk.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Rk.target, Rk.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.dE || this.clear()
        }, window.addEventListener("resize", this.zB)
      }
      onAfterRender(kk, Rk) {
        var jk;
        this.api = kk, this.project = null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.projectWorldPosToScreenPos) && void 0 !== jk ? jk : null, this.queued || this.dE || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.dE = !0;
        for (const kk of this.moved.keys()) kk.style.transform = "";
        this.moved.clear();
        for (const kk of this.sideLabels.keys()) kk.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.zB)
      }
      clear() {
        for (const Qk of this.moved.keys()) Qk.isConnected || this.moved.delete(Qk);
        for (const Qk of this.sideLabels.keys()) Qk.isConnected || this.sideLabels.delete(Qk);
        if (0 === this.arrows.length) return;
        const kk = performance.now(),
          Rk = kk - this.refreshedAt > 1e3;
        Rk && (this.refreshedAt = kk, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const jk = this.trackerBox(),
          rk = this.barsBox(),
          Yk = this.toastBox(Rk);
        (jk || rk || Yk) && Rk && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Qk = 0; Qk < this.arrows.length; Qk++) {
          const Rk = this.arrows[Qk];
          this.labelOffsets.set(Rk, this.runLabelAside(Rk, kk));
          const wk = (jk ? this.shiftLeftOf(Rk, jk) : 0) || this.shiftOnScreen(Rk),
            Tk = Math.min(rk ? this.liftAbove(Rk, rk, wk) : 0, Yk ? this.liftAbove(Rk, Yk, wk) : 0),
            ck = this.moved.get(Rk);
          if (0 !== wk || 0 !== Tk) {
            const kk = 0 === Tk ? `translateX(${wk}px)` : `translate(${wk}px, ${Tk}px)`;
            ck !== kk && (Rk.style.transform = kk, this.moved.set(Rk, kk))
          } else void 0 !== ck && (Rk.style.transform = "", this.moved.delete(Rk))
        }
      }
      trackerBox() {
        var kk, Rk;
        const jk = null !== (kk = this.tracker) && void 0 !== kk && kk.isConnected ? this.tracker : null !== (Rk = this.trackers[0]) && void 0 !== Rk ? Rk : null;
        if (jk !== this.tracker && this.watch(jk), this.boxStale && jk) {
          var rk, Yk, Qk;
          this.boxStale = !1;
          const kk = jk.closest(".NoRoom") ? null : jk.getBoundingClientRect(),
            Rk = kk && kk.width > 0 ? null === (rk = this.hud) || void 0 === rk ? void 0 : rk.getBoundingClientRect() : void 0,
            wk = kk && Rk ? Math.max(kk.top, Rk.top) : null !== (Yk = null === kk || void 0 === kk ? void 0 : kk.top) && void 0 !== Yk ? Yk : 0,
            Tk = kk && Rk ? Math.min(kk.bottom, Rk.bottom) : null !== (Qk = null === kk || void 0 === kk ? void 0 : kk.bottom) && void 0 !== Qk ? Qk : 0;
          this.box = kk && kk.width > 0 && Tk > wk ? {
            left: kk.left,
            top: wk,
            right: kk.right,
            bottom: Tk
          } : null
        }
        return jk ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var kk;
          this.barsStale = !1;
          const Rk = null === (kk = this.statBars[0]) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
          this.bars = Rk && Rk.width > 0 && Rk.height > 0 ? {
            left: Rk.left,
            top: Rk.top,
            right: Rk.right,
            bottom: Rk.bottom
          } : null
        }
        return this.bars
      }
      toastBox(kk) {
        var Rk;
        const jk = null !== (Rk = this.toasts[0]) && void 0 !== Rk ? Rk : null;
        if (jk !== this.toastEl || kk && jk) {
          this.toastEl = jk;
          const kk = null === jk || void 0 === jk ? void 0 : jk.getBoundingClientRect();
          this.toast = kk && kk.width > 0 && kk.height > 0 ? {
            left: kk.left,
            top: kk.top,
            right: kk.right,
            bottom: kk.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(kk, Rk, jk) {
        var rk;
        const Yk = this.anchorOf(kk);
        if (!Yk) return 0;
        const Qk = Yk.x + jk + (null !== (rk = this.labelOffsets.get(kk)) && void 0 !== rk ? rk : 0),
          {
            halfWidth: wk,
            labelled: Tk
          } = this.extentOf(kk),
          ck = Yk.y + this.em * (Tk ? 6.2 : 3);
        return ck < Rk.top - 6 || Qk + wk < Rk.left - 6 || Qk - wk > Rk.right + 6 ? 0 : Rk.top - 6 - ck
      }
      watch(kk) {
        var Rk, jk;
        this.tracker && this.sizes.unobserve(this.tracker), null === (Rk = this.hud) || void 0 === Rk || Rk.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = kk, this.hud = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.closest(".Baf2QuestHud")) && void 0 !== jk ? jk : null, this.box = null, this.boxStale = !0, kk && this.sizes.observe(kk), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(kk, Rk) {
        var jk;
        const rk = this.anchorOf(kk);
        if (!rk) return 0;
        const {
          y: Yk
        } = rk, Qk = rk.x + (null !== (jk = this.labelOffsets.get(kk)) && void 0 !== jk ? jk : 0), wk = this.em, {
          halfWidth: Tk,
          labelled: ck
        } = this.extentOf(kk), yk = Yk - wk, Uk = Qk + Tk;
        return Yk + wk * (ck ? 6.2 : 3) < Rk.top || yk > Rk.bottom || Uk < Rk.left - 6 || Qk - Tk > Rk.right ? 0 : Math.max(Rk.left - 6 - Uk, 6 - (Qk - Tk))
      }
      shiftOnScreen(kk) {
        var Rk;
        const jk = this.anchorOf(kk);
        if (!jk) return 0;
        const {
          halfWidth: rk
        } = this.extentOf(kk), Yk = jk.x + (null !== (Rk = this.labelOffsets.get(kk)) && void 0 !== Rk ? Rk : 0), Qk = Yk + rk - (this.innerWidth - 6);
        return Qk > 0 ? -Qk : Math.max(0, 6 - (Yk - rk))
      }
      runLabelAside(kk, Rk) {
        var jk;
        let rk = null;
        for (let wk = 0; wk < kk.children.length; wk++) kk.children[wk].classList.contains("DirectionArrowLabel") && (rk = kk.children[wk]);
        if (!rk) return 0;
        const Yk = kk.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(kk) : null,
          Qk = (Yk && this.api ? this.side.sideOf(this.api, {
            x: Yk.x / this.innerWidth * 100,
            y: Yk.y / this.innerHeight * 100
          }, Rk, this.project) : 0) * this.halfWidthOf(rk);
        return Qk !== (null !== (jk = this.sideLabels.get(rk)) && void 0 !== jk ? jk : 0) && (rk.style.transform = 0 === Qk ? "" : `translateX(-50%) translateX(${Qk}px)`, 0 === Qk ? this.sideLabels.delete(rk) : this.sideLabels.set(rk, Qk)), Qk
      }
      extentOf(kk) {
        let Rk = this.em,
          jk = !1;
        for (let rk = 0; rk < kk.children.length; rk++) {
          const Yk = kk.children[rk],
            Qk = Yk.classList.contains("DirectionArrowLabel");
          jk ||= Qk, (Qk || Yk.classList.contains("DirectionArrowDistance")) && (Rk = Math.max(Rk, this.halfWidthOf(Yk)))
        }
        return {
          halfWidth: Rk,
          labelled: jk
        }
      }
      halfWidthOf(kk) {
        let Rk = this.halfWidths.get(kk);
        return void 0 === Rk && (Rk = kk.offsetWidth / 2, this.halfWidths.set(kk, Rk), this.sizes.observe(kk), this.labels.add(kk)), Rk
      }
      forgetGoneLabels() {
        for (const kk of this.labels) kk.isConnected || (this.sizes.unobserve(kk), this.halfWidths.delete(kk), this.labels.delete(kk))
      }
      anchorOf(kk) {
        const Rk = kk.style.translate,
          jk = this.anchors.get(kk);
        if (jk && jk.translate === Rk && jk.innerWidth === this.innerWidth && jk.innerHeight === this.innerHeight) return jk;
        const rk = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Rk);
        if (!rk) return null;
        const Yk = {
          translate: Rk,
          x: parseFloat(rk[1]) / 100 * this.innerWidth,
          y: parseFloat(rk[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(kk, Yk), Yk
      }
    }
    const nb = "Baf2ArrowText";

    function Kb(kk, Rk) {
      const jk = kk.rows.find((kk => kk.current));
      return Fk(kk.tutorial) && null !== jk && void 0 !== jk && jk.item && ZY(jk) && Kk(jk.item).includes(Rk) ? jk.item : null
    }
    const ab = new class {
      constructor(kk) {
        this.select = kk, this.picks = new Map
      }
      open(kk, Rk, jk) {
        const rk = Kb(Rk, kk);
        null !== rk && this.lE(kk, rk, jk)
      }
      follow(kk, Rk) {
        if (Tk())
          for (const [jk, {
              item: rk,
              had: Yk
            }] of this.picks) {
            const Qk = Kb(kk, jk);
            Qk !== rk && (null !== Qk && Rk(rk) > Yk ? this.lE(jk, Qk, Rk) : this.picks.delete(jk))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      lE(kk, Rk, jk) {
        this.picks.set(kk, {
          item: Rk,
          had: jk(Rk)
        }), this.select(kk, Rk)
      }
    }(lY.n);

    function pb(kk) {
      return Rk => {
        let jk = 0;
        for (const rk of kk.getInventoryItems())(null === rk || void 0 === rk ? void 0 : rk.name) === Rk && (jk += null === rk.amount ? 1 : Math.max(rk.amount, 0));
        return jk
      }
    }

    function zb(kk, Rk, jk, rk) {
      var Yk;
      kk.getClientOption(Rk, "canCraft") && "inventory" !== (null === (Yk = TY.g.topDialog()) || void 0 === Yk ? void 0 : Yk.menu) && (ab.open(jk, rk.get(), pb(kk)), TY.g.toggleDialog("inventory", jk))
    }
    let Fb = null,
      Hb = !1;

    function Zb(kk) {
      const Rk = (0, yQ.c)();
      kk === Fb && Rk === Hb || (Fb = kk, Hb = Rk, (0, lY.p)(function(kk, Rk) {
        const jk = new Map;
        for (let rk = kk + 1; rk <= Yk.length; rk++) {
          const Yk = FQ(rk, kk, Rk);
          if (Yk)
            for (const Rk of bk(rk).unlocks) jk.set(Rk, {
              ...Yk,
              stepsAway: rk - kk
            })
        }
        return jk
      }(kk, Rk)))
    }

    function ob() {
      return (0, lY.t)(zQ(Object.keys(nk), qQ)), () => {
        (0, lY.t)([])
      }
    }

    function tb(kk, Rk, jk) {
      var rk, Yk;
      const Qk = kk.getTargetedBlock();
      if (!Qk || ! function(kk, Rk, jk) {
          if ("Chest" !== Rk) return !1;
          const rk = kk.split("|")[0];
          if (!kj(rk) || 0 === nR[rk].outputSlots.length) return !1;
          const Yk = OL(kk);
          return jk[0] === Yk[0] && jk[1] === Yk[1] && jk[2] === Yk[2]
        }(jk, null === (rk = kk.YV(Rk)) || void 0 === rk ? void 0 : rk.name, Qk.normal)) return !1;
      const [wk, Tk, ck] = Qk.KE, yk = kk.getBlockId(wk, Tk, ck);
      return 0 === yk || !0 === (null === (Yk = pk.h[yk]) || void 0 === Yk ? void 0 : Yk.canBePlacedOver)
    }
    var Xb = jk(13244);
    const xb = new Set(wj.e);
    class Jb {
      constructor(kk) {
        this.toasts = kk, this.lastAt = -1 / 0
      }
      onAltAction(kk, Rk, jk) {
        const rk = kk.getTargetedBlock();
        if (!rk || function(kk) {
            const Rk = kk.split("|")[0];
            return kj(Rk) || null !== Gr(Rk) || Sk(Rk) || wj.e.includes(Rk)
          }(jk) && !xb.has(jk.split("|")[0])) return;
        const Yk = kk.YV(Rk);
        if (!Yk || !xb.has(Yk.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Qk = Yk.typeObj.id,
          [wk, Tk, ck] = rk.KE,
          yk = kk.getBlockId(wk, Tk, ck),
          Uk = pk.h[yk];
        (0 === yk || null !== Uk && void 0 !== Uk && Uk.yC || null !== Uk && void 0 !== Uk && Uk.canBePlacedOver) && kk.isSolidToPlayerBlockId(Qk) && kk.canModifyBlockAt(wk, Tk, ck) && kk.bjk(wk, Tk, ck, Qk) && !kk.bjk(wk, Tk, ck, Qk, Rk) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, sk.Ad)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, sk.B.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class Nb {
      constructor(kk) {
        this.show = kk, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(kk, Rk, jk) {
        var rk;
        if (!Rk) return this.started = null, void this.gatedThisHold.clear();
        if (!kk) return void(this.started = null);
        const Yk = `${kk.x},${kk.y},${kk.z},${kk.held}`;
        if (Yk === this.started) return;
        this.started = Yk;
        const Qk = Kr(kk.y) ? oD(kk.block, kk.held, kk.level) : null;
        if (null === Qk || this.gatedThisHold.has(Yk)) return;
        this.gatedThisHold.add(Yk);
        const wk = kk.block.split("|")[0];
        jk - (null !== (rk = this.hintedAt.get(wk)) && void 0 !== rk ? rk : -1 / 0) < 5e3 || (this.hintedAt.set(wk, jk), this.show({
          baf2ToastText: tD(Qk, kk.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var vb = jk(39);

    function fb(kk, Rk) {
      const jk = [...kk.baf2CoreBankPaused];
      for (const [Yk] of kk.baf2CoreBanked) jk.push(Yk);
      for (const wk of Yk) {
        for (const {
            item: kk
          }
          of wk.cost) jk.push(kk);
        for (const kk of wk.newDeposits) jk.push(kk.block);
        for (const kk of wk.unlocks) jk.push(kk, ak(kk));
        wk.reward && jk.push(wk.reward);
        for (const {
            item: kk
          }
          of null !== (rk = null === (Qk = wk.charge) || void 0 === Qk ? void 0 : Qk.items) && void 0 !== rk ? rk : []) {
          var rk, Qk;
          jk.push(kk)
        }
      }
      return {
        message: kk,
        itemNames: Rk([...new Set(jk)])
      }
    }
    const ib = "baf2MultiblockGuide";
    const Vb = new Map;
    const sb = function(kk, Rk, jk, Yk) {
      let {
        localPlayerId: Qk
      } = Yk;
      const wk = new Ww,
        Tk = new tC,
        yk = new iC,
        Uk = new vC(yk),
        Ak = (kk, Rk) => {
          Rk ? Uk.observe(kk) : Uk.unobserve(kk)
        },
        Ck = new NC,
        Ek = new sC(Ak),
        Gk = kk => Ek.covers(kk),
        Lk = new yE;
      let Dk;
      const bk = new Bw(((kk, Rk) => {
          Dk.sendMessageToServer(kk, Rk)
        })),
        Bk = () => {
          bk.send("baf2QuestBookRequest", null)
        },
        dk = kk => {
          bk.send(Hk, kk)
        },
        lk = kk => function(kk, Rk, jk) {
          const rk = {};
          for (const Yk of jk) {
            let jk = Vb.get(Yk);
            void 0 === jk && (jk = kk.getItemStat(Rk, Yk, "displayName"), Vb.set(Yk, jk)), rk[Yk] = jk
          }
          return rk
        }(Dk, Qk, kk),
        qk = new aY(Bk),
        nk = new qE((() => QY.c.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        Kk = new rU(bk, qk, nk),
        ak = new zE,
        zk = new Jb(nk),
        Fk = new Nb((kk => {
          nk.show(kk, kk.baf2ToastMs)
        })),
        tk = new NE(Ak),
        Xk = new TD(tk),
        xk = new Uw,
        Jk = new FD,
        Nk = new Xw,
        vk = new PE({
          read: () => !1 !== vb.k.getItem(ib),
          write: kk => {
            vb.k.setItem(ib, kk)
          }
        }),
        fk = new DG(vk),
        ik = new IG(vk),
        Vk = new fG(vk, (kk => function(kk, Rk) {
          const jk = oT(Rk.w, Rk.h, Rk.d),
            rk = new Uint8Array(jk);
          for (let Yk = 0; Yk < jk; Yk++) {
            const jk = AG(kk, Vj(Rk, mj(Rk, Yk)));
            rk[Yk] = null === jk ? 0 : zT(jk)
          }
          return rk
        }(Dk, kk)), dk),
        Pk = new iG(vk, dk),
        mk = new NG,
        hk = (kk, Rk) => {
          let [jk, rk, Yk] = kk;
          mk.answered(Rk) || nk.show({
            baf2ToastText: [(0, sk.Ad)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: jk,
                h: rk,
                d: Yk
              }
            }, sk.B.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      Vk.onSizeNotTaken(hk), Pk.onSizeNotTaken(hk);
      const gk = new PG,
        ek = new nL(vk),
        Mk = new aL,
        kR = new NL(Mk),
        RR = new eL,
        rR = new cD,
        YR = new BD(rR),
        QR = new zD(rR),
        cR = rR.lookSource(),
        yR = new uD({
          handles: kk => cR.handles(kk) || kk === uk,
          line: (kk, Rk) => kk === uk ? function(kk, Rk, jk) {
            var rk;
            const Yk = Ok(null === (rk = Rk.at(jk)) || void 0 === rk ? void 0 : rk.item);
            return null === Yk ? {
              key: `${iD}lookFarmEmpty`
            } : {
              key: kk.blockIdToBlockName(kk.getBlockId(jk[0], jk[1], jk[2])).endsWith("|Running") ? `${iD}lookFarmRunning` : `${iD}lookFarmWaiting`,
              keys: {
                mob: Wk(Yk)
              }
            }
          }(Dk, tk, Rk) : cR.line(kk, Rk),
          version: () => cR.version() + tk.version()
        }, (kk => lG(vk.all(), kk, (kk => AG(Dk, kk)))), (() => qk.get().tier)),
        UR = new yL,
        AR = new Yb,
        ER = new Ub,
        GR = Ub.blade(),
        LR = new Bb,
        DR = new ZE,
        bR = new qb,
        IR = new Gb,
        dR = new Eb;
      let lR = -1 / 0,
        SR = -1 / 0,
        qR = -1 / 0;
      const KR = () => {
          bk.send(jR, {
            baf2IslandsAction: "close"
          }), qR = Date.now()
        },
        aR = [];

      function pR(kk) {
        var Rk, jk, rk, Yk, Qk, wk, ck;
        "core" === (null === (Rk = Tk.get()) || void 0 === Rk ? void 0 : Rk.kind) && "core" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && bk.send(Ik, {
          baf2CoreAction: "close"
        }), "power" === (null === (jk = Tk.get()) || void 0 === jk ? void 0 : jk.kind) && "power" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && bk.send("baf2PowerClose", null), "water" === (null === (rk = Tk.get()) || void 0 === rk ? void 0 : rk.kind) && "water" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && bk.send(wR.y, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (Yk = Tk.get()) || void 0 === Yk ? void 0 : Yk.kind) && "terminal" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && bk.send(TR, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (Qk = Tk.get()) || void 0 === Qk ? void 0 : Qk.kind) && "islands" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && KR();
        const yk = rR.getStatus();
        "collider" === (null === (wk = Tk.get()) || void 0 === wk ? void 0 : wk.kind) && "collider" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && yk && bk.send(CR, {
          baf2ColAt: yk.baf2ColAt,
          baf2ColAction: "close"
        });
        const Uk = kk => "reactor" === kk || "battery" === kk;
        if (Uk(null === (ck = Tk.get()) || void 0 === ck ? void 0 : ck.kind) && !Uk(null === kk || void 0 === kk ? void 0 : kk.kind)) {
          var Ak, Ck, Ek;
          const kk = "reactor" === (null === (Ak = Tk.get()) || void 0 === Ak ? void 0 : Ak.kind) ? null === (Ck = Vk.get()) || void 0 === Ck ? void 0 : Ck.status.baf2RxAt : null === (Ek = Pk.get()) || void 0 === Ek ? void 0 : Ek.status.baf2BatAt;
          kk && dk(Zk(kk, "close"))
        }
        "quests" === (null === kk || void 0 === kk ? void 0 : kk.kind) && Bk(), Tk.set(kk), null === kk && ak.release()
      }

      function zR() {
        (0, YY.o)(), pR(null)
      }
      let FR = new Set,
        HR = !1;
      const ZR = {
        onCreate: kk => {
          Dk = kk, Dk.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const Rk of BR) {
            const kk = nR[Rk].inputSlots ? CT(wk) : yT(Rk, wk, xk, bk);
            aR.push((0, jY.g)(Rk, kk))
          }
          aR.push((0, YY.V)((0, rk.createElement)(rk.Fragment, null, (0, rk.createElement)(mC, {
            controller: Ek
          }), (0, rk.createElement)(iE, {
            store: tk
          }), (0, rk.createElement)(hD, {
            store: yR
          }), (0, rk.createElement)(lE, {
            store: qk
          }), (0, rk.createElement)(aE, {
            store: nk
          }), (0, rk.createElement)(FE, {
            store: ak
          }), (0, rk.createElement)(tE, {
            store: DR
          }), (0, rk.createElement)(uG, {
            store: gk
          }), (0, rk.createElement)(pL, {
            store: Mk
          })), {
            content: (0, rk.createElement)(XC, {
              requests: bk,
              store: Tk,
              power: xk,
              water: Nk,
              reactor: Vk,
              battery: Pk,
              collider: rR,
              terminal: Jk,
              quests: qk,
              tutorial: Kk,
              close: YY.p,
              leave: () => {
                ak.dropHeld(), (0, YY.o)()
              },
              askIslands: () => {
                qR = -1 / 0, lR = Date.now(), bk.send(jR, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, YY.o)(), TY.g.openPage(jj.r.SOCIAL)
              },
              showCore: kk => {
                pR({
                  kind: "core",
                  core: kk
                }), bk.send(Ik, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              pR(null)
            }
          })), aR.push((0, rY.y)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              pR({
                kind: "quests"
              }), (0, YY.G)()
            }
          })), aR.push(function(kk, Rk) {
            let jk = null,
              rk = () => {};
            const Yk = Rk => {
              var Yk;
              let {
                tutorial: Qk,
                tutorialKnown: wk
              } = Rk;
              (null === (Yk = jk) || void 0 === Yk ? void 0 : Yk.tutorial) === Qk && jk.tutorialKnown === wk || (jk = {
                tutorial: Qk,
                tutorialKnown: wk
              }, rk = (0, rY.y)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: RU[Qk],
                icon: {
                  kind: "icon",
                  name: kU[Qk]
                },
                iconOnly: !0,
                disabled: !wk,
                className: "Baf2TutorialButton",
                onClick: () => {
                  kk.next()
                }
              }))
            };
            Yk(Rk.get());
            const Qk = dY.l.subscribe(qY, Yk);
            return () => {
              dY.l.unsubscribe(Qk), rk()
            }
          }(Kk, qk)), HR = !1, aR.push((0, yQ.f)((() => {
            null !== Fb && Zb(Fb)
          }))), aR.push(ob()), aR.push(iY()), aR.push(function(kk) {
            const Rk = pb(kk),
              jk = dY.l.subscribe(qY, (kk => {
                ab.follow(kk, Rk)
              }));
            return () => {
              dY.l.unsubscribe(jk), ab.clear()
            }
          }(Dk)), aR.push(function() {
            const kk = document.documentElement,
              Rk = (0, AE.b)(".InvenBodyRight", [], (() => {
                const Rk = document.querySelector(".InvenBodyRight");
                Rk && kk.style.setProperty("--baf2-backpack-width", `${Rk.offsetWidth}px`)
              }));
            return () => {
              Rk(), kk.style.removeProperty("--baf2-backpack-width")
            }
          }()), aR.push(function() {
            const kk = document.documentElement;
            return kk.classList.add(nb), () => {
              kk.classList.remove(nb)
            }
          }()), aR.push((() => {
            Uk.dispose(), yk.dispose()
          })), Lk.start(Dk), aR.push((() => {
            Lk.dispose(), LR.dispose(), Xk.dispose()
          }))
        },
        onClose: () => {
          (0, lY.s)([]), vY = null, NY = new Set, Fb = null, (0, lY.p)(new Map), Vb.clear();
          for (const kk of aR) kk();
          qk.dispose(), yR.dispose(), nk.dispose(), ak.dispose(), UR.dispose(), AR.dispose(Dk), fk.dispose(Dk), ik.dispose(Dk), ek.dispose(Dk), kR.dispose(Dk), Mk.dispose(), RR.dispose(), vk.dispose(), Vk.dispose(), Pk.dispose(), gk.dispose(), ER.dispose(), GR.dispose(), DR.dispose(), YR.dispose(Dk), QR.dispose(Dk), rR.dispose(), bR.dispose()
        },
        onAfterRender: (kk, Rk) => {
          var jk, rk, Yk;
          try {
            Lk.onAfterRender(Rk)
          } catch (yk) {
            console.error("Error drawing BAF2 belt items", yk)
          }
          try {
            LR.onAfterRender(Dk, Qk)
          } catch (yk) {
            console.error("Error drawing BAF2 jet flames", yk)
          }
          HR || (HR = !0, bk.send("baf2ClientReady", null));
          const wk = Dk.getPositionView(Qk);
          Ek.onAfterRender(Rk, wk, Ck), tk.onAfterRender(Rk, wk, Ck, Gk), Uk.run(Ck), UR.onAfterRender(Dk, wk), AR.onAfterRender(Dk, wk), Xk.onAfterRender(Dk, wk), fk.onAfterRender(Dk, wk), ik.onAfterRender(Dk, Qk, wk), ek.onAfterRender(Dk, Qk, wk), kR.onAfterRender(Dk, Qk), RR.onAfterRender(Dk, wk), qk.onPlayerY(wk[1]), YR.onAfterRender(Dk), QR.onAfterRender(Dk, Qk, wk);
          const ck = Dk.getTargetedBlock();
          yR.onAfterRender(Dk, Qk, null !== (jk = null === ck || void 0 === ck ? void 0 : ck.RP) && void 0 !== jk ? jk : 0, null !== (rk = null === ck || void 0 === ck ? void 0 : ck.position) && void 0 !== rk ? rk : null), bR.onAfterRender(Dk, Rk), Fk.onMining(function(kk, Rk) {
            var jk, rk;
            const Yk = kk.getMiningBlock();
            if (!Yk) return null;
            const Qk = (0, pk.f)(kk.getBlockId(Yk[0], Yk[1], Yk[2])),
              wk = null !== (jk = null === (rk = kk.YV(Rk)) || void 0 === rk ? void 0 : rk.name) && void 0 !== jk ? jk : null,
              Tk = kk.getItemStat(Rk, Qk.split("|")[0], "harvestLevel");
            return {
              block: Qk,
              x: Yk[0],
              y: Yk[1],
              z: Yk[2],
              held: wk,
              level: Tk
            }
          }(Dk, Qk), Dk.isMining(), performance.now()), "dropMap" === (null === (Yk = Tk.get()) || void 0 === Yk ? void 0 : Yk.kind) && Kr(wk[1]) && zR()
        },
        onPlayerChangeBlock: (kk, Rk, jk, rk, Yk, wk) => {
          kk === Qk && function(kk, Rk, jk, rk, Yk, Qk, wk) {
            const Tk = Cb(Qk, wk, kk.isPlayerCrouching(Rk));
            if (null === Tk) return;
            if (kk.DC(jk, rk, Yk, Tk), !kk.getClientOption(Rk, "canPickUpItems")) return;
            const ck = WR[Tk.split("|")[0]];
            var yk, Uk, Ak;
            void 0 !== ck && (yk = kk.getInventoryItems(), Uk = ck, Ak = mE.e.maxItemStackSize, kk.getInventoryFreeSlotCount(Rk) > 0 || yk.some((kk => null !== kk && kk.name === Uk && null !== kk.amount && kk.amount < Ak))) && kk.playSound(Rk, (0, Xb.e)("pickUp"), .5, 1)
          }(Dk, kk, Rk, jk, rk, Yk, wk)
        },
        onPlayerAltAction: (kk, Rk, jk, rk, Yk) => {
          var wk, Tk;
          if (!Dk.getClientOption(Qk, "canPickUpItems")) return;
          const ck = null !== (wk = null === (Tk = Dk.YV(Qk)) || void 0 === Tk ? void 0 : Tk.name) && void 0 !== wk ? wk : null,
            yk = function(kk, Rk) {
              const jk = kk.split("|")[0];
              return Sk(jk) && Rk !== mr && "Sky Pack" !== Rk ? jk : null
            }(Yk, ck);
          if (null !== yk) return void(IR.tap(yk, performance.now()) && zb(Dk, Qk, yk, qk));
          if (!Fr(ck)) return;
          const Uk = dR.isNewPress(performance.now()),
            Ak = function(kk, Rk, jk) {
              return !Fr(Rk) || jk ? null : vr(kk)
            }(Yk, ck, Dk.isPlayerCrouching(Qk));
          null !== Ak && Uk && Dk.DC(Rk, jk, rk, Ak)
        },
        onPlayerAttemptAltAction: (kk, Rk, jk, rk, Yk) => {
          if (function(kk, Rk, jk, rk, Yk) {
              "Workbench" === rk.split("|")[0] && kk.getClientOption(jk, "canCraft") && (ab.open("Workbench", Yk.get(), pb(kk)), Rk.send("baf2WorkbenchOpened", null))
            }(Dk, bk, Qk, Yk, qk), tb(Dk, Qk, Yk)) return "preventAction";
          zk.onAltAction(Dk, Qk, Yk)
        },
        onReceivedMessageFromServer: (kk, Rk) => {
          if ("baf2MachineStatus" === kk) {
            var jk, rk, Yk, yk, Uk, Ak, Ck, Gk, Bk, Ik, dk, Sk, Kk, pk, zk, Fk;
            const kk = Rk,
              Qk = kk.baf2MachineTaught;
            wk.set(kk.baf2MachinePos, {
              status: kk.baf2MachineStatus,
              power: null !== (jk = kk.baf2MachinePower) && void 0 !== jk ? jk : null,
              opLeftMs: null !== (rk = kk.baf2MachineOpLeftMs) && void 0 !== rk ? rk : null,
              dug: kk.baf2MachineYield ? {
                item: kk.baf2MachineYield,
                name: lk([kk.baf2MachineYield])[kk.baf2MachineYield]
              } : null,
              powerCap: null !== (Yk = kk.baf2MachinePowerCap) && void 0 !== Yk ? Yk : null,
              powerRates: null !== (yk = kk.baf2MachinePowerRates) && void 0 !== yk ? yk : null,
              coupled: !0 === kk.baf2MachineCoupled,
              couplerLevel: null !== (Uk = kk.baf2MachineCoupler) && void 0 !== Uk ? Uk : 1,
              taught: Qk,
              taughtName: Qk ? lk([Qk])[Qk] : null,
              tier: null !== (Ak = kk.baf2MachineTier) && void 0 !== Ak ? Ak : null,
              input: null !== (Ck = kk.baf2MachineInput) && void 0 !== Ck ? Ck : null,
              inertCoupler: null !== (Gk = kk.baf2MachineInertCoupler) && void 0 !== Gk ? Gk : null,
              inputShort: null !== (Bk = kk.baf2MachineInputShort) && void 0 !== Bk ? Bk : null,
              field: null !== (Ik = kk.baf2MachineField) && void 0 !== Ik ? Ik : null,
              noSeeds: !0 === kk.baf2MachineNoSeeds,
              doubleRelay: !0 === kk.baf2MachineDoubleRelay,
              fuelFed: !0 === kk.baf2MachineFuelFed,
              fuelFeeds: !0 === kk.baf2MachineFuelFeeds,
              coreFull: !0 === kk.baf2MachineCoreFull,
              waterUnpowered: !0 === kk.baf2MachineWaterUnpowered,
              powerShort: !0 === kk.baf2MachinePowerShort,
              powerWait: !0 === kk.baf2MachinePowerWait,
              reactorPowered: !0 === kk.baf2MachineReactorPowered,
              fuelLeftMs: null !== (dk = kk.baf2MachineFuelLeftMs) && void 0 !== dk ? dk : null,
              burning: null !== (Sk = kk.baf2MachineBurning) && void 0 !== Sk ? Sk : null,
              fuelKeep: null !== (Kk = kk.baf2MachineFuelKeep) && void 0 !== Kk ? Kk : null,
              water: null !== (pk = kk.baf2MachineWater) && void 0 !== pk ? pk : null,
              farm: null !== (zk = kk.baf2MachineFarm) && void 0 !== zk ? zk : null,
              cryo: null !== (Fk = kk.baf2MachineCryo) && void 0 !== Fk ? Fk : null
            })
          } else if ("baf2StationOpen" === kk) {
            const kk = Rk.baf2Station;
            IR.consumeServerOpen(kk, performance.now()) || zb(Dk, Qk, kk, qk)
          } else if ("baf2Power" === kk) {
            const kk = Rk;
            xk.set(kk), kk.baf2PowerOpen && (pR({
              kind: "power"
            }), (0, YY.G)())
          } else if (kk === wR.u) {
            const kk = Rk;
            Nk.set(kk), kk.baf2WaterOpen && (pR({
              kind: "water"
            }), (0, YY.G)())
          } else if ("baf2RxPlans" === kk) {
            var Hk, Zk, Xk;
            const kk = Rk;
            vk.UC(kk);
            const jk = new Set(kk.baf2RxPlanList.map((kk => {
              let [Rk, jk, rk] = kk;
              return `${Rk},${jk},${rk}`
            })));
            gk.retain(jk);
            const rk = null === (Hk = Tk.get()) || void 0 === Hk ? void 0 : Hk.kind,
              Yk = "reactor" === rk ? null === (Zk = Vk.get()) || void 0 === Zk ? void 0 : Zk.status.baf2RxAt : "battery" === rk ? null === (Xk = Pk.get()) || void 0 === Xk ? void 0 : Xk.status.baf2BatAt : void 0;
            Yk && FR.has(Yk.join(",")) && !jk.has(Yk.join(",")) && zR(), FR = jk
          } else if ("baf2RxStatus" === kk) {
            const kk = Rk;
            Vk.set(kk), kk.baf2RxOpen && (pR({
              kind: "reactor"
            }), (0, YY.G)())
          } else if ("baf2BatStatus" === kk) {
            const kk = Rk;
            Pk.set(kk), kk.baf2BatOpen && (pR({
              kind: "battery"
            }), (0, YY.G)())
          } else if ("baf2RxAlarm" === kk) gk.UC(Rk);
          else if ("baf2Bomb" === kk) Mk.UC(Rk, Dk.getPositionView(Qk));
          else if ("baf2Fallout" === kk) RR.UC(Rk);
          else if ("baf2ColBeams" === kk) rR.onBeams(Rk);
          else if ("baf2ColStatus" === kk) {
            const kk = Rk;
            var fk, ik;
            if (rR.onStatus(kk), kk.baf2ColOpen) rR.onOpen(null !== (fk = null === (ik = Dk.YV(Qk)) || void 0 === ik ? void 0 : ik.name) && void 0 !== fk ? fk : null), pR({
              kind: "collider"
            }), (0, YY.G)()
          } else if ("baf2Terminal" === kk) {
            const kk = Rk;
            var sk;
            if (Jk.apply(kk)) kk.baf2TermReset && (pR({
              kind: "terminal"
            }), (0, YY.G)());
            else "terminal" === (null === (sk = Tk.get()) || void 0 === sk ? void 0 : sk.kind) && (Tk.set(null), (0, YY.o)())
          } else if ("baf2Core" === kk) {
            var uk;
            const kk = Rk;
            if (ck(!0 === kk.baf2CoreNuclear), function(kk, Rk) {
                return "core" === (null === kk || void 0 === kk ? void 0 : kk.kind) && Rk.baf2CoreTier > kk.core.message.baf2CoreTier
              }(Tk.get(), kk)) return void(0, YY.o)();
            if (kk.baf2CoreRefresh && "core" !== (null === (uk = Tk.get()) || void 0 === uk ? void 0 : uk.kind)) return;
            pR({
              kind: "core",
              core: fb(kk, lk)
            }), kk.baf2CoreRefresh || (0, YY.G)()
          } else if ("baf2WrenchUndo" === kk) {
            const {
              baf2WrenchPos: kk,
              baf2WrenchBlock: jk
            } = Rk;
            Dk.DC(kk[0], kk[1], kk[2], jk)
          } else if ("baf2Toast" === kk) {
            const kk = Rk;
            mk.heard(performance.now(), kk.baf2ToastMs), nk.show(kk)
          } else if ("baf2Area" === kk) ak.arrive(Rk, null !== Tk.get());
          else if ("baf2Quest" === kk) {
            const kk = Rk;
            ck(!0 === kk.baf2QuestNuclear), qk.set(kk, function(kk, Rk) {
              var jk, rk, Yk, Qk, wk;
              const Tk = [];
              for (const [, , Uk, , , , , , Ak, Ck] of kk.baf2QuestSteps) null !== Uk && Tk.push(Uk), Tk.push(...null !== Ak && void 0 !== Ak ? Ak : [], ...null !== Ck && void 0 !== Ck ? Ck : []);
              kk.baf2QuestReward && Tk.push(kk.baf2QuestReward);
              const ck = null === (jk = kk.baf2QuestSide) || void 0 === jk ? void 0 : jk[2][2];
              ck && Tk.push(ck), Tk.push(...null !== (rk = null === (Yk = kk.baf2QuestSide) || void 0 === Yk ? void 0 : Yk[2][8]) && void 0 !== rk ? rk : [], ...null !== (Qk = null === (wk = kk.baf2QuestSide) || void 0 === wk ? void 0 : wk[2][9]) && void 0 !== Qk ? Qk : []);
              for (const [Uk] of null !== (yk = kk.baf2QuestAlso) && void 0 !== yk ? yk : []) {
                var yk;
                Tk.push(Uk)
              }
              return Rk(Tk)
            }(kk, lk)), Zb(kk.baf2QuestTier)
          } else if ("baf2Route" === kk) ! function(kk, Rk) {
            let {
              baf2RouteCells: jk,
              baf2RouteInto: rk
            } = Rk;
            0 !== jk.length && rk ? kk.setRouteChevrons({
              cells: jk.map(((kk, Rk) => {
                const [Yk, , Qk] = function(kk, Rk, jk) {
                  const rk = jk + 1 < kk.length ? kk[jk + 1] : Rk;
                  return [rk[0] - kk[jk][0], 0, rk[2] - kk[jk][2]]
                }(jk, rk, Rk);
                return {
                  pos: kk,
                  way: [Yk, Qk]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : kk.setRouteChevrons(null)
          }(Dk, Rk);
          else if ("baf2QuestBook" === kk) qk.setBook(Rk);
          else if ("baf2Stalls" === kk) Ek.set(Rk.baf2StallCells);
          else if (kk === wj.n) Lk.onMoves(Rk);
          else if (kk === wj.l) Lk.onLines(Rk);
          else if ("baf2Labels" === kk) tk.UC(Rk);
          else if ("baf2DropMap" === kk) pR({
            kind: "dropMap",
            dropMap: Rk
          }), (0, YY.G)();
          else if ("baf2Islands" === kk) {
            var hk, ek;
            const kk = Rk;
            if (bk.syncIslandEdits(kk.baf2IslandsAnswered), !kk.baf2IslandsOpen && "islands" !== (null === (hk = Tk.get()) || void 0 === hk ? void 0 : hk.kind)) return;
            if (kk.baf2IslandsOpen) {
              var Wk, Ok;
              const Rk = TY.g.stack(),
                jk = "other" !== (AR = {
                  askedAtMs: lR,
                  reaskedAtMs: SR,
                  nowMs: Date.now(),
                  panel: null !== (Wk = null === (Ok = Tk.get()) || void 0 === Ok ? void 0 : Ok.kind) && void 0 !== Wk ? Wk : null,
                  inGameMenu: (0, cY.o)(Rk),
                  everythingMenu: (0, cY.h)(Rk, jj.r.SHOP) ? "shop" : (0, cY.g)(Rk) ? "other" : null,
                  focusInvite: void 0 !== kk.baf2IslandsFocusInvite
                }).everythingMenu && (!!AR.focusInvite || "islands" === AR.panel && "clientGame" === AR.inGameMenu || !(AR.nowMs - AR.reaskedAtMs < SY.d) && (AR.nowMs - AR.askedAtMs < SY.d ? "core" === AR.panel && "clientGame" === AR.inGameMenu && null === AR.everythingMenu : "shop" === AR.everythingMenu || null === AR.inGameMenu));
              if (lR = -1 / 0, SR = -1 / 0, !jk) return void KR()
            }
            const jk = (TR = kk.baf2IslandsOpen, cR = "islands" === (null === (ek = Tk.get()) || void 0 === ek ? void 0 : ek.kind), yR = qR, UR = Date.now(), TR && !cR && UR - yR < SY.d);
            var kR;
            if (pR({
                kind: "islands",
                islands: kk,
                arrivedAtMs: Date.now(),
                backToCore: Uy(Tk.get())
              }), jk && (qR = -1 / 0, SR = Date.now(), bk.send(jR, {
                baf2IslandsAction: "open"
              })), kk.baf2IslandsOpen) "clientGame" !== (null === (kR = TY.g.topDialog()) || void 0 === kR ? void 0 : kR.menu) && (0, wY.k)(), (0, YY.G)()
          } else if ("baf2CoopTransfer" === kk) {
            var YR;
            const kk = Rk;
            kk.baf2TransferOn ? (pR({
              kind: "transfer",
              transfer: kk,
              arrivedAtMs: Date.now()
            }), (0, YY.G)()) : "transfer" === (null === (YR = Tk.get()) || void 0 === YR ? void 0 : YR.kind) && (0, YY.o)()
          } else if ("baf2IslandLeft" === kk) {
            var QR;
            ak.dropHeld(), null !== Tk.get() && zR(), "inventory" === (null === (QR = TY.g.topDialog()) || void 0 === QR ? void 0 : QR.menu) && (0, wY.k)()
          } else "baf2Arc" === kk ? ER.UC(Dk, Rk) : "baf2Blade" === kk ? GR.onBlade(Dk, Rk) : "baf2JetFlame" === kk ? LR.UC(Dk, Rk) : "baf2GearPower" === kk && DR.UC(Rk);
          var TR, cR, yR, UR, AR
        }
      };
      return ZR
    }
  },
  66330: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      e: () => Tk
    });
    var rk = jk(472),
      Yk = jk(39112),
      Qk = jk(6308);

    function wk(kk) {
      const Rk = (0, Qk.d)(kk);
      return (0, rk.Wb)(kk, void 0 === Rk ? void 0 : (0, Yk.displayNameOf)(Rk))
    }

    function Tk(kk, Rk) {
      return kk(wk(Rk))
    }
  },
  66356: (kk, Rk, jk) => {
    function rk(kk, Rk, jk) {
      const rk = new Set,
        Yk = new ResizeObserver(jk),
        Qk = () => {
          const Rk = new Set(document.querySelectorAll(kk));
          let Qk = !1;
          for (const kk of rk) Rk.has(kk) || (Yk.unobserve(kk), rk.delete(kk), Qk = !0);
          for (const kk of Rk) rk.has(kk) || (Yk.observe(kk), wk.observe(kk, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), rk.add(kk));
          Qk && jk()
        },
        wk = new MutationObserver((Rk => {
          Rk.some((kk => "attributes" === kk.type)) && jk(), Rk.some((Rk => function(kk, Rk, jk) {
            if ("childList" !== kk.type) return !1;
            for (const rk of kk.addedNodes)
              if (rk instanceof Element && (rk.matches(Rk) || rk.querySelector(Rk))) return !0;
            for (const rk of kk.removedNodes)
              if (rk instanceof Element)
                for (const kk of jk)
                  if (rk.contains(kk)) return !0;
            return !1
          }(Rk, kk, rk))) && Qk()
        }));
      wk.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Tk of Rk) Yk.observe(Tk);
      return window.addEventListener("resize", jk), Qk(), jk(), () => {
        Yk.disconnect(), wk.disconnect(), window.removeEventListener("resize", jk)
      }
    }
    jk.d(Rk, {
      b: () => rk
    })
  },
  66336: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      e: () => Tk,
      f: () => wk
    });
    var rk = jk(1184);
    const Yk = "(max-height: 420px), (max-width: 650px)";

    function Qk() {
      return (0, rk.e)(Yk)
    }

    function wk(kk) {
      return (0, rk.k)(Yk, kk)
    }

    function Tk() {
      return (0, rk.g)(Yk)
    }
  },
  45576: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Gk
    });
    var rk = jk(933),
      Yk = jk(45390);
    const Qk = 1.2,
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
        sU: .5,
        EYk: !1
      },
      Tk = {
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
        sU: .5,
        EYk: !1
      },
      ck = {
        physicsBodyDimensions: {
          width: rk.e.cE,
          height: rk.e.yE
        },
        hitBoxDimensions: {
          width: rk.e.cE + .4,
          height: rk.e.yE + .6
        },
        eyeHeight: rk.e.yE * rk.e.playerEyeToHeightRatio,
        rideHeight: rk.e.yE - .3,
        sU: .5,
        EYk: !1
      },
      yk = {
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
        sU: .5,
        EYk: !1
      },
      Uk = {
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
        sU: .5,
        EYk: !1
      },
      Ak = {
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
        sU: .5,
        EYk: !1
      },
      Ck = {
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
        sU: .5,
        EYk: !1
      },
      Ek = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: rk.e.cE,
            height: rk.e.yE
          },
          hitBoxDimensions: {
            width: rk.e.cE + .4,
            height: rk.e.yE + .6
          },
          eyeHeight: rk.e.yE * rk.e.playerEyeToHeightRatio,
          rideHeight: rk.e.yE - .1,
          sU: Yk.d.sU,
          EYk: !0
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
        },
        Camel: {
          modelScale: Qk,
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
        },
        "Cave Golem": wk,
        "Draugr Zombie": {
          ...ck,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": ck,
        "Frost Golem": wk,
        "Frost Zombie": {
          ...ck,
          defaultPose: "zombie"
        },
        "Frost Skeleton": ck,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: rk.e.cE,
            height: rk.e.yE
          },
          hitBoxDimensions: {
            width: rk.e.cE + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          sU: .5,
          EYk: !1
        },
        Wolf: yk,
        Bear: Uk,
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
          sU: .5,
          EYk: !1
        },
        Stag: Ak,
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
          sU: .5,
          EYk: !1
        },
        Gorilla: Ck,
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
          sU: .5,
          EYk: !1
        },
        "Draugr Huntress": ck,
        "Magma Golem": wk,
        "Spirit Golem": wk,
        "Spirit Wolf": yk,
        "Spirit Bear": Uk,
        "Spirit Stag": Ak,
        "Spirit Gorilla": Ck,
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: rk.e.cE,
            height: rk.e.yE
          },
          hitBoxDimensions: {
            width: rk.e.cE + .4,
            height: rk.e.yE + .6
          },
          eyeHeight: rk.e.yE * rk.e.playerEyeToHeightRatio,
          rideHeight: rk.e.yE - .1,
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: rk.e.cE,
            height: rk.e.yE
          },
          hitBoxDimensions: {
            width: rk.e.cE + .4,
            height: rk.e.yE + .6
          },
          eyeHeight: rk.e.yE * rk.e.playerEyeToHeightRatio,
          rideHeight: rk.e.yE - .1,
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
        },
        Zombie: {
          ...ck,
          defaultPose: "zombie"
        },
        Skeleton: ck,
        Mummy: {
          ...ck,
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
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
          sU: .5,
          EYk: !1
        },
        "Iron Guardian": Tk,
        "Gold Guardian": Tk,
        "Diamond Guardian": Tk,
        "Moonstone Guardian": Tk,
        "Iron Goofy Golem": Tk,
        "Gold Goofy Golem": Tk,
        "Diamond Goofy Golem": Tk,
        "Moonstone Goofy Golem": Tk,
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
          sU: .5,
          EYk: !1
        }
      };

    function Gk(kk) {
      return Ek[kk]
    }
  },
  45557: (kk, Rk, jk) => {
    jk.d(Rk, {
      C: () => dk,
      G: () => Ck,
      H: () => Lk,
      L: () => bk,
      N: () => Yk,
      d: () => Uk,
      f: () => ck,
      i: () => Ik,
      j: () => yk,
      n: () => Tk,
      p: () => wk,
      q: () => Qk,
      r: () => Ek,
      u: () => Sk,
      y: () => qk,
      z: () => lk
    });
    var rk = jk(9755);

    function Yk(kk) {
      return Math.floor(kk).toLocaleString("en-US")
    }
    const Qk = 2e3,
      wk = .005,
      Tk = .001,
      ck = 2,
      yk = "Fluid Tank",
      Uk = "Coolant Mixer",
      Ak = 144;

    function Ck(kk) {
      const Rk = kk.split("|")[0];
      return (0, rk.i)(Rk) ? Rk === rk.b ? "cryo" : "water" : null
    }
    const Ek = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Gk = 63;

    function Lk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const jk = Rk ? function(kk, Rk, jk) {
        const rk = Ek.findIndex((rk => {
          let [Yk, Qk, wk] = rk;
          return Yk === kk && Qk === Rk && wk === jk
        }));
        return rk < 0 ? 0 : 1 << rk
      }(Rk[0], Rk[1], Rk[2]) : 0;
      return "maker" === kk ? {
        kind: kk,
        faces: jk
      } : "user" === kk ? {
        kind: kk,
        faces: Gk & ~jk
      } : {
        kind: kk,
        faces: Gk
      }
    }

    function Dk(kk) {
      return "pipe" === kk || "tank" === kk || "maker" === kk
    }

    function bk(kk, Rk, jk) {
      return 0 !== (kk.faces & 1 << jk) && 0 !== (Rk.faces & 1 << (1 ^ jk)) && (Dk(kk.kind) || Dk(Rk.kind))
    }
    const Bk = (kk, Rk, jk, rk) => ({
        input: kk,
        inputAmount: rk,
        output: Rk,
        outputAmount: jk
      }),
      Ik = {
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
          recipes: [Bk("Uranium Grit", "Uranium Pellet", 1, 12), Bk("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Bk("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Ak,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function dk(kk, Rk) {
      return 1e3 * (null !== Rk && void 0 !== Rk ? Rk : 0) / kk.opMs
    }

    function lk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const jk = dk(Ik["Coolant Mixer"], Ak) * Rk;
      return kk <= 0 ? 0 : Math.ceil(kk / jk - 1e-9)
    }
    const Sk = "baf2Water",
      qk = "baf2WaterRequest"
  },
  9832: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = {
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
  45552: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Kk,
      f: () => dk,
      g: () => Ik
    });
    var rk = jk(9674),
      Yk = jk(9701),
      Qk = jk(9755),
      wk = jk(45557),
      Tk = jk(9749);
    const ck = (0, wk.H)("pipe"),
      yk = (0, wk.H)("tank"),
      Uk = (0, wk.H)("port"),
      Ak = "Reactor Port";

    function Ck(kk, Rk, jk) {
      const rk = new Set([Qk.f, Qk.b, Ak, ...Rk, ...jk, ...kk ? [wk.j] : []]);
      return {
        makers: new Set(Rk),
        roots: rk
      }
    }
    const Ek = {
        water: Ck(!0, ["Condenser"], ["Centrifuge", "Synthesizer", wk.d]),
        cryo: Ck(!1, [wk.d], [])
      },
      Gk = new Set([...Ek.water.roots, ...Ek.cryo.roots]),
      Lk = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Dk = Yk.f.map((kk => Lk[kk])),
      bk = Dk.map((kk => {
        let [Rk, jk, rk] = kk;
        return wk.r.findIndex((kk => {
          let [Yk, Qk, wk] = kk;
          return Yk === Rk && Qk === jk && wk === rk
        }))
      }));

    function Bk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const jk = rk.h[kk],
        Yk = null === jk || void 0 === jk ? void 0 : jk.meta.rootName,
        Ck = Ek[Rk];
      if (!Yk || !Ck.roots.has(Yk)) return null;
      if ((0, Qk.i)(Yk)) return (0, wk.G)(jk.name) === Rk ? ck : null;
      if (Yk === wk.j) return yk;
      if (Yk === Ak) return jk.name.endsWith("|Water") ? Uk : null;
      const [Gk, Lk] = Tk.f[(jk.meta.rot || 1) - 1];
      return (0, wk.H)(Ck.makers.has(Yk) ? "maker" : "user", [-Gk, 0, -Lk])
    }

    function Ik(kk, Rk, jk, Yk) {
      let Qk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Tk
      } = Ek[Qk];
      return Dk.some(((yk, Uk) => {
        var Ak, Ck;
        let [Ek, Gk, Lk] = yk;
        const Dk = kk(Rk + Ek, jk + Gk, Yk + Lk),
          Ik = Bk(Dk, Qk);
        return null !== Ik && Tk.has(null !== (Ak = null === (Ck = rk.h[Dk]) || void 0 === Ck ? void 0 : Ck.meta.rootName) && void 0 !== Ak ? Ak : "") && !(0, wk.L)(ck, Ik, bk[Uk])
      }))
    }

    function dk(kk) {
      const Rk = rk.h[kk];
      return Rk ? (0, wk.G)(Rk.name) : null
    }
    let lk = null;

    function Sk(kk) {
      if (!lk) {
        lk = new Map;
        for (const kk of ["water", "cryo"])
          for (let Rk = 0; Rk < 64; Rk++)
            for (const jk of [!1, !0]) lk.set((0, Qk.k)(kk, Rk, jk), {
              yC: kk,
              mask: Rk,
              full: jk
            })
      }
      return lk.get(kk)
    }
    const qk = new Map(Array.from({
      length: Qk.g + 1
    }, ((kk, Rk) => [(0, Qk.m)(Rk), Rk])));

    function nk(kk, Rk, jk, Yk, Qk, wk) {
      return Dk.some(((Tk, ck) => {
        var yk, Uk, Ak;
        let [Ck, Ek, Gk] = Tk;
        if (0 === (wk >> ck & 1)) return !1;
        const Lk = null !== (yk = null === (Uk = rk.h[kk(Rk + Ck, jk + Ek, Yk + Gk)]) || void 0 === Uk ? void 0 : Uk.name) && void 0 !== yk ? yk : "",
          Dk = Sk(Lk);
        return Dk ? Dk.yC === Qk && Dk.full : (null !== (Ak = function(kk) {
          var Rk;
          return null !== (Rk = qk.get(kk)) && void 0 !== Rk ? Rk : null
        }(Lk)) && void 0 !== Ak ? Ak : 0) > 0
      }))
    }
    class Kk {
      constructor() {
        this.reshapeOffsets = Dk
      }
      handles(kk) {
        return null !== dk(kk)
      }
      affects(kk) {
        var Rk, jk;
        return Gk.has(null !== (Rk = null === (jk = rk.h[kk]) || void 0 === jk ? void 0 : jk.meta.rootName) && void 0 !== Rk ? Rk : "")
      }
      placedBy(kk) {
        var Rk;
        return (null === (Rk = rk.h[kk]) || void 0 === Rk ? void 0 : Rk.meta.rootName) === Qk.b ? Qk.f : null
      }
      shape(kk, Rk, jk, Yk, Tk, yk) {
        var Uk, Ak, Ck;
        const Ek = null !== (Uk = null === (Ak = rk.h[Tk]) || void 0 === Ak ? void 0 : Ak.name) && void 0 !== Uk ? Uk : "",
          Gk = yk || Ek !== Qk.f ? null !== (Ck = (0, wk.G)(Ek)) && void 0 !== Ck ? Ck : "water" : function(kk, Rk, jk, rk) {
            return Dk.some(((Yk, Qk) => {
              let [Tk, yk, Uk] = Yk;
              const Ak = Bk(kk(Rk + Tk, jk + yk, rk + Uk), "cryo");
              return null !== Ak && "port" !== Ak.kind && (0, wk.L)(ck, Ak, bk[Qk])
            })) ? "cryo" : "water"
          }(kk, Rk, jk, Yk),
          Lk = function(kk, Rk, jk, rk) {
            let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Qk = 0;
            return Dk.forEach(((Tk, yk) => {
              let [Uk, Ak, Ck] = Tk;
              const Ek = Bk(kk(Rk + Uk, jk + Ak, rk + Ck), Yk);
              Ek && (0, wk.L)(ck, Ek, bk[yk]) && (Qk |= 1 << yk)
            })), Qk
          }(kk, Rk, jk, Yk, Gk),
          Ik = yk ? function(kk) {
            var Rk;
            return !0 === (null === (Rk = Sk(kk)) || void 0 === Rk ? void 0 : Rk.full)
          }(Ek) : nk(kk, Rk, jk, Yk, Gk, Lk);
        return (0, rk.j)((0, Qk.k)(Gk, Lk, Ik))
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);