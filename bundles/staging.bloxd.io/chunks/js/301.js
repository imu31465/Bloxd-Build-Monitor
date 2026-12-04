export const id = 301;
export const ids = [301];
export const modules = {
  41798: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs,
      e: () => Ys,
      h: () => Xs,
      l: () => Es,
      n: () => Ns,
      o: () => Ks,
      q: () => qs
    });
    const fs = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Bs = [0, 1, 2, 0, 2, 3],
      Gs = [4, 5];

    function Ys(ss, ds, xs, fs, Bs) {
      for (let Ys = 0; Ys < 6; Ys++) Gs.includes(Ys) === Bs && ws(ss, ds, xs, fs, Ys)
    }

    function Xs(ss, ds, xs, fs) {
      for (let Bs = 0; Bs < 6; Bs++) ws(ss, ds, xs, fs, Bs)
    }

    function rs(ss, ds, xs, fs, Bs) {
      for (let Gs = 0; Gs < 3; Gs++) {
        const [Ys, rs] = [(Gs + 1) % 3, (Gs + 2) % 3];
        for (const Es of [-1, 1])
          for (const qs of [-1, 1]) {
            const Ns = [xs[0], xs[1], xs[2]];
            Ns[Ys] += Es * fs[Ys] / 2, Ns[rs] += qs * fs[rs] / 2;
            const Ks = [Bs, Bs, Bs];
            Ks[Gs] = fs[Gs] + Bs, Xs(ss, ds, Ns, Ks)
          }
      }
    }

    function Es(ss, ds, xs, Gs, Ys) {
      for (let Xs = 0; Xs < 6; Xs++)
        for (const rs of [0, 1]) {
          const [Es, qs, Ns] = [rs + 2, rs + 1, (rs + 3) % 4], Ks = ss.length / 3;
          for (const [ds, Bs] of [
              [rs, qs],
              [Es, qs],
              [Es, Ns],
              [rs, Ns]
            ])
            for (let rs = 0; rs < 3; rs++) {
              const Es = fs[3 * (4 * Xs + ds) + rs],
                qs = fs[3 * (4 * Xs + Bs) + rs];
              ss.push((Es + (qs - Es) * Ys) * Gs / 2 + xs[rs])
            }
          for (const ss of Bs) ds.push(Ks + ss)
        }
    }

    function qs(ss, ds, xs) {
      const fs = [ds[0] - ss[0], ds[1] - ss[1], ds[2] - ss[2]],
        Bs = [(ss[0] + ds[0]) / 2, (ss[1] + ds[1]) / 2, (ss[2] + ds[2]) / 2],
        Gs = [];
      for (let Ys = 0; Ys < 3; Ys++) {
        const Xs = (Ys + 1) % 3,
          rs = (Ys + 2) % 3;
        for (const Es of [ss[Xs], ds[Xs]])
          for (const qs of [ss[rs], ds[rs]]) {
            const ss = [0, 0, 0],
              ds = [xs, xs, xs];
            ss[Ys] = Bs[Ys], ds[Ys] = fs[Ys] + xs, ss[Xs] = Es, ss[rs] = qs, Gs.push([ss, ds])
          }
      }
      return Gs
    }

    function Ns(ss, ds, xs) {
      const fs = ds[0][0],
        Bs = [],
        Gs = [];
      for (const [Ys, rs] of ds) Xs(Bs, Gs, [Ys[0] - fs[0], Ys[1] - fs[1], Ys[2] - fs[2]], rs);
      return ss.createGameMesh({
        positions: Bs,
        indices: Gs
      }, xs, fs)
    }

    function Ks(ss, ds, xs, fs) {
      const Bs = [],
        Gs = [];
      for (const [Ys, rs, Es, qs, Ns, Ks] of ds) Xs(Bs, Gs, [qs + .5, Ns + .5, Ks + .5], [Ys, rs, Es]);
      return ss.createGameMesh({
        positions: Bs,
        indices: Gs
      }, xs, fs)
    }

    function ws(ss, ds, xs, Gs, Ys) {
      let [Xs, rs, Es] = xs, [qs, Ns, Ks] = Gs;
      const ws = ss.length / 3;
      for (let Bs = 4 * Ys; Bs < 4 * Ys + 4; Bs++) ss.push(fs[3 * Bs] * qs / 2 + Xs, fs[3 * Bs + 1] * Ns / 2 + rs, fs[3 * Bs + 2] * Ks / 2 + Es);
      for (const fs of Bs) ds.push(ws + fs)
    }
  },
  41744: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => aV
    });
    var fs = xs(66);
    const Bs = [{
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
      Gs = 10;
    let Ys = !0;

    function Xs() {
      return Ys
    }

    function rs(ss) {
      Ys = ss
    }
    const Es = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function qs() {
      return Ys ? Bs.length : Gs
    }

    function Ns(ss) {
      var ds, xs;
      return null !== (ds = null === (xs = Bs[ss - 1]) || void 0 === xs ? void 0 : xs.reactorTier) && void 0 !== ds ? ds : 0
    }

    function Ks(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ns(ss) > 0;
      return xs && !Ys ? "hidden" : ss <= ds ? "open" : xs ? ds < 5 ? "hidden" : ds < Gs ? "teaser" : "locked" : "locked"
    }

    function ws(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: fs,
        n: Bs
      } = Fs(ss);
      return {
        key: ds[fs],
        params: {
          [fs]: xs ? String(Bs) : Bs
        }
      }
    }
    const Ls = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function Vs(ss, ds) {
      return Ns(ss) > 0 && ds < Gs
    }

    function Fs(ss) {
      const ds = Ns(ss);
      if (ds > 0) return {
        kind: "atomic",
        n: ds,
        short: `A${ds}`
      };
      const xs = function(ss) {
        return ss >= 6 && ss <= 10 ? ss - 6 + 1 : 0
      }(ss);
      return xs > 0 ? {
        kind: "stage",
        n: xs,
        short: `S${xs}`
      } : {
        kind: "tier",
        n: ss,
        short: String(ss)
      }
    }

    function is(ss) {
      return Bs[Math.max(1, Math.min(ss, Bs.length)) - 1]
    }

    function Os(ss, ds) {
      return ss < ds ? function(ss) {
        var ds;
        return null !== (ds = Bs[ss]) && void 0 !== ds ? ds : null
      }(ss) : null
    }
    const ps = "baf2CoreRequest";

    function us(ss) {
      var ds;
      return null !== (ds = ss.baf2CoreOpen) && void 0 !== ds ? ds : Gs
    }
    const gs = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function es(ss) {
      return gs.includes(ss)
    }
    const Rs = (ss, ds) => ds.map((ds => [ds, [ss]])),
      Ss = Object.fromEntries([...Rs("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...Rs("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...Rs("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...Rs("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...Rs("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...Rs("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...Rs("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...Rs("Parts Bench", ["Focus Lens"]), ...Rs("Machine Bench", ["Laser", "Collider"]), ...Rs("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...Rs("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...Rs("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...Rs("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...Rs("Tool Bench", ["Mob Cage"]), ...Rs("Tool Bench", ["Pocket Terminal"]), ...Rs("Tool Bench", ["Comet Beacon"]), ...Rs("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function bs(ss) {
      var ds;
      return null !== (ds = Ss[ss]) && void 0 !== ds ? ds : ["Workbench"]
    }

    function Ws(ss) {
      return bs(ss)[0]
    }
    Bs.slice(1).map(((ss, ds) => `Core Tier ${ds+2}`));
    var cs = xs(11351);
    const Hs = ["on", "hud", "off"];

    function vs(ss) {
      return "on" === ss
    }
    const Us = "baf2RxRequest";

    function Ts(ss, ds) {
      for (var xs = arguments.length, fs = new Array(xs > 2 ? xs - 2 : 0), Bs = 2; Bs < xs; Bs++) fs[Bs - 2] = arguments[Bs];
      return {
        baf2RxAt: [ss[0], ss[1], ss[2]],
        baf2RxVerb: ds,
        baf2RxArgs: fs
      }
    }
    const ys = 2,
      Zs = 4,
      Cs = 8,
      As = 16,
      zs = 32,
      as = 64,
      ls = 128,
      os = 256,
      ms = 512;
    var Is = xs(456);
    const Qs = "Mob Farm",
      ks = {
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
      Ps = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      ns = {
        1: 20,
        2: 60,
        3: 120
      },
      Ms = "Caged ",
      ts = " Spawner Block";

    function hs(ss) {
      return `lifeform:${(0,Is.Re)(ss)}`
    }

    function Ds(ss) {
      if (!ss) return null;
      if (ss.startsWith(Ms)) {
        const ds = ss.slice(6);
        return Ps.includes(ds) ? ds : null
      }
      if (ss.endsWith(ts)) {
        const ds = ss.slice(0, -14);
        return void 0 !== ks[ds] ? ds : null
      }
      return null
    }

    function sj(ss) {
      return !0 === ss.mobFarm
    }

    function jj(ss, ds) {
      return ns[ks[ds]] * ss.opMs / 1e3
    }
    const dj = new Map;
    const xj = "baf2IslandsRequest",
      fj = "baf2CoopRequest";

    function Jj(ss) {
      const ds = Bs.findIndex((ds => ds.unlocks.includes(ss)));
      return ds < 0 ? 1 : ds + 1
    }

    function Bj(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    var Gj = xs(41677);
    const Yj = "baf2TerminalRequest";

    function Xj(ss, ds) {
      const xs = "number" === typeof ss ? ss : "one" === ss ? 1 : "stack" === ss ? 99 : ds;
      return Math.min(ds, xs)
    }
    const rj = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Ej(ss) {
      return [0, 1, 2, 3].map((ds => 0 !== (ss & 1 << ds)))
    }

    function qj(ss) {
      const ds = [];
      for (let xs = 8; xs + 2 < ss.length; xs += 3) ds.push([ss[xs], ss[xs + 1], ss[xs + 2]]);
      return {
        focus: [ss[0], ss[1], ss[2]],
        lasers: Ej(ss[3]),
        open: Ej(ss[4]),
        live: Ej(ss[5]),
        on: 1 === ss[6],
        state: rj[ss[7]],
        blockers: ds
      }
    }
    const Nj = "baf2ColRequest",
      Kj = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      wj = [{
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
    const Lj = "Biomass",
      Vj = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function Fj(ss) {
      return {
        input: Lj,
        inputAmount: 1,
        output: ss,
        outputAmount: 1
      }
    }
    const ij = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      Oj = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      pj = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      uj = function(ss, ds) {
        return {
          input: ss,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: ds,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      gj = function(ss, ds) {
        return {
          ...uj(ss, ds, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      ej = Oj.map((ss => gj(ss, "Biomass", 2))),
      Rj = {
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
          recipes: [uj("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), uj("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), uj("Raw Gold", "Gold Grit", 2), uj("Messy Stone", "Sand"), uj("Gravel", "Sand"), uj("Raw Voltite", "Voltite Dust", 2), uj("Moonstone", "Moonstone Dust", 4), uj("Wheat Seeds", "Fertiliser"), uj("Raw Uranium", "Uranium Grit", 2), gj("Mossy Messy Stone", "Sand"), ...ej],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [uj("Iron Grit", "Iron Bar"), uj("Copper Grit", "Copper Bar"), uj("Gold Grit", "Gold Bar"), uj("Raw Iron", "Iron Bar"), uj("Raw Copper", "Copper Bar"), uj("Raw Gold", "Gold Bar"), uj("Sand", "Glass"), uj("Messy Stone", "Stone"), ...Is.xd.map((ss => uj(ss, "Charcoal", 1, 4))), uj("Wheat", "Bread", 1, 2), ...Oj.map(((ss, ds) => gj(ss, pj[ds])))],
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
          recipes: [uj("Iron Bar", "Iron Plate"), uj("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [uj("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [uj("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [uj("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), uj("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), uj("Raw Gold", "Gold Grit", 3), uj("Raw Voltite", "Voltite Dust", 3), uj("Messy Stone", "Sand", 2), uj("Gravel", "Sand", 2), uj("Moonstone", "Moonstone Dust", 6), uj("Raw Uranium", "Uranium Grit", 3), gj("Mossy Messy Stone", "Sand", 2), ...ej],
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
          table: Kj
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [uj("Coal", "Diamond", 1, 24), uj("Voltite Dust", "Moonstone", 1, 12)],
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
        ...Gj.k
      },
      Sj = {
        Crusher: [uj("Spent Pellet", "Glow Dust"), uj("Wheat Seeds", "Biomass"), uj("Wheat", "Biomass"), uj("Dead Bush", "Biomass"), uj("Dusk Moss", "Biomass"), uj("Rotten Flesh", "Biomass"), uj("Bone", "Biomass", 2)],
        "Shatter Mill": [uj("Spent Pellet", "Glow Dust"), uj("Wheat Seeds", "Biomass"), uj("Wheat", "Biomass"), uj("Dead Bush", "Biomass"), uj("Dusk Moss", "Biomass"), uj("Rotten Flesh", "Biomass"), uj("Bone", "Biomass", 2), ...Is.xd.map((ss => uj(ss, "Biomass")))],
        Smelter: [uj("Biomass", "Fertiliser", 2)],
        Press: [uj("Coal", "Graphite", 1, 4)]
      },
      bj = "Power Coupler",
      Wj = "Advanced Coupler",
      cj = "Nova Coupler",
      Hj = [{
        item: bj,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Wj,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: cj,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const vj = new Map;

    function Uj(ss) {
      var ds, xs;
      return null !== (ds = null !== (xs = ss.fuelSlot) && void 0 !== xs ? xs : ss.couplerSlot) && void 0 !== ds ? ds : null
    }

    function Tj(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!ss.couplable) throw new Error(`${ss.kind} takes no Power Coupler`);
      let xs = vj.get(ss);
      xs || (xs = [], vj.set(ss, xs));
      let fs = xs[ds];
      if (!fs) {
        var Bs;
        const {
          divisor: Gs,
          powerPerS: Ys
        } = Hj[ds - 1], Xs = ss.opMs / Gs, rs = void 0 !== ss.fluidMade || void 0 !== ss.cryoMade ? ss.powerPerOp : Ys * Xs / 1e3;
        fs = {
          ...ss,
          fuelSlot: null,
          couplerSlot: null !== (Bs = Uj(ss)) && void 0 !== Bs ? Bs : void 0,
          opMs: Xs,
          powerPerOp: rs,
          coupled: !0
        }, ds > 1 && (fs = {
          ...fs,
          couplerLevel: ds
        }), xs[ds] = fs
      }
      return fs
    }
    const yj = new Map;
    const Zj = new Map;

    function Cj(ss, ds) {
      if (null === ds || (xs = ds, !Vj.includes(xs))) return ss;
      var xs;
      let fs = Zj.get(ds);
      return fs || (fs = {
        ...ss,
        recipes: [Fj(ds)]
      }, Zj.set(ds, fs)), fs
    }

    function Aj(ss) {
      return !0 === ss.synth
    }
    const zj = (ss, ds, xs, fs) => ({
        output: ss,
        outputAmount: ds,
        tier: xs,
        inputs: fs.map((ss => {
          let [ds, xs] = ss;
          return {
            item: ds,
            amount: xs
          }
        }))
      }),
      aj = Object.fromEntries([zj("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), zj("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), zj("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), zj("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), zj("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), zj("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), zj("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), zj("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), zj("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), zj("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), zj("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), zj("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), zj("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), zj("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), zj("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), zj("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), zj("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), zj("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), zj("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), zj("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), zj("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), zj("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), zj("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), zj("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), zj("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), zj("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), zj("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), zj("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), zj("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), zj("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((ss => [ss.output, ss]))),
      lj = new Map;

    function oj(ss, ds) {
      let xs = Rj[ss];
      if (ds.atomic && (xs = function(ss) {
          const ds = Sj[ss.kind];
          if (!ds) return ss;
          let xs = yj.get(ss.kind);
          if (!xs) {
            const fs = new Set(ds.map((ss => ss.input))),
              Bs = ss.recipes.filter((ss => !fs.has(ss.input)));
            xs = {
              ...ss,
              recipes: [...Bs, ...ds]
            }, yj.set(ss.kind, xs)
          }
          return xs
        }(xs)), xs.synth) return Cj(xs, ds.taught);
      if (ds.coupled && xs.couplable) return Tj(xs, ds.level);
      const fs = xs.inputSlots && null !== ds.taught ? aj[ds.taught] : void 0;
      if (!fs) return xs;
      const Bs = `${ss}|${fs.output}`;
      let Gs = lj.get(Bs);
      return Gs || (Gs = {
        ...xs,
        bench: fs
      }, lj.set(Bs, Gs)), Gs
    }
    const mj = ["Diamond", "Moonstone"];

    function Ij(ss) {
      return new Set(ss.flatMap((ss => ss.bonus ? [ss.output, ss.bonus.item] : [ss.output])).filter((ss => !mj.includes(ss))))
    }
    const Qj = Object.values(Rj).flatMap((ss => ss.recipes));
    Ij(Qj.filter((ss => !0 !== ss.nuclear))), Ij([...Qj.filter((ss => !0 === ss.nuclear)), ...Object.values(Sj).flat()]);

    function kj(ss) {
      return null === ss.inputSlot && void 0 === ss.inputSlots && void 0 === ss.powerMade && void 0 === ss.fluidMade && !ss.treeCutter && void 0 === ss.table
    }

    function Pj(ss) {
      return !0 === ss.treeCutter
    }
    const nj = ["Voltite Cell"];

    function Mj(ss) {
      var ds, xs;
      return null !== (ds = null === (xs = ss.fuels) || void 0 === xs ? void 0 : xs.some((ss => nj.includes(ss)))) && void 0 !== ds && ds
    }
    const tj = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(Is.xd.map((ss => [ss, 8e3]))),
        ...Object.fromEntries(Is._d.map((ss => [ss, 2e3]))),
        "Voltite Cell": 12e4
      },
      hj = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Dj = {
        "Uranium Deposit": 4e3
      };

    function sd(ss) {
      var ds;
      return null !== (ds = Object.keys(hj).find((ds => hj[ds] === ss))) && void 0 !== ds ? ds : null
    }

    function jd(ss) {
      return ij.includes(ss)
    }

    function dd(ss) {
      return !0 !== ss.nuclear || Xs()
    }
    var xd = xs(447);
    var fd = xs(11423),
      Jd = xs(11364),
      Bd = xs(11425),
      Gd = xs(11419);
    const Yd = "Reactor Controller",
      Xd = "Reactor Port",
      rd = "Battery Cell",
      Ed = ["fuel", "water", "waste"],
      qd = {
        fuel: Xd,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      Nd = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      Kd = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      wd = "Reactor Frame",
      Ld = "Reactor Glass",
      Vd = {
        edge: [wd],
        cap: [Ld, Xd],
        wall: [Ld, Xd],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [Yd]
      },
      Fd = {
        edge: [rd],
        cap: [rd],
        wall: [rd],
        inside: [rd],
        ctrl: [rd]
      },
      Od = ["edge", "cap", "wall", "inside"],
      pd = ["Reactor Slag"];

    function ud(ss) {
      return pd.includes(gd(ss))
    }

    function gd(ss) {
      const ds = ss.indexOf("|");
      return ds < 0 ? ss : ss.slice(0, ds)
    }

    function ed(ss) {
      return gd(ss) === Yd ? "reactor" : null
    }

    function Rd(ss) {
      return gd(ss) !== Xd ? null : ss.endsWith("|Water") ? "water" : ss.endsWith("|Waste") ? "waste" : "fuel"
    }

    function Sd(ss) {
      const ds = Rd(ss);
      return null === ds ? null : cd(qd[Ed[(Ed.indexOf(ds) + 1) % Ed.length]], function(ss) {
        return ss.includes(bd)
      }(ss))
    }
    const bd = "|meta|rot1|Formed",
      Wd = new Set([wd, Ld, Xd]);

    function cd(ss, ds) {
      var xs;
      const fs = gd(ss);
      if (!Wd.has(fs)) return ss;
      if (fs !== Xd) return ds ? fs + bd : fs;
      const Bs = null !== (xs = Rd(ss)) && void 0 !== xs ? xs : "fuel";
      return ds ? "fuel" === Bs ? fs + bd : `${fs}${bd}|${"water"===Bs?"Water":"Waste"}` : qd[Bs]
    }

    function Hd(ss, ds) {
      const xs = td(ss, ds);
      if ("Air" === xs) return !1;
      const fs = "reactor" === ss ? Vd : Fd;
      return Od.some((ss => fs[ss].includes(xs))) || "reactor" === ss && pd.includes(xs)
    }

    function vd(ss) {
      return Kd[ss]
    }

    function Ud(ss) {
      var ds;
      return null !== (ds = Nd[ss]) && void 0 !== ds ? ds : Nd[1]
    }

    function Td(ss) {
      const [ds, , xs] = Ud(ss);
      return [xs, 0, -ds]
    }

    function yd(ss, ds, xs, fs, Bs, Gs) {
      return {
        ctrl: [ss[0], ss[1], ss[2]],
        rot: Nd[ds] ? ds : 1,
        w: xs,
        h: fs,
        d: Bs,
        cu: Gs[0],
        cv: Gs[1]
      }
    }

    function Zd(ss, ds) {
      return "reactor" === ss ? [Math.floor((ds - 1) / 2), 0] : [0, 0]
    }

    function Cd(ss, ds, xs, fs, Bs) {
      let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss.rot;
      if (xs === ss.w && fs === ss.h && Bs === ss.d && Gs === ss.rot) return ss;
      const [Ys] = Zd(ds, ss.w);
      if (ss.cu === Ys && ss.cv <= 1) return yd(ss.ctrl, Gs, xs, fs, Bs, Zd(ds, xs));
      const Xs = (ss, ds) => Math.max(1, Math.min(ds, ss));
      return yd(ss.ctrl, Gs, xs, fs, Bs, [Xs(ss.cu, xs - 2), 0 === ss.cv ? 0 : Xs(ss.cv, fs - 2)])
    }
    const Ad = 11,
      zd = 2 * Ad + 1;
    new Uint8Array(zd * zd * zd);

    function ld(ss) {
      return ss.w * ss.h * ss.d
    }

    function od(ss) {
      const ds = Td(ss.rot);
      return [ss.ctrl[0] - ds[0] * ss.cu, ss.ctrl[1] - ss.cv, ss.ctrl[2] - ds[2] * ss.cu]
    }

    function md(ss) {
      return ss.cv * ss.d * ss.w + ss.cu
    }

    function Id(ss, ds) {
      const xs = ds % ss.w,
        fs = Math.floor(ds / ss.w) % ss.d;
      return [xs, Math.floor(ds / (ss.w * ss.d)), fs]
    }

    function Qd(ss, ds) {
      const [xs, fs, Bs] = Id(ss, ds), Gs = od(ss), Ys = Ud(ss.rot), Xs = Td(ss.rot);
      return [Gs[0] + Xs[0] * xs - Ys[0] * Bs, Gs[1] + fs, Gs[2] + Xs[2] * xs - Ys[2] * Bs]
    }

    function kd(ss, ds) {
      const xs = od(ss),
        fs = Ud(ss.rot),
        Bs = Td(ss.rot),
        Gs = ds[0] - xs[0],
        Ys = ds[2] - xs[2],
        Xs = Gs * Bs[0] + Ys * Bs[2],
        rs = -(Gs * fs[0] + Ys * fs[2]),
        Es = ds[1] - xs[1];
      return Xs < 0 || Xs >= ss.w || Es < 0 || Es >= ss.h || rs < 0 || rs >= ss.d ? -1 : (Es * ss.d + rs) * ss.w + Xs
    }

    function Pd(ss, ds) {
      if (ds === md(ss)) return "ctrl";
      const [xs, fs, Bs] = Id(ss, ds), Gs = 0 === fs || fs === ss.h - 1, Ys = Number(0 === xs || xs === ss.w - 1) + Number(Gs) + Number(0 === Bs || Bs === ss.d - 1);
      return Ys >= 2 ? "edge" : 1 === Ys ? Gs ? "cap" : "wall" : "inside"
    }

    function nd(ss, ds) {
      const [xs, fs, Bs] = Id(ss, ds);
      return 0 === xs || xs === ss.w - 1 || 0 === fs || fs === ss.h - 1 || 0 === Bs || Bs === ss.d - 1 ? -1 : ((fs - 1) * (ss.d - 2) + (Bs - 1)) * (ss.w - 2) + (xs - 1)
    }

    function Md(ss, ds) {
      const xs = ss.w - 2,
        fs = ss.d - 2,
        Bs = ds % xs + 1,
        Gs = Math.floor(ds / xs) % fs + 1;
      return ((Math.floor(ds / (xs * fs)) + 1) * ss.d + Gs) * ss.w + Bs
    }

    function td(ss, ds) {
      const xs = gd(ds);
      return "reactor" === ss && xs === Yd ? wd : xs
    }

    function hd(ss, ds, xs) {
      const fs = "ctrl" === ds ? gd(xs) : td(ss, xs);
      return ("reactor" === ss ? Vd : Fd)[ds].includes(fs) ? "ok" : "Air" === fs ? "missing" : Hd(ss, xs) ? "wrong" : "blocked"
    }

    function Dd(ss, ds) {
      return "battery" === ss ? rd : "inside" === ds ? null : function(ss, ds) {
        if ("inside" === ds || "ctrl" === ds || "battery" === ss) return null;
        return "edge" === ds ? wd : Ld
      }(ss, ds)
    }
    const sx = {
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
      jx = "Collider",
      dx = "Laser",
      xx = "Star Alloy",
      fx = "Glow Dust",
      Jx = [jx, "_Collider Focus"];

    function Bx(ss) {
      return Jx.indexOf(gd(ss))
    }

    function Gx(ss) {
      return gd(ss) === dx
    }

    function Yx(ss) {
      return [
        [ss[0], ss[1], ss[2]],
        [ss[0], ss[1] + 1, ss[2]]
      ]
    }
    const Xx = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function rx(ss, ds, xs) {
      const fs = Xx[ds];
      return [ss[0] + fs[0] * xs, ss[1], ss[2] + fs[2] * xs]
    }

    function Ex(ss, ds) {
      if (ds[1] !== ss[1]) return null;
      const xs = ds[0] - ss[0],
        fs = ds[2] - ss[2];
      if (0 !== xs === (0 !== fs)) return null;
      const Bs = Math.abs(xs + fs);
      if (Bs > sx.LASER_D) return null;
      return {
        dir: fs < 0 ? 0 : xs > 0 ? 1 : fs > 0 ? 2 : 3,
        FX: Bs
      }
    }

    function qx(ss, ds, xs) {
      const fs = ds => Math.abs(ss[0] - ds[0]) <= 1 && Math.abs(ss[1] - ds[1]) <= 1;
      return fs(ds) || fs(xs)
    }

    function Nx(ss, ds) {
      return function(ss, ds, xs, fs) {
        return [0, 1, 2, 3].map((Bs => {
          for (let Gs = 1; Gs <= sx.LASER_D; Gs++) {
            const Ys = rx(ss, Bs, Gs);
            if (qx([Ys[0], Ys[2]], ds, xs) || !fs(Ys)) return !1
          }
          return !0
        }))
      }(Yx(ss)[1], ds.spawnXZ, ds.coreXZ, (ss => ss[1] >= fd.o && ss[1] < fd.o + fd.s && ss[0] >= ds.minXZ[0] && ss[0] <= ds.maxXZ[0] && ss[2] >= ds.minXZ[1] && ss[2] <= ds.maxXZ[1]))
    }
    const Kx = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function wx(ss) {
      return Math.max(48 + 16 * ss, is(ss).machineAllowance)
    }
    const Lx = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Vx(ss) {
      const ds = ss.split("|")[0];
      return Lx.includes(ds) ? "Solar Panel" : ds === Bd.c ? "Fluid Pipe" : Bx(ds) >= 0 ? "Collider" : (xs = ds, Kx.includes(xs) ? ds : null);
      var xs
    }
    const Fx = "buildAFactory2Game:solarPanelDescription";
    const ix = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Ox(ss, ds) {
      var xs;
      return null !== (xs = ix.find((xs => {
        var fs;
        return (null !== (fs = ss.level(xs)) && void 0 !== fs ? fs : 0) >= ds
      }))) && void 0 !== xs ? xs : null
    }
    const px = "buildAFactory2Game:";
    let ux = null;
    const gx = {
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
      ex = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      Rx = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Sx = {
        "Loot Chest": `${px}lookRuinChestName`
      };

    function bx(ss, ds) {
      var xs, fs, Bs;
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ds;
      if ("Solar Panel" === Vx(ds)) return {
        name: (0, Is.Ye)(ss.displayName("Solar Panel")),
        detail: Fx,
        detailItem: null
      };
      const Ys = ds.endsWith(" Ore"),
        rs = (ux ??= new Set([...Object.keys((0, Jd.g)()), ...Object.keys((0, Bd.t)())].map((ss => ss.split("|")[0]))), ux).has(ds),
        Es = Ys || rs ? null : function(ss) {
          var ds;
          return ss.endsWith(" Log") && !ss.startsWith("Barkless ") ? "lookLog" : ss.endsWith(" Sapling") ? "lookSapling" : ss.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (ds = gx[ss]) && void 0 !== ds ? ds : null
        }(ds);
      if (!ss.isBlock(ds) || !Ys && !rs && null === Es) return null;
      const qs = null !== (xs = Sx[ds]) && void 0 !== xs ? xs : (0, Is.vc)(ds, null !== (fs = ss.displayName(Gs)) && void 0 !== fs ? fs : ss.displayName(ds));
      if (null !== Es) return {
        name: qs,
        detail: `${px}${Es}`,
        detailItem: null
      };
      const Ns = null !== (Bs = ex[ds]) && void 0 !== Bs ? Bs : Xs() ? Rx[ds] : void 0;
      if (rs && void 0 !== Ns) return {
        name: qs,
        detail: `${px}${Ns}`,
        detailItem: null
      };
      const Ks = hj[ds];
      if (void 0 !== Ks) return {
        name: qs,
        detail: `${px}lookDeposit`,
        detailItem: (0, Is.vc)(Ks, ss.displayName(Ks))
      };
      const ws = ss.harvestLevel(ds);
      if (Ys && "rock" === ss.harvestType(ds) && 0 !== ws) {
        const ds = Ox(ss, null !== ws && void 0 !== ws ? ws : 0);
        if (ds === ix[0]) return {
          name: qs,
          detail: `${px}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== ds) return {
          name: qs,
          detail: `${px}lookPickaxe`,
          detailItem: (0, Is.vc)(ds, ss.displayName(ds))
        }
      }
      return {
        name: qs,
        detail: (0, Is.Ye)(ss.description(ds)),
        detailItem: null
      }
    }

    function Wx(ss) {
      return ss < fd.o - 24
    }
    const cx = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Hx = "Wrench",
      vx = "Nova Wrench";

    function Ux(ss) {
      return ss === Hx || ss === vx
    }
    const Tx = [...fd.G, "Belt Lift", "Belt Drop"];
    const yx = ["Belt Lift", "Belt Drop"],
      Zx = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function Cx(ss) {
      return ss.split("|")[0]
    }

    function Ax(ss) {
      const ds = /\|rot(\d)/.exec(ss);
      return ds ? Number(ds[1]) : 1
    }

    function zx(ss) {
      return ss % 4 + 1
    }

    function ax(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === ds && "" === xs ? ss : `${ss}|meta|rot${ds}${xs}`
    }

    function lx(ss) {
      return Cx(ss) === fd.y ? (0, fd.M)(ss) ? "gateRight" : "gateLeft" : (0, fd.S)(ss)
    }

    function ox(ss) {
      const ds = Cx(ss),
        xs = Ax(ss);
      if (fd.G.includes(ds)) return (0, fd.I)(ds, zx(xs), null);
      if (ds === fd.h) return (0, fd.U)(zx(xs), (0, fd.P)(ss));
      if (ds === fd.z) {
        const fs = Zx[(0, fd.S)(ss)];
        return null === fs ? ax(ds, zx(xs)) : ax(ds, xs, fd.B[fs])
      }
      return ds === fd.y ? (0, fd.M)(ss) ? ax(ds, zx(xs)) : ax(ds, xs, fd.m) : Gd.e.includes(ds) && !yx.includes(ds) || jd(ds) ? ax(ds, zx(xs)) : null
    }

    function mx(ss) {
      return Gd.e.includes(ss) || jd(ss) || null !== Vx(ss)
    }

    function Ix(ss) {
      return "Solar Panel" === Vx(ss)
    }
    const Qx = "buildAFactory2Game:",
      kx = {
        leftFront: `${Qx}lookSplitDetail_leftFront`,
        frontRight: `${Qx}lookSplitDetail_frontRight`,
        gateRight: `${Qx}lookGateDetail_gateRight`
      };

    function Px(ss, ds) {
      var xs;
      let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Bs = lx(ss),
        Gs = null === Bs ? null : `${Qx}${Bs.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${Bs}`,
        Ys = null === Bs ? null : null !== (xs = kx[Bs]) && void 0 !== xs ? xs : null;
      if (Ux(ds) && fs) {
        const xs = Cx(ss);
        return ds === vx && Xs() && function(ss) {
          return Tx.includes(Cx(ss))
        }(ss) ? {
          mode: Gs,
          detail: Ys,
          next: `${Qx}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Gs,
          detail: Ys,
          next: mx(xs) && !Ix(xs) ? `${Qx}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const rs = Ux(ds) ? ox(ss) : null;
      if (null === rs) return {
        mode: Gs,
        detail: Ys,
        next: null,
        nextState: null
      };
      const Es = lx(rs);
      return null === Es || Ax(rs) !== Ax(ss) ? {
        mode: Gs,
        detail: Ys,
        next: `${Qx}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Gs,
        detail: Ys,
        next: `${Qx}lookWrenchNext`,
        nextState: `${Qx}lookWrenchState_${Es}`
      }
    }
    const nx = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Mx = "Arc Caster",
      tx = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      hx = (Object.values(tx), "Jet Chestplate"),
      Dx = "Nova Jet Chestplate",
      sf = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      jf = Object.values(sf);

    function df(ss, ds, xs) {
      return Math.min(function(ss) {
        return Xs() && Ns(ss) >= 5 ? 20 : 10
      }(xs), Math.floor(function(ss, ds) {
        return Math.max(0, ss) + (Xs() ? Math.max(0, ds) : 0)
      }(ss, ds) / 5))
    }

    function xf(ss, ds, xs) {
      const fs = df(ds, xs, ss),
        Bs = Ns(ss),
        Gs = (Bs >= 3 ? 55 : Bs >= 1 ? 50 : ss >= 8 ? 45 : 30) + fs,
        Ys = Math.max(100 + fs, 2 * Gs);
      return {
        arcDamage: Gs,
        arcPierce: ss >= 7 ? 2 : 1,
        arcChain: ss >= 10,
        barrierMax: (Bs >= 4 ? 100 : Bs >= 2 ? 90 : ss >= 9 ? 80 : ss >= 6 ? 60 : 40) + 5 * fs,
        barrierRegenPerS: Bs >= 5 ? 20 : ss >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * fs,
        novaShieldRegenPerS: 32,
        bladeDamage: Ys,
        bladePunch: Math.round(.5 * Ys),
        forgeRank: fs
      }
    }
    const ff = {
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
    var Jf = xs(39978),
      Bf = xs(3875),
      Gf = xs(3872),
      Yf = xs(16),
      Xf = xs(1956),
      rf = xs(1311),
      Ef = xs.n(rf);

    function qf(ss) {
      return !0 === ss.field
    }
    const Nf = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Kf(ss) {
      return Nf.has(ss) ? `buildAFactory2Game:itemPlural_${(0,Is.Re)(ss)}` : null
    }
    var wf = xs(1418),
      Lf = xs(1676),
      Vf = xs(2492),
      Ff = xs(2307),
      Of = xs(1713),
      pf = xs(39970),
      uf = xs(19),
      gf = xs(39965),
      ef = xs(41751);
    const Rf = "baf2QuestView",
      Sf = "baf2PlayerY",
      bf = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Wf {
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
      set(ss, ds) {
        var xs, fs, Bs, Gs, Ys, Xs, rs, Es;
        const qs = JSON.stringify(ss.baf2QuestName) === JSON.stringify(this.view.name),
          Ns = new Set(this.view.rows.filter((ss => ss.done)).map((ss => ss.id))),
          Ks = new Set(this.view.rows.filter((ss => ss.justFinished)).map((ss => ss.id))),
          ws = ss.baf2QuestSide,
          Ls = null !== ws && !0 === ss.baf2QuestSideFocus;
        let Vs = !1,
          Fs = 0;
        const is = ss.baf2QuestSteps.map((ss => {
            const ds = Af(ss, bf.has(ss[0]) ? ss[0] : "" + Fs++),
              xs = qs && ds.done && !Ns.has(ds.id);
            return ds.justFinished = xs || qs && ds.done && Ks.has(ds.id), Vs ||= xs, ds
          })),
          Os = Cf(is);
        Os >= 0 && !Ls && (is[Os].current = !0);
        const ps = !qs && null !== ss.baf2QuestName,
          us = JSON.stringify(ws && [ws[0], ws[1]]),
          gs = us === JSON.stringify(null !== (xs = null === (fs = this.view.side) || void 0 === fs ? void 0 : fs.name) && void 0 !== xs ? xs : null),
          es = null !== ws && !this.sidesSeen.has(us);
        es && this.sidesSeen.add(us), this.serverTutorial = null !== (Bs = ss.baf2QuestTutorial) && void 0 !== Bs ? Bs : "on", (null !== (Gs = ss.baf2QuestTutorialSeq) && void 0 !== Gs ? Gs : 0) >= this.pickSeq && this.endPick();
        const Rs = !qs || !gs || ss.baf2QuestTier !== this.view.tier;
        this.view = {
          name: ss.baf2QuestName,
          rows: is,
          reward: ss.baf2QuestReward,
          goal: ss.baf2QuestGoal,
          pulse: this.view.pulse + (Vs || ps ? 1 : 0),
          itemNames: ds,
          side: ws && {
            name: [ws[0], ws[1]],
            row: {
              ...Af(ws[2], "side"),
              current: Ls
            },
            goal: null !== (Ys = ws[3]) && void 0 !== Ys ? Ys : null
          },
          sideCameUpAt: es ? Date.now() : this.view.sideCameUpAt,
          tier: ss.baf2QuestTier,
          core: ss.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Xs = ss.baf2QuestAlso) && void 0 !== Xs ? Xs : [],
          depth: null !== (rs = ss.baf2QuestDepth) && void 0 !== rs ? rs : null,
          tutorial: null !== (Es = this.pickedTutorial) && void 0 !== Es ? Es : this.serverTutorial,
          tutorialKnown: !0
        }, this.EE(), Vs && this.scheduleClear(), Rs && this.requestBook()
      }
      setTutorial(ss) {
        return this.endPick(), this.pickedTutorial = ss, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.EE()
        }), ef.b), this.view = {
          ...this.view,
          tutorial: ss
        }, this.EE(), this.pickSeq
      }
      onPlayerY(ss) {
        const ds = Math.floor(ss);
        ds !== this.playerY && (this.playerY = ds, this.view.depth && uf.k.EE(Sf, ds))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(ss) {
        this.view = {
          ...this.view,
          chapters: ss.baf2BookChapters
        }, this.EE()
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
          }, this.EE()
        }), 2400)
      }
      EE() {
        uf.k.EE(Rf, this.view, !0)
      }
    }

    function Hf(ss, ds) {
      return ss.sideCameUpAt > 0 && ds - ss.sideCameUpAt < 2400
    }

    function vf(ss) {
      return (null === ss.name || Uf(ss)) && null === ss.side && null !== ss.chapters
    }

    function Uf(ss) {
      var ds;
      return "quest_forgeOngoing" === (null === (ds = ss.name) || void 0 === ds ? void 0 : ds[0])
    }

    function Tf(ss) {
      return ss.filter((ss => !bf.has(ss.key)))
    }

    function yf(ss) {
      return ss.key.startsWith("stepCraft")
    }

    function Zf(ss, ds) {
      const xs = new Set,
        fs = ss.side ? [...ss.rows, ss.side.row] : ss.rows;
      for (const Gs of fs)
        if (!Gs.done) {
          !Gs.item || ds && !yf(Gs) || xs.add(Gs.item);
          for (const [ss, ds, fs] of null !== (Bs = Gs.chips) && void 0 !== Bs ? Bs : []) {
            var Bs;
            ds < fs && xs.add(ss)
          }
        } return xs
    }

    function Cf(ss) {
      const ds = ss.findIndex((ss => !ss.done && !ss.away));
      return ds >= 0 ? ds : ss.findIndex((ss => !ss.done))
    }

    function Af(ss, ds) {
      let [xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns] = ss;
      return {
        id: ds,
        key: xs,
        params: fs,
        item: Bs,
        amount: Gs,
        total: Ys,
        done: Xs,
        chips: null !== rs && void 0 !== rs ? rs : null,
        current: !1,
        away: !0 === Es,
        madeFor: null !== qs && void 0 !== qs ? qs : [],
        also: null !== Ns && void 0 !== Ns ? Ns : [],
        justFinished: !1
      }
    }
    const zf = "baf2QuestItems",
      af = new Set;
    let lf = new Set,
      of = null;

    function mf(ss) {
      const ds = vs(ss.tutorial),
        xs = ds ? Zf(ss, !0) : af;
      "inventory" === Yf.c.get("openInGameMenuName") ? (of = null, (0, gf.r)(xs)) : of = xs;
      const fs = ds ? Zf(ss, !1) : af;
      (0, pf.c)(fs, lf) || (lf = fs, uf.k.EE(zf, lf))
    }

    function If() {
      return (0, Of.b)(zf, (() => lf))
    }
    var Qf = xs(41754);
    const kf = [{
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

    function Pf(ss, ds) {
      return [`Deposit Seed (${ss})`, {
        item: hj[`${ss} Deposit`],
        amount: ds
      }]
    }
    const nf = Object.fromEntries([Pf("Coal", 8), Pf("Iron", 8), Pf("Copper", 8), Pf("Gold", 6), Pf("Voltite", 4), Pf("Uranium", 4)]),
      Mf = "Relay Coil",
      tf = new Map;

    function hf(ss) {
      let ds = tf.get(ss);
      if (!ds) {
        const xs = Math.max(1, ss);
        ds = kf.filter((ss => {
          var ds;
          return xs >= ss.fromTier && xs <= (null !== (ds = ss.untilTier) && void 0 !== ds ? ds : 1 / 0)
        })).map((ss => ss.later && xs >= ss.later.tier ? {
          ...ss,
          weight: ss.later.weight
        } : ss)), tf.set(ss, ds)
      }
      return ds
    }

    function Df(ss) {
      return hf(ss).some((ss => {
        let {
          item: ds
        } = ss;
        return ds === Mf
      }))
    }

    function sJ(ss) {
      return ss.startsWith("Deposit Seed (")
    }

    function jJ(ss, ds) {
      const xs = hf(ss);
      return ds ? xs.filter((ss => ds(ss.item))) : xs
    }

    function dJ(ss) {
      return ss.reduce(((ss, ds) => ss + ds.weight), 0)
    }

    function xJ(ss, ds) {
      const xs = jJ(ss, ds),
        fs = dJ(xs);
      return xs.map((ss => ({
        find: ss,
        chance: ss.weight / fs
      })))
    }
    const fJ = 6e4,
      JJ = new Intl.NumberFormat("en-US");

    function BJ(ss, ds) {
      const xs = ss >= 10 ? Math.round(ss) : Math.round(10 * ss) / 10;
      return 0 === xs ? "0" : `${ds}${JJ.format(xs)}`
    }

    function GJ(ss) {
      return ss < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? JJ.format(ss) : ss < 1e6 ? `${ss<1e5?Math.floor(ss/100)/10:Math.floor(ss/1e3)}k` : Math.floor(ss / 1e5) / 10 + "M"
    }

    function YJ(ss) {
      return ss < 0 ? "\u2212" + -ss : String(ss)
    }

    function XJ(ss, ds) {
      const xs = Math.max(1, Math.round(ds));
      if (xs < 60) return ss("buildAFactory2Game:durationSeconds", {
        seconds: String(xs)
      });
      const fs = Math.round(xs / 60);
      if (fs < 60) return ss("buildAFactory2Game:durationMinutes", {
        minutes: String(fs)
      });
      const Bs = String(Math.floor(fs / 60));
      return fs % 60 === 0 ? ss("buildAFactory2Game:durationWholeHours", {
        hours: Bs
      }) : ss("buildAFactory2Game:durationHours", {
        hours: Bs,
        minutes: String(fs % 60)
      })
    }
    var rJ = xs(41760),
      EJ = xs(1518);

    function qJ(ss, ds) {
      return null !== ss && ss > ds + 1
    }

    function NJ(ss) {
      const ds = 100 * ss;
      return String(ds <= 0 || ds >= 1 ? Math.round(ds) : Math.max(.1, Math.round(10 * ds) / 10))
    }

    function KJ(ss) {
      let {
        item: ds,
        amount: xs
      } = ss;
      return (0, EJ.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, EJ.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, EJ.jsx)(Vf.d, {
            itemName: ds,
            amount: 0
          })
        }), xs > 1 && (0, EJ.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", xs]
        })]
      })
    }

    function wJ(ss) {
      let {
        label: ds,
        names: xs
      } = ss;
      const [Bs, Gs] = (0, fs.useState)(!1), Ys = xs.join(" / ");
      return (0, EJ.jsxs)(EJ.Fragment, {
        children: [(0, EJ.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Ys,
          "aria-expanded": Bs,
          onClick: () => {
            Gs(!Bs)
          },
          children: ds
        }), Bs && (0, EJ.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Ys
        })]
      })
    }

    function LJ(ss) {
      let {
        tier: ds
      } = ss;
      const {
        t: xs
      } = (0, wf.I)(), {
        key: fs,
        params: Bs
      } = ws(ds, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Gs = xs(`buildAFactory2Game:${fs}`, Bs);
      return (0, EJ.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, EJ.jsx)(Lf.e, {
          name: "lock"
        }), Gs]
      })
    }
    const VJ = (0, fs.createContext)(null);

    function FJ() {
      const {
        t: ss
      } = (0, wf.I)(), ds = (0, fs.useContext)(VJ);
      return (0, fs.useEffect)((() => null === ds || void 0 === ds ? void 0 : ds()), [ds]), (0, EJ.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: ss("buildAFactory2Game:recipeForQuest"),
        "aria-label": ss("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function iJ(ss) {
      let {
        title: ds,
        count: xs,
        children: Bs,
        startOpen: Gs = !0
      } = ss;
      const {
        t: Ys
      } = (0, wf.I)(), [Xs, rs] = (0, fs.useState)((() => Gs && !(0, rJ.b)())), [Es, qs] = (0, fs.useState)(0), Ns = (0, fs.useCallback)((() => (qs((ss => ss + 1)), () => {
        qs((ss => ss - 1))
      })), []);
      return (0, EJ.jsxs)("div", {
        className: Ef()("Baf2Recipes", {
          Open: Xs
        }),
        children: [(0, EJ.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            rs(!Xs)
          },
          "aria-expanded": Xs,
          children: [Ys("buildAFactory2Game:recipesToggle", {
            title: ds,
            count: String(xs)
          }), (0, EJ.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Xs ? "\u25be" : "\u25b8"
          })]
        }), Xs && (0, EJ.jsxs)(VJ.Provider, {
          value: Ns,
          children: [(0, EJ.jsx)("ul", {
            className: "Baf2RecipeList",
            children: Bs
          }), Es > 0 && (0, EJ.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, EJ.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Ys("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const OJ = "buildAFactory2Game:",
      pJ = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const uJ = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      gJ = {
        "Uranium Grit": Gs,
        "Raw Uranium": Gs
      };

    function eJ(ss) {
      var ds;
      return null !== (ds = gJ[ss]) && void 0 !== ds ? ds : Math.max(Jj(ss), uJ[ss] ? Jj(uJ[ss]) : 1, function(ss) {
        const ds = Bs.findIndex((ds => ds.cost.some((ds => ds.item === ss))));
        return ds > Gs ? ds : 1
      }(ss))
    }

    function RJ(ss, ds) {
      return SJ(ds) ? eJ(ds) : function(ss) {
        if (pJ.has(ss)) return 1;
        const ds = Bs.findIndex((ds => ds.newDeposits.some((ds => {
          let {
            block: xs
          } = ds;
          return xs === ss
        }))));
        return ds < 0 ? 1 : ds + 1
      }(ss)
    }

    function SJ(ss) {
      return ss in gJ || Ns(eJ(ss)) > 0
    }

    function bJ(ss, ds) {
      return oj(ss, {
        coupled: !1,
        taught: null,
        atomic: Xs() && ds >= 11
      }).recipes
    }

    function WJ(ss, ds) {
      const xs = Ks(ss, ds, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ns(ss) > 0);
      return "open" === xs || "locked" === xs
    }

    function cJ(ss, ds) {
      return ss.map(((ss, xs) => ({
        value: ss,
        idx: xs,
        tier: ds(ss)
      }))).sort(((ss, ds) => ss.tier - ds.tier || ss.idx - ds.idx)).map((ss => {
        let {
          value: ds
        } = ss;
        return ds
      }))
    }

    function HJ(ss, ds, xs) {
      const fs = Ks(ss, ds);
      if ("hidden" === fs || "open" === fs) return null;
      if ("teaser" === fs) return {
        tag: {
          translationKey: `${OJ}${xs?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${OJ}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const Bs = ws(ss, {
          tier: xs ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Gs = ws(ss, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${OJ}${Bs.key}`,
          params: Bs.params
        },
        reason: {
          translationKey: `${OJ}${Gs.key}`,
          params: Gs.params
        }
      }
    }

    function vJ(ss) {
      return !sJ(ss)
    }

    function UJ(ss) {
      let {
        seconds: ds
      } = ss;
      const {
        t: xs
      } = (0, wf.I)();
      return (0, EJ.jsx)(iJ, {
        title: xs("buildAFactory2Game:recipesCuts", {
          seconds: ds
        }),
        count: 1,
        children: (0, EJ.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, EJ.jsx)(KJ, {
            item: "Maple Sapling",
            amount: 1
          }), (0, EJ.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, EJ.jsx)(KJ, {
            item: "Maple Log",
            amount: 1
          }), (0, EJ.jsx)("span", {
            className: "Baf2RecipeName",
            children: xs("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function TJ(ss) {
      let {
        fertilised: ds
      } = ss;
      const {
        t: xs
      } = (0, wf.I)();
      return (0, EJ.jsxs)(iJ, {
        title: xs("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, EJ.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, EJ.jsx)(KJ, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, EJ.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, EJ.jsx)(KJ, {
            item: "Wheat",
            amount: 1
          }), (0, EJ.jsx)(KJ, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, EJ.jsx)("span", {
            className: "Baf2RecipeName",
            children: xs("buildAFactory2Game:recipeField")
          })]
        }), (0, EJ.jsxs)("li", {
          className: Ef()("Baf2Recipe", {
            InUse: ds
          }),
          children: [(0, EJ.jsx)(KJ, {
            item: "Fertiliser",
            amount: 1
          }), (0, EJ.jsx)("span", {
            className: "Baf2RecipeName",
            children: xs("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function yJ(ss) {
      let {
        tier: ds,
        seconds: xs
      } = ss;
      const {
        t: fs
      } = (0, wf.I)(), Bs = function(ss) {
        return ss >= 5 ? wj : Kj
      }(ds);
      return (0, EJ.jsx)(iJ, {
        title: fs("buildAFactory2Game:recipesBringsUp", {
          seconds: xs
        }),
        count: Bs.length,
        children: Bs.map((ss => {
          let {
            item: ds,
            chance: xs
          } = ss;
          return (0, EJ.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, EJ.jsx)(KJ, {
              item: ds,
              amount: 1
            }), (0, EJ.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Qf.h)(fs, ds)
            }), (0, EJ.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: fs("buildAFactory2Game:recipeChance", {
                percent: NJ(xs)
              })
            })]
          }, ds)
        }))
      })
    }

    function ZJ(ss) {
      let {
        tier: ds,
        seconds: xs,
        noSeeds: fs
      } = ss;
      const {
        t: Bs
      } = (0, wf.I)(), Gs = If(), Ys = xJ(ds, fs ? vJ : void 0), Xs = fs && xJ(ds).length > Ys.length, rs = Df(ds);
      return (0, EJ.jsxs)(iJ, {
        title: Bs("buildAFactory2Game:recipesRecycles", {
          seconds: xs
        }),
        count: Ys.length,
        children: [Ys.map((ss => {
          let {
            find: ds,
            chance: xs
          } = ss;
          return (0, EJ.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Gs.has(ds.item) && (0, EJ.jsx)(FJ, {}), (0, EJ.jsx)(KJ, {
              item: ds.item,
              amount: ds.amount
            }), (0, EJ.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Qf.h)(Bs, ds.item)
            }), (0, EJ.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Bs("buildAFactory2Game:recipeChance", {
                percent: NJ(xs)
              })
            })]
          }, ds.item)
        })), Xs && (0, EJ.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, EJ.jsx)("span", {
            className: "Baf2RecipeName",
            children: Bs("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), rs && (0, EJ.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, EJ.jsx)("span", {
            className: "Baf2RecipeName",
            children: Bs("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function CJ(ss) {
      let {
        tier: ds,
        seconds: xs
      } = ss;
      const {
        t: fs
      } = (0, wf.I)(), Bs = Object.entries(nf).filter((ss => {
        let [, {
          item: xs
        }] = ss;
        return WJ(eJ(xs), ds, SJ(xs))
      }));
      return (0, EJ.jsx)(iJ, {
        title: fs("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: xs
        }),
        count: Bs.length,
        children: Bs.map((ss => {
          let [ds, {
            item: xs,
            amount: Bs
          }] = ss;
          return (0, EJ.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, EJ.jsx)(KJ, {
              item: ds,
              amount: 1
            }), (0, EJ.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, EJ.jsx)(KJ, {
              item: xs,
              amount: Bs
            }), (0, EJ.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Qf.h)(fs, xs)
            })]
          }, ds)
        }))
      })
    }

    function AJ(ss) {
      let {
        tier: ds,
        seconds: xs
      } = ss;
      const {
        t: fs
      } = (0, wf.I)(), Bs = If(), Gs = cJ(Object.entries(hj).filter((ss => {
        let [xs, fs] = ss;
        return WJ(RJ(xs, fs), ds, SJ(fs))
      })), (ss => {
        let [ds, xs] = ss;
        return RJ(ds, xs)
      }));
      return (0, EJ.jsx)(iJ, {
        title: fs("buildAFactory2Game:recipesDigs", {
          seconds: xs
        }),
        count: Gs.length,
        children: Gs.map((ss => {
          let [xs, Gs] = ss;
          const Ys = RJ(xs, Gs),
            Xs = Ys > ds ? Ys : null,
            rs = Dj[xs],
            Es = null === Xs && Bs.has(Gs);
          return (0, EJ.jsxs)("li", {
            className: Ef()("Baf2Recipe", {
              Locked: null !== Xs,
              Far: qJ(Xs, ds)
            }),
            children: [Es && (0, EJ.jsx)(FJ, {}), (0, EJ.jsx)(KJ, {
              item: xs,
              amount: 1
            }), (0, EJ.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, EJ.jsx)(KJ, {
              item: Gs,
              amount: 1
            }), (0, EJ.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Qf.h)(fs, Gs)
            }), void 0 !== rs && (0, EJ.jsx)("span", {
              className: "Baf2RecipeMore",
              children: fs("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / rs)
              })
            }), null !== Xs && (0, EJ.jsx)(LJ, {
              tier: Xs
            })]
          }, xs)
        }))
      })
    }

    function zJ(ss) {
      var ds;
      let {
        def: xs,
        seconds: fs
      } = ss;
      const {
        t: Bs
      } = (0, wf.I)();
      return (0, EJ.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, EJ.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (ds = xs.fuels) && void 0 !== ds ? ds : []).map((ss => (0, EJ.jsx)(KJ, {
            item: ss,
            amount: 1
          }, ss))), (0, EJ.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, EJ.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, EJ.jsx)(Lf.e, {
              name: "bolt"
            }), Bs("buildAFactory2Game:recipePower", {
              power: Bj(xs.powerMade),
              seconds: fs
            })]
          })]
        })
      })
    }

    function aJ(ss) {
      let {
        def: ds
      } = ss;
      const {
        t: xs
      } = (0, wf.I)();
      return (0, EJ.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, EJ.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, EJ.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, EJ.jsx)(Lf.e, {
              name: "bolt"
            }), xs("buildAFactory2Game:recipeMixer", {
              cryo: BJ((0, Gj.J)(ds, ds.cryoMade), "")
            })]
          })
        })
      })
    }

    function lJ(ss) {
      let {
        def: ds
      } = ss;
      const {
        t: xs
      } = (0, wf.I)();
      return (0, EJ.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, EJ.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, EJ.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, EJ.jsx)(Lf.e, {
              name: "bolt"
            }), xs("buildAFactory2Game:recipeCondenser", {
              power: BJ((0, Gj.J)(ds, ds.powerPerOp), ""),
              water: BJ((0, Gj.J)(ds, ds.fluidMade), "")
            })]
          })
        })
      })
    }

    function oJ(ss) {
      let {
        kind: ds,
        def: xs,
        input: fs,
        tier: Bs,
        noSeeds: Gs = !1
      } = ss;
      const Ys = String(xs.opMs / 1e3);
      return Pj(xs) ? (0, EJ.jsx)(UJ, {
        seconds: Ys
      }) : xs.field ? (0, EJ.jsx)(TJ, {
        fertilised: null !== fs
      }) : xs.table ? (0, EJ.jsx)(yJ, {
        tier: Bs,
        seconds: Ys
      }) : xs.recycles ? (0, EJ.jsxs)(EJ.Fragment, {
        children: [(0, EJ.jsx)(ZJ, {
          tier: Bs,
          seconds: Ys,
          noSeeds: Gs
        }), (0, EJ.jsx)(CJ, {
          tier: Bs,
          seconds: Ys
        })]
      }) : kj(xs) ? (0, EJ.jsx)(AJ, {
        tier: Bs,
        seconds: Ys
      }) : void 0 !== xs.fluidMade ? (0, EJ.jsx)(lJ, {
        def: xs
      }) : void 0 !== xs.cryoMade ? (0, EJ.jsx)(aJ, {
        def: xs
      }) : void 0 !== xs.powerMade ? (0, EJ.jsx)(zJ, {
        def: xs,
        seconds: Ys
      }) : (0, EJ.jsx)(mJ, {
        kind: ds,
        input: fs,
        tier: Bs,
        seconds: Ys
      })
    }

    function mJ(ss) {
      let {
        kind: ds,
        input: xs,
        tier: fs,
        seconds: Bs
      } = ss;
      const {
        t: Gs
      } = (0, wf.I)(), Ys = If(), Xs = cJ(function(ss) {
        const ds = new Map;
        for (const Bs of ss) {
          var xs, fs;
          const ss = [Bs.output, Bs.outputAmount, Bs.inputAmount, null === (xs = Bs.bonus) || void 0 === xs ? void 0 : xs.item, null === (fs = Bs.bonus) || void 0 === fs ? void 0 : fs.chance].join("|"),
            Gs = ds.get(ss);
          Gs ? Gs.inputs.push(Bs.input) : ds.set(ss, {
            inputs: [Bs.input],
            inputAmount: Bs.inputAmount,
            output: Bs.output,
            outputAmount: Bs.outputAmount,
            bonus: Bs.bonus
          })
        }
        return [...ds.values()]
      }(bJ(ds, fs).filter(dd)), (ss => eJ(ss.output))).filter((ss => WJ(eJ(ss.output), fs, SJ(ss.output))));
      return (0, EJ.jsx)(iJ, {
        title: Gs("buildAFactory2Game:recipesEach", {
          seconds: Bs
        }),
        count: Xs.length,
        children: Xs.map((ss => {
          const ds = null !== xs && ss.inputs.includes(xs),
            Bs = ss.inputs.length > 3 ? [ds ? xs : ss.inputs[0]] : ss.inputs,
            Xs = eJ(ss.output) > fs ? eJ(ss.output) : null,
            rs = null === Xs && Ys.has(ss.output);
          return (0, EJ.jsxs)("li", {
            className: Ef()("Baf2Recipe", {
              InUse: ds,
              Locked: null !== Xs,
              Far: qJ(Xs, fs)
            }),
            children: [rs && (0, EJ.jsx)(FJ, {}), Bs.map(((ds, xs) => (0, EJ.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [xs > 0 && (0, EJ.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, EJ.jsx)(KJ, {
                item: ds,
                amount: ss.inputAmount
              })]
            }, ds))), Bs.length < ss.inputs.length && (0, EJ.jsx)(wJ, {
              label: Gs("buildAFactory2Game:recipeMore", {
                count: String(ss.inputs.length - Bs.length)
              }),
              names: ss.inputs.filter((ss => !Bs.includes(ss))).map((ss => (0, Qf.h)(Gs, ss)))
            }), (0, EJ.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, EJ.jsx)(KJ, {
              item: ss.output,
              amount: ss.outputAmount
            }), (0, EJ.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Qf.h)(Gs, ss.output)
            }), ss.bonus && (0, EJ.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Gs("buildAFactory2Game:recipeBonus", {
                percent: NJ(ss.bonus.chance)
              }), (0, EJ.jsx)(KJ, {
                item: ss.bonus.item,
                amount: 1
              })]
            }), null !== Xs && (0, EJ.jsx)(LJ, {
              tier: Xs
            })]
          }, `${ss.output}|${ss.inputs[0]}`)
        }))
      })
    }

    function IJ(ss) {
      let {
        taught: ds,
        tier: xs
      } = ss;
      const {
        t: fs
      } = (0, wf.I)(), Bs = If(), Gs = cJ(Object.values(aj), (ss => ss.tier)).filter((ss => WJ(ss.tier, xs)));
      return (0, EJ.jsx)(iJ, {
        title: fs("buildAFactory2Game:benchCanMake"),
        count: Gs.length,
        startOpen: !1,
        children: Gs.map((ss => {
          const Gs = ss.tier > xs,
            Ys = !Gs && Bs.has(ss.output);
          return (0, EJ.jsxs)("li", {
            className: Ef()("Baf2Recipe", {
              InUse: ss.output === ds,
              Locked: Gs,
              Far: qJ(Gs ? ss.tier : null, xs)
            }),
            children: [Ys && (0, EJ.jsx)(FJ, {}), (0, EJ.jsx)(KJ, {
              item: ss.output,
              amount: ss.outputAmount
            }), (0, EJ.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Qf.h)(fs, ss.output)
            }), (0, EJ.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), ss.inputs.map((ss => (0, EJ.jsx)(KJ, {
              item: ss.item,
              amount: ss.amount
            }, ss.item))), Gs && (0, EJ.jsx)(LJ, {
              tier: ss.tier
            })]
          }, ss.output)
        }))
      })
    }
    var QJ, kJ, PJ, nJ, MJ;
    const tJ = Rj.Generator,
      hJ = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      DJ = 1e3 * (null !== (QJ = tJ.powerMade) && void 0 !== QJ ? QJ : 0) / tJ.opMs,
      sB = Math.min(...(null !== (kJ = tJ.fuels) && void 0 !== kJ ? kJ : []).map((ss => tj[ss]))) / 1e3,
      jB = Rj["Volt Engine"],
      dB = 1e3 * (null !== (PJ = jB.powerMade) && void 0 !== PJ ? PJ : 0) / jB.opMs,
      xB = tj[null !== (nJ = null === (MJ = jB.fuels) || void 0 === MJ ? void 0 : MJ[0]) && void 0 !== nJ ? nJ : ""] / 1e3;

    function fB(ss) {
      let {
        item: ds,
        label: xs,
        value: fs,
        note: Bs,
        dim: Gs
      } = ss;
      return (0, EJ.jsxs)("li", {
        className: Ef()("Baf2PowerRow", {
          Dim: Gs
        }),
        children: [(0, EJ.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, EJ.jsx)(Vf.d, {
            itemName: ds,
            amount: 0
          })
        }), (0, EJ.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, EJ.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: xs
          }), Bs && (0, EJ.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: Bs
          })]
        }), (0, EJ.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: fs
        })]
      })
    }

    function JB(ss, ds, xs, fs) {
      var Bs;
      const Gs = void 0 === fs ? Rj[ss] : function(ss, ds) {
          if (null === ds) return ss;
          let xs = dj.get(ds);
          return xs || (xs = {
            ...ss,
            powerPerOp: jj(ss, ds),
            farmMob: ds
          }, dj.set(ds, xs)), xs
        }(Rj[ss], fs),
        Ys = ds && Gs.couplable ? Tj(Gs, xs) : Gs;
      return 1e3 * (null !== (Bs = Ys.powerPerOp) && void 0 !== Bs ? Bs : 0) / Ys.opMs
    }

    function BB(ss) {
      var ds, xs, fs, Bs, Gs, Ys, Xs, rs;
      let {
        message: Es
      } = ss;
      const {
        t: qs
      } = (0, wf.I)(), Ns = (ss, ds) => qs("buildAFactory2Game:powerPerSecond", {
        rate: BJ(ss, ds)
      }), [Ks, ws] = Es.baf2PowerGenerators, Ls = Es.baf2PowerGeneratorFuel, Vs = Es.baf2PowerSunPanels, Fs = null !== (ds = Es.baf2PowerSunShare) && void 0 !== ds ? ds : 1, is = Es.baf2PowerVaults, Os = Es.baf2PowerUsers, [ps, us] = null !== (xs = Es.baf2PowerEngines) && void 0 !== xs ? xs : [0, 0], gs = null !== (fs = Es.baf2PowerEngineCells) && void 0 !== fs ? fs : 0, es = null !== (Bs = Es.baf2PowerPads) && void 0 !== Bs ? Bs : 0, Rs = null !== (Gs = Es.baf2PowerCharge) && void 0 !== Gs ? Gs : 0, [Ss, bs] = null !== (Ys = Es.baf2PowerReactors) && void 0 !== Ys ? Ys : [0, 0], [Ws, cs] = null !== (Xs = Es.baf2PowerBatteries) && void 0 !== Xs ? Xs : [0, 0];
      let Hs = qs("buildAFactory2Game:powerEngineCells", {
        amount: String(gs)
      });
      gs > 0 && us > 0 && (Hs = qs("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(gs),
        time: XJ(qs, gs * xB / us)
      }));
      let vs = qs("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Ls)
      });
      Ls > 0 && ws > 0 && (vs = qs("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Ls),
        time: XJ(qs, Ls * sB / ws)
      }));
      const Us = Ks + ps + Vs + Ss;
      return (0, EJ.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, EJ.jsxs)("section", {
          children: [(0, EJ.jsxs)("h3", {
            children: [qs("buildAFactory2Game:powerMaking"), (0, EJ.jsx)("span", {
              children: Ns(Es.baf2PowerMadePerS, "+")
            })]
          }), (0, EJ.jsxs)("ul", {
            children: [0 === Us && (0, EJ.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: qs("buildAFactory2Game:powerNoMakers")
            }), Ks > 0 && (0, EJ.jsx)(fB, {
              item: "Generator",
              label: `${(0,Qf.h)(qs,"Generator")} \xd7${Ks}`,
              note: `${qs("buildAFactory2Game:powerRunning",{amount:String(ws)})} \xb7 ${vs}`,
              value: Ns(ws * DJ, "+"),
              dim: 0 === ws
            }), ps > 0 && (0, EJ.jsx)(fB, {
              item: "Volt Engine",
              label: `${(0,Qf.h)(qs,"Volt Engine")} \xd7${ps}`,
              note: `${qs("buildAFactory2Game:powerRunning",{amount:String(us)})} \xb7 ${Hs}`,
              value: Ns(us * dB, "+"),
              dim: 0 === us
            }), Vs > 0 && (0, EJ.jsx)(fB, {
              item: "Solar Panel",
              label: `${(0,Qf.h)(qs,"Solar Panel")} \xd7${Vs}`,
              note: qs(Fs < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: Ns(4 * Vs * Fs, "+")
            }), Ss > 0 && (0, EJ.jsx)(fB, {
              item: "Reactor Frame",
              label: `${qs("buildAFactory2Game:powerReactors")} \xd7${Ss}`,
              note: qs("buildAFactory2Game:powerRunning", {
                amount: String(bs)
              }),
              value: Ns(null !== (rs = Es.baf2PowerReactorPerS) && void 0 !== rs ? rs : 0, "+"),
              dim: 0 === bs
            })]
          })]
        }), (0, EJ.jsxs)("section", {
          children: [(0, EJ.jsxs)("h3", {
            children: [qs("buildAFactory2Game:powerStorage"), (0, EJ.jsx)("span", {
              children: Bj(Es.baf2PowerCap)
            })]
          }), (is > 0 || Ws > 0) && (0, EJ.jsxs)("ul", {
            children: [is > 0 && (0, EJ.jsx)(fB, {
              item: "Charge Vault",
              label: `${(0,Qf.h)(qs,"Charge Vault")} \xd7${is}`,
              value: `+${Bj(8e3*is)}`
            }), Ws > 0 && (0, EJ.jsx)(fB, {
              item: "Battery Cell",
              label: `${qs("buildAFactory2Game:powerBatteries")} \xd7${Ws}`,
              value: `+${Bj(cs)}`
            })]
          })]
        }), (0, EJ.jsxs)("section", {
          children: [(0, EJ.jsxs)("h3", {
            children: [qs("buildAFactory2Game:powerUsing"), (0, EJ.jsx)("span", {
              children: Ns(Es.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, EJ.jsxs)("ul", {
            children: [0 === Os.length && 0 === es && 0 === Rs && (0, EJ.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: qs("buildAFactory2Game:powerNoUsers")
            }), Os.map((ss => {
              let [ds, xs, fs, Bs, Gs = 1, Ys] = ss, Xs = xs ? qs(hJ[Gs - 1], {
                name: (0, Qf.h)(qs, ds)
              }) : (0, Qf.h)(qs, ds);
              return void 0 !== Ys && (Xs = qs("buildAFactory2Game:powerFarmName", {
                name: Xs,
                mob: qs(hs(Ys))
              })), (0, EJ.jsx)(fB, {
                item: ds,
                label: `${Xs} \xd7${fs}`,
                note: qs("buildAFactory2Game:powerRunning", {
                  amount: String(Bs)
                }),
                value: Bs > 0 ? Ns(Bs * JB(ds, xs, Gs, Ys), "\u2212") : qs("buildAFactory2Game:powerIdle"),
                dim: 0 === Bs
              }, `${ds}|${xs}|${Gs}|${Ys}`)
            })), es > 0 && (0, EJ.jsx)(fB, {
              item: "Charging Pad",
              label: `${(0,Qf.h)(qs,"Charging Pad")} \xd7${es}`,
              value: qs("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), Rs > 0 && (0, EJ.jsx)(fB, {
              item: "Homestead Core",
              label: qs("buildAFactory2Game:powerCharge"),
              value: Ns(Rs, "\u2212")
            }), Es.baf2PowerStarved > 0 && (0, EJ.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, EJ.jsx)(Lf.e, {
                name: "triangle-exclamation"
              }), qs("buildAFactory2Game:powerStarved", {
                amount: String(Es.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var GB = xs(5944),
      YB = xs(1774);
    class XB {
      constructor() {
        this.message = null, this.listeners = new Set
      }
      set(ss) {
        this.message = ss;
        for (const ds of this.listeners) ds()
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
    class rB extends XB {}

    function EB(ss, ds) {
      const xs = () => {
          const xs = ss.get();
          if (!xs || !ds) return xs;
          const [fs, Bs, Gs] = xs.baf2PowerAt;
          return fs === ds[0] && Bs === ds[1] && Gs === ds[2] ? xs : null
        },
        [Bs, Gs] = (0, fs.useState)(xs);
      return (0, fs.useEffect)((() => (Gs(xs()), ss.subscribe((() => {
        Gs(xs())
      })))), [ss, ...null !== ds && void 0 !== ds ? ds : []]), Bs
    }

    function qB(ss) {
      return {
        stored: ss.baf2PowerStored,
        cap: ss.baf2PowerCap,
        madePerS: ss.baf2PowerMadePerS,
        usedPerS: ss.baf2PowerUsedPerS
      }
    }

    function NB(ss) {
      let {
        stored: ds,
        cap: xs
      } = ss;
      return (0, EJ.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, EJ.jsx)("div", {
          style: {
            width: `${Math.min(100,100*ds/Math.max(1,xs))}%`
          }
        })
      })
    }

    function KB(ss) {
      let {
        figures: ds,
        labelled: xs = !1
      } = ss;
      const {
        t: fs
      } = (0, wf.I)(), Bs = ds.madePerS - ds.usedPerS, {
        text: Gs,
        draining: Ys
      } = function(ss, ds) {
        let {
          stored: xs,
          cap: fs,
          madePerS: Bs,
          usedPerS: Gs
        } = ds;
        const Ys = Bs - Gs;
        return xs >= fs ? {
          text: ss("buildAFactory2Game:powerFull"),
          draining: !1
        } : Ys > .05 ? {
          text: ss("buildAFactory2Game:powerFullIn", {
            time: XJ(ss, (fs - xs) / Ys)
          }),
          draining: !1
        } : Ys < -.05 ? {
          text: ss("buildAFactory2Game:powerEmptyIn", {
            time: XJ(ss, xs / -Ys)
          }),
          draining: !0
        } : {
          text: ss("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(fs, ds);
      return (0, EJ.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, EJ.jsx)(NB, {
          stored: ds.stored,
          cap: ds.cap
        }), (0, EJ.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, EJ.jsx)("span", {
            children: fs(xs ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: Bj(ds.stored),
              cap: Bj(ds.cap)
            })
          }), (0, EJ.jsxs)("span", {
            className: Ef()("Baf2PowerNet", {
              Draining: Ys
            }),
            children: [fs("buildAFactory2Game:powerPerSecond", {
              rate: BJ(Math.abs(Bs), Bs < 0 ? "\u2212" : "+")
            }), " \xb7 ", Gs]
          })]
        })]
      })
    }

    function wB(ss) {
      let {
        stored: ds,
        cap: xs,
        rates: fs
      } = ss;
      const {
        t: Bs
      } = (0, wf.I)();
      return fs ? (0, EJ.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, EJ.jsx)(KB, {
          figures: {
            stored: ds,
            cap: xs,
            madePerS: fs[0],
            usedPerS: fs[1]
          },
          labelled: !0
        })
      }) : (0, EJ.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, EJ.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, EJ.jsx)(NB, {
            stored: ds,
            cap: xs
          }), (0, EJ.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, EJ.jsx)("span", {
              children: Bs("buildAFactory2Game:powerStoredLabelled", {
                stored: Bj(ds),
                cap: Bj(xs)
              })
            })
          })]
        })
      })
    }

    function LB(ss) {
      let {
        store: ds,
        close: xs
      } = ss;
      const {
        t: fs
      } = (0, wf.I)(), Bs = EB(ds);
      return (0, EJ.jsx)(GB.e, {
        close: xs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, EJ.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, EJ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, EJ.jsxs)("div", {
              children: [(0, EJ.jsx)("h2", {
                id: "baf2PowerTitle",
                children: fs("buildAFactory2Game:powerTitle")
              }), (0, EJ.jsx)("p", {
                children: fs("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, EJ.jsx)(YB.i, {
              onClick: xs
            })]
          }), Bs && (0, EJ.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, EJ.jsx)(KB, {
              figures: qB(Bs)
            }), (0, EJ.jsx)(BB, {
              message: Bs
            })]
          })]
        })
      })
    }

    function VB(ss) {
      var ds;
      let {
        kind: xs,
        def: Bs,
        gf: Gs,
        power: Ys,
        stored: Xs,
        cap: rs
      } = ss;
      const {
        t: Es
      } = (0, wf.I)(), qs = EB(Ys, Gs), [Ns, Ks] = (0, fs.useState)(!1);
      return (0, EJ.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, EJ.jsx)(oJ, {
          kind: xs,
          def: Bs,
          input: null,
          tier: null !== (ds = null === qs || void 0 === qs ? void 0 : qs.baf2PowerTier) && void 0 !== ds ? ds : 1
        }), (0, EJ.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: Es("buildAFactory2Game:powerTitle")
        }), qs && (0, EJ.jsx)(KB, {
          figures: qB(qs)
        }), !qs && (0, EJ.jsx)(wB, {
          stored: Xs,
          cap: rs,
          rates: null
        }), qs && (0, EJ.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            Ks(!Ns)
          },
          "aria-expanded": Ns,
          children: Es(Ns ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), qs && Ns && (0, EJ.jsx)(BB, {
          message: qs
        })]
      })
    }
    class FB {
      constructor(ss) {
        this.sendMessageToServer = ss, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(ss, ds) {
        this.sendMessageToServer(ss, ds)
      }
      sendIslandEdit(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = xs, this.send(ss, ds), this.islandEdits.count
      }
      syncIslandEdits(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: xs
        } = this, fs = ds - xs.lastAtMs < ef.b;
        xs.count = fs ? Math.max(xs.count, ss) : ss
      }
    }
    const iB = (0, fs.createContext)(null);

    function OB() {
      const ss = (0, fs.useContext)(iB);
      if (!ss) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return ss
    }

    function pB(ss, ds) {
      return null !== ds && void 0 !== ds ? ds : 1 === ss
    }

    function uB(ss, ds) {
      return ss.every((ss => {
        var xs;
        let [fs, , Bs] = ss;
        return !pB(Bs, null === (xs = ds.get(fs)) || void 0 === xs ? void 0 : xs.KE)
      }))
    }

    function gB(ss, ds, xs) {
      if (0 === ss.size) return ss;
      const fs = new Map(ss);
      for (const [Bs, Gs] of ss) {
        const ss = ds.find((ss => {
          let [ds] = ss;
          return ds === Bs
        }));
        (!ss || Gs.KE === (1 === ss[2]) || Gs.atMs < xs) && fs.delete(Bs)
      }
      return fs
    }

    function eB(ss) {
      var ds;
      let {
        gf: xs,
        input: Bs,
        drops: Gs,
        seconds: Ys
      } = ss;
      const {
        t: Xs
      } = (0, wf.I)(), rs = OB(), [Es, qs] = (0, fs.useState)(new Map);
      (0, fs.useEffect)((() => {
        Gs && qs((ss => gB(ss, Gs, Date.now() - ef.b)))
      }), [Gs]), (0, fs.useEffect)((() => {
        const ss = function(ss, ds) {
          let xs = null;
          for (const {
              atMs: fs
            }
            of ss.values()) xs = null === xs ? fs : Math.min(xs, fs);
          return null === xs ? null : xs + ds
        }(Es, ef.b);
        if (null === ss || !Gs) return;
        const ds = setTimeout((() => {
          qs((ss => gB(ss, Gs, Date.now() - ef.b)))
        }), Math.max(0, ss - Date.now()) + 1);
        return () => {
          clearTimeout(ds)
        }
      }), [Es, Gs]);
      const Ns = Ds(Bs),
        Ks = null !== Ns && null !== Gs && uB(Gs, Es),
        ws = function(ss, ds, xs) {
          return null === ss || null === ds || uB(ds, xs) ? 0 : ns[ks[ss]]
        }(Ns, Gs, Es);
      return (0, EJ.jsxs)(iJ, {
        title: Xs("buildAFactory2Game:farmDropsTitle", {
          seconds: Ys
        }),
        count: null !== (ds = null === Gs || void 0 === Gs ? void 0 : Gs.length) && void 0 !== ds ? ds : 0,
        children: [ws > 0 && (0, EJ.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Xs("buildAFactory2Game:farmDropsPower", {
            power: String(ws)
          })
        }), (null === Ns || !Gs) && (0, EJ.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Xs("buildAFactory2Game:farmDropsEmpty")
        }), Ks && (0, EJ.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Xs("buildAFactory2Game:farmDropsAllVoided")
        }), null !== Ns && (null === Gs || void 0 === Gs ? void 0 : Gs.map((ss => {
          var ds;
          let [fs, Bs, Gs] = ss;
          const Ys = Bs < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            Ns = pB(Gs, null === (ds = Es.get(fs)) || void 0 === ds ? void 0 : ds.KE);
          return (0, EJ.jsxs)("li", {
            className: Ef()("Baf2Recipe Baf2FarmDrop", {
              Voided: !Ns
            }),
            children: [(0, EJ.jsx)(KJ, {
              item: fs,
              amount: 1
            }), (0, EJ.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Qf.h)(Xs, fs)
            }), (0, EJ.jsx)("span", {
              className: "Baf2FarmRate",
              children: Xs(Ys, {
                amount: String(Bs)
              })
            }), (0, EJ.jsx)("button", {
              type: "button",
              className: Ef()("Baf2FarmToggle SmallTextBold", {
                Kept: Ns
              }),
              "aria-pressed": Ns,
              onClick: () => {
                qs(new Map(Es).set(fs, {
                  KE: !Ns,
                  atMs: Date.now()
                })), rs.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [xs[0], xs[1], xs[2]],
                  baf2FarmVoidItem: fs
                })
              },
              children: Xs(Ns ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, fs)
        })))]
      })
    }
    var RB;
    const SB = String(null !== (RB = Rj.Synthesizer.waterPerOp) && void 0 !== RB ? RB : 0);

    function bB(ss) {
      let {
        gf: ds,
        taught: xs
      } = ss;
      const {
        t: Bs
      } = (0, wf.I)(), Gs = OB(), [Ys, Xs] = (0, fs.useState)(null);
      (0, fs.useEffect)((() => {
        null !== Ys && xs === Ys && Xs(null)
      }), [Ys, xs]);
      const rs = null !== Ys && void 0 !== Ys ? Ys : xs;
      let Es = Bs("buildAFactory2Game:synthPick");
      return null !== rs && (Es = Bs("buildAFactory2Game:synthGrows", {
        name: (0, Qf.h)(Bs, rs),
        input: (0, Qf.h)(Bs, Lj),
        water: SB
      })), (0, EJ.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, EJ.jsx)("div", {
          className: Ef()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === rs
          }),
          children: Es
        }), (0, EJ.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: Vj.map(((ss, xs) => {
            const fs = (0, Qf.h)(Bs, ss),
              Ys = ss === rs;
            return (0, EJ.jsx)("li", {
              children: (0, EJ.jsx)("button", {
                type: "button",
                className: Ef()("Baf2SynthTile", {
                  Selected: Ys
                }),
                title: fs,
                "aria-label": fs,
                "aria-pressed": Ys,
                onClick: () => {
                  Ys || (Xs(ss), Gs.send("baf2Synth", {
                    baf2SynthAt: [ds[0], ds[1], ds[2]],
                    baf2SynthChoice: xs
                  }))
                },
                children: (0, EJ.jsx)(Vf.d, {
                  itemName: ss,
                  amount: 0
                })
              })
            }, ss)
          }))
        })]
      })
    }
    const WB = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function cB(ss) {
      let {
        kind: ds,
        tier: xs,
        coupled: fs,
        level: Bs,
        slot: Gs
      } = ss;
      const {
        t: Ys
      } = (0, wf.I)(), rs = Jj(bj);
      if (!fs && null !== xs && xs < rs) return (0, EJ.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, EJ.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, EJ.jsx)(Lf.e, {
            name: "lock"
          })
        }), (0, EJ.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Ys("buildAFactory2Game:upgradeLocked")
        }), (0, EJ.jsx)("span", {
          className: "Baf2TierTag",
          children: Ys("buildAFactory2Game:tierTag", {
            tier: String(rs)
          })
        })]
      });
      const Es = function(ss, ds) {
          if (Xs() && "Crusher" !== ss && null !== ds) {
            if (HB(cj, ds)) return {
              item: cj,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (HB(Wj, ds)) return {
              item: Wj,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: bj,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(ds, xs),
        qs = Ys(fs ? WB[Bs - 1] : Es.emptyKey),
        Ns = null !== xs ? function(ss, ds, xs, fs) {
          if (!Xs() || !xs || "Crusher" === ss || ds < 10) return null;
          const Bs = Jj(cj);
          if (fs < 3 && Bs > 1 && (2 === fs || ds >= Bs)) return {
            tier: Bs,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Gs = Jj(Wj);
          if (1 === fs && Gs > 1) return {
            tier: Gs,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(ds, xs, fs, Bs) : null;
      return (0, EJ.jsxs)("div", {
        className: Ef()("Baf2UpgradeSocket", {
          Fitted: fs
        }),
        children: [(0, EJ.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [fs && Gs, !fs && (0, EJ.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, EJ.jsx)(Vf.d, {
              itemName: Es.item,
              amount: 0
            })
          })]
        }), (0, EJ.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, EJ.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Ys("buildAFactory2Game:upgradeTitle")
          }), (0, EJ.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: qs
          }), fs && Bs >= 2 && "Crusher" === ds && (0, EJ.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Ys("buildAFactory2Game:couplerCrusherHint")
          }), Ns && null !== xs && xs < Ns.tier && (0, EJ.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, EJ.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, EJ.jsx)(Lf.e, {
                name: "lock"
              })
            }), Ys(Ns.lockedKey), (0, EJ.jsx)("span", {
              className: "Baf2TierTag",
              children: Ys("buildAFactory2Game:tierTag", {
                tier: String(Ns.tier)
              })
            })]
          }), Ns && null !== xs && xs >= Ns.tier && (0, EJ.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Ys(Ns.nextKey)
          })]
        })]
      })
    }

    function HB(ss, ds) {
      const xs = Jj(ss);
      return xs > 1 && ds >= xs
    }
    var vB = xs(40190);
    const UB = (0, Gj.J)(Rj.Condenser, Rj.Condenser.fluidMade),
      TB = .05;
    class yB extends XB {}

    function ZB(ss) {
      return BJ(ss, "")
    }

    function CB(ss, ds, xs) {
      return ss(ds ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: xs
      })
    }

    function AB(ss, ds, xs, fs) {
      return xs <= TB && fs <= TB ? null : fs <= TB || xs <= TB ? CB(ss, ds, fs <= TB ? BJ(xs, "+") : BJ(fs, "\u2212")) : ss(ds ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: ZB(xs),
        used: ZB(fs)
      })
    }

    function zB(ss, ds) {
      return Math.min(100, 100 * ss / Math.max(1, ds))
    }

    function aB(ss) {
      let {
        stored: ds,
        cap: xs,
        netPerS: fs,
        rates: Bs,
        cryo: Gs
      } = ss;
      const {
        t: Ys
      } = (0, wf.I)(), Xs = function(ss, ds, xs, fs) {
        return xs <= 0 ? ss("buildAFactory2Game:waterNoStorage") : ds >= xs ? ss("buildAFactory2Game:powerFull") : fs > TB ? ss("buildAFactory2Game:powerFullIn", {
          time: XJ(ss, (xs - ds) / fs)
        }) : fs < -.05 ? ds <= 0 ? ss("buildAFactory2Game:waterEmpty") : ss("buildAFactory2Game:powerEmptyIn", {
          time: XJ(ss, ds / -fs)
        }) : ss("buildAFactory2Game:powerSteady")
      }(Ys, ds, xs, fs), rs = xs > 0 && ds < xs && Math.abs(fs) <= TB, Es = Ys(Gs ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), qs = null !== Bs ? `${Bs} \xb7 ${Xs}` : rs ? Es : `${Es} \xb7 ${Xs}`;
      return (0, EJ.jsxs)(EJ.Fragment, {
        children: [(0, EJ.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, EJ.jsx)("div", {
            style: {
              width: `${zB(ds,xs)}%`
            }
          })
        }), (0, EJ.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, EJ.jsx)("span", {
            children: xs > 0 && Ys("buildAFactory2Game:powerStored", {
              stored: (0, Gj.V)(ds),
              cap: (0, Gj.V)(xs)
            })
          }), (0, EJ.jsx)("span", {
            className: Ef()("Baf2WaterNet", {
              Draining: fs < -.05
            }),
            children: qs
          })]
        })]
      })
    }

    function lB(ss) {
      let {
        water: ds,
        at: xs,
        side: fs = null
      } = ss;
      const {
        t: Bs
      } = (0, wf.I)(), Gs = OB(), [Ys, Xs, rs] = ds;
      return (0, EJ.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, EJ.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, EJ.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: Bs(null === fs ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${fs}`)
          }), (0, EJ.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Gs.send(Gj.E, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [xs[0], xs[1], xs[2]],
                baf2WaterOpenCryo: "cryoOut" === fs
              })
            },
            children: Bs("buildAFactory2Game:waterDetails")
          })]
        }), (0, EJ.jsx)(aB, {
          stored: Ys,
          cap: Xs,
          netPerS: rs,
          rates: CB(Bs, "cryoOut" === fs, BJ(Math.abs(rs), rs < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === fs
        })]
      })
    }

    function oB(ss, ds) {
      var xs, fs, Bs;
      const Gs = !0 === ds.baf2WaterCryo,
        Ys = null !== (xs = null === (fs = ds.baf2WaterMakers.find((ss => ss[0] === (Gs ? Gj.e : "Condenser")))) || void 0 === fs ? void 0 : fs[1]) && void 0 !== xs ? xs : 0,
        Xs = [],
        rs = (ds, xs, fs) => {
          ds > 0 && Xs.push(ss(1 === ds ? xs : fs, {
            count: String(ds)
          }))
        };
      return Gs ? rs(Ys, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : rs(Ys, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), rs(null !== (Bs = ds.baf2WaterPipes) && void 0 !== Bs ? Bs : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), rs(ds.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Xs.join(" \xb7 ")
    }

    function mB(ss, ds) {
      if (!0 === ds.baf2WaterCryo) return function(ss, ds) {
        const xs = Rj[Gj.e];
        switch (ds.baf2WaterThis) {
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
            var fs;
            const [Bs, Gs] = null !== (fs = ds.baf2WaterThisRates) && void 0 !== fs ? fs : [(0, Gj.J)(xs, xs.cryoMade), (0, Gj.J)(xs, xs.powerPerOp)];
            return !0 === ds.baf2WaterDriven ? {
              text: ss("buildAFactory2Game:cryoThisMixerDriven", {
                rate: ZB(Bs)
              }),
              bad: !1
            } : {
              text: ss("buildAFactory2Game:cryoThisMixer", {
                rate: ZB(Bs),
                power: ZB(Gs)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: ss("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(ss, ds);
      const xs = !0 === ds.baf2WaterDriven,
        fs = Rj.Condenser;
      switch (ds.baf2WaterThis) {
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
              tank: (0, Gj.V)(Gj.u),
              cap: (0, Gj.V)(ds.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var Bs;
          const [Gs, Ys] = null !== (Bs = ds.baf2WaterThisRates) && void 0 !== Bs ? Bs : [UB, (0, Gj.J)(fs, fs.powerPerOp)];
          return xs ? {
            text: ss("buildAFactory2Game:waterThisCondenserDriven", {
              rate: ZB(Gs)
            }),
            bad: !1
          } : {
            text: ss("buildAFactory2Game:waterThisCondenser", {
              rate: ZB(Gs),
              power: ZB(Ys)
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

    function IB(ss, ds) {
      const xs = ds.baf2WaterMakers.some((ss => !0 === ss[5]));
      if (!0 === ds.baf2WaterCryo) {
        const fs = ds.baf2WaterUsedPerS - ds.baf2WaterMadePerS,
          Bs = xs || fs <= TB ? 0 : (0, Gj.F)(fs);
        return 0 === Bs ? null : Bs > 1 ? ss("buildAFactory2Game:cryoNextMixers", {
          mixers: String(Bs)
        }) : ss("buildAFactory2Game:cryoNextOne")
      }
      const fs = xs ? null : function(ss, ds) {
        const xs = ds - ss;
        return xs <= TB ? null : Math.ceil(xs / UB)
      }(ds.baf2WaterMadePerS, ds.baf2WaterUsedPerS);
      return null === fs ? null : fs > 1 ? ss("buildAFactory2Game:waterNextCondensers", {
        condensers: String(fs)
      }) : ss("buildAFactory2Game:waterNextOne")
    }

    function QB(ss) {
      let {
        item: ds,
        label: xs,
        note: fs,
        value: Bs,
        dim: Gs,
        bad: Ys
      } = ss;
      return (0, EJ.jsxs)("li", {
        className: Ef()("Baf2WaterRow", {
          Dim: Gs,
          Bad: Ys
        }),
        children: [(0, EJ.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, EJ.jsx)(Vf.d, {
            itemName: ds,
            amount: 0
          })
        }), (0, EJ.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, EJ.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: xs
          }), fs && (0, EJ.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: fs
          })]
        }), (0, EJ.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: Bs
        })]
      })
    }

    function kB(ss) {
      return vB.n[ss] ? ss : "Reactor Port"
    }

    function PB(ss) {
      let {
        message: ds
      } = ss;
      const {
        t: xs
      } = (0, wf.I)(), fs = !0 === ds.baf2WaterCryo, Bs = (ss, ds) => CB(xs, fs, BJ(ss, ds));
      return (0, EJ.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, EJ.jsxs)("section", {
          children: [(0, EJ.jsxs)("h3", {
            children: [xs("buildAFactory2Game:waterMakes"), (0, EJ.jsx)("span", {
              children: Bs(ds.baf2WaterMadePerS, "+")
            })]
          }), (0, EJ.jsxs)("ul", {
            children: [0 === ds.baf2WaterMakers.length && (0, EJ.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: xs(fs ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), ds.baf2WaterMakers.map((ss => {
              let [ds, fs, Gs, Ys, Xs, rs] = ss;
              const Es = xs("buildAFactory2Game:powerRunning", {
                amount: String(Gs)
              });
              let qs = Xs > 0 ? xs("buildAFactory2Game:waterMakerPower", {
                running: Es,
                power: ZB(Xs)
              }) : Es;
              return rs && (qs = xs(0 === Gs && Ys <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, EJ.jsx)(QB, {
                item: ds,
                label: `${(0,Qf.h)(xs,ds)} \xd7${fs}`,
                note: qs,
                value: Gs > 0 || rs && Ys > 0 ? Bs(Ys, "+") : xs("buildAFactory2Game:powerIdle"),
                dim: 0 === Gs && !rs,
                bad: rs
              }, ds)
            }))]
          })]
        }), (0, EJ.jsxs)("section", {
          children: [(0, EJ.jsxs)("h3", {
            children: [xs("buildAFactory2Game:waterUses"), (0, EJ.jsx)("span", {
              children: Bs(ds.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, EJ.jsxs)("ul", {
            children: [0 === ds.baf2WaterUsers.length && (0, EJ.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: xs(fs ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), ds.baf2WaterUsers.map((ss => {
              let [ds, fs, Gs, Ys] = ss;
              const Xs = vB.n[ds] ? (0, Qf.h)(xs, ds) : ds;
              return (0, EJ.jsx)(QB, {
                item: kB(ds),
                label: fs > 1 ? `${Xs} \xd7${fs}` : Xs,
                note: Ys ? xs("buildAFactory2Game:waterPortFirst") : void 0,
                value: Gs > 0 ? Bs(Gs, "\u2212") : xs("buildAFactory2Game:powerIdle"),
                dim: 0 === Gs
              }, ds)
            }))]
          })]
        })]
      })
    }

    function nB(ss) {
      var ds, xs, Bs, Gs, Ys;
      let {
        store: Xs,
        close: rs
      } = ss;
      const {
        t: Es
      } = (0, wf.I)(), qs = function(ss) {
        const [ds, xs] = (0, fs.useState)((() => ss.get()));
        return (0, fs.useEffect)((() => (xs(ss.get()), ss.subscribe((() => {
          xs(ss.get())
        })))), [ss]), ds
      }(Xs), Ns = null !== (ds = null === qs || void 0 === qs ? void 0 : qs.baf2WaterStored) && void 0 !== ds ? ds : 0, Ks = null !== (xs = null === qs || void 0 === qs ? void 0 : qs.baf2WaterCap) && void 0 !== xs ? xs : 0, ws = null !== (Bs = null === qs || void 0 === qs ? void 0 : qs.baf2WaterMadePerS) && void 0 !== Bs ? Bs : 0, Ls = null !== (Gs = null === qs || void 0 === qs ? void 0 : qs.baf2WaterUsedPerS) && void 0 !== Gs ? Gs : 0, Vs = null !== (Ys = null === qs || void 0 === qs ? void 0 : qs.baf2WaterNetPerS) && void 0 !== Ys ? Ys : ws - Ls, Fs = qs && mB(Es, qs), is = qs && IB(Es, qs), Os = !0 === (null === qs || void 0 === qs ? void 0 : qs.baf2WaterCryo);
      return (0, EJ.jsx)(GB.e, {
        close: rs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, EJ.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, EJ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, EJ.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== qs && Ks <= 0 ? (0, EJ.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, EJ.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, EJ.jsx)(Vf.d, {
                  itemName: Os ? Bd.f : Gj.l,
                  amount: 0
                })
              }), (0, EJ.jsxs)("div", {
                children: [(0, EJ.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Es(Os ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), qs && (0, EJ.jsx)("p", {
                  children: oB(Es, qs)
                })]
              })]
            }), (0, EJ.jsx)(YB.i, {
              onClick: rs
            })]
          }), qs && Fs && (0, EJ.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, EJ.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, EJ.jsx)(aB, {
                stored: Ns,
                cap: Ks,
                netPerS: Vs,
                cryo: Os,
                rates: AB(Es, Os, ws, Ls)
              })
            }), (0, EJ.jsx)("div", {
              className: Ef()("Baf2WaterThis", {
                Bad: Fs.bad
              }),
              children: Fs.text
            }), qs.baf2WaterDriven && (0, EJ.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, EJ.jsx)(Lf.e, {
                name: "bolt"
              }), Es(Os ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), is && (0, EJ.jsx)("p", {
              className: "Baf2WaterNext",
              children: is
            }), (0, EJ.jsx)(PB, {
              message: qs
            })]
          })]
        })
      })
    }

    function MB(ss) {
      let {
        requests: ds,
        children: xs
      } = ss;
      return (0, EJ.jsx)(iB.Provider, {
        value: ds,
        children: (0, EJ.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: ss => {
            ss.repeat && "Enter" === ss.key && (ss.preventDefault(), ss.stopPropagation())
          },
          children: xs
        })
      })
    }
    class tB {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(ss, ds) {
        const xs = this.get(ss);
        xs && null === ds.opLeftMs && null === ds.fuelLeftMs && ds.status === xs.status ? ds = {
          ...ds,
          opLeftMs: xs.opLeftMs,
          fuelLeftMs: xs.fuelLeftMs,
          burning: xs.burning
        } : this.updates++, this.pos = ss, this.view = ds;
        for (const fs of this.listeners) fs()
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

    function hB(ss, ds, xs, fs) {
      return "noFuel" === ds && fs && !Mj(Rj[ss]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === ds && !0 === (null === xs || void 0 === xs ? void 0 : xs.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === ds && !0 === (null === xs || void 0 === xs ? void 0 : xs.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === ds && !0 === (null === xs || void 0 === xs ? void 0 : xs.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === ds && !0 === (null === xs || void 0 === xs ? void 0 : xs.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : DB(ds, xs) ? "buildAFactory2Game:machineStatus_noInputShort" : function(ss, ds) {
        const xs = Rj[ss];
        if ("noFuel" === ds && void 0 !== xs.fuels) return Mj(xs) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (xs.mobFarm && ("noInput" === ds || "badInput" === ds)) return `buildAFactory2Game:machineStatus_${ds}MobFarm`;
        if ("outputFull" === ds && (void 0 !== xs.table || xs.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === ds && Aj(xs)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== xs.cryoMade && ("noInput" === ds || "noOutlet" === ds || "fluidFull" === ds)) return `buildAFactory2Game:machineStatus_${ds}Mixer`;
        return `buildAFactory2Game:machineStatus_${ds}`
      }(ss, ds)
    }

    function DB(ss, ds) {
      return "noInput" === ss && null !== ds && void 0 !== ds && ds.input && ds.inputShort ? {
        input: ds.input,
        short: ds.inputShort
      } : null
    }

    function sG(ss) {
      return qf(ss) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== ss.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function jG(ss) {
      const ds = (0, Is.Re)(ss);
      return `Baf2Pane Baf2Pane${ds.charAt(0).toUpperCase()}${ds.slice(1)}`
    }

    function dG(ss, ds) {
      const [xs, Bs] = (0, fs.useState)((() => ss.get(ds)));
      return (0, fs.useEffect)((() => {
        Bs(ss.get(ds));
        const xs = ss.subscribe((() => {
          Bs(ss.get(ds))
        }));
        return () => {
          xs(), ss.forget(ds)
        }
      }), [ss, ...ds]), xs
    }

    function xG(ss, ds, xs, fs) {
      const Bs = Rj[ss],
        Gs = ds && Bs.couplable ? Tj(Bs, xs) : Bs,
        Ys = null !== fs && kj(Gs) ? function(ss, ds) {
          var xs;
          return null !== (xs = null !== ds && kj(ss) ? Dj[ds] : void 0) && void 0 !== xs ? xs : ss.opMs
        }(Gs, sd(fs)) : Gs.opMs;
      return Ys === Gs.opMs ? Gs : {
        ...Gs,
        opMs: Ys
      }
    }

    function fG(ss) {
      let {
        running: ds,
        opMs: xs,
        opLeftMs: fs,
        updateCount: Bs
      } = ss;
      return (0, EJ.jsx)("div", {
        className: Ef()("Baf2MachineProgress", {
          Running: ds
        }),
        children: (0, EJ.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: xs / 1e3 + "s",
            animationDelay: null === fs ? void 0 : (fs - xs) / 1e3 + "s"
          }
        }, Bs)
      })
    }

    function JG(ss) {
      let {
        running: ds,
        leftMs: xs,
        periodMs: fs,
        updateCount: Bs
      } = ss;
      const {
        t: Gs
      } = (0, wf.I)(), Ys = Math.min(Math.max(null !== xs && void 0 !== xs ? xs : 0, 0), fs), Xs = ds && Ys > 0, rs = Gs("buildAFactory2Game:machineBarFuel");
      return (0, EJ.jsx)("div", {
        className: Ef()("Baf2FuelBurn", {
          Draining: Xs
        }),
        role: "img",
        title: rs,
        "aria-label": rs,
        children: (0, EJ.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Xs ? {
            animationDuration: fs / 1e3 + "s",
            animationDelay: (Ys - fs) / 1e3 + "s"
          } : {
            transform: `scaleY(${Ys/fs})`
          }
        }, Bs)
      })
    }

    function BG(ss, ds, xs) {
      let [fs, Bs] = xs;
      const Gs = 1 !== fs ? Kf(ds) : null;
      return {
        amount: fs,
        have: Bs,
        item: ss(Gs || (0, Qf.d)(ds))
      }
    }

    function GG(ss) {
      return kj(ss) ? "buildAFactory2Game:machineBarMining" : Pj(ss) ? "buildAFactory2Game:machineBarCutting" : void 0 !== ss.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function YG(ss) {
      var ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is, Os, ps;
      let {
        kind: us,
        gf: gs,
        store: es,
        power: Rs,
        renderSlot: Ss
      } = ss;
      const {
        t: bs
      } = (0, wf.I)(), Ws = dG(es, gs), cs = Rj[us], Hs = null !== (ds = null === Ws || void 0 === Ws ? void 0 : Ws.coupled) && void 0 !== ds && ds, vs = null !== (xs = null === Ws || void 0 === Ws ? void 0 : Ws.couplerLevel) && void 0 !== xs ? xs : 1, Us = xG(us, Hs, vs, null !== (fs = null === Ws || void 0 === Ws || null === (Bs = Ws.dug) || void 0 === Bs ? void 0 : Bs.item) && void 0 !== fs ? fs : null), Ts = null !== (Gs = null === Ws || void 0 === Ws ? void 0 : Ws.status) && void 0 !== Gs ? Gs : null, ys = null !== (Ys = null === Ws || void 0 === Ws ? void 0 : Ws.power) && void 0 !== Ys ? Ys : null, Zs = null !== (Xs = null === Ws || void 0 === Ws ? void 0 : Ws.opLeftMs) && void 0 !== Xs ? Xs : null, Cs = null !== (rs = null === Ws || void 0 === Ws ? void 0 : Ws.dug) && void 0 !== rs ? rs : null, As = null !== Cs && kj(cs) ? Dj[null !== (Es = sd(Cs.item)) && void 0 !== Es ? Es : ""] : void 0, zs = void 0 === As ? null : 6e4 / As, as = null !== (qs = null === Ws || void 0 === Ws ? void 0 : Ws.powerCap) && void 0 !== qs ? qs : 4e3, ls = null !== (Ns = null === Ws || void 0 === Ws ? void 0 : Ws.tier) && void 0 !== Ns ? Ns : null, os = void 0 !== Us.powerMade, ms = null !== cs.fuelSlot ? Ss(cs.fuelSlot) : null, Is = Uj(cs), Qs = !Hs && !0 === (null === Ws || void 0 === Ws ? void 0 : Ws.fuelFed), ks = !Hs && !0 === (null === Ws || void 0 === Ws ? void 0 : Ws.fuelFeeds), Ps = null !== cs.fuelSlot && !Hs, ns = null !== (Ks = null === Ws || void 0 === Ws ? void 0 : Ws.fuelLeftMs) && void 0 !== Ks ? Ks : null, Ms = function(ss, ds, xs) {
        var fs;
        const Bs = null === ds ? void 0 : tj[ds];
        return Math.max(null !== (fs = null !== Bs && void 0 !== Bs ? Bs : xs) && void 0 !== fs ? fs : 0, ss.opMs)
      }(Us, null !== (ws = null === Ws || void 0 === Ws ? void 0 : Ws.burning) && void 0 !== ws ? ws : null, ns), ts = null !== (Ls = null === Ws || void 0 === Ws ? void 0 : Ws.fuelKeep) && void 0 !== Ls ? Ls : null, hs = null === Ts ? null : hB(us, Ts, Ws, Qs), Ds = null === Ts ? null : DB(Ts, Ws);
      return (0, EJ.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, EJ.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, EJ.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: bs((0, Qf.d)(us))
          }), Cs && (0, EJ.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [bs("Tree Cutter" === us ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, EJ.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, EJ.jsx)(Vf.d, {
                itemName: Cs.item,
                amount: 0
              })
            }), (0, EJ.jsx)(Ff.e, {
              text: Cs.name
            })]
          }), null !== zs && (0, EJ.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: bs("buildAFactory2Game:machineDigsFixed", {
              perMin: String(zs)
            })
          }), (null === Ws || void 0 === Ws ? void 0 : Ws.field) && (0, EJ.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, EJ.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, EJ.jsx)(Vf.d, {
                itemName: "Wheat",
                amount: 0
              })
            }), bs("buildAFactory2Game:machineField", {
              planted: String(Ws.field[0]),
              ripe: String(Ws.field[1])
            })]
          }), (0, EJ.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, EJ.jsxs)("div", {
              className: Ef()("Baf2MachineColumn", {
                Baf2Burns: Ps
              }),
              children: [null !== Us.inputSlot && (0, EJ.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, EJ.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: bs(sG(Us))
                }), Ss(Us.inputSlot)]
              }), null !== cs.fuelSlot && !Hs && (0, EJ.jsxs)("div", {
                className: Ef()("Baf2MachineSlot", {
                  Baf2FuelFed: Qs
                }),
                children: [(0, EJ.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [Qs && (0, EJ.jsx)(Lf.e, {
                    name: "fire"
                  }), bs("buildAFactory2Game:machineFuel")]
                }), (0, EJ.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, EJ.jsx)(JG, {
                    running: "running" === Ts,
                    leftMs: ns,
                    periodMs: Ms,
                    updateCount: es.updateCount
                  }), ms]
                })]
              }), null !== cs.fuelSlot && Hs && (0, EJ.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, EJ.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: bs("buildAFactory2Game:machineFuel")
                }), (0, EJ.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: bs("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": bs("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, EJ.jsx)(Lf.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, EJ.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, EJ.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: bs(GG(Us))
              }), (0, EJ.jsx)(fG, {
                running: "running" === Ts,
                opMs: Us.opMs,
                opLeftMs: Zs,
                updateCount: es.updateCount
              })]
            }), Us.outputSlots.length > 0 && (0, EJ.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, EJ.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: bs("buildAFactory2Game:machineOutput")
              }), (0, EJ.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Us.outputSlots.map((ss => (0, EJ.jsx)("div", {
                  children: Ss(ss)
                }, ss)))
              })]
            }), null !== ys && os && (0, EJ.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, EJ.jsx)("div", {
                style: {
                  height: 100 * ys / as + "%"
                }
              })
            })]
          }), Ps && null !== ts && (0, EJ.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, EJ.jsx)(Lf.e, {
              name: "arrows-rotate"
            }), bs(Pj(Us) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(ts)
            })]
          }), (Qs || ks) && (0, EJ.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, EJ.jsx)(Lf.e, {
              name: "fire"
            }), bs(Qs ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), cs.couplable && (0, EJ.jsx)(cB, {
            kind: us,
            tier: ls,
            coupled: Hs,
            level: vs,
            slot: Is === cs.fuelSlot ? ms : null !== Is ? Ss(Is) : null
          }), null !== ys && !os && !0 === (null === Ws || void 0 === Ws ? void 0 : Ws.reactorPowered) && (0, EJ.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: bs("buildAFactory2Game:machineReactorPowered")
          }), null !== ys && !os && !0 !== (null === Ws || void 0 === Ws ? void 0 : Ws.reactorPowered) && (0, EJ.jsx)(wB, {
            stored: ys,
            cap: as,
            rates: null !== (Vs = null === Ws || void 0 === Ws ? void 0 : Ws.powerRates) && void 0 !== Vs ? Vs : null
          }), (null === Ws || void 0 === Ws ? void 0 : Ws.water) && (0, EJ.jsx)(lB, {
            water: Ws.water,
            at: gs,
            side: Ws.cryo ? "waterIn" : null
          }), (null === Ws || void 0 === Ws ? void 0 : Ws.cryo) && (0, EJ.jsx)(lB, {
            water: Ws.cryo,
            at: gs,
            side: "cryoOut"
          }), null !== Ws && void 0 !== Ws && Ws.inertCoupler ? (0, EJ.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: bs("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Qf.h)(bs, Ws.inertCoupler)
            })
          }) : null !== hs && (0, EJ.jsx)("div", {
            className: Ef()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Ts
            }),
            children: bs(hs, Ds ? BG(bs, Ds.input, Ds.short) : void 0)
          })]
        }), (0, EJ.jsxs)("div", {
          className: Ef()("Baf2MachineSide", {
            Baf2SynthSide: Aj(cs)
          }),
          children: [Aj(cs) && (0, EJ.jsx)(bB, {
            gf: gs,
            taught: null !== (Fs = null === Ws || void 0 === Ws ? void 0 : Ws.taught) && void 0 !== Fs ? Fs : null
          }, gs.join(",")), os && (0, EJ.jsx)(VB, {
            kind: us,
            def: Us,
            gf: gs,
            power: Rs,
            stored: null !== ys && void 0 !== ys ? ys : 0,
            cap: as
          }), sj(cs) && (0, EJ.jsx)(eB, {
            gf: gs,
            input: null !== (is = null === Ws || void 0 === Ws ? void 0 : Ws.input) && void 0 !== is ? is : null,
            drops: null !== (Os = null === Ws || void 0 === Ws ? void 0 : Ws.farm) && void 0 !== Os ? Os : null,
            seconds: String(Us.opMs / 1e3)
          }), !os && !sj(cs) && !Aj(cs) && (0, EJ.jsx)(oJ, {
            kind: us,
            def: Us,
            input: null !== (ps = null === Ws || void 0 === Ws ? void 0 : Ws.input) && void 0 !== ps ? ps : null,
            tier: null !== ls && void 0 !== ls ? ls : 1,
            noSeeds: !0 === (null === Ws || void 0 === Ws ? void 0 : Ws.noSeeds)
          })]
        })]
      })
    }

    function XG(ss, ds, xs, fs) {
      var Bs;
      const Gs = Rj[ss],
        Ys = [Gs.inputSlot, Gs.fuelSlot, ...null !== (Bs = Gs.inputSlots) && void 0 !== Bs ? Bs : []].filter((ss => null !== ss));
      return {
        render: Bs => {
          let {
            gf: Gs,
            renderSlot: Ys
          } = Bs;
          return (0, EJ.jsx)(MB, {
            requests: fs,
            children: (0, EJ.jsx)(YG, {
              kind: ss,
              gf: Gs,
              store: ds,
              power: xs,
              renderSlot: Ys
            })
          })
        },
        quickMoveRange: Ys.length > 0 ? [Math.min(...Ys), Math.max(...Ys) + 1] : [0, 0],
        className: jG(ss)
      }
    }
    const rG = "Assembler";

    function EG(ss) {
      var ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es;
      let {
        gf: qs,
        store: Ns,
        renderSlot: Ks
      } = ss;
      const {
        t: ws
      } = (0, wf.I)(), Ls = dG(Ns, qs), Vs = null !== (ds = null === Ls || void 0 === Ls ? void 0 : Ls.tier) && void 0 !== ds ? ds : 1, Fs = null !== (xs = null === Ls || void 0 === Ls ? void 0 : Ls.taught) && void 0 !== xs ? xs : null, is = oj(rG, {
        coupled: !1,
        taught: Fs
      }), Os = null !== (fs = is.bench) && void 0 !== fs ? fs : null, ps = null !== (Bs = null === Ls || void 0 === Ls ? void 0 : Ls.status) && void 0 !== Bs ? Bs : null, us = null !== (Gs = null === Ls || void 0 === Ls ? void 0 : Ls.power) && void 0 !== Gs ? Gs : null, gs = null !== (Ys = null === Ls || void 0 === Ls ? void 0 : Ls.powerCap) && void 0 !== Ys ? Ys : 4e3;
      return (0, EJ.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, EJ.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, EJ.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: ws((0, Qf.d)(rG))
          }), Os && (0, EJ.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [ws("buildAFactory2Game:benchMakes"), (0, EJ.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, EJ.jsx)(Vf.d, {
                itemName: Os.output,
                amount: 0
              })
            }), (null === Ls || void 0 === Ls ? void 0 : Ls.taughtName) && (0, EJ.jsx)(Ff.e, {
              text: Ls.taughtName
            }), Os.outputAmount > 1 && (0, EJ.jsxs)("span", {
              children: ["\xd7", Os.outputAmount]
            })]
          }), !Os && (0, EJ.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: ws("buildAFactory2Game:benchTeachHint")
          }), (0, EJ.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, EJ.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Xs = is.inputSlots) && void 0 !== Xs ? Xs : []).map(((ss, ds) => {
                const xs = null === Os || void 0 === Os ? void 0 : Os.inputs[ds];
                return (0, EJ.jsxs)("div", {
                  className: Ef()("Baf2BenchInput", {
                    Spare: !xs
                  }),
                  children: [(0, EJ.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [Ks(ss), xs && (0, EJ.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, EJ.jsx)(Vf.d, {
                        itemName: xs.item,
                        amount: 0
                      })
                    })]
                  }), (0, EJ.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: xs ? `\xd7${xs.amount}` : "\xa0"
                  })]
                }, ss)
              }))
            }), (0, EJ.jsx)(fG, {
              running: "running" === ps,
              opMs: is.opMs,
              opLeftMs: null !== (rs = null === Ls || void 0 === Ls ? void 0 : Ls.opLeftMs) && void 0 !== rs ? rs : null,
              updateCount: Ns.updateCount
            }), (0, EJ.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, EJ.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ws("buildAFactory2Game:machineOutput")
              }), (0, EJ.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: is.outputSlots.map((ss => (0, EJ.jsx)("div", {
                  children: Ks(ss)
                }, ss)))
              })]
            })]
          }), null !== us && (0, EJ.jsx)(wB, {
            stored: us,
            cap: gs,
            rates: null !== (Es = null === Ls || void 0 === Ls ? void 0 : Ls.powerRates) && void 0 !== Es ? Es : null
          }), null !== ps && (0, EJ.jsx)("div", {
            className: Ef()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== ps
            }),
            children: ws(hB(rG, ps, Ls, !1))
          }), Os && Os.inputs.length > 1 && (0, EJ.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: ws("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, EJ.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, EJ.jsx)(IJ, {
            taught: Fs,
            tier: Vs
          }), Os && (0, EJ.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: ws("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function qG(ss) {
      var ds;
      const xs = null !== (ds = Rj[rG].inputSlots) && void 0 !== ds ? ds : [];
      return {
        render: ds => {
          let {
            gf: xs,
            renderSlot: fs
          } = ds;
          return (0, EJ.jsx)(EG, {
            gf: xs,
            store: ss,
            renderSlot: fs
          })
        },
        quickMoveRange: [Math.min(...xs), Math.max(...xs) + 1],
        className: jG(rG)
      }
    }
    var NG = xs(117),
      KG = xs(1331),
      wG = xs(3409);
    const LG = 600,
      VG = .5,
      FG = 4,
      iG = 1200,
      OG = 140,
      pG = 100,
      uG = 32,
      gG = 16,
      eG = 100.5,
      RG = 90,
      SG = 1.5,
      bG = 50;

    function WG(ss) {
      switch (gd(ss)) {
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
    const cG = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function HG(ss) {
      const ds = Math.ceil(60 * ss / pG);
      return {
        fuel: Math.max(uG, ds),
        waste: Math.max(gG, ds)
      }
    }

    function vG(ss, ds, xs) {
      const [fs, Bs, Gs] = [ss - 2, ds - 2, xs - 2];
      return 2 * (fs * Bs + Bs * Gs + Gs * fs) * OG
    }

    function UG(ss, ds, xs) {
      return Math.max(0, ss - 2) * Math.max(0, ds - 2) * Math.max(0, xs - 2)
    }

    function TG(ss, ds) {
      const [xs, fs, Bs] = ss, Gs = xs * fs * Bs, Ys = new Float32Array(Gs);
      let Xs = 0,
        rs = 0,
        Es = 0,
        qs = 0,
        Ns = 0;
      const Ks = (ss, Gs, Ys) => ss < 0 || ss >= xs || Gs < 0 || Gs >= fs || Ys < 0 || Ys >= Bs ? 0 : ds[(Gs * Bs + Ys) * xs + ss];
      for (let Fs = 0; Fs < fs; Fs++)
        for (let ss = 0; ss < Bs; ss++)
          for (let fs = 0; fs < xs; fs++) {
            const Gs = (Fs * Bs + ss) * xs + fs,
              ws = ds[Gs];
            if (1 === ws) {
              Xs++;
              let ds = 0;
              for (const [xs, Bs, Gs] of cG) {
                const Ys = Ks(fs + xs, Fs + Bs, ss + Gs);
                1 !== Ys && 2 !== Ys || ds++
              }
              Ys[Gs] = LG * (1 + VG * Math.min(ds, FG)), qs += Ys[Gs]
            } else if (2 === ws) rs++;
            else if (3 === ws) {
              Es++;
              cG.some((ds => {
                let [xs, Bs, Gs] = ds;
                return 1 === Ks(fs + xs, Fs + Bs, ss + Gs)
              })) && (Ns += iG)
            }
          }
      const ws = vG(xs + 2, fs + 2, Bs + 2),
        Ls = Math.min(qs, Ns, ws),
        Vs = Xs > 0 ? qs * pG / Xs : 0;
      return {
        rods: Xs,
        graphite: rs,
        channels: Es,
        fuelHeat: qs,
        cooling: Ns,
        size: ws,
        max: Ls,
        vol: Gs,
        powerPerUnit: Vs,
        pelletsPerMin: Vs > 0 ? Ls / Vs * 60 : 0,
        waterPerS: Ls * Gj.r,
        rodHeat: Ys
      }
    }
    const yG = 0,
      ZG = 1,
      CG = 6,
      AG = 7,
      zG = 8;

    function aG(ss, ds) {
      const [xs, fs, Bs] = ss, Gs = new Uint8Array(xs * fs * Bs), Ys = (ss, Gs, Ys) => ss < 0 || ss >= xs || Gs < 0 || Gs >= fs || Ys < 0 || Ys >= Bs ? 0 : ds[(Gs * Bs + Ys) * xs + ss];
      for (let Xs = 0; Xs < fs; Xs++)
        for (let ss = 0; ss < Bs; ss++)
          for (let fs = 0; fs < xs; fs++) {
            const rs = (Xs * Bs + ss) * xs + fs,
              Es = ds[rs];
            if (1 === Es) {
              let ds = 0;
              for (const [xs, Bs, Gs] of cG) {
                const rs = Ys(fs + xs, Xs + Bs, ss + Gs);
                ds += 1 === rs || 2 === rs ? 1 : 0
              }
              Gs[rs] = ZG + Math.min(ds, FG)
            } else if (3 === Es) {
              const ds = cG.some((ds => {
                let [xs, Bs, Gs] = ds;
                return 1 === Ys(fs + xs, Xs + Bs, ss + Gs)
              }));
              Gs[rs] = ds ? CG : AG
            } else 2 === Es && (Gs[rs] = zG)
          }
      return Gs
    }

    function lG(ss) {
      return ss.fuelHeat <= ss.cooling && ss.fuelHeat <= ss.size ? "fuel" : ss.cooling <= ss.size ? "cooling" : "size"
    }
    const oG = RG;

    function mG(ss, ds, xs) {
      return Math.round(ss * ds * xs * 25e3 * (1 + .25 * (Math.min(ss, ds, xs) - 2)))
    }

    function IG(ss) {
      return Math.max(0, Math.min(Gj.g, ss))
    }

    function QG(ss, ds, xs) {
      const fs = ds * IG(xs);
      return ss <= 0 ? 0 : fs > 0 ? Math.min(200, 100 * ss / fs) : 200
    }

    function kG(ss, ds) {
      const xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? SG : 1;
      return Math.min(ss.fuelHeat * xs, ss.cooling * IG(ds), ss.size * xs)
    }

    function PG(ss) {
      return 2 + ss / 10
    }
    const nG = "buildAFactory2Game:";

    function MG(ss) {
      var ds;
      return null !== (ds = ss.baf2RxMood) && void 0 !== ds ? ds : function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const xs = [
          ["calm", 50],
          ["warm", oG],
          ["hot", eG]
        ];
        for (const [fs, Bs] of xs)
          if (ss < Bs + (fs === ds ? 3 : 0)) return fs;
        return "alarm"
      }(ss.baf2RxHeat)
    }
    const tG = 120;

    function hG(ss) {
      const ds = ss.baf2RxState;
      if ("running" === ds && ss.baf2RxHeat > eG) return {
        label: `${nG}rxState_tooHot`,
        tone: "bad",
        fix: `${nG}rxFix_tooHot`
      };
      switch (ds) {
        case "running":
          return {
            label: `${nG}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${nG}rxState_idle`, tone: "off", fix: `${nG}rxFix_idle`
          };
        case "scram":
          return {
            label: `${nG}rxState_scram`, tone: "off", fix: ss.baf2RxHeat < bG ? `${nG}rxFix_scramCool` : `${nG}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${nG}rxState_${ds}`, tone: "off", fix: `${nG}rxFix_${ds}`
          };
        case "melted":
          return {
            label: `${nG}rxState_melted`, tone: "bad", fix: `${nG}rxFix_melted`
          };
        default:
          return {
            label: `${nG}rxState_${ds}`, tone: "warn", fix: `${nG}rxFix_${ds}`
          }
      }
    }

    function DG(ss) {
      const [ds, xs, fs] = ss.baf2RxStats;
      return {
        fuelHeat: ds,
        cooling: xs * (ss.baf2RxCryo ? Math.max(1, IG(ss.baf2RxWater / 100)) : 1),
        size: fs
      }
    }

    function sY(ss) {
      var ds;
      const xs = "idle" === ss.baf2RxState || "running" === ss.baf2RxState && ss.baf2RxHeat <= eG || "scram" === ss.baf2RxState && ss.baf2RxHeat < bG;
      if (0 === (ss.baf2RxFlags & ms) || !ss.baf2RxFormed || !xs) return null;
      const {
        fuelHeat: fs,
        cooling: Bs,
        size: Gs
      } = DG(ss), Ys = Math.min(fs, Bs, Gs), Xs = lG({
        fuelHeat: fs,
        cooling: Bs,
        size: Gs
      }), rs = "cooling" === Xs && !0 === ss.baf2RxCryoOpen && !ss.baf2RxCryo, Es = null !== (ds = ss.baf2RxCells) && void 0 !== ds ? ds : "", qs = ("fuel" === Xs || "cooling" === Xs && !0 === ss.baf2RxCryo) && Es.length > 0 && !Es.includes(String(0)), Ns = rs ? "Cryo" : "scram" === ss.baf2RxState ? "Off" : "";
      return Ys < 12e3 ? {
        key: `${nG}rxGrow_${qs?"full":Xs}${Ns}`,
        amount: Ys
      } : null
    }

    function jY(ss, ds) {
      return ss[0] === ds[0] && ss[1] === ds[1] && ss[2] === ds[2]
    }

    function dY(ss) {
      return [...ss].sort(((ss, ds) => Number(ds[2] < ds[1]) - Number(ss[2] < ss[1])))
    }

    function xY(ss, ds) {
      return ds.some((ds => {
        let [xs, fs] = ds;
        return !(fs <= 0) && ["edge", "cap", "wall", "inside"].some((ds => xs === Dd(ss, ds)))
      }))
    }

    function fY(ss, ds, xs) {
      const fs = ss.baf2RxFuel - ss.baf2RxPu > 0 ? xs : 0;
      return {
        full: ss.baf2RxWaste > ds - 3,
        fullInS: fs > 0 ? Math.max(0, ds - ss.baf2RxWaste) / fs : null
      }
    }
    const JY = {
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

    function BY(ss) {
      return GY[ss]
    }
    const GY = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function YY(ss) {
      let [ds, xs, fs] = ss;
      return Math.ceil(vG(ds, xs, fs) * Gj.r)
    }

    function XY(ss, ds) {
      return "battery" === ss ? ds[0] * ds[1] * ds[2] : function(ss) {
        let [ds, xs, fs] = ss;
        return ds * xs * fs - Math.max(0, ds - 2) * Math.max(0, xs - 2) * Math.max(0, fs - 2)
      }(ds) - 1
    }

    function rY(ss) {
      const ds = Math.max(0, ss);
      if (ds < 10) return String(Math.round(10 * ds) / 10);
      if (ds < 1e4) return Math.round(ds).toLocaleString("en-US");
      if (ds < 1e6) return `${ds<1e5?(Math.floor(ds/100)/10).toFixed(1):Math.floor(ds/1e3)}k`;
      const xs = ds / 1e6;
      return `${xs<10?(Math.floor(100*xs)/100).toFixed(2):xs<100?(Math.floor(10*xs)/10).toFixed(1):Math.floor(xs)}M`
    }

    function EY(ss) {
      return ss <= 0 ? "0" : ss >= 10 ? String(Math.round(ss)) : ss.toFixed(ss >= 1 ? 1 : 2)
    }

    function qY(ss) {
      const ds = Qd(ss, 0),
        xs = Qd(ss, ld(ss) - 1);
      return {
        lo: [Math.min(ds[0], xs[0]), Math.min(ds[1], xs[1]), Math.min(ds[2], xs[2])],
        hi: [Math.max(ds[0], xs[0]) + 1, Math.max(ds[1], xs[1]) + 1, Math.max(ds[2], xs[2]) + 1]
      }
    }
    const NY = "buildAFactory2Game:",
      KY = [`${NY}colNorth`, `${NY}colEast`, `${NY}colSouth`, `${NY}colWest`];

    function wY(ss) {
      return function(ss) {
        if (!Number.isFinite(ss)) return "";
        const ds = Math.max(1, Math.round(ss));
        if (ds < 60) return `${ds}s`;
        const xs = ds % 60;
        return 0 === xs ? ds / 60 + "m" : `${Math.floor(ds/60)}m ${xs}s`
      }(function(ss) {
        const ds = sx.FOCUS_BY_LASERS[Math.max(0, Math.min(4, ss))];
        return ds > 0 ? sx.NOVA_FOCUS / ds : 1 / 0
      }(ss))
    }

    function LY(ss) {
      const ds = Math.abs(Math.round(ss));
      return ds < 1e3 ? Math.round(ss).toLocaleString("en-US") : ds < 1e6 ? `${ds<1e5?(ss/1e3).toFixed(1).replace(/\.0$/,""):Math.round(ss/1e3)}k` : `${(ss/1e6).toFixed(ds<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function VY(ss, ds, xs) {
      if (Bx(ds) >= 0) {
        const ds = function(ss, ds) {
          return ss.find((ss => {
            let {
              focus: xs
            } = ss;
            return xs[0] === ds[0] && xs[2] === ds[2] && (ds[1] === xs[1] || ds[1] === xs[1] - 1)
          }))
        }(ss, xs);
        if (!ds) return null;
        const Bs = function(ss) {
          let ds = 0,
            xs = 0;
          for (let fs = 0; fs < 4; fs++) ds += ss.laser[fs] ? 1 : 0, xs += ss.live[fs] ? 1 : 0;
          return {
            lasers: ds,
            live: xs,
            focusPerS: sx.FOCUS_BY_LASERS[xs],
            drawPerS: sx.LASER_DRAW * xs
          }
        }({
          laser: ds.lasers,
          live: ds.live
        });
        if (0 === Bs.lasers || "noLasers" === ds.state) return {
          key: `${NY}lookColNoLasers`
        };
        if (0 === Bs.live) return {
          key: `${NY}lookColOff_blocked`
        };
        if (!(ds.on && Bs.live > 0) && ("running" !== (fs = ds.state) && "slowed" !== fs)) return {
          key: `${NY}lookColOff_${ds.state}`
        };
        if (Bs.live < Bs.lasers) return {
          key: `${NY}lookColLasersSome`,
          params: {
            lasers: String(Bs.lasers),
            live: String(Bs.live)
          }
        };
        const Gs = ds.open.filter(Boolean).length;
        return Gs < 4 ? {
          key: `${NY}lookColLasersSpots`,
          params: {
            live: String(Bs.live),
            spots: String(Gs),
            time: wY(Bs.live)
          }
        } : {
          key: `${NY}lookColLasers`,
          params: {
            live: String(Bs.live),
            time: wY(Bs.live)
          }
        }
      }
      var fs;
      if (!Gx(ds)) return null;
      const Bs = function(ss, ds) {
        for (const xs of ss) {
          const ss = Ex(xs.focus, [ds[0], ds[1], ds[2]]);
          if (ss && ss.FX === sx.LASER_D && xs.lasers[ss.dir]) return {
            entry: xs,
            dir: ss.dir
          }
        }
        return null
      }(ss, xs);
      if (!Bs) return {
        key: `${NY}lookLaserNoCollider`
      };
      const {
        entry: Gs,
        dir: Ys
      } = Bs;
      return Gs.open[Ys] ? Gs.live[Ys] ? {
        key: Gs.on ? `${NY}lookLaserFiring` : `${NY}lookLaserReady`
      } : {
        key: `${NY}lookLaserBlocked`
      } : {
        key: `${NY}lookLaserClosed`
      }
    }

    function FY(ss, ds) {
      const xs = [];
      for (let fs = 1; fs < sx.LASER_D; fs++) ss & 1 << ds * (sx.LASER_D - 1) + fs - 1 && xs.push(fs);
      return xs
    }
    const iY = {
      firing: `${NY}colSlotFiring`,
      ready: `${NY}colSlotReady`,
      blocked: `${NY}colSlotBlocked`,
      empty: `${NY}colSlotEmpty`,
      closed: `${NY}colSlotClosed`
    };

    function OY(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Gs = Ej(ss),
        Ys = Ej(ds),
        Xs = Ej(xs),
        rs = Xs.filter(Boolean).length,
        Es = Gs.filter(Boolean).length,
        qs = [0, 1, 2, 3].map((ss => Ys[ss] ? Gs[ss] ? Xs[ss] ? fs ? "firing" : "ready" : "blocked" : (ss => FY(Bs, ss).length > 0)(ss) ? "blocked" : "empty" : "closed")),
        Ns = qs.indexOf("blocked"),
        Ks = Ns < 0 && Es > 0 ? qs.indexOf("empty") : -1;
      return qs.map(((ss, ds) => {
        const xs = ds === Ns ? {
          key: `${NY}colSlotClear`
        } : ds === Ks ? {
          key: `${NY}colSlotAdd`,
          params: {
            time: wY(Math.min(4, rs + 1))
          }
        } : null;
        return {
          dir: ds,
          tone: ss,
          title: {
            key: "blocked" !== ss || Gs[ds] ? iY[ss] : `${NY}colSlotGap`,
            keys: {
              dir: KY[ds]
            }
          },
          hint: xs
        }
      }))
    }

    function pY(ss) {
      var ds;
      return "noPower" === ss.baf2ColState && ss.baf2ColRxState ? hG({
        baf2RxState: ss.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (ds = ss.baf2ColRxHeat) && void 0 !== ds ? ds : 0
      }) : null
    }

    function uY(ss) {
      const ds = Ej(ss.baf2ColSpots).filter(Boolean).length,
        xs = Ej(ss.baf2ColLive);
      let fs = 0,
        Bs = 0;
      return Ej(ss.baf2ColLasers).forEach(((ss, ds) => {
        ss && (fs++, Bs += xs[ds] ? 0 : 1)
      })), Bs > 0 ? {
        key: `${NY}colSubSome`,
        params: {
          blocked: String(Bs),
          lasers: String(fs)
        }
      } : ds < 4 ? {
        key: `${NY}colSubSpots`,
        params: {
          lasers: String(fs),
          spots: String(ds)
        }
      } : {
        key: `${NY}colSub`,
        params: {
          lasers: String(fs)
        }
      }
    }

    function gY(ss) {
      const ds = pY(ss);
      if ("idle" === ss.baf2ColRxState && ds) return {
        key: `${NY}colState_noPowerIdle`
      };
      if (ds) return {
        key: `${NY}colState_noPowerReactor`,
        keys: {
          state: ds.label
        }
      };
      if ("noInput" !== ss.baf2ColState) return {
        key: `${NY}colState_${ss.baf2ColState}`
      };
      const xs = String(Math.max(0, sx.NOVA_SA - ss.baf2ColSa)),
        fs = String(Math.max(0, sx.NOVA_GD - ss.baf2ColGd));
      return "0" !== xs && "0" !== fs ? {
        key: `${NY}colState_noInput`,
        params: {
          sa: xs,
          gd: fs
        }
      } : "0" !== xs ? {
        key: `${NY}colState_noStarAlloy`,
        params: {
          sa: xs
        }
      } : "0" !== fs ? {
        key: `${NY}colState_noGlowDust`,
        params: {
          gd: fs
        }
      } : {
        key: `${NY}colState_running`
      }
    }

    function eY(ss) {
      return ss.baf2ColP < 0 ? `${NY}colNext` : function(ss) {
        const ds = ss.baf2ColState;
        return ss.baf2ColP >= 0 && ("blocked" === ds || "noLasers" === ds || "noPower" === ds)
      }(ss) ? `${NY}colStalled` : null === RY(ss) ? `${NY}colMaking` : `${NY}colNovaIn`
    }

    function RY(ss) {
      if (ss.baf2ColP < 0 || ss.baf2ColWant <= 0) return null;
      const ds = ss.baf2ColFocusPerS * Math.min(1, ss.baf2ColDraw / ss.baf2ColWant);
      return ds > 0 ? Math.max(0, sx.NOVA_FOCUS - ss.baf2ColP) / ds : null
    }

    function SY(ss, ds) {
      const xs = [];
      for (let fs = 1; fs <= 3; fs++) {
        const Bs = [ss[0], ss[1] - fs, ss[2]];
        if (!ds(Bs)) return xs;
        xs.push(Bs)
      }
      return []
    }

    function bY(ss, ds) {
      const xs = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let fs = 0; fs < 4; fs++) {
        const Bs = fs,
          Gs = rx(ss.focus, Bs, sx.LASER_D);
        if (ss.lasers[fs] || !ss.open[fs] || !ds(Gs)) continue;
        const Ys = [];
        for (let xs = 1; xs < sx.LASER_D; xs++) {
          const fs = rx(ss.focus, Bs, xs);
          ds(fs) || Ys.push(fs)
        }
        xs.supports.push(...SY(Gs, ds)), 0 === Ys.length ? xs.free.push(Gs) : (xs.blocked.push(Gs), xs.gaps.push(...Ys))
      }
      return xs
    }
    const WY = sx.LASER_D - .25,
      cY = 4,
      HY = 2,
      vY = 16;
    const UY = {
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
        blendMode: wG.f.Standard,
        soft: !0
      },
      TY = {
        green: UY,
        pink: {
          ...UY,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function yY(ss, ds) {
      const xs = {
        ...ds.params
      };
      for (const [Bs, Gs] of Object.entries(null !== (fs = ds.keys) && void 0 !== fs ? fs : {})) {
        var fs;
        xs[Bs] = ss(Gs)
      }
      return xs
    }
    const ZY = "buildAFactory2Game:",
      CY = 2 * sx.LASER_D + 1,
      AY = sx.LASER_D;

    function zY(ss) {
      return ss(`${ZY}colFocusTip`, {
        need: LY(sx.NOVA_FOCUS)
      })
    }

    function aY(ss, ds) {
      return ss(ds.key, yY(ss, ds))
    }

    function lY(ss) {
      const ds = ss.getStatus();
      return {
        status: ds,
        entry: ds ? ss.entryAtRoot(ds.baf2ColAt) : void 0
      }
    }

    function oY(ss, ds) {
      return {
        left: 100 * (AY + ss) / CY + "%",
        top: 100 * (AY + ds) / CY + "%"
      }
    }

    function mY(ss) {
      let {
        status: ds,
        entry: xs
      } = ss;
      const fs = Ej(ds.baf2ColLasers),
        Bs = Ej(ds.baf2ColSpots),
        Gs = Ej(ds.baf2ColLive),
        Ys = !0 === (null === xs || void 0 === xs ? void 0 : xs.on),
        Xs = sx.LASER_D,
        rs = [];
      for (let ws = 0; ws < 4; ws++) {
        const [ss, , ds] = Xx[ws];
        if (Gs[ws]) {
          const xs = 100 * (Xs - 1) / CY,
            fs = ss + ds > 0 ? 100 * (AY + 1) / CY : 100 * (AY - (Xs - 1)) / CY,
            Bs = 100 * (AY + .35) / CY,
            Gs = 30 / CY,
            Es = 0 !== ss ? {
              left: `${fs}%`,
              width: `${xs}%`,
              top: `${Bs}%`,
              height: `${Gs}%`
            } : {
              top: `${fs}%`,
              height: `${xs}%`,
              left: `${Bs}%`,
              width: `${Gs}%`
            };
          rs.push((0, EJ.jsx)("i", {
            className: Ef()("Baf2ColDiagramBeam", {
              Off: !Ys
            }),
            style: Es
          }, `beam${ws}`))
        }
        const xs = fs[ws] ? "Baf2ColDiagramLaser" : Bs[ws] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        rs.push((0, EJ.jsx)("i", {
          className: xs,
          style: oY(ss * Xs, ds * Xs)
        }, `spot${ws}`))
      }
      for (let ws = 0; ws < 4; ws++) {
        if (fs[ws] || !Bs[ws]) continue;
        const [ss, , xs] = Xx[ws];
        for (const fs of FY(null !== (Es = ds.baf2ColGaps) && void 0 !== Es ? Es : 0, ws)) {
          var Es;
          rs.push((0, EJ.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: oY(ss * fs, xs * fs)
          }, `gap${ws},${fs}`))
        }
      }
      for (const [ws, , Ls] of null !== (qs = null === xs || void 0 === xs ? void 0 : xs.blockers) && void 0 !== qs ? qs : []) {
        var qs, Ns, Ks;
        const ss = ws - (null !== (Ns = null === xs || void 0 === xs ? void 0 : xs.focus[0]) && void 0 !== Ns ? Ns : 0),
          ds = Ls - (null !== (Ks = null === xs || void 0 === xs ? void 0 : xs.focus[2]) && void 0 !== Ks ? Ks : 0);
        rs.push((0, EJ.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: oY(ss, ds)
        }, `block${ss},${ds}`))
      }
      return (0, EJ.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [rs, (0, EJ.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function IY(ss) {
      let {
        status: ds
      } = ss;
      const {
        t: xs
      } = (0, wf.I)(), fs = Ej(ds.baf2ColLive).filter(Boolean).length;
      return (0, EJ.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, EJ.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: zY(xs),
          children: xs(`${ZY}colLadder`)
        }), (0, EJ.jsx)("ul", {
          children: [1, 2, 3, 4].map((ss => (0, EJ.jsx)("li", {
            className: Ef()({
              On: ss === fs
            }),
            children: xs(`${ZY}colLadderChip`, {
              lasers: String(ss),
              time: wY(ss)
            })
          }, ss)))
        })]
      })
    }

    function QY(ss) {
      let {
        item: ds,
        er: xs,
        need: fs,
        cap: Bs
      } = ss;
      const {
        t: Gs
      } = (0, wf.I)(), Ys = Math.min(xs, fs);
      return (0, EJ.jsxs)("li", {
        className: Ef()("Baf2ColTile", {
          Short: xs < fs
        }),
        children: [(0, EJ.jsx)(kY, {
          item: ds
        }), (0, EJ.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Gs(`${ZY}colOutOf`, {
            amount: String(Ys),
            cap: String(fs)
          })
        }), (0, EJ.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, EJ.jsx)("i", {
            style: {
              width: 100 * Ys / fs + "%"
            }
          })
        }), xs > fs && (0, EJ.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Gs(`${ZY}colIntakeHeld`, {
            amount: String(xs),
            cap: String(Bs)
          })
        })]
      })
    }

    function kY(ss) {
      let {
        item: ds
      } = ss;
      const {
        t: xs
      } = (0, wf.I)();
      return (0, EJ.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, EJ.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, EJ.jsx)(Vf.d, {
            itemName: ds,
            amount: 0
          })
        }), (0, EJ.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Qf.h)(xs, ds)
        })]
      })
    }

    function PY(ss) {
      switch (ss.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function nY(ss) {
      var ds, xs, Bs;
      let {
        store: Gs,
        close: Ys
      } = ss;
      const {
        t: Xs
      } = (0, wf.I)(), rs = OB(), {
        status: Es,
        entry: qs
      } = function(ss) {
        const [ds, xs] = (0, fs.useState)((() => lY(ss)));
        return (0, fs.useEffect)((() => (xs(lY(ss)), ss.subscribe((() => {
          xs(lY(ss))
        })))), [ss]), ds
      }(Gs), [Ns, Ks] = (0, fs.useState)(null), ws = null === Es || void 0 === Es ? void 0 : Es.baf2ColHold;
      (0, fs.useEffect)((() => {
        Ks(null)
      }), [ws]);
      const Ls = (0, fs.useRef)({
          p: -1,
          n: 0
        }),
        Vs = null !== (ds = null === Es || void 0 === Es ? void 0 : Es.baf2ColP) && void 0 !== ds ? ds : -1;
      Vs < Ls.current.p && Ls.current.n++, Ls.current.p = Vs;
      const Fs = (0, fs.useRef)(null),
        [is] = (0, fs.useState)((() => {
          return (ss = Gs.heldAtOpen()) === xx || ss === fx ? {
            key: `${NY}colBeltItIn`,
            item: ss
          } : null;
          var ss
        }));
      if (!Es) return null;
      const Os = Es.baf2ColMember,
        ps = Es.baf2ColP >= 0,
        us = function(ss, ds) {
          if (ss.baf2ColP >= 0 && ss.baf2ColDraw > 0) {
            const ds = ss.baf2ColWant > 0 ? Math.min(1, ss.baf2ColDraw / ss.baf2ColWant) : 0;
            return {
              focus: ss.baf2ColFocusPerS * ds,
              draw: ss.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === ss.baf2ColState && ds && ds.draw > 0 ? {
            ...ds,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(Es, Fs.current);
      Fs.current = us.draw > 0 ? us : null;
      const gs = "slowed" === Es.baf2ColState || "noPower" === Es.baf2ColState,
        es = RY(Es),
        Rs = null !== Ns && void 0 !== Ns ? Ns : Es.baf2ColHold,
        Ss = function(ss) {
          var ds, xs;
          return "idle" === ss.baf2ColRxState ? null : null !== (ds = null === (xs = pY(ss)) || void 0 === xs ? void 0 : xs.fix) && void 0 !== ds ? ds : null
        }(Es),
        bs = null === Ss && null === is ? function(ss) {
          var ds;
          const xs = ss.baf2ColSentTo;
          if (!xs) return null;
          const fs = null !== (ds = ss.baf2ColSentHeld) && void 0 !== ds ? ds : null;
          return {
            key: null === fs ? `${NY}colNovaSentToMachine` : `${NY}colNovaSentTo`,
            target: xs,
            er: fs
          }
        }(Es) : null,
        Ws = ps ? Xs(`${ZY}colFocusOf`, {
          focus: LY(Es.baf2ColP),
          need: LY(sx.NOVA_FOCUS)
        }) : null;
      return (0, EJ.jsx)(GB.e, {
        close: Ys,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, EJ.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, EJ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, EJ.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, EJ.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, EJ.jsx)(Vf.d, {
                  itemName: jx,
                  amount: 0
                })
              }), (0, EJ.jsxs)("div", {
                children: [(0, EJ.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Qf.h)(Xs, jx)
                }), (0, EJ.jsx)("p", {
                  children: aY(Xs, uY(Es))
                })]
              })]
            }), (0, EJ.jsx)(YB.i, {
              onClick: Ys
            })]
          }), (0, EJ.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, EJ.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, EJ.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, EJ.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Xs(eY(Es), {
                    time: null === es ? "" : XJ(Xs, es)
                  })
                }), (0, EJ.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, EJ.jsx)("i", {
                    style: {
                      width: (ps ? 100 * Es.baf2ColP / sx.NOVA_FOCUS : 0) + "%"
                    }
                  }, Ls.current.n)
                }), (0, EJ.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, EJ.jsxs)("span", {
                    title: zY(Xs),
                    children: [(0, EJ.jsx)("b", {
                      children: LY(us.focus)
                    }), " ", Xs(`${ZY}colFocusPerS`)]
                  }), (0, EJ.jsxs)("span", {
                    className: Ef()("Baf2ColDraw", {
                      Short: gs
                    }),
                    children: [(0, EJ.jsx)(Lf.e, {
                      name: "bolt"
                    }), gs ? Xs(`${ZY}colDrawOf`, {
                      draw: LY(Es.baf2ColDraw),
                      want: LY(Es.baf2ColWant)
                    }) : Xs(`${ZY}colPowerPerS`, {
                      rate: LY(us.draw)
                    })]
                  }), null !== Ws && (0, EJ.jsx)("span", {
                    className: "Soft",
                    children: Ws
                  })]
                })]
              }), (0, EJ.jsx)("p", {
                className: Ef()("Baf2ColState", PY(Es)),
                children: aY(Xs, gY(Es))
              }), null !== Ss && (0, EJ.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Xs(Ss)
              }), null === Ss && null !== is && (0, EJ.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Xs(is.key, {
                  item: (0, Qf.h)(Xs, is.item)
                })
              }), bs && (0, EJ.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Xs(bs.key, {
                  target: (0, Qf.h)(Xs, bs.target),
                  amount: String(null !== (xs = bs.er) && void 0 !== xs ? xs : 0)
                })
              }), (0, EJ.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, EJ.jsx)(QY, {
                  item: xx,
                  er: Es.baf2ColSa,
                  need: sx.NOVA_SA,
                  cap: sx.SA_CAP
                }), (0, EJ.jsx)(QY, {
                  item: fx,
                  er: Es.baf2ColGd,
                  need: sx.NOVA_GD,
                  cap: sx.GD_CAP
                }), (0, EJ.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, EJ.jsx)(kY, {
                    item: "Nova Matter"
                  }), (0, EJ.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Xs(`${ZY}colNovaHeld`, {
                      amount: String(Es.baf2ColOut),
                      cap: String(sx.OUT_CAP)
                    })
                  }), Os && (0, EJ.jsx)(YB.l, {
                    className: "Baf2ColTake",
                    disabled: 0 === Es.baf2ColOut,
                    onClick: () => {
                      rs.send(Nj, {
                        baf2ColAt: Es.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: Xs(`${ZY}colTake`)
                  })]
                })]
              }), Os && (0, EJ.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": Rs,
                className: Ef()("Baf2ColHold", {
                  On: Rs
                }),
                onClick: ss => {
                  ss.detail > 0 && ss.currentTarget.blur(), Ks(!Rs), rs.send(Nj, {
                    baf2ColAt: Es.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !Rs
                  })
                },
                children: [(0, EJ.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, EJ.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, EJ.jsx)("b", {
                    children: Xs(`${ZY}colHold`)
                  }), (0, EJ.jsx)("span", {
                    children: Xs(`${ZY}colHoldNote`)
                  })]
                })]
              })]
            }), (0, EJ.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, EJ.jsx)(mY, {
                status: Es,
                entry: qs
              }), (0, EJ.jsx)("ul", {
                className: "Baf2ColSlots",
                children: OY(Es.baf2ColLasers, Es.baf2ColSpots, Es.baf2ColLive, us.beamsOn, null !== (Bs = Es.baf2ColGaps) && void 0 !== Bs ? Bs : 0).map((ss => (0, EJ.jsxs)("li", {
                  className: ss.tone,
                  children: [(0, EJ.jsx)("b", {
                    children: aY(Xs, ss.title)
                  }), null !== ss.hint && (0, EJ.jsx)("span", {
                    children: aY(Xs, ss.hint)
                  })]
                }, ss.dir)))
              }), (0, EJ.jsx)(IY, {
                status: Es
              })]
            })]
          })]
        })
      })
    }
    const MY = "buildAFactory2Game:",
      tY = 36e5,
      hY = 864e5;

    function DY(ss, ds, xs) {
      return Math.max(0, Math.ceil((ss + ds - Math.max(xs, ss)) / 1e3))
    }

    function sX(ss) {
      return ss.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function jX(ss) {
      return "Homestead" === ss
    }

    function dX(ss) {
      return function(ss) {
        let ds = 0;
        for (const xs of ss) {
          const ss = /^Island ([1-9]\d{0,5})$/.exec(xs);
          ss && (ds = Math.max(ds, Number(ss[1])))
        }
        return `Island ${ds+1}`
      }(ss.map((ss => ss.baf2IslandName)))
    }

    function xX(ss, ds) {
      return function(ss) {
        return `${MY}islandsBlocked${ss[0].toUpperCase()}${ss.slice(1)}`
      }("degraded" === ss && 0 === ds ? "stuck" : ss)
    }

    function fX(ss) {
      return ss.filter((ss => {
        var ds;
        return !ss.baf2IslandActive && void 0 === ss.baf2IslandUnreadable && void 0 === (null === (ds = ss.baf2IslandCoop) || void 0 === ds ? void 0 : ds.baf2CoopState)
      })).length
    }

    function JX(ss) {
      return "coopMoving" === ss || "coopUnreachable" === ss
    }

    function BX(ss, ds) {
      const xs = ds > 0;
      return {
        change: null === ss && !xs,
        switch: (null === ss || "degraded" === ss || JX(ss)) && !xs,
        rename: "loading" !== ss && "degraded" !== ss && "stuck" !== ss
      }
    }

    function GX(ss, ds) {
      return void 0 === ss || "corrupt" === ss && ds
    }
    const YX = ef.b + 15e3;

    function XX(ss, ds, xs) {
      if (null !== ss && void 0 !== ss && ss.untilGone) {
        var fs;
        return !("dismiss" === ss.untilGone && void 0 === (null === (fs = ds.baf2IslandCoop) || void 0 === fs ? void 0 : fs.baf2CoopState)) && xs - ss.atMs < YX
      }
      return void 0 !== ss && xs - ss.atMs < ef.b && ds.baf2IslandName === ss.from
    }

    function rX(ss) {
      return "core" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.core : "islands" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.backToCore : void 0
    }

    function EX(ss) {
      return `\0${ss}\0`
    }

    function qX(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const fs = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Gs of Object.keys(xs)) fs[Gs] = EX(Gs);
      let Bs = Object.keys(fs).length > 0 ? ss(ds, fs) : ss(ds);
      for (const [Gs, Ys] of Object.entries(xs)) Bs = Bs.split(EX(Gs)).join(Ys);
      return Bs
    }

    function NX(ss, ds) {
      return ss ? ds ? "enabled" : "disabled" : "hidden"
    }
    const KX = {
      removed: `${MY}islandsCoopRemoved`,
      deleted: `${MY}islandsCoopDeleted`,
      notReady: `${MY}islandsCoopNotReady`,
      gone: `${MY}islandsCoopGone`
    };

    function wX(ss) {
      var ds;
      return "member" !== (null === (ds = ss.baf2IslandCoop) || void 0 === ds ? void 0 : ds.baf2CoopRole) && "newer" !== ss.baf2IslandUnreadable
    }

    function LX(ss, ds, xs, fs, Bs, Gs) {
      const Ys = ss.baf2IslandActive,
        Xs = ss.baf2IslandUnreadable,
        rs = ss.baf2IslandCoop,
        Es = function(ss, ds, xs) {
          return {
            switch: ss.switch && void 0 === ds,
            delete: ss.change && GX(ds, xs)
          }
        }(ds, Xs, fs),
        qs = Ys && void 0 !== rs && void 0 === rs.baf2CoopState && "coopUnreachable" === Gs,
        Ns = {
          switch: NX((!Ys || qs) && void 0 === Xs, qs || Es.switch),
          switchLabel: qs ? "tryAgain" : "switch",
          rename: NX(!0, ds.rename),
          delete: NX(!Ys, Es.delete),
          deleteWaits: !Ys && GX(Xs, fs),
          people: NX(void 0 !== ss.baf2IslandInvitable || Bs && Ys && void 0 === Xs && void 0 === rs, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        Ks = !Ys && Es.delete;
      if (void 0 === rs) return xs ? {
        ...Ns,
        delete: NX(!Ys, !1),
        deleteWaits: !1,
        note: Ks ? {
          key: `${MY}islandsCoopKeepOwn`
        } : null
      } : Ns;
      const ws = rs.baf2CoopState,
        Ls = rs.baf2CoopMembers.length > 1,
        Vs = {
          ...Ns,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== ws && "member" === rs.baf2CoopRole) return {
        ...Vs,
        dismiss: NX(!0, ds.rename),
        note: {
          key: KX[ws],
          names: {
            owner: rs.baf2CoopOwner
          }
        }
      };
      if (void 0 !== ws) {
        let ss = {
          key: `${MY}islandsCoopOwnLost`
        };
        return Ks && Ls ? ss = {
          key: `${MY}islandsCoopDeleteMembers`
        } : Ks && xs && (ss = {
          key: `${MY}islandsCoopKeepOwn`
        }), {
          ...Vs,
          delete: NX(!Ys, Es.delete && !Ls && !xs),
          deleteWaits: Ns.deleteWaits && !Ls && !xs,
          note: ss
        }
      }
      if ("member" === rs.baf2CoopRole) return {
        ...Ns,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: NX(!0, Ys ? ds.switch : ds.rename)
      };
      const Fs = rs.baf2CoopManageHere;
      let is = null;
      var Os;
      Fs || Ys ? Ks && Ls ? is = {
        key: `${MY}islandsCoopDeleteMembers`
      } : Ks && xs && (is = {
        key: `${MY}islandsCoopKeepOwn`
      }) : is = {
        key: null !== (Os = rs.baf2CoopLeft) && void 0 !== Os && Os.length ? `${MY}islandsCoopManageThereClaim` : `${MY}islandsCoopManageThere`
      };
      return {
        ...Ns,
        rename: NX(!0, ds.rename && Fs),
        delete: NX(!Ys, Es.delete && !Ls && !xs),
        deleteWaits: Ns.deleteWaits && !Ls && !xs,
        people: "enabled",
        peopleLabel: "players",
        unshare: NX(Fs && Ys && !Ls, ds.change),
        remove: Fs,
        note: is
      }
    }

    function VX(ss) {
      var ds;
      const xs = ss.baf2IslandCoop;
      if ("owner" !== (null === xs || void 0 === xs ? void 0 : xs.baf2CoopRole) || void 0 !== xs.baf2CoopState || null === (ds = xs.baf2CoopLeft) || void 0 === ds || !ds.length) return null;
      const fs = ss.baf2IslandActive && xs.baf2CoopManageHere;
      return {
        left: xs.baf2CoopLeft,
        claim: fs,
        goThere: !fs && xs.baf2CoopManageHere
      }
    }

    function FX(ss) {
      return ss.baf2CoopMembers.length >= ss.baf2CoopMax
    }

    function iX(ss, ds, xs) {
      return void 0 !== ss && ds < ss.answer && xs - ss.atMs < ef.b
    }
    const OX = "buildAFactory2Game:";

    function pX(ss, ds) {
      return {
        onKeyDown: xs => {
          xs.stopPropagation(), xs.nativeEvent.isComposing || 229 === xs.nativeEvent.keyCode || ("Enter" === xs.key ? (xs.preventDefault(), ss()) : "Escape" === xs.key && (xs.preventDefault(), ds()))
        }
      }
    }

    function uX(ss) {
      return {
        onKeyDown: ds => {
          "Escape" !== ds.key || ds.nativeEvent.isComposing || (ds.preventDefault(), ds.stopPropagation(), ss())
        }
      }
    }

    function gX(ss) {
      ss.currentTarget.select()
    }

    function eX(ss, ds) {
      (0, fs.useEffect)((() => {
        var xs;
        ss && (null === (xs = ds.current) || void 0 === xs || xs.scrollIntoView({
          block: "nearest"
        }))
      }), [ss, ds])
    }

    function RX(ss) {
      const [ds, xs] = (0, fs.useState)(null);
      return (0, fs.useEffect)((() => {
        const ds = document.querySelector(".UiRequests"),
          fs = ss.current;
        if (!ds || !fs || "undefined" === typeof ResizeObserver) return;
        const Bs = () => {
          const ss = ds.getBoundingClientRect(),
            Bs = fs.getBoundingClientRect(),
            Gs = fs.parentElement,
            Ys = Gs && parseFloat(getComputedStyle(Gs).paddingTop) || 0,
            Xs = function(ss, ds, xs, fs) {
              if (!ss || ss.height <= 0 || ss.right <= ds.left || ss.left >= ds.right) return null;
              const Bs = Math.max(fs, ss.bottom + 8);
              return {
                marginTop: Math.round(Bs - fs),
                maxHeight: Math.max(0, Math.floor(xs - Bs - fs))
              }
            }(ss, Bs, window.innerHeight, Ys);
          xs((ss => (null === ss || void 0 === ss ? void 0 : ss.marginTop) === (null === Xs || void 0 === Xs ? void 0 : Xs.marginTop) && (null === ss || void 0 === ss ? void 0 : ss.maxHeight) === (null === Xs || void 0 === Xs ? void 0 : Xs.maxHeight) ? ss : Xs))
        };
        Bs();
        const Gs = new ResizeObserver(Bs);
        return Gs.observe(ds), window.addEventListener("resize", Bs), () => {
          Gs.disconnect(), window.removeEventListener("resize", Bs)
        }
      }), [ss]), ds
    }

    function SX() {
      (0, fs.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function bX(ss) {
      (0, fs.useEffect)((() => {
        var ds;
        null === (ds = ss.current) || void 0 === ds || ds.focus()
      }), [ss])
    }

    function WX(ss) {
      const [ds, xs] = (0, fs.useState)(Date.now);
      return (0, fs.useEffect)((() => {
        const ds = window.setInterval((() => {
          xs(Date.now())
        }), ss);
        return () => {
          window.clearInterval(ds)
        }
      }), [ss]), ds
    }

    function cX(ss) {
      let {
        tier: ds,
        t: xs
      } = ss;
      const {
        kind: fs,
        short: Bs
      } = Fs(ds), Gs = ws(ds, Ls), Ys = xs(`${OX}${Gs.key}`, {
        ...Gs.params,
        name: xs(`${OX}${is(ds).nameKey}`)
      });
      return (0, EJ.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, EJ.jsx)("span", {
          className: Ef()("Baf2IslandTierPip", {
            Stage: "tier" !== fs
          }),
          "aria-hidden": "true",
          children: Bs
        }), Ys]
      })
    }

    function HX(ss) {
      let {
        note: ds,
        className: xs,
        t: fs
      } = ss;
      return (0, EJ.jsx)("p", {
        className: Ef()("Baf2IslandNote", xs),
        children: qX(fs, ds.key, ds.names, ds.params)
      })
    }
    const vX = "buildAFactory2Game:";

    function UX(ss) {
      let {
        message: ds,
        arrivedAtMs: xs,
        close: Bs,
        leave: Gs
      } = ss;
      const Ys = OB(),
        {
          t: Xs
        } = (0, wf.I)(),
        rs = WX(1e3),
        Es = (0, fs.useRef)(null);
      SX(), (0, fs.useEffect)((() => {
        var ss;
        null === (ss = Es.current) || void 0 === ss || ss.focus()
      }), []);
      const qs = DY(xs, ds.baf2TransferInMs, rs),
        Ns = xs + ds.baf2TransferInMs - 1e3,
        [Ks, ws] = (0, fs.useState)(null);
      (0, fs.useEffect)((() => {
        const ss = window.setTimeout((() => {
          ws(Ns)
        }), Math.max(0, Ns - Date.now()));
        return () => {
          window.clearTimeout(ss)
        }
      }), [Ns]);
      const Ls = Ks === Ns || rs >= Ns,
        Vs = ds.baf2TransferIsland,
        Fs = ds.baf2TransferOwner;
      return (0, EJ.jsx)(GB.e, {
        close: Bs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, EJ.jsxs)("section", {
          ref: Es,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, EJ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, EJ.jsxs)("div", {
              children: [(0, EJ.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Fs ? qX(Xs, `${vX}islandsTransferOwn`, {
                  island: Vs
                }) : qX(Xs, `${vX}islandsTransfer`, {
                  island: Vs,
                  owner: Fs
                })
              }), (0, EJ.jsx)("p", {
                children: Ls ? Xs(`${vX}islandsTransferNow`) : Xs(`${vX}islandsTransferIn`, {
                  time: XJ(Xs, qs)
                })
              })]
            }), (0, EJ.jsx)(YB.i, {
              ariaLabel: Xs(`${vX}islandsClose`),
              onClick: Bs
            })]
          }), !Ls && (0, EJ.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, EJ.jsx)("p", {
              className: "Baf2TransferNote",
              children: Xs(`${vX}islandsTransferNote`)
            }), (0, EJ.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, EJ.jsx)(YB.e, {
                onClick: () => {
                  Ys.send(fj, {
                    baf2CoopAction: "stay"
                  }), Gs()
                },
                children: Xs(`${vX}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var TX = xs(1765),
      yX = xs(1346),
      ZX = xs.n(yX);
    const CX = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const AX = "buildAFactory2Game:",
      zX = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function aX(ss, ds, xs) {
      return void 0 === ds ? xs : "string" === typeof ds ? ds : Array.isArray(ds) ? ds.map((ds => "string" === typeof ds ? ds : "translationKey" in ds ? ss(ds.translationKey) : "")).join("") : ss(ds.translationKey)
    }

    function lX(ss) {
      const ds = {};
      for (const [xs, fs] of Object.entries(null !== ss && void 0 !== ss ? ss : {})) ds[xs] = fs < 0 ? YJ(fs) : fs.toLocaleString("en-US");
      return ds
    }

    function oX(ss, ds) {
      const xs = ds ? "touch" : "mouse";
      return {
        use: ss(`${AX}lookUse_${xs}`),
        Use: ss(`${AX}lookUseStart_${xs}`)
      }
    }
    const mX = (0, fs.memo)((function(ss) {
      let {
        item: ds
      } = ss;
      return (0, EJ.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, EJ.jsx)(Vf.d, {
          itemName: ds,
          amount: 0
        })
      })
    }));

    function IX(ss) {
      let {
        label: ds,
        percent: xs,
        progress: fs
      } = ss;
      return (0, EJ.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, EJ.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${ds}: ${fs}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": xs,
          children: (0, EJ.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${xs}%`
            }
          })
        }), (0, EJ.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: fs
        })]
      })
    }

    function QX(ss) {
      let {
        chips: ds
      } = ss;
      return (0, EJ.jsx)("span", {
        className: "Baf2QuestChips",
        children: ds.map((ss => {
          let [ds, xs, fs] = ss;
          const Bs = xs >= fs;
          return (0, EJ.jsxs)("span", {
            className: Ef()("Baf2QuestChip", {
              Met: Bs
            }),
            children: [(0, EJ.jsx)(mX, {
              item: ds
            }), (0, EJ.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: Bs ? `\u2713${fs}` : `${xs}/${fs}`
            })]
          }, ds)
        }))
      })
    }

    function kX(ss, ds) {
      const {
        key: xs,
        params: fs
      } = ws(ds, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return ss(`${AX}${xs}`, {
        ...fs,
        name: ss(`${AX}${is(ds).nameKey}`)
      })
    }

    function PX(ss) {
      let {
        core: ds,
        t: xs
      } = ss;
      const [fs, Bs] = ds, Gs = Bs > 0 ? Math.floor(100 * fs / Bs) : 100;
      return (0, EJ.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": xs(`${AX}questCoreLabel`, {
          have: String(fs),
          need: String(Bs)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Gs,
        children: [(0, EJ.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: xs(`${AX}questCore`, {
            percent: String(Gs)
          })
        }), (0, EJ.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, EJ.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Gs}%`
            }
          })
        })]
      })
    }

    function nX(ss) {
      let {
        rows: ds,
        t: xs
      } = ss;
      const fs = ds.filter((ss => ss.done)).length;
      return (0, EJ.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": xs(`${AX}questStepsProgress`, {
          done: String(fs),
          total: String(ds.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": ds.length,
        "aria-valuenow": fs,
        children: ds.map((ss => (0, EJ.jsx)("span", {
          className: Ef()("Baf2QuestSegment", {
            Done: ss.done,
            Current: ss.current
          })
        }, ss.id)))
      })
    }
    const MX = (0, fs.memo)(hX, tX);

    function tX(ss, ds) {
      const xs = xs => ss.view.itemNames[xs] === ds.view.itemNames[xs];
      return ss.t === ds.t && ss.extra === ds.extra && (null === ss.row.item || xs(ss.row.item)) && ss.row.madeFor.every(xs) && ss.row.also.every(xs) && ZX()(ss.row, ds.row)
    }

    function hX(ss) {
      let {
        row: ds,
        view: xs,
        t: fs,
        extra: Bs
      } = ss;
      const {
        isTouchScreen: Gs
      } = (0, Yf.o)(["isTouchScreen"]), Ys = ds.item ? function(ss, ds, xs) {
        return 1 !== xs && CX.has(ss) ? Kf(ds) : null
      }(ds.key, ds.item, ds.total) : null, Xs = Ys ? fs(Ys) : ds.item ? aX(fs, xs.itemNames[ds.item], ds.item) : "", rs = ds.also.map((ss => aX(fs, xs.itemNames[ss], ss))), Es = rs.join(", "), qs = function(ss, ds) {
        var xs;
        return ds.length < 2 ? null !== (xs = ds[0]) && void 0 !== xs ? xs : "" : ss(`${AX}listAnd`, {
          rest: ds.slice(0, -1).join(ss(`${AX}listComma`)),
          last: ds[ds.length - 1]
        })
      }(fs, [Xs, ...rs]), Ns = fs(`${AX}${ds.key}`, {
        ...oX(fs, Gs),
        ...lX(ds.params),
        item: Xs,
        also: Es,
        itemList: qs,
        total: String(ds.total)
      }), [Ks, ...ws] = Ns.split("\n"), Ls = ds.total > 1 && !ds.done && !ds.away;
      return (0, EJ.jsxs)("li", {
        className: Ef()("Baf2QuestStep", {
          Done: ds.done,
          Current: ds.current,
          JustFinished: ds.justFinished,
          Away: ds.away
        }),
        children: [!ds.done && null !== ds.item && (0, EJ.jsx)(mX, {
          item: ds.item
        }), (ds.done || null === ds.item) && (0, EJ.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: ds.done ? "\u2713" : "\u25cb"
        }), (0, EJ.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, EJ.jsx)("strong", {
            children: Ks
          }), ws.length > 0 && (0, EJ.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: ws.join(" ")
          }), !ds.done && ds.madeFor.length > 0 && (0, EJ.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: fs("buildAFactory2Game:questRowFor", {
              items: ds.madeFor.map((ss => aX(fs, xs.itemNames[ss], ss))).join(" \u2192 ")
            })
          }), Ls && (0, EJ.jsx)(IX, {
            label: Ks,
            percent: Math.round(100 * ds.amount / ds.total),
            progress: `${ds.amount.toLocaleString("en-US")}/${ds.total.toLocaleString("en-US")}`
          }), !ds.done && !ds.away && ds.chips && ds.chips.length > 0 && (0, EJ.jsx)(QX, {
            chips: ds.chips
          }), Bs]
        })]
      })
    }
    const DX = "buildAFactory2Game:",
      sr = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      jr = {
        on: `${DX}tutorialButtonOn`,
        hud: `${DX}tutorialButtonHud`,
        off: `${DX}tutorialButtonOff`
      },
      dr = {
        on: `${DX}tutorialPickedOn`,
        hud: `${DX}tutorialPickedHud`,
        off: `${DX}tutorialPickedOff`
      };
    class xr {
      constructor(ss, ds, xs) {
        this.requests = ss, this.quests = ds, this.toasts = xs
      }
      next() {
        const ss = function(ss) {
            return Hs[(Hs.indexOf(ss) + 1) % Hs.length]
          }(this.quests.get().tutorial),
          ds = this.quests.setTutorial(ss);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: ss,
          baf2TutorialSeq: ds
        }), this.toasts.show({
          baf2ToastText: [(0, Is.ue)({
            translationKey: dr[ss]
          }, Is.M.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function fr(ss, ds) {
      let [xs, fs] = ds;
      return ss(`${AX}${xs}`, lX(fs))
    }

    function Jr(ss) {
      let [ds, xs] = ss;
      return ds + JSON.stringify(xs)
    }

    function Br(ss) {
      let {
        goal: ds,
        t: xs
      } = ss;
      return ds ? (0, EJ.jsx)("span", {
        className: "Baf2BookGoal",
        children: xs(`${AX}${ds}`)
      }) : null
    }

    function Gr(ss) {
      let {
        view: ds,
        t: xs
      } = ss;
      if (!ds.name) return null;
      const fs = Tf(ds.rows);
      return (0, EJ.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, EJ.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: xs(`${AX}currentQuest`)
        }), (0, EJ.jsx)("strong", {
          className: "Baf2BookTitle",
          children: fr(xs, ds.name)
        }), (0, EJ.jsx)(Br, {
          goal: ds.goal,
          t: xs
        }), fs.length > 1 && (0, EJ.jsx)(nX, {
          rows: fs,
          t: xs
        }), (0, EJ.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: ds.rows.map((ss => (0, EJ.jsx)(MX, {
            row: ss,
            view: ds,
            t: xs
          }, ss.id)))
        }), ds.reward && (0, EJ.jsxs)("span", {
          className: "Baf2BookReward",
          children: [xs(`${AX}questReward`), (0, EJ.jsx)(mX, {
            item: ds.reward
          }), aX(xs, ds.itemNames[ds.reward], ds.reward)]
        })]
      })
    }

    function Yr(ss) {
      let {
        quest: ds,
        upcoming: xs,
        t: fs
      } = ss;
      return (0, EJ.jsxs)("li", {
        className: Ef()("Baf2BookQuest", {
          Done: ds[3],
          Upcoming: xs
        }),
        children: [(0, EJ.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: ds[3] ? "\u2713" : "\u25cb"
        }), (0, EJ.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, EJ.jsx)("strong", {
            className: "Baf2BookTitle",
            children: fr(fs, ds)
          }), (0, EJ.jsx)(Br, {
            goal: ds[2],
            t: fs
          })]
        })]
      })
    }

    function Xr(ss) {
      let {
        done: ds,
        total: xs,
        t: fs
      } = ss;
      const Bs = xs > 0 ? Math.round(100 * ds / xs) : 0,
        Gs = fs(`${AX}questBookChapterProgress`, {
          done: String(ds),
          total: String(xs)
        });
      return (0, EJ.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, EJ.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Gs,
          "aria-valuemin": 0,
          "aria-valuemax": xs,
          "aria-valuenow": ds,
          children: (0, EJ.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${Bs}%`
            }
          })
        }), (0, EJ.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Gs
        })]
      })
    }

    function rr(ss) {
      let {
        view: ds,
        tier: xs,
        quests: fs,
        t: Bs
      } = ss;
      const Gs = xs === ds.tier,
        Ys = (null !== fs && void 0 !== fs ? fs : []).filter((ss => !ss[4])),
        Xs = (null !== fs && void 0 !== fs ? fs : []).filter((ss => ss[4])),
        rs = Ys.filter((ss => ss[3])).length,
        Es = Gs && ds.name ? Jr(ds.name) : null,
        qs = Ys.findIndex((ss => !ss[3] && Jr(ss) === Es));
      return (0, EJ.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, EJ.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, EJ.jsx)("h3", {
            children: kX(Bs, xs)
          }), Ys.length > 0 && (0, EJ.jsx)(Xr, {
            done: rs,
            total: Ys.length,
            t: Bs
          }), Gs && ds.core && (0, EJ.jsx)(PX, {
            core: ds.core,
            t: Bs
          })]
        }), (0, EJ.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === fs && Gs && (0, EJ.jsx)(Gr, {
            view: ds,
            t: Bs
          }), Ys.map(((ss, xs) => xs === qs ? (0, EJ.jsx)(Gr, {
            view: ds,
            t: Bs
          }, Jr(ss)) : (0, EJ.jsx)(Yr, {
            quest: ss,
            upcoming: !ss[3],
            t: Bs
          }, Jr(ss))))]
        }), Gs && ds.side && (0, EJ.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, EJ.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: Bs(`${AX}questSide`)
          }), (0, EJ.jsx)("strong", {
            className: "Baf2BookTitle",
            children: fr(Bs, ds.side.name)
          }), (0, EJ.jsx)(Br, {
            goal: ds.side.goal,
            t: Bs
          }), (0, EJ.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, EJ.jsx)(MX, {
              row: ds.side.row,
              view: ds,
              t: Bs
            })
          })]
        }), Xs.length > 0 && (0, EJ.jsxs)(EJ.Fragment, {
          children: [(0, EJ.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: Bs(`${AX}questBookSidesDone`)
          }), (0, EJ.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Xs.map((ss => (0, EJ.jsx)(Yr, {
              quest: ss,
              upcoming: !1,
              t: Bs
            }, Jr(ss))))
          })]
        })]
      })
    }

    function Er(ss) {
      var ds, xs, Gs;
      let {
        store: Ys,
        tutorial: Xs,
        close: rs
      } = ss;
      const {
        t: Es
      } = (0, wf.I)(), Ns = (0, TX.f)(Rf, Ys.get()), Ks = null !== (ds = Ns.tier) && void 0 !== ds ? ds : 1, [ws, Ls] = (0, fs.useState)(null), is = (null === ws || void 0 === ws ? void 0 : ws.at) === Ks ? ws.tier : Ks, Os = (0, fs.useRef)(null), ps = null !== Ns.chapters;
      (0, fs.useEffect)((() => {
        var ss;
        Os.current && (Os.current.scrollTop = 0);
        const ds = null === (ss = Os.current) || void 0 === ss ? void 0 : ss.querySelector(".Baf2BookQuest.Current");
        if (Os.current && ds) {
          const ss = ds.getBoundingClientRect().bottom - Os.current.getBoundingClientRect().bottom;
          ss > 0 && (Os.current.scrollTop += Math.min(ss, ds.getBoundingClientRect().top - Os.current.getBoundingClientRect().top))
        }
      }), [is, ps]);
      const us = null === (xs = Ns.chapters) || void 0 === xs ? void 0 : xs.find((ss => {
        let [ds] = ss;
        return ds === is
      }));
      return (0, EJ.jsx)(GB.e, {
        close: rs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, EJ.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: zX,
          children: [(0, EJ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, EJ.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: Es(`${AX}questBookTitle`)
            }), (0, EJ.jsx)(YB.l, {
              className: "Baf2BookTutorialButton",
              disabled: !Ns.tutorialKnown,
              ariaLabel: Es(jr[Ns.tutorial]),
              title: Es(jr[Ns.tutorial]),
              onClick: () => {
                Xs.next()
              },
              children: (0, EJ.jsx)(Lf.e, {
                name: sr[Ns.tutorial]
              })
            }), (0, EJ.jsx)(YB.i, {
              onClick: rs
            })]
          }), (0, EJ.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": Es(`${AX}questBookChapters`),
            "data-pad-initial-area": !0,
            children: Bs.slice(0, qs()).map(((ss, ds) => {
              const xs = ds + 1,
                {
                  kind: fs,
                  short: Bs
                } = Fs(xs),
                Gs = Vs(xs, Ks),
                Ys = Gs ? Es(`${AX}coreAtomicHidden`) : kX(Es, xs);
              return (0, EJ.jsx)("li", {
                children: (0, EJ.jsx)("button", {
                  type: "button",
                  className: Ef()({
                    Stage: "tier" !== fs,
                    Atomic: "atomic" === fs,
                    Current: xs === Ks,
                    Selected: xs === is
                  }),
                  disabled: xs > Ks,
                  "aria-pressed": xs === is,
                  "aria-label": Ys,
                  title: Gs ? void 0 : Ys,
                  onClick: () => {
                    Ls({
                      tier: xs,
                      at: Ks
                    })
                  },
                  children: Gs ? "?" : Bs
                })
              }, ss.nameKey)
            }))
          }), (0, EJ.jsxs)("div", {
            ref: Os,
            className: "Baf2BookBody",
            children: [vf(Ns) && is === Ks && (0, EJ.jsx)("p", {
              className: "Baf2BookEmpty",
              children: Es(`${AX}questBookAllDone`)
            }), (0, EJ.jsx)(rr, {
              view: Ns,
              tier: is,
              quests: null !== (Gs = null === us || void 0 === us ? void 0 : us[1]) && void 0 !== Gs ? Gs : null,
              t: Es
            })]
          })]
        })
      })
    }
    const qr = "buildAFactory2Game:";

    function Nr(ss) {
      let {
        tiers: ds,
        from: xs,
        tier: fs,
        shown: Bs,
        RN: Gs
      } = ss;
      const {
        t: Ys
      } = (0, wf.I)(), Xs = ds.map(((ss, ds) => {
        const Xs = xs + ds,
          {
            kind: rs,
            short: Es
          } = Fs(Xs),
          qs = Vs(Xs, fs);
        return (0, EJ.jsx)("li", {
          children: (0, EJ.jsx)("button", {
            type: "button",
            className: Ef()({
              Stage: "tier" !== rs,
              Silhouette: qs,
              Reached: Xs <= fs,
              Current: Xs === fs,
              Next: Xs === fs + 1,
              Selected: Xs === Bs
            }),
            disabled: qs,
            "aria-pressed": Xs === Bs,
            "aria-label": qs ? Ys(`${qr}coreAtomicHidden`) : void 0,
            title: qs ? void 0 : Ys(`${qr}${ss.nameKey}`),
            onClick: () => {
              Gs(Xs)
            },
            children: qs ? "?" : Es
          })
        }, ss.nameKey)
      }));
      return (0, EJ.jsx)(EJ.Fragment, {
        children: Xs
      })
    }

    function Kr(ss) {
      let {
        id: ds,
        label: xs,
        tiers: fs,
        from: Bs,
        ...Gs
      } = ss;
      return (0, EJ.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, EJ.jsx)("span", {
          id: ds,
          className: "Baf2CoreLadderLabel",
          children: xs
        }), (0, EJ.jsx)("ol", {
          "aria-labelledby": ds,
          children: (0, EJ.jsx)(Nr, {
            ...Gs,
            tiers: fs,
            from: Bs
          })
        })]
      })
    }

    function wr(ss) {
      const {
        t: ds
      } = (0, wf.I)(), xs = Bs.findIndex((ss => void 0 !== ss.stage)), fs = Bs.findIndex((ss => void 0 !== ss.reactorTier)), Gs = xs < 0 ? Bs : Bs.slice(0, xs), Ys = xs < 0 ? [] : Bs.slice(xs, fs < 0 ? void 0 : fs), rs = fs < 0 || !Xs() ? [] : Bs.slice(fs);
      return (0, EJ.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, EJ.jsx)(Kr, {
          ...ss,
          id: "baf2CoreTiersLabel",
          label: ds(`${qr}coreTiersLabel`),
          tiers: Gs,
          from: 1
        }), Ys.length > 0 && (0, EJ.jsx)(Kr, {
          ...ss,
          id: "baf2CoreStagesLabel",
          label: ds(`${qr}coreStagesLabel`),
          tiers: Ys,
          from: xs + 1
        }), rs.length > 0 && (0, EJ.jsx)(Kr, {
          ...ss,
          id: "baf2CoreAtomicLabel",
          label: ds(`${qr}coreAtomicLabel`),
          tiers: rs,
          from: fs + 1
        })]
      })
    }
    const Lr = "buildAFactory2Game:";

    function Vr(ss) {
      let {
        item: ds,
        itemNames: xs,
        children: fs
      } = ss;
      return (0, EJ.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, EJ.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, EJ.jsx)(Vf.d, {
            itemName: ds,
            amount: 0
          })
        }), (0, EJ.jsx)(Ff.e, {
          text: xs[ds]
        }), fs]
      })
    }

    function Fr(ss) {
      const ds = new Map;
      for (const {
          block: fs
        }
        of ss.newDeposits) {
        var xs;
        ds.set(fs, (null !== (xs = ds.get(fs)) && void 0 !== xs ? xs : 0) + 1)
      }
      return [...ds]
    }

    function ir(ss) {
      let {
        value: ds,
        label: xs,
        more: fs
      } = ss;
      return (0, EJ.jsxs)("li", {
        children: [(0, EJ.jsx)("strong", {
          children: ds
        }), (0, EJ.jsx)("span", {
          children: xs
        }), fs > 0 && (0, EJ.jsxs)("em", {
          children: ["+", fs]
        })]
      })
    }

    function Or(ss) {
      let {
        items: ds,
        itemNames: xs
      } = ss;
      const {
        t: Bs
      } = (0, wf.I)(), [Gs, Ys] = (0, fs.useState)(null), Xs = null !== Gs && ds.includes(Gs) ? Gs : null;
      return (0, EJ.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, EJ.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: Bs(`${Lr}coreRewardUnlocks`)
        }), (0, EJ.jsx)("ul", {
          children: ds.map((ss => (0, EJ.jsx)("li", {
            children: (0, EJ.jsx)("button", {
              type: "button",
              className: Ef()("Baf2PanelIcon", {
                Picked: ss === Xs
              }),
              title: (0, Qf.h)(Bs, ss),
              "aria-label": (0, Qf.h)(Bs, ss),
              "aria-pressed": ss === Xs,
              onClick: () => {
                Ys(ss === Xs ? null : ss)
              },
              children: (0, EJ.jsx)(Vf.d, {
                itemName: ss,
                amount: 0
              })
            })
          }, ss)))
        }), (0, EJ.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Xs && (0, EJ.jsxs)(EJ.Fragment, {
            children: [(0, EJ.jsx)(Ff.e, {
              text: xs[Xs]
            }), " \xb7 ", (0, EJ.jsx)(Ff.e, {
              text: xs[Ws(Xs)]
            })]
          }), null === Xs && Bs(`${Lr}coreRecipeTap`)]
        })]
      })
    }

    function pr(ss) {
      var ds, xs;
      let {
        def: fs,
        tier: Bs,
        itemNames: Gs
      } = ss;
      const {
        t: Ys
      } = (0, wf.I)(), Xs = Bs > 1 ? is(Bs - 1) : void 0, rs = Math.round(2 * fs.islandRadius), Es = Xs ? Math.round(2 * Xs.islandRadius) : rs, qs = Bs >= 3 ? wx(Bs) : null;
      return (0, EJ.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, EJ.jsxs)("ul", {
          className: Ef()("Baf2CoreStats", {
            Four: null !== qs
          }),
          children: [(0, EJ.jsx)(ir, {
            value: `${rs}\xd7${rs}`,
            label: Ys(`${Lr}coreStatIsland`),
            more: rs - Es
          }), (0, EJ.jsx)(ir, {
            value: String(fs.machineAllowance),
            label: Ys(`${Lr}coreStatMachines`),
            more: fs.machineAllowance - (null !== (ds = null === Xs || void 0 === Xs ? void 0 : Xs.machineAllowance) && void 0 !== ds ? ds : fs.machineAllowance)
          }), (0, EJ.jsx)(ir, {
            value: String(fs.beltAllowance),
            label: Ys(`${Lr}coreStatBelts`),
            more: fs.beltAllowance - (null !== (xs = null === Xs || void 0 === Xs ? void 0 : Xs.beltAllowance) && void 0 !== xs ? xs : fs.beltAllowance)
          }), null !== qs && (0, EJ.jsx)(ir, {
            value: String(qs),
            label: Ys(`${Lr}coreStatStorage`),
            more: qs - (Xs ? wx(Bs - 1) : qs)
          })]
        }), fs.reward && (0, EJ.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, EJ.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Ys(`${Lr}coreRewardItem`)
          }), (0, EJ.jsx)(Vr, {
            item: fs.reward,
            itemNames: Gs
          })]
        }), fs.newDeposits.length > 0 && (0, EJ.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, EJ.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Ys(fs.newDeposits.length > 1 ? `${Lr}coreRewardDeposits` : `${Lr}coreRewardDeposit`)
          }), Fr(fs).map((ss => {
            let [ds, xs] = ss;
            return (0, EJ.jsx)(Vr, {
              item: ds,
              itemNames: Gs,
              children: xs > 1 && ` \xd7${xs}`
            }, ds)
          }))]
        }), fs.unlocks.length > 0 && (0, EJ.jsx)(Or, {
          items: fs.unlocks,
          itemNames: Gs
        }), (0, EJ.jsx)(ur, {
          tier: Bs
        })]
      })
    }

    function ur(ss) {
      let {
        tier: ds
      } = ss;
      const {
        t: xs
      } = (0, wf.I)(), fs = ff[ds];
      if (!fs) return null;
      const Bs = xf(ds, 0, 0).barrierMax !== xf(ds - 1, 0, 0).barrierMax;
      return (0, EJ.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, EJ.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, EJ.jsx)(Vf.d, {
            itemName: Bs ? tx.Chestplate : Mx,
            amount: 0
          })
        }), xs(`${Lr}gearPerkLine`, {
          perk: xs(`${Lr}${fs}`)
        })]
      })
    }

    function gr(ss, ds) {
      return null === ss ? ds : ss.value
    }

    function er(ss, ds, xs, fs) {
      return null === ss || xs - ss.atMs >= fs ? null : Object.is(ss.value, ds) ? ss.armed ? null : ss : ss.armed ? ss : {
        ...ss,
        armed: !0
      }
    }

    function Rr(ss, ds) {
      const xs = ds.filter((ds => {
        var xs;
        return !1 !== (null === (xs = ss.get(ds)) || void 0 === xs ? void 0 : xs.value)
      }));
      for (const [fs, Bs] of ss) Bs.value && !ds.includes(fs) && xs.push(fs);
      return xs
    }

    function Sr(ss, ds) {
      const [xs, Bs] = (0, fs.useState)((() => new Map)), Gs = () => {
        Bs((ds => function(ss, ds, xs, fs) {
          var Bs;
          let Gs = null;
          for (const [Ys, Xs] of ss) {
            const Bs = er(Xs, ds(Ys), xs, fs);
            Bs !== Xs && (Gs ??= new Map(ss), null === Bs ? Gs.delete(Ys) : Gs.set(Ys, Bs))
          }
          return null !== (Bs = Gs) && void 0 !== Bs ? Bs : ss
        }(ds, ss, Date.now(), ef.b)))
      };
      (0, fs.useEffect)((() => {
        Gs()
      }), [ds]), (0, fs.useEffect)((() => {
        if (0 === xs.size) return;
        const ss = Math.min(...[...xs.values()].map((ss => ss.atMs))),
          ds = setTimeout(Gs, Math.max(0, ss + ef.b - Date.now()) + 1);
        return () => {
          clearTimeout(ds)
        }
      }), [xs, ds]);
      return [xs, (ds, xs) => {
        Bs((fs => {
          const Bs = new Map(fs);
          return Bs.set(ds, function(ss, ds, xs) {
            return {
              value: ss,
              atMs: xs,
              armed: !Object.is(ss, ds)
            }
          }(xs, ss(ds), Date.now())), Bs
        }))
      }]
    }
    const br = "buildAFactory2Game:";

    function Wr(ss) {
      let {
        message: ds,
        itemNames: xs
      } = ss;
      const Bs = OB(),
        {
          t: Gs
        } = (0, wf.I)(),
        [Ys, Xs] = (0, fs.useState)(!1),
        [rs, Es] = function(ss) {
          const [ds, xs] = Sr((ds => ss.includes(ds)), ss);
          return [Rr(ds, ss), xs]
        }(ds.baf2CoreBankPaused),
        qs = new Set(rs),
        Ns = [...ds.baf2CoreBanked];
      for (const fs of qs) Ns.some((ss => {
        let [ds] = ss;
        return ds === fs
      })) || Ns.push([fs, 0]);
      return 0 === Ns.length ? null : (0, EJ.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, EJ.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Ys,
          onClick: () => {
            Xs(!Ys)
          },
          children: [(0, EJ.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Gs(`${br}coreBankedLater`)
          }), (0, EJ.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: Ns.map((ss => {
              let [ds, xs] = ss;
              const fs = qs.has(ds);
              return (0, EJ.jsxs)("span", {
                className: Ef()({
                  Paused: fs
                }),
                title: fs ? Gs(`${br}coreBankPausedTag`) : void 0,
                children: [(0, EJ.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, EJ.jsx)(Vf.d, {
                    itemName: ds,
                    amount: 0
                  })
                }), xs, fs && (0, EJ.jsx)(Lf.e, {
                  name: "pause"
                })]
              }, ds)
            }))
          }), (0, EJ.jsx)(Lf.e, {
            name: Ys ? "angle-up" : "angle-down"
          })]
        }), Ys && (0, EJ.jsxs)(EJ.Fragment, {
          children: [(0, EJ.jsx)("ul", {
            children: Ns.map((ss => {
              let [ds, fs] = ss;
              const Ys = qs.has(ds);
              return (0, EJ.jsxs)("li", {
                children: [(0, EJ.jsxs)(Vr, {
                  item: ds,
                  itemNames: xs,
                  children: [(0, EJ.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: fs
                  }), Ys && (0, EJ.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Gs(`${br}coreBankPausedTag`)
                  })]
                }), (0, EJ.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, EJ.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === fs,
                    onClick: () => {
                      Bs.send(ps, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: ds,
                        baf2CoreAmount: fs
                      })
                    },
                    children: Gs(`${br}coreTake`)
                  }), (0, EJ.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      Bs.send(ps, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: ds
                      }), Es(ds, !Ys)
                    },
                    children: Gs(Ys ? `${br}coreBankResume` : `${br}coreBankStop`)
                  })]
                })]
              }, ds)
            }))
          }), (0, EJ.jsx)("p", {
            className: "Baf2CoreHint",
            children: Gs(`${br}coreBankNote`)
          })]
        })]
      })
    }
    const cr = "buildAFactory2Game:";

    function Hr(ss) {
      const ds = Math.max(0, Math.floor(ss));
      return `${Math.floor(ds/60)}:${String(ds%60).padStart(2,"0")}`
    }

    function vr(ss) {
      let {
        item: ds
      } = ss;
      return (0, EJ.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, EJ.jsx)(Vf.d, {
          itemName: ds,
          amount: 0
        })
      })
    }

    function Ur() {
      return (0, EJ.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, EJ.jsx)(Lf.e, {
          name: "bolt"
        })
      })
    }

    function Tr(ss) {
      let {
        charge: ds,
        hint: xs,
        itemNames: fs
      } = ss;
      const Bs = OB(),
        {
          t: Gs
        } = (0, wf.I)(),
        [Ys, Xs, rs, Es, qs, Ns, Ks] = ds,
        [ws, Ls] = function(ss) {
          var ds;
          const [xs, fs] = Sr((() => ss), ss);
          return [gr(null !== (ds = xs.get("")) && void 0 !== ds ? ds : null, ss), ss => {
            fs("", ss)
          }]
        }(Ks),
        Vs = ws === Ks ? Ns : !ws,
        Fs = Es >= qs,
        is = Ys.find((ss => {
          let [, ds, xs] = ss;
          return xs < .9 * ds
        }));
      let Os = `${cr}coreChargeWaiting`,
        us = {};
      return Fs ? Os = `${cr}coreChargeDone` : ws ? Os = `${cr}coreChargeStopped` : Vs && xs ? (Os = `${cr}${xs[0]}`, us = {
        item: (0, Qf.h)(Gs, xs[1])
      }) : Vs && is ? (Os = `${cr}coreChargeShort`, us = {
        item: (0, Qf.h)(Gs, is[0])
      }) : Vs && Xs > 0 && !rs ? Os = `${cr}coreChargePower` : Vs && (Os = `${cr}coreChargeRunning`), (0, EJ.jsxs)("div", {
        className: Ef()("Baf2CoreCharge", {
          Waiting: !Vs && !Fs,
          Done: Fs
        }),
        children: [(0, EJ.jsxs)("h4", {
          children: [Gs(`${cr}coreChargeTitle`), (0, EJ.jsx)("span", {
            children: Gs(`${cr}coreChargeProgress`, {
              done: Hr(Es),
              need: Hr(qs)
            })
          })]
        }), (0, EJ.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, EJ.jsx)("div", {
            style: {
              width: 100 * Math.min(Es, qs) / qs + "%"
            }
          })
        }), (0, EJ.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Ys.map((ss => {
            var ds;
            let [xs, Bs, Ys] = ss;
            const Xs = Ys >= .9 * Bs;
            return (0, EJ.jsxs)("li", {
              className: Ef()({
                Done: Xs,
                Short: Vs && !Xs
              }),
              children: [(0, EJ.jsx)(vr, {
                item: xs
              }), (0, EJ.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, EJ.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, EJ.jsx)(Ff.e, {
                    text: null !== (ds = fs[xs]) && void 0 !== ds ? ds : xs
                  }), (0, EJ.jsx)("span", {
                    children: Gs(`${cr}coreChargeItem`, {
                      now: String(Ys),
                      need: String(Bs)
                    })
                  })]
                }), (0, EJ.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, EJ.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Ys/Bs)}%`
                    }
                  })
                })]
              })]
            }, xs)
          })), Xs > 0 && (0, EJ.jsxs)("li", {
            className: Ef()("Baf2CoreChargePower", {
              Short: Vs && !rs
            }),
            children: [(0, EJ.jsx)(Ur, {}), (0, EJ.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, EJ.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, EJ.jsx)("span", {
                  children: Gs(`${cr}coreChargePowerRow`, {
                    power: Bj(Xs)
                  })
                })
              })
            })]
          })]
        }), (0, EJ.jsx)("p", {
          className: "Baf2CoreHint",
          children: Gs(Os, us)
        }), !Fs && (Vs || ws) && (0, EJ.jsx)("button", {
          type: "button",
          className: Ef()("Baf2CoreChargeToggle", {
            Stopped: ws
          }),
          onClick: () => {
            Bs.send(ps, {
              baf2CoreAction: "chargePause"
            }), Ls(!ws)
          },
          children: Gs(ws ? `${cr}coreChargeRestart` : `${cr}coreChargeStop`)
        })]
      })
    }

    function yr(ss) {
      let {
        charge: ds,
        reached: xs,
        itemNames: fs
      } = ss;
      const {
        t: Bs
      } = (0, wf.I)();
      return (0, EJ.jsxs)("div", {
        className: Ef()("Baf2CoreCharge", {
          Done: xs
        }),
        children: [(0, EJ.jsxs)("h4", {
          children: [Bs(`${cr}coreChargeTitle`), (0, EJ.jsx)("span", {
            children: Bs(`${cr}coreChargeSpecTime`, {
              time: Hr(ds.seconds)
            })
          })]
        }), (0, EJ.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [ds.items.map((ss => {
            var ds;
            let {
              item: Gs,
              amount: Ys
            } = ss;
            return (0, EJ.jsxs)("li", {
              className: Ef()({
                Done: xs
              }),
              children: [(0, EJ.jsx)(vr, {
                item: Gs
              }), (0, EJ.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, EJ.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, EJ.jsx)(Ff.e, {
                    text: null !== (ds = fs[Gs]) && void 0 !== ds ? ds : Gs
                  }), (0, EJ.jsx)("span", {
                    children: Bs(`${cr}coreChargeSpecItem`, {
                      need: String(Ys)
                    })
                  })]
                })
              })]
            }, Gs)
          })), ds.powerPerS > 0 && (0, EJ.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, EJ.jsx)(Ur, {}), (0, EJ.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, EJ.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, EJ.jsx)("span", {
                  children: Bs(`${cr}coreChargePowerRow`, {
                    power: Bj(ds.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const Zr = "buildAFactory2Game:";

    function Cr(ss) {
      let {
        def: ds,
        reached: xs,
        banked: fs,
        itemNames: Bs
      } = ss;
      const {
        t: Gs
      } = (0, wf.I)();
      return (0, EJ.jsx)("ul", {
        className: "Baf2CoreCost",
        children: ds.cost.map((ss => {
          let {
            item: ds,
            amount: Ys
          } = ss;
          const Xs = xs ? 0 : fs(ds);
          return (0, EJ.jsx)("li", {
            children: (0, EJ.jsx)(Vr, {
              item: ds,
              itemNames: Bs,
              children: (0, EJ.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Xs > 0 ? Gs(`${Zr}coreBankedFor`, {
                  amount: String(Xs),
                  total: String(Ys)
                }) : `\xd7${Ys}`
              })
            })
          }, ds)
        }))
      })
    }

    function Ar(ss, ds) {
      if (ds >= qs()) return ss(`${Zr}coreMaxTier`);
      const xs = Es[ds + 1];
      return xs && !xs.startsWith("upgradeCore") ? ss(`${Zr}coreGateQuest`, {
        quest: ss(`${Zr}quest_${xs}`)
      }) : ss(`${Zr}coreGateClosed`)
    }

    function zr() {
      const {
        t: ss
      } = (0, wf.I)(), ds = OB(), xs = (0, fs.useRef)(null), Bs = (0, fs.useRef)(Date.now());
      return eX(!0, xs), (0, EJ.jsx)("div", {
        ref: xs,
        className: "Baf2CoreGrow",
        children: (0, EJ.jsx)(YB.l, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - Bs.current >= 600 && ds.send(ps, {
              baf2CoreAction: "submit"
            })
          },
          children: ss(`${Zr}coreGrow`)
        })
      })
    }

    function ar(ss) {
      let {
        message: ds,
        itemNames: xs,
        next: fs
      } = ss;
      const Bs = OB(),
        {
          t: Gs
        } = (0, wf.I)(),
        Ys = ds.baf2CoreTier,
        Xs = ds.baf2CoreReady,
        rs = ds.baf2CoreNeeds.filter((ss => {
          let [, ds, xs, fs] = ss;
          return fs > 0 && ds < xs
        })),
        Es = ds.baf2CoreNeeds.every((ss => {
          let [, ds, xs] = ss;
          return ds >= xs
        })),
        qs = ds.baf2CoreKeep;
      return (0, EJ.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, EJ.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Xs && (0, EJ.jsx)(zr, {}), (0, EJ.jsx)("h3", {
            children: Gs(`${Zr}coreBring`)
          }), (0, EJ.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: ds.baf2CoreNeeds.map((ss => {
              let [ds, fs, Ys, Xs] = ss;
              return (0, EJ.jsxs)("li", {
                className: Ef()({
                  Done: fs >= Ys
                }),
                children: [(0, EJ.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, EJ.jsx)(Vf.d, {
                    itemName: ds,
                    amount: 0
                  })
                }), (0, EJ.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, EJ.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, EJ.jsx)(Ff.e, {
                      text: xs[ds]
                    }), (0, EJ.jsxs)("span", {
                      children: [fs, "/", Ys]
                    })]
                  }), (0, EJ.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, EJ.jsx)("div", {
                      style: {
                        width: 100 * fs / Ys + "%"
                      }
                    }), Xs > 0 && (0, EJ.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Xs / Ys + "%"
                      }
                    })]
                  })]
                }), Xs > 0 && fs < Ys && (0, EJ.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    Bs.send(ps, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: ds
                    })
                  },
                  children: Gs(`${Zr}coreDeposit`, {
                    amount: String(Xs)
                  })
                })]
              }, ds)
            }))
          }), ds.baf2CoreCharge && (0, EJ.jsx)(Tr, {
            charge: ds.baf2CoreCharge,
            hint: ds.baf2CoreChargeHint,
            itemNames: xs
          }), !Xs && rs.length > 1 && (0, EJ.jsx)(YB.l, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              Bs.send(ps, {
                baf2CoreAction: "submit"
              })
            },
            children: Gs(`${Zr}coreHandOver`)
          }), !Xs && void 0 !== qs && (0, EJ.jsx)("p", {
            className: "Baf2CoreHint",
            children: Gs(`${Zr}coreKeepRest`, {
              item: (0, Qf.h)(Gs, qs)
            })
          }), !Xs && !Es && 0 === rs.length && void 0 === qs && (0, EJ.jsx)("p", {
            className: "Baf2CoreHint",
            children: Gs(`${Zr}coreNothingHeld`)
          }), (0, EJ.jsx)(Wr, {
            message: ds,
            itemNames: xs
          })]
        }), (0, EJ.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, EJ.jsx)("h3", {
            children: Gs(`${Zr}coreRewards`)
          }), (0, EJ.jsx)(pr, {
            def: fs,
            tier: Ys + 1,
            itemNames: xs
          })]
        })]
      })
    }

    function lr(ss) {
      let {
        message: ds,
        itemNames: xs,
        shown: fs
      } = ss;
      const {
        t: Bs
      } = (0, wf.I)(), Gs = ds.baf2CoreTier, Ys = is(fs), Xs = fs <= Gs, rs = new Map(ds.baf2CoreBanked), Es = !Os(Gs, us(ds)) && fs === Gs;
      return (0, EJ.jsxs)("div", {
        className: Ef()("Baf2CoreBody", {
          Locked: !Xs
        }),
        children: [(0, EJ.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, EJ.jsx)("h3", {
            children: Bs(Xs ? `${Zr}coreItTook` : `${Zr}coreItNeeds`)
          }), 0 === Ys.cost.length && (0, EJ.jsx)("p", {
            className: "Baf2CoreHint",
            children: Bs(`${Zr}coreTierStart`)
          }), Ys.cost.length > 0 && (0, EJ.jsx)(Cr, {
            def: Ys,
            reached: Xs,
            banked: ss => {
              var ds;
              return function(ss, ds, xs, fs) {
                let Bs = ss;
                for (let Ys = ds + 2; Ys <= xs; Ys++) {
                  var Gs;
                  const ss = is(Ys).cost.find((ss => ss.item === fs)),
                    ds = Math.min(Bs, null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.amount) && void 0 !== Gs ? Gs : 0);
                  if (Ys === xs) return ds;
                  Bs -= ds
                }
                return 0
              }(null !== (ds = rs.get(ss)) && void 0 !== ds ? ds : 0, Gs, fs, ss)
            },
            itemNames: xs
          }), Ys.charge && (0, EJ.jsx)(yr, {
            charge: Ys.charge,
            reached: Xs,
            itemNames: xs
          }), Es && (0, EJ.jsxs)(EJ.Fragment, {
            children: [(0, EJ.jsx)("p", {
              className: "Baf2CoreHint",
              children: Ar(Bs, Gs)
            }), (0, EJ.jsx)(Wr, {
              message: ds,
              itemNames: xs
            })]
          })]
        }), (0, EJ.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, EJ.jsx)("h3", {
            children: Bs(Xs ? `${Zr}coreGave` : `${Zr}coreLockedRewards`)
          }), (0, EJ.jsx)(pr, {
            def: Ys,
            tier: fs,
            itemNames: xs
          })]
        })]
      })
    }

    function or(ss, ds) {
      const {
        key: xs,
        params: fs
      } = ws(ds - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return ss(`${Zr}${xs}`, fs)
    }
    const mr = "buildAFactory2Game:",
      Ir = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Qr = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function kr(ss) {
      let {
        view: ds,
        close: xs,
        askIslands: Bs
      } = ss;
      const {
        t: Gs
      } = (0, wf.I)(), [Ys, Xs] = (0, fs.useState)(!1);
      (0, fs.useEffect)((() => {
        if (!Ys) return;
        const ss = window.setTimeout((() => {
          Xs(!1)
        }), ef.b);
        return () => {
          window.clearTimeout(ss)
        }
      }), [Ys]);
      const {
        message: rs,
        itemNames: Es
      } = ds, qs = rs.baf2CoreTier, Ns = is(qs), Ks = Os(qs, us(rs)), [Vs, Fs] = rs.baf2CoreMachines, [ps, gs] = rs.baf2CoreBelts, es = rs.baf2CoreStorage, Rs = rs.baf2CoreReady, [Ss, bs] = (0, fs.useState)(null), Ws = (null === Ss || void 0 === Ss ? void 0 : Ss.at) === qs && Ss.ready === Rs ? Ss.tier : Ks ? qs + 1 : qs;
      let cs = "coreTierLocked";
      Ws <= qs ? cs = "coreTierReached" : Ws === qs + 1 && (cs = "coreTierNext");
      const Hs = Gs(`${mr}${is(Ws).nameKey}`),
        vs = Ws === qs + 1 ? Ks : null,
        Us = ws(Ws, {
          tier: cs,
          stage: Ir[cs],
          atomic: Qr[cs]
        }),
        Ts = Gs(`${mr}${Us.key}`, {
          ...Us.params,
          name: Hs
        }),
        ys = ws(qs, Ls),
        Zs = Gs(`${mr}${ys.key}`, {
          ...ys.params,
          name: Gs(`${mr}${Ns.nameKey}`)
        });
      return (0, EJ.jsx)(GB.e, {
        close: xs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, EJ.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, EJ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, EJ.jsxs)("div", {
              children: [(0, EJ.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Gs(`${mr}coreTitle`)
              }), void 0 !== rs.baf2CoreIslandName && (0, EJ.jsx)("p", {
                className: "Baf2CoreIsland",
                children: rs.baf2CoreIslandName
              }), (0, EJ.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, EJ.jsx)("span", {
                  children: Zs
                }), (0, EJ.jsx)("span", {
                  className: Ef()({
                    Full: Vs >= Fs
                  }),
                  children: Gs(`${mr}coreMachineCount`, {
                    amount: String(Vs),
                    total: String(Fs)
                  })
                }), (0, EJ.jsx)("span", {
                  className: Ef()({
                    Full: ps >= gs
                  }),
                  children: Gs(`${mr}coreBeltCount`, {
                    amount: String(ps),
                    total: String(gs)
                  })
                }), void 0 !== es && (0, EJ.jsx)("span", {
                  className: Ef()({
                    Full: es[0] >= es[1]
                  }),
                  children: Gs(`${mr}coreStorageCount`, {
                    amount: String(es[0]),
                    total: String(es[1])
                  })
                })]
              })]
            }), (0, EJ.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [rs.baf2CoreIslands && (0, EJ.jsx)(YB.e, {
                className: "Baf2CoreIslandsButton",
                disabled: Ys,
                onClick: () => {
                  Xs(!0), Bs()
                },
                children: Gs(`${mr}islandsOpenButton`)
              }), (0, EJ.jsx)(YB.i, {
                onClick: xs
              })]
            })]
          }), (0, EJ.jsx)(wr, {
            tier: qs,
            shown: Ws,
            RN: ss => {
              bs({
                tier: ss,
                at: qs,
                ready: Rs
              })
            }
          }), (0, EJ.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Ts, Ws > qs + 1 && (0, EJ.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: or(Gs, Ws)
            })]
          }), 6 === Ws && Ws > qs && (0, EJ.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Gs(`${mr}coreStagesNote`)
          }), 11 === Ws && Ws > qs && (0, EJ.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Gs(`${mr}coreAtomicNote`)
          }), vs && (0, EJ.jsx)(ar, {
            message: rs,
            itemNames: Es,
            next: vs
          }), !vs && (0, EJ.jsx)(lr, {
            message: rs,
            itemNames: Es,
            shown: Ws
          })]
        })
      })
    }
    const Pr = {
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
    const nr = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: Mf,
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

    function Mr(ss) {
      return ss.baf2DropCometOreOnly ? "dropCometOre" : ss.baf2DropCometIsotope ? "seed" === ss.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function tr(ss) {
      let {
        message: ds,
        quests: xs,
        close: Bs,
        leave: Gs
      } = ss;
      const Ys = OB(),
        {
          t: Xs
        } = (0, wf.I)(),
        rs = (0, TX.f)(Rf, xs.get()),
        Es = function(ss) {
          var ds;
          if (!vs(ss.tutorial)) return null;
          const xs = ss.rows.find((ss => ss.current)),
            fs = xs ? Pr[xs.key] : void 0;
          return null !== (ds = null !== fs && void 0 !== fs ? fs : ss.side ? Pr[ss.side.row.key] : void 0) && void 0 !== ds ? ds : null
        }(rs),
        qs = null === rs.tier || Df(rs.tier),
        Ns = qs ? nr : nr.filter((ss => {
          let {
            item: ds
          } = ss;
          return ds !== Mf
        })),
        [Ks, ws] = (0, fs.useState)(null),
        Ls = null !== Ks && void 0 !== Ks ? Ks : !ds.baf2DropFoundSalvage && qs,
        Vs = ds.baf2DropRuinDistance,
        Fs = ds.baf2DropComet,
        is = ds.baf2DropOldWorks,
        Os = ds.baf2DropGrove,
        ps = function(ss) {
          return 2 + Number(void 0 !== ss.baf2DropComet) + Number(!!ss.baf2DropOwedComet || void 0 !== ss.baf2DropOwedWaitMinutes) + Number(void 0 !== ss.baf2DropDigDistance) + Number(void 0 !== ss.baf2DropOldWorks) + Number(void 0 !== ss.baf2DropGrove)
        }(ds),
        us = ss => {
          Ys.send("baf2Drop", {
            baf2DropTo: ss
          }), Gs()
        };
      let gs = Xs("buildAFactory2Game:dropRuinNone");
      if (null !== Vs) {
        let ss = ds.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        ds.baf2DropRuinOldWorks && (ss = "dropRuinOldWorks");
        const xs = void 0 === ds.baf2DropRuinCluster ? Xs("buildAFactory2Game:dropRuinOpen") : Xs("buildAFactory2Game:dropRuinCluster", {
          count: String(ds.baf2DropRuinCluster)
        });
        gs = `${Xs(`buildAFactory2Game:${ss}`,{distance:String(Vs)})} ${xs}`
      }
      let es = Xs("buildAFactory2Game:dropBelowDescription");
      void 0 !== ds.baf2DropBelowLook && (es = Xs("buildAFactory2Game:dropBelowLook", {
        look: Xs(ds.baf2DropBelowLook)
      }));
      const Rs = "buildAFactory2Game:wildsRegion_survivorGrove" === ds.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Ss = XJ(Xs, 60 * function(ss) {
          const [ds, xs] = (0, fs.useState)((() => Date.now())), [Bs, Gs] = (0, fs.useState)(ds);
          return (0, fs.useEffect)((() => {
            const ss = Date.now();
            xs(ss), Gs(ss)
          }), [ss]), (0, fs.useEffect)((() => {
            const ss = window.setInterval((() => {
              Gs(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(ss)
            }
          }), []), Math.max(1, ss.baf2DropRenewMinutes - Math.floor((Bs - ds) / 6e4))
        }(ds)),
        bs = function(ss, ds, xs) {
          return "ruin" === ss && !xs || "owed" === ss && !ds.baf2DropOwedComet ? null : ss
        }(Es, ds, null !== Vs),
        Ws = function(ss) {
          for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
          return Ef()("Baf2DropTile", ...xs, {
            Wanted: bs === ss
          })
        };
      return (0, EJ.jsx)(GB.e, {
        close: Bs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, EJ.jsxs)("section", {
          className: Ef()("Baf2Panel Baf2DropMap", {
            Many: ps >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, EJ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, EJ.jsxs)("div", {
              children: [(0, EJ.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Xs("buildAFactory2Game:dropMapTitle")
              }), (0, EJ.jsx)("p", {
                children: Xs("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, EJ.jsx)(YB.i, {
              onClick: Bs
            })]
          }), (0, EJ.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Fs && (0, EJ.jsxs)(YB.B, {
              className: Ws("comet", "Baf2DropComet"),
              onClick: () => {
                us("comet")
              },
              children: [(0, EJ.jsx)("strong", {
                children: Xs("buildAFactory2Game:dropComet")
              }), (0, EJ.jsx)("span", {
                children: Xs(`buildAFactory2Game:${Mr(ds)}`, {
                  distance: String(Fs)
                })
              })]
            }), ds.baf2DropOwedComet && (0, EJ.jsxs)(YB.B, {
              className: Ws("owed", "Baf2DropComet"),
              onClick: () => {
                us("owed")
              },
              children: [(0, EJ.jsx)("strong", {
                children: Xs("buildAFactory2Game:dropOwedComet")
              }), (0, EJ.jsx)("span", {
                children: ds.baf2DropOwedIsotope ? Xs("buildAFactory2Game:dropOwedIsotopeDescription") : Xs("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== ds.baf2DropOwedWaitMinutes && (0, EJ.jsxs)(YB.B, {
              className: Ws("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, EJ.jsx)("strong", {
                children: Xs("buildAFactory2Game:dropOwedComet")
              }), (0, EJ.jsx)("span", {
                children: Xs("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(ds.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, EJ.jsxs)(YB.e, {
              className: Ws("below"),
              onClick: () => {
                us("below")
              },
              children: [(0, EJ.jsx)("strong", {
                children: Xs("buildAFactory2Game:dropBelow")
              }), (0, EJ.jsx)("span", {
                children: es
              })]
            }), void 0 !== ds.baf2DropDigDistance && (0, EJ.jsxs)(YB.q, {
              className: Ws("dig"),
              onClick: () => {
                us("dig")
              },
              children: [(0, EJ.jsx)("strong", {
                children: Xs("buildAFactory2Game:dropDig")
              }), (0, EJ.jsx)("span", {
                children: Xs("buildAFactory2Game:dropDigDescription", {
                  distance: String(ds.baf2DropDigDistance),
                  y: YJ(ds.baf2DropDigY)
                })
              })]
            }), void 0 !== Os && (0, EJ.jsxs)(YB.q, {
              className: Ws("grove", "Baf2DropGrove"),
              onClick: () => {
                us("grove")
              },
              children: [(0, EJ.jsx)("strong", {
                children: Xs("buildAFactory2Game:dropGrove")
              }), (0, EJ.jsx)("span", {
                children: Xs(`buildAFactory2Game:${Rs}`, {
                  distance: String(Os)
                })
              })]
            }), (0, EJ.jsxs)(YB.l, {
              className: Ws("ruin"),
              disabled: null === Vs,
              onClick: () => {
                us("ruin")
              },
              children: [(0, EJ.jsx)("strong", {
                children: Xs("buildAFactory2Game:dropRuin")
              }), (0, EJ.jsx)("span", {
                children: gs
              })]
            }), void 0 !== is && (0, EJ.jsxs)(YB.Q, {
              className: Ws("works"),
              onClick: () => {
                us("works")
              },
              children: [(0, EJ.jsx)("strong", {
                children: Xs("buildAFactory2Game:dropOldWorks")
              }), (0, EJ.jsx)("span", {
                children: Xs("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(is)
                })
              })]
            })]
          }), (0, EJ.jsx)("p", {
            className: "Baf2DropRenew",
            children: Xs("buildAFactory2Game:dropRenew", {
              time: Ss
            })
          }), (0, EJ.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Ls,
            onToggle: ss => {
              ss.currentTarget.open !== Ls && ws(ss.currentTarget.open)
            },
            children: [(0, EJ.jsx)("summary", {
              children: Xs("buildAFactory2Game:dropSalvageWhat")
            }), (0, EJ.jsx)("p", {
              children: Xs("buildAFactory2Game:dropSalvageIntro")
            }), (0, EJ.jsx)("ul", {
              children: Ns.map((ss => {
                let {
                  item: ds,
                  nameKey: xs,
                  useKey: fs,
                  params: Bs
                } = ss;
                return (0, EJ.jsxs)("li", {
                  children: [(0, EJ.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, EJ.jsx)(Vf.d, {
                      itemName: ds,
                      amount: 0
                    })
                  }), (0, EJ.jsxs)("span", {
                    children: [(0, EJ.jsx)("strong", {
                      children: Xs(xs)
                    }), ": ", Xs(fs, Bs)]
                  })]
                }, ds)
              }))
            })]
          })]
        })
      })
    }
    const hr = "buildAFactory2Game:";

    function Dr(ss, ds) {
      return ss.sendIslandEdit(fj, {
        baf2CoopAction: "leave",
        baf2IslandId: ds.baf2IslandId
      })
    }

    function sE(ss) {
      let {
        card: ds,
        canRename: xs,
        done: Bs,
        t: Gs
      } = ss;
      const Ys = OB(),
        [Xs, rs] = (0, fs.useState)(ds.baf2IslandName),
        Es = sX(Xs),
        qs = "" === Es || jX(Es),
        Ns = () => {
          !qs && xs && (Es !== ds.baf2IslandName ? Bs(Ys.sendIslandEdit(xj, {
            baf2IslandsAction: "rename",
            baf2IslandId: ds.baf2IslandId,
            baf2IslandName: Es
          })) : Bs(null))
        },
        Ks = () => {
          Bs(null)
        };
      return (0, EJ.jsxs)("div", {
        className: "Baf2IslandForm",
        ...uX(Ks),
        children: [(0, EJ.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Gs(`${hr}islandsRenameLabel`), (0, EJ.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Xs,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: gX,
            onChange: ss => {
              rs(ss.target.value)
            },
            ...pX(Ns, Ks)
          })]
        }), "" === Es && (0, EJ.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Gs(`${hr}islandsRenameEmpty`)
        }), jX(Es) && (0, EJ.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Gs(`${hr}islandsNameReserved`)
        }), (0, EJ.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, EJ.jsx)(YB.q, {
            disabled: qs || !xs,
            onClick: Ns,
            children: Gs(`${hr}islandsRenameSave`)
          }), (0, EJ.jsx)(YB.e, {
            onClick: Ks,
            children: Gs(`${hr}islandsCancel`)
          })]
        })]
      })
    }

    function jE(ss) {
      let {
        card: ds,
        canDelete: xs,
        done: Bs,
        t: Gs
      } = ss;
      const Ys = OB(),
        [Xs, rs] = (0, fs.useState)(""),
        Es = function(ss, ds) {
          return sX(ss).toLowerCase() === sX(ds).toLowerCase()
        }(Xs, ds.baf2IslandName),
        qs = () => {
          Es && xs && Bs(Ys.sendIslandEdit(xj, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: ds.baf2IslandId
          }))
        },
        Ns = () => {
          Bs(null)
        },
        Ks = EX("name"),
        [ws, Ls = ""] = Gs(`${hr}islandsDeleteConfirm`, {
          name: Ks
        }).split(Ks);
      return (0, EJ.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...uX(Ns),
        children: [(0, EJ.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, EJ.jsxs)("span", {
            children: [ws, (0, EJ.jsx)("strong", {
              children: ds.baf2IslandName
            }), Ls]
          }), (0, EJ.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Xs,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: gX,
            onChange: ss => {
              rs(ss.target.value)
            },
            ...pX(qs, Ns)
          })]
        }), VX(ds) && (0, EJ.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Gs(`${hr}islandsDeleteLeftBack`)
        }), (0, EJ.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, EJ.jsx)(YB.Q, {
            disabled: !Es || !xs,
            onClick: qs,
            children: Gs(`${hr}islandsDeleteForGood`)
          }), (0, EJ.jsx)(YB.e, {
            onClick: Ns,
            children: Gs(`${hr}islandsCancel`)
          })]
        })]
      })
    }

    function dE(ss) {
      let {
        members: ds,
        t: xs
      } = ss;
      const fs = ds.length;
      return (0, EJ.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, EJ.jsxs)("span", {
          children: [1 === fs ? xs(`${hr}islandsPlayersOne`) : xs(`${hr}islandsPlayers`, {
            count: String(fs)
          }), " "]
        }), ds.map(((ss, ds) => (0, EJ.jsxs)("span", {
          className: Ef()("Baf2IslandMember", {
            Here: ss.baf2MemberHere
          }),
          title: ss.baf2MemberHere ? xs(`${hr}islandsPlayerHere`) : void 0,
          children: [ss.baf2MemberName, ds < fs - 1 ? ", " : ""]
        }, ss.baf2MemberKey)))]
      })
    }

    function xE(ss) {
      let {
        card: ds,
        answered: xs,
        nowMs: Bs,
        t: Gs
      } = ss;
      const Ys = OB(),
        [Xs, rs] = (0, fs.useState)(new Map),
        Es = VX(ds);
      if (!Es) return null;
      return (0, EJ.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, EJ.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Gs(`${hr}islandsLeftTitle`)
        }), (0, EJ.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Es.left.map((ss => {
            const fs = ss.baf2LeftKey,
              qs = iX(Xs.get(fs), xs, Bs),
              Ns = function(ss) {
                return 1 === ss ? [`${MY}islandsLeftItemsOne`] : [`${MY}islandsLeftItems`, {
                  count: String(ss)
                }]
              }(ss.baf2LeftItems);
            return (0, EJ.jsx)("li", {
              className: Ef()("Baf2IslandPerson", {
                Pending: qs
              }),
              children: (0, EJ.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, EJ.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ss.baf2LeftName
                }), (0, EJ.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Gs(Ns[0], Ns[1])
                }), Es.claim && (0, EJ.jsx)(YB.q, {
                  className: "Baf2IslandPersonButton",
                  disabled: qs,
                  onClick: () => {
                    (ss => {
                      const xs = Ys.sendIslandEdit(fj, {
                        baf2CoopAction: "claim",
                        baf2IslandId: ds.baf2IslandId,
                        baf2LeftKey: ss
                      });
                      rs((ds => new Map(ds).set(ss, {
                        atMs: Date.now(),
                        answer: xs
                      })))
                    })(fs)
                  },
                  children: Gs(`${hr}islandsClaim`)
                })]
              })
            }, fs)
          }))
        }), Es.goThere && (0, EJ.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Gs(`${hr}islandsClaimGoThere`)
        })]
      })
    }

    function fE(ss) {
      let {
        card: ds,
        view: xs,
        blocked: Bs,
        maxIslands: Gs,
        answered: Ys,
        nowMs: Xs,
        done: rs,
        openSocial: Es,
        t: qs
      } = ss;
      const Ns = OB(),
        [Ks, ws] = (0, fs.useState)(new Map),
        [Ls, Vs] = (0, fs.useState)(new Map),
        [Fs, is] = (0, fs.useState)(null),
        Os = (0, fs.useRef)(null);
      bX(Os);
      const ps = ds.baf2IslandId,
        us = ds.baf2IslandCoop,
        gs = null !== us && void 0 !== us && us.baf2CoopMembers.some((ss => ss.baf2MemberKey === Fs)) ? Fs : null,
        es = function(ss, ds) {
          const xs = ss.baf2IslandCoop;
          return xs && FX(xs) || null !== ds ? void 0 : ss.baf2IslandInvitable
        }(ds, Bs),
        Rs = function(ss, ds) {
          const xs = ss.baf2IslandCoop;
          return xs && FX(xs) ? {
            key: `${MY}islandsCoopFull`,
            params: {
              max: String(xs.baf2CoopMax)
            }
          } : void 0 !== ss.baf2IslandInvitable && null === ds || xs && !xs.baf2CoopManageHere ? null : "degraded" === ds || "stuck" === ds ? {
            key: `${MY}islandsInviteNotLoaded`
          } : null === ds || function(ss) {
            return "notHome" === ss || "wilds" === ss || "visiting" === ss
          }(ds) || JX(ds) ? {
            key: `${MY}islandsInviteGoThere`
          } : {
            key: `${MY}islandsInviteBusy`
          }
        }(ds, Bs),
        Ss = () => {
          var ss;
          is(null), null === (ss = Os.current) || void 0 === ss || ss.focus()
        };
      return (0, EJ.jsxs)("div", {
        ref: Os,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...uX(null === gs ? rs : Ss),
        children: [us && (0, EJ.jsxs)(EJ.Fragment, {
          children: [(0, EJ.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: qs(`${hr}islandsPlayersTitle`, {
              count: String(us.baf2CoopMembers.length),
              max: String(us.baf2CoopMax)
            })
          }), (0, EJ.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: us.baf2CoopMembers.map(((ss, ds) => {
              const fs = ss.baf2MemberKey,
                Bs = iX(Ks.get(fs), Ys, Xs);
              return (0, EJ.jsxs)("li", {
                className: Ef()("Baf2IslandPerson", {
                  Pending: Bs
                }),
                children: [(0, EJ.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, EJ.jsx)("span", {
                    className: Ef()("Baf2IslandPersonName", {
                      Here: ss.baf2MemberHere
                    }),
                    children: ss.baf2MemberName
                  }), ss.baf2MemberHere && (0, EJ.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: qs(`${hr}islandsPlayerHere`)
                  }), 0 === ds && (0, EJ.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: qs(`${hr}islandsPlayerOwner`)
                  }), xs.remove && ds > 0 && !Bs && gs !== fs && (0, EJ.jsx)(YB.S, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var ss;
                      is(fs), null === (ss = Os.current) || void 0 === ss || ss.focus()
                    },
                    children: qs(`${hr}islandsRemove`)
                  })]
                }), gs === fs && (0, EJ.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, EJ.jsx)("p", {
                    children: qX(qs, `${hr}islandsRemoveConfirm`, {
                      player: ss.baf2MemberName
                    })
                  }), (0, EJ.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, EJ.jsx)(YB.Q, {
                      onClick: () => {
                        (ss => {
                          const ds = Ns.sendIslandEdit(fj, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: ps,
                            baf2MemberKey: ss.baf2MemberKey
                          });
                          ws((xs => new Map(xs).set(ss.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: ds
                          }))), Ss()
                        })(ss)
                      },
                      children: qs(`${hr}islandsRemoveYes`)
                    }), (0, EJ.jsx)(YB.e, {
                      onClick: Ss,
                      children: qs(`${hr}islandsCancel`)
                    })]
                  })]
                })]
              }, fs)
            }))
          })]
        }), (void 0 !== es || null !== Rs) && (0, EJ.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: qs(`${hr}islandsInviteTitle`)
        }), !us && (void 0 !== es || null !== Rs) && (0, EJ.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: qs(`${hr}islandsInviteShareNote`)
        }), 0 === (null === es || void 0 === es ? void 0 : es.length) && (0, EJ.jsx)(JE, {
          openSocial: Es,
          t: qs
        }), void 0 !== es && es.length > 0 && (0, EJ.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: es.map((ss => {
            const ds = !0 === ss.baf2InvitableSent || iX(Ls.get(ss.baf2InvitableId), Ys, Xs);
            return (0, EJ.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, EJ.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, EJ.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ss.baf2InvitableName
                }), ss.baf2InvitableFull && !ds && (0, EJ.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: qs(`${hr}islandsInviteTheirFull`, {
                    max: String(Gs)
                  })
                }), (ds || !ss.baf2InvitableFull) && (0, EJ.jsx)(YB.q, {
                  className: "Baf2IslandPersonButton",
                  disabled: ds,
                  onClick: () => {
                    (ss => {
                      const ds = Ns.sendIslandEdit(fj, {
                        baf2CoopAction: "invite",
                        baf2IslandId: ps,
                        baf2InvitableId: ss
                      });
                      Vs((xs => new Map(xs).set(ss, {
                        atMs: Date.now(),
                        answer: ds
                      })))
                    })(ss.baf2InvitableId)
                  },
                  children: qs(ds ? `${hr}islandsInvited` : `${hr}islandsInvite`)
                })]
              })
            }, ss.baf2InvitableId)
          }))
        }), Rs && (0, EJ.jsx)(HX, {
          note: Rs,
          t: qs
        }), (0, EJ.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, EJ.jsx)(YB.e, {
            onClick: rs,
            children: qs(`${hr}islandsDone`)
          })
        })]
      })
    }

    function JE(ss) {
      let {
        openSocial: ds,
        t: xs
      } = ss;
      return (0, EJ.jsxs)(EJ.Fragment, {
        children: [(0, EJ.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: xs(ds ? `${hr}islandsInviteNobody` : `${hr}islandsInviteNobodyGuest`)
        }), ds && (0, EJ.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, EJ.jsx)(YB.e, {
            onClick: ds,
            children: xs("socialBar:social")
          })
        })]
      })
    }

    function BE(ss) {
      let {
        className: ds,
        text: xs,
        ConfirmButton: Bs,
        confirmLabel: Gs,
        canConfirm: Ys,
        send: Xs,
        done: rs,
        t: Es
      } = ss;
      const qs = (0, fs.useRef)(null);
      bX(qs);
      const Ns = () => {
        rs(null)
      };
      return (0, EJ.jsxs)("div", {
        ref: qs,
        tabIndex: -1,
        className: Ef()("Baf2IslandForm", ds),
        ...uX(Ns),
        children: [(0, EJ.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: xs
        }), (0, EJ.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, EJ.jsx)(Bs, {
            disabled: !Ys,
            onClick: () => {
              Ys && rs(Xs())
            },
            children: Gs
          }), (0, EJ.jsx)(YB.e, {
            onClick: Ns,
            children: Es(`${hr}islandsCancel`)
          })]
        })]
      })
    }

    function GE(ss) {
      return "hidden" !== ss
    }

    function YE(ss) {
      var ds, xs;
      let {
        card: Bs,
        keepOwn: Gs,
        blocked: Ys,
        maxIslands: Xs,
        serverNowMs: rs,
        nowMs: Es,
        actions: qs,
        full: Ns,
        waits: Ks,
        answered: ws,
        mode: Ls,
        setMode: Vs,
        pending: Fs,
        onSent: is,
        switchTo: Os,
        leave: ps,
        coopOn: us,
        openSocial: gs,
        t: es
      } = ss;
      const Rs = OB(),
        Ss = Bs.baf2IslandActive,
        bs = Ss ? null : function(ss, ds) {
          if (ss <= 0) return null;
          const xs = ds - ss;
          if (xs < fJ) return [`${MY}islandsPlayedJustNow`];
          if (xs < tY) return [`${MY}islandsPlayedMinutes`, {
            minutes: String(Math.floor(xs / fJ))
          }];
          if (xs < hY) return [`${MY}islandsPlayedHours`, {
            hours: String(Math.floor(xs / tY))
          }];
          const fs = Math.floor(xs / hY);
          return 1 === fs ? [`${MY}islandsPlayedDay`] : [`${MY}islandsPlayedDays`, {
            days: String(fs)
          }]
        }(Bs.baf2IslandLastPlayedMs, rs),
        Ws = void 0 === (cs = Bs.baf2IslandItems) ? null : 0 === cs ? [`${MY}islandsItemsNone`] : 1 === cs ? [`${MY}islandsItemsOne`] : [`${MY}islandsItems`, {
          count: String(cs)
        }];
      var cs;
      const Hs = function(ss) {
          return ss ? 1 === ss ? [`${MY}islandsWaitingOne`] : [`${MY}islandsWaiting`, {
            count: String(ss)
          }] : null
        }(Bs.baf2IslandWaiting),
        vs = Bs.baf2IslandUnreadable,
        Us = Bs.baf2IslandCoop,
        Ts = LX(Bs, qs, Gs, Ns, us, Ys),
        ys = (0, fs.useRef)(null);
      eX(null !== Ls, ys);
      const Zs = () => {
          var ss;
          Vs(null), null === (ss = ys.current) || void 0 === ss || ss.focus()
        },
        Cs = (ss, ds) => {
          Zs(), null !== ss && is(ss, ds)
        },
        As = (ss, ds) => es(`${hr}${ss}`, {
          time: XJ(es, ds)
        });
      return (0, EJ.jsxs)("li", {
        ref: ys,
        tabIndex: -1,
        className: Ef()("Baf2IslandCard", {
          Active: Ss,
          Pending: Fs,
          Shared: void 0 !== Us
        }),
        children: [(0, EJ.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, EJ.jsx)("strong", {
            className: "Baf2IslandName",
            children: Bs.baf2IslandName
          }), Ss && (0, EJ.jsx)("span", {
            className: "Baf2IslandBadge",
            children: es(`${hr}islandsOnThis`)
          }), Us && (0, EJ.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: es(`${hr}islandsShared`)
          })]
        }), "member" === (null === Us || void 0 === Us ? void 0 : Us.baf2CoopRole) && (0, EJ.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: qX(es, `${hr}islandsSharedBy`, {
            owner: Us.baf2CoopOwner
          })
        }), void 0 !== vs && (0, EJ.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: es("newer" === vs ? `${hr}islandsUnreadable` : `${hr}islandsDamaged`)
        }), "corrupt" === vs && Ns && (0, EJ.jsx)("p", {
          className: "Baf2IslandStats",
          children: es(`${hr}islandsDamagedFull`)
        }), void 0 === vs && (0, EJ.jsxs)(EJ.Fragment, {
          children: [(0, EJ.jsx)(cX, {
            tier: Bs.baf2IslandTier,
            t: es
          }), (0, EJ.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, EJ.jsx)("span", {
              children: 1 === Bs.baf2IslandQuestsDone ? es(`${hr}islandsQuestsDoneOne`) : es(`${hr}islandsQuestsDone`, {
                count: String(Bs.baf2IslandQuestsDone)
              })
            }), (0, EJ.jsx)("span", {
              children: 1 === Bs.baf2IslandMachines ? es(`${hr}islandsMachinesOne`) : es(`${hr}islandsMachines`, {
                count: String(Bs.baf2IslandMachines)
              })
            }), Ws && (0, EJ.jsx)("span", {
              children: es(Ws[0], Ws[1])
            }), Hs && (0, EJ.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: es(Hs[0], Hs[1])
            }), bs && (0, EJ.jsx)("span", {
              children: es(bs[0], bs[1])
            })]
          })]
        }), Us && void 0 === Us.baf2CoopState && "people" !== Ls && (0, EJ.jsx)(dE, {
          members: Us.baf2CoopMembers,
          t: es
        }), null === Ls && (0, EJ.jsx)(xE, {
          card: Bs,
          answered: ws,
          nowMs: Es,
          t: es
        }), Ts.note && (0, EJ.jsx)(HX, {
          note: Ts.note,
          className: Ef()({
            Unreachable: void 0 !== (null === Us || void 0 === Us ? void 0 : Us.baf2CoopState)
          }),
          t: es
        }), "rename" === Ls && (0, EJ.jsx)(sE, {
          card: Bs,
          canRename: "enabled" === Ts.rename,
          done: Cs,
          t: es
        }), "delete" === Ls && (0, EJ.jsx)(jE, {
          card: Bs,
          canDelete: "enabled" === Ts.delete,
          done: ss => {
            Cs(ss, Us ? "delete" : void 0)
          },
          t: es
        }), "people" === Ls && (0, EJ.jsx)(fE, {
          card: Bs,
          view: Ts,
          blocked: Ys,
          maxIslands: Xs,
          answered: ws,
          nowMs: Es,
          done: Zs,
          openSocial: gs,
          t: es
        }), "leave" === Ls && (0, EJ.jsx)(BE, {
          className: "Leave",
          text: qX(es, `${hr}islandsLeaveConfirm`, {
            island: Bs.baf2IslandName,
            owner: null !== (ds = null === (xs = Bs.baf2IslandCoop) || void 0 === xs ? void 0 : xs.baf2CoopOwner) && void 0 !== ds ? ds : ""
          }),
          ConfirmButton: YB.Q,
          confirmLabel: es(`${hr}islandsLeaveYes`),
          canConfirm: "enabled" === Ts.leave,
          send: () => Dr(Rs, Bs),
          done: ss => {
            Cs(ss, "leave"), null !== ss && Ss && ps()
          },
          t: es
        }), "unshare" === Ls && (0, EJ.jsx)(BE, {
          className: "Unshare",
          text: qX(es, `${hr}islandsStopSharingConfirm`, {
            island: Bs.baf2IslandName
          }),
          ConfirmButton: YB.q,
          confirmLabel: es(`${hr}islandsStopSharing`),
          canConfirm: "enabled" === Ts.unshare,
          send: () => Rs.sendIslandEdit(fj, {
            baf2CoopAction: "unshare",
            baf2IslandId: Bs.baf2IslandId
          }),
          done: ss => {
            Cs(ss), null !== ss && ps()
          },
          t: es
        }), null === Ls && !Fs && (0, EJ.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Bs.baf2IslandName,
          children: [GE(Ts.switch) && (0, EJ.jsx)(YB.q, {
            disabled: "enabled" !== Ts.switch,
            onClick: Os,
            children: "tryAgain" === Ts.switchLabel ? es(`${hr}islandsTryAgain`) : Ks.switch > 0 ? As("islandsSwitchIn", Ks.switch) : es(`${hr}islandsSwitch`)
          }), GE(Ts.rename) && (0, EJ.jsx)(YB.e, {
            disabled: "enabled" !== Ts.rename,
            onClick: () => {
              Vs("rename")
            },
            children: es(`${hr}islandsRename`)
          }), GE(Ts.people) && (0, EJ.jsx)(YB.e, {
            disabled: "enabled" !== Ts.people,
            onClick: () => {
              Vs("people")
            },
            children: es("players" === Ts.peopleLabel ? `${hr}islandsPlayersButton` : `${hr}islandsInviteButton`)
          }), GE(Ts.unshare) && (0, EJ.jsx)(YB.e, {
            disabled: "enabled" !== Ts.unshare,
            onClick: () => {
              Vs("unshare")
            },
            children: es(`${hr}islandsStopSharing`)
          }), GE(Ts.dismiss) && (0, EJ.jsx)(YB.e, {
            disabled: "enabled" !== Ts.dismiss,
            onClick: () => {
              is(Dr(Rs, Bs), "dismiss"), Ss && ps()
            },
            children: es(`${hr}islandsDismiss`)
          }), GE(Ts.leave) && (0, EJ.jsx)(YB.S, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Ts.leave,
            onClick: () => {
              Vs("leave")
            },
            children: Ss && Ks.switch > 0 ? As("islandsLeaveIn", Ks.switch) : es(`${hr}islandsLeave`)
          }), GE(Ts.delete) && (0, EJ.jsx)(YB.S, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Ts.delete,
            onClick: () => {
              Vs("delete")
            },
            children: Ks.change > 0 && Ts.deleteWaits ? As("islandsDeleteIn", Ks.change) : es(`${hr}islandsDelete`)
          })]
        })]
      })
    }
    const XE = "buildAFactory2Game:";

    function rE(ss) {
      let {
        invite: ds,
        actions: xs,
        full: Bs,
        maxIslands: Gs,
        waitSeconds: Ys,
        focus: Xs,
        focused: rs,
        join: Es,
        decline: qs,
        t: Ns
      } = ss;
      const [Ks, ws] = (0, fs.useState)(!1), Ls = (0, fs.useRef)(null);
      eX(Ks, Ls), (0, fs.useEffect)((() => {
        var ss;
        Xs && (ws(!0), null === (ss = Ls.current) || void 0 === ss || ss.focus(), rs())
      }), [Xs, rs]);
      const Vs = function(ss, ds, xs, fs, Bs) {
          return xs ? {
            join: !1,
            note: {
              key: `${MY}islandsJoinTooMany`,
              params: {
                max: String(fs)
              }
            }
          } : ss.baf2InvitePlayers >= Bs ? {
            join: !1,
            note: {
              key: `${MY}islandsJoinFull`
            }
          } : {
            join: ds.switch,
            note: null
          }
        }(ds, xs, Bs, Gs, 10),
        Fs = ds.baf2InviteIsland,
        is = ds.baf2InvitePlayers,
        Os = () => {
          var ss;
          ws(!1), null === (ss = Ls.current) || void 0 === ss || ss.focus()
        },
        ps = Ys > 0 && null === Vs.note ? Ns(`${XE}islandsJoinIn`, {
          time: XJ(Ns, Ys)
        }) : Ns(`${XE}islandsJoin`);
      return (0, EJ.jsxs)("li", {
        ref: Ls,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...Ks ? uX(Os) : {},
        children: [(0, EJ.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, EJ.jsx)("strong", {
            className: "Baf2IslandName",
            children: Fs
          })
        }), (0, EJ.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: qX(Ns, `${XE}islandsInvitedBy`, {
            owner: ds.baf2InviteOwner
          })
        }), (0, EJ.jsx)(cX, {
          tier: ds.baf2InviteTier,
          t: Ns
        }), (0, EJ.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, EJ.jsx)("span", {
            children: 1 === is ? Ns(`${XE}islandsPlayersCountOne`) : Ns(`${XE}islandsPlayersCount`, {
              count: String(is)
            })
          })
        }), Vs.note && (0, EJ.jsx)(HX, {
          note: Vs.note,
          t: Ns
        }), Ks && (0, EJ.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: qX(Ns, `${XE}islandsJoinConfirm`, {
            island: Fs
          })
        }), !Ks && (0, EJ.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Fs,
          children: [(0, EJ.jsx)(YB.q, {
            disabled: !Vs.join,
            onClick: () => {
              var ss;
              ws(!0), null === (ss = Ls.current) || void 0 === ss || ss.focus()
            },
            children: ps
          }), (0, EJ.jsx)(YB.e, {
            onClick: qs,
            children: Ns(`${XE}islandsDecline`)
          })]
        }), Ks && (0, EJ.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, EJ.jsx)(YB.q, {
            disabled: !Vs.join,
            onClick: Es,
            children: Ns(`${XE}islandsJoinYes`)
          }), (0, EJ.jsx)(YB.e, {
            onClick: Os,
            children: Ns(`${XE}islandsCancel`)
          })]
        })]
      })
    }

    function EE(ss) {
      let {
        invites: ds,
        actions: xs,
        full: fs,
        maxIslands: Bs,
        waitSeconds: Gs,
        focus: Ys,
        focused: Xs,
        leave: rs,
        declined: Es,
        t: qs
      } = ss;
      const Ns = OB();
      return (0, EJ.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, EJ.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: qs(`${XE}islandsInvitesTitle`)
        }), (0, EJ.jsx)("ul", {
          className: "Baf2IslandCards",
          children: ds.map((ss => {
            const ds = ss.baf2InviteId;
            return (0, EJ.jsx)(rE, {
              invite: ss,
              actions: xs,
              full: fs,
              maxIslands: Bs,
              waitSeconds: Gs,
              focus: Ys === ds,
              focused: Xs,
              join: () => {
                Ns.send(fj, {
                  baf2CoopAction: "accept",
                  baf2InviteId: ds
                }), rs()
              },
              decline: () => {
                Ns.send(fj, {
                  baf2CoopAction: "decline",
                  baf2InviteId: ds
                }), Es(ds)
              },
              t: qs
            }, ds)
          }))
        })]
      })
    }
    const qE = "buildAFactory2Game:";

    function NE(ss) {
      let {
        cards: ds,
        activeName: xs,
        canStart: Bs,
        waitSeconds: Gs,
        leave: Ys,
        t: Xs
      } = ss;
      const rs = OB(),
        [Es, qs] = (0, fs.useState)(!1),
        [Ns, Ks] = (0, fs.useState)(""),
        ws = (0, fs.useRef)(null);
      eX(Es, ws), (0, fs.useEffect)((() => {
        var ss;
        Es && (null === (ss = ws.current) || void 0 === ss || ss.focus())
      }), [Es]);
      const Ls = dX(ds),
        Vs = sX(Ns),
        Fs = jX(Vs),
        is = () => {
          Bs && !Fs && (rs.send(xj, {
            baf2IslandsAction: "new",
            baf2IslandName: Vs === Ls ? "" : Vs
          }), Ys())
        },
        Os = () => {
          var ss;
          qs(!1), null === (ss = ws.current) || void 0 === ss || ss.focus()
        };
      return (0, EJ.jsxs)("li", {
        ref: ws,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...Es ? uX(Os) : {},
        children: [(0, EJ.jsx)("strong", {
          className: "Baf2IslandName",
          children: Xs(`${qE}islandsNewTitle`)
        }), !Es && (0, EJ.jsx)("p", {
          className: "Baf2IslandStats",
          children: Xs(`${qE}islandsNewNote`)
        }), Es && (0, EJ.jsxs)(EJ.Fragment, {
          children: [(0, EJ.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: qX(Xs, `${qE}islandsNewConfirm`, {
              name: xs
            })
          }), (0, EJ.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Xs(`${qE}islandsNewNameLabel`), (0, EJ.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: Ns,
              placeholder: Ls,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: gX,
              onChange: ss => {
                Ks(ss.target.value)
              },
              ...pX(is, Os)
            })]
          }), Fs && (0, EJ.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Xs(`${qE}islandsNameReserved`)
          })]
        }), (0, EJ.jsxs)("div", {
          className: Ef()("Baf2IslandButtons", {
            Stacked: Es
          }),
          children: [(0, EJ.jsx)(YB.q, {
            disabled: !Bs || Es && Fs,
            onClick: () => {
              if (!Es) return Ks(Ls), void qs(!0);
              is()
            },
            children: Gs > 0 ? Xs(`${qE}islandsNewIn`, {
              time: XJ(Xs, Gs)
            }) : Xs(Es ? `${qE}islandsNewConfirmButton` : `${qE}islandsNew`)
          }), Es && (0, EJ.jsx)(YB.e, {
            onClick: Os,
            children: Xs(`${qE}islandsCancel`)
          })]
        })]
      })
    }

    function KE(ss) {
      var ds, xs;
      let {
        message: Bs,
        arrivedAtMs: Gs,
        close: Ys,
        leave: Xs,
        openSocial: rs
      } = ss;
      const Es = OB(),
        {
          t: qs
        } = (0, wf.I)(),
        Ns = WX(1e3),
        [Ks, ws] = (0, fs.useState)(null),
        [Ls, Vs] = (0, fs.useState)(new Map),
        [Fs, is] = (0, fs.useState)(new Set),
        Os = Bs.baf2IslandCards,
        ps = function(ss, ds, xs, fs) {
          return (null !== ss && void 0 !== ss ? ss : []).filter((ss => ds + ss.baf2InviteLeftMs > xs && !fs.has(ss.baf2InviteId)))
        }(Bs.baf2IslandsInvites, Gs, Ns, Fs),
        us = ps.map((ss => ss.baf2InviteId)).join(" "),
        gs = (0, fs.useRef)(null),
        es = RX(gs);
      SX(), (0, fs.useEffect)((() => {
        var ss, ds;
        null !== (ss = gs.current) && void 0 !== ss && ss.contains(document.activeElement) || (null === (ds = gs.current) || void 0 === ds || ds.focus())
      }), [Bs, us]), (0, fs.useEffect)((() => {
        Vs((ss => function(ss, ds, xs, fs) {
          const Bs = new Map;
          for (const Gs of ds) {
            const ds = ss.get(Gs.baf2IslandId);
            ds && (void 0 !== ds.untilGone || fs < ds.answer) && XX(ds, Gs, xs) && Bs.set(Gs.baf2IslandId, ds)
          }
          return Bs.size === ss.size ? ss : Bs
        }(ss, Bs.baf2IslandCards, Date.now(), Bs.baf2IslandsAnswered)))
      }), [Bs]);
      const Rs = DY(Gs, Bs.baf2IslandsWaitMs, Ns),
        Ss = Bs.baf2IslandsBlocked,
        bs = BX(Ss, Rs),
        Ws = function(ss, ds) {
          const xs = BX(ss, 0);
          return {
            switch: xs.switch ? ds : 0,
            change: xs.change ? ds : 0
          }
        }(Ss, Rs),
        cs = Os.length >= Bs.baf2IslandsMax,
        Hs = Os.length > 0,
        vs = function(ss, ds, xs) {
          return ss + Math.max(0, xs - ds)
        }(Bs.baf2IslandsNowMs, Gs, Ns),
        Us = null !== (ds = null === (xs = Os.find((ss => ss.baf2IslandActive))) || void 0 === xs ? void 0 : xs.baf2IslandName) && void 0 !== ds ? ds : "",
        Ts = function(ss) {
          const ds = ss.filter(wX).length;
          return ds <= 1 && ds < ss.length
        }(Os),
        ys = !0 === Bs.baf2IslandsCoop,
        Zs = function(ss, ds) {
          const xs = ss.find((ss => ss.baf2IslandActive)),
            fs = null === xs || void 0 === xs ? void 0 : xs.baf2IslandCoop;
          return xs && "member" === (null === fs || void 0 === fs ? void 0 : fs.baf2CoopRole) ? {
            key: `${MY}islandsKeepOwnMember`,
            names: {
              owner: fs.baf2CoopOwner,
              island: xs.baf2IslandName
            }
          } : {
            key: ds ? `${MY}islandsKeepOwn` : `${MY}islandsKeepOwnSolo`
          }
        }(Os, ys),
        [Cs, As] = (0, fs.useState)(null);
      (0, fs.useEffect)((() => {
        void 0 !== Bs.baf2IslandsFocusInvite && As(Bs.baf2IslandsFocusInvite)
      }), [Bs]);
      const zs = (0, fs.useCallback)((() => {
          As(null)
        }), []),
        as = Ks ? Os.find((ss => ss.baf2IslandId === Ks.id)) : void 0,
        ls = Ks && as && "hidden" !== LX(as, bs, Ts, cs, ys, Ss)[Ks.mode] ? Ks : null;
      return (0, EJ.jsx)(GB.e, {
        close: Ys,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, EJ.jsxs)("section", {
          ref: gs,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: es ? {
            marginTop: `${es.marginTop}px`,
            maxHeight: `${es.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, EJ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, EJ.jsxs)("div", {
              children: [(0, EJ.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: qs(`${qE}islandsTitle`)
              }), Hs && (0, EJ.jsx)("p", {
                children: qs(`${qE}islandsSubtitle`, {
                  count: String(Os.length),
                  max: String(Bs.baf2IslandsMax)
                })
              })]
            }), (0, EJ.jsx)(YB.i, {
              ariaLabel: qs(`${qE}islandsClose`),
              onClick: Ys
            })]
          }), (0, EJ.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Ss && (0, EJ.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: qX(qs, xX(Ss, fX(Os)), {
                island: Us
              })
            }), Hs && ps.length > 0 && (0, EJ.jsx)(EE, {
              invites: ps,
              actions: bs,
              full: cs,
              maxIslands: Bs.baf2IslandsMax,
              waitSeconds: Ws.switch,
              focus: Cs,
              focused: zs,
              leave: Xs,
              declined: ss => {
                is((ds => new Set(ds).add(ss)))
              },
              t: qs
            }), Hs && (0, EJ.jsxs)(EJ.Fragment, {
              children: [cs && (0, EJ.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: qs(`${qE}islandsFull`, {
                  max: String(Bs.baf2IslandsMax)
                })
              }), (0, EJ.jsx)("p", {
                className: "Baf2IslandsNote",
                children: qX(qs, Zs.key, Zs.names)
              }), (0, EJ.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [Os.map((ss => {
                  const ds = ss.baf2IslandId;
                  return (0, EJ.jsx)(YE, {
                    card: ss,
                    keepOwn: Ts,
                    coopOn: ys,
                    openSocial: rs,
                    blocked: Ss,
                    maxIslands: Bs.baf2IslandsMax,
                    serverNowMs: vs,
                    nowMs: Ns,
                    actions: bs,
                    full: cs,
                    waits: Ws,
                    answered: Bs.baf2IslandsAnswered,
                    mode: (null === ls || void 0 === ls ? void 0 : ls.id) === ds ? ls.mode : null,
                    setMode: ss => {
                      ws(null === ss ? null : {
                        id: ds,
                        mode: ss
                      })
                    },
                    pending: XX(Ls.get(ds), ss, Ns),
                    onSent: (xs, fs) => {
                      Vs((Bs => {
                        const Gs = {
                          atMs: Date.now(),
                          from: ss.baf2IslandName,
                          answer: xs
                        };
                        return new Map(Bs).set(ds, fs ? {
                          ...Gs,
                          untilGone: fs
                        } : Gs)
                      }))
                    },
                    leave: Xs,
                    switchTo: () => {
                      Es.send(xj, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: ds
                      }), Xs()
                    },
                    t: qs
                  }, ds)
                })), !cs && (0, EJ.jsx)(NE, {
                  cards: Os,
                  activeName: Us,
                  canStart: bs.change,
                  waitSeconds: Ws.change,
                  leave: Xs,
                  t: qs
                })]
              })]
            })]
          })]
        })
      })
    }
    var wE = xs(4846);
    const LE = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        hx: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      VE = Object.keys(LE),
      FE = new Set([...Object.keys(aj), ...[...Rj.Press.recipes, ...Rj["Wire Mill"].recipes].map((ss => ss.output))]),
      iE = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      OE = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      pE = / Bar$|Alloy$/,
      uE = /Porkchop|Beef|Mutton|Venison|Steak/,
      gE = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const eE = (0, fs.memo)((function(ss) {
      let {
        item: ds,
        name: xs,
        amount: fs,
        selected: Bs,
        small: Gs,
        onPick: Ys
      } = ss;
      return (0, EJ.jsxs)("button", {
        type: "button",
        className: Ef()("Baf2TermTile", {
          On: Bs,
          Small: Gs
        }),
        "aria-label": `${xs}: ${fs}`,
        "aria-pressed": Bs,
        onClick: () => {
          Ys(ds)
        },
        children: [(0, EJ.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, EJ.jsx)(Vf.d, {
            itemName: ds,
            amount: 0
          })
        }), (0, EJ.jsx)("span", {
          className: "Baf2TermCount",
          children: GJ(fs, 1e4)
        }), !Gs && (0, EJ.jsx)("span", {
          className: "Baf2TermName",
          children: xs
        })]
      })
    }));

    function RE(ss) {
      let {
        store: ds,
        close: xs,
        send: Bs
      } = ss;
      const {
        t: Gs
      } = (0, wf.I)(), {
        isTouchScreen: Ys
      } = (0, Yf.o)(["isTouchScreen"]);
      ! function(ss) {
        const [ds, xs] = (0, fs.useState)(ss.version);
        (0, fs.useEffect)((() => (xs(ss.version), ss.subscribe((() => {
          xs(ss.version)
        })))), [ss])
      }(ds);
      const [Xs, rs] = (0, fs.useState)("all"), [Es, qs] = (0, fs.useState)(!1), [Ns, Ks] = (0, fs.useState)(""), [ws, Ls] = (0, fs.useState)(""), [Vs, Fs] = (0, fs.useState)(null), [is, Os] = (0, fs.useState)(!1), [ps, us, gs] = function() {
        const ss = (0, fs.useRef)(null),
          [ds, xs] = (0, fs.useState)(!1),
          Bs = () => {
            const ds = ss.current;
            xs(null !== ds && ds.scrollLeft + ds.clientWidth < ds.scrollWidth - 1)
          };
        return (0, fs.useEffect)(Bs), (0, fs.useEffect)((() => {
          const ds = ss.current;
          if (!ds) return;
          const xs = new ResizeObserver(Bs);
          return xs.observe(ds), () => {
            xs.disconnect()
          }
        }), []), [ss, ds, Bs]
      }(), es = (0, fs.useMemo)((() => new Map), [Gs]), Rs = ss => {
        let ds = es.get(ss);
        return void 0 === ds && (ds = function(ss, ds) {
          const xs = /^(.+) \((.+)\)$/.exec(ss);
          return xs ? ds(xs[2], xs[1]) : ss
        }((0, Qf.h)(Gs, ss), ((ss, ds) => Gs("buildAFactory2Game:terminalTileKind", {
          kind: ss,
          base: ds
        }))), es.set(ss, ds)), ds
      }, Ss = ds.isReadOnly(), bs = is && !Ss, Ws = ds.recent(), cs = ds.items(), Hs = ws.trim().toLowerCase(), vs = bs ? ds.heldItems(Vs) : ("recent" === Xs ? Ws : cs).filter((ss => {
        const ds = Rs(ss);
        return ("all" === Xs || "recent" === Xs || function(ss) {
          return sJ(ss) ? "farm" : iE.test(ss) ? "nuclear" : pE.test(ss) ? "bars" : uE.test(ss) ? "farm" : OE.test(ss) ? "hx" : FE.has(ss) ? "parts" : gE.test(ss) ? "farm" : "other"
        }(ss) === Xs) && ("" === Hs || ds.toLowerCase().includes(Hs)) && ("" === Ns || ds.toUpperCase().startsWith(Ns))
      })), Us = new Set(cs.map((ss => Rs(ss).charAt(0).toUpperCase()))), Ts = ss => bs ? ds.heldAmount(ss) : ds.amount(ss), ys = !bs && "recent" !== Xs && Ws.length > 0, Zs = function(ss, ds) {
        return null !== ss && ds.includes(ss) ? ss : null
      }(Vs, ys ? [...vs, ...Ws] : vs), Cs = null === Zs ? 0 : ds.amount(Zs), As = null === Zs ? 0 : Ts(Zs), zs = (0, fs.useCallback)((ss => {
        Fs((ds => ds === ss ? null : ss))
      }), []), as = ss => As > 0 || bs && null === Zs && "fill" === ss && vs.length > 0, ls = bs ? [
        ["one", Gs("buildAFactory2Game:terminalStoreOne")],
        ["stack", Gs("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Gs(null === Zs ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Gs("buildAFactory2Game:terminalTakeOne")],
        ["stack", Gs("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Gs("buildAFactory2Game:terminalFill")]
      ], os = bs ? Gs("buildAFactory2Game:terminalStoreEmpty") : "" !== Ns ? Gs("buildAFactory2Game:terminalEmptyLetter", {
        letter: Ns
      }) : "" !== Hs ? Gs("buildAFactory2Game:terminalEmptySearch", {
        query: ws
      }) : Gs("buildAFactory2Game:terminalEmpty");
      return (0, EJ.jsx)(GB.e, {
        close: xs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, EJ.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, EJ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, EJ.jsxs)("div", {
              children: [(0, EJ.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Gs(ds.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, EJ.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, EJ.jsx)("span", {
                  className: Ef()({
                    Off: bs
                  }),
                  children: Gs("buildAFactory2Game:terminalSubtitle", {
                    count: String(ds.siloCount())
                  })
                }), !Ss && (0, EJ.jsx)("span", {
                  className: Ef()({
                    Off: !bs
                  }),
                  children: Gs("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Ss && (0, EJ.jsx)(wE.d, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Gs("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Gs("buildAFactory2Game:terminalModeStore")
              }],
              value: bs ? "store" : "take",
              onChange: ss => {
                Os("store" === ss), Fs(null)
              },
              ariaLabel: Gs("buildAFactory2Game:terminalModes")
            }), (0, EJ.jsx)(YB.i, {
              onClick: xs
            })]
          }), (0, EJ.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, EJ.jsxs)("div", {
              className: Ef()("Baf2TermTools", {
                Hidden: bs
              }),
              children: [(0, EJ.jsx)("div", {
                ref: ps,
                className: Ef()("Baf2TermChips", {
                  MoreRight: us
                }),
                onScroll: gs,
                children: Es ? (0, EJ.jsxs)(EJ.Fragment, {
                  children: [(0, EJ.jsx)("button", {
                    type: "button",
                    "aria-label": Gs("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      qs(!1), Ks("")
                    },
                    children: "\u2190"
                  }), [...Us].sort().map((ss => (0, EJ.jsx)("button", {
                    type: "button",
                    className: Ef()({
                      On: Ns === ss
                    }),
                    onClick: () => {
                      Ks(Ns === ss ? "" : ss)
                    },
                    children: ss
                  }, ss)))]
                }) : (0, EJ.jsxs)(EJ.Fragment, {
                  children: [(0, EJ.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      qs(!0)
                    },
                    children: Gs("buildAFactory2Game:terminalLetters")
                  }), VE.map((ss => (0, EJ.jsx)("button", {
                    type: "button",
                    className: Ef()({
                      On: Xs === ss
                    }),
                    onClick: () => {
                      rs(ss)
                    },
                    children: Gs(LE[ss])
                  }, ss)))]
                })
              }), !Ys && (0, EJ.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: ws,
                placeholder: Gs("buildAFactory2Game:terminalSearch"),
                "aria-label": Gs("buildAFactory2Game:terminalSearch"),
                onChange: ss => {
                  Ls(ss.target.value)
                },
                onKeyDown: ss => {
                  ss.stopPropagation()
                }
              }), (0, EJ.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Gs("buildAFactory2Game:terminalResort"),
                title: Gs("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  ds.resort()
                },
                children: "\u21c5"
              })]
            }), ys && (0, EJ.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, EJ.jsx)("span", {
                children: Gs(LE.recent)
              }), Ws.map((ss => (0, EJ.jsx)(eE, {
                item: ss,
                name: Rs(ss),
                amount: ds.amount(ss),
                selected: Zs === ss,
                small: !0,
                onPick: zs
              }, ss)))]
            }), (0, EJ.jsx)("div", {
              className: "Baf2TermTiles",
              children: vs.length > 0 ? vs.map((ss => (0, EJ.jsx)(eE, {
                item: ss,
                name: Rs(ss),
                amount: Ts(ss),
                selected: Zs === ss,
                onPick: zs
              }, ss))) : (0, EJ.jsx)("p", {
                className: "Baf2TermEmpty",
                children: os
              })
            }), (0, EJ.jsxs)("div", {
              className: Ef()("Baf2TermActions", {
                Hidden: bs && 0 === vs.length
              }),
              children: [(0, EJ.jsx)("span", {
                className: "Baf2TermPicked",
                children: Ss ? (0, EJ.jsxs)(EJ.Fragment, {
                  children: [null !== Zs && Cs > 0 ? Rs(Zs) : Gs("buildAFactory2Game:terminalVisiting"), (0, EJ.jsx)("small", {
                    children: Gs("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== Zs ? (0, EJ.jsxs)(EJ.Fragment, {
                  children: [Rs(Zs), (0, EJ.jsx)("small", {
                    children: Gs("buildAFactory2Game:terminalStored", {
                      amount: Cs.toLocaleString()
                    })
                  })]
                }) : Gs(bs ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Ss && ls.map((ss => {
                let [xs, fs] = ss;
                const Gs = "fill" === xs ? YB.l : YB.e;
                return (0, EJ.jsx)(Gs, {
                  className: "Baf2TermTake",
                  disabled: !as(xs),
                  onClick: () => {
                    (ss => {
                      as(ss) && Bs(null === Zs ? ds.putAll() : bs ? ds.put(ss, Zs) : ds.take(ss, Zs))
                    })(xs)
                  },
                  children: fs
                }, xs)
              }))]
            })]
          })]
        })
      })
    }

    function SE(ss) {
      let {
        kind: ds,
        icon: xs,
        label: fs,
        number: Bs,
        preview: Gs,
        note: Ys,
        tone: Xs = null,
        share: rs,
        onExplain: Es
      } = ss;
      return (0, EJ.jsxs)("button", {
        type: "button",
        className: Ef()("NxLane", ds, {
          Warn: "warn" === Xs,
          Danger: "danger" === Xs
        }),
        onClick: Es,
        children: [(0, EJ.jsxs)("span", {
          className: "NxLaneHead",
          children: [xs, (0, EJ.jsx)("span", {
            className: "NxLaneLabel",
            children: fs
          })]
        }), (0, EJ.jsxs)("span", {
          className: "NxLaneNum",
          children: [Bs, Gs && (0, EJ.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Gs]
          })]
        }), (0, EJ.jsx)("span", {
          className: "NxLaneNote",
          children: Ys
        }), void 0 !== rs && (0, EJ.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, rs)) + "%"
          }
        })]
      })
    }

    function bE(ss) {
      let {
        kind: ds,
        step: xs,
        short: fs,
        planned: Bs
      } = ss;
      return (0, EJ.jsx)("i", {
        className: Ef()("NxPipe", ds, `Step${xs}`, {
          Short: fs,
          Planned: Bs
        }),
        "aria-hidden": "true"
      })
    }

    function WE(ss) {
      let {
        max: ds,
        bands: xs,
        ticks: fs,
        now: Bs,
        settle: Gs,
        settleTone: Ys,
        onExplain: Xs
      } = ss;
      const rs = ss => Math.max(0, Math.min(ds, ss)) / ds * 100 + "%";
      let Es = 0;
      return (0, EJ.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Xs,
        children: [(0, EJ.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [xs.map((ss => {
            const ds = {
              bottom: rs(Es),
              height: `calc(${rs(ss.upTo)} - ${rs(Es)})`
            };
            return Es = ss.upTo, (0, EJ.jsx)("i", {
              className: Ef()("NxGaugeBand", ss.kind),
              style: ds
            }, ss.kind)
          })), null !== Bs && (0, EJ.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: rs(Bs)
            }
          }), void 0 !== Gs && null !== Gs && (0, EJ.jsx)("i", {
            className: Ef()("NxGaugeSettle", {
              Bad: "bad" === Ys
            }),
            style: {
              bottom: rs(Gs)
            }
          })]
        }), (0, EJ.jsx)("span", {
          className: "NxGaugeTicks",
          children: fs.map((ss => (0, EJ.jsx)("small", {
            style: {
              bottom: rs(ss)
            },
            children: ss
          }, ss)))
        })]
      })
    }

    function cE(ss) {
      const [ds, xs] = (0, fs.useState)(null), [Bs, Gs] = (0, fs.useState)((() => {
        try {
          return null === window.localStorage.getItem(ss)
        } catch {
          return !1
        }
      })), Ys = (0, fs.useRef)(null);
      (0, fs.useEffect)((() => () => {
        null !== Ys.current && clearTimeout(Ys.current)
      }), []);
      const Xs = (0, fs.useCallback)((ds => {
          xs(ds), Gs(!1);
          try {
            window.localStorage.setItem(ss, "1")
          } catch {}
          null !== Ys.current && clearTimeout(Ys.current), Ys.current = setTimeout((() => {
            Ys.current = null, xs(null)
          }), 5e3)
        }), [ss]),
        rs = (0, fs.useCallback)(((ds, xs) => {
          const fs = `${ss}:${ds}`;
          try {
            if (null !== window.localStorage.getItem(fs)) return;
            window.localStorage.setItem(fs, "1")
          } catch {
            return
          }
          Xs(xs)
        }), [Xs, ss]);
      return {
        explained: ds,
        hinting: Bs,
        explain: Xs,
        explainOnce: rs
      }
    }

    function HE(ss) {
      let {
        text: ds,
        tone: xs,
        explained: fs
      } = ss;
      return (0, EJ.jsxs)("p", {
        className: Ef()("NxStatus", null === fs ? xs : "Explain"),
        "aria-live": "polite",
        children: [null !== fs && (0, EJ.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== fs && void 0 !== fs ? fs : ds]
      })
    }
    const vE = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function UE(ss, ds) {
      const xs = Number(ss[ds]);
      return 1 === xs || 2 === xs || 3 === xs ? xs : 0
    }

    function TE(ss) {
      return !!xY("reactor", ss.baf2RxNeed) || void 0 !== ss.baf2RxLayout && ss.baf2RxNeed.some((ss => {
        let [ds, xs] = ss;
        return xs > 0 && vE.includes(ds)
      }))
    }
    const yE = "buildAFactory2Game:";

    function ZE(ss) {
      let {
        status: ds,
        store: xs,
        busy: fs
      } = ss;
      const {
        t: Bs
      } = (0, wf.I)();
      return function(ss) {
        return 0 !== (ss.baf2RxFlags & As) && (!ss.baf2RxFormed || void 0 !== ss.baf2RxLayout)
      }(ds) ? (0, EJ.jsx)(YB.l, {
        disabled: !TE(ds) || fs,
        onClick: () => {
          xs.tap("fill", (() => {
            xs.send("fill")
          }))
        },
        children: Bs(void 0 !== ds.baf2RxLayout ? `${yE}rxFillLayout` : `${yE}rxFill`)
      }) : null
    }

    function CE(ss) {
      let {
        status: ds,
        store: xs,
        readOnly: Bs,
        bare: Gs = !1
      } = ss;
      const {
        t: Ys
      } = (0, wf.I)(), Xs = ds.baf2RxLayout, [rs, Es, qs] = ds.baf2RxDims, Ns = (0, fs.useMemo)((() => {
        if (void 0 === Xs) return 0;
        const ss = Uint8Array.from(Xs, ((ss, ds) => UE(Xs, ds)));
        return TG([rs - 2, Es - 2, qs - 2], ss).max
      }), [Xs, rs, Es, qs]);
      return void 0 === Xs ? null : (0, EJ.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Gs && (0, EJ.jsx)("span", {
          className: "Baf2RxHint",
          children: Ys(`${yE}rxLayoutLine`, {
            amount: rY(Ns)
          })
        }), !Bs && (0, EJ.jsx)(YB.e, {
          onClick: () => {
            xs.send("layout", 0)
          },
          children: Ys(`${yE}rxLayoutHide`)
        })]
      })
    }
    const AE = "buildAFactory2Game:",
      zE = {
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

    function aE(ss) {
      let {
        id: ds,
        title: xs,
        body: fs,
        bodyParams: Bs,
        yes: Gs,
        cancel: Ys,
        confirm: Xs
      } = ss;
      const {
        t: rs
      } = (0, wf.I)();
      return (0, EJ.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": ds,
        children: [(0, EJ.jsx)("h3", {
          id: ds,
          children: rs(xs)
        }), (0, EJ.jsx)("p", {
          children: rs(fs, Bs)
        }), (0, EJ.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, EJ.jsx)(YB.g, {
            onClick: Ys,
            children: rs(`${AE}rxCancel`)
          }), (0, EJ.jsx)(YB.Q, {
            onClick: Xs,
            children: rs(Gs)
          })]
        })]
      })
    }

    function lE(ss) {
      const [ds, xs] = (0, fs.useState)((() => ss.get()));
      return (0, fs.useEffect)((() => (xs(ss.get()), ss.subscribe((() => {
        xs(ss.get())
      })))), [ss]), ds
    }

    function oE(ss) {
      let {
        kind: ds,
        cap: xs,
        busy: Bs = !1,
        whyNot: Gs = null,
        apart: Ys
      } = ss;
      const {
        t: Xs
      } = (0, wf.I)(), [rs, Es] = (0, fs.useState)(!1), qs = null !== Gs, Ns = (0, fs.useRef)(null);
      if ((0, fs.useEffect)((() => {
          qs && Es(!1)
        }), [qs]), (0, fs.useLayoutEffect)((() => {
          var ss;
          const ds = null === (ss = Ns.current) || void 0 === ss ? void 0 : ss.firstElementChild;
          qs ? null === ds || void 0 === ds || ds.setAttribute("aria-disabled", "true") : Bs || null === ds || void 0 === ds || ds.removeAttribute("aria-disabled")
        })), !rs || qs) return (0, EJ.jsx)("span", {
        ref: Ns,
        className: "Baf2RxApartWrap",
        children: (0, EJ.jsx)(YB.g, {
          disabled: Bs,
          className: Ef()({
            Baf2RxNotYet: qs
          }),
          onClick: () => {
            Gs ? Gs() : Es(!0)
          },
          children: Xs(`${AE}rxApart`)
        })
      });
      const Ks = "battery" === ds,
        ws = void 0 === xs ? `${AE}batApartConfirmBodyPlan` : `${AE}batApartConfirmBody`;
      return (0, EJ.jsx)(aE, {
        id: `baf2ApartTitle_${ds}`,
        title: Ks ? `${AE}batApartConfirmTitle` : `${AE}rxApartConfirmTitle`,
        body: Ks ? ws : `${AE}rxApartConfirmBody`,
        bodyParams: void 0 === xs ? void 0 : {
          cap: xs
        },
        yes: `${AE}rxApart`,
        cancel: () => {
          Es(!1)
        },
        confirm: () => {
          Es(!1), Ys()
        }
      })
    }

    function mE(ss) {
      let {
        mood: ds,
        big: xs
      } = ss;
      const fs = zE[ds],
        Bs = [];
      return fs.rows.forEach(((ss, ds) => {
        for (let xs = 0; xs < ss.length; xs++) "." !== ss[xs] && Bs.push((0, EJ.jsx)("rect", {
          x: xs + 1,
          y: ds + 1,
          width: 1,
          height: 1,
          fill: "w" === ss[xs] ? "#8fd3ff" : fs.colour
        }, `${xs},${ds}`))
      })), (0, EJ.jsxs)("svg", {
        className: Ef()("Baf2RxFace", {
          Big: xs,
          Alarm: "alarm" === ds
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, EJ.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, EJ.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), Bs]
      })
    }

    function IE(ss) {
      return BJ(ss, "+").replace("+", "")
    }

    function QE(ss) {
      let {
        kind: ds,
        dims: xs,
        cap: fs,
        disabled: Bs,
        compact: Gs,
        resize: Ys
      } = ss;
      const {
        t: Xs
      } = (0, wf.I)(), {
        min: rs,
        max: Es
      } = vd(ds), qs = Math.min(fs, Es), Ns = [`${AE}rxWide`, `${AE}rxTall`, `${AE}rxDeep`], Ks = {
        w: String(xs[0]),
        h: String(xs[1]),
        d: String(xs[2]),
        blocks: String(XY(ds, xs))
      };
      return (0, EJ.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, EJ.jsx)("div", {
          className: "Baf2RxSteppers",
          children: xs.map(((ss, ds) => {
            const Gs = fs => {
                const Bs = [xs[0], xs[1], xs[2]];
                Bs[ds] = ss + fs, Ys(Bs)
              },
              Ks = ss >= qs;
            return (0, EJ.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, EJ.jsx)("button", {
                type: "button",
                "aria-label": Xs(`${AE}rxSmaller`),
                disabled: Bs || ss <= rs,
                onClick: () => {
                  Gs(-1)
                },
                children: "\u2212"
              }), (0, EJ.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [ss, (0, EJ.jsx)("small", {
                  children: Xs(Ns[ds])
                })]
              }), (0, EJ.jsx)("button", {
                type: "button",
                "aria-label": Xs(`${AE}rxBigger`),
                disabled: Bs || Ks,
                onClick: () => {
                  Gs(1)
                },
                children: Ks && fs < Es ? "\ud83d\udd12" : "+"
              })]
            }, Ns[ds])
          }))
        }), !Gs && (0, EJ.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === ds ? Xs(`${AE}rxSizeLine`, {
            ...Ks,
            water: String(YY(xs))
          }) : Xs(`${AE}batSizeLine`, Ks)
        })]
      })
    }

    function kE(ss) {
      let {
        on: ds,
        label: xs,
        disabled: fs,
        locked: Bs,
        pending: Gs,
        toggle: Ys
      } = ss;
      return (0, EJ.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": ds,
        disabled: fs,
        "aria-disabled": Bs || void 0,
        className: Ef()("Baf2RxSwitch", {
          On: ds,
          Locked: Bs,
          Pending: Gs
        }),
        onClick: Ys,
        children: [(0, EJ.jsx)("span", {
          className: "Baf2RxKnob"
        }), xs]
      })
    }
    const PE = "buildAFactory2Game:",
      nE = .95;

    function ME(ss, ds) {
      return 0 !== (ss.baf2RxFlags & ds)
    }

    function tE(ss) {
      return "cryo" === ss ? Gj.n : Gj.r
    }

    function hE(ss) {
      var ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es;
      return ss.baf2RxCryo ? {
        UN: "cryo",
        usePerS: null !== (Bs = ss.baf2RxCryoUse) && void 0 !== Bs ? Bs : 0,
        needPerS: null !== (Gs = ss.baf2RxCryoNeed) && void 0 !== Gs ? Gs : 0,
        inPerS: null !== (Ys = ss.baf2RxCryoIn) && void 0 !== Ys ? Ys : 0,
        stored: null !== (Xs = ss.baf2RxCryoStored) && void 0 !== Xs ? Xs : 0,
        makersShort: null !== (rs = ss.baf2RxMixersShort) && void 0 !== rs ? rs : 0,
        waterBeside: null !== (Es = ss.baf2RxWaterUse) && void 0 !== Es ? Es : 0,
        pct: ss.baf2RxWater
      } : {
        UN: "water",
        usePerS: null !== (ds = ss.baf2RxWaterUse) && void 0 !== ds ? ds : 0,
        needPerS: null !== (xs = ss.baf2RxWaterNeed) && void 0 !== xs ? xs : 0,
        inPerS: ss.baf2RxWaterIn,
        stored: ss.baf2RxWaterStored,
        makersShort: null !== (fs = ss.baf2RxCondensersShort) && void 0 !== fs ? fs : 0,
        waterBeside: 0,
        pct: ss.baf2RxWater
      }
    }

    function DE(ss) {
      const ds = "running" === ss.baf2RxState || "idle" === ss.baf2RxState;
      return ss.baf2RxFormed && ss.baf2RxTarget !== ss.baf2RxThrottle && ds ? sq(ss, ss.baf2RxTarget) : null
    }

    function sq(ss, ds) {
      const [xs, fs, Bs, , , , Gs, , Ys] = ss.baf2RxStats, Xs = ME(ss, Zs), rs = hE(ss), Es = rs.pct / 100, {
        gen: qs,
        out: Ns,
        load: Ks
      } = function(ss, ds, xs, fs) {
        const Bs = xs ? SG : 1,
          Gs = Math.min(ss.fuelHeat * Bs * Math.max(0, Math.min(1, ds)), ss.size * Bs);
        return {
          gen: Gs,
          out: Gs,
          load: QG(Gs, ss.cooling, fs)
        }
      }({
        fuelHeat: xs,
        cooling: fs,
        size: Bs
      }, ds / 100, Xs, Es), ws = PG(Gs || UG(...ss.baf2RxDims)), Ls = ss.baf2RxHeat, Vs = Math.abs(Ks - Ls), Fs = function(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Gj.r;
        const Gs = xs ? SG : 1,
          Ys = Math.min(ss.fuelHeat * Gs * ds / 100, ss.size * Gs),
          Xs = Ys,
          rs = ss.fuelHeat * Gs,
          Es = ss.cooling * IG(fs.pct / 100),
          qs = rs > 0 && Es < ss.size * Gs ? Math.floor(100 * Es / rs) : 100,
          Ns = Ys * Bs - fs.inPerS;
        return {
          out: Xs,
          hotAbove: qs >= 100 ? null : Math.max(0, qs),
          waterSecs: fs.pct >= 100 && Ns > 1e-6 ? Math.max(0, fs.stored) / Ns : null
        }
      }({
        fuelHeat: xs,
        cooling: fs,
        size: Bs
      }, ds, Xs, {
        pct: rs.pct,
        inPerS: rs.inPerS,
        stored: rs.stored
      }, tE(rs.UN));
      return {
        pct: ds,
        out: Ns,
        coolPerS: qs * tE(rs.UN),
        pelletsPerMin: Ys > 0 ? Ns / Ys * 60 : 0,
        settle: Ks,
        settleS: Vs > 2 ? ws * Math.log(Vs / 2) : 0,
        overheatS: Ks > 100 && Ls < 100 ? ws * Math.log((Ks - Ls) / (Ks - 100)) : null,
        hotAbove: Fs.hotAbove,
        coolantSecs: Fs.waterSecs
      }
    }

    function jq(ss) {
      return ss.baf2RxThrottle <= 0 && "running" !== ss.baf2RxState ? 0 : sq(ss, ss.baf2RxTarget).pelletsPerMin / 60
    }

    function dq(ss, ds) {
      if (ss <= 0 || ds <= 0) return 0;
      const xs = ss / ds;
      return xs < .25 ? 1 : xs < .5 ? 2 : xs < .8 ? 3 : 4
    }

    function xq(ss, ds) {
      const xs = {};
      for (const [fs, Bs] of Object.entries(ds.params)) xs[fs] = "time" === fs ? XJ(ss, Bs) : "amount" === fs ? rY(Bs) : String(Math.round(Bs));
      return ss(ds.key, xs)
    }

    function fq(ss, ds) {
      return {
        key: `${PE}${ss}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: ds
      }
    }

    function Jq(ss) {
      var ds;
      const xs = ME(ss, Zs),
        fs = "running" === ss.baf2RxState,
        Bs = hG(ss),
        Gs = ss.baf2RxHeat;
      var Ys;
      if (fs && Gs > eG) return {
        key: null !== (Ys = Bs.fix) && void 0 !== Ys ? Ys : `${PE}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Xs = fs ? sq(ss, ss.baf2RxTarget).coolantSecs : null,
        rs = "cryo" === hE(ss).UN;
      if (null !== Xs && Xs >= 1 && Xs <= 30) return fq(rs ? "rxWarnCryo" : "rxWarnWater", "bad");
      const Es = HG(UG(...ss.baf2RxDims)).waste,
        qs = fs ? fY(ss, Es, jq(ss)).fullInS : null;
      if (null !== qs && qs <= 120 && ss.baf2RxWaste >= .5 * Es) return fq("rxWarnWaste", "warn");
      if (null !== Xs && Xs >= 1) return fq(rs ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Xs
      });
      const Ns = "noWater" === ss.baf2RxState && Gs > eG;
      if (ss.baf2RxDamage >= 1 && !Ns) return fq("rxDamagedHeals", "warn", {
        pct: ss.baf2RxDamage
      });
      if (ss.baf2RxCryoCut) return fq("rxFix_cryoCut", "warn");
      const Ks = hE(ss);
      if ("noWater" === ss.baf2RxState && "cryo" === Ks.UN) return fq("noWater" === ss.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const ws = Bs.fix === `${PE}rxFix_scramCool` || "idle" === ss.baf2RxState && ss.baf2RxTarget <= 0;
      if (ws && ss.baf2RxFuel <= 0) return fq("rxFix_noFuel", "warn");
      if (ws && ss.baf2RxWaterIn <= 0 && (null !== (ds = ss.baf2RxCryoIn) && void 0 !== ds ? ds : 0) <= 0) return fq("rxFix_noWater", "warn");
      const Ls = Bs.fix === `${PE}rxFix_scramCool` ? sY(ss) : null;
      if (null !== Ls) return {
        key: Ls.key,
        params: {
          amount: Ls.amount
        },
        tone: "info"
      };
      if ("running" !== ss.baf2RxState && "idle" !== ss.baf2RxState && null !== Bs.fix) return {
        key: Bs.fix,
        params: {},
        tone: "scram" === ss.baf2RxState ? "info" : Ns ? "bad" : "warn"
      };
      var Vs;
      if ("idle" === ss.baf2RxState && ss.baf2RxTarget <= 0) return {
        key: null !== (Vs = Bs.fix) && void 0 !== Vs ? Vs : `${PE}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Fs = ss.baf2RxCryoStarved;
      if ("cryo" === Ks.UN && Fs && Ks.needPerS > 0 && Ks.usePerS < nE * Ks.needPerS) return fq("noWater" === Fs ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const is = "cryo" === Ks.UN,
        Os = Ks.needPerS > 0 && Ks.usePerS < nE * Ks.needPerS;
      if (is ? Os || Ks.makersShort > 0 && Ks.pct < 100 : Ks.pct < 100) {
        const ds = is && Os ? Math.floor(100 * Ks.usePerS / Ks.needPerS) : Math.min(100, Ks.pct);
        if (Ks.makersShort > 0) {
          return fq(`${is?"rxCryoShortLine":"rxWaterShortLine"}${1===Ks.makersShort?"One":""}${!is&&ss.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: ds,
            count: Ks.makersShort
          })
        }
        return fq(is ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: ds
        })
      }
      const ps = function(ss) {
        const [ds, xs, fs] = ss.baf2RxStats, Bs = hE(ss), Gs = kG({
          fuelHeat: ds,
          cooling: xs,
          size: fs
        }, "cryo" === Bs.UN ? Gj.g : 1, !0);
        return Math.max(0, Gs * tE(Bs.UN) - Bs.inPerS)
      }(ss);
      if (xs && ps > 0) return fq("cryo" === Ks.UN ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(ps)
      });
      if (Gs >= oG) return fq("rxHotLine", "warn");
      const us = sq(ss, ss.baf2RxTarget);
      var gs;
      if (null !== us.overheatS) return fq("rxWillOverheat", "bad", {
        pct: ss.baf2RxTarget,
        time: us.overheatS,
        safe: null !== (gs = us.hotAbove) && void 0 !== gs ? gs : 100
      });
      if (Math.abs(us.settle - Gs) >= 3) return fq("rxSettling", "info", {
        pct: ss.baf2RxTarget,
        heat: Math.round(us.settle),
        time: us.settleS
      });
      const es = sY(ss);
      if (null !== es) return {
        key: es.key,
        params: {
          amount: es.amount
        },
        tone: "info"
      };
      const Rs = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== ds && ("running" !== ds || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === ss.rods ? `${nG}rxLimitNoRods` : `${nG}rxLimit_${lG(ss)}`
      }({
        rods: ss.baf2RxStats[3],
        ...DG(ss)
      }, ss.baf2RxState, ss.baf2RxOut >= nE * ss.baf2RxMaxNow, !1);
      if (Rs === `${PE}rxLimit_size`) {
        const [ds, , xs, fs] = ss.baf2RxStats, Bs = fs > 0 && ds > 0 ? Math.ceil(xs / (ds / fs) - 1e-9) : fs, Gs = ss.baf2RxDims.every((ss => ss >= vd("reactor").max));
        if (Bs < fs) return fq(Gs ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: Bs,
          have: fs
        });
        if (Gs) return fq("rxLimit_sizeMax", "info")
      }
      return null !== Rs ? {
        key: Rs,
        params: {},
        tone: "info"
      } : fq("rxSteady", "ok", {
        pct: ss.baf2RxTarget
      })
    }

    function Bq(ss) {
      var ds;
      if (ss.melted) return fq("rxMeltedBody", "bad");
      if (-1 === ss.bad) return fq("rxFix_noRoom", "warn");
      if (ss.bad > 0) return fq(1 === ss.bad ? "rxBadOne" : "rxBad", "warn", {
        count: ss.bad
      });
      if (ss.left > 0) {
        const ds = 1 === ss.left ? "One" : "";
        return fq(ss.canFill ? `rxPlanLeft${ds}` : `rxPlanLeftNoFill${ds}`, "info", {
          count: ss.left
        })
      }
      if (0 === ss.rods) return fq("rxLimitNoRods", "warn");
      const xs = null !== (ds = ss.idle) && void 0 !== ds ? ds : 0;
      return xs > 0 ? fq(1 === xs ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: xs
      }) : fq("rxPlanReady", "ok")
    }

    function Gq(ss) {
      return Math.floor(Math.max(0, ss[1] - 1) / 2)
    }

    function Yq(ss) {
      if (ss >= ZG && ss < CG) {
        const ds = ss - ZG;
        return {
          key: 0 === ds ? `${PE}rxWhy_rodAlone` : 1 === ds ? `${PE}rxWhy_rodOne` : `${PE}rxWhy_rod`,
          params: {
            count: String(ds),
            heat: String(LG * (1 + VG * ds))
          }
        }
      }
      return ss === CG ? {
        key: `${PE}rxWhy_channel`,
        params: {
          amount: String(iG)
        }
      } : ss === AG ? {
        key: `${PE}rxWhy_deadChannel`,
        params: {}
      } : ss === zG ? {
        key: `${PE}rxWhy_graphite`,
        params: {}
      } : {
        key: `${PE}rxWhy_core`,
        params: {}
      }
    }
    const Xq = "buildAFactory2Game:";

    function rq(ss, ds) {
      return 0 !== (ss.baf2RxFlags & ds)
    }

    function Eq(ss) {
      let {
        status: ds,
        pending: xs,
        store: fs,
        explain: Bs
      } = ss;
      const {
        t: Gs
      } = (0, wf.I)(), Ys = rq(ds, ys), Xs = ds.baf2RxTarget, rs = ds.baf2RxThrottle, Es = function(ss) {
        return {
          press: () => {
            ss.throttlePress()
          },
          drag: ds => {
            ss.throttleDrag(ds)
          },
          release: () => {
            ss.throttleRelease()
          }
        }
      }(fs), qs = null === (Ns = sq(ds, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, Ns - 10),
        red: Ns
      };
      var Ns;
      return (0, EJ.jsxs)("div", {
        className: Ef()("Baf2RxThrottle", {
          Off: Ys
        }),
        onClick: () => {
          Ys && Bs(`${Xq}rxWhy_startFirst`)
        },
        children: [(0, EJ.jsx)("span", {
          className: "HideNarrow",
          children: Gs(`${Xq}rxThrottle`)
        }), (0, EJ.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, EJ.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Xs,
            disabled: Ys,
            style: Ys ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Gs(`${Xq}rxThrottle`),
            onPointerDown: () => {
              Es.press();
              const ss = () => {
                window.removeEventListener("pointerup", ss), window.removeEventListener("pointercancel", ss), Es.release()
              };
              window.addEventListener("pointerup", ss), window.addEventListener("pointercancel", ss)
            },
            onKeyUp: Es.release,
            onChange: ss => {
              Es.drag(Number(ss.target.value))
            }
          }), (0, EJ.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${qs.amber}%, #ffb020 ${qs.amber}% ${qs.red}%, #ff3b30 ${qs.red}%)`
            },
            "aria-hidden": "true"
          }), (0, EJ.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${rs}% + ${8*(1-rs/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, EJ.jsxs)("b", {
          children: [`${Xs}%`, (0, EJ.jsx)("i", {
            className: Ef()("Baf2RxPendingDot", {
              On: xs
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function qq(ss) {
      let {
        status: ds
      } = ss;
      const {
        t: xs
      } = (0, wf.I)(), fs = sq(ds, ds.baf2RxTarget), Bs = hE(ds).UN, Gs = xs("cryo" === Bs ? `${Xq}rxRateCryo` : `${Xq}rxRateWater`, {
        rate: IE(fs.coolPerS)
      }), Ys = xs(`${Xq}rxChain`, {
        pct: String(ds.baf2RxTarget),
        out: rY(fs.out),
        heat: String(Math.round(fs.settle)),
        coolant: Gs
      }), Xs = null !== fs.coolantSecs ? fs.coolantSecs >= 1 ? xs("cryo" === Bs ? `${Xq}rxThrottleCryoOut` : `${Xq}rxThrottleWaterOut`, {
        time: XJ(xs, fs.coolantSecs)
      }) : xs("cryo" === Bs ? `${Xq}rxThrottleCryoDry` : `${Xq}rxThrottleWaterDry`) : null;
      return (0, EJ.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Ys, null !== Xs ? (0, EJ.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Xs]
        }) : (0, EJ.jsxs)("span", {
          children: [" \xb7 ", xs(`${Xq}rxChainPellets`, {
            amount: EY(fs.pelletsPerMin)
          })]
        })]
      })
    }

    function Nq(ss) {
      let {
        view: ds,
        store: xs,
        explain: Bs,
        explainOnce: Gs
      } = ss;
      const {
        t: Ys
      } = (0, wf.I)(), {
        status: Xs
      } = ds, [rs, Es] = (0, fs.useState)(!1), qs = rq(Xs, ys), Ks = rq(Xs, Zs), ws = !rq(Xs, zs), Ls = Xs.baf2RxHeat > 100;
      return (0, EJ.jsxs)(EJ.Fragment, {
        children: [(0, EJ.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, EJ.jsx)(Eq, {
            status: Xs,
            pending: ds.throttlePending,
            store: xs,
            explain: Bs
          }), (0, EJ.jsx)(kE, {
            on: Ks,
            label: Ks ? Ys(`${Xq}rxOdLeft`, {
              time: XJ(Ys, Xs.baf2RxOdLeft)
            }) : Ys(`${Xq}rxOverdrive`),
            locked: ws,
            pending: 0 !== (ds.pendingFlags & Zs),
            toggle: () => {
              ws ? Bs(`${Xq}rxOverdriveTier`, {
                amount: String(Ns(13))
              }) : Ks ? xs.setFlag(Zs, !1) : ds.odConfirmed ? xs.setFlag(Zs, !0) : Es(!0)
            }
          }), qs || ds.startGuard ? (0, EJ.jsx)(YB.q, {
            disabled: ds.busy.has("start") || ds.startGuard,
            onClick: () => {
              xs.tap("start", (() => {
                xs.setFlag(ys, !1)
              }))
            },
            children: Ys(ds.startGuard ? `${Xq}rxStarting` : `${Xq}rxStart`)
          }) : (0, EJ.jsx)("span", {
            className: Ef()("Baf2RxScram", {
              Pulse: Ls
            }),
            children: (0, EJ.jsx)(YB.Q, {
              onClick: () => {
                xs.shutDown()
              },
              children: Ys(`${Xq}rxScram`)
            })
          })]
        }), (0, EJ.jsx)(qq, {
          status: Xs
        }), rs && (0, EJ.jsx)(aE, {
          id: "baf2RxOdTitle",
          title: `${Xq}rxOdConfirmTitle`,
          body: `${Xq}rxOdConfirmBody`,
          yes: `${Xq}rxOdConfirm`,
          cancel: () => {
            Es(!1)
          },
          confirm: () => {
            Es(!1), xs.tap("odConfirm", (() => {
              xs.confirmOverdrive(), xs.setFlag(Zs, !0)
            })), Gs(`${Xq}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Kq(ss) {
      let {
        view: ds,
        store: xs,
        keepSize: fs
      } = ss;
      const {
        t: Bs
      } = (0, wf.I)(), {
        status: Gs
      } = ds;
      return (0, EJ.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, EJ.jsx)(QE, {
          kind: "reactor",
          dims: ds.dims,
          cap: Gs.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: ss => {
            xs.resize(ss)
          }
        }), fs ? (0, EJ.jsx)(YB.g, {
          onClick: fs,
          children: Bs(`${Xq}rxKeepSize`)
        }) : (0, EJ.jsxs)(EJ.Fragment, {
          children: [(0, EJ.jsx)(kE, {
            on: ds.guide,
            label: Bs(`${Xq}rxGuide`),
            toggle: () => {
              xs.toggleGuide()
            }
          }), rq(Gs, ls) && (0, EJ.jsx)(kE, {
            on: ds.starter,
            label: Bs(`${Xq}rxStarter`),
            toggle: () => {
              xs.toggleStarter()
            }
          }), (0, EJ.jsx)(ZE, {
            status: Gs,
            store: xs,
            busy: ds.busy.has("fill")
          })]
        })]
      })
    }

    function wq(ss) {
      let {
        need: ds,
        kind: xs = "reactor",
        explain: fs
      } = ss;
      const {
        t: Bs
      } = (0, wf.I)(), Gs = ds.length <= 3, Ys = ds.reduce(((ss, ds) => {
        let [, xs] = ds;
        return ss + xs
      }), 0);
      return (0, EJ.jsxs)("div", {
        className: Ef()("Baf2RxParts", {
          Compact: !Gs
        }),
        onClick: () => {
          fs("battery" === xs ? `${Xq}batWhy_store` : `${Xq}rxShellHint`)
        },
        children: [Ys > 0 && (0, EJ.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Ys ? Bs(`${Xq}rxBlocksOne`) : Bs(`${Xq}rxBlocks`, {
            blocks: String(Ys)
          })
        }), 0 === ds.length ? (0, EJ.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: Bs("battery" === xs ? `${Xq}batPartsDone` : `${Xq}rxShellDone`)
        }) : dY(ds).map((ss => {
          let [ds, xs, fs] = ss;
          const Ys = function(ss) {
            const ds = GY[ss];
            if (void 0 === ds) return null;
            const [xs, fs, Bs] = JY[ds].colour.map((ss => Math.round(255 * ss)));
            return `rgb(${xs}, ${fs}, ${Bs})`
          }(ds);
          return (0, EJ.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Qf.h)(Bs, ds),
            children: [(0, EJ.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Ys ? {
                visibility: "hidden"
              } : {
                background: Ys
              },
              title: Bs(`${Xq}rxShopGhost`)
            }), (0, EJ.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, EJ.jsx)(Vf.d, {
                itemName: ds,
                amount: 0
              })
            }), (0, EJ.jsx)("span", {
              className: "Baf2RxChipName",
              children: Gs ? `${xs} ${Xs=(0,Qf.h)(Bs,ds),Xs.replace(/^(Reactor|Battery) (?=\S)/,"")}` : xs
            }), fs >= xs ? (0, EJ.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, EJ.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Gs ? Bs(`${Xq}rxShopShort`, {
                count: String(xs - fs)
              }) : "\u2212" + (xs - fs)
            })]
          }, ds);
          var Xs
        }))]
      })
    }
    const Lq = "buildAFactory2Game:";

    function Vq(ss) {
      var ds, xs, Bs, Gs, Ys, Xs, rs;
      let {
        store: Es,
        close: qs
      } = ss;
      const {
        t: Ns
      } = (0, wf.I)(), Ks = OB(), ws = lE(Es), {
        explained: Ls,
        explain: Vs
      } = cE("baf2RxExplained"), Fs = (0, fs.useCallback)(((ss, ds) => {
        Vs(Ns(ss, ds))
      }), [Vs, Ns]), is = null === ws || void 0 === ws ? void 0 : ws.status, Os = !0 === (null === is || void 0 === is ? void 0 : is.baf2BatReadOnly), ps = ss => {
        is && Ks.send(Us, Ts(is.baf2BatAt, ss))
      }, [us, gs, es] = null !== (ds = null === ws || void 0 === ws ? void 0 : ws.dims) && void 0 !== ds ? ds : [0, 0, 0], Rs = rY(null !== (xs = null === ws || void 0 === ws ? void 0 : ws.capacity) && void 0 !== xs ? xs : 0), Ss = !0 === (null === is || void 0 === is ? void 0 : is.baf2BatFormed), bs = null !== (Bs = null === is || void 0 === is ? void 0 : is.baf2BatStored) && void 0 !== Bs ? Bs : 0, Ws = Math.max(1, null !== (Gs = null === is || void 0 === is ? void 0 : is.baf2BatIslandCap) && void 0 !== Gs ? Gs : 1), cs = Math.min(100, 100 * bs / Ws), Hs = null === is || void 0 === is ? void 0 : is.baf2BatNetPerS, vs = function(ss, ds, xs) {
        return xs > 0 && ds >= xs ? "full" : void 0 !== ss && ss >= .05 ? "charging" : void 0 !== ss && ss <= -.05 && ds > 0 ? "draining" : "steady"
      }(Hs, bs, null !== (Ys = null === is || void 0 === is ? void 0 : is.baf2BatIslandCap) && void 0 !== Ys ? Ys : 0), ys = null !== (Xs = null === is || void 0 === is ? void 0 : is.baf2BatMadePerS) && void 0 !== Xs ? Xs : 0, Zs = null !== (rs = null === is || void 0 === is ? void 0 : is.baf2BatUsedPerS) && void 0 !== rs ? rs : 0;
      let Cs, As = {},
        zs = "info";
      if (is)
        if (Ss) "charging" === vs ? (Cs = `${Lq}batLine_charging`, As = {
          time: XJ(Ns, (Ws - bs) / Math.max(.05, null !== Hs && void 0 !== Hs ? Hs : 0))
        }, zs = "ok") : "draining" === vs ? (Cs = `${Lq}batLine_draining`, As = {
          time: XJ(Ns, bs / Math.max(.05, -(null !== Hs && void 0 !== Hs ? Hs : 0)))
        }, zs = "warn") : Cs = "full" === vs ? `${Lq}batLine_full` : bs <= 0 && Zs > 0 ? `${Lq}batLine_empty` : `${Lq}batLine_steady`;
        else {
          var as;
          const ss = Bq({
            left: is.baf2BatNeed.reduce(((ss, ds) => {
              let [, xs] = ds;
              return ss + xs
            }), 0),
            bad: is.baf2BatBad,
            rods: 1,
            canFill: !0 === is.baf2BatCanFill,
            melted: !1
          });
          Cs = ss.key, As = {
            count: String(null !== (as = ss.params.count) && void 0 !== as ? as : 0)
          }, zs = ss.tone
        }
      else Cs = `${Lq}batLine_steady`;
      const ls = Math.max(ys, Zs, 1);
      return (0, EJ.jsx)(GB.e, {
        close: qs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, EJ.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, EJ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, EJ.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, EJ.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, EJ.jsx)(Vf.d, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, EJ.jsxs)("div", {
                children: [(0, EJ.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: Ns(`${Lq}batTitle`)
                }), is && (0, EJ.jsxs)("p", {
                  className: Ef()("Baf2RxSubtitle", {
                    good: Ss && "charging" === vs,
                    warn: Ss && "draining" === vs
                  }),
                  children: [us, "\xd7", gs, "\xd7", es, " \xb7 ", Ns(Ss ? `${Lq}batState_${vs}` : `${Lq}rxSubPlanShort`)]
                })]
              })]
            }), (0, EJ.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [is && !Os && (0, EJ.jsx)(oE, {
                kind: "battery",
                cap: Ss ? Rs : void 0,
                busy: null === ws || void 0 === ws ? void 0 : ws.busy.has("apart"),
                apart: () => {
                  Es.tap("apart", (() => {
                    ps("apart")
                  }))
                }
              }), (0, EJ.jsx)(YB.i, {
                onClick: qs
              })]
            })]
          }), ws && is && (0, EJ.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, EJ.jsxs)("div", {
              className: Ef()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Ss
              }),
              children: [(0, EJ.jsx)(SE, {
                kind: "Power",
                label: Ns(`${Lq}batMade`),
                number: Ss ? `\u26a1 ${rY(ys)}/s` : "\u2014",
                note: Ns(`${Lq}batMadeNote`),
                share: Ss ? ys / ls : void 0,
                onExplain: () => {
                  Fs(`${Lq}batWhy_made`)
                }
              }), (0, EJ.jsx)(bE, {
                kind: "Power",
                step: Ss ? dq(ys, ls) : 0,
                planned: !Ss
              }), (0, EJ.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Fs(`${Lq}batWhy_store`)
                },
                children: [(0, EJ.jsx)(WE, {
                  max: 100,
                  bands: [{
                    upTo: Ss ? cs : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, EJ.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, EJ.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Ss ? Ns(`${Lq}batStoredOf`, {
                      amount: rY(bs),
                      cap: rY(is.baf2BatIslandCap)
                    }) : Ns(`${Lq}batWillHold`, {
                      cap: Rs
                    })
                  }), (0, EJ.jsx)("span", {
                    children: Ns(`${Lq}batAdds`, {
                      cap: Rs
                    })
                  }), Ss && (0, EJ.jsx)("small", {
                    children: Ns(`${Lq}batBreakNote`, {
                      cap: Rs
                    })
                  })]
                })]
              }), (0, EJ.jsx)(bE, {
                kind: "Power",
                step: Ss ? dq(Zs, ls) : 0,
                planned: !Ss
              }), (0, EJ.jsx)(SE, {
                kind: "Power",
                label: Ns(`${Lq}batUsed`),
                number: Ss ? `\u26a1 ${rY(Zs)}/s` : "\u2014",
                note: Ns(`${Lq}batUsedNote`),
                share: Ss ? Zs / ls : void 0,
                onExplain: () => {
                  Fs(`${Lq}batWhy_used`)
                }
              })]
            }), (0, EJ.jsx)(HE, {
              text: Ns(Cs, As),
              tone: zs,
              explained: Ls
            }), Os ? (0, EJ.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: Ns(`${Lq}rxNotYours`)
            }) : !Ss && (0, EJ.jsxs)(EJ.Fragment, {
              children: [(0, EJ.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, EJ.jsx)(QE, {
                  kind: "battery",
                  dims: ws.dims,
                  cap: is.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: ss => {
                    Es.resize(ss)
                  }
                }), (0, EJ.jsx)(kE, {
                  on: ws.guide,
                  label: Ns(`${Lq}rxGuide`),
                  toggle: () => {
                    Es.toggleGuide()
                  }
                }), is.baf2BatCanFill && (0, EJ.jsx)(YB.l, {
                  disabled: !xY("battery", is.baf2BatNeed) || ws.busy.has("fill"),
                  onClick: () => {
                    Es.tap("fill", (() => {
                      ps("fill")
                    }))
                  },
                  children: Ns(`${Lq}rxFill`)
                })]
              }), (0, EJ.jsx)(wq, {
                need: is.baf2BatNeed,
                kind: "battery",
                explain: Fs
              })]
            })]
          })]
        })
      })
    }
    const Fq = "buildAFactory2Game:",
      iq = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Oq(ss, ds) {
      return ss === yG ? null : ds ? "#4a4440" : ss < CG ? iq[ss - ZG] : ss === CG ? "#3fd0f0" : ss === AG ? "#2c3e4c" : "#55585e"
    }

    function pq(ss) {
      let {
        inner: ds,
        looks: xs,
        layer: fs,
        setLayer: Bs,
        glow: Gs,
        melted: Ys,
        explain: Xs
      } = ss;
      const {
        t: rs
      } = (0, wf.I)(), [Es, qs, Ns] = ds, Ks = Math.max(0, Math.min(qs - 1, fs)), ws = [];
      for (let Vs = 0; Vs < Ns; Vs++)
        for (let ss = 0; ss < Es; ss++) {
          var Ls;
          const ds = null !== (Ls = xs[(Ks * Ns + Vs) * Es + ss]) && void 0 !== Ls ? Ls : yG,
            fs = Oq(ds, Ys),
            Bs = ds >= ZG && ds < CG;
          ws.push(null === fs ? (0, EJ.jsx)("circle", {
            cx: ss + .5,
            cy: Vs + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${ss},${Vs}`) : (0, EJ.jsx)("rect", {
            x: ss + .06,
            y: Vs + .06,
            width: .88,
            height: .88,
            fill: fs,
            opacity: Bs && !Ys ? .5 + .5 * Gs : 1,
            onClick: ss => {
              ss.stopPropagation();
              const xs = Yq(ds);
              Xs(xs.key, xs.params)
            }
          }, `${ss},${Vs}`))
        }
      return (0, EJ.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, EJ.jsx)("svg", {
          className: Ef()("Baf2RxMapGrid", {
            Melted: Ys
          }),
          viewBox: `0 0 ${Math.max(1,Es)} ${Math.max(1,Ns)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": rs(`${Fq}rxWhy_core`),
          onClick: () => {
            Xs(`${Fq}rxWhy_core`, {})
          },
          children: ws
        }), qs > 1 && (0, EJ.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, EJ.jsx)("button", {
            type: "button",
            "aria-label": rs(`${Fq}rxLayerDown`),
            disabled: Ks <= 0,
            onClick: () => {
              Bs(Ks - 1)
            },
            children: "\u25bc"
          }), (0, EJ.jsxs)("span", {
            children: [(0, EJ.jsx)("span", {
              className: "HideNarrow",
              children: rs(`${Fq}rxLayer`, {
                n: String(Ks + 1),
                of: String(qs)
              })
            }), (0, EJ.jsx)("span", {
              className: "ShowNarrow",
              children: rs(`${Fq}rxLayerShort`, {
                n: String(Ks + 1),
                of: String(qs)
              })
            })]
          }), (0, EJ.jsx)("button", {
            type: "button",
            "aria-label": rs(`${Fq}rxLayerUp`),
            disabled: Ks >= qs - 1,
            onClick: () => {
              Bs(Ks + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const uq = "buildAFactory2Game:",
      gq = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: RG,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: tG,
        kind: "red"
      }],
      eq = [50, RG, 100];

    function Rq(ss) {
      let {
        stats: ds,
        t: xs,
        explain: fs
      } = ss;
      const Bs = lG(ds),
        Gs = Math.max(1, ds.fuelHeat, ds.cooling, ds.size),
        Ys = [
          ["fuel", `${uq}rxBarRods`, ds.fuelHeat],
          ["cooling", `${uq}rxBarCooling`, ds.cooling],
          ["size", `${uq}rxBarSize`, ds.size]
        ];
      return (0, EJ.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          fs(`${uq}rxWhy_bars`)
        },
        children: [(0, EJ.jsx)("span", {
          className: "Baf2RxMostLine",
          children: xs(`${uq}rxMost`, {
            amount: rY(Math.min(ds.fuelHeat, ds.cooling, ds.size))
          })
        }), (0, EJ.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Ys.map((ss => {
            let [ds, fs, Ys] = ss;
            return (0, EJ.jsxs)("span", {
              className: Ef()("Baf2RxMostBar", ds, {
                Low: ds === Bs
              }),
              children: [(0, EJ.jsx)("small", {
                children: xs(fs)
              }), (0, EJ.jsx)("i", {
                children: (0, EJ.jsx)("b", {
                  style: {
                    width: 100 * Ys / Gs + "%"
                  }
                })
              })]
            }, ds)
          }))
        })]
      })
    }

    function Sq(ss) {
      var ds;
      let {
        view: xs,
        heat: Bs,
        settle: Gs,
        settleLine: Ys,
        settleBad: Xs,
        explain: rs
      } = ss;
      const {
        t: Es
      } = (0, wf.I)(), {
        status: qs
      } = xs, Ns = qs.baf2RxAt.join(","), [Ks, ws] = (0, fs.useState)((() => Gq(xs.inner)));
      (0, fs.useEffect)((() => {
        ws(Gq(xs.inner))
      }), [Ns, xs.inner[1]]);
      const Ls = null !== (ds = xs.plan) && void 0 !== ds ? ds : DG(qs),
        Vs = xs.plan ? xs.plan.powerPerUnit : qs.baf2RxStats[8],
        Fs = null === Bs ? null : "alarm" === (is = MG(qs)) ? "red" : "hot" === is ? "hot" : "warm" === is ? "warm" : "cold";
      var is;
      const Os = !qs.baf2RxFormed && function(ss, ds) {
          return 0 !== (ss.baf2RxFlags & ds)
        }(qs, Cs),
        ps = qs.baf2RxDamage,
        us = qs.baf2RxDamageTrend;
      return (0, EJ.jsxs)("div", {
        className: Ef()("Baf2RxCore", null !== Fs && void 0 !== Fs ? Fs : "plan"),
        children: [(0, EJ.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, EJ.jsx)(pq, {
            inner: xs.inner,
            looks: xs.looks,
            layer: Ks,
            setLayer: ws,
            glow: qs.baf2RxFormed ? qs.baf2RxThrottle / 100 : 1,
            melted: Os,
            explain: rs
          }), (0, EJ.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              rs(`${uq}rxWhy_heat`)
            },
            children: [null !== Bs ? (0, EJ.jsxs)(EJ.Fragment, {
              children: [(0, EJ.jsx)("b", {
                children: Es(`${uq}rxHeatPct`, {
                  pct: String(Bs)
                })
              }), (0, EJ.jsx)("span", {
                className: Ef()("Baf2RxBand", Fs),
                children: Es(`${uq}rxBand_${Fs}`)
              })]
            }) : (0, EJ.jsx)("b", {
              children: Es(`${uq}rxHeat`)
            }), null !== Ys && (0, EJ.jsx)("span", {
              className: Ef()("Baf2RxSettle", {
                Bad: Xs
              }),
              children: Ys
            }), ps >= 1 && (0, EJ.jsxs)("span", {
              className: Ef()("Baf2RxDamage", us),
              children: [Es(`${uq}rxDamageLine`, {
                pct: String(ps)
              }), " \xb7 ", Es(`${uq}rxDamage_${us}`), (0, EJ.jsx)("i", {
                children: (0, EJ.jsx)("b", {
                  style: {
                    width: `${Math.min(100,ps)}%`
                  }
                })
              })]
            })]
          }), (0, EJ.jsx)(WE, {
            max: tG,
            bands: gq,
            ticks: eq,
            now: Bs,
            settle: Gs,
            settleTone: Xs ? "bad" : null,
            onExplain: () => {
              rs(`${uq}rxWhy_heat`)
            }
          })]
        }), (0, EJ.jsx)(Rq, {
          stats: Ls,
          t: Es,
          explain: rs
        }), Vs > 0 && (0, EJ.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            rs(`${uq}rxWhy_perPellet`)
          },
          children: Es(`${uq}rxPerPellet`, {
            amount: rY(Vs)
          })
        })]
      })
    }

    function bq(ss, ds) {
      var xs;
      if (!ss.baf2RxStore) return {
        note: ds(`${uq}rxUpTo`, {
          amount: rY(ss.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [fs, Bs] = ss.baf2RxStore, Gs = Bs > 0 ? fs / Bs : 0, Ys = String(Math.floor(100 * Gs)), Xs = null !== (xs = ss.baf2RxStoreNetPerS) && void 0 !== xs ? xs : 0, rs = function(ss) {
        var ds, xs;
        const [fs, Bs] = null !== (ds = ss.baf2RxStore) && void 0 !== ds ? ds : [0, 0], Gs = null !== (xs = ss.baf2RxStoreNetPerS) && void 0 !== xs ? xs : 0;
        return Bs > 0 && fs >= Bs - 1 ? "running" === ss.baf2RxState ? `${PE}rxStoreFull` : `${PE}rxStoreFullOnly` : Gs > .05 ? `${PE}rxStoreLine` : Gs < -.05 ? "running" === ss.baf2RxState ? `${PE}rxStoreUsesMore` : `${PE}rxStoreDraining` : `${PE}rxStorePct`
      }(ss);
      return {
        note: ds(rs, rs === `${uq}rxStoreLine` ? {
          pct: Ys,
          time: XJ(ds, (Bs - fs) / Xs)
        } : {
          pct: Ys
        }),
        share: Gs
      }
    }

    function Wq(ss) {
      let {
        view: ds,
        explain: xs,
        preview: fs
      } = ss;
      const {
        t: Bs
      } = (0, wf.I)(), {
        status: Gs
      } = ds, Ys = HG(UG(...ds.dims)), Xs = jq(Gs), rs = Math.min(Math.round(Gs.baf2RxFuel), Ys.fuel), Es = "running" === Gs.baf2RxState, qs = Es ? dq(Gs.baf2RxOut, Gs.baf2RxMaxNow) : 0, Ns = function(ss, ds, xs) {
        const fs = hE(ss),
          Bs = "cryo" === fs.UN,
          Gs = xs ? xs.coolantSecs : fs.pct >= 100 && ss.baf2RxOut >= 1 ? sq(ss, ss.baf2RxThrottle).coolantSecs : null;
        let Ys, Xs = !1;
        if (fs.pct < 100) {
          const xs = 1 === fs.makersShort,
            Gs = !Bs && ss.baf2RxCryoOpen ? "OrCryo" : "";
          Ys = fs.makersShort > 0 ? ds(Bs ? `${uq}rxCryoAddMixer${xs?"":"s"}` : `${uq}rxWaterAddCondenser${xs?"":"s"}${Gs}`, {
            count: String(fs.makersShort)
          }) : ds(`${uq}rxWaterNeeds`, {
            rate: IE(fs.needPerS)
          })
        } else if (null !== Gs) Ys = ds(`${uq}rxWaterRunsOut`, {
          time: XJ(ds, Gs)
        });
        else if (fs.waterBeside > 0) Ys = ds(`${uq}rxCryoPlusWater`, {
          rate: IE(fs.waterBeside)
        });
        else {
          const ss = function(ss) {
            return ss.inPerS <= 0 ? "rxWaterNoSupply" : ss.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(fs);
          Xs = "rxWaterNoSupply" === ss, Ys = ds(`${uq}${ss}`, {
            amount: rY(fs.stored)
          })
        }
        return {
          kind: Bs ? "Cryo" : "Water",
          label: ds(Bs ? `${uq}rxCryo` : `${uq}rxWater`),
          number: `${IE(fs.usePerS)}/s`,
          preview: xs ? `${IE(xs.coolPerS)}/s` : null,
          note: Ys,
          tone: "noWater" === ss.baf2RxState ? "danger" : Xs ? "warn" : (rs = fs.pct, Es = Gs, rs < 100 ? "danger" : null === Es ? null : Es < 300 ? "danger" : "warn"),
          share: fs.pct / 100,
          why: Bs ? `${uq}rxWhy_cryo` : `${uq}rxWhy_water`,
          short: fs.pct < 100
        };
        var rs, Es
      }(Gs, Bs, fs), Ks = fY(Gs, Ys.waste, Xs), ws = bq(Gs, Bs), Ls = sq(Gs, Gs.baf2RxTarget), Vs = Es && Math.abs(Ls.settle - Gs.baf2RxHeat) >= 3, Fs = fs ? fs.pelletsPerMin / 60 : null;
      return (0, EJ.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, EJ.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, EJ.jsx)(SE, {
            kind: "Fuel",
            label: Bs(`${uq}rxFuel`),
            number: String(rs),
            preview: null !== Fs && Fs > 0 && Gs.baf2RxFuel > 0 ? XJ(Bs, Gs.baf2RxFuel / Fs) : null,
            note: Gs.baf2RxFuel <= 0 ? Bs(`${uq}rxFuelEmpty`) : Xs > 0 ? Bs(`${uq}rxFuelLeft`, {
              time: XJ(Bs, Gs.baf2RxFuel / Xs)
            }) : Bs(1 === rs ? `${uq}rxFuelPellet` : `${uq}rxFuelPellets`),
            tone: "noFuel" === Gs.baf2RxState ? "danger" : Gs.baf2RxFuel < 2 ? "warn" : null,
            share: Gs.baf2RxFuel / Ys.fuel,
            onExplain: () => {
              xs(`${uq}rxWhy_fuel`)
            }
          }), (0, EJ.jsx)(SE, {
            kind: Ns.kind,
            label: Ns.label,
            number: Ns.number,
            preview: Ns.preview,
            note: Ns.note,
            tone: Ns.tone,
            share: Ns.share,
            onExplain: () => {
              xs(Ns.why)
            }
          })]
        }), (0, EJ.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, EJ.jsx)(bE, {
            kind: "Fuel",
            step: qs,
            short: "noFuel" === Gs.baf2RxState
          }), (0, EJ.jsx)(bE, {
            kind: Ns.kind,
            step: qs,
            short: Ns.short || "noWater" === Gs.baf2RxState
          })]
        }), (0, EJ.jsx)(Sq, {
          view: ds,
          heat: Gs.baf2RxHeat,
          settle: Math.min(tG, Ls.settle),
          settleLine: Vs ? Bs(`${uq}rxHeatSettles`, {
            pct: String(Math.round(Ls.settle)),
            time: XJ(Bs, Ls.settleS)
          }) : null,
          settleBad: Ls.settle > 100,
          explain: xs
        }), (0, EJ.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, EJ.jsx)(bE, {
            kind: "Power",
            step: qs
          }), (0, EJ.jsx)(bE, {
            kind: "Waste",
            step: Es && Gs.baf2RxFuel - Gs.baf2RxPu > 0 ? qs : 0,
            short: Ks.full
          })]
        }), (0, EJ.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, EJ.jsx)(SE, {
            kind: "Power",
            label: Bs(`${uq}rxPowerOut`),
            number: `\u26a1 ${rY(Gs.baf2RxOut)}/s`,
            preview: fs ? rY(fs.out) : null,
            note: ws.note,
            share: ws.share,
            onExplain: () => {
              xs(`${uq}rxWhy_power`)
            }
          }), (0, EJ.jsx)(SE, {
            kind: "Waste",
            label: Bs(`${uq}rxWaste`),
            number: `${Math.floor(Gs.baf2RxWaste)}/${Ys.waste}`,
            note: Ks.full ? Bs(`${uq}rxWasteFull`) : null !== Ks.fullInS ? Bs(`${uq}rxWasteFullIn`, {
              time: XJ(Bs, Ks.fullInS)
            }) : Bs(`${uq}rxWasteSpent`),
            tone: "wasteFull" === Gs.baf2RxState ? "danger" : Ks.full ? "warn" : null,
            share: Gs.baf2RxWaste / Ys.waste,
            onExplain: () => {
              xs(`${uq}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function cq(ss) {
      let {
        view: ds,
        explain: xs
      } = ss;
      const {
        t: fs
      } = (0, wf.I)(), Bs = ds.plan;
      if (!Bs) return null;
      const Gs = Bs.fuelHeat <= 0 ? null : Bs.cooling > 0 ? Math.min(tG, 100 * Bs.fuelHeat / Bs.cooling) : tG,
        Ys = fs(`${uq}rxPlanAtFull`);
      return (0, EJ.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, EJ.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, EJ.jsx)(SE, {
            kind: "Fuel",
            label: fs(`${uq}rxFuel`),
            number: fs(`${uq}rxPlanPerMin`, {
              amount: EY(Bs.pelletsPerMin)
            }),
            note: fs(`${uq}rxPlanPellets`),
            onExplain: () => {
              xs(`${uq}rxWhy_fuel`)
            }
          }), (0, EJ.jsx)(SE, {
            kind: "Water",
            label: fs(`${uq}rxWater`),
            number: `${IE(Bs.waterPerS)}/s`,
            note: ds.status.baf2RxCryoOpen && Bs.waterPerS > 0 ? fs(`${uq}rxPlanOrCryo`, {
              rate: IE(kG(Bs, Gj.g) * Gj.n)
            }) : Ys,
            onExplain: () => {
              xs(`${uq}rxWhy_water`)
            }
          })]
        }), (0, EJ.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, EJ.jsx)(bE, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, EJ.jsx)(bE, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, EJ.jsx)(Sq, {
          view: ds,
          heat: null,
          settle: Gs,
          settleLine: null === Gs ? null : fs(`${uq}rxPlanHeat`, {
            pct: String(Math.round(Gs))
          }),
          settleBad: null !== Gs && Gs > 100,
          explain: xs
        }), (0, EJ.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, EJ.jsx)(bE, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, EJ.jsx)(bE, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, EJ.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, EJ.jsx)(SE, {
            kind: "Power",
            label: fs(`${uq}rxPowerOut`),
            number: `\u26a1 ${rY(Bs.max)}/s`,
            note: Ys,
            onExplain: () => {
              xs(`${uq}rxWhy_power`)
            }
          }), (0, EJ.jsx)(SE, {
            kind: "Waste",
            label: fs(`${uq}rxWaste`),
            number: fs(`${uq}rxPlanPerMin`, {
              amount: EY(Bs.pelletsPerMin)
            }),
            note: fs(`${uq}rxWasteSpent`),
            onExplain: () => {
              xs(`${uq}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Hq = "buildAFactory2Game:";

    function vq(ss, ds) {
      return 0 !== (ss.baf2RxFlags & ds)
    }

    function Uq(ss) {
      var ds, xs;
      let {
        store: Bs,
        close: Gs
      } = ss;
      const {
        t: Ys
      } = (0, wf.I)(), Xs = lE(Bs), {
        explained: rs,
        hinting: Es,
        explain: qs,
        explainOnce: Ns
      } = cE("baf2RxExplained"), Ks = (0, fs.useCallback)(((ss, ds) => {
        qs(Ys(ss, ds))
      }), [qs, Ys]), ws = (0, fs.useCallback)(((ss, ds) => {
        Ns(ss, Ys(ss, ds))
      }), [Ns, Ys]), [Ls, Vs] = (0, fs.useState)(!1), [Fs, is] = (0, fs.useState)(!1), Os = null === Xs || void 0 === Xs ? void 0 : Xs.status, ps = null === Os || void 0 === Os ? void 0 : Os.baf2RxAt.join(","), us = !0 === (null === Os || void 0 === Os ? void 0 : Os.baf2RxFormed);
      (0, fs.useEffect)((() => {
        is(!1), Vs(!1)
      }), [ps, us]), (0, fs.useEffect)((() => () => {
        Bs.closed()
      }), [Bs]);
      const gs = void 0 !== Os && vq(Os, as),
        es = Os ? us ? MG(Os) : null !== Xs && void 0 !== Xs && Xs.plan ? function(ss, ds) {
          if (ss <= 0) return "off";
          if (ds <= 0) return "alarm";
          const xs = 100 * ss / ds;
          return xs < 50 ? "calm" : xs < oG ? "warm" : xs <= 100 ? "hot" : "alarm"
        }(Xs.plan.fuelHeat, Xs.plan.cooling) : "off" : "off",
        Rs = Os ? hG(Os) : null,
        Ss = Xs ? us ? Jq(Xs.status) : function(ss) {
          var ds, xs;
          const {
            status: fs
          } = ss;
          return Bq({
            left: fs.baf2RxNeed.reduce(((ss, ds) => {
              let [, xs] = ds;
              return ss + xs
            }), 0),
            bad: fs.baf2RxBad,
            rods: null !== (ds = null === (xs = ss.plan) || void 0 === xs ? void 0 : xs.rods) && void 0 !== ds ? ds : 0,
            canFill: vq(fs, As),
            melted: vq(fs, Cs),
            idle: ss.looks.reduce(((ss, ds) => ss + (ds === AG ? 1 : 0)), 0)
          })
        }(Xs) : null,
        bs = Es && null !== Ss && ("ok" === Ss.tone || "info" === Ss.tone),
        Ws = Os ? function(ss) {
          const ds = 0 !== (ss.baf2RxFlags & ys),
            xs = ss.baf2RxHeat < bG;
          return 0 !== (ss.baf2RxFlags & Cs) || xs && (ds || !ss.baf2RxFormed) ? null : ss.baf2RxFormed && !ds ? {
            key: `${nG}rxApartScram`,
            params: {}
          } : {
            key: `${nG}rxApartCooling`,
            params: {
              pct: String(bG)
            }
          }
        }(Os) : null,
        [cs, Hs, vs] = null !== (ds = null === Xs || void 0 === Xs ? void 0 : Xs.dims) && void 0 !== ds ? ds : [0, 0, 0],
        Us = `${cs}\xd7${Hs}\xd7${vs}`;
      return (0, EJ.jsx)(GB.e, {
        close: Gs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, EJ.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, EJ.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, EJ.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, EJ.jsx)(mE, {
                mood: es
              }), (0, EJ.jsxs)("div", {
                children: [(0, EJ.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Ys(`${Hq}rxTitle`)
                }), Xs && (0, EJ.jsxs)("p", {
                  className: Ef()("Baf2RxSubtitle", us && (null === Rs || void 0 === Rs ? void 0 : Rs.tone)),
                  children: [us && !gs ? (0, EJ.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Ys(`${Hq}rxChangeSize`),
                    onClick: () => {
                      if (!Os) return;
                      const ss = vq(Os, ys);
                      var ds;
                      (ds = {
                        scram: ss,
                        heat: Os.baf2RxHeat
                      }).scram && ds.heat < bG ? Vs(!0) : Ks(ss ? `${Hq}rxResizeCooling` : `${Hq}rxResizeHot`, {
                        pct: String(bG)
                      })
                    },
                    children: [Us, " \u270e"]
                  }) : Us, " \xb7 ", Ys(us ? null !== (xs = null === Rs || void 0 === Rs ? void 0 : Rs.label) && void 0 !== xs ? xs : `${Hq}rxState_running` : `${Hq}rxSubPlanShort`)]
                })]
              })]
            }), (0, EJ.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Xs && !gs && (0, EJ.jsx)(oE, {
                kind: "reactor",
                busy: Xs.busy.has("apart"),
                whyNot: Ws ? () => {
                  Ks(Ws.key, Ws.params)
                } : null,
                apart: () => {
                  Bs.tap("apart", (() => {
                    Bs.send("apart")
                  }))
                }
              }), (0, EJ.jsx)(YB.i, {
                onClick: Gs
              })]
            })]
          }), Xs && Ss && (0, EJ.jsxs)("div", {
            className: "Baf2RxBody",
            children: [us ? (0, EJ.jsx)(Wq, {
              view: Xs,
              explain: Ks,
              preview: DE(Xs.status)
            }) : (0, EJ.jsx)(cq, {
              view: Xs,
              explain: Ks
            }), (0, EJ.jsx)(HE, {
              text: bs ? `${xq(Ys,Ss)} ${Ys(`${Hq}rxTapHint`)}` : xq(Ys, Ss),
              tone: Ss.tone,
              explained: rs
            }), gs ? (0, EJ.jsxs)(EJ.Fragment, {
              children: [(0, EJ.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Ys(`${Hq}rxNotYours`)
              }), (0, EJ.jsx)(CE, {
                status: Xs.status,
                store: Bs,
                readOnly: !0
              })]
            }) : us && !Fs ? (0, EJ.jsxs)(EJ.Fragment, {
              children: [(0, EJ.jsx)(Nq, {
                view: Xs,
                store: Bs,
                explain: Ks,
                explainOnce: ws
              }), void 0 !== Xs.status.baf2RxLayout && TE(Xs.status) && (0, EJ.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, EJ.jsx)(CE, {
                  status: Xs.status,
                  store: Bs,
                  readOnly: !1,
                  bare: !0
                }), (0, EJ.jsx)(ZE, {
                  status: Xs.status,
                  store: Bs,
                  busy: Xs.busy.has("fill")
                })]
              })]
            }) : (0, EJ.jsxs)(EJ.Fragment, {
              children: [(0, EJ.jsx)(Kq, {
                view: Xs,
                store: Bs,
                keepSize: us ? () => {
                  is(!1)
                } : void 0
              }), jY(Xs.dims, Xs.status.baf2RxDims) && (0, EJ.jsx)(wq, {
                need: Xs.status.baf2RxNeed,
                explain: Ks
              }), (0, EJ.jsx)(CE, {
                status: Xs.status,
                store: Bs,
                readOnly: !1
              })]
            }), Ls && (0, EJ.jsx)(aE, {
              id: "baf2ResizeTitle",
              title: `${Hq}rxResizeConfirmTitle`,
              body: `${Hq}rxResizeConfirmBody`,
              yes: `${Hq}rxChangeSize`,
              cancel: () => {
                Vs(!1)
              },
              confirm: () => {
                Vs(!1), is(!0)
              }
            })]
          })]
        })
      })
    }
    class Tq {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(ss) {
        this.view = ss;
        for (const ds of this.listeners) ds()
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

    function yq(ss) {
      let {
        requests: ds,
        store: xs,
        power: Bs,
        water: Gs,
        reactor: Ys,
        battery: Xs,
        collider: rs,
        terminal: Es,
        quests: qs,
        tutorial: Ns,
        close: Ks,
        leave: ws,
        askIslands: Ls,
        showCore: Vs,
        openSocial: Fs
      } = ss;
      const {
        userContext: is
      } = (0, KG.d)(), Os = NG.featureFlags.useSocialFeatures && is.isLoggedIn(), [ps, us] = (0, fs.useState)((() => xs.get()));
      (0, fs.useEffect)((() => xs.subscribe((() => {
        us(xs.get())
      }))), [xs]);
      const gs = "islands" === (null === ps || void 0 === ps ? void 0 : ps.kind) ? ps.backToCore : void 0;
      return (0, EJ.jsxs)(MB, {
        requests: ds,
        children: ["core" === (null === ps || void 0 === ps ? void 0 : ps.kind) && (0, EJ.jsx)(kr, {
          view: ps.core,
          close: Ks,
          askIslands: Ls
        }), "dropMap" === (null === ps || void 0 === ps ? void 0 : ps.kind) && (0, EJ.jsx)(tr, {
          message: ps.dropMap,
          quests: qs,
          close: Ks,
          leave: ws
        }), "islands" === (null === ps || void 0 === ps ? void 0 : ps.kind) && (0, EJ.jsx)(KE, {
          message: ps.islands,
          arrivedAtMs: ps.arrivedAtMs,
          close: gs ? () => {
            Vs(gs)
          } : Ks,
          leave: ws,
          openSocial: Os ? Fs : null
        }), "quests" === (null === ps || void 0 === ps ? void 0 : ps.kind) && (0, EJ.jsx)(Er, {
          store: qs,
          tutorial: Ns,
          close: Ks
        }), "transfer" === (null === ps || void 0 === ps ? void 0 : ps.kind) && (0, EJ.jsx)(UX, {
          message: ps.transfer,
          arrivedAtMs: ps.arrivedAtMs,
          close: Ks,
          leave: ws
        }), "power" === (null === ps || void 0 === ps ? void 0 : ps.kind) && (0, EJ.jsx)(LB, {
          store: Bs,
          close: Ks
        }), "water" === (null === ps || void 0 === ps ? void 0 : ps.kind) && (0, EJ.jsx)(nB, {
          store: Gs,
          close: Ks
        }), "reactor" === (null === ps || void 0 === ps ? void 0 : ps.kind) && (0, EJ.jsx)(Uq, {
          store: Ys,
          close: Ks
        }), "battery" === (null === ps || void 0 === ps ? void 0 : ps.kind) && (0, EJ.jsx)(Vq, {
          store: Xs,
          close: Ks
        }), "collider" === (null === ps || void 0 === ps ? void 0 : ps.kind) && (0, EJ.jsx)(nY, {
          store: rs,
          close: Ks
        }), "terminal" === (null === ps || void 0 === ps ? void 0 : ps.kind) && (0, EJ.jsx)(RE, {
          store: Es,
          close: Ks,
          send: ss => {
            ds.send(Yj, ss)
          }
        })]
      })
    }
    var Zq = xs(41767);

    function Cq(ss, ds) {
      return ss.distSq - ds.distSq
    }
    class Aq {
      constructor() {
        this.list = [], this.pool = []
      }
      add(ss, ds, xs, fs) {
        let Bs = this.pool[this.list.length];
        Bs || (Bs = {
          x: 0,
          y: 0,
          distSq: 0,
          element: ds,
          liftRem: xs,
          dot: fs
        }, this.pool.push(Bs)), Bs.x = ss.x, Bs.y = ss.y, Bs.distSq = ss.distSq, Bs.element = ds, Bs.liftRem = xs, Bs.dot = fs, this.list.push(Bs)
      }
    }
    class zq {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = ss, this.sizes = new WeakMap, this.observer = new ResizeObserver((ss => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const ds of ss) {
            const ss = ds.borderBoxSize[0];
            "dot" !== ds.target.dataset.crowded && 0 !== ss.inlineSize && 0 !== ss.blockSize && this.sizes.set(ds.target, {
              width: ss.inlineSize,
              height: ss.blockSize
            })
          }
        })), this.remPx = 16, this.KE = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.Qp = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.Qp)
      }
      observe(ss) {
        this.observer.observe(ss)
      }
      unobserve(ss) {
        this.observer.unobserve(ss)
      }
      run(ss) {
        const ds = ss.list;
        ds.sort(Cq);
        const xs = this.pxPerVw,
          fs = this.pxPerVh;
        this.KE.length = 0, this.hud && this.KE.push(...this.hud.boxes(performance.now()));
        for (const Gs of ds) {
          var Bs;
          const ss = this.sizes.get(Gs.element);
          let ds = "no";
          if (ss && ss.width > 0) {
            const Bs = Gs.x * xs,
              Ys = Gs.y * fs - Gs.liftRem * this.remPx;
            this.fit(Bs, Ys, ss.width, ss.height) || (ds = Gs.dot && this.fit(Bs, Ys, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (Bs = Gs.element.dataset.crowded) && void 0 !== Bs ? Bs : "no") !== ds && ("no" === ds ? delete Gs.element.dataset.crowded : Gs.element.dataset.crowded = ds), "hidden" !== ds && (0, Zq.c)(Gs.element, Gs.x, Gs.y)
        }
        ds.length = 0
      }
      fit(ss, ds, xs, fs) {
        const Bs = ss - xs / 2,
          Gs = ss + xs / 2,
          Ys = ds - fs,
          Xs = this.KE;
        for (let rs = 0; rs < Xs.length; rs += 4)
          if (Bs < Xs[rs + 1] - 2 && Gs > Xs[rs] + 2 && Ys < Xs[rs + 3] - 2 && ds > Xs[rs + 2] + 2) return !1;
        return Xs.push(Bs, Gs, Ys, ds), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.Qp)
      }
    }
    const aq = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class lq {
      constructor() {
        this.cards = aq.map((ss => document.getElementsByClassName(ss))), this.watched = aq.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(ss) {
        ss - this.refreshedAt > 1e3 && (this.refreshedAt = ss, this.stale = !0);
        for (let xs = 0; xs < this.cards.length; xs++) {
          var ds;
          const ss = null !== (ds = this.cards[xs][0]) && void 0 !== ds ? ds : null;
          ss !== this.watched[xs] && this.watch(xs, ss)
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
        for (const ds of this.watched) {
          if (!ds || ds.closest(".NoRoom")) continue;
          const xs = ds.getBoundingClientRect();
          let fs = xs.top,
            Bs = xs.bottom;
          if (ds === this.watched[0] && this.hud) {
            const ss = this.hud.getBoundingClientRect();
            fs = Math.max(fs, ss.top), Bs = Math.min(Bs, ss.bottom)
          }
          xs.width > 0 && Bs > fs && ss.push(xs.left, xs.right, fs, Bs)
        }
      }
      watch(ss, ds) {
        const xs = this.watched[ss];
        var fs, Bs;
        (xs && this.sizes.unobserve(xs), this.watched[ss] = ds, this.stale = !0, ds && this.sizes.observe(ds), 0 === ss) && (null === (fs = this.hud) || void 0 === fs || fs.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Bs = null === ds || void 0 === ds ? void 0 : ds.closest(".Baf2QuestHud")) && void 0 !== Bs ? Bs : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var oq = xs(41776);
    class mq {
      constructor(ss) {
        this.onElement = ss, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(ss) {
        const ds = [];
        for (let xs = 0; xs + 4 < ss.length; xs += 5) {
          const fs = [ss[xs], ss[xs + 1], ss[xs + 2]];
          ds.push({
            key: fs.join(","),
            pos: fs,
            status: nx[ss[xs + 3]],
            kind: ij[ss[xs + 4]]
          })
        }
        this.markers = ds, this.keys = new Set(ds.map((ss => {
          let {
            key: ds
          } = ss;
          return ds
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
        let ds = this.refs.get(ss);
        return ds || (ds = ds => {
          const xs = this.elements.get(ss);
          var fs, Bs;
          xs && (null === (fs = this.onElement) || void 0 === fs || fs.call(this, xs, !1));
          ds ? (this.elements.set(ss, ds), null === (Bs = this.onElement) || void 0 === Bs || Bs.call(this, ds, !0)) : (this.elements.delete(ss), this.refs.delete(ss))
        }, this.refs.set(ss, ds)), ds
      }
      onAfterRender(ss, ds, xs) {
        for (const fs of this.markers) {
          const Bs = this.elements.get(fs.key);
          if (!Bs) continue;
          const Gs = (0, oq.c)(Bs, ss, ds, fs.pos, 1.05, 24);
          Gs && xs.add(Gs, Bs, .45, !0)
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    }
    const Iq = {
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
    const Qq = (0, fs.memo)((function(ss) {
        let {
          status: ds,
          kind: xs,
          bindRef: fs
        } = ss;
        const {
          t: Bs
        } = (0, wf.I)(), Gs = function(ss, ds) {
          var xs;
          if ("noFuel" === ss) {
            var fs, Bs;
            const ss = null === (fs = Rj[ds]) || void 0 === fs || null === (Bs = fs.fuels) || void 0 === Bs ? void 0 : Bs.find((ss => nj.includes(ss)));
            return null !== ss && void 0 !== ss ? ss : Iq.noFuel
          }
          return void 0 !== (null === (xs = Rj[ds]) || void 0 === xs ? void 0 : xs.cryoMade) ? "noOutlet" === ss ? "Fluid Pipe" : "noInput" === ss ? "Biomass" : Iq[ss] : Iq[ss]
        }(ds, xs);
        return (0, EJ.jsxs)("div", {
          className: Ef()("Baf2StallMarker", ds),
          ref: fs,
          hidden: !0,
          children: [Gs && (0, EJ.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, EJ.jsx)(Vf.d, {
              itemName: Gs,
              amount: 0
            })
          }), (0, EJ.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === ds ? "?" : "!"
          }), (0, EJ.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: Bs(`buildAFactory2Game:stallTag_${ds}`)
          })]
        })
      })),
      kq = (0, fs.memo)((function(ss) {
        let {
          controller: ds
        } = ss;
        const [xs, Bs] = (0, fs.useState)((() => ds.get()));
        return (0, fs.useEffect)((() => (Bs(ds.get()), ds.subscribe((() => {
          Bs(ds.get())
        })))), [ds]), (0, EJ.jsx)("div", {
          className: "Baf2StallMarkers",
          children: xs.map((ss => (0, EJ.jsx)(Qq, {
            status: ss.status,
            kind: ss.kind,
            bindRef: ds.bind(ss.key)
          }, ss.key)))
        })
      })),
      Pq = Gd.k + 150;
    class nq {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(ss, ds) {
        const xs = ds - ss;
        null === this.offset || xs < this.offset ? this.offset = xs : this.offset = Math.min(xs, this.offset + .02 * (ds - this.sampledAt)), this.sampledAt = ds
      }
      toLocal(ss) {
        var ds;
        return ss + (null !== (ds = this.offset) && void 0 !== ds ? ds : 0) + Pq
      }
    }
    var Mq = xs(41784);
    const tq = 15 * Math.PI / 180,
      hq = Math.SQRT2,
      Dq = [4, 2];

    function sN(ss, ds) {
      const xs = [1 / 0, 1 / 0, 1 / 0],
        fs = [-1 / 0, -1 / 0, -1 / 0];
      for (const rs of ss)
        for (let ss = 0; ss < 3; ss++) xs[ss] = Math.min(xs[ss], rs[ss]), fs[ss] = Math.max(fs[ss], rs[ss]);
      const Bs = (xs[0] + fs[0]) / 2,
        Gs = (xs[1] + fs[1]) / 2,
        Ys = (xs[2] + fs[2]) / 2;
      let Xs = 0;
      for (const rs of ss) Xs = Math.max(Xs, Math.hypot(rs[0] - Bs, rs[1] - Gs, rs[2] - Ys));
      return {
        x: Bs,
        y: Gs,
        z: Ys,
        r: Xs + ds
      }
    }

    function jN(ss, ds, xs) {
      const fs = ds.x - ss.x,
        Bs = ds.y - ss.y,
        Gs = ds.z - ss.z,
        Ys = Math.sqrt(fs * fs + Bs * Bs + Gs * Gs);
      if (Ys <= ds.r + 8) return 1;
      const Xs = ds.r / Ys,
        rs = Math.sqrt(1 - Xs * Xs),
        Es = rs < -ss.cosHalf,
        qs = (fs * ss.dx + Bs * ss.dy + Gs * ss.dz) / Ys;
      if (!Es && qs < ss.cosHalf * rs - ss.sinHalf * Xs) return 0;
      const Ns = xs * hq * ss.frameMs * ss.pxPerBlock / (Ys - ds.r);
      for (let Ks = 0; Ks < Dq.length; Ks++)
        if (Ns * Dq[Ks] <= 1) return Dq[Ks];
      return 1
    }

    function dN(ss, ds) {
      return {
        name: ss,
        at: ds,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const xN = [0, 0, 0];

    function fN(ss, ds, xs) {
      let [, fs, Bs, Gs, Ys, Xs] = ds;
      const rs = Gd.f * (null !== Ys && void 0 !== Ys ? Ys : 1),
        Es = [];
      for (let ws = 0; ws < fs.length; ws += 3) Es.push([fs[ws] + .5, fs[ws + 1] + .65, fs[ws + 2] + .5]);
      const qs = [];
      for (let ws = 0; ws < Es.length - 1; ws++) {
        const [ss, ds] = [Es[ws], Es[ws + 1]];
        qs.push([(ss[0] + ds[0]) / 2, (ss[1] + ds[1]) / 2, (ss[2] + ds[2]) / 2])
      }
      const Ns = Es.slice(1, -1),
        Ks = new Uint8Array(Ns.length);
      for (const ws of null !== Xs && void 0 !== Xs ? Xs : []) Ks[ws >> 1] |= 1 & ws ? 2 : 1;
      return {
        island: ss,
        length: Ns.length,
        loop: Gs,
        cellsPerMs: rs,
        edges: qs,
        wL: Ns,
        bounds: sN([...qs, ...Ns], .3),
        changed: !0,
        culled: !1,
        hide: Ks,
        items: Bs.map((ss => {
          let [ds, fs] = ss;
          return dN(ds, (0, Gd.A)(ds, fs, xs, rs).at)
        }))
      }
    }

    function JN(ss, ds) {
      const {
        items: xs
      } = ss;
      if (0 === xs.length) return;
      const fs = ss.length / ss.cellsPerMs,
        Bs = Math.floor((ds - xs[0].at) / fs) - 1;
      if (Bs > 0)
        for (const Gs of xs) Gs.at += Bs * fs
    }

    function BN(ss, ds) {
      const xs = Math.min(Math.floor(ds), ss.length - 1),
        fs = ss.hide[xs];
      return 0 !== fs && 0 !== (fs & (ds - xs < .5 ? 1 : 2))
    }

    function GN(ss, ds) {
      const xs = Math.min(Math.floor(ds), ss.length - 1),
        fs = ds - xs,
        Bs = fs < .5,
        Gs = Bs ? ss.edges[xs] : ss.wL[xs],
        Ys = Bs ? ss.wL[xs] : ss.edges[xs + 1],
        Xs = Bs ? 2 * fs : 2 * fs - 1;
      xN[0] = Gs[0] + (Ys[0] - Gs[0]) * Xs, xN[1] = Gs[1] + (Ys[1] - Gs[1]) * Xs, xN[2] = Gs[2] + (Ys[2] - Gs[2]) * Xs
    }
    const YN = Math.PI / 4;
    class XN {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new nq, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.Qp = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(ss) {
        const ds = performance.now();
        this.clock.sample(ss.baf2BeltLinesAt, ds), this.queue(ss.baf2BeltLinesAt, ss, 0, null, null, 0), this.applyDue(ds)
      }
      onMoves(ss) {
        const ds = performance.now(),
          xs = ss.baf2BeltMovesAt;
        this.clock.sample(xs, ds);
        for (const [fs, Bs, Gs, Ys] of ss.baf2BeltMoveList) null === Bs ? this.queue(xs - Gs, null, fs, null, null, null !== Ys && void 0 !== Ys ? Ys : 0) : this.queue(xs - Gs, null, fs, Bs, null !== Ys && void 0 !== Ys ? Ys : null, 0);
        this.applyDue(ds)
      }
      start(ss) {
        this.pool = new Mq.c(ss, {
          scale: .3,
          yaw: YN
        }, 64), this.Qp(), window.addEventListener("resize", this.Qp)
      }
      onAfterRender(ss) {
        const {
          pool: ds
        } = this;
        if (!ds) return;
        const xs = performance.now(),
          fs = xs - this.lastRenderAt;
        this.lastRenderAt = xs, fs < 100 && (this.frameMs += .1 * (fs - this.frameMs));
        const Bs = xs + this.frameMs;
        this.applyDue(Bs);
        const Gs = ss.cameraPosition,
          Ys = ds.follow(Gs);
        this.setView(ss, Gs);
        const Xs = this.frame++;
        for (let rs = 0; rs < this.shown.length; rs++) {
          const ss = this.shown[rs],
            xs = jN(this.view, ss.bounds, ss.cellsPerMs),
            fs = ss.culled && 0 !== xs;
          if (ss.culled = 0 === xs, !Ys && !ss.changed && !fs && (0 === xs || (Xs + rs) % xs !== 0)) continue;
          ss.changed = !1, ss.loop && (JN(ss, Bs), (0, Gd.u)(ss.items, ss.length, Bs, ss.cellsPerMs));
          let Gs = ss.length;
          for (let Xs = 0; Xs < ss.items.length; Xs++) {
            const xs = ss.items[Xs],
              fs = (0, Gd.C)(xs.at, Gs, Bs, ss.cellsPerMs);
            if (Gs = fs - Gd.n, BN(ss, fs)) {
              null === xs.kind || xs.hidden || (xs.kind.hide(xs.slot), xs.hidden = !0);
              continue
            }
            let rs = xs.kind;
            if (null === rs) {
              if (rs = ds.kindOf(xs.name), null === rs) continue;
              xs.kind = rs, xs.slot = rs.take(), xs.hidden = !0, xs.drawn = NaN
            } else if (fs === xs.drawn && !xs.hidden && !Ys) continue;
            GN(ss, fs), rs.write(xs.slot, xN[0], xN[1], xN[2]), xs.hidden = !1, xs.drawn = fs
          }
        }
        ds.commit()
      }
      dispose() {
        var ss;
        window.removeEventListener("resize", this.Qp), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (ss = this.pool) || void 0 === ss || ss.dispose(), this.pool = null
      }
      setView(ss, ds) {
        const {
          cameraDir: xs,
          lastDir: fs
        } = this, Bs = ss.cameraDirection;
        for (let qs = 0; qs < 3; qs++) fs[qs] = xs[qs], xs[qs] = Bs[qs];
        const Gs = xs[0] * fs[0] + xs[1] * fs[1] + xs[2] * fs[2],
          Ys = Number.isNaN(Gs) ? 0 : Math.acos(Math.min(1, Math.max(-1, Gs))),
          {
            width: Xs,
            height: rs
          } = this,
          Es = ss.tanHalfFovX;
        ! function(ss, ds, xs, fs, Bs, Gs, Ys) {
          let Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          ss.x = ds[0], ss.y = ds[1], ss.z = ds[2], ss.dx = xs[0], ss.dy = xs[1], ss.dz = xs[2];
          const rs = Math.min(Math.PI, Math.atan(Math.sqrt(fs * fs + Bs * Bs)) + tq + Xs);
          ss.cosHalf = Math.cos(rs), ss.sinHalf = Math.sin(rs), ss.pxPerBlock = Gs / (2 * Bs), ss.frameMs = Ys
        }(this.view, ds, xs, Es, Es * rs / Xs, rs * window.devicePixelRatio, this.frameMs, Ys)
      }
      queue(ss, ds, xs, fs, Bs, Gs) {
        const Ys = Math.max(this.clock.toLocal(ss), this.lastPendingAt);
        this.lastPendingAt = Ys, this.pending.push({
          at: Ys,
          lines: ds,
          line: xs,
          name: fs,
          pos: Bs,
          idx: Gs
        })
      }
      applyDue(ss) {
        const {
          pending: ds
        } = this;
        for (; this.pendingHead < ds.length && ds[this.pendingHead].at <= ss;) {
          const ss = ds[this.pendingHead++];
          if (ss.lines) this.applyLines(ss.lines, ss.at), ss.lines = null;
          else {
            const ds = this.lines.get(ss.line);
            ds && this.applyMove(ds, ss, ss.at)
          }
        }
        this.pendingHead === ds.length ? (ds.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > ds.length && (ds.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(ss, ds) {
        this.clearIsland(ss.baf2BeltIsland);
        for (const xs of ss.baf2BeltLineList) this.lines.set(xs[0], fN(ss.baf2BeltIsland, xs, ds));
        this.shown = [...this.lines.values()]
      }
      applyMove(ss, ds, xs) {
        let {
          name: fs,
          pos: Bs,
          idx: Gs
        } = ds;
        ss.changed = !0, ss.loop && (JN(ss, xs), (0, Gd.u)(ss.items, ss.length, xs, ss.cellsPerMs)), null !== fs && null !== Bs ? (0, Gd.y)(ss.items, ss.length, dN(fs, xs), Bs, xs, ss.cellsPerMs) : null !== fs ? ss.items.push(dN(fs, xs)) : ss.items.length > Gs && this.release((0, Gd.E)(ss.items, ss.length, xs, ss.cellsPerMs, Gs))
      }
      clearIsland(ss) {
        for (const [ds, xs] of this.lines)
          if (xs.island === ss) {
            for (const ss of xs.items) this.release(ss);
            this.lines.delete(ds)
          }
      }
      release(ss) {
        null !== ss.kind && (ss.kind.release(ss.slot), ss.kind = null, ss.slot = -1, ss.hidden = !0, ss.drawn = NaN)
      }
    }
    var rN = xs(39810),
      EN = xs(41793);

    function qN(ss) {
      let {
        depth: ds,
        store: xs,
        t: Bs
      } = ss;
      const Gs = function(ss) {
        const [ds, xs] = (0, fs.useState)(ss.lastPlayerY());
        return (0, TX.e)(Sf, xs), (0, fs.useEffect)((() => {
          xs(ss.lastPlayerY())
        }), [ss]), ds
      }(xs);
      if (null === Gs) return null;
      const [Ys, Xs] = ds, rs = Gs > Ys ? Ys : null !== Xs && Gs < Xs ? Xs : null, Es = {
        y: YJ(Gs),
        target: null === rs ? "" : YJ(rs)
      };
      return (0, EJ.jsx)("span", {
        className: Ef()("Baf2QuestDepth", {
          Reached: null === rs
        }),
        children: Bs(`${AX}${null===rs?"questDepthReached":"questDepth"}`, Es)
      })
    }

    function NN(ss) {
      let {
        also: ds,
        view: xs,
        t: fs
      } = ss;
      return (0, EJ.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, EJ.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, EJ.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, EJ.jsx)("strong", {
            children: fs(`${AX}questAlsoDownHere`)
          }), (0, EJ.jsx)("span", {
            className: "Baf2QuestChips",
            children: ds.map((ss => {
              let [ds, Bs, Gs, Ys] = ss;
              return (0, EJ.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": fs(`${AX}questAlsoItem`, {
                  item: aX(fs, xs.itemNames[ds], ds),
                  have: String(Bs),
                  need: String(Gs)
                }),
                children: [(0, EJ.jsx)(mX, {
                  item: ds
                }), (0, EJ.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${Bs}/${Gs}`
                }), null !== Ys && (0, EJ.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: fs(`${AX}questAlsoDepth`, {
                    y: YJ(Ys)
                  })
                })]
              }, ds)
            }))
          })]
        })]
      })
    }
    var KN = xs(5282);

    function wN(ss) {
      let {
        expanded: ds,
        inventoryOpen: xs,
        children: Bs
      } = ss;
      const Gs = (0, fs.useRef)(null);
      return (0, fs.useEffect)((() => {
        const ss = Gs.current,
          ds = null === ss || void 0 === ss ? void 0 : ss.closest(".RightElements"),
          fs = null === ss || void 0 === ss ? void 0 : ss.firstElementChild;
        if (!ss || !ds || !fs) return;
        return (0, EN.c)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [ds, fs], (() => {
          const Bs = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === Bs.length) return;
          const Gs = Math.max(...Bs.map((ss => ss.getBoundingClientRect().bottom))),
            Ys = ds.getBoundingClientRect(),
            Xs = xs ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Xs) {
            const ds = parseFloat(getComputedStyle(fs).marginLeft) + parseFloat(getComputedStyle(fs).marginRight),
              xs = Ys.right - Xs.getBoundingClientRect().right - 8 - ds;
            ss.style.setProperty("--baf2-quest-room", `${xs}px`), ss.classList.toggle("NoRoom", xs < 150)
          } else ss.style.removeProperty("--baf2-quest-room"), ss.classList.remove("NoRoom");
          const rs = Gs - Ys.top + 8,
            Es = function(ss, ds, xs) {
              const fs = ds.getBoundingClientRect(),
                Bs = ss.getBoundingClientRect(),
                Gs = (0, KN.g)(Bs.left, Bs.right, fs.top + xs);
              if (null !== Gs && Gs < fs.bottom) return Gs - fs.top;
              return fs.height - (parseFloat(getComputedStyle(ds).paddingBottom) || 0)
            }(ss, ds, rs) - 8,
            qs = window.innerHeight / 2 - Ys.top,
            {
              top: Ns,
              maxHeight: Ks
            } = function(ss, ds, xs, fs, Bs) {
              const Gs = Math.min(xs, Math.max(0, ds - ss)),
                Ys = Bs ? ss : Math.max(ss, Math.min(fs - Gs / 2, ds - Gs));
              return {
                top: Ys,
                maxHeight: Math.max(0, ds - Ys)
              }
            }(rs, Es, function(ss) {
              const ds = ss.firstElementChild,
                xs = ds ? ds.scrollHeight - ds.clientHeight : 0;
              return ss.getBoundingClientRect().height + Math.max(0, xs)
            }(fs), qs, (0, rJ.b)());
          ss.style.top = `${Ns}px`, ss.style.maxHeight = `${Ks}px`
        }))
      }), [xs]), (0, EJ.jsx)("div", {
        ref: Gs,
        className: Ef()("Baf2QuestHud", {
          Expanded: ds
        }),
        children: Bs
      })
    }

    function LN(ss) {
      let {
        amount: ds,
        t: xs
      } = ss;
      return (0, EJ.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, EJ.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, EJ.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: xs(`${AX}questStepsDone`, {
            amount: String(ds)
          })
        })]
      })
    }

    function VN(ss) {
      let {
        pulse: ds
      } = ss;
      return 0 === ds ? null : (0, EJ.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, ds)
    }

    function FN(ss) {
      var ds;
      let {
        store: xs
      } = ss;
      const Bs = (0, TX.f)(Rf, xs.get()),
        [Gs, Ys] = (0, fs.useState)(!1),
        {
          t: Xs
        } = (0, wf.I)(),
        rs = (0, rJ.d)(),
        {
          openInGameMenuName: Es,
          openEverythingMenuName: qs
        } = (0, Yf.o)(["openInGameMenuName", "openEverythingMenuName"]),
        Ns = "inventory" === Es && null === qs,
        Ks = null !== Es && !Ns || null !== qs;
      if (! function(ss) {
          return null !== ss.name || null !== ss.side
        }(Bs) || Ks || "off" === Bs.tutorial) return null;
      const ws = Tf(Bs.rows),
        Ls = ws.filter((ss => ss.done)).length,
        Vs = function(ss, ds) {
          const xs = Cf(ss);
          let fs = 0;
          return ss.filter(((ss, Bs) => !!ss.justFinished || !(ss.done || Bs < xs || fs > ds) && (fs++, !0)))
        }(Bs.rows, rs ? 0 : 2),
        Fs = rs ? Vs : function(ss, ds) {
          const xs = ds.filter((ss => !ss.justFinished));
          if (xs.length < 2) return [...ds];
          const fs = ss.indexOf(xs[0]),
            Bs = ss.indexOf(xs[xs.length - 1]),
            Gs = new Set(Tf(ss));
          return ss.filter(((ss, xs) => ds.includes(ss) || ss.done && Gs.has(ss) && xs > fs && xs < Bs))
        }(Bs.rows, Vs),
        is = Gs ? Bs.rows : Fs,
        Os = Gs || rs ? [] : function(ss, ds) {
          const xs = new Array(ds.length + 1).fill(0),
            fs = new Set(Tf(ss));
          let Bs = 0;
          for (const Gs of ss) Bs < ds.length && Gs === ds[Bs] ? Bs++ : Gs.done && fs.has(Gs) && xs[Bs]++;
          return xs
        }(Bs.rows, Fs),
        ps = Gs || Fs.length < Bs.rows.length || null !== Bs.reward,
        us = Uf(Bs),
        gs = us ? Xs(`${AX}questLineComplete`) : Bs.tier ? kX(Xs, Bs.tier) : Xs(`${AX}currentQuest`),
        es = function(ss) {
          var ds, xs;
          if (Uf(ss)) return null;
          const fs = null === (ds = ss.chapters) || void 0 === ds ? void 0 : ds.find((ds => {
            let [xs] = ds;
            return xs === ss.tier
          }));
          if (!fs) return null;
          const Bs = fs[1].filter((ss => !ss[4]));
          if (0 === Bs.length) return null;
          const Gs = null === (xs = ss.name) || void 0 === xs ? void 0 : xs[0],
            Ys = ss => Bs.findIndex((ds => ds[0] === Gs && (!ss || !ds[3]))),
            Xs = Ys(!0),
            rs = Xs >= 0 ? Xs : Ys(!1);
          if (rs >= 0) return [rs + 1, Bs.length];
          const Es = Bs.filter((ss => ss[3])).length;
          return [Math.min(Es + 1, Bs.length), Bs.length]
        }(Bs);
      return (0, EJ.jsx)(rN.h, {
        placement: "topRight",
        children: (0, EJ.jsx)(wN, {
          expanded: Gs,
          inventoryOpen: Ns,
          children: (0, EJ.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: zX,
            children: [null !== Bs.name && (0, EJ.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, EJ.jsx)(VN, {
                pulse: Bs.pulse
              }), (0, EJ.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, EJ.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [gs, es && (0, EJ.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Xs(`${AX}questPlaceLabel`, {
                      n: String(es[0]),
                      total: String(es[1])
                    }),
                    children: Xs(`${AX}questPlace`, {
                      n: String(es[0]),
                      total: String(es[1])
                    })
                  }), Bs.tier && Bs.core && !us && (0, EJ.jsx)(PX, {
                    core: Bs.core,
                    t: Xs
                  })]
                })
              }), (0, EJ.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Xs(`${AX}${Bs.name[0]}`, lX(Bs.name[1]))
              }), (ws.length > 1 || ps) && (0, EJ.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [ws.length > 1 && (0, EJ.jsx)(nX, {
                  rows: ws,
                  t: Xs
                }), ps && (0, EJ.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Gs,
                  onClick: () => {
                    Ys(!Gs)
                  },
                  children: [(0, EJ.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Xs(`${AX}questStepsToggle`, {
                      done: String(Ls),
                      total: String(ws.length)
                    })
                  }), (0, EJ.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Gs ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, EJ.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [is.map(((ss, ds) => {
                  var Gs;
                  const Ys = ss.current && Bs.depth;
                  return (0, EJ.jsxs)(fs.Fragment, {
                    children: [(null !== (Gs = Os[ds]) && void 0 !== Gs ? Gs : 0) > 0 && (0, EJ.jsx)(LN, {
                      amount: Os[ds],
                      t: Xs
                    }), (0, EJ.jsx)(MX, {
                      row: ss,
                      view: Bs,
                      t: Xs,
                      extra: Ys && (0, EJ.jsx)(qN, {
                        depth: Ys,
                        store: xs,
                        t: Xs
                      })
                    })]
                  }, ss.id)
                })), (null !== (ds = Os[is.length]) && void 0 !== ds ? ds : 0) > 0 && (0, EJ.jsx)(LN, {
                  amount: Os[is.length],
                  t: Xs
                }), Bs.also.length > 0 && (0, EJ.jsx)(NN, {
                  also: Bs.also,
                  view: Bs,
                  t: Xs
                })]
              }), Gs && Bs.reward && (0, EJ.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Xs(`${AX}questReward`), (0, EJ.jsx)(mX, {
                  item: Bs.reward
                }), aX(Xs, Bs.itemNames[Bs.reward], Bs.reward)]
              })]
            }), Bs.side && (0, EJ.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Hf(Bs, Date.now()) && (0, EJ.jsx)(VN, {
                pulse: Bs.sideCameUpAt
              }), (0, EJ.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Xs(`${AX}questSide`)
              }), (0, EJ.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Xs(`${AX}${Bs.side.name[0]}`, lX(Bs.side.name[1]))
              }), (0, EJ.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, EJ.jsx)(MX, {
                  row: Bs.side.row,
                  view: Bs,
                  t: Xs
                })
              })]
            })]
          })
        })
      })
    }
    const iN = "baf2ToastView";
    class ON {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = ss, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: ss,
          holdMs: ds
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const ss = this.dropCovered();
          ss && this.show(ss.message, ss.holdMs)
        }), 250));
        const xs = this.dropCovered();
        null !== xs && (xs.holdMs > 0 || "baf2ToastCelebrate" === xs.message.baf2ToastStyle) && "baf2ToastCelebrate" !== ss.baf2ToastStyle && this.show(xs.message, xs.holdMs);
        const fs = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== ss.baf2ToastStyle && fs > 0) return this.pending = {
          message: ss,
          holdMs: ds
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const ss = this.pending;
          this.pending = null, ss && this.present(ss.message, ss.holdMs)
        }), fs));
        this.present(ss, ds)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(ss, ds) {
        this.clearTimers(), this.pending = null;
        const xs = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: ss.baf2ToastText,
          style: ss.baf2ToastStyle,
          swapped: xs,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === ss.baf2ToastStyle ? 1500 : ds), this.EE();
        const fs = Math.min(8e3, Math.max(1e3, ss.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), fs)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.EE(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.EE()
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
      EE() {
        uf.k.EE(iN, this.view, !0)
      }
    }
    var pN = xs(88);
    const uN = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function gN(ss) {
      let {
        store: ds
      } = ss;
      const xs = (0, TX.f)(iN, ds.get()),
        {
          openInGameMenuName: fs,
          openEverythingMenuName: Bs
        } = (0, Yf.o)(["openInGameMenuName", "openEverythingMenuName"]),
        Gs = xs && (0, EJ.jsxs)("div", {
          className: Ef()("Baf2Toast", uN[xs.style], {
            Swapped: xs.swapped,
            Leaving: xs.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === xs.style && (0, EJ.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, EJ.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, EJ.jsx)(Ff.e, {
              text: xs.text
            })
          })]
        }, xs.id);
      return null !== fs && null === Bs ? (0, pN.createPortal)((0, EJ.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Gs
      }), document.body) : (0, EJ.jsx)(rN.h, {
        children: Gs
      })
    }
    const eN = "baf2AreaView";
    class RN {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.er = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.er = null
      }
      arrive(ss, ds) {
        ds && function(ss) {
          return "home" === ss.baf2AreaPlace && void 0 !== ss.baf2AreaNameText
        }(ss) ? this.er = ss : this.show(ss)
      }
      release() {
        const ss = this.er;
        null !== ss && this.show(ss)
      }
      show(ss) {
        this.clearTimer(), this.er = null;
        const ds = void 0 === ss.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: ss,
          ms: ds
        }, this.EE(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.EE()
        }), ds)
      }
      dispose() {
        this.clearTimer(), this.er = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      EE() {
        uf.k.EE(eN, this.view, !0)
      }
    }

    function SN(ss) {
      var ds;
      let {
        store: xs
      } = ss;
      const {
        t: fs
      } = (0, wf.I)(), Bs = (0, TX.f)(eN, xs.get());
      if (!Bs) return null;
      const {
        area: Gs
      } = Bs, Ys = Gs.baf2AreaResetMinutes;
      return (0, EJ.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Gs.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Bs.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, EJ.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Gs.baf2AreaHeading && (0, EJ.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: fs(Gs.baf2AreaHeading)
        }), (0, EJ.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (ds = Gs.baf2AreaNameText) && void 0 !== ds ? ds : fs(Gs.baf2AreaName)
        }), Gs.baf2AreaNote && (0, EJ.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: fs(Gs.baf2AreaNote)
        }), void 0 !== Ys && (0, EJ.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: fs("buildAFactory2Game:areaWildsReset", {
            time: XJ(fs, 60 * Ys)
          })
        })]
      }, Bs.id)
    }
    const bN = "baf2GearGauge";
    class WN {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      hL(ss) {
        var ds;
        if (this.clearLinger(), null === ss.gearPowerKind) return void this.set(null);
        const xs = "jetpack" === ss.gearPowerKind && (fs = ss.gearChargeState, Bs = ss.gearCharge, "flying" === fs || "charging" === fs || "outOfCharge" === fs || "ceiling" === fs || "offPlot" === fs || "noPower" === fs && Bs <= 0);
        var fs, Bs;
        const Gs = !0 === (null === (ds = this.view) || void 0 === ds ? void 0 : ds.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Ys = xs || "jetpack" === ss.gearPowerKind && Gs;
        this.set({
          gauge: ss,
          jetShown: Ys
        }), Ys && !xs && (this.lingerTimer = setTimeout((() => {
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
        this.view = ss, uf.k.EE(bN, ss, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const cN = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function HN(ss) {
      let {
        store: ds
      } = ss;
      const xs = (0, TX.f)(bN, ds.get());
      return xs ? "jetpack" === xs.gauge.gearPowerKind ? (0, EJ.jsx)(vN, {
        view: xs
      }) : (0, EJ.jsx)(UN, {
        gauge: xs.gauge
      }) : null
    }

    function vN(ss) {
      let {
        view: ds
      } = ss;
      const {
        t: xs
      } = (0, wf.I)(), {
        gauge: fs
      } = ds, Bs = fs.gearChargeMax > 0 ? Math.max(0, Math.min(1, fs.gearCharge / fs.gearChargeMax)) : 0, Gs = cN[fs.gearChargeState], Ys = Gs ? xs(Gs) : null;
      return (0, EJ.jsxs)("div", {
        className: Ef()("Baf2JetArc", {
          Shown: ds.jetShown,
          Low: Bs < .2,
          Warm: Bs >= .2 && Bs < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - Bs)
        },
        "aria-hidden": !ds.jetShown,
        children: [(0, EJ.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, EJ.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: TN,
            pathLength: 100
          }), (0, EJ.jsx)("path", {
            className: "Baf2JetArcFill",
            d: TN,
            pathLength: 100
          })]
        }), (0, EJ.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * Bs), "%"]
        }), Ys && (0, EJ.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Ys
        })]
      })
    }

    function UN(ss) {
      let {
        gauge: ds
      } = ss;
      const {
        t: xs
      } = (0, wf.I)(), fs = function(ss, ds) {
        switch (ds.gearPowerKind) {
          case "skyPack":
            return ss("buildAFactory2Game:gearSkyPack", {
              charge: ds.gearCharge,
              max: ds.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return ss("buildAFactory2Game:gearIslandDraw", {
              power: Bj(ds.gearIslandPower),
              cost: Bj(ds.gearCostPerUse)
            });
          case "barrier":
            return ss("buildAFactory2Game:gearBarrier", {
              shield: Math.round(ds.gearCharge),
              max: ds.gearChargeMax,
              power: Bj(ds.gearIslandPower)
            });
          default:
            return null
        }
      }(xs, ds);
      return null === fs ? null : (0, EJ.jsx)(rN.h, {
        children: (0, EJ.jsx)("div", {
          className: Ef()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === ds.gearChargeState || "outOfCharge" === ds.gearChargeState
          }),
          role: "status",
          children: fs
        })
      })
    }
    const TN = (() => {
      const ss = ss => {
        const ds = ss * Math.PI / 180;
        return `${(40*Math.cos(ds)).toFixed(2)} ${(40*Math.sin(ds)).toFixed(2)}`
      };
      return `M ${ss(160)} A 40 40 0 1 1 ${ss(380)}`
    })();
    class yN {
      constructor(ss) {
        this.onElement = ss, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      hL(ss) {
        let ds = ss.baf2LabelsReset || ss.baf2LabelsIsland !== this.island;
        ds && (this.labels.clear(), this.island = ss.baf2LabelsIsland);
        for (const [xs, fs, Bs, Gs, Ys] of ss.baf2LabelsList) {
          const ss = `${xs},${fs},${Bs}`,
            Xs = this.labels.get(ss);
          null === Gs ? ds = this.labels.delete(ss) || ds : Xs && Xs.item === Gs && (Xs.count === Ys || Xs.count >= 0 && Ys >= 0) ? Xs.count !== Ys && (Xs.count = Ys, this.writeCount(ss, Ys)) : (this.labels.set(ss, {
            key: ss,
            pos: [xs, fs, Bs],
            item: Gs,
            count: Ys
          }), this.writeCount(ss, Ys), ds = !0)
        }
        if (this.changes++, ds) {
          this.snapshot = [...this.labels.values()];
          for (const ss of this.listeners) ss()
        }
      }
      bindCount(ss) {
        const ds = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${ss}`;
        let xs = this.countRefs.get(ds);
        return xs || (xs = xs => {
          var fs, Bs;
          xs ? (this.countElements.set(ds, xs), this.writeCount(ss, null !== (fs = null === (Bs = this.labels.get(ss)) || void 0 === Bs ? void 0 : Bs.count) && void 0 !== fs ? fs : -1)) : (this.countElements.delete(ds), this.countRefs.delete(ds))
        }, this.countRefs.set(ds, xs)), xs
      }
      setCountWords(ss) {
        this.countWords = ss;
        for (const [ds, xs] of this.labels) this.writePart(`words|${ds}`, ss(xs.count), xs.count)
      }
      writeCount(ss, ds) {
        this.writePart(`bare|${ss}`, GJ(ds), ds), this.countElements.has(`words|${ss}`) && this.writePart(`words|${ss}`, this.countWords(ds), ds)
      }
      writePart(ss, ds, xs) {
        const fs = this.countElements.get(ss);
        if (!fs || xs < 0) return;
        const Bs = fs.firstChild;
        Bs && 3 === Bs.nodeType && !Bs.nextSibling ? Bs.nodeValue !== ds && (Bs.nodeValue = ds) : fs.textContent !== ds && (fs.textContent = ds)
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
        let ds = this.refs.get(ss);
        return ds || (ds = ds => {
          const xs = this.elements.get(ss);
          var fs, Bs;
          xs && (null === (fs = this.onElement) || void 0 === fs || fs.call(this, xs, !1));
          ds ? (this.elements.set(ss, ds), null === (Bs = this.onElement) || void 0 === Bs || Bs.call(this, ds, !0)) : (this.elements.delete(ss), this.refs.delete(ss))
        }, this.refs.set(ss, ds)), ds
      }
      onAfterRender(ss, ds, xs, fs) {
        for (const Bs of this.snapshot) {
          const Gs = this.elements.get(Bs.key);
          if (!Gs) continue;
          if (fs(Bs.key)) {
            (0, Zq.g)(Gs, !0);
            continue
          }
          const Ys = (0, oq.c)(Gs, ss, ds, Bs.pos, 1.1, 24);
          Ys && xs.add(Ys, Gs, 0, !1)
        }
      }
    }
    const ZN = (0, fs.memo)((function(ss) {
        let {
          item: ds
        } = ss;
        return (0, EJ.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, EJ.jsx)(Vf.d, {
            itemName: ds,
            amount: 0
          })
        })
      })),
      CN = (0, fs.memo)((function(ss) {
        let {
          label: ds,
          bindRef: xs,
          countRef: fs,
          wordsRef: Bs
        } = ss;
        return (0, EJ.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: xs,
          hidden: !0,
          children: [(0, EJ.jsx)(ZN, {
            item: ds.item
          }), ds.count >= 0 && (0, EJ.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, EJ.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: Bs
            }), (0, EJ.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: fs
            })]
          })]
        })
      })),
      AN = (0, fs.memo)((function(ss) {
        let {
          store: ds
        } = ss;
        const {
          t: xs
        } = (0, wf.I)(), [Bs, Gs] = (0, fs.useState)((() => ds.list()));
        return (0, fs.useEffect)((() => (Gs(ds.list()), ds.subscribe((() => {
          Gs(ds.list())
        })))), [ds]), (0, fs.useEffect)((() => {
          ds.setCountWords((ss => xs("buildAFactory2Game:labelSiloCount", {
            count: GJ(ss)
          })))
        }), [ds, xs]), (0, EJ.jsx)("div", {
          className: "Baf2IslandLabels",
          children: Bs.map((ss => -2 === ss.count ? null : (0, EJ.jsx)(CN, {
            label: ss,
            bindRef: ds.bind(ss.key),
            countRef: ds.bindCount(ss.key),
            wordsRef: ds.bindCount(ss.key, "words")
          }, ss.key)))
        })
      })),
      zN = {
        read: () => !0,
        write: () => {}
      };

    function aN(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }

    function lN(ss) {
      let [ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks] = ss;
      const ws = void 0 === Ns || void 0 === Ks ? function(ss) {
        return [Math.floor((ss - 1) / 2), 0]
      }(Gs) : [Ns, Ks];
      return {
        kind: 0 === rs ? "reactor" : "battery",
        box: yd([ds, xs, fs], Bs, Gs, Ys, Xs, ws),
        formed: 1 === Es,
        level: qs
      }
    }
    class oN {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zN;
        this.guideSetting = ss, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = ss.read()
      }
      hL(ss) {
        var ds;
        const xs = new Map;
        for (const fs of ss.baf2RxPlanList) {
          const ss = lN(fs);
          xs.set(aN(ss.box.ctrl), ss)
        }
        this.plans = xs, this.layouts = new Map((null !== (ds = ss.baf2RxLayouts) && void 0 !== ds ? ds : []).map((ss => {
          let [ds, xs, fs, Bs] = ss;
          return [aN([ds, xs, fs]), Bs]
        }))), this.predicted.clear(), ss.baf2RxFormedAt && (this.formed = {
          ctrl: ss.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const fs of [...this.startersOff]) {
          const ss = xs.get(fs);
          ss && !ss.formed || this.startersOff.delete(fs)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((ss => this.planByKey(ss)))
      }
      planAt(ss) {
        return this.planByKey(aN(ss))
      }
      predictSize(ss, ds) {
        this.predicted.set(aN(ss), ds), this.changed()
      }
      unpredict(ss) {
        this.predicted.delete(aN(ss)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(ss) {
        var ds;
        const xs = aN(ss);
        return this.predicted.has(xs) ? null : null !== (ds = this.layouts.get(xs)) && void 0 !== ds ? ds : null
      }
      showsStarter(ss) {
        return !this.startersOff.has(aN(ss))
      }
      setStarter(ss, ds) {
        const xs = aN(ss);
        ds ? this.startersOff.delete(xs) : this.startersOff.add(xs), this.changed()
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
        const ds = this.plans.get(ss);
        if (!ds) return null;
        const xs = this.predicted.get(ss);
        return xs ? {
          ...ds,
          box: Cd(ds.box, ds.kind, xs[0], xs[1], xs[2])
        } : ds
      }
      changed() {
        this.version++;
        for (const ss of this.listeners) ss()
      }
    }
    var mN = xs(856),
      IN = xs(41798);

    function QN(ss, ds) {
      const xs = ss.w - 2,
        fs = ss.d - 2;
      return 1 === function(ss, ds, xs, fs) {
        const [Bs, Gs, Ys] = ss;
        if (Number(Bs <= 2) + Number(Gs <= 2) + Number(Ys <= 2) >= 2) return function(ss, ds, xs) {
          return (ss + ds + xs) % 2 === 0 ? 1 : 3
        }(ds, xs, fs);
        const [Xs, rs] = Bs >= Gs && Bs >= Ys ? [xs, fs] : Gs >= Ys ? [ds, fs] : [ds, xs];
        return Xs % 2 === 0 && rs % 2 === 0 ? 1 : 3
      }([xs, ss.h - 2, fs], ds % xs, Math.floor(ds / (xs * fs)), Math.floor(ds / xs) % fs) ? "rod" : "channel"
    }

    function kN(ss, ds, xs) {
      if ("reactor" !== ss.kind || ss.formed || !ds) return !1;
      const fs = ld(ss.box);
      for (let Bs = 0; Bs < fs; Bs++) {
        const ss = xs(Bs);
        if (null !== ss && ud(ss)) return !1
      }
      return !0
    }

    function PN(ss, ds, xs, fs, Bs) {
      var Gs;
      let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Xs = Pd(ss.box, ds),
        rs = hd(ss.kind, Xs, xs);
      if ("wrong" === rs || "blocked" === rs) return "wrong";
      if (!Bs) return null;
      if ("inside" === Xs && "reactor" === ss.kind && "Air" === gd(xs)) {
        if (null !== Ys) {
          var Es;
          const xs = vE[UE(Ys, nd(ss.box, ds))];
          return xs && null !== (Es = BY(xs)) && void 0 !== Es ? Es : null
        }
        if (fs) return QN(ss.box, nd(ss.box, ds))
      }
      if ("missing" !== rs) return null;
      const qs = Dd(ss.kind, Xs);
      return null === qs ? null : null !== (Gs = BY(qs)) && void 0 !== Gs ? Gs : null
    }
    const nN = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function MN(ss, ds, xs) {
      const fs = xs => {
        const fs = ds(Qd(ss.box, xs));
        return null !== fs && function(ss, ds) {
          return "reactor" !== ss.kind || ds !== md(ss.box) && "inside" !== Pd(ss.box, ds)
        }(ss, xs) && "ok" !== hd(ss.kind, Pd(ss.box, xs), fs)
      };
      if (xs) {
        const Gs = kd(ss.box, [Math.floor(xs[0]), Math.floor(xs[1]), Math.floor(xs[2])]);
        if (Gs >= 0 && (fs(Gs) || (Bs = Gs, "reactor" === ss.kind && "inside" === Pd(ss.box, Bs) && "Air" === ds(Qd(ss.box, Bs))))) return Gs
      }
      var Bs;
      const Gs = ld(ss.box);
      for (let Ys = 0; Ys < Gs; Ys++)
        if (fs(Ys)) return Ys;
      return -1
    }

    function tN(ss, ds) {
      return Math.floor(ds / (ss.w * ss.d))
    }

    function hN(ss, ds, xs) {
      return xs >= 0 && tN(ss, ds) > tN(ss, xs)
    }

    function DN(ss, ds) {
      return ds >= 0 && ss.h >= 3 && tN(ss, ds) === ss.h - 1
    }

    function sK(ss) {
      const ds = gd(ss);
      return ds === rd || "Collider" === ds || "Laser" === ds || ds.startsWith("_Collider ")
    }

    function jK(ss, ds, xs, fs) {
      if (fs(ss)) return null;
      if (!nN.every((ds => {
          let [fs, Bs, Gs] = ds;
          const Ys = xs([ss[0] + fs, ss[1] + Bs, ss[2] + Gs]);
          return null !== Ys && !Hd("reactor", Ys) && "reactor" !== ed(Ys)
        }))) return null;
      const Bs = vd("reactor").min,
        Gs = yd([ss[0], ss[1], ss[2]], function(ss, ds) {
          const xs = ds[0] - (ss[0] + .5),
            fs = ds[2] - (ss[2] + .5);
          return Math.abs(xs) >= Math.abs(fs) ? xs >= 0 ? 2 : 4 : fs >= 0 ? 1 : 3
        }(ss, ds), Bs, Bs, Bs, Zd("reactor", Bs)),
        Ys = md(Gs);
      let Xs = !0;
      for (let rs = 0; rs < ld(Gs) && Xs; rs++) {
        if (rs === Ys) continue;
        const ss = Qd(Gs, rs),
          ds = xs(ss);
        Xs = !fs(ss) && (null === ds || !sK(ds))
      }
      return {
        box: Gs,
        fits: Xs
      }
    }
    const dK = JY,
      xK = "baf2Goal",
      fK = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      JK = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      BK = .4;

    function GK(ss, ds) {
      let [xs, fs, Bs] = ss;
      const Gs = (0, IN.q)([xs - .02, fs - .02, Bs - .02], [xs + 1.02, fs + 1.02, Bs + 1.02], .07);
      return ds && (Gs.push([
        [xs + .5, fs + 1 + .7, Bs + .5],
        [.08, 1.4, .08]
      ]), Gs.push([
        [xs + .5, fs + 1 + 1.4 + .2, Bs + .5],
        [BK, BK, BK]
      ])), Gs
    }

    function YK(ss, ds) {
      let [xs, fs, Bs] = ds;
      return ss.isBlockInLoadedChunk(xs, fs, Bs) ? ss.blockIdToBlockName(ss.getBlockId(xs, fs, Bs)) : null
    }
    let XK = null;
    const rK = new Set;
    let EK = null;

    function qK(ss) {
      XK = ss;
      for (const ds of rK) ds(ss)
    }
    class NK {
      constructor(ss) {
        var ds;
        this.plans = ss, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (ds = ss => {
          var ds, xs;
          this.setGoal(null !== (ds = null === ss || void 0 === ss ? void 0 : ss.goal) && void 0 !== ds ? ds : null, null !== (xs = null === ss || void 0 === ss ? void 0 : ss.startsBattery) && void 0 !== xs && xs)
        }, EK ??= [uf.k.subscribe("setDirectionArrow", (ss => {
          let {
            id: ds,
            position: xs,
            text: fs
          } = ss;
          ds === xK && qK({
            goal: [Math.floor(xs[0]), Math.floor(xs[1]), Math.floor(xs[2])],
            startsBattery: JSON.stringify(null !== fs && void 0 !== fs ? fs : null).includes("arrowStartBattery")
          })
        })), uf.k.subscribe("clearDirectionArrow", (ss => {
          let {
            id: ds
          } = ss;
          null !== ds && ds !== xK || qK(null)
        }))], rK.add(ds), ds(XK), () => {
          rK.delete(ds)
        })
      }
      onAfterRender(ss, ds) {
        const xs = performance.now();
        if (this.cues.length > 0) {
          const ds = .55 + .45 * Math.sin(xs / 1100 * Math.PI * 2);
          for (const xs of this.cues) ss.setGameMesh(xs, {
            visibility: ds
          })
        }
        if (xs - this.lastCheckMs < 150) return;
        this.lastCheckMs = xs;
        const fs = this.plans.all().filter((ss => {
            const [xs, fs, Bs] = ss.box.ctrl;
            return (!ss.formed || null !== this.plans.layoutOf(ss.box.ctrl)) && (xs - ds[0]) ** 2 + (fs - ds[1]) ** 2 + (Bs - ds[2]) ** 2 <= 2304
          })),
          Bs = function(ss, ds) {
            const xs = mN.e.SE,
              fs = new Map;
            for (const Gs of ds) {
              const ds = Qd(Gs.box, 0),
                Ys = Qd(Gs.box, ld(Gs.box) - 1),
                Xs = [Math.min(ds[0], Ys[0]), Math.min(ds[1], Ys[1]), Math.min(ds[2], Ys[2])].map((ss => Math.floor(ss / xs))),
                rs = [Math.max(ds[0], Ys[0]), Math.max(ds[1], Ys[1]), Math.max(ds[2], Ys[2])].map((ss => Math.floor(ss / xs)));
              for (let xs = Xs[0]; xs <= rs[0]; xs++)
                for (let ds = Xs[1]; ds <= rs[1]; ds++)
                  for (let Gs = Xs[2]; Gs <= rs[2]; Gs++) {
                    var Bs;
                    fs.set(`${xs},${ds},${Gs}`, null !== (Bs = ss.getChunkVersion(xs, ds, Gs)) && void 0 !== Bs ? Bs : -1)
                  }
            }
            return fs
          }(ss, fs);
        this.plans.getVersion() === this.storeVersion && (function(ss, ds) {
          if (ss.size !== ds.size) return !1;
          for (const [xs, fs] of ss)
            if (ds.get(xs) !== fs) return !1;
          return !0
        }(Bs, this.chunkVersions) || xs - this.lastRescanMs < 600) || (this.lastRescanMs = xs, this.storeVersion = this.plans.getVersion(), this.chunkVersions = Bs, this.redraw(ss, fs))
      }
      dispose(ss) {
        this.unwatch(), XK = null, this.clearMeshes(ss), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(ss, ds) {
        var xs;
        (null === ss || void 0 === ss ? void 0 : ss.join()) === (null === (xs = this.goal) || void 0 === xs ? void 0 : xs.join()) && ds === this.startsBattery || (this.goal = ss, this.startsBattery = ds, this.storeVersion = -1)
      }
      redraw(ss, ds) {
        const xs = ds => YK(ss, ds),
          fs = new Map,
          Bs = [],
          Gs = this.plans.guideOn();
        for (const Es of ds) {
          const ss = Gs && kN(Es, this.plans.showsStarter(Es.box.ctrl), (ss => xs(Qd(Es.box, ss)))),
            ds = "reactor" === Es.kind ? this.plans.layoutOf(Es.box.ctrl) : null,
            Ys = Gs && !Es.formed ? MN(Es, xs, this.goal) : -1;
          Ys >= 0 && Bs.push([Qd(Es.box, Ys), DN(Es.box, Ys)]);
          const Xs = ld(Es.box);
          for (let Bs = 0; Bs < Xs; Bs++) {
            const Xs = Qd(Es.box, Bs),
              rs = xs(Xs),
              qs = null === rs ? null : PN(Es, Bs, rs, ss, Gs, ds);
            if (null !== qs) {
              const ss = "wrong" !== qs && hN(Es.box, Bs, Ys),
                ds = ss ? `${qs}Dim` : qs;
              let xs = fs.get(ds);
              xs || (xs = {
                draw: {
                  ghost: qs,
                  dim: ss
                },
                list: []
              }, fs.set(ds, xs)), xs.list.push(Xs)
            }
          }
        }
        if (Gs && this.startsBattery && this.goal) {
          const [ss, ds, Bs] = this.goal, Gs = [];
          for (const [fs, Ys, Xs] of fK) {
            const rs = [ss + fs, ds + Ys, Bs + Xs];
            "Air" === xs(rs) && Gs.push(rs)
          }
          if (Gs.length > 0) {
            var Ys;
            const ss = null !== (Ys = fs.get("cell")) && void 0 !== Ys ? Ys : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            ss.list.push(...Gs), fs.set("cell", ss)
          }
        }
        const Xs = [...fs.keys()].sort(),
          rs = [...Xs.map((ss => `${ss}:${fs.get(ss).list.join(";")}`)), `cue:${Bs.join(";")}`].join("|");
        if (rs !== this.shownKey) {
          this.shownKey = rs, this.clearMeshes(ss);
          for (const ds of Xs) {
            const {
              draw: xs,
              list: Bs
            } = fs.get(ds);
            this.meshes.push(this.build(ss, xs, Bs))
          }
          for (const [ds, xs] of Bs) this.cues.push((0, IN.n)(ss, GK(ds, xs), JK))
        }
      }
      build(ss, ds, xs) {
        let {
          ghost: fs,
          dim: Bs
        } = ds;
        const {
          size: Gs,
          colour: Ys,
          alpha: Xs
        } = dK[fs], rs = xs[0], Es = [], qs = [];
        for (const [Ns, Ks, ws] of xs)(0, IN.h)(Es, qs, [Ns - rs[0] + .5, Ks - rs[1] + .5, ws - rs[2] + .5], [Gs, Gs, Gs]);
        return ss.createGameMesh({
          positions: Es,
          indices: qs
        }, {
          rgb: Ys,
          alpha: Xs * (Bs ? .3 : 1)
        }, rs)
      }
      clearMeshes(ss) {
        for (const ds of [...this.meshes, ...this.cues]) ss.disposeGameMesh(ds);
        this.meshes = [], this.cues = []
      }
    }
    const KK = [.56, .83, 1],
      wK = [1, .3, .25];
    class LK {
      constructor(ss) {
        this.plans = ss, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ss, ds, xs) {
        var fs;
        const Bs = performance.now();
        if (Bs - this.lastCheckMs < 150) return;
        this.lastCheckMs = Bs;
        const Gs = ds => YK(ss, ds),
          Ys = null === (fs = ss.dBs(ds)) || void 0 === fs ? void 0 : fs.name,
          Xs = Ys && "Reactor Frame" === gd(Ys) ? ss.getTargetedBlock() : null,
          rs = Xs ? [Xs.OL[0], Xs.OL[1], Xs.OL[2]] : null,
          Es = null !== rs && "Air" === Gs(rs) && rs.every(((ss, ds) => Math.abs(ss + .5 - xs[ds]) <= 8)) ? jK(rs, xs, Gs, (ss => this.inPlan(ss))) : null,
          qs = Es ? `${Es.box.ctrl.join()}|${Es.box.rot}|${Es.fits}` : "";
        qs !== this.shownKey && this.show(ss, qs, Es)
      }
      dispose(ss) {
        this.clear(ss), this.shownKey = ""
      }
      inPlan(ss) {
        return this.plans.all().some((ds => kd(ds.box, ss) >= 0))
      }
      show(ss, ds, xs) {
        if (this.clear(ss), this.shownKey = ds, !xs) return;
        const {
          box: fs,
          fits: Bs
        } = xs, Gs = Bs ? KK : wK, {
          lo: Ys,
          hi: Xs
        } = qY(fs);
        this.meshes.push((0, IN.n)(ss, (0, IN.q)(Ys, Xs, .05), {
          rgb: Gs,
          alpha: 1
        }));
        const rs = [],
          Es = Qd(fs, 0)[1];
        for (let qs = 0; qs < fs.w * fs.d; qs++) {
          const [ss, , ds] = Qd(fs, qs);
          rs.push([
            [ss + .5, Es + .02 + .01, ds + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, IN.n)(ss, rs, {
          rgb: Gs,
          alpha: .25
        }))
      }
      clear(ss) {
        for (const ds of this.meshes) ss.disposeGameMesh(ds);
        this.meshes = []
      }
    }
    const VK = "buildAFactory2Game:";

    function FK(ss, ds, xs) {
      const fs = ss => {
          const [xs, fs, Bs] = ss.box.ctrl;
          return xs === ds[0] && fs === ds[1] && Bs === ds[2]
        },
        Bs = ss.find((ss => fs(ss) || kd(ss.box, ds) >= 0));
      if (!Bs) return null;
      const Gs = function(ss, ds, xs) {
        const {
          w: fs,
          h: Bs,
          d: Gs
        } = ss.box, Ys = "reactor" === ss.kind ? `${VK}rxTitle` : `${VK}batTitle`;
        if (ss.formed) return {
          key: `${VK}lookPlanFormed`,
          kindKey: Ys,
          w: fs,
          h: Bs,
          d: Gs,
          count: 0
        };
        let Xs = 0,
          rs = 0;
        for (let qs = 0; qs < ld(ss.box); qs++) {
          const ds = xs(Qd(ss.box, qs)),
            fs = null === ds ? "ok" : hd(ss.kind, Pd(ss.box, qs), ds);
          Xs += "missing" === fs ? 1 : 0, rs += "wrong" === fs || "blocked" === fs ? 1 : 0
        }
        const Es = function(ss, ds, xs) {
          if (ds < 0 || null === xs) return;
          const fs = Pd(ss.box, ds),
            Bs = hd(ss.kind, fs, xs);
          return "blocked" === Bs ? `${VK}lookWhy_blocked` : "wrong" === Bs ? "ctrl" === fs ? `${VK}lookWhy_ctrl` : `${VK}lookWhy_reactor_${fs}` : void 0
        }(ss, kd(ss.box, ds), xs([ds[0], ds[1], ds[2]]));
        if (Xs > 0) return {
          key: `${VK}lookPlanToBuild`,
          kindKey: Ys,
          w: fs,
          h: Bs,
          d: Gs,
          count: Xs,
          why: Es
        };
        if (rs > 0) return {
          key: `${VK}lookPlanTakeOut`,
          kindKey: Ys,
          w: fs,
          h: Bs,
          d: Gs,
          count: rs,
          why: Es
        };
        return {
          key: "reactor" === ss.kind ? `${VK}lookPlanNoRods` : `${VK}lookPlanDone`,
          kindKey: Ys,
          w: fs,
          h: Bs,
          d: Gs,
          count: 0
        }
      }(Bs, ds, xs);
      return "reactor" === Bs.kind && fs(Bs) ? {
        ...Gs,
        ctrl: !0
      } : Gs
    }

    function iK(ss, ds) {
      return ss === ds || null !== ss && null !== ds && ss.key === ds.key && ss.kindKey === ds.kindKey && ss.w === ds.w && ss.h === ds.h && ss.d === ds.d && ss.count === ds.count && ss.why === ds.why && ss.ctrl === ds.ctrl
    }

    function OK() {
      return performance.now()
    }
    class pK {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OK;
        this.now = ss, this.sentAt = void 0, this.sentAt = ss()
      }
      answered() {
        return this.age() > ef.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class uK {
      constructor() {
        this.echoes = []
      }
      add(ss) {
        this.echoes = this.echoes.filter((ss => !ss.answered())), this.echoes.push(ss)
      }
      answered() {
        var ss, ds;
        return null === (ss = null === (ds = this.echoes.at(-1)) || void 0 === ds ? void 0 : ds.answered()) || void 0 === ss || ss
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((ss => ss.answered()))
      }
      age() {
        var ss, ds;
        return null !== (ss = null === (ds = this.echoes.at(-1)) || void 0 === ds ? void 0 : ds.age()) && void 0 !== ss ? ss : null
      }
      clear() {
        this.echoes = []
      }
    }
    class gK {
      constructor(ss) {
        this.send = ss, this.value = null, this.sent = null, this.echoes = new uK, this.down = !1, this.timer = null
      }
      shown(ss) {
        return null === this.value ? ss : this.down || this.value !== this.sent ? this.value : ss === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), ss) : this.value
      }
      pendingFor(ss) {
        return null !== this.value && this.value === this.sent && ss !== this.value ? this.echoes.age() : null
      }
      assume(ss, ds) {
        this.disarm(), this.down = !1, this.value = ss, this.sent = ss, this.echoes.clear(), this.echoes.add(ds)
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
    class eK {
      constructor() {
        this.pending = new Map
      }
      set(ss, ds, xs) {
        var fs;
        const Bs = null !== (fs = this.pending.get(ss)) && void 0 !== fs ? fs : {
          on: ds,
          echoes: new uK
        };
        Bs.on = ds, Bs.echoes.add(xs), this.pending.set(ss, Bs)
      }
      shown(ss) {
        let ds = ss;
        for (const [xs, {
            on: fs,
            echoes: Bs
          }] of this.pending) 0 !== (ss & xs) === fs && Bs.agreeCounts() || Bs.answered() ? this.pending.delete(xs) : ds = fs ? ds | xs : ds & ~xs;
        return ds
      }
      pendingMask() {
        let ss = 0;
        for (const ds of this.pending.keys()) ss |= ds;
        return ss
      }
      pendingFor(ss) {
        let ds = null;
        for (const [fs, {
            on: Bs,
            echoes: Gs
          }] of this.pending) {
          if (void 0 !== ss && 0 !== (ss & fs) === Bs) continue;
          const Ys = Gs.age();
          var xs;
          if (null !== Ys) ds = Math.max(null !== (xs = ds) && void 0 !== xs ? xs : 0, Ys)
        }
        return ds
      }
      clear() {
        this.pending.clear()
      }
    }
    class RK {
      constructor() {
        this.dims = null, this.echoes = new uK, this.unmet = null
      }
      shown(ss) {
        var ds;
        return this.dims && (SK(this.dims, ss) && this.echoes.agreeCounts() || this.echoes.answered()) && (SK(this.dims, ss) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (ds = this.dims) && void 0 !== ds ? ds : ss
      }
      takeUnmet() {
        const ss = this.unmet;
        return this.unmet = null, ss
      }
      set(ss, ds) {
        this.dims = ss, this.echoes.add(ds)
      }
      pendingFor(ss) {
        return null === this.dims || ss && SK(this.dims, ss) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function SK(ss, ds) {
      return ss[0] === ds[0] && ss[1] === ds[1] && ss[2] === ds[2]
    }
    class bK {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OK;
        this.now = ss, this.taps = new Map
      }
      tap(ss, ds, xs) {
        return !this.busy(ss) && (this.taps.set(ss, {
          at: this.now(),
          done: ds
        }), xs(), !0)
      }
      settle(ss) {
        for (const [ds, xs] of [...this.taps]) xs.done(ss) && this.taps.delete(ds)
      }
      busy(ss) {
        const ds = this.taps.get(ss);
        return !!ds && (!(this.now() - ds.at >= ef.b) || (this.taps.delete(ss), !1))
      }
      busyIds() {
        const ss = new Set;
        for (const ds of [...this.taps.keys()]) this.busy(ds) && ss.add(ds);
        return ss
      }
      clear() {
        this.taps.clear()
      }
    }

    function WK() {
      return performance.now()
    }

    function cK(ss) {
      const ds = ss.baf2RxNeed.map((ss => {
        let [ds, xs] = ss;
        return [ds, xs]
      }));
      return JSON.stringify([ss.baf2RxFormed, ds, ss.baf2RxBad, ss.baf2RxCells])
    }

    function HK(ss, ds) {
      const xs = 0 !== (ds & ys),
        fs = 0 !== (ss.baf2RxFlags & ys);
      return !xs || fs || "running" !== ss.baf2RxState && "idle" !== ss.baf2RxState ? !xs && fs && "scram" === ss.baf2RxState && ss.baf2RxFuel > 0 ? "idle" : ss.baf2RxState : "scram"
    }

    function vK(ss) {
      return JSON.stringify([ss.baf2BatFormed, ss.baf2BatNeed, ss.baf2BatBad])
    }

    function UK(ss) {
      return ss.join(",")
    }
    class TK {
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
    class yK {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(ss, ds) {
        this.lastAt = ss, this.lastUntil = ss + ds
      }
      answered(ss) {
        return this.lastAt >= ss || ss < this.lastUntil
      }
    }
    class ZK {
      constructor(ss, ds) {
        this.send = ss, this.now = ds, this.hold = new RK, this.picked = null, this.notTaken = null
      }
      shown(ss) {
        const ds = this.hold.shown(ss);
        if (this.hold.takeUnmet() && this.picked) {
          var xs;
          const {
            plans: ds,
            ctrl: fs,
            at: Bs
          } = this.picked;
          this.picked = null, ds.unpredict(fs), null === (xs = this.notTaken) || void 0 === xs || xs.call(this, ss, Bs)
        }
        return ds
      }
      pendingFor(ss) {
        return this.hold.pendingFor(ss)
      }
      RN(ss, ds, xs) {
        ss.predictSize(ds, xs), this.picked = {
          plans: ss,
          ctrl: ds,
          at: this.now()
        }, this.send(Ts(ds, "plan", ...xs)), this.hold.set(xs, new pK(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class CK {
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WK;
        this.plans = ss, this.readInterior = ds, this.sendRequest = xs, this.now = fs, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new eK, this.throttle = void 0, this.oneShots = void 0, this.listeners = new TK, this.redraw = null, this.size = new ZK(xs, fs), this.oneShots = new bK(fs), this.throttle = new gK((ss => this.sendEchoed("throttle", ss)))
      }
      set(ss) {
        !ss.baf2RxOpen && this.raw && UK(this.raw.baf2RxAt) === UK(ss.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(ss), this.EE(ss)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ss) {
        this.size.notTaken = ss
      }
      resize(ss) {
        this.raw && (this.size.RN(this.plans, this.raw.baf2RxAt, ss), this.EE(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const ss = this.raw.baf2RxAt;
        this.plans.setStarter(ss, !this.plans.showsStarter(ss)), this.EE(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.EE(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.EE(this.raw)
      }
      send(ss) {
        if (this.raw) {
          for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
          this.sendRequest(Ts(this.raw.baf2RxAt, ss, ...xs))
        }
      }
      tap(ss, ds) {
        this.raw && this.oneShots.tap(ss, function(ss, ds) {
          if ("start" === ss) return ss => 0 === (ss.baf2RxFlags & ys);
          if ("odConfirm" === ss) return ss => 0 !== (ss.baf2RxFlags & Zs);
          const xs = cK(ds);
          return ss => cK(ss) !== xs
        }(ss, this.raw), ds) && ("start" === ss && (this.startedAt = this.now()), this.EE(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(ys, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(ss, ds) {
        if (!this.raw) return;
        const xs = ss === ys ? this.sendEchoed(ds ? "scram" : "start") : this.sendEchoed("od", ds ? 1 : 0);
        this.flags.set(ss, ds, xs), ds && ss === ys && this.throttle.assume(0, xs), this.EE(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(ss) {
        this.throttle.drag(ss), this.raw && this.EE(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.EE(this.raw)
      }
      subscribe(ss) {
        return this.listeners.subscribe(ss)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(ss) {
        for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
        return this.sendRequest(Ts(this.raw.baf2RxAt, ss, ...xs)), new pK(this.now)
      }
      EE(ss) {
        var ds;
        this.raw = ss;
        const xs = this.flags.shown(ss.baf2RxFlags),
          fs = {
            ...ss,
            baf2RxFlags: xs,
            baf2RxTarget: this.throttle.shown(ss.baf2RxTarget),
            baf2RxState: HK(ss, xs)
          },
          Bs = this.size.shown(fs.baf2RxDims),
          Gs = this.throttle.pendingFor(),
          Ys = [this.throttle.pendingFor(ss.baf2RxTarget), this.flags.pendingFor(ss.baf2RxFlags), this.size.pendingFor(ss.baf2RxDims)].some((ss => null !== ss)),
          Xs = this.oneShots.busyIds(),
          rs = fs.baf2RxAt;
        let Es, qs, Ns = null,
          Ks = [Math.max(0, Bs[0] - 2), Math.max(0, Bs[1] - 2), Math.max(0, Bs[2] - 2)];
        if (fs.baf2RxFormed) {
          const [ss, ds, xs] = fs.baf2RxDims;
          Ks = [Math.max(0, ss - 2), Math.max(0, ds - 2), Math.max(0, xs - 2)], Es = Array.from(fs.baf2RxCells, Number), qs = `${Ks.join(",")}:${fs.baf2RxCells}`
        } else {
          var ws;
          const ss = null === (ws = this.plans.planAt(rs)) || void 0 === ws ? void 0 : ws.box,
            ds = ss ? Cd(ss, "reactor", ...Bs) : yd(rs, 1, ...Bs, Zd("reactor", Bs[0])),
            xs = this.readInterior(ds);
          Ns = TG(Ks, xs), Es = xs, qs = `${Ks.join(",")}:${xs.join("")}`
        }(null === (ds = this.looksOf) || void 0 === ds ? void 0 : ds.key) !== qs && (this.looksOf = {
          key: qs,
          looks: aG(Ks, Es)
        }), this.view = {
          status: fs,
          dims: Bs,
          plan: Ns,
          inner: Ks,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(rs),
          odConfirmed: this.odConfirmed || 0 !== (fs.baf2RxFlags & os),
          guide: this.plans.guideOn(),
          throttlePending: null !== Gs,
          pendingFlags: this.flags.pendingMask(),
          busy: Xs,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (Ys || Xs.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.EE(this.raw)
        }), 250))
      }
    }
    class AK {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WK;
        this.plans = ss, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new TK, this.redraw = null, this.size = new ZK(ds, xs), this.oneShots = new bK(xs)
      }
      set(ss) {
        !ss.baf2BatOpen && this.view && UK(this.view.status.baf2BatAt) === UK(ss.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(ss), this.EE(ss)
      }
      tap(ss, ds) {
        if (!this.view) return;
        const xs = vK(this.view.status);
        this.oneShots.tap(ss, (ss => vK(ss) !== xs), ds) && this.EE(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ss) {
        this.size.notTaken = ss
      }
      resize(ss) {
        this.view && (this.size.RN(this.plans, this.view.status.baf2BatAt, ss), this.EE(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.EE(this.view.status)
      }
      subscribe(ss) {
        return this.listeners.subscribe(ss)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      EE(ss) {
        const ds = this.size.shown(ss.baf2BatDims),
          xs = this.oneShots.busyIds();
        this.view = {
          status: ss,
          dims: ds,
          capacity: jY(ds, ss.baf2BatDims) ? ss.baf2BatCapacity : mG(...ds),
          guide: this.plans.guideOn(),
          busy: xs
        }, this.listeners.notify(), xs.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.EE(this.view.status)
        }), 250))
      }
    }
    const zK = "buildAFactory2Game:";

    function aK() {
      var ss;
      const ds = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!ds) return null;
      const xs = ds.querySelector(".ExitButton");
      return function(ss, ds) {
        const xs = ds ? ds.left - 8 : ss.right;
        return {
          left: ss.left,
          top: ss.top,
          width: Math.max(0, xs - ss.left),
          height: ss.height
        }
      }(ds.getBoundingClientRect(), null !== (ss = null === xs || void 0 === xs ? void 0 : xs.getBoundingClientRect()) && void 0 !== ss ? ss : null)
    }
    const lK = (0, fs.memo)((function(ss) {
      let {
        store: ds
      } = ss;
      const {
        t: xs
      } = (0, wf.I)(), [Bs, Gs] = (0, fs.useState)((() => ds.get())), [Ys, Xs] = (0, fs.useState)((() => performance.now()));
      (0, fs.useEffect)((() => (Gs(ds.get()), ds.subscribe((() => {
        Gs(ds.get()), Xs(performance.now())
      })))), [ds]);
      const {
        alarm: rs,
        boomAt: Es
      } = Bs, qs = null !== rs && null !== rs.secs, [Ns, Ks] = (0, fs.useState)(null);
      (0, fs.useEffect)((() => {
        if (!qs) return;
        Ks(aK());
        const ss = setInterval((() => {
          Xs(performance.now()), Ks(aK())
        }), 250);
        return () => {
          clearInterval(ss)
        }
      }), [qs]);
      const [ws, Ls] = (0, fs.useState)(!1);
      return (0, fs.useEffect)((() => {
        if (Es === -1 / 0) return;
        Ls(!0);
        const ss = setTimeout((() => {
          Ls(!1)
        }), 1300);
        return () => {
          clearTimeout(ss)
        }
      }), [Es]), (0, EJ.jsxs)(EJ.Fragment, {
        children: [null !== rs && (0, EJ.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: xs(rs.hot ? `${zK}rxAlarmSiren` : `${zK}rxAlarmDamaged`, {
            amount: String(rs.damage)
          })
        }), null !== rs && null !== rs.secs && (0, EJ.jsx)("div", {
          className: Ns ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== Ns && void 0 !== Ns ? Ns : void 0,
          "aria-live": "assertive",
          children: xs(`${zK}rxAlarmCountdown`, {
            amount: String((Vs = rs.secs, Fs = Ys - rs.receivedAt, Math.max(1, Math.ceil(Vs - Fs / 1e3))))
          })
        }), ws && (0, EJ.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Vs, Fs
    }));
    class oK {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      hL(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const xs = ss.baf2RxAlarmAt.join(",");
        let fs = this.snapshot.boomAt;
        if (ss.baf2RxAlarmBoom) this.byReactor.delete(xs), fs = ds;
        else if (ss.baf2RxAlarmDamage <= 0) this.byReactor.delete(xs);
        else {
          var Bs;
          this.byReactor.set(xs, {
            damage: ss.baf2RxAlarmDamage,
            secs: null !== (Bs = ss.baf2RxAlarmSecs) && void 0 !== Bs ? Bs : null,
            hot: !0 === ss.baf2RxAlarmHot,
            receivedAt: ds
          })
        }
        this.EE(fs)
      }
      retain(ss) {
        let ds = !1;
        for (const xs of [...this.byReactor.keys()]) ss.has(xs) || (this.byReactor.delete(xs), ds = !0);
        ds && this.EE(this.snapshot.boomAt)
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
      EE(ss) {
        let ds = null;
        for (const xs of this.byReactor.values())(!ds || xs.damage > ds.damage) && (ds = xs);
        this.snapshot = {
          alarm: ds,
          boomAt: ss
        };
        for (const xs of this.listeners) xs()
      }
    }
    const mK = {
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

    function IK(ss) {
      return [ss[0], ss[1], ss[2]]
    }

    function QK(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }
    class kK {
      constructor(ss) {
        if (this.plans = ss, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var ss;
            return {
              active: this.glows.flatMap((ss => {
                let {
                  record: ds
                } = ss;
                return ds ? [ds] : []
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
      check(ss, ds, xs) {
        const fs = new Set(ds.map((ss => QK(ss.box.ctrl))));
        for (const Ys of function(ss, ds) {
            const xs = [],
              fs = new Map(ss);
            ss.clear();
            for (const Bs of ds) {
              const ds = aN(Bs.box.ctrl),
                Gs = Bs.formed ? Bs.level : 0;
              ss.set(ds, Gs), Gs > 0 && 0 === fs.get(ds) && xs.push(Bs)
            }
            return xs
          }(this.levels, this.plans.all())) fs.has(QK(Ys.box.ctrl)) && this.show(ss, Ys, "on", xs);
        const Bs = this.plans.lastFormed();
        if (null === Bs || Bs.receivedAt <= this.flashedAt) return null;
        this.flashedAt = Bs.receivedAt;
        const Gs = function(ss, ds) {
          var xs;
          const fs = aN(ss);
          return null !== (xs = ds.find((ss => aN(ss.box.ctrl) === fs))) && void 0 !== xs ? xs : null
        }(Bs.ctrl, ds);
        return Gs && this.show(ss, Gs, "formed", xs), Gs
      }
      fade(ss, ds) {
        0 !== this.glows.length && (this.glows = this.glows.filter((xs => {
          let {
            mesh: fs,
            glow: Bs,
            startMs: Gs,
            record: Ys
          } = xs;
          const Xs = (ds - Gs) / mK[Bs].ms;
          return Xs >= 1 ? (ss.disposeGameMesh(fs), Ys && (Ys.endMs = ds), !1) : (ss.setGameMesh(fs, {
            visibility: "formed" === Bs ? 1 - Xs : Math.sin(Math.PI * Xs)
          }), !0)
        })))
      }
      dispose(ss) {
        for (const {
            mesh: xs
          }
          of this.glows) ss.disposeGameMesh(xs);
        this.glows = [], this.levels.clear();
        const ds = "undefined" !== typeof window ? window : null;
        (null === ds || void 0 === ds ? void 0 : ds.baf2Glows) === this.devAccessor && delete ds.baf2Glows
      }
      show(ss, ds, xs, fs) {
        const {
          lo: Bs,
          hi: Gs
        } = qY(ds.box);
        let Ys = null;
        this.devLog && (Ys = {
          glow: xs,
          ctrl: IK(ds.box.ctrl),
          lo: IK(Bs),
          hi: IK(Gs),
          startMs: fs,
          endMs: null
        }, this.devLog.push(Ys), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(ss, xs, (0, IN.q)(Bs, Gs, mK[xs].thick)),
          glow: xs,
          startMs: fs,
          record: Ys
        })
      }
      build(ss, ds, xs) {
        const fs = (0, IN.n)(ss, xs, {
          rgb: mK[ds].colour,
          alpha: 1
        });
        return ss.setGameMesh(fs, {
          visibility: 0
        }), fs
      }
    }
    const PK = 1 / .6,
      nK = {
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
        blendMode: wG.f.Standard,
        soft: !0
      },
      MK = {
        ...nK,
        size: [.25, .4],
        count: 2
      };

    function tK(ss) {
      return {
        colours: [ss, ss],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: wG.f.Add,
        soft: !1
      }
    }
    const hK = tK([150, 225, 255]),
      DK = tK([185, 145, 255]),
      sw = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function jw(ss) {
      const ds = Rj[ss];
      return null === ds.fuelSlot || Mj(ds) ? sw.includes(ss) ? DK : hK : nK
    }
    const dw = {
        kind: "smokePuff"
      },
      xw = [.2, .025, .2];

    function fw(ss, ds) {
      const [
        [xs, fs, Bs],
        [Gs, Ys, Xs]
      ] = ss.colours;
      return {
        texture: ss.soft ? dw : "square_particle",
        capacity: ds,
        minLifeTime: ss.life[0] / PK,
        maxLifeTime: ss.life[1] / PK,
        minEmitPower: ss.power[0] * PK,
        maxEmitPower: ss.power[1] * PK,
        minSize: ss.size[0],
        maxSize: ss.size[1],
        emitRate: 0,
        gravity: [0, ss.lift * PK * PK, 0],
        dir1: [-ss.spread, 1, -ss.spread],
        dir2: [ss.spread, 1, ss.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [xs, fs, Bs, ss.alpha],
          maxColor: [Gs, Ys, Xs, ss.alpha]
        }, {
          timeFraction: 1,
          minColor: [xs, fs, Bs, 0],
          maxColor: [Gs, Ys, Xs, 0]
        }],
        blendMode: ss.blendMode
      }
    }
    class Jw {
      constructor(ss) {
        this.fixed = ss, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(ss, ds, xs) {
        var fs;
        if (xs === this.lastFrame) return !1;
        this.lastFrame = xs;
        const Bs = this.at;
        Bs[0] = ds[0] + .5, Bs[1] = ds[1] + 1.025, Bs[2] = ds[2] + .5;
        const Gs = null !== (fs = this.fixed) && void 0 !== fs ? fs : Xs() ? MK : nK;
        let Ys = this.particles.get(Gs);
        return Ys || (Ys = ss.createParticles(function(ss) {
          return fw(ss, Math.ceil(12 * ss.count * ss.life[1]) + ss.count)
        }(Gs), {
          pos: Bs,
          half: xw
        }), this.particles.set(Gs, Ys)), Ys.moveTo(Bs), Ys.emit(Gs.count), !0
      }
      dispose() {
        for (const ss of this.particles.values()) ss.stop();
        this.particles.clear()
      }
    }
    class Bw {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(ss) {
        this.indexed = !0;
        for (const ds of ij) {
          const xs = jw(ds);
          for (let fs = 1; fs <= 4; fs++) {
            const Bs = ss.blockNameToBlockId(`${ds}|meta|rot${fs}|Running`, !0);
            if (null === Bs) continue;
            let Gs = this.pufferIndexByStyle.get(xs);
            void 0 === Gs && (Gs = this.pufferList.push(new Jw(xs === nK ? null : xs)) - 1, this.pufferIndexByStyle.set(xs, Gs)), this.pufferIndexById[Bs] = Gs + 1
          }
        }
      }
      onAfterRender(ss, ds) {
        this.indexed || this.index(ss);
        const xs = performance.now(),
          fs = 0 === this.lastMs ? 0 : Math.min(xs - this.lastMs, 250) / 1e3;
        this.lastMs = xs, this.frame++, ss.particlesEnabled() ? (this.scan(ss, ds), this.puff(ss, fs)) : this.sources = []
      }
      dispose() {
        for (const ss of this.pufferList) ss.dispose();
        this.sources = [], this.found = []
      }
      scan(ss, ds) {
        0 === this.scanRow && (this.origin = [Math.floor(ds[0]) - 12, Math.floor(ds[1]) - 6, Math.floor(ds[2]) - 12]);
        const xs = Math.min(this.scanRow + 16, 325),
          [fs, Bs, Gs] = this.origin,
          Ys = this.hits;
        Ys.length = 0;
        for (let Xs = this.scanRow; Xs < xs; Xs++) {
          const ds = fs + Xs % 25,
            xs = Bs + Math.floor(Xs / 25);
          ss.scanBlocks(ds, xs, Gs, ds + 1, xs + 1, Gs + 25, this.pufferIndexById, Ys)
        }
        for (let Xs = 0; Xs < Ys.length; Xs += 4) {
          const ss = Ys[Xs + 3];
          this.found.push({
            pos: [Ys[Xs], Ys[Xs + 1], Ys[Xs + 2]],
            Yr: ss,
            puffer: this.pufferList[this.pufferIndexById[ss] - 1]
          })
        }
        this.scanRow = xs, 325 === xs && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(ss, ds) {
        const xs = this.sources.length;
        if (0 !== xs) {
          this.budget = Math.min(this.budget + Math.min(xs / 1.2, 12) * ds, 2);
          for (let ds = 0; ds < xs && this.budget >= 1; ds++) {
            const ds = this.sources[this.cursor % xs];
            this.cursor = (this.cursor + 1) % xs, ss.getBlockId(ds.pos[0], ds.pos[1], ds.pos[2]) === ds.Yr && (ds.puffer.puff(ss, ds.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const Gw = {
        ...tK([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      Yw = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function Xw(ss) {
      return 0 === ss.spots.length ? 0 : Math.min(1 * ss.level, 4)
    }

    function rw(ss) {
      return 0 === ss.glass.length ? 0 : Math.min(.75 * ss.level, 3)
    }

    function Ew(ss) {
      return `${ss.ctrl.join(",")}:${ss.rot}:${ss.cu},${ss.cv}:${ss.w},${ss.h},${ss.d}`
    }

    function qw(ss, ds) {
      const xs = ds.w - 2,
        fs = ds.h - 2,
        Bs = ds.d - 2,
        Gs = [];
      for (let Ys = 0; Ys < xs * fs * Bs; Ys++) {
        const Xs = Ys % xs,
          rs = Math.floor(Ys / xs) % Bs,
          Es = Math.floor(Ys / (xs * Bs));
        if (Xs > 0 && Xs < xs - 1 && rs > 0 && rs < Bs - 1 && Es > 0 && Es < fs - 1) continue;
        const qs = Qd(ds, Md(ds, Ys)),
          Ns = YK(ss, qs);
        if (null !== Ns && "Fuel Rod" === gd(Ns))
          for (const ds of Yw) {
            const xs = [qs[0] + ds[0], qs[1] + ds[1], qs[2] + ds[2]];
            Kw(ss, xs) && Gs.push(ww(xs, ds))
          }
      }
      return Gs
    }

    function Nw(ss, ds) {
      const {
        lo: xs,
        hi: fs
      } = qY(ds), Bs = [];
      for (let Gs = xs[0]; Gs < fs[0]; Gs++)
        for (let ds = xs[1]; ds < fs[1]; ds++) {
          const Ys = Gs === xs[0] || Gs === fs[0] - 1 || ds === xs[1] || ds === fs[1] - 1 ? 1 : Math.max(1, fs[2] - 1 - xs[2]);
          for (let Xs = xs[2]; Xs < fs[2]; Xs += Ys) {
            const Ys = [Gs, ds, Xs];
            if (!Kw(ss, Ys)) continue;
            const rs = Gs === xs[0] ? Yw[1] : Gs === fs[0] - 1 ? Yw[0] : Xs === xs[2] ? Yw[5] : Xs === fs[2] - 1 ? Yw[4] : ds === xs[1] ? Yw[3] : Yw[2];
            Bs.push(ww(Ys, rs))
          }
        }
      return Bs
    }

    function Kw(ss, ds) {
      const xs = YK(ss, ds);
      return null !== xs && "Reactor Glass" === gd(xs)
    }

    function ww(ss, ds) {
      return [
        [ss[0] + .5 + .55 * ds[0], ss[1] + .5 + .55 * ds[1], ss[2] + .5 + .55 * ds[2]],
        [0 === ds[0] ? .4 : .02, 0 === ds[1] ? .4 : .02, 0 === ds[2] ? .4 : .02]
      ]
    }
    class Lw {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(ss, ds, xs, fs) {
        const Bs = [],
          Gs = new Set;
        for (const Es of ds) {
          var Ys, Xs, rs;
          const {
            box: ds
          } = Es;
          if ("reactor" !== Es.kind || Es.level <= 0 || (ds.ctrl[0] - xs[0]) ** 2 + (ds.ctrl[1] - xs[1]) ** 2 + (ds.ctrl[2] - xs[2]) ** 2 > 576) continue;
          const qs = Ew(ds);
          Gs.add(qs);
          let Ns = this.spots.get(qs);
          if ((!Ns || fs - Ns.at > 3e3) && (Ns = {
              at: fs,
              spots: qw(ss, ds),
              glass: Nw(ss, ds)
            }, this.spots.set(qs, Ns)), 0 === Ns.spots.length && 0 === Ns.glass.length) continue;
          const Ks = this.sparking.find((ss => ss.key === qs));
          Bs.push({
            key: qs,
            level: Es.level,
            spots: Ns.spots,
            glass: Ns.glass,
            budget: null !== (Ys = null === Ks || void 0 === Ks ? void 0 : Ks.budget) && void 0 !== Ys ? Ys : 0,
            cursor: null !== (Xs = null === Ks || void 0 === Ks ? void 0 : Ks.cursor) && void 0 !== Xs ? Xs : 0,
            glassBudget: null !== (rs = null === Ks || void 0 === Ks ? void 0 : Ks.glassBudget) && void 0 !== rs ? rs : 0
          })
        }
        for (const Es of this.spots.keys()) Gs.has(Es) || this.spots.delete(Es);
        this.sparking = Bs
      }
      emit(ss, ds, xs) {
        var fs;
        if (0 === this.sparking.length || !ss.particlesEnabled() || xs === this.lastFrame) return;
        this.lastFrame = xs;
        let Bs = 0,
          Gs = 0;
        for (const Ls of this.sparking) Bs += Xw(Ls), Gs += rw(Ls);
        const Ys = Bs > 8 ? 8 / Bs : 1,
          Xs = Gs > 6 ? 6 / Gs : 1;
        let rs, Es = null,
          qs = null;
        for (const Ls of this.sparking) Ls.budget = Math.min(Ls.budget + Xw(Ls) * Ys * ds, 2), Ls.budget >= 1 && (!Es || Ls.budget > Es.budget) && (Es = Ls), Ls.glassBudget = Math.min(Ls.glassBudget + rw(Ls) * Xs * ds, 2), Ls.glassBudget >= 1 && (!qs || Ls.glassBudget > qs.glassBudget) && (qs = Ls);
        if (Es) Es.budget--, rs = Es.spots[Es.cursor++ % Es.spots.length];
        else {
          if (!qs) return;
          qs.glassBudget--, rs = qs.glass[Math.floor(Math.random() * qs.glass.length)]
        }
        const [Ns, Ks] = rs, ws = null !== (fs = this.emitter) && void 0 !== fs ? fs : this.create(ss, Ns, Ks);
        ws.moveTo(Ns, Ks), ws.emit(Gw.count)
      }
      dispose() {
        var ss;
        null === (ss = this.emitter) || void 0 === ss || ss.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(ss, ds, xs) {
        const fs = Math.ceil(14 * Gw.count * Gw.life[1]) + Gw.count;
        return this.emitter = ss.createParticles(fw(Gw, fs), {
          pos: ds,
          half: xs
        }), this.emitter
      }
    }
    const Vw = [2, 3.2],
      Fw = 1 / 3,
      iw = 1 / .6,
      Ow = {
        texture: dw,
        capacity: Math.ceil(18 * Vw[1]) + 4,
        minLifeTime: Vw[0] / iw,
        maxLifeTime: Vw[1] / iw,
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
        blendMode: wG.f.Standard
      };
    class pw {
      constructor(ss) {
        this.plans = ss, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new Lw, this.frame = 0, this.outline = new kK(ss)
      }
      onAfterRender(ss, ds, xs) {
        const fs = performance.now(),
          Bs = 0 === this.lastMs ? 0 : Math.min(fs - this.lastMs, 250) / 1e3;
        if (this.lastMs = fs, this.outline.fade(ss, fs), this.puff(ss, Bs, xs), this.sparks.emit(ss, Bs, this.frame++), fs - this.lastCheckMs < 150) return;
        this.lastCheckMs = fs;
        const Gs = this.plans.all().filter((ss => ss.formed && uw(ss.box.ctrl, xs) <= 4096));
        this.plumes = Gs.filter((ss => "reactor" === ss.kind && ss.level > 0)).map((ss => ({
          box: ss.box,
          level: ss.level
        }))), this.updateHums(ss, ds, Gs, xs), this.sparks.update(ss, Gs, xs, fs), this.chimeFormed(ss, ds, Gs, fs)
      }
      dispose(ss) {
        var ds;
        this.outline.dispose(ss), null === (ds = this.steam) || void 0 === ds || ds.dispose(), this.steam = null, this.sparks.dispose();
        for (const xs of this.hums.values()) xs.stop();
        this.hums.clear()
      }
      chimeFormed(ss, ds, xs, fs) {
        const Bs = this.outline.check(ss, xs, fs);
        Bs && ss.playSound(ds, "exp_levelup", .6, 1, {
          Us: [Bs.box.ctrl[0] + .5, Bs.box.ctrl[1], Bs.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(ss, ds, xs) {
        const fs = this.plumes;
        if (0 === fs.length || !ss.particlesEnabled()) return void(this.plumeBudget = 0);
        const Bs = fs.reduce(((ss, ds) => ss + 3 * ds.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + Bs * ds, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Gs = this.plumeCursor % (Bs / 3);
        this.plumeCursor++;
        let Ys = fs[0];
        for (const Ns of fs) {
          if (Gs < Ns.level) {
            Ys = Ns;
            break
          }
          Gs -= Ns.level
        }
        const {
          lo: Xs,
          hi: rs
        } = qY(Ys.box);
        if (function(ss, ds, xs) {
            const fs = Math.max(ss[0] - xs[0], 0, xs[0] - ds[0]),
              Bs = Math.max(ss[2] - xs[2], 0, xs[2] - ds[2]);
            return Math.hypot(fs, xs[1] - ds[1], Bs)
          }(Xs, rs, xs) < 6 && Math.random() > Fw) return;
        const Es = [(Xs[0] + rs[0]) / 2, rs[1] + .05, (Xs[2] + rs[2]) / 2],
          qs = [(rs[0] - Xs[0]) / 2 - .5, .05, (rs[2] - Xs[2]) / 2 - .5];
        this.steam ??= ss.createParticles(Ow, {
          pos: Es,
          half: qs
        }), this.steam.moveTo(Es, qs), this.steam.emit(1)
      }
      updateHums(ss, ds, xs, fs) {
        const Bs = new Map;
        for (const Ys of xs) "reactor" === Ys.kind && Ys.level > 0 && uw(Ys.box.ctrl, fs) <= 576 && Bs.set(`${Gs=Ys.box.ctrl,`${Gs[0]},${Gs[1]},${Gs[2]}`}:${Ys.level}`, Ys);
        var Gs;
        for (const [Ys, Xs] of this.hums) Bs.has(Ys) || (Xs.stop(), this.hums.delete(Ys));
        for (const [Ys, Xs] of Bs) {
          if (this.hums.has(Ys)) continue;
          const {
            lo: xs,
            hi: fs
          } = qY(Xs.box), Bs = [(xs[0] + fs[0]) / 2, xs[1], (xs[2] + fs[2]) / 2], Gs = ss.playSound(ds, "rocketEngineLoop", .08 + .06 * Xs.level, .55, {
            Us: Bs,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Gs && this.hums.set(Ys, Gs)
        }
      }
    }

    function uw(ss, ds) {
      return (ss[0] - ds[0]) ** 2 + (ss[1] - ds[1]) ** 2 + (ss[2] - ds[2]) ** 2
    }
    class gw {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      hL(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const fs = [ss.baf2BombAt[0], ss.baf2BombAt[1], ss.baf2BombAt[2]],
          Bs = ss.baf2BombR;
        if (ss.baf2BombBoom) {
          const ss = Math.hypot(ds[0] - fs[0], ds[1] - fs[1], ds[2] - fs[2]);
          this.EE({
            fuse: null,
            blast: {
              at: fs,
              r: Bs,
              receivedAt: xs,
              distance: ss,
              flash: ss <= 3 * Bs
            }
          })
        } else this.EE({
          ...this.snapshot,
          fuse: ss.baf2BombMs > 0 ? {
            at: fs,
            r: Bs,
            endsAt: xs + ss.baf2BombMs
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
      EE(ss) {
        this.snapshot = ss;
        for (const ds of this.listeners) ds()
      }
    }
    const ew = (0, fs.memo)((function(ss) {
      var ds;
      let {
        store: xs
      } = ss;
      const {
        t: Bs
      } = (0, wf.I)(), [Gs, Ys] = (0, fs.useState)((() => xs.get())), [Xs, rs] = (0, fs.useState)((() => performance.now()));
      (0, fs.useEffect)((() => (Ys(xs.get()), xs.subscribe((() => {
        Ys(xs.get()), rs(performance.now())
      })))), [xs]);
      const {
        fuse: Es,
        blast: qs
      } = Gs;
      (0, fs.useEffect)((() => {
        if (!Es) return;
        const ss = setInterval((() => {
          rs(performance.now())
        }), 250);
        return () => {
          clearInterval(ss)
        }
      }), [Es]);
      const [Ns, Ks] = (0, fs.useState)(!1);
      (0, fs.useEffect)((() => {
        if (null === qs || void 0 === qs || !qs.flash) return;
        Ks(!0);
        const ss = setTimeout((() => {
          Ks(!1)
        }), 2500);
        return () => {
          clearTimeout(ss)
        }
      }), [qs]);
      const ws = Es ? function(ss, ds) {
        return ss.endsAt <= ds ? 0 : Math.ceil((ss.endsAt - ds) / 1e3)
      }(Es, Xs) : 0;
      return (0, EJ.jsxs)(EJ.Fragment, {
        children: [ws > 0 && (0, EJ.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: Bs("buildAFactory2Game:bombCountdown", {
            amount: String(ws),
            radius: String(null !== (ds = null === Es || void 0 === Es ? void 0 : Es.r) && void 0 !== ds ? ds : 0)
          })
        }), Ns && (0, EJ.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function Rw(ss) {
      const ds = Math.min(4, Math.max(1, ss / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * ss / 4)),
        capSpread: Math.min(5 * ss / 8, 24 * ds),
        capThick: 6 * ds,
        stemHalfWidth: 3 * ds,
        puffScale: ds
      }
    }
    class Sw {
      constructor() {
        this.er = !1
      }
      hold(ss) {
        ss.getCameraFar() < 1e3 && (ss.setCameraFar(1e3), this.er = !0)
      }
      release(ss) {
        this.er && (this.er = !1, ss.setCameraFar(null))
      }
    }
    const bw = 1 / .6,
      Ww = [.2, .1, .2],
      Hw = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      vw = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: wG.f.Standard,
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
      Uw = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: wG.f.Standard,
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
      Tw = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: wG.f.Standard,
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
      yw = {
        texture: dw,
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
        blendMode: wG.f.Add
      };
    class Zw {
      constructor(ss) {
        this.store = ss, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Sw, this.timers = []
      }
      onAfterRender(ss, ds) {
        const xs = performance.now(),
          fs = 0 === this.lastMs ? 0 : Math.min(xs - this.lastMs, 250) / 1e3;
        this.lastMs = xs;
        const {
          fuse: Bs,
          blast: Gs
        } = this.store.get();
        null !== Gs && Gs !== this.shownBlast && (this.shownBlast = Gs, this.startBlast(ss, ds, Gs, xs));
        const Ys = ss.particlesEnabled();
        null !== Bs && Bs.endsAt > xs && Ys ? this.emitBeacon(ss, Bs, fs, xs) : this.beaconBudget = 0, null !== this.cloud && (xs - this.cloud.startMs > 33e3 ? this.disposeCloud(ss) : (this.far.hold(ss), Ys && this.emitCloud(ss, fs, xs)))
      }
      dispose(ss) {
        var ds;
        null === (ds = this.beacon) || void 0 === ds || ds.dispose(), this.beacon = null, this.disposeCloud(ss);
        for (const xs of this.timers) clearTimeout(xs);
        this.timers.length = 0
      }
      emitBeacon(ss, ds, xs, fs) {
        const Bs = ds.endsAt - fs < 5e3 ? 350 : 1e3,
          Gs = .5 + .5 * Math.sin(2 * Math.PI * fs / Bs);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Gs * xs, 4), this.beaconBudget < 1) return;
        const Ys = Math.floor(this.beaconBudget);
        this.beaconBudget -= Ys;
        const [Xs, rs, Es] = ds.at, qs = [Xs + .5, rs + 1.1, Es + .5];
        this.beacon ??= ss.createParticles(yw, {
          pos: qs,
          half: Ww
        }), this.beacon.moveTo(qs), this.beacon.emit(Ys)
      }
      startBlast(ss, ds, xs, fs) {
        var Bs;
        null === (Bs = this.beacon) || void 0 === Bs || Bs.dispose(), this.beacon = null, this.disposeCloud(ss);
        const Gs = (0, NG.isMobile)() ? .5 : 1;
        this.streams = [vw, Uw, Tw].map((ss => {
          const ds = Math.round(ss.count * Gs);
          return {
            spec: ss,
            particles: null,
            rate: ds / ((ss.toMs - ss.fromMs) / 1e3),
            budget: 0,
            left: ds
          }
        })), this.cloud = {
          blast: xs,
          startMs: fs
        };
        const Ys = Math.max(.25, 1 - xs.distance / (6 * xs.r)),
          Xs = xs.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [xs, fs, Bs] of Hw) Aw(ss, ds, xs, Ys * fs, Bs)
        }), Xs))
      }
      emitCloud(ss, ds, xs) {
        const {
          blast: fs,
          startMs: Bs
        } = this.cloud, Gs = xs - Bs, [Ys, Xs, rs] = fs.at, Es = Rw(fs.r);
        for (const qs of this.streams) {
          const {
            spec: xs
          } = qs;
          if (qs.left <= 0 || Gs < xs.fromMs) continue;
          qs.budget += qs.rate * ds;
          const Bs = Math.min(Math.floor(qs.budget), qs.left);
          if (Bs < 1) continue;
          qs.budget -= Bs, qs.left -= Bs;
          const Ns = qs.particles ??= this.createStream(ss, xs, fs);
          if (xs === vw) {
            const ss = Es.stemHalfWidth;
            Ns.moveTo([Ys, Xs + 1, rs], [ss, 1, ss])
          } else if (xs === Uw) {
            const ss = Es.capSpread * Math.min(1, (Gs - xs.fromMs) / 3e3),
              ds = Math.sqrt(Math.random()),
              fs = 2 * Math.random() * Math.PI,
              Bs = Math.cos(fs) * ds,
              qs = Math.sin(fs) * ds,
              Ks = Ys + Bs * ss,
              ws = rs + qs * ss,
              Ls = Es.capThick,
              Vs = Xs + Es.capHeight + Ls * (1 - ds * ds) * 2;
            Ns.setDirections([.7 * Bs, .05, .7 * qs], [Bs, .2, qs]), Ns.moveTo([Ks, Vs, ws], [Ls, Ls, Ls])
          } else {
            this.ringAngle += 2.39996;
            const ss = Math.cos(this.ringAngle),
              ds = Math.sin(this.ringAngle);
            Ns.setDirections([ss, .05, ds], [ss, .1, ds]), Ns.moveTo([Ys + 2 * ss, Xs + .5, rs + 2 * ds], [0, .5, 0])
          }
          Ns.emit(Bs)
        }
      }
      createStream(ss, ds, xs) {
        const {
          r: fs
        } = xs, Bs = Math.max(ds.life[0], fs / 25), Gs = ds === Tw ? [.9 * Bs, Bs] : ds.life, Ys = Rw(fs), Xs = ds === Tw ? 1 : Ys.puffScale, rs = {
          texture: dw,
          capacity: ds.count + 4,
          minLifeTime: Gs[0] / bw,
          maxLifeTime: Gs[1] / bw,
          minSize: ds.size[0] * Xs,
          maxSize: ds.size[1] * Xs,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, ds.gravity * bw * bw, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: ds.from[0],
            maxColor: ds.from[1]
          }, {
            timeFraction: .6,
            minColor: Cw(ds.from[0], ds.to[0]),
            maxColor: Cw(ds.from[1], ds.to[1])
          }, {
            timeFraction: 1,
            minColor: ds.to[0],
            maxColor: ds.to[1]
          }],
          blendMode: ds.blend
        };
        if (ds === vw) {
          const ss = Ys.capHeight / ((Gs[0] + Gs[1]) / 2);
          rs.minEmitPower = .9 * ss * bw, rs.maxEmitPower = 1.05 * ss * bw, rs.dir1 = [-.1, 1, -.1], rs.dir2 = [.1, 1, .1]
        } else ds === Uw ? (rs.minEmitPower = 1.2, rs.maxEmitPower = 2, rs.dir1 = [-1, .05, -1], rs.dir2 = [1, .2, 1]) : (rs.minEmitPower = 39.583333333333336, rs.maxEmitPower = 41.66666666666667, rs.dir1 = [1, 0, 0], rs.dir2 = [1, 0, 0]);
        return ss.createParticles(rs, {
          pos: xs.at
        })
      }
      disposeCloud(ss) {
        for (const xs of this.streams) {
          var ds;
          null === (ds = xs.particles) || void 0 === ds || ds.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(ss)
      }
    }

    function Cw(ss, ds) {
      return [(ss[0] + ds[0]) / 2, (ss[1] + ds[1]) / 2, (ss[2] + ds[2]) / 2, .75 * ss[3]]
    }

    function Aw(ss, ds, xs, fs, Bs) {
      try {
        ss.playSound(ds, xs, fs, Bs)
      } catch (Gs) {
        console.error(Gs)
      }
    }
    const zw = {
        capacity: 720,
        perS: 100
      },
      aw = {
        capacity: 320,
        perS: 44
      };
    class lw {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(ss, ds) {
        this.zone = {
          centre: [...ss.centre],
          r: ss.r,
          band: ss.band ? [ss.band[0], ss.band[1]] : void 0
        }, this.endsAt = ds
      }
      stop() {
        this.zone = null
      }
      hL(ss, ds) {
        const {
          baf2FalloutMs: xs,
          baf2FalloutAt: fs,
          baf2FalloutR: Bs,
          baf2FalloutY: Gs
        } = ss;
        xs > 0 && fs && void 0 !== Bs ? this.start({
          centre: fs,
          r: Bs,
          band: Gs
        }, ds + xs) : this.stop()
      }
      perS(ss, ds, xs) {
        const fs = this.zone;
        if (!fs) return 0;
        const Bs = this.endsAt - ss;
        return Bs <= 0 ? (this.zone = null, 0) : fs.band && (ds[1] < fs.band[0] || ds[1] > fs.band[1]) || Math.hypot(ds[0] - fs.centre[0], ds[2] - fs.centre[2]) > fs.r ? 0 : xs.perS * Math.min(1, Bs / 5e3)
      }
    }
    const ow = [5, 7],
      mw = [24, 8, 24],
      Iw = .5,
      Qw = 1 / .6,
      kw = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Pw {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, NG.isMobile)();
        this.state = new lw, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(ss) {
          return ss ? aw : zw
        }(ss)
      }
      startFallout(ss, ds) {
        this.state.start(ss, ds)
      }
      stopFallout() {
        this.state.stop()
      }
      hL(ss) {
        this.state.hL(ss, performance.now())
      }
      onAfterRender(ss, ds) {
        var xs;
        const fs = performance.now(),
          Bs = 0 === this.lastMs ? 0 : Math.min(fs - this.lastMs, 250) / 1e3;
        this.lastMs = fs;
        const Gs = this.state.perS(fs, ds, this.tier);
        if (Gs <= 0 || !ss.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Gs * Bs, Gs / 4);
        const Ys = Math.floor(this.budget);
        if (Ys < 1) return;
        this.budget -= Ys;
        const Xs = this.at;
        Xs[0] = ds[0], Xs[1] = ds[1] + 12, Xs[2] = ds[2];
        const rs = null !== (xs = this.systems) && void 0 !== xs ? xs : this.create(ss, Xs),
          Es = this.amounts;
        Es[0] = 0, Es[1] = 0;
        for (let qs = 0; qs < Ys; qs++) Es[Math.random() < .3 ? 1 : 0]++;
        for (let qs = 0; qs < rs.length; qs++) Es[qs] > 0 && (rs[qs].moveTo(Xs, mw), rs[qs].emit(Es[qs]))
      }
      dispose() {
        for (const ds of null !== (ss = this.systems) && void 0 !== ss ? ss : []) {
          var ss;
          ds.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(ss, ds) {
        return this.systems = kw.map((xs => {
          let {
            rgba: [fs, Bs, Gs, Ys],
            share: Xs
          } = xs;
          const rs = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * Xs),
            minLifeTime: ow[0] / Qw,
            maxLifeTime: ow[1] / Qw,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [Iw, -1, Iw],
            colorGradients: [{
              timeFraction: 0,
              minColor: [fs, Bs, Gs, 0]
            }, {
              timeFraction: .15,
              minColor: [fs, Bs, Gs, Ys]
            }, {
              timeFraction: .8,
              minColor: [fs, Bs, Gs, Ys]
            }, {
              timeFraction: 1,
              minColor: [fs, Bs, Gs, 0]
            }],
            blendMode: wG.f.Standard
          };
          return ss.createParticles(rs, {
            pos: ds,
            half: mw
          })
        })), this.systems
      }
    }
    const nw = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function Mw(ss) {
      const ds = /\|rot(\d)/.exec(ss);
      return nw[ds ? Number(ds[1]) : 1]
    }
    var tw = xs(735),
      hw = xs(41722);
    const Dw = new Set(tw.n);

    function sL(ss) {
      if (-2 !== ss.count) return null;
      const ds = Ds(ss.item);
      return null !== ds && Dw.has(ds) ? ds : null
    }

    function jL(ss) {
      const {
        width: ds,
        height: xs
      } = (0, hw.c)(ss).hitBoxDimensions;
      return .55 / Math.max(ds, xs)
    }

    function dL(ss, ds, xs) {
      if (!xs) return !1;
      const fs = ss[0] + .5 - ds[0],
        Bs = ss[1] + .5 - ds[1],
        Gs = ss[2] + .5 - ds[2];
      return fs * fs + Bs * Bs + Gs * Gs <= 576
    }

    function xL(ss, ds) {
      return Math.atan2(ss[0], ss[2]) + Math.PI + ds
    }

    function fL(ss, ds) {
      const xs = 2 * Math.PI;
      return (ss + xs * ds / 1e4) % xs
    }
    class JL {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = ss, this.now = ds, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = ss.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(ss, ds) {
        if (0 === this.farms.size) return;
        const xs = this.now(),
          fs = Number.isNaN(this.frameMs) ? 0 : Math.min(xs - this.frameMs, 100);
        this.frameMs = xs, xs - this.checkedMs >= 1e3 && (this.checkedMs = xs, this.check(ss, ds));
        for (const Bs of this.farms.values()) Bs.shown && Bs.running && null !== Bs.model && fs > 0 && (Bs.spin = fL(Bs.spin, fs), Bs.model.setPose(Bs.feet, xL(Bs.front, Bs.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const ss of this.farms.values()) this.drop(ss);
        this.farms.clear()
      }
      sync() {
        const ss = new Set;
        for (const ds of this.labels.list()) {
          const xs = sL(ds);
          if (null === xs) continue;
          ss.add(ds.key);
          const fs = this.farms.get(ds.key);
          if ((null === fs || void 0 === fs ? void 0 : fs.mob) === xs) continue;
          fs && this.drop(fs);
          const [Bs, Gs, Ys] = ds.pos;
          this.farms.set(ds.key, {
            pos: ds.pos,
            feet: [Bs + .5, Gs + 1, Ys + .5],
            mob: xs,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [ds, xs] of this.farms) ss.has(ds) || (this.drop(xs), this.farms.delete(ds));
        this.checkedMs = -1 / 0
      }
      check(ss, ds) {
        for (const xs of this.farms.values()) {
          const [fs, Bs, Gs] = xs.pos, Ys = YK(ss, xs.pos);
          null !== Ys && gd(Ys) === Qs && dL(xs.pos, ds, "Air" === YK(ss, [fs, Bs + 1, Gs])) ? (xs.running = Ys.endsWith("|Running"), xs.front = Mw(Ys), null === xs.model && (xs.model = ss.createMobModel(xs.mob, jL(xs.mob)), null === xs.model) || (xs.model.setPose(xs.feet, xL(xs.front, xs.spin)), xs.shown || (xs.model.setVisible(!0), xs.shown = !0))) : (xs.shown && null !== xs.model && xs.model.setVisible(!1), xs.shown = !1)
        }
      }
      drop(ss) {
        var ds;
        null === (ds = ss.model) || void 0 === ds || ds.dispose(), ss.model = null, ss.shown = !1
      }
    }
    class BL {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(ss) {
        var ds;
        this.island = ss.baf2ColIsland, this.islandSite = (ds = ss.baf2ColSite) && 8 === ds.length ? {
          spawnXZ: [ds[0], ds[1]],
          coreXZ: [ds[2], ds[3]],
          minXZ: [ds[4], ds[5]],
          maxXZ: [ds[6], ds[7]]
        } : null, this.views = ss.baf2ColList.map((ss => ({
          entry: qj(ss)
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
        var ds;
        return null === (ds = this.views.find((ds => {
          let {
            entry: xs
          } = ds;
          return xs.focus[0] === ss[0] && xs.focus[1] === ss[1] + 1 && xs.focus[2] === ss[2]
        }))) || void 0 === ds ? void 0 : ds.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(ss, ds) {
        return VY(this.entries(), ss, ds)
      }
      lookSource() {
        return {
          handles: ss => Bx(ss) >= 0 || Gx(ss),
          line: (ss, ds) => this.lookLine(ss, ds),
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
    const GL = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((ss => ss / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((ss => [ss, ss + 1, ss + 2, ss, ss + 2, ss + 3]))
    };

    function YL(ss, ds, xs, fs, Bs, Gs, Ys) {
      let Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const rs = Math.cos(Xs),
        Es = Math.sin(Xs),
        qs = ss.positions.length / 3,
        {
          positions: Ns,
          indices: Ks
        } = GL;
      for (let ws = 0; ws < Ns.length; ws += 3) {
        const Xs = Ns[ws] * Bs,
          qs = Ns[ws + 2] * Ys;
        ss.positions.push(ds + Xs * rs + qs * Es, xs + Ns[ws + 1] * Gs, fs - Xs * Es + qs * rs)
      }
      for (const ws of Ks) ss.indices.push(qs + ws)
    }

    function XL(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return ds < 1 ? {
        rgb: ss,
        alpha: ds
      } : {
        rgb: ss,
        alpha: 1,
        opaque: !0
      }
    }
    class rL {
      constructor(ss, ds) {
        this.style = ss, this.perSource = ds, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(ss) {
        this.sources = ss, 0 === ss.length && (this.budget = 0)
      }
      zE(ss, ds, xs) {
        const fs = this.sources.length;
        if (0 !== fs) {
          var Bs, Gs;
          this.budget = Math.min(this.budget + (Bs = fs, Gs = this.perSource, Math.min(Bs * Gs, vY) * ds), 2);
          for (let ds = 0; ds < fs && this.budget >= 1; ds++) {
            const ds = this.sources[this.cursor % fs];
            this.cursor = (this.cursor + 1) % fs;
            if (!(Math.max(Math.abs(ds.x - xs[0]), Math.abs(ds.y - xs[1]), Math.abs(ds.z - xs[2])) > 32)) return this.puff(ss, ds), void this.budget--
          }
        }
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.dispose(), this.particles = null, this.sources = []
      }
      puff(ss, ds) {
        let {
          x: xs,
          y: fs,
          z: Bs,
          h: Gs,
          faces: Ys
        } = ds;
        const Xs = function(ss, ds, xs, fs, Bs) {
            const [Gs, Ys, Xs] = Bs[Math.floor(Math.random() * Bs.length)], rs = .04, Es = (ss, ds, xs) => ss > 0 ? ds + xs + rs : ss < 0 ? ds - rs : ds + .1, qs = (ss, ds, xs) => ss > 0 ? ds + xs + rs : ss < 0 ? ds - rs : ds + xs - .1, Ns = [Es(Gs, ss, 1), Es(Ys, ds, fs), Es(Xs, xs, 1)], Ks = [qs(Gs, ss, 1), qs(Ys, ds, fs), qs(Xs, xs, 1)];
            return {
              pos: [(Ns[0] + Ks[0]) / 2, (Ns[1] + Ks[1]) / 2, (Ns[2] + Ks[2]) / 2],
              half: [(Ks[0] - Ns[0]) / 2, (Ks[1] - Ns[1]) / 2, (Ks[2] - Ns[2]) / 2],
              out: [Gs, Ys, Xs]
            }
          }(xs, fs, Bs, Gs, Ys),
          {
            style: rs
          } = this,
          Es = this.particles ??= ss.createParticles(fw(rs, Math.ceil(rs.count * vY * rs.life[1]) + 4), Xs);
        Es.moveTo(Xs.pos, Xs.half);
        const [qs, Ns, Ks] = Xs.out, ws = rs.spread;
        Es.setDirections([qs - ws, .6 + Ns, Ks - ws], [qs + ws, 1 + Ns, Ks + ws]), Es.emit(rs.count)
      }
    }
    const EL = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class qL {
      constructor() {
        this.green = new rL(TY.green, cY), this.pink = new rL(TY.pink, HY), this.colliders = [], this.lastMs = 0
      }
      setSources(ss) {
        this.colliders = ss;
        const ds = [],
          xs = [];
        for (const fs of ss) {
          const [ss, Bs, Gs] = fs.focus;
          ds.push({
            x: ss,
            y: Bs - 1,
            z: Gs,
            h: 2,
            faces: EL
          });
          for (let ds = 0; ds < 4; ds++) {
            if (!fs.live[ds]) continue;
            const [ss, Bs, Gs] = rx(fs.focus, ds, sx.LASER_D), [Ys, , Xs] = Xx[ds], rs = EL.filter((ss => ss[0] !== Ys || ss[2] !== Xs || 0 !== ss[1]));
            xs.push({
              x: ss,
              y: Bs,
              z: Gs,
              h: 1,
              faces: rs
            })
          }
        }
        this.green.setSources(ds), this.pink.setSources(xs)
      }
      onAfterRender(ss) {
        const ds = performance.now(),
          xs = 0 === this.lastMs ? 0 : Math.min(ds - this.lastMs, 250) / 1e3;
        if (this.lastMs = ds, 0 === this.colliders.length || !ss.particlesEnabled()) return;
        const fs = ss.getCameraPosition();
        this.green.zE(ss, xs, fs), this.pink.zE(ss, xs, fs)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const NL = 1.04,
      KL = XL([1, 120 / 255, 220 / 255]),
      wL = XL([1, .25, .25], .35);
    class LL {
      constructor(ss) {
        this.store = ss, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new qL
      }
      onAfterRender(ss) {
        this.store.version() !== this.builtVersion && this.rebuild(ss);
        const ds = performance.now();
        for (const xs of this.beams) {
          const fs = 1 + .35 * Math.sin(ds / 700 * Math.PI * 2 + xs.phase);
          ss.setGameMesh(xs.mesh, {
            scale: [xs.alongX ? 1 : fs, fs, xs.alongX ? fs : 1]
          })
        }
        this.glow.onAfterRender(ss)
      }
      dispose(ss) {
        this.clear(ss), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(ss) {
        this.clear(ss), this.builtVersion = this.store.version();
        const ds = [];
        for (const {
            entry: xs
          }
          of this.store.colliders()) xs.on && xs.live.some(Boolean) && (this.addBeams(ss, xs), ds.push(xs)), xs.blockers.length > 0 && this.addMarkers(ss, xs);
        this.glow.setSources(ds)
      }
      addBeams(ss, ds) {
        const [xs, fs, Bs] = ds.focus, Gs = WY - .25, Ys = (.25 + WY) / 2;
        for (let Xs = 0; Xs < 4; Xs++) {
          if (!ds.live[Xs]) continue;
          const [rs, , Es] = Xx[Xs], qs = 0 !== rs, Ns = {
            positions: [],
            indices: []
          };
          YL(Ns, 0, 0, 0, qs ? Gs : .2, .2, qs ? .2 : Gs);
          const Ks = [xs + .5 + rs * Ys, fs + .5, Bs + .5 + Es * Ys],
            ws = ss.createGameMesh(Ns, KL, Ks);
          this.meshes.push(ws), this.beams.push({
            mesh: ws,
            alongX: qs,
            phase: Xs * Math.PI / 2
          })
        }
      }
      addMarkers(ss, ds) {
        const xs = ds.blockers[0],
          fs = {
            positions: [],
            indices: []
          };
        for (const [Bs, Gs, Ys] of ds.blockers) YL(fs, Bs - xs[0] + .5, Gs - xs[1] + .5, Ys - xs[2] + .5, NL, NL, NL);
        this.meshes.push(ss.createGameMesh(fs, wL, xs))
      }
      clear(ss) {
        for (const ds of this.meshes) ss.disposeGameMesh(ds);
        this.meshes = [], this.beams = []
      }
    }
    const VL = [.56, .83, 1],
      FL = [1, .73, .08],
      iL = [1, .25, .25],
      OL = [.85, .85, .85],
      pL = [.3, .45, .6];

    function uL(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Ys = Bs / 2,
        Xs = Bs + Gs;
      for (const rs of [-Ys, Ys])
        for (const Bs of [-Ys, Ys]) YL(ss, ds, xs + rs, fs + Bs, Xs, Gs, Gs), YL(ss, ds + rs, xs, fs + Bs, Gs, Xs, Gs), YL(ss, ds + rs, xs + Bs, fs, Gs, Gs, Xs)
    }

    function gL(ss) {
      return ds => ss.isBlockInLoadedChunk(ds[0], ds[1], ds[2]) && 0 === ss.getBlockId(ds[0], ds[1], ds[2])
    }

    function eL(ss) {
      return ss.map((ss => {
        let {
          free: ds,
          blocked: xs,
          gaps: fs,
          supports: Bs
        } = ss;
        return `${ds.join(";")}|${xs.join(";")}|${fs.join(";")}|${Bs.join(";")}`
      })).join("/")
    }

    function RL(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Gs = ds[0],
        Ys = {
          positions: [],
          indices: []
        };
      for (const [Xs, rs, Es] of ds) uL(Ys, Xs - Gs[0] + .5, rs - Gs[1] + .5, Es - Gs[2] + .5, fs, Bs);
      return ss.createGameMesh(Ys, xs, Gs)
    }
    class SL {
      constructor(ss) {
        this.store = ss, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ss, ds, xs) {
        var fs;
        const Bs = null === (fs = ss.dBs(ds)) || void 0 === fs ? void 0 : fs.name;
        if (Bs !== dx && Bs !== jx) return void("" !== this.shownKey && this.show(ss, "", []));
        const Gs = performance.now();
        if (Gs - this.lastCheckMs >= 200 && (this.lastCheckMs = Gs, Bs === dx ? this.check(ss, xs) : this.preview(ss, xs)), this.pulses.length > 0) {
          const ds = 1 + .12 * Math.sin(Gs / 1e3 * 1.25 * Math.PI * 2),
            xs = [ds, ds, ds];
          for (const fs of this.pulses) ss.setGameMesh(fs, {
            scale: xs
          })
        }
      }
      dispose(ss) {
        this.clear(ss), this.shownKey = ""
      }
      check(ss, ds) {
        const xs = gL(ss),
          fs = [];
        for (const {
            entry: Gs
          }
          of this.store.colliders()) {
          Gs.focus.every(((ss, xs) => Math.abs(ss + .5 - ds[xs]) <= sx.GHOST_REACH)) && fs.push(bY(Gs, xs))
        }
        const Bs = eL(fs);
        Bs !== this.shownKey && this.show(ss, Bs, fs)
      }
      preview(ss, ds) {
        const xs = ss.getTargetedBlock(),
          fs = xs ? [xs.OL[0], xs.OL[1], xs.OL[2]] : null,
          Bs = null !== fs && fs.every(((ss, xs) => Math.abs(ss + .5 - ds[xs]) <= 8)),
          Gs = this.store.site(),
          Ys = Bs && Gs ? function(ss, ds, xs) {
            const fs = Yx(ss);
            if (!fs.every(ds)) return null;
            const Bs = Nx(ss, xs);
            return {
              column: fs,
              spots: bY({
                focus: fs[1],
                lasers: [!1, !1, !1, !1],
                open: Bs,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, ds),
              fits: Bs.filter(Boolean).length >= sx.MIN_SPOTS
            }
          }(fs, gL(ss), Gs) : null,
          Xs = Ys ? [Ys.spots] : [],
          rs = Ys ? `preview ${fs.join(",")}|${Ys.fits}|${eL(Xs)}` : "";
        var Es, qs;
        rs !== this.shownKey && this.show(ss, rs, Xs, null !== (Es = null === Ys || void 0 === Ys ? void 0 : Ys.column) && void 0 !== Es ? Es : [], null === (qs = null === Ys || void 0 === Ys ? void 0 : Ys.fits) || void 0 === qs || qs)
      }
      show(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          Bs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(ss), this.shownKey = ds, fs.length > 0 && this.meshes.push(RL(ss, fs, XL(Bs ? OL : iL)));
        for (const {
            free: Gs,
            blocked: Ys,
            gaps: Xs,
            supports: rs
          }
          of xs) {
          for (const [ds, xs, fs] of Gs) {
            const Bs = {
              positions: [],
              indices: []
            };
            uL(Bs, 0, 0, 0);
            const Gs = ss.createGameMesh(Bs, XL(VL), [ds + .5, xs + .5, fs + .5]);
            this.meshes.push(Gs), this.pulses.push(Gs)
          }
          Ys.length > 0 && this.meshes.push(RL(ss, Ys, XL(FL))), Xs.length > 0 && this.meshes.push(RL(ss, Xs, XL(iL), 1.06, .07)), rs.length > 0 && this.meshes.push(RL(ss, rs, XL(pL)))
        }
      }
      clear(ss) {
        for (const ds of this.meshes) ss.disposeGameMesh(ds);
        this.meshes = [], this.pulses = []
      }
    }
    class bL {
      constructor() {
        this.stored = new Map, this.er = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(ss) {
        if (!ss.baf2TermOpen) return !1;
        ss.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [ds, xs] of ss.baf2TermItems) xs > 0 ? this.stored.set(ds, xs) : this.stored.delete(ds);
        if (ss.baf2TermHeld && (this.er = new Map(ss.baf2TermHeld)), this.pending = this.pending.filter((ds => ds.seq > ss.baf2TermAcked)), this.silos = ss.baf2TermSilos, this.readOnly = ss.baf2TermReadOnly, this.pocket = !0 === ss.baf2TermPocket, ss.baf2TermReset) this.resort();
        else {
          const ss = new Set(this.order);
          for (const ds of this.stored.keys()) ss.has(ds) || this.order.push(ds)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((ss, ds) => this.amount(ds) - this.amount(ss) || ss.localeCompare(ds))), this.changed()
      }
      take(ss, ds) {
        const xs = Xj(ss, this.amount(ds));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: ds,
          amount: xs,
          put: !1
        }), this.recents = [ds, ...this.recents.filter((ss => ss !== ds))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ss,
          baf2TerminalItem: ds
        }
      }
      put(ss, ds) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: ds,
          amount: Xj(ss, this.heldAmount(ds)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ss,
          baf2TerminalItem: ds
        }
      }
      putAll() {
        this.seq++;
        for (const ss of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: ss,
          amount: this.heldAmount(ss),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(ss) {
        var ds;
        let xs = null !== (ds = this.stored.get(ss)) && void 0 !== ds ? ds : 0;
        for (const fs of this.pending) fs.item === ss && (xs += fs.put ? fs.amount : -fs.amount);
        return Math.max(0, xs)
      }
      heldAmount(ss) {
        var ds;
        let xs = null !== (ds = this.er.get(ss)) && void 0 !== ds ? ds : 0;
        for (const fs of this.pending) fs.put && fs.item === ss && (xs -= fs.amount);
        return Math.max(0, xs)
      }
      heldItems() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((ds => ds === ss || this.heldAmount(ds) > 0))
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
    var WL = xs(41669);
    const cL = {
      isBlock: ss => void 0 !== cs.f[ss],
      harvestType: ss => {
        var ds;
        return null === (ds = cs.f[ss]) || void 0 === ds ? void 0 : ds.harvestType
      },
      harvestLevel: ss => {
        var ds;
        return null === (ds = cs.f[ss]) || void 0 === ds ? void 0 : ds.harvestLevel
      },
      dropsNothing: ss => {
        var ds;
        return null === (null === (ds = cs.f[ss]) || void 0 === ds ? void 0 : ds.drops)
      },
      displayName: ss => {
        var ds;
        return null === (ds = vB.n[ss]) || void 0 === ds ? void 0 : ds.displayName
      },
      description: ss => {
        var ds;
        return null === (ds = vB.n[ss]) || void 0 === ds ? void 0 : ds.description
      },
      harvests: ss => {
        var ds;
        return null === (ds = vB.n[ss]) || void 0 === ds ? void 0 : ds.harvests
      },
      level: ss => {
        var ds;
        return null === (ds = vB.n[ss]) || void 0 === ds ? void 0 : ds.level
      }
    };

    function HL(ss, ds, xs) {
      return function(ss, ds, xs, fs) {
        var Bs, Gs;
        const Ys = ds.split("|")[0],
          Xs = ss.isBlock(ds) ? ds : ss.isBlock(Ys) ? Ys : null;
        if (null === Xs || "rock" !== ss.harvestType(Xs) || ss.dropsNothing(Xs) && !cx.has(Ys)) return null;
        const rs = xs && "rock" === ss.harvests(xs) ? null !== (Bs = ss.level(xs)) && void 0 !== Bs ? Bs : 0 : null,
          Es = null !== (Gs = null !== fs && void 0 !== fs ? fs : ss.harvestLevel(Xs)) && void 0 !== Gs ? Gs : 0;
        return (null !== rs ? Es <= rs : 0 === ss.harvestLevel(Xs)) ? null : Ox(ss, Es)
      }(cL, ss, ds, xs)
    }

    function vL(ss, ds) {
      return function(ss, ds, xs) {
        if (ds === ix[0]) return [(0, Is.ue)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, Is.M.whiteUiText)];
        const fs = xs.split("|")[0],
          Bs = ss.isBlock(fs) ? ss.displayName(fs) : void 0,
          Gs = "string" === typeof Bs ? Bs : Bs && "translationKey" in Bs ? `$t(${Bs.translationKey})` : fs;
        return [(0, Is.ue)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Gs
          }
        }, Is.M.whiteUiText), (0, Is.ue)({
          translationKey: `item:${(0,Is.Re)(ds)}`
        }, Is.M.yellowUiText)]
      }(cL, ss, ds)
    }
    const UL = "buildAFactory2Game:";
    const TL = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function yL(ss) {
      return ss.endsWith(" Ore")
    }
    const ZL = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      CL = [],
      AL = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: ZL,
        plan: null,
        atomic: CL
      },
      zL = "buildAFactory2Game:",
      aL = new Set(["Splitter", "Sorting Gate"]),
      lL = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class oL {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = ss, this.planAt = ds, this.tierOf = xs, this.Yr = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.er = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = AL, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(ss, ds, xs) {
        var fs, Bs, Gs;
        let Ys = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Xs = null !== (fs = null === (Bs = ss.dBs(ds)) || void 0 === Bs ? void 0 : Bs.name) && void 0 !== fs ? fs : null,
          rs = ss.isPlayerCrouching(ds),
          Es = 0 === xs ? null : this.resolve(ss, xs),
          qs = null !== Es && null !== Ys && aL.has(Es.rootName) && function(ss, ds) {
            return lL.some((xs => {
              let [fs, Bs] = xs;
              const Gs = ss.getBlockId(ds[0] + fs, ds[1], ds[2] + Bs);
              return 0 !== Gs && "Express Belt" === ss.getMetaInfo(Gs).rootName
            }))
          }(ss, Ys),
          Ns = this.updatePlan(0 === xs ? null : Ys),
          Ks = this.tierOf(),
          ws = null === Ys ? null : (0, WL.g)(xs),
          Ls = null !== ws && null !== Ys && (0, WL.h)(function(ss) {
            return (ds, xs, fs) => ss.getBlockId(ds, xs, fs)
          }(ss), Ys[0], Ys[1], Ys[2], ws),
          Vs = this.readAfloat(ss, xs, Ys);
        if (xs === this.Yr && Ls === this.missesMaker && Vs === this.afloat && Xs === this.er && rs === this.crouching && qs === this.express && Ks === this.tier && !Ns && (!this.targetsLive || !this.liveMoved(Ys))) return;
        this.Yr = xs, this.missesMaker = Ls, this.afloat = Vs, this.er = Xs, this.crouching = rs, this.express = qs;
        const Fs = qs && Es ? function(ss) {
          if (null === ss.info) return null;
          return ss.express ??= {
            ...ss.info,
            detail: `${zL}lookKeepsUpExpress`,
            detailItem: null
          }, ss.express
        }(Es) : null !== Es && Ls && null !== ws ? this.besideMaker(Es, xs, ws) : null !== Es && Vs ? this.hanging(Es) : null !== (Gs = null === Es || void 0 === Es ? void 0 : Es.info) && void 0 !== Gs ? Gs : null;
        this.tier = Ks;
        const is = Es && Fs ? function(ss, ds) {
          var xs, fs;
          const Bs = cs.f[ss];
          if (!ss.endsWith(" Ore") || "rock" !== (null === Bs || void 0 === Bs ? void 0 : Bs.harvestType) || 0 === Bs.harvestLevel) return null;
          const Gs = null !== (xs = Bs.harvestLevel) && void 0 !== xs ? xs : 0,
            Ys = ds ? vB.n[ds] : void 0;
          if ("rock" === (null === Ys || void 0 === Ys ? void 0 : Ys.harvests) && (null !== (fs = Ys.level) && void 0 !== fs ? fs : 0) >= Gs) return null;
          const Xs = (rs = Gs, Ox(cL, rs));
          var rs;
          if (null === Xs) return null;
          const Es = (0, Qf.d)(Xs),
            qs = /^[AEIOU]/.test(Xs) ? "An" : "";
          if ("rock" === (null === Ys || void 0 === Ys ? void 0 : Ys.harvests) && ds) return {
            key: `${zL}lookToolTooWeak${qs}`,
            er: (0, Qf.d)(ds),
            needed: Es
          };
          return {
            key: Xs === ix[0] ? `${zL}lookNeedAnyPickaxe` : `${zL}lookNeedPickaxe${qs}`,
            er: null,
            needed: Es
          }
        }(Es.rootName, Xs) : null;
        this.targetsLive = !0 === (null === Es || void 0 === Es ? void 0 : Es.live) && null !== Ys;
        let Os = null;
        this.targetsLive && Es && Ys && this.live && (this.livePos[0] = Ys[0], this.livePos[1] = Ys[1], this.livePos[2] = Ys[2], this.liveVersion = this.live.version(), Os = this.live.line(Es.rootName, Ys));
        const ps = null === Fs ? ZL : function(ss, ds, xs) {
            const fs = function(ss, ds, xs) {
              const fs = Rd(ss);
              if (null === fs) return null;
              const Bs = `${UL}lookPortMode_${fs}`,
                Gs = Ux(ds);
              if (Gs && xs) return {
                mode: null,
                detail: Bs,
                next: `${UL}lookWrenchPickUp`,
                nextState: null
              };
              const Ys = Sd(ss),
                Xs = null === Ys ? null : Rd(Ys);
              return null === Xs ? {
                mode: null,
                detail: Bs,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: Bs,
                next: Gs ? `${UL}lookWrenchNext` : `${UL}lookPortWrench`,
                nextState: `${UL}lookPortState_${Xs}`
              }
            }(ss, ds, xs);
            if (null !== fs) return fs;
            const Bs = Px(ss, ds, xs);
            return null === Bs.mode && null === Bs.next ? ZL : Bs
          }(ss.blockIdToBlockName(xs), Xs, rs),
          us = this.plan,
          gs = Es && Fs ? this.rowsOf(Es.rootName, Ks) : CL,
          es = this.snapshot;
        if (!(null === Fs ? !es.visible : es.visible && Fs === es.info && (Rs = is, Ss = es.tool, Rs === Ss || null !== Rs && null !== Ss && Rs.key === Ss.key && Rs.er === Ss.er && Rs.needed === Ss.needed) && function(ss, ds) {
            return ss === ds || null !== ss && null !== ds && ss.key === ds.key && JSON.stringify([ss.params, ss.keys]) === JSON.stringify([ds.params, ds.keys])
          }(Os, es.live) && function(ss, ds) {
            return ss.mode === ds.mode && ss.detail === ds.detail && ss.next === ds.next && ss.nextState === ds.nextState
          }(ps, es.wrench) && iK(us, es.plan) && gs === es.atomic)) {
          var Rs, Ss;
          this.snapshot = null === Fs ? {
            ...es,
            visible: !1
          } : {
            info: Fs,
            visible: !0,
            tool: is,
            live: Os,
            wrench: ps,
            plan: us,
            atomic: gs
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
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = AL, this.Yr = 0, this.er = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(ss, ds, xs) {
        if (null === xs || 0 === ds || !Xs() || !yL(this.resolve(ss, ds).rootName)) return !1;
        const fs = `${xs[0]},${xs[1]},${xs[2]},${ds}`,
          Bs = performance.now();
        return fs === this.afloatKey && Bs - this.afloatAt < mL ? this.afloat : (this.afloatKey = fs, this.afloatAt = Bs, function(ss, ds) {
          for (const [xs, fs, Bs] of TL) {
            const Gs = ds(ss[0] + xs, ss[1] + fs, ss[2] + Bs);
            if (void 0 === Gs || null !== Gs && !yL(Gs)) return !1
          }
          return !0
        }(xs, ((ds, xs, fs) => function(ss, ds, xs, fs) {
          if (!ss.isBlockInLoadedChunk(ds, xs, fs)) return;
          const Bs = ss.getBlockId(ds, xs, fs);
          return 0 === Bs ? null : ss.getMetaInfo(Bs).rootName
        }(ss, ds, xs, fs))))
      }
      liveMoved(ss) {
        var ds;
        const {
          livePos: xs
        } = this;
        return null === ss || ss[0] !== xs[0] || ss[1] !== xs[1] || ss[2] !== xs[2] || (null === (ds = this.live) || void 0 === ds ? void 0 : ds.version()) !== this.liveVersion
      }
      updatePlan(ss) {
        const ds = null === ss ? "" : ss.join(","),
          xs = performance.now();
        if (ds === this.planPos && xs - this.planMs < 250) return !1;
        this.planPos = ds, this.planMs = xs;
        const fs = null === ss ? null : this.planAt([ss[0], ss[1], ss[2]]),
          Bs = !iK(fs, this.plan);
        return this.plan = fs, Bs
      }
      besideMaker(ss, ds, xs) {
        let {
          info: fs
        } = ss;
        if (null === fs) return null;
        let Bs = this.besideMakerById.get(ds);
        if (void 0 === Bs) {
          const ss = "cryo" === xs ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          Bs = {
            ...fs,
            detail: `${zL}${ss}`,
            detailItem: null
          }, this.besideMakerById.set(ds, Bs)
        }
        return Bs
      }
      hanging(ss) {
        let {
          info: ds,
          rootName: xs
        } = ss;
        if (null === ds) return null;
        let fs = this.afloatByRoot.get(xs);
        return void 0 === fs && (fs = {
          ...ds,
          detail: `${zL}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(xs, fs)), fs
      }
      rowsOf(ss, ds) {
        if (null === ds) return CL;
        const xs = `${ss}|${ds}`;
        let fs = this.rowsByKey.get(xs);
        if (void 0 === fs) {
          const Bs = function(ss, ds) {
            var xs;
            if (!(ss in Rj)) return [];
            const fs = null !== (xs = Sj[ss]) && void 0 !== xs ? xs : [],
              Bs = new Map;
            for (const Ys of bJ(ss, ds))
              if ((fs.includes(Ys) || SJ(Ys.output) && eJ(Ys.output) > Jj(ss)) && eJ(Ys.output) <= ds) {
                var Gs;
                const ss = null !== (Gs = Bs.get(Ys.output)) && void 0 !== Gs ? Gs : [];
                ss.push(Ys.input), Bs.set(Ys.output, ss)
              } return cJ([...Bs], (ss => {
              let [ds] = ss;
              return -eJ(ds)
            })).map((ss => {
              let [ds, xs] = ss;
              return {
                output: ds,
                inputs: xs
              }
            }))
          }(ss, ds);
          fs = Bs.length > 0 ? Bs : CL, this.rowsByKey.set(xs, fs)
        }
        return fs
      }
      resolve(ss, ds) {
        const {
          rootId: xs,
          rootName: fs
        } = ss.getMetaInfo(ds), Bs = (0, Bd.n)(fs) ? ds : xs;
        let Gs = this.byRootId.get(Bs);
        const Ys = Xs();
        if (void 0 === Gs || Gs.nuclear !== Ys) {
          var rs;
          const xs = function(ss) {
            return bx(cL, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss)
          }(fs, ss.blockIdToBlockName(ds));
          Gs = {
            info: xs,
            rootName: fs,
            live: null !== xs && !0 === (null === (rs = this.live) || void 0 === rs ? void 0 : rs.handles(fs)),
            nuclear: Ys
          }, this.byRootId.set(Bs, Gs)
        }
        return Gs
      }
    }
    const mL = 500;
    const IL = (0, fs.memo)((function(ss) {
        var ds, xs;
        let {
          store: Bs
        } = ss;
        const {
          t: Gs
        } = (0, wf.I)(), [Ys, Xs] = (0, fs.useState)((() => Bs.get()));
        (0, fs.useEffect)((() => (Xs(Bs.get()), Bs.subscribe((() => {
          Xs(Bs.get())
        })))), [Bs]);
        const {
          openInGameMenuName: rs,
          openEverythingMenuName: Es,
          isTouchScreen: qs
        } = (0, Yf.o)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: Ns,
          tool: Ks,
          live: ws,
          wrench: Ls,
          atomic: Vs
        } = Ys, Fs = Ys.visible && null === rs && null === Es;
        if (null === Ns) return null;
        const is = null !== Ls.detail ? Gs(Ls.detail) : null !== (ds = Ys.plan) && void 0 !== ds && ds.ctrl ? Gs("buildAFactory2Game:lookPlanCtrl") : null !== Ns.detail ? Gs(Ns.detail, null === Ns.detailItem ? void 0 : {
          item: Gs(Ns.detailItem)
        }) : null;
        return (0, EJ.jsxs)("div", {
          className: Ef()("Baf2LookTarget", {
            Visible: Fs
          }),
          "aria-hidden": !Fs,
          children: [(0, EJ.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: Gs(Ns.name)
          }), null !== Ys.plan && (0, EJ.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Gs(Ys.plan.key, {
              kind: Gs(Ys.plan.kindKey),
              w: String(Ys.plan.w),
              h: String(Ys.plan.h),
              d: String(Ys.plan.d),
              count: String(Ys.plan.count)
            })
          }), void 0 !== (null === (xs = Ys.plan) || void 0 === xs ? void 0 : xs.why) && (0, EJ.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Gs(Ys.plan.why)
          }), null !== Ls.mode && (0, EJ.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Gs(Ls.mode)
          }), null !== Ks ? (0, EJ.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Gs(Ks.key, {
              item: Gs(Ks.needed),
              er: null === Ks.er ? "" : Gs(Ks.er)
            })
          }) : null !== ws ? (0, EJ.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Gs(ws.key, yY(Gs, ws))
          }) : null !== is && (0, EJ.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: is
          }), Vs.length > 0 && (0, EJ.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Gs("buildAFactory2Game:lookAtomicRecipes", {
              list: Vs.map((ss => {
                let {
                  output: ds,
                  inputs: xs
                } = ss;
                const fs = xs.length > 1 ? ` ${Gs("buildAFactory2Game:recipeMore",{count:String(xs.length-1)})}` : "";
                return `${Gs((0,Qf.d)(xs[0]))}${fs} \u2192 ${Gs((0,Qf.d)(ds))}`
              })).join(", ")
            })
          }), null !== Ls.next && (0, EJ.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Gs(Ls.next, {
              state: null === Ls.nextState ? "" : Gs(Ls.nextState),
              use: Gs(qs ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      QL = [],
      kL = [
        [0, -1, 0]
      ];

    function PL(ss) {
      const ds = [ss];
      for (let xs = 1; xs <= 4; xs++) xs > 1 && ds.push(`${ss}|meta|rot${xs}`), ds.push(`${ss}|meta|rot${xs}|Running`);
      return ds
    }

    function nL(ss, ds) {
      return [Math.floor(ss[0] / ds), Math.floor(ss[1] / ds), Math.floor(ss[2] / ds)]
    }

    function ML(ss, ds, xs) {
      return `${ss},${ds},${xs}`
    }

    function tL(ss) {
      const ds = ss.split("|")[0];
      if (!jd(ds)) return QL;
      const xs = Rj[ds];
      if (kj(xs)) return kL;
      const fs = Mw(ss);
      return Pj(xs) ? [
        [-fs[0], -fs[1], -fs[2]]
      ] : qf(xs) ? function(ss, ds) {
        const xs = ss[0] - 2 * ds[0],
          fs = ss[2] - 2 * ds[2],
          Bs = [];
        for (let Gs = -1; Gs <= 1; Gs++)
          for (let ds = -1; ds <= 1; ds++) Bs.push([xs + Gs, ss[1], fs + ds]);
        return Bs
      }([0, 0, 0], fs) : QL
    }
    const hL = [.5, .5, .5],
      DL = [.2, .8, .3],
      sV = [.45, 1, .5];
    class jV {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(ss) {
        this.indexed = !0;
        for (const ds of ij)
          for (const xs of PL(ds)) {
            const ds = ss.blockNameToBlockId(xs, !0),
              fs = tL(xs);
            null !== ds && fs.length > 0 && (this.offsetsList.push(fs), this.offsetsIndexById[ds] = this.offsetsList.length)
          }
      }
      onAfterRender(ss, ds) {
        this.indexed || this.index(ss);
        const xs = performance.now();
        if (xs - this.lastCheckMs < 100) return;
        this.lastCheckMs = xs, this.checks++;
        const fs = mN.e.SE,
          [Bs, Gs, Ys] = nL(ds, fs);
        let Xs = !1;
        const rs = [];
        let Es = 0;
        for (let qs = Bs - 2; qs <= Bs + 2; qs++)
          for (let ds = Gs - 1; ds <= Gs + 1; ds++)
            for (let Bs = Ys - 2; Bs <= Ys + 2; Bs++) {
              const Gs = Es++,
                Ys = ML(qs, ds, Bs),
                Ns = ss.getChunkVersion(qs, ds, Bs);
              let Ks = this.chunks.get(Ys);
              null !== Ns ? (Ks || (Ks = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Ys, Ks)), Ks.seenAt = this.checks, Ks.checkedVersion !== Ns && (Ks.checkedVersion = Ns, Xs = !0), Ks.scannedVersion !== Ns && xs - Ks.scannedAt >= 500 && rs.push({
                slot: Gs,
                entry: Ks,
                origin: [qs * fs, ds * fs, Bs * fs]
              })) : (Xs ||= void 0 !== Ks, this.chunks.delete(Ys))
            }
        this.scanDue(ss, rs) && (Xs = !0);
        for (const [qs, Ns] of this.chunks) Ns.seenAt !== this.checks && (Xs ||= Ns.machines.length > 0, this.chunks.delete(qs));
        for (const qs of this.chunks.values())
          for (const [ds, xs, fs] of qs.cellChunks)(Math.abs(ds - Bs) > 2 || Math.abs(xs - Gs) > 1 || Math.abs(fs - Ys) > 2) && this.watchCellChunk(ss, ds, xs, fs) && (Xs = !0);
        for (const [qs, Ns] of this.cellChunks) Ns.seenAt !== this.checks && this.cellChunks.delete(qs);
        Xs && this.refresh(ss)
      }
      dispose(ss) {
        this.clearMeshes(ss), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(ss, ds) {
        const xs = Math.max(ds.findIndex((ss => {
          let {
            slot: ds
          } = ss;
          return ds >= this.scanFrom
        })), 0);
        let fs = 96;
        for (let Bs = 0; Bs < ds.length; Bs++) {
          const {
            slot: Gs,
            entry: Ys,
            origin: Xs
          } = ds[(xs + Bs) % ds.length];
          if (fs -= this.scan(ss, Ys, Xs), fs <= 0) {
            this.scanFrom = Gs + 1;
            break
          }
        }
        return ds.length > 0
      }
      scan(ss, ds, xs) {
        let [fs, Bs, Gs] = xs;
        const Ys = mN.e.SE,
          Xs = this.hits;
        Xs.length = 0;
        const rs = ss.scanBlocks(fs, Bs, Gs, fs + Ys, Bs + Ys, Gs + Ys, this.offsetsIndexById, Xs),
          Es = [];
        for (let qs = 0; qs < Xs.length; qs += 4) Es.push({
          pos: [Xs[qs], Xs[qs + 1], Xs[qs + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Xs[qs + 3]] - 1]
        });
        return ds.machines = Es, ds.cellChunks = function(ss, ds) {
          const xs = new Set,
            fs = [];
          for (const {
              pos: Bs,
              offsets: Gs
            }
            of ss)
            for (const [ss, Ys, Xs] of Gs) {
              const Gs = nL([Bs[0] + ss, Bs[1] + Ys, Bs[2] + Xs], ds),
                rs = ML(...Gs);
              xs.has(rs) || (xs.add(rs), fs.push(Gs))
            }
          return fs
        }(Es, Ys), ds.scannedVersion = ds.checkedVersion, ds.scannedAt = performance.now(), Math.max(rs, 1)
      }
      watchCellChunk(ss, ds, xs, fs) {
        const Bs = ML(ds, xs, fs),
          Gs = ss.getChunkVersion(ds, xs, fs),
          Ys = this.cellChunks.get(Bs);
        return null === Gs ? this.cellChunks.delete(Bs) : (null === Ys || void 0 === Ys ? void 0 : Ys.version) === Gs ? (Ys.seenAt = this.checks, !1) : (this.cellChunks.set(Bs, {
          version: Gs,
          seenAt: this.checks
        }), !0)
      }
      refresh(ss) {
        const ds = function(ss, ds) {
            const xs = new Set,
              fs = [];
            for (const {
                pos: Bs,
                offsets: Gs
              }
              of ss)
              for (const [ss, Ys, Xs] of Gs) {
                const Gs = Bs[0] + ss,
                  rs = Bs[1] + Ys,
                  Es = Bs[2] + Xs,
                  qs = `${Gs},${rs},${Es}`;
                xs.has(qs) || (xs.add(qs), ds(Gs, rs, Es) && fs.push([Gs, rs, Es]))
              }
            return fs
          }([...this.chunks.values()].flatMap((ss => ss.machines)), ((ds, xs, fs) => ss.isBlockInLoadedChunk(ds, xs, fs) && 0 === ss.getBlockId(ds, xs, fs))),
          xs = ds.join(";");
        xs !== this.shownKey && (this.shownKey = xs, this.clearMeshes(ss), ds.length > 0 && (this.meshes = [this.build(ss, ds, !1), this.build(ss, ds, !0)]))
      }
      build(ss, ds, xs) {
        const fs = ds[0],
          Bs = [],
          Gs = [];
        for (const [Ys, Xs, rs] of ds)(0, IN.e)(Bs, Gs, [Ys - fs[0] + .5, Xs - fs[1] + .5, rs - fs[2] + .5], hL, xs);
        return ss.createGameMesh({
          positions: Bs,
          indices: Gs
        }, {
          rgb: xs ? sV : DL,
          alpha: .4
        }, fs)
      }
      clearMeshes(ss) {
        for (const ds of this.meshes) ss.disposeGameMesh(ds);
        this.meshes = []
      }
    }
    const dV = 1 / .6,
      xV = 200,
      fV = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      JV = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      BV = 2 * Math.PI / 3;
    class GV {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV;
        this.style = ss, this.particles = null, this.points = new Float32Array(800), this.budget = xV, this.lastMs = 0
      }
      static blade() {
        return new GV(JV)
      }
      hL(ss, ds) {
        const xs = Math.min(ds.arcStruck, ds.arcPoints.length);
        this.draw(ss, [ds.arcFrom, ...ds.arcPoints], ds.arcPoints.slice(0, xs))
      }
      onBlade(ss, ds) {
        const [xs, fs, Bs] = ds.bladeCentre, [Gs, Ys] = ds.bladeFacing, Xs = xs - 1.5 * Gs, rs = Bs - 1.5 * Ys, Es = Math.atan2(Ys, Gs), qs = [];
        for (let Ns = 0; Ns <= 8; Ns++) {
          const ss = Es - BV / 2 + BV * Ns / 8;
          qs.push([Xs + 2.5 * Math.cos(ss), fs, rs + 2.5 * Math.sin(ss)])
        }
        this.draw(ss, qs, ds.bladeStruck)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
      draw(ss, ds, xs) {
        if (!ss.particlesEnabled() || ds.length < 2) return;
        const fs = performance.now();
        this.budget = Math.min(xV, this.budget + (fs - this.lastMs) / 1e3 * xV), this.lastMs = fs;
        const Bs = [];
        let Gs = 0,
          Ys = ds[0];
        for (const is of ds.slice(1)) {
          const ss = Math.min(48, Math.round(Math.hypot(is[0] - Ys[0], is[1] - Ys[1], is[2] - Ys[2]) * this.style.perBlock));
          Bs.push([Ys, is, ss]), Gs += ss, Ys = is
        }
        const Xs = xs.length;
        Gs += 10 * Xs;
        const rs = Gs > this.budget ? this.budget / Gs : 1;
        if (0 === Gs || rs * Gs < 1) return;
        const Es = ds[0],
          [qs, Ns, Ks] = Es,
          ws = this.points;
        let Ls = 0;
        const Vs = (ss, ds, xs, fs) => {
          const Bs = 4 * Ls;
          ws[Bs] = ss - qs, ws[Bs + 1] = ds - Ns, ws[Bs + 2] = xs - Ks, ws[Bs + 3] = fs, Ls++
        };
        Bs.forEach(((ss, ds) => {
          let [xs, fs, Bs] = ss;
          const Gs = Math.min(Math.floor(Bs * rs), xV - Ls),
            Ys = Math.hypot(fs[0] - xs[0], fs[1] - xs[1], fs[2] - xs[2]),
            Xs = 0 === ds && Ys > 0 ? Math.min(.5, .1 * Ys) / Ys : 0;
          for (let rs = 0; rs < Gs; rs++) {
            const ss = Xs + (rs + .5) / Gs * (1 - Xs);
            Vs(xs[0] + (fs[0] - xs[0]) * ss, xs[1] + (fs[1] - xs[1]) * ss, xs[2] + (fs[2] - xs[2]) * ss, .15)
          }
        }));
        const Fs = Math.floor(10 * rs);
        for (let is = 0; is < Xs; is++) {
          const [ss, ds, fs] = xs[is];
          for (let xs = 0; xs < Fs && Ls < xV; xs++) Vs(ss, ds, fs, 2.5)
        }
        this.budget -= Ls, this.particles ??= ss.createParticles(function(ss) {
          const [ds, xs] = ss.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: ss.life[0] / dV,
            maxLifeTime: ss.life[1] / dV,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [ds[0], ds[1], ds[2], 1],
              maxColor: [xs[0], xs[1], xs[2], 1]
            }, {
              timeFraction: 1,
              minColor: [ds[0], ds[1], ds[2], 0],
              maxColor: [xs[0], xs[1], xs[2], 0]
            }],
            blendMode: wG.f.Add
          }
        }(this.style), {
          pos: Es
        }), this.particles.emitPoints(Es, ws, Ls)
      }
    }
    const YV = new Set(["Sky Spring"]);

    function XV(ss, ds, xs) {
      const fs = ss.split("|")[0];
      return "Air" !== ds || xs || ! function(ss) {
        const ds = ss.split("|")[0];
        return void 0 !== hj[ds] || YV.has(ds)
      }(fs) ? null : ss
    }
    class rV {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(ss) {
        const ds = ss - this.lastTapAt >= 300;
        return this.lastTapAt = ss, ds
      }
    }
    class EV {
      constructor() {
        this.presses = new rV, this.predicted = null
      }
      tap(ss, ds) {
        const xs = this.presses.isNewPress(ds);
        return xs && (this.predicted = {
          station: ss,
          at: ds
        }), xs
      }
      consumeServerOpen(ss, ds) {
        const xs = this.predicted;
        return !(null === xs || xs.station !== ss || ds - xs.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class qV {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(ss, ds) {
        return ss && (this.thrustAt = ds), ds - this.thrustAt < 200
      }
    }
    const NV = [.1, .05, .1],
      KV = {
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
        blendMode: wG.f.OneOne
      };
    class wV {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new qV, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      hL(ss, ds) {
        for (const [xs, fs] of ds.baf2JetFlames) ss.isLocalPlayer(xs) || (fs ? this.lit.add(xs) : this.lit.delete(xs))
      }
      onAfterRender(ss, ds) {
        const xs = performance.now(),
          fs = this.hold.lit(this.selfThrusting(ss, ds), xs);
        for (const [Bs, Gs] of this.flames)(Bs === ds ? fs : this.lit.has(Bs)) || this.setEmitting(Gs, !1), Bs === ds || ss.getPositionView(Bs) ? !Gs.emitting && xs - Gs.offAt >= 1300 && (Gs.particles.stop(), this.flames.delete(Bs)) : (Gs.particles.dispose(), this.flames.delete(Bs), this.lit.delete(Bs));
        fs && this.draw(ss, ds, ds);
        for (const Bs of this.lit) this.draw(ss, ds, Bs)
      }
      dispose() {
        for (const ss of this.flames.values()) ss.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(ss, ds) {
        var xs;
        const fs = ss.getLocalPlayerMovement();
        return !!fs && (null !== (Bs = {
          option: null !== (xs = ss.getClientOption(ds, "jumpHoldThrust")) && void 0 !== xs ? xs : null,
          jumping: fs.jumpHeld,
          onGround: fs.onGround,
          alive: ss.isAlive(ds)
        }).option && Bs.option.maxUpSpeed >= 0 && Bs.jumping && !Bs.onGround && Bs.alive);
        var Bs
      }
      draw(ss, ds, xs) {
        var fs, Bs;
        const Gs = this.pos;
        if (!ss.readDrawnPosition(xs, Gs)) return;
        const Ys = ss.readDrawnPosition(ds, this.camera) ? this.camera : Gs;
        if (!((Gs[0] - Ys[0]) ** 2 + (Gs[1] - Ys[1]) ** 2 + (Gs[2] - Ys[2]) ** 2 < 1600) || !ss.particlesEnabled()) {
          const ss = this.flames.get(xs);
          return void(ss && this.setEmitting(ss, !1))
        }
        const Xs = null !== (fs = this.flames.get(xs)) && void 0 !== fs ? fs : this.create(ss, xs, Gs),
          rs = null !== (Bs = ss.getDrawnHeading(xs)) && void 0 !== Bs ? Bs : 0,
          Es = this.at;
        Es[0] = Gs[0] - .35 * Math.sin(rs), Es[1] = Gs[1] + 1.05, Es[2] = Gs[2] - .35 * Math.cos(rs), Xs.particles.moveTo(Es), this.setEmitting(Xs, !0)
      }
      setEmitting(ss, ds) {
        ss.emitting !== ds && (ss.emitting = ds, ds || (ss.offAt = performance.now()), ss.particles.setEmitRate(ds ? 60 : 0))
      }
      create(ss, ds, xs) {
        const fs = {
          particles: ss.createParticles(KV, {
            pos: xs,
            half: NV
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(ds, fs), fs
      }
    }

    function LV(ss) {
      return "Reactor Frame" === td("reactor", ss)
    }

    function VV(ss) {
      return Hd("reactor", ss) && !LV(ss) && (ss.startsWith("Reactor Glass") || ss.startsWith("Reactor Port"))
    }
    const FV = "baf2Goal";
    class iV {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [uf.k.subscribe("setDirectionArrow", (ss => {
          let {
            id: ds,
            position: xs
          } = ss;
          ds === FV && (this.goal = xs, this.checkedAt = -1 / 0)
        })), uf.k.subscribe("clearDirectionArrow", (ss => {
          let {
            id: ds
          } = ss;
          null !== ds && ds !== FV || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const ss of this.subs) uf.k.unsubscribe(ss)
      }
      sideOf(ss, ds, xs, fs) {
        const Bs = this.goal;
        if (!Bs) return 0;
        xs - this.checkedAt > 1e3 && (this.checkedAt = xs, this.open = function(ss, ds) {
          const [xs, fs, Bs] = ss.map(Math.floor);
          if (!VV(ds(xs, fs, Bs))) return null;
          for (const [Gs, Ys] of [
              [1, 0],
              [0, 1]
            ]) {
            const ss = ds(xs + Gs, fs, Bs + Ys),
              Xs = ds(xs - Gs, fs, Bs - Ys);
            if (LV(Xs) && VV(ss)) return [Gs, 0, Ys];
            if (LV(ss) && VV(Xs)) return [0 - Gs, 0, 0 - Ys]
          }
          return null
        }(Bs, ((ds, xs, fs) => ss.blockIdToBlockName(ss.getBlockId(ds, xs, fs)))));
        const Gs = this.open;
        if (!Gs) return 0;
        const Ys = fs(Bs);
        if (Math.abs(Ys.x - ds.x) > .05 || Math.abs(Ys.y - ds.y) > .05) return 0;
        const Xs = fs([Bs[0] + Gs[0], Bs[1], Bs[2] + Gs[2]]).x - Ys.x;
        return Math.abs(Xs) < .3 ? 0 : Xs > 0 ? 1 : -1
      }
    }
    class OV {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new iV, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.UK = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.Qp = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((ss => {
          for (const ds of ss) ds.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(ds.target, ds.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.UK || this.clear()
        }, window.addEventListener("resize", this.Qp)
      }
      onAfterRender(ss, ds) {
        var xs;
        this.api = ss, this.project = null !== (xs = null === ds || void 0 === ds ? void 0 : ds.projectWorldPosToScreenPos) && void 0 !== xs ? xs : null, this.queued || this.UK || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.UK = !0;
        for (const ss of this.moved.keys()) ss.style.transform = "";
        this.moved.clear();
        for (const ss of this.sideLabels.keys()) ss.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.Qp)
      }
      clear() {
        for (const Gs of this.moved.keys()) Gs.isConnected || this.moved.delete(Gs);
        for (const Gs of this.sideLabels.keys()) Gs.isConnected || this.sideLabels.delete(Gs);
        if (0 === this.arrows.length) return;
        const ss = performance.now(),
          ds = ss - this.refreshedAt > 1e3;
        ds && (this.refreshedAt = ss, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const xs = this.trackerBox(),
          fs = this.barsBox(),
          Bs = this.toastBox(ds);
        (xs || fs || Bs) && ds && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Gs = 0; Gs < this.arrows.length; Gs++) {
          const ds = this.arrows[Gs];
          this.labelOffsets.set(ds, this.runLabelAside(ds, ss));
          const Ys = (xs ? this.shiftLeftOf(ds, xs) : 0) || this.shiftOnScreen(ds),
            Xs = Math.min(fs ? this.liftAbove(ds, fs, Ys) : 0, Bs ? this.liftAbove(ds, Bs, Ys) : 0),
            rs = this.moved.get(ds);
          if (0 !== Ys || 0 !== Xs) {
            const ss = 0 === Xs ? `translateX(${Ys}px)` : `translate(${Ys}px, ${Xs}px)`;
            rs !== ss && (ds.style.transform = ss, this.moved.set(ds, ss))
          } else void 0 !== rs && (ds.style.transform = "", this.moved.delete(ds))
        }
      }
      trackerBox() {
        var ss, ds;
        const xs = null !== (ss = this.tracker) && void 0 !== ss && ss.isConnected ? this.tracker : null !== (ds = this.trackers[0]) && void 0 !== ds ? ds : null;
        if (xs !== this.tracker && this.watch(xs), this.boxStale && xs) {
          var fs, Bs, Gs;
          this.boxStale = !1;
          const ss = xs.closest(".NoRoom") ? null : xs.getBoundingClientRect(),
            ds = ss && ss.width > 0 ? null === (fs = this.hud) || void 0 === fs ? void 0 : fs.getBoundingClientRect() : void 0,
            Ys = ss && ds ? Math.max(ss.top, ds.top) : null !== (Bs = null === ss || void 0 === ss ? void 0 : ss.top) && void 0 !== Bs ? Bs : 0,
            Xs = ss && ds ? Math.min(ss.bottom, ds.bottom) : null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.bottom) && void 0 !== Gs ? Gs : 0;
          this.box = ss && ss.width > 0 && Xs > Ys ? {
            left: ss.left,
            top: Ys,
            right: ss.right,
            bottom: Xs
          } : null
        }
        return xs ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var ss;
          this.barsStale = !1;
          const ds = null === (ss = this.statBars[0]) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
          this.bars = ds && ds.width > 0 && ds.height > 0 ? {
            left: ds.left,
            top: ds.top,
            right: ds.right,
            bottom: ds.bottom
          } : null
        }
        return this.bars
      }
      toastBox(ss) {
        var ds;
        const xs = null !== (ds = this.toasts[0]) && void 0 !== ds ? ds : null;
        if (xs !== this.toastEl || ss && xs) {
          this.toastEl = xs;
          const ss = null === xs || void 0 === xs ? void 0 : xs.getBoundingClientRect();
          this.toast = ss && ss.width > 0 && ss.height > 0 ? {
            left: ss.left,
            top: ss.top,
            right: ss.right,
            bottom: ss.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(ss, ds, xs) {
        var fs;
        const Bs = this.anchorOf(ss);
        if (!Bs) return 0;
        const Gs = Bs.x + xs + (null !== (fs = this.labelOffsets.get(ss)) && void 0 !== fs ? fs : 0),
          {
            halfWidth: Ys,
            labelled: Xs
          } = this.extentOf(ss),
          rs = Bs.y + this.em * (Xs ? 6.2 : 3);
        return rs < ds.top - 6 || Gs + Ys < ds.left - 6 || Gs - Ys > ds.right + 6 ? 0 : ds.top - 6 - rs
      }
      watch(ss) {
        var ds, xs;
        this.tracker && this.sizes.unobserve(this.tracker), null === (ds = this.hud) || void 0 === ds || ds.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ss, this.hud = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.closest(".Baf2QuestHud")) && void 0 !== xs ? xs : null, this.box = null, this.boxStale = !0, ss && this.sizes.observe(ss), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(ss, ds) {
        var xs;
        const fs = this.anchorOf(ss);
        if (!fs) return 0;
        const {
          y: Bs
        } = fs, Gs = fs.x + (null !== (xs = this.labelOffsets.get(ss)) && void 0 !== xs ? xs : 0), Ys = this.em, {
          halfWidth: Xs,
          labelled: rs
        } = this.extentOf(ss), Es = Bs - Ys, qs = Gs + Xs;
        return Bs + Ys * (rs ? 6.2 : 3) < ds.top || Es > ds.bottom || qs < ds.left - 6 || Gs - Xs > ds.right ? 0 : Math.max(ds.left - 6 - qs, 6 - (Gs - Xs))
      }
      shiftOnScreen(ss) {
        var ds;
        const xs = this.anchorOf(ss);
        if (!xs) return 0;
        const {
          halfWidth: fs
        } = this.extentOf(ss), Bs = xs.x + (null !== (ds = this.labelOffsets.get(ss)) && void 0 !== ds ? ds : 0), Gs = Bs + fs - (this.innerWidth - 6);
        return Gs > 0 ? -Gs : Math.max(0, 6 - (Bs - fs))
      }
      runLabelAside(ss, ds) {
        var xs;
        let fs = null;
        for (let Ys = 0; Ys < ss.children.length; Ys++) ss.children[Ys].classList.contains("DirectionArrowLabel") && (fs = ss.children[Ys]);
        if (!fs) return 0;
        const Bs = ss.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ss) : null,
          Gs = (Bs && this.api ? this.side.sideOf(this.api, {
            x: Bs.x / this.innerWidth * 100,
            y: Bs.y / this.innerHeight * 100
          }, ds, this.project) : 0) * this.halfWidthOf(fs);
        return Gs !== (null !== (xs = this.sideLabels.get(fs)) && void 0 !== xs ? xs : 0) && (fs.style.transform = 0 === Gs ? "" : `translateX(-50%) translateX(${Gs}px)`, 0 === Gs ? this.sideLabels.delete(fs) : this.sideLabels.set(fs, Gs)), Gs
      }
      extentOf(ss) {
        let ds = this.em,
          xs = !1;
        for (let fs = 0; fs < ss.children.length; fs++) {
          const Bs = ss.children[fs],
            Gs = Bs.classList.contains("DirectionArrowLabel");
          xs ||= Gs, (Gs || Bs.classList.contains("DirectionArrowDistance")) && (ds = Math.max(ds, this.halfWidthOf(Bs)))
        }
        return {
          halfWidth: ds,
          labelled: xs
        }
      }
      halfWidthOf(ss) {
        let ds = this.halfWidths.get(ss);
        return void 0 === ds && (ds = ss.offsetWidth / 2, this.halfWidths.set(ss, ds), this.sizes.observe(ss), this.labels.add(ss)), ds
      }
      forgetGoneLabels() {
        for (const ss of this.labels) ss.isConnected || (this.sizes.unobserve(ss), this.halfWidths.delete(ss), this.labels.delete(ss))
      }
      anchorOf(ss) {
        const ds = ss.style.translate,
          xs = this.anchors.get(ss);
        if (xs && xs.translate === ds && xs.innerWidth === this.innerWidth && xs.innerHeight === this.innerHeight) return xs;
        const fs = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(ds);
        if (!fs) return null;
        const Bs = {
          translate: ds,
          x: parseFloat(fs[1]) / 100 * this.innerWidth,
          y: parseFloat(fs[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(ss, Bs), Bs
      }
    }
    const pV = "Baf2ArrowText";

    function uV(ss, ds) {
      const xs = ss.rows.find((ss => ss.current));
      return vs(ss.tutorial) && null !== xs && void 0 !== xs && xs.item && yf(xs) && bs(xs.item).includes(ds) ? xs.item : null
    }
    const gV = new class {
      constructor(ss) {
        this.select = ss, this.picks = new Map
      }
      open(ss, ds, xs) {
        const fs = uV(ds, ss);
        null !== fs && this.RN(ss, fs, xs)
      }
      follow(ss, ds) {
        if (Xs())
          for (const [xs, {
              item: fs,
              had: Bs
            }] of this.picks) {
            const Gs = uV(ss, xs);
            Gs !== fs && (null !== Gs && ds(fs) > Bs ? this.RN(xs, Gs, ds) : this.picks.delete(xs))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      RN(ss, ds, xs) {
        this.picks.set(ss, {
          item: ds,
          had: xs(ds)
        }), this.select(ss, ds)
      }
    }(gf.m);

    function eV(ss) {
      return ds => {
        let xs = 0;
        for (const fs of ss.getInventoryItems())(null === fs || void 0 === fs ? void 0 : fs.name) === ds && (xs += null === fs.amount ? 1 : Math.max(fs.amount, 0));
        return xs
      }
    }

    function RV(ss, ds, xs, fs) {
      ss.getClientOption(ds, "canCraft") && "inventory" !== Yf.c.get("openInGameMenuName") && (gV.open(xs, fs.get(), eV(ss)), uf.k.EE("toggleMenu", `inventory|${xs}`))
    }
    let SV = null,
      bV = !1;

    function WV(ss) {
      const ds = (0, rJ.b)();
      ss === SV && ds === bV || (SV = ss, bV = ds, (0, gf.q)(function(ss, ds) {
        const xs = new Map;
        for (let fs = ss + 1; fs <= Bs.length; fs++) {
          const Bs = HJ(fs, ss, ds);
          if (Bs)
            for (const ds of is(fs).unlocks) xs.set(ds, {
              ...Bs,
              stepsAway: fs - ss
            })
        }
        return xs
      }(ss, ds)))
    }

    function cV() {
      return (0, gf.s)(cJ(Object.keys(Ss), eJ)), () => {
        (0, gf.s)([])
      }
    }

    function HV(ss, ds, xs) {
      var fs, Bs;
      const Gs = ss.getTargetedBlock();
      if (!Gs || ! function(ss, ds, xs) {
          if ("Chest" !== ds) return !1;
          const fs = ss.split("|")[0];
          if (!jd(fs) || 0 === Rj[fs].outputSlots.length) return !1;
          const Bs = Mw(ss);
          return xs[0] === Bs[0] && xs[1] === Bs[1] && xs[2] === Bs[2]
        }(xs, null === (fs = ss.dBs(ds)) || void 0 === fs ? void 0 : fs.name, Gs.normal)) return !1;
      const [Ys, Xs, rs] = Gs.OL, Es = ss.getBlockId(Ys, Xs, rs);
      return 0 === Es || !0 === (null === (Bs = cs.f[Es]) || void 0 === Bs ? void 0 : Bs.canBePlacedOver)
    }
    var vV = xs(39488);
    const UV = new Set(Gd.e);
    class TV {
      constructor(ss) {
        this.toasts = ss, this.lastAt = -1 / 0
      }
      onAltAction(ss, ds, xs) {
        const fs = ss.getTargetedBlock();
        if (!fs || function(ss) {
            const ds = ss.split("|")[0];
            return jd(ds) || null !== Vx(ds) || es(ds) || Gd.e.includes(ds)
          }(xs) && !UV.has(xs.split("|")[0])) return;
        const Bs = ss.dBs(ds);
        if (!Bs || !UV.has(Bs.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Gs = Bs.typeObj.id,
          [Ys, Xs, rs] = fs.OL,
          Es = ss.getBlockId(Ys, Xs, rs),
          qs = cs.f[Es];
        (0 === Es || null !== qs && void 0 !== qs && qs.UN || null !== qs && void 0 !== qs && qs.canBePlacedOver) && ss.isSolidToPlayerBlockId(Gs) && ss.canModifyBlockAt(Ys, Xs, rs) && ss.uJs(Ys, Xs, rs, Gs) && !ss.uJs(Ys, Xs, rs, Gs, ds) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, Is.ue)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, Is.M.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class yV {
      constructor(ss) {
        this.show = ss, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(ss, ds, xs) {
        var fs;
        if (!ds) return this.started = null, void this.gatedThisHold.clear();
        if (!ss) return void(this.started = null);
        const Bs = `${ss.x},${ss.y},${ss.z},${ss.er}`;
        if (Bs === this.started) return;
        this.started = Bs;
        const Gs = Wx(ss.y) ? HL(ss.block, ss.er, ss.level) : null;
        if (null === Gs || this.gatedThisHold.has(Bs)) return;
        this.gatedThisHold.add(Bs);
        const Ys = ss.block.split("|")[0];
        xs - (null !== (fs = this.hintedAt.get(Ys)) && void 0 !== fs ? fs : -1 / 0) < 5e3 || (this.hintedAt.set(Ys, xs), this.show({
          baf2ToastText: vL(Gs, ss.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var ZV = xs(31);

    function CV(ss, ds) {
      const xs = [...ss.baf2CoreBankPaused];
      for (const [Bs] of ss.baf2CoreBanked) xs.push(Bs);
      for (const Ys of Bs) {
        for (const {
            item: ss
          }
          of Ys.cost) xs.push(ss);
        for (const ss of Ys.newDeposits) xs.push(ss.block);
        for (const ss of Ys.unlocks) xs.push(ss, Ws(ss));
        Ys.reward && xs.push(Ys.reward);
        for (const {
            item: ss
          }
          of null !== (fs = null === (Gs = Ys.charge) || void 0 === Gs ? void 0 : Gs.items) && void 0 !== fs ? fs : []) {
          var fs, Gs;
          xs.push(ss)
        }
      }
      return {
        message: ss,
        itemNames: ds([...new Set(xs)])
      }
    }
    const AV = "baf2MultiblockGuide";
    const zV = new Map;
    const aV = function(ss, ds, xs, Bs) {
      let {
        localPlayerId: Gs
      } = Bs;
      const Ys = new tB,
        Xs = new Tq,
        Es = new lq,
        qs = new zq(Es),
        Ns = (ss, ds) => {
          ds ? qs.observe(ss) : qs.unobserve(ss)
        },
        Ks = new Aq,
        ws = new mq(Ns),
        Ls = ss => ws.covers(ss),
        Vs = new XN;
      let Fs;
      const is = new FB(((ss, ds) => {
          Fs.sendMessageToServer(ss, ds)
        })),
        Os = () => {
          is.send("baf2QuestBookRequest", null)
        },
        us = ss => {
          is.send(Us, ss)
        },
        gs = ss => function(ss, ds, xs) {
          const fs = {};
          for (const Bs of xs) {
            let xs = zV.get(Bs);
            void 0 === xs && (xs = ss.getItemStat(ds, Bs, "displayName"), zV.set(Bs, xs)), fs[Bs] = xs
          }
          return fs
        }(Fs, Gs, ss),
        Rs = new Wf(Os),
        Ss = new ON((() => Yf.c.get("loadingOverlayVisible"))),
        bs = new xr(is, Rs, Ss),
        Ws = new RN,
        Hs = new TV(Ss),
        vs = new yV((ss => {
          Ss.show(ss, ss.baf2ToastMs)
        })),
        ys = new yN(Ns),
        Zs = new JL(ys),
        Cs = new rB,
        As = new bL,
        zs = new yB,
        as = new oN({
          read: () => !1 !== ZV.i.getItem(AV),
          write: ss => {
            ZV.i.setItem(AV, ss)
          }
        }),
        ls = new NK(as),
        os = new LK(as),
        ms = new CK(as, (ss => function(ss, ds) {
          const xs = UG(ds.w, ds.h, ds.d),
            fs = new Uint8Array(xs);
          for (let Bs = 0; Bs < xs; Bs++) {
            const xs = YK(ss, Qd(ds, Md(ds, Bs)));
            fs[Bs] = null === xs ? 0 : WG(xs)
          }
          return fs
        }(Fs, ss)), us),
        ks = new AK(as, us),
        Ps = new yK,
        ns = (ss, ds) => {
          let [xs, fs, Bs] = ss;
          Ps.answered(ds) || Ss.show({
            baf2ToastText: [(0, Is.ue)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: xs,
                h: fs,
                d: Bs
              }
            }, Is.M.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      ms.onSizeNotTaken(ns), ks.onSizeNotTaken(ns);
      const Ms = new oK,
        ts = new pw(as),
        sj = new gw,
        jj = new Zw(sj),
        dj = new Pw,
        fj = new BL,
        Jj = new LL(fj),
        Bj = new SL(fj),
        Xj = fj.lookSource(),
        rj = new oL({
          handles: ss => Xj.handles(ss) || ss === Qs,
          line: (ss, ds) => ss === Qs ? function(ss, ds, xs) {
            var fs;
            const Bs = Ds(null === (fs = ds.at(xs)) || void 0 === fs ? void 0 : fs.item);
            return null === Bs ? {
              key: `${zL}lookFarmEmpty`
            } : {
              key: ss.blockIdToBlockName(ss.getBlockId(xs[0], xs[1], xs[2])).endsWith("|Running") ? `${zL}lookFarmRunning` : `${zL}lookFarmWaiting`,
              keys: {
                mob: hs(Bs)
              }
            }
          }(Fs, ys, ds) : Xj.line(ss, ds),
          version: () => Xj.version() + ys.version()
        }, (ss => FK(as.all(), ss, (ss => YK(Fs, ss)))), (() => Rs.get().tier)),
        Ej = new Bw,
        qj = new jV,
        Kj = new GV,
        wj = GV.blade(),
        Lj = new wV,
        Vj = new WN,
        Fj = new OV,
        Oj = new EV,
        pj = new rV;
      let uj = -1 / 0,
        gj = -1 / 0,
        ej = -1 / 0;
      const Sj = () => {
          is.send(xj, {
            baf2IslandsAction: "close"
          }), ej = Date.now()
        },
        bj = [];

      function Wj(ss) {
        var ds, xs, fs, Bs, Gs, Ys, rs;
        "core" === (null === (ds = Xs.get()) || void 0 === ds ? void 0 : ds.kind) && "core" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && is.send(ps, {
          baf2CoreAction: "close"
        }), "power" === (null === (xs = Xs.get()) || void 0 === xs ? void 0 : xs.kind) && "power" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && is.send("baf2PowerClose", null), "water" === (null === (fs = Xs.get()) || void 0 === fs ? void 0 : fs.kind) && "water" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && is.send(Gj.E, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (Bs = Xs.get()) || void 0 === Bs ? void 0 : Bs.kind) && "terminal" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && is.send(Yj, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (Gs = Xs.get()) || void 0 === Gs ? void 0 : Gs.kind) && "islands" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Sj();
        const Es = fj.getStatus();
        "collider" === (null === (Ys = Xs.get()) || void 0 === Ys ? void 0 : Ys.kind) && "collider" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Es && is.send(Nj, {
          baf2ColAt: Es.baf2ColAt,
          baf2ColAction: "close"
        });
        const qs = ss => "reactor" === ss || "battery" === ss;
        if (qs(null === (rs = Xs.get()) || void 0 === rs ? void 0 : rs.kind) && !qs(null === ss || void 0 === ss ? void 0 : ss.kind)) {
          var Ns, Ks, ws;
          const ss = "reactor" === (null === (Ns = Xs.get()) || void 0 === Ns ? void 0 : Ns.kind) ? null === (Ks = ms.get()) || void 0 === Ks ? void 0 : Ks.status.baf2RxAt : null === (ws = ks.get()) || void 0 === ws ? void 0 : ws.status.baf2BatAt;
          ss && us(Ts(ss, "close"))
        }
        "quests" === (null === ss || void 0 === ss ? void 0 : ss.kind) && Os(), Xs.set(ss), null === ss && Ws.release()
      }

      function cj() {
        (0, Gf.p)(), Wj(null)
      }
      let Hj = new Set,
        vj = !1;
      const Uj = {
        onCreate: ss => {
          Fs = ss, Fs.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const ds of ij) {
            const ss = Rj[ds].inputSlots ? qG(Ys) : XG(ds, Ys, Cs, is);
            bj.push((0, Jf.h)(ds, ss))
          }
          bj.push((0, Gf.P)((0, fs.createElement)(fs.Fragment, null, (0, fs.createElement)(kq, {
            controller: ws
          }), (0, fs.createElement)(AN, {
            store: ys
          }), (0, fs.createElement)(IL, {
            store: rj
          }), (0, fs.createElement)(FN, {
            store: Rs
          }), (0, fs.createElement)(gN, {
            store: Ss
          }), (0, fs.createElement)(SN, {
            store: Ws
          }), (0, fs.createElement)(HN, {
            store: Vj
          }), (0, fs.createElement)(lK, {
            store: Ms
          }), (0, fs.createElement)(ew, {
            store: sj
          })), {
            content: (0, fs.createElement)(yq, {
              requests: is,
              store: Xs,
              power: Cs,
              water: zs,
              reactor: ms,
              battery: ks,
              collider: fj,
              terminal: As,
              quests: Rs,
              tutorial: bs,
              close: Gf.q,
              leave: () => {
                Ws.dropHeld(), (0, Gf.p)()
              },
              askIslands: () => {
                ej = -1 / 0, uj = Date.now(), is.send(xj, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, Gf.p)(), Yf.c.set({
                  openEverythingMenuName: xd.u.SOCIAL
                })
              },
              showCore: ss => {
                Wj({
                  kind: "core",
                  core: ss
                }), is.send(ps, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Wj(null)
            }
          })), bj.push((0, Bf.x)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Wj({
                kind: "quests"
              }), (0, Gf.D)()
            }
          })), bj.push(function(ss, ds) {
            let xs = null,
              fs = () => {};
            const Bs = ds => {
              var Bs;
              let {
                tutorial: Gs,
                tutorialKnown: Ys
              } = ds;
              (null === (Bs = xs) || void 0 === Bs ? void 0 : Bs.tutorial) === Gs && xs.tutorialKnown === Ys || (xs = {
                tutorial: Gs,
                tutorialKnown: Ys
              }, fs = (0, Bf.x)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: jr[Gs],
                icon: {
                  kind: "icon",
                  name: sr[Gs]
                },
                iconOnly: !0,
                disabled: !Ys,
                className: "Baf2TutorialButton",
                onClick: () => {
                  ss.next()
                }
              }))
            };
            Bs(ds.get());
            const Gs = uf.k.subscribe(Rf, Bs);
            return () => {
              uf.k.unsubscribe(Gs), fs()
            }
          }(bs, Rs)), vj = !1, bj.push((0, rJ.f)((() => {
            null !== SV && WV(SV)
          }))), bj.push(cV()), bj.push(function() {
            const ss = uf.k.subscribe(Rf, mf),
              ds = () => {
                if (of) {
                  const ss = of;
                  of = null, (0, gf.r)(ss)
                }
              },
              xs = uf.k.subscribe("toggleMenu", (ss => {
                "inventory" === (null === ss || void 0 === ss ? void 0 : ss.split("|")[0]) && ds()
              })),
              fs = uf.k.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
                "inventory" === ss && ds()
              }));
            return () => {
              uf.k.unsubscribe(ss), uf.k.unsubscribe(xs), uf.k.unsubscribe(fs)
            }
          }()), bj.push(function(ss) {
            const ds = eV(ss),
              xs = uf.k.subscribe(Rf, (ss => {
                gV.follow(ss, ds)
              }));
            return () => {
              uf.k.unsubscribe(xs), gV.clear()
            }
          }(Fs)), bj.push(function() {
            const ss = document.documentElement,
              ds = (0, EN.c)(".InvenBodyRight", [], (() => {
                const ds = document.querySelector(".InvenBodyRight");
                ds && ss.style.setProperty("--baf2-backpack-width", `${ds.offsetWidth}px`)
              }));
            return () => {
              ds(), ss.style.removeProperty("--baf2-backpack-width")
            }
          }()), bj.push(function() {
            const ss = document.documentElement;
            return ss.classList.add(pV), () => {
              ss.classList.remove(pV)
            }
          }()), bj.push((() => {
            qs.dispose(), Es.dispose()
          })), Vs.start(Fs), bj.push((() => {
            Vs.dispose(), Lj.dispose(), Zs.dispose()
          }))
        },
        onClose: () => {
          (0, gf.r)([]), of = null, lf = new Set, SV = null, (0, gf.q)(new Map), zV.clear();
          for (const ss of bj) ss();
          Rs.dispose(), rj.dispose(), Ss.dispose(), Ws.dispose(), Ej.dispose(), qj.dispose(Fs), ls.dispose(Fs), os.dispose(Fs), ts.dispose(Fs), jj.dispose(Fs), sj.dispose(), dj.dispose(), as.dispose(), ms.dispose(), ks.dispose(), Ms.dispose(), Kj.dispose(), wj.dispose(), Vj.dispose(), Jj.dispose(Fs), Bj.dispose(Fs), fj.dispose(), Fj.dispose()
        },
        onAfterRender: (ss, ds) => {
          var xs, fs, Bs;
          try {
            Vs.onAfterRender(ds)
          } catch (Es) {
            console.error("Error drawing BAF2 belt items", Es)
          }
          try {
            Lj.onAfterRender(Fs, Gs)
          } catch (Es) {
            console.error("Error drawing BAF2 jet flames", Es)
          }
          vj || (vj = !0, is.send("baf2ClientReady", null));
          const Ys = Fs.getPositionView(Gs);
          ws.onAfterRender(ds, Ys, Ks), ys.onAfterRender(ds, Ys, Ks, Ls), qs.run(Ks), Ej.onAfterRender(Fs, Ys), qj.onAfterRender(Fs, Ys), Zs.onAfterRender(Fs, Ys), ls.onAfterRender(Fs, Ys), os.onAfterRender(Fs, Gs, Ys), ts.onAfterRender(Fs, Gs, Ys), jj.onAfterRender(Fs, Gs), dj.onAfterRender(Fs, Ys), Rs.onPlayerY(Ys[1]), Jj.onAfterRender(Fs), Bj.onAfterRender(Fs, Gs, Ys);
          const rs = Fs.getTargetedBlock();
          rj.onAfterRender(Fs, Gs, null !== (xs = null === rs || void 0 === rs ? void 0 : rs.vds) && void 0 !== xs ? xs : 0, null !== (fs = null === rs || void 0 === rs ? void 0 : rs.position) && void 0 !== fs ? fs : null), Fj.onAfterRender(Fs, ds), vs.onMining(function(ss, ds) {
            var xs, fs;
            const Bs = ss.getMiningBlock();
            if (!Bs) return null;
            const Gs = (0, cs.d)(ss.getBlockId(Bs[0], Bs[1], Bs[2])),
              Ys = null !== (xs = null === (fs = ss.dBs(ds)) || void 0 === fs ? void 0 : fs.name) && void 0 !== xs ? xs : null,
              Xs = ss.getItemStat(ds, Gs.split("|")[0], "harvestLevel");
            return {
              block: Gs,
              x: Bs[0],
              y: Bs[1],
              z: Bs[2],
              er: Ys,
              level: Xs
            }
          }(Fs, Gs), Fs.isMining(), performance.now()), "dropMap" === (null === (Bs = Xs.get()) || void 0 === Bs ? void 0 : Bs.kind) && Wx(Ys[1]) && cj()
        },
        onPlayerChangeBlock: (ss, ds, xs, fs, Bs, Ys) => {
          ss === Gs && function(ss, ds, xs, fs, Bs, Gs, Ys) {
            const Xs = XV(Gs, Ys, ss.isPlayerCrouching(ds));
            if (null === Xs) return;
            if (ss.jV(xs, fs, Bs, Xs), !ss.getClientOption(ds, "canPickUpItems")) return;
            const rs = hj[Xs.split("|")[0]];
            var Es, qs, Ns;
            void 0 !== rs && (Es = ss.getInventoryItems(), qs = rs, Ns = mN.e.maxItemStackSize, ss.getInventoryFreeSlotCount(ds) > 0 || Es.some((ss => null !== ss && ss.name === qs && null !== ss.amount && ss.amount < Ns))) && ss.playSound(ds, (0, vV.e)("pickUp"), .5, 1)
          }(Fs, ss, ds, xs, fs, Bs, Ys)
        },
        onPlayerAltAction: (ss, ds, xs, fs, Bs) => {
          var Ys, Xs;
          if (!Fs.getClientOption(Gs, "canPickUpItems")) return;
          const rs = null !== (Ys = null === (Xs = Fs.dBs(Gs)) || void 0 === Xs ? void 0 : Xs.name) && void 0 !== Ys ? Ys : null,
            Es = function(ss, ds) {
              const xs = ss.split("|")[0];
              return es(xs) && ds !== Mx && "Sky Pack" !== ds ? xs : null
            }(Bs, rs);
          if (null !== Es) return void(Oj.tap(Es, performance.now()) && RV(Fs, Gs, Es, Rs));
          if (!Ux(rs)) return;
          const qs = pj.isNewPress(performance.now()),
            Ns = function(ss, ds, xs) {
              return !Ux(ds) || xs ? null : ox(ss)
            }(Bs, rs, Fs.isPlayerCrouching(Gs));
          null !== Ns && qs && Fs.jV(ds, xs, fs, Ns)
        },
        onPlayerAttemptAltAction: (ss, ds, xs, fs, Bs) => {
          if (function(ss, ds, xs, fs, Bs) {
              "Workbench" === fs.split("|")[0] && ss.getClientOption(xs, "canCraft") && (gV.open("Workbench", Bs.get(), eV(ss)), ds.send("baf2WorkbenchOpened", null))
            }(Fs, is, Gs, Bs, Rs), HV(Fs, Gs, Bs)) return "preventAction";
          Hs.onAltAction(Fs, Gs, Bs)
        },
        onReceivedMessageFromServer: (ss, ds) => {
          if ("baf2MachineStatus" === ss) {
            var xs, fs, Bs, Es, qs, Ns, Ks, Ls, Os, ps, us, es, bs, cs, Hs, vs;
            const ss = ds,
              Gs = ss.baf2MachineTaught;
            Ys.set(ss.baf2MachinePos, {
              status: ss.baf2MachineStatus,
              power: null !== (xs = ss.baf2MachinePower) && void 0 !== xs ? xs : null,
              opLeftMs: null !== (fs = ss.baf2MachineOpLeftMs) && void 0 !== fs ? fs : null,
              dug: ss.baf2MachineYield ? {
                item: ss.baf2MachineYield,
                name: gs([ss.baf2MachineYield])[ss.baf2MachineYield]
              } : null,
              powerCap: null !== (Bs = ss.baf2MachinePowerCap) && void 0 !== Bs ? Bs : null,
              powerRates: null !== (Es = ss.baf2MachinePowerRates) && void 0 !== Es ? Es : null,
              coupled: !0 === ss.baf2MachineCoupled,
              couplerLevel: null !== (qs = ss.baf2MachineCoupler) && void 0 !== qs ? qs : 1,
              taught: Gs,
              taughtName: Gs ? gs([Gs])[Gs] : null,
              tier: null !== (Ns = ss.baf2MachineTier) && void 0 !== Ns ? Ns : null,
              input: null !== (Ks = ss.baf2MachineInput) && void 0 !== Ks ? Ks : null,
              inertCoupler: null !== (Ls = ss.baf2MachineInertCoupler) && void 0 !== Ls ? Ls : null,
              inputShort: null !== (Os = ss.baf2MachineInputShort) && void 0 !== Os ? Os : null,
              field: null !== (ps = ss.baf2MachineField) && void 0 !== ps ? ps : null,
              noSeeds: !0 === ss.baf2MachineNoSeeds,
              fuelFed: !0 === ss.baf2MachineFuelFed,
              fuelFeeds: !0 === ss.baf2MachineFuelFeeds,
              coreFull: !0 === ss.baf2MachineCoreFull,
              waterUnpowered: !0 === ss.baf2MachineWaterUnpowered,
              powerShort: !0 === ss.baf2MachinePowerShort,
              powerWait: !0 === ss.baf2MachinePowerWait,
              reactorPowered: !0 === ss.baf2MachineReactorPowered,
              fuelLeftMs: null !== (us = ss.baf2MachineFuelLeftMs) && void 0 !== us ? us : null,
              burning: null !== (es = ss.baf2MachineBurning) && void 0 !== es ? es : null,
              fuelKeep: null !== (bs = ss.baf2MachineFuelKeep) && void 0 !== bs ? bs : null,
              water: null !== (cs = ss.baf2MachineWater) && void 0 !== cs ? cs : null,
              farm: null !== (Hs = ss.baf2MachineFarm) && void 0 !== Hs ? Hs : null,
              cryo: null !== (vs = ss.baf2MachineCryo) && void 0 !== vs ? vs : null
            })
          } else if ("baf2StationOpen" === ss) {
            const ss = ds.baf2Station;
            Oj.consumeServerOpen(ss, performance.now()) || RV(Fs, Gs, ss, Rs)
          } else if ("baf2Power" === ss) {
            const ss = ds;
            Cs.set(ss), ss.baf2PowerOpen && (Wj({
              kind: "power"
            }), (0, Gf.D)())
          } else if (ss === Gj.C) {
            const ss = ds;
            zs.set(ss), ss.baf2WaterOpen && (Wj({
              kind: "water"
            }), (0, Gf.D)())
          } else if ("baf2RxPlans" === ss) {
            var Us, Ts, Zs;
            const ss = ds;
            as.hL(ss);
            const xs = new Set(ss.baf2RxPlanList.map((ss => {
              let [ds, xs, fs] = ss;
              return `${ds},${xs},${fs}`
            })));
            Ms.retain(xs);
            const fs = null === (Us = Xs.get()) || void 0 === Us ? void 0 : Us.kind,
              Bs = "reactor" === fs ? null === (Ts = ms.get()) || void 0 === Ts ? void 0 : Ts.status.baf2RxAt : "battery" === fs ? null === (Zs = ks.get()) || void 0 === Zs ? void 0 : Zs.status.baf2BatAt : void 0;
            Bs && Hj.has(Bs.join(",")) && !xs.has(Bs.join(",")) && cj(), Hj = xs
          } else if ("baf2RxStatus" === ss) {
            const ss = ds;
            ms.set(ss), ss.baf2RxOpen && (Wj({
              kind: "reactor"
            }), (0, Gf.D)())
          } else if ("baf2BatStatus" === ss) {
            const ss = ds;
            ks.set(ss), ss.baf2BatOpen && (Wj({
              kind: "battery"
            }), (0, Gf.D)())
          } else if ("baf2RxAlarm" === ss) Ms.hL(ds);
          else if ("baf2Bomb" === ss) sj.hL(ds, Fs.getPositionView(Gs));
          else if ("baf2Fallout" === ss) dj.hL(ds);
          else if ("baf2ColBeams" === ss) fj.onBeams(ds);
          else if ("baf2ColStatus" === ss) {
            const ss = ds;
            var ls, os;
            if (fj.onStatus(ss), ss.baf2ColOpen) fj.onOpen(null !== (ls = null === (os = Fs.dBs(Gs)) || void 0 === os ? void 0 : os.name) && void 0 !== ls ? ls : null), Wj({
              kind: "collider"
            }), (0, Gf.D)()
          } else if ("baf2Terminal" === ss) {
            const ss = ds;
            var Is;
            if (As.apply(ss)) ss.baf2TermReset && (Wj({
              kind: "terminal"
            }), (0, Gf.D)());
            else "terminal" === (null === (Is = Xs.get()) || void 0 === Is ? void 0 : Is.kind) && (Xs.set(null), (0, Gf.p)())
          } else if ("baf2Core" === ss) {
            var Qs;
            const ss = ds;
            if (rs(!0 === ss.baf2CoreNuclear), function(ss, ds) {
                return "core" === (null === ss || void 0 === ss ? void 0 : ss.kind) && ds.baf2CoreTier > ss.core.message.baf2CoreTier
              }(Xs.get(), ss)) return void(0, Gf.p)();
            if (ss.baf2CoreRefresh && "core" !== (null === (Qs = Xs.get()) || void 0 === Qs ? void 0 : Qs.kind)) return;
            Wj({
              kind: "core",
              core: CV(ss, gs)
            }), ss.baf2CoreRefresh || (0, Gf.D)()
          } else if ("baf2WrenchUndo" === ss) {
            const {
              baf2WrenchPos: ss,
              baf2WrenchBlock: xs
            } = ds;
            Fs.jV(ss[0], ss[1], ss[2], xs)
          } else if ("baf2Toast" === ss) {
            const ss = ds;
            Ps.heard(performance.now(), ss.baf2ToastMs), Ss.show(ss)
          } else if ("baf2Area" === ss) Ws.arrive(ds, null !== Xs.get());
          else if ("baf2Quest" === ss) {
            const ss = ds;
            rs(!0 === ss.baf2QuestNuclear), Rs.set(ss, function(ss, ds) {
              var xs, fs, Bs, Gs, Ys;
              const Xs = [];
              for (const [, , qs, , , , , , Ns, Ks] of ss.baf2QuestSteps) null !== qs && Xs.push(qs), Xs.push(...null !== Ns && void 0 !== Ns ? Ns : [], ...null !== Ks && void 0 !== Ks ? Ks : []);
              ss.baf2QuestReward && Xs.push(ss.baf2QuestReward);
              const rs = null === (xs = ss.baf2QuestSide) || void 0 === xs ? void 0 : xs[2][2];
              rs && Xs.push(rs), Xs.push(...null !== (fs = null === (Bs = ss.baf2QuestSide) || void 0 === Bs ? void 0 : Bs[2][8]) && void 0 !== fs ? fs : [], ...null !== (Gs = null === (Ys = ss.baf2QuestSide) || void 0 === Ys ? void 0 : Ys[2][9]) && void 0 !== Gs ? Gs : []);
              for (const [qs] of null !== (Es = ss.baf2QuestAlso) && void 0 !== Es ? Es : []) {
                var Es;
                Xs.push(qs)
              }
              return ds(Xs)
            }(ss, gs)), WV(ss.baf2QuestTier)
          } else if ("baf2Route" === ss) ! function(ss, ds) {
            let {
              baf2RouteCells: xs,
              baf2RouteInto: fs
            } = ds;
            0 !== xs.length && fs ? ss.setRouteChevrons({
              cells: xs.map(((ss, ds) => {
                const [Bs, , Gs] = function(ss, ds, xs) {
                  const fs = xs + 1 < ss.length ? ss[xs + 1] : ds;
                  return [fs[0] - ss[xs][0], 0, fs[2] - ss[xs][2]]
                }(xs, fs, ds);
                return {
                  pos: ss,
                  way: [Bs, Gs]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : ss.setRouteChevrons(null)
          }(Fs, ds);
          else if ("baf2QuestBook" === ss) Rs.setBook(ds);
          else if ("baf2Stalls" === ss) ws.set(ds.baf2StallCells);
          else if (ss === Gd.l) Vs.onMoves(ds);
          else if (ss === Gd.h) Vs.onLines(ds);
          else if ("baf2Labels" === ss) ys.hL(ds);
          else if ("baf2DropMap" === ss) Wj({
            kind: "dropMap",
            dropMap: ds
          }), (0, Gf.D)();
          else if ("baf2Islands" === ss) {
            var ns, ts;
            const ss = ds;
            if (is.syncIslandEdits(ss.baf2IslandsAnswered), !ss.baf2IslandsOpen && "islands" !== (null === (ns = Xs.get()) || void 0 === ns ? void 0 : ns.kind)) return;
            if (ss.baf2IslandsOpen) {
              var hs, Ds;
              const ds = Yf.c.get("openEverythingMenuName"),
                xs = "other" !== (rj = {
                  askedAtMs: uj,
                  reaskedAtMs: gj,
                  nowMs: Date.now(),
                  panel: null !== (hs = null === (Ds = Xs.get()) || void 0 === Ds ? void 0 : Ds.kind) && void 0 !== hs ? hs : null,
                  inGameMenu: Yf.c.get("openInGameMenuName"),
                  everythingMenu: null === ds ? null : ds === xd.u.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== ss.baf2IslandsFocusInvite
                }).everythingMenu && (!!rj.focusInvite || "islands" === rj.panel && "clientGame" === rj.inGameMenu || !(rj.nowMs - rj.reaskedAtMs < ef.b) && (rj.nowMs - rj.askedAtMs < ef.b ? "core" === rj.panel && "clientGame" === rj.inGameMenu && null === rj.everythingMenu : "shop" === rj.everythingMenu || null === rj.inGameMenu));
              if (uj = -1 / 0, gj = -1 / 0, !xs) return void Sj()
            }
            const xs = (Jj = ss.baf2IslandsOpen, Bj = "islands" === (null === (ts = Xs.get()) || void 0 === ts ? void 0 : ts.kind), Yj = ej, Xj = Date.now(), Jj && !Bj && Xj - Yj < ef.b);
            Wj({
              kind: "islands",
              islands: ss,
              arrivedAtMs: Date.now(),
              backToCore: rX(Xs.get())
            }), xs && (ej = -1 / 0, gj = Date.now(), is.send(xj, {
              baf2IslandsAction: "open"
            })), ss.baf2IslandsOpen && ("clientGame" !== Yf.c.get("openInGameMenuName") && (0, Xf.f)(), (0, Gf.D)())
          } else if ("baf2CoopTransfer" === ss) {
            var jj;
            const ss = ds;
            ss.baf2TransferOn ? (Wj({
              kind: "transfer",
              transfer: ss,
              arrivedAtMs: Date.now()
            }), (0, Gf.D)()) : "transfer" === (null === (jj = Xs.get()) || void 0 === jj ? void 0 : jj.kind) && (0, Gf.p)()
          } else "baf2IslandLeft" === ss ? (Ws.dropHeld(), null !== Xs.get() && cj(), "inventory" === Yf.c.get("openInGameMenuName") && (0, Xf.f)()) : "baf2Arc" === ss ? Kj.hL(Fs, ds) : "baf2Blade" === ss ? wj.onBlade(Fs, ds) : "baf2JetFlame" === ss ? Lj.hL(Fs, ds) : "baf2GearPower" === ss && Vj.hL(ds);
          var Jj, Bj, Yj, Xj, rj
        }
      };
      return Uj
    }
  },
  41754: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      h: () => Xs
    });
    var fs = xs(456),
      Bs = xs(36692),
      Gs = xs(5161);

    function Ys(ss) {
      const ds = (0, Gs.b)(ss);
      return (0, fs.vc)(ss, void 0 === ds ? void 0 : (0, Bs.displayNameOf)(ds))
    }

    function Xs(ss, ds) {
      return ss(Ys(ds))
    }
  },
  41793: (ss, ds, xs) => {
    function fs(ss, ds, xs) {
      const fs = new Set,
        Bs = new ResizeObserver(xs),
        Gs = () => {
          const ds = new Set(document.querySelectorAll(ss));
          let Gs = !1;
          for (const ss of fs) ds.has(ss) || (Bs.unobserve(ss), fs.delete(ss), Gs = !0);
          for (const ss of ds) fs.has(ss) || (Bs.observe(ss), Ys.observe(ss, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), fs.add(ss));
          Gs && xs()
        },
        Ys = new MutationObserver((ds => {
          ds.some((ss => "attributes" === ss.type)) && xs(), ds.some((ds => function(ss, ds, xs) {
            if ("childList" !== ss.type) return !1;
            for (const fs of ss.addedNodes)
              if (fs instanceof Element && (fs.matches(ds) || fs.querySelector(ds))) return !0;
            for (const fs of ss.removedNodes)
              if (fs instanceof Element)
                for (const ss of xs)
                  if (fs.contains(ss)) return !0;
            return !1
          }(ds, ss, fs))) && Gs()
        }));
      Ys.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Xs of ds) Bs.observe(Xs);
      return window.addEventListener("resize", xs), Gs(), xs(), () => {
        Bs.disconnect(), Ys.disconnect(), window.removeEventListener("resize", xs)
      }
    }
    xs.d(ds, {
      c: () => fs
    })
  },
  41776: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs
    });
    var fs = xs(41767);
    const Bs = 5,
      Gs = [0, 0, 0],
      Ys = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Xs(ss, ds, xs, Xs, rs, Es) {
      let [qs, Ns, Ks] = Xs;
      const ws = (qs + .5 - xs[0]) ** 2 + (Ns - xs[1]) ** 2 + (Ks + .5 - xs[2]) ** 2;
      let Ls = null;
      ws <= Es ** 2 && (Gs[0] = qs + .5, Gs[1] = Ns + rs, Gs[2] = Ks + .5, Ls = ds.projectWorldPosToViewport(Gs));
      const Vs = null !== Ls && Ls.x > -Bs && Ls.x < 100 + Bs && Ls.y > -Bs && Ls.y < 100 + Bs;
      return (0, fs.g)(ss, !Vs), Vs ? (Ys.x = Ls.x, Ys.y = Ls.y, Ys.distSq = ws, Ys) : null
    }
  },
  41760: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      d: () => Xs,
      f: () => Ys
    });
    var fs = xs(1201);
    const Bs = "(max-height: 420px), (max-width: 650px)";

    function Gs() {
      return (0, fs.e)(Bs)
    }

    function Ys(ss) {
      return (0, fs.h)(Bs, ss)
    }

    function Xs() {
      return (0, fs.g)(Bs)
    }
  },
  41767: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      g: () => Gs
    });
    const fs = new WeakMap;

    function Bs(ss) {
      let ds = fs.get(ss);
      return ds || (ds = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, fs.set(ss, ds)), ds
    }

    function Gs(ss, ds) {
      const xs = Bs(ss);
      xs.hidden !== ds && (xs.hidden = ds, ss.hidden = ds)
    }

    function Ys(ss, ds, xs) {
      const fs = Bs(ss);
      fs.x === ds && fs.y === xs || (fs.x = ds, fs.y = xs, ss.style.translate = `${ds}vw ${xs}vh`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);