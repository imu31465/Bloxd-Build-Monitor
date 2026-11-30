export const id = 281;
export const ids = [281];
export const modules = {
  40522: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    var Ts = fs(40526);
    const ws = [0, 0, 0];
    class Ds {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws;
        this.pool = ss, this.origin = Qs, this.count = 0, this.free = []
      }
      take() {
        var ss;
        const Qs = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.count++;
        return Qs >= this.pool.gH && this.pool.grow(Math.max(2 * this.pool.gH, Qs + 1)), this.hide(Qs), Qs
      }
      release(ss) {
        this.hide(ss), this.free.push(ss)
      }
      write(ss, Qs, fs, ws) {
        const {
          records: Ds
        } = this.pool, {
          origin: Ks
        } = this, ls = ss * Ts.c;
        Ds[ls] = Qs - Ks[0], Ds[ls + 1] = fs - Ks[1], Ds[ls + 2] = ws - Ks[2], Ds[ls + Ts.d] = 0, this.pool.markDirty(ss)
      }
      hide(ss) {
        this.pool.records[ss * Ts.c + Ts.d] = 1, this.pool.markDirty(ss)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Ks {
      constructor(ss, Qs, fs) {
        this.api = ss, this.model = Qs, this.initialCapacity = fs, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ss) {
        let Qs = this.kinds.get(ss);
        if (void 0 === Qs) {
          const fs = this.api.createInstancePool({
            ...this.model,
            item: ss
          }, this.initialCapacity);
          null === fs || void 0 === fs || fs.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Qs = fs && new Ds(fs, this.origin), this.kinds.set(ss, Qs)
        }
        return Qs
      }
      follow(ss) {
        const {
          origin: Qs
        } = this;
        if (Math.abs(ss[0] - Qs[0]) <= 512 && Math.abs(ss[1] - Qs[1]) <= 512 && Math.abs(ss[2] - Qs[2]) <= 512) return !1;
        Qs[0] = Math.floor(ss[0]), Qs[1] = Math.floor(ss[1]), Qs[2] = Math.floor(ss[2]);
        for (const fs of this.kinds.values()) null === fs || void 0 === fs || fs.pool.setOrigin(Qs[0], Qs[1], Qs[2]);
        return !0
      }
      commit() {
        for (const ss of this.kinds.values()) null === ss || void 0 === ss || ss.commit()
      }
      dispose() {
        for (const ss of this.kinds.values()) null === ss || void 0 === ss || ss.dispose();
        this.kinds.clear()
      }
    }
  },
  40537: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      d: () => ls,
      h: () => Fs
    });
    const Ts = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ws = [0, 1, 2, 0, 2, 3],
      Ds = [4, 5];

    function Ks(ss, Qs, fs, Ts, ws) {
      for (let Ks = 0; Ks < 6; Ks++) Ds.includes(Ks) === ws && vs(ss, Qs, fs, Ts, Ks)
    }

    function ls(ss, Qs, fs, Ts) {
      for (let ws = 0; ws < 6; ws++) vs(ss, Qs, fs, Ts, ws)
    }

    function Fs(ss, Qs, fs, Ds, Ks) {
      for (let ls = 0; ls < 6; ls++)
        for (const Fs of [0, 1]) {
          const [vs, Us, Hs] = [Fs + 2, Fs + 1, (Fs + 3) % 4], as = ss.length / 3;
          for (const [Qs, ws] of [
              [Fs, Us],
              [vs, Us],
              [vs, Hs],
              [Fs, Hs]
            ])
            for (let Fs = 0; Fs < 3; Fs++) {
              const vs = Ts[3 * (4 * ls + Qs) + Fs],
                Us = Ts[3 * (4 * ls + ws) + Fs];
              ss.push((vs + (Us - vs) * Ks) * Ds / 2 + fs[Fs])
            }
          for (const ss of ws) Qs.push(as + ss)
        }
    }

    function vs(ss, Qs, fs, Ds, Ks) {
      let [ls, Fs, vs] = fs, [Us, Hs, as] = Ds;
      const Bs = ss.length / 3;
      for (let ws = 4 * Ks; ws < 4 * Ks + 4; ws++) ss.push(Ts[3 * ws] * Us / 2 + ls, Ts[3 * ws + 1] * Hs / 2 + Fs, Ts[3 * ws + 2] * as / 2 + vs);
      for (const Ts of ws) Qs.push(Bs + Ts)
    }
  },
  40497: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => Ue
    });
    var Ts = fs(53);
    const ws = [{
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
      Ds = 10;
    let Ks = !0;

    function ls() {
      return Ks
    }

    function Fs(ss) {
      Ks = ss
    }
    const vs = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Us() {
      return Ks ? ws.length : Ds
    }

    function Hs(ss) {
      var Qs, fs;
      return null !== (Qs = null === (fs = ws[ss - 1]) || void 0 === fs ? void 0 : fs.reactorTier) && void 0 !== Qs ? Qs : 0
    }

    function as(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hs(ss) > 0;
      return fs && !Ks ? "hidden" : ss <= Qs ? "open" : fs ? Qs < 5 ? "hidden" : Qs < Ds ? "teaser" : "locked" : "locked"
    }

    function Bs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: Ts,
        n: ws
      } = Ms(ss);
      return {
        key: Qs[Ts],
        params: {
          [Ts]: fs ? String(ws) : ws
        }
      }
    }
    const Os = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function As(ss, Qs) {
      return Hs(ss) > 0 && Qs < Ds
    }

    function Ms(ss) {
      const Qs = Hs(ss);
      if (Qs > 0) return {
        kind: "atomic",
        n: Qs,
        short: `A${Qs}`
      };
      const fs = function(ss) {
        return ss >= 6 && ss <= 10 ? ss - 6 + 1 : 0
      }(ss);
      return fs > 0 ? {
        kind: "stage",
        n: fs,
        short: `S${fs}`
      } : {
        kind: "tier",
        n: ss,
        short: String(ss)
      }
    }

    function ys(ss) {
      return ws[Math.max(1, Math.min(ss, ws.length)) - 1]
    }

    function es(ss, Qs) {
      return ss < Qs ? function(ss) {
        var Qs;
        return null !== (Qs = ws[ss]) && void 0 !== Qs ? Qs : null
      }(ss) : null
    }
    const ns = "baf2coresubmit",
      Ns = "baf2corebankpause",
      cs = "baf2coredeposit",
      Gs = "baf2corechargepause";

    function Cs(ss) {
      var Qs;
      return null !== (Qs = ss.baf2CoreOpen) && void 0 !== Qs ? Qs : Ds
    }
    const ks = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function hs(ss) {
      return ks.includes(ss)
    }
    const Zs = (ss, Qs) => Qs.map((Qs => [Qs, [ss]])),
      Ls = Object.fromEntries([...Zs("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...Zs("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...Zs("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...Zs("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...Zs("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...Zs("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...Zs("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...Zs("Parts Bench", ["Focus Lens"]), ...Zs("Machine Bench", ["Laser", "Collider"]), ...Zs("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...Zs("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...Zs("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...Zs("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...Zs("Tool Bench", ["Mob Cage"]), ...Zs("Tool Bench", ["Pocket Terminal"]), ...Zs("Tool Bench", ["Comet Beacon"]), ...Zs("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function ds(ss) {
      var Qs;
      return null !== (Qs = Ls[ss]) && void 0 !== Qs ? Qs : ["Workbench"]
    }

    function ts(ss) {
      return ds(ss)[0]
    }
    ws.slice(1).map(((ss, Qs) => `Core Tier ${Qs+2}`));
    var rs = fs(10664);
    const us = ["on", "hud", "off"];

    function Is(ss) {
      return "on" === ss
    }
    var ps = fs(351);
    const xs = "Mob Farm",
      qs = {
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
      ms = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      is = {
        1: 20,
        2: 60,
        3: 120
      },
      Vs = "baf2farmvoid",
      Es = "Caged ",
      zs = " Spawner Block";

    function Ys(ss) {
      return `lifeform:${(0,ps.Ee)(ss)}`
    }

    function gs(ss) {
      if (!ss) return null;
      if (ss.startsWith(Es)) {
        const Qs = ss.slice(6);
        return ms.includes(Qs) ? Qs : null
      }
      if (ss.endsWith(zs)) {
        const Qs = ss.slice(0, -14);
        return void 0 !== qs[Qs] ? Qs : null
      }
      return null
    }

    function bs(ss) {
      return !0 === ss.mobFarm
    }

    function Ws(ss, Qs) {
      return is[qs[Qs]] * ss.opMs / 1e3
    }
    const Xs = new Map;
    const Rs = "baf2islands",
      Ps = "baf2islandnew";

    function os(ss) {
      const Qs = ws.findIndex((Qs => Qs.unlocks.includes(ss)));
      return Qs < 0 ? 1 : Qs + 1
    }

    function Ss(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    var sQ = fs(40435);
    const QQ = "baf2terminaltake",
      fQ = "baf2terminalput",
      TQ = ["one", "stack", "fill"];

    function wQ(ss, Qs, fs) {
      return `${QQ} ${ss} ${Qs} ${fs}`
    }

    function DQ(ss, Qs, fs) {
      return `${fQ} ${ss} ${Qs} ${fs}`
    }

    function KQ(ss) {
      return `${fQ} ${ss}`
    }
    const lQ = [
      [`${QQ} `, "take"],
      [`${fQ} `, "put"]
    ];

    function FQ(ss) {
      const Qs = lQ.find((Qs => {
        let [fs] = Qs;
        return ss.startsWith(fs)
      }));
      if (!Qs) return null;
      const [fs, Ts] = Qs, [ws, Ds, ...Ks] = ss.slice(fs.length).trim().split(" "), ls = Number(ws);
      if (!Number.isSafeInteger(ls) || ls <= 0) return null;
      if ("put" === Ts && void 0 === Ds) return {
        kind: "putAll",
        seq: ls
      };
      const Fs = function(ss) {
        if (TQ.includes(ss)) return ss;
        const Qs = Number(ss);
        return /^\d+$/.test(ss) && Number.isSafeInteger(Qs) && Qs > 0 ? Qs : null
      }(null !== Ds && void 0 !== Ds ? Ds : "");
      return null === Fs || 0 === Ks.length ? null : {
        kind: Ts,
        seq: ls,
        mode: Fs,
        item: Ks.join(" ")
      }
    }

    function vQ(ss, Qs) {
      const fs = "number" === typeof ss ? ss : "one" === ss ? 1 : "stack" === ss ? 99 : Qs;
      return Math.min(Qs, fs)
    }

    function UQ(ss, Qs) {
      const fs = ss => "number" === typeof ss ? ss : "one" === ss ? 1 : 99;
      return "fill" === ss || "fill" === Qs ? "fill" : fs(ss) + fs(Qs)
    }

    function HQ(ss, Qs) {
      const fs = FQ(ss),
        Ts = FQ(Qs),
        ws = fs && Ts ? function(ss, Qs) {
          return "take" === ss.kind || "take" === Qs.kind ? "take" === ss.kind && "take" === Qs.kind && ss.item === Qs.item ? {
            ...Qs,
            mode: UQ(ss.mode, Qs.mode)
          } : null : "putAll" === ss.kind || "putAll" === Qs.kind ? {
            kind: "putAll",
            seq: Qs.seq
          } : ss.item === Qs.item ? {
            ...Qs,
            mode: UQ(ss.mode, Qs.mode)
          } : null
        }(fs, Ts) : null;
      return ws ? "putAll" === (Ds = ws).kind ? KQ(Ds.seq) : "put" === Ds.kind ? DQ(Ds.seq, Ds.mode, Ds.item) : wQ(Ds.seq, Ds.mode, Ds.item) : null;
      var Ds
    }
    const aQ = "baf2rx";

    function BQ(ss, Qs) {
      for (var fs = arguments.length, Ts = new Array(fs > 2 ? fs - 2 : 0), ws = 2; ws < fs; ws++) Ts[ws - 2] = arguments[ws];
      return [aQ, ss[0], ss[1], ss[2], Qs, ...Ts].join(" ")
    }
    const OQ = 2,
      AQ = 4,
      MQ = 8,
      yQ = 16,
      eQ = 32,
      nQ = 64,
      NQ = 128,
      cQ = 256,
      GQ = 512,
      jQ = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      CQ = [{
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
    const kQ = "Biomass",
      hQ = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function ZQ(ss) {
      return {
        input: kQ,
        inputAmount: 1,
        output: ss,
        outputAmount: 1
      }
    }
    const LQ = "baf2synth",
      dQ = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      tQ = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      JQ = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      rQ = function(ss, Qs) {
        return {
          input: ss,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: Qs,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      uQ = function(ss, Qs) {
        return {
          ...rQ(ss, Qs, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      IQ = tQ.map((ss => uQ(ss, "Biomass", 2))),
      pQ = {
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
          recipes: [rQ("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), rQ("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), rQ("Raw Gold", "Gold Grit", 2), rQ("Messy Stone", "Sand"), rQ("Gravel", "Sand"), rQ("Raw Voltite", "Voltite Dust", 2), rQ("Moonstone", "Moonstone Dust", 4), rQ("Wheat Seeds", "Fertiliser"), rQ("Raw Uranium", "Uranium Grit", 2), uQ("Mossy Messy Stone", "Sand"), ...IQ],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [rQ("Iron Grit", "Iron Bar"), rQ("Copper Grit", "Copper Bar"), rQ("Gold Grit", "Gold Bar"), rQ("Raw Iron", "Iron Bar"), rQ("Raw Copper", "Copper Bar"), rQ("Raw Gold", "Gold Bar"), rQ("Sand", "Glass"), rQ("Messy Stone", "Stone"), ...ps.nd.map((ss => rQ(ss, "Charcoal", 1, 4))), rQ("Wheat", "Bread", 1, 2), ...tQ.map(((ss, Qs) => uQ(ss, JQ[Qs])))],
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
          recipes: [rQ("Iron Bar", "Iron Plate"), rQ("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [rQ("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [rQ("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [rQ("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), rQ("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), rQ("Raw Gold", "Gold Grit", 3), rQ("Raw Voltite", "Voltite Dust", 3), rQ("Messy Stone", "Sand", 2), rQ("Gravel", "Sand", 2), rQ("Moonstone", "Moonstone Dust", 6), rQ("Raw Uranium", "Uranium Grit", 3), uQ("Mossy Messy Stone", "Sand", 2), ...IQ],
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
          table: jQ
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [rQ("Coal", "Diamond", 1, 24), rQ("Voltite Dust", "Moonstone", 1, 12)],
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
        ...sQ.f
      },
      xQ = {
        Crusher: [rQ("Spent Pellet", "Glow Dust"), rQ("Wheat Seeds", "Biomass"), rQ("Wheat", "Biomass"), rQ("Dead Bush", "Biomass"), rQ("Dusk Moss", "Biomass"), rQ("Rotten Flesh", "Biomass"), rQ("Bone", "Biomass", 2)],
        "Shatter Mill": [rQ("Spent Pellet", "Glow Dust"), rQ("Wheat Seeds", "Biomass"), rQ("Wheat", "Biomass"), rQ("Dead Bush", "Biomass"), rQ("Dusk Moss", "Biomass"), rQ("Rotten Flesh", "Biomass"), rQ("Bone", "Biomass", 2), ...ps.nd.map((ss => rQ(ss, "Biomass")))],
        Smelter: [rQ("Biomass", "Fertiliser", 2)],
        Press: [rQ("Coal", "Graphite", 1, 4)]
      },
      qQ = "Power Coupler",
      mQ = "Advanced Coupler",
      iQ = "Nova Coupler",
      VQ = [{
        item: qQ,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: mQ,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: iQ,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const EQ = new Map;

    function zQ(ss) {
      var Qs, fs;
      return null !== (Qs = null !== (fs = ss.fuelSlot) && void 0 !== fs ? fs : ss.couplerSlot) && void 0 !== Qs ? Qs : null
    }

    function YQ(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!ss.couplable) throw new Error(`${ss.kind} takes no Power Coupler`);
      let fs = EQ.get(ss);
      fs || (fs = [], EQ.set(ss, fs));
      let Ts = fs[Qs];
      if (!Ts) {
        var ws;
        const {
          divisor: Ds,
          powerPerS: Ks
        } = VQ[Qs - 1], ls = ss.opMs / Ds, Fs = void 0 !== ss.fluidMade || void 0 !== ss.cryoMade ? ss.powerPerOp : Ks * ls / 1e3;
        Ts = {
          ...ss,
          fuelSlot: null,
          couplerSlot: null !== (ws = zQ(ss)) && void 0 !== ws ? ws : void 0,
          opMs: ls,
          powerPerOp: Fs,
          coupled: !0
        }, Qs > 1 && (Ts = {
          ...Ts,
          couplerLevel: Qs
        }), fs[Qs] = Ts
      }
      return Ts
    }
    const gQ = new Map;
    const bQ = new Map;

    function WQ(ss, Qs) {
      if (null === Qs || (fs = Qs, !hQ.includes(fs))) return ss;
      var fs;
      let Ts = bQ.get(Qs);
      return Ts || (Ts = {
        ...ss,
        recipes: [ZQ(Qs)]
      }, bQ.set(Qs, Ts)), Ts
    }

    function XQ(ss) {
      return !0 === ss.synth
    }
    const RQ = (ss, Qs, fs, Ts) => ({
        output: ss,
        outputAmount: Qs,
        tier: fs,
        inputs: Ts.map((ss => {
          let [Qs, fs] = ss;
          return {
            item: Qs,
            amount: fs
          }
        }))
      }),
      PQ = Object.fromEntries([RQ("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), RQ("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), RQ("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), RQ("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), RQ("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), RQ("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), RQ("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), RQ("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), RQ("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), RQ("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), RQ("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), RQ("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), RQ("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), RQ("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), RQ("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), RQ("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), RQ("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), RQ("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), RQ("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), RQ("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), RQ("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), RQ("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), RQ("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), RQ("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), RQ("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), RQ("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), RQ("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), RQ("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), RQ("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), RQ("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((ss => [ss.output, ss]))),
      oQ = new Map;

    function SQ(ss, Qs) {
      let fs = pQ[ss];
      if (Qs.atomic && (fs = function(ss) {
          const Qs = xQ[ss.kind];
          if (!Qs) return ss;
          let fs = gQ.get(ss.kind);
          if (!fs) {
            const Ts = new Set(Qs.map((ss => ss.input))),
              ws = ss.recipes.filter((ss => !Ts.has(ss.input)));
            fs = {
              ...ss,
              recipes: [...ws, ...Qs]
            }, gQ.set(ss.kind, fs)
          }
          return fs
        }(fs)), fs.synth) return WQ(fs, Qs.taught);
      if (Qs.coupled && fs.couplable) return YQ(fs, Qs.level);
      const Ts = fs.inputSlots && null !== Qs.taught ? PQ[Qs.taught] : void 0;
      if (!Ts) return fs;
      const ws = `${ss}|${Ts.output}`;
      let Ds = oQ.get(ws);
      return Ds || (Ds = {
        ...fs,
        bench: Ts
      }, oQ.set(ws, Ds)), Ds
    }
    const sf = ["Diamond", "Moonstone"];

    function Qf(ss) {
      return new Set(ss.flatMap((ss => ss.bonus ? [ss.output, ss.bonus.item] : [ss.output])).filter((ss => !sf.includes(ss))))
    }
    const ff = Object.values(pQ).flatMap((ss => ss.recipes));
    Qf(ff.filter((ss => !0 !== ss.nuclear))), Qf([...ff.filter((ss => !0 === ss.nuclear)), ...Object.values(xQ).flat()]);

    function Tf(ss) {
      return null === ss.inputSlot && void 0 === ss.inputSlots && void 0 === ss.powerMade && void 0 === ss.fluidMade && !ss.treeCutter && void 0 === ss.table
    }

    function wf(ss) {
      return !0 === ss.treeCutter
    }
    const Df = ["Voltite Cell"];

    function Kf(ss) {
      var Qs, fs;
      return null !== (Qs = null === (fs = ss.fuels) || void 0 === fs ? void 0 : fs.some((ss => Df.includes(ss)))) && void 0 !== Qs && Qs
    }
    const lf = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(ps.nd.map((ss => [ss, 8e3]))),
        ...Object.fromEntries(ps.Sd.map((ss => [ss, 2e3]))),
        "Voltite Cell": 12e4
      },
      Ff = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      vf = {
        "Uranium Deposit": 4e3
      };

    function Uf(ss) {
      var Qs;
      return null !== (Qs = Object.keys(Ff).find((Qs => Ff[Qs] === ss))) && void 0 !== Qs ? Qs : null
    }

    function Hf(ss) {
      return dQ.includes(ss)
    }

    function af(ss) {
      return !0 !== ss.nuclear || ls()
    }
    var Bf = fs(340);
    var Of = fs(10745),
      Af = fs(10681),
      Mf = fs(10749),
      yf = fs(10739);
    const ef = "Reactor Controller",
      nf = "Reactor Port",
      Nf = "Battery Cell",
      Gf = ["fuel", "water", "waste"],
      jf = {
        fuel: nf,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      Cf = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      kf = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      hf = "Reactor Frame",
      Zf = "Reactor Glass",
      Lf = {
        edge: [hf],
        cap: [Zf, nf],
        wall: [Zf, nf],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [ef]
      },
      df = {
        edge: [Nf],
        cap: [Nf],
        wall: [Nf],
        inside: [Nf],
        ctrl: [Nf]
      },
      tf = ["edge", "cap", "wall", "inside"],
      Jf = ["Reactor Slag"];

    function rf(ss) {
      return Jf.includes(uf(ss))
    }

    function uf(ss) {
      const Qs = ss.indexOf("|");
      return Qs < 0 ? ss : ss.slice(0, Qs)
    }

    function If(ss) {
      return uf(ss) === ef ? "reactor" : null
    }

    function pf(ss) {
      return uf(ss) !== nf ? null : ss.endsWith("|Water") ? "water" : ss.endsWith("|Waste") ? "waste" : "fuel"
    }

    function xf(ss) {
      const Qs = pf(ss);
      return null === Qs ? null : Vf(jf[Gf[(Gf.indexOf(Qs) + 1) % Gf.length]], function(ss) {
        return ss.includes(qf)
      }(ss))
    }
    const qf = "|meta|rot1|Formed",
      mf = new Set([hf, Zf, nf]);

    function Vf(ss, Qs) {
      var fs;
      const Ts = uf(ss);
      if (!mf.has(Ts)) return ss;
      if (Ts !== nf) return Qs ? Ts + qf : Ts;
      const ws = null !== (fs = pf(ss)) && void 0 !== fs ? fs : "fuel";
      return Qs ? "fuel" === ws ? Ts + qf : `${Ts}${qf}|${"water"===ws?"Water":"Waste"}` : jf[ws]
    }

    function Ef(ss, Qs) {
      const fs = lT(ss, Qs);
      if ("Air" === fs) return !1;
      const Ts = "reactor" === ss ? Lf : df;
      return tf.some((ss => Ts[ss].includes(fs))) || "reactor" === ss && Jf.includes(fs)
    }

    function zf(ss) {
      return kf[ss]
    }

    function Yf(ss) {
      var Qs;
      return null !== (Qs = Cf[ss]) && void 0 !== Qs ? Qs : Cf[1]
    }

    function gf(ss) {
      const [Qs, , fs] = Yf(ss);
      return [fs, 0, -Qs]
    }

    function bf(ss, Qs, fs, Ts, ws, Ds) {
      return {
        ctrl: [ss[0], ss[1], ss[2]],
        rot: Cf[Qs] ? Qs : 1,
        w: fs,
        h: Ts,
        d: ws,
        cu: Ds[0],
        cv: Ds[1]
      }
    }

    function Wf(ss, Qs) {
      return "reactor" === ss ? [Math.floor((Qs - 1) / 2), 0] : [0, 0]
    }

    function Xf(ss, Qs, fs, Ts, ws) {
      let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss.rot;
      if (fs === ss.w && Ts === ss.h && ws === ss.d && Ds === ss.rot) return ss;
      const [Ks] = Wf(Qs, ss.w);
      if (ss.cu === Ks && ss.cv <= 1) return bf(ss.ctrl, Ds, fs, Ts, ws, Wf(Qs, fs));
      const ls = (ss, Qs) => Math.max(1, Math.min(Qs, ss));
      return bf(ss.ctrl, Ds, fs, Ts, ws, [ls(ss.cu, fs - 2), 0 === ss.cv ? 0 : ls(ss.cv, Ts - 2)])
    }
    const Rf = 11,
      Pf = 2 * Rf + 1;
    new Uint8Array(Pf * Pf * Pf);

    function of(ss) {
      return ss.w * ss.h * ss.d
    }

    function Sf(ss) {
      const Qs = gf(ss.rot);
      return [ss.ctrl[0] - Qs[0] * ss.cu, ss.ctrl[1] - ss.cv, ss.ctrl[2] - Qs[2] * ss.cu]
    }

    function sT(ss) {
      return ss.cv * ss.d * ss.w + ss.cu
    }

    function QT(ss, Qs) {
      const fs = Qs % ss.w,
        Ts = Math.floor(Qs / ss.w) % ss.d;
      return [fs, Math.floor(Qs / (ss.w * ss.d)), Ts]
    }

    function fT(ss, Qs) {
      const [fs, Ts, ws] = QT(ss, Qs), Ds = Sf(ss), Ks = Yf(ss.rot), ls = gf(ss.rot);
      return [Ds[0] + ls[0] * fs - Ks[0] * ws, Ds[1] + Ts, Ds[2] + ls[2] * fs - Ks[2] * ws]
    }

    function TT(ss, Qs) {
      const fs = Sf(ss),
        Ts = Yf(ss.rot),
        ws = gf(ss.rot),
        Ds = Qs[0] - fs[0],
        Ks = Qs[2] - fs[2],
        ls = Ds * ws[0] + Ks * ws[2],
        Fs = -(Ds * Ts[0] + Ks * Ts[2]),
        vs = Qs[1] - fs[1];
      return ls < 0 || ls >= ss.w || vs < 0 || vs >= ss.h || Fs < 0 || Fs >= ss.d ? -1 : (vs * ss.d + Fs) * ss.w + ls
    }

    function wT(ss, Qs) {
      if (Qs === sT(ss)) return "ctrl";
      const [fs, Ts, ws] = QT(ss, Qs), Ds = 0 === Ts || Ts === ss.h - 1, Ks = Number(0 === fs || fs === ss.w - 1) + Number(Ds) + Number(0 === ws || ws === ss.d - 1);
      return Ks >= 2 ? "edge" : 1 === Ks ? Ds ? "cap" : "wall" : "inside"
    }

    function DT(ss, Qs) {
      const [fs, Ts, ws] = QT(ss, Qs);
      return 0 === fs || fs === ss.w - 1 || 0 === Ts || Ts === ss.h - 1 || 0 === ws || ws === ss.d - 1 ? -1 : ((Ts - 1) * (ss.d - 2) + (ws - 1)) * (ss.w - 2) + (fs - 1)
    }

    function KT(ss, Qs) {
      const fs = ss.w - 2,
        Ts = ss.d - 2,
        ws = Qs % fs + 1,
        Ds = Math.floor(Qs / fs) % Ts + 1;
      return ((Math.floor(Qs / (fs * Ts)) + 1) * ss.d + Ds) * ss.w + ws
    }

    function lT(ss, Qs) {
      const fs = uf(Qs);
      return "reactor" === ss && fs === ef ? hf : fs
    }

    function FT(ss, Qs, fs) {
      const Ts = "ctrl" === Qs ? uf(fs) : lT(ss, fs);
      return ("reactor" === ss ? Lf : df)[Qs].includes(Ts) ? "ok" : "Air" === Ts ? "missing" : Ef(ss, fs) ? "wrong" : "blocked"
    }

    function vT(ss, Qs) {
      return "battery" === ss ? Nf : "inside" === Qs ? null : function(ss, Qs) {
        if ("inside" === Qs || "ctrl" === Qs || "battery" === ss) return null;
        return "edge" === Qs ? hf : Zf
      }(ss, Qs)
    }
    const UT = {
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
      HT = "Collider",
      aT = "Laser",
      BT = "Star Alloy",
      OT = "Glow Dust",
      AT = [HT, "_Collider Focus"];

    function MT(ss) {
      return AT.indexOf(uf(ss))
    }

    function yT(ss) {
      return uf(ss) === aT
    }

    function eT(ss) {
      return [
        [ss[0], ss[1], ss[2]],
        [ss[0], ss[1] + 1, ss[2]]
      ]
    }
    const nT = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function NT(ss, Qs, fs) {
      const Ts = nT[Qs];
      return [ss[0] + Ts[0] * fs, ss[1], ss[2] + Ts[2] * fs]
    }

    function cT(ss, Qs) {
      if (Qs[1] !== ss[1]) return null;
      const fs = Qs[0] - ss[0],
        Ts = Qs[2] - ss[2];
      if (0 !== fs === (0 !== Ts)) return null;
      const ws = Math.abs(fs + Ts);
      if (ws > UT.LASER_D) return null;
      return {
        dir: Ts < 0 ? 0 : fs > 0 ? 1 : Ts > 0 ? 2 : 3,
        NF: ws
      }
    }

    function GT(ss, Qs, fs) {
      const Ts = Qs => Math.abs(ss[0] - Qs[0]) <= 1 && Math.abs(ss[1] - Qs[1]) <= 1;
      return Ts(Qs) || Ts(fs)
    }

    function jT(ss, Qs) {
      return function(ss, Qs, fs, Ts) {
        return [0, 1, 2, 3].map((ws => {
          for (let Ds = 1; Ds <= UT.LASER_D; Ds++) {
            const Ks = NT(ss, ws, Ds);
            if (GT([Ks[0], Ks[2]], Qs, fs) || !Ts(Ks)) return !1
          }
          return !0
        }))
      }(eT(ss)[1], Qs.spawnXZ, Qs.coreXZ, (ss => ss[1] >= Of.u && ss[1] < Of.u + Of.v && ss[0] >= Qs.minXZ[0] && ss[0] <= Qs.maxXZ[0] && ss[2] >= Qs.minXZ[1] && ss[2] <= Qs.maxXZ[1]))
    }
    const CT = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function kT(ss) {
      return Math.max(48 + 16 * ss, ys(ss).machineAllowance)
    }
    const hT = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function ZT(ss) {
      const Qs = ss.split("|")[0];
      return hT.includes(Qs) ? "Solar Panel" : Qs === Mf.c ? "Fluid Pipe" : MT(Qs) >= 0 ? "Collider" : (fs = Qs, CT.includes(fs) ? Qs : null);
      var fs
    }
    const LT = "buildAFactory2Game:solarPanelDescription";
    const dT = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function tT(ss, Qs) {
      var fs;
      return null !== (fs = dT.find((fs => {
        var Ts;
        return (null !== (Ts = ss.level(fs)) && void 0 !== Ts ? Ts : 0) >= Qs
      }))) && void 0 !== fs ? fs : null
    }
    const JT = "buildAFactory2Game:";
    let rT = null;
    const uT = {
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
      IT = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      pT = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      xT = {
        "Loot Chest": `${JT}lookRuinChestName`
      };

    function qT(ss, Qs) {
      var fs, Ts, ws;
      let Ds = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qs;
      if ("Solar Panel" === ZT(Qs)) return {
        name: (0, ps.Je)(ss.displayName("Solar Panel")),
        detail: LT,
        detailItem: null
      };
      const Ks = Qs.endsWith(" Ore"),
        Fs = (rT ??= new Set([...Object.keys((0, Af.h)()), ...Object.keys((0, Mf.p)())].map((ss => ss.split("|")[0]))), rT).has(Qs),
        vs = Ks || Fs ? null : function(ss) {
          var Qs;
          return ss.endsWith(" Log") && !ss.startsWith("Barkless ") ? "lookLog" : ss.endsWith(" Sapling") ? "lookSapling" : ss.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Qs = uT[ss]) && void 0 !== Qs ? Qs : null
        }(Qs);
      if (!ss.isBlock(Qs) || !Ks && !Fs && null === vs) return null;
      const Us = null !== (fs = xT[Qs]) && void 0 !== fs ? fs : (0, ps.lc)(Qs, null !== (Ts = ss.displayName(Ds)) && void 0 !== Ts ? Ts : ss.displayName(Qs));
      if (null !== vs) return {
        name: Us,
        detail: `${JT}${vs}`,
        detailItem: null
      };
      const Hs = null !== (ws = IT[Qs]) && void 0 !== ws ? ws : ls() ? pT[Qs] : void 0;
      if (Fs && void 0 !== Hs) return {
        name: Us,
        detail: `${JT}${Hs}`,
        detailItem: null
      };
      const as = Ff[Qs];
      if (void 0 !== as) return {
        name: Us,
        detail: `${JT}lookDeposit`,
        detailItem: (0, ps.lc)(as, ss.displayName(as))
      };
      const Bs = ss.harvestLevel(Qs);
      if (Ks && "rock" === ss.harvestType(Qs) && 0 !== Bs) {
        const Qs = tT(ss, null !== Bs && void 0 !== Bs ? Bs : 0);
        if (Qs === dT[0]) return {
          name: Us,
          detail: `${JT}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== Qs) return {
          name: Us,
          detail: `${JT}lookPickaxe`,
          detailItem: (0, ps.lc)(Qs, ss.displayName(Qs))
        }
      }
      return {
        name: Us,
        detail: (0, ps.Je)(ss.description(Qs)),
        detailItem: null
      }
    }

    function mT(ss) {
      return ss < Of.u - 24
    }
    const iT = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const VT = "Wrench",
      ET = "Nova Wrench";

    function zT(ss) {
      return ss === VT || ss === ET
    }
    const YT = [...Of.O, "Belt Lift", "Belt Drop"];
    const gT = ["Belt Lift", "Belt Drop"],
      bT = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function WT(ss) {
      return ss.split("|")[0]
    }

    function XT(ss) {
      const Qs = /\|rot(\d)/.exec(ss);
      return Qs ? Number(Qs[1]) : 1
    }

    function RT(ss) {
      return ss % 4 + 1
    }

    function PT(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === Qs && "" === fs ? ss : `${ss}|meta|rot${Qs}${fs}`
    }

    function oT(ss) {
      return WT(ss) === Of.D ? (0, Of.V)(ss) ? "gateRight" : "gateLeft" : (0, Of._)(ss)
    }

    function ST(ss) {
      const Qs = WT(ss),
        fs = XT(ss);
      if (Of.O.includes(Qs)) return (0, Of.P)(Qs, RT(fs), null);
      if (Qs === Of.l) return (0, Of.bb)(RT(fs), (0, Of.Z)(ss));
      if (Qs === Of.E) {
        const Ts = bT[(0, Of._)(ss)];
        return null === Ts ? PT(Qs, RT(fs)) : PT(Qs, fs, Of.G[Ts])
      }
      return Qs === Of.D ? (0, Of.V)(ss) ? PT(Qs, RT(fs)) : PT(Qs, fs, Of.r) : yf.c.includes(Qs) && !gT.includes(Qs) || Hf(Qs) ? PT(Qs, RT(fs)) : null
    }

    function sw(ss) {
      return yf.c.includes(ss) || Hf(ss) || null !== ZT(ss)
    }

    function Qw(ss) {
      return "Solar Panel" === ZT(ss)
    }
    const fw = "buildAFactory2Game:",
      Tw = {
        leftFront: `${fw}lookSplitDetail_leftFront`,
        frontRight: `${fw}lookSplitDetail_frontRight`,
        gateRight: `${fw}lookGateDetail_gateRight`
      };

    function ww(ss, Qs) {
      var fs;
      let Ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const ws = oT(ss),
        Ds = null === ws ? null : `${fw}${ws.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${ws}`,
        Ks = null === ws ? null : null !== (fs = Tw[ws]) && void 0 !== fs ? fs : null;
      if (zT(Qs) && Ts) {
        const fs = WT(ss);
        return Qs === ET && ls() && function(ss) {
          return YT.includes(WT(ss))
        }(ss) ? {
          mode: Ds,
          detail: Ks,
          next: `${fw}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Ds,
          detail: Ks,
          next: sw(fs) && !Qw(fs) ? `${fw}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const Fs = zT(Qs) ? ST(ss) : null;
      if (null === Fs) return {
        mode: Ds,
        detail: Ks,
        next: null,
        nextState: null
      };
      const vs = oT(Fs);
      return null === vs || XT(Fs) !== XT(ss) ? {
        mode: Ds,
        detail: Ks,
        next: `${fw}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Ds,
        detail: Ks,
        next: `${fw}lookWrenchNext`,
        nextState: `${fw}lookWrenchState_${vs}`
      }
    }
    const Dw = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Kw = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function lw(ss) {
      return [0, 1, 2, 3].map((Qs => 0 !== (ss & 1 << Qs)))
    }

    function Fw(ss) {
      const Qs = [];
      for (let fs = 8; fs + 2 < ss.length; fs += 3) Qs.push([ss[fs], ss[fs + 1], ss[fs + 2]]);
      return {
        focus: [ss[0], ss[1], ss[2]],
        lasers: lw(ss[3]),
        open: lw(ss[4]),
        live: lw(ss[5]),
        on: 1 === ss[6],
        state: Kw[ss[7]],
        blockers: Qs
      }
    }
    const vw = "Arc Caster",
      Uw = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Hw = (Object.values(Uw), "Jet Chestplate"),
      aw = "Nova Jet Chestplate",
      Bw = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Ow = Object.values(Bw);

    function Aw(ss, Qs, fs) {
      return Math.min(function(ss) {
        return ls() && Hs(ss) >= 5 ? 20 : 10
      }(fs), Math.floor(function(ss, Qs) {
        return Math.max(0, ss) + (ls() ? Math.max(0, Qs) : 0)
      }(ss, Qs) / 5))
    }

    function Mw(ss, Qs, fs) {
      const Ts = Aw(Qs, fs, ss),
        ws = Hs(ss),
        Ds = (ws >= 3 ? 55 : ws >= 1 ? 50 : ss >= 8 ? 45 : 30) + Ts,
        Ks = Math.max(100 + Ts, 2 * Ds);
      return {
        arcDamage: Ds,
        arcPierce: ss >= 7 ? 2 : 1,
        arcChain: ss >= 10,
        barrierMax: (ws >= 4 ? 100 : ws >= 2 ? 90 : ss >= 9 ? 80 : ss >= 6 ? 60 : 40) + 5 * Ts,
        barrierRegenPerS: ws >= 5 ? 20 : ss >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * Ts,
        novaShieldRegenPerS: 32,
        bladeDamage: Ks,
        bladePunch: Math.round(.5 * Ks),
        forgeRank: Ts
      }
    }
    const yw = {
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
    var ew = fs(38810),
      nw = fs(3557),
      Nw = fs(3551),
      Gw = fs(20),
      jw = fs(1794),
      Cw = fs(1165),
      kw = fs.n(Cw);

    function hw(ss) {
      return !0 === ss.field
    }
    const Zw = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Lw(ss) {
      return Zw.has(ss) ? `buildAFactory2Game:itemPlural_${(0,ps.Ee)(ss)}` : null
    }
    var dw = fs(1260),
      tw = fs(1500),
      Jw = fs(2137),
      rw = fs(2118),
      uw = fs(1548),
      Iw = fs(38804),
      pw = fs(28),
      xw = fs(38802);
    const qw = "baf2QuestView",
      mw = "baf2PlayerY",
      iw = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Vw {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = ss, this.view = {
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
      set(ss, Qs) {
        var fs, Ts, ws, Ds, Ks, ls, Fs, vs;
        const Us = JSON.stringify(ss.baf2QuestName) === JSON.stringify(this.view.name),
          Hs = new Set(this.view.rows.filter((ss => ss.done)).map((ss => ss.id))),
          as = new Set(this.view.rows.filter((ss => ss.justFinished)).map((ss => ss.id))),
          Bs = ss.baf2QuestSide,
          Os = null !== Bs && !0 === ss.baf2QuestSideFocus;
        let As = !1,
          Ms = 0;
        const ys = ss.baf2QuestSteps.map((ss => {
            const Qs = Rw(ss, iw.has(ss[0]) ? ss[0] : "" + Ms++),
              fs = Us && Qs.done && !Hs.has(Qs.id);
            return Qs.justFinished = fs || Us && Qs.done && as.has(Qs.id), As ||= fs, Qs
          })),
          es = Xw(ys);
        es >= 0 && !Os && (ys[es].current = !0);
        const ns = !Us && null !== ss.baf2QuestName,
          Ns = JSON.stringify(Bs && [Bs[0], Bs[1]]),
          cs = Ns === JSON.stringify(null !== (fs = null === (Ts = this.view.side) || void 0 === Ts ? void 0 : Ts.name) && void 0 !== fs ? fs : null),
          Gs = null !== Bs && !this.sidesSeen.has(Ns);
        Gs && this.sidesSeen.add(Ns), this.serverTutorial = null !== (ws = ss.baf2QuestTutorial) && void 0 !== ws ? ws : "on", (null !== (Ds = ss.baf2QuestTutorialSeq) && void 0 !== Ds ? Ds : 0) >= this.pickSeq && this.endPick();
        const Cs = !Us || !cs || ss.baf2QuestTier !== this.view.tier;
        this.view = {
          name: ss.baf2QuestName,
          rows: ys,
          reward: ss.baf2QuestReward,
          goal: ss.baf2QuestGoal,
          pulse: this.view.pulse + (As || ns ? 1 : 0),
          itemNames: Qs,
          side: Bs && {
            name: [Bs[0], Bs[1]],
            row: {
              ...Rw(Bs[2], "side"),
              current: Os
            },
            goal: null !== (Ks = Bs[3]) && void 0 !== Ks ? Ks : null
          },
          sideCameUpAt: Gs ? Date.now() : this.view.sideCameUpAt,
          tier: ss.baf2QuestTier,
          core: ss.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (ls = ss.baf2QuestAlso) && void 0 !== ls ? ls : [],
          depth: null !== (Fs = ss.baf2QuestDepth) && void 0 !== Fs ? Fs : null,
          tutorial: null !== (vs = this.pickedTutorial) && void 0 !== vs ? vs : this.serverTutorial,
          tutorialKnown: !0
        }, this.oU(), As && this.scheduleClear(), Cs && this.requestBook()
      }
      setTutorial(ss) {
        return this.endPick(), this.pickedTutorial = ss, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.oU()
        }), 1e4), this.view = {
          ...this.view,
          tutorial: ss
        }, this.oU(), this.pickSeq
      }
      onPlayerY(ss) {
        const Qs = Math.floor(ss);
        Qs !== this.playerY && (this.playerY = Qs, this.view.depth && pw.k.oU(mw, Qs))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(ss) {
        this.view = {
          ...this.view,
          chapters: ss.baf2BookChapters
        }, this.oU()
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
            rows: this.view.rows.map((ss => ss.justFinished ? {
              ...ss,
              justFinished: !1
            } : ss))
          }, this.oU()
        }), 2400)
      }
      oU() {
        pw.k.oU(qw, this.view, !0)
      }
    }

    function Ew(ss, Qs) {
      return ss.sideCameUpAt > 0 && Qs - ss.sideCameUpAt < 2400
    }

    function zw(ss) {
      return (null === ss.name || Yw(ss)) && null === ss.side && null !== ss.chapters
    }

    function Yw(ss) {
      var Qs;
      return "quest_forgeOngoing" === (null === (Qs = ss.name) || void 0 === Qs ? void 0 : Qs[0])
    }

    function gw(ss) {
      return ss.filter((ss => !iw.has(ss.key)))
    }

    function bw(ss) {
      return ss.key.startsWith("stepCraft")
    }

    function Ww(ss, Qs) {
      const fs = new Set,
        Ts = ss.side ? [...ss.rows, ss.side.row] : ss.rows;
      for (const Ds of Ts)
        if (!Ds.done) {
          !Ds.item || Qs && !bw(Ds) || fs.add(Ds.item);
          for (const [ss, Qs, Ts] of null !== (ws = Ds.chips) && void 0 !== ws ? ws : []) {
            var ws;
            Qs < Ts && fs.add(ss)
          }
        } return fs
    }

    function Xw(ss) {
      const Qs = ss.findIndex((ss => !ss.done && !ss.away));
      return Qs >= 0 ? Qs : ss.findIndex((ss => !ss.done))
    }

    function Rw(ss, Qs) {
      let [fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs] = ss;
      return {
        id: Qs,
        key: fs,
        params: Ts,
        item: ws,
        amount: Ds,
        total: Ks,
        done: ls,
        chips: null !== Fs && void 0 !== Fs ? Fs : null,
        current: !1,
        away: !0 === vs,
        madeFor: null !== Us && void 0 !== Us ? Us : [],
        also: null !== Hs && void 0 !== Hs ? Hs : [],
        justFinished: !1
      }
    }
    const Pw = "baf2QuestItems",
      ow = new Set;
    let Sw = new Set,
      sD = null;

    function QD(ss) {
      const Qs = Is(ss.tutorial),
        fs = Qs ? Ww(ss, !0) : ow;
      "inventory" === Gw.d.get("openInGameMenuName") ? (sD = null, (0, xw.v)(fs)) : sD = fs;
      const Ts = Qs ? Ww(ss, !1) : ow;
      (0, Iw.c)(Ts, Sw) || (Sw = Ts, pw.k.oU(Pw, Sw))
    }

    function fD() {
      return (0, uw.b)(Pw, (() => Sw))
    }
    var TD = fs(40500);
    const wD = [{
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

    function DD(ss, Qs) {
      return [`Deposit Seed (${ss})`, {
        item: Ff[`${ss} Deposit`],
        amount: Qs
      }]
    }
    const KD = Object.fromEntries([DD("Coal", 8), DD("Iron", 8), DD("Copper", 8), DD("Gold", 6), DD("Voltite", 4), DD("Uranium", 4)]),
      lD = "Relay Coil",
      FD = new Map;

    function vD(ss) {
      let Qs = FD.get(ss);
      if (!Qs) {
        const fs = Math.max(1, ss);
        Qs = wD.filter((ss => {
          var Qs;
          return fs >= ss.fromTier && fs <= (null !== (Qs = ss.untilTier) && void 0 !== Qs ? Qs : 1 / 0)
        })).map((ss => ss.later && fs >= ss.later.tier ? {
          ...ss,
          weight: ss.later.weight
        } : ss)), FD.set(ss, Qs)
      }
      return Qs
    }

    function UD(ss) {
      return vD(ss).some((ss => {
        let {
          item: Qs
        } = ss;
        return Qs === lD
      }))
    }

    function HD(ss) {
      return ss.startsWith("Deposit Seed (")
    }

    function aD(ss, Qs) {
      const fs = vD(ss);
      return Qs ? fs.filter((ss => Qs(ss.item))) : fs
    }

    function BD(ss) {
      return ss.reduce(((ss, Qs) => ss + Qs.weight), 0)
    }

    function OD(ss, Qs) {
      const fs = aD(ss, Qs),
        Ts = BD(fs);
      return fs.map((ss => ({
        find: ss,
        chance: ss.weight / Ts
      })))
    }
    const AD = 6e4,
      MD = new Intl.NumberFormat("en-US");

    function yD(ss, Qs) {
      const fs = ss >= 10 ? Math.round(ss) : Math.round(10 * ss) / 10;
      return 0 === fs ? "0" : `${Qs}${MD.format(fs)}`
    }

    function eD(ss) {
      return ss < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? MD.format(ss) : ss < 1e6 ? `${ss<1e5?Math.floor(ss/100)/10:Math.floor(ss/1e3)}k` : Math.floor(ss / 1e5) / 10 + "M"
    }

    function nD(ss) {
      return ss < 0 ? "\u2212" + -ss : String(ss)
    }

    function ND(ss, Qs) {
      const fs = Math.max(1, Math.round(Qs));
      if (fs < 60) return ss("buildAFactory2Game:durationSeconds", {
        seconds: String(fs)
      });
      const Ts = Math.round(fs / 60);
      if (Ts < 60) return ss("buildAFactory2Game:durationMinutes", {
        minutes: String(Ts)
      });
      const ws = String(Math.floor(Ts / 60));
      return Ts % 60 === 0 ? ss("buildAFactory2Game:durationWholeHours", {
        hours: ws
      }) : ss("buildAFactory2Game:durationHours", {
        hours: ws,
        minutes: String(Ts % 60)
      })
    }
    var cD = fs(40509),
      GD = fs(1357);

    function jD(ss, Qs) {
      return null !== ss && ss > Qs + 1
    }

    function CD(ss) {
      const Qs = 100 * ss;
      return String(Qs <= 0 || Qs >= 1 ? Math.round(Qs) : Math.max(.1, Math.round(10 * Qs) / 10))
    }

    function kD(ss) {
      let {
        item: Qs,
        amount: fs
      } = ss;
      return (0, GD.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, GD.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, GD.jsx)(Jw.e, {
            itemName: Qs,
            amount: 0
          })
        }), fs > 1 && (0, GD.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", fs]
        })]
      })
    }

    function hD(ss) {
      let {
        label: Qs,
        names: fs
      } = ss;
      const [ws, Ds] = (0, Ts.useState)(!1), Ks = fs.join(" / ");
      return (0, GD.jsxs)(GD.Fragment, {
        children: [(0, GD.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Ks,
          "aria-expanded": ws,
          onClick: () => {
            Ds(!ws)
          },
          children: Qs
        }), ws && (0, GD.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Ks
        })]
      })
    }

    function ZD(ss) {
      let {
        tier: Qs
      } = ss;
      const {
        t: fs
      } = (0, dw.D)(), {
        key: Ts,
        params: ws
      } = Bs(Qs, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Ds = fs(`buildAFactory2Game:${Ts}`, ws);
      return (0, GD.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, GD.jsx)(tw.e, {
          name: "lock"
        }), Ds]
      })
    }
    const LD = (0, Ts.createContext)(null);

    function dD() {
      const {
        t: ss
      } = (0, dw.D)(), Qs = (0, Ts.useContext)(LD);
      return (0, Ts.useEffect)((() => null === Qs || void 0 === Qs ? void 0 : Qs()), [Qs]), (0, GD.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: ss("buildAFactory2Game:recipeForQuest"),
        "aria-label": ss("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function tD(ss) {
      let {
        title: Qs,
        count: fs,
        children: ws,
        startOpen: Ds = !0
      } = ss;
      const {
        t: Ks
      } = (0, dw.D)(), [ls, Fs] = (0, Ts.useState)((() => Ds && !(0, cD.e)())), [vs, Us] = (0, Ts.useState)(0), Hs = (0, Ts.useCallback)((() => (Us((ss => ss + 1)), () => {
        Us((ss => ss - 1))
      })), []);
      return (0, GD.jsxs)("div", {
        className: kw()("Baf2Recipes", {
          Open: ls
        }),
        children: [(0, GD.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            Fs(!ls)
          },
          "aria-expanded": ls,
          children: [Ks("buildAFactory2Game:recipesToggle", {
            title: Qs,
            count: String(fs)
          }), (0, GD.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: ls ? "\u25be" : "\u25b8"
          })]
        }), ls && (0, GD.jsxs)(LD.Provider, {
          value: Hs,
          children: [(0, GD.jsx)("ul", {
            className: "Baf2RecipeList",
            children: ws
          }), vs > 0 && (0, GD.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, GD.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Ks("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const JD = "buildAFactory2Game:",
      rD = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const uD = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      ID = {
        "Uranium Grit": Ds,
        "Raw Uranium": Ds
      };

    function pD(ss) {
      var Qs;
      return null !== (Qs = ID[ss]) && void 0 !== Qs ? Qs : Math.max(os(ss), uD[ss] ? os(uD[ss]) : 1, function(ss) {
        const Qs = ws.findIndex((Qs => Qs.cost.some((Qs => Qs.item === ss))));
        return Qs > Ds ? Qs : 1
      }(ss))
    }

    function xD(ss, Qs) {
      return qD(Qs) ? pD(Qs) : function(ss) {
        if (rD.has(ss)) return 1;
        const Qs = ws.findIndex((Qs => Qs.newDeposits.some((Qs => {
          let {
            block: fs
          } = Qs;
          return fs === ss
        }))));
        return Qs < 0 ? 1 : Qs + 1
      }(ss)
    }

    function qD(ss) {
      return ss in ID || Hs(pD(ss)) > 0
    }

    function mD(ss, Qs) {
      return SQ(ss, {
        coupled: !1,
        taught: null,
        atomic: ls() && Qs >= 11
      }).recipes
    }

    function iD(ss, Qs) {
      const fs = as(ss, Qs, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hs(ss) > 0);
      return "open" === fs || "locked" === fs
    }

    function VD(ss, Qs) {
      return ss.map(((ss, fs) => ({
        value: ss,
        idx: fs,
        tier: Qs(ss)
      }))).sort(((ss, Qs) => ss.tier - Qs.tier || ss.idx - Qs.idx)).map((ss => {
        let {
          value: Qs
        } = ss;
        return Qs
      }))
    }

    function ED(ss, Qs, fs) {
      const Ts = as(ss, Qs);
      if ("hidden" === Ts || "open" === Ts) return null;
      if ("teaser" === Ts) return {
        tag: {
          translationKey: `${JD}${fs?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${JD}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const ws = Bs(ss, {
          tier: fs ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Ds = Bs(ss, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${JD}${ws.key}`,
          params: ws.params
        },
        reason: {
          translationKey: `${JD}${Ds.key}`,
          params: Ds.params
        }
      }
    }

    function zD(ss) {
      return !HD(ss)
    }

    function YD(ss) {
      let {
        seconds: Qs
      } = ss;
      const {
        t: fs
      } = (0, dw.D)();
      return (0, GD.jsx)(tD, {
        title: fs("buildAFactory2Game:recipesCuts", {
          seconds: Qs
        }),
        count: 1,
        children: (0, GD.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, GD.jsx)(kD, {
            item: "Maple Sapling",
            amount: 1
          }), (0, GD.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, GD.jsx)(kD, {
            item: "Maple Log",
            amount: 1
          }), (0, GD.jsx)("span", {
            className: "Baf2RecipeName",
            children: fs("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function gD(ss) {
      let {
        fertilised: Qs
      } = ss;
      const {
        t: fs
      } = (0, dw.D)();
      return (0, GD.jsxs)(tD, {
        title: fs("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, GD.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, GD.jsx)(kD, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, GD.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, GD.jsx)(kD, {
            item: "Wheat",
            amount: 1
          }), (0, GD.jsx)(kD, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, GD.jsx)("span", {
            className: "Baf2RecipeName",
            children: fs("buildAFactory2Game:recipeField")
          })]
        }), (0, GD.jsxs)("li", {
          className: kw()("Baf2Recipe", {
            InUse: Qs
          }),
          children: [(0, GD.jsx)(kD, {
            item: "Fertiliser",
            amount: 1
          }), (0, GD.jsx)("span", {
            className: "Baf2RecipeName",
            children: fs("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function bD(ss) {
      let {
        tier: Qs,
        seconds: fs
      } = ss;
      const {
        t: Ts
      } = (0, dw.D)(), ws = function(ss) {
        return ss >= 5 ? CQ : jQ
      }(Qs);
      return (0, GD.jsx)(tD, {
        title: Ts("buildAFactory2Game:recipesBringsUp", {
          seconds: fs
        }),
        count: ws.length,
        children: ws.map((ss => {
          let {
            item: Qs,
            chance: fs
          } = ss;
          return (0, GD.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, GD.jsx)(kD, {
              item: Qs,
              amount: 1
            }), (0, GD.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, TD.f)(Ts, Qs)
            }), (0, GD.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Ts("buildAFactory2Game:recipeChance", {
                percent: CD(fs)
              })
            })]
          }, Qs)
        }))
      })
    }

    function WD(ss) {
      let {
        tier: Qs,
        seconds: fs,
        noSeeds: Ts
      } = ss;
      const {
        t: ws
      } = (0, dw.D)(), Ds = fD(), Ks = OD(Qs, Ts ? zD : void 0), ls = Ts && OD(Qs).length > Ks.length, Fs = UD(Qs);
      return (0, GD.jsxs)(tD, {
        title: ws("buildAFactory2Game:recipesRecycles", {
          seconds: fs
        }),
        count: Ks.length,
        children: [Ks.map((ss => {
          let {
            find: Qs,
            chance: fs
          } = ss;
          return (0, GD.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Ds.has(Qs.item) && (0, GD.jsx)(dD, {}), (0, GD.jsx)(kD, {
              item: Qs.item,
              amount: Qs.amount
            }), (0, GD.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, TD.f)(ws, Qs.item)
            }), (0, GD.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: ws("buildAFactory2Game:recipeChance", {
                percent: CD(fs)
              })
            })]
          }, Qs.item)
        })), ls && (0, GD.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, GD.jsx)("span", {
            className: "Baf2RecipeName",
            children: ws("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), Fs && (0, GD.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, GD.jsx)("span", {
            className: "Baf2RecipeName",
            children: ws("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function XD(ss) {
      let {
        tier: Qs,
        seconds: fs
      } = ss;
      const {
        t: Ts
      } = (0, dw.D)(), ws = Object.entries(KD).filter((ss => {
        let [, {
          item: fs
        }] = ss;
        return iD(pD(fs), Qs, qD(fs))
      }));
      return (0, GD.jsx)(tD, {
        title: Ts("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: fs
        }),
        count: ws.length,
        children: ws.map((ss => {
          let [Qs, {
            item: fs,
            amount: ws
          }] = ss;
          return (0, GD.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, GD.jsx)(kD, {
              item: Qs,
              amount: 1
            }), (0, GD.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, GD.jsx)(kD, {
              item: fs,
              amount: ws
            }), (0, GD.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, TD.f)(Ts, fs)
            })]
          }, Qs)
        }))
      })
    }

    function RD(ss) {
      let {
        tier: Qs,
        seconds: fs
      } = ss;
      const {
        t: Ts
      } = (0, dw.D)(), ws = fD(), Ds = VD(Object.entries(Ff).filter((ss => {
        let [fs, Ts] = ss;
        return iD(xD(fs, Ts), Qs, qD(Ts))
      })), (ss => {
        let [Qs, fs] = ss;
        return xD(Qs, fs)
      }));
      return (0, GD.jsx)(tD, {
        title: Ts("buildAFactory2Game:recipesDigs", {
          seconds: fs
        }),
        count: Ds.length,
        children: Ds.map((ss => {
          let [fs, Ds] = ss;
          const Ks = xD(fs, Ds),
            ls = Ks > Qs ? Ks : null,
            Fs = vf[fs],
            vs = null === ls && ws.has(Ds);
          return (0, GD.jsxs)("li", {
            className: kw()("Baf2Recipe", {
              Locked: null !== ls,
              Far: jD(ls, Qs)
            }),
            children: [vs && (0, GD.jsx)(dD, {}), (0, GD.jsx)(kD, {
              item: fs,
              amount: 1
            }), (0, GD.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, GD.jsx)(kD, {
              item: Ds,
              amount: 1
            }), (0, GD.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, TD.f)(Ts, Ds)
            }), void 0 !== Fs && (0, GD.jsx)("span", {
              className: "Baf2RecipeMore",
              children: Ts("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / Fs)
              })
            }), null !== ls && (0, GD.jsx)(ZD, {
              tier: ls
            })]
          }, fs)
        }))
      })
    }

    function PD(ss) {
      var Qs;
      let {
        def: fs,
        seconds: Ts
      } = ss;
      const {
        t: ws
      } = (0, dw.D)();
      return (0, GD.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, GD.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (Qs = fs.fuels) && void 0 !== Qs ? Qs : []).map((ss => (0, GD.jsx)(kD, {
            item: ss,
            amount: 1
          }, ss))), (0, GD.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, GD.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, GD.jsx)(tw.e, {
              name: "bolt"
            }), ws("buildAFactory2Game:recipePower", {
              power: Ss(fs.powerMade),
              seconds: Ts
            })]
          })]
        })
      })
    }

    function oD(ss) {
      let {
        def: Qs
      } = ss;
      const {
        t: fs
      } = (0, dw.D)();
      return (0, GD.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, GD.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, GD.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, GD.jsx)(tw.e, {
              name: "bolt"
            }), fs("buildAFactory2Game:recipeMixer", {
              cryo: yD((0, sQ.B)(Qs, Qs.cryoMade), "")
            })]
          })
        })
      })
    }

    function SD(ss) {
      let {
        def: Qs
      } = ss;
      const {
        t: fs
      } = (0, dw.D)();
      return (0, GD.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, GD.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, GD.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, GD.jsx)(tw.e, {
              name: "bolt"
            }), fs("buildAFactory2Game:recipeCondenser", {
              power: yD((0, sQ.B)(Qs, Qs.powerPerOp), ""),
              water: yD((0, sQ.B)(Qs, Qs.fluidMade), "")
            })]
          })
        })
      })
    }

    function sK(ss) {
      let {
        kind: Qs,
        def: fs,
        input: Ts,
        tier: ws,
        noSeeds: Ds = !1
      } = ss;
      const Ks = String(fs.opMs / 1e3);
      return wf(fs) ? (0, GD.jsx)(YD, {
        seconds: Ks
      }) : fs.field ? (0, GD.jsx)(gD, {
        fertilised: null !== Ts
      }) : fs.table ? (0, GD.jsx)(bD, {
        tier: ws,
        seconds: Ks
      }) : fs.recycles ? (0, GD.jsxs)(GD.Fragment, {
        children: [(0, GD.jsx)(WD, {
          tier: ws,
          seconds: Ks,
          noSeeds: Ds
        }), (0, GD.jsx)(XD, {
          tier: ws,
          seconds: Ks
        })]
      }) : Tf(fs) ? (0, GD.jsx)(RD, {
        tier: ws,
        seconds: Ks
      }) : void 0 !== fs.fluidMade ? (0, GD.jsx)(SD, {
        def: fs
      }) : void 0 !== fs.cryoMade ? (0, GD.jsx)(oD, {
        def: fs
      }) : void 0 !== fs.powerMade ? (0, GD.jsx)(PD, {
        def: fs,
        seconds: Ks
      }) : (0, GD.jsx)(QK, {
        kind: Qs,
        input: Ts,
        tier: ws,
        seconds: Ks
      })
    }

    function QK(ss) {
      let {
        kind: Qs,
        input: fs,
        tier: Ts,
        seconds: ws
      } = ss;
      const {
        t: Ds
      } = (0, dw.D)(), Ks = fD(), ls = VD(function(ss) {
        const Qs = new Map;
        for (const ws of ss) {
          var fs, Ts;
          const ss = [ws.output, ws.outputAmount, ws.inputAmount, null === (fs = ws.bonus) || void 0 === fs ? void 0 : fs.item, null === (Ts = ws.bonus) || void 0 === Ts ? void 0 : Ts.chance].join("|"),
            Ds = Qs.get(ss);
          Ds ? Ds.inputs.push(ws.input) : Qs.set(ss, {
            inputs: [ws.input],
            inputAmount: ws.inputAmount,
            output: ws.output,
            outputAmount: ws.outputAmount,
            bonus: ws.bonus
          })
        }
        return [...Qs.values()]
      }(mD(Qs, Ts).filter(af)), (ss => pD(ss.output))).filter((ss => iD(pD(ss.output), Ts, qD(ss.output))));
      return (0, GD.jsx)(tD, {
        title: Ds("buildAFactory2Game:recipesEach", {
          seconds: ws
        }),
        count: ls.length,
        children: ls.map((ss => {
          const Qs = null !== fs && ss.inputs.includes(fs),
            ws = ss.inputs.length > 3 ? [Qs ? fs : ss.inputs[0]] : ss.inputs,
            ls = pD(ss.output) > Ts ? pD(ss.output) : null,
            Fs = null === ls && Ks.has(ss.output);
          return (0, GD.jsxs)("li", {
            className: kw()("Baf2Recipe", {
              InUse: Qs,
              Locked: null !== ls,
              Far: jD(ls, Ts)
            }),
            children: [Fs && (0, GD.jsx)(dD, {}), ws.map(((Qs, fs) => (0, GD.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [fs > 0 && (0, GD.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, GD.jsx)(kD, {
                item: Qs,
                amount: ss.inputAmount
              })]
            }, Qs))), ws.length < ss.inputs.length && (0, GD.jsx)(hD, {
              label: Ds("buildAFactory2Game:recipeMore", {
                count: String(ss.inputs.length - ws.length)
              }),
              names: ss.inputs.filter((ss => !ws.includes(ss))).map((ss => (0, TD.f)(Ds, ss)))
            }), (0, GD.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, GD.jsx)(kD, {
              item: ss.output,
              amount: ss.outputAmount
            }), (0, GD.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, TD.f)(Ds, ss.output)
            }), ss.bonus && (0, GD.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Ds("buildAFactory2Game:recipeBonus", {
                percent: CD(ss.bonus.chance)
              }), (0, GD.jsx)(kD, {
                item: ss.bonus.item,
                amount: 1
              })]
            }), null !== ls && (0, GD.jsx)(ZD, {
              tier: ls
            })]
          }, `${ss.output}|${ss.inputs[0]}`)
        }))
      })
    }

    function fK(ss) {
      let {
        taught: Qs,
        tier: fs
      } = ss;
      const {
        t: Ts
      } = (0, dw.D)(), ws = fD(), Ds = VD(Object.values(PQ), (ss => ss.tier)).filter((ss => iD(ss.tier, fs)));
      return (0, GD.jsx)(tD, {
        title: Ts("buildAFactory2Game:benchCanMake"),
        count: Ds.length,
        startOpen: !1,
        children: Ds.map((ss => {
          const Ds = ss.tier > fs,
            Ks = !Ds && ws.has(ss.output);
          return (0, GD.jsxs)("li", {
            className: kw()("Baf2Recipe", {
              InUse: ss.output === Qs,
              Locked: Ds,
              Far: jD(Ds ? ss.tier : null, fs)
            }),
            children: [Ks && (0, GD.jsx)(dD, {}), (0, GD.jsx)(kD, {
              item: ss.output,
              amount: ss.outputAmount
            }), (0, GD.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, TD.f)(Ts, ss.output)
            }), (0, GD.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), ss.inputs.map((ss => (0, GD.jsx)(kD, {
              item: ss.item,
              amount: ss.amount
            }, ss.item))), Ds && (0, GD.jsx)(ZD, {
              tier: ss.tier
            })]
          }, ss.output)
        }))
      })
    }
    var TK, wK, DK, KK, lK;
    const FK = pQ.Generator,
      vK = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      UK = 1e3 * (null !== (TK = FK.powerMade) && void 0 !== TK ? TK : 0) / FK.opMs,
      HK = Math.min(...(null !== (wK = FK.fuels) && void 0 !== wK ? wK : []).map((ss => lf[ss]))) / 1e3,
      aK = pQ["Volt Engine"],
      BK = 1e3 * (null !== (DK = aK.powerMade) && void 0 !== DK ? DK : 0) / aK.opMs,
      OK = lf[null !== (KK = null === (lK = aK.fuels) || void 0 === lK ? void 0 : lK[0]) && void 0 !== KK ? KK : ""] / 1e3;

    function AK(ss) {
      let {
        item: Qs,
        label: fs,
        value: Ts,
        note: ws,
        dim: Ds
      } = ss;
      return (0, GD.jsxs)("li", {
        className: kw()("Baf2PowerRow", {
          Dim: Ds
        }),
        children: [(0, GD.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, GD.jsx)(Jw.e, {
            itemName: Qs,
            amount: 0
          })
        }), (0, GD.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, GD.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: fs
          }), ws && (0, GD.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: ws
          })]
        }), (0, GD.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: Ts
        })]
      })
    }

    function MK(ss, Qs, fs, Ts) {
      var ws;
      const Ds = void 0 === Ts ? pQ[ss] : function(ss, Qs) {
          if (null === Qs) return ss;
          let fs = Xs.get(Qs);
          return fs || (fs = {
            ...ss,
            powerPerOp: Ws(ss, Qs),
            farmMob: Qs
          }, Xs.set(Qs, fs)), fs
        }(pQ[ss], Ts),
        Ks = Qs && Ds.couplable ? YQ(Ds, fs) : Ds;
      return 1e3 * (null !== (ws = Ks.powerPerOp) && void 0 !== ws ? ws : 0) / Ks.opMs
    }

    function yK(ss) {
      var Qs, fs, Ts, ws, Ds, Ks, ls, Fs;
      let {
        message: vs
      } = ss;
      const {
        t: Us
      } = (0, dw.D)(), Hs = (ss, Qs) => Us("buildAFactory2Game:powerPerSecond", {
        rate: yD(ss, Qs)
      }), [as, Bs] = vs.baf2PowerGenerators, Os = vs.baf2PowerGeneratorFuel, As = vs.baf2PowerSunPanels, Ms = null !== (Qs = vs.baf2PowerSunShare) && void 0 !== Qs ? Qs : 1, ys = vs.baf2PowerVaults, es = vs.baf2PowerUsers, [ns, Ns] = null !== (fs = vs.baf2PowerEngines) && void 0 !== fs ? fs : [0, 0], cs = null !== (Ts = vs.baf2PowerEngineCells) && void 0 !== Ts ? Ts : 0, Gs = null !== (ws = vs.baf2PowerPads) && void 0 !== ws ? ws : 0, Cs = null !== (Ds = vs.baf2PowerCharge) && void 0 !== Ds ? Ds : 0, [ks, hs] = null !== (Ks = vs.baf2PowerReactors) && void 0 !== Ks ? Ks : [0, 0], [Zs, Ls] = null !== (ls = vs.baf2PowerBatteries) && void 0 !== ls ? ls : [0, 0];
      let ds = Us("buildAFactory2Game:powerEngineCells", {
        amount: String(cs)
      });
      cs > 0 && Ns > 0 && (ds = Us("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(cs),
        time: ND(Us, cs * OK / Ns)
      }));
      let ts = Us("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Os)
      });
      Os > 0 && Bs > 0 && (ts = Us("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Os),
        time: ND(Us, Os * HK / Bs)
      }));
      const rs = as + ns + As + ks;
      return (0, GD.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, GD.jsxs)("section", {
          children: [(0, GD.jsxs)("h3", {
            children: [Us("buildAFactory2Game:powerMaking"), (0, GD.jsx)("span", {
              children: Hs(vs.baf2PowerMadePerS, "+")
            })]
          }), (0, GD.jsxs)("ul", {
            children: [0 === rs && (0, GD.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Us("buildAFactory2Game:powerNoMakers")
            }), as > 0 && (0, GD.jsx)(AK, {
              item: "Generator",
              label: `${(0,TD.f)(Us,"Generator")} \xd7${as}`,
              note: `${Us("buildAFactory2Game:powerRunning",{amount:String(Bs)})} \xb7 ${ts}`,
              value: Hs(Bs * UK, "+"),
              dim: 0 === Bs
            }), ns > 0 && (0, GD.jsx)(AK, {
              item: "Volt Engine",
              label: `${(0,TD.f)(Us,"Volt Engine")} \xd7${ns}`,
              note: `${Us("buildAFactory2Game:powerRunning",{amount:String(Ns)})} \xb7 ${ds}`,
              value: Hs(Ns * BK, "+"),
              dim: 0 === Ns
            }), As > 0 && (0, GD.jsx)(AK, {
              item: "Solar Panel",
              label: `${(0,TD.f)(Us,"Solar Panel")} \xd7${As}`,
              note: Us(Ms < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: Hs(4 * As * Ms, "+")
            }), ks > 0 && (0, GD.jsx)(AK, {
              item: "Reactor Frame",
              label: `${Us("buildAFactory2Game:powerReactors")} \xd7${ks}`,
              note: Us("buildAFactory2Game:powerRunning", {
                amount: String(hs)
              }),
              value: Hs(null !== (Fs = vs.baf2PowerReactorPerS) && void 0 !== Fs ? Fs : 0, "+"),
              dim: 0 === hs
            })]
          })]
        }), (0, GD.jsxs)("section", {
          children: [(0, GD.jsxs)("h3", {
            children: [Us("buildAFactory2Game:powerStorage"), (0, GD.jsx)("span", {
              children: Ss(vs.baf2PowerCap)
            })]
          }), (ys > 0 || Zs > 0) && (0, GD.jsxs)("ul", {
            children: [ys > 0 && (0, GD.jsx)(AK, {
              item: "Charge Vault",
              label: `${(0,TD.f)(Us,"Charge Vault")} \xd7${ys}`,
              value: `+${Ss(8e3*ys)}`
            }), Zs > 0 && (0, GD.jsx)(AK, {
              item: "Battery Cell",
              label: `${Us("buildAFactory2Game:powerBatteries")} \xd7${Zs}`,
              value: `+${Ss(Ls)}`
            })]
          })]
        }), (0, GD.jsxs)("section", {
          children: [(0, GD.jsxs)("h3", {
            children: [Us("buildAFactory2Game:powerUsing"), (0, GD.jsx)("span", {
              children: Hs(vs.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, GD.jsxs)("ul", {
            children: [0 === es.length && 0 === Gs && 0 === Cs && (0, GD.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Us("buildAFactory2Game:powerNoUsers")
            }), es.map((ss => {
              let [Qs, fs, Ts, ws, Ds = 1, Ks] = ss, ls = fs ? Us(vK[Ds - 1], {
                name: (0, TD.f)(Us, Qs)
              }) : (0, TD.f)(Us, Qs);
              return void 0 !== Ks && (ls = Us("buildAFactory2Game:powerFarmName", {
                name: ls,
                mob: Us(Ys(Ks))
              })), (0, GD.jsx)(AK, {
                item: Qs,
                label: `${ls} \xd7${Ts}`,
                note: Us("buildAFactory2Game:powerRunning", {
                  amount: String(ws)
                }),
                value: ws > 0 ? Hs(ws * MK(Qs, fs, Ds, Ks), "\u2212") : Us("buildAFactory2Game:powerIdle"),
                dim: 0 === ws
              }, `${Qs}|${fs}|${Ds}|${Ks}`)
            })), Gs > 0 && (0, GD.jsx)(AK, {
              item: "Charging Pad",
              label: `${(0,TD.f)(Us,"Charging Pad")} \xd7${Gs}`,
              value: Us("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), Cs > 0 && (0, GD.jsx)(AK, {
              item: "Homestead Core",
              label: Us("buildAFactory2Game:powerCharge"),
              value: Hs(Cs, "\u2212")
            }), vs.baf2PowerStarved > 0 && (0, GD.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, GD.jsx)(tw.e, {
                name: "triangle-exclamation"
              }), Us("buildAFactory2Game:powerStarved", {
                amount: String(vs.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var eK = fs(5582),
      nK = fs(1602);
    class NK {
      constructor() {
        this.message = null, this.listeners = new Set
      }
      set(ss) {
        this.message = ss;
        for (const Qs of this.listeners) Qs()
      }
      get() {
        return this.message
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    }
    class cK extends NK {}

    function GK(ss, Qs) {
      const fs = () => {
          const fs = ss.get();
          if (!fs || !Qs) return fs;
          const [Ts, ws, Ds] = fs.baf2PowerAt;
          return Ts === Qs[0] && ws === Qs[1] && Ds === Qs[2] ? fs : null
        },
        [ws, Ds] = (0, Ts.useState)(fs);
      return (0, Ts.useEffect)((() => (Ds(fs()), ss.subscribe((() => {
        Ds(fs())
      })))), [ss, ...null !== Qs && void 0 !== Qs ? Qs : []]), ws
    }

    function jK(ss) {
      return {
        stored: ss.baf2PowerStored,
        cap: ss.baf2PowerCap,
        madePerS: ss.baf2PowerMadePerS,
        usedPerS: ss.baf2PowerUsedPerS
      }
    }

    function CK(ss) {
      let {
        stored: Qs,
        cap: fs
      } = ss;
      return (0, GD.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, GD.jsx)("div", {
          style: {
            width: `${Math.min(100,100*Qs/Math.max(1,fs))}%`
          }
        })
      })
    }

    function kK(ss) {
      let {
        figures: Qs,
        labelled: fs = !1
      } = ss;
      const {
        t: Ts
      } = (0, dw.D)(), ws = Qs.madePerS - Qs.usedPerS, {
        text: Ds,
        draining: Ks
      } = function(ss, Qs) {
        let {
          stored: fs,
          cap: Ts,
          madePerS: ws,
          usedPerS: Ds
        } = Qs;
        const Ks = ws - Ds;
        return fs >= Ts ? {
          text: ss("buildAFactory2Game:powerFull"),
          draining: !1
        } : Ks > .05 ? {
          text: ss("buildAFactory2Game:powerFullIn", {
            time: ND(ss, (Ts - fs) / Ks)
          }),
          draining: !1
        } : Ks < -.05 ? {
          text: ss("buildAFactory2Game:powerEmptyIn", {
            time: ND(ss, fs / -Ks)
          }),
          draining: !0
        } : {
          text: ss("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(Ts, Qs);
      return (0, GD.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, GD.jsx)(CK, {
          stored: Qs.stored,
          cap: Qs.cap
        }), (0, GD.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, GD.jsx)("span", {
            children: Ts(fs ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: Ss(Qs.stored),
              cap: Ss(Qs.cap)
            })
          }), (0, GD.jsxs)("span", {
            className: kw()("Baf2PowerNet", {
              Draining: Ks
            }),
            children: [Ts("buildAFactory2Game:powerPerSecond", {
              rate: yD(Math.abs(ws), ws < 0 ? "\u2212" : "+")
            }), " \xb7 ", Ds]
          })]
        })]
      })
    }

    function hK(ss) {
      let {
        stored: Qs,
        cap: fs,
        rates: Ts
      } = ss;
      const {
        t: ws
      } = (0, dw.D)();
      return Ts ? (0, GD.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, GD.jsx)(kK, {
          figures: {
            stored: Qs,
            cap: fs,
            madePerS: Ts[0],
            usedPerS: Ts[1]
          },
          labelled: !0
        })
      }) : (0, GD.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, GD.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, GD.jsx)(CK, {
            stored: Qs,
            cap: fs
          }), (0, GD.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, GD.jsx)("span", {
              children: ws("buildAFactory2Game:powerStoredLabelled", {
                stored: Ss(Qs),
                cap: Ss(fs)
              })
            })
          })]
        })
      })
    }

    function ZK(ss) {
      let {
        store: Qs,
        close: fs
      } = ss;
      const {
        t: Ts
      } = (0, dw.D)(), ws = GK(Qs);
      return (0, GD.jsx)(eK.d, {
        close: fs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, GD.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, GD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, GD.jsxs)("div", {
              children: [(0, GD.jsx)("h2", {
                id: "baf2PowerTitle",
                children: Ts("buildAFactory2Game:powerTitle")
              }), (0, GD.jsx)("p", {
                children: Ts("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, GD.jsx)(nK.l, {
              onClick: fs
            })]
          }), ws && (0, GD.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, GD.jsx)(kK, {
              figures: jK(ws)
            }), (0, GD.jsx)(yK, {
              message: ws
            })]
          })]
        })
      })
    }

    function LK(ss) {
      var Qs;
      let {
        kind: fs,
        def: ws,
        cs: Ds,
        power: Ks,
        stored: ls,
        cap: Fs
      } = ss;
      const {
        t: vs
      } = (0, dw.D)(), Us = GK(Ks, Ds), [Hs, as] = (0, Ts.useState)(!1);
      return (0, GD.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, GD.jsx)(sK, {
          kind: fs,
          def: ws,
          input: null,
          tier: null !== (Qs = null === Us || void 0 === Us ? void 0 : Us.baf2PowerTier) && void 0 !== Qs ? Qs : 1
        }), (0, GD.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: vs("buildAFactory2Game:powerTitle")
        }), Us && (0, GD.jsx)(kK, {
          figures: jK(Us)
        }), !Us && (0, GD.jsx)(hK, {
          stored: ls,
          cap: Fs,
          rates: null
        }), Us && (0, GD.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            as(!Hs)
          },
          "aria-expanded": Hs,
          children: vs(Hs ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Us && Hs && (0, GD.jsx)(yK, {
          message: Us
        })]
      })
    }
    const dK = 2500,
      tK = 17500,
      JK = `${cs} `;
    const rK = ["plan", "throttle"];

    function uK(ss) {
      if (ss.startsWith(`${LQ} `)) return ss.slice(0, ss.lastIndexOf(" "));
      const Qs = ss.split(" ");
      return Qs[0] === aQ && rK.includes(Qs[4]) ? Qs.slice(0, 5).join(" ") : null
    }
    class IK {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.send = ss, this.now = Qs, this.tokens = 5, this.refilledAt = void 0, this.pending = [], this.timer = null, this.Nls = 0, this.urgent = 0, this.reserves = 0, this.lastTicket = 0, this.leftTimes = new Map, this.refilledAt = Qs()
      }
      enqueue(ss) {
        this.queue(ss, this.nextTicket());
        const Qs = this.Nls + this.pending.length;
        return this.flush(), Qs
      }
      track(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const fs = this.nextTicket();
        if (!Qs.urgent) return this.queue(ss, fs), this.flush(), fs;
        const {
          supersedes: Ts
        } = Qs;
        for (let Ds = this.pending.length - 1; Ds >= this.urgent; Ds--) {
          const Qs = this.pending[Ds];
          (Qs.command === ss || null !== Ts && void 0 !== Ts && Ts(Qs.command)) && (this.pending.splice(Ds, 1), this.markLeft(Qs.tickets))
        }
        const ws = this.pending.findIndex((Qs => {
          let {
            command: fs
          } = Qs;
          return fs === ss
        }));
        return -1 !== ws ? this.pending[ws].tickets.push(fs) : (this.pending.splice(this.urgent, 0, {
          command: ss,
          tickets: [fs]
        }), this.urgent += 1), this.flush(), fs
      }
      leftAt(ss) {
        const Qs = this.leftTimes.get(ss);
        return void 0 !== Qs ? Qs : this.pending.some((Qs => {
          let {
            tickets: fs
          } = Qs;
          return fs.includes(ss)
        })) ? null : -1 / 0
      }
      holdReserve() {
        this.reserves += 1;
        let ss = !0;
        return () => {
          ss && (ss = !1, this.reserves -= 1, this.flush())
        }
      }
      isWaitingLast(ss) {
        var Qs;
        return (null === (Qs = this.pending.at(-1)) || void 0 === Qs ? void 0 : Qs.command) === ss
      }
      sent() {
        return this.Nls
      }
      clear() {
        for (const {
            tickets: ss
          }
          of this.pending) this.markLeft(ss);
        this.pending.length = 0, this.urgent = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      nextTicket() {
        return this.lastTicket += 1, this.lastTicket
      }
      markLeft(ss) {
        const Qs = this.now();
        for (const fs of ss) this.leftTimes.set(fs, Qs);
        for (; this.leftTimes.size > 256;) this.leftTimes.delete(this.leftTimes.keys().next().value)
      }
      queue(ss, Qs) {
        const fs = this.pending.length > this.urgent ? this.pending.at(-1) : void 0;
        if ((null === fs || void 0 === fs ? void 0 : fs.command) === ss) return void(! function(ss) {
          return ss === Gs || ss.startsWith(`${Ns} `) || ss.startsWith(`${Vs} `)
        }(ss) ? fs.tickets.push(Qs) : (this.pending.pop(), this.markLeft([...fs.tickets, Qs])));
        const Ts = void 0 === fs ? null : HQ(fs.command, ss);
        if (null !== Ts && void 0 !== fs) return fs.command = Ts, void fs.tickets.push(Qs);
        const ws = uK(ss);
        if (null !== ws && void 0 !== fs && uK(fs.command) === ws) return fs.command = ss, void fs.tickets.push(Qs);
        if (null !== fs && void 0 !== fs && fs.command.startsWith(JK) && ss.startsWith(JK)) {
          const Ts = ss.slice(JK.length);
          if (fs.command.slice(JK.length).split(",").includes(Ts)) return void fs.tickets.push(Qs);
          const ws = `${fs.command},${Ts}`;
          if (ws.length <= 119) return fs.command = ws, void fs.tickets.push(Qs)
        }
        this.pending.push({
          command: ss,
          tickets: [Qs]
        })
      }
      flush() {
        const ss = this.now();
        for (this.tokens = Math.min(5, this.tokens + (ss - this.refilledAt) / dK), this.refilledAt = ss; this.pending.length > 0 && this.tokens >= this.tokensNeeded();) {
          this.tokens -= 1, this.Nls += 1, this.urgent > 0 && (this.urgent -= 1);
          const {
            command: ss,
            tickets: Qs
          } = this.pending.shift();
          this.markLeft(Qs), this.send(ss)
        }
        this.pending.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), Math.ceil((this.tokensNeeded() - this.tokens) * dK)))
      }
      tokensNeeded() {
        return this.urgent > 0 || 0 === this.reserves ? 1 : 2
      }
    }
    class pK {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.queue = void 0, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }, this.queue = new IK(ss, Qs)
      }
      send(ss) {
        return this.queue.enqueue(ss)
      }
      sent() {
        return this.queue.sent()
      }
      track(ss, Qs) {
        return this.queue.track(ss, Qs)
      }
      leftAt(ss) {
        return this.queue.leftAt(ss)
      }
      holdUrgentReserve() {
        return this.queue.holdReserve()
      }
      sendIslandEdit(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        return this.queue.isWaitingLast(ss) || (this.islandEdits.count += 1), this.islandEdits.lastAtMs = Qs, this.send(ss), this.islandEdits.count
      }
      syncIslandEdits(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: fs
        } = this, Ts = Qs - fs.lastAtMs < tK;
        fs.count = Ts ? Math.max(fs.count, ss) : ss
      }
      clear() {
        this.queue.clear()
      }
    }
    const xK = (0, Ts.createContext)(null);

    function qK() {
      const ss = (0, Ts.useContext)(xK);
      if (!ss) throw new Error("A Build a Factory 2 panel outside Baf2Menu");
      return ss
    }

    function mK(ss, Qs) {
      return null !== Qs && void 0 !== Qs ? Qs : 1 === ss
    }

    function iK(ss, Qs) {
      return ss.every((ss => {
        var fs;
        let [Ts, , ws] = ss;
        return !mK(ws, null === (fs = Qs.get(Ts)) || void 0 === fs ? void 0 : fs.QH)
      }))
    }

    function VK(ss, Qs, fs) {
      if (0 === ss.size) return ss;
      const Ts = new Map(ss);
      for (const [ws, Ds] of ss) {
        const ss = Qs.find((ss => {
          let [Qs] = ss;
          return Qs === ws
        }));
        (!ss || Ds.QH === (1 === ss[2]) || Ds.atMs < fs) && Ts.delete(ws)
      }
      return Ts
    }

    function EK(ss) {
      var Qs;
      let {
        cs: fs,
        input: ws,
        drops: Ds,
        seconds: Ks
      } = ss;
      const {
        t: ls
      } = (0, dw.D)(), Fs = qK(), [vs, Us] = (0, Ts.useState)(new Map);
      (0, Ts.useEffect)((() => {
        Ds && Us((ss => VK(ss, Ds, Date.now() - tK)))
      }), [Ds]), (0, Ts.useEffect)((() => {
        const ss = function(ss, Qs) {
          let fs = null;
          for (const {
              atMs: Ts
            }
            of ss.values()) fs = null === fs ? Ts : Math.min(fs, Ts);
          return null === fs ? null : fs + Qs
        }(vs, tK);
        if (null === ss || !Ds) return;
        const Qs = setTimeout((() => {
          Us((ss => VK(ss, Ds, Date.now() - tK)))
        }), Math.max(0, ss - Date.now()) + 1);
        return () => {
          clearTimeout(Qs)
        }
      }), [vs, Ds]);
      const Hs = gs(ws),
        as = null !== Hs && null !== Ds && iK(Ds, vs),
        Bs = function(ss, Qs, fs) {
          return null === ss || null === Qs || iK(Qs, fs) ? 0 : is[qs[ss]]
        }(Hs, Ds, vs);
      return (0, GD.jsxs)(tD, {
        title: ls("buildAFactory2Game:farmDropsTitle", {
          seconds: Ks
        }),
        count: null !== (Qs = null === Ds || void 0 === Ds ? void 0 : Ds.length) && void 0 !== Qs ? Qs : 0,
        children: [Bs > 0 && (0, GD.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: ls("buildAFactory2Game:farmDropsPower", {
            power: String(Bs)
          })
        }), (null === Hs || !Ds) && (0, GD.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: ls("buildAFactory2Game:farmDropsEmpty")
        }), as && (0, GD.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: ls("buildAFactory2Game:farmDropsAllVoided")
        }), null !== Hs && (null === Ds || void 0 === Ds ? void 0 : Ds.map((ss => {
          var Qs;
          let [Ts, ws, Ds] = ss;
          const Ks = ws < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            Hs = mK(Ds, null === (Qs = vs.get(Ts)) || void 0 === Qs ? void 0 : Qs.QH);
          return (0, GD.jsxs)("li", {
            className: kw()("Baf2Recipe Baf2FarmDrop", {
              Voided: !Hs
            }),
            children: [(0, GD.jsx)(kD, {
              item: Ts,
              amount: 1
            }), (0, GD.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, TD.f)(ls, Ts)
            }), (0, GD.jsx)("span", {
              className: "Baf2FarmRate",
              children: ls(Ks, {
                amount: String(ws)
              })
            }), (0, GD.jsx)("button", {
              type: "button",
              className: kw()("Baf2FarmToggle SmallTextBold", {
                Kept: Hs
              }),
              "aria-pressed": Hs,
              onClick: () => {
                Us(new Map(vs).set(Ts, {
                  QH: !Hs,
                  atMs: Date.now()
                })), Fs.send(function(ss, Qs, fs, Ts) {
                  return `${Vs} ${ss} ${Qs} ${fs} ${Ts}`
                }(fs[0], fs[1], fs[2], Ts))
              },
              children: ls(Hs ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, Ts)
        })))]
      })
    }
    var zK;
    const YK = String(null !== (zK = pQ.Synthesizer.waterPerOp) && void 0 !== zK ? zK : 0);

    function gK(ss) {
      let {
        cs: Qs,
        taught: fs
      } = ss;
      const {
        t: ws
      } = (0, dw.D)(), Ds = qK(), [Ks, ls] = (0, Ts.useState)(null);
      (0, Ts.useEffect)((() => {
        null !== Ks && fs === Ks && ls(null)
      }), [Ks, fs]);
      const Fs = null !== Ks && void 0 !== Ks ? Ks : fs;
      let vs = ws("buildAFactory2Game:synthPick");
      return null !== Fs && (vs = ws("buildAFactory2Game:synthGrows", {
        name: (0, TD.f)(ws, Fs),
        input: (0, TD.f)(ws, kQ),
        water: YK
      })), (0, GD.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, GD.jsx)("div", {
          className: kw()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === Fs
          }),
          children: vs
        }), (0, GD.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: hQ.map(((ss, fs) => {
            const Ts = (0, TD.f)(ws, ss),
              Ks = ss === Fs;
            return (0, GD.jsx)("li", {
              children: (0, GD.jsx)("button", {
                type: "button",
                className: kw()("Baf2SynthTile", {
                  Selected: Ks
                }),
                title: Ts,
                "aria-label": Ts,
                "aria-pressed": Ks,
                onClick: () => {
                  Ks || (ls(ss), Ds.send(`${LQ} ${Qs[0]} ${Qs[1]} ${Qs[2]} ${fs}`))
                },
                children: (0, GD.jsx)(Jw.e, {
                  itemName: ss,
                  amount: 0
                })
              })
            }, ss)
          }))
        })]
      })
    }
    const bK = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function WK(ss) {
      let {
        kind: Qs,
        tier: fs,
        coupled: Ts,
        level: ws,
        slot: Ds
      } = ss;
      const {
        t: Ks
      } = (0, dw.D)(), Fs = os(qQ);
      if (!Ts && null !== fs && fs < Fs) return (0, GD.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, GD.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, GD.jsx)(tw.e, {
            name: "lock"
          })
        }), (0, GD.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Ks("buildAFactory2Game:upgradeLocked")
        }), (0, GD.jsx)("span", {
          className: "Baf2TierTag",
          children: Ks("buildAFactory2Game:tierTag", {
            tier: String(Fs)
          })
        })]
      });
      const vs = function(ss, Qs) {
          if (ls() && "Crusher" !== ss && null !== Qs) {
            if (XK(iQ, Qs)) return {
              item: iQ,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (XK(mQ, Qs)) return {
              item: mQ,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: qQ,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(Qs, fs),
        Us = Ks(Ts ? bK[ws - 1] : vs.emptyKey),
        Hs = null !== fs ? function(ss, Qs, fs, Ts) {
          if (!ls() || !fs || "Crusher" === ss || Qs < 10) return null;
          const ws = os(iQ);
          if (Ts < 3 && ws > 1 && (2 === Ts || Qs >= ws)) return {
            tier: ws,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Ds = os(mQ);
          if (1 === Ts && Ds > 1) return {
            tier: Ds,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(Qs, fs, Ts, ws) : null;
      return (0, GD.jsxs)("div", {
        className: kw()("Baf2UpgradeSocket", {
          Fitted: Ts
        }),
        children: [(0, GD.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [Ts && Ds, !Ts && (0, GD.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, GD.jsx)(Jw.e, {
              itemName: vs.item,
              amount: 0
            })
          })]
        }), (0, GD.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, GD.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Ks("buildAFactory2Game:upgradeTitle")
          }), (0, GD.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Us
          }), Ts && ws >= 2 && "Crusher" === Qs && (0, GD.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Ks("buildAFactory2Game:couplerCrusherHint")
          }), Hs && null !== fs && fs < Hs.tier && (0, GD.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, GD.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, GD.jsx)(tw.e, {
                name: "lock"
              })
            }), Ks(Hs.lockedKey), (0, GD.jsx)("span", {
              className: "Baf2TierTag",
              children: Ks("buildAFactory2Game:tierTag", {
                tier: String(Hs.tier)
              })
            })]
          }), Hs && null !== fs && fs >= Hs.tier && (0, GD.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Ks(Hs.nextKey)
          })]
        })]
      })
    }

    function XK(ss, Qs) {
      const fs = os(ss);
      return fs > 1 && Qs >= fs
    }
    var RK = fs(39001);
    const PK = (0, sQ.B)(pQ.Condenser, pQ.Condenser.fluidMade),
      oK = .05;
    class SK extends NK {}

    function sl(ss) {
      return yD(ss, "")
    }

    function Ql(ss, Qs, fs) {
      return ss(Qs ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: fs
      })
    }

    function fl(ss, Qs, fs, Ts) {
      return fs <= oK && Ts <= oK ? null : Ts <= oK || fs <= oK ? Ql(ss, Qs, Ts <= oK ? yD(fs, "+") : yD(Ts, "\u2212")) : ss(Qs ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: sl(fs),
        used: sl(Ts)
      })
    }

    function Tl(ss, Qs) {
      return Math.min(100, 100 * ss / Math.max(1, Qs))
    }

    function wl(ss) {
      let {
        stored: Qs,
        cap: fs,
        netPerS: Ts,
        rates: ws,
        cryo: Ds
      } = ss;
      const {
        t: Ks
      } = (0, dw.D)(), ls = function(ss, Qs, fs, Ts) {
        return fs <= 0 ? ss("buildAFactory2Game:waterNoStorage") : Qs >= fs ? ss("buildAFactory2Game:powerFull") : Ts > oK ? ss("buildAFactory2Game:powerFullIn", {
          time: ND(ss, (fs - Qs) / Ts)
        }) : Ts < -.05 ? Qs <= 0 ? ss("buildAFactory2Game:waterEmpty") : ss("buildAFactory2Game:powerEmptyIn", {
          time: ND(ss, Qs / -Ts)
        }) : ss("buildAFactory2Game:powerSteady")
      }(Ks, Qs, fs, Ts), Fs = fs > 0 && Qs < fs && Math.abs(Ts) <= oK, vs = Ks(Ds ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Us = null !== ws ? `${ws} \xb7 ${ls}` : Fs ? vs : `${vs} \xb7 ${ls}`;
      return (0, GD.jsxs)(GD.Fragment, {
        children: [(0, GD.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, GD.jsx)("div", {
            style: {
              width: `${Tl(Qs,fs)}%`
            }
          })
        }), (0, GD.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, GD.jsx)("span", {
            children: fs > 0 && Ks("buildAFactory2Game:powerStored", {
              stored: (0, sQ.I)(Qs),
              cap: (0, sQ.I)(fs)
            })
          }), (0, GD.jsx)("span", {
            className: kw()("Baf2WaterNet", {
              Draining: Ts < -.05
            }),
            children: Us
          })]
        })]
      })
    }

    function Dl(ss) {
      let {
        water: Qs,
        at: fs,
        side: Ts = null
      } = ss;
      const {
        t: ws
      } = (0, dw.D)(), Ds = qK(), [Ks, ls, Fs] = Qs;
      return (0, GD.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, GD.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, GD.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: ws(null === Ts ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${Ts}`)
          }), (0, GD.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Ds.send(`${sQ.w} ${fs[0]} ${fs[1]} ${fs[2]}${"cryoOut"===Ts?" cryo":""}`)
            },
            children: ws("buildAFactory2Game:waterDetails")
          })]
        }), (0, GD.jsx)(wl, {
          stored: Ks,
          cap: ls,
          netPerS: Fs,
          rates: Ql(ws, "cryoOut" === Ts, yD(Math.abs(Fs), Fs < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === Ts
        })]
      })
    }

    function Kl(ss, Qs) {
      var fs, Ts, ws;
      const Ds = !0 === Qs.baf2WaterCryo,
        Ks = null !== (fs = null === (Ts = Qs.baf2WaterMakers.find((ss => ss[0] === (Ds ? sQ.b : "Condenser")))) || void 0 === Ts ? void 0 : Ts[1]) && void 0 !== fs ? fs : 0,
        ls = [],
        Fs = (Qs, fs, Ts) => {
          Qs > 0 && ls.push(ss(1 === Qs ? fs : Ts, {
            count: String(Qs)
          }))
        };
      return Ds ? Fs(Ks, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : Fs(Ks, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), Fs(null !== (ws = Qs.baf2WaterPipes) && void 0 !== ws ? ws : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), Fs(Qs.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), ls.join(" \xb7 ")
    }

    function ll(ss, Qs) {
      if (!0 === Qs.baf2WaterCryo) return function(ss, Qs) {
        const fs = pQ[sQ.b];
        switch (Qs.baf2WaterThis) {
          case "pipe":
            return {
              text: ss("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: ss("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: ss("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: ss("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: ss("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: ss("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: ss("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var Ts;
            const [ws, Ds] = null !== (Ts = Qs.baf2WaterThisRates) && void 0 !== Ts ? Ts : [(0, sQ.B)(fs, fs.cryoMade), (0, sQ.B)(fs, fs.powerPerOp)];
            return !0 === Qs.baf2WaterDriven ? {
              text: ss("buildAFactory2Game:cryoThisMixerDriven", {
                rate: sl(ws)
              }),
              bad: !1
            } : {
              text: ss("buildAFactory2Game:cryoThisMixer", {
                rate: sl(ws),
                power: sl(Ds)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: ss("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(ss, Qs);
      const fs = !0 === Qs.baf2WaterDriven,
        Ts = pQ.Condenser;
      switch (Qs.baf2WaterThis) {
        case "pipe":
          return {
            text: ss("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: ss("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: ss("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: ss("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: ss("buildAFactory2Game:waterThisTank", {
              tank: (0, sQ.I)(sQ.p),
              cap: (0, sQ.I)(Qs.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var ws;
          const [Ds, Ks] = null !== (ws = Qs.baf2WaterThisRates) && void 0 !== ws ? ws : [PK, (0, sQ.B)(Ts, Ts.powerPerOp)];
          return fs ? {
            text: ss("buildAFactory2Game:waterThisCondenserDriven", {
              rate: sl(Ds)
            }),
            bad: !1
          } : {
            text: ss("buildAFactory2Game:waterThisCondenser", {
              rate: sl(Ds),
              power: sl(Ks)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: ss("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Fl(ss, Qs) {
      const fs = Qs.baf2WaterMakers.some((ss => !0 === ss[5]));
      if (!0 === Qs.baf2WaterCryo) {
        const Ts = Qs.baf2WaterUsedPerS - Qs.baf2WaterMadePerS,
          ws = fs || Ts <= oK ? 0 : (0, sQ.z)(Ts);
        return 0 === ws ? null : ws > 1 ? ss("buildAFactory2Game:cryoNextMixers", {
          mixers: String(ws)
        }) : ss("buildAFactory2Game:cryoNextOne")
      }
      const Ts = fs ? null : function(ss, Qs) {
        const fs = Qs - ss;
        return fs <= oK ? null : Math.ceil(fs / PK)
      }(Qs.baf2WaterMadePerS, Qs.baf2WaterUsedPerS);
      return null === Ts ? null : Ts > 1 ? ss("buildAFactory2Game:waterNextCondensers", {
        condensers: String(Ts)
      }) : ss("buildAFactory2Game:waterNextOne")
    }

    function vl(ss) {
      let {
        item: Qs,
        label: fs,
        note: Ts,
        value: ws,
        dim: Ds,
        bad: Ks
      } = ss;
      return (0, GD.jsxs)("li", {
        className: kw()("Baf2WaterRow", {
          Dim: Ds,
          Bad: Ks
        }),
        children: [(0, GD.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, GD.jsx)(Jw.e, {
            itemName: Qs,
            amount: 0
          })
        }), (0, GD.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, GD.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: fs
          }), Ts && (0, GD.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: Ts
          })]
        }), (0, GD.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: ws
        })]
      })
    }

    function Ul(ss) {
      return RK.n[ss] ? ss : "Reactor Port"
    }

    function Hl(ss) {
      let {
        message: Qs
      } = ss;
      const {
        t: fs
      } = (0, dw.D)(), Ts = !0 === Qs.baf2WaterCryo, ws = (ss, Qs) => Ql(fs, Ts, yD(ss, Qs));
      return (0, GD.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, GD.jsxs)("section", {
          children: [(0, GD.jsxs)("h3", {
            children: [fs("buildAFactory2Game:waterMakes"), (0, GD.jsx)("span", {
              children: ws(Qs.baf2WaterMadePerS, "+")
            })]
          }), (0, GD.jsxs)("ul", {
            children: [0 === Qs.baf2WaterMakers.length && (0, GD.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: fs(Ts ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), Qs.baf2WaterMakers.map((ss => {
              let [Qs, Ts, Ds, Ks, ls, Fs] = ss;
              const vs = fs("buildAFactory2Game:powerRunning", {
                amount: String(Ds)
              });
              let Us = ls > 0 ? fs("buildAFactory2Game:waterMakerPower", {
                running: vs,
                power: sl(ls)
              }) : vs;
              return Fs && (Us = fs(0 === Ds && Ks <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, GD.jsx)(vl, {
                item: Qs,
                label: `${(0,TD.f)(fs,Qs)} \xd7${Ts}`,
                note: Us,
                value: Ds > 0 || Fs && Ks > 0 ? ws(Ks, "+") : fs("buildAFactory2Game:powerIdle"),
                dim: 0 === Ds && !Fs,
                bad: Fs
              }, Qs)
            }))]
          })]
        }), (0, GD.jsxs)("section", {
          children: [(0, GD.jsxs)("h3", {
            children: [fs("buildAFactory2Game:waterUses"), (0, GD.jsx)("span", {
              children: ws(Qs.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, GD.jsxs)("ul", {
            children: [0 === Qs.baf2WaterUsers.length && (0, GD.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: fs(Ts ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), Qs.baf2WaterUsers.map((ss => {
              let [Qs, Ts, Ds, Ks] = ss;
              const ls = RK.n[Qs] ? (0, TD.f)(fs, Qs) : Qs;
              return (0, GD.jsx)(vl, {
                item: Ul(Qs),
                label: Ts > 1 ? `${ls} \xd7${Ts}` : ls,
                note: Ks ? fs("buildAFactory2Game:waterPortFirst") : void 0,
                value: Ds > 0 ? ws(Ds, "\u2212") : fs("buildAFactory2Game:powerIdle"),
                dim: 0 === Ds
              }, Qs)
            }))]
          })]
        })]
      })
    }

    function al(ss) {
      var Qs, fs, ws, Ds, Ks;
      let {
        store: ls,
        close: Fs
      } = ss;
      const {
        t: vs
      } = (0, dw.D)(), Us = function(ss) {
        const [Qs, fs] = (0, Ts.useState)((() => ss.get()));
        return (0, Ts.useEffect)((() => (fs(ss.get()), ss.subscribe((() => {
          fs(ss.get())
        })))), [ss]), Qs
      }(ls), Hs = null !== (Qs = null === Us || void 0 === Us ? void 0 : Us.baf2WaterStored) && void 0 !== Qs ? Qs : 0, as = null !== (fs = null === Us || void 0 === Us ? void 0 : Us.baf2WaterCap) && void 0 !== fs ? fs : 0, Bs = null !== (ws = null === Us || void 0 === Us ? void 0 : Us.baf2WaterMadePerS) && void 0 !== ws ? ws : 0, Os = null !== (Ds = null === Us || void 0 === Us ? void 0 : Us.baf2WaterUsedPerS) && void 0 !== Ds ? Ds : 0, As = null !== (Ks = null === Us || void 0 === Us ? void 0 : Us.baf2WaterNetPerS) && void 0 !== Ks ? Ks : Bs - Os, Ms = Us && ll(vs, Us), ys = Us && Fl(vs, Us), es = !0 === (null === Us || void 0 === Us ? void 0 : Us.baf2WaterCryo);
      return (0, GD.jsx)(eK.d, {
        close: Fs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, GD.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, GD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, GD.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== Us && as <= 0 ? (0, GD.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, GD.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, GD.jsx)(Jw.e, {
                  itemName: es ? Mf.e : sQ.j,
                  amount: 0
                })
              }), (0, GD.jsxs)("div", {
                children: [(0, GD.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: vs(es ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), Us && (0, GD.jsx)("p", {
                  children: Kl(vs, Us)
                })]
              })]
            }), (0, GD.jsx)(nK.l, {
              onClick: Fs
            })]
          }), Us && Ms && (0, GD.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, GD.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, GD.jsx)(wl, {
                stored: Hs,
                cap: as,
                netPerS: As,
                cryo: es,
                rates: fl(vs, es, Bs, Os)
              })
            }), (0, GD.jsx)("div", {
              className: kw()("Baf2WaterThis", {
                Bad: Ms.bad
              }),
              children: Ms.text
            }), Us.baf2WaterDriven && (0, GD.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, GD.jsx)(tw.e, {
                name: "bolt"
              }), vs(es ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), ys && (0, GD.jsx)("p", {
              className: "Baf2WaterNext",
              children: ys
            }), (0, GD.jsx)(Hl, {
              message: Us
            })]
          })]
        })
      })
    }
    class Bl {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(ss, Qs) {
        const fs = this.get(ss);
        fs && null === Qs.opLeftMs && null === Qs.fuelLeftMs && Qs.status === fs.status ? Qs = {
          ...Qs,
          opLeftMs: fs.opLeftMs,
          fuelLeftMs: fs.fuelLeftMs,
          burning: fs.burning
        } : this.updates++, this.pos = ss, this.view = Qs;
        for (const Ts of this.listeners) Ts()
      }
      get(ss) {
        return null !== this.pos && this.pos[0] === ss[0] && this.pos[1] === ss[1] && this.pos[2] === ss[2] ? this.view : null
      }
      forget(ss) {
        null !== this.get(ss) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    }

    function Ol(ss, Qs, fs, Ts) {
      return "noFuel" === Qs && Ts && !Kf(pQ[ss]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === Qs && !0 === (null === fs || void 0 === fs ? void 0 : fs.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === Qs && !0 === (null === fs || void 0 === fs ? void 0 : fs.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === Qs && !0 === (null === fs || void 0 === fs ? void 0 : fs.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === Qs && !0 === (null === fs || void 0 === fs ? void 0 : fs.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : Al(Qs, fs) ? "buildAFactory2Game:machineStatus_noInputShort" : function(ss, Qs) {
        const fs = pQ[ss];
        if ("noFuel" === Qs && void 0 !== fs.fuels) return Kf(fs) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (fs.mobFarm && ("noInput" === Qs || "badInput" === Qs)) return `buildAFactory2Game:machineStatus_${Qs}MobFarm`;
        if ("outputFull" === Qs && (void 0 !== fs.table || fs.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === Qs && XQ(fs)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== fs.cryoMade && ("noInput" === Qs || "noOutlet" === Qs || "fluidFull" === Qs)) return `buildAFactory2Game:machineStatus_${Qs}Mixer`;
        return `buildAFactory2Game:machineStatus_${Qs}`
      }(ss, Qs)
    }

    function Al(ss, Qs) {
      return "noInput" === ss && null !== Qs && void 0 !== Qs && Qs.input && Qs.inputShort ? {
        input: Qs.input,
        short: Qs.inputShort
      } : null
    }

    function Ml(ss) {
      return hw(ss) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== ss.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function yl(ss) {
      const Qs = (0, ps.Ee)(ss);
      return `Baf2Pane Baf2Pane${Qs.charAt(0).toUpperCase()}${Qs.slice(1)}`
    }

    function el(ss, Qs) {
      const [fs, ws] = (0, Ts.useState)((() => ss.get(Qs)));
      return (0, Ts.useEffect)((() => {
        ws(ss.get(Qs));
        const fs = ss.subscribe((() => {
          ws(ss.get(Qs))
        }));
        return () => {
          fs(), ss.forget(Qs)
        }
      }), [ss, ...Qs]), fs
    }

    function nl(ss, Qs, fs, Ts) {
      const ws = pQ[ss],
        Ds = Qs && ws.couplable ? YQ(ws, fs) : ws,
        Ks = null !== Ts && Tf(Ds) ? function(ss, Qs) {
          var fs;
          return null !== (fs = null !== Qs && Tf(ss) ? vf[Qs] : void 0) && void 0 !== fs ? fs : ss.opMs
        }(Ds, Uf(Ts)) : Ds.opMs;
      return Ks === Ds.opMs ? Ds : {
        ...Ds,
        opMs: Ks
      }
    }

    function Nl(ss) {
      let {
        running: Qs,
        opMs: fs,
        opLeftMs: Ts,
        updateCount: ws
      } = ss;
      return (0, GD.jsx)("div", {
        className: kw()("Baf2MachineProgress", {
          Running: Qs
        }),
        children: (0, GD.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: fs / 1e3 + "s",
            animationDelay: null === Ts ? void 0 : (Ts - fs) / 1e3 + "s"
          }
        }, ws)
      })
    }

    function cl(ss) {
      let {
        running: Qs,
        leftMs: fs,
        periodMs: Ts,
        updateCount: ws
      } = ss;
      const {
        t: Ds
      } = (0, dw.D)(), Ks = Math.min(Math.max(null !== fs && void 0 !== fs ? fs : 0, 0), Ts), ls = Qs && Ks > 0, Fs = Ds("buildAFactory2Game:machineBarFuel");
      return (0, GD.jsx)("div", {
        className: kw()("Baf2FuelBurn", {
          Draining: ls
        }),
        role: "img",
        title: Fs,
        "aria-label": Fs,
        children: (0, GD.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: ls ? {
            animationDuration: Ts / 1e3 + "s",
            animationDelay: (Ks - Ts) / 1e3 + "s"
          } : {
            transform: `scaleY(${Ks/Ts})`
          }
        }, ws)
      })
    }

    function Gl(ss, Qs, fs) {
      let [Ts, ws] = fs;
      const Ds = 1 !== Ts ? Lw(Qs) : null;
      return {
        amount: Ts,
        have: ws,
        item: ss(Ds || (0, TD.c)(Qs))
      }
    }

    function jl(ss) {
      return Tf(ss) ? "buildAFactory2Game:machineBarMining" : wf(ss) ? "buildAFactory2Game:machineBarCutting" : void 0 !== ss.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Cl(ss) {
      var Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys, es, ns;
      let {
        kind: Ns,
        cs: cs,
        store: Gs,
        power: Cs,
        renderSlot: ks
      } = ss;
      const {
        t: hs
      } = (0, dw.D)(), Zs = el(Gs, cs), Ls = pQ[Ns], ds = null !== (Qs = null === Zs || void 0 === Zs ? void 0 : Zs.coupled) && void 0 !== Qs && Qs, ts = null !== (fs = null === Zs || void 0 === Zs ? void 0 : Zs.couplerLevel) && void 0 !== fs ? fs : 1, rs = nl(Ns, ds, ts, null !== (Ts = null === Zs || void 0 === Zs || null === (ws = Zs.dug) || void 0 === ws ? void 0 : ws.item) && void 0 !== Ts ? Ts : null), us = null !== (Ds = null === Zs || void 0 === Zs ? void 0 : Zs.status) && void 0 !== Ds ? Ds : null, Is = null !== (Ks = null === Zs || void 0 === Zs ? void 0 : Zs.power) && void 0 !== Ks ? Ks : null, ps = null !== (ls = null === Zs || void 0 === Zs ? void 0 : Zs.opLeftMs) && void 0 !== ls ? ls : null, xs = null !== (Fs = null === Zs || void 0 === Zs ? void 0 : Zs.dug) && void 0 !== Fs ? Fs : null, qs = null !== xs && Tf(Ls) ? vf[null !== (vs = Uf(xs.item)) && void 0 !== vs ? vs : ""] : void 0, ms = void 0 === qs ? null : 6e4 / qs, is = null !== (Us = null === Zs || void 0 === Zs ? void 0 : Zs.powerCap) && void 0 !== Us ? Us : 4e3, Vs = null !== (Hs = null === Zs || void 0 === Zs ? void 0 : Zs.tier) && void 0 !== Hs ? Hs : null, Es = void 0 !== rs.powerMade, zs = null !== Ls.fuelSlot ? ks(Ls.fuelSlot) : null, Ys = zQ(Ls), gs = !ds && !0 === (null === Zs || void 0 === Zs ? void 0 : Zs.fuelFed), Ws = !ds && !0 === (null === Zs || void 0 === Zs ? void 0 : Zs.fuelFeeds), Xs = null !== Ls.fuelSlot && !ds, Rs = null !== (as = null === Zs || void 0 === Zs ? void 0 : Zs.fuelLeftMs) && void 0 !== as ? as : null, Ps = function(ss, Qs, fs) {
        var Ts;
        const ws = null === Qs ? void 0 : lf[Qs];
        return Math.max(null !== (Ts = null !== ws && void 0 !== ws ? ws : fs) && void 0 !== Ts ? Ts : 0, ss.opMs)
      }(rs, null !== (Bs = null === Zs || void 0 === Zs ? void 0 : Zs.burning) && void 0 !== Bs ? Bs : null, Rs), os = null !== (Os = null === Zs || void 0 === Zs ? void 0 : Zs.fuelKeep) && void 0 !== Os ? Os : null, Ss = null === us ? null : Ol(Ns, us, Zs, gs), sQ = null === us ? null : Al(us, Zs);
      return (0, GD.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, GD.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, GD.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: hs((0, TD.c)(Ns))
          }), xs && (0, GD.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [hs("Tree Cutter" === Ns ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, GD.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, GD.jsx)(Jw.e, {
                itemName: xs.item,
                amount: 0
              })
            }), (0, GD.jsx)(rw.e, {
              text: xs.name
            })]
          }), null !== ms && (0, GD.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: hs("buildAFactory2Game:machineDigsFixed", {
              perMin: String(ms)
            })
          }), (null === Zs || void 0 === Zs ? void 0 : Zs.field) && (0, GD.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, GD.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, GD.jsx)(Jw.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), hs("buildAFactory2Game:machineField", {
              planted: String(Zs.field[0]),
              ripe: String(Zs.field[1])
            })]
          }), (0, GD.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, GD.jsxs)("div", {
              className: kw()("Baf2MachineColumn", {
                Baf2Burns: Xs
              }),
              children: [null !== rs.inputSlot && (0, GD.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, GD.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: hs(Ml(rs))
                }), ks(rs.inputSlot)]
              }), null !== Ls.fuelSlot && !ds && (0, GD.jsxs)("div", {
                className: kw()("Baf2MachineSlot", {
                  Baf2FuelFed: gs
                }),
                children: [(0, GD.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [gs && (0, GD.jsx)(tw.e, {
                    name: "fire"
                  }), hs("buildAFactory2Game:machineFuel")]
                }), (0, GD.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, GD.jsx)(cl, {
                    running: "running" === us,
                    leftMs: Rs,
                    periodMs: Ps,
                    updateCount: Gs.updateCount
                  }), zs]
                })]
              }), null !== Ls.fuelSlot && ds && (0, GD.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, GD.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: hs("buildAFactory2Game:machineFuel")
                }), (0, GD.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: hs("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": hs("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, GD.jsx)(tw.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, GD.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, GD.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: hs(jl(rs))
              }), (0, GD.jsx)(Nl, {
                running: "running" === us,
                opMs: rs.opMs,
                opLeftMs: ps,
                updateCount: Gs.updateCount
              })]
            }), rs.outputSlots.length > 0 && (0, GD.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, GD.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: hs("buildAFactory2Game:machineOutput")
              }), (0, GD.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: rs.outputSlots.map((ss => (0, GD.jsx)("div", {
                  children: ks(ss)
                }, ss)))
              })]
            }), null !== Is && Es && (0, GD.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, GD.jsx)("div", {
                style: {
                  height: 100 * Is / is + "%"
                }
              })
            })]
          }), Xs && null !== os && (0, GD.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, GD.jsx)(tw.e, {
              name: "arrows-rotate"
            }), hs(wf(rs) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(os)
            })]
          }), (gs || Ws) && (0, GD.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, GD.jsx)(tw.e, {
              name: "fire"
            }), hs(gs ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), Ls.couplable && (0, GD.jsx)(WK, {
            kind: Ns,
            tier: Vs,
            coupled: ds,
            level: ts,
            slot: Ys === Ls.fuelSlot ? zs : null !== Ys ? ks(Ys) : null
          }), null !== Is && !Es && !0 === (null === Zs || void 0 === Zs ? void 0 : Zs.reactorPowered) && (0, GD.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: hs("buildAFactory2Game:machineReactorPowered")
          }), null !== Is && !Es && !0 !== (null === Zs || void 0 === Zs ? void 0 : Zs.reactorPowered) && (0, GD.jsx)(hK, {
            stored: Is,
            cap: is,
            rates: null !== (As = null === Zs || void 0 === Zs ? void 0 : Zs.powerRates) && void 0 !== As ? As : null
          }), (null === Zs || void 0 === Zs ? void 0 : Zs.water) && (0, GD.jsx)(Dl, {
            water: Zs.water,
            at: cs,
            side: Zs.cryo ? "waterIn" : null
          }), (null === Zs || void 0 === Zs ? void 0 : Zs.cryo) && (0, GD.jsx)(Dl, {
            water: Zs.cryo,
            at: cs,
            side: "cryoOut"
          }), null !== Zs && void 0 !== Zs && Zs.inertCoupler ? (0, GD.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: hs("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, TD.f)(hs, Zs.inertCoupler)
            })
          }) : null !== Ss && (0, GD.jsx)("div", {
            className: kw()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== us
            }),
            children: hs(Ss, sQ ? Gl(hs, sQ.input, sQ.short) : void 0)
          })]
        }), (0, GD.jsxs)("div", {
          className: kw()("Baf2MachineSide", {
            Baf2SynthSide: XQ(Ls)
          }),
          children: [XQ(Ls) && (0, GD.jsx)(gK, {
            cs: cs,
            taught: null !== (Ms = null === Zs || void 0 === Zs ? void 0 : Zs.taught) && void 0 !== Ms ? Ms : null
          }, cs.join(",")), Es && (0, GD.jsx)(LK, {
            kind: Ns,
            def: rs,
            cs: cs,
            power: Cs,
            stored: null !== Is && void 0 !== Is ? Is : 0,
            cap: is
          }), bs(Ls) && (0, GD.jsx)(EK, {
            cs: cs,
            input: null !== (ys = null === Zs || void 0 === Zs ? void 0 : Zs.input) && void 0 !== ys ? ys : null,
            drops: null !== (es = null === Zs || void 0 === Zs ? void 0 : Zs.farm) && void 0 !== es ? es : null,
            seconds: String(rs.opMs / 1e3)
          }), !Es && !bs(Ls) && !XQ(Ls) && (0, GD.jsx)(sK, {
            kind: Ns,
            def: rs,
            input: null !== (ns = null === Zs || void 0 === Zs ? void 0 : Zs.input) && void 0 !== ns ? ns : null,
            tier: null !== Vs && void 0 !== Vs ? Vs : 1,
            noSeeds: !0 === (null === Zs || void 0 === Zs ? void 0 : Zs.noSeeds)
          })]
        })]
      })
    }

    function kl(ss, Qs, fs, Ts) {
      var ws;
      const Ds = pQ[ss],
        Ks = [Ds.inputSlot, Ds.fuelSlot, ...null !== (ws = Ds.inputSlots) && void 0 !== ws ? ws : []].filter((ss => null !== ss));
      return {
        render: ws => {
          let {
            cs: Ds,
            renderSlot: Ks
          } = ws;
          return (0, GD.jsx)(xK.Provider, {
            value: Ts,
            children: (0, GD.jsx)(Cl, {
              kind: ss,
              cs: Ds,
              store: Qs,
              power: fs,
              renderSlot: Ks
            })
          })
        },
        quickMoveRange: Ks.length > 0 ? [Math.min(...Ks), Math.max(...Ks) + 1] : [0, 0],
        className: yl(ss)
      }
    }
    const hl = "Assembler";

    function Zl(ss) {
      var Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs;
      let {
        cs: Us,
        store: Hs,
        renderSlot: as
      } = ss;
      const {
        t: Bs
      } = (0, dw.D)(), Os = el(Hs, Us), As = null !== (Qs = null === Os || void 0 === Os ? void 0 : Os.tier) && void 0 !== Qs ? Qs : 1, Ms = null !== (fs = null === Os || void 0 === Os ? void 0 : Os.taught) && void 0 !== fs ? fs : null, ys = SQ(hl, {
        coupled: !1,
        taught: Ms
      }), es = null !== (Ts = ys.bench) && void 0 !== Ts ? Ts : null, ns = null !== (ws = null === Os || void 0 === Os ? void 0 : Os.status) && void 0 !== ws ? ws : null, Ns = null !== (Ds = null === Os || void 0 === Os ? void 0 : Os.power) && void 0 !== Ds ? Ds : null, cs = null !== (Ks = null === Os || void 0 === Os ? void 0 : Os.powerCap) && void 0 !== Ks ? Ks : 4e3;
      return (0, GD.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, GD.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, GD.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Bs((0, TD.c)(hl))
          }), es && (0, GD.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Bs("buildAFactory2Game:benchMakes"), (0, GD.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, GD.jsx)(Jw.e, {
                itemName: es.output,
                amount: 0
              })
            }), (null === Os || void 0 === Os ? void 0 : Os.taughtName) && (0, GD.jsx)(rw.e, {
              text: Os.taughtName
            }), es.outputAmount > 1 && (0, GD.jsxs)("span", {
              children: ["\xd7", es.outputAmount]
            })]
          }), !es && (0, GD.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Bs("buildAFactory2Game:benchTeachHint")
          }), (0, GD.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, GD.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (ls = ys.inputSlots) && void 0 !== ls ? ls : []).map(((ss, Qs) => {
                const fs = null === es || void 0 === es ? void 0 : es.inputs[Qs];
                return (0, GD.jsxs)("div", {
                  className: kw()("Baf2BenchInput", {
                    Spare: !fs
                  }),
                  children: [(0, GD.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [as(ss), fs && (0, GD.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, GD.jsx)(Jw.e, {
                        itemName: fs.item,
                        amount: 0
                      })
                    })]
                  }), (0, GD.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: fs ? `\xd7${fs.amount}` : "\xa0"
                  })]
                }, ss)
              }))
            }), (0, GD.jsx)(Nl, {
              running: "running" === ns,
              opMs: ys.opMs,
              opLeftMs: null !== (Fs = null === Os || void 0 === Os ? void 0 : Os.opLeftMs) && void 0 !== Fs ? Fs : null,
              updateCount: Hs.updateCount
            }), (0, GD.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, GD.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Bs("buildAFactory2Game:machineOutput")
              }), (0, GD.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: ys.outputSlots.map((ss => (0, GD.jsx)("div", {
                  children: as(ss)
                }, ss)))
              })]
            })]
          }), null !== Ns && (0, GD.jsx)(hK, {
            stored: Ns,
            cap: cs,
            rates: null !== (vs = null === Os || void 0 === Os ? void 0 : Os.powerRates) && void 0 !== vs ? vs : null
          }), null !== ns && (0, GD.jsx)("div", {
            className: kw()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== ns
            }),
            children: Bs(Ol(hl, ns, Os, !1))
          }), es && es.inputs.length > 1 && (0, GD.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Bs("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, GD.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, GD.jsx)(fK, {
            taught: Ms,
            tier: As
          }), es && (0, GD.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Bs("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function Ll(ss) {
      var Qs;
      const fs = null !== (Qs = pQ[hl].inputSlots) && void 0 !== Qs ? Qs : [];
      return {
        render: Qs => {
          let {
            cs: fs,
            renderSlot: Ts
          } = Qs;
          return (0, GD.jsx)(Zl, {
            cs: fs,
            store: ss,
            renderSlot: Ts
          })
        },
        quickMoveRange: [Math.min(...fs), Math.max(...fs) + 1],
        className: yl(hl)
      }
    }
    var dl = fs(101),
      tl = fs(1183),
      Jl = fs(3052);
    const rl = 600,
      ul = .5,
      Il = 4,
      pl = 1200,
      xl = 140,
      ql = 100,
      ml = 32,
      il = 16,
      Vl = 100.5,
      El = 90,
      zl = 1.5,
      Yl = 50;

    function gl(ss) {
      switch (uf(ss)) {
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
    const bl = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Wl(ss) {
      const Qs = Math.ceil(60 * ss / ql);
      return {
        fuel: Math.max(ml, Qs),
        waste: Math.max(il, Qs)
      }
    }

    function Xl(ss, Qs, fs) {
      const [Ts, ws, Ds] = [ss - 2, Qs - 2, fs - 2];
      return 2 * (Ts * ws + ws * Ds + Ds * Ts) * xl
    }

    function Rl(ss, Qs, fs) {
      return Math.max(0, ss - 2) * Math.max(0, Qs - 2) * Math.max(0, fs - 2)
    }

    function Pl(ss, Qs) {
      const [fs, Ts, ws] = ss, Ds = fs * Ts * ws, Ks = new Float32Array(Ds);
      let ls = 0,
        Fs = 0,
        vs = 0,
        Us = 0,
        Hs = 0;
      const as = (ss, Ds, Ks) => ss < 0 || ss >= fs || Ds < 0 || Ds >= Ts || Ks < 0 || Ks >= ws ? 0 : Qs[(Ds * ws + Ks) * fs + ss];
      for (let Ms = 0; Ms < Ts; Ms++)
        for (let ss = 0; ss < ws; ss++)
          for (let Ts = 0; Ts < fs; Ts++) {
            const Ds = (Ms * ws + ss) * fs + Ts,
              Bs = Qs[Ds];
            if (1 === Bs) {
              ls++;
              let Qs = 0;
              for (const [fs, ws, Ds] of bl) {
                const Ks = as(Ts + fs, Ms + ws, ss + Ds);
                1 !== Ks && 2 !== Ks || Qs++
              }
              Ks[Ds] = rl * (1 + ul * Math.min(Qs, Il)), Us += Ks[Ds]
            } else if (2 === Bs) Fs++;
            else if (3 === Bs) {
              vs++;
              bl.some((Qs => {
                let [fs, ws, Ds] = Qs;
                return 1 === as(Ts + fs, Ms + ws, ss + Ds)
              })) && (Hs += pl)
            }
          }
      const Bs = Xl(fs + 2, Ts + 2, ws + 2),
        Os = Math.min(Us, Hs, Bs),
        As = ls > 0 ? Us * ql / ls : 0;
      return {
        rods: ls,
        graphite: Fs,
        channels: vs,
        fuelHeat: Us,
        cooling: Hs,
        size: Bs,
        max: Os,
        vol: Ds,
        powerPerUnit: As,
        pelletsPerMin: As > 0 ? Os / As * 60 : 0,
        waterPerS: Os * sQ.n,
        rodHeat: Ks
      }
    }
    const ol = 0,
      Sl = 1,
      sF = 6,
      QF = 7,
      fF = 8;

    function TF(ss, Qs) {
      const [fs, Ts, ws] = ss, Ds = new Uint8Array(fs * Ts * ws), Ks = (ss, Ds, Ks) => ss < 0 || ss >= fs || Ds < 0 || Ds >= Ts || Ks < 0 || Ks >= ws ? 0 : Qs[(Ds * ws + Ks) * fs + ss];
      for (let ls = 0; ls < Ts; ls++)
        for (let ss = 0; ss < ws; ss++)
          for (let Ts = 0; Ts < fs; Ts++) {
            const Fs = (ls * ws + ss) * fs + Ts,
              vs = Qs[Fs];
            if (1 === vs) {
              let Qs = 0;
              for (const [fs, ws, Ds] of bl) {
                const Fs = Ks(Ts + fs, ls + ws, ss + Ds);
                Qs += 1 === Fs || 2 === Fs ? 1 : 0
              }
              Ds[Fs] = Sl + Math.min(Qs, Il)
            } else if (3 === vs) {
              const Qs = bl.some((Qs => {
                let [fs, ws, Ds] = Qs;
                return 1 === Ks(Ts + fs, ls + ws, ss + Ds)
              }));
              Ds[Fs] = Qs ? sF : QF
            } else 2 === vs && (Ds[Fs] = fF)
          }
      return Ds
    }

    function wF(ss) {
      return ss.fuelHeat <= ss.cooling && ss.fuelHeat <= ss.size ? "fuel" : ss.cooling <= ss.size ? "cooling" : "size"
    }
    const DF = El;

    function KF(ss, Qs, fs) {
      return Math.round(ss * Qs * fs * 25e3 * (1 + .25 * (Math.min(ss, Qs, fs) - 2)))
    }

    function lF(ss) {
      return Math.max(0, Math.min(sQ.c, ss))
    }

    function FF(ss, Qs, fs) {
      const Ts = Qs * lF(fs);
      return ss <= 0 ? 0 : Ts > 0 ? Math.min(200, 100 * ss / Ts) : 200
    }

    function vF(ss, Qs) {
      const fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? zl : 1;
      return Math.min(ss.fuelHeat * fs, ss.cooling * lF(Qs), ss.size * fs)
    }

    function UF(ss) {
      return 2 + ss / 10
    }
    const HF = "buildAFactory2Game:";

    function aF(ss) {
      var Qs;
      return null !== (Qs = ss.baf2RxMood) && void 0 !== Qs ? Qs : function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const fs = [
          ["calm", 50],
          ["warm", DF],
          ["hot", Vl]
        ];
        for (const [Ts, ws] of fs)
          if (ss < ws + (Ts === Qs ? 3 : 0)) return Ts;
        return "alarm"
      }(ss.baf2RxHeat)
    }
    const BF = 120;

    function OF(ss) {
      const Qs = ss.baf2RxState;
      if ("running" === Qs && ss.baf2RxHeat > Vl) return {
        label: `${HF}rxState_tooHot`,
        tone: "bad",
        fix: `${HF}rxFix_tooHot`
      };
      switch (Qs) {
        case "running":
          return {
            label: `${HF}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${HF}rxState_idle`, tone: "off", fix: `${HF}rxFix_idle`
          };
        case "scram":
          return {
            label: `${HF}rxState_scram`, tone: "off", fix: ss.baf2RxHeat < Yl ? `${HF}rxFix_scramCool` : `${HF}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${HF}rxState_${Qs}`, tone: "off", fix: `${HF}rxFix_${Qs}`
          };
        case "melted":
          return {
            label: `${HF}rxState_melted`, tone: "bad", fix: `${HF}rxFix_melted`
          };
        default:
          return {
            label: `${HF}rxState_${Qs}`, tone: "warn", fix: `${HF}rxFix_${Qs}`
          }
      }
    }

    function AF(ss) {
      const [Qs, fs, Ts] = ss.baf2RxStats;
      return {
        fuelHeat: Qs,
        cooling: fs * (ss.baf2RxCryo ? Math.max(1, lF(ss.baf2RxWater / 100)) : 1),
        size: Ts
      }
    }

    function MF(ss) {
      var Qs;
      const fs = "idle" === ss.baf2RxState || "running" === ss.baf2RxState && ss.baf2RxHeat <= Vl || "scram" === ss.baf2RxState && ss.baf2RxHeat < Yl;
      if (0 === (ss.baf2RxFlags & GQ) || !ss.baf2RxFormed || !fs) return null;
      const {
        fuelHeat: Ts,
        cooling: ws,
        size: Ds
      } = AF(ss), Ks = Math.min(Ts, ws, Ds), ls = wF({
        fuelHeat: Ts,
        cooling: ws,
        size: Ds
      }), Fs = "cooling" === ls && !0 === ss.baf2RxCryoOpen && !ss.baf2RxCryo, vs = null !== (Qs = ss.baf2RxCells) && void 0 !== Qs ? Qs : "", Us = ("fuel" === ls || "cooling" === ls && !0 === ss.baf2RxCryo) && vs.length > 0 && !vs.includes(String(0)), Hs = Fs ? "Cryo" : "scram" === ss.baf2RxState ? "Off" : "";
      return Ks < 12e3 ? {
        key: `${HF}rxGrow_${Us?"full":ls}${Hs}`,
        amount: Ks
      } : null
    }

    function yF(ss, Qs) {
      return ss[0] === Qs[0] && ss[1] === Qs[1] && ss[2] === Qs[2]
    }

    function eF(ss) {
      return [...ss].sort(((ss, Qs) => Number(Qs[2] < Qs[1]) - Number(ss[2] < ss[1])))
    }

    function nF(ss, Qs) {
      return Qs.some((Qs => {
        let [fs, Ts] = Qs;
        return !(Ts <= 0) && ["edge", "cap", "wall", "inside"].some((Qs => fs === vT(ss, Qs)))
      }))
    }

    function NF(ss, Qs, fs) {
      const Ts = ss.baf2RxFuel - ss.baf2RxPu > 0 ? fs : 0;
      return {
        full: ss.baf2RxWaste > Qs - 3,
        fullInS: Ts > 0 ? Math.max(0, Qs - ss.baf2RxWaste) / Ts : null
      }
    }
    const cF = {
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

    function GF(ss) {
      return jF[ss]
    }
    const jF = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function CF(ss) {
      let [Qs, fs, Ts] = ss;
      return Math.ceil(Xl(Qs, fs, Ts) * sQ.n)
    }

    function kF(ss, Qs) {
      return "battery" === ss ? Qs[0] * Qs[1] * Qs[2] : function(ss) {
        let [Qs, fs, Ts] = ss;
        return Qs * fs * Ts - Math.max(0, Qs - 2) * Math.max(0, fs - 2) * Math.max(0, Ts - 2)
      }(Qs) - 1
    }

    function hF(ss) {
      const Qs = Math.max(0, ss);
      if (Qs < 10) return String(Math.round(10 * Qs) / 10);
      if (Qs < 1e4) return Math.round(Qs).toLocaleString("en-US");
      if (Qs < 1e6) return `${Qs<1e5?(Math.floor(Qs/100)/10).toFixed(1):Math.floor(Qs/1e3)}k`;
      const fs = Qs / 1e6;
      return `${fs<10?(Math.floor(100*fs)/100).toFixed(2):fs<100?(Math.floor(10*fs)/10).toFixed(1):Math.floor(fs)}M`
    }

    function ZF(ss) {
      return ss <= 0 ? "0" : ss >= 10 ? String(Math.round(ss)) : ss.toFixed(ss >= 1 ? 1 : 2)
    }

    function LF(ss) {
      const Qs = fT(ss, 0),
        fs = fT(ss, of(ss) - 1);
      return {
        lo: [Math.min(Qs[0], fs[0]), Math.min(Qs[1], fs[1]), Math.min(Qs[2], fs[2])],
        hi: [Math.max(Qs[0], fs[0]) + 1, Math.max(Qs[1], fs[1]) + 1, Math.max(Qs[2], fs[2]) + 1]
      }
    }

    function dF(ss, Qs, fs) {
      const Ts = [Qs[0] - ss[0], Qs[1] - ss[1], Qs[2] - ss[2]],
        ws = [(ss[0] + Qs[0]) / 2, (ss[1] + Qs[1]) / 2, (ss[2] + Qs[2]) / 2],
        Ds = [];
      for (let Ks = 0; Ks < 3; Ks++) {
        const ls = (Ks + 1) % 3,
          Fs = (Ks + 2) % 3;
        for (const vs of [ss[ls], Qs[ls]])
          for (const Us of [ss[Fs], Qs[Fs]]) {
            const ss = [0, 0, 0],
              Qs = [fs, fs, fs];
            ss[Ks] = ws[Ks], Qs[Ks] = Ts[Ks] + fs, ss[ls] = vs, ss[Fs] = Us, Ds.push([ss, Qs])
          }
      }
      return Ds
    }
    const tF = "buildAFactory2Game:",
      JF = [`${tF}colNorth`, `${tF}colEast`, `${tF}colSouth`, `${tF}colWest`];

    function rF(ss, Qs) {
      const [fs, Ts, ws] = ss.baf2ColAt;
      return `baf2col ${fs} ${Ts} ${ws} ${Qs}`
    }

    function uF(ss) {
      return function(ss) {
        if (!Number.isFinite(ss)) return "";
        const Qs = Math.max(1, Math.round(ss));
        if (Qs < 60) return `${Qs}s`;
        const fs = Qs % 60;
        return 0 === fs ? Qs / 60 + "m" : `${Math.floor(Qs/60)}m ${fs}s`
      }(function(ss) {
        const Qs = UT.FOCUS_BY_LASERS[Math.max(0, Math.min(4, ss))];
        return Qs > 0 ? UT.NOVA_FOCUS / Qs : 1 / 0
      }(ss))
    }

    function IF(ss) {
      const Qs = Math.abs(Math.round(ss));
      return Qs < 1e3 ? Math.round(ss).toLocaleString("en-US") : Qs < 1e6 ? `${Qs<1e5?(ss/1e3).toFixed(1).replace(/\.0$/,""):Math.round(ss/1e3)}k` : `${(ss/1e6).toFixed(Qs<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function pF(ss, Qs, fs) {
      if (MT(Qs) >= 0) {
        const Qs = function(ss, Qs) {
          return ss.find((ss => {
            let {
              focus: fs
            } = ss;
            return fs[0] === Qs[0] && fs[2] === Qs[2] && (Qs[1] === fs[1] || Qs[1] === fs[1] - 1)
          }))
        }(ss, fs);
        if (!Qs) return null;
        const ws = function(ss) {
          let Qs = 0,
            fs = 0;
          for (let Ts = 0; Ts < 4; Ts++) Qs += ss.laser[Ts] ? 1 : 0, fs += ss.live[Ts] ? 1 : 0;
          return {
            lasers: Qs,
            live: fs,
            focusPerS: UT.FOCUS_BY_LASERS[fs],
            drawPerS: UT.LASER_DRAW * fs
          }
        }({
          laser: Qs.lasers,
          live: Qs.live
        });
        if (0 === ws.lasers || "noLasers" === Qs.state) return {
          key: `${tF}lookColNoLasers`
        };
        if (0 === ws.live) return {
          key: `${tF}lookColOff_blocked`
        };
        if (!(Qs.on && ws.live > 0) && ("running" !== (Ts = Qs.state) && "slowed" !== Ts)) return {
          key: `${tF}lookColOff_${Qs.state}`
        };
        if (ws.live < ws.lasers) return {
          key: `${tF}lookColLasersSome`,
          params: {
            lasers: String(ws.lasers),
            live: String(ws.live)
          }
        };
        const Ds = Qs.open.filter(Boolean).length;
        return Ds < 4 ? {
          key: `${tF}lookColLasersSpots`,
          params: {
            live: String(ws.live),
            spots: String(Ds),
            time: uF(ws.live)
          }
        } : {
          key: `${tF}lookColLasers`,
          params: {
            live: String(ws.live),
            time: uF(ws.live)
          }
        }
      }
      var Ts;
      if (!yT(Qs)) return null;
      const ws = function(ss, Qs) {
        for (const fs of ss) {
          const ss = cT(fs.focus, [Qs[0], Qs[1], Qs[2]]);
          if (ss && ss.NF === UT.LASER_D && fs.lasers[ss.dir]) return {
            entry: fs,
            dir: ss.dir
          }
        }
        return null
      }(ss, fs);
      if (!ws) return {
        key: `${tF}lookLaserNoCollider`
      };
      const {
        entry: Ds,
        dir: Ks
      } = ws;
      return Ds.open[Ks] ? Ds.live[Ks] ? {
        key: Ds.on ? `${tF}lookLaserFiring` : `${tF}lookLaserReady`
      } : {
        key: `${tF}lookLaserBlocked`
      } : {
        key: `${tF}lookLaserClosed`
      }
    }

    function xF(ss, Qs) {
      const fs = [];
      for (let Ts = 1; Ts < UT.LASER_D; Ts++) ss & 1 << Qs * (UT.LASER_D - 1) + Ts - 1 && fs.push(Ts);
      return fs
    }
    const qF = {
      firing: `${tF}colSlotFiring`,
      ready: `${tF}colSlotReady`,
      blocked: `${tF}colSlotBlocked`,
      empty: `${tF}colSlotEmpty`,
      closed: `${tF}colSlotClosed`
    };

    function mF(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Ds = lw(ss),
        Ks = lw(Qs),
        ls = lw(fs),
        Fs = ls.filter(Boolean).length,
        vs = Ds.filter(Boolean).length,
        Us = [0, 1, 2, 3].map((ss => Ks[ss] ? Ds[ss] ? ls[ss] ? Ts ? "firing" : "ready" : "blocked" : (ss => xF(ws, ss).length > 0)(ss) ? "blocked" : "empty" : "closed")),
        Hs = Us.indexOf("blocked"),
        as = Hs < 0 && vs > 0 ? Us.indexOf("empty") : -1;
      return Us.map(((ss, Qs) => {
        const fs = Qs === Hs ? {
          key: `${tF}colSlotClear`
        } : Qs === as ? {
          key: `${tF}colSlotAdd`,
          params: {
            time: uF(Math.min(4, Fs + 1))
          }
        } : null;
        return {
          dir: Qs,
          tone: ss,
          title: {
            key: "blocked" !== ss || Ds[Qs] ? qF[ss] : `${tF}colSlotGap`,
            keys: {
              dir: JF[Qs]
            }
          },
          hint: fs
        }
      }))
    }

    function iF(ss) {
      var Qs;
      return "noPower" === ss.baf2ColState && ss.baf2ColRxState ? OF({
        baf2RxState: ss.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (Qs = ss.baf2ColRxHeat) && void 0 !== Qs ? Qs : 0
      }) : null
    }

    function VF(ss) {
      const Qs = lw(ss.baf2ColSpots).filter(Boolean).length,
        fs = lw(ss.baf2ColLive);
      let Ts = 0,
        ws = 0;
      return lw(ss.baf2ColLasers).forEach(((ss, Qs) => {
        ss && (Ts++, ws += fs[Qs] ? 0 : 1)
      })), ws > 0 ? {
        key: `${tF}colSubSome`,
        params: {
          blocked: String(ws),
          lasers: String(Ts)
        }
      } : Qs < 4 ? {
        key: `${tF}colSubSpots`,
        params: {
          lasers: String(Ts),
          spots: String(Qs)
        }
      } : {
        key: `${tF}colSub`,
        params: {
          lasers: String(Ts)
        }
      }
    }

    function EF(ss) {
      const Qs = iF(ss);
      if ("idle" === ss.baf2ColRxState && Qs) return {
        key: `${tF}colState_noPowerIdle`
      };
      if (Qs) return {
        key: `${tF}colState_noPowerReactor`,
        keys: {
          state: Qs.label
        }
      };
      if ("noInput" !== ss.baf2ColState) return {
        key: `${tF}colState_${ss.baf2ColState}`
      };
      const fs = String(Math.max(0, UT.NOVA_SA - ss.baf2ColSa)),
        Ts = String(Math.max(0, UT.NOVA_GD - ss.baf2ColGd));
      return "0" !== fs && "0" !== Ts ? {
        key: `${tF}colState_noInput`,
        params: {
          sa: fs,
          gd: Ts
        }
      } : "0" !== fs ? {
        key: `${tF}colState_noStarAlloy`,
        params: {
          sa: fs
        }
      } : "0" !== Ts ? {
        key: `${tF}colState_noGlowDust`,
        params: {
          gd: Ts
        }
      } : {
        key: `${tF}colState_running`
      }
    }

    function zF(ss) {
      return ss.baf2ColP < 0 ? `${tF}colNext` : function(ss) {
        const Qs = ss.baf2ColState;
        return ss.baf2ColP >= 0 && ("blocked" === Qs || "noLasers" === Qs || "noPower" === Qs)
      }(ss) ? `${tF}colStalled` : null === YF(ss) ? `${tF}colMaking` : `${tF}colNovaIn`
    }

    function YF(ss) {
      if (ss.baf2ColP < 0 || ss.baf2ColWant <= 0) return null;
      const Qs = ss.baf2ColFocusPerS * Math.min(1, ss.baf2ColDraw / ss.baf2ColWant);
      return Qs > 0 ? Math.max(0, UT.NOVA_FOCUS - ss.baf2ColP) / Qs : null
    }

    function gF(ss, Qs) {
      const fs = [];
      for (let Ts = 1; Ts <= 3; Ts++) {
        const ws = [ss[0], ss[1] - Ts, ss[2]];
        if (!Qs(ws)) return fs;
        fs.push(ws)
      }
      return []
    }

    function bF(ss, Qs) {
      const fs = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let Ts = 0; Ts < 4; Ts++) {
        const ws = Ts,
          Ds = NT(ss.focus, ws, UT.LASER_D);
        if (ss.lasers[Ts] || !ss.open[Ts] || !Qs(Ds)) continue;
        const Ks = [];
        for (let fs = 1; fs < UT.LASER_D; fs++) {
          const Ts = NT(ss.focus, ws, fs);
          Qs(Ts) || Ks.push(Ts)
        }
        fs.supports.push(...gF(Ds, Qs)), 0 === Ks.length ? fs.free.push(Ds) : (fs.blocked.push(Ds), fs.gaps.push(...Ks))
      }
      return fs
    }
    const WF = UT.LASER_D - .25,
      XF = 4,
      RF = 2,
      PF = 16;
    const oF = {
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
        blendMode: Jl.g.Standard,
        soft: !0
      },
      SF = {
        green: oF,
        pink: {
          ...oF,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function sv(ss, Qs) {
      const fs = {
        ...Qs.params
      };
      for (const [ws, Ds] of Object.entries(null !== (Ts = Qs.keys) && void 0 !== Ts ? Ts : {})) {
        var Ts;
        fs[ws] = ss(Ds)
      }
      return fs
    }
    const Qv = "buildAFactory2Game:",
      fv = 2 * UT.LASER_D + 1,
      Tv = UT.LASER_D;

    function wv(ss) {
      return ss(`${Qv}colFocusTip`, {
        need: IF(UT.NOVA_FOCUS)
      })
    }

    function Dv(ss, Qs) {
      return ss(Qs.key, sv(ss, Qs))
    }

    function Kv(ss) {
      const Qs = ss.getStatus();
      return {
        status: Qs,
        entry: Qs ? ss.entryAtRoot(Qs.baf2ColAt) : void 0
      }
    }

    function lv(ss, Qs) {
      return {
        left: 100 * (Tv + ss) / fv + "%",
        top: 100 * (Tv + Qs) / fv + "%"
      }
    }

    function Fv(ss) {
      let {
        status: Qs,
        entry: fs
      } = ss;
      const Ts = lw(Qs.baf2ColLasers),
        ws = lw(Qs.baf2ColSpots),
        Ds = lw(Qs.baf2ColLive),
        Ks = !0 === (null === fs || void 0 === fs ? void 0 : fs.on),
        ls = UT.LASER_D,
        Fs = [];
      for (let Bs = 0; Bs < 4; Bs++) {
        const [ss, , Qs] = nT[Bs];
        if (Ds[Bs]) {
          const fs = 100 * (ls - 1) / fv,
            Ts = ss + Qs > 0 ? 100 * (Tv + 1) / fv : 100 * (Tv - (ls - 1)) / fv,
            ws = 100 * (Tv + .35) / fv,
            Ds = 30 / fv,
            vs = 0 !== ss ? {
              left: `${Ts}%`,
              width: `${fs}%`,
              top: `${ws}%`,
              height: `${Ds}%`
            } : {
              top: `${Ts}%`,
              height: `${fs}%`,
              left: `${ws}%`,
              width: `${Ds}%`
            };
          Fs.push((0, GD.jsx)("i", {
            className: kw()("Baf2ColDiagramBeam", {
              Off: !Ks
            }),
            style: vs
          }, `beam${Bs}`))
        }
        const fs = Ts[Bs] ? "Baf2ColDiagramLaser" : ws[Bs] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        Fs.push((0, GD.jsx)("i", {
          className: fs,
          style: lv(ss * ls, Qs * ls)
        }, `spot${Bs}`))
      }
      for (let Bs = 0; Bs < 4; Bs++) {
        if (Ts[Bs] || !ws[Bs]) continue;
        const [ss, , fs] = nT[Bs];
        for (const Ts of xF(null !== (vs = Qs.baf2ColGaps) && void 0 !== vs ? vs : 0, Bs)) {
          var vs;
          Fs.push((0, GD.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: lv(ss * Ts, fs * Ts)
          }, `gap${Bs},${Ts}`))
        }
      }
      for (const [Bs, , Os] of null !== (Us = null === fs || void 0 === fs ? void 0 : fs.blockers) && void 0 !== Us ? Us : []) {
        var Us, Hs, as;
        const ss = Bs - (null !== (Hs = null === fs || void 0 === fs ? void 0 : fs.focus[0]) && void 0 !== Hs ? Hs : 0),
          Qs = Os - (null !== (as = null === fs || void 0 === fs ? void 0 : fs.focus[2]) && void 0 !== as ? as : 0);
        Fs.push((0, GD.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: lv(ss, Qs)
        }, `block${ss},${Qs}`))
      }
      return (0, GD.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [Fs, (0, GD.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function vv(ss) {
      let {
        status: Qs
      } = ss;
      const {
        t: fs
      } = (0, dw.D)(), Ts = lw(Qs.baf2ColLive).filter(Boolean).length;
      return (0, GD.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, GD.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: wv(fs),
          children: fs(`${Qv}colLadder`)
        }), (0, GD.jsx)("ul", {
          children: [1, 2, 3, 4].map((ss => (0, GD.jsx)("li", {
            className: kw()({
              On: ss === Ts
            }),
            children: fs(`${Qv}colLadderChip`, {
              lasers: String(ss),
              time: uF(ss)
            })
          }, ss)))
        })]
      })
    }

    function Uv(ss) {
      let {
        item: Qs,
        Vl: fs,
        need: Ts,
        cap: ws
      } = ss;
      const {
        t: Ds
      } = (0, dw.D)(), Ks = Math.min(fs, Ts);
      return (0, GD.jsxs)("li", {
        className: kw()("Baf2ColTile", {
          Short: fs < Ts
        }),
        children: [(0, GD.jsx)(Hv, {
          item: Qs
        }), (0, GD.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Ds(`${Qv}colOutOf`, {
            amount: String(Ks),
            cap: String(Ts)
          })
        }), (0, GD.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, GD.jsx)("i", {
            style: {
              width: 100 * Ks / Ts + "%"
            }
          })
        }), fs > Ts && (0, GD.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Ds(`${Qv}colIntakeHeld`, {
            amount: String(fs),
            cap: String(ws)
          })
        })]
      })
    }

    function Hv(ss) {
      let {
        item: Qs
      } = ss;
      const {
        t: fs
      } = (0, dw.D)();
      return (0, GD.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, GD.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, GD.jsx)(Jw.e, {
            itemName: Qs,
            amount: 0
          })
        }), (0, GD.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, TD.f)(fs, Qs)
        })]
      })
    }

    function av(ss) {
      switch (ss.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function Bv(ss) {
      var Qs, fs, ws;
      let {
        store: Ds,
        close: Ks
      } = ss;
      const {
        t: ls
      } = (0, dw.D)(), Fs = qK(), {
        status: vs,
        entry: Us
      } = function(ss) {
        const [Qs, fs] = (0, Ts.useState)((() => Kv(ss)));
        return (0, Ts.useEffect)((() => (fs(Kv(ss)), ss.subscribe((() => {
          fs(Kv(ss))
        })))), [ss]), Qs
      }(Ds), [Hs, as] = (0, Ts.useState)(null), Bs = null === vs || void 0 === vs ? void 0 : vs.baf2ColHold;
      (0, Ts.useEffect)((() => {
        as(null)
      }), [Bs]);
      const Os = (0, Ts.useRef)({
          p: -1,
          n: 0
        }),
        As = null !== (Qs = null === vs || void 0 === vs ? void 0 : vs.baf2ColP) && void 0 !== Qs ? Qs : -1;
      As < Os.current.p && Os.current.n++, Os.current.p = As;
      const Ms = (0, Ts.useRef)(null),
        [ys] = (0, Ts.useState)((() => {
          return (ss = Ds.heldAtOpen()) === BT || ss === OT ? {
            key: `${tF}colBeltItIn`,
            item: ss
          } : null;
          var ss
        }));
      if (!vs) return null;
      const es = vs.baf2ColMember,
        ns = vs.baf2ColP >= 0,
        Ns = function(ss, Qs) {
          if (ss.baf2ColP >= 0 && ss.baf2ColDraw > 0) {
            const Qs = ss.baf2ColWant > 0 ? Math.min(1, ss.baf2ColDraw / ss.baf2ColWant) : 0;
            return {
              focus: ss.baf2ColFocusPerS * Qs,
              draw: ss.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === ss.baf2ColState && Qs && Qs.draw > 0 ? {
            ...Qs,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(vs, Ms.current);
      Ms.current = Ns.draw > 0 ? Ns : null;
      const cs = "slowed" === vs.baf2ColState || "noPower" === vs.baf2ColState,
        Gs = YF(vs),
        Cs = null !== Hs && void 0 !== Hs ? Hs : vs.baf2ColHold,
        ks = function(ss) {
          var Qs, fs;
          return "idle" === ss.baf2ColRxState ? null : null !== (Qs = null === (fs = iF(ss)) || void 0 === fs ? void 0 : fs.fix) && void 0 !== Qs ? Qs : null
        }(vs),
        hs = null === ks && null === ys ? function(ss) {
          var Qs;
          const fs = ss.baf2ColSentTo;
          if (!fs) return null;
          const Ts = null !== (Qs = ss.baf2ColSentHeld) && void 0 !== Qs ? Qs : null;
          return {
            key: null === Ts ? `${tF}colNovaSentToMachine` : `${tF}colNovaSentTo`,
            target: fs,
            Vl: Ts
          }
        }(vs) : null,
        Zs = ns ? ls(`${Qv}colFocusOf`, {
          focus: IF(vs.baf2ColP),
          need: IF(UT.NOVA_FOCUS)
        }) : null;
      return (0, GD.jsx)(eK.d, {
        close: Ks,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, GD.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, GD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, GD.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, GD.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, GD.jsx)(Jw.e, {
                  itemName: HT,
                  amount: 0
                })
              }), (0, GD.jsxs)("div", {
                children: [(0, GD.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, TD.f)(ls, HT)
                }), (0, GD.jsx)("p", {
                  children: Dv(ls, VF(vs))
                })]
              })]
            }), (0, GD.jsx)(nK.l, {
              onClick: Ks
            })]
          }), (0, GD.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, GD.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, GD.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, GD.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: ls(zF(vs), {
                    time: null === Gs ? "" : ND(ls, Gs)
                  })
                }), (0, GD.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, GD.jsx)("i", {
                    style: {
                      width: (ns ? 100 * vs.baf2ColP / UT.NOVA_FOCUS : 0) + "%"
                    }
                  }, Os.current.n)
                }), (0, GD.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, GD.jsxs)("span", {
                    title: wv(ls),
                    children: [(0, GD.jsx)("b", {
                      children: IF(Ns.focus)
                    }), " ", ls(`${Qv}colFocusPerS`)]
                  }), (0, GD.jsxs)("span", {
                    className: kw()("Baf2ColDraw", {
                      Short: cs
                    }),
                    children: [(0, GD.jsx)(tw.e, {
                      name: "bolt"
                    }), cs ? ls(`${Qv}colDrawOf`, {
                      draw: IF(vs.baf2ColDraw),
                      want: IF(vs.baf2ColWant)
                    }) : ls(`${Qv}colPowerPerS`, {
                      rate: IF(Ns.draw)
                    })]
                  }), null !== Zs && (0, GD.jsx)("span", {
                    className: "Soft",
                    children: Zs
                  })]
                })]
              }), (0, GD.jsx)("p", {
                className: kw()("Baf2ColState", av(vs)),
                children: Dv(ls, EF(vs))
              }), null !== ks && (0, GD.jsx)("p", {
                className: "Baf2ColStateFix",
                children: ls(ks)
              }), null === ks && null !== ys && (0, GD.jsx)("p", {
                className: "Baf2ColStateFix",
                children: ls(ys.key, {
                  item: (0, TD.f)(ls, ys.item)
                })
              }), hs && (0, GD.jsx)("p", {
                className: "Baf2ColStateFix",
                children: ls(hs.key, {
                  target: (0, TD.f)(ls, hs.target),
                  amount: String(null !== (fs = hs.Vl) && void 0 !== fs ? fs : 0)
                })
              }), (0, GD.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, GD.jsx)(Uv, {
                  item: BT,
                  Vl: vs.baf2ColSa,
                  need: UT.NOVA_SA,
                  cap: UT.SA_CAP
                }), (0, GD.jsx)(Uv, {
                  item: OT,
                  Vl: vs.baf2ColGd,
                  need: UT.NOVA_GD,
                  cap: UT.GD_CAP
                }), (0, GD.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, GD.jsx)(Hv, {
                    item: "Nova Matter"
                  }), (0, GD.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: ls(`${Qv}colNovaHeld`, {
                      amount: String(vs.baf2ColOut),
                      cap: String(UT.OUT_CAP)
                    })
                  }), es && (0, GD.jsx)(nK.o, {
                    className: "Baf2ColTake",
                    disabled: 0 === vs.baf2ColOut,
                    onClick: () => {
                      Fs.send(rF(vs, "take"))
                    },
                    children: ls(`${Qv}colTake`)
                  })]
                })]
              }), es && (0, GD.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": Cs,
                className: kw()("Baf2ColHold", {
                  On: Cs
                }),
                onClick: ss => {
                  ss.detail > 0 && ss.currentTarget.blur(), as(!Cs), Fs.send(rF(vs, "hold " + (Cs ? 0 : 1)))
                },
                children: [(0, GD.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, GD.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, GD.jsx)("b", {
                    children: ls(`${Qv}colHold`)
                  }), (0, GD.jsx)("span", {
                    children: ls(`${Qv}colHoldNote`)
                  })]
                })]
              })]
            }), (0, GD.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, GD.jsx)(Fv, {
                status: vs,
                entry: Us
              }), (0, GD.jsx)("ul", {
                className: "Baf2ColSlots",
                children: mF(vs.baf2ColLasers, vs.baf2ColSpots, vs.baf2ColLive, Ns.beamsOn, null !== (ws = vs.baf2ColGaps) && void 0 !== ws ? ws : 0).map((ss => (0, GD.jsxs)("li", {
                  className: ss.tone,
                  children: [(0, GD.jsx)("b", {
                    children: Dv(ls, ss.title)
                  }), null !== ss.hint && (0, GD.jsx)("span", {
                    children: Dv(ls, ss.hint)
                  })]
                }, ss.dir)))
              }), (0, GD.jsx)(vv, {
                status: vs
              })]
            })]
          })]
        })
      })
    }
    const Ov = "buildAFactory2Game:",
      Av = 36e5,
      Mv = 864e5;

    function yv(ss, Qs, fs) {
      return Math.max(0, Math.ceil((ss + Qs - Math.max(fs, ss)) / 1e3))
    }

    function ev(ss) {
      return ss.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function nv(ss) {
      return "Homestead" === ss
    }

    function Nv(ss) {
      return function(ss) {
        let Qs = 0;
        for (const fs of ss) {
          const ss = /^Island ([1-9]\d{0,5})$/.exec(fs);
          ss && (Qs = Math.max(Qs, Number(ss[1])))
        }
        return `Island ${Qs+1}`
      }(ss.map((ss => ss.baf2IslandName)))
    }

    function cv(ss, Qs) {
      return function(ss) {
        return `${Ov}islandsBlocked${ss[0].toUpperCase()}${ss.slice(1)}`
      }("degraded" === ss && 0 === Qs ? "stuck" : ss)
    }

    function Gv(ss) {
      return ss.filter((ss => {
        var Qs;
        return !ss.baf2IslandActive && void 0 === ss.baf2IslandUnreadable && void 0 === (null === (Qs = ss.baf2IslandCoop) || void 0 === Qs ? void 0 : Qs.baf2CoopState)
      })).length
    }

    function jv(ss) {
      return "coopMoving" === ss || "coopUnreachable" === ss
    }

    function Cv(ss, Qs) {
      const fs = Qs > 0;
      return {
        change: null === ss && !fs,
        switch: (null === ss || "degraded" === ss || jv(ss)) && !fs,
        rename: "loading" !== ss && "degraded" !== ss && "stuck" !== ss
      }
    }

    function kv(ss, Qs) {
      return void 0 === ss || "corrupt" === ss && Qs
    }
    const hv = tK;

    function Zv(ss, Qs, fs) {
      if (null !== ss && void 0 !== ss && ss.untilGone) {
        var Ts;
        return !("dismiss" === ss.untilGone && void 0 === (null === (Ts = Qs.baf2IslandCoop) || void 0 === Ts ? void 0 : Ts.baf2CoopState)) && fs - ss.atMs < 32500
      }
      return void 0 !== ss && fs - ss.atMs < hv && Qs.baf2IslandName === ss.from
    }
    const Lv = tK;

    function dv(ss) {
      return "core" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.core : "islands" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.backToCore : void 0
    }

    function tv(ss) {
      return `\0${ss}\0`
    }

    function Jv(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Ts = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Ds of Object.keys(fs)) Ts[Ds] = tv(Ds);
      let ws = Object.keys(Ts).length > 0 ? ss(Qs, Ts) : ss(Qs);
      for (const [Ds, Ks] of Object.entries(fs)) ws = ws.split(tv(Ds)).join(Ks);
      return ws
    }

    function rv(ss, Qs) {
      return ss ? Qs ? "enabled" : "disabled" : "hidden"
    }
    const uv = {
      removed: `${Ov}islandsCoopRemoved`,
      deleted: `${Ov}islandsCoopDeleted`,
      notReady: `${Ov}islandsCoopNotReady`,
      gone: `${Ov}islandsCoopGone`
    };

    function Iv(ss) {
      var Qs;
      return "member" !== (null === (Qs = ss.baf2IslandCoop) || void 0 === Qs ? void 0 : Qs.baf2CoopRole) && "newer" !== ss.baf2IslandUnreadable
    }

    function pv(ss, Qs, fs, Ts, ws, Ds) {
      const Ks = ss.baf2IslandActive,
        ls = ss.baf2IslandUnreadable,
        Fs = ss.baf2IslandCoop,
        vs = function(ss, Qs, fs) {
          return {
            switch: ss.switch && void 0 === Qs,
            delete: ss.change && kv(Qs, fs)
          }
        }(Qs, ls, Ts),
        Us = Ks && void 0 !== Fs && void 0 === Fs.baf2CoopState && "coopUnreachable" === Ds,
        Hs = {
          switch: rv((!Ks || Us) && void 0 === ls, Us || vs.switch),
          switchLabel: Us ? "tryAgain" : "switch",
          rename: rv(!0, Qs.rename),
          delete: rv(!Ks, vs.delete),
          deleteWaits: !Ks && kv(ls, Ts),
          people: rv(void 0 !== ss.baf2IslandInvitable || ws && Ks && void 0 === ls && void 0 === Fs, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        as = !Ks && vs.delete;
      if (void 0 === Fs) return fs ? {
        ...Hs,
        delete: rv(!Ks, !1),
        deleteWaits: !1,
        note: as ? {
          key: `${Ov}islandsCoopKeepOwn`
        } : null
      } : Hs;
      const Bs = Fs.baf2CoopState,
        Os = Fs.baf2CoopMembers.length > 1,
        As = {
          ...Hs,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Bs && "member" === Fs.baf2CoopRole) return {
        ...As,
        dismiss: rv(!0, Qs.rename),
        note: {
          key: uv[Bs],
          names: {
            owner: Fs.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Bs) {
        let ss = {
          key: `${Ov}islandsCoopOwnLost`
        };
        return as && Os ? ss = {
          key: `${Ov}islandsCoopDeleteMembers`
        } : as && fs && (ss = {
          key: `${Ov}islandsCoopKeepOwn`
        }), {
          ...As,
          delete: rv(!Ks, vs.delete && !Os && !fs),
          deleteWaits: Hs.deleteWaits && !Os && !fs,
          note: ss
        }
      }
      if ("member" === Fs.baf2CoopRole) return {
        ...Hs,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: rv(!0, Ks ? Qs.switch : Qs.rename)
      };
      const Ms = Fs.baf2CoopManageHere;
      let ys = null;
      var es;
      Ms || Ks ? as && Os ? ys = {
        key: `${Ov}islandsCoopDeleteMembers`
      } : as && fs && (ys = {
        key: `${Ov}islandsCoopKeepOwn`
      }) : ys = {
        key: null !== (es = Fs.baf2CoopLeft) && void 0 !== es && es.length ? `${Ov}islandsCoopManageThereClaim` : `${Ov}islandsCoopManageThere`
      };
      return {
        ...Hs,
        rename: rv(!0, Qs.rename && Ms),
        delete: rv(!Ks, vs.delete && !Os && !fs),
        deleteWaits: Hs.deleteWaits && !Os && !fs,
        people: "enabled",
        peopleLabel: "players",
        unshare: rv(Ms && Ks && !Os, Qs.change),
        remove: Ms,
        note: ys
      }
    }

    function xv(ss) {
      var Qs;
      const fs = ss.baf2IslandCoop;
      if ("owner" !== (null === fs || void 0 === fs ? void 0 : fs.baf2CoopRole) || void 0 !== fs.baf2CoopState || null === (Qs = fs.baf2CoopLeft) || void 0 === Qs || !Qs.length) return null;
      const Ts = ss.baf2IslandActive && fs.baf2CoopManageHere;
      return {
        left: fs.baf2CoopLeft,
        claim: Ts,
        goThere: !Ts && fs.baf2CoopManageHere
      }
    }

    function qv(ss) {
      return ss.baf2CoopMembers.length >= ss.baf2CoopMax
    }

    function mv(ss, Qs, fs) {
      return void 0 !== ss && Qs < ss.answer && fs - ss.atMs < hv
    }
    const iv = "buildAFactory2Game:";

    function Vv(ss, Qs) {
      return {
        onKeyDown: fs => {
          fs.stopPropagation(), fs.nativeEvent.isComposing || 229 === fs.nativeEvent.keyCode || ("Enter" === fs.key ? (fs.preventDefault(), ss()) : "Escape" === fs.key && (fs.preventDefault(), Qs()))
        }
      }
    }

    function Ev(ss) {
      return {
        onKeyDown: Qs => {
          "Escape" !== Qs.key || Qs.nativeEvent.isComposing || (Qs.preventDefault(), Qs.stopPropagation(), ss())
        }
      }
    }

    function zv(ss) {
      ss.currentTarget.select()
    }

    function Yv(ss, Qs) {
      (0, Ts.useEffect)((() => {
        var fs;
        ss && (null === (fs = Qs.current) || void 0 === fs || fs.scrollIntoView({
          block: "nearest"
        }))
      }), [ss, Qs])
    }

    function gv(ss) {
      const [Qs, fs] = (0, Ts.useState)(null);
      return (0, Ts.useEffect)((() => {
        const Qs = document.querySelector(".UiRequests"),
          Ts = ss.current;
        if (!Qs || !Ts || "undefined" === typeof ResizeObserver) return;
        const ws = () => {
          const ss = Qs.getBoundingClientRect(),
            ws = Ts.getBoundingClientRect(),
            Ds = Ts.parentElement,
            Ks = Ds && parseFloat(getComputedStyle(Ds).paddingTop) || 0,
            ls = function(ss, Qs, fs, Ts) {
              if (!ss || ss.height <= 0 || ss.right <= Qs.left || ss.left >= Qs.right) return null;
              const ws = Math.max(Ts, ss.bottom + 8);
              return {
                marginTop: Math.round(ws - Ts),
                maxHeight: Math.max(0, Math.floor(fs - ws - Ts))
              }
            }(ss, ws, window.innerHeight, Ks);
          fs((ss => (null === ss || void 0 === ss ? void 0 : ss.marginTop) === (null === ls || void 0 === ls ? void 0 : ls.marginTop) && (null === ss || void 0 === ss ? void 0 : ss.maxHeight) === (null === ls || void 0 === ls ? void 0 : ls.maxHeight) ? ss : ls))
        };
        ws();
        const Ds = new ResizeObserver(ws);
        return Ds.observe(Qs), window.addEventListener("resize", ws), () => {
          Ds.disconnect(), window.removeEventListener("resize", ws)
        }
      }), [ss]), Qs
    }

    function bv() {
      (0, Ts.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Wv(ss) {
      (0, Ts.useEffect)((() => {
        var Qs;
        null === (Qs = ss.current) || void 0 === Qs || Qs.focus()
      }), [ss])
    }

    function Xv(ss) {
      const [Qs, fs] = (0, Ts.useState)(Date.now);
      return (0, Ts.useEffect)((() => {
        const Qs = window.setInterval((() => {
          fs(Date.now())
        }), ss);
        return () => {
          window.clearInterval(Qs)
        }
      }), [ss]), Qs
    }

    function Rv(ss) {
      let {
        tier: Qs,
        t: fs
      } = ss;
      const {
        kind: Ts,
        short: ws
      } = Ms(Qs), Ds = Bs(Qs, Os), Ks = fs(`${iv}${Ds.key}`, {
        ...Ds.params,
        name: fs(`${iv}${ys(Qs).nameKey}`)
      });
      return (0, GD.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, GD.jsx)("span", {
          className: kw()("Baf2IslandTierPip", {
            Stage: "tier" !== Ts
          }),
          "aria-hidden": "true",
          children: ws
        }), Ks]
      })
    }

    function Pv(ss) {
      let {
        note: Qs,
        className: fs,
        t: Ts
      } = ss;
      return (0, GD.jsx)("p", {
        className: kw()("Baf2IslandNote", fs),
        children: Jv(Ts, Qs.key, Qs.names, Qs.params)
      })
    }
    const ov = "buildAFactory2Game:";

    function Sv(ss) {
      let {
        message: Qs,
        arrivedAtMs: fs,
        close: ws,
        leave: Ds
      } = ss;
      const Ks = qK(),
        {
          t: ls
        } = (0, dw.D)(),
        Fs = Xv(1e3),
        vs = (0, Ts.useRef)(null);
      bv(), (0, Ts.useEffect)((() => {
        var ss;
        null === (ss = vs.current) || void 0 === ss || ss.focus()
      }), []);
      const Us = yv(fs, Qs.baf2TransferInMs, Fs),
        Hs = fs + Qs.baf2TransferInMs - 1e3,
        [as, Bs] = (0, Ts.useState)(null);
      (0, Ts.useEffect)((() => {
        const ss = window.setTimeout((() => {
          Bs(Hs)
        }), Math.max(0, Hs - Date.now()));
        return () => {
          window.clearTimeout(ss)
        }
      }), [Hs]);
      const Os = as === Hs || Fs >= Hs,
        As = Qs.baf2TransferIsland,
        Ms = Qs.baf2TransferOwner;
      return (0, GD.jsx)(eK.d, {
        close: ws,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, GD.jsxs)("section", {
          ref: vs,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, GD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, GD.jsxs)("div", {
              children: [(0, GD.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Ms ? Jv(ls, `${ov}islandsTransferOwn`, {
                  island: As
                }) : Jv(ls, `${ov}islandsTransfer`, {
                  island: As,
                  owner: Ms
                })
              }), (0, GD.jsx)("p", {
                children: Os ? ls(`${ov}islandsTransferNow`) : ls(`${ov}islandsTransferIn`, {
                  time: ND(ls, Us)
                })
              })]
            }), (0, GD.jsx)(nK.l, {
              ariaLabel: ls(`${ov}islandsClose`),
              onClick: ws
            })]
          }), !Os && (0, GD.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, GD.jsx)("p", {
              className: "Baf2TransferNote",
              children: ls(`${ov}islandsTransferNote`)
            }), (0, GD.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, GD.jsx)(nK.h, {
                onClick: () => {
                  Ks.send("baf2coopstay"), Ds()
                },
                children: ls(`${ov}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var sU = fs(1600),
      QU = fs(1197),
      fU = fs.n(QU);
    const TU = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const wU = "buildAFactory2Game:",
      DU = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function KU(ss, Qs, fs) {
      return void 0 === Qs ? fs : "string" === typeof Qs ? Qs : Array.isArray(Qs) ? Qs.map((Qs => "string" === typeof Qs ? Qs : "translationKey" in Qs ? ss(Qs.translationKey) : "")).join("") : ss(Qs.translationKey)
    }

    function lU(ss) {
      const Qs = {};
      for (const [fs, Ts] of Object.entries(null !== ss && void 0 !== ss ? ss : {})) Qs[fs] = Ts < 0 ? nD(Ts) : Ts.toLocaleString("en-US");
      return Qs
    }

    function FU(ss, Qs) {
      const fs = Qs ? "touch" : "mouse";
      return {
        use: ss(`${wU}lookUse_${fs}`),
        Use: ss(`${wU}lookUseStart_${fs}`)
      }
    }
    const vU = (0, Ts.memo)((function(ss) {
      let {
        item: Qs
      } = ss;
      return (0, GD.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, GD.jsx)(Jw.e, {
          itemName: Qs,
          amount: 0
        })
      })
    }));

    function UU(ss) {
      let {
        label: Qs,
        percent: fs,
        progress: Ts
      } = ss;
      return (0, GD.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, GD.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${Qs}: ${Ts}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": fs,
          children: (0, GD.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${fs}%`
            }
          })
        }), (0, GD.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: Ts
        })]
      })
    }

    function HU(ss) {
      let {
        chips: Qs
      } = ss;
      return (0, GD.jsx)("span", {
        className: "Baf2QuestChips",
        children: Qs.map((ss => {
          let [Qs, fs, Ts] = ss;
          const ws = fs >= Ts;
          return (0, GD.jsxs)("span", {
            className: kw()("Baf2QuestChip", {
              Met: ws
            }),
            children: [(0, GD.jsx)(vU, {
              item: Qs
            }), (0, GD.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: ws ? `\u2713${Ts}` : `${fs}/${Ts}`
            })]
          }, Qs)
        }))
      })
    }

    function aU(ss, Qs) {
      const {
        key: fs,
        params: Ts
      } = Bs(Qs, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return ss(`${wU}${fs}`, {
        ...Ts,
        name: ss(`${wU}${ys(Qs).nameKey}`)
      })
    }

    function BU(ss) {
      let {
        core: Qs,
        t: fs
      } = ss;
      const [Ts, ws] = Qs, Ds = ws > 0 ? Math.floor(100 * Ts / ws) : 100;
      return (0, GD.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": fs(`${wU}questCoreLabel`, {
          have: String(Ts),
          need: String(ws)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Ds,
        children: [(0, GD.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: fs(`${wU}questCore`, {
            percent: String(Ds)
          })
        }), (0, GD.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, GD.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Ds}%`
            }
          })
        })]
      })
    }

    function OU(ss) {
      let {
        rows: Qs,
        t: fs
      } = ss;
      const Ts = Qs.filter((ss => ss.done)).length;
      return (0, GD.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": fs(`${wU}questStepsProgress`, {
          done: String(Ts),
          total: String(Qs.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": Qs.length,
        "aria-valuenow": Ts,
        children: Qs.map((ss => (0, GD.jsx)("span", {
          className: kw()("Baf2QuestSegment", {
            Done: ss.done,
            Current: ss.current
          })
        }, ss.id)))
      })
    }
    const AU = (0, Ts.memo)(yU, MU);

    function MU(ss, Qs) {
      const fs = fs => ss.view.itemNames[fs] === Qs.view.itemNames[fs];
      return ss.t === Qs.t && ss.extra === Qs.extra && (null === ss.row.item || fs(ss.row.item)) && ss.row.madeFor.every(fs) && ss.row.also.every(fs) && fU()(ss.row, Qs.row)
    }

    function yU(ss) {
      let {
        row: Qs,
        view: fs,
        t: Ts,
        extra: ws
      } = ss;
      const {
        isTouchScreen: Ds
      } = (0, Gw.o)(["isTouchScreen"]), Ks = Qs.item ? function(ss, Qs, fs) {
        return 1 !== fs && TU.has(ss) ? Lw(Qs) : null
      }(Qs.key, Qs.item, Qs.total) : null, ls = Ks ? Ts(Ks) : Qs.item ? KU(Ts, fs.itemNames[Qs.item], Qs.item) : "", Fs = Qs.also.map((ss => KU(Ts, fs.itemNames[ss], ss))), vs = Fs.join(", "), Us = function(ss, Qs) {
        var fs;
        return Qs.length < 2 ? null !== (fs = Qs[0]) && void 0 !== fs ? fs : "" : ss(`${wU}listAnd`, {
          rest: Qs.slice(0, -1).join(ss(`${wU}listComma`)),
          last: Qs[Qs.length - 1]
        })
      }(Ts, [ls, ...Fs]), Hs = Ts(`${wU}${Qs.key}`, {
        ...FU(Ts, Ds),
        ...lU(Qs.params),
        item: ls,
        also: vs,
        itemList: Us,
        total: String(Qs.total)
      }), [as, ...Bs] = Hs.split("\n"), Os = Qs.total > 1 && !Qs.done && !Qs.away;
      return (0, GD.jsxs)("li", {
        className: kw()("Baf2QuestStep", {
          Done: Qs.done,
          Current: Qs.current,
          JustFinished: Qs.justFinished,
          Away: Qs.away
        }),
        children: [!Qs.done && null !== Qs.item && (0, GD.jsx)(vU, {
          item: Qs.item
        }), (Qs.done || null === Qs.item) && (0, GD.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: Qs.done ? "\u2713" : "\u25cb"
        }), (0, GD.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, GD.jsx)("strong", {
            children: as
          }), Bs.length > 0 && (0, GD.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Bs.join(" ")
          }), !Qs.done && Qs.madeFor.length > 0 && (0, GD.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Ts("buildAFactory2Game:questRowFor", {
              items: Qs.madeFor.map((ss => KU(Ts, fs.itemNames[ss], ss))).join(" \u2192 ")
            })
          }), Os && (0, GD.jsx)(UU, {
            label: as,
            percent: Math.round(100 * Qs.amount / Qs.total),
            progress: `${Qs.amount.toLocaleString("en-US")}/${Qs.total.toLocaleString("en-US")}`
          }), !Qs.done && !Qs.away && Qs.chips && Qs.chips.length > 0 && (0, GD.jsx)(HU, {
            chips: Qs.chips
          }), ws]
        })]
      })
    }
    const eU = "buildAFactory2Game:",
      nU = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      NU = {
        on: `${eU}tutorialButtonOn`,
        hud: `${eU}tutorialButtonHud`,
        off: `${eU}tutorialButtonOff`
      },
      cU = {
        on: `${eU}tutorialPickedOn`,
        hud: `${eU}tutorialPickedHud`,
        off: `${eU}tutorialPickedOff`
      };
    class GU {
      constructor(ss, Qs, fs) {
        this.commands = ss, this.quests = Qs, this.toasts = fs
      }
      next() {
        const ss = function(ss) {
            return us[(us.indexOf(ss) + 1) % us.length]
          }(this.quests.get().tutorial),
          Qs = this.quests.setTutorial(ss);
        this.commands.send(`baf2tutorial ${ss} ${Qs}`), this.toasts.show({
          baf2ToastText: [(0, ps.he)({
            translationKey: cU[ss]
          }, ps.J.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function jU(ss, Qs) {
      let [fs, Ts] = Qs;
      return ss(`${wU}${fs}`, lU(Ts))
    }

    function CU(ss) {
      let [Qs, fs] = ss;
      return Qs + JSON.stringify(fs)
    }

    function kU(ss) {
      let {
        goal: Qs,
        t: fs
      } = ss;
      return Qs ? (0, GD.jsx)("span", {
        className: "Baf2BookGoal",
        children: fs(`${wU}${Qs}`)
      }) : null
    }

    function hU(ss) {
      let {
        view: Qs,
        t: fs
      } = ss;
      if (!Qs.name) return null;
      const Ts = gw(Qs.rows);
      return (0, GD.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, GD.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: fs(`${wU}currentQuest`)
        }), (0, GD.jsx)("strong", {
          className: "Baf2BookTitle",
          children: jU(fs, Qs.name)
        }), (0, GD.jsx)(kU, {
          goal: Qs.goal,
          t: fs
        }), Ts.length > 1 && (0, GD.jsx)(OU, {
          rows: Ts,
          t: fs
        }), (0, GD.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: Qs.rows.map((ss => (0, GD.jsx)(AU, {
            row: ss,
            view: Qs,
            t: fs
          }, ss.id)))
        }), Qs.reward && (0, GD.jsxs)("span", {
          className: "Baf2BookReward",
          children: [fs(`${wU}questReward`), (0, GD.jsx)(vU, {
            item: Qs.reward
          }), KU(fs, Qs.itemNames[Qs.reward], Qs.reward)]
        })]
      })
    }

    function ZU(ss) {
      let {
        quest: Qs,
        upcoming: fs,
        t: Ts
      } = ss;
      return (0, GD.jsxs)("li", {
        className: kw()("Baf2BookQuest", {
          Done: Qs[3],
          Upcoming: fs
        }),
        children: [(0, GD.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: Qs[3] ? "\u2713" : "\u25cb"
        }), (0, GD.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, GD.jsx)("strong", {
            className: "Baf2BookTitle",
            children: jU(Ts, Qs)
          }), (0, GD.jsx)(kU, {
            goal: Qs[2],
            t: Ts
          })]
        })]
      })
    }

    function LU(ss) {
      let {
        done: Qs,
        total: fs,
        t: Ts
      } = ss;
      const ws = fs > 0 ? Math.round(100 * Qs / fs) : 0,
        Ds = Ts(`${wU}questBookChapterProgress`, {
          done: String(Qs),
          total: String(fs)
        });
      return (0, GD.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, GD.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Ds,
          "aria-valuemin": 0,
          "aria-valuemax": fs,
          "aria-valuenow": Qs,
          children: (0, GD.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${ws}%`
            }
          })
        }), (0, GD.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Ds
        })]
      })
    }

    function dU(ss) {
      let {
        view: Qs,
        tier: fs,
        quests: Ts,
        t: ws
      } = ss;
      const Ds = fs === Qs.tier,
        Ks = (null !== Ts && void 0 !== Ts ? Ts : []).filter((ss => !ss[4])),
        ls = (null !== Ts && void 0 !== Ts ? Ts : []).filter((ss => ss[4])),
        Fs = Ks.filter((ss => ss[3])).length,
        vs = Ds && Qs.name ? CU(Qs.name) : null,
        Us = Ks.findIndex((ss => !ss[3] && CU(ss) === vs));
      return (0, GD.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, GD.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, GD.jsx)("h3", {
            children: aU(ws, fs)
          }), Ks.length > 0 && (0, GD.jsx)(LU, {
            done: Fs,
            total: Ks.length,
            t: ws
          }), Ds && Qs.core && (0, GD.jsx)(BU, {
            core: Qs.core,
            t: ws
          })]
        }), (0, GD.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === Ts && Ds && (0, GD.jsx)(hU, {
            view: Qs,
            t: ws
          }), Ks.map(((ss, fs) => fs === Us ? (0, GD.jsx)(hU, {
            view: Qs,
            t: ws
          }, CU(ss)) : (0, GD.jsx)(ZU, {
            quest: ss,
            upcoming: !ss[3],
            t: ws
          }, CU(ss))))]
        }), Ds && Qs.side && (0, GD.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, GD.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: ws(`${wU}questSide`)
          }), (0, GD.jsx)("strong", {
            className: "Baf2BookTitle",
            children: jU(ws, Qs.side.name)
          }), (0, GD.jsx)(kU, {
            goal: Qs.side.goal,
            t: ws
          }), (0, GD.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, GD.jsx)(AU, {
              row: Qs.side.row,
              view: Qs,
              t: ws
            })
          })]
        }), ls.length > 0 && (0, GD.jsxs)(GD.Fragment, {
          children: [(0, GD.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: ws(`${wU}questBookSidesDone`)
          }), (0, GD.jsx)("ol", {
            className: "Baf2BookQuests",
            children: ls.map((ss => (0, GD.jsx)(ZU, {
              quest: ss,
              upcoming: !1,
              t: ws
            }, CU(ss))))
          })]
        })]
      })
    }

    function tU(ss) {
      var Qs, fs, Ds;
      let {
        store: Ks,
        tutorial: ls,
        close: Fs
      } = ss;
      const {
        t: vs
      } = (0, dw.D)(), Hs = (0, sU.i)(qw, Ks.get()), as = null !== (Qs = Hs.tier) && void 0 !== Qs ? Qs : 1, [Bs, Os] = (0, Ts.useState)(null), ys = (null === Bs || void 0 === Bs ? void 0 : Bs.at) === as ? Bs.tier : as, es = (0, Ts.useRef)(null), ns = null !== Hs.chapters;
      (0, Ts.useEffect)((() => {
        var ss;
        es.current && (es.current.scrollTop = 0);
        const Qs = null === (ss = es.current) || void 0 === ss ? void 0 : ss.querySelector(".Baf2BookQuest.Current");
        if (es.current && Qs) {
          const ss = Qs.getBoundingClientRect().bottom - es.current.getBoundingClientRect().bottom;
          ss > 0 && (es.current.scrollTop += Math.min(ss, Qs.getBoundingClientRect().top - es.current.getBoundingClientRect().top))
        }
      }), [ys, ns]);
      const Ns = null === (fs = Hs.chapters) || void 0 === fs ? void 0 : fs.find((ss => {
        let [Qs] = ss;
        return Qs === ys
      }));
      return (0, GD.jsx)(eK.d, {
        close: Fs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, GD.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: DU,
          children: [(0, GD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, GD.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: vs(`${wU}questBookTitle`)
            }), (0, GD.jsx)(nK.o, {
              className: "Baf2BookTutorialButton",
              disabled: !Hs.tutorialKnown,
              ariaLabel: vs(NU[Hs.tutorial]),
              title: vs(NU[Hs.tutorial]),
              onClick: () => {
                ls.next()
              },
              children: (0, GD.jsx)(tw.e, {
                name: nU[Hs.tutorial]
              })
            }), (0, GD.jsx)(nK.l, {
              onClick: Fs
            })]
          }), (0, GD.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": vs(`${wU}questBookChapters`),
            "data-pad-initial-area": !0,
            children: ws.slice(0, Us()).map(((ss, Qs) => {
              const fs = Qs + 1,
                {
                  kind: Ts,
                  short: ws
                } = Ms(fs),
                Ds = As(fs, as),
                Ks = Ds ? vs(`${wU}coreAtomicHidden`) : aU(vs, fs);
              return (0, GD.jsx)("li", {
                children: (0, GD.jsx)("button", {
                  type: "button",
                  className: kw()({
                    Stage: "tier" !== Ts,
                    Atomic: "atomic" === Ts,
                    Current: fs === as,
                    Selected: fs === ys
                  }),
                  disabled: fs > as,
                  "aria-pressed": fs === ys,
                  "aria-label": Ks,
                  title: Ds ? void 0 : Ks,
                  onClick: () => {
                    Os({
                      tier: fs,
                      at: as
                    })
                  },
                  children: Ds ? "?" : ws
                })
              }, ss.nameKey)
            }))
          }), (0, GD.jsxs)("div", {
            ref: es,
            className: "Baf2BookBody",
            children: [zw(Hs) && ys === as && (0, GD.jsx)("p", {
              className: "Baf2BookEmpty",
              children: vs(`${wU}questBookAllDone`)
            }), (0, GD.jsx)(dU, {
              view: Hs,
              tier: ys,
              quests: null !== (Ds = null === Ns || void 0 === Ns ? void 0 : Ns[1]) && void 0 !== Ds ? Ds : null,
              t: vs
            })]
          })]
        })
      })
    }
    const JU = "buildAFactory2Game:";

    function rU(ss) {
      let {
        tiers: Qs,
        from: fs,
        tier: Ts,
        shown: ws,
        aB: Ds
      } = ss;
      const {
        t: Ks
      } = (0, dw.D)(), ls = Qs.map(((ss, Qs) => {
        const ls = fs + Qs,
          {
            kind: Fs,
            short: vs
          } = Ms(ls),
          Us = As(ls, Ts);
        return (0, GD.jsx)("li", {
          children: (0, GD.jsx)("button", {
            type: "button",
            className: kw()({
              Stage: "tier" !== Fs,
              Silhouette: Us,
              Reached: ls <= Ts,
              Current: ls === Ts,
              Next: ls === Ts + 1,
              Selected: ls === ws
            }),
            disabled: Us,
            "aria-pressed": ls === ws,
            "aria-label": Us ? Ks(`${JU}coreAtomicHidden`) : void 0,
            title: Us ? void 0 : Ks(`${JU}${ss.nameKey}`),
            onClick: () => {
              Ds(ls)
            },
            children: Us ? "?" : vs
          })
        }, ss.nameKey)
      }));
      return (0, GD.jsx)(GD.Fragment, {
        children: ls
      })
    }

    function uU(ss) {
      let {
        id: Qs,
        label: fs,
        tiers: Ts,
        from: ws,
        ...Ds
      } = ss;
      return (0, GD.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, GD.jsx)("span", {
          id: Qs,
          className: "Baf2CoreLadderLabel",
          children: fs
        }), (0, GD.jsx)("ol", {
          "aria-labelledby": Qs,
          children: (0, GD.jsx)(rU, {
            ...Ds,
            tiers: Ts,
            from: ws
          })
        })]
      })
    }

    function IU(ss) {
      const {
        t: Qs
      } = (0, dw.D)(), fs = ws.findIndex((ss => void 0 !== ss.stage)), Ts = ws.findIndex((ss => void 0 !== ss.reactorTier)), Ds = fs < 0 ? ws : ws.slice(0, fs), Ks = fs < 0 ? [] : ws.slice(fs, Ts < 0 ? void 0 : Ts), Fs = Ts < 0 || !ls() ? [] : ws.slice(Ts);
      return (0, GD.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, GD.jsx)(uU, {
          ...ss,
          id: "baf2CoreTiersLabel",
          label: Qs(`${JU}coreTiersLabel`),
          tiers: Ds,
          from: 1
        }), Ks.length > 0 && (0, GD.jsx)(uU, {
          ...ss,
          id: "baf2CoreStagesLabel",
          label: Qs(`${JU}coreStagesLabel`),
          tiers: Ks,
          from: fs + 1
        }), Fs.length > 0 && (0, GD.jsx)(uU, {
          ...ss,
          id: "baf2CoreAtomicLabel",
          label: Qs(`${JU}coreAtomicLabel`),
          tiers: Fs,
          from: Ts + 1
        })]
      })
    }
    const pU = "buildAFactory2Game:";

    function xU(ss) {
      let {
        item: Qs,
        itemNames: fs,
        children: Ts
      } = ss;
      return (0, GD.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, GD.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, GD.jsx)(Jw.e, {
            itemName: Qs,
            amount: 0
          })
        }), (0, GD.jsx)(rw.e, {
          text: fs[Qs]
        }), Ts]
      })
    }

    function qU(ss) {
      const Qs = new Map;
      for (const {
          block: Ts
        }
        of ss.newDeposits) {
        var fs;
        Qs.set(Ts, (null !== (fs = Qs.get(Ts)) && void 0 !== fs ? fs : 0) + 1)
      }
      return [...Qs]
    }

    function mU(ss) {
      let {
        value: Qs,
        label: fs,
        more: Ts
      } = ss;
      return (0, GD.jsxs)("li", {
        children: [(0, GD.jsx)("strong", {
          children: Qs
        }), (0, GD.jsx)("span", {
          children: fs
        }), Ts > 0 && (0, GD.jsxs)("em", {
          children: ["+", Ts]
        })]
      })
    }

    function iU(ss) {
      let {
        items: Qs,
        itemNames: fs
      } = ss;
      const {
        t: ws
      } = (0, dw.D)(), [Ds, Ks] = (0, Ts.useState)(null), ls = null !== Ds && Qs.includes(Ds) ? Ds : null;
      return (0, GD.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, GD.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: ws(`${pU}coreRewardUnlocks`)
        }), (0, GD.jsx)("ul", {
          children: Qs.map((ss => (0, GD.jsx)("li", {
            children: (0, GD.jsx)("button", {
              type: "button",
              className: kw()("Baf2PanelIcon", {
                Picked: ss === ls
              }),
              title: (0, TD.f)(ws, ss),
              "aria-label": (0, TD.f)(ws, ss),
              "aria-pressed": ss === ls,
              onClick: () => {
                Ks(ss === ls ? null : ss)
              },
              children: (0, GD.jsx)(Jw.e, {
                itemName: ss,
                amount: 0
              })
            })
          }, ss)))
        }), (0, GD.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== ls && (0, GD.jsxs)(GD.Fragment, {
            children: [(0, GD.jsx)(rw.e, {
              text: fs[ls]
            }), " \xb7 ", (0, GD.jsx)(rw.e, {
              text: fs[ts(ls)]
            })]
          }), null === ls && ws(`${pU}coreRecipeTap`)]
        })]
      })
    }

    function VU(ss) {
      var Qs, fs;
      let {
        def: Ts,
        tier: ws,
        itemNames: Ds
      } = ss;
      const {
        t: Ks
      } = (0, dw.D)(), ls = ws > 1 ? ys(ws - 1) : void 0, Fs = Math.round(2 * Ts.islandRadius), vs = ls ? Math.round(2 * ls.islandRadius) : Fs, Us = ws >= 3 ? kT(ws) : null;
      return (0, GD.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, GD.jsxs)("ul", {
          className: kw()("Baf2CoreStats", {
            Four: null !== Us
          }),
          children: [(0, GD.jsx)(mU, {
            value: `${Fs}\xd7${Fs}`,
            label: Ks(`${pU}coreStatIsland`),
            more: Fs - vs
          }), (0, GD.jsx)(mU, {
            value: String(Ts.machineAllowance),
            label: Ks(`${pU}coreStatMachines`),
            more: Ts.machineAllowance - (null !== (Qs = null === ls || void 0 === ls ? void 0 : ls.machineAllowance) && void 0 !== Qs ? Qs : Ts.machineAllowance)
          }), (0, GD.jsx)(mU, {
            value: String(Ts.beltAllowance),
            label: Ks(`${pU}coreStatBelts`),
            more: Ts.beltAllowance - (null !== (fs = null === ls || void 0 === ls ? void 0 : ls.beltAllowance) && void 0 !== fs ? fs : Ts.beltAllowance)
          }), null !== Us && (0, GD.jsx)(mU, {
            value: String(Us),
            label: Ks(`${pU}coreStatStorage`),
            more: Us - (ls ? kT(ws - 1) : Us)
          })]
        }), Ts.reward && (0, GD.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, GD.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Ks(`${pU}coreRewardItem`)
          }), (0, GD.jsx)(xU, {
            item: Ts.reward,
            itemNames: Ds
          })]
        }), Ts.newDeposits.length > 0 && (0, GD.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, GD.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Ks(Ts.newDeposits.length > 1 ? `${pU}coreRewardDeposits` : `${pU}coreRewardDeposit`)
          }), qU(Ts).map((ss => {
            let [Qs, fs] = ss;
            return (0, GD.jsx)(xU, {
              item: Qs,
              itemNames: Ds,
              children: fs > 1 && ` \xd7${fs}`
            }, Qs)
          }))]
        }), Ts.unlocks.length > 0 && (0, GD.jsx)(iU, {
          items: Ts.unlocks,
          itemNames: Ds
        }), (0, GD.jsx)(EU, {
          tier: ws
        })]
      })
    }

    function EU(ss) {
      let {
        tier: Qs
      } = ss;
      const {
        t: fs
      } = (0, dw.D)(), Ts = yw[Qs];
      if (!Ts) return null;
      const ws = Mw(Qs, 0, 0).barrierMax !== Mw(Qs - 1, 0, 0).barrierMax;
      return (0, GD.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, GD.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, GD.jsx)(Jw.e, {
            itemName: ws ? Uw.Chestplate : vw,
            amount: 0
          })
        }), fs(`${pU}gearPerkLine`, {
          perk: fs(`${pU}${Ts}`)
        })]
      })
    }

    function zU(ss, Qs) {
      return null === ss ? Qs : ss.value
    }

    function YU(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is;
      return null === ss || fs - ss.atMs >= Ts ? null : ws(ss.value, Qs) ? ss.armed ? null : ss : ss.armed ? ss : {
        ...ss,
        armed: !0
      }
    }

    function gU(ss, Qs) {
      const fs = Qs.filter((Qs => {
        var fs;
        return !1 !== (null === (fs = ss.get(Qs)) || void 0 === fs ? void 0 : fs.value)
      }));
      for (const [Ts, ws] of ss) ws.value && !Qs.includes(Ts) && fs.push(Ts);
      return fs
    }

    function bU(ss, Qs, fs, ws) {
      const [Ds, Ks] = (0, Ts.useState)((() => new Map)), ls = () => {
        Ks((Qs => function(ss, Qs, fs, Ts) {
          var ws;
          let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is,
            Ks = null;
          for (const [ls, Fs] of ss) {
            const ws = YU(Fs, Qs(ls), fs, Ts, Ds);
            ws !== Fs && (Ks ??= new Map(ss), null === ws ? Ks.delete(ls) : Ks.set(ls, ws))
          }
          return null !== (ws = Ks) && void 0 !== ws ? ws : ss
        }(Qs, ss, Date.now(), fs, ws)))
      };
      (0, Ts.useEffect)((() => {
        ls()
      }), [Qs, fs]), (0, Ts.useEffect)((() => {
        if (0 === Ds.size) return;
        const ss = Math.min(...[...Ds.values()].map((ss => ss.atMs))),
          Qs = setTimeout(ls, Math.max(0, ss + fs - Date.now()) + 1);
        return () => {
          clearTimeout(Qs)
        }
      }), [Ds, Qs, fs]);
      return [Ds, (Qs, fs) => {
        Ks((Ts => {
          const Ds = new Map(Ts);
          return Ds.set(Qs, function(ss, Qs, fs) {
            return {
              value: ss,
              atMs: fs,
              armed: !(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Object.is)(ss, Qs)
            }
          }(fs, ss(Qs), Date.now(), ws)), Ds
        }))
      }]
    }
    const WU = "buildAFactory2Game:";

    function XU(ss) {
      let {
        message: Qs,
        itemNames: fs
      } = ss;
      const ws = qK(),
        {
          t: Ds
        } = (0, dw.D)(),
        [Ks, ls] = (0, Ts.useState)(!1),
        [Fs, vs] = function(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tK;
          const [fs, Ts] = bU((Qs => ss.includes(Qs)), ss, Qs, Object.is);
          return [gU(fs, ss), Ts]
        }(Qs.baf2CoreBankPaused),
        Us = new Set(Fs),
        Hs = [...Qs.baf2CoreBanked];
      for (const Ts of Us) Hs.some((ss => {
        let [Qs] = ss;
        return Qs === Ts
      })) || Hs.push([Ts, 0]);
      return 0 === Hs.length ? null : (0, GD.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, GD.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Ks,
          onClick: () => {
            ls(!Ks)
          },
          children: [(0, GD.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Ds(`${WU}coreBankedLater`)
          }), (0, GD.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: Hs.map((ss => {
              let [Qs, fs] = ss;
              const Ts = Us.has(Qs);
              return (0, GD.jsxs)("span", {
                className: kw()({
                  Paused: Ts
                }),
                title: Ts ? Ds(`${WU}coreBankPausedTag`) : void 0,
                children: [(0, GD.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, GD.jsx)(Jw.e, {
                    itemName: Qs,
                    amount: 0
                  })
                }), fs, Ts && (0, GD.jsx)(tw.e, {
                  name: "pause"
                })]
              }, Qs)
            }))
          }), (0, GD.jsx)(tw.e, {
            name: Ks ? "angle-up" : "angle-down"
          })]
        }), Ks && (0, GD.jsxs)(GD.Fragment, {
          children: [(0, GD.jsx)("ul", {
            children: Hs.map((ss => {
              let [Qs, Ts] = ss;
              const Ks = Us.has(Qs);
              return (0, GD.jsxs)("li", {
                children: [(0, GD.jsxs)(xU, {
                  item: Qs,
                  itemNames: fs,
                  children: [(0, GD.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: Ts
                  }), Ks && (0, GD.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Ds(`${WU}coreBankPausedTag`)
                  })]
                }), (0, GD.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, GD.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === Ts,
                    onClick: () => {
                      ws.send(`baf2corewithdraw ${Ts} ${Qs}`)
                    },
                    children: Ds(`${WU}coreTake`)
                  }), (0, GD.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      ws.send(`${Ns} ${Qs}`), vs(Qs, !Ks)
                    },
                    children: Ds(Ks ? `${WU}coreBankResume` : `${WU}coreBankStop`)
                  })]
                })]
              }, Qs)
            }))
          }), (0, GD.jsx)("p", {
            className: "Baf2CoreHint",
            children: Ds(`${WU}coreBankNote`)
          })]
        })]
      })
    }
    const RU = "buildAFactory2Game:";

    function PU(ss) {
      const Qs = Math.max(0, Math.floor(ss));
      return `${Math.floor(Qs/60)}:${String(Qs%60).padStart(2,"0")}`
    }

    function oU(ss) {
      let {
        item: Qs
      } = ss;
      return (0, GD.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, GD.jsx)(Jw.e, {
          itemName: Qs,
          amount: 0
        })
      })
    }

    function SU() {
      return (0, GD.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, GD.jsx)(tw.e, {
          name: "bolt"
        })
      })
    }

    function sH(ss) {
      let {
        charge: Qs,
        hint: fs,
        itemNames: Ts
      } = ss;
      const ws = qK(),
        {
          t: Ds
        } = (0, dw.D)(),
        [Ks, ls, Fs, vs, Us, Hs, as] = Qs,
        [Bs, Os] = function(ss) {
          var Qs;
          let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tK,
            Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Object.is;
          const [ws, Ds] = bU((() => ss), ss, fs, Ts);
          return [zU(null !== (Qs = ws.get("")) && void 0 !== Qs ? Qs : null, ss), ss => {
            Ds("", ss)
          }]
        }(as),
        As = Bs === as ? Hs : !Bs,
        Ms = vs >= Us,
        ys = Ks.find((ss => {
          let [, Qs, fs] = ss;
          return fs < .9 * Qs
        }));
      let es = `${RU}coreChargeWaiting`,
        ns = {};
      return Ms ? es = `${RU}coreChargeDone` : Bs ? es = `${RU}coreChargeStopped` : As && fs ? (es = `${RU}${fs[0]}`, ns = {
        item: (0, TD.f)(Ds, fs[1])
      }) : As && ys ? (es = `${RU}coreChargeShort`, ns = {
        item: (0, TD.f)(Ds, ys[0])
      }) : As && ls > 0 && !Fs ? es = `${RU}coreChargePower` : As && (es = `${RU}coreChargeRunning`), (0, GD.jsxs)("div", {
        className: kw()("Baf2CoreCharge", {
          Waiting: !As && !Ms,
          Done: Ms
        }),
        children: [(0, GD.jsxs)("h4", {
          children: [Ds(`${RU}coreChargeTitle`), (0, GD.jsx)("span", {
            children: Ds(`${RU}coreChargeProgress`, {
              done: PU(vs),
              need: PU(Us)
            })
          })]
        }), (0, GD.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, GD.jsx)("div", {
            style: {
              width: 100 * Math.min(vs, Us) / Us + "%"
            }
          })
        }), (0, GD.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Ks.map((ss => {
            var Qs;
            let [fs, ws, Ks] = ss;
            const ls = Ks >= .9 * ws;
            return (0, GD.jsxs)("li", {
              className: kw()({
                Done: ls,
                Short: As && !ls
              }),
              children: [(0, GD.jsx)(oU, {
                item: fs
              }), (0, GD.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, GD.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, GD.jsx)(rw.e, {
                    text: null !== (Qs = Ts[fs]) && void 0 !== Qs ? Qs : fs
                  }), (0, GD.jsx)("span", {
                    children: Ds(`${RU}coreChargeItem`, {
                      now: String(Ks),
                      need: String(ws)
                    })
                  })]
                }), (0, GD.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, GD.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Ks/ws)}%`
                    }
                  })
                })]
              })]
            }, fs)
          })), ls > 0 && (0, GD.jsxs)("li", {
            className: kw()("Baf2CoreChargePower", {
              Short: As && !Fs
            }),
            children: [(0, GD.jsx)(SU, {}), (0, GD.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, GD.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, GD.jsx)("span", {
                  children: Ds(`${RU}coreChargePowerRow`, {
                    power: Ss(ls)
                  })
                })
              })
            })]
          })]
        }), (0, GD.jsx)("p", {
          className: "Baf2CoreHint",
          children: Ds(es, ns)
        }), !Ms && (As || Bs) && (0, GD.jsx)("button", {
          type: "button",
          className: kw()("Baf2CoreChargeToggle", {
            Stopped: Bs
          }),
          onClick: () => {
            ws.send(Gs), Os(!Bs)
          },
          children: Ds(Bs ? `${RU}coreChargeRestart` : `${RU}coreChargeStop`)
        })]
      })
    }

    function QH(ss) {
      let {
        charge: Qs,
        reached: fs,
        itemNames: Ts
      } = ss;
      const {
        t: ws
      } = (0, dw.D)();
      return (0, GD.jsxs)("div", {
        className: kw()("Baf2CoreCharge", {
          Done: fs
        }),
        children: [(0, GD.jsxs)("h4", {
          children: [ws(`${RU}coreChargeTitle`), (0, GD.jsx)("span", {
            children: ws(`${RU}coreChargeSpecTime`, {
              time: PU(Qs.seconds)
            })
          })]
        }), (0, GD.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Qs.items.map((ss => {
            var Qs;
            let {
              item: Ds,
              amount: Ks
            } = ss;
            return (0, GD.jsxs)("li", {
              className: kw()({
                Done: fs
              }),
              children: [(0, GD.jsx)(oU, {
                item: Ds
              }), (0, GD.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, GD.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, GD.jsx)(rw.e, {
                    text: null !== (Qs = Ts[Ds]) && void 0 !== Qs ? Qs : Ds
                  }), (0, GD.jsx)("span", {
                    children: ws(`${RU}coreChargeSpecItem`, {
                      need: String(Ks)
                    })
                  })]
                })
              })]
            }, Ds)
          })), Qs.powerPerS > 0 && (0, GD.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, GD.jsx)(SU, {}), (0, GD.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, GD.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, GD.jsx)("span", {
                  children: ws(`${RU}coreChargePowerRow`, {
                    power: Ss(Qs.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const fH = "buildAFactory2Game:";

    function TH(ss) {
      let {
        def: Qs,
        reached: fs,
        banked: Ts,
        itemNames: ws
      } = ss;
      const {
        t: Ds
      } = (0, dw.D)();
      return (0, GD.jsx)("ul", {
        className: "Baf2CoreCost",
        children: Qs.cost.map((ss => {
          let {
            item: Qs,
            amount: Ks
          } = ss;
          const ls = fs ? 0 : Ts(Qs);
          return (0, GD.jsx)("li", {
            children: (0, GD.jsx)(xU, {
              item: Qs,
              itemNames: ws,
              children: (0, GD.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: ls > 0 ? Ds(`${fH}coreBankedFor`, {
                  amount: String(ls),
                  total: String(Ks)
                }) : `\xd7${Ks}`
              })
            })
          }, Qs)
        }))
      })
    }

    function wH(ss, Qs) {
      if (Qs >= Us()) return ss(`${fH}coreMaxTier`);
      const fs = vs[Qs + 1];
      return fs && !fs.startsWith("upgradeCore") ? ss(`${fH}coreGateQuest`, {
        quest: ss(`${fH}quest_${fs}`)
      }) : ss(`${fH}coreGateClosed`)
    }

    function DH() {
      const {
        t: ss
      } = (0, dw.D)(), Qs = qK(), fs = (0, Ts.useRef)(null), ws = (0, Ts.useRef)(Date.now());
      return Yv(!0, fs), (0, GD.jsx)("div", {
        ref: fs,
        className: "Baf2CoreGrow",
        children: (0, GD.jsx)(nK.o, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - ws.current >= 600 && Qs.send(ns)
          },
          children: ss(`${fH}coreGrow`)
        })
      })
    }

    function KH(ss) {
      let {
        message: Qs,
        itemNames: fs,
        next: Ts
      } = ss;
      const ws = qK(),
        {
          t: Ds
        } = (0, dw.D)(),
        Ks = Qs.baf2CoreTier,
        ls = Qs.baf2CoreReady,
        Fs = Qs.baf2CoreNeeds.filter((ss => {
          let [, Qs, fs, Ts] = ss;
          return Ts > 0 && Qs < fs
        })),
        vs = Qs.baf2CoreNeeds.every((ss => {
          let [, Qs, fs] = ss;
          return Qs >= fs
        })),
        Us = Qs.baf2CoreKeep;
      return (0, GD.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, GD.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [ls && (0, GD.jsx)(DH, {}), (0, GD.jsx)("h3", {
            children: Ds(`${fH}coreBring`)
          }), (0, GD.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: Qs.baf2CoreNeeds.map((ss => {
              let [Qs, Ts, Ks, ls] = ss;
              return (0, GD.jsxs)("li", {
                className: kw()({
                  Done: Ts >= Ks
                }),
                children: [(0, GD.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, GD.jsx)(Jw.e, {
                    itemName: Qs,
                    amount: 0
                  })
                }), (0, GD.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, GD.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, GD.jsx)(rw.e, {
                      text: fs[Qs]
                    }), (0, GD.jsxs)("span", {
                      children: [Ts, "/", Ks]
                    })]
                  }), (0, GD.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, GD.jsx)("div", {
                      style: {
                        width: 100 * Ts / Ks + "%"
                      }
                    }), ls > 0 && (0, GD.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * ls / Ks + "%"
                      }
                    })]
                  })]
                }), ls > 0 && Ts < Ks && (0, GD.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    ws.send(`${cs} ${Qs}`)
                  },
                  children: Ds(`${fH}coreDeposit`, {
                    amount: String(ls)
                  })
                })]
              }, Qs)
            }))
          }), Qs.baf2CoreCharge && (0, GD.jsx)(sH, {
            charge: Qs.baf2CoreCharge,
            hint: Qs.baf2CoreChargeHint,
            itemNames: fs
          }), !ls && Fs.length > 1 && (0, GD.jsx)(nK.o, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              ws.send(ns)
            },
            children: Ds(`${fH}coreHandOver`)
          }), !ls && void 0 !== Us && (0, GD.jsx)("p", {
            className: "Baf2CoreHint",
            children: Ds(`${fH}coreKeepRest`, {
              item: (0, TD.f)(Ds, Us)
            })
          }), !ls && !vs && 0 === Fs.length && void 0 === Us && (0, GD.jsx)("p", {
            className: "Baf2CoreHint",
            children: Ds(`${fH}coreNothingHeld`)
          }), (0, GD.jsx)(XU, {
            message: Qs,
            itemNames: fs
          })]
        }), (0, GD.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, GD.jsx)("h3", {
            children: Ds(`${fH}coreRewards`)
          }), (0, GD.jsx)(VU, {
            def: Ts,
            tier: Ks + 1,
            itemNames: fs
          })]
        })]
      })
    }

    function lH(ss) {
      let {
        message: Qs,
        itemNames: fs,
        shown: Ts
      } = ss;
      const {
        t: ws
      } = (0, dw.D)(), Ds = Qs.baf2CoreTier, Ks = ys(Ts), ls = Ts <= Ds, Fs = new Map(Qs.baf2CoreBanked), vs = !es(Ds, Cs(Qs)) && Ts === Ds;
      return (0, GD.jsxs)("div", {
        className: kw()("Baf2CoreBody", {
          Locked: !ls
        }),
        children: [(0, GD.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, GD.jsx)("h3", {
            children: ws(ls ? `${fH}coreItTook` : `${fH}coreItNeeds`)
          }), 0 === Ks.cost.length && (0, GD.jsx)("p", {
            className: "Baf2CoreHint",
            children: ws(`${fH}coreTierStart`)
          }), Ks.cost.length > 0 && (0, GD.jsx)(TH, {
            def: Ks,
            reached: ls,
            banked: ss => {
              var Qs;
              return function(ss, Qs, fs, Ts) {
                let ws = ss;
                for (let Ks = Qs + 2; Ks <= fs; Ks++) {
                  var Ds;
                  const ss = ys(Ks).cost.find((ss => ss.item === Ts)),
                    Qs = Math.min(ws, null !== (Ds = null === ss || void 0 === ss ? void 0 : ss.amount) && void 0 !== Ds ? Ds : 0);
                  if (Ks === fs) return Qs;
                  ws -= Qs
                }
                return 0
              }(null !== (Qs = Fs.get(ss)) && void 0 !== Qs ? Qs : 0, Ds, Ts, ss)
            },
            itemNames: fs
          }), Ks.charge && (0, GD.jsx)(QH, {
            charge: Ks.charge,
            reached: ls,
            itemNames: fs
          }), vs && (0, GD.jsxs)(GD.Fragment, {
            children: [(0, GD.jsx)("p", {
              className: "Baf2CoreHint",
              children: wH(ws, Ds)
            }), (0, GD.jsx)(XU, {
              message: Qs,
              itemNames: fs
            })]
          })]
        }), (0, GD.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, GD.jsx)("h3", {
            children: ws(ls ? `${fH}coreGave` : `${fH}coreLockedRewards`)
          }), (0, GD.jsx)(VU, {
            def: Ks,
            tier: Ts,
            itemNames: fs
          })]
        })]
      })
    }

    function FH(ss, Qs) {
      const {
        key: fs,
        params: Ts
      } = Bs(Qs - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return ss(`${fH}${fs}`, Ts)
    }
    const vH = "buildAFactory2Game:",
      UH = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      HH = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function aH(ss) {
      let {
        view: Qs,
        close: fs,
        askIslands: ws
      } = ss;
      const {
        t: Ds
      } = (0, dw.D)(), [Ks, ls] = (0, Ts.useState)(!1);
      (0, Ts.useEffect)((() => {
        if (!Ks) return;
        const ss = window.setTimeout((() => {
          ls(!1)
        }), 5e3);
        return () => {
          window.clearTimeout(ss)
        }
      }), [Ks]);
      const {
        message: Fs,
        itemNames: vs
      } = Qs, Us = Fs.baf2CoreTier, Hs = ys(Us), as = es(Us, Cs(Fs)), [As, Ms] = Fs.baf2CoreMachines, [ns, Ns] = Fs.baf2CoreBelts, cs = Fs.baf2CoreStorage, Gs = Fs.baf2CoreReady, [ks, hs] = (0, Ts.useState)(null), Zs = (null === ks || void 0 === ks ? void 0 : ks.at) === Us && ks.ready === Gs ? ks.tier : as ? Us + 1 : Us;
      let Ls = "coreTierLocked";
      Zs <= Us ? Ls = "coreTierReached" : Zs === Us + 1 && (Ls = "coreTierNext");
      const ds = Ds(`${vH}${ys(Zs).nameKey}`),
        ts = Zs === Us + 1 ? as : null,
        rs = Bs(Zs, {
          tier: Ls,
          stage: UH[Ls],
          atomic: HH[Ls]
        }),
        us = Ds(`${vH}${rs.key}`, {
          ...rs.params,
          name: ds
        }),
        Is = Bs(Us, Os),
        ps = Ds(`${vH}${Is.key}`, {
          ...Is.params,
          name: Ds(`${vH}${Hs.nameKey}`)
        });
      return (0, GD.jsx)(eK.d, {
        close: fs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, GD.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, GD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, GD.jsxs)("div", {
              children: [(0, GD.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Ds(`${vH}coreTitle`)
              }), void 0 !== Fs.baf2CoreIslandName && (0, GD.jsx)("p", {
                className: "Baf2CoreIsland",
                children: Fs.baf2CoreIslandName
              }), (0, GD.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, GD.jsx)("span", {
                  children: ps
                }), (0, GD.jsx)("span", {
                  className: kw()({
                    Full: As >= Ms
                  }),
                  children: Ds(`${vH}coreMachineCount`, {
                    amount: String(As),
                    total: String(Ms)
                  })
                }), (0, GD.jsx)("span", {
                  className: kw()({
                    Full: ns >= Ns
                  }),
                  children: Ds(`${vH}coreBeltCount`, {
                    amount: String(ns),
                    total: String(Ns)
                  })
                }), void 0 !== cs && (0, GD.jsx)("span", {
                  className: kw()({
                    Full: cs[0] >= cs[1]
                  }),
                  children: Ds(`${vH}coreStorageCount`, {
                    amount: String(cs[0]),
                    total: String(cs[1])
                  })
                })]
              })]
            }), (0, GD.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [Fs.baf2CoreIslands && (0, GD.jsx)(nK.h, {
                className: "Baf2CoreIslandsButton",
                disabled: Ks,
                onClick: () => {
                  ls(!0), ws()
                },
                children: Ds(`${vH}islandsOpenButton`)
              }), (0, GD.jsx)(nK.l, {
                onClick: fs
              })]
            })]
          }), (0, GD.jsx)(IU, {
            tier: Us,
            shown: Zs,
            aB: ss => {
              hs({
                tier: ss,
                at: Us,
                ready: Gs
              })
            }
          }), (0, GD.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [us, Zs > Us + 1 && (0, GD.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: FH(Ds, Zs)
            })]
          }), 6 === Zs && Zs > Us && (0, GD.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Ds(`${vH}coreStagesNote`)
          }), 11 === Zs && Zs > Us && (0, GD.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Ds(`${vH}coreAtomicNote`)
          }), ts && (0, GD.jsx)(KH, {
            message: Fs,
            itemNames: vs,
            next: ts
          }), !ts && (0, GD.jsx)(lH, {
            message: Fs,
            itemNames: vs,
            shown: Zs
          })]
        })
      })
    }
    const BH = {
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
    const OH = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: lD,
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

    function AH(ss) {
      return ss.baf2DropCometOreOnly ? "dropCometOre" : ss.baf2DropCometIsotope ? "seed" === ss.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function MH(ss) {
      let {
        message: Qs,
        quests: fs,
        close: ws,
        leave: Ds
      } = ss;
      const Ks = qK(),
        {
          t: ls
        } = (0, dw.D)(),
        Fs = (0, sU.i)(qw, fs.get()),
        vs = function(ss) {
          var Qs;
          if (!Is(ss.tutorial)) return null;
          const fs = ss.rows.find((ss => ss.current)),
            Ts = fs ? BH[fs.key] : void 0;
          return null !== (Qs = null !== Ts && void 0 !== Ts ? Ts : ss.side ? BH[ss.side.row.key] : void 0) && void 0 !== Qs ? Qs : null
        }(Fs),
        Us = null === Fs.tier || UD(Fs.tier),
        Hs = Us ? OH : OH.filter((ss => {
          let {
            item: Qs
          } = ss;
          return Qs !== lD
        })),
        [as, Bs] = (0, Ts.useState)(null),
        Os = null !== as && void 0 !== as ? as : !Qs.baf2DropFoundSalvage && Us,
        As = Qs.baf2DropRuinDistance,
        Ms = Qs.baf2DropComet,
        ys = Qs.baf2DropOldWorks,
        es = Qs.baf2DropGrove,
        ns = function(ss) {
          return 2 + Number(void 0 !== ss.baf2DropComet) + Number(!!ss.baf2DropOwedComet || void 0 !== ss.baf2DropOwedWaitMinutes) + Number(void 0 !== ss.baf2DropDigDistance) + Number(void 0 !== ss.baf2DropOldWorks) + Number(void 0 !== ss.baf2DropGrove)
        }(Qs),
        Ns = ss => {
          Ks.send(function(ss) {
            return `baf2drop ${ss}`
          }(ss)), Ds()
        };
      let cs = ls("buildAFactory2Game:dropRuinNone");
      if (null !== As) {
        let ss = Qs.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        Qs.baf2DropRuinOldWorks && (ss = "dropRuinOldWorks");
        const fs = void 0 === Qs.baf2DropRuinCluster ? ls("buildAFactory2Game:dropRuinOpen") : ls("buildAFactory2Game:dropRuinCluster", {
          count: String(Qs.baf2DropRuinCluster)
        });
        cs = `${ls(`buildAFactory2Game:${ss}`,{distance:String(As)})} ${fs}`
      }
      let Gs = ls("buildAFactory2Game:dropBelowDescription");
      void 0 !== Qs.baf2DropBelowLook && (Gs = ls("buildAFactory2Game:dropBelowLook", {
        look: ls(Qs.baf2DropBelowLook)
      }));
      const Cs = "buildAFactory2Game:wildsRegion_survivorGrove" === Qs.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        ks = ND(ls, 60 * function(ss) {
          const [Qs, fs] = (0, Ts.useState)((() => Date.now())), [ws, Ds] = (0, Ts.useState)(Qs);
          return (0, Ts.useEffect)((() => {
            const ss = Date.now();
            fs(ss), Ds(ss)
          }), [ss]), (0, Ts.useEffect)((() => {
            const ss = window.setInterval((() => {
              Ds(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(ss)
            }
          }), []), Math.max(1, ss.baf2DropRenewMinutes - Math.floor((ws - Qs) / 6e4))
        }(Qs)),
        hs = function(ss, Qs, fs) {
          return "ruin" === ss && !fs || "owed" === ss && !Qs.baf2DropOwedComet ? null : ss
        }(vs, Qs, null !== As),
        Zs = function(ss) {
          for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
          return kw()("Baf2DropTile", ...fs, {
            Wanted: hs === ss
          })
        };
      return (0, GD.jsx)(eK.d, {
        close: ws,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, GD.jsxs)("section", {
          className: kw()("Baf2Panel Baf2DropMap", {
            Many: ns >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, GD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, GD.jsxs)("div", {
              children: [(0, GD.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: ls("buildAFactory2Game:dropMapTitle")
              }), (0, GD.jsx)("p", {
                children: ls("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, GD.jsx)(nK.l, {
              onClick: ws
            })]
          }), (0, GD.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Ms && (0, GD.jsxs)(nK.B, {
              className: Zs("comet", "Baf2DropComet"),
              onClick: () => {
                Ns("comet")
              },
              children: [(0, GD.jsx)("strong", {
                children: ls("buildAFactory2Game:dropComet")
              }), (0, GD.jsx)("span", {
                children: ls(`buildAFactory2Game:${AH(Qs)}`, {
                  distance: String(Ms)
                })
              })]
            }), Qs.baf2DropOwedComet && (0, GD.jsxs)(nK.B, {
              className: Zs("owed", "Baf2DropComet"),
              onClick: () => {
                Ns("owed")
              },
              children: [(0, GD.jsx)("strong", {
                children: ls("buildAFactory2Game:dropOwedComet")
              }), (0, GD.jsx)("span", {
                children: Qs.baf2DropOwedIsotope ? ls("buildAFactory2Game:dropOwedIsotopeDescription") : ls("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== Qs.baf2DropOwedWaitMinutes && (0, GD.jsxs)(nK.B, {
              className: Zs("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, GD.jsx)("strong", {
                children: ls("buildAFactory2Game:dropOwedComet")
              }), (0, GD.jsx)("span", {
                children: ls("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(Qs.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, GD.jsxs)(nK.h, {
              className: Zs("below"),
              onClick: () => {
                Ns("below")
              },
              children: [(0, GD.jsx)("strong", {
                children: ls("buildAFactory2Game:dropBelow")
              }), (0, GD.jsx)("span", {
                children: Gs
              })]
            }), void 0 !== Qs.baf2DropDigDistance && (0, GD.jsxs)(nK.v, {
              className: Zs("dig"),
              onClick: () => {
                Ns("dig")
              },
              children: [(0, GD.jsx)("strong", {
                children: ls("buildAFactory2Game:dropDig")
              }), (0, GD.jsx)("span", {
                children: ls("buildAFactory2Game:dropDigDescription", {
                  distance: String(Qs.baf2DropDigDistance),
                  y: nD(Qs.baf2DropDigY)
                })
              })]
            }), void 0 !== es && (0, GD.jsxs)(nK.v, {
              className: Zs("grove", "Baf2DropGrove"),
              onClick: () => {
                Ns("grove")
              },
              children: [(0, GD.jsx)("strong", {
                children: ls("buildAFactory2Game:dropGrove")
              }), (0, GD.jsx)("span", {
                children: ls(`buildAFactory2Game:${Cs}`, {
                  distance: String(es)
                })
              })]
            }), (0, GD.jsxs)(nK.o, {
              className: Zs("ruin"),
              disabled: null === As,
              onClick: () => {
                Ns("ruin")
              },
              children: [(0, GD.jsx)("strong", {
                children: ls("buildAFactory2Game:dropRuin")
              }), (0, GD.jsx)("span", {
                children: cs
              })]
            }), void 0 !== ys && (0, GD.jsxs)(nK.J, {
              className: Zs("works"),
              onClick: () => {
                Ns("works")
              },
              children: [(0, GD.jsx)("strong", {
                children: ls("buildAFactory2Game:dropOldWorks")
              }), (0, GD.jsx)("span", {
                children: ls("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(ys)
                })
              })]
            })]
          }), (0, GD.jsx)("p", {
            className: "Baf2DropRenew",
            children: ls("buildAFactory2Game:dropRenew", {
              time: ks
            })
          }), (0, GD.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Os,
            onToggle: ss => {
              ss.currentTarget.open !== Os && Bs(ss.currentTarget.open)
            },
            children: [(0, GD.jsx)("summary", {
              children: ls("buildAFactory2Game:dropSalvageWhat")
            }), (0, GD.jsx)("p", {
              children: ls("buildAFactory2Game:dropSalvageIntro")
            }), (0, GD.jsx)("ul", {
              children: Hs.map((ss => {
                let {
                  item: Qs,
                  nameKey: fs,
                  useKey: Ts,
                  params: ws
                } = ss;
                return (0, GD.jsxs)("li", {
                  children: [(0, GD.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, GD.jsx)(Jw.e, {
                      itemName: Qs,
                      amount: 0
                    })
                  }), (0, GD.jsxs)("span", {
                    children: [(0, GD.jsx)("strong", {
                      children: ls(fs)
                    }), ": ", ls(Ts, ws)]
                  })]
                }, Qs)
              }))
            })]
          })]
        })
      })
    }
    const yH = "buildAFactory2Game:";

    function eH(ss, Qs) {
      return ss.sendIslandEdit(`baf2coopleave ${Qs.baf2IslandId}`)
    }

    function nH(ss) {
      let {
        card: Qs,
        canRename: fs,
        done: ws,
        t: Ds
      } = ss;
      const Ks = qK(),
        [ls, Fs] = (0, Ts.useState)(Qs.baf2IslandName),
        vs = ev(ls),
        Us = "" === vs || nv(vs),
        Hs = () => {
          !Us && fs && (vs !== Qs.baf2IslandName ? ws(Ks.sendIslandEdit(`baf2islandrename ${Qs.baf2IslandId} ${vs}`)) : ws(null))
        },
        as = () => {
          ws(null)
        };
      return (0, GD.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Ev(as),
        children: [(0, GD.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Ds(`${yH}islandsRenameLabel`), (0, GD.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: ls,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: zv,
            onChange: ss => {
              Fs(ss.target.value)
            },
            ...Vv(Hs, as)
          })]
        }), "" === vs && (0, GD.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Ds(`${yH}islandsRenameEmpty`)
        }), nv(vs) && (0, GD.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Ds(`${yH}islandsNameReserved`)
        }), (0, GD.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, GD.jsx)(nK.v, {
            disabled: Us || !fs,
            onClick: Hs,
            children: Ds(`${yH}islandsRenameSave`)
          }), (0, GD.jsx)(nK.h, {
            onClick: as,
            children: Ds(`${yH}islandsCancel`)
          })]
        })]
      })
    }

    function NH(ss) {
      let {
        card: Qs,
        canDelete: fs,
        done: ws,
        t: Ds
      } = ss;
      const Ks = qK(),
        [ls, Fs] = (0, Ts.useState)(""),
        vs = function(ss, Qs) {
          return ev(ss).toLowerCase() === ev(Qs).toLowerCase()
        }(ls, Qs.baf2IslandName),
        Us = () => {
          vs && fs && ws(Ks.sendIslandEdit(`baf2islanddelete ${Qs.baf2IslandId}`))
        },
        Hs = () => {
          ws(null)
        },
        as = tv("name"),
        [Bs, Os = ""] = Ds(`${yH}islandsDeleteConfirm`, {
          name: as
        }).split(as);
      return (0, GD.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Ev(Hs),
        children: [(0, GD.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, GD.jsxs)("span", {
            children: [Bs, (0, GD.jsx)("strong", {
              children: Qs.baf2IslandName
            }), Os]
          }), (0, GD.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: ls,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: zv,
            onChange: ss => {
              Fs(ss.target.value)
            },
            ...Vv(Us, Hs)
          })]
        }), xv(Qs) && (0, GD.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ds(`${yH}islandsDeleteLeftBack`)
        }), (0, GD.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, GD.jsx)(nK.J, {
            disabled: !vs || !fs,
            onClick: Us,
            children: Ds(`${yH}islandsDeleteForGood`)
          }), (0, GD.jsx)(nK.h, {
            onClick: Hs,
            children: Ds(`${yH}islandsCancel`)
          })]
        })]
      })
    }

    function cH(ss) {
      let {
        members: Qs,
        t: fs
      } = ss;
      const Ts = Qs.length;
      return (0, GD.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, GD.jsxs)("span", {
          children: [1 === Ts ? fs(`${yH}islandsPlayersOne`) : fs(`${yH}islandsPlayers`, {
            count: String(Ts)
          }), " "]
        }), Qs.map(((ss, Qs) => (0, GD.jsxs)("span", {
          className: kw()("Baf2IslandMember", {
            Here: ss.baf2MemberHere
          }),
          title: ss.baf2MemberHere ? fs(`${yH}islandsPlayerHere`) : void 0,
          children: [ss.baf2MemberName, Qs < Ts - 1 ? ", " : ""]
        }, ss.baf2MemberKey)))]
      })
    }

    function GH(ss) {
      let {
        card: Qs,
        answered: fs,
        nowMs: ws,
        t: Ds
      } = ss;
      const Ks = qK(),
        [ls, Fs] = (0, Ts.useState)(new Map),
        vs = xv(Qs);
      if (!vs) return null;
      return (0, GD.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, GD.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Ds(`${yH}islandsLeftTitle`)
        }), (0, GD.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: vs.left.map((ss => {
            const Ts = ss.baf2LeftKey,
              Us = mv(ls.get(Ts), fs, ws),
              Hs = function(ss) {
                return 1 === ss ? [`${Ov}islandsLeftItemsOne`] : [`${Ov}islandsLeftItems`, {
                  count: String(ss)
                }]
              }(ss.baf2LeftItems);
            return (0, GD.jsx)("li", {
              className: kw()("Baf2IslandPerson", {
                Pending: Us
              }),
              children: (0, GD.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, GD.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ss.baf2LeftName
                }), (0, GD.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Ds(Hs[0], Hs[1])
                }), vs.claim && (0, GD.jsx)(nK.v, {
                  className: "Baf2IslandPersonButton",
                  disabled: Us,
                  onClick: () => {
                    (ss => {
                      const fs = Ks.sendIslandEdit(`baf2coopclaim ${Qs.baf2IslandId} ${ss}`);
                      Fs((Qs => new Map(Qs).set(ss, {
                        atMs: Date.now(),
                        answer: fs
                      })))
                    })(Ts)
                  },
                  children: Ds(`${yH}islandsClaim`)
                })]
              })
            }, Ts)
          }))
        }), vs.goThere && (0, GD.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ds(`${yH}islandsClaimGoThere`)
        })]
      })
    }

    function jH(ss) {
      let {
        card: Qs,
        view: fs,
        blocked: ws,
        maxIslands: Ds,
        answered: Ks,
        nowMs: ls,
        done: Fs,
        openSocial: vs,
        t: Us
      } = ss;
      const Hs = qK(),
        [as, Bs] = (0, Ts.useState)(new Map),
        [Os, As] = (0, Ts.useState)(new Map),
        [Ms, ys] = (0, Ts.useState)(null),
        es = (0, Ts.useRef)(null);
      Wv(es);
      const ns = Qs.baf2IslandId,
        Ns = Qs.baf2IslandCoop,
        cs = null !== Ns && void 0 !== Ns && Ns.baf2CoopMembers.some((ss => ss.baf2MemberKey === Ms)) ? Ms : null,
        Gs = function(ss, Qs) {
          const fs = ss.baf2IslandCoop;
          return fs && qv(fs) || null !== Qs ? void 0 : ss.baf2IslandInvitable
        }(Qs, ws),
        Cs = function(ss, Qs) {
          const fs = ss.baf2IslandCoop;
          return fs && qv(fs) ? {
            key: `${Ov}islandsCoopFull`,
            params: {
              max: String(fs.baf2CoopMax)
            }
          } : void 0 !== ss.baf2IslandInvitable && null === Qs || fs && !fs.baf2CoopManageHere ? null : "degraded" === Qs || "stuck" === Qs ? {
            key: `${Ov}islandsInviteNotLoaded`
          } : null === Qs || function(ss) {
            return "notHome" === ss || "wilds" === ss || "visiting" === ss
          }(Qs) || jv(Qs) ? {
            key: `${Ov}islandsInviteGoThere`
          } : {
            key: `${Ov}islandsInviteBusy`
          }
        }(Qs, ws),
        ks = () => {
          var ss;
          ys(null), null === (ss = es.current) || void 0 === ss || ss.focus()
        };
      return (0, GD.jsxs)("div", {
        ref: es,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Ev(null === cs ? Fs : ks),
        children: [Ns && (0, GD.jsxs)(GD.Fragment, {
          children: [(0, GD.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Us(`${yH}islandsPlayersTitle`, {
              count: String(Ns.baf2CoopMembers.length),
              max: String(Ns.baf2CoopMax)
            })
          }), (0, GD.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: Ns.baf2CoopMembers.map(((ss, Qs) => {
              const Ts = ss.baf2MemberKey,
                ws = mv(as.get(Ts), Ks, ls);
              return (0, GD.jsxs)("li", {
                className: kw()("Baf2IslandPerson", {
                  Pending: ws
                }),
                children: [(0, GD.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, GD.jsx)("span", {
                    className: kw()("Baf2IslandPersonName", {
                      Here: ss.baf2MemberHere
                    }),
                    children: ss.baf2MemberName
                  }), ss.baf2MemberHere && (0, GD.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Us(`${yH}islandsPlayerHere`)
                  }), 0 === Qs && (0, GD.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Us(`${yH}islandsPlayerOwner`)
                  }), fs.remove && Qs > 0 && !ws && cs !== Ts && (0, GD.jsx)(nK.M, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var ss;
                      ys(Ts), null === (ss = es.current) || void 0 === ss || ss.focus()
                    },
                    children: Us(`${yH}islandsRemove`)
                  })]
                }), cs === Ts && (0, GD.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, GD.jsx)("p", {
                    children: Jv(Us, `${yH}islandsRemoveConfirm`, {
                      player: ss.baf2MemberName
                    })
                  }), (0, GD.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, GD.jsx)(nK.J, {
                      onClick: () => {
                        (ss => {
                          const Qs = Hs.sendIslandEdit(`baf2coopremove ${ns} ${ss.baf2MemberKey}`);
                          Bs((fs => new Map(fs).set(ss.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: Qs
                          }))), ks()
                        })(ss)
                      },
                      children: Us(`${yH}islandsRemoveYes`)
                    }), (0, GD.jsx)(nK.h, {
                      onClick: ks,
                      children: Us(`${yH}islandsCancel`)
                    })]
                  })]
                })]
              }, Ts)
            }))
          })]
        }), (void 0 !== Gs || null !== Cs) && (0, GD.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Us(`${yH}islandsInviteTitle`)
        }), !Ns && (void 0 !== Gs || null !== Cs) && (0, GD.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Us(`${yH}islandsInviteShareNote`)
        }), 0 === (null === Gs || void 0 === Gs ? void 0 : Gs.length) && (0, GD.jsx)(CH, {
          openSocial: vs,
          t: Us
        }), void 0 !== Gs && Gs.length > 0 && (0, GD.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Gs.map((ss => {
            const Qs = !0 === ss.baf2InvitableSent || mv(Os.get(ss.baf2InvitableId), Ks, ls);
            return (0, GD.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, GD.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, GD.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ss.baf2InvitableName
                }), ss.baf2InvitableFull && !Qs && (0, GD.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Us(`${yH}islandsInviteTheirFull`, {
                    max: String(Ds)
                  })
                }), (Qs || !ss.baf2InvitableFull) && (0, GD.jsx)(nK.v, {
                  className: "Baf2IslandPersonButton",
                  disabled: Qs,
                  onClick: () => {
                    (ss => {
                      const Qs = Hs.sendIslandEdit(`baf2coopinvite ${ns} ${ss}`);
                      As((fs => new Map(fs).set(ss, {
                        atMs: Date.now(),
                        answer: Qs
                      })))
                    })(ss.baf2InvitableId)
                  },
                  children: Us(Qs ? `${yH}islandsInvited` : `${yH}islandsInvite`)
                })]
              })
            }, ss.baf2InvitableId)
          }))
        }), Cs && (0, GD.jsx)(Pv, {
          note: Cs,
          t: Us
        }), (0, GD.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, GD.jsx)(nK.h, {
            onClick: Fs,
            children: Us(`${yH}islandsDone`)
          })
        })]
      })
    }

    function CH(ss) {
      let {
        openSocial: Qs,
        t: fs
      } = ss;
      return (0, GD.jsxs)(GD.Fragment, {
        children: [(0, GD.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: fs(Qs ? `${yH}islandsInviteNobody` : `${yH}islandsInviteNobodyGuest`)
        }), Qs && (0, GD.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, GD.jsx)(nK.h, {
            onClick: Qs,
            children: fs("socialBar:social")
          })
        })]
      })
    }

    function kH(ss) {
      let {
        className: Qs,
        text: fs,
        ConfirmButton: ws,
        confirmLabel: Ds,
        canConfirm: Ks,
        send: ls,
        done: Fs,
        t: vs
      } = ss;
      const Us = (0, Ts.useRef)(null);
      Wv(Us);
      const Hs = () => {
        Fs(null)
      };
      return (0, GD.jsxs)("div", {
        ref: Us,
        tabIndex: -1,
        className: kw()("Baf2IslandForm", Qs),
        ...Ev(Hs),
        children: [(0, GD.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: fs
        }), (0, GD.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, GD.jsx)(ws, {
            disabled: !Ks,
            onClick: () => {
              Ks && Fs(ls())
            },
            children: Ds
          }), (0, GD.jsx)(nK.h, {
            onClick: Hs,
            children: vs(`${yH}islandsCancel`)
          })]
        })]
      })
    }

    function hH(ss) {
      return "hidden" !== ss
    }

    function ZH(ss) {
      var Qs, fs;
      let {
        card: ws,
        keepOwn: Ds,
        blocked: Ks,
        maxIslands: ls,
        serverNowMs: Fs,
        nowMs: vs,
        actions: Us,
        full: Hs,
        waits: as,
        answered: Bs,
        mode: Os,
        setMode: As,
        pending: Ms,
        onSent: ys,
        switchTo: es,
        leave: ns,
        coopOn: Ns,
        openSocial: cs,
        t: Gs
      } = ss;
      const Cs = qK(),
        ks = ws.baf2IslandActive,
        hs = ks ? null : function(ss, Qs) {
          if (ss <= 0) return null;
          const fs = Qs - ss;
          if (fs < AD) return [`${Ov}islandsPlayedJustNow`];
          if (fs < Av) return [`${Ov}islandsPlayedMinutes`, {
            minutes: String(Math.floor(fs / AD))
          }];
          if (fs < Mv) return [`${Ov}islandsPlayedHours`, {
            hours: String(Math.floor(fs / Av))
          }];
          const Ts = Math.floor(fs / Mv);
          return 1 === Ts ? [`${Ov}islandsPlayedDay`] : [`${Ov}islandsPlayedDays`, {
            days: String(Ts)
          }]
        }(ws.baf2IslandLastPlayedMs, Fs),
        Zs = void 0 === (Ls = ws.baf2IslandItems) ? null : 0 === Ls ? [`${Ov}islandsItemsNone`] : 1 === Ls ? [`${Ov}islandsItemsOne`] : [`${Ov}islandsItems`, {
          count: String(Ls)
        }];
      var Ls;
      const ds = function(ss) {
          return ss ? 1 === ss ? [`${Ov}islandsWaitingOne`] : [`${Ov}islandsWaiting`, {
            count: String(ss)
          }] : null
        }(ws.baf2IslandWaiting),
        ts = ws.baf2IslandUnreadable,
        rs = ws.baf2IslandCoop,
        us = pv(ws, Us, Ds, Hs, Ns, Ks),
        Is = (0, Ts.useRef)(null);
      Yv(null !== Os, Is);
      const ps = () => {
          var ss;
          As(null), null === (ss = Is.current) || void 0 === ss || ss.focus()
        },
        xs = (ss, Qs) => {
          ps(), null !== ss && ys(ss, Qs)
        },
        qs = (ss, Qs) => Gs(`${yH}${ss}`, {
          time: ND(Gs, Qs)
        });
      return (0, GD.jsxs)("li", {
        ref: Is,
        tabIndex: -1,
        className: kw()("Baf2IslandCard", {
          Active: ks,
          Pending: Ms,
          Shared: void 0 !== rs
        }),
        children: [(0, GD.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, GD.jsx)("strong", {
            className: "Baf2IslandName",
            children: ws.baf2IslandName
          }), ks && (0, GD.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Gs(`${yH}islandsOnThis`)
          }), rs && (0, GD.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Gs(`${yH}islandsShared`)
          })]
        }), "member" === (null === rs || void 0 === rs ? void 0 : rs.baf2CoopRole) && (0, GD.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Jv(Gs, `${yH}islandsSharedBy`, {
            owner: rs.baf2CoopOwner
          })
        }), void 0 !== ts && (0, GD.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Gs("newer" === ts ? `${yH}islandsUnreadable` : `${yH}islandsDamaged`)
        }), "corrupt" === ts && Hs && (0, GD.jsx)("p", {
          className: "Baf2IslandStats",
          children: Gs(`${yH}islandsDamagedFull`)
        }), void 0 === ts && (0, GD.jsxs)(GD.Fragment, {
          children: [(0, GD.jsx)(Rv, {
            tier: ws.baf2IslandTier,
            t: Gs
          }), (0, GD.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, GD.jsx)("span", {
              children: 1 === ws.baf2IslandQuestsDone ? Gs(`${yH}islandsQuestsDoneOne`) : Gs(`${yH}islandsQuestsDone`, {
                count: String(ws.baf2IslandQuestsDone)
              })
            }), (0, GD.jsx)("span", {
              children: 1 === ws.baf2IslandMachines ? Gs(`${yH}islandsMachinesOne`) : Gs(`${yH}islandsMachines`, {
                count: String(ws.baf2IslandMachines)
              })
            }), Zs && (0, GD.jsx)("span", {
              children: Gs(Zs[0], Zs[1])
            }), ds && (0, GD.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Gs(ds[0], ds[1])
            }), hs && (0, GD.jsx)("span", {
              children: Gs(hs[0], hs[1])
            })]
          })]
        }), rs && void 0 === rs.baf2CoopState && "people" !== Os && (0, GD.jsx)(cH, {
          members: rs.baf2CoopMembers,
          t: Gs
        }), null === Os && (0, GD.jsx)(GH, {
          card: ws,
          answered: Bs,
          nowMs: vs,
          t: Gs
        }), us.note && (0, GD.jsx)(Pv, {
          note: us.note,
          className: kw()({
            Unreachable: void 0 !== (null === rs || void 0 === rs ? void 0 : rs.baf2CoopState)
          }),
          t: Gs
        }), "rename" === Os && (0, GD.jsx)(nH, {
          card: ws,
          canRename: "enabled" === us.rename,
          done: xs,
          t: Gs
        }), "delete" === Os && (0, GD.jsx)(NH, {
          card: ws,
          canDelete: "enabled" === us.delete,
          done: ss => {
            xs(ss, rs ? "delete" : void 0)
          },
          t: Gs
        }), "people" === Os && (0, GD.jsx)(jH, {
          card: ws,
          view: us,
          blocked: Ks,
          maxIslands: ls,
          answered: Bs,
          nowMs: vs,
          done: ps,
          openSocial: cs,
          t: Gs
        }), "leave" === Os && (0, GD.jsx)(kH, {
          className: "Leave",
          text: Jv(Gs, `${yH}islandsLeaveConfirm`, {
            island: ws.baf2IslandName,
            owner: null !== (Qs = null === (fs = ws.baf2IslandCoop) || void 0 === fs ? void 0 : fs.baf2CoopOwner) && void 0 !== Qs ? Qs : ""
          }),
          ConfirmButton: nK.J,
          confirmLabel: Gs(`${yH}islandsLeaveYes`),
          canConfirm: "enabled" === us.leave,
          send: () => eH(Cs, ws),
          done: ss => {
            xs(ss, "leave"), null !== ss && ks && ns()
          },
          t: Gs
        }), "unshare" === Os && (0, GD.jsx)(kH, {
          className: "Unshare",
          text: Jv(Gs, `${yH}islandsStopSharingConfirm`, {
            island: ws.baf2IslandName
          }),
          ConfirmButton: nK.v,
          confirmLabel: Gs(`${yH}islandsStopSharing`),
          canConfirm: "enabled" === us.unshare,
          send: () => Cs.sendIslandEdit(`baf2coopunshare ${ws.baf2IslandId}`),
          done: ss => {
            xs(ss), null !== ss && ns()
          },
          t: Gs
        }), null === Os && !Ms && (0, GD.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": ws.baf2IslandName,
          children: [hH(us.switch) && (0, GD.jsx)(nK.v, {
            disabled: "enabled" !== us.switch,
            onClick: es,
            children: "tryAgain" === us.switchLabel ? Gs(`${yH}islandsTryAgain`) : as.switch > 0 ? qs("islandsSwitchIn", as.switch) : Gs(`${yH}islandsSwitch`)
          }), hH(us.rename) && (0, GD.jsx)(nK.h, {
            disabled: "enabled" !== us.rename,
            onClick: () => {
              As("rename")
            },
            children: Gs(`${yH}islandsRename`)
          }), hH(us.people) && (0, GD.jsx)(nK.h, {
            disabled: "enabled" !== us.people,
            onClick: () => {
              As("people")
            },
            children: Gs("players" === us.peopleLabel ? `${yH}islandsPlayersButton` : `${yH}islandsInviteButton`)
          }), hH(us.unshare) && (0, GD.jsx)(nK.h, {
            disabled: "enabled" !== us.unshare,
            onClick: () => {
              As("unshare")
            },
            children: Gs(`${yH}islandsStopSharing`)
          }), hH(us.dismiss) && (0, GD.jsx)(nK.h, {
            disabled: "enabled" !== us.dismiss,
            onClick: () => {
              ys(eH(Cs, ws), "dismiss"), ks && ns()
            },
            children: Gs(`${yH}islandsDismiss`)
          }), hH(us.leave) && (0, GD.jsx)(nK.M, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== us.leave,
            onClick: () => {
              As("leave")
            },
            children: ks && as.switch > 0 ? qs("islandsLeaveIn", as.switch) : Gs(`${yH}islandsLeave`)
          }), hH(us.delete) && (0, GD.jsx)(nK.M, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== us.delete,
            onClick: () => {
              As("delete")
            },
            children: as.change > 0 && us.deleteWaits ? qs("islandsDeleteIn", as.change) : Gs(`${yH}islandsDelete`)
          })]
        })]
      })
    }
    const LH = "buildAFactory2Game:";

    function dH(ss) {
      let {
        invite: Qs,
        actions: fs,
        full: ws,
        maxIslands: Ds,
        waitSeconds: Ks,
        focus: ls,
        focused: Fs,
        join: vs,
        decline: Us,
        t: Hs
      } = ss;
      const [as, Bs] = (0, Ts.useState)(!1), Os = (0, Ts.useRef)(null);
      Yv(as, Os), (0, Ts.useEffect)((() => {
        var ss;
        ls && (Bs(!0), null === (ss = Os.current) || void 0 === ss || ss.focus(), Fs())
      }), [ls, Fs]);
      const As = function(ss, Qs, fs, Ts, ws) {
          return fs ? {
            join: !1,
            note: {
              key: `${Ov}islandsJoinTooMany`,
              params: {
                max: String(Ts)
              }
            }
          } : ss.baf2InvitePlayers >= ws ? {
            join: !1,
            note: {
              key: `${Ov}islandsJoinFull`
            }
          } : {
            join: Qs.switch,
            note: null
          }
        }(Qs, fs, ws, Ds, 10),
        Ms = Qs.baf2InviteIsland,
        ys = Qs.baf2InvitePlayers,
        es = () => {
          var ss;
          Bs(!1), null === (ss = Os.current) || void 0 === ss || ss.focus()
        },
        ns = Ks > 0 && null === As.note ? Hs(`${LH}islandsJoinIn`, {
          time: ND(Hs, Ks)
        }) : Hs(`${LH}islandsJoin`);
      return (0, GD.jsxs)("li", {
        ref: Os,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...as ? Ev(es) : {},
        children: [(0, GD.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, GD.jsx)("strong", {
            className: "Baf2IslandName",
            children: Ms
          })
        }), (0, GD.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Jv(Hs, `${LH}islandsInvitedBy`, {
            owner: Qs.baf2InviteOwner
          })
        }), (0, GD.jsx)(Rv, {
          tier: Qs.baf2InviteTier,
          t: Hs
        }), (0, GD.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, GD.jsx)("span", {
            children: 1 === ys ? Hs(`${LH}islandsPlayersCountOne`) : Hs(`${LH}islandsPlayersCount`, {
              count: String(ys)
            })
          })
        }), As.note && (0, GD.jsx)(Pv, {
          note: As.note,
          t: Hs
        }), as && (0, GD.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Jv(Hs, `${LH}islandsJoinConfirm`, {
            island: Ms
          })
        }), !as && (0, GD.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Ms,
          children: [(0, GD.jsx)(nK.v, {
            disabled: !As.join,
            onClick: () => {
              var ss;
              Bs(!0), null === (ss = Os.current) || void 0 === ss || ss.focus()
            },
            children: ns
          }), (0, GD.jsx)(nK.h, {
            onClick: Us,
            children: Hs(`${LH}islandsDecline`)
          })]
        }), as && (0, GD.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, GD.jsx)(nK.v, {
            disabled: !As.join,
            onClick: vs,
            children: Hs(`${LH}islandsJoinYes`)
          }), (0, GD.jsx)(nK.h, {
            onClick: es,
            children: Hs(`${LH}islandsCancel`)
          })]
        })]
      })
    }

    function tH(ss) {
      let {
        invites: Qs,
        actions: fs,
        full: Ts,
        maxIslands: ws,
        waitSeconds: Ds,
        focus: Ks,
        focused: ls,
        leave: Fs,
        declined: vs,
        t: Us
      } = ss;
      const Hs = qK();
      return (0, GD.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, GD.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Us(`${LH}islandsInvitesTitle`)
        }), (0, GD.jsx)("ul", {
          className: "Baf2IslandCards",
          children: Qs.map((ss => {
            const Qs = ss.baf2InviteId;
            return (0, GD.jsx)(dH, {
              invite: ss,
              actions: fs,
              full: Ts,
              maxIslands: ws,
              waitSeconds: Ds,
              focus: Ks === Qs,
              focused: ls,
              join: () => {
                Hs.send(`baf2coopaccept ${Qs}`), Fs()
              },
              decline: () => {
                Hs.send(`baf2coopdecline ${Qs}`), vs(Qs)
              },
              t: Us
            }, Qs)
          }))
        })]
      })
    }
    const JH = "buildAFactory2Game:";

    function rH(ss) {
      let {
        cards: Qs,
        activeName: fs,
        canStart: ws,
        waitSeconds: Ds,
        leave: Ks,
        t: ls
      } = ss;
      const Fs = qK(),
        [vs, Us] = (0, Ts.useState)(!1),
        [Hs, as] = (0, Ts.useState)(""),
        Bs = (0, Ts.useRef)(null);
      Yv(vs, Bs), (0, Ts.useEffect)((() => {
        var ss;
        vs && (null === (ss = Bs.current) || void 0 === ss || ss.focus())
      }), [vs]);
      const Os = Nv(Qs),
        As = ev(Hs),
        Ms = nv(As),
        ys = () => {
          ws && !Ms && (Fs.send("" === As || As === Os ? Ps : `${Ps} ${As}`), Ks())
        },
        es = () => {
          var ss;
          Us(!1), null === (ss = Bs.current) || void 0 === ss || ss.focus()
        };
      return (0, GD.jsxs)("li", {
        ref: Bs,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...vs ? Ev(es) : {},
        children: [(0, GD.jsx)("strong", {
          className: "Baf2IslandName",
          children: ls(`${JH}islandsNewTitle`)
        }), !vs && (0, GD.jsx)("p", {
          className: "Baf2IslandStats",
          children: ls(`${JH}islandsNewNote`)
        }), vs && (0, GD.jsxs)(GD.Fragment, {
          children: [(0, GD.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: Jv(ls, `${JH}islandsNewConfirm`, {
              name: fs
            })
          }), (0, GD.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [ls(`${JH}islandsNewNameLabel`), (0, GD.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: Hs,
              placeholder: Os,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: zv,
              onChange: ss => {
                as(ss.target.value)
              },
              ...Vv(ys, es)
            })]
          }), Ms && (0, GD.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: ls(`${JH}islandsNameReserved`)
          })]
        }), (0, GD.jsxs)("div", {
          className: kw()("Baf2IslandButtons", {
            Stacked: vs
          }),
          children: [(0, GD.jsx)(nK.v, {
            disabled: !ws || vs && Ms,
            onClick: () => {
              if (!vs) return as(Os), void Us(!0);
              ys()
            },
            children: Ds > 0 ? ls(`${JH}islandsNewIn`, {
              time: ND(ls, Ds)
            }) : ls(vs ? `${JH}islandsNewConfirmButton` : `${JH}islandsNew`)
          }), vs && (0, GD.jsx)(nK.h, {
            onClick: es,
            children: ls(`${JH}islandsCancel`)
          })]
        })]
      })
    }

    function uH(ss) {
      var Qs, fs;
      let {
        message: ws,
        arrivedAtMs: Ds,
        close: Ks,
        leave: ls,
        openSocial: Fs
      } = ss;
      const vs = qK(),
        {
          t: Us
        } = (0, dw.D)(),
        Hs = Xv(1e3),
        [as, Bs] = (0, Ts.useState)(null),
        [Os, As] = (0, Ts.useState)(new Map),
        [Ms, ys] = (0, Ts.useState)(new Set),
        es = ws.baf2IslandCards,
        ns = function(ss, Qs, fs, Ts) {
          return (null !== ss && void 0 !== ss ? ss : []).filter((ss => Qs + ss.baf2InviteLeftMs > fs && !Ts.has(ss.baf2InviteId)))
        }(ws.baf2IslandsInvites, Ds, Hs, Ms),
        Ns = ns.map((ss => ss.baf2InviteId)).join(" "),
        cs = (0, Ts.useRef)(null),
        Gs = gv(cs);
      bv(), (0, Ts.useEffect)((() => {
        var ss, Qs;
        null !== (ss = cs.current) && void 0 !== ss && ss.contains(document.activeElement) || (null === (Qs = cs.current) || void 0 === Qs || Qs.focus())
      }), [ws, Ns]), (0, Ts.useEffect)((() => {
        As((ss => function(ss, Qs, fs, Ts) {
          const ws = new Map;
          for (const Ds of Qs) {
            const Qs = ss.get(Ds.baf2IslandId);
            Qs && (void 0 !== Qs.untilGone || Ts < Qs.answer) && Zv(Qs, Ds, fs) && ws.set(Ds.baf2IslandId, Qs)
          }
          return ws.size === ss.size ? ss : ws
        }(ss, ws.baf2IslandCards, Date.now(), ws.baf2IslandsAnswered)))
      }), [ws]);
      const Cs = yv(Ds, ws.baf2IslandsWaitMs, Hs),
        ks = ws.baf2IslandsBlocked,
        hs = Cv(ks, Cs),
        Zs = function(ss, Qs) {
          const fs = Cv(ss, 0);
          return {
            switch: fs.switch ? Qs : 0,
            change: fs.change ? Qs : 0
          }
        }(ks, Cs),
        Ls = es.length >= ws.baf2IslandsMax,
        ds = es.length > 0,
        ts = function(ss, Qs, fs) {
          return ss + Math.max(0, fs - Qs)
        }(ws.baf2IslandsNowMs, Ds, Hs),
        rs = null !== (Qs = null === (fs = es.find((ss => ss.baf2IslandActive))) || void 0 === fs ? void 0 : fs.baf2IslandName) && void 0 !== Qs ? Qs : "",
        us = function(ss) {
          const Qs = ss.filter(Iv).length;
          return Qs <= 1 && Qs < ss.length
        }(es),
        Is = !0 === ws.baf2IslandsCoop,
        ps = function(ss, Qs) {
          const fs = ss.find((ss => ss.baf2IslandActive)),
            Ts = null === fs || void 0 === fs ? void 0 : fs.baf2IslandCoop;
          return fs && "member" === (null === Ts || void 0 === Ts ? void 0 : Ts.baf2CoopRole) ? {
            key: `${Ov}islandsKeepOwnMember`,
            names: {
              owner: Ts.baf2CoopOwner,
              island: fs.baf2IslandName
            }
          } : {
            key: Qs ? `${Ov}islandsKeepOwn` : `${Ov}islandsKeepOwnSolo`
          }
        }(es, Is),
        [xs, qs] = (0, Ts.useState)(null);
      (0, Ts.useEffect)((() => {
        void 0 !== ws.baf2IslandsFocusInvite && qs(ws.baf2IslandsFocusInvite)
      }), [ws]);
      const ms = (0, Ts.useCallback)((() => {
          qs(null)
        }), []),
        is = as ? es.find((ss => ss.baf2IslandId === as.id)) : void 0,
        Vs = as && is && "hidden" !== pv(is, hs, us, Ls, Is, ks)[as.mode] ? as : null;
      return (0, GD.jsx)(eK.d, {
        close: Ks,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, GD.jsxs)("section", {
          ref: cs,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Gs ? {
            marginTop: `${Gs.marginTop}px`,
            maxHeight: `${Gs.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, GD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, GD.jsxs)("div", {
              children: [(0, GD.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Us(`${JH}islandsTitle`)
              }), ds && (0, GD.jsx)("p", {
                children: Us(`${JH}islandsSubtitle`, {
                  count: String(es.length),
                  max: String(ws.baf2IslandsMax)
                })
              })]
            }), (0, GD.jsx)(nK.l, {
              ariaLabel: Us(`${JH}islandsClose`),
              onClick: Ks
            })]
          }), (0, GD.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== ks && (0, GD.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: Jv(Us, cv(ks, Gv(es)), {
                island: rs
              })
            }), ds && ns.length > 0 && (0, GD.jsx)(tH, {
              invites: ns,
              actions: hs,
              full: Ls,
              maxIslands: ws.baf2IslandsMax,
              waitSeconds: Zs.switch,
              focus: xs,
              focused: ms,
              leave: ls,
              declined: ss => {
                ys((Qs => new Set(Qs).add(ss)))
              },
              t: Us
            }), ds && (0, GD.jsxs)(GD.Fragment, {
              children: [Ls && (0, GD.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Us(`${JH}islandsFull`, {
                  max: String(ws.baf2IslandsMax)
                })
              }), (0, GD.jsx)("p", {
                className: "Baf2IslandsNote",
                children: Jv(Us, ps.key, ps.names)
              }), (0, GD.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [es.map((ss => {
                  const Qs = ss.baf2IslandId;
                  return (0, GD.jsx)(ZH, {
                    card: ss,
                    keepOwn: us,
                    coopOn: Is,
                    openSocial: Fs,
                    blocked: ks,
                    maxIslands: ws.baf2IslandsMax,
                    serverNowMs: ts,
                    nowMs: Hs,
                    actions: hs,
                    full: Ls,
                    waits: Zs,
                    answered: ws.baf2IslandsAnswered,
                    mode: (null === Vs || void 0 === Vs ? void 0 : Vs.id) === Qs ? Vs.mode : null,
                    setMode: ss => {
                      Bs(null === ss ? null : {
                        id: Qs,
                        mode: ss
                      })
                    },
                    pending: Zv(Os.get(Qs), ss, Hs),
                    onSent: (fs, Ts) => {
                      As((ws => {
                        const Ds = {
                          atMs: Date.now(),
                          from: ss.baf2IslandName,
                          answer: fs
                        };
                        return new Map(ws).set(Qs, Ts ? {
                          ...Ds,
                          untilGone: Ts
                        } : Ds)
                      }))
                    },
                    leave: ls,
                    switchTo: () => {
                      vs.send(`baf2islandswitch ${Qs}`), ls()
                    },
                    t: Us
                  }, Qs)
                })), !Ls && (0, GD.jsx)(rH, {
                  cards: es,
                  activeName: rs,
                  canStart: hs.change,
                  waitSeconds: Zs.change,
                  leave: ls,
                  t: Us
                })]
              })]
            })]
          })]
        })
      })
    }
    var IH = fs(4408);
    const pH = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        tf: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      xH = Object.keys(pH),
      qH = new Set([...Object.keys(PQ), ...[...pQ.Press.recipes, ...pQ["Wire Mill"].recipes].map((ss => ss.output))]),
      mH = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      iH = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      VH = / Bar$|Alloy$/,
      EH = /Porkchop|Beef|Mutton|Venison|Steak/,
      zH = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const YH = (0, Ts.memo)((function(ss) {
      let {
        item: Qs,
        name: fs,
        amount: Ts,
        selected: ws,
        small: Ds,
        onPick: Ks
      } = ss;
      return (0, GD.jsxs)("button", {
        type: "button",
        className: kw()("Baf2TermTile", {
          On: ws,
          Small: Ds
        }),
        "aria-label": `${fs}: ${Ts}`,
        "aria-pressed": ws,
        onClick: () => {
          Ks(Qs)
        },
        children: [(0, GD.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, GD.jsx)(Jw.e, {
            itemName: Qs,
            amount: 0
          })
        }), (0, GD.jsx)("span", {
          className: "Baf2TermCount",
          children: eD(Ts, 1e4)
        }), !Ds && (0, GD.jsx)("span", {
          className: "Baf2TermName",
          children: fs
        })]
      })
    }));

    function gH(ss) {
      let {
        store: Qs,
        close: fs,
        send: ws
      } = ss;
      const {
        t: Ds
      } = (0, dw.D)(), {
        isTouchScreen: Ks
      } = (0, Gw.o)(["isTouchScreen"]);
      ! function(ss) {
        const [Qs, fs] = (0, Ts.useState)(ss.version);
        (0, Ts.useEffect)((() => (fs(ss.version), ss.subscribe((() => {
          fs(ss.version)
        })))), [ss])
      }(Qs);
      const [ls, Fs] = (0, Ts.useState)("all"), [vs, Us] = (0, Ts.useState)(!1), [Hs, as] = (0, Ts.useState)(""), [Bs, Os] = (0, Ts.useState)(""), [As, Ms] = (0, Ts.useState)(null), [ys, es] = (0, Ts.useState)(!1), [ns, Ns, cs] = function() {
        const ss = (0, Ts.useRef)(null),
          [Qs, fs] = (0, Ts.useState)(!1),
          ws = () => {
            const Qs = ss.current;
            fs(null !== Qs && Qs.scrollLeft + Qs.clientWidth < Qs.scrollWidth - 1)
          };
        return (0, Ts.useEffect)(ws), (0, Ts.useEffect)((() => {
          const Qs = ss.current;
          if (!Qs) return;
          const fs = new ResizeObserver(ws);
          return fs.observe(Qs), () => {
            fs.disconnect()
          }
        }), []), [ss, Qs, ws]
      }(), Gs = (0, Ts.useMemo)((() => new Map), [Ds]), Cs = ss => {
        let Qs = Gs.get(ss);
        return void 0 === Qs && (Qs = function(ss, Qs) {
          const fs = /^(.+) \((.+)\)$/.exec(ss);
          return fs ? Qs(fs[2], fs[1]) : ss
        }((0, TD.f)(Ds, ss), ((ss, Qs) => Ds("buildAFactory2Game:terminalTileKind", {
          kind: ss,
          base: Qs
        }))), Gs.set(ss, Qs)), Qs
      }, ks = Qs.isReadOnly(), hs = ys && !ks, Zs = Qs.recent(), Ls = Qs.items(), ds = Bs.trim().toLowerCase(), ts = hs ? Qs.heldItems(As) : ("recent" === ls ? Zs : Ls).filter((ss => {
        const Qs = Cs(ss);
        return ("all" === ls || "recent" === ls || function(ss) {
          return HD(ss) ? "farm" : mH.test(ss) ? "nuclear" : VH.test(ss) ? "bars" : EH.test(ss) ? "farm" : iH.test(ss) ? "tf" : qH.has(ss) ? "parts" : zH.test(ss) ? "farm" : "other"
        }(ss) === ls) && ("" === ds || Qs.toLowerCase().includes(ds)) && ("" === Hs || Qs.toUpperCase().startsWith(Hs))
      })), rs = new Set(Ls.map((ss => Cs(ss).charAt(0).toUpperCase()))), us = ss => hs ? Qs.heldAmount(ss) : Qs.amount(ss), Is = !hs && "recent" !== ls && Zs.length > 0, ps = function(ss, Qs) {
        return null !== ss && Qs.includes(ss) ? ss : null
      }(As, Is ? [...ts, ...Zs] : ts), xs = null === ps ? 0 : Qs.amount(ps), qs = null === ps ? 0 : us(ps), ms = (0, Ts.useCallback)((ss => {
        Ms((Qs => Qs === ss ? null : ss))
      }), []), is = ss => qs > 0 || hs && null === ps && "fill" === ss && ts.length > 0, Vs = hs ? [
        ["one", Ds("buildAFactory2Game:terminalStoreOne")],
        ["stack", Ds("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Ds(null === ps ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Ds("buildAFactory2Game:terminalTakeOne")],
        ["stack", Ds("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Ds("buildAFactory2Game:terminalFill")]
      ], Es = hs ? Ds("buildAFactory2Game:terminalStoreEmpty") : "" !== Hs ? Ds("buildAFactory2Game:terminalEmptyLetter", {
        letter: Hs
      }) : "" !== ds ? Ds("buildAFactory2Game:terminalEmptySearch", {
        query: Bs
      }) : Ds("buildAFactory2Game:terminalEmpty");
      return (0, GD.jsx)(eK.d, {
        close: fs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, GD.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, GD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, GD.jsxs)("div", {
              children: [(0, GD.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Ds(Qs.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, GD.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, GD.jsx)("span", {
                  className: kw()({
                    Off: hs
                  }),
                  children: Ds("buildAFactory2Game:terminalSubtitle", {
                    count: String(Qs.siloCount())
                  })
                }), !ks && (0, GD.jsx)("span", {
                  className: kw()({
                    Off: !hs
                  }),
                  children: Ds("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !ks && (0, GD.jsx)(IH.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Ds("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Ds("buildAFactory2Game:terminalModeStore")
              }],
              value: hs ? "store" : "take",
              onChange: ss => {
                es("store" === ss), Ms(null)
              },
              ariaLabel: Ds("buildAFactory2Game:terminalModes")
            }), (0, GD.jsx)(nK.l, {
              onClick: fs
            })]
          }), (0, GD.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, GD.jsxs)("div", {
              className: kw()("Baf2TermTools", {
                Hidden: hs
              }),
              children: [(0, GD.jsx)("div", {
                ref: ns,
                className: kw()("Baf2TermChips", {
                  MoreRight: Ns
                }),
                onScroll: cs,
                children: vs ? (0, GD.jsxs)(GD.Fragment, {
                  children: [(0, GD.jsx)("button", {
                    type: "button",
                    "aria-label": Ds("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Us(!1), as("")
                    },
                    children: "\u2190"
                  }), [...rs].sort().map((ss => (0, GD.jsx)("button", {
                    type: "button",
                    className: kw()({
                      On: Hs === ss
                    }),
                    onClick: () => {
                      as(Hs === ss ? "" : ss)
                    },
                    children: ss
                  }, ss)))]
                }) : (0, GD.jsxs)(GD.Fragment, {
                  children: [(0, GD.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Us(!0)
                    },
                    children: Ds("buildAFactory2Game:terminalLetters")
                  }), xH.map((ss => (0, GD.jsx)("button", {
                    type: "button",
                    className: kw()({
                      On: ls === ss
                    }),
                    onClick: () => {
                      Fs(ss)
                    },
                    children: Ds(pH[ss])
                  }, ss)))]
                })
              }), !Ks && (0, GD.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Bs,
                placeholder: Ds("buildAFactory2Game:terminalSearch"),
                "aria-label": Ds("buildAFactory2Game:terminalSearch"),
                onChange: ss => {
                  Os(ss.target.value)
                },
                onKeyDown: ss => {
                  ss.stopPropagation()
                }
              }), (0, GD.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Ds("buildAFactory2Game:terminalResort"),
                title: Ds("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  Qs.resort()
                },
                children: "\u21c5"
              })]
            }), Is && (0, GD.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, GD.jsx)("span", {
                children: Ds(pH.recent)
              }), Zs.map((ss => (0, GD.jsx)(YH, {
                item: ss,
                name: Cs(ss),
                amount: Qs.amount(ss),
                selected: ps === ss,
                small: !0,
                onPick: ms
              }, ss)))]
            }), (0, GD.jsx)("div", {
              className: "Baf2TermTiles",
              children: ts.length > 0 ? ts.map((ss => (0, GD.jsx)(YH, {
                item: ss,
                name: Cs(ss),
                amount: us(ss),
                selected: ps === ss,
                onPick: ms
              }, ss))) : (0, GD.jsx)("p", {
                className: "Baf2TermEmpty",
                children: Es
              })
            }), (0, GD.jsxs)("div", {
              className: kw()("Baf2TermActions", {
                Hidden: hs && 0 === ts.length
              }),
              children: [(0, GD.jsx)("span", {
                className: "Baf2TermPicked",
                children: ks ? (0, GD.jsxs)(GD.Fragment, {
                  children: [null !== ps && xs > 0 ? Cs(ps) : Ds("buildAFactory2Game:terminalVisiting"), (0, GD.jsx)("small", {
                    children: Ds("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== ps ? (0, GD.jsxs)(GD.Fragment, {
                  children: [Cs(ps), (0, GD.jsx)("small", {
                    children: Ds("buildAFactory2Game:terminalStored", {
                      amount: xs.toLocaleString()
                    })
                  })]
                }) : Ds(hs ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !ks && Vs.map((ss => {
                let [fs, Ts] = ss;
                const Ds = "fill" === fs ? nK.o : nK.h;
                return (0, GD.jsx)(Ds, {
                  className: "Baf2TermTake",
                  disabled: !is(fs),
                  onClick: () => {
                    (ss => {
                      is(ss) && ws(null === ps ? Qs.putAll() : hs ? Qs.put(ss, ps) : Qs.take(ss, ps))
                    })(fs)
                  },
                  children: Ts
                }, fs)
              }))]
            })]
          })]
        })
      })
    }

    function bH(ss) {
      let {
        kind: Qs,
        icon: fs,
        label: Ts,
        number: ws,
        preview: Ds,
        note: Ks,
        tone: ls = null,
        share: Fs,
        onExplain: vs
      } = ss;
      return (0, GD.jsxs)("button", {
        type: "button",
        className: kw()("NxLane", Qs, {
          Warn: "warn" === ls,
          Danger: "danger" === ls
        }),
        onClick: vs,
        children: [(0, GD.jsxs)("span", {
          className: "NxLaneHead",
          children: [fs, (0, GD.jsx)("span", {
            className: "NxLaneLabel",
            children: Ts
          })]
        }), (0, GD.jsxs)("span", {
          className: "NxLaneNum",
          children: [ws, Ds && (0, GD.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Ds]
          })]
        }), (0, GD.jsx)("span", {
          className: "NxLaneNote",
          children: Ks
        }), void 0 !== Fs && (0, GD.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, Fs)) + "%"
          }
        })]
      })
    }

    function WH(ss) {
      let {
        kind: Qs,
        step: fs,
        short: Ts,
        planned: ws
      } = ss;
      return (0, GD.jsx)("i", {
        className: kw()("NxPipe", Qs, `Step${fs}`, {
          Short: Ts,
          Planned: ws
        }),
        "aria-hidden": "true"
      })
    }

    function XH(ss) {
      let {
        max: Qs,
        bands: fs,
        ticks: Ts,
        now: ws,
        settle: Ds,
        settleTone: Ks,
        onExplain: ls
      } = ss;
      const Fs = ss => Math.max(0, Math.min(Qs, ss)) / Qs * 100 + "%";
      let vs = 0;
      return (0, GD.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: ls,
        children: [(0, GD.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [fs.map((ss => {
            const Qs = {
              bottom: Fs(vs),
              height: `calc(${Fs(ss.upTo)} - ${Fs(vs)})`
            };
            return vs = ss.upTo, (0, GD.jsx)("i", {
              className: kw()("NxGaugeBand", ss.kind),
              style: Qs
            }, ss.kind)
          })), null !== ws && (0, GD.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: Fs(ws)
            }
          }), void 0 !== Ds && null !== Ds && (0, GD.jsx)("i", {
            className: kw()("NxGaugeSettle", {
              Bad: "bad" === Ks
            }),
            style: {
              bottom: Fs(Ds)
            }
          })]
        }), (0, GD.jsx)("span", {
          className: "NxGaugeTicks",
          children: Ts.map((ss => (0, GD.jsx)("small", {
            style: {
              bottom: Fs(ss)
            },
            children: ss
          }, ss)))
        })]
      })
    }

    function RH(ss) {
      const [Qs, fs] = (0, Ts.useState)(null), [ws, Ds] = (0, Ts.useState)((() => {
        try {
          return null === window.localStorage.getItem(ss)
        } catch {
          return !1
        }
      })), Ks = (0, Ts.useRef)(null);
      (0, Ts.useEffect)((() => () => {
        null !== Ks.current && clearTimeout(Ks.current)
      }), []);
      const ls = (0, Ts.useCallback)((Qs => {
          fs(Qs), Ds(!1);
          try {
            window.localStorage.setItem(ss, "1")
          } catch {}
          null !== Ks.current && clearTimeout(Ks.current), Ks.current = setTimeout((() => {
            Ks.current = null, fs(null)
          }), 5e3)
        }), [ss]),
        Fs = (0, Ts.useCallback)(((Qs, fs) => {
          const Ts = `${ss}:${Qs}`;
          try {
            if (null !== window.localStorage.getItem(Ts)) return;
            window.localStorage.setItem(Ts, "1")
          } catch {
            return
          }
          ls(fs)
        }), [ls, ss]);
      return {
        explained: Qs,
        hinting: ws,
        explain: ls,
        explainOnce: Fs
      }
    }

    function PH(ss) {
      let {
        text: Qs,
        tone: fs,
        explained: Ts
      } = ss;
      return (0, GD.jsxs)("p", {
        className: kw()("NxStatus", null === Ts ? fs : "Explain"),
        "aria-live": "polite",
        children: [null !== Ts && (0, GD.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== Ts && void 0 !== Ts ? Ts : Qs]
      })
    }
    const oH = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function SH(ss, Qs) {
      const fs = Number(ss[Qs]);
      return 1 === fs || 2 === fs || 3 === fs ? fs : 0
    }

    function sa(ss) {
      return !!nF("reactor", ss.baf2RxNeed) || void 0 !== ss.baf2RxLayout && ss.baf2RxNeed.some((ss => {
        let [Qs, fs] = ss;
        return fs > 0 && oH.includes(Qs)
      }))
    }
    const Qa = "buildAFactory2Game:";

    function fa(ss) {
      let {
        status: Qs,
        store: fs,
        busy: Ts
      } = ss;
      const {
        t: ws
      } = (0, dw.D)();
      return function(ss) {
        return 0 !== (ss.baf2RxFlags & yQ) && (!ss.baf2RxFormed || void 0 !== ss.baf2RxLayout)
      }(Qs) ? (0, GD.jsx)(nK.o, {
        disabled: !sa(Qs) || Ts,
        onClick: () => {
          fs.tap("fill", (() => {
            fs.send("fill")
          }))
        },
        children: ws(void 0 !== Qs.baf2RxLayout ? `${Qa}rxFillLayout` : `${Qa}rxFill`)
      }) : null
    }

    function Ta(ss) {
      let {
        status: Qs,
        store: fs,
        readOnly: ws,
        bare: Ds = !1
      } = ss;
      const {
        t: Ks
      } = (0, dw.D)(), ls = Qs.baf2RxLayout, [Fs, vs, Us] = Qs.baf2RxDims, Hs = (0, Ts.useMemo)((() => {
        if (void 0 === ls) return 0;
        const ss = Uint8Array.from(ls, ((ss, Qs) => SH(ls, Qs)));
        return Pl([Fs - 2, vs - 2, Us - 2], ss).max
      }), [ls, Fs, vs, Us]);
      return void 0 === ls ? null : (0, GD.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Ds && (0, GD.jsx)("span", {
          className: "Baf2RxHint",
          children: Ks(`${Qa}rxLayoutLine`, {
            amount: hF(Hs)
          })
        }), !ws && (0, GD.jsx)(nK.h, {
          onClick: () => {
            fs.send("layout", 0)
          },
          children: Ks(`${Qa}rxLayoutHide`)
        })]
      })
    }
    const wa = "buildAFactory2Game:",
      Da = {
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

    function Ka(ss) {
      let {
        id: Qs,
        title: fs,
        body: Ts,
        bodyParams: ws,
        yes: Ds,
        cancel: Ks,
        confirm: ls
      } = ss;
      const {
        t: Fs
      } = (0, dw.D)();
      return (0, GD.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": Qs,
        children: [(0, GD.jsx)("h3", {
          id: Qs,
          children: Fs(fs)
        }), (0, GD.jsx)("p", {
          children: Fs(Ts, ws)
        }), (0, GD.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, GD.jsx)(nK.k, {
            onClick: Ks,
            children: Fs(`${wa}rxCancel`)
          }), (0, GD.jsx)(nK.J, {
            onClick: ls,
            children: Fs(Ds)
          })]
        })]
      })
    }

    function la(ss) {
      const [Qs, fs] = (0, Ts.useState)((() => ss.get()));
      return (0, Ts.useEffect)((() => (fs(ss.get()), ss.subscribe((() => {
        fs(ss.get())
      })))), [ss]), Qs
    }

    function Fa(ss) {
      let {
        kind: Qs,
        cap: fs,
        busy: ws = !1,
        whyNot: Ds = null,
        apart: Ks
      } = ss;
      const {
        t: ls
      } = (0, dw.D)(), [Fs, vs] = (0, Ts.useState)(!1), Us = null !== Ds, Hs = (0, Ts.useRef)(null);
      if ((0, Ts.useEffect)((() => {
          Us && vs(!1)
        }), [Us]), (0, Ts.useLayoutEffect)((() => {
          var ss;
          const Qs = null === (ss = Hs.current) || void 0 === ss ? void 0 : ss.firstElementChild;
          Us ? null === Qs || void 0 === Qs || Qs.setAttribute("aria-disabled", "true") : ws || null === Qs || void 0 === Qs || Qs.removeAttribute("aria-disabled")
        })), !Fs || Us) return (0, GD.jsx)("span", {
        ref: Hs,
        className: "Baf2RxApartWrap",
        children: (0, GD.jsx)(nK.k, {
          disabled: ws,
          className: kw()({
            Baf2RxNotYet: Us
          }),
          onClick: () => {
            Ds ? Ds() : vs(!0)
          },
          children: ls(`${wa}rxApart`)
        })
      });
      const as = "battery" === Qs,
        Bs = void 0 === fs ? `${wa}batApartConfirmBodyPlan` : `${wa}batApartConfirmBody`;
      return (0, GD.jsx)(Ka, {
        id: `baf2ApartTitle_${Qs}`,
        title: as ? `${wa}batApartConfirmTitle` : `${wa}rxApartConfirmTitle`,
        body: as ? Bs : `${wa}rxApartConfirmBody`,
        bodyParams: void 0 === fs ? void 0 : {
          cap: fs
        },
        yes: `${wa}rxApart`,
        cancel: () => {
          vs(!1)
        },
        confirm: () => {
          vs(!1), Ks()
        }
      })
    }

    function va(ss) {
      let {
        mood: Qs,
        big: fs
      } = ss;
      const Ts = Da[Qs],
        ws = [];
      return Ts.rows.forEach(((ss, Qs) => {
        for (let fs = 0; fs < ss.length; fs++) "." !== ss[fs] && ws.push((0, GD.jsx)("rect", {
          x: fs + 1,
          y: Qs + 1,
          width: 1,
          height: 1,
          fill: "w" === ss[fs] ? "#8fd3ff" : Ts.colour
        }, `${fs},${Qs}`))
      })), (0, GD.jsxs)("svg", {
        className: kw()("Baf2RxFace", {
          Big: fs,
          Alarm: "alarm" === Qs
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, GD.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, GD.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), ws]
      })
    }

    function Ua(ss) {
      return yD(ss, "+").replace("+", "")
    }

    function Ha(ss) {
      let {
        kind: Qs,
        dims: fs,
        cap: Ts,
        disabled: ws,
        compact: Ds,
        resize: Ks
      } = ss;
      const {
        t: ls
      } = (0, dw.D)(), {
        min: Fs,
        max: vs
      } = zf(Qs), Us = Math.min(Ts, vs), Hs = [`${wa}rxWide`, `${wa}rxTall`, `${wa}rxDeep`], as = {
        w: String(fs[0]),
        h: String(fs[1]),
        d: String(fs[2]),
        blocks: String(kF(Qs, fs))
      };
      return (0, GD.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, GD.jsx)("div", {
          className: "Baf2RxSteppers",
          children: fs.map(((ss, Qs) => {
            const Ds = Ts => {
                const ws = [fs[0], fs[1], fs[2]];
                ws[Qs] = ss + Ts, Ks(ws)
              },
              as = ss >= Us;
            return (0, GD.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, GD.jsx)("button", {
                type: "button",
                "aria-label": ls(`${wa}rxSmaller`),
                disabled: ws || ss <= Fs,
                onClick: () => {
                  Ds(-1)
                },
                children: "\u2212"
              }), (0, GD.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [ss, (0, GD.jsx)("small", {
                  children: ls(Hs[Qs])
                })]
              }), (0, GD.jsx)("button", {
                type: "button",
                "aria-label": ls(`${wa}rxBigger`),
                disabled: ws || as,
                onClick: () => {
                  Ds(1)
                },
                children: as && Ts < vs ? "\ud83d\udd12" : "+"
              })]
            }, Hs[Qs])
          }))
        }), !Ds && (0, GD.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === Qs ? ls(`${wa}rxSizeLine`, {
            ...as,
            water: String(CF(fs))
          }) : ls(`${wa}batSizeLine`, as)
        })]
      })
    }

    function aa(ss) {
      let {
        on: Qs,
        label: fs,
        disabled: Ts,
        locked: ws,
        pending: Ds,
        toggle: Ks
      } = ss;
      return (0, GD.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": Qs,
        disabled: Ts,
        "aria-disabled": ws || void 0,
        className: kw()("Baf2RxSwitch", {
          On: Qs,
          Locked: ws,
          Pending: Ds
        }),
        onClick: Ks,
        children: [(0, GD.jsx)("span", {
          className: "Baf2RxKnob"
        }), fs]
      })
    }
    const Ba = "buildAFactory2Game:",
      Oa = .95;

    function Aa(ss, Qs) {
      return 0 !== (ss.baf2RxFlags & Qs)
    }

    function Ma(ss) {
      return "cryo" === ss ? sQ.l : sQ.n
    }

    function ya(ss) {
      var Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs;
      return ss.baf2RxCryo ? {
        CB: "cryo",
        usePerS: null !== (ws = ss.baf2RxCryoUse) && void 0 !== ws ? ws : 0,
        needPerS: null !== (Ds = ss.baf2RxCryoNeed) && void 0 !== Ds ? Ds : 0,
        inPerS: null !== (Ks = ss.baf2RxCryoIn) && void 0 !== Ks ? Ks : 0,
        stored: null !== (ls = ss.baf2RxCryoStored) && void 0 !== ls ? ls : 0,
        makersShort: null !== (Fs = ss.baf2RxMixersShort) && void 0 !== Fs ? Fs : 0,
        waterBeside: null !== (vs = ss.baf2RxWaterUse) && void 0 !== vs ? vs : 0,
        pct: ss.baf2RxWater
      } : {
        CB: "water",
        usePerS: null !== (Qs = ss.baf2RxWaterUse) && void 0 !== Qs ? Qs : 0,
        needPerS: null !== (fs = ss.baf2RxWaterNeed) && void 0 !== fs ? fs : 0,
        inPerS: ss.baf2RxWaterIn,
        stored: ss.baf2RxWaterStored,
        makersShort: null !== (Ts = ss.baf2RxCondensersShort) && void 0 !== Ts ? Ts : 0,
        waterBeside: 0,
        pct: ss.baf2RxWater
      }
    }

    function ea(ss) {
      const Qs = "running" === ss.baf2RxState || "idle" === ss.baf2RxState;
      return ss.baf2RxFormed && ss.baf2RxTarget !== ss.baf2RxThrottle && Qs ? na(ss, ss.baf2RxTarget) : null
    }

    function na(ss, Qs) {
      const [fs, Ts, ws, , , , Ds, , Ks] = ss.baf2RxStats, ls = Aa(ss, AQ), Fs = ya(ss), vs = Fs.pct / 100, {
        gen: Us,
        out: Hs,
        load: as
      } = function(ss, Qs, fs, Ts) {
        const ws = fs ? zl : 1,
          Ds = Math.min(ss.fuelHeat * ws * Math.max(0, Math.min(1, Qs)), ss.size * ws);
        return {
          gen: Ds,
          out: Ds,
          load: FF(Ds, ss.cooling, Ts)
        }
      }({
        fuelHeat: fs,
        cooling: Ts,
        size: ws
      }, Qs / 100, ls, vs), Bs = UF(Ds || Rl(...ss.baf2RxDims)), Os = ss.baf2RxHeat, As = Math.abs(as - Os), Ms = function(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : sQ.n;
        const Ds = fs ? zl : 1,
          Ks = Math.min(ss.fuelHeat * Ds * Qs / 100, ss.size * Ds),
          ls = Ks,
          Fs = ss.fuelHeat * Ds,
          vs = ss.cooling * lF(Ts.pct / 100),
          Us = Fs > 0 && vs < ss.size * Ds ? Math.floor(100 * vs / Fs) : 100,
          Hs = Ks * ws - Ts.inPerS;
        return {
          out: ls,
          hotAbove: Us >= 100 ? null : Math.max(0, Us),
          waterSecs: Ts.pct >= 100 && Hs > 1e-6 ? Math.max(0, Ts.stored) / Hs : null
        }
      }({
        fuelHeat: fs,
        cooling: Ts,
        size: ws
      }, Qs, ls, {
        pct: Fs.pct,
        inPerS: Fs.inPerS,
        stored: Fs.stored
      }, Ma(Fs.CB));
      return {
        pct: Qs,
        out: Hs,
        coolPerS: Us * Ma(Fs.CB),
        pelletsPerMin: Ks > 0 ? Hs / Ks * 60 : 0,
        settle: as,
        settleS: As > 2 ? Bs * Math.log(As / 2) : 0,
        overheatS: as > 100 && Os < 100 ? Bs * Math.log((as - Os) / (as - 100)) : null,
        hotAbove: Ms.hotAbove,
        coolantSecs: Ms.waterSecs
      }
    }

    function Na(ss) {
      return ss.baf2RxThrottle <= 0 && "running" !== ss.baf2RxState ? 0 : na(ss, ss.baf2RxTarget).pelletsPerMin / 60
    }

    function ca(ss, Qs) {
      if (ss <= 0 || Qs <= 0) return 0;
      const fs = ss / Qs;
      return fs < .25 ? 1 : fs < .5 ? 2 : fs < .8 ? 3 : 4
    }

    function Ga(ss, Qs) {
      const fs = {};
      for (const [Ts, ws] of Object.entries(Qs.params)) fs[Ts] = "time" === Ts ? ND(ss, ws) : "amount" === Ts ? hF(ws) : String(Math.round(ws));
      return ss(Qs.key, fs)
    }

    function ja(ss, Qs) {
      return {
        key: `${Ba}${ss}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: Qs
      }
    }

    function Ca(ss) {
      var Qs;
      const fs = Aa(ss, AQ),
        Ts = "running" === ss.baf2RxState,
        ws = OF(ss),
        Ds = ss.baf2RxHeat;
      var Ks;
      if (Ts && Ds > Vl) return {
        key: null !== (Ks = ws.fix) && void 0 !== Ks ? Ks : `${Ba}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const ls = Ts ? na(ss, ss.baf2RxTarget).coolantSecs : null,
        Fs = "cryo" === ya(ss).CB;
      if (null !== ls && ls >= 1 && ls <= 30) return ja(Fs ? "rxWarnCryo" : "rxWarnWater", "bad");
      const vs = Wl(Rl(...ss.baf2RxDims)).waste,
        Us = Ts ? NF(ss, vs, Na(ss)).fullInS : null;
      if (null !== Us && Us <= 120 && ss.baf2RxWaste >= .5 * vs) return ja("rxWarnWaste", "warn");
      if (null !== ls && ls >= 1) return ja(Fs ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: ls
      });
      const Hs = "noWater" === ss.baf2RxState && Ds > Vl;
      if (ss.baf2RxDamage >= 1 && !Hs) return ja("rxDamagedHeals", "warn", {
        pct: ss.baf2RxDamage
      });
      if (ss.baf2RxCryoCut) return ja("rxFix_cryoCut", "warn");
      const as = ya(ss);
      if ("noWater" === ss.baf2RxState && "cryo" === as.CB) return ja("noWater" === ss.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Bs = ws.fix === `${Ba}rxFix_scramCool` || "idle" === ss.baf2RxState && ss.baf2RxTarget <= 0;
      if (Bs && ss.baf2RxFuel <= 0) return ja("rxFix_noFuel", "warn");
      if (Bs && ss.baf2RxWaterIn <= 0 && (null !== (Qs = ss.baf2RxCryoIn) && void 0 !== Qs ? Qs : 0) <= 0) return ja("rxFix_noWater", "warn");
      const Os = ws.fix === `${Ba}rxFix_scramCool` ? MF(ss) : null;
      if (null !== Os) return {
        key: Os.key,
        params: {
          amount: Os.amount
        },
        tone: "info"
      };
      if ("running" !== ss.baf2RxState && "idle" !== ss.baf2RxState && null !== ws.fix) return {
        key: ws.fix,
        params: {},
        tone: "scram" === ss.baf2RxState ? "info" : Hs ? "bad" : "warn"
      };
      var As;
      if ("idle" === ss.baf2RxState && ss.baf2RxTarget <= 0) return {
        key: null !== (As = ws.fix) && void 0 !== As ? As : `${Ba}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Ms = ss.baf2RxCryoStarved;
      if ("cryo" === as.CB && Ms && as.needPerS > 0 && as.usePerS < Oa * as.needPerS) return ja("noWater" === Ms ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const ys = "cryo" === as.CB,
        es = as.needPerS > 0 && as.usePerS < Oa * as.needPerS;
      if (ys ? es || as.makersShort > 0 && as.pct < 100 : as.pct < 100) {
        const Qs = ys && es ? Math.floor(100 * as.usePerS / as.needPerS) : Math.min(100, as.pct);
        if (as.makersShort > 0) {
          return ja(`${ys?"rxCryoShortLine":"rxWaterShortLine"}${1===as.makersShort?"One":""}${!ys&&ss.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: Qs,
            count: as.makersShort
          })
        }
        return ja(ys ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: Qs
        })
      }
      const ns = function(ss) {
        const [Qs, fs, Ts] = ss.baf2RxStats, ws = ya(ss), Ds = vF({
          fuelHeat: Qs,
          cooling: fs,
          size: Ts
        }, "cryo" === ws.CB ? sQ.c : 1, !0);
        return Math.max(0, Ds * Ma(ws.CB) - ws.inPerS)
      }(ss);
      if (fs && ns > 0) return ja("cryo" === as.CB ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(ns)
      });
      if (Ds >= DF) return ja("rxHotLine", "warn");
      const Ns = na(ss, ss.baf2RxTarget);
      var cs;
      if (null !== Ns.overheatS) return ja("rxWillOverheat", "bad", {
        pct: ss.baf2RxTarget,
        time: Ns.overheatS,
        safe: null !== (cs = Ns.hotAbove) && void 0 !== cs ? cs : 100
      });
      if (Math.abs(Ns.settle - Ds) >= 3) return ja("rxSettling", "info", {
        pct: ss.baf2RxTarget,
        heat: Math.round(Ns.settle),
        time: Ns.settleS
      });
      const Gs = MF(ss);
      if (null !== Gs) return {
        key: Gs.key,
        params: {
          amount: Gs.amount
        },
        tone: "info"
      };
      const Cs = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== Qs && ("running" !== Qs || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === ss.rods ? `${HF}rxLimitNoRods` : `${HF}rxLimit_${wF(ss)}`
      }({
        rods: ss.baf2RxStats[3],
        ...AF(ss)
      }, ss.baf2RxState, ss.baf2RxOut >= Oa * ss.baf2RxMaxNow, !1);
      if (Cs === `${Ba}rxLimit_size`) {
        const [Qs, , fs, Ts] = ss.baf2RxStats, ws = Ts > 0 && Qs > 0 ? Math.ceil(fs / (Qs / Ts) - 1e-9) : Ts, Ds = ss.baf2RxDims.every((ss => ss >= zf("reactor").max));
        if (ws < Ts) return ja(Ds ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: ws,
          have: Ts
        });
        if (Ds) return ja("rxLimit_sizeMax", "info")
      }
      return null !== Cs ? {
        key: Cs,
        params: {},
        tone: "info"
      } : ja("rxSteady", "ok", {
        pct: ss.baf2RxTarget
      })
    }

    function ka(ss) {
      var Qs;
      if (ss.melted) return ja("rxMeltedBody", "bad");
      if (-1 === ss.bad) return ja("rxFix_noRoom", "warn");
      if (ss.bad > 0) return ja(1 === ss.bad ? "rxBadOne" : "rxBad", "warn", {
        count: ss.bad
      });
      if (ss.left > 0) {
        const Qs = 1 === ss.left ? "One" : "";
        return ja(ss.canFill ? `rxPlanLeft${Qs}` : `rxPlanLeftNoFill${Qs}`, "info", {
          count: ss.left
        })
      }
      if (0 === ss.rods) return ja("rxLimitNoRods", "warn");
      const fs = null !== (Qs = ss.idle) && void 0 !== Qs ? Qs : 0;
      return fs > 0 ? ja(1 === fs ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: fs
      }) : ja("rxPlanReady", "ok")
    }

    function ha(ss) {
      return Math.floor(Math.max(0, ss[1] - 1) / 2)
    }

    function Za(ss) {
      if (ss >= Sl && ss < sF) {
        const Qs = ss - Sl;
        return {
          key: 0 === Qs ? `${Ba}rxWhy_rodAlone` : 1 === Qs ? `${Ba}rxWhy_rodOne` : `${Ba}rxWhy_rod`,
          params: {
            count: String(Qs),
            heat: String(rl * (1 + ul * Qs))
          }
        }
      }
      return ss === sF ? {
        key: `${Ba}rxWhy_channel`,
        params: {
          amount: String(pl)
        }
      } : ss === QF ? {
        key: `${Ba}rxWhy_deadChannel`,
        params: {}
      } : ss === fF ? {
        key: `${Ba}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Ba}rxWhy_core`,
        params: {}
      }
    }
    const La = "buildAFactory2Game:";

    function da(ss, Qs) {
      return 0 !== (ss.baf2RxFlags & Qs)
    }

    function ta(ss) {
      let {
        status: Qs,
        pending: fs,
        store: Ts,
        explain: ws
      } = ss;
      const {
        t: Ds
      } = (0, dw.D)(), Ks = da(Qs, OQ), ls = Qs.baf2RxTarget, Fs = Qs.baf2RxThrottle, vs = function(ss) {
        return {
          press: () => {
            ss.throttlePress()
          },
          drag: Qs => {
            ss.throttleDrag(Qs)
          },
          release: () => {
            ss.throttleRelease()
          }
        }
      }(Ts), Us = null === (Hs = na(Qs, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, Hs - 10),
        red: Hs
      };
      var Hs;
      return (0, GD.jsxs)("div", {
        className: kw()("Baf2RxThrottle", {
          Off: Ks
        }),
        onClick: () => {
          Ks && ws(`${La}rxWhy_startFirst`)
        },
        children: [(0, GD.jsx)("span", {
          className: "HideNarrow",
          children: Ds(`${La}rxThrottle`)
        }), (0, GD.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, GD.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: ls,
            disabled: Ks,
            style: Ks ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Ds(`${La}rxThrottle`),
            onPointerDown: () => {
              vs.press();
              const ss = () => {
                window.removeEventListener("pointerup", ss), window.removeEventListener("pointercancel", ss), vs.release()
              };
              window.addEventListener("pointerup", ss), window.addEventListener("pointercancel", ss)
            },
            onKeyUp: vs.release,
            onChange: ss => {
              vs.drag(Number(ss.target.value))
            }
          }), (0, GD.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Us.amber}%, #ffb020 ${Us.amber}% ${Us.red}%, #ff3b30 ${Us.red}%)`
            },
            "aria-hidden": "true"
          }), (0, GD.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${Fs}% + ${8*(1-Fs/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, GD.jsxs)("b", {
          children: [`${ls}%`, (0, GD.jsx)("i", {
            className: kw()("Baf2RxPendingDot", {
              On: fs
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function Ja(ss) {
      let {
        status: Qs
      } = ss;
      const {
        t: fs
      } = (0, dw.D)(), Ts = na(Qs, Qs.baf2RxTarget), ws = ya(Qs).CB, Ds = fs("cryo" === ws ? `${La}rxRateCryo` : `${La}rxRateWater`, {
        rate: Ua(Ts.coolPerS)
      }), Ks = fs(`${La}rxChain`, {
        pct: String(Qs.baf2RxTarget),
        out: hF(Ts.out),
        heat: String(Math.round(Ts.settle)),
        coolant: Ds
      }), ls = null !== Ts.coolantSecs ? Ts.coolantSecs >= 1 ? fs("cryo" === ws ? `${La}rxThrottleCryoOut` : `${La}rxThrottleWaterOut`, {
        time: ND(fs, Ts.coolantSecs)
      }) : fs("cryo" === ws ? `${La}rxThrottleCryoDry` : `${La}rxThrottleWaterDry`) : null;
      return (0, GD.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Ks, null !== ls ? (0, GD.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", ls]
        }) : (0, GD.jsxs)("span", {
          children: [" \xb7 ", fs(`${La}rxChainPellets`, {
            amount: ZF(Ts.pelletsPerMin)
          })]
        })]
      })
    }

    function ra(ss) {
      let {
        view: Qs,
        store: fs,
        explain: ws,
        explainOnce: Ds
      } = ss;
      const {
        t: Ks
      } = (0, dw.D)(), {
        status: ls
      } = Qs, [Fs, vs] = (0, Ts.useState)(!1), Us = da(ls, OQ), as = da(ls, AQ), Bs = !da(ls, eQ), Os = ls.baf2RxHeat > 100;
      return (0, GD.jsxs)(GD.Fragment, {
        children: [(0, GD.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, GD.jsx)(ta, {
            status: ls,
            pending: Qs.throttlePending,
            store: fs,
            explain: ws
          }), (0, GD.jsx)(aa, {
            on: as,
            label: as ? Ks(`${La}rxOdLeft`, {
              time: ND(Ks, ls.baf2RxOdLeft)
            }) : Ks(`${La}rxOverdrive`),
            locked: Bs,
            pending: 0 !== (Qs.pendingFlags & AQ),
            toggle: () => {
              Bs ? ws(`${La}rxOverdriveTier`, {
                amount: String(Hs(13))
              }) : as ? fs.setFlag(AQ, !1) : Qs.odConfirmed ? fs.setFlag(AQ, !0) : vs(!0)
            }
          }), Us || Qs.startGuard ? (0, GD.jsx)(nK.v, {
            disabled: Qs.busy.has("start") || Qs.startGuard,
            onClick: () => {
              fs.tap("start", (() => {
                fs.setFlag(OQ, !1)
              }))
            },
            children: Ks(Qs.startGuard ? `${La}rxStarting` : `${La}rxStart`)
          }) : (0, GD.jsx)("span", {
            className: kw()("Baf2RxScram", {
              Pulse: Os
            }),
            children: (0, GD.jsx)(nK.J, {
              onClick: () => {
                fs.shutDown()
              },
              children: Ks(`${La}rxScram`)
            })
          })]
        }), (0, GD.jsx)(Ja, {
          status: ls
        }), Fs && (0, GD.jsx)(Ka, {
          id: "baf2RxOdTitle",
          title: `${La}rxOdConfirmTitle`,
          body: `${La}rxOdConfirmBody`,
          yes: `${La}rxOdConfirm`,
          cancel: () => {
            vs(!1)
          },
          confirm: () => {
            vs(!1), fs.tap("odConfirm", (() => {
              fs.confirmOverdrive(), fs.setFlag(AQ, !0)
            })), Ds(`${La}rxWhy_overdrive`)
          }
        })]
      })
    }

    function ua(ss) {
      let {
        view: Qs,
        store: fs,
        keepSize: Ts
      } = ss;
      const {
        t: ws
      } = (0, dw.D)(), {
        status: Ds
      } = Qs;
      return (0, GD.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, GD.jsx)(Ha, {
          kind: "reactor",
          dims: Qs.dims,
          cap: Ds.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: ss => {
            fs.resize(ss)
          }
        }), Ts ? (0, GD.jsx)(nK.k, {
          onClick: Ts,
          children: ws(`${La}rxKeepSize`)
        }) : (0, GD.jsxs)(GD.Fragment, {
          children: [(0, GD.jsx)(aa, {
            on: Qs.guide,
            label: ws(`${La}rxGuide`),
            toggle: () => {
              fs.toggleGuide()
            }
          }), da(Ds, NQ) && (0, GD.jsx)(aa, {
            on: Qs.starter,
            label: ws(`${La}rxStarter`),
            toggle: () => {
              fs.toggleStarter()
            }
          }), (0, GD.jsx)(fa, {
            status: Ds,
            store: fs,
            busy: Qs.busy.has("fill")
          })]
        })]
      })
    }

    function Ia(ss) {
      let {
        need: Qs,
        kind: fs = "reactor",
        explain: Ts
      } = ss;
      const {
        t: ws
      } = (0, dw.D)(), Ds = Qs.length <= 3, Ks = Qs.reduce(((ss, Qs) => {
        let [, fs] = Qs;
        return ss + fs
      }), 0);
      return (0, GD.jsxs)("div", {
        className: kw()("Baf2RxParts", {
          Compact: !Ds
        }),
        onClick: () => {
          Ts("battery" === fs ? `${La}batWhy_store` : `${La}rxShellHint`)
        },
        children: [Ks > 0 && (0, GD.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Ks ? ws(`${La}rxBlocksOne`) : ws(`${La}rxBlocks`, {
            blocks: String(Ks)
          })
        }), 0 === Qs.length ? (0, GD.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: ws("battery" === fs ? `${La}batPartsDone` : `${La}rxShellDone`)
        }) : eF(Qs).map((ss => {
          let [Qs, fs, Ts] = ss;
          const Ks = function(ss) {
            const Qs = jF[ss];
            if (void 0 === Qs) return null;
            const [fs, Ts, ws] = cF[Qs].colour.map((ss => Math.round(255 * ss)));
            return `rgb(${fs}, ${Ts}, ${ws})`
          }(Qs);
          return (0, GD.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, TD.f)(ws, Qs),
            children: [(0, GD.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Ks ? {
                visibility: "hidden"
              } : {
                background: Ks
              },
              title: ws(`${La}rxShopGhost`)
            }), (0, GD.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, GD.jsx)(Jw.e, {
                itemName: Qs,
                amount: 0
              })
            }), (0, GD.jsx)("span", {
              className: "Baf2RxChipName",
              children: Ds ? `${fs} ${ls=(0,TD.f)(ws,Qs),ls.replace(/^(Reactor|Battery) (?=\S)/,"")}` : fs
            }), Ts >= fs ? (0, GD.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, GD.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Ds ? ws(`${La}rxShopShort`, {
                count: String(fs - Ts)
              }) : "\u2212" + (fs - Ts)
            })]
          }, Qs);
          var ls
        }))]
      })
    }
    const pa = "buildAFactory2Game:";

    function xa(ss) {
      var Qs, fs, ws, Ds, Ks, ls, Fs;
      let {
        store: vs,
        close: Us
      } = ss;
      const {
        t: Hs
      } = (0, dw.D)(), as = qK(), Bs = la(vs), {
        explained: Os,
        explain: As
      } = RH("baf2RxExplained"), Ms = (0, Ts.useCallback)(((ss, Qs) => {
        As(Hs(ss, Qs))
      }), [As, Hs]), ys = null === Bs || void 0 === Bs ? void 0 : Bs.status, es = !0 === (null === ys || void 0 === ys ? void 0 : ys.baf2BatReadOnly), ns = ss => {
        ys && as.send(BQ(ys.baf2BatAt, ss))
      }, [Ns, cs, Gs] = null !== (Qs = null === Bs || void 0 === Bs ? void 0 : Bs.dims) && void 0 !== Qs ? Qs : [0, 0, 0], Cs = hF(null !== (fs = null === Bs || void 0 === Bs ? void 0 : Bs.gH) && void 0 !== fs ? fs : 0), ks = !0 === (null === ys || void 0 === ys ? void 0 : ys.baf2BatFormed), hs = null !== (ws = null === ys || void 0 === ys ? void 0 : ys.baf2BatStored) && void 0 !== ws ? ws : 0, Zs = Math.max(1, null !== (Ds = null === ys || void 0 === ys ? void 0 : ys.baf2BatIslandCap) && void 0 !== Ds ? Ds : 1), Ls = Math.min(100, 100 * hs / Zs), ds = null === ys || void 0 === ys ? void 0 : ys.baf2BatNetPerS, ts = function(ss, Qs, fs) {
        return fs > 0 && Qs >= fs ? "full" : void 0 !== ss && ss >= .05 ? "charging" : void 0 !== ss && ss <= -.05 && Qs > 0 ? "draining" : "steady"
      }(ds, hs, null !== (Ks = null === ys || void 0 === ys ? void 0 : ys.baf2BatIslandCap) && void 0 !== Ks ? Ks : 0), rs = null !== (ls = null === ys || void 0 === ys ? void 0 : ys.baf2BatMadePerS) && void 0 !== ls ? ls : 0, us = null !== (Fs = null === ys || void 0 === ys ? void 0 : ys.baf2BatUsedPerS) && void 0 !== Fs ? Fs : 0;
      let Is, ps = {},
        xs = "info";
      if (ys)
        if (ks) "charging" === ts ? (Is = `${pa}batLine_charging`, ps = {
          time: ND(Hs, (Zs - hs) / Math.max(.05, null !== ds && void 0 !== ds ? ds : 0))
        }, xs = "ok") : "draining" === ts ? (Is = `${pa}batLine_draining`, ps = {
          time: ND(Hs, hs / Math.max(.05, -(null !== ds && void 0 !== ds ? ds : 0)))
        }, xs = "warn") : Is = "full" === ts ? `${pa}batLine_full` : hs <= 0 && us > 0 ? `${pa}batLine_empty` : `${pa}batLine_steady`;
        else {
          var qs;
          const ss = ka({
            left: ys.baf2BatNeed.reduce(((ss, Qs) => {
              let [, fs] = Qs;
              return ss + fs
            }), 0),
            bad: ys.baf2BatBad,
            rods: 1,
            canFill: !0 === ys.baf2BatCanFill,
            melted: !1
          });
          Is = ss.key, ps = {
            count: String(null !== (qs = ss.params.count) && void 0 !== qs ? qs : 0)
          }, xs = ss.tone
        }
      else Is = `${pa}batLine_steady`;
      const ms = Math.max(rs, us, 1);
      return (0, GD.jsx)(eK.d, {
        close: Us,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, GD.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, GD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, GD.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, GD.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, GD.jsx)(Jw.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, GD.jsxs)("div", {
                children: [(0, GD.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: Hs(`${pa}batTitle`)
                }), ys && (0, GD.jsxs)("p", {
                  className: kw()("Baf2RxSubtitle", {
                    good: ks && "charging" === ts,
                    warn: ks && "draining" === ts
                  }),
                  children: [Ns, "\xd7", cs, "\xd7", Gs, " \xb7 ", Hs(ks ? `${pa}batState_${ts}` : `${pa}rxSubPlanShort`)]
                })]
              })]
            }), (0, GD.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [ys && !es && (0, GD.jsx)(Fa, {
                kind: "battery",
                cap: ks ? Cs : void 0,
                busy: null === Bs || void 0 === Bs ? void 0 : Bs.busy.has("apart"),
                apart: () => {
                  vs.tap("apart", (() => {
                    ns("apart")
                  }))
                }
              }), (0, GD.jsx)(nK.l, {
                onClick: Us
              })]
            })]
          }), Bs && ys && (0, GD.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, GD.jsxs)("div", {
              className: kw()("Baf2RxFlow Baf2BatFlow", {
                Plan: !ks
              }),
              children: [(0, GD.jsx)(bH, {
                kind: "Power",
                label: Hs(`${pa}batMade`),
                number: ks ? `\u26a1 ${hF(rs)}/s` : "\u2014",
                note: Hs(`${pa}batMadeNote`),
                share: ks ? rs / ms : void 0,
                onExplain: () => {
                  Ms(`${pa}batWhy_made`)
                }
              }), (0, GD.jsx)(WH, {
                kind: "Power",
                step: ks ? ca(rs, ms) : 0,
                planned: !ks
              }), (0, GD.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Ms(`${pa}batWhy_store`)
                },
                children: [(0, GD.jsx)(XH, {
                  max: 100,
                  bands: [{
                    upTo: ks ? Ls : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, GD.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, GD.jsx)("b", {
                    className: "Baf2BatStored",
                    children: ks ? Hs(`${pa}batStoredOf`, {
                      amount: hF(hs),
                      cap: hF(ys.baf2BatIslandCap)
                    }) : Hs(`${pa}batWillHold`, {
                      cap: Cs
                    })
                  }), (0, GD.jsx)("span", {
                    children: Hs(`${pa}batAdds`, {
                      cap: Cs
                    })
                  }), ks && (0, GD.jsx)("small", {
                    children: Hs(`${pa}batBreakNote`, {
                      cap: Cs
                    })
                  })]
                })]
              }), (0, GD.jsx)(WH, {
                kind: "Power",
                step: ks ? ca(us, ms) : 0,
                planned: !ks
              }), (0, GD.jsx)(bH, {
                kind: "Power",
                label: Hs(`${pa}batUsed`),
                number: ks ? `\u26a1 ${hF(us)}/s` : "\u2014",
                note: Hs(`${pa}batUsedNote`),
                share: ks ? us / ms : void 0,
                onExplain: () => {
                  Ms(`${pa}batWhy_used`)
                }
              })]
            }), (0, GD.jsx)(PH, {
              text: Hs(Is, ps),
              tone: xs,
              explained: Os
            }), es ? (0, GD.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: Hs(`${pa}rxNotYours`)
            }) : !ks && (0, GD.jsxs)(GD.Fragment, {
              children: [(0, GD.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, GD.jsx)(Ha, {
                  kind: "battery",
                  dims: Bs.dims,
                  cap: ys.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: ss => {
                    vs.resize(ss)
                  }
                }), (0, GD.jsx)(aa, {
                  on: Bs.guide,
                  label: Hs(`${pa}rxGuide`),
                  toggle: () => {
                    vs.toggleGuide()
                  }
                }), ys.baf2BatCanFill && (0, GD.jsx)(nK.o, {
                  disabled: !nF("battery", ys.baf2BatNeed) || Bs.busy.has("fill"),
                  onClick: () => {
                    vs.tap("fill", (() => {
                      ns("fill")
                    }))
                  },
                  children: Hs(`${pa}rxFill`)
                })]
              }), (0, GD.jsx)(Ia, {
                need: ys.baf2BatNeed,
                kind: "battery",
                explain: Ms
              })]
            })]
          })]
        })
      })
    }
    const qa = "buildAFactory2Game:",
      ma = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function ia(ss, Qs) {
      return ss === ol ? null : Qs ? "#4a4440" : ss < sF ? ma[ss - Sl] : ss === sF ? "#3fd0f0" : ss === QF ? "#2c3e4c" : "#55585e"
    }

    function Va(ss) {
      let {
        inner: Qs,
        looks: fs,
        layer: Ts,
        setLayer: ws,
        glow: Ds,
        melted: Ks,
        explain: ls
      } = ss;
      const {
        t: Fs
      } = (0, dw.D)(), [vs, Us, Hs] = Qs, as = Math.max(0, Math.min(Us - 1, Ts)), Bs = [];
      for (let As = 0; As < Hs; As++)
        for (let ss = 0; ss < vs; ss++) {
          var Os;
          const Qs = null !== (Os = fs[(as * Hs + As) * vs + ss]) && void 0 !== Os ? Os : ol,
            Ts = ia(Qs, Ks),
            ws = Qs >= Sl && Qs < sF;
          Bs.push(null === Ts ? (0, GD.jsx)("circle", {
            cx: ss + .5,
            cy: As + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${ss},${As}`) : (0, GD.jsx)("rect", {
            x: ss + .06,
            y: As + .06,
            width: .88,
            height: .88,
            fill: Ts,
            opacity: ws && !Ks ? .5 + .5 * Ds : 1,
            onClick: ss => {
              ss.stopPropagation();
              const fs = Za(Qs);
              ls(fs.key, fs.params)
            }
          }, `${ss},${As}`))
        }
      return (0, GD.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, GD.jsx)("svg", {
          className: kw()("Baf2RxMapGrid", {
            Melted: Ks
          }),
          viewBox: `0 0 ${Math.max(1,vs)} ${Math.max(1,Hs)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": Fs(`${qa}rxWhy_core`),
          onClick: () => {
            ls(`${qa}rxWhy_core`, {})
          },
          children: Bs
        }), Us > 1 && (0, GD.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, GD.jsx)("button", {
            type: "button",
            "aria-label": Fs(`${qa}rxLayerDown`),
            disabled: as <= 0,
            onClick: () => {
              ws(as - 1)
            },
            children: "\u25bc"
          }), (0, GD.jsxs)("span", {
            children: [(0, GD.jsx)("span", {
              className: "HideNarrow",
              children: Fs(`${qa}rxLayer`, {
                n: String(as + 1),
                of: String(Us)
              })
            }), (0, GD.jsx)("span", {
              className: "ShowNarrow",
              children: Fs(`${qa}rxLayerShort`, {
                n: String(as + 1),
                of: String(Us)
              })
            })]
          }), (0, GD.jsx)("button", {
            type: "button",
            "aria-label": Fs(`${qa}rxLayerUp`),
            disabled: as >= Us - 1,
            onClick: () => {
              ws(as + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Ea = "buildAFactory2Game:",
      za = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: El,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: BF,
        kind: "red"
      }],
      Ya = [50, El, 100];

    function ga(ss) {
      let {
        stats: Qs,
        t: fs,
        explain: Ts
      } = ss;
      const ws = wF(Qs),
        Ds = Math.max(1, Qs.fuelHeat, Qs.cooling, Qs.size),
        Ks = [
          ["fuel", `${Ea}rxBarRods`, Qs.fuelHeat],
          ["cooling", `${Ea}rxBarCooling`, Qs.cooling],
          ["size", `${Ea}rxBarSize`, Qs.size]
        ];
      return (0, GD.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          Ts(`${Ea}rxWhy_bars`)
        },
        children: [(0, GD.jsx)("span", {
          className: "Baf2RxMostLine",
          children: fs(`${Ea}rxMost`, {
            amount: hF(Math.min(Qs.fuelHeat, Qs.cooling, Qs.size))
          })
        }), (0, GD.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Ks.map((ss => {
            let [Qs, Ts, Ks] = ss;
            return (0, GD.jsxs)("span", {
              className: kw()("Baf2RxMostBar", Qs, {
                Low: Qs === ws
              }),
              children: [(0, GD.jsx)("small", {
                children: fs(Ts)
              }), (0, GD.jsx)("i", {
                children: (0, GD.jsx)("b", {
                  style: {
                    width: 100 * Ks / Ds + "%"
                  }
                })
              })]
            }, Qs)
          }))
        })]
      })
    }

    function ba(ss) {
      var Qs;
      let {
        view: fs,
        heat: ws,
        settle: Ds,
        settleLine: Ks,
        settleBad: ls,
        explain: Fs
      } = ss;
      const {
        t: vs
      } = (0, dw.D)(), {
        status: Us
      } = fs, Hs = Us.baf2RxAt.join(","), [as, Bs] = (0, Ts.useState)((() => ha(fs.inner)));
      (0, Ts.useEffect)((() => {
        Bs(ha(fs.inner))
      }), [Hs, fs.inner[1]]);
      const Os = null !== (Qs = fs.plan) && void 0 !== Qs ? Qs : AF(Us),
        As = fs.plan ? fs.plan.powerPerUnit : Us.baf2RxStats[8],
        Ms = null === ws ? null : "alarm" === (ys = aF(Us)) ? "red" : "hot" === ys ? "hot" : "warm" === ys ? "warm" : "cold";
      var ys;
      const es = !Us.baf2RxFormed && function(ss, Qs) {
          return 0 !== (ss.baf2RxFlags & Qs)
        }(Us, MQ),
        ns = Us.baf2RxDamage,
        Ns = Us.baf2RxDamageTrend;
      return (0, GD.jsxs)("div", {
        className: kw()("Baf2RxCore", null !== Ms && void 0 !== Ms ? Ms : "plan"),
        children: [(0, GD.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, GD.jsx)(Va, {
            inner: fs.inner,
            looks: fs.looks,
            layer: as,
            setLayer: Bs,
            glow: Us.baf2RxFormed ? Us.baf2RxThrottle / 100 : 1,
            melted: es,
            explain: Fs
          }), (0, GD.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              Fs(`${Ea}rxWhy_heat`)
            },
            children: [null !== ws ? (0, GD.jsxs)(GD.Fragment, {
              children: [(0, GD.jsx)("b", {
                children: vs(`${Ea}rxHeatPct`, {
                  pct: String(ws)
                })
              }), (0, GD.jsx)("span", {
                className: kw()("Baf2RxBand", Ms),
                children: vs(`${Ea}rxBand_${Ms}`)
              })]
            }) : (0, GD.jsx)("b", {
              children: vs(`${Ea}rxHeat`)
            }), null !== Ks && (0, GD.jsx)("span", {
              className: kw()("Baf2RxSettle", {
                Bad: ls
              }),
              children: Ks
            }), ns >= 1 && (0, GD.jsxs)("span", {
              className: kw()("Baf2RxDamage", Ns),
              children: [vs(`${Ea}rxDamageLine`, {
                pct: String(ns)
              }), " \xb7 ", vs(`${Ea}rxDamage_${Ns}`), (0, GD.jsx)("i", {
                children: (0, GD.jsx)("b", {
                  style: {
                    width: `${Math.min(100,ns)}%`
                  }
                })
              })]
            })]
          }), (0, GD.jsx)(XH, {
            max: BF,
            bands: za,
            ticks: Ya,
            now: ws,
            settle: Ds,
            settleTone: ls ? "bad" : null,
            onExplain: () => {
              Fs(`${Ea}rxWhy_heat`)
            }
          })]
        }), (0, GD.jsx)(ga, {
          stats: Os,
          t: vs,
          explain: Fs
        }), As > 0 && (0, GD.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            Fs(`${Ea}rxWhy_perPellet`)
          },
          children: vs(`${Ea}rxPerPellet`, {
            amount: hF(As)
          })
        })]
      })
    }

    function Wa(ss, Qs) {
      var fs;
      if (!ss.baf2RxStore) return {
        note: Qs(`${Ea}rxUpTo`, {
          amount: hF(ss.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [Ts, ws] = ss.baf2RxStore, Ds = ws > 0 ? Ts / ws : 0, Ks = String(Math.floor(100 * Ds)), ls = null !== (fs = ss.baf2RxStoreNetPerS) && void 0 !== fs ? fs : 0, Fs = function(ss) {
        var Qs, fs;
        const [Ts, ws] = null !== (Qs = ss.baf2RxStore) && void 0 !== Qs ? Qs : [0, 0], Ds = null !== (fs = ss.baf2RxStoreNetPerS) && void 0 !== fs ? fs : 0;
        return ws > 0 && Ts >= ws - 1 ? "running" === ss.baf2RxState ? `${Ba}rxStoreFull` : `${Ba}rxStoreFullOnly` : Ds > .05 ? `${Ba}rxStoreLine` : Ds < -.05 ? "running" === ss.baf2RxState ? `${Ba}rxStoreUsesMore` : `${Ba}rxStoreDraining` : `${Ba}rxStorePct`
      }(ss);
      return {
        note: Qs(Fs, Fs === `${Ea}rxStoreLine` ? {
          pct: Ks,
          time: ND(Qs, (ws - Ts) / ls)
        } : {
          pct: Ks
        }),
        share: Ds
      }
    }

    function Xa(ss) {
      let {
        view: Qs,
        explain: fs,
        preview: Ts
      } = ss;
      const {
        t: ws
      } = (0, dw.D)(), {
        status: Ds
      } = Qs, Ks = Wl(Rl(...Qs.dims)), ls = Na(Ds), Fs = Math.min(Math.round(Ds.baf2RxFuel), Ks.fuel), vs = "running" === Ds.baf2RxState, Us = vs ? ca(Ds.baf2RxOut, Ds.baf2RxMaxNow) : 0, Hs = function(ss, Qs, fs) {
        const Ts = ya(ss),
          ws = "cryo" === Ts.CB,
          Ds = fs ? fs.coolantSecs : Ts.pct >= 100 && ss.baf2RxOut >= 1 ? na(ss, ss.baf2RxThrottle).coolantSecs : null;
        let Ks, ls = !1;
        if (Ts.pct < 100) {
          const fs = 1 === Ts.makersShort,
            Ds = !ws && ss.baf2RxCryoOpen ? "OrCryo" : "";
          Ks = Ts.makersShort > 0 ? Qs(ws ? `${Ea}rxCryoAddMixer${fs?"":"s"}` : `${Ea}rxWaterAddCondenser${fs?"":"s"}${Ds}`, {
            count: String(Ts.makersShort)
          }) : Qs(`${Ea}rxWaterNeeds`, {
            rate: Ua(Ts.needPerS)
          })
        } else if (null !== Ds) Ks = Qs(`${Ea}rxWaterRunsOut`, {
          time: ND(Qs, Ds)
        });
        else if (Ts.waterBeside > 0) Ks = Qs(`${Ea}rxCryoPlusWater`, {
          rate: Ua(Ts.waterBeside)
        });
        else {
          const ss = function(ss) {
            return ss.inPerS <= 0 ? "rxWaterNoSupply" : ss.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(Ts);
          ls = "rxWaterNoSupply" === ss, Ks = Qs(`${Ea}${ss}`, {
            amount: hF(Ts.stored)
          })
        }
        return {
          kind: ws ? "Cryo" : "Water",
          label: Qs(ws ? `${Ea}rxCryo` : `${Ea}rxWater`),
          number: `${Ua(Ts.usePerS)}/s`,
          preview: fs ? `${Ua(fs.coolPerS)}/s` : null,
          note: Ks,
          tone: "noWater" === ss.baf2RxState ? "danger" : ls ? "warn" : (Fs = Ts.pct, vs = Ds, Fs < 100 ? "danger" : null === vs ? null : vs < 300 ? "danger" : "warn"),
          share: Ts.pct / 100,
          why: ws ? `${Ea}rxWhy_cryo` : `${Ea}rxWhy_water`,
          short: Ts.pct < 100
        };
        var Fs, vs
      }(Ds, ws, Ts), as = NF(Ds, Ks.waste, ls), Bs = Wa(Ds, ws), Os = na(Ds, Ds.baf2RxTarget), As = vs && Math.abs(Os.settle - Ds.baf2RxHeat) >= 3, Ms = Ts ? Ts.pelletsPerMin / 60 : null;
      return (0, GD.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, GD.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, GD.jsx)(bH, {
            kind: "Fuel",
            label: ws(`${Ea}rxFuel`),
            number: String(Fs),
            preview: null !== Ms && Ms > 0 && Ds.baf2RxFuel > 0 ? ND(ws, Ds.baf2RxFuel / Ms) : null,
            note: Ds.baf2RxFuel <= 0 ? ws(`${Ea}rxFuelEmpty`) : ls > 0 ? ws(`${Ea}rxFuelLeft`, {
              time: ND(ws, Ds.baf2RxFuel / ls)
            }) : ws(1 === Fs ? `${Ea}rxFuelPellet` : `${Ea}rxFuelPellets`),
            tone: "noFuel" === Ds.baf2RxState ? "danger" : Ds.baf2RxFuel < 2 ? "warn" : null,
            share: Ds.baf2RxFuel / Ks.fuel,
            onExplain: () => {
              fs(`${Ea}rxWhy_fuel`)
            }
          }), (0, GD.jsx)(bH, {
            kind: Hs.kind,
            label: Hs.label,
            number: Hs.number,
            preview: Hs.preview,
            note: Hs.note,
            tone: Hs.tone,
            share: Hs.share,
            onExplain: () => {
              fs(Hs.why)
            }
          })]
        }), (0, GD.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, GD.jsx)(WH, {
            kind: "Fuel",
            step: Us,
            short: "noFuel" === Ds.baf2RxState
          }), (0, GD.jsx)(WH, {
            kind: Hs.kind,
            step: Us,
            short: Hs.short || "noWater" === Ds.baf2RxState
          })]
        }), (0, GD.jsx)(ba, {
          view: Qs,
          heat: Ds.baf2RxHeat,
          settle: Math.min(BF, Os.settle),
          settleLine: As ? ws(`${Ea}rxHeatSettles`, {
            pct: String(Math.round(Os.settle)),
            time: ND(ws, Os.settleS)
          }) : null,
          settleBad: Os.settle > 100,
          explain: fs
        }), (0, GD.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, GD.jsx)(WH, {
            kind: "Power",
            step: Us
          }), (0, GD.jsx)(WH, {
            kind: "Waste",
            step: vs && Ds.baf2RxFuel - Ds.baf2RxPu > 0 ? Us : 0,
            short: as.full
          })]
        }), (0, GD.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, GD.jsx)(bH, {
            kind: "Power",
            label: ws(`${Ea}rxPowerOut`),
            number: `\u26a1 ${hF(Ds.baf2RxOut)}/s`,
            preview: Ts ? hF(Ts.out) : null,
            note: Bs.note,
            share: Bs.share,
            onExplain: () => {
              fs(`${Ea}rxWhy_power`)
            }
          }), (0, GD.jsx)(bH, {
            kind: "Waste",
            label: ws(`${Ea}rxWaste`),
            number: `${Math.floor(Ds.baf2RxWaste)}/${Ks.waste}`,
            note: as.full ? ws(`${Ea}rxWasteFull`) : null !== as.fullInS ? ws(`${Ea}rxWasteFullIn`, {
              time: ND(ws, as.fullInS)
            }) : ws(`${Ea}rxWasteSpent`),
            tone: "wasteFull" === Ds.baf2RxState ? "danger" : as.full ? "warn" : null,
            share: Ds.baf2RxWaste / Ks.waste,
            onExplain: () => {
              fs(`${Ea}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function Ra(ss) {
      let {
        view: Qs,
        explain: fs
      } = ss;
      const {
        t: Ts
      } = (0, dw.D)(), ws = Qs.plan;
      if (!ws) return null;
      const Ds = ws.fuelHeat <= 0 ? null : ws.cooling > 0 ? Math.min(BF, 100 * ws.fuelHeat / ws.cooling) : BF,
        Ks = Ts(`${Ea}rxPlanAtFull`);
      return (0, GD.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, GD.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, GD.jsx)(bH, {
            kind: "Fuel",
            label: Ts(`${Ea}rxFuel`),
            number: Ts(`${Ea}rxPlanPerMin`, {
              amount: ZF(ws.pelletsPerMin)
            }),
            note: Ts(`${Ea}rxPlanPellets`),
            onExplain: () => {
              fs(`${Ea}rxWhy_fuel`)
            }
          }), (0, GD.jsx)(bH, {
            kind: "Water",
            label: Ts(`${Ea}rxWater`),
            number: `${Ua(ws.waterPerS)}/s`,
            note: Qs.status.baf2RxCryoOpen && ws.waterPerS > 0 ? Ts(`${Ea}rxPlanOrCryo`, {
              rate: Ua(vF(ws, sQ.c) * sQ.l)
            }) : Ks,
            onExplain: () => {
              fs(`${Ea}rxWhy_water`)
            }
          })]
        }), (0, GD.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, GD.jsx)(WH, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, GD.jsx)(WH, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, GD.jsx)(ba, {
          view: Qs,
          heat: null,
          settle: Ds,
          settleLine: null === Ds ? null : Ts(`${Ea}rxPlanHeat`, {
            pct: String(Math.round(Ds))
          }),
          settleBad: null !== Ds && Ds > 100,
          explain: fs
        }), (0, GD.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, GD.jsx)(WH, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, GD.jsx)(WH, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, GD.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, GD.jsx)(bH, {
            kind: "Power",
            label: Ts(`${Ea}rxPowerOut`),
            number: `\u26a1 ${hF(ws.max)}/s`,
            note: Ks,
            onExplain: () => {
              fs(`${Ea}rxWhy_power`)
            }
          }), (0, GD.jsx)(bH, {
            kind: "Waste",
            label: Ts(`${Ea}rxWaste`),
            number: Ts(`${Ea}rxPlanPerMin`, {
              amount: ZF(ws.pelletsPerMin)
            }),
            note: Ts(`${Ea}rxWasteSpent`),
            onExplain: () => {
              fs(`${Ea}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Pa = "buildAFactory2Game:",
      oa = {
        key: `${Pa}rxWaiting`,
        params: {},
        tone: "info"
      };

    function Sa(ss, Qs) {
      return 0 !== (ss.baf2RxFlags & Qs)
    }

    function sB(ss) {
      var Qs, fs;
      let {
        store: ws,
        close: Ds
      } = ss;
      const {
        t: Ks
      } = (0, dw.D)(), ls = la(ws), {
        explained: Fs,
        hinting: vs,
        explain: Us,
        explainOnce: Hs
      } = RH("baf2RxExplained"), as = (0, Ts.useCallback)(((ss, Qs) => {
        Us(Ks(ss, Qs))
      }), [Us, Ks]), Bs = (0, Ts.useCallback)(((ss, Qs) => {
        Hs(ss, Ks(ss, Qs))
      }), [Hs, Ks]), [Os, As] = (0, Ts.useState)(!1), [Ms, ys] = (0, Ts.useState)(!1), es = null === ls || void 0 === ls ? void 0 : ls.status, ns = null === es || void 0 === es ? void 0 : es.baf2RxAt.join(","), Ns = !0 === (null === es || void 0 === es ? void 0 : es.baf2RxFormed);
      (0, Ts.useEffect)((() => {
        ys(!1), As(!1)
      }), [ns, Ns]), (0, Ts.useEffect)((() => (ws.opened(), () => {
        ws.closed()
      })), [ws]);
      const cs = void 0 !== es && Sa(es, nQ),
        Gs = es ? Ns ? aF(es) : null !== ls && void 0 !== ls && ls.plan ? function(ss, Qs) {
          if (ss <= 0) return "off";
          if (Qs <= 0) return "alarm";
          const fs = 100 * ss / Qs;
          return fs < 50 ? "calm" : fs < DF ? "warm" : fs <= 100 ? "hot" : "alarm"
        }(ls.plan.fuelHeat, ls.plan.cooling) : "off" : "off",
        Cs = es ? OF(es) : null,
        ks = ls ? ls.waiting ? oa : Ns ? Ca(ls.status) : function(ss) {
          var Qs, fs;
          const {
            status: Ts
          } = ss;
          return ka({
            left: Ts.baf2RxNeed.reduce(((ss, Qs) => {
              let [, fs] = Qs;
              return ss + fs
            }), 0),
            bad: Ts.baf2RxBad,
            rods: null !== (Qs = null === (fs = ss.plan) || void 0 === fs ? void 0 : fs.rods) && void 0 !== Qs ? Qs : 0,
            canFill: Sa(Ts, yQ),
            melted: Sa(Ts, MQ),
            idle: ss.looks.reduce(((ss, Qs) => ss + (Qs === QF ? 1 : 0)), 0)
          })
        }(ls) : null,
        hs = vs && null !== ks && ("ok" === ks.tone || "info" === ks.tone),
        Zs = es ? function(ss) {
          const Qs = 0 !== (ss.baf2RxFlags & OQ),
            fs = ss.baf2RxHeat < Yl;
          return 0 !== (ss.baf2RxFlags & MQ) || fs && (Qs || !ss.baf2RxFormed) ? null : ss.baf2RxFormed && !Qs ? {
            key: `${HF}rxApartScram`,
            params: {}
          } : {
            key: `${HF}rxApartCooling`,
            params: {
              pct: String(Yl)
            }
          }
        }(es) : null,
        [Ls, ds, ts] = null !== (Qs = null === ls || void 0 === ls ? void 0 : ls.dims) && void 0 !== Qs ? Qs : [0, 0, 0],
        rs = `${Ls}\xd7${ds}\xd7${ts}`;
      return (0, GD.jsx)(eK.d, {
        close: Ds,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, GD.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, GD.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, GD.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, GD.jsx)(va, {
                mood: Gs
              }), (0, GD.jsxs)("div", {
                children: [(0, GD.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Ks(`${Pa}rxTitle`)
                }), ls && (0, GD.jsxs)("p", {
                  className: kw()("Baf2RxSubtitle", Ns && (null === Cs || void 0 === Cs ? void 0 : Cs.tone)),
                  children: [Ns && !cs ? (0, GD.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Ks(`${Pa}rxChangeSize`),
                    onClick: () => {
                      if (!es) return;
                      const ss = Sa(es, OQ);
                      var Qs;
                      (Qs = {
                        scram: ss,
                        heat: es.baf2RxHeat
                      }).scram && Qs.heat < Yl ? As(!0) : as(ss ? `${Pa}rxResizeCooling` : `${Pa}rxResizeHot`, {
                        pct: String(Yl)
                      })
                    },
                    children: [rs, " \u270e"]
                  }) : rs, " \xb7 ", Ks(Ns ? null !== (fs = null === Cs || void 0 === Cs ? void 0 : Cs.label) && void 0 !== fs ? fs : `${Pa}rxState_running` : `${Pa}rxSubPlanShort`)]
                })]
              })]
            }), (0, GD.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [ls && !cs && (0, GD.jsx)(Fa, {
                kind: "reactor",
                busy: ls.busy.has("apart"),
                whyNot: Zs ? () => {
                  as(Zs.key, Zs.params)
                } : null,
                apart: () => {
                  ws.tap("apart", (() => {
                    ws.send("apart")
                  }))
                }
              }), (0, GD.jsx)(nK.l, {
                onClick: Ds
              })]
            })]
          }), ls && ks && (0, GD.jsxs)("div", {
            className: "Baf2RxBody",
            children: [Ns ? (0, GD.jsx)(Xa, {
              view: ls,
              explain: as,
              preview: ea(ls.status)
            }) : (0, GD.jsx)(Ra, {
              view: ls,
              explain: as
            }), (0, GD.jsx)(PH, {
              text: hs ? `${Ga(Ks,ks)} ${Ks(`${Pa}rxTapHint`)}` : Ga(Ks, ks),
              tone: ks.tone,
              explained: Fs
            }), cs ? (0, GD.jsxs)(GD.Fragment, {
              children: [(0, GD.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Ks(`${Pa}rxNotYours`)
              }), (0, GD.jsx)(Ta, {
                status: ls.status,
                store: ws,
                readOnly: !0
              })]
            }) : Ns && !Ms ? (0, GD.jsxs)(GD.Fragment, {
              children: [(0, GD.jsx)(ra, {
                view: ls,
                store: ws,
                explain: as,
                explainOnce: Bs
              }), void 0 !== ls.status.baf2RxLayout && sa(ls.status) && (0, GD.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, GD.jsx)(Ta, {
                  status: ls.status,
                  store: ws,
                  readOnly: !1,
                  bare: !0
                }), (0, GD.jsx)(fa, {
                  status: ls.status,
                  store: ws,
                  busy: ls.busy.has("fill")
                })]
              })]
            }) : (0, GD.jsxs)(GD.Fragment, {
              children: [(0, GD.jsx)(ua, {
                view: ls,
                store: ws,
                keepSize: Ns ? () => {
                  ys(!1)
                } : void 0
              }), yF(ls.dims, ls.status.baf2RxDims) && (0, GD.jsx)(Ia, {
                need: ls.status.baf2RxNeed,
                explain: as
              }), (0, GD.jsx)(Ta, {
                status: ls.status,
                store: ws,
                readOnly: !1
              })]
            }), Os && (0, GD.jsx)(Ka, {
              id: "baf2ResizeTitle",
              title: `${Pa}rxResizeConfirmTitle`,
              body: `${Pa}rxResizeConfirmBody`,
              yes: `${Pa}rxChangeSize`,
              cancel: () => {
                As(!1)
              },
              confirm: () => {
                As(!1), ys(!0)
              }
            })]
          })]
        })
      })
    }
    class QB {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(ss) {
        this.view = ss;
        for (const Qs of this.listeners) Qs()
      }
      get() {
        return this.view
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    }

    function fB(ss) {
      let {
        commands: Qs,
        store: fs,
        power: ws,
        water: Ds,
        reactor: Ks,
        battery: ls,
        collider: Fs,
        terminal: vs,
        quests: Us,
        tutorial: Hs,
        close: as,
        leave: Bs,
        askIslands: Os,
        showCore: As,
        openSocial: Ms
      } = ss;
      const {
        userContext: ys
      } = (0, tl.e)(), es = dl.featureFlags.useSocialFeatures && ys.isLoggedIn(), [ns, Ns] = (0, Ts.useState)((() => fs.get()));
      (0, Ts.useEffect)((() => fs.subscribe((() => {
        Ns(fs.get())
      }))), [fs]);
      const cs = "islands" === (null === ns || void 0 === ns ? void 0 : ns.kind) ? ns.backToCore : void 0;
      return (0, GD.jsxs)(xK.Provider, {
        value: Qs,
        children: ["core" === (null === ns || void 0 === ns ? void 0 : ns.kind) && (0, GD.jsx)(aH, {
          view: ns.core,
          close: as,
          askIslands: Os
        }), "dropMap" === (null === ns || void 0 === ns ? void 0 : ns.kind) && (0, GD.jsx)(MH, {
          message: ns.dropMap,
          quests: Us,
          close: as,
          leave: Bs
        }), "islands" === (null === ns || void 0 === ns ? void 0 : ns.kind) && (0, GD.jsx)(uH, {
          message: ns.islands,
          arrivedAtMs: ns.arrivedAtMs,
          close: cs ? () => {
            As(cs)
          } : as,
          leave: Bs,
          openSocial: es ? Ms : null
        }), "quests" === (null === ns || void 0 === ns ? void 0 : ns.kind) && (0, GD.jsx)(tU, {
          store: Us,
          tutorial: Hs,
          close: as
        }), "transfer" === (null === ns || void 0 === ns ? void 0 : ns.kind) && (0, GD.jsx)(Sv, {
          message: ns.transfer,
          arrivedAtMs: ns.arrivedAtMs,
          close: as,
          leave: Bs
        }), "power" === (null === ns || void 0 === ns ? void 0 : ns.kind) && (0, GD.jsx)(ZK, {
          store: ws,
          close: as
        }), "water" === (null === ns || void 0 === ns ? void 0 : ns.kind) && (0, GD.jsx)(al, {
          store: Ds,
          close: as
        }), "reactor" === (null === ns || void 0 === ns ? void 0 : ns.kind) && (0, GD.jsx)(sB, {
          store: Ks,
          close: as
        }), "battery" === (null === ns || void 0 === ns ? void 0 : ns.kind) && (0, GD.jsx)(xa, {
          store: ls,
          close: as
        }), "collider" === (null === ns || void 0 === ns ? void 0 : ns.kind) && (0, GD.jsx)(Bv, {
          store: Fs,
          close: as
        }), "terminal" === (null === ns || void 0 === ns ? void 0 : ns.kind) && (0, GD.jsx)(gH, {
          store: vs,
          close: as,
          send: ss => {
            Qs.send(ss)
          }
        })]
      })
    }
    var TB = fs(40512);

    function wB(ss, Qs) {
      return ss.distSq - Qs.distSq
    }
    class DB {
      constructor() {
        this.list = [], this.pool = []
      }
      add(ss, Qs, fs, Ts) {
        let ws = this.pool[this.list.length];
        ws || (ws = {
          x: 0,
          y: 0,
          distSq: 0,
          element: Qs,
          liftRem: fs,
          dot: Ts
        }, this.pool.push(ws)), ws.x = ss.x, ws.y = ss.y, ws.distSq = ss.distSq, ws.element = Qs, ws.liftRem = fs, ws.dot = Ts, this.list.push(ws)
      }
    }
    class KB {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = ss, this.sizes = new WeakMap, this.observer = new ResizeObserver((ss => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const Qs of ss) {
            const ss = Qs.borderBoxSize[0];
            "dot" !== Qs.target.dataset.crowded && 0 !== ss.inlineSize && 0 !== ss.blockSize && this.sizes.set(Qs.target, {
              width: ss.inlineSize,
              height: ss.blockSize
            })
          }
        })), this.remPx = 16, this.QH = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.hN = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.hN)
      }
      observe(ss) {
        this.observer.observe(ss)
      }
      unobserve(ss) {
        this.observer.unobserve(ss)
      }
      run(ss) {
        const Qs = ss.list;
        Qs.sort(wB);
        const fs = this.pxPerVw,
          Ts = this.pxPerVh;
        this.QH.length = 0, this.hud && this.QH.push(...this.hud.boxes(performance.now()));
        for (const Ds of Qs) {
          var ws;
          const ss = this.sizes.get(Ds.element);
          let Qs = "no";
          if (ss && ss.width > 0) {
            const ws = Ds.x * fs,
              Ks = Ds.y * Ts - Ds.liftRem * this.remPx;
            this.fit(ws, Ks, ss.width, ss.height) || (Qs = Ds.dot && this.fit(ws, Ks, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (ws = Ds.element.dataset.crowded) && void 0 !== ws ? ws : "no") !== Qs && ("no" === Qs ? delete Ds.element.dataset.crowded : Ds.element.dataset.crowded = Qs), "hidden" !== Qs && (0, TB.b)(Ds.element, Ds.x, Ds.y)
        }
        Qs.length = 0
      }
      fit(ss, Qs, fs, Ts) {
        const ws = ss - fs / 2,
          Ds = ss + fs / 2,
          Ks = Qs - Ts,
          ls = this.QH;
        for (let Fs = 0; Fs < ls.length; Fs += 4)
          if (ws < ls[Fs + 1] - 2 && Ds > ls[Fs] + 2 && Ks < ls[Fs + 3] - 2 && Qs > ls[Fs + 2] + 2) return !1;
        return ls.push(ws, Ds, Ks, Qs), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.hN)
      }
    }
    const lB = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class FB {
      constructor() {
        this.cards = lB.map((ss => document.getElementsByClassName(ss))), this.watched = lB.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(ss) {
        ss - this.refreshedAt > 1e3 && (this.refreshedAt = ss, this.stale = !0);
        for (let fs = 0; fs < this.cards.length; fs++) {
          var Qs;
          const ss = null !== (Qs = this.cards[fs][0]) && void 0 !== Qs ? Qs : null;
          ss !== this.watched[fs] && this.watch(fs, ss)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let ss = 0; ss < this.watched.length; ss++) this.watch(ss, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const ss = this.list;
        ss.length = 0;
        for (const Qs of this.watched) {
          if (!Qs || Qs.closest(".NoRoom")) continue;
          const fs = Qs.getBoundingClientRect();
          let Ts = fs.top,
            ws = fs.bottom;
          if (Qs === this.watched[0] && this.hud) {
            const ss = this.hud.getBoundingClientRect();
            Ts = Math.max(Ts, ss.top), ws = Math.min(ws, ss.bottom)
          }
          fs.width > 0 && ws > Ts && ss.push(fs.left, fs.right, Ts, ws)
        }
      }
      watch(ss, Qs) {
        const fs = this.watched[ss];
        var Ts, ws;
        (fs && this.sizes.unobserve(fs), this.watched[ss] = Qs, this.stale = !0, Qs && this.sizes.observe(Qs), 0 === ss) && (null === (Ts = this.hud) || void 0 === Ts || Ts.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (ws = null === Qs || void 0 === Qs ? void 0 : Qs.closest(".Baf2QuestHud")) && void 0 !== ws ? ws : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var vB = fs(40515);
    class UB {
      constructor(ss) {
        this.onElement = ss, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(ss) {
        const Qs = [];
        for (let fs = 0; fs + 4 < ss.length; fs += 5) {
          const Ts = [ss[fs], ss[fs + 1], ss[fs + 2]];
          Qs.push({
            key: Ts.join(","),
            pos: Ts,
            status: Dw[ss[fs + 3]],
            kind: dQ[ss[fs + 4]]
          })
        }
        this.markers = Qs, this.keys = new Set(Qs.map((ss => {
          let {
            key: Qs
          } = ss;
          return Qs
        }))), this.notify()
      }
      covers(ss) {
        return this.keys.has(ss)
      }
      get() {
        return this.markers
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      bind(ss) {
        let Qs = this.refs.get(ss);
        return Qs || (Qs = Qs => {
          const fs = this.elements.get(ss);
          var Ts, ws;
          fs && (null === (Ts = this.onElement) || void 0 === Ts || Ts.call(this, fs, !1));
          Qs ? (this.elements.set(ss, Qs), null === (ws = this.onElement) || void 0 === ws || ws.call(this, Qs, !0)) : (this.elements.delete(ss), this.refs.delete(ss))
        }, this.refs.set(ss, Qs)), Qs
      }
      onAfterRender(ss, Qs, fs) {
        for (const Ts of this.markers) {
          const ws = this.elements.get(Ts.key);
          if (!ws) continue;
          const Ds = (0, vB.d)(ws, ss, Qs, Ts.pos, 1.05, 24);
          Ds && fs.add(Ds, ws, .45, !0)
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    }
    const HB = {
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
    const aB = (0, Ts.memo)((function(ss) {
        let {
          status: Qs,
          kind: fs,
          bindRef: Ts
        } = ss;
        const {
          t: ws
        } = (0, dw.D)(), Ds = function(ss, Qs) {
          var fs;
          if ("noFuel" === ss) {
            var Ts, ws;
            const ss = null === (Ts = pQ[Qs]) || void 0 === Ts || null === (ws = Ts.fuels) || void 0 === ws ? void 0 : ws.find((ss => Df.includes(ss)));
            return null !== ss && void 0 !== ss ? ss : HB.noFuel
          }
          return void 0 !== (null === (fs = pQ[Qs]) || void 0 === fs ? void 0 : fs.cryoMade) ? "noOutlet" === ss ? "Fluid Pipe" : "noInput" === ss ? "Biomass" : HB[ss] : HB[ss]
        }(Qs, fs);
        return (0, GD.jsxs)("div", {
          className: kw()("Baf2StallMarker", Qs),
          ref: Ts,
          hidden: !0,
          children: [Ds && (0, GD.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, GD.jsx)(Jw.e, {
              itemName: Ds,
              amount: 0
            })
          }), (0, GD.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === Qs ? "?" : "!"
          }), (0, GD.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: ws(`buildAFactory2Game:stallTag_${Qs}`)
          })]
        })
      })),
      BB = (0, Ts.memo)((function(ss) {
        let {
          controller: Qs
        } = ss;
        const [fs, ws] = (0, Ts.useState)((() => Qs.get()));
        return (0, Ts.useEffect)((() => (ws(Qs.get()), Qs.subscribe((() => {
          ws(Qs.get())
        })))), [Qs]), (0, GD.jsx)("div", {
          className: "Baf2StallMarkers",
          children: fs.map((ss => (0, GD.jsx)(aB, {
            status: ss.status,
            kind: ss.kind,
            bindRef: Qs.bind(ss.key)
          }, ss.key)))
        })
      })),
      OB = yf.j + 150;
    class AB {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(ss, Qs) {
        const fs = Qs - ss;
        null === this.offset || fs < this.offset ? this.offset = fs : this.offset = Math.min(fs, this.offset + .02 * (Qs - this.sampledAt)), this.sampledAt = Qs
      }
      toLocal(ss) {
        var Qs;
        return ss + (null !== (Qs = this.offset) && void 0 !== Qs ? Qs : 0) + OB
      }
    }
    var MB = fs(40522);
    const yB = 15 * Math.PI / 180,
      eB = Math.SQRT2,
      nB = [4, 2];

    function NB(ss, Qs) {
      const fs = [1 / 0, 1 / 0, 1 / 0],
        Ts = [-1 / 0, -1 / 0, -1 / 0];
      for (const Fs of ss)
        for (let ss = 0; ss < 3; ss++) fs[ss] = Math.min(fs[ss], Fs[ss]), Ts[ss] = Math.max(Ts[ss], Fs[ss]);
      const ws = (fs[0] + Ts[0]) / 2,
        Ds = (fs[1] + Ts[1]) / 2,
        Ks = (fs[2] + Ts[2]) / 2;
      let ls = 0;
      for (const Fs of ss) ls = Math.max(ls, Math.hypot(Fs[0] - ws, Fs[1] - Ds, Fs[2] - Ks));
      return {
        x: ws,
        y: Ds,
        z: Ks,
        r: ls + Qs
      }
    }

    function cB(ss, Qs, fs) {
      const Ts = Qs.x - ss.x,
        ws = Qs.y - ss.y,
        Ds = Qs.z - ss.z,
        Ks = Math.sqrt(Ts * Ts + ws * ws + Ds * Ds);
      if (Ks <= Qs.r + 8) return 1;
      const ls = Qs.r / Ks,
        Fs = Math.sqrt(1 - ls * ls),
        vs = Fs < -ss.cosHalf,
        Us = (Ts * ss.dx + ws * ss.dy + Ds * ss.dz) / Ks;
      if (!vs && Us < ss.cosHalf * Fs - ss.sinHalf * ls) return 0;
      const Hs = fs * eB * ss.frameMs * ss.pxPerBlock / (Ks - Qs.r);
      for (let as = 0; as < nB.length; as++)
        if (Hs * nB[as] <= 1) return nB[as];
      return 1
    }

    function GB(ss, Qs) {
      return {
        name: ss,
        at: Qs,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const jB = [0, 0, 0];

    function CB(ss, Qs, fs) {
      let [, Ts, ws, Ds, Ks, ls] = Qs;
      const Fs = yf.f * (null !== Ks && void 0 !== Ks ? Ks : 1),
        vs = [];
      for (let Bs = 0; Bs < Ts.length; Bs += 3) vs.push([Ts[Bs] + .5, Ts[Bs + 1] + .65, Ts[Bs + 2] + .5]);
      const Us = [];
      for (let Bs = 0; Bs < vs.length - 1; Bs++) {
        const [ss, Qs] = [vs[Bs], vs[Bs + 1]];
        Us.push([(ss[0] + Qs[0]) / 2, (ss[1] + Qs[1]) / 2, (ss[2] + Qs[2]) / 2])
      }
      const Hs = vs.slice(1, -1),
        as = new Uint8Array(Hs.length);
      for (const Bs of null !== ls && void 0 !== ls ? ls : []) as[Bs >> 1] |= 1 & Bs ? 2 : 1;
      return {
        island: ss,
        length: Hs.length,
        loop: Ds,
        cellsPerMs: Fs,
        edges: Us,
        SA: Hs,
        bounds: NB([...Us, ...Hs], .3),
        changed: !0,
        culled: !1,
        hide: as,
        items: ws.map((ss => {
          let [Qs, Ts] = ss;
          return GB(Qs, (0, yf.y)(Qs, Ts, fs, Fs).at)
        }))
      }
    }

    function kB(ss, Qs) {
      const {
        items: fs
      } = ss;
      if (0 === fs.length) return;
      const Ts = ss.length / ss.cellsPerMs,
        ws = Math.floor((Qs - fs[0].at) / Ts) - 1;
      if (ws > 0)
        for (const Ds of fs) Ds.at += ws * Ts
    }

    function hB(ss, Qs) {
      const fs = Math.min(Math.floor(Qs), ss.length - 1),
        Ts = ss.hide[fs];
      return 0 !== Ts && 0 !== (Ts & (Qs - fs < .5 ? 1 : 2))
    }

    function ZB(ss, Qs) {
      const fs = Math.min(Math.floor(Qs), ss.length - 1),
        Ts = Qs - fs,
        ws = Ts < .5,
        Ds = ws ? ss.edges[fs] : ss.SA[fs],
        Ks = ws ? ss.SA[fs] : ss.edges[fs + 1],
        ls = ws ? 2 * Ts : 2 * Ts - 1;
      jB[0] = Ds[0] + (Ks[0] - Ds[0]) * ls, jB[1] = Ds[1] + (Ks[1] - Ds[1]) * ls, jB[2] = Ds[2] + (Ks[2] - Ds[2]) * ls
    }
    const LB = Math.PI / 4;
    class dB {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new AB, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.hN = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(ss) {
        const Qs = performance.now();
        this.clock.sample(ss.baf2BeltLinesAt, Qs), this.queue(ss.baf2BeltLinesAt, ss, 0, null, null, 0), this.applyDue(Qs)
      }
      onMoves(ss) {
        const Qs = performance.now(),
          fs = ss.baf2BeltMovesAt;
        this.clock.sample(fs, Qs);
        for (const [Ts, ws, Ds, Ks] of ss.baf2BeltMoveList) null === ws ? this.queue(fs - Ds, null, Ts, null, null, null !== Ks && void 0 !== Ks ? Ks : 0) : this.queue(fs - Ds, null, Ts, ws, null !== Ks && void 0 !== Ks ? Ks : null, 0);
        this.applyDue(Qs)
      }
      start(ss) {
        this.pool = new MB.e(ss, {
          scale: .3,
          yaw: LB
        }, 64), this.hN(), window.addEventListener("resize", this.hN)
      }
      onAfterRender(ss) {
        const {
          pool: Qs
        } = this;
        if (!Qs) return;
        const fs = performance.now(),
          Ts = fs - this.lastRenderAt;
        this.lastRenderAt = fs, Ts < 100 && (this.frameMs += .1 * (Ts - this.frameMs));
        const ws = fs + this.frameMs;
        this.applyDue(ws);
        const Ds = ss.cameraPosition,
          Ks = Qs.follow(Ds);
        this.setView(ss, Ds);
        const ls = this.frame++;
        for (let Fs = 0; Fs < this.shown.length; Fs++) {
          const ss = this.shown[Fs],
            fs = cB(this.view, ss.bounds, ss.cellsPerMs),
            Ts = ss.culled && 0 !== fs;
          if (ss.culled = 0 === fs, !Ks && !ss.changed && !Ts && (0 === fs || (ls + Fs) % fs !== 0)) continue;
          ss.changed = !1, ss.loop && (kB(ss, ws), (0, yf.u)(ss.items, ss.length, ws, ss.cellsPerMs));
          let Ds = ss.length;
          for (let ls = 0; ls < ss.items.length; ls++) {
            const fs = ss.items[ls],
              Ts = (0, yf.z)(fs.at, Ds, ws, ss.cellsPerMs);
            if (Ds = Ts - yf.m, hB(ss, Ts)) {
              null === fs.kind || fs.hidden || (fs.kind.hide(fs.slot), fs.hidden = !0);
              continue
            }
            let Fs = fs.kind;
            if (null === Fs) {
              if (Fs = Qs.kindOf(fs.name), null === Fs) continue;
              fs.kind = Fs, fs.slot = Fs.take(), fs.hidden = !0, fs.drawn = NaN
            } else if (Ts === fs.drawn && !fs.hidden && !Ks) continue;
            ZB(ss, Ts), Fs.write(fs.slot, jB[0], jB[1], jB[2]), fs.hidden = !1, fs.drawn = Ts
          }
        }
        Qs.commit()
      }
      dispose() {
        var ss;
        window.removeEventListener("resize", this.hN), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (ss = this.pool) || void 0 === ss || ss.dispose(), this.pool = null
      }
      setView(ss, Qs) {
        const {
          cameraDir: fs,
          lastDir: Ts
        } = this, ws = ss.cameraDirection;
        for (let Us = 0; Us < 3; Us++) Ts[Us] = fs[Us], fs[Us] = ws[Us];
        const Ds = fs[0] * Ts[0] + fs[1] * Ts[1] + fs[2] * Ts[2],
          Ks = Number.isNaN(Ds) ? 0 : Math.acos(Math.min(1, Math.max(-1, Ds))),
          {
            width: ls,
            height: Fs
          } = this,
          vs = ss.tanHalfFovX;
        ! function(ss, Qs, fs, Ts, ws, Ds, Ks) {
          let ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          ss.x = Qs[0], ss.y = Qs[1], ss.z = Qs[2], ss.dx = fs[0], ss.dy = fs[1], ss.dz = fs[2];
          const Fs = Math.min(Math.PI, Math.atan(Math.sqrt(Ts * Ts + ws * ws)) + yB + ls);
          ss.cosHalf = Math.cos(Fs), ss.sinHalf = Math.sin(Fs), ss.pxPerBlock = Ds / (2 * ws), ss.frameMs = Ks
        }(this.view, Qs, fs, vs, vs * Fs / ls, Fs * window.devicePixelRatio, this.frameMs, Ks)
      }
      queue(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = Math.max(this.clock.toLocal(ss), this.lastPendingAt);
        this.lastPendingAt = Ks, this.pending.push({
          at: Ks,
          lines: Qs,
          line: fs,
          name: Ts,
          pos: ws,
          idx: Ds
        })
      }
      applyDue(ss) {
        const {
          pending: Qs
        } = this;
        for (; this.pendingHead < Qs.length && Qs[this.pendingHead].at <= ss;) {
          const ss = Qs[this.pendingHead++];
          if (ss.lines) this.applyLines(ss.lines, ss.at), ss.lines = null;
          else {
            const Qs = this.lines.get(ss.line);
            Qs && this.applyMove(Qs, ss, ss.at)
          }
        }
        this.pendingHead === Qs.length ? (Qs.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Qs.length && (Qs.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(ss, Qs) {
        this.clearIsland(ss.baf2BeltIsland);
        for (const fs of ss.baf2BeltLineList) this.lines.set(fs[0], CB(ss.baf2BeltIsland, fs, Qs));
        this.shown = [...this.lines.values()]
      }
      applyMove(ss, Qs, fs) {
        let {
          name: Ts,
          pos: ws,
          idx: Ds
        } = Qs;
        ss.changed = !0, ss.loop && (kB(ss, fs), (0, yf.u)(ss.items, ss.length, fs, ss.cellsPerMs)), null !== Ts && null !== ws ? (0, yf.w)(ss.items, ss.length, GB(Ts, fs), ws, fs, ss.cellsPerMs) : null !== Ts ? ss.items.push(GB(Ts, fs)) : ss.items.length > Ds && this.release((0, yf.A)(ss.items, ss.length, fs, ss.cellsPerMs, Ds))
      }
      clearIsland(ss) {
        for (const [Qs, fs] of this.lines)
          if (fs.island === ss) {
            for (const ss of fs.items) this.release(ss);
            this.lines.delete(Qs)
          }
      }
      release(ss) {
        null !== ss.kind && (ss.kind.release(ss.slot), ss.kind = null, ss.slot = -1, ss.hidden = !0, ss.drawn = NaN)
      }
    }
    var tB = fs(38680),
      JB = fs(40528);

    function rB(ss) {
      let {
        depth: Qs,
        store: fs,
        t: ws
      } = ss;
      const Ds = function(ss) {
        const [Qs, fs] = (0, Ts.useState)(ss.lastPlayerY());
        return (0, sU.f)(mw, fs), (0, Ts.useEffect)((() => {
          fs(ss.lastPlayerY())
        }), [ss]), Qs
      }(fs);
      if (null === Ds) return null;
      const [Ks, ls] = Qs, Fs = Ds > Ks ? Ks : null !== ls && Ds < ls ? ls : null, vs = {
        y: nD(Ds),
        target: null === Fs ? "" : nD(Fs)
      };
      return (0, GD.jsx)("span", {
        className: kw()("Baf2QuestDepth", {
          Reached: null === Fs
        }),
        children: ws(`${wU}${null===Fs?"questDepthReached":"questDepth"}`, vs)
      })
    }

    function uB(ss) {
      let {
        also: Qs,
        view: fs,
        t: Ts
      } = ss;
      return (0, GD.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, GD.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, GD.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, GD.jsx)("strong", {
            children: Ts(`${wU}questAlsoDownHere`)
          }), (0, GD.jsx)("span", {
            className: "Baf2QuestChips",
            children: Qs.map((ss => {
              let [Qs, ws, Ds, Ks] = ss;
              return (0, GD.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": Ts(`${wU}questAlsoItem`, {
                  item: KU(Ts, fs.itemNames[Qs], Qs),
                  have: String(ws),
                  need: String(Ds)
                }),
                children: [(0, GD.jsx)(vU, {
                  item: Qs
                }), (0, GD.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${ws}/${Ds}`
                }), null !== Ks && (0, GD.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: Ts(`${wU}questAlsoDepth`, {
                    y: nD(Ks)
                  })
                })]
              }, Qs)
            }))
          })]
        })]
      })
    }
    var IB = fs(4898);

    function pB(ss) {
      let {
        expanded: Qs,
        inventoryOpen: fs,
        children: ws
      } = ss;
      const Ds = (0, Ts.useRef)(null);
      return (0, Ts.useEffect)((() => {
        const ss = Ds.current,
          Qs = null === ss || void 0 === ss ? void 0 : ss.closest(".RightElements"),
          Ts = null === ss || void 0 === ss ? void 0 : ss.firstElementChild;
        if (!ss || !Qs || !Ts) return;
        return (0, JB.e)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [Qs, Ts], (() => {
          const ws = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === ws.length) return;
          const Ds = Math.max(...ws.map((ss => ss.getBoundingClientRect().bottom))),
            Ks = Qs.getBoundingClientRect(),
            ls = fs ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (ls) {
            const Qs = parseFloat(getComputedStyle(Ts).marginLeft) + parseFloat(getComputedStyle(Ts).marginRight),
              fs = Ks.right - ls.getBoundingClientRect().right - 8 - Qs;
            ss.style.setProperty("--baf2-quest-room", `${fs}px`), ss.classList.toggle("NoRoom", fs < 150)
          } else ss.style.removeProperty("--baf2-quest-room"), ss.classList.remove("NoRoom");
          const Fs = Ds - Ks.top + 8,
            vs = function(ss, Qs, fs) {
              const Ts = Qs.getBoundingClientRect(),
                ws = ss.getBoundingClientRect(),
                Ds = (0, IB.g)(ws.left, ws.right, Ts.top + fs);
              if (null !== Ds && Ds < Ts.bottom) return Ds - Ts.top;
              return Ts.height - (parseFloat(getComputedStyle(Qs).paddingBottom) || 0)
            }(ss, Qs, Fs) - 8,
            Us = window.innerHeight / 2 - Ks.top,
            {
              top: Hs,
              maxHeight: as
            } = function(ss, Qs, fs, Ts, ws) {
              const Ds = Math.min(fs, Math.max(0, Qs - ss)),
                Ks = ws ? ss : Math.max(ss, Math.min(Ts - Ds / 2, Qs - Ds));
              return {
                top: Ks,
                maxHeight: Math.max(0, Qs - Ks)
              }
            }(Fs, vs, function(ss) {
              const Qs = ss.firstElementChild,
                fs = Qs ? Qs.scrollHeight - Qs.clientHeight : 0;
              return ss.getBoundingClientRect().height + Math.max(0, fs)
            }(Ts), Us, (0, cD.e)());
          ss.style.top = `${Hs}px`, ss.style.maxHeight = `${as}px`
        }))
      }), [fs]), (0, GD.jsx)("div", {
        ref: Ds,
        className: kw()("Baf2QuestHud", {
          Expanded: Qs
        }),
        children: ws
      })
    }

    function xB(ss) {
      let {
        amount: Qs,
        t: fs
      } = ss;
      return (0, GD.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, GD.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, GD.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: fs(`${wU}questStepsDone`, {
            amount: String(Qs)
          })
        })]
      })
    }

    function qB(ss) {
      let {
        pulse: Qs
      } = ss;
      return 0 === Qs ? null : (0, GD.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, Qs)
    }

    function mB(ss) {
      var Qs;
      let {
        store: fs
      } = ss;
      const ws = (0, sU.i)(qw, fs.get()),
        [Ds, Ks] = (0, Ts.useState)(!1),
        {
          t: ls
        } = (0, dw.D)(),
        Fs = (0, cD.f)(),
        {
          openInGameMenuName: vs,
          openEverythingMenuName: Us
        } = (0, Gw.o)(["openInGameMenuName", "openEverythingMenuName"]),
        Hs = "inventory" === vs && null === Us,
        as = null !== vs && !Hs || null !== Us;
      if (! function(ss) {
          return null !== ss.name || null !== ss.side
        }(ws) || as || "off" === ws.tutorial) return null;
      const Bs = gw(ws.rows),
        Os = Bs.filter((ss => ss.done)).length,
        As = function(ss, Qs) {
          const fs = Xw(ss);
          let Ts = 0;
          return ss.filter(((ss, ws) => !!ss.justFinished || !(ss.done || ws < fs || Ts > Qs) && (Ts++, !0)))
        }(ws.rows, Fs ? 0 : 2),
        Ms = Fs ? As : function(ss, Qs) {
          const fs = Qs.filter((ss => !ss.justFinished));
          if (fs.length < 2) return [...Qs];
          const Ts = ss.indexOf(fs[0]),
            ws = ss.indexOf(fs[fs.length - 1]),
            Ds = new Set(gw(ss));
          return ss.filter(((ss, fs) => Qs.includes(ss) || ss.done && Ds.has(ss) && fs > Ts && fs < ws))
        }(ws.rows, As),
        ys = Ds ? ws.rows : Ms,
        es = Ds || Fs ? [] : function(ss, Qs) {
          const fs = new Array(Qs.length + 1).fill(0),
            Ts = new Set(gw(ss));
          let ws = 0;
          for (const Ds of ss) ws < Qs.length && Ds === Qs[ws] ? ws++ : Ds.done && Ts.has(Ds) && fs[ws]++;
          return fs
        }(ws.rows, Ms),
        ns = Ds || Ms.length < ws.rows.length || null !== ws.reward,
        Ns = Yw(ws),
        cs = Ns ? ls(`${wU}questLineComplete`) : ws.tier ? aU(ls, ws.tier) : ls(`${wU}currentQuest`),
        Gs = function(ss) {
          var Qs, fs;
          if (Yw(ss)) return null;
          const Ts = null === (Qs = ss.chapters) || void 0 === Qs ? void 0 : Qs.find((Qs => {
            let [fs] = Qs;
            return fs === ss.tier
          }));
          if (!Ts) return null;
          const ws = Ts[1].filter((ss => !ss[4]));
          if (0 === ws.length) return null;
          const Ds = null === (fs = ss.name) || void 0 === fs ? void 0 : fs[0],
            Ks = ss => ws.findIndex((Qs => Qs[0] === Ds && (!ss || !Qs[3]))),
            ls = Ks(!0),
            Fs = ls >= 0 ? ls : Ks(!1);
          if (Fs >= 0) return [Fs + 1, ws.length];
          const vs = ws.filter((ss => ss[3])).length;
          return [Math.min(vs + 1, ws.length), ws.length]
        }(ws);
      return (0, GD.jsx)(tB.f, {
        placement: "topRight",
        children: (0, GD.jsx)(pB, {
          expanded: Ds,
          inventoryOpen: Hs,
          children: (0, GD.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: DU,
            children: [null !== ws.name && (0, GD.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, GD.jsx)(qB, {
                pulse: ws.pulse
              }), (0, GD.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, GD.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [cs, Gs && (0, GD.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": ls(`${wU}questPlaceLabel`, {
                      n: String(Gs[0]),
                      total: String(Gs[1])
                    }),
                    children: ls(`${wU}questPlace`, {
                      n: String(Gs[0]),
                      total: String(Gs[1])
                    })
                  }), ws.tier && ws.core && !Ns && (0, GD.jsx)(BU, {
                    core: ws.core,
                    t: ls
                  })]
                })
              }), (0, GD.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: ls(`${wU}${ws.name[0]}`, lU(ws.name[1]))
              }), (Bs.length > 1 || ns) && (0, GD.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [Bs.length > 1 && (0, GD.jsx)(OU, {
                  rows: Bs,
                  t: ls
                }), ns && (0, GD.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Ds,
                  onClick: () => {
                    Ks(!Ds)
                  },
                  children: [(0, GD.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: ls(`${wU}questStepsToggle`, {
                      done: String(Os),
                      total: String(Bs.length)
                    })
                  }), (0, GD.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Ds ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, GD.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [ys.map(((ss, Qs) => {
                  var Ds;
                  const Ks = ss.current && ws.depth;
                  return (0, GD.jsxs)(Ts.Fragment, {
                    children: [(null !== (Ds = es[Qs]) && void 0 !== Ds ? Ds : 0) > 0 && (0, GD.jsx)(xB, {
                      amount: es[Qs],
                      t: ls
                    }), (0, GD.jsx)(AU, {
                      row: ss,
                      view: ws,
                      t: ls,
                      extra: Ks && (0, GD.jsx)(rB, {
                        depth: Ks,
                        store: fs,
                        t: ls
                      })
                    })]
                  }, ss.id)
                })), (null !== (Qs = es[ys.length]) && void 0 !== Qs ? Qs : 0) > 0 && (0, GD.jsx)(xB, {
                  amount: es[ys.length],
                  t: ls
                }), ws.also.length > 0 && (0, GD.jsx)(uB, {
                  also: ws.also,
                  view: ws,
                  t: ls
                })]
              }), Ds && ws.reward && (0, GD.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [ls(`${wU}questReward`), (0, GD.jsx)(vU, {
                  item: ws.reward
                }), KU(ls, ws.itemNames[ws.reward], ws.reward)]
              })]
            }), ws.side && (0, GD.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Ew(ws, Date.now()) && (0, GD.jsx)(qB, {
                pulse: ws.sideCameUpAt
              }), (0, GD.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: ls(`${wU}questSide`)
              }), (0, GD.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: ls(`${wU}${ws.side.name[0]}`, lU(ws.side.name[1]))
              }), (0, GD.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, GD.jsx)(AU, {
                  row: ws.side.row,
                  view: ws,
                  t: ls
                })
              })]
            })]
          })
        })
      })
    }
    const iB = "baf2ToastView";
    class VB {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = ss, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: ss,
          holdMs: Qs
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const ss = this.dropCovered();
          ss && this.show(ss.message, ss.holdMs)
        }), 250));
        const fs = this.dropCovered();
        null !== fs && (fs.holdMs > 0 || "baf2ToastCelebrate" === fs.message.baf2ToastStyle) && "baf2ToastCelebrate" !== ss.baf2ToastStyle && this.show(fs.message, fs.holdMs);
        const Ts = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== ss.baf2ToastStyle && Ts > 0) return this.pending = {
          message: ss,
          holdMs: Qs
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const ss = this.pending;
          this.pending = null, ss && this.present(ss.message, ss.holdMs)
        }), Ts));
        this.present(ss, Qs)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(ss, Qs) {
        this.clearTimers(), this.pending = null;
        const fs = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: ss.baf2ToastText,
          style: ss.baf2ToastStyle,
          swapped: fs,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === ss.baf2ToastStyle ? 1500 : Qs), this.oU();
        const Ts = Math.min(8e3, Math.max(1e3, ss.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), Ts)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.oU(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.oU()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const ss = this.covering;
        return this.covering = null, ss
      }
      oU() {
        pw.k.oU(iB, this.view, !0)
      }
    }
    var EB = fs(73);
    const zB = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function YB(ss) {
      let {
        store: Qs
      } = ss;
      const fs = (0, sU.i)(iB, Qs.get()),
        {
          openInGameMenuName: Ts,
          openEverythingMenuName: ws
        } = (0, Gw.o)(["openInGameMenuName", "openEverythingMenuName"]),
        Ds = fs && (0, GD.jsxs)("div", {
          className: kw()("Baf2Toast", zB[fs.style], {
            Swapped: fs.swapped,
            Leaving: fs.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === fs.style && (0, GD.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, GD.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, GD.jsx)(rw.e, {
              text: fs.text
            })
          })]
        }, fs.id);
      return null !== Ts && null === ws ? (0, EB.createPortal)((0, GD.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Ds
      }), document.body) : (0, GD.jsx)(tB.f, {
        children: Ds
      })
    }
    const gB = "baf2AreaView";
    class bB {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.Vl = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.Vl = null
      }
      arrive(ss, Qs) {
        Qs && function(ss) {
          return "home" === ss.baf2AreaPlace && void 0 !== ss.baf2AreaNameText
        }(ss) ? this.Vl = ss : this.show(ss)
      }
      release() {
        const ss = this.Vl;
        null !== ss && this.show(ss)
      }
      show(ss) {
        this.clearTimer(), this.Vl = null;
        const Qs = void 0 === ss.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: ss,
          ms: Qs
        }, this.oU(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.oU()
        }), Qs)
      }
      dispose() {
        this.clearTimer(), this.Vl = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      oU() {
        pw.k.oU(gB, this.view, !0)
      }
    }

    function WB(ss) {
      var Qs;
      let {
        store: fs
      } = ss;
      const {
        t: Ts
      } = (0, dw.D)(), ws = (0, sU.i)(gB, fs.get());
      if (!ws) return null;
      const {
        area: Ds
      } = ws, Ks = Ds.baf2AreaResetMinutes;
      return (0, GD.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Ds.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${ws.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, GD.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Ds.baf2AreaHeading && (0, GD.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: Ts(Ds.baf2AreaHeading)
        }), (0, GD.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (Qs = Ds.baf2AreaNameText) && void 0 !== Qs ? Qs : Ts(Ds.baf2AreaName)
        }), Ds.baf2AreaNote && (0, GD.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: Ts(Ds.baf2AreaNote)
        }), void 0 !== Ks && (0, GD.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: Ts("buildAFactory2Game:areaWildsReset", {
            time: ND(Ts, 60 * Ks)
          })
        })]
      }, ws.id)
    }
    const XB = "baf2GearGauge";
    class RB {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      uM(ss) {
        var Qs;
        if (this.clearLinger(), null === ss.gearPowerKind) return void this.set(null);
        const fs = "jetpack" === ss.gearPowerKind && (Ts = ss.gearChargeState, ws = ss.gearCharge, "flying" === Ts || "charging" === Ts || "outOfCharge" === Ts || "ceiling" === Ts || "offPlot" === Ts || "noPower" === Ts && ws <= 0);
        var Ts, ws;
        const Ds = !0 === (null === (Qs = this.view) || void 0 === Qs ? void 0 : Qs.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Ks = fs || "jetpack" === ss.gearPowerKind && Ds;
        this.set({
          gauge: ss,
          jetShown: Ks
        }), Ks && !fs && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(ss) {
        this.view = ss, pw.k.oU(XB, ss, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const PB = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function oB(ss) {
      let {
        store: Qs
      } = ss;
      const fs = (0, sU.i)(XB, Qs.get());
      return fs ? "jetpack" === fs.gauge.gearPowerKind ? (0, GD.jsx)(SB, {
        view: fs
      }) : (0, GD.jsx)(sO, {
        gauge: fs.gauge
      }) : null
    }

    function SB(ss) {
      let {
        view: Qs
      } = ss;
      const {
        t: fs
      } = (0, dw.D)(), {
        gauge: Ts
      } = Qs, ws = Ts.gearChargeMax > 0 ? Math.max(0, Math.min(1, Ts.gearCharge / Ts.gearChargeMax)) : 0, Ds = PB[Ts.gearChargeState], Ks = Ds ? fs(Ds) : null;
      return (0, GD.jsxs)("div", {
        className: kw()("Baf2JetArc", {
          Shown: Qs.jetShown,
          Low: ws < .2,
          Warm: ws >= .2 && ws < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - ws)
        },
        "aria-hidden": !Qs.jetShown,
        children: [(0, GD.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, GD.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: QO,
            pathLength: 100
          }), (0, GD.jsx)("path", {
            className: "Baf2JetArcFill",
            d: QO,
            pathLength: 100
          })]
        }), (0, GD.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * ws), "%"]
        }), Ks && (0, GD.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Ks
        })]
      })
    }

    function sO(ss) {
      let {
        gauge: Qs
      } = ss;
      const {
        t: fs
      } = (0, dw.D)(), Ts = function(ss, Qs) {
        switch (Qs.gearPowerKind) {
          case "skyPack":
            return ss("buildAFactory2Game:gearSkyPack", {
              charge: Qs.gearCharge,
              max: Qs.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return ss("buildAFactory2Game:gearIslandDraw", {
              power: Ss(Qs.gearIslandPower),
              cost: Ss(Qs.gearCostPerUse)
            });
          case "barrier":
            return ss("buildAFactory2Game:gearBarrier", {
              shield: Math.round(Qs.gearCharge),
              max: Qs.gearChargeMax,
              power: Ss(Qs.gearIslandPower)
            });
          default:
            return null
        }
      }(fs, Qs);
      return null === Ts ? null : (0, GD.jsx)(tB.f, {
        children: (0, GD.jsx)("div", {
          className: kw()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === Qs.gearChargeState || "outOfCharge" === Qs.gearChargeState
          }),
          role: "status",
          children: Ts
        })
      })
    }
    const QO = (() => {
      const ss = ss => {
        const Qs = ss * Math.PI / 180;
        return `${(40*Math.cos(Qs)).toFixed(2)} ${(40*Math.sin(Qs)).toFixed(2)}`
      };
      return `M ${ss(160)} A 40 40 0 1 1 ${ss(380)}`
    })();
    class fO {
      constructor(ss) {
        this.onElement = ss, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      uM(ss) {
        let Qs = ss.baf2LabelsReset || ss.baf2LabelsIsland !== this.island;
        Qs && (this.labels.clear(), this.island = ss.baf2LabelsIsland);
        for (const [fs, Ts, ws, Ds, Ks] of ss.baf2LabelsList) {
          const ss = `${fs},${Ts},${ws}`,
            ls = this.labels.get(ss);
          null === Ds ? Qs = this.labels.delete(ss) || Qs : ls && ls.item === Ds && (ls.count === Ks || ls.count >= 0 && Ks >= 0) ? ls.count !== Ks && (ls.count = Ks, this.writeCount(ss, Ks)) : (this.labels.set(ss, {
            key: ss,
            pos: [fs, Ts, ws],
            item: Ds,
            count: Ks
          }), this.writeCount(ss, Ks), Qs = !0)
        }
        if (this.changes++, Qs) {
          this.snapshot = [...this.labels.values()];
          for (const ss of this.listeners) ss()
        }
      }
      bindCount(ss) {
        const Qs = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${ss}`;
        let fs = this.countRefs.get(Qs);
        return fs || (fs = fs => {
          var Ts, ws;
          fs ? (this.countElements.set(Qs, fs), this.writeCount(ss, null !== (Ts = null === (ws = this.labels.get(ss)) || void 0 === ws ? void 0 : ws.count) && void 0 !== Ts ? Ts : -1)) : (this.countElements.delete(Qs), this.countRefs.delete(Qs))
        }, this.countRefs.set(Qs, fs)), fs
      }
      setCountWords(ss) {
        this.countWords = ss;
        for (const [Qs, fs] of this.labels) this.writePart(`words|${Qs}`, ss(fs.count), fs.count)
      }
      writeCount(ss, Qs) {
        this.writePart(`bare|${ss}`, eD(Qs), Qs), this.countElements.has(`words|${ss}`) && this.writePart(`words|${ss}`, this.countWords(Qs), Qs)
      }
      writePart(ss, Qs, fs) {
        const Ts = this.countElements.get(ss);
        if (!Ts || fs < 0) return;
        const ws = Ts.firstChild;
        ws && 3 === ws.nodeType && !ws.nextSibling ? ws.nodeValue !== Qs && (ws.nodeValue = Qs) : Ts.textContent !== Qs && (Ts.textContent = Qs)
      }
      list() {
        return this.snapshot
      }
      at(ss) {
        return this.labels.get(`${ss[0]},${ss[1]},${ss[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      bind(ss) {
        let Qs = this.refs.get(ss);
        return Qs || (Qs = Qs => {
          const fs = this.elements.get(ss);
          var Ts, ws;
          fs && (null === (Ts = this.onElement) || void 0 === Ts || Ts.call(this, fs, !1));
          Qs ? (this.elements.set(ss, Qs), null === (ws = this.onElement) || void 0 === ws || ws.call(this, Qs, !0)) : (this.elements.delete(ss), this.refs.delete(ss))
        }, this.refs.set(ss, Qs)), Qs
      }
      onAfterRender(ss, Qs, fs, Ts) {
        for (const ws of this.snapshot) {
          const Ds = this.elements.get(ws.key);
          if (!Ds) continue;
          if (Ts(ws.key)) {
            (0, TB.f)(Ds, !0);
            continue
          }
          const Ks = (0, vB.d)(Ds, ss, Qs, ws.pos, 1.1, 24);
          Ks && fs.add(Ks, Ds, 0, !1)
        }
      }
    }
    const TO = (0, Ts.memo)((function(ss) {
        let {
          item: Qs
        } = ss;
        return (0, GD.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, GD.jsx)(Jw.e, {
            itemName: Qs,
            amount: 0
          })
        })
      })),
      wO = (0, Ts.memo)((function(ss) {
        let {
          label: Qs,
          bindRef: fs,
          countRef: Ts,
          wordsRef: ws
        } = ss;
        return (0, GD.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: fs,
          hidden: !0,
          children: [(0, GD.jsx)(TO, {
            item: Qs.item
          }), Qs.count >= 0 && (0, GD.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, GD.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: ws
            }), (0, GD.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: Ts
            })]
          })]
        })
      })),
      DO = (0, Ts.memo)((function(ss) {
        let {
          store: Qs
        } = ss;
        const {
          t: fs
        } = (0, dw.D)(), [ws, Ds] = (0, Ts.useState)((() => Qs.list()));
        return (0, Ts.useEffect)((() => (Ds(Qs.list()), Qs.subscribe((() => {
          Ds(Qs.list())
        })))), [Qs]), (0, Ts.useEffect)((() => {
          Qs.setCountWords((ss => fs("buildAFactory2Game:labelSiloCount", {
            count: eD(ss)
          })))
        }), [Qs, fs]), (0, GD.jsx)("div", {
          className: "Baf2IslandLabels",
          children: ws.map((ss => -2 === ss.count ? null : (0, GD.jsx)(wO, {
            label: ss,
            bindRef: Qs.bind(ss.key),
            countRef: Qs.bindCount(ss.key),
            wordsRef: Qs.bindCount(ss.key, "words")
          }, ss.key)))
        })
      })),
      KO = {
        read: () => !0,
        write: () => {}
      };

    function lO(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }

    function FO(ss) {
      let [Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as] = ss;
      const Bs = void 0 === Hs || void 0 === as ? function(ss) {
        return [Math.floor((ss - 1) / 2), 0]
      }(Ds) : [Hs, as];
      return {
        kind: 0 === Fs ? "reactor" : "battery",
        box: bf([Qs, fs, Ts], ws, Ds, Ks, ls, Bs),
        formed: 1 === vs,
        level: Us
      }
    }
    class vO {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KO;
        this.guideSetting = ss, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = ss.read()
      }
      uM(ss) {
        var Qs;
        const fs = new Map;
        for (const Ts of ss.baf2RxPlanList) {
          const ss = FO(Ts);
          fs.set(lO(ss.box.ctrl), ss)
        }
        this.plans = fs, this.layouts = new Map((null !== (Qs = ss.baf2RxLayouts) && void 0 !== Qs ? Qs : []).map((ss => {
          let [Qs, fs, Ts, ws] = ss;
          return [lO([Qs, fs, Ts]), ws]
        }))), this.predicted.clear(), ss.baf2RxFormedAt && (this.formed = {
          ctrl: ss.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const Ts of [...this.startersOff]) {
          const ss = fs.get(Ts);
          ss && !ss.formed || this.startersOff.delete(Ts)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((ss => this.planByKey(ss)))
      }
      planAt(ss) {
        return this.planByKey(lO(ss))
      }
      predictSize(ss, Qs) {
        this.predicted.set(lO(ss), Qs), this.changed()
      }
      unpredict(ss) {
        this.predicted.delete(lO(ss)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(ss) {
        var Qs;
        const fs = lO(ss);
        return this.predicted.has(fs) ? null : null !== (Qs = this.layouts.get(fs)) && void 0 !== Qs ? Qs : null
      }
      showsStarter(ss) {
        return !this.startersOff.has(lO(ss))
      }
      setStarter(ss, Qs) {
        const fs = lO(ss);
        Qs ? this.startersOff.delete(fs) : this.startersOff.add(fs), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(ss) {
        this.guide = ss, this.guideSetting.write(ss), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(ss) {
        const Qs = this.plans.get(ss);
        if (!Qs) return null;
        const fs = this.predicted.get(ss);
        return fs ? {
          ...Qs,
          box: Xf(Qs.box, Qs.kind, fs[0], fs[1], fs[2])
        } : Qs
      }
      changed() {
        this.version++;
        for (const ss of this.listeners) ss()
      }
    }
    var UO = fs(192);
    const HO = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];

    function aO(ss, Qs, fs, Ts) {
      const ws = ss.length / 3;
      for (let Ds = 0; Ds < HO.length / 3; Ds++) ss.push(HO[3 * Ds] * Ts[0] / 2 + fs[0], HO[3 * Ds + 1] * Ts[1] / 2 + fs[1], HO[3 * Ds + 2] * Ts[2] / 2 + fs[2]);
      for (let Ds = ws; Ds < ws + 24; Ds += 4) Qs.push(Ds, Ds + 1, Ds + 2, Ds, Ds + 2, Ds + 3)
    }

    function BO(ss, Qs, fs) {
      const Ts = Qs[0][0],
        ws = [],
        Ds = [];
      for (const [Ks, ls] of Qs) aO(ws, Ds, [Ks[0] - Ts[0], Ks[1] - Ts[1], Ks[2] - Ts[2]], ls);
      return ss.createGameMesh({
        positions: ws,
        indices: Ds
      }, fs, Ts)
    }

    function OO(ss, Qs) {
      const fs = ss.w - 2,
        Ts = ss.d - 2;
      return 1 === function(ss, Qs, fs, Ts) {
        const [ws, Ds, Ks] = ss;
        if (Number(ws <= 2) + Number(Ds <= 2) + Number(Ks <= 2) >= 2) return function(ss, Qs, fs) {
          return (ss + Qs + fs) % 2 === 0 ? 1 : 3
        }(Qs, fs, Ts);
        const [ls, Fs] = ws >= Ds && ws >= Ks ? [fs, Ts] : Ds >= Ks ? [Qs, Ts] : [Qs, fs];
        return ls % 2 === 0 && Fs % 2 === 0 ? 1 : 3
      }([fs, ss.h - 2, Ts], Qs % fs, Math.floor(Qs / (fs * Ts)), Math.floor(Qs / fs) % Ts) ? "rod" : "channel"
    }

    function AO(ss, Qs, fs) {
      if ("reactor" !== ss.kind || ss.formed || !Qs) return !1;
      const Ts = of(ss.box);
      for (let ws = 0; ws < Ts; ws++) {
        const ss = fs(ws);
        if (null !== ss && rf(ss)) return !1
      }
      return !0
    }

    function MO(ss, Qs, fs, Ts, ws) {
      var Ds;
      let Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const ls = wT(ss.box, Qs),
        Fs = FT(ss.kind, ls, fs);
      if ("wrong" === Fs || "blocked" === Fs) return "wrong";
      if (!ws) return null;
      if ("inside" === ls && "reactor" === ss.kind && "Air" === uf(fs)) {
        if (null !== Ks) {
          var vs;
          const fs = oH[SH(Ks, DT(ss.box, Qs))];
          return fs && null !== (vs = GF(fs)) && void 0 !== vs ? vs : null
        }
        if (Ts) return OO(ss.box, DT(ss.box, Qs))
      }
      if ("missing" !== Fs) return null;
      const Us = vT(ss.kind, ls);
      return null === Us ? null : null !== (Ds = GF(Us)) && void 0 !== Ds ? Ds : null
    }
    const yO = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function eO(ss, Qs, fs) {
      const Ts = fs => {
        const Ts = Qs(fT(ss.box, fs));
        return null !== Ts && function(ss, Qs) {
          return "reactor" !== ss.kind || Qs !== sT(ss.box) && "inside" !== wT(ss.box, Qs)
        }(ss, fs) && "ok" !== FT(ss.kind, wT(ss.box, fs), Ts)
      };
      if (fs) {
        const Ds = TT(ss.box, [Math.floor(fs[0]), Math.floor(fs[1]), Math.floor(fs[2])]);
        if (Ds >= 0 && (Ts(Ds) || (ws = Ds, "reactor" === ss.kind && "inside" === wT(ss.box, ws) && "Air" === Qs(fT(ss.box, ws))))) return Ds
      }
      var ws;
      const Ds = of(ss.box);
      for (let Ks = 0; Ks < Ds; Ks++)
        if (Ts(Ks)) return Ks;
      return -1
    }

    function nO(ss, Qs) {
      return Math.floor(Qs / (ss.w * ss.d))
    }

    function NO(ss, Qs, fs) {
      return fs >= 0 && nO(ss, Qs) > nO(ss, fs)
    }

    function cO(ss, Qs) {
      return Qs >= 0 && ss.h >= 3 && nO(ss, Qs) === ss.h - 1
    }

    function GO(ss) {
      const Qs = uf(ss);
      return Qs === Nf || "Collider" === Qs || "Laser" === Qs || Qs.startsWith("_Collider ")
    }

    function jO(ss, Qs, fs, Ts) {
      if (Ts(ss)) return null;
      if (!yO.every((Qs => {
          let [Ts, ws, Ds] = Qs;
          const Ks = fs([ss[0] + Ts, ss[1] + ws, ss[2] + Ds]);
          return null !== Ks && !Ef("reactor", Ks) && "reactor" !== If(Ks)
        }))) return null;
      const ws = zf("reactor").min,
        Ds = bf([ss[0], ss[1], ss[2]], function(ss, Qs) {
          const fs = Qs[0] - (ss[0] + .5),
            Ts = Qs[2] - (ss[2] + .5);
          return Math.abs(fs) >= Math.abs(Ts) ? fs >= 0 ? 2 : 4 : Ts >= 0 ? 1 : 3
        }(ss, Qs), ws, ws, ws, Wf("reactor", ws)),
        Ks = sT(Ds);
      let ls = !0;
      for (let Fs = 0; Fs < of(Ds) && ls; Fs++) {
        if (Fs === Ks) continue;
        const ss = fT(Ds, Fs),
          Qs = fs(ss);
        ls = !Ts(ss) && (null === Qs || !GO(Qs))
      }
      return {
        box: Ds,
        fits: ls
      }
    }
    const CO = cF,
      kO = "baf2Goal",
      hO = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      ZO = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      LO = .4;

    function dO(ss, Qs) {
      let [fs, Ts, ws] = ss;
      const Ds = dF([fs - .02, Ts - .02, ws - .02], [fs + 1.02, Ts + 1.02, ws + 1.02], .07);
      return Qs && (Ds.push([
        [fs + .5, Ts + 1 + .7, ws + .5],
        [.08, 1.4, .08]
      ]), Ds.push([
        [fs + .5, Ts + 1 + 1.4 + .2, ws + .5],
        [LO, LO, LO]
      ])), Ds
    }

    function tO(ss, Qs) {
      let [fs, Ts, ws] = Qs;
      return ss.isBlockInLoadedChunk(fs, Ts, ws) ? ss.blockIdToBlockName(ss.getBlockId(fs, Ts, ws)) : null
    }
    let JO = null;
    const rO = new Set;
    let uO = null;

    function IO(ss) {
      JO = ss;
      for (const Qs of rO) Qs(ss)
    }
    class pO {
      constructor(ss) {
        var Qs;
        this.plans = ss, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (Qs = ss => {
          var Qs, fs;
          this.setGoal(null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.goal) && void 0 !== Qs ? Qs : null, null !== (fs = null === ss || void 0 === ss ? void 0 : ss.startsBattery) && void 0 !== fs && fs)
        }, uO ??= [pw.k.subscribe("setDirectionArrow", (ss => {
          let {
            id: Qs,
            position: fs,
            text: Ts
          } = ss;
          Qs === kO && IO({
            goal: [Math.floor(fs[0]), Math.floor(fs[1]), Math.floor(fs[2])],
            startsBattery: JSON.stringify(null !== Ts && void 0 !== Ts ? Ts : null).includes("arrowStartBattery")
          })
        })), pw.k.subscribe("clearDirectionArrow", (ss => {
          let {
            id: Qs
          } = ss;
          null !== Qs && Qs !== kO || IO(null)
        }))], rO.add(Qs), Qs(JO), () => {
          rO.delete(Qs)
        })
      }
      onAfterRender(ss, Qs) {
        const fs = performance.now();
        if (this.cues.length > 0) {
          const Qs = .55 + .45 * Math.sin(fs / 1100 * Math.PI * 2);
          for (const fs of this.cues) ss.setGameMesh(fs, {
            visibility: Qs
          })
        }
        if (fs - this.lastCheckMs < 150) return;
        this.lastCheckMs = fs;
        const Ts = this.plans.all().filter((ss => {
            const [fs, Ts, ws] = ss.box.ctrl;
            return (!ss.formed || null !== this.plans.layoutOf(ss.box.ctrl)) && (fs - Qs[0]) ** 2 + (Ts - Qs[1]) ** 2 + (ws - Qs[2]) ** 2 <= 2304
          })),
          ws = function(ss, Qs) {
            const fs = UO.i.BH,
              Ts = new Map;
            for (const Ds of Qs) {
              const Qs = fT(Ds.box, 0),
                Ks = fT(Ds.box, of(Ds.box) - 1),
                ls = [Math.min(Qs[0], Ks[0]), Math.min(Qs[1], Ks[1]), Math.min(Qs[2], Ks[2])].map((ss => Math.floor(ss / fs))),
                Fs = [Math.max(Qs[0], Ks[0]), Math.max(Qs[1], Ks[1]), Math.max(Qs[2], Ks[2])].map((ss => Math.floor(ss / fs)));
              for (let fs = ls[0]; fs <= Fs[0]; fs++)
                for (let Qs = ls[1]; Qs <= Fs[1]; Qs++)
                  for (let Ds = ls[2]; Ds <= Fs[2]; Ds++) {
                    var ws;
                    Ts.set(`${fs},${Qs},${Ds}`, null !== (ws = ss.getChunkVersion(fs, Qs, Ds)) && void 0 !== ws ? ws : -1)
                  }
            }
            return Ts
          }(ss, Ts);
        this.plans.getVersion() === this.storeVersion && (function(ss, Qs) {
          if (ss.size !== Qs.size) return !1;
          for (const [fs, Ts] of ss)
            if (Qs.get(fs) !== Ts) return !1;
          return !0
        }(ws, this.chunkVersions) || fs - this.lastRescanMs < 600) || (this.lastRescanMs = fs, this.storeVersion = this.plans.getVersion(), this.chunkVersions = ws, this.redraw(ss, Ts))
      }
      dispose(ss) {
        this.unwatch(), JO = null, this.clearMeshes(ss), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(ss, Qs) {
        var fs;
        (null === ss || void 0 === ss ? void 0 : ss.join()) === (null === (fs = this.goal) || void 0 === fs ? void 0 : fs.join()) && Qs === this.startsBattery || (this.goal = ss, this.startsBattery = Qs, this.storeVersion = -1)
      }
      redraw(ss, Qs) {
        const fs = Qs => tO(ss, Qs),
          Ts = new Map,
          ws = [],
          Ds = this.plans.guideOn();
        for (const vs of Qs) {
          const ss = Ds && AO(vs, this.plans.showsStarter(vs.box.ctrl), (ss => fs(fT(vs.box, ss)))),
            Qs = "reactor" === vs.kind ? this.plans.layoutOf(vs.box.ctrl) : null,
            Ks = Ds && !vs.formed ? eO(vs, fs, this.goal) : -1;
          Ks >= 0 && ws.push([fT(vs.box, Ks), cO(vs.box, Ks)]);
          const ls = of(vs.box);
          for (let ws = 0; ws < ls; ws++) {
            const ls = fT(vs.box, ws),
              Fs = fs(ls),
              Us = null === Fs ? null : MO(vs, ws, Fs, ss, Ds, Qs);
            if (null !== Us) {
              const ss = "wrong" !== Us && NO(vs.box, ws, Ks),
                Qs = ss ? `${Us}Dim` : Us;
              let fs = Ts.get(Qs);
              fs || (fs = {
                draw: {
                  ghost: Us,
                  dim: ss
                },
                list: []
              }, Ts.set(Qs, fs)), fs.list.push(ls)
            }
          }
        }
        if (Ds && this.startsBattery && this.goal) {
          const [ss, Qs, ws] = this.goal, Ds = [];
          for (const [Ts, Ks, ls] of hO) {
            const Fs = [ss + Ts, Qs + Ks, ws + ls];
            "Air" === fs(Fs) && Ds.push(Fs)
          }
          if (Ds.length > 0) {
            var Ks;
            const ss = null !== (Ks = Ts.get("cell")) && void 0 !== Ks ? Ks : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            ss.list.push(...Ds), Ts.set("cell", ss)
          }
        }
        const ls = [...Ts.keys()].sort(),
          Fs = [...ls.map((ss => `${ss}:${Ts.get(ss).list.join(";")}`)), `cue:${ws.join(";")}`].join("|");
        if (Fs !== this.shownKey) {
          this.shownKey = Fs, this.clearMeshes(ss);
          for (const Qs of ls) {
            const {
              draw: fs,
              list: ws
            } = Ts.get(Qs);
            this.meshes.push(this.build(ss, fs, ws))
          }
          for (const [Qs, fs] of ws) this.cues.push(BO(ss, dO(Qs, fs), ZO))
        }
      }
      build(ss, Qs, fs) {
        let {
          ghost: Ts,
          dim: ws
        } = Qs;
        const {
          size: Ds,
          colour: Ks,
          alpha: ls
        } = CO[Ts], Fs = fs[0], vs = [], Us = [];
        for (const [Hs, as, Bs] of fs) aO(vs, Us, [Hs - Fs[0] + .5, as - Fs[1] + .5, Bs - Fs[2] + .5], [Ds, Ds, Ds]);
        return ss.createGameMesh({
          positions: vs,
          indices: Us
        }, {
          rgb: Ks,
          alpha: ls * (ws ? .3 : 1)
        }, Fs)
      }
      clearMeshes(ss) {
        for (const Qs of [...this.meshes, ...this.cues]) ss.disposeGameMesh(Qs);
        this.meshes = [], this.cues = []
      }
    }
    const xO = [.56, .83, 1],
      qO = [1, .3, .25];
    class mO {
      constructor(ss) {
        this.plans = ss, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ss, Qs, fs) {
        var Ts;
        const ws = performance.now();
        if (ws - this.lastCheckMs < 150) return;
        this.lastCheckMs = ws;
        const Ds = Qs => tO(ss, Qs),
          Ks = null === (Ts = ss.WTs(Qs)) || void 0 === Ts ? void 0 : Ts.name,
          ls = Ks && "Reactor Frame" === uf(Ks) ? ss.getTargetedBlock() : null,
          Fs = ls ? [ls.wM[0], ls.wM[1], ls.wM[2]] : null,
          vs = null !== Fs && "Air" === Ds(Fs) && Fs.every(((ss, Qs) => Math.abs(ss + .5 - fs[Qs]) <= 8)) ? jO(Fs, fs, Ds, (ss => this.inPlan(ss))) : null,
          Us = vs ? `${vs.box.ctrl.join()}|${vs.box.rot}|${vs.fits}` : "";
        Us !== this.shownKey && this.show(ss, Us, vs)
      }
      dispose(ss) {
        this.clear(ss), this.shownKey = ""
      }
      inPlan(ss) {
        return this.plans.all().some((Qs => TT(Qs.box, ss) >= 0))
      }
      show(ss, Qs, fs) {
        if (this.clear(ss), this.shownKey = Qs, !fs) return;
        const {
          box: Ts,
          fits: ws
        } = fs, Ds = ws ? xO : qO, {
          lo: Ks,
          hi: ls
        } = LF(Ts);
        this.meshes.push(BO(ss, dF(Ks, ls, .05), {
          rgb: Ds,
          alpha: 1
        }));
        const Fs = [],
          vs = fT(Ts, 0)[1];
        for (let Us = 0; Us < Ts.w * Ts.d; Us++) {
          const [ss, , Qs] = fT(Ts, Us);
          Fs.push([
            [ss + .5, vs + .02 + .01, Qs + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push(BO(ss, Fs, {
          rgb: Ds,
          alpha: .25
        }))
      }
      clear(ss) {
        for (const Qs of this.meshes) ss.disposeGameMesh(Qs);
        this.meshes = []
      }
    }
    const iO = "buildAFactory2Game:";

    function VO(ss, Qs, fs) {
      const Ts = ss => {
          const [fs, Ts, ws] = ss.box.ctrl;
          return fs === Qs[0] && Ts === Qs[1] && ws === Qs[2]
        },
        ws = ss.find((ss => Ts(ss) || TT(ss.box, Qs) >= 0));
      if (!ws) return null;
      const Ds = function(ss, Qs, fs) {
        const {
          w: Ts,
          h: ws,
          d: Ds
        } = ss.box, Ks = "reactor" === ss.kind ? `${iO}rxTitle` : `${iO}batTitle`;
        if (ss.formed) return {
          key: `${iO}lookPlanFormed`,
          kindKey: Ks,
          w: Ts,
          h: ws,
          d: Ds,
          count: 0
        };
        let ls = 0,
          Fs = 0;
        for (let Us = 0; Us < of(ss.box); Us++) {
          const Qs = fs(fT(ss.box, Us)),
            Ts = null === Qs ? "ok" : FT(ss.kind, wT(ss.box, Us), Qs);
          ls += "missing" === Ts ? 1 : 0, Fs += "wrong" === Ts || "blocked" === Ts ? 1 : 0
        }
        const vs = function(ss, Qs, fs) {
          if (Qs < 0 || null === fs) return;
          const Ts = wT(ss.box, Qs),
            ws = FT(ss.kind, Ts, fs);
          return "blocked" === ws ? `${iO}lookWhy_blocked` : "wrong" === ws ? "ctrl" === Ts ? `${iO}lookWhy_ctrl` : `${iO}lookWhy_reactor_${Ts}` : void 0
        }(ss, TT(ss.box, Qs), fs([Qs[0], Qs[1], Qs[2]]));
        if (ls > 0) return {
          key: `${iO}lookPlanToBuild`,
          kindKey: Ks,
          w: Ts,
          h: ws,
          d: Ds,
          count: ls,
          why: vs
        };
        if (Fs > 0) return {
          key: `${iO}lookPlanTakeOut`,
          kindKey: Ks,
          w: Ts,
          h: ws,
          d: Ds,
          count: Fs,
          why: vs
        };
        return {
          key: "reactor" === ss.kind ? `${iO}lookPlanNoRods` : `${iO}lookPlanDone`,
          kindKey: Ks,
          w: Ts,
          h: ws,
          d: Ds,
          count: 0
        }
      }(ws, Qs, fs);
      return "reactor" === ws.kind && Ts(ws) ? {
        ...Ds,
        ctrl: !0
      } : Ds
    }

    function EO(ss, Qs) {
      return ss === Qs || null !== ss && null !== Qs && ss.key === Qs.key && ss.kindKey === Qs.kindKey && ss.w === Qs.w && ss.h === Qs.h && ss.d === Qs.d && ss.count === Qs.count && ss.why === Qs.why && ss.ctrl === Qs.ctrl
    }

    function zO() {
      return performance.now()
    }
    class YO {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zO;
        this.ticket = ss, this.sent = Qs, this.backstopMs = fs, this.now = Ts, this.queuedAt = void 0, this.queuedAt = Ts()
      }
      answered() {
        const ss = this.now(),
          Qs = this.sent.leftAt(this.ticket);
        return null !== Qs && ss - Qs > 4e3 || ss - this.queuedAt > this.backstopMs
      }
      age() {
        return this.now() - this.queuedAt
      }
    }
    class gO {
      constructor() {
        this.echoes = []
      }
      add(ss) {
        this.echoes = this.echoes.filter((ss => !ss.answered())), this.echoes.push(ss)
      }
      answered() {
        var ss, Qs;
        return null === (ss = null === (Qs = this.echoes.at(-1)) || void 0 === Qs ? void 0 : Qs.answered()) || void 0 === ss || ss
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((ss => ss.answered()))
      }
      age() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.echoes.at(-1)) || void 0 === Qs ? void 0 : Qs.age()) && void 0 !== ss ? ss : null
      }
      clear() {
        this.echoes = []
      }
    }
    class bO {
      constructor(ss) {
        this.send = ss, this.value = null, this.sent = null, this.echoes = new gO, this.down = !1, this.timer = null
      }
      shown(ss) {
        return null === this.value ? ss : this.down || this.value !== this.sent ? this.value : ss === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), ss) : this.value
      }
      pendingFor(ss) {
        return null !== this.value && this.value === this.sent && ss !== this.value ? this.echoes.age() : null
      }
      assume(ss, Qs) {
        this.disarm(), this.down = !1, this.value = ss, this.sent = ss, this.echoes.clear(), this.echoes.add(Qs)
      }
      press() {
        this.down = !0
      }
      drag(ss) {
        this.value = ss, this.arm(this.down ? 1e3 : 400)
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
      arm(ss) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), ss)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class WO {
      constructor() {
        this.pending = new Map
      }
      set(ss, Qs, fs) {
        var Ts;
        const ws = null !== (Ts = this.pending.get(ss)) && void 0 !== Ts ? Ts : {
          on: Qs,
          echoes: new gO
        };
        ws.on = Qs, ws.echoes.add(fs), this.pending.set(ss, ws)
      }
      shown(ss) {
        let Qs = ss;
        for (const [fs, {
            on: Ts,
            echoes: ws
          }] of this.pending) 0 !== (ss & fs) === Ts && ws.agreeCounts() || ws.answered() ? this.pending.delete(fs) : Qs = Ts ? Qs | fs : Qs & ~fs;
        return Qs
      }
      pendingMask() {
        let ss = 0;
        for (const Qs of this.pending.keys()) ss |= Qs;
        return ss
      }
      pendingFor(ss) {
        let Qs = null;
        for (const [Ts, {
            on: ws,
            echoes: Ds
          }] of this.pending) {
          if (void 0 !== ss && 0 !== (ss & Ts) === ws) continue;
          const Ks = Ds.age();
          var fs;
          if (null !== Ks) Qs = Math.max(null !== (fs = Qs) && void 0 !== fs ? fs : 0, Ks)
        }
        return Qs
      }
      clear() {
        this.pending.clear()
      }
    }
    class XO {
      constructor() {
        this.dims = null, this.echoes = new gO, this.unmet = null
      }
      shown(ss) {
        var Qs;
        return this.dims && (RO(this.dims, ss) && this.echoes.agreeCounts() || this.echoes.answered()) && (RO(this.dims, ss) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Qs = this.dims) && void 0 !== Qs ? Qs : ss
      }
      takeUnmet() {
        const ss = this.unmet;
        return this.unmet = null, ss
      }
      set(ss, Qs) {
        this.dims = ss, this.echoes.add(Qs)
      }
      pendingFor(ss) {
        return null === this.dims || ss && RO(this.dims, ss) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function RO(ss, Qs) {
      return ss[0] === Qs[0] && ss[1] === Qs[1] && ss[2] === Qs[2]
    }
    class PO {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zO;
        this.now = ss, this.taps = new Map
      }
      tap(ss, Qs, fs) {
        return !this.busy(ss) && (this.taps.set(ss, {
          at: this.now(),
          done: Qs
        }), fs(), !0)
      }
      settle(ss) {
        for (const [Qs, fs] of [...this.taps]) fs.done(ss) && this.taps.delete(Qs)
      }
      busy(ss) {
        const Qs = this.taps.get(ss);
        return !!Qs && (!(this.now() - Qs.at >= 3e3) || (this.taps.delete(ss), !1))
      }
      busyIds() {
        const ss = new Set;
        for (const Qs of [...this.taps.keys()]) this.busy(Qs) && ss.add(Qs);
        return ss
      }
      clear() {
        this.taps.clear()
      }
    }

    function oO(ss) {
      return {
        send: Qs => ss.track(Qs),
        sendUrgent: (Qs, fs) => ss.track(Qs, {
          urgent: !0,
          supersedes: fs
        }),
        leftAt: Qs => ss.leftAt(Qs),
        holdReserve: () => ss.holdUrgentReserve(),
        answerMs: tK
      }
    }

    function SO() {
      return performance.now()
    }

    function sA(ss) {
      const Qs = ss.baf2RxNeed.map((ss => {
        let [Qs, fs] = ss;
        return [Qs, fs]
      }));
      return JSON.stringify([ss.baf2RxFormed, Qs, ss.baf2RxBad, ss.baf2RxCells])
    }

    function QA(ss, Qs) {
      const fs = 0 !== (Qs & OQ),
        Ts = 0 !== (ss.baf2RxFlags & OQ);
      return !fs || Ts || "running" !== ss.baf2RxState && "idle" !== ss.baf2RxState ? !fs && Ts && "scram" === ss.baf2RxState && ss.baf2RxFuel > 0 ? "idle" : ss.baf2RxState : "scram"
    }

    function fA(ss) {
      return JSON.stringify([ss.baf2BatFormed, ss.baf2BatNeed, ss.baf2BatBad])
    }

    function TA(ss) {
      return ss.join(",")
    }
    class wA {
      constructor() {
        this.listeners = new Set
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class DA {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(ss, Qs) {
        this.lastAt = ss, this.lastUntil = ss + Qs
      }
      answered(ss) {
        return this.lastAt >= ss || ss < this.lastUntil
      }
    }
    class KA {
      constructor(ss, Qs) {
        this.link = ss, this.now = Qs, this.hold = new XO, this.picked = null, this.notTaken = null
      }
      shown(ss) {
        const Qs = this.hold.shown(ss);
        if (this.hold.takeUnmet() && this.picked) {
          var fs;
          const {
            plans: Qs,
            ctrl: Ts,
            at: ws
          } = this.picked;
          this.picked = null, Qs.unpredict(Ts), null === (fs = this.notTaken) || void 0 === fs || fs.call(this, ss, ws)
        }
        return Qs
      }
      pendingFor(ss) {
        return this.hold.pendingFor(ss)
      }
      aB(ss, Qs, fs) {
        ss.predictSize(Qs, fs), this.picked = {
          plans: ss,
          ctrl: Qs,
          at: this.now()
        };
        const Ts = this.link.send(BQ(Qs, "plan", ...fs));
        this.hold.set(fs, new YO(Ts, this.link, this.link.answerMs, this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class lA {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : SO;
        this.plans = ss, this.readInterior = Qs, this.link = fs, this.now = Ts, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new WO, this.throttle = void 0, this.oneShots = void 0, this.listeners = new wA, this.redraw = null, this.releaseReserve = null, this.size = new KA(fs, Ts), this.oneShots = new PO(Ts), this.throttle = new bO((ss => this.echo(this.link.send(this.command("throttle", ss)))))
      }
      set(ss) {
        !ss.baf2RxOpen && this.raw && TA(this.raw.baf2RxAt) === TA(ss.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(ss), this.oU(ss)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ss) {
        this.size.notTaken = ss
      }
      resize(ss) {
        this.raw && (this.size.aB(this.plans, this.raw.baf2RxAt, ss), this.oU(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const ss = this.raw.baf2RxAt;
        this.plans.setStarter(ss, !this.plans.showsStarter(ss)), this.oU(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.oU(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.oU(this.raw)
      }
      send(ss) {
        if (this.raw) {
          for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
          this.link.send(this.command(ss, ...fs))
        }
      }
      tap(ss, Qs) {
        this.raw && this.oneShots.tap(ss, function(ss, Qs) {
          if ("start" === ss) return ss => 0 === (ss.baf2RxFlags & OQ);
          if ("odConfirm" === ss) return ss => 0 !== (ss.baf2RxFlags & AQ);
          const fs = sA(Qs);
          return ss => sA(ss) !== fs
        }(ss, this.raw), Qs) && ("start" === ss && (this.startedAt = this.now()), this.oU(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(OQ, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(ss, Qs) {
        if (!this.raw) return;
        const fs = ss === OQ ? this.command(Qs ? "scram" : "start") : this.command("od", Qs ? 1 : 0),
          Ts = Qs && ss === OQ,
          ws = `${aQ} ${this.raw.baf2RxAt.join(" ")} `,
          Ds = this.echo(Ts ? this.link.sendUrgent(fs, (ss => {
            const Qs = ss.startsWith(ws) ? ss.slice(ws.length).split(" ")[0] : null;
            return "throttle" === Qs || "start" === Qs
          })) : this.link.send(fs));
        this.flags.set(ss, Qs, Ds), Ts && this.throttle.assume(0, Ds), this.oU(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(ss) {
        this.throttle.drag(ss), this.raw && this.oU(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.oU(this.raw)
      }
      subscribe(ss) {
        return this.listeners.subscribe(ss)
      }
      opened() {
        this.releaseReserve ??= this.link.holdReserve()
      }
      closed() {
        var ss;
        this.throttle.release(), null === (ss = this.releaseReserve) || void 0 === ss || ss.call(this), this.releaseReserve = null
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      command(ss) {
        for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
        return BQ(this.raw.baf2RxAt, ss, ...fs)
      }
      echo(ss) {
        return new YO(ss, this.link, this.link.answerMs, this.now)
      }
      oU(ss) {
        var Qs;
        this.raw = ss;
        const fs = this.flags.shown(ss.baf2RxFlags),
          Ts = {
            ...ss,
            baf2RxFlags: fs,
            baf2RxTarget: this.throttle.shown(ss.baf2RxTarget),
            baf2RxState: QA(ss, fs)
          },
          ws = this.size.shown(Ts.baf2RxDims),
          Ds = this.throttle.pendingFor(),
          Ks = [this.throttle.pendingFor(ss.baf2RxTarget), this.flags.pendingFor(ss.baf2RxFlags), this.size.pendingFor(ss.baf2RxDims)].filter((ss => null !== ss)),
          ls = Ks.length > 0 ? Math.max(...Ks) : null,
          Fs = this.oneShots.busyIds(),
          vs = Ts.baf2RxAt;
        let Us, Hs, as = null,
          Bs = [Math.max(0, ws[0] - 2), Math.max(0, ws[1] - 2), Math.max(0, ws[2] - 2)];
        if (Ts.baf2RxFormed) {
          const [ss, Qs, fs] = Ts.baf2RxDims;
          Bs = [Math.max(0, ss - 2), Math.max(0, Qs - 2), Math.max(0, fs - 2)], Us = Array.from(Ts.baf2RxCells, Number), Hs = `${Bs.join(",")}:${Ts.baf2RxCells}`
        } else {
          var Os;
          const ss = null === (Os = this.plans.planAt(vs)) || void 0 === Os ? void 0 : Os.box,
            Qs = ss ? Xf(ss, "reactor", ...ws) : bf(vs, 1, ...ws, Wf("reactor", ws[0])),
            fs = this.readInterior(Qs);
          as = Pl(Bs, fs), Us = fs, Hs = `${Bs.join(",")}:${fs.join("")}`
        }(null === (Qs = this.looksOf) || void 0 === Qs ? void 0 : Qs.key) !== Hs && (this.looksOf = {
          key: Hs,
          looks: TF(Bs, Us)
        }), this.view = {
          status: Ts,
          dims: ws,
          plan: as,
          inner: Bs,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(vs),
          odConfirmed: this.odConfirmed || 0 !== (Ts.baf2RxFlags & cQ),
          guide: this.plans.guideOn(),
          throttlePending: null !== Ds,
          pendingFlags: this.flags.pendingMask(),
          waiting: null !== ls && ls >= 5e3,
          busy: Fs,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (null !== ls || Fs.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.oU(this.raw)
        }), 250))
      }
    }
    class FA {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : SO;
        this.plans = ss, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new wA, this.redraw = null, this.size = new KA(Qs, fs), this.oneShots = new PO(fs)
      }
      set(ss) {
        !ss.baf2BatOpen && this.view && TA(this.view.status.baf2BatAt) === TA(ss.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(ss), this.oU(ss)
      }
      tap(ss, Qs) {
        if (!this.view) return;
        const fs = fA(this.view.status);
        this.oneShots.tap(ss, (ss => fA(ss) !== fs), Qs) && this.oU(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ss) {
        this.size.notTaken = ss
      }
      resize(ss) {
        this.view && (this.size.aB(this.plans, this.view.status.baf2BatAt, ss), this.oU(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.oU(this.view.status)
      }
      subscribe(ss) {
        return this.listeners.subscribe(ss)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      oU(ss) {
        const Qs = this.size.shown(ss.baf2BatDims),
          fs = this.oneShots.busyIds();
        this.view = {
          status: ss,
          dims: Qs,
          gH: yF(Qs, ss.baf2BatDims) ? ss.baf2BatCapacity : KF(...Qs),
          guide: this.plans.guideOn(),
          busy: fs
        }, this.listeners.notify(), fs.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.oU(this.view.status)
        }), 250))
      }
    }
    const vA = "buildAFactory2Game:";

    function UA() {
      var ss;
      const Qs = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!Qs) return null;
      const fs = Qs.querySelector(".ExitButton");
      return function(ss, Qs) {
        const fs = Qs ? Qs.left - 8 : ss.right;
        return {
          left: ss.left,
          top: ss.top,
          width: Math.max(0, fs - ss.left),
          height: ss.height
        }
      }(Qs.getBoundingClientRect(), null !== (ss = null === fs || void 0 === fs ? void 0 : fs.getBoundingClientRect()) && void 0 !== ss ? ss : null)
    }
    const HA = (0, Ts.memo)((function(ss) {
      let {
        store: Qs
      } = ss;
      const {
        t: fs
      } = (0, dw.D)(), [ws, Ds] = (0, Ts.useState)((() => Qs.get())), [Ks, ls] = (0, Ts.useState)((() => performance.now()));
      (0, Ts.useEffect)((() => (Ds(Qs.get()), Qs.subscribe((() => {
        Ds(Qs.get()), ls(performance.now())
      })))), [Qs]);
      const {
        alarm: Fs,
        boomAt: vs
      } = ws, Us = null !== Fs && null !== Fs.secs, [Hs, as] = (0, Ts.useState)(null);
      (0, Ts.useEffect)((() => {
        if (!Us) return;
        as(UA());
        const ss = setInterval((() => {
          ls(performance.now()), as(UA())
        }), 250);
        return () => {
          clearInterval(ss)
        }
      }), [Us]);
      const [Bs, Os] = (0, Ts.useState)(!1);
      return (0, Ts.useEffect)((() => {
        if (vs === -1 / 0) return;
        Os(!0);
        const ss = setTimeout((() => {
          Os(!1)
        }), 1300);
        return () => {
          clearTimeout(ss)
        }
      }), [vs]), (0, GD.jsxs)(GD.Fragment, {
        children: [null !== Fs && (0, GD.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: fs(Fs.hot ? `${vA}rxAlarmSiren` : `${vA}rxAlarmDamaged`, {
            amount: String(Fs.damage)
          })
        }), null !== Fs && null !== Fs.secs && (0, GD.jsx)("div", {
          className: Hs ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== Hs && void 0 !== Hs ? Hs : void 0,
          "aria-live": "assertive",
          children: fs(`${vA}rxAlarmCountdown`, {
            amount: String((As = Fs.secs, Ms = Ks - Fs.receivedAt, Math.max(1, Math.ceil(As - Ms / 1e3))))
          })
        }), Bs && (0, GD.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var As, Ms
    }));
    class aA {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      uM(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const fs = ss.baf2RxAlarmAt.join(",");
        let Ts = this.snapshot.boomAt;
        if (ss.baf2RxAlarmBoom) this.byReactor.delete(fs), Ts = Qs;
        else if (ss.baf2RxAlarmDamage <= 0) this.byReactor.delete(fs);
        else {
          var ws;
          this.byReactor.set(fs, {
            damage: ss.baf2RxAlarmDamage,
            secs: null !== (ws = ss.baf2RxAlarmSecs) && void 0 !== ws ? ws : null,
            hot: !0 === ss.baf2RxAlarmHot,
            receivedAt: Qs
          })
        }
        this.oU(Ts)
      }
      retain(ss) {
        let Qs = !1;
        for (const fs of [...this.byReactor.keys()]) ss.has(fs) || (this.byReactor.delete(fs), Qs = !0);
        Qs && this.oU(this.snapshot.boomAt)
      }
      has(ss) {
        return this.byReactor.has(ss)
      }
      get() {
        return this.snapshot
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      oU(ss) {
        let Qs = null;
        for (const fs of this.byReactor.values())(!Qs || fs.damage > Qs.damage) && (Qs = fs);
        this.snapshot = {
          alarm: Qs,
          boomAt: ss
        };
        for (const fs of this.listeners) fs()
      }
    }
    const BA = {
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

    function OA(ss) {
      return [ss[0], ss[1], ss[2]]
    }

    function AA(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }
    class MA {
      constructor(ss) {
        if (this.plans = ss, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var ss;
            return {
              active: this.glows.flatMap((ss => {
                let {
                  record: Qs
                } = ss;
                return Qs ? [Qs] : []
              })),
              log: [...null !== (ss = this.devLog) && void 0 !== ss ? ss : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var ss;
        return null !== (ss = this.devLog) && void 0 !== ss ? ss : []
      }
      check(ss, Qs, fs) {
        const Ts = new Set(Qs.map((ss => AA(ss.box.ctrl))));
        for (const Ks of function(ss, Qs) {
            const fs = [],
              Ts = new Map(ss);
            ss.clear();
            for (const ws of Qs) {
              const Qs = lO(ws.box.ctrl),
                Ds = ws.formed ? ws.level : 0;
              ss.set(Qs, Ds), Ds > 0 && 0 === Ts.get(Qs) && fs.push(ws)
            }
            return fs
          }(this.levels, this.plans.all())) Ts.has(AA(Ks.box.ctrl)) && this.show(ss, Ks, "on", fs);
        const ws = this.plans.lastFormed();
        if (null === ws || ws.receivedAt <= this.flashedAt) return null;
        this.flashedAt = ws.receivedAt;
        const Ds = function(ss, Qs) {
          var fs;
          const Ts = lO(ss);
          return null !== (fs = Qs.find((ss => lO(ss.box.ctrl) === Ts))) && void 0 !== fs ? fs : null
        }(ws.ctrl, Qs);
        return Ds && this.show(ss, Ds, "formed", fs), Ds
      }
      fade(ss, Qs) {
        0 !== this.glows.length && (this.glows = this.glows.filter((fs => {
          let {
            mesh: Ts,
            glow: ws,
            startMs: Ds,
            record: Ks
          } = fs;
          const ls = (Qs - Ds) / BA[ws].ms;
          return ls >= 1 ? (ss.disposeGameMesh(Ts), Ks && (Ks.endMs = Qs), !1) : (ss.setGameMesh(Ts, {
            visibility: "formed" === ws ? 1 - ls : Math.sin(Math.PI * ls)
          }), !0)
        })))
      }
      dispose(ss) {
        for (const {
            mesh: fs
          }
          of this.glows) ss.disposeGameMesh(fs);
        this.glows = [], this.levels.clear();
        const Qs = "undefined" !== typeof window ? window : null;
        (null === Qs || void 0 === Qs ? void 0 : Qs.baf2Glows) === this.devAccessor && delete Qs.baf2Glows
      }
      show(ss, Qs, fs, Ts) {
        const {
          lo: ws,
          hi: Ds
        } = LF(Qs.box);
        let Ks = null;
        this.devLog && (Ks = {
          glow: fs,
          ctrl: OA(Qs.box.ctrl),
          lo: OA(ws),
          hi: OA(Ds),
          startMs: Ts,
          endMs: null
        }, this.devLog.push(Ks), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(ss, fs, dF(ws, Ds, BA[fs].thick)),
          glow: fs,
          startMs: Ts,
          record: Ks
        })
      }
      build(ss, Qs, fs) {
        const Ts = BO(ss, fs, {
          rgb: BA[Qs].colour,
          alpha: 1
        });
        return ss.setGameMesh(Ts, {
          visibility: 0
        }), Ts
      }
    }
    const yA = 1 / .6,
      eA = {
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
        blendMode: Jl.g.Standard,
        soft: !0
      },
      nA = {
        ...eA,
        size: [.25, .4],
        count: 2
      };

    function NA(ss) {
      return {
        colours: [ss, ss],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Jl.g.Add,
        soft: !1
      }
    }
    const cA = NA([150, 225, 255]),
      GA = NA([185, 145, 255]),
      jA = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function CA(ss) {
      const Qs = pQ[ss];
      return null === Qs.fuelSlot || Kf(Qs) ? jA.includes(ss) ? GA : cA : eA
    }
    const kA = {
        kind: "smokePuff"
      },
      hA = [.2, .025, .2];

    function ZA(ss, Qs) {
      const [
        [fs, Ts, ws],
        [Ds, Ks, ls]
      ] = ss.colours;
      return {
        texture: ss.soft ? kA : "square_particle",
        gH: Qs,
        minLifeTime: ss.life[0] / yA,
        maxLifeTime: ss.life[1] / yA,
        minEmitPower: ss.power[0] * yA,
        maxEmitPower: ss.power[1] * yA,
        minSize: ss.size[0],
        maxSize: ss.size[1],
        emitRate: 0,
        gravity: [0, ss.lift * yA * yA, 0],
        dir1: [-ss.spread, 1, -ss.spread],
        dir2: [ss.spread, 1, ss.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [fs, Ts, ws, ss.alpha],
          maxColor: [Ds, Ks, ls, ss.alpha]
        }, {
          timeFraction: 1,
          minColor: [fs, Ts, ws, 0],
          maxColor: [Ds, Ks, ls, 0]
        }],
        blendMode: ss.blendMode
      }
    }
    class LA {
      constructor(ss) {
        this.fixed = ss, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(ss, Qs, fs) {
        var Ts;
        if (fs === this.lastFrame) return !1;
        this.lastFrame = fs;
        const ws = this.at;
        ws[0] = Qs[0] + .5, ws[1] = Qs[1] + 1.025, ws[2] = Qs[2] + .5;
        const Ds = null !== (Ts = this.fixed) && void 0 !== Ts ? Ts : ls() ? nA : eA;
        let Ks = this.particles.get(Ds);
        return Ks || (Ks = ss.createParticles(function(ss) {
          return ZA(ss, Math.ceil(12 * ss.count * ss.life[1]) + ss.count)
        }(Ds), {
          pos: ws,
          half: hA
        }), this.particles.set(Ds, Ks)), Ks.moveTo(ws), Ks.emit(Ds.count), !0
      }
      dispose() {
        for (const ss of this.particles.values()) ss.stop();
        this.particles.clear()
      }
    }
    class dA {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(ss) {
        this.indexed = !0;
        for (const Qs of dQ) {
          const fs = CA(Qs);
          for (let Ts = 1; Ts <= 4; Ts++) {
            const ws = ss.blockNameToBlockId(`${Qs}|meta|rot${Ts}|Running`, !0);
            if (null === ws) continue;
            let Ds = this.pufferIndexByStyle.get(fs);
            void 0 === Ds && (Ds = this.pufferList.push(new LA(fs === eA ? null : fs)) - 1, this.pufferIndexByStyle.set(fs, Ds)), this.pufferIndexById[ws] = Ds + 1
          }
        }
      }
      onAfterRender(ss, Qs) {
        this.indexed || this.index(ss);
        const fs = performance.now(),
          Ts = 0 === this.lastMs ? 0 : Math.min(fs - this.lastMs, 250) / 1e3;
        this.lastMs = fs, this.frame++, ss.particlesEnabled() ? (this.scan(ss, Qs), this.puff(ss, Ts)) : this.sources = []
      }
      dispose() {
        for (const ss of this.pufferList) ss.dispose();
        this.sources = [], this.found = []
      }
      scan(ss, Qs) {
        0 === this.scanRow && (this.origin = [Math.floor(Qs[0]) - 12, Math.floor(Qs[1]) - 6, Math.floor(Qs[2]) - 12]);
        const fs = Math.min(this.scanRow + 16, 325),
          [Ts, ws, Ds] = this.origin,
          Ks = this.hits;
        Ks.length = 0;
        for (let ls = this.scanRow; ls < fs; ls++) {
          const Qs = Ts + ls % 25,
            fs = ws + Math.floor(ls / 25);
          ss.scanBlocks(Qs, fs, Ds, Qs + 1, fs + 1, Ds + 25, this.pufferIndexById, Ks)
        }
        for (let ls = 0; ls < Ks.length; ls += 4) {
          const ss = Ks[ls + 3];
          this.found.push({
            pos: [Ks[ls], Ks[ls + 1], Ks[ls + 2]],
            hl: ss,
            puffer: this.pufferList[this.pufferIndexById[ss] - 1]
          })
        }
        this.scanRow = fs, 325 === fs && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(ss, Qs) {
        const fs = this.sources.length;
        if (0 !== fs) {
          this.budget = Math.min(this.budget + Math.min(fs / 1.2, 12) * Qs, 2);
          for (let Qs = 0; Qs < fs && this.budget >= 1; Qs++) {
            const Qs = this.sources[this.cursor % fs];
            this.cursor = (this.cursor + 1) % fs, ss.getBlockId(Qs.pos[0], Qs.pos[1], Qs.pos[2]) === Qs.hl && (Qs.puffer.puff(ss, Qs.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const tA = {
        ...NA([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      JA = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function rA(ss) {
      return 0 === ss.spots.length ? 0 : Math.min(1 * ss.level, 4)
    }

    function uA(ss) {
      return 0 === ss.glass.length ? 0 : Math.min(.75 * ss.level, 3)
    }

    function IA(ss) {
      return `${ss.ctrl.join(",")}:${ss.rot}:${ss.cu},${ss.cv}:${ss.w},${ss.h},${ss.d}`
    }

    function pA(ss, Qs) {
      const fs = Qs.w - 2,
        Ts = Qs.h - 2,
        ws = Qs.d - 2,
        Ds = [];
      for (let Ks = 0; Ks < fs * Ts * ws; Ks++) {
        const ls = Ks % fs,
          Fs = Math.floor(Ks / fs) % ws,
          vs = Math.floor(Ks / (fs * ws));
        if (ls > 0 && ls < fs - 1 && Fs > 0 && Fs < ws - 1 && vs > 0 && vs < Ts - 1) continue;
        const Us = fT(Qs, KT(Qs, Ks)),
          Hs = tO(ss, Us);
        if (null !== Hs && "Fuel Rod" === uf(Hs))
          for (const Qs of JA) {
            const fs = [Us[0] + Qs[0], Us[1] + Qs[1], Us[2] + Qs[2]];
            qA(ss, fs) && Ds.push(mA(fs, Qs))
          }
      }
      return Ds
    }

    function xA(ss, Qs) {
      const {
        lo: fs,
        hi: Ts
      } = LF(Qs), ws = [];
      for (let Ds = fs[0]; Ds < Ts[0]; Ds++)
        for (let Qs = fs[1]; Qs < Ts[1]; Qs++) {
          const Ks = Ds === fs[0] || Ds === Ts[0] - 1 || Qs === fs[1] || Qs === Ts[1] - 1 ? 1 : Math.max(1, Ts[2] - 1 - fs[2]);
          for (let ls = fs[2]; ls < Ts[2]; ls += Ks) {
            const Ks = [Ds, Qs, ls];
            if (!qA(ss, Ks)) continue;
            const Fs = Ds === fs[0] ? JA[1] : Ds === Ts[0] - 1 ? JA[0] : ls === fs[2] ? JA[5] : ls === Ts[2] - 1 ? JA[4] : Qs === fs[1] ? JA[3] : JA[2];
            ws.push(mA(Ks, Fs))
          }
        }
      return ws
    }

    function qA(ss, Qs) {
      const fs = tO(ss, Qs);
      return null !== fs && "Reactor Glass" === uf(fs)
    }

    function mA(ss, Qs) {
      return [
        [ss[0] + .5 + .55 * Qs[0], ss[1] + .5 + .55 * Qs[1], ss[2] + .5 + .55 * Qs[2]],
        [0 === Qs[0] ? .4 : .02, 0 === Qs[1] ? .4 : .02, 0 === Qs[2] ? .4 : .02]
      ]
    }
    class iA {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(ss, Qs, fs, Ts) {
        const ws = [],
          Ds = new Set;
        for (const vs of Qs) {
          var Ks, ls, Fs;
          const {
            box: Qs
          } = vs;
          if ("reactor" !== vs.kind || vs.level <= 0 || (Qs.ctrl[0] - fs[0]) ** 2 + (Qs.ctrl[1] - fs[1]) ** 2 + (Qs.ctrl[2] - fs[2]) ** 2 > 576) continue;
          const Us = IA(Qs);
          Ds.add(Us);
          let Hs = this.spots.get(Us);
          if ((!Hs || Ts - Hs.at > 3e3) && (Hs = {
              at: Ts,
              spots: pA(ss, Qs),
              glass: xA(ss, Qs)
            }, this.spots.set(Us, Hs)), 0 === Hs.spots.length && 0 === Hs.glass.length) continue;
          const as = this.sparking.find((ss => ss.key === Us));
          ws.push({
            key: Us,
            level: vs.level,
            spots: Hs.spots,
            glass: Hs.glass,
            budget: null !== (Ks = null === as || void 0 === as ? void 0 : as.budget) && void 0 !== Ks ? Ks : 0,
            cursor: null !== (ls = null === as || void 0 === as ? void 0 : as.cursor) && void 0 !== ls ? ls : 0,
            glassBudget: null !== (Fs = null === as || void 0 === as ? void 0 : as.glassBudget) && void 0 !== Fs ? Fs : 0
          })
        }
        for (const vs of this.spots.keys()) Ds.has(vs) || this.spots.delete(vs);
        this.sparking = ws
      }
      emit(ss, Qs, fs) {
        var Ts;
        if (0 === this.sparking.length || !ss.particlesEnabled() || fs === this.lastFrame) return;
        this.lastFrame = fs;
        let ws = 0,
          Ds = 0;
        for (const Os of this.sparking) ws += rA(Os), Ds += uA(Os);
        const Ks = ws > 8 ? 8 / ws : 1,
          ls = Ds > 6 ? 6 / Ds : 1;
        let Fs, vs = null,
          Us = null;
        for (const Os of this.sparking) Os.budget = Math.min(Os.budget + rA(Os) * Ks * Qs, 2), Os.budget >= 1 && (!vs || Os.budget > vs.budget) && (vs = Os), Os.glassBudget = Math.min(Os.glassBudget + uA(Os) * ls * Qs, 2), Os.glassBudget >= 1 && (!Us || Os.glassBudget > Us.glassBudget) && (Us = Os);
        if (vs) vs.budget--, Fs = vs.spots[vs.cursor++ % vs.spots.length];
        else {
          if (!Us) return;
          Us.glassBudget--, Fs = Us.glass[Math.floor(Math.random() * Us.glass.length)]
        }
        const [Hs, as] = Fs, Bs = null !== (Ts = this.emitter) && void 0 !== Ts ? Ts : this.create(ss, Hs, as);
        Bs.moveTo(Hs, as), Bs.emit(tA.count)
      }
      dispose() {
        var ss;
        null === (ss = this.emitter) || void 0 === ss || ss.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(ss, Qs, fs) {
        const Ts = Math.ceil(14 * tA.count * tA.life[1]) + tA.count;
        return this.emitter = ss.createParticles(ZA(tA, Ts), {
          pos: Qs,
          half: fs
        }), this.emitter
      }
    }
    const VA = [2, 3.2],
      EA = 1 / 3,
      zA = 1 / .6,
      YA = {
        texture: kA,
        gH: Math.ceil(18 * VA[1]) + 4,
        minLifeTime: VA[0] / zA,
        maxLifeTime: VA[1] / zA,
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
        blendMode: Jl.g.Standard
      };
    class gA {
      constructor(ss) {
        this.plans = ss, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new iA, this.frame = 0, this.outline = new MA(ss)
      }
      onAfterRender(ss, Qs, fs) {
        const Ts = performance.now(),
          ws = 0 === this.lastMs ? 0 : Math.min(Ts - this.lastMs, 250) / 1e3;
        if (this.lastMs = Ts, this.outline.fade(ss, Ts), this.puff(ss, ws, fs), this.sparks.emit(ss, ws, this.frame++), Ts - this.lastCheckMs < 150) return;
        this.lastCheckMs = Ts;
        const Ds = this.plans.all().filter((ss => ss.formed && bA(ss.box.ctrl, fs) <= 4096));
        this.plumes = Ds.filter((ss => "reactor" === ss.kind && ss.level > 0)).map((ss => ({
          box: ss.box,
          level: ss.level
        }))), this.updateHums(ss, Qs, Ds, fs), this.sparks.update(ss, Ds, fs, Ts), this.chimeFormed(ss, Qs, Ds, Ts)
      }
      dispose(ss) {
        var Qs;
        this.outline.dispose(ss), null === (Qs = this.steam) || void 0 === Qs || Qs.dispose(), this.steam = null, this.sparks.dispose();
        for (const fs of this.hums.values()) fs.stop();
        this.hums.clear()
      }
      chimeFormed(ss, Qs, fs, Ts) {
        const ws = this.outline.check(ss, fs, Ts);
        ws && ss.playSound(Qs, "exp_levelup", .6, 1, {
          bs: [ws.box.ctrl[0] + .5, ws.box.ctrl[1], ws.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(ss, Qs, fs) {
        const Ts = this.plumes;
        if (0 === Ts.length || !ss.particlesEnabled()) return void(this.plumeBudget = 0);
        const ws = Ts.reduce(((ss, Qs) => ss + 3 * Qs.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + ws * Qs, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Ds = this.plumeCursor % (ws / 3);
        this.plumeCursor++;
        let Ks = Ts[0];
        for (const Hs of Ts) {
          if (Ds < Hs.level) {
            Ks = Hs;
            break
          }
          Ds -= Hs.level
        }
        const {
          lo: ls,
          hi: Fs
        } = LF(Ks.box);
        if (function(ss, Qs, fs) {
            const Ts = Math.max(ss[0] - fs[0], 0, fs[0] - Qs[0]),
              ws = Math.max(ss[2] - fs[2], 0, fs[2] - Qs[2]);
            return Math.hypot(Ts, fs[1] - Qs[1], ws)
          }(ls, Fs, fs) < 6 && Math.random() > EA) return;
        const vs = [(ls[0] + Fs[0]) / 2, Fs[1] + .05, (ls[2] + Fs[2]) / 2],
          Us = [(Fs[0] - ls[0]) / 2 - .5, .05, (Fs[2] - ls[2]) / 2 - .5];
        this.steam ??= ss.createParticles(YA, {
          pos: vs,
          half: Us
        }), this.steam.moveTo(vs, Us), this.steam.emit(1)
      }
      updateHums(ss, Qs, fs, Ts) {
        const ws = new Map;
        for (const Ks of fs) "reactor" === Ks.kind && Ks.level > 0 && bA(Ks.box.ctrl, Ts) <= 576 && ws.set(`${Ds=Ks.box.ctrl,`${Ds[0]},${Ds[1]},${Ds[2]}`}:${Ks.level}`, Ks);
        var Ds;
        for (const [Ks, ls] of this.hums) ws.has(Ks) || (ls.stop(), this.hums.delete(Ks));
        for (const [Ks, ls] of ws) {
          if (this.hums.has(Ks)) continue;
          const {
            lo: fs,
            hi: Ts
          } = LF(ls.box), ws = [(fs[0] + Ts[0]) / 2, fs[1], (fs[2] + Ts[2]) / 2], Ds = ss.playSound(Qs, "rocketEngineLoop", .08 + .06 * ls.level, .55, {
            bs: ws,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Ds && this.hums.set(Ks, Ds)
        }
      }
    }

    function bA(ss, Qs) {
      return (ss[0] - Qs[0]) ** 2 + (ss[1] - Qs[1]) ** 2 + (ss[2] - Qs[2]) ** 2
    }
    class WA {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      uM(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const Ts = [ss.baf2BombAt[0], ss.baf2BombAt[1], ss.baf2BombAt[2]],
          ws = ss.baf2BombR;
        if (ss.baf2BombBoom) {
          const ss = Math.hypot(Qs[0] - Ts[0], Qs[1] - Ts[1], Qs[2] - Ts[2]);
          this.oU({
            fuse: null,
            blast: {
              at: Ts,
              r: ws,
              receivedAt: fs,
              distance: ss,
              flash: ss <= 3 * ws
            }
          })
        } else this.oU({
          ...this.snapshot,
          fuse: ss.baf2BombMs > 0 ? {
            at: Ts,
            r: ws,
            endsAt: fs + ss.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      oU(ss) {
        this.snapshot = ss;
        for (const Qs of this.listeners) Qs()
      }
    }
    const XA = (0, Ts.memo)((function(ss) {
      var Qs;
      let {
        store: fs
      } = ss;
      const {
        t: ws
      } = (0, dw.D)(), [Ds, Ks] = (0, Ts.useState)((() => fs.get())), [ls, Fs] = (0, Ts.useState)((() => performance.now()));
      (0, Ts.useEffect)((() => (Ks(fs.get()), fs.subscribe((() => {
        Ks(fs.get()), Fs(performance.now())
      })))), [fs]);
      const {
        fuse: vs,
        blast: Us
      } = Ds;
      (0, Ts.useEffect)((() => {
        if (!vs) return;
        const ss = setInterval((() => {
          Fs(performance.now())
        }), 250);
        return () => {
          clearInterval(ss)
        }
      }), [vs]);
      const [Hs, as] = (0, Ts.useState)(!1);
      (0, Ts.useEffect)((() => {
        if (null === Us || void 0 === Us || !Us.flash) return;
        as(!0);
        const ss = setTimeout((() => {
          as(!1)
        }), 2500);
        return () => {
          clearTimeout(ss)
        }
      }), [Us]);
      const Bs = vs ? function(ss, Qs) {
        return ss.endsAt <= Qs ? 0 : Math.ceil((ss.endsAt - Qs) / 1e3)
      }(vs, ls) : 0;
      return (0, GD.jsxs)(GD.Fragment, {
        children: [Bs > 0 && (0, GD.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: ws("buildAFactory2Game:bombCountdown", {
            amount: String(Bs),
            radius: String(null !== (Qs = null === vs || void 0 === vs ? void 0 : vs.r) && void 0 !== Qs ? Qs : 0)
          })
        }), Hs && (0, GD.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function RA(ss) {
      const Qs = Math.min(4, Math.max(1, ss / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * ss / 4)),
        capSpread: Math.min(5 * ss / 8, 24 * Qs),
        capThick: 6 * Qs,
        stemHalfWidth: 3 * Qs,
        puffScale: Qs
      }
    }
    class PA {
      constructor() {
        this.Vl = !1
      }
      hold(ss) {
        ss.getCameraFar() < 1e3 && (ss.setCameraFar(1e3), this.Vl = !0)
      }
      release(ss) {
        this.Vl && (this.Vl = !1, ss.setCameraFar(null))
      }
    }
    const oA = 1 / .6,
      SA = [.2, .1, .2],
      sM = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      QM = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Jl.g.Standard,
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
      fM = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Jl.g.Standard,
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
      TM = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Jl.g.Standard,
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
      wM = {
        texture: kA,
        gH: Math.ceil(120) + 4,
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
        blendMode: Jl.g.Add
      };
    class DM {
      constructor(ss) {
        this.store = ss, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new PA, this.timers = []
      }
      onAfterRender(ss, Qs) {
        const fs = performance.now(),
          Ts = 0 === this.lastMs ? 0 : Math.min(fs - this.lastMs, 250) / 1e3;
        this.lastMs = fs;
        const {
          fuse: ws,
          blast: Ds
        } = this.store.get();
        null !== Ds && Ds !== this.shownBlast && (this.shownBlast = Ds, this.startBlast(ss, Qs, Ds, fs));
        const Ks = ss.particlesEnabled();
        null !== ws && ws.endsAt > fs && Ks ? this.emitBeacon(ss, ws, Ts, fs) : this.beaconBudget = 0, null !== this.cloud && (fs - this.cloud.startMs > 33e3 ? this.disposeCloud(ss) : (this.far.hold(ss), Ks && this.emitCloud(ss, Ts, fs)))
      }
      dispose(ss) {
        var Qs;
        null === (Qs = this.beacon) || void 0 === Qs || Qs.dispose(), this.beacon = null, this.disposeCloud(ss);
        for (const fs of this.timers) clearTimeout(fs);
        this.timers.length = 0
      }
      emitBeacon(ss, Qs, fs, Ts) {
        const ws = Qs.endsAt - Ts < 5e3 ? 350 : 1e3,
          Ds = .5 + .5 * Math.sin(2 * Math.PI * Ts / ws);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Ds * fs, 4), this.beaconBudget < 1) return;
        const Ks = Math.floor(this.beaconBudget);
        this.beaconBudget -= Ks;
        const [ls, Fs, vs] = Qs.at, Us = [ls + .5, Fs + 1.1, vs + .5];
        this.beacon ??= ss.createParticles(wM, {
          pos: Us,
          half: SA
        }), this.beacon.moveTo(Us), this.beacon.emit(Ks)
      }
      startBlast(ss, Qs, fs, Ts) {
        var ws;
        null === (ws = this.beacon) || void 0 === ws || ws.dispose(), this.beacon = null, this.disposeCloud(ss);
        const Ds = (0, dl.isMobile)() ? .5 : 1;
        this.streams = [QM, fM, TM].map((ss => {
          const Qs = Math.round(ss.count * Ds);
          return {
            spec: ss,
            particles: null,
            rate: Qs / ((ss.toMs - ss.fromMs) / 1e3),
            budget: 0,
            left: Qs
          }
        })), this.cloud = {
          blast: fs,
          startMs: Ts
        };
        const Ks = Math.max(.25, 1 - fs.distance / (6 * fs.r)),
          ls = fs.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [fs, Ts, ws] of sM) lM(ss, Qs, fs, Ks * Ts, ws)
        }), ls))
      }
      emitCloud(ss, Qs, fs) {
        const {
          blast: Ts,
          startMs: ws
        } = this.cloud, Ds = fs - ws, [Ks, ls, Fs] = Ts.at, vs = RA(Ts.r);
        for (const Us of this.streams) {
          const {
            spec: fs
          } = Us;
          if (Us.left <= 0 || Ds < fs.fromMs) continue;
          Us.budget += Us.rate * Qs;
          const ws = Math.min(Math.floor(Us.budget), Us.left);
          if (ws < 1) continue;
          Us.budget -= ws, Us.left -= ws;
          const Hs = Us.particles ??= this.createStream(ss, fs, Ts);
          if (fs === QM) {
            const ss = vs.stemHalfWidth;
            Hs.moveTo([Ks, ls + 1, Fs], [ss, 1, ss])
          } else if (fs === fM) {
            const ss = vs.capSpread * Math.min(1, (Ds - fs.fromMs) / 3e3),
              Qs = Math.sqrt(Math.random()),
              Ts = 2 * Math.random() * Math.PI,
              ws = Math.cos(Ts) * Qs,
              Us = Math.sin(Ts) * Qs,
              as = Ks + ws * ss,
              Bs = Fs + Us * ss,
              Os = vs.capThick,
              As = ls + vs.capHeight + Os * (1 - Qs * Qs) * 2;
            Hs.setDirections([.7 * ws, .05, .7 * Us], [ws, .2, Us]), Hs.moveTo([as, As, Bs], [Os, Os, Os])
          } else {
            this.ringAngle += 2.39996;
            const ss = Math.cos(this.ringAngle),
              Qs = Math.sin(this.ringAngle);
            Hs.setDirections([ss, .05, Qs], [ss, .1, Qs]), Hs.moveTo([Ks + 2 * ss, ls + .5, Fs + 2 * Qs], [0, .5, 0])
          }
          Hs.emit(ws)
        }
      }
      createStream(ss, Qs, fs) {
        const {
          r: Ts
        } = fs, ws = Math.max(Qs.life[0], Ts / 25), Ds = Qs === TM ? [.9 * ws, ws] : Qs.life, Ks = RA(Ts), ls = Qs === TM ? 1 : Ks.puffScale, Fs = {
          texture: kA,
          gH: Qs.count + 4,
          minLifeTime: Ds[0] / oA,
          maxLifeTime: Ds[1] / oA,
          minSize: Qs.size[0] * ls,
          maxSize: Qs.size[1] * ls,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, Qs.gravity * oA * oA, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: Qs.from[0],
            maxColor: Qs.from[1]
          }, {
            timeFraction: .6,
            minColor: KM(Qs.from[0], Qs.to[0]),
            maxColor: KM(Qs.from[1], Qs.to[1])
          }, {
            timeFraction: 1,
            minColor: Qs.to[0],
            maxColor: Qs.to[1]
          }],
          blendMode: Qs.blend
        };
        if (Qs === QM) {
          const ss = Ks.capHeight / ((Ds[0] + Ds[1]) / 2);
          Fs.minEmitPower = .9 * ss * oA, Fs.maxEmitPower = 1.05 * ss * oA, Fs.dir1 = [-.1, 1, -.1], Fs.dir2 = [.1, 1, .1]
        } else Qs === fM ? (Fs.minEmitPower = 1.2, Fs.maxEmitPower = 2, Fs.dir1 = [-1, .05, -1], Fs.dir2 = [1, .2, 1]) : (Fs.minEmitPower = 39.583333333333336, Fs.maxEmitPower = 41.66666666666667, Fs.dir1 = [1, 0, 0], Fs.dir2 = [1, 0, 0]);
        return ss.createParticles(Fs, {
          pos: fs.at
        })
      }
      disposeCloud(ss) {
        for (const fs of this.streams) {
          var Qs;
          null === (Qs = fs.particles) || void 0 === Qs || Qs.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(ss)
      }
    }

    function KM(ss, Qs) {
      return [(ss[0] + Qs[0]) / 2, (ss[1] + Qs[1]) / 2, (ss[2] + Qs[2]) / 2, .75 * ss[3]]
    }

    function lM(ss, Qs, fs, Ts, ws) {
      try {
        ss.playSound(Qs, fs, Ts, ws)
      } catch (Ds) {
        console.error(Ds)
      }
    }
    const FM = {
        gH: 720,
        perS: 100
      },
      vM = {
        gH: 320,
        perS: 44
      };
    class UM {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(ss, Qs) {
        this.zone = {
          centre: [...ss.centre],
          r: ss.r,
          band: ss.band ? [ss.band[0], ss.band[1]] : void 0
        }, this.endsAt = Qs
      }
      stop() {
        this.zone = null
      }
      uM(ss, Qs) {
        const {
          baf2FalloutMs: fs,
          baf2FalloutAt: Ts,
          baf2FalloutR: ws,
          baf2FalloutY: Ds
        } = ss;
        fs > 0 && Ts && void 0 !== ws ? this.start({
          centre: Ts,
          r: ws,
          band: Ds
        }, Qs + fs) : this.stop()
      }
      perS(ss, Qs, fs) {
        const Ts = this.zone;
        if (!Ts) return 0;
        const ws = this.endsAt - ss;
        return ws <= 0 ? (this.zone = null, 0) : Ts.band && (Qs[1] < Ts.band[0] || Qs[1] > Ts.band[1]) || Math.hypot(Qs[0] - Ts.centre[0], Qs[2] - Ts.centre[2]) > Ts.r ? 0 : fs.perS * Math.min(1, ws / 5e3)
      }
    }
    const HM = [5, 7],
      aM = [24, 8, 24],
      BM = .5,
      OM = 1 / .6,
      AM = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class MM {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dl.isMobile)();
        this.state = new UM, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(ss) {
          return ss ? vM : FM
        }(ss)
      }
      startFallout(ss, Qs) {
        this.state.start(ss, Qs)
      }
      stopFallout() {
        this.state.stop()
      }
      uM(ss) {
        this.state.uM(ss, performance.now())
      }
      onAfterRender(ss, Qs) {
        var fs;
        const Ts = performance.now(),
          ws = 0 === this.lastMs ? 0 : Math.min(Ts - this.lastMs, 250) / 1e3;
        this.lastMs = Ts;
        const Ds = this.state.perS(Ts, Qs, this.tier);
        if (Ds <= 0 || !ss.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Ds * ws, Ds / 4);
        const Ks = Math.floor(this.budget);
        if (Ks < 1) return;
        this.budget -= Ks;
        const ls = this.at;
        ls[0] = Qs[0], ls[1] = Qs[1] + 12, ls[2] = Qs[2];
        const Fs = null !== (fs = this.systems) && void 0 !== fs ? fs : this.create(ss, ls),
          vs = this.amounts;
        vs[0] = 0, vs[1] = 0;
        for (let Us = 0; Us < Ks; Us++) vs[Math.random() < .3 ? 1 : 0]++;
        for (let Us = 0; Us < Fs.length; Us++) vs[Us] > 0 && (Fs[Us].moveTo(ls, aM), Fs[Us].emit(vs[Us]))
      }
      dispose() {
        for (const Qs of null !== (ss = this.systems) && void 0 !== ss ? ss : []) {
          var ss;
          Qs.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(ss, Qs) {
        return this.systems = AM.map((fs => {
          let {
            rgba: [Ts, ws, Ds, Ks],
            share: ls
          } = fs;
          const Fs = {
            texture: "square_particle",
            gH: Math.ceil(this.tier.gH * ls),
            minLifeTime: HM[0] / OM,
            maxLifeTime: HM[1] / OM,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [BM, -1, BM],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Ts, ws, Ds, 0]
            }, {
              timeFraction: .15,
              minColor: [Ts, ws, Ds, Ks]
            }, {
              timeFraction: .8,
              minColor: [Ts, ws, Ds, Ks]
            }, {
              timeFraction: 1,
              minColor: [Ts, ws, Ds, 0]
            }],
            blendMode: Jl.g.Standard
          };
          return ss.createParticles(Fs, {
            pos: Qs,
            half: aM
          })
        })), this.systems
      }
    }
    const yM = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function eM(ss) {
      const Qs = /\|rot(\d)/.exec(ss);
      return yM[Qs ? Number(Qs[1]) : 1]
    }
    var nM = fs(636),
      NM = fs(40483);
    const cM = new Set(nM.l);

    function GM(ss) {
      if (-2 !== ss.count) return null;
      const Qs = gs(ss.item);
      return null !== Qs && cM.has(Qs) ? Qs : null
    }

    function jM(ss) {
      const {
        width: Qs,
        height: fs
      } = (0, NM.b)(ss).hitBoxDimensions;
      return .55 / Math.max(Qs, fs)
    }

    function CM(ss, Qs, fs) {
      if (!fs) return !1;
      const Ts = ss[0] + .5 - Qs[0],
        ws = ss[1] + .5 - Qs[1],
        Ds = ss[2] + .5 - Qs[2];
      return Ts * Ts + ws * ws + Ds * Ds <= 576
    }

    function kM(ss, Qs) {
      return Math.atan2(ss[0], ss[2]) + Math.PI + Qs
    }

    function hM(ss, Qs) {
      const fs = 2 * Math.PI;
      return (ss + fs * Qs / 1e4) % fs
    }
    class ZM {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = ss, this.now = Qs, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = ss.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(ss, Qs) {
        if (0 === this.farms.size) return;
        const fs = this.now(),
          Ts = Number.isNaN(this.frameMs) ? 0 : Math.min(fs - this.frameMs, 100);
        this.frameMs = fs, fs - this.checkedMs >= 1e3 && (this.checkedMs = fs, this.check(ss, Qs));
        for (const ws of this.farms.values()) ws.shown && ws.running && null !== ws.model && Ts > 0 && (ws.spin = hM(ws.spin, Ts), ws.model.setPose(ws.feet, kM(ws.front, ws.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const ss of this.farms.values()) this.drop(ss);
        this.farms.clear()
      }
      sync() {
        const ss = new Set;
        for (const Qs of this.labels.list()) {
          const fs = GM(Qs);
          if (null === fs) continue;
          ss.add(Qs.key);
          const Ts = this.farms.get(Qs.key);
          if ((null === Ts || void 0 === Ts ? void 0 : Ts.mob) === fs) continue;
          Ts && this.drop(Ts);
          const [ws, Ds, Ks] = Qs.pos;
          this.farms.set(Qs.key, {
            pos: Qs.pos,
            feet: [ws + .5, Ds + 1, Ks + .5],
            mob: fs,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [Qs, fs] of this.farms) ss.has(Qs) || (this.drop(fs), this.farms.delete(Qs));
        this.checkedMs = -1 / 0
      }
      check(ss, Qs) {
        for (const fs of this.farms.values()) {
          const [Ts, ws, Ds] = fs.pos, Ks = tO(ss, fs.pos);
          null !== Ks && uf(Ks) === xs && CM(fs.pos, Qs, "Air" === tO(ss, [Ts, ws + 1, Ds])) ? (fs.running = Ks.endsWith("|Running"), fs.front = eM(Ks), null === fs.model && (fs.model = ss.createMobModel(fs.mob, jM(fs.mob)), null === fs.model) || (fs.model.setPose(fs.feet, kM(fs.front, fs.spin)), fs.shown || (fs.model.setVisible(!0), fs.shown = !0))) : (fs.shown && null !== fs.model && fs.model.setVisible(!1), fs.shown = !1)
        }
      }
      drop(ss) {
        var Qs;
        null === (Qs = ss.model) || void 0 === Qs || Qs.dispose(), ss.model = null, ss.shown = !1
      }
    }
    class LM {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(ss) {
        var Qs;
        this.island = ss.baf2ColIsland, this.islandSite = (Qs = ss.baf2ColSite) && 8 === Qs.length ? {
          spawnXZ: [Qs[0], Qs[1]],
          coreXZ: [Qs[2], Qs[3]],
          minXZ: [Qs[4], Qs[5]],
          maxXZ: [Qs[6], Qs[7]]
        } : null, this.views = ss.baf2ColList.map((ss => ({
          entry: Fw(ss)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(ss) {
        this.status = ss, this.emit()
      }
      onOpen(ss) {
        this.openHeld = ss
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
        return this.views.map((ss => ss.entry))
      }
      entryAtRoot(ss) {
        var Qs;
        return null === (Qs = this.views.find((Qs => {
          let {
            entry: fs
          } = Qs;
          return fs.focus[0] === ss[0] && fs.focus[1] === ss[1] + 1 && fs.focus[2] === ss[2]
        }))) || void 0 === Qs ? void 0 : Qs.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(ss, Qs) {
        return pF(this.entries(), ss, Qs)
      }
      lookSource() {
        return {
          handles: ss => MT(ss) >= 0 || yT(ss),
          line: (ss, Qs) => this.lookLine(ss, Qs),
          version: () => this.beamsVersion
        }
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const ss of this.listeners) ss()
      }
    }
    const dM = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((ss => ss / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((ss => [ss, ss + 1, ss + 2, ss, ss + 2, ss + 3]))
    };

    function tM(ss, Qs, fs, Ts, ws, Ds, Ks) {
      let ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const Fs = Math.cos(ls),
        vs = Math.sin(ls),
        Us = ss.positions.length / 3,
        {
          positions: Hs,
          indices: as
        } = dM;
      for (let Bs = 0; Bs < Hs.length; Bs += 3) {
        const ls = Hs[Bs] * ws,
          Us = Hs[Bs + 2] * Ks;
        ss.positions.push(Qs + ls * Fs + Us * vs, fs + Hs[Bs + 1] * Ds, Ts - ls * vs + Us * Fs)
      }
      for (const Bs of as) ss.indices.push(Us + Bs)
    }

    function JM(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return Qs < 1 ? {
        rgb: ss,
        alpha: Qs
      } : {
        rgb: ss,
        alpha: 1,
        opaque: !0
      }
    }
    class rM {
      constructor(ss, Qs) {
        this.style = ss, this.perSource = Qs, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(ss) {
        this.sources = ss, 0 === ss.length && (this.budget = 0)
      }
      kH(ss, Qs, fs) {
        const Ts = this.sources.length;
        if (0 !== Ts) {
          var ws, Ds;
          this.budget = Math.min(this.budget + (ws = Ts, Ds = this.perSource, Math.min(ws * Ds, PF) * Qs), 2);
          for (let Qs = 0; Qs < Ts && this.budget >= 1; Qs++) {
            const Qs = this.sources[this.cursor % Ts];
            this.cursor = (this.cursor + 1) % Ts;
            if (!(Math.max(Math.abs(Qs.x - fs[0]), Math.abs(Qs.y - fs[1]), Math.abs(Qs.z - fs[2])) > 32)) return this.puff(ss, Qs), void this.budget--
          }
        }
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.dispose(), this.particles = null, this.sources = []
      }
      puff(ss, Qs) {
        let {
          x: fs,
          y: Ts,
          z: ws,
          h: Ds,
          faces: Ks
        } = Qs;
        const ls = function(ss, Qs, fs, Ts, ws) {
            const [Ds, Ks, ls] = ws[Math.floor(Math.random() * ws.length)], Fs = .04, vs = (ss, Qs, fs) => ss > 0 ? Qs + fs + Fs : ss < 0 ? Qs - Fs : Qs + .1, Us = (ss, Qs, fs) => ss > 0 ? Qs + fs + Fs : ss < 0 ? Qs - Fs : Qs + fs - .1, Hs = [vs(Ds, ss, 1), vs(Ks, Qs, Ts), vs(ls, fs, 1)], as = [Us(Ds, ss, 1), Us(Ks, Qs, Ts), Us(ls, fs, 1)];
            return {
              pos: [(Hs[0] + as[0]) / 2, (Hs[1] + as[1]) / 2, (Hs[2] + as[2]) / 2],
              half: [(as[0] - Hs[0]) / 2, (as[1] - Hs[1]) / 2, (as[2] - Hs[2]) / 2],
              out: [Ds, Ks, ls]
            }
          }(fs, Ts, ws, Ds, Ks),
          {
            style: Fs
          } = this,
          vs = this.particles ??= ss.createParticles(ZA(Fs, Math.ceil(Fs.count * PF * Fs.life[1]) + 4), ls);
        vs.moveTo(ls.pos, ls.half);
        const [Us, Hs, as] = ls.out, Bs = Fs.spread;
        vs.setDirections([Us - Bs, .6 + Hs, as - Bs], [Us + Bs, 1 + Hs, as + Bs]), vs.emit(Fs.count)
      }
    }
    const uM = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class IM {
      constructor() {
        this.green = new rM(SF.green, XF), this.pink = new rM(SF.pink, RF), this.colliders = [], this.lastMs = 0
      }
      setSources(ss) {
        this.colliders = ss;
        const Qs = [],
          fs = [];
        for (const Ts of ss) {
          const [ss, ws, Ds] = Ts.focus;
          Qs.push({
            x: ss,
            y: ws - 1,
            z: Ds,
            h: 2,
            faces: uM
          });
          for (let Qs = 0; Qs < 4; Qs++) {
            if (!Ts.live[Qs]) continue;
            const [ss, ws, Ds] = NT(Ts.focus, Qs, UT.LASER_D), [Ks, , ls] = nT[Qs], Fs = uM.filter((ss => ss[0] !== Ks || ss[2] !== ls || 0 !== ss[1]));
            fs.push({
              x: ss,
              y: ws,
              z: Ds,
              h: 1,
              faces: Fs
            })
          }
        }
        this.green.setSources(Qs), this.pink.setSources(fs)
      }
      onAfterRender(ss) {
        const Qs = performance.now(),
          fs = 0 === this.lastMs ? 0 : Math.min(Qs - this.lastMs, 250) / 1e3;
        if (this.lastMs = Qs, 0 === this.colliders.length || !ss.particlesEnabled()) return;
        const Ts = ss.getCameraPosition();
        this.green.kH(ss, fs, Ts), this.pink.kH(ss, fs, Ts)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const pM = 1.04,
      xM = JM([1, 120 / 255, 220 / 255]),
      qM = JM([1, .25, .25], .35);
    class mM {
      constructor(ss) {
        this.store = ss, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new IM
      }
      onAfterRender(ss) {
        this.store.version() !== this.builtVersion && this.rebuild(ss);
        const Qs = performance.now();
        for (const fs of this.beams) {
          const Ts = 1 + .35 * Math.sin(Qs / 700 * Math.PI * 2 + fs.phase);
          ss.setGameMesh(fs.mesh, {
            scale: [fs.alongX ? 1 : Ts, Ts, fs.alongX ? Ts : 1]
          })
        }
        this.glow.onAfterRender(ss)
      }
      dispose(ss) {
        this.clear(ss), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(ss) {
        this.clear(ss), this.builtVersion = this.store.version();
        const Qs = [];
        for (const {
            entry: fs
          }
          of this.store.colliders()) fs.on && fs.live.some(Boolean) && (this.addBeams(ss, fs), Qs.push(fs)), fs.blockers.length > 0 && this.addMarkers(ss, fs);
        this.glow.setSources(Qs)
      }
      addBeams(ss, Qs) {
        const [fs, Ts, ws] = Qs.focus, Ds = WF - .25, Ks = (.25 + WF) / 2;
        for (let ls = 0; ls < 4; ls++) {
          if (!Qs.live[ls]) continue;
          const [Fs, , vs] = nT[ls], Us = 0 !== Fs, Hs = {
            positions: [],
            indices: []
          };
          tM(Hs, 0, 0, 0, Us ? Ds : .2, .2, Us ? .2 : Ds);
          const as = [fs + .5 + Fs * Ks, Ts + .5, ws + .5 + vs * Ks],
            Bs = ss.createGameMesh(Hs, xM, as);
          this.meshes.push(Bs), this.beams.push({
            mesh: Bs,
            alongX: Us,
            phase: ls * Math.PI / 2
          })
        }
      }
      addMarkers(ss, Qs) {
        const fs = Qs.blockers[0],
          Ts = {
            positions: [],
            indices: []
          };
        for (const [ws, Ds, Ks] of Qs.blockers) tM(Ts, ws - fs[0] + .5, Ds - fs[1] + .5, Ks - fs[2] + .5, pM, pM, pM);
        this.meshes.push(ss.createGameMesh(Ts, qM, fs))
      }
      clear(ss) {
        for (const Qs of this.meshes) ss.disposeGameMesh(Qs);
        this.meshes = [], this.beams = []
      }
    }
    const iM = [.56, .83, 1],
      VM = [1, .73, .08],
      EM = [1, .25, .25],
      zM = [.85, .85, .85],
      YM = [.3, .45, .6];

    function gM(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Ks = ws / 2,
        ls = ws + Ds;
      for (const Fs of [-Ks, Ks])
        for (const ws of [-Ks, Ks]) tM(ss, Qs, fs + Fs, Ts + ws, ls, Ds, Ds), tM(ss, Qs + Fs, fs, Ts + ws, Ds, ls, Ds), tM(ss, Qs + Fs, fs + ws, Ts, Ds, Ds, ls)
    }

    function bM(ss) {
      return Qs => ss.isBlockInLoadedChunk(Qs[0], Qs[1], Qs[2]) && 0 === ss.getBlockId(Qs[0], Qs[1], Qs[2])
    }

    function WM(ss) {
      return ss.map((ss => {
        let {
          free: Qs,
          blocked: fs,
          gaps: Ts,
          supports: ws
        } = ss;
        return `${Qs.join(";")}|${fs.join(";")}|${Ts.join(";")}|${ws.join(";")}`
      })).join("/")
    }

    function XM(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Ds = Qs[0],
        Ks = {
          positions: [],
          indices: []
        };
      for (const [ls, Fs, vs] of Qs) gM(Ks, ls - Ds[0] + .5, Fs - Ds[1] + .5, vs - Ds[2] + .5, Ts, ws);
      return ss.createGameMesh(Ks, fs, Ds)
    }
    class RM {
      constructor(ss) {
        this.store = ss, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ss, Qs, fs) {
        var Ts;
        const ws = null === (Ts = ss.WTs(Qs)) || void 0 === Ts ? void 0 : Ts.name;
        if (ws !== aT && ws !== HT) return void("" !== this.shownKey && this.show(ss, "", []));
        const Ds = performance.now();
        if (Ds - this.lastCheckMs >= 200 && (this.lastCheckMs = Ds, ws === aT ? this.check(ss, fs) : this.preview(ss, fs)), this.pulses.length > 0) {
          const Qs = 1 + .12 * Math.sin(Ds / 1e3 * 1.25 * Math.PI * 2),
            fs = [Qs, Qs, Qs];
          for (const Ts of this.pulses) ss.setGameMesh(Ts, {
            scale: fs
          })
        }
      }
      dispose(ss) {
        this.clear(ss), this.shownKey = ""
      }
      check(ss, Qs) {
        const fs = bM(ss),
          Ts = [];
        for (const {
            entry: Ds
          }
          of this.store.colliders()) {
          Ds.focus.every(((ss, fs) => Math.abs(ss + .5 - Qs[fs]) <= UT.GHOST_REACH)) && Ts.push(bF(Ds, fs))
        }
        const ws = WM(Ts);
        ws !== this.shownKey && this.show(ss, ws, Ts)
      }
      preview(ss, Qs) {
        const fs = ss.getTargetedBlock(),
          Ts = fs ? [fs.wM[0], fs.wM[1], fs.wM[2]] : null,
          ws = null !== Ts && Ts.every(((ss, fs) => Math.abs(ss + .5 - Qs[fs]) <= 8)),
          Ds = this.store.site(),
          Ks = ws && Ds ? function(ss, Qs, fs) {
            const Ts = eT(ss);
            if (!Ts.every(Qs)) return null;
            const ws = jT(ss, fs);
            return {
              column: Ts,
              spots: bF({
                focus: Ts[1],
                lasers: [!1, !1, !1, !1],
                open: ws,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, Qs),
              fits: ws.filter(Boolean).length >= UT.MIN_SPOTS
            }
          }(Ts, bM(ss), Ds) : null,
          ls = Ks ? [Ks.spots] : [],
          Fs = Ks ? `preview ${Ts.join(",")}|${Ks.fits}|${WM(ls)}` : "";
        var vs, Us;
        Fs !== this.shownKey && this.show(ss, Fs, ls, null !== (vs = null === Ks || void 0 === Ks ? void 0 : Ks.column) && void 0 !== vs ? vs : [], null === (Us = null === Ks || void 0 === Ks ? void 0 : Ks.fits) || void 0 === Us || Us)
      }
      show(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          ws = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(ss), this.shownKey = Qs, Ts.length > 0 && this.meshes.push(XM(ss, Ts, JM(ws ? zM : EM)));
        for (const {
            free: Ds,
            blocked: Ks,
            gaps: ls,
            supports: Fs
          }
          of fs) {
          for (const [Qs, fs, Ts] of Ds) {
            const ws = {
              positions: [],
              indices: []
            };
            gM(ws, 0, 0, 0);
            const Ds = ss.createGameMesh(ws, JM(iM), [Qs + .5, fs + .5, Ts + .5]);
            this.meshes.push(Ds), this.pulses.push(Ds)
          }
          Ks.length > 0 && this.meshes.push(XM(ss, Ks, JM(VM))), ls.length > 0 && this.meshes.push(XM(ss, ls, JM(EM), 1.06, .07)), Fs.length > 0 && this.meshes.push(XM(ss, Fs, JM(YM)))
        }
      }
      clear(ss) {
        for (const Qs of this.meshes) ss.disposeGameMesh(Qs);
        this.meshes = [], this.pulses = []
      }
    }
    class PM {
      constructor() {
        this.stored = new Map, this.Vl = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(ss) {
        if (!ss.baf2TermOpen) return !1;
        ss.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [Qs, fs] of ss.baf2TermItems) fs > 0 ? this.stored.set(Qs, fs) : this.stored.delete(Qs);
        if (ss.baf2TermHeld && (this.Vl = new Map(ss.baf2TermHeld)), this.pending = this.pending.filter((Qs => Qs.seq > ss.baf2TermAcked)), this.silos = ss.baf2TermSilos, this.readOnly = ss.baf2TermReadOnly, this.pocket = !0 === ss.baf2TermPocket, ss.baf2TermReset) this.resort();
        else {
          const ss = new Set(this.order);
          for (const Qs of this.stored.keys()) ss.has(Qs) || this.order.push(Qs)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((ss, Qs) => this.amount(Qs) - this.amount(ss) || ss.localeCompare(Qs))), this.changed()
      }
      take(ss, Qs) {
        const fs = vQ(ss, this.amount(Qs));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Qs,
          amount: fs,
          put: !1
        }), this.recents = [Qs, ...this.recents.filter((ss => ss !== Qs))].slice(0, 6), this.changed(), wQ(this.seq, ss, Qs)
      }
      put(ss, Qs) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Qs,
          amount: vQ(ss, this.heldAmount(Qs)),
          put: !0
        }), this.changed(), DQ(this.seq, ss, Qs)
      }
      putAll() {
        this.seq++;
        for (const ss of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: ss,
          amount: this.heldAmount(ss),
          put: !0
        });
        return this.changed(), KQ(this.seq)
      }
      amount(ss) {
        var Qs;
        let fs = null !== (Qs = this.stored.get(ss)) && void 0 !== Qs ? Qs : 0;
        for (const Ts of this.pending) Ts.item === ss && (fs += Ts.put ? Ts.amount : -Ts.amount);
        return Math.max(0, fs)
      }
      heldAmount(ss) {
        var Qs;
        let fs = null !== (Qs = this.Vl.get(ss)) && void 0 !== Qs ? Qs : 0;
        for (const Ts of this.pending) Ts.put && Ts.item === ss && (fs -= Ts.amount);
        return Math.max(0, fs)
      }
      heldItems() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((Qs => Qs === ss || this.heldAmount(Qs) > 0))
      }
      items() {
        return this.order.filter((ss => this.amount(ss) > 0))
      }
      recent() {
        return this.recents.filter((ss => this.amount(ss) > 0))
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
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      changed() {
        this.version++;
        for (const ss of this.listeners) ss()
      }
    }
    var oM = fs(40427);
    const SM = {
      isBlock: ss => void 0 !== rs.i[ss],
      harvestType: ss => {
        var Qs;
        return null === (Qs = rs.i[ss]) || void 0 === Qs ? void 0 : Qs.harvestType
      },
      harvestLevel: ss => {
        var Qs;
        return null === (Qs = rs.i[ss]) || void 0 === Qs ? void 0 : Qs.harvestLevel
      },
      dropsNothing: ss => {
        var Qs;
        return null === (null === (Qs = rs.i[ss]) || void 0 === Qs ? void 0 : Qs.drops)
      },
      displayName: ss => {
        var Qs;
        return null === (Qs = RK.n[ss]) || void 0 === Qs ? void 0 : Qs.displayName
      },
      description: ss => {
        var Qs;
        return null === (Qs = RK.n[ss]) || void 0 === Qs ? void 0 : Qs.description
      },
      harvests: ss => {
        var Qs;
        return null === (Qs = RK.n[ss]) || void 0 === Qs ? void 0 : Qs.harvests
      },
      level: ss => {
        var Qs;
        return null === (Qs = RK.n[ss]) || void 0 === Qs ? void 0 : Qs.level
      }
    };

    function sy(ss, Qs, fs) {
      return function(ss, Qs, fs, Ts) {
        var ws, Ds;
        const Ks = Qs.split("|")[0],
          ls = ss.isBlock(Qs) ? Qs : ss.isBlock(Ks) ? Ks : null;
        if (null === ls || "rock" !== ss.harvestType(ls) || ss.dropsNothing(ls) && !iT.has(Ks)) return null;
        const Fs = fs && "rock" === ss.harvests(fs) ? null !== (ws = ss.level(fs)) && void 0 !== ws ? ws : 0 : null,
          vs = null !== (Ds = null !== Ts && void 0 !== Ts ? Ts : ss.harvestLevel(ls)) && void 0 !== Ds ? Ds : 0;
        return (null !== Fs ? vs <= Fs : 0 === ss.harvestLevel(ls)) ? null : tT(ss, vs)
      }(SM, ss, Qs, fs)
    }

    function Qy(ss, Qs) {
      return function(ss, Qs, fs) {
        if (Qs === dT[0]) return [(0, ps.he)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, ps.J.whiteUiText)];
        const Ts = fs.split("|")[0],
          ws = ss.isBlock(Ts) ? ss.displayName(Ts) : void 0,
          Ds = "string" === typeof ws ? ws : ws && "translationKey" in ws ? `$t(${ws.translationKey})` : Ts;
        return [(0, ps.he)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Ds
          }
        }, ps.J.whiteUiText), (0, ps.he)({
          translationKey: `item:${(0,ps.Ee)(Qs)}`
        }, ps.J.yellowUiText)]
      }(SM, ss, Qs)
    }
    const fy = "buildAFactory2Game:";
    const Ty = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function wy(ss) {
      return ss.endsWith(" Ore")
    }
    const Dy = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      Ky = [],
      ly = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: Dy,
        plan: null,
        atomic: Ky
      },
      Fy = "buildAFactory2Game:",
      vy = new Set(["Splitter", "Sorting Gate"]),
      Uy = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class Hy {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = ss, this.planAt = Qs, this.tierOf = fs, this.hl = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.Vl = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = ly, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(ss, Qs, fs) {
        var Ts, ws, Ds;
        let Ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const ls = null !== (Ts = null === (ws = ss.WTs(Qs)) || void 0 === ws ? void 0 : ws.name) && void 0 !== Ts ? Ts : null,
          Fs = ss.isPlayerCrouching(Qs),
          vs = 0 === fs ? null : this.resolve(ss, fs),
          Us = null !== vs && null !== Ks && vy.has(vs.rootName) && function(ss, Qs) {
            return Uy.some((fs => {
              let [Ts, ws] = fs;
              const Ds = ss.getBlockId(Qs[0] + Ts, Qs[1], Qs[2] + ws);
              return 0 !== Ds && "Express Belt" === ss.getMetaInfo(Ds).rootName
            }))
          }(ss, Ks),
          Hs = this.updatePlan(0 === fs ? null : Ks),
          as = this.tierOf(),
          Bs = null === Ks ? null : (0, oM.i)(fs),
          Os = null !== Bs && null !== Ks && (0, oM.l)(function(ss) {
            return (Qs, fs, Ts) => ss.getBlockId(Qs, fs, Ts)
          }(ss), Ks[0], Ks[1], Ks[2], Bs),
          As = this.readAfloat(ss, fs, Ks);
        if (fs === this.hl && Os === this.missesMaker && As === this.afloat && ls === this.Vl && Fs === this.crouching && Us === this.express && as === this.tier && !Hs && (!this.targetsLive || !this.liveMoved(Ks))) return;
        this.hl = fs, this.missesMaker = Os, this.afloat = As, this.Vl = ls, this.crouching = Fs, this.express = Us;
        const Ms = Us && vs ? function(ss) {
          if (null === ss.info) return null;
          return ss.express ??= {
            ...ss.info,
            detail: `${Fy}lookKeepsUpExpress`,
            detailItem: null
          }, ss.express
        }(vs) : null !== vs && Os && null !== Bs ? this.besideMaker(vs, fs, Bs) : null !== vs && As ? this.hanging(vs) : null !== (Ds = null === vs || void 0 === vs ? void 0 : vs.info) && void 0 !== Ds ? Ds : null;
        this.tier = as;
        const ys = vs && Ms ? function(ss, Qs) {
          var fs, Ts;
          const ws = rs.i[ss];
          if (!ss.endsWith(" Ore") || "rock" !== (null === ws || void 0 === ws ? void 0 : ws.harvestType) || 0 === ws.harvestLevel) return null;
          const Ds = null !== (fs = ws.harvestLevel) && void 0 !== fs ? fs : 0,
            Ks = Qs ? RK.n[Qs] : void 0;
          if ("rock" === (null === Ks || void 0 === Ks ? void 0 : Ks.harvests) && (null !== (Ts = Ks.level) && void 0 !== Ts ? Ts : 0) >= Ds) return null;
          const ls = (Fs = Ds, tT(SM, Fs));
          var Fs;
          if (null === ls) return null;
          const vs = (0, TD.c)(ls),
            Us = /^[AEIOU]/.test(ls) ? "An" : "";
          if ("rock" === (null === Ks || void 0 === Ks ? void 0 : Ks.harvests) && Qs) return {
            key: `${Fy}lookToolTooWeak${Us}`,
            Vl: (0, TD.c)(Qs),
            needed: vs
          };
          return {
            key: ls === dT[0] ? `${Fy}lookNeedAnyPickaxe` : `${Fy}lookNeedPickaxe${Us}`,
            Vl: null,
            needed: vs
          }
        }(vs.rootName, ls) : null;
        this.targetsLive = !0 === (null === vs || void 0 === vs ? void 0 : vs.live) && null !== Ks;
        let es = null;
        this.targetsLive && vs && Ks && this.live && (this.livePos[0] = Ks[0], this.livePos[1] = Ks[1], this.livePos[2] = Ks[2], this.liveVersion = this.live.version(), es = this.live.line(vs.rootName, Ks));
        const ns = null === Ms ? Dy : function(ss, Qs, fs) {
            const Ts = function(ss, Qs, fs) {
              const Ts = pf(ss);
              if (null === Ts) return null;
              const ws = `${fy}lookPortMode_${Ts}`,
                Ds = zT(Qs);
              if (Ds && fs) return {
                mode: null,
                detail: ws,
                next: `${fy}lookWrenchPickUp`,
                nextState: null
              };
              const Ks = xf(ss),
                ls = null === Ks ? null : pf(Ks);
              return null === ls ? {
                mode: null,
                detail: ws,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: ws,
                next: Ds ? `${fy}lookWrenchNext` : `${fy}lookPortWrench`,
                nextState: `${fy}lookPortState_${ls}`
              }
            }(ss, Qs, fs);
            if (null !== Ts) return Ts;
            const ws = ww(ss, Qs, fs);
            return null === ws.mode && null === ws.next ? Dy : ws
          }(ss.blockIdToBlockName(fs), ls, Fs),
          Ns = this.plan,
          cs = vs && Ms ? this.rowsOf(vs.rootName, as) : Ky,
          Gs = this.snapshot;
        if (!(null === Ms ? !Gs.visible : Gs.visible && Ms === Gs.info && (Cs = ys, ks = Gs.tool, Cs === ks || null !== Cs && null !== ks && Cs.key === ks.key && Cs.Vl === ks.Vl && Cs.needed === ks.needed) && function(ss, Qs) {
            return ss === Qs || null !== ss && null !== Qs && ss.key === Qs.key && JSON.stringify([ss.params, ss.keys]) === JSON.stringify([Qs.params, Qs.keys])
          }(es, Gs.live) && function(ss, Qs) {
            return ss.mode === Qs.mode && ss.detail === Qs.detail && ss.next === Qs.next && ss.nextState === Qs.nextState
          }(ns, Gs.wrench) && EO(Ns, Gs.plan) && cs === Gs.atomic)) {
          var Cs, ks;
          this.snapshot = null === Ms ? {
            ...Gs,
            visible: !1
          } : {
            info: Ms,
            visible: !0,
            tool: ys,
            live: es,
            wrench: ns,
            plan: Ns,
            atomic: cs
          };
          for (const ss of this.listeners) ss()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = ly, this.hl = 0, this.Vl = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(ss, Qs, fs) {
        if (null === fs || 0 === Qs || !ls() || !wy(this.resolve(ss, Qs).rootName)) return !1;
        const Ts = `${fs[0]},${fs[1]},${fs[2]},${Qs}`,
          ws = performance.now();
        return Ts === this.afloatKey && ws - this.afloatAt < ay ? this.afloat : (this.afloatKey = Ts, this.afloatAt = ws, function(ss, Qs) {
          for (const [fs, Ts, ws] of Ty) {
            const Ds = Qs(ss[0] + fs, ss[1] + Ts, ss[2] + ws);
            if (void 0 === Ds || null !== Ds && !wy(Ds)) return !1
          }
          return !0
        }(fs, ((Qs, fs, Ts) => function(ss, Qs, fs, Ts) {
          if (!ss.isBlockInLoadedChunk(Qs, fs, Ts)) return;
          const ws = ss.getBlockId(Qs, fs, Ts);
          return 0 === ws ? null : ss.getMetaInfo(ws).rootName
        }(ss, Qs, fs, Ts))))
      }
      liveMoved(ss) {
        var Qs;
        const {
          livePos: fs
        } = this;
        return null === ss || ss[0] !== fs[0] || ss[1] !== fs[1] || ss[2] !== fs[2] || (null === (Qs = this.live) || void 0 === Qs ? void 0 : Qs.version()) !== this.liveVersion
      }
      updatePlan(ss) {
        const Qs = null === ss ? "" : ss.join(","),
          fs = performance.now();
        if (Qs === this.planPos && fs - this.planMs < 250) return !1;
        this.planPos = Qs, this.planMs = fs;
        const Ts = null === ss ? null : this.planAt([ss[0], ss[1], ss[2]]),
          ws = !EO(Ts, this.plan);
        return this.plan = Ts, ws
      }
      besideMaker(ss, Qs, fs) {
        let {
          info: Ts
        } = ss;
        if (null === Ts) return null;
        let ws = this.besideMakerById.get(Qs);
        if (void 0 === ws) {
          const ss = "cryo" === fs ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          ws = {
            ...Ts,
            detail: `${Fy}${ss}`,
            detailItem: null
          }, this.besideMakerById.set(Qs, ws)
        }
        return ws
      }
      hanging(ss) {
        let {
          info: Qs,
          rootName: fs
        } = ss;
        if (null === Qs) return null;
        let Ts = this.afloatByRoot.get(fs);
        return void 0 === Ts && (Ts = {
          ...Qs,
          detail: `${Fy}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(fs, Ts)), Ts
      }
      rowsOf(ss, Qs) {
        if (null === Qs) return Ky;
        const fs = `${ss}|${Qs}`;
        let Ts = this.rowsByKey.get(fs);
        if (void 0 === Ts) {
          const ws = function(ss, Qs) {
            var fs;
            if (!(ss in pQ)) return [];
            const Ts = null !== (fs = xQ[ss]) && void 0 !== fs ? fs : [],
              ws = new Map;
            for (const Ks of mD(ss, Qs))
              if ((Ts.includes(Ks) || qD(Ks.output) && pD(Ks.output) > os(ss)) && pD(Ks.output) <= Qs) {
                var Ds;
                const ss = null !== (Ds = ws.get(Ks.output)) && void 0 !== Ds ? Ds : [];
                ss.push(Ks.input), ws.set(Ks.output, ss)
              } return VD([...ws], (ss => {
              let [Qs] = ss;
              return -pD(Qs)
            })).map((ss => {
              let [Qs, fs] = ss;
              return {
                output: Qs,
                inputs: fs
              }
            }))
          }(ss, Qs);
          Ts = ws.length > 0 ? ws : Ky, this.rowsByKey.set(fs, Ts)
        }
        return Ts
      }
      resolve(ss, Qs) {
        const {
          rootId: fs,
          rootName: Ts
        } = ss.getMetaInfo(Qs), ws = (0, Mf.k)(Ts) ? Qs : fs;
        let Ds = this.byRootId.get(ws);
        const Ks = ls();
        if (void 0 === Ds || Ds.nuclear !== Ks) {
          var Fs;
          const fs = function(ss) {
            return qT(SM, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss)
          }(Ts, ss.blockIdToBlockName(Qs));
          Ds = {
            info: fs,
            rootName: Ts,
            live: null !== fs && !0 === (null === (Fs = this.live) || void 0 === Fs ? void 0 : Fs.handles(Ts)),
            nuclear: Ks
          }, this.byRootId.set(ws, Ds)
        }
        return Ds
      }
    }
    const ay = 500;
    const By = (0, Ts.memo)((function(ss) {
      var Qs, fs;
      let {
        store: ws
      } = ss;
      const {
        t: Ds
      } = (0, dw.D)(), [Ks, ls] = (0, Ts.useState)((() => ws.get()));
      (0, Ts.useEffect)((() => (ls(ws.get()), ws.subscribe((() => {
        ls(ws.get())
      })))), [ws]);
      const {
        openInGameMenuName: Fs,
        openEverythingMenuName: vs,
        isTouchScreen: Us
      } = (0, Gw.o)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
        info: Hs,
        tool: as,
        live: Bs,
        wrench: Os,
        atomic: As
      } = Ks, Ms = Ks.visible && null === Fs && null === vs;
      if (null === Hs) return null;
      const ys = null !== Os.detail ? Ds(Os.detail) : null !== (Qs = Ks.plan) && void 0 !== Qs && Qs.ctrl ? Ds("buildAFactory2Game:lookPlanCtrl") : null !== Hs.detail ? Ds(Hs.detail, null === Hs.detailItem ? void 0 : {
        item: Ds(Hs.detailItem)
      }) : null;
      return (0, GD.jsxs)("div", {
        className: kw()("Baf2LookTarget", {
          Visible: Ms
        }),
        "aria-hidden": !Ms,
        children: [(0, GD.jsx)("div", {
          className: "Baf2LookTargetName SmallTextBold",
          children: Ds(Hs.name)
        }), null !== Ks.plan && (0, GD.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Ds(Ks.plan.key, {
            kind: Ds(Ks.plan.kindKey),
            w: String(Ks.plan.w),
            h: String(Ks.plan.h),
            d: String(Ks.plan.d),
            count: String(Ks.plan.count)
          })
        }), void 0 !== (null === (fs = Ks.plan) || void 0 === fs ? void 0 : fs.why) && (0, GD.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: Ds(Ks.plan.why)
        }), null !== Os.mode && (0, GD.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Ds(Os.mode)
        }), null !== as ? (0, GD.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: Ds(as.key, {
            item: Ds(as.needed),
            Vl: null === as.Vl ? "" : Ds(as.Vl)
          })
        }) : null !== Bs ? (0, GD.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Ds(Bs.key, sv(Ds, Bs))
        }) : null !== ys && (0, GD.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: ys
        }), As.length > 0 && (0, GD.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Ds("buildAFactory2Game:lookAtomicRecipes", {
            list: As.map((ss => {
              let {
                output: Qs,
                inputs: fs
              } = ss;
              const Ts = fs.length > 1 ? ` ${Ds("buildAFactory2Game:recipeMore",{count:String(fs.length-1)})}` : "";
              return `${Ds((0,TD.c)(fs[0]))}${Ts} \u2192 ${Ds((0,TD.c)(Qs))}`
            })).join(", ")
          })
        }), null !== Os.next && (0, GD.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Ds(Os.next, {
            state: null === Os.nextState ? "" : Ds(Os.nextState),
            use: Ds(Us ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
          })
        })]
      })
    }));
    var Oy = fs(40537);
    const Ay = [],
      My = [
        [0, -1, 0]
      ];

    function yy(ss) {
      const Qs = [ss];
      for (let fs = 1; fs <= 4; fs++) fs > 1 && Qs.push(`${ss}|meta|rot${fs}`), Qs.push(`${ss}|meta|rot${fs}|Running`);
      return Qs
    }

    function ey(ss, Qs) {
      return [Math.floor(ss[0] / Qs), Math.floor(ss[1] / Qs), Math.floor(ss[2] / Qs)]
    }

    function ny(ss, Qs, fs) {
      return `${ss},${Qs},${fs}`
    }

    function Ny(ss) {
      const Qs = ss.split("|")[0];
      if (!Hf(Qs)) return Ay;
      const fs = pQ[Qs];
      if (Tf(fs)) return My;
      const Ts = eM(ss);
      return wf(fs) ? [
        [-Ts[0], -Ts[1], -Ts[2]]
      ] : hw(fs) ? function(ss, Qs) {
        const fs = ss[0] - 2 * Qs[0],
          Ts = ss[2] - 2 * Qs[2],
          ws = [];
        for (let Ds = -1; Ds <= 1; Ds++)
          for (let Qs = -1; Qs <= 1; Qs++) ws.push([fs + Ds, ss[1], Ts + Qs]);
        return ws
      }([0, 0, 0], Ts) : Ay
    }
    const cy = [.5, .5, .5],
      Gy = [.2, .8, .3],
      jy = [.45, 1, .5];
    class Cy {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(ss) {
        this.indexed = !0;
        for (const Qs of dQ)
          for (const fs of yy(Qs)) {
            const Qs = ss.blockNameToBlockId(fs, !0),
              Ts = Ny(fs);
            null !== Qs && Ts.length > 0 && (this.offsetsList.push(Ts), this.offsetsIndexById[Qs] = this.offsetsList.length)
          }
      }
      onAfterRender(ss, Qs) {
        this.indexed || this.index(ss);
        const fs = performance.now();
        if (fs - this.lastCheckMs < 100) return;
        this.lastCheckMs = fs, this.checks++;
        const Ts = UO.i.BH,
          [ws, Ds, Ks] = ey(Qs, Ts);
        let ls = !1;
        const Fs = [];
        let vs = 0;
        for (let Us = ws - 2; Us <= ws + 2; Us++)
          for (let Qs = Ds - 1; Qs <= Ds + 1; Qs++)
            for (let ws = Ks - 2; ws <= Ks + 2; ws++) {
              const Ds = vs++,
                Ks = ny(Us, Qs, ws),
                Hs = ss.getChunkVersion(Us, Qs, ws);
              let as = this.chunks.get(Ks);
              null !== Hs ? (as || (as = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Ks, as)), as.seenAt = this.checks, as.checkedVersion !== Hs && (as.checkedVersion = Hs, ls = !0), as.scannedVersion !== Hs && fs - as.scannedAt >= 500 && Fs.push({
                slot: Ds,
                entry: as,
                origin: [Us * Ts, Qs * Ts, ws * Ts]
              })) : (ls ||= void 0 !== as, this.chunks.delete(Ks))
            }
        this.scanDue(ss, Fs) && (ls = !0);
        for (const [Us, Hs] of this.chunks) Hs.seenAt !== this.checks && (ls ||= Hs.machines.length > 0, this.chunks.delete(Us));
        for (const Us of this.chunks.values())
          for (const [Qs, fs, Ts] of Us.cellChunks)(Math.abs(Qs - ws) > 2 || Math.abs(fs - Ds) > 1 || Math.abs(Ts - Ks) > 2) && this.watchCellChunk(ss, Qs, fs, Ts) && (ls = !0);
        for (const [Us, Hs] of this.cellChunks) Hs.seenAt !== this.checks && this.cellChunks.delete(Us);
        ls && this.refresh(ss)
      }
      dispose(ss) {
        this.clearMeshes(ss), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(ss, Qs) {
        const fs = Math.max(Qs.findIndex((ss => {
          let {
            slot: Qs
          } = ss;
          return Qs >= this.scanFrom
        })), 0);
        let Ts = 96;
        for (let ws = 0; ws < Qs.length; ws++) {
          const {
            slot: Ds,
            entry: Ks,
            origin: ls
          } = Qs[(fs + ws) % Qs.length];
          if (Ts -= this.scan(ss, Ks, ls), Ts <= 0) {
            this.scanFrom = Ds + 1;
            break
          }
        }
        return Qs.length > 0
      }
      scan(ss, Qs, fs) {
        let [Ts, ws, Ds] = fs;
        const Ks = UO.i.BH,
          ls = this.hits;
        ls.length = 0;
        const Fs = ss.scanBlocks(Ts, ws, Ds, Ts + Ks, ws + Ks, Ds + Ks, this.offsetsIndexById, ls),
          vs = [];
        for (let Us = 0; Us < ls.length; Us += 4) vs.push({
          pos: [ls[Us], ls[Us + 1], ls[Us + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[ls[Us + 3]] - 1]
        });
        return Qs.machines = vs, Qs.cellChunks = function(ss, Qs) {
          const fs = new Set,
            Ts = [];
          for (const {
              pos: ws,
              offsets: Ds
            }
            of ss)
            for (const [ss, Ks, ls] of Ds) {
              const Ds = ey([ws[0] + ss, ws[1] + Ks, ws[2] + ls], Qs),
                Fs = ny(...Ds);
              fs.has(Fs) || (fs.add(Fs), Ts.push(Ds))
            }
          return Ts
        }(vs, Ks), Qs.scannedVersion = Qs.checkedVersion, Qs.scannedAt = performance.now(), Math.max(Fs, 1)
      }
      watchCellChunk(ss, Qs, fs, Ts) {
        const ws = ny(Qs, fs, Ts),
          Ds = ss.getChunkVersion(Qs, fs, Ts),
          Ks = this.cellChunks.get(ws);
        return null === Ds ? this.cellChunks.delete(ws) : (null === Ks || void 0 === Ks ? void 0 : Ks.version) === Ds ? (Ks.seenAt = this.checks, !1) : (this.cellChunks.set(ws, {
          version: Ds,
          seenAt: this.checks
        }), !0)
      }
      refresh(ss) {
        const Qs = function(ss, Qs) {
            const fs = new Set,
              Ts = [];
            for (const {
                pos: ws,
                offsets: Ds
              }
              of ss)
              for (const [ss, Ks, ls] of Ds) {
                const Ds = ws[0] + ss,
                  Fs = ws[1] + Ks,
                  vs = ws[2] + ls,
                  Us = `${Ds},${Fs},${vs}`;
                fs.has(Us) || (fs.add(Us), Qs(Ds, Fs, vs) && Ts.push([Ds, Fs, vs]))
              }
            return Ts
          }([...this.chunks.values()].flatMap((ss => ss.machines)), ((Qs, fs, Ts) => ss.isBlockInLoadedChunk(Qs, fs, Ts) && 0 === ss.getBlockId(Qs, fs, Ts))),
          fs = Qs.join(";");
        fs !== this.shownKey && (this.shownKey = fs, this.clearMeshes(ss), Qs.length > 0 && (this.meshes = [this.build(ss, Qs, !1), this.build(ss, Qs, !0)]))
      }
      build(ss, Qs, fs) {
        const Ts = Qs[0],
          ws = [],
          Ds = [];
        for (const [Ks, ls, Fs] of Qs)(0, Oy.c)(ws, Ds, [Ks - Ts[0] + .5, ls - Ts[1] + .5, Fs - Ts[2] + .5], cy, fs);
        return ss.createGameMesh({
          positions: ws,
          indices: Ds
        }, {
          rgb: fs ? jy : Gy,
          alpha: .4
        }, Ts)
      }
      clearMeshes(ss) {
        for (const Qs of this.meshes) ss.disposeGameMesh(Qs);
        this.meshes = []
      }
    }
    const ky = 1 / .6,
      hy = 200,
      Zy = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      Ly = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      dy = 2 * Math.PI / 3;
    class ty {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zy;
        this.style = ss, this.particles = null, this.points = new Float32Array(800), this.budget = hy, this.lastMs = 0
      }
      static blade() {
        return new ty(Ly)
      }
      uM(ss, Qs) {
        const fs = Math.min(Qs.arcStruck, Qs.arcPoints.length);
        this.draw(ss, [Qs.arcFrom, ...Qs.arcPoints], Qs.arcPoints.slice(0, fs))
      }
      onBlade(ss, Qs) {
        const [fs, Ts, ws] = Qs.bladeCentre, [Ds, Ks] = Qs.bladeFacing, ls = fs - 1.5 * Ds, Fs = ws - 1.5 * Ks, vs = Math.atan2(Ks, Ds), Us = [];
        for (let Hs = 0; Hs <= 8; Hs++) {
          const ss = vs - dy / 2 + dy * Hs / 8;
          Us.push([ls + 2.5 * Math.cos(ss), Ts, Fs + 2.5 * Math.sin(ss)])
        }
        this.draw(ss, Us, Qs.bladeStruck)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
      draw(ss, Qs, fs) {
        if (!ss.particlesEnabled() || Qs.length < 2) return;
        const Ts = performance.now();
        this.budget = Math.min(hy, this.budget + (Ts - this.lastMs) / 1e3 * hy), this.lastMs = Ts;
        const ws = [];
        let Ds = 0,
          Ks = Qs[0];
        for (const ys of Qs.slice(1)) {
          const ss = Math.min(48, Math.round(Math.hypot(ys[0] - Ks[0], ys[1] - Ks[1], ys[2] - Ks[2]) * this.style.perBlock));
          ws.push([Ks, ys, ss]), Ds += ss, Ks = ys
        }
        const ls = fs.length;
        Ds += 10 * ls;
        const Fs = Ds > this.budget ? this.budget / Ds : 1;
        if (0 === Ds || Fs * Ds < 1) return;
        const vs = Qs[0],
          [Us, Hs, as] = vs,
          Bs = this.points;
        let Os = 0;
        const As = (ss, Qs, fs, Ts) => {
          const ws = 4 * Os;
          Bs[ws] = ss - Us, Bs[ws + 1] = Qs - Hs, Bs[ws + 2] = fs - as, Bs[ws + 3] = Ts, Os++
        };
        ws.forEach(((ss, Qs) => {
          let [fs, Ts, ws] = ss;
          const Ds = Math.min(Math.floor(ws * Fs), hy - Os),
            Ks = Math.hypot(Ts[0] - fs[0], Ts[1] - fs[1], Ts[2] - fs[2]),
            ls = 0 === Qs && Ks > 0 ? Math.min(.5, .1 * Ks) / Ks : 0;
          for (let Fs = 0; Fs < Ds; Fs++) {
            const ss = ls + (Fs + .5) / Ds * (1 - ls);
            As(fs[0] + (Ts[0] - fs[0]) * ss, fs[1] + (Ts[1] - fs[1]) * ss, fs[2] + (Ts[2] - fs[2]) * ss, .15)
          }
        }));
        const Ms = Math.floor(10 * Fs);
        for (let ys = 0; ys < ls; ys++) {
          const [ss, Qs, Ts] = fs[ys];
          for (let fs = 0; fs < Ms && Os < hy; fs++) As(ss, Qs, Ts, 2.5)
        }
        this.budget -= Os, this.particles ??= ss.createParticles(function(ss) {
          const [Qs, fs] = ss.colours;
          return {
            texture: "square_particle",
            gH: 400,
            minLifeTime: ss.life[0] / ky,
            maxLifeTime: ss.life[1] / ky,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [Qs[0], Qs[1], Qs[2], 1],
              maxColor: [fs[0], fs[1], fs[2], 1]
            }, {
              timeFraction: 1,
              minColor: [Qs[0], Qs[1], Qs[2], 0],
              maxColor: [fs[0], fs[1], fs[2], 0]
            }],
            blendMode: Jl.g.Add
          }
        }(this.style), {
          pos: vs
        }), this.particles.emitPoints(vs, Bs, Os)
      }
    }
    const Jy = new Set(["Sky Spring"]);

    function ry(ss, Qs, fs) {
      const Ts = ss.split("|")[0];
      return "Air" !== Qs || fs || ! function(ss) {
        const Qs = ss.split("|")[0];
        return void 0 !== Ff[Qs] || Jy.has(Qs)
      }(Ts) ? null : ss
    }
    class uy {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(ss) {
        const Qs = ss - this.lastTapAt >= 300;
        return this.lastTapAt = ss, Qs
      }
    }
    class Iy {
      constructor() {
        this.presses = new uy, this.predicted = null
      }
      tap(ss, Qs) {
        const fs = this.presses.isNewPress(Qs);
        return fs && (this.predicted = {
          station: ss,
          at: Qs
        }), fs
      }
      consumeServerOpen(ss, Qs) {
        const fs = this.predicted;
        return !(null === fs || fs.station !== ss || Qs - fs.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class py {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(ss, Qs) {
        return ss && (this.thrustAt = Qs), Qs - this.thrustAt < 200
      }
    }
    const xy = [.1, .05, .1],
      qy = {
        texture: "effect_5",
        gH: Math.ceil(48),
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
        blendMode: Jl.g.OneOne
      };
    class my {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new py, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      uM(ss, Qs) {
        for (const [fs, Ts] of Qs.baf2JetFlames) ss.isLocalPlayer(fs) || (Ts ? this.lit.add(fs) : this.lit.delete(fs))
      }
      onAfterRender(ss, Qs) {
        const fs = performance.now(),
          Ts = this.hold.lit(this.selfThrusting(ss, Qs), fs);
        for (const [ws, Ds] of this.flames)(ws === Qs ? Ts : this.lit.has(ws)) || this.setEmitting(Ds, !1), ws === Qs || ss.getPositionView(ws) ? !Ds.emitting && fs - Ds.offAt >= 1300 && (Ds.particles.stop(), this.flames.delete(ws)) : (Ds.particles.dispose(), this.flames.delete(ws), this.lit.delete(ws));
        Ts && this.draw(ss, Qs, Qs);
        for (const ws of this.lit) this.draw(ss, Qs, ws)
      }
      dispose() {
        for (const ss of this.flames.values()) ss.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(ss, Qs) {
        var fs;
        const Ts = ss.getLocalPlayerMovement();
        return !!Ts && (null !== (ws = {
          option: null !== (fs = ss.getClientOption(Qs, "jumpHoldThrust")) && void 0 !== fs ? fs : null,
          jumping: Ts.jumpHeld,
          onGround: Ts.onGround,
          alive: ss.isAlive(Qs)
        }).option && ws.option.maxUpSpeed >= 0 && ws.jumping && !ws.onGround && ws.alive);
        var ws
      }
      draw(ss, Qs, fs) {
        var Ts, ws;
        const Ds = this.pos;
        if (!ss.readDrawnPosition(fs, Ds)) return;
        const Ks = ss.readDrawnPosition(Qs, this.camera) ? this.camera : Ds;
        if (!((Ds[0] - Ks[0]) ** 2 + (Ds[1] - Ks[1]) ** 2 + (Ds[2] - Ks[2]) ** 2 < 1600) || !ss.particlesEnabled()) {
          const ss = this.flames.get(fs);
          return void(ss && this.setEmitting(ss, !1))
        }
        const ls = null !== (Ts = this.flames.get(fs)) && void 0 !== Ts ? Ts : this.create(ss, fs, Ds),
          Fs = null !== (ws = ss.getDrawnHeading(fs)) && void 0 !== ws ? ws : 0,
          vs = this.at;
        vs[0] = Ds[0] - .35 * Math.sin(Fs), vs[1] = Ds[1] + 1.05, vs[2] = Ds[2] - .35 * Math.cos(Fs), ls.particles.moveTo(vs), this.setEmitting(ls, !0)
      }
      setEmitting(ss, Qs) {
        ss.emitting !== Qs && (ss.emitting = Qs, Qs || (ss.offAt = performance.now()), ss.particles.setEmitRate(Qs ? 60 : 0))
      }
      create(ss, Qs, fs) {
        const Ts = {
          particles: ss.createParticles(qy, {
            pos: fs,
            half: xy
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(Qs, Ts), Ts
      }
    }

    function iy(ss) {
      return "Reactor Frame" === lT("reactor", ss)
    }

    function Vy(ss) {
      return Ef("reactor", ss) && !iy(ss) && (ss.startsWith("Reactor Glass") || ss.startsWith("Reactor Port"))
    }
    const Ey = "baf2Goal";
    class zy {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [pw.k.subscribe("setDirectionArrow", (ss => {
          let {
            id: Qs,
            position: fs
          } = ss;
          Qs === Ey && (this.goal = fs, this.checkedAt = -1 / 0)
        })), pw.k.subscribe("clearDirectionArrow", (ss => {
          let {
            id: Qs
          } = ss;
          null !== Qs && Qs !== Ey || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const ss of this.subs) pw.k.unsubscribe(ss)
      }
      sideOf(ss, Qs, fs, Ts) {
        const ws = this.goal;
        if (!ws) return 0;
        fs - this.checkedAt > 1e3 && (this.checkedAt = fs, this.open = function(ss, Qs) {
          const [fs, Ts, ws] = ss.map(Math.floor);
          if (!Vy(Qs(fs, Ts, ws))) return null;
          for (const [Ds, Ks] of [
              [1, 0],
              [0, 1]
            ]) {
            const ss = Qs(fs + Ds, Ts, ws + Ks),
              ls = Qs(fs - Ds, Ts, ws - Ks);
            if (iy(ls) && Vy(ss)) return [Ds, 0, Ks];
            if (iy(ss) && Vy(ls)) return [0 - Ds, 0, 0 - Ks]
          }
          return null
        }(ws, ((Qs, fs, Ts) => ss.blockIdToBlockName(ss.getBlockId(Qs, fs, Ts)))));
        const Ds = this.open;
        if (!Ds) return 0;
        const Ks = Ts(ws);
        if (Math.abs(Ks.x - Qs.x) > .05 || Math.abs(Ks.y - Qs.y) > .05) return 0;
        const ls = Ts([ws[0] + Ds[0], ws[1], ws[2] + Ds[2]]).x - Ks.x;
        return Math.abs(ls) < .3 ? 0 : ls > 0 ? 1 : -1
      }
    }
    class Yy {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new zy, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.nO = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.hN = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((ss => {
          for (const Qs of ss) Qs.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Qs.target, Qs.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.nO || this.clear()
        }, window.addEventListener("resize", this.hN)
      }
      onAfterRender(ss, Qs) {
        var fs;
        this.api = ss, this.project = null !== (fs = null === Qs || void 0 === Qs ? void 0 : Qs.projectWorldPosToScreenPos) && void 0 !== fs ? fs : null, this.queued || this.nO || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.nO = !0;
        for (const ss of this.moved.keys()) ss.style.transform = "";
        this.moved.clear();
        for (const ss of this.sideLabels.keys()) ss.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.hN)
      }
      clear() {
        for (const Ds of this.moved.keys()) Ds.isConnected || this.moved.delete(Ds);
        for (const Ds of this.sideLabels.keys()) Ds.isConnected || this.sideLabels.delete(Ds);
        if (0 === this.arrows.length) return;
        const ss = performance.now(),
          Qs = ss - this.refreshedAt > 1e3;
        Qs && (this.refreshedAt = ss, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const fs = this.trackerBox(),
          Ts = this.barsBox(),
          ws = this.toastBox(Qs);
        (fs || Ts || ws) && Qs && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Ds = 0; Ds < this.arrows.length; Ds++) {
          const Qs = this.arrows[Ds];
          this.labelOffsets.set(Qs, this.runLabelAside(Qs, ss));
          const Ks = (fs ? this.shiftLeftOf(Qs, fs) : 0) || this.shiftOnScreen(Qs),
            ls = Math.min(Ts ? this.liftAbove(Qs, Ts, Ks) : 0, ws ? this.liftAbove(Qs, ws, Ks) : 0),
            Fs = this.moved.get(Qs);
          if (0 !== Ks || 0 !== ls) {
            const ss = 0 === ls ? `translateX(${Ks}px)` : `translate(${Ks}px, ${ls}px)`;
            Fs !== ss && (Qs.style.transform = ss, this.moved.set(Qs, ss))
          } else void 0 !== Fs && (Qs.style.transform = "", this.moved.delete(Qs))
        }
      }
      trackerBox() {
        var ss, Qs;
        const fs = null !== (ss = this.tracker) && void 0 !== ss && ss.isConnected ? this.tracker : null !== (Qs = this.trackers[0]) && void 0 !== Qs ? Qs : null;
        if (fs !== this.tracker && this.watch(fs), this.boxStale && fs) {
          var Ts, ws, Ds;
          this.boxStale = !1;
          const ss = fs.closest(".NoRoom") ? null : fs.getBoundingClientRect(),
            Qs = ss && ss.width > 0 ? null === (Ts = this.hud) || void 0 === Ts ? void 0 : Ts.getBoundingClientRect() : void 0,
            Ks = ss && Qs ? Math.max(ss.top, Qs.top) : null !== (ws = null === ss || void 0 === ss ? void 0 : ss.top) && void 0 !== ws ? ws : 0,
            ls = ss && Qs ? Math.min(ss.bottom, Qs.bottom) : null !== (Ds = null === ss || void 0 === ss ? void 0 : ss.bottom) && void 0 !== Ds ? Ds : 0;
          this.box = ss && ss.width > 0 && ls > Ks ? {
            left: ss.left,
            top: Ks,
            right: ss.right,
            bottom: ls
          } : null
        }
        return fs ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var ss;
          this.barsStale = !1;
          const Qs = null === (ss = this.statBars[0]) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
          this.bars = Qs && Qs.width > 0 && Qs.height > 0 ? {
            left: Qs.left,
            top: Qs.top,
            right: Qs.right,
            bottom: Qs.bottom
          } : null
        }
        return this.bars
      }
      toastBox(ss) {
        var Qs;
        const fs = null !== (Qs = this.toasts[0]) && void 0 !== Qs ? Qs : null;
        if (fs !== this.toastEl || ss && fs) {
          this.toastEl = fs;
          const ss = null === fs || void 0 === fs ? void 0 : fs.getBoundingClientRect();
          this.toast = ss && ss.width > 0 && ss.height > 0 ? {
            left: ss.left,
            top: ss.top,
            right: ss.right,
            bottom: ss.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(ss, Qs, fs) {
        var Ts;
        const ws = this.anchorOf(ss);
        if (!ws) return 0;
        const Ds = ws.x + fs + (null !== (Ts = this.labelOffsets.get(ss)) && void 0 !== Ts ? Ts : 0),
          {
            halfWidth: Ks,
            labelled: ls
          } = this.extentOf(ss),
          Fs = ws.y + this.em * (ls ? 6.2 : 3);
        return Fs < Qs.top - 6 || Ds + Ks < Qs.left - 6 || Ds - Ks > Qs.right + 6 ? 0 : Qs.top - 6 - Fs
      }
      watch(ss) {
        var Qs, fs;
        this.tracker && this.sizes.unobserve(this.tracker), null === (Qs = this.hud) || void 0 === Qs || Qs.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ss, this.hud = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.closest(".Baf2QuestHud")) && void 0 !== fs ? fs : null, this.box = null, this.boxStale = !0, ss && this.sizes.observe(ss), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(ss, Qs) {
        var fs;
        const Ts = this.anchorOf(ss);
        if (!Ts) return 0;
        const {
          y: ws
        } = Ts, Ds = Ts.x + (null !== (fs = this.labelOffsets.get(ss)) && void 0 !== fs ? fs : 0), Ks = this.em, {
          halfWidth: ls,
          labelled: Fs
        } = this.extentOf(ss), vs = ws - Ks, Us = Ds + ls;
        return ws + Ks * (Fs ? 6.2 : 3) < Qs.top || vs > Qs.bottom || Us < Qs.left - 6 || Ds - ls > Qs.right ? 0 : Math.max(Qs.left - 6 - Us, 6 - (Ds - ls))
      }
      shiftOnScreen(ss) {
        var Qs;
        const fs = this.anchorOf(ss);
        if (!fs) return 0;
        const {
          halfWidth: Ts
        } = this.extentOf(ss), ws = fs.x + (null !== (Qs = this.labelOffsets.get(ss)) && void 0 !== Qs ? Qs : 0), Ds = ws + Ts - (this.innerWidth - 6);
        return Ds > 0 ? -Ds : Math.max(0, 6 - (ws - Ts))
      }
      runLabelAside(ss, Qs) {
        var fs;
        let Ts = null;
        for (let Ks = 0; Ks < ss.children.length; Ks++) ss.children[Ks].classList.contains("DirectionArrowLabel") && (Ts = ss.children[Ks]);
        if (!Ts) return 0;
        const ws = ss.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ss) : null,
          Ds = (ws && this.api ? this.side.sideOf(this.api, {
            x: ws.x / this.innerWidth * 100,
            y: ws.y / this.innerHeight * 100
          }, Qs, this.project) : 0) * this.halfWidthOf(Ts);
        return Ds !== (null !== (fs = this.sideLabels.get(Ts)) && void 0 !== fs ? fs : 0) && (Ts.style.transform = 0 === Ds ? "" : `translateX(-50%) translateX(${Ds}px)`, 0 === Ds ? this.sideLabels.delete(Ts) : this.sideLabels.set(Ts, Ds)), Ds
      }
      extentOf(ss) {
        let Qs = this.em,
          fs = !1;
        for (let Ts = 0; Ts < ss.children.length; Ts++) {
          const ws = ss.children[Ts],
            Ds = ws.classList.contains("DirectionArrowLabel");
          fs ||= Ds, (Ds || ws.classList.contains("DirectionArrowDistance")) && (Qs = Math.max(Qs, this.halfWidthOf(ws)))
        }
        return {
          halfWidth: Qs,
          labelled: fs
        }
      }
      halfWidthOf(ss) {
        let Qs = this.halfWidths.get(ss);
        return void 0 === Qs && (Qs = ss.offsetWidth / 2, this.halfWidths.set(ss, Qs), this.sizes.observe(ss), this.labels.add(ss)), Qs
      }
      forgetGoneLabels() {
        for (const ss of this.labels) ss.isConnected || (this.sizes.unobserve(ss), this.halfWidths.delete(ss), this.labels.delete(ss))
      }
      anchorOf(ss) {
        const Qs = ss.style.translate,
          fs = this.anchors.get(ss);
        if (fs && fs.translate === Qs && fs.innerWidth === this.innerWidth && fs.innerHeight === this.innerHeight) return fs;
        const Ts = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Qs);
        if (!Ts) return null;
        const ws = {
          translate: Qs,
          x: parseFloat(Ts[1]) / 100 * this.innerWidth,
          y: parseFloat(Ts[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(ss, ws), ws
      }
    }
    const gy = "Baf2ArrowText";

    function by(ss, Qs) {
      const fs = ss.rows.find((ss => ss.current));
      return Is(ss.tutorial) && null !== fs && void 0 !== fs && fs.item && bw(fs) && ds(fs.item).includes(Qs) ? fs.item : null
    }
    const Wy = new class {
      constructor(ss) {
        this.select = ss, this.picks = new Map
      }
      open(ss, Qs, fs) {
        const Ts = by(Qs, ss);
        null !== Ts && this.aB(ss, Ts, fs)
      }
      follow(ss, Qs) {
        if (ls())
          for (const [fs, {
              item: Ts,
              had: ws
            }] of this.picks) {
            const Ds = by(ss, fs);
            Ds !== Ts && (null !== Ds && Qs(Ts) > ws ? this.aB(fs, Ds, Qs) : this.picks.delete(fs))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      aB(ss, Qs, fs) {
        this.picks.set(ss, {
          item: Qs,
          had: fs(Qs)
        }), this.select(ss, Qs)
      }
    }(xw.n);

    function Xy(ss) {
      return Qs => {
        let fs = 0;
        for (const Ts of ss.getInventoryItems())(null === Ts || void 0 === Ts ? void 0 : Ts.name) === Qs && (fs += null === Ts.amount ? 1 : Math.max(Ts.amount, 0));
        return fs
      }
    }

    function Ry(ss, Qs, fs, Ts) {
      ss.getClientOption(Qs, "canCraft") && "inventory" !== Gw.d.get("openInGameMenuName") && (Wy.open(fs, Ts.get(), Xy(ss)), pw.k.oU("toggleMenu", `inventory|${fs}`))
    }
    let Py = null,
      oy = !1;

    function Sy(ss) {
      const Qs = (0, cD.e)();
      ss === Py && Qs === oy || (Py = ss, oy = Qs, (0, xw.r)(function(ss, Qs) {
        const fs = new Map;
        for (let Ts = ss + 1; Ts <= ws.length; Ts++) {
          const ws = ED(Ts, ss, Qs);
          if (ws)
            for (const Qs of ys(Ts).unlocks) fs.set(Qs, {
              ...ws,
              stepsAway: Ts - ss
            })
        }
        return fs
      }(ss, Qs)))
    }

    function se() {
      return (0, xw.y)(VD(Object.keys(Ls), pD)), () => {
        (0, xw.y)([])
      }
    }

    function Qe(ss, Qs, fs) {
      var Ts, ws;
      const Ds = ss.getTargetedBlock();
      if (!Ds || ! function(ss, Qs, fs) {
          if ("Chest" !== Qs) return !1;
          const Ts = ss.split("|")[0];
          if (!Hf(Ts) || 0 === pQ[Ts].outputSlots.length) return !1;
          const ws = eM(ss);
          return fs[0] === ws[0] && fs[1] === ws[1] && fs[2] === ws[2]
        }(fs, null === (Ts = ss.WTs(Qs)) || void 0 === Ts ? void 0 : Ts.name, Ds.normal)) return !1;
      const [Ks, ls, Fs] = Ds.wM, vs = ss.getBlockId(Ks, ls, Fs);
      return 0 === vs || !0 === (null === (ws = rs.i[vs]) || void 0 === ws ? void 0 : ws.canBePlacedOver)
    }
    var fe = fs(38435);
    const Te = new Set(yf.c);
    class we {
      constructor(ss) {
        this.toasts = ss, this.lastAt = -1 / 0
      }
      onAltAction(ss, Qs, fs) {
        const Ts = ss.getTargetedBlock();
        if (!Ts || function(ss) {
            const Qs = ss.split("|")[0];
            return Hf(Qs) || null !== ZT(Qs) || hs(Qs) || yf.c.includes(Qs)
          }(fs) && !Te.has(fs.split("|")[0])) return;
        const ws = ss.WTs(Qs);
        if (!ws || !Te.has(ws.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Ds = ws.typeObj.id,
          [Ks, ls, Fs] = Ts.wM,
          vs = ss.getBlockId(Ks, ls, Fs),
          Us = rs.i[vs];
        (0 === vs || null !== Us && void 0 !== Us && Us.CB || null !== Us && void 0 !== Us && Us.canBePlacedOver) && ss.isSolidToPlayerBlockId(Ds) && ss.canModifyBlockAt(Ks, ls, Fs) && ss.BTs(Ks, ls, Fs, Ds) && !ss.BTs(Ks, ls, Fs, Ds, Qs) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, ps.he)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, ps.J.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class De {
      constructor(ss) {
        this.show = ss, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(ss, Qs, fs) {
        var Ts;
        if (!Qs) return this.started = null, void this.gatedThisHold.clear();
        if (!ss) return void(this.started = null);
        const ws = `${ss.x},${ss.y},${ss.z},${ss.Vl}`;
        if (ws === this.started) return;
        this.started = ws;
        const Ds = mT(ss.y) ? sy(ss.block, ss.Vl, ss.level) : null;
        if (null === Ds || this.gatedThisHold.has(ws)) return;
        this.gatedThisHold.add(ws);
        const Ks = ss.block.split("|")[0];
        fs - (null !== (Ts = this.hintedAt.get(Ks)) && void 0 !== Ts ? Ts : -1 / 0) < 5e3 || (this.hintedAt.set(Ks, fs), this.show({
          baf2ToastText: Qy(Ds, ss.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Ke = fs(34);

    function le(ss, Qs) {
      const fs = [...ss.baf2CoreBankPaused];
      for (const [ws] of ss.baf2CoreBanked) fs.push(ws);
      for (const Ks of ws) {
        for (const {
            item: ss
          }
          of Ks.cost) fs.push(ss);
        for (const ss of Ks.newDeposits) fs.push(ss.block);
        for (const ss of Ks.unlocks) fs.push(ss, ts(ss));
        Ks.reward && fs.push(Ks.reward);
        for (const {
            item: ss
          }
          of null !== (Ts = null === (Ds = Ks.charge) || void 0 === Ds ? void 0 : Ds.items) && void 0 !== Ts ? Ts : []) {
          var Ts, Ds;
          fs.push(ss)
        }
      }
      return {
        message: ss,
        itemNames: Qs([...new Set(fs)])
      }
    }
    const Fe = "baf2MultiblockGuide";
    const ve = new Map;
    const Ue = function(ss, Qs, fs, ws) {
      let {
        localPlayerId: Ds
      } = ws;
      const Ks = new Bl,
        ls = new QB,
        vs = new FB,
        Us = new KB(vs),
        Hs = (ss, Qs) => {
          Qs ? Us.observe(ss) : Us.unobserve(ss)
        },
        as = new DB,
        Bs = new UB(Hs),
        Os = ss => Bs.covers(ss),
        As = new dB;
      let Ms;
      const ys = new pK((ss => {
          Ms.sendCommand(ss)
        })),
        es = () => {
          ys.send("baf2questbook")
        },
        ns = ss => function(ss, Qs, fs) {
          const Ts = {};
          for (const ws of fs) {
            let fs = ve.get(ws);
            void 0 === fs && (fs = ss.getItemStat(Qs, ws, "displayName"), ve.set(ws, fs)), Ts[ws] = fs
          }
          return Ts
        }(Ms, Ds, ss),
        Ns = new Vw(es),
        cs = new VB((() => Gw.d.get("loadingOverlayVisible"))),
        Gs = new GU(ys, Ns, cs),
        Cs = new bB,
        ks = new we(cs),
        Zs = new De((ss => {
          cs.show(ss, ss.baf2ToastMs)
        })),
        Ls = new fO(Hs),
        ds = new ZM(Ls),
        ts = new cK,
        us = new PM,
        Is = new SK,
        qs = new vO({
          read: () => !1 !== Ke.k.getItem(Fe),
          write: ss => {
            Ke.k.setItem(Fe, ss)
          }
        }),
        ms = new pO(qs),
        is = new mO(qs),
        Vs = new lA(qs, (ss => function(ss, Qs) {
          const fs = Rl(Qs.w, Qs.h, Qs.d),
            Ts = new Uint8Array(fs);
          for (let ws = 0; ws < fs; ws++) {
            const fs = tO(ss, fT(Qs, KT(Qs, ws)));
            Ts[ws] = null === fs ? 0 : gl(fs)
          }
          return Ts
        }(Ms, ss)), oO(ys)),
        Es = new FA(qs, oO(ys)),
        zs = new DA,
        bs = (ss, Qs) => {
          let [fs, Ts, ws] = ss;
          zs.answered(Qs) || cs.show({
            baf2ToastText: [(0, ps.he)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: fs,
                h: Ts,
                d: ws
              }
            }, ps.J.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      Vs.onSizeNotTaken(bs), Es.onSizeNotTaken(bs);
      const Ws = new aA,
        Xs = new gA(qs),
        Ps = new WA,
        os = new DM(Ps),
        Ss = new MM,
        QQ = new LM,
        fQ = new mM(QQ),
        TQ = new RM(QQ),
        wQ = QQ.lookSource(),
        DQ = new Hy({
          handles: ss => wQ.handles(ss) || ss === xs,
          line: (ss, Qs) => ss === xs ? function(ss, Qs, fs) {
            var Ts;
            const ws = gs(null === (Ts = Qs.at(fs)) || void 0 === Ts ? void 0 : Ts.item);
            return null === ws ? {
              key: `${Fy}lookFarmEmpty`
            } : {
              key: ss.blockIdToBlockName(ss.getBlockId(fs[0], fs[1], fs[2])).endsWith("|Running") ? `${Fy}lookFarmRunning` : `${Fy}lookFarmWaiting`,
              keys: {
                mob: Ys(ws)
              }
            }
          }(Ms, Ls, Qs) : wQ.line(ss, Qs),
          version: () => wQ.version() + Ls.version()
        }, (ss => VO(qs.all(), ss, (ss => tO(Ms, ss)))), (() => Ns.get().tier)),
        KQ = new dA,
        lQ = new Cy,
        FQ = new ty,
        vQ = ty.blade(),
        UQ = new my,
        HQ = new RB,
        aQ = new Yy,
        OQ = new Iy,
        AQ = new uy;
      let MQ = -1 / 0,
        yQ = 0,
        eQ = -1 / 0,
        nQ = -1 / 0;
      const NQ = () => {
          ys.send("baf2islandsclose"), nQ = Date.now()
        },
        cQ = [];

      function GQ(ss) {
        var Qs, fs, Ts, ws, Ds, Ks, Fs;
        "core" === (null === (Qs = ls.get()) || void 0 === Qs ? void 0 : Qs.kind) && "core" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && ys.send("baf2coreclose"), "power" === (null === (fs = ls.get()) || void 0 === fs ? void 0 : fs.kind) && "power" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && ys.send("baf2powerclose"), "water" === (null === (Ts = ls.get()) || void 0 === Ts ? void 0 : Ts.kind) && "water" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && ys.send(sQ.r), "terminal" === (null === (ws = ls.get()) || void 0 === ws ? void 0 : ws.kind) && "terminal" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && ys.send("baf2terminalclose"), "islands" === (null === (Ds = ls.get()) || void 0 === Ds ? void 0 : Ds.kind) && "islands" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && NQ();
        const vs = QQ.getStatus();
        "collider" === (null === (Ks = ls.get()) || void 0 === Ks ? void 0 : Ks.kind) && "collider" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && vs && ys.send(rF(vs, "close"));
        const Us = ss => "reactor" === ss || "battery" === ss;
        if (Us(null === (Fs = ls.get()) || void 0 === Fs ? void 0 : Fs.kind) && !Us(null === ss || void 0 === ss ? void 0 : ss.kind)) {
          var Hs, as, Bs;
          const ss = "reactor" === (null === (Hs = ls.get()) || void 0 === Hs ? void 0 : Hs.kind) ? null === (as = Vs.get()) || void 0 === as ? void 0 : as.status.baf2RxAt : null === (Bs = Es.get()) || void 0 === Bs ? void 0 : Bs.status.baf2BatAt;
          ss && ys.send(BQ(ss, "close"))
        }
        "quests" === (null === ss || void 0 === ss ? void 0 : ss.kind) && es(), ls.set(ss), null === ss && Cs.release()
      }

      function jQ() {
        (0, Nw.k)(), GQ(null)
      }
      let CQ = new Set,
        kQ = !1;
      const hQ = {
        onCreate: ss => {
          Ms = ss, Ms.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const Qs of dQ) {
            const ss = pQ[Qs].inputSlots ? Ll(Ks) : kl(Qs, Ks, ts, ys);
            cQ.push((0, ew.f)(Qs, ss))
          }
          cQ.push((0, Nw.L)((0, Ts.createElement)(Ts.Fragment, null, (0, Ts.createElement)(BB, {
            controller: Bs
          }), (0, Ts.createElement)(DO, {
            store: Ls
          }), (0, Ts.createElement)(By, {
            store: DQ
          }), (0, Ts.createElement)(mB, {
            store: Ns
          }), (0, Ts.createElement)(YB, {
            store: cs
          }), (0, Ts.createElement)(WB, {
            store: Cs
          }), (0, Ts.createElement)(oB, {
            store: HQ
          }), (0, Ts.createElement)(HA, {
            store: Ws
          }), (0, Ts.createElement)(XA, {
            store: Ps
          })), {
            content: (0, Ts.createElement)(fB, {
              commands: ys,
              store: ls,
              power: ts,
              water: Is,
              reactor: Vs,
              battery: Es,
              collider: QQ,
              terminal: us,
              quests: Ns,
              tutorial: Gs,
              close: Nw.o,
              leave: () => {
                Cs.dropHeld(), (0, Nw.k)()
              },
              askIslands: () => {
                nQ = -1 / 0, MQ = Date.now(), yQ = ys.send(Rs)
              },
              openSocial: () => {
                (0, Nw.k)(), Gw.d.set({
                  openEverythingMenuName: Bf.p.SOCIAL
                })
              },
              showCore: ss => {
                GQ({
                  kind: "core",
                  core: ss
                }), ys.send("baf2corereopen")
              }
            }),
            onClose: () => {
              GQ(null)
            }
          })), cQ.push((0, nw.u)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              GQ({
                kind: "quests"
              }), (0, Nw.y)()
            }
          })), cQ.push(function(ss, Qs) {
            let fs = null,
              Ts = () => {};
            const ws = Qs => {
              var ws;
              let {
                tutorial: Ds,
                tutorialKnown: Ks
              } = Qs;
              (null === (ws = fs) || void 0 === ws ? void 0 : ws.tutorial) === Ds && fs.tutorialKnown === Ks || (fs = {
                tutorial: Ds,
                tutorialKnown: Ks
              }, Ts = (0, nw.u)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: NU[Ds],
                icon: {
                  kind: "icon",
                  name: nU[Ds]
                },
                iconOnly: !0,
                disabled: !Ks,
                className: "Baf2TutorialButton",
                onClick: () => {
                  ss.next()
                }
              }))
            };
            ws(Qs.get());
            const Ds = pw.k.subscribe(qw, ws);
            return () => {
              pw.k.unsubscribe(Ds), Ts()
            }
          }(Gs, Ns)), kQ = !1, cQ.push((0, cD.h)((() => {
            null !== Py && Sy(Py)
          }))), cQ.push(se()), cQ.push(function() {
            const ss = pw.k.subscribe(qw, QD),
              Qs = () => {
                if (sD) {
                  const ss = sD;
                  sD = null, (0, xw.v)(ss)
                }
              },
              fs = pw.k.subscribe("toggleMenu", (ss => {
                "inventory" === (null === ss || void 0 === ss ? void 0 : ss.split("|")[0]) && Qs()
              })),
              Ts = pw.k.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
                "inventory" === ss && Qs()
              }));
            return () => {
              pw.k.unsubscribe(ss), pw.k.unsubscribe(fs), pw.k.unsubscribe(Ts)
            }
          }()), cQ.push(function(ss) {
            const Qs = Xy(ss),
              fs = pw.k.subscribe(qw, (ss => {
                Wy.follow(ss, Qs)
              }));
            return () => {
              pw.k.unsubscribe(fs), Wy.clear()
            }
          }(Ms)), cQ.push(function() {
            const ss = document.documentElement,
              Qs = (0, JB.e)(".InvenBodyRight", [], (() => {
                const Qs = document.querySelector(".InvenBodyRight");
                Qs && ss.style.setProperty("--baf2-backpack-width", `${Qs.offsetWidth}px`)
              }));
            return () => {
              Qs(), ss.style.removeProperty("--baf2-backpack-width")
            }
          }()), cQ.push(function() {
            const ss = document.documentElement;
            return ss.classList.add(gy), () => {
              ss.classList.remove(gy)
            }
          }()), cQ.push((() => {
            Us.dispose(), vs.dispose()
          })), As.start(Ms), cQ.push((() => {
            As.dispose(), UQ.dispose(), ds.dispose()
          }))
        },
        onClose: () => {
          (0, xw.v)([]), sD = null, Sw = new Set, Py = null, (0, xw.r)(new Map), ve.clear();
          for (const ss of cQ) ss();
          Ns.dispose(), DQ.dispose(), cs.dispose(), Cs.dispose(), KQ.dispose(), lQ.dispose(Ms), ms.dispose(Ms), is.dispose(Ms), Xs.dispose(Ms), os.dispose(Ms), Ps.dispose(), Ss.dispose(), qs.dispose(), Vs.dispose(), Es.dispose(), Ws.dispose(), FQ.dispose(), vQ.dispose(), HQ.dispose(), fQ.dispose(Ms), TQ.dispose(Ms), QQ.dispose(), aQ.dispose(), ys.clear()
        },
        onAfterRender: (ss, Qs) => {
          var fs, Ts, ws;
          try {
            As.onAfterRender(Qs)
          } catch (vs) {
            console.error("Error drawing BAF2 belt items", vs)
          }
          try {
            UQ.onAfterRender(Ms, Ds)
          } catch (vs) {
            console.error("Error drawing BAF2 jet flames", vs)
          }
          kQ || (kQ = !0, ys.send("baf2clientready"));
          const Ks = Ms.getPositionView(Ds);
          Bs.onAfterRender(Qs, Ks, as), Ls.onAfterRender(Qs, Ks, as, Os), Us.run(as), KQ.onAfterRender(Ms, Ks), lQ.onAfterRender(Ms, Ks), ds.onAfterRender(Ms, Ks), ms.onAfterRender(Ms, Ks), is.onAfterRender(Ms, Ds, Ks), Xs.onAfterRender(Ms, Ds, Ks), os.onAfterRender(Ms, Ds), Ss.onAfterRender(Ms, Ks), Ns.onPlayerY(Ks[1]), fQ.onAfterRender(Ms), TQ.onAfterRender(Ms, Ds, Ks);
          const Fs = Ms.getTargetedBlock();
          DQ.onAfterRender(Ms, Ds, null !== (fs = null === Fs || void 0 === Fs ? void 0 : Fs.nss) && void 0 !== fs ? fs : 0, null !== (Ts = null === Fs || void 0 === Fs ? void 0 : Fs.position) && void 0 !== Ts ? Ts : null), aQ.onAfterRender(Ms, Qs), Zs.onMining(function(ss, Qs) {
            var fs, Ts;
            const ws = ss.getMiningBlock();
            if (!ws) return null;
            const Ds = (0, rs.g)(ss.getBlockId(ws[0], ws[1], ws[2])),
              Ks = null !== (fs = null === (Ts = ss.WTs(Qs)) || void 0 === Ts ? void 0 : Ts.name) && void 0 !== fs ? fs : null,
              ls = ss.getItemStat(Qs, Ds.split("|")[0], "harvestLevel");
            return {
              block: Ds,
              x: ws[0],
              y: ws[1],
              z: ws[2],
              Vl: Ks,
              level: ls
            }
          }(Ms, Ds), Ms.isMining(), performance.now()), "dropMap" === (null === (ws = ls.get()) || void 0 === ws ? void 0 : ws.kind) && mT(Ks[1]) && jQ()
        },
        onPlayerChangeBlock: (ss, Qs, fs, Ts, ws, Ks) => {
          ss === Ds && function(ss, Qs, fs, Ts, ws, Ds, Ks) {
            const ls = ry(Ds, Ks, ss.isPlayerCrouching(Qs));
            if (null === ls) return;
            if (ss.xM(fs, Ts, ws, ls), !ss.getClientOption(Qs, "canPickUpItems")) return;
            const Fs = Ff[ls.split("|")[0]];
            var vs, Us, Hs;
            void 0 !== Fs && (vs = ss.getInventoryItems(), Us = Fs, Hs = UO.i.maxItemStackSize, ss.getInventoryFreeSlotCount(Qs) > 0 || vs.some((ss => null !== ss && ss.name === Us && null !== ss.amount && ss.amount < Hs))) && ss.playSound(Qs, (0, fe.f)("pickUp"), .5, 1)
          }(Ms, ss, Qs, fs, Ts, ws, Ks)
        },
        onPlayerAltAction: (ss, Qs, fs, Ts, ws) => {
          var Ks, ls;
          if (!Ms.getClientOption(Ds, "canPickUpItems")) return;
          const Fs = null !== (Ks = null === (ls = Ms.WTs(Ds)) || void 0 === ls ? void 0 : ls.name) && void 0 !== Ks ? Ks : null,
            vs = function(ss, Qs) {
              const fs = ss.split("|")[0];
              return hs(fs) && Qs !== vw && "Sky Pack" !== Qs ? fs : null
            }(ws, Fs);
          if (null !== vs) return void(OQ.tap(vs, performance.now()) && Ry(Ms, Ds, vs, Ns));
          if (!zT(Fs)) return;
          const Us = AQ.isNewPress(performance.now()),
            Hs = function(ss, Qs, fs) {
              return !zT(Qs) || fs ? null : ST(ss)
            }(ws, Fs, Ms.isPlayerCrouching(Ds));
          null !== Hs && Us && Ms.xM(Qs, fs, Ts, Hs)
        },
        onPlayerAttemptAltAction: (ss, Qs, fs, Ts, ws) => {
          if (function(ss, Qs, fs, Ts, ws) {
              "Workbench" === Ts.split("|")[0] && ss.getClientOption(fs, "canCraft") && (Wy.open("Workbench", ws.get(), Xy(ss)), Qs.send("baf2station Workbench"))
            }(Ms, ys, Ds, ws, Ns), Qe(Ms, Ds, ws)) return "preventAction";
          ks.onAltAction(Ms, Ds, ws)
        },
        onReceivedMessageFromServer: (ss, Qs) => {
          if ("baf2MachineStatus" === ss) {
            var fs, Ts, ws, vs, Us, Hs, as, Os, es, Gs, ks, hs, Zs, ds, rs, ps;
            const ss = Qs,
              Ds = ss.baf2MachineTaught;
            Ks.set(ss.baf2MachinePos, {
              status: ss.baf2MachineStatus,
              power: null !== (fs = ss.baf2MachinePower) && void 0 !== fs ? fs : null,
              opLeftMs: null !== (Ts = ss.baf2MachineOpLeftMs) && void 0 !== Ts ? Ts : null,
              dug: ss.baf2MachineYield ? {
                item: ss.baf2MachineYield,
                name: ns([ss.baf2MachineYield])[ss.baf2MachineYield]
              } : null,
              powerCap: null !== (ws = ss.baf2MachinePowerCap) && void 0 !== ws ? ws : null,
              powerRates: null !== (vs = ss.baf2MachinePowerRates) && void 0 !== vs ? vs : null,
              coupled: !0 === ss.baf2MachineCoupled,
              couplerLevel: null !== (Us = ss.baf2MachineCoupler) && void 0 !== Us ? Us : 1,
              taught: Ds,
              taughtName: Ds ? ns([Ds])[Ds] : null,
              tier: null !== (Hs = ss.baf2MachineTier) && void 0 !== Hs ? Hs : null,
              input: null !== (as = ss.baf2MachineInput) && void 0 !== as ? as : null,
              inertCoupler: null !== (Os = ss.baf2MachineInertCoupler) && void 0 !== Os ? Os : null,
              inputShort: null !== (es = ss.baf2MachineInputShort) && void 0 !== es ? es : null,
              field: null !== (Gs = ss.baf2MachineField) && void 0 !== Gs ? Gs : null,
              noSeeds: !0 === ss.baf2MachineNoSeeds,
              fuelFed: !0 === ss.baf2MachineFuelFed,
              fuelFeeds: !0 === ss.baf2MachineFuelFeeds,
              coreFull: !0 === ss.baf2MachineCoreFull,
              waterUnpowered: !0 === ss.baf2MachineWaterUnpowered,
              powerShort: !0 === ss.baf2MachinePowerShort,
              powerWait: !0 === ss.baf2MachinePowerWait,
              reactorPowered: !0 === ss.baf2MachineReactorPowered,
              fuelLeftMs: null !== (ks = ss.baf2MachineFuelLeftMs) && void 0 !== ks ? ks : null,
              burning: null !== (hs = ss.baf2MachineBurning) && void 0 !== hs ? hs : null,
              fuelKeep: null !== (Zs = ss.baf2MachineFuelKeep) && void 0 !== Zs ? Zs : null,
              water: null !== (ds = ss.baf2MachineWater) && void 0 !== ds ? ds : null,
              farm: null !== (rs = ss.baf2MachineFarm) && void 0 !== rs ? rs : null,
              cryo: null !== (ps = ss.baf2MachineCryo) && void 0 !== ps ? ps : null
            })
          } else if ("baf2StationOpen" === ss) {
            const ss = Qs.baf2Station;
            OQ.consumeServerOpen(ss, performance.now()) || Ry(Ms, Ds, ss, Ns)
          } else if ("baf2Power" === ss) {
            const ss = Qs;
            ts.set(ss), ss.baf2PowerOpen && (GQ({
              kind: "power"
            }), (0, Nw.y)())
          } else if (ss === sQ.v) {
            const ss = Qs;
            Is.set(ss), ss.baf2WaterOpen && (GQ({
              kind: "water"
            }), (0, Nw.y)())
          } else if ("baf2RxPlans" === ss) {
            var xs, ms, is;
            const ss = Qs;
            qs.uM(ss);
            const fs = new Set(ss.baf2RxPlanList.map((ss => {
              let [Qs, fs, Ts] = ss;
              return `${Qs},${fs},${Ts}`
            })));
            Ws.retain(fs);
            const Ts = null === (xs = ls.get()) || void 0 === xs ? void 0 : xs.kind,
              ws = "reactor" === Ts ? null === (ms = Vs.get()) || void 0 === ms ? void 0 : ms.status.baf2RxAt : "battery" === Ts ? null === (is = Es.get()) || void 0 === is ? void 0 : is.status.baf2BatAt : void 0;
            ws && CQ.has(ws.join(",")) && !fs.has(ws.join(",")) && jQ(), CQ = fs
          } else if ("baf2RxStatus" === ss) {
            const ss = Qs;
            Vs.set(ss), ss.baf2RxOpen && (GQ({
              kind: "reactor"
            }), (0, Nw.y)())
          } else if ("baf2BatStatus" === ss) {
            const ss = Qs;
            Es.set(ss), ss.baf2BatOpen && (GQ({
              kind: "battery"
            }), (0, Nw.y)())
          } else if ("baf2RxAlarm" === ss) Ws.uM(Qs);
          else if ("baf2Bomb" === ss) Ps.uM(Qs, Ms.getPositionView(Ds));
          else if ("baf2Fallout" === ss) Ss.uM(Qs);
          else if ("baf2ColBeams" === ss) QQ.onBeams(Qs);
          else if ("baf2ColStatus" === ss) {
            const ss = Qs;
            var Ys, gs;
            if (QQ.onStatus(ss), ss.baf2ColOpen) QQ.onOpen(null !== (Ys = null === (gs = Ms.WTs(Ds)) || void 0 === gs ? void 0 : gs.name) && void 0 !== Ys ? Ys : null), GQ({
              kind: "collider"
            }), (0, Nw.y)()
          } else if ("baf2Terminal" === ss) {
            const ss = Qs;
            var bs;
            if (us.apply(ss)) ss.baf2TermReset && (GQ({
              kind: "terminal"
            }), (0, Nw.y)());
            else "terminal" === (null === (bs = ls.get()) || void 0 === bs ? void 0 : bs.kind) && (ls.set(null), (0, Nw.k)())
          } else if ("baf2Core" === ss) {
            var Xs;
            const ss = Qs;
            if (Fs(!0 === ss.baf2CoreNuclear), function(ss, Qs) {
                return "core" === (null === ss || void 0 === ss ? void 0 : ss.kind) && Qs.baf2CoreTier > ss.core.message.baf2CoreTier
              }(ls.get(), ss)) return void(0, Nw.k)();
            if (ss.baf2CoreRefresh && "core" !== (null === (Xs = ls.get()) || void 0 === Xs ? void 0 : Xs.kind)) return;
            GQ({
              kind: "core",
              core: le(ss, ns)
            }), ss.baf2CoreRefresh || (0, Nw.y)()
          } else if ("baf2WrenchUndo" === ss) {
            const {
              baf2WrenchPos: ss,
              baf2WrenchBlock: fs
            } = Qs;
            Ms.xM(ss[0], ss[1], ss[2], fs)
          } else if ("baf2Toast" === ss) {
            const ss = Qs;
            zs.heard(performance.now(), ss.baf2ToastMs), cs.show(ss)
          } else if ("baf2Area" === ss) Cs.arrive(Qs, null !== ls.get());
          else if ("baf2Quest" === ss) {
            const ss = Qs;
            Fs(!0 === ss.baf2QuestNuclear), Ns.set(ss, function(ss, Qs) {
              var fs, Ts, ws, Ds, Ks;
              const ls = [];
              for (const [, , Us, , , , , , Hs, as] of ss.baf2QuestSteps) null !== Us && ls.push(Us), ls.push(...null !== Hs && void 0 !== Hs ? Hs : [], ...null !== as && void 0 !== as ? as : []);
              ss.baf2QuestReward && ls.push(ss.baf2QuestReward);
              const Fs = null === (fs = ss.baf2QuestSide) || void 0 === fs ? void 0 : fs[2][2];
              Fs && ls.push(Fs), ls.push(...null !== (Ts = null === (ws = ss.baf2QuestSide) || void 0 === ws ? void 0 : ws[2][8]) && void 0 !== Ts ? Ts : [], ...null !== (Ds = null === (Ks = ss.baf2QuestSide) || void 0 === Ks ? void 0 : Ks[2][9]) && void 0 !== Ds ? Ds : []);
              for (const [Us] of null !== (vs = ss.baf2QuestAlso) && void 0 !== vs ? vs : []) {
                var vs;
                ls.push(Us)
              }
              return Qs(ls)
            }(ss, ns)), Sy(ss.baf2QuestTier)
          } else if ("baf2Route" === ss) ! function(ss, Qs) {
            let {
              baf2RouteCells: fs,
              baf2RouteInto: Ts
            } = Qs;
            0 !== fs.length && Ts ? ss.setRouteChevrons({
              cells: fs.map(((ss, Qs) => {
                const [ws, , Ds] = function(ss, Qs, fs) {
                  const Ts = fs + 1 < ss.length ? ss[fs + 1] : Qs;
                  return [Ts[0] - ss[fs][0], 0, Ts[2] - ss[fs][2]]
                }(fs, Ts, Qs);
                return {
                  pos: ss,
                  way: [ws, Ds]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : ss.setRouteChevrons(null)
          }(Ms, Qs);
          else if ("baf2QuestBook" === ss) Ns.setBook(Qs);
          else if ("baf2Stalls" === ss) Bs.set(Qs.baf2StallCells);
          else if (ss === yf.l) As.onMoves(Qs);
          else if (ss === yf.i) As.onLines(Qs);
          else if ("baf2Labels" === ss) Ls.uM(Qs);
          else if ("baf2DropMap" === ss) GQ({
            kind: "dropMap",
            dropMap: Qs
          }), (0, Nw.y)();
          else if ("baf2Islands" === ss) {
            var os, fQ;
            const ss = Qs;
            if (ys.syncIslandEdits(ss.baf2IslandsAnswered), !ss.baf2IslandsOpen && "islands" !== (null === (os = ls.get()) || void 0 === os ? void 0 : os.kind)) return;
            if (ss.baf2IslandsOpen) {
              var TQ, wQ;
              const Qs = Gw.d.get("openEverythingMenuName"),
                fs = ys.sent() >= yQ,
                Ts = "other" !== (AQ = {
                  askedAtMs: MQ,
                  askSent: fs,
                  reaskedAtMs: eQ,
                  nowMs: Date.now(),
                  panel: null !== (TQ = null === (wQ = ls.get()) || void 0 === wQ ? void 0 : wQ.kind) && void 0 !== TQ ? TQ : null,
                  inGameMenu: Gw.d.get("openInGameMenuName"),
                  everythingMenu: null === Qs ? null : Qs === Bf.p.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== ss.baf2IslandsFocusInvite
                }).everythingMenu && (!!AQ.focusInvite || "islands" === AQ.panel && "clientGame" === AQ.inGameMenu || !(AQ.nowMs - AQ.reaskedAtMs < Lv) && (AQ.askSent && AQ.nowMs - AQ.askedAtMs < Lv ? "core" === AQ.panel && "clientGame" === AQ.inGameMenu && null === AQ.everythingMenu : "shop" === AQ.everythingMenu || null === AQ.inGameMenu));
              if (fs && (MQ = -1 / 0), eQ = -1 / 0, !Ts) return void NQ()
            }
            const fs = (KQ = ss.baf2IslandsOpen, lQ = "islands" === (null === (fQ = ls.get()) || void 0 === fQ ? void 0 : fQ.kind), aQ = nQ, BQ = Date.now(), KQ && !lQ && BQ - aQ < Lv);
            GQ({
              kind: "islands",
              islands: ss,
              arrivedAtMs: Date.now(),
              backToCore: dv(ls.get())
            }), fs && (nQ = -1 / 0, eQ = Date.now(), ys.send(Rs)), ss.baf2IslandsOpen && ("clientGame" !== Gw.d.get("openInGameMenuName") && (0, jw.c)(), (0, Nw.y)())
          } else if ("baf2CoopTransfer" === ss) {
            var DQ;
            const ss = Qs;
            ss.baf2TransferOn ? (GQ({
              kind: "transfer",
              transfer: ss,
              arrivedAtMs: Date.now()
            }), (0, Nw.y)()) : "transfer" === (null === (DQ = ls.get()) || void 0 === DQ ? void 0 : DQ.kind) && (0, Nw.k)()
          } else "baf2IslandLeft" === ss ? (Cs.dropHeld(), null !== ls.get() && jQ(), "inventory" === Gw.d.get("openInGameMenuName") && (0, jw.c)()) : "baf2Arc" === ss ? FQ.uM(Ms, Qs) : "baf2Blade" === ss ? vQ.onBlade(Ms, Qs) : "baf2JetFlame" === ss ? UQ.uM(Ms, Qs) : "baf2GearPower" === ss && HQ.uM(Qs);
          var KQ, lQ, aQ, BQ, AQ
        }
      };
      return hQ
    }
  },
  40500: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      f: () => ls
    });
    var Ts = fs(351),
      ws = fs(35737),
      Ds = fs(4740);

    function Ks(ss) {
      const Qs = (0, Ds.e)(ss);
      return (0, Ts.lc)(ss, void 0 === Qs ? void 0 : (0, ws.displayNameOf)(Qs))
    }

    function ls(ss, Qs) {
      return ss(Ks(Qs))
    }
  },
  40528: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs) {
      const Ts = new Set,
        ws = new ResizeObserver(fs),
        Ds = () => {
          const Qs = new Set(document.querySelectorAll(ss));
          let Ds = !1;
          for (const ss of Ts) Qs.has(ss) || (ws.unobserve(ss), Ts.delete(ss), Ds = !0);
          for (const ss of Qs) Ts.has(ss) || (ws.observe(ss), Ks.observe(ss, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Ts.add(ss));
          Ds && fs()
        },
        Ks = new MutationObserver((Qs => {
          Qs.some((ss => "attributes" === ss.type)) && fs(), Qs.some((Qs => function(ss, Qs, fs) {
            if ("childList" !== ss.type) return !1;
            for (const Ts of ss.addedNodes)
              if (Ts instanceof Element && (Ts.matches(Qs) || Ts.querySelector(Qs))) return !0;
            for (const Ts of ss.removedNodes)
              if (Ts instanceof Element)
                for (const ss of fs)
                  if (Ts.contains(ss)) return !0;
            return !1
          }(Qs, ss, Ts))) && Ds()
        }));
      Ks.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const ls of Qs) ws.observe(ls);
      return window.addEventListener("resize", fs), Ds(), fs(), () => {
        ws.disconnect(), Ks.disconnect(), window.removeEventListener("resize", fs)
      }
    }
    fs.d(Qs, {
      e: () => Ts
    })
  },
  40515: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls
    });
    var Ts = fs(40512);
    const ws = 5,
      Ds = [0, 0, 0],
      Ks = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function ls(ss, Qs, fs, ls, Fs, vs) {
      let [Us, Hs, as] = ls;
      const Bs = (Us + .5 - fs[0]) ** 2 + (Hs - fs[1]) ** 2 + (as + .5 - fs[2]) ** 2;
      let Os = null;
      Bs <= vs ** 2 && (Ds[0] = Us + .5, Ds[1] = Hs + Fs, Ds[2] = as + .5, Os = Qs.projectWorldPosToViewport(Ds));
      const As = null !== Os && Os.x > -ws && Os.x < 100 + ws && Os.y > -ws && Os.y < 100 + ws;
      return (0, Ts.f)(ss, !As), As ? (Ks.x = Os.x, Ks.y = Os.y, Ks.distSq = Bs, Ks) : null
    }
  },
  40509: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      f: () => ls,
      h: () => Ks
    });
    var Ts = fs(807);
    const ws = "(max-height: 420px), (max-width: 650px)";

    function Ds() {
      return (0, Ts.b)(ws)
    }

    function Ks(ss) {
      return (0, Ts.h)(ws, ss)
    }

    function ls() {
      return (0, Ts.f)(ws)
    }
  },
  40512: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      f: () => Ds
    });
    const Ts = new WeakMap;

    function ws(ss) {
      let Qs = Ts.get(ss);
      return Qs || (Qs = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, Ts.set(ss, Qs)), Qs
    }

    function Ds(ss, Qs) {
      const fs = ws(ss);
      fs.hidden !== Qs && (fs.hidden = Qs, ss.hidden = Qs)
    }

    function Ks(ss, Qs, fs) {
      const Ts = ws(ss);
      Ts.x === Qs && Ts.y === fs || (Ts.x = Qs, Ts.y = fs, ss.style.translate = `${Qs}vw ${fs}vh`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);